import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM } from '../engine.js';
import { glow, tree, bubble, rock, flameTex } from '../lib.js';

const words = await (await fetch('/data/krampus.words.json')).json();
VO.env = await (await fetch('/data/krampus.env.json')).json();
setWords(words, ['krampus', 'santa', 'midnight', 'chains', 'hooves', 'knock', 'horns', 'fur', 'tongue', 'basket', 'name', 'naughty', 'lamp', 'cookies', 'birch', 'candy', 'cane', 'yellow', 'wide', 'present', 'hundred', 'cry', 'cocoa', 'sweater', 'reindeer']);

// ---- costume: Christmas flannel pajamas + nightcap ----
const PJ = '#c8322e', PJD = '#8e1f1c', CREAM = '#f6eedc', GREEN = '#2f7d4a', GOLD = '#f2c14e';
function plaid(g, x0, y0, w, h) {
  g.fillStyle = PJ; g.fillRect(x0, y0, w, h);
  g.globalAlpha = .35; g.fillStyle = PJD; for (let x = x0; x < x0 + w; x += 44) g.fillRect(x, y0, 16, h); for (let y = y0; y < y0 + h; y += 44) g.fillRect(x0, y, w, 16);
  g.globalAlpha = .5; g.fillStyle = GREEN; for (let x = x0 + 28; x < x0 + w; x += 44) g.fillRect(x, y0, 4, h); for (let y = y0 + 28; y < y0 + h; y += 44) g.fillRect(x0, y, w, 4);
  g.globalAlpha = 1;
}
function candyCane(g, x, y, ang, sc = 1) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.lineCap = 'round';
  const path = () => { g.beginPath(); g.moveTo(0, 60); g.lineTo(0, -150); g.arc(-34, -150, 34, 0, Math.PI, true); g.lineTo(-68, -120); };
  g.strokeStyle = INK; g.lineWidth = 34; path(); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 24; path(); g.stroke();
  g.setLineDash([16, 16]); g.strokeStyle = '#e02a2a'; g.lineWidth = 24; path(); g.stroke(); g.setLineDash([]);
  g.restore();
}
const cos = {
  body: PJ, sleeve: PJ, sleeveFrac: .9, cuff: CREAM, pant: PJ, pantFrac: .95, shoe: '#7a5a3a', leg: SKIN, arm: SKIN,
  torso(g, cx, cy) {
    plaid(g, cx - 140, cy - 160, 280, 330);
    g.fillStyle = CREAM; g.fillRect(cx - 10, cy - 150, 20, 300); // placket
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(cx - 10, cy - 150, 20, 300);
    for (let y = cy - 110; y < cy + 140; y += 52) { g.fillStyle = GOLD; g.beginPath(); g.arc(cx, y, 9, 0, 7); g.fill(); g.lineWidth = 3; g.stroke(); }
    // shirt pocket with reindeer patch
    g.fillStyle = PJD; g.fillRect(cx - 105, cy - 70, 62, 62); g.lineWidth = 4; g.strokeRect(cx - 105, cy - 70, 62, 62);
    g.fillStyle = '#8a5a30'; g.beginPath(); g.arc(cx - 74, cy - 36, 15, 0, 7); g.fill(); g.fillStyle = '#e02a2a'; g.beginPath(); g.arc(cx - 74, cy - 28, 5, 0, 7); g.fill();
    g.strokeStyle = '#5a3a1a'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 84, cy - 48); g.lineTo(cx - 94, cy - 64); g.moveTo(cx - 64, cy - 48); g.lineTo(cx - 54, cy - 64); g.stroke();
    // cream piping on collar
    g.strokeStyle = CREAM; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - 80, cy - 150); g.lineTo(cx - 10, cy - 90); g.lineTo(cx + 60, cy - 150); g.stroke();
  },
  foot(g, x, y, s) { // fuzzy reindeer slippers
    g.fillStyle = '#8a5a30'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, 30, 18, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#e02a2a'; g.beginPath(); g.arc(x + s * 26, y - 4, 8, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = '#5a3a1a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 6, y - 16); g.lineTo(x - 14, y - 34); g.moveTo(x + 6, y - 16); g.lineTo(x + 14, y - 34); g.stroke();
  },
  head(g, hx, hy, t) { // nightcap with floppy tip and pom-pom
    const sw = Math.sin(t * 3) * 14;
    g.fillStyle = PJ; g.strokeStyle = INK; g.lineWidth = 7;
    g.beginPath(); g.moveTo(hx - 125, hy - 70); g.quadraticCurveTo(hx - 80, hy - 230, hx + 40, hy - 220); g.quadraticCurveTo(hx + 170 + sw, hy - 220, hx + 200 + sw, hy - 120); g.quadraticCurveTo(hx + 150, hy - 170, hx + 125, hy - 70); g.closePath(); g.fill(); g.stroke();
    g.save(); g.clip(); g.globalAlpha = .4; g.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(hx - 80 + (i % 5) * 50, hy - 200 + Math.floor(i / 5) * 45, 7, 0, 7); g.fill(); } g.restore();
    g.fillStyle = CREAM; g.beginPath(); g.roundRect(hx - 135, hy - 100, 270, 44, 22); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(hx + 205 + sw, hy - 110, 30, 0, 7); g.fill(); g.stroke();
  },
  prop(g, x, y, a, t, st) {
    if (st.item === 'cane') candyCane(g, x, y, -a * .5 + .15, .9);
    if (st.item === 'scroll') { g.save(); g.translate(x - 60, y - 40); g.fillStyle = '#f3e4bf'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-120, -90, 170, 260); g.strokeRect(-120, -90, 170, 260);
      g.fillStyle = '#c0392b'; g.font = '700 28px Fredoka'; g.fillText('NAUGHTY', -110, -54); g.fillStyle = INK; g.font = '700 22px Fredoka';
      ['lamp  X', 'cookies X', 'socks ?', 'cat  ?'].forEach((s, i) => g.fillText(s, -106, -14 + i * 40)); g.fillStyle = '#d8c497'; g.beginPath(); g.ellipse(-35, 172, 90, 18, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
    if (st.item === 'mug') { g.save(); g.translate(x, y - 20); g.fillStyle = GREEN; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-34, -40, 68, 76, 10); g.fill(); g.stroke(); g.beginPath(); g.arc(38, 0, 18, -1.3, 1.3); g.stroke();
      g.fillStyle = '#6b3a1e'; g.beginPath(); g.ellipse(0, -40, 32, 9, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; [-14, 4, 18].forEach(x2 => { g.beginPath(); g.arc(x2, -46, 9, 0, 7); g.fill(); g.stroke(); });
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 5; for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(-10 + k * 20, -60); g.quadraticCurveTo(-24 + k * 20 + Math.sin(t * 3) * 8, -90, -6 + k * 20, -120); g.stroke(); } g.restore(); }
  },
};

// ---- Krampus art ----
function shag(g, cx, cy, rx, ry, n = 34, j = .12, seed = 0) {
  g.beginPath();
  for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * Math.PI * 2; const k = i % 2 ? 1 + j * (0.6 + 0.4 * Math.sin(i * 7.3 + seed)) : 1 - j * .35; const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.closePath();
}
const FUR = '#4a2e22', FURL = '#6a4430', FACE = '#7a2e26', HORN = '#e8dcc0';
function horn(g, x, y, s) {
  g.fillStyle = HORN; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + s * 60, y - 90, x + s * 150, y - 150, x + s * 120, y - 260); g.bezierCurveTo(x + s * 175, y - 160, x + s * 110, y - 50, x + s * 40, y + 20); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#b8a888'; g.lineWidth = 4; for (let k = 1; k < 6; k++) { const u = k / 6; g.beginPath(); g.moveTo(x + s * (20 + u * 100), y - u * 200 + 10); g.lineTo(x + s * (50 + u * 105), y - u * 190 + 20); g.stroke(); }
}
function krampusArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.scale(.85, .85); g.lineJoin = 'round'; g.lineCap = 'round';
  const sit = o.sit ? 1 : 0, by = sit ? 170 : 0, br = Math.sin(t * 2) * 6;
  // basket on back
  if (o.basket) {
    g.save(); g.translate(170, -560 + by); g.rotate(.12); g.fillStyle = '#b07a3a'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-120, -160); g.lineTo(120, -160); g.lineTo(95, 170); g.lineTo(-95, 170); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#7a5020'; g.lineWidth = 5; for (let y = -130; y < 170; y += 26) { g.beginPath(); g.moveTo(-118 + (y + 160) * .08, y); g.lineTo(118 - (y + 160) * .08, y); g.stroke(); }
    for (let x = -100; x <= 100; x += 34) { g.beginPath(); g.moveTo(x, -160); g.lineTo(x * .8, 170); g.stroke(); }
    g.restore();
  }
  // legs
  if (!sit) {
    [-1, 1].forEach(s => {
      g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 8;
      g.beginPath(); g.moveTo(s * 40, -330); g.quadraticCurveTo(s * 150, -260, s * 110, -170); g.lineTo(s * 70, -40); g.lineTo(s * 30, -40); g.lineTo(s * 50, -170); g.quadraticCurveTo(s * 20, -240, s * 10, -330); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#1e1410'; g.beginPath(); g.moveTo(s * 20, -50); g.lineTo(s * 85, -50); g.lineTo(s * 95, -4); g.lineTo(s * 12, -4); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(s * 54, -48); g.lineTo(s * 54, -6); g.stroke();
    });
  } else {
    [-1, 1].forEach(s => { g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 8; shag(g, s * 120, -60, 110, 52, 18, .12, s); g.fill(); g.stroke(); g.fillStyle = '#1e1410'; g.beginPath(); g.ellipse(s * 235, -40, 30, 40, 0, 0, 7); g.fill(); g.stroke(); });
  }
  // body
  g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 9; shag(g, 0, -500 + by + br, 190, 220, 40, .1, 2); g.fill(); g.stroke();
  g.save(); shag(g, 0, -500 + by + br, 190, 220, 40, .1, 2); g.clip();
  g.strokeStyle = FURL; g.lineWidth = 5; for (let i = 0; i < 60; i++) { const x = ((i * 53) % 360) - 180, y = -700 + by + ((i * 97) % 400); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y + 16, x + 2, y + 30); g.stroke(); }
  if (o.sweater) { // ugly christmas sweater
    g.fillStyle = '#2f8a4a'; g.fillRect(-220, -700 + by, 440, 460); g.fillStyle = '#c0392b'; g.fillRect(-220, -560 + by, 440, 60); g.fillRect(-220, -380 + by, 440, 40);
    g.fillStyle = '#fff'; for (let x = -200; x < 220; x += 40) { g.beginPath(); g.moveTo(x, -555 + by); g.lineTo(x + 20, -530 + by); g.lineTo(x, -505 + by); g.lineTo(x - 20, -530 + by); g.closePath(); g.fill(); }
    g.fillStyle = '#f2c14e'; [[-90, -440], [70, -450], [0, -620], [-120, -640], [110, -630]].forEach(([x, y]) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 9 : 22; g.lineTo(x + Math.cos(a) * r, y + by + Math.sin(a) * r); } g.closePath(); g.fill(); });
    g.fillStyle = '#8a5a30'; g.beginPath(); g.arc(0, -450 + by, 34, 0, 7); g.fill(); g.fillStyle = '#e02a2a'; g.beginPath(); g.arc(0, -438 + by, 12, 0, 7); g.fill();
  } else {
    // chains + bells
    g.strokeStyle = '#9aa3ad'; g.lineWidth = 7; for (let k = 0; k < 13; k++) { const x = -170 + k * 28, y = -640 + by + k * 22; g.beginPath(); g.ellipse(x, y, 16, 9, .7, 0, 7); g.stroke(); }
    g.fillStyle = '#5a3a1e'; g.fillRect(-200, -370 + by, 400, 30);
    [-120, -40, 40, 120].forEach((x, i) => { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, -330 + by + Math.sin(t * 8 + i) * 3, 20, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x, -322 + by, 5, 0, 7); g.fill(); });
  }
  g.restore();
  // arms
  const armL = o.armL ?? .3, armR = o.armR ?? .3;
  const hands = [];
  [[-1, armL], [1, armR]].forEach(([s, a]) => {
    const sx = s * 150, sy = -620 + by + br, ex = sx + s * Math.sin(a) * 230, ey = sy + Math.cos(a) * 230;
    g.strokeStyle = INK; g.lineWidth = 78; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = o.sweater ? '#2f8a4a' : FUR; g.lineWidth = 62; g.stroke();
    if (o.sweater) { g.strokeStyle = '#c0392b'; g.lineWidth = 64; g.beginPath(); g.moveTo(sx + (ex - sx) * .8, sy + (ey - sy) * .8); g.lineTo(ex, ey); g.stroke(); }
    g.fillStyle = FACE; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(ex, ey + 12, 36, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#1e1410'; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(ex + k * 18 - 5, ey + 38); g.lineTo(ex + k * 22, ey + 62); g.lineTo(ex + k * 18 + 5, ey + 38); g.fill(); }
    hands.push([ex, ey]);
  });
  if (o.birch) { const [x, y] = hands[1]; g.save(); g.translate(x, y); g.rotate(-.5 + Math.sin(t * 6) * .12); g.strokeStyle = '#f0ebe0'; g.lineWidth = 6; for (let k = -5; k <= 5; k++) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(k * 6, -120, k * 18, -260); g.stroke(); } g.strokeStyle = INK; g.lineWidth = 2; for (let k = -5; k <= 5; k += 2) { g.beginPath(); g.moveTo(k * 8, -100); g.lineTo(k * 8 + 6, -100); g.stroke(); } g.fillStyle = '#c0392b'; g.fillRect(-26, -20, 52, 26); g.restore(); }
  if (o.cane) candyCane(g, hands[1][0] - 10, hands[1][1] + 10, -.25, 1.1);
  // head
  const hy = -800 + by + br, hx = 0;
  horn(g, hx - 70, hy - 60, -1); horn(g, hx + 70, hy - 60, 1);
  [-1, 1].forEach(s => { g.fillStyle = FUR; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx + s * 100, hy - 20); g.lineTo(hx + s * 210, hy - 50 + Math.sin(t * 4 + s) * 8); g.lineTo(hx + s * 110, hy + 30); g.closePath(); g.fill(); g.stroke(); });
  g.fillStyle = FUR; shag(g, hx, hy, 140, 140, 30, .14, 5); g.fill(); g.stroke();
  g.fillStyle = FACE; g.beginPath(); g.ellipse(hx, hy + 20, 100, 110, 0, 0, 7); g.fill(); g.stroke();
  // beard tuft
  g.fillStyle = FUR; g.beginPath(); g.moveTo(hx - 60, hy + 110); g.lineTo(hx, hy + 210); g.lineTo(hx + 60, hy + 110); g.closePath(); g.fill(); g.stroke();
  // eyes
  const wide = o.wide ?? 0, sniff = o.sniff ? 1 : 0, cry = o.cry ? 1 : 0, happy = o.happy ? 1 : 0;
  [-1, 1].forEach(s => {
    const ex = hx + s * 42, ey = hy - 5;
    if (sniff) { g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(ex, ey, 22, Math.PI + .3, -.3); g.stroke(); return; }
    const r = 26 + wide * 18;
    g.fillStyle = '#ffd21f'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(ex, ey, r, r * (happy ? .55 : 1), 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(ex, ey + (cry ? 6 : 0), 6 + wide * 10, 16 + wide * 6, 0, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + 6, ey - 8, 4 + wide * 4, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 10; g.beginPath();
    if (cry || wide > .5) { g.moveTo(ex - s * 30, ey - r - 4); g.lineTo(ex + s * 26, ey - r - 22); } else { g.moveTo(ex - s * 34, ey - r - 18); g.lineTo(ex + s * 26, ey - r + 2); }
    g.stroke();
    if (cry) { g.fillStyle = '#8fd0ff'; g.strokeStyle = INK; g.lineWidth = 4; for (let k = 0; k < 3; k++) { const yy = ey + 30 + ((t * 120 + k * 40 + (s > 0 ? 20 : 0)) % 140); g.beginPath(); g.moveTo(ex + s * 14, yy - 16); g.quadraticCurveTo(ex + s * 14 + 12, yy + 6, ex + s * 14, yy + 10); g.quadraticCurveTo(ex + s * 14 - 12, yy + 6, ex + s * 14, yy - 16); g.fill(); g.stroke(); } }
  });
  // nose
  g.fillStyle = '#4a1a16'; g.beginPath(); g.ellipse(hx, hy + 38 - sniff * 4, 20 + sniff * 6, 13, 0, 0, 7); g.fill();
  if (sniff) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 5; for (let k = 0; k < 3; k++) { const u = (t * 1.5 + k / 3) % 1; g.beginPath(); g.arc(hx + 120 - u * 100, hy + 40, 14, 0, Math.PI); g.stroke(); } }
  // mouth + tongue
  g.fillStyle = '#3a0e10'; g.strokeStyle = INK; g.lineWidth = 7;
  if (cry) { g.beginPath(); g.ellipse(hx, hy + 92, 46, 26, 0, Math.PI, 0); g.fill(); g.stroke(); }
  else if (happy) { g.beginPath(); g.moveTo(hx - 60, hy + 70); g.quadraticCurveTo(hx, hy + 140, hx + 60, hy + 70); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; [-36, 36].forEach(x => { g.beginPath(); g.moveTo(x - 8, hy + 76); g.lineTo(x, hy + 96); g.lineTo(x + 8, hy + 76); g.fill(); }); }
  else {
    g.beginPath(); g.moveTo(hx - 70, hy + 70); g.quadraticCurveTo(hx, hy + 120, hx + 70, hy + 70); g.quadraticCurveTo(hx, hy + 90, hx - 70, hy + 70); g.fill(); g.stroke();
    g.fillStyle = '#fff'; [-50, -20, 20, 50].forEach(x => { g.beginPath(); g.moveTo(x - 9, hy + 80); g.lineTo(x, hy + 104); g.lineTo(x + 9, hy + 80); g.closePath(); g.fill(); g.stroke(); });
    if (!o.noTongue) { const tl = o.tongueLen ?? 1; g.fillStyle = '#e0445a'; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 22, hy + 96); const ty = hy + 96 + 330 * tl; g.bezierCurveTo(hx - 50 + Math.sin(t * 5) * 18, hy + 200 * tl, hx + 40 + Math.sin(t * 5 + 1) * 18, hy + 260 * tl, hx + 6, ty); g.bezierCurveTo(hx + 60, hy + 260 * tl, hx + 10, hy + 180 * tl, hx + 22, hy + 96); g.closePath(); g.fill(); g.stroke(); }
  }
  if (o.tag) { g.save(); g.translate(250, -790 + by); g.rotate(.12); g.fillStyle = '#fff6dc'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-110, -48, 220, 96, 14); g.fill(); g.stroke();
      g.fillStyle = '#c0392b'; g.font = '700 58px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('YOU!', 0, 4); g.restore(); }
  g.restore();
}
function sleighArt(g, w, h) {
  g.save(); g.translate(w / 2, h - 20); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  g.fillStyle = '#c0322e'; g.beginPath(); g.moveTo(-300, -260); g.quadraticCurveTo(-330, -60, -200, -60); g.lineTo(220, -60); g.quadraticCurveTo(320, -80, 330, -300); g.quadraticCurveTo(250, -220, 200, -200); g.lineTo(-200, -200); g.quadraticCurveTo(-250, -200, -300, -260); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = GOLD; g.lineWidth = 10; g.beginPath(); g.moveTo(-250, -150); g.quadraticCurveTo(0, -110, 250, -150); g.stroke();
  [-150, 0, 150].forEach(x => { g.fillStyle = GOLD; g.beginPath(); g.arc(x, -125, 16, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); });
  g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(-330, -10); g.lineTo(300, -10); g.quadraticCurveTo(380, -10, 370, -80); g.stroke();
  g.strokeStyle = GOLD; g.lineWidth = 7; g.stroke();
  [-200, 160].forEach(x => { g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(x, -60); g.lineTo(x, -10); g.stroke(); });
  g.restore();
}

// ---- sets ----
function chalet(scene, x, z, ry = 0, s = 1, lit = true) {
  const g = new THREE.Group();
  const wall = M(new THREE.BoxGeometry(6, 4, 5), toon(0xffffff, { map: TX.planks('#8a5a34', [2, 2]) }), .05); wall.position.y = 2; g.add(wall);
  const stone = M(new THREE.BoxGeometry(6.2, 1, 5.2), toon(0xffffff, { map: TX.stone('#8d8a84', [3, 1]) }), .05); stone.position.y = .5; g.add(stone);
  const roofShape = new THREE.Shape(); roofShape.moveTo(-3.8, 0); roofShape.lineTo(0, 2.6); roofShape.lineTo(3.8, 0); roofShape.lineTo(-3.8, 0);
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 6, bevelEnabled: false }); roofGeo.translate(0, 0, -3);
  const roof = M(roofGeo, toon('#5a3420'), .05); roof.position.y = 4; g.add(roof);
  const snowGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 6.2, bevelEnabled: false }); snowGeo.translate(0, 0, -3.1);
  const snow = M(snowGeo, toon('#f4f8ff'), .04); snow.position.y = 4.18; snow.scale.set(1.02, 1, 1); g.add(snow);
  const winMat = basic(lit ? 0xffc76a : 0x2a3350);
  [[-1.6, 2.4], [1.6, 2.4]].forEach(([wx, wy]) => {
    const wn = M(new THREE.PlaneGeometry(1.1, 1.2), winMat, 0); wn.position.set(wx, wy, 2.52); g.add(wn);
    const fr = M(new THREE.BoxGeometry(1.3, .12, .1), '#f2e6cf', .02); fr.position.set(wx, wy, 2.56); g.add(fr);
    const fr2 = M(new THREE.BoxGeometry(.12, 1.4, .1), '#f2e6cf', .02); fr2.position.set(wx, wy, 2.56); g.add(fr2);
    [-1, 1].forEach(k => { const sh = M(new THREE.BoxGeometry(.5, 1.4, .08), '#2f6a3a', .02); sh.position.set(wx + k * .85, wy, 2.56); g.add(sh); });
    const box = M(new THREE.BoxGeometry(1.3, .3, .35), '#7a4a22', .02); box.position.set(wx, wy - .8, 2.7); g.add(box);
  });
  const door = M(new THREE.BoxGeometry(1.2, 2.2, .12), toon(0xffffff, { map: TX.planks('#6a3a1e', [1, 1]) }), .03); door.position.set(0, 1.6, 2.55); g.add(door);
  const wreath = M(new THREE.TorusGeometry(.28, .09, 8, 20), '#2f7a3a', .02); wreath.position.set(0, 2.2, 2.65); g.add(wreath);
  const bow = M(new THREE.SphereGeometry(.08, 8, 6), '#c0392b', .01); bow.position.set(0, 1.95, 2.7); g.add(bow);
  const chim = M(new THREE.BoxGeometry(.8, 2, .8), toon(0xffffff, { map: TX.bricks('#a8584a', [1, 2], '#5e3a30') }), .04); chim.position.set(1.8, 6, -1); g.add(chim);
  // string lights on eave
  const cols = [0xff4444, 0x44ff66, 0xffdd33, 0x55aaff];
  for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), basic(cols[i % 4])); b.position.set(-3.6 + i * .55, 3.95 - Math.sin(i / 13 * Math.PI) * .15, 3.05); g.add(b); }
  at(g, x, 0, z, ry, s); scene.add(g); g.userData.door = door; return g;
}
function snowGround(scene, c = '#eef4ff') {
  const gr = M(new THREE.PlaneGeometry(600, 600), toon(0xffffff, { map: TX.ground(c, [60, 60]) }), 0); gr.rotation.x = -Math.PI / 2; scene.add(gr);
  for (let i = 0; i < 14; i++) { const m = M(new THREE.SphereGeometry(1, 14, 10), toon('#f4f8ff'), .04); m.scale.set(R(1, 2.4), R(.3, .6), R(1, 2)); m.position.set(R(-14, 14), 0, R(-12, 6)); if (Math.abs(m.position.x) < 3 && m.position.z > -2) m.position.x += 6; scene.add(m); }
}
function alpineNight(scene, o = {}) {
  sky(scene, o.top || '#0e1638', o.mid || '#2a3a78', o.bot || '#6a78b0', { stars: !o.day, fog: [o.fogc || 0x56649a, 30, 300] });
  const L = lights(scene, { sky: o.day ? 0xffe8d0 : 0x9fb0ff, ground: 0x4a5a80, sun: o.day ? 0xffc890 : 0xbfd0ff, sunI: o.day ? 2 : 1.3, hemi: o.day ? 1.5 : 1.2, sunPos: [-6, 12, 8] });
  snowGround(scene);
  // mountains
  for (let i = 0; i < 9; i++) { const m = M(new THREE.ConeGeometry(R(60, 110), R(120, 220), 6), toon(o.day ? '#8a9ac8' : '#2c3768'), .4); m.position.set(-400 + i * 100 + R(-30, 30), 0, R(-700, -560)); scene.add(m); const cap = M(new THREE.ConeGeometry(m.geometry.parameters.radius * .38, m.geometry.parameters.height * .38, 6), toon('#eef4ff'), .3); cap.position.set(m.position.x, m.geometry.parameters.height * .81, m.position.z); scene.add(cap); }
  for (let i = 0; i < 30; i++) { const a = R(0, Math.PI), r = R(14, 45); tree(scene, Math.cos(a) * r, 0, -Math.sin(a) * r - 6, R(1.3, 2.4), i % 2 ? '#1f5a3a' : '#2a6a44', '#4a2e1a', 'pine'); }
  // fence
  for (let i = 0; i < 12; i++) { const p = M(new THREE.BoxGeometry(.15, 1.1, .15), '#6a4a2a', .02); p.position.set(-8 + i * .7, .55, 4.5); scene.add(p); }
  const rail = M(new THREE.BoxGeometry(8, .12, .1), '#6a4a2a', .02); rail.position.set(-4.2, .8, 4.5); scene.add(rail);
  if (!o.day) { const moon = glow(scene, -120, 210, -600, 90, '#fff8d8', .9); const md = new THREE.Mesh(new THREE.CircleGeometry(22, 32), basic(0xfff4cc, { fog: false })); md.position.set(-120, 210, -598); scene.add(md); }
  particles(scene, 260, { tex: dotTex('#ffffff'), size: .16, box: [-16, 16, 0, 14, -26, -1], vel: [.2, -1.1, 0], jitter: .5 });
  return L;
}
function lantern(scene, x, y, z) { const p = M(new THREE.CylinderGeometry(.07, .07, 2.6, 8), '#2a2a2a', .02); p.position.set(x, 1.3, z); scene.add(p); const l = M(new THREE.BoxGeometry(.4, .5, .4), basic(0xffd27a), .03); l.position.set(x, 2.8, z); scene.add(l); glow(scene, x, 2.8, z, 3, '#ffbf5a', .55); }
function livingRoom(scene, o = {}) {
  scene.background = new THREE.Color('#2a1a12');
  lights(scene, { sky: 0xffe0c0, ground: 0x6a3a20, sun: 0xffc080, sunI: 1.8, hemi: 1.3, sunPos: [4, 8, 6] });
  const fl = M(new THREE.PlaneGeometry(30, 30), toon(0xffffff, { map: TX.planks('#9a6a3c', [6, 6]) }), 0); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const wt = ctex(512, 512, (g, w, h) => { g.fillStyle = '#c9a77a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#b8956a' : '#c9a77a'; g.fillRect(i * 64, 0, 64, h); } g.fillStyle = '#8a3a2a'; for (let y = 40; y < h; y += 128) for (let x = 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 10, y); g.lineTo(x, y + 14); g.lineTo(x - 10, y); g.fill(); } }, [4, 1]);
  const back = M(new THREE.PlaneGeometry(30, 9), toon(0xffffff, { map: wt }), 0); back.position.set(0, 4.5, -6); scene.add(back);
  const side = M(new THREE.PlaneGeometry(20, 9), toon(0xffffff, { map: wt }), 0); side.position.set(-8, 4.5, 2); side.rotation.y = Math.PI / 2; scene.add(side);
  const beam = M(new THREE.BoxGeometry(30, .5, .5), '#5a3420', .04); beam.position.set(0, 7.6, -5.7); scene.add(beam);
  // fireplace
  const fp = M(new THREE.BoxGeometry(4, 3.4, 1.2), toon(0xffffff, { map: TX.stone('#9a948a', [2, 2]) }), .05); fp.position.set(-3, 1.7, -5.4); scene.add(fp);
  const hole = M(new THREE.BoxGeometry(2.2, 1.8, .2), basic(0x150a06), 0); hole.position.set(-3, 1.1, -4.75); scene.add(hole);
  const mantel = M(new THREE.BoxGeometry(4.6, .3, 1.5), '#5a3420', .04); mantel.position.set(-3, 3.45, -5.3); scene.add(mantel);
  ['#c0392b', '#2f7a3a', '#2a58b0'].forEach((c, i) => { const st = M(new THREE.BoxGeometry(.4, .7, .1), c, .02); st.position.set(-4.2 + i * 1.2, 2.95, -4.5); scene.add(st); const cuff = M(new THREE.BoxGeometry(.44, .18, .12), '#fff', .02); cuff.position.set(-4.2 + i * 1.2, 3.25, -4.48); scene.add(cuff); });
  const ft = flameTex(); const flames = []; for (let i = 0; i < 3; i++) { const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: ft, transparent: true, depthWrite: false })); f.position.set(-3.6 + i * .6, .75, -4.6); f.scale.set(.7, 1.2, 1); scene.add(f); flames.push(f); }
  const fg = glow(scene, -3, 1.2, -4.3, 5, '#ff9a3a', .6);
  const fire = new THREE.Group(); scene.add(fire); fire.userData.update = (t) => { flames.forEach((f, i) => { const k = 1 + .12 * Math.sin(t * 11 + i * 2); f.scale.set(.7 * (2 - k), 1.2 * k, 1); }); fg.material.opacity = .5 + .1 * Math.sin(t * 9); };
  // tree with ornaments
  const tg = new THREE.Group(); for (let i = 0; i < 4; i++) { const c = M(new THREE.ConeGeometry(1.6 - i * .35, 1.6, 14), '#2a7a44', .04); c.position.y = 1 + i * .9; tg.add(c); }
  const star = M(new THREE.OctahedronGeometry(.3), basic(0xffd23f), .03); star.position.y = 4.6; tg.add(star);
  const oc = ['#c0392b', '#f2c14e', '#2a58b0', '#e8e8f0']; for (let i = 0; i < 26; i++) { const a = R(0, 6.28), y = R(.6, 3.6), r = (1.7 - (y - .2) * .38); const b = M(new THREE.SphereGeometry(.12, 8, 6), toon(oc[i % 4], { emissive: new THREE.Color(oc[i % 4]), emissiveIntensity: .3 }), .015); b.position.set(Math.cos(a) * r, y, Math.sin(a) * r); tg.add(b); }
  at(tg, 3.6, 0, -4, 0, 1); scene.add(tg); glow(scene, 3.6, 2.4, -3.6, 5, '#ffd27a', .25);
  for (let i = 0; i < 5; i++) { const p = M(new THREE.BoxGeometry(R(.5, .9), R(.4, .7), R(.5, .8)), oc[i % 4], .03); p.position.set(3 + R(-1, 1.2), .25, -2.6 + R(-.5, .5)); p.rotation.y = R(0, 1); scene.add(p); }
  // rug
  const rug = M(new THREE.CircleGeometry(3, 32), toon(0xffffff, { map: TX.stripes('#a83a2a', '#d8b56c', 10) }), 0); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .02, -.5); scene.add(rug);
  // window with snow
  const win = M(new THREE.PlaneGeometry(2.4, 2.6), basic(o.dawn ? 0xffb98a : 0x26346a), 0); win.position.set(1, 4.4, -5.95); scene.add(win);
  const wf = M(new THREE.BoxGeometry(2.7, .2, .2), '#f2e6cf', .02); wf.position.set(1, 4.4, -5.9); scene.add(wf); const wf2 = M(new THREE.BoxGeometry(.2, 2.8, .2), '#f2e6cf', .02); wf2.position.set(1, 4.4, -5.9); scene.add(wf2);
  if (o.dawn) glow(scene, 1, 4.4, -5.7, 5, '#ffcf8a', .5);
  // couch
  if (!o.noCouch) {
  const cu = M(new THREE.BoxGeometry(4, .9, 1.6), '#5a7a4a', .04); cu.position.set(-5.4, .7, -1); cu.rotation.y = Math.PI / 2; scene.add(cu);
  const cb = M(new THREE.BoxGeometry(4, 1.4, .5), '#4a6a3a', .04); cb.position.set(-6.1, 1.4, -1); cb.rotation.y = Math.PI / 2; scene.add(cb);
  }
  // cookie plate on side table
  const tb = M(new THREE.CylinderGeometry(.6, .6, .9, 16), '#6a3a1e', .03); tb.position.set(1.6, .45, .4); scene.add(tb);
  const plate = M(new THREE.CylinderGeometry(.45, .4, .05, 20), '#f4f4f4', .02); plate.position.set(1.6, .93, .4); scene.add(plate);
  for (let i = 0; i < 4; i++) { const c = M(new THREE.CylinderGeometry(.07, .07, .03, 8), '#c9a46a', .01); c.position.set(1.4 + R(0, .4), .97, .3 + R(0, .2)); scene.add(c); }
  // floor lamp (broken)
  const lp = M(new THREE.CylinderGeometry(.05, .05, 2, 8), '#3a3a3a', .02); lp.position.set(-1.8, .1, -2.4); lp.rotation.z = 1.45; scene.add(lp);
  const shadeM = M(new THREE.ConeGeometry(.5, .6, 12, 1, true), '#e8c88a', .03); shadeM.position.set(-.8, .3, -2.4); shadeM.rotation.z = 2.2; scene.add(shadeM);
  for (let i = 0; i < 6; i++) { const sh = M(new THREE.TetrahedronGeometry(.1), '#d8eef8', .01); sh.position.set(-.3 + R(-.5, .5), .05, -2.1 + R(-.4, .4)); scene.add(sh); }
  return { tree: tg };
}
function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [] }; }
const E = 53.8;
const shots = [
  { t0: 0, t1: 3.9, name: 'hook door', build() {
    const b = base(); alpineNight(b.scene); const ch = chalet(b.scene, 0, -3);
    lantern(b.scene, -2.6, 0, 1); lantern(b.scene, 2.6, 0, 1);
    const kr = new Bill(b.scene, 800, 1000, 4.4, (g, w, h, t) => { g.globalAlpha = .9; krampusArt(g, w, h, t, { basket: true }); }, { fog: true }); kr.mesh.position.set(-6.5, 0, -2); b.bills.push(kr);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .6, 0, 1.6); b.heroes.push(h);
    const c = kf([[0, [1.6, 3.4, 12], [.4, 2.4, 0]], [3.9, [.9, 2.6, 7.2], [.2, 2.2, 0]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); kr.mesh.position.x = -6.5 + t * .3; h.pose({ expr: 'smug', talking: true, armL: .3, armR: .5, look: -.6 }); };
    return b; } },
  { t0: 3.9, t1: 7.9, name: 'roof chains', build() {
    const b = base(); alpineNight(b.scene); chalet(b.scene, 0, -3);
    const ch = new Bill(b.scene, 512, 256, 2.2, (g, w, h, t) => { g.strokeStyle = INK; g.lineWidth = 16; for (let k = 0; k < 12; k++) { const x = 40 + k * 38, y = 128 + Math.sin(k * .7 + t * 20) * 10 * (1 + Math.sin(t * 3)); g.beginPath(); g.ellipse(x, y, 22, 12, k % 2 ? 0 : 1.3, 0, 7); g.stroke(); } g.strokeStyle = '#b0b8c4'; g.lineWidth = 8; for (let k = 0; k < 12; k++) { const x = 40 + k * 38, y = 128 + Math.sin(k * .7 + t * 20) * 10 * (1 + Math.sin(t * 3)); g.beginPath(); g.ellipse(x, y, 22, 12, k % 2 ? 0 : 1.3, 0, 7); g.stroke(); } });
    ch.mesh.position.set(-.6, 6.9, -2.2); b.bills.push(ch);
    const prints = new Bill(b.scene, 512, 512, 4, (g, w, h, t) => { const n = Math.floor(clamp((t - 2.9) / 1, 0, 1) * 6); for (let i = 0; i < n; i++) { const x = 80 + i * 70, y = 300 - i * 30 + (i % 2) * 40; g.fillStyle = '#2a1a14'; g.beginPath(); g.ellipse(x - 12, y, 10, 22, -.2, 0, 7); g.ellipse(x + 12, y, 10, 22, .2, 0, 7); g.fill(); } }, { face: false, center: true });
    prints.mesh.rotation.x = -Math.PI / 2 + .6; prints.mesh.position.set(-.8, 5.9, 1.2); b.bills.push(prints);
    const gl = glow(b.scene, 0, 7.5, -2, 4, '#ffe9a8', .25);
    const c = kf([[0, [3, 3, 11], [0, 4, -2]], [4, [1.4, 8.6, 9], [-.4, 6.2, -1]]]);
    b.update = (t) => { c(b.camera, t); ch.redraw(t); prints.redraw(t); b.camera.position.x += (t > 2.9 ? Math.sin(t * 50) * .04 : 0); };
    return b; } },
  { t0: 7.9, t1: 10.9, name: 'knock', build() {
    const b = base(); livingRoom(b.scene, { noCouch: true });
    const door = M(new THREE.BoxGeometry(.2, 2.8, 1.6), toon(0xffffff, { map: TX.planks('#5a2e18', [1, 1]) }), .04); door.position.set(-7.85, 1.4, -1); b.scene.add(door);
    const frame = M(new THREE.BoxGeometry(.1, 3.1, 1.9), '#3a2010', .03); frame.position.set(-7.95, 1.5, -1); b.scene.add(frame);
    const knob = M(new THREE.SphereGeometry(.1, 10, 8), GOLD, .02); knob.position.set(-7.7, 1.4, -.4); b.scene.add(knob);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, -4.6, 0, .6); b.heroes.push(h);
    const c = kf([[0, [1.6, 2.8, 5.4], [-6.4, 1.8, -.6]], [3, [-.6, 2.4, 4.2], [-6.4, 1.8, -.6]]]);
    b.update = (t) => { c(b.camera, t); const kn = [.6, 1.1, 1.6].reduce((a, k) => a + Math.exp(-Math.pow((t - k) * 12, 2)), 0); door.position.x = -7.85 + kn * .12; knob.position.x = -7.7 + kn * .12; door.rotation.z = Math.sin(t * 60) * .01 * kn; b.camera.position.y += kn * .04 * Math.sin(t * 70);
      h.pose({ expr: t > .7 ? 'shock' : 'worried', talking: true, armL: .5, armR: .5, look: -1 }); };
    return b; } },
  { t0: 10.9, t1: 15.9, name: 'krampus reveal', build() {
    const b = base({ fov: 52 }); alpineNight(b.scene); chalet(b.scene, 0, -12, 0, 1.2);
    lantern(b.scene, -2.4, 0, 1.5);
    const kr = new Bill(b.scene, 800, 1000, 5.4, (g, w, h, t) => krampusArt(g, w, h, t, { tongueLen: ss(2.8, 3.8, t) * .9 + .1 })); kr.mesh.position.set(0, 0, -.5); b.bills.push(kr);
    const red = glow(b.scene, 0, 4, -1, 9, '#ff4a2a', .18);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.5, 0, 2.4); b.heroes.push(h);
    const c = kf([[0, [1, 1, 8], [0, .6, 0]], [1.4, [1, 2, 8.4], [0, 2.4, 0]], [2.4, [.8, 3.6, 6.6], [0, 3.7, 0]], [5, [1.6, 3.4, 9.6], [0, 3.4, 0]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); h.pose({ expr: 'shock', talking: true, armL: 1.2, armR: 1.2, lookY: -1, look: -1, dx: Math.sin(t * 30) * 3 }); };
    return b; } },
  { t0: 15.9, t1: 19.9, name: 'basket name', build() {
    const b = base(); alpineNight(b.scene); chalet(b.scene, -5, -10, .4);
    const kr = new Bill(b.scene, 800, 1000, 5.2, (g, w, h, t) => krampusArt(g, w, h, t, { basket: true, tag: t > 2.4, armR: .9, armL: .3, tongueLen: .6 })); kr.mesh.position.set(-.4, 0, -1); b.bills.push(kr);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 2.1, 0, 1.6); b.heroes.push(h);
    const c = kf([[0, [-2, 3.2, 9.5], [0, 3, -1]], [2.3, [.4, 3.6, 8], [.4, 3.6, -1]], [4, [1.4, 3.8, 7.4], [.8, 3.4, -1]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); h.pose({ expr: t > 2.5 ? 'shock' : 'worried', talking: true, armL: .3, armR: .4, look: -1 }); };
    return b; } },
  { t0: 19.9, t1: 23.9, name: 'alpine village', build() {
    const b = base(); alpineNight(b.scene, { top: '#101a40', mid: '#3a3a78', bot: '#7a6aa0' });
    [[-6, -4, .5], [-7, -14, .4], [6, -6, -.5], [7, -16, -.4], [-6.5, -24, .5], [6.5, -26, -.5]].forEach(([x, z, r]) => chalet(b.scene, x, z, r + (x < 0 ? Math.PI / 2 - .5 : -Math.PI / 2 + .5), .9));
    for (let i = 0; i < 4; i++) { lantern(b.scene, -2.6, 0, -2 - i * 7); lantern(b.scene, 2.6, 0, -5 - i * 7); }
    const path = M(new THREE.PlaneGeometry(4, 80), toon(0xffffff, { map: TX.stone('#9aa4b8', [2, 20]) }), 0); path.rotation.x = -Math.PI / 2; path.position.set(0, .03, -20); b.scene.add(path);
    const kr = new Bill(b.scene, 800, 1000, 4.6, (g, w, h, t) => krampusArt(g, w, h, t, { basket: true, birch: true, armR: .5, tongueLen: .5 }), { fog: true }); b.bills.push(kr);
    const c = kf([[0, [3, 5.5, 14], [0, 2.4, -6]], [4, [-1.6, 3.2, 7], [0, 2.6, -8]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); kr.mesh.position.set(Math.sin(t * 2) * .2, Math.abs(Math.sin(t * 4)) * .15, -16 + t * 1.6); };
    return b; } },
  { t0: 23.9, t1: 27.9, name: 'naughty record', build() {
    const b = base(); livingRoom(b.scene);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const c = kf([[0, [2.6, 2.4, 6.6], [0, 2, 0]], [1.8, [-.4, 1.6, 5.4], [-.8, 1, -1.5]], [4, [.6, 2.6, 5.6], [0, 2.2, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: t < 1.6 ? 'determined' : t < 2.8 ? 'worried' : 'squeeze', talking: true, item: 'scroll', armR: 1.5, armL: .4, look: t > 1.6 && t < 2.8 ? -1 : 0 }); };
    return b; } },
  { t0: 27.9, t1: 30.4, name: 'birch sticks', build() {
    const b = base(); alpineNight(b.scene); chalet(b.scene, 3, -9, -.3);
    const kr = new Bill(b.scene, 800, 1000, 5.4, (g, w, h, t) => krampusArt(g, w, h, t, { birch: t > .4, armR: lerp(.2, 2.3, ss(.3, 1.2, t)), tongueLen: .7 })); kr.mesh.position.set(0, 0, 0); b.bills.push(kr);
    particles(b.scene, 30, { tex: dotTex('#ffdcb0'), size: .2, box: [-3, 3, 2, 7, -1, 1], vel: [0, .2, 0], add: true, opacity: .5 });
    const c = kf([[0, [-1, 2.4, 7.4], [0, 3, 0]], [2.5, [.6, 1.4, 6.2], [.4, 3.6, 0]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); };
    return b; } },
  { t0: 30.4, t1: 33.9, name: 'candy cane', build() {
    const b = base(); alpineNight(b.scene); chalet(b.scene, -2, -6, .2);
    lantern(b.scene, 2.4, 0, -.5);
    const sp = particles(b.scene, 40, { tex: dotTex('#fff3a0'), size: .2, box: [-1, 3, 2, 5, 1, 3], vel: [0, .4, 0], add: true });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .4, 0, 2); b.heroes.push(h);
    const c = kf([[0, [-1.5, 2.6, 8.8], [.4, 2.4, 2]], [3.5, [.6, 2.2, 6.4], [.6, 2.8, 2]]]);
    b.update = (t) => { c(b.camera, t); const up = ss(.4, 1.4, t); h.pose({ expr: 'determined', talking: true, item: 'cane', armR: lerp(.4, 2.6, up), armL: .4 }); };
    return b; } },
  { t0: 33.9, t1: 37.5, name: 'sniff wide', build() {
    const b = base(); alpineNight(b.scene); chalet(b.scene, 0, -11);
    const kr = new Bill(b.scene, 800, 1000, 5.4, (g, w, h, t) => krampusArt(g, w, h, t, { sniff: t < 1.6, wide: ss(1.6, 2.2, t), noTongue: true })); kr.mesh.position.set(-.6, 0, -1); b.bills.push(kr);
    const cane = new Bill(b.scene, 300, 400, 1.3, (g, w, h) => candyCane(g, 180, 330, -.2, 1.2), { center: true }); cane.mesh.position.set(1.1, 3.1, .4); b.bills.push(cane);
    const c = kf([[0, [.6, 3.6, 6.4], [-.3, 3.5, -1]], [1.6, [.4, 3.6, 5.2], [-.4, 3.6, -1]], [2.2, [.2, 3.7, 4.4], [-.5, 3.7, -1]], [3.6, [.3, 3.7, 4.8], [-.5, 3.7, -1]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); cane.mesh.position.x = .9 + Math.sin(t * 2) * .1; };
    return b; } },
  { t0: 37.5, t1: 41.3, name: 'first present', build() {
    const b = base(); alpineNight(b.scene); chalet(b.scene, 3, -8, -.3);
    const kr = new Bill(b.scene, 800, 1000, 5.2, (g, w, h, t) => krampusArt(g, w, h, t, { cane: true, armR: 1.6, armL: .5, happy: true, noTongue: true })); kr.mesh.position.set(-.8, 0, -.4); b.bills.push(kr);
    const hearts = new Bill(b.scene, 512, 512, 3, (g, w, h, t) => { for (let k = 0; k < 6; k++) { const u = (t * .45 + k / 6) % 1, x = 256 + Math.sin(k * 2.3 + t) * 150, y = 480 - u * 440, s = 26 + 8 * Math.sin(k); g.globalAlpha = 1 - u; g.fillStyle = '#ff6b8a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y + s); g.bezierCurveTo(x - s * 1.6, y, x - s * .8, y - s * 1.2, x, y - s * .4); g.bezierCurveTo(x + s * .8, y - s * 1.2, x + s * 1.6, y, x, y + s); g.fill(); g.stroke(); } g.globalAlpha = 1; });
    hearts.mesh.position.set(-.8, 4.2, 0); b.bills.push(hearts);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 2.4, 0, 1.6); b.heroes.push(h);
    const c = kf([[0, [3.6, 2.2, 10.5], [0, 3.2, 0]], [3.8, [1.2, 3.2, 8.6], [-.2, 3.6, 0]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); hearts.redraw(t); h.pose({ expr: 'happy', talking: true, armL: .3, armR: .3, look: -1 }); };
    return b; } },
  { t0: 41.3, t1: 45.0, name: 'sits and cries', build() {
    const b = base(); alpineNight(b.scene); chalet(b.scene, -3, -9, .3);
    const kr = new Bill(b.scene, 800, 1000, 5, (g, w, h, t) => krampusArt(g, w, h, t, { sit: t > 1, cry: t > 1.9, cane: true, armR: 1.2, armL: .4, noTongue: t > 1.9, tongueLen: .4 })); kr.mesh.position.set(0, 0, 0); b.bills.push(kr);
    const puff = particles(b.scene, 40, { tex: dotTex('#ffffff'), size: .4, box: [-2, 2, 0, 1, -.5, 1.5], vel: [0, .3, 0], opacity: .7 });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 2.5, 0, 1.4); b.heroes.push(h);
    const c = kf([[0, [-2, 4.4, 9], [.4, 2.6, 0]], [3.7, [1, 3, 8], [.8, 2.2, 0]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); puff.visible = t > .9 && t < 2; if (t > .9 && t < 1.3) b.camera.position.y += Math.sin(t * 60) * .05; h.pose({ expr: t > 2 ? 'sad' : 'worried', talking: true, armL: .3, armR: .3, look: -1 }); };
    return b; } },
  { t0: 45.0, t1: 47.1, name: 'cocoa invite', build() {
    const b = base(); livingRoom(b.scene);
    const kr = new Bill(b.scene, 800, 1000, 4, (g, w, h, t) => krampusArt(g, w, h, t, { sit: true, happy: true, noTongue: true, armR: .6 })); kr.mesh.position.set(-3.6, 0, -1.2); b.bills.push(kr);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .6, 0, .6); b.heroes.push(h);
    const c = kf([[0, [1.6, 3.2, 9.6], [-1.4, 2.2, -1]], [2.1, [.4, 2.9, 8.4], [-1.6, 2.2, -1]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); h.pose({ expr: 'happy', talking: true, item: 'mug', armR: 1.3, armL: .3, look: -1 }); };
    return b; } },
  { t0: 47.1, t1: 50.2, name: 'ugly sweater', build() {
    const b = base(); livingRoom(b.scene, { dawn: true });
    const sun = glow(b.scene, 1, 4.4, -5.5, 3, '#ffe1a0', .4);
    const kr = new Bill(b.scene, 800, 1000, 5, (g, w, h, t) => krampusArt(g, w, h, t, { sweater: true, happy: true, noTongue: true, armL: 2.4, armR: 2.4 })); kr.mesh.position.set(-.6, 0, -1.4); b.bills.push(kr);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 2.2, 0, 0); b.heroes.push(h);
    const conf = ['#ffd23f', '#ff6b8a', '#6bc5ff'].map(col => particles(b.scene, 20, { tex: dotTex(col, false), size: .18, box: [-3, 4, 0, 7, -3, 0], vel: [0, -1, 0], jitter: .4 }));
    const c = kf([[0, [.4, 2.8, 4.4], [-.4, 3.6, -1.4]], [3.1, [1, 3.2, 8.8], [0, 3, -1]]]);
    b.update = (t) => { c(b.camera, t); kr.redraw(t); sun.scale.setScalar(3 + t * 2); h.pose({ expr: 'happy', talking: true, item: 'mug', armR: 1.3, armL: .3, look: -1 }); };
    return b; } },
  { t0: 50.2, t1: E, name: 'new reindeer', build() {
    const b = base({ fov: 54 }); alpineNight(b.scene, { day: true, top: '#5a7ac8', mid: '#f2a07a', bot: '#ffd8a8', fogc: 0xf0c8a8 });
    for (let i = 0; i < 8; i++) chalet(b.scene, R(-30, 30), R(-60, -20), R(0, 3), 1);
    for (let i = 0; i < 8; i++) cloud(b.scene, R(-40, 40), R(8, 16), R(-90, -45), R(1.5, 3), 0xfff0e6);
    const sun = glow(b.scene, 40, 30, -300, 160, '#fff0b0', .8);
    const grp = new THREE.Group(); b.scene.add(grp);
    const kr = new Bill(grp, 1000, 1000, 3.4, (g, w, h, t) => { g.save(); g.translate(w / 2, h / 2); g.rotate(-1.2); g.translate(-w / 2, -h / 2); krampusArt(g, w, h, t, { sweater: true, happy: true, noTongue: true, armL: 2.6, armR: 2.6 }); g.restore(); }, { center: true }); kr.mesh.position.set(-3, 0, 0);
    const sl = new Bill(grp, 800, 500, 2.2, sleighArt, { center: true }); sl.mesh.position.set(1.4, -.4, .2);
    const reins = new Bill(grp, 512, 128, 2.6, (g) => { g.strokeStyle = '#7a4a22'; g.lineWidth = 10; g.beginPath(); g.moveTo(0, 30); g.quadraticCurveTo(256, 110, 512, 60); g.stroke(); }, { center: true }); reins.mesh.position.set(-.9, .1, .1);
    const h = new Hero(grp, cos, 2.4); at(h.mesh, 1.5, -.9, -.1); b.heroes.push(h);
    const sp = particles(b.scene, 80, { tex: dotTex('#fff6c0'), size: .25, box: [-14, 14, 15, 22, -6, 2], vel: [.8, 0, 0], add: true });
    b.bills.push(kr, sl, reins);
    const c = kf([[0, [-1.6, 19, 9.6], [-1.2, 18, -2]], [3.6, [.6, 18.7, 8.8], [.2, 18.2, -2]]]);
    b.update = (t) => { grp.position.set(-.2 + t * .4, 18 + Math.sin(t * 2.4) * .25, -2); c(b.camera, t); kr.redraw(t); h.pose({ expr: 'happy', talking: true, armL: 2.6, armR: 2.4, shadow: false }); };
    return b; } },
];
buildFilm(shots, E);
ready();
