import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM } from '../engine.js';
import { glow, noteTex, amphora, barrel, shield, ropeCoil, rock, bone, skull, greekHelmet, flameTex, lathe } from '../lib.js';

const words = await (await fetch('/data/sirens.words.json')).json();
VO.env = await (await fetch('/data/sirens.env.json')).json();
setWords(words, ['sirens', 'odysseus', 'rope', 'music', 'voice', 'secret', 'everything', 'bones', 'promise', 'wax', 'silent', 'alive', 'answer']);

// ---- costume: Argonaut deckhand ----
const BLUE = '#2f64b0', BRONZE = '#c8902f', RED = '#b8342c';
function meander(g, x0, y, w, col) { g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); for (let x = x0; x < x0 + w; x += 28) { g.moveTo(x, y + 14); g.lineTo(x, y); g.lineTo(x + 20, y); g.lineTo(x + 20, y + 10); g.lineTo(x + 8, y + 10); g.lineTo(x + 8, y + 5); } g.stroke(); }
const cos = {
  body: BLUE, sleeve: BLUE, sleeveFrac: .32, cuff: BRONZE, shoe: '#7a4a22', leg: SKIN, arm: SKIN,
  torso(g, cx, cy) {
    g.fillStyle = shade(BLUE, .8); for (let i = -4; i <= 4; i++) { g.fillRect(cx + i * 24 - 3, cy - 40, 6, 200); }
    g.fillStyle = '#f4ead2'; g.fillRect(cx - 130, cy + 78, 260, 34); meander(g, cx - 128, cy + 86, 256, BLUE);
    g.strokeStyle = '#6b3d1c'; g.lineWidth = 26; g.beginPath(); g.moveTo(cx - 95, cy - 120); g.lineTo(cx + 95, cy + 60); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 95, cy - 136); g.lineTo(cx + 95, cy + 44); g.moveTo(cx - 95, cy - 104); g.lineTo(cx + 95, cy + 76); g.stroke();
    g.fillStyle = BRONZE; [[-50, -73], [0, -26], [50, 21]].forEach(([x, y]) => { g.beginPath(); g.arc(cx + x, cy + y, 7, 0, 7); g.fill(); });
    // rope belt
    g.fillStyle = '#d8b26a'; g.fillRect(cx - 130, cy + 30, 260, 26); g.strokeStyle = '#8a6a30'; g.lineWidth = 3; for (let x = -130; x < 130; x += 14) { g.beginPath(); g.moveTo(cx + x, cy + 30); g.lineTo(cx + x + 12, cy + 56); g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(cx - 130, cy + 30, 260, 26);
  },
  overTorso(g, cx, cy, t) {
    // knot tails + anchor pendant
    g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 40, cy + 45); g.lineTo(cx - 52, cy + 95 + Math.sin(t * 4) * 4); g.moveTo(cx - 34, cy + 45); g.lineTo(cx - 28, cy + 98); g.stroke();
    g.strokeStyle = '#d8b26a'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 40, cy + 45); g.lineTo(cx - 52, cy + 95 + Math.sin(t * 4) * 4); g.moveTo(cx - 34, cy + 45); g.lineTo(cx - 28, cy + 98); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 40, cy - 112); g.quadraticCurveTo(cx, cy - 70, cx + 40, cy - 112); g.stroke();
    g.fillStyle = BRONZE; g.strokeStyle = INK; g.lineWidth = 4; const ax = cx, ay = cy - 66;
    g.beginPath(); g.arc(ax, ay - 8, 7, 0, 7); g.fill(); g.stroke(); g.fillRect(ax - 3, ay, 6, 30); g.strokeRect(ax - 3, ay, 6, 30); g.beginPath(); g.arc(ax, ay + 18, 16, .2, Math.PI - .2); g.stroke();
  },
  back(g, cx, t) { // short red cape flutter
    g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 80, 600); g.lineTo(cx + 80, 600);
    g.quadraticCurveTo(cx + 150 + Math.sin(t * 5) * 12, 720, cx + 120 + Math.sin(t * 6) * 16, 820); g.lineTo(cx + 30, 800 + Math.sin(t * 7) * 8); g.lineTo(cx - 50, 830); g.quadraticCurveTo(cx - 120, 720, cx - 80, 600); g.fill(); g.stroke();
  },
  foot(g, x, y, s) { g.strokeStyle = '#7a4a22'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 3; i++) { g.moveTo(x - 10 - s * 8, y - 20 - i * 16); g.lineTo(x + 10 - s * 8, y - 12 - i * 16); } g.stroke(); },
  head(g, hx, hy, t, st) {
    // red headband with flying tails + bronze-trim felt pilos cap
    g.fillStyle = '#9b6a3a'; g.strokeStyle = INK; g.lineWidth = 7;
    g.beginPath(); g.moveTo(hx - 112, hy - 82); g.quadraticCurveTo(hx - 80, hy - 230, hx + 14, hy - 252); g.quadraticCurveTo(hx + 96, hy - 226, hx + 112, hy - 82); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = shade('#9b6a3a', .7); g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(hx - 70 + i * 34, hy - 100); g.quadraticCurveTo(hx - 30 + i * 14, hy - 170, hx + 10, hy - 240); g.stroke(); }
    g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 120, hy - 70); g.quadraticCurveTo(hx, hy - 110, hx + 120, hy - 70); g.lineTo(hx + 118, hy - 40); g.quadraticCurveTo(hx, hy - 80, hx - 120, hy - 40); g.closePath(); g.fill(); g.stroke();
    const w = Math.sin(t * 6) * 10; g.beginPath(); g.moveTo(hx + 112, hy - 62); g.quadraticCurveTo(hx + 170, hy - 70 + w, hx + 200, hy - 30 + w); g.lineTo(hx + 178, hy - 20 + w); g.quadraticCurveTo(hx + 150, hy - 46, hx + 112, hy - 44); g.fill(); g.stroke();
    g.fillStyle = BRONZE; [-70, -20, 30, 80].forEach(x => { g.beginPath(); g.arc(hx + x, hy - 70 - (1 - Math.abs(x) / 120) * 18, 6, 0, 7); g.fill(); });
  },
  prop(g, x, y, a, t, st) {
    if (st.item === 'wax') { g.fillStyle = '#ffe58a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 30, y + 10); g.bezierCurveTo(x - 40, y - 40, x + 30, y - 46, x + 34, y + 4); g.bezierCurveTo(x + 36, y + 30, x - 20, y + 36, x - 30, y + 10); g.fill(); g.stroke(); g.fillStyle = '#fff6c8'; g.beginPath(); g.ellipse(x - 6, y - 16, 10, 6, -.4, 0, 7); g.fill(); }
  },
};
const waxEars = (g, hx, hy) => { [-1, 1].forEach(s => { g.fillStyle = '#ffe58a'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(hx + s * 122, hy + 20, 26, 30, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff6c8'; g.beginPath(); g.ellipse(hx + s * 118, hy + 10, 8, 6, 0, 0, 7); g.fill(); }); };

// ---- sets ----
const NOTE = noteTex();
function seaWorld(scene, o = {}) {
  sky(scene, o.top || '#3a4a9c', o.mid || '#f0916a', o.bot || '#ffd6a0', { fog: [o.fogc || 0xf6c39a, 60, 700] });
  lights(scene, { sky: 0xfff0e0, ground: 0x6a7fb0, sun: 0xffd6a8, sunPos: [-10, 12, -6], sunI: 2.0, hemi: 1.5 });
  const wt = TX.water('#2b86cf', [90, 90], '#cdeeff');
  const sea = M(new THREE.PlaneGeometry(1800, 1800), toon(0xffffff, { map: wt }), 0); sea.rotation.x = -Math.PI / 2; scene.add(sea);
  sea.userData.update = (t) => { wt.offset.set(t * .01, t * .025); };
  const sun = glow(scene, -160, 60, -600, 260, '#ffe2a0', .9);
  const sd = M(new THREE.SphereGeometry(26, 24, 16), basic(0xfff1c8, { fog: false }), 0); sd.position.set(-160, 60, -640); scene.add(sd);
  for (let i = 0; i < 9; i++) cloud(scene, R(-260, 260), R(40, 120), R(-650, -250), R(4, 8), i % 2 ? 0xffe2d0 : 0xfff4ea);
  return sea;
}
function sirenIsle(scene, x, z, s = 1, glowOn = true) {
  const g = new THREE.Group(); scene.add(g);
  for (let i = 0; i < 7; i++) rock(g, R(-6, 6), R(0, 3), R(-4, 4), R(2.5, 5.5), '#5b5560');
  rock(g, 0, 6, 0, 4.5, '#5b5560'); rock(g, 2, 9, -1, 2.6, '#6b6470');
  // tiny siren silhouettes on top: glowing teardrop figures
  if (glowOn) { [[-3, 9], [2.5, 12], [5, 8]].forEach(([x, y]) => glow(g, x, y, 1, 9, '#ffcf5a', .7)); }
  at(g, x, 0, z, 0, s); return g;
}
function ship(scene, o = {}) {
  const g = new THREE.Group(); scene.add(g);
  const wood = '#8b5a2e';
  const deck = M(new THREE.BoxGeometry(7, .4, 18), toon(0xffffff, { map: TX.planks('#a7743f', [2, 5]) }), .03); deck.position.y = 1; g.add(deck);
  const hull = M(new THREE.BoxGeometry(7.4, 2.2, 18.4), toon(0xffffff, { map: TX.planks('#6b4020', [3, 1.5]) }), .04); hull.position.y = -.1; g.add(hull);
  // painted eye on bow + stripe
  const stripe = M(new THREE.BoxGeometry(7.5, .25, 18.5), '#b8342c', .02); stripe.position.y = .55; g.add(stripe);
  [-1, 1].forEach(s => {
    const rail = M(new THREE.BoxGeometry(.25, .25, 18), toon(wood), .03); rail.position.set(s * 3.5, 2.2, 0); g.add(rail);
    for (let z = -8.5; z <= 8.5; z += 1.7) { const p = M(new THREE.CylinderGeometry(.08, .08, 1, 8), wood, .02); p.position.set(s * 3.5, 1.7, z); g.add(p); }
    for (let z = -6; z <= 6; z += 2.4) { shield(g, s * 3.75, 1.5, z, s * Math.PI / 2, 1.1, z % 4.8 ? '#c99a3a' : '#d8c08a', z % 4.8 ? '#9e2b25' : '#2c4f8e'); }
    for (let z = -7; z <= 7; z += 2.8) { const oar = M(new THREE.CylinderGeometry(.06, .06, 6, 6), '#c49a62', .02); oar.rotation.z = s * 1.25; oar.position.set(s * 5.8, .2, z); g.add(oar); const bl = M(new THREE.BoxGeometry(.9, .08, .45), '#c49a62', .02); bl.position.set(s * 8.4, -.8, z); bl.rotation.z = s * 1.25; g.add(bl); }
  });
  // prow neck with swan-ish curl
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1, -9), new THREE.Vector3(0, 2.6, -10.5), new THREE.Vector3(0, 4.6, -11), new THREE.Vector3(0, 5.4, -10.2), new THREE.Vector3(0, 5, -9.6)]);
  const prow = M(new THREE.TubeGeometry(curve, 30, .38, 10), toon('#6b4020'), .04); g.add(prow);
  const eye = M(new THREE.SphereGeometry(.2, 10, 8), '#fff', .02); eye.position.set(.35, 5.15, -10.4); g.add(eye);
  // mast, yard, sail
  const mast = M(new THREE.CylinderGeometry(.22, .28, 12, 12), toon(wood), .04); mast.position.set(0, 7, -1); g.add(mast);
  const yard = M(new THREE.CylinderGeometry(.12, .12, 8, 8), toon(wood), .03); yard.rotation.z = Math.PI / 2; yard.position.set(0, 11.6, -1.2); g.add(yard);
  const stex = TX.stripes('#f4ead2', '#b8342c', 6, [1, 1]);
  const sg = new THREE.CylinderGeometry(9, 9, 5.5, 16, 4, true, -.45, .9);
  const sail = M(sg, toon(0xffffff, { map: stex, side: THREE.DoubleSide }), 0); sail.position.set(0, 8.8, 7.6); sail.rotation.y = Math.PI; g.add(sail);
  if (o.mastRope !== false) { const rp = M(new THREE.TorusGeometry(.5, .07, 6, 18), '#d8b26a', .015); rp.rotation.x = Math.PI / 2; rp.position.set(0, 3.4, -1); g.add(rp); }
  // cargo
  amphora(g, 2.2, 1.2, 3, 1); amphora(g, 2.7, 1.2, 4, .9); amphora(g, -2.5, 1.2, -4.5, 1.1); amphora(g, 2.4, 1.2, -6, 1);
  barrel(g, -2.3, 1.2, 4, 1); barrel(g, -2.6, 1.2, 5.3, .9); ropeCoil(g, 1.6, 1.25, -3, 1); ropeCoil(g, -1.8, 1.25, 1.5, .8);
  // stern ornament
  const st = M(new THREE.TorusGeometry(1, .3, 8, 16, Math.PI), toon('#6b4020'), .04); st.position.set(0, 2.5, 9.2); st.rotation.y = Math.PI / 2; g.add(st);
  return g;
}
function notes(scene, box, vel, n = 26, size = .8) { return particles(scene, n, { tex: NOTE, size, box, vel, jitter: .5 }); }

function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [] }; }
const E = 46.5;
const shots = [
  { t0: 0, t1: 4.08, name: 'hook deck', build() {
    const b = base(); seaWorld(b.scene); const sh = ship(b.scene); sirenIsle(b.scene, 30, -90, 1.4);
    notes(b.scene, [-4, 30, 2, 12, -80, 0], [-1, .2, 4], 30, 1.2);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 1.2, 2); b.heroes.push(h);
    const c = kf([[0, [0, 3.4, 5.2], [0, 2.9, 2]], [4.1, [3.5, 4.8, 12], [2, 3, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: t < 2.2 ? 'smug' : 'determined', talking: true, armR: .3 + Math.sin(t * 3) * .1, armL: .9, look: .6 }); sh.position.y = Math.sin(t * 1.2) * .15; sh.rotation.z = Math.sin(t * .9) * .02; h.mesh.position.y = 1.2 + sh.position.y; };
    return b; } },
  { t0: 4.08, t1: 8.36, name: 'mast no rope', build() {
    const b = base(); seaWorld(b.scene); const sh = ship(b.scene, { mastRope: false }); sirenIsle(b.scene, -40, -120, 1.5);
    // dangling cut rope pieces and a scroll of Odysseus tied (empty loop) on mast
    const rope = M(new THREE.TorusGeometry(.42, .08, 6, 20), '#d8b26a', .02); rope.position.set(0, 3.2, -1); rope.rotation.x = Math.PI / 2; b.scene.add(rope);
    const cut = M(new THREE.CylinderGeometry(.06, .06, 1.4, 6), '#d8b26a', .02); cut.position.set(.5, 2.4, -.6); cut.rotation.z = .3; b.scene.add(cut);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.6, 1.2, .4); b.heroes.push(h);
    const c = kf([[0, [-4.5, 3.5, 5], [0, 3.6, -1]], [2.4, [-2, 4.2, 6.5], [.8, 3, -.5]], [4.3, [3, 3.6, 6], [1, 2.8, -.5]]]);
    b.update = (t) => { c(b.camera, t); const shrug = t > 2.6; h.pose({ expr: shrug ? 'happy' : 'smug', talking: true, armL: shrug ? 2.1 : .3, armR: shrug ? 2.1 : .5, look: -.7 }); sh.position.y = Math.sin(t * 1.2) * .15; };
    return b; } },
  { t0: 8.36, t1: 12.35, name: 'feet walk', build() {
    const b = base(); seaWorld(b.scene); ship(b.scene); sirenIsle(b.scene, -60, -70, 1.5);
    notes(b.scene, [-60, 6, 2, 10, -70, 6], [6, 0, 7], 40, 1.1);
    glow(b.scene, -60, 10, -70, 40, '#ffcf5a', .6);
    const h = new Hero(b.scene, cos, 3.2); b.heroes.push(h); b.scene.add(h.mesh);
    b.update = (t) => { const z = 2.5 - t * 1.0, x = -t * .45; h.mesh.position.set(x, 1.2, z); b.camera.position.set(x + 4.2 - t * .3, 3.3, z + 5.2 - t * .25); b.camera.lookAt(x - .3, 2.6, z - .5); const hit = t > .7; h.pose({ expr: hit ? 'shock' : 'smug', talking: true, walk: hit ? 1 : 0, armL: hit ? 1.4 : .3, armR: hit ? 1.4 : .3, look: -1, lean: hit ? -.08 : 0 }); };
    return b; } },
  { t0: 12.35, t1: 17.2, name: 'song is your voice', build() {
    const b = base(); seaWorld(b.scene, { top: '#2b2f6e', mid: '#c56a7a', bot: '#f6b08a' }); const isle = sirenIsle(b.scene, 0, -40, 1.2);
    const big = glow(b.scene, 0, 12, -36, 30, '#ffd76a', .7);
    notes(b.scene, [-10, 10, 3, 16, -36, 6], [0, .3, 6], 40, 1.2);
    // ripples of sound: glowing rings
    const rings = []; for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(3, .12, 8, 48), basic(0xffe38a, { transparent: true })); r.position.set(0, 12, -36); b.scene.add(r); rings.push(r); }
    const sh = ship(b.scene); sh.position.set(-1, 0, 18);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.8, 1.2, 12); b.heroes.push(h);
    const c = kf([[0, [2.6, 4.3, 17.5], [.5, 4.5, -40]], [4.9, [2.4, 4.7, 16.2], [0, 6.5, -40]]]);
    b.update = (t) => { c(b.camera, t); rings.forEach((r, i) => { const u = ((t * .5 + i / 4) % 1); r.scale.setScalar(1 + u * 5); r.material.opacity = (1 - u) * .8; r.lookAt(b.camera.position); }); big.material.opacity = .55 + .2 * Math.sin(t * 4); h.pose({ expr: t < 2 ? 'worried' : 'shock', talking: true, armL: .4, armR: .4, look: -.5, lookY: -.6 }); };
    return b; } },
  { t0: 17.2, t1: 22.95, name: 'knows everything', build() {
    const b = base(); seaWorld(b.scene, { top: '#221d55', mid: '#a456a0', bot: '#f2a07a' }); ship(b.scene); sirenIsle(b.scene, 25, -70, 1.3);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 1.2, 1); b.heroes.push(h);
    // orbiting glowing secrets: scrolls, keys, question marks
    const icons = ['?', '!', '★', '?', '∞', '?'].map((s, i) => { const bb = new Bill(b.scene, 160, 160, 1.1, (g) => { g.font = '700 120px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 16; g.strokeStyle = INK; g.strokeText(s, 80, 86); g.fillStyle = '#ffd23f'; g.fillText(s, 80, 86); }, { center: true }); b.bills.push(bb); return bb; });
    const gl = glow(b.scene, 0, 3.6, 1, 7, '#ffd76a', .45);
    particles(b.scene, 60, { tex: dotTex('#ffe9a0'), size: .25, box: [-4, 4, 1.5, 7, -3, 4], vel: [0, .3, 0], add: true });
    const c = kf([[0, [0, 3.2, 6.2], [0, 3, 1]], [3, [-2.5, 3.8, 5.6], [0, 3.1, 1]], [5.8, [1.5, 4.4, 4.8], [0, 3.2, 1]]]);
    b.update = (t) => { c(b.camera, t); icons.forEach((ic, i) => { const a = t * .9 + i / icons.length * Math.PI * 2; ic.mesh.position.set(Math.cos(a) * 2.4, 3.3 + Math.sin(a * 2) * .6, 1 + Math.sin(a) * 2.4); }); h.pose({ expr: 'dreamy', talking: true, armL: 1.2 + Math.sin(t * 2) * .2, armR: 1.2 + Math.cos(t * 2) * .2, lookY: -.5 }); };
    return b; } },
  { t0: 22.95, t1: 24.95, name: 'climb rail', build() {
    const b = base({ fov: 55 }); seaWorld(b.scene, { top: '#221d55', mid: '#b45a8a', bot: '#f2a07a' }); ship(b.scene); sirenIsle(b.scene, 40, -40, 1.2);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 3.5, 2.35, -1); b.heroes.push(h);
    const c = kf([[0, [1, 1.6, 3.5], [3.5, 4.2, -1]], [2, [.2, 1.4, 2.6], [3.5, 4.8, -1.2]]]);
    b.update = (t) => { c(b.camera, t); const u = ss(0, .6, t); h.mesh.position.y = lerp(1.2, 2.35, u); h.pose({ expr: 'dreamy', talking: true, armL: 2.6, armR: 2.4 + Math.sin(t * 5) * .2, lookY: -.8, lean: Math.sin(t * 3) * .05 }); };
    return b; } },
  { t0: 24.95, t1: 28.25, name: 'rocks of bones', build() {
    const b = base(); seaWorld(b.scene, { top: '#1c1a44', mid: '#7a4a80', bot: '#d98a70' });
    for (let i = 0; i < 10; i++) rock(b.scene, R(-9, 9), R(-1, 1.5), R(-14, 2), R(1.6, 3.6), '#4f4a55');
    const bones = [];
    for (let i = 0; i < 26; i++) bones.push(bone(b.scene, R(-6, 6), R(1.2, 3.5), R(-8, 1), R(.8, 1.4), R(0, 6), R(-.6, .6)));
    for (let i = 0; i < 9; i++) skull(b.scene, R(-5, 5), R(1.8, 3.8), R(-7, 1), R(.8, 1.2));
    for (let i = 0; i < 4; i++) greekHelmet(b.scene, R(-5, 5), R(2, 3.4), R(-6, 0), 1, R(0, 6));
    for (let i = 0; i < 3; i++) shield(b.scene, R(-5, 5), R(1.6, 2.6), R(-6, 0), R(0, 3), 1.2, '#8a6a2e', '#5e2a22');
    particles(b.scene, 80, { tex: dotTex('#ffffff'), size: .3, box: [-9, 9, .1, 1.2, -12, 3], vel: [0, .4, 0], jitter: .3, opacity: .9 });
    const c = kf([[0, [0, 9, 10], [0, 2, -3]], [3.3, [2, 5, 5.5], [-.5, 2.4, -3]]]);
    b.update = (t) => { c(b.camera, t); };
    return b; } },
  { t0: 28.25, t1: 31.75, name: 'old sailors', build() {
    const b = base(); seaWorld(b.scene, { top: '#1c1a44', mid: '#7a4a80', bot: '#d98a70' }); ship(b.scene);
    for (let i = 0; i < 8; i++) rock(b.scene, R(8, 16), R(-1, 2), R(-12, 6), R(1.8, 3.5), '#4f4a55');
    for (let i = 0; i < 14; i++) bone(b.scene, R(8, 13), R(1.6, 3.6), R(-8, 4), 1.2, R(0, 6), R(-.5, .5));
    for (let i = 0; i < 5; i++) skull(b.scene, R(8, 12), R(2.2, 3.8), R(-6, 3), 1.1, -1.2);
    for (let i = 0; i < 3; i++) greekHelmet(b.scene, R(8, 12), R(2, 3.5), R(-6, 3), 1.1, R(0, 6));
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 2.6, 1.2, 1); b.heroes.push(h);
    const c = kf([[0, [-1.5, 3.4, 6], [3, 3, 0]], [3.5, [-.6, 3.2, 4.6], [3.4, 3, -.5]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'shock', talking: true, armL: .2, armR: .2, look: 1, lean: -.06 }); };
    return b; } },
  { t0: 31.75, t1: 36.1, name: 'grab wax', build() {
    const b = base(); seaWorld(b.scene, { top: '#1c1a44', mid: '#8a4a80', bot: '#e99a70' }); ship(b.scene);
    const bar = barrel(b.scene, -1.4, 1.2, .2, 1);
    const can = lathe([[0, 0], [.22, 0], [.2, .7], [0, .72]], '#fff1c2', .02); can.position.set(-1.4, 2.1, .2); b.scene.add(can);
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), transparent: true, depthWrite: false })); fl.position.set(-1.4, 3.05, .2); fl.scale.set(.3, .55, 1); b.scene.add(fl);
    glow(b.scene, -1.4, 3, .2, 3, '#ffae42', .6);
    const drip = M(new THREE.SphereGeometry(.18, 10, 8), '#ffe58a', .02); drip.position.set(-1.25, 2.12, .35); b.scene.add(drip);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .4, 1.2, .5); b.heroes.push(h);
    const c = kf([[0, [3, 3.2, 6.5], [-.4, 2.6, 0]], [4.4, [.8, 2.9, 4.6], [-.2, 2.8, .3]]]);
    b.update = (t) => { c(b.camera, t); fl.scale.set(.3, .55 * (1 + Math.sin(t * 14) * .08), 1); const got = t > 2.6; h.pose({ expr: got ? 'determined' : 'worried', talking: true, item: got ? 'wax' : null, armR: got ? 1.6 : .8, armL: .3, look: -1 }); };
    return b; } },
  { t0: 36.1, t1: 39.2, name: 'ears silent', build() {
    const b = base({ fov: 52 }); seaWorld(b.scene, { top: '#2a2a5a', mid: '#9a6a90', bot: '#e9b090' }); ship(b.scene);
    const nt = notes(b.scene, [-6, 6, 2, 8, -6, 2], [0, 0, 0], 26, .9);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 1.2, 1.2); b.heroes.push(h);
    const c = kf([[0, [0, 3.6, 5.4], [0, 3.4, 1.2]], [3.1, [-.4, 3.7, 4.4], [0, 3.5, 1.2]]]);
    b.update = (t) => { c(b.camera, t); const st = t > 1.0; nt.material.opacity = 1 - ss(1.6, 2.4, t); h.pose({ expr: st ? 'squeeze' : 'determined', talking: true, armL: st ? 2.6 : 1.6, armR: st ? 2.6 : 1.6, overlay: st ? waxEars : null, prop: false }); };
    return b; } },
  { t0: 39.2, t1: 43.05, name: 'sail past alive', build() {
    const b = base(); seaWorld(b.scene, { top: '#3a4a9c', mid: '#f0916a', bot: '#ffd6a0' }); const sh = ship(b.scene); sirenIsle(b.scene, 16, -10, .8, false);
    for (let i = 0; i < 6; i++) bone(b.scene, R(13, 19), R(3, 6), R(-12, -6), 1.5, R(0, 6), R(-.5, .5));
    const h = new Hero(b.scene, cos, 3.2); b.heroes.push(h); b.scene.add(h.mesh);
    particles(b.scene, 60, { tex: dotTex('#ffffff'), size: .35, box: [-5, 5, .1, 1, -10, 10], vel: [0, 0, 4], jitter: .2 });
    const c = kf([[0, [-7, 6, 9], [0, 2.6, 0]], [3.9, [-4.5, 4.4, -2.5], [0, 3, -8]]]);
    b.update = (t) => { c(b.camera, t); sh.position.z = -t * 2.2; h.mesh.position.set(0, 1.2, sh.position.z + 1); const yay = t > 1.9; h.pose({ expr: yay ? 'happy' : 'squeeze', talking: true, armL: yay ? 2.7 : 2.6, armR: yay ? 2.7 : 2.6, overlay: waxEars }); };
    return b; } },
  { t0: 43.05, t1: E, name: 'never know', build() {
    const b = base(); seaWorld(b.scene, { top: '#2b2f6e', mid: '#e07a6a', bot: '#ffc890' }); ship(b.scene); sirenIsle(b.scene, -14, 60, 1.2);
    const q = new Bill(b.scene, 200, 240, 6, (g) => { g.font = '700 220px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 22; g.strokeStyle = INK; g.strokeText('?', 100, 130); g.fillStyle = '#ffd23f'; g.fillText('?', 100, 130); }, { center: true }); b.bills.push(q); q.mesh.position.set(-14, 18, 60);
    glow(b.scene, -14, 14, 58, 30, '#ffcf5a', .45);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 1.2, 6); b.heroes.push(h);
    const c = kf([[0, [1.4, 3.3, 2.2], [-.4, 3, 8]], [3.5, [2.2, 3.8, 1.0], [-2.4, 4.2, 12]]]);
    b.update = (t) => { c(b.camera, t); q.mat.opacity = 1; q.mesh.scale.setScalar(1 + Math.sin(t * 3) * .05); h.pose({ expr: t > 1.4 ? 'sad' : 'worried', talking: true, armL: .2, armR: .2, look: -.5, overlay: waxEars }); };
    return b; } },
];
buildFilm(shots, E);
FILM.post = null;
ready();
