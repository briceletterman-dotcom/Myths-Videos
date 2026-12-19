// Shared props for Myths and Legends Doodles sets.
import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, dotTex } from './engine.js';

export function glow(scene, x, y, z, size, color = '#ffd76a', op = .8) {
  const t = ctex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 62); gr.addColorStop(0, color); gr.addColorStop(.3, color + 'aa'); gr.addColorStop(1, color + '00'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  s.position.set(x, y, z); s.scale.set(size, size, 1); scene.add(s); return s;
}
export function noteTex(color = '#ffd23f') {
  return ctex(128, 128, (g) => {
    g.fillStyle = color; g.strokeStyle = INK; g.lineWidth = 7; g.lineJoin = 'round';
    g.beginPath(); g.ellipse(46, 92, 22, 16, -.4, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(96, 80, 22, 16, -.4, 0, 7); g.fill(); g.stroke();
    g.fillRect(62, 24, 10, 68); g.strokeRect(62, 24, 10, 68); g.fillRect(110, 14, 10, 66); g.strokeRect(110, 14, 10, 66);
    g.beginPath(); g.moveTo(62, 24); g.lineTo(120, 12); g.lineTo(120, 30); g.lineTo(62, 42); g.closePath(); g.fill(); g.stroke();
  });
}
export function lathe(points, color, ol = .025, seg = 20) { const g = new THREE.LatheGeometry(points.map(p => new THREE.Vector2(p[0], p[1])), seg); return M(g, color, ol); }
export function amphora(scene, x, y, z, s = 1) {
  const tex = ctex(256, 256, (g, w, h) => { g.fillStyle = '#c8683a'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a12'; g.fillRect(0, 90, w, 70); g.fillStyle = '#c8683a'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(i * 32 + 16, 125, 12, 0, 7); g.fill(); } g.fillStyle = '#2a1a12'; g.fillRect(0, 40, w, 8); g.fillRect(0, 200, w, 8); });
  const m = lathe([[0, 0], [.18, 0], [.22, .08], [.42, .45], [.45, .7], [.36, 1.05], [.16, 1.25], [.14, 1.45], [.2, 1.5], [0, 1.5]], toon(0xffffff, { map: tex }));
  at(m, x, y, z, R(0, 6), s); scene.add(m); return m;
}
export function barrel(scene, x, y, z, s = 1, wood = '#8a5a30') {
  const tex = ctex(256, 256, (g, w, h) => { for (let i = 0; i < 12; i++) { g.fillStyle = shade(wood, R(.85, 1.1)); g.fillRect(i * w / 12, 0, w / 12, h); g.fillStyle = '#2b1a0e'; g.fillRect(i * w / 12, 0, 2, h); } g.fillStyle = '#555'; [30, 220].forEach(y => g.fillRect(0, y, w, 16)); });
  const m = lathe([[0, 0], [.5, 0], [.58, .45], [.5, .9], [0, .9]], toon(0xffffff, { map: tex }), .03);
  at(m, x, y, z, 0, s); scene.add(m); return m;
}
export function shield(scene, x, y, z, ry, s = 1, a = '#c99a3a', b = '#9e2b25') {
  const tex = ctex(256, 256, (g) => { g.fillStyle = a; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.fillStyle = b; g.beginPath(); g.arc(128, 128, 92, 0, 7); g.fill(); g.fillStyle = a; g.beginPath(); g.arc(128, 128, 30, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(128, 128, 60, i * 2.1, i * 2.1 + 1.2); g.stroke(); } });
  const m = M(new THREE.CylinderGeometry(.5, .5, .08, 28), [toon(a), toon(0xffffff, { map: tex }), toon(a)], .025);
  m.rotation.set(Math.PI / 2, 0, 0); const g = new THREE.Group(); g.add(m); at(g, x, y, z, ry, s); scene.add(g); return g;
}
export function ropeCoil(scene, x, y, z, s = 1) { const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const m = M(new THREE.TorusGeometry(.42, .07, 8, 24), '#c9a46a', .015); m.rotation.x = Math.PI / 2; m.position.y = i * .12; g.add(m); } at(g, x, y, z, 0, s); scene.add(g); return g; }
export function rock(scene, x, y, z, s, color = '#6e6a66', detail = 0) {
  const geo = new THREE.DodecahedronGeometry(1, detail); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = .75 + rnd() * .5; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); }
  geo.computeVertexNormals();
  const m = M(geo, toon(0xffffff, { map: TX.stone(color, [1, 1]) }), .04); at(m, x, y, z, R(0, 6), s); m.rotation.x = R(-.3, .3); scene.add(m); return m;
}
export function bone(scene, x, y, z, s = 1, ry = 0, rz = 0) {
  const g = new THREE.Group(); const c = '#efe6cf';
  const sh = M(new THREE.CylinderGeometry(.07, .07, .9, 10), c, .02); sh.rotation.z = Math.PI / 2; g.add(sh);
  [-1, 1].forEach(a => [-1, 1].forEach(b => { const k = M(new THREE.SphereGeometry(.11, 10, 8), c, .02); k.position.set(a * .47, 0, b * .08); g.add(k); }));
  at(g, x, y, z, ry, s); g.rotation.z = rz; scene.add(g); return g;
}
let SKT=null;
export function skull(scene, x, y, z, s = 1) {
  if (!SKT) SKT = ctex(128, 128, (g) => { g.fillStyle = '#efe6cf'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(64, 54, 44, Math.PI * .85, Math.PI * 2.15); g.lineTo(92, 108); g.lineTo(36, 108); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(46, 62, 13, 15, 0, 0, 7); g.ellipse(82, 62, 13, 15, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(64, 74); g.lineTo(57, 88); g.lineTo(71, 88); g.fill(); g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(46 + i * 12, 96); g.lineTo(46 + i * 12, 108); g.stroke(); } });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: SKT, transparent: true, alphaTest: .1 })); sp.position.set(x, y, z); sp.scale.set(.9 * s, .9 * s, 1); scene.add(sp); return sp;
}
export function greekHelmet(scene, x, y, z, s = 1, ry = 0) {
  const g = new THREE.Group();
  const d = M(new THREE.SphereGeometry(.42, 18, 12, 0, Math.PI * 2, 0, Math.PI * .55), '#b9873a', .025); g.add(d);
  const crest = M(new THREE.BoxGeometry(.08, .3, .8), '#a52a24', .02); crest.position.y = .45; g.add(crest);
  at(g, x, y, z, ry, s); g.rotation.z = .5; scene.add(g); return g;
}
export function column(scene, x, y, z, h, r, tex, capColor = '#e9dcc0') {
  const g = new THREE.Group();
  const shaft = M(new THREE.CylinderGeometry(r * .9, r, h, 20), toon(0xffffff, { map: tex }), .04); shaft.position.y = h / 2; g.add(shaft);
  const cap = M(new THREE.CylinderGeometry(r * 1.4, r * 1, r * .7, 20), capColor, .04); cap.position.y = h + r * .3; g.add(cap);
  const top = M(new THREE.BoxGeometry(r * 3, r * .5, r * 3), capColor, .04); top.position.y = h + r * .85; g.add(top);
  const base = M(new THREE.BoxGeometry(r * 2.6, r * .5, r * 2.6), capColor, .04); base.position.y = r * .25; g.add(base);
  at(g, x, y, z); scene.add(g); return g;
}
export function flameTex() {
  return ctex(128, 256, (g) => {
    const p = (s, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(64, 250 - 230 * s); g.bezierCurveTo(64 + 60 * s, 250 - 120 * s, 64 + 56 * s, 250, 64, 250); g.bezierCurveTo(64 - 56 * s, 250, 64 - 60 * s, 250 - 120 * s, 64, 250 - 230 * s); g.fill(); };
    p(1, '#ff7a1a'); p(.72, '#ffb02e'); p(.45, '#fff2a8');
  });
}
export function torch(scene, x, y, z, s = 1) {
  const g = new THREE.Group();
  const st = M(new THREE.CylinderGeometry(.07, .05, 1.2, 8), '#5a3a1e', .02); st.position.y = .6; g.add(st);
  const cup = M(new THREE.CylinderGeometry(.22, .1, .25, 12), '#c99a3a', .02); cup.position.y = 1.25; g.add(cup);
  const ft = flameTex(); const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: ft, transparent: true, depthWrite: false })); fl.position.y = 1.7; fl.scale.set(.5, 1, 1); g.add(fl);
  const gl = glow(g, 0, 1.6, 0, 2.6, '#ffae42', .55);
  const seedp = R(0, 6);
  g.userData.update = (t) => { const k = 1 + Math.sin(t * 13 + seedp) * .08 + Math.sin(t * 7.3 + seedp) * .06; fl.scale.set(.5 * (2 - k), 1 * k, 1); gl.material.opacity = .45 + .1 * Math.sin(t * 9 + seedp); };
  at(g, x, y, z, 0, s); scene.add(g); return g;
}
export function tree(scene, x, y, z, s = 1, leaf = '#3f8f3a', trunk = '#6b4423', kind = 'round') {
  const g = new THREE.Group();
  const tr = M(new THREE.CylinderGeometry(.18, .28, 2.2, 10), toon(0xffffff, { map: TX.planks(trunk, [1, 2]) }), .03); tr.position.y = 1.1; g.add(tr);
  if (kind === 'pine') { for (let i = 0; i < 3; i++) { const c = M(new THREE.ConeGeometry(1.4 - i * .35, 1.6, 12), leaf, .04); c.position.y = 2.2 + i * .9; g.add(c); } }
  else { for (let i = 0; i < 4; i++) { const c = M(new THREE.SphereGeometry(R(.8, 1.15), 14, 10), toon(shade(leaf, R(.9, 1.1))), .04); c.position.set(R(-.6, .6), 2.6 + R(-.2, .8), R(-.6, .6)); g.add(c); } }
  at(g, x, y, z, R(0, 6), s); scene.add(g); return g;
}
export function grassTufts(scene, n, box, color = '#4f9a3c') {
  const tex = ctex(64, 64, (g) => { g.strokeStyle = INK; g.lineWidth = 3; g.fillStyle = color; for (let i = 0; i < 5; i++) { g.beginPath(); const x = 12 + i * 10; g.moveTo(x - 4, 64); g.lineTo(x + R(-8, 8), R(8, 26)); g.lineTo(x + 4, 64); g.closePath(); g.fill(); g.stroke(); } });
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(mat); const k = R(.4, .8); s.scale.set(k, k, 1); s.position.set(R(box[0], box[1]), box[2] + k / 2 - .05, R(box[3], box[4])); scene.add(s); }
}
export function flowers(scene, n, box, colors = ['#ff6b8a', '#ffd23f', '#ffffff', '#8fb8ff']) {
  for (let i = 0; i < n; i++) { const c = colors[i % colors.length]; const f = M(new THREE.SphereGeometry(.09, 8, 6), c, .015); f.position.set(R(box[0], box[1]), box[2] + .08, R(box[3], box[4])); scene.add(f); }
}
export function banner(scene, x, y, z, ry, a = '#2f4fa8', b = '#f2c14e', sym = 'lion') {
  const tex = ctex(128, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 40, w, 8);
    g.beginPath(); if (sym === 'cross') { g.fillRect(52, 50, 24, 120); g.fillRect(24, 90, 80, 24); } else { g.arc(64, 110, 34, 0, 7); g.fill(); g.fillStyle = a; g.beginPath(); g.arc(64, 110, 18, 0, 7); g.fill(); } });
  const g = new THREE.Group(); const pole = M(new THREE.CylinderGeometry(.05, .05, 4.4, 8), '#5a3a1e', .02); pole.position.y = 2.2; g.add(pole);
  const flag = M(new THREE.PlaneGeometry(1, 2, 6, 6), toon(0xffffff, { map: tex, side: THREE.DoubleSide }), 0); flag.position.set(.55, 3.2, 0); g.add(flag);
  const p = flag.geometry.attributes.position, base = p.array.slice();
  g.userData.update = (t) => { for (let i = 0; i < p.count; i++) { const xx = base[i * 3]; p.setZ(i, Math.sin(t * 3 + xx * 3 + base[i * 3 + 1]) * .12 * (xx + .5)); } p.needsUpdate = true; };
  at(g, x, y, z, ry); scene.add(g); return g;
}
export function bubble(g, x, y, w, h, tailX, tailY) { // thought bubble
  g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.ellipse(x, y, w / 2, h / 2, 0, 0, 7); g.fill(); g.stroke();
  [[.35, 26], [.65, 16]].forEach(([k, r]) => { g.beginPath(); g.arc(x + (tailX - x) * k * 1.1 + (k > .5 ? 0 : 0), y + h / 2 + (tailY - y - h / 2) * k, r, 0, 7); g.fill(); g.stroke(); });
}
