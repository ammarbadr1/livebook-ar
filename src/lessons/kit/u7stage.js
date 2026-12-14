// Unit 7 Section A 听说的舞台（只给 u7talk 用）：没有围墙的书页舞台。
// 老师的课本第 62–63 页摊在暗暖色的书桌上（kit/openBook.js），四周慢慢融进暖暗里（指数雾）；书上只立起有意思的东西：
// 四个手绘的同学站在第 62 页的上沿（不带白边，受真实的光：一盏半球光 + 一盏聚光，影子 1024），1a 三张图上的纸翻盖和翻开后站起来的艺人，
// 一两道斜着照进来的暖光和空气里的浮尘；背后是虚掉的、看不清的暖光（不画透视走廊）。
// 子弹时间：物理时间停（浮尘、人的动作都停）、桌面和环境光压暗约 75%、聚光收窄锁在说话的人身上；揭晓时光放开、变暖。
// 渲染很轻：不用后期合成（不开多重采样的浮点渲染目标、不开辉光），直接画到屏幕上；暗角用 CSS 盖一层。
import * as THREE from 'three';
import { openBook } from './openBook.js';
import { assetUrl } from './assetUrl.js';

const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const rnd = (() => { let s = 17; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
const ctex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };

export const PAGE_H = 2.6;

/** W：englishWorld；pages：{ left, right } 课本页图 */
export function buildStage(W, { left, right }) {
  const { scene, renderer, camera } = W;
  const disposables = [];
  const keep = (x) => { disposables.push(x); return x; };

  // ── 渲染：不走后期合成，直接画；阴影一张 1024
  W.composer.render = () => renderer.render(scene, camera);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.25));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  dispatchEvent(new Event('resize'));
  scene.background = new THREE.Color(0x0d0805);
  scene.fog = new THREE.FogExp2(0x0d0805, 0.16);

  // ── 书
  const B = openBook(W, { left, right, pageH: PAGE_H });
  scene.add(B.group);
  const PW = B.pageW;
  const page = (px, py, up = 0) => B.at('left', px, py, up);          // 第 62 页上的一点（页图像素）

  // ── 背后虚掉的暖光（像远处教室的窗和灯，失焦）：一张画好的大板，不受雾
  const bokeh = keep(ctex(cv(1024, 512, (x, w, h) => {
    x.fillStyle = '#0d0805'; x.fillRect(0, 0, w, h);
    const blob = (cx, cy, r, c, a) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); };
    for (let i = 0; i < 5; i++) { const cx = 120 + i * 190, cy = 190; x.filter = 'blur(26px)'; x.fillStyle = 'rgba(255,196,120,.16)'; x.fillRect(cx - 60, cy - 110, 120, 200); }
    x.filter = 'none';
    for (let i = 0; i < 26; i++) blob(rnd() * w, 120 + rnd() * 260, 14 + rnd() * 30, rnd() > 0.3 ? '255,190,110' : '255,230,190', 0.08 + rnd() * 0.12);
    blob(w * 0.25, h * 0.35, 260, '255,170,90', 0.12);
    const v = x.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(13,8,5,.9)'); v.addColorStop(0.35, 'rgba(13,8,5,0)'); v.addColorStop(0.8, 'rgba(13,8,5,0)'); v.addColorStop(1, 'rgba(13,8,5,1)'); x.fillStyle = v; x.fillRect(0, 0, w, h);
  })));
  const backMat = keep(new THREE.MeshBasicMaterial({ map: bokeh, fog: false, depthWrite: false, color: 0xffffff }));
  const back = new THREE.Mesh(keep(new THREE.PlaneGeometry(12, 6.75)), backMat); back.position.set(-0.6, 1.25, -5.2); back.renderOrder = -2; scene.add(back);
  // 背景板：书桌后面远处、完全虚掉的音乐厅（画好的一张图，加载到了就换上）
  new THREE.TextureLoader().load(assetUrl('/english/u7a/pop/bg.webp'), (t) => { t.colorSpace = THREE.SRGBColorSpace; keep(t); backMat.map = t; backMat.needsUpdate = true; });
  // 中景的几颗大光斑（离镜头近一些，镜头动时和背景板错开，看得出前后）
  const discT = keep(ctex(cv(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,214,150,.9)'); g.addColorStop(0.72, 'rgba(255,196,120,.55)'); g.addColorStop(0.86, 'rgba(255,190,110,.75)'); g.addColorStop(1, 'rgba(255,180,100,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); })));
  const discs = [];
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: discT, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, opacity: 0.06 + rnd() * 0.08, color: rnd() > 0.75 ? 0xff9a7a : 0xffd8a0 })));
    const sz = 0.25 + rnd() * 0.45; m.scale.set(sz, sz, 1); m.position.set(-2.6 + rnd() * 3.6, 0.45 + rnd() * 1.4, -2.6 - rnd() * 1.6); m.renderOrder = -1; m.userData.a = m.material.opacity; scene.add(m); discs.push(m);
  }

  // ── 每种音乐一种光：揭晓时背景换成那种音乐的色温和光斑的动法
  //   folk 暖金、慢慢飘；rock 琥珀红的逆光、跟着拍子一闪一闪；rap 冷青色、光斑横着扫；pop 暖粉、往上浮；dark 一下子黑掉（说唱戛然而止）
  const MOODS = {
    '': { plate: [0.31, 0.29, 0.28], wash: [0, 0, 0], disc: [1.0, 0.85, 0.62], a: 1 },
    folk: { plate: [0.42, 0.33, 0.18], wash: [0.16, 0.11, 0.03], disc: [1.0, 0.82, 0.45], a: 1.2 },
    rock: { plate: [0.5, 0.2, 0.1], wash: [0.2, 0.05, 0.0], disc: [1.0, 0.45, 0.22], a: 1.7 },
    rap: { plate: [0.1, 0.24, 0.32], wash: [0.0, 0.13, 0.2], disc: [0.45, 0.9, 1.0], a: 1.6 },
    pop: { plate: [0.42, 0.22, 0.32], wash: [0.2, 0.06, 0.13], disc: [1.0, 0.55, 0.8], a: 1.5 },
    dark: { plate: [0.02, 0.02, 0.02], wash: [0, 0, 0], disc: [0.3, 0.3, 0.3], a: 0.05 },
  };
  const washMat = keep(new THREE.MeshBasicMaterial({ color: 0x000000, fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending }));
  const wash = new THREE.Mesh(keep(new THREE.PlaneGeometry(12, 6.75)), washMat); wash.position.set(-0.6, 1.25, -5.1); wash.renderOrder = -2; scene.add(wash);
  const M = { name: '', plate: new THREE.Color(0.31, 0.29, 0.28), wash: new THREE.Color(0, 0, 0), disc: new THREE.Color(1, 0.85, 0.62), a: 1, k: 2, timer: 0 };
  const mood = (name = '', k = 2) => { clearTimeout(M.timer); M.name = MOODS[name] ? name : ''; M.k = k; };
  const blackout = (sec = 0.55) => { mood('dark', 14); M.timer = setTimeout(() => mood('', 2.5), sec * 1000); };
  discs.forEach((d) => { d.userData.p0 = d.position.clone(); d.userData.ph = rnd() * 6.28; });
  const _c = new THREE.Color();
  W.tick((dt, t) => {
    const m = MOODS[M.name], a = Math.min(1, dt * M.k);
    M.plate.lerp(_c.setRGB(...m.plate), a); M.wash.lerp(_c.setRGB(...m.wash), a); M.disc.lerp(_c.setRGB(...m.disc), a); M.a += (m.a - M.a) * a;
    const lit = 0.35 + 0.65 * Math.min(1, L.hemi), tk = T.k;
    backMat.color.copy(M.plate).multiplyScalar(lit); washMat.color.copy(M.wash).multiplyScalar(lit);
    for (const d of discs) {
      const u = d.userData, p0 = u.p0; let x = p0.x, y = p0.y, op = u.a * M.a * lit;
      if (M.name === 'rap') x = p0.x + Math.sin(t * 1.6 + u.ph) * 0.9;          // 冷光横着扫
      else if (M.name === 'pop') y = 0.3 + ((p0.y - 0.3 + t * 0.12 * tk + u.ph * 0.2) % 1.6);          // 往上浮
      else if (M.name === 'rock') op *= 0.6 + 0.6 * Math.max(0, Math.sin(t * 13.5 + u.ph));          // 跟着拍子闪（约 129 拍/分）
      else if (M.name === 'folk') { x = p0.x + Math.sin(t * 0.25 + u.ph) * 0.15; y = p0.y + Math.cos(t * 0.2 + u.ph) * 0.08; }
      d.position.x += (x - d.position.x) * Math.min(1, dt * 3 * Math.max(0.05, tk)); d.position.y += (y - d.position.y) * Math.min(1, dt * 3 * Math.max(0.05, tk));
      d.material.color.copy(M.disc); d.material.opacity = Math.min(1, op);
    }
  });

  // ── 光：一盏半球光（环境）+ 一盏聚光（主光 / 追光），影子 1024
  const hemi = new THREE.HemisphereLight(0xffe2c2, 0x3a2414, 1.0); scene.add(hemi);
  const spot = new THREE.SpotLight(0xffd6a8, 3.0, 0, 0.6, 0.55, 0);
  spot.position.set(-2.4, 3.6, 2.2); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0008; spot.shadow.normalBias = 0.02; spot.shadow.camera.near = 1; spot.shadow.camera.far = 12;
  scene.add(spot, spot.target);
  // 光的状态：normal（整片暖光）/ focus（只剩说话的人，其余暗下去）/ slot（1a 一张图上的单束光）
  const L = { hemi: 1.0, hemiTo: 1.0, sp: 3.0, spTo: 3.0, ang: 0.6, angTo: 0.6, pen: 0.55, penTo: 0.55, tgt: new THREE.Vector3(-0.9, 0.3, -0.9), tgtTo: new THREE.Vector3(-0.9, 0.3, -0.9), pos: new THREE.Vector3(-2.4, 3.6, 2.2), posTo: new THREE.Vector3(-2.4, 3.6, 2.2), warm: 1, warmTo: 1, k: 3 };
  const cWarm = new THREE.Color(0xffd6a8), cCold = new THREE.Color(0xf4f2ff);
  const light = {
    normal(fast = false) { Object.assign(L, { hemiTo: 1.0, spTo: 3.0, angTo: 0.62, penTo: 0.6, warmTo: 1, k: fast ? 8 : 2.2 }); L.tgtTo.set(-0.92, 0.3, -0.85); L.posTo.set(-2.4, 3.6, 2.2); },
    focus(at, fast = true) { Object.assign(L, { hemiTo: 0.24, spTo: 9.5, angTo: 0.13, penTo: 0.35, warmTo: 0.15, k: fast ? 9 : 2.2 }); L.tgtTo.copy(at); L.posTo.set(at.x - 0.9, 3.4, at.z + 2.4); },
    reveal(at) { Object.assign(L, { hemiTo: 1.0, spTo: 4.2, angTo: 0.42, penTo: 0.7, warmTo: 1.2, k: 1.6 }); L.tgtTo.copy(at); L.posTo.set(at.x - 1.4, 3.6, at.z + 2.4); },
    slot(at) { Object.assign(L, { hemiTo: 0.38, spTo: 7.0, angTo: 0.16, penTo: 0.45, warmTo: 1, k: 2.6 }); L.tgtTo.copy(at); L.posTo.set(at.x - 0.6, 3.2, at.z + 2.0); },
    dim() { Object.assign(L, { hemiTo: 0.55, spTo: 2.0, angTo: 0.7, penTo: 0.7, warmTo: 1, k: 2 }); },
  };
  W.tick((dt) => {
    const a = Math.min(1, dt * L.k);
    L.hemi += (L.hemiTo - L.hemi) * a; L.sp += (L.spTo - L.sp) * a; L.ang += (L.angTo - L.ang) * a; L.pen += (L.penTo - L.pen) * a; L.warm += (L.warmTo - L.warm) * a;
    L.tgt.lerp(L.tgtTo, a); L.pos.lerp(L.posTo, a);
    hemi.intensity = L.hemi; spot.intensity = L.sp; spot.angle = L.ang; spot.penumbra = L.pen;
    spot.color.copy(cCold).lerp(cWarm, Math.min(1, L.warm)); if (L.warm > 1) spot.color.offsetHSL(-0.01 * (L.warm - 1), 0.1 * (L.warm - 1), 0);
    spot.position.copy(L.pos); spot.target.position.copy(L.tgt);
    // 背景板和光斑的颜色、亮度交给下面的“每种音乐一种光”
  });

  // ── 斜着照进来的两道暖光、空气里的浮尘（时间停时浮尘也停）
  const shaftT = keep(ctex(cv(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,214,160,0)'); g.addColorStop(0.15, 'rgba(255,214,160,1)'); g.addColorStop(1, 'rgba(255,214,160,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-in'; const s = x.createLinearGradient(0, 0, w, 0); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(0.5, 'rgba(0,0,0,1)'); s.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = s; x.fillRect(0, 0, w, h); })));
  const shafts = [];
  for (const [x, z, w, a] of [[-1.55, -1.5, 0.5, 0.1], [-0.55, -1.7, 0.36, 0.075]]) {
    const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, 4.2)), keep(new THREE.MeshBasicMaterial({ map: shaftT, transparent: true, opacity: a, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })));
    m.position.set(x, 1.6, z); m.rotation.set(0, 0.35, -0.5); m.userData.a = a; scene.add(m); shafts.push(m);
  }
  const ND = 420, dp = new Float32Array(ND * 3), ds = new Float32Array(ND);
  for (let i = 0; i < ND; i++) { dp[i * 3] = -2.4 + rnd() * 3.6; dp[i * 3 + 1] = rnd() * 1.6; dp[i * 3 + 2] = -2.2 + rnd() * 2.8; ds[i] = rnd(); }
  const dg = keep(new THREE.BufferGeometry()); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dotT = keep(ctex(cv(32, 32, (x) => { const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,236,200,1)'); g.addColorStop(1, 'rgba(255,236,200,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); })));
  const dustMat = keep(new THREE.PointsMaterial({ size: 0.014, map: dotT, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xffe2b8 }));
  const dust = new THREE.Points(dg, dustMat); scene.add(dust);
  const T = { k: 1, to: 1 };          // 时间流速：1 正常，0 停住
  W.tick((dt, t) => {
    T.k += (T.to - T.k) * Math.min(1, dt * 7);
    const p = dg.attributes.position.array, k = T.k;
    for (let i = 0; i < ND; i++) { const s = ds[i]; p[i * 3] += Math.sin(t * 0.3 + s * 40) * 0.0006 * k; p[i * 3 + 1] += (Math.cos(t * 0.23 + s * 30) * 0.0005 - 0.00012) * k; if (p[i * 3 + 1] < 0.02) p[i * 3 + 1] = 1.6; }
    dg.attributes.position.needsUpdate = true;
    const lit = Math.min(1, L.hemi);
    for (const m of shafts) m.material.opacity = m.userData.a * lit;
    dustMat.opacity = 0.25 + 0.35 * lit;
  });

  // ── 人：手绘立牌，受光；几个姿势换着用；底下一团很淡的落地影子
  const loader = new THREE.TextureLoader();
  const load = (u) => { const t = keep(loader.load(assetUrl(u))); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const blobT = keep(ctex(cv(128, 64, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(40,24,12,.55)'); g.addColorStop(1, 'rgba(40,24,12,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); })));
  const blobMat = keep(new THREE.MeshBasicMaterial({ map: blobT, transparent: true, depthWrite: false }));
  const people = {};
  const sprite = (url, meta, h0) => {
    const t = load(url);
    const scale = h0 / meta.bodyH[0];
    const tex = meta.frames.map((f) => { const c = keep(t.clone()); c.repeat.set(f.w / meta.W, 1); c.offset.set(f.x / meta.W, 0); c.needsUpdate = true; return c; });
    const mat = keep(new THREE.MeshLambertMaterial({ map: tex[0], alphaTest: 0.5, side: THREE.DoubleSide }));
    const depth = keep(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex[0], alphaTest: 0.5 }));
    const geo = keep(new THREE.PlaneGeometry(1, 1)); geo.translate(0, 0.5, 0);
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; mesh.customDepthMaterial = depth;
    const set = (i) => { i = Math.max(0, Math.min(meta.frames.length - 1, i)); const f = meta.frames[i]; mat.map = tex[i]; depth.map = tex[i]; mesh.scale.set(f.w * scale, meta.H * scale, 1); mesh.position.set((f.w / 2 - f.cx) * scale, -(meta.H - meta.foot) * scale, 0); };
    set(0); return { mesh, set, n: meta.frames.length };
  };
  const person = (key, url, meta, { px, h, yaw = 0, dz = 0 }) => {
    const base = page(px, 150); base.z += dz;
    const g = new THREE.Group(); g.position.copy(base); g.rotation.y = yaw; scene.add(g);
    const sh = new THREE.Mesh(keep(new THREE.PlaneGeometry(h * 0.6, h * 0.16)), blobMat); sh.rotation.x = -Math.PI / 2; sh.position.set(0, 0.003, 0.01); g.add(sh);
    const S = sprite(url, meta, h); const pivot = new THREE.Group(); pivot.add(S.mesh); g.add(pivot);
    const P = { key, g, pivot, mesh: S.mesh, set: S.set, h, base: base.clone(), rise: 1, riseTo: 1, breath: rnd() * 6 };
    P.set(0); people[key] = P; return P;
  };
  // 立起来 / 倒下（像立体书一样绕脚下转起来）
  W.tick((dt, t) => {
    for (const P of Object.values(people)) {
      P.rise += Math.sign(P.riseTo - P.rise) * Math.min(Math.abs(P.riseTo - P.rise), dt * 1.6);
      const e = 1 - (1 - P.rise) ** 3; P.g.visible = P.rise > 0.01;
      P.pivot.rotation.x = -(1 - e) * Math.PI / 2;
      // 呼吸：很轻地一起一伏（时间停住时也停）
      P.breath += dt * T.k; P.pivot.scale.y = 1 + Math.sin(P.breath * 1.7) * 0.006;
    }
  });

  // ── 1a：课本上 A、B、C 三张图各盖一张纸翻盖（角上留着字母）；翻开时艺人从这张图的位置站起来
  const IMGS = [[188, 487, 533, 716], [548, 487, 894, 716], [909, 487, 1254, 716]];
  const flapTex = (letter) => keep(ctex(cv(512, 340, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ece2cc'); g.addColorStop(1, '#f6efe0'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '150,120,80'},${rnd() * 0.07})`; x.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 3); }
    x.strokeStyle = 'rgba(150,120,80,.4)'; x.lineWidth = 3; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = 'rgba(120,90,60,.16)'; x.fillRect(0, 0, w, 12);
    x.fillStyle = '#2f4f8f'; x.beginPath(); x.arc(46, h - 44, 26, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.font = '700 32px Helvetica, Arial, sans-serif'; x.textAlign = 'center'; x.fillText(letter, 46, h - 33);
    x.fillStyle = 'rgba(110,80,50,.45)'; x.font = 'italic 600 96px Georgia'; x.fillText('?', w / 2, h / 2 + 34);
  })));
  const flaps = IMGS.map((r, i) => {
    const a = page(r[0] - 6, r[1] - 6), b = page(r[2] + 6, r[3] + 6);
    let y = 0; for (let k = 0; k <= 8; k++) y = Math.max(y, page(r[0] + ((r[2] - r[0]) * k) / 8, r[1]).y); y += 0.004;
    const w = b.x - a.x, d = b.z - a.z;
    const hinge = new THREE.Group(); hinge.position.set((a.x + b.x) / 2, y, a.z); scene.add(hinge);
    const geo = keep(new THREE.PlaneGeometry(w, d)); geo.translate(0, -d / 2, 0);
    const m = new THREE.Mesh(geo, keep(new THREE.MeshLambertMaterial({ map: flapTex('ABC'[i]), side: THREE.DoubleSide }))); m.rotation.x = -Math.PI / 2; m.castShadow = true; m.receiveShadow = true; hinge.add(m);
    const stand = new THREE.Group(); stand.position.set((a.x + b.x) / 2, y - 0.002, a.z + d * 0.62); scene.add(stand);
    return { hinge, stand, w, d, at: new THREE.Vector3((a.x + b.x) / 2, y, (a.z + b.z) / 2), open: 0, to: 0, rise: 0, riseTo: 0, perf: null, delay: 0 };
  });
  const placePerformer = (i, url, meta, k, h) => {
    const F = flaps[i], t = load(url), f = meta.frames[k];
    const c = keep(t.clone()); c.repeat.set(f.w / meta.W, 1); c.offset.set(f.x / meta.W, 0); c.needsUpdate = true;
    const scale = Math.min(h / meta.bodyH[k], (F.w * 1.05) / f.w);
    const geo = keep(new THREE.PlaneGeometry(f.w * scale, meta.H * scale)); geo.translate((f.w / 2 - f.cx) * scale, meta.H * scale / 2 - (meta.H - meta.foot) * scale, 0);
    const mat = keep(new THREE.MeshLambertMaterial({ map: c, alphaTest: 0.5, side: THREE.DoubleSide }));
    const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.customDepthMaterial = keep(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: c, alphaTest: 0.5 }));
    const piv = new THREE.Group(); piv.add(m); F.stand.add(piv); F.perf = piv; F.top = scale * meta.bodyH[k];
  };
  W.tick((dt) => {
    for (const F of flaps) {
      F.open += (F.to - F.open) * Math.min(1, dt * 2.4); F.hinge.rotation.x = -F.open * 2.5;
      if (F.delay > 0) { F.delay -= dt; continue; }
      F.rise += Math.sign(F.riseTo - F.rise) * Math.min(Math.abs(F.riseTo - F.rise), dt * 1.5);
      if (F.perf) { F.perf.rotation.x = -(1 - (1 - (1 - F.rise) ** 3)) * Math.PI / 2; F.perf.visible = F.rise > 0.01; }
    }
  });

  // ── 一道细细的金光：从说话的人身上落到书上的表格里（然后在那里写出答案）
  const goldMat = keep(new THREE.MeshBasicMaterial({ color: 0xffcf7a, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  const headT = keep(ctex(cv(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(0.3, 'rgba(255,200,110,.7)'); g.addColorStop(1, 'rgba(255,180,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); })));
  const spark = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: headT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })));
  spark.scale.setScalar(0.09); spark.visible = false; scene.add(spark);
  let gold = null;
  const goldLine = (from, to, dur = 1.1) => new Promise((done) => {
    if (gold) { scene.remove(gold.mesh); gold.mesh.geometry.dispose(); }
    const mid = from.clone().lerp(to, 0.5); mid.y = Math.max(from.y, to.y) + 0.25;
    const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
    const geo = new THREE.TubeGeometry(curve, 60, 0.0035, 5, false);
    const mesh = new THREE.Mesh(geo, goldMat); mesh.renderOrder = 5; scene.add(mesh);
    gold = { mesh, curve, t: 0, dur, n: geo.index.count, done, fade: 0 };
    geo.setDrawRange(0, 0); spark.visible = true;
  });
  W.tick((dt) => {
    if (!gold) return;
    if (gold.t < 1) {
      gold.t = Math.min(1, gold.t + dt / gold.dur);
      const e = 1 - (1 - gold.t) ** 2;
      gold.mesh.geometry.setDrawRange(0, Math.floor((gold.n * e) / 6) * 6);
      spark.position.copy(gold.curve.getPoint(e));
      if (gold.t >= 1) { const d = gold.done; gold.done = null; d?.(); }
    } else {
      gold.fade += dt; goldMat.opacity = Math.max(0, 0.95 - gold.fade * 0.9); spark.material.opacity = Math.max(0, 1 - gold.fade * 2);
      if (gold.fade > 1.1) { spark.visible = false; scene.remove(gold.mesh); gold.mesh.geometry.dispose(); gold = null; goldMat.opacity = 0.95; spark.material.opacity = 1; }
    }
  });
  const clearGold = () => { if (gold) { scene.remove(gold.mesh); gold.mesh.geometry.dispose(); gold = null; } spark.visible = false; goldMat.opacity = 0.95; spark.material.opacity = 1; };

  // ── 暗角（CSS，一层渐变，不花显卡）
  const vig = document.createElement('div');
  vig.style.cssText = 'position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(8,4,2,.55) 100%)';
  W.root.append(vig);

  const dispose = () => {
    clearGold(); vig.remove();
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) for (const x of Array.isArray(m) ? m : [m]) { x.map?.dispose?.(); x.dispose(); } });
    for (const d of disposables) d.dispose?.();
    renderer.shadowMap.dispose?.();
  };
  return { mood, blackout, B, page, people, person, sprite, flaps, placePerformer, light, T, spot, hemi, goldLine, clearGold, dispose };
}
