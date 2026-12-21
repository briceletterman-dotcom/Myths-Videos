// Amaterasu and the cave of Ama-no-Iwato: the gods trick the sun out with a mirror (Kojiki / Nihon Shoki). V11 style via kit11.js.
import { THREE, at, shade, INK, SKIN, Bill, Hero, drawHero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, rackPlate, WARM, COOL, SUN, DAY, onPlate, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['ext', 'extLow', 'extHigh', 'extSide', 'inside', 'rice', 'weave', 'dark', 'mirror', 'shrine'].map(k => [k, `/plates/amaterasu/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/amaterasu.words.json')).json();
VO.env = await (await fetch('/data/amaterasu.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', HAIRBK = '#1e1a22', FIRE = 0xffd9b0, NIGHTC = 0xcfd4ff;

// ---------- costumes ----------
function sunHalo(g, hx, hy, t, k = 1) {
  const gl = g.createRadialGradient(hx, hy - 30, 60, hx, hy - 30, 300); gl.addColorStop(0, `rgba(255,230,140,${.75 * k})`); gl.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gl; g.fillRect(hx - 320, hy - 350, 640, 640);
  g.save(); g.translate(hx, hy - 30); g.rotate(t * .25); g.fillStyle = '#ffcf3a'; g.strokeStyle = INK; g.lineWidth = 6;
  for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); const ang = t * .25 + (i + 1) * Math.PI / 6; if (Math.cos(ang) < -.2) continue; g.beginPath(); g.moveTo(-26, -175); g.lineTo(0, -255 - (i % 2) * 30); g.lineTo(26, -175); g.closePath(); g.fill(); g.stroke(); }
  g.restore();
}
function longHair(g, hx, hy, col) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 108, hy - 80); g.quadraticCurveTo(hx + s * 160, hy + 80, hx + s * 140, hy + 300); g.lineTo(hx + s * 96, hy + 280); g.quadraticCurveTo(hx + s * 112, hy + 60, hx + s * 88, hy - 30); g.closePath(); g.fill(); g.stroke(); }); }
const kimono = (body, sash, collar = '#fff') => ({
  torso(g, cx, cy) { g.fillStyle = body; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = collar; g.beginPath(); g.moveTo(cx - 80, cy - 160); g.lineTo(cx + 10, cy - 20); g.lineTo(cx + 40, cy - 160); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.beginPath(); g.moveTo(cx + 80, cy - 160); g.lineTo(cx - 10, cy - 20); g.stroke();
    g.fillStyle = sash; g.fillRect(cx - 140, cy + 20, 280, 56); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(cx - 140, cy + 20, 280, 56); },
  overTorso(g, cx, cy) { g.fillStyle = body; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 110, cy + 80); g.lineTo(cx + 110, cy + 80); g.lineTo(cx + 165, cy + 290); g.quadraticCurveTo(cx, cy + 310, cx - 165, cy + 290); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = shade(body, .75); g.lineWidth = 5; g.beginPath(); g.moveTo(cx + 20, cy + 84); g.lineTo(cx + 40, cy + 296); g.stroke(); },
});
const cosAma = { body: '#fff4d6', sleeve: '#fff4d6', sleeveFrac: .95, cuff: '#e8483a', leg: SKIN, arm: SKIN, shoe: '#c23a2a', ...kimono('#fff4d6', '#e8483a', GOLD),
  behindHead(g, hx, hy, t, st) { sunHalo(g, hx, hy, t, st.glow ?? 1); longHair(g, hx, hy, HAIRBK); },
  head(g, hx, hy) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 80, hy - 128); for (let k = 0; k < 5; k++) { g.lineTo(hx - 80 + k * 32 + 16, hy - 168 - (k === 2 ? 20 : 0)); g.lineTo(hx - 80 + (k + 1) * 32, hy - 128); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#e8483a'; g.beginPath(); g.arc(hx, hy - 150, 11, 0, 7); g.fill(); g.stroke(); },
};
const cosSusa = { body: '#2f3f7a', sleeve: '#2f3f7a', sleeveFrac: .9, cuff: '#9fb4d8', pant: '#1e2a50', pantFrac: .95, shoe: '#2a1a10', leg: SKIN, arm: SKIN, ...kimono('#2f3f7a', '#9fb4d8', '#cfd8ff'),
  behindHead(g, hx, hy) { g.fillStyle = HAIRBK; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); for (let k = 0; k <= 14; k++) { const a = Math.PI * (0.9 + k / 14 * 1.2); const r = 170 + (k % 2) * 60; g.lineTo(hx + Math.cos(a) * r, hy - 40 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); },
  head(g, hx, hy, t) { g.fillStyle = HAIRBK; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 115, hy + 30); g.quadraticCurveTo(hx - 120, hy + 190, hx, hy + 230); g.quadraticCurveTo(hx + 120, hy + 190, hx + 115, hy + 30); g.quadraticCurveTo(hx, hy + 120, hx - 115, hy + 30); g.fill(); g.stroke();
    // a little storm cloud over his head
    const cx = hx + 10, cy = hy - 330 + Math.sin(t * 2) * 8; g.fillStyle = '#5a6078'; g.beginPath(); [[-70, 0, 55], [0, -30, 70], [70, 0, 55], [0, 20, 60]].forEach(([dx, dy, r]) => { g.moveTo(cx + dx + r, cy + dy); g.arc(cx + dx, cy + dy, r, 0, 7); }); g.fill(); g.stroke();
    if (Math.floor(t * 6) % 3 === 0) { g.strokeStyle = '#ffe36a'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - 10, cy + 60); g.lineTo(cx + 15, cy + 100); g.lineTo(cx - 5, cy + 110); g.lineTo(cx + 20, cy + 160); g.stroke(); } },
};
function godCos(body, sash, hairStyle, extra) { return { body, sleeve: body, sleeveFrac: .9, cuff: sash, pant: shade(body, .8), pantFrac: .95, shoe: '#2a1a10', leg: SKIN, arm: SKIN, ...kimono(body, sash),
  behindHead(g, hx, hy, t, st) { if (hairStyle === 'mizura') { g.fillStyle = st.hair || HAIRBK; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 145, hy + 40, 40, 70, 0, 0, 7); g.fill(); g.stroke(); }); } if (hairStyle === 'long') longHair(g, hx, hy, st.hair || HAIRBK); },
  head(g, hx, hy, t, st) { if (hairStyle === 'mizura') { g.fillStyle = st.hair || HAIRBK; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(hx, hy - 160, 46, 34, 0, 0, 7); g.fill(); g.stroke(); } extra && extra(g, hx, hy, t, st); } }; }
const cosUzume = godCos('#e85a8a', GOLD, 'long', (g, hx, hy) => { ['#fff', '#ffd23f', '#9fd0ff', '#fff'].forEach((c, i) => { g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(hx - 90 + i * 60, hy - 140 - Math.sin(i) * 10, 16, 0, 7); g.fill(); g.stroke(); }); });
cosUzume.prop = (g, x, y, a, t) => { g.save(); g.translate(x, y); g.rotate(-.4 + Math.sin(t * 8) * .4); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 20); g.lineTo(0, -200); g.stroke(); g.strokeStyle = '#6a4424'; g.lineWidth = 6; g.stroke(); for (let k = 0; k < 6; k++) { g.save(); g.translate(0, -60 - k * 26); g.rotate((k % 2 ? 1 : -1) * .9); g.fillStyle = '#3f9a48'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(0, -30, 16, 32, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-10, -120); g.lineTo(20, -120); g.lineTo(5, -70); g.lineTo(25, -70); g.lineTo(5, -20); g.lineTo(-5, -20); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const cosOmoi = godCos('#6a4a9a', GOLD, 'mizura', (g, hx, hy) => { g.fillStyle = '#eee'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 100, hy + 70); g.quadraticCurveTo(hx, hy + 290, hx + 100, hy + 70); g.quadraticCurveTo(hx, hy + 140, hx - 100, hy + 70); g.fill(); g.stroke(); });
const cosGodA = godCos('#3a8a6a', '#f2e6a0', 'mizura'), cosGodB = godCos('#d8792a', '#7a2a2a', 'mizura'), cosGodC = godCos('#4a6ab8', '#f2c14e', 'long'), cosGodD = godCos('#b83a3a', '#2a2a3a', 'mizura');
const cosTaji = { body: '#c9a06a', sleeve: '#c9a06a', sleeveFrac: .25, pant: '#6a3a1e', pantFrac: .9, shoe: '#2a1a10', leg: SKIN, arm: SKIN,
  torso(g, cx, cy) { g.fillStyle = SKIN; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#c9a06a'; g.beginPath(); g.moveTo(cx - 140, cy - 160); g.lineTo(cx - 40, cy - 160); g.lineTo(cx - 70, cy + 60); g.lineTo(cx - 140, cy + 60); g.fill(); g.beginPath(); g.moveTo(cx + 140, cy - 160); g.lineTo(cx + 40, cy - 160); g.lineTo(cx + 70, cy + 60); g.lineTo(cx + 140, cy + 60); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach(s => { g.beginPath(); g.arc(cx + s * 30, cy - 60, 34, .2, 2.9); g.stroke(); }); g.fillStyle = '#e8483a'; g.fillRect(cx - 140, cy + 50, 280, 34); },
  behindHead(g, hx, hy, t, st) { g.fillStyle = HAIRBK; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 145, hy + 40, 40, 70, 0, 0, 7); g.fill(); g.stroke(); }); },
  head(g, hx, hy) { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(hx - 130, hy - 118, 260, 34, 14); g.fill(); g.stroke(); g.fillStyle = HAIRBK; g.beginPath(); g.moveTo(hx - 110, hy + 50); g.quadraticCurveTo(hx, hy + 200, hx + 110, hy + 50); g.quadraticCurveTo(hx, hy + 110, hx - 110, hy + 50); g.fill(); g.stroke(); } };
const cosPriest = { body: '#fbfbf6', sleeve: '#fbfbf6', sleeveFrac: .95, pant: '#e8e2d0', pantFrac: .95, shoe: '#2a1a10', leg: SKIN, arm: SKIN, ...kimono('#fbfbf6', '#c23a2a', '#e8e2d0'),
  head(g, hx, hy) { g.fillStyle = '#1a1a1e'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 70, hy - 120); g.quadraticCurveTo(hx - 80, hy - 290, hx + 10, hy - 300); g.quadraticCurveTo(hx + 90, hy - 260, hx + 70, hy - 120); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.ellipse(hx, hy - 125, 110, 24, 0, 0, 7); g.fill(); g.stroke(); } };
function mk(scene, cos, hair, h = 3.2) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const AMA = (s, h = 3.3) => mk(s, cosAma, HAIRBK, h);

// ---------- props ----------
function horseArt(g, w, h, t) { g.save(); g.translate(w / 2, h / 2); g.rotate(Math.sin(t * 5) * .25 + .3); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  [[-110, 1], [-60, -1], [80, 1], [130, -1]].forEach(([x, s]) => { g.fillStyle = '#e8dcc8'; g.beginPath(); g.roundRect(x - 18, 40, 36, 150 + s * Math.sin(t * 14) * 20, 14); g.fill(); g.stroke(); g.fillStyle = '#3a2a1e'; g.beginPath(); g.roundRect(x - 22, 170 + s * Math.sin(t * 14) * 20, 44, 30, 8); g.fill(); g.stroke(); });
  g.fillStyle = '#f4ecdc'; g.beginPath(); g.ellipse(0, 0, 210, 100, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#8a5a30'; [[-90, -20, 60, 40], [40, 20, 50, 34], [120, -40, 40, 30]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(x, y, a, b, .3, 0, 7); g.fill(); });
  g.fillStyle = '#f4ecdc'; g.beginPath(); g.moveTo(150, -40); g.quadraticCurveTo(220, -170, 260, -190); g.lineTo(330, -150); g.quadraticCurveTo(320, -110, 280, -110); g.quadraticCurveTo(240, -60, 200, 40); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.ellipse(270, -165, 20, 24, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(274, -162, 8, 0, 7); g.fill(); g.fillStyle = '#3a2a1e'; g.beginPath(); g.moveTo(170, -110); for (let k = 0; k < 5; k++) g.lineTo(150 + k * 22, -150 - (k % 2) * 40); g.lineTo(250, -190); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-205, -10); g.quadraticCurveTo(-300, -60 + Math.sin(t * 9) * 20, -290, 80); g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.lineWidth = 14; g.strokeStyle = '#3a2a1e'; g.stroke(); g.restore(); }
function tubArt(g, w, h) { g.lineJoin = 'round'; g.fillStyle = '#a8703a'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(60, 40); g.lineTo(w - 60, 40); g.lineTo(w - 20, h - 10); g.lineTo(20, h - 10); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = '#6a4424'; g.lineWidth = 5; for (let x = 100; x < w - 60; x += 60) { g.beginPath(); g.moveTo(x, 44); g.lineTo(x - (x - w / 2) * .1, h - 14); g.stroke(); } g.strokeStyle = '#3a3a3a'; g.lineWidth = 16; [70, h - 50].forEach(y => { g.beginPath(); g.moveTo(40, y); g.lineTo(w - 40, y); g.stroke(); }); g.fillStyle = '#c8905a'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(w / 2, 40, w / 2 - 60, 30, 0, 0, 7); g.fill(); g.stroke(); }
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640, t0 = 0) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); bb.t0 = t0; return bb; }
function confetti(g, w, h, t) { const cols = ['#ff5a8a', '#ffd23f', '#5ad0ff', '#7aff8a', '#fff']; for (let i = 0; i < 46; i++) { const x = (i * 97 % w), y = ((i * 131 + t * (180 + i % 5 * 40)) % (h + 80)) - 40; g.save(); g.translate(x + Math.sin(t * 3 + i) * 20, y); g.rotate(t * 4 + i); g.fillStyle = cols[i % 5]; g.fillRect(-12, -7, 24, 14); g.restore(); } }
function godRow(b, list) { return list.map(([cos, x, z, hair, h]) => { const g = mk(b.scene, cos, hair || HAIRBK, h || 3.1); at(g.mesh, x, 0, z); b.heroes.push(g); return g; }); }
const GODS = (b, xs) => godRow(b, [[cosGodA, xs[0], xs[1]], [cosGodB, xs[2], xs[3], '#4a2a14'], [cosGodC, xs[4], xs[5], '#2a2a4a'], [cosGodD, xs[6], xs[7]]]);

const E = 40.8;
let DARK = 0, SUNUP = 0; // world-light level used by the post grade (1 = sun gone)
const shots = [
  // 1 HOOK: inside the cave, the glowing sun goddess sulking with her arms crossed; dolly in
  { t0: 0, t1: 2.74, name: 'hook: the sun hides in a cave', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'inside', [[0, [.6, 2.6, 7.6], [0, 2.3, 0]], [2.74, [.2, 2.2, 4.3], [0, 2.05, 0]]], { margin: 2.0 });
    const a = AMA(b.scene); at(a.mesh, 0, 0, 0); b.heroes.push(a);
    fgRel(b, c, 'rock', -1, 2.6, .24, 1.7, 9, { reach: .3, at: 2.7 }); motes(b, 'sparkle', [-3, 3, 0, 6, -2, 5]);
    finish(b, 0xfff2d0); ground(b, 0xfff2d0, 0); shafts(b, c, 0xffe29a, 2, 6, .26);
    b.update = (t) => { DARK = 0; c(b.camera, t); animFg(b, t); a.pose({ expr: t < 1.4 ? 'sad' : 'determined', armL: 2.75, armR: 2.75, armLen: 115, look: -1, bob: .4 }); };
    return b; } },
  // 2 INSERT: push in on the mirror; it flashes
  { t0: 2.74, t1: 4.98, name: 'insert: the mirror', motionAmt: .25, whipOut: 1, whipAmt: .3, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'mirror', [[0, [0, 2.4, 7.4], [0, 2.4, 0]], [2.24, [0, 2.6, 5.4], [0, 2.6, 0]]], { fov: 46, margin: 1.5, dy: .5 });
    const p = onPlate(b, .473, .39, .3); const s = b.plate.geometry.parameters.width;
    const gl = new Bill(b.scene, 500, 500, s * .5, (g, w, h, t) => { const k = ss(1.4, 1.7, t) * (1 - ss(1.9, 2.24, t)) + .25; g.save(); g.translate(w / 2, h / 2); g.rotate(t * .8); g.fillStyle = `rgba(255,250,220,${k})`; for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(0, -230 * k); g.lineTo(16, 0); g.lineTo(0, 230 * k); g.lineTo(-16, 0); g.closePath(); g.fill(); } g.restore(); }, { center: true, order: 4, depthWrite: false }); gl.mesh.position.copy(p).add(new THREE.Vector3(-s * .08, s * .08, 0)); b.bills.push(gl);
    motes(b, 'sparkle', [-2, 2, 1, 5, 0, 5]); motes(b, 'embers', [-2, 2, 0, 5, -1, 4]);
    finish(b, WARM);
    b.update = (t) => { c(b.camera, t); gl.redraw(t); };
    return b; } },
  // 3 LOW ANGLE: Susanoo stomps through her rice fields, dutch
  { t0: 4.98, t1: 7.65, name: 'susanoo wrecks the fields', motionAmt: .35, dutch: .12, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'rice', [[0, [.6, .9, 6.6], [0, 2.8, 0]], [2.67, [-.4, 1.1, 5.4], [0, 2.6, 0]]], { fov: 54, margin: 2.1 });
    const s = mk(b.scene, cosSusa, HAIRBK, 3.5); at(s.mesh, 0, 0, 0); b.heroes.push(s);
    fgRel(b, c, 'rock', 1, 2.4, .22, 1.4, 9, { reach: .26 }); motes(b, 'dust', [-3, 3, 0, 5, -2, 5]);
    finish(b, 0xf0e6ff); ground(b, 0xf0e6ff, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); s.pose({ expr: 'happy', armL: 2.4 + Math.sin(t * 10) * .3, armR: 1.4, walk: 1, look: 1 }); };
    return b; } },
  // 4 TILT DOWN: a horse crashes through the weaving-hall roof
  { t0: 7.65, t1: 10.29, name: 'horse through the roof', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'weave', [[0, [.4, 6.2, 7.6], [.6, 6.4, 0]], [1.6, [.2, 3.4, 7.0], [.3, 2.6, 0]], [2.64, [.1, 2.6, 6.2], [.2, 2.2, 0]]], { margin: 2.3 });
    const a = AMA(b.scene); at(a.mesh, -.8, 0, .4); b.heroes.push(a);
    const m = mk(b.scene, cosGodC, '#2a2a4a', 3.0); at(m.mesh, 1.6, 0, -.3); b.heroes.push(m);
    const hs = new Bill(b.scene, 700, 500, 2.2, horseArt, { center: true, order: 3 }); b.bills.push(hs);
    const crash = burst(b, 'CRASH!', '#ffd23f', .4, 4.8, -.4, 1.2, .1, 640);
    motes(b, 'dust', [-3, 3, 0, 7, -2, 5]);
    finish(b, WARM); ground(b, WARM, 0); shafts(b, c, 0xc8d8ff, 2, 6, .26);
    b.update = (t) => { c(b.camera, t); animFg(b, t); hs.redraw(t); crash.redraw(t - 1.95); crash.mesh.visible = t > 1.95; const u = ss(.2, 1.95, t); at(hs.mesh, lerp(.9, .4, u), lerp(8.5, 1.1, u * u), .1); const hit = t > 1.95; a.pose({ expr: hit ? 'shock' : 'worried', armL: hit ? 2.5 : .3, armR: hit ? 2.5 : .3, look: 1, lookY: hit ? 0 : -1 }); m.pose({ expr: hit ? 'shock' : 'worried', armL: 2.2, armR: .3, look: -1, lookY: -1 }); };
    return b; } },
  // 5 PULL-OUT: she storms into the cave and the light leaves with her
  { t0: 10.29, t1: 13.29, name: 'she seals herself in', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'ext', [[0, [.6, 2.4, 5.2], [.4, 2.2, -1]], [3.0, [0, 3.0, 10.4], [0, 2.6, -1]]], { margin: 2.4 });
    const a = AMA(b.scene); b.heroes.push(a);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 6]);
    finish(b, 0xfff0d8); ground(b, 0xfff0d8, .05);
    b.update = (t) => { c(b.camera, t); animFg(b, t); const u = ss(.6, 2.6, t); at(a.mesh, lerp(.4, -.7, u), 0, lerp(-.6, -2.4, u)); a.mesh.visible = u < .98; a.pose({ expr: 'determined', walk: u > 0 && u < 1 ? 1 : 0, armL: 2.75, armR: 2.75, armLen: 115, look: -1, glow: 1 - u * .5 }); DARK = ss(1.8, 3.0, t) * .55; };
    return b; } },
  // 6 HIGH WIDE: the whole world goes dark, slow push
  { t0: 13.29, t1: 14.83, name: 'the world went dark', motionAmt: .2, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = true;
    const c = P(b, 'dark', [[0, [0, 4.4, 8.4], [0, 2.4, -2]], [1.54, [0, 4.0, 7.0], [0, 2.4, -2]]], { margin: 1.8 });
    motes(b, 'frost', [-4, 4, 0, 8, -3, 6]);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); DARK = .55 + ss(0, .8, t) * .3; };
    return b; } },
  // 7 SIDE: eight million gods panic... then the party starts (speed ramp, confetti)
  { t0: 14.83, t1: 18.33, name: 'gods panic, then party', motionAmt: .3, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'extSide', [[0, [-1.2, 2.4, 6.8], [-.4, 2.1, 0]], [2.0, [-.3, 2.4, 6.4], [0, 2.1, 0]], [3.5, [1.0, 2.6, 7.6], [.4, 2.3, 0]]], { margin: 2.2 });
    const gs = GODS(b, [-2.3, -.4, -.8, .2, .8, -.3, 2.3, -.5]);
    const cf = new Bill(b.scene, 800, 1300, 7, confetti, { center: true, order: 6, depthWrite: false }); at(cf.mesh, 0, 3.4, 1.2); b.bills.push(cf);
    const pt = burst(b, 'PARTY!', '#ff5a8a', 0, 4.6, -.4, 1.2, -.1, 640);
    motes(b, 'embers', [-4, 4, 0, 6, -2, 6]);
    finish(b, FIRE); ground(b, FIRE, .07);
    b.update = (t) => { c(b.camera, t); animFg(b, t); const p = t > 2.2; cf.mesh.visible = p; cf.redraw(t); pt.redraw(t - 2.2); pt.mesh.visible = p; DARK = p ? .2 : .45;
      gs.forEach((g, i) => g.pose(p ? { expr: 'happy', armL: 2.4 + Math.sin(t * 9 + i) * .4, armR: 2.4 + Math.cos(t * 9 + i) * .4, lean: Math.sin(t * 8 + i) * .08, bob: 1.5 } : { expr: i % 2 ? 'shock' : 'worried', armL: 2.6, armR: 2.6, headDx: Math.sin(t * 30 + i * 2) * 8, look: i < 2 ? 1 : -1 })); };
    return b; } },
  // 8 TILT UP from the gods to the mirror hung on the sacred tree
  { t0: 18.33, t1: 20.04, name: 'tilt up: mirror on the tree', motionAmt: .25, build() {
    const b = base({ fov: 52 }); FILM.tiltBills = true;
    const c = P(b, 'ext', [[0, [-.5, 1.9, 6.6], [-.8, 2.0, 0]], [1.71, [-.7, 2.1, 6.4], [-2.0, 5.4, 0]]], { fov: 52, margin: 2.4 });
    const o = mk(b.scene, cosOmoi, '#bbb', 3.1); at(o.mesh, -.9, 0, .6); b.heroes.push(o);
    motes(b, 'sparkle', [-3, 3, 2, 9, -2, 4]); motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, FIRE); ground(b, FIRE, .06);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); DARK = .2; o.mesh.visible = t < 1.3; o.pose({ expr: 'smug', armL: 2.8, armR: .3, lookY: -1, look: -1 }); };
    return b; } },
  // 9 LOW ARC: Uzume dances on the upturned tub
  { t0: 20.04, t1: 22.48, name: 'uzume dances on the tub', motionAmt: .3, build() {
    const b = base({ fov: 52 }); FILM.tiltBills = true;
    const c = P(b, 'ext', [[0, [1.6, 1.3, 5.8], [0, 2.6, 0]], [2.44, [-1.5, 1.4, 5.8], [0, 2.7, 0]]], { fov: 52, margin: 2.2 });
    const tub = new Bill(b.scene, 700, 360, 1.0, tubArt, { order: 1 }); at(tub.mesh, 0, 0, 0); b.bills.push(tub);
    const u = mk(b.scene, cosUzume, HAIRBK, 3.1); at(u.mesh, 0, .93, .05); b.heroes.push(u);
    const tub_sh = null;
    motes(b, 'embers', [-3, 3, 0, 6, -2, 5]); motes(b, 'sparkle', [-3, 3, 1, 6, -2, 4]);
    finish(b, FIRE); ground(b, FIRE, .07);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); DARK = .15; u.pose({ expr: 'happy', armL: 2.0 + Math.sin(t * 7) * .8, armR: 2.2 + Math.cos(t * 7) * .7, lean: Math.sin(t * 7) * .12, dy: -Math.abs(Math.sin(t * 7)) * 10, shadow: false }); };
    return b; } },
  // 10 SIDE TRUCK: the gods roar with laughter
  { t0: 22.48, t1: 24.67, name: 'gods roar with laughter', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'extSide', [[0, [1.6, 2.3, 6.2], [.8, 2.1, 0]], [2.19, [-1.0, 2.3, 6.2], [-.4, 2.1, 0]]], { margin: 2.1 });
    const gs = GODS(b, [-2.4, -.3, -.8, .3, .8, -.2, 2.4, -.4]);
    const ha = [[-1.6, 4.4], [.6, 4.6], [2.2, 4.3]].map(([x, y], i) => burst(b, 'HA!', '#ffd23f', x, y, -.2, .8, (i - 1) * .25, 400));
    motes(b, 'embers', [-4, 4, 0, 6, -2, 6]);
    finish(b, FIRE); ground(b, FIRE, .07);
    b.update = (t) => { c(b.camera, t); animFg(b, t); DARK = .15; ha.forEach((x, i) => x.redraw(t + i * .3)); gs.forEach((g, i) => g.pose({ expr: 'happy', armL: 2.3 + Math.sin(t * 10 + i) * .25, armR: .4, lean: Math.sin(t * 11 + i) * .1, bob: 1 })); };
    return b; } },
  // 11 INSIDE: Amaterasu presses her ear to the boulder, curious; dolly in
  { t0: 24.67, t1: 26.53, name: 'amaterasu gets curious', motionAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'inside', [[0, [-.9, 2.4, 6.4], [.2, 2.2, -.6]], [1.86, [-.5, 2.2, 4.4], [.3, 2.05, -.6]]], { fov: 48, margin: 2.0 });
    const a = AMA(b.scene); at(a.mesh, .3, 0, -.6); b.heroes.push(a);
    const q = burst(b, '?', '#ffd23f', 1.4, 3.9, -.6, .8, .1, 300);
    fgRel(b, c, 'rock', 1, 2.5, .2, 1.5, 9, { reach: .28 }); motes(b, 'sparkle', [-3, 3, 0, 6, -2, 5]);
    finish(b, 0xfff2d0); ground(b, 0xfff2d0, 0);
    b.update = (t) => { c(b.camera, t); animFg(b, t); q.redraw(t - .5); q.mesh.visible = t > .5; DARK = 0; a.pose({ expr: 'worried', armL: .3, armR: 2.9, armLen: 120, look: 1, headDx: 12 }); };
    return b; } },
  // 12 OVER THE SHOULDER: the old god of wisdom calls through the boulder, gods hushing behind
  { t0: 26.53, t1: 28.76, name: 'we found a brighter goddess', motionAmt: .25, dutch: -.08, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'ext', [[0, [-.6, 2.4, 6.8], [-.2, 2.2, -1]], [2.23, [-.2, 2.3, 5.2], [-.2, 2.1, -1]]], { margin: 2.0 });
    const o = mk(b.scene, cosOmoi, '#bbb', 3.1); at(o.mesh, -.3, 0, -.3); b.heroes.push(o);
    const gs = godRow(b, [[cosGodA, -2.0, -.9], [cosGodB, 1.5, -1.0, '#4a2a14']]);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, FIRE); ground(b, FIRE, .06);
    b.update = (t) => { c(b.camera, t); DARK = .15; o.pose({ expr: 'smug', talking: true, armL: 2.5, armR: 2.5, armLen: 120, look: -1 }); gs.forEach((g, i) => g.pose({ expr: 'squeeze', armL: i ? .3 : 2.9, armR: i ? 2.9 : .3, armLen: 120, bob: .5 })); };
    return b; } },
  // 13 LOW PUSH: she peeks out beside the boulder, light spilling
  { t0: 28.76, t1: 30.36, name: 'she peeks out', motionAmt: .25, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = true;
    const c = P(b, 'extLow', [[0, [.6, 1.2, 7.0], [.2, 2.6, 0]], [1.6, [.4, 1.5, 5.4], [.1, 2.3, 0]]], { margin: 2.0 });
    const a = AMA(b.scene); at(a.mesh, -.2, 0, 0); b.heroes.push(a);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 4]);
    finish(b, 0xfff0d8); ground(b, 0xfff0d8, 0); shafts(b, c, 0xffe29a, 3, 6, .3);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); DARK = .2; a.pose({ expr: 'worried', armL: 1.7, armR: .4, lean: -.12, look: 1, glow: .8 }); };
    return b; } },
  // 14 POV: her own face in the mirror, double-take with a snap zoom
  { t0: 30.36, t1: 31.65, name: 'pov: her reflection', motionAmt: .2, build() {
    const b = base({ fov: 44 });
    const c = P(b, 'mirror', [[0, [0, 2.6, 6.2], [0, 2.6, 0]], [1.29, [0, 2.7, 5.4], [0, 2.7, 0]]], { fov: 44, margin: 1.45, dy: .7 });
    const p = onPlate(b, .473, .39, .3); const s = b.plate.geometry.parameters.width; let tt = 0;
    const face = new Bill(b.scene, 640, 640, s * .36, (g, w, h, t) => { g.save(); g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 6, 0, 7); g.clip(); g.fillStyle = 'rgba(255,214,140,.55)'; g.fillRect(0, 0, w, h); const k = 1.25; g.translate(w / 2 - 320 * k, h / 2 - 380 * k); g.scale(k, k); drawHero(g, { expr: tt > .45 ? 'happy' : 'shock', hair: HAIRBK, armL: .3, armR: .3, bob: 0 }, cosAma, t); g.restore(); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(w * .32, h * .28, 70, 26, -.6, 0, 7); g.fill(); }, { center: true, order: 4 });
    face.mesh.position.copy(p); b.bills.push(face);
    motes(b, 'sparkle', [-2, 2, 1, 5, 0, 5]);
    finish(b, 0xffffff);
    b.update = (t) => { tt = t; c(b.camera, t); face.redraw(t); DARK = .1; };
    return b; } },
  // 15 SIDE TRUCK: the strong god pulls her out by the hand
  { t0: 31.65, t1: 33.51, name: 'strong god pulls her out', motionAmt: .3, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'ext', [[0, [-1.4, 2.4, 6.8], [-.6, 2.2, -.6]], [1.86, [.6, 2.4, 6.4], [.2, 2.2, -.6]]], { margin: 2.1 });
    const tj = mk(b.scene, cosTaji, HAIRBK, 3.7); b.heroes.push(tj);
    const a = AMA(b.scene); b.heroes.push(a);
    const yk = burst(b, 'YANK!', '#ffd23f', .6, 4.8, -.6, 1.0, .12, 640);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 5]); motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, 0xfff0d8); ground(b, 0xfff0d8, .04); shafts(b, c, 0xffe29a, 3, 7, .3);
    b.update = (t) => { c(b.camera, t); const u = ss(.3, 1.2, t); at(tj.mesh, lerp(.6, 1.5, u), 0, -.2); at(a.mesh, lerp(-1.3, .1, u), 0, lerp(-1.4, -.3, u)); yk.redraw(t - .3); yk.mesh.visible = t > .3; DARK = .2 - u * .2;
      tj.pose({ expr: 'determined', armL: 1.4, armR: .3, lean: -.1 * u, look: -1 }); a.pose({ expr: 'shock', armL: .3, armR: 1.4, look: 1, glow: 1 }); };
    return b; } },
  // 16 HIGH WIDE: the dark valley floods with sunrise
  { t0: 33.51, t1: 34.9, name: 'the sun came back', motionAmt: .2, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = true;
    const c = P(b, 'dark', [[0, [0, 3.8, 7.6], [0, 2.6, -2]], [1.39, [0, 4.2, 8.6], [0, 3.0, -2]]], { margin: 1.9 });
    const p = onPlate(b, .5, .36, .5); const s = b.plate.geometry.parameters.width;
    const sun = new Bill(b.scene, 600, 600, s * .3, (g, w, h, t) => { const gl = g.createRadialGradient(300, 300, 40, 300, 300, 300); gl.addColorStop(0, 'rgba(255,240,170,1)'); gl.addColorStop(.35, 'rgba(255,200,80,.9)'); gl.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = gl; g.fillRect(0, 0, 600, 600); g.fillStyle = '#ffd23f'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(300, 300, 110, 0, 7); g.fill(); g.stroke(); }, { center: true, order: 2, depthWrite: false }); b.bills.push(sun);
    motes(b, 'sparkle', [-4, 4, 0, 8, -3, 6]);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); const u = ss(0, 1.1, t); sun.mesh.position.copy(p).add(new THREE.Vector3(0, -s * .12 * (1 - u), 0)); sun.mesh.scale.setScalar(.6 + .4 * u); DARK = 0; SUNUP = u; };
    return b; } },
  // 17 CRANE DOWN to Ise Shrine at sunrise: the mirror is said to be inside
  { t0: 34.9, t1: 37.79, name: 'ise shrine', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'shrine', [[0, [0, 6.4, 9.4], [0, 4.8, -2]], [2.89, [.2, 2.6, 7.2], [0, 2.4, -1]]], { margin: 2.4 });
    const pr = mk(b.scene, cosPriest, HAIRBK, 3.1); at(pr.mesh, .9, 0, -.6); b.heroes.push(pr);
    motes(b, 'dust', [-4, 4, 0, 8, -2, 8]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xffe8b0, 3, 7, .3);
    b.update = (t) => { c(b.camera, t); animFg(b, t); DARK = 0; pr.pose({ expr: 'smug', armL: .3, armR: .3, look: -1 }); };
    return b; } },
  // 18 FINALE: Amaterasu tries to sneak a look, the priest blocks her; arc and pull out
  { t0: 37.79, t1: E, name: 'finale: no one may see it', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'shrine', [[0, [1.6, 2.3, 4.8], [0, 2.1, -.6]], [1.6, [0, 2.4, 5.6], [0, 2.2, -.6]], [3.01, [-1.1, 3.0, 8.4], [0, 2.6, -.6]]], { margin: 2.1 });
    const pr = mk(b.scene, cosPriest, HAIRBK, 3.1); at(pr.mesh, .8, 0, -.4); b.heroes.push(pr);
    const a = AMA(b.scene, 3.2); at(a.mesh, -1.0, 0, -.6); b.heroes.push(a);
    const no = burst(b, 'NO PEEKING!', '#ff5a5a', .1, 4.2, -.4, .7, -.08, 900);
    motes(b, 'dust', [-4, 4, 0, 8, -2, 8]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xffe8b0, 3, 7, .3);
    b.update = (t) => { c(b.camera, t); animFg(b, t); no.redraw(t - .7); no.mesh.visible = t > .7; DARK = 0; pr.pose({ expr: 'determined', armL: .3, armR: t > .6 ? 2.0 : .3, armLen: 140, look: -1 }); a.pose({ expr: t > .7 ? 'worried' : 'smug', armL: .3, armR: .3, lean: t < .7 ? .1 : 0, look: 1, glow: .9 }); };
    return b; } },
];

const PUNCH = [[4.42, .93], [9.82, .9], [14.21, .93], [17.88, .9], [23.39, .92], [31.05, .88], [32.64, .92], [39.16, .92]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false;
buildFilm(shots, E);
const LOOKS = [[0.5, 0.35, '255,220,140', 0.22, 0], [0.45, 0.3, '255,200,120', 0.2, 1], [0.8, 0.1, '255,230,160', 0.18, 0], [0.5, 0.1, '200,215,255', 0.2, 0], [0.4, 0.45, '255,200,120', 0.2, 0], [0.5, 0.3, '150,170,255', 0.12, 0], [0.2, 0.6, '255,170,80', 0.22, 1], [0.8, 0.25, '255,200,120', 0.2, 1], [0.3, 0.7, '255,170,80', 0.22, 1], [0.8, 0.6, '255,170,80', 0.22, 1], [0.5, 0.4, '255,220,140', 0.22, 0], [0.2, 0.65, '255,170,80', 0.2, 1], [0.3, 0.5, '255,220,140', 0.24, 0], [0.45, 0.35, '255,230,170', 0.22, 0], [0.3, 0.45, '255,220,140', 0.24, 0], [0.5, 0.2, '255,220,140', 0.25, 0], [0.6, 0.15, '255,230,170', 0.22, 0], [0.6, 0.15, '255,230,170', 0.22, 0]];
FILM.post = looksPost(shots, LOOKS, (g, t) => {
  const si = shots.findIndex(q => t >= q.t0 && t < q.t1); if (si === 15 && SUNUP > 0) { g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(W * .5, H * .2, 0, W * .5, H * .2, H); gr.addColorStop(0, `rgba(255,200,110,${.5 * SUNUP})`); gr.addColorStop(1, `rgba(255,170,90,${.2 * SUNUP})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
  if (DARK > 0) { g.fillStyle = `rgba(10,14,40,${DARK * .75})`; g.fillRect(0, 0, W, H); }
  if (t > 30.36 && t < 30.6) { g.fillStyle = `rgba(255,245,210,${.6 * (1 - ss(30.36, 30.6, t))})`; g.fillRect(0, 0, W, H); }
  if (t > 33.51 && t < 34.2) { g.fillStyle = `rgba(255,236,170,${.5 * (1 - ss(33.51, 34.2, t))})`; g.fillRect(0, 0, W, H); }
});
ready();
