#!/usr/bin/env python3
"""Music bed + SFX synthesis and a measured mix for Myths and Legends Doodles.
usage: audio.py NAME END STYLE CUES_JSON OUTDIR
Writes OUTDIR/NAME_vo.wav, NAME_music.wav, NAME_sfx.wav (already level-set) and NAME_mix.wav,
plus NAME_levels.json with volumedetect numbers for each separate track."""
import sys, json, subprocess, re, numpy as np
SR = 48000
name, END, style, cues_path, outdir = sys.argv[1], float(sys.argv[2]), sys.argv[3], sys.argv[4], sys.argv[5]
cues = json.load(open(cues_path))
N = int(END * SR)
rng = np.random.default_rng(7)
t_all = np.arange(N) / SR

def wav_write(path, x):
    x = np.clip(x, -1, 1)
    st = np.stack([x, x], 1) if x.ndim == 1 else x
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', path], input=st.astype(np.float32).tobytes(), check=True)

def voldet(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.search(r'mean_volume: (-?[\d.]+)', r).group(1)), float(re.search(r'max_volume: (-?[\d.]+)', r).group(1))

def env(n, a=.005, r=.2):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na)
    if nr and nr < n: e[-nr:] *= np.linspace(1, 0, nr)
    return e

def lp(x, cutoff):  # one-pole lowpass
    a = np.exp(-2 * np.pi * cutoff / SR); y = np.empty_like(x); s = 0.0
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x)

def hp(x, cutoff):
    return x - lp(x, cutoff)

def noise(n): return rng.standard_normal(n)

def pluck(freq, dur, bright=.5):
    n = int(dur * SR); p = max(2, int(SR / freq)); buf = rng.uniform(-1, 1, p) * bright + rng.uniform(-1, 1, p) * (1 - bright) * 0.3
    out = np.zeros(n); b = buf.copy(); i = 0
    for k in range(n):
        out[k] = b[i]; nxt = (i + 1) % p; b[i] = 0.497 * (b[i] + b[nxt]); i = nxt
    return out * env(n, .002, .1)

def tone(freq, dur, harm=(1, .35, .15), a=.3, r=.6, vib=0):
    n = int(dur * SR); t = np.arange(n) / SR
    ph = 2 * np.pi * freq * (t + (vib * np.sin(2 * np.pi * 5 * t) / (2 * np.pi * 5) if vib else 0))
    x = sum(h * np.sin(ph * (k + 1)) for k, h in enumerate(harm))
    return x * env(n, a, r)

def place(buf, x, t0, g=1.0):
    i = int(t0 * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g

def midi(m): return 440 * 2 ** ((m - 69) / 12)

# ---------------- music ----------------
STY = {
    'greek': dict(bpm=84, prog=[[50, 53, 57], [48, 52, 55], [46, 50, 53], [48, 52, 55]], scale=[62, 64, 65, 67, 69, 71, 72, 74], drum='frame'),
    'egypt': dict(bpm=92, prog=[[52, 56, 59], [53, 57, 60], [52, 56, 59], [50, 53, 57]], scale=[64, 65, 68, 69, 71, 72, 74, 76], drum='darbuka'),
    'winter': dict(bpm=96, prog=[[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], scale=[72, 74, 76, 77, 79, 81, 83, 84], drum='frame'),
    'slavic': dict(bpm=90, prog=[[57, 60, 64], [55, 59, 62], [53, 57, 60], [52, 56, 59]], scale=[69, 71, 72, 74, 76, 77, 80, 81], drum='frame'),
    'japan': dict(bpm=80, prog=[[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 57, 59]], scale=[69, 71, 72, 76, 77, 81, 83, 84], drum='frame'),
    'norse': dict(bpm=92, prog=[[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]], scale=[62, 64, 65, 67, 69, 70, 72, 74], drum='frame'),
    'ashanti': dict(bpm=104, prog=[[55, 59, 62], [60, 64, 67], [57, 60, 64], [55, 59, 62]], scale=[67, 69, 71, 74, 76, 79, 81, 83], drum='darbuka'),
    'hawaii': dict(bpm=100, prog=[[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]], scale=[72, 74, 76, 79, 81, 84, 86, 88], drum='frame'),
    'arthur': dict(bpm=88, prog=[[55, 59, 62], [53, 57, 60], [48, 52, 55], [55, 59, 62]], scale=[67, 69, 71, 72, 74, 76, 77, 79], drum='frame'),
}[style]
beat = 60 / STY['bpm']; bar = beat * 4
music = np.zeros(N)
nb = int(END / bar) + 1
for b in range(nb):
    ch = STY['prog'][b % 4]; t0 = b * bar
    for m in ch: place(music, tone(midi(m), bar + .5, harm=(1, .3, .1), a=.4, r=.8), t0, .09)
    place(music, tone(midi(ch[0] - 12), bar + .3, harm=(1, .5, .2), a=.05, r=.5), t0, .12)
    for k in range(8):  # arpeggio plucks
        m = ch[[0, 1, 2, 1, 0, 2, 1, 2][k]] + 12
        if style in ('egypt', 'japan', 'ashanti') and k % 2: m = STY['scale'][(b + k) % len(STY['scale'])]
        place(music, pluck(midi(m), .9, .6), t0 + k * beat / 2, .22 if k % 2 == 0 else .15)
    for k in range(4):  # drum
        n = int(.25 * SR); tt = np.arange(n) / SR
        if k % 2 == 0: d = np.sin(2 * np.pi * (90 * np.exp(-tt * 18) + 55) * tt) * np.exp(-tt * 14)
        else: d = lp(noise(n), 2500) * np.exp(-tt * 30) * .5
        place(music, d, t0 + k * beat, .35)
        if STY['drum'] == 'darbuka': place(music, hp(noise(int(.06 * SR)), 3000) * np.exp(-np.arange(int(.06 * SR)) / SR * 60), t0 + k * beat + beat / 2, .25)
music = lp(music, 5000)
fade = np.minimum(1, t_all / 1.0) * np.minimum(1, (END - t_all) / 1.2)
music *= fade

# ---------------- sfx ----------------
sfx = np.zeros(N)
def s_whoosh(d=.45):
    n = int(d * SR); tt = np.arange(n) / SR; x = noise(n); cut = 400 + 3000 * np.sin(np.pi * tt / d) ** 2
    y = np.zeros(n); a = 0.0; st = 0.0
    for k in range(n):
        a = np.exp(-2 * np.pi * cut[k] / SR); st = (1 - a) * x[k] + a * st; y[k] = st
    return y * np.sin(np.pi * tt / d) ** 2 * 2.2
def s_sparkle(d=1.2):
    out = np.zeros(int(d * SR))
    for k in range(10): place(out, tone(midi(rng.integers(84, 100)), .5, harm=(1, .2), a=.005, r=.45), k * d / 12, .25)
    return out
def s_waves(d=4):
    n = int(d * SR); tt = np.arange(n) / SR; return lp(noise(n), 700) * (.5 + .5 * np.sin(2 * np.pi * tt / 3.2) ** 2) * env(n, .8, 1.2) * 1.2
def s_choir(d=3, base=69):
    out = np.zeros(int(d * SR))
    for m in (base, base + 3, base + 7): out += tone(midi(m), d, harm=(1, .45, .2, .1), a=.6, r=1, vib=.006) * .4
    return out
def s_creak(d=.9):
    n = int(d * SR); tt = np.arange(n) / SR; f = 70 + 40 * np.sin(2 * np.pi * 1.5 * tt)
    ph = np.cumsum(2 * np.pi * f / SR); x = np.sign(np.sin(ph)) * (rng.uniform(.6, 1, n)); return lp(x, 1800) * env(n, .05, .3) * .6
def s_rumble(d=2.5):
    n = int(d * SR); return lp(noise(n), 120) * env(n, .3, .8) * 4
def s_crack(d=.5):
    out = np.zeros(int(d * SR))
    for k in range(6): n = int(.05 * SR); place(out, hp(noise(n), 1500) * np.exp(-np.arange(n) / SR * 80), k * .06 + rng.uniform(0, .03), 1)
    return out
def s_thud(d=.5):
    n = int(d * SR); tt = np.arange(n) / SR; return np.sin(2 * np.pi * (120 * np.exp(-tt * 10) + 40) * tt) * np.exp(-tt * 9) * 1.4
def s_ding(d=1.2): return tone(midi(88), d, harm=(1, .6, .3, .2), a=.003, r=1.1) + tone(midi(95), d, harm=(1, .3), a=.003, r=1.1) * .5
def s_heart(d=1.6):
    out = np.zeros(int(d * SR))
    for k in range(2): place(out, s_thud(.25), k * .8, 1); place(out, s_thud(.25), k * .8 + .2, .7)
    return out
def s_shing(d=.8):
    n = int(d * SR); tt = np.arange(n) / SR; return (hp(noise(n), 4000) * .5 + tone(midi(96), d, harm=(1, .5), a=.003, r=.7)) * np.exp(-tt * 4)
def s_yawn(d=1.6):
    n = int(d * SR); tt = np.arange(n) / SR; f = 110 + 60 * np.sin(np.pi * tt / d)
    ph = np.cumsum(2 * np.pi * f / SR); x = np.sin(ph) + .5 * np.sin(2 * ph) + .3 * lp(noise(n), 900)
    return lp(x, 900) * np.sin(np.pi * tt / d) * .8
def s_growl(d=1.4):
    n = int(d * SR); tt = np.arange(n) / SR; ph = np.cumsum(2 * np.pi * (60 + 10 * np.sin(2 * np.pi * 9 * tt)) / SR)
    return lp(np.sign(np.sin(ph)) * .6 + lp(noise(n), 300), 600) * env(n, .1, .5) * .8
def s_squish(d=.35):
    n = int(d * SR); tt = np.arange(n) / SR; ph = np.cumsum(2 * np.pi * (300 - 220 * tt / d) / SR); return lp(np.sin(ph) + .3 * noise(n), 1200) * np.exp(-tt * 9)
def s_whomp(d=1.5):  # glow swell
    n = int(d * SR); tt = np.arange(n) / SR; return tone(midi(60), d, harm=(1, .5, .3), a=.5, r=.6) * .6 + lp(noise(n), 2000) * np.sin(np.pi * tt / d) * .2
def s_jingle(d=1.2):
    out = np.zeros(int(d * SR))
    for k in range(14): place(out, hp(noise(int(.08 * SR)), 5000) * np.exp(-np.arange(int(.08 * SR)) / SR * 40) * .6 + tone(midi(rng.integers(96, 101)), .08, harm=(1, .5), a=.001, r=.07) * .5, k * d / 15 + rng.uniform(0, .02), 1)
    return out
def s_chain(d=1.0):
    out = np.zeros(int(d * SR))
    for k in range(12): n = int(.04 * SR); place(out, hp(noise(n), 2500) * np.exp(-np.arange(n) / SR * 90) + tone(midi(rng.integers(86, 92)), .04, harm=(1, .7), a=.001, r=.035) * .4, k * d / 13 + rng.uniform(0, .03), 1)
    return out
def s_knock(d=.2): return s_thud(.2) * .8 + lp(noise(int(.2 * SR)), 900) * np.exp(-np.arange(int(.2 * SR)) / SR * 40) * .6
def s_splash(d=1.0):
    n = int(d * SR); tt = np.arange(n) / SR; return lp(noise(n), 3000) * np.exp(-tt * 4) * (1 - np.exp(-tt * 60)) * 1.2
def s_bubble(d=1.2):
    out = np.zeros(int(d * SR))
    for k in range(10):
        n = int(.06 * SR); tt = np.arange(n) / SR; f0 = rng.uniform(300, 700); place(out, np.sin(2 * np.pi * (f0 + 2500 * tt) * tt) * np.exp(-tt * 50), k * d / 11, .8)
    return out
def s_squeak(d=.3):
    n = int(d * SR); tt = np.arange(n) / SR; ph = np.cumsum(2 * np.pi * (2200 + 900 * np.sin(np.pi * tt / d)) / SR); return np.sin(ph) * np.sin(np.pi * tt / d) * .5
def s_laugh(d=1.2):
    out = np.zeros(int(d * SR))
    for k in range(5):
        n = int(.13 * SR); tt = np.arange(n) / SR; f0 = 210 + rng.uniform(-30, 60) - k * 8
        v = (np.sin(2 * np.pi * f0 * tt) + .5 * np.sin(2 * np.pi * 2 * f0 * tt) + .3 * lp(noise(n), 2500)) * np.sin(np.pi * tt / (.13))
        place(out, v, k * .2, .6)
    return out
def s_zap(d=.8):
    n = int(d * SR); tt = np.arange(n) / SR; x = hp(noise(n), 1500) * np.exp(-tt * 6) * (rng.uniform(0, 1, n) > .6)
    return x + s_rumble(d) * .4 if False else x * 1.2
def s_poof(d=1.4):
    n = int(d * SR); tt = np.arange(n) / SR; return lp(noise(n), 1500) * np.exp(-tt * 2.5) * (1 - np.exp(-tt * 30)) * 1.4
GEN = dict(jingle=s_jingle, chain=s_chain, knock=s_knock, splash=s_splash, bubble=s_bubble, squeak=s_squeak, poof=s_poof, whoosh=s_whoosh, sparkle=s_sparkle, waves=s_waves, choir=s_choir, creak=s_creak, rumble=s_rumble, crack=s_crack, thud=s_thud,
           ding=s_ding, heart=s_heart, laugh=s_laugh, zap=s_zap, shing=s_shing, yawn=s_yawn, growl=s_growl, squish=s_squish, whomp=s_whomp)
for c in cues.get('sfx', []):
    t0, kind = c[0], c[1]; g = c[2] if len(c) > 2 else 1.0; d = c[3] if len(c) > 3 else None
    x = GEN[kind](d) if d else GEN[kind]()
    place(sfx, x, t0, g)
for b in cues.get('cuts', []): place(sfx, s_whoosh(), b - .22, .55)

# ---------------- voice + ducking ----------------
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'/home/claude/vo/{name}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
vo = np.frombuffer(raw, np.float32).astype(np.float64)
vo = np.concatenate([vo, np.zeros(max(0, N - len(vo)))])[:N]
# music dips for silence windows
for a, bnd in cues.get('silence', []):
    m = np.ones(N); i0, i1 = int(a * SR), int(bnd * SR); ramp = int(.15 * SR)
    m[i0:i1] = 0.08; m[i0:i0 + ramp] = np.linspace(1, .08, ramp); m[i1 - ramp:i1] = np.linspace(.08, 1, ramp)
    music *= m; sfx *= np.where(m < 1, np.maximum(m, .08), 1)
venv = np.abs(vo); venv = lp(venv, 4); duck = 1 - .45 * np.clip(venv / (venv.max() * .25 + 1e-9), 0, 1)
music *= duck

# ---------------- level setting (measured) ----------------
wav_write(f'{outdir}/{name}_vo.wav', vo)
vo_mean, vo_max = voldet(f'{outdir}/{name}_vo.wav')
def set_level(x, path, target_mean=None, target_max=None):
    wav_write(path, x / (np.abs(x).max() + 1e-9) * .5)
    m, mx = voldet(path); g = 0
    if target_mean is not None: g = target_mean - m
    if target_max is not None: g = min(g, target_max - mx) if target_mean is not None else target_max - mx
    y = x / (np.abs(x).max() + 1e-9) * .5 * 10 ** (g / 20)
    wav_write(path, y); return y
MUSIC_UNDER = 18.0   # music bed mean sits 18 dB under narration mean
import os
SFX_PEAK_UNDER = float(os.environ.get("SFX_UNDER", "8.5")) # effects 8.5 dB under narration (Bryce: 6 dB was still a little loud; v11 style, Dec 21)
music = set_level(music, f'{outdir}/{name}_music.wav', target_mean=vo_mean - MUSIC_UNDER, target_max=vo_max - 12)
sfx = set_level(sfx, f'{outdir}/{name}_sfx.wav', target_max=vo_max - SFX_PEAK_UNDER)
# effects' loudness while they sound must also sit >= 6 dB under the voice's loudness while it speaks
def active_rms_db(x, thr_db=-50):
    w = int(.05 * SR); n = len(x) // w; fr = x[:n * w].reshape(n, w); r = np.sqrt((fr ** 2).mean(1) + 1e-12); db = 20 * np.log10(r)
    act = db > thr_db; return float(20 * np.log10(np.sqrt((r[act] ** 2).mean()))) if act.any() else -99
vo_act = active_rms_db(vo); sfx_act = active_rms_db(sfx); mus_act = active_rms_db(music)
if sfx_act > vo_act - SFX_PEAK_UNDER:
    k = 10 ** ((vo_act - SFX_PEAK_UNDER - sfx_act) / 20); sfx *= k; wav_write(f'{outdir}/{name}_sfx.wav', sfx); sfx_act = active_rms_db(sfx)
levels = dict(vo=voldet(f'{outdir}/{name}_vo.wav'), music=voldet(f'{outdir}/{name}_music.wav'), sfx=voldet(f'{outdir}/{name}_sfx.wav'),
              active_rms=dict(vo=round(vo_act, 1), music=round(mus_act, 1), sfx=round(sfx_act, 1)))
bed = music + sfx
wav_write(f'{outdir}/{name}_bed.wav', bed); levels['bed'] = voldet(f'{outdir}/{name}_bed.wav')
for _ in range(4):  # whole bed (music + effects) mean must sit >= 6 dB under the narration mean
    over = levels["bed"][0] - (levels["vo"][0] - SFX_PEAK_UNDER)
    if over <= 0: break
    k = 10 ** (-(over + .3) / 20); sfx *= k; music *= k
    wav_write(f'{outdir}/{name}_sfx.wav', sfx); wav_write(f'{outdir}/{name}_music.wav', music)
    bed = music + sfx; wav_write(f'{outdir}/{name}_bed.wav', bed)
    levels['bed'] = voldet(f'{outdir}/{name}_bed.wav'); levels['sfx'] = voldet(f'{outdir}/{name}_sfx.wav'); levels['music'] = voldet(f'{outdir}/{name}_music.wav')
    sfx_act = active_rms_db(sfx); mus_act = active_rms_db(music); levels['active_rms'] = dict(vo=round(vo_act, 1), music=round(mus_act, 1), sfx=round(sfx_act, 1))
mix = vo + bed
wav_write(f'{outdir}/{name}_premix.wav', mix * .9)
# linear gain to about -14 LUFS, then a true-peak limiter (same gain on every track, so relative levels hold)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{outdir}/{name}_premix.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); gain = -14 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{outdir}/{name}_premix.wav', '-af', f'volume={gain}dB,alimiter=limit=0.84:attack=2:release=50:level=false', '-c:a', 'pcm_s16le', f'{outdir}/{name}_mix.wav'], check=True)
levels['premix_LUFS'] = I; levels['gain_db'] = round(gain, 2)
levels['under_db'] = dict(music_mean=round(levels['vo'][0] - levels['music'][0], 1), sfx_mean=round(levels['vo'][0] - levels['sfx'][0], 1), bed_mean=round(levels['vo'][0] - levels['bed'][0], 1), sfx_peak=round(levels['vo'][1] - levels['sfx'][1], 1),
                          sfx_active=round(vo_act - sfx_act, 1), music_active=round(vo_act - mus_act, 1))
json.dump(levels, open(f'{outdir}/{name}_levels.json', 'w'), indent=1)
print(json.dumps(levels))
