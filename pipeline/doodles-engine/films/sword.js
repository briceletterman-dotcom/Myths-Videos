import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM } from '../engine.js';
import { glow, column, torch, tree, bubble, banner, rock, lathe, flowers } from '../lib.js';

const words = await (await fetch('/data/sword.words.json')).json();
VO.env = await (await fetch('/data/sword.env.json')).json();
setWords(words, ['sword', 'stone', 'king', 'britain', 'joke', 'out', 'crack', 'something', 'rumbles', 'red', 'eyes', 'dragon', 'thousand', 'cork', 'rises', 'blazes', 'light', 'yawns', 'puppy', 'royal', 'pet']);

// ---- costume: village squire ----
const STEEL = '#b9c2cc', TAB = '#2a58b0', GOLD = '#f2c14e', LEATHER = '#7a4a22', CAPE = '#b8342c';
function swordArt(g, x, y, ang, blaze, t) {
  g.save(); g.translate(x, y); g.rotate(ang);
  if (blaze > 0) { const gr = g.createRadialGradient(0, -150, 10, 0, -150, 190); gr.addColorStop(0, `rgba(255,255,220,${.9 * blaze})`); gr.addColorStop(.5, `rgba(160,220,255,${.5 * blaze})`); gr.addColorStop(1, 'rgba(160,220,255,0)'); g.fillStyle = gr; g.fillRect(-200, -360, 400, 420); }
  g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = 'round';
  g.fillStyle = blaze > .3 ? '#f4fbff' : '#dfe7ef'; g.beginPath(); g.moveTo(-13, -20); g.lineTo(-13, -250); g.lineTo(0, -285); g.lineTo(13, -250); g.lineTo(13, -20); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = '#9fb0c0'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -30); g.lineTo(0, -255); g.stroke();
  g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = GOLD; g.beginPath(); g.roundRect(-55, -26, 110, 20, 8); g.fill(); g.stroke();
  g.fillStyle = LEATHER; g.fillRect(-9, -6, 18, 50); g.strokeRect(-9, -6, 18, 50);
  g.fillStyle = GOLD; g.beginPath(); g.arc(0, 52, 13, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(0, -16, 6, 0, 7); g.fill();
  g.restore();
}
const cos = {
  body: STEEL, sleeve: STEEL, sleeveFrac: .5, cuff: LEATHER, shoe: LEATHER, pant: '#5a4632', pantFrac: .55, leg: SKIN, arm: SKIN,
  torso(g, cx, cy) {
    // chainmail rings
    g.strokeStyle = '#7d8894'; g.lineWidth = 2.5; for (let y = cy - 140; y < cy + 140; y += 12) for (let x = cx - 130; x < cx + 130; x += 14) { g.beginPath(); g.arc(x + ((y / 12) % 2) * 7, y, 6, Math.PI, 0); g.stroke(); }
    // tabard
    g.fillStyle = TAB; g.beginPath(); g.moveTo(cx - 70, cy - 140); g.lineTo(cx + 70, cy - 140); g.lineTo(cx + 78, cy + 140); g.lineTo(cx - 78, cy + 140); g.closePath(); g.fill();
    g.fillStyle = GOLD; g.fillRect(cx - 78, cy + 118, 156, 10); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    // gold dragon-crest roundel
    g.beginPath(); g.arc(cx, cy - 50, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#c0392b'; g.beginPath(); g.moveTo(cx - 16, cy - 40); g.quadraticCurveTo(cx - 20, cy - 74, cx + 4, cy - 72); g.quadraticCurveTo(cx + 22, cy - 66, cx + 14, cy - 48); g.lineTo(cx + 24, cy - 36); g.lineTo(cx, cy - 44); g.closePath(); g.fill();
    // belt + pouch
    g.fillStyle = LEATHER; g.fillRect(cx - 130, cy + 30, 260, 26); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(cx - 130, cy + 30, 260, 26);
    g.fillStyle = GOLD; g.fillRect(cx - 14, cy + 28, 28, 30); g.strokeRect(cx - 14, cy + 28, 28, 30);
  },
  overTorso(g, cx, cy) { g.fillStyle = '#8a5a2e'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(cx + 56, cy + 50, 44, 50, 8); g.fill(); g.stroke(); g.beginPath(); g.moveTo(cx + 56, cy + 66); g.lineTo(cx + 100, cy + 66); g.stroke(); },
  back(g, cx, t) {
    g.fillStyle = CAPE; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 90, 590); g.lineTo(cx + 90, 590);
    g.quadraticCurveTo(cx + 160 + Math.sin(t * 4) * 10, 760, cx + 140 + Math.sin(t * 5) * 14, 900); g.lineTo(cx - 140 + Math.sin(t * 5 + 1) * 10, 905); g.quadraticCurveTo(cx - 160, 760, cx - 90, 590); g.fill(); g.stroke();
  },
  head(g, hx, hy, t, st) {
    if (st.crown) { // gold crown with gems
      const dy = st.crownDy || 0; g.save(); g.translate(0, dy);
      g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 100, hy - 70); g.lineTo(hx - 110, hy - 170); g.lineTo(hx - 60, hy - 125); g.lineTo(hx - 30, hy - 195); g.lineTo(hx, hy - 130); g.lineTo(hx + 30, hy - 195); g.lineTo(hx + 60, hy - 125); g.lineTo(hx + 110, hy - 170); g.lineTo(hx + 100, hy - 70); g.closePath(); g.fill(); g.stroke();
      g.fillRect(hx - 104, hy - 96, 208, 30); g.strokeRect(hx - 104, hy - 96, 208, 30);
      [['#c0392b', -60], ['#2a58b0', 0], ['#2fae5a', 60]].forEach(([c, x]) => { g.fillStyle = c; g.beginPath(); g.arc(hx + x, hy - 81, 10, 0, 7); g.fill(); g.stroke(); });
      [-110, -30, 30, 110].forEach(x => { g.fillStyle = '#fff'; g.beginPath(); g.arc(hx + x, hy - (Math.abs(x) > 50 ? 172 : 197), 9, 0, 7); g.fill(); g.stroke(); });
      g.restore(); return;
    }
    // steel kettle hat with brim + red plume
    g.fillStyle = CAPE; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx + 20, hy - 170); g.quadraticCurveTo(hx + 90, hy - 260 + Math.sin(t * 5) * 6, hx + 150, hy - 230); g.quadraticCurveTo(hx + 100, hy - 200, hx + 40, hy - 150); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = STEEL; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 112, hy - 70); g.quadraticCurveTo(hx - 110, hy - 200, hx, hy - 205); g.quadraticCurveTo(hx + 110, hy - 200, hx + 112, hy - 70); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#d8dee6'; g.beginPath(); g.ellipse(hx - 40, hy - 160, 24, 12, -.5, 0, 7); g.fill();
    g.fillStyle = STEEL; g.beginPath(); g.ellipse(hx, hy - 68, 170, 24, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = INK; for (let x = -90; x <= 90; x += 45) { g.beginPath(); g.arc(hx + x, hy - 100, 5, 0, 7); g.fill(); }
  },
  prop(g, x, y, a, t, st) { if (st.sword) swordArt(g, x, y, st.swordAng ?? -a * .6, st.blaze || 0, t); },
};

// ---- dragon ----
function dragonArt(g, w, h, t, mode) {
  g.save(); g.translate(w / 2, h - 10); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 10;
  const GR = '#3f9a4a', BELLY = '#f2d27a', DK = '#2e7a38';
  if (mode === 'sleep') {
    g.fillStyle = GR; g.beginPath(); g.ellipse(0, -130, 300, 130, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = DK; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(i * 55 - 22, -250 + Math.abs(i) * 8); g.lineTo(i * 55, -300 + Math.abs(i) * 10); g.lineTo(i * 55 + 22, -250 + Math.abs(i) * 8); g.closePath(); g.fill(); g.stroke(); }
    g.fillStyle = GR; g.beginPath(); g.ellipse(-210, -90, 130, 80, -.1, 0, 7); g.fill(); g.stroke();
    g.fillStyle = DK; [[-260, -160], [-190, -165]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 14, y + 20); g.lineTo(x - 30, y - 40); g.lineTo(x + 16, y + 14); g.closePath(); g.fill(); g.stroke(); });
    g.lineWidth = 9; [[-250, -100], [-170, -100]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 20, .2, Math.PI - .2); g.stroke(); });
    g.fillStyle = INK; g.beginPath(); g.arc(-320, -70, 7, 0, 7); g.arc(-300, -74, 7, 0, 7); g.fill();
    g.beginPath(); g.moveTo(-240, -50); g.quadraticCurveTo(-210, -36, -180, -50); g.stroke();
    g.fillStyle = GR; g.beginPath(); g.moveTo(280, -120); g.quadraticCurveTo(380, -80, 300, -20); g.quadraticCurveTo(200, 10, 40, -20); g.lineTo(60, -40); g.quadraticCurveTo(260, -30, 310, -70); g.closePath(); g.fill(); g.stroke();
    g.font = '700 70px Fredoka'; g.fillStyle = '#fff'; g.lineWidth = 10; const zz = (t * .8) % 1; ['Z', 'z', 'Z'].forEach((z, i) => { const yy = -250 - i * 70 - zz * 40, xx = -120 + i * 60; g.globalAlpha = 1 - zz * .5; g.strokeText(z, xx, yy); g.fillText(z, xx, yy); }); g.globalAlpha = 1;
    g.restore(); return;
  }
  const wing = Math.sin(t * 3) * .12;
  // wings
  [-1, 1].forEach(s => { g.save(); g.translate(s * 90, -560); g.rotate(s * (.2 + wing)); g.fillStyle = '#6fb86a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(s * 360, -230); g.lineTo(s * 330, -120); g.lineTo(s * 400, -40); g.lineTo(s * 300, 20); g.lineTo(s * 330, 110); g.lineTo(s * 160, 90); g.closePath(); g.fill(); g.stroke(); g.lineWidth = 6; [[-230, 330], [-40, 390], [100, 320]].forEach(([yy, xx]) => { g.beginPath(); g.moveTo(0, 0); g.lineTo(s * xx, yy * .9); g.stroke(); }); g.restore(); });
  // body
  g.fillStyle = GR; g.beginPath(); g.ellipse(0, -300, 190, 300, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = BELLY; g.beginPath(); g.ellipse(0, -270, 110, 240, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = '#c9a24a'; g.lineWidth = 6; for (let y = -460; y < -60; y += 50) { g.beginPath(); g.moveTo(-90, y); g.quadraticCurveTo(0, y + 20, 90, y); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 10;
  // arms
  [-1, 1].forEach(s => { g.fillStyle = GR; g.beginPath(); g.ellipse(s * 170, -300, 50, 110, s * .5, 0, 7); g.fill(); g.stroke(); });
  // head
  const yawn = mode === 'yawn' ? 1 : 0, roar = mode === 'rise' ? .35 : 0, eyesOnly = mode === 'eyes';
  g.save(); g.translate(0, -640);
  g.fillStyle = DK; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(s * 70, -80); g.quadraticCurveTo(s * 130, -190, s * 170, -200); g.quadraticCurveTo(s * 120, -140, s * 110, -60); g.closePath(); g.fill(); g.stroke(); });
  g.fillStyle = GR; g.beginPath(); g.ellipse(0, 0, 150, 120, 0, 0, 7); g.fill(); g.stroke();
  const jaw = Math.max(yawn * (.6 + .1 * Math.sin(t * 2)), roar);
  g.fillStyle = '#7a1d2a'; g.beginPath(); g.ellipse(0, 90, 110, 30 + jaw * 150, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#ff7a8a'; g.beginPath(); g.ellipse(0, 100 + jaw * 100, 60, 20 + jaw * 40, 0, 0, 7); g.fill();
  g.fillStyle = '#fff'; [-70, -35, 35, 70].forEach(x => { g.beginPath(); g.moveTo(x - 12, 62); g.lineTo(x, 92); g.lineTo(x + 12, 62); g.closePath(); g.fill(); g.stroke(); });
  g.fillStyle = GR; g.beginPath(); g.ellipse(0, 40, 140, 50, 0, 0, Math.PI); g.fill();
  g.fillStyle = INK; [-40, 40].forEach(x => { g.beginPath(); g.ellipse(x, 30, 10, 7, 0, 0, 7); g.fill(); });
  // eyes
  [-1, 1].forEach(s => {
    const ex = s * 65, ey = -30;
    if (yawn) { g.lineWidth = 10; g.beginPath(); g.moveTo(ex - 30, ey); g.quadraticCurveTo(ex, ey + 18, ex + 30, ey); g.stroke(); return; }
    g.fillStyle = '#ff3b2f'; g.beginPath(); g.ellipse(ex, ey, 38, 30, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#ffe14a'; g.beginPath(); g.ellipse(ex, ey, 22, 18, 0, 0, 7); g.fill();
    g.fillStyle = INK; g.beginPath(); g.ellipse(ex, ey, 6, 18, 0, 0, 7); g.fill();
    g.lineWidth = 12; g.beginPath(); g.moveTo(ex - s * 40, ey - 50); g.lineTo(ex + s * 36, ey - 36); g.stroke();
  });
  g.restore();
  if (yawn) { g.font = '700 70px Fredoka'; g.lineWidth = 10; g.strokeStyle = INK; g.fillStyle = '#fff'; g.strokeText('YAWN', 120, -820); g.fillText('YAWN', 120, -820); }
  g.restore();
}
function eyesArt(g, w, h, t, open) {
  g.save(); g.translate(w / 2, h / 2);
  [-1, 1].forEach(s => { const ex = s * 120; g.fillStyle = 'rgba(255,40,20,.35)'; g.beginPath(); g.ellipse(ex, 0, 110, 80, 0, 0, 7); g.fill();
    g.fillStyle = '#ff3b2f'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(ex, 0, 70, 50 * open + 2, 0, 0, 7); g.fill(); g.stroke();
    if (open > .3) { g.fillStyle = '#ffe14a'; g.beginPath(); g.ellipse(ex, 0, 40, 30 * open, 0, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.ellipse(ex, 0, 10, 28 * open, 0, 0, 7); g.fill(); } });
  g.restore();
}

// ---- sets ----
function clearing(scene, o = {}) {
  sky(scene, o.top || '#5a8fdc', o.mid || '#f7b6a0', o.bot || '#ffe3b8', { fog: [o.fogc || 0xf2dcc8, 30, 260] });
  const L = lights(scene, { sky: 0xfff4e0, ground: 0x6a8a4a, sun: 0xffe0b0, sunPos: [-8, 10, -12], sunI: 2.1, hemi: 1.4 });
  const gr = M(new THREE.PlaneGeometry(500, 500), toon(0xffffff, { map: TX.ground('#7fb04a', [70, 70], '#5f9a38') }), 0); gr.rotation.x = -Math.PI / 2; scene.add(gr);
  const path = M(new THREE.CircleGeometry(7, 32), toon(0xffffff, { map: TX.ground('#b9a27a', [4, 4]) }), 0); path.rotation.x = -Math.PI / 2; path.position.set(0, .02, 0); scene.add(path);
  for (let i = 0; i < 26; i++) { const a = R(0, Math.PI), r = R(13, 40); tree(scene, Math.cos(a) * r, 0, -Math.sin(a) * r - 4, R(1.2, 2.2), i % 3 ? '#3f8f3a' : '#2f7a46', '#6b4423', i % 2 ? 'pine' : 'round'); }
  // ruined chapel walls + arch behind stone
  const bt = TX.bricks('#a9a39a', [2, 2], '#5e5a54');
  [[-6, -12, 5, 6], [6.5, -11, 4, 4.5], [-10, -6, 3, 3]].forEach(([x, z, wdt, hh]) => { const wll = M(new THREE.BoxGeometry(wdt, hh, 1), toon(0xffffff, { map: bt }), .05); wll.position.set(x, hh / 2, z); wll.rotation.y = R(-.2, .2); scene.add(wll); });
  const arch = M(new THREE.TorusGeometry(2.2, .5, 8, 20, Math.PI), toon(0xffffff, { map: bt }), .05); arch.position.set(0, 6, -13); scene.add(arch);
  [-2.2, 2.2].forEach(x => { const p = M(new THREE.BoxGeometry(1, 6, 1), toon(0xffffff, { map: bt }), .05); p.position.set(x, 3, -13); scene.add(p); });
  banner(scene, -4.5, 0, -4, .3, '#2a58b0', '#f2c14e'); banner(scene, 4.8, 0, -3.5, -.3, '#b8342c', '#f2c14e', 'cross');
  flowers(scene, 70, [-9, 9, 0, -6, 8]);
  for (let i = 0; i < 12; i++) rock(scene, R(-10, 10), .1, R(-8, 6), R(.25, .6), '#8d8a84');
  particles(scene, 40, { tex: dotTex('#fff8e0'), size: .18, box: [-8, 8, .5, 6, -8, 6], vel: [.1, .15, 0], add: true, opacity: .8 });
  for (let i = 0; i < 6; i++) cloud(scene, R(-200, 200), R(50, 110), R(-400, -200), R(4, 7), 0xfff2ea);
  return L;
}
function theStone(scene, o = {}) {
  const g = new THREE.Group(); scene.add(g);
  const st = rock(g, 0, .7, 0, 1.6, '#8f8a86'); st.rotation.set(0, .4, 0); st.scale.set(1.8, 1.1, 1.5);
  const anvil = M(new THREE.BoxGeometry(1.6, .6, .9), toon('#4a4f58'), .04); anvil.position.set(0, 2.1, 0); g.add(anvil);
  const top = M(new THREE.BoxGeometry(2.2, .3, 1), toon('#5a606a'), .04); top.position.set(.15, 2.5, 0); g.add(top);
  const sword = new THREE.Group(); g.add(sword);
  const blade = M(new THREE.BoxGeometry(.18, 2.6, .05), toon('#e6eef6', { emissive: new THREE.Color('#556677'), emissiveIntensity: .3 }), .02); blade.position.y = .3; sword.add(blade);
  const guard = M(new THREE.BoxGeometry(.9, .14, .16), GOLD, .02); guard.position.y = 1.65; sword.add(guard);
  const grip = M(new THREE.CylinderGeometry(.06, .06, .6, 8), LEATHER, .02); grip.position.y = 2.0; sword.add(grip);
  const pom = M(new THREE.SphereGeometry(.12, 10, 8), GOLD, .02); pom.position.y = 2.35; sword.add(pom);
  sword.position.set(0, 1.8, 0);
  const plaque = new Bill(g, 512, 160, .55, (c) => { c.fillStyle = '#e8d3a0'; c.strokeStyle = INK; c.lineWidth = 10; c.fillRect(6, 6, 500, 148); c.strokeRect(6, 6, 500, 148); c.fillStyle = '#5a3a10'; c.font = '700 40px Fredoka'; c.textAlign = 'center'; c.fillText('WHOSO PULLETH OUT', 256, 66); c.fillText('THIS SWORD...', 256, 118); }, { face: false });
  plaque.mesh.position.set(0, 1.1, 1.55); plaque.mesh.scale.setScalar(1.15);
  return { g, sword, st };
}
function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [] }; }
const E = 45.6;
const shots = [
  { t0: 0, t1: 2.8, name: 'hook stone', build() {
    const b = base(); clearing(b.scene); const S = theStone(b.scene);
    const rays = glow(b.scene, 0, 5, -1, 9, '#fff6c8', .55);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.9, 0, 1.8); b.heroes.push(h);
    const c = kf([[0, [.4, 4.4, 8], [.9, 2.8, 0]], [2.8, [1.4, 3.6, 9.2], [1, 2.6, 0]]]);
    b.update = (t) => { c(b.camera, t); rays.material.opacity = .45 + .1 * Math.sin(t * 3); h.pose({ expr: 'smug', talking: true, armL: .3, armR: .6, look: -.9 }); };
    return b; } },
  { t0: 2.8, t1: 6.5, name: 'legend plaque', build() {
    const b = base(); clearing(b.scene); const S = theStone(b.scene);
    const c = kf([[0, [0, 1.6, 4.2], [0, 1.4, 0]], [2, [-1.6, 2.6, 5.6], [0, 1.8, 0]], [3.7, [-3, 5.2, 9], [0, 3, -2]]]);
    b.update = (t) => { c(b.camera, t); };
    return b; } },
  { t0: 6.5, t1: 9.05, name: 'grab handle', build() {
    const b = base(); clearing(b.scene); const S = theStone(b.scene);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, -1.3, 0, 1.3); b.heroes.push(h);
    const c = kf([[0, [-3.2, 3.2, 7], [-.5, 2.4, 0]], [2.6, [-2, 3, 5.8], [-.5, 2.5, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: t > 1.3 ? 'happy' : 'smug', talking: true, armR: 1.75, armL: .4, look: .8 }); };
    return b; } },
  { t0: 9.05, t1: 11.05, name: 'slides out', build() {
    const b = base(); clearing(b.scene); const S = theStone(b.scene); S.sword.visible = false;
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .3, 0, 2.7); b.heroes.push(h);
    const sp = particles(b.scene, 60, { tex: dotTex('#fff3a0'), size: .3, box: [-1.5, 2.5, 3, 7, 1.5, 3.5], vel: [0, .8, 0], add: true });
    const gl = glow(b.scene, 1.1, 5.8, 2.8, 3, '#fff6c8', .35);
    const c = kf([[0, [0, 3.6, 10], [.2, 3.2, 2]], [2, [.6, 3.2, 9.2], [.2, 3.5, 2]]]);
    b.update = (t) => { c(b.camera, t); const u = ss(0, .6, t); gl.scale.setScalar(2 + u * 2.5); h.pose({ expr: u > .5 ? 'shock' : 'smug', talking: true, sword: true, armR: lerp(1.2, 2.9, u), armL: .3, swordAng: lerp(-.3, -.1, u), blaze: u * .6 }); };
    return b; } },
  { t0: 11.05, t1: 14.2, name: 'crowned', build() {
    const b = base(); clearing(b.scene); theStone(b.scene).sword.visible = false;
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 3); b.heroes.push(h);
    const conf = ['#ffd23f', '#ff6b8a', '#6bc5ff', '#7be07b'].map(col => particles(b.scene, 30, { tex: dotTex(col, false), size: .22, box: [-3, 3, 0, 8, 1, 5], vel: [0, -1.4, 0], jitter: .4 }));
    const c = kf([[0, [0, 4.4, 9], [0, 3.6, 3]], [3.2, [-.8, 3.6, 7.4], [0, 3.4, 3]]]);
    b.update = (t) => { c(b.camera, t); const drop = 1 - ss(.2, .8, t); h.pose({ expr: t > .8 ? 'happy' : 'shock', talking: true, crown: true, crownDy: -drop * 300, sword: true, armR: 2.5, armL: 2.3, swordAng: -.2 }); };
    return b; } },
  { t0: 14.2, t1: 16.85, name: 'stone cracks', build() {
    const b = base(); clearing(b.scene, { top: '#5a6aa0', mid: '#d79a90', bot: '#f0c8a8' }); const S = theStone(b.scene); S.sword.visible = false;
    const cr = new Bill(b.scene, 512, 256, 3, (g, w, h, t) => { const k = clamp(t / 2.4); g.lineCap = 'round'; g.lineJoin = 'round'; const segs = [[256, 10, 230, 70, 270, 130, 220, 200, 240, 250], [230, 70, 160, 110, 120, 180], [270, 130, 340, 150, 400, 220], [256, 10, 320, 50, 380, 60]]; segs.forEach((sg, i) => { if (k * 4 < i) return; g.strokeStyle = '#ff5a2a'; g.lineWidth = 16; g.shadowColor = '#ff3b1f'; g.shadowBlur = 20; g.beginPath(); for (let j = 0; j < sg.length; j += 2) j ? g.lineTo(sg[j], sg[j + 1]) : g.moveTo(sg[j], sg[j + 1]); g.stroke(); g.shadowBlur = 0; g.strokeStyle = '#ffe08a'; g.lineWidth = 5; g.stroke(); }); }, { face: false, order: 3 });
    cr.mesh.position.set(0, .05, 1.65); b.bills.push(cr);
    const gl = glow(b.scene, 0, 1.4, 1.8, 3, '#ff5a2a', .5);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 2.6, 0, 2.2); b.heroes.push(h);
    const c = kf([[0, [1, 3.4, 7.6], [.8, 2, 0]], [2.7, [.2, 2.8, 6.4], [.6, 1.8, 0]]]);
    b.update = (t) => { c(b.camera, t); b.camera.position.x += Math.sin(t * 45) * .03; cr.redraw(t); gl.material.opacity = .35 + .2 * Math.sin(t * 8); h.pose({ expr: 'worried', talking: true, crown: true, sword: true, armR: .7, armL: .4, swordAng: .3, look: -1 }); };
    return b; } },
  { t0: 16.85, t1: 21.2, name: 'holding something in', build() {
    const b = base({ fov: 48 }); clearing(b.scene, { top: '#3a4a80', mid: '#b97a80', bot: '#e0a890', fogc: 0xc89a90 }); const S = theStone(b.scene); S.sword.visible = false;
    const gl = glow(b.scene, 0, .6, 1.4, 6, '#ff3b1f', .6);
    particles(b.scene, 50, { tex: dotTex('#ff9a4a'), size: .2, box: [-2, 2, 0, 4, -1, 2.5], vel: [0, .6, 0], add: true });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, -2.2, 0, 2.4); b.heroes.push(h);
    const c = kf([[0, [-3.4, 2.4, 7], [-1, 1.6, 0]], [4.3, [-2.4, 2.0, 6], [-.8, 1.6, 0]]]);
    b.update = (t) => { c(b.camera, t); b.camera.position.y += Math.sin(t * 40) * .02; gl.material.opacity = .45 + .25 * Math.max(0, Math.sin(t * 5)); h.pose({ expr: t > 2.2 ? 'shock' : 'worried', talking: true, crown: true, sword: true, armR: .6, armL: .5, swordAng: .4, look: 1, lookY: .6 }); };
    return b; } },
  { t0: 21.2, t1: 25.7, name: 'red eyes', build() {
    const b = base(); clearing(b.scene, { top: '#2a2f5a', mid: '#7a4a6a', bot: '#b0706a', fogc: 0x8a5a6a });
    const pit = M(new THREE.CylinderGeometry(4, 4.4, .3, 24), basic(0x0b0610), .05); pit.position.set(0, .05, -1); b.scene.add(pit);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; rock(b.scene, Math.cos(a) * 4.4, .3, -1 + Math.sin(a) * 4.4, R(.7, 1.3), '#7d7874'); }
    const eyes = new Bill(b.scene, 512, 256, 2.2, (g, w, h, t) => eyesArt(g, w, h, t, ss(1.6, 2.6, t)), { face: false, order: 3 }); eyes.mesh.rotation.x = -Math.PI / 2; eyes.mesh.position.set(0, .25, -1);
    const gl = glow(b.scene, 0, .6, -1, 4, '#ff3b1f', .3);
    particles(b.scene, 50, { tex: dotTex('#b0a090'), size: .25, box: [-5, 5, 0, 3, -5, 3], vel: [0, .5, 0], jitter: .6 });
    const c = kf([[0, [0, 9, 6], [0, 0, -1]], [4.5, [.6, 6.4, 2.6], [0, 0, -1]]]);
    b.update = (t) => { c(b.camera, t); b.camera.position.x += Math.sin(t * 50) * .05 * (t < 1.6 ? 1 : .3); eyes.redraw(t); gl.material.opacity = .2 + ss(1.6, 2.6, t) * .5; };
    return b; } },
  { t0: 25.7, t1: 29.3, name: 'dragon reveal', build() {
    const b = base(); clearing(b.scene, { top: '#2a2f5a', mid: '#8a5a6a', bot: '#c08070', fogc: 0x9a6a70 });
    const d = new Bill(b.scene, 1000, 1000, 13, (g, w, h, t) => dragonArt(g, w, h, t, 'rise')); d.mesh.position.set(0, -2, -10); b.bills.push(d);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.4, 0, 2); b.heroes.push(h);
    const c = kf([[0, [3, 2.2, 9], [0, 6, -8]], [3.6, [2.6, 1.6, 10.5], [0, 8, -8]]]);
    b.update = (t) => { c(b.camera, t); d.redraw(t); d.mesh.position.y = -6 + ss(0, 2.6, t) * 6; h.pose({ expr: 'shock', talking: true, crown: true, sword: true, armR: .8, armL: .8, swordAng: .2, lookY: -1, dx: Math.sin(t * 40) * 3 }); };
    return b; } },
  { t0: 29.3, t1: 31.6, name: 'cork', build() {
    const b = base(); clearing(b.scene, { top: '#2a2f5a', mid: '#8a5a6a', bot: '#c08070', fogc: 0x9a6a70 });
    for (let i = 0; i < 9; i++) rock(b.scene, R(-3, 3), .3, R(-3, 0), R(.4, .9), '#8f8a86');
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 1.5); b.heroes.push(h);
    const c = kf([[0, [0, 3.4, 6.4], [0, 3, 1.5]], [2.3, [.8, 3.4, 5.4], [0, 3.1, 1.5]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'worried', talking: true, crown: true, sword: true, armR: 1.4, armL: 2.2, swordAng: -.4, look: .4 }); };
    return b; } },
  { t0: 31.6, t1: 34.8, name: 'dragon rises raise sword', build() {
    const b = base({ fov: 56 }); clearing(b.scene, { top: '#1f2450', mid: '#6a4a6a', bot: '#a06a6a', fogc: 0x8a5a6a });
    const d = new Bill(b.scene, 1000, 1000, 15, (g, w, h, t) => dragonArt(g, w, h, t, 'rise')); d.mesh.position.set(-1, 0, -9); b.bills.push(d);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.2, 0, 2.6); b.heroes.push(h);
    const c = kf([[0, [3, .8, 8.6], [0, 7, -6]], [3.2, [3.6, .6, 7.6], [.4, 6, -6]]]);
    b.update = (t) => { c(b.camera, t); d.redraw(t); d.mesh.position.y = ss(0, 1.4, t) * 1.5 - 1.5; const up = ss(1.6, 2.4, t); h.pose({ expr: 'determined', talking: true, crown: true, sword: true, armR: lerp(.8, 2.9, up), armL: .5, swordAng: -.1, lookY: -1 }); };
    return b; } },
  { t0: 34.8, t1: 39.4, name: 'blaze and yawn', build() {
    const b = base({ fov: 56 }); clearing(b.scene, { top: '#1f2450', mid: '#6a4a6a', bot: '#a06a6a', fogc: 0x8a5a6a });
    const d = new Bill(b.scene, 1000, 1000, 15, (g, w, h, t) => dragonArt(g, w, h, t, t > 3.1 ? 'yawn' : 'rise')); d.mesh.position.set(-1, 0, -9); b.bills.push(d);
    const gl = glow(b.scene, 1.6, 6, 2.6, 3, '#eaf6ff', .8);
    particles(b.scene, 60, { tex: dotTex('#dff2ff'), size: .25, box: [-1, 4, 3, 9, 0, 4], vel: [0, .6, 0], add: true });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.2, 0, 2.6); b.heroes.push(h);
    const c = kf([[0, [3.6, 1.6, 9], [.8, 5, -4]], [2.4, [1.6, 2.4, 11], [0, 6, -6]], [4.6, [-1, 3.2, 12], [-.6, 6.6, -8]]]);
    b.update = (t) => { c(b.camera, t); d.redraw(t); const bl = ss(0, 1.2, t) * (1 - ss(3.3, 4.2, t) * .5); gl.scale.setScalar(3 + bl * 9); gl.material.opacity = .25 + bl * .35; h.pose({ expr: t > 3.1 ? 'shock' : 'determined', talking: true, crown: true, sword: true, armR: 2.9, armL: .5, swordAng: -.1, blaze: bl, lookY: -1 }); };
    return b; } },
  { t0: 39.4, t1: 42.3, name: 'curls up', build() {
    const b = base(); clearing(b.scene, { top: '#5a8fdc', mid: '#f7b6a0', bot: '#ffe3b8' });
    const d = new Bill(b.scene, 1000, 500, 4.6, (g, w, h, t) => dragonArt(g, w, h, t, 'sleep')); d.mesh.position.set(-.6, 0, -.6); b.bills.push(d);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.9, 0, 1.2); b.heroes.push(h);
    particles(b.scene, 26, { tex: dotTex('#ffb3c6'), size: .35, box: [-3, 4, 1, 5, -1, 2], vel: [0, .5, 0], add: true });
    const c = kf([[0, [2.8, 3.6, 9.4], [.4, 2, 0]], [2.9, [.4, 3, 9], [.4, 2, 0]]]);
    b.update = (t) => { c(b.camera, t); d.redraw(t); h.pose({ expr: 'happy', talking: true, crown: true, sword: true, armR: .3, armL: 1.5, swordAng: .1, look: -1 }); };
    return b; } },
  { t0: 42.3, t1: E, name: 'royal pet', build() {
    const b = base(); clearing(b.scene, { top: '#5a8fdc', mid: '#f7b6a0', bot: '#ffe3b8' }); theStone(b.scene).sword.visible = false;
    b.scene.children.filter(o => o.isGroup && o.position.x === 0 && o.position.z === 0).forEach(o => o.position.set(-7, 0, -4));
    const d = new Bill(b.scene, 1000, 500, 4.6, (g, w, h, t) => dragonArt(g, w, h, t, 'sleep')); d.mesh.position.set(0, 0, 0); b.bills.push(d);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .6, 2.4, -.4); b.heroes.push(h);
    const conf = ['#ffd23f', '#ff6b8a', '#6bc5ff'].map(col => particles(b.scene, 26, { tex: dotTex(col, false), size: .22, box: [-4, 4, 0, 9, -2, 3], vel: [0, -1.2, 0], jitter: .4 }));
    const c = kf([[0, [0, 4.4, 6.6], [.3, 3.8, 0]], [3.3, [-1.6, 5.2, 10.5], [0, 3.4, 0]]]);
    b.update = (t) => { c(b.camera, t); d.redraw(t); h.pose({ expr: 'happy', talking: true, crown: true, sword: true, armR: 2.7, armL: 2.4, swordAng: -.15, shadow: false }); };
    return b; } },
];
buildFilm(shots, E);
ready();
