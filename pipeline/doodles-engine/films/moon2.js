// The rabbit in the Moon (Aztec; Florentine Codex, Book 7): at Teotihuacan the gods need a sun. Proud, rich Tecuciztecatl volunteers
// but balks at the fire four times; poor, pimply Nanahuatzin jumps and becomes the Sun. Ashamed, Tecuciztecatl jumps after him: two suns,
// too bright, so a god throws a rabbit in his face and he dims into the Moon, rabbit and all.
// V11 look via kit11.js (helpers copied unchanged from films/thor11.js). Fast pace (Dec 23 rule): ~30.6 s, 101 words, ~202 wpm.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, WARM, COOL, SUN, DAY, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['pyre', 'pyreLow', 'pyreHigh', 'pyreSide', 'dawn', 'bright', 'night', 'corner', 'altar'].map(k => [k, `/plates/moon/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/moon.words.json')).json();
VO.env = await (await fetch('/data/moon.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', TURQ = '#2fb5a8', JADE = '#3f9a5a', RED = '#c23b2b', QUETZ = '#2f9a4a';
const FIRE = 0xffc49a, NIGHT = 0xc8d4ff, DAWN = 0xffd8c0, GLARE = 0xfff8e8;

// ---------- feathered headdresses ----------
function plumes(g, hx, hy, t, cols, n, len, spread = 1.1) { g.lineJoin = 'round';
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i / (n - 1) - .5) * spread * 2, w = Math.sin(t * 3 + i) * .03; g.save(); g.translate(hx, hy - 150); g.rotate(a + Math.PI / 2 + w);
    g.fillStyle = cols[i % cols.length]; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-30, -len * .5, 0, -len); g.quadraticCurveTo(30, -len * .5, 0, 0); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -10); g.lineTo(0, -len + 20); g.stroke(); g.restore(); } }
function band(g, hx, hy, col, gem) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(hx - 135, hy - 110, 270, 46, 18); g.fill(); g.stroke(); g.fillStyle = gem; g.beginPath(); g.arc(hx, hy - 87, 18, 0, 7); g.fill(); g.stroke(); }
function blush(g, hx, hy) { g.fillStyle = 'rgba(255,90,90,.55)'; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 80, hy + 62, 32, 22, 0, 0, 7); g.fill(); }); }
function sweat(g, hx, hy, t) { g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const y = hy - 60 + ((t * 2) % 1) * 60; g.beginPath(); g.moveTo(hx + 130, y - 22); g.quadraticCurveTo(hx + 146, y, hx + 130, y + 10); g.quadraticCurveTo(hx + 114, y, hx + 130, y - 22); g.fill(); g.stroke(); }
function shade3(g, hx, hy) { g.fillStyle = 'rgba(0,0,0,.0)'; }

// ---------- costumes ----------
const cosTecu = { body: TURQ, sleeve: TURQ, sleeveFrac: .4, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: GOLD, pant: '#1f7a72', pantFrac: .5,
  back(g, cx, t) { g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 10; g.beginPath(); g.moveTo(cx - 115, 590); g.lineTo(cx + 115, 590); g.lineTo(cx + 175 + w, 960); g.quadraticCurveTo(cx, 985, cx - 175 + w, 960); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = TURQ; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = GOLD; g.beginPath(); g.ellipse(cx, cy - 150, 150, 70, 0, 0, Math.PI); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
    g.fillStyle = JADE; for (let k = -3; k <= 3; k++) { g.beginPath(); g.arc(cx + k * 34, cy - 110 + Math.abs(k) * -6, 12, 0, 7); g.fill(); g.stroke(); } g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 60, 280, 26); g.fillStyle = RED; for (let x = -120; x <= 120; x += 40) { g.beginPath(); g.moveTo(cx + x - 12, cy + 86); g.lineTo(cx + x + 12, cy + 86); g.lineTo(cx + x, cy + 110); g.fill(); } },
  behindHead(g, hx, hy, t) { plumes(g, hx, hy, t, [QUETZ, '#57c24a', TURQ, GOLD], 9, 300, 1.15); },
  head(g, hx, hy, t, st) { band(g, hx, hy, GOLD, TURQ); g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 124, hy + 30, 22, 0, 7); g.fill(); g.stroke(); g.fillStyle = JADE; g.beginPath(); g.arc(hx + s * 124, hy + 30, 9, 0, 7); g.fill(); g.fillStyle = GOLD; });
    if (st.blush) blush(g, hx, hy); if (st.sweat) sweat(g, hx, hy, t); },
};
const cosNana = { body: '#9a7a52', sleeve: '#9a7a52', sleeveFrac: .3, leg: SKIN, arm: SKIN, shoe: '#6a4a2a', pant: '#7a5a3a', pantFrac: .4,
  torso(g, cx, cy) { g.fillStyle = '#9a7a52'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = '#6a4a2a'; g.lineWidth = 5; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(cx - 140, cy - 120 + k * 52); g.lineTo(cx + 140, cy - 110 + k * 52); g.stroke(); }
    g.fillStyle = '#c8a878'; [[cx - 60, cy - 20], [cx + 50, cy + 70]].forEach(([x, y]) => { g.fillRect(x, y, 46, 40); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, y, 46, 40); }); },
  head(g, hx, hy, t, st) { g.fillStyle = '#e8604a'; g.strokeStyle = INK; g.lineWidth = 3; [[-70, -40], [60, -60], [-90, 50], [85, 40], [-30, 120], [40, 110], [10, -95], [-110, -5]].forEach(([x, y]) => { g.beginPath(); g.arc(hx + x, hy + y, 10, 0, 7); g.fill(); g.stroke(); });
    g.fillStyle = '#c8a878'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(hx - 130, hy - 98, 260, 26, 10); g.fill(); g.stroke(); g.fillStyle = '#e8dcc0'; g.save(); g.translate(hx + 90, hy - 110); g.rotate(.5); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-16, -60, 0, -110); g.quadraticCurveTo(16, -60, 0, 0); g.fill(); g.stroke(); g.restore();
    if (st.sweat) sweat(g, hx, hy, t); },
};
const godCos = (body, plume, bandCol) => ({ body, sleeve: body, sleeveFrac: .4, leg: SKIN, arm: SKIN, shoe: '#6a4a2a', pant: shade(body, .7), pantFrac: .5,
  torso(g, cx, cy) { g.fillStyle = body; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#f4ead0'; g.fillRect(cx - 140, cy + 50, 280, 30); g.fillStyle = shade(body, .7); for (let x = -120; x <= 120; x += 48) { g.fillRect(cx + x - 10, cy + 55, 20, 20); } },
  behindHead(g, hx, hy, t) { plumes(g, hx, hy, t, plume, 5, 170, .7); },
  head(g, hx, hy, t, st) { band(g, hx, hy, bandCol, '#f4ead0'); if (st.blush) blush(g, hx, hy); if (st.sweat) sweat(g, hx, hy, t);
    if (st.shade) { g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(hx, hy - 50, 120, 34, 0, 0, 7); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.item === 'torch') { g.strokeStyle = INK; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 40); g.lineTo(x, y - 140); g.stroke(); g.strokeStyle = '#8a5a30'; g.lineWidth = 9; g.stroke(); const f = 1 + .12 * Math.sin(t * 13); g.fillStyle = '#ff8a1e'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 30, y - 140); g.quadraticCurveTo(x - 30, y - 200 * f, x, y - 240 * f); g.quadraticCurveTo(x + 30, y - 200 * f, x + 30, y - 140); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ffe27a'; g.beginPath(); g.ellipse(x, y - 165, 13, 30 * f, 0, 0, 7); g.fill(); }
    if (st.item === 'rabbit') rabbit(g, x, y - 40, .55, 0, t); },
});
const GODS = [['#c23b2b', [GOLD, '#ff7a3a', '#fff'], '#2f4a8a'], ['#2f4a8a', ['#57c24a', TURQ, '#fff'], GOLD], ['#3f9a5a', [RED, GOLD, '#fff'], '#c23b2b'], ['#7a3aa8', [TURQ, '#ffd23f', '#fff'], '#3f9a5a']];
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); const p = x.pose.bind(x); x.pose = st => p({ hair, ...st }); return x; }
const TECU = (s, h = 3.4) => mk(s, cosTecu, '#1e1612', h);
const NANA = (s, h = 2.8) => mk(s, cosNana, '#2a1a12', h);
const GOD = (s, i, h = 3.1) => { const c = GODS[i % 4]; return mk(s, godCos(...c), '#1e1612', h); };

// ---------- art ----------
const RB = { scared: false };
function rabbit(g, x, y, sc = 1, rot = 0, t = 0, flat = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc * (1 + flat * .4), sc * (1 - flat * .5)); g.lineJoin = 'round';
  g.fillStyle = '#f4f1ea'; g.strokeStyle = INK; g.lineWidth = 8;
  [[-30, -.25], [10, .15]].forEach(([ex, ea]) => { g.save(); g.translate(ex + 60, -70); g.rotate(ea + Math.sin(t * 8) * .08); g.beginPath(); g.ellipse(0, -80, 26, 90, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f4a0b0'; g.beginPath(); g.ellipse(0, -80, 12, 66, 0, 0, 7); g.fill(); g.fillStyle = '#f4f1ea'; g.restore(); });
  g.beginPath(); g.ellipse(-20, 20, 110, 80, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(-130, 0, 28, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(70, -30, 72, 62, 0, 0, 7); g.fill(); g.stroke();
  if (RB.scared) { [[62, -50], [104, -50]].forEach(([ex, ey]) => { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(ex, ey, 24, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(ex + 2, ey + 2, 7, 0, 7); g.fill(); }); g.fillStyle = '#6b1d24'; g.lineWidth = 5; g.beginPath(); g.ellipse(100, 4, 15, 20, 0, 0, 7); g.fill(); g.stroke(); } else { g.fillStyle = INK; g.beginPath(); g.arc(92, -44, 11, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(95, -48, 4, 0, 7); g.fill(); }
  g.fillStyle = '#f4a0b0'; g.beginPath(); g.arc(138, -22, 10, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(130, -8); g.quadraticCurveTo(122, 6, 110, 0); g.stroke();
  g.fillStyle = '#f4f1ea'; g.strokeStyle = INK; g.lineWidth = 7; [[-70, 90], [40, 92]].forEach(([fx, fy]) => { g.beginPath(); g.ellipse(fx, fy, 34, 16, 0, 0, 7); g.fill(); g.stroke(); }); g.restore(); }
function rabbitBill(b, h = .8) { const st = { rot: 0 }; const r = new Bill(b.scene, 420, 420, h, (g, w, hh, t) => rabbit(g, w / 2, hh * .55, .9, st.rot, t), { center: true, order: 6 }); Object.defineProperty(r, 'rot', { get: () => st.rot, set: v => { st.rot = v; } }); b.bills.push(r); return r; }
// a sun with a face; k = moon amount (0 gold sun .. 1 pale moon); face: 'nana' | 'tecu'; mark = rabbit print
function sunArt(g, w, h, t, o) { const cx = w / 2, cy = h / 2, k = o.k || 0, R0 = w * .3;
  const col = (a, b2) => { const A = new THREE.Color(a), B = new THREE.Color(b2); return '#' + A.lerp(B, k).getHexString(); };
  const gl = g.createRadialGradient(cx, cy, R0 * .8, cx, cy, w * .5); gl.addColorStop(0, `rgba(255,${lerp(220, 235, k)},${lerp(120, 255, k)},${lerp(.75, .35, k)})`); gl.addColorStop(1, 'rgba(255,220,140,0)'); g.fillStyle = gl; g.fillRect(0, 0, w, h);
  if (k < .95) { g.save(); g.translate(cx, cy); g.rotate(t * .4); g.globalAlpha = 1 - k; for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.fillStyle = i % 2 ? '#ffb030' : '#ffd23f'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(-26, -R0 - 6); g.lineTo(0, -R0 - 70 - (i % 2) * 24); g.lineTo(26, -R0 - 6); g.closePath(); g.fill(); g.stroke(); } g.restore(); g.globalAlpha = 1; }
  g.fillStyle = col('#ffd23f', '#e6ecf4'); g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = col('#ffe98a', '#f8fbff'); g.beginPath(); g.arc(cx - R0 * .3, cy - R0 * .35, R0 * .35, 0, 7); g.fill();
  if (k > .3) { g.globalAlpha = (k - .3) / .7; g.fillStyle = 'rgba(150,160,185,.6)'; [[.35, .4, .14], [-.4, .3, .1], [.1, -.5, .08]].forEach(([x, y, r]) => { g.beginPath(); g.arc(cx + x * R0, cy + y * R0, r * R0, 0, 7); g.fill(); }); g.globalAlpha = 1; }
  if (o.mark > 0) { g.save(); g.globalAlpha = o.mark; g.translate(cx, cy + R0 * .1); g.scale(R0 / 260, R0 / 260); if (o.alive) { g.rotate(Math.sin(t * 7) * .06); g.translate(0, -Math.abs(Math.sin(t * 7)) * 12); } g.fillStyle = k > .5 ? 'rgba(110,120,150,.75)' : 'rgba(180,110,40,.7)';
    g.beginPath(); g.ellipse(-20, 30, 120, 85, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(85, -40, 70, 60, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(60, -170, 26, 92, -.25, 0, 7); g.fill(); g.beginPath(); g.ellipse(110, -165, 26, 92, .2, 0, 7); g.fill(); g.beginPath(); g.arc(-140, 10, 30, 0, 7); g.fill(); if (o.alive) { g.strokeStyle = '#f8fbff'; g.fillStyle = '#f8fbff'; g.lineWidth = 9; g.lineCap = 'round'; if (o.wink) { g.beginPath(); g.arc(100, -48, 15, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } else { g.beginPath(); g.arc(100, -48, 12, 0, 7); g.fill(); } g.beginPath(); g.arc(120, -22, 20, .5, 1.9); g.stroke(); } g.restore(); }
  if (o.face) { const ex = o.expr || 'happy', fy = cy + R0 * .05, eyeK = 1 - (o.mark || 0) * .6; g.fillStyle = INK; g.strokeStyle = INK; g.lineWidth = 8;
    if (ex === 'squint') { [-1, 1].forEach(s => { g.beginPath(); g.moveTo(cx + s * R0 * .38 - 20, fy - 30); g.lineTo(cx + s * R0 * .38 + 20 * s, fy - 18); g.lineTo(cx + s * R0 * .38 - 20, fy - 6); g.stroke(); }); }
    else [-1, 1].forEach(s => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx + s * R0 * .35, fy - 20, 30, 34 * eyeK, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(cx + s * R0 * .35 + 4, fy - 16, ex === 'shock' ? 8 : 13, 0, 7); g.fill(); });
    if (ex === 'shock') { g.fillStyle = '#6b1d24'; g.beginPath(); g.ellipse(cx, fy + R0 * .4, 26, 34, 0, 0, 7); g.fill(); g.stroke(); }
    else { g.fillStyle = '#6b1d24'; g.beginPath(); g.moveTo(cx - 60, fy + R0 * .3); g.quadraticCurveTo(cx, fy + R0 * .3 + 70, cx + 60, fy + R0 * .3); g.closePath(); g.fill(); g.stroke(); }
    if (o.face === 'nana') { g.fillStyle = '#ff7a3a'; g.lineWidth = 3; [[-.6, -.4], [.55, -.5], [-.55, .4], [.6, .35], [0, -.65]].forEach(([x, y]) => { g.beginPath(); g.arc(cx + x * R0, cy + y * R0, 11, 0, 7); g.fill(); g.stroke(); }); }
    if (o.face === 'tecu') { g.fillStyle = TURQ; g.lineWidth = 5; [-1, 1].forEach(s => { g.beginPath(); g.arc(cx + s * R0 * .95, cy + R0 * .1, 18, 0, 7); g.fill(); g.stroke(); }); } } }
function sunBill(b, h, o) { const s = new Bill(b.scene, 700, 700, h, (g, w, hh, t) => sunArt(g, w, hh, t, o), { center: true, order: 1, depthWrite: false }); s.o = o; b.bills.push(s); return s; }
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
function flareArt(g, w, h, t) { const k = ss(0, .22, t), a = 1 - ss(.35, .95, t); if (a <= 0) return; g.save(); g.globalAlpha = a; const cx = w / 2, cy = h * .62;
  const gw = g.createRadialGradient(cx, cy, 0, cx, cy, w * .5 * (.5 + k * .5)); gw.addColorStop(0, 'rgba(255,255,235,1)'); gw.addColorStop(.35, 'rgba(255,225,110,.9)'); gw.addColorStop(.7, 'rgba(255,140,30,.45)'); gw.addColorStop(1, 'rgba(255,110,20,0)'); g.fillStyle = gw; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { const an = -Math.PI / 2 + (i / 15 - .5) * 3.6, r = (70 + 60 * ((i * 37) % 7) / 7) + k * (150 + 90 * ((i * 53) % 5) / 5) + t * 60, x = cx + Math.cos(an) * r * .8, y = cy + Math.sin(an) * r + t * t * 90, z = (15 + (i * 29) % 16) * (1 - ss(.2, 1, t) * .6); g.fillStyle = i % 3 ? '#ffd23f' : '#ff8a1e'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y - z * 1.7); g.quadraticCurveTo(x + z * 1.2, y, x, y + z); g.quadraticCurveTo(x - z * 1.2, y, x, y - z * 1.7); g.fill(); g.stroke(); }
  g.restore(); }
function flare(b, x, y, z, h) { const f = new Bill(b.scene, 600, 800, h, flareArt, { center: true, order: 7, depthWrite: false }); at(f.mesh, x, y, z); b.bills.push(f); return f; }
function speedArt(g, w, h, t) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const y = 30 + i * (h - 60) / 4, u = (t * 3 + i * .3) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.moveTo(w * .1 + u * 40, y); g.lineTo(w * .9 - u * 40, y); g.stroke(); } g.globalAlpha = 1; }
function glareArt(g, w, h, t) { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * .6); gr.addColorStop(0, 'rgba(255,255,240,.9)'); gr.addColorStop(1, 'rgba(255,255,230,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
function basketArt(g, w, h) { g.fillStyle = '#c8a060'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(40, h * .35); g.lineTo(w - 40, h * .35); g.lineTo(w - 80, h - 20); g.lineTo(80, h - 20); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = '#8a6a3a'; g.lineWidth = 5; for (let y = h * .45; y < h - 30; y += 26) { g.beginPath(); g.moveTo(60, y); g.lineTo(w - 60, y); g.stroke(); } g.fillStyle = '#c8a060'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(w / 2, h * .35, w / 2 - 40, 30, 0, 0, 7); g.fill(); g.stroke(); }

// ---------- shots (20 shots in 30.6 s; cuts every 1.2-2.4 s) ----------
const E = 30.6;
const shots = [
  // 1 HOOK: a god hurls a rabbit up into the face of the second sun; low angle tilting up with it; SPLAT
  { t0: 0, t1: 2.35, name: 'hook: rabbit thrown at the moon', motionAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'night', [[0, [.35, 2.35, 4.7], [.25, 2.45, 0]], [.42, [.3, 1.9, 5.1], [.2, 2.9, 0]], [2.35, [.1, 1.4, 5.8], [.25, 4.5, 0]]], { fov: 52, margin: 2.7 });
    const g1 = GOD(b.scene, 0); at(g1.mesh, -.6, 0, .3); b.heroes.push(g1);
    const g2 = GOD(b.scene, 1, 3.0); at(g2.mesh, 1.35, 0, -.5); b.heroes.push(g2);
    const sn = sunBill(b, 3.7, { k: 0, face: 'tecu', expr: 'happy', mark: 0 }); at(sn.mesh, .6, 6.3, -2.5);
    const r = rabbitBill(b, 1.35); const sp = burst(b, 'SPLAT!', '#ffd23f', .1, 5.2, -1.8, .55, -.12, 560);
    motes(b, 'sparkle', [-3, 3, 0, 8, -3, 3]);
    finish(b, NIGHT); ground(b, NIGHT, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); RB.scared = true; const T = 1.7, T0 = .34, u = clamp((t - T0) / (T - T0)); r.rot = t < T0 ? Math.sin(t * 40) * .06 : (t - T0) * 9.2; r.mesh.visible = t < T; r.redraw(t); at(r.mesh, lerp(.36, .58, u), lerp(2.45, 6.1, u) + Math.sin(u * Math.PI) * .4, lerp(.75, -2.0, u));
      const hit = ss(T, T + .1, t); sn.o.mark = hit; sn.o.expr = t > T ? 'shock' : 'happy'; sn.o.k = ss(T + .1, 2.35, t) * .8; sn.redraw(t); showAt(sp, t, T);
      g1.pose({ expr: t < .3 ? 'smug' : 'happy', armR: t < .3 ? 2.25 : lerp(2.25, 2.9, ss(.3, .45, t)), armLen: 135, armL: .5, look: 1, lookY: -1, lean: t < .3 ? -.06 : .04 });
      g2.pose({ expr: t > T ? 'shock' : 'worried', armL: .3, armR: t > T ? 2.5 : .3, look: -1, lookY: -1 }); };
    return b; } },
  // 2 HIGH ANGLE: the world is dark; the gods huddle around the bonfire with torches
  { t0: 2.35, t1: 3.62, name: 'total darkness: only eyes', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pyreHigh', [[0, [0, 8.8, 7.6], [0, .7, -.3]], [1.27, [-.3, 7.8, 6.6], [0, .8, -.2]]], { margin: 1.9 });
    const gs = [[-1.3, .2, 0], [-.4, .5, 1], [.5, .5, 2], [1.4, .2, 3]].map(([x, z, i]) => { const g = GOD(b.scene, i, 3.0); at(g.mesh, x, 0, z); b.heroes.push(g); return g; });
    motes(b, 'embers', [-3, 3, 0, 6, -3, 3]);
    finish(b, FIRE); ground(b, FIRE, .06);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); gs.forEach((g, i) => g.pose({ expr: 'worried', item: i % 2 ? 'torch' : 'none', armR: i % 2 ? .9 : .3, armL: .3, look: i < 2 ? 1 : -1, lookY: -1 })); };
    return b; } },
  // 3 LOW-ISH: "It needed a sun." Gods point up at the empty black sky
  { t0: 3.62, t1: 4.7, name: 'needed a sun', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'corner', [[0, [.3, 1.5, 6.6], [0, 2.4, 0]], [1.08, [0, 1.4, 6.0], [0, 2.7, 0]]], { margin: 2.2 });
    const g1 = GOD(b.scene, 2); at(g1.mesh, -.75, 0, .3); b.heroes.push(g1);
    const g2 = GOD(b.scene, 3); at(g2.mesh, .8, 0, .1); b.heroes.push(g2);
    const q = burst(b, '?', '#ffd23f', .05, 4.4, .2, .7, .12, 300);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, FIRE); ground(b, FIRE, .05);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); showAt(q, t, .3); g1.pose({ expr: 'worried', armR: 2.7, armLen: 135, armL: .3, look: 1, lookY: -1 }); g2.pose({ expr: 'worried', item: 'torch', armR: 1.0, armL: .3, look: -1, lookY: -1 }); };
    return b; } },
  // 4 LOW ANGLE CRANE UP: the giant sacred fire; a god at the edge looks up and gulps
  { t0: 4.7, t1: 6.2, name: 'low angle: the giant fire', motionAmt: .25, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'pyreLow', [[0, [.2, .5, 5.8], [0, 1.6, 0]], [1.5, [-.2, .9, 5.6], [0, 3.4, 0]]], { fov: 54, margin: 2.3 });
    const g1 = GOD(b.scene, 1, 3.0); at(g1.mesh, -.7, 0, 1.0); b.heroes.push(g1);
    const gp = burst(b, 'GULP', '#9fe0ff', -.45, 3.55, 1.0, .42, .1, 460);
    motes(b, 'embers', [-3, 3, 0, 8, -2, 3]);
    finish(b, FIRE); ground(b, FIRE, .1); shafts(b, c, 0xffa050, 2, 7, .2);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); showAt(gp, t, .9); g1.pose({ expr: t > .9 ? 'shock' : 'worried', armL: .3, armR: .3, look: 1, lookY: -1 }); };
    return b; } },
  // 5 SIDE TRUCK: the gods line up and look at each other; nobody moves
  { t0: 6.2, t1: 7.6, name: 'gods line up', motionAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pyre', [[0, [-.7, 2.1, 7.0], [-.3, 1.7, 0]], [1.4, [.5, 2.05, 6.6], [.15, 1.7, 0]]], { margin: 2.3 });
    const gs = [[-.95, 0], [-.1, 2]].map(([x, i]) => { const g = GOD(b.scene, i, 3.0); at(g.mesh, x, 0, .4); b.heroes.push(g); return g; });
    const tc = TECU(b.scene); at(tc.mesh, .9, 0, .3); b.heroes.push(tc);
    motes(b, 'embers', [-4, 4, 0, 6, -3, 4]);
    finish(b, FIRE); ground(b, FIRE, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gs.forEach((g, i) => g.pose({ expr: 'worried', armL: .3, armR: .3, look: Math.sin(t * 4 + i * 2) > 0 ? 1 : -1 })); tc.pose({ expr: 'smug', armL: .4, armR: .4, look: -1, lean: -ss(1.0, 1.4, t) * .06 }); };
    return b; } },
  // 6 LOW ANGLE: the proud, rich god steps forward, chest out; the others clap
  { t0: 7.6, t1: 9.4, name: 'proud rich god volunteers', motionAmt: .3, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'pyreSide', [[0, [.6, .8, 6.0], [.2, 2.2, 0]], [1.8, [-.2, .85, 5.3], [.2, 2.3, 0]]], { fov: 54, margin: 2.2 });
    const tc = TECU(b.scene); at(tc.mesh, .25, 0, .2); b.heroes.push(tc);
    const g1 = GOD(b.scene, 2, 3.0); at(g1.mesh, -1.3, 0, -.8); b.heroes.push(g1);
    const g2 = GOD(b.scene, 3, 3.0); at(g2.mesh, 1.6, 0, -.9); b.heroes.push(g2);
    const ri = burst(b, 'ME!', '#ffd23f', -.7, 4.3, .2, .5, -.12, 360);
    motes(b, 'sparkle', [-3, 3, 0, 7, -2, 4]);
    finish(b, FIRE); ground(b, FIRE, .06);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); showAt(ri, t, .6); tc.pose({ expr: 'smug', armR: t > .5 ? 2.8 : .5, armLen: 130, armL: 1.3, look: 0, lookY: -1, bob: .6 });
      [g1, g2].forEach((g, i) => g.pose({ expr: 'happy', armL: 1.2 + Math.sin(t * 14 + i) * .25, armR: 1.2 - Math.sin(t * 14 + i) * .25, armLen: 110, look: i ? -1 : 1 })); };
    return b; } },
  // 7 SIDE TRUCK: he runs at the flames
  { t0: 9.4, t1: 10.66, name: 'runs at the flames', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pyreSide', [[0, [1.6, 2.0, 6.4], [1.0, 1.7, 0]], [1.26, [-.6, 2.0, 6.2], [-.9, 1.7, 0]]], { margin: 2.4 });
    const tc = TECU(b.scene); b.heroes.push(tc);
    const sl = new Bill(b.scene, 500, 400, 1.6, speedArt, { center: true, order: 3, depthWrite: false }); b.bills.push(sl);
    motes(b, 'embers', [-4, 4, 0, 6, -3, 4]);
    finish(b, FIRE); ground(b, FIRE, .1);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const x = lerp(1.4, -1.0, clamp(t / 1.26)); at(tc.mesh, x, 0, .3); at(sl.mesh, x + 1.3, 1.6, .2); sl.redraw(t); tc.pose({ expr: 'determined', walk: 1, armL: 1.0 + Math.sin(t * 9) * .6, armR: 1.0 - Math.sin(t * 9) * .6, lean: -.1, look: -1 }); };
    return b; } },
  // 8 DUTCH: ...and stopped. A screeching halt at the edge, sweating
  { t0: 10.66, t1: 11.95, name: 'and stopped', motionAmt: .2, dutch: -.12, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'pyre', [[0, [.4, 2.2, 6.2], [.1, 2.0, 0]], [1.29, [.2, 2.15, 5.2], [.1, 2.05, 0]]], { fov: 48, margin: 2.1, blur: 3 });
    const tc = TECU(b.scene); at(tc.mesh, .1, 0, .3); b.heroes.push(tc);
    const sk = burst(b, 'SKRRT!', '#ffffff', -.6, 1.0, .6, .4, .1, 520);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, FIRE); ground(b, FIRE, .12);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(sk, t, .2, 1.0); tc.pose({ expr: 'shock', sweat: true, armL: 2.4, armR: 2.4, armLen: 130, lean: .12 * (1 - ss(.2, .6, t)), look: 0 }); };
    return b; } },
  // 9 HIGH ANGLE: four times he chickens out, back and forth; a tally pops up
  { t0: 11.95, t1: 13.3, name: 'four times', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pyreHigh', [[0, [.3, 5.6, 5.9], [0, 1.3, .1]], [1.35, [0, 5.0, 5.3], [0, 1.4, .1]]], { margin: 2.3 });
    const tc = TECU(b.scene); b.heroes.push(tc);
    const xs = [1, 2, 3, 4].map(n => burst(b, String(n), n === 4 ? '#ff7a3a' : '#ffd23f', 1.0, 3.3, .3, 1.0, -.12, 300));
    motes(b, 'embers', [-3, 3, 0, 6, -3, 3]);
    finish(b, FIRE); ground(b, FIRE, .08);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); xs.forEach((x, i) => showAt(x, t, .08 + i * .3, i < 3 ? .38 + i * .3 : 99)); const ph = Math.sin(t * 20.9 - 1.6); at(tc.mesh, lerp(-.35, .15, ph * .5 + .5), 0, lerp(-.6, .7, ph * .5 + .5)); tc.pose({ expr: ph > 0 ? 'shock' : 'determined', walk: 1, sweat: true, armL: 1.2, armR: 1.2, look: 0 }); };
    return b; } },
  // 10 PUSH IN: then a poor, pimply little god shrugs and steps up
  { t0: 13.3, t1: 14.55, name: 'poor pimply little god', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'corner', [[0, [.1, 1.9, 6.0], [0, 1.65, 0]], [1.25, [.05, 1.85, 4.9], [0, 1.65, 0]]], { fov: 48, margin: 2.1, blur: 2 });
    const nn = NANA(b.scene); at(nn.mesh, 0, 0, .3); b.heroes.push(nn);
    motes(b, 'embers', [-2, 2, 0, 5, -1, 3]);
    finish(b, FIRE); ground(b, FIRE, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); nn.pose({ expr: t > .7 ? 'determined' : 'happy', armL: t < .7 ? 1.3 : .3, armR: t < .7 ? 1.3 : .3, armLen: 110, look: 0, lookY: -.3 }); };
    return b; } },
  // 11 LOW ANGLE: he walks straight into the flames. FWOOSH
  { t0: 14.55, t1: 15.82, name: 'just jumped', motionAmt: .25, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 54 });
    const c = P(b, 'pyreLow', [[0, [.6, .7, 6.2], [0, 1.9, 0]], [1.27, [0, .7, 5.4], [0, 2.3, 0]]], { fov: 54, margin: 2.2 });
    const nn = NANA(b.scene); b.heroes.push(nn);
    const fl = flare(b, .25, 1.9, -.9, 3.0); const fw = burst(b, 'FWOOSH!', '#ff7a3a', -.1, 4.1, .3, .6, -.1, 600);
    motes(b, 'embers', [-3, 3, 0, 8, -2, 3]);
    finish(b, FIRE); ground(b, FIRE, .12); shafts(b, c, 0xffa050, 2, 7, .22);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); const run = clamp(t / .3), u = clamp((t - .3) / .62); at(nn.mesh, lerp(lerp(-1.5, -.9, run), .35, u), Math.sin(u * Math.PI * .8) * 2.1, lerp(1.0, -.8, u)); nn.mesh.visible = t < .92; nn.pose({ expr: u > 0 ? 'happy' : 'determined', walk: u > 0 ? 0 : 1, armL: u > 0 ? 2.8 : 1.2, armR: u > 0 ? 2.8 : 1.2, armLen: 125, look: 1, lean: u * .35 });
      fl.redraw(t - .88); fl.mesh.visible = t > .88; showAt(fw, t, .9); };
    return b; } },
  // 12 CRANE UP at dawn: he bursts out of the horizon as the blazing Sun; the gods shield their eyes
  { t0: 15.82, t1: 17.8, name: 'burst out as the sun', motionAmt: .2, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'dawn', [[0, [0, 1.6, 7.2], [0, 1.8, 0]], [1.98, [-.2, 2.6, 6.6], [0, 3.6, 0]]], { fov: 52, margin: 2.3 });
    const sn = sunBill(b, 3.4, { k: 0, face: 'nana', expr: 'happy' });
    const gs = [[-1.2, 0], [1.25, 3]].map(([x, i]) => { const g = GOD(b.scene, i, 3.0); at(g.mesh, x, 0, .4); b.heroes.push(g); return g; });
    motes(b, 'sparkle', [-4, 4, 0, 8, -3, 3]);
    finish(b, DAWN); ground(b, DAWN, 0); shafts(b, c, 0xfff0b0, 3, 8, .26);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); const u = ss(0, 1.3, t); at(sn.mesh, 0, lerp(2.2, 5.2, u), -3.5); sn.redraw(t);
      gs.forEach((g, i) => g.pose({ expr: t > .6 ? 'happy' : 'shock', shade: t > .4, armL: i ? .3 : 2.9, armR: i ? 2.9 : .3, armLen: 112, look: i ? -1 : 1, lookY: -1 })); };
    return b; } },
  // 13 DOLLY IN: ashamed, the proud god blushes; the others side-eye him
  { t0: 17.8, t1: 19.0, name: 'ashamed', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'pyreSide', [[0, [-.2, 2.25, 6.2], [0, 2.1, 0]], [1.2, [-.1, 2.2, 5.2], [0, 2.1, 0]]], { fov: 48, margin: 2.1, blur: 3 });
    const tc = TECU(b.scene); at(tc.mesh, 0, 0, .3); b.heroes.push(tc);
    const g1 = GOD(b.scene, 0, 3.0); at(g1.mesh, -1.35, 0, -.5); b.heroes.push(g1);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, DAWN); ground(b, DAWN, .04);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); tc.pose({ expr: 'sad', blush: true, armL: .2, armR: .2, look: 0, lookY: 1 }); g1.pose({ expr: 'smug', armL: .3, armR: 1.2, look: 1 }); };
    return b; } },
  // 14 PUSH-THROUGH: he charges and jumps in after him; FWOOSH again
  { t0: 19.0, t1: 20.25, name: 'jumped in after him', motionAmt: .25, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'pyre', [[0, [.2, 2.0, 7.4], [0, 1.9, 0]], [.9, [.1, 2.0, 6.8], [0, 1.9, 0]], [1.25, [0, 2.1, 5.6], [0, 2.1, 0]]], { margin: 2.3 });
    const tc = TECU(b.scene); b.heroes.push(tc);
    const fl = flare(b, 0, 2.1, -1.4, 3.0);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, FIRE); ground(b, FIRE, .12);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const run = clamp(t / .22), u = clamp((t - .22) / .5); at(tc.mesh, lerp(lerp(1.5, 1.0, run), 0, u), Math.sin(u * Math.PI * .8) * 1.7, lerp(.9, -1.3, u)); tc.mesh.visible = t < .72; tc.pose({ expr: 'squeeze', walk: u > 0 ? 0 : 1, armL: 2.8, armR: 2.8, armLen: 125, look: -1, lean: -u * .3 });
      fl.redraw(t - .62); fl.mesh.visible = t > .62; };
    return b; } },
  // 15 PULL-OUT REVEAL: two suns blazing side by side
  { t0: 20.25, t1: 22.1, name: 'two suns', motionAmt: .2, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'bright', [[0, [0, 3.6, 5.2], [0, 5.3, 0]], [1.85, [.2, 2.4, 7.6], [0, 3.6, 0]]], { fov: 52, margin: 2.4 });
    const s1 = sunBill(b, 2.4, { k: 0, face: 'nana', expr: 'happy' }); at(s1.mesh, -1.05, 5.4, -2.5);
    const s2 = sunBill(b, 2.4, { k: 0, face: 'tecu', expr: 'happy' }); at(s2.mesh, 1.1, 5.2, -2.4);
    const gs = [[-1.0, 1], [.9, 2]].map(([x, i]) => { const g = GOD(b.scene, i, 3.0); at(g.mesh, x, 0, .5); b.heroes.push(g); return g; });
    motes(b, 'sparkle', [-4, 4, 0, 8, -3, 3]);
    finish(b, GLARE); ground(b, GLARE, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); s1.redraw(t); s2.redraw(t); gs.forEach((g, i) => g.pose({ expr: 'shock', shade: true, armL: i ? .3 : 2.9, armR: i ? 2.9 : .3, armLen: 112, look: i ? -1 : 1, lookY: -1 })); };
    return b; } },
  // 16 DUTCH CLOSE: way too bright; the gods squint and sweat in a white glare
  { t0: 22.1, t1: 23.45, name: 'way too bright', motionAmt: .2, dutch: .12, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'bright', [[0, [.2, 2.1, 6.0], [0, 1.9, 0]], [1.35, [.1, 2.05, 5.0], [0, 1.95, 0]]], { fov: 48, margin: 2.1, blur: 4 });
    const g1 = GOD(b.scene, 3); at(g1.mesh, -.55, 0, .3); b.heroes.push(g1);
    const g2 = GOD(b.scene, 0, 3.0); at(g2.mesh, .85, 0, .0); b.heroes.push(g2);
    const gl = new Bill(b.scene, 400, 400, 6, glareArt, { center: true, order: 8, depthWrite: false }); at(gl.mesh, .3, 3.6, -.5); b.bills.push(gl);
    finish(b, GLARE); ground(b, GLARE, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); gl.mesh.material.opacity = .55 + .25 * Math.sin(t * 7); g1.pose({ expr: 'squeeze', sweat: true, shade: true, armL: 2.9, armR: .3, armLen: 112, look: 0 }); g2.pose({ expr: 'squeeze', sweat: true, armL: 2.8, armR: 2.8, armLen: 108, lean: Math.sin(t * 9) * .04, look: 0 }); };
    return b; } },
  // 17 DUTCH: so one god grabs a rabbit out of a basket, grinning
  { t0: 23.45, t1: 24.75, name: 'grabbed a rabbit', motionAmt: .2, dutch: -.1, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 48 });
    const c = P(b, 'corner', [[0, [.5, 2.0, 6.0], [.2, 1.75, 0]], [1.3, [.3, 1.95, 5.2], [.2, 1.8, 0]]], { fov: 48, margin: 2.1 });
    const g1 = GOD(b.scene, 0); at(g1.mesh, -.15, 0, .3); b.heroes.push(g1);
    const bk = new Bill(b.scene, 400, 300, .9, basketArt, { order: 3 }); at(bk.mesh, .8, 0, .6); b.bills.push(bk);
    motes(b, 'embers', [-3, 3, 0, 6, -2, 4]);
    finish(b, GLARE); ground(b, GLARE, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const up = t > .45; RB.scared = t > .85; g1.pose({ expr: up ? 'smug' : 'determined', item: up ? 'rabbit' : 'none', armR: up ? lerp(1.0, 2.1, ss(.45, .8, t)) : .9, armLen: 130, armL: .3, look: 1 }); };
    return b; } },
  // 18 SPEED RAMP + TILT UP: the wind-up, the throw, the rabbit spins up into the second sun's face. SMACK
  { t0: 24.75, t1: 26.85, name: 'smacked into the second sun', motionAmt: .2, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'bright', [[0, [.4, 1.2, 6.2], [.2, 2.4, 0]], [.55, [.4, 1.2, 6.1], [.2, 2.5, 0]], [2.1, [.6, 1.6, 6.4], [.6, 5.0, 0]]], { fov: 52, margin: 2.6 });
    const g1 = GOD(b.scene, 0); at(g1.mesh, -.3, 0, .3); b.heroes.push(g1);
    const s1 = sunBill(b, 2.2, { k: 0, face: 'nana', expr: 'squint' }); at(s1.mesh, -1.2, 6.6, -2.8);
    const s2 = sunBill(b, 3.0, { k: 0, face: 'tecu', expr: 'happy', mark: 0 }); at(s2.mesh, 1.0, 6.3, -2.4);
    const r = rabbitBill(b, 1.15); const sm = burst(b, 'SMACK!', '#ffd23f', .9, 5.0, -1.6, .55, -.12, 560);
    finish(b, GLARE); ground(b, GLARE, 0);
    b.update = (t) => { FILM.tiltBills = true; RB.scared = true; c(b.camera, t); s1.redraw(t); const T0 = .55, T1 = 1.85, u = clamp((t - T0) / (T1 - T0)); r.mesh.visible = t > T0 && t < T1; r.rot = t * 10; r.redraw(t); at(r.mesh, lerp(.2, 1.15, u), lerp(2.9, 6.1, u), lerp(.4, -2.2, u));
      const hit = ss(T1, T1 + .08, t); s2.o.mark = hit; s2.o.expr = t > T1 ? 'shock' : 'happy'; s2.redraw(t); showAt(sm, t, T1);
      g1.pose({ expr: t < T0 ? 'determined' : 'happy', item: t < T0 ? 'rabbit' : 'none', armR: t < T0 ? lerp(2.1, 3.0, t / T0) : lerp(3.0, 2.2, ss(T0, T0 + .2, t)), armLen: 135, armL: .5, lean: t < T0 ? -.08 : .05, look: 1, lookY: -1 }); };
    return b; } },
  // 19 CRANE DOWN: the second sun dims into a pale Moon, the rabbit print still on its face; night falls
  { t0: 26.85, t1: 28.2, name: 'dimmed into the moon', motionAmt: .2, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'night', [[0, [0, 3.0, 6.6], [.4, 4.6, 0]], [1.35, [-.2, 2.2, 6.8], [.2, 3.6, 0]]], { fov: 52, margin: 2.4 });
    const mn = sunBill(b, 2.6, { k: 0, face: 'tecu', expr: 'shock', mark: 1 }); at(mn.mesh, .9, 5.4, -2.6);
    const gs = [[-1.0, 2], [.8, 3]].map(([x, i]) => { const g = GOD(b.scene, i, 3.0); at(g.mesh, x, 0, .5); b.heroes.push(g); return g; });
    motes(b, 'sparkle', [-4, 4, 0, 8, -3, 3]);
    finish(b, NIGHT); ground(b, NIGHT, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); mn.o.k = ss(0, 1.0, t); mn.o.face = t < .7 ? 'tecu' : null; mn.redraw(t); gs.forEach((g, i) => g.pose({ expr: 'dreamy', armL: .3, armR: .3, look: i ? -1 : 1, lookY: -1 })); };
    return b; } },
  // 20 FINALE PUSH-IN: "Look up tonight. The rabbit's still there." The Moon with the rabbit on it (loops to the hook)
  { t0: 28.2, t1: E, name: 'finale: the rabbit in the moon', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'night', [[0, [-.4, 1.4, 7.6], [0, 3.2, 0]], [2.4, [.3, 2.8, 5.0], [.5, 5.0, -1.5]]], { margin: 2.8 });
    const mn = sunBill(b, 4.4, { k: 1, mark: 1, alive: true }); at(mn.mesh, .55, 5.4, -2.6);
    const g1 = GOD(b.scene, 1, 3.0); at(g1.mesh, -.7, 0, .5); b.heroes.push(g1);
        motes(b, 'sparkle', [-4, 4, 0, 8, -3, 3]);
    finish(b, NIGHT); ground(b, NIGHT, 0);
    b.update = (t) => { FILM.tiltBills = true; c(b.camera, t); mn.o.wink = t > 1.55 && t < 2.0; mn.redraw(t); g1.pose({ expr: 'happy', armR: 2.6, armLen: 135, armL: .3, look: 1, lookY: -1 }); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[1.24, .92], [3.20, .93], [6.16, .92], [7.74, .92], [10.97, .9], [11.65, .92], [14.12, .9], [16.91, .92], [21.32, .92], [22.62, .9], [26.64, .88], [29.20, .92]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 already shows the rabbit flying at the second sun (no fade at the end, so the Short loops)
buildFilm(shots, E);
const LOOKS = [[0.7, 0.15, '200,215,255', 0.18, 0], [0.5, 0.2, '255,160,80', 0.22, 1], [0.8, 0.3, '255,170,90', 0.22, 1], [0.5, 0.25, '255,150,70', 0.28, 1], [0.5, 0.3, '255,160,80', 0.24, 1], [0.2, 0.3, '255,160,80', 0.24, 1], [0.2, 0.3, '255,160,80', 0.26, 1], [0.5, 0.3, '255,160,80', 0.26, 1], [0.5, 0.2, '255,160,80', 0.22, 1], [0.8, 0.3, '255,170,90', 0.2, 1], [0.5, 0.25, '255,150,70', 0.3, 1], [0.5, 0.15, '255,220,160', 0.28, 0], [0.2, 0.3, '255,190,140', 0.22, 0], [0.5, 0.3, '255,160,80', 0.26, 1], [0.5, 0.05, '255,255,230', 0.3, 0], [0.5, 0.05, '255,255,230', 0.34, 0], [0.5, 0.1, '255,250,220', 0.22, 0], [0.6, 0.05, '255,255,230', 0.3, 0], [0.7, 0.15, '200,215,255', 0.2, 0], [0.7, 0.15, '200,215,255', 0.2, 0]];
// the world before the sun: darken shots 2-3 a little more
FILM.post = looksPost(shots, LOOKS, (g, t) => { if (t >= 2.35 && t < 3.62) { const q = t - 2.35, a = 1 - ss(1.08, 1.24, q); g.save(); g.globalAlpha = a; g.fillStyle = '#05060d'; g.fillRect(0, 0, W, H);
  [[250, 560, 1, 0, .15], [760, 470, 1.25, .5, .3], [330, 1010, 1.5, .28, .48], [800, 940, .9, .75, .62], [540, 730, 1.9, .42, .76]].forEach(([x, y, s, ph, t0], i) => { const pop = ss(t0 - .1, t0, q); if (pop <= 0) return; const bl = ((q + ph) % .78) < .09 ? .1 : 1, dx = Math.sin(q * 5 + i * 2) * 10; [-1, 1].forEach(e => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x + e * 46 * s, y, 36 * s * pop, 42 * s * bl * pop, 0, 0, 7); g.fill(); if (bl === 1) { g.fillStyle = INK; g.beginPath(); g.arc(x + e * 46 * s + dx * s, y + 4, 13 * s * pop, 0, 7); g.fill(); } }); });
  g.restore(); }
  if (t > 3.62 && t < 4.7) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(80,90,150,.35)'; g.fillRect(0, 0, W, H); g.restore(); } });
ready();
