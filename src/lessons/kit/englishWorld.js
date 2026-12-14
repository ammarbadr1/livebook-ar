// 英语活页的 3D 舞台（只给英语用；别的科目不引用它）。
// 每一页是课文里那个世界：实时 3D，占满整个屏幕，用自己的渲染器（打开时书桌那一层暂停，省显卡）。
// 屏幕上只有一个“导演控制”：后退、前进、字幕三档（整句 / 只留关键词 / 不显示）；翻页笔的上下翻页键也能用。
// 怎么提问、谁来回答，全由老师决定；页面只给世界、原句和英语带来的变化。
// 页和页之间（单元首页 ↔ 各课）换场时用一块幕布盖住，书本那一层不露出来。
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

const CSS = `
.ew-root{position:fixed;inset:0;z-index:60;background:#05070d;color:#f4efe6;font-family:"PingFang SC","Hiragino Sans GB",sans-serif;overflow:hidden;user-select:none;-webkit-user-select:none}
.ew-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;outline:none}
.ew-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:flex-start;gap:14px;padding:16px 24px;z-index:5;pointer-events:none;background:linear-gradient(rgba(3,5,10,.45),rgba(3,5,10,0))}
.ew-top>*{pointer-events:auto}
.ew-crumb{font:500 13px/1.3 "PingFang SC",sans-serif;color:rgba(244,239,230,.72);background:none;border:0;padding:0;cursor:pointer;text-align:left}
.ew-crumb:hover{color:#ffd59a}
.ew-title{font:600 18px/1.25 Georgia,"Songti SC",serif;color:#fff;margin-top:3px}
.ew-back{margin-left:auto;font:600 14px "PingFang SC",sans-serif;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);border-radius:20px;padding:7px 15px;cursor:pointer;backdrop-filter:blur(6px)}
.ew-back:hover{background:rgba(255,255,255,.18)}
.ew-labels{position:absolute;inset:0;pointer-events:none;z-index:3}
.ew-label{position:absolute;left:0;top:0;will-change:transform;white-space:nowrap}
.ew-cap{position:absolute;left:50%;bottom:96px;transform:translateX(-50%);width:min(1100px,84vw);text-align:center;z-index:4;pointer-events:none;transition:opacity .5s}
.ew-cap .hd{font:600 13px/1.4 "PingFang SC",sans-serif;letter-spacing:.14em;color:rgba(255,213,154,.85);text-transform:uppercase;margin-bottom:8px}
.ew-cap .en{font:500 clamp(22px,2.15vw,38px)/1.4 Georgia,"Times New Roman",serif;color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.65)}
.ew-cap .en .k{color:#ffcf86}
.ew-cap .keys{font:600 clamp(24px,2.4vw,42px)/1.35 Georgia,serif;color:#ffcf86;text-shadow:0 2px 18px rgba(0,0,0,.65)}
.ew-cap .keys span+span::before{content:"·";margin:0 .6em;color:rgba(255,255,255,.45)}
.ew-cap .zh{font:500 clamp(13px,1.05vw,17px)/1.6 "PingFang SC",sans-serif;color:rgba(244,239,230,.78);margin-top:8px;text-shadow:0 1px 10px rgba(0,0,0,.7)}
.ew-ctl{position:absolute;right:24px;bottom:24px;display:flex;align-items:center;gap:8px;z-index:6;padding:6px;border-radius:30px;background:rgba(8,10,16,.42);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(10px)}
.ew-ctl button{height:44px;min-width:44px;padding:0 14px;border-radius:22px;border:0;background:rgba(255,255,255,.08);color:#fff;font:600 14px "PingFang SC",sans-serif;cursor:pointer}
.ew-ctl button:hover{background:rgba(255,255,255,.16)}
.ew-ctl button.main{background:#e0913a;padding:0 20px}
.ew-ctl button.main:hover{background:#eba154}
.ew-ctl button:disabled{opacity:.3;cursor:default}
.ew-ctl .sub{font-weight:500;color:rgba(255,255,255,.82)}
.ew-ctl[hidden],.ew-cap[hidden]{display:none}
`;

const SUBS = ['整句', '关键词', '不显示'];
let subLevel = 0;            // 字幕档位在这一次打开的所有英语页之间保持

const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

// 幕布的样式写在元素自己身上：上一页关掉时会把它的 <style> 一起拿走，幕布得在两页之间一直盖着
function curtain() {
  let c = document.getElementById('ew-curtain');
  if (!c) {
    c = h('div'); c.id = 'ew-curtain';
    c.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:radial-gradient(ellipse at 50% 40%,#0f1830 0%,#05070d 70%);opacity:0;transition:opacity .45s ease;pointer-events:none';
    document.body.appendChild(c);
    // 幕布上有一片慢慢向外飘的星（换场要等两三秒，画面不能是死的）；这段样式只加一次、一直留着
    const st = h('style'); st.id = 'ew-curtain-style';
    const dots = Array.from({ length: 70 }, () => `radial-gradient(${(Math.random() * 1.4 + 0.6).toFixed(1)}px ${(Math.random() * 1.4 + 0.6).toFixed(1)}px at ${(Math.random() * 100).toFixed(1)}% ${(Math.random() * 100).toFixed(1)}%, rgba(255,255,255,${(Math.random() * 0.6 + 0.3).toFixed(2)}) 50%, transparent 51%)`).join(',');
    st.textContent = `#ew-curtain::before{content:"";position:absolute;inset:-25%;background-image:${dots};animation:ew-warp 2.6s linear infinite}@keyframes ew-warp{from{transform:scale(1);opacity:0}25%{opacity:.85}to{transform:scale(1.5);opacity:0}}#ew-curtain:not(.on)::before{animation-play-state:paused}`;
    document.head.appendChild(st);
  }
  return c;
}
const curtainOn = (c, on) => { c.classList.toggle('on', on); c.style.opacity = on ? '1' : '0'; c.style.pointerEvents = on ? 'auto' : 'none'; };

/**
 * ui：活页面板（会被藏起来）；opts：{ crumb, title, unit: 单元首页的 id, director: 是否显示导演控制, bloom: { strength, radius, threshold }, exposure }
 */
export function englishWorld(ui, opts = {}) {
  const { crumb = '', title = '', unit = 'u6open', director = true, bloom = {}, exposure = 1 } = opts;
  const style = h('style'); style.textContent = CSS; document.head.appendChild(style);
  const root = h('div', 'ew-root');
  const canvas = h('canvas', 'ew-canvas'); canvas.tabIndex = 0;
  const top = h('div', 'ew-top');
  const crumbBtn = h('button', 'ew-crumb', crumb); crumbBtn.title = '回到单元首页';
  const head = h('div'); head.append(crumbBtn, h('div', 'ew-title', title));
  const back = h('button', 'ew-back', '返回课本');
  top.append(head, back);
  if (globalThis.__LB_EXPORT) { back.hidden = true; crumbBtn.style.cursor = 'default'; crumbBtn.title = ''; }          // 单独导出的一课：没有课本和单元首页可回
  const labels = h('div', 'ew-labels');
  const cap = h('div', 'ew-cap'); cap.hidden = true;
  const ctl = h('div', 'ew-ctl'); ctl.hidden = !director;
  const prev = h('button', '', '◀'); prev.title = '上一步（← / PageUp）';
  const next = h('button', 'main', '下一步 ▶'); next.title = '下一步（→ / 空格 / PageDown）';
  const subBtn = h('button', 'sub', `字幕：${SUBS[subLevel]}`); subBtn.title = '字幕三档：整句 / 只留关键词 / 不显示';
  ctl.append(prev, next, subBtn);
  root.append(canvas, labels, cap, top, ctl);
  document.body.appendChild(root);

  const panel = ui?.el; const prevDisplay = panel?.style.display;
  if (panel) panel.style.display = 'none';
  const stage = window.__lb?.stage;
  if (stage) stage.hold = true;

  // 渲染器 + 辉光
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.5, 2e5);
  // 后期也要抗锯齿：渲染目标开 4 倍多重采样（WebGL2），不然线和边全是锯齿
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(512, 512), bloom.strength ?? 0.9, bloom.radius ?? 0.55, bloom.threshold ?? 0.72);
  composer.addPass(bloomPass);
  // 镜头感：四角轻轻压暗，一点点胶片颗粒（不是 CG 的“干净”）
  const lens = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: opts.vignette ?? 0.32 }, uGrain: { value: opts.grain ?? 0.018 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uVig; uniform float uGrain; varying vec2 vUv;
      void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 q = vUv - 0.5; float v = smoothstep(0.82, 0.22, length(q * vec2(1.0, 0.86)));
        c.rgb *= mix(1.0 - uVig, 1.0, v);
        float n = fract(sin(dot(floor(vUv * vec2(1600.0, 1000.0)) + floor(uTime * 24.0) * 7.31, vec2(12.9898, 78.233))) * 43758.5453);
        c.rgb += (n - 0.5) * uGrain * (0.4 + dot(c.rgb, vec3(0.3)));
        gl_FragColor = c; }`,
  });
  composer.addPass(lens);
  composer.addPass(new OutputPass());

  const resize = () => {
    const w = innerWidth, hh = innerHeight;
    renderer.setSize(w, hh, false); composer.setSize(w, hh);
    bloomPass.resolution.set(Math.round(w / 2), Math.round(hh / 2));
    camera.aspect = w / hh; camera.updateProjectionMatrix();
    for (const f of S.onResize) f(w, hh);
  };

  // 鼠标视差（-1..1）
  const pointer = new THREE.Vector2(), pointerPx = new THREE.Vector2(-1e4, -1e4);
  const onMove = (e) => { pointer.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); pointerPx.set(e.clientX, e.clientY); };
  addEventListener('pointermove', onMove);

  // 屏幕上的标签：跟着 3D 位置走
  const tags = new Set();
  const v = new THREE.Vector3();
  const placeTags = () => {
    const w = innerWidth, hh = innerHeight;
    for (const t of tags) {
      const p = typeof t.at === 'function' ? t.at() : t.at;
      if (!p || t.hidden) { t.el.style.display = 'none'; continue; }
      v.copy(p).project(camera);
      const behind = v.z > 1 || v.z < -1;
      const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * hh;
      if (behind || x < -200 || x > w + 200 || y < -200 || y > hh + 200) { t.el.style.display = 'none'; continue; }
      t.el.style.display = '';
      t.el.style.transform = `translate(${x + (t.dx || 0)}px,${y + (t.dy || 0)}px)`;
      t.screen = { x, y };
    }
  };

  // 自动轻量档：教室里常见核显电脑接投影，跑不动就一级一级降（好电脑上什么都不变）。
  //   开头几十秒里，每 2 秒量一次帧率（刚打开时加载贴图、编译着色器的卡顿不算）；低于 40 帧降一级：
  //   1 级：关多重采样、分辨率降到 1 倍；2 级：再关辉光和阴影、分辨率 0.85。只降不升，不来回跳。地址里 ?q=low 直接用 2 级。
  const Q = { level: 0, n: 0, t0: 0 };
  const setQuality = (lv) => {
    if (lv <= Q.level) return; Q.level = Math.min(2, lv);
    if (Q.level >= 1) { for (const rt of [composer.renderTarget1, composer.renderTarget2]) { rt.samples = 0; rt.dispose(); } renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1)); }
    if (Q.level >= 2) { bloomPass.enabled = false; renderer.shadowMap.enabled = false; scene.traverse((o) => { const m = o.material; if (m) for (const x of Array.isArray(m) ? m : [m]) x.needsUpdate = true; }); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 0.85)); }
    resize(); root.dataset.q = Q.level;
    for (const f of S.onQuality) { try { f(Q.level); } catch (err) { console.error(err); } }
  };
  const watchFps = (t) => {
    if (Q.level >= 2 || t < 2.5 || t > 40) return;
    if (!Q.t0) { Q.t0 = t; Q.n = 0; return; }
    Q.n++;
    if (t - Q.t0 >= 2) { const fps = Q.n / (t - Q.t0); Q.t0 = t; Q.n = 0; if (fps < 40) setQuality(Q.level + 1); }
  };
  let raf = 0, dead = false, frames = 0;
  const clock = new THREE.Clock();
  const loop = () => {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 1 / 20), t = clock.elapsedTime;
    watchFps(t);
    for (const f of S.updaters) { try { f(dt, t); } catch (err) { console.error(err); } }
    lens.uniforms.uTime.value = t;
    composer.render(dt);
    placeTags();
    if (++frames === 3) liftCurtain();
  };

  // 换场的幕布：上一页落下，这一页画出头几帧以后再拉开
  const liftCurtain = () => { const c = document.getElementById('ew-curtain'); if (c?.classList.contains('on')) { curtainOn(c, false); clearTimeout(c._safety); } };

  const S = {
    THREE, scene, camera, renderer, composer, bloomPass, lens, root, canvas, pointer, pointerPx,
    updaters: new Set(), onResize: new Set(), onQuality: new Set(),
    /** 现在是第几级轻量档（0 原样，1 关多重采样，2 再关辉光和阴影） */
    get quality() { return Q.level; },
    /** 每帧调用 f(dt, t) */
    tick(f) { S.updaters.add(f); return () => S.updaters.delete(f); },
    /** 跟着 3D 位置走的标签：at 是 Vector3 或返回 Vector3 的函数；返回 { el, at, hidden, dx, dy, screen } */
    tag(html, at, { cls = '', dx = 0, dy = 0, click } = {}) {
      const el = h('div', `ew-label ${cls}`, html);
      const t = { el, at, dx, dy, hidden: false };
      if (click) { el.style.pointerEvents = 'auto'; el.style.cursor = 'pointer'; el.addEventListener('click', click); }
      labels.append(el); tags.add(t); return t;
    },
    untag(t) { t?.el.remove(); tags.delete(t); },
    /** 字幕：{ head, en（带 <span class="k">关键词</span>）, keys: [...], zh }；null 收起 */
    caption(c) {
      S._cap = c;
      if (!c || subLevel === 2) { cap.hidden = true; return; }
      cap.hidden = false;
      const hd = c.head ? `<div class="hd">${c.head}</div>` : '';
      if (subLevel === 0) cap.innerHTML = `${hd}<div class="en">${c.en}</div>${c.zh ? `<div class="zh">${c.zh}</div>` : ''}`;
      else cap.innerHTML = `${hd}<div class="keys">${(c.keys || []).map((k) => `<span>${k}</span>`).join('')}</div>`;
    },
    /** 导演控制：前进 / 后退 */
    nav({ onPrev, onNext, canPrev = true, canNext = true, nextText = '下一步 ▶' } = {}) {
      S._onPrev = onPrev; S._onNext = onNext;
      prev.disabled = !canPrev; next.disabled = !canNext; next.textContent = nextText;
    },
    /** 换到另一页（单元首页或某一课）：幕布落下，关掉这一页，再打开那一页 */
    go(id) {
      const c = curtain(); curtainOn(c, true);
      clearTimeout(c._safety); c._safety = setTimeout(() => curtainOn(c, false), 9000);          // 万一那一页没接住，几秒后自己拉开
      // 不直接改 location.hash：那会触发 popstate，书页那边会整页重新加载。换掉地址再手动发一个 hashchange，书翻到那一页、打开那一课
      setTimeout(() => { panel?.querySelector('.p-close')?.click(); setTimeout(() => { history.replaceState(null, '', `${location.pathname}${location.search}#live=${id}`); dispatchEvent(new HashChangeEvent('hashchange')); }, 650); }, 460);
    },
    curtainDown() { const c = curtain(); curtainOn(c, true); clearTimeout(c._safety); c._safety = setTimeout(() => curtainOn(c, false), 9000); },
    dispose() {
      dead = true; cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove); removeEventListener('resize', resize); removeEventListener('keydown', onKey);
      composer.dispose?.(); renderer.dispose(); renderer.forceContextLoss?.();
      root.remove(); style.remove();
      if (stage) stage.hold = false;
      if (panel) panel.style.display = prevDisplay || '';
    },
  };

  // 按键：→ / 空格 / PageDown 前进，← / PageUp 后退（翻页笔就是这两个键）
  const onKey = (e) => {
    if (e.target?.closest?.('input,textarea,[contenteditable]')) return;
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); if (!next.disabled && !ctl.hidden) S._onNext?.(); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); if (!prev.disabled && !ctl.hidden) S._onPrev?.(); }
  };
  addEventListener('keydown', onKey);
  prev.onclick = () => S._onPrev?.();
  next.onclick = () => S._onNext?.();
  subBtn.onclick = () => { subLevel = (subLevel + 1) % 3; subBtn.textContent = `字幕：${SUBS[subLevel]}`; S.caption(S._cap); };
  back.onclick = () => panel?.querySelector('.p-close')?.click();
  crumbBtn.onclick = () => { if (unit && !globalThis.__LB_EXPORT) S.go(unit); };
  addEventListener('resize', resize);
  resize();
  if (/[?&]q=low\b/.test(location.search)) setTimeout(() => setQuality(2), 0);
  raf = requestAnimationFrame(loop);
  return S;
}

/** 镜头补间：把 from 平滑过渡到 to（数字或 Vector3 的对象），dur 秒；返回 Promise。e 用缓入缓出 */
export function tween(S, dur, f) {
  return new Promise((done) => {
    let t = 0;
    const off = S.tick((dt) => { t = Math.min(dur, t + dt); const k = t / dur, e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2; f(e, k); if (t >= dur) { off(); done(); } });
  });
}
