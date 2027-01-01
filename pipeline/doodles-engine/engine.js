// Myths and Legends Doodles engine: 3D toon sets + 2D egg-head hero billboard.
import * as THREE from 'three';
export { THREE };
export const W = 1080, H = 1920, FPS = 30;
{ const ff = new FontFace('Fredoka', 'url(/node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2)', { weight: '700' }); await ff.load(); document.fonts.add(ff); }

// ---------- math / rng ----------
let seed = 12345;
export function srand(s) { seed = (s >>> 0) || 1; }
export function rnd() { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; }
export const R = (a, b) => a + (b - a) * rnd();
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// ---------- renderer ----------
export const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
export const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
export const out = document.getElementById('out'); out.width = W; out.height = H;
const octx = out.getContext('2d');

const gmData = new Uint8Array([110, 110, 110, 255, 185, 185, 185, 255, 255, 255, 255, 255]);
const gm = new THREE.DataTexture(gmData, 3, 1); gm.minFilter = gm.magFilter = THREE.NearestFilter; gm.needsUpdate = true;
export function toon(color, o = {}) { return new THREE.MeshToonMaterial({ color, gradientMap: gm, ...o }); }
export function basic(color, o = {}) { return new THREE.MeshBasicMaterial({ color, ...o }); }

const olMats = {};
function olMat(th) {
  if (!olMats[th]) olMats[th] = new THREE.ShaderMaterial({
    uniforms: { th: { value: th } },
    vertexShader: 'uniform float th; void main(){ vec3 p = position + normal*th; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }',
    fragmentShader: 'void main(){ gl_FragColor = vec4(0.07,0.06,0.08,1.0); }',
    side: THREE.BackSide,
  });
  return olMats[th];
}
// mesh with ink outline
export function M(geo, mat, ol = 0.03) {
  if (typeof mat === 'number' || typeof mat === 'string') mat = toon(mat);
  const m = new THREE.Mesh(geo, mat);
  if (ol > 0) { const o = new THREE.Mesh(geo, olMat(ol)); m.add(o); }
  return m;
}
export function at(obj, x, y, z, ry = 0, s = 1) { obj.position.set(x, y, z); obj.rotation.y = ry; if (typeof s === 'number') obj.scale.setScalar(s); else obj.scale.set(...s); return obj; }

// ---------- canvas textures ----------
export function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
export function ctex(w, h, draw, rep) {
  const c = canvas(w, h); const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
export function shade(hex, f) { // f<1 darker, >1 lighter
  const c = new THREE.Color(hex); if (f < 1) c.multiplyScalar(f); else c.lerp(new THREE.Color(0xffffff), f - 1);
  return '#' + c.getHexString();
}
function speckle(g, w, h, base, n, var_, size) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { g.fillStyle = shade(base, R(1 - var_, 1 + var_ * 0.6)); g.globalAlpha = R(.25, .7); const s = R(size * .4, size); g.beginPath(); g.ellipse(R(0, w), R(0, h), s, s * R(.5, 1), R(0, 3), 0, 7); g.fill(); }
  g.globalAlpha = 1;
}
export const TX = {
  planks(base = '#9a6a3c', rep = [4, 4]) {
    return ctex(512, 512, (g, w, h) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      const n = 6, bh = h / n;
      for (let i = 0; i < n; i++) {
        g.fillStyle = shade(base, R(.85, 1.12)); g.fillRect(0, i * bh, w, bh);
        for (let k = 0; k < 14; k++) { g.strokeStyle = shade(base, R(.6, .8)); g.globalAlpha = .45; g.lineWidth = R(1, 3); g.beginPath(); const y = i * bh + R(4, bh - 4); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + R(-6, 6), w * .6, y + R(-6, 6), w, y + R(-3, 3)); g.stroke(); }
        g.globalAlpha = 1; g.fillStyle = '#2b1a0e'; g.fillRect(0, i * bh, w, 5);
        const jx = R(60, w - 60); g.fillRect(jx, i * bh, 5, bh);
        g.fillStyle = '#3a2a1a'; [jx - 14, jx + 18].forEach(x => { g.beginPath(); g.arc(x, i * bh + 14, 4, 0, 7); g.arc(x, i * bh + bh - 12, 4, 0, 7); g.fill(); });
        if (rnd() < .5) { g.strokeStyle = shade(base, .55); g.lineWidth = 2; g.beginPath(); g.ellipse(R(40, w - 40), i * bh + bh / 2, 14, 7, 0, 0, 7); g.stroke(); }
      }
    }, rep);
  },
  stone(base = '#8d8a84', rep = [2, 2], cracks = true) {
    return ctex(512, 512, (g, w, h) => {
      speckle(g, w, h, base, 900, .25, 26);
      if (cracks) for (let i = 0; i < 9; i++) { g.strokeStyle = shade(base, .45); g.lineWidth = 2.5; g.beginPath(); let x = R(0, w), y = R(0, h); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += R(-40, 40); y += R(-40, 40); g.lineTo(x, y); } g.stroke(); }
    }, rep);
  },
  bricks(base = '#c9a46a', rep = [3, 3], mortar = '#6b5536') {
    return ctex(512, 512, (g, w, h) => {
      g.fillStyle = mortar; g.fillRect(0, 0, w, h);
      const rows = 8, bh = h / rows, bw = w / 4;
      for (let r = 0; r < rows; r++) for (let c = -1; c < 5; c++) {
        const x = c * bw + (r % 2 ? bw / 2 : 0);
        g.fillStyle = shade(base, R(.85, 1.1)); g.fillRect(x + 4, r * bh + 4, bw - 8, bh - 8);
        g.fillStyle = shade(base, 1.15); g.globalAlpha = .5; g.fillRect(x + 4, r * bh + 4, bw - 8, 6); g.globalAlpha = 1;
        for (let k = 0; k < 18; k++) { g.fillStyle = shade(base, R(.7, .9)); g.globalAlpha = .4; g.fillRect(x + R(8, bw - 12), r * bh + R(8, bh - 10), 3, 3); }
        g.globalAlpha = 1;
      }
    }, rep);
  },
  ground(base = '#d8b56c', rep = [8, 8], blades = null) {
    return ctex(512, 512, (g, w, h) => {
      speckle(g, w, h, base, 1400, .18, 14);
      if (blades) for (let i = 0; i < 900; i++) { g.strokeStyle = shade(blades, R(.75, 1.2)); g.lineWidth = 2; g.beginPath(); const x = R(0, w), y = R(0, h); g.moveTo(x, y); g.lineTo(x + R(-5, 5), y - R(8, 18)); g.stroke(); }
    }, rep);
  },
  water(base = '#2f8fd8', rep = [30, 30], line = '#bfe6ff') {
    return ctex(512, 512, (g, w, h) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let r = 0; r < 10; r++) { g.fillStyle = shade(base, r % 2 ? .9 : 1.05); g.fillRect(0, r * h / 10, w, h / 10); }
      g.strokeStyle = line; g.lineWidth = 6; g.lineCap = 'round';
      for (let r = 0; r < 10; r++) { const y0 = r * h / 10 + 25; g.globalAlpha = .75; g.beginPath(); for (let x = 0; x <= w; x += 8) { const y = y0 + Math.sin(x / w * Math.PI * 8 + r) * 9; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      g.globalAlpha = 1;
    }, rep);
  },
  glyphs(base = '#d9b77a', rep = [1, 2], ink = '#5a3a1a') {
    return ctex(512, 1024, (g, w, h) => {
      speckle(g, w, h, base, 900, .15, 20);
      const cols = 4, cw = w / cols;
      g.strokeStyle = ink; g.fillStyle = ink; g.lineWidth = 6; g.lineCap = 'round';
      for (let c = 0; c < cols; c++) {
        g.globalAlpha = .9; g.fillRect(c * cw + 2, 0, 4, h);
        for (let y = 40; y < h - 40; y += 78) {
          const x = c * cw + cw / 2, k = Math.floor(R(0, 7));
          g.beginPath();
          if (k == 0) { g.ellipse(x, y, 26, 13, 0, 0, 7); g.moveTo(x + 6, y); g.arc(x, y, 6, 0, 7); g.moveTo(x - 8, y + 13); g.lineTo(x - 16, y + 30); }
          else if (k == 1) { g.arc(x, y - 14, 11, 0, 7); g.moveTo(x, y - 3); g.lineTo(x, y + 30); g.moveTo(x - 18, y + 6); g.lineTo(x + 18, y + 6); }
          else if (k == 2) { for (let j = 0; j < 3; j++) { g.moveTo(x - 28, y - 14 + j * 14); for (let q = 0; q < 6; q++) g.lineTo(x - 28 + q * 11 + 5, y - 14 + j * 14 + (q % 2 ? -6 : 0)); } }
          else if (k == 3) { g.moveTo(x - 20, y + 25); g.quadraticCurveTo(x - 24, y - 10, x, y - 20); g.quadraticCurveTo(x + 18, y - 24, x + 22, y - 6); g.moveTo(x, y - 20); g.lineTo(x + 6, y + 25); g.moveTo(x + 22, y - 6); g.lineTo(x + 32, y - 2); }
          else if (k == 4) { g.arc(x, y, 18, 0, 7); g.moveTo(x + 5, y); g.arc(x, y, 5, 0, 7); }
          else if (k == 5) { g.rect(x - 22, y - 18, 44, 36); g.moveTo(x - 22, y); g.lineTo(x + 22, y); }
          else { g.moveTo(x - 22, y + 20); g.lineTo(x, y - 24); g.lineTo(x + 22, y + 20); g.closePath(); }
          g.stroke();
        }
      }
      g.globalAlpha = 1;
    }, rep);
  },
  stripes(a, b, n = 8, rep = [1, 1], vertical = true) {
    return ctex(256, 256, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; vertical ? g.fillRect(i * w / n, 0, w / n + 1, h) : g.fillRect(0, i * h / n, w, h / n + 1); } }, rep);
  },
  marble(base = '#efe9df', rep = [2, 2]) {
    return ctex(512, 512, (g, w, h) => { speckle(g, w, h, base, 500, .08, 30); for (let i = 0; i < 14; i++) { g.strokeStyle = shade(base, .7); g.globalAlpha = .5; g.lineWidth = R(1, 3); g.beginPath(); let x = R(0, w), y = 0; g.moveTo(x, y); while (y < h) { x += R(-30, 30); y += R(20, 50); g.lineTo(x, y); } g.stroke(); } g.globalAlpha = 1; }, rep);
  },
};

// ---------- sky, fog, lights ----------
export function sky(scene, top, mid, bottom, o = {}) {
  const t = ctex(1024, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(.45, mid); gr.addColorStop(.62, bottom); gr.addColorStop(1, bottom);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    if (o.stars) for (let i = 0; i < 500; i++) { g.fillStyle = '#fff'; g.globalAlpha = R(.3, 1); const s = R(.6, 2.2); g.fillRect(R(0, w), R(0, h * .45), s, s); }
    g.globalAlpha = 1;
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }));
  scene.add(m); scene.background = new THREE.Color(bottom);
  if (o.fog) scene.fog = new THREE.Fog(o.fog[0], o.fog[1], o.fog[2]);
  return m;
}
export function lights(scene, o = {}) {
  const hl = new THREE.HemisphereLight(o.sky || 0xffffff, o.ground || 0x886644, o.hemi ?? 1.4); scene.add(hl);
  const d = new THREE.DirectionalLight(o.sun || 0xfff1d6, o.sunI ?? 2.2); d.position.set(...(o.sunPos || [8, 14, 10])); scene.add(d);
  return { hl, d };
}
export function cloud(scene, x, y, z, s = 1, color = 0xffffff) {
  const g = new THREE.Group(); const mat = toon(color, { emissive: new THREE.Color(color), emissiveIntensity: .25 });
  const n = 5 + Math.floor(R(0, 3));
  for (let i = 0; i < n; i++) { const r = R(1.2, 2.2); const m = M(new THREE.SphereGeometry(r, 16, 12), mat, .12); m.position.set((i - n / 2) * 1.5 + R(-.4, .4), R(-.3, .8) + (i > 0 && i < n - 1 ? .6 : 0), R(-.5, .5)); g.add(m); }
  at(g, x, y, z, 0, s); scene.add(g); return g;
}

// ---------- particles ----------
export function dotTex(color = '#fff', soft = true) {
  return ctex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, color); gr.addColorStop(soft ? .35 : .8, color); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
}
export function particles(scene, n, o) {
  // o: {tex, size, color, box:[x0,x1,y0,y1,z0,z1], vel:[vx,vy,vz], jitter, opacity, wrap:true}
  const geo = new THREE.BufferGeometry(); const pos = new Float32Array(n * 3); const base = []; const b = o.box;
  for (let i = 0; i < n; i++) base.push([R(b[0], b[1]), R(b[2], b[3]), R(b[4], b[5]), R(0, 6.28), R(.6, 1.4)]);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ map: o.tex || dotTex(), size: o.size || .2, color: o.color || 0xffffff, transparent: true, depthWrite: false, opacity: o.opacity ?? 1, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, sizeAttenuation: true });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  const v = o.vel || [0, 0, 0], j = o.jitter ?? .2;
  pts.userData.update = (t) => {
    for (let i = 0; i < n; i++) {
      const q = base[i]; let x = q[0] + v[0] * t * q[4] + Math.sin(t * 1.3 + q[3]) * j, y = q[1] + v[1] * t * q[4] + Math.cos(t * 1.1 + q[3]) * j, z = q[2] + v[2] * t * q[4];
      const wy = b[3] - b[2], wx = b[1] - b[0], wz = b[5] - b[4];
      if (o.wrap !== false) { y = b[2] + (((y - b[2]) % wy) + wy) % wy; x = b[0] + (((x - b[0]) % wx) + wx) % wx; z = b[4] + (((z - b[4]) % wz) + wz) % wz; }
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    }
    geo.attributes.position.needsUpdate = true;
  };
  pts.userData.update(0);
  return pts;
}

// ---------- billboards ----------
export class Bill {
  // 2D canvas sprite standing in 3D. draw(g,w,h,t) called when redraw(t) is used.
  constructor(scene, cw, ch, worldH, draw, o = {}) {
    this.res = o.res ?? (typeof FILM !== 'undefined' && FILM.billRes) ?? 1;
    this.c = canvas(Math.round(cw * this.res), Math.round(ch * this.res)); this.g = this.c.getContext('2d'); this.draw = draw; this.cw = cw; this.ch = ch;
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const wW = worldH * cw / ch;
    const geo = new THREE.PlaneGeometry(wW, worldH); geo.translate(0, o.center ? 0 : worldH / 2, 0);
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: .03, side: THREE.DoubleSide, fog: o.fog ?? false, depthWrite: o.depthWrite ?? true });
    this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.renderOrder = o.order || 0; scene.add(this.mesh);
    this.face = o.face ?? true; if (!o.lazy) this.redraw(0);
  }
  redraw(t, ...a) { this.g.setTransform(1, 0, 0, 1, 0, 0); this.g.clearRect(0, 0, this.c.width, this.c.height); this.g.setTransform(this.res, 0, 0, this.res, 0, 0); this.draw(this.g, this.cw, this.ch, t, ...a); this.tex.needsUpdate = true; }
  look(cam) { if (!this.face) return; const p = this.mesh.position; const yaw = Math.atan2(cam.position.x - p.x, cam.position.z - p.z); let pitch = 0; if (FILM.tiltBills) { const dx = cam.position.x - p.x, dz = cam.position.z - p.z, dy = cam.position.y - (p.y + 1.2); pitch = -Math.atan2(dy, Math.hypot(dx, dz)) * .85; } this.mesh.rotation.set(0, 0, 0); this.mesh.rotateY(yaw); this.mesh.rotateX(pitch); }
}

// ---------- hero ----------
export const SKIN = '#fbf9f3', HAIR = '#6e4426', INK = '#141018';
export const VO = { env: [] };
function egg(g, cx, cy, rx, ry) { g.beginPath(); g.moveTo(cx, cy - ry); g.bezierCurveTo(cx + rx * .95, cy - ry, cx + rx * 1.05, cy + ry * .25, cx + rx * .98, cy + ry * .35); g.bezierCurveTo(cx + rx * .9, cy + ry, cx - rx * .9, cy + ry, cx - rx * .98, cy + ry * .35); g.bezierCurveTo(cx - rx * 1.05, cy + ry * .25, cx - rx * .95, cy - ry, cx, cy - ry); g.closePath(); }
function bean(g, cx, cy, w, h) { g.beginPath(); g.moveTo(cx - w * .42, cy - h * .5); g.bezierCurveTo(cx - w * .1, cy - h * .56, cx + w * .1, cy - h * .56, cx + w * .42, cy - h * .5); g.bezierCurveTo(cx + w * .62, cy - h * .2, cx + w * .58, cy + h * .45, cx + w * .3, cy + h * .52); g.bezierCurveTo(cx + w * .1, cy + h * .58, cx - w * .1, cy + h * .58, cx - w * .3, cy + h * .52); g.bezierCurveTo(cx - w * .58, cy + h * .45, cx - w * .62, cy - h * .2, cx - w * .42, cy - h * .5); g.closePath(); }
export const HERO_GEOM = { cx: 320, headY: 390, rx: 122, ry: 148, bodyY: 690, bw: 200, bh: 235, shY: 612, hipY: 790, footY: 975 };
function noodle(g, x0, y0, x1, y1, bend, col, w = 12, sleeveCol = null, sleeveFrac = .45, sleeveW = 24) {
  const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2;
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = INK; g.lineWidth = w + 8; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.stroke();
  g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.stroke();
  if (sleeveCol) {
    const q = (s) => [(1 - s) * (1 - s) * x0 + 2 * (1 - s) * s * mx + s * s * x1, (1 - s) * (1 - s) * y0 + 2 * (1 - s) * s * my + s * s * y1];
    const pts = []; for (let i = 0; i <= 8; i++) pts.push(q(i / 8 * sleeveFrac));
    g.strokeStyle = INK; g.lineWidth = sleeveW + 8; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke();
    g.strokeStyle = sleeveCol; g.lineWidth = sleeveW; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke();
  }
}
export function drawHero(g, st, cos, t) {
  const G = HERO_GEOM, cx = G.cx + (st.dx || 0);
  const walk = st.walk || 0, ph = t * 9;
  const bob = (st.bob ?? 1) * (Math.sin(t * 2.2) * 4 + (walk ? Math.abs(Math.sin(ph)) * -10 : 0)) + (st.dy || 0);
  g.save(); g.translate(0, bob);
  const lean = st.lean || 0; g.translate(cx, G.footY); g.rotate(lean); g.translate(-cx, -G.footY);
  // kneeling (st.kneel 0..1): body sinks, legs fold to knees on the ground
  const kn = st.kneel === true ? 1 : (st.kneel || 0), KS = 150 * kn;
  // back
  if (KS) { g.save(); g.translate(0, KS); } cos.back && cos.back(g, cx, t, st); if (KS) g.restore();
  // legs
  const sw = walk ? Math.sin(ph) * 38 : 0;
  if (KS) [-1, 1].forEach(s => { const kx = cx + s * 74, ky = G.footY - 16; noodle(g, cx + s * 34, G.hipY + KS, kx, ky, s * 6, cos.leg || SKIN, 13, cos.pant, 1, 26 + 10 * kn);
    g.fillStyle = cos.pant || cos.leg || SKIN; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(kx, ky, 30, 22, 0, 0, 7); g.fill(); g.stroke(); });
  if (KS) g.translate(0, KS);
  if (!KS) [-1, 1].forEach((s, i) => {
    const fx = cx + s * 40 + (i ? sw : -sw), fy = G.footY - (walk ? Math.max(0, Math.sin(ph + i * Math.PI)) * 18 : 0);
    noodle(g, cx + s * 34, G.hipY, fx, fy - 12, s * 6, cos.leg || SKIN, 13, cos.pant, cos.pantFrac || .5, 26);
    if (cos.shoe) { g.fillStyle = INK; g.beginPath(); g.ellipse(fx + s * 8, fy - 6, 25, 15, 0, 0, 7); g.fill(); g.fillStyle = cos.shoe; g.beginPath(); g.ellipse(fx + s * 8, fy - 8, 19, 10, 0, 0, 7); g.fill(); }
    cos.foot && cos.foot(g, fx + s * 8, fy - 8, s);
  });
  // body
  bean(g, cx, G.bodyY, G.bw, G.bh); g.fillStyle = cos.body || '#ddd'; g.fill();
  g.save(); bean(g, cx, G.bodyY, G.bw, G.bh); g.clip(); cos.torso && cos.torso(g, cx, G.bodyY, t, st);
  g.fillStyle = 'rgba(0,0,0,.10)'; g.beginPath(); g.ellipse(cx + 70, G.bodyY + 20, 60, 140, 0, 0, 7); g.fill(); g.restore();
  bean(g, cx, G.bodyY, G.bw, G.bh); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  cos.overTorso && cos.overTorso(g, cx, G.bodyY, t, st);
  // arms (angles from straight down, + = outward)
  const L = st.armLen || 150; const hands = [];
  [[-1, st.armL ?? .25], [1, st.armR ?? .25]].forEach(([s, a]) => {
    const wig = Math.sin(t * 3 + s) * .04;
    const sx = cx + s * 82, sy = G.shY, hx = sx + s * Math.sin(a + wig) * L, hy = sy + Math.cos(a + wig) * L;
    hands.push([hx, hy, a, s]);
    if (s < 0 && cos.propL) cos.propL(g, hx, hy, a, t, st, 'back');
    noodle(g, sx, sy, hx, hy, -s * 14 * Math.cos(a), cos.arm || SKIN, 12, cos.sleeve, cos.sleeveFrac || .42, 26);
    if (cos.cuff) { g.fillStyle = cos.cuff; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); const fx = sx + (hx - sx) * .62, fy = sy + (hy - sy) * .62; g.ellipse(fx, fy, 13, 13, 0, 0, 7); g.fill(); g.stroke(); }
  });
  if (cos.prop && st.prop !== false) cos.prop(g, hands[1][0], hands[1][1], hands[1][2], t, st);
  if (cos.propL && st.propL !== false) cos.propL(g, hands[0][0], hands[0][1], hands[0][2], t, st, 'front');
  st.prop2 && st.prop2(g, hands, t);
  // head
  const hx = cx + (st.headDx || 0), hy = G.headY;
  cos.behindHead && cos.behindHead(g, hx, hy, t, st);
  egg(g, hx, hy, G.rx, G.ry); g.fillStyle = SKIN; g.fill();
  g.save(); egg(g, hx, hy, G.rx, G.ry); g.clip();
  g.fillStyle = 'rgba(120,110,100,.13)'; g.beginPath(); g.ellipse(hx + 85, hy + 30, 70, 160, 0, 0, 7); g.fill();
  // hair cap with fringe
  const hc = st.hair || HAIR; g.fillStyle = hc; g.beginPath(); g.moveTo(hx - 140, hy - 200); g.lineTo(hx + 140, hy - 200); g.lineTo(hx + 140, hy - 40);
  const fr = [[110, -60], [85, -88], [60, -66], [35, -95], [10, -70], [-15, -98], [-40, -72], [-65, -96], [-90, -66], [-115, -80], [-140, -40]];
  fr.forEach(([x, y]) => g.lineTo(hx + x, hy + y)); g.closePath(); g.fill();
  g.strokeStyle = shade(hc, .6); g.lineWidth = 3; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(hx + i * 28, hy - 150); g.lineTo(hx + i * 30 + 8, hy - 95); g.stroke(); }
  g.restore();
  egg(g, hx, hy, G.rx, G.ry); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  drawFace(g, hx, hy, st, t);
  cos.head && cos.head(g, hx, hy, t, st);
  st.overlay && st.overlay(g, hx, hy, t);
  g.restore();
}
function drawFace(g, hx, hy, st, t) {
  const ex = st.expr || 'smug';
  const ey = hy + 10, sep = 46, er = 37;
  let lid = { smug: .48, happy: .3, shock: 0, worried: .12, determined: .4, dreamy: .55, sad: .35, squeeze: 1 }[ex] ?? .45;
  const bp = (t + 1.9 + (st.blinkOff || 0)) % 3.3; // +1.9: never blink on the first frames of a shot (frame 1 needs readable eyes)
  if (bp < .13 && ex !== 'squeeze') lid = 1;
  const lx = clamp(st.look || 0, -1, 1) * 9, ly = (st.lookY || 0) * 8;
  g.lineCap = 'round'; g.lineJoin = 'round';
  [-1, 1].forEach(s => {
    const x = hx + s * sep, y = ey;
    if (ex === 'squeeze') { g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 24 * s, y - 16); g.lineTo(x + 10 * s, y); g.lineTo(x - 24 * s, y + 16); g.stroke(); return; }
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, er, er * 1.08, 0, 0, 7); g.fill();
    const pr = ex === 'shock' ? 9 : 14;
    g.fillStyle = INK; g.beginPath(); g.arc(x + lx, y + ly + (ex === 'dreamy' ? -6 : 2), pr, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x + lx + 4, y + ly - 4, 4, 0, 7); g.fill();
    if (lid > 0) {
      g.save(); g.beginPath(); g.ellipse(x, y, er, er * 1.08, 0, 0, 7); g.clip();
      g.fillStyle = '#efe9dc'; g.fillRect(x - er - 2, y - er * 1.1 - 2, er * 2 + 4, er * 2.16 * lid + 2);
      g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); const ly2 = y - er * 1.08 + er * 2.16 * lid; g.moveTo(x - er, ly2); g.lineTo(x + er, ly2); g.stroke();
      g.restore();
    }
    g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, er, er * 1.08, 0, 0, 7); g.stroke();
    // brows
    g.lineWidth = 7; g.beginPath();
    const by = y - er - 16;
    if (ex === 'shock') { g.moveTo(x - 22, by - 12); g.quadraticCurveTo(x, by - 24, x + 22, by - 12); }
    else if (ex === 'worried' || ex === 'sad') { g.moveTo(x - s * 24, by + 6); g.lineTo(x + s * 20, by - 8 * -1 - 2); }
    else if (ex === 'determined') { g.moveTo(x - s * 24, by - 6); g.lineTo(x + s * 22, by + 8); }
    else if (ex === 'smug') { g.moveTo(x - 22, by + (s > 0 ? -6 : 2)); g.lineTo(x + 22, by + (s > 0 ? -10 : 2)); }
    else { g.moveTo(x - 22, by); g.quadraticCurveTo(x, by - 10, x + 22, by); }
    g.stroke();
  });
  // mouth
  const mx = hx + 6, my = hy + 92;
  let talk = 0;
  if (st.talking) { const f = Math.floor(t * 30 / 2) * 2; talk = VO.env[f] || 0; }
  g.strokeStyle = INK; g.lineWidth = 7;
  if (talk > .12) {
    const w = 30 + talk * 18, h = 10 + talk * 40;
    g.fillStyle = '#6b1d24'; g.beginPath(); g.ellipse(mx, my + h * .2, w, h * .62, 0, 0, 7); g.fill();
    g.save(); g.clip(); g.fillStyle = '#e46a6a'; g.beginPath(); g.ellipse(mx + 4, my + h * .2 + h * .5, w * .6, h * .35, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(mx - w, my + h * .2 - h * .62, w * 2, h * .22); g.restore();
    g.beginPath(); g.ellipse(mx, my + h * .2, w, h * .62, 0, 0, 7); g.stroke();
  } else if (ex === 'shock') { g.fillStyle = '#6b1d24'; g.beginPath(); g.ellipse(mx, my + 8, 18, 24, 0, 0, 7); g.fill(); g.stroke(); }
  else if (ex === 'happy' || ex === 'dreamy') { g.fillStyle = '#6b1d24'; g.beginPath(); g.moveTo(mx - 40, my - 4); g.quadraticCurveTo(mx, my + 46, mx + 40, my - 4); g.closePath(); g.fill(); g.stroke(); }
  else if (ex === 'worried' || ex === 'sad') { g.beginPath(); g.moveTo(mx - 26, my + 10); for (let i = 1; i <= 6; i++) g.lineTo(mx - 26 + i * 9, my + 10 + (i % 2 ? -6 : 0) - (ex === 'sad' ? Math.sin(i / 6 * Math.PI) * 8 : 0)); g.stroke(); }
  else if (ex === 'squeeze') { g.beginPath(); g.moveTo(mx - 30, my + 6); g.lineTo(mx + 30, my + 6); g.stroke(); }
  else if (ex === 'determined') { g.beginPath(); g.moveTo(mx - 26, my + 8); g.lineTo(mx + 26, my + 4); g.stroke(); }
  else { g.beginPath(); g.moveTo(mx - 28, my + 6); g.quadraticCurveTo(mx + 6, my + 18, mx + 32, my - 6); g.stroke(); }
  if (ex === 'worried' || ex === 'shock') { // sweat drop
    const sx = hx + 112, sy = hy - 40 + ((t * 40) % 30);
    g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(sx, sy - 22); g.quadraticCurveTo(sx + 14, sy, sx, sy + 8); g.quadraticCurveTo(sx - 14, sy, sx, sy - 22); g.fill(); g.stroke();
  }
}
export class Hero extends Bill {
  constructor(scene, cos, h = 3.2) { super(scene, 640, 1000, h, (g, w, hh, t, st) => drawHero(g, st || {}, this.cos, t), { order: 2, lazy: true }); this.cos = cos; this.st = {}; this.shadow = new THREE.Mesh(new THREE.CircleGeometry(.75, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .28, depthWrite: false })); this.shadow.rotation.x = -Math.PI / 2; scene.add(this.shadow); }
  pose(st) { this.st = st; }
  frame(t, cam) { this.redraw(t, this.st); this.look(cam); this.shadow.position.set(this.mesh.position.x, this.mesh.position.y + .02, this.mesh.position.z); this.shadow.scale.setScalar(this.mesh.scale.x); this.shadow.visible = this.mesh.visible && this.st.shadow !== false; }
}


// ---------- painted background plates (Dec 20+) ----------
// Painted 9:16 images used as the set: a big plane far behind the characters, facing the camera.
export async function loadPlates(map) {
  const L = new THREE.TextureLoader(); const out = {};
  await Promise.all(Object.entries(map).map(([k, url]) => new Promise((res, rej) => L.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; out[k] = t; res(); }, undefined, rej))));
  return out;
}
// tex: plate texture. cam: [px,py,pz] start camera position, tgt: [tx,ty,tz] look target. d: distance behind target. margin: extra size for camera moves.
const _blurCache = new Map();
function blurredTex(tex, px) {
  const key = tex.uuid + ':' + px; if (_blurCache.has(key)) return _blurCache.get(key);
  const im = tex.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d');
  g.filter = `blur(${px}px)`; g.drawImage(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; _blurCache.set(key, t); return t;
}
export function plate(scene, tex, cam, tgt, o = {}) {
  if (o.blur) tex = blurredTex(tex, o.blur);
  const d = o.d ?? 26, margin = o.margin ?? 1.35, fov = o.fov ?? 50;
  const P = new THREE.Vector3(...cam), T = new THREE.Vector3(...tgt);
  const dir = T.clone().sub(P).normalize(); const dist = P.distanceTo(T) + d;
  const hgt = 2 * dist * Math.tan(fov / 2 * Math.PI / 180) * margin, wid = hgt * (tex.image.width / tex.image.height);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wid, hgt), new THREE.MeshBasicMaterial({ map: tex, fog: false, depthWrite: false }));
  m.position.copy(P.clone().add(dir.multiplyScalar(dist))); m.position.y += (o.dy || 0); m.position.x += (o.dx || 0); m.lookAt(P); m.renderOrder = -10;
  scene.add(m); scene.background = new THREE.Color('#000'); return m;
}
// tint all character/prop billboards in a shot so they sit in the plate's light
export function tintBills(list, color) { list.forEach(b => { if (b.mat) b.mat.color = new THREE.Color(color); }); }

// ---------- camera keys ----------
export function kf(keys) { // keys: [[t,[px,py,pz],[tx,ty,tz]],...]
  return (cam, t) => {
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
    const u = b[0] > a[0] ? ease(clamp((t - a[0]) / (b[0] - a[0]))) : 0;
    const p = a[1].map((v, k) => lerp(v, b[1][k], u)), q = a[2].map((v, k) => lerp(v, b[2][k], u));
    const sway = FILM.sway ?? 0; p[0] += Math.sin(t * 1.7) * sway; p[1] += Math.sin(t * 1.3 + 1) * sway;
    cam.position.set(...p); cam.lookAt(...q);
  };
}
export function camera(fov = 50) { return new THREE.PerspectiveCamera(fov, W / H, .1, 2000); }

// ---------- captions ----------
let CHUNKS = [];
// Caption style. Default (Dec 20+): one small white word at a time, like the reference channel.
export const CAPTION = { oneWord: true, size: 66, upper: false, highlight: false, y: .66 };
export function setWords(words, keywords = []) {
  const kw = new Set(keywords.map(s => s.toLowerCase()));
  CHUNKS = []; let cur = [];
  words.forEach((w, i) => {
    cur.push({ ...w, key: kw.has(w.text.toLowerCase().replace(/[^a-z']/g, '')) });
    const end = CAPTION.oneWord || /[.,?!:]$/.test(w.text) || cur.length >= 3 || cur.map(c => c.text).join(' ').length > 15;
    if (end || i === words.length - 1) { CHUNKS.push(cur); cur = []; }
  });
  CHUNKS.forEach((c, i) => { c.t0 = c[0].start - .05; c.t1 = i < CHUNKS.length - 1 ? CHUNKS[i + 1][0].start - .05 : c[c.length - 1].end + .6; });
}
function drawCaption(g, t) {
  const c = CHUNKS.find(c => t >= c.t0 && t < c.t1); if (!c) return;
  const pop = 1 + .08 * (1 - ss(0, .1, t - c.t0));
  g.save(); g.translate(W / 2, H * CAPTION.y); g.scale(pop, pop);
  g.font = `700 ${CAPTION.size}px Fredoka`; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const parts = c.map(w => CAPTION.upper ? w.text.toUpperCase() : w.text); const sp = 22;
  const ws = parts.map(p => g.measureText(p).width); let tot = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
  let sc = 1; if (tot > W - 110) { sc = (W - 110) / tot; g.scale(sc, sc); }
  let x = -tot / 2;
  parts.forEach((p, i) => {
    const w = c[i]; const active = t >= w.start - .03 && t < (w.end + .05);
    g.lineWidth = CAPTION.highlight ? 20 : 14; g.strokeStyle = INK; g.strokeText(p, x, 0);
    g.fillStyle = CAPTION.highlight && (w.key || active) ? '#ffd23f' : '#ffffff'; g.fillText(p, x, 0);
    x += ws[i] + sp;
  });
  g.restore();
}

// ---------- film runner ----------
export const FILM = { shots: [], end: 30, trans: [] };
let built = [];
export function buildFilm(shots, end) {
  FILM.shots = shots; FILM.end = end;
  built = shots.map((s, i) => { srand(1000 + i * 77); const b = s.build(); b.t0 = s.t0; b.t1 = s.t1; b.idx = i; if (s.motion === false) b.motion = false; if (s.motionAmt != null) b.motionAmt = s.motionAmt; ['dutch','whipIn','whipOut','whipAmt'].forEach(k => { if (s[k] != null) b[k] = s[k]; }); b.zoom = s.zoom || (i % 2 ? 'out' : 'in'); return b; });
}
// Always-moving camera (Bryce, Dec 20): every shot keeps moving on top of its own camera keys:
// an orbit that swings around the subject, a push that pulls the viewer in (every third shot pulls out
// for contrast) and a slow rotating roll. FILM.motion = false turns it off; FILM.motionAmt scales it.
const _fwd = new THREE.Vector3(), _piv = new THREE.Vector3(), _off = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
function motion(b, lt) {
  if (FILM.motion === false || b.motion === false) return;
  const dur = Math.max(.5, b.t1 - b.t0), u = clamp(lt / dur), e = ease(u), amt = (FILM.motionAmt ?? 1) * (b.motionAmt ?? 1);
  const side = (b.idx % 2 ? -1 : 1);
  b.camera.getWorldDirection(_fwd);
  _piv.copy(b.camera.position).addScaledVector(_fwd, 6);
  _off.copy(b.camera.position).sub(_piv).applyAxisAngle(_up, side * (e - .5) * .16 * amt);
  b.camera.position.copy(_piv).add(_off); b.camera.lookAt(_piv);
  b.camera.rotateZ(side * (e - .5) * .05 * amt); // slow, steady roll (no shake)
  if (b.dutch) b.camera.rotateZ(b.dutch);                      // canted / dutch angle for tension
  const W_ = .2, WA = b.whipAmt ?? .5;                           // whip-pan transitions (blurred in post)
  if (b.whipOut && lt > dur - W_) { const k = (lt - (dur - W_)) / W_; b.camera.rotateY(-b.whipOut * k * k * WA); }
  if (b.whipIn && lt < W_) { const k = 1 - lt / W_; b.camera.rotateY(b.whipIn * k * k * WA); }
}
function renderShot(b, t) {
  const lt = t - b.t0;
  b.update(lt, t);
  motion(b, lt);
  b.scene.traverse(o => { if (o.userData.update) o.userData.update(t); });
  b.heroes && b.heroes.forEach(h => h.frame(lt, b.camera));
  b.bills && b.bills.forEach(h => h.look(b.camera));
  renderer.render(b.scene, b.camera);
}
function blit(scale, blur, alpha = 1) {
  octx.save(); octx.globalAlpha = alpha;
  const d = (s) => { const w = W * s, h = H * s; octx.drawImage(glc, (W - w) / 2, (H - h) / 2, w, h); };
  d(scale);
  if (blur > 0) { for (let j = 1; j <= 4; j++) { octx.globalAlpha = alpha * .28; d(scale * (1 + blur * j * .035)); } }
  octx.restore();
}
// cinematic grade: warm lift + soft vignette (reference look)
let VIG = null;
function grade(g) {
  if (!VIG) { VIG = canvas(W, H); const v = VIG.getContext('2d'); const gr = v.createRadialGradient(W / 2, H * .46, H * .22, W / 2, H * .5, H * .72); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,6,20,.55)'); v.fillStyle = gr; v.fillRect(0, 0, W, H); }
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,190,120,.22)'; g.fillRect(0, 0, W, H); g.restore();
  g.drawImage(VIG, 0, 0);
}
const TOUT = .16, TIN = .24;
export function frame(t) {
  let i = built.findIndex(b => t >= b.t0 && t < b.t1); if (i < 0) i = t < built[0].t0 ? 0 : built.length - 1;
  const b = built[i];
  renderShot(b, t);
  octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H);
  const into = t - b.t0, left = b.t1 - t;
  let scale = 1, blur = 0;
  if (i < built.length - 1 && left < TOUT) { const u = 1 - left / TOUT; const z = built[i + 1].zoom; scale = z === 'in' ? 1 + .55 * u * u : 1 - .3 * u * u; blur = u * 1.6; }
  else if (i > 0 && into < TIN) { const u = 1 - into / TIN; scale = b.zoom === 'in' ? 1 + .45 * u * u : 1 - .22 * u * u; blur = u * 1.4; }
  if (scale < 1) blit(1.25 + (1 - scale), blur * 1.5, 1); // fill borders on zoom-out
  blit(scale, blur);
  if (FILM.post) FILM.post(octx, t);
  if (FILM.grade !== false) grade(octx);
  // fade in/out
  const fin = FILM.fadeIn === false ? 0 : 1 - ss(0, .25, t), fout = FILM.fadeOut === false ? 0 : ss(FILM.end - .45, FILM.end, t);
  const f = Math.max(fin * .9, fout); if (f > 0) { octx.fillStyle = `rgba(0,0,0,${f})`; octx.fillRect(0, 0, W, H); }
  drawCaption(octx, t);
}
export async function ready() {
  const ff = new FontFace('Fredoka', 'url(/node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2)', { weight: '700' });
  await ff.load(); document.fonts.add(ff);
  window.renderAt = (t, q = .93) => { frame(t); return out.toDataURL('image/jpeg', q); };
  window.still = (t, sc = .35) => { frame(t); const c = canvas(Math.round(W * sc), Math.round(H * sc)); c.getContext('2d').drawImage(out, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .9); };
  window.END = FILM.end; window.SHOTS = FILM.shots.map(s => [s.t0, s.t1, s.name || '']);
  window.ready = true;
}
