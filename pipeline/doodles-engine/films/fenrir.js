// Tyr and the binding of Fenrir (Snorri, Gylfaginning 34): the gods raised the wolf Fenrir, who grew so fast that prophecy said
// he would bring them ruin (at Ragnarok he swallows Odin). He snapped the chain Laeding, then the twice-as-strong Dromi. The dwarves
// made the fetter Gleipnir, smooth and soft as a silk ribbon, from the sound of a cat's footfall, a woman's beard, the roots of a
// mountain, the sinews of a bear, the breath of a fish and the spittle of a bird ("that is why these things no longer exist").
// Fenrir suspected a trick and agreed to be bound only if one of the gods put a hand in his mouth as a pledge. Only Tyr dared. The
// more Fenrir struggled, the tighter the ribbon held. "Then they all laughed, except Tyr: he lost his hand."
// V11 look via kit11.js. Fast pace: ~27.3 s, 87 words, ~194 wpm. The last line ("...except Tyr") loops into the first.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, softShadow, applyPunch, looksPost, onPlate } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['isle', 'isleLow', 'isleHigh', 'isleSide', 'isleRev', 'yard', 'yardLow', 'hall', 'forge', 'bench', 'longhouse'].map(k => [k, `/plates/fenrir/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/fenrir.words.json')).json();
VO.env = await (await fetch('/data/fenrir.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', IRON = '#6f7a86', LEATH = '#8a5a30', THREAD = '#7a4a22';
const DUSK = 0xe6d8ff, TORCH = 0xffd2b0, DAYL = 0xfff4e0, HALLF = 0xffd0a0, FORGE = 0xffc89a, HOME = 0xffd8b0;

// ---------- props + costumes reused from films/loki2.js (mjolnir, spear, dwarf, Thor, Odin) ----------
function mjolnir(g, x, y, sc = 1, ang = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc); g.lineJoin = 'round';
  g.fillStyle = '#8a5a30'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-14, -10, 28, 70, 8); g.fill(); g.stroke();
  g.strokeStyle = '#5a3a1e'; g.lineWidth = 4; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-14, 4 + k * 14); g.lineTo(14, 12 + k * 14); g.stroke(); }
  g.fillStyle = '#9aa6b2'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(-95, -110, 190, 105, 18); g.fill(); g.stroke();
  g.fillStyle = '#c9d1d8'; g.beginPath(); g.roundRect(-82, -100, 164, 26, 10); g.fill();
  g.strokeStyle = '#4a5560'; g.lineWidth = 5; g.beginPath(); g.moveTo(-60, -60); g.lineTo(-20, -40); g.lineTo(20, -60); g.lineTo(60, -40); g.stroke();
  g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(0, 66, 12, 0, 7); g.fill(); g.stroke(); g.restore(); }
function spear(g, x, y, sc = 1) { g.save(); g.translate(x, y); g.scale(sc, sc); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 20; g.beginPath(); g.moveTo(0, 220); g.lineTo(0, -260); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 11; g.stroke();
  g.fillStyle = '#fff3b0'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -380); g.quadraticCurveTo(36, -300, 18, -250); g.lineTo(-18, -250); g.quadraticCurveTo(-36, -300, 0, -380); g.fill(); g.stroke(); g.restore(); }
function knife(g, x, y, ang = 0, glint = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.lineJoin = 'round'; g.fillStyle = '#5a3a1e'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-12, -10, 24, 70, 8); g.fill(); g.stroke();
  g.fillStyle = '#d8e0e8'; g.beginPath(); g.moveTo(-14, -10); g.lineTo(14, -10); g.lineTo(10, -120); g.lineTo(-4, -150); g.closePath(); g.fill(); g.stroke();
  if (glint > 0) { g.fillStyle = `rgba(255,255,255,${glint})`; g.beginPath(); for (let k = 0; k < 4; k++) { g.save(); g.translate(2, -110); g.rotate(k * Math.PI / 2); g.moveTo(0, -50); g.lineTo(8, 0); g.lineTo(0, 50); g.restore(); } g.fill(); } g.restore(); }
function awl(g, x, y, ang = 0, thread = true, t = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round';
  g.fillStyle = '#a8703a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 20, 18, 34, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(0, -12); g.lineTo(0, -120); g.stroke(); g.strokeStyle = '#d8e0e8'; g.lineWidth = 5; g.stroke();
  if (thread) { g.strokeStyle = THREAD; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -112); g.bezierCurveTo(60, -80 + Math.sin(t * 6) * 10, 30, 40, 80, 70); g.stroke(); } g.restore(); }
function smithHammer(g, x, y, ang = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = INK; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 60); g.lineTo(0, -110); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 9; g.stroke();
  g.fillStyle = '#5f6a74'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-50, -150, 100, 50, 10); g.fill(); g.stroke(); g.restore(); }

// sewn lips: k = 0..1 how many stitches are in
const dwarf = (body, beard, helm) => ({ body, sleeve: body, sleeveFrac: .5, leg: '#7a4e2a', arm: SKIN, shoe: '#2a1a10', pant: '#5a3a22', pantFrac: 1,
  torso(g, cx, cy) { g.fillStyle = body; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = LEATH; g.beginPath(); g.roundRect(cx - 100, cy - 90, 200, 280, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.fillStyle = '#5a3a1e'; g.fillRect(cx - 140, cy + 50, 280, 22); },
  head(g, hx, hy, t, st) {
    // beard over the lower face, mouth peeks through a gap
    g.fillStyle = beard; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 125, hy + 20); for (let k = 0; k <= 10; k++) { const a = Math.PI * (k / 10); g.lineTo(hx - Math.cos(a) * 125, hy + 120 + Math.sin(a) * 95 + (k % 2) * 20); } g.lineTo(hx + 125, hy + 20); g.quadraticCurveTo(hx + 80, hy + 80, hx + 40, hy + 70); g.lineTo(hx - 30, hy + 70); g.quadraticCurveTo(hx - 80, hy + 80, hx - 125, hy + 20); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = shade(beard, .7); g.lineWidth = 4; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(hx + k * 28, hy + 130); g.quadraticCurveTo(hx + k * 32, hy + 170, hx + k * 26, hy + 200); g.stroke(); }
    g.fillStyle = beard; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 70, hy + 78); g.quadraticCurveTo(hx - 10, hy + 54, hx + 6, hy + 74); g.quadraticCurveTo(hx + 22, hy + 54, hx + 80, hy + 78); g.quadraticCurveTo(hx + 10, hy + 104, hx - 70, hy + 78); g.fill(); g.stroke();
    // iron cap
    g.fillStyle = helm; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 132, hy - 60); g.quadraticCurveTo(hx - 130, hy - 215, hx, hy - 222); g.quadraticCurveTo(hx + 130, hy - 215, hx + 132, hy - 60); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = shade(helm, .75); g.beginPath(); g.roundRect(hx - 140, hy - 78, 280, 30, 12); g.fill(); g.stroke(); g.fillStyle = '#c9d1d8'; [-90, -30, 30, 90].forEach(x => { g.beginPath(); g.arc(hx + x, hy - 63, 7, 0, 7); g.fill(); });
    if (st.swell > 0) { const s = st.swell; g.fillStyle = '#e8607a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(hx - 46, hy + 2, 44 * s + 4, 40 * s + 4, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(hx - 58, hy - 12, 12 * s, 8 * s, -.5, 0, 7); g.fill(); }
    if (st.bump) { g.fillStyle = '#e8607a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(hx + 120, hy + 120, 18, 0, 7); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.item === 'knife') knife(g, x, y, .2, st.glint || 0); if (st.item === 'awl') awl(g, x, y, .3, true, t); if (st.item === 'hammer') smithHammer(g, x, y - 20, st.hAng ?? -.3);
    if (st.item === 'bellows') { g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 160, y + 10); g.lineTo(x + 60, y - 10); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 12; g.stroke(); }
    if (st.bite) { g.fillStyle = '#e8607a'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, y - 8, 14, 0, 7); g.fill(); g.stroke(); } },
});
const cosBrokkr = dwarf('#b3462a', '#7a4a26', IRON);
const cosEitri = dwarf('#3a64b8', '#c9c2b4', '#8a5a30');
const cosThor = { body: '#b3262a', sleeve: '#5a3a22', sleeveFrac: .5, cuff: IRON, leg: '#5a3a22', arm: SKIN, shoe: '#3a2a1e', pant: '#3a2a1e', pantFrac: 1,
  torso(g, cx, cy) { g.fillStyle = '#b3262a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#5a3a22'; g.fillRect(cx - 140, cy + 50, 280, 34); g.fillStyle = GOLD; g.beginPath(); g.roundRect(cx - 30, cy + 46, 60, 42, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); },
  head(g, hx, hy, t, st) { g.fillStyle = '#c8462a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 120, hy + 30); for (let k = 0; k <= 8; k++) { const a = Math.PI * (k / 8); g.lineTo(hx - Math.cos(a) * 120, hy + 120 + Math.sin(a) * 120 + (k % 2) * 18); } g.lineTo(hx + 120, hy + 30); g.quadraticCurveTo(hx + 60, hy + 130, hx, hy + 128); g.quadraticCurveTo(hx - 60, hy + 130, hx - 120, hy + 30); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = IRON; g.beginPath(); g.moveTo(hx - 132, hy - 60); g.quadraticCurveTo(hx - 128, hy - 210, hx, hy - 216); g.quadraticCurveTo(hx + 128, hy - 210, hx + 132, hy - 60); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#c9d1d8'; g.beginPath(); g.roundRect(hx - 12, hy - 214, 24, 150, 8); g.fill(); g.stroke(); },
  prop(g, x, y, a, t, st) { if (st.item === 'mjolnir') mjolnir(g, x, y - 20, .8, st.hAng ?? 0); },
};
const cosOdin = { body: '#2f4a8a', sleeve: '#2f4a8a', sleeveFrac: .9, leg: '#3a2a1e', arm: SKIN, shoe: '#3a2a1e', pant: '#22345e', pantFrac: 1,
  back(g, cx, t) { g.fillStyle = '#22345e'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 120, 590); g.lineTo(cx + 120, 590); g.lineTo(cx + 180, 965); g.quadraticCurveTo(cx, 985, cx - 180, 965); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = '#2f4a8a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = GOLD; g.fillRect(cx - 14, cy - 160, 28, 330); },
  head(g, hx, hy, t, st) { g.fillStyle = '#d8d2c6'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 120, hy + 30); for (let k = 0; k <= 8; k++) { const a = Math.PI * (k / 8); g.lineTo(hx - Math.cos(a) * 120, hy + 140 + Math.sin(a) * 150 + (k % 2) * 18); } g.lineTo(hx + 120, hy + 30); g.quadraticCurveTo(hx, hy + 140, hx - 120, hy + 30); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.ellipse(hx + 46, hy + 10, 42, 40, 0, 0, 7); g.fill(); g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 120, hy - 50); g.lineTo(hx + 128, hy + 40); g.stroke();
    g.fillStyle = '#3a3a4a'; g.beginPath(); g.ellipse(hx, hy - 70, 210, 40, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(hx - 100, hy - 80); g.quadraticCurveTo(hx - 70, hy - 230, hx, hy - 240); g.quadraticCurveTo(hx + 70, hy - 230, hx + 100, hy - 80); g.closePath(); g.fill(); g.stroke(); },
  prop(g, x, y) { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 260); g.lineTo(0, -300); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 9; g.stroke(); g.fillStyle = '#d8e0e8'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -400); g.lineTo(24, -300); g.lineTo(-24, -300); g.closePath(); g.fill(); g.stroke(); g.restore(); },
};

// ---------- new costumes ----------
const TEAL = '#2f7f8a', TEALD = '#1f5a62';
function bandage(g, x, y, a) { g.save(); g.translate(x, y); g.rotate(-a); g.scale(1.5, 1.5); g.fillStyle = '#f4efe2'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-24, -10, 48, 44, 18); g.fill(); g.stroke(); g.strokeStyle = '#c9c0ae'; g.lineWidth = 4; [4, 16, 28].forEach(yy => { g.beginPath(); g.moveTo(-20, yy - 6); g.lineTo(20, yy); g.stroke(); }); g.restore(); }
function thumbUp(g, x, y) { g.save(); g.translate(x, y); g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-26, -18, 50, 44, 16); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-12, -62, 22, 52, 11); g.fill(); g.stroke(); g.lineWidth = 3; [-4, 8].forEach(yy => { g.beginPath(); g.moveTo(-22, yy); g.lineTo(18, yy); g.stroke(); }); g.restore(); }
function ribbonPath(g, pts, t, w = 1) { g.lineCap = 'round'; g.lineJoin = 'round'; const draw = () => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); };
  g.strokeStyle = 'rgba(255,236,150,.35)'; g.lineWidth = 44 * w; draw(); g.strokeStyle = INK; g.lineWidth = 26 * w; draw(); g.strokeStyle = '#ffe9a0'; g.lineWidth = 17 * w; draw(); g.strokeStyle = '#fffbe6'; g.lineWidth = 6 * w; draw();
  pts.forEach(([x, y], i) => { if (i % 3) return; const s = .5 + .5 * Math.sin(t * 9 + i * 1.7); star(g, x + 6, y - 14, 16 * s * w); }); }
function star(g, x, y, r) { if (r < 2) return; g.fillStyle = '#fffbe0'; g.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .3 : r, a = k / 8 * Math.PI * 2; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
function ribbonProp(g, hands, t) { const [a, b] = hands; const pts = []; for (let k = 0; k <= 16; k++) { const u = k / 16; pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * 60 + Math.sin(t * 5 + u * 9) * 14]); } ribbonPath(g, pts, t, .8); }
const cosTyr = { body: TEAL, sleeve: TEAL, sleeveFrac: .5, cuff: GOLD, leg: '#5a3a22', arm: SKIN, shoe: '#3a2a1e', pant: '#4a3020', pantFrac: 1,
  back(g, cx, t) { g.fillStyle = '#a8322e'; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 8; g.beginPath(); g.moveTo(cx - 115, 590); g.lineTo(cx + 115, 590); g.lineTo(cx + 165 + w, 955); g.quadraticCurveTo(cx, 980, cx - 165 + w, 955); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = TEAL; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = TEALD; g.fillRect(cx - 140, cy + 90, 280, 80); g.fillStyle = '#5a3a22'; g.fillRect(cx - 140, cy + 52, 280, 30); g.fillStyle = GOLD; g.beginPath(); g.roundRect(cx - 26, cy + 48, 52, 38, 8); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.strokeStyle = GOLD; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy + 20); g.lineTo(cx, cy - 100); g.moveTo(cx - 40, cy - 60); g.lineTo(cx, cy - 100); g.lineTo(cx + 40, cy - 60); g.stroke(); },
  head(g, hx, hy, t, st) { // short brown beard + iron helm with a nose guard
    g.fillStyle = '#6a4224'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 118, hy + 40); for (let k = 0; k <= 8; k++) { const a = Math.PI * (k / 8); g.lineTo(hx - Math.cos(a) * 118, hy + 110 + Math.sin(a) * 85 + (k % 2) * 14); } g.lineTo(hx + 118, hy + 40); g.quadraticCurveTo(hx + 70, hy + 118, hx + 40, hy + 76); g.lineTo(hx - 30, hy + 76); g.quadraticCurveTo(hx - 70, hy + 118, hx - 118, hy + 40); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = IRON; g.beginPath(); g.moveTo(hx - 132, hy - 58); g.quadraticCurveTo(hx - 128, hy - 212, hx, hy - 218); g.quadraticCurveTo(hx + 128, hy - 212, hx + 132, hy - 58); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = shade(IRON, .75); g.beginPath(); g.roundRect(hx - 138, hy - 76, 276, 28, 12); g.fill(); g.stroke(); g.fillStyle = '#c9d1d8'; g.beginPath(); g.roundRect(hx - 9, hy - 70, 18, 72, 7); g.fill(); g.stroke();
    if (st.sweat) { g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const y = hy - 60 + ((t * 2) % 1) * 60; g.beginPath(); g.moveTo(hx - 132, y - 22); g.quadraticCurveTo(hx - 116, y, hx - 132, y + 10); g.quadraticCurveTo(hx - 148, y, hx - 132, y - 22); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.stump) bandage(g, x, y, a); },
  propL(g, x, y, a, t, st, layer) { if (layer === 'front' && st.thumb) thumbUp(g, x, y); },
};
const cosFreyja = { body: '#3f8a6a', sleeve: '#3f8a6a', sleeveFrac: .85, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#5a3a22',
  torso(g, cx, cy) { g.fillStyle = '#3f8a6a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = GOLD; g.lineWidth = 12; g.beginPath(); g.arc(cx, cy - 190, 110, .5, Math.PI - .5); g.stroke(); g.fillStyle = '#e8486a'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy - 92, 14, 0, 7); g.fill(); g.stroke(); },
  overTorso(g, cx, cy) { g.fillStyle = '#3f8a6a'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 50); g.lineTo(cx + 100, cy + 50); g.lineTo(cx + 150, cy + 260); g.quadraticCurveTo(cx, cy + 285, cx - 150, cy + 260); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 146, cy + 240); g.quadraticCurveTo(cx, cy + 264, cx + 146, cy + 240); g.stroke(); },
  behindHead(g, hx, hy) { [-1, 1].forEach(s => { g.fillStyle = '#f2c14e'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(hx + s * 128 - 30, hy - 60, 60, 300, 30); g.fill(); g.stroke(); g.strokeStyle = '#c8922a'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(hx + s * 128 - 26, hy - 30 + k * 46); g.lineTo(hx + s * 128 + 26, hy - 6 + k * 46); g.stroke(); } }); },
  head(g, hx, hy) { g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.ellipse(hx, hy - 112, 128, 30, 0, Math.PI, 0); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 9; g.stroke(); g.fillStyle = '#e8486a'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(hx, hy - 142, 13, 0, 7); g.fill(); g.stroke(); },
  prop() {},
};
function lantern(g, x, y, t) { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 30); g.stroke(); const gl = g.createRadialGradient(0, 70, 0, 0, 70, 110); gl.addColorStop(0, 'rgba(255,210,120,.6)'); gl.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = gl; g.fillRect(-110, -40, 220, 220); g.fillStyle = '#ffd88a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-28, 30, 56, 80, 12); g.fill(); g.stroke(); g.fillStyle = '#3a2a1e'; g.fillRect(-32, 26, 64, 12); g.fillRect(-32, 106, 64, 12); g.restore(); }
const cosVik = { body: '#7a4e2a', sleeve: '#a8703a', sleeveFrac: .6, leg: '#5a3a22', arm: SKIN, shoe: '#3a2a1e', pant: '#4a6a3a', pantFrac: 1,
  torso(g, cx, cy) { g.fillStyle = '#7a4e2a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#3a2a1e'; g.fillRect(cx - 140, cy + 52, 280, 26); },
  head(g, hx, hy) { g.fillStyle = '#e0b050'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 110, hy + 50); g.quadraticCurveTo(hx, hy + 120, hx + 110, hy + 50); g.lineTo(hx + 40, hy + 220); g.lineTo(hx - 40, hy + 220); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#e8d8b8'; g.beginPath(); g.ellipse(hx, hy + 92, 50, 18, 0, 0, 7); g.fill(); },
  prop(g, x, y, a, t, st) { if (st.lantern) lantern(g, x, y, t); },
};
const TYR = (s, h = 3.3) => mk(s, cosTyr, '#6a4224', h);
const FREYJA = (s, h = 3.2) => mk(s, cosFreyja, '#f2c14e', h);
const VIK = (s, h = 3.2) => mk(s, cosVik, '#e0b050', h);
// world position of a hero's hand (side 1 = right hand)
function handW(h, side = 1) { const st = h.st || {}; const a = (side > 0 ? st.armR : st.armL) ?? .25, L = st.armLen || 150; const px = 320 + (st.dx || 0) + side * 82 + side * Math.sin(a) * L, py = 612 + Math.cos(a) * L;
  h.mesh.updateMatrixWorld(); return h.mesh.localToWorld(new THREE.Vector3((px / 640 - .5) * h.hH * .64, (1 - py / 1000) * h.hH, .02)); }

// ---------- Fenrir ----------
const FUR = '#56617f', FURD = '#3a4360', FURL = '#b9c1d6', MOUTH = '#6b1d24', TONG = '#e46a6a';
function inkFill(g, col, lw = 8) { g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); }
function tri(g, a, b, c) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.closePath(); }
function link(g, x, y, ang, L, big) { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = INK; g.lineWidth = big ? 18 : 13; g.beginPath(); g.ellipse(0, 0, L * .5, L * .3, 0, 0, 7); g.stroke(); g.strokeStyle = big ? '#7d8896' : IRON; g.lineWidth = big ? 9 : 6; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, L * .5, L * .3, 0, 3.6, 4.6); g.stroke(); g.restore(); }
function bands(g, list, o, t, vert) { const kind = o.bindType; if (!kind) return;
  if (o.snap != null) { const ts = o.snap, cx = list[1][0], cy = list[1][1]; const al = 1 - ss(.45, .95, ts); g.globalAlpha = al;
    if (ts < .12) { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(cx, cy, 120 + ts * 1800, 0, 7); g.fill(); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + i * .7, d = 80 + ts * 1100 * (.55 + (i % 3) * .2); link(g, cx + Math.cos(a) * d, cy + Math.sin(a) * d * .7 + ts * ts * 700, a + ts * 9 * (i % 2 ? 1 : -1), kind === 'big' ? 64 : 44, kind === 'big'); }
    g.globalAlpha = 1; return; }
  const n = Math.ceil(list.length * (o.bind ?? 1) - 1e-6);
  list.slice(0, n).forEach(([x, y, rx, ry], i) => { const tg = 1 - (o.tight || 0) * .1; if (vert) rx *= tg; else ry *= tg;
    const a0 = vert ? -Math.PI / 2 : 0, a1 = vert ? Math.PI / 2 : Math.PI;
    if (kind === 'ribbon') { const pts = []; for (let k = 0; k <= 18; k++) { const a = lerp(a0, a1, k / 18); pts.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } ribbonPath(g, pts, t + i, vert ? .9 : 1.1 + (o.tight || 0) * .3); }
    else { const big = kind === 'big', L = big ? 62 : 40, m = Math.round((Math.PI * (rx + ry) / 2) / (L * .75)); for (let k = 0; k <= m; k++) { const a = lerp(a0, a1, k / m); const tx = -Math.sin(a) * rx, ty = Math.cos(a) * ry; link(g, x + Math.cos(a) * rx, y + Math.sin(a) * ry, Math.atan2(ty, tx) + (k % 2 ? Math.PI / 2 : 0) * .0, L * (k % 2 ? .9 : 1), big); } } }); }
function eyesFront(g, cx, ey, t, o) { const ex = o.expr || 'grin'; const LID = { grin: .12, smug: .45, sus: .5, shock: 0, chew: .4, strain: 1, chomp: 1, happy: .2, wide: 0 };
  const lx = (o.look || 0) * 14, ly = (o.lookY || 0) * 10;
  [-1, 1].forEach(s => { const x = cx + s * 100, y = ey; let lid = LID[ex] ?? .2; if (ex === 'sus') lid = s < 0 ? .68 : .32;
    if (lid >= 1) { g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(x + s * 34, y - 26); g.lineTo(x - s * 14, y); g.lineTo(x + s * 34, y + 26); g.stroke(); }
    else { const r = ex === 'shock' || ex === 'wide' ? 58 : 50; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, r, r * 1.08, 0, 0, 7); g.fill();
      g.fillStyle = '#ffc93a'; g.beginPath(); g.arc(x + lx, y + ly, r * .6, 0, 7); g.fill(); g.strokeStyle = '#c88a1a'; g.lineWidth = 4; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x + lx, y + ly, ex === 'shock' ? r * .18 : r * .3, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + lx + 9, y + ly - 9, 7, 0, 7); g.fill();
      if (lid > 0) { g.save(); g.beginPath(); g.ellipse(x, y, r, r * 1.08, 0, 0, 7); g.clip(); g.fillStyle = FUR; g.fillRect(x - r - 2, y - r * 1.1 - 2, r * 2 + 4, r * 2.16 * lid + 2); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); const yy = y - r * 1.08 + r * 2.16 * lid; g.moveTo(x - r, yy); g.lineTo(x + r, yy); g.stroke(); g.restore(); }
      g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(x, y, r, r * 1.08, 0, 0, 7); g.stroke(); }
    const by = y - 78; g.lineCap = 'round'; const br = () => { g.beginPath(); if (ex === 'sus' || ex === 'strain' || ex === 'chomp') { g.moveTo(x - s * 62, by + 26); g.lineTo(x + s * 50, by - 14); } else if (ex === 'shock' || ex === 'wide') { g.moveTo(x - 50, by - 6); g.quadraticCurveTo(x, by - 40, x + 50, by - 6); } else if (ex === 'smug' || ex === 'chew') { g.moveTo(x - 50, by + (s > 0 ? -16 : 8)); g.lineTo(x + 50, by + (s > 0 ? -24 : 8)); } else { g.moveTo(x - 50, by); g.quadraticCurveTo(x, by - 26, x + 50, by); } g.stroke(); };
    g.strokeStyle = INK; g.lineWidth = 28; br(); g.strokeStyle = FURD; g.lineWidth = 16; br(); }); }
function mouthFront(g, cx, my, t, o) { let open = o.open || 0; if (o.talk) { const f = Math.floor((o.gt || 0) * 30 / 2) * 2; open = Math.max(open, (VO.env[f] || 0) * 1.1); }
  const ex = o.expr || 'grin'; g.strokeStyle = INK; g.lineWidth = 8;
  if (open > .08) { const hh = 30 + open * 150, ww = 112 + open * 30;
    g.beginPath(); g.moveTo(cx - ww, my - 10); g.quadraticCurveTo(cx, my - 34, cx + ww, my - 10); g.quadraticCurveTo(cx + ww * .9, my + hh, cx, my + hh * 1.05); g.quadraticCurveTo(cx - ww * .9, my + hh, cx - ww, my - 10); g.closePath(); g.fillStyle = MOUTH; g.fill();
    g.save(); g.clip(); g.fillStyle = TONG; g.beginPath(); g.ellipse(cx, my + hh, ww * .62, hh * .42, 0, 0, 7); g.fill(); g.fillStyle = '#fff';
    for (let k = -3; k <= 3; k++) { const x = cx + k * 31, big = Math.abs(k) === 2; tri(g, [x - 15, my - 36], [x + 15, my - 36], [x, my + (big ? 52 : 20)]); g.fill(); }
    [-1, 1].forEach(s => { const x = cx + s * 62; tri(g, [x - 15, my + hh + 14], [x + 15, my + hh + 14], [x, my + hh - 34]); g.fill(); }); g.restore();
    g.beginPath(); g.moveTo(cx - ww, my - 10); g.quadraticCurveTo(cx, my - 34, cx + ww, my - 10); g.quadraticCurveTo(cx + ww * .9, my + hh, cx, my + hh * 1.05); g.quadraticCurveTo(cx - ww * .9, my + hh, cx - ww, my - 10); g.closePath(); g.stroke(); }
  else if (ex === 'strain' || ex === 'chomp') { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(cx - 105, my - 26, 210, 62, 22); g.fill(); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 105, my + 5); g.lineTo(cx + 105, my + 5); for (let k = -3; k <= 3; k++) { g.moveTo(cx + k * 30, my - 26); g.lineTo(cx + k * 30, my + 36); } g.stroke(); }
  else if (ex === 'chew') { g.lineWidth = 9; g.beginPath(); for (let k = 0; k <= 8; k++) { const x = cx - 80 + k * 20, y = my + 6 + Math.sin(k * 1.6 + t * 16) * 10; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  else if (ex === 'sus' || ex === 'smug') { g.lineWidth = 9; g.beginPath(); g.moveTo(cx - 90, my + 10); g.quadraticCurveTo(cx + 10, my + 34, cx + 100, my - 22); g.stroke(); g.fillStyle = '#fff'; tri(g, [cx + 52, my + 4], [cx + 76, my - 6], [cx + 66, my + 40]); g.fill(); g.lineWidth = 5; g.stroke(); }
  else { g.beginPath(); g.moveTo(cx - 125, my - 12); g.quadraticCurveTo(cx, my + 80, cx + 125, my - 12); g.closePath(); g.fillStyle = MOUTH; g.fill(); g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(cx - 130, my - 24, 260, 36); g.fillStyle = TONG; g.beginPath(); g.ellipse(cx, my + 60, 70, 30, 0, 0, 7); g.fill(); g.restore(); g.stroke(); }
  if (o.lick) { const u = Math.sin(t * 7); g.fillStyle = TONG; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(cx + 80 + u * 14, my + 34, 30, 42, .4, 0, 7); g.fill(); g.stroke(); } }
function wolfFront(g, w, h, t, o) { const cx = 600, sh = o.strain ? Math.sin(t * 31) * 7 : 0; g.save(); g.translate(sh, 0); g.lineJoin = 'round'; g.lineCap = 'round';
  const tw = Math.sin(t * (o.wag || 4)) * .35; g.save(); g.translate(840, 1080); g.rotate(-.5 + tw); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(170, -40, 240, -250); g.quadraticCurveTo(262, -318, 205, -338); g.quadraticCurveTo(130, -205, -30, -70); g.closePath(); inkFill(g, FUR); g.restore();
  [-1, 1].forEach(s => { g.beginPath(); g.ellipse(cx + s * 195, 1070, 170, 112, 0, 0, 7); inkFill(g, FURD); });
  g.beginPath(); g.ellipse(cx, 845, 268, 300, 0, 0, 7); inkFill(g, FUR);
  g.beginPath(); g.moveTo(cx - 150, 700); for (let k = 0; k <= 8; k++) g.lineTo(cx - 150 + k * 37.5, 650 + (k % 2 ? 0 : 42)); g.quadraticCurveTo(cx + 175, 900, cx, 1060); g.quadraticCurveTo(cx - 175, 900, cx - 150, 700); g.closePath(); g.fillStyle = FURL; g.fill();
  [-1, 1].forEach(s => { const lx = cx + s * 88, lift = o.push ? Math.max(0, Math.sin(t * 15 + s)) * 22 : 0; g.beginPath(); g.roundRect(lx - 50, 880, 100, 282 - lift, 40); inkFill(g, FUR); g.beginPath(); g.ellipse(lx + s * 8, 1160 - lift, 74, 34, 0, 0, 7); inkFill(g, FURL); g.strokeStyle = INK; g.lineWidth = 5; [-24, 0, 24].forEach(d => { g.beginPath(); g.moveTo(lx + s * 8 + d, 1140 - lift); g.lineTo(lx + s * 8 + d, 1172 - lift); g.stroke(); }); });
  bands(g, [[cx, 740, 272, 62], [cx, 860, 272, 62], [cx, 980, 258, 56]], o, t);
  const hy = 420, ed = o.earDrop ? 60 : 0;
  [-1, 1].forEach(s => { tri(g, [cx + s * 85, hy - 160], [cx + s * 218, hy - 335 + ed], [cx + s * 245, hy - 90]); inkFill(g, FURD); tri(g, [cx + s * 125, hy - 150], [cx + s * 210, hy - 275 + ed], [cx + s * 218, hy - 118]); g.fillStyle = '#e8a0b0'; g.fill(); });
  g.beginPath(); g.moveTo(cx - 205, hy - 150); g.quadraticCurveTo(cx, hy - 262, cx + 205, hy - 150);
  [[250, -20], [305, 30], [245, 72], [285, 132], [190, 172]].forEach(([x, y]) => g.lineTo(cx + x, hy + y)); g.quadraticCurveTo(cx, hy + 252, cx - 190, hy + 172); [[-285, 132], [-245, 72], [-305, 30], [-250, -20]].forEach(([x, y]) => g.lineTo(cx + x, hy + y)); g.closePath(); inkFill(g, FUR);
  if (o.chew) { const k = 1 + .08 * Math.sin(t * 15); [-1, 1].forEach(s => { g.beginPath(); g.ellipse(cx + s * 175, hy + 112, 86 * k, 70 * k, 0, 0, 7); inkFill(g, FUR, 6); }); }
  g.beginPath(); g.ellipse(cx, hy + 118, 150, 106, 0, 0, 7); inkFill(g, FURL, 7);
  mouthFront(g, cx, hy + 152, t, o);
  const sn = o.sniff ? 1 + .14 * Math.sin(t * 30) : 1; g.save(); g.translate(cx, hy + 60); g.scale(sn, 1 / sn); g.beginPath(); g.ellipse(0, 0, 60, 39, 0, 0, 7); inkFill(g, '#1e1a26', 6); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(-18, -12, 16, 9, -.3, 0, 7); g.fill(); g.restore();
  if (o.sniff) { g.strokeStyle = '#fff'; g.lineWidth = 8; [-1, 1].forEach(s => { for (let k = 0; k < 2; k++) { const u = (t * 2.6 + k * .5) % 1; g.globalAlpha = 1 - u; g.beginPath(); const c0 = s > 0 ? 0 : Math.PI; g.arc(cx + s * (100 + u * 70), hy + 50 - u * 30, 22 + k * 16, c0 - .7, c0 + .7); g.stroke(); } }); g.globalAlpha = 1; }
  eyesFront(g, cx, hy - 40, t, o); g.restore(); }
// lying down, facing left (head low so a god's hand reaches the mouth). Mouth anchor: canvas (260, 712)
function wolfSide(g, w, h, t, o) { g.lineJoin = 'round'; g.lineCap = 'round'; const tw = Math.sin(t * (o.wag || 3)) * .25;
  g.save(); g.translate(1185, 860); g.rotate(tw * .5); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(120, -20, 190, -140); g.quadraticCurveTo(215, -192, 170, -205); g.quadraticCurveTo(110, -110, -20, -70); g.closePath(); inkFill(g, FUR); g.restore();
  g.beginPath(); g.ellipse(845, 770, 380, 195, 0, 0, 7); inkFill(g, FUR); g.save(); g.beginPath(); g.ellipse(845, 770, 376, 191, 0, 0, 7); g.clip(); g.fillStyle = FURL; g.beginPath(); g.ellipse(800, 905, 330, 80, 0, 0, 7); g.fill(); g.restore();
  g.beginPath(); g.ellipse(1060, 800, 170, 150, -.2, 0, 7); inkFill(g, FURD); g.beginPath(); g.ellipse(965, 950, 112, 32, 0, 0, 7); inkFill(g, FURL);
  bands(g, [[650, 772, 62, 196], [810, 772, 62, 198], [970, 772, 60, 196], [1115, 772, 52, 160]], o, t, true);
  [0, 1].forEach(i => { const y = 905 + i * 28; g.beginPath(); g.roundRect(320 + i * 44, y - 44, 340, 80, 40); inkFill(g, i ? FUR : FURD); g.beginPath(); g.ellipse(322 + i * 44, y + 4, 72, 38, 0, 0, 7); inkFill(g, FURL); });
  const hx = 430, hy = 610; tri(g, [450, 470], [560, 318], [610, 505]); inkFill(g, FURD); tri(g, [485, 470], [555, 365], [585, 490]); g.fillStyle = '#e8a0b0'; g.fill();
  g.beginPath(); g.ellipse(hx + 20, hy, 190, 165, 0, 0, 7); inkFill(g, FUR); g.beginPath(); g.moveTo(520, 740); [[560, 800], [600, 760], [640, 815], [665, 740]].forEach(p => g.lineTo(...p)); g.lineTo(640, 700); g.closePath(); inkFill(g, FUR, 6);
  if (o.chew) { const k = 1 + .1 * Math.sin(t * 15); g.beginPath(); g.ellipse(470, 690, 88 * k, 66 * k, 0, 0, 7); inkFill(g, FUR, 6); }
  const open = o.open ?? .3, a = -open * .5, ca = Math.cos(a), sa = Math.sin(a), rot = (x, y) => [420 + x * ca - y * sa, 712 + x * sa + y * ca];
  if (open > .02) { g.beginPath(); g.moveTo(410, 690); g.lineTo(150, 692); g.lineTo(...rot(-262, 10)); g.lineTo(...rot(0, 8)); g.closePath(); g.fillStyle = MOUTH; g.fill(); g.fillStyle = TONG; g.beginPath(); g.ellipse(...rot(-140, 0), 90, 20, a, 0, 7); g.fill(); }
  g.save(); g.translate(420, 712); g.rotate(a); g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 4; for (let k = 0; k < 5; k++) { const x = -235 + k * 44, big = k === 0; tri(g, [x - 11, 2], [x + 11, 2], [x, big ? -44 : -24]); g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(10, 0); g.lineTo(-250, 2); g.quadraticCurveTo(-276, 30, -244, 58); g.lineTo(10, 70); g.closePath(); inkFill(g, FURL, 7); g.restore();
  for (let k = 0; k < 5; k++) { const x = 190 + k * 44, big = k === 0; tri(g, [x - 12, 696], [x + 12, 696], [x, big ? 746 : 722]); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); }
  g.beginPath(); g.moveTo(420, 575); g.quadraticCurveTo(300, 585, 170, 612); g.quadraticCurveTo(132, 640, 148, 700); g.lineTo(425, 700); g.closePath(); inkFill(g, FUR); g.save(); g.clip(); g.fillStyle = FURL; g.fillRect(140, 660, 290, 50); g.restore();
  g.beginPath(); g.ellipse(152, 636, 40, 30, -.2, 0, 7); inkFill(g, '#1e1a26', 6); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(140, 626, 12, 7, -.3, 0, 7); g.fill();
  const ex = o.expr || 'smug', LID = { smug: .42, sus: .5, shock: 0, chew: .45, happy: .2, strain: 1, chomp: 1, grin: .15 }; const lid = LID[ex] ?? .3, x = 440, y = 560, r = 44;
  if (lid >= 1) { g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.moveTo(x + 30, y - 24); g.lineTo(x - 12, y); g.lineTo(x + 30, y + 24); g.stroke(); }
  else { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, r, r * 1.1, 0, 0, 7); g.fill(); const lx = (o.look || 0) * 14; g.fillStyle = '#ffc93a'; g.beginPath(); g.arc(x + lx, y + 2, r * .6, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(x + lx, y + 2, ex === 'shock' ? 8 : 13, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + lx + 6, y - 6, 6, 0, 7); g.fill();
    if (lid > 0) { g.save(); g.beginPath(); g.ellipse(x, y, r, r * 1.1, 0, 0, 7); g.clip(); g.fillStyle = FUR; g.fillRect(x - r - 2, y - r * 1.1 - 2, r * 2 + 4, r * 2.2 * lid + 2); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); const yy = y - r * 1.1 + r * 2.2 * lid; g.moveTo(x - r, yy); g.lineTo(x + r, yy); g.stroke(); g.restore(); }
    g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, r, r * 1.1, 0, 0, 7); g.stroke(); }
  const br = () => { g.beginPath(); if (ex === 'smug' || ex === 'chew') { g.moveTo(x - 50, y - 62); g.lineTo(x + 46, y - 74); } else if (ex === 'shock') { g.moveTo(x - 46, y - 64); g.quadraticCurveTo(x, y - 96, x + 46, y - 66); } else { g.moveTo(x - 52, y - 50); g.lineTo(x + 46, y - 78); } g.stroke(); };
  g.strokeStyle = INK; g.lineWidth = 26; br(); g.strokeStyle = FURD; g.lineWidth = 15; br(); }
function wolf(b, wH, view, opts, x, y, z, order = 3) { const cw = view === 'side' ? 1400 : 1200, ch = view === 'side' ? 1000 : 1200; let tt = 0;
  const bb = new Bill(b.scene, cw, ch, wH, (g, w, h, t) => { tt = t; (view === 'side' ? wolfSide : wolfFront)(g, w, h, t, opts(t)); }, { order }); at(bb.mesh, x, y, z); bb.wH = wH; bb.ww = wH * cw / ch; bb.isGiant = true;
  bb.pt = (px, py) => { bb.mesh.updateMatrixWorld(); return bb.mesh.localToWorld(new THREE.Vector3((px / cw - .5) * bb.ww, (1 - py / ch) * wH, .02)); }; b.bills.push(bb); return bb; }
// a lying Fenrir placed so that Tyr's right hand (arm at ARM_A, length ARM_L) sits inside its mouth
const ARM_A = 1.25, ARM_L = 220;
function wolfForTyr(b, tyrX, tyrZ, opts, tyrH = 3.3, wH = 3.7) { const px = 402 + Math.sin(ARM_A) * ARM_L, py = 612 + Math.cos(ARM_A) * ARM_L; const hx = tyrX + (px / 640 - .5) * tyrH * .64, hy = (1 - py / 1000) * tyrH;
  const x = hx - (260 / 1400 - .5) * wH * 1.4, y = hy - (1 - 712 / 1000) * wH; return wolf(b, wH, 'side', opts, x, clamp(y, -.04, .04), tyrZ + .12); }

// ---------- small art ----------
function rope(b, r = .028, col = 0x7d8896) { const mi = new THREE.MeshBasicMaterial({ color: col }), mo = new THREE.MeshBasicMaterial({ color: 0x141018, side: THREE.BackSide }); const a = new THREE.Mesh(new THREE.BufferGeometry(), mi), o = new THREE.Mesh(new THREE.BufferGeometry(), mo); a.renderOrder = o.renderOrder = 3; b.scene.add(a, o);
  return { set(p0, p1, sag = .25, vis = true) { a.visible = o.visible = vis; if (!vis) return; const m = p0.clone().lerp(p1, .5); m.y -= sag; const c = new THREE.QuadraticBezierCurve3(p0, m, p1); a.geometry.dispose(); o.geometry.dispose(); a.geometry = new THREE.TubeGeometry(c, 28, r, 6); o.geometry = new THREE.TubeGeometry(c, 28, r * 1.7, 6); } }; }
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function dropY(t, t0, y0 = 1.95) { const d = clamp((t - t0) / .26); const after = t - t0 - .26; return y0 + (1 - d) * (1 - d) * 2.8 + (after > 0 ? Math.abs(Math.sin(after * 16)) * .12 * Math.exp(-after * 7) : 0); }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
function paw(g, x, y, s) { g.beginPath(); g.ellipse(x, y, 20 * s, 16 * s, 0, 0, 7); g.fill(); [[-20, -22], [-7, -30], [7, -30], [20, -22]].forEach(([dx, dy]) => { g.beginPath(); g.arc(x + dx * s, y + dy * s, 7 * s, 0, 7); g.fill(); }); }
function jarArt(g, w, h, t, kind, pop) { if (pop <= 0) return; const s = pop < 1 ? 1 + .25 * Math.sin(pop * Math.PI) * (1 - pop) + (pop - 1) * 0 : 1; g.save(); g.translate(w / 2, h * .58); g.scale(s * Math.min(1, pop * 1.5), s * Math.min(1, pop * 1.5)); g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = 'rgba(214,242,255,.55)'; g.beginPath(); g.roundRect(-140, -170, 280, 340, 60); g.fill();
  if (kind === 'paws') { const gl = g.createRadialGradient(0, 0, 0, 0, 0, 150); gl.addColorStop(0, 'rgba(170,240,255,.6)'); gl.addColorStop(1, 'rgba(170,240,255,0)'); g.fillStyle = gl; g.fillRect(-140, -170, 280, 340); for (let i = 0; i < 5; i++) { const u = (t * .55 + i / 5) % 1; g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#e6fbff'; paw(g, Math.sin(i * 2.3 + t) * 50, 120 - u * 250, .9 + (i % 2) * .3); } g.globalAlpha = 1; }
  if (kind === 'beard') { g.fillStyle = '#8a4a22'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-100, -70); g.quadraticCurveTo(0, -30, 100, -70); for (let k = 0; k <= 8; k++) { const x = 100 - k * 25; g.lineTo(x, 60 + (k % 2) * 34 + Math.sin(t * 4 + k) * 6); } g.closePath(); g.fill(); g.stroke(); g.strokeStyle = '#5a2c10'; g.lineWidth = 5; for (let k = -2; k <= 2; k++) { g.beginPath(); g.arc(k * 34, 10, 16, 0, 4); g.stroke(); } g.fillStyle = '#ff8ab0'; g.beginPath(); g.arc(70, -48, 14, 0, 7); g.fill(); g.stroke(); }
  if (kind === 'fish') { const y = Math.sin(t * 3) * 14; g.fillStyle = '#ff8a2e'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(-10, 40 + y, 80, 52, 0, 0, 7); g.fill(); g.stroke(); tri(g, [60, 40 + y], [120, 0 + y + Math.sin(t * 9) * 10], [120, 80 + y - Math.sin(t * 9) * 10]); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-48, 28 + y, 15, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(-52, 28 + y, 6, 0, 7); g.fill(); g.beginPath(); g.ellipse(-86, 50 + y, 9, 12, 0, 0, 7); g.stroke();
    for (let i = 0; i < 4; i++) { const u = (t * .9 + i / 4) % 1; g.globalAlpha = 1 - u * .6; g.fillStyle = 'rgba(255,255,255,.7)'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(-90 + Math.sin(u * 7) * 10, 30 + y - u * 190, 10 + u * 10, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }
  g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(-140, -170, 280, 340, 60); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 10; g.beginPath(); g.moveTo(-100, -120); g.lineTo(-100, 90); g.stroke();
  g.fillStyle = '#b07a44'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-80, -222, 160, 62, 14); g.fill(); g.stroke(); g.restore();
  if (pop < .3) { g.globalAlpha = 1 - pop / .3; for (let k = 0; k < 6; k++) star(g, w / 2 + Math.cos(k) * 170, h * .5 + Math.sin(k) * 200, 30); g.globalAlpha = 1; } }
function jar(b, kind, h, t0) { const bb = new Bill(b.scene, 400, 560, h, (g, w, hh, t) => jarArt(g, w, hh, t, kind, clamp((t - t0) / .35)), { center: true, order: 4 }); b.bills.push(bb); return bb; }
function mountainArt(g, hands, t, k) { if (k < .02) return; const x = (hands[0][0] + hands[1][0]) / 2, y = Math.min(hands[0][1], hands[1][1]) - 10; g.save(); g.translate(x, y); g.scale(1.25, 1.25); g.lineJoin = 'round'; g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 12; for (let i = 0; i < 6; i++) { const rx = -90 + i * 36; g.beginPath(); g.moveTo(rx, 0); g.quadraticCurveTo(rx + Math.sin(t * 6 + i) * 20, 60 * k + 30, rx + (i - 2.5) * 12, (90 + (i % 3) * 30) * k + 10); g.stroke(); } g.strokeStyle = '#8a5a30'; g.lineWidth = 6; for (let i = 0; i < 6; i++) { const rx = -90 + i * 36; g.beginPath(); g.moveTo(rx, 0); g.quadraticCurveTo(rx + Math.sin(t * 6 + i) * 20, 60 * k + 30, rx + (i - 2.5) * 12, (90 + (i % 3) * 30) * k + 10); g.stroke(); }
  g.fillStyle = '#8a92a6'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(-130, 0); g.lineTo(-40, -190); g.lineTo(0, -140); g.lineTo(50, -230); g.lineTo(140, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(20, -175); g.lineTo(50, -230); g.lineTo(82, -165); g.lineTo(64, -178); g.lineTo(50, -160); g.lineTo(36, -180); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#6a5a3a'; for (let i = 0; i < 4; i++) { const u = (t * 1.6 + i / 4) % 1; g.globalAlpha = (1 - u) * k; g.beginPath(); g.arc(-60 + i * 40, 20 + u * 160, 10, 0, 7); g.fill(); } g.globalAlpha = 1; g.restore(); }
function catArt(g, w, h, t) { const ph = t * 7.5, by = 300 + Math.sin(ph * 2) * 4; g.lineJoin = 'round'; g.lineCap = 'round'; const O = '#f0a04a', OD = '#c8742a', CR = '#fff0d8';
  g.strokeStyle = INK; g.lineWidth = 34; const tail = () => { g.beginPath(); g.moveTo(190, by - 10); g.bezierCurveTo(90, by - 40, 60 + Math.sin(t * 3) * 20, by - 200, 130, by - 230); g.stroke(); }; tail(); g.strokeStyle = O; g.lineWidth = 22; tail();
  [[240, 0], [300, Math.PI], [430, Math.PI], [490, 0]].forEach(([x, off]) => { const lift = Math.max(0, Math.sin(ph + off)) * 48; const fx = x + 20 + Math.cos(ph + off) * 14, fy = 445 - lift; g.strokeStyle = INK; g.lineWidth = 30; g.beginPath(); g.moveTo(x, by + 40); g.quadraticCurveTo(x + 24, by + 90 - lift * .5, fx, fy); g.stroke(); g.strokeStyle = O; g.lineWidth = 19; g.stroke(); g.fillStyle = CR; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(fx + 6, fy + 4, 17, 10, 0, 0, 7); g.fill(); g.stroke(); });
  g.beginPath(); g.ellipse(360, by, 175, 88, 0, 0, 7); inkFill(g, O, 8); g.save(); g.beginPath(); g.ellipse(360, by, 171, 84, 0, 0, 7); g.clip(); g.fillStyle = CR; g.beginPath(); g.ellipse(380, by + 70, 120, 40, 0, 0, 7); g.fill(); g.strokeStyle = OD; g.lineWidth = 14; [280, 340, 400].forEach(x => { g.beginPath(); g.moveTo(x, by - 90); g.quadraticCurveTo(x + 14, by - 40, x, by - 10); g.stroke(); }); g.restore();
  const hx = 545, hy = by - 95; [-1, 1].forEach(s => { tri(g, [hx + s * 30 - 30, hy - 60], [hx + s * 62, hy - 120], [hx + s * 78, hy - 30]); inkFill(g, O, 6); });
  g.beginPath(); g.ellipse(hx, hy, 92, 80, 0, 0, 7); inkFill(g, O, 8); g.fillStyle = CR; g.beginPath(); g.ellipse(hx + 6, hy + 34, 50, 32, 0, 0, 7); g.fill();
  const lk = Math.sin(t * 2.2) * 9; [-1, 1].forEach(s => { const x = hx + s * 36, y = hy - 12; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 20, 22, 0, 0, 7); g.fill(); g.fillStyle = '#5ac85a'; g.beginPath(); g.arc(x + lk, y + 2, 12, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.ellipse(x + lk, y + 2, 4, 10, 0, 0, 7); g.fill(); g.save(); g.beginPath(); g.ellipse(x, y, 20, 22, 0, 0, 7); g.clip(); g.fillStyle = O; g.fillRect(x - 22, y - 24, 44, 20); g.restore(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, 20, 22, 0, 0, 7); g.stroke(); });
  g.fillStyle = '#e8607a'; tri(g, [hx - 4, hy + 18], [hx + 16, hy + 18], [hx + 6, hy + 30]); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 14, hy + 42); g.quadraticCurveTo(hx - 4, hy + 52, hx + 6, hy + 40); g.quadraticCurveTo(hx + 16, hy + 52, hx + 26, hy + 42); g.stroke();
  g.lineWidth = 3; [-1, 1].forEach(s => [0, 12].forEach(d => { g.beginPath(); g.moveTo(hx + s * 40, hy + 30 + d); g.lineTo(hx + s * 100, hy + 22 + d * 1.6); g.stroke(); })); }
function dangleRibbon(g, w, h, t) { const pts = []; for (let k = 0; k <= 20; k++) { const u = k / 20; pts.push([w / 2 + Math.sin(u * 5 + t * 3) * 60 * u, 20 + u * (h - 60)]); } ribbonPath(g, pts, t, 1.1); }

function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); x.hH = h; const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const BROKKR = (s, h = 2.6) => mk(s, cosBrokkr, '#7a4a26', h);
const EITRI = (s, h = 2.6) => mk(s, cosEitri, '#c9c2b4', h);
const THOR = (s, h = 3.5) => mk(s, cosThor, '#c8462a', h);
const ODIN = (s, h = 3.5) => mk(s, cosOdin, '#d8d2c6', h);
const tyrIn = (extra = {}) => ({ armR: ARM_A, armLen: ARM_L, armL: .3, look: 1, bob: 0, ...extra });

// ---------- shots (20 shots in 27.3 s) ----------
const E = 27.3;
const shots = [
  // 1 HOOK: Tyr's whole arm is in a giant wolf's mouth; the wolf side-eyes him; dolly in
  { t0: 0, t1: 1.55, name: 'hook: hand in the wolf', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'isle', [[0, [.05, 1.85, 6.3], [0, 1.45, 0]], [1.55, [-.05, 1.7, 5.2], [-.05, 1.45, 0]]], { margin: 2.1 });
    const ty = TYR(b.scene); at(ty.mesh, -1.0, 0, .3); b.heroes.push(ty);
    const w = wolfForTyr(b, -1.0, .3, () => ({ expr: 'smug', look: -1, bindType: 'ribbon', bind: 1, open: .3 }));
    fgRel(b, c, 'rock', -1, 2.6, .16, 1.2, 7, { reach: .2 });
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05); shafts(b, c, 0xd8c8ff, 2, 8, .12);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); w.redraw(t); animFg(b, t); ty.pose(tyrIn({ expr: 'worried', sweat: true })); };
    return b; } },
  // 2 PULL-OUT REVEAL: close on Tyr's face, he turns to us and gives a thumbs-up: on purpose
  { t0: 1.55, t1: 3.0, name: 'on purpose', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'isleSide', [[0, [-.9, 2.25, 4.3], [-.95, 2.15, 0]], [1.45, [-.15, 2.0, 6.6], [-.05, 1.6, 0]]], { margin: 2.4 });
    const ty = TYR(b.scene); at(ty.mesh, -1.0, 0, .3); b.heroes.push(ty);
    const w = wolfForTyr(b, -1.0, .3, (t) => ({ expr: t > .9 ? 'shock' : 'smug', look: -1, bindType: 'ribbon', bind: 1, open: .3 }));
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); w.redraw(t); const th = t > .55; ty.pose(tyrIn({ expr: th ? 'happy' : 'worried', sweat: !th, thumb: th, armL: th ? 2.55 : .3, armLen: ARM_L, look: th ? 0 : 1, lookY: th ? .2 : 0 })); };
    return b; } },
  // 3 TILT UP from the paws to the face: Fenrir, enormous, wagging; tiny Thor gapes up at him
  { t0: 3.0, t1: 4.25, name: 'the wolf was fenrir', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'yardLow', [[0, [0, .85, 6.8], [0, .8, -1]], [1.25, [0, .95, 6.9], [0, 3.6, -1]]], { fov: 52, margin: 2.3 });
    const w = wolf(b, 5.2, 'front', () => ({ expr: 'grin', wag: 7, look: -.4, lookY: .6 }), .35, 0, -1.2);
    const th = THOR(b.scene); at(th.mesh, -1.05, 0, .9); b.heroes.push(th);
    motes(b, 'dust', [-3, 3, 0, 5, -3, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); w.redraw(t); th.pose({ expr: 'shock', item: 'mjolnir', armR: .4, armL: .3, look: 1, lookY: -1, lean: -.08, bob: 0 }); };
    return b; } },
  // 4 DUTCH DOLLY into Odin's face: he gulps; Fenrir peeks round the pillar licking his lips
  { t0: 4.25, t1: 5.9, name: 'he would eat odin', motionAmt: .15, dutch: .1, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [.5, 2.1, 6.6], [.3, 1.95, 0]], [1.65, [-.15, 2.35, 4.1], [-.35, 2.25, 0]]], { margin: 2.3 });
    const od = ODIN(b.scene); at(od.mesh, -.4, 0, .4); b.heroes.push(od);
    const w = wolf(b, 4.8, 'front', () => ({ expr: 'grin', lick: true, look: -1, lookY: .3, wag: 6 }), 1.85, 0, -1.4);
    const gp = burst(b, 'GULP!', '#ffd23f', -.65, 3.75, .7, .42, -.12, 460);
    motes(b, 'embers', [-3, 3, 0, 4, -3, 2]);
    finish(b, HALLF); ground(b, HALLF, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); w.redraw(t); showAt(gp, t, 1.15); od.pose({ expr: 'shock', armR: .3, armL: .3, look: 1, lookY: 0, headDx: t > 1.1 ? Math.sin(t * 40) * 5 : 0, bob: 0 }); };
    return b; } },
  // 5 WHIP: Thor and Tyr chain him up... the wolf flexes: SNAP!
  { t0: 5.9, t1: 7.5, name: 'chained him snap', motionAmt: .2, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'yard', [[0, [.25, 2.0, 7.4], [0, 2.0, -.6]], [1.6, [-.15, 2.15, 6.5], [0, 2.15, -.6]]], { fov: 52, margin: 2.2 });
    let gt = 0; const SN = 1.25;
    const w = wolf(b, 4.4, 'front', () => ({ expr: gt < SN ? 'smug' : 'grin', bindType: 'chain', bind: ss(0, .7, gt) * 1.0 + .01, snap: gt > SN ? gt - SN : null, wag: 5, look: 0 }), 0, 0, -.9);
    const th = THOR(b.scene); at(th.mesh, -1.25, 0, .8); b.heroes.push(th);
    const ty = TYR(b.scene); at(ty.mesh, 1.25, 0, .8); b.heroes.push(ty);
    const rp = [rope(b, .04), rope(b, .04)];
    const sn = burst(b, 'SNAP!', '#ffd23f', 0, 3.3, .2, .72, -.1, 520);
    motes(b, 'dust', [-3, 3, 0, 5, -3, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); w.redraw(t); showAt(sn, t, SN); const after = t > SN;
      th.pose({ expr: after ? 'shock' : 'determined', armR: after ? 2.6 : 1.5, armL: .3, armLen: 140, look: 1, lean: after ? -.16 : -.08, bob: 0 });
      ty.pose({ expr: after ? 'shock' : 'determined', armL: after ? 2.6 : 1.5, armR: .3, armLen: 140, look: -1, lean: after ? .16 : .08, bob: 0 });
      rp[0].set(handW(th, 1), w.pt(380, 860), .15, !after); rp[1].set(handW(ty, -1), w.pt(820, 860), .15, !after); };
    return b; } },
  // 6 SPEED RAMP: a far bigger chain; hold... he puffs his chest: SNAP! (camera rushes in)
  { t0: 7.5, t1: 8.8, name: 'bigger chain snap', motionAmt: .1, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'yard', [[0, [1.4, 3.5, 7.6], [.1, 2.0, -.8]], [.72, [1.35, 3.45, 7.5], [.1, 2.0, -.8]], [1.3, [.6, 2.7, 5.9], [0, 2.3, -.8]]], { fov: 52, margin: 2.5 });
    let gt = 0; const SN = .87;
    const w = wolf(b, 4.4, 'front', () => ({ expr: gt < SN ? 'strain' : 'grin', strain: gt > .4 && gt < SN, bindType: 'big', bind: 1, snap: gt > SN ? gt - SN : null, look: 1, lookY: -.4 }), 0, 0, -.8);
    const th = THOR(b.scene); at(th.mesh, -1.2, 0, .8); b.heroes.push(th);
    const sn = burst(b, 'SNAP!!', '#ff5a5a', .2, 3.5, .3, .8, .1, 560);
    motes(b, 'dust', [-3, 3, 0, 5, -3, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); w.redraw(t); showAt(sn, t, SN); th.pose({ expr: t > SN ? 'shock' : 'smug', item: 'mjolnir', armR: .4, armL: t > SN ? 2.7 : .3, look: 1, lookY: -.6, lean: t > SN ? -.12 : 0, bob: 0 }); };
    return b; } },
  // 7 PUSH IN: deep in the mountain, a dwarf proudly holds up a glowing ribbon; his partner's eyes go dreamy
  { t0: 8.8, t1: 10.15, name: 'dwarves made a ribbon', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forge', [[0, [.3, 1.65, 6.2], [.1, 1.5, 0]], [1.35, [.05, 1.6, 4.7], [0, 1.65, 0]]], { margin: 2.2 });
    const ei = EITRI(b.scene); at(ei.mesh, -.35, 0, .4); b.heroes.push(ei);
    const br = BROKKR(b.scene); at(br.mesh, .8, 0, .1); b.heroes.push(br);
    motes(b, 'sparkle', [-2, 2, .5, 3.5, -1, 2]); motes(b, 'embers', [-3, 3, 0, 4, -3, 1]);
    finish(b, FORGE); ground(b, FORGE, .1); shafts(b, c, 0xffd0a0, 2, 7, .14);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); ei.pose({ expr: 'happy', armL: 1.45, armR: 1.45, armLen: 150, prop2: ribbonProp, look: 1, bob: .5 }); br.pose({ expr: 'dreamy', armL: .3, armR: .3, look: -1, lookY: -.5, bob: .4 }); };
    return b; } },
  // 8 INSERT on the workbench: a jar of glowing cat footsteps pops in
  { t0: 10.15, t1: 11.2, name: 'insert: cat footsteps', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'bench', [[0, [0, 2.2, 6.6], [0, 2.1, 0]], [1.05, [.05, 2.05, 5.6], [0, 2.0, 0]]], { margin: 2.0 });
    const j = jar(b, 'paws', 2.5, .05); const ck = burst(b, 'CLINK!', '#e6fbff', .75, 3.3, .3, .4, .12, 460);
    motes(b, 'sparkle', [-2, 2, 1, 4, 0, 3]);
    finish(b, 0xffffff);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); at(j.mesh, 0, dropY(t, .05), 0); j.mesh.rotation.z = (1 - clamp((t - .05) / .26)) * .3; j.redraw(t); showAt(ck, t, .31, .9); };
    return b; } },
  // 9 SIDE TRUCK along the bench: a jar with a woman's beard, then a fish blowing its breath
  { t0: 11.2, t1: 12.95, name: 'insert: beard + fish breath', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'bench', [[0, [-.75, 2.15, 6.1], [-.65, 2.05, 0]], [1.75, [.75, 2.15, 6.1], [.65, 2.05, 0]]], { margin: 2.5 });
    const j1 = jar(b, 'beard', 2.0, .02), j2 = jar(b, 'fish', 2.0, .88); const k1 = burst(b, 'CLINK!', '#e6fbff', -.6, 3.25, .3, .36, -.12, 460), k2 = burst(b, 'CLONK!', '#e6fbff', .75, 3.25, .3, .36, .12, 460);
    motes(b, 'sparkle', [-3, 3, 1, 4, 0, 3]);
    finish(b, 0xffffff);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); at(j1.mesh, -.68, dropY(t, .02), 0); at(j2.mesh, .68, dropY(t, .88), 0); j1.mesh.visible = t > .02; j2.mesh.visible = t > .88; j1.redraw(t); j2.redraw(t); showAt(k1, t, .28, .85); showAt(k2, t, 1.14, 1.7); };
    return b; } },
  // 10 CRANE UP: a dwarf heaves a whole little mountain out of the floor, roots dangling: POP!
  { t0: 12.95, t1: 14.2, name: 'roots of a mountain', motionAmt: .2, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forge', [[0, [-.6, 1.25, 5.8], [-.2, 1.3, 0]], [1.25, [.1, 2.3, 6.3], [0, 2.0, 0]]], { margin: 2.4 });
    const br = BROKKR(b.scene); at(br.mesh, 0, 0, .4); b.heroes.push(br);
    const ei = EITRI(b.scene); at(ei.mesh, 1.0, 0, .1); b.heroes.push(ei);
    const pp = burst(b, 'POP!', '#ffd23f', -.7, 3.4, .6, .55, -.12, 440);
    const mt = new Bill(b.scene, 600, 600, 1.5, (g, w, h, tt) => mountainArt(g, [[w / 2, h - 170], [w / 2, h - 170]], tt, 1), { order: 4 }); b.bills.push(mt);
    motes(b, 'embers', [-3, 3, 0, 4, -3, 1]); motes(b, 'dust', [-1, 1, 0, 2, 0, 1]);
    finish(b, FORGE); ground(b, FORGE, .1);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(pp, t, .45, 1.1); const up = ss(.35, .6, t);
      br.pose({ expr: t < .45 ? 'squeeze' : 'happy', armL: lerp(.25, 2.75, up), armR: lerp(.25, 2.75, up), armLen: 120, lean: t < .45 ? Math.sin(t * 30) * .03 : 0, bob: 0 });
      mt.mesh.visible = up > .02; at(mt.mesh, br.mesh.position.x + .02, lerp(.6, 2.02, up), br.mesh.position.z + .05); mt.mesh.scale.setScalar(lerp(.5, 1, up)); mt.redraw(t);
      ei.pose({ expr: t > .5 ? 'shock' : 'worried', armL: .3, armR: t > .5 ? 2.4 : .3, look: -1, lookY: -.6, bob: 0 }); };
    return b; } },
  // 11 LOW SIDE TRUCK: a cat tiptoes right past a Viking with a lantern; he hears nothing
  { t0: 14.2, t1: 15.8, name: 'cats walk silently', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'longhouse', [[0, [-1.0, 1.05, 5.2], [-.9, 1.0, 0]], [1.6, [.6, 1.05, 5.2], [.6, 1.0, 0]]], { margin: 2.4 });
    const cat = new Bill(b.scene, 700, 500, 1.15, catArt, { order: 4 }); b.bills.push(cat);
    const vk = VIK(b.scene); at(vk.mesh, .85, 0, -.6); b.heroes.push(vk);
    const sh = softShadow(b.scene, .45, .6);
    const dots = burst(b, '...', '#ffffff', 0, 0, 0, .4, 0, 360), q = burst(b, '?', '#ffd23f', .2, 2.85, -.5, .6, .12, 260);
    motes(b, 'embers', [-3, 3, 0, 3, -3, 1]); motes(b, 'dust', [-3, 3, 0, 3, -2, 2]);
    finish(b, HOME); ground(b, HOME, .12);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const x = lerp(-2.0, 1.25, t / 1.6); at(cat.mesh, x, 0, .9); cat.redraw(t); sh.position.set(x, .02, .9); at(dots.mesh, x + .35, 1.45, .9); showAt(dots, t, .2); showAt(q, t, .7);
      vk.pose({ expr: 'worried', lantern: true, armR: 2.3, armL: .3, armLen: 130, look: (Math.sin(t * 3) > 0 ? 1 : -1), lookY: -.2, bob: .3 }); };
    return b; } },
  // 12 DOLLY INTO THE FACE: Fenrir sniffs the dangling ribbon and narrows his eyes
  { t0: 15.8, t1: 17.15, name: 'smelled a trick', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'isle', [[0, [-.3, 2.4, 6.6], [0, 2.4, -.6]], [1.35, [-.15, 2.65, 4.0], [0, 2.65, -.6]]], { margin: 2.2 });
    const w = wolf(b, 4.4, 'front', () => ({ expr: 'sus', sniff: true, look: -.6, lookY: .4 }), 0, 0, -.6);
    const rb = new Bill(b.scene, 400, 1000, 2.4, dangleRibbon, { center: true, order: 5 }); at(rb.mesh, -.75, 3.3, .6); b.bills.push(rb);
    const sf = burst(b, 'SNIFF', '#ffffff', .9, 3.6, .2, .36, .12, 460);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); w.redraw(t); rb.redraw(t); rb.mesh.position.y = 3.3 + Math.sin(t * 2) * .06; showAt(sf, t, .25, 1.1); };
    return b; } },
  // 13 REVERSE ARC: "Fine." Fenrir, smug, talking; Thor beside him looks worried
  { t0: 17.15, t1: 18.3, name: 'fine', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'isleRev', [[0, [-1.0, 2.3, 6.4], [.2, 2.35, -.6]], [1.15, [-.2, 2.35, 6.0], [.2, 2.45, -.6]]], { margin: 2.3 });
    let gt = 0; const w = wolf(b, 4.4, 'front', () => ({ expr: 'smug', talk: true, gt: 17.15 + gt, look: -.3 }), .35, 0, -.6);
    const th = THOR(b.scene); at(th.mesh, -1.05, 0, .9); b.heroes.push(th);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); w.redraw(t); th.pose({ expr: 'worried', item: 'mjolnir', armR: .4, armL: .3, look: 1, lookY: -.6, bob: 0 }); };
    return b; } },
  // 14 LOW ANGLE PUSH-THROUGH: "...someone puts a hand in my mouth." The jaws gape; we rush toward the teeth
  { t0: 18.3, t1: 19.7, name: 'hand in my mouth', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'isleLow', [[0, [0, .9, 7.2], [0, 2.9, -.6]], [1.0, [0, 1.0, 6.5], [0, 3.0, -.6]], [1.4, [0, 1.75, 4.5], [0, 2.75, -.6]]], { fov: 52, margin: 2.4 });
    let gt = 0; const w = wolf(b, 4.4, 'front', () => ({ expr: 'grin', open: gt > .95 ? .95 : .25, talk: gt < .95, gt: 18.3 + gt, look: 0, lookY: .5 }), 0, 0, -.6);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); w.redraw(t); };
    return b; } },
  // 15 SIDE TRUCK: every god whips his hands behind his back, one after another
  { t0: 19.7, t1: 21.0, name: 'every god hid his hands', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'isleSide', [[0, [-1.0, 2.0, 6.1], [-.9, 1.85, 0]], [1.3, [.9, 2.0, 6.1], [.8, 1.85, 0]]], { margin: 2.4 });
    const gods = [[THOR, -1.3, .3], [ODIN, 0, .1], [FREYJA, 1.25, .3]].map(([F, x, z]) => { const h = F(b.scene); at(h.mesh, x, 0, z); b.heroes.push(h); return h; });
    const np = burst(b, 'NOPE!', '#ffd23f', .1, 4.05, .1, .5, -.1, 480);
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(np, t, .55);
      gods.forEach((h, i) => { const k = ss(.1 + i * .22, .28 + i * .22, t); h.pose({ expr: k > .5 ? 'smug' : 'shock', item: i === 0 && k < .5 ? 'mjolnir' : null, armL: lerp(2.3, -.05, k), armR: lerp(2.3, -.05, k), armLen: lerp(140, 20, k), look: k > .5 ? (i % 2 ? 1 : -1) : 0, lookY: k > .5 ? -.6 : 0, bob: 0, lean: k > .5 ? -.05 : 0 }); }); };
    return b; } },
  // 16 LOW ANGLE HERO: except Tyr. He steps up and raises his hand; Odin and Freyja gasp behind
  { t0: 21.0, t1: 22.25, name: 'except tyr', motionAmt: .2, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'isleLow', [[0, [.25, 1.05, 6.2], [0, 2.2, 0]], [1.25, [.1, 1.15, 5.1], [0, 2.3, 0]]], { fov: 52, margin: 2.2 });
    const ty = TYR(b.scene); b.heroes.push(ty);
    const od = ODIN(b.scene); at(od.mesh, -1.35, 0, -.9); b.heroes.push(od);
    const fr = FREYJA(b.scene); at(fr.mesh, 1.35, 0, -.9); b.heroes.push(fr);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05); shafts(b, c, 0xd8c8ff, 2, 8, .14);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); at(ty.mesh, 0, 0, lerp(-.3, .5, ss(0, .45, t)));
      ty.pose({ expr: 'determined', walk: t < .45 ? 1 : 0, armR: t > .5 ? 2.75 : .4, armL: .3, armLen: 135, look: 0, lookY: -.2, bob: .3 });
      [od, fr].forEach((h, i) => h.pose({ expr: t > .55 ? 'shock' : 'smug', armL: .3, armR: .3, armLen: 20, look: i ? -1 : 1, bob: 0 })); };
    return b; } },
  // 17 HIGH CRANE: from above, the glowing ribbon winds tight around the wolf; Tyr's hand is in its mouth
  { t0: 22.25, t1: 23.45, name: 'ribbon tightened', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'isleHigh', [[0, [-.05, 5.4, 5.0], [0, .8, -.1]], [1.2, [0, 4.8, 4.4], [0, .9, -.1]]], { fov: 52, margin: 2.4 });
    const ty = TYR(b.scene); at(ty.mesh, -1.0, 0, .3); b.heroes.push(ty);
    let gt = 0; const w = wolfForTyr(b, -1.0, .3, () => ({ expr: 'sus', look: -1, bindType: 'ribbon', bind: ss(0, .9, gt) + .01, tight: ss(.6, 1.1, gt), open: .3 }));
    motes(b, 'sparkle', [-3, 3, 0, 3, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); w.redraw(t); ty.pose(tyrIn({ expr: 'worried', sweat: true })); };
    return b; } },
  // 18 DUTCH LOW ANGLE: Fenrir heaves and thrashes; the ribbon only bites tighter: TWANG!
  { t0: 23.45, t1: 24.65, name: 'pulled it held', motionAmt: .2, dutch: .14, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'isleLow', [[0, [.35, .8, 7.3], [.1, 3.45, -.6]], [1.2, [-.1, .85, 6.7], [.1, 3.55, -.6]]], { fov: 52, margin: 2.4 });
    let gt = 0; const w = wolf(b, 4.4, 'front', () => ({ expr: gt > .97 ? 'shock' : 'strain', strain: gt < .97, push: gt < .97, bindType: 'ribbon', bind: 1, tight: 1, look: 0, earDrop: gt > .97 }), .1, 0, -.6);
    const tw = burst(b, 'TWANG!', '#ffe9a0', -.4, 4.2, -.4, .6, -.12, 520);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 2]); motes(b, 'dust', [-3, 3, 0, 2, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); w.redraw(t); w.mesh.rotation.z = t < .97 ? Math.sin(t * 11) * .05 : 0; showAt(tw, t, .97); };
    return b; } },
  // 19 SIDE TRUCK: the gods double over laughing
  { t0: 24.65, t1: 25.85, name: 'the gods laughed', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'isleRev', [[0, [-.4, 1.35, 7.5], [0, 1.9, 0]], [1.2, [.3, 1.4, 6.9], [0, 1.95, 0]]], { margin: 2.4 });
    const gods = [[THOR, -.95, .45], [ODIN, .05, -.25], [FREYJA, .95, .4]].map(([F, x, z]) => { const h = F(b.scene); at(h.mesh, x, 0, z); b.heroes.push(h); return h; });
    const ha = [0, 1, 2].map(i => burst(b, ['HA!', 'HAHA!', 'HA!'][i], '#ffd23f', [-.95, .05, .95][i], [3.75, 4.05, 3.6][i], .5, .4, (i - 1) * .25, 400));
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); ha.forEach((h, i) => showAt(h, t, .1 + i * .15));
      gods.forEach((h, i) => h.pose({ expr: 'happy', item: i === 0 ? 'mjolnir' : null, armL: 2.2 + Math.sin(t * 12 + i) * .25, armR: .5, armLen: 120, lean: Math.sin(t * 9 + i * 2) * .1, look: i === 1 ? 0 : (i ? -1 : 1), bob: 1.6 })); };
    return b; } },
  // 20 FINALE ARC: CHOMP. Tyr pulls back a bandaged stump and stares at us; Fenrir chews, very pleased
  { t0: 25.85, t1: E, name: 'finale: except tyr', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'isle', [[0, [-.6, 1.9, 5.7], [-.25, 1.5, 0]], [.45, [-.4, 1.9, 5.6], [-.25, 1.55, 0]], [1.45, [.55, 2.05, 5.0], [-.55, 1.85, 0]]], { margin: 2.4 });
    const ty = TYR(b.scene); at(ty.mesh, -1.0, 0, .3); b.heroes.push(ty);
    let gt = 0; const CH = .08;
    const w = wolfForTyr(b, -1.0, .3, () => ({ expr: gt < CH ? 'smug' : gt < .35 ? 'chomp' : 'chew', chew: gt > .35, look: -1, bindType: 'ribbon', bind: 1, tight: 1, open: gt < CH ? .3 : 0 }));
    const ch = burst(b, 'CHOMP!', '#ff5a5a', -.3, 2.55, .9, .55, -.12, 520);
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, DUSK); ground(b, DUSK, .05); shafts(b, c, 0xd8c8ff, 2, 8, .12);
    b.update = (t) => { gt = t; FILM.tiltBills = false; c(b.camera, t); w.redraw(t); showAt(ch, t, CH, .75); const out = t > .2;
      const th = t > .78; ty.pose(out ? { expr: t < .5 ? 'shock' : 'sad', thumb: th, armL: th ? 2.55 : .3, stump: true, armR: lerp(1.25, 2.35, ss(.2, .4, t)), armLen: 120, look: t < .5 ? 1 : 0, lookY: 0, bob: 0, headDx: t < .5 ? Math.sin(t * 40) * 4 : 0 } : tyrIn({ expr: 'shock' })); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[2.38, .9], [5.41, .9], [7.15, .88], [8.37, .86], [10.37, .93], [15.24, .92], [16.75, .9], [19.26, .9], [21.69, .88], [24.42, .9], [25.93, .9], [26.38, .91]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 is the hook image; no fade at the end, so the last line loops into the first
buildFilm(shots, E);
const ISL = [0.25, 0.3, '255,170,110', 0.18, 1], DAYK = [0.75, 0.08, '255,240,205', 0.18, 0], HALLK = [0.2, 0.5, '255,160,80', 0.24, 1], FORGK = [0.45, 0.55, '255,150,70', 0.26, 1], HOMEK = [0.5, 0.6, '255,170,90', 0.22, 1];
const LOOKS = shots.map((s, i) => [2, 4, 5].includes(i) ? DAYK : i === 3 ? HALLK : [6, 7, 8, 9].includes(i) ? FORGK : i === 10 ? HOMEK : ISL);
FILM.post = looksPost(shots, LOOKS, (g, t) => { [7.15, 8.37, 25.93].forEach(p => { if (t > p && t < p + .2) { const f = 1 - ss(p, p + .2, t); g.fillStyle = `rgba(255,255,255,${f * .3})`; g.fillRect(0, 0, W, H); } }); });
ready();
