// 英语 九年级上册 Unit 7 · Section A 1c ·“听清楚了，世界就清楚了”（试做：滕飞这十秒，证明这条法则）。
// 课本第 62 页端正地铺在明亮的桌上；点滕飞那一行（或按 →），镜头推进那一行，纸面化开成明亮的学校走廊，
// 滕飞走到你面前，放课本原录音（人教社配套录音，本机只用来对时间）。走廊尽头那扇大窗外，是一片明亮的虚焦。
//   第一遍：只凭耳朵听，窗外不动，屏幕上只有名字。
//   →“亮”：原声再走一遍，窗外跟着词一档一档对焦——traditional music 收成暖金、that tells a story 合焦、folk music 锐利，民乐响起。
//   G（或点字幕里的 that tells a story）“减”：原声跳过这四个词，只剩 I love traditional music.，窗外当场退回虚焦；再按一下放回去，重新对焦。
//   ←“拆”：没听清，停在那一秒拆开（先重放那一小段、只出带空的句子；再亮出重读和连读）。
//   ↑：回到书上，答案写进表格（Esc 是关这一页）。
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

// 原录音里的词（起点，秒）：Han 的问句、滕飞的回答
const HAN = { who: 'han', words: 'How@17.28 about@17.66 you,@17.96 Teng@18.44 Fei?@18.70', end: 19.05 };
const TENG = { who: 'teng', words: 'I@19.30 love@19.96 traditional@20.28 music@20.78 that@21.20 tells@21.48 a@21.78 story,@21.92 for@22.76 example,@23.40 folk@24.44 music.@24.68', end: 25.10,
  stress: [1, 2, 3, 5, 7, 9, 10, 11], links: [[5, 6], [8, 9]], clause: [4, 7], gaps: [[5, 7], [10, 10]] };
for (const p of [HAN, TENG]) { p.w = p.words.split(' ').map((x) => { const [w, s] = x.split('@'); return { w, s: +s }; }); p.w.forEach((o, i) => { o.e = i < p.w.length - 1 ? p.w[i + 1].s : p.end; }); }
// 对焦的档：每一档在哪个词落地时到（词尾 + 0.1 秒以内），焦外多虚、世界混进来多少
const FOCUS = [
  { at: null, blur: 1.0, mix: 0.0 },          // 没听懂：明亮的虚焦散景
  { at: 21.20, blur: 0.55, mix: 0.55 },          // traditional music：收成暖金，隐约有山
  { at: 22.32, blur: 0.12, mix: 1.0 },          // that tells a story：合焦
  { at: 25.08, blur: 0.0, mix: 1.0 },          // folk music：锐利，民乐响起
];
const WHO = { han: 'Han Lin', teng: 'Teng Fei' };

const CSS = `
.k-sub{position:absolute;left:0;right:0;bottom:0;z-index:4;pointer-events:none;padding:14vh 8vw 7vh;text-align:center;background:linear-gradient(to top,rgba(20,16,12,.78) 0%,rgba(20,16,12,.5) 38%,rgba(20,16,12,0) 100%);transition:opacity .45s}
.k-sub.off{opacity:0}
.k-sub .who{font:600 clamp(12px,1vw,15px)/1.4 "PingFang SC",sans-serif;letter-spacing:.14em;color:rgba(255,230,190,.9);text-transform:uppercase;margin-bottom:8px}
.k-sub .en{font:400 clamp(22px,2vw,34px)/1.55 Georgia,serif;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.55);min-height:1.55em}
.k-sub .en.hide .w,.k-sub .en.hide .gap,.k-sub .en.hide .cl{opacity:0}
.k-sub .w{display:inline-block;margin:0 .13em;transition:color .12s,transform .12s,opacity .3s;position:relative}
.k-sub.beat .w{color:rgba(255,255,255,.55);transform:scale(.9)}
.k-sub.beat .w.s{color:rgba(255,255,255,.9)}
.k-sub.beat .w.s.now{color:#ffd27a;transform:scale(1.22) translateY(-.06em);text-shadow:0 0 18px rgba(255,200,110,.9)}
.k-sub .w.lk::after{content:"";position:absolute;right:-.42em;bottom:-.22em;width:.7em;height:.34em;border:2px solid rgba(150,205,255,0);border-top:0;border-radius:0 0 .5em .5em;transition:border-color .3s}
.k-sub.beat .w.lk::after{border-color:rgba(150,205,255,.9)}
.k-sub .gap{display:inline-block;min-width:3.6em;height:.18em;margin:0 .2em;vertical-align:.12em;border-radius:3px;background:linear-gradient(90deg,rgba(255,206,120,.15),rgba(255,206,120,.95),rgba(255,206,120,.15));box-shadow:0 0 14px rgba(255,190,110,.9)}
.k-sub .cl{display:inline-block;pointer-events:auto;cursor:pointer;border-bottom:2px solid rgba(170,215,255,.75);transition:transform .45s cubic-bezier(.3,1.4,.5,1),opacity .35s}
.k-sub .cl.out{transform:translateY(-1.2em) scale(.9);opacity:.35;text-decoration:line-through}
.k-sub .cl:hover{border-bottom-color:#fff}
.k-hint{position:absolute;left:50%;bottom:2.4vh;transform:translateX(-50%);z-index:5;font:500 13px/1 "PingFang SC",sans-serif;color:rgba(255,240,220,.7);letter-spacing:.06em;pointer-events:none;white-space:nowrap;text-shadow:0 1px 6px rgba(0,0,0,.5)}
.k-act{position:absolute;left:50%;bottom:calc(7vh + 4.4em);transform:translateX(-50%);z-index:6;display:flex;gap:14px;opacity:0;pointer-events:none;transition:opacity .3s}
.k-act.on{opacity:1;pointer-events:auto}
.k-act button{border:1px solid rgba(255,226,180,.5);background:rgba(40,30,20,.45);color:#fff2da;font:600 15px/1 "PingFang SC",sans-serif;padding:10px 22px;border-radius:22px;cursor:pointer;backdrop-filter:blur(6px)}
.k-paper{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 50%,#fffaf0 0%,#f6ecd8 60%,#efe2c8 100%)}
.k-credit{position:absolute;left:24px;bottom:8px;z-index:5;font:11px "PingFang SC",sans-serif;color:rgba(255,255,255,.45);pointer-events:none}
`;

export default {
  id: 'u7clear',
  fig: 'Section A 1c',
  title: 'Feel the Rhythm：听清楚了，世界就清楚了',
  flow: 'explore',
  ask: 'What do you like about music?',
  need: '听清楚了，世界就清楚了。',
  conclusion: { crops: [{ page: 70, rect: [60, 360, 470, 570] }], quote: 'I love traditional music that tells a story.', src: '课本 · Unit 7 Section A' },

  create() {
    const group = new THREE.Group();
    let W = null, style = null, gone = false;
    const S = {};
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7 Feel the Rhythm', title: 'What do you like about music? · Section A 1c（听清楚了，世界就清楚了）', unit: '', director: false, exposure: 1.05, bloom: { strength: 0.12, radius: 0.4, threshold: 0.95 }, vignette: 0.18 });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, scene, root } = W;
        const V3 = THREE.Vector3;
        const now = () => performance.now();
        const clamp01 = (x) => Math.min(1, Math.max(0, x));
        const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
        scene.background = new THREE.Color(0xe9dfcc);
        camera.near = 0.01; camera.far = 200; camera.fov = 34; camera.updateProjectionMatrix();
        const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; root.append(e); return e; };
        const sfx = createSfx();
        const ac = sfx.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const mus = u7music(ac, ac.destination, { rec: { folk: { url: assetUrl(MUSIC + 'folk.m4a'), bpm: 100, beat0: 0 } } });
        const wakeAudio = () => { sfx.resume(); if (ac.state === 'suspended') ac.resume(); }; addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);
        const loadTex = (url, srgb = true) => { const t = new THREE.TextureLoader().load(assetUrl(url)); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; return t; };

        // ── 门：课本第 62–63 页端正地铺在明亮的桌上
        const BK = openBook(W, { left: '/books/yingyu-9s/hi/070.jpg', right: '/books/yingyu-9s/hi/071.jpg', pageH: 2.6 });
        scene.add(BK.group);
        const desk = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshStandardMaterial({ color: 0xcfb592, roughness: 0.75 })); desk.rotation.x = -Math.PI / 2; desk.position.y = -0.03; scene.add(desk);
        const hemi = new THREE.HemisphereLight(0xfff6e8, 0x8a7458, 1.25); scene.add(hemi);
        const sun = new THREE.DirectionalLight(0xfff1dc, 1.6); sun.position.set(-2, 6, 3); scene.add(sun);
        const bookView = (r, { fill = 0.9, el = 62, side = 'left' } = {}) => {
          const c = BK.center(side, r), wW = ((r[2] - r[0]) / BK.imgW) * BK.pageW, hW = ((r[3] - r[1]) / BK.imgH) * BK.pageH;
          const tf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), e = THREE.MathUtils.degToRad(el);
          const d = Math.max(wW / fill / (2 * tf * camera.aspect), (hW * Math.sin(e)) / fill / (2 * tf));
          return { tgt: c, pos: c.clone().add(new V3(0, Math.sin(e) * d, Math.cos(e) * d)) };
        };
        const OVER = () => bookView([110, 1000, 1330, 1640], { fill: 0.97, el: 66 });
        const ROWIN = () => bookView([190, 1205, 560, 1270], { fill: 0.9, el: 80 });          // 推进滕飞那一行（名字和 Favourite music 那一格）

        // ── 现场：明亮的学校走廊（放在远处另一块地方，进页时纸面化开过去）
        const X0 = 60;
        const corridorTex = loadTex(IMG + 'cl/corridor.webp');
        const corridor = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 5.4), new THREE.MeshBasicMaterial({ map: corridorTex, transparent: true, depthWrite: false, fog: false })); corridor.position.set(X0, 1.2, -6); corridor.renderOrder = 1; scene.add(corridor);
        // 窗外：没听懂时是明亮的虚焦散景；听懂一个词，就对焦一档（同一张图，用景深的半径和混合量控制）
        const bokehTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 288; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 288); g.addColorStop(0, '#dfeaf0'); g.addColorStop(0.55, '#f4efe2'); g.addColorStop(1, '#e8dcc0'); x.fillStyle = g; x.fillRect(0, 0, 512, 288); let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 38; i++) { const r = 22 + rnd() * 52, px = rnd() * 512, py = 30 + rnd() * 240; const gr = x.createRadialGradient(px, py, 0, px, py, r); const col = [[255, 238, 196], [176, 210, 168], [236, 206, 150], [190, 214, 236], [242, 190, 160]][i % 5]; gr.addColorStop(0, `rgba(${col},.85)`); gr.addColorStop(0.72, `rgba(${col},.5)`); gr.addColorStop(1, `rgba(${col},0)`); x.fillStyle = gr; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); } x.filter = 'blur(6px)'; x.drawImage(c, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const folkTex = loadTex(IMG + 'cl/folk.webp');
        const worldMat = new THREE.ShaderMaterial({
          uniforms: { uA: { value: bokehTex }, uB: { value: folkTex }, uMix: { value: 0 }, uBlur: { value: 1 }, uT: { value: 0 } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: `uniform sampler2D uA; uniform sampler2D uB; uniform float uMix; uniform float uBlur; uniform float uT; varying vec2 vUv;
            vec3 blurB(vec2 uv, float r){ vec3 s = vec3(0.0); float w = 0.0; float bias = log2(1.0 + r * 900.0);
              for (int i = 0; i < 28; i++) { float fi = float(i); float a = fi * 2.39996; float rr = sqrt(fi + 0.5) / sqrt(28.0); vec2 o = vec2(cos(a), sin(a)) * rr * r * vec2(0.5625, 1.0); s += texture2D(uB, uv + o, bias).rgb; w += 1.0; }
              return s / w; }
            void main(){
              float r = uBlur * 0.045;
              vec3 a = texture2D(uA, vUv, 2.0).rgb * (1.0 + 0.03 * sin(uT * 0.7));
              vec3 b = r > 0.0005 ? blurB(vUv, r) : texture2D(uB, vUv).rgb;
              gl_FragColor = vec4(mix(a, b, uMix), 1.0); }`,
        });
        const world = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.6), worldMat); world.position.set(X0 - 0.4, 1.42, -6.3); world.renderOrder = 0; scene.add(world);          // 唱歌的人在滕飞左边露出来，不挡在他脑后
        const FZ = { blur: 1, mix: 0, blurTo: 1, mixTo: 0 };
        const setFocus = (k) => { FZ.blurTo = FOCUS[k].blur; FZ.mixTo = FOCUS[k].mix; };
        const EYE = { tgt: new V3(X0, 1.16, -3), pos: new V3(X0, 1.2, 0.0) };

        // 滕飞：重新打光的手绘半身图，站在你面前（腰下面淡进字幕底下那一层）
        const normalFrom = (tex) => new Promise((done) => {
          const run = () => { const img = tex.image, w = 192, h = Math.round((192 * img.height) / img.width), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.filter = 'blur(6px)'; x.drawImage(img, 0, 0, w, h); x.filter = 'none'; const d = x.getImageData(0, 0, w, h).data, o = x.createImageData(w, h), a = (i, j) => d[(Math.min(h - 1, Math.max(0, j)) * w + Math.min(w - 1, Math.max(0, i))) * 4 + 3] / 255; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const nx = (a(i - 1, j) - a(i + 1, j)) * 2.6, ny = (a(i, j + 1) - a(i, j - 1)) * 2.6, l = Math.hypot(nx, ny, 1), k = (j * w + i) * 4; o.data[k] = ((nx / l) * 0.5 + 0.5) * 255; o.data[k + 1] = ((ny / l) * 0.5 + 0.5) * 255; o.data[k + 2] = ((1 / l) * 0.5 + 0.5) * 255; o.data[k + 3] = 255; } x.putImageData(o, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; done(t); };
          if (tex.image?.width) run(); else { const iv = setInterval(() => { if (tex.image?.width) { clearInterval(iv); run(); } }, 60); }
        });
        const personMat = (tex) => {
          const m = new THREE.ShaderMaterial({
            uniforms: { map: { value: tex }, nmap: { value: null }, uAmb: { value: new THREE.Color(0.86, 0.84, 0.82) }, uKey: { value: new THREE.Color(0.5, 0.47, 0.42) }, uKeyDir: { value: new V3(-0.4, 0.5, 0.75).normalize() } },
            transparent: true, depthWrite: false,
            vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
            fragmentShader: `uniform sampler2D map; uniform sampler2D nmap; uniform vec3 uAmb; uniform vec3 uKey; uniform vec3 uKeyDir; varying vec2 vUv;
              void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.5) discard;
                vec3 n = texture2D(nmap, vUv).xyz * 2.0 - 1.0; n = normalize(n + vec3(0.0, 0.0, 0.0001));
                float nl = max(dot(n, uKeyDir), 0.0) * 0.6 + 0.4;
                vec3 col = c.rgb * (uAmb + uKey * nl);
                float waist = smoothstep(0.02, 0.22, vUv.y);
                gl_FragColor = vec4(col, waist); }`,
          });
          normalFrom(tex).then((n) => { m.uniforms.nmap.value = n; });
          return m;
        };
        const HT = 0.86;          // 滕飞腰到头顶（米）
        const teng = new THREE.Group(); scene.add(teng);
        const kpx = HT / FIG.tengfei_talk.h, poses = {};
        for (const name of ['talk', 'listen', 'sway']) { const f = FIG[`tengfei_${name}`], w = f.w * kpx, h = f.h * kpx; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), personMat(loadTex(`${IMG}ch/tengfei_${name}.webp`))); m.position.set((0.5 - f.waist) * w, h / 2, 0); m.visible = false; m.renderOrder = 3; teng.add(m); poses[name] = m; }
        let cur = null; const pose = (n) => { if (cur === n) return; for (const [k, m] of Object.entries(poses)) m.visible = k === n; cur = n; };
        pose('listen');
        const TPOS = new V3(X0 - 0.02, 0.62, -1.7);
        const tw = { x: 1.6, xTo: 1.6, a: 0 };          // 走进来：从右边一步一步走到你面前
        teng.position.copy(TPOS).add(new V3(tw.x, 0, 0));

        // ── 镜头：飞过去或直接切过去
        const R = { pos: new V3(0, 3, 3), tgt: new V3(), from: null, t0: 0, dur: 1, to: null };
        const fly = (v, dur = 1.6) => { R.from = { pos: R.pos.clone(), tgt: R.tgt.clone() }; R.to = v; R.t0 = now(); R.dur = dur * 1000; };
        const cut = (v) => { R.from = null; R.to = v; R.pos.copy(v.pos); R.tgt.copy(v.tgt); };
        W.tick((dt, t) => {
          if (R.to) { if (R.from) { const k = clamp01((now() - R.t0) / R.dur), e = ease(k); R.pos.lerpVectors(R.from.pos, R.to.pos, e); R.tgt.lerpVectors(R.from.tgt, R.to.tgt, e); if (k >= 1) R.from = null; } else { R.pos.copy(R.to.pos); R.tgt.copy(R.to.tgt); } }
          const drift = place === 'scene' ? new V3(Math.sin(t * 0.21) * 0.015, Math.sin(t * 0.17) * 0.008, 0) : new V3();          // 现场里镜头极轻地呼吸一点，层与层之间有一点视差
          camera.position.copy(R.pos).add(drift); camera.lookAt(R.tgt);
          // 对焦：平滑地拧到目标档（很快，词落地以后 0.15 秒内到）
          FZ.blur += (FZ.blurTo - FZ.blur) * Math.min(1, dt * 9); FZ.mix += (FZ.mixTo - FZ.mix) * Math.min(1, dt * 9);
          worldMat.uniforms.uBlur.value = FZ.blur; worldMat.uniforms.uMix.value = FZ.mix; worldMat.uniforms.uT.value = t;
          // 滕飞走进来、呼吸
          tw.x += (tw.xTo - tw.x) * Math.min(1, dt * 2.4); const step = Math.abs(tw.xTo - tw.x) > 0.02 ? Math.abs(Math.sin(t * 7.5)) * 0.012 : 0;
          teng.position.set(TPOS.x + tw.x, TPOS.y + step, TPOS.z); teng.scale.y = 1 + Math.sin(t * 1.7) * 0.004;
        });
        let place = 'book';

        // ── 原录音：放一段，到点停；词的时刻来了就调一次 onWord
        const rec = new Audio(assetUrl(REC)); rec.preload = 'auto'; rec.preservesPitch = true; rec.webkitPreservesPitch = true;
        let stopAt = null, onStop = null, fake = null, cues = [];
        const playFrom = (t0, t1, done, { rate = 1, at = [] } = {}) => { stopAt = t1; onStop = done; cues = at.slice(); rec.playbackRate = rate; fake = null; try { rec.currentTime = t0; } catch {} rec.play().catch(() => { fake = { t: t0, rate }; }); };
        const recTime = () => (fake ? fake.t : rec.currentTime);
        W.tick((dt) => {
          if (fake) fake.t += dt * fake.rate;
          const tt = recTime();
          while (cues.length && tt >= cues[0].t) cues.shift().fn();
          if (stopAt != null && tt >= stopAt) { rec.pause(); const f = onStop; stopAt = null; onStop = null; fake = null; cues = []; f?.(); }
          onTime?.(tt);
        });
        let onTime = null;
        const stopRec = () => { rec.pause(); stopAt = null; onStop = null; fake = null; cues = []; onTime = null; };

        // ── 字幕：先听后看；从句是一块可以拿掉的
        const sub = el('k-sub off', '<div class="who"></div><div class="en"></div>');
        const hint = el('k-hint');
        const act = el('k-act', '<button class="la">亮（→）</button><button class="lc">拆（←）</button>');
        const paper = el('k-paper');
        el('k-credit', '录音：人教社配套录音（本机，只用来对时间）· 音乐：魏钰卿等（见 CREDITS）· 人物和场景：AI 生成 · 试做');
        let clauseOut = false;
        const render = (part, { show = true, gaps = [], range = null } = {}) => {
          sub.querySelector('.who').textContent = WHO[part.who];
          const en = sub.querySelector('.en'); let h = '';
          part.w.forEach((o, i) => {
            if (range && (i < range[0] || i > range[1])) return;
            const g = gaps.find((x) => i >= x[0] && i <= x[1]);
            if (part.clause && i === part.clause[0] && !g) h += `<span class="cl${clauseOut ? ' out' : ''}">`;
            if (g) { if (i === g[0]) h += '<span class="gap"></span>'; }
            else h += `<span class="w${part.stress?.includes(i) ? ' s' : ''}${part.links?.some((l) => l[0] === i) ? ' lk' : ''}" data-i="${i}">${o.w}</span>`;
            if (part.clause && i === part.clause[1] && !g) h += '</span>';
          });
          en.innerHTML = h; en.classList.toggle('hide', !show); sub.classList.remove('off', 'beat');
          const c = en.querySelector('.cl'); if (c) c.onclick = () => subtract();
        };
        const setHint = (s) => { hint.textContent = s; };

        // ── 一段一段：进门、听、亮、减、拆、回书上
        const ST = { phase: 'book' };          // book / enter / listen / heard / lit / open1 / open2
        let SID = 0;
        const paperFade = (to, ms) => paper.animate([{ opacity: +getComputedStyle(paper).opacity }, { opacity: to }], { duration: ms, fill: 'forwards', easing: 'ease-in-out' });
        const toBook = (my) => {
          stopRec(); mus.stop(0.8); place = 'book'; sub.classList.add('off'); act.classList.remove('on'); ST.phase = 'book';
          cut(OVER()); setHint(ST.done ? '答案写在书上了 · 再点滕飞那一行，可以再进去' : '点书上滕飞那一行，或者按 →');
        };
        const enter = async () => {
          const my = ++SID; ST.phase = 'enter'; setHint('');
          fly(ROWIN(), 1.1); sfx.whoosh?.(1.0, 0.25);
          await new Promise((r) => setTimeout(r, 820)); if (my !== SID) return;
          paperFade(1, 380); await new Promise((r) => setTimeout(r, 400)); if (my !== SID) return;          // 纸面化开成走廊的亮光
          place = 'scene'; cut(EYE); tw.x = tw.xTo = 1.6; pose('listen'); clauseOut = false; FZ.blur = FZ.blurTo = 1; FZ.mix = FZ.mixTo = 0;
          paperFade(0, 650);
          setTimeout(() => { if (my === SID) { tw.xTo = 0; } }, 250);          // 滕飞走到你面前
          setTimeout(() => { if (my === SID) listen(my); }, 1500);
        };
        // 第一遍：只凭耳朵，窗外不动，屏幕上只有名字
        const listen = (my) => {
          ST.phase = 'listen'; setHint('先只用耳朵听');
          render(HAN, { show: false });
          playFrom(HAN.w[0].s - 0.05, HAN.end, () => {
            if (my !== SID) return; pose('talk'); render(TENG, { show: false });
            playFrom(TENG.w[0].s - 0.05, TENG.end, () => { if (my !== SID) return; ST.phase = 'heard'; pose('listen'); render(TENG, { show: true, gaps: TENG.gaps }); act.classList.add('on'); setHint('全班说出听到的 · → 亮 · ← 拆'); });
          });
        };
        // 亮：原声再走一遍，窗外跟着词一档一档对焦；民乐在 folk music 落地时响起
        const light = () => {
          const my = ++SID; act.classList.remove('on'); ST.phase = 'lit'; clauseOut = false; sub.classList.remove('beat');
          setFocus(0); pose('talk'); render(TENG, { show: true });
          const at = FOCUS.slice(1).map((f, i) => ({ t: f.at + 0.04, fn: () => { if (my !== SID) return; setFocus(i + 1); if (i + 1 === 3) { mus.play('folk'); pose('sway'); } } }));
          playFrom(TENG.w[0].s - 0.05, TENG.end, () => { if (my !== SID) return; setHint('G 或点下面那半句，把 that tells a story 拿掉 · ↑ 回到书上'); ST.done = true; }, { at });
          setHint('');
        };
        // 减：跳过 that tells a story，只放 I love traditional music.，窗外退回那一档虚焦；再按一下放回去
        const subtract = () => {
          if (ST.phase !== 'lit') return;
          const my = ++SID; clauseOut = !clauseOut; mus.duck(true); render(TENG, { show: true, range: clauseOut ? [0, 7] : null });
          if (clauseOut) {
            setFocus(0); pose('talk');
            playFrom(TENG.w[0].s - 0.05, TENG.w[4].s - 0.02, () => { if (my !== SID) return; setFocus(1); pose('listen'); }, { at: [{ t: TENG.w[3].e - 0.06, fn: () => { if (my === SID) setFocus(1); } }] });
            setHint('少了这半句，他喜欢的是哪一种传统音乐？世界又虚了 · 再按 G 放回去');
          } else {
            setFocus(1); pose('talk');
            playFrom(TENG.w[0].s - 0.05, TENG.end, () => { if (my !== SID) return; pose('sway'); mus.duck(false); }, { at: [{ t: FOCUS[2].at + 0.04, fn: () => { if (my === SID) setFocus(2); } }, { t: FOCUS[3].at + 0.04, fn: () => { if (my === SID) setFocus(3); } }] });
            setHint('放回去，世界重新对焦 · ↑ 回到书上');
          }
        };
        // 拆：没听清，停在那一秒——先只重放那一小段（带空），再亮出重读和连读
        const open = () => {
          if (ST.phase !== 'heard' && ST.phase !== 'open1' && ST.phase !== 'open2') return;
          const my = ++SID; const range = [3, 7];
          if (ST.phase !== 'open1') { ST.phase = 'open1'; render(TENG, { show: true, gaps: [[5, 7]], range }); setHint('后排听出来了吗？前排说说哪里连读了 · ← 再拆一层 · → 亮'); playFrom(20.70, 22.42, () => {}); }
          else { ST.phase = 'open2'; render(TENG, { show: true, range }); sub.classList.add('beat'); setHint('重读落在拍子上，tells a 连成一个音 · → 亮'); const spans = [...sub.querySelectorAll('.w')]; onTime = (t) => { for (const s of spans) { const w = TENG.w[+s.dataset.i]; s.classList.toggle('now', t >= w.s - 0.03 && t < w.e); } }; playFrom(20.70, 22.42, () => { onTime = null; }); }
          act.classList.add('on');
        };
        const back = async () => {
          if (place !== 'scene') return;
          const my = ++SID; stopRec(); mus.stop(1.0); sub.classList.add('off'); act.classList.remove('on');
          paperFade(1, 420); await new Promise((r) => setTimeout(r, 440)); if (my !== SID) return;
          place = 'book'; cut(ROWIN()); paperFade(0, 600); fly(OVER(), 1.4);
          if (ST.done && !ST.written) { ST.written = true; BK.write('left', PG.fav.tengfei, 'folk', { delay: 0.6 }); BK.write('left', PG.com.tengfei, 'tells a story', { delay: 1.1 }); }
          ST.phase = 'book'; setHint(ST.done ? '答案写在书上了 · 再点滕飞那一行，可以再进去' : '点书上滕飞那一行，或者按 →');
        };

        // ── 点书上滕飞那一行
        const a = BK.at('left', 150, PG.rows.tengfei[0], 0.004), b = BK.at('left', 1260, PG.rows.tengfei[0], 0.004), c = BK.at('left', 1260, PG.rows.tengfei[1], 0.004), d = BK.at('left', 150, PG.rows.tengfei[1], 0.004);
        const hit = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([a, b, c, a, c, d]), new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })); scene.add(hit);
        const ray = new THREE.Raycaster();
        const onDown = (e) => {
          if (e.target.closest?.('button') || e.target.closest?.('.cl')) return;
          if (ST.phase !== 'book') return;
          const r = W.canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
          if (ray.intersectObject(hit, false)[0]) enter();
        };
        W.canvas.addEventListener('pointerdown', onDown);
        act.querySelector('.la').onclick = () => light();
        act.querySelector('.lc').onclick = () => open();
        const next = () => { if (ST.phase === 'book') enter(); else if (['heard', 'open1', 'open2'].includes(ST.phase)) light(); };
        const onKey = (e) => {
          if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
          else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); open(); }
          else if (e.key === 'ArrowUp' || e.key === 'Home') { e.preventDefault(); back(); }
          else if (e.key === 'g' || e.key === 'G') subtract();
          else if (e.key === 'r' || e.key === 'R') { if (place === 'scene') { const my = ++SID; listen(my); } }
        };
        addEventListener('keydown', onKey);
        BK.ready.then(() => { toBook(); });
        S.cleanup = () => { removeEventListener('keydown', onKey); W.canvas.removeEventListener('pointerdown', onDown); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); stopRec(); rec.src = ''; mus.stop(0); };
        S.enter = enter; S.light = light; S.subtract = subtract; S.open = open; S.back = back; S.ST = ST; S.FZ = FZ;
        S.state = () => ({ phase: ST.phase, blur: +FZ.blur.toFixed(2), place });
      },
      update() {},
      dispose() { gone = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      debug: {
        get S() { return S; },
        get at() { return S.state?.(); },
        qa: [
          { name: '书上', run: () => {}, wait: 2 },
          { name: '进滕飞那一行', run: () => S.enter(), wait: 12 },
          { name: '亮', run: () => S.light(), wait: 7 },
          { name: '减', run: () => S.subtract(), wait: 3 },
          { name: '放回去', run: () => S.subtract(), wait: 5 },
          { name: '回书上', run: () => S.back(), wait: 3 },
        ],
      },
    };
  },
};
