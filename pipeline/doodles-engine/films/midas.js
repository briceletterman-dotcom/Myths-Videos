// King Midas's donkey ears (Ovid, Metamorphoses 11.146-193): Apollo vs Pan, Midas picks Pan, donkey ears, the turban, the barber, the hole, the whispering reeds.
// V11 look via kit11.js (helpers copied unchanged from films/thor11.js). Fast pace (Dec 23 rule): 26.9 s, 85 words, 194 wpm.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, rackPlate, WARM, COOL, SUN, DAY, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['throne', 'throneLow', 'throneHigh', 'meadow', 'meadowRev', 'barber', 'field', 'reeds', 'reedsLow', 'table'].map(k => [k, `/plates/midas/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/midas.words.json')).json();
VO.env = await (await fetch('/data/midas.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', PURP = '#7a3aa8', PURPD = '#5a2680', GREY = '#a49c94', PINK = '#f2a0b0';
const DUSKT = 0xffc8a0, PALACE = 0xfff0d8, MEAD = 0xfffaf0;

// ---------- props ----------
function lyre(g, x, y, sc = 1, glow = 0) { g.save(); g.translate(x, y); g.scale(sc, sc); g.lineJoin = 'round'; g.lineCap = 'round';
  if (glow > 0) { const gr = g.createRadialGradient(0, -90, 0, 0, -90, 190); gr.addColorStop(0, `rgba(255,235,140,${.75 * glow})`); gr.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = gr; g.fillRect(-200, -290, 400, 400); }
  g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(-70, -190); g.quadraticCurveTo(-110, -40, -30, 10); g.lineTo(30, 10); g.quadraticCurveTo(110, -40, 70, -190); g.stroke();
  g.strokeStyle = GOLD; g.lineWidth = 18; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(-82, -180); g.lineTo(82, -180); g.stroke(); g.strokeStyle = '#c99a3a'; g.lineWidth = 9; g.stroke();
  g.strokeStyle = '#fff6d0'; g.lineWidth = 3; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 16, -178); g.lineTo(k * 10, 4); g.stroke(); }
  g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 12, 42, 20, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
function pipes(g, x, y, sc = 1) { g.save(); g.translate(x, y); g.scale(sc, sc); g.rotate(-.2); g.lineJoin = 'round';
  for (let k = 0; k < 6; k++) { const hh = 170 - k * 20; g.fillStyle = k % 2 ? '#c8a060' : '#d8b070'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-90 + k * 30, -hh, 28, hh, 8); g.fill(); g.stroke(); g.fillStyle = '#3a2412'; g.beginPath(); g.ellipse(-76 + k * 30, -hh + 8, 9, 5, 0, 0, 7); g.fill(); }
  g.fillStyle = '#8a5a30'; g.fillRect(-96, -70, 190, 18); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-96, -70, 190, 18); g.restore(); }
function scissors(g, x, y, ang = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round'; const o = .25 + Math.abs(Math.sin(t * 10)) * .3;
  [-1, 1].forEach(s => { g.save(); g.rotate(s * o); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -120); g.stroke(); g.strokeStyle = '#c9d1d8'; g.lineWidth = 8; g.stroke(); g.strokeStyle = INK; g.lineWidth = 7; g.fillStyle = '#c99a3a'; g.beginPath(); g.arc(s * 6, 34, 22, 0, 7); g.fill(); g.stroke(); g.restore(); });
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 7, 0, 7); g.fill(); g.restore(); }
function shovel(g, x, y, ang = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(0, -150); g.lineTo(0, 170); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 12; g.stroke();
  g.fillStyle = '#8d9aa8'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-42, 160); g.lineTo(42, 160); g.lineTo(36, 240); g.quadraticCurveTo(0, 280, -36, 240); g.closePath(); g.fill(); g.stroke(); g.restore(); }
function signPan(g, x, y) { g.save(); g.translate(x, y); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 40); g.lineTo(0, -90); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#f4ead0'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(-110, -230, 220, 140, 18); g.fill(); g.stroke();
  g.font = '700 82px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c23b2b'; g.fillText('PAN', 0, -158); g.restore(); }

// donkey ears grow from the top of the head (k = 0..1)
function donkeyEars(g, hx, hy, t, k, flop = 0) { if (k <= .01) return; g.lineJoin = 'round';
  [-1, 1].forEach(s => { g.save(); g.translate(hx + s * 58, hy - 118); g.rotate(s * (.3 + flop + Math.sin(t * 5 + s) * .07)); g.scale(k, k);
    g.fillStyle = GREY; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(-36, 10); g.bezierCurveTo(-60, -120, -30, -250, 0, -280); g.bezierCurveTo(30, -250, 60, -120, 36, 10); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = PINK; g.beginPath(); g.moveTo(-18, -10); g.bezierCurveTo(-34, -110, -16, -210, 0, -235); g.bezierCurveTo(16, -210, 34, -110, 18, -10); g.closePath(); g.fill();
    g.fillStyle = '#5e5650'; g.beginPath(); g.moveTo(-14, -240); g.quadraticCurveTo(0, -300, 14, -240); g.quadraticCurveTo(0, -262, -14, -240); g.fill();
    g.restore(); }); }
function crown(g, hx, hy) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 95, hy - 128); for (let k = 0; k < 5; k++) { g.lineTo(hx - 95 + k * 38 + 19, hy - 195); g.lineTo(hx - 95 + (k + 1) * 38, hy - 128); } g.lineTo(hx + 95, hy - 100); g.lineTo(hx - 95, hy - 100); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#c23b2b'; [-40, 0, 40].forEach(x => { g.beginPath(); g.arc(hx + x, hy - 114, 9, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); }); }
function turban(g, hx, hy, t, peek) { g.lineJoin = 'round';
  if (peek) { [-1, 1].forEach(s => { g.save(); g.translate(hx + s * 40, hy - 330); g.rotate(s * (.25 + Math.sin(t * 6 + s) * .12)); g.fillStyle = GREY; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-20, 20); g.quadraticCurveTo(-24, -50, 0, -78); g.quadraticCurveTo(24, -50, 20, 20); g.closePath(); g.fill(); g.stroke(); g.fillStyle = PINK; g.beginPath(); g.moveTo(-9, 10); g.quadraticCurveTo(-10, -36, 0, -56); g.quadraticCurveTo(10, -36, 9, 10); g.fill(); g.restore(); }); }
  g.fillStyle = PURP; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(hx - 150, hy - 70); g.bezierCurveTo(hx - 200, hy - 260, hx - 90, hy - 370, hx, hy - 360); g.bezierCurveTo(hx + 90, hy - 370, hx + 200, hy - 260, hx + 150, hy - 70); g.quadraticCurveTo(hx, hy - 30, hx - 150, hy - 70); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = PURPD; g.lineWidth = 7; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(hx - 160 + k * 10, hy - 110 - k * 60); g.quadraticCurveTo(hx, hy - 60 - k * 70, hx + 160 - k * 12, hy - 130 - k * 58); g.stroke(); }
  g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(hx - 150, hy - 112, 300, 34, 14); g.fill(); g.stroke();
  g.fillStyle = '#c23b2b'; g.beginPath(); g.ellipse(hx, hy - 95, 22, 28, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(hx - 7, hy - 104, 6, 0, 7); g.fill(); }
function beardM(g, hx, hy) { g.fillStyle = '#8a5a3a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 120, hy + 30); for (let k = 0; k <= 8; k++) { const a = Math.PI * (k / 8); g.lineTo(hx - Math.cos(a) * 120, hy + 120 + Math.sin(a) * 120 + (k % 2) * 18); } g.lineTo(hx + 120, hy + 30); g.quadraticCurveTo(hx + 60, hy + 130, hx, hy + 128); g.quadraticCurveTo(hx - 60, hy + 130, hx - 120, hy + 30); g.closePath(); g.fill(); g.stroke(); }

// ---------- costumes ----------
const cosMidas = { body: PURP, sleeve: PURP, sleeveFrac: .85, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#c99a3a', pant: PURPD, pantFrac: .9,
  back(g, cx, t) { g.fillStyle = '#c23b2b'; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 10; g.beginPath(); g.moveTo(cx - 110, 590); g.lineTo(cx + 110, 590); g.lineTo(cx + 175 + w, 960); g.quadraticCurveTo(cx, 990, cx - 175 + w, 960); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = PURP; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = GOLD; g.fillRect(cx - 18, cy - 160, 36, 330); g.fillRect(cx - 140, cy + 60, 280, 24); g.fillStyle = '#c23b2b'; g.beginPath(); g.arc(cx, cy - 110, 16, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); },
  head(g, hx, hy, t, st) { beardM(g, hx, hy); if (st.turban) { turban(g, hx, hy, t, st.peek); return; } donkeyEars(g, hx, hy, t, st.ears || 0, st.flop || 0); crown(g, hx, hy); },
  prop(g, x, y, a, t, st) { if (st.item === 'sign') signPan(g, x, y); if (st.item === 'scroll') { g.fillStyle = '#f4ead0'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(x - 20, y - 110, 40, 130, 10); g.fill(); g.stroke(); } },
};
const cosApollo = { body: '#f4efe2', sleeve: '#f4efe2', sleeveFrac: .4, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#c99a3a',
  torso(g, cx, cy) { g.fillStyle = '#f4efe2'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = GOLD; g.lineWidth = 26; g.beginPath(); g.moveTo(cx - 120, cy - 160); g.lineTo(cx + 120, cy + 120); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 64, 280, 20); },
  overTorso(g, cx, cy) { g.fillStyle = '#f4efe2'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 80); g.lineTo(cx + 100, cy + 80); g.lineTo(cx + 140, cy + 210); g.quadraticCurveTo(cx, cy + 230, cx - 140, cy + 210); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 136, cy + 200); g.quadraticCurveTo(cx, cy + 220, cx + 136, cy + 200); g.stroke(); },
  head(g, hx, hy, t, st) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i / 8 * .9); g.beginPath(); g.arc(hx + Math.cos(a) * 128, hy - 40 + Math.sin(a) * 125, 30, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = '#4f9a3a'; for (let i = 0; i < 10; i++) { const a = Math.PI * (1.08 + i / 9 * .84); g.save(); g.translate(hx + Math.cos(a) * 128, hy - 70 + Math.sin(a) * 112); g.rotate(a + Math.PI / 2); g.beginPath(); g.ellipse(0, 0, 12, 26, 0, 0, 7); g.fill(); g.lineWidth = 3; g.stroke(); g.restore(); }
    if (st.angry) { g.strokeStyle = '#ff5a3a'; g.lineWidth = 6; [[-1, 0], [1, .4]].forEach(([s, ph]) => { g.beginPath(); const x = hx + s * 150, y = hy - 160; for (let k = 0; k < 3; k++) { g.moveTo(x - 20 + k * 6, y - 20 + Math.sin(t * 9 + ph) * 4); g.lineTo(x + 20, y + 10 - k * 14); } g.stroke(); }); } },
  prop(g, x, y, a, t, st) { if (st.item === 'lyre') lyre(g, x - 10, y + 40, .75, st.glow || 0); },
};
const cosPan = { body: '#8a5a30', sleeve: '#8a5a30', sleeveFrac: .2, leg: '#7a4e2a', arm: SKIN, pant: '#6a4222', pantFrac: 1, shoe: '#2a1a10',
  torso(g, cx, cy) { g.fillStyle = '#8a5a30'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = '#6a4222'; g.lineWidth = 5; for (let i = 0; i < 30; i++) { const x = cx - 130 + (i * 53) % 260, y = cy - 150 + (i * 37) % 300; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y + 12, x, y + 22); g.stroke(); } },
  head(g, hx, hy, t) { g.fillStyle = '#e8dcc0'; g.strokeStyle = INK; g.lineWidth = 7; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 60, hy - 120); g.bezierCurveTo(hx + s * 120, hy - 230, hx + s * 200, hy - 170, hx + s * 170, hy - 90); g.bezierCurveTo(hx + s * 160, hy - 140, hx + s * 120, hy - 160, hx + s * 95, hy - 110); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = '#6a4222'; g.beginPath(); g.moveTo(hx - 40, hy + 118); g.quadraticCurveTo(hx, hy + 230, hx + 40, hy + 118); g.quadraticCurveTo(hx, hy + 140, hx - 40, hy + 118); g.fill(); g.stroke(); },
  prop(g, x, y, a, t, st) { if (st.item === 'pipes') pipes(g, x + 10, y + 30, .75); },
};
const cosBarber = { body: '#3a8a9a', sleeve: '#3a8a9a', sleeveFrac: .4, leg: SKIN, arm: SKIN, shoe: '#5a3a1e', pant: '#2a5a66', pantFrac: .8,
  torso(g, cx, cy) { g.fillStyle = '#3a8a9a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#f4f1ea'; g.beginPath(); g.roundRect(cx - 95, cy - 110, 190, 290, 26); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.fillStyle = '#c23b2b'; g.fillRect(cx - 50, cy - 10, 100, 40); g.strokeRect(cx - 50, cy - 10, 100, 40); },
  head(g, hx, hy, t, st) { g.fillStyle = '#2a1a12'; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + 6, hy + 74); g.quadraticCurveTo(hx + s * 60, hy + 54, hx + s * 96, hy + 92); g.quadraticCurveTo(hx + s * 54, hy + 90, hx + 6, hy + 92); g.closePath(); g.fill(); g.stroke(); });
    if (st.puff) { g.fillStyle = 'rgba(255,120,120,.55)'; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 78, hy + 60, 34, 26, 0, 0, 7); g.fill(); }); } },
  prop(g, x, y, a, t, st) { if (st.item === 'scissors') scissors(g, x, y - 10, .4, t); if (st.item === 'shovel') shovel(g, x - 10, y - 20, st.shAng ?? .2); },
};
const villager = (body, hairc) => ({ body, sleeve: body, sleeveFrac: .4, leg: SKIN, arm: SKIN, shoe: '#5a3a1e', hc: hairc,
  torso(g, cx, cy) { g.fillStyle = body; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#5a3a22'; g.fillRect(cx - 140, cy + 60, 280, 22); } });
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const MIDAS = (s, h = 3.3) => mk(s, cosMidas, '#8a5a3a', h);
const APOLLO = (s, h = 3.4) => mk(s, cosApollo, GOLD, h);
const PAN = (s, h = 3.2) => mk(s, cosPan, '#6a4222', h);
const BARBER = (s, h = 3.2) => mk(s, cosBarber, SKIN, h);
const VIL = (s, i, h = 3.0) => { const c = [['#c0622e', '#3a2a1e'], ['#3f8a3a', '#d8a040'], ['#3a64b8', '#1e1612'], ['#d8a040', '#6e4426']][i % 4]; return mk(s, villager(c[0]), c[1], h); };

// ---------- art bills ----------
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function notesArt(g, w, h, t, col = '#ffd23f', wob = 0) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 5; i++) { const u = (t * .7 + i / 5) % 1; const x = 60 + i * 70 + Math.sin(u * 6 + i) * (30 + wob * 30), y = h - 40 - u * (h - 80); g.globalAlpha = 1 - u; g.save(); g.translate(x, y); g.rotate(wob * Math.sin(t * 8 + i)); g.beginPath(); g.ellipse(0, 0, 22, 16, -.4, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(18, -6); g.lineTo(18, -80); g.lineTo(46, -66); g.stroke(); g.restore(); } g.globalAlpha = 1; }
function sparkles(g, w, h, t) { for (let i = 0; i < 7; i++) { const u = (t * .9 + i / 7) % 1, x = 60 + (i * 113) % (w - 120), y = 60 + (i * 171) % (h - 120); g.save(); g.translate(x, y); g.rotate(u * 3); g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#fff6b0'; g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, -34); g.lineTo(8, 0); g.lineTo(0, 34); } g.fill(); g.restore(); } g.globalAlpha = 1; }
function whisperArt(g, w, h, t) { g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { const u = (t * 1.6 + k / 3) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.arc(60 + u * 260, h / 2, 28 + k * 6, -.9, .9); g.stroke(); } g.globalAlpha = 1; }
function windArt(g, w, h, t) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { const y = 40 + i * (h - 80) / 5, u = (t * 1.4 + i * .37) % 1; g.globalAlpha = Math.sin(u * Math.PI); g.beginPath(); g.moveTo(w * (u * 1.2 - .3), y); g.bezierCurveTo(w * (u * 1.2 - .1), y - 30, w * (u * 1.2 + .1), y + 30, w * (u * 1.2 + .3), y); g.stroke(); } g.globalAlpha = 1; }
function dirtArt(g, w, h, t) { g.fillStyle = '#7a4e2a'; g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i < 6; i++) { const u = (t * 2.2 + i / 6) % 1; const x = w * .3 + i * 30 + u * 140, y = h * .7 - Math.sin(u * Math.PI) * h * .55; g.globalAlpha = 1 - u * .5; g.beginPath(); g.arc(x, y, 12 + (i % 3) * 4, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }
// a clump of reeds that grows out of the ground; cattails get little whispering mouths
function reedsArt(g, w, h, t, o) { const grow = o.grow ?? 1, wind = o.wind ?? .3; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < 9; i++) { const x0 = 70 + i * (w - 140) / 8, hh = (h - 60) * (.62 + ((i * 37) % 10) / 26) * grow; if (hh < 10) continue; const sw = Math.sin(t * 3 + i * .7) * 40 * wind + wind * 60;
    g.strokeStyle = INK; g.lineWidth = 20; g.beginPath(); g.moveTo(x0, h); g.quadraticCurveTo(x0 + sw * .3, h - hh * .5, x0 + sw, h - hh); g.stroke(); g.strokeStyle = i % 2 ? '#4f9a3a' : '#62b04a'; g.lineWidth = 11; g.stroke();
    g.fillStyle = '#3f8a3a'; g.strokeStyle = INK; g.lineWidth = 5; g.save(); g.translate(x0 + sw * .15, h - hh * .35); g.rotate((i % 2 ? -1 : 1) * .7 + sw * .004); g.beginPath(); g.ellipse(0, -40, 13, 50, 0, 0, 7); g.fill(); g.stroke(); g.restore();
    if (i % 2 === 0 && grow > .6) { const cx = x0 + sw, cy = h - hh; g.fillStyle = '#8a5230'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(cx - 22, cy - 76, 44, 90, 20); g.fill(); g.stroke();
      if (o.mouths) { g.fillStyle = INK; g.beginPath(); g.arc(cx - 8, cy - 46, 4.5, 0, 7); g.arc(cx + 8, cy - 46, 4.5, 0, 7); g.fill(); const f = Math.floor(t * 15); const m = (VO.env[Math.floor((o.t0 + t) * 30)] || 0) * (.6 + .4 * Math.sin(f + i)); g.fillStyle = '#4a1418'; g.beginPath(); g.ellipse(cx, cy - 26, 9, 3 + m * 10, 0, 0, 7); g.fill(); } } } }
function earBubble(g, w, h, t) { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(w / 2, h * .42, w * .42, h * .32, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(w * .3, h * .66); g.lineTo(w * .2, h * .92); g.lineTo(w * .45, h * .7); g.fill(); g.stroke();
  donkeyEars(g, w / 2, h * .62, t, .5); }

// ---------- shots (cuts every 1.25-2.05 s; 18 shots in 26.9 s) ----------
const E = 26.9;
const shots = [
  // 1 HOOK: Midas with full donkey ears, hands on them, servant gasping; dolly into his face
  { t0: 0, t1: 1.95, name: 'hook: donkey ears', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'throne', [[0, [.1, 2.1, 8.2], [0, 1.75, 0]], [1.95, [0, 1.95, 6.0], [0, 1.65, 0]]], { margin: 2.0 });
    const m = MIDAS(b.scene); at(m.mesh, 0, 0, .3); b.heroes.push(m);
    const sv = VIL(b.scene, 2, 2.9); at(sv.mesh, 1.3, 0, -.6); b.heroes.push(sv);
    fgRel(b, c, 'candles', -1, 2.4, .22, 1.3, 7, { anim: true, reach: .3, at: 1.9 }); motes(b, 'dust', [-3, 3, 0, 6, -2, 6]);
    finish(b, PALACE); ground(b, PALACE, 0); shafts(b, c, 0xfff0c0, 2, 7, .22);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); m.pose({ expr: 'shock', ears: .8 + .2 * ss(0, .5, t), armL: 2.75, armR: 2.75, armLen: 135, look: 0 }); sv.pose({ expr: 'shock', armL: .3, armR: 2.6, armLen: 120, look: -1 }); };
    return b; } },
  // 2 "His crime?" close push on the judge with a question burst (before the ears)
  { t0: 1.95, t1: 3.25, name: 'his crime?', motionAmt: .25, dutch: .1, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'meadow', [[0, [-.3, 2.1, 6.6], [-.2, 1.75, 0]], [1.3, [-.2, 2.0, 5.2], [-.2, 1.7, 0]]], { fov: 48, margin: 2.0, blur: 3 });
    const m = MIDAS(b.scene); at(m.mesh, -.2, 0, .3); b.heroes.push(m);
    const q = burst(b, '?', '#ffd23f', .75, 3.6, .3, .7, .12, 300);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, MEAD); ground(b, MEAD, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); q.redraw(t - .25); q.mesh.visible = t > .25; m.pose({ expr: 'worried', item: 'scroll', armR: .7, armL: .3, look: 1 }); };
    return b; } },
  // 3 CRANE DOWN: the music contest on Mount Tmolus, Apollo and Pan on the stage floor, Midas judging
  { t0: 3.25, t1: 4.6, name: 'crane down: music contest', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'meadow', [[0, [0, 5.2, 10.2], [0, 2.6, -1]], [1.35, [.1, 2.5, 8.0], [0, 1.8, 0]]], { margin: 2.4 });
    const a = APOLLO(b.scene); at(a.mesh, -1.3, 0, -.4); b.heroes.push(a);
    const p = PAN(b.scene); at(p.mesh, .1, 0, -.6); b.heroes.push(p);
    const m = MIDAS(b.scene); at(m.mesh, 1.35, 0, .6); b.heroes.push(m);
    motes(b, 'sparkle', [-4, 4, 0, 6, -3, 4]);
    finish(b, MEAD); ground(b, MEAD, 0); shafts(b, c, 0xfff6d0, 2, 8, .18);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); a.pose({ expr: 'smug', item: 'lyre', armR: 1.0, armL: .3, look: 1 }); p.pose({ expr: 'happy', item: 'pipes', armR: 1.4, armL: .3, look: -1, bob: .6 }); m.pose({ expr: 'smug', item: 'scroll', armR: .7, armL: .3, look: -1 }); };
    return b; } },
  // 4 LOW ANGLE: Apollo plays the glowing golden lyre, notes and sparkles
  { t0: 4.6, t1: 6.05, name: 'low angle: apollo lyre', motionAmt: .3, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'meadow', [[0, [.5, .75, 6.0], [0, 1.95, 0]], [1.45, [-.3, .8, 5.2], [0, 2.05, 0]]], { fov: 54, margin: 2.1 });
    const a = APOLLO(b.scene); at(a.mesh, 0, 0, 0); b.heroes.push(a);
    const nt = new Bill(b.scene, 400, 600, 1.8, notesArt, { center: true, order: 5, depthWrite: false }); at(nt.mesh, .9, 3.4, .2); b.bills.push(nt);
    const sp = new Bill(b.scene, 500, 600, 2.4, sparkles, { center: true, order: 4, depthWrite: false }); at(sp.mesh, 0, 2.6, .4); b.bills.push(sp);
    motes(b, 'sparkle', [-3, 3, 0, 7, -2, 4]);
    finish(b, MEAD); ground(b, MEAD, 0); shafts(b, c, 0xfff0b0, 3, 7, .26);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); nt.redraw(t); sp.redraw(t); a.pose({ expr: 'dreamy', item: 'lyre', glow: .8 + .2 * Math.sin(t * 6), armR: 1.0 + Math.sin(t * 12) * .08, armL: 1.1, look: 0, bob: .5 }); };
    return b; } },
  // 5 SIDE TRUCK: Pan toots his little reed pipes, wobbly notes, the valley behind
  { t0: 6.05, t1: 7.85, name: 'side truck: pan pipes', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'meadowRev', [[0, [-1.5, 2.0, 6.4], [-1.0, 1.8, 0]], [1.8, [1.1, 2.0, 6.0], [.6, 1.8, 0]]], { margin: 2.3 });
    const p = PAN(b.scene); at(p.mesh, -.2, 0, .2); b.heroes.push(p);
    const nt = new Bill(b.scene, 400, 600, 1.6, (g, w, h, t) => notesArt(g, w, h, t, '#9fe07a', 1), { center: true, order: 5, depthWrite: false }); at(nt.mesh, .7, 3.1, .3); b.bills.push(nt);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, MEAD); ground(b, MEAD, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); nt.redraw(t); p.pose({ expr: 'squeeze', item: 'pipes', armR: 2.3, armLen: 125, armL: .3, look: 0, lean: Math.sin(t * 7) * .05, bob: 1 }); };
    return b; } },
  // 6 "Midas picked Pan." Midas raises the PAN sign; Apollo double-takes; pull-out
  { t0: 7.85, t1: 9.2, name: 'midas picked pan', motionAmt: .25, whipOut: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'meadow', [[0, [.3, 2.1, 6.6], [.3, 1.75, 0]], [1.35, [0, 2.4, 7.8], [0, 1.85, 0]]], { margin: 2.3 });
    const m = MIDAS(b.scene); at(m.mesh, .35, 0, .3); b.heroes.push(m);
    const a = APOLLO(b.scene); at(a.mesh, -1.1, 0, -.8); b.heroes.push(a);
    const p = PAN(b.scene); at(p.mesh, 1.2, 0, -.8); b.heroes.push(p);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, MEAD); ground(b, MEAD, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const up = ss(.1, .45, t); m.pose({ expr: 'happy', item: 'sign', armR: lerp(.6, 2.6, up), armLen: 130, armL: .3, look: 1 }); a.pose({ expr: t > .75 ? 'shock' : 'smug', item: 'lyre', armR: .9, armL: .3, look: 1, headDx: t > .75 && t < 1.0 ? Math.sin(t * 60) * 14 : 0 }); p.pose({ expr: 'happy', item: 'pipes', armR: 2.5, armL: 2.4, look: -1, bob: 1.2 }); };
    return b; } },
  // 7 DUTCH CLOSE: Apollo furious, lyre crackling with light
  { t0: 9.2, t1: 10.55, name: 'apollo furious', motionAmt: .25, dutch: -.14, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'meadowRev', [[0, [-.2, 2.15, 6.0], [0, 1.7, 0]], [1.35, [-.1, 2.05, 4.9], [0, 1.65, 0]]], { fov: 46, margin: 2.0, blur: 4 });
    const a = APOLLO(b.scene); at(a.mesh, 0, 0, .2); b.heroes.push(a);
    const z = burst(b, 'ZAP!', '#9fe0ff', .5, 3.3, .4, .45, -.15, 500);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 4]);
    finish(b, MEAD); ground(b, MEAD, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); z.redraw(t - .6); z.mesh.visible = t > .6; a.pose({ expr: 'determined', angry: true, item: 'lyre', glow: ss(.2, .7, t), armR: 1.6, armL: 2.4, armLen: 130, look: -1 }); };
    return b; } },
  // 8 SPEED RAMP: hold on Midas, then his ears shoot up into donkey ears; Pan laughs behind
  { t0: 10.55, t1: 12.0, name: 'ears sprout', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'meadow', [[0, [0, 2.3, 7.0], [0, 2.05, 0]], [.45, [0, 2.3, 6.9], [0, 2.05, 0]], [1.45, [0, 2.3, 5.6], [0, 2.1, 0]]], { margin: 2.1, blur: 2 });
    const m = MIDAS(b.scene); at(m.mesh, 0, 0, .3); b.heroes.push(m);
    const p = PAN(b.scene); at(p.mesh, 1.45, 0, -.9); b.heroes.push(p);
    const pop = burst(b, 'BOING!', '#ffd23f', -.55, 4.15, .4, .45, -.12, 560);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, MEAD); ground(b, MEAD, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const k = ss(.4, .7, t); pop.redraw(t - .45); pop.mesh.visible = t > .45; m.pose({ expr: t > .5 ? 'shock' : 'smug', ears: k * (1 + .12 * Math.sin(clamp(t - .7, 0, 1) * 30) * (1 - ss(.7, 1.2, t))), item: 'sign', armR: .5, armL: .3, look: 0, lookY: -1 }); p.pose({ expr: 'happy', item: 'pipes', armR: .5, armL: 2.6, armLen: 120, lean: Math.sin(t * 12) * .06, look: -1 }); };
    return b; } },
  // 9 TILT UP: from his feet up to a GIANT purple turban, one ear tip peeking out
  { t0: 12.0, t1: 13.4, name: 'tilt up: giant turban', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'throne', [[0, [.1, .45, 4.6], [0, .4, 0]], [1.0, [.1, 2.4, 5.6], [0, 2.3, 0]], [1.4, [.05, 2.45, 5.5], [0, 2.3, 0]]], { fov: 46, margin: 2.4, blur: 5 });
    const m = MIDAS(b.scene); at(m.mesh, 0, 0, 0); b.heroes.push(m);
    motes(b, 'dust', [-2, 2, 0, 5, -1, 3]);
    finish(b, PALACE); ground(b, PALACE, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); m.pose({ expr: 'smug', turban: true, peek: t > .9, armR: .3, armL: .3, look: 0 }); };
    return b; } },
  // 10 HIGH ANGLE: from the ceiling, Midas in his turban, servants bowing on either side
  { t0: 13.4, t1: 14.6, name: 'high angle: the turban', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'throneHigh', [[0, [0, 9.4, 7.8], [0, .8, -.3]], [1.2, [-.3, 8.4, 6.8], [0, .9, -.2]]], { margin: 1.9 });
    const m = MIDAS(b.scene); at(m.mesh, 0, 0, .3); b.heroes.push(m);
    const s1 = VIL(b.scene, 0, 2.9); at(s1.mesh, -1.7, 0, .1); b.heroes.push(s1);
    const s2 = VIL(b.scene, 1, 2.9); at(s2.mesh, 1.7, 0, .1); b.heroes.push(s2);
    motes(b, 'dust', [-3, 3, 0, 6, -3, 3]);
    finish(b, PALACE); ground(b, PALACE, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); m.pose({ expr: 'smug', turban: true, armR: .3, armL: .3, lookY: -1 }); [s1, s2].forEach((s, i) => s.pose({ expr: 'happy', armL: .3, armR: .3, lean: (i ? -1 : 1) * .12 * (.5 + .5 * Math.sin(t * 5)), look: i ? -1 : 1 })); };
    return b; } },
  // 11 "Only his barber knew": turban off, ears out, the barber double-takes with his scissors
  { t0: 14.6, t1: 15.9, name: 'the barber sees', motionAmt: .25, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'barber', [[0, [.3, 2.2, 6.6], [.3, 2.0, 0]], [1.3, [.2, 2.2, 5.5], [.25, 2.05, 0]]], { fov: 48, margin: 2.1 });
    const m = MIDAS(b.scene); at(m.mesh, -.6, 0, .2); b.heroes.push(m);
    const br = BARBER(b.scene); at(br.mesh, 1.2, 0, -.2); b.heroes.push(br);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 4]);
    finish(b, WARM); ground(b, WARM, 0); shafts(b, c, 0xfff0c8, 2, 7, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); m.pose({ expr: 'worried', ears: 1, armL: .3, armR: .3, look: 1 }); br.pose({ expr: t > .45 ? 'shock' : 'happy', item: 'scissors', armR: t > .45 ? 2.5 : 1.3, armL: .3, look: -1, headDx: t > .45 && t < .7 ? Math.sin(t * 60) * 14 : 0 }); };
    return b; } },
  // 12 DOLLY IN: the secret is killing him: cheeks puffed, hands over his mouth
  { t0: 15.9, t1: 17.15, name: 'the secret is killing him', motionAmt: .2, dutch: .12, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'barber', [[0, [.1, 2.1, 6.2], [0, 1.6, 0]], [1.25, [.05, 2.0, 4.9], [0, 1.55, 0]]], { fov: 46, margin: 2.0, blur: 5 });
    const br = BARBER(b.scene); at(br.mesh, 0, 0, .2); b.heroes.push(br);
    const ex = burst(b, '!!!', '#ff7a3a', .55, 3.25, .4, .45, .12, 360);
    motes(b, 'dust', [-2, 2, 0, 5, -1, 3]);
    finish(b, WARM); ground(b, WARM, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); ex.redraw(t - .3); ex.mesh.visible = t > .3; br.pose({ expr: 'squeeze', puff: true, armL: 2.85, armR: 2.85, armLen: 112, lean: Math.sin(t * 11) * .03, look: 0 }); };
    return b; } },
  // 13 SIDE TRUCK at dusk: he digs a hole in a field, dirt flying
  { t0: 17.15, t1: 18.45, name: 'digs a hole', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'field', [[0, [-1.2, 2.0, 6.4], [-.7, 1.6, 0]], [1.3, [.6, 2.0, 6.2], [.1, 1.6, 0]]], { margin: 2.3 });
    const br = BARBER(b.scene); at(br.mesh, -.4, 0, .3); b.heroes.push(br);
    const dt = new Bill(b.scene, 400, 400, 1.6, dirtArt, { center: true, order: 5 }); at(dt.mesh, .3, .9, .4); b.bills.push(dt);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, DUSKT); ground(b, DUSKT, 0); shafts(b, c, 0xffb070, 2, 7, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); dt.redraw(t); br.pose({ expr: 'determined', item: 'shovel', shAng: .5 + Math.sin(t * 12) * .35, armR: .9 + Math.sin(t * 12) * .3, armL: .6, look: 1, lookY: 1, lean: .08 + Math.sin(t * 12) * .04 }); };
    return b; } },
  // 14 PUSH IN then pull back: he leans over the hole and whispers, then pats the dirt down
  { t0: 18.45, t1: 20.5, name: 'whisper into the hole, bury it', motionAmt: .2, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'field', [[0, [.2, 1.8, 6.2], [0, 1.5, 0]], [1.3, [.1, 1.7, 5.0], [0, 1.5, 0]], [2.05, [.3, 1.9, 5.9], [.1, 1.5, 0]]], { fov: 48, margin: 2.2 });
    const br = BARBER(b.scene); at(br.mesh, -.4, 0, .1); b.heroes.push(br);
    const wh = new Bill(b.scene, 400, 200, .7, whisperArt, { center: true, order: 5, depthWrite: false }); at(wh.mesh, .35, 1.55, .3); wh.mesh.rotation.z = -.6; b.bills.push(wh);
    const hole = new Bill(b.scene, 500, 200, .6, (g, w, h, t) => { const k = ss(1.4, 1.9, t); g.fillStyle = '#7a4e2a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(w / 2, h * .6, 210, 60 + k * 10, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#2a1a10'; g.globalAlpha = 1 - k; g.beginPath(); g.ellipse(w / 2, h * .6, 150, 36, 0, 0, 7); g.fill(); g.globalAlpha = 1; }, { center: true, order: 1 }); at(hole.mesh, .45, .08, .5); b.bills.push(hole);
    const pat = burst(b, 'PAT PAT', '#ffd23f', 1.0, 2.6, .3, .45, .1, 520);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DUSKT); ground(b, DUSKT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); hole.redraw(t); wh.redraw(t); wh.mesh.visible = t < 1.3; pat.redraw(t - 1.45); pat.mesh.visible = t > 1.45;
      const bury = t > 1.35; br.pose({ expr: bury ? 'smug' : 'squeeze', talking: !bury, item: bury ? 'shovel' : 'none', shAng: .9 + (bury ? Math.abs(Math.sin(t * 10)) * .3 : 0), armR: bury ? 1.0 : 2.4, armLen: bury ? 150 : 115, armL: bury ? .4 : .5, lean: bury ? .04 : .2, look: 1, lookY: bury ? .5 : 1 }); };
    return b; } },
  // 15 PULL-OUT REVEAL: reeds sprout out of the buried hole
  { t0: 20.5, t1: 22.2, name: 'reeds grow', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'reeds', [[0, [0, 1.3, 4.6], [0, 1.4, 0]], [1.7, [-.2, 2.2, 7.4], [0, 1.8, 0]]], { margin: 2.4 });
    const rd = new Bill(b.scene, 700, 700, 3.0, (g, w, h, t) => reedsArt(g, w, h, t, { grow: ss(.15, 1.1, t), wind: .15 }), { order: 2 }); at(rd.mesh, 0, 0, .3); b.bills.push(rd);
    const sp = new Bill(b.scene, 500, 600, 2.4, sparkles, { center: true, order: 4, depthWrite: false }); at(sp.mesh, 0, 1.5, .5); b.bills.push(sp);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 4]);
    finish(b, DAY);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); rd.redraw(t); sp.redraw(t); };
    return b; } },
  // 16 LOW ANGLE CRANE: wind sweeps the reeds against the sky
  { t0: 22.2, t1: 23.6, name: 'low angle: the wind blows', motionAmt: .25, dutch: .1, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'reedsLow', [[0, [0, .6, 5.4], [0, 2.6, 0]], [1.4, [.3, 1.2, 5.0], [0, 3.2, 0]]], { fov: 54, margin: 2.1 });
    const rd = new Bill(b.scene, 700, 700, 3.2, (g, w, h, t) => reedsArt(g, w, h, t, { wind: .7 + .3 * Math.sin(t * 2) }), { order: 2 }); at(rd.mesh, 0, 0, .8); b.bills.push(rd);
    const wd = new Bill(b.scene, 700, 600, 4, windArt, { center: true, order: 5, depthWrite: false }); at(wd.mesh, 0, 2.8, 1.2); b.bills.push(wd);
    motes(b, 'dust', [-4, 4, 0, 6, -2, 4]);
    finish(b, DAY);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); rd.redraw(t); wd.redraw(t); };
    return b; } },
  // 17 DOLLY IN: the reeds whisper; two villagers lean in to listen and gasp
  { t0: 23.6, t1: 24.9, name: 'the reeds whisper', motionAmt: .2, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 48 }); const T0 = 23.6;
    const c = P(b, 'reeds', [[0, [.1, 2.0, 7.4], [0, 1.75, 0]], [1.3, [0, 1.95, 6.6], [0, 1.7, 0]]], { fov: 48, margin: 2.1, blur: 2 });
    const rd = new Bill(b.scene, 700, 700, 3.0, (g, w, h, t) => reedsArt(g, w, h, t, { mouths: true, wind: .35, t0: T0 }), { order: 2 }); at(rd.mesh, 0, 0, 0); b.bills.push(rd);
    const v1 = VIL(b.scene, 0); at(v1.mesh, -1.15, 0, .7); b.heroes.push(v1);
    const v2 = VIL(b.scene, 3); at(v2.mesh, 1.15, 0, .7); b.heroes.push(v2);
    const wh = new Bill(b.scene, 400, 200, .8, whisperArt, { center: true, order: 5, depthWrite: false }); at(wh.mesh, -.9, 2.6, .3); wh.mesh.rotation.y = Math.PI; b.bills.push(wh);
    const wh2 = new Bill(b.scene, 400, 200, .8, whisperArt, { center: true, order: 5, depthWrite: false }); at(wh2.mesh, .9, 2.6, .3); b.bills.push(wh2);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); rd.redraw(t); wh.redraw(t); wh2.redraw(t); v1.pose({ expr: t > .75 ? 'shock' : 'worried', armL: .3, armR: 2.5, armLen: 115, lean: .08, look: 1 }); v2.pose({ expr: t > .75 ? 'shock' : 'worried', armL: 2.5, armLen: 115, armR: .3, lean: -.08, look: -1 }); };
    return b; } },
  // 18 FINALE: the wind blows the turban off; donkey ears spring up; everyone laughs; push into his face (loops to the hook)
  { t0: 24.9, t1: E, name: 'finale: king midas has donkey ears', motionAmt: .2, build() {
    const b = base({ fov: 50 }); let tt = 0;
    const c = P(b, 'reeds', [[0, [1.4, 2.3, 7.8], [0, 2.0, 0]], [1.2, [.4, 2.25, 6.6], [0, 2.1, 0]], [2.0, [0, 2.15, 5.9], [0, 2.0, 0]]], { margin: 2.3 });
    const m = MIDAS(b.scene); at(m.mesh, 0, 0, .3); b.heroes.push(m);
    const vs = [[-1.5, -.5, 0], [1.5, -.5, 1], [-.9, -1.5, 2]].map(([x, z, i]) => { const v = VIL(b.scene, i, 2.9); at(v.mesh, x, 0, z); b.heroes.push(v); return v; });
    const tb = new Bill(b.scene, 400, 400, 1.2, (g, w, h, t) => { g.save(); g.translate(w / 2, h * .7); g.scale(.55, .55); turban(g, 0, 300, t, false); g.restore(); }, { center: true, order: 6 }); b.bills.push(tb);
    const ha = [0, 1].map(i => burst(b, 'HA!', '#ffd23f', [-1.0, 1.0][i], 3.5, -.4, .55, (i - .5) * .4, 360));
    const wd = new Bill(b.scene, 700, 600, 3.6, windArt, { center: true, order: 5, depthWrite: false }); at(wd.mesh, 0, 2.6, .8); b.bills.push(wd);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, DAY); ground(b, DAY, 0); shafts(b, c, 0xfff6d0, 2, 7, .18);
    b.update = (t) => { tt = t; FILM.tiltBills = false; c(b.camera, t); wd.redraw(t); tb.redraw(t); const off = ss(.2, .9, t); at(tb.mesh, lerp(0, 2.6, off), lerp(3.0, 5.0, off), .3); tb.mesh.rotation.z = -off * 2.2; tb.mesh.visible = t > .2 && off < .99;
      const earsUp = ss(.7, .95, t); m.pose({ expr: t > .85 ? 'shock' : 'worried', turban: t < .2, ears: earsUp * (1 + .1 * Math.sin(clamp(t - .95, 0, 1) * 28) * (1 - ss(.95, 1.5, t))), armL: t > .85 ? 2.75 : .3, armR: t > .85 ? 2.75 : .3, armLen: 135, look: 0 });
      ha.forEach((h, i) => { h.redraw(t - .95 - i * .15); h.mesh.visible = t > .95 + i * .15; });
      vs.forEach((v, i) => v.pose({ expr: t > .9 ? 'happy' : 'worried', armL: t > .9 ? 2.2 + Math.sin(t * 9 + i) * .2 : .3, armR: t > .9 ? (i % 2 ? .4 : 2.0) : .3, lean: t > .9 ? Math.sin(t * 10 + i) * .08 : 0, look: i % 2 ? -1 : 1 })); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[1.46, .93], [2.23, .92], [8.69, .9], [11.09, .88], [13.70, .92], [19.94, .93], [25.64, .88]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 already shows the donkey ears (no fade to black at the end, so the Short loops cleanly)
buildFilm(shots, E);
const LOOKS = [[0.8, 0.12, '255,226,170', 0.2, 0], [0.85, 0.08, '255,246,210', 0.18, 0], [0.8, 0.06, '255,246,210', 0.18, 0], [0.5, 0.05, '255,236,160', 0.22, 0], [0.2, 0.08, '255,246,210', 0.18, 0], [0.8, 0.06, '255,246,210', 0.18, 0], [0.2, 0.08, '255,236,190', 0.2, 0], [0.8, 0.06, '255,246,210', 0.18, 0], [0.75, 0.1, '255,226,170', 0.2, 0], [0.5, 0.3, '255,226,170', 0.2, 0], [0.85, 0.12, '255,220,160', 0.2, 1], [0.85, 0.12, '255,220,160', 0.2, 1], [0.75, 0.18, '255,150,80', 0.24, 0], [0.75, 0.18, '255,150,80', 0.24, 0], [0.8, 0.05, '255,246,210', 0.18, 0], [0.5, 0.0, '255,250,220', 0.2, 0], [0.8, 0.05, '255,246,210', 0.18, 0], [0.8, 0.05, '255,246,210', 0.2, 0]];
FILM.post = looksPost(shots, LOOKS);
ready();
