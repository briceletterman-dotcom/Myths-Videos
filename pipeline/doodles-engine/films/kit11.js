// kit11.js: shared V11-style helpers, copied unchanged from films/thor11.js (the approved reference) so new films stay identical in look.
import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H } from '../engine.js';
import { plate, tintBills } from '../engine.js';
let PL = {}; export function setPlates(p) { PL = p; }
export function textBurst(g, w, h, t, txt, col = '#ffd23f', rot = -.12) {
  const pop = 1 + .25 * (1 - ss(0, .2, t)); g.save(); g.translate(w / 2, h / 2); g.rotate(rot + Math.sin(t * 6) * .03); g.scale(pop, pop);
  g.font = '700 120px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = INK; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
}
export function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [], t: 0 }; }
// a shot on a painted plate: k = plate key, keys = camera keyframes, tint = light colour for characters
export function P(b, k, keys, o = {}) { const A = keys[0], Z = keys[keys.length - 1]; const mid = (i) => A[i].map((v, j) => (v + Z[i][j]) / 2); b.plate = plate(b.scene, PL[k], o.from === 'start' ? A[1] : mid(1), o.from === 'start' ? A[2] : mid(2), { d: o.d ?? 22, margin: o.margin ?? 1.8, fov: o.fov || 50, dy: o.dy || 0, dx: o.dx || 0, blur: o.blur || 0 }); return kf(keys); }
export function finish(b, tint) { tintBills([...b.heroes, ...b.bills], tint); }
// ---------- v6 depth layers: near-camera foreground props (parallax + soft focus) and floating motes ----------
export const FGDRAW = {
  pillar: [360, 1600, (g, w, h) => { const gr = g.createLinearGradient(30, 0, w - 30, 0); gr.addColorStop(0, '#4a2c16'); gr.addColorStop(.35, '#a4703f'); gr.addColorStop(.6, '#8a5a30'); gr.addColorStop(1, '#3c2210'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.rect(30, -10, w - 60, h + 20); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(40,20,8,.55)'; g.lineWidth = 5; for (let y = 40; y < h; y += 70) { g.beginPath(); g.moveTo(60, y); g.bezierCurveTo(140, y + 30, 220, y - 30, w - 60, y + 10); g.stroke(); }
    [220, 760, 1300].forEach(y => { g.fillStyle = '#5f6a74'; g.fillRect(24, y, w - 48, 60); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(24, y, w - 48, 60); g.fillStyle = '#c9d1d8'; for (let x = 60; x < w - 40; x += 70) { g.beginPath(); g.arc(x, y + 30, 9, 0, 7); g.fill(); } }); }],
  marble: [360, 1600, (g, w, h) => { const gr = g.createLinearGradient(30, 0, w - 30, 0); gr.addColorStop(0, '#8d93a6'); gr.addColorStop(.4, '#f4f1ea'); gr.addColorStop(.7, '#d9d6cf'); gr.addColorStop(1, '#7d8396'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.rect(40, -10, w - 80, h + 20); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(120,120,140,.45)'; g.lineWidth = 6; for (let x = 90; x < w - 60; x += 55) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    [300, 1100].forEach(y => { g.fillStyle = '#f2c14e'; g.fillRect(28, y, w - 56, 70); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(28, y, w - 56, 70); g.fillStyle = '#3a64b8'; g.beginPath(); g.arc(w / 2, y + 35, 18, 0, 7); g.fill(); g.stroke(); }); }],
  icepillar: [360, 1600, (g, w, h) => { const gr = g.createLinearGradient(30, 0, w - 30, 0); gr.addColorStop(0, '#1f2b45'); gr.addColorStop(.4, '#6f87a8'); gr.addColorStop(.7, '#50668a'); gr.addColorStop(1, '#18213a'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.rect(30, -10, w - 60, h + 20); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(14,20,36,.6)'; g.lineWidth = 6; for (let y = 0; y < h; y += 150) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y + 12); g.stroke(); }
    g.fillStyle = '#e6f3ff'; g.strokeStyle = INK; g.lineWidth = 6; for (let x = 50; x < w - 50; x += 60) { g.beginPath(); g.moveTo(x, 260); g.lineTo(x + 26, 260); g.lineTo(x + 13, 330 + (x % 3) * 25); g.closePath(); g.fill(); g.stroke(); } }],
  banner: [420, 1300, (g, w, h) => { g.fillStyle = '#3a2412'; g.fillRect(0, 20, w, 34); g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(0, 20, w, 34); g.fillStyle = '#b3262a'; g.beginPath(); g.moveTo(40, 54); g.lineTo(w - 40, 54); g.lineTo(w - 40, h - 160); g.lineTo(w / 2, h - 40); g.lineTo(40, h - 160); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#f2c14e'; g.lineWidth = 14; g.beginPath(); g.moveTo(70, 80); g.lineTo(w - 70, 80); g.lineTo(w - 70, h - 180); g.lineTo(w / 2, h - 80); g.lineTo(70, h - 180); g.closePath(); g.stroke();
    g.save(); g.translate(w / 2, h * .45); g.strokeStyle = '#f2c14e'; g.lineWidth = 16; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(0, (k - 1) * 120, 80, 50, k * .5, 0, 7); g.stroke(); } g.restore(); }],
  candles: [520, 900, (g, w, h, t) => { g.strokeStyle = INK; g.lineWidth = 10; g.fillStyle = '#2b2b31'; g.beginPath(); g.moveTo(w / 2 - 20, 360); g.lineTo(w / 2 + 20, 360); g.lineTo(w / 2 + 70, h - 10); g.lineTo(w / 2 - 70, h - 10); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.roundRect(70, 320, w - 140, 44, 20); g.fill(); g.stroke();
    [[130, 210], [w / 2, 160], [w - 130, 210]].forEach(([x, top], i) => { g.fillStyle = '#f4ead0'; g.beginPath(); g.roundRect(x - 28, top, 56, 320 - top, 10); g.fill(); g.stroke(); const f = 1 + .12 * Math.sin((t || 0) * 13 + i * 2); const gl = g.createRadialGradient(x, top - 40, 0, x, top - 40, 120); gl.addColorStop(0, 'rgba(255,210,120,.75)'); gl.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = gl; g.fillRect(x - 120, top - 160, 240, 240);
      g.fillStyle = '#ffb030'; g.beginPath(); g.ellipse(x, top - 34 * f, 20, 38 * f, 0, 0, 7); g.fill(); g.fillStyle = '#fff3b0'; g.beginPath(); g.ellipse(x, top - 26 * f, 9, 20 * f, 0, 0, 7); g.fill(); }); }],
  brazier: [560, 800, (g, w, h, t) => { g.strokeStyle = INK; g.lineWidth = 10; g.fillStyle = '#f2c14e'; g.beginPath(); g.moveTo(60, 330); g.lineTo(w - 60, 330); g.lineTo(w - 150, 470); g.lineTo(150, 470); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.roundRect(w / 2 - 40, 470, 80, h - 520, 10); g.fill(); g.stroke(); g.beginPath(); g.roundRect(w / 2 - 130, h - 60, 260, 50, 14); g.fill(); g.stroke();
    const f = 1 + .1 * Math.sin((t || 0) * 11); const gl = g.createRadialGradient(w / 2, 260, 0, w / 2, 260, 260); gl.addColorStop(0, 'rgba(255,200,90,.7)'); gl.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = gl; g.fillRect(0, 0, w, 560);
    g.fillStyle = '#ff8a1e'; g.beginPath(); g.moveTo(110, 330); g.quadraticCurveTo(w / 2 - 60, 120 * f, w / 2, 40 / f); g.quadraticCurveTo(w / 2 + 60, 120 * f, w - 110, 330); g.closePath(); g.fill(); g.fillStyle = '#ffe27a'; g.beginPath(); g.moveTo(190, 330); g.quadraticCurveTo(w / 2, 170 * f, w - 190, 330); g.closePath(); g.fill(); }],
};
export function fg(b, kind, x, y, z, h, blur = 7, o = {}) {
  const [cw, ch, draw] = FGDRAW[kind];
  const bl = new Bill(b.scene, cw, ch, h, (g, w, hh, t) => { const px = typeof blur === 'function' ? blur(t) : blur; g.filter = px > .3 ? `blur(${px}px)` : 'none'; draw(g, w, hh, t); g.filter = 'none'; }, { center: !!o.center, order: 5, depthWrite: false });
  at(bl.mesh, x, y, z); bl.isFg = true; b.bills.push(bl); if (o.anim) (b.fgAnim = b.fgAnim || []).push(bl); return bl;
}

// place a foreground prop relative to the shot's opening camera so it frames the edge of the picture
export function fgRel(b, c, kind, side, dist, vis, h, blur = 7, o = {}) {
  const cam = b.camera.clone(); c(cam, o.at || 0); cam.updateMatrixWorld();
  const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd); const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
  const p = cam.position.clone().addScaledVector(fwd, dist); const halfH = Math.tan(cam.fov / 2 * Math.PI / 180) * dist, halfW = halfH * (9 / 16);
  const [cw, ch] = FGDRAW[kind]; const pw = h * cw / ch;
  p.addScaledVector(right, side * (halfW - vis * 2 * halfW + pw / 2));
  let y = 0; if (o.reach != null) y = p.y - halfH + o.reach * 2 * halfH - h; else if (o.hang != null) y = p.y + halfH - h * o.hang; else if (o.y != null) y = o.y;
  return fg(b, kind, p.x, y, p.z, h, blur, o);
}

// ---------- v7 grounding + lighting ----------
export const SHADOW_TEX = ctex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 62); gr.addColorStop(0, 'rgba(0,0,0,.95)'); gr.addColorStop(.5, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
export function softShadow(scene, r, op) { const geo = new THREE.PlaneGeometry(r * 2.6, r * 1.3); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: SHADOW_TEX, transparent: true, opacity: op, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; scene.add(m); return m; }
const BEAM_TEX = ctex(128, 512, (g) => { const v = g.createLinearGradient(0, 0, 0, 512); v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 128, 512); g.globalCompositeOperation = 'destination-in'; const hgr = g.createLinearGradient(0, 0, 128, 0); hgr.addColorStop(0, 'rgba(0,0,0,0)'); hgr.addColorStop(.5, 'rgba(0,0,0,1)'); hgr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = hgr; g.fillRect(0, 0, 128, 512); });
export function shafts(b, c, color, n = 3, dist = 7, op = .16) {
  const cam = b.camera.clone(); c(cam, 0); cam.updateMatrixWorld(); const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd); const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
  const halfW = Math.tan(cam.fov / 2 * Math.PI / 180) * dist * 9 / 16;
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.9 + i * .25, 11), new THREE.MeshBasicMaterial({ map: BEAM_TEX, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })); const p = cam.position.clone().addScaledVector(fwd, dist + i * .8).addScaledVector(right, (-.7 + i * .7) * halfW); m.position.set(p.x, 4.2, p.z); m.lookAt(cam.position.x, 4.2, cam.position.z); m.rotateZ(.38); m.renderOrder = 3; b.scene.add(m); const ph = i * 1.7; m.userData.update = (t) => { m.material.opacity = op * (.75 + .25 * Math.sin(t * .9 + ph)); }; }
}
// shadows under everyone + firelight flicker on the characters (tint pulses with the fire)
export function ground(b, tint, flick) {
  b.heroes.forEach(h => { h.shadow.material.map = SHADOW_TEX; h.shadow.material.opacity = .9; h.shadow.material.needsUpdate = true; h.shadow.geometry = new THREE.PlaneGeometry(1.9, 1.0); });
  b.bills.filter(x => x.isGiant).forEach(x => { const sh = softShadow(b.scene, x.wH * .2, .85); sh.position.set(x.mesh.position.x, .02, x.mesh.position.z); });
  if (flick) { const base = new THREE.Color(tint); const o = new THREE.Object3D(); b.scene.add(o); o.userData.update = (t) => { const k = 1 + flick * (Math.sin(t * 9.1) * .5 + Math.sin(t * 13.7 + 1) * .3 + Math.sin(t * 23.3 + 2) * .2); const col = base.clone().multiplyScalar(k); [...b.heroes, ...b.bills].forEach(x => { if (x.mat && !x.isFg) x.mat.color.copy(col); }); }; }
}
export function animFg(b, t) { (b.fgAnim || []).forEach(x => x.redraw(t)); }
export const MOTE = { embers: [0xffa040, .075, [0, .35, 0], .95, 60], dust: [0xfff0c8, .05, [.04, .06, 0], .55, 110], sparkle: [0xfff6b0, .06, [0, .12, 0], .8, 80], frost: [0xd6ecff, .055, [.03, -.12, 0], .7, 110] };
export function motes(b, kind, box) { const [color, size, vel, op, n] = MOTE[kind]; particles(b.scene, n, { box, color, size, vel, add: true, opacity: op, jitter: .15 }); }
// rack focus: a blurred copy of the plate fades over the sharp one
export function rackPlate(b, k, keys, o = {}) { const A = keys[0], Z = keys[keys.length - 1]; const mid = (i) => A[i].map((v, j) => (v + Z[i][j]) / 2);
  const po = { d: o.d ?? 22, margin: o.margin ?? 1.8, fov: o.fov || 50 };
  plate(b.scene, PL[k], mid(1), mid(2), po); const soft = plate(b.scene, PL[k], mid(1), mid(2), { ...po, blur: 10 }); soft.renderOrder = -9; soft.material.transparent = true; soft.position.add(new THREE.Vector3().subVectors(new THREE.Vector3(...mid(1)), soft.position).multiplyScalar(.002));
  return { cam: kf(keys), soft: (a) => { soft.material.opacity = a; } }; }

export const WARM = 0xfff0de, COOL = 0xeef2ff, SUN = 0xffe6cc, DAY = 0xffffff;

// extra soft foreground kinds for the new sets
Object.assign(FGDRAW, {
  rock: [600, 700, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#7a5a3e'); gr.addColorStop(1, '#3a2618'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(20, h); g.quadraticCurveTo(10, 260, 150, 140); g.quadraticCurveTo(300, 20, 450, 120); g.quadraticCurveTo(590, 230, 580, h); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = 'rgba(30,18,8,.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(160, 260); g.quadraticCurveTo(260, 330, 240, 480); g.stroke(); g.beginPath(); g.moveTo(400, 220); g.quadraticCurveTo(360, 340, 430, 520); g.stroke(); }],
  amphora: [360, 700, (g, w, h) => { g.fillStyle = '#c0622e'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(140, 60); g.lineTo(220, 60); g.lineTo(215, 130); g.quadraticCurveTo(350, 230, 300, 470); g.quadraticCurveTo(260, 640, 180, 680); g.quadraticCurveTo(100, 640, 60, 470); g.quadraticCurveTo(10, 230, 145, 130); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#1e1410'; g.fillRect(52, 300, 256, 26); g.fillRect(64, 400, 232, 16); g.strokeStyle = '#1e1410'; g.lineWidth = 6; for (let x = 80; x < 290; x += 34) { g.beginPath(); g.moveTo(x, 345); g.lineTo(x + 17, 375); g.lineTo(x + 34, 345); g.stroke(); } }],
  lantern: [360, 900, (g, w, h, t) => { g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, 300); g.stroke(); const gl = g.createRadialGradient(w / 2, 560, 0, w / 2, 560, 200); gl.addColorStop(0, 'rgba(255,200,110,.6)'); gl.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = gl; g.fillRect(0, 340, w, 440);
    g.fillStyle = '#2a1a10'; g.fillRect(w / 2 - 70, 290, 140, 30); g.fillRect(w / 2 - 70, 800, 140, 30); g.strokeRect(w / 2 - 70, 290, 140, 30); g.strokeRect(w / 2 - 70, 800, 140, 30); g.fillStyle = '#f7d28a'; g.beginPath(); g.ellipse(w / 2, 560, 140, 250, 0, 0, 7); g.fill(); g.lineWidth = 9; g.stroke(); g.strokeStyle = 'rgba(150,80,30,.5)'; g.lineWidth = 5; for (let k = -3; k <= 3; k++) { g.beginPath(); g.ellipse(w / 2, 560 + k * 62, 140 * Math.cos(k / 4), 10, 0, 0, 7); g.stroke(); } g.fillStyle = '#c23b22'; g.beginPath(); g.arc(w / 2, 560, 50, 0, 7); g.fill(); }],
  leaves: [700, 700, (g, w, h) => { g.strokeStyle = INK; g.lineWidth = 8; g.strokeStyle = '#4a3020'; g.lineWidth = 22; g.beginPath(); g.moveTo(0, 120); g.quadraticCurveTo(300, 160, 620, 380); g.stroke(); for (let i = 0; i < 16; i++) { const u = i / 16, x = u * 600, y = 120 + u * u * 260; const s = i % 2 ? 1 : -1; g.save(); g.translate(x, y); g.rotate(s * .9 + u); g.fillStyle = i % 3 ? '#2f7a3a' : '#3f9a48'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(0, s * 55, 34, 70, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
    g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 5; [[200, 150], [450, 260]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y); g.lineTo(x + 20, y + 60); g.lineTo(x + 60, y + 60); g.lineTo(x + 40, y + 130); g.lineTo(x + 10, y + 130); g.lineTo(x + 30, y + 70); g.lineTo(x - 10, y + 70); g.closePath(); g.fill(); g.stroke(); }); }],
});
// a world point on the plate plane at plate texture coords (u,v in 0..1), pushed toward the camera by `lift`
export function onPlate(b, u, v, lift = .05) { const m = b.plate, p = m.geometry.parameters; const local = new THREE.Vector3((u - .5) * p.width, (.5 - v) * p.height, lift); m.updateMatrixWorld(); return m.localToWorld(local); }
// snap-zoom punch-ins on punchline words, timed to the voiceover
export function applyPunch(shots, PUNCH) { shots.forEach(sh => { const bld = sh.build; sh.build = function () { const b = bld.call(this); const up = b.update; let f0 = null;
  b.update = (t) => { up(t); if (f0 == null) f0 = b.camera.fov; const g = sh.t0 + t; let k = 1; PUNCH.forEach(([p, amt]) => { const d = g - p; if (d > -.02 && d < .75) { const e = d < .07 ? ss(-.02, .07, d) : 1 - ss(.3, .75, d); k = Math.min(k, 1 - (1 - amt) * e); } }); b.camera.fov = f0 * k; b.camera.updateProjectionMatrix(); };
  return b; }; }); }
// LOOKS: one per shot [x, y, 'r,g,b', strength, flicker]: screen-space light pool + soft shade on the far side
export function looksPost(shots, LOOKS, extra) { return (g, t) => { const i = shots.findIndex(q => t >= q.t0 && t < q.t1); const L = LOOKS[i]; if (L && L[3] > 0) { const fl = L[4] ? (1 + .18 * Math.sin(t * 9.1) + .1 * Math.sin(t * 15.3)) : 1; const gr = g.createRadialGradient(L[0] * W, L[1] * H, 0, L[0] * W, L[1] * H, H * .75); gr.addColorStop(0, `rgba(${L[2]},${Math.min(.5, L[3] * 1.3 * fl)})`); gr.addColorStop(1, `rgba(${L[2]},0)`); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(0, 0, W, H); const sx = (1 - L[0]) * W, sy = Math.min(1, 1.1 - L[1]) * H; const sh = g.createRadialGradient(sx, sy, 0, sx, sy, H * .7); sh.addColorStop(0, 'rgba(40,30,60,.28)'); sh.addColorStop(1, 'rgba(40,30,60,0)'); g.globalCompositeOperation = 'multiply'; g.fillStyle = sh; g.fillRect(0, 0, W, H); g.restore(); } extra && extra(g, t); }; }
