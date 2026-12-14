// 英语 Unit 7 Section B：肖邦的一卷乐谱（只给英语用）。
// 一条手稿长卷浮在黑暗里。纸是肖邦《英雄》波兰舞曲 Op. 53 的亲笔手稿（公有领域），按五行谱系统裁成五条，首尾接起来。
// 卷轴的长度就是他的一生：1810 年在开头，1849 年在第五条快结束的地方；再往后是“今天”（第七段读到 Today 时卷轴接着展开）。
// 纸面坐标：s 沿卷轴（单位 = 场景单位），v 横跨纸面（+ 是谱的上方，离镜头远的那一边），h 离纸面的高度。
// 提供：卷起 / 展开（开场从一卷纸里放出来），沿谱线走的金光（读到哪一年，光就在哪），一段谱线整段亮起来，纸上立起来的东西跟着纸走。
import * as THREE from 'three';
import { assetUrl } from './assetUrl.js';

const ART = '/english/chopin/ms/';
export const SEG = 10;                                  // 每一条手稿在卷轴上的长度
export const PW = (SEG * 640) / 3320;                   // 纸面宽度（跟扫描的比例一样，约 1.93）
export const Y0 = 1810;
export const S0 = 3.2;                                  // 1810 年在卷轴上的位置（前面留一段，肖邦自己写的标题在那里）
export const K = 1.12;                                  // 每一年的长度
export const sOfYear = (y) => S0 + (y - Y0) * K;
export const LIFE_END = sOfYear(1849);
const STRIPS = [1, 2, 3, 4, 5, 1, 2];
const BLANK = (() => { const t = new THREE.DataTexture(new Uint8Array([219, 202, 163, 255]), 1, 1); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; })();                   // 第 6、7 条是“今天”的那一段（同样的手稿再接上）
export const TOTAL = STRIPS.length * SEG;

// 卷轴的中心线：沿 x 往右，高低、前后都有一点起伏；按弧长重新取样，s 就是真实的长度
function makeCurve() {
  const N = 4000, X0 = -6, X1 = TOTAL + 2;
  const raw = [];
  for (let i = 0; i <= N; i++) {
    const x = X0 + ((X1 - X0) * i) / N;
    raw.push(new THREE.Vector3(x, 0.85 * Math.sin(0.11 * x + 0.3) + 0.3 * Math.sin(0.29 * x + 1.2) + 0.08 * Math.sin(0.83 * x), -3.0 * Math.sin(0.15 * x + 0.6) - 0.9 * Math.sin(0.41 * x + 0.2)));
  }
  const acc = [0];
  for (let i = 1; i < raw.length; i++) acc.push(acc[i - 1] + raw[i].distanceTo(raw[i - 1]));
  const off = acc[raw.findIndex((p) => p.x >= 0)];            // s = 0 在 x = 0 附近
  const at = (s) => {
    const want = s + off; let lo = 0, hi = acc.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (acc[m] < want) lo = m; else hi = m; }
    const f = (want - acc[lo]) / Math.max(1e-9, acc[hi] - acc[lo]);
    return raw[lo].clone().lerp(raw[hi], THREE.MathUtils.clamp(f, 0, 1));
  };
  const roll = (s) => (0.22 * Math.sin(0.15 * s + 0.6) + 0.1 * Math.sin(0.41 * s + 0.2) + 0.05 * Math.sin(0.9 * s)) * THREE.MathUtils.smoothstep(s, 0.5, 5);          // 开头那一段不歪：卷着的时候平躺在书桌上
  const frame = (s) => {
    const p = at(s), t = at(s + 0.02).sub(at(s - 0.02)).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    let n = up.clone().sub(t.clone().multiplyScalar(up.dot(t))).normalize();
    let a = new THREE.Vector3().crossVectors(t, n).negate();        // 横跨纸面、指向谱的上方（离镜头远）
    const r = roll(s); n = n.applyAxisAngle(t, r); a = a.applyAxisAngle(t, r);
    return { p, t, n, a };
  };
  return { at, frame };
}

export function buildScoreScroll(W, { onReady } = {}) {
  const { scene, renderer } = W;
  const group = new THREE.Group(); scene.add(group);
  const curve = makeCurve();
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const tex = {};
  const load = (url, srgb) => new Promise((ok) => loader.load(assetUrl(url), (t) => { t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = Math.min(8, maxAniso); ok(t); }, undefined, () => ok(null)));

  // 共用的 uniform：卷起的位置和那里的坐标轴、金光的位置、整段亮起来的范围
  const U = {
    uRoll: { value: TOTAL }, uRP: { value: new THREE.Vector3() }, uRT: { value: new THREE.Vector3(1, 0, 0) }, uRN: { value: new THREE.Vector3(0, 1, 0) }, uRA: { value: new THREE.Vector3(0, 0, -1) },
    uR: { value: 0.11 }, uThick: { value: 0.0014 },          // 卷起来的那一卷：细一点，像真的手稿卷
    uPlay: { value: S0 }, uPlayA: { value: 0 }, uPlayW: { value: 1.6 },
    uLitA: { value: 0 }, uLit0: { value: 0 }, uLit1: { value: 0 },
    uInkEnd: { value: 1e9 },          // 这一点以后谱上的墨迹淡下去（他去世以后，手停了）
    uTime: { value: 0 },
  };
  const setRoll = (s) => {
    U.uRoll.value = s;
    const f = curve.frame(Math.min(s, TOTAL));
    U.uRP.value.copy(f.p); U.uRT.value.copy(f.t); U.uRN.value.copy(f.n); U.uRA.value.copy(f.a);
  };
  setRoll(TOTAL);

  const strips = [];
  const SEGS_PER = 220, ACROSS = 10;
  STRIPS.forEach((k, i) => {
    const s0 = i * SEG, n = SEGS_PER, m = ACROSS;
    const pos = new Float32Array((n + 1) * (m + 1) * 3), nor = new Float32Array(pos.length), uv = new Float32Array((n + 1) * (m + 1) * 2), aS = new Float32Array((n + 1) * (m + 1)), aV = new Float32Array((n + 1) * (m + 1));
    for (let a = 0; a <= n; a++) {
      const s = s0 + (SEG * a) / n, f = curve.frame(s);
      for (let b = 0; b <= m; b++) {
        const v = (b / m - 0.5) * PW, j = a * (m + 1) + b;
        const q = (2 * v) / PW, lift = 0.075 * q * q + 0.012 * Math.sin(3.3 * s + 2.1 * v) * (0.6 + 0.4 * q * q);          // 纸横着微微卷起来，纸面有一点起伏（真纸的样子）
        const p = f.p.clone().addScaledVector(f.a, v).addScaledVector(f.n, lift);
        pos.set([p.x, p.y, p.z], j * 3); nor.set([f.n.x, f.n.y, f.n.z], j * 3);
        uv.set([a / n, b / m], j * 2); aS[j] = s; aV[j] = v;
      }
    }
    const idx = [];
    for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) { const p = a * (m + 1) + b, q = p + m + 1; idx.push(p, q, p + 1, q, q + 1, p + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('aS', new THREE.BufferAttribute(aS, 1)); g.setAttribute('aV', new THREE.BufferAttribute(aV, 1)); g.setIndex(idx);
    g.computeVertexNormals();
    g.boundingSphere = new THREE.Sphere(curve.at(s0 + SEG / 2), SEG);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.93, metalness: 0, side: THREE.DoubleSide, alphaTest: 0.5 });
    mat.userData.lines = { value: BLANK };
    mat.userData.map = { value: BLANK };
    mat.userData.today = { value: i >= 5 ? 1 : 0 };
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U, { uMap: mat.userData.map, uLines: mat.userData.lines, uToday: mat.userData.today, uPW: { value: PW } });
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
          attribute float aS; attribute float aV; varying float vS; varying float vV; varying float vRolled; varying vec2 vUvP;
          uniform float uRoll; uniform vec3 uRP; uniform vec3 uRT; uniform vec3 uRN; uniform vec3 uRA; uniform float uR; uniform float uThick;`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
          float rd = aS - uRoll; float th = max(rd, 0.0) / uR;
          if (rd > 0.0) objectNormal = uRN * cos(th) - uRT * sin(th);`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vS = aS; vV = aV; vRolled = step(0.0, rd); vUvP = uv;
          if (rd > 0.0) { float r = max(uR - uThick * th / 6.2832, 0.02); transformed = uRP + uRN * uR + (-uRN * cos(th) + uRT * sin(th)) * r + uRA * aV; }`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
          varying float vS; varying float vV; varying float vRolled; varying vec2 vUvP;
          uniform sampler2D uMap; uniform sampler2D uLines; uniform float uPlay; uniform float uPlayA; uniform float uPlayW; uniform float uLitA; uniform float uLit0; uniform float uLit1; uniform float uInkEnd; uniform float uTime; uniform float uToday; uniform float uPW;
          float hsh(float x){ return fract(sin(x * 127.1) * 43758.5453); }
          float vn(float x){ float i = floor(x), f = fract(x); return mix(hsh(i), hsh(i + 1.0), f * f * (3.0 - 2.0 * f)); }`)
        .replace('#include <map_fragment>', `
          vec4 tx = texture2D(uMap, vUvP);
          // 撕开的毛边：纸的两边用噪声咬出不齐的边，边上的纸旧一点、暗一点
          float e = abs(vV) / (uPW * 0.5);
          float bite = 0.955 - 0.035 * vn(vS * 9.0 + sign(vV) * 31.0) - 0.02 * vn(vS * 41.0 + sign(vV) * 7.0);
          if (e > bite) discard;
          float edge = smoothstep(bite - 0.12, bite, e);
          vec3 paper = vec3(0.86, 0.79, 0.64);
          // 他去世以后的那一段：墨迹淡下去（只剩纸）
          float lum = dot(tx.rgb, vec3(0.299, 0.587, 0.114));
          float inkAmt = clamp((0.78 - lum) * 2.4, 0.0, 1.0);
          float gone = smoothstep(uInkEnd, uInkEnd + 0.6, vS) * (1.0 - uToday);
          vec3 col = mix(tx.rgb, paper * (0.92 + 0.08 * vn(vS * 3.0 + vV * 5.0)), inkAmt * gone * 0.92);
          col *= mix(1.0, 0.72, edge);
          if (!gl_FrontFacing) col = mix(paper * 0.8, col, 0.12);          // 纸背：透过来一点点墨
          diffuseColor.rgb *= col;`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          float ln = texture2D(uLines, vUvP).r * (1.0 - vRolled);
          float d = (vS - uPlay) / uPlayW;
          float play = uPlayA * exp(-d * d);
          float lit = uLitA * smoothstep(uLit0 - 0.4, uLit0 + 0.4, vS) * (1.0 - smoothstep(uLit1 - 0.4, uLit1 + 0.4, vS));
          float glow = max(play, lit) + uToday * 0.35;
          totalEmissiveRadiance += vec3(1.0, 0.66, 0.26) * ln * glow * 1.15 * (gl_FrontFacing ? 1.0 : 0.0);
          totalEmissiveRadiance += vec3(1.0, 0.72, 0.4) * play * 0.018 * (1.0 - vRolled);`);
    };
    mat.customProgramCacheKey = () => 'scoreScroll1';
    const mesh = new THREE.Mesh(g, mat); mesh.receiveShadow = true; mesh.frustumCulled = false;
    group.add(mesh);
    strips.push({ k, mesh, mat, s0 });
  });
  Promise.all(STRIPS.map((k) => Promise.all([load(`${ART}s${k}.jpg`, true), load(`${ART}s${k}-lines.png`, false)]))).then((ts) => {
    ts.forEach(([map, lines], i) => { const m = strips[i].mat; if (map) m.userData.map.value = map; if (lines) m.userData.lines.value = lines; });
    onReady?.();
  });

  // 灯：一盏暖色的主光（投影），一点点环境光；金光走到哪，就有一小团暖光跟着
  const key = new THREE.DirectionalLight(0xffdcae, 0.5);
  key.castShadow = false; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 40 });
  scene.add(key, key.target);
  const hemi = new THREE.HemisphereLight(0xffe7c4, 0x120c08, 0.3); scene.add(hemi);
  // 舞台上的追光：镜头看哪里，哪里有一团暖光，远处的卷轴慢慢暗进黑暗里
  const spot = new THREE.SpotLight(0xffd7a0, 2.6, 0, 0.42, 0.85, 0);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0003; spot.shadow.normalBias = 0.015; spot.shadow.camera.near = 1; spot.shadow.camera.far = 40;
  scene.add(spot, spot.target);
  const lamp = new THREE.PointLight(0xffc070, 0, 4.5, 1.6); scene.add(lamp);
  const aimKey = (tgt, r = 3.2) => { key.target.position.copy(tgt); key.position.copy(tgt).add(new THREE.Vector3(-5.5, 9, 6.5)); spot.target.position.copy(tgt); spot.position.copy(tgt).add(new THREE.Vector3(-3.2, 8.5, 4.2)); spot.angle = Math.atan(r / 10); };
  aimKey(curve.at(S0));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  W.onQuality?.add((lv) => { if (lv >= 1 && spot.shadow.mapSize.x > 1024) { spot.shadow.mapSize.set(1024, 1024); spot.shadow.map?.dispose(); spot.shadow.map = null; } });          // 轻量档：阴影贴图减半

  // 金光的那一点（加一点辉光，像一支蜡烛沿着谱线走）
  const sparkTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,250,235,1)'); r.addColorStop(0.15, 'rgba(255,214,150,.8)'); r.addColorStop(0.45, 'rgba(255,170,80,.18)'); r.addColorStop(1, 'rgba(255,170,80,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const spark = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  spark.scale.setScalar(0.2); scene.add(spark);

  // 空气里的微尘：暖光里慢慢飘
  const dust = (() => {
    const n = 420, p = new Float32Array(n * 3), ph = new Float32Array(n);
    for (let i = 0; i < n; i++) { p.set([(Math.random() - 0.5) * 16, (Math.random() - 0.2) * 7, (Math.random() - 0.5) * 10], i * 3); ph[i] = Math.random() * 6.28; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.PointsMaterial({ map: sparkTex, color: 0xffd9a8, size: 0.045, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts); return { pts, ph, base: p.slice() };
  })();

  const S = {
    group, curve, U, strips, key, spot, lamp, spark, sparkTex,
    play: { s: S0, to: S0, a: 0, aTo: 0, speed: 0 },
    frame: (s) => curve.frame(s),
    /** 纸面上的一点（跟着卷轴的起伏、倾斜和纸横着的微卷） */
    at(s, v = 0, h = 0) { const f = curve.frame(s), q = (2 * v) / PW, lift = 0.075 * q * q + 0.012 * Math.sin(3.3 * s + 2.1 * v) * (0.6 + 0.4 * q * q); return f.p.clone().addScaledVector(f.a, v).addScaledVector(f.n, h + lift); },
    /** 把一个东西摆到纸面上：x 沿卷轴，y 朝上，z 朝镜头那边 */
    put(obj, s, v = 0, h = 0, yaw = 0) { const f = curve.frame(s); const m = new THREE.Matrix4().makeBasis(f.t, f.n, f.a.clone().negate()); obj.quaternion.setFromRotationMatrix(m); if (yaw) obj.rotateY(yaw); obj.position.copy(S.at(s, v, h)); return obj; },
    setRoll,
    /** 金光：走到 s（秒数 dur 内滑过去；dur = 0 直接到） */
    playTo(s, dur = 1.6) { S.play.to = s; S.play.speed = dur > 0 ? Math.abs(s - S.play.s) / dur : 1e9; S.play.aTo = 1; },
    playOff() { S.play.aTo = 0; },
    lit(a, b, on = 1) { U.uLit0.value = a; U.uLit1.value = b; S._litTo = on; },
    aimKey,
  };
  S._litTo = 0;
  W.tick((dt, t) => {
    U.uTime.value = t;
    const P = S.play;
    if (P.s !== P.to) { const step = P.speed * dt; P.s = Math.abs(P.to - P.s) <= step ? P.to : P.s + Math.sign(P.to - P.s) * step; }
    P.a += (P.aTo - P.a) * Math.min(1, dt * 3);
    U.uPlay.value = P.s; U.uPlayA.value = P.a;
    U.uLitA.value += (S._litTo - U.uLitA.value) * Math.min(1, dt * 2.5);
    const on = P.s < U.uRoll.value;
    spark.position.copy(S.at(P.s, 0.08, 0.05)); spark.material.opacity = P.a * (on ? 0.7 : 0) * (0.85 + 0.15 * Math.sin(t * 7.3));
    lamp.position.copy(S.at(P.s, 0, 0.55)); lamp.intensity = P.a * (on ? 0.7 : 0);
    const a = dust.pts.geometry.attributes.position;
    for (let i = 0; i < a.count; i++) { const b = i * 3; a.array[b] = dust.base[b] + Math.sin(t * 0.13 + dust.ph[i]) * 0.5; a.array[b + 1] = dust.base[b + 1] + Math.sin(t * 0.09 + dust.ph[i] * 1.7) * 0.35 + ((t * 0.05 + dust.ph[i]) % 1) * 0.3; a.array[b + 2] = dust.base[b + 2] + Math.cos(t * 0.11 + dust.ph[i]) * 0.4; }
    a.needsUpdate = true;
  });
  /** 微尘跟着镜头看的地方走 */
  S.dustAt = (p) => dust.pts.position.copy(p);
  return S;
}
