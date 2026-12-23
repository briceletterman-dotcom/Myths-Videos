// Athena born from Zeus's head (Hesiod, Theogony 886-900; Pindar, Olympian 7; Homeric Hymn 28). V11 style via kit11.js (helpers copied from thor11.js).
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, rackPlate, WARM, COOL, SUN, DAY, onPlate, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['throne', 'throneLow', 'throneHigh', 'throneSide', 'terrace', 'storm', 'forge', 'anvil', 'garden'].map(k => [k, `/plates/athena/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/athena.words.json')).json();
VO.env = await (await fetch('/data/athena.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', BRONZE = '#d9a441', BRONZED = '#a8742a', FORGE = 0xffc08a, STORM = 0xc8c8ff;

// ---------- props ----------
function axe(g, x, y, ang = 0, sc = 1, glint = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.lineJoin = 'round';
  g.fillStyle = '#7a4a24'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(-13, -230, 26, 290, 10); g.fill(); g.stroke();
  g.strokeStyle = '#4a2a12'; g.lineWidth = 4; for (let k = -200; k < 40; k += 26) { g.beginPath(); g.moveTo(-12, k); g.lineTo(12, k + 10); g.stroke(); }
  [-1, 1].forEach(s => { g.fillStyle = '#e0b860'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(s * 12, -230); g.quadraticCurveTo(s * 70, -250, s * 120, -300); g.quadraticCurveTo(s * 95, -210, s * 120, -120); g.quadraticCurveTo(s * 70, -170, s * 12, -170); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#fff3c0'; g.beginPath(); g.moveTo(s * 105, -275); g.quadraticCurveTo(s * 86, -210, s * 105, -145); g.lineTo(s * 96, -150); g.quadraticCurveTo(s * 78, -210, s * 96, -270); g.closePath(); g.fill(); });
  g.fillStyle = GOLD; g.beginPath(); g.arc(0, -200, 18, 0, 7); g.fill(); g.stroke();
  if (glint > 0) { g.save(); g.translate(100, -280); g.rotate(glint * 3); g.globalAlpha = Math.sin(glint * Math.PI); g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, -60); g.lineTo(10, 0); g.lineTo(0, 60); } g.fill(); g.restore(); }
  g.restore(); }
function spear(g, x, y, ang = 0, sc = 1) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 120); g.lineTo(0, -380); g.stroke(); g.strokeStyle = '#8a5a30'; g.lineWidth = 12; g.stroke();
  g.fillStyle = BRONZE; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -500); g.quadraticCurveTo(36, -430, 18, -370); g.lineTo(-18, -370); g.quadraticCurveTo(-36, -430, 0, -500); g.closePath(); g.fill(); g.stroke(); g.restore(); }
function shield(g, x, y, sc = 1) { g.save(); g.translate(x, y); g.scale(sc, sc); g.fillStyle = BRONZE; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 120, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = BRONZED; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 96, 0, 7); g.stroke(); g.fillStyle = '#3a64b8'; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  // owl emblem
  g.fillStyle = '#f4ecdc'; g.beginPath(); g.ellipse(0, 8, 34, 42, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; [-14, 14].forEach(dx => { g.beginPath(); g.arc(dx, -6, 12, 0, 7); g.fill(); g.stroke(); }); g.fillStyle = INK; [-14, 14].forEach(dx => { g.beginPath(); g.arc(dx, -6, 5, 0, 7); g.fill(); }); g.fillStyle = GOLD; g.beginPath(); g.moveTo(-6, 6); g.lineTo(6, 6); g.lineTo(0, 18); g.closePath(); g.fill(); g.restore(); }
function owl(g, x, y, t) { g.save(); g.translate(x, y + Math.sin(t * 3) * 3); g.lineJoin = 'round'; g.fillStyle = '#9a7a5a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 52, 66, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e8d8b8'; g.beginPath(); g.ellipse(0, 18, 34, 40, 0, 0, 7); g.fill();
  [-1, 1].forEach(s => { g.fillStyle = '#9a7a5a'; g.beginPath(); g.moveTo(s * 20, -58); g.lineTo(s * 40, -86); g.lineTo(s * 44, -50); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(s * 20, -20, 17, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffb030'; g.beginPath(); g.arc(s * 20, -20, 9, 0, 7); g.fill(); g.fillStyle = INK; const bl = (t % 2.3) < .12; if (bl) g.fillRect(s * 20 - 14, -22, 28, 5); else { g.beginPath(); g.arc(s * 20, -20, 5, 0, 7); g.fill(); } });
  g.fillStyle = GOLD; g.beginPath(); g.moveTo(-7, -6); g.lineTo(7, -6); g.lineTo(0, 10); g.closePath(); g.fill(); g.restore(); }

// ---------- costumes ----------
function curls(g, hx, hy, col, n = 9, r = 150) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < n; i++) { const a = Math.PI * (1.05 + i / (n - 1) * .9); g.beginPath(); g.arc(hx + Math.cos(a) * r, hy - 40 + Math.sin(a) * r * .95, 40, 0, 7); g.fill(); g.stroke(); } }
function bandage(g, hx, hy) { g.fillStyle = '#fbfbf6'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 140, hy - 120); g.quadraticCurveTo(hx, hy - 180, hx + 140, hy - 120); g.lineTo(hx + 135, hy - 70); g.quadraticCurveTo(hx, hy - 130, hx - 135, hy - 70); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(hx + 120, hy - 110); g.lineTo(hx + 180, hy - 150); g.lineTo(hx + 170, hy - 100); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = '#e05a5a'; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 30, hy - 140); g.lineTo(hx + 30, hy - 132); g.stroke(); }
const cosZeus = { body: '#3a64b8', sleeve: '#3a64b8', sleeveFrac: .8, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#a8703a',
  torso(g, cx, cy) { g.fillStyle = '#3a64b8'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#fbfbf6'; g.beginPath(); g.moveTo(cx - 140, cy - 160); g.lineTo(cx + 20, cy - 160); g.lineTo(cx - 140, cy + 100); g.fill(); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 50, 280, 26); },
  overTorso(g, cx, cy, t, st) { if (st.belly) { g.fillStyle = '#3a64b8'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(cx, cy + 40, 150, 120, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 148, cy + 50, 296, 22); }
    g.fillStyle = '#3a64b8'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 110, cy + 80); g.lineTo(cx + 110, cy + 80); g.lineTo(cx + 165, cy + 290); g.quadraticCurveTo(cx, cy + 310, cx - 165, cy + 290); g.closePath(); g.fill(); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 160, cy + 268, 320, 14); },
  behindHead(g, hx, hy) { curls(g, hx, hy + 20, '#f2f2f2', 11, 160); },
  head(g, hx, hy, t, st) { curls(g, hx, hy, '#f2f2f2', 7, 130); g.fillStyle = '#f2f2f2'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 130, hy + 30); g.quadraticCurveTo(hx - 150, hy + 260, hx, hy + 320); g.quadraticCurveTo(hx + 150, hy + 260, hx + 130, hy + 30); g.quadraticCurveTo(hx + 60, hy + 150, hx, hy + 150); g.quadraticCurveTo(hx - 60, hy + 150, hx - 130, hy + 30); g.fill(); g.stroke();
    if (st.mouthOpen) { g.fillStyle = '#6b1d24'; g.beginPath(); g.ellipse(hx, hy + 110, 46, 40 * st.mouthOpen, 0, 0, 7); g.fill(); g.stroke(); }
    if (st.bandage) bandage(g, hx, hy); else { g.fillStyle = GOLD; g.beginPath(); g.moveTo(hx - 80, hy - 140); for (let k = 0; k < 5; k++) { g.lineTo(hx - 80 + k * 32 + 16, hy - 185); g.lineTo(hx - 80 + (k + 1) * 32, hy - 140); } g.closePath(); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.item === 'bolt') { g.save(); g.translate(x, y); g.rotate(-.3); g.fillStyle = '#ffe36a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-10, -160); g.lineTo(30, -160); g.lineTo(5, -60); g.lineTo(40, -60); g.lineTo(-25, 60); g.lineTo(-5, -30); g.lineTo(-35, -30); g.closePath(); g.fill(); g.stroke(); g.restore(); } },
};
const cosHeph = { body: '#8a5a3a', sleeve: '#8a5a3a', sleeveFrac: .3, leg: SKIN, arm: '#e8b48a', shoe: '#4a2e1a', pant: '#4a3a2e', pantFrac: .9,
  torso(g, cx, cy) { g.fillStyle = '#8a5a3a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#5a3a22'; g.beginPath(); g.roundRect(cx - 100, cy - 120, 200, 300, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.fillStyle = '#3a2a1e'; [-60, 60].forEach(dx => { g.beginPath(); g.arc(cx + dx, cy - 100, 10, 0, 7); g.fill(); });
    g.fillStyle = 'rgba(40,30,30,.35)'; [[-40, 0], [30, 60], [-10, 110]].forEach(([dx, dy]) => { g.beginPath(); g.ellipse(cx + dx, cy + dy, 22, 12, .4, 0, 7); g.fill(); }); },
  head(g, hx, hy, t, st) { g.fillStyle = '#2e1e14'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 125, hy + 20); g.quadraticCurveTo(hx - 140, hy + 230, hx, hy + 270); g.quadraticCurveTo(hx + 140, hy + 230, hx + 125, hy + 20); g.quadraticCurveTo(hx + 60, hy + 140, hx, hy + 140); g.quadraticCurveTo(hx - 60, hy + 140, hx - 125, hy + 20); g.fill(); g.stroke();
    g.fillStyle = 'rgba(40,30,30,.35)'; g.beginPath(); g.ellipse(hx - 70, hy - 40, 22, 12, 0, 0, 7); g.fill(); g.fillStyle = '#7a5a3a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(hx - 130, hy - 125, 260, 30, 10); g.fill(); g.stroke();
    if (st.item === 'axe') { const a = st.armR ?? .25, L = st.armLen || 150, x = 320 + (st.dx || 0) + 82 + Math.sin(a) * L, y = 612 + Math.cos(a) * L; axe(g, x, y + 30, (st.axeAng ?? -.2), .8, st.glint || 0); g.fillStyle = '#e8b48a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.stroke(); } },
};
const cosAthena = { body: BRONZE, sleeve: '#c23b3b', sleeveFrac: .35, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#a8703a',
  back(g, cx, t) { g.fillStyle = '#c23b3b'; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 16; g.beginPath(); g.moveTo(cx - 110, 590); g.lineTo(cx + 110, 590); g.lineTo(cx + 175 + w, 960); g.quadraticCurveTo(cx, 990, cx - 175 + w, 960); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = BRONZE; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = BRONZED; g.lineWidth = 7; [-1, 1].forEach(s => { g.beginPath(); g.arc(cx + s * 52, cy - 70, 48, 0, 7); g.stroke(); }); g.beginPath(); g.moveTo(cx, cy - 20); g.lineTo(cx, cy + 60); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 60, 280, 22); },
  overTorso(g, cx, cy) { for (let k = -3; k <= 3; k++) { g.fillStyle = k % 2 ? '#fbfbf6' : BRONZE; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(cx + k * 40 - 18, cy + 80, 36, 140, 10); g.fill(); g.stroke(); } },
  head(g, hx, hy, t, st) {
    // corinthian helmet pushed up + tall red crest
    g.fillStyle = '#c23b3b'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 120, hy - 140); g.quadraticCurveTo(hx - 60, hy - 330 + Math.sin(t * 5) * 6, hx + 60, hy - 320); g.quadraticCurveTo(hx + 170, hy - 300, hx + 170, hy - 170); g.quadraticCurveTo(hx + 60, hy - 230, hx - 120, hy - 140); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#8e2222'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(hx - 80 + k * 40, hy - 190 - k * 8); g.lineTo(hx - 50 + k * 42, hy - 290 + k * 14); g.stroke(); }
    g.fillStyle = BRONZE; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 135, hy - 40); g.quadraticCurveTo(hx - 140, hy - 215, hx, hy - 218); g.quadraticCurveTo(hx + 140, hy - 215, hx + 135, hy - 40); g.quadraticCurveTo(hx + 80, hy - 90, hx, hy - 95); g.quadraticCurveTo(hx - 80, hy - 90, hx - 135, hy - 40); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#f2d890'; g.beginPath(); g.ellipse(hx - 50, hy - 170, 30, 12, -.4, 0, 7); g.fill();
    g.fillStyle = '#3a2418'; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 118, hy - 50); g.quadraticCurveTo(hx + s * 150, hy + 80, hx + s * 120, hy + 200); g.lineTo(hx + s * 98, hy + 180); g.quadraticCurveTo(hx + s * 114, hy + 60, hx + s * 96, hy - 20); g.closePath(); g.fill(); g.stroke(); });
    if (st.shout) { g.fillStyle = '#6b1d24'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(hx, hy + 92, 44, 38 + Math.sin(t * 30) * 4, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ff8a8a'; g.beginPath(); g.ellipse(hx, hy + 112, 24, 12, 0, 0, 7); g.fill(); }
    if (st.owl) owl(g, hx + 150, hy + 225, t); },
  prop(g, x, y, a, t, st) { if (st.spear !== false) spear(g, x, y + 20, st.spearAng ?? 0, .8); },
  propL(g, x, y, a, t, st, pass) { if (pass === 'front' && st.shield !== false) shield(g, x + 10, y - 20, .9); },
};
const cosMetis = { body: '#2f9a8a', sleeve: '#2f9a8a', sleeveFrac: .85, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#c99a3a',
  torso(g, cx, cy) { g.fillStyle = '#2f9a8a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = GOLD; for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(cx - 60 + k * 20, cy - 120 + Math.sin(k / 6 * Math.PI) * 30, 8, 0, 7); g.fill(); } },
  overTorso(g, cx, cy) { g.fillStyle = '#2f9a8a'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(cx + 10, cy + 40, 135, 115, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(cx - 110, cy + 90); g.lineTo(cx + 120, cy + 90); g.lineTo(cx + 170, cy + 285); g.quadraticCurveTo(cx, cy + 310, cx - 170, cy + 285); g.closePath(); g.fill(); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 160, cy + 262, 320, 14); },
  behindHead(g, hx, hy) { g.fillStyle = '#1e1a2a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 140, hy - 60); g.quadraticCurveTo(hx - 190, hy + 160, hx - 120, hy + 300); g.lineTo(hx + 120, hy + 300); g.quadraticCurveTo(hx + 190, hy + 160, hx + 140, hy - 60); g.closePath(); g.fill(); g.stroke(); },
  head(g, hx, hy) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(hx - 120, hy - 130, 240, 24, 10); g.fill(); g.stroke(); g.fillStyle = '#5ad0e8'; g.beginPath(); g.arc(hx, hy - 118, 14, 0, 7); g.fill(); g.stroke(); },
};
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const ZEUS = (s, h = 3.5) => mk(s, cosZeus, '#f2f2f2', h);
const HEPH = (s, h = 3.4) => mk(s, cosHeph, '#2e1e14', h);
const ATH = (s, h = 3.3) => mk(s, cosAthena, '#3a2418', h);
const METIS = (s, h = 3.2) => mk(s, cosMetis, '#1e1a2a', h);

function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function painStars(g, w, h, t) { for (let i = 0; i < 5; i++) { const a = t * 4 + i / 5 * 6.28; const x = w / 2 + Math.cos(a) * 170, y = h / 2 + Math.sin(a) * 55; g.save(); g.translate(x, y); g.rotate(t * 3 + i); g.fillStyle = i % 2 ? '#ffd23f' : '#fff'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 34, aa = k / 10 * 6.28; g.lineTo(Math.cos(aa) * r, Math.sin(aa) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); } }
function throb(g, w, h, t) { g.strokeStyle = '#ff4f4f'; g.lineWidth = 12; g.lineCap = 'round'; const k = (t * 2.5) % 1; g.globalAlpha = 1 - k; [[-1, 1], [1, 1]].forEach(([s]) => { for (let j = 0; j < 3; j++) { const r = 60 + j * 34 + k * 40; g.beginPath(); g.arc(w / 2, h / 2, r, s > 0 ? -.6 : Math.PI - .6 + 1.2 - 1.2, s > 0 ? .6 : Math.PI + .6); g.stroke(); } }); g.globalAlpha = 1; }
function puff(g, w, h, t, k) { g.save(); g.translate(w / 2, h / 2); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, r = 40 + k * 160; g.fillStyle = `rgba(255,255,255,${.85 * (1 - k)})`; g.strokeStyle = `rgba(30,20,20,${.6 * (1 - k)})`; g.lineWidth = 5; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r * .7, 50 + k * 40, 0, 7); g.fill(); g.stroke(); } g.restore(); }
function bubbleArt(g, w, h, t) { // thought bubble: crowned baby boots Zeus off his throne
  g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(w / 2, h * .42, w * .44, h * .36, 0, 0, 7); g.fill(); g.stroke(); [[.3, .86, 28], [.22, .95, 16]].forEach(([u, v, r]) => { g.beginPath(); g.arc(w * u, h * v, r, 0, 7); g.fill(); g.stroke(); });
  g.save(); g.translate(w / 2, h * .46);
  g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-40, -60, 160, 150, 18); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-40, -170, 160, 120, 18); g.fill(); g.stroke();
  // baby
  g.fillStyle = '#ffe2c8'; g.beginPath(); g.arc(40, -100, 48, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(40, -20, 40, 48, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; [24, 56].forEach(x => { g.beginPath(); g.arc(x, -104, 6, 0, 7); g.fill(); }); g.lineWidth = 5; g.beginPath(); g.moveTo(26, -80); g.lineTo(56, -84); g.stroke();
  g.fillStyle = GOLD; g.lineWidth = 5; g.beginPath(); g.moveTo(8, -140); g.lineTo(18, -175); g.lineTo(32, -150); g.lineTo(42, -182); g.lineTo(54, -150); g.lineTo(66, -175); g.lineTo(74, -140); g.closePath(); g.fill(); g.stroke();
  // kicked-out zeus
  const k = (t * .8) % 1; g.save(); g.translate(-120 - k * 40, 30 + k * 30); g.rotate(-.8 - k); g.fillStyle = '#3a64b8'; g.beginPath(); g.ellipse(0, 20, 34, 44, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = SKIN; g.beginPath(); g.arc(0, -40, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f2f2f2'; g.beginPath(); g.ellipse(0, -18, 26, 22, 0, 0, 7); g.fill(); g.stroke(); g.restore();
  g.restore(); }
function sunFace(g, w, h, t) { const c = w / 2; { const gl = g.createRadialGradient(c, h / 2, 0, c, h / 2, w / 2); gl.addColorStop(0, 'rgba(255,240,170,.9)'); gl.addColorStop(.6, 'rgba(255,220,120,.35)'); gl.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = gl; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(c, h / 2, w * .32, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffe98a'; g.beginPath(); g.arc(c - 30, h / 2 - 30, w * .2, 0, 7); g.fill(); } g.save(); g.translate(c, h / 2); g.scale(.62, .62); g.translate(-c, -h / 2); g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 8; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(c + s * 70, h * .44, 34, 40, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(c + s * 70, h * .46, 12, 0, 7); g.fill(); g.fillStyle = '#fff'; });
  g.strokeStyle = INK; g.lineWidth = 10; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(c + s * 40, h * .3); g.quadraticCurveTo(c + s * 70, h * .24, c + s * 104, h * .3); g.stroke(); });
  g.fillStyle = '#6b1d24'; g.lineWidth = 8; g.beginPath(); g.ellipse(c, h * .68, 30, 38, 0, 0, 7); g.fill(); g.stroke();
  // freeze lines
  g.strokeStyle = '#fff'; g.lineWidth = 8; g.lineCap = 'round'; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; g.beginPath(); g.moveTo(c + Math.cos(a) * w * .42, h / 2 + Math.sin(a) * h * .42); g.lineTo(c + Math.cos(a) * w * .5, h / 2 + Math.sin(a) * h * .5); g.stroke(); } g.restore(); }
function sparkles(g, w, h, t) { for (let i = 0; i < 5; i++) { const u = (t * .9 + i / 5) % 1, x = 80 + (i * 113) % (w - 160), y = 80 + (i * 171) % (h - 160); g.save(); g.translate(x, y); g.rotate(u * 3); g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#fff6b0'; g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, -36); g.lineTo(8, 0); g.lineTo(0, 36); } g.fill(); g.restore(); } g.globalAlpha = 1; }

const E = 39.7;
const shots = [
  // 1 HOOK: Zeus clutching his head, Hephaestus with the axe raised over him; dolly in
  { t0: 0, t1: 2.26, name: 'hook: axe over zeus', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'throne', [[0, [.3, 2.8, 8.2], [.2, 2.6, 0]], [2.26, [-.1, 2.6, 6.4], [-.1, 2.5, 0]]], { margin: 2.0 });
    const z = ZEUS(b.scene); at(z.mesh, -.55, 0, .3); b.heroes.push(z);
    const hp = HEPH(b.scene); at(hp.mesh, .85, 0, -.3); b.heroes.push(hp);
    const st = new Bill(b.scene, 500, 220, 1.4, painStars, { center: true, order: 5 }); at(st.mesh, -.55, 3.85, .3); b.bills.push(st);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 3, 7, .26);
    b.update = (t) => { c(b.camera, t); animFg(b, t); st.redraw(t); z.pose({ expr: 'squeeze', armL: 2.5, armR: 2.5, armLen: 170, lean: Math.sin(t * 5) * .04, bob: .4 }); hp.pose({ expr: 'determined', item: 'axe', armR: 2.35, armLen: 170, armL: .4, axeAng: .2, look: -1 }); };
    return b; } },
  // 2 LOW ANGLE: the axe high above, Zeus winces; whip out
  { t0: 2.26, t1: 4.30, name: 'low angle: the axe rises', motionAmt: .35, dutch: .12, whipOut: 1, whipAmt: .3, build() {
    const b = base({ fov: 56 }); FILM.tiltBills = true;
    const c = P(b, 'throne', [[0, [.1, .8, 8.4], [.1, 3.0, 0]], [2.04, [-.4, .75, 7.4], [0, 3.2, 0]]], { fov: 56, margin: 2.4 });
    const hp = HEPH(b.scene, 3.5); at(hp.mesh, .55, 0, -.4); b.heroes.push(hp);
    const z = ZEUS(b.scene, 3.5); at(z.mesh, -.75, 0, .4); b.heroes.push(z);
    motes(b, 'dust', [-3, 3, 0, 7, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 2, 6, .24);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); hp.pose({ expr: 'determined', item: 'axe', armR: 2.3 + ss(.2, 1.4, t) * .15, armLen: 170, armL: .4, axeAng: .2 + ss(.2, 1.4, t) * .1, look: -1 }); z.pose({ expr: 'squeeze', armL: 2.5, armR: 2.5, armLen: 170, look: 1, bob: .3 }); };
    return b; } },
  // 3 CRANE DOWN: POP out of his head, the goddess lands in front, fully grown
  { t0: 4.30, t1: 5.85, name: 'goddess pops out', motionAmt: .25, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'throne', [[0, [-.6, 4.2, 6.4], [-.6, 3.6, -1]], [1.55, [.3, 2.2, 5.6], [.3, 2.0, 0]]], { margin: 2.2 });
    const z = ZEUS(b.scene); at(z.mesh, -.9, 0, -.8); b.heroes.push(z);
    const a = ATH(b.scene); at(a.mesh, .5, 0, .5); b.heroes.push(a);
    const pf = new Bill(b.scene, 500, 400, 2.2, (g, w, h, t) => puff(g, w, h, t, ss(0, 1.0, t)), { center: true, order: 5, depthWrite: false }); at(pf.mesh, -.9, 3.6, -.6); b.bills.push(pf);
    const pop = burst(b, 'POP!', '#ffd23f', -1.2, 4.6, -.6, .8, -.12, 400);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 3, 7, .26);
    b.update = (t) => { c(b.camera, t); pf.redraw(t); pop.redraw(t); pop.mesh.visible = t < 1.0; z.pose({ expr: 'shock', armL: 2.5, armR: 2.5, armLen: 120, look: 1 }); a.pose({ expr: 'determined', armR: 2.4, armL: .6, spearAng: .1, look: -1, bob: .5 }); };
    return b; } },
  // 4 TILT UP: from her sandals to her helmet: fully grown, in full armor
  { t0: 5.85, t1: 7.78, name: 'tilt up: full armor', motionAmt: .15, build() {
    const b = base({ fov: 44 }); FILM.tiltBills = false;
    const c = P(b, 'throneSide', [[0, [.15, .5, 3.6], [0, .4, 0]], [1.4, [.1, 2.15, 5.0], [0, 2.2, 0]], [1.93, [.05, 2.2, 4.8], [0, 2.25, 0]]], { fov: 44, margin: 2.3, blur: 6 });
    const a = ATH(b.scene); at(a.mesh, 0, 0, 0); b.heroes.push(a);
    const sp = new Bill(b.scene, 500, 600, 2.6, sparkles, { center: true, order: 4, depthWrite: false }); at(sp.mesh, 0, 1.8, .3); b.bills.push(sp);
    motes(b, 'sparkle', [-2, 2, 0, 4, -1, 3]);
    finish(b, WARM); ground(b, WARM, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); sp.redraw(t); a.pose({ expr: t > 1.2 ? 'smug' : 'determined', armR: 1.2, armL: .7, look: 0, bob: .3 }); };
    return b; } },
  // 5 PULL OUT: the garden, Zeus and his pregnant wife Metis, hearts
  { t0: 7.78, t1: 10.03, name: 'zeus and metis', motionAmt: .25, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'garden', [[0, [.3, 2.3, 4.8], [.3, 2.1, 0]], [2.25, [-.2, 2.6, 7.6], [0, 2.2, -.4]]], { margin: 2.2 });
    const z = ZEUS(b.scene); at(z.mesh, -.7, 0, 0); b.heroes.push(z);
    const m = METIS(b.scene); at(m.mesh, .85, 0, .1); b.heroes.push(m);
    const hs = new Bill(b.scene, 500, 300, 1.1, (g, w, h, t) => { [[150, 180, 0], [250, 120, .5], [350, 170, 1]].forEach(([x, y, ph]) => { const s = .8 + .2 * Math.sin(t * 6 + ph * 3); g.save(); g.translate(x, y - (t * 40) % 60); g.scale(s, s); g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-55, -5, -30, -50, 0, -22); g.bezierCurveTo(30, -50, 55, -5, 0, 30); g.fill(); g.stroke(); g.restore(); }); }, { center: true, order: 5 }); at(hs.mesh, .1, 3.9, 0); b.bills.push(hs);
    fgRel(b, c, 'amphora', 1, 2.4, .2, 1.3, 9, { reach: .3, at: 2.2 }); motes(b, 'sparkle', [-3, 3, 0, 6, -2, 4]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xfff6d0, 2, 7, .22);
    b.update = (t) => { c(b.camera, t); animFg(b, t); hs.redraw(t); z.pose({ expr: 'happy', armR: .9, armL: .3, look: 1 }); m.pose({ expr: 'happy', armL: .9, armR: .3, look: -1, bob: .6 }); };
    return b; } },
  // 6 DUTCH DOLLY: the prophecy: a crowned son kicks Zeus off his throne
  { t0: 10.03, t1: 13.14, name: 'prophecy bubble', motionAmt: .25, dutch: -.12, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'throne', [[0, [.6, 3.0, 8.0], [.2, 3.0, 0]], [3.11, [.1, 2.8, 6.6], [0, 2.8, 0]]], { fov: 48, margin: 2.0, blur: 3 });
    const z = ZEUS(b.scene); at(z.mesh, -.6, 0, 0); b.heroes.push(z);
    const bu = new Bill(b.scene, 640, 600, 2.4, bubbleArt, { center: true, order: 5 }); at(bu.mesh, .55, 4.05, -.3); b.bills.push(bu);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { c(b.camera, t); bu.redraw(t); bu.mesh.scale.setScalar(ss(0, .4, t)); z.pose({ expr: t > 1.9 ? 'shock' : 'worried', armL: .3, armR: t > 1.9 ? 2.6 : .3, armLen: 130, look: 1, lookY: -1, headDx: t > 1.9 && t < 2.15 ? Math.sin(t * 60) * 14 : 0 }); };
    return b; } },
  // 7 SIDE TRUCK: Metis shrinks... GULP. Whole.
  { t0: 13.14, t1: 15.27, name: 'zeus swallows metis', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'garden', [[0, [-1.4, 2.4, 6.6], [-.3, 2.1, 0]], [2.13, [.6, 2.4, 6.0], [.2, 2.1, 0]]], { margin: 2.2, blur: 2 });
    const z = ZEUS(b.scene); at(z.mesh, -.6, 0, 0); b.heroes.push(z);
    const m = METIS(b.scene); b.heroes.push(m);
    const gp = burst(b, 'GULP!', '#ffd23f', .9, 4.1, 0, .8, .1, 500);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 4]);
    finish(b, SUN); ground(b, SUN, 0);
    b.update = (t) => { c(b.camera, t); const u = ss(.1, .6, t), v = ss(.6, 1.08, t); at(m.mesh, lerp(1.0, -.6, v), lerp(0, 2.25, v), lerp(.1, .3, v)); m.mesh.scale.setScalar(lerp(1, .1, u)); m.mesh.visible = t < 1.12; m.pose({ expr: 'shock', armL: 2.5, armR: 2.5, armLen: 120, look: -1, shadow: t < .7 });
      gp.redraw(t - 1.12); gp.mesh.visible = t > 1.12; z.pose({ expr: t < 1.12 ? 'smug' : 'happy', mouthOpen: t > .5 && t < 1.15 ? 1 : 0, belly: t > 1.12, armL: t > 1.4 ? .6 : .3, armR: t > 1.4 ? .6 : .3, look: 1, bob: .5 }); };
    return b; } },
  // 8 HIGH ANGLE: Zeus pats his belly, problem solved? then the double-take
  { t0: 15.27, t1: 17.29, name: 'high angle: problem solved?', motionAmt: .2, whipOut: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = true;
    const c = P(b, 'throneHigh', [[0, [0, 7.6, 6.4], [0, .6, -.5]], [2.02, [-.3, 6.6, 5.4], [0, .7, -.3]]], { margin: 1.9 });
    const z = ZEUS(b.scene); at(z.mesh, 0, 0, 0); b.heroes.push(z);
    const q = burst(b, '?!', '#ffd23f', .9, 3.9, 0, .7, .12, 300);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 3]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); q.redraw(t - 1.15); q.mesh.visible = t > 1.15; z.pose({ expr: t > 1.15 ? 'worried' : 'happy', belly: true, armL: .5 + (t < 1.1 ? Math.abs(Math.sin(t * 8)) * .25 : 0), armR: .5, lookY: -1, bob: .5 }); };
    return b; } },
  // 9 DOLLY IN: the worst headache in history (stay 3.3+ from the face)
  { t0: 17.29, t1: 19.92, name: 'dolly: the headache', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'throne', [[0, [.3, 2.5, 6.4], [0, 2.3, 0]], [2.63, [.1, 2.5, 5.6], [0, 2.4, 0]]], { fov: 46, margin: 2.0, blur: 4 });
    const z = ZEUS(b.scene); at(z.mesh, 0, 0, 0); b.heroes.push(z);
    const st = new Bill(b.scene, 500, 220, 1.6, painStars, { center: true, order: 5 }); at(st.mesh, 0, 3.75, 0); b.bills.push(st);
    const th = new Bill(b.scene, 500, 400, 2.0, throb, { center: true, order: 4, depthWrite: false }); at(th.mesh, 0, 2.95, -.05); b.bills.push(th);
    motes(b, 'dust', [-2, 2, 0, 5, -1, 3]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { c(b.camera, t); st.redraw(t); th.redraw(t); z.pose({ expr: 'squeeze', armL: 2.5, armR: 2.5, armLen: 170, lean: Math.sin(t * 6) * .05, bob: .3 }); };
    return b; } },
  // 10 CRANE DOWN: storm over Olympus, lightning, tiny Zeus holding his head
  { t0: 19.92, t1: 21.14, name: 'storm: olympus shook', motionAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'storm', [[0, [0, 5.0, 9.4], [0, 4.0, 0]], [1.22, [-.3, 2.6, 8.0], [0, 2.0, 0]]], { fov: 52, margin: 2.2 });
    const z = ZEUS(b.scene); at(z.mesh, .3, 0, .4); b.heroes.push(z);
    const bm = burst(b, 'BOOM!', '#bfe0ff', -.9, 4.6, -.4, 1.0, -.12, 520);
    motes(b, 'frost', [-4, 4, 0, 7, -2, 5]);
    finish(b, STORM); ground(b, STORM, 0);
    b.update = (t) => { c(b.camera, t); bm.redraw(t - .5); bm.mesh.visible = t > .5; z.pose({ expr: 'squeeze', armL: 2.5, armR: 2.5, armLen: 170, lean: Math.sin(t * 7) * .06, bob: .3 }); };
    return b; } },
  // 11 SIDE TRUCK in the forge: Hephaestus grabs his axe
  { t0: 21.14, t1: 22.77, name: 'forge: hephaestus', motionAmt: .25, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forge', [[0, [-1.0, 2.3, 5.6], [-.3, 2.1, 0]], [1.63, [.8, 2.3, 5.2], [.3, 2.1, 0]]], { margin: 2.2 });
    const hp = HEPH(b.scene); at(hp.mesh, 0, 0, .2); b.heroes.push(hp);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 5]);
    finish(b, FORGE); ground(b, FORGE, .07); shafts(b, c, 0xffb070, 2, 7, .22);
    b.update = (t) => { c(b.camera, t); animFg(b, t); hp.pose({ expr: t > .6 ? 'smug' : 'determined', item: 'axe', armR: lerp(.5, 2.35, ss(.2, .7, t)), armLen: 170, armL: .4, axeAng: lerp(.9, .2, ss(.2, .7, t)), look: 1, bob: .5 }); };
    return b; } },
  // 12 TOP-DOWN INSERT: the axe on the workbench, glint
  { t0: 22.77, t1: 24.42, name: 'insert: the axe', motionAmt: .15, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'anvil', [[0, [0, 2.5, 7.2], [0, 2.4, 0]], [1.65, [.15, 2.3, 5.6], [.05, 2.25, 0]]], { fov: 46, margin: 1.6 });
    const gl = new Bill(b.scene, 300, 300, 1.4, (g, w, h, t) => { const u = ss(.3, 1.0, t); if (u <= 0 || u >= 1) return; g.save(); g.translate(w / 2, h / 2); g.rotate(u * 3); g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, -140); g.lineTo(18, 0); g.lineTo(0, 140); } g.fill(); g.restore(); }, { center: true, order: 6, depthWrite: false }); b.bills.push(gl);
    const p = onPlate(b, .66, .27, 1.0); at(gl.mesh, p.x, p.y, p.z);
    motes(b, 'embers', [-2, 2, 0, 5, 0, 5]);
    finish(b, FORGE);
    b.update = (t) => { c(b.camera, t); gl.redraw(t); };
    return b; } },
  // 13 SPEED RAMP: hold on the raised axe... then rush in: CRACK!
  { t0: 24.42, t1: 26.30, name: 'one swing: crack', motionAmt: .25, dutch: .14, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'throne', [[0, [.3, 1.0, 9.0], [.1, 3.0, 0]], [.95, [.28, 1.0, 8.7], [.1, 3.1, 0]], [1.25, [.05, 1.6, 6.8], [0, 2.8, 0]], [1.88, [0, 1.7, 6.5], [0, 2.8, 0]]], { fov: 54, margin: 2.6 });
    const z = ZEUS(b.scene, 3.5); at(z.mesh, -.6, 0, .3); b.heroes.push(z);
    const hp = HEPH(b.scene, 3.5); at(hp.mesh, .7, 0, -.4); b.heroes.push(hp);
    const cr = burst(b, 'CRACK!', '#ffd23f', -.2, 4.7, .6, 1.0, -.14, 600);
    motes(b, 'dust', [-3, 3, 0, 7, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); const sw = ss(.95, 1.1, t); cr.redraw(t - 1.1); cr.mesh.visible = t > 1.1; hp.pose({ expr: 'determined', item: 'axe', armR: lerp(2.35, 1.7, sw), armLen: 170, armL: .4, axeAng: lerp(.2, -1.1, sw), look: -1 }); z.pose({ expr: t > 1.1 ? 'shock' : 'squeeze', armL: 2.5, armR: 2.5, armLen: 170, look: 1, bob: .3 }); };
    return b; } },
  // 14 PULL OUT: Athena roars her war cry, Zeus dazed, Hephaestus gasps
  { t0: 26.30, t1: 28.48, name: 'athena war cry', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'throne', [[0, [.1, 2.3, 4.8], [.1, 2.1, 0]], [2.18, [-.2, 2.7, 8.4], [0, 2.3, -.5]]], { margin: 2.3 });
    const a = ATH(b.scene); at(a.mesh, .1, 0, .4); b.heroes.push(a);
    const z = ZEUS(b.scene); at(z.mesh, -1.7, 0, -.7); b.heroes.push(z);
    const hp = HEPH(b.scene); at(hp.mesh, 1.9, 0, -.8); b.heroes.push(hp);
    const cry = burst(b, 'AAAAH!', '#ff7a3a', .1, 3.6, .3, .6, -.06, 600);
    const st = new Bill(b.scene, 500, 220, 1.3, painStars, { center: true, order: 5 }); at(st.mesh, -1.7, 3.9, -.7); b.bills.push(st);
    motes(b, 'sparkle', [-4, 4, 0, 7, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 3, 7, .26);
    b.update = (t) => { c(b.camera, t); animFg(b, t); cry.redraw(t); st.redraw(t); a.pose({ expr: 'determined', shout: true, armR: 2.6, armL: .7, spearAng: .15, bob: .8 }); z.pose({ expr: 'squeeze', bandage: true, armL: .3, armR: 2.6, armLen: 130, look: 1, lean: Math.sin(t * 3) * .06 }); hp.pose({ expr: 'shock', item: 'axe', armR: .6, armL: 2.4, armLen: 130, axeAng: .5, look: -1, lean: -.06 }); };
    return b; } },
  // 15 OVER THE SHOULDER: Athena near camera, push past her to the sun, which stops dead
  { t0: 28.48, t1: 30.93, name: 'the sun stopped', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'terrace', [[0, [-.5, 2.2, 6.4], [-.1, 2.6, -4]], [2.45, [-.1, 2.7, 5.6], [.3, 4.9, -4]]], { margin: 2.1 });
    const sf = new Bill(b.scene, 400, 400, 2.6, sunFace, { center: true, order: 3, depthWrite: false }); at(sf.mesh, .35, 5.6, -5); b.bills.push(sf);
    const a = ATH(b.scene); at(a.mesh, -.75, 0, 1.6); b.heroes.push(a);
    const stp = burst(b, 'STOP!', '#ffd23f', 1.3, 6.9, -5, 1.1, .1, 500);
    motes(b, 'sparkle', [-4, 4, 0, 7, -3, 4]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xffe6a0, 3, 8, .26);
    b.update = (t) => { c(b.camera, t); sf.redraw(t); stp.redraw(t - 1.4); stp.mesh.visible = t > 1.4; a.pose({ expr: 'determined', shout: true, armR: 2.7, armL: .7, spearAng: .3, look: 1, lookY: -1 }); };
    return b; } },
  // 16 DOLLY IN: goddess of wisdom, owl lands on her shoulder
  { t0: 30.93, t1: 32.42, name: 'goddess of wisdom', motionAmt: .2, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'terrace', [[0, [.4, 2.3, 5.6], [.2, 2.1, 0]], [1.49, [.3, 2.2, 4.2], [.2, 2.1, 0]]], { fov: 46, margin: 1.9, blur: 5 });
    const a = ATH(b.scene); at(a.mesh, 0, 0, 0); b.heroes.push(a);
    const sp = new Bill(b.scene, 500, 600, 2.6, sparkles, { center: true, order: 4, depthWrite: false }); at(sp.mesh, 0, 2.2, .3); b.bills.push(sp);
    motes(b, 'sparkle', [-2, 2, 0, 5, -1, 3]);
    finish(b, SUN); ground(b, SUN, 0);
    b.update = (t) => { c(b.camera, t); sp.redraw(t); a.pose({ expr: 'smug', owl: true, armR: 1.0, armL: .6, look: 0, bob: .4 }); };
    return b; } },
  // 17 ARC: around bandaged Zeus and his brand-new daughter
  { t0: 32.42, t1: 35.05, name: 'arc: zeus and athena', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'throne', [[0, [1.9, 2.5, 6.6], [0, 2.2, 0]], [2.63, [-1.7, 2.5, 6.8], [0, 2.2, 0]]], { margin: 2.4 });
    const z = ZEUS(b.scene); at(z.mesh, -.75, 0, 0); b.heroes.push(z);
    const a = ATH(b.scene); at(a.mesh, .8, 0, .1); b.heroes.push(a);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 3, 7, .24);
    b.update = (t) => { c(b.camera, t); z.pose({ expr: t > 1.9 ? 'worried' : 'happy', bandage: true, belly: true, armL: .3, armR: .6, look: 1 }); a.pose({ expr: 'smug', owl: true, armR: 1.0, armL: .6, look: -1 }); };
    return b; } },
  // 18 FINALE: arc + pull out wide; Zeus rubs his belly and his head
  { t0: 35.05, t1: E, name: 'finale: beat the prophecy?', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'throne', [[0, [-1.0, 2.2, 4.8], [-.4, 2.0, 0]], [1.8, [0, 2.4, 6.2], [-.1, 2.2, 0]], [4.65, [.8, 3.2, 10.0], [0, 2.6, -1]]], { margin: 2.3 });
    const z = ZEUS(b.scene); at(z.mesh, -.5, 0, .2); b.heroes.push(z);
    const a = ATH(b.scene); at(a.mesh, 1.2, 0, -.2); b.heroes.push(a);
    const hp = HEPH(b.scene); at(hp.mesh, -2.4, 0, -.8); b.heroes.push(hp);
    const q = burst(b, '?', '#ffd23f', -.5, 4.1, .2, .7, .1, 300);
    motes(b, 'sparkle', [-4, 4, 0, 7, -3, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 3, 7, .26);
    b.update = (t) => { c(b.camera, t); animFg(b, t); q.redraw(t - 2.3); q.mesh.visible = t > 2.3; z.pose({ expr: t > 2.3 ? 'worried' : 'smug', bandage: true, belly: true, armL: 2.5, armLen: 170, armR: .6 + Math.abs(Math.sin(t * 5)) * .2, look: 1 }); a.pose({ expr: 'smug', owl: true, armR: 1.0, armL: .6, look: -1 }); hp.pose({ expr: 'happy', item: 'axe', armR: .6, armL: .3, axeAng: .4, look: 1 }); };
    return b; } },
];

const PUNCH = [[3.78, .93], [7.18, .92], [12.18, .92], [14.66, .9], [16.68, .92], [20.58, .9], [25.53, .88], [29.89, .9], [34.68, .93], [38.23, .92]];
applyPunch(shots, PUNCH);
shots.forEach(sh => { const bld = sh.build; sh.build = function () { const b = bld.call(this); const up = b.update; b.update = (t) => { FILM.tiltBills = false; up(t); }; return b; }; });
FILM.fadeIn = false;
buildFilm(shots, E);
const LOOKS = [[0.8, 0.08, '255,246,210', 0.2, 0], [0.5, 0.05, '255,246,210', 0.2, 0], [0.5, 0.08, '255,246,210', 0.22, 0], [0.7, 0.1, '255,220,160', 0.2, 0], [0.8, 0.08, '255,240,190', 0.2, 0], [0.7, 0.08, '255,246,210', 0.18, 0], [0.8, 0.08, '255,240,190', 0.2, 0], [0.5, 0.1, '255,246,210', 0.18, 0], [0.6, 0.08, '255,246,210', 0.2, 0], [0.7, 0.05, '190,190,255', 0.24, 0], [0.75, 0.35, '255,170,80', 0.26, 1], [0.6, 0.15, '255,170,80', 0.22, 1], [0.5, 0.05, '255,246,210', 0.2, 0], [0.5, 0.08, '255,246,210', 0.22, 0], [0.52, 0.12, '255,230,150', 0.28, 0], [0.55, 0.1, '255,230,150', 0.22, 0], [0.7, 0.08, '255,246,210', 0.2, 0], [0.7, 0.08, '255,246,210', 0.2, 0]];
FILM.post = looksPost(shots, LOOKS, (g, t) => {
  [[20.30, .5], [20.75, .35]].forEach(([a, k]) => { if (t > a && t < a + .22) { g.fillStyle = `rgba(220,225,255,${k * (1 - ss(a, a + .22, t))})`; g.fillRect(0, 0, W, H); } }); // lightning
  if (t > 25.50 && t < 25.95) { g.fillStyle = `rgba(255,255,255,${.85 * (1 - ss(25.5, 25.95, t))})`; g.fillRect(0, 0, W, H); } // CRACK
  if (t > 4.30 && t < 4.6) { g.fillStyle = `rgba(255,250,220,${.6 * (1 - ss(4.3, 4.6, t))})`; g.fillRect(0, 0, W, H); } // POP
});
ready();
