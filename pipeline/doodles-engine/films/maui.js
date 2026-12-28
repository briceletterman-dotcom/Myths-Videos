// Maui snares the sun (Hawaiian legend; W. D. Westervelt, "Legends of Ma-ui", 1910): Maui's mother Hina could never dry her
// kapa (bark cloth) because the sun raced across the sky. Maui climbed Haleakala, "the House of the Sun", where his grandmother
// cooked bananas for the sun every morning. At dawn the sun's legs (rays) came over the rim one by one; Maui snared all sixteen
// with his ropes, and with the magic stone axe his grandmother gave him threatened it until the sun begged for its life and
// promised to go slowly: so half of every year (summer) the days are long.
// V11 look via kit11.js. Fast pace: ~27.9 s, 89 words, ~195 wpm.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, softShadow, applyPunch, looksPost, onPlate } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['yard', 'yardLow', 'summit', 'summitLow', 'summitHigh', 'summitSide', 'summitRev', 'bananas', 'slope', 'cloth', 'summer', 'sky'].map(k => [k, `/plates/maui/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/maui.words.json')).json();
VO.env = await (await fetch('/data/maui.env.json')).json();
setWords(words, []);

const BLACKH = '#2a1a12', WHITEH = '#efece6', MALO = '#c8312a', LEAF = '#3f9a48', LEAFD = '#2a6e32', KAPA = '#b86a3a', KAPAD = '#6a3418', MUU = '#7a4ab0', ROPE = 0xc89a5a;
const DAYL = 0xf2f4ff, DAWN = 0xffd6b8, PRE = 0xc9d0f2, GOLD = 0xffe2b8, FIRE = 0xffd8b0;

// ---------- props ----------
function coil(g, x, y) { g.save(); g.translate(x, y + 10); g.strokeStyle = INK; g.lineWidth = 16; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(k * 6, k * 8, 62, 46, .2, 0, 7); g.stroke(); } g.strokeStyle = '#c89a5a'; g.lineWidth = 9; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(k * 6, k * 8, 62, 46, .2, 0, 7); g.stroke(); } g.restore(); }
function lassoLoop(g, x, y, t) { const a = t * 14; g.save(); g.translate(x, y - 120); g.strokeStyle = INK; g.lineWidth = 15; g.beginPath(); g.moveTo(0, 120); g.lineTo(Math.cos(a) * 20, 30); g.stroke(); g.beginPath(); g.ellipse(Math.cos(a) * 30, 0, 120, 34 + Math.sin(a) * 10, Math.sin(a) * .2, 0, 7); g.stroke();
  g.strokeStyle = '#c89a5a'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 120); g.lineTo(Math.cos(a) * 20, 30); g.stroke(); g.beginPath(); g.ellipse(Math.cos(a) * 30, 0, 120, 34 + Math.sin(a) * 10, Math.sin(a) * .2, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 5; [0, 1].forEach(k => { g.beginPath(); g.arc(0, 0, 150 + k * 22, a + k, a + k + .8); g.stroke(); }); g.restore(); }
function axeArt(g, x, y, ang, t, glow = 1) { g.save(); g.translate(x, y); g.rotate(ang); g.lineJoin = 'round';
  g.fillStyle = '#8a5a2e'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-13, -230, 26, 260, 10); g.fill(); g.stroke();
  g.strokeStyle = '#e8d29a'; g.lineWidth = 5; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-14, -200 + k * 12); g.lineTo(14, -192 + k * 12); g.stroke(); }
  if (glow) { const gl = g.createRadialGradient(40, -210, 0, 40, -210, 130); gl.addColorStop(0, `rgba(140,230,255,${.55 * glow})`); gl.addColorStop(1, 'rgba(140,230,255,0)'); g.fillStyle = gl; g.fillRect(-100, -350, 280, 280); }
  g.fillStyle = '#6f7684'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-10, -240); g.lineTo(90, -262); g.quadraticCurveTo(130, -210, 96, -150); g.lineTo(-10, -178); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#a9b0be'; g.beginPath(); g.moveTo(60, -250); g.quadraticCurveTo(110, -210, 84, -165); g.lineTo(66, -170); g.quadraticCurveTo(84, -210, 50, -246); g.closePath(); g.fill();
  if (glow) { g.fillStyle = '#e6fbff'; [[120, -250], [20, -290], [130, -150]].forEach(([sx, sy], i) => { const s = .6 + .4 * Math.sin(t * 9 + i * 2); g.save(); g.translate(sx, sy); g.scale(s, s); g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 6 : 20, b = k / 8 * Math.PI * 2; g.lineTo(Math.cos(b) * r, Math.sin(b) * r); } g.closePath(); g.fill(); g.restore(); }); }
  g.restore(); }
function smoke(g, x, y, t) { for (let i = 0; i < 6; i++) { const u = (t * 1.6 + i / 6) % 1; const px = x + Math.sin(i * 2.1) * 30 + u * 40 * (i % 2 ? 1 : -1), py = y - 20 - u * 160; g.globalAlpha = (1 - u) * .85; g.fillStyle = '#d8d4cc'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(px, py, 18 + u * 30, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }
function kapaPattern(g, x, y, w, h, col = KAPAD) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#efe0c0'; g.fillRect(x, y, w, h); g.fillStyle = col; for (let r = 0; r < h / 50 + 1; r++) for (let c = 0; c < w / 50 + 1; c++) { const px = x + c * 50, py = y + r * 50; if ((r + c) % 2) { g.beginPath(); g.moveTo(px, py + 50); g.lineTo(px + 25, py + 8); g.lineTo(px + 50, py + 50); g.closePath(); g.fill(); } else { g.fillRect(px + 20, py + 10, 10, 30); } } g.restore(); }
function sheet(g, hands, t, wet) { const [x, y] = hands[1]; const W2 = wet ? 118 : 110, hgt = wet ? 330 : 250, fl = wet ? 0 : 1;
  const pts = [[x - 16, y - 8], [x + 16, y - 8]]; const R2 = [x + W2 + fl * Math.sin(t * 7) * 14, y + 70 + fl * Math.sin(t * 6) * 18], L2 = [x - W2 + fl * Math.sin(t * 7 + 1) * 14, y + 70 - fl * Math.sin(t * 6) * 10];
  g.save(); g.beginPath(); g.moveTo(...pts[0]); g.lineTo(...pts[1]); g.quadraticCurveTo(x + 50, y + 20, ...R2); const n = 7; for (let k = 0; k <= n; k++) { const xx = R2[0] - k * (R2[0] - L2[0]) / n; g.lineTo(xx + Math.sin(t * 9 + k) * (wet ? 2 : 9), y + hgt + (k % 2 ? 18 : 0) + Math.sin(t * 7 + k * 1.3) * (wet ? 4 : 16)); } g.lineTo(...L2); g.quadraticCurveTo(x - 50, y + 20, ...pts[0]); g.closePath();
  g.save(); g.clip(); kapaPattern(g, x - W2 - 30, y - 10, W2 * 2 + 60, hgt + 60, wet ? '#5a2c14' : KAPAD); if (wet) { g.fillStyle = 'rgba(50,80,140,.32)'; g.fillRect(x - W2 - 30, y - 10, W2 * 2 + 60, hgt + 60); g.strokeStyle = 'rgba(40,60,110,.35)'; g.lineWidth = 6; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x + k * 10, y); g.lineTo(x + k * 45, y + hgt); g.stroke(); } } g.restore(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); g.restore();
  if (wet) { for (let i = 0; i < 7; i++) { const u = (t * 1.8 + i / 7) % 1; const xx = x - W2 + 10 + i * (W2 * 2 - 20) / 6, yy = y + hgt + 30 + u * 200; g.globalAlpha = 1 - u * .5; g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(xx, yy - 22); g.quadraticCurveTo(xx + 14, yy, xx, yy + 8); g.quadraticCurveTo(xx - 14, yy, xx, yy - 22); g.fill(); g.stroke(); } g.globalAlpha = 1; } }
function bananaArt(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#ffd23f'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-70, -10); g.quadraticCurveTo(0, 50, 70, -10); g.quadraticCurveTo(0, 22, -70, -10); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#6a4420'; g.beginPath(); g.arc(70, -12, 7, 0, 7); g.fill(); g.restore(); }
function bananaPlate(g, x, y) { g.save(); g.translate(x, y - 10); g.fillStyle = LEAF; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 130, 34, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = LEAFD; g.lineWidth = 4; g.beginPath(); g.moveTo(-120, 0); g.lineTo(120, 0); g.stroke(); bananaArt(g, -40, -22, .8, .1); bananaArt(g, 36, -20, .8, -.1); bananaArt(g, 0, -42, .8, 0); g.restore(); }
function steam(g, x, y, t) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 6; g.lineCap = 'round'; [-30, 0, 30].forEach((dx, i) => { g.beginPath(); for (let k = 0; k < 8; k++) { const yy = y - k * 14, xx = x + dx + Math.sin(t * 5 + k * .8 + i) * 8; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }); }

// ---------- costumes ----------
const feet = (g, x, y, s) => { g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(x + s * 4, y + 2, 24, 13, 0, 0, 7); g.fill(); g.stroke(); };
function lei(g, cx, cy, col1 = LEAF, col2 = LEAFD, flower) { for (let i = 0; i <= 12; i++) { const a = Math.PI * (.08 + i / 12 * .84); const x = cx + Math.cos(a) * 96, y = cy - 160 + Math.sin(a) * 70; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = flower ? (i % 2 ? flower : '#fff6c8') : (i % 2 ? col1 : col2); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 0, flower ? 17 : 24, flower ? 17 : 11, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } }
const cosMaui = { body: '#f6eedc', leg: SKIN, arm: SKIN, foot: feet,
  torso(g, cx, cy) { g.fillStyle = 'rgba(200,150,110,.18)'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = MALO; g.fillRect(cx - 140, cy + 70, 280, 120); g.fillStyle = '#f2c14e'; g.fillRect(cx - 140, cy + 70, 280, 16); g.fillStyle = shade(MALO, .75); for (let k = 0; k < 6; k++) g.fillRect(cx - 120 + k * 46, cy + 96, 10, 90); },
  overTorso(g, cx, cy, t, st) { g.fillStyle = MALO; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 34, cy + 150); g.lineTo(cx + 34, cy + 150); g.lineTo(cx + 24, cy + 240 + Math.sin(t * 6) * 6); g.lineTo(cx - 24, cy + 240 + Math.sin(t * 6) * 6); g.closePath(); g.fill(); g.stroke(); lei(g, cx, cy); },
  head(g, hx, hy, t, st) { g.fillStyle = BLACKH; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(hx - 4, hy - 168, 54, 0, 7); g.fill(); g.stroke(); g.fillStyle = MALO; g.beginPath(); g.roundRect(hx - 50, hy - 140, 92, 20, 8); g.fill(); g.stroke();
    if (st.sweat) { const u = (t * 1.4) % 1; g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const x = hx - 120, y = hy - 50 + u * 50; g.beginPath(); g.moveTo(x, y - 24); g.quadraticCurveTo(x + 16, y, x, y + 9); g.quadraticCurveTo(x - 16, y, x, y - 24); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.coil) coil(g, x, y); if (st.lasso) lassoLoop(g, x, y, t); if (st.axe) axeArt(g, x, y, st.axeAng ?? .2, t); if (st.smoke) smoke(g, x, y, t); if (st.rope) { g.fillStyle = '#c89a5a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill(); g.stroke(); } },
  propL(g, x, y, a, t, st, layer) { if (layer === 'front' && st.ropeL) { g.fillStyle = '#c89a5a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill(); g.stroke(); } if (layer === 'front' && st.smokeL) smoke(g, x, y, t + .3); },
};
const cosHina = { body: KAPA, sleeve: null, leg: SKIN, arm: SKIN, foot: feet,
  torso(g, cx, cy) { g.fillStyle = '#e8486a'; g.fillRect(cx - 140, cy - 160, 280, 150); kapaPattern(g, cx - 140, cy - 10, 280, 200, KAPAD); },
  overTorso(g, cx, cy) { g.save(); g.beginPath(); g.moveTo(cx - 100, cy + 40); g.lineTo(cx + 100, cy + 40); g.lineTo(cx + 150, cy + 250); g.quadraticCurveTo(cx, cy + 275, cx - 150, cy + 250); g.closePath(); g.clip(); kapaPattern(g, cx - 160, cy + 30, 320, 260, KAPAD); g.restore(); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 40); g.lineTo(cx + 100, cy + 40); g.lineTo(cx + 150, cy + 250); g.quadraticCurveTo(cx, cy + 275, cx - 150, cy + 250); g.closePath(); g.stroke(); lei(g, cx, cy, 0, 0, '#ff6a8a'); },
  behindHead(g, hx, hy) { g.fillStyle = BLACKH; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 128, hy - 70); g.quadraticCurveTo(hx - 162, hy + 90, hx - 118, hy + 175); g.quadraticCurveTo(hx, hy + 205, hx + 118, hy + 175); g.quadraticCurveTo(hx + 162, hy + 90, hx + 128, hy - 70); g.closePath(); g.fill(); g.stroke(); },
  head(g, hx, hy) { g.save(); g.translate(hx + 118, hy - 70); for (let k = 0; k < 5; k++) { g.save(); g.rotate(k / 5 * Math.PI * 2); g.fillStyle = '#ff3a5a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -28, 20, 30, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.stroke(); g.restore(); },
  prop() {},
};
const cosTutu = { body: MUU, sleeve: MUU, sleeveFrac: .5, cuff: '#fff', leg: SKIN, arm: SKIN, foot: feet,
  torso(g, cx, cy) { g.fillStyle = MUU; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#fff'; [[-60, -80], [40, -30], [-20, 40], [70, 90], [-80, 110]].forEach(([x, y]) => { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; g.beginPath(); g.arc(cx + x + Math.cos(a) * 12, cy + y + Math.sin(a) * 12, 9, 0, 7); g.fill(); } }); },
  overTorso(g, cx, cy) { g.fillStyle = MUU; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 60); g.lineTo(cx + 100, cy + 60); g.lineTo(cx + 140, cy + 270); g.quadraticCurveTo(cx, cy + 290, cx - 140, cy + 270); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; [[-60, 150], [40, 200], [90, 120], [-20, 240]].forEach(([x, y]) => { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; g.beginPath(); g.arc(cx + x + Math.cos(a) * 12, cy + y + Math.sin(a) * 12, 9, 0, 7); g.fill(); } }); lei(g, cx, cy, 0, 0, '#ffd23f'); },
  head(g, hx, hy, t, st) { g.fillStyle = WHITEH; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(hx + 6, hy - 170, 62, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#c8c2b8'; g.lineWidth = 4; g.beginPath(); g.arc(hx + 6, hy - 170, 34, .5, 2.6); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 46, hy + 10, 44, 0, 7); g.stroke(); }); g.beginPath(); g.moveTo(hx - 4, hy + 6); g.lineTo(hx + 4, hy + 6); g.stroke();
    g.strokeStyle = 'rgba(120,100,90,.6)'; g.lineWidth = 4; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 92, hy + 40); g.lineTo(hx + s * 108, hy + 52); g.stroke(); });
    if (st.laugh) { g.fillStyle = '#9fd8ff'; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 96, hy + 30 + (t * 60) % 30, 8, 0, 7); g.fill(); }); } },
  prop(g, x, y, a, t, st) { if (st.plate) bananaPlate(g, x, y); if (st.axe) axeArt(g, x, y, st.axeAng ?? -.3, t); if (st.banana) bananaArt(g, x, y - 20, 1, -.6); },
};
function mk(scene, cos, hair, h) { const x = new Hero(scene, cos, h); x.hH = h; const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const MAUI = (s, h = 2.95) => mk(s, cosMaui, BLACKH, h);
const HINA = (s, h = 3.2) => mk(s, cosHina, BLACKH, h);
const TUTU = (s, h = 2.85) => mk(s, cosTutu, WHITEH, h);
// world position of a hero's hand (side 1 = right hand)
function handW(h, side = 1) { const st = h.st || {}; const a = (side > 0 ? st.armR : st.armL) ?? .25, L = st.armLen || 150; const px = 320 + (st.dx || 0) + side * 82 + side * Math.sin(a) * L, py = 612 + Math.cos(a) * L;
  h.mesh.updateMatrixWorld(); return h.mesh.localToWorld(new THREE.Vector3((px / 640 - .5) * h.hH * .64, (1 - py / 1000) * h.hH, .02)); }

// ---------- the sun, with sixteen spidery legs ----------
function sunArt(g, w, h, t, o) { g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  const cx = w / 2, cy = 400, Rr = 215, ph = t * (o.speed || 9), crawl = o.crawl || 0, foot = h - 26;
  const gl = g.createRadialGradient(cx, cy, Rr * .6, cx, cy, Rr * 2.1); gl.addColorStop(0, 'rgba(255,220,110,.55)'); gl.addColorStop(1, 'rgba(255,190,80,0)'); g.fillStyle = gl; g.fillRect(0, 0, w, h);
  if (o.lines) { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 12; for (let k = 0; k < 6; k++) { const y = cy - 160 + k * 64, x0 = cx + 250 + (k % 2) * 40 + ((t * 900 + k * 70) % 120); g.beginPath(); g.moveTo(x0, y); g.lineTo(Math.min(w - 10, x0 + 220), y); g.stroke(); } }
  // legs (behind the disc)
  const legs = []; const roped = o.roped ?? 0;
  for (let i = 0; i < 16; i++) { const sg = i < 8 ? -1 : 1, j = i < 8 ? 7 - i : i - 8, u = (i + .5) / 16;
    const lift = crawl ? Math.max(0, Math.sin(ph + (i % 2) * Math.PI + j * .5)) * 60 * crawl : 0; const kick = o.kick ? Math.sin(t * 17 + i * 1.7) * 50 * o.kick : 0;
    const ha = Math.PI / 2 - sg * (.2 + j * .17), hx = cx + Math.cos(ha) * Rr * .85, hy = cy + Math.sin(ha) * Rr * .85;
    const ka = Math.PI / 2 - sg * (.6 + j * .19), kr = Rr + 110 + j * 24, kx = cx + Math.cos(ka) * kr + kick * .4, ky = cy + Math.sin(ka) * kr - lift * .5 + (o.dangle ? 40 : 0);
    let fx = cx + sg * (150 + j * 74) + kick, fy = foot - lift - (o.dangle ? 160 + j * 30 : 0);
    if (o.shakeTo && i === 2) { fx = o.shakeTo[0]; fy = o.shakeTo[1] + Math.sin(t * 22) * 10; }
    g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(hx, hy); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke(); g.strokeStyle = i % 2 ? '#ffa41e' : '#ffb83a'; g.lineWidth = 19; g.stroke();
    g.fillStyle = '#ff8a1e'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(kx, ky, 15, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#ffd23f'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(fx + sg * 8, fy, 22, 13, 0, 0, 7); g.fill(); g.stroke();
    const isR = i < roped; if (isR) { g.strokeStyle = INK; g.lineWidth = 13; g.beginPath(); g.ellipse(fx, fy - 26, 22, 10, 0, 0, 7); g.stroke(); g.strokeStyle = '#c89a5a'; g.lineWidth = 7; g.stroke(); }
    legs.push([fx, fy - 26]); }
  // flames around the disc
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2 + t * .6, wob = 1 + .12 * Math.sin(t * 9 + k * 1.3); const r0 = Rr * .92, r1 = Rr * (1.32 + (k % 2) * .12) * wob;
    g.fillStyle = '#ff7a1e'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx + Math.cos(a - .2) * r0, cy + Math.sin(a - .2) * r0); g.quadraticCurveTo(cx + Math.cos(a - .06) * r1 * .95, cy + Math.sin(a - .06) * r1 * .95, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); g.quadraticCurveTo(cx + Math.cos(a + .06) * r1 * .95, cy + Math.sin(a + .06) * r1 * .95, cx + Math.cos(a + .2) * r0, cy + Math.sin(a + .2) * r0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(cx + Math.cos(a - .1) * r0, cy + Math.sin(a - .1) * r0); g.lineTo(cx + Math.cos(a) * (r0 + (r1 - r0) * .6), cy + Math.sin(a) * (r0 + (r1 - r0) * .6)); g.lineTo(cx + Math.cos(a + .1) * r0, cy + Math.sin(a + .1) * r0); g.closePath(); g.fill(); }
  const dg = g.createRadialGradient(cx - 60, cy - 70, 20, cx, cy, Rr); dg.addColorStop(0, '#fff6b0'); dg.addColorStop(1, '#ffb627'); g.fillStyle = dg; g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.arc(cx, cy, Rr, 0, 7); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,110,80,.35)'; [-1, 1].forEach(s => { g.beginPath(); g.arc(cx + s * 120, cy + 60, 38, 0, 7); g.fill(); });
  // face
  const ex = o.expr || 'grin', lx = (o.look || 0) * 12, ly = (o.lookY || 0) * 10;
  [-1, 1].forEach(s => { const x = cx + s * 72, y = cy - 30;
    if (ex === 'strain' || ex === 'sleepy') { g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); if (ex === 'strain') { g.moveTo(x - s * 34, y - 22); g.lineTo(x + s * 14, y); g.lineTo(x - s * 34, y + 22); } else { g.arc(x, y + 4, 30, .2, Math.PI - .2); } g.stroke(); }
    else { const r = ex === 'shock' ? 50 : 42; g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(x, y, r, r * 1.1, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x + lx, y + ly + 4, ex === 'shock' ? 11 : 17, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + lx + 6, y + ly - 4, 6, 0, 7); g.fill();
      if (ex === 'grin') { g.fillStyle = '#ffb627'; g.fillRect(x - r - 2, y - r * 1.1 - 2, r * 2 + 4, r * .7); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(x - r, y - r * 1.1 + r * .7); g.lineTo(x + r, y - r * 1.1 + r * .7); g.stroke(); } }
    g.strokeStyle = INK; g.lineWidth = 13; g.beginPath(); const by = y - 66;
    if (ex === 'angry' || ex === 'strain') { g.moveTo(x - s * 46, by - 8); g.lineTo(x + s * 34, by + 18); } else if (ex === 'cry' || ex === 'shock') { g.moveTo(x - s * 40, by - 16); g.lineTo(x + s * 36, by + 14); } else { g.moveTo(x - 36, by); g.quadraticCurveTo(x, by - 16, x + 36, by); } g.stroke(); });
  if (ex === 'cry') { g.fillStyle = '#7fd0ff'; g.strokeStyle = INK; g.lineWidth = 5; [-1, 1].forEach(s => { for (let k = 0; k < 3; k++) { const u = (t * 2.2 + k / 3) % 1; const x = cx + s * (100 + u * 90), y = cy + 10 + u * 120 - Math.sin(u * Math.PI) * 60; g.beginPath(); g.arc(x, y, 14 - u * 5, 0, 7); g.fill(); g.stroke(); } }); }
  const mx = cx, my = cy + 90; g.strokeStyle = INK; g.lineWidth = 9; g.fillStyle = '#6b1d24';
  let talk = 0; if (o.talk) { const f = Math.floor((o.gt || 0) * 30 / 2) * 2; talk = VO.env[f] || 0; }
  if (ex === 'grin') { g.beginPath(); g.moveTo(mx - 100, my - 16); g.quadraticCurveTo(mx, my + 90, mx + 100, my - 16); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(mx - 90, my - 10); g.lineTo(mx + 90, my - 10); g.lineTo(mx + 70, my + 14); g.lineTo(mx - 70, my + 14); g.closePath(); g.fill(); }
  else if (ex === 'strain' || ex === 'angry') { g.beginPath(); g.roundRect(mx - 80, my - 26, 160, 56, 20); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(mx - 72, my - 20, 144, 44); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(mx - 72, my + 2); g.lineTo(mx + 72, my + 2); for (let k = -2; k <= 2; k++) { g.moveTo(mx + k * 28, my - 20); g.lineTo(mx + k * 28, my + 24); } g.stroke(); }
  else if (ex === 'cry') { const oh = talk > .12 ? 20 + talk * 50 : 26; g.beginPath(); g.ellipse(mx, my + 10, 66, oh, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); }
  else if (ex === 'shock') { g.beginPath(); g.ellipse(mx, my + 10, 40, 52, 0, 0, 7); g.fill(); g.stroke(); }
  else { g.beginPath(); g.moveTo(mx - 70, my); g.quadraticCurveTo(mx, my + 50, mx + 70, my); g.stroke(); }
  if (o.sweat) { const u = (t * 1.3) % 1; g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 5; const x = cx + 190, y = cy - 120 + u * 60; g.beginPath(); g.moveTo(x, y - 30); g.quadraticCurveTo(x + 20, y, x, y + 12); g.quadraticCurveTo(x - 20, y, x, y - 30); g.fill(); g.stroke(); }
  g.restore(); return legs; }
function sun(b, wH, opts, x, y, z, order = 1) { let legs = []; const bb = new Bill(b.scene, 1400, 1000, wH, (g, w, h, t) => { legs = sunArt(g, w, h, t, opts()); }, { order }); at(bb.mesh, x, y, z); bb.wH = wH; bb.legW = (i) => { const [px, py] = legs[i] || [500, 900]; bb.mesh.updateMatrixWorld(); return bb.mesh.localToWorld(new THREE.Vector3((px / 1400 - .5) * wH * 1.4, (1 - py / 1000) * wH, .02)); };
  bb.toCanvas = (v) => { bb.mesh.updateMatrixWorld(); const l = bb.mesh.worldToLocal(v.clone()); return [(l.x / (wH * 1.4) + .5) * 1400, (1 - l.y / wH) * 1000]; }; b.bills.push(bb); return bb; }

// a rope in 3D between two world points (tube with an ink outline)
function rope(b, r = .028) { const mi = new THREE.MeshBasicMaterial({ color: ROPE }), mo = new THREE.MeshBasicMaterial({ color: 0x141018, side: THREE.BackSide }); const a = new THREE.Mesh(new THREE.BufferGeometry(), mi), o = new THREE.Mesh(new THREE.BufferGeometry(), mo); a.renderOrder = o.renderOrder = 3; b.scene.add(a, o);
  return { set(p0, p1, sag = .25, vis = true) { a.visible = o.visible = vis; if (!vis) return; const m = p0.clone().lerp(p1, .5); m.y -= sag; const c = new THREE.QuadraticBezierCurve3(p0, m, p1); a.geometry.dispose(); o.geometry.dispose(); a.geometry = new THREE.TubeGeometry(c, 28, r, 6); o.geometry = new THREE.TubeGeometry(c, 28, r * 1.7, 6); } }; }

function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
function axeBill(b, h = .9) { const ab = new Bill(b.scene, 400, 400, h, (g, w, hh, t) => axeArt(g, 150, 330, 0, t), { center: true, order: 5 }); b.bills.push(ab); return ab; }
function dropsArt(g, w, h, t) { for (let i = 0; i < 9; i++) { const u = (t * 1.5 + i * .37) % 1, x = 60 + i * (w - 120) / 8 + Math.sin(i * 3) * 10, y = 40 + u * (h - 80); g.globalAlpha = 1 - u * .4; g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 5; const s = 1 + (i % 3) * .3; g.beginPath(); g.moveTo(x, y - 26 * s); g.quadraticCurveTo(x + 17 * s, y, x, y + 10 * s); g.quadraticCurveTo(x - 17 * s, y, x, y - 26 * s); g.fill(); g.stroke(); } g.globalAlpha = 1; }
function flipBanana(b) { const bb = new Bill(b.scene, 300, 300, .9, (g, w, h, t) => { bananaArt(g, w / 2, h / 2, 1.5, t * 9); steam(g, w / 2, h / 2 - 50, t); }, { center: true, order: 5 }); b.bills.push(bb); return bb; }

// ---------- shots (19 shots in 27.9 s) ----------
const E = 27.9;
const shots = [
  // 1 HOOK: low angle: a boy hauls on a rope; at its end the huge sun thrashes in the sky, legs kicking; dolly in
  { t0: 0, t1: 1.9, name: 'hook: boy ropes the sun', motionAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'summitLow', [[0, [.1, 1.0, 7.0], [.15, 2.75, 0]], [1.9, [0, 1.1, 5.9], [.15, 2.85, 0]]], { fov: 52, margin: 2.1 });
    const m = MAUI(b.scene); at(m.mesh, -.42, 0, 1.0); b.heroes.push(m);
    const s = sun(b, 3.0, () => ({ expr: 'strain', kick: 1, roped: 3, dangle: 1 }), .75, 2.55, -1.4);
    const rp = [rope(b, .036), rope(b, .036), rope(b, .036)];
    motes(b, 'sparkle', [-3, 3, 1, 6, -3, 2]);
    finish(b, DAWN); ground(b, DAWN, 0); shafts(b, c, 0xffd8a0, 2, 8, .16);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const yk = Math.sin(t * 7); s.mesh.rotation.z = Math.sin(t * 9) * .08; s.mesh.position.x = .75 + yk * .1; s.redraw(t);
      m.pose({ expr: 'determined', armL: 2.1, armR: 2.2, armLen: 150, rope: true, ropeL: true, look: 1, lookY: -1, lean: -.22 + yk * .04, bob: 0, sweat: true });
      const hR = handW(m, 1), hL = handW(m, -1); rp.forEach((r, i) => r.set(i ? hR : hL, s.legW([0, 1, 2][i]), .05)); };
    return b; } },
  // 2 SIDE TRUCK: Mom holds up a sopping wet sheet of bark cloth and glares; Maui beside her winces
  { t0: 1.9, t1: 3.15, name: 'over his moms laundry', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'yard', [[0, [-.8, 1.9, 5.8], [-.15, 1.75, 0]], [1.25, [.25, 1.85, 5.4], [0, 1.75, 0]]], { margin: 2.2 });
    const hi = HINA(b.scene); at(hi.mesh, -.5, 0, .1); b.heroes.push(hi);
    const m = MAUI(b.scene); at(m.mesh, .92, 0, .35); b.heroes.push(m);
    const dr = burst(b, 'DRIP...', '#9fd8ff', -.4, 3.5, .4, .42, -.08, 520);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 3]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(dr, t, .45);
      hi.pose({ expr: 'determined', armL: .35, armR: 2.05, armLen: 120, prop2: (g, hs, tt) => sheet(g, hs, tt, true), look: 1, bob: .3 });
      m.pose({ expr: 'worried', armL: .3, armR: 2.6, armLen: 120, look: -1, lookY: -.3, lean: .05, bob: .3 }); };
    return b; } },
  // 3 INSERT: the cloth itself, soaking, dripping into the puddle: push in
  { t0: 3.15, t1: 4.45, name: 'insert: never dried', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'cloth', [[0, [0, 2.2, 6.8], [0, 2.2, 0]], [1.3, [0, 2.0, 5.6], [0, 2.05, 0]]], { margin: 1.9 });
    const dp = new Bill(b.scene, 700, 900, 3.2, dropsArt, { center: true, order: 4 }); b.bills.push(dp);
    const sq = burst(b, 'SQUELCH', '#9fd8ff', .7, 3.4, 1.2, .38, .1, 560);
    finish(b, 0xe6ecff);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const p = onPlate(b, .52, .72, 1.5); at(dp.mesh, p.x, p.y, p.z); dp.redraw(t); showAt(sq, t, .55); };
    return b; } },
  // 4 LOW ANGLE + WHIP: the sun zooms across the sky over the drying lines, grinning, legs a blur
  { t0: 4.45, t1: 6.2, name: 'sun raced by too fast', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'yardLow', [[0, [0, 1.2, 6], [.9, 4.4, -2]], [1.75, [0, 1.2, 6], [-.9, 4.6, -2]]], { fov: 54, margin: 2.4 });
    const s = sun(b, 3.3, () => ({ expr: 'grin', crawl: 1, speed: 30, lines: true }), 0, 2.9, -.8);
    const zm = burst(b, 'ZOOM!', '#ffd23f', 0, 3.2, -2.6, .7, -.1, 520);
    motes(b, 'dust', [-4, 4, 1, 6, -4, 2]);
    finish(b, DAYL);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const u = t / 1.75; s.mesh.position.x = lerp(3.0, -3.2, u); s.mesh.position.y = 2.6 + Math.sin(u * Math.PI) * .5; s.redraw(t); zm.mesh.position.x = s.mesh.position.x + .9; showAt(zm, t, .3, 1.5); };
    return b; } },
  // 5 TRACKING CRANE: Maui marches up the volcano trail, rope coiled on his arm, jaw set
  { t0: 6.2, t1: 7.6, name: 'climbed the volcano', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'slope', [[0, [.4, 1.3, 5.0], [0, 1.4, 0]], [1.4, [-.3, 2.6, 6.2], [0, 1.9, -.5]]], { margin: 2.3 });
    const m = MAUI(b.scene); b.heroes.push(m);
    fgRel(b, c, 'rock', 1, 2.6, .18, 1.3, 7, { reach: .22 });
    motes(b, 'sparkle', [-3, 3, 1, 5, -3, 2]);
    finish(b, PRE); ground(b, PRE, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); at(m.mesh, -.1 + Math.sin(t * 4.5) * .03, 0, lerp(-.6, .5, t / 1.4)); animFg(b, t);
      m.pose({ expr: 'determined', walk: 1, coil: true, armR: .6, armL: .2 + Math.sin(t * 9) * .3, armLen: 120, look: 0, lookY: -.4, lean: .08 }); };
    return b; } },
  // 6 CRANE UP REVEAL: over the rim, the horizon glows where the sun comes up; tiny Maui on the edge
  { t0: 7.6, t1: 8.7, name: 'where the sun rises', motionAmt: .15, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'summitRev', [[0, [.3, .7, 6.4], [0, 1.1, 0]], [1.1, [.15, 2.2, 5.2], [-.2, 2.1, -2]]], { fov: 52, margin: 2.4 });
    const m = MAUI(b.scene); at(m.mesh, -.55, 0, .4); b.heroes.push(m);
    motes(b, 'sparkle', [-4, 4, 1, 6, -4, 1]);
    finish(b, DAWN); ground(b, DAWN, 0); shafts(b, c, 0xffd090, 3, 8, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); m.pose({ expr: t > .5 ? 'happy' : 'determined', coil: true, armR: .5, armL: 2.4, armLen: 120, look: 1, lookY: -.5, lean: .05, bob: .4 }); };
    return b; } },
  // 7 DOLLY IN: Grandma at her fire pit waves hello with a banana; Maui does a double-take
  { t0: 8.7, t1: 10.0, name: 'his grandma lived up there', motionAmt: .2, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'summit', [[0, [.3, 1.95, 6.6], [.1, 1.7, 0]], [1.3, [.2, 1.85, 5.3], [.1, 1.65, 0]]], { margin: 2.1 });
    const tu = TUTU(b.scene); at(tu.mesh, .55, 0, .2); b.heroes.push(tu);
    const m = MAUI(b.scene); at(m.mesh, -.85, 0, .4); b.heroes.push(m);
    motes(b, 'embers', [-1, 2, 0, 3, -2, 1]);
    finish(b, FIRE); ground(b, FIRE, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const w = Math.sin(t * 11) * .3;
      tu.pose({ expr: 'happy', banana: true, armR: 2.5 + w, armL: .3, armLen: 120, look: -1, lean: Math.sin(t * 5) * .03, talking: false });
      m.pose({ expr: t > .55 ? 'shock' : 'happy', coil: true, armR: .5, armL: .3, look: 1, lean: t > .55 ? -.06 : 0, bob: .3 }); };
    return b; } },
  // 8 TOP-DOWN INSERT: bananas sizzling on the hot stones; one flips itself over
  { t0: 10.0, t1: 11.3, name: 'insert: cooking bananas', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'bananas', [[0, [-.2, 2.3, 6.6], [0, 2.1, 0]], [1.3, [.15, 2.1, 5.7], [0, 2.05, 0]]], { margin: 2.0 });
    const fb = flipBanana(b); const sz = burst(b, 'SIZZLE!', '#ffd23f', .55, 3.25, 1.6, .42, .1, 560);
    motes(b, 'embers', [-2, 2, 1, 4, 0, 3]);
    finish(b, FIRE);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const p = onPlate(b, .55, .32, 2.2); const u = ss(.15, .95, t); at(fb.mesh, p.x, p.y + Math.sin(u * Math.PI) * .5, p.z); fb.mesh.visible = t > .15 && t < 1.05; fb.redraw(t); showAt(sz, t, .1, 1.2); };
    return b; } },
  // 9 REACTION: Grandma proudly presents the plate and points at the horizon: FOR THE SUN. Maui gapes.
  { t0: 11.3, t1: 12.55, name: 'for the sun every morning', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'summitSide', [[0, [-.4, 1.85, 5.2], [-.1, 1.7, 0]], [1.25, [.5, 1.9, 5.6], [0, 1.75, 0]]], { margin: 2.2 });
    const tu = TUTU(b.scene); at(tu.mesh, -.6, 0, .2); b.heroes.push(tu);
    const m = MAUI(b.scene); at(m.mesh, .75, 0, .5); b.heroes.push(m);
    motes(b, 'sparkle', [-3, 3, 1, 5, -3, 2]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t);
      tu.pose({ expr: 'happy', plate: true, talking: false, armR: 1.7, armL: 2.6, armLen: 140, look: 1, bob: .6 });
      m.pose({ expr: 'shock', coil: true, armR: .5, armL: .3, look: -1, lookY: .4, headDx: Math.sin(t * 30) * (t < .3 ? 8 : 0), bob: 0, lean: -.05 }); };
    return b; } },
  // 10 SPEED RAMP TILT: behind a rock on the rim... spidery legs hook over, then the sun hauls itself up, grinning
  { t0: 12.55, t1: 14.2, name: 'sun crawled out', motionAmt: .1, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'summitRev', [[0, [0, 1.5, 6.4], [0, 1.3, -3]], [.6, [0, 1.5, 6.3], [0, 1.35, -3]], [1.65, [0, 1.6, 6.0], [0, 2.2, -2]]], { fov: 52, margin: 2.4 });
    const s = sun(b, 3.6, () => ({ expr: 'grin', crawl: 1, speed: 8, look: 0, lookY: .3 }), 0, 0, -9);
    motes(b, 'sparkle', [-4, 4, 0, 5, -4, 1]);
    finish(b, DAWN); shafts(b, c, 0xffd090, 3, 8, .22);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); s.mesh.position.z = lerp(-9, -2.2, ss(0, 1.65, t)); s.mesh.position.x = Math.sin(t * 3) * .2; s.redraw(t); };
    return b; } },
  // 11 TILT UP from the sixteen feet to the face; Maui and Grandma tiny beside it, gaping
  { t0: 14.2, t1: 15.35, name: 'sixteen legs', motionAmt: .15, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'summitSide', [[0, [.2, .9, 7.0], [.2, .6, -1.5]], [1.15, [.3, 1.5, 7.4], [.3, 3.0, -1.5]]], { fov: 54, margin: 2.2 });
    const s = sun(b, 5.6, () => ({ expr: 'grin', crawl: .5, speed: 6, look: -1, lookY: 1 }), .55, 0, -1.6);
    const m = MAUI(b.scene); at(m.mesh, -1.25, 0, .9); b.heroes.push(m);
    const tu = TUTU(b.scene); at(tu.mesh, -.35, 0, 1.1); b.heroes.push(tu);
    const sx = burst(b, 'x16!', '#ff5a5a', .9, 1.1, -.4, .7, .12, 360);
    motes(b, 'sparkle', [-4, 4, 0, 6, -3, 2]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); s.redraw(t); showAt(sx, t, .25);
      m.pose({ expr: 'shock', coil: true, armR: .5, armL: .3, look: 1, lookY: -1, lean: -.06, bob: 0 }); tu.pose({ expr: 'shock', armR: 2.4, armL: 2.4, armLen: 110, look: 1, lookY: -1, bob: 0 }); };
    return b; } },
  // 12 HIGH ANGLE: Maui flings loop after loop; each snag counts up: 1! 2! 3!...
  { t0: 15.35, t1: 17.15, name: 'roped one by one', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'summitHigh', [[0, [-.4, 6.4, 6.4], [0, .8, -.6]], [1.8, [.5, 5.6, 6.0], [0, .9, -.6]]], { fov: 52, margin: 2.3 });
    let gt = 0; const n = () => Math.min(16, Math.floor(clamp((gt - .1) / 1.55) * 16));
    const s = sun(b, 4.0, () => ({ expr: gt > .9 ? 'shock' : 'grin', crawl: .4, roped: n(), look: -1 }), .85, 0, -1.6);
    const m = MAUI(b.scene); at(m.mesh, -1.2, 0, .9); b.heroes.push(m);
    const rp = Array.from({ length: 16 }, () => rope(b, .022));
    const cnt = Array.from({ length: 5 }, (_, i) => burst(b, `${[1, 2, 3, 8, 16][i]}!`, '#ffd23f', 0, 0, 0, .55, .1, 300));
    motes(b, 'sparkle', [-4, 4, 0, 4, -3, 2]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); s.redraw(t);
      m.pose({ expr: 'determined', lasso: true, armR: 2.9, armL: .9, armLen: 140, look: 1, lean: -.05, bob: .3 }); const hL = handW(m, -1); const k = n();
      rp.forEach((r, i) => r.set(hL, s.legW(i), .1, i < k)); const ats = [1, 2, 3, 8, 16]; cnt.forEach((cb, i) => { const ti = .1 + (ats[i] / 16) * 1.55; const lp = s.legW(ats[i] - 1); at(cb.mesh, lp.x, lp.y + .6, lp.z + .3); showAt(cb, t, ti, ti + (i === 4 ? 99 : .4)); }); };
    return b; } },
  // 13 DUTCH LOW ANGLE: the sun bucks and thrashes; Maui is dragged on his heels, ropes taut
  { t0: 17.15, t1: 18.35, name: 'the sun thrashed', motionAmt: .25, dutch: .14, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'summitLow', [[0, [.3, .9, 6.8], [.2, 2.4, -1]], [1.2, [-.2, 1.0, 6.2], [.2, 2.6, -1]]], { fov: 54, margin: 2.3 });
    const s = sun(b, 3.8, () => ({ expr: 'angry', kick: 1.4, roped: 16 }), .7, .5, -1.8);
    const m = MAUI(b.scene); b.heroes.push(m);
    const rp = Array.from({ length: 6 }, () => rope(b, .024));
    const yk = burst(b, 'YANK!', '#ff5a5a', -.3, 3.1, 1.0, .5, -.12, 440);
    motes(b, 'dust', [-3, 3, 0, 3, -2, 2]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); s.mesh.rotation.z = Math.sin(t * 11) * .14; s.mesh.position.x = .7 + Math.sin(t * 7) * .2; s.redraw(t); showAt(yk, t, .2, 1.0);
      at(m.mesh, lerp(-.95, -.6, ss(0, 1.2, t)), 0, 1.0); m.pose({ expr: 'shock', armL: 1.9, armR: 2.0, armLen: 150, rope: true, ropeL: true, look: 1, lookY: -1, lean: -.3 + Math.sin(t * 11) * .05, bob: 0, sweat: true });
      const hR = handW(m, 1), hL = handW(m, -1); rp.forEach((r, i) => r.set(i % 2 ? hR : hL, s.legW(i * 3), .04)); };
    return b; } },
  // 14 DOLLY INTO THE FACE: smoke pours off the ropes in his fists; he grits his teeth
  { t0: 18.35, t1: 19.55, name: 'the ropes smoked', motionAmt: .15, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'summit', [[0, [.4, 2.0, 6.2], [.1, 1.85, 0]], [1.2, [.25, 2.05, 4.6], [.05, 1.95, 0]]], { fov: 48, margin: 2.0 });
    const m = MAUI(b.scene); at(m.mesh, 0, 0, .3); b.heroes.push(m);
    const rp = [rope(b, .03), rope(b, .03)];
    const ss_ = burst(b, 'SSSSS', '#e8e2d0', .9, 2.9, .5, .4, .1, 520);
    motes(b, 'embers', [-3, 3, 0, 4, -2, 2]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(ss_, t, .3);
      m.pose({ expr: 'squeeze', armL: 1.5, armR: 1.6, armLen: 130, rope: true, ropeL: true, smoke: true, smokeL: true, lean: .12 + Math.sin(t * 13) * .03, bob: 0, sweat: true, headDx: Math.sin(t * 13) * 4 });
      const hR = handW(m, 1), hL = handW(m, -1); rp[0].set(hR, new THREE.Vector3(4, 3.2, -3), .02); rp[1].set(hL, new THREE.Vector3(4, 2.8, -3.2), .02); };
    return b; } },
  // 15 SIDE TRUCK: Grandma flings the magic stone axe; it spins through the air into Maui's hand
  { t0: 19.55, t1: 21.2, name: 'grandma tossed the axe', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'summitSide', [[0, [1.1, 1.95, 6.0], [.6, 1.8, 0]], [1.65, [-.8, 1.95, 6.0], [-.5, 1.8, 0]]], { margin: 2.5 });
    const tu = TUTU(b.scene); at(tu.mesh, 1.25, 0, .2); b.heroes.push(tu);
    const m = MAUI(b.scene); at(m.mesh, -1.15, 0, .3); b.heroes.push(m);
    const ax = axeBill(b, 1.5); const ca = burst(b, 'CATCH!', '#7fe0ff', -1.1, 3.1, .6, .5, -.1, 520); motes(b, 'sparkle', [-2, 2, 1.5, 3.5, 0, 1]);
    motes(b, 'sparkle', [-4, 4, 0, 5, -3, 2]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const u = clamp((t - .35) / .9), caught = t > 1.25; showAt(ca, t, 1.25);
      tu.pose({ expr: 'happy', axe: t < .35, armR: t < .35 ? lerp(1.2, 3.0, ss(0, .35, t)) : 2.6, armL: .3, armLen: 130, look: -1, bob: .5 });
      ax.mesh.visible = t > .35 && !caught; at(ax.mesh, lerp(1.5, -.8, u), 2.0 + Math.sin(u * Math.PI) * .6, .7); ax.mesh.rotation.z = -u * 12; ax.redraw(t);
      m.pose({ expr: caught ? 'determined' : 'shock', axe: caught, axeAng: .15, armR: caught ? 2.7 : 2.2, armL: .4, armLen: 140, look: 1, lookY: -.4, bob: .3 }); };
    return b; } },
  // 16 POV over the raised axe: the sun bawls, tears spraying: "Spare me!"
  { t0: 21.2, t1: 22.85, name: 'spare me', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'summitRev', [[0, [.3, 2.6, 6.0], [0, 2.7, -1]], [1.65, [.1, 2.7, 5.0], [0, 2.75, -1]]], { margin: 2.1 });
    let gt = 0; const s = sun(b, 4.6, () => ({ expr: 'cry', roped: 16, talk: gt < .9, gt: 21.2 + gt, look: 0, lookY: -.4 }), 0, 0, -1);
    const ax = axeBill(b, 1.6); at(ax.mesh, -.45, 1.95, 2.4);
    const rp = Array.from({ length: 4 }, () => rope(b, .024));
    motes(b, 'sparkle', [-4, 4, 0, 6, -3, 2]);
    finish(b, DAWN); shafts(b, c, 0xffd090, 2, 8, .18);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); s.redraw(t); s.mesh.rotation.z = Math.sin(t * 16) * .025; ax.redraw(t); ax.mesh.rotation.z = .25 + Math.sin(t * 3) * .03;
      rp.forEach((r, i) => r.set(s.legW([0, 4, 11, 15][i]), new THREE.Vector3(-2.6, -.2, 3.4), .2)); };
    return b; } },
  // 17 LOW ANGLE HERO: Maui, axe on his shoulder: "Then slow down." Grandma cracks up behind him
  { t0: 22.85, t1: 24.0, name: 'then slow down', motionAmt: .2, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'summitLow', [[0, [-.2, .8, 6.4], [0, 2.3, 0]], [1.15, [-.1, .9, 5.3], [0, 2.4, 0]]], { fov: 52, margin: 2.1 });
    const m = MAUI(b.scene); at(m.mesh, -.2, 0, .5); b.heroes.push(m);
    const tu = TUTU(b.scene); at(tu.mesh, 1.15, 0, -.4); b.heroes.push(tu);
    motes(b, 'sparkle', [-3, 3, 1, 6, -3, 2]);
    finish(b, DAWN); ground(b, DAWN, 0); shafts(b, c, 0xffd8a0, 2, 8, .16);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t);
      m.pose({ expr: 'smug', talking: true, axe: true, axeAng: .35, armR: 2.0, armL: .3, armLen: 130, look: 1, lookY: -.6, bob: .3 });
      tu.pose({ expr: 'happy', laugh: true, armL: 2.4, armR: .5, armLen: 110, look: -1, lean: Math.sin(t * 14) * .06, bob: 1.4 }); };
    return b; } },
  // 18 PULL-OUT: Deal: Maui shakes one sniffly sun foot; the ropes drop
  { t0: 24.0, t1: 25.5, name: 'deal handshake', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'summit', [[0, [.1, 2.3, 5.6], [.1, 2.0, -.5]], [1.5, [.3, 2.9, 8.2], [.1, 2.4, -.5]]], { margin: 2.5 });
    const m = MAUI(b.scene); at(m.mesh, -.95, 0, .5); b.heroes.push(m);
    let hand = null; const s = sun(b, 4.4, () => ({ expr: 'happy', shakeTo: hand, sweat: true, look: -1, lookY: .4 }), .7, 0, -1.2);
    const dl = burst(b, 'DEAL!', '#ffd23f', -.2, 3.6, .6, .55, -.1, 440);
    motes(b, 'embers', [-1, 2, 0, 3, -2, 1]); motes(b, 'sparkle', [-3, 3, 1, 5, -3, 1]);
    finish(b, DAWN); ground(b, DAWN, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(dl, t, .1, 1.2);
      m.pose({ expr: 'happy', axe: false, armR: 1.55 + Math.sin(t * 22) * .08, armL: .3, armLen: 150, look: 1, lookY: -.3, bob: .3 }); hand = s.toCanvas(handW(m, 1)); s.redraw(t); };
    return b; } },
  // 19 FINALE ARC: summer in the village: dry cloth flapping, Hina beaming; high above, the sun strolls by... slowly
  { t0: 25.5, t1: E, name: 'finale: summer', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'summer', [[0, [.6, 1.9, 5.6], [0, 1.9, 0]], [.5, [.5, 1.95, 5.7], [0, 2.0, 0]], [2.4, [-.4, 2.55, 7.7], [0, 2.85, -.5]]], { margin: 2.6 });
    const hi = HINA(b.scene); at(hi.mesh, -1.0, 0, .1); b.heroes.push(hi);
    const m = MAUI(b.scene); at(m.mesh, .92, 0, .35); b.heroes.push(m);
    const s = sun(b, 2.3, () => ({ expr: 'sleepy', crawl: .8, speed: 2.4, dangle: 1 }), 0, 4.2, -1.2, 0); const zz = burst(b, 'zzz...', '#ffffff', 0, 6.3, -1.0, .38, -.1, 400);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 3]); motes(b, 'sparkle', [-4, 4, 2, 6, -3, 1]);
    finish(b, GOLD); ground(b, GOLD, 0); shafts(b, c, 0xffd090, 3, 7, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); s.mesh.position.x = lerp(1.0, .35, t / 2.4); s.redraw(t); at(zz.mesh, s.mesh.position.x + .9, 6.3, -1.0); showAt(zz, t, .9);
      hi.pose({ expr: 'happy', armL: .4, armR: 2.05, armLen: 120, prop2: (g, hs, tt) => sheet(g, hs, tt, false), look: 1, bob: .8 });
      m.pose({ expr: 'smug', axe: true, axeAng: .35, armR: 1.7, armL: .3, armLen: 120, look: -1, lookY: -.4, bob: .5 }); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[1.46, .92], [2.56, .9], [10.37, .9], [11.51, .88], [14.44, .88], [18.77, .92], [20.83, .92], [23.12, .9], [27.01, .93]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false;
buildFilm(shots, E);
const DAWNL = [0.5, 0.42, '255,170,90', 0.2, 0], DAYLK = [0.75, 0.08, '255,246,220', 0.18, 0], FIREL = [0.6, 0.62, '255,170,80', 0.2, 1];
const LOOKS = shots.map((s, i) => [1, 2, 3].includes(i) ? DAYLK : i === 4 ? [0.6, 0.1, '255,190,140', 0.14, 0] : [6, 7].includes(i) ? FIREL : i === 18 ? [0.8, 0.1, '255,214,150', 0.24, 0] : DAWNL);
FILM.post = looksPost(shots, LOOKS, (g, t) => { if (t > 21.2 && t < 21.45) { const f = 1 - ss(21.2, 21.45, t); g.fillStyle = `rgba(255,255,255,${f * .3})`; g.fillRect(0, 0, W, H); } });
ready();
