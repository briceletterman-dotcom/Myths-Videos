import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM } from '../engine.js';
import { glow, tree, rock, skull, lathe, flameTex, bubble } from '../lib.js';

const words = await (await fetch('/data/babayaga.words.json')).json();
VO.env = await (await fetch('/data/babayaga.env.json')).json();
setWords(words, ['baba', "yaga's", 'yaga', 'hut', 'chicken', 'legs', 'back', 'magic', 'words', 'forest', 'front', 'spins', 'squats', 'creaks', 'witch', 'iron', 'teeth', 'cauldron', 'dawn', 'sweep', 'cook', 'poppy', 'seeds', 'impossible', 'mouse', 'bread', 'hundred', 'mice', 'sunrise', 'sorted', 'grins', 'key', 'walk']);

// ---- costume: Slavic village lad (embroidered rubashka, sash, papakha) ----
const LINEN = '#f4efe4', RED = '#c22d2a', NAVY = '#2b3b6a', FURC = '#6a4a32', BARK = '#c9a46a', GOLD = '#f2c14e';
function stitchBand(g, x0, y0, w, h) {
  g.fillStyle = RED; g.fillRect(x0, y0, w, h);
  g.fillStyle = LINEN; for (let x = x0 + 6; x < x0 + w - 6; x += 22) { g.beginPath(); g.moveTo(x + 8, y0 + 3); g.lineTo(x + 16, y0 + h / 2); g.lineTo(x + 8, y0 + h - 3); g.lineTo(x, y0 + h / 2); g.closePath(); g.fill(); }
  g.fillStyle = '#1a1a1a'; for (let x = x0 + 6; x < x0 + w - 6; x += 22) g.fillRect(x + 6, y0 + h / 2 - 2, 4, 4);
}
function bread(g, x, y, s = 1, bitten = false) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#c98a3a'; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.ellipse(0, 0, 62, 40, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = '#8a5a20'; g.lineWidth = 5; [-24, 0, 24].forEach(k => { g.beginPath(); g.moveTo(k - 10, -26); g.lineTo(k + 10, -8); g.stroke(); });
  if (bitten) { g.fillStyle = '#f3dca8'; g.beginPath(); g.arc(56, -10, 18, 0, 7); g.fill(); }
  g.restore();
}
const cos = {
  body: LINEN, sleeve: LINEN, sleeveFrac: .85, cuff: RED, pant: NAVY, pantFrac: .7, shoe: BARK, leg: SKIN, arm: SKIN,
  torso(g, cx, cy) {
    g.fillStyle = LINEN; g.fillRect(cx - 140, cy - 160, 280, 330);
    // side-slit collar with embroidery
    stitchBand(g, cx - 120, cy - 150, 240, 22);
    g.save(); g.translate(cx - 40, cy - 128); stitchBand(g, 0, 0, 22, 90); g.restore();
    // hem band
    stitchBand(g, cx - 140, cy + 110, 280, 24);
    // red sash with tassels
    g.fillStyle = RED; g.fillRect(cx - 140, cy + 20, 280, 34); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 34, 280, 5);
    g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(cx - 140, cy + 20, 280, 34);
  },
  overTorso(g, cx, cy, t) {
    // sash knot + tassels + shoulder satchel strap
    g.strokeStyle = '#7a4a22'; g.lineWidth = 16; g.beginPath(); g.moveTo(cx - 90, cy - 150); g.lineTo(cx + 80, cy + 60); g.stroke(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(cx - 90, cy + 40, 14, 0, 7); g.fill(); g.stroke();
    [0, 1].forEach(k => { const sw = Math.sin(t * 4 + k) * 6; g.beginPath(); g.moveTo(cx - 96 + k * 12, cy + 52); g.lineTo(cx - 104 + k * 14 + sw, cy + 110); g.lineTo(cx - 88 + k * 14 + sw, cy + 110); g.closePath(); g.fill(); g.stroke(); });
  },
  foot(g, x, y) { g.strokeStyle = '#8a6a3a'; g.lineWidth = 3; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x + k * 7, y - 9); g.lineTo(x + k * 7 + 4, y + 9); g.stroke(); } g.strokeStyle = '#e8dcc0'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 14, y - 12); g.lineTo(x - 10, y - 40); g.moveTo(x + 4, y - 12); g.lineTo(x + 8, y - 40); g.stroke(); },
  head(g, hx, hy, t) { // fur papakha with red cloth top + side feather
    g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(hx, hy - 186, 100, 30, 0, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = GOLD; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 70, hy - 186); g.lineTo(hx + 70, hy - 186); g.moveTo(hx, hy - 208); g.lineTo(hx, hy - 164); g.stroke();
    g.fillStyle = FURC; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 128, hy - 70);
    for (let i = 0; i <= 20; i++) { const x = hx - 128 + i * 12.8, y = hy - 180 - (i % 2 ? 10 : 0); g.lineTo(x, y); }
    g.lineTo(hx + 128, hy - 70); for (let i = 20; i >= 0; i--) g.lineTo(hx - 128 + i * 12.8, hy - 70 + (i % 2 ? 8 : 0)); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#4a3020'; g.lineWidth = 3; for (let i = 0; i < 22; i++) { const x = hx - 115 + (i * 37) % 230, y = hy - 160 + (i * 23) % 80; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y + 8, x + 2, y + 16); g.stroke(); }
    g.fillStyle = '#3a6ab0'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(hx + 110, hy - 120); g.quadraticCurveTo(hx + 170, hy - 200 + Math.sin(t * 3) * 6, hx + 150, hy - 250); g.quadraticCurveTo(hx + 130, hy - 190, hx + 100, hy - 130); g.closePath(); g.fill(); g.stroke();
  },
  prop(g, x, y, a, t, st) {
    const it = st.item;
    if (it === 'bread') bread(g, x, y - 10, .8, st.bitten);
    if (it === 'book') { g.save(); g.translate(x - 30, y - 30); g.rotate(-.15); g.fillStyle = '#7a2a22'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-70, -50, 140, 100); g.strokeRect(-70, -50, 140, 100); g.fillStyle = '#f3e4bf'; g.fillRect(-62, -44, 124, 88); g.strokeStyle = '#7a5a30'; g.lineWidth = 3; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(-54, -30 + k * 16); g.lineTo(-8, -30 + k * 16); g.moveTo(8, -30 + k * 16); g.lineTo(54, -30 + k * 16); g.stroke(); } g.strokeStyle = INK; g.beginPath(); g.moveTo(0, -44); g.lineTo(0, 44); g.stroke(); g.restore(); }
    if (it === 'broom') { g.save(); g.translate(x, y); g.rotate(-.5 + Math.sin(t * 9) * .35); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, -120); g.lineTo(0, 120); g.stroke(); g.strokeStyle = '#8a5a30'; g.lineWidth = 9; g.stroke(); g.fillStyle = '#d8b56c'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-10, 110); g.lineTo(10, 110); g.lineTo(40, 210); g.lineTo(-40, 210); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    if (it === 'ladle') { g.save(); g.translate(x, y); g.rotate(.4 + Math.sin(t * 6) * .3); g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(0, -60); g.lineTo(0, 100); g.stroke(); g.strokeStyle = '#a0a8b0'; g.lineWidth = 7; g.stroke(); g.fillStyle = '#a0a8b0'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(0, 110, 26, 0, Math.PI); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    if (it === 'key') { g.save(); g.translate(x, y - 20); g.rotate(-.3); g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.arc(0, -60, 28, 0, 7); g.moveTo(0, -32); g.lineTo(0, 70); g.moveTo(0, 50); g.lineTo(22, 50); g.moveTo(0, 70); g.lineTo(26, 70); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 9; g.stroke(); g.restore(); }
  },
};

// ---- Baba Yaga art ----
function yagaArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK;
  const stir = o.stir ? Math.sin(t * 4) : 0;
  // patched skirt
  g.fillStyle = '#5a3a5a'; g.lineWidth = 8; g.beginPath(); g.moveTo(-150, -10); g.quadraticCurveTo(-170, -200, -90, -330); g.lineTo(90, -330); g.quadraticCurveTo(170, -200, 150, -10); g.closePath(); g.fill(); g.stroke();
  [[-80, -120, '#8a4a3a'], [40, -200, '#4a6a5a'], [70, -60, '#b08a3a']].forEach(([x, y, c]) => { g.fillStyle = c; g.fillRect(x, y, 50, 46); g.lineWidth = 4; g.strokeRect(x, y, 50, 46); g.setLineDash([6, 6]); g.strokeRect(x + 5, y + 5, 40, 36); g.setLineDash([]); });
  g.fillStyle = '#1e1410'; [-60, 60].forEach(x => { g.beginPath(); g.ellipse(x, -8, 44, 16, 0, 0, 7); g.fill(); });
  // apron
  g.fillStyle = '#d8cfb8'; g.lineWidth = 6; g.beginPath(); g.moveTo(-70, -320); g.lineTo(70, -320); g.lineTo(90, -60); g.lineTo(-90, -60); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = RED; g.fillRect(-90, -90, 180, 16);
  // hunched body / shawl
  g.fillStyle = '#3a3a5a'; g.lineWidth = 8; g.beginPath(); g.moveTo(-120, -300); g.quadraticCurveTo(-140, -470, -20, -500); g.quadraticCurveTo(120, -500, 130, -300); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = GOLD; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(-100 + k * 42, -300, 9, 0, 7); g.fill(); }
  // arms
  const aR = o.point ? -1.9 : o.give ? -1.2 : -0.6 + stir * .3;
  [[-1, -0.4], [1, aR]].forEach(([s, a]) => { const sx = s * 90, sy = -440, ex = sx + Math.sin(-a * s) * 180 * s, ey = sy + Math.cos(a) * 180; g.strokeStyle = INK; g.lineWidth = 40; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = '#3a3a5a'; g.lineWidth = 28; g.stroke(); g.fillStyle = '#c9d4a8'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(ex, ey, 20, 0, 7); g.fill(); g.stroke();
    if (s > 0 && o.stir) { g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(ex, ey - 40); g.lineTo(ex - 40 + stir * 30, ey + 200); g.stroke(); g.strokeStyle = '#8a5a30'; g.lineWidth = 9; g.stroke(); }
    if (s > 0 && o.point) { g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + 40, ey - 30); g.stroke(); }
    if (s > 0 && o.give) { g.save(); g.translate(ex + 30, ey - 10); g.rotate(.5); g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.arc(0, -50, 24, 0, 7); g.moveTo(0, -26); g.lineTo(0, 60); g.moveTo(0, 40); g.lineTo(20, 40); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 9; g.stroke(); g.restore(); }
  });
  // head
  const hx = 10, hy = -600;
  g.fillStyle = '#d8dcc8'; g.strokeStyle = INK; g.lineWidth = 7;
  for (let k = 0; k < 9; k++) { const a = -2.6 + k * .6; g.beginPath(); g.moveTo(hx + Math.cos(a) * 90, hy + Math.sin(a) * 80); g.quadraticCurveTo(hx + Math.cos(a) * 170, hy + Math.sin(a) * 150 + Math.sin(t * 3 + k) * 10, hx + Math.cos(a + .2) * 150, hy + Math.sin(a + .2) * 160); g.lineWidth = 10; g.strokeStyle = '#c8ccb8'; g.stroke(); }
  g.fillStyle = '#c9d4a8'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(hx, hy, 100, 115, 0, 0, 7); g.fill(); g.stroke();
  // headscarf (platok) with flowers
  g.fillStyle = RED; g.beginPath(); g.moveTo(hx - 120, hy + 10); g.quadraticCurveTo(hx - 120, hy - 150, hx, hy - 150); g.quadraticCurveTo(hx + 120, hy - 150, hx + 120, hy + 10); g.quadraticCurveTo(hx, hy - 80, hx - 120, hy + 10); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = GOLD; [[-60, -100], [0, -125], [60, -100], [-90, -40], [90, -40]].forEach(([x, y]) => { for (let p = 0; p < 5; p++) { const a = p / 5 * 6.28; g.beginPath(); g.arc(hx + x + Math.cos(a) * 9, hy + y + Math.sin(a) * 9, 6, 0, 7); g.fill(); } });
  // warts + eyes
  g.fillStyle = '#9aa878'; g.beginPath(); g.arc(hx - 60, hy + 40, 9, 0, 7); g.fill();
  [-1, 1].forEach(s => { const ex = hx + s * 40, ey = hy - 10; const sq = o.grin ? .5 : 1; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(ex, ey, 22, 22 * sq, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#2a7a3a'; g.beginPath(); g.arc(ex + 3, ey + 2, 10 * Math.min(1, sq + .3), 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(ex + 3, ey + 2, 5, 0, 7); g.fill();
    g.lineWidth = 9; g.beginPath(); g.moveTo(ex - s * 26, ey - 38 + (o.grin ? 6 : 0)); g.lineTo(ex + s * 26, ey - 24 - (o.grin ? 8 : 0)); g.stroke(); });
  // hooked nose
  g.fillStyle = '#b8c494'; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 6, hy - 6); g.quadraticCurveTo(hx + 70, hy + 30, hx + 30, hy + 80); g.quadraticCurveTo(hx + 20, hy + 60, hx - 10, hy + 50); g.closePath(); g.fill(); g.stroke();
  // mouth with iron teeth
  const open = o.grin ? 1 : (o.talk ? .5 + .5 * Math.abs(Math.sin(t * 10)) : .4);
  g.fillStyle = '#3a0e10'; g.beginPath(); g.ellipse(hx, hy + 85, o.grin ? 70 : 46, 12 + 22 * open, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#8a96a4'; const n = o.grin ? 7 : 4; for (let k = 0; k < n; k++) { const x = hx - (o.grin ? 60 : 36) + k * (o.grin ? 20 : 24); g.beginPath(); g.rect(x - 7, hy + 72 - 10 * open, 14, 18); g.fill(); g.lineWidth = 3; g.stroke(); g.fillStyle = '#dfe6ee'; g.fillRect(x - 4, hy + 68 - 10 * open, 4, 8); g.fillStyle = '#8a96a4'; }
  g.restore();
}
function mouseArt(g, x, y, s, t, ph = 0, look = 1) {
  g.save(); g.translate(x, y); g.scale(s * look, s); g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round';
  const hop = Math.abs(Math.sin(t * 8 + ph)) * 10; g.translate(0, -hop);
  g.strokeStyle = '#d88a9a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-50, 0); g.quadraticCurveTo(-100, -20 + Math.sin(t * 6 + ph) * 15, -120, 10); g.stroke(); g.strokeStyle = INK;
  g.fillStyle = '#9a9aa8'; g.lineWidth = 6; g.beginPath(); g.ellipse(0, -30, 60, 38, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(52, -46, 30, 26, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#f2b8c6'; g.beginPath(); g.arc(40, -80, 18, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(64, -52, 6, 0, 7); g.fill(); g.fillStyle = '#ff7a9a'; g.beginPath(); g.arc(84, -44, 6, 0, 7); g.fill();
  g.restore();
}

// ---- sets ----
function birch(scene, x, z, s = 1) {
  const t = ctex(64, 256, (g, w, h) => { g.fillStyle = '#f2f0ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#1e1a18'; for (let i = 0; i < 14; i++) g.fillRect(R(0, w - 20), R(0, h), R(8, 26), R(3, 7)); });
  const g = new THREE.Group(); const tr = M(new THREE.CylinderGeometry(.16, .24, 6, 10), toon(0xffffff, { map: t }), .03); tr.position.y = 3; g.add(tr);
  for (let i = 0; i < 3; i++) { const c = M(new THREE.SphereGeometry(R(.9, 1.3), 12, 10), toon(shade('#c9a23a', R(.85, 1.1))), .04); c.position.set(R(-.6, .6), 6 + R(-.3, .8), R(-.6, .6)); g.add(c); }
  at(g, x, 0, z, R(0, 6), s); scene.add(g); return g;
}
function forest(scene, o = {}) {
  sky(scene, o.top || '#141a30', o.mid || '#3a3a5a', o.bot || '#7a6a7a', { stars: !o.day, fog: [o.fogc || 0x5a5a72, 14, 120] });
  lights(scene, { sky: o.day ? 0xffe0c0 : 0xa0a8d0, ground: 0x3a3a2a, sun: o.day ? 0xffc48a : 0xc8c8ff, sunI: o.day ? 2 : 1.3, hemi: 1.3, sunPos: [-6, 10, 8] });
  const gr = M(new THREE.PlaneGeometry(400, 400), toon(0xffffff, { map: TX.ground(o.day ? '#6a7a3a' : '#4a5a3a', [60, 60], '#3a5a2a') }), 0); gr.rotation.x = -Math.PI / 2; scene.add(gr);
  for (let i = 0; i < 40; i++) { const a = R(-.2, Math.PI + .2), r = R(11, 40); const x = Math.cos(a) * r, z = -Math.sin(a) * r - 3; i % 3 ? birch(scene, x, z, R(.9, 1.4)) : tree(scene, x, 0, z, R(1.4, 2.2), '#1f4a34', '#3a2a1a', 'pine'); }
  // bone fence with skulls
  for (let i = 0; i < 16; i++) { const a = -1.1 + i * .14, x = Math.sin(a) * 9, z = -Math.cos(a) * 9 - 3; const p = M(new THREE.CylinderGeometry(.09, .11, 1.6, 8), '#efe6cf', .02); p.position.set(x, .8, z); scene.add(p); if (i % 3 === 0) skull(scene, x, 1.9, z, .7); }
  // mushrooms + rocks
  for (let i = 0; i < 18; i++) { const x = R(-8, 8), z = R(-8, 4); if (Math.abs(x) < 2.5 && z > -4) continue; const st = M(new THREE.CylinderGeometry(.06, .08, .3, 8), '#f2ead8', .01); st.position.set(x, .15, z); scene.add(st); const cp = M(new THREE.SphereGeometry(.18, 10, 6, 0, 6.3, 0, 1.6), '#c0392b', .015); cp.position.set(x, .28, z); scene.add(cp); }
  for (let i = 0; i < 10; i++) rock(scene, R(-9, 9), .1, R(-9, 3), R(.3, .6), '#6e6a66');
  if (!o.day) { glow(scene, 100, 160, -500, 80, '#e8f0ff', .7); const md = new THREE.Mesh(new THREE.CircleGeometry(18, 32), basic(0xf4f4ff, { fog: false })); md.position.set(100, 160, -498); scene.add(md); }
  particles(scene, 60, { tex: dotTex('#c8ff8a'), size: .14, box: [-9, 9, .4, 4, -12, 0], vel: [0, .1, 0], jitter: .8, add: true });
  particles(scene, 40, { tex: dotTex('#c8c8d8'), size: 1.6, box: [-14, 14, .1, 1.2, -16, -4], vel: [.3, 0, 0], opacity: .18 });
}
function chickenLeg() {
  const hip = new THREE.Group(); const L1 = 2.2, L2 = 2.6;
  const th = M(new THREE.SphereGeometry(.7, 14, 10), toon('#e8d8b8'), .04); th.scale.set(1, 1.7, 1); th.position.y = -L1 / 2; hip.add(th);
  for (let i = 0; i < 6; i++) { const f = M(new THREE.ConeGeometry(.25, .7, 6), '#d8c49a', .02); f.position.set(R(-.4, .4), -L1 * .9 + R(-.1, .2), R(-.4, .4)); f.rotation.x = Math.PI; hip.add(f); }
  const knee = new THREE.Group(); knee.position.y = -L1; hip.add(knee);
  const sh = M(new THREE.CylinderGeometry(.22, .18, L2, 10), toon(0xffffff, { map: ctex(64, 256, (g, w, h) => { g.fillStyle = '#f0a83a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a86a1a'; g.lineWidth = 4; for (let y = 10; y < h; y += 18) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 6); g.stroke(); } }) }), .03); sh.position.y = -L2 / 2; knee.add(sh);
  const ankle = new THREE.Group(); ankle.position.y = -L2; knee.add(ankle);
  [-.5, 0, .5].forEach(a => { const toe = M(new THREE.CylinderGeometry(.12, .07, 1.2, 8), '#f0a83a', .025); toe.rotation.x = Math.PI / 2; toe.position.set(Math.sin(a) * .6, 0, Math.cos(a) * .6); toe.rotation.y = a; ankle.add(toe); const cl = M(new THREE.ConeGeometry(.08, .25, 6), '#2a2a2a', .01); cl.rotation.x = Math.PI / 2; cl.position.set(Math.sin(a) * 1.25, 0, Math.cos(a) * 1.25); cl.rotation.y = a; ankle.add(cl); });
  const bt = M(new THREE.CylinderGeometry(.1, .06, .6, 8), '#f0a83a', .02); bt.rotation.x = -Math.PI / 2; bt.position.z = -.35; ankle.add(bt);
  const set = (a1, a2) => { hip.rotation.x = -a1; knee.rotation.x = -a2; ankle.rotation.x = a1 + a2; return L1 * Math.cos(a1) + L2 * Math.cos(a1 + a2); };
  return { hip, set };
}
function hut(scene) {
  const root = new THREE.Group(); scene.add(root);
  const body = new THREE.Group(); root.add(body);
  const logT = TX.planks('#7a5232', [2, 2]);
  const box = M(new THREE.BoxGeometry(4.4, 3.2, 3.8), toon(0xffffff, { map: logT }), .05); box.position.y = 1.6; body.add(box);
  for (let i = 0; i < 4; i++) [-1, 1].forEach(sx => [-1, 1].forEach(sz => { const e = M(new THREE.CylinderGeometry(.18, .18, .5, 8), '#6a4428', .02); e.rotation.z = Math.PI / 2; e.position.set(sx * 2.35, .4 + i * .8, sz * 1.95); body.add(e); }));
  const plat = M(new THREE.BoxGeometry(4.8, .35, 4.2), '#5a3a22', .04); plat.position.y = -.1; body.add(plat);
  const rs = new THREE.Shape(); rs.moveTo(-2.8, 0); rs.lineTo(0, 2.4); rs.lineTo(2.8, 0); rs.lineTo(-2.8, 0);
  const rg = new THREE.ExtrudeGeometry(rs, { depth: 4.6, bevelEnabled: false }); rg.translate(0, 0, -2.3);
  const thatch = ctex(256, 256, (g, w, h) => { g.fillStyle = '#b8954a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a5a2a'; g.lineWidth = 3; for (let i = 0; i < 300; i++) { const x = R(0, w), y = R(0, h); g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-3, 3), y + R(12, 26)); g.stroke(); } }, [2, 2]);
  const roof = M(rg, toon(0xffffff, { map: thatch }), .05); roof.position.y = 3.2; body.add(roof);
  // moss patches
  for (let i = 0; i < 6; i++) { const m = M(new THREE.SphereGeometry(.4, 8, 6), '#4a7a3a', .02); m.scale.set(1, .4, 1); m.position.set(R(-2, 2), 3.6 + R(0, 1), R(-1.5, 1.5)); body.add(m); }
  const chim = M(new THREE.BoxGeometry(.7, 1.6, .7), toon(0xffffff, { map: TX.stone('#7a756e', [1, 1]) }), .04); chim.position.set(-1.2, 5, -.6); body.add(chim);
  // front: door + carved window shutters
  const door = new THREE.Group(); door.position.set(-.6, .2, 1.92); body.add(door);
  const dm = M(new THREE.BoxGeometry(1.2, 2.2, .12), toon(0xffffff, { map: TX.planks('#4a2a16', [1, 1]) }), .03); dm.position.set(.6, 1.1, 0); door.add(dm);
  const ring = M(new THREE.TorusGeometry(.12, .03, 6, 12), '#2a2a2a', .01); ring.position.set(1, 1.1, .1); door.add(ring);
  const inside = M(new THREE.PlaneGeometry(1.2, 2.2), basic(0xffa040), 0); inside.position.set(0, 1.3, 1.9); body.add(inside);
  const wnd = M(new THREE.PlaneGeometry(.9, .9), basic(0xffb050), 0); wnd.position.set(1.3, 2, 1.92); body.add(wnd);
  [-1, 1].forEach(k => { const s = M(new THREE.BoxGeometry(.5, 1.1, .08), '#2a5a7a', .02); s.position.set(1.3 + k * .72, 2, 1.95); body.add(s); });
  const carve = M(new THREE.BoxGeometry(1.8, .25, .1), '#c9a46a', .02); carve.position.set(1.3, 2.6, 1.96); body.add(carve);
  const lantern = M(new THREE.BoxGeometry(.3, .4, .3), basic(0xffd070), .02); lantern.position.set(-1.5, 2.6, 2.1); body.add(lantern);
  const lg = glow(body, -1.5, 2.6, 2.3, 2, '#ffb050', .5);
  // back: plain logs + a cross-beam
  const beam = M(new THREE.BoxGeometry(4.2, .3, .2), '#4a2e1a', .03); beam.position.set(0, 1.6, -1.95); body.add(beam);
  const smoke = particles(body, 20, { tex: dotTex('#b8b8c0'), size: .8, box: [-1.6, -.8, 6, 10, -1, -.2], vel: [.2, .6, 0], opacity: .5 });
  const legs = [chickenLeg(), chickenLeg()]; legs.forEach((l, i) => { l.hip.position.set(i ? 1.1 : -1.1, 0, 0); root.add(l.hip); });
  const st = { squat: 0, walk: 0, ph: 0 };
  root.userData.pose = (squat, walk, ph) => {
    let hh = 0; legs.forEach((l, i) => { const w = walk * Math.sin(ph + i * Math.PI); const a1 = lerp(.5, 1.2, squat) + w * .45, a2 = lerp(-1, -2.3, squat) - Math.max(0, w) * .5; hh += l.set(a1, a2) / 2; });
    body.position.y = hh; legs.forEach(l => l.hip.position.y = hh - .2);
  };
  root.userData.pose(0, 0, 0);
  return { root, body, door, inside };
}
function interior(scene) {
  scene.background = new THREE.Color('#1a120c');
  lights(scene, { sky: 0xffd0a0, ground: 0x4a2a1a, sun: 0xffb070, sunI: 1.6, hemi: 1.2, sunPos: [3, 8, 6] });
  const fl = M(new THREE.PlaneGeometry(30, 30), toon(0xffffff, { map: TX.planks('#6a4a2a', [5, 5]) }), 0); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const lt = TX.planks('#7a5232', [4, 2]);
  const back = M(new THREE.PlaneGeometry(20, 8), toon(0xffffff, { map: lt }), 0); back.position.set(0, 4, -5); scene.add(back);
  [-1, 1].forEach(s => { const w = M(new THREE.PlaneGeometry(14, 8), toon(0xffffff, { map: lt }), 0); w.position.set(s * 6, 4, 0); w.rotation.y = -s * Math.PI / 2; scene.add(w); });
  // white clay stove (pech)
  const pech = M(new THREE.BoxGeometry(3, 3, 2.4), toon(0xffffff, { map: TX.bricks('#efe6d6', [2, 2], '#c8bca8') }), .05); pech.position.set(-3.6, 1.5, -3.6); scene.add(pech);
  const mouth = M(new THREE.PlaneGeometry(1.2, .9), basic(0xff8a2a), 0); mouth.position.set(-3.6, 1.2, -2.38); scene.add(mouth); glow(scene, -3.6, 1.2, -2.2, 3, '#ff8a2a', .5);
  // shelves with jars, hanging herbs, garlic
  for (let r = 0; r < 2; r++) { const sh = M(new THREE.BoxGeometry(4, .12, .6), '#5a3a22', .02); sh.position.set(2.6, 3 + r * 1.2, -4.7); scene.add(sh);
    for (let k = 0; k < 6; k++) { const c = ['#4a8a5a', '#8a3a5a', '#c9a23a', '#3a6a9a'][(k + r) % 4]; const j = lathe([[0, 0], [.16, 0], [.18, .3], [.1, .42], [.12, .5], [0, .5]], toon(c, { emissive: new THREE.Color(c), emissiveIntensity: .25 }), .015, 10); j.position.set(1 + k * .6, 3.06 + r * 1.2, -4.6); scene.add(j); } }
  for (let k = 0; k < 9; k++) { const hb = M(new THREE.ConeGeometry(.16, .7, 6), k % 3 ? '#5a7a3a' : '#e8e0c8', .015); hb.position.set(-4 + k * 1, 6.4, -3 + (k % 2)); hb.rotation.x = Math.PI; scene.add(hb); }
  const beam = M(new THREE.BoxGeometry(20, .4, .4), '#3a2414', .03); beam.position.set(0, 6.9, -2.5); scene.add(beam);
  // cauldron with green bubbles on a fire
  const cauld = lathe([[0, 0], [.9, .1], [1.2, .6], [1.15, 1.1], [1, 1.25], [1.05, 1.3], [0, 1.3]], '#2a2a30', .04, 24); cauld.position.set(0, .3, -1.2); scene.add(cauld);
  const soup = new THREE.Mesh(new THREE.CircleGeometry(1, 24), basic(0x6adf5a)); soup.rotation.x = -Math.PI / 2; soup.position.set(0, 1.55, -1.2); scene.add(soup);
  glow(scene, 0, 2, -1.2, 3.5, '#8aff6a', .35);
  particles(scene, 30, { tex: dotTex('#a8ff8a'), size: .22, box: [-.7, .7, 1.6, 3.2, -1.9, -.5], vel: [0, .6, 0], add: true });
  for (let i = 0; i < 3; i++) { const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), transparent: true, depthWrite: false })); f.position.set(-.4 + i * .4, .35, -.4); f.scale.set(.4, .7, 1); scene.add(f); }
  // mortar and pestle (Baba Yaga's ride)
  const mort = lathe([[0, 0], [.6, 0], [.75, 1.2], [.8, 1.3], [0, 1.3]], '#6a6058', .03, 16); mort.position.set(3.8, 0, -2.6); scene.add(mort);
  const pest = M(new THREE.CylinderGeometry(.1, .14, 2.2, 8), '#8a6a4a', .02); pest.position.set(3.8, 2, -2.6); pest.rotation.z = .3; scene.add(pest);
  // candles + table + rug
  const tb = M(new THREE.BoxGeometry(2, .15, 1.2), '#5a3a22', .03); tb.position.set(3, 1.2, .6); scene.add(tb);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const l = M(new THREE.BoxGeometry(.12, 1.2, .12), '#4a2a16', .02); l.position.set(3 + a * .85, .6, .6 + b * .45); scene.add(l); });
  [2.5, 3.4].forEach(x => { const c = M(new THREE.CylinderGeometry(.08, .08, .4, 8), '#f4ecd8', .015); c.position.set(x, 1.48, .5); scene.add(c); glow(scene, x, 1.85, .5, 1.2, '#ffd070', .7); });
  const rug = M(new THREE.CircleGeometry(2.6, 32), toon(0xffffff, { map: TX.stripes('#8a2a2a', '#c9a23a', 12) }), 0); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .02, 1.4); scene.add(rug);
  const cat = skull(scene, -1.8, 4.4, -4.6, .8);
}
function seedPile(scene, x, z, s, color = '#2a2a34', n = 300) {
  const geo = new THREE.ConeGeometry(1.4 * s, 1.6 * s, 24); const m = M(geo, toon(0xffffff, { map: TX.ground(color, [3, 3]) }), .04); m.position.set(x, .8 * s, z); scene.add(m);
  return m;
}
function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [] }; }
const E = 57.2;
const shots = [
  { t0: 0, t1: 3.0, name: 'hook knock', build() {
    const b = base(); forest(b.scene); const H = hut(b.scene); H.root.position.set(0, 0, -4); H.root.rotation.y = .25;
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.6, 0, 1.6); b.heroes.push(h);
    const c = kf([[0, [2.6, 2.6, 8], [1, 2.6, 0]], [3, [1.6, 4.4, 14.5], [0, 5.8, -3]]]);
    b.update = (t) => { c(b.camera, t); H.root.userData.pose(0, 0, 0); H.body.rotation.z = Math.sin(t * 2) * .02; h.pose({ expr: 'smug', talking: true, item: 'bread', armR: .5, armL: lerp(.3, 1.6, Math.abs(Math.sin(t * 5))) * (t < 1.6 ? 1 : .2), look: -1 }); };
    return b; } },
  { t0: 3.0, t1: 7.3, name: 'chicken legs', build() {
    const b = base(); forest(b.scene); const H = hut(b.scene); H.root.position.set(0, 0, -2);
    const c = kf([[0, [1.4, .6, 4.6], [0, .4, -1]], [1.6, [2.2, 1.2, 6], [0, 2, -2]], [4.3, [3, 3.4, 12], [0, 5, -2]]]);
    b.update = (t) => { c(b.camera, t); H.root.userData.pose(0, .2, t * 3); H.root.rotation.y = Math.sin(t) * .2; };
    return b; } },
  { t0: 7.3, t1: 9.8, name: 'back turned', build() {
    const b = base(); forest(b.scene); const H = hut(b.scene); H.root.position.set(0, 0, -4); H.root.rotation.y = Math.PI;
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.2, 0, 2); b.heroes.push(h);
    const c = kf([[0, [-1.5, 3.6, 13], [.2, 5, -3]], [2.5, [.8, 3.2, 10.5], [.4, 4.4, -3]]]);
    b.update = (t) => { c(b.camera, t); H.root.userData.pose(0, 0, 0); h.pose({ expr: 'worried', talking: true, item: 'bread', armR: .4, armL: .3, look: -1 }); };
    return b; } },
  { t0: 9.8, t1: 12.8, name: 'magic words book', build() {
    const b = base(); forest(b.scene);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 2); b.heroes.push(h);
    const gl = glow(b.scene, -.4, 2.2, 2.4, 2.4, '#fff2b0', .4);
    particles(b.scene, 30, { tex: dotTex('#fff3a0'), size: .15, box: [-1.4, .8, 1.6, 3.4, 1.8, 2.8], vel: [0, .4, 0], add: true });
    const c = kf([[0, [1.8, 2.4, 7.4], [0, 2.2, 2]], [3, [-.4, 2.6, 5.8], [-.2, 2.4, 2]]]);
    b.update = (t) => { c(b.camera, t); gl.material.opacity = .3 + .15 * Math.sin(t * 5); h.pose({ expr: 'determined', talking: true, item: 'book', armR: 1.4, armL: .5, lookY: .5 }); };
    return b; } },
  { t0: 12.8, t1: 17.2, name: 'hut hut chant', build() {
    const b = base({ fov: 54 }); forest(b.scene); const H = hut(b.scene); H.root.position.set(-.5, 0, -6); H.root.rotation.y = Math.PI;
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .8, 0, 1.2); b.heroes.push(h);
    const swirl = new Bill(b.scene, 512, 512, 4, (g, w, h2, t) => { g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.strokeStyle = ['#c8a8ff', '#fff3a0', '#8ad8ff'][k]; g.lineWidth = 10; g.globalAlpha = .7; g.beginPath(); for (let a = 0; a < 9; a += .1) { const r = a * 24, x = 256 + Math.cos(a + t * 3 + k * 2) * r, y = 256 + Math.sin(a + t * 3 + k * 2) * r * .5; a ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.globalAlpha = 1; }, { center: true, order: 1 });
    swirl.mesh.position.set(-.3, 3, -2); b.bills.push(swirl);
    const c = kf([[0, [1.6, 2.2, 6.8], [.6, 2.6, 0]], [2.2, [3, 3, 9], [0, 3.4, -3]], [4.4, [.6, 2.6, 11], [-.4, 3.8, -4]]]);
    b.update = (t) => { c(b.camera, t); swirl.redraw(t); swirl.mesh.scale.setScalar(.6 + ss(0, 2, t) * .8); H.root.userData.pose(0, 0, 0); H.body.rotation.z = Math.sin(t * 8) * .02 * ss(2, 4, t); h.pose({ expr: 'determined', talking: true, armR: 2.6 + Math.sin(t * 4) * .2, armL: 2.6 - Math.sin(t * 4) * .2, lookY: -.5, look: -1 }); };
    return b; } },
  { t0: 17.2, t1: 20.9, name: 'spins squats', build() {
    const b = base({ fov: 54 }); forest(b.scene); const H = hut(b.scene); H.root.position.set(0, 0, -3);
    const dust = particles(b.scene, 50, { tex: dotTex('#b8a888'), size: .7, box: [-4, 4, 0, 1.2, -5, -1], vel: [0, .3, 0], jitter: .6, opacity: .5 });
    const c = kf([[0, [4, 4, 12], [0, 4, -3]], [3.7, [1.6, 2.6, 10.5], [0, 2.6, -3]]]);
    b.update = (t) => { c(b.camera, t); const sp = ease3(clamp(t / 1.9)); H.root.rotation.y = Math.PI * (1 - sp) + Math.PI * 2 * (1 - sp); const sq = ss(2.2, 3.1, t); H.root.userData.pose(sq, (1 - sq) * .3 * (1 - sp), t * 10); dust.visible = t > 2.2; if (t > 2.9 && t < 3.3) b.camera.position.y += Math.sin(t * 60) * .06; };
    return b; } },
  { t0: 20.9, t1: 23.7, name: 'door creaks', build() {
    const b = base(); forest(b.scene); const H = hut(b.scene); H.root.position.set(0, 0, -2); H.root.userData.pose(1, 0, 0);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.8, 0, 2.4); b.heroes.push(h);
    const ray = glow(b.scene, -.6, 3.4, .2, 4, '#ffb050', .2);
    const c = kf([[0, [-1.6, 3.2, 7.4], [-.2, 3, -1]], [2.8, [-.4, 3, 6], [0, 3, -1]]]);
    b.update = (t) => { c(b.camera, t); const op = ss(.3, 2.2, t); H.door.rotation.y = -op * 1.7; ray.material.opacity = .15 + op * .5; ray.scale.setScalar(3 + op * 3); h.pose({ expr: 'worried', talking: true, item: 'bread', armR: .4, armL: .3, look: -1 }); };
    return b; } },
  { t0: 23.7, t1: 28.3, name: 'witch cauldron', build() {
    const b = base(); interior(b.scene);
    const y = new Bill(b.scene, 600, 800, 4.2, (g, w, h, t) => yagaArt(g, w, h, t, { stir: true })); y.mesh.position.set(.9, 0, -2.4); b.bills.push(y);
    const c = kf([[0, [-2.4, 2.4, 6.6], [0, 2, -1.5]], [2.4, [-.6, 3, 5.4], [.4, 2.6, -2]], [4.6, [.4, 3.8, 4], [.6, 3.2, -2]]]);
    b.update = (t) => { c(b.camera, t); y.redraw(t); };
    return b; } },
  { t0: 28.3, t1: 32.8, name: 'chores by dawn', build() {
    const b = base(); interior(b.scene);
    const y = new Bill(b.scene, 600, 800, 4.2, (g, w, h, t) => yagaArt(g, w, h, t, { point: true, talk: t > .1 && t < 3.6 })); y.mesh.position.set(-1.4, 0, -1.6); b.bills.push(y);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.3, 0, 1.4); b.heroes.push(h);
    const hg = new Bill(b.scene, 256, 384, 1.4, (g, w, h2, t) => { g.strokeStyle = INK; g.lineWidth = 8; g.fillStyle = '#c9a23a'; g.fillRect(40, 20, 176, 24); g.strokeRect(40, 20, 176, 24); g.fillRect(40, 340, 176, 24); g.strokeRect(40, 340, 176, 24); g.fillStyle = 'rgba(200,230,255,.6)'; g.beginPath(); g.moveTo(60, 44); g.lineTo(196, 44); g.lineTo(140, 192); g.lineTo(196, 340); g.lineTo(60, 340); g.lineTo(116, 192); g.closePath(); g.fill(); g.stroke(); const u = clamp(t / 4.5); g.fillStyle = '#e8c86a'; g.beginPath(); g.moveTo(60 + 40 * u, 60 + 110 * u); g.lineTo(196 - 40 * u, 60 + 110 * u); g.lineTo(130, 190); g.closePath(); g.fill(); g.beginPath(); g.moveTo(80, 340); g.lineTo(176, 340); g.lineTo(128, 340 - 90 * u); g.closePath(); g.fill(); g.fillRect(126, 190, 4, 150); }, { center: true });
    hg.mesh.position.set(.4, 3.6, -.6); b.bills.push(hg);
    const c = kf([[0, [3.2, 3, 8], [0, 2.6, -1]], [4.5, [.6, 3, 7], [0, 2.8, -1]]]);
    b.update = (t) => { c(b.camera, t); y.redraw(t); hg.redraw(t); h.pose({ expr: t > 1.8 ? 'worried' : 'shock', talking: true, item: 'bread', armR: .4, armL: .3, look: -1 }); };
    return b; } },
  { t0: 32.8, t1: 35.3, name: 'sweep cook', build() {
    const b = base(); forest(b.scene, { top: '#1a1a3a', mid: '#3a3a6a', bot: '#6a5a7a' }); const H = hut(b.scene); H.root.position.set(-3, 0, -6); H.root.userData.pose(1, 0, 0); H.root.rotation.y = .3;
    const leaves = particles(b.scene, 40, { tex: dotTex('#c98a3a', false), size: .2, box: [-2, 3, 0, 1, 0, 2.5], vel: [1.2, .4, 0], jitter: .4 });
    const pot = lathe([[0, 0], [.5, .05], [.6, .5], [.55, .7], [0, .7]], '#3a3a40', .03, 18); pot.position.set(2.6, 0, .4); b.scene.add(pot); glow(b.scene, 2.6, .9, .6, 1.6, '#ffb050', .5);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .4, 0, 1.4); b.heroes.push(h);
    const c = kf([[0, [-1, 2.6, 7.4], [.2, 2.2, 0]], [2.5, [2.4, 2.6, 7], [1.2, 2, 0]]]);
    b.update = (t) => { c(b.camera, t); const cook = t > 1.4; h.mesh.position.x = cook ? 1.4 : .4 + Math.sin(t * 6) * .2; leaves.visible = !cook; h.pose({ expr: 'determined', talking: true, item: cook ? 'ladle' : 'broom', armR: cook ? 1.2 : .9, armL: .4, walk: cook ? 0 : 1, look: cook ? 1 : 0 }); };
    return b; } },
  { t0: 35.3, t1: 38.8, name: 'mountain of seeds', build() {
    const b = base({ fov: 54 }); interior(b.scene);
    const pile = seedPile(b.scene, -.6, .6, 2.6, '#2a2a3a');
    const fall = particles(b.scene, 80, { tex: dotTex('#1a1a24', false), size: .12, box: [-2, 1, 3, 6, -.4, 1.6], vel: [0, -2, 0], jitter: .1 });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 2.4, 0, 2.6); b.heroes.push(h);
    const c = kf([[0, [3.6, 2, 9.4], [0, 3, 0]], [2.2, [2.8, 3.6, 10.5], [0, 3.6, 0]], [3.5, [2.8, 3, 7.4], [2.2, 2.6, 2.6]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: t > 2.1 ? 'squeeze' : 'shock', talking: true, armL: t > 2.1 ? 2.8 : .8, armR: t > 2.1 ? 2.8 : .8, lookY: -1, look: -1 }); };
    return b; } },
  { t0: 38.8, t1: 42.8, name: 'tiny mouse', build() {
    const b = base(); interior(b.scene); seedPile(b.scene, -2.6, -.6, 2.2, '#2a2a3a');
    const ms = new Bill(b.scene, 300, 220, .6, (g, w, h2, t) => { mouseArt(g, 110, 200, 1, t, 0, 1); if (t > 1.5 && t < 3.6) { g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.ellipse(230, 50, 60, 36, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.font = '700 30px Fredoka'; g.textAlign = 'center'; g.fillText('squeak!', 230, 60); } });
    ms.mesh.position.set(.3, 0, 1.6); b.bills.push(ms);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.6, 0, .6); b.heroes.push(h);
    const c = kf([[0, [.5, .5, 3.2], [.35, .35, 1.6]], [2, [.8, .8, 4], [.6, .6, 1.4]], [4, [1.6, 2.4, 7.6], [1, 1.8, .8]]]);
    b.update = (t) => { c(b.camera, t); ms.redraw(t); h.pose({ expr: t > 2 ? 'happy' : 'smug', talking: true, item: 'bread', armR: .9, armL: .3, lookY: 1, look: -1 }); };
    return b; } },
  { t0: 42.8, t1: 43.9, name: 'share it', build() {
    const b = base(); interior(b.scene);
    const ms = new Bill(b.scene, 300, 220, .6, (g, w, h2, t) => { mouseArt(g, 110, 200, 1, t, 0, 1); bread(g, 220, 180, .35); }); ms.mesh.position.set(.4, 0, 1.6); b.bills.push(ms);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.5, 0, .9); b.heroes.push(h);
    const c = kf([[0, [2.6, 1.9, 6.8], [.9, 1.7, 1.2]], [1.1, [2.2, 1.8, 6.2], [.8, 1.6, 1.2]]]);
    b.update = (t) => { c(b.camera, t); ms.redraw(t); h.pose({ expr: 'happy', talking: true, item: 'bread', bitten: true, armR: .3, armL: .3, look: -1, lookY: 1 }); };
    return b; } },
  { t0: 43.9, t1: 46.6, name: 'hundred mice', build() {
    const b = base(); interior(b.scene); seedPile(b.scene, 0, -1.4, 2, '#2a2a3a');
    const N = 26, mice = []; for (let i = 0; i < N; i++) { const side = i % 2 ? 1 : -1; const m = new Bill(b.scene, 300, 220, .9, (g, w, h2, t) => mouseArt(g, 150, 210, 1, t, i, -side)); m.userData = { side, z: R(.2, 3.2), d: R(0, 1.2), sp: R(1.6, 2.6), stop: R(.4, 2.4) }; mice.push(m); b.bills.push(m); }
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 3.6); b.heroes.push(h);
    const c = kf([[0, [0, 2.2, 10], [0, 1.4, 0]], [2.7, [0, 3.4, 9], [0, 1.2, 0]]]);
    b.update = (t) => { c(b.camera, t); mice.forEach(m => { const u = m.userData, k = Math.max(0, t - u.d); m.mesh.position.set(u.side * Math.max(u.stop, 5.8 - k * u.sp), 0, u.z); m.mesh.visible = t > u.d; m.redraw(t); }); h.pose({ expr: 'shock', talking: true, armL: 1, armR: 1, look: -1 }); };
    return b; } },
  { t0: 46.6, t1: 49.7, name: 'sunrise sorted', build() {
    const b = base(); forest(b.scene, { day: true, top: '#6a8ad0', mid: '#f4a87a', bot: '#ffd8a0', fogc: 0xf0c8a0 }); const H = hut(b.scene); H.root.position.set(-3, 0, -6); H.root.userData.pose(1, 0, 0); H.root.rotation.y = .4;
    glow(b.scene, 20, 14, -100, 50, '#fff0b0', .8);
    ['#2a2a3a', '#f2ead8', '#2a2a3a', '#f2ead8'].forEach((cc, i) => seedPile(b.scene, -1.5 + i * 1.3, .6 + (i % 2) * .4, .45, cc));
    const ms = []; for (let i = 0; i < 8; i++) { const m = new Bill(b.scene, 300, 220, .7, (g, w, h2, t) => mouseArt(g, 150, 210, 1, t, i, i % 2 ? 1 : -1)); m.mesh.position.set(-2.2 + i * .6, 0, 1.8 + (i % 2) * .3); ms.push(m); b.bills.push(m); }
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.8, 0, 1.4); b.heroes.push(h);
    const c = kf([[0, [-2.4, 4.4, 8.4], [0, 1, 0]], [3.1, [1.4, 2.6, 7.6], [.8, 1.6, 0]]]);
    b.update = (t) => { c(b.camera, t); ms.forEach(m => m.redraw(t)); h.pose({ expr: 'happy', talking: true, armL: 2.4, armR: 2.4, look: -1 }); };
    return b; } },
  { t0: 49.7, t1: 52.9, name: 'iron grin', build() {
    const b = base(); forest(b.scene, { day: true, top: '#6a8ad0', mid: '#f4a87a', bot: '#ffd8a0', fogc: 0xf0c8a0 }); const H = hut(b.scene); H.root.position.set(1, 0, -7); H.root.userData.pose(1, 0, 0);
    const y = new Bill(b.scene, 600, 800, 4.2, (g, w, h, t) => yagaArt(g, w, h, t, { grin: t > .9 })); y.mesh.position.set(-.4, 0, -.6); b.bills.push(y);
    const tw = new Bill(b.scene, 256, 256, 1, (g, w, h2, t) => { const k = Math.max(0, Math.sin(t * 6)); g.fillStyle = '#fff'; g.globalAlpha = k; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, r = i % 2 ? 20 : 100; g.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } g.fill(); g.globalAlpha = 1; }, { center: true, order: 3 });
    tw.mesh.position.set(-.3, 3.4, -.3); b.bills.push(tw);
    const c = kf([[0, [.6, 3, 6.4], [-.3, 3, -.6]], [3.2, [0, 3.2, 4.2], [-.3, 3.2, -.6]]]);
    b.update = (t) => { c(b.camera, t); y.redraw(t); tw.redraw(t); tw.mesh.visible = t > 1.2; };
    return b; } },
  { t0: 52.9, t1: E, name: 'walking house', build() {
    const b = base({ fov: 54 }); forest(b.scene, { day: true, top: '#6a8ad0', mid: '#f4c08a', bot: '#ffe0b0', fogc: 0xf0d0b0 }); const H = hut(b.scene);
    const y = new Bill(b.scene, 600, 800, 3.8, (g, w, h, t) => yagaArt(g, w, h, t, { give: t < 1.8, grin: true })); y.mesh.position.set(-3.2, 0, 1.4); b.bills.push(y);
    const h = new Hero(H.body, cos, 2.6); at(h.mesh, 1.2, .05, 2.4); b.heroes.push(h);
    const sp = particles(b.scene, 30, { tex: dotTex('#fff3a0'), size: .2, box: [-4, 4, 2, 9, -4, 2], vel: [0, .3, 0], add: true });
    const c = kf([[0, [-.6, 3.2, 8.6], [-1.6, 3, 0]], [2, [1, 5, 14], [1, 5, -2]], [4.3, [3, 5.6, 15], [3.4, 5, -3]]]);
    b.update = (t) => { c(b.camera, t); y.redraw(t); const wk = ss(1.2, 2, t); H.root.position.set(.4 + t * 1.1 * wk, 0, -1 - t * .4 * wk); H.root.rotation.y = .5; H.root.userData.pose(1 - ss(.4, 1.4, t), wk, t * 5); h.pose({ expr: 'happy', talking: true, item: 'key', armR: 2.5, armL: 2.2, shadow: false }); };
    return b; } },
];
function ease3(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
buildFilm(shots, E);
ready();
