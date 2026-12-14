// 英语 九年级上册 Unit 7 · Section A 1c–1d 听说 · 方向一“话筒在你手里”（试做，给作者比较用）。
// 你就是 Han Lin：从课本第 62 页走进新年音乐会前的明亮走廊（真的 3D 空间），话筒在你手里。
// 同学一个个从旁边走到你面前。你按住话筒用英语问他（浏览器能识别语音就用你的声音；不能就按 → 放 Han 的原声），
// 他用课本原录音回答；说到书上那个空，子弹时间——整个走廊凝固，镜头绕着他慢慢转，等全班说出听到的；
// → 亮：答案落下，走廊尽头那扇窗外对焦成他喜欢的那种音乐的世界，音乐响起；← 拆：停在那一秒拆开看。
// 四个人都问完，1d：他们一起看着你，Clarice 问你 What kind of music do you like?，你按住话筒回答，和你喜欢一样的那个人接你的话。
import * as THREE from 'three';
import { englishWorld } from './kit/englishWorld.js';
import { openBook } from './kit/openBook.js';
import { u7music } from './kit/u7music.js';
import { createSfx } from './kit/sfx.js';
import { assetUrl } from './kit/assetUrl.js';
import { loadTex, projectedRoom, person, handMic, talker, chat, aiReady, aiPanel, speak, IM_CSS } from './kit/u7immerse.js';

const IMG = '/english/u7c/';
const MUSIC = '/english/u7a/music/';
const AUD = '/audio/yingyu-9s/u7a/local/';
const REC = AUD + 'pep/9s02Unit7SectionA1c.mp3';          // 人教社配套录音 1c（本机不上线）；正式版直接播官网那一份
const PG = {"d1a":[189,1709,680,1753],"d1b":[189,1754,965,1798],"rows":{"tengfei":[1196,1280],"clarice":[1280,1371],"jack":[1371,1465],"debbie":[1465,1555]},"table":[189,1112,1255,1555],"fav":{"tengfei":[366,1215,550,1251],"clarice":[366,1302,550,1339],"jack":[366,1394,550,1431],"debbie":[366,1487,550,1523]},"com":{"tengfei":[972,1215,1156,1251],"jack":[1015,1394,1199,1431],"debbie":[823,1468,1006,1505]},"name":{"tengfei":[200,1216,312,1259],"clarice":[200,1304,297,1346],"jack":[200,1396,265,1438],"debbie":[200,1488,304,1531]},"tick":{"classical":[188,878,222,915],"folk":[544,878,578,915],"pop":[872,878,906,915],"jazz":[188,929,222,965],"rock":[544,929,578,965],"rap":[872,929,906,965]},"pics":[[189,487,534,717],[548,487,892,717],[909,487,1254,717]],"h1a":[189,243,814,287],"h1b":[189,809,1114,853],"h1c":[189,1043,697,1086],"h1d":[189,1643,1041,1687]};
const FIG = {"tengfei_talk": {"w": 411, "h": 489, "waist": 0.5618, "head": [0.4584, 0.1385]}, "tengfei_sway": {"w": 479, "h": 488, "waist": 0.6253, "head": [0.4782, 0.1393]}, "tengfei_listen": {"w": 416, "h": 492, "waist": 0.4976, "head": [0.4701, 0.1375]}, "tengfei_think": {"w": 352, "h": 492, "waist": 0.517, "head": [0.3741, 0.1389]}, "clarice_talk": {"w": 335, "h": 468, "waist": 0.5836, "head": [0.4887, 0.1455]}, "clarice_dance1": {"w": 530, "h": 473, "waist": 0.3698, "head": [0.4294, 0.1691]}, "clarice_dance2": {"w": 477, "h": 480, "waist": 0.4182, "head": [0.5369, 0.1477]}, "clarice_listen": {"w": 454, "h": 476, "waist": 0.5396, "head": [0.4659, 0.1468]}, "jack_talk": {"w": 375, "h": 489, "waist": 0.5733, "head": [0.6004, 0.1403]}, "jack_nod1": {"w": 378, "h": 485, "waist": 0.5728, "head": [0.6024, 0.1456]}, "jack_nod2": {"w": 414, "h": 497, "waist": 0.5237, "head": [0.5265, 0.1442]}, "jack_slump": {"w": 350, "h": 489, "waist": 0.5086, "head": [0.6763, 0.1436]}, "debbie_talk": {"w": 368, "h": 481, "waist": 0.5231, "head": [0.4919, 0.1405]}, "debbie_no": {"w": 377, "h": 479, "waist": 0.5199, "head": [0.4682, 0.1385]}, "debbie_sing": {"w": 440, "h": 479, "waist": 0.4364, "head": [0.3735, 0.1344]}, "debbie_listen": {"w": 374, "h": 485, "waist": 0.5107, "head": [0.4742, 0.1404]}, "han_talk": {"w": 373, "h": 489, "waist": 0.5121, "head": [0.4839, 0.1041]}, "han_listen": {"w": 373, "h": 489, "waist": 0.5107, "head": [0.4853, 0.1041]}};

const W_ = (s, end) => { const w = s.split(' ').map((x) => { const [a, b] = x.split('@'); return { w: a, s: +b }; }); w.forEach((o, i) => { o.e = i < w.length - 1 ? w[i + 1].s : end; }); return w; };
// 每个人：先问他的那一句（Han 的就由你来问），再是他的回答；keys 是书上的空：听完那个词停住
const PEOPLE = {
  teng: { k: 'tengfei', genre: 'folk', idle: 'listen', poses: ['talk', 'listen', 'sway'], act: ['sway'], from: 1, parts: [
    { who: 'han', t0: 17.24, t1: 19.05, w: W_('How@17.28 about@17.66 you,@17.96 Teng@18.44 Fei?@18.70', 19.05) },
    { who: 'teng', t0: 19.25, t1: 25.10, w: W_('I@19.30 love@19.96 traditional@20.28 music@20.78 that@21.20 tells@21.48 a@21.78 story,@21.92 for@22.76 example,@23.40 folk@24.44 music.@24.68', 25.10),
      keys: [{ i: [5, 7], stop: 22.42, cell: 'com', ans: 'tells a story', from: 3 }, { i: [10, 10], stop: 25.10, cell: 'fav', ans: 'folk', from: 8 }] },
  ] },
  clar: { k: 'clarice', genre: 'rock', idle: 'listen', poses: ['talk', 'listen', 'dance1', 'dance2'], act: ['dance1', 'dance2'], from: -1, parts: [
    { who: 'han', t0: 25.80, t1: 30.85, w: W_('Folk@25.86 music@26.62 is@27.00 great.@27.50 What’s@28.52 your@29.24 favourite,@29.46 Clarice?@30.28', 30.85) },
    { who: 'clar', t0: 31.30, t1: 36.16, w: W_('Of@31.36 course@31.86 it’s@32.34 rock.@32.70 I@33.62 like@34.26 music@34.60 that@35.02 I@35.30 can@35.40 dance@35.54 to.@35.92', 36.16),
      keys: [{ i: [3, 3], stop: 33.30, cell: 'fav', ans: 'rock', from: 0 }] },
  ] },
  jack: { k: 'jack', genre: 'rap', idle: 'talk', poses: ['talk', 'nod1', 'nod2', 'slump'], act: ['nod1', 'nod2'], from: 1, parts: [
    { who: 'han', t0: 36.74, t1: 38.50, w: W_('What@36.78 about@37.50 you,@37.78 Jack?@38.26', 38.50) },
    { who: 'jack', t0: 39.02, t1: 44.00, w: W_('Well,@39.06 I@39.84 need@40.24 something@40.54 that@40.92 has@41.18 a@41.38 strong@41.54 rhythm,@42.06 like@42.98 rap.@43.52', 44.00),
      keys: [{ i: [8, 8], stop: 42.56, cell: 'com', ans: 'rhythm', from: 3 }, { i: [10, 10], stop: 44.00, cell: 'fav', ans: 'rap', from: 9 }] },
  ] },
  deb: { k: 'debbie', genre: 'pop', idle: 'listen', poses: ['talk', 'listen', 'no', 'sing'], act: ['sing'], from: -1, parts: [
    { who: 'jack', t0: 44.80, t1: 46.52, w: W_('Wouldn’t@44.84 you@45.60 agree,@45.74 Debbie?@46.30', 46.52) },
    { who: 'deb', t0: 47.30, t1: 49.84, w: W_('Hmm …@47.36 I’m@48.22 not@48.60 that@48.80 into@49.10 rap.@49.38', 49.84), keys: [{ i: [5, 5], stop: 49.84, cell: 'com', ans: 'rap', from: 1, no: true }] },
    { who: 'han', t0: 50.24, t1: 52.90, w: W_('Then@50.28 what@50.86 kind@51.10 of@51.40 music@51.60 do@51.94 you@52.26 like?@52.50', 52.90) },
    { who: 'deb', t0: 52.88, t1: 58.42, w: W_('I@52.92 prefer@53.82 music@54.20 that@54.74 I@55.16 can@55.36 sing@55.58 along@55.90 to,@56.16 so@56.76 it’s@57.18 pop@57.44 for@57.86 me.@58.10', 58.42), keys: [{ i: [11, 11], stop: 58.42, cell: 'fav', ans: 'pop', from: 9 }] },
  ] },
};
const ORDER = ['teng', 'clar', 'jack', 'deb'];
const WHO = { han: 'Han Lin（你）', teng: 'Teng Fei', clar: 'Clarice', jack: 'Jack', deb: 'Debbie' };
const FUNC = new Set('i a the that to for it’s it of is has can you me my so and do what your about then like how hmm … i’m not well of'.split(' '));
// 1d：学生说了哪一种，和他喜欢一样的人接一句（本机朗读 r_*；接了 API 就由大模型照这个人的样子接）
const MATCH = [[/danc|rock/i, 'clar', 'r_clar', 'Oh, I agree! I like music that I can dance to.'], [/stor|folk|tradition/i, 'teng', 'r_teng', 'Me too! I love music that tells a story.'], [/rhythm|rap|beat/i, 'jack', 'r_jack', 'Me too! I need music that has a strong rhythm.'], [/sing|pop|along/i, 'deb', 'r_deb', 'Me too! I like music that I can sing along to.'], [/lyric/i, 'deb', 'r_lyr', 'Oh, I agree! Songs with beautiful lyrics are the best.']];
const PERSONA = { teng: 'Teng Fei, a calm boy who loves traditional Chinese folk music that tells a story', clar: 'Clarice, a lively girl who loves rock music she can dance to', jack: 'Jack, an energetic boy who loves rap with a strong rhythm', deb: 'Debbie, a gentle girl who prefers pop music she can sing along to and is not that into rap' };

const CSS = IM_CSS + `
.im1-q{position:absolute;left:50%;top:13vh;transform:translateX(-50%);z-index:4;pointer-events:none;text-align:center;font:600 clamp(26px,2.6vw,44px)/1.25 Georgia,serif;color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.6);transition:opacity .5s;opacity:0}
.im1-q.on{opacity:1}
.im1-q .gap{display:inline-block;min-width:4em;height:.16em;vertical-align:.12em;margin:0 .2em;border-radius:3px;background:linear-gradient(90deg,rgba(255,206,120,.2),rgba(255,206,120,.95),rgba(255,206,120,.2));box-shadow:0 0 16px rgba(255,190,110,.9)}
.im-sub.beat .w{color:rgba(255,255,255,.55);transform:scale(.9)}
.im-sub .w{display:inline-block;margin:0 .13em;transition:color .12s,transform .12s;position:relative}
.im-sub.beat .w.s{color:rgba(255,255,255,.92)}
.im-sub.beat .w.s.now{color:#ffd27a;transform:scale(1.22) translateY(-.06em);text-shadow:0 0 18px rgba(255,200,110,.9)}
.im-sub .w.lk::after{content:"";position:absolute;right:-.42em;bottom:-.22em;width:.7em;height:.34em;border:2px solid rgba(150,205,255,0);border-top:0;border-radius:0 0 .5em .5em;transition:border-color .3s}
.im-sub.beat .w.lk::after{border-color:rgba(150,205,255,.9)}
`;

export default {
  id: 'u7im1',
  fig: 'Section A 1c',
  title: 'Feel the Rhythm：话筒在你手里（方向一）',
  flow: 'explore',
  ask: 'What do you like about music?',
  need: '你就是 Han Lin，话筒在你手里。',
  conclusion: { crops: [{ page: 70, rect: [60, 360, 470, 570] }], quote: 'I like music that I can dance to.', src: '课本 · Unit 7 Section A' },

  create() {
    const group = new THREE.Group();
    let W = null, style = null, gone = false;
    const S = {};
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7 Feel the Rhythm', title: 'What do you like about music? · Section A 1c–1d（方向一：话筒在你手里）', unit: '', director: false, exposure: 1.05, bloom: { strength: 0.12, radius: 0.4, threshold: 0.95 }, vignette: 0.16 });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, scene, root } = W;
        const V3 = THREE.Vector3;
        const now = () => performance.now();
        const clamp01 = (x) => Math.min(1, Math.max(0, x));
        const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
        scene.background = new THREE.Color(0xe9dfcc);
        camera.near = 0.01; camera.far = 200; camera.fov = 46; camera.updateProjectionMatrix();
        const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; root.append(e); return e; };
        const sfx = createSfx();
        const ac = sfx.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const mus = u7music(ac, ac.destination, { rec: {
          rock: { url: assetUrl(MUSIC + 'rock.m4a'), bpm: 129.0, beat0: 0.081 }, rap: { url: assetUrl(MUSIC + 'rap.m4a'), bpm: 80.0, beat0: 0.708 },
          pop: { url: assetUrl(MUSIC + 'pop.m4a'), bpm: 99.95, beat0: 0.557 }, folk: { url: assetUrl(MUSIC + 'folk.m4a'), bpm: 100, beat0: 0 },
        } });
        const wakeAudio = () => { sfx.resume(); if (ac.state === 'suspended') ac.resume(); }; addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);

        // ── 门：课本第 62 页
        const BK = openBook(W, { left: '/books/yingyu-9s/hi/070.jpg', right: '/books/yingyu-9s/hi/071.jpg', pageH: 2.6 });
        scene.add(BK.group);
        const desk = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshStandardMaterial({ color: 0xcfb592, roughness: 0.75 })); desk.rotation.x = -Math.PI / 2; desk.position.y = -0.03; scene.add(desk);
        scene.add(new THREE.HemisphereLight(0xfff6e8, 0x8a7458, 1.25)); const sun = new THREE.DirectionalLight(0xfff1dc, 1.6); sun.position.set(-2, 6, 3); scene.add(sun);
        const bookView = (r, { fill = 0.9, el = 62 } = {}) => {
          const c = BK.center('left', r), wW = ((r[2] - r[0]) / BK.imgW) * BK.pageW, hW = ((r[3] - r[1]) / BK.imgH) * BK.pageH;
          const tf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), e = THREE.MathUtils.degToRad(el);
          const d = Math.max(wW / fill / (2 * tf * camera.aspect), (hW * Math.sin(e)) / fill / (2 * tf));
          return { tgt: c, pos: c.clone().add(new V3(0, Math.sin(e) * d, Math.cos(e) * d)) };
        };
        const OVER = () => bookView([110, 1000, 1330, 1640], { fill: 0.97, el: 66 });
        const ROWIN = () => bookView([190, 1205, 560, 1270], { fill: 0.9, el: 80 });

        // ── 现场：新年音乐会前的走廊，真的 3D 空间（画投影到盒子上）
        const X0 = 80;
        const EYE0 = new V3(X0, 1.12, 0);          // 画这张走廊的眼睛
        const room = projectedRoom(scene, { tex: loadTex(IMG + 'cl/corridor.webp'), eye: EYE0, fov: 50, box: { w: 4.5, h: 2.61, d: 5 } });
        // 尽头窗外：没听懂时是明亮的虚焦；听懂了，对焦成他喜欢的那种音乐的世界
        const bokehTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 288; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 288); g.addColorStop(0, '#dfeaf0'); g.addColorStop(0.55, '#f4efe2'); g.addColorStop(1, '#e8dcc0'); x.fillStyle = g; x.fillRect(0, 0, 512, 288); let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 38; i++) { const r = 22 + rnd() * 52, px = rnd() * 512, py = 30 + rnd() * 240; const gr = x.createRadialGradient(px, py, 0, px, py, r); const col = [[255, 238, 196], [176, 210, 168], [236, 206, 150], [190, 214, 236], [242, 190, 160]][i % 5]; gr.addColorStop(0, `rgba(${col},.85)`); gr.addColorStop(0.72, `rgba(${col},.5)`); gr.addColorStop(1, `rgba(${col},0)`); x.fillStyle = gr; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); } x.filter = 'blur(6px)'; x.drawImage(c, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const WORLD = { folk: loadTex(IMG + 'cl/folk.webp'), rock: loadTex(IMG + 'cl/rock.webp'), rap: loadTex(IMG + 'cl/rap.webp'), pop: loadTex(IMG + 'cl/pop.webp') };
        const worldMat = new THREE.ShaderMaterial({
          uniforms: { uA: { value: bokehTex }, uB: { value: WORLD.folk }, uMix: { value: 0 }, uBlur: { value: 1 }, uSat: { value: 1 } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: `uniform sampler2D uA; uniform sampler2D uB; uniform float uMix; uniform float uBlur; uniform float uSat; varying vec2 vUv;
            vec3 blurB(vec2 uv, float r){ vec3 s = vec3(0.0); float bias = log2(1.0 + r * 900.0); for (int i = 0; i < 28; i++) { float fi = float(i); float a = fi * 2.39996; float rr = sqrt(fi + 0.5) / sqrt(28.0); s += texture2D(uB, uv + vec2(cos(a), sin(a)) * rr * r * vec2(0.5625, 1.0), bias).rgb; } return s / 28.0; }
            void main(){ float r = uBlur * 0.045; vec3 a = texture2D(uA, vUv, 2.0).rgb; vec3 b = r > 0.0005 ? blurB(vUv, r) : texture2D(uB, vUv).rgb; vec3 cc = mix(a, b, uMix); float gg = dot(cc, vec3(0.3, 0.59, 0.11)); gl_FragColor = vec4(mix(vec3(gg) * vec3(0.9, 0.96, 1.06), cc, uSat), 1.0); }`,
        });
        const world = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 4.05), worldMat); world.position.set(X0, 1.2, -7.2); scene.add(world);
        const FZ = { blur: 1, mix: 0, blurTo: 1, mixTo: 0 };
        const worldFor = (genre, k) => { worldMat.uniforms.uB.value = WORLD[genre]; FZ.blurTo = [1, 0.5, 0][k]; FZ.mixTo = [0, 0.6, 1][k]; };
        // 光柱里的浮尘（从左边窗子斜进来）
        const dn = 160, dpos = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) dpos.set([X0 - 2 + Math.random() * 2.6, 0.3 + Math.random() * 2.2, -0.3 - Math.random() * 3.6], i * 3);
        const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
        const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,245,230,.5)'); r.addColorStop(1, 'rgba(255,245,230,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const beamTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,248,230,.55)'); g.addColorStop(1, 'rgba(255,248,230,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); const h = x.getImageData(0, 0, 64, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 64; i++) { const k = (j * 64 + i) * 4 + 3, u = Math.abs(i / 63 - 0.5) * 2; h.data[k] *= Math.max(0, 1 - u * u); } x.putImageData(h, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        for (const [bz, bw] of [[-1.6, 0.9], [-3.1, 0.8]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(bw, 3.4), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); b.position.set(X0 - 1.2, 1.3, bz); b.rotation.set(0, Math.PI / 2, -0.62); scene.add(b); }
        const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ map: dotTex, color: 0xfff1d8, size: 0.03, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })); dust.frustumCulled = false; scene.add(dust);

        // 四个同学（有体积、会呼吸），站的位置：你面前一个，其余的从走廊两边走进来、走出去
        const FRONT = new V3(X0, 0.92, -1.0);
        const P = {};
        for (const key of ORDER) { const p = PEOPLE[key]; const o = person({ base: IMG + 'ch/', names: p.poses, fig: FIG, key: p.k, H: 0.86, relief: 0.1, light: { amb: [0.9, 0.88, 0.86], key: [0.42, 0.4, 0.36], dir: [-0.6, 0.45, 0.65] } }); o.pose(p.idle); scene.add(o.group); o.key = key; o.p = p; o.x = p.from * 2.6; o.xTo = o.x; o.group.visible = false; P[key] = o; }
        const placeAt = (o) => { o.group.position.set(FRONT.x + o.x * (o.zOff ? 1.55 : 1), FRONT.y, FRONT.z + Math.abs(o.x) * 0.25 + (o.zOff || 0)); o.group.visible = Math.abs(o.x) < 2.55; };
        // 话筒在你手里
        const mic = handMic(camera, scene); mic.setVisible(false);

        // ── 镜头
        const R = { pos: new V3(0, 3, 3), tgt: new V3(), from: null, t0: 0, dur: 1, to: null, orbit: 0, orbitTo: 0, push: 0, pushTo: 0 };
        const fly = (v, dur = 1.6) => { R.from = { pos: R.pos.clone(), tgt: R.tgt.clone() }; R.to = v; R.t0 = now(); R.dur = dur * 1000; };
        const cut = (v) => { R.from = null; R.to = v; R.pos.copy(v.pos); R.tgt.copy(v.tgt); };
        const EYE = () => ({ tgt: new V3(X0, 1.5, -1.0), pos: new V3(X0, 1.55, 0.35) });
        let place = 'book', frozen = false;
        W.tick((dt, t) => {
          if (R.to) { if (R.from) { const k = clamp01((now() - R.t0) / R.dur), e = ease(k); R.pos.lerpVectors(R.from.pos, R.to.pos, e); R.tgt.lerpVectors(R.from.tgt, R.to.tgt, e); if (k >= 1) R.from = null; } else { R.pos.copy(R.to.pos); R.tgt.copy(R.to.tgt); } }
          R.orbit += (R.orbitTo - R.orbit) * Math.min(1, dt * 0.55); R.push += (R.pushTo - R.push) * Math.min(1, dt * 0.6);
          const off = R.pos.clone().sub(R.tgt).applyAxisAngle(new V3(0, 1, 0), R.orbit).multiplyScalar(1 - R.push);
          const drift = place === 'scene' && !frozen ? new V3(Math.sin(t * 0.21) * 0.02, Math.sin(t * 0.17) * 0.01, 0) : new V3();
          camera.position.copy(R.tgt).add(off).add(drift); camera.lookAt(R.tgt);
          { const sTo = frozen ? 0.22 : 1, su = room.mat.uniforms.uSat; su.value += (sTo - su.value) * Math.min(1, dt * (frozen ? 6 : 3)); worldMat.uniforms.uSat.value = su.value; W.lens.uniforms.uVig.value += ((frozen ? 0.5 : 0.16) - W.lens.uniforms.uVig.value) * Math.min(1, dt * 4); }
          for (const o of Object.values(P)) { if (!frozen) o.x += (o.xTo - o.x) * Math.min(1, dt * 1.9); placeAt(o); o.frozen = frozen; o.update(frozen ? 0 : dt); const walking = Math.abs(o.xTo - o.x) > 0.03; o.group.position.y += walking && !frozen ? Math.abs(Math.sin(t * 7)) * 0.015 : 0; }
          FZ.blur += (FZ.blurTo - FZ.blur) * Math.min(1, dt * 7); FZ.mix += (FZ.mixTo - FZ.mix) * Math.min(1, dt * 7); worldMat.uniforms.uBlur.value = FZ.blur; worldMat.uniforms.uMix.value = FZ.mix;
          if (!frozen) { const a = dust.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * 0.04; let x = a.getX(i) + dt * 0.03; if (y > 2.5) y = 0.3; if (x > X0 + 2) x = X0 - 2; a.setXY(i, x, y); } a.needsUpdate = true; }
          mic.update(dt, t);
        });
        mus.onBeat((i) => { if (frozen || !cur) return; const o = P[cur]; if (o.dancing) o.pose(o.p.act[i % o.p.act.length]); });

        // ── 原录音：放一段、到点停、词的时刻调一次
        const rec = new Audio(assetUrl(REC)); rec.preload = 'auto'; rec.preservesPitch = true; rec.webkitPreservesPitch = true;
        let stopAt = null, onStop = null, fake = null, cues = [], onTime = null;
        const playFrom = (t0, t1, done, { rate = 1, at = [] } = {}) => { stopAt = t1; onStop = done; cues = at.slice(); rec.playbackRate = rate; fake = null; try { rec.currentTime = t0; } catch {} rec.play().catch(() => { fake = { t: t0, rate }; }); };
        const recTime = () => (fake ? fake.t : rec.currentTime);
        W.tick((dt) => { if (fake) fake.t += dt * fake.rate; const tt = recTime(); while (cues.length && tt >= cues[0].t) cues.shift().fn(); if (stopAt != null && tt >= stopAt) { rec.pause(); const f = onStop; stopAt = null; onStop = null; fake = null; cues = []; f?.(); } onTime?.(tt); });
        const stopRec = () => { rec.pause(); stopAt = null; onStop = null; fake = null; cues = []; onTime = null; };
        let clip = null;
        const playClip = (id, done) => { clip?.pause(); const a = new Audio(assetUrl(AUD + id + '.m4a')); clip = a; a.onended = () => done?.(); a.play().catch(() => setTimeout(() => done?.(), 2600)); };

        // ── 字幕和提示
        const sub = el('im-sub off', '<div class="who"></div><div class="en"></div>');
        const hint = el('im-hint');
        const q = el('im1-q');
        const talk = el('im-talk', '<div class="heard"></div><div class="im-picks"></div><button class="hold">按住说话（V）</button><button class="orig">用 Han 的原声问（→）</button>');
        const paper = el('im-paper');
        el('im-credit', '录音：人教社配套录音（本机，只用来对时间）· 音乐：Kevin MacLeod、Mseq、魏钰卿等（见 CREDITS）· 人物和场景：AI 生成 · 方向一 试做');
        const ai = aiPanel(root);
        const setHint = (s) => { hint.textContent = s; };
        const render = (who, w, { show = true, gaps = [], range = null, you = '' } = {}) => {
          sub.querySelector('.who').textContent = WHO[who] || who;
          const en = sub.querySelector('.en');
          if (you) { en.innerHTML = `<span class="you">${you}</span>`; en.classList.remove('hide'); sub.classList.remove('off', 'beat'); return; }
          let h = '';
          w.forEach((o, i) => {
            if (range && (i < range[0] || i > range[1])) return;
            const g = gaps.find((x) => i >= x.i[0] && i <= x.i[1]);
            if (g) { if (i === g.i[0]) h += '<span class="gap"></span>'; return; }
            const lw = o.w.toLowerCase().replace(/[.,?!]/g, ''), nx = w[i + 1]?.w.toLowerCase() || '';
            const isS = !FUNC.has(lw), isL = /[bcdfghjklmnpqrstvwxz]$/.test(lw) && /^[aeiou]/.test(nx);
            h += `<span class="w${isS ? ' s' : ''}${isL ? ' lk' : ''}" data-i="${i}">${o.w}</span>`;
          });
          en.innerHTML = h; en.classList.toggle('hide', !show); sub.classList.remove('off', 'beat');
        };
        const paperFade = (to, ms) => paper.animate([{ opacity: +getComputedStyle(paper).opacity }, { opacity: to }], { duration: ms, fill: 'forwards', easing: 'ease-in-out' });

        // ── 一个人一个人地问
        const V = talker();
        let SID = 0, cur = null;
        const ST = { phase: 'book', key: null, pi: 0, ki: 0, done: {} };
        const doneKeys = () => Object.keys(ST.done);
        const enter = async () => {
          const my = ++SID; ST.phase = 'enter'; setHint('');
          fly(ROWIN(), 1.1); sfx.whoosh?.(1.0, 0.25);
          await new Promise((r) => setTimeout(r, 820)); if (my !== SID) return;
          paperFade(1, 380); await new Promise((r) => setTimeout(r, 400)); if (my !== SID) return;
          place = 'scene'; cut(EYE()); mic.setVisible(true); paperFade(0, 650);
          setTimeout(() => { if (my === SID) next(ORDER.find((k) => !ST.done[k]) || 'teng'); }, 700);
        };
        // 下一个人从旁边走到你面前
        const next = (key) => {
          const my = ++SID; stopRec(); mus.stop(0.8); worldFor('folk', 0);
          if (cur && cur !== key) { const o = P[cur]; o.dancing = false; o.pose(o.p.idle); o.xTo = -o.p.from * 2.6; }
          cur = key; const o = P[key]; o.x = o.p.from * 2.6; o.xTo = 0; o.dancing = false; o.pose(o.p.idle);
          ST.key = key; ST.pi = 0; ST.phase = 'walk'; sub.classList.add('off'); q.classList.remove('on');
          setTimeout(() => { if (my === SID) part(my); }, 1500);
        };
        // 这一段：Han 的问句由你来问；别人的就放原录音，到空就停住
        const part = (my) => {
          if (my !== SID) return;
          const p = PEOPLE[ST.key], pt = p.parts[ST.pi];
          if (!pt) return personDone(my);
          const o = P[ST.key];
          if (pt.who === 'han') { ST.phase = 'ask'; o.pose(o.p.idle); render('han', pt.w, { show: true }); askUI(true, { picks: null }); setHint(V.supported ? '按住话筒，用英语问他（或按 → 用 Han 的原声）' : '全班一起问他，然后按 →（会放 Han 的原声）'); return; }
          ST.phase = 'play'; const speaker = P[pt.who]; if (speaker === o) { o.pose('talk'); o.talk = 1; }
          render(pt.who, pt.w, { show: false });
          const k = (pt.keys || []).find((x) => !x.lit);
          if (k) playFrom(ST.resume ?? pt.t0, k.stop, () => freeze(my, pt, k)); else playFrom(ST.resume ?? pt.t0, pt.t1, () => { if (my !== SID) return; o.talk = 0; ST.pi++; ST.resume = null; setTimeout(() => part(my), 300); });
          ST.resume = null;
        };
        // 你问完了（用你的声音或 Han 的原声）
        const asked = (my, viaOrig) => {
          if (my !== SID || ST.phase !== 'ask') return; askUI(false); ST.phase = 'asking';
          const pt = PEOPLE[ST.key].parts[ST.pi];
          const go = () => { ST.pi++; part(my); };
          if (viaOrig) { render('han', pt.w, { show: true }); mic.on = true; playFrom(pt.t0, pt.t1, () => { mic.on = false; go(); }); } else go();
        };
        // 子弹时间：录音停在刚说完那个词，整个走廊凝固，镜头绕着他慢慢转，带空的句子出来
        const freeze = (my, pt, k) => {
          if (my !== SID) return;
          ST.phase = 'freeze'; ST.pt = pt; ST.k = k; frozen = true; R.orbitTo = 0.16 * (Math.random() > 0.5 ? 1 : -1); R.pushTo = 0.12; mus.setMuffle?.(true); sfx.rumble?.(0.5, 0.25);
          render(pt.who, pt.w, { show: true, gaps: (pt.keys || []).filter((x) => !x.lit), range: [0, k.i[1]] });
          setHint('全班说出听到的 · → 亮 · ← 拆');
        };
        const light = () => {
          if (!['freeze', 'open1', 'open2'].includes(ST.phase)) return;
          const my = ++SID; const pt = ST.pt, k = ST.k, o = P[ST.key];
          k.lit = true; frozen = false; R.orbitTo = 0; R.pushTo = 0; mus.setMuffle?.(false); sub.classList.remove('beat'); onTime = null;
          render(pt.who, pt.w, { show: true, gaps: (pt.keys || []).filter((x) => !x.lit), range: [0, k.i[1]] }); sfx.chime?.();
          (ST.written ||= []).push([k.cell, PEOPLE[ST.key].k, k.ans]);
          const allLit = PEOPLE[ST.key].parts.every((x) => (x.keys || []).every((y) => y.lit));
          if (k.no) { o.pose('no'); o.talk = 0; }
          else if (allLit) { worldFor(o.p.genre, 2); mus.play(o.p.genre); mus.duck(true); o.dancing = true; o.pose(o.p.act[0]); o.talk = 0; }
          else worldFor(o.p.genre, 1);
          ST.resume = k.stop; ST.phase = 'play';
          setTimeout(() => { if (my === SID) part(my); }, allLit ? 1600 : 900);
        };
        // 拆：先只重放那一小段（带空），再让重读亮在拍子上、连读一道细弧
        const open = () => {
          if (!['freeze', 'open1', 'open2'].includes(ST.phase)) return;
          const my = ++SID; const pt = ST.pt, k = ST.k; const range = [k.from, k.i[1]]; const t0 = pt.w[k.from].s - 0.06;
          if (ST.phase !== 'open1') { ST.phase = 'open1'; render(pt.who, pt.w, { show: true, gaps: [k], range }); setHint('后排听出来了吗？前排说说哪里连读了 · ← 再拆一层 · → 亮'); frozen = false; playFrom(t0, k.stop, () => { if (my === SID) frozen = true; }); }
          else { ST.phase = 'open2'; render(pt.who, pt.w, { show: true, range }); sub.classList.add('beat'); setHint('重读落在拍子上，连读连成一个音 · → 亮'); const spans = [...sub.querySelectorAll('.w')]; onTime = (t) => { for (const s of spans) { const w = pt.w[+s.dataset.i]; s.classList.toggle('now', t >= w.s - 0.03 && t < w.e); } }; frozen = false; playFrom(t0, k.stop, () => { onTime = null; if (my === SID) frozen = true; }); }
        };
        const personDone = (my) => {
          if (my !== SID) return;
          ST.done[ST.key] = true; ST.phase = 'between';
          const left = ORDER.filter((k) => !ST.done[k]);
          setHint(left.length ? '→ 下一个人' : '→ 四个人都问完了，换他们问你（1d）');
        };
        // ── 1d：他们一起看着你，Clarice 问你，你回答，和你喜欢一样的人接你的话
        const LINEUP = [-1.35, -0.45, 0.45, 1.35];
        const lineup = () => {
          const my = ++SID; stopRec(); mus.stop(0.8); worldFor('folk', 0); ST.phase = 'd1'; cur = null; q.classList.remove('on'); frozen = false; R.orbitTo = 0; R.pushTo = 0; mus.setMuffle?.(false); onTime = null; sub.classList.remove('beat');
          ORDER.forEach((k, i) => { const o = P[k]; o.dancing = false; o.pose(o.p.idle); o.zOff = -1.9; o.x = o.x || LINEUP[i] * 2; o.xTo = LINEUP[i] * 0.78; });          // 四个人退后一点站成一排，都在画面里
          setTimeout(() => { if (my !== SID) return; const c = P.clar; c.pose('talk'); c.talk = 1; render('clar', [{ w: 'What', s: 0, e: 1 }, { w: 'kind', s: 0, e: 1 }, { w: 'of', s: 0, e: 1 }, { w: 'music', s: 0, e: 1 }, { w: 'do', s: 0, e: 1 }, { w: 'you', s: 0, e: 1 }, { w: 'like?', s: 0, e: 1 }]); playClip('q1', () => { if (my !== SID) return; c.talk = 0; c.pose('listen'); q.innerHTML = 'I like music that <span class="gap"></span> .'; q.classList.add('on'); askUI(true, { picks: ['I like music that I can dance to.', 'I like music that tells a story.', 'I like music that has a strong rhythm.', 'I like music that I can sing along to.', 'I like music that has beautiful lyrics.'] }); setHint(V.supported ? '按住话筒，用英语回答他们（老师也可以点学生说的那一句）' : '学生说完，老师点他说的那一句'); }); }, 1700);
        };
        const answered = async (text) => {
          const my = ++SID; askUI(false); q.innerHTML = text.replace(/^I like music that\s*/i, 'I like music that <span style="color:#ffd27a">').replace(/\.?$/, '</span>.'); render('han', [], { you: text });
          const m = MATCH.find(([re]) => re.test(text));
          const key = m ? m[1] : 'clar', o = P[key]; cur = key;
          ORDER.forEach((k) => { P[k].pose(P[k].p.idle); });
          setTimeout(async () => {
            if (my !== SID) return;
            worldFor(o.p.genre, 2); mus.play(o.p.genre); mus.duck(true); o.pose('talk'); o.talk = 1;
            let line = m ? m[3] : 'Oh, interesting! Why do you like it?';
            if (aiReady()) { const r = await chat([{ role: 'system', content: `You are ${PERSONA[key]}, a Chinese middle-school student in an English textbook (Unit 7 Feel the Rhythm). Reply to your classmate in ONE short, simple, friendly English sentence (max 14 words) using words a 9th grader knows, reacting to what they said about music. If they like the same kind as you, say so; otherwise politely say what you prefer using "music that ...".` }, { role: 'user', content: text }]); if (my !== SID) return; if (r) line = r; }
            render(key, line.split(' ').map((w) => ({ w, s: 0, e: 0 })));
            const fin = () => { if (my !== SID) return; o.talk = 0; o.dancing = true; o.pose(o.p.act[0]); askUI(true, { picks: ['I like music that I can dance to.', 'I like music that tells a story.', 'I like music that has a strong rhythm.', 'I like music that I can sing along to.', 'I like music that has beautiful lyrics.'] }); setHint('下一个同学也来说一句 · ↑ 回到书上'); };
            if (m && !aiReady()) playClip(m[2], fin); else speak(line, { female: key === 'clar' || key === 'deb', onEnd: fin });
          }, 500);
        };
        // ── 说话：按住话筒（或按住 V）
        const heard = talk.querySelector('.heard');
        const askUI = (on, { picks } = {}) => {
          talk.classList.toggle('on', on); heard.textContent = '';
          talk.querySelector('.orig').style.display = ST.phase === 'ask' ? '' : 'none';
          talk.querySelector('.hold').style.display = V.supported ? '' : 'none';
          const pk = talk.querySelector('.im-picks'); pk.innerHTML = ''; (picks || []).forEach((s) => { const b = document.createElement('button'); b.textContent = s; b.onclick = () => answered(s); pk.append(b); });
        };
        const holdStart = () => {
          if (!V.supported || !talk.classList.contains('on')) return;
          mic.on = true; talk.querySelector('.hold').classList.add('rec'); heard.textContent = '…';
          V.start({ onInterim: (s) => { heard.textContent = s; }, onEnd: (s) => { mic.on = false; talk.querySelector('.hold').classList.remove('rec'); if (!s) { heard.textContent = '没听清，再说一遍'; return; } heard.textContent = s; if (ST.phase === 'ask') { render('han', [], { you: s }); setTimeout(() => asked(SID, false), 700); } else if (ST.phase === 'd1') answered(s); } });
        };
        const holdEnd = () => { if (V.on) V.stop(); };
        const hb = talk.querySelector('.hold'); hb.addEventListener('pointerdown', holdStart); hb.addEventListener('pointerup', holdEnd); hb.addEventListener('pointerleave', holdEnd);
        talk.querySelector('.orig').onclick = () => { if (ST.phase === 'ask') asked(SID, true); };

        const back = async () => {
          if (place !== 'scene') return;
          const my = ++SID; stopRec(); mus.stop(1.0); sub.classList.add('off'); askUI(false); q.classList.remove('on');
          paperFade(1, 420); await new Promise((r) => setTimeout(r, 440)); if (my !== SID) return;
          place = 'book'; mic.setVisible(false); cut(ROWIN()); paperFade(0, 600); fly(OVER(), 1.4);
          (ST.written || []).forEach(([cell, k, ans], i) => { const r = PG[cell]?.[k]; if (r && !ST['w' + cell + k]) { ST['w' + cell + k] = 1; BK.write('left', r, ans, { delay: 0.5 + i * 0.4 }); } });
          ST.phase = 'book'; setHint('答案写在书上了 · 点书上 1c 那张表，可以再进去');
        };

        // ── 点书上 1c 那张表进门
        const hc = [BK.at('left', 150, 1180, 0.004), BK.at('left', 1260, 1180, 0.004), BK.at('left', 1260, 1560, 0.004), BK.at('left', 150, 1560, 0.004)];
        const hit = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([hc[0], hc[1], hc[2], hc[0], hc[2], hc[3]]), new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })); scene.add(hit);
        const ray = new THREE.Raycaster();
        const onDown = (e) => { if (e.target.closest?.('button')) return; if (ST.phase !== 'book') return; const r = W.canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera); if (ray.intersectObject(hit, false)[0]) enter(); };
        W.canvas.addEventListener('pointerdown', onDown);
        const nextKey = () => {
          if (ST.phase === 'book') enter();
          else if (ST.phase === 'ask') asked(SID, true);
          else if (['freeze', 'open1', 'open2'].includes(ST.phase)) light();
          else if (ST.phase === 'between') { const k = ORDER.find((x) => !ST.done[x]); if (k) next(k); else lineup(); }
        };
        const onKey = (e) => {
          if (e.target?.tagName === 'INPUT') return;
          if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); nextKey(); }
          else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); open(); }
          else if (e.key === 'ArrowUp' || e.key === 'Home') { e.preventDefault(); back(); }
          else if ((e.key === 'v' || e.key === 'V') && !e.repeat) holdStart();
        };
        const onKeyUp = (e) => { if (e.key === 'v' || e.key === 'V') holdEnd(); };
        addEventListener('keydown', onKey); addEventListener('keyup', onKeyUp);
        BK.ready.then(() => { cut(OVER()); setHint('点书上 1c 那张表，或者按 →，走进去'); });
        S.cleanup = () => { removeEventListener('keydown', onKey); removeEventListener('keyup', onKeyUp); W.canvas.removeEventListener('pointerdown', onDown); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); stopRec(); rec.src = ''; clip?.pause(); mus.stop(0); ai.remove(); try { window.speechSynthesis?.cancel(); } catch {} };
        S.enter = enter; S.next = nextKey; S.open = open; S.back = back; S.lineup = lineup; S.answered = answered; S.ST = ST; S.P = P;
        S.state = () => ({ phase: ST.phase, key: ST.key, pi: ST.pi, done: doneKeys() });
      },
      update() {},
      dispose() { gone = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      debug: {
        get S() { return S; },
        get at() { return S.state?.(); },
        qa: [
          { name: '书上', run: () => {}, wait: 2 },
          { name: '走进走廊', run: () => S.enter(), wait: 4 },
          { name: '用原声问滕飞', run: () => S.next(), wait: 6 },
          { name: '拆', run: () => S.open(), wait: 3 },
          { name: '亮', run: () => S.next(), wait: 4 },
          { name: '亮第二个空', run: () => S.next(), wait: 4 },
          { name: '1d', run: () => S.lineup(), wait: 5 },
          { name: '学生回答', run: () => S.answered('I like music that I can dance to.'), wait: 5 },
          { name: '回书上', run: () => S.back(), wait: 3 },
        ],
      },
    };
  },
};
