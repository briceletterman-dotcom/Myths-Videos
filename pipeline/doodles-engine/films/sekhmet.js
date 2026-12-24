// How beer saved humanity (Egyptian, the Book of the Heavenly Cow): Ra sends his Eye as the lion goddess Sekhmet, changes his mind,
// brews 7,000 jars of beer dyed red with ochre, floods the fields; she drinks it as blood, gets drunk and goes home without noticing mankind.
// V11 look via kit11.js (helpers copied unchanged from films/thor11.js). Fast pace (Dec 23 rule): 26.95 s, 85 words, 194 wpm.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, rackPlate, WARM, COOL, SUN, DAY, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['nile', 'nileLow', 'temple', 'templeLow', 'brewery', 'fieldsHigh', 'lake', 'night', 'desert', 'jars'].map(k => [k, `/plates/sekhmet/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/sekhmet.words.json')).json();
VO.env = await (await fetch('/data/sekhmet.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', RED = '#c8322a', BEER = '#d42a3a', LAPIS = '#2f5fb0', MANE = '#d9902e', MANED = '#a8641c', FUR = '#f0c068';
const HOT = 0xfff0d0, DAWN = 0xffd8d0, TORCH = 0xffd0a0, MOON = 0xb8c8ff, TEMPLE = 0xffe8c8;

// ---------- props ----------
function jar(g, x, y, sc = 1, fill = 1, tip = 0) { g.save(); g.translate(x, y); g.rotate(tip); g.scale(sc, sc); g.lineJoin = 'round';
  g.fillStyle = '#c0622e'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-38, -150); g.lineTo(38, -150); g.lineTo(34, -120); g.quadraticCurveTo(110, -70, 90, 20); g.quadraticCurveTo(70, 90, 0, 96); g.quadraticCurveTo(-70, 90, -90, 20); g.quadraticCurveTo(-110, -70, -34, -120); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = LAPIS; g.fillRect(-92, -40, 184, 16); g.strokeStyle = '#2a1a10'; g.lineWidth = 5; for (let k = -70; k < 80; k += 28) { g.beginPath(); g.moveTo(k, -18); g.lineTo(k + 14, 4); g.lineTo(k + 28, -18); g.stroke(); }
  if (fill > 0) { g.fillStyle = BEER; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -150, 36, 11, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffb0b8'; g.beginPath(); g.ellipse(-12, -153, 10, 3, 0, 0, 7); g.fill(); }
  g.restore(); }
function hicBubbles(g, w, h, t) { for (let i = 0; i < 5; i++) { const u = (t * .8 + i / 5) % 1; const x = w * .5 + Math.sin(u * 7 + i) * w * .25, y = h - 30 - u * (h - 60); g.globalAlpha = 1 - u; g.fillStyle = 'rgba(255,190,200,.55)'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 16 + i * 5, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 6, y - 6, 4, 0, 7); g.fill(); } g.globalAlpha = 1; }
function starsArt(g, w, h, t) { for (let i = 0; i < 5; i++) { const a = t * 3.5 + i * 1.257; const x = w / 2 + Math.cos(a) * w * .38, y = h / 2 + Math.sin(a) * h * .22; g.save(); g.translate(x, y); g.rotate(t * 4); g.fillStyle = '#ffd23f'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 11 : 26; g.lineTo(Math.cos(k * Math.PI / 5) * r, Math.sin(k * Math.PI / 5) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); } }
function sparkles(g, w, h, t) { for (let i = 0; i < 7; i++) { const u = (t * .9 + i / 7) % 1, x = 60 + (i * 113) % (w - 120), y = 60 + (i * 171) % (h - 120); g.save(); g.translate(x, y); g.rotate(u * 3); g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#fff6b0'; g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, -34); g.lineTo(8, 0); g.lineTo(0, 34); } g.fill(); g.restore(); } g.globalAlpha = 1; }
function steamArt(g, w, h, t) { g.fillStyle = 'rgba(255,255,255,.85)'; g.strokeStyle = INK; g.lineWidth = 5; for (let i = 0; i < 6; i++) { const u = (t * 1.3 + i / 6) % 1, s = i % 2 ? 1 : -1; const x = w / 2 + s * (60 + u * 120), y = h - 40 - u * (h - 80); g.globalAlpha = 1 - u; g.beginPath(); g.arc(x, y, 20 + u * 26, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }
function speedLines(g, w, h, t) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 6; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const y = 40 + i * (h - 80) / 5, u = (t * 3 + i * .37) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.moveTo(w * (.1 + u * .3), y); g.lineTo(w * (.5 + u * .4), y); g.stroke(); } g.globalAlpha = 1; }
function pourArt(g, w, h, t, col = BEER, grain = false) { g.lineCap = 'round'; const wob = Math.sin(t * 14) * 6; if (grain) { g.fillStyle = col; for (let i = 0; i < 40; i++) { const u = (t * 2.5 + i / 40) % 1; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(w / 2 + Math.sin(i * 7.1) * 26 + wob, 20 + u * (h - 60), 9 + (i % 3) * 3, 0, 7); g.fill(); g.stroke(); } return; }
  g.strokeStyle = INK; g.lineWidth = 36; g.beginPath(); g.moveTo(w / 2, 0); g.quadraticCurveTo(w / 2 + wob, h * .5, w / 2 + wob * .5, h - 40); g.stroke(); g.strokeStyle = col; g.lineWidth = 24; g.stroke();
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 5; for (let i = 0; i < 6; i++) { const u = (t * 3 + i / 6) % 1, a = -Math.PI / 2 + (i - 2.5) * .45; g.globalAlpha = 1 - u; g.beginPath(); g.arc(w / 2 + Math.cos(a) * u * 120, h - 40 + Math.sin(a) * u * 90 + u * u * 80, 10, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }
function zzz(g, w, h, t) { g.font = '700 70px Fredoka'; g.textAlign = 'center'; g.lineJoin = 'round'; for (let i = 0; i < 3; i++) { const u = (t * .7 + i / 3) % 1; g.globalAlpha = Math.sin(u * Math.PI); g.lineWidth = 12; g.strokeStyle = INK; g.strokeText('Z', 80 + u * 220, h - 40 - u * (h - 100)); g.fillStyle = '#fff'; g.fillText('Z', 80 + u * 220, h - 40 - u * (h - 100)); } g.globalAlpha = 1; }

// ---------- costumes ----------
const collar = (g, cx, cy) => { [[LAPIS, 0], [GOLD, 22], [RED, 44], [GOLD, 64]].forEach(([c, r]) => { g.strokeStyle = c; g.lineWidth = 20; g.beginPath(); g.arc(cx, cy - 175, 105 + r, .25 * Math.PI, .75 * Math.PI); g.stroke(); }); };
const cosSekh = { body: RED, sleeve: FUR, sleeveFrac: .2, leg: FUR, arm: FUR, shoe: '#c99a3a', pant: RED, pantFrac: .7,
  torso(g, cx, cy) { g.fillStyle = RED; g.fillRect(cx - 140, cy - 160, 280, 330); collar(g, cx, cy); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 64, 280, 20); },
  overTorso(g, cx, cy) { g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 80); g.lineTo(cx + 100, cy + 80); g.lineTo(cx + 150, cy + 270); g.quadraticCurveTo(cx, cy + 290, cx - 150, cy + 270); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 146, cy + 260); g.quadraticCurveTo(cx, cy + 280, cx + 146, cy + 260); g.stroke(); },
  behindHead(g, hx, hy, t) { g.fillStyle = MANE; g.strokeStyle = INK; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); for (let k = 0; k <= 22; k++) { const a = k / 22 * Math.PI * 2, r = (k % 2 ? 175 : 215) + Math.sin(t * 3 + k) * 4; g.lineTo(hx + Math.cos(a) * r * .95, hy + 20 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke();
    g.fillStyle = MANED; g.beginPath(); for (let k = 0; k <= 22; k++) { const a = k / 22 * Math.PI * 2, r = k % 2 ? 150 : 175; g.lineTo(hx + Math.cos(a) * r * .95, hy + 20 + Math.sin(a) * r); } g.closePath(); g.fill();
    // sun disk with a cobra above the mane
    g.fillStyle = '#e8402a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(hx, hy - 250, 62, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ff8a5a'; g.beginPath(); g.arc(hx - 18, hy - 268, 16, 0, 7); g.fill();
    g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 10, hy - 190); g.quadraticCurveTo(hx - 26, hy - 240, hx, hy - 255); g.quadraticCurveTo(hx + 26, hy - 240, hx + 10, hy - 190); g.closePath(); g.fill(); g.stroke(); },
  head(g, hx, hy, t, st) { g.lineJoin = 'round';
    // round lion ears and a fur cap instead of hair
    g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 7; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 92, hy - 118, 36, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e8907a'; g.beginPath(); g.arc(hx + s * 92, hy - 116, 18, 0, 7); g.fill(); g.fillStyle = FUR; });
    // muzzle: cheek puffs, nose, whiskers
    g.fillStyle = '#fff1d6'; g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + 6 + s * 38, hy + 72, 40, 30, 0, 0, 7); g.fill(); g.stroke(); });
    g.fillStyle = '#5a2a20'; g.beginPath(); g.moveTo(hx - 16, hy + 46); g.lineTo(hx + 28, hy + 46); g.lineTo(hx + 6, hy + 66); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 3; [-1, 1].forEach(s => { for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(hx + 6 + s * 60, hy + 74 + k * 10); g.lineTo(hx + 6 + s * 112, hy + 66 + k * 18); g.stroke(); } });
    if (st.roar) { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 3; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + 6 + s * 22, hy + 96); g.lineTo(hx + 6 + s * 14, hy + 122); g.lineTo(hx + 6 + s * 6, hy + 96); g.closePath(); g.fill(); g.stroke(); }); }
    if (st.drunk) { g.fillStyle = 'rgba(255,90,110,.6)'; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 80, hy + 40, 30, 20, 0, 0, 7); g.fill(); }); }
    if (st.tongue) { g.fillStyle = '#ff6a7a'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(hx + 26, hy + 112, 16, 22, .4, 0, 7); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.item === 'jar') jar(g, x + 10, y + 70, .55, 1, st.tip || 0); },
};
const cosRa = { body: '#f4efe2', sleeve: '#f4efe2', sleeveFrac: .2, leg: '#c98a5a', arm: '#c98a5a', shoe: '#c99a3a', pant: '#f4efe2', pantFrac: .5,
  torso(g, cx, cy) { g.fillStyle = '#f4efe2'; g.fillRect(cx - 140, cy - 160, 280, 330); collar(g, cx, cy); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 64, 280, 22); g.fillStyle = LAPIS; g.beginPath(); g.moveTo(cx - 30, cy + 86); g.lineTo(cx + 30, cy + 86); g.lineTo(cx + 20, cy + 170); g.lineTo(cx - 20, cy + 170); g.closePath(); g.fill(); },
  behindHead(g, hx, hy, t, st) { // nemes headdress flaps + the sun disk
    g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 7; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 100, hy - 100); g.lineTo(hx + s * 175, hy + 60); g.lineTo(hx + s * 150, hy + 230); g.lineTo(hx + s * 95, hy + 230); g.lineTo(hx + s * 110, hy + 40); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = LAPIS; g.lineWidth = 10; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(hx + s * (118 + k * 8), hy - 30 + k * 50); g.lineTo(hx + s * (160 - k * 2), hy - 20 + k * 50); g.stroke(); } g.strokeStyle = INK; g.lineWidth = 7; });
    const gl = .6 + .4 * Math.sin(t * 3) + (st.rage || 0); const gr = g.createRadialGradient(hx, hy - 260, 0, hx, hy - 260, 170); gr.addColorStop(0, `rgba(255,${st.rage ? 120 : 210},80,${.6 * clamp(gl, 0, 1.4)})`); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(hx - 180, hy - 430, 360, 340);
    g.fillStyle = st.rage ? '#ff4a2a' : '#f2a020'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(hx, hy - 255, 78, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffe080'; g.beginPath(); g.arc(hx - 24, hy - 278, 20, 0, 7); g.fill(); },
  head(g, hx, hy, t, st) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 128, hy - 70); g.quadraticCurveTo(hx, hy - 210, hx + 128, hy - 70); g.lineTo(hx + 110, hy - 40); g.quadraticCurveTo(hx, hy - 110, hx - 110, hy - 40); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = LAPIS; g.lineWidth = 8; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(hx + k * 40, hy - 150 + Math.abs(k) * 12); g.lineTo(hx + k * 46, hy - 85 + Math.abs(k) * 8); g.stroke(); }
    g.fillStyle = '#3a2a1e'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(hx - 14, hy + 120, 40, 90, 10); g.fill(); g.stroke(); },
  prop(g, x, y, a, t, st) { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 20; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 170); g.lineTo(0, -300); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 10; g.stroke(); g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -300); g.quadraticCurveTo(40, -340, 30, -290); g.stroke(); g.restore(); },
};
const egyptian = (kilt, band) => ({ body: '#c98a5a', sleeve: '#c98a5a', sleeveFrac: .1, leg: '#c98a5a', arm: '#c98a5a', shoe: '#a8703a', pant: kilt, pantFrac: .35,
  torso(g, cx, cy) { g.fillStyle = '#c98a5a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = band; g.lineWidth = 18; g.beginPath(); g.arc(cx, cy - 175, 110, .25 * Math.PI, .75 * Math.PI); g.stroke(); g.fillStyle = kilt; g.fillRect(cx - 140, cy + 50, 280, 130); g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 4; for (let x = cx - 120; x < cx + 140; x += 30) { g.beginPath(); g.moveTo(x, cy + 60); g.lineTo(x + 10, cy + 180); g.stroke(); } },
  head(g, hx, hy) { g.fillStyle = '#1e1612'; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 105, hy - 80); g.lineTo(hx + s * 132, hy + 60); g.lineTo(hx + s * 92, hy + 60); g.lineTo(hx + s * 88, hy - 40); g.closePath(); g.fill(); g.stroke(); }); g.strokeStyle = band; g.lineWidth = 12; g.beginPath(); g.moveTo(hx - 120, hy - 78); g.quadraticCurveTo(hx, hy - 120, hx + 120, hy - 78); g.stroke(); },
  prop(g, x, y, a, t, st) { if (st.item === 'jar') jar(g, x, y + 40, .5, st.full ?? 1, st.tip || 0); } });
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const SEKH = (s, h = 3.8) => mk(s, cosSekh, FUR, h);
const RA = (s, h = 3.5) => mk(s, cosRa, '#1e1612', h);
const MAN = (s, i, h = 2.7) => { const c = [['#f4efe2', LAPIS], ['#f4efe2', RED], ['#e8dcc0', '#3f8a3a'], ['#f4efe2', GOLD]][i % 4]; return mk(s, egyptian(c[0], c[1]), '#1e1612', h); };

function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function art(b, cw, ch, h, fn, x, y, z, o = {}) { const bb = new Bill(b.scene, cw, ch, h, fn, { center: true, order: o.order ?? 5, depthWrite: false }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }

// ---------- shots (cuts every 1.2-2.0 s; 19 shots in 26.95 s) ----------
const E = 26.95;
const shots = [
  // 1 HOOK: the drunk lion goddess at the red lake, jar in hand, hiccup bubbles; a tiny human tiptoes past behind her
  { t0: 0, t1: 1.6, name: 'hook: drunk goddess at the red lake', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'lake', [[0, [.2, 2.2, 8.4], [0, 1.85, 0]], [1.6, [0, 2.1, 6.8], [0, 1.9, 0]]], { margin: 2.0 });
    const s = SEKH(b.scene); at(s.mesh, -.35, 0, .3); b.heroes.push(s);
    const m = MAN(b.scene, 0, 2.5); b.heroes.push(m);
    const hb = art(b, 400, 600, 1.4, hicBubbles, .25, 3.6, .3);
    const hic = burst(b, 'HIC!', '#ff8fa0', .55, 3.75, .5, .6, .12, 360);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DAWN); ground(b, DAWN, 0); shafts(b, c, 0xffd0c0, 2, 7, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); hb.redraw(t); hic.redraw(t - .5); hic.mesh.visible = t > .5 && t < 1.3; at(m.mesh, lerp(1.9, .9, t / 1.6), 0, -1.0);
      s.pose({ expr: 'dreamy', drunk: true, item: 'jar', tip: -.4, armR: 1.7, armL: .3, lean: Math.sin(t * 3) * .07, look: 0 }); m.pose({ expr: 'worried', walk: .6, armL: 1.2, armR: 1.2, look: -1 }); };
    return b; } },
  // 2 HIGH ANGLE CRANE: the fields flooded red, seen from the sky
  { t0: 1.6, t1: 2.9, name: 'high angle: fields of red beer', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'fieldsHigh', [[0, [0, 2.4, 8.6], [0, 2.3, 0]], [1.3, [-.2, 2.2, 7.0], [-.15, 2.2, 0]]], { margin: 1.7 });
    const sp = art(b, 500, 600, 3.2, sparkles, 0, 2.2, .5);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DAWN);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); sp.redraw(t); };
    return b; } },
  // 3 LOW ANGLE: Ra on his throne steps, furious, steam rising, sun disk blazing
  { t0: 2.9, t1: 4.3, name: 'low angle: ra furious', motionAmt: .3, dutch: .1, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 56 });
    const c = P(b, 'templeLow', [[0, [.4, .6, 6.2], [0, 2.1, 0]], [1.4, [-.3, .65, 5.4], [0, 2.2, 0]]], { fov: 56, margin: 2.1 });
    const r = RA(b.scene); at(r.mesh, 0, 0, 0); b.heroes.push(r);
    const st = art(b, 500, 500, 1.8, steamArt, 0, 4.4, .1);
    motes(b, 'embers', [-3, 3, 0, 7, -2, 4]);
    finish(b, TEMPLE); ground(b, TEMPLE, .05); shafts(b, c, 0xffd890, 3, 7, .26);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); st.redraw(t); r.pose({ expr: 'determined', rage: .5 + .3 * Math.sin(t * 8), armR: .4, armL: 2.4, armLen: 130, look: 0, lookY: -1 }); };
    return b; } },
  // 4 REACTION: two villagers look up at the angry sky, nervous
  { t0: 4.3, t1: 5.55, name: 'villagers look up nervously', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'nile', [[0, [.2, 1.6, 6.4], [0, 1.6, 0]], [1.25, [0, 1.55, 5.4], [0, 1.6, 0]]], { fov: 48, margin: 2.1 });
    const m1 = MAN(b.scene, 1); at(m1.mesh, -.55, 0, .3); b.heroes.push(m1);
    const m2 = MAN(b.scene, 2); at(m2.mesh, .6, 0, .1); b.heroes.push(m2);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, HOT); ground(b, HOT, 0); shafts(b, c, 0xfff0c0, 2, 7, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); [m1, m2].forEach((m, i) => m.pose({ expr: t > .5 ? 'shock' : 'worried', armL: .3, armR: .3, lookY: -1, look: i ? -1 : 1, lean: Math.sin(t * 20 + i) * .015 })); };
    return b; } },
  // 5 POOF: Ra points; the lion goddess Sekhmet appears beside him
  { t0: 5.55, t1: 7.0, name: 'ra sends sekhmet', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'temple', [[0, [.3, 2.2, 8.2], [.3, 1.9, 0]], [1.45, [.1, 2.1, 7.0], [.2, 1.9, 0]]], { margin: 2.1 });
    const r = RA(b.scene); at(r.mesh, -1.0, 0, .1); b.heroes.push(r);
    const s = SEKH(b.scene); at(s.mesh, .95, 0, .3); b.heroes.push(s);
    const pf = art(b, 600, 600, 3.2, (g, w, h, t) => { const u = ss(0, .6, t); g.globalAlpha = 1 - u; g.fillStyle = '#fff6e0'; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; g.beginPath(); g.arc(w / 2 + Math.cos(a) * (60 + u * 200), h / 2 + Math.sin(a) * (60 + u * 200), 50 + u * 30, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }, .95, 2.0, .5, { order: 7 });
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, TEMPLE); ground(b, TEMPLE, .05); shafts(b, c, 0xffd890, 2, 7, .22);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); pf.redraw(t - .35); pf.mesh.visible = t > .35 && t < 1.0; s.mesh.visible = t > .45; r.pose({ expr: 'determined', rage: .3, armR: .4, armL: 1.9, armLen: 150, look: 1 }); s.pose({ expr: 'smug', armL: .3, armR: .3, look: -1 }); };
    return b; } },
  // 6 LOW ANGLE: Sekhmet towers over the village and ROARS
  { t0: 7.0, t1: 8.65, name: 'low angle: sekhmet roars', motionAmt: .3, dutch: -.14, build() {
    const b = base({ fov: 56 });
    const c = P(b, 'nileLow', [[0, [-.4, .6, 6.6], [0, 2.4, 0]], [1.65, [.3, .65, 5.6], [0, 2.5, 0]]], { fov: 56, margin: 2.1 });
    const s = SEKH(b.scene, 4.0); at(s.mesh, 0, 0, 0); b.heroes.push(s);
    const ro = burst(b, 'ROAR!', '#ff7a3a', .2, 4.95, .3, .75, -.1, 600);
    motes(b, 'dust', [-3, 3, 0, 7, -2, 4]);
    finish(b, HOT); ground(b, HOT, 0); shafts(b, c, 0xffd890, 2, 7, .24);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); ro.redraw(t - .25); ro.mesh.visible = t > .25; s.pose({ expr: 'shock', roar: true, armL: 2.3, armR: 2.3, armLen: 150, look: 0, lookY: 1 }); };
    return b; } },
  // 7 PULL-OUT: she chases the villagers across the village, dust flying
  { t0: 8.65, t1: 10.3, name: 'the chase', motionAmt: .25, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'nile', [[0, [.5, 2.0, 6.4], [.4, 1.7, 0]], [1.65, [-.3, 2.4, 8.4], [-.3, 1.8, -.5]]], { margin: 2.4 });
    const s = SEKH(b.scene); b.heroes.push(s);
    const ms = [0, 1].map(i => { const m = MAN(b.scene, i + 2); b.heroes.push(m); return m; });
    const sl = new Bill(b.scene, 400, 300, 1.6, speedLines, { center: true, order: 1, depthWrite: false }); b.bills.push(sl);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, HOT); ground(b, HOT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); sl.redraw(t); const x = lerp(1.1, -.3, t / 1.65); at(s.mesh, x + .25, 0, .1); at(sl.mesh, x + 1.5, 1.4, .1); ms.forEach((m, i) => at(m.mesh, x - .95 - i * .5, 0, .6 - i * .5));
      s.pose({ expr: 'happy', roar: true, walk: 1, armL: 1.6, armR: 1.6, look: -1, lean: -.08 }); ms.forEach((m, i) => m.pose({ expr: 'shock', walk: 1, armL: 2.5, armR: 2.5, look: 1, lean: -.06 })); };
    return b; } },
  // 8 DOUBLE-TAKE: Ra regrets it, too late, facepalm
  { t0: 10.3, t1: 11.6, name: 'ra changed his mind', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'temple', [[0, [-.2, 2.3, 6.4], [0, 1.85, 0]], [1.3, [-.1, 2.2, 5.2], [0, 1.85, 0]]], { fov: 46, margin: 2.0, blur: 3 });
    const r = RA(b.scene); at(r.mesh, 0, 0, .2); b.heroes.push(r);
    const tl = burst(b, 'OOPS', '#ffd23f', .65, 3.9, .4, .45, .12, 420);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, TEMPLE); ground(b, TEMPLE, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); tl.redraw(t - .55); tl.mesh.visible = t > .55; const fp = t > .55; r.pose({ expr: fp ? 'squeeze' : 'worried', armR: .4, armL: fp ? 2.95 : .3, armLen: fp ? 118 : 150, look: 0, headDx: t > .5 && t < .7 ? Math.sin(t * 60) * 14 : 0 }); };
    return b; } },
  // 9 CRANE DOWN: the brewery at night, jars everywhere, a counter rolls to 7000
  { t0: 11.6, t1: 13.3, name: 'brewery: seven thousand jars', motionAmt: .25, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'brewery', [[0, [0, 5.0, 9.4], [0, 2.6, -1]], [1.7, [.2, 2.3, 7.4], [0, 1.7, 0]]], { margin: 2.4 });
    const r = RA(b.scene); at(r.mesh, -1.2, 0, -.3); b.heroes.push(r);
    const ms = [[.3, .4, 0], [1.4, -.2, 3]].map(([x, z, i]) => { const m = MAN(b.scene, i); at(m.mesh, x, 0, z); b.heroes.push(m); return m; });
    const cnt = art(b, 600, 300, 1.0, (g, w, h, t) => textBurst(g, w, h, 1, String(Math.round(7000 * ss(0, 1.3, t))), '#ffd23f', -.08), .3, 3.9, .3, { order: 7 });
    fgRel(b, c, 'brazier', 1, 2.6, .24, 1.4, 7, { anim: true, reach: .34, at: 1.7 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, TORCH); ground(b, TORCH, .07);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); cnt.redraw(t); r.pose({ expr: 'determined', armR: .4, armL: 1.8, look: 1 }); ms.forEach((m, i) => m.pose({ expr: 'happy', item: 'jar', armR: 2.3, armL: .3, look: i ? -1 : 1, bob: 1 })); };
    return b; } },
  // 10 TOP-DOWN INSERT: red ochre pours into the beer jar on the brewer's table
  { t0: 13.3, t1: 15.25, name: 'insert: dyed red with ochre', motionAmt: .15, build() {
    const b = base({ fov: 46 });
    const RK = rackPlate(b, 'jars', [[0, [0, 2.6, 7.4], [0, 2.4, 0]], [1.95, [.15, 2.4, 6.0], [.1, 2.35, 0]]], { fov: 46, margin: 1.6 }); const c = RK.cam;
    const jr = art(b, 300, 400, 2.0, (g, w, h, t) => jar(g, w / 2, h - 110, 1.0, 1), .1, 2.75, .6, { order: 4 });
    const po = art(b, 200, 600, 1.8, (g, w, h, t) => pourArt(g, w, h, t, '#e0502a', true), .1, 3.85, .55, { order: 5 });
    motes(b, 'dust', [-2, 2, 0, 5, 0, 5]);
    finish(b, TORCH);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); RK.soft(1 - ss(0, .6, t)); po.redraw(t); jr.redraw(t); };
    return b; } },
  // 11 SIDE TRUCK at night: villagers pour the red beer over the fields
  { t0: 15.25, t1: 16.75, name: 'flood the fields by night', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'night', [[0, [-1.3, 2.0, 6.6], [-.8, 1.6, 0]], [1.5, [1.0, 2.0, 6.4], [.6, 1.6, 0]]], { margin: 2.3 });
    const ms = [[-1.2, .3, 0], [.4, .1, 1], [1.8, -.3, 3]].map(([x, z, i]) => { const m = MAN(b.scene, i); at(m.mesh, x, 0, z); b.heroes.push(m); return m; });
    const pours = ms.map((m, i) => art(b, 200, 400, 1.2, (g, w, h, t) => pourArt(g, w, h, t + i * .3), m.mesh.position.x + .8, .5, m.mesh.position.z + .2, { order: 3 }));
    motes(b, 'frost', [-4, 4, 0, 5, -3, 4]);
    finish(b, MOON); ground(b, MOON, 0); shafts(b, c, 0xb8c8ff, 2, 7, .18);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); pours.forEach(p => p.redraw(t)); ms.forEach((m, i) => m.pose({ expr: 'determined', item: 'jar', tip: 1.9, armR: 1.4, armL: .3, look: 1, lean: .05 })); };
    return b; } },
  // 12 TILT UP at dawn: from her feet to her face, puzzled at the red lake
  { t0: 16.75, t1: 17.95, name: 'tilt up: sekhmet at dawn', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'lake', [[0, [.1, .4, 4.8], [0, .4, 0]], [.95, [.1, 2.2, 5.6], [0, 2.05, 0]], [1.2, [.05, 2.25, 5.5], [0, 2.05, 0]]], { fov: 46, margin: 2.4, blur: 4 });
    const s = SEKH(b.scene); at(s.mesh, 0, 0, 0); b.heroes.push(s);
    const q = burst(b, '?', '#ffd23f', .8, 3.6, .3, .6, .12, 300);
    motes(b, 'dust', [-2, 2, 0, 5, -1, 3]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); q.redraw(t - .8); q.mesh.visible = t > .8; s.pose({ expr: 'worried', armL: .3, armR: .3, look: 1 }); };
    return b; } },
  // 13 POV: her view of the shining red lake, a soft jar framing the edge
  { t0: 17.95, t1: 19.3, name: 'over-the-shoulder: a lake of red', motionAmt: .2, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'lake', [[0, [-.9, 2.4, 6.4], [.4, 1.9, -1]], [1.35, [-.6, 2.3, 5.6], [.5, 1.9, -1]]], { fov: 48, margin: 2.1 });
    const sp = art(b, 500, 400, 3.0, sparkles, .6, 1.4, -.8);
    const jf = art(b, 300, 400, .9, (g, w, h, t) => jar(g, w / 2, h - 110, 1.0, 0, 1.2 + Math.sin(t * 2) * .1), .9, .25, -.6, { order: 3 });
    fgRel(b, c, 'amphora', -1, 2.4, .22, 1.3, 8, { reach: .3 });
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DAWN); ground(b, DAWN, 0); shafts(b, c, 0xffc0b0, 2, 7, .22);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); sp.redraw(t); jf.redraw(t); };
    return b; } },
  // 14 DOLLY INTO HER FACE: she thinks it's blood, licks her lips
  { t0: 19.3, t1: 20.65, name: 'she thought it was blood', motionAmt: .2, dutch: .12, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 44 });
    const c = P(b, 'lake', [[0, [.1, 2.6, 6.6], [0, 2.1, 0]], [1.35, [.05, 2.5, 5.2], [0, 2.1, 0]]], { fov: 44, margin: 2.0, blur: 6 });
    const s = SEKH(b.scene); at(s.mesh, 0, 0, .2); b.heroes.push(s);
    motes(b, 'dust', [-2, 2, 0, 5, -1, 3]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); s.pose({ expr: t > .35 ? 'happy' : 'shock', tongue: t > .6, armL: .3, armR: .3, look: .5, lookY: .5 }); };
    return b; } },
  // 15 LOW DOLLY: she slurps the lake, SLURP, the jar tipped up
  { t0: 20.65, t1: 22.0, name: 'drank every drop', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'lake', [[0, [.8, 1.2, 6.6], [0, 1.8, 0]], [1.35, [-.2, 1.3, 5.8], [0, 1.9, 0]]], { margin: 2.2 });
    const s = SEKH(b.scene); at(s.mesh, -.2, 0, .2); b.heroes.push(s);
    const sl = burst(b, 'SLURP!', '#ff6a7a', .5, 3.7, .5, .45, .1, 560);
    const pr = art(b, 200, 400, .9, (g, w, h, t) => pourArt(g, w, h, t), .15, 2.55, .5, { order: 6 });
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); sl.redraw(t - .2); sl.mesh.visible = t > .2; pr.redraw(t); pr.mesh.visible = t < 1.0; s.pose({ expr: 'squeeze', item: 'jar', tip: 2.7, armR: 2.6, armLen: 120, armL: .3, lean: -.06, look: 0 }); };
    return b; } },
  // 16 ARC + DUTCH: very, very drunk: stars circling her head, hiccups
  { t0: 22.0, t1: 23.4, name: 'very very drunk', motionAmt: .3, dutch: -.16, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'lake', [[0, [1.4, 2.2, 6.6], [0, 1.95, 0]], [1.4, [-1.0, 2.2, 6.4], [0, 1.95, 0]]], { fov: 48, margin: 2.3, blur: 3 });
    const s = SEKH(b.scene); at(s.mesh, 0, 0, .2); b.heroes.push(s);
    const st = art(b, 500, 300, 1.6, starsArt, 0, 4.1, .3, { order: 7 });
    const hb = art(b, 400, 600, 1.3, hicBubbles, -.7, 3.3, .3);
    const hic = burst(b, 'HIC!', '#ff8fa0', .75, 3.4, .4, .45, .12, 360);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); st.redraw(t); hb.redraw(t); hic.redraw(t - .7); hic.mesh.visible = t > .7; s.pose({ expr: 'dreamy', drunk: true, item: 'jar', tip: -.6, armR: 1.9, armL: 1.2, lean: Math.sin(t * 4) * .12, headDx: Math.sin(t * 4) * 14, look: 0 }); };
    return b; } },
  // 17 SIDE TRUCK: she stumbles home along the desert road
  { t0: 23.4, t1: 24.6, name: 'stumbled home', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'desert', [[0, [1.4, 2.1, 6.6], [1.0, 1.8, 0]], [1.2, [-.8, 2.1, 6.4], [-.5, 1.8, 0]]], { margin: 2.3 });
    const s = SEKH(b.scene); b.heroes.push(s);
    const st = art(b, 500, 300, 1.4, starsArt, 0, 4.0, .3, { order: 7 });
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xffd8a0, 2, 7, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); st.redraw(t); const x = lerp(1.5, -.9, t / 1.2) + Math.sin(t * 6) * .12; at(s.mesh, x, 0, .3); at(st.mesh, x, 4.0, .3); s.pose({ expr: 'dreamy', drunk: true, walk: .8, armL: 1.3, armR: 1.1, lean: Math.sin(t * 5) * .14, look: -1 }); };
    return b; } },
  // 18 she wobbles right past a frozen villager hiding behind a jar, eyes shut, never notices
  { t0: 24.6, t1: 25.75, name: 'walks right past a human', motionAmt: .2, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'desert', [[0, [-.2, 1.8, 6.4], [0, 1.6, 0]], [1.15, [.1, 1.75, 5.6], [0, 1.6, 0]]], { fov: 48, margin: 2.1 });
    const m = MAN(b.scene, 1); at(m.mesh, .75, 0, .6); b.heroes.push(m);
    const jr = art(b, 300, 400, 1.5, (g, w, h) => jar(g, w / 2, h - 110, 1.0, 0), .75, .75, 1.0, { order: 3 });
    const s = SEKH(b.scene); b.heroes.push(s);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, SUN); ground(b, SUN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); at(s.mesh, lerp(-1.9, .2, t / 1.15), 0, -.4); s.pose({ expr: 'squeeze', drunk: true, walk: .7, armL: 1.2, armR: 1.0, lean: Math.sin(t * 5) * .12, look: 1 }); m.pose({ expr: 'shock', armL: 2.7, armR: 2.7, armLen: 120, look: -1 }); };
    return b; } },
  // 19 PULL OUT: the villagers pop up and cheer; humanity saved (loops back to the hook)
  { t0: 25.75, t1: E, name: 'finale: humanity saved', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'nile', [[0, [0, 1.8, 5.6], [0, 1.55, 0]], [1.2, [.3, 2.2, 7.4], [0, 1.7, 0]]], { margin: 2.2 });
    const ms = [[-1.0, .3, 0], [0, .5, 1], [1.05, .2, 2], [-.5, -.7, 3]].map(([x, z, i]) => { const m = MAN(b.scene, i); at(m.mesh, x, 0, z); b.heroes.push(m); return m; });
    const sp = art(b, 500, 600, 3.0, sparkles, 0, 2.2, .6);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 4]);
    finish(b, HOT); ground(b, HOT, 0); shafts(b, c, 0xfff0c0, 2, 7, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); sp.redraw(t); ms.forEach((m, i) => m.pose({ expr: 'happy', armL: 2.5 + Math.sin(t * 9 + i) * .2, armR: 2.5 + Math.cos(t * 9 + i) * .2, armLen: 140, bob: 1.4, look: i % 2 ? -1 : 1 })); };
    return b; } },
];

const PUNCH = [[2.36, .92], [4.33, .92], [7.04, .9], [11.14, .9], [12.67, .92], [19.75, .9], [22.85, .9], [25.79, .9]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 already shows the drunk goddess at the red lake (no fade to black at the end, so the Short loops cleanly)
buildFilm(shots, E);
const LOOKS = [[0.8, 0.12, '255,170,160', 0.22, 0], [0.75, 0.05, '255,190,170', 0.18, 0], [0.5, 0.05, '255,210,120', 0.24, 1], [0.8, 0.05, '255,240,190', 0.2, 0], [0.4, 0.1, '255,210,120', 0.22, 1], [0.6, 0.05, '255,220,150', 0.24, 0], [0.8, 0.05, '255,240,190', 0.2, 0], [0.4, 0.1, '255,210,120', 0.22, 1], [0.2, 0.3, '255,170,90', 0.24, 1], [0.3, 0.2, '255,180,100', 0.22, 1], [0.8, 0.08, '180,200,255', 0.22, 0], [0.85, 0.12, '255,170,160', 0.22, 0], [0.85, 0.12, '255,170,160', 0.22, 0], [0.85, 0.12, '255,170,160', 0.2, 0], [0.85, 0.12, '255,170,160', 0.2, 0], [0.85, 0.12, '255,170,160', 0.22, 0], [0.85, 0.15, '255,200,140', 0.22, 0], [0.85, 0.15, '255,200,140', 0.2, 0], [0.8, 0.05, '255,240,190', 0.2, 0]];
FILM.post = looksPost(shots, LOOKS);
ready();
