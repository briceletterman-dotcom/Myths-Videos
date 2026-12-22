// The Monkey King and the Buddha's palm (Journey to the West, ch. 7). V11 style via kit11.js (helpers copied from thor11.js).
import { THREE, at, shade, INK, SKIN, Bill, Hero, drawHero as drawHeroM, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { softShadow, setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, rackPlate, WARM, COOL, SUN, DAY, onPlate, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['heaven', 'heavenLow', 'heavenHigh', 'sky', 'pillars', 'pillarsLow', 'palm', 'pillarClose', 'mountain'].map(k => [k, `/plates/monkey/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/monkey.words.json')).json();
VO.env = await (await fetch('/data/monkey.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', FUR = '#9a6232', FURD = '#6a3f1c', PEACH = '#f4c9a0', BGOLD = '#f4c65a', ROBE = '#e8742a';

// ---------- costumes ----------
function staff(g, x, y, ang, len = 520) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'butt'; g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(0, -len / 2); g.lineTo(0, len / 2); g.stroke(); g.strokeStyle = '#c8302a'; g.lineWidth = 20; g.stroke();
  [-1, 1].forEach(s => { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-17, s > 0 ? len / 2 - 70 : -len / 2, 34, 70, 6); g.fill(); g.stroke(); }); g.restore(); }
function brush(g, x, y, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 20); g.lineTo(0, -150); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 10; g.stroke(); g.fillStyle = '#1a1a1e'; g.beginPath(); g.moveTo(-14, -150); g.quadraticCurveTo(0, -215, 14, -150); g.closePath(); g.fill(); g.restore(); }
const cosMonkey = {
  body: '#f2b33a', sleeve: '#f2b33a', sleeveFrac: .5, cuff: '#c8302a', leg: FUR, arm: FUR, pant: '#c8302a', pantFrac: .55, shoe: '#2a1a10',
  back(g, cx, t) { g.strokeStyle = INK; g.lineWidth = 30; g.lineCap = 'round'; const w = Math.sin(t * 3) * 30; g.beginPath(); g.moveTo(cx + 60, 820); g.bezierCurveTo(cx + 260, 840, cx + 280 + w, 600, cx + 190 + w, 520); g.quadraticCurveTo(cx + 140 + w, 480, cx + 170 + w, 450); g.stroke(); g.strokeStyle = FUR; g.lineWidth = 18; g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = '#f2b33a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#c8302a'; g.beginPath(); g.moveTo(cx - 80, cy - 160); g.lineTo(cx, cy - 40); g.lineTo(cx + 80, cy - 160); g.closePath(); g.fill(); g.fillStyle = FUR; g.beginPath(); g.moveTo(cx - 40, cy - 160); g.lineTo(cx, cy - 100); g.lineTo(cx + 40, cy - 160); g.fill(); g.fillStyle = '#c8302a'; g.fillRect(cx - 140, cy + 40, 280, 40); g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy + 60, 22, 0, 7); g.fill(); g.stroke(); },
  overTorso(g, cx, cy) { // tiger-skin kilt
    g.fillStyle = '#f28a1e'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 120, cy + 80); g.lineTo(cx + 120, cy + 80); g.lineTo(cx + 150, cy + 220); for (let k = 0; k <= 6; k++) g.lineTo(cx + 150 - k * 50, cy + 220 + (k % 2 ? 26 : 0)); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#2a1a10'; for (let k = 0; k < 5; k++) { const x = cx - 100 + k * 50; g.beginPath(); g.moveTo(x, cy + 90); g.quadraticCurveTo(x + 18, cy + 140, x + 4, cy + 200); g.lineTo(x + 14, cy + 200); g.quadraticCurveTo(x + 30, cy + 140, x + 12, cy + 90); g.fill(); } },
  behindHead(g, hx, hy) { [-1, 1].forEach(s => { g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(hx + s * 150, hy + 10, 56, 0, 7); g.fill(); g.stroke(); g.fillStyle = PEACH; g.beginPath(); g.arc(hx + s * 150, hy + 12, 30, 0, 7); g.fill(); }); },
  head(g, hx, hy, t) {
    // fur sideburns + chin tuft
    g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 136, hy - 30); for (let k = 0; k < 5; k++) g.lineTo(hx + s * (100 + (k % 2) * 22), hy + 10 + k * 26); g.lineTo(hx + s * 112, hy + 150); g.quadraticCurveTo(hx + s * 140, hy + 60, hx + s * 136, hy - 30); g.fill(); g.stroke(); });
    g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 138, hy - 120); g.lineTo(hx + 138, hy - 120); g.quadraticCurveTo(hx + 128, hy - 70, hx + 104, hy - 58); g.quadraticCurveTo(hx + 50, hy - 62, hx, hy - 80); g.quadraticCurveTo(hx - 50, hy - 62, hx - 104, hy - 58); g.quadraticCurveTo(hx - 128, hy - 70, hx - 138, hy - 120); g.fill(); g.stroke();
    // golden circlet (the headband)
    g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(hx - 140, hy - 112, 280, 30, 12); g.fill(); g.stroke();
    [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 142, hy - 97, 18, 0, 7); g.fill(); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(hx + s * 150, hy - 110); g.quadraticCurveTo(hx + s * 185, hy - 150, hx + s * 170, hy - 185); g.stroke(); g.lineWidth = 6; });
  },
  prop(g, x, y, a, t, st) { if (st.item === 'staff') staff(g, x, y, st.staffAng ?? -.3); if (st.item === 'brush') brush(g, x, y, st.brushAng ?? -.5); if (st.item === 'peach') { g.fillStyle = '#ff9a8a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(x, y - 10, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#3f9a48'; g.beginPath(); g.ellipse(x + 20, y - 46, 18, 9, -.5, 0, 7); g.fill(); g.stroke(); } },
};
const cosJade = { body: '#f2c14e', sleeve: '#f2c14e', sleeveFrac: .95, cuff: '#c8302a', leg: SKIN, arm: SKIN, shoe: '#2a1a10',
  torso(g, cx, cy) { g.fillStyle = '#f2c14e'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = '#c8302a'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 60, cy - 100); g.bezierCurveTo(cx + 60, cy - 120, cx - 60, cy, cx + 40, cy + 20); g.stroke(); g.fillStyle = '#c8302a'; g.fillRect(cx - 140, cy + 50, 280, 30); },
  overTorso(g, cx, cy) { g.fillStyle = '#f2c14e'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 110, cy + 80); g.lineTo(cx + 110, cy + 80); g.lineTo(cx + 160, cy + 290); g.quadraticCurveTo(cx, cy + 310, cx - 160, cy + 290); g.closePath(); g.fill(); g.stroke(); },
  head(g, hx, hy) { g.fillStyle = '#1a1a1e'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 60, hy + 100); g.quadraticCurveTo(hx, hy + 250, hx + 60, hy + 100); g.quadraticCurveTo(hx, hy + 140, hx - 60, hy + 100); g.fill(); // thin beard
    g.fillStyle = '#1a1a1e'; g.beginPath(); g.roundRect(hx - 60, hy - 190, 120, 90, 10); g.fill(); g.stroke(); g.fillStyle = '#f2c14e'; g.beginPath(); g.roundRect(hx - 175, hy - 205, 350, 26, 8); g.fill(); g.stroke();
    for (let k = 0; k < 6; k++) { const x = hx - 160 + k * 64; g.strokeStyle = '#c8302a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, hy - 180); g.lineTo(x, hy - 110); g.stroke(); g.fillStyle = k % 2 ? '#5ab8e8' : '#c8302a'; for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(x, hy - 170 + j * 24, 7, 0, 7); g.fill(); } } } };
const cosSoldier = { body: '#8d9aa8', sleeve: '#5d6a78', sleeveFrac: .6, cuff: GOLD, pant: '#3a2a4a', pantFrac: .9, shoe: '#2a1a10', leg: SKIN, arm: SKIN,
  torso(g, cx, cy) { g.fillStyle = '#8d9aa8'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = '#5d6a78'; g.lineWidth = 3; for (let y = cy - 140; y < cy + 160; y += 26) { g.beginPath(); g.moveTo(cx - 140, y); g.lineTo(cx + 140, y); g.stroke(); } g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy - 40, 40, 0, 7); g.fill(); g.stroke(); },
  head(g, hx, hy) { g.fillStyle = '#8d9aa8'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 135, hy - 60); g.quadraticCurveTo(hx - 130, hy - 210, hx, hy - 212); g.quadraticCurveTo(hx + 130, hy - 210, hx + 135, hy - 60); g.closePath(); g.fill(); g.stroke(); g.fillStyle = GOLD; g.beginPath(); g.roundRect(hx - 140, hy - 86, 280, 28, 10); g.fill(); g.stroke();
    g.fillStyle = '#c8302a'; g.beginPath(); g.moveTo(hx - 20, hy - 210); g.quadraticCurveTo(hx - 60, hy - 330, hx + 40, hy - 320); g.quadraticCurveTo(hx + 10, hy - 260, hx + 20, hy - 210); g.closePath(); g.fill(); g.stroke(); },
  prop(g, x, y, a, t, st) { g.save(); g.translate(x, y); g.rotate(st.spearAng ?? .1); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 120); g.lineTo(0, -360); g.stroke(); g.strokeStyle = '#8a5a30'; g.lineWidth = 9; g.stroke(); g.fillStyle = '#d8e0e8'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-22, -360); g.lineTo(0, -450); g.lineTo(22, -360); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#c8302a'; g.beginPath(); g.ellipse(0, -350, 26, 14, 0, 0, 7); g.fill(); g.restore(); } };
function mk(scene, cos, hair, h = 3.2) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const MK = (s, h = 3.2) => mk(s, cosMonkey, FUR, h);

// ---------- the Buddha (giant, seated on a lotus) ----------
function hand(g, x, y, ang, sc = 1, o = {}) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.lineJoin = 'round'; g.fillStyle = BGOLD; g.strokeStyle = INK; g.lineWidth = 8;
  [[-54, -150, 26, 70], [-18, -175, 26, 85], [18, -170, 26, 82], [52, -145, 24, 66]].forEach(([fx, fy, rx, ry]) => { g.beginPath(); g.ellipse(fx, fy, rx, ry, 0, 0, 7); g.fill(); g.stroke(); });
  g.beginPath(); g.ellipse(88, -40, 24, 58, .7, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, -40, 90, 95, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(150,90,20,.5)'; g.lineWidth = 4; g.beginPath(); g.arc(-10, -30, 50, .3, 2.4); g.stroke();
  if (o.writing) { g.save(); g.translate(-18, -175); g.rotate(-Math.PI / 2); g.font = '700 22px Fredoka'; g.fillStyle = '#1a1a1e'; g.textAlign = 'center'; g.fillText('GREAT SAGE', 0, -4); g.fillText('WAS HERE', 0, 18); g.restore(); }
  g.restore(); }
function buddhaArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.lineJoin = 'round'; g.lineCap = 'round';
  // halo + aura
  const hy = -930; const gl = g.createRadialGradient(0, hy, 120, 0, hy, 430); gl.addColorStop(0, 'rgba(255,240,170,.9)'); gl.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gl; g.fillRect(-450, hy - 450, 900, 900);
  g.fillStyle = '#ffd86a'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(0, hy, 285, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#e8a83a'; g.lineWidth = 6; g.beginPath(); g.arc(0, hy, 240, 0, 7); g.stroke();
  g.save(); g.rotate(0); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2 + t * .15; g.strokeStyle = 'rgba(255,250,210,.7)'; g.lineWidth = 6; g.beginPath(); g.moveTo(Math.cos(a) * 250, hy + Math.sin(a) * 250); g.lineTo(Math.cos(a) * 280, hy + Math.sin(a) * 280); g.stroke(); } g.restore();
  // lotus
  for (let k = -4; k <= 4; k++) { g.fillStyle = k % 2 ? '#ff9ab8' : '#ffb8cc'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(k * 90 - 60, -20); g.quadraticCurveTo(k * 92, -190 + Math.abs(k) * 12, k * 90 + 60, -20); g.closePath(); g.fill(); g.stroke(); }
  // crossed legs (robe)
  g.fillStyle = ROBE; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(0, -220, 390, 120, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = shade(ROBE, .75); g.lineWidth = 6; [-200, -60, 90, 230].forEach(x => { g.beginPath(); g.moveTo(x, -300); g.quadraticCurveTo(x + 30, -230, x - 10, -130); g.stroke(); });
  // torso
  g.fillStyle = ROBE; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(-200, -300); g.quadraticCurveTo(-240, -560, -170, -760); g.quadraticCurveTo(0, -800, 170, -760); g.quadraticCurveTo(240, -560, 200, -300); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = BGOLD; g.beginPath(); g.moveTo(-120, -770); g.quadraticCurveTo(0, -790, 120, -770); g.quadraticCurveTo(60, -640, 0, -620); g.quadraticCurveTo(-60, -640, -120, -770); g.fill(); g.stroke();
  g.strokeStyle = '#c85a1a'; g.lineWidth = 16; g.beginPath(); g.moveTo(-180, -740); g.quadraticCurveTo(40, -560, 200, -330); g.stroke();
  // arms: right raised palm-out, left held out palm-up
  const rU = o.raise ?? 0, lP = o.palm ?? 0;
  const arm = (sx, sy, ex, ey) => { g.strokeStyle = INK; g.lineWidth = 96; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = ROBE; g.lineWidth = 80; g.stroke(); };
  const rex = lerp(150, 320, rU), rey = lerp(-380, -900, rU); arm(185, -700, rex, rey); if (rU > .25) hand(g, rex, rey + 40, lerp(2.6, -.15, rU), 1.15, { writing: o.writing }); else { g.fillStyle = BGOLD; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(rex, rey, 70, 50, 0, 0, 7); g.fill(); g.stroke(); }
  const lex = lerp(-150, -340, lP), ley = lerp(-380, -470, lP); arm(-185, -700, lex, ley); if (lP > .2) hand(g, lex - 30, ley + 30, -1.9, 1.1); else { g.fillStyle = BGOLD; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(lex, ley, 70, 50, 0, 0, 7); g.fill(); g.stroke(); }
  // head
  g.fillStyle = BGOLD; g.strokeStyle = INK; g.lineWidth = 10; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(s * 165, hy + 60, 34, 95, 0, 0, 7); g.fill(); g.stroke(); });
  g.beginPath(); g.ellipse(0, hy, 165, 180, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = 'rgba(150,90,20,.16)'; g.beginPath(); g.ellipse(70, hy + 20, 70, 150, 0, 0, 7); g.fill();
  // hair curls + ushnisha
  g.fillStyle = '#2a3a6a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-168, hy - 20); g.quadraticCurveTo(-170, hy - 190, 0, hy - 195); g.quadraticCurveTo(170, hy - 190, 168, hy - 20); g.quadraticCurveTo(0, hy - 110, -168, hy - 20); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(0, hy - 200, 80, 66, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#3e5290'; for (let i = 0; i < 26; i++) { const a = Math.PI * (1.08 + (i % 13) / 13 * .84), r = i < 13 ? 150 : 110; g.beginPath(); g.arc(Math.cos(a) * r, hy - 40 + Math.sin(a) * r * .9, 14, 0, 7); g.fill(); }
  // serene face
  const ex = o.expr || 'calm';
  g.strokeStyle = INK; g.lineWidth = 9; [-1, 1].forEach(s => { const x = s * 58, y = hy + 10; if (ex === 'open') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 26, 20, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x + (o.look || 0) * 8, y + 2, 10, 0, 7); g.fill(); } else { g.beginPath(); g.arc(x, y - 6, 26, .25 * Math.PI, .75 * Math.PI); g.stroke(); } g.lineWidth = 7; g.beginPath(); g.arc(x, y - 30, 34, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke(); g.lineWidth = 9; });
  g.fillStyle = '#e8483a'; g.beginPath(); g.arc(0, hy - 50, 11, 0, 7); g.fill();
  g.strokeStyle = shade(BGOLD, .7); g.lineWidth = 6; g.beginPath(); g.moveTo(-8, hy + 30); g.quadraticCurveTo(-18, hy + 70, 4, hy + 76); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-44, hy + 108); g.quadraticCurveTo(0, hy + 136 + (o.smile || 0) * 10, 44, hy + 108); g.stroke();
  g.restore();
}
function buddha(b, worldH, opts, x, z) { const bb = new Bill(b.scene, 900, 1300, worldH, (g, w, h, t) => buddhaArt(g, w, h, t, opts()), { fog: true }); at(bb.mesh, x, 0, z); bb.isGiant = true; bb.wH = worldH; b.bills.push(bb); return bb; }

// ---------- props ----------
// the monkey pinned under the mountain: drawn in one canvas so the rocks always cover his body
function trappedArt(g, w, h, t, st) { g.save(); g.translate(w / 2 - 175, 40); g.scale(.55, .55); drawHeroM(g, { hair: FUR, ...st }, cosMonkey, t); g.restore(); g.save(); g.translate(0, h - 500); rocksArt(g, w, 500); g.restore(); }
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function cloudArt(g, w, h, t) { const gl = g.createRadialGradient(w / 2, h * .6, 20, w / 2, h * .6, w / 2); gl.addColorStop(0, 'rgba(255,240,180,.5)'); gl.addColorStop(1, 'rgba(255,240,180,0)'); g.fillStyle = gl; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fffaf0'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); [[-230, 30, 70], [-120, -10, 95], [10, -30, 110], [140, -5, 95], [240, 30, 70], [0, 50, 120]].forEach(([dx, dy, r]) => { g.moveTo(w / 2 + dx + r, h * .6 + dy); g.arc(w / 2 + dx, h * .6 + dy, r, 0, 7); }); g.fill(); g.stroke(); g.fillStyle = '#fffaf0'; g.beginPath(); [[-230, 30, 62], [-120, -10, 87], [10, -30, 102], [140, -5, 87], [240, 30, 62], [0, 50, 112]].forEach(([dx, dy, r]) => { g.moveTo(w / 2 + dx + r, h * .6 + dy); g.arc(w / 2 + dx, h * .6 + dy, r, 0, 7); }); g.fill();
  g.fillStyle = 'rgba(255,214,120,.6)'; g.beginPath(); g.ellipse(w / 2, h * .6 + 80, 260, 30, 0, 0, 7); g.fill(); }
function speedLines(g, w, h, t, dir = 1) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineCap = 'round'; for (let i = 0; i < 22; i++) { const y = (i * 137) % h, len = 120 + (i * 53) % 220, x = ((i * 211 - t * 2600 * dir) % (w + 400) + w + 400) % (w + 400) - 200; g.lineWidth = 4 + i % 4 * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + len * dir, y); g.stroke(); } }
function rocksArt(g, w, h) { g.lineJoin = 'round'; [[150, 330, 170, '#8a6a4a'], [420, 300, 200, '#7a5a3e'], [700, 340, 170, '#8a6a4a'], [300, 420, 160, '#6a4a30'], [580, 430, 170, '#6a4a30']].forEach(([x, y, r, c]) => { g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(x - r, h); g.quadraticCurveTo(x - r * 1.05, y - r * .4, x - r * .3, y - r * .7); g.quadraticCurveTo(x + r * .4, y - r * .95, x + r, y - r * .1); g.quadraticCurveTo(x + r * 1.1, y + r * .5, x + r * .9, h); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = 'rgba(30,18,8,.4)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - r * .2, y - r * .5); g.quadraticCurveTo(x, y, x - r * .3, y + r * .5); g.stroke(); });
  g.fillStyle = '#3f9a48'; g.strokeStyle = INK; g.lineWidth = 5; [[120, 250], [560, 230], [800, 300]].forEach(([x, y]) => { for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(x + k * 14, y, 7, 26, k * .3, 0, 7); g.fill(); g.stroke(); } }); }
function graffiti(g, w, h, t, k) { g.save(); g.translate(w / 2, h / 2); g.rotate(-.06); g.font = '700 74px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; const lines = ['GREAT SAGE', 'WAS HERE!']; const total = lines.join('').length; let n = Math.floor(k * total);
  lines.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, Math.min(ln.length, n))); n -= ln.length; g.fillStyle = '#1a1a1e'; g.fillText(s, 0, (i - .5) * 92); }); g.restore(); }
function puddle(g, w, h, t, k) { if (k <= 0) return; g.fillStyle = 'rgba(250,220,60,.85)'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(w / 2, h / 2, w * .45 * k, h * .4 * k, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(w / 2 - w * .15 * k, h / 2 - 4, w * .1 * k, h * .1 * k, 0, 0, 7); g.fill(); }
function stink(g, w, h, t) { g.strokeStyle = '#9acd32'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const x = 90 + i * 110, u = (t * .8 + i / 3) % 1; g.globalAlpha = 1 - u; g.beginPath(); for (let k = 0; k <= 10; k++) { const y = h - 20 - k * 26 - u * 60; g.lineTo(x + Math.sin(k * .9 + t * 4) * 22, y); } g.stroke(); } g.globalAlpha = 1; }
function finger(g, w, h, t) { g.save(); g.translate(w / 2, h); g.lineJoin = 'round'; g.fillStyle = BGOLD; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-170, 0); g.lineTo(-170, -1000); g.quadraticCurveTo(-170, -1200, 0, -1210); g.quadraticCurveTo(170, -1200, 170, -1000); g.lineTo(170, 0); g.fill(); g.stroke();
  g.fillStyle = '#ffe6a8'; g.beginPath(); g.ellipse(-60, -880, 50, 220, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(150,90,20,.55)'; g.lineWidth = 7; [-640, -300].forEach(y => { g.beginPath(); g.moveTo(-120, y); g.quadraticCurveTo(0, y + 30, 120, y); g.stroke(); });
  g.fillStyle = '#fff0d0'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(0, -1060, 110, 90, 0, Math.PI, 0); g.fill(); g.stroke();
  g.save(); g.translate(0, -560); g.rotate(-Math.PI / 2 + .02); g.font = '700 92px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1a1a1e'; g.fillText('GREAT SAGE', 0, -55); g.fillText('WAS HERE!', 0, 55); g.restore(); g.restore(); }

const E = 40.0;
let DARK = 0, FLASH = 0;
const shots = [
  // 1 HOOK: his graffiti on the giant pillar, a guilty puddle, the monkey whistling; pull out
  { t0: 0, t1: 2.83, name: 'hook: graffiti + puddle', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pillars', [[0, [.6, 2.1, 6.0], [.6, 2.2, 0]], [2.83, [.3, 2.7, 9.4], [.4, 2.8, 0]]], { margin: 2.0, dx: -2.6 });
    const gp = onPlate(b, .72, .5, .2); const gr = new Bill(b.scene, 700, 260, 4.2, (g, w, h, t) => graffiti(g, w, h, t, 1), { center: true, order: 1, depthWrite: false }); gr.mesh.position.copy(gp); gr.face = false; gr.mesh.quaternion.copy(b.plate.quaternion); b.bills.push(gr);
    const pd = new Bill(b.scene, 400, 120, .6, (g, w, h, t) => puddle(g, w, h, t, 1), { center: true, order: 1, depthWrite: false }); pd.face = false; pd.mesh.rotation.x = -Math.PI / 2; at(pd.mesh, .95, .02, .2); b.bills.push(pd);
    const m = MK(b.scene); at(m.mesh, .05, 0, .2); b.heroes.push(m);
    const tk = burst(b, 'TINKLE...', '#ffe36a', 1.15, .85, .5, .5, .08, 700);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 4]);
    finish(b, 0xf6ffe8); ground(b, 0xf6ffe8, 0);
    b.update = (t) => { c(b.camera, t); tk.redraw(t); m.pose({ expr: 'smug', armL: 2.75, armR: 2.75, armLen: 115, look: 1, lookY: -.5, bob: .6 }); };
    return b; } },
  // 2 STAKES: 500 years later, only his head pokes out from under the mountain; dolly in
  { t0: 2.83, t1: 5.09, name: 'stakes: trapped under the mountain', motionAmt: .25, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'mountain', [[0, [.6, 2.4, 8.4], [0, 2.4, 0]], [2.26, [.2, 1.9, 5.6], [0, 1.6, 0]]], { margin: 2.1 });
    let mst = {}; const m = { pose: (st) => { mst = st; } }; const tb = new Bill(b.scene, 900, 800, 3.4, (g, w, h, t) => trappedArt(g, w, h, t, mst), { order: 3 }); at(tb.mesh, 0, 0, 0); b.bills.push(tb); b.tb = tb; { const sh = softShadow(b.scene, 2.2, .75); sh.position.set(0, .02, .1); }
    const yr = burst(b, '500 YEARS', '#ffd23f', 0, 3.6, -.2, .75, -.06, 900);
    fgRel(b, c, 'rock', 1, 2.6, .22, 1.4, 9, { reach: .26, at: 2.2 }); motes(b, 'dust', [-3, 3, 0, 6, -2, 5]);
    finish(b, 0xffd8b8); ground(b, 0xffd8b8, 0);
    b.update = (t) => { c(b.camera, t); b.tb.redraw(t); animFg(b, t); yr.redraw(t - .5); yr.mesh.visible = t > .5; m.pose({ expr: 'sad', armL: .2, armR: .2, look: 0, lookY: -1, bob: .2, shadow: false }); };
    return b; } },
  // 3 SIDE TRUCK: the monkey wrecks Heaven, soldiers cower; dutch
  { t0: 5.09, t1: 8.44, name: 'wrecking heaven', motionAmt: .35, dutch: .1, whipOut: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'heaven', [[0, [-1.6, 2.4, 7.0], [-.6, 2.2, 0]], [3.35, [1.2, 2.4, 6.4], [.4, 2.2, 0]]], { margin: 2.2 });
    const m = MK(b.scene, 3.3); at(m.mesh, .1, 0, .2); b.heroes.push(m);
    const s1 = mk(b.scene, cosSoldier, '#1a1a1e', 3.1); at(s1.mesh, -2.1, 0, -.6); b.heroes.push(s1);
    const s2 = mk(b.scene, cosSoldier, '#1a1a1e', 3.1); at(s2.mesh, 2.3, 0, -.7); b.heroes.push(s2);
    const cr = burst(b, 'CRASH!', '#ffd23f', .3, 4.6, -.4, 1.0, .1);
    fgRel(b, c, 'brazier', -1, 2.4, .22, 1.4, 8, { anim: true, reach: .3 }); motes(b, 'dust', [-4, 4, 0, 6, -2, 6]); motes(b, 'sparkle', [-4, 4, 1, 7, -3, 4]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xfff0b0, 3, 7, .26);
    b.update = (t) => { c(b.camera, t); animFg(b, t); cr.redraw(t - .4); cr.mesh.visible = t > .4; const sw = Math.sin(t * 7);
      m.pose({ expr: 'happy', item: 'staff', staffAng: -.3 + sw * .9, armR: 2.2 + sw * .5, armL: 1.2, look: sw > 0 ? 1 : -1, lean: sw * .06 });
      s1.pose({ expr: 'shock', armL: 2.6, armR: 2.6, armLen: 120, item: false, headDx: Math.sin(t * 30) * 8, look: 1, spearAng: .6 }); s2.pose({ expr: 'worried', armL: 2.6, armR: 2.6, armLen: 120, headDx: Math.sin(t * 30 + 1) * 8, look: -1, spearAng: -.5 }); };
    return b; } },
  // 4 LOW ANGLE crane up: the Buddha appears, towering and calm
  { t0: 8.44, t1: 9.98, name: 'low angle: the buddha', motionAmt: .25, build() {
    const b = base({ fov: 56 }); FILM.tiltBills = true;
    const c = P(b, 'heavenLow', [[0, [0, .8, 7.4], [0, 3.6, 0]], [1.54, [-.3, 1.0, 6.6], [0, 5.8, 0]]], { fov: 56, margin: 2.1 });
    const bu = buddha(b, 9.4, () => ({ expr: 'calm', smile: 1 }), 0, -1.6);
    motes(b, 'sparkle', [-4, 4, 0, 10, -3, 5]);
    finish(b, 0xfff4dc); ground(b, 0xfff4dc, 0); shafts(b, c, 0xfff0b0, 3, 7, .3);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); bu.redraw(t); };
    return b; } },
  // 5 WIDE then dolly in: the bet, palm held out; monkey and the Jade Emperor in front
  { t0: 9.98, t1: 12.59, name: 'the bet: leap out of my palm', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'heaven', [[0, [0, 2.4, 11.2], [0, 2.4, 0]], [2.61, [-.3, 2.8, 9.4], [-.3, 2.7, -1]]], { margin: 2.3 });
    const bu = buddha(b, 9.0, () => ({ expr: 'calm', palm: 1, smile: 1 }), .3, -2.6);
    const m = MK(b.scene); at(m.mesh, -1.5, 0, 1.0); b.heroes.push(m);
    const j = mk(b.scene, cosJade, '#1a1a1e', 3.1); at(j.mesh, 1.7, 0, .8); b.heroes.push(j);
    motes(b, 'sparkle', [-4, 4, 0, 9, -3, 5]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xfff0b0, 3, 7, .26);
    b.update = (t) => { c(b.camera, t); bu.redraw(t); m.pose({ expr: 'smug', item: 'staff', staffAng: .2, armR: .5, armL: 2.75, armLen: 120, look: 1, lookY: -1 }); j.pose({ expr: 'worried', armL: 2.7, armR: 2.7, armLen: 115, look: -1, lookY: -1 }); };
    return b; } },
  // 6 REACTION: the monkey laughs (close, not too tight)
  { t0: 12.59, t1: 13.79, name: 'reaction: wukong laughs', motionAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'heaven', [[0, [.3, 2.3, 4.4], [0, 2.1, 0]], [1.2, [.1, 2.2, 3.7], [0, 2.05, 0]]], { fov: 48, margin: 1.9, blur: 3 });
    const m = MK(b.scene, 3.3); at(m.mesh, 0, 0, 0); b.heroes.push(m);
    const ha = [[-.45, 3.35], [.5, 3.5]].map(([x, y], i) => burst(b, 'HA!', '#ffd23f', x, y, -.2, .4, (i - .5) * .4, 400));
    motes(b, 'sparkle', [-2, 2, 0, 5, -1, 3]);
    finish(b, SUN); ground(b, SUN, 0);
    b.update = (t) => { c(b.camera, t); ha.forEach((x, i) => x.redraw(t + i * .25)); m.pose({ expr: 'happy', armL: 2.2 + Math.sin(t * 12) * .3, armR: 2.2 + Math.cos(t * 12) * .3, lean: Math.sin(t * 13) * .1, bob: 1.5, item: false }); };
    return b; } },
  // 7 SIDE: one somersault on his cloud, racing across the sky
  { t0: 13.79, t1: 16.71, name: 'the cloud somersault', motionAmt: .3, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'sky', [[0, [1.8, 2.6, 7.0], [1.0, 2.4, 0]], [2.92, [-1.6, 2.6, 7.0], [-1.0, 2.4, 0]]], { fov: 52, margin: 2.3 });
    const cl = new Bill(b.scene, 700, 320, 1.6, cloudArt, { order: 1 }); b.bills.push(cl);
    const m = MK(b.scene, 3.0); b.heroes.push(m);
    const sp = new Bill(b.scene, 900, 1600, 9, (g, w, h, t) => speedLines(g, w, h, t, 1), { center: true, order: 4, depthWrite: false }); at(sp.mesh, 0, 2.6, -1); b.bills.push(sp);
    const wh = burst(b, 'WHOOSH!', '#9fd8ff', 0, 4.8, -.5, .9, -.1);
    motes(b, 'sparkle', [-4, 4, 0, 6, -2, 4]);
    finish(b, 0xfff0e0);
    b.update = (t) => { c(b.camera, t); cl.redraw(t); sp.redraw(t); wh.redraw(t - .2); const u = ss(0, 2.92, t); const x = lerp(2.2, -2.2, u); const spin = 1 - ss(0, .6, t);
      at(cl.mesh, x, .1, 0); at(m.mesh, x, .55, .05); m.mesh.rotation.z = spin * Math.PI * 2; m.pose({ expr: 'happy', armL: 2.4, armR: 1.6, item: 'staff', staffAng: 1.2, lean: -.12, look: -1, shadow: false }); };
    return b; } },
  // 8 CRANE DOWN from the pillar tops to the monkey, then pull out: five giant pillars
  { t0: 16.71, t1: 19.75, name: 'five giant pillars', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pillars', [[0, [-.5, 4.6, 7.4], [-.4, 5.0, -2]], [1.6, [-.8, 2.4, 6.4], [-.8, 2.0, 0]], [3.04, [-.6, 3.0, 9.0], [-.4, 2.8, 0]]], { margin: 2.2 });
    const m = MK(b.scene, 3.0); at(m.mesh, -1.0, 0, .2); b.heroes.push(m);
    const five = burst(b, 'x5', '#ffd23f', .2, 4.2, -1, 1.2, .1, 400);
    motes(b, 'frost', [-4, 4, 0, 8, -3, 6]);
    finish(b, 0xf0ffe6); ground(b, 0xf0ffe6, 0); shafts(b, c, 0xe6ffd0, 2, 7, .22);
    b.update = (t) => { c(b.camera, t); five.redraw(t - 2.0); five.mesh.visible = t > 2.0; m.pose(t < 1.9 ? { expr: 'shock', armL: .3, armR: .3, lookY: -1 } : { expr: 'happy', armL: 2.6, armR: .3, item: 'staff', staffAng: .1, look: 1, lookY: -1 }); };
    return b; } },
  // 9 TRUCK: he writes his name on the pillar
  { t0: 19.75, t1: 22.50, name: 'writes his name', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pillars', [[0, [-1.1, 2.0, 7.6], [-.8, 2.0, 0]], [2.75, [-.5, 2.1, 7.1], [-.6, 2.05, 0]]], { margin: 2.2, dx: -5.2 });
    const gp = onPlate(b, .72, .5, .2); const gr = new Bill(b.scene, 700, 260, 4.2, (g, w, h, t) => graffiti(g, w, h, t, ss(.3, 2.4, t)), { center: true, order: 1, depthWrite: false }); gr.mesh.position.copy(gp); gr.face = false; gr.mesh.quaternion.copy(b.plate.quaternion); b.bills.push(gr);
    const m = MK(b.scene); at(m.mesh, -.3, 0, .2); b.heroes.push(m);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 4]);
    finish(b, 0xf6ffe8); ground(b, 0xf6ffe8, 0);
    b.update = (t) => { c(b.camera, t); gr.redraw(t); const u = ss(.3, 2.4, t); m.pose({ expr: 'determined', item: 'brush', brushAng: -1.3, armR: 2.5 + Math.sin(t * 9) * .12, armLen: 150, armL: .3, look: 1, lookY: -1, headDx: 10, lean: .05 }); m.mesh.position.x = lerp(-1.55, -1.3, u); };
    return b; } },
  // 10 LOW DUTCH: ...and then he peed on it (puddle + tinkle, snap zoom)
  { t0: 22.50, t1: 23.89, name: 'and peed on it', motionAmt: .3, dutch: -.12, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true;
    const c = P(b, 'pillarsLow', [[0, [.6, 1.3, 6.8], [.1, 2.6, 0]], [1.39, [.3, 1.35, 6.0], [.1, 2.6, 0]]], { fov: 54, margin: 2.0 });
    const pd = new Bill(b.scene, 400, 120, .6, (g, w, h, t) => puddle(g, w, h, t, ss(.1, 1.2, t)), { center: true, order: 1, depthWrite: false }); pd.face = false; pd.mesh.rotation.x = -Math.PI / 2; at(pd.mesh, -.6, .02, .4); b.bills.push(pd);
    const m = MK(b.scene); at(m.mesh, .5, 0, .2); b.heroes.push(m);
    const tk = burst(b, 'TINKLE!', '#ffe36a', -.6, 1.4, .6, .6, .1, 640);
    finish(b, 0xf0ffe6); ground(b, 0xf0ffe6, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); pd.redraw(t); tk.redraw(t - .2); tk.mesh.visible = t > .2; m.pose({ expr: 'smug', armL: 2.75, armR: 2.75, armLen: 115, look: -1, lookY: -1, bob: .5 }); };
    return b; } },
  // 12 SIDE: flies back to claim Heaven (opposite direction)
  { t0: 23.89, t1: 25.50, name: 'flies back', motionAmt: .3, whipOut: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'sky', [[0, [-1.4, 2.8, 6.4], [-.6, 2.5, 0]], [1.61, [1.4, 2.6, 6.4], [.6, 2.4, 0]]], { fov: 52, margin: 2.2, dx: 3 });
    const cl = new Bill(b.scene, 700, 320, 1.6, cloudArt, { order: 1 }); b.bills.push(cl);
    const m = MK(b.scene, 3.0); b.heroes.push(m);
    const sp = new Bill(b.scene, 900, 1600, 9, (g, w, h, t) => speedLines(g, w, h, t, -1), { center: true, order: 4, depthWrite: false }); at(sp.mesh, 0, 2.6, -1); b.bills.push(sp);
    motes(b, 'sparkle', [-4, 4, 0, 6, -2, 4]);
    finish(b, 0xfff0e0);
    b.update = (t) => { c(b.camera, t); cl.redraw(t); sp.redraw(t); const x = lerp(-1.8, 1.8, ss(0, 1.61, t)); at(cl.mesh, x, .1, 0); at(m.mesh, x, .55, .05); m.pose({ expr: 'happy', armL: 2.6, armR: 2.6, armLen: 130, lean: .12, look: 1, shadow: false }); };
    return b; } },
  // 13 LOW ANGLE tilt up: the Buddha simply raises his hand (speed ramp)
  { t0: 25.50, t1: 27.22, name: 'buddha raises his hand', motionAmt: .25, dutch: .08, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = true; let tt = 0;
    const c = P(b, 'heavenLow', [[0, [.4, 1.0, 7.6], [0, 4.4, 0]], [.5, [.4, 1.0, 7.5], [0, 4.5, 0]], [1.72, [-.2, 1.4, 6.4], [.4, 6.4, 0]]], { fov: 54, margin: 2.2 });
    const bu = buddha(b, 9.4, () => ({ expr: 'calm', raise: ss(.2, 1.1, tt), smile: 1 }), 0, -1.6);
    const m = MK(b.scene, 3.0); at(m.mesh, -1.7, 0, 1.4); b.heroes.push(m);
    motes(b, 'sparkle', [-4, 4, 0, 10, -3, 5]);
    finish(b, 0xfff4dc); ground(b, 0xfff4dc, 0); shafts(b, c, 0xfff0b0, 3, 7, .3);
    b.update = (t) => { tt = t; FILM.tiltBills = true; c(b.camera, t); bu.redraw(t); m.pose({ expr: 'smug', armL: 2.75, armR: 2.75, armLen: 115, look: 1, lookY: -1 }); };
    return b; } },
  // 14 INSERT: push in on the giant finger with his own graffiti on it
  { t0: 27.22, t1: 29.30, name: 'insert: his name on the finger', motionAmt: .2, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'heavenLow', [[0, [0, 3.4, 8.4], [0, 3.6, 0]], [2.08, [0, 3.7, 6.4], [0, 3.8, 0]]], { fov: 46, margin: 1.8, blur: 8 });
    const f = new Bill(b.scene, 400, 1260, 6.8, finger, { order: 2 }); at(f.mesh, 0, 0, -.4); b.bills.push(f);
    motes(b, 'sparkle', [-3, 3, 0, 7, -2, 5]);
    finish(b, 0xfff4dc);
    b.update = (t) => { c(b.camera, t); };
    return b; } },
  // 15 DOUBLE-TAKE: it smells like monkey; the Jade Emperor pinches his nose
  { t0: 29.30, t1: 30.80, name: 'smelled like monkey', motionAmt: .25, build() {
    const b = base({ fov: 50 }); let tt = 0;
    const c = P(b, 'heaven', [[0, [.2, 2.4, 6.0], [0, 2.2, 0]], [1.5, [.1, 2.3, 5.2], [0, 2.15, 0]]], { margin: 2.0 });
    const m = MK(b.scene); at(m.mesh, -1.0, 0, .2); b.heroes.push(m);
    const j = mk(b.scene, cosJade, '#1a1a1e', 3.1); at(j.mesh, 1.2, 0, -.2); b.heroes.push(j);
    const st = new Bill(b.scene, 400, 400, 1.4, stink, { center: true, order: 4, depthWrite: false }); at(st.mesh, 1.0, 2.7, .3); b.bills.push(st);
    const ew = burst(b, 'EWW!', '#9acd32', 1.5, 4.9, -.3, .7, .12, 400);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 4]);
    finish(b, SUN); ground(b, SUN, 0);
    b.update = (t) => { tt = t; c(b.camera, t); st.redraw(t); ew.redraw(t - .5); ew.mesh.visible = t > .5; const dt = t > .45;
      m.pose({ expr: dt ? 'shock' : 'smug', armL: .3, armR: .3, look: 1, headDx: t > .45 && t < .65 ? Math.sin(t * 60) * 18 : 0 }); j.pose({ expr: 'squeeze', armL: .3, armR: 2.9, armLen: 150, look: -1 }); };
    return b; } },
  // 16 REVEAL: extreme high angle crane up: he never left the palm
  { t0: 30.80, t1: 32.24, name: 'reveal: never left the palm', motionAmt: .2, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = false;
    const c = P(b, 'palm', [[0, [0, 2.0, 3.0], [0, 0, 0]], [.3, [0, 2.05, 3.1], [0, 0, 0]], [1.44, [0, 6.0, 9.0], [0, 0, 0]]], { margin: 1.35, d: 5 });
    const tp = onPlate(b, .55, .52, .3); const s = b.plate.geometry.parameters.width;
    const tiny = new Bill(b.scene, 400, 400, s * .07, (g, w, h, t) => { g.save(); g.translate(0, 60); cloudArt(g, w, 300, t); g.restore(); g.save(); g.translate(w / 2, h * .62); g.scale(.28, .28); g.translate(-320, -1000); drawHeroM(g, { expr: 'shock', hair: FUR, armL: 2.6, armR: 2.6 }, cosMonkey, t); g.restore(); }, { center: true, order: 3 }); tiny.mesh.position.copy(tp); tiny.face = false; tiny.mesh.quaternion.copy(b.plate.quaternion); b.bills.push(tiny);
    motes(b, 'sparkle', [-4, 4, 0, 8, -3, 6]);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); tiny.redraw(t); };
    return b; } },
  // 17 SPEED RAMP: the hand comes down, shadow falls, he looks up in horror
  { t0: 32.24, t1: 33.95, name: 'the hand comes down', motionAmt: .3, dutch: .14, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = true;
    const c = P(b, 'heavenHigh', [[0, [0, 6.8, 6.4], [0, .8, -.4]], [.5, [0, 6.7, 6.2], [0, .8, -.4]], [1.71, [0, 5.0, 4.6], [0, .9, -.4]]], { margin: 2.1 });
    const m = MK(b.scene); at(m.mesh, 0, 0, -.2); b.heroes.push(m);
    const sh = new Bill(b.scene, 600, 600, 6, (g, w, h, t) => { const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(0,0,0,.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, { center: true, order: 1, depthWrite: false }); sh.face = false; sh.mesh.rotation.x = -Math.PI / 2; at(sh.mesh, 0, .03, -.2); b.bills.push(sh);
    const rm = burst(b, 'RUMBLE!', '#ffb030', 0, 3.3, -.4, .9, -.1);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, SUN); ground(b, SUN, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); rm.redraw(t - .5); rm.mesh.visible = t > .5; const u = ss(.2, 1.7, t); sh.mesh.scale.setScalar(.3 + u); DARK = u * .45; m.pose({ expr: 'shock', armL: 2.6, armR: 2.6, armLen: 120, lookY: -1, item: false }); };
    return b; } },
  // 18 CRANE DOWN: the mountain, five hundred years
  { t0: 33.95, t1: 36.03, name: 'crane down: five hundred years', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'mountain', [[0, [0, 6.6, 9.4], [0, 6.0, -2]], [2.08, [.3, 2.4, 7.2], [0, 1.8, 0]]], { margin: 2.6 });
    let mst = {}; const m = { pose: (st) => { mst = st; } }; const tb = new Bill(b.scene, 900, 800, 3.4, (g, w, h, t) => trappedArt(g, w, h, t, mst), { order: 3 }); at(tb.mesh, 0, 0, 0); b.bills.push(tb); b.tb = tb; { const sh = softShadow(b.scene, 2.2, .75); sh.position.set(0, .02, .1); }
    const yr = burst(b, '500 YEARS', '#ffd23f', 0, 3.6, -.2, .75, .06, 900);
    motes(b, 'dust', [-4, 4, 0, 8, -2, 6]);
    finish(b, 0xffd8b8); ground(b, 0xffd8b8, 0);
    b.update = (t) => { c(b.camera, t); b.tb.redraw(t); DARK = .2 * (1 - ss(0, .6, t)); yr.redraw(t - 1.2); yr.mesh.visible = t > 1.2; m.pose({ expr: 'worried', armL: .2, armR: .2, lookY: -.5, bob: .2, shadow: false }); };
    return b; } },
  // 19 FINALE: arc around the trapped monkey, he grins anyway; pull out wide
  { t0: 36.03, t1: E, name: 'finale: fool or brave', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'mountain', [[0, [1.5, 2.1, 5.0], [0, 1.7, 0]], [1.8, [0, 2.3, 6.0], [0, 2.0, 0]], [3.97, [-1.2, 2.8, 9.6], [0, 1.6, -1]]], { margin: 2.3 });
    let mst = {}; const m = { pose: (st) => { mst = st; } }; const tb = new Bill(b.scene, 900, 800, 3.4, (g, w, h, t) => trappedArt(g, w, h, t, mst), { order: 3 }); at(tb.mesh, 0, 0, 0); b.bills.push(tb); b.tb = tb; { const sh = softShadow(b.scene, 2.2, .75); sh.position.set(0, .02, .1); }
    const q = burst(b, '?', '#ffd23f', 1.1, 3.4, -.2, .7, .1, 300);
    motes(b, 'dust', [-4, 4, 0, 8, -2, 6]);
    finish(b, 0xffd8b8); ground(b, 0xffd8b8, 0);
    b.update = (t) => { c(b.camera, t); b.tb.redraw(t); animFg(b, t); DARK = 0; q.redraw(t - 1.2); q.mesh.visible = t > 1.2; m.pose({ expr: t < 1.2 ? 'smug' : 'happy', armL: .2, armR: .2, look: Math.sin(t * 1.5), bob: .4, shadow: false }); };
    return b; } },
];

// snap-zoom punch-ins on punchline words
const PUNCH = [[1.16, .92], [5.96, .93], [9.98, .93], [14.08, .93], [18.82, .93], [23.34, .88], [28.82, .9], [30.25, .9], [31.75, .9], [35.58, .92]];
applyPunch(shots, PUNCH);
shots.forEach(sh => { const bld = sh.build; sh.build = function () { const b = bld.call(this); const up = b.update; b.update = (t) => { FILM.tiltBills = false; up(t); }; return b; }; }); // each shot sets its own billboard tilt
FILM.fadeIn = false;
buildFilm(shots, E);
const LOOKS = [[0.4, 0.2, '230,255,200', 0.18, 0], [0.8, 0.15, '255,170,90', 0.22, 0], [0.7, 0.1, '255,236,170', 0.2, 0], [0.5, 0.2, '255,240,180', 0.24, 0], [0.5, 0.25, '255,236,170', 0.2, 0], [0.4, 0.2, '255,236,170', 0.18, 0], [0.8, 0.15, '255,210,150', 0.2, 0], [0.3, 0.1, '220,255,200', 0.2, 0], [0.4, 0.2, '230,255,200', 0.18, 0], [0.4, 0.2, '230,255,200', 0.18, 0], [0.8, 0.15, '255,210,150', 0.2, 0], [0.5, 0.2, '255,240,180', 0.24, 0], [0.5, 0.2, '255,240,180', 0.2, 0], [0.7, 0.1, '255,236,170', 0.18, 0], [0.5, 0.4, '255,236,170', 0.2, 0], [0.5, 0.2, '255,236,170', 0.16, 0], [0.8, 0.15, '255,170,90', 0.22, 0], [0.8, 0.15, '255,170,90', 0.22, 0]];
FILM.post = looksPost(shots, LOOKS, (g, t) => {
  if (DARK > 0) { g.fillStyle = `rgba(20,10,30,${DARK})`; g.fillRect(0, 0, W, H); }
  if (t > 33.95 && t < 34.5) { g.fillStyle = `rgba(255,240,200,${.6 * (1 - ss(33.95, 34.5, t))})`; g.fillRect(0, 0, W, H); }
  if (t > 30.8 && t < 31.2) { g.fillStyle = `rgba(255,250,220,${.5 * (1 - ss(30.8, 31.2, t))})`; g.fillRect(0, 0, W, H); }
});
ready();
