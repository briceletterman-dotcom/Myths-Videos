import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM } from '../engine.js';
import { glow, column, torch, tree, grassTufts, bubble, lathe, flameTex } from '../lib.js';

const words = await (await fetch('/data/heart.words.json')).json();
VO.env = await (await fetch('/data/heart.env.json')).json();
setWords(words, ['heart', 'feather', 'truths', 'underworld', 'golden', 'scale', "ma'at", 'eaten', 'ammit', 'devourer', 'crocodile', 'lion', 'hungry', 'bad', 'lower', 'homework', 'cat', 'stops', 'floats', 'balanced', 'kindness', 'nothing']);

// ---- costume: young pharaoh in nemes ----
const GOLD = '#e3b23c', LAPIS = '#2453a6', LINEN = '#f4efe2', TURQ = '#2fb3a6';
const cos = {
  body: LINEN, sleeve: null, cuff: GOLD, shoe: '#c99a3a', leg: SKIN, arm: SKIN,
  torso(g, cx, cy) {
    // pleated kilt
    g.fillStyle = '#fbf7ea'; g.fillRect(cx - 130, cy + 20, 260, 160);
    g.strokeStyle = '#cfc3a6'; g.lineWidth = 3; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(cx + i * 20, cy + 50); g.lineTo(cx + i * 24, cy + 180); g.stroke(); }
    g.fillStyle = GOLD; g.beginPath(); g.moveTo(cx - 30, cy + 40); g.lineTo(cx + 30, cy + 40); g.lineTo(cx + 20, cy + 150); g.lineTo(cx - 20, cy + 150); g.closePath(); g.fill();
    g.strokeStyle = LAPIS; g.lineWidth = 6; for (let y = cy + 60; y < cy + 150; y += 18) { g.beginPath(); g.moveTo(cx - 22, y); g.lineTo(cx + 22, y); g.stroke(); }
    // belt
    g.fillStyle = GOLD; g.fillRect(cx - 130, cy + 14, 260, 30); g.fillStyle = LAPIS; for (let x = -120; x < 130; x += 30) g.fillRect(cx + x, cy + 20, 16, 18);
    g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(cx - 130, cy + 14, 260, 30);
    // broad collar (usekh)
    const rows = [[LAPIS, 70], [GOLD, 58], [TURQ, 46], [GOLD, 34], ['#c0392b', 22]];
    rows.forEach(([c, r]) => { g.fillStyle = c; g.beginPath(); g.ellipse(cx, cy - 118, 110 + r * .9, 30 + r * 1.3, 0, 0, Math.PI); g.fill(); });
    g.fillStyle = GOLD; for (let a = .15; a < Math.PI; a += .22) { g.beginPath(); g.arc(cx + Math.cos(a) * 175, cy - 118 + Math.sin(a) * 118, 7, 0, 7); g.fill(); }
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy - 118, 173, 121, 0, 0, Math.PI); g.stroke();
  },
  overTorso(g, cx, cy) { // ankh buckle
    g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.ellipse(cx, cy + 0, 12, 16, 0, 0, 7); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 6; g.stroke();
  },
  foot(g, x, y, s) { g.strokeStyle = GOLD; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 12 - s * 8, y - 30); g.lineTo(x + 8 - s * 8, y - 14); g.stroke(); },
  behindHead(g, hx, hy) { // nemes lappets hanging beside the face
    [-1, 1].forEach(k => {
      g.save(); g.beginPath(); g.moveTo(hx + k * 100, hy - 30); g.lineTo(hx + k * 150, hy - 30); g.lineTo(hx + k * 140, hy + 200); g.lineTo(hx + k * 92, hy + 200); g.closePath();
      g.clip(); for (let i = 0; i < 18; i++) { g.fillStyle = i % 2 ? GOLD : LAPIS; g.fillRect(hx - 200, hy - 40 + i * 14, 400, 14); } g.restore();
      g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx + k * 100, hy - 30); g.lineTo(hx + k * 150, hy - 30); g.lineTo(hx + k * 140, hy + 200); g.lineTo(hx + k * 92, hy + 200); g.closePath(); g.stroke();
    });
  },
  head(g, hx, hy, t) {
    // striped nemes cap + uraeus cobra
    g.save(); g.beginPath(); g.moveTo(hx - 135, hy - 30); g.quadraticCurveTo(hx - 140, hy - 190, hx, hy - 182); g.quadraticCurveTo(hx + 140, hy - 190, hx + 135, hy - 30); g.lineTo(hx + 112, hy - 30); g.quadraticCurveTo(hx, hy - 90, hx - 112, hy - 30); g.closePath();
    g.clip(); for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? GOLD : LAPIS; g.fillRect(hx - 160, hy - 200 + i * 14, 320, 14); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 135, hy - 30); g.quadraticCurveTo(hx - 140, hy - 190, hx, hy - 182); g.quadraticCurveTo(hx + 140, hy - 190, hx + 135, hy - 30); g.lineTo(hx + 112, hy - 30); g.quadraticCurveTo(hx, hy - 90, hx - 112, hy - 30); g.closePath(); g.stroke();
    g.fillStyle = GOLD; g.strokeRect(hx - 120, hy - 82, 0, 0);
    g.beginPath(); g.moveTo(hx - 118, hy - 62); g.quadraticCurveTo(hx, hy - 116, hx + 118, hy - 62); g.lineTo(hx + 116, hy - 42); g.quadraticCurveTo(hx, hy - 94, hx - 116, hy - 42); g.closePath(); g.fill(); g.stroke();
    // cobra
    g.fillStyle = GOLD; g.beginPath(); g.moveTo(hx - 12, hy - 92); g.quadraticCurveTo(hx - 26, hy - 140, hx, hy - 150); g.quadraticCurveTo(hx + 26, hy - 140, hx + 12, hy - 92); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#c0392b'; g.beginPath(); g.arc(hx, hy - 128, 6, 0, 7); g.fill();
  },
  prop(g, x, y, a, t, st) { // golden ankh
    if (st.item === 'none') return;
    g.save(); g.translate(x, y); g.rotate(-a * .5 + .3); g.strokeStyle = INK; g.lineWidth = 20; g.lineCap = 'round';
    const path = () => { g.beginPath(); g.ellipse(0, -62, 16, 22, 0, 0, 7); g.moveTo(0, -40); g.lineTo(0, 40); g.moveTo(-26, -34); g.lineTo(26, -34); };
    path(); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 11; path(); g.stroke(); g.restore();
  },
};

// ---- art ----
function heartArt(g, w, h) {
  g.save(); g.translate(w / 2, h / 2); g.fillStyle = '#d62f3a'; g.strokeStyle = INK; g.lineWidth = 10;
  g.beginPath(); g.moveTo(0, 70); g.bezierCurveTo(-110, -10, -80, -100, 0, -50); g.bezierCurveTo(80, -100, 110, -10, 0, 70); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#ff8a8a'; g.beginPath(); g.ellipse(-38, -32, 18, 12, -.6, 0, 7); g.fill(); g.restore();
}
function featherArt(g, w, h) {
  g.save(); g.translate(w / 2, h - 10); g.strokeStyle = INK; g.lineWidth = 8;
  g.fillStyle = '#f7f3e6'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-70, -120, -40, -260, 10, -300); g.bezierCurveTo(60, -240, 60, -120, 0, 0); g.closePath(); g.fill(); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(10, -150, 10, -296); g.stroke();
  g.strokeStyle = '#b9ad90'; g.lineWidth = 3; for (let i = 1; i < 10; i++) { const y = -i * 28; g.beginPath(); g.moveTo(6 + i * .5, y); g.lineTo(-32, y + 22); g.moveTo(8, y); g.lineTo(42, y + 20); g.stroke(); }
  g.restore();
}
function ammitArt(g, w, h, t, mood = 'hungry') {
  g.save(); g.translate(w / 2, h - 20); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 10;
  // hippo hindquarters / lion body
  g.fillStyle = '#8f6a4a'; g.beginPath(); g.ellipse(60, -150, 170, 120, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#7a5838'; [[-40, -40], [150, -40]].forEach(([x]) => { g.beginPath(); g.roundRect(x - 30, -110, 60, 110, 18); g.fill(); g.stroke(); });
  // lion mane
  g.fillStyle = '#d88a2a'; g.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = i % 2 ? 150 : 115; g.lineTo(-90 + Math.cos(a) * r, -260 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#e6a542'; g.beginPath(); g.arc(-90, -260, 95, 0, 7); g.fill();
  // crocodile head
  const jaw = mood === 'hungry' ? .25 + Math.abs(Math.sin(t * 2.2)) * .25 : .05;
  g.fillStyle = '#4f9a4a'; g.beginPath(); g.ellipse(-110, -285, 95, 80, 0, 0, 7); g.fill(); g.stroke();
  g.save(); g.translate(-170, -280); g.rotate(-jaw * .6);
  g.fillStyle = '#4f9a4a'; g.beginPath(); g.roundRect(-230, -50, 240, 70, 30); g.fill(); g.stroke();
  g.fillStyle = '#fff'; for (let x = -215; x < 0; x += 26) { g.beginPath(); g.moveTo(x, 20); g.lineTo(x + 10, 44); g.lineTo(x + 20, 20); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.arc(-205, -30, 7, 0, 7); g.fill(); g.restore();
  g.save(); g.translate(-170, -265); g.rotate(jaw * .6);
  g.fillStyle = '#3f8a3c'; g.beginPath(); g.roundRect(-220, 0, 230, 55, 26); g.fill(); g.stroke();
  g.fillStyle = '#fff'; for (let x = -205; x < 0; x += 26) { g.beginPath(); g.moveTo(x, 4); g.lineTo(x + 10, -18); g.lineTo(x + 20, 4); g.closePath(); g.fill(); g.stroke(); }
  if (mood === 'hungry') { g.fillStyle = '#9fd8ff'; g.lineWidth = 5; g.beginPath(); const dy = (t * 60) % 70; g.ellipse(-60, 70 + dy, 9, 15, 0, 0, 7); g.fill(); g.stroke(); }
  g.restore();
  // eye
  g.fillStyle = mood === 'hungry' ? '#ffde3a' : '#fff'; g.lineWidth = 8; g.beginPath(); g.ellipse(-110, -330, 30, 26, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.ellipse(-116, -330, 7, 20, 0, 0, 7); g.fill();
  g.lineWidth = 10; g.beginPath(); g.moveTo(-150, -366); g.lineTo(-80, -352); g.stroke();
  // tail
  g.strokeStyle = INK; g.lineWidth = 26; g.beginPath(); g.moveTo(220, -170); g.quadraticCurveTo(300, -220 + Math.sin(t * 3) * 30, 320, -300); g.stroke(); g.strokeStyle = '#8f6a4a'; g.lineWidth = 16; g.stroke();
  g.restore();
}
function homeworkArt(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.1); g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-70, -90, 140, 180); g.strokeRect(-70, -90, 140, 180);
  g.strokeStyle = '#8fb8ff'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-58, -60 + i * 22); g.lineTo(58, -60 + i * 22); g.stroke(); }
  g.strokeStyle = '#555'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-50, -66 + i * 22); g.lineTo(10 + i * 8, -66 + i * 22); g.stroke(); }
  g.fillStyle = '#e23b3b'; g.font = '700 90px Fredoka'; g.textAlign = 'center'; g.fillText('?', 30, 70); g.restore();
  // dog-ate-it excuse dog bone? keep a pencil
  g.save(); g.translate(x + 60, y + 40); g.rotate(.7); g.fillStyle = '#ffcf3a'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-10, -60, 20, 100); g.strokeRect(-10, -60, 20, 100); g.fillStyle = '#f2b08a'; g.beginPath(); g.moveTo(-10, 40); g.lineTo(10, 40); g.lineTo(0, 64); g.closePath(); g.fill(); g.stroke(); g.restore();
}
function catArt(g, x, y, s = 1, t = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = '#f0a04b';
  g.beginPath(); g.ellipse(0, 30, 70, 50, 0, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-50, -40); g.lineTo(-46, -95); g.lineTo(-10, -60); g.lineTo(10, -60); g.lineTo(46, -95); g.lineTo(50, -40); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(0, -30, 58, 46, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = '#c0762a'; g.lineWidth = 6; [-20, 0, 20].forEach(x => { g.beginPath(); g.moveTo(x, -76); g.lineTo(x, -62); g.stroke(); });
  g.strokeStyle = INK; g.lineWidth = 5; [-22, 22].forEach(x => { g.beginPath(); g.arc(x, -34, 10, Math.PI, 0); g.stroke(); });
  g.fillStyle = '#ff8aa0'; g.beginPath(); g.moveTo(-6, -20); g.lineTo(6, -20); g.lineTo(0, -12); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-60, -20); g.lineTo(-90, -26); g.moveTo(-60, -12); g.lineTo(-90, -8); g.moveTo(60, -20); g.lineTo(90, -26); g.moveTo(60, -12); g.lineTo(90, -8); g.stroke();
  // bowl
  g.fillStyle = '#4a8fe0'; g.beginPath(); g.moveTo(40, 70); g.lineTo(120, 70); g.lineTo(108, 96); g.lineTo(52, 96); g.closePath(); g.fill(); g.stroke();
  // floating heart
  g.translate(0, -120 - Math.sin(t * 3) * 8); g.fillStyle = '#ff4d6d'; g.beginPath(); g.moveTo(0, 18); g.bezierCurveTo(-30, -4, -22, -28, 0, -14); g.bezierCurveTo(22, -28, 30, -4, 0, 18); g.fill(); g.stroke();
  g.restore();
}

// ---- sets ----
const SAND = '#d9b77a';
function hall(scene, o = {}) {
  sky(scene, '#0b0a2a', '#2a1f5c', '#4a2e6e', { stars: true, fog: [0x3a2a5e, 30, 160] });
  lights(scene, { sky: 0xffe2b0, ground: 0x4a3a7a, sun: 0xffc27a, sunPos: [4, 14, 8], sunI: 1.8, hemi: 1.3 });
  const floorT = ctex(512, 512, (g, w, h) => { g.fillStyle = '#c9a466'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#d7b679' : '#b8925a'; g.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); } g.strokeStyle = '#5a3a1a'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } }, [30, 30]);
  const fl = M(new THREE.PlaneGeometry(240, 240), toon(0xffffff, { map: floorT }), 0); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const runner = M(new THREE.BoxGeometry(5, .06, 80), toon(0xffffff, { map: TX.stripes('#2453a6', '#e3b23c', 10, [1, 8], false) }), .02); runner.position.set(0, .03, -10); scene.add(runner);
  const gt = TX.glyphs(SAND, [1, 1]);
  for (let z = 14; z >= -46; z -= 8) [-1, 1].forEach(s => { column(scene, s * 7, 0, z, 11, .9, gt, '#e3b23c'); torch(scene, s * 5, 0, z - 4, 1.1); });
  [-1, 1].forEach(s => { const wall = M(new THREE.BoxGeometry(1, 16, 80), toon(0xffffff, { map: TX.glyphs('#c9a466', [8, 1]) }), .05); wall.position.set(s * 13, 8, -14); scene.add(wall); });
  const back = M(new THREE.BoxGeometry(30, 18, 1), toon(0xffffff, { map: TX.glyphs('#c9a466', [6, 1]) }), .05); back.position.set(0, 9, -52); scene.add(back);
  // great doorway (dark) with Eye of Horus above
  const door = M(new THREE.BoxGeometry(8, 11, .3), basic(0x0a0618), .05); door.position.set(0, 5.5, -51.3); scene.add(door);
  const eye = new Bill(scene, 256, 128, 3, (g, w, h) => { g.strokeStyle = '#ffd23f'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.ellipse(128, 60, 80, 34, 0, 0, 7); g.stroke(); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(128, 60, 22, 0, 7); g.fill(); g.beginPath(); g.moveTo(110, 94); g.lineTo(96, 124); g.moveTo(170, 90); g.quadraticCurveTo(200, 120, 230, 96); g.moveTo(40, 40); g.lineTo(210, 20); g.stroke(); }, { center: true, face: false });
  eye.mesh.position.set(0, 13.5, -51.2);
  particles(scene, 90, { tex: dotTex('#ffd77a'), size: .22, box: [-10, 10, .5, 10, -40, 14], vel: [0, .25, 0], add: true, opacity: .8 });
  return scene;
}
function scale(scene, x, z, s = 1) {
  const g = new THREE.Group(); scene.add(g);
  const goldM = toon('#e3b23c', { emissive: new THREE.Color('#5a3a00'), emissiveIntensity: .35 });
  const ped = M(new THREE.BoxGeometry(3, 1, 3), toon(0xffffff, { map: TX.glyphs('#c9a466', [1, .5]) }), .04); ped.position.y = .5; g.add(ped);
  const post = M(new THREE.CylinderGeometry(.22, .3, 7, 12), goldM, .04); post.position.y = 4.5; g.add(post);
  const knob = M(new THREE.SphereGeometry(.5, 16, 12), goldM, .04); knob.position.y = 8.3; g.add(knob);
  const beam = new THREE.Group(); beam.position.y = 7.9; g.add(beam);
  const bar = M(new THREE.BoxGeometry(7, .3, .3), goldM, .04); beam.add(bar);
  [-1, 1].forEach(s2 => { const end = M(new THREE.SphereGeometry(.25, 10, 8), goldM, .03); end.position.x = s2 * 3.5; beam.add(end); });
  const pans = [-1, 1].map(s2 => {
    const pg = new THREE.Group(); g.add(pg);
    const pan = lathe([[0, 0], [1.3, .05], [1.5, .45], [1.4, .45], [1.2, .12], [0, .08]], goldM, .03); pg.add(pan);
    for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; const ch = M(new THREE.CylinderGeometry(.03, .03, 3.2, 4), goldM, .015); ch.position.set(Math.cos(a) * .7, 1.7, Math.sin(a) * .7); ch.rotation.set(Math.sin(a) * .2, 0, -Math.cos(a) * .2); pg.add(ch); }
    return pg;
  });
  const hb = new Bill(scene, 256, 256, 1.5, heartArt, { center: true }); const fb = new Bill(scene, 220, 320, 2.2, featherArt, {});
  g.userData.update = null;
  const api = { g, hb, fb, setTilt(a, t = 0) {
    beam.rotation.z = a;
    [-1, 1].forEach((s2, i) => { const ex = s2 * 3.5 * Math.cos(a), ey = 7.9 + s2 * 3.5 * Math.sin(a); pans[i].position.set(ex, ey - 3.4, 0); });
    const wp = new THREE.Vector3(); pans[0].getWorldPosition(wp); hb.mesh.position.set(wp.x, wp.y + .9 * s, wp.z); hb.mesh.scale.setScalar(1 + Math.sin(t * 7) * .04 * (t > 0 ? 1 : 0));
    pans[1].getWorldPosition(wp); fb.mesh.position.set(wp.x, wp.y + .1 * s, wp.z);
  } };
  at(g, x, 0, z, 0, s); g.updateMatrixWorld(true); api.setTilt(0); return api;
}
function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [] }; }
function think(b, artFn, pos) { const bb = new Bill(b.scene, 500, 420, 3.4, (g, w, h, t) => { bubble(g, 250, 170, 440, 300, 70, 400); artFn(g, 250, 170, t); }, { center: true, order: 3 }); bb.mesh.position.set(...pos); b.bills.push(bb); return bb; }

const E = 50.8;
const shots = [
  { t0: 0, t1: 3.25, name: 'hook scale', build() {
    const b = base(); hall(b.scene); const sc = scale(b.scene, 0, -6); b.bills.push(sc.hb, sc.fb);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.6, 0, -.5); b.heroes.push(h);
    glow(b.scene, 0, 5, -6, 14, '#ffd76a', .35);
    const c = kf([[0, [-.4, 4.4, 8.5], [.6, 4.2, -5]], [3.3, [.8, 3.8, 6.2], [1, 3.6, -4]]]);
    b.update = (t) => { c(b.camera, t); sc.setTilt(Math.sin(t * 2.5) * .12, t); h.pose({ expr: 'smug', talking: true, armL: .3, armR: .5, look: -.8 }); };
    return b; } },
  { t0: 3.25, t1: 8.12, name: 'wake in hall', build() {
    const b = base(); hall(b.scene);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 6); b.heroes.push(h);
    const c = kf([[0, [0, 2.6, 10.5], [0, 2.4, 6]], [2.2, [2.5, 3.2, 11], [0, 3, 4]], [4.9, [3, 9, 13], [0, 6, -20]]]);
    b.update = (t) => { c(b.camera, t); const up = ss(0, .8, t); h.mesh.position.y = 0; h.pose({ expr: t < 1.4 ? 'squeeze' : 'shock', talking: true, armL: lerp(.2, 1.3, up), armR: lerp(.2, 1.3, up), look: Math.sin(t * 2), dy: (1 - up) * 120 }); };
    return b; } },
  { t0: 8.12, t1: 11.84, name: 'giant scale', build() {
    const b = base(); hall(b.scene); const sc = scale(b.scene, 0, -10, 1.4); b.bills.push(sc.hb, sc.fb);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, -1.6, 0, 4); b.heroes.push(h);
    const c = kf([[0, [-3, 13, 12], [0, 6, -10]], [3.8, [-2.6, 4.6, 9], [-.4, 5.5, -8]]]);
    b.update = (t) => { c(b.camera, t); sc.setTilt(Math.sin(t * 1.6) * .08, t); h.pose({ expr: 'shock', talking: true, armL: .3, armR: .3, lookY: -.6, look: .3 }); };
    return b; } },
  { t0: 11.84, t1: 14.6, name: 'feather', build() {
    const b = base({ fov: 42 }); hall(b.scene); const sc = scale(b.scene, 0, -6); b.bills.push(sc.hb, sc.fb);
    glow(b.scene, 3.5, 5.4, -6, 5, '#fff3b0', .3);
    particles(b.scene, 40, { tex: dotTex('#fff6c8'), size: .14, box: [2, 5, 4, 8, -7, -5], vel: [0, .2, 0], add: true });
    const c = kf([[0, [5.5, 6.4, 1.5], [3.5, 5.6, -6]], [2.8, [4.4, 6, -.6], [3.5, 5.6, -6]]]);
    b.update = (t) => { c(b.camera, t); sc.setTilt(-.05 + Math.sin(t * 2) * .03, t); };
    return b; } },
  { t0: 14.6, t1: 17.0, name: 'your heart', build() {
    const b = base({ fov: 42 }); hall(b.scene); const sc = scale(b.scene, 0, -6); b.bills.push(sc.hb, sc.fb);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, -5.2, 0, -3.5); b.heroes.push(h);
    const c = kf([[0, [-4, 6.2, 2.4], [-3.5, 5, -6]], [2.4, [-3, 5.6, .6], [-3.4, 4.8, -6]]]);
    b.update = (t) => { c(b.camera, t); sc.setTilt(-.05, t); h.pose({ expr: 'worried', talking: true, armL: .3, armR: 1.9, look: .7, item: 'none' }); };
    return b; } },
  { t0: 17.0, t1: 20.04, name: 'gets eaten', build() {
    const b = base(); hall(b.scene);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const c = kf([[0, [0, 3.4, 7], [0, 2.8, 0]], [3, [-1.5, 3.2, 4.6], [0, 3, 0]]]);
    const sh = new Bill(b.scene, 500, 500, 7, (g, w, hh, t) => { g.fillStyle = 'rgba(10,0,20,.75)'; g.beginPath(); g.ellipse(250, 250, 230, 150, 0, 0, 7); g.fill(); g.fillStyle = '#ffde3a'; g.beginPath(); g.ellipse(170, 200, 26, 16, 0, 0, 7); g.ellipse(330, 200, 26, 16, 0, 0, 7); g.fill(); }, { center: true }); sh.mesh.position.set(0, 4.5, -50.5); b.bills.push(sh);
    b.update = (t) => { c(b.camera, t); sh.mat.opacity = ss(.5, 2, t); h.pose({ expr: 'worried', talking: true, armL: 1.0, armR: 1.0, look: Math.sin(t * 3) * .8 }); };
    return b; } },
  { t0: 20.04, t1: 25.96, name: 'ammit', build() {
    const b = base(); hall(b.scene);
    const am = new Bill(b.scene, 800, 700, 8, (g, w, h, t) => ammitArt(g, w, h, t, 'hungry')); am.mesh.position.set(0, 0, -44); b.bills.push(am);
    glow(b.scene, 0, 4, -43, 18, '#7a3aff', .35);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 2.2, 0, -30); b.heroes.push(h);
    const c = kf([[0, [3.2, 3, -21], [0, 4, -44]], [3, [2, 3.6, -25], [0, 4.4, -44]], [5.9, [3.8, 3.4, -24], [.4, 4, -44]]]);
    b.update = (t) => { c(b.camera, t); am.redraw(t); am.mesh.position.z = -44 + ss(0, 4, t) * 4; h.pose({ expr: 'shock', talking: true, armL: .5 + Math.sin(t * 30) * .05, armR: .5, look: -.6, dx: Math.sin(t * 40) * 3 }); };
    return b; } },
  { t0: 25.96, t1: 29.72, name: 'remember bad', build() {
    const b = base(); hall(b.scene);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const icons = ['✗', '✗', '!', '✗'].map((s, i) => { const bb = new Bill(b.scene, 160, 160, 1, (g) => { g.font = '700 120px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 16; g.strokeStyle = INK; g.strokeText(s, 80, 86); g.fillStyle = '#ff5a5a'; g.fillText(s, 80, 86); }, { center: true }); b.bills.push(bb); return bb; });
    const c = kf([[0, [-2, 3.4, 6.2], [0, 3, 0]], [3.8, [1.6, 3.6, 5.4], [0, 3.1, 0]]]);
    b.update = (t) => { c(b.camera, t); icons.forEach((ic, i) => { const a = t * 1.3 + i * 1.57; ic.mesh.position.set(Math.cos(a) * 2, 4 + Math.sin(a * 2) * .4, Math.sin(a) * 2); ic.mesh.visible = t > i * .5; }); h.pose({ expr: 'worried', talking: true, armL: 2.4, armR: 2.4, look: Math.sin(t * 2) }); };
    return b; } },
  { t0: 29.72, t1: 33.32, name: 'scale sinks', build() {
    const b = base(); hall(b.scene); const sc = scale(b.scene, 0, -6); b.bills.push(sc.hb, sc.fb);
    const c = kf([[0, [-.6, 5.6, 10], [-1.4, 5.2, -6]], [3.6, [-2.4, 5, 8], [-2, 4.8, -6]]]);
    b.update = (t) => { const k = ss(.2, 1.4, t) * .18 + ss(2, 3.2, t) * .12; c(b.camera, t); b.camera.position.x += Math.sin(t * 50) * .03 * (t < 1.5 ? 1 : 0); sc.setTilt(-k, t); };
    return b; } },
  { t0: 33.32, t1: 36.96, name: 'homework lower', build() {
    const b = base(); hall(b.scene); const sc = scale(b.scene, -3, -8); b.bills.push(sc.hb, sc.fb);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .9, 0, -1); b.heroes.push(h);
    think(b, (g, x, y) => homeworkArt(g, x, y, .9), [.1, 5.6, -1.6]);
    const c = kf([[0, [-.6, 4.4, 9.4], [-.5, 4.4, -4]], [3.7, [.2, 4.6, 8.6], [-.3, 4.4, -4]]]);
    b.update = (t) => { c(b.camera, t); sc.setTilt(-.3 - ss(2.5, 3.4, t) * .12, t); h.pose({ expr: t > 2.6 ? 'shock' : 'worried', talking: true, armL: .5, armR: .5, look: -1 }); };
    return b; } },
  { t0: 36.96, t1: 40.92, name: 'stray cat', build() {
    const b = base(); hall(b.scene);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, -.5, 0, 0); b.heroes.push(h);
    const bb = think(b, (g, x, y, t) => catArt(g, x, y + 30, .95, t), [.1, 5.0, -.4]);
    particles(b.scene, 30, { tex: dotTex('#ffb3c6'), size: .3, box: [-3, 3, 1, 6, -2, 2], vel: [0, .4, 0], add: true });
    const c = kf([[0, [0, 3.6, 8.2], [-.1, 3.6, 0]], [4, [-.5, 3.8, 7.2], [0, 3.7, 0]]]);
    b.update = (t) => { c(b.camera, t); bb.redraw(t); bb.mesh.scale.setScalar(ss(0, .4, t)); h.pose({ expr: t > .8 ? 'happy' : 'worried', talking: true, armL: .4, armR: 1.1, look: .8, lookY: -.4 }); };
    return b; } },
  { t0: 40.92, t1: 45.2, name: 'stops and rises', build() {
    const b = base(); hall(b.scene); const sc = scale(b.scene, 0, -6); b.bills.push(sc.hb, sc.fb);
    const c = kf([[0, [-2.4, 4.6, 7.5], [-2, 4.6, -6]], [4.3, [-.8, 6.2, 9], [-1.2, 5.8, -6]]]);
    particles(b.scene, 40, { tex: dotTex('#ffd77a'), size: .2, box: [-5, -2, 3, 8, -7, -5], vel: [0, .6, 0], add: true });
    b.update = (t) => { c(b.camera, t); const k = -.42 + ss(1.6, 4.2, t) * .38; sc.setTilt(k + (t < 1 ? Math.sin(t * 20) * .01 : 0), t); };
    return b; } },
  { t0: 45.2, t1: 47.36, name: 'balanced glow', build() {
    const b = base(); hall(b.scene); const sc = scale(b.scene, 0, -6); b.bills.push(sc.hb, sc.fb);
    const gl = glow(b.scene, 0, 6, -5, 4, '#fff1a8', .9);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, -1.2); b.heroes.push(h);
    const c = kf([[0, [0, 3.6, 10], [0, 4.6, -4]], [2.2, [0, 3.4, 9], [0, 4.6, -4]]]);
    b.update = (t) => { c(b.camera, t); sc.setTilt(Math.sin(t * 5) * .02 * (1 - ss(0, 1.5, t)), t); gl.scale.setScalar(4 + ss(0, 1.6, t) * 16); gl.material.opacity = .7 - ss(1, 2.1, t) * .3; h.pose({ expr: 'happy', talking: true, armL: 2.5, armR: 2.5, item: 'none' }); };
    return b; } },
  { t0: 47.36, t1: E, name: 'field of reeds', build() {
    const b = base(); const s = b.scene;
    sky(s, '#3f8ae0', '#9fd2ff', '#ffe9b0', { fog: [0xfff0c8, 60, 500] }); lights(s, { sky: 0xffffff, ground: 0xb08a4a, sunI: 2.2 });
    const gr = M(new THREE.PlaneGeometry(600, 600), toon(0xffffff, { map: TX.ground('#9cc45a', [60, 60], '#6fa83e') }), 0); gr.rotation.x = -Math.PI / 2; s.add(gr);
    const wt = TX.water('#3a9ae0', [20, 6], '#d9f1ff'); const river = M(new THREE.PlaneGeometry(400, 16), toon(0xffffff, { map: wt }), 0); river.rotation.x = -Math.PI / 2; river.position.set(0, .05, -18); s.add(river); river.userData.update = (t) => wt.offset.set(t * .05, 0);
    for (let i = 0; i < 14; i++) tree(s, R(-30, 30), 0, R(-40, -24), R(1.2, 2), '#4f9a3c');
    for (let i = 0; i < 8; i++) tree(s, (i % 2 ? 1 : -1) * R(7, 14), 0, R(-12, 4), R(1, 1.5), '#5aa845');
    for (let i = 0; i < 70; i++) { const f = M(new THREE.SphereGeometry(.12, 8, 6), ['#ff6b8a', '#ffd23f', '#ffffff', '#8fb8ff'][i % 4], .015); f.position.set(R(-12, 12), .12, R(-4, 8)); s.add(f); }
    for (let i = 0; i < 40; i++) { const r = M(new THREE.ConeGeometry(.08, R(1.5, 2.6), 5), '#5a9a3a', .015); r.position.set((i % 2 ? 1 : -1) * R(2.5, 12), 1, R(-16, -10)); s.add(r); }
    // golden gates opening behind hero
    const gates = [-1, 1].map(k => { const d = M(new THREE.BoxGeometry(3, 7, .4), toon(0xffffff, { map: TX.glyphs('#e3b23c', [1, 1], '#8a5a10') }), .05); const p = new THREE.Group(); p.position.set(k * 3, 0, -6); d.position.set(-k * 1.5, 3.5, 0); p.add(d); s.add(p); return p; });
    [-1, 1].forEach(k => { const pil = M(new THREE.BoxGeometry(1.2, 9, 1.2), toon(0xffffff, { map: TX.glyphs(SAND, [.5, 1]) }), .05); pil.position.set(k * 3.6, 4.5, -6); s.add(pil); });
    const lint = M(new THREE.BoxGeometry(8.6, 1.2, 1.4), '#e3b23c', .05); lint.position.set(0, 9.4, -6); s.add(lint);
    glow(s, 0, 4, -7, 12, '#fff3c0', .7);
    particles(s, 50, { tex: dotTex('#fff3b0'), size: .25, box: [-8, 8, .5, 8, -8, 6], vel: [0, .3, 0], add: true });
    const h = new Hero(s, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const c = kf([[0, [0, 3.2, 5.5], [0, 3, 0]], [3.4, [1.6, 6, 13], [0, 3.4, -4]]]);
    b.update = (t) => { c(b.camera, t); const o = ss(0, 1.6, t); gates[0].rotation.y = o * 1.3; gates[1].rotation.y = -o * 1.3; h.pose({ expr: 'happy', talking: true, armL: 2.4, armR: 2.2 + Math.sin(t * 4) * .2 }); };
    return b; } },
];
buildFilm(shots, E);
ready();
