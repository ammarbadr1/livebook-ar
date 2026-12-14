// 英语 九年级上册 Unit 7 · Section A 1c 听说 · “听懂了，课本才活起来”（试做，给作者比较用）。
// 课本第 62 页摊在台灯下的书桌上，1c 表格里点了名的四个同学从书页上站起来（腰以下融进纸里）。
// 点书上的一行（或者按 →），放课本的原录音（人教社官网的配套录音；本机这一份只用来对时间）。
// 书上的空在录音里出现的那一刻，时间停住：全班说出听到的——
//   老师按 →“亮”：答案写进表格，这一块世界亮起来，而且不再熄灭；一行一行亮下去，这一页就一块一块活过来；
//   老师按 ←“拆”：停在那一秒拆开看——第一下只重放那一小段、只出带空的句子（后排把词抓出来，前排说哪里连读了）；
//   第二下重读的音节随原声亮在拍子上、连读处一道细弧，G 把从句从先行词上拔开。
// 两种看法（create({ stage })）：'book' 镜头一直在书页上方，世界长在书上；'face' 镜头俯冲到纸面高度和他面对面，书页是脚下的地面。
import * as THREE from 'three';
import { englishWorld } from './kit/englishWorld.js';
import { openBook } from './kit/openBook.js';
import { u7music } from './kit/u7music.js';
import { createSfx } from './kit/sfx.js';
import { assetUrl } from './kit/assetUrl.js';

const IMG = '/english/u7c/';
const MUSIC = '/english/u7a/music/';
const REC = '/audio/yingyu-9s/u7a/local/pep/9s02Unit7SectionA1c.mp3';          // 人教社配套录音 1c（本机不上线）；正式版直接播官网那一份
const PG = {"d1a":[189,1709,680,1753],"d1b":[189,1754,965,1798],"rows":{"tengfei":[1196,1280],"clarice":[1280,1371],"jack":[1371,1465],"debbie":[1465,1555]},"table":[189,1112,1255,1555],"fav":{"tengfei":[366,1215,550,1251],"clarice":[366,1302,550,1339],"jack":[366,1394,550,1431],"debbie":[366,1487,550,1523]},"com":{"tengfei":[972,1215,1156,1251],"jack":[1015,1394,1199,1431],"debbie":[823,1468,1006,1505]},"name":{"tengfei":[200,1216,312,1259],"clarice":[200,1304,297,1346],"jack":[200,1396,265,1438],"debbie":[200,1488,304,1531]},"tick":{"classical":[188,878,222,915],"folk":[544,878,578,915],"pop":[872,878,906,915],"jazz":[188,929,222,965],"rock":[544,929,578,965],"rap":[872,929,906,965]},"pics":[[189,487,534,717],[548,487,892,717],[909,487,1254,717]],"h1a":[189,243,814,287],"h1b":[189,809,1114,853],"h1c":[189,1043,697,1086],"h1d":[189,1643,1041,1687]};
const FIG = {"tengfei_talk":{"w":411,"h":489,"waist":0.5618,"head":[0.4584,0.1385]},"tengfei_sway":{"w":479,"h":488,"waist":0.6253,"head":[0.4782,0.1393]},"tengfei_listen":{"w":416,"h":492,"waist":0.4976,"head":[0.4701,0.1375]},"tengfei_think":{"w":352,"h":492,"waist":0.517,"head":[0.3741,0.1389]},"clarice_talk":{"w":335,"h":468,"waist":0.5836,"head":[0.4887,0.1455]},"clarice_dance1":{"w":530,"h":473,"waist":0.3698,"head":[0.4294,0.1691]},"clarice_dance2":{"w":477,"h":480,"waist":0.4182,"head":[0.5369,0.1477]},"clarice_listen":{"w":454,"h":476,"waist":0.5396,"head":[0.4659,0.1468]},"jack_talk":{"w":375,"h":489,"waist":0.5733,"head":[0.6004,0.1403]},"jack_nod1":{"w":378,"h":485,"waist":0.5728,"head":[0.6024,0.1456]},"jack_nod2":{"w":414,"h":497,"waist":0.5237,"head":[0.5265,0.1442]},"jack_slump":{"w":350,"h":489,"waist":0.5086,"head":[0.6763,0.1436]},"debbie_talk":{"w":368,"h":481,"waist":0.5231,"head":[0.4919,0.1405]},"debbie_no":{"w":377,"h":479,"waist":0.5199,"head":[0.4682,0.1385]},"debbie_sing":{"w":440,"h":479,"waist":0.4364,"head":[0.3735,0.1344]},"debbie_listen":{"w":374,"h":485,"waist":0.5107,"head":[0.4742,0.1404]}};

// 原录音（1c）里每个词的起点，秒；一行一个人：先是问他的那一句，再是他的回答
// blank：1c 表格里要填的那个词（i 是词的序号范围），stop 是听完这个词停住的时刻，chunk 是“拆”的时候重放的那一小段
// stress 重读的词，links 连读的两个词，clause 定语从句（head 是先行词）
const ROWS = {
  teng: { parts: [
    { who: 'han', words: 'How@17.28 about@17.66 you,@17.96 Teng@18.44 Fei?@18.70', end: 19.05 },
    { who: 'teng', words: 'I@19.30 love@19.96 traditional@20.28 music@20.78 that@21.20 tells@21.48 a@21.78 story,@21.92 for@22.76 example,@23.40 folk@24.44 music.@24.68', end: 25.10,
      blanks: [{ i: [5, 7], ans: 'tells a story', cell: 'com', stop: 22.42, chunk: [20.70, 22.42] }, { i: [10, 10], ans: 'folk', cell: 'fav', stop: 25.10, chunk: [22.70, 25.10] }],
      stress: [1, 2, 3, 5, 7, 9, 10, 11], links: [[5, 6], [8, 9]], clause: { head: 3, span: [4, 7] } },
  ] },
  clar: { parts: [
    { who: 'han', words: 'Folk@25.86 music@26.62 is@27.00 great.@27.50 What’s@28.52 your@29.24 favourite,@29.46 Clarice?@30.28', end: 30.85 },
    { who: 'clar', words: 'Of@31.36 course@31.86 it’s@32.34 rock.@32.70 I@33.62 like@34.26 music@34.60 that@35.02 I@35.30 can@35.40 dance@35.54 to.@35.92', end: 36.16,
      blanks: [{ i: [3, 3], ans: 'rock', cell: 'fav', stop: 33.30, chunk: [31.30, 33.30] }],
      stress: [1, 3, 5, 6, 10], links: [[7, 8]], clause: { head: 6, span: [7, 11] } },
  ] },
  jack: { parts: [
    { who: 'han', words: 'What@36.78 about@37.50 you,@37.78 Jack?@38.26', end: 38.50 },
    { who: 'jack', words: 'Well,@39.06 I@39.84 need@40.24 something@40.54 that@40.92 has@41.18 a@41.38 strong@41.54 rhythm,@42.06 like@42.98 rap.@43.52', end: 44.00,
      blanks: [{ i: [8, 8], ans: 'rhythm', cell: 'com', stop: 42.56, chunk: [40.45, 42.56] }, { i: [10, 10], ans: 'rap', cell: 'fav', stop: 44.00, chunk: [42.90, 44.00] }],
      stress: [2, 3, 7, 8, 10], links: [[5, 6]], clause: { head: 3, span: [4, 8] } },
  ] },
  deb: { parts: [
    { who: 'jack', words: 'Wouldn’t@44.84 you@45.60 agree,@45.74 Debbie?@46.30', end: 46.52 },
    { who: 'deb', words: 'Hmm …@47.36 I’m@48.22 not@48.60 that@48.80 into@49.10 rap.@49.38', end: 49.84,
      blanks: [{ i: [5, 5], ans: 'rap', cell: 'com', stop: 49.84, chunk: [48.15, 49.84], no: true }],
      stress: [2, 4, 5], links: [[3, 4]] },
    { who: 'han', words: 'Then@50.28 what@50.86 kind@51.10 of@51.40 music@51.60 do@51.94 you@52.26 like?@52.50', end: 52.90 },
    { who: 'deb', words: 'I@52.92 prefer@53.82 music@54.20 that@54.74 I@55.16 can@55.36 sing@55.58 along@55.90 to,@56.16 so@56.76 it’s@57.18 pop@57.44 for@57.86 me.@58.10', end: 58.42,
      blanks: [{ i: [11, 11], ans: 'pop', cell: 'fav', stop: 58.42, chunk: [56.70, 58.42] }],
      stress: [1, 2, 6, 7, 11, 13], links: [[3, 4], [6, 7]], clause: { head: 2, span: [3, 8] } },
  ] },
};
for (const r of Object.values(ROWS)) for (const p of r.parts) {
  p.w = p.words.split(' ').map((x) => { const [w, s] = x.split('@'); return { w, s: +s }; });
  p.w.forEach((o, i) => { o.e = i < p.w.length - 1 ? p.w[i + 1].s : p.end; });
  p.t0 = p.w[0].s - 0.05;
}
const WHO = { han: 'Han Lin', teng: 'Teng Fei', clar: 'Clarice', jack: 'Jack', deb: 'Debbie' };
const PEOPLE = {
  teng: { k: 'tengfei', genre: 'folk', col: 0xffc47a, idle: 'listen', poses: ['talk', 'sway', 'listen'], act: ['sway'] },
  clar: { k: 'clarice', genre: 'rock', col: 0xff7a3a, idle: 'listen', poses: ['talk', 'dance1', 'dance2', 'listen'], act: ['dance1', 'dance2'] },
  jack: { k: 'jack', genre: 'rap', col: 0x46d6ff, idle: 'talk', poses: ['talk', 'nod1', 'nod2'], act: ['nod1', 'nod2'] },
  deb: { k: 'debbie', genre: 'pop', col: 0xff8fb0, idle: 'listen', poses: ['talk', 'no', 'sing', 'listen'], act: ['sing'] },
};
const ORDER = ['teng', 'clar', 'jack', 'deb'];

const CSS = `
.l-sub{position:absolute;left:0;right:0;bottom:0;z-index:4;pointer-events:none;padding:15vh 8vw 7vh;text-align:center;background:linear-gradient(to top,rgba(6,5,4,.95) 0%,rgba(6,5,4,.8) 34%,rgba(6,5,4,0) 100%);transition:opacity .45s}
.l-sub.off{opacity:0}
.l-sub .who{font:600 clamp(12px,1vw,15px)/1.4 "PingFang SC",sans-serif;letter-spacing:.14em;color:rgba(255,220,170,.82);text-transform:uppercase;margin-bottom:8px}
.l-sub .en{font:400 clamp(22px,2vw,34px)/1.55 Georgia,serif;color:#fff;text-shadow:0 1px 12px rgba(0,0,0,.8);min-height:1.55em}
.l-sub .en.hide .w,.l-sub .en.hide .gap{opacity:0}
.l-sub .w{display:inline-block;margin:0 .13em;transition:color .12s,transform .12s,opacity .3s;position:relative}
.l-sub .w.k{color:#ffcf7a}
.l-sub.beat .w{color:rgba(255,255,255,.5);transform:scale(.9)}
.l-sub.beat .w.s{color:rgba(255,255,255,.88)}
.l-sub.beat .w.now{color:#fff}
.l-sub.beat .w.s.now{color:#ffd27a;transform:scale(1.22) translateY(-.06em);text-shadow:0 0 18px rgba(255,200,110,.9)}
.l-sub .w.lk::after{content:"";position:absolute;right:-.42em;bottom:-.22em;width:.7em;height:.34em;border:2px solid rgba(150,205,255,0);border-top:0;border-radius:0 0 .5em .5em;transition:border-color .3s}
.l-sub.beat .w.lk::after{border-color:rgba(150,205,255,.9)}
.l-sub .gap{display:inline-block;min-width:3.6em;height:.18em;margin:0 .2em;vertical-align:.12em;border-radius:3px;background:linear-gradient(90deg,rgba(255,206,120,.15),rgba(255,206,120,.95),rgba(255,206,120,.15));box-shadow:0 0 14px rgba(255,190,110,.9)}
.l-sub .cl{display:inline-block;transition:transform .5s cubic-bezier(.3,1.4,.5,1),opacity .4s;border-bottom:2px solid rgba(170,205,255,0)}
.l-sub.rcon .cl{border-bottom-color:rgba(170,205,255,.6)}
.l-sub .cl.up{transform:translateY(-1.15em) scale(.92);opacity:.85}
.l-sub .cl.up::before{content:"";position:absolute;left:-.3em;bottom:-.9em;width:1px;height:.9em;background:rgba(170,205,255,.7)}
.l-hint{position:absolute;left:50%;bottom:2.4vh;transform:translateX(-50%);z-index:5;font:500 13px/1 "PingFang SC",sans-serif;color:rgba(255,236,210,.55);letter-spacing:.06em;pointer-events:none;white-space:nowrap}
.l-act{position:absolute;left:50%;bottom:calc(7vh + 4.2em);transform:translateX(-50%);z-index:6;display:flex;gap:14px;opacity:0;pointer-events:none;transition:opacity .3s}
.l-act.on{opacity:1;pointer-events:auto}
.l-act button{border:1px solid rgba(255,214,150,.35);background:rgba(20,15,10,.55);color:#ffe2b0;font:600 15px/1 "PingFang SC",sans-serif;padding:10px 22px;border-radius:22px;cursor:pointer}
.l-act button:hover{background:rgba(60,42,22,.75)}
.l-wipe{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 55%,rgba(20,26,40,0) 20%,rgba(4,5,8,.75) 100%);transition:opacity .5s}
.l-wipe.on{opacity:1}
.l-credit{position:absolute;left:24px;bottom:8px;z-index:5;font:11px "PingFang SC",sans-serif;color:rgba(255,255,255,.3);pointer-events:none}
`;

export default {
  id: 'u7lit',
  fig: 'Section A 1c',
  title: 'Feel the Rhythm：听懂了，课本才活起来',
  flow: 'explore',
  ask: 'What do you like about music?',
  need: '听懂了，课本才活起来。',
  conclusion: { crops: [{ page: 70, rect: [60, 360, 470, 570] }], quote: 'I like music that I can dance to.', src: '课本 · Unit 7 Section A' },

  create(opts = {}) {
    const STAGE = opts.stage === 'face' ? 'face' : 'book';
    const group = new THREE.Group();
    let W = null, style = null, gone = false;
    const S = {};
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7 Feel the Rhythm', title: `What do you like about music? · Section A 1c（${STAGE === 'face' ? '面对面' : '立在书上'}）`, unit: '', director: false, exposure: 1.0, bloom: { strength: 0.16, radius: 0.45, threshold: 0.93 }, vignette: 0.42 });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, scene, root } = W;
        const V3 = THREE.Vector3;
        const now = () => performance.now();
        const clamp01 = (x) => Math.min(1, Math.max(0, x));
        const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
        scene.background = new THREE.Color(0x050403);
        camera.near = 0.01; camera.far = 200; camera.fov = 30; camera.updateProjectionMatrix();
        const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; root.append(e); return e; };
        const sfx = createSfx();
        const ac = sfx.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const mus = u7music(ac, ac.destination, { rec: {
          rock: { url: assetUrl(MUSIC + 'rock.m4a'), bpm: 129.0, beat0: 0.081 },
          rap: { url: assetUrl(MUSIC + 'rap.m4a'), bpm: 80.0, beat0: 0.708 },
          pop: { url: assetUrl(MUSIC + 'pop.m4a'), bpm: 99.95, beat0: 0.557 },
          folk: { url: assetUrl(MUSIC + 'folk.m4a'), bpm: 100, beat0: 0 },
        } });
        const wakeAudio = () => { sfx.resume(); if (ac.state === 'suspended') ac.resume(); }; addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);

        // ── 课本：第 62–63 页摊在台灯下的书桌上
        const BK = openBook(W, { left: '/books/yingyu-9s/hi/070.jpg', right: '/books/yingyu-9s/hi/071.jpg', pageH: 2.6 });
        scene.add(BK.group);
        const hemi = new THREE.HemisphereLight(0xffe6c4, 0x120c08, 0.45); scene.add(hemi);
        const lamp = new THREE.SpotLight(0xffd29a, 26, 0, 0.62, 0.7, 1.6); lamp.position.set(-1.6, 3.6, 1.0); lamp.target.position.set(-0.9, 0, 0.2); scene.add(lamp, lamp.target);
        const LAMP0 = { i: 26, h: 0.45 };
        const bookView = (r, { fill = 0.9, el = 62, side = 'left' } = {}) => {
          const c = BK.center(side, r), wW = ((r[2] - r[0]) / BK.imgW) * BK.pageW, hW = ((r[3] - r[1]) / BK.imgH) * BK.pageH;
          const tf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), e = THREE.MathUtils.degToRad(el);
          const d = Math.max(wW / fill / (2 * tf * camera.aspect), (hW * Math.sin(e)) / fill / (2 * tf));
          return { tgt: c, pos: c.clone().add(new V3(0, Math.sin(e) * d, Math.cos(e) * d)) };
        };

        // ── 镜头：飞过去或者直接切过去；停住时慢慢绕一点
        const R = { pos: new V3(0, 3, 3), tgt: new V3(), from: null, t0: 0, dur: 1, to: null, orbit: 0, orbitTo: 0, push: 0, pushTo: 0 };
        const fly = (v, dur = 1.6) => { R.from = { pos: R.pos.clone(), tgt: R.tgt.clone() }; R.to = v; R.t0 = now(); R.dur = dur * 1000; };
        const cut = (v) => { R.from = null; R.to = v; R.pos.copy(v.pos); R.tgt.copy(v.tgt); };
        W.tick((dt) => {
          if (R.to) {
            if (R.from) { const k = clamp01((now() - R.t0) / R.dur), e = ease(k); R.pos.lerpVectors(R.from.pos, R.to.pos, e); R.tgt.lerpVectors(R.from.tgt, R.to.tgt, e); if (k >= 1) R.from = null; }
            else { R.pos.copy(R.to.pos); R.tgt.copy(R.to.tgt); }
          }
          R.orbit += (R.orbitTo - R.orbit) * Math.min(1, dt * 0.5); R.push += (R.pushTo - R.push) * Math.min(1, dt * 0.6);
          const off = R.pos.clone().sub(R.tgt).applyAxisAngle(new V3(0, 1, 0), R.orbit).multiplyScalar(1 - R.push);
          camera.position.copy(R.tgt).add(off); camera.lookAt(R.tgt);
        });

        // ── 人：重新打光的手绘半身图，从书页上站起来（腰以下融进纸里）
        const loadTex = (url, srgb = true) => { const t = new THREE.TextureLoader().load(assetUrl(url)); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; return t; };
        const normalFrom = (tex) => new Promise((done) => {
          const run = () => {
            const img = tex.image, w = 192, h = Math.round((192 * img.height) / img.width), c = document.createElement('canvas'); c.width = w; c.height = h;
            const x = c.getContext('2d', { willReadFrequently: true }); x.filter = 'blur(6px)'; x.drawImage(img, 0, 0, w, h); x.filter = 'none';
            const d = x.getImageData(0, 0, w, h).data, o = x.createImageData(w, h), a = (i, j) => d[(Math.min(h - 1, Math.max(0, j)) * w + Math.min(w - 1, Math.max(0, i))) * 4 + 3] / 255;
            for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
              const nx = (a(i - 1, j) - a(i + 1, j)) * 2.6, ny = (a(i, j + 1) - a(i, j - 1)) * 2.6, l = Math.hypot(nx, ny, 1), k = (j * w + i) * 4;
              o.data[k] = ((nx / l) * 0.5 + 0.5) * 255; o.data[k + 1] = ((ny / l) * 0.5 + 0.5) * 255; o.data[k + 2] = ((1 / l) * 0.5 + 0.5) * 255; o.data[k + 3] = 255;
            }
            x.putImageData(o, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; done(t);
          };
          if (tex.image?.width) run(); else { const iv = setInterval(() => { if (tex.image?.width) { clearInterval(iv); run(); } }, 60); }
        });
        const personMat = (tex) => {
          const m = new THREE.ShaderMaterial({
            uniforms: { map: { value: tex }, nmap: { value: null }, uAmb: { value: new THREE.Color(0.62, 0.6, 0.6) }, uKey: { value: new THREE.Color(0.95, 0.9, 0.82) }, uKeyDir: { value: new V3(-0.45, 0.55, 0.75).normalize() }, uRim: { value: new THREE.Color(0, 0, 0) }, uSpot: { value: 0 }, uSpotC: { value: new THREE.Vector2(0.5, 0.85) } },
            transparent: true, depthWrite: false,
            vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
            fragmentShader: `uniform sampler2D map; uniform sampler2D nmap; uniform vec3 uAmb; uniform vec3 uKey; uniform vec3 uKeyDir; uniform vec3 uRim; uniform float uSpot; uniform vec2 uSpotC; varying vec2 vUv;
              void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.5) discard;
                vec3 n = texture2D(nmap, vUv).xyz * 2.0 - 1.0; n = normalize(n + vec3(0.0, 0.0, 0.0001));
                float nl = max(dot(n, uKeyDir), 0.0) * 0.6 + 0.4;
                float sp = 1.0 - smoothstep(0.12, 0.3, distance(vec2(vUv.x, vUv.y * 1.35), vec2(uSpotC.x, uSpotC.y * 1.35)));
                vec3 lit = uAmb + uKey * nl * mix(1.0, sp, uSpot);
                float edge = pow(clamp(1.0 - n.z, 0.0, 1.0), 1.6);
                vec3 col = c.rgb * lit + uRim * edge * 0.55;
                float waist = smoothstep(0.03, 0.26, vUv.y);
                gl_FragColor = vec4(col, waist); }`,
          });
          normalFrom(tex).then((n) => { m.uniforms.nmap.value = n; });
          return m;
        };
        const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,240,220,.5)'); r.addColorStop(1, 'rgba(255,240,220,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const beamTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.6, 'rgba(255,255,255,.25)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); const h = x.getImageData(0, 0, 64, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 64; i++) { const k = (j * 64 + i) * 4 + 3, u = Math.abs(i / 63 - 0.5) * 2; h.data[k] *= Math.max(0, 1 - u * u); } x.putImageData(h, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const softMask = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 70, 18, 64, 70, 70); g.addColorStop(0, '#fff'); g.addColorStop(0.65, '#bbb'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t; })();          // 小世界四边柔和地淡出
        const PLATE = { folk: loadTex(IMG + 'pl/folk.webp'), rock: loadTex(IMG + 'pl/rock.webp'), rap: loadTex(IMG + 'pl/rap.webp'), pop: loadTex(IMG + 'pl/pop.webp') };

        const HB = 0.27;          // 书上的人（腰到头顶）的高度
        const P = {};
        ORDER.forEach((key) => {
          const p = PEOPLE[key], row = PG.rows[p.k], g = new THREE.Group();
          const base = BK.at('left', 268, row[1] - 8, 0); g.position.copy(base); scene.add(g);          // 站在他自己的名字那一格上：书上的名字站起来变成了人
          const kpx = HB / FIG[`${p.k}_talk`].h, poses = {};
          for (const name of p.poses) {
            const f = FIG[`${p.k}_${name}`]; if (!f) continue;
            const w = f.w * kpx, h = f.h * kpx, mat = personMat(loadTex(`${IMG}ch/${p.k}_${name}.webp`));
            mat.uniforms.uSpotC.value.set(f.head[0], 1 - f.head[1]);
            const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set((0.5 - f.waist) * w, h / 2 - 0.012, 0); m.visible = false; m.renderOrder = 4; g.add(m); poses[name] = m;
          }
          // 他脚下纸面上的一圈影子和光
          const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.12), new THREE.MeshBasicMaterial({ map: dotTex, color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.set(0.03, 0.002, 0.03); g.add(shadow);
          const pool = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.26), new THREE.MeshBasicMaterial({ map: dotTex, color: p.col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); pool.rotation.x = -Math.PI / 2; pool.position.set(0.0, 0.003, 0.03); g.add(pool);
          // 'book'：亮了以后，他身后从书页上立起一小片他那种音乐的世界（像书上的一个小舞台），不再熄灭
          const card = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.24), new THREE.MeshBasicMaterial({ map: PLATE[p.genre], alphaMap: softMask, transparent: true, opacity: 0, depthWrite: false })); card.geometry.translate(0, 0.12, 0); card.position.set(0.0, 0, -0.05); card.scale.y = 0.001; card.renderOrder = 2; g.add(card);
          // 亮了以后从这一行升起的音符一样的光点
          const n = 40, pos = new Float32Array(n * 3), seed = []; for (let k = 0; k < n; k++) { seed.push(Math.random()); pos.set([(Math.random() - 0.5) * 0.4, Math.random() * 0.4, (Math.random() - 0.5) * 0.08], k * 3); }
          const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          const motes = new THREE.Points(dg, new THREE.PointsMaterial({ map: dotTex, color: p.col, size: 0.022, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); motes.frustumCulled = false; g.add(motes);
          P[key] = { key, p, g, poses, cur: null, shadow, pool, card, motes, seed, lit: 0, full: false, beat: 0, act: false, cardA: 0, poolA: 0, glow: 0, up: 0, upTo: 0, yaw: 0 };
          pose(P[key], p.idle);
        });
        function pose(o, name) { if (!o.poses[name]) name = o.poses.talk ? 'talk' : Object.keys(o.poses)[0]; if (o.cur === name) return; for (const [k, m] of Object.entries(o.poses)) m.visible = k === name; o.cur = name; }
        // 'face'：俯冲到他面前时，他身后、书页那头升起来的那片世界（地平线是书页）
        const horizon = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 3.04), new THREE.MeshBasicMaterial({ map: PLATE.folk, transparent: true, opacity: 0, depthWrite: false, fog: false })); horizon.renderOrder = -1; scene.add(horizon);
        const hz = { a: 0, aTo: 0, y: 0, yTo: 0 };
        // 停住时那一束顶光和浮尘
        const spot = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 1.0), new THREE.MeshBasicMaterial({ map: beamTex, color: 0xeef2ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); spot.geometry.translate(0, -0.5, 0); scene.add(spot);
        const dn = 70, dpos = new Float32Array(dn * 3); for (let k = 0; k < dn; k++) dpos.set([(Math.random() - 0.5) * 0.36, Math.random() * 0.5, (Math.random() - 0.5) * 0.25], k * 3);
        const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
        const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ map: dotTex, color: 0xffe6c8, size: 0.012, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); dust.frustumCulled = false; scene.add(dust);

        // ── 每帧：人的呼吸、拍子、亮过的世界、停住的光
        let focus = null, frozen = false, look = 'page';          // look：page 整页 / listen 听 / freeze 停住
        mus.onBeat((i) => { for (const o of Object.values(P)) if (o.act && o.full && (o === focus || look === 'page')) { o.beat = 1; pose(o, o.p.act[i % o.p.act.length]); } });
        const camYaw = (o) => Math.atan2(camera.position.x - o.g.position.x, camera.position.z - o.g.position.z);
        W.tick((dt, t) => {
          for (const o of Object.values(P)) {
            o.upTo = o === focus || (o.lit > 0 && look === 'page') ? 1 : 0;          // 被点到的人从名字里站起来；听懂过的人一直站在书上（听某一个人的时候，书上只留他一个站着，别人先坐回名字里）
            o.up += (o.upTo - o.up) * Math.min(1, dt * (o.upTo ? 2.6 : 3.5));
            const e = ease(clamp01(o.up)), sc = look === 'page' ? 0.84 : 1; o.g.scale.set(sc, Math.max(0.001, e) * sc, sc); o.g.visible = o.up > 0.01;
            const yTo = look !== 'page' && (o === focus || o.lit > 0) ? camYaw(o) : 0;          // 被点到的人转过来面向你；书上站着的其他人也看着这边（不侧成一条线）
            o.yaw += (yTo - o.yaw) * Math.min(1, dt * 3); o.g.rotation.y = o.yaw;
          }
          const dim = look === 'freeze' ? 1 : 0;
          lamp.intensity += ((dim ? 6 : LAMP0.i) - lamp.intensity) * Math.min(1, dt * 4); hemi.intensity += ((dim ? 0.14 : LAMP0.h) - hemi.intensity) * Math.min(1, dt * 4);
          for (const o of Object.values(P)) {
            const breathe = 1 + Math.sin(t * 1.7 + o.g.position.x * 9) * 0.006 + o.beat * 0.03; o.beat *= Math.exp(-dt * 6);
            for (const m of Object.values(o.poses)) {
              m.scale.y = breathe;
              const u = m.material.uniforms, hot = look === 'freeze' && o === focus;
              u.uSpot.value += ((hot ? 1 : 0) - u.uSpot.value) * Math.min(1, dt * 5);
              u.uAmb.value.lerp(new THREE.Color().setRGB(...(look === 'freeze' ? (o === focus ? [0.12, 0.12, 0.15] : [0.06, 0.06, 0.07]) : [0.62, 0.6, 0.6])), Math.min(1, dt * 4));
              u.uRim.value.lerp(new THREE.Color(o.full ? o.p.col : 0x000000).multiplyScalar(o.full ? 0.5 + 0.4 * o.beat : 0), Math.min(1, dt * 3));
            }
            o.cardA += (((STAGE === 'book' && o.full) ? 1 : 0) - o.cardA) * Math.min(1, dt * 2.2); o.card.material.opacity = o.cardA * 0.96 * (look === 'freeze' ? 0.25 : 1); o.card.scale.y = Math.max(0.001, ease(o.cardA));
            o.poolA += ((o.full ? 0.55 : o.lit ? 0.25 : 0) - o.poolA) * Math.min(1, dt * 2); o.pool.material.opacity = o.poolA * (0.8 + 0.4 * o.beat) * (look === 'freeze' && o !== focus ? 0.2 : 1);
            o.motes.material.opacity = (o.full ? 0.75 : o.lit ? 0.35 : 0) * (look === 'freeze' ? 0.15 : 1);
            if (look === 'page' && o.full) { o.idleT = (o.idleT || 0) + dt; if (o.idleT > 1.15) { o.idleT = 0; o.ai = ((o.ai || 0) + 1) % o.p.act.length; pose(o, o.p.act[o.ai]); o.beat = 0.5; } }
            if (o.lit) { const a = o.motes.geometry.attributes.position; for (let k = 0; k < a.count; k++) { let y = a.getY(k) + dt * (0.03 + 0.05 * o.seed[k]); if (y > 0.42) y = 0; a.setY(k, y); } a.needsUpdate = true; }
          }
          hz.a += (hz.aTo - hz.a) * Math.min(1, dt * 1.6); hz.y += (hz.yTo - hz.y) * Math.min(1, dt * 1.3); horizon.material.opacity = hz.a * (look === 'freeze' ? 0.08 : 1);
          if (focus) { const fp = focus.g.position, dx = fp.x - camera.position.x, dz = fp.z - camera.position.z, dl = Math.hypot(dx, dz) || 1; horizon.position.set(fp.x + (dx / dl) * 2.6, fp.y - 0.9 + hz.y * 1.55, fp.z + (dz / dl) * 2.6); horizon.lookAt(camera.position.x, horizon.position.y, camera.position.z); }
          spot.material.opacity += ((look === 'freeze' ? 0.55 : 0) - spot.material.opacity) * Math.min(1, dt * 5);
          dust.material.opacity += ((look === 'freeze' ? 0.8 : look === 'listen' ? 0.18 : 0) - dust.material.opacity) * Math.min(1, dt * 4);
          if (focus) { const fp = focus.g.position; spot.position.set(fp.x + 0.02, fp.y + 0.62, fp.z + 0.01); dust.position.set(fp.x + 0.02, fp.y, fp.z + 0.04); spot.lookAt(camera.position.x, spot.position.y, camera.position.z); }
          if (!frozen) { const a = dust.geometry.attributes.position; for (let k = 0; k < a.count; k++) { let y = a.getY(k) + dt * 0.03; if (y > 0.5) y = 0; a.setY(k, y); } a.needsUpdate = true; }
          W.lens.uniforms.uVig.value += ((look === 'freeze' ? 0.72 : 0.42) - W.lens.uniforms.uVig.value) * Math.min(1, dt * 4);
        });

        // ── 原录音：放一段，到点停住；停住的时候时间也停住
        const rec = new Audio(assetUrl(REC)); rec.preload = 'auto'; rec.preservesPitch = true; rec.mozPreservesPitch = true; rec.webkitPreservesPitch = true;
        let stopAt = null, onStop = null, slow = false;
        const playFrom = (t0, t1, done, rate = 1) => { stopAt = t1; onStop = done; rec.playbackRate = rate; try { rec.currentTime = t0; } catch {} rec.play().catch(() => { fake = { t: t0, t1, rate }; }); };
        let fake = null;          // 放不出声（自动测试、没有导入录音）时，按时间走
        const recTime = () => (fake ? fake.t : rec.currentTime);
        W.tick((dt) => {
          if (fake) { fake.t += dt * fake.rate; }
          if (stopAt != null && recTime() >= stopAt) { rec.pause(); const f = onStop; stopAt = null; onStop = null; fake = null; f?.(); }
          onTime?.(recTime());
        });
        let onTime = null;
        const stopRec = () => { rec.pause(); stopAt = null; onStop = null; fake = null; onTime = null; };

        // ── 字幕：我们自己排，词一个一个是 span；先听后看
        const sub = el('l-sub off', '<div class="who"></div><div class="en"></div>');
        const hint = el('l-hint');
        const act = el('l-act', '<button class="la">亮（→）</button><button class="lc">拆（←）</button>');
        const wipe = el('l-wipe');
        el('l-credit', '录音：人教社配套录音（本机，只用来对时间）· 音乐：Kevin MacLeod、Mseq 等（见 CREDITS）· 人物：AI 生成 · 试做');
        const renderLine = (part, { gaps = [], show = true, range = null } = {}) => {
          sub.querySelector('.who').textContent = WHO[part.who];
          const en = sub.querySelector('.en'); const cl = part.clause;
          let h = '';
          part.w.forEach((o, i) => {
            if (range && (i < range[0] || i > range[1])) return;
            const inGap = gaps.find((b) => i >= b.i[0] && i <= b.i[1]);
            if (cl && i === cl.span[0]) h += '<span class="cl">';
            if (inGap) { if (i === inGap.i[0]) h += '<span class="gap"></span>'; }
            else { const isK = part.blanks?.some((b) => b.done && i >= b.i[0] && i <= b.i[1]); h += `<span class="w${part.stress?.includes(i) ? ' s' : ''}${part.links?.some((l) => l[0] === i) ? ' lk' : ''}${isK ? ' k' : ''}" data-i="${i}">${o.w}</span>`; }
            if (cl && i === cl.span[1]) h += '</span>';
          });
          en.innerHTML = h; en.classList.toggle('hide', !show); sub.classList.remove('off', 'beat', 'rcon');
        };
        const hideSub = () => sub.classList.add('off');
        const setHint = (s) => { hint.textContent = s; };

        // ── 一行一个人的状态：在听哪一段、停在哪个空
        const ST = { key: null, pi: 0, bi: 0, phase: 'page' };          // phase：page / play / freeze / open1 / open2 / done
        let SID = 0;
        const OVER = () => bookView([110, 1000, 1330, 1640], { fill: 0.97, el: 54 });
        const rowView = (key) => {
          const o = P[key], row = PG.rows[o.p.k];
          if (STAGE === 'face') { const tgt = o.g.position.clone().add(new V3(0, HB * 0.58, 0)); return { tgt, pos: tgt.clone().add(new V3(0.92, 0.05, 0.1)) }; }          // 贴着纸面，从他这一行的右边看过去：脚下是写着答案的那几格
          const tgt = o.g.position.clone().add(new V3(0.42, HB * 0.35, 0.0)); return { tgt, pos: tgt.clone().add(new V3(0.22, 0.98, 1.25)) };          // 从书页前方稍偏右看这一行和站起来的他（书页基本正着读）
        };
        const blanksOf = (key) => ROWS[key].parts.flatMap((p) => p.blanks || []);
        const unlit = () => ORDER.filter((k) => blanksOf(k).some((b) => !b.done));

        const toPage = () => {
          SID++; stopRec(); ST.key = null; ST.phase = 'page'; focus = null; look = 'page'; frozen = false; R.orbitTo = 0; R.pushTo = 0; hz.aTo = 0; hz.yTo = 0;
          hideSub(); act.classList.remove('on'); wipe.classList.remove('on'); mus.stop(0.8);
          for (const o of Object.values(P)) { o.act = o.full; if (!o.full) pose(o, o.p.idle); }
          fly(OVER(), 1.5);
          const left = unlit();
          setHint(left.length ? '点书上的一行，或者按 →，从下一个人开始听' : '这一页都被你们听懂了');
        };
        const enterRow = (key) => {
          const my = ++SID; stopRec(); ST.key = key; ST.pi = 0; ST.phase = 'play'; focus = P[key]; look = 'listen'; frozen = false;
          for (const o of Object.values(P)) if (o !== focus) { o.act = false; if (!o.full) pose(o, o.p.idle); }
          if (STAGE === 'face') { horizon.material.map = PLATE[focus.p.genre]; horizon.material.needsUpdate = true; hz.aTo = focus.full ? 1 : 0; hz.yTo = focus.full ? 1 : 0; }
          if (focus.full) { mus.play(focus.p.genre); mus.duck(true); focus.act = true; } else mus.stop(0.6);
          fly(rowView(key), STAGE === 'face' ? 1.7 : 1.3);
          setHint('在听');
          setTimeout(() => { if (my === SID) playPart(my); }, STAGE === 'face' ? 1500 : 1000);
        };
        // 放这一行的第 pi 段；有空的段落，放到空就停住
        const playPart = (my) => {
          if (my !== SID) return;
          const parts = ROWS[ST.key].parts, part = parts[ST.pi];
          if (!part) return rowDone(my);
          const speaker = P[part.who];
          if (speaker && speaker === focus) { focus.act = false; focus.noHold = false; pose(focus, 'talk'); }
          else if (focus && !focus.full && !focus.noHold) pose(focus, focus.p.idle);
          renderLine(part, { gaps: (part.blanks || []).filter((b) => !b.done), show: false });
          const next = (part.blanks || []).find((b) => !b.done);
          const from = ST.resume ?? part.t0; ST.resume = null;
          if (next) { ST.phase = 'play'; playFrom(from, next.stop, () => freeze(my, part, next)); }
          else playFrom(from, part.end, () => { if (my !== SID) return; ST.pi++; setTimeout(() => playPart(my), 260); });
        };
        // 时间停住：录音停在刚听完那个词，镜头慢慢绕，顶光一束，带空的句子出来
        const freeze = (my, part, b) => {
          if (my !== SID) return;
          ST.phase = 'freeze'; ST.part = part; ST.blank = b; look = 'freeze'; frozen = true; R.orbitTo = STAGE === 'face' ? 0.1 : 0.08; R.pushTo = 0.05; mus.setMuffle?.(true); sfx.rumble?.(0.5, 0.25);
          renderLine(part, { gaps: (part.blanks || []).filter((x) => !x.done), show: true, range: [0, b.i[1]] });
          act.classList.add('on'); setHint('全班说出你们听到的 · → 亮 · ← 拆');
        };
        // 亮：答案写进表格，这一块世界亮起来、不再熄灭；录音接着往下放
        const light = () => {
          const my = SID, o = focus, b = ST.blank, part = ST.part; if (!b) return;
          b.done = true; act.classList.remove('on'); look = 'listen'; frozen = false; R.orbitTo = 0; R.pushTo = 0; mus.setMuffle?.(false);
          BK.write('left', PG[b.cell][o.p.k], b.ans, { delay: 0.1 });
          renderLine(part, { gaps: (part.blanks || []).filter((x) => !x.done), show: true, range: [0, b.i[1]] });
          sub.classList.add('rcon');
          o.lit++;
          const all = blanksOf(o.key).every((x) => x.done);
          if (b.no) { pose(o, 'no'); o.noHold = true; sfx.hit?.(0.3); }
          if (all && !o.full) {
            o.full = true; o.act = true; mus.play(o.p.genre); mus.duck(true); sfx.swell?.(0.8, 0.35);
            if (STAGE === 'face') { horizon.material.map = PLATE[o.p.genre]; horizon.material.needsUpdate = true; hz.aTo = 1; hz.yTo = 1; }
          } else if (!b.no) { sfx.chime?.(); }
          ST.phase = 'play'; ST.blank = null; ST.resume = b.stop;
          setTimeout(() => { if (my === SID) playPart(my); }, all ? 2200 : 1200);
        };
        // 拆：第一下只重放那一小段（带空）；第二下重读亮在拍子上、连读一道细弧
        const open = () => {
          const my = SID, part = ST.part, b = ST.blank; if (!b) return;
          const rangeIdx = [part.w.findIndex((o) => o.s >= b.chunk[0] - 0.02), b.i[1]];
          if (ST.phase === 'freeze' || ST.phase === 'open2') {
            ST.phase = 'open1'; renderLine(part, { gaps: [b], show: true, range: rangeIdx });
            setHint('后排听出来了吗？前排说说哪里连读了 · ← 再拆一层 · → 亮 · S 慢放');
            playFrom(b.chunk[0], b.stop, () => {}, slow ? 0.72 : 1);
          } else if (ST.phase === 'open1') {
            ST.phase = 'open2'; renderLine(part, { gaps: [], show: true, range: rangeIdx }); sub.classList.add('beat');
            setHint('重读落在拍子上，连读连成一个音 · → 亮 · ← 再听一遍 · S 慢放 · G 拔开从句');
            const spans = [...sub.querySelectorAll('.w')];
            onTime = (t) => { for (const s of spans) { const i = +s.dataset.i, w = part.w[i]; s.classList.toggle('now', t >= w.s - 0.03 && t < w.e); } };
            playFrom(b.chunk[0], b.stop, () => { onTime = null; for (const s of spans) s.classList.remove('now'); }, slow ? 0.72 : 1);
          }
        };
        const rowDone = (my) => {
          if (my !== SID) return;
          ST.phase = 'done'; look = 'listen';
          const o = focus; if (o) { o.act = o.full; if (!o.full) pose(o, o.p.idle); }
          setHint(unlit().length ? '→ 下一个人 · ↑ 回到整页 · R 再听一遍' : '四个人都听懂了 · ↑ 回到整页看看这一页');
        };
        const pullClause = () => { const c = sub.querySelector('.cl'); if (c) c.classList.toggle('up'); };

        // ── 点书上的一行：在页面上放四块看不见的板，射线点中哪一行就进哪一行
        const hits = ORDER.map((key) => {
          const row = PG.rows[PEOPLE[key].k];
          const a = BK.at('left', 20, row[0], 0.004), b2 = BK.at('left', 1260, row[0], 0.004), c = BK.at('left', 1260, row[1], 0.004), d = BK.at('left', 20, row[1], 0.004);
          const geo = new THREE.BufferGeometry().setFromPoints([a, b2, c, a, c, d]);
          const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })); m.userData.key = key; scene.add(m); return m;
        });
        const ray = new THREE.Raycaster();
        const onDown = (e) => {
          if (e.target.closest?.('button')) return;
          const r = W.canvas.getBoundingClientRect(); const v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
          ray.setFromCamera(v, camera);
          const h = ray.intersectObjects([...hits, ...Object.values(P).flatMap((o) => Object.values(o.poses))], false)[0];
          if (!h) return;
          let key = h.object.userData.key; if (!key) key = Object.values(P).find((o) => Object.values(o.poses).includes(h.object))?.key;
          if (key && (ST.phase === 'page' || ST.phase === 'done' || key !== ST.key)) enterRow(key);
        };
        W.canvas.addEventListener('pointerdown', onDown);
        act.querySelector('.la').onclick = () => light();
        act.querySelector('.lc').onclick = () => open();

        // ── 键：→ / 空格 / PageDown = 亮 或往下；← / PageUp = 拆；↑ 回整页（Esc 是关掉这一页）；R 再听；S 慢放；G 拔开从句
        const next = () => {
          if (ST.phase === 'page') { const k = unlit()[0] || ORDER[0]; enterRow(k); }
          else if (ST.phase === 'freeze' || ST.phase === 'open1' || ST.phase === 'open2') light();
          else if (ST.phase === 'done') { const k = unlit()[0]; if (k) enterRow(k); else toPage(); }
        };
        const prev = () => { if (ST.phase === 'freeze' || ST.phase === 'open1' || ST.phase === 'open2') open(); };
        const onKey = (e) => {
          if (e.target?.tagName === 'INPUT') return;
          if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
          else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
          else if (e.key === 'ArrowUp' || e.key === 'Home') { e.preventDefault(); toPage(); }
          else if (e.key === 'r' || e.key === 'R') { if (ST.key) enterRow(ST.key); }
          else if (e.key === 's' || e.key === 'S') { slow = !slow; setHint(slow ? '慢放（声调不变）' : '原速'); }
          else if (e.key === 'g' || e.key === 'G') pullClause();
        };
        addEventListener('keydown', onKey);

        BK.ready.then(() => { cut(OVER()); toPage(); });
        S.cleanup = () => { removeEventListener('keydown', onKey); W.canvas.removeEventListener('pointerdown', onDown); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); stopRec(); rec.src = ''; mus.stop(0); };
        S.next = next; S.prev = prev; S.toPage = toPage; S.enterRow = enterRow; S.ST = ST; S.P = P; S.R = R; S.BK = BK; S.rec = rec;
        S.allLit = () => { for (const k of ORDER) { const o = P[k]; for (const b of blanksOf(k)) if (!b.done) { b.done = true; o.lit++; BK.write('left', PG[b.cell][o.p.k], b.ans); } o.full = true; } toPage(); };          // 只给截图和质检用：一下子全部听懂
        S.state = () => ({ phase: ST.phase, key: ST.key, lit: ORDER.map((k) => P[k].lit) });
      },
      update() {},
      dispose() { gone = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      debug: {
        get S() { return S; },
        get at() { return S.state?.(); },
        qa: [
          { name: '整页', run: () => {}, wait: 2 },
          { name: '点滕飞那一行', run: () => S.enterRow('teng'), wait: 9 },
          { name: '拆一下', run: () => S.prev(), wait: 3 },
          { name: '再拆一层', run: () => S.prev(), wait: 3 },
          { name: '亮', run: () => S.next(), wait: 5 },
          { name: '亮第二个空', run: () => S.next(), wait: 4 },
          { name: '回整页', run: () => S.toPage(), wait: 2 },
        ],
      },
    };
  },
};
