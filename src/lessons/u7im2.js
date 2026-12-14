// 英语 九年级上册 Unit 7 · Section A 1c 听说 · 方向二“你就是课文里的那个人”（试做，给作者比较用）。
// 点书上 1c 表里的一个名字，你就成了他（她）。走进新年音乐会前的明亮走廊（真的 3D 空间），
// 小记者 Han Lin 拿着话筒走到你面前，用课本原录音问你；话筒伸到你面前的那一刻，子弹时间——走廊凝固，等你开口。
// 你用英语回答（按住说话；填了 API 就交给 API 识别，否则用浏览器识别；都不行老师点学生说的那一句），
// 你说的是哪一种音乐，你身后那扇大窗就对焦成那种音乐的世界；Han 接你的话（原录音里他本来就接了这一句；接了 API 就照你真说的接）。
// O：听书里的那个人原本怎么说，和你说的比一比。Debbie 那一行：先是 Jack 问你，再是 Han 追问。
import * as THREE from 'three';
import { englishWorld } from './kit/englishWorld.js';
import { openBook } from './kit/openBook.js';
import { u7music } from './kit/u7music.js';
import { createSfx } from './kit/sfx.js';
import { assetUrl } from './kit/assetUrl.js';
import { loadTex, projectedRoom, person, talker, chat, aiReady, aiPanel, speak, IM_CSS } from './kit/u7immerse.js';

const IMG = '/english/u7c/';
const MUSIC = '/english/u7a/music/';
const REC = '/audio/yingyu-9s/u7a/local/pep/9s02Unit7SectionA1c.mp3';          // 人教社配套录音 1c（本机不上线）；正式版直接播官网那一份
const PG = {"d1a":[189,1709,680,1753],"d1b":[189,1754,965,1798],"rows":{"tengfei":[1196,1280],"clarice":[1280,1371],"jack":[1371,1465],"debbie":[1465,1555]},"table":[189,1112,1255,1555],"fav":{"tengfei":[366,1215,550,1251],"clarice":[366,1302,550,1339],"jack":[366,1394,550,1431],"debbie":[366,1487,550,1523]},"com":{"tengfei":[972,1215,1156,1251],"jack":[1015,1394,1199,1431],"debbie":[823,1468,1006,1505]},"name":{"tengfei":[200,1216,312,1259],"clarice":[200,1304,297,1346],"jack":[200,1396,265,1438],"debbie":[200,1488,304,1531]},"tick":{"classical":[188,878,222,915],"folk":[544,878,578,915],"pop":[872,878,906,915],"jazz":[188,929,222,965],"rock":[544,929,578,965],"rap":[872,929,906,965]},"pics":[[189,487,534,717],[548,487,892,717],[909,487,1254,717]],"h1a":[189,243,814,287],"h1b":[189,809,1114,853],"h1c":[189,1043,697,1086],"h1d":[189,1643,1041,1687]};
const FIG = {"tengfei_talk": {"w": 411, "h": 489, "waist": 0.5618, "head": [0.4584, 0.1385]}, "tengfei_sway": {"w": 479, "h": 488, "waist": 0.6253, "head": [0.4782, 0.1393]}, "tengfei_listen": {"w": 416, "h": 492, "waist": 0.4976, "head": [0.4701, 0.1375]}, "tengfei_think": {"w": 352, "h": 492, "waist": 0.517, "head": [0.3741, 0.1389]}, "clarice_talk": {"w": 335, "h": 468, "waist": 0.5836, "head": [0.4887, 0.1455]}, "clarice_dance1": {"w": 530, "h": 473, "waist": 0.3698, "head": [0.4294, 0.1691]}, "clarice_dance2": {"w": 477, "h": 480, "waist": 0.4182, "head": [0.5369, 0.1477]}, "clarice_listen": {"w": 454, "h": 476, "waist": 0.5396, "head": [0.4659, 0.1468]}, "jack_talk": {"w": 375, "h": 489, "waist": 0.5733, "head": [0.6004, 0.1403]}, "jack_nod1": {"w": 378, "h": 485, "waist": 0.5728, "head": [0.6024, 0.1456]}, "jack_nod2": {"w": 414, "h": 497, "waist": 0.5237, "head": [0.5265, 0.1442]}, "jack_slump": {"w": 350, "h": 489, "waist": 0.5086, "head": [0.6763, 0.1436]}, "debbie_talk": {"w": 368, "h": 481, "waist": 0.5231, "head": [0.4919, 0.1405]}, "debbie_no": {"w": 377, "h": 479, "waist": 0.5199, "head": [0.4682, 0.1385]}, "debbie_sing": {"w": 440, "h": 479, "waist": 0.4364, "head": [0.3735, 0.1344]}, "debbie_listen": {"w": 374, "h": 485, "waist": 0.5107, "head": [0.4742, 0.1404]}, "han_talk": {"w": 373, "h": 489, "waist": 0.5121, "head": [0.4839, 0.1041]}, "han_listen": {"w": 373, "h": 489, "waist": 0.5107, "head": [0.4853, 0.1041]}};
const W_ = (s, end) => { const w = s.split(' ').map((x) => { const [a, b] = x.split('@'); return { w: a, s: +b }; }); w.forEach((o, i) => { o.e = i < w.length - 1 ? w[i + 1].s : end; }); return w; };
// 每个角色：一轮或两轮。asker 问（原录音），frame 是书上这一行给的说法（提示），orig 是书里这个人原本的回答，react 是问的人接下来那一句
const ROLES = {
  teng: { k: 'tengfei', name: 'Teng Fei', genre: 'folk', turns: [
    { asker: 'han', q: { t0: 8.30, t1: 19.05, w: W_('Hey,@8.36 everyone!@8.74 The@9.56 New@10.06 Year@10.26 School@10.62 Concert@10.80 is@11.26 around@11.48 the@11.74 corner.@11.90 We@12.68 want@13.32 to@13.52 find@13.70 out@13.94 what@14.18 kind@14.44 of@14.74 music@14.90 everyone@15.24 likes.@15.64 How@17.28 about@17.66 you,@17.96 Teng@18.44 Fei?@18.70', 19.05) },
      frame: 'I love traditional music that <span class="gap"></span> …', orig: { t0: 19.25, t1: 25.10, text: 'I love traditional music that tells a story, for example, folk music.' },
      react: { t0: 25.80, t1: 28.05, text: 'Folk music is great.' } },
  ] },
  clar: { k: 'clarice', name: 'Clarice', genre: 'rock', turns: [
    { asker: 'han', q: { t0: 28.45, t1: 30.85, w: W_('What’s@28.52 your@29.24 favourite,@29.46 Clarice?@30.28', 30.85) },
      frame: 'Of course it’s <span class="gap"></span> . I like music that I can <span class="gap"></span> .', orig: { t0: 31.30, t1: 36.16, text: 'Of course it’s rock. I like music that I can dance to.' },
      react: { t0: 36.74, t1: 38.50, text: 'What about you, Jack?', away: true } },
  ] },
  jack: { k: 'jack', name: 'Jack', genre: 'rap', turns: [
    { asker: 'han', q: { t0: 36.74, t1: 38.50, w: W_('What@36.78 about@37.50 you,@37.78 Jack?@38.26', 38.50) },
      frame: 'Well, I need something that has a strong <span class="gap"></span> , like <span class="gap"></span> .', orig: { t0: 39.02, t1: 44.00, text: 'Well, I need something that has a strong rhythm, like rap.' }, react: null },
  ] },
  deb: { k: 'debbie', name: 'Debbie', genre: 'pop', turns: [
    { asker: 'jack', q: { t0: 44.80, t1: 46.52, w: W_('Wouldn’t@44.84 you@45.60 agree,@45.74 Debbie?@46.30', 46.52) },
      frame: 'Hmm … I’m not that into <span class="gap"></span> .', orig: { t0: 47.30, t1: 49.84, text: 'Hmm … I’m not that into rap.' }, react: null, no: true },
    { asker: 'han', q: { t0: 50.24, t1: 52.90, w: W_('Then@50.28 what@50.86 kind@51.10 of@51.40 music@51.60 do@51.94 you@52.26 like?@52.50', 52.90) },
      frame: 'I prefer music that I can <span class="gap"></span> , so it’s <span class="gap"></span> for me.', orig: { t0: 52.88, t1: 58.42, text: 'I prefer music that I can sing along to, so it’s pop for me.' }, react: null },
  ] },
};
const ORDER = ['teng', 'clar', 'jack', 'deb'];
const GENRES = [[/stor|folk|tradition/i, 'folk', 'Folk music'], [/danc|rock/i, 'rock', 'Rock'], [/rhythm|rap|beat/i, 'rap', 'Rap'], [/sing|pop|along/i, 'pop', 'Pop']];
const PICKS = {
  teng: ['I love traditional music that tells a story, for example, folk music.', 'I like music that I can dance to.', 'I need music that has a strong rhythm.', 'I prefer music that I can sing along to.'],
  clar: ['Of course it’s rock. I like music that I can dance to.', 'I love traditional music that tells a story.', 'I need music that has a strong rhythm.', 'I prefer music that I can sing along to.'],
  jack: ['Well, I need something that has a strong rhythm, like rap.', 'I like music that I can dance to.', 'I love traditional music that tells a story.', 'I prefer music that I can sing along to.'],
  deb0: ['Hmm … I’m not that into rap.', 'Yes, I agree! I love rap.'],
  deb1: ['I prefer music that I can sing along to, so it’s pop for me.', 'I like music that I can dance to.', 'I love traditional music that tells a story.'],
};

const CSS = IM_CSS + `
.im2-q{position:absolute;left:50%;top:12vh;transform:translateX(-50%);z-index:4;pointer-events:none;text-align:center;font:600 clamp(24px,2.4vw,40px)/1.3 Georgia,serif;color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.6);transition:opacity .5s;opacity:0;width:max-content;max-width:84vw}
.im2-q.on{opacity:1}
.im2-q .gap{display:inline-block;min-width:3.6em;height:.16em;vertical-align:.12em;margin:0 .2em;border-radius:3px;background:linear-gradient(90deg,rgba(255,206,120,.2),rgba(255,206,120,.95),rgba(255,206,120,.2));box-shadow:0 0 16px rgba(255,190,110,.9)}
.im2-you{position:absolute;left:24px;top:56px;z-index:5;font:600 14px/1.4 "PingFang SC",sans-serif;color:#fff;background:rgba(30,60,120,.55);border:1px solid rgba(170,210,255,.5);padding:6px 12px;border-radius:16px;opacity:0;transition:opacity .4s}
.im2-you.on{opacity:1}
`;

export default {
  id: 'u7im2',
  fig: 'Section A 1c',
  title: 'Feel the Rhythm：你就是课文里的那个人（方向二）',
  flow: 'explore',
  ask: 'What do you like about music?',
  need: '你就是课文里的那个人，话筒伸到你面前。',
  conclusion: { crops: [{ page: 70, rect: [60, 360, 470, 570] }], quote: 'I like music that I can dance to.', src: '课本 · Unit 7 Section A' },

  create() {
    const group = new THREE.Group();
    let W = null, style = null, gone = false;
    const S = {};
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7 Feel the Rhythm', title: 'What do you like about music? · Section A 1c（方向二：你就是课文里的那个人）', unit: '', director: false, exposure: 1.05, bloom: { strength: 0.12, radius: 0.4, threshold: 0.95 }, vignette: 0.16 });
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

        // ── 门：课本第 62 页；点 1c 表里的一个名字，你就是他（她）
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
        const ROWIN = (key) => { const r = PG.rows[ROLES[key].k]; return bookView([190, r[0] + 6, 560, r[1] - 6], { fill: 0.9, el: 80 }); };

        // ── 现场：明亮的走廊，真的 3D 空间
        const X0 = 80;
        const room = projectedRoom(scene, { tex: loadTex(IMG + 'cl/corridor.webp'), eye: new V3(X0, 1.12, 0), fov: 50, box: { w: 4.5, h: 2.61, d: 5 } });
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
        const focusOn = (genre, k) => { if (genre) worldMat.uniforms.uB.value = WORLD[genre]; FZ.blurTo = [1, 0.5, 0][k]; FZ.mixTo = [0, 0.6, 1][k]; };
        const dn = 170, dpos = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) dpos.set([X0 - 2 + Math.random() * 2.6, 0.3 + Math.random() * 2.2, -0.3 - Math.random() * 3.6], i * 3);
        const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
        const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,245,230,.5)'); r.addColorStop(1, 'rgba(255,245,230,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const beamTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,248,230,.55)'); g.addColorStop(1, 'rgba(255,248,230,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); const h = x.getImageData(0, 0, 64, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 64; i++) { const k = (j * 64 + i) * 4 + 3, u = Math.abs(i / 63 - 0.5) * 2; h.data[k] *= Math.max(0, 1 - u * u); } x.putImageData(h, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        for (const [bz, bw] of [[-1.6, 0.9], [-3.1, 0.8]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(bw, 3.4), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); b.position.set(X0 - 1.2, 1.3, bz); b.rotation.set(0, Math.PI / 2, -0.62); scene.add(b); }
        const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ map: dotTex, color: 0xfff1d8, size: 0.03, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })); dust.frustumCulled = false; scene.add(dust);

        // 问你的人：小记者 Han Lin（拿着话筒对着你）；Debbie 那一行，Jack 先问
        const LT = { amb: [0.9, 0.88, 0.86], key: [0.42, 0.4, 0.36], dir: [-0.6, 0.45, 0.65] };
        const han = person({ base: IMG + 'ch/', names: ['talk', 'listen'], fig: FIG, key: 'han', H: 0.86, relief: 0.1, light: LT }); han.pose('listen'); scene.add(han.group);
        const jack = person({ base: IMG + 'ch/', names: ['talk', 'nod1', 'slump'], fig: FIG, key: 'jack', H: 0.86, relief: 0.1, light: LT }); jack.pose('talk'); scene.add(jack.group);
        const FRONT = new V3(X0, 0.92, -1.0);
        const W2 = { han: { o: han, x: 2.6, xTo: 2.6, dx: 0 }, jack: { o: jack, x: -2.6, xTo: -2.6, dx: -0.22 } };
        const EYE = () => ({ tgt: new V3(X0, 1.5, -1.0), pos: new V3(X0, 1.55, 0.35) });

        // ── 镜头
        const R = { pos: new V3(0, 3, 3), tgt: new V3(), from: null, t0: 0, dur: 1, to: null, orbit: 0, orbitTo: 0, push: 0, pushTo: 0 };
        const fly = (v, dur = 1.6) => { R.from = { pos: R.pos.clone(), tgt: R.tgt.clone() }; R.to = v; R.t0 = now(); R.dur = dur * 1000; };
        const cut = (v) => { R.from = null; R.to = v; R.pos.copy(v.pos); R.tgt.copy(v.tgt); };
        let place = 'book', frozen = false;
        W.tick((dt, t) => {
          if (R.to) { if (R.from) { const k = clamp01((now() - R.t0) / R.dur), e = ease(k); R.pos.lerpVectors(R.from.pos, R.to.pos, e); R.tgt.lerpVectors(R.from.tgt, R.to.tgt, e); if (k >= 1) R.from = null; } else { R.pos.copy(R.to.pos); R.tgt.copy(R.to.tgt); } }
          R.orbit += (R.orbitTo - R.orbit) * Math.min(1, dt * 0.55); R.push += (R.pushTo - R.push) * Math.min(1, dt * 0.6);
          const off = R.pos.clone().sub(R.tgt).applyAxisAngle(new V3(0, 1, 0), R.orbit).multiplyScalar(1 - R.push);
          const drift = place === 'scene' && !frozen ? new V3(Math.sin(t * 0.21) * 0.02, Math.sin(t * 0.17) * 0.01, 0) : new V3();
          camera.position.copy(R.tgt).add(off).add(drift); camera.lookAt(R.tgt);
          { const sTo = frozen ? 0.22 : 1, su = room.mat.uniforms.uSat; su.value += (sTo - su.value) * Math.min(1, dt * (frozen ? 6 : 3)); worldMat.uniforms.uSat.value = su.value; W.lens.uniforms.uVig.value += ((frozen ? 0.5 : 0.16) - W.lens.uniforms.uVig.value) * Math.min(1, dt * 4); }
          for (const w of Object.values(W2)) { if (!frozen) w.x += (w.xTo - w.x) * Math.min(1, dt * 1.9); w.o.group.position.set(FRONT.x + w.x + w.dx, FRONT.y + (Math.abs(w.xTo - w.x) > 0.03 && !frozen ? Math.abs(Math.sin(t * 7)) * 0.015 : 0), FRONT.z + Math.abs(w.x) * 0.25 + (w.dx ? 0.15 : 0)); w.o.group.visible = Math.abs(w.x) < 2.55; w.o.frozen = frozen; w.o.update(frozen ? 0 : dt); }
          FZ.blur += (FZ.blurTo - FZ.blur) * Math.min(1, dt * 7); FZ.mix += (FZ.mixTo - FZ.mix) * Math.min(1, dt * 7); worldMat.uniforms.uBlur.value = FZ.blur; worldMat.uniforms.uMix.value = FZ.mix;
          if (!frozen) { const a = dust.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * 0.04; let x = a.getX(i) + dt * 0.03; if (y > 2.5) y = 0.3; if (x > X0 + 0.6) x = X0 - 2; a.setXY(i, x, y); } a.needsUpdate = true; }
        });

        // ── 原录音
        const rec = new Audio(assetUrl(REC)); rec.preload = 'auto'; rec.preservesPitch = true; rec.webkitPreservesPitch = true;
        let stopAt = null, onStop = null, fake = null;
        const playFrom = (t0, t1, done) => { stopAt = t1; onStop = done; fake = null; try { rec.currentTime = t0; } catch {} rec.play().catch(() => { fake = { t: t0 }; }); };
        W.tick((dt) => { if (fake) fake.t += dt; const tt = fake ? fake.t : rec.currentTime; if (stopAt != null && tt >= stopAt) { rec.pause(); const f = onStop; stopAt = null; onStop = null; fake = null; f?.(); } });
        const stopRec = () => { rec.pause(); stopAt = null; onStop = null; fake = null; };

        // ── 屏幕上的字
        const sub = el('im-sub off', '<div class="who"></div><div class="en"></div>');
        const hint = el('im-hint');
        const q = el('im2-q');
        const you = el('im2-you');
        const talk = el('im-talk', '<div class="heard"></div><div class="im-picks"></div><button class="hold">按住说话（V）</button><button class="orig">听书里的人怎么说（O）</button>');
        const paper = el('im-paper');
        el('im-credit', '录音：人教社配套录音（本机，只用来对时间）· 音乐：Kevin MacLeod、Mseq、魏钰卿等（见 CREDITS）· 人物和场景：AI 生成 · 方向二 试做');
        const ai = aiPanel(root);
        const setHint = (s) => { hint.textContent = s; };
        const line = (who, text, cls = '') => { sub.querySelector('.who').textContent = who; const en = sub.querySelector('.en'); en.innerHTML = cls ? `<span class="${cls}">${text}</span>` : text; en.classList.remove('hide'); sub.classList.remove('off'); };
        const paperFade = (to, ms) => paper.animate([{ opacity: +getComputedStyle(paper).opacity }, { opacity: to }], { duration: ms, fill: 'forwards', easing: 'ease-in-out' });

        // ── 进门、被问、开口、被接话
        const V = talker();
        let SID = 0;
        const ST = { phase: 'book', role: null, ti: 0, said: {} };
        const asker = (t) => (t.asker === 'jack' ? W2.jack : W2.han);
        const enter = async (key) => {
          const my = ++SID; ST.role = key; ST.ti = 0; ST.phase = 'enter'; setHint('');
          fly(ROWIN(key), 1.1); sfx.whoosh?.(1.0, 0.25);
          await new Promise((r) => setTimeout(r, 820)); if (my !== SID) return;
          paperFade(1, 380); await new Promise((r) => setTimeout(r, 400)); if (my !== SID) return;
          place = 'scene'; cut(EYE()); focusOn(null, 0); mus.stop(0.3); paperFade(0, 650);
          you.textContent = `你现在是 ${ROLES[key].name}`; you.classList.add('on');
          setTimeout(() => { if (my === SID) turn(my); }, 600);
        };
        const turn = (my) => {
          if (my !== SID) return;
          const role = ROLES[ST.role], t = role.turns[ST.ti];
          if (!t) return roleDone(my);
          const A = asker(t), other = A === W2.han ? W2.jack : W2.han;
          other.xTo = other === W2.jack ? -2.6 : 2.6;
          A.xTo = 0; A.o.pose('listen'); ST.phase = 'walk';
          setTimeout(() => {
            if (my !== SID) return;
            ST.phase = 'asked'; A.o.pose('talk'); A.o.talk = 1;
            line(t.asker === 'jack' ? 'Jack' : 'Han Lin', t.q.w.map((o) => o.w).join(' '));
            playFrom(t.q.t0, t.q.t1, () => { if (my !== SID) return; A.o.talk = 0; freeze(my, t); });
          }, 1400);
        };
        // 话筒伸到你面前：子弹时间，走廊凝固，书上这一行给的说法出现在上面
        const freeze = (my, t) => {
          if (my !== SID) return;
          ST.phase = 'answer'; frozen = true; R.orbitTo = 0.1; R.pushTo = 0.1; sfx.rumble?.(0.4, 0.2);
          q.innerHTML = t.frame; q.classList.add('on');
          const pk = ST.role === 'deb' ? PICKS['deb' + ST.ti] : PICKS[ST.role];
          talkUI(true, pk);
          setHint(V.supported ? '按住说话，用英语回答（老师也可以点学生说的那一句）' : '学生回答以后，老师点他说的那一句 · O 听书里的人怎么说');
        };
        // 你回答了：你说的是哪一种音乐，身后那扇窗就对焦成那种音乐的世界；问你的人接你的话
        const answered = async (text) => {
          if (ST.phase !== 'answer') return;
          const my = ++SID; const role = ROLES[ST.role], t = role.turns[ST.ti]; ST.phase = 'react';
          talkUI(false); q.classList.remove('on'); frozen = false; R.orbitTo = 0; R.pushTo = 0;
          line(`你（${role.name}）`, text, 'you'); (ST.said[ST.role] ||= []).push(text);
          const g = GENRES.find(([re]) => re.test(text)), isNo = /not|n’t|don’t|isn’t/i.test(text) && /rap/i.test(text);
          if (g && !isNo) { focusOn(g[1], 2); mus.play(g[1]); mus.duck(true); } else if (isNo) { focusOn('rap', 1); }
          const A = asker(t);
          await new Promise((r) => setTimeout(r, 1500)); if (my !== SID) return;
          let reply = null;
          if (aiReady()) reply = await chat([{ role: 'system', content: `You are ${t.asker === 'jack' ? 'Jack, an energetic boy who loves rap' : 'Han Lin, the friendly student reporter interviewing classmates about music for the New Year School Concert'} in a Chinese 9th-grade English textbook (Unit 7 Feel the Rhythm). The student you are talking to plays ${role.name}. Reply to what they just said in ONE short, simple, friendly English sentence (max 14 words), reacting naturally to the kind of music they mentioned. Use words a 9th grader knows.` }, { role: 'user', content: text }]);
          if (my !== SID) return;
          const matchesBook = g && g[1] === role.genre && !isNo || (t.no && isNo);
          const finish = () => { if (my !== SID) return; A.o.talk = 0; A.o.pose('listen'); if (t.react?.away) A.xTo = -2.6; ST.ti++; setTimeout(() => turn(my), t.react?.away ? 1200 : 600); };
          A.o.pose('talk'); A.o.talk = 1;
          if (reply) { line(t.asker === 'jack' ? 'Jack' : 'Han Lin', reply); speak(reply, { onEnd: finish }); }
          else if (t.react && matchesBook) { line('Han Lin', t.react.text); playFrom(t.react.t0, t.react.t1, finish); }
          else if (g && !isNo) { const r2 = `${g[2]}? Cool!`; line(t.asker === 'jack' ? 'Jack' : 'Han Lin', r2); speak(r2, { onEnd: finish }); }
          else { const r2 = isNo ? 'Oh, OK.' : 'I see!'; line(t.asker === 'jack' ? 'Jack' : 'Han Lin', r2); speak(r2, { onEnd: finish }); }
        };
        // O：书里的那个人原本怎么说（和你说的比一比）
        const original = () => {
          if (place !== 'scene') return;
          const role = ROLES[ST.role], t = role.turns[Math.min(ST.ti, role.turns.length - 1)];
          line(`书里的 ${role.name}`, t.orig.text, 'k'); mus.duck(true);
          playFrom(t.orig.t0, t.orig.t1, () => {});
        };
        const roleDone = (my) => {
          if (my !== SID) return;
          ST.phase = 'done'; W2.han.xTo = 2.6; W2.jack.xTo = -2.6;
          setHint('O 听书里的人怎么说 · ↑ 回到书上，再选一个人当');
        };
        const heard = talk.querySelector('.heard');
        const talkUI = (on, picks) => {
          talk.classList.toggle('on', on); heard.textContent = '';
          talk.querySelector('.hold').style.display = V.supported ? '' : 'none';
          const pk = talk.querySelector('.im-picks'); pk.innerHTML = ''; (on ? picks || [] : []).forEach((s) => { const b = document.createElement('button'); b.textContent = s; b.onclick = () => answered(s); pk.append(b); });
        };
        const holdStart = () => {
          if (!V.supported || ST.phase !== 'answer') return;
          talk.querySelector('.hold').classList.add('rec'); heard.textContent = '…';
          V.start({ onInterim: (s) => { heard.textContent = s; }, onFinal: (s) => { talk.querySelector('.hold').classList.remove('rec'); if (!s) { heard.textContent = '没听清，再说一遍'; return; } heard.textContent = s; setTimeout(() => answered(s), 500); } });
        };
        const holdEnd = () => { if (V.on) V.stop(); };
        const hb = talk.querySelector('.hold'); hb.addEventListener('pointerdown', holdStart); hb.addEventListener('pointerup', holdEnd); hb.addEventListener('pointerleave', holdEnd);
        talk.querySelector('.orig').onclick = () => original();

        const back = async () => {
          if (place !== 'scene') return;
          const my = ++SID; stopRec(); mus.stop(1.0); sub.classList.add('off'); talkUI(false); q.classList.remove('on'); you.classList.remove('on'); frozen = false;
          paperFade(1, 420); await new Promise((r) => setTimeout(r, 440)); if (my !== SID) return;
          place = 'book'; cut(ROWIN(ST.role)); paperFade(0, 600); fly(OVER(), 1.4);
          W2.han.x = W2.han.xTo = 2.6; W2.jack.x = W2.jack.xTo = -2.6;
          const k = ROLES[ST.role].k; if (ST.said[ST.role] && !ST['w' + k]) { ST['w' + k] = 1; const g = GENRES.find(([re]) => re.test(ST.said[ST.role].join(' '))); if (g) BK.write('left', PG.fav[k], g[1] === 'folk' ? 'folk' : g[1], { delay: 0.6 }); }
          ST.phase = 'book'; setHint('点书上 1c 表里的另一个名字，换一个人当');
        };

        // ── 点书上 1c 表里的一行：你就是他（她）
        const hits = ORDER.map((key) => { const r = PG.rows[ROLES[key].k]; const a = BK.at('left', 150, r[0], 0.004), b = BK.at('left', 1260, r[0], 0.004), c = BK.at('left', 1260, r[1], 0.004), d = BK.at('left', 150, r[1], 0.004); const m = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([a, b, c, a, c, d]), new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })); m.userData.key = key; scene.add(m); return m; });
        const ray = new THREE.Raycaster();
        const onDown = (e) => { if (e.target.closest?.('button')) return; if (ST.phase !== 'book') return; const r = W.canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera); const h = ray.intersectObjects(hits, false)[0]; if (h) enter(h.object.userData.key); };
        W.canvas.addEventListener('pointerdown', onDown);
        const nextKey = () => { if (ST.phase === 'book') enter(ORDER.find((k) => !ST.said[k]) || 'teng'); else if (ST.phase === 'answer') { const pk = ST.role === 'deb' ? PICKS['deb' + ST.ti] : PICKS[ST.role]; answered(pk[0]); } };
        const onKey = (e) => {
          if (e.target?.tagName === 'INPUT') return;
          if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); nextKey(); }
          else if (e.key === 'ArrowUp' || e.key === 'Home') { e.preventDefault(); back(); }
          else if (e.key === 'o' || e.key === 'O') original();
          else if ((e.key === 'v' || e.key === 'V') && !e.repeat) holdStart();
        };
        const onKeyUp = (e) => { if (e.key === 'v' || e.key === 'V') holdEnd(); };
        addEventListener('keydown', onKey); addEventListener('keyup', onKeyUp);
        BK.ready.then(() => { cut(OVER()); setHint('点书上 1c 表里的一个名字，你就是他（她）'); });
        S.cleanup = () => { removeEventListener('keydown', onKey); removeEventListener('keyup', onKeyUp); W.canvas.removeEventListener('pointerdown', onDown); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); stopRec(); rec.src = ''; mus.stop(0); ai.remove(); try { window.speechSynthesis?.cancel(); } catch {} };
        S.enter = enter; S.answered = answered; S.original = original; S.back = back; S.next = nextKey; S.ST = ST;
        S.state = () => ({ phase: ST.phase, role: ST.role, ti: ST.ti });
      },
      update() {},
      dispose() { gone = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      debug: {
        get S() { return S; },
        get at() { return S.state?.(); },
        qa: [
          { name: '书上', run: () => {}, wait: 2 },
          { name: '当滕飞', run: () => S.enter('teng'), wait: 16 },
          { name: '回答', run: () => S.answered('I love traditional music that tells a story, for example, folk music.'), wait: 6 },
          { name: '听书里的滕飞', run: () => S.original(), wait: 6 },
          { name: '回书上', run: () => S.back(), wait: 3 },
        ],
      },
    };
  },
};
