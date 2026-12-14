// 李白《夜宿山寺》的那座山顶高楼，夜里，头顶银河（英语 Unit 6 阅读第 1 段：古人抬头看星星，想它们是什么）。
// 危楼高百尺，手可摘星辰：镜头站在山腰仰看，楼顶几乎碰到星星。
// 天上能点的三处：北斗（斗为帝车）、牛郎星和织女星（隔着天河）、天河本身（天上住着神仙：恐惊天上人）。
// 全部用代码搭；单位：米，y 朝上，镜头朝 -z 看。
import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { skyMat, starField } from './launchSite.js';

const dirOf = (az, el) => { const a = THREE.MathUtils.degToRad(az), e = THREE.MathUtils.degToRad(el); return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)); };

// 飞檐的屋顶：四坡往下凹，四个角往上翘
function roofGeo(R, H, lift) {
  const N = 24, pos = [], idx = [];
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const u = (i / N) * 2 - 1, v = (j / N) * 2 - 1, m = Math.max(Math.abs(u), Math.abs(v));
    const y = H * Math.pow(1 - m, 1.7) + lift * Math.pow(Math.abs(u * v), 3) * Math.pow(m, 6);
    pos.push(u * R, y, v * R);
  }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

function windowsTex() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 128, 64);
  for (let i = 0; i < 4; i++) { const lit = Math.random() < 0.7; g.fillStyle = lit ? '#c98a44' : '#2a1a0c'; g.fillRect(10 + i * 30, 18, 18, 30); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(18 + i * 30, 18, 2, 30); g.fillRect(10 + i * 30, 32, 18, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function tower() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x5a2a1c, roughness: 0.8 });
  const tile = new THREE.MeshStandardMaterial({ color: 0x2b2d33, roughness: 0.55, metalness: 0.1, side: THREE.DoubleSide });
  const stone = new THREE.MeshStandardMaterial({ color: 0x6d6a66, roughness: 0.95 });
  const lantern = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.62, 0.28).multiplyScalar(2.0) });
  const base = new THREE.Mesh(new THREE.BoxGeometry(16, 2.2, 16), stone); base.position.y = 1.1; g.add(base);
  const levels = [[11, 7.2, 2.4, 2.3], [9.6, 6.2, 2.2, 2.1], [8.2, 5.6, 2.0, 1.9], [6.8, 5.0, 1.8, 1.7], [5.4, 4.4, 1.6, 1.6]];
  let y = 2.2;
  for (const [w, hh, over, rh] of levels) {
    const win = new THREE.MeshStandardMaterial({ color: 0x5a2a1c, roughness: 0.8, emissive: 0xffffff, emissiveMap: windowsTex(), emissiveIntensity: 0.7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, hh, w), [win, win, wood, wood, win, win]); body.position.y = y + hh / 2; g.add(body);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.5, w + 1.2), wood); rail.position.y = y + 0.9; g.add(rail);
    const roof = new THREE.Mesh(roofGeo(w / 2 + over, rh, 1.6), tile); roof.position.y = y + hh - 0.15; g.add(roof);
    const R = w / 2 + over;
    for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), lantern); l.position.set(sx * R * 0.97, y + hh + 0.95, sz * R * 0.97); g.add(l); }
    y += hh + rh * 0.55;
  }
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.35, 6, 8), new THREE.MeshStandardMaterial({ color: 0x9a7b3c, roughness: 0.4, metalness: 0.6 })); spire.position.y = y + 3; g.add(spire);
  return { group: g, top: new THREE.Vector3(0, y + 6, 0) };
}

// 山：近处一座陡峰托着楼，远处几层山脊，下面一片云海
function peak() {
  const geo = new THREE.CylinderGeometry(13, 52, 120, 48, 24, true); const pos = geo.attributes.position, v = new THREE.Vector3();          // 顶上是平的，正好托住楼基
  for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const k = 1 + 0.18 * Math.sin(v.y * 0.21 + Math.atan2(v.z, v.x) * 5) + 0.1 * Math.sin(v.y * 0.7 + v.x * 0.3); pos.setXYZ(i, v.x * k, v.y, v.z * k); }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x23272f, roughness: 1, flatShading: true }));
}

/**
 * 建这一片夜景。返回 { group, update(dt, t, camera), groups: { dipper, lovers, river }, aim, top }
 * groups 里每一处有：dirs（星的方向）、lines（连线）、center（点它的位置）
 */
export function buildTower() {
  const group = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(9000, 48, 24), skyMat()); sky.renderOrder = -2; sky.material.uniforms.uNight.value = 1; group.add(sky);
  const stars = starField(5600, 8600); stars.material.uniforms.uNight.value = 1; group.add(stars);
  // 远山
  for (const [r, hMin, hMax, col, seed] of [[3800, 300, 900, 0x141a28, 1.3], [2400, 160, 520, 0x0e121c, 4.1], [1300, 60, 260, 0x0a0d14, 8.2]]) {
    const seg = 200, P = [], I = [];
    for (let i = 0; i <= seg; i++) { const a = -Math.PI * 0.9 + (i / seg) * Math.PI * 1.8, x = Math.sin(a) * r, z = -Math.cos(a) * r; const n = Math.sin(a * 3.1 + seed) * 0.5 + Math.sin(a * 7.7 + seed * 2) * 0.25 + Math.sin(a * 17 + seed) * 0.1; P.push(x, -400, z, x, hMin + (hMax - hMin) * (0.5 + 0.5 * n), z); if (i < seg) { const b = i * 2; I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex(I);
    group.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, fog: false, side: THREE.DoubleSide })));
  }
  // 云海：一层淡淡的光
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'varying vec3 vW; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } void main(){ vec2 p = vW.xz * 0.004; float m = n(p) * 0.6 + n(p * 2.3) * 0.3 + n(p * 5.1) * 0.1; float d = length(vW.xz); float a = smoothstep(0.35, 0.8, m) * smoothstep(5000.0, 400.0, d) * 0.5; gl_FragColor = vec4(pow(vec3(0.42, 0.48, 0.62), vec3(2.2)) * 0.7, a); }',
  }));
  sea.rotation.x = -Math.PI / 2; sea.position.y = -60; group.add(sea);
  const pk = peak(); pk.position.set(0, -60, -70); group.add(pk);
  const T = tower(); T.group.position.set(0, 0, -70); group.add(T.group);
  const moon = new THREE.DirectionalLight(0x9fb4e8, 0.55); moon.position.set(-300, 400, 200); group.add(moon);
  group.add(new THREE.HemisphereLight(0x1d2a48, 0x07080c, 0.35));
  const warm = new THREE.PointLight(0xffa04a, 90, 70, 2); warm.position.set(-6, 10, -52); group.add(warm);

  // 天上能点的三处（方向，跟着镜头）
  const n = new THREE.Vector3().crossVectors(new THREE.Vector3(0.42, 0.62, -0.66).normalize(), new THREE.Vector3(0.9, 0.1, 0.3)).normalize();      // 银河带的法线（和天空着色器里同一条带）
  const onBand = (v) => v.clone().sub(n.clone().multiplyScalar(v.dot(n))).normalize();
  const b0 = onBand(dirOf(12, 52));
  const side = (k) => b0.clone().multiplyScalar(Math.cos(k)).add(n.clone().multiplyScalar(Math.sin(k))).normalize();
  const vega = side(0.3), altair = side(-0.3).applyAxisAngle(b0.clone().cross(n).normalize(), 0.12);
  const river = [-0.6, -0.3, 0, 0.3, 0.6, 0.9].map((k) => b0.clone().applyAxisAngle(n, k));
  // 北斗：真实的七颗星（赤经、赤纬）按小范围投影到西北方的天上
  const BD = [[11.062, 61.75], [11.031, 56.38], [11.897, 53.69], [12.257, 57.03], [12.9, 55.96], [13.399, 54.93], [13.792, 49.31]];
  const c0 = dirOf(4, 58), e1 = new THREE.Vector3().crossVectors(c0, new THREE.Vector3(0, 1, 0)).normalize().negate(), e2 = new THREE.Vector3().crossVectors(e1, c0).normalize().negate();
  const dipper = BD.map(([ra, dec]) => { const x = THREE.MathUtils.degToRad((ra - 12.4) * 15 * Math.cos(THREE.MathUtils.degToRad(55.5))), y = THREE.MathUtils.degToRad(dec - 55.5); return c0.clone().add(e1.clone().multiplyScalar(-Math.tan(x) * 1.15)).add(e2.clone().multiplyScalar(Math.tan(y) * 1.15)).normalize(); });

  const R = 8000;
  const starSprite = (d, size, color) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.userData.d = d; s.scale.setScalar(size); s.renderOrder = 1; skyLayer.add(s); return s; };
  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,.75)'); r.addColorStop(0.45, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const skyLayer = new THREE.Group(); group.add(skyLayer);
  for (const d of dipper) starSprite(d, 85, 0xfff3e0);
  starSprite(vega, 150, 0xd8e6ff); starSprite(altair, 120, 0xfff6e6);
  const lineOf = (dirs, color, width = 2.2) => { const g = new LineGeometry(); g.setPositions(dirs.flatMap((d) => [d.x * R, d.y * R, d.z * R])); const m = new LineMaterial({ color, linewidth: width, transparent: true, opacity: 0, worldUnits: false }); m.resolution.set(innerWidth, innerHeight); const l = new Line2(g, m); l.computeLineDistances(); l.frustumCulled = false; l.renderOrder = 2; skyLayer.add(l); return l; };
  const groups = {
    dipper: { dirs: dipper, center: c0.clone(), lines: [lineOf(dipper, 0xffd59a)] },
    lovers: { dirs: [vega, altair], center: b0.clone(), lines: [lineOf([vega, altair], 0xffd59a, 1.6)] },
    river: { dirs: river, center: b0.clone().applyAxisAngle(n, 0.5), lines: [lineOf(river, 0x9fc4ff, 1.4)] },
  };
  const S = {
    group, groups, vega, altair, top: T.top.clone().add(T.group.position),
    show(k, on) { for (const l of groups[k].lines) l.userData.on = on; },
    resize(w, hh) { for (const g of Object.values(groups)) for (const l of g.lines) l.material.resolution.set(w, hh); },
    update(dt, t, camera) {
      sky.material.uniforms.uTime.value = t; stars.material.uniforms.uTime.value = t; stars.material.uniforms.uPx.value = Math.min(devicePixelRatio || 1, 1.6);
      sky.position.copy(camera.position); stars.position.copy(camera.position); skyLayer.position.copy(camera.position);
      for (const s of skyLayer.children) if (s.isSprite) s.position.copy(s.userData.d).multiplyScalar(R);
      for (const g of Object.values(groups)) for (const l of g.lines) { l.material.opacity += ((l.userData.on ? 0.85 : 0) - l.material.opacity) * Math.min(1, dt * 3); l.visible = l.material.opacity > 0.01; }
    },
  };
  return S;
}
