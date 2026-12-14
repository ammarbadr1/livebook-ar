// 英语 Unit 7：从乐谱上立起来的纸模型（只给英语用）。
// 像立体书：纸做的房子，墨线勾的门窗，淡淡一层水彩；每个都能从平躺在纸面上“立起来”。
// 波兰的村子（木头小教堂、草顶的农舍、柳树）、音乐学校、维也纳（圣斯德望大教堂的尖塔、宫殿、绿铜圆顶）、
// 1830–40 年代的巴黎（复斜屋顶的楼、圣母院、先贤祠；那时还没有埃菲尔铁塔）、玛德莲教堂（1849 年他的葬礼在这里）。
// 剪影人物（19 世纪的剪纸剪影）也在这里立起来。
import * as THREE from 'three';
import { assetUrl } from './assetUrl.js';

const INK = '#33241a';
const PAPER = '#efe4ca';
const rnd = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();

// ── 画布贴图
const texCache = new Map();
function paint(key, w, h, fn) {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = PAPER; g.fillRect(0, 0, w, h);
  for (let i = 0; i < (w * h) / 220; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,90,50' : '255,250,235'},${0.03 + rnd() * 0.04})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); }
  fn(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  texCache.set(key, t); return t;
}
function wash(g, x, y, w, h, col, a = 0.38) {          // 一层不太匀的水彩
  g.save(); g.globalAlpha = a; g.fillStyle = col;
  g.beginPath(); g.moveTo(x + rnd() * 4, y + rnd() * 4);
  const n = 10; for (let i = 1; i <= n; i++) g.lineTo(x + (w * i) / n, y + rnd() * 5);
  for (let i = 1; i <= n; i++) g.lineTo(x + w - rnd() * 5, y + (h * i) / n);
  for (let i = n - 1; i >= 0; i--) g.lineTo(x + (w * i) / n, y + h - rnd() * 5);
  g.closePath(); g.fill();
  g.globalAlpha = a * 0.5; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + rnd() * w, y + rnd() * h, 6 + rnd() * w * 0.2, 4 + rnd() * h * 0.15, 0, 0, 7); g.fill(); }
  g.restore();
}
function line(g, x0, y0, x1, y1, lw = 1.6, a = 0.9) { g.strokeStyle = INK; g.globalAlpha = a; g.lineWidth = lw; g.beginPath(); g.moveTo(x0 + (rnd() - 0.5), y0 + (rnd() - 0.5)); g.lineTo(x1 + (rnd() - 0.5), y1 + (rnd() - 0.5)); g.stroke(); g.globalAlpha = 1; }
function rect(g, x, y, w, h, lw = 1.5) { line(g, x, y, x + w, y, lw); line(g, x + w, y, x + w, y + h, lw); line(g, x + w, y + h, x, y + h, lw); line(g, x, y + h, x, y, lw); }

/** 立面：floors 层、cols 列窗户；tint 墙的水彩颜色；door 门；arch 拱窗；timber 木筋 */
function facadeTex({ key, floors = 3, cols = 5, tint = '#d9c7a0', door = true, arch = false, timber = false, planks = false, rose = false, w = 256, h = 256 }) {
  return paint(key, w, h, (g) => {
    wash(g, 0, 0, w, h, tint, planks ? 0.62 : 0.4);
    if (planks) { for (let x = 0; x < w; x += 9 + rnd() * 3) line(g, x, 0, x, h, 1, 0.45); }
    if (timber) { line(g, 0, h * 0.5, w, h * 0.5, 2.4, 0.7); for (let x = 0; x <= w; x += w / 4) line(g, x, 0, x, h, 2.4, 0.7); line(g, 0, 0, w / 4, h * 0.5, 2, 0.5); line(g, w * 0.75, h * 0.5, w, 0, 2, 0.5); }
    const mx = w * 0.09, my = h * 0.1, cw = (w - 2 * mx) / cols, fh = (h - 2 * my) / floors;
    for (let f = 0; f < floors; f++) {
      if (f > 0 && !timber && !planks) line(g, 0, my + f * fh - fh * 0.08, w, my + f * fh - fh * 0.08, 1.2, 0.55);
      for (let c = 0; c < cols; c++) {
        const isDoor = door && f === floors - 1 && c === Math.floor(cols / 2);
        const ww = cw * (isDoor ? 0.62 : 0.46), wh = fh * (isDoor ? 0.82 : 0.56), x = mx + c * cw + (cw - ww) / 2, y = my + f * fh + (isDoor ? fh * 0.18 : fh * 0.14);
        g.fillStyle = 'rgba(52,38,28,.62)';
        if (arch || isDoor) { g.beginPath(); g.moveTo(x, y + wh); g.lineTo(x, y + ww / 2); g.arc(x + ww / 2, y + ww / 2, ww / 2, Math.PI, 0); g.lineTo(x + ww, y + wh); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.4; g.stroke(); }
        else { g.fillRect(x, y, ww, wh); rect(g, x, y, ww, wh, 1.4); g.fillStyle = 'rgba(255,236,200,.18)'; g.fillRect(x + 1.5, y + 1.5, ww - 3, wh * 0.35); line(g, x + ww / 2, y, x + ww / 2, y + wh, 0.9, 0.7); line(g, x, y + wh * 0.45, x + ww, y + wh * 0.45, 0.9, 0.7); }
        if (!isDoor && !timber && !planks) line(g, x - 2, y + wh + 2, x + ww + 2, y + wh + 2, 1.6, 0.8);
      }
    }
    if (rose) { g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.arc(w / 2, h * 0.38, w * 0.17, 0, 7); g.stroke(); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; line(g, w / 2, h * 0.38, w / 2 + Math.cos(a) * w * 0.17, h * 0.38 + Math.sin(a) * w * 0.17, 0.9, 0.6); } }
    // 右边一点阴影排线
    for (let x = w * 0.86; x < w; x += 4) line(g, x, 0, x + 2, h, 0.6, 0.18);
  });
}
function roofTex(kind) {
  return paint(`roof-${kind}`, 256, 256, (g, w, h) => {
    if (kind === 'thatch') { wash(g, 0, 0, w, h, '#c79a4a', 0.55); for (let i = 0; i < 700; i++) { const x = rnd() * w, y = rnd() * h; line(g, x, y, x + (rnd() - 0.5) * 3, y + 10 + rnd() * 12, 0.7, 0.35); } }
    else if (kind === 'shingle') { wash(g, 0, 0, w, h, '#6b4a2e', 0.7); for (let y = 0; y < h; y += 10) { line(g, 0, y, w, y, 0.8, 0.5); for (let x = (y / 10) % 2 ? 0 : 7; x < w; x += 14) line(g, x, y, x, y + 10, 0.7, 0.45); } }
    else if (kind === 'slate') { wash(g, 0, 0, w, h, '#6f7f8f', 0.62); for (let y = 0; y < h; y += 9) { line(g, 0, y, w, y, 0.7, 0.45); for (let x = (y / 9) % 2 ? 0 : 6; x < w; x += 12) line(g, x, y, x, y + 9, 0.6, 0.35); } }
    else if (kind === 'tile') { wash(g, 0, 0, w, h, '#a8644a', 0.5); for (let y = 0; y < h; y += 11) for (let x = (y / 11) % 2 ? 0 : 8; x < w; x += 16) { g.strokeStyle = INK; g.globalAlpha = 0.4; g.lineWidth = 0.8; g.beginPath(); g.arc(x + 8, y, 8, 0, Math.PI); g.stroke(); g.globalAlpha = 1; } }
    else if (kind === 'chevron') {          // 圣斯德望大教堂屋顶上的人字花纹（黄、绿、黑的釉面瓦）
      wash(g, 0, 0, w, h, '#c9a63e', 0.6);
      for (let y = -40; y < h + 40; y += 40) { g.fillStyle = 'rgba(46,92,70,.75)'; g.beginPath(); for (let x = 0; x <= w; x += 32) { g.lineTo(x, y + ((x / 32) % 2 ? 16 : 0)); } for (let x = w; x >= 0; x -= 32) g.lineTo(x, y + 12 + ((x / 32) % 2 ? 16 : 0)); g.closePath(); g.fill(); g.fillStyle = 'rgba(30,26,22,.7)'; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 14 + ((x / 32) % 2 ? 16 : 0)); for (let x = w; x >= 0; x -= 32) g.lineTo(x, y + 19 + ((x / 32) % 2 ? 16 : 0)); g.closePath(); g.fill(); }
    } else if (kind === 'copper') { wash(g, 0, 0, w, h, '#6fa58c', 0.66); for (let x = 0; x < w; x += 16) line(g, x, 0, x, h, 0.8, 0.4); }
    else if (kind === 'lead') { wash(g, 0, 0, w, h, '#7d8590', 0.55); for (let x = 0; x < w; x += 18) line(g, x, 0, x, h, 0.8, 0.4); }
    else if (kind === 'stone') { wash(g, 0, 0, w, h, '#cdbf9f', 0.4); for (let y = 0; y < h; y += 14) { line(g, 0, y, w, y, 0.6, 0.3); for (let x = (y / 14) % 2 ? 0 : 14; x < w; x += 28) line(g, x, y, x, y + 14, 0.6, 0.25); } }
    else wash(g, 0, 0, w, h, '#d8c9a8', 0.4);
  });
}

const matCache = new Map();
const mat = (tex, rep = [1, 1]) => {
  const k = `${tex.uuid}:${rep}`; if (matCache.has(k)) return matCache.get(k);
  const t = rep[0] === 1 && rep[1] === 1 ? tex : tex.clone(); if (t !== tex) { t.repeat.set(rep[0], rep[1]); t.needsUpdate = true; }
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.94, metalness: 0 }); matCache.set(k, m); return m;
};
const plain = () => mat(roofTex('plain'));
const edgeMat = new THREE.LineBasicMaterial({ color: 0x2b1e14, transparent: true, opacity: 0.75 });
function ink(mesh, angle = 28) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, angle), edgeMat); e.raycast = () => {}; mesh.add(e); return mesh; }
function solid(geo, m) { const x = new THREE.Mesh(geo, m); x.castShadow = true; x.receiveShadow = true; return ink(x); }

// ── 基本件（原点在地面中心，正面朝 +z）
function walls(w, h, d, front, side = front) { const m = [mat(side), mat(side), plain(), plain(), mat(front), mat(front)]; const x = solid(new THREE.BoxGeometry(w, h, d), m); x.position.y = h / 2; return x; }
function gable(w, d, h, tex, y0) {          // 人字屋顶：屋脊沿 x
  const g = new THREE.BufferGeometry(), hw = w / 2, hd = d / 2;
  const P = [[-hw, 0, hd], [hw, 0, hd], [hw, h, 0], [-hw, h, 0], [hw, 0, -hd], [-hw, 0, -hd], [-hw, h, 0], [hw, h, 0], [-hw, 0, -hd], [-hw, 0, hd], [-hw, h, 0], [hw, 0, hd], [hw, 0, -hd], [hw, h, 0]];
  const uvs = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0], [1, 0], [1, 1], [0, 1], [0, 0], [1, 0], [0.5, 1], [0, 0], [1, 0], [0.5, 1]];
  g.setAttribute('position', new THREE.Float32BufferAttribute(P.flat(), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs.flat(), 2));
  g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 11, 12, 13]); g.computeVertexNormals();
  g.addGroup(0, 12, 0); g.addGroup(12, 6, 1);
  const x = solid(g, [mat(tex, [Math.max(1, w * 2), 1]), plain()]); x.position.y = y0; return x;
}
function pyramid(w, d, h, tex, y0, sides = 4, top = 0) { const geo = new THREE.CylinderGeometry(top, 0.5, h, sides, 1); geo.rotateY(Math.PI / sides); geo.translate(0, h / 2, 0); const x = solid(geo, mat(tex)); x.scale.set(w * (sides === 4 ? Math.SQRT2 : 2), 1, d * (sides === 4 ? Math.SQRT2 : 2)); x.position.y = y0; return x; }
function prism(r, h, sides, tex, y0, top = r) { const geo = new THREE.CylinderGeometry(top, r, h, sides, 1); geo.translate(0, h / 2, 0); const x = solid(geo, mat(tex)); x.position.y = y0; return x; }
function dome(r, tex, y0) { const geo = new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2); const x = solid(geo, mat(tex)); x.position.y = y0; return x; }
function column(r, h, x, z, y0 = 0) { const c = solid(new THREE.CylinderGeometry(r * 0.9, r, h, 10), plain()); c.position.set(x, y0 + h / 2, z); return c; }

// ── 纸剪的树：两片交叉的纸，墨线画的树冠
const treeTex = () => paint('tree', 256, 384, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  const blobs = Array.from({ length: 11 }, () => [w * (0.22 + rnd() * 0.56), h * (0.1 + rnd() * 0.46), w * (0.13 + rnd() * 0.11)]);
  const shape = (pad) => { g.beginPath(); for (const [x, y, r] of blobs) { g.moveTo(x + r + pad, y); g.arc(x, y, r + pad, 0, 7); } g.rect(w * 0.46 - pad, h * 0.5, w * 0.08 + pad * 2, h * 0.5); g.fill(); };
  g.fillStyle = INK; shape(2.4);          // 先用墨色铺一层大一点的，再用纸色盖上：只留外轮廓一圈墨线
  g.fillStyle = PAPER; shape(0);
  g.save(); g.globalCompositeOperation = 'source-atop';
  wash(g, 0, 0, w, h * 0.74, '#7f9a5a', 0.55); wash(g, w * 0.4, h * 0.52, w * 0.2, h * 0.48, '#6b4a2e', 0.5);
  for (let i = 0; i < 220; i++) { const x = w * (0.2 + rnd() * 0.6), y = h * (0.06 + rnd() * 0.56); line(g, x, y, x + 4, y + 6, 0.8, 0.35); }          // 叶子的排线
  for (let i = 0; i < 6; i++) { const x = w * (0.47 + rnd() * 0.06); line(g, x, h * 0.55, x + (rnd() - 0.5) * 6, h, 0.9, 0.4); }
  g.restore();
});
function tree(h) {
  const t = treeTex(); const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, alphaTest: 0.5, side: THREE.DoubleSide });
  const g = new THREE.Group();
  for (const r of [0, Math.PI / 2]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(h * 0.67, h), m); p.position.y = h / 2; p.rotation.y = r + 0.3; p.castShadow = true; g.add(p); }
  return g;
}

// ── 各个地方
export function village() {
  const g = new THREE.Group();
  const cottage = (x, z, w, ry = 0) => { const c = new THREE.Group(); c.add(walls(w, 0.2, 0.26, facadeTex({ key: 'cot', floors: 1, cols: 3, tint: '#f3ead6', timber: true }), facadeTex({ key: 'cots', floors: 1, cols: 1, tint: '#efe3c8', door: false, timber: true }))); c.add(gable(w + 0.05, 0.32, 0.24, roofTex('thatch'), 0.2)); const ch = walls(0.05, 0.12, 0.05, roofTex('stone')); ch.position.set(w * 0.25, 0.3, -0.04); c.add(ch); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c); };
  cottage(-0.95, 0.05, 0.42, 0.12); cottage(-0.42, 0.18, 0.36, -0.08); cottage(0.62, 0.1, 0.4, 0.1);
  // 木头小教堂：陡屋顶，前面一座钟楼
  const ch = new THREE.Group();
  ch.add(walls(0.46, 0.3, 0.3, facadeTex({ key: 'wood', floors: 1, cols: 2, tint: '#8a6440', planks: true, door: false }), facadeTex({ key: 'wood', floors: 1, cols: 2, tint: '#8a6440', planks: true, door: false })));
  ch.add(gable(0.5, 0.36, 0.36, roofTex('shingle'), 0.3));
  const tw = walls(0.17, 0.52, 0.17, facadeTex({ key: 'woodt', floors: 2, cols: 1, tint: '#7d5a38', planks: true, door: true, arch: true })); tw.position.x = -0.33; ch.add(tw);
  const tr = pyramid(0.19, 0.19, 0.3, roofTex('shingle'), 0.52); tr.position.x = -0.33; ch.add(tr);
  const cr1 = solid(new THREE.BoxGeometry(0.012, 0.12, 0.012), plain()), cr2 = solid(new THREE.BoxGeometry(0.06, 0.012, 0.012), plain()); cr1.position.set(-0.33, 0.88, 0); cr2.position.set(-0.33, 0.9, 0); ch.add(cr1, cr2);
  ch.position.set(0.08, 0, -0.12); g.add(ch);
  for (const [x, z, h] of [[-1.25, -0.15, 0.62], [-0.7, -0.2, 0.78], [0.38, -0.3, 0.7], [1.0, -0.05, 0.6], [-0.15, 0.3, 0.42]]) { const t = tree(h); t.position.set(x, 0, z); g.add(t); }
  // 篱笆
  for (let i = 0; i < 18; i++) { const p = solid(new THREE.BoxGeometry(0.012, 0.07, 0.012), mat(roofTex('shingle'))); p.position.set(-1.1 + i * 0.12, 0.035, 0.36); g.add(p); }
  const rail = solid(new THREE.BoxGeometry(2.1, 0.01, 0.01), mat(roofTex('shingle'))); rail.position.set(-0.08, 0.05, 0.36); g.add(rail);
  return g;
}
export function school() {
  const g = new THREE.Group();
  g.add(walls(1.0, 0.42, 0.38, facadeTex({ key: 'school', floors: 2, cols: 7, tint: '#e9dcc0', door: false, w: 384 }), facadeTex({ key: 'schools', floors: 2, cols: 3, tint: '#e9dcc0', door: false })));
  g.add(pyramid(1.02, 0.4, 0.14, roofTex('tile'), 0.42));
  for (let i = 0; i < 4; i++) g.add(column(0.022, 0.34, -0.18 + i * 0.12, 0.25));
  const ped = gable(0.46, 0.12, 0.08, roofTex('stone'), 0.34); ped.rotation.y = 0; ped.position.z = 0.25; g.add(ped);
  const step = walls(0.5, 0.03, 0.14, roofTex('stone')); step.position.z = 0.26; g.add(step);
  return g;
}
export function vienna() {
  const g = new THREE.Group();
  // 圣斯德望大教堂：很陡的花纹屋顶 + 南边那座很高的尖塔
  const sd = new THREE.Group();
  sd.add(walls(1.15, 0.42, 0.36, facadeTex({ key: 'goth', floors: 1, cols: 6, tint: '#d6c6a2', door: false, arch: true, w: 384 }), facadeTex({ key: 'goths', floors: 1, cols: 2, tint: '#d6c6a2', arch: true })));
  sd.add(gable(1.15, 0.4, 0.5, roofTex('chevron'), 0.42));
  const tw = new THREE.Group();
  let y = 0;
  for (const [r, h] of [[0.1, 0.4], [0.088, 0.26], [0.076, 0.22], [0.064, 0.18], [0.054, 0.14]]) { tw.add(prism(r, h, 8, facadeTex({ key: `gt${r}`, floors: 1, cols: 3, tint: '#d2c19b', door: false, arch: true }), y, r * 0.9)); y += h; }
  tw.add(prism(0.048, 0.62, 8, roofTex('stone'), y, 0.003)); tw.position.set(0.3, 0, 0.24); sd.add(tw);
  sd.position.set(0.05, 0, -0.05); g.add(sd);
  // 宫殿（美泉宫那种黄）
  const pal = (x, z, w) => { const p = new THREE.Group(); p.add(walls(w, 0.34, 0.26, facadeTex({ key: `pal${w}`, floors: 3, cols: Math.round(w * 11), tint: '#e2c46a', door: true, w: 384 }), facadeTex({ key: 'pals', floors: 3, cols: 3, tint: '#e2c46a', door: false }))); p.add(pyramid(w + 0.02, 0.28, 0.1, roofTex('lead'), 0.34)); p.position.set(x, 0, z); g.add(p); };
  pal(-1.25, 0.12, 0.8); pal(1.45, 0.16, 0.62);
  // 绿铜圆顶的教堂
  const kc = new THREE.Group();
  kc.add(walls(0.42, 0.3, 0.3, facadeTex({ key: 'kc', floors: 1, cols: 3, tint: '#e5d6b4', door: true, arch: true })));
  kc.add(prism(0.15, 0.12, 16, facadeTex({ key: 'drum', floors: 1, cols: 8, tint: '#e5d6b4', door: false, arch: true }), 0.3));
  kc.add(dome(0.16, roofTex('copper'), 0.42)); kc.add(prism(0.03, 0.1, 8, roofTex('copper'), 0.57, 0.004));
  kc.position.set(0.95, 0, 0.36); kc.scale.setScalar(0.9); g.add(kc);
  return g;
}
export function parisRow(n = 5, seed = 1) {
  const g = new THREE.Group(); let x = 0;
  for (let i = 0; i < n; i++) {
    const w = 0.24 + ((i * 37 + seed * 11) % 7) * 0.025, h = 0.5 + ((i * 53 + seed * 7) % 5) * 0.045, b = new THREE.Group();
    b.add(walls(w, h, 0.3, facadeTex({ key: `par${i % 3}`, floors: 5, cols: 3, tint: i % 2 ? '#e8dcc2' : '#e2d3b4', door: i % 2 === 0, w: 192, h: 320 }), facadeTex({ key: 'pars', floors: 5, cols: 1, tint: '#e2d3b4', door: false, w: 128, h: 320 })));
    b.add(prism(0.5, 0.16, 4, roofTex('slate'), h, 0.36).rotateY(Math.PI / 4));
    b.children[b.children.length - 1].scale.set(w * 1.38, 1, 0.42);
    for (const cx of [-w * 0.3, w * 0.28]) { const c = walls(0.05, 0.1, 0.05, roofTex('tile')); c.position.set(cx, h + 0.1, -0.06); b.add(c); }
    b.position.x = x + w / 2; x += w + 0.01; g.add(b);
  }
  g.children.forEach((c) => { c.position.x -= x / 2; });
  return g;
}
export function notreDame() {
  const g = new THREE.Group();
  g.add(walls(1.0, 0.3, 0.32, facadeTex({ key: 'ndn', floors: 1, cols: 6, tint: '#d9ccae', door: false, arch: true, w: 384 })));
  g.add(gable(1.0, 0.34, 0.28, roofTex('lead'), 0.3));
  // 西立面：两座方塔（圣母院最认得出的样子），中间一扇玫瑰窗
  const front = new THREE.Group();
  front.add(walls(0.2, 0.52, 0.38, facadeTex({ key: 'ndf', floors: 2, cols: 1, tint: '#ddd0b2', arch: true, rose: true })));
  for (const tz of [-0.13, 0.13]) { const t = walls(0.18, 0.34, 0.13, facadeTex({ key: 'ndt', floors: 2, cols: 1, tint: '#ddd0b2', door: false, arch: true })); t.position.set(0, 0.52, tz); front.add(t); }
  front.rotation.y = 0; front.position.set(-0.6, 0, 0); g.add(front);
  const fl = prism(0.028, 0.36, 8, roofTex('lead'), 0.56, 0.002); fl.position.x = 0.18; g.add(fl);
  return g;
}
export function pantheon() {
  const g = new THREE.Group();
  g.add(walls(0.62, 0.36, 0.52, facadeTex({ key: 'pan', floors: 1, cols: 1, tint: '#e4d8bc', door: false })));
  g.add(prism(0.2, 0.2, 20, facadeTex({ key: 'pandrum', floors: 1, cols: 10, tint: '#e4d8bc', door: false, arch: true }), 0.36));
  g.add(dome(0.2, roofTex('lead'), 0.56)); g.add(prism(0.04, 0.12, 8, roofTex('stone'), 0.74, 0.01));
  for (let i = 0; i < 6; i++) g.add(column(0.022, 0.32, -0.25 + i * 0.1, 0.33));
  const ped = gable(0.62, 0.16, 0.1, roofTex('stone'), 0.32); ped.position.z = 0.33; g.add(ped);
  return g;
}
export function madeleine() {
  const g = new THREE.Group();
  const pod = walls(1.0, 0.1, 0.52, roofTex('stone')); g.add(pod);
  const cell = walls(0.82, 0.38, 0.34, facadeTex({ key: 'mad', floors: 1, cols: 1, tint: '#e2d6b8', door: true, arch: false })); cell.position.y = 0.1 + 0.19 - 0.19; cell.position.y = 0.1; g.add(cell);
  for (let i = 0; i < 8; i++) { g.add(column(0.024, 0.38, -0.42 + i * 0.12, 0.22, 0.1)); g.add(column(0.024, 0.38, -0.42 + i * 0.12, -0.22, 0.1)); }
  const ent = walls(1.0, 0.06, 0.52, roofTex('stone')); ent.position.y = 0.48; g.add(ent);
  g.add(gable(1.0, 0.52, 0.12, roofTex('stone'), 0.54));
  return g;
}

// ── 剪影（黑纸剪的人，立在纸上）
const silCache = new Map();
export function silhouette(name, h, meta) {
  const m = meta?.[name] || { w: 1, h: 1 };
  if (!silCache.has(name)) { const t = new THREE.TextureLoader().load(assetUrl(`/english/chopin/sil/${name}.png`)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; silCache.set(name, new THREE.MeshStandardMaterial({ map: t, color: 0xffffff, roughness: 0.8, alphaTest: 0.5, side: THREE.DoubleSide })); }
  const w = (h * m.w) / m.h;
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), silCache.get(name)); p.position.y = h / 2; p.castShadow = true;
  p.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: silCache.get(name).map, alphaTest: 0.5 });
  const g = new THREE.Group(); g.add(p); g.userData = { w, h, meta: m }; return g;
}
/** 一顶 19 世纪的高礼帽（剪影里的绅士脱帽致敬时用） */
export function topHat(s = 0.1) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x14100d, roughness: 0.6 });
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.36, s * 0.32, s * 0.78, 20), m); crown.position.y = s * 0.42;
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(s * 0.56, s * 0.56, s * 0.04, 24), m); brim.position.y = s * 0.03; brim.scale.z = 0.8;
  g.add(crown, brim); return g;
}

/** 立起来：把一组东西放在纸面一点上（框架 f：t 沿卷轴、n 朝上、z 朝镜头那边），k 从 0（平躺）到 1（站直） */
export function popup(obj, { lean = 1 } = {}) {
  const root = new THREE.Group(), hinge = new THREE.Group(); hinge.add(obj); root.add(hinge);
  const P = { root, hinge, k: 0, to: 0, v: 0, lean, set(k) { P.k = k; P.apply(); }, apply() { const e = Math.max(0, P.k); hinge.rotation.x = -(Math.PI / 2) * (1 - Math.min(1, e)) * P.lean; hinge.scale.y = 0.02 + 0.98 * Math.min(1, e * 1.6); root.visible = P.k > 0.001; } };
  P.apply(); return P;
}
