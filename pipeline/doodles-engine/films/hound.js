// How Setanta became Cu Chulainn, "the Hound of Culann" (Tain Bo Cuailnge, the boyhood deeds). V11 style via kit11.js (helpers copied from thor11.js).
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, rackPlate, WARM, COOL, SUN, DAY, onPlate, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['road', 'gate', 'gateLow', 'gateHigh', 'yard', 'hall', 'side', 'gateRev', 'hurley'].map(k => [k, `/plates/hound/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/hound.words.json')).json();
VO.env = await (await fetch('/data/hound.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', DUSK = 0xffd2b0, FIRE = 0xffc890, NIGHT = 0xc0ccff, GREEN = '#3f8a3a';

// ---------- props ----------
function hurley(g, x, y, ang = 0, sc = 1) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(0, -60); g.lineTo(0, 210); g.stroke(); g.strokeStyle = '#e8c48a'; g.lineWidth = 15; g.stroke();
  g.fillStyle = '#e8c48a'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-8, 200); g.quadraticCurveTo(-10, 300, 50, 320); g.quadraticCurveTo(110, 320, 100, 270); g.quadraticCurveTo(60, 270, 14, 196); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#3a2a1e'; g.lineWidth = 6; g.beginPath(); g.moveTo(-9, -40); g.lineTo(9, -30); g.moveTo(-9, -20); g.lineTo(9, -10); g.stroke(); g.restore(); }
function ball(g, x, y, r = 22) { g.fillStyle = '#f4ead0'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#c0622e'; g.lineWidth = 3; g.beginPath(); g.arc(x - r * .6, y, r * .8, -.8, .8); g.stroke(); g.beginPath(); g.arc(x + r * .6, y, r * .8, Math.PI - .8, Math.PI + .8); g.stroke(); }
function pup(g, x, y, t) { g.save(); g.translate(x, y); g.lineJoin = 'round'; g.fillStyle = '#b8b0a4'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 30, 62, 44, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, -36, 50, 44, 0, 0, 7); g.fill(); g.stroke();
  [-1, 1].forEach(s => { g.fillStyle = '#8a8276'; g.beginPath(); g.ellipse(s * 46, -40 + Math.sin(t * 6 + s) * 4, 16, 30, s * .5, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(s * 18, -44, 8, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(s * 18 - 3, -47, 3, 0, 7); g.fill(); });
  g.fillStyle = INK; g.beginPath(); g.ellipse(0, -22, 12, 9, 0, 0, 7); g.fill(); g.fillStyle = '#ff8fa0'; g.beginPath(); g.ellipse(4, -4 + Math.sin(t * 9) * 2, 9, 12, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
function collar(g, cx) { g.fillStyle = '#6a3f1c'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(cx - 110, 548, 220, 38, 14); g.fill(); g.stroke(); g.fillStyle = '#c9d1d8'; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(cx + k * 42 - 12, 552); g.lineTo(cx + k * 42, 520); g.lineTo(cx + k * 42 + 12, 552); g.closePath(); g.fill(); g.stroke(); } g.fillStyle = GOLD; g.beginPath(); g.arc(cx, 600, 18, 0, 7); g.fill(); g.stroke(); }

// ---------- costumes ----------
const cosBoy = { body: GREEN, sleeve: GREEN, sleeveFrac: .5, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#6a3f1c', pant: '#5a3a22', pantFrac: .5,
  back(g, cx, t) { g.fillStyle = '#c23b2b'; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 14; g.beginPath(); g.moveTo(cx - 100, 590); g.lineTo(cx + 100, 590); g.lineTo(cx + 160 + w, 940); g.quadraticCurveTo(cx, 970, cx - 160 + w, 940); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = GREEN; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = GOLD; g.lineWidth = 7; g.beginPath(); for (let a = 0; a < 12; a += .2) { const r = 6 + a * 5; g.lineTo(cx + Math.cos(a) * r, cy - 30 + Math.sin(a) * r); } g.stroke(); g.fillStyle = '#5a3a22'; g.fillRect(cx - 140, cy + 60, 280, 26); g.fillStyle = GOLD; g.beginPath(); g.arc(cx - 70, cy - 130, 16, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); },
  head(g, hx, hy, t, st) { g.fillStyle = '#c0622e'; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 7; i++) { const a = Math.PI * (1.08 + i / 6 * .84); g.beginPath(); g.arc(hx + Math.cos(a) * 130, hy - 50 + Math.sin(a) * 120, 34, 0, 7); g.fill(); g.stroke(); }
    if (st.sweat) { g.fillStyle = '#9fd8ff'; g.beginPath(); g.moveTo(hx + 130, hy - 60); g.quadraticCurveTo(hx + 150, hy - 20, hx + 130, hy - 10); g.quadraticCurveTo(hx + 110, hy - 20, hx + 130, hy - 60); g.fill(); g.stroke(); } },
  overTorso(g, cx, cy, t, st) { if (st.collar) collar(g, cx); },
  prop(g, x, y, a, t, st) { if (st.item === 'hurley') { hurley(g, x, y, st.hAng ?? .25, .7); if (st.ball) ball(g, x + 46 + (st.ballDx || 0), y + 150 - Math.abs(Math.sin(t * 7)) * (st.bounce || 0), 18); } },
  propL(g, x, y, a, t, st, pass) { if (pass === 'front' && st.pup) pup(g, x + 80, y - 40, t); },
};
const cosSmith = { body: '#7a5a3a', sleeve: '#7a5a3a', sleeveFrac: .3, leg: SKIN, arm: '#e8b48a', shoe: '#3a2a1e', pant: '#3a3028', pantFrac: .9,
  torso(g, cx, cy) { g.fillStyle = '#7a5a3a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#4a3020'; g.beginPath(); g.roundRect(cx - 105, cy - 120, 210, 310, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.fillStyle = '#c9d1d8'; [-60, 60].forEach(dx => { g.beginPath(); g.arc(cx + dx, cy - 100, 10, 0, 7); g.fill(); g.stroke(); }); },
  head(g, hx, hy, t, st) { g.fillStyle = '#1e1612'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 125, hy + 20); g.quadraticCurveTo(hx - 150, hy + 240, hx, hy + 290); g.quadraticCurveTo(hx + 150, hy + 240, hx + 125, hy + 20); g.quadraticCurveTo(hx + 60, hy + 140, hx, hy + 140); g.quadraticCurveTo(hx - 60, hy + 140, hx - 125, hy + 20); g.fill(); g.stroke();
    if (st.cry) { g.fillStyle = '#7fc8ff'; g.strokeStyle = INK; g.lineWidth = 4; [-1, 1].forEach(s => { for (let k = 0; k < 2; k++) { const u = (t * 1.6 + k * .5 + (s > 0 ? .25 : 0)) % 1; const x = hx + s * 55, y = hy + 10 + u * 160; g.globalAlpha = 1 - u * .6; g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 14, y + 4, x, y + 12); g.quadraticCurveTo(x - 14, y + 4, x, y - 18); g.fill(); g.stroke(); } }); g.globalAlpha = 1; } },
  prop(g, x, y, a, t, st) { if (st.item === 'key') { g.save(); g.translate(x, y); g.rotate(.3); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.arc(0, -40, 28, 0, 7); g.moveTo(0, -12); g.lineTo(0, 90); g.moveTo(0, 70); g.lineTo(26, 70); g.moveTo(0, 50); g.lineTo(22, 50); g.stroke(); g.strokeStyle = '#8d9aa8'; g.lineWidth = 8; g.stroke(); g.restore(); }
    if (st.item === 'goblet') { g.fillStyle = '#c9a03a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 34, y - 80); g.lineTo(x + 34, y - 80); g.quadraticCurveTo(x + 30, y - 20, x, y - 14); g.quadraticCurveTo(x - 30, y - 20, x - 34, y - 80); g.fill(); g.stroke(); g.beginPath(); g.roundRect(x - 6, y - 16, 12, 30, 4); g.fill(); g.stroke(); } },
};
const cosKing = { body: '#6a3a9a', sleeve: '#6a3a9a', sleeveFrac: .85, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#a8703a',
  back(g, cx, t) { g.fillStyle = '#c23b3b'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 110, 590); g.lineTo(cx + 110, 590); g.lineTo(cx + 175, 960); g.quadraticCurveTo(cx, 990, cx - 175, 960); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = '#6a3a9a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = GOLD; g.beginPath(); g.arc(cx, cy - 120, 22, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.fillRect(cx - 140, cy + 60, 280, 22); },
  head(g, hx, hy) { g.fillStyle = '#c0622e'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 125, hy + 20); g.quadraticCurveTo(hx - 140, hy + 220, hx, hy + 260); g.quadraticCurveTo(hx + 140, hy + 220, hx + 125, hy + 20); g.quadraticCurveTo(hx + 60, hy + 140, hx, hy + 140); g.quadraticCurveTo(hx - 60, hy + 140, hx - 125, hy + 20); g.fill(); g.stroke();
    g.fillStyle = GOLD; g.beginPath(); g.moveTo(hx - 100, hy - 130); for (let k = 0; k < 5; k++) { g.lineTo(hx - 100 + k * 40 + 20, hy - 190); g.lineTo(hx - 100 + (k + 1) * 40, hy - 130); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#5ad0e8'; g.beginPath(); g.arc(hx, hy - 150, 12, 0, 7); g.fill(); g.stroke(); },
  prop(g, x, y, a, t, st) { if (st.item === 'leg') { g.save(); g.translate(x, y); g.rotate(-.6); g.fillStyle = '#a8602a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(0, -60, 44, 70, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f4ead0'; g.beginPath(); g.roundRect(-10, -5, 20, 60, 8); g.fill(); g.stroke(); g.restore(); } },
};
const cosDruid = { body: '#9fb88a', sleeve: '#9fb88a', sleeveFrac: .9, leg: SKIN, arm: SKIN, shoe: '#8a6a4a',
  torso(g, cx, cy) { g.fillStyle = '#9fb88a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#c9a03a'; g.fillRect(cx - 140, cy + 60, 280, 18); },
  overTorso(g, cx, cy) { g.fillStyle = '#9fb88a'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 110, cy + 80); g.lineTo(cx + 110, cy + 80); g.lineTo(cx + 160, cy + 290); g.quadraticCurveTo(cx, cy + 310, cx - 160, cy + 290); g.closePath(); g.fill(); g.stroke(); },
  head(g, hx, hy, t) { g.fillStyle = '#f2f2f2'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 125, hy + 20); g.quadraticCurveTo(hx - 120, hy + 300, hx, hy + 380); g.quadraticCurveTo(hx + 120, hy + 300, hx + 125, hy + 20); g.quadraticCurveTo(hx + 60, hy + 140, hx, hy + 140); g.quadraticCurveTo(hx - 60, hy + 140, hx - 125, hy + 20); g.fill(); g.stroke();
    g.fillStyle = '#3f8a3a'; g.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = Math.PI * (1.02 + i / 11 * .96); g.save(); g.translate(hx + Math.cos(a) * 140, hy - 70 + Math.sin(a) * 110); g.rotate(a + Math.PI / 2); g.beginPath(); g.ellipse(0, 0, 13, 24, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } },
  prop(g, x, y, a, t) { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 150); g.quadraticCurveTo(10, -100, -10, -330); g.stroke(); g.strokeStyle = '#8a5a30'; g.lineWidth = 12; g.stroke(); g.fillStyle = '#fff6b0'; g.strokeStyle = INK; g.lineWidth = 4; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(-10 + Math.cos(k * 1.3) * 26, -340 + Math.sin(k * 1.3) * 22, 10, 0, 7); g.fill(); g.stroke(); } g.restore(); },
};
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const BOY = (s) => mk(s, cosBoy, '#c0622e', 2.55);
const SMITH = (s, h = 3.6) => mk(s, cosSmith, '#1e1612', h);
const KING = (s, h = 3.4) => mk(s, cosKing, '#c0622e', h);
const DRUID = (s, h = 3.4) => mk(s, cosDruid, '#f2f2f2', h);

// ---------- the hound ----------
const DOG = '#8a8478', DOGD = '#5e5a52';
function dogSide(g, w, h, t, o = {}) { g.save(); if (o.flip) { g.translate(w, 0); g.scale(-1, 1); } g.lineJoin = 'round'; g.lineCap = 'round'; const by = h - 40, cx = w / 2 + 40; const run = o.run ? t * 14 : 0;
  if (o.ko) { g.translate(0, 200); [[-150, -1], [160, 1]].forEach(([lx, s]) => { g.strokeStyle = INK; g.lineWidth = 36; g.beginPath(); g.moveTo(cx + lx, by - 230); g.lineTo(cx + lx + s * 120, by - 250); g.stroke(); g.strokeStyle = DOG; g.lineWidth = 24; g.stroke(); }); }
  if (!o.ko) [[-170, 0], [-110, Math.PI], [120, Math.PI], [180, 0]].forEach(([lx, ph]) => { const sw = o.run ? Math.sin(run + ph) * 40 : 0; g.strokeStyle = INK; g.lineWidth = 40; g.beginPath(); g.moveTo(cx + lx, by - 230); g.lineTo(cx + lx + sw, by - 10); g.stroke(); g.strokeStyle = DOG; g.lineWidth = 28; g.stroke(); });
  // body
  g.fillStyle = DOG; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(cx + 10, by - 300, 250, 115, -.06, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = DOGD; g.lineWidth = 5; for (let i = 0; i < 18; i++) { const x = cx - 200 + i * 24, y = by - 360 + (i % 3) * 30; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + 22); g.stroke(); }
  // tail
  g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(cx + 250, by - 330); g.quadraticCurveTo(cx + 330, by - 420 + Math.sin(t * 8) * (o.wag ? 40 : 6), cx + 360, by - 480); g.stroke(); g.strokeStyle = DOG; g.lineWidth = 15; g.stroke();
  // head
  const hx = cx - 270, hy = by - 420 + (o.run ? Math.sin(run) * 10 : 0);
  g.fillStyle = DOG; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(hx + 40, hy + 30, 110, 95, -.2, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(hx - 70, hy + 70, 90, 55, -.1, 0, 7); g.fill(); g.stroke(); // snout
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx - 150, hy + 52, 26, 20, 0, 0, 7); g.fill();
  // mouth
  if (o.snarl || o.run) { g.fillStyle = '#6b1d24'; g.beginPath(); g.moveTo(hx - 150, hy + 100); g.quadraticCurveTo(hx - 60, hy + 160 + (o.gulp ? 30 : 0), hx + 20, hy + 100); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; for (let k = 0; k < 5; k++) { const x = hx - 135 + k * 32; g.beginPath(); g.moveTo(x, hy + 100); g.lineTo(x + 10, hy + 126); g.lineTo(x + 20, hy + 100); g.closePath(); g.fill(); g.lineWidth = 4; g.stroke(); } g.lineWidth = 10; }
  else { g.beginPath(); g.moveTo(hx - 150, hy + 104); g.quadraticCurveTo(hx - 70, hy + 120, hx + 10, hy + 100); g.stroke(); }
  // eye
  if (o.ko) { g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(hx + 10, hy - 10); g.lineTo(hx + 50, hy + 30); g.moveTo(hx + 50, hy - 10); g.lineTo(hx + 10, hy + 30); g.stroke(); }
  else { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(hx + 26, hy + 6, 26, 28, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(hx + 18, hy + 10, 11, 0, 7); g.fill(); g.lineWidth = 12; g.beginPath(); g.moveTo(hx - 8, hy - 34); g.lineTo(hx + 52, hy - 18); g.stroke(); }
  // ear
  g.fillStyle = DOGD; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(hx + 100, hy - 30, 34, 60, .7 + Math.sin(t * 5) * .1, 0, 7); g.fill(); g.stroke();
  // spiked collar
  g.fillStyle = '#6a3f1c'; g.beginPath(); g.roundRect(hx + 100, hy + 60, 46, 140, 16); g.fill(); g.stroke(); g.fillStyle = '#c9d1d8'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(hx + 96, hy + 80 + k * 40); g.lineTo(hx + 70, hy + 92 + k * 40); g.lineTo(hx + 96, hy + 104 + k * 40); g.closePath(); g.fill(); g.lineWidth = 4; g.stroke(); g.lineWidth = 8; }
  if (o.ko) { for (let i = 0; i < 4; i++) { const a = t * 4 + i * 1.57; g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(hx + 30 + Math.cos(a) * 110, hy - 110 + Math.sin(a) * 30, 14, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); } }
  g.restore(); }
function dogFront(g, w, h, t, o = {}) { g.save(); g.lineJoin = 'round'; const cx = w / 2, by = h - 30;
  [-1, 1].forEach(s => { const sw = o.run ? Math.sin(t * 14 + (s > 0 ? Math.PI : 0)) * 30 : 0; g.strokeStyle = INK; g.lineWidth = 56; g.beginPath(); g.moveTo(cx + s * 110, by - 300); g.lineTo(cx + s * 120, by - 20 - Math.max(0, sw)); g.stroke(); g.strokeStyle = DOG; g.lineWidth = 42; g.stroke(); g.fillStyle = DOGD; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(cx + s * 120, by - 14 - Math.max(0, sw), 40, 22, 0, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = DOG; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(cx, by - 330, 200, 150, 0, 0, 7); g.fill(); g.stroke();
  const hy = by - 520 + (o.run ? Math.sin(t * 14) * 8 : 0);
  [-1, 1].forEach(s => { g.fillStyle = DOGD; g.beginPath(); g.ellipse(cx + s * 128, hy + 20, 42, 115, s * .25, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = DOG; g.beginPath(); g.ellipse(cx, hy - 10, 125, 160, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = DOGD; g.lineWidth = 5; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(cx + i * 30, hy - 140); g.lineTo(cx + i * 32, hy - 100); g.stroke(); }
  [-1, 1].forEach(s => { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(cx + s * 52, hy - 40, 28, 30, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(cx + s * 47, hy - 34, 12, 0, 7); g.fill(); g.lineWidth = 14; g.beginPath(); g.moveTo(cx + s * 88, hy - 86); g.lineTo(cx + s * 20, hy - 66); g.stroke(); });
  g.fillStyle = '#a8a294'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(cx, hy + 75, 80, 85, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(cx, hy + 30, 34, 24, 0, 0, 7); g.fill();
  g.fillStyle = '#6b1d24'; g.beginPath(); g.moveTo(cx - 70, hy + 95); g.quadraticCurveTo(cx, hy + 175, cx + 70, hy + 95); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; for (let k = 0; k < 6; k++) { const x = cx - 62 + k * 22; g.beginPath(); g.moveTo(x, hy + 97); g.lineTo(x + 9, hy + 121); g.lineTo(x + 18, hy + 97); g.closePath(); g.fill(); g.lineWidth = 4; g.stroke(); }
  // spiked collar + chains
  g.lineWidth = 8; g.fillStyle = '#6a3f1c'; g.strokeStyle = INK; g.beginPath(); g.roundRect(cx - 150, hy + 140, 300, 44, 16); g.fill(); g.stroke(); g.fillStyle = '#c9d1d8'; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(cx + k * 42 - 11, hy + 184); g.lineTo(cx + k * 42, hy + 214); g.lineTo(cx + k * 42 + 11, hy + 184); g.closePath(); g.fill(); g.lineWidth = 4; g.stroke(); g.lineWidth = 8; }
  if (o.chains) { [[-1, .3], [0, 0], [1, .3]].forEach(([s, d]) => { const x0 = cx + s * 110, y0 = hy + 170; const x1 = cx + s * 340, y1 = by + 30; for (let k = 0; k < 9; k++) { const u = k / 8, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * 20 * d; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.ellipse(x, y, k % 2 ? 22 : 12, k % 2 ? 12 : 22, Math.atan2(y1 - y0, x1 - x0), 0, 7); g.stroke(); g.strokeStyle = '#a8b0b8'; g.lineWidth = 6; g.stroke(); } }); }
  g.restore(); }
function hound(b, x, z, side, o, hgt) { const d = side ? new Bill(b.scene, 900, 700, hgt || 2.7, (g, w, h, t) => dogSide(g, w, h, t, o()), { order: 2 }) : new Bill(b.scene, 700, 800, hgt || 3.0, (g, w, h, t) => dogFront(g, w, h, t, o()), { order: 2 }); at(d.mesh, x, 0, z); d.isGiant = true; d.wH = (hgt || 2.7) * 1.3; b.bills.push(d); return d; }
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function heartsArt(g, w, h, t) { [[120, 180, 0], [250, 120, .5], [380, 170, 1]].forEach(([x, y, ph]) => { const s = .8 + .2 * Math.sin(t * 6 + ph * 3); g.save(); g.translate(x, y - (t * 40) % 60); g.scale(s, s); g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-55, -5, -30, -50, 0, -22); g.bezierCurveTo(30, -50, 55, -5, 0, 30); g.fill(); g.stroke(); g.restore(); }); }
function notes(g, w, h, t) { g.fillStyle = '#ffd23f'; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 4; i++) { const u = (t * .6 + i / 4) % 1; const x = 60 + i * 90 + Math.sin(u * 6 + i) * 30, y = h - 40 - u * (h - 80); g.globalAlpha = 1 - u; g.beginPath(); g.ellipse(x, y, 22, 16, -.4, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x + 18, y - 6); g.lineTo(x + 18, y - 80); g.lineTo(x + 46, y - 66); g.stroke(); } g.globalAlpha = 1; }
function sparkles(g, w, h, t) { for (let i = 0; i < 6; i++) { const u = (t * .9 + i / 6) % 1, x = 80 + (i * 113) % (w - 160), y = 80 + (i * 171) % (h - 160); g.save(); g.translate(x, y); g.rotate(u * 3); g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#fff6b0'; g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, -36); g.lineTo(8, 0); g.lineTo(0, 36); } g.fill(); g.restore(); } g.globalAlpha = 1; }
function speedLines(g, w, h, t) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 6; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const y = 40 + i * (h - 80) / 5, u = (t * 3 + i * .37) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.moveTo(w * (.1 + u * .3), y); g.lineTo(w * (.5 + u * .4), y); g.stroke(); } g.globalAlpha = 1; }

const E = 40.0;
const shots = [
  // 1 HOOK: the seven-year-old with his hurley facing the giant hound; dolly in
  { t0: 0, t1: 2.70, name: 'hook: boy vs hound', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'gate', [[0, [.2, 2.0, 8.4], [.2, 1.8, 0]], [2.7, [-.2, 1.9, 6.6], [-.1, 1.75, 0]]], { margin: 2.1 });
    const s = BOY(b.scene); at(s.mesh, -1.05, 0, .5); b.heroes.push(s);
    const d = hound(b, 1.25, -.2, true, () => ({ snarl: true }), 2.9);
    const gr = burst(b, 'GRRR!', '#ff7a3a', .9, 3.4, -.2, .7, .1, 500);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DUSK); ground(b, DUSK, 0); shafts(b, c, 0xffc890, 2, 7, .2);
    b.update = (t) => { c(b.camera, t); animFg(b, t); d.redraw(t); gr.redraw(t - .6); gr.mesh.visible = t > .6; s.pose({ expr: 'smug', item: 'hurley', ball: true, bounce: 40, armR: .6, armL: .3, look: 1 }); };
    return b; } },
  // 2 TOP-DOWN INSERT: the hurley, the ball, a broken collar and chain in the grass
  { t0: 2.70, t1: 4.37, name: 'insert: hurley and broken chain', motionAmt: .15, build() {
    const b = base({ fov: 46 });
    const RK = rackPlate(b, 'hurley', [[0, [0, 2.6, 7.4], [0, 2.4, 0]], [1.67, [-.2, 2.3, 5.8], [-.15, 2.3, 0]]], { fov: 46, margin: 1.6 }); const c = RK.cam;
    motes(b, 'dust', [-2, 2, 0, 5, 0, 5]);
    finish(b, DUSK);
    b.update = (t) => { c(b.camera, t); RK.soft(1 - ss(0, .7, t)); };
    return b; } },
  // 3 TILT UP: from his little feet to his face: seven years old
  { t0: 4.37, t1: 5.73, name: 'tilt up: seven', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 44 }); FILM.tiltBills = false;
    const c = P(b, 'road', [[0, [.1, .35, 3.6], [0, .3, 0]], [1.0, [.1, 1.5, 4.4], [0, 1.55, 0]], [1.36, [.05, 1.55, 4.3], [0, 1.58, 0]]], { fov: 44, margin: 2.3, blur: 6 });
    const s = BOY(b.scene); at(s.mesh, 0, 0, 0); b.heroes.push(s);
    const sv = burst(b, '7', '#ffd23f', .6, 2.3, 0, .8, .12, 300);
    motes(b, 'dust', [-2, 2, 0, 4, -1, 3]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); sv.redraw(t - .5); sv.mesh.visible = t > .5; s.pose({ expr: 'happy', item: 'hurley', armR: .5, armL: .3, look: 0, bob: .4 }); };
    return b; } },
  // 4 SIDE TRUCK: running late up the road to the fort
  { t0: 5.73, t1: 7.43, name: 'running late', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'road', [[0, [-1.4, 2.0, 6.2], [-1.1, 1.6, 0]], [1.7, [1.0, 2.0, 6.2], [1.2, 1.6, 0]]], { margin: 2.3 });
    const s = BOY(b.scene); b.heroes.push(s);
    const sl = new Bill(b.scene, 400, 300, 1.2, speedLines, { center: true, order: 1, depthWrite: false }); b.bills.push(sl);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { c(b.camera, t); animFg(b, t); sl.redraw(t); const x = lerp(-1.6, 1.4, t / 1.7); at(s.mesh, x, 0, .3); at(sl.mesh, x - 1.0, 1.0, .25); s.pose({ expr: 'worried', sweat: true, walk: 1, item: 'hurley', hAng: 1.0, armR: 1.2, armL: 1.0, look: 1, lean: .1 }); };
    return b; } },
  // 5 CRANE DOWN: the feast at Culann's house, the king and the smith raise their cups
  { t0: 7.43, t1: 9.58, name: 'the feast', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [0, 4.8, 8.6], [0, 3.0, -1]], [2.15, [-.2, 2.4, 6.8], [0, 2.1, 0]]], { margin: 2.4 });
    const k = KING(b.scene); at(k.mesh, -.9, 0, 0); b.heroes.push(k);
    const sm = SMITH(b.scene); at(sm.mesh, .95, 0, -.1); b.heroes.push(sm);
    fgRel(b, c, 'pillar', -1, 3.0, .16, 7, 9, { reach: 1.15, at: 2.1 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, FIRE); ground(b, FIRE, .07); shafts(b, c, 0xffb070, 2, 7, .2);
    b.update = (t) => { c(b.camera, t); animFg(b, t); k.pose({ expr: 'happy', item: 'leg', armR: 2.3, armL: .3, look: 1, bob: .7 }); sm.pose({ expr: 'happy', item: 'goblet', armR: 2.4, armL: .3, look: -1, bob: .7 }); };
    return b; } },
  // 6 DUTCH DOLLY: the king... forgot. Double-take.
  { t0: 9.58, t1: 12.38, name: 'the king forgot', motionAmt: .25, dutch: .12, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'hall', [[0, [-.4, 2.6, 7.0], [-.5, 2.3, 0]], [2.8, [-.6, 2.4, 5.2], [-.6, 2.2, 0]]], { fov: 48, margin: 2.1, blur: 3 });
    const k = KING(b.scene); at(k.mesh, -.6, 0, 0); b.heroes.push(k);
    const sm = SMITH(b.scene); at(sm.mesh, 1.5, 0, -.9); b.heroes.push(sm);
    const q = burst(b, 'OOPS!', '#ffd23f', -.4, 3.85, 0, .6, .1, 500);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, FIRE); ground(b, FIRE, .07);
    b.update = (t) => { c(b.camera, t); q.redraw(t - 1.9); q.mesh.visible = t > 1.9; const dt = t > 1.9; k.pose({ expr: dt ? 'shock' : 'happy', item: dt ? 'none' : 'leg', armR: dt ? 2.75 : 2.1, armLen: dt ? 120 : 150, armL: .3, look: dt ? 0 : 1, headDx: t > 1.9 && t < 2.15 ? Math.sin(t * 60) * 14 : 0 }); sm.pose({ expr: 'happy', item: 'goblet', armR: 2.0, armL: .3, look: -1 }); };
    return b; } },
  // 7 LOW ANGLE: Culann locks the gates: CLUNK
  { t0: 12.38, t1: 13.56, name: 'low angle: locks the gates', motionAmt: .3, build() {
    const b = base({ fov: 56 }); FILM.tiltBills = true;
    const c = P(b, 'gateLow', [[0, [-.3, .8, 7.6], [0, 2.8, 0]], [1.18, [.3, .8, 6.8], [0, 3.0, 0]]], { fov: 56, margin: 2.1 });
    const sm = SMITH(b.scene); at(sm.mesh, .3, 0, .3); b.heroes.push(sm);
    const ck = burst(b, 'CLUNK!', '#ffd23f', -.9, 4.4, -.3, .8, -.1, 560);
    motes(b, 'dust', [-3, 3, 0, 7, -2, 4]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); ck.redraw(t - .45); ck.mesh.visible = t > .45; sm.pose({ expr: 'determined', item: 'key', armR: lerp(1.2, 1.8, ss(.2, .45, t)), armL: .3, look: -1 }); };
    return b; } },
  // 8 PULL OUT: the kennel in the yard, the hound bursts out
  { t0: 13.56, t1: 15.13, name: 'yard: let loose the hound', motionAmt: .3, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'yard', [[0, [.6, 2.0, 5.6], [.6, 1.6, 0]], [1.57, [0, 2.4, 8.0], [.1, 1.8, -.5]]], { margin: 2.3 });
    const d = hound(b, .4, .1, true, () => ({ snarl: true, run: true }), 2.8);
    const sm = SMITH(b.scene); at(sm.mesh, -1.9, 0, -.8); b.heroes.push(sm);
    fgRel(b, c, 'pillar', 1, 3.0, .12, 7, 9, { reach: 1.15, at: 1.5 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, DUSK); ground(b, DUSK, .04);
    b.update = (t) => { c(b.camera, t); animFg(b, t); d.redraw(t); d.mesh.position.x = lerp(1.2, -.2, ss(0, 1.5, t)); sm.pose({ expr: 'smug', armL: .3, armR: 1.4, look: 1 }); };
    return b; } },
  // 9 LOW DOLLY: the hound's snarl, three chains stretched taut
  { t0: 15.13, t1: 18.46, name: 'three chains to hold it', motionAmt: .25, dutch: -.1, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'yard', [[0, [0, .9, 8.6], [0, 2.3, 0]], [3.33, [.1, 1.4, 6.0], [0, 2.4, 0]]], { fov: 54, margin: 2.2 });
    const d = hound(b, 0, 0, false, () => ({ chains: true }), 3.2);
    const n = [0, 1, 2].map(i => burst(b, String(i + 1), '#ffd23f', [-1.3, 0, 1.3][i], [1.2, .6, 1.2][i], .6, .5, 0, 240));
    motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, DUSK); ground(b, DUSK, .04);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); d.redraw(t); n.forEach((x, i) => { const t0 = 1.45 + i * .35; x.redraw(t - t0); x.mesh.visible = t > t0; }); };
    return b; } },
  // 10 SIDE TRUCK: Setanta strolls up the road, bouncing the ball, whistling
  { t0: 18.46, t1: 20.68, name: 'strolling up with his hurley', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'side', [[0, [1.3, 1.9, 6.0], [1.1, 1.5, 0]], [2.22, [-1.1, 1.9, 6.0], [-.9, 1.5, 0]]], { margin: 2.3 });
    const s = BOY(b.scene); b.heroes.push(s);
    const nt = new Bill(b.scene, 400, 600, 1.4, notes, { center: true, order: 5, depthWrite: false }); b.bills.push(nt);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { c(b.camera, t); animFg(b, t); nt.redraw(t); const x = lerp(1.5, -1.0, t / 2.22); at(s.mesh, x, 0, .3); at(nt.mesh, x + .5, 2.6, .3); s.pose({ expr: 'happy', walk: .7, item: 'hurley', ball: true, bounce: 50, armR: .7, armL: .3, look: -1 }); };
    return b; } },
  // 11 SPEED RAMP: the hound charges straight at the camera
  { t0: 20.68, t1: 22.07, name: 'the hound charged', motionAmt: .3, dutch: .14, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'gate', [[0, [0, 1.6, 8.4], [0, 1.7, 0]], [.4, [0, 1.6, 8.3], [0, 1.7, 0]], [1.39, [0, 1.5, 7.6], [0, 1.7, 0]]], { fov: 54, margin: 2.0 });
    const d = hound(b, 0, -1.5, false, () => ({ run: true }), 3.0);
    const sl = new Bill(b.scene, 400, 300, 3.4, speedLines, { center: true, order: 1, depthWrite: false }); at(sl.mesh, 0, 1.6, 1.5); b.bills.push(sl);
    motes(b, 'dust', [-3, 3, 0, 4, -1, 4]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { c(b.camera, t); d.redraw(t); sl.redraw(t); d.mesh.position.z = lerp(-2.0, 2.4, ss(.25, 1.39, t)); };
    return b; } },
  // 12 LOW ANGLE HOLD: Setanta winds up the swing
  { t0: 22.07, t1: 23.43, name: 'low angle: wind up', motionAmt: .2, dutch: -.12, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'gateLow', [[0, [.6, .6, 5.8], [.1, 2.2, 0]], [1.36, [.4, .6, 5.2], [0, 2.3, 0]]], { fov: 54, margin: 2.0 });
    const s = BOY(b.scene); at(s.mesh, 0, 0, .3); b.heroes.push(s);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); s.pose({ expr: 'determined', item: 'hurley', ball: true, ballDx: 0, armR: lerp(.6, 2.7, ss(0, 1.1, t)), hAng: lerp(.25, 2.6, ss(0, 1.1, t)), armL: 2.2, look: -1 }); };
    return b; } },
  // 13 WHIP + SIDE: the ball flies down the hound's throat; it keels over
  { t0: 23.43, t1: 25.70, name: 'ball down its throat', motionAmt: .25, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'gate', [[0, [-.3, 2.0, 7.8], [-.2, 1.7, 0]], [2.27, [0, 2.1, 7.0], [0, 1.6, 0]]], { margin: 2.2 });
    const s = BOY(b.scene); at(s.mesh, -1.2, 0, .4); b.heroes.push(s);
    let tt = 0; const d = hound(b, .85, 0, true, () => ({ snarl: tt < .55, gulp: tt > .35 && tt < .55, ko: tt > .9 }), 2.6);
    const bl = new Bill(b.scene, 100, 100, .45, (g) => ball(g, 50, 50, 40), { center: true, order: 6 }); b.bills.push(bl);
    const gp = burst(b, 'GULP!', '#ffd23f', 1.0, 3.3, 0, .7, .1, 500);
    const th = burst(b, 'THUD!', '#ff7a3a', .9, 2.2, .2, .6, -.12, 500);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { tt = t; c(b.camera, t); d.redraw(t); const u = ss(0, .45, t); at(bl.mesh, lerp(-.9, -.25, u), lerp(1.0, 1.35, u) + Math.sin(u * Math.PI) * .3, .3); bl.mesh.visible = t < .45; gp.redraw(t - .45); gp.mesh.visible = t > .45 && t < 1.2; th.redraw(t - 1.0); th.mesh.visible = t > 1.0;
      s.pose({ expr: t > 1.0 ? 'smug' : 'determined', item: 'hurley', armR: t < .2 ? 1.2 : .6, hAng: t < .2 ? -.6 : .2, armL: .3, look: 1 }); };
    return b; } },
  // 14 DOLLY: Culann heartbroken, the king gasps behind
  { t0: 25.70, t1: 27.24, name: 'culann heartbroken', motionAmt: .2, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'yard', [[0, [.2, 2.6, 7.0], [.1, 2.4, 0]], [1.54, [.1, 2.5, 5.6], [0, 2.4, 0]]], { fov: 48, margin: 2.0, blur: 3 });
    const sm = SMITH(b.scene); at(sm.mesh, -.1, 0, .2); b.heroes.push(sm);
    const k = KING(b.scene); at(k.mesh, 1.6, 0, -1.2); b.heroes.push(k);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { c(b.camera, t); sm.pose({ expr: 'sad', cry: true, armL: 2.75, armR: 2.75, armLen: 115, lean: Math.sin(t * 9) * .03, bob: .3 }); k.pose({ expr: 'shock', armR: 2.7, armLen: 120, armL: .3, look: -1 }); };
    return b; } },
  // 15 PUSH IN: the boy steps up with an offer
  { t0: 27.24, t1: 28.57, name: 'the offer', motionAmt: .2, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'gate', [[0, [-.6, 1.9, 6.6], [-.4, 1.6, 0]], [1.33, [-.4, 1.8, 5.4], [-.3, 1.6, 0]]], { fov: 48, margin: 2.0, blur: 2 });
    const s = BOY(b.scene); at(s.mesh, -.45, 0, .4); b.heroes.push(s);
    const sm = SMITH(b.scene); at(sm.mesh, .8, 0, -.3); b.heroes.push(sm);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { c(b.camera, t); s.pose({ expr: 'determined', talking: true, item: 'hurley', armR: .4, armL: 2.6, armLen: 130, look: 1 }); sm.pose({ expr: 'sad', armL: .3, armR: .3, look: -1, lookY: .5 }); };
    return b; } },
  // 16 DOLLY: a new pup, hearts
  { t0: 28.57, t1: 30.10, name: 'a new pup', motionAmt: .2, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'yard', [[0, [-.3, 1.9, 6.0], [-.3, 1.6, 0]], [1.53, [-.2, 1.8, 4.8], [-.2, 1.55, 0]]], { fov: 46, margin: 2.0, blur: 4 });
    const s = BOY(b.scene); at(s.mesh, -.35, 0, .3); b.heroes.push(s);
    const hs = new Bill(b.scene, 500, 300, .9, heartsArt, { center: true, order: 5 }); at(hs.mesh, -.1, 2.75, .3); b.bills.push(hs);
    motes(b, 'sparkle', [-2, 2, 0, 4, -1, 3]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { c(b.camera, t); hs.redraw(t); s.pose({ expr: 'happy', pup: true, armL: 1.3, armLen: 110, armR: .3, look: -1, bob: .5 }); };
    return b; } },
  // 17 PUNCHLINE: the boy in a spiked collar guarding the kennel. WOOF. Culann double-takes
  { t0: 30.10, t1: 32.31, name: 'i will be your guard dog', motionAmt: .25, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 }); let tt = 0;
    const c = P(b, 'side', [[0, [-.6, 1.9, 5.4], [-.3, 1.6, 0]], [.9, [-.6, 1.85, 5.0], [-.3, 1.6, 0]], [2.21, [.2, 2.3, 7.4], [.3, 1.9, 0]]], { margin: 2.3 });
    const s = BOY(b.scene); at(s.mesh, -.35, 0, .3); b.heroes.push(s);
    const sm = SMITH(b.scene); at(sm.mesh, 1.5, 0, -.6); b.heroes.push(sm);
    const wf = burst(b, 'WOOF!', '#ffd23f', -.35, 2.95, .3, .55, -.1, 500);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DUSK); ground(b, DUSK, 0);
    b.update = (t) => { tt = t; c(b.camera, t); wf.redraw(t - .9); wf.mesh.visible = t > .9 && t < 1.8; s.pose({ expr: 'smug', collar: true, item: 'hurley', armR: .5, armL: .3, look: 1 }); sm.pose({ expr: t > 1.3 ? 'shock' : 'sad', armL: .3, armR: t > 1.3 ? 2.6 : .3, armLen: 130, look: -1, headDx: t > 1.3 && t < 1.55 ? Math.sin(t * 60) * 14 : 0 }); };
    return b; } },
  // 18 CRANE DOWN at night: the druid gives the new name
  { t0: 32.31, t1: 35.47, name: 'the druid names him', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'gateRev', [[0, [0, 4.6, 8.6], [0, 3.6, -1]], [3.16, [.2, 2.2, 6.4], [.1, 1.8, 0]]], { margin: 2.4 });
    const dr = DRUID(b.scene); at(dr.mesh, -1.0, 0, -.3); b.heroes.push(dr);
    const s = BOY(b.scene); at(s.mesh, .3, 0, .4); b.heroes.push(s);
    const sm = SMITH(b.scene); at(sm.mesh, 1.6, 0, -.5); b.heroes.push(sm);
    const sp = new Bill(b.scene, 500, 600, 2.4, sparkles, { center: true, order: 4, depthWrite: false }); at(sp.mesh, .3, 1.6, .5); b.bills.push(sp);
    motes(b, 'frost', [-4, 4, 0, 6, -3, 4]);
    finish(b, NIGHT); ground(b, NIGHT, 0); shafts(b, c, 0xc8d8ff, 2, 7, .2);
    b.update = (t) => { c(b.camera, t); sp.redraw(t); sp.mesh.visible = t > 1.0; dr.pose({ expr: 'happy', armR: 2.3, armL: .3, look: 1 }); s.pose({ expr: t > 1.0 ? 'happy' : 'smug', collar: true, item: 'hurley', armR: .5, armL: .3, look: -1 }); sm.pose({ expr: 'happy', armL: .3, armR: .4, look: -1 }); };
    return b; } },
  // 19 FINALE: arc and pull out: the boy guards the gate, collar on, pup at his side
  { t0: 35.47, t1: E, name: 'finale: greatest hero or good boy', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'gate', [[0, [1.2, 1.7, 4.6], [-.1, 1.5, 0]], [1.6, [0, 1.9, 5.8], [-.2, 1.6, 0]], [4.53, [-.6, 2.4, 8.0], [-.1, 1.9, -.5]]], { margin: 2.3 });
    const s = BOY(b.scene); at(s.mesh, -.2, 0, .3); b.heroes.push(s);
    const q = burst(b, '?', '#ffd23f', .45, 2.85, .3, .75, .1, 300);
    motes(b, 'dust', [-4, 4, 0, 6, -3, 4]);
    finish(b, DUSK); ground(b, DUSK, 0); shafts(b, c, 0xffc890, 2, 7, .2);
    b.update = (t) => { c(b.camera, t); animFg(b, t); q.redraw(t - 1.8); q.mesh.visible = t > 1.8; s.pose({ expr: 'smug', collar: true, pup: true, item: 'hurley', armR: .5, armL: 1.3, armLen: 110, look: 1, bob: .5 }); };
    return b; } },
];

const PUNCH = [[3.72, .93], [4.67, .92], [11.95, .92], [16.91, .93], [21.35, .9], [24.83, .88], [26.37, .93], [31.59, .88], [33.42, .92], [38.73, .92]];
applyPunch(shots, PUNCH);
shots.forEach(sh => { const bld = sh.build; sh.build = function () { const b = bld.call(this); const up = b.update; b.update = (t) => { FILM.tiltBills = false; up(t); }; return b; }; });
FILM.fadeIn = false;
buildFilm(shots, E);
const LOOKS = [[0.85, 0.12, '255,170,110', 0.22, 0], [0.8, 0.1, '255,170,110', 0.2, 0], [0.8, 0.12, '255,170,110', 0.2, 0], [0.8, 0.12, '255,170,110', 0.22, 0], [0.5, 0.45, '255,160,70', 0.24, 1], [0.5, 0.45, '255,160,70', 0.22, 1], [0.8, 0.1, '255,170,110', 0.2, 0], [0.7, 0.3, '255,170,90', 0.22, 1], [0.7, 0.3, '255,170,90', 0.2, 1], [0.85, 0.12, '255,170,110', 0.22, 0], [0.85, 0.12, '255,170,110', 0.2, 0], [0.8, 0.1, '255,170,110', 0.2, 0], [0.85, 0.12, '255,170,110', 0.2, 0], [0.7, 0.3, '255,170,90', 0.2, 1], [0.85, 0.12, '255,170,110', 0.2, 0], [0.7, 0.3, '255,170,90', 0.2, 1], [0.85, 0.12, '255,170,110', 0.2, 0], [0.75, 0.1, '190,205,255', 0.24, 0], [0.85, 0.12, '255,170,110', 0.22, 0]];
FILM.post = looksPost(shots, LOOKS);
ready();
