// 英语活页用的真实比例太空（Unit 6 阅读用；以后 Section A 的新闻、天宫也能用）。
// 所有天体按真实距离（千米）放：镜头盯着的那一点放在原点，世界坐标 = (千米 - 盯着的点) / 比例，大尺度下也不丢精度。
// 天体真实大小；太小看不见时换成一个固定像素的亮点。线是能设宽度、边缘平滑的粗线（不是 1 像素的锯齿线）。
// 素材：行星贴图和银河 Solar System Scope（CC BY 4.0），旅行者 1 号模型 NASA/Michael D. Carbajal（public/english/space/CREDITS.md）。
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import reliefUrl from '../data/earth_relief.jpg';
import nightUrl from '../data/earth_night.jpg';
import moonUrl from '../data/moon.jpg';
import { assetUrl } from './assetUrl.js';

export const AU = 1.496e8;
export const LY = 9.461e12;
export const RAD = { sun: 696000, earth: 6371, moon: 1737, mercury: 2440, venus: 6052, mars: 3390, jupiter: 69911, saturn: 58232, uranus: 25362, neptune: 24622, proxima: 107000, vega: 1650000 };
export const PLANETS = [
  { k: 'mercury', a: 0.387, ang: 2.3, c: 0x9c948c, name: 'Mercury', zh: '水星' },
  { k: 'venus', a: 0.723, ang: 4.3, c: 0xe8d2a4, name: 'Venus', zh: '金星' },
  { k: 'earth', a: 1, ang: 0.4, c: 0x5b8fd6, name: 'Earth', zh: '地球' },
  { k: 'mars', a: 1.524, ang: 0.4 + Math.PI, c: 0xd2693e, name: 'Mars', zh: '火星' },
  { k: 'jupiter', a: 5.203, ang: 2.6, c: 0xd6b48c, name: 'Jupiter', zh: '木星' },
  { k: 'saturn', a: 9.537, ang: 3.9, c: 0xe6d29c, name: 'Saturn', zh: '土星' },
  { k: 'uranus', a: 19.19, ang: 5.4, c: 0x9fd6dc, name: 'Uranus', zh: '天王星' },
  { k: 'neptune', a: 30.07, ang: 1.2, c: 0x4f78d8, name: 'Neptune', zh: '海王星' },
];
export const ecl = (lon, lat, r) => { const a = THREE.MathUtils.degToRad(lon), b = THREE.MathUtils.degToRad(lat); return new THREE.Vector3(Math.cos(b) * Math.cos(a) * r, Math.sin(b) * r, -Math.cos(b) * Math.sin(a) * r); };
export const POS = {};
export let MOON_YAW = 0;
for (const p of PLANETS) POS[p.k] = new THREE.Vector3(Math.cos(p.ang) * p.a * AU, 0, -Math.sin(p.ang) * p.a * AU);
POS.sun = new THREE.Vector3();
POS.moon = POS.earth.clone().add(POS.earth.clone().normalize().add(new THREE.Vector3(0, 0.08, 0)).normalize().multiplyScalar(384400));          // 满月：月球在地球背着太阳的那一边，朝地球的一面被照亮
{ const d = POS.earth.clone().sub(POS.moon); MOON_YAW = Math.atan2(-d.z, d.x); }          // 月球被潮汐锁定：贴图经度 0（正面）朝着地球
POS.voyager = ecl(260, 35, 2.5e10);
POS.proxima = ecl(239, -44, 4.0e13);
POS.vega = ecl(285, 62, 25 * LY);
POS.nh = ecl(285, 2, 5.0e9);

const ASSET = '/english/space/';

function glowTex(spikes) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.1, 'rgba(255,255,255,.9)'); r.addColorStop(0.3, 'rgba(255,255,255,.22)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  if (spikes) { g.globalCompositeOperation = 'lighter'; for (const [w, hh] of [[128, 2.5], [2.5, 128]]) { const l = g.createLinearGradient(64 - w / 2, 64 - hh / 2, 64 + w / 2, 64 + hh / 2); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(0.5, 'rgba(255,255,255,.8)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(64 - w / 2, 64 - hh / 2, w, hh); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// 被太阳照亮的球：日面亮、背面暗（地球背面有城市的灯），边缘一圈大气
const litMat = (map, sunDir, { night = null, atmo = null } = {}) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map }, night: { value: night }, uSun: sunDir, uAtmo: { value: atmo ? new THREE.Color(atmo) : new THREE.Color(0, 0, 0) } },
  defines: night ? { HAS_NIGHT: 1 } : {},
  vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform sampler2D map; uniform sampler2D night; uniform vec3 uSun; uniform vec3 uAtmo; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
    void main(){ vec3 n = normalize(vN); float l = dot(n, normalize(uSun)); vec3 day = pow(texture2D(map, vUv).rgb, vec3(2.2));
      vec3 c = day * (smoothstep(-0.08, 0.4, l) * 1.55 + 0.045);
      #ifdef HAS_NIGHT
      vec3 nl = pow(texture2D(night, vUv).rrr, vec3(2.2)) * vec3(1.0, 0.78, 0.46) * 3.2; c += nl * (1.0 - smoothstep(-0.15, 0.08, l));
      #endif
      float rim = pow(1.0 - max(dot(n, vV), 0.0), 3.0); c += uAtmo * rim * (0.35 + 0.65 * smoothstep(-0.25, 0.45, l));
      gl_FragColor = vec4(c, 1.0); }`,
});

// 恒星的表面：边缘暗一点，米粒组织在翻；颜色可换（太阳偏黄，织女星偏白蓝，比邻星偏红）
const starMat = (hot, cool, gain = 1) => new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uHot: { value: new THREE.Vector3(...hot) }, uCool: { value: new THREE.Vector3(...cool) }, uGain: { value: gain } },
  vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vP = position; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
  fragmentShader: `uniform float uTime; uniform vec3 uHot; uniform vec3 uCool; uniform float uGain; varying vec3 vN; varying vec3 vV; varying vec3 vP;
    float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }
    float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){ float mu = max(dot(normalize(vN), normalize(vV)), 0.0); float limb = 0.3 + 0.7 * pow(mu, 0.45);
      float g = n3(vP * 9.0 + uTime * 0.08) * 0.6 + n3(vP * 23.0 - uTime * 0.05) * 0.4;
      vec3 c = mix(uCool, uHot, limb) * (0.78 + 0.44 * g) * limb * uGain;
      gl_FragColor = vec4(c, 1.0); }`,
});

/**
 * 建一个真实比例的太空。W 是 englishWorld 的舞台。返回 S：
 *   S.group / S.rig / S.fly(view, 秒) / S.jump(view) / S.vis（每帧读：哪些线、标签、亮点要显示）
 *   S.line(点[千米], 原点[千米], { color, width, dashed }) / S.dot(千米, { color, px }) / S.tag(key, html, cls) / S.place(千米, out)
 */
export function buildSpace(W, { voyagerFix = [Math.PI / 2, 0, 0] } = {}) {
  const T = THREE, { camera, scene } = W;
  const group = new T.Group(); group.visible = false; scene.add(group);
  const glow = glowTex(false), spark = glowTex(true);
  const loader = new T.TextureLoader();
  const tex = (url) => { const t = loader.load(assetUrl(url)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };

  // 背景：银河全景（无限远，跟着镜头）+ 一些亮一点的星
  const sky = new T.Mesh(new T.SphereGeometry(9500, 64, 32), new T.MeshBasicMaterial({ map: tex(`${ASSET}milkyway.jpg`), side: T.BackSide, depthWrite: false, color: new T.Color(0.55, 0.55, 0.6) }));
  sky.rotation.set(0.95, 0.4, 0.3); sky.renderOrder = -3; group.add(sky);
  const stars = (() => {
    const n = 1400, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, a = Math.random() * 6.283, r = Math.sqrt(1 - u * u); pos.set([r * Math.cos(a) * 9000, u * 9000, r * Math.sin(a) * 9000], i * 3); const b = 0.35 + Math.pow(Math.random(), 8) * 1.1; const t = Math.random(); col.set(t < 0.15 ? [b * 0.8, b * 0.88, b] : t > 0.9 ? [b, b * 0.86, b * 0.7] : [b, b, b], i * 3); }
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const p = new T.Points(geo, new T.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false })); p.frustumCulled = false; p.renderOrder = -2; return p;
  })();
  group.add(stars);

  const sunDir = { value: new T.Vector3(1, 0, 0) };
  const sphere = (mat) => new T.Mesh(new T.SphereGeometry(1, 72, 48), mat);
  const bodies = {};
  const addBody = (k, mesh, color, px = 9, r = RAD[k]) => {
    const marker = new T.Sprite(new T.SpriteMaterial({ map: glow, color, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
    group.add(mesh, marker); bodies[k] = { mesh, marker, r, pos: POS[k], px, color }; return bodies[k];
  };
  addBody('earth', sphere(litMat(tex(reliefUrl), sunDir, { night: tex(nightUrl), atmo: 0x4f8cff })), 0x7fb0ff, 11);
  addBody('moon', sphere(litMat(tex(moonUrl), sunDir)), 0xdedbd2, 13); bodies.moon.mesh.rotation.y = MOON_YAW;
  for (const p of PLANETS) if (p.k !== 'earth') addBody(p.k, sphere(litMat(tex(`${ASSET}${p.k}.jpg`), sunDir, { atmo: p.k === 'venus' ? 0xffe2a8 : p.k === 'mars' ? 0xff9a6a : p.k === 'uranus' || p.k === 'neptune' ? 0x9fd0ff : null })), p.c, p.k === 'jupiter' || p.k === 'saturn' ? 11 : 9);
  { // 土星环：沿半径取贴图
    const g = new T.RingGeometry(1.24, 2.27, 128, 1); const uv = g.attributes.uv, pos = g.attributes.position;
    for (let i = 0; i < uv.count; i++) { const r = Math.hypot(pos.getX(i), pos.getY(i)); uv.setXY(i, (r - 1.24) / (2.27 - 1.24), 0.5); }
    const ringTex = tex(`${ASSET}saturn_ring.png`);
    const ring = new T.Mesh(g, new T.MeshBasicMaterial({ map: ringTex, transparent: true, side: T.DoubleSide, color: new T.Color(0.75, 0.72, 0.65), depthWrite: false }));
    ring.rotation.x = -Math.PI / 2 + 0.47; bodies.saturn.mesh.add(ring);
  }
  addBody('proxima', sphere(starMat([1.5, 0.55, 0.25], [0.9, 0.2, 0.08])), 0xff7a4a, 14);
  addBody('vega', sphere(starMat([0.62, 0.72, 0.98], [0.3, 0.38, 0.72])), 0xcfe0ff, 14);
  const sun = { mesh: sphere(starMat([1.35, 0.82, 0.36], [0.95, 0.3, 0.06])), glow: new T.Sprite(new T.SpriteMaterial({ map: spark, color: 0xffd9a8, transparent: true, depthWrite: false, blending: T.AdditiveBlending })) };
  group.add(sun.mesh, sun.glow);
  const hemi = new T.HemisphereLight(0x8899bb, 0x111118, 0.22); group.add(hemi);
  const sunLight = new T.DirectionalLight(0xfff2e0, 2.6); group.add(sunLight, sunLight.target);

  // 旅行者 1 号（NASA 模型；没加载出来时就只是一个亮点）
  const vg = { group: new T.Group(), model: null, record: new T.Object3D() };
  vg.group.add(vg.record); group.add(vg.group);
  vg.group.lookAt(new T.Vector3(0, 0, 0).sub(POS.voyager).normalize());          // +z 朝着地球
  new GLTFLoader().load(assetUrl(`${ASSET}voyager.glb`), (gltf) => {
    const m = gltf.scene; const box = new T.Box3().setFromObject(m); const size = box.getSize(new T.Vector3());
    const c = box.getCenter(new T.Vector3());
    const k = 13 / Math.max(size.x, size.y, size.z);          // 最长的磁力计杆约 13 米
    m.position.sub(c); const holder = new T.Group(); holder.add(m); holder.scale.setScalar(k); holder.rotation.set(...voyagerFix);
    m.traverse((o) => { if (o.isMesh) { o.material.roughness = Math.min(0.8, (o.material.roughness ?? 0.5) + 0.1); o.material.metalness = 0; } });
    vg.group.add(holder); vg.model = holder; W.onModel?.();
  });
  const vgMarker = new T.Sprite(new T.SpriteMaterial({ map: glow, color: 0xffe3a6, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); group.add(vgMarker);

  // 粗线：几何按“原点”放（千米），每帧用位置和缩放换成世界坐标
  const lines = [];
  const line = (ptsKm, originKm = new T.Vector3(), { color = 0xffc27a, width = 2, dashed = false, opacity = 0.9 } = {}) => {
    const g = new LineGeometry(); const arr = []; for (const p of ptsKm) arr.push(p.x - originKm.x, p.y - originKm.y, p.z - originKm.z); g.setPositions(arr);
    const m = new LineMaterial({ color, linewidth: width, transparent: true, opacity: 0, dashed, dashSize: 1, gapSize: 1, worldUnits: false });
    m.resolution.set(innerWidth, innerHeight);
    const l = new Line2(g, m); l.computeLineDistances(); l.frustumCulled = false; group.add(l);
    const o = { line: l, origin: originKm.clone(), on: false, opacity, setPoints(p2) { const a2 = []; for (const p of p2) a2.push(p.x - o.origin.x, p.y - o.origin.y, p.z - o.origin.z); g.setPositions(a2); l.computeLineDistances(); } };
    lines.push(o); return o;
  };
  W.onResize.add((w, hh) => { for (const o of lines) o.line.material.resolution.set(w, hh); });
  const unitCircle = Array.from({ length: 181 }, (_, i) => { const a = (i / 180) * Math.PI * 2; return new T.Vector3(Math.cos(a), 0, -Math.sin(a)); });
  const orbits = PLANETS.map((p) => { const o = line(unitCircle, new T.Vector3(), { color: 0x8fb4ff, width: 1.3, opacity: 0.3 }); o.a = p.a * AU; o.orbit = true; return o; });

  // 镜头：盯着的点（千米）、比例（千米 / 单位）、方向、距离（单位）、视角、上方
  const rig = { tgt: POS.sun.clone(), S: 1e6, dir: new T.Vector3(0, 0.3, 1).normalize(), dist: 10, fov: 45, up: new T.Vector3(0, 1, 0) };
  let anim = null;
  const FAR = 8000;
  const tmp = new T.Vector3(), q = new T.Vector3();
  const pxWorld = (d) => (2 * d * Math.tan(T.MathUtils.degToRad(camera.fov) / 2)) / innerHeight;
  const place = (km, out = new T.Vector3()) => out.copy(km).sub(rig.tgt).divideScalar(rig.S);
  const clampFar = (v) => { const L = v.distanceTo(camera.position); if (L > FAR) v.sub(camera.position).multiplyScalar(FAR / L).add(camera.position); return v; };
  const vis = { orbits: 0, labels: new Set(), voyager: 1, dots: new Set() };
  const tags = {};
  const tag = (k, html, cls = '') => { const t = W.tag(`<div class="sp-tag ${cls}">${html}</div>`, () => t._p); t._p = new T.Vector3(); t.hidden = true; t.side = cls; t.dx0 = 0; t.dy0 = 0; tags[k] = t; return t; };
  tag('sun', 'the Sun<small>太阳</small>', 'c'); tag('earth', 'Earth<small>地球</small>');
  tag('moon', 'the Moon<small>月球 · 384,400 km</small>', 'l');
  for (const p of PLANETS) if (p.k !== 'earth') tag(p.k, `${p.name}<small>${p.zh}</small>`, 'c');
  tag('voyager', 'Voyager 1<small>旅行者 1 号 · 1977 年发射</small>'); tags.voyager.dx = 60;
  tag('proxima', 'Proxima Centauri<small>比邻星 · 4.2 光年</small>', 'l');
  tag('vega', 'Vega · 织女星<small>一颗真实的太阳 · 25 光年</small>', 'l');
  const dots = {};
  const dot = (k, km, { color = 0xffe3a6, px = 18, label = null, cls = '' } = {}) => {
    const s = new T.Sprite(new T.SpriteMaterial({ map: glow, color, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); group.add(s);
    dots[k] = { s, km: km.clone(), px, on: false }; if (label != null) tag(k, label, cls); return dots[k];
  };

  // 太阳的镜头光晕（屏幕上，沿太阳到画面中心那条线放几个淡淡的光圈）
  const flare = document.createElement('div'); flare.className = 'sp-flare'; W.root.append(flare);
  const ghosts = [[0.35, 70, 'rgba(255,190,120,.10)'], [0.62, 26, 'rgba(160,200,255,.14)'], [1.1, 120, 'rgba(255,170,90,.06)'], [1.45, 44, 'rgba(120,255,200,.08)']].map(([k, r, c]) => { const e = document.createElement('i'); e.style.cssText = `position:absolute;left:0;top:0;width:${r * 2}px;height:${r * 2}px;margin:${-r}px 0 0 ${-r}px;border-radius:50%;background:radial-gradient(circle,${c} 0%,${c.replace(/[\d.]+\)$/, '0)')} 70%);mix-blend-mode:screen;will-change:transform`; flare.append(e); return { e, k }; });

  const S = {
    group, rig, bodies, sun, vg, vgMarker, tags, dots, vis, lines, orbits, place, line, dot, tag, POS, FAR,
    fly(o, dur = 2.6) { return new Promise((done) => { anim = { from: snap(rig), to: snap(o), t: 0, dur, done }; }); },
    jump(o) { Object.assign(rig, snap(o)); anim = null; },
    get flying() { return !!anim; },
    vgAxes() { const qq = vg.group.quaternion; return { x: new T.Vector3(1, 0, 0).applyQuaternion(qq), y: new T.Vector3(0, 1, 0).applyQuaternion(qq), z: new T.Vector3(0, 0, 1).applyQuaternion(qq) }; },
    screenOf(km) { place(km, tmp); if (tmp.distanceTo(camera.position) > FAR) clampFar(tmp); tmp.project(camera); return { x: (tmp.x * 0.5 + 0.5) * innerWidth, y: (-tmp.y * 0.5 + 0.5) * innerHeight, front: tmp.z < 1 }; },
  };
  const snap = (o) => ({ tgt: (o.tgt || rig.tgt).clone(), S: o.S ?? rig.S, dir: (o.dir || rig.dir).clone().normalize(), dist: o.dist ?? rig.dist, fov: o.fov ?? rig.fov, up: (o.up || new T.Vector3(0, 1, 0)).clone().normalize() });

  W.tick((dt, t) => {
    flare.style.display = group.visible ? '' : 'none';
    if (!group.visible) { for (const t of Object.values(tags)) t.hidden = true; return; }          // 太空不在画面上时，它的标签也都收起来
    if (anim) {
      anim.t = Math.min(anim.dur, anim.t + dt); const k = anim.t / anim.dur, e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
      const ls0 = Math.log(anim.from.S), ls1 = Math.log(anim.to.S);
      rig.S = Math.exp(ls0 + (ls1 - ls0) * e);
      const zoomOut = ls1 > ls0 + 0.5, zoomIn = ls0 > ls1 + 0.5;
      const w = zoomOut ? Math.pow(e, 3) : zoomIn ? 1 - Math.pow(1 - e, 3) : e;          // 盯的点等比例够大了再挪
      rig.tgt.lerpVectors(anim.from.tgt, anim.to.tgt, w);
      rig.dir.lerpVectors(anim.from.dir, anim.to.dir, e).normalize();
      rig.dist = anim.from.dist + (anim.to.dist - anim.from.dist) * e;
      rig.fov = anim.from.fov + (anim.to.fov - anim.from.fov) * e;
      rig.up.lerpVectors(anim.from.up, anim.to.up, e).normalize();
      if (anim.t >= anim.dur) { const d = anim.done; anim = null; d?.(); }
    }
    const sway = 0.015;
    camera.position.copy(rig.dir).multiplyScalar(rig.dist).add(new T.Vector3(W.pointer.x * sway * rig.dist, -W.pointer.y * sway * rig.dist, 0));
    camera.fov = rig.fov; camera.updateProjectionMatrix(); camera.up.copy(rig.up); camera.lookAt(0, 0, 0);
    sky.position.copy(camera.position); stars.position.copy(camera.position);
    // 太阳光：从地球那一带指向太阳（行星、月亮共用）
    place(POS.sun, q); sunLight.position.copy(q); sunLight.target.position.set(0, 0, 0);
    const putBody = (b, km, r, px, label) => {
      place(km, tmp); const L0 = tmp.distanceTo(camera.position), far = L0 > FAR; if (far) clampFar(tmp);
      const D = tmp.distanceTo(camera.position), pw = pxWorld(D), realR = (r / rig.S / L0) * D;
      if (b.mesh) { b.mesh.visible = !far && realR > pw * 0.6; b.mesh.position.copy(tmp); b.mesh.scale.setScalar(Math.max(realR, 1e-6)); }
      b.marker.visible = realR < pw * 3; b.marker.position.copy(tmp); b.marker.scale.setScalar(pw * px * 2.4);
      if (label && tags[label]) { const tg = tags[label]; tg._p.copy(tmp); tg.hidden = !vis.labels.has(label); const rpx = b.mesh?.visible ? realR / pw : 0; tg.dx = tg.side === 'l' ? -rpx : tg.side === 'c' || tg.side === 'u' ? 0 : rpx; tg.dy = tg.side === 'c' ? rpx : tg.side === 'u' ? -rpx : 0; }          // 大的天体：名字放在球外面
      return tmp;
    };
    for (const [k, b] of Object.entries(bodies)) {
      const p = putBody(b, b.pos, b.r, b.px, k);
      if (k === 'earth') { const e = p.clone(); place(POS.sun, q); sunDir.value.copy(q.sub(e)).normalize(); }
      if (b.mesh.material.uniforms?.uTime) b.mesh.material.uniforms.uTime.value = t;
    }
    { place(POS.sun, tmp); const L0 = tmp.distanceTo(camera.position), far = L0 > FAR; if (far) clampFar(tmp);
      const D = tmp.distanceTo(camera.position), pw = pxWorld(D), rr = (RAD.sun / rig.S / L0) * D;
      sun.mesh.visible = !far && rr > pw; sun.mesh.position.copy(tmp); sun.mesh.scale.setScalar(Math.max(rr, 1e-6)); sun.mesh.material.uniforms.uTime.value = t;
      sun.glow.position.copy(tmp); sun.glow.scale.setScalar(Math.max(rr * 2.6, pw * 46)); tags.sun._p.copy(tmp); tags.sun.hidden = !vis.labels.has('sun');
      // 光晕：太阳在画面里、离得不算太远时才有
      const sp = tmp.clone().project(camera), on = sp.z < 1 && Math.abs(sp.x) < 1.1 && Math.abs(sp.y) < 1.1 && rig.S < 2e9;
      const sx = (sp.x * 0.5 + 0.5) * innerWidth, sy = (-sp.y * 0.5 + 0.5) * innerHeight, cx = innerWidth / 2, cy = innerHeight / 2;
      // 太阳被地球挡住时没有光晕（从地球夜面看过去）
      place(POS.earth, q); const toS = tmp.clone().sub(camera.position), toE = q.clone().sub(camera.position), rE = RAD.earth / rig.S;
      const along = toE.dot(toS.clone().normalize()), hidden = along > 0 && along < toS.length() && toE.lengthSq() - along * along < rE * rE;
      const a = on && !hidden ? Math.min(1, 1.2 - Math.hypot(sp.x, sp.y) * 0.5) : 0;
      for (const g of ghosts) { g.e.style.opacity = a.toFixed(2); g.e.style.transform = `translate(${sx + (cx - sx) * g.k * 2}px,${sy + (cy - sy) * g.k * 2}px)`; }
    }
    for (const o of orbits) {
      place(POS.sun, tmp); o.line.position.copy(tmp); o.line.scale.setScalar(o.a / rig.S);
      const on = vis.orbits && o.a / rig.S > pxWorld(camera.position.length()) * 4 && o.a / rig.S < FAR * 0.7;
      o.line.material.opacity += ((on ? o.opacity : 0) - o.line.material.opacity) * Math.min(1, dt * 3); o.line.visible = o.line.material.opacity > 0.005;
    }
    for (const o of lines) if (!o.orbit) {
      place(o.origin, tmp); o.line.position.copy(tmp); o.line.scale.setScalar(1 / rig.S);
      o.line.material.opacity += ((o.on ? o.opacity : 0) - o.line.material.opacity) * Math.min(1, dt * 3); o.line.visible = o.line.material.opacity > 0.01;
      if (o.line.material.dashed) { o.line.material.dashSize = o.dash * 1; o.line.material.gapSize = o.dash * 0.7; }
    }
    { place(POS.voyager, tmp); const L0 = tmp.distanceTo(camera.position), far = L0 > FAR; if (far) clampFar(tmp);
      const pw = pxWorld(tmp.distanceTo(camera.position)), m = 0.001 / rig.S;
      vg.group.position.copy(tmp); vg.group.scale.setScalar(m); vg.group.visible = !far && m * 6 > pw * 2;
      vgMarker.position.copy(tmp); vgMarker.scale.setScalar(pw * 18); vgMarker.visible = vis.voyager && m * 6 < pw * 8;
      tags.voyager._p.copy(tmp); tags.voyager.hidden = !vis.labels.has('voyager'); }
    for (const [k, d] of Object.entries(dots)) {
      place(d.km, tmp); if (tmp.distanceTo(camera.position) > FAR) clampFar(tmp);
      d.s.position.copy(tmp); d.s.scale.setScalar(pxWorld(tmp.distanceTo(camera.position)) * d.px);
      d.s.material.opacity += ((vis.dots.has(k) ? 1 : 0) - d.s.material.opacity) * Math.min(1, dt * 4); d.s.visible = d.s.material.opacity > 0.01;
      if (tags[k]) { tags[k]._p.copy(tmp); tags[k].hidden = !vis.labels.has(k); }
    }
    // 名字挤在一起时只留一个：vis.labels 里先加的优先（框的大小用上一帧量到的）
    const boxes = [];
    for (const k of vis.labels) {
      const tg = tags[k]; if (!tg || tg.hidden) continue;
      q.copy(tg._p).project(camera); if (q.z > 1) continue;
      if (tg.el.style.display !== 'none') { const r = tg.el.firstChild.getBoundingClientRect(); if (r.width) { tg.bw = r.width; tg.bh = r.height; } }
      const w = tg.bw || 120, hh = tg.bh || 32, ax = (q.x * 0.5 + 0.5) * innerWidth + (tg.dx || 0), ay = (-q.y * 0.5 + 0.5) * innerHeight + (tg.dy || 0);
      const x0 = tg.side === 'l' ? ax - 14 - w : tg.side === 'c' || tg.side === 'u' ? ax - w / 2 : ax + 14;
      const y0 = tg.side === 'c' ? ay + 14 : tg.side === 'u' ? ay - 14 - hh : ay - hh / 2;
      if (boxes.some((b) => x0 < b[2] && x0 + w > b[0] && y0 < b[3] && y0 + hh > b[1])) { tg.hidden = true; continue; }
      boxes.push([x0 - 6, y0 - 4, x0 + w + 6, y0 + hh + 4]);
    }
  });
  return S;
}

export const SPACE_CSS = `
.sp-tag{transform:translate(14px,-50%);font:600 clamp(13px,1.05vw,17px)/1.25 Georgia,serif;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.sp-tag small{display:block;font:500 11px/1.4 "PingFang SC",sans-serif;color:rgba(255,224,180,.85)}
.sp-tag.c{transform:translate(-50%,14px);text-align:center}
.sp-tag.l{transform:translate(calc(-100% - 14px),-50%);text-align:right}
.sp-tag.u{transform:translate(-50%,calc(-100% - 14px));text-align:center}
.sp-flare{position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden}
`;
