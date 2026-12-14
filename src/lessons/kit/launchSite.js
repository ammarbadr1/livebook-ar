// 英语 Unit 6 的发射场（课本单元首页那张照片的世界），实时 3D：黄昏或夜里。
// 单元首页（u6open）站在这里抬头看天；Section B 阅读的第 1 段也从这里的夜空开始。
// 单位：米，y 朝上；镜头站在停机坪上，朝 -z 看。全部用代码搭（不用课本照片）。
import * as THREE from 'three';

const NOISE = `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return v; }
`;

// 天空：黄昏（地平线橙、往上青蓝、天顶深蓝）→ 夜（深蓝 + 银河），低处有被夕阳照亮的云
export const skyMat = () => new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { uTime: { value: 0 }, uNight: { value: 0 }, uSun: { value: new THREE.Vector3(-0.83, -0.06, -0.55).normalize() } },
  vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }`,
  fragmentShader: `${NOISE}
    varying vec3 vDir; uniform float uTime; uniform float uNight; uniform vec3 uSun;
    void main(){
      vec3 d = normalize(vDir); float h = d.y;
      float sd = max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSun.x, 0.0, uSun.z))), 0.0);
      // 黄昏
      vec3 hz = mix(vec3(0.86, 0.50, 0.40), vec3(1.0, 0.63, 0.34), pow(sd, 3.0));
      vec3 c = hz;
      c = mix(c, vec3(0.78, 0.52, 0.50), smoothstep(0.02, 0.10, h) * (1.0 - 0.6 * sd));
      c = mix(c, vec3(0.30, 0.43, 0.54), smoothstep(0.06, 0.30, h));
      c = mix(c, vec3(0.10, 0.20, 0.33), smoothstep(0.26, 0.62, h));
      c = mix(c, vec3(0.035, 0.07, 0.15), smoothstep(0.58, 1.0, h));
      c += vec3(1.0, 0.52, 0.22) * pow(sd, 10.0) * (1.0 - smoothstep(0.0, 0.22, h)) * 0.55;
      // 夜
      vec3 n = mix(vec3(0.05, 0.07, 0.13), vec3(0.012, 0.02, 0.05), smoothstep(0.0, 0.7, h));
      n += vec3(0.10, 0.08, 0.10) * (1.0 - smoothstep(0.0, 0.12, h));            // 远处城镇的一点光
      // 银河：一条斜着的带
      vec3 g = normalize(vec3(0.42, 0.62, -0.66));
      float band = 1.0 - abs(dot(d, normalize(cross(g, vec3(0.9, 0.1, 0.3)))));
      float mw = smoothstep(0.86, 1.0, band) * (0.55 + 0.45 * fbm(d.xz * 9.0 + d.y * 4.0)) * smoothstep(0.02, 0.25, h);
      n += vec3(0.24, 0.24, 0.30) * mw * 1.15;
      c = mix(c, n, uNight);
      // 云：只在低处，朝太阳的一面被照亮
      if (h > 0.0) {
        vec2 uv = d.xz / (h + 0.06);
        float k = fbm(uv * 0.55 + vec2(uTime * 0.006, 0.0));
        float lit = fbm(uv * 0.55 + vec2(uTime * 0.006, 0.0) + normalize(uSun.xz) * 0.12);
        float m = smoothstep(0.44, 0.70, k) * (1.0 - smoothstep(0.16, 0.55, h)) * smoothstep(0.0, 0.025, h);
        vec3 bright = mix(vec3(1.0, 0.60, 0.38), vec3(1.0, 0.78, 0.58), pow(sd, 2.0));
        vec3 shade = mix(vec3(0.24, 0.22, 0.32), vec3(0.42, 0.28, 0.32), sd);
        vec3 cc = mix(shade, bright, clamp((k - lit) * 7.0 + 0.5, 0.0, 1.0) * (0.55 + 0.45 * (1.0 - smoothstep(0.05, 0.4, h))));
        cc = mix(cc, vec3(0.06, 0.07, 0.11), uNight);
        c = mix(c, cc, m * mix(0.92, 0.55, uNight));
      }
      gl_FragColor = vec4(pow(c, vec3(2.2)), 1.0);
    }`,
});

export function starField(count, radius) {
  const pos = new Float32Array(count * 3), mag = new Float32Array(count), col = new Float32Array(count * 3), ph = new Float32Array(count);
  const g = new THREE.Vector3(0.42, 0.62, -0.66).normalize(), axis = new THREE.Vector3().crossVectors(g, new THREE.Vector3(0.9, 0.1, 0.3)).normalize();
  let i = 0;
  while (i < count) {
    const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    const d = new THREE.Vector3(r * Math.cos(a), u, r * Math.sin(a));
    if (d.y < -0.05) continue;
    const inBand = 1 - Math.abs(d.dot(axis));
    if (inBand < 0.9 && Math.random() < 0.45) continue;           // 银河附近星更密
    pos.set([d.x * radius, d.y * radius, d.z * radius], i * 3);
    mag[i] = Math.pow(Math.random(), 7.0);
    const t = Math.random();
    col.set(t < 0.15 ? [0.75, 0.83, 1.0] : t > 0.88 ? [1.0, 0.86, 0.68] : [1, 1, 1], i * 3);
    ph[i] = Math.random() * 6.28; i++;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('mag', new THREE.BufferAttribute(mag, 1));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uTime: { value: 0 }, uNight: { value: 0 }, uPx: { value: 1 } },
    vertexShader: `attribute float mag; attribute float ph; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uTime; uniform float uNight; uniform float uPx;
      void main(){ vec3 d = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p;
        float vis = smoothstep(0.02, 0.22, d.y) * mix(smoothstep(0.30, 0.75, d.y) * step(0.55, mag), 1.0, uNight);
        float tw = 0.75 + 0.25 * sin(uTime * (1.3 + mag * 2.0) + ph);
        vA = vis * tw * (0.35 + 0.65 * mag); vC = color; gl_PointSize = (1.4 + mag * 3.2) * uPx; }`,
    fragmentShader: `varying vec3 vC; varying float vA; void main(){ vec2 q = gl_PointCoord - 0.5; float r = length(q); float a = smoothstep(0.5, 0.0, r); gl_FragColor = vec4(vC * a * vA * 1.6, a * vA); }`,
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = -1;
  return pts;
}

// 远山：三层山脊，越远越淡（和地平线的颜色混在一起）
export function ridges() {
  const g = new THREE.Group();
  const layers = [
    { r: 4200, hMin: 120, hMax: 420, seed: 3.1, dusk: 0x7b6f86, night: 0x0d1220 },
    { r: 2800, hMin: 60, hMax: 230, seed: 7.7, dusk: 0x544e66, night: 0x090c16 },
    { r: 1700, hMin: 20, hMax: 110, seed: 12.3, dusk: 0x34303f, night: 0x06070d },
  ];
  const n = (x, s) => Math.sin(x * 1.7 + s) * 0.5 + Math.sin(x * 4.3 + s * 2.1) * 0.25 + Math.sin(x * 9.1 + s * 0.7) * 0.12 + Math.sin(x * 19.0 + s) * 0.06;
  for (const L of layers) {
    const seg = 220, pos = [], idx = [];
    for (let i = 0; i <= seg; i++) {
      const a = -Math.PI * 0.95 + (i / seg) * Math.PI * 1.9;          // 前方大半圈
      const x = Math.sin(a) * L.r, z = -Math.cos(a) * L.r;
      const hh = L.hMin + (L.hMax - L.hMin) * (0.5 + 0.5 * n(a * 2.2, L.seed));
      pos.push(x, -60, z, x, hh, z);
      if (i < seg) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx);
    const m = new THREE.MeshBasicMaterial({ color: L.dusk, fog: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, m); mesh.userData = L; g.add(mesh);
  }
  return g;
}

// 停机坪：混凝土方块，近处看得到接缝，越远越融进地平线；探照灯照到的地方暖一点
const groundMat = () => new THREE.ShaderMaterial({
  uniforms: { uNight: { value: 0 }, uFog: { value: new THREE.Color(0.86, 0.55, 0.42) }, uPools: { value: [new THREE.Vector3(30, -150, 40), new THREE.Vector3(-38, -205, 26), new THREE.Vector3(112, -228, 26)] } },
  vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `${NOISE}
    varying vec3 vW; uniform float uNight; uniform vec3 uFog; uniform vec3 uPools[3];
    void main(){
      vec2 p = vW.xz; float dist = length(vW.xz);
      vec2 cell = abs(fract(p / 9.0) - 0.5);
      float seam = 1.0 - smoothstep(0.0, 0.012 + dist * 0.00008, 0.5 - max(cell.x, cell.y));
      float grain = fbm(p * 0.35) * 0.5 + fbm(p * 2.1) * 0.25;
      vec3 duskC = vec3(0.40, 0.33, 0.31) * (0.85 + grain * 0.3);
      vec3 nightC = vec3(0.045, 0.048, 0.06) * (0.85 + grain * 0.3);
      vec3 c = mix(duskC, nightC, uNight);
      c *= 1.0 - seam * 0.28 * (1.0 - smoothstep(60.0, 260.0, dist));
      for (int i = 0; i < 3; i++){ float d = length(p - uPools[i].xy); c += vec3(1.0, 0.78, 0.5) * exp(-d * d / (uPools[i].z * uPools[i].z)) * mix(0.16, 0.22, uNight); }
      vec3 fogC = mix(uFog, vec3(0.05, 0.06, 0.1), uNight);
      c = mix(c, fogC, smoothstep(90.0, 1500.0, dist) * 0.92);
      gl_FragColor = vec4(pow(c, vec3(2.2)), 1.0);
    }`,
});

function flagTexture() {
  const c = document.createElement('canvas'); c.width = 96; c.height = 64;
  const g = c.getContext('2d'); g.fillStyle = '#de2910'; g.fillRect(0, 0, 96, 64);
  const star = (x, y, r, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = '#ffde00'; g.fill(); g.restore(); };
  star(16, 16, 9.6, 0); star(32, 6.4, 3.2, 0.9); star(38.4, 12.8, 3.2, 0.4); star(38.4, 22.4, 3.2, 0); star(32, 28.8, 3.2, 0.9);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function windowTexture(cols, rows, litRatio) {
  const c = document.createElement('canvas'); c.width = cols * 16; c.height = rows * 16;
  const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    if (Math.random() > litRatio) continue;
    g.fillStyle = Math.random() < 0.2 ? '#ffe9c4' : '#ffc77a'; g.fillRect(x * 16 + 5, y * 16 + 6, 6, 5);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function rocket() {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xecebe6, roughness: 0.5, metalness: 0.05 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a2a2e, roughness: 0.6 });
  const nozzle = new THREE.MeshStandardMaterial({ color: 0x3a3532, roughness: 0.45, metalness: 0.6 });
  // 芯级 + 二级 + 整流罩 + 逃逸塔（LatheGeometry 一条轮廓转出来）
  const prof = [[0, 0], [1.68, 0], [1.68, 41.5], [1.68, 42.2], [1.68, 49.5], [1.92, 50.4], [1.92, 54.2], [1.6, 56.6], [0.95, 58.4], [0.32, 59.4], [0.18, 59.6], [0, 59.7]].map(([x, y]) => new THREE.Vector2(x, y));
  const core = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), white); g.add(core);
  for (const y of [8, 41.8, 49.6]) { const band = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.7, 48, 1, true), dark); band.position.y = y; g.add(band); }
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.32, 6.2, 8), white); tower.position.y = 62.6; g.add(tower);
  for (let i = 0; i < 4; i++) { const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 0.9), white); const a = (i / 4) * Math.PI * 2 + Math.PI / 4; fin.position.set(Math.cos(a) * 0.45, 60.4, Math.sin(a) * 0.45); fin.rotation.y = -a; g.add(fin); }
  // 四个助推器
  const bprof = [[0, 0], [1.12, 0], [1.12, 15.4], [0.95, 17.4], [0.55, 18.9], [0.2, 19.6], [0, 19.7]].map(([x, y]) => new THREE.Vector2(x, y));
  const bgeo = new THREE.LatheGeometry(bprof, 32);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const b = new THREE.Mesh(bgeo, white); b.position.set(Math.cos(a) * 2.85, 0.4, Math.sin(a) * 2.85); g.add(b);
    const n = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.8, 1.4, 16), nozzle); n.position.set(b.position.x, -0.3, b.position.z); g.add(n);
  }
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.4), new THREE.MeshStandardMaterial({ map: flagTexture(), roughness: 0.6 }));
  flag.position.set(-0.6, 45.2, 1.6); flag.rotation.y = -0.36; g.add(flag);
  return g;
}

// 脐带塔：红色钢架（实例化的细杆），几层工作平台伸向火箭
function towerMesh() {
  const g = new THREE.Group();
  const red = new THREE.MeshStandardMaterial({ color: 0xc0462c, roughness: 0.7, metalness: 0.15 });
  const bars = [];
  const W = 9, H = 82, step = 5;
  const add = (a, b, t = 0.32) => bars.push([a, b, t]);
  const corners = [[-W / 2, -W / 2], [W / 2, -W / 2], [W / 2, W / 2], [-W / 2, W / 2]];
  for (const [x, z] of corners) add(new THREE.Vector3(x, 0, z), new THREE.Vector3(x, H, z), 0.55);
  for (let y = 0; y < H; y += step) {
    for (let i = 0; i < 4; i++) {
      const [x1, z1] = corners[i], [x2, z2] = corners[(i + 1) % 4];
      add(new THREE.Vector3(x1, y + step, z1), new THREE.Vector3(x2, y + step, z2));
      if ((y / step) % 2 === 0) add(new THREE.Vector3(x1, y, z1), new THREE.Vector3(x2, y + step, z2), 0.18);
      else add(new THREE.Vector3(x2, y, z2), new THREE.Vector3(x1, y + step, z1), 0.18);
    }
  }
  add(new THREE.Vector3(0, H, 0), new THREE.Vector3(0, H + 14, 0), 0.25);          // 避雷针
  const box = new THREE.BoxGeometry(1, 1, 1);
  const inst = new THREE.InstancedMesh(box, red, bars.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  bars.forEach(([a, b, t], i) => {
    const d = b.clone().sub(a), len = d.length(); q.setFromUnitVectors(up, d.normalize());
    m.compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(t, len, t)); inst.setMatrixAt(i, m);
  });
  g.add(inst);
  // 工作平台（朝 -x 伸向火箭）
  const deck = new THREE.MeshStandardMaterial({ color: 0xb2432b, roughness: 0.75 });
  const lamp = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
  for (const y of [14, 22, 30, 38, 46, 53]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.5, 5), deck); p.position.set(-W / 2 - 2.2, y, 0); g.add(p);          // 平台从塔伸到火箭表面为止
    const rail = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.1, 0.12), red); rail.position.set(-W / 2 - 2.2, y + 0.8, 2.5); g.add(rail);
    for (let k = 0; k < 2; k++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), lamp); l.position.set(-W / 2 - 1 - k * 2.4, y + 0.5, 2.6); g.add(l); }
  }
  return g;
}

function floodlight(target) {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x4b4c52, roughness: 0.6, metalness: 0.4 });
  const H = 30, bars = [];
  const c = [[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]];
  for (const [x, z] of c) bars.push([new THREE.Vector3(x, 0, z), new THREE.Vector3(x * 0.45, H, z * 0.45), 0.16]);
  for (let y = 0; y < H; y += 3) {
    const k0 = 1 - (y / H) * 0.55, k1 = 1 - ((y + 3) / H) * 0.55;
    for (let i = 0; i < 4; i++) { const [x1, z1] = c[i], [x2, z2] = c[(i + 1) % 4]; bars.push([new THREE.Vector3(x1 * k0, y, z1 * k0), new THREE.Vector3(x2 * k1, y + 3, z2 * k1), 0.07]); bars.push([new THREE.Vector3(x1 * k1, y + 3, z1 * k1), new THREE.Vector3(x2 * k1, y + 3, z2 * k1), 0.07]); }
  }
  const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), steel, bars.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  bars.forEach(([a, b, t], i) => { const d = b.clone().sub(a), len = d.length(); q.setFromUnitVectors(up, d.normalize()); m.compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(t, len, t)); inst.setMatrixAt(i, m); });
  g.add(inst);
  const head = new THREE.Group(); head.position.y = H + 1.2; g.add(head);
  head.add(new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.6, 0.4), steel));
  const lampM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.93, 0.8).multiplyScalar(3.2), side: THREE.DoubleSide });
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.85), lampM); l.position.set(-1.9 + k * 1.27, 0.6 - r * 1.2, 0.22); head.add(l); const l2 = l.clone(); l2.position.z = -0.22; head.add(l2); }
  return { group: g, head, H };
}

function building(w, hgt, d, lit) {
  const g = new THREE.Group();
  const wall = new THREE.MeshStandardMaterial({ color: 0xc9c1b6, roughness: 0.85, emissive: 0x2b2420 });
  const tex = windowTexture(Math.max(6, Math.round(w / 1.8)), Math.max(2, Math.round(hgt / 2.2)), lit);
  const front = new THREE.MeshStandardMaterial({ color: 0xc9c1b6, roughness: 0.85, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.6 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(w, hgt, d), [wall, wall, wall, wall, front, wall]);
  box.position.y = hgt / 2; g.add(box);
  return g;
}

/**
 * 搭发射场。返回 { group, update(dt, t, camera), setNight(k), anchors, sky, stars }
 * anchors：火箭顶、指挥中心楼顶等世界坐标（单元首页把目录的灯挂在这些地方）
 */
export function buildLaunchSite({ night = 0 } = {}) {
  const group = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(9000, 48, 24), skyMat()); sky.renderOrder = -2; group.add(sky);
  const stars = starField(4200, 8600); group.add(stars);
  const hills = ridges(); group.add(hills);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000, 1, 1), groundMat()); ground.rotation.x = -Math.PI / 2; group.add(ground);

  const R = rocket(); R.position.set(30, 0, -150); R.rotation.y = 0.5; group.add(R);
  const T = towerMesh(); T.position.set(30 + 10.5, 0, -152); group.add(T);
  // 发射台底座
  const pad = new THREE.Mesh(new THREE.BoxGeometry(34, 4, 26), new THREE.MeshStandardMaterial({ color: 0x6d6862, roughness: 0.9 })); pad.position.set(34, -1.2, -150); group.add(pad);
  const rocketMid = new THREE.Vector3(30, 28, -150);
  const F1 = floodlight(rocketMid); F1.group.position.set(-38, 0, -205); group.add(F1.group);
  const F2 = floodlight(rocketMid); F2.group.position.set(112, 0, -228); group.add(F2.group);
  F1.head.lookAt(rocketMid); F2.head.lookAt(rocketMid);
  const centre = building(44, 11, 16, 0.5); centre.position.set(-130, 0, -250); group.add(centre);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.32), new THREE.MeshStandardMaterial({ color: 0xd9d4cc, roughness: 0.5, side: THREE.DoubleSide }));
  dish.position.set(-116, 15.5, -250); dish.rotation.set(-0.9, 0.5, 0); group.add(dish);
  const dishPost = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 5, 8), new THREE.MeshStandardMaterial({ color: 0x9c968e })); dishPost.position.set(-116, 13, -250); group.add(dishPost);
  for (const [x, z, w, hh, d, lit] of [[-215, -330, 36, 8, 14, 0.3], [150, -260, 30, 9, 12, 0.35], [220, -300, 40, 7, 14, 0.28], [-55, -320, 24, 6, 10, 0.22]]) { const b = building(w, hh, d, lit); b.position.set(x, 0, z); group.add(b); }

  // 灯光
  const hemi = new THREE.HemisphereLight(0x7d92b0, 0x3b2c26, 0.75); group.add(hemi);
  const sun = new THREE.DirectionalLight(0xff9a5c, 1.6); sun.position.set(-800, 60, -520); group.add(sun, sun.target); sun.target.position.set(30, 20, -150);
  const spots = [];
  for (const F of [F1, F2]) {
    const s = new THREE.SpotLight(0xffe2bc, 1.1, 0, 0.42, 0.7, 0);
    s.position.copy(F.group.position).add(new THREE.Vector3(0, F.H + 1.4, 0));
    s.target.position.copy(rocketMid); group.add(s, s.target); spots.push(s);
  }

  const anchors = {
    rocketTip: new THREE.Vector3(30, 66, -150),
    centre: new THREE.Vector3(-108, 12, -250),
    pad: new THREE.Vector3(30, 0, -150),
  };

  const S = {
    group, sky, stars, anchors, rocket: R,
    setNight(k) {
      sky.material.uniforms.uNight.value = k; stars.material.uniforms.uNight.value = k; ground.material.uniforms.uNight.value = k;
      for (const m of hills.children) m.material.color.lerpColors(new THREE.Color(m.userData.dusk), new THREE.Color(m.userData.night), k);
      hemi.intensity = 0.75 * (1 - k) + 0.18 * k; hemi.color.lerpColors(new THREE.Color(0x7d92b0), new THREE.Color(0x24304d), k);
      sun.intensity = 1.6 * (1 - k) + 0.25 * k; sun.color.lerpColors(new THREE.Color(0xff9a5c), new THREE.Color(0x8fa6d8), k);
    },
    update(dt, t, camera) {
      sky.material.uniforms.uTime.value = t; stars.material.uniforms.uTime.value = t;
      stars.material.uniforms.uPx.value = Math.min(devicePixelRatio || 1, 1.6);
      if (camera) { sky.position.copy(camera.position); stars.position.copy(camera.position); }
    },
  };
  S.setNight(night);
  return S;
}
