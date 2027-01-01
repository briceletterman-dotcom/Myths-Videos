// Sir Gawain and the Green Knight (Middle English poem, late 14th c., Cotton Nero A.x).
// At Camelot's Christmas feast a green giant offers a game: strike him once with his axe, and take the return blow in a year and a day.
// Gawain beheads him; the giant picks up his head, which speaks and tells him to come to the Green Chapel. A year later Gawain kneels there,
// secretly wearing a green girdle the lady of his host's castle said would keep him from being cut. First swing: Gawain flinches and is mocked.
// Second: a feint. Third: a nick on the neck. The giant (his host, Bertilak) knew about the girdle all along; the nick was for hiding it.
// Gawain wears the girdle forever as a mark of shame, and Arthur's court all take to wearing green baldrics in his honour.
// V11 look via kit11.js. Fast pace: ~29.3 s, 98 words, ~202 wpm, 20 shots.
import { THREE, at, INK, SKIN, Bill, Hero, drawHero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, applyPunch, looksPost, FGDRAW, MOTE } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['hall', 'hallLow', 'hallHigh', 'hallSide', 'hallRev', 'table', 'chapel', 'chapelLow', 'snowHigh', 'chapelSide', 'chapelRev'].map(k => [k, `/plates/green/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/green.words.json')).json();
VO.env = await (await fetch('/data/green.env.json')).json();
setWords(words, []);
const envAt = (T) => VO.env[Math.floor(T * 30 / 2) * 2] || 0;

const GOLD = '#f2c14e', RED = '#c8283a', MAIL = '#9aa4b0', GS = '#6cc24a', GSD = '#3f8f2e', GHAIR = '#2f7a2a', GTUN = '#1f7a3a', SASH = '#34c759';
const HALLT = 0xffe4c8, SNOWT = 0xeef0ff, TABLET = 0xffe0c0, DOORT = 0xf2ecf2, VALLT = 0xfff0f0;
MOTE.snow = [0xffffff, .06, [.05, -.35, 0], .85, 120];

function inkFill(g, col, lw = 8) { g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); }
function star(g, x, y, r, col = '#fffbe0') { if (r < 2) return; g.fillStyle = col; g.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .3 : r, a = k / 8 * Math.PI * 2; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
function sparkles(g, x, y, R, t, n = 10) { for (let k = 0; k < n; k++) { const a = k * 2.4 + t * 2, u = (t * 1.2 + k / n) % 1; g.globalAlpha = 1 - u; star(g, x + Math.cos(a) * R * (.4 + u), y + Math.sin(a) * R * (.4 + u) * .8, 14 + (k % 3) * 8, k % 2 ? '#eaffc0' : '#9dff6a'); } g.globalAlpha = 1; }

// foreground: a holly bush and a goblet with a candle
Object.assign(FGDRAW, {
  holly: [900, 700, (g, w, h) => { for (let i = 0; i < 34; i++) { const x = (i * 211) % w, y = 120 + ((i * 137) % (h - 120)); g.save(); g.translate(x, y); g.rotate(i * 1.3); g.fillStyle = i % 3 ? '#1f6a2c' : '#2f8a3a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-90, 0); for (let k = 0; k <= 6; k++) { g.lineTo(-90 + k * 30, (k % 2 ? -34 : -10)); } g.lineTo(90, 0); for (let k = 6; k >= 0; k--) { g.lineTo(-90 + k * 30, (k % 2 ? 34 : 10)); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
    for (let i = 0; i < 16; i++) { const x = (i * 173 + 60) % w, y = 160 + ((i * 97) % (h - 200)); g.fillStyle = '#e0283a'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 22, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffd0d0'; g.beginPath(); g.arc(x - 7, y - 7, 6, 0, 7); g.fill(); }
    g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, h - 160); for (let k = 0; k <= 8; k++) g.quadraticCurveTo(k * w / 8 - w / 16, h - 240 - (k % 2) * 40, k * w / 8, h - 170); g.lineTo(w, h + 10); g.lineTo(0, h + 10); g.closePath(); g.fill(); g.stroke(); }],
  goblet: [420, 900, (g, w, h, t) => { g.strokeStyle = INK; g.lineWidth = 10; g.fillStyle = GOLD; g.beginPath(); g.moveTo(60, 300); g.quadraticCurveTo(w / 2, 620, w - 60, 300); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.roundRect(w / 2 - 24, 470, 48, 300, 10); g.fill(); g.stroke(); g.beginPath(); g.ellipse(w / 2, h - 60, 140, 40, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#c8283a'; g.beginPath(); g.arc(w / 2, 400, 30, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(120, 360, 18, 50, -.4, 0, 7); g.fill(); }],
});

// ---------- the green giant's head (used attached, held in his hand, and loose) ----------
function gHead(g, hx, hy, t, o = {}) {
  const ex = o.expr || 'grin'; g.lineJoin = 'round'; g.lineCap = 'round';
  // bushy hair behind
  g.fillStyle = GHAIR; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); for (let k = 0; k <= 18; k++) { const a = Math.PI * (.9 + k / 18 * 1.2); const r = 205 + (k % 2 ? 34 : 0); g.lineTo(hx + Math.cos(a) * r, hy - 20 + Math.sin(a) * r * .95); } g.closePath(); g.fill(); g.stroke();
  // ears + face
  [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 152, hy + 6, 34, 46, 0, 0, 7); inkFill(g, GS, 8); });
  g.beginPath(); g.ellipse(hx, hy, 158, 176, 0, 0, 7); inkFill(g, GS, 11);
  g.fillStyle = 'rgba(20,70,10,.18)'; g.beginPath(); g.ellipse(hx + 80, hy + 20, 70, 150, 0, 0, 7); g.fill();
  // beard (big, down over the chest)
  const wob = o.laugh ? Math.sin(t * 22) * 8 : 0;
  g.fillStyle = GHAIR; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(hx - 160, hy - 10);
  for (let k = 0; k <= 10; k++) { const a = Math.PI * (1 - k / 10); const rx = 175, ry = 300 + wob; g.quadraticCurveTo(hx + Math.cos(a + .08) * (rx + 26), hy + 20 + Math.sin(a + .08) * (ry + 30), hx + Math.cos(a) * rx, hy + 20 + Math.sin(a) * ry); }
  g.lineTo(hx + 160, hy - 10); g.quadraticCurveTo(hx + 120, hy + 80, hx, hy + 60); g.quadraticCurveTo(hx - 120, hy + 80, hx - 160, hy - 10); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#1f5a1c'; g.lineWidth = 6; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(hx + k * 40, hy + 130); g.quadraticCurveTo(hx + k * 46 + 10, hy + 200, hx + k * 36, hy + 260 - Math.abs(k) * 30); g.stroke(); }
  // mouth inside the beard
  const mx = hx, my = hy + 96, talk = o.talk || 0;
  if (ex === 'laugh' || talk > .12 || ex === 'shout') { const op = ex === 'laugh' ? .8 + Math.sin(t * 22) * .15 : ex === 'shout' ? .9 : talk; const mw = 60 + op * 24, mh = 14 + op * 70;
    g.fillStyle = '#4a1016'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(mx, my + mh * .3, mw, mh, 0, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = '#e46a6a'; g.beginPath(); g.ellipse(mx, my + mh * 1.1, mw * .7, mh * .5, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - mw, my + mh * .3 - mh, mw * 2, 18); g.restore(); g.beginPath(); g.ellipse(mx, my + mh * .3, mw, mh, 0, 0, 7); g.stroke(); }
  else if (ex === 'grin' || ex === 'wink' || ex === 'smug') { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(mx - 78, my - 6); g.quadraticCurveTo(mx, my + (ex === 'smug' ? 30 : 64), mx + 78, my - 6); g.quadraticCurveTo(mx, my + 10, mx - 78, my - 6); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 4; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(mx + k * 26, my + 6); g.lineTo(mx + k * 26, my + 30 - Math.abs(k) * 6); g.stroke(); } }
  else if (ex === 'stern') { g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(mx - 50, my + 14); g.lineTo(mx + 50, my + 8); g.stroke(); }
  // mustache
  g.fillStyle = GHAIR; g.strokeStyle = INK; g.lineWidth = 7; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx, hy + 60); g.quadraticCurveTo(hx + s * 60, hy + 40, hx + s * 120, hy + 92); g.quadraticCurveTo(hx + s * 70, hy + 96, hx, hy + 80); g.closePath(); g.fill(); g.stroke(); });
  // nose
  g.beginPath(); g.ellipse(hx + 4, hy + 30, 40, 32, 0, 0, 7); inkFill(g, GSD, 7); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(hx - 8, hy + 20, 12, 8, 0, 0, 7); g.fill();
  // eyes
  [-1, 1].forEach(s => { const x = hx + s * 64, y = hy - 40;
    if (ex === 'laugh' || (ex === 'wink' && s > 0)) { g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(x - 32, y + 10); g.quadraticCurveTo(x, y - 26, x + 32, y + 10); g.stroke(); }
    else { const r = ex === 'shock' ? 40 : 32; g.fillStyle = '#fffbe8'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(x, y, r, r * 1.1, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x + (o.look || 0) * 12, y + 4 + (o.lookY || 0) * 12, ex === 'shock' ? 9 : 14, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + (o.look || 0) * 12 + 5, y - 2 + (o.lookY || 0) * 12, 4, 0, 7); g.fill(); }
    // bushy brows
    g.fillStyle = GHAIR; g.strokeStyle = INK; g.lineWidth = 6; g.save(); g.translate(x, y - 52); g.rotate(ex === 'stern' ? s * .35 : ex === 'smug' || ex === 'wink' ? (s > 0 ? -.25 : .1) : -s * .12); g.beginPath(); g.ellipse(0, 0, 52, 20, 0, 0, 7); g.fill(); g.stroke(); g.restore(); });
  // fringe
  g.fillStyle = GHAIR; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 166, hy - 60); for (let k = 0; k <= 9; k++) { const x = hx - 166 + k * 37; g.quadraticCurveTo(x + 18, hy - 190 - (k % 2) * 26, x + 37, hy - 118); } g.lineTo(hx + 166, hy - 60); g.quadraticCurveTo(hx, hy - 140, hx - 166, hy - 60); g.fill(); g.stroke();
  // holly sprig in the hair
  [[-80, -180], [-40, -200]].forEach(([dx, dy], i) => { g.save(); g.translate(hx + dx, hy + dy); g.rotate(i ? .6 : -.5); g.beginPath(); g.ellipse(0, 0, 40, 16, 0, 0, 7); inkFill(g, '#1f6a2c', 5); g.restore(); }); g.fillStyle = '#e0283a'; g.strokeStyle = INK; g.lineWidth = 4; [[-62, -196], [-50, -180]].forEach(([dx, dy]) => { g.beginPath(); g.arc(hx + dx, hy + dy, 14, 0, 7); g.fill(); g.stroke(); });
}
// the giant's axe, from the hand (x,y), pointing at angle a (0 = straight up, + = clockwise)
function axe(g, x, y, a, L = 620, flip = 1, glint = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(flip, 1); g.lineJoin = 'round';
  g.beginPath(); g.roundRect(-20, -L, 40, L + 160, 16); inkFill(g, '#8a5a2a', 8); g.strokeStyle = SASH; g.lineWidth = 10; for (let k = -L + 120; k < -L + 320; k += 34) { g.beginPath(); g.moveTo(-20, k); g.lineTo(20, k + 16); g.stroke(); }
  g.beginPath(); g.moveTo(10, -L + 40); g.quadraticCurveTo(-120, -L + 10, -250, -L - 90); g.quadraticCurveTo(-310, -L + 120, -250, -L + 330); g.quadraticCurveTo(-120, -L + 220, 10, -L + 200); g.closePath(); inkFill(g, '#c9d4de', 9);
  g.fillStyle = '#eef4fa'; g.beginPath(); g.moveTo(-232, -L - 60); g.quadraticCurveTo(-286, -L + 120, -232, -L + 300); g.lineTo(-210, -L + 250); g.quadraticCurveTo(-250, -L + 120, -210, -L - 20); g.closePath(); g.fill();
  g.fillStyle = GOLD; g.beginPath(); g.arc(-90, -L + 120, 26, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.moveTo(20, -L + 80); g.lineTo(110, -L + 120); g.lineTo(20, -L + 160); g.closePath(); inkFill(g, '#9aa6b2', 6);
  if (glint > 0) { g.globalAlpha = glint; star(g, -260, -L - 60, 70); g.globalAlpha = 1; } g.restore(); }

// ---------- the green giant (built on issun.js's oniArt) ----------
const GW = 1500, GH = 2100;
function greenArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.scale(.9, .9); g.lineJoin = 'round'; g.lineCap = 'round';
  const ph = t * 8, br = Math.sin(t * 2) * 5 + (o.laugh ? Math.sin(t * 22) * 9 : 0);
  g.rotate(o.lean || 0);
  // legs: green hose, brown boots
  [-1, 1].forEach((s, i) => { const sw = o.walk ? Math.sin(ph + i * Math.PI) * 40 : 0, lift = o.walk ? Math.max(0, Math.sin(ph + i * Math.PI)) * 30 : 0;
    g.beginPath(); g.roundRect(s * 80 - 50 + sw, -340 - lift, 100, 300, 36); inkFill(g, '#3f9a3a', 10);
    g.beginPath(); g.roundRect(s * 80 - 60 + sw, -160 - lift, 120, 140, 30); inkFill(g, '#6a3e1e', 10);
    g.beginPath(); g.ellipse(s * 96 + sw, -30 - lift, 96, 38, 0, 0, 7); inkFill(g, '#6a3e1e', 10); g.strokeStyle = GOLD; g.lineWidth = 10; g.beginPath(); g.moveTo(s * 80 - 56 + sw, -150 - lift); g.lineTo(s * 80 + 56 + sw, -150 - lift); g.stroke(); });
  // tunic
  g.beginPath(); g.ellipse(0, -570 + br, 250, 270, 0, 0, 7); inkFill(g, GTUN, 11);
  g.save(); g.beginPath(); g.ellipse(0, -570 + br, 250, 270, 0, 0, 7); g.clip();
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(-60, -620 + br, 130, 170, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(0,30,10,.25)'; g.beginPath(); g.ellipse(150, -560 + br, 90, 230, 0, 0, 7); g.fill();
  g.fillStyle = GOLD; g.fillRect(-260, -455 + br, 520, 50); g.strokeStyle = INK; g.lineWidth = 7; g.strokeRect(-260, -455 + br, 520, 50);
  g.strokeStyle = GOLD; g.lineWidth = 12; g.beginPath(); g.moveTo(-250, -340 + br); g.quadraticCurveTo(0, -300 + br, 250, -340 + br); g.stroke();
  g.fillStyle = '#f4efe2'; for (let k = -3; k <= 3; k++) { g.beginPath(); g.arc(k * 70, -330 + br, 10, 0, 7); g.fill(); } g.restore();
  g.beginPath(); g.roundRect(-44, -468 + br, 88, 76, 14); inkFill(g, GOLD, 7); g.beginPath(); g.roundRect(-22, -446 + br, 44, 32, 8); g.fillStyle = GTUN; g.fill(); g.stroke();
  // arms (angle a from straight down, or a target point)
  const hands = [];
  [[-1, o.armL ?? .35, o.handL], [1, o.armR ?? .35, o.handR]].forEach(([s, a, tg]) => { const sx = s * 210, sy = -720 + br; let ex, ey; if (tg) { ex = tg[0]; ey = tg[1]; } else { ex = sx + s * Math.sin(a) * 290; ey = sy + Math.cos(a) * 290; }
    const mx = (sx + ex) / 2 + s * 50, my = (sy + ey) / 2 + 30;
    g.strokeStyle = INK; g.lineWidth = 104; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); g.strokeStyle = GTUN; g.lineWidth = 86; g.stroke();
    g.strokeStyle = GOLD; g.lineWidth = 24; const bx = sx + (ex - sx) * .8, by = sy + (ey - sy) * .8; g.beginPath(); g.moveTo(bx - 36, by - 8); g.lineTo(bx + 36, by + 12); g.stroke();
    hands.push([ex, ey, s]); });
  // the axe goes behind the fists
  if (o.axe != null) { const [x, y] = hands[o.axeHand ?? 0]; axe(g, x, y, o.axe, o.axeL || 620, o.axeFlip || 1, o.glint || 0); }
  // head / neck
  const hx = o.headDx || 0, hy = -950 + br;
  if (o.headless) { g.beginPath(); g.ellipse(0, -820 + br, 92, 36, 0, 0, 7); inkFill(g, GOLD, 8); g.beginPath(); g.ellipse(0, -830 + br, 70, 26, 0, 0, 7); inkFill(g, GSD, 7); g.fillStyle = '#8ee06a'; g.beginPath(); g.ellipse(-6, -834 + br, 40, 12, 0, 0, 7); g.fill(); }
  else gHead(g, hx, hy, t, { ...o.head, laugh: o.laugh });
  const fist = (x, y) => { g.fillStyle = GS; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(x, y, 60, 0, 7); g.fill(); g.stroke(); g.lineWidth = 6; [-24, 0, 24].forEach(d => { g.beginPath(); g.moveTo(x + d, y - 42); g.lineTo(x + d, y - 12); g.stroke(); }); };
  // the held head hangs from his right fist by the hair
  if (o.hold === 'head') { const [x, y] = hands[1]; const k = o.headK || .8; g.save(); g.translate(x, y + 250 * k); g.rotate(Math.sin(t * 3) * .06); g.scale(k, k); gHead(g, 0, 0, t, o.heldHead || {}); g.restore(); }
  if (o.point) { const [x, y] = hands[o.pointHand ?? 1]; g.save(); g.translate(x, y); g.rotate(o.point); g.beginPath(); g.roundRect(-22, -150, 44, 150, 22); inkFill(g, GS, 8); g.restore(); }
  hands.forEach(([x, y]) => fist(x, y));
  if (o.sweat) { g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const u = (t * 1.4) % 1, yy = hy - 90 + u * 60, xx = hx + 180; g.beginPath(); g.moveTo(xx, yy - 26); g.quadraticCurveTo(xx + 18, yy, xx, yy + 10); g.quadraticCurveTo(xx - 18, yy, xx, yy - 26); g.fill(); g.stroke(); }
  g.restore();
}
const OH = 7.2, KG = 1300 / (.9 * OH); // world units -> giant art px
function giant(b, opts, x, z, worldH = OH) { const bb = new Bill(b.scene, GW, GH, worldH * GH / 1300, (g, w, h, t) => greenArt(g, w, h, t, opts(t)), { fog: true }); at(bb.mesh, x, 0, z); bb.isGiant = true; bb.wH = worldH; b.bills.push(bb); return bb; }
// the loose head (canvas 640x760, beard bottom at the canvas bottom)
function looseHead(b, h, opts) { const bb = new Bill(b.scene, 700, 800, h, (g, w, hh, t) => { const o = opts(t); g.save(); g.translate(w / 2, 470); g.rotate(o.rot || 0); g.translate(-w / 2, -470); gHead(g, w / 2, 470, t, o); g.restore(); }, { order: 3 }); b.bills.push(bb); return bb; }

// ---------- costumes ----------
function pentangle(g, x, y, r) { g.strokeStyle = GOLD; g.lineWidth = 12; g.beginPath(); for (let k = 0; k <= 5; k++) { const a = -Math.PI / 2 + k * 4 * Math.PI / 5; g[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } g.stroke(); }
function sash(g, cx, cy, st, t) { if (!st.belt) return; g.lineJoin = 'round'; g.fillStyle = SASH; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 100, cy + 26); g.quadraticCurveTo(cx, cy + 46, cx + 100, cy + 26); g.lineTo(cx + 104, cy + 66); g.quadraticCurveTo(cx, cy + 86, cx - 104, cy + 66); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#1f9a45'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - 90, cy + 50); g.quadraticCurveTo(cx, cy + 68, cx + 90, cy + 50); g.stroke();
  const kx = cx + 60, ky = cy + 56; g.fillStyle = SASH; g.strokeStyle = INK; g.lineWidth = 6; [[-1, .5], [1, -.4]].forEach(([s, r]) => { g.save(); g.translate(kx, ky); g.rotate(r); g.beginPath(); g.moveTo(0, 0); g.lineTo(s * 24, 110); g.lineTo(s * 6, 100); g.lineTo(-s * 10, 116); g.closePath(); g.fill(); g.stroke(); g.restore(); }); g.beginPath(); g.ellipse(kx, ky, 20, 16, 0, 0, 7); g.fill(); g.stroke();
  if (st.glow) { const gr = g.createRadialGradient(cx, cy + 50, 0, cx, cy + 50, 200); gr.addColorStop(0, `rgba(160,255,120,${.55 * st.glow})`); gr.addColorStop(1, 'rgba(160,255,120,0)'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy + 50, 200, 0, 7); g.fill(); g.globalAlpha = st.glow; sparkles(g, cx, cy + 50, 170, t, 10); g.globalAlpha = 1; } }
const cosGaw = { body: RED, sleeve: MAIL, sleeveFrac: .95, leg: MAIL, arm: SKIN, shoe: '#5a3a1e', pant: MAIL, pantFrac: .95,
  torso(g, cx, cy) { g.fillStyle = RED; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = MAIL; g.beginPath(); g.ellipse(cx, cy - 150, 110, 40, 0, 0, 7); g.fill(); pentangle(g, cx, cy - 30, 62); },
  overTorso(g, cx, cy, t, st) { sash(g, cx, cy, st, t); },
  head(g, hx, hy, t, st) { if (st.scratch) { g.strokeStyle = '#e0283a'; g.lineWidth = 6; g.beginPath(); g.moveTo(hx + 60, hy + 150); g.lineTo(hx + 96, hy + 140); g.stroke(); } if (st.sweat) { g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const y = hy - 60 + ((t * 2) % 1) * 60; g.beginPath(); g.moveTo(hx - 132, y - 22); g.quadraticCurveTo(hx - 116, y, hx - 132, y + 10); g.quadraticCurveTo(hx - 148, y, hx - 132, y - 22); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.item === 'axe') { g.save(); g.translate(x, y); g.scale(st.axS || .55, st.axS || .55); axe(g, 0, 0, st.axAng ?? 0, 520, 1); g.restore(); } if (st.item === 'touch') { g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); g.stroke(); } },
};
function crown(g, hx, hy, big = 1) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); const w = 96 * big; g.moveTo(hx - w, hy - 126); for (let k = 0; k <= 4; k++) { g.lineTo(hx - w + k * w / 2 - w / 4, hy - 126 - (k % 2 ? 20 : 70) * big); g.lineTo(hx - w + k * w / 2, hy - 126); } g.lineTo(hx + w, hy - 96); g.lineTo(hx - w, hy - 96); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#c8283a'; g.beginPath(); g.arc(hx, hy - 112, 10, 0, 7); g.fill(); g.stroke(); }
const cosArthur = { body: '#2f4fa0', sleeve: '#2f4fa0', sleeveFrac: .95, cuff: '#f4efe2', leg: '#2f4fa0', arm: SKIN, shoe: '#1a1414', pant: '#2f4fa0', pantFrac: .9,
  back(g, cx) { g.fillStyle = '#b3262a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 120, 560); g.lineTo(cx - 180, 960); g.lineTo(cx + 180, 960); g.lineTo(cx + 120, 560); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = '#2f4fa0'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#f4efe2'; g.fillRect(cx - 140, cy - 160, 280, 60); g.fillStyle = INK; for (let k = -2; k <= 2; k++) { g.beginPath(); g.arc(cx + k * 50, cy - 130, 6, 0, 7); g.fill(); } g.fillStyle = GOLD; g.fillRect(cx - 14, cy - 100, 28, 270); },
  overTorso(g, cx, cy, t, st) { sash(g, cx, cy, st, t); },
  head(g, hx, hy) { g.fillStyle = '#8a5a30'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 110, hy + 40); g.quadraticCurveTo(hx - 90, hy + 190, hx, hy + 200); g.quadraticCurveTo(hx + 90, hy + 190, hx + 110, hy + 40); g.quadraticCurveTo(hx + 60, hy + 120, hx, hy + 120); g.quadraticCurveTo(hx - 60, hy + 120, hx - 110, hy + 40); g.closePath(); g.fill(); g.stroke(); crown(g, hx, hy, 1); },
};
const cosGuin = { body: '#8a3aa0', sleeve: '#8a3aa0', sleeveFrac: .95, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#2a1a20',
  back(g, cx) { g.fillStyle = '#f2b84e'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 120, 300); g.quadraticCurveTo(cx - 170, 700, cx - 140, 900); g.lineTo(cx + 140, 900); g.quadraticCurveTo(cx + 170, 700, cx + 120, 300); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = '#8a3aa0'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = GOLD; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - 80, cy - 160); g.quadraticCurveTo(cx, cy - 80, cx + 80, cy - 160); g.stroke(); },
  overTorso(g, cx, cy, t, st) { g.fillStyle = '#8a3aa0'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 50); g.lineTo(cx + 100, cy + 50); g.lineTo(cx + 165, cy + 275); g.quadraticCurveTo(cx, cy + 300, cx - 165, cy + 275); g.closePath(); g.fill(); g.stroke(); sash(g, cx, cy, st, t); },
  behindHead(g, hx, hy) { g.beginPath(); g.ellipse(hx, hy + 20, 150, 170, 0, 0, 7); inkFill(g, '#f2b84e', 7); },
  head(g, hx, hy) { g.fillStyle = '#f2b84e'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 130, hy - 40); g.bezierCurveTo(hx - 150, hy - 210, hx + 150, hy - 210, hx + 130, hy - 40); g.lineTo(hx + 124, hy - 70); g.lineTo(hx - 124, hy - 70); g.closePath(); g.fill(); g.stroke(); crown(g, hx, hy - 30, .7); g.fillStyle = 'rgba(255,120,140,.4)'; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 80, hy + 66, 24, 0, 7); g.fill(); }); },
};
const knight = (col) => ({ ...cosGaw, body: col, torso(g, cx, cy) { g.fillStyle = col; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = MAIL; g.beginPath(); g.ellipse(cx, cy - 150, 110, 40, 0, 0, 7); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 12; g.beginPath(); g.moveTo(cx, cy - 90); g.lineTo(cx, cy + 30); g.moveTo(cx - 50, cy - 40); g.lineTo(cx + 50, cy - 40); g.stroke(); } });
function mk(scene, cos, hair, h = 3.1) { const x = new Hero(scene, cos, h); x.hH = h; const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const GAW = (s, h = 3.1) => mk(s, cosGaw, '#6e4426', h);
const ART = (s, h = 3.35) => mk(s, cosArthur, '#8a5a30', h);
const GUIN = (s, h = 3.1) => mk(s, cosGuin, '#f2b84e', h);
const KN = (s, col, hair, h = 3.1) => mk(s, knight(col), hair, h);

// ---------- other bills ----------
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
function art(b, cw, ch, h, draw, x, y, z, o = {}) { const bb = new Bill(b.scene, cw, ch, h, draw, { center: o.center ?? true, order: o.order ?? 4 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
// snowdrift in front of a kneeling knight's legs
function drift(g, w, h) { g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(10, h); g.quadraticCurveTo(40, h * .35, w * .3, h * .3); g.quadraticCurveTo(w * .5, h * .05, w * .7, h * .28); g.quadraticCurveTo(w - 30, h * .3, w - 10, h); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#cfe0ff'; g.beginPath(); g.ellipse(w * .62, h * .7, w * .3, h * .22, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(w * .35, h * .4, w * .12, h * .08, -.3, 0, 7); g.fill(); }
const KNEEL = 110; // px the kneeling knight sinks (legs folded into the snow)
function kneeler(b, x, z, h = 3.1) { const s = GAW(b.scene, h); at(s.mesh, x, 0, z); b.heroes.push(s); return [s, null]; }
// the axe on its own (for the close swing shots): pivot at the canvas centre-bottom
function axeArt(a) { return (g, w, h, t) => axe(g, w / 2, h / 2, a(t), 620, 1, 0); }

// ---------- shots (20 shots in 29.3 s) ----------
const E = 29.3;
const shots = [
  // 1 HOOK: mid-chop. Gawain follows through with the axe; the grinning green head is already flying off the giant's shoulders. Low push in.
  { t0: 0, t1: 1.35, name: 'hook: head flies off', motionAmt: .15, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'hall', [[0, [-.5, 2.3, 7.9], [.3, 3.6, -.6]], [1.35, [-.3, 2.5, 7.0], [.3, 3.8, -.6]]], { fov: 52, margin: 2.3 });
    const gi = giant(b, (t) => ({ headless: true, armL: .5 + Math.sin(t * 6) * .05, armR: .5, lean: -.03 }), 1.0, -1.2);
    const s = GAW(b.scene); at(s.mesh, -.75, 0, .5); b.heroes.push(s);
    const hd = looseHead(b, 2.5, (t) => ({ expr: 'grin', rot: .35 - t * .9, look: -1, lookY: .4 }));
    const tr = art(b, 900, 500, 2.2, (g, w, h, t) => { g.globalAlpha = 1 - t / .45; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.lineWidth = 34 - k * 10; g.beginPath(); g.arc(w / 2, h * 1.3, w * .42 + k * 40, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); } g.globalAlpha = 1; }, .5, 3.6, .2, { order: 5 });
    const ch = burst(b, 'CHOP!', '#ffd23f', -.5, 4.3, .8, .75, -.12, 460);
    const gx = art(b, 1800, 1800, 2.8, axeArt((t) => lerp(.55, .2, ss(0, .4, t))), 0, 0, 0, { order: 3 });
    fgRel(b, c, 'goblet', -1, 2.8, .16, 1.0, 6, { reach: .02 });
    motes(b, 'dust', [-4, 4, 0, 6, -2, 3]);
    finish(b, HALLT); ground(b, HALLT, .05); shafts(b, c, 0xffd8a0, 2, 8, .1);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t); hd.redraw(t); const u = t / 1.35; at(hd.mesh, lerp(1.25, 1.55, u), lerp(4.55, 5.05, Math.sin(u * 1.4)), .1); showAt(ch, t, -1, .9); tr.redraw(t); tr.mesh.visible = t < .45;
      const aR = lerp(2.45, 2.85, ss(0, .4, t)); gx.redraw(t); at(gx.mesh, -.75 + (402 + Math.sin(aR) * 150 - 320) / 1000 * 3.1, (1000 - 612 - Math.cos(aR) * 150) / 1000 * 3.1, .55);
      s.pose({ expr: t < .8 ? 'determined' : 'shock', armR: aR, armL: .9, armLen: 150, look: 1, lookY: t < .8 ? 0 : -1, lean: -.06, bob: 0 }); };
    return b; } },
  // 2 TABLE INSERT, CRANE DOWN: the head lands on the feast table between the boar and the pudding: BONK! ...and winks.
  { t0: 1.35, t1: 2.35, name: 'head lands on table', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'table', [[0, [0, 3.4, 6.6], [0, 1.2, 0]], [1.0, [.15, 2.3, 5.6], [0, 1.2, 0]]], { margin: 2.2 });
    const LAND = .28; const hd = looseHead(b, 2.3, (t) => ({ expr: t > .55 ? 'wink' : 'grin', rot: t < LAND ? lerp(-3.0, 0, t / LAND) : 0, look: 1 }));
    const bk = burst(b, 'BONK!', '#ffd23f', .9, 2.6, .5, .5, .12, 420);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, TABLET); ground(b, TABLET, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); hd.redraw(t); const bounce = t < LAND ? lerp(3.6, 0, (t / LAND) ** 2) : Math.abs(Math.sin((t - LAND) * 9)) * .35 * Math.exp(-(t - LAND) * 5); at(hd.mesh, .05, bounce, .3); showAt(bk, t, LAND); };
    return b; } },
  // 3 SIDE TRUCK: Arthur and Guinevere gasp; the headless body calmly strolls over, picks up the head by its hair.
  { t0: 2.35, t1: 3.85, name: 'picked it up', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hallSide', [[0, [.9, 2.3, 10.8], [.9, 2.7, -.5]], [1.5, [-.1, 2.3, 10.6], [-.1, 2.8, -.5]]], { margin: 2.4 });
    const PICK = .8;
    const gi = giant(b, (t) => { const r = ss(.25, PICK, t), up = ss(PICK, 1.3, t); return { headless: true, lean: lerp(0, .12, r) * (1 - up), armL: .4, handR: [lerp(300, 235, r), lerp(-460, -230, r) + up * -700], hold: t > PICK ? 'head' : null, heldHead: { expr: 'grin', look: -1 }, headK: .8 }; }, -1.15, -.9);
    const hd = looseHead(b, 1.9, () => ({ expr: 'grin', look: 1 }));
    const ar = ART(b.scene); at(ar.mesh, 1.15, 0, .1); b.heroes.push(ar);
    const gu = GUIN(b.scene); at(gu.mesh, 2.1, 0, .3); b.heroes.push(gu);
    fgRel(b, c, 'goblet', -1, 2.6, .14, 1.0, 6, { reach: .02 });
    motes(b, 'dust', [-4, 4, 0, 6, -2, 3]);
    finish(b, HALLT); ground(b, HALLT, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t); hd.redraw(t); at(hd.mesh, -1.15 + 235 / KG * .9, 0, -.7); hd.mesh.visible = t <= PICK;
      ar.pose({ expr: 'shock', armL: 2.6, armR: 2.6, armLen: 130, look: -1, lookY: t > PICK ? -.5 : .3, lean: -.05, bob: 0 });
      gu.pose({ expr: t > .4 ? 'shock' : 'worried', armL: 2.5, armR: .4, armLen: 120, look: -1, lookY: .3, lean: .04, bob: 0 }); };
    return b; } },
  // 4 LOW ANGLE UP, DOLLY IN: the giant holds his own head up like a lantern... it talks: "My turn."
  { t0: 3.85, t1: 5.35, name: 'my turn', motionAmt: .12, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'hallLow', [[0, [-.4, 1.3, 9.0], [.5, 4.6, -1]], [1.5, [-.1, 1.7, 7.6], [.6, 5.0, -1]]], { fov: 52, margin: 2.4 });
    const gi = giant(b, (t, T) => ({ headless: true, armL: .4, handR: [330, -1200], hold: 'head', headK: .85, heldHead: { expr: 'grin', talk: envAt(3.85 + t), look: -1, lookY: .6 } }), .3, -1);
    const s = GAW(b.scene, 3.0); at(s.mesh, -.75, 0, 1.0); b.heroes.push(s);
    motes(b, 'dust', [-4, 4, 0, 7, -2, 3]);
    finish(b, HALLT); ground(b, HALLT, .05); shafts(b, c, 0xffd8a0, 2, 8, .1);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t);
      s.pose({ expr: 'shock', item: 'axe', axAng: .3, armR: .5, armL: .3, armLen: 140, look: 1, lookY: -1, lean: .05, bob: 0 }); };
    return b; } },
  // 5 REVERSE, OVER-THE-SHOULDER: the giant strolls out into the snow, his head turned back: "One year. Don't be late." Wink. Gawain sweats.
  { t0: 5.35, t1: 7.05, name: 'dont be late', motionAmt: .12, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hallRev', [[0, [-1.6, 2.0, 8.6], [.2, 2.7, -2]], [1.7, [-1.2, 2.1, 7.6], [.3, 2.8, -2]]], { margin: 2.3 });
    const gi = giant(b, (t) => ({ headless: true, walk: 1, armL: .3, handR: [300, -1130], hold: 'head', headK: .85, heldHead: { expr: t > 1.3 ? 'wink' : 'grin', talk: envAt(5.35 + t), look: 1 } }), .6, -2.2, 6.6);
    const s = GAW(b.scene); at(s.mesh, -1.35, 0, 2.2); b.heroes.push(s);
    fgRel(b, c, 'candles', -1, 2.6, .12, 1.2, 7, { reach: .02, anim: true });
    motes(b, 'dust', [-4, 4, 0, 6, -1, 3]); motes(b, 'snow', [-3, 3, 0, 6, -6, -2]);
    finish(b, DOORT); ground(b, DOORT, .04);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); gi.redraw(t); at(gi.mesh, .6, 0, lerp(-2.2, -3.6, t / 1.7));
      s.pose({ expr: 'worried', sweat: true, armL: .3, armR: .3, look: 1, lookY: -.3, bob: 0 }); };
    return b; } },
  // 6 A YEAR LATER, CRANE DOWN: Gawain trudges through the snowy valley toward the Green Chapel, shivering.
  { t0: 7.05, t1: 8.35, name: 'a year later', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'chapelRev', [[0, [.7, 3.0, 6.6], [0, 1.7, 0]], [1.3, [.2, 1.9, 5.2], [0, 1.6, 0]]], { margin: 2.4 });
    const s = GAW(b.scene); b.heroes.push(s);
    const br = burst(b, 'BRRR!', '#cfe8ff', .9, 2.7, .6, .45, .12, 420);
    fgRel(b, c, 'holly', 1, 2.6, .2, 1.3, 6, { reach: .02 });
    motes(b, 'snow', [-4, 4, 0, 7, -3, 3]);
    finish(b, VALLT); ground(b, VALLT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); at(s.mesh, lerp(-.3, .05, t / 1.3), 0, lerp(-.9, .5, t / 1.3)); showAt(br, t, .35);
      s.pose({ expr: 'worried', walk: 1, armL: 2.5, armR: 2.5, armLen: 95, lean: Math.sin(t * 40) * .02, look: 0, bob: 1 }); };
    return b; } },
  // 7 WIDE, LOW DOLLY: at the chapel he kneels in the snow; the giant looms with the axe on his shoulder, head back on, grinning.
  { t0: 8.35, t1: 9.4, name: 'knelt in the snow', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'chapel', [[0, [-.9, 1.6, 9.4], [.2, 3.0, -.6]], [1.05, [-.5, 1.7, 8.6], [.2, 3.1, -.6]]], { margin: 2.3 });
    const gi = giant(b, (t) => ({ head: { expr: 'grin', look: -1, lookY: .5 }, armR: .3, handL: [-330, -640], axe: -.25, axeL: 620 }), 1.2, -1.0);
    const [s, d] = kneeler(b, -.55, .6);
    fgRel(b, c, 'holly', -1, 2.6, .18, 1.2, 6, { reach: .02 });
    motes(b, 'snow', [-4, 4, 0, 7, -3, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t); const k = ss(.05, .35, t);
      s.pose({ expr: 'worried', kneel: k, armL: .3, armR: .3, look: 1, lookY: -.4, lean: .06 * k, bob: 0 }); };
    return b; } },
  // 8 SIDE CLOSE, TILT DOWN from his face to his waist: he side-eyes... and flashes a glowing green belt under his tunic.
  { t0: 9.4, t1: 11.35, name: 'secret belt', motionAmt: .12, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'chapelSide', [[0, [.3, 1.5, 4.5], [0, 1.4, .4]], [.7, [.3, 1.45, 4.5], [0, 1.35, .4]], [1.95, [.2, .6, 4.1], [0, .22, .4]]], { margin: 2.3 });
    const [s, d] = kneeler(b, 0, .4);
    motes(b, 'snow', [-3, 3, 0, 4, -2, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t);
      s.pose({ expr: 'smug', kneel: 1, belt: t > .7, glow: ss(.8, 1.3, t), armL: t > .7 ? .9 : .3, armR: t > .7 ? .9 : .3, armLen: 120, look: t < .7 ? Math.sign(Math.sin(t * 9)) : 0, lookY: t < .7 ? 0 : .8, bob: 0 }); };
    return b; } },
  // 9 LOW ANGLE PUSH: Gawain smirks, confident; behind him the giant hoists the axe high over his head.
  { t0: 11.35, t1: 12.95, name: 'nobody could be cut', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'chapelLow', [[0, [-.3, 1.3, 6.6], [-.1, 1.5, 0]], [1.6, [-.1, 1.5, 6.1], [.4, 3.2, -1]]], { fov: 52, margin: 2.6 });
    const gi = giant(b, (t) => { const u = ss(.2, 1.2, t); return { head: { expr: 'grin', look: -1, lookY: .7 }, handL: [lerp(-330, -70, u), lerp(-640, -1330, u)], handR: [lerp(200, 70, u), lerp(-560, -1300, u)], axe: lerp(-.25, -.05, u), glint: u > .95 ? 1 - ss(1.2, 1.5, t) : 0 }; }, .9, -2.4);
    const [s, d] = kneeler(b, -.35, 2.5);
    motes(b, 'snow', [-4, 4, 0, 7, -3, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t);
      s.pose({ expr: 'smug', kneel: 1, belt: true, armL: .3, armR: .3, armLen: 140, look: -1, lookY: 0, bob: 0 }); };
    return b; } },
  // 10 SIDE, SPEED RAMP: the axe whooshes down... Gawain flinches hard... the blade freezes. He peeks with one eye.
  { t0: 12.95, t1: 14.9, name: 'swung, flinched', motionAmt: .12, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'chapelSide', [[0, [.7, 2.6, 10.2], [.7, 3.0, -.5]], [.4, [.7, 2.6, 10.1], [.7, 3.0, -.5]], [1.95, [.5, 2.3, 8.6], [.6, 2.5, -.5]]], { margin: 2.4 });
    const SW = .45, STOP = .62;
    const gi = giant(b, (t) => { const u = ss(SW, STOP, t); return { head: { expr: 'stern', look: -1, lookY: .6 }, handL: [lerp(-70, -260, u), lerp(-1330, -760, u)], handR: [lerp(70, -200, u), lerp(-1300, -740, u)], axe: lerp(-.05, -2.3, u) }; }, 1.6, -.4);
    const [s, d] = kneeler(b, -.25, .4);
    const fl = burst(b, 'FLINCH!', '#ffffff', -.5, 2.9, .6, .55, -.12, 460);
    motes(b, 'snow', [-4, 4, 0, 7, -3, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t); showAt(fl, t, 1.0, 1.9); const f = t > STOP - .08;
      s.pose({ expr: f && t < 1.45 ? 'squeeze' : f ? 'worried' : 'smug', sweat: f, kneel: 1, dy: f ? 22 : 0, belt: true, armL: f ? 2.7 : .3, armR: f ? 2.7 : .3, armLen: 110, lean: f ? -.05 : 0, look: t > 1.45 ? 1 : 0, lookY: t > 1.45 ? -.8 : 0, bob: 0 }); };
    return b; } },
  // 11 LOW ANGLE UP, DOLLY INTO HIS FACE: the giant roars with laughter: "Scared?" Gawain shrinks in the corner of the frame.
  { t0: 14.9, t1: 16.8, name: 'scared?', motionAmt: .12, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'chapel', [[0, [-1.0, 1.0, 9.6], [.4, 4.2, -1]], [1.9, [-.6, 1.5, 7.8], [.5, 4.6, -1]]], { fov: 52, margin: 2.4 });
    const gi = giant(b, (t) => ({ laugh: t < 1.05, head: { expr: t < 1.05 ? 'laugh' : 'smug', talk: t > 1.05 ? envAt(14.9 + t) : 0, look: -1, lookY: .7 }, handL: [-330, -680], handR: [230, -520], axe: -.25 }), .6, -1.2);
    const [s, d] = kneeler(b, -.7, 1.0);
    const ha = burst(b, 'HA HA HA!', '#ffd23f', 1.2, 6.4, -.6, .8, .1, 560);
    motes(b, 'snow', [-4, 4, 0, 7, -3, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t); showAt(ha, t, .05, 1.0);
      s.pose({ expr: 'worried', sweat: true, kneel: 1, belt: true, armL: .3, armR: .3, look: 1, lookY: -1, lean: .05, bob: 0 }); };
    return b; } },
  // 12 GIANT'S POV, HIGH ANGLE DOWN: the huge blade sweeps in over tiny Gawain, WHOOSH, and stops.
  { t0: 16.8, t1: 17.85, name: 'second swing', motionAmt: .12, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'snowHigh', [[0, [0, 5.0, 4.4], [0, .9, .2]], [1.05, [0, 4.6, 3.9], [0, .9, .2]]], { fov: 52, margin: 2.3 });
    const [s, d] = kneeler(b, -.3, .3);
    const SW = .25, STOP = .45;
    const ax = art(b, 1800, 1800, 4.5, axeArt((t) => lerp(-.2, -1.52, ss(SW, STOP, t))), 0, 0, 0, { order: 5 });
    const wh = burst(b, 'WHOOSH!', '#ffffff', -.45, 2.7, 1.0, .5, -.1, 480);
    motes(b, 'snow', [-3, 3, 0, 5, -2, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); ax.redraw(t); at(ax.mesh, 1.7, 1.45, .6); showAt(wh, t, SW, .95);
      s.pose({ expr: t > STOP ? 'squeeze' : 'worried', sweat: true, kneel: 1, belt: true, armL: 2.6, armR: 2.6, armLen: 110, look: 0, lookY: -1, bob: 0 }); };
    return b; } },
  // 13 CLOSE SIDE DOLLY: the blade hangs one inch from his neck; eyes squeezed shut, sweat flying.
  { t0: 17.85, t1: 19.05, name: 'an inch from his neck', motionAmt: .12, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'chapelSide', [[0, [.9, 1.5, 5.4], [.2, 1.3, .3]], [1.2, [.5, 1.35, 4.4], [.2, 1.25, .3]]], { margin: 2.3 });
    const [s, d] = kneeler(b, -.2, .3);
    const ax = art(b, 1800, 1800, 4.5, axeArt(() => -1.52), 0, 0, 0, { order: 5 });
    const ib = burst(b, '1 INCH!', '#ffd23f', -.55, 2.35, .6, .42, -.12, 460);
    motes(b, 'snow', [-3, 3, 0, 4, -2, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); ax.redraw(t); at(ax.mesh, 1.8, 1.42, .6); showAt(ib, t, .55);
      s.pose({ expr: 'squeeze', sweat: true, kneel: 1, belt: true, armL: 2.6, armR: 2.6, armLen: 110, look: 0, bob: 0, lean: -.04 + Math.sin(t * 40) * .008 }); };
    return b; } },
  // 14 LOW ANGLE, DUTCH, SPEED RAMP: the giant, stern now, heaves the axe up one last time... hold.
  { t0: 19.05, t1: 19.85, name: 'third swing', motionAmt: .12, dutch: .08, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'chapelLow', [[0, [.6, 1.0, 8.6], [0, 4.6, -1]], [.35, [.6, 1.0, 8.5], [0, 4.6, -1]], [.8, [.4, 1.3, 7.2], [0, 4.8, -1]]], { fov: 52, margin: 2.4 });
    const gi = giant(b, (t) => { const u = ss(.1, .4, t); return { head: { expr: 'stern', look: 0, lookY: .8 }, handL: [lerp(-300, -70, u), lerp(-800, -1330, u)], handR: [lerp(300, 70, u), lerp(-780, -1300, u)], axe: lerp(-1.0, -.05, u), glint: t > .45 ? 1 - ss(.45, .8, t) : 0 }; }, 0, -1.2);
    motes(b, 'snow', [-4, 4, 0, 7, -3, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t); };
    return b; } },
  // 15 CLOSE, PUSH IN: TINK. He opens his eyes, touches his neck... a tiny red scratch. Relief.
  { t0: 19.85, t1: 21.15, name: 'tiny scratch', motionAmt: .12, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'chapel', [[0, [.2, 1.5, 5.6], [0, 1.35, .4]], [1.3, [.1, 1.45, 4.6], [0, 1.35, .4]]], { margin: 2.2 });
    const [s, d] = kneeler(b, 0, .4);
    const tk = burst(b, 'tink.', '#ffffff', .8, 1.95, .7, .45, .1, 360);
    motes(b, 'snow', [-3, 3, 0, 4, -2, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(tk, t, .05, .8);
      s.pose({ expr: t < .3 ? 'squeeze' : t < .8 ? 'shock' : 'happy', scratch: true, kneel: 1, belt: true, item: t > .35 ? 'touch' : null, armR: t > .35 ? 3.0 : .3, armLen: t > .35 ? 120 : 130, armL: .3, look: .6, lookY: .3, bob: 0 }); };
    return b; } },
  // 16 REVERSE WIDE, DOLLY IN: the giant bends down and taps the green belt. Gawain freezes: busted.
  { t0: 21.15, t1: 23.15, name: 'knew about the belt', motionAmt: .12, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'chapelRev', [[0, [-.2, 2.2, 9.6], [.3, 2.6, -.5]], [2.0, [-.5, 1.9, 7.8], [.0, 2.0, -.5]]], { margin: 2.4 });
    const TAP = 1.0;
    const gi = giant(b, (t) => { const u = ss(.2, TAP, t); return { lean: -.1 * u, head: { expr: 'smug', look: -1, lookY: 1 }, handR: [330, -700], axeHand: 1, axe: .25, handL: [lerp(-330, -470, u), lerp(-640, -170, u)], point: u > .9 ? -2.3 : null, pointHand: 0 }; }, 1.35, -.5);
    const [s, d] = kneeler(b, -.55, .6);
    const ex = burst(b, '!', '#ffd23f', -.35, 2.6, .8, .6, .08, 240);
    fgRel(b, c, 'holly', -1, 2.6, .16, 1.2, 6, { reach: .02 });
    motes(b, 'snow', [-4, 4, 0, 7, -3, 3]);
    finish(b, VALLT); ground(b, VALLT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t); showAt(ex, t, TAP, 1.8);
      s.pose({ expr: t > TAP ? 'shock' : 'happy', scratch: true, kneel: 1, belt: true, glow: t > TAP ? 1 : 0, armL: t > TAP ? 2.4 : .3, armR: t > TAP ? 2.4 : .3, armLen: 120, look: 1, lookY: t > TAP ? 0 : -.6, bob: 0 }); };
    return b; } },
  // 17 SIDE, PUSH IN: the giant wags a finger, grinning; Gawain shrinks, blushing. "CHEATER!"
  { t0: 23.15, t1: 24.6, name: 'for cheating', motionAmt: .12, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'chapelSide', [[0, [.9, 2.2, 9.6], [.6, 2.5, -.6]], [1.45, [.7, 2.2, 8.4], [.5, 2.6, -.6]]], { margin: 2.3 });
    const gi = giant(b, (t) => ({ head: { expr: 'grin', look: -1, lookY: .7 }, handL: [-330, -640], axe: -.25, handR: [340, -1020], point: Math.sin(t * 14) * .35 }), 1.5, -.9);
    const [s, d] = kneeler(b, -.5, .9);
    const ch = burst(b, 'CHEATER!', '#ff5a5a', 1.2, 5.6, .2, .7, -.1, 520);
    motes(b, 'snow', [-4, 4, 0, 7, -3, 3]);
    finish(b, SNOWT); ground(b, SNOWT, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gi.redraw(t); showAt(ch, t, .85);
      s.pose({ expr: 'sad', scratch: true, kneel: 1, dy: 12, belt: true, armL: .2, armR: .2, look: 1, lookY: -.5, lean: .08, bob: 0 }); };
    return b; } },
  // 18 BACK AT CAMELOT, REVERSE: Gawain trudges in through the snowy doors, head hung, the green belt tied on for all to see.
  { t0: 24.6, t1: 26.0, name: 'ashamed', motionAmt: .12, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hallRev', [[0, [.3, 1.9, 7.2], [0, 2.0, -1]], [1.4, [.2, 1.7, 5.6], [0, 1.6, -1]]], { margin: 2.3 });
    const s = GAW(b.scene); b.heroes.push(s);
    fgRel(b, c, 'candles', 1, 2.6, .12, 1.2, 7, { reach: .02, anim: true });
    motes(b, 'dust', [-4, 4, 0, 6, -1, 3]); motes(b, 'snow', [-3, 3, 0, 6, -6, -2]);
    finish(b, DOORT); ground(b, DOORT, .04);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); at(s.mesh, 0, 0, lerp(-1.2, 1.3, t / 1.4));
      s.pose({ expr: 'sad', scratch: true, belt: true, walk: 1, armL: .15, armR: .15, armLen: 140, lean: .1, lookY: .6, bob: 1 }); };
    return b; } },
  // 19 SIDE DOLLY INTO HIS FACE: Arthur and Guinevere stare at the belt... Gawain sighs: forever.
  { t0: 26.0, t1: 27.5, name: 'wore it forever', motionAmt: .12, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hallSide', [[0, [.5, 1.9, 6.8], [0, 1.5, .5]], [1.5, [.15, 1.75, 4.9], [0, 1.35, .5]]], { margin: 2.3 });
    const s = GAW(b.scene); at(s.mesh, 0, 0, .5); b.heroes.push(s);
    const sg = burst(b, 'sigh...', '#ffffff', .75, 2.75, .7, .38, .1, 420);
    motes(b, 'dust', [-4, 4, 0, 6, -2, 3]);
    finish(b, HALLT); ground(b, HALLT, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t);
      showAt(sg, t, .55); s.pose({ expr: 'sad', scratch: true, belt: true, glow: .35, armL: .15, armR: .15, lean: .06 - ss(.5, 1.0, t) * .04, lookY: .8, bob: 0 }); };
    return b; } },
  // 20 PULL-OUT ARC: all of Camelot has green belts on too: Arthur, Guinevere, two knights, thumbs up. Gawain beams.
  { t0: 27.5, t1: E, name: 'all of Camelot', motionAmt: .1, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [-.6, 1.5, 5.6], [0, .9, 0]], [1.8, [1.0, 1.8, 9.9], [0, 1.0, -.2]]], { margin: 2.6 });
    const s = GAW(b.scene); at(s.mesh, 0, 0, .6); b.heroes.push(s);
    const ar = ART(b.scene); at(ar.mesh, -.95, 0, .1); b.heroes.push(ar);
    const gu = GUIN(b.scene); at(gu.mesh, .95, 0, .1); b.heroes.push(gu);
    const k1 = KN(b.scene, '#2f6fd0', '#1a1414', 3.2); at(k1.mesh, -1.7, 0, -.7); b.heroes.push(k1);
    const k2 = KN(b.scene, '#e0a020', '#c8803a', 3.0); at(k2.mesh, 1.7, 0, -.7); b.heroes.push(k2);
    const fs = burst(b, 'FASHION!', '#34c759', 0, 3.25, .4, .85, -.1, 520);
    motes(b, 'dust', [-4, 4, 0, 6, -2, 3]); motes(b, 'sparkle', [-3, 3, 0, 4, -1, 2]);
    finish(b, HALLT); ground(b, HALLT, .05); shafts(b, c, 0xffd8a0, 2, 8, .1);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(fs, t, .9);
      s.pose({ expr: t < .5 ? 'shock' : 'happy', scratch: true, belt: true, armL: t > .5 ? 2.5 : .3, armR: t > .5 ? 2.5 : .3, armLen: 140, look: 0, bob: .8 });
      [ar, gu, k1, k2].forEach((x, i) => x.pose({ expr: 'happy', belt: true, armR: 2.5 + Math.sin(t * 10 + i) * .1, armL: .3, armLen: 120, look: i % 2 ? -1 : 1, bob: .6 })); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[1.95, .9], [3.62, .92], [4.96, .9], [6.73, .92], [10.92, .9], [12.67, .93], [14.41, .9], [16.01, .9], [18.64, .9], [20.58, .9], [22.66, .93], [24.1, .9], [28.81, .88]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 is the hook image
buildFilm(shots, E);
const HALLK = [0.5, 0.2, '255,200,130', 0.18, 1], TABK = [0.55, 0.25, '255,200,130', 0.16, 1], DOORK = [0.5, 0.25, '190,210,255', 0.14, 0], SNOWK = [0.72, 0.12, '255,200,215', 0.15, 0], VALK = [0.7, 0.2, '255,215,170', 0.16, 0];
const LOOKS = shots.map((s, i) => [0, 2, 3, 18, 19].includes(i) ? HALLK : i === 1 ? TABK : [4, 17].includes(i) ? DOORK : [5, 15].includes(i) ? VALK : SNOWK);
FILM.post = looksPost(shots, LOOKS, (g, t) => { [13.55, 17.2, 19.9].forEach(p => { if (t > p && t < p + .2) { const f = 1 - ss(p, p + .2, t); g.fillStyle = `rgba(255,255,255,${f * .3})`; g.fillRect(0, 0, W, H); } }); });
ready();
