// 英语阅读：桌上摊开的课本（老师导入的自己那本课本，两页是课本页的图）。只给英语用。
// 书是这一课的起点，也是做题的地方：在书页上原来的位置用荧光笔划一句、手写答案、圈字母、连线，
// 像老师在展台上讲书。书页坐标用课本页图的像素（宽 imgW、高 imgH），跟 PDF 里量出来的位置一一对应。
// 没有导入课本时 ready 给 false，课里就退回自己排版的那一版。
import * as THREE from 'three';
import { assetUrl } from './assetUrl.js';

const INK = '#1d3577';

export function openBook(W, { left, right, pageH = 2.6, imgW = 1450, imgH = 2048 } = {}) {
  const group = new THREE.Group();
  const pageW = (pageH * imgW) / imgH;
  // 书页靠书脊的地方往下弯，外侧平；whole：整页轻轻拱一点
  const lift = (u) => 0.045 * (1 - Math.exp(-u / 0.16)) + 0.008 * Math.sin((Math.PI * Math.min(u, pageW)) / pageW);
  const local = (side, px, py, up = 0) => {
    const f = px / imgW, x = side === 'left' ? -pageW + f * pageW : f * pageW, u = side === 'left' ? pageW - f * pageW : f * pageW;
    return new THREE.Vector3(x, lift(u) + up, -pageH / 2 + (py / imgH) * pageH);
  };
  const B = { group, pageW, pageH, imgW, imgH, ok: false };

  // ── 两页
  const pageMat = (url) => {
    const m = new THREE.MeshStandardMaterial({ color: 0xcfc7b8, roughness: 0.92, metalness: 0, emissive: 0xffffff, emissiveIntensity: 0.05 });          // 纸不能亮过辉光的门槛，不然字被光晕吃掉
    return { m, load: new Promise((done) => new THREE.TextureLoader().load(assetUrl(url), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; m.map = t; m.emissiveMap = t; m.needsUpdate = true; done(true); }, undefined, () => done(false))) };
  };
  const pageGeo = (side) => {
    const g = new THREE.PlaneGeometry(pageW, pageH, 40, 6); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + (side === 'left' ? -pageW / 2 : pageW / 2), u = side === 'left' ? -x : x; p.setX(i, x); p.setY(i, lift(u)); }
    g.computeVertexNormals(); return g;
  };
  const L = pageMat(left), R = pageMat(right);
  for (const [side, M] of [['left', L], ['right', R]]) { const mesh = new THREE.Mesh(pageGeo(side), M.m); mesh.receiveShadow = true; group.add(mesh); }
  // 书页的厚度（一摞纸的侧边）和封面
  const edgeTex = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#efe6d2'; x.fillRect(0, 0, 8, 64); for (let i = 0; i < 64; i += 2) { x.fillStyle = `rgba(120,100,70,${0.08 + (i % 6 === 0 ? 0.08 : 0)})`; x.fillRect(0, i, 8, 1); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  const block = new THREE.MeshStandardMaterial({ color: 0xf2eadb, map: edgeTex, roughness: 0.95 });
  for (const s of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(pageW * 0.995, 0.05, pageH * 0.995), block); b.position.set((s * pageW) / 2, -0.022, 0); b.castShadow = b.receiveShadow = true; group.add(b);
  }
  const cover = new THREE.Mesh(new THREE.BoxGeometry(pageW * 2 + 0.1, 0.025, pageH + 0.1), new THREE.MeshStandardMaterial({ color: 0x20345e, roughness: 0.7 }));
  cover.position.y = -0.06; cover.castShadow = cover.receiveShadow = true; group.add(cover);
  // 书桌：书底下一块深色木头，四边淡到黑里
  const desk = (() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const x = c.getContext('2d');
    x.fillStyle = '#2a1a10'; x.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 260; i++) { const y = Math.random() * 1024, a = 0.03 + Math.random() * 0.06; x.strokeStyle = `rgba(${Math.random() < 0.5 ? '90,58,32' : '15,9,5'},${a})`; x.lineWidth = 1 + Math.random() * 3; x.beginPath(); x.moveTo(0, y); for (let k = 0; k <= 16; k++) x.lineTo(k * 64, y + Math.sin(k * 0.7 + i) * 6); x.stroke(); }
    const r = x.createRadialGradient(512, 512, 180, 512, 512, 512); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,1)');
    const a = document.createElement('canvas'); a.width = a.height = 256; const ax = a.getContext('2d'); const ra = ax.createRadialGradient(128, 128, 40, 128, 128, 128); ra.addColorStop(0, '#fff'); ra.addColorStop(1, '#000'); ax.fillStyle = ra; ax.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const at = new THREE.CanvasTexture(a);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(pageW * 2 + 4.5, pageH + 4.5), new THREE.MeshStandardMaterial({ map: t, alphaMap: at, transparent: true, roughness: 0.6, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = -0.074; m.receiveShadow = true; m.renderOrder = -1; return m;
  })();
  group.add(desk);
  // ── 书上印着的淡淡的乐谱（这两页的版式底纹就是一份褪了色的五线谱）：在浏览器里从老师导入的页图里找出来，音乐一响，它们亮起来
  //    从页图现算，不另存图（页图是老师自己导入的，派生出来的东西也只留在他的机器上）
  const staffMask = (img) => {
    const w = 725, h = 1024, c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, w, h);
    const px = x.getImageData(0, 0, w, h).data, n = w * h;
    const g = new Float32Array(n), sat = new Float32Array(n);
    for (let i = 0; i < n; i++) { const r = px[i * 4], gg = px[i * 4 + 1], b = px[i * 4 + 2]; g[i] = (r + gg + b) / 765; sat[i] = (Math.max(r, gg, b) - Math.min(r, gg, b)) / 255; }
    const boxH = (src, rad) => { const out = new Float32Array(n); for (let y = 0; y < h; y++) { let acc = 0; const o = y * w; for (let i = -rad; i <= rad; i++) acc += src[o + Math.min(w - 1, Math.max(0, i))]; for (let xx = 0; xx < w; xx++) { out[o + xx] = acc / (2 * rad + 1); acc += src[o + Math.min(w - 1, xx + rad + 1)] - src[o + Math.max(0, xx - rad)]; } } return out; };
    const boxV = (src, rad) => { const out = new Float32Array(n); for (let xx = 0; xx < w; xx++) { let acc = 0; for (let i = -rad; i <= rad; i++) acc += src[Math.min(h - 1, Math.max(0, i)) * w + xx]; for (let y = 0; y < h; y++) { out[y * w + xx] = acc / (2 * rad + 1); acc += src[Math.min(h - 1, y + rad + 1) * w + xx] - src[Math.max(0, y - rad) * w + xx]; } } return out; };
    let bg = g; for (let k = 0; k < 3; k++) bg = boxV(boxH(bg, 7), 7);          // 三遍方框模糊 ≈ 高斯：纸的底色
    const faint = new Float32Array(n);
    for (let i = 0; i < n; i++) { const d = bg[i] - g[i]; faint[i] = d > 0.03 && d < 0.32 && sat[i] < 0.12 ? 1 : 0; }          // 淡灰、不带颜色（框线是红棕色）、不是黑字
    const run = boxH(faint, 30), ridge = boxV(run, 2), line = new Float32Array(n);
    for (let i = 0; i < n; i++) line[i] = Math.min(1, Math.max(0, (run[i] - ridge[i] - 0.18) / 0.25)) * faint[i];          // 横着很长的细线
    const out = x.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) {
      const i = y * w + xx; if (line[i] <= 0) continue;
      let nb = 0; for (let dy = 3; dy <= 7 && nb < 0.3; dy++) nb = Math.max(nb, y - dy >= 0 ? line[i - dy * w] : 0, y + dy < h ? line[i + dy * w] : 0);          // 五线谱：上下几个像素还有一条平行的线
      if (nb < 0.3) continue;
      const v = Math.round(line[i] * 255), j = i * 4; out.data[j] = out.data[j + 1] = out.data[j + 2] = v; out.data[j + 3] = 255;          // 只亮线本身，不加粗
    }
    x.putImageData(out, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
  };
  const glow = { a: 0, aTo: 0, sweep: -0.2, from: -0.2, to: -0.2, t0: 0, dur: 1, mats: [] };
  const addGlow = () => {
    for (const [side, M] of [['left', L], ['right', R]]) {
      let mask = null; try { mask = staffMask(M.m.map.image); } catch (e) { return; }
      const mat = new THREE.ShaderMaterial({
        uniforms: { uMask: { value: mask }, uSweep: { value: -0.2 }, uA: { value: 0 } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform sampler2D uMask; uniform float uSweep; uniform float uA; varying vec2 vUv;
          void main(){ float m = texture2D(uMask, vUv).r; float dd = (vUv.y - uSweep) / 0.06; float band = exp(-dd * dd);
            float trail = (1.0 - smoothstep(uSweep - 0.02, uSweep + 0.02, vUv.y)) * 0.42;
            gl_FragColor = vec4(vec3(1.0, 0.62, 0.22) * m * (band * 1.25 + trail * 0.7) * uA, 1.0); }`,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4,
      });
      const mesh = new THREE.Mesh(pageGeo(side), mat); mesh.renderOrder = 3; group.add(mesh); glow.mats.push(mat);
    }
  };
  B.ready = Promise.all([L.load, R.load]).then(([a, b]) => { B.ok = a && b; group.visible = B.ok; if (B.ok) addGlow(); return B.ok; });
  /** 书上的乐谱从下往上亮过去（dur 秒），走过的地方留着淡淡的光 */
  B.glowSweep = (dur = 3) => { glow.aTo = 1; glow.from = -0.15; glow.to = 1.12; glow.t0 = performance.now(); glow.dur = dur * 1000; };
  B.glowOff = () => { glow.aTo = 0; };

  // ── 世界坐标
  B.at = (side, px, py, up = 0) => group.localToWorld(local(side, px, py, up));
  B.center = (side, r) => B.at(side, (r[0] + r[2]) / 2, (r[1] + r[3]) / 2);

  // ── 在书页上画的东西：每样都是贴着书页的一小片，自己淡入、自己收
  const marks = new Set();
  const quad = (side, r, mat, up = 0.004) => {          // r：[x0, y0, x1, y1] 书页像素；沿着书页的弯曲分几段
    const n = 12, pos = new Float32Array((n + 1) * 2 * 3), uv = new Float32Array((n + 1) * 2 * 2), idx = [];
    for (let i = 0; i <= n; i++) {
      const px = r[0] + ((r[2] - r[0]) * i) / n, a = local(side, px, r[1], up), b = local(side, px, r[3], up);
      pos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6); uv.set([i / n, 1, i / n, 0], i * 4);
      if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    const m = new THREE.Mesh(g, mat); m.renderOrder = 2; m.frustumCulled = false; group.add(m);
    const h = { mesh: m, a: 0, to: 1, p: 0, pTo: 1, speed: 1.6, remove() { group.remove(m); g.dispose(); mat.dispose(); marks.delete(h); } };
    marks.add(h); return h;
  };
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  // 荧光笔：乘在纸上（字还是黑的），从左往右划过去
  B.highlight = (side, r, { color = 0xffd24a, pad = 6, delay = 0, speed = 1.4 } = {}) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uA: { value: 0 }, uP: { value: 0 }, uC: { value: new THREE.Color(color) } }, vertexShader: vs,
      fragmentShader: 'uniform float uA; uniform float uP; uniform vec3 uC; varying vec2 vUv; void main(){ float e = smoothstep(0.0, 0.02, vUv.x) * smoothstep(0.0, 0.02, 1.0 - vUv.x) * smoothstep(0.0, 0.18, vUv.y) * smoothstep(0.0, 0.18, 1.0 - vUv.y); float w = 1.0 - smoothstep(uP - 0.03, uP, vUv.x); gl_FragColor = vec4(mix(vec3(1.0), uC, uA * e * w * 0.85), 1.0); }',
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, polygonOffset: true, polygonOffsetFactor: -2,
    });
    const h = quad(side, [r[0] - pad, r[1], r[2] + pad, r[3]], mat); h.speed = speed; h.p = 0; h.a = 1; h.delay = delay; h.kind = 'hl'; return h;
  };
  // 手写的答案：墨水蓝，从左往右写出来
  B.write = (side, r, text, { size = 1.0, delay = 0 } = {}) => {
    const hpx = (r[3] - r[1]) * 1.25 * size, c = document.createElement('canvas'), x = c.getContext('2d');
    const font = `italic 600 ${Math.round(hpx * 2)}px Georgia, "Times New Roman", serif`;
    x.font = font; const tw = Math.ceil(x.measureText(text).width) + 24; c.width = tw; c.height = Math.round(hpx * 2.6);
    x.font = font; x.fillStyle = INK; x.textBaseline = 'middle'; x.save(); x.translate(12, c.height * 0.52); x.rotate(-0.025); x.fillText(text, 0, 0); x.restore();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    let wpx = (tw / c.height) * hpx * 1.3, hh = hpx * 1.3;
    const room = Math.max((r[2] - r[0]) * 1.12, Math.min(wpx * 0.5, (r[2] - r[0]) * 1.5));          // 字太长就写小一点；太短的空格里也不小于原来的一半，宁可写出格一点（学生在短横线上写长答案也是这样）
    if (wpx > room) { hh *= room / wpx; wpx = room; }
    const cx = r[0] - 4 + wpx / 2, cy = r[1] + (r[3] - r[1]) * (wpx > (r[2] - r[0]) * 1.15 ? 0.2 : 0.42);          // 写出格的往上抬一点，少压住后面的印刷字
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: t }, uA: { value: 0 }, uP: { value: 0 } }, vertexShader: vs,
      fragmentShader: 'uniform sampler2D map; uniform float uA; uniform float uP; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); float w = 1.0 - smoothstep(uP - 0.04, uP, vUv.x); gl_FragColor = vec4(c.rgb, c.a * uA * w); }',
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
    });
    const h = quad(side, [cx - wpx / 2, cy - hh * 0.5, cx + wpx / 2, cy + hh * 0.5], mat, 0.006); h.speed = 1.1; h.a = 1; h.delay = delay; h.kind = 'ink'; return h;
  };
  // 圈一个字母（1d 的 T / F）：一圈不太圆的墨线，顺着画一圈
  B.circle = (side, cx, cy, rad = 34, { delay = 0 } = {}) => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    x.strokeStyle = INK; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath();
    for (let i = 0; i <= 64; i++) { const a = -Math.PI / 2 + (i / 64) * Math.PI * 2.12, rr = 100 + Math.sin(i * 0.4) * 4; const px = 128 + Math.cos(a) * rr * 1.08, py = 128 + Math.sin(a) * rr * 0.92; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: t }, uA: { value: 0 }, uP: { value: 0 } }, vertexShader: vs,
      fragmentShader: 'uniform sampler2D map; uniform float uA; uniform float uP; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); vec2 d = vUv - 0.5; float ang = fract(atan(d.x, d.y) / 6.2832 + 0.5); gl_FragColor = vec4(c.rgb, c.a * uA * step(ang, uP * 1.06)); }',
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
    });
    const h = quad(side, [cx - rad * 1.6, cy - rad * 1.6, cx + rad * 1.6, cy + rad * 1.6], mat, 0.006); h.speed = 1.3; h.a = 1; h.delay = delay; h.kind = 'ink'; return h;
  };
  // 一道手画的连线（1c 段落 → 大意）
  B.stroke = (side, x0, y0, x1, y1, { delay = 0 } = {}) => {
    const pad = 20, r = [Math.min(x0, x1) - pad, Math.min(y0, y1) - pad, Math.max(x0, x1) + pad, Math.max(y0, y1) + pad];
    const cw = Math.max(8, Math.round(r[2] - r[0])), ch = Math.max(8, Math.round(r[3] - r[1])), c = document.createElement('canvas'); c.width = cw; c.height = ch; const x = c.getContext('2d');
    x.strokeStyle = INK; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(x0 - r[0], y0 - r[1]); x.bezierCurveTo(x0 - r[0] + 6, y0 - r[1], x1 - r[0] - 6, y1 - r[1], x1 - r[0], y1 - r[1]); x.stroke();
    x.beginPath(); x.arc(x0 - r[0], y0 - r[1], 6, 0, 7); x.arc(x1 - r[0], y1 - r[1], 6, 0, 7); x.fillStyle = INK; x.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: t }, uA: { value: 0 }, uP: { value: 0 } }, vertexShader: vs,
      fragmentShader: 'uniform sampler2D map; uniform float uA; uniform float uP; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); gl_FragColor = vec4(c.rgb, c.a * uA * step(1.0 - vUv.y, uP * 1.05)); }',
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
    });
    const h = quad(side, r, mat, 0.006); h.speed = 2.2; h.a = 1; h.delay = delay; h.kind = 'ink'; return h;
  };
  B.clear = () => { for (const h of [...marks]) h.remove(); };
  B.fade = (h, a = 0.35) => { h.aTo = a; };          // 旧的答案退到淡一点
  const t0 = performance.now();
  W.tick((dt) => {
    glow.a += (glow.aTo - glow.a) * Math.min(1, dt * 2.5);
    const gk = Math.min(1, (performance.now() - glow.t0) / glow.dur), ge = gk < 0.5 ? 2 * gk * gk : 1 - (-2 * gk + 2) ** 2 / 2; glow.sweep = glow.from + (glow.to - glow.from) * ge;
    for (const m of glow.mats) { m.uniforms.uA.value = glow.a; m.uniforms.uSweep.value = glow.sweep; }
    for (const h of marks) {
      if (h.delay > 0) { h.delay -= dt; continue; }
      h.p = Math.min(1, h.p + dt * h.speed);
      const aTo = h.aTo ?? 1; h.a += (aTo - h.a) * Math.min(1, dt * 4);
      const u = h.mesh.material.uniforms; u.uP.value = h.p; u.uA.value = h.a;
    }
  });
  void t0;
  return B;
}
