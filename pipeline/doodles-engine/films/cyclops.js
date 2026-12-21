// Odysseus and the Cyclops: "My name is Nobody" (Homer, Odyssey Book 9). V11 style, built from films/thor11.js via kit11.js.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { bubble } from '../lib.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, rackPlate, WARM, COOL, SUN, DAY, onPlate, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['cave', 'caveLow', 'caveHigh', 'caveSide', 'caveDoor', 'outside', 'ship', 'storm', 'table'].map(k => [k, `/plates/cyclops/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/cyclops.words.json')).json();
VO.env = await (await fetch('/data/cyclops.env.json')).json();
setWords(words, []);

// ---------- palette ----------
const BRONZE = '#d29a3a', BRONZED = '#9a6a22', CREST = '#c8282a', TUNIC = '#b8322a', BEARD = '#3a2416';
const NIGHT = 0x6a78b0, NIGHTP = 0x4e5c9c;

// ---------- heroes ----------
function shortBeard(g, hx, hy, col) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(hx - 112, hy + 30); g.quadraticCurveTo(hx - 110, hy + 150, hx - 40, hy + 168); g.quadraticCurveTo(hx, hy + 182, hx + 40, hy + 168); g.quadraticCurveTo(hx + 110, hy + 150, hx + 112, hy + 30); g.quadraticCurveTo(hx + 80, hy + 112, hx + 40, hy + 110); g.quadraticCurveTo(hx, hy + 92, hx - 40, hy + 110); g.quadraticCurveTo(hx - 80, hy + 112, hx - 112, hy + 30); g.closePath(); g.fill(); g.stroke(); }
function helmet(g, hx, hy, t) { // bronze Greek helmet with a red horsehair crest
  g.fillStyle = CREST; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 120, hy - 170); g.quadraticCurveTo(hx - 40, hy - 330 + Math.sin(t * 3) * 4, hx + 150, hy - 250); g.quadraticCurveTo(hx + 60, hy - 225, hx + 110, hy - 160); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = shade(CREST, .7); g.lineWidth = 4; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(hx - 90 + k * 36, hy - 180); g.quadraticCurveTo(hx - 60 + k * 40, hy - 270, hx - 20 + k * 40, hy - 285 + k * 6); g.stroke(); }
  g.fillStyle = BRONZE; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 132, hy - 40); g.quadraticCurveTo(hx - 128, hy - 205, hx, hy - 208); g.quadraticCurveTo(hx + 128, hy - 205, hx + 132, hy - 40); g.lineTo(hx + 108, hy - 64); g.quadraticCurveTo(hx, hy - 98, hx - 108, hy - 64); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#f0c46a'; g.beginPath(); g.ellipse(hx - 50, hy - 160, 34, 13, -.4, 0, 7); g.fill();
  g.strokeStyle = BRONZED; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 120, hy - 92); g.quadraticCurveTo(hx, hy - 128, hx + 120, hy - 92); g.stroke();
}
function bowl(g, hands, t) { const [a, b] = hands; const x = (a[0] + b[0]) / 2, y = Math.min(a[1], b[1]) - 20; g.save(); g.translate(x, y); g.fillStyle = '#8a5a2e'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-120, -20); g.quadraticCurveTo(-110, 80, 0, 85); g.quadraticCurveTo(110, 80, 120, -20); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#6a1030'; g.beginPath(); g.ellipse(0, -20, 118, 26, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-40, -26, 30, 7, 0, 0, 7); g.fill(); g.restore(); }
const cosOdy = {
  body: TUNIC, sleeve: TUNIC, sleeveFrac: .3, pant: TUNIC, pantFrac: .28, shoe: '#8a5a2a', leg: SKIN, arm: SKIN,
  back(g, cx, t) { g.fillStyle = '#2f4f8a'; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 2.6) * 10; g.beginPath(); g.moveTo(cx - 100, 590); g.lineTo(cx + 100, 590); g.lineTo(cx + 150 + w, 930); g.quadraticCurveTo(cx, 955, cx - 150 + w, 930); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = TUNIC; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = BRONZE; g.beginPath(); g.roundRect(cx - 110, cy - 150, 220, 190, 40); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.strokeStyle = BRONZED; g.lineWidth = 5; g.beginPath(); g.arc(cx - 45, cy - 75, 40, .3, 2.8); g.stroke(); g.beginPath(); g.arc(cx + 45, cy - 75, 40, .3, 2.8); g.stroke();
    g.fillStyle = '#5a3a1e'; g.fillRect(cx - 140, cy + 50, 280, 30); g.fillStyle = BRONZE; g.beginPath(); g.arc(cx, cy + 65, 18, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); },
  overTorso(g, cx, cy) { g.fillStyle = TUNIC; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 120, cy + 80); g.lineTo(cx + 120, cy + 80); g.lineTo(cx + 150, cy + 215); for (let k = 0; k <= 8; k++) g.lineTo(cx + 150 - k * 37.5, cy + 215 + (k % 2) * 18); g.closePath(); g.fill(); g.stroke(); },
  head(g, hx, hy, t, st) { shortBeard(g, hx, hy, BEARD); if (st.helm !== false) helmet(g, hx, hy, t); },
};
const crewCos = (body, band) => ({ body, sleeve: body, sleeveFrac: .3, pant: body, pantFrac: .28, shoe: '#7a4a22', leg: SKIN, arm: SKIN,
  torso(g, cx, cy) { g.fillStyle = body; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#5a3a1e'; g.fillRect(cx - 140, cy + 50, 280, 26); g.strokeStyle = shade(body, .75); g.lineWidth = 4; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(cx + k * 40, cy - 140); g.lineTo(cx + k * 46, cy + 40); g.stroke(); } },
  overTorso(g, cx, cy) { g.fillStyle = body; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 115, cy + 80); g.lineTo(cx + 115, cy + 80); g.lineTo(cx + 140, cy + 200); g.lineTo(cx - 140, cy + 200); g.closePath(); g.fill(); g.stroke(); },
  head(g, hx, hy, t, st) { shortBeard(g, hx, hy, st.beard || '#5a3a20'); g.fillStyle = band; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(hx - 128, hy - 120, 256, 34, 14); g.fill(); g.stroke(); if (st.wet) { g.fillStyle = '#9fd8ff'; for (let k = 0; k < 3; k++) { const y = hy - 60 + ((t * 70 + k * 40) % 120); g.beginPath(); g.arc(hx - 90 + k * 80, y, 9, 0, 7); g.fill(); g.stroke(); } } },
});
const cosCrewA = crewCos('#3f7a4a', '#e8d8a8'), cosCrewB = crewCos('#c88a2a', '#7a2a2a');
const wetOdy = { ...cosOdy, head(g, hx, hy, t, st) { cosOdy.head(g, hx, hy, t, st); g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; for (let k = 0; k < 3; k++) { const y = hy - 40 + ((t * 70 + k * 40) % 120); g.beginPath(); g.arc(hx - 100 + k * 100, y, 9, 0, 7); g.fill(); g.stroke(); } } };
function OD(scene, h = 3.3, cos = cosOdy) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair: BEARD, ...st }); return x; }
function CREW(scene, cos, hair, h = 3.2) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }

// ---------- the Cyclops ----------
function cyclopsArt(g, w, h, t, o = {}) {
  const SK = o.skin || '#e2a77a', SKD = shade(SK, .82), HAIR = o.hair || '#5a3418', FUR = o.fur || '#efe6d2';
  g.save(); g.translate(w / 2, h); g.scale(o.s || .9, o.s || .9); g.lineJoin = 'round'; g.lineCap = 'round';
  const br = Math.sin(t * (o.expr === 'sleep' ? 1.4 : 2)) * (o.expr === 'sleep' ? 9 : 5), by = o.sit ? 150 : 0;
  if (!o.sit) [-1, 1].forEach(s => { g.fillStyle = SK; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(s * 70 - 48, -300, 96, 270, 30); g.fill(); g.stroke(); g.fillStyle = '#6a4424'; g.beginPath(); g.ellipse(s * 80, -22, 82, 30, 0, 0, 7); g.fill(); g.stroke(); });
  else [-1, 1].forEach(s => { g.fillStyle = SK; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(s * 120 - 70, -120, 140, 110, 40); g.fill(); g.stroke(); g.fillStyle = '#6a4424'; g.beginPath(); g.ellipse(s * 200, -30, 50, 34, 0, 0, 7); g.fill(); g.stroke(); });
  // sheepskin tunic
  g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(-200, -700 + by + br); g.quadraticCurveTo(-255, -420 + by, -195, -240 + by); g.lineTo(195, -240 + by); g.quadraticCurveTo(255, -420 + by, 200, -700 + by + br); g.quadraticCurveTo(0, -760 + by + br, -200, -700 + by + br); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = shade(FUR, .8); g.lineWidth = 5; for (let i = 0; i < 46; i++) { const x = ((i * 61) % 360) - 180, y = -690 + by + ((i * 89) % 430); g.beginPath(); g.arc(x, y, 14, .5, 4.2); g.stroke(); }
  g.fillStyle = '#5a3a1e'; g.fillRect(-212, -330 + by, 424, 40); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-212, -330 + by, 424, 40);
  // arms
  const hands = [];
  [[-1, o.armL ?? .35], [1, o.armR ?? .35]].forEach(([s, a]) => {
    const sx = s * 175, sy = -650 + by + br, ex = sx + s * Math.sin(a) * 270, ey = sy + Math.cos(a) * 270;
    g.strokeStyle = INK; g.lineWidth = 94; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = SK; g.lineWidth = 78; g.stroke();
    g.fillStyle = SK; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(ex, ey + 10, 48, 0, 7); g.fill(); g.stroke();
    hands.push([ex, ey + 10]);
  });
  if (o.bowl) { const [x, y] = hands[1]; g.save(); g.translate(x, y - 30); g.rotate(o.bowlTip || 0); g.fillStyle = '#8a5a2e'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(-110, -10); g.quadraticCurveTo(-100, 80, 0, 84); g.quadraticCurveTo(100, 80, 110, -10); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#6a1030'; g.beginPath(); g.ellipse(0, -10, 108, 24, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  if (o.staff) { const [x, y] = hands[0]; g.strokeStyle = INK; g.lineWidth = 40; g.beginPath(); g.moveTo(x, y - 380); g.lineTo(x - 10, y + 360); g.stroke(); g.strokeStyle = '#7a5230'; g.lineWidth = 28; g.stroke(); }
  if (o.torch) { const [x, y] = hands[1]; g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(x, y + 60); g.lineTo(x + 10, y - 200); g.stroke(); g.strokeStyle = '#7a5230'; g.lineWidth = 18; g.stroke(); const f = 1 + .12 * Math.sin(t * 13); const gl = g.createRadialGradient(x + 10, y - 250, 0, x + 10, y - 250, 220); gl.addColorStop(0, 'rgba(255,200,100,.65)'); gl.addColorStop(1, 'rgba(255,150,50,0)'); g.fillStyle = gl; g.fillRect(x - 220, y - 470, 460, 440); g.fillStyle = '#ff8a1e'; g.beginPath(); g.ellipse(x + 10, y - 250 * f, 50, 80 * f, 0, 0, 7); g.fill(); g.fillStyle = '#ffe27a'; g.beginPath(); g.ellipse(x + 10, y - 235 * f, 24, 44 * f, 0, 0, 7); g.fill(); }
  // head
  g.save(); const hx = (o.headDx || 0), hy = -900 + by + br; g.translate(hx, hy); g.rotate(o.tilt || 0); g.translate(-hx, -hy);
  g.fillStyle = SK; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(hx, hy, 160, 180, 0, 0, 7); g.fill(); g.stroke();
  [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 160, hy + 10, 30, 48, 0, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = 'rgba(90,50,30,.16)'; g.beginPath(); g.ellipse(hx + 75, hy + 20, 70, 150, 0, 0, 7); g.fill();
  // shaggy hair
  g.fillStyle = HAIR; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 172, hy - 10); for (let k = 0; k <= 12; k++) { const a = Math.PI * (1 + k / 12); g.lineTo(hx + Math.cos(a) * (180 + (k % 2) * 40), hy - 40 + Math.sin(a) * (175 + (k % 2) * 40)); } g.lineTo(hx + 172, hy - 10); g.quadraticCurveTo(hx + 120, hy - 120, hx, hy - 130); g.quadraticCurveTo(hx - 120, hy - 120, hx - 172, hy - 10); g.closePath(); g.fill(); g.stroke();
  // the one eye
  const ex = o.expr || 'grin', x = hx, y = hy - 30, r = ex === 'shock' ? 74 : 64;
  if (o.bandage) { g.fillStyle = '#f2ead8'; g.strokeStyle = INK; g.lineWidth = 7; g.save(); g.translate(x, y); g.rotate(-.25); g.beginPath(); g.roundRect(-200, -38, 400, 76, 20); g.fill(); g.stroke(); g.restore(); g.save(); g.translate(x, y); g.rotate(.5); g.beginPath(); g.roundRect(-90, -30, 180, 60, 16); g.fill(); g.stroke(); g.restore(); }
  else if (ex === 'sleep' || ex === 'yell' || ex === 'yawn') { g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); if (ex === 'sleep') { g.moveTo(x - 58, y); g.quadraticCurveTo(x, y + 34, x + 58, y); } else { g.moveTo(x - 60, y - 22); g.lineTo(x, y + 6); g.lineTo(x + 60, y - 22); } g.stroke(); if (ex === 'yell') { g.fillStyle = '#9fd8ff'; g.lineWidth = 5; [[-80, 30], [80, 30]].forEach(([dx, dy]) => { const yy = y + dy + ((t * 90) % 60); g.beginPath(); g.moveTo(x + dx, yy - 20); g.quadraticCurveTo(x + dx + 14, yy, x + dx, yy + 8); g.quadraticCurveTo(x + dx - 14, yy, x + dx, yy - 20); g.fill(); g.stroke(); }); } }
  else {
    g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(x, y, r, r * 1.05, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#7a4a1e'; g.beginPath(); g.arc(x + (o.look || 0) * 18, y + 6 + (o.lookY || 0) * 12, ex === 'shock' ? 20 : 30, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(x + (o.look || 0) * 18, y + 6 + (o.lookY || 0) * 12, ex === 'shock' ? 10 : 15, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + (o.look || 0) * 18 + 8, y - 4 + (o.lookY || 0) * 12, 7, 0, 7); g.fill();
    if (ex === 'drunk') { g.save(); g.beginPath(); g.ellipse(x, y, r, r * 1.05, 0, 0, 7); g.clip(); g.fillStyle = SKD; g.fillRect(x - r, y - r * 1.1, r * 2, r * 1.05); g.restore(); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(x - r, y - 4); g.lineTo(x + r, y - 4); g.stroke(); }
  }
  // unibrow
  g.strokeStyle = HAIR === '#5a3418' ? '#3a2010' : shade(HAIR, .7); g.lineWidth = 22; g.beginPath();
  if (ex === 'shock' || ex === 'worried') { g.moveTo(x - 80, y - r - 34); g.quadraticCurveTo(x, y - r - 60, x + 80, y - r - 34); } else if (ex === 'yell' || ex === 'hungry') { g.moveTo(x - 85, y - r - 40); g.lineTo(x, y - r - 12); g.lineTo(x + 85, y - r - 40); } else { g.moveTo(x - 80, y - r - 22); g.quadraticCurveTo(x, y - r - 34, x + 80, y - r - 22); } g.stroke();
  // cheeks + nose
  if (ex === 'drunk' || ex === 'sleep') { g.fillStyle = 'rgba(255,90,110,.45)'; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 95, hy + 60, 38, 22, 0, 0, 7); g.fill(); }); }
  g.fillStyle = SKD; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(hx, hy + 55, 34, 24, 0, 0, 7); g.fill(); g.stroke();
  // beard stubble jaw + mouth
  g.fillStyle = HAIR; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 150, hy + 60); g.quadraticCurveTo(hx - 130, hy + 200, hx, hy + 210); g.quadraticCurveTo(hx + 130, hy + 200, hx + 150, hy + 60); g.quadraticCurveTo(hx, hy + 150, hx - 150, hy + 60); g.fill(); g.stroke();
  g.fillStyle = '#4a1418'; g.lineWidth = 7;
  const my = hy + 120;
  if (ex === 'yell' || ex === 'yawn' || ex === 'shock') { const s = ex === 'shock' ? .6 : 1; g.beginPath(); g.ellipse(hx, my + 10, 62 * s, 60 * s + (ex === 'yawn' ? 10 * Math.sin(t * 3) : 0), 0, 0, 7); g.fill(); g.stroke(); if (ex !== 'shock') { g.fillStyle = '#e46a6a'; g.beginPath(); g.ellipse(hx, my + 44, 34, 16, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(hx - 40, my - 44, 80, 16); } }
  else if (ex === 'sleep') { g.beginPath(); g.ellipse(hx, my + 10, 22, 14 + 6 * Math.sin(t * 1.4), 0, 0, 7); g.fill(); g.stroke(); }
  else if (ex === 'worried' || ex === 'blind') { g.beginPath(); g.moveTo(hx - 60, my + 22); g.quadraticCurveTo(hx, my - 8, hx + 60, my + 22); g.stroke(); }
  else if (ex === 'drunk') { g.beginPath(); g.moveTo(hx - 70, my); g.quadraticCurveTo(hx, my + 60, hx + 70, my - 10); g.stroke(); }
  else { g.beginPath(); g.moveTo(hx - 80, my - 6); g.quadraticCurveTo(hx, my + 80, hx + 80, my - 6); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(hx - 60, my - 2, 34, 22); g.fillRect(hx + 26, my - 2, 34, 22); g.strokeRect(hx - 60, my - 2, 34, 22); g.strokeRect(hx + 26, my - 2, 34, 22);
    if (ex === 'hungry') { g.fillStyle = '#e46a6a'; g.beginPath(); g.ellipse(hx + 50 + Math.sin(t * 6) * 16, my + 28, 30, 20, .3, 0, 7); g.fill(); g.stroke(); } }
  g.restore();
  if (o.handEye) { g.fillStyle = SK; g.strokeStyle = INK; g.lineWidth = 9; const hxx = hx - 10, hyy = hy - 40; g.strokeStyle = INK; g.lineWidth = 94; g.beginPath(); g.moveTo(-175, -650 + by + br); g.lineTo(hxx - 60, hyy + 40); g.stroke(); g.strokeStyle = SK; g.lineWidth = 78; g.stroke(); g.fillStyle = SK; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(hxx, hyy, 92, 74, -.3, 0, 7); g.fill(); g.stroke(); [-40, -10, 20, 50].forEach(d => { g.beginPath(); g.moveTo(hxx + d, hyy - 70); g.lineTo(hxx + d + 6, hyy - 10); g.stroke(); }); }
  g.restore();
}
function cyclops(b, worldH, opts, x, z) { const bl = new Bill(b.scene, 900, 1300, worldH, (g, w, h, t) => cyclopsArt(g, w, h, t, opts()), { fog: true }); at(bl.mesh, x, 0, z); bl.isGiant = true; bl.wH = worldH; b.bills.push(bl); return bl; }

// ---------- props ----------
function sheepArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.lineJoin = 'round'; const step = Math.sin(t * 9 + (o.ph || 0));
  [-110, -50, 60, 120].forEach((x, i) => { const sw = (i % 2 ? step : -step) * 14; g.strokeStyle = INK; g.lineWidth = 24; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, -170); g.lineTo(x + sw, -18); g.stroke(); g.strokeStyle = '#2a2420'; g.lineWidth = 14; g.stroke(); });
  g.fillStyle = '#fbf7ee'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); const bx = 0, byy = -270 + Math.abs(step) * -6;
  for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; const rx = bx + Math.cos(a) * 190, ry = byy + Math.sin(a) * 120; g.moveTo(rx + 52, ry); g.arc(rx, ry, 52, 0, 7); } g.fill(); g.stroke();
  g.beginPath(); g.ellipse(bx, byy, 200, 125, 0, 0, 7); g.fill();
  g.strokeStyle = '#e3dccb'; g.lineWidth = 5; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(bx - 130 + (k % 5) * 65, byy - 50 + Math.floor(k / 5) * 70, 22, .4, 3.9); g.stroke(); }
  if (o.man) { // a sailor clinging underneath: hands in the wool, legs hooked around
    g.strokeStyle = INK; g.lineWidth = 24; g.lineCap = 'round'; g.beginPath(); g.moveTo(-105, -125); g.lineTo(-210, -170); g.moveTo(150, -125); g.lineTo(200, -172); g.stroke(); g.strokeStyle = SKIN; g.lineWidth = 14; g.stroke();
    g.fillStyle = o.man; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(0, -105, 160, 46, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = SKIN; g.beginPath(); g.arc(-178, -105, 40, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(-190, -113, 6, 0, 7); g.arc(-168, -115, 6, 0, 7); g.fill(); g.beginPath(); g.arc(-178, -89, 9, 0, Math.PI); g.stroke();
  }
  g.fillStyle = '#2a2420'; g.strokeStyle = INK; g.lineWidth = 7; const hx = (o.dir || 1) * 210, hy = byy - 40; g.beginPath(); g.ellipse(hx, hy, 58, 74, (o.dir || 1) * .3, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(hx - (o.dir || 1) * 40, hy - 40, 30, 16, .4, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(hx + (o.dir || 1) * 16, hy - 14, 12, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(hx + (o.dir || 1) * 20, hy - 12, 6, 0, 7); g.fill();
  if (o.ram) { g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.arc(hx - (o.dir || 1) * 10, hy - 40, 44, 0, 5); g.stroke(); g.strokeStyle = '#c9a86a'; g.lineWidth = 18; g.stroke(); }
  g.restore();
}
function sheep(b, x, z, h, o = {}) { const s = new Bill(b.scene, 640, 520, h, (g, w, hh, t) => sheepArt(g, w, hh, t, o), { order: 1 }); at(s.mesh, x, 0, z); b.bills.push(s); s.o = o; return s; }
function stakeArt(g, w, h, t, glow = 1) {
  g.save(); g.lineJoin = 'round'; const f = 1 + .12 * Math.sin(t * 15);
  const gl = g.createRadialGradient(150, 100, 0, 150, 100, 160); gl.addColorStop(0, `rgba(255,190,80,${.8 * glow})`); gl.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = gl; g.fillRect(0, 0, 330, 200);
  g.fillStyle = '#8a5a30'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(120, 100); g.lineTo(230, 70); g.lineTo(1180, 82); g.lineTo(1180, 118); g.lineTo(230, 130); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#5a3a1e'; g.lineWidth = 4; for (let x = 300; x < 1150; x += 90) { g.beginPath(); g.moveTo(x, 86); g.quadraticCurveTo(x + 30, 100, x + 10, 114); g.stroke(); }
  g.fillStyle = '#ff6a1e'; g.beginPath(); g.moveTo(140, 100); g.lineTo(230, 72); g.lineTo(230, 128); g.closePath(); g.fill(); g.fillStyle = '#ffd24a'; g.beginPath(); g.ellipse(150, 100 - 20 * f, 40, 30 * f, 0, 0, 7); g.fill(); g.fillStyle = '#ff8a1e'; g.beginPath(); g.moveTo(110, 100); g.quadraticCurveTo(150, 10 * f, 220, 40); g.quadraticCurveTo(170, 60, 200, 100); g.closePath(); g.fill();
  g.restore();
}
function zzz(g, w, h, t) { g.font = '700 110px Fredoka'; g.textAlign = 'center'; g.lineJoin = 'round'; for (let k = 0; k < 3; k++) { const u = (t * .5 + k / 3) % 1; g.globalAlpha = Math.sin(u * Math.PI); g.save(); g.translate(120 + u * 260, h - 80 - u * 320); g.scale(.6 + u * .6, .6 + u * .6); g.lineWidth = 16; g.strokeStyle = INK; g.strokeText('Z', 0, 0); g.fillStyle = '#bfe4ff'; g.fillText('Z', 0, 0); g.restore(); } g.globalAlpha = 1; }
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function bubbleBill(b, txt, x, y, z, h, size = 70) { const bb = new Bill(b.scene, 760, 520, h, (g, w, hh, t) => { bubble(g, 380, 210, 700, 360, 560, 500); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = INK; g.strokeText(txt, 380, 215); g.fillStyle = '#ffd23f'; g.fillText(txt, 380, 215); }, { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function bolts(b, x, y, z, h) { const bl = new Bill(b.scene, 900, 1200, h, (g, w, hh, t) => { if (Math.floor(t * 10) % 4 !== 0) return; g.lineCap = 'round'; g.lineJoin = 'round'; [[200, 1], [700, -1]].forEach(([x0, s]) => { const pts = [[x0, 0]]; for (let k = 1; k < 7; k++) pts.push([x0 + s * k * 26 + Math.sin(k * 7 + Math.floor(t * 10)) * 40, k * 150]); [26, 10].forEach((lw, j) => { g.lineWidth = lw; g.strokeStyle = j ? '#ffffff' : 'rgba(170,210,255,.55)'; g.beginPath(); pts.forEach((p, q) => q ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); }); }); }, { center: true, order: -5, depthWrite: false }); at(bl.mesh, x, y, z); b.bills.push(bl); return bl; }

const E = 40.3;
const nightPlate = (b, c = NIGHTP) => { b.plate.material.color.set(c); };
const shots = [
  // 1 HOOK: over Odysseus's shoulder, up at the giant leaning in close
  { t0: 0, t1: 2.7, name: 'hook: tiny man, giant face', motionAmt: .35, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'cave', [[0, [-1.35, 2.5, 7.0], [.2, 3.1, -.6]], [2.7, [-.95, 2.7, 6.0], [.3, 3.4, -.6]]], { fov: 52, margin: 2.0 });
    const cy = cyclops(b, 7.6, () => ({ expr: 'drunk', bowl: true, armR: .9, armL: .3, headDx: -70, tilt: -.12, look: -1, lookY: 1 }), 1.2, -1.3);
    const o = OD(b.scene); at(o.mesh, -.75, 0, .9); b.heroes.push(o);
    fgRel(b, c, 'amphora', -1, 2.4, .26, 1.6, 8, { reach: .32 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 4]); motes(b, 'dust', [-3, 3, 0, 6, 0, 6]);
    finish(b, WARM); ground(b, WARM, .06); shafts(b, c, 0xffd29a, 2, 7, .2);
    b.update = (t) => { c(b.camera, t); animFg(b, t); cy.redraw(t); o.pose({ expr: 'smug', armL: .3, armR: 1.3, look: 1, lookY: -1 }); };
    return b; } },
  // 2 "Nobody.": dolly into Odysseus's grin
  { t0: 2.7, t1: 4.49, name: 'dolly into odysseus', motionAmt: .3, whipOut: 1, whipAmt: .3, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'cave', [[0, [.3, 2.3, 5.6], [0, 2.05, 0]], [1.79, [.1, 2.12, 3.6], [0, 2.02, 0]]], { fov: 46, blur: 4 });
    const o = OD(b.scene); at(o.mesh, 0, 0, 0); b.heroes.push(o);
    fgRel(b, c, 'candles', 1, 2.2, .26, 1.2, 8, { anim: true, reach: .3 }); motes(b, 'embers', [-2, 2, 0, 5, -1, 5]);
    finish(b, WARM); ground(b, WARM, .06);
    b.update = (t) => { c(b.camera, t); animFg(b, t); o.pose({ expr: t > .95 ? 'happy' : 'smug', armL: .3, armR: t > .9 ? 2.2 : .5, look: 0, bob: .5 }); };
    return b; } },
  // 3 HIGH ANGLE: crane down onto the trapped crew among the sheep
  { t0: 4.49, t1: 7.55, name: 'high angle: trapped', motionAmt: .25, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = true;
    const c = P(b, 'caveHigh', [[0, [0, 10.5, 8.6], [0, .4, -.8]], [3.06, [-.3, 7.6, 7.2], [0, .6, -.4]]], { margin: 2.0 });
    const o = OD(b.scene); at(o.mesh, -.2, 0, .6); b.heroes.push(o);
    const a = CREW(b.scene, cosCrewA, '#2a1a10'); at(a.mesh, -1.5, 0, .1); b.heroes.push(a);
    const k = CREW(b.scene, cosCrewB, '#4a2a14'); at(k.mesh, 1.2, 0, 0); b.heroes.push(k);
    const sh = [sheep(b, 2.6, -.8, 1.7, { dir: -1 }), sheep(b, -2.8, -1.2, 1.7, { dir: 1, ph: 1 })];
    motes(b, 'embers', [-3, 3, 0, 6, -3, 4]);
    finish(b, WARM); ground(b, WARM, .07);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); sh.forEach(s => s.redraw(t * .2)); o.pose({ expr: 'worried', armL: .3, armR: .3, look: Math.sin(t * 1.5), lookY: -1 }); a.pose({ expr: 'shock', armL: 2.3, armR: .3, look: 1, lookY: -1 }); k.pose({ expr: 'worried', armL: .3, armR: 2.0, look: -1, lookY: -1 }); };
    return b; } },
  // 4 SIDE TRUCK toward the boulder sealing the door
  { t0: 7.55, t1: 9.43, name: 'boulder blocks the door', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const RK = rackPlate(b, 'caveDoor', [[0, [-1.8, 2.1, 6.8], [-.3, 2.6, 0]], [1.88, [.6, 2.3, 5.6], [.2, 2.7, 0]]], { margin: 1.6 }); const c = RK.cam;
    const a = CREW(b.scene, cosCrewA, '#2a1a10'); at(a.mesh, -1.3, 0, .7); b.heroes.push(a);
    const o = OD(b.scene); at(o.mesh, .2, 0, .3); b.heroes.push(o);
    fgRel(b, c, 'rock', -1, 2.6, .22, 1.8, 9, { reach: .3 }); motes(b, 'dust', [-3, 3, 0, 6, -2, 5]);
    finish(b, 0xe0e4ff); ground(b, 0xe0e4ff, 0); shafts(b, c, 0x9fc0ff, 2, 6, .3);
    b.update = (t) => { c(b.camera, t); animFg(b, t); RK.soft(1 - ss(0, .7, t)); a.pose({ expr: 'shock', armL: .3, armR: .3, look: 1, lookY: -1, headDx: t < .4 ? Math.sin(t * 50) * 10 : 0 }); o.pose({ expr: 'worried', armL: .4, armR: .3, look: 1, lookY: -1 }); };
    return b; } },
  // 5 TILT UP: from the giant's feet to his hungry face, crew gasping at his ankles
  { t0: 9.43, t1: 11.12, name: 'tilt up: hungry giant', motionAmt: .3, dutch: .1, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'caveLow', [[0, [.4, .8, 7.4], [0, 1.4, 0]], [1.69, [-.1, .9, 6.6], [0, 5.3, 0]]], { fov: 54, margin: 2.4 });
    const cy = cyclops(b, 8, () => ({ expr: 'hungry', armL: 1.0, armR: .5, look: 0, lookY: 1 }), 0, -1);
    const a = CREW(b.scene, cosCrewB, '#4a2a14'); at(a.mesh, -1.9, 0, 1.2); b.heroes.push(a);
    const o = OD(b.scene); at(o.mesh, 1.9, 0, 1.1); b.heroes.push(o);
    fgRel(b, c, 'candles', 1, 2.2, .22, 1.1, 8, { anim: true, reach: .25 }); motes(b, 'embers', [-3, 3, 0, 8, -2, 6]);
    finish(b, WARM); ground(b, WARM, .06); shafts(b, c, 0xffd29a, 2, 6, .22);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); cy.redraw(t); a.pose({ expr: 'shock', armL: 2.4, armR: 2.4, lookY: -1 }); o.pose({ expr: 'shock', armL: .3, armR: 2.2, look: -1, lookY: -1 }); };
    return b; } },
  // 6 INSERT: top-down on the giant's table, the wine glugs into the bowl
  { t0: 11.12, t1: 13.57, name: 'insert: strong wine', motionAmt: .2, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'table', [[0, [0, 2.9, 7.0], [0, 2.2, 0]], [2.45, [0, 2.6, 5.4], [0, 2.1, 0]]], { fov: 46, margin: 2.0, dy: 5.2 });
    const p = onPlate(b, .36, .76, .2);
    const glug = new Bill(b.scene, 400, 600, 6, (g, w, hh, t) => { for (let k = 0; k < 6; k++) { const u = (t * .9 + k / 6) % 1; g.globalAlpha = 1 - u; g.fillStyle = '#c23a6a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(200 + Math.sin(k * 2 + t * 3) * 90, hh - 40 - u * 480, 18 + k * 3, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }, { order: 4 }); glug.mesh.position.copy(p); b.bills.push(glug);
    const s = new Bill(b.scene, 640, 300, 4.5, (g, w, hh, t) => textBurst(g, w, hh, t - 1.1, 'STRONG!', '#ff6a8a', -.12), { center: true, order: 6 }); s.mesh.position.copy(p).add(new THREE.Vector3(1.6, 6.5, 0)); b.bills.push(s);
    motes(b, 'dust', [-2, 2, 1, 4, 0, 6]); motes(b, 'embers', [-2, 2, 1, 5, 0, 5]);
    finish(b, WARM);
    b.update = (t) => { c(b.camera, t); glug.redraw(t); s.redraw(t); s.mesh.visible = t > 1.1; };
    return b; } },
  // 7 OVER THE SHOULDER: the drunk giant leans down and asks his name
  { t0: 13.57, t1: 15.44, name: 'ots: whats your name', motionAmt: .25, dutch: -.08, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'cave', [[0, [-1.6, 2.9, 7.6], [.4, 3.9, -1.4]], [1.87, [-1.3, 3.1, 6.8], [.4, 4.0, -1.4]]], { fov: 48, blur: 3 });
    const cy = cyclops(b, 7.6, () => ({ expr: 'drunk', bowl: true, bowlTip: .5, armR: 1.4, headDx: -50, tilt: -.18, look: -1, lookY: 1 }), .6, -1.4);
    const q = burst(b, '?', '#ffd23f', 1.9, 6.6, -1.2, 1.4, .1, 300);
    const o = OD(b.scene); at(o.mesh, -1.25, 0, 2.2); b.heroes.push(o);
    motes(b, 'embers', [-3, 3, 1, 7, -2, 4]);
    finish(b, WARM); ground(b, WARM, .06);
    b.update = (t) => { c(b.camera, t); cy.redraw(t); q.redraw(t); q.mesh.visible = t > .5; o.pose({ expr: 'smug', armL: .3, armR: .4, look: 1, lookY: -1 }); };
    return b; } },
  // 8 REACTION: snap in on Odysseus "Nobody", crew double-take behind him
  { t0: 15.44, t1: 16.26, name: 'nobody + crew double-take', motionAmt: .3, whipOut: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'caveSide', [[0, [.2, 2.4, 6.6], [0, 2.1, 0]], [.82, [0, 2.2, 4.6], [0, 2.05, 0]]], { fov: 50 });
    const o = OD(b.scene); at(o.mesh, 0, 0, .3); b.heroes.push(o);
    const a = CREW(b.scene, cosCrewA, '#2a1a10'); at(a.mesh, -1.7, 0, -.8); b.heroes.push(a);
    const k = CREW(b.scene, cosCrewB, '#4a2a14'); at(k.mesh, 1.75, 0, -.9); b.heroes.push(k);
    fgRel(b, c, 'amphora', 1, 2.3, .22, 1.5, 8, { reach: .32 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, WARM); ground(b, WARM, .05);
    b.update = (t) => { c(b.camera, t); animFg(b, t); o.pose({ expr: 'happy', armL: .3, armR: 2.4, look: 0 }); a.pose({ expr: t > .3 ? 'shock' : 'smug', armL: .3, armR: .3, look: 1, headDx: t > .3 && t < .55 ? Math.sin(t * 60) * 12 : 0 }); k.pose({ expr: t > .35 ? 'shock' : 'smug', armL: .3, armR: .3, look: -1 }); };
    return b; } },
  // 9 NIGHT: crane down on the snoring giant, the men charge in with the stake, push-through to the eye
  { t0: 16.26, t1: 19.57, name: 'night: the stake', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cave', [[0, [.6, 5.6, 10.4], [.6, 2.4, -1]], [1.3, [-.6, 2.6, 7.6], [-.2, 2.3, -1]], [2.75, [0, 2.6, 6.8], [.4, 2.5, -1.2]], [3.31, [.9, 3.5, 2.9], [1.0, 3.6, -1.6]]], { margin: 2.6 });
    nightPlate(b, 0x8b8fbe);
    const cy = cyclops(b, 7.2, () => ({ expr: 'sleep', sit: true, armL: .2, armR: .2, tilt: .15, headDx: 20 }), 1.0, -1.6);
    const zz = new Bill(b.scene, 500, 600, 2.2, zzz, { center: true, order: 6 }); at(zz.mesh, 2.4, 5.0, -1.4); b.bills.push(zz);
    const men = [[OD(b.scene), -.2], [CREW(b.scene, cosCrewA, '#2a1a10'), .9], [CREW(b.scene, cosCrewB, '#4a2a14'), 2.0]].map(([h, dx]) => { b.heroes.push(h); h.dx = dx; return h; });
    const stake = new Bill(b.scene, 1200, 200, .62, (g, w, hh, t) => stakeArt(g, w, hh, t), { center: true, order: 3 }); b.bills.push(stake);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, NIGHT); ground(b, NIGHT, .04);
    b.update = (t) => { c(b.camera, t); cy.redraw(t); zz.redraw(t); stake.redraw(t);
      const u = ss(.3, 2.6, t), x0 = lerp(-4.4, -1.9, u);
      men.forEach((h, i) => { at(h.mesh, x0 + h.dx, 0, .8 - i * .05); h.pose({ expr: 'determined', walk: u > 0 && u < 1 ? 1 : 0, armL: .3, armR: 1.4, look: 1 }); });
      at(stake.mesh, x0 + 1.5, 1.3, .95); };
    return b; } },
  // 10 LOW ANGLE: the giant screams, speed ramp back
  { t0: 19.57, t1: 21.05, name: 'scream: low angle ramp', motionAmt: .4, dutch: .16, build() {
    const b = base({ fov: 56 }); FILM.tiltBills = true;
    const c = P(b, 'caveLow', [[0, [0, 1.0, 5.4], [0, 4.6, 0]], [.35, [0, 1.0, 5.6], [0, 4.6, 0]], [1.48, [-.2, .8, 8.0], [0, 4.4, 0]]], { fov: 56, margin: 2.1 });
    const cy = cyclops(b, 8, () => ({ expr: 'yell', handEye: true, armR: 2.6 + Math.sin(b.t * 12) * .2 }), 0, -1);
    const ag = burst(b, 'AAARGH!', '#ff5a5a', -.2, 8.2, -.6, 1.6, -.08, 760);
    motes(b, 'embers', [-3, 3, 0, 8, -2, 6]);
    finish(b, 0xe8d8ff); ground(b, 0xe8d8ff, 0);
    b.update = (t) => { b.t = t; FILM.tiltBills = true; c(b.camera, t); cy.redraw(t); ag.redraw(t); };
    return b; } },
  // 11 PULL-OUT REVEAL outside at night: the neighbours with torches
  { t0: 21.05, t1: 23.77, name: 'neighbours outside', motionAmt: .25, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = false;
    const c = P(b, 'outside', [[0, [-.4, 4.9, 4.8], [-.2, 4.7, -1.6]], [2.72, [.2, 3.6, 11.4], [0, 3.6, -1.6]]], { margin: 2.6 });
    nightPlate(b);
    const n1 = cyclops(b, 6.8, () => ({ expr: 'worried', skin: '#9fc28a', hair: '#2a3a1a', fur: '#c9b48a', torch: true, armR: .6, look: 1 }), -1.5, -1.6);
    const n2 = cyclops(b, 7.2, () => ({ expr: 'shock', skin: '#b9a0d8', hair: '#4a2a5a', fur: '#d8c8a8', armL: 2.4, look: -1 }), 1.6, -1.9);
    const q = burst(b, "WHO'S HURTING YOU?", '#ffd23f', 0, 6.3, -1.4, .75, -.06, 1300);
    fgRel(b, c, 'rock', 1, 3.0, .24, 2.2, 10, { reach: .3, at: 2.7 }); motes(b, 'dust', [-4, 4, 0, 7, -2, 8]);
    finish(b, 0xb8c0f0); ground(b, 0xb8c0f0, .05);
    b.update = (t) => { c(b.camera, t); animFg(b, t); n1.redraw(t); n2.redraw(t); q.redraw(t - 1.75); q.mesh.visible = t > 1.75; };
    return b; } },
  // 12 "Nobody is hurting me!": push in on the blinded giant yelling at the boulder
  { t0: 23.77, t1: 25.43, name: 'nobody is hurting me', motionAmt: .3, dutch: -.1, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = false;
    const c = P(b, 'caveDoor', [[0, [.2, 3.6, 9.6], [0, 4.0, -1]], [1.66, [.1, 4.0, 7.4], [0, 4.4, -1]]], { margin: 1.9 });
    const cy = cyclops(b, 7.8, () => ({ expr: 'yell', handEye: true, armR: 2.2 + Math.sin(b.t * 8) * .25 }), 0, -1);
    const nb = burst(b, 'NOBODY!', '#ffd23f', .5, 7.2, -.6, 1.0, .1, 640);
    motes(b, 'dust', [-3, 3, 0, 7, -2, 5]);
    finish(b, 0xdcd8f0); ground(b, 0xdcd8f0, .03); shafts(b, c, 0x9fc0ff, 2, 7, .25);
    b.update = (t) => { b.t = t; c(b.camera, t); cy.redraw(t); nb.redraw(t - .1); nb.mesh.visible = t > .1; };
    return b; } },
  // 13 "So they went back to bed.": neighbours shrug and wander off, one yawns
  { t0: 25.43, t1: 26.94, name: 'back to bed', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'outside', [[0, [0, 3.7, 9.0], [0, 3.5, -1.6]], [1.51, [-.6, 3.5, 9.8], [0, 3.4, -1.6]]], { margin: 2.0 });
    nightPlate(b);
    let tt = 0;
    const n1 = cyclops(b, 6.8, () => ({ expr: tt > .8 ? 'yawn' : 'grin', skin: '#9fc28a', hair: '#2a3a1a', fur: '#c9b48a', torch: true, armR: .6, armL: tt < .8 ? 1.4 : .3 }), -1.5, -1.6);
    const n2 = cyclops(b, 7.2, () => ({ expr: 'grin', skin: '#b9a0d8', hair: '#4a2a5a', fur: '#d8c8a8', armL: 1.4, armR: 1.4 }), 1.6, -1.9);
    const sh = burst(b, '*SHRUG*', '#9fd8ff', .6, 7.0, -1.6, .85, .08, 640);
    motes(b, 'dust', [-4, 4, 0, 7, -2, 8]);
    finish(b, 0xb8c0f0); ground(b, 0xb8c0f0, .05);
    b.update = (t) => { tt = t; c(b.camera, t); n1.redraw(t); n2.redraw(t); sh.redraw(t); const u = ss(.7, 1.5, t); at(n1.mesh, -1.5 - u * 1.4, 0, -1.6 - u * .6); at(n2.mesh, 1.6 + u * 1.6, 0, -1.9 - u * .6); };
    return b; } },
  // 14 SIDE TRUCK at sunrise: the men slip out under the sheep, the blind giant pats their backs
  { t0: 26.94, t1: 29.47, name: 'escape under the sheep', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'outside', [[0, [-1.6, 2.2, 7.4], [-1.0, 2.0, 0]], [2.53, [1.5, 2.2, 7.0], [1.3, 2.0, 0]]], { fov: 48, margin: 2.1 });
    const cy = cyclops(b, 7.0, () => ({ expr: 'blind', bandage: true, sit: true, armR: 1.2 + Math.sin(b.t * 3) * .15, armL: .3, headDx: 20 }), -2.3, -1.9);
    const ss_ = [[TUNIC, 0], ['#3f7a4a', 1.8], ['#c88a2a', 3.6]].map(([col, off], i) => { const s = sheep(b, 0, .9 - i * .1, 1.9, { man: col, dir: 1, ph: i, ram: i === 0 }); s.off = off; return s; });
    fgRel(b, c, 'rock', -1, 2.5, .2, 1.6, 9, { reach: .26 }); motes(b, 'dust', [-4, 4, 0, 6, -2, 8]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xffd8a0, 3, 7, .26);
    b.update = (t) => { b.t = t; c(b.camera, t); animFg(b, t); cy.redraw(t); ss_.forEach(s => { s.redraw(t); at(s.mesh, -2.4 + s.off * .95 + t * 1.25, 0, s.mesh.position.z); }); };
    return b; } },
  // 15 LOW ANGLE crane on the ship: Odysseus shouts his real name, crew begs him to stop
  { t0: 29.47, t1: 32.19, name: 'shouts his real name', motionAmt: .3, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'ship', [[0, [0, .9, 6.4], [0, 3.0, 0]], [2.72, [.7, 2.3, 5.2], [0, 2.4, 0]]], { fov: 54, margin: 2.2 });
    const o = OD(b.scene, 3.4); at(o.mesh, 0, 0, .4); b.heroes.push(o);
    const a = CREW(b.scene, cosCrewA, '#2a1a10'); at(a.mesh, -1.7, 0, -.3); b.heroes.push(a);
    const k = CREW(b.scene, cosCrewB, '#4a2a14'); at(k.mesh, 1.75, 0, -.4); b.heroes.push(k);
    const bub = bubbleBill(b, "I'M ODYSSEUS!", .3, 4.25, .3, 1.3, 74);
    fgRel(b, c, 'amphora', 1, 2.4, .24, 1.5, 8, { reach: .3 }); motes(b, 'dust', [-3, 3, 0, 6, -2, 6]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xfff0c8, 2, 7, .22);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); bub.redraw(t); bub.mesh.scale.setScalar(ss(.3, .6, t)); o.pose({ expr: 'happy', talking: true, armL: 2.6, armR: 2.6, lookY: -1, bob: 1.2 }); a.pose({ expr: 'shock', armL: 2.0, armR: 2.0, look: 1 }); k.pose({ expr: 'worried', armL: .3, armR: 2.6, look: -1 }); };
    return b; } },
  // 16 TILT UP from the deck to Poseidon rising out of the storm
  { t0: 32.19, t1: 34.44, name: 'tilt up: poseidon', motionAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'storm', [[0, [0, 2.2, 6.6], [0, 1.8, 0]], [.5, [0, 2.2, 6.6], [0, 2.0, 0]], [2.25, [0, 2.6, 6.2], [0, 6.6, 0]]], { fov: 52, margin: 2.4 });
    const a = CREW(b.scene, cosCrewA, '#2a1a10'); at(a.mesh, -1.2, 0, .2); b.heroes.push(a);
    const o = OD(b.scene); at(o.mesh, .9, 0, 0); b.heroes.push(o);
    bolts(b, 0, 9, -6, 9);
    motes(b, 'frost', [-3, 3, 0, 8, -2, 6]);
    finish(b, 0xc8dcf0); ground(b, 0xc8dcf0, 0);
    b.update = (t) => { c(b.camera, t); b.bills.forEach(x => x.redraw && !x.isFg && x !== a && x !== o && x.redraw(t)); a.pose({ expr: 'shock', armL: .3, armR: .3, lookY: -1, look: 1 }); o.pose({ expr: 'shock', armL: 2.2, armR: .3, lookY: -1, look: -1 }); };
    return b; } },
  // 17 ARC on the storm-tossed deck: ten years at sea
  { t0: 34.44, t1: 37.27, name: 'ten years at sea', motionAmt: .25, dutch: .1, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'storm', [[0, [1.9, 2.4, 5.4], [0, 2.1, 0]], [2.83, [-1.7, 2.5, 5.5], [0, 2.1, 0]]], { margin: 2.2 });
    const o = OD(b.scene, 3.3, wetOdy); at(o.mesh, 0, 0, .3); b.heroes.push(o);
    const a = CREW(b.scene, cosCrewA, '#2a1a10'); at(a.mesh, -1.6, 0, -.4); b.heroes.push(a);
    const k = CREW(b.scene, cosCrewB, '#4a2a14'); at(k.mesh, 1.6, 0, -.5); b.heroes.push(k);
    const ten = burst(b, '10 YEARS', '#ff5a5a', 0, 4.0, -.4, .9, -.1, 760);
    motes(b, 'frost', [-3, 3, 0, 7, -2, 6]);
    finish(b, 0xc8dcf0); ground(b, 0xc8dcf0, 0);
    b.update = (t) => { c(b.camera, t); ten.redraw(t - 1.4); ten.mesh.visible = t > 1.4; const r = Math.sin(t * 2.2) * .07; o.pose({ expr: 'sad', armL: .3, armR: .3, lean: r }); a.pose({ expr: 'determined', wet: true, armL: .3, armR: .3, look: 1, lean: r }); k.pose({ expr: 'determined', wet: true, armL: .3, armR: .3, look: -1, lean: r }); };
    return b; } },
  // 18 FINALE: calm sea, crew glare at the grinning hero, arc and pull out
  { t0: 37.27, t1: E, name: 'finale: smartest trick, dumbest ending', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'ship', [[0, [1.4, 2.3, 4.7], [0, 2.1, 0]], [1.6, [.2, 2.4, 5.6], [0, 2.2, 0]], [3.03, [-.9, 3.0, 8.4], [0, 2.6, 0]]], { margin: 2.1 });
    const o = OD(b.scene); at(o.mesh, 0, 0, .3); b.heroes.push(o);
    const a = CREW(b.scene, cosCrewA, '#2a1a10'); at(a.mesh, -1.65, 0, -.2); b.heroes.push(a);
    const k = CREW(b.scene, cosCrewB, '#4a2a14'); at(k.mesh, 1.65, 0, -.3); b.heroes.push(k);
    fgRel(b, c, 'amphora', -1, 2.6, .22, 1.6, 8, { reach: .3, at: 3 }); motes(b, 'dust', [-4, 4, 0, 6, -2, 8]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xfff0c8, 3, 7, .22);
    b.update = (t) => { c(b.camera, t); animFg(b, t); o.pose({ expr: t > 1.3 ? 'worried' : 'happy', armL: .3, armR: t > 1.3 ? .4 : 2.4, look: t > 1.3 ? -1 : 0 }); a.pose({ expr: 'determined', armL: .3, armR: 1.2, look: 1 }); k.pose({ expr: 'determined', armL: 1.2, armR: .3, look: -1 }); };
    return b; } },
];

const PUNCH = [[3.67, .92], [15.44, .9], [18.9, .9], [23.77, .92], [26.55, .9], [33.47, .92], [37.27, .95], [38.64, .9]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; // frame 1 already shows the hook
buildFilm(shots, E);
const LOOKS = [[0.3, 0.5, '255,170,80', 0.22, 1], [0.8, 0.55, '255,170,80', 0.2, 1], [0.5, 0.6, '255,170,80', 0.2, 1], [0.45, 0.25, '150,180,255', 0.2, 0], [0.4, 0.75, '255,160,70', 0.22, 1], [0.3, 0.2, '255,180,90', 0.2, 1], [0.2, 0.5, '255,170,80', 0.2, 1], [0.85, 0.4, '255,170,80', 0.2, 1], [0.3, 0.6, '255,150,60', 0.22, 1], [0.5, 0.9, '255,160,70', 0.22, 1], [0.3, 0.45, '255,170,90', 0.22, 1], [0.5, 0.2, '150,180,255', 0.2, 0], [0.3, 0.45, '255,170,90', 0.2, 1], [0.75, 0.15, '255,220,160', 0.22, 0], [0.7, 0.1, '255,240,200', 0.2, 0], [0.5, 0.1, '170,210,255', 0.2, 0], [0.5, 0.1, '170,210,255', 0.16, 0], [0.75, 0.1, '255,230,180', 0.2, 0]];
FILM.post = looksPost(shots, LOOKS, (g, t) => {
  if (t > 18.85 && t < 19.75) { const f = 1 - ss(18.85, 19.75, t); g.fillStyle = `rgba(255,240,210,${f * .9})`; g.fillRect(0, 0, W, H); } // the stake hits: flash, no gore
  if ((t > 33.4 && t < 33.62) || (t > 33.8 && t < 33.95)) { g.fillStyle = 'rgba(220,235,255,.55)'; g.fillRect(0, 0, W, H); } // lightning on "Poseidon"
});
ready();
