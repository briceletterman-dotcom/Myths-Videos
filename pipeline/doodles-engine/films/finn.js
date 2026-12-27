// Finn McCool and Benandonner (Irish folk legend of the Giant's Causeway, County Antrim): Finn builds a causeway to Scotland to
// fight the giant Benandonner, sees he is far bigger and runs home. His wife Oonagh dresses him as a baby in a cradle and bakes
// griddle cakes with iron griddles inside. Benandonner breaks his teeth on them; the "baby" eats a plain one. Oonagh invites him
// to feel the baby's teeth and Finn bites his finger off. If the baby is that big, how big is the father? Benandonner flees to
// Scotland, tearing up the causeway; its broken end is the Giant's Causeway on the Antrim coast.
// V11 look via kit11.js (helpers copied unchanged from films/thor11.js). Fast pace: ~30.9 s, 98 words, ~194 wpm.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, softShadow, WARM, COOL, SUN, DAY, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['cottage', 'cottageLow', 'cottageHigh', 'cottageSide', 'cottageRev', 'bread', 'causeway', 'causewayLow', 'hill', 'coastToday', 'doorOut'].map(k => [k, `/plates/finn/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/finn.words.json')).json();
VO.env = await (await fetch('/data/finn.env.json')).json();
setWords(words, []);

const BLOND = '#f0b83a', BLONDD = '#b9821e', GINGER = '#d8561e', GINGD = '#9a3812', TEAL = '#2f8f8a', CELT = '#2f7d4a', GOLD = '#f2c14e';
const FIRE = 0xffe0c0, DAYL = 0xf2f4ff, STORM = 0xd8deea, DUSK = 0xffd6b8;

// ---------- props ----------
function cake(g, x, y, s = 1, bite = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  g.fillStyle = '#e0a24a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(0, 0, 70, 52, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#f4cf7a'; g.beginPath(); g.ellipse(-8, -8, 50, 34, 0, 0, 7); g.fill();
  g.strokeStyle = '#a8662a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, 0); g.moveTo(0, -36); g.lineTo(0, 36); g.stroke();
  if (bite) { g.fillStyle = '#5a3a20'; g.globalCompositeOperation = 'destination-out'; [[60, -20], [70, 10]].forEach(([bx, by]) => { g.beginPath(); g.arc(bx, by, 24 * bite, 0, 7); g.fill(); }); g.globalCompositeOperation = 'source-over'; }
  g.restore(); }
function hexCol(g, x, y, s = 1, tall = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; const hgt = 220 * tall;
  g.fillStyle = '#5c5f6e'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-80, 0); g.lineTo(-80, hgt); g.lineTo(-40, hgt + 24); g.lineTo(40, hgt + 24); g.lineTo(80, hgt); g.lineTo(80, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#787c8c'; g.beginPath(); g.moveTo(-40, 24); g.lineTo(-40, hgt + 24); g.lineTo(40, hgt + 24); g.lineTo(40, 24); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#9a9eae'; g.beginPath(); g.moveTo(-80, 0); g.lineTo(-40, -24); g.lineTo(40, -24); g.lineTo(80, 0); g.lineTo(40, 24); g.lineTo(-40, 24); g.closePath(); g.fill(); g.stroke();
  g.restore(); }
function bonnet(g, hx, hy, t) { g.lineJoin = 'round';
  g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(hx - 150, hy + 40); g.bezierCurveTo(hx - 190, hy - 250, hx + 190, hy - 250, hx + 150, hy + 40); g.quadraticCurveTo(hx + 120, hy - 120, hx, hy - 128); g.quadraticCurveTo(hx - 120, hy - 120, hx - 150, hy + 40); g.closePath(); g.fill(); g.stroke();
  // frill
  g.fillStyle = '#fff'; for (let i = 0; i <= 12; i++) { const a = Math.PI * (1.05 + i * .075); const x = hx + Math.cos(a) * 168, y = hy - 30 + Math.sin(a) * 185; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); }
  g.strokeStyle = '#bcd6f0'; g.lineWidth = 5; [0, 1, 2].forEach(k => { g.beginPath(); g.moveTo(hx - 120 + k * 10, hy - 20 - k * 40); g.quadraticCurveTo(hx, hy - 160 - k * 20, hx + 120 - k * 10, hy - 20 - k * 40); g.stroke(); });
  // ribbon tied under the chin
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(hx - 145, hy + 30); g.quadraticCurveTo(hx - 100, hy + 170, hx, hy + 176); g.quadraticCurveTo(hx + 100, hy + 170, hx + 145, hy + 30); g.stroke();
  g.strokeStyle = '#7fb8f0'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#7fb8f0'; g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 34, hy + 176, 34, 18, s * .4, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(hx + s * 6, hy + 180); g.lineTo(hx + s * 30, hy + 240 + Math.sin(t * 5 + s) * 6); g.lineTo(hx + s * 50, hy + 232); g.closePath(); g.fill(); g.stroke(); });
  g.beginPath(); g.arc(hx, hy + 176, 14, 0, 7); g.fill(); g.stroke(); }
function dummy(g, hx, hy, t) { const my = hy + 98, sq = 1 + .06 * Math.sin(t * 12); g.save(); g.translate(hx + 6, my); g.scale(sq, sq);
  g.fillStyle = '#ff8fb0'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 56, 30, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(0, 4, 20, 0, 7); g.fill(); g.stroke(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 30, 18, .2, Math.PI - .2); g.stroke(); g.restore(); }
function chompMouth(g, hx, hy, open) { const mx = hx + 6, my = hy + 100, w = 62, h = 14 + open * 62;
  g.fillStyle = '#6b1d24'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(mx, my, w, h, 0, 0, 7); g.fill();
  g.save(); g.clip(); g.fillStyle = '#fff'; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(mx + k * 17 - 8, my - h); g.lineTo(mx + k * 17 + 8, my - h); g.lineTo(mx + k * 17, my - h + 22); g.closePath(); g.fill(); g.beginPath(); g.moveTo(mx + k * 17 - 8, my + h); g.lineTo(mx + k * 17 + 8, my + h); g.lineTo(mx + k * 17, my + h - 22); g.closePath(); g.fill(); }
  g.fillStyle = '#e46a6a'; g.beginPath(); g.ellipse(mx, my + h * .6, w * .5, h * .3, 0, 0, 7); g.fill(); g.restore(); g.beginPath(); g.ellipse(mx, my, w, h, 0, 0, 7); g.stroke(); }
function crumbs(g, hx, hy, t) { g.fillStyle = '#e0a24a'; g.strokeStyle = INK; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const u = (t * 2.2 + i / 7) % 1; const x = hx + 6 + Math.sin(i * 2.3) * (40 + u * 80), y = hy + 120 + u * 140; g.globalAlpha = 1 - u; g.beginPath(); g.arc(x, y, 7 + (i % 3) * 3, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }
function sweat(g, x, y, t) { [0, 1].forEach(k => { const u = (t * 1.4 + k * .5) % 1; g.globalAlpha = 1 - u * .6; g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const yy = y + u * 60 + k * 30, xx = x + k * 26; g.beginPath(); g.moveTo(xx, yy - 26); g.quadraticCurveTo(xx + 18, yy, xx, yy + 10); g.quadraticCurveTo(xx - 18, yy, xx, yy - 26); g.fill(); g.stroke(); }); g.globalAlpha = 1; }

// ---------- costumes ----------
const FINN_TUNIC = (g, cx, cy) => { g.fillStyle = CELT; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = shade(CELT, .8); for (let i = 0; i < 5; i++) g.fillRect(cx - 130 + i * 60, cy - 160, 8, 330);
  g.fillStyle = '#6a4420'; g.fillRect(cx - 140, cy + 56, 280, 32); g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy + 72, 26, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#a8761e'; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 3; k++) { const a = k * 2.09; g.moveTo(cx, cy + 72); g.quadraticCurveTo(cx + Math.cos(a) * 30, cy + 72 + Math.sin(a) * 30, cx + Math.cos(a + 1) * 18, cy + 72 + Math.sin(a + 1) * 18); } g.stroke(); };
const cosFinn = { body: CELT, sleeve: CELT, sleeveFrac: .55, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#6a4420', pant: '#7a5a3a', pantFrac: .6,
  back(g, cx, t) { const w = Math.sin(t * 3) * 10; g.fillStyle = '#8a3a1e'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 105, 590); g.lineTo(cx + 105, 590); g.lineTo(cx + 160 + w, 930); g.quadraticCurveTo(cx, 960, cx - 160 + w, 930); g.closePath(); g.fill(); g.stroke(); },
  torso: FINN_TUNIC,
  overTorso(g, cx, cy, t, st) { if (st.baby) { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 95, cy - 150); g.quadraticCurveTo(cx, cy - 110, cx + 95, cy - 150); g.quadraticCurveTo(cx + 110, cy - 10, cx, cy + 10); g.quadraticCurveTo(cx - 110, cy - 10, cx - 95, cy - 150); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ffd23f'; g.beginPath(); g.ellipse(cx, cy - 60, 30, 22, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(cx + 22, cy - 86, 16, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ff8a1e'; g.beginPath(); g.moveTo(cx + 36, cy - 88); g.lineTo(cx + 54, cy - 82); g.lineTo(cx + 36, cy - 78); g.closePath(); g.fill(); g.stroke(); } },
  head(g, hx, hy, t, st) {
    // golden sideburns and a chin beard that leaves the mouth free
    g.fillStyle = BLOND; g.strokeStyle = INK; g.lineWidth = 7; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(hx - 112, hy + 50); g.quadraticCurveTo(hx - 118, hy + 140, hx - 64, hy + 185); const n = 6; for (let i = 0; i <= n; i++) { const x = hx - 64 + i * 128 / n; g.lineTo(x, hy + (i % 2 ? 250 : 225) + Math.sin(t * 2 + i) * 3); }
    g.quadraticCurveTo(hx + 118, hy + 140, hx + 112, hy + 50); g.quadraticCurveTo(hx + 96, hy + 120, hx + 60, hy + 140); g.quadraticCurveTo(hx, hy + 160, hx - 60, hy + 140); g.quadraticCurveTo(hx - 96, hy + 120, hx - 112, hy + 50); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = BLONDD; g.lineWidth = 4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(hx + i * 26, hy + 175); g.lineTo(hx + i * 28, hy + 215); g.stroke(); }
    g.fillStyle = BLOND; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + 6, hy + 70); g.quadraticCurveTo(hx + s * 46, hy + 58, hx + s * 74, hy + 86); g.quadraticCurveTo(hx + s * 40, hy + 80, hx + 6, hy + 80); g.closePath(); g.fill(); g.stroke(); });
    if (st.bite != null) chompMouth(g, hx, hy, st.bite);
    if (st.munch) { g.fillStyle = 'rgba(255,140,140,.5)'; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 80, hy + 70, 36, 0, 7); g.fill(); }); crumbs(g, hx, hy, t); }
    if (st.baby) bonnet(g, hx, hy, t);
    if (st.dummy) dummy(g, hx, hy, t);
    if (st.sweat) sweat(g, hx + 120, hy - 60, t);
  },
  prop(g, x, y, a, t, st) { if (st.cake) cake(g, x, y - 10, .8, st.cakeBite || 0); if (st.bonnetHand) { g.save(); g.translate(x, y); bonnet(g, 0, 90, t); g.restore(); } },
  propL(g, x, y, a, t, st, layer) { if (layer === 'front' && st.wave) { } },
};
const cosOona = { body: TEAL, sleeve: TEAL, sleeveFrac: .85, cuff: '#fff', leg: SKIN, arm: SKIN, shoe: '#6a4420',
  torso(g, cx, cy) { g.fillStyle = TEAL; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(cx - 70, cy - 150); g.lineTo(cx + 70, cy - 150); g.lineTo(cx + 85, cy + 170); g.lineTo(cx - 85, cy + 170); g.closePath(); g.fill(); g.fillStyle = '#e8486a'; [[-30, -40], [30, 10], [-20, 70]].forEach(([x, y]) => { g.beginPath(); g.arc(cx + x, cy + y, 12, 0, 7); g.fill(); }); },
  overTorso(g, cx, cy) { g.fillStyle = TEAL; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 95, cy + 70); g.lineTo(cx + 95, cy + 70); g.lineTo(cx + 175, cy + 285); g.quadraticCurveTo(cx, cy + 310, cx - 175, cy + 285); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(cx - 70, cy + 70); g.lineTo(cx + 70, cy + 70); g.lineTo(cx + 85, cy + 260); g.lineTo(cx - 85, cy + 260); g.closePath(); g.fill(); g.stroke(); },
  behindHead(g, hx, hy, t) { g.fillStyle = GINGER; g.strokeStyle = INK; g.lineWidth = 7; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 100, hy - 60); for (let k = 0; k < 7; k++) { const y = hy + k * 55, w = 34 - k * 2; g.quadraticCurveTo(hx + s * (150 + (k % 2 ? 22 : -10)), y + 28, hx + s * 140, y + 55); } g.lineTo(hx + s * 112, hy + 380); g.quadraticCurveTo(hx + s * 100, hy + 100, hx + s * 96, hy - 20); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#7fd36a'; g.beginPath(); g.arc(hx + s * 128, hy + 395, 18, 0, 7); g.fill(); g.stroke(); g.fillStyle = GINGER; }); },
  head(g, hx, hy) { g.fillStyle = GINGER; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 130, hy - 50); g.bezierCurveTo(hx - 150, hy - 220, hx + 150, hy - 220, hx + 130, hy - 50); g.quadraticCurveTo(hx + 60, hy - 140, hx - 10, hy - 110); g.quadraticCurveTo(hx - 80, hy - 140, hx - 130, hy - 50); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,120,120,.35)'; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 78, hy + 62, 26, 0, 7); g.fill(); }); },
  prop(g, x, y, a, t, st) { if (st.plate) { g.save(); g.translate(x, y - 20); g.fillStyle = '#e8eef4'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 120, 30, 0, 0, 7); g.fill(); g.stroke(); cake(g, -40, -26, .7); cake(g, 40, -26, .7); cake(g, 0, -56, .7); g.restore(); } if (st.bonnetHand) { g.save(); g.translate(x, y - 30); g.scale(.6, .6); bonnet(g, 0, 0, t); g.restore(); } },
};
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const FINN = (s, h = 3.3) => mk(s, cosFinn, BLOND, h);
const OONA = (s, h = 3.1) => mk(s, cosOona, GINGER, h);

// ---------- Benandonner (the Scottish giant): built on thor11's giantArt ----------
const GS = '#f0b48a', GSD = '#d08a62', TART = '#b3262a';
function tartan(g, x, y, w, h) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = TART; g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(30,70,40,.55)'; for (let k = x; k < x + w; k += 70) g.fillRect(k, y, 30, h); for (let k = y; k < y + h; k += 70) g.fillRect(x, k, w, 30);
  g.strokeStyle = 'rgba(255,220,120,.6)'; g.lineWidth = 4; for (let k = x + 50; k < x + w; k += 70) { g.beginPath(); g.moveTo(k, y); g.lineTo(k, y + h); g.stroke(); } g.restore(); }
function scotArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.scale(o.s || .9, o.s || .9); g.lineJoin = 'round'; g.lineCap = 'round';
  const run = o.run || 0, ph = t * 11, br = Math.sin(t * 2) * 5 + (run ? -Math.abs(Math.sin(ph)) * 18 : 0);
  // legs: bare knees, socks, boots
  [-1, 1].forEach((s, i) => { const sw = run ? Math.sin(ph + i * Math.PI) * 50 : 0, lift = run ? Math.max(0, Math.sin(ph + i * Math.PI)) * 40 : 0;
    g.fillStyle = GS; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(s * 70 - 45 + sw, -300 - lift, 90, 200, 30); g.fill(); g.stroke();
    g.fillStyle = '#e8e2d0'; g.beginPath(); g.roundRect(s * 70 - 48 + sw, -150 - lift, 96, 110, 20); g.fill(); g.stroke(); g.strokeStyle = TART; g.lineWidth = 8; g.beginPath(); g.moveTo(s * 70 - 44 + sw, -130 - lift); g.lineTo(s * 70 + 44 + sw, -130 - lift); g.stroke();
    g.fillStyle = '#3a2414'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(s * 80 + sw, -28 - lift, 82, 32, 0, 0, 7); g.fill(); g.stroke(); });
  // shirt
  g.fillStyle = '#f2ead8'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(-200, -700 + br); g.quadraticCurveTo(-250, -470, -200, -330); g.lineTo(200, -330); g.quadraticCurveTo(250, -470, 200, -700 + br); g.quadraticCurveTo(0, -760 + br, -200, -700 + br); g.closePath(); g.fill(); g.stroke();
  // tartan sash
  g.save(); g.beginPath(); g.moveTo(-200, -700 + br); g.lineTo(-90, -720 + br); g.lineTo(210, -380); g.lineTo(200, -330); g.lineTo(120, -330); g.closePath(); g.clip(); tartan(g, -260, -780, 520, 480); g.restore();
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-200, -700 + br); g.lineTo(-90, -720 + br); g.lineTo(210, -380); g.moveTo(-200, -690 + br); g.lineTo(120, -330); g.stroke();
  // kilt
  g.save(); g.beginPath(); g.moveTo(-215, -350); g.lineTo(215, -350); g.lineTo(240, -200); g.lineTo(-240, -200); g.closePath(); g.clip(); tartan(g, -260, -360, 520, 170); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 4; for (let k = -220; k < 240; k += 36) { g.beginPath(); g.moveTo(k, -350); g.lineTo(k * 1.1, -200); g.stroke(); } g.restore();
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(-215, -350); g.lineTo(215, -350); g.lineTo(240, -200); g.lineTo(-240, -200); g.closePath(); g.stroke();
  g.fillStyle = '#3a2414'; g.fillRect(-220, -370, 440, 34); g.strokeRect(-220, -370, 440, 34); g.fillStyle = '#e8e2d0'; g.beginPath(); g.roundRect(-36, -320, 72, 90, 14); g.fill(); g.stroke(); // sporran
  // arms
  const hands = [];
  [[-1, o.armL ?? .35], [1, o.armR ?? .35]].forEach(([s, a]) => { const sx = s * 175, sy = -650 + br, ex = sx + s * Math.sin(a) * 270, ey = sy + Math.cos(a) * 270;
    g.strokeStyle = INK; g.lineWidth = 92; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = GS; g.lineWidth = 76; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 96; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + (ex - sx) * .35, sy + (ey - sy) * .35); g.stroke(); g.strokeStyle = '#f2ead8'; g.lineWidth = 80; g.stroke();
    g.fillStyle = GS; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(ex, ey + 10, 46, 0, 7); g.fill(); g.stroke(); hands.push([ex, ey + 10, s]); });
  if (o.stub) { const [x, y] = hands[1]; g.fillStyle = GS; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(x - 14, y - 96, 28, 56, 12); g.fill(); g.stroke(); g.fillStyle = '#ff5a6a'; g.beginPath(); g.ellipse(x, y - 96, 13, 7, 0, 0, 7); g.fill(); g.stroke();
    for (let i = 0; i < 4; i++) { const a = t * 6 + i * Math.PI / 2, sx = x + Math.cos(a) * 80, sy = y - 110 + Math.sin(a) * 24; g.save(); g.translate(sx, sy); g.rotate(t * 5); g.fillStyle = '#ffe75a'; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 10 : 24, b = k / 10 * Math.PI * 2; g.lineTo(Math.cos(b) * r, Math.sin(b) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); } }
  if (o.cake) { const [x, y] = hands[1]; cake(g, x - 10, y - 40, 1.1, o.cakeBite || 0); }
  // head
  const hx = o.headDx || 0, hy = -900 + br;
  g.fillStyle = GINGER; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); for (let k = 0; k <= 14; k++) { const a = Math.PI * (.95 + k / 14 * 1.1); const r = 200 + (k % 2 ? 40 : 0); g.lineTo(hx + Math.cos(a) * r, hy - 20 + Math.sin(a) * r * .95); } g.closePath(); g.fill(); g.stroke();
  g.fillStyle = GS; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(hx, hy, 150, 175, 0, 0, 7); g.fill(); g.stroke();
  [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 150, hy + 10, 30, 46, 0, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = 'rgba(150,80,50,.16)'; g.beginPath(); g.ellipse(hx + 70, hy + 20, 70, 150, 0, 0, 7); g.fill();
  // wild fringe + tam hat
  g.fillStyle = GINGER; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 160, hy - 40); for (let k = 0; k <= 10; k++) g.lineTo(hx - 160 + k * 32, hy - 130 - (k % 2) * 46); g.lineTo(hx + 160, hy - 40); g.quadraticCurveTo(hx, hy - 100, hx - 160, hy - 40); g.fill(); g.stroke();
  g.fillStyle = '#2a4a8a'; g.beginPath(); g.ellipse(hx + 10, hy - 170, 170, 46, -.08, 0, 7); g.fill(); g.stroke(); g.save(); g.beginPath(); g.rect(hx - 170, hy - 150, 340, 30); g.clip(); tartan(g, hx - 170, hy - 150, 340, 30); g.restore(); g.strokeRect(hx - 160, hy - 150, 320, 28); g.fillStyle = TART; g.beginPath(); g.arc(hx + 20, hy - 222, 26, 0, 7); g.fill(); g.stroke();
  // eyes
  const ex = o.expr || 'angry';
  [-1, 1].forEach(s => { const x = hx + s * 55, y = hy - 10;
    if (ex === 'pain') { g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(x - s * 30, y - 20); g.lineTo(x + s * 14, y); g.lineTo(x - s * 30, y + 20); g.stroke(); return; }
    const r = ex === 'shock' ? 36 : 27; g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, r, r * 1.1, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(x + (o.look || 0) * 10, y + 4 + (o.lookY || 0) * 8, ex === 'shock' ? 8 : 12, 0, 7); g.fill();
    g.lineWidth = 12; g.beginPath(); if (ex === 'shock' || ex === 'worried') { g.moveTo(x - 30, y - r - 22 + (ex === 'worried' ? s * 10 : 0)); g.quadraticCurveTo(x, y - r - 40, x + 30, y - r - 22 - (ex === 'worried' ? s * 10 : 0)); } else { g.moveTo(x - s * 38, y - r - 2); g.lineTo(x + s * 30, y - r - 26); } g.stroke(); });
  g.fillStyle = GSD; g.beginPath(); g.ellipse(hx, hy + 40, 32, 24, 0, 0, 7); g.fill();
  // big ginger beard
  g.fillStyle = GINGER; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 150, hy + 20); g.quadraticCurveTo(hx - 175, hy + 260, hx, hy + 340); g.quadraticCurveTo(hx + 175, hy + 260, hx + 150, hy + 20); g.quadraticCurveTo(hx + 120, hy + 100, hx + 80, hy + 150); g.quadraticCurveTo(hx, hy + 185, hx - 80, hy + 150); g.quadraticCurveTo(hx - 120, hy + 100, hx - 150, hy + 20); g.fill(); g.stroke();
  g.strokeStyle = GINGD; g.lineWidth = 5; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(hx + i * 30, hy + 200); g.lineTo(hx + i * 34, hy + 280); g.stroke(); }
  // mouth
  let talk = 0; if (o.talk) { const f = Math.floor((o.gt || 0) * 30 / 2) * 2; talk = VO.env[f] || 0; }
  const mx = hx, my = hy + 112;
  if (ex === 'shock' || ex === 'worried' && !talk) { g.fillStyle = '#3a1418'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(mx, my, ex === 'shock' ? 36 : 26, ex === 'shock' ? 46 : 20, 0, 0, 7); g.fill(); g.stroke(); }
  else { const oh = o.chomp != null ? o.chomp : (ex === 'pain' ? .55 : talk > .12 ? .3 + talk * .7 : .35); const mw = 78, mh = 12 + oh * 46;
    g.fillStyle = '#3a1418'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(mx, my, mw, mh, 0, 0, 7); g.fill();
    g.save(); g.clip(); g.fillStyle = '#fff'; for (let k = -3; k <= 3; k++) { if (o.gap && (k === 0 || k === 1)) continue; g.fillRect(mx + k * 21 - 9, my - mh, 18, 22); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(mx + k * 21 - 9, my - mh, 18, 22); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(mx, my, mw, mh, 0, 0, 7); g.stroke();
    g.fillStyle = GINGER; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + 4, my - mh - 6); g.quadraticCurveTo(hx + s * 60, my - mh - 30, hx + s * 104, my - mh + 6); g.quadraticCurveTo(hx + s * 50, my - mh - 4, hx + 4, my - mh + 4); g.closePath(); g.fill(); g.stroke(); }); }
  if (o.sweat) sweat(g, hx + 165, hy - 80, t);
  g.restore();
}
function scot(b, worldH, opts, x, z) { const bb = new Bill(b.scene, 900, 1300, worldH, (g, w, h, t) => scotArt(g, w, h, t, opts()), { fog: true }); at(bb.mesh, x, 0, z); bb.isGiant = true; bb.wH = worldH; b.bills.push(bb); return bb; }

// ---------- other bills ----------
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
function cradleArt(g, w, h, t, st = {}) { g.lineJoin = 'round'; g.lineCap = 'round';
  // big boots hanging over the end
  if (st.boots !== false) [0, 1].forEach(k => { const x = w - 150 + k * 52, y = 230 + k * 18; g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(x - 20, y - 70, 42, 120, 16); g.fill(); g.stroke(); g.fillStyle = '#6a4420'; g.beginPath(); g.ellipse(x + 26, y + 60, 54, 28, -.4 + Math.sin(t * 6 + k) * .15, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = '#9a6234'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(60, 200); g.lineTo(w - 120, 200); g.lineTo(w - 90, 470); g.lineTo(90, 470); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#6a3e1e'; g.lineWidth = 6; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(70 + k * 4, 200 + k * 67); g.lineTo(w - 112 + k * 6, 200 + k * 67); g.stroke(); }
  g.fillStyle = '#c8863e'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(30, 60, 70, 420, 24); g.fill(); g.stroke(); g.beginPath(); g.arc(65, 50, 30, 0, 7); g.fill(); g.stroke();
  // quilt draped over the rim
  g.fillStyle = '#3f9a48'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(90, 190); g.lineTo(w - 130, 190); g.lineTo(w - 145, 290); for (let k = 0; k <= 8; k++) g.lineTo(w - 145 - k * (w - 260) / 8, 290 + (k % 2 ? 22 : 0)); g.closePath(); g.fill(); g.stroke();
  const cols = ['#f2c14e', '#e8486a', '#7fb8f0']; for (let i = 0; i < 7; i++) { g.fillStyle = cols[i % 3]; g.fillRect(120 + i * ((w - 290) / 7), 205 + (i % 2) * 34, 44, 34); }
  // rockers
  g.fillStyle = '#6a3e1e'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(20, 470); g.quadraticCurveTo(w / 2, 590, w - 20, 470); g.lineTo(w - 30, 500); g.quadraticCurveTo(w / 2, 620, 30, 500); g.closePath(); g.fill(); g.stroke(); }
function cradle(b, x, z, rock = 1) { const c = new Bill(b.scene, 900, 560, 1.75, cradleArt, { order: 3 }); at(c.mesh, x, 0, z); b.bills.push(c); const sh = softShadow(b.scene, 1.1, .75); sh.position.set(x, .02, z); c.rockAmt = rock; return c; }
// Finn tucked into the cradle: hero sunk behind the cradle front, no own shadow
function babyFinn(b, x, z) { const f = FINN(b.scene); at(f.mesh, x, -.32, z); b.heroes.push(f); return f; }
function noShadow(h) { h.shadow.visible = false; h.shadow.material.opacity = 0; }
function tooth(b) { const tb = new Bill(b.scene, 120, 140, .32, (g) => { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(20, 20); g.lineTo(100, 20); g.lineTo(92, 90); g.lineTo(76, 128); g.lineTo(60, 96); g.lineTo(44, 128); g.lineTo(28, 90); g.closePath(); g.fill(); g.stroke(); }, { center: true, order: 7 }); b.bills.push(tb); return tb; }
function colBill(b, h = 1.2) { const cb = new Bill(b.scene, 260, 340, h, (g, w, hh) => hexCol(g, w / 2, 40, 1, 1.1), { center: true, order: 5 }); b.bills.push(cb); return cb; }
function finger(b) { const fb = new Bill(b.scene, 700, 260, 1.5, (g, w, h) => { g.lineJoin = 'round'; g.fillStyle = GS; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.roundRect(0, 70, 640, 120, 60); g.fill(); g.stroke(); g.fillStyle = '#ffe6d6'; g.beginPath(); g.roundRect(540, 90, 80, 80, 26); g.fill(); g.stroke(); g.strokeStyle = GSD; g.lineWidth = 6; [300, 420].forEach(x => { g.beginPath(); g.moveTo(x, 90); g.quadraticCurveTo(x + 14, 130, x, 170); g.stroke(); }); g.fillStyle = 'rgba(200,120,80,.5)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(60 + i * 30, 76 + (i % 2) * 6, 5, 0, 7); g.fill(); } }, { center: true, order: 6 }); b.bills.push(fb); return fb; }
function thoughtArt(g, w, h, t) { const k = ss(0, .25, t); g.save(); g.translate(w / 2, h / 2); g.scale(.6 + .4 * k, .6 + .4 * k); g.translate(-w / 2, -h / 2); g.lineJoin = 'round';
  g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, x = w / 2 + Math.cos(a) * 300, y = 360 + Math.sin(a) * 300; g.moveTo(x + 90, y); g.arc(x, y, 90, 0, 7); } g.fill(); g.beginPath(); g.arc(w / 2, 360, 330, 0, 7); g.fill();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, x = w / 2 + Math.cos(a) * 300, y = 360 + Math.sin(a) * 300; g.beginPath(); g.arc(x, y, 90, a + Math.PI * .55, a - Math.PI * .55 + Math.PI * 2); g.stroke(); }
  [[w / 2 + 120, 800, 44], [w / 2 + 180, 900, 26]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); });
  // inside: an enormous bearded "dad" towering over a tiny cottage
  g.save(); g.beginPath(); g.arc(w / 2, 360, 320, 0, 7); g.clip(); g.fillStyle = '#bfe3ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#6fb83a'; g.fillRect(0, 520, w, 300);
  g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.rect(w / 2 + 160, 470, 70, 56); g.fill(); g.stroke(); g.fillStyle = '#d8a84a'; g.beginPath(); g.moveTo(w / 2 + 150, 474); g.lineTo(w / 2 + 195, 436); g.lineTo(w / 2 + 240, 474); g.closePath(); g.fill(); g.stroke();
  const hx = w / 2 - 40, hy = 300 + Math.sin(t * 3) * 6; g.fillStyle = CELT; g.lineWidth = 8; g.beginPath(); g.roundRect(hx - 170, hy + 160, 340, 400, 120); g.fill(); g.stroke();
  g.fillStyle = SKIN; g.beginPath(); g.ellipse(hx, hy, 140, 165, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = BLOND; g.beginPath(); g.moveTo(hx - 140, hy + 20); g.quadraticCurveTo(hx - 150, hy + 230, hx, hy + 260); g.quadraticCurveTo(hx + 150, hy + 230, hx + 140, hy + 20); g.quadraticCurveTo(hx, hy + 160, hx - 140, hy + 20); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(hx - 140, hy - 30); g.quadraticCurveTo(hx, hy - 230, hx + 140, hy - 30); g.quadraticCurveTo(hx, hy - 110, hx - 140, hy - 30); g.fill(); g.stroke();
  [-1, 1].forEach(s => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(hx + s * 50, hy - 10, 28, 32, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(hx + s * 50 + 6, hy - 4, 11, 0, 7); g.fill(); g.lineWidth = 10; g.beginPath(); g.moveTo(hx + s * 80, hy - 56); g.lineTo(hx + s * 22, hy - 40); g.stroke(); g.lineWidth = 8; });
  g.fillStyle = '#6b1d24'; g.beginPath(); g.ellipse(hx, hy + 92, 50, 26, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; for (let k = -2; k <= 2; k++) g.fillRect(hx + k * 18 - 7, hy + 68, 14, 14);
  g.restore(); g.beginPath(); g.arc(w / 2, 360, 320, 0, 7); g.lineWidth = 8; g.strokeStyle = INK; g.globalAlpha = 0; g.stroke(); g.globalAlpha = 1;
  g.restore(); }
function ironCakeArt(g, w, h, t) { const cx = w / 2, cy = h * .62; const drop = ss(0, 1.05, t), shut = ss(1.12, 1.35, t); g.lineJoin = 'round';
  // bottom half
  g.fillStyle = '#b8742e'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(cx, cy + 50, 250, 120, 0, 0, Math.PI); g.lineTo(cx - 250, cy); g.ellipse(cx, cy, 250, 120, 0, Math.PI, 0, true); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e0a24a'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(cx, cy, 250, 120, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff1c8'; g.beginPath(); g.ellipse(cx, cy - 10, 200, 84, 0, 0, 7); g.fill();
  // the iron griddle disc dropping in
  if (shut < .95) { const iy = lerp(cy - 400, cy - 16, drop) + (drop < 1 ? Math.sin(t * 9) * 8 : 0); g.fillStyle = '#3a3c44'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(cx, iy, 160, 56, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#6a6e7a'; g.beginPath(); g.ellipse(cx - 30, iy - 14, 90, 22, 0, 0, 7); g.fill(); g.fillStyle = '#3a3c44'; g.beginPath(); g.roundRect(cx + 140, iy - 18, 120, 30, 12); g.fill(); g.stroke(); }
  // top half flops shut
  g.save(); g.translate(cx - 250, cy - 6); g.scale(1, lerp(-1.6, 1, shut)); g.fillStyle = '#e8b058'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(250, 0, 252, 112, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); g.restore();
  if (shut > .9) { g.strokeStyle = '#a8662a'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 120, cy - 60); g.lineTo(cx + 120, cy - 60); g.moveTo(cx, cy - 110); g.lineTo(cx, cy - 10); g.stroke(); g.fillStyle = '#3a3c44'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(cx + 220, cy - 30, 70, 26, 10); g.fill(); g.stroke(); }
  // "wink" sparkle
  if (shut > .95) { const s = ss(1.4, 1.6, t) * (1 - ss(1.75, 1.9, t)); g.save(); g.translate(cx + 160, cy - 120); g.scale(s, s); g.fillStyle = '#fff6b0'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 14 : 50, b = k / 8 * Math.PI * 2; g.lineTo(Math.cos(b) * r, Math.sin(b) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); } }

// ---------- shots (19 shots in 30.85 s) ----------
const E = 30.85;
const shots = [
  // 1 HOOK: a bearded giant crammed into a rocking cradle in a bonnet, pacifier going, eyes darting at the door; dolly in
  { t0: 0, t1: 2.25, name: 'hook: giant in a crib', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cottage', [[0, [.15, 1.95, 5.2], [0, 1.5, 0]], [2.25, [.05, 1.75, 4.0], [0, 1.55, 0]]], { margin: 2.1 });
    const f = babyFinn(b, 0, .1); const cr = cradle(b, .1, .45);
    const o = OONA(b.scene); at(o.mesh, -.72, 0, -1.0); b.heroes.push(o);
    fgRel(b, c, 'candles', 1, 2.3, .22, 1.2, 7, { anim: true, reach: .3, at: 2.25 }); motes(b, 'dust', [-3, 3, 0, 5, -2, 3]); motes(b, 'embers', [-3, 0, 0, 4, -2, 1]);
    finish(b, FIRE); ground(b, FIRE, .05); noShadow(f); shafts(b, c, 0xffe8c0, 2, 7, .14);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); const rk = Math.sin(t * 4.2); cr.mesh.rotation.z = rk * .05; cr.redraw(t);
      f.pose({ blinkOff: 1.0, expr: 'worried', baby: true, dummy: true, armL: 2.5, armR: 2.5, armLen: 100, look: Math.sin(t * 5) > 0 ? 1 : -1, lean: rk * .05, bob: .3 });
      o.pose({ expr: 'worried', armL: .3, armR: 1.4, armLen: 130, look: 1, lean: rk * .02 }); };
    return b; } },
  // 2 SIDE TRUCK: Finn (normal clothes) slams a stone column into the causeway: THUD
  { t0: 2.25, t1: 3.6, name: 'builds the causeway', motionAmt: .25, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'causeway', [[0, [-1.1, 2.0, 6.2], [-.3, 1.8, 0]], [1.35, [.5, 2.0, 5.7], [0, 1.85, 0]]], { margin: 2.3 });
    const f = FINN(b.scene); at(f.mesh, -.2, 0, .3); b.heroes.push(f);
    const col = colBill(b, 1.25); const th = burst(b, 'THUD!', '#ffd23f', 1.15, 1.2, .8, .48, .12, 520);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 3]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const sl = ss(.75, 1.0, t); showAt(th, t, 1.0, 1.35);
      const lift = Math.sin(clamp(t / .75) * Math.PI / 2) * .5; at(col.mesh, lerp(-.2, 1.0, sl), lerp(1.35 + lift, .62, sl), lerp(.75, .9, sl)); col.mesh.rotation.z = lerp(.1, 0, sl);
      f.pose({ expr: t < 1 ? 'determined' : 'happy', squeeze: 0, armL: lerp(.9, 1.2, sl), armR: lerp(.9, 1.9, sl), armLen: 120, look: 1, lean: lerp(-.06, .1, sl) }); };
    return b; } },
  // 3 PULL-OUT REVEAL: Finn shakes his fist at Scotland; the camera rises to show the long road of stones across the sea
  { t0: 3.6, t1: 5.4, name: 'fight scotland', motionAmt: .2, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'causeway', [[0, [.2, 2.05, 4.4], [0, 2.0, 0]], [.55, [.15, 2.05, 4.3], [0, 2.0, 0]], [1.8, [-.3, 3.6, 8.4], [0, 2.6, -3]]], { margin: 2.6 });
    const f = FINN(b.scene); at(f.mesh, 0, 0, .3); b.heroes.push(f);
    const far = scot(b, 2.2, () => ({ expr: 'angry', armL: 2.6, armR: 2.6 }), 1.1, -9); far.mesh.material && (far.isGiant = false);
    const oi = burst(b, 'OI!', '#ffd23f', .62, 3.0, .5, .5, .12, 400);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 3]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(oi, t, .15); far.redraw(t); const sh = Math.sin(t * 18) * .25;
      f.pose({ expr: 'determined', talking: t < 1.2, armR: 2.7 + sh, armL: 2.7 - sh, armLen: 140, look: 0, lookY: 0, lean: Math.sin(t * 9) * .04, bob: .6 }); };
    return b; } },
  // 4 TILT UP: on the Scottish side, a giant's boots... up the kilt... to the grinning ginger face
  { t0: 5.4, t1: 6.5, name: 'then he saw him', motionAmt: .2, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'causewayLow', [[0, [0, 1.0, 7.2], [0, 1.0, -1.5]], [1.1, [.15, 1.6, 7.0], [0, 5.2, -1.5]]], { fov: 54, margin: 2.0 });
    const g = scot(b, 7.4, () => ({ expr: 'angry', armL: .45, armR: .45, look: 0 }), 0, -1.5);
    motes(b, 'frost', [-4, 4, 0, 8, -3, 3]);
    finish(b, STORM); ground(b, STORM, 0); shafts(b, c, 0xdfe8ff, 2, 8, .2);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); g.redraw(t); };
    return b; } },
  // 5 TWO-SHOT: tiny Finn beside the huge Scot, looking up, shocked: x2
  { t0: 6.5, t1: 7.75, name: 'twice his size', motionAmt: .2, dutch: .1, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'causeway', [[0, [.4, 2.6, 7.6], [.3, 2.9, -.5]], [1.25, [.2, 2.6, 8.8], [.3, 3.1, -.5]]], { fov: 52, margin: 2.2 });
    const g = scot(b, 7.0, () => ({ expr: 'angry', armL: .5, armR: .5, look: -1, lookY: 1 }), 1.25, -1.0);
    const f = FINN(b.scene); at(f.mesh, -.9, 0, .4); b.heroes.push(f);
    const x2 = burst(b, 'x2!', '#ff5a5a', -.9, 3.7, .6, 1.0, -.12, 360);
    motes(b, 'dust', [-4, 4, 0, 6, -3, 3]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); g.redraw(t); showAt(x2, t, .55);
      f.pose({ expr: 'shock', armL: .3, armR: .3, look: 1, lookY: -1, lean: -.05 * ss(0, .4, t), bob: 0 }); };
    return b; } },
  // 6 TRACKING: Finn sprints home down the hill toward the camera, screaming
  { t0: 7.75, t1: 9.3, name: 'ran home screaming', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'hill', [[0, [0, 1.7, 5.4], [0, 1.6, -1.5]], [1.55, [.2, 1.8, 6.8], [0, 1.7, -.3]]], { fov: 52, margin: 2.3 });
    const f = FINN(b.scene); b.heroes.push(f);
    const aa = burst(b, 'AAAAH!', '#ffffff', 0, 3.2, 0, .55, -.08, 600);
    motes(b, 'dust', [-3, 3, 0, 3, -3, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const z = lerp(-3.2, 1.6, t / 1.55); at(f.mesh, Math.sin(t * 5) * .25, 0, z); at(aa.mesh, f.mesh.position.x + .3, 3.25, z + .1); showAt(aa, t, .15);
      f.pose({ expr: 'shock', walk: 1, armL: 2.7 + Math.sin(t * 20) * .25, armR: 2.7 - Math.sin(t * 20) * .25, armLen: 140, look: 0, lean: Math.sin(t * 9) * .05 }); };
    return b; } },
  // 7 DOLLY IN: Oonagh jams a bonnet on him; he deflates
  { t0: 9.3, t1: 10.85, name: 'dressed as a baby', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cottageSide', [[0, [.3, 2.1, 6.6], [.2, 1.8, 0]], [1.55, [.5, 2.0, 5.0], [.5, 1.9, 0]]], { margin: 2.2 });
    const f = FINN(b.scene); at(f.mesh, .75, 0, .2); b.heroes.push(f);
    const o = OONA(b.scene); at(o.mesh, -.6, 0, .1); b.heroes.push(o);
    const pop = burst(b, 'POP!', '#7fb8f0', 1.6, 3.0, .4, .42, .14, 420);
    motes(b, 'embers', [-3, 0, 0, 4, -2, 1]); motes(b, 'dust', [-3, 3, 0, 5, -2, 3]);
    finish(b, FIRE); ground(b, FIRE, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const on = t > 1.05; showAt(pop, t, 1.05, 1.5);
      o.pose({ expr: on ? 'happy' : 'determined', bonnetHand: !on, armR: on ? 2.4 : lerp(.5, 2.9, ss(.4, 1.0, t)), armL: .3, armLen: 160, look: 1, lean: on ? 0 : .06 * ss(.4, 1, t) });
      f.pose({ expr: on ? 'sad' : 'worried', baby: on, armL: .3, armR: .3, look: -1, lookY: on ? 1 : 0, bob: .4 }); };
    return b; } },
  // 8 INSERT: an iron griddle drops into a griddle cake and the cake folds shut over it: CLANK
  { t0: 10.85, t1: 12.75, name: 'insert: iron in the bread', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'bread', [[0, [-.5, 2.5, 7.2], [0, 2.3, 0]], [1.0, [-.1, 2.15, 6.3], [0, 2.1, 0]], [1.9, [.15, 2.05, 5.9], [.1, 2.05, 0]]], { margin: 2.0, from: 'start' });
    const ck = new Bill(b.scene, 640, 700, 2.9, ironCakeArt, { center: true, order: 4 }); at(ck.mesh, 0, 2.05, 1.6); b.bills.push(ck);
    const cl = burst(b, 'CLANK!', '#c8ccd6', .45, 3.05, 1.9, .5, .12, 520);
    motes(b, 'embers', [-2, 2, 1, 4, 0, 3]);
    finish(b, FIRE);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); ck.redraw(t); showAt(cl, t, 1.05, 1.6); };
    return b; } },
  // 9 SPEED RAMP: the Scot ducks in through the door (BOOM), then the camera snaps up to his face: "Where's Finn?"
  { t0: 12.75, t1: 14.85, name: 'burst in: wheres finn', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'cottageRev', [[0, [.5, 1.9, 6.8], [0, 2.6, -2]], [.7, [.45, 1.95, 6.6], [0, 2.7, -2]], [1.15, [.2, 3.6, 4.4], [0, 4.0, -2]], [2.1, [.15, 3.7, 4.0], [0, 4.05, -2]]], { fov: 52, margin: 2.3 });
    let gt = 0; const g = scot(b, 6.6, () => ({ expr: 'angry', armL: .5, armR: gt > .6 ? 1.2 : .5, look: 0, talk: gt > 1.35, gt: 12.75 + gt, run: gt < .55 ? 1 : 0 }), 0, -2);
    const o = OONA(b.scene); at(o.mesh, 1.55, 0, .7); b.heroes.push(o);
    const bm = burst(b, 'BOOM!', '#ffd23f', -1.2, 3.4, -1.4, .7, -.12, 520);
    motes(b, 'dust', [-3, 3, 0, 5, -3, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); g.mesh.position.z = lerp(-3.4, -2, ss(0, .55, t)); g.redraw(t); showAt(bm, t, .55, 1.15);
      o.pose({ expr: t > .55 ? 'shock' : 'happy', armL: t > .55 ? 2.5 : .3, armR: t > .55 ? 2.5 : .3, armLen: 130, look: -1, lookY: -1, bob: 0 }); };
    return b; } },
  // 10 POV from the giant's height: Oonagh smiles up sweetly with a plate of cakes; behind her the "baby" peeks out
  { t0: 14.85, t1: 16.2, name: 'pov: have some bread', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cottage', [[0, [-.3, 4.6, 5.2], [0, 1.2, -.4]], [1.35, [-.1, 4.3, 4.6], [0, 1.3, -.4]]], { margin: 2.0 });
    const o = OONA(b.scene); at(o.mesh, -.35, 0, .6); b.heroes.push(o);
    const f = babyFinn(b, 1.05, -1.9); const cr = cradle(b, 1.15, -1.55);
    motes(b, 'embers', [-3, 0, 0, 4, -2, 1]);
    finish(b, FIRE); ground(b, FIRE, .05); noShadow(f);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); cr.redraw(t); o.pose({ expr: 'happy', talking: true, plate: true, armR: 2.7, armL: .3, armLen: 150, look: 0, lookY: -1 });
      f.pose({ expr: 'worried', baby: true, dummy: true, armL: .3, armR: .3, look: Math.sin(t * 6) > 0 ? 1 : -1, lookY: -1, bob: .2 }); };
    return b; } },
  // 11 CLOSE-UP: the Scot bites: CRUNCH, two teeth fly out
  { t0: 16.2, t1: 17.95, name: 'crunch two teeth', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'cottageSide', [[0, [.3, 4.0, 8.0], [0, 4.1, -1]], [1.75, [.1, 4.05, 7.2], [0, 4.1, -1]]], { fov: 46, margin: 2.1, blur: 3 });
    let gt = 0; const g = scot(b, 6.8, () => ({ expr: gt > .05 ? 'pain' : 'angry', cake: true, cakeBite: gt > .05 ? 1 : 0, armR: 2.75, armL: .4, gap: gt > .1, chomp: gt < .05 ? .8 : null, look: 0 }), 0, -1);
    const cr = burst(b, 'CRUNCH!', '#ffd23f', 1.1, 5.2, -.4, .6, .12, 600);
    const th = [tooth(b), tooth(b)];
    motes(b, 'embers', [-3, 0, 2, 6, -2, 1]);
    finish(b, FIRE); ground(b, FIRE, .05);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); g.redraw(t); showAt(cr, t, .05, 1.0);
      th.forEach((x, i) => { const u = clamp((t - .1) / .8); x.mesh.visible = t > .1 && u < 1; at(x.mesh, lerp(0, i ? 1.3 : -1.1, u), 4.05 + Math.sin(u * Math.PI) * .9 - u * u * 1.2, lerp(-.5, .5, u)); x.mesh.rotation.z = u * (i ? -8 : 8); x.redraw(t); }); };
    return b; } },
  // 12 the "baby" munches his (plain) cake happily; the Scot gapes in the background
  { t0: 17.95, t1: 19.75, name: 'baby munches: no problem', motionAmt: .2, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cottage', [[0, [-.6, 1.8, 5.6], [.2, 1.6, 0]], [1.8, [.6, 1.8, 5.2], [.3, 1.65, 0]]], { margin: 2.3 });
    const f = babyFinn(b, .45, .1); const cr = cradle(b, .55, .45);
    let gt = 0; const g = scot(b, 4.7, () => ({ expr: gt > 1.2 ? 'shock' : 'worried', gap: true, armL: .4, armR: .4, look: 1, lookY: 1 }), -1.25, -3.6);
    const yum = burst(b, 'MUNCH', '#ffd23f', 1.05, 2.5, .6, .4, .14, 480);
    motes(b, 'embers', [-3, 0, 0, 4, -2, 1]); motes(b, 'dust', [-3, 3, 0, 5, -2, 3]);
    finish(b, FIRE); ground(b, FIRE, .05); noShadow(f);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); cr.redraw(t); g.redraw(t); showAt(yum, t, .25, 1.2);
      f.pose({ blinkOff: .6, expr: 'happy', baby: true, munch: true, cake: true, cakeBite: ss(.2, 1.2, t), armR: 2.2, armL: 2.3, armLen: 110, look: t > 1.2 ? -1 : 0, bob: .6 }); };
    return b; } },
  // 13 SIDE TRUCK: Oonagh sweetly presents the cradle: "Feel his teeth"; the Scot leans in, unsure
  { t0: 19.75, t1: 21.1, name: 'feel his teeth', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cottageSide', [[0, [1.3, 3.1, 9.0], [.4, 3.2, -.6]], [1.35, [.1, 3.1, 8.6], [0, 3.3, -.6]]], { margin: 2.3 });
    const o = OONA(b.scene); at(o.mesh, -1.25, 0, .6); b.heroes.push(o);
    const f = babyFinn(b, -.1, .55); const cr = cradle(b, 0, .9);
    let gt = 0; const g = scot(b, 6.6, () => ({ expr: 'worried', gap: true, armL: .4, armR: .9, look: -1, lookY: 1, headDx: -40 * ss(.3, 1.2, gt) }), 1.5, -1.2);
    motes(b, 'embers', [-3, 0, 0, 4, -2, 1]);
    finish(b, FIRE); ground(b, FIRE, .05); noShadow(f);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); cr.redraw(t); g.redraw(t); g.mesh.rotation.z = .05 * ss(.3, 1.2, t);
      o.pose({ expr: 'happy', talking: t < .9, armR: 1.4, armL: .3, armLen: 150, look: 1 }); f.pose({ expr: 'smug', baby: true, armL: .3, armR: .3, look: 1, lookY: -1, bob: .3 }); };
    return b; } },
  // 14 POV DOWN into the cradle: the huge finger slides toward the smiling baby... CHOMP
  { t0: 21.1, t1: 22.75, name: 'pov: finger in... chomp', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cottageHigh', [[0, [0, 6.2, 4.6], [0, 1.4, 0]], [1.4, [0, 5.4, 4.0], [0, 1.5, 0]], [1.65, [0, 5.3, 3.9], [0, 1.5, 0]]], { margin: 2.1 });
    const f = babyFinn(b, 0, 0); const cr = cradle(b, .1, .35);
    const fi = finger(b);
    const ch = burst(b, 'CHOMP!', '#ff5a5a', .2, 2.7, .9, .55, -.1, 560);
    motes(b, 'embers', [-3, 3, 0, 4, -2, 2]);
    finish(b, FIRE); ground(b, FIRE, .05); noShadow(f);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); cr.redraw(t); const u = ss(.0, 1.35, t), bit = t > 1.4; showAt(ch, t, 1.4);
      fi.mesh.visible = !bit; at(fi.mesh, lerp(-2.6, -.75, u), lerp(3.4, 2.25, u), .55); fi.mesh.rotation.z = lerp(-.5, -.25, u); fi.redraw(t);
      f.pose({ expr: bit ? 'determined' : 'happy', baby: true, bite: bit ? .15 : lerp(.2, .9, u), armL: .3, armR: .3, look: -1, lookY: -1, bob: .2 }); };
    return b; } },
  // 15 LOW ANGLE DUTCH: the Scot clutches the stub, eyes squeezed, stars circling
  { t0: 22.75, t1: 23.75, name: 'bye-bye finger', motionAmt: .3, dutch: -.14, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'cottageLow', [[0, [.3, 1.0, 7.4], [0, 4.3, -1]], [1.0, [-.2, 1.1, 6.6], [0, 4.4, -1]]], { fov: 54, margin: 2.1 });
    const g = scot(b, 7.0, () => ({ expr: 'pain', gap: true, stub: true, armR: 2.75, armL: .6 }), 0, -1);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 2]);
    finish(b, FIRE); ground(b, FIRE, .05);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); g.redraw(t); g.mesh.rotation.z = Math.sin(t * 14) * .02; };
    return b; } },
  // 16 DOLLY INTO THE FACE: "If that's the baby..." the Scot slowly goes pale, sweating
  { t0: 23.75, t1: 24.95, name: 'if thats the baby', motionAmt: .1, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'cottage', [[0, [.2, 4.0, 6.2], [0, 4.1, -1.2]], [1.2, [.1, 4.1, 5.0], [0, 4.2, -1.2]]], { fov: 48, margin: 2.0, blur: 4 });
    const g = scot(b, 6.8, () => ({ expr: 'worried', gap: true, stub: false, armL: .4, armR: .4, look: 1, lookY: .6, sweat: true }), 0, -1.2);
    motes(b, 'embers', [-3, 3, 1, 6, -2, 2]);
    finish(b, FIRE); ground(b, FIRE, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); g.redraw(t); };
    return b; } },
  // 17 SNAP: the thought bubble pops: an enormous bearded dad towering over the hills
  { t0: 24.95, t1: 26.25, name: 'how big is finn', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cottageSide', [[0, [.9, 4.4, 8.6], [.3, 4.9, -1.2]], [.25, [.85, 4.45, 8.4], [.3, 4.95, -1.2]], [1.3, [.6, 4.6, 9.6], [.3, 5.1, -1.2]]], { margin: 2.3 });
    const g = scot(b, 6.8, () => ({ expr: 'shock', gap: true, armL: 2.4, armR: 2.4, look: -1, lookY: -1, sweat: true }), 1.3, -1.2);
    const tb = new Bill(b.scene, 900, 1000, 3.6, thoughtArt, { center: true, order: 6 }); at(tb.mesh, -.55, 6.2, -.5); b.bills.push(tb);
    motes(b, 'embers', [-3, 3, 1, 6, -2, 2]);
    finish(b, FIRE); ground(b, FIRE, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); g.redraw(t); tb.redraw(t - .35); tb.mesh.visible = t > .35; };
    return b; } },
  // 18 PULL-BACK: the Scot flees down the causeway, stone columns flying up behind him into the sea
  { t0: 26.25, t1: 28.0, name: 'fled tearing up the bridge', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'causeway', [[0, [0, 2.6, 4.8], [0, 2.9, -3]], [1.75, [.3, 3.6, 8.2], [0, 2.8, -3]]], { fov: 52, margin: 2.5 });
    let gt = 0; const g = scot(b, 6.4, () => ({ expr: 'shock', gap: true, run: 1, armL: 2.5 + Math.sin(gt * 20) * .3, armR: 2.5 - Math.sin(gt * 20) * .3 }), 0, -3);
    const cols = Array.from({ length: 6 }, () => colBill(b, 1.4));
    motes(b, 'dust', [-4, 4, 0, 5, -5, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); g.mesh.position.z = lerp(-3.6, -1.0, t / 1.75); g.mesh.position.x = Math.sin(t * 6) * .2; g.redraw(t);
      cols.forEach((x, i) => { const t0 = .1 + i * .22, u = clamp((t - t0) / .9); x.mesh.visible = t > t0; const s = i % 2 ? 1 : -1; const gz = g.mesh.position.z; at(x.mesh, s * (.9 + u * 2.0), .5 + Math.sin(u * Math.PI) * 3.4, gz - 1.0 - u * 1.2 + i * .05); x.mesh.rotation.z = u * s * 5; x.redraw(t); }); };
    return b; } },
  // 19 FINALE: sunset on the broken causeway; Finn (still in the bonnet) waves bye-bye, Oonagh laughs; arc and pull out wide
  { t0: 28.0, t1: E, name: 'finale: broken end today', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'coastToday', [[0, [.5, 2.05, 4.9], [-.1, 2.0, 0]], [.9, [.3, 2.2, 5.3], [-.1, 2.0, 0]], [2.85, [-.4, 6.2, 11.5], [-.3, 1.4, -6]]], { margin: 3.0 });
    const f = FINN(b.scene); at(f.mesh, .45, 0, .2); b.heroes.push(f);
    const o = OONA(b.scene); at(o.mesh, -.75, 0, 0); b.heroes.push(o);
    const bye = burst(b, 'BYE-BYE!', '#ffd23f', .35, 3.1, .4, .4, .1, 640);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 3]);
    finish(b, DUSK); ground(b, DUSK, 0); shafts(b, c, 0xffc58a, 3, 7, .22);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const w = Math.sin(t * 12) * .35; showAt(bye, t, .1, 1.3);
      f.pose({ blinkOff: .8, expr: 'smug', baby: true, dummy: true, armR: 2.6 + w, armL: .3, armLen: 140, look: -1, lookY: -.4 });
      o.pose({ expr: 'happy', armL: 2.3, armR: .3, armLen: 120, look: 1, lean: Math.sin(t * 12) * .05, bob: 1.2 }); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[2.15, .93], [7.11, .9], [11.91, .92], [13.34, .9], [16.23, .88], [22.5, .88], [23.34, .92], [25.7, .9]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 already shows the giant in the crib; no fade at the end so the Short loops
buildFilm(shots, E);
const FIREL = [0.15, 0.4, '255,170,80', 0.22, 1], DAYLK = [0.75, 0.08, '255,246,220', 0.18, 0];
const LOOKS = shots.map((s, i) => [1, 2, 4, 5, 17].includes(i) ? DAYLK : i === 3 ? [0.3, 0.05, '220,230,255', 0.2, 0] : i === 18 ? [0.55, 0.3, '255,170,100', 0.26, 0] : i === 7 ? [0.85, 0.15, '255,170,80', 0.24, 1] : FIREL);
FILM.post = looksPost(shots, LOOKS, (g, t) => { if (t > 22.5 && t < 22.8) { const f = 1 - ss(22.5, 22.8, t); g.fillStyle = `rgba(255,255,255,${f * .42})`; g.fillRect(0, 0, W, H); } });
ready();
