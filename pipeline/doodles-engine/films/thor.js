import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H } from '../engine.js';
import { glow, torch, barrel, shield, banner, column, rock, tree, bubble } from '../lib.js';

const words = await (await fetch('/data/thor.words.json')).json();
VO.env = await (await fetch('/data/thor.env.json')).json();
setWords(words, ['wedding', 'dress', 'hammer', 'giant', 'freyja', 'no', 'loki', 'laughing', 'veil', 'silent', 'ox', 'salmon', 'mead', 'eight', 'nights', 'lap', 'bad', 'move', 'norse', 'disguise']);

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

// ---------- sets ----------
function giantHall(scene, o = {}) {
  scene.background = new THREE.Color('#1a1210');
  scene.fog = new THREE.Fog(0x24180f, 18, 60);
  lights(scene, { sky: 0xffd8b0, ground: 0x4a3020, sun: 0xffb070, sunI: 1.7, hemi: 1.2, sunPos: [3, 10, 8] });
  const fl = M(new THREE.PlaneGeometry(60, 60), toon(0xffffff, { map: TX.stone('#6a5a4a', [10, 10]) }), 0); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const back = M(new THREE.PlaneGeometry(60, 16), toon(0xffffff, { map: TX.planks('#5a3a22', [6, 2]) }), 0); back.position.set(0, 8, -9); scene.add(back);
  [-1, 1].forEach(s => { const side = M(new THREE.PlaneGeometry(40, 16), toon(0xffffff, { map: TX.planks('#4a3020', [4, 2]) }), 0); side.position.set(s * 12, 8, 5); side.rotation.y = -s * Math.PI / 2; scene.add(side); });
  for (let i = -3; i <= 3; i++) { const p = M(new THREE.CylinderGeometry(.45, .55, 16, 12), toon(0xffffff, { map: TX.planks('#6a4428', [1, 3]) }), .05); p.position.set(i * 4, 8, -8.2); scene.add(p); }
  const beam = M(new THREE.BoxGeometry(60, .8, .8), '#3a2414', .05); beam.position.set(0, 11, -8); scene.add(beam);
  [-9, -3, 3, 9].forEach((x, i) => shield(scene, x, 5.5, -8.6, 0, 1.3, i % 2 ? '#c99a3a' : '#9fb4c8', i % 2 ? '#2a58b0' : '#7a2a22'));
  [-6, 0, 6].forEach(x => torch(scene, x, 3, -8.4, 1.1));
  banner(scene, -10.5, 0, -7.5, .2, '#2a3a5a', '#c8dcef'); banner(scene, 10.5, 0, -7.5, -.2, '#2a3a5a', '#c8dcef');
  // feast table
  if (!o.noTable) {
    const top = M(new THREE.BoxGeometry(14, .35, 3), toon(0xffffff, { map: TX.planks('#8a5a30', [4, 1]) }), .05); top.position.set(0, 1.35, o.tz ?? 0); scene.add(top);
    [[-6.5, -1.2], [6.5, -1.2], [-6.5, 1.2], [6.5, 1.2]].forEach(([x, z]) => { const l = M(new THREE.BoxGeometry(.4, 1.2, .4), '#5a3a1e', .03); l.position.set(x, .6, (o.tz ?? 0) + z); scene.add(l); });
    const cloth = M(new THREE.BoxGeometry(14.2, .04, 1.4), '#c8dcef', .02); cloth.position.set(0, 1.55, (o.tz ?? 0) + .2); scene.add(cloth);
    for (let i = 0; i < 6; i++) { const cup = M(new THREE.CylinderGeometry(.16, .12, .4, 10), '#c99a3a', .02); cup.position.set(-5.5 + i * 2.1, 1.75, (o.tz ?? 0) + R(-.8, .8)); scene.add(cup); }
    for (let i = 0; i < 4; i++) { const br = M(new THREE.SphereGeometry(.3, 10, 8), '#c98a4a', .02); br.scale.set(1.3, .7, 1); br.position.set(-5 + i * 3.3, 1.72, (o.tz ?? 0) - .7); scene.add(br); }
  }
  for (let i = 0; i < 3; i++) barrel(scene, -10 + i * 1.3, 0, -6.5, 1.2);
  glow(scene, 0, 3, -7, 22, '#ff9a4a', .25);
  particles(scene, 60, { tex: dotTex('#ffb060'), size: .08, box: [-10, 10, 0, 8, -8, 2], vel: [0, .4, 0], jitter: .3, add: true });
}
function asgard(scene, o = {}) {
  sky(scene, o.top || '#3d7bd8', o.mid || '#8fc4f2', o.bot || '#ffe3a8', { fog: [o.fogc || 0xf2d8a8, 40, 300] });
  lights(scene, { sky: 0xffffff, ground: 0x9a7a40, sun: o.sunC || 0xfff1d0, sunI: 2.1, hemi: 1.4, sunPos: [6, 14, 10] });
  const gr = M(new THREE.PlaneGeometry(400, 400), toon(0xffffff, { map: TX.ground('#7fbf5a', [40, 40], '#5a9a3c') }), 0); gr.rotation.x = -Math.PI / 2; scene.add(gr);
  const plaza = M(new THREE.CircleGeometry(9, 40), toon(0xffffff, { map: TX.marble('#efe4c8', [3, 3]) }), 0); plaza.rotation.x = -Math.PI / 2; plaza.position.y = .02; scene.add(plaza);
  // golden hall
  const hall = new THREE.Group(); const body = M(new THREE.BoxGeometry(14, 6, 6), toon(0xffffff, { map: TX.planks('#c98a3a', [3, 1]) }), .06); body.position.y = 3; hall.add(body);
  const rs = new THREE.Shape(); rs.moveTo(-8, 0); rs.lineTo(0, 4.5); rs.lineTo(8, 0); rs.lineTo(-8, 0); const rg = new THREE.ExtrudeGeometry(rs, { depth: 7, bevelEnabled: false }); rg.translate(0, 0, -3.5);
  const roof = M(rg, toon('#f2c14e', { emissive: new THREE.Color('#6a4a10'), emissiveIntensity: .3 }), .06); roof.position.y = 6; hall.add(roof);
  [-1, 1].forEach(s => { const sn = M(new THREE.ConeGeometry(.5, 2.2, 6), '#f2c14e', .03); sn.position.set(s * 7.6, 10, 0); sn.rotation.z = s * .6; hall.add(sn); });
  const door = M(new THREE.BoxGeometry(2.4, 3.6, .2), '#5a3a1e', .03); door.position.set(0, 1.8, 3.05); hall.add(door);
  at(hall, 0, 0, -16); scene.add(hall); glow(scene, 0, 8, -15, 18, '#ffd76a', .2);
  for (let i = -2; i <= 2; i++) if (i) column(scene, i * 4, 0, -10, 5, .4, TX.marble('#efe4c8', [1, 2]), '#f2c14e');
  // bifrost arc
  const cols = ['#ff5a5a', '#ffa84a', '#ffe24a', '#5ad06a', '#4aa8ff', '#9a6aff'];
  cols.forEach((c, i) => { const arc = new THREE.Mesh(new THREE.TorusGeometry(60 - i * 1.6, .8, 8, 64, Math.PI), basic(c, { transparent: true, opacity: .75, fog: false })); arc.position.set(40, 0, -140); arc.rotation.y = -.3; scene.add(arc); });
  for (let i = 0; i < 8; i++) cloud(scene, R(-60, 60), R(14, 26), R(-120, -60), R(1.5, 3));
  for (let i = 0; i < 10; i++) { const a = R(0, Math.PI), r = R(16, 40); tree(scene, Math.cos(a) * r, 0, -Math.sin(a) * r - 4, R(1.2, 2), '#3f8f3a', '#6b4423', i % 3 ? 'round' : 'pine'); }
}
function homeWall(scene) {
  scene.background = new THREE.Color('#2a1a12');
  lights(scene, { sky: 0xffe0c0, ground: 0x6a3a20, sun: 0xffc080, sunI: 1.9, hemi: 1.3, sunPos: [3, 6, 8] });
  const fl = M(new THREE.PlaneGeometry(30, 30), toon(0xffffff, { map: TX.planks('#8a5a30', [6, 6]) }), 0); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const wall = M(new THREE.PlaneGeometry(30, 12), toon(0xffffff, { map: TX.planks('#7a4a28', [5, 2]) }), 0); wall.position.set(0, 6, -3); scene.add(wall);
  const plaque = M(new THREE.BoxGeometry(3, 2.4, .2), '#5a3420', .05); plaque.position.set(0, 4.6, -2.85); scene.add(plaque);
  [-1, 1].forEach(s => { const hk = M(new THREE.TorusGeometry(.18, .06, 8, 16, Math.PI), '#c99a3a', .02); hk.position.set(s * .6, 4.9, -2.65); hk.rotation.z = Math.PI; scene.add(hk); });
  shield(scene, -4, 4.4, -2.8, 0, 1.4, '#c99a3a', '#9e2b25'); shield(scene, 4, 4.4, -2.8, 0, 1.4, '#9fb4c8', '#2a58b0');
  torch(scene, -6, 2.4, -2.6, 1); torch(scene, 6, 2.4, -2.6, 1);
  const outline = new Bill(scene, 512, 512, 2, (g, w, h, t) => { g.setLineDash([22, 18]); g.lineWidth = 12; g.strokeStyle = '#f4ead0'; g.save(); g.translate(256, 300); g.beginPath(); g.roundRect(-150, -200, 300, 150, 20); g.roundRect(-24, -50, 48, 210, 12); g.stroke(); g.restore(); g.setLineDash([]);
    textBurst(g, w, 140, t, '?', '#ffd23f', 0); }, { face: false });
  outline.mesh.position.set(0, 3.6, -2.7);
  return outline;
}
function TH(scene, cos, h) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair: RED, ...st }); return x; }
function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [] }; }
function giant(scene, worldH, opts, x, z, s) { const b = new Bill(scene, 900, 1300, worldH, (g, w, h, t) => giantArt(g, w, h, t, opts()), { fog: true }); at(b.mesh, x, 0, z); return b; }

const E = 37.9;
const shots = [
  { t0: 0, t1: 4.3, name: 'hook: bride at the giant feast', build() {
    const b = base(); giantHall(b.scene, { tz: 1.6 });
    const th = giant(b.scene, 7.6, () => ({ expr: 'dreamy', hearts: true, sit: true, armL: .2, armR: .5, look: -1 }), 1.9, -.6); b.bills.push(th);
    const h = TH(b.scene, cosDress, 3.5); at(h.mesh, -.6, .55, -.3); b.heroes.push(h);
    const ox = new Bill(b.scene, 512, 256, .7, (g, w, hh, t) => { g.fillStyle = '#e8e8e8'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(256, 200, 230, 40, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#a8602a'; g.beginPath(); g.ellipse(256, 140, 180, 80, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#7a3a14'; g.beginPath(); g.ellipse(220, 110, 80, 22, -.2, 0, 7); g.fill(); }); at(ox.mesh, .5, 1.55, 1.6); b.bills.push(ox);
    const c = kf([[0, [.2, 4, 7.6], [.2, 3.3, 0]], [4.3, [-.2, 3.8, 6.2], [-.2, 3.3, 0]]]);
    b.update = (t) => { c(b.camera, t); th.redraw(t); h.pose({ expr: 'determined', veil: 'down', armL: .2, armR: 1.1, item: 'leg', look: .5, bob: .6 }); };
    return b; } },
  { t0: 4.3, t1: 6.5, name: 'empty hook', zoom: 'in', build() {
    const b = base(); const ol = homeWall(b.scene);
    const h = TH(b.scene, cosArmor, 3.2); at(h.mesh, 1.1, 0, .4); b.heroes.push(h);
    const c = kf([[0, [0, 4.2, 4.6], [0, 4, -2.7]], [2.2, [.5, 3.4, 7.6], [.5, 3, -2.7]]]);
    b.update = (t) => { c(b.camera, t); ol.redraw(t); h.pose({ expr: 'shock', armL: 2.4, armR: .3, look: -1, lookY: -1 }); };
    return b; } },
  { t0: 6.5, t1: 9.6, name: 'thrym names his price', build() {
    const b = base({ fov: 52 }); giantHall(b.scene, { noTable: true });
    const th = giant(b.scene, 8, () => ({ expr: 'grin', hammer: true, hammerAng: -.6, armR: -.4, armL: .4, look: -1 }), .4, -1); b.bills.push(th);
    const bub = new Bill(b.scene, 640, 520, 3, (g, w, h, t) => { bubble(g, 320, 200, 560, 330, 520, 480); g.save(); g.translate(320, 190); const s = 1 + .08 * Math.sin(t * 6); g.scale(s, s); g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 60); g.bezierCurveTo(-110, -10, -60, -100, 0, -45); g.bezierCurveTo(60, -100, 110, -10, 0, 60); g.fill(); g.stroke(); g.restore(); g.font = '700 70px Fredoka'; g.textAlign = 'center'; g.lineWidth = 14; g.strokeStyle = INK; g.strokeText('FREYJA', 320, 320); g.fillStyle = '#ffd23f'; g.fillText('FREYJA', 320, 320); }, { center: true }); at(bub.mesh, -1.3, 7.8, .4); b.bills.push(bub);
    const c = kf([[0, [.6, 5.4, 11.5], [-.2, 5.6, -1]], [3.1, [.2, 6, 9.6], [-.3, 6, -1]]]);
    b.update = (t) => { c(b.camera, t); th.redraw(t); bub.redraw(t); bub.mesh.scale.setScalar(ss(0, .35, t)); };
    return b; } },
  { t0: 9.6, t1: 11.0, name: 'freyja says no', build() {
    const b = base(); asgard(b.scene);
    const f = new Hero(b.scene, cosFreyja, 3.2); at(f.mesh, 0, 0, 0); b.heroes.push(f);
    const no = new Bill(b.scene, 512, 300, 1.6, (g, w, h, t) => textBurst(g, w, h, t, 'NO!', '#ff5a5a'), { center: true }); at(no.mesh, .8, 4, .4); b.bills.push(no);
    const c = kf([[0, [0, 2.6, 5.6], [0, 2.3, 0]], [1.4, [.3, 2.7, 4.8], [.1, 2.4, 0]]]);
    b.update = (t) => { c(b.camera, t); no.redraw(t); f.pose({ expr: 'determined', hair: BLOND, armL: -.5, armR: -.5, armLen: 120, headDx: Math.sin(t * 16) * 14, lean: Math.sin(t * 16) * .03 }); };
    return b; } },
  { t0: 11.0, t1: 13.0, name: 'loki has an idea', zoom: 'in', build() {
    const b = base(); asgard(b.scene);
    const l = new Hero(b.scene, cosLoki, 3.2); at(l.mesh, -.9, 0, 0); b.heroes.push(l);
    const h = TH(b.scene, cosArmor, 3.2); at(h.mesh, 1.6, 0, -.6); b.heroes.push(h);
    const bulb = new Bill(b.scene, 300, 360, 1.1, (g, w, hh, t) => { const on = t > .25 ? 1 : 0; g.fillStyle = on ? '#fff3a0' : '#ddd'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(150, 150, 95, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#aaa'; g.fillRect(105, 240, 90, 60); g.strokeRect(105, 240, 90, 60); if (on) { g.strokeStyle = '#ffd23f'; g.lineWidth = 10; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; g.beginPath(); g.moveTo(150 + Math.cos(a) * 115, 150 + Math.sin(a) * 115); g.lineTo(150 + Math.cos(a) * 140, 150 + Math.sin(a) * 140); g.stroke(); } } }, { center: true }); at(bulb.mesh, -.9, 4.3, 0); b.bills.push(bulb);
    const c = kf([[0, [-.4, 2.8, 5.8], [-.2, 2.6, 0]], [2, [.2, 2.7, 6.4], [.2, 2.4, 0]]]);
    b.update = (t) => { c(b.camera, t); bulb.redraw(t); l.pose({ expr: 'smug', hair: '#1e1a1a', armR: 1.5, armL: .3, item: 'dress', look: 1 }); h.pose({ expr: t > .6 ? 'shock' : 'worried', hair: RED, armL: .3, armR: .3, look: -1 }); };
    return b; } },
  { t0: 13.0, t1: 15.6, name: 'the gods laugh', build() {
    const b = base(); asgard(b.scene);
    const h = TH(b.scene, cosDress, 3.2); at(h.mesh, 0, 0, .6); b.heroes.push(h);
    const gods = [[cosOdin, -2.6, -1.4, '#d8d8d8'], [cosLoki, 2.5, -1.2, '#1e1a1a'], [cosHeim, -1.2, -3, '#f2e6a0'], [cosFreyja, 1.5, -3.2, BLOND]].map(([c, x, z, hair]) => { const g = new Hero(b.scene, c, 3.1); at(g.mesh, x, 0, z); b.heroes.push(g); g.hair = hair; return g; });
    const ha = [0, 1, 2].map(i => { const bb = new Bill(b.scene, 400, 200, .9, (g, w, hh, t) => textBurst(g, w, hh, t + i * .3, 'HA!', '#ffd23f', (i - 1) * .25), { center: true }); at(bb.mesh, [-2.6, 2.5, 0][i], [4.3, 4.4, 5][i], [-1.2, -1, -2.6][i]); b.bills.push(bb); return bb; });
    const c = kf([[0, [0, 2.9, 7.4], [0, 2.5, 0]], [2.6, [-.3, 2.6, 6], [0, 2.4, 0]]]);
    b.update = (t) => { c(b.camera, t); ha.forEach(x => x.redraw(t)); h.pose({ expr: 'sad', veil: 'up', armL: .2, armR: .2, look: 0 });
      gods.forEach((g, i) => g.pose({ expr: 'happy', hair: g.hair, armL: 2.2 + Math.sin(t * 9 + i) * .2, armR: .5, maid: false, lean: Math.sin(t * 10 + i) * .06, dy: -Math.abs(Math.sin(t * 10 + i)) * 14 })); };
    return b; } },
  { t0: 15.6, t1: 16.9, name: 'you walk in', zoom: 'in', build() {
    const b = base({ fov: 54 }); giantHall(b.scene, { tz: -4 });
    const gs = [-4, 0, 4].map((x, i) => { const gg = giant(b.scene, 6.4, () => ({ expr: 'grin', sit: true, look: i - 1 }), x, -5.8); b.bills.push(gg); return gg; });
    const h = TH(b.scene, cosDress, 3.2); b.heroes.push(h);
    const c = kf([[0, [0, 2.4, 7], [0, 2.4, 0]], [1.3, [0, 2.6, 6], [0, 2.6, 0]]]);
    b.update = (t) => { c(b.camera, t); gs.forEach(g => g.redraw(t)); at(h.mesh, 0, 0, 1.5 - t * .8); h.pose({ expr: 'determined', veil: 'down', walk: 1, armL: .3, armR: .3 }); };
    return b; } },
  { t0: 16.9, t1: 19.1, name: 'veil down. silent.', build() {
    const b = base({ fov: 40 }); giantHall(b.scene, { noTable: true });
    const h = TH(b.scene, cosDress, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const c = kf([[0, [0, 2.6, 4.2], [0, 2.55, 0]], [2.2, [0, 2.65, 3.2], [0, 2.6, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'squeeze', veil: 'down', armL: .2, armR: .2, bob: .2 }); };
    return b; } },
  { t0: 19.1, t1: 21.6, name: 'an entire ox', zoom: 'in', build() {
    const b = base({ fov: 48 }); giantHall(b.scene, { tz: 1.2 });
    const h = TH(b.scene, cosDress, 3.4); at(h.mesh, -.2, .55, -.6); b.heroes.push(h);
    const ox = new Bill(b.scene, 700, 400, 1.2, (g, w, hh, t) => { const k = clamp(1 - t / 2.2, 0, 1); g.fillStyle = '#e8e8e8'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(350, 340, 330, 50, 0, 0, 7); g.fill(); g.stroke();
      if (k > .05) { g.save(); g.translate(350, 330); g.scale(k, k); g.fillStyle = '#a8602a'; g.beginPath(); g.ellipse(0, -110, 260, 120, 0, 0, 7); g.fill(); g.stroke(); [-170, -70, 70, 170].forEach(x => { g.beginPath(); g.roundRect(x - 22, -60, 44, 80, 14); g.fill(); g.stroke(); }); g.fillStyle = '#7a3a14'; g.beginPath(); g.ellipse(-40, -160, 120, 30, -.1, 0, 7); g.fill(); g.restore(); }
      else { g.fillStyle = '#f4ead0'; g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.roundRect(170 + i * 70, 300, 50, 16, 8); g.fill(); g.stroke(); } } }); at(ox.mesh, .5, 1.55, 1.6); b.bills.push(ox);
    const gu = giant(b.scene, 6.5, () => ({ expr: 'shock', sit: true, look: -1 }), 2.3, -2.8); b.bills.push(gu);
    const crumbs = particles(b.scene, 40, { tex: dotTex('#c98a4a', false), size: .12, box: [-1, 1, 1.6, 3.4, 0, 1.4], vel: [0, -1.4, .2], jitter: .6 });
    const c = kf([[0, [.3, 4.2, 6.8], [.3, 2.9, 0]], [2.5, [.6, 4.4, 7.8], [.6, 3.1, 0]]]);
    b.update = (t) => { c(b.camera, t); ox.redraw(t); gu.redraw(t); h.pose({ expr: 'happy', veil: 'down', armL: 2.3 + Math.sin(t * 14) * .3, armR: 2.3 + Math.cos(t * 14) * .3, bob: 1.5, dy: Math.sin(t * 14) * 8 }); };
    return b; } },
  { t0: 21.6, t1: 22.6, name: 'eight salmon', build() {
    const b = base({ fov: 44 }); giantHall(b.scene, { tz: 0 });
    const fish = new Bill(b.scene, 800, 500, 1.6, (g, w, hh, t) => { const n = Math.max(0, 8 - Math.floor(t / .1)); for (let i = 0; i < 8; i++) { const x = 110 + (i % 4) * 190, y = 150 + Math.floor(i / 4) * 160; if (i >= n) { g.fillStyle = '#f4ead0'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 60, y); g.lineTo(x + 60, y); g.stroke(); for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x + k * 18, y - 18); g.lineTo(x + k * 18, y + 18); g.stroke(); } continue; }
      g.fillStyle = '#ff8a6a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, 70, 34, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x + 60, y); g.lineTo(x + 100, y - 30); g.lineTo(x + 100, y + 30); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x - 40, y - 6, 6, 0, 7); g.fill(); }
      g.font = '700 90px Fredoka'; g.textAlign = 'center'; g.lineWidth = 16; g.strokeStyle = INK; const s = String(Math.max(0, 8 - Math.floor(t / .1))); g.strokeText('x' + s, 700, 470); g.fillStyle = '#ffd23f'; g.fillText('x' + s, 700, 470); }, { center: true }); at(fish.mesh, 0, 2.6, 1.6); b.bills.push(fish);
    const c = kf([[0, [0, 3.4, 7.6], [0, 2.6, 1.6]], [1, [0, 3.3, 7], [0, 2.6, 1.6]]]);
    b.update = (t) => { c(b.camera, t); fish.redraw(t); };
    return b; } },
  { t0: 22.6, t1: 24.4, name: 'three barrels of mead', zoom: 'in', build() {
    const b = base({ fov: 50 }); giantHall(b.scene, { tz: 1.4 });
    const bars = [.9, 1.6, 2.3].map(x => barrel(b.scene, x, 1.55, 1.4, .6, '#7a4a22'));
    const h = TH(b.scene, cosDress, 3.4); at(h.mesh, 0, .55, -.5); b.heroes.push(h);
    const gs = [[-2.1, -3, -1], [2.2, -3.2, 1]].map(([x, z, lk]) => { const gg = giant(b.scene, 6.6, () => ({ expr: 'shock', sit: true, look: -lk }), x, z); b.bills.push(gg); return gg; });
    const gasp = new Bill(b.scene, 600, 260, 1.3, (g, w, hh, t) => textBurst(g, w, hh, t, 'GASP!', '#9fd8ff', .1), { center: true }); at(gasp.mesh, 1.6, 6.4, -2.4); b.bills.push(gasp);
    const c = kf([[0, [0, 4.4, 9.6], [0, 3.4, 0]], [1.8, [-.3, 4.6, 10.6], [0, 3.6, 0]]]);
    b.update = (t) => { c(b.camera, t); gs.forEach(g => g.redraw(t)); gasp.redraw(t); bars.forEach((br, i) => { const k = ss(i * .45, i * .45 + .35, t); br.rotation.z = k * 1.3; br.position.y = 1.55 + Math.sin(k * Math.PI) * .5; }); h.pose({ expr: 'happy', veil: 'down', armL: .3, armR: 2.6, bob: .6 }); };
    return b; } },
  { t0: 24.4, t1: 26.8, name: 'loki whispers', build() {
    const b = base({ fov: 50 }); giantHall(b.scene, { noTable: true });
    const th = giant(b.scene, 7.6, () => ({ expr: 'worried', look: -1, armL: .3, armR: .3, headDx: -30 }), 1.3, -1); b.bills.push(th);
    const l = new Hero(b.scene, cosLoki, 3.2); at(l.mesh, -.9, 0, .8); b.heroes.push(l);
    const wh = new Bill(b.scene, 400, 200, 1, (g, w, hh, t) => { g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { const u = (t * 1.5 + k / 3) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.arc(60 + u * 260, 100, 30 + k * 6, -.9, .9); g.stroke(); } g.globalAlpha = 1; }, { center: true }); at(wh.mesh, .2, 3.8, .5); b.bills.push(wh);
    const c = kf([[0, [0, 3.8, 9], [.2, 3.6, 0]], [2.4, [.2, 4, 8], [.3, 3.8, 0]]]);
    b.update = (t) => { c(b.camera, t); th.redraw(t); wh.redraw(t); l.pose({ expr: 'smug', maid: true, hair: '#1e1a1a', armL: .3, armR: 2.5, look: 1, lookY: -1 }); };
    return b; } },
  { t0: 26.8, t1: 28.9, name: 'thrym is smitten', zoom: 'in', build() {
    const b = base({ fov: 46 }); giantHall(b.scene, { noTable: true });
    const th = giant(b.scene, 8, () => ({ expr: 'dreamy', hearts: true, armL: 2.6, armR: 2.6 }), 0, -1); b.bills.push(th);
    const c = kf([[0, [0, 6.4, 8], [0, 6.6, -1]], [2.1, [0, 6.8, 6.6], [0, 7, -1]]]);
    b.update = (t) => { c(b.camera, t); th.redraw(t); };
    return b; } },
  { t0: 28.9, t1: 32.4, name: 'the hammer in your lap', build() {
    const b = base({ fov: 50 }); giantHall(b.scene, { tz: 1.8 });
    const th = giant(b.scene, 7.6, () => ({ expr: 'dreamy', sit: true, armL: .3, armR: .9, look: -1 }), 2.1, -.8); b.bills.push(th);
    const h = TH(b.scene, cosDress, 3.4); at(h.mesh, -.4, .55, 0); b.heroes.push(h);
    const hm = new Bill(b.scene, 400, 400, 1.5, (g, w, hh, t) => mjolnir(g, 200, 300, 1.4 - ss(0, 2.4, t) * 1.2, 1, ss(2.2, 3.4, t)), { center: true }); b.bills.push(hm);
    const c = kf([[0, [.6, 3.4, 6.4], [.4, 2.6, 0]], [3.5, [-.2, 2.7, 4.6], [-.3, 2.3, 0]]]);
    b.update = (t) => { c(b.camera, t); th.redraw(t); hm.redraw(t); const u = ss(0, 2.4, t); at(hm.mesh, lerp(1.8, -.2, u), lerp(4.6, 1.9, u), lerp(.4, 1, u)); h.pose({ expr: t > 2.4 ? 'smug' : 'worried', veil: 'down', armL: .2, armR: .2, look: 1, lookY: t > 2 ? 1 : -.5 }); };
    return b; } },
  { t0: 32.4, t1: 33.6, name: 'bad move', zoom: 'in', build() {
    const b = base({ fov: 50 }); giantHall(b.scene, { noTable: true });
    const h = TH(b.scene, cosDress, 3.3); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const veil = new Bill(b.scene, 500, 400, 1.6, (g) => { g.fillStyle = 'rgba(251,251,255,.85)'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(40, 80); g.quadraticCurveTo(250, -20, 460, 80); g.lineTo(420, 360); g.quadraticCurveTo(250, 400, 80, 360); g.closePath(); g.fill(); g.stroke(); }, { center: true }); b.bills.push(veil);
    const bolts = new Bill(b.scene, 900, 1200, 6, (g, w, hh, t) => { if (Math.floor(t * 12) % 3 === 0) return; g.strokeStyle = '#e8f6ff'; g.lineCap = 'round'; g.lineJoin = 'round'; [[150, 1], [750, -1], [450, 0]].forEach(([x0, s], i) => { g.lineWidth = 26; g.strokeStyle = 'rgba(140,200,255,.5)'; const pts = [[x0, 0]]; for (let k = 1; k < 7; k++) pts.push([x0 + s * k * 30 + R(-50, 50), k * 160]); [26, 10].forEach((lw, j) => { g.lineWidth = lw; g.strokeStyle = j ? '#ffffff' : 'rgba(140,200,255,.55)'; g.beginPath(); pts.forEach((p, q) => q ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); }); }); }, { center: true }); at(bolts.mesh, 0, 4, -2); b.bills.push(bolts);
    const c = kf([[0, [0, 2.6, 5], [0, 2.6, 0]], [1.2, [0, 2.4, 6.2], [0, 2.6, 0]]]);
    b.update = (t) => { c(b.camera, t); bolts.redraw(t); const u = ss(0, .5, t); at(veil.mesh, -1 - u * 3, 3 + u * 3, .4); veil.mesh.rotation.z = u * 2; h.pose({ expr: 'determined', veil: 'none', item: 'hammer', glow: 1, armR: 2.7, armL: .5 }); };
    return b; } },
  { t0: 33.6, t1: E, name: 'best disguise in norse history', build() {
    const b = base({ fov: 50 }); asgard(b.scene, { top: '#5a6ac8', mid: '#f2a07a', bot: '#ffd8a8', fogc: 0xf0c8a8, sunC: 0xffc890 });
    const h = TH(b.scene, cosArmor, 3.2); at(h.mesh, .9, 0, 0); b.heroes.push(h);
    const l = new Hero(b.scene, cosLoki, 3.2); at(l.mesh, -1.5, 0, -.4); b.heroes.push(l);
    const c = kf([[0, [-.2, 2.6, 5.4], [-.2, 2.5, 0]], [4.3, [-.4, 2.9, 7], [-.3, 2.6, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'happy', hair: RED, item: 'hammer', armR: 2.5, armL: .3, look: -1 }); l.pose({ expr: 'smug', hair: '#1e1a1a', item: 'dress', armR: 1.4, armL: .3, look: 1 }); };
    return b; } },
];
buildFilm(shots, E);
FILM.post = (g, t) => { if (t > 32.4 && t < 33.1) { const f = 1 - ss(32.4, 33.1, t); g.fillStyle = `rgba(220,240,255,${f * .85})`; g.fillRect(0, 0, W, H); } };
ready();
