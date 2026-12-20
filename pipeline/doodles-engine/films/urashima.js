import { THREE, M, toon, basic, ctex, TX, R, rnd, at, shade, INK, SKIN, sky, lights, cloud, particles, dotTex, Bill, Hero, kf, camera, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM } from '../engine.js';
import { glow, tree, rock, lathe, flameTex, column } from '../lib.js';

const words = await (await fetch('/data/urashima.words.json')).json();
VO.env = await (await fetch('/data/urashima.env.json')).json();
setWords(words, ['box', 'dragon', 'palace', 'turtle', 'sea', 'three', 'magical', 'feasts', 'jellyfish', 'princess', 'lacquered', 'rule', 'never', 'village', 'gone', 'houses', 'strangers', 'stories', 'hundred', 'years', 'lid', 'smoke', 'silver', 'beard', 'knees', 'map', 'waiting']);

// ---- costume: Edo-era fisherman ----
const INDIGO = '#25407a', WAVE = '#e8eef8', RED = '#c22d2a', GOLD = '#e8b84a', STRAW = '#d8b56c', LACQ = '#1a1216';
function boxArt(g, x, y, s = 1, lid = 0, t = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 7; g.lineJoin = 'round';
  g.fillStyle = LACQ; g.beginPath(); g.roundRect(-80, -50, 160, 100, 10); g.fill(); g.stroke();
  g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath(); g.moveTo(-60, 20); g.quadraticCurveTo(-30, -10, 0, 20); g.quadraticCurveTo(30, 50, 60, 20); g.stroke();
  g.save(); g.translate(0, -50 - lid * 70); g.rotate(-lid * .6);
  g.fillStyle = '#2a1820'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-90, -34, 180, 38, 10); g.fill(); g.stroke();
  g.fillStyle = GOLD; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28 - 1.57, r = k % 2 ? 7 : 16; g.lineTo(Math.cos(a) * r, -15 + Math.sin(a) * r); } g.closePath(); g.fill();
  g.restore();
  if (lid < .1) { g.strokeStyle = RED; g.lineWidth = 9; g.beginPath(); g.moveTo(0, -84); g.lineTo(0, 50); g.moveTo(-80, 0); g.lineTo(80, 0); g.stroke(); g.fillStyle = RED; g.beginPath(); g.arc(0, -10, 14, 0, 7); g.fill(); g.beginPath(); g.moveTo(-6, 0); g.lineTo(-24, 60); g.moveTo(6, 0); g.lineTo(24, 60); g.stroke(); }
  g.restore();
}
const cos = {
  body: INDIGO, sleeve: INDIGO, sleeveFrac: .55, cuff: WAVE, pant: '#3a3a4a', pantFrac: .5, shoe: STRAW, leg: SKIN, arm: SKIN,
  torso(g, cx, cy) {
    g.fillStyle = INDIGO; g.fillRect(cx - 140, cy - 160, 280, 330);
    // seigaiha wave pattern
    g.strokeStyle = 'rgba(232,238,248,.55)'; g.lineWidth = 3; for (let y = cy - 150; y < cy + 170; y += 26) for (let x = cx - 150 + ((y / 26) % 2) * 20; x < cx + 150; x += 40) { for (let r = 18; r > 4; r -= 6) { g.beginPath(); g.arc(x, y, r, Math.PI, 0); g.stroke(); } }
    // white crossed collar
    g.strokeStyle = WAVE; g.lineWidth = 22; g.beginPath(); g.moveTo(cx - 80, cy - 160); g.lineTo(cx + 30, cy + 10); g.moveTo(cx + 80, cy - 160); g.lineTo(cx - 10, cy - 40); g.stroke();
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - 92, cy - 160); g.lineTo(cx + 20, cy + 18); g.stroke();
    // obi sash with knot
    g.fillStyle = '#8a2a22'; g.fillRect(cx - 140, cy + 30, 280, 36); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(cx - 140, cy + 30, 280, 36);
    g.fillStyle = STRAW; g.fillRect(cx - 140, cy + 44, 280, 6);
    // back mon crest
    g.fillStyle = WAVE; g.beginPath(); g.arc(cx + 70, cy - 70, 22, 0, 7); g.fill(); g.fillStyle = INDIGO; g.beginPath(); g.arc(cx + 70, cy - 70, 12, 0, 7); g.fill(); g.fillStyle = WAVE; g.beginPath(); g.arc(cx + 76, cy - 74, 6, 0, 7); g.fill();
  },
  overTorso(g, cx, cy, t, st) { // hanging inro + fish on string
    if (st.old) return;
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + 60, cy + 66); g.lineTo(cx + 66, cy + 110); g.stroke();
    g.fillStyle = '#7a2a22'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(cx + 50, cy + 108, 34, 44, 6); g.fill(); g.stroke();
    g.fillStyle = '#9ab8d8'; g.beginPath(); g.ellipse(cx - 90, cy + 120 + Math.sin(t * 3) * 4, 30, 12, .3, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(cx - 118, cy + 108); g.lineTo(cx - 128, cy + 96); g.lineTo(cx - 126, cy + 120); g.closePath(); g.fill(); g.stroke();
  },
  back(g, cx, t, st) { // bamboo fish basket (creel)
    if (st.old) return;
    g.fillStyle = STRAW; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.ellipse(cx - 130, 700, 56, 80, -.2, 0, 7); g.fill(); g.stroke();
    g.strokeStyle = '#a8854a'; g.lineWidth = 3; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(cx - 180, 700 + k * 18); g.lineTo(cx - 80, 690 + k * 18); g.stroke(); }
  },
  foot(g, x, y) { g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 14, y - 6); g.lineTo(x, y - 22); g.lineTo(x + 14, y - 6); g.stroke(); },
  head(g, hx, hy, t, st) {
    if (st.beard > 0) { // beard growing down to the knees
      const L = st.beard * 560;
      g.fillStyle = '#eef0f4'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 95, hy + 60); g.quadraticCurveTo(hx - 110, hy + 120 + L * .5, hx - 40 + Math.sin(t * 2) * 8, hy + 90 + L); g.lineTo(hx + 6, hy + 70 + L * 1.05); g.lineTo(hx + 50 + Math.sin(t * 2) * 8, hy + 90 + L); g.quadraticCurveTo(hx + 115, hy + 120 + L * .5, hx + 100, hy + 60); g.quadraticCurveTo(hx + 6, hy + 140, hx - 95, hy + 60); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = '#c8ccd4'; g.lineWidth = 3; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(hx + k * 22, hy + 130); g.quadraticCurveTo(hx + k * 28, hy + 130 + L * .5, hx + k * 18, hy + 70 + L); g.stroke(); }
      g.fillStyle = '#eef0f4'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(hx - 50, hy + 82); g.quadraticCurveTo(hx + 6, hy + 66, hx + 60, hy + 82); g.quadraticCurveTo(hx + 6, hy + 100, hx - 50, hy + 82); g.fill(); g.stroke();
    }
    if (st.old) { g.strokeStyle = 'rgba(90,80,70,.6)'; g.lineWidth = 4; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(hx + s * 70, hy - 50); g.lineTo(hx + s * 20, hy - 54); g.moveTo(hx + s * 90, hy + 20); g.lineTo(hx + s * 105, hy + 40); g.stroke(); }); }
    // hachimaki headband
    g.fillStyle = '#f6f2ea'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 124, hy - 90); g.quadraticCurveTo(hx, hy - 120, hx + 124, hy - 90); g.lineTo(hx + 122, hy - 62); g.quadraticCurveTo(hx, hy - 92, hx - 122, hy - 62); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = RED; g.beginPath(); g.arc(hx, hy - 92, 13, 0, 7); g.fill();
    g.fillStyle = '#f6f2ea'; g.beginPath(); g.moveTo(hx + 118, hy - 80); g.lineTo(hx + 175, hy - 110 + Math.sin(t * 5) * 8); g.lineTo(hx + 170, hy - 88); g.lineTo(hx + 190, hy - 70 + Math.sin(t * 5 + 1) * 8); g.lineTo(hx + 118, hy - 70); g.closePath(); g.fill(); g.stroke();
  },
  prop(g, x, y, a, t, st) {
    if (st.item === 'box') boxArt(g, x - 20, y - 30, .7, st.lid || 0, t);
    if (st.item === 'rod') { g.save(); g.translate(x, y); g.rotate(-.6); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 60); g.lineTo(0, -330); g.stroke(); g.strokeStyle = '#c9a46a'; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#5a4a3a'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -330); g.quadraticCurveTo(120, -200, 140 + Math.sin(t * 2) * 10, 20); g.stroke(); g.restore(); }
    if (st.item === 'cane') { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, -30); g.lineTo(10, 330); g.stroke(); g.strokeStyle = '#8a6a3a'; g.lineWidth = 9; g.stroke(); g.restore(); }
    if (st.item === 'chopsticks') { g.save(); g.translate(x, y); g.fillStyle = '#f4f0e8'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 44, 0, Math.PI); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#ff8a7a'; g.beginPath(); g.ellipse(-10, -4, 26, 10, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  },
};

// ---- art ----
function turtleArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h / 2); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9;
  const fl = Math.sin(t * (o.swim ? 4 : 2)) * (o.swim ? .4 : .12);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { g.save(); g.translate(sx * 150, sy * 70); g.rotate(sx * (sy < 0 ? -.5 : .4) + fl * sx * (sy < 0 ? 1 : -1)); g.fillStyle = '#6aaa6a'; g.beginPath(); g.ellipse(sx * 70, 0, sy < 0 ? 110 : 70, 38, 0, 0, 7); g.fill(); g.stroke(); g.restore(); });
  g.fillStyle = '#6aaa6a'; g.beginPath(); g.ellipse(-280, -10, 80, 66, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(-310, -30, 20, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(-316, -28, 9, 0, 7); g.fill();
  g.lineWidth = 6; g.beginPath(); g.arc(-300, 14, 28, .3, Math.PI - .5); g.stroke(); g.fillStyle = '#ff9aaa'; g.globalAlpha = .6; g.beginPath(); g.arc(-270, 10, 12, 0, 7); g.fill(); g.globalAlpha = 1;
  g.lineWidth = 9; g.fillStyle = '#3a7a4a'; g.beginPath(); g.ellipse(0, 0, 210, 140, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#5a9a5a'; g.lineWidth = 6; const hx = [[0, 0], [-110, -50], [110, -50], [-110, 50], [110, 50], [0, -95], [0, 95]];
  hx.forEach(([x, y]) => { g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; g.lineTo(x + Math.cos(a) * 50, y + Math.sin(a) * 36); } g.closePath(); g.fill(); g.stroke(); });
  g.fillStyle = '#e8d8a0'; g.beginPath(); g.ellipse(0, 130, 200, 22, 0, 0, Math.PI); g.fill(); g.stroke();
  g.restore();
}
function princessArt(g, w, h, t, o = {}) {
  g.save(); g.translate(w / 2, h); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK;
  // hair behind
  g.fillStyle = '#121018'; g.lineWidth = 8; g.beginPath(); g.moveTo(-110, -760); g.quadraticCurveTo(-170, -400, -120 + Math.sin(t * 2) * 10, -260); g.lineTo(120 + Math.sin(t * 2 + 1) * 10, -260); g.quadraticCurveTo(170, -400, 110, -760); g.closePath(); g.fill(); g.stroke();
  // layered kimono (junihitoe)
  [['#e04a6a', 210], ['#f2c14e', 190], ['#4aa0c8', 170], ['#f6eef4', 150]].forEach(([c, wd], i) => { g.fillStyle = c; g.lineWidth = 7; g.beginPath(); g.moveTo(-70 - i * 4, -560); g.quadraticCurveTo(-wd - 20, -260, -wd, -10); g.lineTo(wd, -10); g.quadraticCurveTo(wd + 20, -260, 70 + i * 4, -560); g.closePath(); g.fill(); g.stroke(); });
  g.fillStyle = '#e04a6a'; g.beginPath(); g.moveTo(-90, -560); g.lineTo(90, -560); g.lineTo(150, -10); g.lineTo(-150, -10); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#fff'; for (let k = 0; k < 9; k++) { const x = -100 + (k * 47) % 200, y = -480 + (k * 71) % 420; for (let p = 0; p < 5; p++) { const a = p / 5 * 6.28; g.beginPath(); g.arc(x + Math.cos(a) * 10, y + Math.sin(a) * 10, 7, 0, 7); g.fill(); } }
  g.fillStyle = GOLD; g.fillRect(-100, -420, 200, 40); g.strokeRect(-100, -420, 200, 40);
  // sleeves + hands holding box
  const give = o.give ?? 0;
  [-1, 1].forEach(s => { g.fillStyle = '#e04a6a'; g.lineWidth = 7; g.beginPath(); g.moveTo(s * 80, -540); g.quadraticCurveTo(s * 200, -470 + give * 40, s * (60 + give * 30), -360 - give * 60); g.lineTo(s * 20, -380 - give * 60); g.quadraticCurveTo(s * 120, -440, s * 60, -520); g.closePath(); g.fill(); g.stroke(); });
  if (o.box) boxArt(g, give * 60, -420 - give * 70, .9, 0, t);
  // head
  g.fillStyle = '#fff6ee'; g.lineWidth = 7; g.beginPath(); g.ellipse(0, -650, 92, 104, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#121018'; g.beginPath(); g.moveTo(-100, -650); g.quadraticCurveTo(-110, -790, 0, -770); g.quadraticCurveTo(110, -790, 100, -650); g.quadraticCurveTo(60, -730, 0, -720); g.quadraticCurveTo(-60, -730, -100, -650); g.closePath(); g.fill(); g.stroke();
  // kanzashi + tiara
  g.fillStyle = GOLD; g.beginPath(); g.moveTo(-60, -770); g.lineTo(-30, -830); g.lineTo(0, -790); g.lineTo(30, -830); g.lineTo(60, -770); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#ff6a8a'; [[-80, -760], [84, -756]].forEach(([x, y]) => { for (let p = 0; p < 5; p++) { const a = p / 5 * 6.28; g.beginPath(); g.arc(x + Math.cos(a) * 12, y + Math.sin(a) * 12, 9, 0, 7); g.fill(); } });
  [-1, 1].forEach(s => { g.fillStyle = INK; g.beginPath(); g.ellipse(s * 36, -650, 9, 14, 0, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(s * 20, -682); g.lineTo(s * 52, -678); g.stroke(); g.fillStyle = '#ff9aaa'; g.globalAlpha = .5; g.beginPath(); g.arc(s * 52, -620, 14, 0, 7); g.fill(); g.globalAlpha = 1; });
  g.fillStyle = '#c22d4a'; g.beginPath(); g.ellipse(0, -605, 14, 8, 0, 0, 7); g.fill();
  g.restore();
}
function jellyTex() { return ctex(128, 192, (g) => { const gr = g.createRadialGradient(64, 50, 4, 64, 50, 60); gr.addColorStop(0, 'rgba(255,220,255,.95)'); gr.addColorStop(1, 'rgba(255,120,220,.3)'); g.fillStyle = gr; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(64, 60, 50, Math.PI, 0); g.quadraticCurveTo(64, 80, 14, 60); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,170,240,.9)'; g.lineWidth = 4; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(30 + k * 17, 70); g.quadraticCurveTo(20 + k * 17, 120, 34 + k * 17, 180); g.stroke(); } }); }

// ---- sets ----
function minka(scene, x, z, ry = 0, s = 1, modern = false) {
  const g = new THREE.Group();
  const wallT = modern ? TX.planks('#c8a878', [2, 1]) : TX.planks('#8a6a4a', [2, 1]);
  const w = M(new THREE.BoxGeometry(4, 2.4, 3), toon(0xffffff, { map: wallT }), .04); w.position.y = 1.2; g.add(w);
  const shoji = M(new THREE.PlaneGeometry(2.4, 1.4), toon(0xffffff, { map: ctex(128, 128, (c) => { c.fillStyle = modern ? '#fff4d8' : '#f2ead8'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#5a3a1a'; c.lineWidth = 4; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, 128); c.moveTo(0, i * 32); c.lineTo(128, i * 32); c.stroke(); } }), emissive: new THREE.Color(modern ? '#ffd090' : '#000000'), emissiveIntensity: modern ? .4 : 0 }), 0); shoji.position.set(0, 1.2, 1.52); g.add(shoji);
  const rs = new THREE.Shape(); rs.moveTo(-2.8, 0); rs.lineTo(0, modern ? 1.4 : 2.2); rs.lineTo(2.8, 0); rs.lineTo(-2.8, 0);
  const rg = new THREE.ExtrudeGeometry(rs, { depth: 4, bevelEnabled: false }); rg.translate(0, 0, -2);
  const roofTex = modern ? TX.stripes('#3a4a6a', '#2a3a5a', 16, [1, 1], false) : ctex(256, 256, (c, ww, hh) => { c.fillStyle = '#b8954a'; c.fillRect(0, 0, ww, hh); c.strokeStyle = '#7a5a2a'; c.lineWidth = 3; for (let i = 0; i < 300; i++) { const xx = R(0, ww), yy = R(0, hh); c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + R(-3, 3), yy + R(12, 26)); c.stroke(); } }, [2, 2]);
  const roof = M(rg, toon(0xffffff, { map: roofTex }), .05); roof.position.y = 2.4; g.add(roof);
  if (modern) { [-1.3, 1.3].forEach(lx => { const l = M(new THREE.CylinderGeometry(.22, .22, .5, 12), basic(0xff6a3a), .02); l.position.set(lx, 2.1, 1.8); g.add(l); glow(g, lx, 2.1, 1.9, 1.4, '#ff8a4a', .6); }); }
  at(g, x, 0, z, ry, s); scene.add(g); return g;
}
function beach(scene, o = {}) {
  const sk = o.sky || ['#4a8ad8', '#9ac8f0', '#ffe8c8'];
  sky(scene, sk[0], sk[1], sk[2], { fog: [o.fogc || 0xd8e8f0, 40, 400], stars: o.stars });
  lights(scene, { sky: 0xfff4e0, ground: 0xc8a878, sun: o.sunC || 0xfff0d0, sunI: 2.2, hemi: 1.4, sunPos: [6, 12, 8] });
  const sand = M(new THREE.PlaneGeometry(400, 200), toon(0xffffff, { map: TX.ground('#e8d0a0', [50, 25]) }), 0); sand.rotation.x = -Math.PI / 2; sand.position.z = 90; scene.add(sand);
  const sea = M(new THREE.PlaneGeometry(600, 400), toon(0xffffff, { map: TX.water('#2f7ec8', [60, 40]) }), 0); sea.rotation.x = -Math.PI / 2; sea.position.set(0, .05, -210); scene.add(sea);
  sea.userData.update = (t) => { sea.material.map.offset.y = t * .05; };
  const foam = M(new THREE.PlaneGeometry(600, 1.2), basic(0xf4fbff), 0); foam.rotation.x = -Math.PI / 2; foam.position.set(0, .07, -10); scene.add(foam); foam.userData.update = (t) => { foam.position.z = -10 + Math.sin(t * 1.2) * .6; };
  for (let i = 0; i < 10; i++) { const sx = i % 2 ? 1 : -1; rock(scene, sx * R(3, 16), .2, R(-9, 2), R(.4, 1.1), '#7a7672'); }
  // black pines + torii on a rock islet
  for (let i = 0; i < 10; i++) tree(scene, (i % 2 ? 1 : -1) * R(11, 30), 0, R(-2, 14), R(1.2, 2), '#2a5a3a', '#5a3a1e', i % 2 ? 'pine' : 'round');
  rock(scene, 10, .5, -30, 4, '#6a6662');
  const tg = new THREE.Group(); [-1.2, 1.2].forEach(x => { const p = M(new THREE.CylinderGeometry(.18, .2, 4, 10), '#d8402a', .03); p.position.set(x, 2, 0); tg.add(p); }); const k1 = M(new THREE.BoxGeometry(3.8, .3, .4), '#1a1a1a', .03); k1.position.y = 4.1; tg.add(k1); const k2 = M(new THREE.BoxGeometry(3, .22, .3), '#d8402a', .03); k2.position.y = 3.4; tg.add(k2);
  at(tg, 10, 3, -30, .3, 1); scene.add(tg);
  // fishing boat + net poles
  const boat = M(new THREE.BoxGeometry(3.4, .6, 1.1), toon(0xffffff, { map: TX.planks('#8a6a4a', [2, 1]) }), .04); boat.position.set(-6, .3, -4); boat.rotation.y = .4; scene.add(boat);
  const mast = M(new THREE.CylinderGeometry(.05, .05, 3, 6), '#5a3a1e', .02); mast.position.set(-6, 1.8, -4); scene.add(mast);
  for (let i = 0; i < 3; i++) { const p = M(new THREE.CylinderGeometry(.06, .06, 2.4, 6), '#6a4a2a', .02); p.position.set(5 + i * 1.6, 1.2, 1); scene.add(p); }
  const net = M(new THREE.PlaneGeometry(3.2, 1.6), toon(0xffffff, { map: ctex(128, 64, (c) => { c.strokeStyle = '#5a4a3a'; c.lineWidth = 2; for (let i = 0; i < 128; i += 8) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + 16, 64); c.moveTo(i + 16, 0); c.lineTo(i, 64); c.stroke(); } }), transparent: true, side: THREE.DoubleSide, alphaTest: .1 }), 0); net.position.set(6.6, 1.5, 1); scene.add(net);
  for (let i = 0; i < 6; i++) cloud(scene, R(-200, 200), R(50, 100), R(-420, -300), R(4, 7), 0xffffff);
  if (o.village) o.village.forEach(([x, z, r]) => minka(scene, x, z, r, 1, o.modern));
  // shells
  for (let i = 0; i < 20; i++) { const sh = M(new THREE.SphereGeometry(.1, 8, 6, 0, 6.3, 0, 1.4), ['#f4d8c8', '#ffe8e0', '#e8c8a8'][i % 3], .01); sh.position.set(R(-8, 8), .02, R(-6, 6)); scene.add(sh); }
}
function underwater(scene) {
  sky(scene, '#0a2a5a', '#1a5a9a', '#3a9ac8', { fog: [0x2a7ab0, 8, 90] });
  lights(scene, { sky: 0x9ae0ff, ground: 0x2a4a6a, sun: 0xc8f0ff, sunI: 1.8, hemi: 1.4, sunPos: [0, 20, 4] });
  const fl = M(new THREE.PlaneGeometry(300, 300), toon(0xffffff, { map: TX.ground('#d8c89a', [40, 40]) }), 0); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const cc = ['#ff6a7a', '#ff9a4a', '#c86aff', '#ffd24a', '#4ad8c8'];
  for (let i = 0; i < 40; i++) { const x = R(-14, 14), z = R(-20, 6); if (Math.abs(x) < 2.5 && z > -6) continue; const k = i % 3; const c = cc[i % 5];
    if (k === 0) { const m = M(new THREE.ConeGeometry(R(.3, .6), R(1, 2.2), 7), c, .03); m.position.set(x, .6, z); scene.add(m); }
    else if (k === 1) { const m = M(new THREE.SphereGeometry(R(.4, .8), 12, 8), toon(c), .03); m.scale.y = .6; m.position.set(x, .2, z); scene.add(m); }
    else { const sw = new THREE.Group(); for (let j = 0; j < 4; j++) { const s = M(new THREE.CylinderGeometry(.05, .08, 1, 6), '#3aa05a', .015); s.position.y = .5 + j; sw.add(s); } sw.position.set(x, 0, z); scene.add(sw); const ph = R(0, 6); sw.userData.update = (t) => { sw.children.forEach((s, j) => { s.position.x = Math.sin(t * 1.5 + ph + j * .6) * .15 * j; }); }; } }
  // rays
  const rt = ctex(64, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); });
  for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 26), new THREE.MeshBasicMaterial({ map: rt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); r.position.set(-12 + i * 4, 12, -14 + R(-4, 4)); r.rotation.z = .25; scene.add(r); }
  particles(scene, 70, { tex: dotTex('#e8fbff'), size: .14, box: [-10, 10, 0, 12, -20, -2], vel: [0, .6, 0], jitter: .3, add: true });
  // fish school
  const ft = ctex(64, 32, (g) => { g.fillStyle = '#ffb04a'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(26, 16, 20, 10, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(44, 16); g.lineTo(60, 6); g.lineTo(60, 26); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(16, 14, 3, 0, 7); g.fill(); });
  particles(scene, 40, { tex: ft, size: .7, box: [-12, 12, 3, 8, -18, -6], vel: [-1.2, 0, 0], jitter: .4 });
}
function palace(scene, x, y, z, s = 1) {
  const g = new THREE.Group(); const red = '#d8402a', roofC = '#1f6a6a';
  for (let lv = 0; lv < 3; lv++) {
    const w = 8 - lv * 2.2, hgt = 2.4;
    const bx = M(new THREE.BoxGeometry(w, hgt, w * .7), toon(red), .05); bx.position.y = lv * 3.4 + hgt / 2; g.add(bx);
    for (let k = -2; k <= 2; k++) { const p = M(new THREE.CylinderGeometry(.14, .14, hgt, 8), '#f2c14e', .02); p.position.set(k * w / 5, lv * 3.4 + hgt / 2, w * .35 + .05); g.add(p); }
    const rf = M(new THREE.CylinderGeometry(w * .45, w * .82, 1.1, 4, 1), roofC, .05); rf.rotation.y = Math.PI / 4; rf.scale.z = .75; rf.position.y = lv * 3.4 + hgt + .5; g.add(rf);
    [-1, 1].forEach(sx => { const tip = M(new THREE.ConeGeometry(.2, .8, 6), GOLD, .02); tip.position.set(sx * w * .6, lv * 3.4 + hgt + .2, w * .4); tip.rotation.z = -sx * 1.1; g.add(tip); });
    const lw = M(new THREE.PlaneGeometry(w * .5, 1), basic(0xffe08a), 0); lw.position.set(0, lv * 3.4 + 1.3, w * .35 + .02); g.add(lw);
  }
  const top = M(new THREE.SphereGeometry(.5, 12, 10), basic(0xfff0a0), .03); top.position.y = 11.2; g.add(top); glow(g, 0, 11.2, 0, 5, '#fff0a0', .6);
  for (let i = 0; i < 6; i++) { const l = M(new THREE.SphereGeometry(.35, 10, 8), basic(0xff8a5a), .02); l.position.set(-4 + i * 1.6, 2.8, 3.4); g.add(l); glow(g, -4 + i * 1.6, 2.8, 3.6, 1.6, '#ff9a6a', .6); }
  at(g, x, y, z, 0, s); scene.add(g); return g;
}
function base(o = {}) { const scene = new THREE.Scene(); const cam = camera(o.fov || 50); return { scene, camera: cam, heroes: [], bills: [] }; }
const OLDV = [[-7, -2, .5], [-12, 3, .7], [8, 3, -.6]], NEWV = [[-8, -1, .4], [-13, 3, .7], [8, -1, -.5], [13, 3, -.8], [-7, -7, .3], [7, -7, -.3]];
const LANDV = [[-6, 9, Math.PI + .3], [0, 12, Math.PI], [6, 9, Math.PI - .3], [-11, 13, Math.PI + .5], [11, 13, Math.PI - .5], [-3, 17, Math.PI], [4, 18, Math.PI]];
const E = 52.2;
const shots = [
  { t0: 0, t1: 3.2, name: 'hook box', build() {
    const b = base(); beach(b.scene, { village: OLDV });
    const sm = glow(b.scene, .6, 2.2, 2, 2.6, '#e8f0ff', .4);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .4, 0, 1.6); b.heroes.push(h);
    const c = kf([[0, [.6, 2.4, 5.4], [.4, 2.1, 1.6]], [3.2, [1.6, 3, 9.6], [.4, 2.4, 0]]]);
    b.update = (t) => { c(b.camera, t); sm.material.opacity = .3 + .15 * Math.sin(t * 4); h.pose({ expr: 'smug', talking: true, item: 'box', lid: .08 + .06 * Math.sin(t * 6), armR: 1.4, armL: .4 }); };
    return b; } },
  { t0: 3.2, t1: 5.6, name: 'save turtle', build() {
    const b = base(); beach(b.scene, { village: OLDV });
    const tu = new Bill(b.scene, 700, 400, 1.6, (g, w, h, t) => turtleArt(g, w, h, t)); tu.mesh.position.set(-.8, 0, 1); b.bills.push(tu);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.4, 0, 1.4); b.heroes.push(h);
    const c = kf([[0, [-1, 1.6, 6.8], [.2, 1.2, 1]], [2.4, [1.6, 2.4, 7.4], [.2, 1.4, 0]]]);
    b.update = (t) => { c(b.camera, t); tu.redraw(t); tu.mesh.position.z = 1 - t * .6; h.pose({ expr: 'happy', talking: true, item: 'rod', armR: .8, armL: 1.4, look: -1 }); };
    return b; } },
  { t0: 5.6, t1: 9.7, name: 'dive to palace', build() {
    const b = base({ fov: 54 }); underwater(b.scene); palace(b.scene, 0, 0, -22, 1.1);
    const grp = new THREE.Group(); b.scene.add(grp);
    const tu = new Bill(grp, 700, 400, 2.4, (g, w, h, t) => turtleArt(g, w, h, t, { swim: true }), { center: true }); tu.mesh.position.set(0, 0, 0);
    const h = new Hero(grp, cos, 2.6); at(h.mesh, .2, .3, -.1); b.heroes.push(h); b.bills.push(tu);
    const bub = particles(b.scene, 40, { tex: dotTex('#ffffff'), size: .2, box: [-2, 2, 0, 14, -4, 2], vel: [0, 1.4, 0], add: true });
    const c = kf([[0, [2, 12, 8], [0, 10, -2]], [4.1, [3, 4.6, 6], [0, 3.6, -14]]]);
    b.update = (t) => { const u = ss(0, 4.1, t); grp.position.set(Math.sin(t) * .5, lerp(11, 3.5, u), lerp(-1, -8, u)); tu.redraw(t); c(b.camera, t); h.pose({ expr: 'happy', talking: true, armL: 2.4, armR: 2.2, shadow: false, prop: false }); };
    return b; } },
  { t0: 9.7, t1: 13.7, name: 'feast jellyfish', build() {
    const b = base(); underwater(b.scene); palace(b.scene, 0, 0, -16, .9);
    const tb = M(new THREE.BoxGeometry(5, .3, 1.6), '#8a2a22', .04); tb.position.set(0, .8, .2); b.scene.add(tb);
    [-2, 2].forEach(x => { const l = M(new THREE.BoxGeometry(.2, .8, 1.2), '#5a1a14', .02); l.position.set(x, .4, .2); b.scene.add(l); });
    const food = ['#ff8a7a', '#f4f0e8', '#ffd24a', '#7ad86a', '#ff6a5a'];
    for (let i = 0; i < 9; i++) { const p = M(new THREE.CylinderGeometry(.3, .26, .08, 16), '#f4f4f4', .015); p.position.set(-2.2 + i * .55, 1, .2 + (i % 2 ? .3 : -.3)); b.scene.add(p); const f = M(new THREE.SphereGeometry(.18, 10, 6), food[i % 5], .015); f.scale.y = .6; f.position.set(p.position.x, 1.1, p.position.z); b.scene.add(f); }
    const jt = jellyTex(); const jel = []; for (let i = 0; i < 12; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: jt, transparent: true, depthWrite: false })); const k = R(.8, 1.6); s.scale.set(k, k * 1.5, 1); s.userData = { x: R(-6, 6), y: R(2.5, 8), z: R(-10, -2), ph: R(0, 6) }; b.scene.add(s); jel.push(s); glow(b.scene, s.userData.x, s.userData.y, s.userData.z, 2.2, '#ff9af0', .35); }
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .2, 0, -.6); b.heroes.push(h);
    const c = kf([[0, [-2.6, 3.4, 7.6], [0, 2.4, -1]], [4, [2.2, 2.6, 6.6], [0, 2.6, -1]]]);
    b.update = (t) => { c(b.camera, t); jel.forEach(s => { const u = s.userData; s.position.set(u.x + Math.sin(t * .5 + u.ph) * .4, u.y + Math.sin(t * 1.6 + u.ph) * .4, u.z); }); h.pose({ expr: 'happy', talking: true, item: 'chopsticks', armR: 1.2 + Math.sin(t * 4) * .2, armL: .4, look: Math.sin(t) }); };
    return b; } },
  { t0: 13.7, t1: 17.4, name: 'princess gift', build() {
    const b = base(); underwater(b.scene); palace(b.scene, 0, 0, -12, .8);
    const pr = new Bill(b.scene, 600, 900, 4, (g, w, h, t) => princessArt(g, w, h, t, { box: true, give: ss(1, 2.4, t) })); pr.mesh.position.set(-1.2, 0, -.4); b.bills.push(pr);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.6, 0, .8); b.heroes.push(h);
    const c = kf([[0, [-2.4, 3, 8], [-.4, 2.6, -.4]], [3.7, [.6, 2.6, 6.6], [.2, 2.4, 0]]]);
    b.update = (t) => { c(b.camera, t); pr.redraw(t); h.pose({ expr: t > 2 ? 'happy' : 'smug', talking: true, armL: lerp(.3, 1.4, ss(1.6, 2.6, t)), armR: .3, look: -1 }); };
    return b; } },
  { t0: 17.4, t1: 20.0, name: 'never open it', build() {
    const b = base(); underwater(b.scene); palace(b.scene, 2, 0, -14, .8);
    const bx = new Bill(b.scene, 400, 400, 1.8, (g, w, h, t) => { boxArt(g, 200, 260, 1.4, 0, t); const k = ss(1.2, 1.5, t); if (k > 0) { g.save(); g.translate(200, 200); g.scale(k, k); g.strokeStyle = RED; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 170, 0, 7); g.moveTo(-120, -120); g.lineTo(120, 120); g.stroke(); g.restore(); } }, { center: true }); bx.mesh.position.set(0, 2.2, 0); b.bills.push(bx);
    const gl = glow(b.scene, 0, 2.2, -.4, 4, '#ffd27a', .4);
    const c = kf([[0, [1.6, 2.6, 6], [0, 2.2, 0]], [2.6, [-.4, 2.3, 3.8], [0, 2.2, 0]]]);
    b.update = (t) => { c(b.camera, t); bx.redraw(t); bx.mesh.rotation.z = Math.sin(t * 2) * .05; };
    return b; } },
  { t0: 20.0, t1: 23.4, name: 'village gone', build() {
    const b = base(); beach(b.scene, { village: LANDV, modern: true, sky: ['#5a7ac0', '#c8a8c0', '#f0d0b0'] });
    const tu = new Bill(b.scene, 700, 400, 1.6, (g, w, h, t) => turtleArt(g, w, h, t, { swim: true })); tu.mesh.position.set(-3, 0, -9); b.bills.push(tu);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, -3); b.heroes.push(h);
    const c = kf([[0, [-.4, 2, -8], [0, 2, 2]], [1.5, [-1, 2.6, -7.4], [0, 2, 3]], [3.4, [.6, 4, 9], [0, 2.4, -2]]]);
    b.update = (t) => { c(b.camera, t); tu.redraw(t); tu.mesh.position.z = -9 - t * .8; h.mesh.position.z = -3 + Math.min(t, 1.6) * 1.2; h.pose({ expr: t > 1.6 ? 'shock' : 'happy', talking: true, item: 'box', armR: 1.2, armL: .3, walk: t < 1.6 ? 1 : 0, look: 0 }); };
    return b; } },
  { t0: 23.4, t1: 25.8, name: 'new houses strangers', build() {
    const b = base(); beach(b.scene, { village: LANDV, modern: true, sky: ['#5a7ac0', '#c8a8c0', '#f0d0b0'] });
    const sil = []; for (let i = 0; i < 4; i++) { const s = new Bill(b.scene, 200, 400, 2.2, (g, w, h) => { g.fillStyle = 'rgba(30,30,50,.75)'; g.beginPath(); g.arc(100, 80, 50, 0, 7); g.fill(); g.beginPath(); g.ellipse(100, 260, 70, 140, 0, 0, 7); g.fill(); g.fillStyle = '#ffe08a'; g.beginPath(); g.arc(84, 74, 7, 0, 7); g.arc(116, 74, 7, 0, 7); g.fill(); }, { fog: true }); s.mesh.position.set([-5, -2.5, 3, 5.5][i], 0, [1, 3.5, 4.5, 1.5][i]); sil.push(s); b.bills.push(s); }
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, -1); b.heroes.push(h);
    const c = kf([[0, [0, 4, -7], [0, 2, 3]], [2.4, [2.4, 3, -6], [0, 2, 3]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'worried', talking: true, item: 'box', armR: 1.2, armL: .3, look: Math.sin(t * 3) }); };
    return b; } },
  { t0: 25.8, t1: 28.8, name: 'old stories', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#5a7ac0', '#c8a8c0', '#f0d0b0'] });
    const st = new Bill(b.scene, 400, 600, 2.6, (g, w, h) => { g.fillStyle = '#8a8680'; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.moveTo(60, 590); g.lineTo(60, 120); g.quadraticCurveTo(200, 20, 340, 120); g.lineTo(340, 590); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#5a7a4a'; g.beginPath(); g.ellipse(90, 560, 60, 30, 0, 0, 7); g.fill(); g.fillStyle = '#2a2622'; g.font = '700 44px Fredoka'; g.textAlign = 'center'; ['THE LEGEND', 'OF THE', 'FISHERMAN', 'WHO VANISHED', '300 YEARS AGO'].forEach((s, i) => g.fillText(s, 200, 190 + i * 70)); }, { face: false });
    st.mesh.position.set(-.8, 0, 0); st.mesh.rotation.y = .2; b.bills.push(st);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.4, 0, 1.2); b.heroes.push(h);
    const c = kf([[0, [-.6, 1.8, 3.8], [-.8, 1.6, 0]], [3, [1.4, 2.6, 7.2], [.2, 1.8, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'sad', talking: true, item: 'box', armR: 1.2, armL: .3, look: -1 }); };
    return b; } },
  { t0: 28.8, t1: 32.8, name: 'timelapse 300 years', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true });
    const sun = glow(b.scene, 0, 30, -200, 40, '#fff0a0', .9);
    const cnt = new Bill(b.scene, 512, 256, 2, (g, w, h, t) => { const n = Math.floor(ss(.2, 3.6, t) * 300); g.font = '700 120px Fredoka'; g.textAlign = 'center'; g.lineWidth = 18; g.strokeStyle = INK; g.fillStyle = '#ffd23f'; g.strokeText(n + ' YRS', 256, 170); g.fillText(n + ' YRS', 256, 170); }, { center: true, order: 3 });
    cnt.mesh.position.set(0, 4.6, 0); b.bills.push(cnt);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const c = kf([[0, [0, 3, 6], [0, 3.2, 0]], [4, [0, 3.2, 9], [0, 3.4, 0]]]);
    const dark = new THREE.Color('#14183a'), lite = new THREE.Color('#ffffff');
    b.update = (t) => { c(b.camera, t); b.camera.rotation.z += Math.sin(t * 2) * .03; cnt.redraw(t); const a = t * 6; sun.position.set(Math.cos(a) * 200, Math.sin(a) * 120, -200); const d = .5 + .5 * Math.sin(a); b.scene.traverse(o => { if (o.isHemisphereLight) o.intensity = .4 + d * 1.2; }); h.pose({ expr: 'shock', talking: true, item: 'box', armR: 1.2, armL: 2.4 }); };
    return b; } },
  { t0: 32.8, t1: 35.2, name: 'all you have', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#3a4a90', '#c87a8a', '#f0a080'], sunC: 0xffb080 });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, .5, 0); b.heroes.push(h);
    const rk = rock(b.scene, 0, .2, -.2, .7, '#7a7672');
    const c = kf([[0, [2.4, 2.8, 7], [0, 2.4, 0]], [2.4, [.6, 2.6, 5.4], [0, 2.4, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'sad', talking: true, item: 'box', armR: 1.1, armL: 1.1 }); };
    return b; } },
  { t0: 35.2, t1: 36.9, name: 'lift the lid', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#3a4a90', '#c87a8a', '#f0a080'], sunC: 0xffb080 });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const gl = glow(b.scene, .3, 1.9, .3, 2, '#ffffff', 0);
    const c = kf([[0, [.4, 2.2, 3.6], [.2, 1.9, 0]], [1.7, [.3, 2.2, 3.2], [.2, 2, 0]]]);
    b.update = (t) => { c(b.camera, t); const l = ss(.4, 1.5, t); gl.material.opacity = l * .7; h.pose({ expr: 'determined', talking: true, item: 'box', lid: l, armR: 1.2, armL: .4, lookY: .6 }); };
    return b; } },
  { t0: 36.9, t1: 38.8, name: 'smoke pours', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#3a4a90', '#c87a8a', '#f0a080'], sunC: 0xffb080 });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const sm = particles(b.scene, 90, { tex: dotTex('#f4f4ff'), size: 1.6, box: [-1.2, 1.2, 1.6, 7, -.5, 1.2], vel: [0, 1.6, 0], jitter: .6, opacity: .8 });
    const c = kf([[0, [1.6, 2.6, 7], [0, 2.6, 0]], [1.9, [2.6, 3.4, 9], [0, 3.2, 0]]]);
    b.update = (t) => { c(b.camera, t); sm.material.opacity = .4 + ss(0, .6, t) * .45; h.pose({ expr: 'squeeze', talking: true, item: 'box', lid: 1, armR: 1.2, armL: 1.4 }); };
    return b; } },
  { t0: 38.8, t1: 40.6, name: 'silver hair', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#3a4a90', '#c87a8a', '#f0a080'], sunC: 0xffb080 });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const sm = particles(b.scene, 40, { tex: dotTex('#f4f4ff'), size: 1.2, box: [-3, 3, 0, 6, -2, -.5], vel: [.3, .5, 0], jitter: .6, opacity: .5 });
    const sp = particles(b.scene, 30, { tex: dotTex('#ffffff'), size: .18, box: [-1, 1, 2.6, 3.6, .2, .8], vel: [0, .4, 0], add: true });
    const c = kf([[0, [.4, 2.9, 4.6], [0, 2.7, 0]], [1.8, [-.4, 2.9, 3.8], [0, 2.7, 0]]]);
    const H0 = new THREE.Color('#6e4426'), H1 = new THREE.Color('#e4e8ee');
    b.update = (t) => { c(b.camera, t); const u = ss(.2, 1.2, t); h.pose({ expr: 'shock', talking: true, item: 'none', hair: '#' + H0.clone().lerp(H1, u).getHexString(), armR: 1.6, armL: 1.6 }); };
    return b; } },
  { t0: 40.6, t1: 42.8, name: 'beard to knees', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#3a4a90', '#c87a8a', '#f0a080'], sunC: 0xffb080 });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 0, 0, 0); b.heroes.push(h);
    const c = kf([[0, [.4, 2.8, 4.4], [0, 2.6, 0]], [2.2, [.8, 1.8, 6.2], [0, 1.4, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'shock', talking: true, item: 'none', hair: '#e4e8ee', beard: ss(0, 1.8, t), old: true, armR: .7, armL: .7, lookY: 1 }); };
    return b; } },
  { t0: 42.8, t1: 45.6, name: 'caught up', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#3a4a90', '#c87a8a', '#f0a080'], sunC: 0xffb080 });
    const lv = particles(b.scene, 30, { tex: dotTex('#e8a04a', false), size: .2, box: [-4, 4, 0, 6, -2, 2], vel: [.6, -.6, 0], jitter: .5 });
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, .4, 0, .4); b.heroes.push(h);
    const c = kf([[0, [-2.4, 2.4, 7.6], [0, 2, 0]], [2.8, [1, 2.2, 7], [.2, 2, 0]]]);
    b.update = (t) => { c(b.camera, t); h.pose({ expr: 'sad', talking: true, item: 'cane', hair: '#e4e8ee', beard: 1, old: true, armR: .2, armL: .3, lean: .12, bob: .4 }); };
    return b; } },
  { t0: 45.6, t1: 49.4, name: 'smoke map', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#3a4a90', '#c87a8a', '#f0a080'], sunC: 0xffb080 });
    const mp = new Bill(b.scene, 512, 512, 4, (g, w, h2, t) => { const k = ss(.2, 1.6, t); g.globalAlpha = .9 * k; g.fillStyle = '#f4f4ff'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(256 + Math.cos(i * .45) * 190 * (.6 + .4 * k), 256 + Math.sin(i * .45) * 150 * (.6 + .4 * k), 70, 0, 7); g.fill(); }
      g.globalAlpha = k; g.strokeStyle = '#3a5a9a'; g.lineWidth = 8; g.beginPath(); g.moveTo(120, 330); g.quadraticCurveTo(200, 240, 180, 200); g.quadraticCurveTo(300, 140, 380, 180); g.stroke(); g.setLineDash([18, 14]); g.strokeStyle = RED; g.lineWidth = 10; g.beginPath(); g.moveTo(160, 320); const u = ss(1, 3.4, t); for (let s = 0; s <= u; s += .05) g.lineTo(160 + s * 210, 320 - Math.sin(s * 3) * 60 - s * 60); g.stroke(); g.setLineDash([]);
      g.strokeStyle = RED; g.lineWidth = 12; g.beginPath(); g.moveTo(350, 180); g.lineTo(390, 220); g.moveTo(390, 180); g.lineTo(350, 220); g.stroke(); g.globalAlpha = 1; }, { center: true });
    mp.mesh.position.set(0, 4.4, -.5); b.bills.push(mp);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.6, 0, 1); b.heroes.push(h);
    const c = kf([[0, [1.4, 2.6, 8.4], [.4, 3.4, 0]], [3.8, [-.4, 3.2, 7.2], [0, 4, -.5]]]);
    b.update = (t) => { c(b.camera, t); mp.redraw(t); h.pose({ expr: 'happy', talking: true, item: 'cane', hair: '#e4e8ee', beard: 1, old: true, armR: .2, armL: .3, lookY: -1, look: -1 }); };
    return b; } },
  { t0: 49.4, t1: E, name: 'turtle waiting', build() {
    const b = base(); beach(b.scene, { village: NEWV, modern: true, sky: ['#2a3a80', '#e08a7a', '#ffc890'], sunC: 0xffa070 });
    const sun = glow(b.scene, -40, 12, -260, 90, '#ffd08a', .9);
    const tu = new Bill(b.scene, 700, 400, 1.8, (g, w, h, t) => turtleArt(g, w, h, t)); tu.mesh.position.set(-.6, 0, -8.6); b.bills.push(tu);
    const hs = new Bill(b.scene, 256, 256, .8, (g, w, h2, t) => { const s = 40; g.fillStyle = '#ff6b8a'; g.strokeStyle = INK; g.lineWidth = 6; const x = 128, y = 128 + Math.sin(t * 3) * 10; g.beginPath(); g.moveTo(x, y + s); g.bezierCurveTo(x - s * 1.6, y, x - s * .8, y - s * 1.2, x, y - s * .4); g.bezierCurveTo(x + s * .8, y - s * 1.2, x + s * 1.6, y, x, y + s); g.fill(); g.stroke(); }, { center: true }); hs.mesh.position.set(-1.4, 2.2, -8.6); b.bills.push(hs);
    const h = new Hero(b.scene, cos, 3.2); at(h.mesh, 1.2, 0, -2); b.heroes.push(h);
    const c = kf([[0, [2.6, 2, 3.4], [.4, 1.4, -6]], [2.8, [3.2, 3.4, 6.4], [0, 1.6, -6]]]);
    b.update = (t) => { c(b.camera, t); tu.redraw(t); hs.redraw(t); h.mesh.position.z = -2 - t * .9; h.pose({ expr: 'happy', talking: true, item: 'cane', hair: '#e4e8ee', beard: 1, old: true, armR: .2, armL: .3, walk: .6, look: -1 }); };
    return b; } },
];
buildFilm(shots, E);
ready();
