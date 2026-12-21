import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H } from '../engine.js';
import { glow, bubble } from '../lib.js';
import { loadPlates, plate, tintBills } from '../engine.js';

const PL = await loadPlates({ hallLow: '/plates/thortoon11/hallLow.jpg', hallSide: '/plates/thortoon11/hallSide.jpg', hallHigh: '/plates/thortoon11/hallHigh.jpg', asgardRev: '/plates/thortoon11/asgardRev.jpg', throne: '/plates/thortoon11/throne.jpg', hall: '/plates/thortoon11/hall.jpg', bedroom: '/plates/thortoon11/bedroom.jpg', asgard: '/plates/thortoon11/asgard.jpg', aisle: '/plates/thortoon11/aisle.jpg', table: '/plates/thortoon11/table.jpg', sunset: '/plates/thortoon11/sunset.jpg' });
const words = await (await fetch('/data/thor10.words.json')).json();
VO.env = await (await fetch('/data/thor10.env.json')).json();
setWords(words, ['thor', 'wedding', 'dress', 'hammer', 'giant', 'freyja', 'no', 'loki', 'laughing', 'veil', 'silent', 'ox', 'salmon', 'mead', 'eight', 'nights', 'lap', 'bad', 'move', 'norse', 'disguise']);

// ---------- palette ----------
const RED = '#c2491d', REDD = '#8e3214', GOLD = '#f2c14e', STEEL = '#8d9aa8', STEELD = '#5d6a78', CAPE = '#b3262a', LACE = '#fbf6ec';
const GREEN = '#2f7d4a', BLOND = '#f2c14e', BLUE = '#3a64b8';

// ---------- props ----------
function mjolnir(g, x, y, ang = 0, sc = 1, glowOn = 0) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.lineJoin = 'round';
  if (glowOn > 0) { const gr = g.createRadialGradient(0, -120, 0, 0, -120, 170); gr.addColorStop(0, `rgba(170,220,255,${.7 * glowOn})`); gr.addColorStop(1, 'rgba(170,220,255,0)'); g.fillStyle = gr; g.fillRect(-180, -300, 360, 360); }
  g.strokeStyle = INK; g.lineWidth = 8;
  g.fillStyle = '#6b4423'; g.beginPath(); g.roundRect(-15, -110, 30, 140, 8); g.fill(); g.stroke();
  g.strokeStyle = '#3a2412'; g.lineWidth = 4; for (let k = -95; k < 20; k += 18) { g.beginPath(); g.moveTo(-14, k); g.lineTo(14, k + 10); g.stroke(); }
  g.fillStyle = '#9aa6b2'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(-95, -200, 190, 100, 14); g.fill(); g.stroke();
  g.fillStyle = '#c4ccd6'; g.fillRect(-85, -192, 170, 18);
  g.strokeStyle = '#4e5a66'; g.lineWidth = 5; g.beginPath(); g.moveTo(-40, -150); g.bezierCurveTo(-20, -185, 20, -115, 40, -150); g.bezierCurveTo(20, -185, -20, -115, -40, -150); g.stroke();
  g.fillStyle = '#c99a3a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(0, 38, 13, 0, 7); g.fill(); g.stroke();
  g.restore();
}
function weddingDress(g, x, y, ang, sc = 1) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.lineJoin = 'round';
  g.fillStyle = LACE; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(-40, -150); g.lineTo(40, -150); g.lineTo(55, -60); g.lineTo(150, 170); g.quadraticCurveTo(0, 205, -150, 170); g.lineTo(-55, -60); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#e3d6bd'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(-50 - k * 15, -40 + k * 35); g.quadraticCurveTo(0, -20 + k * 38, 50 + k * 15, -40 + k * 35); g.stroke(); }
  g.fillStyle = '#ff8fb0'; [-24, 0, 24].forEach(xx => { g.beginPath(); g.arc(xx, -125, 10, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); });
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-40, -150); g.quadraticCurveTo(0, -200, 40, -150); g.stroke();
  g.restore();
}
function beard(g, hx, hy, t) {
  g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 7; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(hx - 118, hy + 40);
  g.quadraticCurveTo(hx - 120, hy + 150, hx - 70, hy + 200);
  const n = 7; for (let i = 0; i <= n; i++) { const x = hx - 70 + i * 140 / n; const y = hy + (i % 2 ? 250 : 215) + Math.sin(t * 2 + i) * 3; g.lineTo(x, y); }
  g.quadraticCurveTo(hx + 120, hy + 150, hx + 118, hy + 40);
  g.quadraticCurveTo(hx + 70, hy + 130, hx, hy + 128); g.quadraticCurveTo(hx - 70, hy + 130, hx - 118, hy + 40); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = REDD; g.lineWidth = 4; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(hx + i * 24, hy + 150); g.lineTo(hx + i * 26, hy + 205); g.stroke(); }
  // mustache
  g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + 6, hy + 82); g.quadraticCurveTo(hx + s * 50, hy + 70, hx + s * 78, hy + 104); g.quadraticCurveTo(hx + s * 40, hy + 98, hx + 6, hy + 96); g.closePath(); g.fill(); g.stroke(); });
}
function wingedHelm(g, hx, hy, t) {
  g.fillStyle = STEEL; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(hx - 130, hy - 60); g.quadraticCurveTo(hx - 120, hy - 215, hx, hy - 218); g.quadraticCurveTo(hx + 120, hy - 215, hx + 130, hy - 60); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = GOLD; g.beginPath(); g.roundRect(hx - 138, hy - 88, 276, 34, 12); g.fill(); g.stroke();
  g.fillStyle = '#c4ccd6'; g.beginPath(); g.ellipse(hx - 40, hy - 170, 30, 14, -.5, 0, 7); g.fill();
  [-1, 1].forEach(s => { // wings
    const fl = Math.sin(t * 4) * .06;
    g.save(); g.translate(hx + s * 128, hy - 120); g.rotate(s * (-.35 + fl));
    g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0);
    for (let k = 0; k < 4; k++) { g.quadraticCurveTo(s * (40 + k * 25), -40 - k * 30, s * (30 + k * 28), -90 - k * 28); g.lineTo(s * (10 + k * 22), -60 - k * 26); }
    g.lineTo(0, 0); g.fill(); g.stroke(); g.restore();
  });
}
function veilOver(g, hx, hy, t, down) {
  g.lineJoin = 'round';
  // flower crown
  const cols = ['#ff8fb0', '#ffd23f', '#fff', '#9fd0ff'];
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.12 + i * .095); const x = hx + Math.cos(a) * 128, y = hy - 70 + Math.sin(a) * 120; g.fillStyle = cols[i % 4]; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); g.stroke(); }
  g.save(); g.globalAlpha = down ? .82 : .55; g.fillStyle = '#fbfbff'; g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath();
  if (down) { g.moveTo(hx - 150, hy - 150); g.quadraticCurveTo(hx, hy - 230, hx + 150, hy - 150); g.lineTo(hx + 175, hy + 120); g.quadraticCurveTo(hx, hy + 140, hx - 175, hy + 120); }
  else { g.moveTo(hx - 140, hy - 140); g.quadraticCurveTo(hx, hy - 230, hx + 140, hy - 140); g.lineTo(hx + 205, hy + 300); g.quadraticCurveTo(hx + 150, hy + 320, hx + 120, hy + 40); g.quadraticCurveTo(hx + 20, hy - 120, hx - 120, hy + 40); g.quadraticCurveTo(hx - 150, hy + 320, hx - 205, hy + 300); }
  g.closePath(); g.fill(); g.globalAlpha = 1; g.stroke();
  g.globalAlpha = .25; g.strokeStyle = '#b8b8d0'; g.lineWidth = 3; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(hx + k * 35, hy - 170); g.lineTo(hx + k * 45, hy + 120); g.stroke(); }
  g.restore();
}
// ---------- costumes ----------
const cosDress = {
  body: LACE, sleeve: LACE, sleeveFrac: .9, cuff: '#ff8fb0', leg: SKIN, arm: SKIN, shoe: '#e8e0d0',
  torso(g, cx, cy) { g.fillStyle = LACE; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = '#e3d6bd'; g.lineWidth = 4; for (let y = cy - 120; y < cy + 150; y += 36) { g.beginPath(); for (let x = cx - 140; x < cx + 140; x += 20) g.arc(x + 10, y, 10, Math.PI, 0); g.stroke(); } g.fillStyle = '#ff8fb0'; g.beginPath(); g.arc(cx, cy - 110, 16, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    // chest hair poking out of the neckline
    g.strokeStyle = RED; g.lineWidth = 5; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(cx + i * 12, cy - 150); g.quadraticCurveTo(cx + i * 12 + 6, cy - 135, cx + i * 12, cy - 122); g.stroke(); } },
  overTorso(g, cx, cy) { g.fillStyle = LACE; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 95, cy + 70); g.lineTo(cx + 95, cy + 70); g.quadraticCurveTo(cx + 190, cy + 200, cx + 200, cy + 285); g.quadraticCurveTo(cx, cy + 315, cx - 200, cy + 285); g.quadraticCurveTo(cx - 190, cy + 200, cx - 95, cy + 70); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#e3d6bd'; g.lineWidth = 4; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(cx - 100 - k * 30, cy + 90 + k * 55); g.quadraticCurveTo(cx, cy + 110 + k * 58, cx + 100 + k * 30, cy + 90 + k * 55); g.stroke(); }
    g.fillStyle = '#ff8fb0'; g.beginPath(); g.roundRect(cx - 100, cy + 55, 200, 26, 12); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); },
  head(g, hx, hy, t, st) { if (st.veil === 'down') { beard(g, hx, hy, t); veilOver(g, hx, hy, t, true); } else if (st.veil === 'up') { veilOver(g, hx, hy, t, false); beard(g, hx, hy, t); } else beard(g, hx, hy, t); },
  prop(g, x, y, a, t, st) { if (st.item === 'hammer') mjolnir(g, x, y + 20, -a * .4, .8, st.glow || 0); if (st.item === 'leg') { g.save(); g.translate(x, y); g.rotate(-.6); g.fillStyle = '#a8602a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(0, -60, 44, 70, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f4ead0'; g.beginPath(); g.roundRect(-10, -5, 20, 60, 8); g.fill(); g.stroke(); g.beginPath(); g.arc(-10, 58, 12, 0, 7); g.arc(10, 58, 12, 0, 7); g.fill(); g.stroke(); g.restore(); } },
};
const cosArmor = {
  body: STEEL, sleeve: STEELD, sleeveFrac: .5, cuff: GOLD, pant: '#4a3a2a', pantFrac: .9, shoe: '#5a3a1e', leg: SKIN, arm: SKIN,
  back(g, cx, t) { g.fillStyle = CAPE; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 14; g.beginPath(); g.moveTo(cx - 110, 590); g.lineTo(cx + 110, 590); g.lineTo(cx + 170 + w, 960); g.quadraticCurveTo(cx, 990, cx - 170 + w, 960); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = STEEL; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = STEELD; g.lineWidth = 3; for (let y = cy - 150; y < cy + 170; y += 16) for (let x = cx - 140; x < cx + 140; x += 16) { g.beginPath(); g.arc(x + ((y / 16) % 2) * 8, y, 7, 0, Math.PI); g.stroke(); }
    g.fillStyle = '#5a3a1e'; g.fillRect(cx - 140, cy + 60, 280, 34); g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(cx - 26, cy + 54, 52, 46, 8); g.fill(); g.stroke();
    [-1, 1].forEach(s => { g.fillStyle = GOLD; g.beginPath(); g.arc(cx + s * 80, cy - 120, 22, 0, 7); g.fill(); g.stroke(); }); },
  head(g, hx, hy, t, st) { beard(g, hx, hy, t); if (st.helm !== false) wingedHelm(g, hx, hy, t); },
  prop(g, x, y, a, t, st) { if (st.item === 'hammer') mjolnir(g, x, y + 20, -a * .4, .85, st.glow || 0); },
};
const cosLoki = {
  body: GREEN, sleeve: '#225a36', sleeveFrac: .9, cuff: GOLD, pant: '#1e3a26', pantFrac: .95, shoe: '#2a1a10', leg: SKIN, arm: SKIN,
  torso(g, cx, cy) { g.fillStyle = GREEN; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = GOLD; g.beginPath(); g.moveTo(cx - 90, cy - 150); g.lineTo(cx, cy + 40); g.lineTo(cx + 90, cy - 150); g.lineTo(cx + 60, cy - 150); g.lineTo(cx, cy - 20); g.lineTo(cx - 60, cy - 150); g.closePath(); g.fill(); g.fillStyle = '#1e3a26'; g.fillRect(cx - 140, cy + 70, 280, 26); },
  overTorso(g, cx, cy, t, st) { if (st.maid) { g.fillStyle = '#e9d7f2'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 90, cy + 60); g.lineTo(cx + 90, cy + 60); g.lineTo(cx + 160, cy + 285); g.quadraticCurveTo(cx, cy + 305, cx - 160, cy + 285); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(cx - 50, cy + 70); g.lineTo(cx + 50, cy + 70); g.lineTo(cx + 40, cy + 200); g.lineTo(cx - 40, cy + 200); g.closePath(); g.fill(); g.stroke(); } },
  head(g, hx, hy, t, st) {
    // long black hair framing the face
    g.fillStyle = '#1e1a1a'; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 110, hy - 70); g.quadraticCurveTo(hx + s * 150, hy + 40, hx + s * 125, hy + 170); g.lineTo(hx + s * 95, hy + 150); g.quadraticCurveTo(hx + s * 112, hy + 30, hx + s * 92, hy - 40); g.closePath(); g.fill(); g.stroke(); });
    if (st.maid) { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(hx - 120, hy - 110); g.quadraticCurveTo(hx, hy - 210, hx + 120, hy - 110); g.quadraticCurveTo(hx, hy - 150, hx - 120, hy - 110); g.fill(); g.stroke(); return; }
    // golden horned helm (Loki's look)
    g.fillStyle = GOLD; g.beginPath(); g.roundRect(hx - 120, hy - 120, 240, 40, 14); g.fill(); g.stroke();
    [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 40, hy - 115); g.bezierCurveTo(hx + s * 70, hy - 210, hx + s * 30, hy - 270, hx + s * 120, hy - 330); g.bezierCurveTo(hx + s * 70, hy - 250, hx + s * 120, hy - 180, hx + s * 95, hy - 115); g.closePath(); g.fill(); g.stroke(); });
  },
  prop(g, x, y, a, t, st) { if (st.item === 'dress') weddingDress(g, x + 30, y + 60, .15 + Math.sin(t * 4) * .08, .9); },
};
const cosFreyja = {
  body: BLUE, sleeve: BLUE, sleeveFrac: .9, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#c99a3a',
  torso(g, cx, cy) { g.fillStyle = BLUE; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = GOLD; for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(cx - 60 + k * 20, cy - 120 + Math.sin(k / 6 * Math.PI) * 30, 9, 0, 7); g.fill(); } g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); },
  overTorso(g, cx, cy) { g.fillStyle = BLUE; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 95, cy + 70); g.lineTo(cx + 95, cy + 70); g.lineTo(cx + 170, cy + 285); g.quadraticCurveTo(cx, cy + 310, cx - 170, cy + 285); g.closePath(); g.fill(); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 160, cy + 262, 320, 14); },
  head(g, hx, hy, t) { g.fillStyle = BLOND; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 100, hy - 60); for (let k = 0; k < 6; k++) { g.lineTo(hx + s * (128 + (k % 2) * 14), hy - 20 + k * 45); } g.lineTo(hx + s * 112, hy + 260); g.lineTo(hx + s * 98, hy + 220); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = GOLD; g.beginPath(); g.moveTo(hx - 70, hy - 130); for (let k = 0; k < 5; k++) { g.lineTo(hx - 70 + k * 35 + 17, hy - 175); g.lineTo(hx - 70 + (k + 1) * 35, hy - 130); } g.closePath(); g.fill(); g.stroke(); },
};
const godCos = (body, hair, extra) => ({ body, sleeve: shade(body, .8), sleeveFrac: .8, cuff: GOLD, pant: '#3a2a1e', pantFrac: .9, shoe: '#4a2e1a', leg: SKIN, arm: SKIN,
  torso(g, cx, cy) { g.fillStyle = body; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#5a3a1e'; g.fillRect(cx - 140, cy + 60, 280, 28); },
  head: extra });
const cosOdin = godCos('#5a4a7a', '#d8d8d8', (g, hx, hy) => { g.fillStyle = '#e8e8e8'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 100, hy + 70); g.quadraticCurveTo(hx, hy + 300, hx + 100, hy + 70); g.quadraticCurveTo(hx, hy + 140, hx - 100, hy + 70); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(hx - 46, hy + 10, 34, 30, 0, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 110, hy - 40); g.lineTo(hx + 120, hy + 20); g.stroke(); g.fillStyle = '#5a4a7a'; g.beginPath(); g.ellipse(hx, hy - 120, 190, 40, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(hx - 90, hy - 130); g.quadraticCurveTo(hx, hy - 300, hx + 90, hy - 130); g.fill(); g.stroke(); });
const cosHeim = godCos('#e0b44a', '#f2e6a0', (g, hx, hy) => { g.fillStyle = '#e9e2c0'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(hx - 120, hy - 120, 240, 36, 12); g.fill(); g.stroke(); });

// ---------- giants ----------
const GSKIN = '#9fb4c8', GSKD = '#7d93a8', FURG = '#6a5440';
function giantArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.scale(o.s || .9, o.s || .9); g.lineJoin = 'round'; g.lineCap = 'round';
  const br = Math.sin(t * 2) * 5, by = o.sit ? 140 : 0;
  // legs
  if (!o.sit) [-1, 1].forEach(s => { g.fillStyle = '#4a3a2e'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(s * 70 - 50, -300, 100, 280, 30); g.fill(); g.stroke(); g.fillStyle = '#2e241c'; g.beginPath(); g.ellipse(s * 80, -20, 80, 30, 0, 0, 7); g.fill(); g.stroke(); });
  // body: fur tunic
  g.fillStyle = FURG; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(-200, -700 + by + br); g.quadraticCurveTo(-250, -420 + by, -190, -250 + by); g.lineTo(190, -250 + by); g.quadraticCurveTo(250, -420 + by, 200, -700 + by + br); g.quadraticCurveTo(0, -760 + by + br, -200, -700 + by + br); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = shade(FURG, 1.25); g.lineWidth = 5; for (let i = 0; i < 40; i++) { const x = ((i * 61) % 380) - 190, y = -690 + by + ((i * 89) % 420); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y + 14, x + 2, y + 26); g.stroke(); }
  g.fillStyle = '#3a2a1e'; g.fillRect(-210, -330 + by, 420, 40); g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-40, -340 + by, 80, 60, 10); g.fill(); g.stroke();
  // arms
  const hands = [];
  [[-1, o.armL ?? .35], [1, o.armR ?? .35]].forEach(([s, a]) => {
    const sx = s * 175, sy = -650 + by + br, ex = sx + s * Math.sin(a) * 270, ey = sy + Math.cos(a) * 270;
    g.strokeStyle = INK; g.lineWidth = 92; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = GSKIN; g.lineWidth = 76; g.stroke();
    g.strokeStyle = INK; g.lineWidth = 96; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + (ex - sx) * .35, sy + (ey - sy) * .35); g.stroke(); g.strokeStyle = FURG; g.lineWidth = 80; g.stroke();
    g.fillStyle = GSKIN; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(ex, ey + 10, 46, 0, 7); g.fill(); g.stroke();
    hands.push([ex, ey + 10]);
  });
  if (o.hammer) { const [x, y] = hands[1]; mjolnir(g, x, y + 40, o.hammerAng ?? .3, 1.3); }
  // head
  const hx = (o.headDx || 0), hy = -900 + by + br;
  g.fillStyle = GSKIN; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.ellipse(hx, hy, 150, 175, 0, 0, 7); g.fill(); g.stroke();
  [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 150, hy + 10, 30, 46, 0, 0, 7); g.fill(); g.stroke(); });
  g.fillStyle = 'rgba(70,90,110,.18)'; g.beginPath(); g.ellipse(hx + 70, hy + 20, 70, 150, 0, 0, 7); g.fill();
  // icy hair + crown
  g.fillStyle = '#eef4fa'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 160, hy - 40); for (let k = 0; k <= 10; k++) g.lineTo(hx - 160 + k * 32, hy - 150 - (k % 2) * 40); g.lineTo(hx + 160, hy - 40); g.quadraticCurveTo(hx, hy - 110, hx - 160, hy - 40); g.fill(); g.stroke();
  g.fillStyle = GOLD; g.beginPath(); g.moveTo(hx - 100, hy - 150); for (let k = 0; k < 5; k++) { g.lineTo(hx - 100 + k * 40 + 20, hy - 230); g.lineTo(hx - 100 + (k + 1) * 40, hy - 150); } g.lineTo(hx + 100, hy - 120); g.lineTo(hx - 100, hy - 120); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#5ab8e8'; [-60, 0, 60].forEach(x => { g.beginPath(); g.arc(hx + x, hy - 136, 9, 0, 7); g.fill(); });
  // eyes
  const ex = o.expr || 'grin';
  [-1, 1].forEach(s => {
    const x = hx + s * 55, y = hy - 10;
    if (ex === 'dreamy') { g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y + 18); g.bezierCurveTo(x - 40, y - 8, x - 22, y - 36, x, y - 16); g.bezierCurveTo(x + 22, y - 36, x + 40, y - 8, x, y + 18); g.fill(); g.stroke(); return; }
    const r = ex === 'shock' ? 34 : 26;
    g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, r, r * 1.1, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(x + (o.look || 0) * 10, y + 4, ex === 'shock' ? 8 : 12, 0, 7); g.fill();
    g.lineWidth = 11; g.beginPath(); if (ex === 'shock') { g.moveTo(x - 30, y - r - 26); g.quadraticCurveTo(x, y - r - 40, x + 30, y - r - 26); } else { g.moveTo(x - s * 36, y - r - 4); g.lineTo(x + s * 30, y - r - 22); } g.stroke();
  });
  g.fillStyle = GSKD; g.beginPath(); g.ellipse(hx, hy + 40, 30, 22, 0, 0, 7); g.fill();
  // beard
  g.fillStyle = '#eef4fa'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 140, hy + 40); g.quadraticCurveTo(hx - 150, hy + 230, hx, hy + 310); g.quadraticCurveTo(hx + 150, hy + 230, hx + 140, hy + 40); g.quadraticCurveTo(hx, hy + 120, hx - 140, hy + 40); g.fill(); g.stroke();
  // mouth
  g.fillStyle = '#3a1418'; g.lineWidth = 7;
  if (ex === 'shock') { g.beginPath(); g.ellipse(hx, hy + 110, 34, 44, 0, 0, 7); g.fill(); g.stroke(); }
  else if (ex === 'dreamy') { g.beginPath(); g.moveTo(hx - 50, hy + 92); g.quadraticCurveTo(hx, hy + 140, hx + 50, hy + 92); g.stroke(); }
  else if (ex === 'worried') { g.beginPath(); g.moveTo(hx - 46, hy + 118); g.quadraticCurveTo(hx, hy + 88, hx + 46, hy + 118); g.stroke(); }
  else { g.beginPath(); g.moveTo(hx - 70, hy + 86); g.quadraticCurveTo(hx, hy + 160, hx + 70, hy + 86); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(hx - 56, hy + 88, 112, 16); }
  if (o.hearts) for (let k = 0; k < 4; k++) { const u = (t * .6 + k / 4) % 1; const x = hx + Math.sin(k * 2.1 + t * 2) * 140, y = hy - 220 - u * 280; g.globalAlpha = 1 - u; g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 5; const s = 26; g.beginPath(); g.moveTo(x, y + s); g.bezierCurveTo(x - s * 2, y - s * .3, x - s, y - s * 1.6, x, y - s * .6); g.bezierCurveTo(x + s, y - s * 1.6, x + s * 2, y - s * .3, x, y + s); g.fill(); g.stroke(); g.globalAlpha = 1; }
  g.restore();
}
function textBurst(g, w, h, t, txt, col = '#ffd23f', rot = -.12) {
  const pop = 1 + .25 * (1 - ss(0, .2, t)); g.save(); g.translate(w / 2, h / 2); g.rotate(rot + Math.sin(t * 6) * .03); g.scale(pop, pop);
  g.font = '700 120px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = INK; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
}

function TH(scene, cos, h) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair: RED, ...st }); return x; }
function giant(scene, worldH, opts, x, z, s) { const b = new Bill(scene, 900, 1300, worldH, (g, w, h, t) => giantArt(g, w, h, t, opts()), { fog: true }); at(b.mesh, x, 0, z); b.isGiant = true; b.wH = worldH; return b; }

// ---------- painted-plate shots ----------
function meadBarrel(g, w, h, t, tip) {
  g.save(); g.translate(w / 2, h * .78); g.rotate(-tip * 1.2); g.lineJoin = 'round';
  g.fillStyle = '#8a5a30'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(-90, -150); g.quadraticCurveTo(-120, 0, -90, 150); g.lineTo(90, 150); g.quadraticCurveTo(120, 0, 90, -150); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#4a4a4a'; g.lineWidth = 14; [-95, 95].forEach(y => { g.beginPath(); g.moveTo(-104, y); g.lineTo(104, y); g.stroke(); });
  g.strokeStyle = '#5a3a1e'; g.lineWidth = 4; [-45, 0, 45].forEach(x => { g.beginPath(); g.moveTo(x, -148); g.lineTo(x * 1.1, 148); g.stroke(); });
  if (tip > .3) { g.fillStyle = '#e8b04a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-60, -150); g.quadraticCurveTo(-30 + Math.sin(t * 20) * 10, -260, 10, -330); g.lineTo(40, -320); g.quadraticCurveTo(10, -250, 40, -150); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff6dc'; g.beginPath(); g.arc(-10, -160, 30, 0, 7); g.fill(); }
  g.restore();
}
function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [] }; }
// a shot on a painted plate: k = plate key, keys = camera keyframes, tint = light colour for characters
function P(b, k, keys, o = {}) { const A = keys[0], Z = keys[keys.length - 1]; const mid = (i) => A[i].map((v, j) => (v + Z[i][j]) / 2); plate(b.scene, PL[k], o.from === 'start' ? A[1] : mid(1), o.from === 'start' ? A[2] : mid(2), { d: o.d ?? 22, margin: o.margin ?? 1.8, fov: o.fov || 50, dy: o.dy || 0, dx: o.dx || 0, blur: o.blur || 0 }); return kf(keys); }
function finish(b, tint) { tintBills([...b.heroes, ...b.bills], tint); }
// ---------- v6 depth layers: near-camera foreground props (parallax + soft focus) and floating motes ----------
const FGDRAW = {
  pillar: [360, 1600, (g, w, h) => { const gr = g.createLinearGradient(30, 0, w - 30, 0); gr.addColorStop(0, '#4a2c16'); gr.addColorStop(.35, '#a4703f'); gr.addColorStop(.6, '#8a5a30'); gr.addColorStop(1, '#3c2210'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.rect(30, -10, w - 60, h + 20); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(40,20,8,.55)'; g.lineWidth = 5; for (let y = 40; y < h; y += 70) { g.beginPath(); g.moveTo(60, y); g.bezierCurveTo(140, y + 30, 220, y - 30, w - 60, y + 10); g.stroke(); }
    [220, 760, 1300].forEach(y => { g.fillStyle = '#5f6a74'; g.fillRect(24, y, w - 48, 60); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(24, y, w - 48, 60); g.fillStyle = '#c9d1d8'; for (let x = 60; x < w - 40; x += 70) { g.beginPath(); g.arc(x, y + 30, 9, 0, 7); g.fill(); } }); }],
  marble: [360, 1600, (g, w, h) => { const gr = g.createLinearGradient(30, 0, w - 30, 0); gr.addColorStop(0, '#8d93a6'); gr.addColorStop(.4, '#f4f1ea'); gr.addColorStop(.7, '#d9d6cf'); gr.addColorStop(1, '#7d8396'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.rect(40, -10, w - 80, h + 20); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(120,120,140,.45)'; g.lineWidth = 6; for (let x = 90; x < w - 60; x += 55) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    [300, 1100].forEach(y => { g.fillStyle = '#f2c14e'; g.fillRect(28, y, w - 56, 70); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(28, y, w - 56, 70); g.fillStyle = '#3a64b8'; g.beginPath(); g.arc(w / 2, y + 35, 18, 0, 7); g.fill(); g.stroke(); }); }],
  icepillar: [360, 1600, (g, w, h) => { const gr = g.createLinearGradient(30, 0, w - 30, 0); gr.addColorStop(0, '#1f2b45'); gr.addColorStop(.4, '#6f87a8'); gr.addColorStop(.7, '#50668a'); gr.addColorStop(1, '#18213a'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.rect(30, -10, w - 60, h + 20); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(14,20,36,.6)'; g.lineWidth = 6; for (let y = 0; y < h; y += 150) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y + 12); g.stroke(); }
    g.fillStyle = '#e6f3ff'; g.strokeStyle = INK; g.lineWidth = 6; for (let x = 50; x < w - 50; x += 60) { g.beginPath(); g.moveTo(x, 260); g.lineTo(x + 26, 260); g.lineTo(x + 13, 330 + (x % 3) * 25); g.closePath(); g.fill(); g.stroke(); } }],
  banner: [420, 1300, (g, w, h) => { g.fillStyle = '#3a2412'; g.fillRect(0, 20, w, 34); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(0, 20, w, 34); g.fillStyle = '#b3262a'; g.beginPath(); g.moveTo(40, 54); g.lineTo(w - 40, 54); g.lineTo(w - 40, h - 160); g.lineTo(w / 2, h - 40); g.lineTo(40, h - 160); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#f2c14e'; g.lineWidth = 14; g.beginPath(); g.moveTo(70, 80); g.lineTo(w - 70, 80); g.lineTo(w - 70, h - 180); g.lineTo(w / 2, h - 80); g.lineTo(70, h - 180); g.closePath(); g.stroke();
    g.save(); g.translate(w / 2, h * .45); g.strokeStyle = '#f2c14e'; g.lineWidth = 16; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(0, (k - 1) * 120, 80, 50, k * .5, 0, 7); g.stroke(); } g.restore(); }],
  candles: [520, 900, (g, w, h, t) => { g.strokeStyle = INK; g.lineWidth = 10; g.fillStyle = '#2b2b31'; g.beginPath(); g.moveTo(w / 2 - 20, 360); g.lineTo(w / 2 + 20, 360); g.lineTo(w / 2 + 70, h - 10); g.lineTo(w / 2 - 70, h - 10); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.roundRect(70, 320, w - 140, 44, 20); g.fill(); g.stroke();
    [[130, 210], [w / 2, 160], [w - 130, 210]].forEach(([x, top], i) => { g.fillStyle = '#f4ead0'; g.beginPath(); g.roundRect(x - 28, top, 56, 320 - top, 10); g.fill(); g.stroke(); const f = 1 + .12 * Math.sin((t || 0) * 13 + i * 2); const gl = g.createRadialGradient(x, top - 40, 0, x, top - 40, 120); gl.addColorStop(0, 'rgba(255,210,120,.75)'); gl.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = gl; g.fillRect(x - 120, top - 160, 240, 240);
      g.fillStyle = '#ffb030'; g.beginPath(); g.ellipse(x, top - 34 * f, 20, 38 * f, 0, 0, 7); g.fill(); g.fillStyle = '#fff3b0'; g.beginPath(); g.ellipse(x, top - 26 * f, 9, 20 * f, 0, 0, 7); g.fill(); }); }],
  brazier: [560, 800, (g, w, h, t) => { g.strokeStyle = INK; g.lineWidth = 10; g.fillStyle = '#f2c14e'; g.beginPath(); g.moveTo(60, 330); g.lineTo(w - 60, 330); g.lineTo(w - 150, 470); g.lineTo(150, 470); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.roundRect(w / 2 - 40, 470, 80, h - 520, 10); g.fill(); g.stroke(); g.beginPath(); g.roundRect(w / 2 - 130, h - 60, 260, 50, 14); g.fill(); g.stroke();
    const f = 1 + .1 * Math.sin((t || 0) * 11); const gl = g.createRadialGradient(w / 2, 260, 0, w / 2, 260, 260); gl.addColorStop(0, 'rgba(255,200,90,.7)'); gl.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = gl; g.fillRect(0, 0, w, 560);
    g.fillStyle = '#ff8a1e'; g.beginPath(); g.moveTo(110, 330); g.quadraticCurveTo(w / 2 - 60, 120 * f, w / 2, 40 / f); g.quadraticCurveTo(w / 2 + 60, 120 * f, w - 110, 330); g.closePath(); g.fill(); g.fillStyle = '#ffe27a'; g.beginPath(); g.moveTo(190, 330); g.quadraticCurveTo(w / 2, 170 * f, w - 190, 330); g.closePath(); g.fill(); }],
};
function fg(b, kind, x, y, z, h, blur = 7, o = {}) {
  const [cw, ch, draw] = FGDRAW[kind];
  const bl = new Bill(b.scene, cw, ch, h, (g, w, hh, t) => { const px = typeof blur === 'function' ? blur(t) : blur; g.filter = px > .3 ? `blur(${px}px)` : 'none'; draw(g, w, hh, t); g.filter = 'none'; }, { center: !!o.center, order: 5, depthWrite: false });
  at(bl.mesh, x, y, z); bl.isFg = true; b.bills.push(bl); if (o.anim) (b.fgAnim = b.fgAnim || []).push(bl); return bl;
}

// place a foreground prop relative to the shot's opening camera so it frames the edge of the picture
function fgRel(b, c, kind, side, dist, vis, h, blur = 7, o = {}) {
  const cam = b.camera.clone(); c(cam, o.at || 0); cam.updateMatrixWorld();
  const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd); const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
  const p = cam.position.clone().addScaledVector(fwd, dist); const halfH = Math.tan(cam.fov / 2 * Math.PI / 180) * dist, halfW = halfH * (9 / 16);
  const [cw, ch] = FGDRAW[kind]; const pw = h * cw / ch;
  p.addScaledVector(right, side * (halfW - vis * 2 * halfW + pw / 2));
  let y = 0; if (o.reach != null) y = p.y - halfH + o.reach * 2 * halfH - h; else if (o.hang != null) y = p.y + halfH - h * o.hang; else if (o.y != null) y = o.y;
  return fg(b, kind, p.x, y, p.z, h, blur, o);
}

// ---------- v7 grounding + lighting ----------
const SHADOW_TEX = ctex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 62); gr.addColorStop(0, 'rgba(0,0,0,.95)'); gr.addColorStop(.5, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
function softShadow(scene, r, op) { const geo = new THREE.PlaneGeometry(r * 2.6, r * 1.3); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: SHADOW_TEX, transparent: true, opacity: op, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; scene.add(m); return m; }
const BEAM_TEX = ctex(128, 512, (g) => { const v = g.createLinearGradient(0, 0, 0, 512); v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 128, 512); g.globalCompositeOperation = 'destination-in'; const hgr = g.createLinearGradient(0, 0, 128, 0); hgr.addColorStop(0, 'rgba(0,0,0,0)'); hgr.addColorStop(.5, 'rgba(0,0,0,1)'); hgr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = hgr; g.fillRect(0, 0, 128, 512); });
function shafts(b, c, color, n = 3, dist = 7, op = .16) {
  const cam = b.camera.clone(); c(cam, 0); cam.updateMatrixWorld(); const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd); const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
  const halfW = Math.tan(cam.fov / 2 * Math.PI / 180) * dist * 9 / 16;
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.9 + i * .25, 11), new THREE.MeshBasicMaterial({ map: BEAM_TEX, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); const p = cam.position.clone().addScaledVector(fwd, dist + i * .8).addScaledVector(right, (-.7 + i * .7) * halfW); m.position.set(p.x, 4.2, p.z); m.lookAt(cam.position.x, 4.2, cam.position.z); m.rotateZ(.38); m.renderOrder = 3; b.scene.add(m); const ph = i * 1.7; m.userData.update = (t) => { m.material.opacity = op * (.75 + .25 * Math.sin(t * .9 + ph)); }; }
}
// shadows under everyone + firelight flicker on the characters (tint pulses with the fire)
function ground(b, tint, flick) {
  b.heroes.forEach(h => { h.shadow.material.map = SHADOW_TEX; h.shadow.material.opacity = .9; h.shadow.material.needsUpdate = true; h.shadow.geometry = new THREE.PlaneGeometry(1.9, 1.0); });
  b.bills.filter(x => x.isGiant).forEach(x => { const sh = softShadow(b.scene, x.wH * .2, .85); sh.position.set(x.mesh.position.x, .02, x.mesh.position.z); });
  if (flick) { const base = new THREE.Color(tint); const o = new THREE.Object3D(); b.scene.add(o); o.userData.update = (t) => { const k = 1 + flick * (Math.sin(t * 9.1) * .5 + Math.sin(t * 13.7 + 1) * .3 + Math.sin(t * 23.3 + 2) * .2); const col = base.clone().multiplyScalar(k); [...b.heroes, ...b.bills].forEach(x => { if (x.mat && !x.isFg) x.mat.color.copy(col); }); }; }
}
function animFg(b, t) { (b.fgAnim || []).forEach(x => x.redraw(t)); }
const MOTE = { embers: [0xffa040, .075, [0, .35, 0], .95, 60], dust: [0xfff0c8, .05, [.04, .06, 0], .55, 110], sparkle: [0xfff6b0, .06, [0, .12, 0], .8, 80], frost: [0xd6ecff, .055, [.03, -.12, 0], .7, 110] };
function motes(b, kind, box) { const [color, size, vel, op, n] = MOTE[kind]; particles(b.scene, n, { box, color, size, vel, add: true, opacity: op, jitter: .15 }); }
// rack focus: a blurred copy of the plate fades over the sharp one
function rackPlate(b, k, keys, o = {}) { const A = keys[0], Z = keys[keys.length - 1]; const mid = (i) => A[i].map((v, j) => (v + Z[i][j]) / 2);
  const po = { d: o.d ?? 22, margin: o.margin ?? 1.8, fov: o.fov || 50 };
  plate(b.scene, PL[k], mid(1), mid(2), po); const soft = plate(b.scene, PL[k], mid(1), mid(2), { ...po, blur: 10 }); soft.renderOrder = -9; soft.material.transparent = true; soft.position.add(new THREE.Vector3().subVectors(new THREE.Vector3(...mid(1)), soft.position).multiplyScalar(.002));
  return { cam: kf(keys), soft: (a) => { soft.material.opacity = a; } }; }

const WARM = 0xfff0de, COOL = 0xeef2ff, SUN = 0xffe6cc, DAY = 0xffffff;


// Shot plan v5 (Bryce: real camera angles — face close-ups, zoom in/out, angles from around the room; no shake).
// Hero head centre is ~0.61 x height; giant head ~0.62 x height (standing).
const HEAD = (h, x, z, y0 = 0) => [x, y0 + h * .61, z];
const E = 37.9;
const shots = [
  // 1 HOOK: wide two-shot that dollies straight into the bride's veiled face
  { t0: 0, t1: 4.3, name: 'hook: dolly into the bride', motionAmt: .4, whipOut: 1, whipAmt: .3, build() {
    const b = base(); const hb = [-1, 0, .3];
    const c = P(b, 'hall', [[0, [-.95, 2.3, 3.7], [-1, 2.08, .3]], [1.5, [-.85, 2.4, 4.3], [-.95, 2.1, .3]], [4.3, [1.0, 3.2, 9.4], [.75, 3.0, 0]]], { margin: 2.1 }); // v10 hook: open close on the bearded bride, then pull out to the smitten giant
    const th = giant(b.scene, 7.4, () => ({ expr: 'dreamy', hearts: true, armL: .2, armR: .5, look: -1 }), 1.9, -.8); b.bills.push(th);
    const h = TH(b.scene, cosDress, 3.4); at(h.mesh, ...hb); b.heroes.push(h);
    fgRel(b, c, 'pillar', 1, 3.0, .24, 7, 9, { reach: 1.1, at: 4.3 }); fgRel(b, c, 'candles', -1, 2.4, .24, 1.5, 6, { anim: true, reach: .3, at: 4.3 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 7]); motes(b, 'dust', [-3, 3, 0, 6, 0, 9]);
    finish(b, WARM); ground(b, WARM, .06); shafts(b, c, 0xffd29a, 3, 7, 0.28);
    b.update = (t) => { c(b.camera, t); animFg(b, t); th.redraw(t); h.pose({ expr: t < 1.5 ? 'smug' : 'determined', veil: t < 1.5 ? 'up' : 'down', armL: t < 1.5 ? 2.2 : .2, armR: 1.1, item: 'leg', look: t < 1.5 ? 0 : .5, bob: .6 }); };
    return b; } },
  // 2 REVEAL: start on Thor's shocked face, pull back and swing to reveal the empty rack
  { t0: 4.3, t1: 6.5, name: 'face -> reveal empty rack', motionAmt: .3, whipIn: 1, whipAmt: .3, build() {
    const b = base(); const hx = 1, hz = .6;
    const c = P(b, 'bedroom', [[0, [1.15, 2.3, 4.0], [1, 2.05, .6]], [2.2, [-.2, 3, 8.2], [.2, 3.1, 0]]], { margin: 2.4 });
    const h = TH(b.scene, cosArmor, 3.3); at(h.mesh, hx, 0, hz); b.heroes.push(h);
    const q = new Bill(b.scene, 300, 300, 1.2, (g, w, hh, t) => textBurst(g, w, hh, t, '?', '#ffd23f', 0), { center: true }); at(q.mesh, -.4, 5.3, -.5); b.bills.push(q);
    fgRel(b, c, 'banner', -1, 4.2, .16, 2.6, 10, { hang: .75 }); motes(b, 'dust', [-3, 3, 0, 6, -1, 9]);
    finish(b, WARM); ground(b, WARM, 0); shafts(b, c, 0xfff1c4, 2, 6, 0.40);
    b.update = (t) => { c(b.camera, t); animFg(b, t); q.redraw(t); q.mesh.visible = t > 1; h.pose({ expr: 'shock', armL: 2.4, armR: .3, look: -1, lookY: -1 }); };
    return b; } },
  // 3 LOW ANGLE: camera on the floor looking up at the giant as he names his price
  { t0: 6.5, t1: 9.6, name: 'low angle: thrym names his price', motionAmt: .4, dutch: .12, build() {
    const b = base({ fov: 56 }); FILM.tiltBills = true;
    const c = P(b, 'hallLow', [[0, [.4, .5, 6.4], [0, 5.2, 0]], [3.1, [-.3, .6, 5.2], [-.2, 5.6, 0]]], { fov: 56 });
    const th = giant(b.scene, 8, () => ({ expr: 'grin', hammer: true, hammerAng: -.6, armR: -.4, armL: .4, look: -1 }), .3, -.5); b.bills.push(th);
    const bub = new Bill(b.scene, 640, 520, 2.6, (g, w, h, t) => { bubble(g, 320, 200, 560, 330, 520, 480); g.save(); g.translate(320, 190); const s = 1 + .08 * Math.sin(t * 6); g.scale(s, s); g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 60); g.bezierCurveTo(-110, -10, -60, -100, 0, -45); g.bezierCurveTo(60, -100, 110, -10, 0, 60); g.fill(); g.stroke(); g.restore(); g.font = '700 70px Fredoka'; g.textAlign = 'center'; g.lineWidth = 14; g.strokeStyle = INK; g.strokeText('FREYJA', 320, 320); g.fillStyle = '#ffd23f'; g.fillText('FREYJA', 320, 320); }, { center: true }); at(bub.mesh, -1.4, 7.6, -.2); b.bills.push(bub);
    fgRel(b, c, 'candles', 1, 2.2, .3, 1.3, 8, { anim: true, reach: .3 }); motes(b, 'embers', [-3, 3, 0, 8, -2, 6]);
    finish(b, WARM); ground(b, WARM, .05); shafts(b, c, 0xffd29a, 2, 6, 0.24);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); th.redraw(t); bub.redraw(t); bub.mesh.scale.setScalar(ss(.4, .8, t)); };
    return b; } },
  // 4 REVERSE ANGLE: Freyja close-up, rainbow bridge behind, quick push
  { t0: 9.6, t1: 11.0, name: 'freyja close-up, reverse angle', motionAmt: .3, build() {
    const b = base({ fov: 46 }); FILM.tiltBills = false;
    const c = P(b, 'asgardRev', [[0, [.25, 2.35, 4.6], [0, 2.1, 0]], [1.4, [.1, 2.15, 3.7], [0, 2.05, 0]]], { fov: 46, blur: 4 });
    const f = new Hero(b.scene, cosFreyja, 3.3); at(f.mesh, 0, 0, 0); b.heroes.push(f);
    const no = new Bill(b.scene, 512, 300, .9, (g, w, h, t) => textBurst(g, w, h, t, 'NO!', '#ff5a5a'), { center: true }); at(no.mesh, .15, 3.05, .4); b.bills.push(no);
    fgRel(b, c, 'marble', -1, 2.6, .22, 7, 10, { reach: 1.15 }); motes(b, 'sparkle', [-3, 3, 0, 6, -2, 5]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); no.redraw(t); f.pose({ expr: 'determined', hair: BLOND, armL: -.5, armR: -.5, armLen: 120, headDx: Math.sin(t * 16) * 14, lean: Math.sin(t * 16) * .03 }); };
    return b; } },
  // 5 TILT DOWN: from the lightbulb down to Loki's smug face, Thor in the background
  { t0: 11.0, t1: 13.0, name: 'bulb tilt-down to loki', motionAmt: .3, build() {
    const b = base(); FILM.tiltBills = false;
    const c = P(b, 'asgard', [[0, [-.8, 4.6, 3.4], [-.9, 4.5, 0]], [2, [-.5, 2.2, 3.6], [-.4, 2.1, 0]]], { blur: 2 });
    const l = new Hero(b.scene, cosLoki, 3.3); at(l.mesh, -.9, 0, 0); b.heroes.push(l);
    const h = TH(b.scene, cosArmor, 3.3); at(h.mesh, 1.3, 0, -1.6); b.heroes.push(h);
    const bulb = new Bill(b.scene, 300, 360, 1.1, (g, w, hh, t) => { const on = t > .25 ? 1 : 0; g.fillStyle = on ? '#fff3a0' : '#ddd'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(150, 150, 95, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#aaa'; g.fillRect(105, 240, 90, 60); g.strokeRect(105, 240, 90, 60); if (on) { g.strokeStyle = '#ffd23f'; g.lineWidth = 10; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; g.beginPath(); g.moveTo(150 + Math.cos(a) * 115, 150 + Math.sin(a) * 115); g.lineTo(150 + Math.cos(a) * 140, 150 + Math.sin(a) * 140); g.stroke(); } } }, { center: true }); at(bulb.mesh, -.9, 4.4, 0); b.bills.push(bulb);
    motes(b, 'sparkle', [-3, 3, 0, 7, -2, 5]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); bulb.redraw(t); l.pose({ expr: 'smug', hair: '#1e1a1a', armR: 1.5, armL: .3, item: 'dress', look: 1 }); h.pose({ expr: t > .6 ? 'shock' : 'worried', armL: .3, armR: .3, look: -1 }); };
    return b; } },
  // 6 CRANE DOWN: start high above the laughing gods, sink down to the miserable bride
  { t0: 13.0, t1: 15.6, name: 'crane down over the laughing gods', motionAmt: .3, build() {
    const b = base(); FILM.tiltBills = false;
    const c = P(b, 'asgard', [[0, [.3, 5.2, 10.4], [0, 1.6, -.5]], [2.2, [-.2, 2.5, 6.2], [0, 2.1, 0]], [2.6, [0, 2.15, 3.0], [0, 2.05, .6]]], { margin: 2.8 }); // ends with a push-through into the bride
    const h = TH(b.scene, cosDress, 3.3); at(h.mesh, 0, 0, .6); b.heroes.push(h);
    const gods = [[cosOdin, -2.45, -.1, '#d8d8d8'], [cosLoki, 2.45, -.1, '#1e1a1a'], [cosHeim, -1.35, -.9, '#f2e6a0'], [cosFreyja, 1.35, -.9, BLOND]].map(([cs, x, z, hair]) => { const g = new Hero(b.scene, cs, 3.1); at(g.mesh, x, 0, z); b.heroes.push(g); g.hair = hair; return g; });
    const ha = [0, 1, 2].map(i => { const bb = new Bill(b.scene, 400, 200, .9, (g, w, hh, t) => textBurst(g, w, hh, t + i * .3, 'HA!', '#ffd23f', (i - 1) * .25), { center: true }); at(bb.mesh, [-2.45, 2.45, -1.35][i], [4.2, 4.3, 4.6][i], [-.1, -.1, -.9][i]); b.bills.push(bb); return bb; });
    fgRel(b, c, 'marble', 1, 4.0, .22, 9, 8, { reach: 1.15 }); motes(b, 'sparkle', [-4, 4, 0, 8, -3, 8]);
    finish(b, DAY); ground(b, DAY, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); ha.forEach(x => x.redraw(t)); h.pose({ expr: 'sad', veil: 'up', armL: .2, armR: .2, look: 0, lookY: -1 });
      gods.forEach((g, i) => g.pose({ expr: 'happy', hair: g.hair, armL: 2.2 + Math.sin(t * 9 + i) * .2, armR: .5, lean: Math.sin(t * 10 + i) * .08, dy: 0, bob: .8 })); };
    return b; } },
  // 7 TRACKING: low camera backs away as the bride strides down the aisle toward us
  { t0: 15.6, t1: 16.9, name: 'tracking: she walks in', motionAmt: .2, build() {
    const b = base({ fov: 54 }); FILM.tiltBills = false;
    const c = P(b, 'aisle', [[0, [0, 1.4, 7], [0, 2.2, 0]], [1.3, [0, 1.5, 5.4], [0, 2.3, -1]]], { fov: 54 });
    const gs = [-2.6, 2.6].map((x, i) => { const gg = giant(b.scene, 6.2, () => ({ expr: 'grin', look: i ? -1 : 1 }), x, -3); b.bills.push(gg); return gg; });
    const h = TH(b.scene, cosDress, 3.3); b.heroes.push(h);
    fgRel(b, c, 'icepillar', -1, 2.4, .2, 7, 9, { reach: 1.15 }); fgRel(b, c, 'icepillar', 1, 2.8, .18, 7, 9, { reach: 1.15 }); motes(b, 'frost', [-3, 3, 0, 7, -3, 7]);
    finish(b, COOL); ground(b, COOL, 0); shafts(b, c, 0xbfd8ff, 2, 7, 0.24);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); gs.forEach(g => g.redraw(t)); at(h.mesh, 0, 0, 1 - t * 1.1); h.pose({ expr: 'determined', veil: 'down', walk: 1, armL: .3, armR: .3 }); };
    return b; } },
  // 8 EXTREME CLOSE-UP: slow push into the veil, background melted into blur
  { t0: 16.9, t1: 19.1, name: 'tilt up: feet to veil', motionAmt: .15, whipOut: -1, whipAmt: .3, build() {
    const b = base({ fov: 38 }); FILM.tiltBills = false;
    const c = P(b, 'throne', [[0, [.25, .9, 3.9], [0, .5, 0]], [1.5, [.1, 2.0, 3.6], [0, 2.0, 0]], [2.2, [.05, 2.05, 3.4], [0, 2.02, 0]]], { fov: 38, blur: 9 });
    const h = TH(b.scene, cosDress, 3.3); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    fgRel(b, c, 'candles', -1, 1.6, .3, 1.0, 9, { anim: true, reach: .25 }); motes(b, 'frost', [-2, 2, 0, 4, -1, 4]);
    finish(b, COOL); ground(b, COOL, .03);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); h.pose({ expr: 'squeeze', veil: 'down', armL: .2, armR: .2, bob: .2 }); };
    return b; } },
  // 9 SIDE ANGLE: across the feast table, trucking sideways as the ox disappears
  { t0: 19.1, t1: 20.95, name: 'side angle: the ox vanishes', motionAmt: .2, whipIn: -1, whipAmt: .18, build() {
    const b = base({ fov: 48 }); FILM.tiltBills = false;
    const RK = rackPlate(b, 'hallSide', [[0, [-1.4, 2.6, 7.2], [-.6, 2.3, 0]], [2.5, [1.2, 2.4, 6.4], [.4, 2.2, 0]]], { fov: 48, margin: 2.3 }); const c = RK.cam;
    const h = TH(b.scene, cosDress, 3.3); at(h.mesh, -.5, 0, -.3); b.heroes.push(h);
    const ox = new Bill(b.scene, 700, 400, 1.2, (g, w, hh, t) => { const k = clamp(1 - t / 2.2, 0, 1); g.fillStyle = '#d9dde2'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(350, 340, 330, 50, 0, 0, 7); g.fill(); g.stroke();
      if (k > .05) { g.save(); g.translate(350, 330); g.scale(k, k); g.fillStyle = '#a8602a'; g.beginPath(); g.ellipse(0, -110, 260, 120, 0, 0, 7); g.fill(); g.stroke(); [-170, -70, 70, 170].forEach(x => { g.beginPath(); g.roundRect(x - 22, -60, 44, 80, 14); g.fill(); g.stroke(); }); g.fillStyle = '#7a3a14'; g.beginPath(); g.ellipse(-40, -160, 120, 30, -.1, 0, 7); g.fill(); g.restore(); }
      else { g.fillStyle = '#f4ead0'; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.roundRect(170 + i * 70, 300, 50, 16, 8); g.fill(); g.stroke(); } } }); at(ox.mesh, .1, .05, .9); b.bills.push(ox);
    const gu = giant(b.scene, 6.2, () => ({ expr: 'shock', look: -1 }), 2.6, -2.6); b.bills.push(gu);
    fgRel(b, c, 'candles', 1, 2.0, .34, 1.2, (t) => 1 + ss(.1, 1.1, t) * 9, { anim: true, reach: .34 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 7]);
    finish(b, WARM); ground(b, WARM, .06);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); RK.soft(1 - ss(.1, 1.1, t)); ox.redraw(t); gu.redraw(t); h.pose({ expr: 'happy', veil: 'down', item: 'leg', armL: 2.3 + Math.sin(t * 14) * .3, armR: 2.3 + Math.cos(t * 14) * .3, bob: 1.5, dy: Math.sin(t * 14) * 8 }); };
    return b; } },
  // 10 INSERT: top-down close-up on the platter, fast push
  { t0: 20.95, t1: 21.6, name: 'reaction: giant double-take', motionAmt: .3, build() {
    const b = base({ fov: 48 }); FILM.tiltBills = false; let gt = 0;
    const c = P(b, 'hall', [[0, [.3, 3.9, 4.6], [0, 4.5, -1]], [.65, [.15, 4.1, 3.9], [0, 4.6, -1]]], { fov: 48, blur: 4 });
    const gi = giant(b.scene, 7.2, () => ({ expr: gt > .22 ? 'shock' : 'grin', look: -1, armL: .3, armR: gt > .22 ? 2.4 : .4, headDx: gt > .22 && gt < .4 ? Math.sin(gt * 60) * 26 : 0 }), 0, -1); b.bills.push(gi);
    const q = new Bill(b.scene, 420, 260, .9, (g, w, hh, t) => textBurst(g, w, hh, t, '?!', '#ffd23f', .15), { center: true }); at(q.mesh, .9, 6.2, -.8); b.bills.push(q);
    fgRel(b, c, 'candles', -1, 1.9, .24, 1.1, 8, { anim: true, reach: .26 }); motes(b, 'embers', [-3, 3, 1, 7, -2, 5]);
    finish(b, WARM); ground(b, WARM, .06);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); animFg(b, t); gi.redraw(t); q.redraw(t); q.mesh.visible = t > .22; };
    return b; } },
  { t0: 21.6, t1: 22.6, name: 'insert: eight salmon', motionAmt: .2, build() {
    const b = base({ fov: 46 }); FILM.tiltBills = false;
    const c = P(b, 'table', [[0, [0, 2.6, 6.6], [0, 2.3, 0]], [1, [0, 2.4, 5.2], [0, 2.2, 0]]], { fov: 46 });
    const fish = new Bill(b.scene, 800, 500, 1.5, (g, w, hh, t) => { const n = Math.max(0, 8 - Math.floor(t / .1)); for (let i = 0; i < 8; i++) { const x = 110 + (i % 4) * 190, y = 150 + Math.floor(i / 4) * 160; if (i >= n) { g.fillStyle = '#f4ead0'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 60, y); g.lineTo(x + 60, y); g.stroke(); for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x + k * 18, y - 18); g.lineTo(x + k * 18, y + 18); g.stroke(); } continue; }
      g.fillStyle = '#ff8a6a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, 70, 34, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x + 60, y); g.lineTo(x + 100, y - 30); g.lineTo(x + 100, y + 30); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x - 40, y - 6, 6, 0, 7); g.fill(); }
      g.font = '700 90px Fredoka'; g.textAlign = 'center'; g.lineWidth = 16; g.strokeStyle = INK; const s = String(Math.max(0, 8 - Math.floor(t / .1))); g.strokeText('x' + s, 700, 470); g.fillStyle = '#ffd23f'; g.fillText('x' + s, 700, 470); }, { center: true }); at(fish.mesh, 0, 1.5, 1.4); b.bills.push(fish);
    motes(b, 'dust', [-2, 2, 1, 4, 0, 6]);
    finish(b, WARM); ground(b, WARM, .06);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); fish.redraw(t); };
    return b; } },
  // 11 HIGH ANGLE: from the rafters looking down — bride, barrels, gasping giants around her
  { t0: 22.6, t1: 24.4, name: 'high angle: mead', motionAmt: .25, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = true;
    const c = P(b, 'hallHigh', [[0, [0, 9.5, 8.5], [0, .8, -.5]], [1.8, [-.4, 8.2, 7], [0, .9, -.4]]], { margin: 1.9 });
    const h = TH(b.scene, cosDress, 3.3); at(h.mesh, -1.3, 0, 1.2); b.heroes.push(h);
    const brs = [0, 1, 2].map(i => { const br = new Bill(b.scene, 300, 500, 1.6, (g, w, hh, t) => meadBarrel(g, w, hh, t, ss(i * .45, i * .45 + .35, t)), { center: true }); at(br.mesh, -.4 + i * .65, .8, 1.5 - i * .25); b.bills.push(br); return br; });
    const gs = [[-2.3, -2.6, -1], [2.5, -2.8, 1]].map(([x, z, lk]) => { const gg = giant(b.scene, 6.2, () => ({ expr: 'shock', look: -lk }), x, z); b.bills.push(gg); return gg; });
    const gasp = new Bill(b.scene, 600, 260, 1.3, (g, w, hh, t) => textBurst(g, w, hh, t, 'GASP!', '#9fd8ff', .1), { center: true }); at(gasp.mesh, 1.4, 6.6, -2.4); b.bills.push(gasp);
    motes(b, 'embers', [-3, 3, 0, 7, -3, 4]);
    finish(b, WARM); ground(b, WARM, .09);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); gs.forEach(g => g.redraw(t)); brs.forEach(x => x.redraw(t)); gasp.redraw(t); h.pose({ expr: 'happy', veil: 'down', armL: .3, armR: 2.6, bob: .6, lookY: -1 }); };
    return b; } },
  // 12 OVER THE SHOULDER: Loki big and soft in the foreground, the giant's face listening
  { t0: 24.4, t1: 26.8, name: 'over-the-shoulder: loki whispers', motionAmt: .25, dutch: -.13, build() {
    const b = base({ fov: 46 }); FILM.tiltBills = false;
    const c = P(b, 'throne', [[0, [-.9, 3.9, 5.4], [.6, 4.4, -1]], [2.4, [-.6, 4.1, 4.4], [.7, 4.6, -1]]], { fov: 46, blur: 3 });
    const th = giant(b.scene, 7.6, () => ({ expr: 'worried', look: -1, armL: .3, armR: .3, headDx: -30 }), .9, -1.2); b.bills.push(th);
    const l = new Hero(b.scene, cosLoki, 3.3); at(l.mesh, -1.05, 1.6, 2.6); b.heroes.push(l);
    const wh = new Bill(b.scene, 400, 200, .8, (g, w, hh, t) => { g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { const u = (t * 1.5 + k / 3) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.arc(60 + u * 260, 100, 30 + k * 6, -.9, .9); g.stroke(); } g.globalAlpha = 1; }, { center: true }); at(wh.mesh, -.2, 3.6, 1); b.bills.push(wh);
    motes(b, 'frost', [-3, 3, 1, 7, -2, 5]);
    finish(b, COOL); ground(b, COOL, .03);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); th.redraw(t); wh.redraw(t); l.pose({ expr: 'smug', maid: true, hair: '#1e1a1a', armL: .3, armR: 2.5, look: 1, lookY: -1 }); };
    return b; } },
  // 13 LOW-ANGLE CLOSE-UP: the smitten giant's face, slow push
  { t0: 26.8, t1: 27.75, name: 'low close-up: smitten giant', motionAmt: .25, build() {
    const b = base({ fov: 44 }); FILM.tiltBills = true;
    const c = P(b, 'hallLow', [[0, [0, 2.4, 6], [0, 4.9, -1]], [2.1, [0, 2.8, 4.7], [0, 5, -1]]], { fov: 44 });
    const th = giant(b.scene, 8, () => ({ expr: 'dreamy', hearts: true, armL: 2.6, armR: 2.6 }), 0, -1); b.bills.push(th);
    motes(b, 'embers', [-3, 3, 0, 8, -2, 6]);
    finish(b, WARM); ground(b, WARM, .05); shafts(b, c, 0xffd29a, 2, 6, 0.20);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); th.redraw(t); };
    return b; } },
  // 14 FOLLOW THE HAMMER: track the hammer down from the giant's hands into her lap, end on her eyes
  { t0: 27.75, t1: 28.9, name: "POV: the giant looks down at his bride", motionAmt: .2, build() {
    const b = base({ fov: 52 }); FILM.tiltBills = true;
    const c = P(b, 'hallHigh', [[0, [-1.9, 7.6, 4.0], [-2.4, .9, -2.0]], [1.15, [-2.0, 7.1, 3.4], [-2.4, 1.0, -2.0]]], { fov: 52, margin: 1.9 });
    const h = TH(b.scene, cosDress, 3.3); at(h.mesh, -1.7, 0, .2); b.heroes.push(h);
    const hearts = new Bill(b.scene, 500, 300, 1.3, (g, w, hh, t) => { [[120, 180, 0], [250, 120, .5], [380, 170, 1]].forEach(([x, y, ph]) => { const s = .8 + .2 * Math.sin(t * 6 + ph * 3); g.save(); g.translate(x, y - (t * 40) % 60); g.scale(s, s); g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-55, -5, -30, -50, 0, -22); g.bezierCurveTo(30, -50, 55, -5, 0, 30); g.fill(); g.stroke(); g.restore(); }); }, { center: true }); at(hearts.mesh, -1.7, 4.0, .4); b.bills.push(hearts);
    motes(b, 'embers', [-3, 3, 0, 6, -3, 3]);
    finish(b, WARM); ground(b, WARM, .08);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); hearts.redraw(t); h.pose({ expr: 'happy', veil: 'down', armL: .2, armR: 2.2 + Math.sin(t * 9) * .35, lookY: 1, bob: .4 }); };
    return b; } },
  { t0: 28.9, t1: 32.4, name: 'follow the hammer into her lap', motionAmt: .2, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = false;
    const c = P(b, 'hall', [[0, [1.6, 4.4, 5.4], [1.4, 4.2, 0]], [2.4, [.1, 2.3, 4.6], [-.2, 1.8, 0]], [3.5, [-.4, 2.2, 3.7], [-.4, 2.0, 0]]]);
    const th = giant(b.scene, 7.6, () => ({ expr: 'dreamy', armL: .3, armR: .9, look: -1 }), 2.1, -1.2); b.bills.push(th);
    const h = TH(b.scene, cosDress, 3.3); at(h.mesh, -.4, 0, 0); b.heroes.push(h);
    const hm = new Bill(b.scene, 400, 400, 1.5, (g, w, hh, t) => mjolnir(g, 200, 300, 1.4 - ss(0, 2.4, t) * 1.2, 1, ss(2.2, 3.4, t)), { center: true }); b.bills.push(hm);
    fgRel(b, c, 'candles', 1, 2.0, .25, 1.2, 7, { anim: true, reach: .28 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 6]); motes(b, 'dust', [-2, 2, 1, 5, 0, 5]);
    finish(b, WARM); ground(b, WARM, .06); shafts(b, c, 0xffd29a, 2, 7, 0.24);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); th.redraw(t); hm.redraw(t); const u = ss(0, 2.4, t); at(hm.mesh, lerp(1.6, -.3, u), lerp(4.2, 1.0, u), lerp(.4, .5, u)); h.pose({ expr: t > 2.4 ? 'smug' : 'worried', veil: 'down', armL: .2, armR: .2, look: 1, lookY: t > 2 ? 1 : -.5 }); };
    return b; } },
  // 15 LOW ANGLE WHIP: veil flies, lightning, camera rips backwards from the floor
  { t0: 32.4, t1: 33.6, name: 'bad move: low-angle whip back', motionAmt: .5, dutch: .2, build() {
    const b = base({ fov: 56 }); FILM.tiltBills = true;
    const c = P(b, 'hallLow', [[0, [0, .9, 3.2], [0, 3.4, 0]], [.32, [0, .88, 3.4], [0, 3.45, 0]], [1.2, [0, .7, 6.6], [0, 3.8, 0]]], { fov: 56 }); // speed ramp: hold, then rip back
    const h = TH(b.scene, cosDress, 3.4); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const veil = new Bill(b.scene, 500, 400, 1.6, (g) => { g.fillStyle = 'rgba(251,251,255,.85)'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(40, 80); g.quadraticCurveTo(250, -20, 460, 80); g.lineTo(420, 360); g.quadraticCurveTo(250, 400, 80, 360); g.closePath(); g.fill(); g.stroke(); }, { center: true }); b.bills.push(veil);
    const bolts = new Bill(b.scene, 900, 1200, 6, (g, w, hh, t) => { if (Math.floor(t * 12) % 3 === 0) return; g.lineCap = 'round'; g.lineJoin = 'round'; [[150, 1], [750, -1], [450, 0]].forEach(([x0, s]) => { const pts = [[x0, 0]]; for (let k = 1; k < 7; k++) pts.push([x0 + s * k * 30 + R(-50, 50), k * 160]); [26, 10].forEach((lw, j) => { g.lineWidth = lw; g.strokeStyle = j ? '#ffffff' : 'rgba(140,200,255,.55)'; g.beginPath(); pts.forEach((p, q) => q ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); }); }); }, { center: true }); at(bolts.mesh, 0, 5, -2); b.bills.push(bolts);
    finish(b, 0xf2f6ff); ground(b, 0xf2f6ff, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); animFg(b, t); bolts.redraw(t); const u = ss(0, .5, t); at(veil.mesh, -1 - u * 3, 3 + u * 3, .4); veil.mesh.rotation.z = u * 2; h.pose({ expr: 'determined', veil: 'none', item: 'hammer', glow: 1, armR: 2.7, armL: .5 }); };
    return b; } },
  // 16 FINALE: arc around the pair at sunset, then pull out wide
  { t0: 33.6, t1: E, name: 'finale: arc and pull out', motionAmt: .2, build() {
    const b = base({ fov: 50 }); FILM.tiltBills = false;
    const c = P(b, 'sunset', [[0, [1.6, 2.3, 4.6], [-.2, 2.2, 0]], [2.2, [0, 2.5, 6], [-.3, 2.4, 0]], [4.3, [-1, 3.2, 8.6], [-.3, 2.8, 0]]], { margin: 2 });
    const h = TH(b.scene, cosArmor, 3.3); at(h.mesh, .9, 0, 0); b.heroes.push(h);
    const l = new Hero(b.scene, cosLoki, 3.3); at(l.mesh, -3.4, 0, -.4); b.heroes.push(l);
    fgRel(b, c, 'brazier', 1, 2.4, .3, 1.5, 8, { anim: true, reach: .36 }); motes(b, 'dust', [-4, 4, 0, 6, -2, 9]);
    finish(b, SUN); ground(b, SUN, 0); shafts(b, c, 0xffc58a, 3, 7, 0.24);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); h.pose({ expr: 'happy', item: 'hammer', armR: 2.5, armL: .3, look: -1 }); { const u = ss(0, 1.3, t); at(l.mesh, lerp(-3.4, -1.5, u), 0, -.4); } l.pose({ expr: 'smug', hair: '#1e1a1a', item: 'dress', armR: 1.4, armL: .3, look: 1, walk: t < 1.3 ? 1 : 0 }); };
    return b; } },
];

// v9 rhythm: quick snap-zoom punch-ins on the punchline words (timed to the voiceover)
const PUNCH = [[3.12, .94], [8.72, .9], [18.24, .94], [20.80, .88], [23.68, .88], [31.36, .93], [32.62, .9], [34.72, .9]];
shots.forEach(sh => { const bld = sh.build; sh.build = function () { const b = bld.call(this); const up = b.update; let f0 = null;
  b.update = (t) => { up(t); if (f0 == null) f0 = b.camera.fov; const g = sh.t0 + t; let k = 1; PUNCH.forEach(([p, amt]) => { const d = g - p; if (d > -.02 && d < .75) { const e = d < .07 ? ss(-.02, .07, d) : 1 - ss(.3, .75, d); k = Math.min(k, 1 - (1 - amt) * e); } }); b.camera.fov = f0 * k; b.camera.updateProjectionMatrix(); };
  return b; }; });
FILM.fadeIn = false; // the first frame must already show the joke
buildFilm(shots, E);
const LOOKS = [[0.35, 0.45, '255,170,80', 0.22, 1], [0.08, 0.12, '255,236,170', 0.2, 0], [0.5, 0.08, '255,190,110', 0.18, 1], [0.86, 0.05, '255,246,200', 0.2, 0], [0.72, 0.04, '255,246,200', 0.18, 0], [0.7, 0.04, '255,246,200', 0.16, 0], [0.5, 0.33, '150,190,255', 0.22, 0], [0.5, 0.06, '140,180,255', 0.18, 0], [0.88, 0.62, '255,180,90', 0.22, 1], [0.35, 0.45, '255,170,80', 0.22, 1], [0.5, 0.18, '255,180,90', 0.2, 1], [0.55, 0.48, '255,150,60', 0.26, 1], [0.5, 0.08, '140,180,255', 0.16, 0], [0.5, 0.06, '255,180,100', 0.18, 1], [0.55, 0.48, '255,150,60', 0.2, 1], [0.4, 0.5, '255,160,70', 0.22, 1], [0, 0, '0,0,0', 0, 0], [0.92, 0.36, '255,150,80', 0.26, 0]];
FILM.post = (g, t) => { { const i = shots.findIndex(q => t >= q.t0 && t < q.t1); const L = LOOKS[i]; if (L && L[3] > 0) { const fl = L[4] ? (1 + .18 * Math.sin(t * 9.1) + .1 * Math.sin(t * 15.3)) : 1; const gr = g.createRadialGradient(L[0] * W, L[1] * H, 0, L[0] * W, L[1] * H, H * .75); gr.addColorStop(0, `rgba(${L[2]},${Math.min(.5, L[3] * 1.3 * fl)})`); gr.addColorStop(1, `rgba(${L[2]},0)`); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(0, 0, W, H); const sx = (1 - L[0]) * W, sy = Math.min(1, 1.1 - L[1]) * H; const sh = g.createRadialGradient(sx, sy, 0, sx, sy, H * .7); sh.addColorStop(0, 'rgba(40,30,60,.28)'); sh.addColorStop(1, 'rgba(40,30,60,0)'); g.globalCompositeOperation = 'multiply'; g.fillStyle = sh; g.fillRect(0, 0, W, H); g.restore(); } } if (t > 32.4 && t < 33.1) { const f = 1 - ss(32.4, 33.1, t); g.fillStyle = `rgba(220,240,255,${f * .85})`; g.fillRect(0, 0, W, H); } };
ready();
