// Baby Hermes steals Apollo's cattle on the day he is born (Homeric Hymn to Hermes). V11 style via kit11.js (helpers copied from thor11.js).
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, rackPlate, WARM, COOL, SUN, DAY, onPlate, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['cave', 'caveHigh', 'caveDoor', 'meadow', 'path', 'meadowLow', 'olympus', 'olympusLow', 'lyre'].map(k => [k, `/plates/hermes/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/hermes.words.json')).json();
VO.env = await (await fetch('/data/hermes.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', CURL = '#6a3f1c', BLOND = '#f2c14e', MOON = 0xc8d4ff, LAMP = 0xffe0b8;

// ---------- props ----------
function lyre(g, x, y, ang = 0, sc = 1, t = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.lineJoin = 'round'; g.lineCap = 'round';
  [-1, 1].forEach(s => { g.strokeStyle = INK; g.lineWidth = 24; g.beginPath(); g.moveTo(s * 50, 0); g.quadraticCurveTo(s * 120, -120, s * 70, -230); g.stroke(); g.strokeStyle = '#c8924a'; g.lineWidth = 14; g.stroke(); });
  g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(-80, -220); g.lineTo(80, -220); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 12; g.stroke();
  g.strokeStyle = '#fff6d0'; g.lineWidth = 3; for (let k = -3; k <= 3; k++) { const v = Math.sin(t * 40 + k) * (t > 0 ? 2 : 0); g.beginPath(); g.moveTo(k * 14, -215); g.quadraticCurveTo(k * 14 + v, -110, k * 12, -10); g.stroke(); }
  g.fillStyle = '#7a5a2e'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(0, 10, 95, 62, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#a8803e'; [[-40, -5], [0, -18], [40, -5], [-20, 30], [25, 30]].forEach(([px, py]) => { g.beginPath(); g.ellipse(px, py, 22, 15, 0, 0, 7); g.fill(); }); g.restore(); }
function tortoise(g, x, y, sc = 1, t = 0, scared = 0) { g.save(); g.translate(x, y); g.scale(sc, sc); g.lineJoin = 'round';
  g.fillStyle = '#8ac46a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(-110, -10 + Math.sin(t * 6) * 3, 36, 30, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-118, -18, 12, 14, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(-122, -16, scared ? 3 : 6, 0, 7); g.fill();
  [-60, 60].forEach(px => { g.fillStyle = '#8ac46a'; g.beginPath(); g.ellipse(px, 30, 20, 16, 0, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = '#7a5a2e'; g.beginPath(); g.ellipse(0, 0, 95, 60, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#a8803e'; [[-40, -20], [0, -38], [40, -20]].forEach(([px, py]) => { g.beginPath(); g.ellipse(px, py, 20, 13, 0, 0, 7); g.fill(); }); g.restore(); }
function twigs(g, fx, fy, s) { g.strokeStyle = INK; g.lineWidth = 9; g.lineCap = 'round'; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(fx - 30, fy + k * 5); g.lineTo(fx + 34, fy - 6 + k * 7); g.stroke(); } g.strokeStyle = '#6a8a3a'; g.lineWidth = 5; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(fx - 30, fy + k * 5); g.lineTo(fx + 34, fy - 6 + k * 7); g.stroke(); } g.fillStyle = '#4a9a48'; g.strokeStyle = INK; g.lineWidth = 3; [[-24, -12], [28, -14], [8, 10]].forEach(([dx, dy]) => { g.beginPath(); g.ellipse(fx + dx, fy + dy, 12, 6, .5, 0, 7); g.fill(); g.stroke(); }); }
function rope(g, x, y, t) { g.strokeStyle = '#c8a46a'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 120, y + 120 + Math.sin(t * 3) * 10, 640, y + 40); g.stroke(); }

// ---------- costumes ----------
function curls(g, hx, hy, col, n = 9, r = 150) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < n; i++) { const a = Math.PI * (1.05 + i / (n - 1) * .9); g.beginPath(); g.arc(hx + Math.cos(a) * r, hy - 40 + Math.sin(a) * r * .95, 40, 0, 7); g.fill(); g.stroke(); } }
const cosBaby = { body: '#ffe2c8', sleeve: '#ffe2c8', sleeveFrac: .1, leg: '#ffe2c8', arm: '#ffe2c8',
  torso(g, cx, cy) { g.fillStyle = '#ffe2c8'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = 'rgba(200,140,110,.6)'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy - 10, 10, 0, 7); g.stroke(); g.fillStyle = '#ffb8a0'; [-1, 1].forEach(s => { g.beginPath(); g.arc(cx + s * 50, cy - 90, 9, 0, 7); g.fill(); });
    g.strokeStyle = GOLD; g.lineWidth = 16; g.beginPath(); g.moveTo(cx - 140, cy - 150); g.lineTo(cx + 140, cy + 20); g.stroke(); },
  overTorso(g, cx, cy) { g.fillStyle = '#fbfbf6'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 128, cy + 60); g.lineTo(cx + 128, cy + 60); g.quadraticCurveTo(cx + 130, cy + 190, cx + 40, cy + 215); g.lineTo(cx - 40, cy + 215); g.quadraticCurveTo(cx - 130, cy + 190, cx - 128, cy + 60); g.closePath(); g.fill(); g.stroke(); g.fillStyle = GOLD; [-1, 1].forEach(s => { g.beginPath(); g.arc(cx + s * 100, cy + 80, 13, 0, 7); g.fill(); g.stroke(); }); },
  behindHead(g, hx, hy, t) { [-1, 1].forEach(s => { g.save(); g.translate(hx + s * 130, hy - 60); g.rotate(s * (.55 + Math.sin(t * 8) * .12)); g.scale(1.6, 1.6); g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); for (let k = 0; k < 3; k++) { g.quadraticCurveTo(s * (40 + k * 20), -30 - k * 22, s * (28 + k * 22), -66 - k * 20); g.lineTo(s * (10 + k * 18), -44 - k * 20); } g.closePath(); g.fill(); g.stroke(); g.restore(); }); },
  head(g, hx, hy) { curls(g, hx, hy, CURL, 7, 135); },
  foot(g, fx, fy, s) {}, prop(g, x, y, a, t, st) { if (st.item === 'rope') rope(g, x, y, t); if (st.item === 'lyre') lyre(g, x - 50, y + 80, -.25, .85, st.play ? t : 0); if (st.item === 'tortoise') tortoise(g, x - 70, y - 10, 1.1, t, st.scared); },
};
const cosBabyTwig = { ...cosBaby, foot(g, fx, fy, s) { twigs(g, fx, fy, s); } };
const cosApollo = { body: '#fbfbf6', sleeve: '#fbfbf6', sleeveFrac: .35, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#a8703a',
  back(g, cx, t) { g.fillStyle = '#7a3a9a'; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 14; g.beginPath(); g.moveTo(cx - 110, 590); g.lineTo(cx + 110, 590); g.lineTo(cx + 160 + w, 950); g.quadraticCurveTo(cx, 980, cx - 160 + w, 950); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = '#fbfbf6'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = '#7a3a9a'; g.lineWidth = 14; g.beginPath(); g.moveTo(cx - 140, cy - 130); g.lineTo(cx + 140, cy + 60); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 50, 280, 22); },
  overTorso(g, cx, cy) { g.fillStyle = '#fbfbf6'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 70); g.lineTo(cx + 100, cy + 70); g.lineTo(cx + 140, cy + 250); g.quadraticCurveTo(cx, cy + 270, cx - 140, cy + 250); g.closePath(); g.fill(); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 136, cy + 232, 272, 14); },
  behindHead(g, hx, hy) { curls(g, hx, hy + 30, BLOND, 11, 160); },
  head(g, hx, hy) { curls(g, hx, hy, BLOND, 7, 130); g.fillStyle = '#4a9a48'; g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = Math.PI * (1.02 + i / 11 * .96); g.save(); g.translate(hx + Math.cos(a) * 140, hy - 70 + Math.sin(a) * 110); g.rotate(a + Math.PI / 2); g.beginPath(); g.ellipse(0, 0, 11, 24, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } },
  prop(g, x, y, a, t, st) { if (st.item === 'lyre') lyre(g, x - 40, y + 70, -.25, .7, st.play ? t : 0); },
};
const cosZeus = { body: '#3a64b8', sleeve: '#3a64b8', sleeveFrac: .8, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#a8703a',
  torso(g, cx, cy) { g.fillStyle = '#3a64b8'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#fbfbf6'; g.beginPath(); g.moveTo(cx - 140, cy - 160); g.lineTo(cx + 20, cy - 160); g.lineTo(cx - 140, cy + 100); g.fill(); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 50, 280, 26); },
  overTorso(g, cx, cy) { g.fillStyle = '#3a64b8'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 110, cy + 80); g.lineTo(cx + 110, cy + 80); g.lineTo(cx + 165, cy + 290); g.quadraticCurveTo(cx, cy + 310, cx - 165, cy + 290); g.closePath(); g.fill(); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 160, cy + 268, 320, 14); },
  behindHead(g, hx, hy) { curls(g, hx, hy + 20, '#f2f2f2', 11, 160); },
  head(g, hx, hy) { curls(g, hx, hy, '#f2f2f2', 7, 130); g.fillStyle = '#f2f2f2'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 130, hy + 30); g.quadraticCurveTo(hx - 150, hy + 260, hx, hy + 320); g.quadraticCurveTo(hx + 150, hy + 260, hx + 130, hy + 30); g.quadraticCurveTo(hx + 60, hy + 150, hx, hy + 150); g.quadraticCurveTo(hx - 60, hy + 150, hx - 130, hy + 30); g.fill(); g.stroke();
    g.fillStyle = GOLD; g.beginPath(); g.moveTo(hx - 80, hy - 140); for (let k = 0; k < 5; k++) { g.lineTo(hx - 80 + k * 32 + 16, hy - 185); g.lineTo(hx - 80 + (k + 1) * 32, hy - 140); } g.closePath(); g.fill(); g.stroke(); },
  prop(g, x, y, a, t, st) { if (st.item === 'bolt') { g.save(); g.translate(x, y); g.rotate(-.3); g.fillStyle = '#ffe36a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-10, -160); g.lineTo(30, -160); g.lineTo(5, -60); g.lineTo(40, -60); g.lineTo(-25, 60); g.lineTo(-5, -30); g.lineTo(-35, -30); g.closePath(); g.fill(); g.stroke(); g.restore(); } },
};
function mk(scene, cos, hair, h = 3.2) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const BABY = (s, cos = cosBaby) => mk(s, cos, CURL, 2.4);
const APOLLO = (s, h = 3.4) => mk(s, cosApollo, BLOND, h);
const ZEUS = (s, h = 3.6) => mk(s, cosZeus, '#f2f2f2', h);

// ---------- cows (side view, facing left unless flipped) ----------
function cowArt(g, w, h, t, o = {}) { g.save(); if (o.flip) { g.translate(w, 0); g.scale(-1, 1); } g.lineJoin = 'round'; g.lineCap = 'round'; const wk = o.walk ? t * 9 + (o.ph || 0) : 0; const by = h - 60;
  [[-150, 0], [-90, Math.PI], [110, Math.PI], [170, 0]].forEach(([lx, ph]) => { const sw = o.walk ? Math.sin(wk + ph) * 16 * (o.back ? -1 : 1) : 0; g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(w / 2 + lx, by - 170); g.lineTo(w / 2 + lx + sw, by - 10); g.stroke(); g.strokeStyle = '#f4ecdc'; g.lineWidth = 20; g.stroke(); g.fillStyle = '#3a2a1e'; g.beginPath(); g.roundRect(w / 2 + lx + sw - 16, by - 22, 32, 24, 6); g.fill(); });
  g.fillStyle = '#f4ecdc'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(w / 2 + 10, by - 230, 230, 105, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = o.col || '#8a5a30'; [[-60, -250, 60, 40], [90, -210, 55, 38], [150, -270, 36, 26]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(w / 2 + x, by + y, a, b, .3, 0, 7); g.fill(); });
  g.fillStyle = '#ffb8c8'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(w / 2 + 60, by - 132, 34, 20, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2 + 236, by - 250); g.quadraticCurveTo(w / 2 + 280, by - 200 + Math.sin(t * 4) * 20, w / 2 + 262, by - 130); g.stroke();
  // head
  const hx = w / 2 - 250, hy = by - 280 + Math.sin(t * 3 + (o.ph || 0)) * 4; g.fillStyle = '#f4ecdc'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(hx, hy, 80, 95, -.2, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#ffc8b0'; g.beginPath(); g.ellipse(hx - 30, hy + 55, 62, 42, -.1, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; [-50, -14].forEach(dx => { g.beginPath(); g.ellipse(hx + dx, hy + 55, 7, 10, 0, 0, 7); g.fill(); });
  g.fillStyle = '#fff'; g.beginPath(); g.ellipse(hx - 8, hy - 20, 22, 26, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(hx - 14 + (o.look || 0) * 6, hy - 18, o.shock ? 5 : 10, 0, 7); g.fill();
  g.fillStyle = '#f4ead0'; g.strokeStyle = INK; g.lineWidth = 6; [[hx + 10, hy - 80, 1], [hx + 60, hy - 70, -1]].forEach(([x, y, s]) => { g.beginPath(); g.moveTo(x - 12, y + 10); g.quadraticCurveTo(x + s * 10, y - 40, x + s * 40, y - 50); g.quadraticCurveTo(x + s * 18, y - 20, x + 14, y + 10); g.closePath(); g.fill(); g.stroke(); });
  g.fillStyle = o.col || '#8a5a30'; g.beginPath(); g.ellipse(hx + 66, hy - 30, 40, 18, .5, 0, 7); g.fill(); g.stroke();
  g.restore(); }
function cow(b, x, z, o = {}, hgt = 1.9) { const c = new Bill(b.scene, 700, 520, hgt, (g, w, h, t) => cowArt(g, w, h, t, o), { order: 2 }); at(c.mesh, x, 0, z); c.isGiant = true; c.wH = hgt * 1.2; b.bills.push(c); b.cows = b.cows || []; b.cows.push(c); return c; }
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function cradleArt(g, w, h) { g.lineJoin = 'round'; g.fillStyle = '#a8703a'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(30, 40); g.lineTo(w - 30, 40); g.lineTo(w - 70, h - 60); g.lineTo(70, h - 60); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#6a4424'; g.lineWidth = 6; for (let x = 90; x < w - 80; x += 60) { g.beginPath(); g.moveTo(x, 60); g.lineTo(x + (x - w / 2) * -.05, h - 70); g.stroke(); } g.fillStyle = '#fbfbf6'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(40, 44); g.quadraticCurveTo(w / 2, 0, w - 40, 44); g.quadraticCurveTo(w / 2, 70, 40, 44); g.fill(); g.stroke();
  g.fillStyle = '#7a4a24'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(40, h - 70); g.quadraticCurveTo(w / 2, h + 10, w - 40, h - 70); g.lineTo(w - 40, h - 46); g.quadraticCurveTo(w / 2, h + 34, 40, h - 46); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = GOLD; g.beginPath(); g.arc(w / 2, 120, 22, 0, 7); g.fill(); g.stroke(); }
function mistArt(g, w, h, t, k) { g.save(); g.translate(w / 2, h / 2); for (let i = 0; i < 14; i++) { const a = i * .9 + t * 3, r = 30 + i * 14 * k; g.fillStyle = `rgba(230,240,255,${.5 * (1 - i / 14)})`; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r * .6, 40 + i * 6, 0, 7); g.fill(); } g.restore(); }
function notes(g, w, h, t) { g.fillStyle = '#ffd23f'; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 5; i++) { const u = (t * .5 + i / 5) % 1; const x = 60 + i * 80 + Math.sin(u * 6 + i) * 30, y = h - 40 - u * (h - 80); g.globalAlpha = 1 - u; g.beginPath(); g.ellipse(x, y, 22, 16, -.4, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x + 18, y - 6); g.lineTo(x + 18, y - 80); g.lineTo(x + 46, y - 66); g.stroke(); } g.globalAlpha = 1; }
function hearts(g, w, h, t) { [[120, 180, 0], [250, 120, .5], [380, 170, 1]].forEach(([x, y, ph]) => { const s = .8 + .2 * Math.sin(t * 6 + ph * 3); g.save(); g.translate(x, y - (t * 40) % 60); g.scale(s, s); g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-55, -5, -30, -50, 0, -22); g.bezierCurveTo(30, -50, 55, -5, 0, 30); g.fill(); g.stroke(); g.restore(); }); }
function arrowsArt(g, w, h, t) { g.strokeStyle = '#ff5a5a'; g.fillStyle = '#ff5a5a'; g.lineWidth = 16; g.lineCap = 'round'; [[160, 130], [420, 230], [660, 120]].forEach(([x, y], i) => { const k = ss(i * .25, i * .25 + .3, t); if (k <= 0) return; g.globalAlpha = k; g.beginPath(); g.moveTo(x + 90, y); g.lineTo(x - 70, y); g.stroke(); g.beginPath(); g.moveTo(x - 100, y); g.lineTo(x - 50, y - 36); g.lineTo(x - 50, y + 36); g.closePath(); g.fill(); }); g.globalAlpha = 1; }
function zzz(g, w, h, t) { g.font = '700 70px Fredoka'; g.lineWidth = 12; g.strokeStyle = INK; g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const u = (t * .7 + i / 3) % 1; g.globalAlpha = 1 - u; g.strokeText('z', 60 + i * 60 + u * 40, h - 40 - u * 160 - i * 30); g.fillText('z', 60 + i * 60 + u * 40, h - 40 - u * 160 - i * 30); } g.globalAlpha = 1; }

const E = 40.0;
let DARK = 0;
const shots = [
  // 1 HOOK: the newborn leading Apollo's cows on a rope; pull out to reveal the herd
  { t0: 0, t1: 2.31, name: 'hook: baby with the cows', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'meadow', [[0, [-1.0, 1.7, 4.8], [-1.1, 1.5, 0]], [2.31, [.2, 2.6, 8.6], [.4, 2.1, -.5]]], { margin: 2.2 });
    const hb = BABY(b.scene); at(hb.mesh, -1.1, 0, .2); b.heroes.push(hb);
    const cs = [[.6, -.4], [1.9, -1.0], [3.0, -1.8]].map(([x, z], i) => cow(b, x, z, { walk: true, ph: i * 2, col: ['#8a5a30', '#3a2a1e', '#b8703a'][i] }));
    const st = burst(b, 'STOLEN!', '#ff5a5a', .9, 3.4, -.6, .75, .1);
    fgRel(b, c, 'rock', -1, 2.4, .2, 1.1, 9, { reach: .25, at: 2.3 }); motes(b, 'dust', [-3, 4, 0, 5, -3, 4]);
    finish(b, 0xffe2cc); ground(b, 0xffe2cc, 0);
    b.update = (t) => { c(b.camera, t); animFg(b, t); cs.forEach(x => x.redraw(t)); st.redraw(t - 1.2); st.mesh.visible = t > 1.2; hb.pose({ expr: 'smug', item: 'rope', armR: 1.0, armL: .3, look: -1, bob: .6 }); };
    return b; } },
  // 2 SIDE TRUCK: a long line of cows, x50
  { t0: 2.31, t1: 4.41, name: 'fifty cows', motionAmt: .25, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'meadow', [[0, [1.6, 2.3, 7.4], [1.0, 1.8, 0]], [2.1, [-1.4, 2.3, 7.4], [-.8, 1.8, 0]]], { margin: 2.2 });
    const cs = [[-2.8, -.2], [-1.0, -.6], [.8, -.3], [2.6, -.7], [-1.9, -2.2], [1.7, -2.4]].map(([x, z], i) => cow(b, x, z, { walk: true, ph: i * 1.3, col: ['#8a5a30', '#3a2a1e', '#b8703a'][i % 3] }));
    const x50 = burst(b, 'x50', '#ffd23f', 0, 3.6, -.6, 1.0, -.08, 400);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, 0xffe2cc); ground(b, 0xffe2cc, 0);
    b.update = (t) => { c(b.camera, t); cs.forEach((x, i) => { x.redraw(t); x.mesh.position.x = [-2.8, -1.0, .8, 2.6, -1.9, 1.7][i] - t * .5; }); x50.redraw(t - .5); x50.mesh.visible = t > .5; };
    return b; } },
  // 3 CRANE DOWN from the dawn sky in the cave mouth to the baby climbing out
  { t0: 4.41, t1: 6.98, name: 'born at dawn, out of the cradle', motionAmt: .25, whipOut: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cave', [[0, [.6, 5.6, 7.6], [.8, 5.8, -2]], [2.57, [.3, 1.8, 5.0], [.3, 1.4, 0]]], { margin: 2.6 });
    const hb = BABY(b.scene); at(hb.mesh, .3, 0, .4); b.heroes.push(hb);
    fgRel(b, c, 'amphora', 1, 2.4, .2, 1.3, 9, { reach: .3, at: 2.5 }); motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, LAMP); ground(b, LAMP, .05); shafts(b, c, 0xffd0b0, 2, 6, .28);
    b.update = (t) => { c(b.camera, t); animFg(b, t); hb.pose({ expr: t < 1.5 ? 'happy' : 'determined', armL: 2.6, armR: 2.6, armLen: 120, look: 1, bob: .8 }); };
    return b; } },
  // 4 DOLLY IN: the baby holds up a tortoise; the tortoise is nervous
  { t0: 6.98, t1: 8.35, name: 'baby + tortoise', motionAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'cave', [[0, [-.4, 1.6, 5.0], [0, 1.4, 0]], [1.37, [-.2, 1.5, 4.0], [0, 1.4, 0]]], { fov: 48, margin: 2.0, blur: 3 });
    const hb = BABY(b.scene); at(hb.mesh, 0, 0, 0); b.heroes.push(hb);
    const q = burst(b, '?!', '#ffd23f', .7, 2.7, 0, .45, .1, 300);
    motes(b, 'dust', [-2, 2, 0, 4, -1, 3]);
    finish(b, LAMP); ground(b, LAMP, .05);
    b.update = (t) => { c(b.camera, t); q.redraw(t - .5); q.mesh.visible = t > .5; hb.pose({ expr: 'smug', item: 'tortoise', scared: t > .5, armR: 2.2, armL: .5, look: 1, bob: .5 }); };
    return b; } },
  // 5 INSERT: top-down push onto the very first lyre
  { t0: 8.35, t1: 10.75, name: 'insert: the first lyre', motionAmt: .2, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'lyre', [[0, [0, 2.6, 7.4], [0, 2.4, 0]], [2.4, [.2, 2.4, 5.6], [.1, 2.2, 0]]], { fov: 46, margin: 1.6 });
    const sp = new Bill(b.scene, 500, 500, 3, (g, w, h, t) => { for (let i = 0; i < 4; i++) { const u = (t * .9 + i / 4) % 1, x = 100 + (i * 113) % 300, y = 120 + (i * 171) % 260; g.save(); g.translate(x, y); g.rotate(u * 3); g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#fff6b0'; g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, -40); g.lineTo(8, 0); g.lineTo(0, 40); } g.fill(); g.restore(); } g.globalAlpha = 1; }, { center: true, order: 4, depthWrite: false }); at(sp.mesh, .3, 2.6, 1.5); b.bills.push(sp);
    motes(b, 'dust', [-2, 2, 1, 5, 0, 5]);
    finish(b, LAMP);
    b.update = (t) => { c(b.camera, t); sp.redraw(t); };
    return b; } },
  // 6 LOW ANGLE: that night he tiptoes toward Apollo's herd under the moon
  { t0: 10.75, t1: 13.25, name: 'night: tiptoe to the herd', motionAmt: .25, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'meadowLow', [[0, [-.4, .9, 6.6], [.2, 2.4, 0]], [2.5, [.8, 1.0, 6.6], [.8, 2.5, 0]]], { fov: 54, margin: 2.2 });
    const hb = BABY(b.scene); b.heroes.push(hb);
    const cs = [[1.9, -.9], [2.9, -2.2]].map(([x, z], i) => cow(b, x, z, { ph: i * 2, col: ['#3a2a1e', '#8a5a30'][i] }));
    fgRel(b, c, 'rock', -1, 2.4, .18, 1.0, 9, { reach: .22 }); motes(b, 'frost', [-4, 4, 0, 6, -3, 4]);
    finish(b, MOON); ground(b, MOON, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); cs.forEach(x => x.redraw(t)); at(hb.mesh, lerp(-.9, .5, ss(0, 2.5, t)), 0, .3); hb.pose({ expr: 'smug', walk: 1, armL: 1.6, armR: 1.6, armLen: 120, look: 1, lean: .06 }); };
    return b; } },
  // 7 SIDE TRUCK: the cows walk BACKWARDS behind the baby
  { t0: 13.25, t1: 15.0, name: 'cows walk backwards', motionAmt: .25, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'path', [[0, [-1.3, 2.2, 7.0], [-1.1, 1.8, 0]], [1.75, [1.3, 2.2, 7.0], [1.5, 1.8, 0]]], { margin: 2.4 });
    const hb = BABY(b.scene); b.heroes.push(hb);
    const cs = [0, 1].map(i => cow(b, 0, -.4 - i * .6, { walk: true, back: true, ph: i * 2, col: ['#8a5a30', '#3a2a1e'][i] }));
    const bk = burst(b, 'BACKWARDS!', '#ffd23f', .3, 3.6, -.6, .7, -.06, 800);
    motes(b, 'frost', [-4, 4, 0, 6, -3, 4]);
    finish(b, MOON); ground(b, MOON, 0);
    b.update = (t) => { c(b.camera, t); const x0 = lerp(-1.4, 1.2, t / 1.75); at(hb.mesh, x0 + 1.05, 0, .4); cs.forEach((x, i) => { x.redraw(t); x.mesh.position.x = x0 - i * 1.9; }); bk.redraw(t - .9); bk.mesh.visible = t > .9; hb.pose({ expr: 'happy', walk: 1, item: 'rope', armR: 1.0, armL: .3, look: -1 }); };
    return b; } },
  // 8 TILT DOWN onto the hoofprints: tracks pointing the wrong way
  { t0: 15.0, t1: 16.93, name: 'tracks point the wrong way', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'path', [[0, [0, 3.0, 6.0], [0, .6, 0]], [1.93, [.1, 3.2, 5.4], [.1, -1.6, 0]]], { margin: 2.6 });
    const ar = new Bill(b.scene, 800, 360, 4.2, arrowsArt, { center: true, order: 2, depthWrite: false }); ar.face = false; ar.mesh.rotation.x = -Math.PI / 2; at(ar.mesh, .1, .05, 1.2); b.bills.push(ar);
    const q = burst(b, '???', '#ffd23f', .1, 1.2, 1.4, .6, .08, 400);
    motes(b, 'frost', [-3, 3, 0, 5, -2, 4]);
    finish(b, MOON);
    b.update = (t) => { c(b.camera, t); ar.redraw(t - .2); q.redraw(t - 1.3); q.mesh.visible = t > 1.3; };
    return b; } },
  // 9 TILT UP: from the twig-bundled feet to his smug face
  { t0: 16.93, t1: 19.88, name: 'tilt up: twigs on his feet', motionAmt: .15, build() {
    const b = base({ fov: 44 }); FILM.tiltBills = false;
    const c = P(b, 'path', [[0, [.1, .4, 2.2], [0, .25, 0]], [1.8, [.1, 1.35, 3.5], [0, 1.35, 0]], [2.95, [.05, 1.45, 3.4], [0, 1.42, 0]]], { fov: 44, margin: 2.2, blur: 6 });
    const hb = BABY(b.scene, cosBabyTwig); at(hb.mesh, 0, 0, 0); b.heroes.push(hb);
    motes(b, 'frost', [-2, 2, 0, 4, -1, 3]);
    finish(b, MOON); ground(b, MOON, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); hb.pose({ expr: t > 1.6 ? 'smug' : 'happy', walk: t < 1.4 ? .6 : 0, armL: .4, armR: .4, look: 0, bob: .4 }); };
    return b; } },
  // 10 PUSH: mist pours through the keyhole and POOF, the baby is home
  { t0: 19.88, t1: 21.6, name: 'through the keyhole like mist', motionAmt: .2, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'caveDoor', [[0, [0, 2.6, 7.4], [0, 2.6, 0]], [1.72, [.1, 2.3, 6.0], [0, 2.1, 0]]], { margin: 1.9 });
    const kh = onPlate(b, .535, .21, .5);
    const mi = new Bill(b.scene, 500, 400, 2.2, (g, w, h, t) => mistArt(g, w, h, t, ss(0, 1, t)), { center: true, order: 4, depthWrite: false }); b.bills.push(mi);
    const hb = BABY(b.scene); at(hb.mesh, .6, 0, .6); b.heroes.push(hb);
    const pf = burst(b, 'POOF!', '#fff', .6, 2.9, .6, .6, .1, 500);
    motes(b, 'frost', [-3, 3, 0, 6, -2, 4]);
    finish(b, LAMP); ground(b, LAMP, .05);
    b.update = (t) => { c(b.camera, t); mi.redraw(t); const u = ss(0, 1.0, t); mi.mesh.position.set(lerp(kh.x, .6, u), lerp(kh.y, 1.2, u), lerp(kh.z, .6, u)); mi.mesh.scale.setScalar(.3 + u * .8); mi.mesh.visible = t < 1.25; hb.mesh.visible = t > 1.0; pf.redraw(t - 1.0); pf.mesh.visible = t > 1.0 && t < 1.7; hb.pose({ expr: 'smug', armL: 2.75, armR: 2.75, armLen: 115, look: 1 }); };
    return b; } },
  // 11 HIGH ANGLE: back in his cradle, fast asleep... apparently
  { t0: 21.6, t1: 23.14, name: 'high angle: innocent in the cradle', motionAmt: .2, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = true;
    const c = P(b, 'caveHigh', [[0, [0, 6.2, 5.8], [0, .6, 0]], [1.54, [-.2, 5.6, 4.9], [0, .6, 0]]], { margin: 1.9 });
    const hb = BABY(b.scene); at(hb.mesh, 0, .15, -.15); b.heroes.push(hb);
    const cr = new Bill(b.scene, 600, 330, 1.2, cradleArt, { order: 3 }); at(cr.mesh, 0, 0, .1); b.bills.push(cr);
    const z = new Bill(b.scene, 300, 300, .9, zzz, { center: true, order: 5, depthWrite: false }); at(z.mesh, .6, 2.4, 0); b.bills.push(z);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 3]);
    finish(b, LAMP); ground(b, LAMP, .05);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); z.redraw(t); hb.pose({ expr: 'squeeze', armL: .2, armR: .2, bob: .3, shadow: false }); };
    return b; } },
  // 12 LOW DUTCH: Apollo storms in, furious
  { t0: 23.14, t1: 25.12, name: 'apollo storms in', motionAmt: .35, dutch: .13, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'cave', [[0, [.4, .8, 7.6], [0, 2.5, 0]], [1.98, [-.2, .9, 6.6], [0, 2.6, 0]]], { fov: 54, margin: 2.2 });
    const ap = APOLLO(b.scene, 3.5); b.heroes.push(ap);
    const sm = burst(b, 'STOMP!', '#ff7a3a', -.6, 4.5, -.4, .8, -.12);
    const steam = new Bill(b.scene, 500, 300, 1.4, (g, w, h, t) => { g.fillStyle = 'rgba(255,255,255,.85)'; g.strokeStyle = INK; g.lineWidth = 5; [[110, 1], [390, -1]].forEach(([x, s]) => { for (let k = 0; k < 3; k++) { const u = (t * 1.6 + k / 3) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.arc(x + s * u * 60, h - 40 - u * 200, 24 + u * 26, 0, 7); g.fill(); g.stroke(); } }); g.globalAlpha = 1; }, { center: true, order: 5, depthWrite: false }); steam.mesh.visible = false; b.bills.push(steam);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, LAMP); ground(b, LAMP, .05);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); const u = ss(0, 1.0, t); at(ap.mesh, lerp(1.6, .2, u), 0, lerp(-1.2, 0, u));  sm.redraw(t - .5); sm.mesh.visible = t > .5; ap.pose({ expr: 'determined', walk: u < 1 ? 1 : 0, armL: .5, armR: .5, look: -1 }); };
    return b; } },
  // 13 DOLLY then PULL OUT: the baby blinks innocently... "I was born yesterday. What's a cow?" Apollo double-takes
  { t0: 25.12, t1: 28.88, name: 'born yesterday, what is a cow', motionAmt: .25, build() {
    const b = base({ fov: 48 }); let tt = 0;
    const c = P(b, 'cave', [[0, [-.6, 2.5, 4.6], [-.6, 1.6, 0]], [1.3, [-.6, 2.4, 3.9], [-.6, 1.65, 0]], [3.76, [.2, 2.4, 7.8], [.2, 1.9, 0]]], { fov: 48, margin: 2.4 });
    const hb = BABY(b.scene); at(hb.mesh, -.6, .25, -.15); b.heroes.push(hb);
    const cr = new Bill(b.scene, 600, 330, .95, cradleArt, { order: 3 }); at(cr.mesh, -.6, 0, .1); b.bills.push(cr);
    const ap = APOLLO(b.scene, 3.5); at(ap.mesh, 1.2, 0, -.5); b.heroes.push(ap);
    const q = burst(b, '?!', '#ffd23f', 1.4, 4.0, -.5, .6, .12, 300);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, LAMP); ground(b, LAMP, .05);
    b.update = (t) => { tt = t; c(b.camera, t); q.redraw(t - 2.85); q.mesh.visible = t > 2.85; const blink = (t > .5 && t < .62) || (t > .9 && t < 1.02);
      hb.pose({ expr: blink ? 'squeeze' : 'happy', talking: t > 1.3, armL: .3, armR: t > 2.6 ? 1.8 : .3, look: 1, bob: .3, shadow: false });
      ap.pose({ expr: t > 2.85 ? 'shock' : 'determined', armL: .5, armR: 2.6, armLen: 150, look: -1, lookY: .5, headDx: t > 2.85 && t < 3.05 ? Math.sin(t * 60) * 16 : 0 }); };
    return b; } },
  // 14 LOW ANGLE crane: Zeus bursts out laughing
  { t0: 28.88, t1: 30.60, name: 'zeus laughs', motionAmt: .3, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'olympusLow', [[0, [.6, .8, 7.0], [0, 1.9, 0]], [1.72, [-.4, 1.1, 6.2], [0, 2.1, 0]]], { fov: 54, margin: 2.2 });
    const z = ZEUS(b.scene); at(z.mesh, 0, 0, 0); b.heroes.push(z);
    const ha = [[-1.3, 4.6], [1.3, 4.8]].map(([x, y], i) => burst(b, 'HA HA!', '#ffd23f', x, y, -.3, .7, (i - .5) * .4, 500));
    motes(b, 'sparkle', [-4, 4, 0, 8, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 3, 7, .26);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); ha.forEach((x, i) => x.redraw(t + i * .3)); z.pose({ expr: 'happy', item: 'bolt', armR: 1.2, armL: 2.4 + Math.sin(t * 12) * .25, lean: Math.sin(t * 11) * .1, bob: 1.5 }); };
    return b; } },
  // 15 ARC: Hermes plays the lyre on the throne-room floor, gods on either side
  { t0: 30.60, t1: 32.68, name: 'hermes plays', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'olympus', [[0, [.8, 2.2, 8.6], [0, 1.9, 0]], [2.08, [-.8, 2.2, 8.6], [0, 1.9, 0]]], { margin: 2.2 });
    const hb = BABY(b.scene); at(hb.mesh, 0, 0, .5); b.heroes.push(hb);
    const z = ZEUS(b.scene, 3.5); at(z.mesh, -1.4, 0, -.6); b.heroes.push(z);
    const ap = APOLLO(b.scene, 3.4); at(ap.mesh, 1.4, 0, -.5); b.heroes.push(ap);
    const nt = new Bill(b.scene, 500, 700, 2.4, notes, { center: true, order: 5, depthWrite: false }); at(nt.mesh, .3, 2.6, .5); b.bills.push(nt);
    motes(b, 'sparkle', [-4, 4, 0, 7, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 3, 7, .24);
    b.update = (t) => { c(b.camera, t); animFg(b, t); nt.redraw(t); hb.pose({ expr: 'happy', item: 'lyre', play: true, armR: 1.4, armL: 1.2 + Math.sin(t * 14) * .2, look: 0, bob: .5 }); z.pose({ expr: 'happy', item: 'bolt', armR: .6, armL: .3, look: 1 }); ap.pose({ expr: t > 1.2 ? 'dreamy' : 'determined', armL: .3, armR: .3, look: -1 }); };
    return b; } },
  // 16 DOLLY IN: Apollo falls in love with the music
  { t0: 32.68, t1: 34.37, name: 'apollo falls in love', motionAmt: .2, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'olympus', [[0, [.3, 2.4, 5.2], [0, 2.2, 0]], [1.69, [.1, 2.3, 4.0], [0, 2.15, 0]]], { fov: 46, margin: 1.9, blur: 4 });
    const ap = APOLLO(b.scene, 3.4); at(ap.mesh, 0, 0, 0); b.heroes.push(ap);
    const hs = new Bill(b.scene, 500, 300, 1.2, hearts, { center: true, order: 5 }); at(hs.mesh, 0, 3.6, 0); b.bills.push(hs);
    motes(b, 'sparkle', [-2, 2, 0, 5, -1, 3]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { c(b.camera, t); hs.redraw(t); ap.pose({ expr: 'dreamy', armL: 2.75, armR: 2.75, armLen: 115, lean: Math.sin(t * 3) * .06, bob: .8 }); };
    return b; } },
  // 17 SIDE TRUCK: the deal, fifty cows for one lyre
  { t0: 34.37, t1: 36.52, name: 'the trade', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'olympus', [[0, [-1.0, 2.0, 6.6], [-.1, 1.8, 0]], [2.15, [.8, 2.1, 6.2], [.2, 1.8, 0]]], { margin: 2.2 });
    const hb = BABY(b.scene); at(hb.mesh, -.7, 0, .4); b.heroes.push(hb);
    const ap = APOLLO(b.scene, 3.4); at(ap.mesh, .95, 0, 0); b.heroes.push(ap);
    const dl = burst(b, 'DEAL!', '#ffd23f', .1, 3.9, -.2, .9, -.08);
    motes(b, 'sparkle', [-4, 4, 0, 7, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 3, 7, .24);
    b.update = (t) => { c(b.camera, t); dl.redraw(t - .6); dl.mesh.visible = t > .6; hb.pose({ expr: 'smug', item: 'rope', armR: 1.0, armL: 2.6, look: 1 }); ap.pose({ expr: 'happy', item: 'lyre', play: true, armR: 1.4, armL: .4, look: -1 }); };
    return b; } },
  // 18 FINALE: arc + pull out: the baby with his fifty cows, Apollo strumming behind
  { t0: 36.52, t1: E, name: 'finale: thief or genius', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'meadow', [[0, [1.2, 1.7, 4.6], [-.2, 1.5, 0]], [1.6, [0, 1.9, 5.8], [-.3, 1.7, 0]], [3.48, [-.6, 3.0, 10.0], [.1, 2.4, -1]]], { margin: 2.3 });
    const hb = BABY(b.scene); at(hb.mesh, -.3, 0, .3); b.heroes.push(hb);
    const ap = APOLLO(b.scene, 3.3); at(ap.mesh, -1.5, 0, -1.6); b.heroes.push(ap);
    const cs = [[1.3, -.6], [2.7, -1.4], [.4, -2.2], [-1.0, -2.8]].map(([x, z], i) => cow(b, x, z, { ph: i * 1.7, col: ['#8a5a30', '#3a2a1e', '#b8703a'][i % 3] }));
    const nt = new Bill(b.scene, 500, 700, 2.0, notes, { center: true, order: 5, depthWrite: false }); at(nt.mesh, -1.4, 3.8, -1.6); b.bills.push(nt);
    const q = burst(b, '?', '#ffd23f', .5, 2.6, .3, .6, .1, 300);
    fgRel(b, c, 'rock', 1, 2.4, .18, 1.0, 9, { reach: .22 }); motes(b, 'dust', [-4, 4, 0, 6, -3, 4]);
    finish(b, 0xffe2cc); ground(b, 0xffe2cc, 0);
    b.update = (t) => { c(b.camera, t); animFg(b, t); cs.forEach(x => x.redraw(t)); nt.redraw(t); q.redraw(t - 1.6); q.mesh.visible = t > 1.6; hb.pose({ expr: 'smug', armL: 2.75, armR: 2.75, armLen: 115, look: 1, bob: .6 }); ap.pose({ expr: 'happy', item: 'lyre', play: true, armR: 1.4, armL: .4, look: 1 }); };
    return b; } },
];

const PUNCH = [[2.31, .93], [3.76, .92], [9.80, .93], [14.25, .9], [17.71, .93], [21.47, .92], [24.36, .9], [27.92, .88], [29.32, .9], [35.26, .92], [38.96, .93]];
applyPunch(shots, PUNCH);
shots.forEach(sh => { const bld = sh.build; sh.build = function () { const b = bld.call(this); const up = b.update; b.update = (t) => { FILM.tiltBills = false; up(t); }; return b; }; }); // each shot sets its own billboard tilt
FILM.fadeIn = false;
buildFilm(shots, E);
const LOOKS = [[0.8, 0.1, '255,190,140', 0.2, 0], [0.8, 0.1, '255,190,140', 0.2, 0], [0.7, 0.15, '255,200,150', 0.22, 1], [0.5, 0.3, '255,200,120', 0.2, 1], [0.8, 0.2, '255,200,120', 0.22, 1], [0.8, 0.12, '190,210,255', 0.2, 0], [0.8, 0.1, '190,210,255', 0.18, 0], [0.8, 0.1, '190,210,255', 0.16, 0], [0.7, 0.1, '190,210,255', 0.18, 0], [0.5, 0.25, '255,200,130', 0.2, 1], [0.3, 0.6, '255,200,120', 0.22, 1], [0.7, 0.15, '255,200,150', 0.22, 1], [0.7, 0.15, '255,200,150', 0.22, 1], [0.5, 0.05, '255,250,220', 0.22, 0], [0.5, 0.1, '255,250,220', 0.2, 0], [0.5, 0.1, '255,250,220', 0.2, 0], [0.6, 0.1, '255,250,220', 0.2, 0], [0.8, 0.1, '255,190,140', 0.22, 0]];
FILM.post = looksPost(shots, LOOKS, (g, t) => {
  if (t > 20.88 && t < 21.3) { g.fillStyle = `rgba(230,240,255,${.45 * (1 - ss(20.88, 21.3, t))})`; g.fillRect(0, 0, W, H); }
});
ready();
