#!/usr/bin/env python3
"""tighten_vo.py NAME [keep] [keep_dramatic] [tempo]
Shortens long pauses between sentences in /home/claude/vo/NAME.mp3 (keeps the voice's own speed),
then rewrites data/NAME.words.json to match. Original files are kept as NAME_orig.*"""
import sys, json, subprocess, shutil, os, numpy as np
name = sys.argv[1]; keep = float(sys.argv[2]) if len(sys.argv) > 2 else .24; keepd = float(sys.argv[3]) if len(sys.argv) > 3 else .42
tempo = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
SR = 44100; vo = f'/home/claude/vo/{name}.mp3'; wj = f'data/{name}.words.json'
if not os.path.exists(f'/home/claude/vo/{name}_orig.mp3'): shutil.copy(vo, f'/home/claude/vo/{name}_orig.mp3'); shutil.copy(wj, f'data/{name}_orig.words.json')
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'/home/claude/vo/{name}_orig.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
W = json.load(open(f'data/{name}_orig.words.json')); ws = [w for w in W if w['type'] == 'word']
# find silent runs in the audio (10 ms energy envelope); word end times in ElevenLabs output stretch into pauses, so use the audio
hop = 441; e = 20 * np.log10(np.sqrt(np.convolve(a ** 2, np.ones(hop) / hop, 'same')[::hop] + 1e-12)); quiet = e < -45
runs = []; st = None
for i, v in enumerate(list(quiet) + [False]):
    if v and st is None: st = i
    if not v and st is not None:
        if i - st >= int(os.environ.get("MINRUN", 28)) and st > 0: runs.append((st / 100, i / 100))
        st = None
dram = [w['end'] for w in ws if w['text'].endswith(('...', '?', '?"'))]
cuts = []
for s0, s1 in runs:
    k = keepd if any(s0 - .9 < d < s1 + .9 for d in dram) else keep
    if s1 - s0 <= k + .05: continue
    mid = (s0 + s1) / 2; h = (s1 - s0 - k) / 2; cuts.append((mid - h, mid + h))
segs = []; t = 0
for c0, c1 in cuts: segs.append((t, c0)); t = c1
segs.append((t, len(a) / SR))
fade = int(.006 * SR); parts = []
for s0, s1 in segs:
    x = a[int(s0 * SR):int(s1 * SR)].copy()
    if len(x) > 2 * fade: x[:fade] *= np.linspace(0, 1, fade); x[-fade:] *= np.linspace(1, 0, fade)
    parts.append(x)
out = np.concatenate(parts)
def remap(t):
    sh = 0
    for c0, c1 in cuts:
        if t >= c1: sh += c1 - c0
        elif t > c0: sh += t - c0
    return (t - sh) / tempo
for w in W: w['start'] = round(remap(w['start']), 3); w['end'] = round(remap(w['end']), 3)
af = ['-af', f'atempo={tempo}'] if tempo != 1 else []
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', *af, '-c:a', 'libmp3lame', '-b:a', '192k', vo], input=out.tobytes(), check=True)
json.dump(W, open(wj, 'w'))
d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', vo], capture_output=True, text=True).stdout)
print(name, 'cuts', len(cuts), 'removed', round(sum(c1 - c0 for c0, c1 in cuts), 2), 's ->', round(d, 2), 's')
