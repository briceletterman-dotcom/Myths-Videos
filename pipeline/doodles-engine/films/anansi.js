// Anansi and the pot of wisdom (Ashanti / Akan folk tale, Ghana): Anansi gathers all the wisdom in the world into one pot to keep
// for himself and decides to hide it at the top of a tall tree. He ties the pot to his front and can't climb. His little son
// (Ntikuma) says "tie it on your back". Realising he doesn't have all the wisdom, Anansi throws the pot down in anger; it smashes
// and the wisdom scatters over the world, so everyone has a little of it.
// V11 look via kit11.js (helpers copied unchanged from films/thor11.js). Fast pace (Dec 23 rule): 29.9 s, 98 words, ~200 wpm.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, onPlate, WARM, COOL, SUN, DAY, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['village', 'villageLow', 'villageHigh', 'villageRev', 'tree', 'treeLow', 'treeSide', 'treeHigh', 'pot', 'vista'].map(k => [k, `/plates/anansi/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/anansi.words.json')).json();
VO.env = await (await fetch('/data/anansi.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', KRED = '#c8322a', KGRN = '#2f8a3a', KYEL = '#f4c22e', KBLK = '#2a1e18', CLAY = '#c8743a', CLAYD = '#8a4a22';
const SUNL = 0xffe2c2, DUSK = 0xffd2b0;

// ---------- props ----------
function bulb(g, x, y, s = 1, glow = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  if (glow > 0) { const gr = g.createRadialGradient(0, -10, 0, 0, -10, 110); gr.addColorStop(0, `rgba(255,240,150,${.75 * glow})`); gr.addColorStop(1, 'rgba(255,220,90,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, -10, 110, 0, 7); g.fill(); }
  g.fillStyle = '#ffe75a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-20, 30); g.bezierCurveTo(-22, 10, -46, -2, -46, -30); g.arc(0, -30, 46, Math.PI, 0); g.bezierCurveTo(46, -2, 22, 10, 20, 30); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-18, -44, 9, 15, -.5, 0, 7); g.fill();
  g.strokeStyle = '#c98a1a'; g.lineWidth = 4; g.beginPath(); g.moveTo(-10, 26); g.lineTo(-8, -18); g.quadraticCurveTo(0, -30, 8, -18); g.lineTo(10, 26); g.stroke();
  g.fillStyle = '#9aa6b2'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(-20, 28, 40, 26, 6); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-20, 41); g.lineTo(20, 41); g.stroke();
  if (glow > .3) { g.strokeStyle = `rgba(255,230,120,${glow})`; g.lineWidth = 6; g.lineCap = 'round'; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + t * 1.5; g.beginPath(); g.moveTo(Math.cos(a) * 62, -30 + Math.sin(a) * 62); g.lineTo(Math.cos(a) * 80, -30 + Math.sin(a) * 80); g.stroke(); } }
  g.restore(); }
// the clay pot of wisdom: n bulbs peek over the rim
function potArt(g, x, y, s = 1, t = 0, n = 5, sq = 0) { g.save(); g.translate(x, y); g.scale(s * (1 + sq * .12), s * (1 - sq * .12)); g.lineJoin = 'round';
  const gr = g.createRadialGradient(0, -120, 0, 0, -120, 220); gr.addColorStop(0, 'rgba(255,236,140,.75)'); gr.addColorStop(1, 'rgba(255,220,90,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, -120, 220, 0, 7); g.fill();
  for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * .34, r = 58 + (i % 2) * 18; bulb(g, Math.sin(a) * r * 1.5, -118 - Math.cos(a) * 34 - (i % 2) * 26 + Math.sin(t * 6 + i) * 4, .62, .7, t); }
  g.fillStyle = CLAY; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(-70, -110); g.bezierCurveTo(-80, -70, -140, -60, -140, 10); g.bezierCurveTo(-140, 90, -80, 120, 0, 120); g.bezierCurveTo(80, 120, 140, 90, 140, 10); g.bezierCurveTo(140, -60, 80, -70, 70, -110); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(0,0,0,.16)'; g.beginPath(); g.ellipse(60, 20, 55, 85, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(-70, -10, 22, 50, -.2, 0, 7); g.fill();
  g.strokeStyle = CLAYD; g.lineWidth = 7; g.beginPath(); for (let k = 0; k <= 10; k++) { const xx = -128 + k * 25.6; g[k ? 'lineTo' : 'moveTo'](xx, k % 2 ? -10 : 18); } g.stroke();
  g.fillStyle = KBLK; [-90, -45, 0, 45, 90].forEach(xx => { g.beginPath(); g.moveTo(xx, 50); g.lineTo(xx + 14, 70); g.lineTo(xx, 90); g.lineTo(xx - 14, 70); g.closePath(); g.fill(); });
  g.fillStyle = shade(CLAY, 1.12); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(0, -112, 84, 22, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#5a2a10'; g.beginPath(); g.ellipse(0, -112, 62, 13, 0, 0, 7); g.fill();
  g.restore(); }
function rope(g, cx, cy, t) { g.strokeStyle = INK; g.lineWidth = 13; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 150, cy - 10); g.quadraticCurveTo(cx, cy + 22, cx + 150, cy - 10); g.stroke(); g.strokeStyle = '#d8b26a'; g.lineWidth = 7; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.moveTo(cx + 40, cy + 10); g.quadraticCurveTo(cx + 60 + Math.sin(t * 8) * 10, cy + 60, cx + 46, cy + 100); g.stroke(); g.strokeStyle = '#d8b26a'; g.lineWidth = 5; g.stroke(); }
function stars(g, hx, hy, t) { for (let i = 0; i < 4; i++) { const a = t * 5 + i * Math.PI / 2, x = hx + Math.cos(a) * 140, y = hy - 170 + Math.sin(a) * 30; g.save(); g.translate(x, y); g.rotate(t * 4); g.fillStyle = '#ffe75a'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 9 : 22, b = k / 10 * Math.PI * 2; g.lineTo(Math.cos(b) * r, Math.sin(b) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); } }
function steam(g, hx, hy, t) { for (let s of [-1, 1]) for (let k = 0; k < 2; k++) { const u = (t * 1.6 + k * .5) % 1; g.globalAlpha = 1 - u; g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(hx + s * (130 + u * 40), hy - 90 - u * 110, 18 + u * 22, 0, 7); g.fill(); g.stroke(); } g.globalAlpha = 1; }

// ---------- costumes ----------
// four extra spider legs on the back (Anansi is a spider); st.legWig = flailing amount
function spiderLegs(g, cx, t, st, col = KBLK, stripe = KYEL) { const wig = st.legWig || 0; g.lineCap = 'round'; g.lineJoin = 'round';
  [[-1, 650, 0], [-1, 735, 1], [1, 650, 2], [1, 735, 3]].forEach(([s, y, i]) => { const w = Math.sin(t * 14 + i * 1.7) * 40 * wig + Math.sin(t * 2 + i) * 6;
    const kx = cx + s * (200 + w * .3), ky = y - 110 + w, fx = cx + s * (250 + w * .4), fy = y + 95 - w * .5;
    const path = () => { g.beginPath(); g.moveTo(cx + s * 80, y); g.quadraticCurveTo(cx + s * 120, ky - 30, kx, ky); g.quadraticCurveTo(kx + s * 50, ky + 60, fx, fy); g.quadraticCurveTo(fx + s * 4, fy + 22, fx - s * 18, fy + 30); };
    g.strokeStyle = INK; g.lineWidth = 30; path(); g.stroke(); g.strokeStyle = col; g.lineWidth = 19; path(); g.stroke();
    [[.5, 0], [.82, 0]].forEach(([u]) => { const x = lerp(kx, fx, u) + s * 10, yy = lerp(ky, fy, u); g.strokeStyle = stripe; g.lineWidth = 19; g.beginPath(); g.moveTo(x - 9, yy - 9); g.lineTo(x + 9, yy + 9); g.stroke(); });
    g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(kx, ky, 15, 0, 7); g.fill(); g.stroke(); }); }
function extraEyes(g, hx, hy) { [-34, 34].forEach(x => { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(hx + x, hy - 118, 15, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(hx + x + 2, hy - 116, 6, 0, 7); g.fill(); }); }
function headExtras(g, hx, hy, t, st) {
  if (st.red) { g.save(); g.globalAlpha = .38 * st.red; g.fillStyle = '#ff3a2a'; g.beginPath(); g.ellipse(hx, hy + 20, 120, 130, 0, 0, 7); g.fill(); g.restore(); steam(g, hx, hy, t); }
  if (st.dizzy) stars(g, hx, hy, t);
  if (st.bulb > 0) { const k = st.bulb, fl = st.flicker ? (Math.sin(t * 40) > -.2 ? 1 : .25) : 1; bulb(g, hx, hy - 205 - (1 - k) * 30, st.bulbS ?? .9 * k, fl, t); } }
const kente = (a, b, c) => (g, cx, cy) => { g.fillStyle = a; g.fillRect(cx - 140, cy - 160, 280, 330); for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? b : c; g.fillRect(cx - 140 + i * 40, cy - 160, 20, 330); }
  for (let j = 0; j < 6; j++) { g.fillStyle = j % 2 ? KBLK : b; g.fillRect(cx - 140, cy - 140 + j * 56, 280, 12); } };
const cosAnansi = { body: KRED, sleeve: KRED, sleeveFrac: .45, leg: SKIN, arm: SKIN, shoe: '#5a3a1e', pant: KBLK, pantFrac: .7,
  back(g, cx, t, st) { spiderLegs(g, cx, t, st); if (st.pot === 'back') potArt(g, cx + 150, 650, .9, t, 5); },
  torso: kente(KRED, KYEL, KGRN),
  overTorso(g, cx, cy, t, st) { if (st.pot === 'belly' || st.pot === 'hug') { potArt(g, cx, cy + 75, .74, t, st.potN ?? 5, st.sq || 0); if (st.pot === 'belly') rope(g, cx, cy + 25, t); } },
  head(g, hx, hy, t, st) { extraEyes(g, hx, hy); headExtras(g, hx, hy, t, st); if (st.pot === 'up') potArt(g, hx, hy - 165, .74, t, 5); },
};
const cosSon = { body: KGRN, sleeve: KGRN, sleeveFrac: .45, leg: SKIN, arm: SKIN, shoe: '#5a3a1e', pant: '#5a3a1e', pantFrac: .6,
  back(g, cx, t, st) { spiderLegs(g, cx, t, st, '#3a2a20', '#7fd36a'); if (st.gourd) { g.fillStyle = '#e0a040'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(cx - 125, 560, 58, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(cx - 125, 480, 30, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#d8b26a'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 180, 600); g.lineTo(cx + 60, 640); g.stroke(); } }, torso: kente(KGRN, KYEL, KRED),
  head(g, hx, hy, t, st) { extraEyes(g, hx, hy); headExtras(g, hx, hy, t, st); },
};
const cosV = (body, a, b, wrap) => ({ body, sleeve: body, sleeveFrac: .5, leg: SKIN, arm: SKIN, shoe: '#5a3a1e', pant: shade(body, .6), pantFrac: .9, torso: kente(body, a, b),
  head(g, hx, hy, t, st) { if (wrap) { g.fillStyle = wrap; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 130, hy - 60); g.bezierCurveTo(hx - 170, hy - 260, hx + 170, hy - 260, hx + 130, hy - 60); g.quadraticCurveTo(hx, hy - 95, hx - 130, hy - 60); g.fill(); g.stroke();
    g.fillStyle = shade(wrap, 1.25); g.beginPath(); g.ellipse(hx + 70, hy - 200, 52, 34, .5, 0, 7); g.fill(); g.stroke(); g.strokeStyle = shade(wrap, .7); g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 110, hy - 120); g.quadraticCurveTo(hx, hy - 160, hx + 100, hy - 110); g.stroke(); }
    headExtras(g, hx, hy, t, st); } });
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const ANANSI = (s, h = 3.3) => mk(s, cosAnansi, '#2a1a12', h);
const SON = (s, h = 2.3) => mk(s, cosSon, '#2a1a12', h);
const V1 = (s, h = 3.2) => mk(s, cosV('#3a64b8', KYEL, '#ffffff', '#f28a1e'), '#2a1a12', h);
const V2 = (s, h = 3.3) => mk(s, cosV('#8a3ab8', GOLD, KGRN, null), '#2a1a12', h);
const V3 = (s, h = 3.1) => mk(s, cosV('#d8582a', '#2f4a8a', KYEL, '#2fa86a'), '#2a1a12', h);

// ---------- art bills ----------
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
function flyBulb(b, h = .45) { const f = new Bill(b.scene, 260, 260, h, (g, w, hh, t) => bulb(g, w / 2, hh / 2 + 10, 1.1, 1, t), { center: true, order: 6, depthWrite: false }); b.bills.push(f); return f; }
function potBill(b, h, n = 5, extra) { const p = new Bill(b.scene, 520, 560, h, (g, w, hh, t, st = {}) => potArt(g, w / 2, hh * .62, 1.25, t, st.n ?? n, st.sq || 0), { center: true, order: 4 }); b.bills.push(p); return p; }
function trunkArt(g, w, h) { g.lineJoin = 'round'; const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#6a3e1e'); gr.addColorStop(.45, '#b8804a'); gr.addColorStop(.75, '#9a6534'); gr.addColorStop(1, '#5a3218'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 12;
  g.beginPath(); g.moveTo(110, 0); g.lineTo(w - 110, 0); g.bezierCurveTo(w - 100, h * .6, w - 90, h * .82, w - 6, h - 6); g.lineTo(6, h - 6); g.bezierCurveTo(90, h * .82, 100, h * .6, 110, 0); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(60,30,10,.55)'; g.lineWidth = 9; for (let k = 0; k < 6; k++) { const x = 170 + k * 52; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 18, h * .3, x - 18, h * .6, x + (x - w / 2) * .4, h - 20); g.stroke(); }
  g.strokeStyle = '#4f8a2a'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(w * .7, 0); g.bezierCurveTo(w * .78, h * .2, w * .6, h * .35, w * .72, h * .5); g.stroke(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.fillStyle = '#6fb83a'; for (let k = 0; k < 6; k++) { const y = h * (.06 + k * .08); g.beginPath(); g.ellipse(w * (.7 + (k % 2 ? .06 : -.04)), y, 26, 14, k, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); } }
function trunk(b, x, z, h = 8) { const tr = new Bill(b.scene, 600, 1800, h, trunkArt, { order: 1 }); at(tr.mesh, x, 0, z); b.bills.push(tr); return tr; }
function crashArt(g, w, h, t) { const k = ss(0, .25, t), a = 1 - ss(.5, 1.1, t); g.globalAlpha = a; g.save(); g.translate(w / 2, h / 2);
  g.fillStyle = '#fff6b0'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); for (let i = 0; i < 24; i++) { const r = (i % 2 ? 120 : 300) * (.4 + k * .6), b = i / 24 * Math.PI * 2; g.lineTo(Math.cos(b) * r, Math.sin(b) * r); } g.closePath(); g.fill(); g.stroke();
  for (let i = 0; i < 9; i++) { const b = i / 9 * Math.PI * 2 + .3, r = 60 + t * 520; g.save(); g.translate(Math.cos(b) * r, Math.sin(b) * r); g.rotate(b + t * 6); g.fillStyle = CLAY; g.beginPath(); g.moveTo(-30, -20); g.lineTo(34, -12); g.lineTo(10, 30); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  g.restore(); g.globalAlpha = 1; }
function shardsArt(g, w, h) { g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 7; [[-150, 20, .3], [-60, 40, -.5], [40, 10, .8], [140, 35, -.2], [-10, -10, 1.6]].forEach(([x, y, r], i) => { g.save(); g.translate(w / 2 + x, h * .7 + y); g.rotate(r);
    g.fillStyle = i % 2 ? CLAY : shade(CLAY, .85); g.beginPath(); g.moveTo(-50, -10); g.quadraticCurveTo(0, -40, 55, -6); g.lineTo(30, 30); g.lineTo(-40, 26); g.closePath(); g.fill(); g.stroke(); g.restore(); }); }
function questionArt(g, w, h, t) { textBurst(g, w, h, t, '?', '#ffffff', .1); }

// ---------- shots (20 shots in 29.9 s; cuts every 1.3-2.0 s) ----------
const E = 29.9;
const LANDS = [];
const shots = [
  // 1 HOOK: Anansi hugs the glowing pot while the bulbs of wisdom fly out of two dazed villagers' heads into it; dolly in
  { t0: 0, t1: 2.2, name: 'hook: stealing the wisdom', motionAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'village', [[0, [.1, 2.0, 5.9], [0, 1.75, 0]], [2.2, [0, 1.95, 4.9], [0, 1.85, 0]]], { margin: 2.1 });
    const a = ANANSI(b.scene); at(a.mesh, 0, 0, .3); b.heroes.push(a);
    const v1 = V1(b.scene); at(v1.mesh, -1.1, 0, -.5); b.heroes.push(v1);
    const v2 = V2(b.scene); at(v2.mesh, 1.15, 0, -.6); b.heroes.push(v2);
    const bl = [0, 1, 2, 3, 4, 5].map(() => flyBulb(b, .78));
    const qa = new Bill(b.scene, 300, 300, .55, questionArt, { center: true, order: 6 }); at(qa.mesh, -1.1, 2.75, -.4); b.bills.push(qa);
    const qb = new Bill(b.scene, 300, 300, .55, questionArt, { center: true, order: 6 }); at(qb.mesh, 1.15, 2.85, -.5); b.bills.push(qb);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 3]); motes(b, 'dust', [-4, 4, 0, 5, -3, 3]);
    finish(b, SUNL); ground(b, SUNL, 0); shafts(b, c, 0xffe0a0, 2, 7, .16);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); qa.redraw(t + .5); qb.redraw(t + .8);
      bl.forEach((f, i) => { const u = (t * .9 + i / 6) % 1, sx = i % 2 ? 1.15 : -1.1, sz = i % 2 ? -.6 : -.5; f.redraw(t); at(f.mesh, lerp(sx, 0, u), lerp(2.1, 1.45, u) + Math.sin(u * Math.PI) * .7, lerp(sz, .6, u)); f.mesh.scale.setScalar(1 - u * .45); });
      a.pose({ expr: 'happy', pot: 'hug', potN: 5, armL: .55, armR: .55, armLen: 118, look: 0, lean: Math.sin(t * 5) * .02 });
      v1.pose({ expr: 'dreamy', armL: .2, armR: .2, look: 1, lean: Math.sin(t * 2) * .04, bob: .4 }); v2.pose({ expr: 'dreamy', armL: .2, armR: .2, look: -1, lean: Math.sin(t * 2 + 1) * .04, bob: .4 }); };
    return b; } },
  // 2 TOP-DOWN INSERT: the pot on the mat, bulbs diving in, the pot squishes: CRAM!
  { t0: 2.2, t1: 3.65, name: 'insert: crammed in one pot', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pot', [[0, [0, 2.0, 7.6], [0, 2.0, 0]], [1.45, [.1, 2.0, 6.3], [.1, 2.0, 0]]], { margin: 1.8, from: 'start' });
    const p = potBill(b, 2.4); at(p.mesh, 0, 1.85, 1.6);
    const bl = [0, 1, 2, 3].map(() => flyBulb(b, .5));
    const cr = burst(b, 'CRAM!', '#ffd23f', .55, 3.25, 1.8, .5, .12, 520);
    motes(b, 'sparkle', [-2, 2, 1, 4, 0, 3]);
    finish(b, SUNL);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(cr, t, .85);
      bl.forEach((f, i) => { const u = clamp((t - i * .2) / .5); f.redraw(t); f.mesh.visible = u > 0 && u < 1; at(f.mesh, lerp([-1.2, 1.1, -.6, .8][i], 0, u), lerp(3.8, 2.6, u), 1.7); f.mesh.scale.setScalar(1 - u * .5); });
      const sq = Math.sin(clamp((t - .8) / .35) * Math.PI) * 1.2; p.redraw(t, { n: 3 + Math.min(4, Math.floor(t / .2)), sq }); };
    return b; } },
  // 3 LOW ANGLE: "all for himself": a villager reaches for it, Anansi yanks it away: MINE!
  { t0: 3.65, t1: 5.15, name: 'low angle: all for himself', motionAmt: .3, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'villageLow', [[0, [.4, .75, 5.6], [0, 2.0, 0]], [1.5, [-.3, .8, 4.9], [0, 2.1, 0]]], { fov: 54, margin: 2.1 });
    const a = ANANSI(b.scene); at(a.mesh, -.2, 0, 0); b.heroes.push(a);
    const v = V3(b.scene); at(v.mesh, 1.05, 0, -.5); b.heroes.push(v);
    const mn = burst(b, 'MINE!', '#ffd23f', -.75, 3.25, .3, .5, -.12, 520);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0); shafts(b, c, 0xffe0a0, 2, 7, .18);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); showAt(mn, t, .5);
      const yank = ss(.35, .55, t); a.pose({ expr: t > .4 ? 'determined' : 'smug', pot: 'hug', armL: .55, armR: .55, armLen: 118, look: 1, lean: -.08 * yank });
      v.pose({ expr: t > .55 ? 'worried' : 'happy', armL: lerp(1.6, .6, yank), armLen: 140, armR: .3, look: -1 }); };
    return b; } },
  // 4 SIDE TRUCK at the giant tree: "Next:" he points up at the top
  { t0: 5.15, t1: 6.05, name: 'points up the tree', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'tree', [[0, [-1.0, 2.0, 6.4], [-.3, 1.9, 0]], [.9, [.5, 2.0, 6.0], [0, 2.0, 0]]], { margin: 2.3 });
    const a = ANANSI(b.scene); at(a.mesh, -.1, 0, .3); b.heroes.push(a);
    motes(b, 'dust', [-4, 4, 0, 6, -3, 3]);
    finish(b, SUNL); ground(b, SUNL, 0); shafts(b, c, 0xffe0a0, 3, 7, .18);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); a.pose({ expr: 'happy', pot: 'hug', armL: .55, armLen: 135, armR: lerp(.6, 2.95, ss(.05, .3, t)), look: 0, lookY: -1, talking: false }); };
    return b; } },
  // 5 POV TILT UP the impossibly tall trunk
  { t0: 6.05, t1: 7.0, name: 'pov: tallest tree', motionAmt: .2, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'treeLow', [[0, [0, -.5, 7.0], [0, -.5, 0]], [.95, [0, 4.0, 7.0], [0, 4.0, 0]]], { fov: 52, margin: 1.25 });
    motes(b, 'sparkle', [-3, 3, 0, 8, -2, 3]);
    finish(b, SUNL);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); };
    return b; } },
  // 6 DOLLY IN: he ties the pot to his belly with a rope: YANK!
  { t0: 7.0, t1: 8.4, name: 'tied to his belly', motionAmt: .25, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'tree', [[0, [.2, 2.1, 6.6], [0, 1.7, 0]], [1.4, [0, 2.0, 5.1], [0, 1.75, 0]]], { margin: 2.2 });
    const a = ANANSI(b.scene); at(a.mesh, 0, 0, .3); b.heroes.push(a);
    const yk = burst(b, 'YANK!', '#ffd23f', .8, 2.9, .5, .45, .12, 520);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(yk, t, 1.0); const w = Math.sin(t * 10);
      a.pose({ expr: t > 1.0 ? 'squeeze' : 'determined', pot: 'belly', armL: .7 + w * .25, armR: .7 - w * .25, armLen: 120, look: 0, lookY: 1, legWig: .3 }); };
    return b; } },
  // 7 SIDE VIEW: he marches to the trunk and the pot hits it: BONK!
  { t0: 8.4, t1: 9.6, name: 'side: bonk', motionAmt: .25, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'treeSide', [[0, [.8, 2.0, 6.6], [.2, 1.7, 0]], [1.2, [-.2, 2.0, 6.0], [-.4, 1.7, 0]]], { margin: 2.3 });
    const a = ANANSI(b.scene); at(a.mesh, .6, 0, .3); b.heroes.push(a);
    const bk = burst(b, 'BONK!', '#ff7a3a', -1.1, 2.9, .7, .55, -.12, 520);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(bk, t, .72); const hit = t > .72;
      a.mesh.position.x = hit ? lerp(-.9, -.45, ss(.72, .95, t)) : lerp(.6, -.9, ss(0, .72, t));
      a.pose({ expr: hit ? 'shock' : 'determined', pot: 'belly', walk: hit ? 0 : 1, armL: hit ? 2.4 : .7, armR: hit ? 2.4 : .7, armLen: 125, look: -1, lean: hit ? .22 * ss(.72, .9, t) : 0, legWig: hit ? 1 : .2 }); };
    return b; } },
  // 8 TILT DOWN: he slides down the bark: SKRRT, then sits there dizzy
  { t0: 9.6, t1: 10.75, name: 'slid right down', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'treeSide', [[0, [.1, 2.6, 5.8], [-.4, 2.3, 0]], [1.15, [.2, 2.0, 6.0], [-.4, 1.6, 0]]], { margin: 2.3 });
    const a = ANANSI(b.scene); at(a.mesh, -.45, 0, .3); b.heroes.push(a);
    const sk = burst(b, 'SKRRT!', '#ffffff', .3, 2.6, .5, .42, .1, 560);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(sk, t, .15, .9); const sl = ss(.05, .6, t); a.mesh.position.x = lerp(-.95, -.6, sl);
      a.pose({ expr: t < .6 ? 'squeeze' : 'dreamy', pot: 'belly', dizzy: t > .55, armL: 2.6, armR: t > .6 ? .5 : 2.6, armLen: 125, look: 1, lean: t > .6 ? .12 : lerp(-.12, .05, sl), legWig: t < .6 ? .6 : 0 }); };
    return b; } },
  // 9 DUTCH DOLLY: "Eight legs" — all eight limbs flailing
  { t0: 10.75, t1: 12.6, name: 'eight legs', motionAmt: .2, dutch: .1, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'tree', [[0, [-.2, 2.1, 6.0], [0, 1.9, 0]], [1.85, [0, 2.05, 4.4], [0, 2.0, 0]]], { fov: 48, margin: 2.1, blur: 3 });
    const a = ANANSI(b.scene); at(a.mesh, 0, 0, .3); b.heroes.push(a);
    const lg = burst(b, '8 LEGS?!', '#ffd23f', 0, 3.75, .5, .5, -.08, 640);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(lg, t, .2); const w = Math.sin(t * 16);
      a.pose({ expr: t > 1.2 ? 'sad' : 'worried', pot: 'belly', armL: 2.4 + w * .35, armR: 2.4 - w * .35, armLen: 130, look: 0, legWig: 1.2, lean: Math.sin(t * 9) * .03 }); };
    return b; } },
  // 10 SPEED RAMP: BONK. BONK. BONK! — he runs at the trunk again and again, the camera snaps closer each time
  { t0: 12.6, t1: 14.05, name: 'bonk bonk bonk', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'treeSide', [[0, [.6, 2.0, 6.8], [-.2, 1.7, 0]], [.09, [.6, 2.0, 6.7], [-.2, 1.7, 0]], [.2, [.4, 2.0, 6.1], [-.25, 1.7, 0]], [.49, [.4, 2.0, 6.05], [-.25, 1.7, 0]], [.6, [.25, 2.0, 5.5], [-.3, 1.75, 0]], [.92, [.25, 2.0, 5.45], [-.3, 1.75, 0]], [1.05, [.1, 2.0, 4.8], [-.35, 1.8, 0]], [1.45, [.1, 2.0, 4.75], [-.35, 1.8, 0]]], { margin: 2.2 });
    const a = ANANSI(b.scene); at(a.mesh, -.3, 0, .3); b.heroes.push(a);
    const BK = [.09, .49, .92]; const bs = BK.map((s, i) => burst(b, i < 2 ? 'BONK' : 'BONK!!', '#ff7a3a', [-1.25, -.3, -.75][i], [2.9, 3.2, 3.5][i], .7, [.4, .45, .58][i], [-.15, .12, -.05][i], 560));
    motes(b, 'dust', [-4, 4, 0, 5, -3, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); bs.forEach((x, i) => showAt(x, t, BK[i], BK[i] + .38)); let last = -9; BK.forEach(k => { if (t >= k) last = k; });
      const d = t - last; const x = last < 0 ? lerp(-.6, -.9, ss(0, .09, t)) : -.9 + .35 * ss(0, .14, d) - .35 * ss(.22, .36, d); a.mesh.position.x = x; const ouch = last >= 0 && d < .2;
      a.pose({ expr: ouch ? 'squeeze' : 'determined', pot: 'belly', walk: ouch ? 0 : 1, armL: 2.2, armR: 2.2, armLen: 125, look: -1, lean: ouch ? .15 : -.04, legWig: .8, red: last === .92 ? .6 : 0 }); };
    return b; } },
  // 11 SIDE TRUCK: his little son wanders in, hands behind his back; dad sits dizzy by the tree
  { t0: 14.05, t1: 15.75, name: 'son wanders by', motionAmt: .25, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'tree', [[0, [.7, 1.8, 6.5], [.3, 1.4, 0]], [1.7, [-.1, 1.75, 5.8], [0, 1.45, 0]]], { margin: 2.3 });
    const a = ANANSI(b.scene); at(a.mesh, -.75, 0, .2); b.heroes.push(a);
    const s = SON(b.scene); at(s.mesh, 1.9, 0, .5); b.heroes.push(s);
    motes(b, 'dust', [-4, 4, 0, 5, -3, 3]);
    finish(b, SUNL); ground(b, SUNL, 0); shafts(b, c, 0xffe0a0, 2, 7, .16);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const u = ss(0, 1.25, t); s.mesh.position.x = lerp(1.9, .65, u);
      s.pose({ expr: 'happy', walk: u < 1 ? 1 : 0, armL: -.35, armR: -.35, armLen: 110, look: -1, lookY: .3 });
      a.pose({ expr: 'dreamy', pot: 'belly', dizzy: true, armL: .3, armR: .3, look: 1, lean: .1, bob: .3 }); };
    return b; } },
  // 12 LOW DOLLY to the son's eye level: "Dad... why not tie it on your back?" (points over his shoulder)
  { t0: 15.75, t1: 17.72, name: 'son: tie it on your back', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'treeSide', [[0, [-1.5, 2.0, 6.4], [.3, 1.35, 0]], [1.97, [-1.25, 1.8, 5.4], [.45, 1.4, 0]]], { margin: 2.3, blur: 3 });
    const a = ANANSI(b.scene); at(a.mesh, -.95, 0, 1.6); b.heroes.push(a);
    const s = SON(b.scene); at(s.mesh, .45, 0, -.1); b.heroes.push(s);
    motes(b, 'dust', [-3, 3, 0, 5, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const pt = t > .7;
      s.pose({ expr: 'happy', talking: true, gourd: true, armL: pt ? 2.5 : .3, armLen: pt ? 105 : 110, armR: .3, look: -1, lean: pt ? .05 : 0 });
      a.pose({ expr: 'worried', pot: 'belly', armL: .3, armR: .5, look: 1, lookY: .6 }); };
    return b; } },
  // 13 SPEED RAMP: Anansi freezes — a held beat, then a snap into his face
  { t0: 17.72, t1: 19.05, name: 'anansi froze', motionAmt: 0, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'tree', [[0, [0, 2.05, 5.9], [0, 2.0, 0]], [.55, [0, 2.05, 5.8], [0, 2.0, 0]], [.85, [0, 2.0, 4.35], [0, 2.05, 0]], [1.33, [0, 2.0, 4.2], [0, 2.05, 0]]], { fov: 48, margin: 2.0, blur: 4 });
    const a = ANANSI(b.scene); at(a.mesh, 0, 0, .3); b.heroes.push(a);
    const dots = burst(b, '...', '#ffffff', .75, 3.0, .5, .4, .1, 400);
    motes(b, 'dust', [-2, 2, 0, 5, -1, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(dots, t, .15); a.pose({ expr: 'shock', pot: 'belly', armL: .3, armR: .3, look: 0, bob: 0, legWig: 0 }); };
    return b; } },
  // 14 ARC: the kid's own bulb lights up — "His kid knew something the pot didn't."
  { t0: 19.05, t1: 20.9, name: 'kid knew more', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'treeSide', [[0, [-1.4, 1.9, 6.0], [0, 1.6, 0]], [.9, [-.1, 1.9, 5.2], [0, 1.65, 0]], [1.85, [1.1, 1.9, 5.8], [.1, 1.6, 0]]], { margin: 2.4 });
    const a = ANANSI(b.scene); at(a.mesh, -.65, 0, .3); b.heroes.push(a);
    const s = SON(b.scene); at(s.mesh, .65, 0, .45); b.heroes.push(s);
    const dg = burst(b, 'DING!', '#ffd23f', 1.2, 3.15, .5, .4, .12, 480);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(dg, t, .3, 1.3);
      s.pose({ expr: 'smug', bulb: ss(.25, .45, t), armL: .3, armR: .3, look: -1 });
      const lk = t > 1.0; a.pose({ expr: lk ? 'shock' : 'worried', pot: 'belly', armL: .3, armR: .3, look: lk ? 1 : 0, lookY: lk ? 0 : 1, headDx: t > 1.0 && t < 1.25 ? Math.sin(t * 60) * 12 : 0 }); };
    return b; } },
  // 15 LOW ANGLE DUTCH: furious, red-faced, he lifts the pot over his head and hurls it
  { t0: 20.9, t1: 22.25, name: 'furious hurl', motionAmt: .3, dutch: .12, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'tree', [[0, [.3, .7, 5.3], [0, 2.3, 0]], [1.35, [-.2, .75, 4.8], [0, 2.4, 0]]], { fov: 54, margin: 2.2 });
    const a = ANANSI(b.scene); at(a.mesh, 0, 0, 0); b.heroes.push(a);
    const gr = burst(b, 'GRRR!', '#ff5a3a', -.75, 3.6, .3, .5, -.12, 520);
    const flying = potBill(b, 1.1);
    motes(b, 'dust', [-3, 3, 0, 6, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); showAt(gr, t, .1, .9); const thrown = t > .92;
      flying.mesh.visible = thrown; flying.redraw(t, { n: 5 }); const u = clamp((t - .92) / .35); at(flying.mesh, lerp(0, .5, u), lerp(3.2, 1.2, u), lerp(.4, 3.6, u)); flying.mesh.rotation.z = -u * 2;
      a.pose({ expr: 'determined', red: 1, pot: thrown ? 'none' : 'up', armL: thrown ? 1.2 : 2.9, armR: thrown ? 1.2 : 2.9, armLen: thrown ? 140 : 250, look: thrown ? 1 : 0, lookY: thrown ? 1 : -.5, lean: thrown ? .08 : -.04, legWig: .4 }); };
    return b; } },
  // 16 HIGH ANGLE DOWN: the pot drops into the village clearing and SHATTERS (on "shattered")
  { t0: 22.25, t1: 23.55, name: 'top-down: shatter', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'villageHigh', [[0, [0, 6.4, 5.0], [0, 0, 0]], [1.3, [0, 5.6, 4.3], [0, 0, 0]]], { margin: 2.2 });
    const p = potBill(b, 1.4);
    const cr = new Bill(b.scene, 800, 800, 4.0, crashArt, { center: true, order: 7, depthWrite: false }); at(cr.mesh, 0, .6, .2); b.bills.push(cr);
    const bl = [0, 1, 2, 3, 4, 5, 6, 7].map(() => flyBulb(b, .55));
    const cb = burst(b, 'CRASH!', '#ffd23f', 0, 2.6, 2.2, .7, -.08, 600);
    finish(b, SUNL);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); const T = .82; const u = clamp(t / T);
      p.mesh.visible = t < T; p.redraw(t, { n: 5 }); at(p.mesh, lerp(.6, 0, u), lerp(4.2, .5, u * u), lerp(3.0, .2, u * u)); p.mesh.rotation.z = u * 3;
      cr.mesh.visible = t > T; cr.redraw(t - T); showAt(cb, t, T);
      bl.forEach((f, i) => { const k = clamp((t - T) / .5), a = i / 8 * Math.PI * 2; f.redraw(t); f.mesh.visible = t > T; at(f.mesh, Math.cos(a) * k * 2.4, .6 + k * 2.2 + Math.sin(a) * k * .8, .2 + k * 1.6 + Math.sin(a) * k); }); };
    return b; } },
  // 17 PULL-OUT over the land: the bulbs of wisdom streak across the whole world
  { t0: 23.55, t1: 25.1, name: 'across the whole world', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'vista', [[0, [0, 2.5, 5.0], [0, 2.6, 0]], [1.55, [0, 2.3, 6.8], [0, 2.3, 0]]], { margin: 2.2 });
    const bl = Array.from({ length: 14 }, () => flyBulb(b, .45));
    motes(b, 'sparkle', [-4, 4, 0, 6, -3, 2]);
    finish(b, DUSK);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t);
      bl.forEach((f, i) => { const a = (i / 14 - .5) * 2.6, sp = .7 + (i % 3) * .25, k = clamp((t - (i % 5) * .08) * sp); f.redraw(t); at(f.mesh, Math.sin(a) * k * 4.2, 1.2 + Math.cos(a) * k * 3.2 - k * k * 1.6, .5 - (i % 4) * .6); f.mesh.scale.setScalar(1 - k * .35); }); };
    return b; } },
  // 18 LOW ANGLE: bulbs splash down onto the villagers' heads; each face lights up
  { t0: 25.1, t1: 26.4, name: 'splashed onto everyone', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'villageRev', [[0, [.3, 1.2, 6.6], [0, 2.3, 0]], [1.3, [-.25, 1.3, 5.9], [0, 2.15, 0]]], { fov: 54, margin: 2.3 });
    const vs = [V1(b.scene), V2(b.scene), V3(b.scene)]; [[-1.15, -.3], [.05, -.6], [1.2, -.25]].forEach(([x, z], i) => { at(vs[i].mesh, x, 0, z); b.heroes.push(vs[i]); });
    const LT = [.2, .4, .6]; const bl = LT.map(() => flyBulb(b, .5));
    motes(b, 'sparkle', [-3, 3, 0, 6, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0); shafts(b, c, 0xffe0a0, 2, 7, .16);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t);
      vs.forEach((v, i) => { const on = t > LT[i]; const f = bl[i]; f.redraw(t); f.mesh.visible = !on; const u = clamp(t / LT[i]); at(f.mesh, v.mesh.position.x, lerp(5.5, 2.9, u), v.mesh.position.z + .1);
        v.pose({ expr: on ? 'happy' : 'dreamy', bulb: on ? ss(LT[i], LT[i] + .12, t) : 0, armL: on ? 2.4 : .3, armR: on ? 2.4 : .3, armLen: 125, look: [1, 0, -1][i], lookY: on ? 0 : -1, bob: on ? 1.5 : .4 }); }); };
    return b; } },
  // 19 CRANE DOWN: everyone in the village (the son too) with a little bulb of their own
  { t0: 26.4, t1: 28.08, name: 'everyone has a little', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'village', [[0, [.2, 4.2, 8.8], [.2, 1.8, -.5]], [1.68, [0, 2.1, 6.6], [0, 1.75, 0]]], { margin: 2.4 });
    const vs = [V1(b.scene), V2(b.scene), V3(b.scene)]; [[-1.4, -.5], [-.45, -.25], [.55, -.35]].forEach(([x, z], i) => { at(vs[i].mesh, x, 0, z); b.heroes.push(vs[i]); });
    const s = SON(b.scene); at(s.mesh, 1.35, 0, .1); b.heroes.push(s);
    motes(b, 'sparkle', [-4, 4, 0, 5, -3, 3]);
    finish(b, SUNL); ground(b, SUNL, 0); shafts(b, c, 0xffe0a0, 2, 8, .16);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t);
      vs.forEach((v, i) => v.pose({ expr: 'happy', bulb: .7, armL: .3 + Math.sin(t * 6 + i) * .1, armR: 1.3, armLen: 120, look: [1, 1, -1][i], lean: Math.sin(t * 4 + i) * .03 }));
      s.pose({ expr: 'happy', bulb: .7, armL: .3, armR: .3, look: -1 }); };
    return b; } },
  // 20 FINALE ARC: Anansi among the broken shards; his son has a bulb, Anansi gets only a tiny flickering one ("...and nobody has it all")
  { t0: 28.08, t1: E, name: 'finale: nobody has it all', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'tree', [[0, [-1.0, 2.0, 6.4], [0, 1.75, 0]], [1.82, [.25, 2.1, 4.8], [.2, 2.0, 0]]], { margin: 2.3 });
    const ha = burst(b, 'HA!', '#ffd23f', 1.05, 2.55, .6, .4, .15, 360);
    const a = ANANSI(b.scene); at(a.mesh, -.35, 0, .3); b.heroes.push(a);
    const s = SON(b.scene); at(s.mesh, .8, 0, .45); b.heroes.push(s);
    const sh = new Bill(b.scene, 520, 300, .8, shardsArt, { order: 3 }); at(sh.mesh, .25, 0, .75); b.bills.push(sh);
    motes(b, 'sparkle', [-3, 3, 0, 5, -2, 3]);
    finish(b, SUNL); ground(b, SUNL, 0); shafts(b, c, 0xffe0a0, 2, 7, .16);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t);
      showAt(ha, t, .95); s.pose({ expr: 'happy', bulb: .8, armL: t > .95 ? 2.3 : .3, armR: .3, armLen: 110, look: -1, lean: t > .95 ? Math.sin(t * 14) * .06 : 0 });
      a.pose({ blinkOff: 1.2, expr: t > .95 ? 'smug' : 'sad', bulb: ss(.45, .6, t), bulbS: .5, flicker: t > .45 && t < .95, armL: t > .95 ? 1.9 : .3, armR: t > .95 ? 1.9 : .3, armLen: t > .95 ? 100 : 150, look: t > .9 ? 0 : 1, lookY: t > .45 && t < .95 ? -1 : .3 }); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[2.22, .93], [3.1, .92], [4.43, .92], [9.12, .88], [10.97, .92], [17.30, .93], [18.48, .9], [20.46, .92], [23.07, .88], [29.01, .9]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 already shows the theft; no fade at the end so the Short loops
buildFilm(shots, E);
const SUNLOOK = [0.78, 0.12, '255,214,150', 0.22, 0];
const LOOKS = shots.map((s, i) => [16].includes(i) ? [0.7, 0.2, '255,180,140', 0.2, 0] : [4].includes(i) ? [0.6, 0.05, '255,230,170', 0.24, 0] : SUNLOOK);
FILM.post = looksPost(shots, LOOKS);
ready();
