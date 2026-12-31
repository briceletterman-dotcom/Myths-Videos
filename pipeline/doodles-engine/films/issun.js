// Issun-boshi, the One-Inch Boy (Japanese otogi-zoshi folk tale, Muromachi period; Otogi Bunko collection).
// A boy only one inch tall sets off for Kyoto in a rice bowl, rowing with a chopstick, a sewing needle for a sword in a straw sheath.
// A lord of Sanjo takes him into service as companion and guard of his daughter. On a temple visit an oni seizes the girl; the boy
// confronts it, the oni swallows him whole, and he stabs it from inside its stomach with his needle until it spits him out and flees,
// dropping its uchide no kozuchi (the magic "lucky mallet" that grants wishes). The princess shakes the mallet and he grows to full size.
// V11 look via kit11.js. Fast pace: ~29.3 s, 96 words, ~201 wpm, 20 shots.
import { THREE, at, shade, INK, SKIN, Bill, Hero, drawHero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, softShadow, applyPunch, looksPost, FGDRAW, MOTE } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['road', 'roadLow', 'roadHigh', 'roadSide', 'roadRev', 'river', 'hall', 'table', 'belly', 'ground'].map(k => [k, `/plates/issun/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/issun.words.json')).json();
VO.env = await (await fetch('/data/issun.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', INDIGO = '#2f4fa0', HAKAMA = '#6b5a8a', RED = '#c8283a', OS = '#e0453a', OSD = '#a82a22', TIGER = '#f2b43a';
const SUNSET = 0xffe6cc, HALLT = 0xffe2c4, BELLYT = 0xffd0c8, RIVERT = 0xfff4e4, TABLET = 0xffe4c8;
MOTE.petals = [0xffb6d4, .065, [.1, -.12, 0], .8, 90];

function inkFill(g, col, lw = 8) { g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); }
function star(g, x, y, r, col = '#fffbe0') { if (r < 2) return; g.fillStyle = col; g.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .3 : r, a = k / 8 * Math.PI * 2; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
// foreground: a red torii post and a hanging cherry branch
Object.assign(FGDRAW, {
  redpost: [380, 1600, (g, w, h) => { const gr = g.createLinearGradient(30, 0, w - 30, 0); gr.addColorStop(0, '#7a1410'); gr.addColorStop(.4, '#e0402c'); gr.addColorStop(.7, '#c42e22'); gr.addColorStop(1, '#6a100c'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.rect(40, -10, w - 80, h + 20); g.fill(); g.stroke(); g.fillStyle = '#2a1a14'; g.fillRect(34, h - 260, w - 68, 270); g.strokeRect(34, h - 260, w - 68, 270); }],
  blossom: [900, 700, (g, w, h) => { g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(-20, 80); g.quadraticCurveTo(400, 140, w + 20, 40); g.stroke(); g.strokeStyle = '#5a3420'; g.lineWidth = 22; g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(300, 110); g.lineTo(380, 300); g.moveTo(600, 100); g.lineTo(700, 320); g.stroke();
    for (let i = 0; i < 46; i++) { const x = (i * 197) % w, y = 60 + ((i * 131) % 380); g.fillStyle = i % 3 ? '#ffb6d4' : '#ff8fbf'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 30 + (i % 4) * 6, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff2f6'; g.beginPath(); g.arc(x - 6, y - 6, 9, 0, 7); g.fill(); } }],
});

// ---------- props ----------
function needle(g, x, y, ang = -.5, L = 300, glint = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 20); g.lineTo(0, -L); g.stroke(); g.strokeStyle = '#e8eef6'; g.lineWidth = 8; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 6, 8, 18, 0, 0, 7); g.stroke(); // the eye of the needle
  g.strokeStyle = '#e8486a'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, 60, -10, 110); g.stroke(); // red thread
  if (glint > 0) { g.globalAlpha = glint; star(g, 0, -L + 10, 46); g.globalAlpha = 1; } g.restore(); }
function chopstick(g, x, y, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 20; g.beginPath(); g.moveTo(0, -200); g.lineTo(0, 260); g.stroke(); g.strokeStyle = '#c8803a'; g.lineWidth = 11; g.stroke(); g.restore(); }
function mallet(g, x, y, s = 1, ang = 0, glow = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.lineJoin = 'round';
  if (glow > 0) { const gr = g.createRadialGradient(0, -150, 0, 0, -150, 240); gr.addColorStop(0, `rgba(255,240,150,${.7 * glow})`); gr.addColorStop(1, 'rgba(255,220,100,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, -150, 240, 0, 7); g.fill(); }
  g.beginPath(); g.roundRect(-16, -110, 32, 200, 12); inkFill(g, '#8a4a22', 7); g.fillStyle = '#e8486a'; g.beginPath(); g.moveTo(0, 90); g.lineTo(-22, 160); g.lineTo(22, 160); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.roundRect(-120, -220, 240, 120, 40); inkFill(g, RED, 8); [-80, 80].forEach(bx => { g.beginPath(); g.roundRect(bx - 16, -224, 32, 128, 8); inkFill(g, GOLD, 6); });
  g.fillStyle = GOLD; g.beginPath(); g.arc(0, -160, 30, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(-8, -168, 9, 0, 7); g.fill(); g.restore(); }
function bowlArt(g, w, h) { g.lineJoin = 'round'; // the rice-bowl boat, front half (the boy stands behind it)
  g.beginPath(); g.moveTo(30, 90); g.quadraticCurveTo(w / 2, 70, w - 30, 90); g.quadraticCurveTo(w - 60, h - 30, w / 2, h - 20); g.quadraticCurveTo(60, h - 30, 30, 90); g.closePath(); inkFill(g, '#1e1a22', 10);
  g.strokeStyle = RED; g.lineWidth = 22; g.beginPath(); g.moveTo(40, 98); g.quadraticCurveTo(w / 2, 80, w - 40, 98); g.stroke(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke();
  [[220, 190], [w / 2, 230], [w - 220, 190]].forEach(([x, y]) => { g.fillStyle = GOLD; g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; g.ellipse(x + Math.cos(a) * 22, y + Math.sin(a) * 22, 17, 17, 0, 0, 7); } g.fill(); g.fillStyle = '#c8283a'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); });
  g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.ellipse(160, 170, 40, 70, -.5, 0, 7); g.fill(); }
function fishArt(g, w, h) { g.save(); g.translate(w / 2, h / 2); g.lineJoin = 'round'; g.beginPath(); g.ellipse(0, 0, 150, 70, 0, 0, 7); inkFill(g, '#ff8a3a', 8); g.beginPath(); g.moveTo(130, 0); g.lineTo(230, -70); g.lineTo(230, 70); g.closePath(); inkFill(g, '#ff8a3a', 8);
  g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 20, 120, 34, 0, 0, Math.PI); g.fill(); g.beginPath(); g.arc(-90, -14, 20, 0, 7); g.fillStyle = '#fff'; g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(-94, -12, 9, 0, 7); g.fill();
  g.beginPath(); g.ellipse(-140, 12, 14, 18, 0, 0, 7); g.fillStyle = '#6b1d24'; g.fill(); g.restore(); }
function heartArt(g, w, h, t) { for (let k = 0; k < 4; k++) { const u = (t * .9 + k / 4) % 1; g.globalAlpha = Math.min(1, (1 - u) * 2); const x = w / 2 + Math.sin(k * 2.3 + t * 3) * 120, y = h - 60 - u * (h - 120), s = 34 + k * 6; g.fillStyle = '#ff4f7a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y + s * .9); g.bezierCurveTo(x - s * 1.4, y - s * .1, x - s * .6, y - s * 1.1, x, y - s * .35); g.bezierCurveTo(x + s * .6, y - s * 1.1, x + s * 1.4, y - s * .1, x, y + s * .9); g.fill(); g.stroke(); } g.globalAlpha = 1; }
function sparkleArt(g, w, h, t) { for (let k = 0; k < 18; k++) { const a = k * 2.4 + t * 2, u = (t * 1.3 + k / 18) % 1, r = 60 + u * w * .45; g.globalAlpha = 1 - u; star(g, w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r * 1.2, 16 + (k % 3) * 10, k % 2 ? '#fff6b0' : '#ffd23f'); } g.globalAlpha = 1; }
function handArt(g, w, h, t, close) { g.save(); g.translate(w / 2, h * .42); g.lineJoin = 'round'; g.lineCap = 'round'; // the oni's hand reaching down (seen from above)
  g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(0, -400); g.lineTo(0, -80); g.stroke(); g.strokeStyle = OS; g.lineWidth = 128; g.stroke();
  g.beginPath(); g.ellipse(0, 0, 150, 130, 0, 0, 7); inkFill(g, OS, 10); const c = close;
  [-110, -40, 40, 110].forEach((fx, i) => { const L = 170 * (1 - c * .55); g.strokeStyle = INK; g.lineWidth = 66; g.beginPath(); g.moveTo(fx * .8, 60); g.lineTo(fx * (1 - c * .5), 60 + L); g.stroke(); g.strokeStyle = OS; g.lineWidth = 50; g.stroke(); g.fillStyle = '#f4efe2'; g.beginPath(); g.ellipse(fx * (1 - c * .5), 74 + L, 16, 12, 0, 0, 7); g.fill(); });
  g.strokeStyle = INK; g.lineWidth = 70; g.beginPath(); g.moveTo(-150, -10); g.lineTo(-230 + c * 120, 120); g.stroke(); g.strokeStyle = OS; g.lineWidth = 54; g.stroke(); g.restore(); }

// ---------- costumes ----------
function topknot(g, hx, hy) { g.fillStyle = '#1a1414'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(hx, hy - 160, 34, 26, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(hx + 6, hy - 196, 20, 30, .3, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(hx - 24, hy - 178, 48, 10); g.strokeRect(hx - 24, hy - 178, 48, 10); }
const cosSam = { body: INDIGO, sleeve: INDIGO, sleeveFrac: .6, leg: SKIN, arm: SKIN, shoe: '#c8a060', pant: HAKAMA, pantFrac: .95,
  back(g, cx) { g.save(); g.translate(cx - 110, 760); g.rotate(-.9); g.beginPath(); g.roundRect(-14, -140, 28, 240, 12); inkFill(g, '#d8b060', 6); g.strokeStyle = '#a8802a'; g.lineWidth = 4; for (let k = -120; k < 90; k += 26) { g.beginPath(); g.moveTo(-12, k); g.lineTo(12, k + 10); g.stroke(); } g.restore(); }, // straw sheath
  torso(g, cx, cy) { g.fillStyle = INDIGO; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#f4efe2'; g.beginPath(); g.moveTo(cx - 70, cy - 160); g.lineTo(cx, cy - 20); g.lineTo(cx + 70, cy - 160); g.lineTo(cx + 40, cy - 160); g.lineTo(cx, cy - 70); g.lineTo(cx - 40, cy - 160); g.closePath(); g.fill();
    g.fillStyle = '#fff'; [[-70, -60], [70, -60]].forEach(([x, y]) => { g.beginPath(); g.arc(cx + x, cy + y, 16, 0, 7); g.fill(); }); g.fillStyle = '#d8b060'; g.fillRect(cx - 140, cy + 40, 280, 30); },
  head(g, hx, hy, t, st) { topknot(g, hx, hy); if (st.sweat) { g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const y = hy - 60 + ((t * 2) % 1) * 60; g.beginPath(); g.moveTo(hx + 132, y - 22); g.quadraticCurveTo(hx + 148, y, hx + 132, y + 10); g.quadraticCurveTo(hx + 116, y, hx + 132, y - 22); g.fill(); g.stroke(); }
    if (st.dizzy) for (let k = 0; k < 4; k++) { const a = t * 7 + k * Math.PI / 2; star(g, hx + Math.cos(a) * 140, hy - 170 + Math.sin(a) * 30, 22, GOLD); } },
  prop(g, x, y, a, t, st) { if (st.item === 'needle') needle(g, x, y, st.ndAng ?? -.4, 300, st.glint || 0); if (st.item === 'chopstick') chopstick(g, x, y, st.oar ?? .4); if (st.item === 'hilt') { g.beginPath(); g.roundRect(x - 14, y - 40, 28, 60, 10); inkFill(g, '#d8b060', 5); } },
};
const cosPrin = { body: RED, sleeve: RED, sleeveFrac: .95, cuff: '#2f8f5a', leg: SKIN, arm: SKIN, shoe: '#2a1a20',
  back(g, cx) { g.fillStyle = '#1a1414'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 120, 300); g.quadraticCurveTo(cx - 170, 700, cx - 140, 960); g.lineTo(cx + 140, 960); g.quadraticCurveTo(cx + 170, 700, cx + 120, 300); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = RED; g.fillRect(cx - 140, cy - 160, 280, 330); [['#2f8f5a', 70], ['#7a3a9a', 50], ['#f4efe2', 30]].forEach(([c, d]) => { g.strokeStyle = c; g.lineWidth = 16; g.beginPath(); g.moveTo(cx - d - 20, cy - 160); g.lineTo(cx, cy - 20 + d * .4); g.lineTo(cx + d + 20, cy - 160); g.stroke(); }); },
  overTorso(g, cx, cy) { g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 50); g.lineTo(cx + 100, cy + 50); g.lineTo(cx + 165, cy + 275); g.quadraticCurveTo(cx, cy + 300, cx - 165, cy + 275); g.closePath(); g.fill(); g.stroke();
    ['#2f8f5a', '#7a3a9a', GOLD].forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - 158 + i * 6, cy + 250 - i * 16); g.quadraticCurveTo(cx, cy + 274 - i * 16, cx + 158 - i * 6, cy + 250 - i * 16); g.stroke(); }); },
  behindHead(g, hx, hy) { g.beginPath(); g.ellipse(hx, hy + 20, 150, 170, 0, 0, 7); inkFill(g, '#1a1414', 7); },
  head(g, hx, hy, t, st) { g.fillStyle = '#1a1414'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 130, hy - 40); g.bezierCurveTo(hx - 150, hy - 210, hx + 150, hy - 210, hx + 130, hy - 40); g.lineTo(hx + 124, hy - 70); g.lineTo(hx - 124, hy - 70); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = GOLD; g.beginPath(); g.arc(hx + 96, hy - 120, 16, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,120,140,.4)'; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 80, hy + 66, 24, 0, 7); g.fill(); }); },
  prop(g, x, y, a, t, st) { if (st.item === 'mallet') mallet(g, x, y + 10, .9, st.mAng ?? 0, st.glow || 0); },
};
const cosLord = { body: '#4a2a6a', sleeve: '#4a2a6a', sleeveFrac: .95, cuff: GOLD, leg: '#f4efe2', arm: SKIN, shoe: '#1a1414', pant: '#f4efe2', pantFrac: .9,
  torso(g, cx, cy) { g.fillStyle = '#4a2a6a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = GOLD; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(cx - 60 + (k % 2) * 120, cy - 70 + Math.floor(k / 2) * 120, 26, 0, 7); g.stroke(); } g.fillStyle = '#1a1414'; g.fillRect(cx - 140, cy + 50, 280, 22); },
  head(g, hx, hy) { g.fillStyle = '#1a1414'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 100, hy - 110); g.quadraticCurveTo(hx - 110, hy - 330, hx + 10, hy - 360); g.quadraticCurveTo(hx + 120, hy - 320, hx + 100, hy - 110); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 50, hy + 74); g.quadraticCurveTo(hx - 20, hy + 60, hx + 6, hy + 72); g.quadraticCurveTo(hx + 32, hy + 60, hx + 62, hy + 74); g.stroke(); },
  prop(g, x, y) { g.save(); g.translate(x, y); g.fillStyle = '#f4efe2'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 20); g.arc(0, 20, 110, -2.4, -.7); g.closePath(); g.fill(); g.stroke(); g.restore(); },
};
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); x.hH = h; const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const SAM = (s, h = 3.1) => mk(s, cosSam, '#1a1414', h);
const PRIN = (s, h = 3.15) => mk(s, cosPrin, '#1a1414', h);
const LORD = (s, h = 3.4) => mk(s, cosLord, '#1a1414', h);

// ---------- the oni (giant red demon), built on finn.js's scotArt ----------
const MINI = { sam: [cosSam, '#1a1414'], prin: [cosPrin, '#1a1414'] };
function mini(g, kind, x, y, k, t, st = {}, hang = false) { const [cos, hair] = MINI[kind]; g.save(); g.translate(x, y); if (hang) g.rotate(Math.sin(t * 7) * .18); g.scale(k, k); g.translate(-320, hang ? -175 : -700); drawHero(g, { hair, ...st }, cos, t); g.restore(); }
function oniArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.scale(.9, .9); g.lineJoin = 'round'; g.lineCap = 'round';
  const run = o.run || 0, ph = t * 12, br = Math.sin(t * 2) * 5 + (o.laugh ? Math.sin(t * 22) * 9 : 0) + (run ? -Math.abs(Math.sin(ph)) * 18 : 0);
  g.translate(0, 0); g.rotate(o.lean || 0);
  // legs
  [-1, 1].forEach((s, i) => { const sw = run || o.walk ? Math.sin(ph + i * Math.PI) * 50 : 0, lift = run || o.walk ? Math.max(0, Math.sin(ph + i * Math.PI)) * 40 : 0;
    g.fillStyle = OS; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.roundRect(s * 80 - 55 + sw, -330 - lift, 110, 300, 40); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(s * 92 + sw, -30 - lift, 92, 36, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f4efe2'; for (let k = -1; k <= 1; k++) { g.beginPath(); g.ellipse(s * 92 + sw + s * 60 + k * 26, -18 - lift, 12, 9, 0, 0, 7); g.fill(); g.stroke(); } });
  // belly
  g.fillStyle = OS; g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.ellipse(0, -560 + br, 245, 260, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,200,170,.35)'; g.beginPath(); g.ellipse(-20, -500 + br, 150, 160, 0, 0, 7); g.fill();
  g.fillStyle = OSD; g.beginPath(); g.ellipse(120, -560 + br, 70, 200, 0, 0, 7); g.globalAlpha = .35; g.fill(); g.globalAlpha = 1;
  g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(0, -470 + br, 14, .3, Math.PI - .3); g.stroke();
  if (o.poke != null && o.poke > 0) { const u = o.poke; g.fillStyle = OS; g.beginPath(); g.ellipse(-60, -560 + br, 30 + u * 40, 30 + u * 40, 0, 0, 7); g.fill(); g.stroke(); g.save(); g.translate(-60, -560 + br - u * 30); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -60 * u); g.stroke(); g.strokeStyle = '#e8eef6'; g.lineWidth = 5; g.stroke(); g.restore(); }
  // tiger-skin loincloth
  g.save(); g.beginPath(); g.moveTo(-240, -420); g.lineTo(240, -420); g.lineTo(220, -250); g.lineTo(120, -280); g.lineTo(60, -230); g.lineTo(-20, -280); g.lineTo(-110, -235); g.lineTo(-220, -260); g.closePath(); g.clip();
  g.fillStyle = TIGER; g.fillRect(-260, -440, 520, 230); g.fillStyle = INK; for (let k = -220; k < 240; k += 70) { g.beginPath(); g.moveTo(k, -440); g.quadraticCurveTo(k + 30, -350, k - 10, -260); g.lineTo(k + 18, -260); g.quadraticCurveTo(k + 50, -350, k + 24, -440); g.closePath(); g.fill(); } g.restore();
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(-240, -420); g.lineTo(240, -420); g.lineTo(220, -250); g.lineTo(120, -280); g.lineTo(60, -230); g.lineTo(-20, -280); g.lineTo(-110, -235); g.lineTo(-220, -260); g.closePath(); g.stroke();
  // arms (straight angle a, or a target point)
  const hands = [];
  [[-1, o.armL ?? .45, o.handL], [1, o.armR ?? .45, o.handR]].forEach(([s, a, tg]) => { const sx = s * 205, sy = -700 + br; let ex, ey; if (tg) { ex = tg[0]; ey = tg[1]; } else { ex = sx + s * Math.sin(a) * 280; ey = sy + Math.cos(a) * 280; }
    const mx = (sx + ex) / 2 + s * 60, my = (sy + ey) / 2 + 30;
    g.strokeStyle = INK; g.lineWidth = 100; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); g.strokeStyle = OS; g.lineWidth = 82; g.stroke();
    g.strokeStyle = GOLD; g.lineWidth = 26; g.beginPath(); const bx = sx + (ex - sx) * .78, by = sy + (ey - sy) * .78; g.moveTo(bx - 34, by - 10); g.lineTo(bx + 34, by + 10); g.stroke();
    hands.push([ex, ey, s]); });
  // head
  const hx = o.headDx || 0, hy = -930 + br;
  // wild curly hair behind
  g.fillStyle = '#1e1a22'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); for (let k = 0; k <= 16; k++) { const a = Math.PI * (.85 + k / 16 * 1.3); const r = 205 + (k % 2 ? 38 : 0); g.lineTo(hx + Math.cos(a) * r, hy - 10 + Math.sin(a) * r * .95); } g.closePath(); g.fill(); g.stroke();
  // horns
  [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 60, hy - 150); g.quadraticCurveTo(hx + s * 110, hy - 300, hx + s * 70, hy - 340); g.quadraticCurveTo(hx + s * 150, hy - 260, hx + s * 120, hy - 130); g.closePath(); inkFill(g, '#f4e6c0', 9); g.strokeStyle = '#c8b080'; g.lineWidth = 6; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(hx + s * (66 + k * 8), hy - 150 - k * 40); g.lineTo(hx + s * (118 - k * 6), hy - 140 - k * 36); g.stroke(); } });
  g.fillStyle = OS; g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.ellipse(hx, hy, 160, 178, 0, 0, 7); g.fill(); g.stroke();
  [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 150, hy - 20); g.lineTo(hx + s * 215, hy - 60); g.lineTo(hx + s * 160, hy + 50); g.closePath(); g.fillStyle = OS; g.fill(); g.stroke(); });
  g.fillStyle = 'rgba(120,20,10,.18)'; g.beginPath(); g.ellipse(hx + 80, hy + 20, 70, 150, 0, 0, 7); g.fill();
  // curly fringe
  g.fillStyle = '#1e1a22'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 162, hy - 50); for (let k = 0; k <= 9; k++) { const x = hx - 162 + k * 36; g.quadraticCurveTo(x + 18, hy - 170 - (k % 2) * 30, x + 36, hy - 110); } g.lineTo(hx + 162, hy - 50); g.quadraticCurveTo(hx, hy - 120, hx - 162, hy - 50); g.fill(); g.stroke();
  // eyes
  const ex = o.expr || 'angry';
  [-1, 1].forEach(s => { const x = hx + s * 62, y = hy - 20;
    if (ex === 'pain' || ex === 'laugh' || ex === 'cough') { g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); if (ex === 'laugh') { g.moveTo(x - 32, y + 8); g.quadraticCurveTo(x, y - 30, x + 32, y + 8); } else { g.moveTo(x - s * 32, y - 22); g.lineTo(x + s * 16, y); g.lineTo(x - s * 32, y + 22); } g.stroke();
      if (ex !== 'laugh' || o.tears) { g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const u = (t * 3 + (s > 0 ? .5 : 0)) % 1; g.beginPath(); g.ellipse(x + s * 40, y + 30 + u * 90, 12, 18, 0, 0, 7); g.fill(); g.stroke(); } return; }
    const r = ex === 'shock' || ex === 'scared' ? 42 : 32; g.fillStyle = '#fff6c0'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(x, y, r, r * 1.1, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(x + (o.look || 0) * 12, y + 4 + (o.lookY || 0) * 12, ex === 'shock' || ex === 'scared' ? 9 : 14, 0, 7); g.fill();
    g.lineWidth = 16; g.beginPath(); if (ex === 'shock' || ex === 'scared') { g.moveTo(x - 34, y - r - 24 + s * (ex === 'scared' ? 10 : 0)); g.quadraticCurveTo(x, y - r - 46, x + 34, y - r - 24 - s * (ex === 'scared' ? 10 : 0)); } else if (ex === 'smug' || ex === 'gape') { g.moveTo(x - 34, y - r - 16); g.lineTo(x + 34, y - r - 22); } else { g.moveTo(x - s * 42, y - r - 2); g.lineTo(x + s * 34, y - r - 30); } g.stroke(); });
  g.fillStyle = OSD; g.beginPath(); g.ellipse(hx, hy + 40, 40, 28, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.fillStyle = INK; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 16, hy + 48, 7, 0, 7); g.fill(); });
  // mouth
  const mx = hx, my = hy + 112;
  const tusk = (x, y, s, L = 40) => { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 12, y); g.quadraticCurveTo(x + s * 4, y - L * 1.2, x + s * 10, y - L); g.lineTo(x + 12, y); g.closePath(); g.fill(); g.stroke(); };
  if (o.bulge) { const b = o.bulge; g.fillStyle = OS; g.strokeStyle = INK; g.lineWidth = 9; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(mx + s * 95, my - 10, 60 * b, 52 * b, 0, 0, 7); g.fill(); g.stroke(); }); g.lineWidth = 9; g.beginPath(); g.moveTo(mx - 50, my); g.quadraticCurveTo(mx, my + 14, mx + 50, my); g.stroke(); tusk(mx - 44, my + 4, -1); tusk(mx + 44, my + 4, 1); }
  else if (ex === 'scared') { g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(mx - 56, my + 8); for (let i = 1; i <= 8; i++) g.lineTo(mx - 56 + i * 14, my + 8 + (i % 2 ? -10 : 0)); g.stroke(); tusk(mx - 44, my + 10, -1, 30); tusk(mx + 44, my + 10, 1, 30); }
  else { const op = o.open ?? (ex === 'laugh' ? .75 + Math.sin(t * 22) * .15 : ex === 'pain' ? .55 : ex === 'cough' ? .9 : ex === 'shock' ? .5 : .18); const mw = 100 + op * 20, mh = 16 + op * 120;
    g.fillStyle = '#4a1016'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(mx, my + mh * .35, mw, mh, 0, 0, 7); g.fill();
    g.save(); g.clip(); if (op > .3) { g.fillStyle = '#2a060a'; g.beginPath(); g.ellipse(mx, my + mh * .55, mw * .5, mh * .55, 0, 0, 7); g.fill(); g.fillStyle = '#e46a6a'; g.beginPath(); g.ellipse(mx, my + mh * 1.1, mw * .7, mh * .45, 0, 0, 7); g.fill(); g.fillStyle = '#c84a56'; g.beginPath(); g.ellipse(mx, my - mh * .45, 16, 26, 0, 0, 7); g.fill(); }
    g.fillStyle = '#fff'; for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(mx + k * 22 - 10, my + mh * .35 - mh); g.lineTo(mx + k * 22 + 10, my + mh * .35 - mh); g.lineTo(mx + k * 22, my + mh * .35 - mh + 26); g.closePath(); g.fill(); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(mx, my + mh * .35, mw, mh, 0, 0, 7); g.stroke();
    tusk(mx - mw * .62, my + mh * .35 + mh * .8, -1); tusk(mx + mw * .62, my + mh * .35 + mh * .8, 1); }
  // the club in the left hand
  if (o.club) { const [x, y] = hands[0]; g.save(); g.translate(x, y); g.rotate(-.35); g.beginPath(); g.roundRect(-30, -40, 60, 120, 16); inkFill(g, '#3a3a44', 8); g.beginPath(); g.roundRect(-50, -420, 100, 390, 40); inkFill(g, '#4a4a56', 9); g.fillStyle = '#c9d1d8'; for (let k = 0; k < 12; k++) { g.beginPath(); g.arc(-50 + (k % 2) * 100, -390 + k * 30, 12, 0, 7); g.fill(); g.stroke(); } g.restore(); }
  const fist = (x, y) => { g.fillStyle = OS; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(x, y, 58, 0, 7); g.fill(); g.stroke(); g.lineWidth = 6; [-24, 0, 24].forEach(d => { g.beginPath(); g.moveTo(x + d, y - 40); g.lineTo(x + d, y - 10); g.stroke(); }); };
  hands.forEach(([x, y], i) => { if (!(o.hold === 'prin' && i === 1)) fist(x, y); });
  if (o.hold === 'sam') { const [x, y] = hands[1]; mini(g, 'sam', x, y + 40, o.miniK || .3, t, o.mst || { expr: 'determined', armL: 2.4, armR: 2.2 + Math.sin(t * 14) * .4, armLen: 140, item: 'needle', bob: 0, look: 0, lookY: 1 }, true); g.fillStyle = OS; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(x, y + 30, 40, 26, 0, 0, 7); g.fill(); g.stroke(); }
  if (o.hold === 'prin') { const [x, y] = hands[1]; mini(g, 'prin', x, y + 110, .46, t, { expr: 'shock', armL: 2.6 + Math.sin(t * 16) * .2, armR: 2.6 - Math.sin(t * 16) * .2, armLen: 140, bob: 0 }); g.fillStyle = OS; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(x - 90, y + 20, 180, 120, 50); g.fill(); g.stroke(); g.lineWidth = 6; [-40, 0, 40].forEach(d => { g.beginPath(); g.moveTo(x + d, y + 30); g.lineTo(x + d, y + 70); g.stroke(); }); }
  if (o.falling != null) mini(g, 'sam', o.falling[0], o.falling[1], .3, t, { expr: 'shock', armL: 2.8, armR: 2.8, armLen: 140, item: 'needle', bob: 0 });
  if (o.sweat) { [0, 1].forEach(k => { const u = (t * 1.4 + k * .5) % 1; g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const yy = hy - 90 + u * 60 + k * 30, xx = hx + 175 + k * 26; g.beginPath(); g.moveTo(xx, yy - 26); g.quadraticCurveTo(xx + 18, yy, xx, yy + 10); g.quadraticCurveTo(xx - 18, yy, xx, yy - 26); g.fill(); g.stroke(); }); }
  if (o.dizzy) for (let k = 0; k < 4; k++) { const a = t * 6 + k * Math.PI / 2; star(g, hx + Math.cos(a) * 190, hy - 210 + Math.sin(a) * 40, 28, GOLD); }
  g.restore();
}
// head of the oni in canvas coords (900x1300 sheet, scale .9) -> world, for placing things at his mouth
function oni(b, worldH, opts, x, z) { const bb = new Bill(b.scene, 900, 1550, worldH * 1550 / 1300, (g, w, h, t) => oniArt(g, w, h, t, opts(t)), { fog: true }); at(bb.mesh, x, 0, z); bb.isGiant = true; bb.wH = worldH; b.bills.push(bb); return bb; }
// canvas point (relative to the oni's feet, pre-scale) -> world y offset
const oniY = (worldH, cy) => -cy * .9 * worldH / 1300;

// ---------- other bills ----------
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
function art(b, cw, ch, h, draw, x, y, z, o = {}) { const bb = new Bill(b.scene, cw, ch, h, draw, { center: true, order: o.order ?? 4 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }

// ---------- shots (20 shots in 29.3 s) ----------
const E = 29.3;
const OH = 7.6; // oni height
const shots = [
  // 1 HOOK, LOW ANGLE UP: a giant red oni dangles a tiny samurai by his topknot over its wide-open mouth; the samurai waves his needle at it. Push in.
  { t0: 0, t1: 1.35, name: 'hook: dangled over the mouth', motionAmt: .15, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'roadLow', [[0, [.3, 2.5, 7.8], [0, 5.8, -.4]], [1.35, [.1, 2.7, 6.7], [0, 6.05, -.4]]], { fov: 52, margin: 2.3 });
    const o = oni(b, OH, (t) => ({ expr: 'gape', open: .85 + Math.sin(t * 5) * .05, handR: [40, -1610], armL: .5, club: true, lookY: -1, mst: { expr: 'determined', armL: 2.5, armR: 2.0 + Math.sin(t * 14) * .5, armLen: 140, item: 'needle', bob: 0, look: 0, lookY: 1 } , hold: 'sam', miniK: .42 }), 0, -.4);
    motes(b, 'petals', [-4, 4, 0, 7, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0); shafts(b, c, 0xffd8a0, 2, 8, .12);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); o.redraw(t); animFg(b, t); };
    return b; } },
  // 2 SIDE CLOSE: he drops... the mouth snaps shut: GULP! Cheeks bulge.
  { t0: 1.35, t1: 2.75, name: 'gulp', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'road', [[0, [1.5, 5.4, 7.0], [0, 5.5, -.4]], [1.4, [1.0, 5.2, 5.6], [0, 5.1, -.4]]], { margin: 2.3 });
    const DROP = .5, SHUT = .82;
    const o = oni(b, OH, (t) => { const u = clamp((t - DROP) / (SHUT - DROP)); return { expr: t < SHUT ? 'gape' : 'smug', open: t < SHUT ? .9 : 0, bulge: t > SHUT ? 1 + .15 * Math.exp(-(t - SHUT) * 8) : 0, handR: t < DROP ? [40, -1610] : [200, -1300], armL: .5, club: true, lookY: t < SHUT ? -1 : 0, look: t > SHUT ? 1 : 0,
      hold: t < DROP ? 'sam' : null, miniK: .42, falling: t >= DROP && t < SHUT ? [10, -1330 + u * u * 500] : null }; }, 0, -.4);
    const gp = burst(b, 'GULP!', '#ffd23f', .9, 5.9, .4, .6, -.12, 460);
    motes(b, 'petals', [-4, 4, 2, 7, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); o.redraw(t); showAt(gp, t, SHUT); };
    return b; } },
  // 3 REACTION SNAP-IN: "Big mistake." The oni freezes, eyes pop, hand on belly: ?!
  { t0: 2.75, t1: 3.62, name: 'big mistake', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'roadSide', [[0, [-.2, 4.0, 9.4], [0, 4.0, -.3]], [.3, [-.2, 4.05, 9.2], [0, 4.05, -.3]], [.87, [-.05, 4.4, 7.2], [0, 4.5, -.3]]], { margin: 2.2 });
    const o = oni(b, OH, (t) => ({ expr: t > .25 ? 'shock' : 'smug', bulge: t < .25 ? 1 : 0, handL: [-60, -600], armR: .5, look: 0, lookY: t > .25 ? .8 : 0, sweat: t > .4, headDx: t > .25 && t < .5 ? Math.sin(t * 60) * 6 : 0 }), 0, -.3);
    const q = burst(b, '?!', '#ffffff', 1.1, 6.3, .3, 1.0, .12, 300);
    fgRel(b, c, 'redpost', -1, 3.0, .12, 6, 7, { y: 0 });
    motes(b, 'petals', [-4, 4, 1, 7, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); o.redraw(t); showAt(q, t, .3); };
    return b; } },
  // 4 FLASHBACK, CRANE DOWN onto a lacquer table: the hero, one inch tall, beside a teacup taller than him, proudly hands on hips
  { t0: 3.62, t1: 4.92, name: 'one inch tall', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'table', [[0, [0, 4.3, 7.0], [0, 1.4, 0]], [1.3, [.15, 2.5, 6.0], [0, 1.75, 0]]], { margin: 2.3 });
    const s = SAM(b.scene, 2.7); at(s.mesh, .1, 0, .5); b.heroes.push(s);
    const ib = burst(b, '1 INCH!', '#ffd23f', .2, 3.35, .6, .45, -.1, 520);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, TABLET); ground(b, TABLET, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(ib, t, .6);
      s.pose({ expr: 'happy', armL: t > .5 ? -.9 : .3, armR: t > .5 ? -.9 : 2.6 + Math.sin(t * 12) * .2, armLen: t > .5 ? 95 : 140, look: 0, bob: .6, lean: t > .5 ? -.04 : 0 }); };
    return b; } },
  // 5 RIVER, SIDE TRUCK at the waterline: he rows a rice bowl with a chopstick; a carp leaps clean over him: SPLASH
  { t0: 4.92, t1: 6.9, name: 'rice bowl boat', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'river', [[0, [-1.3, 1.25, 6.4], [-1.0, 1.05, 0]], [1.98, [.9, 1.3, 6.0], [.8, 1.1, 0]]], { margin: 2.6 });
    const s = SAM(b.scene, 2.0); b.heroes.push(s); s.st.shadow = false;
    const bowl = art(b, 760, 420, .85, bowlArt, 0, 0, 0, { order: 5 });
    const fish = art(b, 520, 260, .9, fishArt, 0, 0, 0, { order: 6 });
    const sp = burst(b, 'SPLASH!', '#bfe8ff', 0, 0, 0, .42, .1, 520);
    motes(b, 'sparkle', [-4, 4, 0, 3, -2, 2]);
    finish(b, RIVERT);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const x = lerp(-1.2, .9, t / 1.98), bob = Math.sin(t * 5) * .05;
      at(bowl.mesh, x, .3 + bob, .45); at(s.mesh, x - .05, -.12 + bob, .4); bowl.mesh.rotation.z = Math.sin(t * 4) * .05;
      const fu = clamp((t - .9) / .7); fish.mesh.visible = fu > 0 && fu < 1; at(fish.mesh, x + lerp(-1.2, 1.4, fu), .3 + Math.sin(fu * Math.PI) * 2.3, .2); fish.mesh.rotation.z = lerp(.7, -.9, fu);
      at(sp.mesh, x + .9, 2.3, .6); showAt(sp, t, 1.25, 1.9);
      s.pose({ expr: fu > .15 && fu < .9 ? 'shock' : 'determined', item: 'chopstick', oar: .5 + Math.sin(t * 7) * .35, armR: 1.9 + Math.sin(t * 7) * .3, armL: 1.6 + Math.sin(t * 7) * .3, armLen: 130, look: fu > .15 && fu < .9 ? 0 : 1, lookY: fu > .15 && fu < .9 ? -1 : 0, bob: 0, lean: .06 }); };
    return b; } },
  // 6 LOW ANGLE PUSH, DUTCH: "His sword?" he reaches for the hilt... and draws a sewing needle: SHING!
  { t0: 6.9, t1: 8.42, name: 'needle sword', motionAmt: .15, dutch: .07, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'table', [[0, [.4, .95, 6.0], [0, 2.1, 0]], [1.52, [.15, 1.15, 4.7], [0, 2.25, 0]]], { fov: 52, margin: 2.4 });
    const s = SAM(b.scene, 2.7); at(s.mesh, 0, 0, .4); b.heroes.push(s);
    const DRAW = .62, SH = 1.1; const sh = burst(b, 'SHING!', '#ffd23f', .75, 3.3, .6, .4, .12, 460);
    motes(b, 'sparkle', [-2, 2, 0, 4, -1, 2]);
    finish(b, TABLET); ground(b, TABLET, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(sh, t, SH);
      const dr = t > DRAW; s.pose({ expr: dr ? 'determined' : 'smug', item: dr ? 'needle' : 'hilt', ndAng: dr ? lerp(-1.6, -.25, ss(DRAW, DRAW + .25, t)) : 0, glint: t > SH ? 1 - ss(SH, SH + .4, t) : 0, armR: dr ? lerp(.4, 2.3, ss(DRAW, DRAW + .25, t)) : -.5, armLen: dr ? 150 : 110, armL: .4, look: .3, bob: 0, lean: dr ? -.05 : .03 }); };
    return b; } },
  // 7 PALACE HALL, LOW DOLLY: the lord laughs at the tiny guard... then points: hired! The princess giggles; he bows.
  { t0: 8.42, t1: 10.36, name: 'lord hired him', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [.3, 1.35, 6.6], [0, 1.85, 0]], [1.94, [-.05, 1.45, 5.5], [0, 1.95, 0]]], { margin: 2.3 });
    const lo = LORD(b.scene); at(lo.mesh, -.75, 0, -.2); b.heroes.push(lo);
    const pr = PRIN(b.scene); at(pr.mesh, .85, 0, -.1); b.heroes.push(pr);
    const s = SAM(b.scene, .75); at(s.mesh, .05, 0, 1.6); b.heroes.push(s);
    const ha = burst(b, 'HA HA!', '#ffd23f', -.8, 3.85, .2, .42, -.1, 460);
    fgRel(b, c, 'candles', 1, 2.6, .12, 1.2, 7, { reach: .02 });
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, HALLT); ground(b, HALLT, .06);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); showAt(ha, t, .05, .95); const hire = t > .95;
      lo.pose({ expr: hire ? 'smug' : 'happy', armR: hire ? 1.5 : .6, armL: hire ? .3 : 2.0 + Math.sin(t * 14) * .2, armLen: 140, lean: hire ? .04 : Math.sin(t * 14) * .05, look: 1, lookY: .4, bob: hire ? 0 : 1 });
      pr.pose({ expr: t > 1.2 ? 'happy' : 'smug', armL: t > 1.2 ? 2.5 + Math.sin(t * 12) * .2 : -1.5, armR: -1.5, armLen: 110, look: -1, lookY: .4, bob: .5 });
      const bow = t > 1.2 && t < 1.7; s.pose({ expr: hire ? 'happy' : 'determined', item: 'needle', ndAng: -.3, armR: 2.0, armL: .3, armLen: 130, lean: bow ? .35 : 0, look: 0, bob: 0 }); };
    return b; } },
  // 8 LOW ANGLE TILT UP from the feet: a giant red oni stomps onto the temple path... and snatches the princess: EEK!
  { t0: 10.36, t1: 12.45, name: 'demon grabbed her', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'road', [[0, [0, 1.9, 9.6], [0, .7, -.6]], [.55, [0, 1.9, 9.5], [0, 1.0, -.6]], [1.35, [.15, 2.0, 9.0], [0, 4.5, -.6]], [2.09, [.3, 2.05, 8.6], [0, 4.7, -.6]]], { fov: 52, margin: 2.6 });
    const GRAB = 1.55;
    const o = oni(b, OH, (t) => ({ expr: t < GRAB ? 'angry' : 'laugh', walk: t < 1.0 ? 1 : 0, club: true, armL: .5, handR: t < GRAB - .25 ? [330, -560] : t < GRAB ? [420, -320] : [300, -1050], hold: t >= GRAB ? 'prin' : null, look: t < GRAB ? 1 : 0, lookY: t < GRAB ? .8 : 0 }), lerp(-.3, 0, 0), -.6);
    const pr = PRIN(b.scene, 2.6); at(pr.mesh, 1.55, 0, .4); b.heroes.push(pr);
    const ek = burst(b, 'EEK!', '#ffffff', 1.4, 5.9, .2, .55, .12, 360);
    motes(b, 'petals', [-4, 4, 0, 7, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); at(o.mesh, lerp(-.5, 0, ss(0, 1.0, t)), 0, -.6); o.redraw(t); showAt(ek, t, GRAB);
      pr.mesh.visible = t < GRAB; pr.pose({ expr: t > GRAB - .5 ? 'shock' : 'worried', armL: 2.4, armR: 2.4, armLen: 130, look: -1, lookY: -.6, bob: 0 }); };
    return b; } },
  // 9 PULL-OUT REVEAL: tight on the tiny samurai's face as he draws his needle... pull back to show the oni towering over him
  { t0: 12.45, t1: 14.24, name: 'drew his needle', motionAmt: .12, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'road', [[0, [.05, .62, 3.4], [0, .52, 1.1]], [.75, [.05, .65, 3.6], [0, .55, 1.1]], [1.79, [.2, 2.0, 10.8], [0, 3.3, -.5]]], { margin: 2.8 });
    const s = SAM(b.scene, .72); at(s.mesh, 0, 0, 1.1); b.heroes.push(s);
    const o = oni(b, OH, (t) => ({ expr: 'smug', club: true, armL: .5, handR: [300, -1050], hold: 'prin', lookY: .8 }), .1, -1.4);
    motes(b, 'petals', [-4, 4, 0, 7, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    const DR = .95;
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); o.redraw(t); const dr = t > DR;
      s.pose({ expr: 'determined', item: dr ? 'needle' : 'hilt', ndAng: dr ? lerp(-1.6, -.3, ss(DR, DR + .2, t)) : 0, armR: dr ? 2.3 : -.5, armLen: dr ? 150 : 110, armL: .4, look: 0, lookY: -.8, bob: 0 }); };
    return b; } },
  // 10 OGRE'S POV, HIGH ANGLE DOWN: HA HA HA! A huge red hand swoops down, scoops him up and away: GULP!
  { t0: 14.24, t1: 16.27, name: 'laughed and gulped', motionAmt: .12, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'roadHigh', [[0, [0, 4.6, 4.0], [0, .2, .4]], [1.25, [0, 4.1, 3.5], [0, .3, .4]], [2.03, [0, 4.9, 3.9], [0, 1.4, .4]]], { fov: 52, margin: 2.4 });
    const s = SAM(b.scene, 1.25); at(s.mesh, 0, 0, .6); b.heroes.push(s);
    let close = 0; const hand = art(b, 700, 900, 3.4, (g, w, h, t) => handArt(g, w, h, t, close), 0, 0, 0, { order: 5 });
    const ha = burst(b, 'HA HA HA!', '#ffd23f', 0, 2.4, 1.4, .5, -.1, 560), gp = burst(b, 'GULP!', '#ffd23f', 0, 2.6, 1.4, .7, .12, 460);
    motes(b, 'petals', [-3, 3, 0, 5, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    const IN = .75, CL = 1.1, UP = 1.25;
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); showAt(ha, t, 0, IN + .1); showAt(gp, t, 1.45);
      const hy = t < IN ? 9 : t < CL ? lerp(9, 2.1, ss(IN, CL - .05, t)) : lerp(2.1, 4.3, ss(UP, 1.6, t)); close = ss(CL - .08, CL + .05, t); at(hand.mesh, .1, hy, .9); hand.redraw(t); hand.mesh.lookAt(b.camera.position);
      at(s.mesh, 0, t > UP ? lerp(0, 2.2, ss(UP, 1.6, t)) : 0, .6); s.mesh.visible = t < 1.7;
      s.pose({ expr: t > CL ? 'shock' : 'determined', item: 'needle', ndAng: -.1, armR: 2.6 + Math.sin(t * 14) * .2, armL: t > CL ? 2.6 : .4, armLen: 150, look: 0, lookY: -1, bob: 0 }); };
    return b; } },
  // 11 PUSH-THROUGH INTO THE BELLY: he lands in the squishy stomach, looks around, then stabs the wall: POKE!
  { t0: 16.27, t1: 17.59, name: 'inside, stab', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'belly', [[0, [0, 2.6, 4.8], [0, 2.2, 0]], [.4, [0, 2.3, 6.6], [0, 2.0, 0]], [1.32, [.3, 2.2, 5.8], [.2, 2.0, 0]]], { margin: 2.4 });
    const s = SAM(b.scene, 2.8); at(s.mesh, .1, 0, .4); b.heroes.push(s);
    const pk = burst(b, 'POKE!', '#ff6a8a', 1.15, 3.3, .5, .42, .12, 460);
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, BELLYT); ground(b, BELLYT, .06);
    const ST = .78;
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(pk, t, ST); const land = ss(0, .25, t);
      at(s.mesh, .1, lerp(3.5, 0, land) , .4);
      const stab = t > ST ? Math.sin((t - ST) * 30) : 0; s.pose({ expr: t < .3 ? 'shock' : t < .6 ? 'worried' : 'determined', item: 'needle', ndAng: t > ST ? 1.2 + stab * .2 : -.3, armR: t > ST ? 1.6 + stab * .25 : 2.2, armLen: 150, armL: .4, look: t > .35 && t < .6 ? Math.sin(t * 20) : 1, lean: t > ST ? .1 : 0, bob: 0 }); };
    return b; } },
  // 12 OUTSIDE, DOLLY INTO THE OGRE'S FACE: OW! Eyes squeezed, tears fly, a needle point pokes out of his belly
  { t0: 17.59, t1: 18.43, name: 'ow', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'road', [[0, [.4, 4.0, 8.0], [0, 4.0, -.4]], [.84, [.2, 4.6, 6.0], [0, 4.6, -.4]]], { margin: 2.2 });
    const o = oni(b, OH, (t) => ({ expr: t > .2 ? 'pain' : 'shock', poke: t > .2 ? 1 - Math.abs(Math.sin((t - .2) * 9)) * .5 : 0, handL: [-160, -700], handR: [160, -700], lean: t > .2 ? Math.sin(t * 30) * .02 : 0 }), 0, -.4);
    const ow = burst(b, 'OW!', '#ff5a5a', -.75, 6.1, .3, .7, -.12, 360);
    motes(b, 'petals', [-4, 4, 1, 7, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); o.redraw(t); showAt(ow, t, .2); };
    return b; } },
  // 13 INSIDE, SPEED RAMP, DUTCH: hold... then a flurry of stabs: POKE POKE POKE!
  { t0: 18.43, t1: 19.27, name: 'and stabbed', motionAmt: .15, dutch: -.09, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'belly', [[0, [-.7, 2.1, 6.4], [0, 2.0, 0]], [.25, [-.68, 2.1, 6.3], [0, 2.0, 0]], [.84, [-.2, 2.25, 4.8], [.1, 2.1, 0]]], { margin: 2.3 });
    const s = SAM(b.scene, 2.8); at(s.mesh, 0, 0, .4); b.heroes.push(s);
    const bs = [burst(b, 'POKE!', '#ff6a8a', 1.1, 3.4, .4, .36, .12, 420), burst(b, 'POKE!', '#ffd23f', -.65, 2.6, .4, .36, -.15, 420), burst(b, 'POKE!', '#ff6a8a', .9, 1.7, .4, .36, .1, 420)];
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, BELLYT); ground(b, BELLYT, .06);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); bs.forEach((x, i) => showAt(x, t, .27 + i * .14));
      const st = Math.sin(t * 34); s.pose({ expr: t > .25 ? 'squeeze' : 'determined', item: 'needle', ndAng: (t * 40 % 2 > 1 ? 1.4 : -.9) + st * .2, armR: 1.6 + st * .5, armLen: 150, armL: .6 + st * .3, lean: st * .05, bob: 0, look: 1 }); };
    return b; } },
  // 14 WIDE SIDE TRUCK: HACK! The oni coughs him out onto the path, drops the princess, and runs off bawling
  { t0: 19.27, t1: 21.08, name: 'coughed out and ran', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'road', [[0, [-.5, 2.4, 9.4], [0, 3.0, -.4]], [1.81, [.4, 2.2, 8.6], [.2, 2.5, -.4]]], { margin: 2.5 });
    const CO = .5, RUN = 1.15;
    const o = oni(b, OH, (t) => ({ expr: t < CO ? 'pain' : t < RUN ? 'cough' : 'pain', tears: true, run: t > RUN ? 1 : 0, handL: [-160, -700], handR: t < CO + .2 ? [300, -1050] : [320, -560], hold: t < CO + .2 ? 'prin' : null, lean: t > RUN ? -.08 : 0 }), 0, -.6);
    const s = SAM(b.scene, 1.5); b.heroes.push(s);
    const pr = PRIN(b.scene, 2.6); at(pr.mesh, 1.45, 0, .5); b.heroes.push(pr);
    const hk = burst(b, 'HACK!', '#ffffff', -.9, 6.2, .2, .7, -.12, 400);
    motes(b, 'petals', [-5, 5, 0, 7, -3, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(hk, t, CO, 1.3);
      const ru = ss(RUN, 1.81, t); at(o.mesh, lerp(0, -4.5, ru), 0, lerp(-.6, -3.5, ru)); o.redraw(t);
      const fu = clamp((t - CO) / .45); s.mesh.visible = t > CO; at(s.mesh, lerp(0, -.45, fu), t < CO + .45 ? Math.sin(fu * Math.PI) * 1.4 + (1 - fu) * 3.5 : 0, lerp(-.4, 2.6, fu));
      s.pose({ expr: fu < 1 ? 'shock' : 'happy', dizzy: fu >= 1 && t < 1.4, item: 'needle', armR: fu < 1 ? 2.8 : 2.4, armL: fu < 1 ? 2.8 : .4, armLen: 140, bob: 0, look: 1 });
      pr.mesh.visible = t > CO + .2; pr.pose({ expr: t < 1.4 ? 'shock' : 'happy', armL: .4, armR: .4, look: -1, bob: 0 }); };
    return b; } },
  // 15 TOP-DOWN INSERT on the paving stones: the oni's magic wishing mallet clatters down and glows
  { t0: 21.08, t1: 22.9, name: 'magic hammer', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'ground', [[0, [0, 2.3, 7.4], [0, 2.2, 0]], [1.82, [.1, 2.15, 5.6], [0, 2.1, 0]]], { margin: 2.1 });
    const LAND = .32; const ml = art(b, 700, 700, 3.1, (g, w, h, t) => mallet(g, w / 2, h * .78, 1.3, .9, ss(.9, 1.4, t)), 0, 2.1, .4);
    const sp = art(b, 900, 900, 3.2, sparkleArt, 0, 2.2, .45, { order: 5 });
    const ck = burst(b, 'CLONK!', '#ffd23f', .55, 3.4, .6, .55, .12, 460);
    motes(b, 'sparkle', [-2, 2, 1, 4, 0, 3]);
    finish(b, 0xffffff);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const u = clamp(t / LAND), k = t < LAND ? lerp(1.9, 1, u * u) : 1 + .12 * Math.exp(-(t - LAND) * 9) * Math.sin((t - LAND) * 40);
      ml.mesh.scale.setScalar(k); ml.redraw(t); showAt(ck, t, LAND, 1.2); sp.mesh.visible = t > .95; sp.redraw(t - .95); };
    return b; } },
  // 16 LOW OVER-THE-SHOULDER: the princess swings the mallet once over the tiny hero: SWISH! Sparkles rain on him
  { t0: 22.9, t1: 24.3, name: 'princess swung it', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'roadRev', [[0, [-1.2, 1.85, 5.6], [0, 1.55, .2]], [1.4, [-.8, 1.9, 4.7], [-.1, 1.6, .2]]], { margin: 2.4 });
    const pr = PRIN(b.scene); at(pr.mesh, .55, 0, -.1); b.heroes.push(pr);
    const s = SAM(b.scene, 1.05); at(s.mesh, -.5, 0, .9); b.heroes.push(s);
    const sp = art(b, 900, 900, 3.0, sparkleArt, -.5, 1.0, 1.0, { order: 5 });
    const sw = burst(b, 'SWISH!', '#ffd23f', .1, 3.75, .2, .4, -.12, 460);
    motes(b, 'petals', [-4, 4, 0, 5, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    const SWG = .56;
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(sw, t, SWG + .1); sp.mesh.visible = t > SWG + .1; sp.redraw(t - SWG);
      const a = t < SWG ? lerp(2.4, 2.9, ss(0, SWG, t)) : lerp(2.9, 1.2, ss(SWG, SWG + .2, t));
      pr.pose({ expr: t > SWG ? 'happy' : 'determined', item: 'mallet', mAng: t < SWG ? -.6 : lerp(-.6, -1.7, ss(SWG, SWG + .2, t)), glow: t > SWG ? 1 : .4, armR: a, armL: .3, armLen: 150, look: -1, lookY: .6, bob: 0 });
      s.pose({ expr: t > SWG + .2 ? 'shock' : 'happy', item: 'needle', ndAng: -.3, armR: 2.0, armL: .3, armLen: 130, look: 1, lookY: -.6, bob: 0 }); };
    return b; } },
  // 17 TILT UP, GROWING: he grows from ankle-high to her shoulder; the camera rises with his head
  { t0: 24.3, t1: 25.42, name: 'grew', motionAmt: .12, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'road', [[0, [.1, .8, 6.6], [0, 1.0, 0]], [1.12, [.05, .9, 6.2], [0, 2.0, 0]]], { margin: 2.4 });
    const s = SAM(b.scene, 3.3); at(s.mesh, -.35, 0, .5); b.heroes.push(s);
    const pr = PRIN(b.scene); at(pr.mesh, .9, 0, .1); b.heroes.push(pr);
    const sp = art(b, 900, 900, 3.0, sparkleArt, -.35, 1.0, .7, { order: 5 });
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]); motes(b, 'petals', [-4, 4, 0, 5, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const k = lerp(.22, .62, ss(0, 1.12, t)); s.mesh.scale.setScalar(k); sp.redraw(t + .5); at(sp.mesh, -.35, 3.3 * k * .6, .7);
      s.pose({ expr: 'shock', item: 'needle', ndAng: -.3, armR: 2.0, armL: 2.4, armLen: 140, look: 0, lookY: 0, bob: 0 });
      pr.pose({ expr: 'shock', item: 'mallet', mAng: -1.5, glow: .6, armR: 1.2, armL: .3, armLen: 150, look: -1, lookY: lerp(.9, .3, t / 1.12), bob: 0 }); };
    return b; } },
  // 18 LOW ANGLE TILT UP, REVERSE: ...and grew, past her head, full-size and still growing; she stares up, mouth open
  { t0: 25.42, t1: 26.6, name: 'and grew', motionAmt: .12, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'roadRev', [[0, [.3, .85, 7.0], [0, 1.6, 0]], [1.18, [.15, .95, 6.6], [0, 3.0, 0]]], { fov: 52, margin: 2.5 });
    const s = SAM(b.scene, 3.3); at(s.mesh, .45, 0, .2); b.heroes.push(s);
    const pr = PRIN(b.scene); at(pr.mesh, -.85, 0, .5); b.heroes.push(pr);
    const sp = art(b, 900, 900, 3.6, sparkleArt, .45, 2.2, .4, { order: 5 });
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 2]);
    finish(b, SUNSET); ground(b, SUNSET, 0); shafts(b, c, 0xffd8a0, 2, 8, .12);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const k = lerp(.62, 1.12, ss(0, 1.0, t)); s.mesh.scale.setScalar(k); sp.redraw(t); at(sp.mesh, .45, 3.3 * k * .75, .4);
      s.pose({ expr: t > .7 ? 'happy' : 'shock', item: 'needle', ndAng: -.3, armR: 2.0, armL: t > .7 ? 2.6 : 2.4, armLen: 140, look: 0, bob: 0 });
      pr.pose({ expr: 'shock', item: 'mallet', mAng: -1.5, armR: 1.2, armL: .3, armLen: 150, look: 1, lookY: -1, bob: 0 }); };
    return b; } },
  // 19 FINALE ARC: full-size samurai strikes a hero pose with his needle; the princess beams, hearts float up
  { t0: 26.6, t1: 28.0, name: 'full size hero', motionAmt: .12, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'road', [[0, [-2.1, 2.2, 6.2], [0, 2.0, 0]], [1.4, [1.9, 2.3, 6.3], [0, 2.1, 0]]], { margin: 2.8 });
    const s = SAM(b.scene, 3.55); at(s.mesh, -.55, 0, .3); b.heroes.push(s);
    const pr = PRIN(b.scene); at(pr.mesh, .8, 0, .1); b.heroes.push(pr);
    const ht = art(b, 600, 900, 2.2, heartArt, 1.0, 3.3, .2, { order: 5 });
    motes(b, 'petals', [-4, 4, 0, 6, -2, 3]); motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, SUNSET); ground(b, SUNSET, 0); shafts(b, c, 0xffd8a0, 2, 8, .12);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); ht.redraw(t);
      s.pose({ expr: 'smug', item: 'needle', ndAng: -.2, glint: t > .5 && t < 1.0 ? 1 - ss(.5, 1.0, t) : 0, armR: 2.6, armL: -.9, armLen: 150, look: 0, bob: .4 });
      pr.pose({ expr: 'happy', item: 'mallet', mAng: -1.5, armR: 1.0, armL: -2.0, armLen: 110, look: -1, lookY: -.4, bob: .8 }); };
    return b; } },
  // 20 LOOP BUTTON: behind a torii post, the oni peeks out at the giant samurai, sweating... GULP.
  { t0: 28.0, t1: E, name: 'oni gulps', motionAmt: .12, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'roadSide', [[0, [.9, 4.5, 6.8], [-.2, 4.6, -.6]], [1.3, [.6, 4.6, 5.6], [-.2, 4.7, -.6]]], { margin: 2.2 });
    const o = oni(b, OH, (t) => ({ expr: 'scared', sweat: true, handL: [-70, -840], handR: [150, -700], look: 1, lookY: -.2, lean: -.05 }), -.4, -.6);
    fgRel(b, c, 'redpost', 1, 3.2, .5, 7, 5, { y: 0 });
    const gp = burst(b, 'GULP.', '#ffffff', -.85, 6.3, .2, .55, -.1, 380);
    motes(b, 'petals', [-4, 4, 2, 7, -2, 3]);
    finish(b, SUNSET); ground(b, SUNSET, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); o.redraw(t); showAt(gp, t, .22); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[2.23, .9], [3.0, .9], [4.21, .92], [6.32, .93], [8.01, .9], [11.95, .9], [13.43, .92], [15.43, .9], [17.04, .9], [17.8, .9], [18.7, .9], [19.79, .9], [22.75, .92], [23.46, .92], [25.94, .92], [28.2, .88]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 is the hook image; no fade at the end, so it loops into the opening line
buildFilm(shots, E);
const SUNK = [0.75, 0.12, '255,200,140', 0.2, 0], HALLK = [0.3, 0.25, '255,190,120', 0.18, 1], BELK = [0.5, 0.35, '255,120,90', 0.22, 1], RIVK = [0.7, 0.1, '255,235,190', 0.15, 0], TABK = [0.5, 0.2, '255,200,130', 0.16, 1], INS = [0.6, 0.2, '255,210,140', 0.18, 0];
const LOOKS = shots.map((s, i) => [3, 5].includes(i) ? TABK : i === 4 ? RIVK : i === 6 ? HALLK : [10, 12].includes(i) ? BELK : i === 14 ? INS : SUNK);
FILM.post = looksPost(shots, LOOKS, (g, t) => { [2.2, 17.04, 23.6].forEach(p => { if (t > p && t < p + .2) { const f = 1 - ss(p, p + .2, t); g.fillStyle = `rgba(255,255,255,${f * .3})`; g.fillRect(0, 0, W, H); } }); });
ready();
