// Sisyphus chained up Death (Pherecydes, FGrH 3 F 119 via schol. Iliad 6.153; Theognis 702-712; Odyssey 11.593-600).
// Zeus sent Death (Thanatos) for King Sisyphus of Corinth; Sisyphus bound Death in strong chains, so no mortal could die until
// Ares freed Death and handed Sisyphus over. Before dying, Sisyphus told his wife Merope not to give him funeral rites; in the
// underworld he complained to Persephone that he was unburied and was let go back to the living to punish her. He did not
// return and lived to old age. After his second death the gods set him to roll a boulder up a hill; just before the top it
// always rolls back down.
// V11 look via kit11.js. Fast pace: ~30.2 s, 101 words, ~201 wpm, 20 shots.
import { THREE, at, shade, INK, SKIN, Bill, Hero, setWords, buildFilm, ready, VO, ss, clamp, lerp, FILM, W, H, R } from '../engine.js';
import { loadPlates } from '../engine.js';
import { setPlates, textBurst, base, P, finish, fgRel, shafts, ground, animFg, motes, softShadow, applyPunch, looksPost } from './kit11.js';

const PL = await loadPlates(Object.fromEntries(['hall', 'hallLow', 'hallSide', 'floor', 'field', 'under', 'underRev', 'hill', 'hillLow', 'hillHigh'].map(k => [k, `/plates/sisyphus/${k}.jpg`])));
setPlates(PL);
const words = await (await fetch('/data/sisyphus.words.json')).json();
VO.env = await (await fetch('/data/sisyphus.env.json')).json();
setWords(words, []);

const GOLD = '#f2c14e', IRON = '#6f7a86', BRONZE = '#c8863a', PURP = '#6a3a9a', RED = '#b3262a';
const LAMP = 0xffd8b0, DAYL = 0xfff1dc, UNDER = 0xd6d0ff, STYX = 0xc8e6ff, TART = 0xffc8c8;

function inkFill(g, col, lw = 8) { g.fillStyle = col; g.fill(); g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); }
function tri(g, a, b, c) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.closePath(); }
function link(g, x, y, ang, L) { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.ellipse(0, 0, L * .5, L * .3, 0, 0, 7); g.stroke(); g.strokeStyle = '#8d98a6'; g.lineWidth = 7; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, L * .5, L * .3, 0, 3.6, 4.6); g.stroke(); g.restore(); }
function padlock(g, x, y, s = 1, shut = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(0, -30 - (1 - shut) * 34, 30, Math.PI, 0); g.lineTo(30, -30 + (1 - shut) * -34 + 20 * shut); g.stroke(); g.strokeStyle = '#c9d1d8'; g.lineWidth = 8; g.stroke();
  g.beginPath(); g.roundRect(-46, -34, 92, 76, 14); inkFill(g, GOLD, 7); g.fillStyle = INK; g.beginPath(); g.arc(0, -4, 9, 0, 7); g.fill(); g.fillRect(-4, -4, 8, 24); g.restore(); }
function star(g, x, y, r) { if (r < 2) return; g.fillStyle = '#fffbe0'; g.beginPath(); for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .3 : r, a = k / 8 * Math.PI * 2; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
function thumbUp(g, x, y) { g.save(); g.translate(x, y); g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-26, -18, 50, 44, 16); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-12, -62, 22, 52, 11); g.fill(); g.stroke(); g.restore(); }
function grapes(g, x, y) { g.save(); g.translate(x, y); g.strokeStyle = '#3a6a2a'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -10); g.lineTo(4, -40); g.stroke(); g.fillStyle = '#3f9a48'; g.beginPath(); g.ellipse(18, -36, 20, 10, -.4, 0, 7); g.fill(); [[0, 0], [-16, 6], [16, 6], [-8, 22], [8, 22], [0, 38], [-20, -8], [20, -8]].forEach(([dx, dy]) => { g.beginPath(); g.arc(dx, dy + 10, 13, 0, 7); inkFill(g, '#7a3a9a', 4); }); g.restore(); }
function cane(g, x, y) { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(6, 330); g.moveTo(0, 0); g.quadraticCurveTo(-10, -50, -50, -40); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 9; g.stroke(); g.restore(); }
function spear(g, x, y, ang = 0) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 18; g.beginPath(); g.moveTo(0, 240); g.lineTo(0, -280); g.stroke(); g.strokeStyle = '#a8703a'; g.lineWidth = 9; g.stroke();
  g.beginPath(); g.moveTo(0, -400); g.quadraticCurveTo(34, -320, 16, -270); g.lineTo(-16, -270); g.quadraticCurveTo(-34, -320, 0, -400); inkFill(g, '#d8e0e8', 7); g.restore(); }
function sword(g, x, y, ang) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = '#5a3a1e'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-10, -6, 20, 46, 6); g.fill(); g.stroke(); g.fillStyle = BRONZE; g.beginPath(); g.roundRect(-34, -16, 68, 16, 6); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-14, -16); g.quadraticCurveTo(-24, -110, 0, -190); g.quadraticCurveTo(24, -110, 14, -16); g.closePath(); inkFill(g, '#d8e0e8', 6); g.restore(); }
function shield(g, x, y, col = '#b3262a') { g.save(); g.translate(x, y); g.beginPath(); g.arc(0, 0, 118, 0, 7); inkFill(g, BRONZE, 9); g.beginPath(); g.arc(0, 0, 90, 0, 7); inkFill(g, col, 6); g.fillStyle = GOLD; g.beginPath(); g.moveTo(0, -60); g.lineTo(18, -10); g.lineTo(60, 0); g.lineTo(18, 10); g.lineTo(0, 60); g.lineTo(-18, 10); g.lineTo(-60, 0); g.lineTo(-18, -10); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.restore(); }
function arrow(g, x, y, ang, L = 150) { g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.strokeStyle = '#c8a070'; g.lineWidth = 6; g.stroke();
  [[0, 1], [0, -1]].forEach(([, s]) => { g.beginPath(); g.moveTo(L - 40, 0); g.lineTo(L + 4, s * 24); g.lineTo(L + 18, s * 24); g.lineTo(L - 22, 0); g.closePath(); inkFill(g, s > 0 ? '#e8486a' : '#f4efe2', 4); }); g.restore(); }
// arrows sticking out of a soldier (canvas coords on the hero sheet), n = how many
const ARROWS = [[300, 650, -2.6], [360, 720, -.35], [270, 330, -2.3], [345, 780, -.7], [250, 760, -2.9], [395, 600, -.15], [330, 260, -1.4], [290, 700, -2.2]];
function arrowsIn(g, cx, n, t, hit) { ARROWS.slice(0, n).forEach(([x, y, a], i) => { const wob = i === n - 1 && hit != null ? Math.sin(hit * 40) * Math.exp(-hit * 6) * .25 : 0; arrow(g, cx - 320 + x, y, a + wob, 150); }); }
// a tear stream for fake crying
function tears(g, hx, hy, t) { [-1, 1].forEach(s => { for (let k = 0; k < 3; k++) { const u = (t * 2.4 + k / 3 + (s > 0 ? .5 : 0)) % 1; g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const x = hx + s * (60 + u * 40), y = hy + 40 + u * 140; g.beginPath(); g.moveTo(x, y - 20); g.quadraticCurveTo(x + 13, y, x, y + 10); g.quadraticCurveTo(x - 13, y, x, y - 20); g.fill(); g.stroke(); } }); }
function wink(g, hx, hy) { const x = hx - 46, y = hy + 10; g.fillStyle = SKIN; g.beginPath(); g.ellipse(x, y, 41, 43, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 28, y + 4); g.quadraticCurveTo(x, y - 18, x + 28, y + 4); g.stroke(); }
function beard(g, hx, hy, col, long = 0) { g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 118, hy + 40); const dep = 85 + long * 170; for (let k = 0; k <= 8; k++) { const a = Math.PI * (k / 8); g.lineTo(hx - Math.cos(a) * 118 * (1 - long * .25 * Math.sin(a)), hy + 110 + Math.sin(a) * dep + (k % 2) * 16); } g.lineTo(hx + 118, hy + 40); g.quadraticCurveTo(hx + 70, hy + 118, hx + 40, hy + 76); g.lineTo(hx - 30, hy + 76); g.quadraticCurveTo(hx - 70, hy + 118, hx - 118, hy + 40); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = shade(col, .75); g.lineWidth = 4; for (let k = -2; k <= 2; k++) { g.beginPath(); g.arc(hx + k * 36, hy + 140 + long * 60, 14, 0, 3.4); g.stroke(); } }

// ---------- costumes ----------
const cosSis = { body: PURP, sleeve: PURP, sleeveFrac: .55, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#5a3a22', pant: PURP, pantFrac: .55,
  back(g, cx) { g.fillStyle = '#4a2470'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 118, 590); g.lineTo(cx + 118, 590); g.lineTo(cx + 168, 950); g.quadraticCurveTo(cx, 975, cx - 168, 950); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = PURP; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = GOLD; g.lineWidth = 16; g.beginPath(); g.moveTo(cx - 110, cy - 130); g.lineTo(cx + 40, cy + 160); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 52, 280, 22); g.fillStyle = '#e8486a'; g.beginPath(); g.arc(cx - 40, cy + 63, 12, 0, 7); g.fill(); },
  head(g, hx, hy, t, st) { const old = st.old || 0; beard(g, hx, hy, old > .5 ? '#c9c4bd' : '#6a4224', old * .45);
    // gold laurel crown
    g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.ellipse(hx, hy - 96, 128, 34, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 8; g.stroke();
    for (let k = 0; k < 7; k++) { const a = Math.PI * (1.1 + k * .13), x = hx + Math.cos(a) * 128, y = hy - 96 + Math.sin(a) * 34; g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y - 16, 12, 22, a + Math.PI / 2 + .5, 0, 7); g.fill(); g.stroke(); }
    if (st.tears) tears(g, hx, hy, t); if (st.wink) wink(g, hx, hy);
    if (st.sweat) { g.fillStyle = '#9fd8ff'; g.strokeStyle = INK; g.lineWidth = 4; const y = hy - 60 + ((t * 2) % 1) * 60; g.beginPath(); g.moveTo(hx + 132, y - 22); g.quadraticCurveTo(hx + 148, y, hx + 132, y + 10); g.quadraticCurveTo(hx + 116, y, hx + 132, y - 22); g.fill(); g.stroke(); } },
  prop(g, x, y, a, t, st) { if (st.item === 'grapes') grapes(g, x, y + 10); if (st.item === 'cane') cane(g, x, y - 10); if (st.item === 'chain') { for (let k = 0; k < 5; k++) link(g, x + 10 + k * 10, y + 20 + k * 34, 1.4 + (k % 2) * .4, 40); } },
  propL(g, x, y, a, t, st, layer) { if (layer === 'front' && st.thumb) thumbUp(g, x, y); },
};
// Death (Thanatos): black wings, dark hood, pale face
const cosDeath = { body: '#26222e', sleeve: '#26222e', sleeveFrac: .9, leg: '#26222e', arm: '#d8dde4', shoe: '#141018', pant: '#1a1720', pantFrac: 1,
  back(g, cx, t, st) { const f = st.flap ? Math.sin(t * 14) * .25 : Math.sin(t * 2) * .05, sp = st.wingsOut ?? .6; [-1, 1].forEach(s => { g.save(); g.translate(cx + s * 70, 640); g.rotate(s * (-.25 - sp * .5 - f)); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 160, -240, s * 330, -260); for (let k = 0; k < 5; k++) { g.quadraticCurveTo(s * (330 - k * 50 - 20), -150 + k * 60, s * (300 - k * 60), -170 + k * 70 + 60); } g.quadraticCurveTo(s * 80, 140, 0, 60); g.closePath(); inkFill(g, '#2e2a3a', 8);
    g.strokeStyle = '#4a4560'; g.lineWidth = 5; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(s * 40, 10 + k * 14); g.quadraticCurveTo(s * 160, -100 + k * 40, s * (290 - k * 50), -150 + k * 70); g.stroke(); } g.restore(); }); },
  torso(g, cx, cy) { g.fillStyle = '#26222e'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#3a3448'; g.fillRect(cx - 18, cy - 160, 36, 330); g.fillStyle = '#4a4560'; g.fillRect(cx - 140, cy + 52, 280, 18); },
  behindHead(g, hx, hy) { g.beginPath(); g.ellipse(hx, hy + 10, 162, 182, 0, 0, 7); inkFill(g, '#2e2a3a', 8); },
  head(g, hx, hy, t, st) { g.fillStyle = '#2e2a3a'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(hx - 150, hy + 40); g.quadraticCurveTo(hx - 160, hy - 200, hx, hy - 205); g.quadraticCurveTo(hx + 160, hy - 200, hx + 150, hy + 40); g.quadraticCurveTo(hx + 128, hy - 120, hx, hy - 120); g.quadraticCurveTo(hx - 128, hy - 120, hx - 150, hy + 40); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(80,70,120,.35)'; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(hx + s * 46, hy + 48, 34, 12, 0, 0, 7); g.fill(); });
    if (st.chained != null) deathChains(g, 320 + (st.dx || 0), t, st); },
  prop(g, x, y, a, t, st) { if (st.item === 'chain') { for (let k = 0; k < 6; k++) link(g, x + Math.sin(t * 5 + k) * 6, y + 20 + k * 34, 1.5 + (k % 2) * .5, 40); } },
};
// chains wrapped around Death's body and arms (drawn last so they sit over the arms); st.chained = 0..1 how many wraps, st.snap = seconds since they broke
function deathChains(g, cx, t, st) { const k = st.chained, sn = st.snap;
  const rows = [[600, 150], [680, 160], [760, 150], [840, 120]];
  if (sn != null) { const al = 1 - ss(.35, .8, sn); g.globalAlpha = al; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + i * .7, d = 60 + sn * 900 * (.55 + (i % 3) * .2); link(g, cx + Math.cos(a) * d, 700 + Math.sin(a) * d * .7 + sn * sn * 900, a + sn * 9 * (i % 2 ? 1 : -1), 44); } g.globalAlpha = 1; return; }
  const n = Math.ceil(rows.length * k - 1e-6);
  rows.slice(0, n).forEach(([y, rx], r) => { const m = 9; for (let j = 0; j <= m; j++) { const a = Math.PI * (j / m); link(g, cx - Math.cos(a) * rx, y + Math.sin(a) * 26 - 10, (j % 2 ? Math.PI / 2 : 0) + .1 * Math.cos(a), 40); } });
  if (k >= 1 && st.lock) padlock(g, cx, 715, .7, 1); }
const cosAres = { body: BRONZE, sleeve: RED, sleeveFrac: .4, cuff: BRONZE, leg: SKIN, arm: SKIN, shoe: '#5a3a22', pant: RED, pantFrac: .45,
  back(g, cx, t) { g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 8; const w = Math.sin(t * 3) * 10; g.beginPath(); g.moveTo(cx - 120, 590); g.lineTo(cx + 120, 590); g.lineTo(cx + 175 + w, 960); g.quadraticCurveTo(cx, 985, cx - 175 + w, 960); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = BRONZE; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = '#8a5a20'; g.lineWidth = 6; [-1, 1].forEach(s => { g.beginPath(); g.arc(cx + s * 45, cy - 50, 40, 0, Math.PI); g.stroke(); }); g.beginPath(); g.moveTo(cx, cy - 20); g.lineTo(cx, cy + 50); g.stroke(); g.fillStyle = RED; g.fillRect(cx - 140, cy + 60, 280, 110); g.strokeStyle = INK; g.lineWidth = 4; for (let x = -120; x < 140; x += 40) { g.beginPath(); g.moveTo(cx + x, cy + 60); g.lineTo(cx + x, cy + 170); g.stroke(); } },
  head(g, hx, hy, t, st) { beard(g, hx, hy, '#2a1a14', .15);
    g.fillStyle = RED; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 150, hy - 170); g.quadraticCurveTo(hx - 60, hy - 330 - Math.sin(t * 4) * 6, hx + 150, hy - 250); g.quadraticCurveTo(hx + 40, hy - 250, hx - 20, hy - 190); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = BRONZE; g.beginPath(); g.moveTo(hx - 135, hy + 60); g.quadraticCurveTo(hx - 140, hy - 215, hx, hy - 222); g.quadraticCurveTo(hx + 140, hy - 215, hx + 135, hy + 60); g.lineTo(hx + 100, hy + 60); g.lineTo(hx + 96, hy - 40); g.lineTo(hx - 96, hy - 40); g.lineTo(hx - 100, hy + 60); g.closePath(); g.fill(); g.stroke();
    if (st.steam) { g.fillStyle = 'rgba(255,255,255,.85)'; g.strokeStyle = INK; g.lineWidth = 4; [-1, 1].forEach(s => { const u = (t * 2 + (s > 0 ? .5 : 0)) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.arc(hx + s * (150 + u * 40), hy - 120 - u * 120, 20 + u * 26, 0, 7); g.fill(); g.stroke(); }); g.globalAlpha = 1; } },
  prop(g, x, y, a, t, st) { spear(g, x, y - 20, st.spearAng ?? 0); },
};
const soldier = (crest, tunic) => ({ body: tunic, sleeve: tunic, sleeveFrac: .4, leg: SKIN, arm: SKIN, shoe: '#5a3a22', pant: tunic, pantFrac: .4,
  torso(g, cx, cy) { g.fillStyle = tunic; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = BRONZE; g.beginPath(); g.roundRect(cx - 110, cy - 140, 220, 190, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.fillStyle = '#5a3a22'; g.fillRect(cx - 140, cy + 52, 280, 22); },
  head(g, hx, hy, t, st) { g.fillStyle = crest; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(hx - 120, hy - 190); g.quadraticCurveTo(hx, hy - 330, hx + 140, hy - 200); g.quadraticCurveTo(hx, hy - 240, hx - 120, hy - 190); g.fill(); g.stroke();
    g.fillStyle = BRONZE; g.beginPath(); g.moveTo(hx - 135, hy + 40); g.quadraticCurveTo(hx - 140, hy - 212, hx, hy - 218); g.quadraticCurveTo(hx + 140, hy - 212, hx + 135, hy + 40); g.lineTo(hx + 104, hy + 40); g.lineTo(hx + 100, hy - 50); g.lineTo(hx - 100, hy - 50); g.lineTo(hx - 104, hy + 40); g.closePath(); g.fill(); g.stroke();
    if (st.arrows) arrowsIn(g, 320 + (st.dx || 0), st.arrows, t, st.hit); },
  prop(g, x, y, a, t, st) { if (st.item === 'sword') sword(g, x, y, st.swAng ?? -.4); },
  propL(g, x, y, a, t, st, layer) { if (layer === 'front' && st.shield) shield(g, x + 10, y - 40, crest); if (layer === 'front' && st.thumb) thumbUp(g, x, y); },
});
const cosSolA = soldier('#b3262a', '#e8dcc0'), cosSolB = soldier('#3a64b8', '#d8c8a8');
const cosWife = { body: '#3a8ac8', sleeve: '#3a8ac8', sleeveFrac: .85, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#5a3a22',
  torso(g, cx, cy) { g.fillStyle = '#3a8ac8'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = '#f4efe2'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - 100, cy - 150); g.quadraticCurveTo(cx, cy - 60, cx + 100, cy - 150); g.stroke(); g.fillStyle = GOLD; g.fillRect(cx - 140, cy + 40, 280, 16); },
  overTorso(g, cx, cy) { g.fillStyle = '#3a8ac8'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 50); g.lineTo(cx + 100, cy + 50); g.lineTo(cx + 150, cy + 260); g.quadraticCurveTo(cx, cy + 285, cx - 150, cy + 260); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 146, cy + 240); g.quadraticCurveTo(cx, cy + 264, cx + 146, cy + 240); g.stroke(); },
  behindHead(g, hx, hy, t, st) { g.beginPath(); g.arc(hx + 40, hy - 170, 70, 0, 7); inkFill(g, st.grey ? '#c8c4c0' : '#2a1a14', 7); },
  head(g, hx, hy, t, st) { g.fillStyle = GOLD; g.strokeStyle = INK; g.lineWidth = 4; [-1, 1].forEach(s => { g.beginPath(); g.arc(hx + s * 124, hy + 60, 12, 0, 7); g.fill(); g.stroke(); }); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.ellipse(hx, hy - 120, 120, 26, 0, Math.PI, 0); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 6; g.stroke(); if (st.wink) wink(g, hx, hy); },
  prop(g, x, y, a, t, st) { if (st.item === 'grapes') grapes(g, x, y + 10); },
  propL(g, x, y, a, t, st, layer) { if (layer === 'front' && st.thumb) thumbUp(g, x, y); },
};
const cosPers = { body: '#5a2a6a', sleeve: '#5a2a6a', sleeveFrac: .85, cuff: GOLD, leg: SKIN, arm: SKIN, shoe: '#2a1a20',
  back(g, cx) { g.fillStyle = '#1e1a2a'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(cx - 150, 300, 300, 420, 120); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = '#5a2a6a'; g.fillRect(cx - 140, cy - 160, 280, 330); g.strokeStyle = GOLD; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy - 190, 110, .5, Math.PI - .5); g.stroke(); },
  overTorso(g, cx, cy) { g.fillStyle = '#5a2a6a'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 100, cy + 50); g.lineTo(cx + 100, cy + 50); g.lineTo(cx + 155, cy + 265); g.quadraticCurveTo(cx, cy + 290, cx - 155, cy + 265); g.closePath(); g.fill(); g.stroke(); g.strokeStyle = '#c23b5a'; g.lineWidth = 9; g.beginPath(); g.moveTo(cx - 150, cy + 244); g.quadraticCurveTo(cx, cy + 268, cx + 150, cy + 244); g.stroke(); },
  head(g, hx, hy) { g.fillStyle = '#2a2a36'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 110, hy - 110); [[-80, -200], [-50, -130], [0, -230], [50, -130], [80, -200], [110, -110]].forEach(([x, y]) => g.lineTo(hx + x, hy + y)); g.closePath(); g.fill(); g.stroke(); [-80, 0, 80].forEach((x, i) => { g.fillStyle = '#e8304a'; g.beginPath(); g.arc(hx + x, hy - (i === 1 ? 175 : 150), 14, 0, 7); g.fill(); g.stroke(); }); },
  prop(g, x, y, a, t, st) { if (st.item === 'pom') { g.save(); g.translate(x, y + 8); g.beginPath(); g.arc(0, 0, 34, 0, 7); inkFill(g, '#c8283a', 6); g.fillStyle = '#c8283a'; g.beginPath(); g.moveTo(-12, -30); g.lineTo(0, -52); g.lineTo(12, -30); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(-12, -10, 9, 6, -.5, 0, 7); g.fill(); g.restore(); } },
  propL(g, x, y, a, t, st, layer) { if (layer === 'front' && st.point) { g.save(); g.translate(x, y); g.fillStyle = SKIN; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-24, -20, 48, 40, 14); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-60, -10, 50, 18, 9); g.fill(); g.stroke(); g.restore(); } },
};
const cosHades = { body: '#1e2a44', sleeve: '#1e2a44', sleeveFrac: .9, leg: '#1e2a44', arm: SKIN, shoe: '#141018', pant: '#141c30', pantFrac: 1,
  back(g, cx) { g.fillStyle = '#141c30'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 125, 590); g.lineTo(cx + 125, 590); g.lineTo(cx + 180, 965); g.quadraticCurveTo(cx, 985, cx - 180, 965); g.closePath(); g.fill(); g.stroke(); },
  torso(g, cx, cy) { g.fillStyle = '#1e2a44'; g.fillRect(cx - 140, cy - 160, 280, 330); g.fillStyle = '#4ad8c8'; g.fillRect(cx - 140, cy + 52, 280, 14); },
  head(g, hx, hy, t) { beard(g, hx, hy, '#1a1a2a', .35); const f = Math.sin(t * 8) * 8; g.fillStyle = 'rgba(80,220,255,.55)'; g.beginPath(); g.moveTo(hx - 120, hy - 120); g.quadraticCurveTo(hx - 70, hy - 280 - f, hx, hy - 330); g.quadraticCurveTo(hx + 70, hy - 280 + f, hx + 120, hy - 120); g.closePath(); g.fill();
    g.fillStyle = '#2a2a36'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(hx - 120, hy - 100); [[-100, -210], [-60, -140], [-20, -230], [20, -140], [60, -230], [100, -140], [120, -100]].forEach(([x, y]) => g.lineTo(hx + x, hy + y)); g.closePath(); g.fill(); g.stroke(); },
  prop() {},
};
function mk(scene, cos, hair, h = 3.3) { const x = new Hero(scene, cos, h); x.hH = h; const p = x.pose.bind(x); x.pose = st => p({ hair: typeof hair === 'function' ? hair(st) : hair, ...st }); return x; }
const SIS = (s, h = 3.3) => mk(s, cosSis, st => (st.old || 0) > .5 ? '#a9a49e' : '#6a4224', h);
const DEATH = (s, h = 3.45) => mk(s, cosDeath, '#cfd3da', h);
const ARES = (s, h = 3.6) => mk(s, cosAres, '#2a1a14', h);
const SOLA = (s, h = 3.2) => mk(s, cosSolA, '#6a4224', h);
const SOLB = (s, h = 3.2) => mk(s, cosSolB, '#2a1a14', h);
const WIFE = (s, h = 3.15) => mk(s, cosWife, st => st.grey ? '#c8c4c0' : '#2a1a14', h);
const PERS = (s, h = 3.25) => mk(s, cosPers, '#1e1a2a', h);
const HADES = (s, h = 3.55) => mk(s, cosHades, '#1a1a2a', h);

// ---------- small art ----------
function burst(b, txt, col, x, y, z, h, rot = -.1, w = 640) { const bb = new Bill(b.scene, w, 300, h, (g, ww, hh, t) => textBurst(g, ww, hh, t, txt, col, rot), { center: true, order: 6 }); at(bb.mesh, x, y, z); b.bills.push(bb); return bb; }
function showAt(bb, t, t0, t1 = 99) { bb.redraw(t - t0); bb.mesh.visible = t > t0 && t < t1; }
function boulderArt(g, w, h, t, rot) { g.save(); g.translate(w / 2, h / 2); g.rotate(rot); g.lineJoin = 'round';
  g.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, r = 250 + Math.sin(k * 2.7) * 14; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); const gr = g.createRadialGradient(-80, -90, 20, 0, 0, 270); gr.addColorStop(0, '#b4aeb8'); gr.addColorStop(1, '#5e5868'); g.fillStyle = gr; g.fill(); g.strokeStyle = INK; g.lineWidth = 14; g.stroke();
  g.strokeStyle = '#3e3848'; g.lineWidth = 9; g.lineCap = 'round'; [[[-120, -60], [-60, -20], [-70, 50]], [[60, -150], [90, -80], [150, -60]], [[20, 90], [80, 120], [100, 190]]].forEach(p => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(...q) : g.moveTo(...q)); g.stroke(); });
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-110, -130, 60, 30, -.6, 0, 7); g.fill(); g.restore(); }
function boulder(b, R0 = .85) { let rot = 0; const bb = new Bill(b.scene, 560, 560, R0 * 2.1, (g, w, h, t) => boulderArt(g, w, h, t, rot), { center: true, order: 4 }); bb.setRot = (r) => { rot = r; }; bb.R0 = R0; bb.sh = softShadow(b.scene, R0 * .9, .85); b.bills.push(bb); bb.place = (x, z, lift = 0) => { at(bb.mesh, x, R0 + lift, z); bb.sh.position.set(x, .02, z); bb.sh.material.opacity = lift < -.05 ? 0 : .85 * Math.max(.2, 1 - lift); }; return bb; }
function lockInsert(g, w, h, t, shut) { // chain across the frame, a padlock snaps shut
  for (let k = 0; k < 9; k++) link(g, 40 + k * 70, h * .5 + Math.sin(k * .8) * 18, (k % 2 ? Math.PI / 2 : 0) + .15, 80);
  const s = 1 + .25 * (shut > 0 ? Math.exp(-shut * 10) : 0); padlock(g, w / 2, h * .5 + 20, 2.2 * s, ss(0, .12, shut)); if (shut > 0 && shut < .35) { g.globalAlpha = 1 - shut / .35; for (let k = 0; k < 8; k++) star(g, w / 2 + Math.cos(k) * 220, h * .5 + Math.sin(k) * 180, 34); g.globalAlpha = 1; } }
function poof(g, w, h, t) { const u = clamp(t / .5); g.globalAlpha = 1 - u; for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; g.beginPath(); g.arc(w / 2 + Math.cos(a) * (60 + u * 200), h / 2 + Math.sin(a) * (60 + u * 170), 70 + u * 40, 0, 7); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); } g.globalAlpha = 1; }

// ---------- shots (20 shots in 30.2 s) ----------
const E = 30.2;
const shots = [
  // 1 HOOK: King Sisyphus grins and waves; beside him Death, wrapped in chains and padlocked, glares and wriggles. Dolly in.
  { t0: 0, t1: 2.2, name: 'hook: death in chains', motionAmt: .2, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [.15, 2.05, 7.0], [0, 1.85, 0]], [2.2, [-.05, 2.15, 5.8], [0, 1.95, 0]]], { margin: 2.1 });
    const si = SIS(b.scene); at(si.mesh, -.72, 0, .45); b.heroes.push(si);
    const de = DEATH(b.scene); at(de.mesh, .72, 0, .2); b.heroes.push(de);
    fgRel(b, c, 'amphora', -1, 2.6, .14, 1.4, 7, { reach: .05 });
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, LAMP); ground(b, LAMP, .08); shafts(b, c, 0xbcd0ff, 2, 8, .1);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t);
      si.pose({ expr: t > 1.6 ? 'happy' : 'smug', armR: 2.5 + Math.sin(t * 9) * .2, armL: .3, armLen: 140, look: 1, bob: .5 });
      de.pose({ expr: 'determined', chained: 1, lock: true, armL: .08, armR: .08, armLen: 120, look: -1, lean: Math.sin(t * 13) * .04, wingsOut: .2 + Math.abs(Math.sin(t * 7)) * .15, bob: 0 }); };
    return b; } },
  // 2 LOW ANGLE: Death swoops into the bedchamber with chains, wings wide; Sisyphus gulps. Push in, slight dutch
  { t0: 2.2, t1: 3.8, name: 'death came with chains', motionAmt: .15, dutch: .08, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'hallLow', [[0, [.4, .85, 7.4], [.2, 3.0, -.4]], [1.6, [.1, .95, 6.3], [.2, 3.1, -.4]]], { fov: 52, margin: 2.4 });
    const de = DEATH(b.scene, 3.75); b.heroes.push(de);
    const si = SIS(b.scene); at(si.mesh, -.78, 0, 1.0); b.heroes.push(si);
    const gp = burst(b, 'GULP!', '#ffd23f', -.9, 3.95, .7, .42, -.12, 460);
    motes(b, 'dust', [-3, 3, 0, 5, -3, 2]);
    finish(b, LAMP); ground(b, LAMP, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(gp, t, 1.0); at(de.mesh, lerp(1.5, .4, ss(0, .6, t)), 0, lerp(-.6, .35, ss(0, .6, t)));
      de.pose({ expr: 'determined', item: 'chain', armR: 1.2, armL: 2.3, armLen: 140, flap: t < .7, wingsOut: 1, walk: t < .6 ? 1 : 0, look: -1, bob: 0 });
      si.pose({ expr: t > .9 ? 'shock' : 'worried', armL: .3, armR: .3, look: 1, lookY: -.6, headDx: t > 1 ? Math.sin(t * 40) * 4 : 0, bob: 0 }); };
    return b; } },
  // 3 SIDE TRUCK: Sisyphus spins the chains around Death, wrap after wrap; Death's eyes go wide
  { t0: 3.8, t1: 5.0, name: 'snapped them on death', motionAmt: .2, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hallSide', [[0, [-.9, 2.05, 6.2], [-.6, 1.9, 0]], [1.2, [.7, 2.05, 6.0], [.5, 1.95, 0]]], { margin: 2.4 });
    const de = DEATH(b.scene); at(de.mesh, .45, 0, .2); b.heroes.push(de);
    const si = SIS(b.scene); at(si.mesh, -.9, 0, .55); b.heroes.push(si);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, LAMP); ground(b, LAMP, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const k = ss(.1, 1.0, t);
      si.pose({ expr: 'smug', armR: 1.5 + Math.sin(t * 16) * .6, armL: 1.2 + Math.cos(t * 16) * .5, armLen: 150, look: 1, lean: .06, bob: 0 });
      de.pose({ expr: k > .4 ? 'shock' : 'determined', chained: k + .01, armL: .08, armR: .08, armLen: 120, look: -1, lean: Math.sin(t * 20) * .03, bob: 0 }); };
    return b; } },
  // 4 TOP-DOWN INSERT on the mosaic floor: the padlock snaps shut: CLICK!
  { t0: 5.0, t1: 6.0, name: 'insert: click', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'floor', [[0, [0, 2.2, 6.3], [0, 2.1, 0]], [1.0, [.05, 2.1, 5.2], [0, 2.05, 0]]], { margin: 2.0 });
    const SH = .52; const lk = new Bill(b.scene, 700, 600, 2.6, (g, w, h, t) => lockInsert(g, w, h, t, Math.max(0, t - SH)), { center: true, order: 4 }); at(lk.mesh, 0, 2.05, .3); b.bills.push(lk);
    const ck = burst(b, 'CLICK!', '#ffd23f', .55, 3.1, .5, .42, .12, 460);
    motes(b, 'sparkle', [-2, 2, 1, 4, 0, 3]);
    finish(b, 0xffffff);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); lk.redraw(t); showAt(ck, t, SH); };
    return b; } },
  // 5 BATTLEFIELD DOLLY: THUNK, an arrow hits a soldier; he looks down at it... and shrugs. His friend gapes.
  { t0: 6.0, t1: 7.95, name: 'nobody could die', motionAmt: .2, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'field', [[0, [.3, 2.0, 7.0], [.1, 1.8, 0]], [1.95, [-.05, 2.1, 5.4], [-.1, 1.95, 0]]], { margin: 2.3 });
    const a = SOLA(b.scene); at(a.mesh, -.35, 0, .4); b.heroes.push(a);
    const bb = SOLB(b.scene); at(bb.mesh, 1.15, 0, -.2); b.heroes.push(bb);
    const HIT = .62; const th = burst(b, 'THUNK!', '#ffd23f', -.95, 3.7, .6, .42, -.12, 460), q = burst(b, '?', '#ffffff', .45, 3.8, .4, .5, .12, 260);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(th, t, HIT, 1.3); showAt(q, t, 1.15);
      const sh = t > 1.5;
      a.pose({ expr: t < HIT ? 'determined' : t < 1.5 ? 'shock' : 'happy', item: 'sword', shield: true, arrows: t > HIT ? 1 : 0, hit: t - HIT, armR: sh ? 2.3 : 1.1, armL: sh ? 2.3 : .9, armLen: 130, look: t > HIT && !sh ? .3 : 0, lookY: t > HIT && !sh ? 1 : 0, bob: 0, lean: t > HIT && t < .8 ? -.06 : 0 });
      bb.pose({ expr: t > HIT + .1 ? 'shock' : 'determined', item: 'sword', shield: true, armR: 1.0, armL: .9, armLen: 130, look: -1, bob: 0 }); };
    return b; } },
  // 6 SIDE TRUCK: two soldiers bristling with arrows keep sword-fighting: CLANG! CLANG!
  { t0: 7.95, t1: 9.35, name: 'kept fighting', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'field', [[0, [-.6, 1.95, 6.6], [-.35, 1.85, 0]], [1.4, [.6, 1.95, 6.6], [.35, 1.85, 0]]], { margin: 2.5 });
    const a = SOLA(b.scene); at(a.mesh, -.6, 0, .3); b.heroes.push(a);
    const bb = SOLB(b.scene); at(bb.mesh, .6, 0, .3); b.heroes.push(bb);
    const k1 = burst(b, 'CLANG!', '#ffe9a0', 0, 3.9, .4, .42, -.1, 460);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const sw = Math.sin(t * 9); k1.mesh.visible = sw > .55; k1.redraw(t % .7);
      a.pose({ expr: 'determined', item: 'sword', shield: true, arrows: 4, armR: 1.7 + sw * .6, armL: .9, armLen: 140, look: 1, lean: .05 + sw * .04, bob: 0 });
      bb.pose({ expr: 'determined', item: 'sword', swAng: .4, shield: true, arrows: 5, armR: .9, armL: 1.7 - sw * .6, armLen: 140, look: -1, lean: -.05 - sw * .04, bob: 0 }); };
    return b; } },
  // 7 DOLLY INTO THE FACE: one soldier, eight arrows in him, grins and flexes: STILL FINE!
  { t0: 9.35, t1: 10.5, name: 'arrows sticking out', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'field', [[0, [.2, 2.2, 6.4], [0, 2.0, 0]], [1.15, [.05, 2.3, 4.4], [0, 2.2, 0]]], { margin: 2.2 });
    const a = SOLB(b.scene); at(a.mesh, 0, 0, .3); b.heroes.push(a);
    const fn = burst(b, 'STILL FINE!', '#ffd23f', .1, 4.05, .5, .36, -.1, 600);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(fn, t, .3); const fl = t > .25; a.pose({ expr: 'happy', arrows: 8, armL: fl ? 2.7 + Math.sin(t * 12) * .1 : .3, armR: fl ? 2.7 - Math.sin(t * 12) * .1 : .4, armLen: 120, look: 0, bob: .5 }); };
    return b; } },
  // 8 LOW ANGLE TILT UP from the boots: Ares, god of war, steaming, stomps toward us
  { t0: 10.5, t1: 11.8, name: 'ares furious', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'field', [[0, [0, .55, 6.4], [0, .7, -1]], [1.3, [0, .8, 6.2], [0, 3.1, -1]]], { fov: 52, margin: 2.4, dy: .6 });
    const ar = ARES(b.scene); b.heroes.push(ar);
    const so = SOLA(b.scene); at(so.mesh, 1.3, 0, -.8); b.heroes.push(so);
    const hm = burst(b, 'GRRR!', '#ff5a5a', -.9, 4.3, -.3, .5, -.12, 460);
    motes(b, 'dust', [-3, 3, 0, 3, -2, 2]);
    finish(b, DAYL); ground(b, DAYL, 0);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(hm, t, .75); at(ar.mesh, -.15, 0, lerp(-.8, .2, ss(0, 1.2, t)));
      ar.pose({ expr: 'determined', steam: true, walk: 1, armR: .5, armL: .3, look: 0, lookY: .2, bob: .2 });
      so.pose({ expr: 'worried', arrows: 3, armL: .3, armR: .3, look: -1, bob: 0 }); };
    return b; } },
  // 9 WHIP: Ares smashes the chains with his spear: CLANG! Links fly, Death stretches his wings; Sisyphus gapes
  { t0: 11.8, t1: 12.75, name: 'ares freed death', motionAmt: .2, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [-.3, 2.1, 7.6], [0, 1.9, 0]], [.95, [.15, 2.05, 6.9], [.1, 1.95, 0]]], { margin: 2.3 });
    const ar = ARES(b.scene); at(ar.mesh, -1.0, 0, .3); b.heroes.push(ar);
    const de = DEATH(b.scene); at(de.mesh, .3, 0, -.1); b.heroes.push(de);
    const si = SIS(b.scene); at(si.mesh, 1.2, 0, .6); b.heroes.push(si);
    const SM = .4; const cl = burst(b, 'CLANG!', '#ffd23f', -.2, 3.9, .6, .55, -.12, 520);
    motes(b, 'sparkle', [-3, 3, 0, 4, -2, 2]);
    finish(b, LAMP); ground(b, LAMP, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(cl, t, SM); const hit = t > SM;
      ar.pose({ expr: 'determined', armR: hit ? 1.9 : 2.8, spearAng: hit ? 1.0 : -.3, armL: .3, look: 1, lean: hit ? .1 : -.05, bob: 0 });
      de.pose({ expr: hit ? 'happy' : 'worried', chained: 1, lock: true, snap: hit ? t - SM : null, armL: hit ? 2.4 : .08, armR: hit ? 2.4 : .08, armLen: 130, wingsOut: hit ? 1 : .2, flap: hit, look: -1, bob: 0 });
      si.pose({ expr: hit ? 'shock' : 'smug', armL: .3, armR: hit ? 2.5 : .3, look: -1, bob: 0 }); };
    return b; } },
  // 10 SIDE TRUCK by the river Styx: Death drags Sisyphus by the collar toward the ferry; he digs in his heels
  { t0: 12.75, t1: 14.55, name: 'dragged below', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'underRev', [[0, [.9, 2.0, 6.4], [.7, 1.85, 0]], [1.8, [-.6, 1.95, 6.2], [-.6, 1.85, 0]]], { margin: 2.6 });
    const de = DEATH(b.scene); b.heroes.push(de);
    const si = SIS(b.scene); b.heroes.push(si);
    const no = burst(b, 'NOOO!', '#ffffff', 0, 0, 0, .42, .12, 460);
    motes(b, 'frost', [-4, 4, 0, 4, -3, 2]);
    finish(b, STYX); ground(b, STYX, 0); shafts(b, c, 0xbfe8ff, 2, 8, .1);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const x = lerp(1.1, -1.25, t / 1.8);
      at(de.mesh, x - .55, 0, .2); at(si.mesh, x + .65, 0, .45); at(no.mesh, x + .75, 3.9, .5); showAt(no, t, .5);
      de.pose({ expr: 'smug', walk: 1, armR: 1.75, armLen: 175, armL: .3, look: 1, wingsOut: .5, bob: .2 });
      si.pose({ expr: 'shock', armL: 1.9, armR: 2.6 + Math.sin(t * 14) * .25, armLen: 140, lean: .22, look: 1, lookY: -.3, bob: 0, headDx: Math.sin(t * 30) * 4 }); };
    return b; } },
  // 11 FLASHBACK, OVER THE SHOULDER: earlier, Sisyphus whispers his plan to his wife Merope: psst!
  { t0: 14.55, t1: 15.85, name: 'told his wife', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [-1.9, 2.3, 6.3], [.3, 1.95, 0]], [1.3, [-1.6, 2.25, 5.3], [.35, 2.0, 0]]], { margin: 2.4 });
    const si = SIS(b.scene); at(si.mesh, -.95, 0, 1.0); b.heroes.push(si);
    const wf = WIFE(b.scene); at(wf.mesh, .6, 0, -.1); b.heroes.push(wf);
    const ps = burst(b, 'psst...', '#ffffff', -.35, 3.75, .6, .36, -.1, 460);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, LAMP); ground(b, LAMP, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(ps, t, .15);
      si.pose({ expr: 'smug', armR: -2.3, armLen: 95, armL: .3, look: 1, lean: .1, talking: true, bob: 0 });
      wf.pose({ expr: t > .7 ? 'smug' : 'shock', armL: .3, armR: .3, look: -1, lookY: .1, bob: .3 }); };
    return b; } },
  // 12 CLOSE DOLLY: Merope winks, hands clasped: don't bury me
  { t0: 15.85, t1: 16.95, name: 'wife wink', motionAmt: .15, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [.75, 2.25, 5.8], [.5, 2.1, 0]], [1.1, [.6, 2.3, 4.4], [.5, 2.2, 0]]], { margin: 2.2 });
    const wf = WIFE(b.scene); at(wf.mesh, .5, 0, .2); b.heroes.push(wf);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, LAMP); ground(b, LAMP, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const w = t > .35; wf.pose({ expr: w ? 'happy' : 'smug', wink: w, armL: w ? -2.2 : .3, armR: w ? -2.2 : .3, armLen: 100, look: 0, bob: .4 }); };
    return b; } },
  // 13 CRANE DOWN into the underworld throne hall: Hades and Persephone; Sisyphus shuffles up, hands clasped, pleading
  { t0: 16.95, t1: 18.95, name: 'begged the queen', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'under', [[0, [1.3, 3.7, 6.8], [.3, 1.7, -.2]], [2.0, [-.5, 2.25, 5.7], [-.1, 2.0, -.2]]], { fov: 52, margin: 2.7 });
    const ha = HADES(b.scene); at(ha.mesh, 1.3, 0, -.45); b.heroes.push(ha);
    const pe = PERS(b.scene); at(pe.mesh, .35, 0, -.1); b.heroes.push(pe);
    const si = SIS(b.scene); b.heroes.push(si);
    motes(b, 'frost', [-4, 4, 0, 4, -3, 2]); motes(b, 'sparkle', [-3, 3, 0, 4, -2, 1]);
    finish(b, UNDER); ground(b, UNDER, .06);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); at(si.mesh, lerp(-1.2, -.7, ss(0, .8, t)), 0, .9);
      si.pose({ expr: t > .8 ? 'sad' : 'worried', walk: t < .8 ? 1 : 0, armL: -2.2, armR: -2.2, armLen: 100, look: 1, lookY: -.2, bob: .3 });
      pe.pose({ expr: 'smug', item: 'pom', armR: .9, armL: .3, look: -1, bob: .3 }); ha.pose({ expr: 'determined', armL: .3, armR: .3, look: -1, bob: 0 }); };
    return b; } },
  // 14 DOLLY INTO THE FACE: Sisyphus wails with fake tears: "My wife didn't bury me!"
  { t0: 18.95, t1: 20.6, name: 'whining', motionAmt: .15, whipIn: -1, whipAmt: .25, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'under', [[0, [-.6, 2.15, 6.6], [-.6, 2.0, 0]], [1.65, [-.55, 2.3, 4.5], [-.6, 2.25, 0]]], { margin: 2.2 });
    const si = SIS(b.scene); at(si.mesh, -.6, 0, .4); b.heroes.push(si);
    motes(b, 'frost', [-4, 4, 0, 4, -3, 2]);
    finish(b, UNDER); ground(b, UNDER, .06);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); si.pose({ expr: 'sad', tears: true, talking: true, armL: 2.0 + Math.sin(t * 10) * .3, armR: 2.0 + Math.cos(t * 10) * .3, armLen: 140, look: 0, lookY: -.3, bob: 0, headDx: Math.sin(t * 18) * 5 }); };
    return b; } },
  // 15 REVERSE: Persephone rolls her eyes, points to the exit... Sisyphus bolts for the daylight, waving bye
  { t0: 20.6, t1: 22.45, name: 'she let him go', motionAmt: .2, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'underRev', [[0, [1.6, 2.15, 6.5], [.5, 1.95, -1]], [1.85, [1.0, 2.05, 6.1], [.1, 2.0, -1]]], { margin: 2.5 });
    const pe = PERS(b.scene); at(pe.mesh, 1.15, 0, .8); b.heroes.push(pe);
    const si = SIS(b.scene); b.heroes.push(si);
    const by = burst(b, 'BYE!', '#ffd23f', 0, 0, 0, .4, .12, 400);
    motes(b, 'frost', [-4, 4, 0, 4, -4, 2]);
    finish(b, STYX); ground(b, STYX, 0); shafts(b, c, 0xfff0c0, 2, 9, .14);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const go = t > .75, u = ss(.75, 1.85, t); at(si.mesh, lerp(-.2, -.6, u), 0, lerp(.3, -1.6, u)); at(by.mesh, si.mesh.position.x - .3, 3.7, si.mesh.position.z); showAt(by, t, 1.3);
      pe.pose({ expr: t < .5 ? 'smug' : 'determined', point: t > .6, item: 'pom', armL: t > .6 ? 1.6 : .3, armR: .7, armLen: 140, look: -1, bob: 0 });
      si.pose({ expr: go ? 'happy' : 'sad', tears: !go, walk: go ? 1 : 0, armR: go ? 2.6 + Math.sin(t * 16) * .3 : 2.0, armL: go ? .4 : 2.0, armLen: 140, look: go ? 1 : 1, bob: 0 }); };
    return b; } },
  // 16 BACK HOME: Sisyphus and Merope feast on grapes, laughing... POOF, decades pass: white beard, cane, grey hair
  { t0: 22.45, t1: 24.35, name: 'never came back, decades later', motionAmt: .2, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hall', [[0, [.1, 2.0, 6.6], [0, 1.85, 0]], [1.9, [-.1, 2.1, 5.6], [0, 1.95, 0]]], { margin: 2.2 });
    const si = SIS(b.scene); at(si.mesh, -.75, 0, .4); b.heroes.push(si);
    const wf = WIFE(b.scene); at(wf.mesh, .8, 0, .2); b.heroes.push(wf);
    const AGE = 1.05; const ha = burst(b, 'HA HA!', '#ffd23f', -.2, 3.85, .6, .42, -.1, 460);
    const pf = new Bill(b.scene, 800, 700, 3.6, poof, { center: true, order: 6 }); at(pf.mesh, 0, 2.0, .7); b.bills.push(pf);
    fgRel(b, c, 'candles', 1, 2.7, .14, 1.3, 7, { reach: .02 });
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, LAMP); ground(b, LAMP, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); animFg(b, t); showAt(ha, t, .15, AGE); showAt(pf, t, AGE - .05, AGE + .5); const old = t > AGE ? 1 : 0;
      si.pose({ expr: 'happy', old, item: old ? 'cane' : 'grapes', armR: old ? .55 : 2.2, armL: .4 + Math.sin(t * 12) * .15, armLen: 130, lean: old ? .08 : Math.sin(t * 10) * .06, look: 1, bob: old ? 0 : 1.2 });
      wf.pose({ expr: 'happy', grey: old, item: 'grapes', armR: 1.8, armL: .3, armLen: 130, lean: Math.sin(t * 10 + 1) * .06, look: -1, bob: old ? 0 : 1.2 }); };
    return b; } },
  // 17 REACTION / DOUBLE-TAKE: tap tap. Death and Ares loom behind old Sisyphus. He turns... GULP
  { t0: 24.35, t1: 25.4, name: 'the gods caught him', motionAmt: .15, whipIn: 1, whipAmt: .3, build() {
    const b = base({ fov: 50 });
    const c = P(b, 'hallSide', [[0, [.1, 2.2, 6.4], [0, 2.05, 0]], [.4, [.1, 2.2, 6.3], [0, 2.05, 0]], [1.05, [0, 2.3, 5.2], [0, 2.25, 0]]], { margin: 2.3 });
    const si = SIS(b.scene); at(si.mesh, 0, 0, .8); b.heroes.push(si);
    const de = DEATH(b.scene); at(de.mesh, .7, 0, -1.1); b.heroes.push(de);
    const ar = ARES(b.scene); at(ar.mesh, -.68, 0, -1.2); b.heroes.push(ar);
    const tp = burst(b, 'TAP TAP', '#ffffff', .95, 4.25, -.2, .36, .1, 460);
    motes(b, 'dust', [-3, 3, 0, 4, -2, 2]);
    finish(b, LAMP); ground(b, LAMP, .08);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); showAt(tp, t, .05, .6); const turn = t > .55;
      si.pose({ expr: turn ? 'shock' : 'happy', old: 1, item: 'cane', armR: .55, armL: turn ? 2.4 : .3, armLen: 130, look: turn ? 1 : 0, lookY: turn ? -.3 : 0, headDx: turn ? Math.sin(t * 40) * 4 : 0, bob: 0 });
      de.pose({ expr: 'smug', armR: .3, armL: 2.0 + Math.sin(t * 14) * .2, armLen: 150, look: -1, wingsOut: .8, bob: 0 });
      ar.pose({ expr: 'smug', armR: .5, armL: .3, look: 1, bob: 0 }); };
    return b; } },
  // 18 TARTARUS, SIDE TRUCK + TILT UP: old Sisyphus shoves a giant boulder toward the endless hill
  { t0: 25.4, t1: 27.3, name: 'pushes a boulder', motionAmt: .15, whipIn: -1, whipAmt: .3, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'hill', [[0, [-1.2, 1.7, 6.2], [-.6, 1.6, 0]], [1.1, [.1, 1.8, 6.4], [.3, 1.8, 0]], [1.9, [.4, 1.9, 6.6], [.4, 3.2, 0]]], { fov: 52, margin: 2.6 });
    const si = SIS(b.scene); b.heroes.push(si);
    const bo = boulder(b, .85);
    motes(b, 'embers', [-4, 4, 0, 4, -3, 2]); motes(b, 'dust', [-3, 3, 0, 2, -2, 2]);
    finish(b, TART); ground(b, TART, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const x = lerp(-1.4, -.3, t / 1.9); at(si.mesh, x, 0, .5); bo.place(x + 1.25, .35); bo.setRot(t * .9); bo.redraw(t);
      si.pose({ expr: 'squeeze', old: 1, sweat: true, walk: .6, armR: 1.55, armL: 1.35, armLen: 150, lean: .2, look: 1, bob: 0 }); };
    return b; } },
  // 19 LOW ANGLE PUSH: so close to the top... he grins
  { t0: 27.3, t1: 28.4, name: 'right before the top', motionAmt: .15, whipIn: 1, whipAmt: .25, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'hillLow', [[0, [1.1, .85, 6.6], [.2, 2.6, -.5]], [1.1, [.55, .95, 5.5], [.1, 2.75, -.5]]], { fov: 52, margin: 2.6 });
    const si = SIS(b.scene); at(si.mesh, .7, 0, .6); b.heroes.push(si);
    const bo = boulder(b, .85); bo.place(-.6, .35);
    motes(b, 'embers', [-4, 4, 0, 4, -3, 2]);
    finish(b, TART); ground(b, TART, .05);
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); bo.setRot(-t * .5); bo.redraw(t); si.pose({ expr: t > .45 ? 'happy' : 'squeeze', old: 1, sweat: true, armL: 1.55, armR: -1.2, armLen: 150, lean: -.18, look: -1, lookY: -.3, bob: 0 }); };
    return b; } },
  // 20 FINALE, HIGH ANGLE ARC: the boulder slips and rolls all the way back down the hill. Sisyphus turns to us, deadpan: forever.
  { t0: 28.4, t1: E, name: 'rolls back down: forever', motionAmt: .15, build() {
    const b = base({ fov: 52 });
    const c = P(b, 'hillHigh', [[0, [-.6, 4.4, 6.2], [0, 1.3, -.8]], [1.0, [-.2, 4.6, 6.0], [0, 1.2, -1.2]], [1.8, [.5, 4.3, 5.6], [-.1, 1.5, -.2]]], { fov: 52, margin: 2.6 });
    const si = SIS(b.scene); at(si.mesh, -.7, 0, .9); b.heroes.push(si);
    const bo = boulder(b, 1.0);
    const rm = burst(b, 'RUMBLE', '#ffffff', .6, 2.6, -1.0, .4, .1, 460);
    motes(b, 'embers', [-4, 4, 0, 4, -3, 2]);
    finish(b, TART); ground(b, TART, .05);
    const SLIP = .17;
    b.update = (t) => { FILM.tiltBills = false; c(b.camera, t); const u = Math.max(0, t - SLIP), z = .45 - u * u * 5.5 - u * 2.2, bounce = Math.abs(Math.sin(u * 9)) * .3 * Math.min(1, u * 3);
      bo.place(.45 + u * .9, z, bounce - u * u * 1.6); bo.setRot(-u * 9); bo.redraw(t); bo.mesh.visible = z > -14; bo.sh.visible = z > -14; showAt(rm, t, .45, 1.3);
      const fv = t > 1.35; si.pose({ expr: fv ? 'sad' : t > SLIP + .1 ? 'shock' : 'happy', old: 1, armR: fv ? .25 : t > SLIP + .1 ? 2.6 : 1.55, armL: fv ? .25 : t > SLIP + .1 ? 2.6 : 1.35, armLen: 150, lean: fv ? 0 : .1, look: fv ? 0 : 1, lookY: fv ? 0 : .4, bob: 0 }); };
    return b; } },
];

// snap-zoom punch-ins on the punchline words
const PUNCH = [[1.68, .9], [5.55, .9], [7.83, .9], [9.5, .92], [12.22, .88], [16.53, .92], [20.03, .92], [22.68, .92], [24.92, .88], [26.26, .93], [28.57, .9], [29.79, .88]];
applyPunch(shots, PUNCH);
FILM.fadeIn = false; FILM.fadeOut = false; // frame 1 is the hook image; no fade at the end
buildFilm(shots, E);
const HALLK = [0.25, 0.35, '255,170,90', 0.2, 1], DAYK = [0.75, 0.08, '255,240,205', 0.18, 0], UNDK = [0.5, 0.3, '150,140,255', 0.2, 1], STYK = [0.75, 0.25, '200,240,255', 0.2, 0], TARK = [0.5, 0.15, '255,120,80', 0.22, 1], INS = [0.5, 0.5, '255,190,110', 0.2, 1];
const LOOKS = shots.map((s, i) => [4, 5, 6, 7].includes(i) ? DAYK : [12, 13].includes(i) ? UNDK : [9, 14].includes(i) ? STYK : [17, 18, 19].includes(i) ? TARK : i === 3 ? INS : HALLK);
FILM.post = looksPost(shots, LOOKS, (g, t) => { [5.55, 12.22, 23.5].forEach(p => { if (t > p && t < p + .2) { const f = 1 - ss(p, p + .2, t); g.fillStyle = `rgba(255,255,255,${f * .3})`; g.fillRect(0, 0, W, H); } }); });
ready();
