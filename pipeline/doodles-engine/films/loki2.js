// Loki's lips sewn shut (Snorri, Skaldskaparmal 35): Loki bets his head that Brokkr and Eitri can't top the Ivaldi treasures,
// turns into a fly and bites Brokkr (hand, neck, eyelid), the bellows stop, so Mjolnir's handle comes out short; the gods judge the
// hammer best; Loki: "my head, but not my neck"; Brokkr stitches Loki's lips together with an awl.
// V11 look via kit11.js (helpers copied unchanged from films/thor11.js). Fast pace (Dec 23 rule): ~31 s, 102 words, ~201 wpm.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, onPlate, WARM, COOL, SUN, DAY, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['forge', 'forgeLow', 'forgeHigh', 'forgeSide', 'forgeRev', 'anvil', 'hall', 'hallLow', 'hallRev'].map(k => [k, `/plates/loki/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/loki.words.json')).json();
VO.env = await (await fetch('/data/loki.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', GRN = '#3f8a3a', GRND = '#2a5e28', IRON = '#6f7a86', LEATH = '#8a5a30', THREAD = '#7a4a22';
const FORGE = 0xffc89a, HALL = 0xfff0d0;

// ---------- props ----------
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
function sewnMouth(g, hx, hy, k = 1) { if (k <= 0) return; g.save(); g.translate(hx + 2, hy + 92); g.scale(1.75, 1.75); const mx = 0, my = 0;
  g.fillStyle = SKIN; g.beginPath(); g.ellipse(mx, my, 50, 30, 0, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(mx - 40, my); g.quadraticCurveTo(mx, my + 6, mx + 40, my - 2); g.stroke();
  const n = Math.ceil(6 * clamp(k)); g.strokeStyle = THREAD; g.lineWidth = 6;
  for (let i = 0; i < n; i++) { const x = mx - 32 + i * 13; g.beginPath(); g.moveTo(x - 6, my - 14); g.lineTo(x + 6, my + 14); g.moveTo(x + 6, my - 14); g.lineTo(x - 6, my + 14); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 2; for (let i = 0; i < n; i++) { const x = mx - 32 + i * 13; g.beginPath(); g.arc(x, my, 15, -.3, .3); g.stroke(); } g.restore(); }

// ---------- costumes ----------
const cosLoki = { body: GRN, sleeve: GRN, sleeveFrac: .85, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#3a2a1e', pant: '#2a3a28', pantFrac: .9,
  back(g, cx, t) { g.fillStyle = GRND; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 10; g.beginPath(); g.moveTo(cx - 110, 590); g.lineTo(cx + 110, 590); g.lineTo(cx + 170 + w, 960); g.quadraticCurveTo(cx, 985, cx - 170 + w, 960); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = GRN; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = GRND; g.beginPath(); g.moveTo(cx - 90, cy - 160); g.lineTo(cx, cy - 40); g.lineTo(cx + 90, cy - 160); g.fill(); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 60, 280, 26);
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy + 73, 26, 18, 0, 0, 7); g.stroke(); g.fillStyle = GRND; g.beginPath(); g.arc(cx + 8, cy + 70, 5, 0, 7); g.fill(); },
  head(g, hx, hy, t, st) { // flame-red spiky hair tufts on top (no helmet)
    g.fillStyle = '#d8582a'; g.strokeStyle = INK; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); g.moveTo(hx - 120, hy - 70);
    [[-130, -150], [-90, -130], [-80, -215], [-35, -160], [0, -245], [35, -160], [85, -210], [90, -130], [135, -150], [120, -70]].forEach(([x, y], i) => g.lineTo(hx + x + Math.sin(t * 4 + i) * 3, hy + y)); g.quadraticCurveTo(hx, hy - 150, hx - 120, hy - 70); g.fill(); g.stroke();
    if (st.sewn != null) sewnMouth(g, hx, hy, st.sewn);
    if (st.sweat) { g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const y = hy - 60 + ((t * 2) % 1) * 60; g.beginPath(); g.moveTo(hx + 130, y - 22); g.quadraticCurveTo(hx + 146, y, hx + 130, y + 10); g.quadraticCurveTo(hx + 114, y, hx + 130, y - 22); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.item === 'spear') spear(g, x, y, .55); },
};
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
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const LOKI = (s, h = 3.3) => mk(s, cosLoki, '#d8582a', h);
const BROKKR = (s, h = 2.6) => mk(s, cosBrokkr, '#7a4a26', h);
const EITRI = (s, h = 2.6) => mk(s, cosEitri, '#c9c2b4', h);
const THOR = (s, h = 3.5) => mk(s, cosThor, '#c8462a', h);
const ODIN = (s, h = 3.5) => mk(s, cosOdin, '#d8d2c6', h);

// ---------- art bills ----------
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
// the Loki fly: green body, buzzing wings, a tuft of red hair and a sly grin
function flyArt(g, w, h, t) { const cx = w / 2, cy = h / 2 + Math.sin(t * 9) * 8; g.lineJoin = 'round';
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(cx - 90 - k * 26, cy - 10 + k * 14); g.lineTo(cx - 130 - k * 30, cy - 10 + k * 14); g.stroke(); }
  const fl = Math.sin(t * 70) * .5 + .5; g.fillStyle = 'rgba(220,240,255,.75)'; g.strokeStyle = INK; g.lineWidth = 4; [-1, 1].forEach(s => { g.save(); g.translate(cx - 10, cy - 30); g.rotate(s * (.5 + fl * .5) - .2); g.beginPath(); g.ellipse(s * 10, -46, 26, 54, 0, 0, 7); g.fill(); g.stroke(); g.restore(); });
  g.fillStyle = GRN; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(cx - 20, cy + 10, 52, 34, 0, 0, 7); g.fill(); g.stroke(); g.strokeStyle = GRND; g.lineWidth = 5; [-40, -20, 0].forEach(x => { g.beginPath(); g.moveTo(cx + x, cy - 18); g.lineTo(cx + x, cy + 38); g.stroke(); });
  g.fillStyle = GRN; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(cx + 40, cy, 34, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#d8582a'; g.beginPath(); g.moveTo(cx + 20, cy - 26); g.lineTo(cx + 30, cy - 56); g.lineTo(cx + 42, cy - 32); g.lineTo(cx + 56, cy - 58); g.lineTo(cx + 60, cy - 26); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#fff'; [[cx + 34, cy - 4], [cx + 56, cy - 4]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); g.lineWidth = 3; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x + 3, y + 1, 5, 0, 7); g.fill(); g.fillStyle = '#fff'; });
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + 34, cy + 16); g.quadraticCurveTo(cx + 50, cy + 24, cx + 64, cy + 10); g.stroke();
  g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(cx - 30 + k * 18, cy + 40); g.lineTo(cx - 40 + k * 18, cy + 64); g.stroke(); } }
function fly(b, h = .5) { const f = new Bill(b.scene, 360, 260, h, flyArt, { center: true, order: 6 }); b.bills.push(f); return f; }
function poofArt(g, w, h, t) { const k = ss(0, .35, t), a = 1 - ss(.25, .7, t); g.globalAlpha = a; g.fillStyle = '#eef8e4'; g.beginPath(); g.arc(w / 2, h / 2, 60 + k * 150, 0, 7); g.fill(); for (let i = 0; i < 9; i++) { const ang = i / 9 * Math.PI * 2, r = 60 + k * 150; g.fillStyle = i % 2 ? '#d8f0c8' : '#ffffff'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(w / 2 + Math.cos(ang) * r, h / 2 + Math.sin(ang) * r, 60 + k * 40, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }
function sparkles(g, w, h, t) { for (let i = 0; i < 7; i++) { const u = (t * .9 + i / 7) % 1, x = 60 + (i * 113) % (w - 120), y = 60 + (i * 171) % (h - 120); g.save(); g.translate(x, y); g.rotate(u * 3); g.globalAlpha = Math.sin(u * Math.PI); g.fillStyle = '#fff6b0'; g.beginPath(); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.moveTo(0, -34); g.lineTo(8, 0); g.lineTo(0, 34); } g.fill(); g.restore(); } g.globalAlpha = 1; }
function shipArt(g, w, h) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(30, h * .55); g.quadraticCurveTo(w / 2, h * .95, w - 30, h * .55); g.lineTo(w - 70, h * .62); g.lineTo(70, h * .62); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(30, h * .55); g.quadraticCurveTo(10, h * .3, 50, h * .25); g.stroke(); g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2, h * .6); g.lineTo(w / 2, 30); g.stroke(); g.fillStyle = '#f4ead0'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2 + 6, 40); g.quadraticCurveTo(w - 80, h * .3, w / 2 + 6, h * .5); g.closePath(); g.fill(); g.stroke(); }
function hairArt(g, w, h, t) { g.lineCap = 'round'; for (let i = 0; i < 12; i++) { g.strokeStyle = INK; g.lineWidth = 16; const x = 40 + i * (w - 80) / 11; g.beginPath(); g.moveTo(w / 2, 30); g.quadraticCurveTo(x + Math.sin(t * 3 + i) * 10, h * .5, x, h - 30); g.stroke(); g.strokeStyle = i % 2 ? '#ffd23f' : '#f2b02e'; g.lineWidth = 9; g.stroke(); } }
function stitchArt(g, w, h, t) { g.strokeStyle = THREAD; g.lineWidth = 8; g.lineCap = 'round'; const u = (t * 2.2) % 1; g.beginPath(); g.moveTo(20, h * .7); g.bezierCurveTo(w * .3, h * (.2 + u * .4), w * .6, h * .9, w - 20, h * .3); g.stroke(); }

// ---------- shots (20 shots in 31.1 s; cuts every 1.24-2.4 s) ----------
const E = 31.1;
const shots = [
  // 1 HOOK: Loki with his lips stitched shut, the dwarf beside him grinning with the awl; dolly into Loki's face
  { t0: 0, t1: 2.4, name: 'hook: lips sewn', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forge', [[0, [.1, 2.2, 4.3], [.1, 2.12, 0]], [1.3, [.12, 2.2, 4.5], [.12, 2.1, 0]], [2.4, [0, 2.2, 6.0], [0, 1.95, 0]]], { margin: 2.2 });
    const l = LOKI(b.scene); at(l.mesh, 0, 0, .3); b.heroes.push(l);
    const br = BROKKR(b.scene); at(br.mesh, 1.15, 0, -.1); b.heroes.push(br);
    const ei = EITRI(b.scene); at(ei.mesh, -1.15, 0, -.3); b.heroes.push(ei);
    const mm = burst(b, 'MMPH!', '#ffd23f', -.55, 3.3, .6, .5, -.12, 520); const th0 = new Bill(b.scene, 400, 200, .55, stitchArt, { center: true, order: 6, depthWrite: false }); at(th0.mesh, .62, 1.78, .55); b.bills.push(th0);
    fgRel(b, c, 'candles', -1, 2.4, .2, 1.2, 7, { anim: true, reach: .26, at: 2.3 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, FORGE); ground(b, FORGE, .05); shafts(b, c, 0xffb070, 2, 7, .16);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); showAt(mm, t, 1.0);
      th0.redraw(t); th0.mesh.visible = t < 1.75; l.pose({ expr: 'shock', sewn: lerp(.35, 1, ss(0, 1.7, t)), armL: 2.3 + Math.sin(t * 9) * .15, armR: 2.3 + Math.sin(t * 9 + 1) * .15, armLen: 130, look: 0, lean: Math.sin(t * 7) * .03 });
      br.pose({ expr: 'happy', item: 'awl', armR: 1.4, armL: .3, look: -1 }); ei.pose({ expr: 'happy', armL: 2.2 + Math.sin(t * 10) * .2, armR: .4, lean: Math.sin(t * 11) * .06, look: 1 }); };
    return b; } },
  // 2 SIDE TRUCK: the bet. Loki taps his own head; Brokkr shakes on it
  { t0: 2.4, t1: 4.15, name: 'bet his own head', motionAmt: .25, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forgeRev', [[0, [-1.3, 2.1, 6.6], [-.6, 1.7, 0]], [1.75, [.9, 2.05, 6.2], [.1, 1.7, 0]]], { margin: 2.3 });
    const l = LOKI(b.scene); at(l.mesh, -.55, 0, .2); b.heroes.push(l);
    const br = BROKKR(b.scene); at(br.mesh, .85, 0, .2); b.heroes.push(br);
    const bet = burst(b, 'DEAL!', '#ffd23f', .2, 3.7, .3, .5, .1, 520);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, 0xfff0e0); ground(b, 0xfff0e0, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(bet, t, 1.4);
      l.pose({ expr: 'smug', armL: t < 1.3 ? 2.85 : .8, armLen: t < 1.3 ? 120 : 140, armR: t > 1.2 ? 1.45 : .4, look: 1, talking: false });
      br.pose({ expr: 'determined', armL: t > 1.2 ? 1.45 : .4, armR: .3, look: -1 }); };
    return b; } },
  // 3 LOW ANGLE: Loki shows off the treasures he already has: the golden spear, golden hair and the folding ship
  { t0: 4.15, t1: 5.4, name: 'low angle: his treasures', motionAmt: .3, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'forge', [[0, [.4, .8, 5.8], [0, 2.0, 0]], [1.25, [-.3, .85, 5.1], [0, 2.1, 0]]], { fov: 54, margin: 2.1 });
    const l = LOKI(b.scene); at(l.mesh, 0, 0, 0); b.heroes.push(l);
    const ship = new Bill(b.scene, 500, 400, 1.0, shipArt, { order: 3 }); at(ship.mesh, .95, .05, -.2); b.bills.push(ship);
    const hair = new Bill(b.scene, 400, 500, 1.0, hairArt, { order: 3 }); at(hair.mesh, -.95, .05, -.2); b.bills.push(hair);
    const sp = new Bill(b.scene, 500, 600, 2.6, sparkles, { center: true, order: 4, depthWrite: false }); at(sp.mesh, 0, 1.8, .6); b.bills.push(sp);
    motes(b, 'embers', [-3, 3, 0, 7, -2, 4]);
    finish(b, FORGE); ground(b, FORGE, .05);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); sp.redraw(t); hair.redraw(t); l.pose({ expr: 'smug', item: 'spear', armR: .5, armL: 1.3, look: 0, bob: .5 }); };
    return b; } },
  // 4 CRANE DOWN: the two dwarf brothers at the forge, rolling up their sleeves
  { t0: 5.4, t1: 6.6, name: 'crane down: two dwarves', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forgeSide', [[0, [-.5, 1.7, 5.6], [-.05, 1.45, 0]], [1.2, [.25, 1.7, 4.7], [0, 1.5, 0]]], { margin: 2.3 }); const pf = burst(b, 'PFFT!', '#ffd23f', 0, 2.95, .4, .5, -.1, 520);
    const br = BROKKR(b.scene); at(br.mesh, -.7, 0, .3); b.heroes.push(br);
    const ei = EITRI(b.scene); at(ei.mesh, .7, 0, .3); b.heroes.push(ei);
    motes(b, 'embers', [-3, 3, 0, 6, -3, 3]);
    finish(b, FORGE); ground(b, FORGE, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(pf, t, .45); br.pose({ expr: t > .4 ? 'happy' : 'smug', armL: 1.2, armR: 1.2, armLen: 110, look: 1, lean: t > .4 ? Math.sin(t * 13) * .06 : 0 });
      ei.pose({ expr: t > .4 ? 'happy' : 'smug', item: 'hammer', hAng: -.3 + Math.sin(t * 6) * .2, armR: 1.6, armL: .4, look: -1, lean: t > .4 ? Math.sin(t * 13 + 1) * .06 : 0 }); };
    return b; } },
  // 5 PULL-OUT: POOF, Loki shrinks into a fly
  { t0: 6.6, t1: 8.45, name: 'loki turns into a fly', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forge', [[0, [.1, 2.2, 5.8], [0, 1.9, 0]], [1.85, [-.2, 2.1, 7.4], [0, 1.7, 0]]], { margin: 2.3 });
    const l = LOKI(b.scene); at(l.mesh, 0, 0, .3); b.heroes.push(l);
    const pf = new Bill(b.scene, 700, 700, 3.4, poofArt, { center: true, order: 7, depthWrite: false }); at(pf.mesh, 0, 1.7, .6); b.bills.push(pf);
    const f = fly(b, 1.15);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, FORGE); ground(b, FORGE, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const T = 1.0; pf.redraw(t - T); pf.mesh.visible = t > T && t < T + .8; l.mesh.visible = t < T + .12;
      l.pose({ expr: 'smug', armL: 2.6, armR: 2.6, armLen: 120, look: 0, lean: Math.sin(t * 20) * .02 * ss(.6, 1, t) });
      f.mesh.visible = t > T + .1; f.redraw(t); const u = clamp((t - T - .1) / .8); at(f.mesh, Math.sin(t * 5) * .5 * u, 1.8 + u * .9 + Math.sin(t * 7) * .1, .6); };
    return b; } },
  // 6 SIDE VIEW: Brokkr pumps the giant bellows; the fly zips in from the left
  { t0: 8.45, t1: 10.3, name: 'side: the bellows dwarf', motionAmt: .25, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forgeSide', [[0, [-1.0, 1.9, 6.4], [-.4, 1.5, 0]], [1.85, [.6, 1.9, 5.7], [.3, 1.5, 0]]], { margin: 2.3 });
    const br = BROKKR(b.scene); at(br.mesh, .2, 0, .3); b.heroes.push(br);
    const f = fly(b, .95);
    fgRel(b, c, 'candles', -1, 2.4, .18, 1.2, 7, { anim: true, reach: .25 }); motes(b, 'embers', [-4, 4, 0, 6, -3, 4]);
    finish(b, FORGE); ground(b, FORGE, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); f.redraw(t); const u = ss(.2, 1.6, t); at(f.mesh, lerp(-2.6, .55, u) + Math.sin(t * 9) * .08, 2.3 + Math.sin(t * 6) * .25 - u * .2, .5);
      const pump = Math.sin(t * 7); br.pose({ expr: 'determined', item: 'bellows', armR: 1.3 + pump * .35, armL: 1.1 + pump * .35, armLen: 130, look: -1, lean: pump * .04, talking: false }); };
    return b; } },
  // 7 CLOSER: bite on the hand (OUCH!), bite on the neck (OW!) and he keeps pumping
  { t0: 10.3, t1: 11.88, name: 'hand, neck', motionAmt: .2, dutch: .1, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'forgeSide', [[0, [.6, 1.9, 5.4], [.3, 1.55, 0]], [1.58, [.4, 1.85, 4.7], [.25, 1.6, 0]]], { fov: 48, margin: 2.1, blur: 3 });
    const br = BROKKR(b.scene); at(br.mesh, .2, 0, .3); b.heroes.push(br);
    const f = fly(b, .85);
    const o1 = burst(b, 'OUCH!', '#ff7a3a', .65, 2.65, .4, .4, .12, 520), o2 = burst(b, 'OW!', '#ff7a3a', -.45, 2.85, .4, .4, -.15, 400);
    motes(b, 'embers', [-3, 3, 0, 5, -2, 4]);
    finish(b, FORGE); ground(b, FORGE, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); f.redraw(t); showAt(o1, t, .5); showAt(o2, t, 1.15);
      const hand = t < 1.0; at(f.mesh, hand ? .95 + Math.sin(t * 20) * .05 : .7 + Math.sin(t * 20) * .04, hand ? 1.5 : 2.15, .55);
      const pump = Math.sin(t * 7); br.pose({ expr: (t > .5 && t < .9) || t > 1.15 ? 'squeeze' : 'determined', item: 'bellows', bite: t > .5, bump: t > 1.15, armR: 1.3 + pump * .3, armL: 1.1 + pump * .3, armLen: 130, look: 1, lean: pump * .04 }); };
    return b; } },
  // 8 DOLLY IN: the fly lands on his eyelid; it swells up
  { t0: 11.88, t1: 13.12, name: 'eyelid', motionAmt: .2, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'forge', [[0, [.1, 1.95, 5.6], [0, 1.85, 0]], [1.24, [.05, 1.9, 4.45], [0, 1.85, 0]]], { fov: 46, margin: 2.0, blur: 5 });
    const br = BROKKR(b.scene); at(br.mesh, 0, 0, .3); b.heroes.push(br);
    const f = fly(b, .75);
    const ex = burst(b, '!!!', '#ff7a3a', .45, 2.7, .45, .38, .12, 360);
    motes(b, 'embers', [-2, 2, 0, 5, -1, 3]);
    finish(b, FORGE); ground(b, FORGE, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); f.redraw(t); const land = ss(.1, .6, t); at(f.mesh, lerp(.9, -.22, land), lerp(2.6, 2.12, land) + Math.sin(t * 14) * .03 * (1 - land), .7); f.mesh.visible = t < .95; showAt(ex, t, .85);
      br.pose({ expr: t > .8 ? 'squeeze' : 'worried', swell: ss(.8, 1.0, t), bump: true, item: 'bellows', armR: 1.3, armL: 1.1, armLen: 130, look: -1, lookY: -1 }); };
    return b; } },
  // 9 SPEED RAMP: he lets go of the bellows to swat his face; the fire sputters; his brother at the anvil panics
  { t0: 13.12, t1: 15.1, name: 'the bellows stopped', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'forge', [[0, [-.6, 2.2, 7.2], [-.2, 1.6, 0]], [.6, [-.6, 2.2, 7.1], [-.2, 1.6, 0]], [1.98, [.3, 2.1, 6.0], [.1, 1.6, 0]]], { margin: 2.2 });
    const br = BROKKR(b.scene); at(br.mesh, -.8, 0, .3); b.heroes.push(br);
    const ei = EITRI(b.scene); at(ei.mesh, .9, 0, .1); b.heroes.push(ei);
    const sec = burst(b, '1 SEC!', '#ffd23f', .0, 3.3, .3, .5, -.08, 560);
    fgRel(b, c, 'candles', 1, 2.5, .2, 1.3, 7, { anim: true, reach: .3 }); motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, FORGE); ground(b, FORGE, .12);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); showAt(sec, t, 1.2);
      const swat = t > .5; br.pose({ expr: 'squeeze', swell: 1, bump: true, item: swat ? 'none' : 'bellows', armL: swat ? 2.7 + Math.sin(t * 16) * .2 : 1.1, armR: swat ? 2.5 + Math.sin(t * 16 + 1) * .2 : 1.3, armLen: swat ? 120 : 130, lean: swat ? Math.sin(t * 13) * .05 : 0, look: 0 });
      ei.pose({ expr: t > .8 ? 'shock' : 'determined', item: 'hammer', hAng: t > .8 ? .4 : -.3 + Math.sin(t * 8) * .3, armR: 1.6, armL: t > .8 ? 2.5 : .4, look: -1, headDx: t > .8 && t < 1.05 ? Math.sin(t * 60) * 14 : 0 }); };
    return b; } },
  // 10 TOP-DOWN INSERT: the finished hammer on the anvil, with its stubby little handle
  { t0: 15.1, t1: 16.3, name: 'insert: the hammer', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'anvil', [[0, [0, 2.0, 7.6], [0, 2.0, 0]], [1.2, [.15, 2.0, 6.3], [.1, 2.0, 0]]], { margin: 1.8, from: 'start' });
    const hm = new Bill(b.scene, 400, 400, 2.2, (g, w, h) => mjolnir(g, w / 2, h * .62, 1.25, -.25), { center: true, order: 4 }); b.bills.push(hm);
    const sp = new Bill(b.scene, 500, 600, 2.6, sparkles, { center: true, order: 5, depthWrite: false }); b.bills.push(sp);
    finish(b, FORGE);
    at(hm.mesh, -.2, 2.2, 1.6); at(sp.mesh, -.2, 2.3, 1.7);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); sp.redraw(t); };
    return b; } },
  // 11 LOW ANGLE in Asgard: Thor holds it up proudly; snap zoom on "short"
  { t0: 16.3, t1: 17.25, name: 'thor short handle', motionAmt: .3, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'hallLow', [[0, [.4, .8, 5.6], [0, 2.4, 0]], [.95, [0, .85, 5.0], [0, 2.5, 0]]], { fov: 54, margin: 2.1 });
    const th = THOR(b.scene); at(th.mesh, 0, 0, 0); b.heroes.push(th);
    const sh = burst(b, 'SHORT!', '#ffd23f', .9, 2.1, .4, .42, .12, 560);
    motes(b, 'sparkle', [-3, 3, 0, 7, -2, 4]);
    finish(b, HALL); ground(b, HALL, 0); shafts(b, c, 0xfff0c0, 3, 7, .2);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); showAt(sh, t, .35); th.pose({ expr: 'happy', item: 'mjolnir', hAng: .1, armR: 2.6, armLen: 130, armL: .4, look: 0, lookY: -1 }); };
    return b; } },
  // 12 CRANE DOWN: the gods judge it the best treasure; Odin nods, Thor raises it, the hall cheers
  { t0: 17.25, t1: 18.4, name: 'gods judge it best', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [.3, 4.6, 9.6], [.3, 2.3, -1]], [1.15, [.4, 2.4, 7.6], [.4, 1.9, 0]]], { margin: 2.3 });
    const od = ODIN(b.scene); at(od.mesh, .4, 0, -.3); b.heroes.push(od);
    const th = THOR(b.scene); at(th.mesh, 1.75, 0, .1); b.heroes.push(th);
    const br = BROKKR(b.scene); at(br.mesh, -.9, 0, .4); b.heroes.push(br);
    const best = burst(b, 'BEST!', '#ffd23f', .5, 4.3, -.2, .55, -.1, 520);
    motes(b, 'sparkle', [-4, 4, 0, 6, -3, 4]);
    finish(b, HALL); ground(b, HALL, 0); shafts(b, c, 0xfff6d0, 2, 8, .2);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(best, t, .5); od.pose({ expr: 'smug', armR: .5, armL: 1.6 + Math.sin(t * 6) * .15, look: -1 });
      th.pose({ expr: 'happy', item: 'mjolnir', armR: 2.6, armLen: 130, armL: 2.2, look: -1, bob: 1.5 }); br.pose({ expr: 'happy', armL: 2.6, armR: 2.6, armLen: 120, look: 1, lean: Math.sin(t * 9) * .05 }); };
    return b; } },
  // 13 REACTION: Loki's double-take
  { t0: 18.4, t1: 19.45, name: 'loki double-take', motionAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'hallRev', [[0, [.2, 2.25, 6.6], [0, 2.0, 0]], [1.05, [.1, 2.2, 5.7], [0, 2.0, 0]]], { fov: 48, margin: 2.1, blur: 3 });
    const l = LOKI(b.scene); at(l.mesh, 0, 0, .3); b.heroes.push(l);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 4]);
    finish(b, HALL); ground(b, HALL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const dt = t > .35; l.pose({ expr: dt ? 'shock' : 'smug', armL: .4, armR: .4, look: dt ? 1 : 0, headDx: dt && t < .6 ? Math.sin(t * 60) * 14 : 0 }); };
    return b; } },
  // 14 DOLLY IN: "Loki lost." He gulps and sweats
  { t0: 19.45, t1: 20.9, name: 'loki lost', motionAmt: .2, dutch: -.1, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'hallRev', [[0, [-.1, 2.2, 6.0], [0, 2.0, 0]], [1.45, [-.05, 2.15, 4.8], [0, 2.05, 0]]], { fov: 46, margin: 2.0, blur: 5 });
    const l = LOKI(b.scene); at(l.mesh, 0, 0, .3); b.heroes.push(l);
    const gp = burst(b, 'GULP', '#9fe0ff', .8, 3.0, .45, .4, .12, 460);
    motes(b, 'dust', [-2, 2, 0, 5, -1, 3]);
    finish(b, HALL); ground(b, HALL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(gp, t, .7); l.pose({ expr: 'worried', sweat: true, armL: .3, armR: .3, look: 1, lookY: .5 }); };
    return b; } },
  // 15 LOW ANGLE: the dwarf grabs a knife; it glints
  { t0: 20.9, t1: 22.3, name: 'grabbed a knife', motionAmt: .25, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'hallLow', [[0, [-.3, .6, 4.6], [0, 1.7, 0]], [1.4, [.3, .65, 4.2], [0, 1.85, 0]]], { fov: 54, margin: 2.1 });
    const br = BROKKR(b.scene); at(br.mesh, 0, 0, 0); b.heroes.push(br);
    const sg = burst(b, 'SHING!', '#ffffff', .9, 2.9, .3, .42, .1, 520);
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 3]);
    finish(b, HALL); ground(b, HALL, 0); shafts(b, c, 0xfff0c0, 2, 6, .2);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); showAt(sg, t, .55); br.pose({ expr: 'determined', item: 'knife', glint: ss(.5, .7, t) * (1 - ss(.9, 1.3, t)), armR: lerp(.6, 2.5, ss(.2, .55, t)), armLen: 125, armL: .4, look: 0 }); };
    return b; } },
  // 16 TWO-SHOT side truck: "Fine, take my head," Loki said, palms up
  { t0: 22.3, t1: 23.75, name: 'fine take my head', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [-1.2, 2.1, 6.4], [-.3, 1.7, 0]], [1.45, [.6, 2.05, 6.0], [.3, 1.7, 0]]], { margin: 2.3 });
    const l = LOKI(b.scene); at(l.mesh, -.5, 0, .3); b.heroes.push(l);
    const br = BROKKR(b.scene); at(br.mesh, .95, 0, .3); b.heroes.push(br);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, HALL); ground(b, HALL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); l.pose({ expr: 'smug', talking: t < 1.2, armL: 1.5, armR: 1.5, armLen: 120, look: 1 }); br.pose({ expr: 'determined', item: 'knife', armR: 2.3, armLen: 125, armL: .4, look: -1 }); };
    return b; } },
  // 17 DUTCH CLOSE: "But you can't touch my neck." Loki points at his neck; snap zoom on "neck"
  { t0: 23.75, t1: 25.25, name: 'not my neck', motionAmt: .2, dutch: .12, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 46 });
    const c = P(b, 'hallRev', [[0, [.2, 2.15, 5.9], [0, 1.85, 0]], [1.5, [.1, 2.1, 4.9], [0, 1.9, 0]]], { fov: 46, margin: 2.0, blur: 4 });
    const l = LOKI(b.scene); at(l.mesh, 0, 0, .3); b.heroes.push(l);
    const nk = burst(b, 'NECK!', '#ffd23f', -.55, 3.0, .45, .38, -.12, 500);
    motes(b, 'dust', [-2, 2, 0, 5, -1, 3]);
    finish(b, HALL); ground(b, HALL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(nk, t, 1.15); l.pose({ expr: 'smug', talking: true, armL: 2.95, armR: .3, armLen: 98, look: 0, lean: -.03 }); };
    return b; } },
  // 18 OVER-THE-SHOULDER: the dwarf is stumped, knife hovering; Thor laughs behind
  { t0: 25.25, t1: 26.7, name: 'no neck no cutting', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [1.6, 2.0, 6.0], [-.2, 1.7, 0]], [1.45, [1.2, 2.0, 5.4], [-.3, 1.65, 0]]], { margin: 2.2 });
    const br = BROKKR(b.scene); at(br.mesh, -.1, 0, .3); b.heroes.push(br);
    const th = THOR(b.scene); at(th.mesh, -1.5, 0, -1.2); b.heroes.push(th);
    const q = burst(b, '?', '#ffd23f', -.05, 3.05, .6, .8, .12, 300);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 4]);
    finish(b, HALL); ground(b, HALL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(q, t, .25); br.pose({ expr: 'worried', item: 'knife', armR: 1.6 + Math.sin(t * 5) * .2, armL: 2.9, armLen: 112, look: 1, lookY: -.5 });
      th.pose({ expr: 'happy', item: 'mjolnir', armR: .4, armL: 2.2 + Math.sin(t * 10) * .2, lean: Math.sin(t * 11) * .06, look: 1 }); };
    return b; } },
  // 19 PUSH-THROUGH: so he grabs an awl and thread instead, grinning; rush into his face
  { t0: 26.7, t1: 28.73, name: 'awl instead', motionAmt: .2, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'hallLow', [[0, [.3, 1.4, 6.0], [0, 1.75, 0]], [1.6, [.15, 1.55, 5.0], [0, 1.8, 0]], [2.03, [0, 1.75, 3.7], [0, 1.85, 0]]], { fov: 48, margin: 2.3, blur: 3 });
    const br = BROKKR(b.scene); at(br.mesh, 0, 0, .3); b.heroes.push(br);
    const sp = new Bill(b.scene, 500, 600, 1.4, sparkles, { center: true, order: 5, depthWrite: false }); at(sp.mesh, .55, 1.6, .5); b.bills.push(sp);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 4]);
    finish(b, HALL); ground(b, HALL, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); sp.redraw(t); sp.mesh.visible = t > .9; br.pose({ expr: t > .9 ? 'smug' : 'worried', item: t > .9 ? 'awl' : 'knife', armR: t > .9 ? 2.1 : 1.4, armLen: 125, armL: .4, look: 0 }); };
    return b; } },
  // 20 FINALE ARC: stitch by stitch Loki's lips are sewn shut; Thor and Odin laugh (ends on the hook image, so it loops)
  { t0: 28.73, t1: E, name: 'finale: stitched shut', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hallRev', [[0, [-1.2, 2.2, 6.9], [0, 1.9, 0]], [1.1, [-.3, 2.2, 5.6], [0, 2.0, 0]], [2.37, [.1, 2.2, 4.4], [.05, 2.1, 0]]], { margin: 2.4 });
    const l = LOKI(b.scene); at(l.mesh, 0, 0, .3); b.heroes.push(l);
    const br = BROKKR(b.scene); at(br.mesh, 1.05, 0, .3); b.heroes.push(br);
    const th = THOR(b.scene); at(th.mesh, -1.2, 0, -.5); b.heroes.push(th);
        const st = new Bill(b.scene, 400, 200, .7, stitchArt, { center: true, order: 5, depthWrite: false }); at(st.mesh, .55, 2.25, .45); b.bills.push(st);
    const ha = [0, 1].map(i => burst(b, 'HA!', '#ffd23f', [-1.0, 1.0][i], [3.85, 3.0][i], [-.5, .3][i], .45, (i - .5) * .4, 360));
    motes(b, 'sparkle', [-4, 4, 0, 5, -3, 4]);
    finish(b, HALL); ground(b, HALL, 0); shafts(b, c, 0xfff6d0, 2, 7, .18);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); st.redraw(t); st.mesh.visible = t > .3 && t < 1.7; const k = ss(.3, 1.6, t);
      l.pose({ expr: k > .5 ? 'shock' : 'worried', sewn: k, armL: .3, armR: .3, look: 1, lean: Math.sin(t * 6) * .02 });
      br.pose({ expr: 'smug', item: 'awl', armR: 2.3 + Math.sin(t * 12) * .3 * (t < 1.7), armLen: 115, armL: .3, look: -1 });
      ha.forEach((h, i) => showAt(h, t, 1.2 + i * .15)); [th].forEach((v, i) => v.pose({ expr: t > 1.1 ? 'happy' : 'smug', item: i ? 'spear' : 'mjolnir', armL: t > 1.1 ? 2.2 + Math.sin(t * 9 + i) * .2 : .3, armR: .4, lean: t > 1.1 ? Math.sin(t * 10 + i) * .07 : 0, look: 1 })); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[1.75, .93], [3.83, .92], [8.35, .9], [10.83, .92], [11.41, .92], [12.69, .88], [16.62, .9], [20.11, .93], [24.94, .9], [29.74, .9]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 already shows the sewn lips (no fade at the end, so the Short loops)
buildFilm(shots, E);
const LOOKS = [[0.2, 0.25, '255,170,90', 0.24, 1], [0.8, 0.15, '255,226,190', 0.2, 0], [0.5, 0.3, '255,170,90', 0.24, 1], [0.3, 0.3, '255,170,90', 0.22, 1], [0.2, 0.25, '255,170,90', 0.24, 1], [0.8, 0.3, '255,170,90', 0.26, 1], [0.8, 0.3, '255,170,90', 0.26, 1], [0.2, 0.25, '255,170,90', 0.24, 1], [0.2, 0.25, '255,150,80', 0.18, 1], [0.15, 0.1, '255,170,90', 0.2, 1], [0.5, 0.05, '255,240,200', 0.22, 0], [0.5, 0.15, '255,240,200', 0.2, 0], [0.5, 0.2, '255,236,200', 0.18, 0], [0.5, 0.2, '255,236,200', 0.18, 0], [0.5, 0.05, '255,240,200', 0.2, 0], [0.7, 0.15, '255,240,200', 0.2, 0], [0.5, 0.2, '255,236,200', 0.18, 0], [0.7, 0.15, '255,240,200', 0.2, 0], [0.5, 0.05, '255,240,200', 0.2, 0], [0.5, 0.2, '255,236,200', 0.2, 0]];
FILM.post = looksPost(shots, LOOKS);
ready();
