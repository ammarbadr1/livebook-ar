// 英语 九年级上册 Unit 7 Feel the Rhythm · Section A 1a–1d 听说 What do you like about music?（课本第 62 页，PDF 第 70 页；听力原文第 101 页）。
// 单元大问题 Why do we need music?；这一节对应单元目标 1（谈论不同种类的音乐）和目标 2（用定语从句描述音乐，music that…）。
// 形式（版本 A）：没有围墙的书页舞台 × 真光影子弹时间。老师的课本第 62–63 页摊在暗暖的书桌上，四周融进暖暗里；
//   书上只立起有意思的东西：第 62 页上沿站着四个手绘的同学（受真实的光、会呼吸），1a 三张图上的纸翻盖，几道斜光和浮尘。全班就是拿话筒的 Han Lin。
//   1a：课本自己的看图配名称。A、B、C 三张图先盖着，只听音乐；说出是哪种，翻盖掀开，艺人从那张图上站起来，一束光打在上面。
//   1b：镜头平视四个人，整段采访听一遍（字幕盖住音乐种类）；听完低头看书上 1b，勾在书上。
//   1c：再听，说到关键词时子弹时间：时间停（浮尘、动作冻住）、桌面和环境光暗下去、一束追光锁住说话的人、镜头绕着他慢慢转、音乐抽空，答案只在声音里；
//       老师按揭晓：光放开变暖、那种音乐涌进来、那个人换姿势跟着拍子动（Debbie 说不时说唱戛然而止）；两秒多以后音乐压低，这一整句再听一遍（跟读），定语从句下面一道淡蓝的线；
//       老师再按一下：一道细金光从他身上落进书上的 1c 表格，写出答案，然后自己接着往下（Han 问下一个人，那个人说到关键词停住）。每人只按两下：揭晓、写。
//   1d：话筒转过来对着全班，四个人看着镜头等；脚下是今天听到的 music that…，点谁，谁的音乐响起来、他回应。最后回到这一节的问题和单元大问题。
//   镜头把人和书分开：听的时候平视人（人占上面三分之二，字幕在最下面的暗处），核对答案时低头看书（字写在书上，透明一层，不贴白块）。
// 渲染：不走后期合成、不开辉光、不开多重采样浮点目标；一盏半球光 + 一盏聚光（影子 1024）。
// 声音：对话本机 Kokoro（public/audio/yingyu-9s/u7a/local，不上线）；音乐是六段录音节选（public/english/u7a/CREDITS.md），陕北民歌是合成占位。
import * as THREE from 'three';
import { englishWorld } from './kit/englishWorld.js';
import { buildStage } from './kit/u7stage.js';
import { u7music } from './kit/u7music.js';
import { createSfx } from './kit/sfx.js';
import { assetUrl } from './kit/assetUrl.js';

const IMG = '/english/u7a/';
const POP = '/english/u7a/pop/';
const AUD = '/audio/yingyu-9s/u7a/local/';
const PAGE_L = '/books/yingyu-9s/hi/070.jpg', PAGE_R = '/books/yingyu-9s/hi/071.jpg';          // 老师自己导入的课本第 62、63 页
// 立牌贴图：一条图里几个姿势（抠图时量出来的：每段的位置、脚的中心、身高）
const META = {"clarice":{"W":1262,"H":760,"foot":756.4,"bodyH":[732.5,723.9,649.2,752.6],"frames":[{"x":0.0,"w":239.4,"cx":125.0},{"x":239.4,"w":307.4,"cx":136.0},{"x":546.7,"w":368.6,"cx":102.9},{"x":915.4,"w":346.6,"cx":116.8}]},"jack":{"W":1013,"H":760,"foot":756.3,"bodyH":[751.2,701.4,740.9,736.6],"frames":[{"x":0.0,"w":243.8,"cx":121.5},{"x":243.8,"w":260.1,"cx":135.2},{"x":503.9,"w":288.4,"cx":145.9},{"x":792.4,"w":220.6,"cx":109.0}]},"debbie":{"W":1117,"H":760,"foot":756.6,"bodyH":[750.3,750.3,752.1,750.3],"frames":[{"x":0.0,"w":186.5,"cx":96.8},{"x":186.5,"w":213.4,"cx":110.7},{"x":399.8,"w":209.8,"cx":111.2},{"x":609.6,"w":507.4,"cx":244.3}]},"tengfei":{"W":1140,"H":760,"foot":756.5,"bodyH":[753.8,748.6,752.1,751.2],"frames":[{"x":0.0,"w":207.6,"cx":97.2},{"x":207.6,"w":292.0,"cx":98.5},{"x":499.6,"w":345.7,"cx":157.0},{"x":845.3,"w":294.7,"cx":145.1}]},"mic_side":{"W":727,"H":700,"foot":699.2,"bodyH":[695.8],"frames":[{"x":0.0,"w":727.0,"cx":551.8}]},"mic_you":{"W":511,"H":452,"foot":451.0,"bodyH":[447.0],"frames":[{"x":0.0,"w":511.0,"cx":416.5}]},"perf":{"W":1266,"H":720,"foot":716.4,"bodyH":[661.4,579.0,712.6],"frames":[{"x":0.0,"w":306.1,"cx":138.4},{"x":306.1,"w":525.9,"cx":263.0},{"x":832.0,"w":434.0,"cx":241.6}]}};
const WHO = { han: 'Han Lin', teng: 'Teng Fei', clar: 'Clarice', jack: 'Jack', deb: 'Debbie' };
// 听力原文（课本第 101 页，我们自己排的字）：{ } 里是只在声音里给的词（揭晓前字幕上只留一道光）；b 是 1b 第一遍时的样子（只盖音乐种类）
const LINES = {
  h1: { who: 'han', en: 'Hey, everyone! The New Year School Concert is around the corner. We want to find out what kind of music everyone likes. How about you, Teng Fei?', zh: '大家好！新年校园音乐会快到了。我们想了解一下大家都喜欢什么样的音乐。你呢，滕飞？' },
  t1: { who: 'teng', en: 'I love traditional ⟨music that {tells a story}⟩, for example, {folk music}.', zh: '我喜欢讲故事的传统音乐，比如民间音乐。', b: 'I love traditional music that tells a story, for example, {folk} music.' },
  h2: { who: 'han', en: 'Folk music is great. What’s your favourite, Clarice?', zh: '民间音乐很棒。你最喜欢什么，克拉丽斯？', b: '{Folk} music is great. What’s your favourite, Clarice?' },
  c1: { who: 'clar', en: 'Of course it’s {rock}. I like ⟨music that I can dance to⟩.', zh: '当然是摇滚。我喜欢能跟着跳舞的音乐。', b: 'Of course it’s {rock}. I like music that I can dance to.' },
  h3: { who: 'han', en: 'What about you, Jack?', zh: '你呢，杰克？' },
  j1: { who: 'jack', en: 'Well, I need ⟨something that has a strong {rhythm}⟩, like {rap}. Wouldn’t you agree, Debbie?', zh: '嗯，我需要节奏感强的，比如说唱。你不同意吗，黛比？', b: 'Well, I need something that has a strong rhythm, like {rap}. Wouldn’t you agree, Debbie?' },
  d1: { who: 'deb', en: 'Hmm … I’m not that into {rap}.', zh: '嗯……我不怎么喜欢说唱。', b: 'Hmm … I’m not that into {rap}.' },
  h4: { who: 'han', en: 'Then what kind of music do you like?', zh: '那你喜欢什么样的音乐？' },
  d2: { who: 'deb', en: 'I prefer ⟨music that I can sing along to⟩, so it’s {pop} for me.', zh: '我更喜欢能跟着唱的音乐，所以我选流行音乐。', b: 'I prefer music that I can sing along to, so it’s {pop} for me.' },
  q1: { who: 'clar', en: 'What kind of music do you like?', zh: '你喜欢什么样的音乐？' },
};
const FALLBACK = { h1: { dur: 9.62 }, t1: { dur: 6.04, key: 2.1 }, h2: { dur: 3.37 }, c1: { dur: 4.37, key: 1.1 }, h3: { dur: 2.0 }, j1: { dur: 6.0, key: 2.36 }, d1: { dur: 2.97, key: 1.46 }, h4: { dur: 2.57 }, d2: { dur: 4.59, key: 2.92 }, q1: { dur: 2.6 } };
// 书上的位置（第 62 页页图像素，从课本 PDF 量的）
const BOX = { classical: [191, 884], folk: [547, 884], pop: [875, 884], jazz: [191, 934], rock: [547, 934], rap: [875, 934] };
const FAV_Y = { tengfei: 1251, clarice: 1339, jack: 1431, debbie: 1523 };
const COMMENT = { tengfei: [975, 1249, 'tells a story'], jack: [1018, 1429, 'rhythm'], debbie: [826, 1503, 'rap'] };
const FAV = { tengfei: 'folk', clarice: 'rock', jack: 'rap', debbie: 'pop' };
const KINDS = ['classical', 'folk', 'pop', 'jazz', 'rock', 'rap'];
const SAID = ['folk', 'rock', 'rap', 'pop'];
// 1d：今天听到的 music that…（每人脚下一句，点谁谁回应）
const CHOICES = { tengfei: ['tells a story', 'folk', 'sway'], clarice: ['I can dance to', 'rock', 'dance'], jack: ['has a strong rhythm', 'rap', 'nod'], debbie: ['I can sing along to', 'pop', 'sing'] };

const CSS = `
.tk-sub{position:absolute;left:50%;bottom:76px;transform:translateX(-50%);width:min(1180px,84vw);text-align:center;z-index:4;pointer-events:none;transition:opacity .45s}
.tk-sub.off{opacity:0}
.tk-sub .who{font:italic 500 clamp(14px,1.1vw,19px)/1.4 Georgia,serif;color:rgba(255,214,160,.92);margin-bottom:6px}
.tk-sub .en{font:400 clamp(22px,2.05vw,36px)/1.45 Georgia,"Times New Roman",serif;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.8);pointer-events:auto;cursor:pointer}
.tk-sub .en .m{display:inline-block;position:relative;color:transparent;text-shadow:none;transition:color .6s}
.tk-sub .en .m::after{content:"";position:absolute;left:4%;right:4%;bottom:.16em;height:3px;border-radius:2px;background:#ffd59a;box-shadow:0 0 10px rgba(255,200,120,.9);transition:opacity .6s}
.tk-sub .en .m.on{color:#ffcf86;text-shadow:0 2px 14px rgba(0,0,0,.8)}
.tk-sub .en .m.on::after{opacity:0}
.tk-sub .en .rc{transition:border-color .8s;border-bottom:2px solid transparent;padding-bottom:1px}
.tk-sub .en .rc.on{border-bottom-color:rgba(170,205,255,.6)}
.tk-sub .zh{font:500 clamp(14px,1.1vw,18px)/1.6 "PingFang SC",sans-serif;color:rgba(244,239,230,.88);margin-top:8px}
.tk-sub:not(.zhon) .zh{display:none}
.tk-sub .fr{font:400 clamp(24px,2.3vw,40px)/1.5 Georgia,serif;color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.8)}
.tk-sub .fr u{text-decoration:none;display:inline-block;min-width:5em;border-bottom:3px solid rgba(255,213,154,.9);margin:0 .15em}
.tk-scrim{position:absolute;left:0;right:0;bottom:0;height:30vh;z-index:3;pointer-events:none;background:linear-gradient(to top,rgba(10,6,3,1),rgba(10,6,3,.97) 48%,rgba(10,6,3,.6) 78%,rgba(10,6,3,0));transition:opacity .6s}
.tk-scrim.off{opacity:0}
.tk-ask{position:absolute;left:50%;top:6%;transform:translateX(-50%);z-index:4;text-align:center;pointer-events:none;width:max-content;max-width:86vw;animation:tk-in 1.1s ease-out both}
.tk-ask .q{font:600 clamp(28px,3vw,52px)/1.25 Georgia,serif;color:#fff;text-shadow:0 2px 26px rgba(0,0,0,.85)}
.tk-ask .zh{font:500 clamp(14px,1.15vw,19px)/1.6 "PingFang SC",sans-serif;color:rgba(255,236,210,.9);margin-top:8px}
@keyframes tk-in{from{opacity:0;transform:translate(-50%,14px)}}
.tk-name{transform:translate(-50%,-100%);text-align:center;font:italic 600 clamp(20px,1.8vw,30px)/1.2 Georgia,serif;color:#ffe9c8;text-shadow:0 1px 3px rgba(0,0,0,.9),0 2px 18px rgba(0,0,0,.9);white-space:nowrap;animation:tk-fade 1s ease-out both;pointer-events:none}
.tk-foot{transform:translate(-50%,-100%);text-align:center;font:italic 600 clamp(20px,1.95vw,32px)/1.18 Georgia,serif;color:#fff3df;white-space:normal;width:9em;padding:.35em .8em;border-radius:40px;background:radial-gradient(ellipse,rgba(10,6,3,.62),rgba(10,6,3,0) 75%);text-shadow:0 1px 3px rgba(0,0,0,.9);animation:tk-fade 1s ease-out both}
.tk-foot b{display:block;font:600 clamp(12px,1vw,15px)/1.6 "PingFang SC",sans-serif;font-style:normal;letter-spacing:.14em;color:rgba(255,220,170,.8);text-transform:uppercase}
.tk-foot.click{pointer-events:auto;cursor:pointer}
.tk-foot.click:hover,.tk-foot.on{color:#ffcf86}
@keyframes tk-fade{from{opacity:0}}
.tk-ctl{position:absolute;right:24px;bottom:22px;z-index:6;display:flex;align-items:center;gap:2px;padding:5px;border-radius:30px;background:rgba(20,12,6,.5);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:opacity .6s}
.tk-ctl button{height:40px;min-width:40px;padding:0 13px;border-radius:20px;border:0;background:none;color:rgba(255,255,255,.88);font:500 14px "PingFang SC",sans-serif;cursor:pointer;white-space:nowrap}
.tk-ctl button:hover{background:rgba(255,255,255,.1)}
.tk-ctl button:disabled{opacity:.28;cursor:default;background:none}
.tk-ctl .nx{background:rgba(255,255,255,.14);color:#fff;font-weight:600;padding:0 18px}
.tk-ctl .nx.wait{background:#ffcf86;color:#1a1206;animation:tk-go 1.8s ease-in-out infinite}
@keyframes tk-go{50%{box-shadow:0 0 0 6px rgba(255,207,134,.18)}}
.tk-ctl b{display:inline-block;width:12px;text-align:center;margin-right:6px;font-weight:600}
.tk-chap{position:absolute;left:50%;top:16px;transform:translateX(-50%);z-index:6;display:flex;gap:1px;transition:opacity .6s;padding:3px;border-radius:20px;background:rgba(20,12,6,.35)}
.tk-chap button{border:0;background:none;color:rgba(244,239,230,.75);font:500 13px/1 "PingFang SC",Georgia,sans-serif;padding:9px 10px;cursor:pointer;border-radius:16px;white-space:nowrap}
.tk-chap button:hover{color:#fff}
.tk-chap button.on{color:#ffcf86;background:rgba(255,255,255,.1)}
.ew-root .ew-top{transition:opacity .6s}
.ew-root.tk-idle .ew-top,.ew-root.tk-idle .tk-ctl,.ew-root.tk-idle .tk-chap{opacity:0;pointer-events:none}
.ew-root.tk-idle{cursor:none}
.tk-note{position:absolute;left:24px;bottom:8px;z-index:4;max-width:calc(100vw - 440px);font:10.5px/1.4 "PingFang SC",sans-serif;color:rgba(255,255,255,.34);pointer-events:none}
`;

export default {
  id: 'u7talk',
  fig: 'Section A 1a',
  title: 'Feel the Rhythm：书页上的采访',
  flow: 'explore',
  ask: 'What do you like about music?',
  need: '答案只在声音里，听懂了，书上的人才动起来。',
  conclusion: { crops: [{ page: 70, rect: [40, 40, 480, 600] }], quote: 'I like music that I can dance to.', src: '课本 · Unit 7 Section A 1b–1d' },

  create() {
    const group = new THREE.Group();
    let W = null, style = null;
    const S = {};
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7 Feel the Rhythm', title: 'What do you like about music? · Section A 1a–1d', unit: '', director: false, exposure: 1.05, vignette: 0, grain: 0 });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, scene, root } = W;
        const V3 = THREE.Vector3;
        camera.near = 0.03; camera.far = 40; camera.fov = 40; camera.updateProjectionMatrix();
        scene.add(camera);
        const St = buildStage(W, { left: PAGE_L, right: PAGE_R });
        const B = St.B, T = St.T, light = St.light;
        const sfx = createSfx();
        const ac = sfx.ctx || new (window.AudioContext || window.webkitAudioContext)();
        // 录音片段（各 25 秒，见 public/english/u7a/CREDITS.md）；速度和第一拍是从片段里量出来的。江河水是散板，给它一个固定的钟（每分钟 100 下）
        const MUSIC = IMG + 'music/';
        const mus = u7music(ac, ac.destination, { rec: {
          rock: { url: assetUrl(MUSIC + 'rock.m4a'), bpm: 129.0, beat0: 0.081 },
          rap: { url: assetUrl(MUSIC + 'rap.m4a'), bpm: 80.0, beat0: 0.708 },
          pop: { url: assetUrl(MUSIC + 'pop.m4a'), bpm: 99.95, beat0: 0.557 },
          folk: { url: assetUrl(MUSIC + 'folk.m4a'), bpm: 100, beat0: 0 },
          opera: { url: assetUrl(MUSIC + 'opera.m4a') },
          pingtan: { url: assetUrl(MUSIC + 'pingtan.m4a') },
        } });
        const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; root.append(e); return e; };

        // ── 四个同学（从左到右：Clarice、Jack、Debbie、Teng Fei），站在第 62 页的上沿
        const P = {
          clarice: St.person('clarice', POP + 'clarice.webp', META.clarice, { px: 300, h: 0.6, yaw: 0.12 }),
          jack: St.person('jack', POP + 'jack.webp', META.jack, { px: 600, h: 0.65, yaw: 0.04, dz: -0.05 }),
          debbie: St.person('debbie', POP + 'debbie.webp', META.debbie, { px: 880, h: 0.6, yaw: -0.04, dz: -0.04 }),
          tengfei: St.person('tengfei', POP + 'tengfei.webp', META.tengfei, { px: 1160, h: 0.65, yaw: -0.12 }),
        };
        const PK = Object.keys(P);
        const head = (k) => new V3(P[k].g.position.x, P[k].h * 0.82, P[k].g.position.z);
        const chest = (k) => new V3(P[k].g.position.x, P[k].h * 0.6, P[k].g.position.z + 0.02);
        const stand = (on, stagger = 0.12) => PK.forEach((k, i) => { P[k].riseTo = on ? 1 : 0; if (!on) P[k].rise = 0; else if (P[k].rise < 0.02) P[k].rise = -i * stagger * 1.6; });

        // 动作：每个人一个“正在做什么”；跟着音乐的拍子换姿势
        const ACT = Object.fromEntries(PK.map((k) => [k, 'idle'])), bob = Object.fromEntries(PK.map((k) => [k, 0]));
        let tNow = 0, noT = 0; W.tick((dt, t) => { tNow = t; });
        const act = (k, a) => { ACT[k] = a; if (a === 'no') noT = tNow; const p = P[k]; if (a === 'idle' || a === 'beat') p.set(0); else if (a === 'no') p.set(1); else if (a === 'slump') p.set(3); else if (a === 'story') p.set(2); };
        const calm = () => PK.forEach((k) => act(k, 'idle'));
        mus.onBeat((i) => {
          if (T.to < 0.5) return;
          const b = (k, f, amt = 0.012) => { P[k].set(f); bob[k] = amt; };
          if (ACT.clarice === 'dance') b('clarice', 1 + (i % 2), 0.025);
          if (ACT.clarice === 'bounce' && i % 2 === 0) b('clarice', i % 4 === 0 ? 3 : 0, 0.014);
          if (ACT.jack === 'nod') b('jack', i % 2 ? 2 : 1, 0.016);
          if (ACT.debbie === 'sing' && i % 2 === 0) b('debbie', i % 4 === 0 ? 2 : 3, 0.01);
          if (ACT.tengfei === 'sway' && i % 4 === 0) b('tengfei', 1, 0.006);
          for (const k of PK) if (ACT[k] === 'beat') bob[k] = 0.01;
        });
        W.tick((dt, t) => {
          for (const k of PK) {
            const p = P[k];
            bob[k] *= Math.exp(-dt * 9 * T.k);
            p.g.position.y = p.base.y + bob[k] * 1.4;
            p.g.position.x = p.base.x + (ACT[k] === 'no' ? Math.sin(t * 15) * 0.012 * Math.max(0, 1 - (t - noT) / 1.6) * T.k : 0);
            const sway = ACT[k] === 'sway' || ACT[k] === 'sing' || ACT[k] === 'bounce' ? 0.04 : 0.008;          // 平时也有一点点晃
            p.pivot.rotation.z = Math.sin(p.breath * (sway > 0.01 ? 1.3 : 0.6) + k.length) * sway;
          }
        });

        // ── 话筒：我们自己的手，从屏幕右下角伸进来（第一人称前景）；1d 转过来对着全班。贴图受光：子弹时间时也一起暗下去
        const handT = (url) => { const t = new THREE.TextureLoader().load(assetUrl(url)); t.colorSpace = THREE.SRGBColorSpace; return t; };
        const handMesh = (url, meta) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, meta.H / meta.W), new THREE.MeshBasicMaterial({ map: handT(url), alphaTest: 0.5, depthTest: false, depthWrite: false, transparent: true, fog: false })); m.renderOrder = 20; camera.add(m); return m; };          // 手离镜头最近，跟着环境光一起明暗（子弹时间时一起暗下去）
        const micA = handMesh(POP + 'mic_side.webp', META.mic_side), micB = handMesh(POP + 'mic_you.webp', META.mic_you);
        const MIC = { side: 1, sideTo: 1, you: 0, youTo: 0, close: 0, closeTo: 0 };
        W.tick((dt, t) => {
          MIC.side += (MIC.sideTo - MIC.side) * Math.min(1, dt * 3); MIC.you += (MIC.youTo - MIC.you) * Math.min(1, dt * 2.6);
          const d = 0.5, hh = d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), hw = hh * camera.aspect;
          const place = (m, k, size, dropX, dropY) => {          // 右下角对齐屏幕右下角；k=0 时退到屏幕外
            const w = hh * 2 * size, h = w * m.geometry.parameters.height;
            m.scale.setScalar(w); m.position.set(hw - w / 2 + 0.002 + (1 - k) * dropX * w, -hh + h / 2 - 0.002 - (1 - k) * dropY * h + Math.sin(t * 0.9) * 0.002 * T.k, -d);
            m.visible = k > 0.01; m.material.opacity = Math.min(1, k * 2); m.material.color.setScalar(0.32 + 0.6 * Math.min(1, St.spot.parent ? St.hemi.intensity : 1));
          };
          MIC.close += (MIC.closeTo - MIC.close) * Math.min(1, dt * 2.5);
          place(micA, MIC.side * (1 - MIC.you), 0.46 - 0.12 * MIC.close, 0.6, 0.9); micA.position.x += hh * 0.22 * MIC.close; micA.position.y -= hh * 0.16 * MIC.close;          // 特写时手退到右下角更远处，不挡人
          place(micB, MIC.you, 0.42, 0.3, 0.9); micB.position.y += hh * 0.16 * MIC.you;          // 抬到字幕带上面
        });
        const mic = (side, you = 0) => { MIC.sideTo = side; MIC.youTo = you; };

        // ── 1a：A 评弹、B 京剧、C 陕北民歌（课本图的顺序）
        const SLOTK = [{ kind: 'pingtan', name: 'Suzhou <i>pingtan</i>', f: 1, h: 0.42 }, { kind: 'opera', name: 'Beijing opera', f: 2, h: 0.55 }, { kind: 'xintianyou', name: 'Northern Shaanxi folk music', f: 0, h: 0.5 }];
        SLOTK.forEach((d, i) => St.placePerformer(i, POP + 'perf.webp', META.perf, d.f, d.h));
        const slotTags = [];
        const slotTop = (i) => { const F = St.flaps[i]; return new V3(F.stand.position.x, F.stand.position.y + (F.top || 0.4) + 0.04, F.stand.position.z); };

        // ── 镜头：平视人（听）；低头看书（核对）；1a 看一张图
        const CAM = { pos: new V3(), tgt: new V3(), fov: 40, from: null, t0: 0, dur: 1, orbit: 0, orbitV: 0 };
        const cur = { pos: new V3(-0.92, 1.9, 2.4), tgt: new V3(-0.92, 0, -0.1), fov: 40 };
        CAM.pos.copy(cur.pos); CAM.tgt.copy(cur.tgt);
        const shoot = (pos, tgt, fov = 40, dur = 2.0) => { CAM.from = { pos: cur.pos.clone(), tgt: cur.tgt.clone(), fov: cur.fov }; CAM.pos.copy(pos); CAM.tgt.copy(tgt); CAM.fov = fov; CAM.t0 = performance.now(); CAM.dur = Math.max(0.05, dur) * 1000; };
        const ZP = P.clarice.base.z;          // 人站的那条线
        const GROUP = (dur) => (MIC.closeTo = 0, shoot(new V3(-0.9, 0.27, ZP + 1.8), new V3(-0.9, 0.3, ZP), 40, dur));          // 几乎平视：书页上沿压成一条细线，不成一道横带          // 平视四个人
        const ON = (k, dur = 1.6) => { const h = head(k), P0 = P[k]; const cy = P0.h - 0.235; shoot(new V3(-0.9 + (h.x + 0.9) * 0.82, cy + 0.02, ZP + 1.0), new V3(h.x, cy, ZP), 34, dur); MIC.closeTo = 1; };          // 半身近景（后排也看得清脸和表情）：头顶留一点，腰以上在字幕带上面
        const GROUPC = () => { MIC.closeTo = 0; };
        const BOOK = (py, dur = 1.8, fov = 38) => { const a = St.page(725, py); shoot(new V3(a.x, a.y + 1.35, a.z + 0.95), a, fov, dur); };          // 低头看书上的一块
        const OPEN = (dur) => shoot(new V3(-0.92, 2.1, 2.2), new V3(-0.92, 0, -0.05), 40, dur);          // 整本书
        const SLOT = (i, dur = 1.8) => { const F = St.flaps[i]; const a = F.at; shoot(new V3(a.x * 0.8 - 0.18, a.y + 0.75, a.z + 1.15), new V3(a.x, a.y + 0.2, a.z - 0.05), 38, dur); };
        W.tick((dt, t) => {
          if (CAM.from) { const k = Math.min(1, (performance.now() - CAM.t0) / CAM.dur), e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2; cur.pos.lerpVectors(CAM.from.pos, CAM.pos, e); cur.tgt.lerpVectors(CAM.from.tgt, CAM.tgt, e); cur.fov = CAM.from.fov + (CAM.fov - CAM.from.fov) * e; if (k >= 1) CAM.from = null; }
          else { cur.pos.copy(CAM.pos); cur.tgt.copy(CAM.tgt); cur.fov = CAM.fov; }
          // 子弹时间：镜头绕着说话的人慢慢转（真的在 3D 里绕）
          CAM.orbitV += ((T.to < 0.5 ? 1 : 0) - CAM.orbitV) * Math.min(1, dt * 1.2);
          CAM.orbit += dt * CAM.orbitV * 0.075; if (T.to > 0.5) CAM.orbit *= Math.exp(-dt * 1.4);
          const off = cur.pos.clone().sub(cur.tgt), a = CAM.orbit;
          const p = new V3(off.x * Math.cos(a) - off.z * Math.sin(a), off.y, off.x * Math.sin(a) + off.z * Math.cos(a)).add(cur.tgt);
          p.x += Math.sin(t * 0.21) * 0.008 * T.k + W.pointer.x * 0.02; p.y += Math.sin(t * 0.33) * 0.004 * T.k - W.pointer.y * 0.01;
          camera.position.copy(p); camera.lookAt(cur.tgt);
          const fv = cur.fov * Math.max(1, 1.6 / camera.aspect) ** 0.85;          // 窄一点的屏幕（4:3）视野放宽
          if (Math.abs(camera.fov - fv) > 0.01) { camera.fov = fv; camera.updateProjectionMatrix(); }
        });

        // ── 书上写的东西：1b 的勾、1c 的答案（手写在书上，透明一层）
        const ink = {};
        const tick = (k) => { if (ink['k:' + k]) return; const [x, y] = BOX[k]; ink['k:' + k] = B.write('left', [x - 4, y - 6, x + 30, y + 22], '✓', { size: 1.3 }); };
        const untick = (k) => { ink['k:' + k]?.remove(); delete ink['k:' + k]; };
        const writeFav = (k, delay = 0) => { if (ink['f:' + k]) return; const y = FAV_Y[k]; ink['f:' + k] = B.write('left', [372, y - 40, 548, y - 6], FAV[k], { delay }); const c = COMMENT[k]; if (c) ink['c:' + k] = B.write('left', [c[0], c[1] - 40, c[0] + 180, c[1] - 6], c[2], { delay: delay + 0.6 }); };
        const clearInk = () => { for (const h of Object.values(ink)) h.remove(); for (const k of Object.keys(ink)) delete ink[k]; };
        // 点书上的框：1b 时老师可以替全班勾（左页是书的第一块网格）
        const ray = new THREE.Raycaster(); const pageMesh = B.group.children[0];
        const pagePx = (e) => { const r = W.canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera); const h = ray.intersectObject(pageMesh)[0]; return h ? [h.uv.x * 1450, (1 - h.uv.y) * 2048] : null; };
        const boxAt = (e) => { const p = pagePx(e); if (!p) return null; return KINDS.find((k) => { const [x, y] = BOX[k]; return p[0] > x - 10 && p[0] < x + 130 && p[1] > y - 14 && p[1] < y + 38; }) || null; };
        const onMove = (e) => { W.canvas.style.cursor = CH[ci].k === '1b' && boxAt(e) ? 'pointer' : ''; };
        const onClick = (e) => { if (CH[ci].k !== '1b') return; const k = boxAt(e); if (!k) return; if (ink['k:' + k]) untick(k); else tick(k); sfx.tick(); };
        W.canvas.addEventListener('pointermove', onMove); W.canvas.addEventListener('click', onClick);

        // ── 字幕
        const scrim = el('tk-scrim off');
        const sub = el('tk-sub off', '<div class="who"></div><div class="en"></div><div class="zh"></div>');
        const [subWho, subEn, subZh] = ['.who', '.en', '.zh'].map((q) => sub.querySelector(q));
        let SUBL = 0; const SUBS = ['英文', '英文+中文', '不显示'];
        const subLevel = () => { sub.classList.toggle('zhon', SUBL === 1); sub.style.visibility = SUBL === 2 ? 'hidden' : ''; };
        const fmt = (s) => s.replace(/⟨([^⟩]+)⟩/g, '<span class="rc">$1</span>').replace(/\{([^}]+)\}/g, '<span class="m">$1</span>');          // ⟨ ⟩ 是定语从句：揭晓以后下面一道淡蓝的线
        const showLine = (id, variant = 'en') => { const Ln = LINES[id]; sub.classList.remove('off'); scrim.classList.remove('off'); subWho.textContent = WHO[Ln.who]; subEn.innerHTML = fmt(variant === 'b' ? (Ln.b || Ln.en) : Ln.en); subEn.dataset.id = id; subZh.textContent = Ln.zh; subLevel(); };
        const showFrame = (html, zh = '') => { sub.classList.remove('off'); scrim.classList.remove('off'); subWho.textContent = ''; subEn.innerHTML = `<div class="fr">${html}</div>`; subEn.dataset.id = ''; subZh.textContent = zh; subLevel(); };
        const unmask = () => subEn.querySelectorAll('.m,.rc').forEach((m) => m.classList.add('on'));
        const hideSub = () => { sub.classList.add('off'); scrim.classList.add('off'); };
        subEn.addEventListener('click', () => { const id = subEn.dataset.id; if (id && LINES[id]) replay(); });
        let askEl = null;
        const ask = (q, zh = '') => { askEl?.remove(); askEl = el('tk-ask', `<div class="q">${q}</div>${zh && SUBL === 1 ? `<div class="zh">${zh}</div>` : ''}`); };
        const clearAsk = () => { askEl?.remove(); askEl = null; };
        // 人头上 / 脚下的字
        let tags = [];
        const clearTags = () => { tags.forEach((t) => W.untag(t)); tags = []; };
        const tag = (html, at, opts) => { const t = W.tag(html, at, opts); tags.push(t); return t; };

        // ── 对话的声音：一句一个文件；cues.json 给出时长和关键词从第几秒开始
        let CUES = FALLBACK; fetch(assetUrl(`${AUD}cues.json`)).then((r) => (r.ok ? r.json() : null)).then((j) => { if (j) CUES = j; }).catch(() => {});
        const AUDS = {}; for (const id of Object.keys(LINES)) { const a = new Audio(assetUrl(`${AUD}${id}.m4a`)); a.preload = 'auto'; a.onerror = () => { a._bad = true; }; AUDS[id] = a; }
        const V = { id: null, a: null, ft: 0, fplay: false, onKey: null, onEnd: null, keyDone: false };
        const vt = () => (V.a && !V.a._bad ? V.a.currentTime : V.ft);
        const vPlaying = () => (V.a && !V.a._bad ? !V.a.paused && !V.a.ended : V.fplay);
        const stopVoice = () => { if (V.a) V.a.pause(); V.fplay = false; V.id = null; V.onEnd = null; V.onKey = null; };
        const say = (id, { onKey, onEnd } = {}) => {
          stopVoice();
          Object.assign(V, { id, a: AUDS[id], ft: 0, fplay: true, onKey, onEnd, keyDone: false });
          if (!V.a._bad) { V.a.currentTime = 0; V.a.play().catch(() => { V.a._bad = true; }); }
          mus.duck(true);
        };
        const pauseVoice = () => { if (V.a && !V.a._bad) V.a.pause(); V.fplay = false; };
        const resumeVoice = () => { if (!V.id) return; if (V.a && !V.a._bad) V.a.play().catch(() => {}); else V.fplay = true; };
        W.tick((dt) => {
          if (!V.id) return;
          if (V.fplay && V.a?._bad) V.ft += dt;
          const c = CUES[V.id] || FALLBACK[V.id], t = vt();
          if (!V.keyDone && c.key != null && t >= c.key) { V.keyDone = true; V.onKey?.(); }
          const ended = V.a && !V.a._bad ? V.a.ended || (V.a.duration && t >= V.a.duration - 0.02) : t >= c.dur;
          if (ended) { const f = V.onEnd; V.id = null; V.fplay = false; mus.duck(false); f?.(); }
        });

        // ── 子弹时间：时间停、暗下去、追光锁住说话的人、音乐抽空
        let focusK = null;
        function freeze(on, k = focusK, instant = false) {
          T.to = on ? 0 : 1; if (instant) T.k = T.to;
          if (on) { focusK = k; light.focus(chest(k)); mus.setMuffle(true); mus.duck(true); sfx.swell?.(0.6); }
          else if (instant) light.normal(true);
        }
        // ── 揭晓：光放开变暖、那种音乐涌进来、那个人换姿势；一道金光落进书上的表格，写出答案
        let revealSeq = 0;
        const reveal = (k, kind, a, { line, my } = {}) => {
          St.mood(kind || '');          // 每种音乐一种光
          freeze(false); unmask(); light.reveal(chest(k)); mus.setMuffle(false);
          if (kind) mus.play(kind); else mus.stop(0.3);
          act(k, a);
          // 再听一遍：两秒多以后，音乐压低，这一整句原话再放一遍（跟读的机会），字幕是揭晓后的整句
          if (line) setTimeout(() => { if (my?.()) return; showLine(line); unmask(); say(line, { onEnd: () => { if (!my?.()) mus.duck(false); } }); mus.duck(true); }, 2200);
        };
        // 写进书里：一道金光从这个人身上落进书上的 1c 表格，镜头跟着低头，写出答案
        const writeShot = (k) => (st) => {
          hideSub(); mic(0); BOOK(1380, 1.8, 40);
          St.goldLine(chest(k), St.page(460, FAV_Y[k] - 22, 0.01), 1.3).then(() => { if (!st()) writeFav(k); });
        };

        // ── 放映：章节 → 镜头（shot）；line 的镜头说完自己接下一个，wait 的镜头等老师
        let ci = 0, si = 0, SID = 0, waiting = false;
        const gotoShot = (i, { seq = false } = {}) => {
          const ch = CH[ci]; si = i; const sh = ch.shots[i]; const my = ++SID; waiting = false; revealSeq++;
          const stale = () => my !== SID;
          clearAsk(); St.clearGold();
          sh.run?.(stale, seq);
          if (sh.line) {
            showLine(sh.line, sh.variant);
            say(sh.line, {
              onKey: sh.freeze ? () => { if (my === SID) freeze(true, sh.freeze); } : null,
              onEnd: () => { if (my !== SID) return; if (sh.wait || sh.freeze) { waiting = true; updCtl(); } else if (si < ch.shots.length - 1) setTimeout(() => { if (my === SID) gotoShot(si + 1, { seq: true }); }, sh.gap ?? 450); else { waiting = true; updCtl(); } },
            });
          } else { stopVoice(); waiting = !!sh.wait; }
          if (sh.auto) setTimeout(() => { if (my === SID && si < ch.shots.length - 1) gotoShot(si + 1, { seq: true }); }, sh.auto);          // 写完答案自己接下去
          updCtl();
        };
        const enterChapter = (i, at = 0) => {
          CH[ci]?.leave?.(); stopVoice(); clearAsk(); clearTags(); freeze(false, null, true);
          ci = i; chap.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === ci));
          CH[ci].enter?.();
          gotoShot(at === 'last' ? CH[ci].shots.length - 1 : at);
        };
        const next = () => { const ch = CH[ci]; if (si < ch.shots.length - 1) gotoShot(si + 1, { seq: true }); else if (ci < CH.length - 1) enterChapter(ci + 1); };
        const prev = () => {
          const sh = CH[ci].shots[si];
          if (sh.line && V.id && vt() > 1.2) { replay(); return; }          // 正说到一半：这一句从头再说
          if (si > 0) gotoShot(si - 1); else if (ci > 0) enterChapter(ci - 1, 'last');
        };
        const replay = () => { const sh = CH[ci].shots[si]; const id = sh.line || subEn.dataset.id; if (!id) return; freeze(false, null, true); if (sh.line) gotoShot(si); else say(id); };
        const toggle = () => { if (V.id) { if (vPlaying()) pauseVoice(); else resumeVoice(); updCtl(); } else next(); };

        // 1a 的翻盖
        const slotsReset = (n = 0) => St.flaps.forEach((F, i) => { const o = i < n; F.to = o ? 1 : 0; F.riseTo = o ? 1 : 0; if (!o) F.rise = 0; else if (F.rise < 0.99) F.rise = 1; if (!o && slotTags[i]) { W.untag(slotTags[i]); slotTags[i] = null; } });
        const slotOpen = (i) => { const F = St.flaps[i]; F.to = 1; F.riseTo = 1; F.delay = 0.45; mus.play(SLOTK[i].kind, { vol: 0.55 }); light.slot(F.at.clone().add(new V3(0, 0.2, 0))); sfx.whoosh?.(0.8, 0.1); slotTags[i] && W.untag(slotTags[i]); slotTags[i] = W.tag(`<div class="tk-name">${SLOTK[i].name}</div>`, () => slotTop(i)); };

        const base = () => { clearTags(); calm(); };
        const flapsShown = (on) => St.flaps.forEach((F) => { F.hinge.visible = on; F.stand.visible = on; });          // 1a 以后翻盖收走，书上的三张图露出来
        const listenSetup = () => { stand(true); mic(1); flapsShown(false); St.mood(''); };
        const feet = (k, html, click) => tag(`<div class="tk-foot${click ? ' click' : ''}">${html}</div>`, () => new V3(P[k].g.position.x, P[k].h + 0.1, P[k].g.position.z), { click });          // 每人头顶一句（不压在书上的印刷字上）
        const CH = [
          {
            k: '1a', name: '1a 课本上的三张图', enter: () => { stand(false); mic(0); hideSub(); slotsReset(0); flapsShown(true); light.dim(); },
            leave: () => { slotsReset(0); mus.stop(0.4); },
            shots: [
              { run: () => { base(); slotsReset(0); light.dim(); OPEN(2.4); hideSub(); mus.stop(0.3); } },
              ...[0, 1, 2].flatMap((i) => [
                { wait: true, run: () => { base(); slotsReset(i); light.dim(); SLOT(i); hideSub(); mus.play(SLOTK[i].kind, { vol: 0.55 }); } },
                { wait: true, run: (st, seq) => { base(); slotsReset(i); SLOT(i, seq ? 0.6 : 1.8); slotOpen(i); } },
              ]),
              { wait: true, run: () => { base(); slotsReset(3); light.normal(); mus.stop(1.2); const a = St.flaps[1].at; shoot(new V3(a.x, 0.7, a.z + 1.45), new V3(a.x, 0.2, a.z - 0.1), 40, 2); ask('What other kinds of music do you know?', '你还知道哪些种类的音乐？'); } },
            ],
          },
          {
            k: '1b', name: '1b 第一遍', enter: () => { listenSetup(); mus.stop(0.3); clearInk(); light.normal(); },
            shots: [
              { line: 'h1', variant: 'b', run: () => { base(); listenSetup(); GROUP(2.4); } },
              { line: 't1', variant: 'b', run: () => { ON('tengfei'); } },
              { line: 'h2', variant: 'b', run: () => { GROUP(1.4); } },
              { line: 'c1', variant: 'b', run: () => { ON('clarice'); } },
              { line: 'h3', variant: 'b', run: () => { GROUP(1.4); } },
              { line: 'j1', variant: 'b', run: () => { ON('jack'); } },
              { line: 'd1', variant: 'b', run: () => { ON('debbie'); } },
              { line: 'h4', variant: 'b', run: () => {} },
              { line: 'd2', variant: 'b', run: () => { ON('debbie', 0.8); } },
              { wait: true, run: () => { hideSub(); BOOK(915, 1.8, 34); mic(0); } },
              { wait: true, run: () => { hideSub(); BOOK(915, 0.8, 34); mic(0); SAID.forEach((k, i) => { if (!ink['k:' + k]) { const [x, y] = BOX[k]; ink['k:' + k] = B.write('left', [x - 4, y - 6, x + 30, y + 22], '✓', { size: 1.3, delay: i * 0.25 }); } }); KINDS.filter((k) => !SAID.includes(k)).forEach(untick); sfx.chime?.(); } },
            ],
          },
          {
            k: '1c', name: '1c 再听一遍', enter: () => { listenSetup(); mus.stop(0.3); light.normal(); for (const k of Object.keys(ink)) if (!k.startsWith('k:')) { ink[k].remove(); delete ink[k]; } },
            leave: () => { mus.stop(0.5); mus.setMuffle(false); },
            shots: [
              { line: 'h1', run: () => { base(); listenSetup(); GROUP(2); mus.stop(0.4); light.normal(); } },
              { line: 't1', freeze: 'tengfei', run: () => { base(); ON('tengfei'); mus.stop(0.4); light.normal(); } },
              { wait: true, run: (st, seq) => { if (!seq) { showLine('t1'); ON('tengfei', 0.1); } reveal('tengfei', 'folk', 'sway', { line: 't1', my: st }); } },
              { auto: 3800, run: (st) => writeShot('tengfei')(st) },
              { line: 'h2', run: () => { listenSetup(); GROUP(1.6); mus.stop(1.6); light.normal(); calm(); } },
              { line: 'c1', freeze: 'clarice', run: () => { listenSetup(); ON('clarice'); mus.stop(0.4); calm(); light.normal(); } },
              { wait: true, run: (st, seq) => { if (!seq) { showLine('c1'); ON('clarice', 0.1); } reveal('clarice', 'rock', 'dance', { line: 'c1', my: st }); act('jack', 'beat'); } },
              { auto: 3800, run: (st) => writeShot('clarice')(st) },
              { line: 'h3', run: () => { listenSetup(); GROUP(1.6); mus.stop(1.4); calm(); light.normal(); } },
              { line: 'j1', freeze: 'jack', run: () => { listenSetup(); ON('jack'); mus.stop(0.4); calm(); light.normal(); } },
              { wait: true, run: (st, seq) => { if (!seq) { showLine('j1'); ON('jack', 0.1); } reveal('jack', 'rap', 'nod', { line: 'j1', my: st }); act('clarice', 'beat'); act('tengfei', 'beat'); } },
              { auto: 3800, run: (st) => writeShot('jack')(st) },
              { line: 'd1', freeze: 'debbie', run: (st, seq) => { listenSetup(); ON('debbie'); light.normal(); if (!seq || mus.kind !== 'rap') { mus.play('rap'); act('jack', 'nod'); } } },
              { wait: true, run: (st, seq) => { if (!seq) { showLine('d1'); ON('debbie', 0.1); } reveal('debbie', null, 'no', { line: 'd1', my: st }); mus.cut(); St.blackout(0.55); sfx.crackle?.(0.4); act('jack', 'slump'); act('clarice', 'idle'); act('tengfei', 'idle'); } },
              { line: 'h4', run: () => { listenSetup(); act('jack', 'idle'); act('debbie', 'idle'); light.normal(); } },
              { line: 'd2', freeze: 'debbie', run: () => { listenSetup(); ON('debbie'); calm(); light.normal(); } },
              { wait: true, run: (st, seq) => { if (!seq) { showLine('d2'); ON('debbie', 0.1); } reveal('debbie', 'pop', 'sing', { line: 'd2', my: st }); act('clarice', 'bounce'); act('tengfei', 'sway'); act('jack', 'beat'); } },
              { wait: true, run: (st) => writeShot('debbie')(st) },
              { wait: true, run: () => { hideSub(); BOOK(1380, 1.8, 40); mic(0); light.normal(); mus.stop(1.5); calm(); PK.forEach((k, i) => writeFav(k, i * 0.2)); } },
            ],
          },
          {
            k: '1d', name: '1d 话筒给你', enter: () => { listenSetup(); mus.stop(0.4); light.normal(); },
            leave: () => { mic(1, 0); mus.stop(0.4); },
            shots: [
              { line: 'q1', wait: true, run: () => { base(); listenSetup(); ON('clarice', 1.4); setTimeout(() => mic(0, 1), 1200); } },
              { wait: true, run: () => { base(); mic(0, 1); GROUP(1.6); showFrame('I like music that <u>&nbsp;</u> . How about you?', '我喜欢……的音乐。你呢？'); } },
              { wait: true, run: () => { base(); mic(0, 1); GROUP(0.8); showFrame('Oh, I agree! &nbsp;/&nbsp; Well, I prefer …', '哦，我同意！／嗯，我更喜欢……');
                PK.forEach((k) => feet(k, `<b>music that</b>${CHOICES[k][0]}`, () => playChoice(k))); } },
            ],
          },
          {
            k: 'why', name: 'Why do we need music?', enter: () => { listenSetup(); mic(0); mus.stop(0.6); light.normal(); },
            shots: [
              { wait: true, run: () => { base(); mic(0); hideSub(); shoot(new V3(-0.9, 0.42, ZP + 2.3), new V3(-0.9, 0.46, ZP), 42, 2.4); ask('What do you like about music?', '你喜欢音乐的什么？');
                setTimeout(() => PK.forEach((k) => feet(k, `<b>music that</b>${CHOICES[k][0]}`)), 1200); } },
              { wait: true, run: () => { base(); mic(0); hideSub(); OPEN(3); ask('Why do we need music?', '我们为什么需要音乐？'); } },
            ],
          },
        ];

        // 1d：点谁脚下那一句，谁的音乐响起来，他回应
        const playChoice = (k) => {
          const [, kind, a] = CHOICES[k]; calm(); tags.forEach((t) => t.el.firstChild?.classList.toggle('on', t.el.textContent.includes(CHOICES[k][0])));
          St.mood(kind); mus.play(kind); act(k, a); light.reveal(chest(k)); PK.filter((x) => x !== k).forEach((x) => act(x, 'beat')); sfx.tick();
        };

        // ── 控制：章节（上面一排）+ ◀ 声音 下一步 ▶ 字幕（右下）；鼠标不动几秒就隐去
        const chap = el('tk-chap', CH.map((c, i) => `<button data-i="${i}">${c.name}</button>`).join(''));
        chap.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) enterChapter(+b.dataset.i); });
        const ctl = el('tk-ctl', '<button class="pv" title="上一步 / 这一句再听一遍（←）">◀</button><button class="vo" title="暂停 / 接着说（空格）"></button><button class="nx" title="下一步（→ / 空格）">下一步 ▶</button><button class="sb" title="字幕：英文 / 英文+中文 / 不显示"></button>');
        const [bPrev, bVoice, bNext, bSub] = ['.pv', '.vo', '.nx', '.sb'].map((q) => ctl.querySelector(q));
        let dead = false;
        function updCtl() {
          const ch = CH[ci]; bPrev.disabled = ci === 0 && si === 0; bNext.disabled = ci === CH.length - 1 && si === ch.shots.length - 1;
          bVoice.hidden = !V.id; bVoice.innerHTML = vPlaying() ? '<b>❚❚</b>暂停' : '<b>▶</b>接着说';
          bNext.classList.toggle('wait', waiting);
          bNext.textContent = waiting && ch.shots[si].freeze ? '揭晓 ▶' : waiting ? '接着来 ▶' : '下一步 ▶';
          bSub.textContent = `字幕：${SUBS[SUBL]}`;
        }
        const ui = setInterval(() => { if (!dead) updCtl(); }, 400);
        bPrev.onclick = prev; bNext.onclick = next; bVoice.onclick = () => toggle();
        bSub.onclick = () => { SUBL = (SUBL + 1) % 3; subLevel(); updCtl(); };
        const onKey = (e) => {
          if (e.target?.closest?.('input,textarea,[contenteditable]')) return;
          if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); next(); }
          else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
          else if (e.key === ' ') { e.preventDefault(); toggle(); }
        };
        addEventListener('keydown', onKey);
        let idleT = 0;
        const wake = (e) => { root.classList.remove('tk-idle'); clearTimeout(idleT); if (e?.target?.closest?.('.tk-ctl,.tk-chap,.ew-top')) return; idleT = setTimeout(() => root.classList.add('tk-idle'), 2600); };
        addEventListener('pointermove', wake);
        const wakeAudio = () => { sfx.resume(); if (ac.state === 'suspended') ac.resume(); }; addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);
        el('tk-note', '音乐：Kevin MacLeod《Cool Rock》《Chillin Hard》（CC BY 3.0）· Mseq《Harmony》，人声 Madam Snowflake（CC BY 3.0）· 《江河水》张培建演奏，David290 录音（CC BY-SA 4.0）· 梅兰芳《霸王别姬》1931 百代、魏钰卿《珍珠塔》1929 开明（公有领域）· 陕北民歌为合成占位 · 均为节选 · 对话：Kokoro 合成 · 人物和话筒的画：AI 生成');

        S.dispose = () => { dead = true; clearInterval(ui); stopVoice(); mus.dispose(); sfx.dispose?.(); St.dispose(); W.canvas.removeEventListener('pointermove', onMove); W.canvas.removeEventListener('click', onClick); removeEventListener('keydown', onKey); removeEventListener('pointermove', wake); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); clearTimeout(idleT); };
        S.state = () => ({ ci, si, ch: CH[ci].k, waiting, voice: V.id, t: +vt().toFixed(2), frozen: T.to < 0.5, music: mus.kind });
        S.go = (c, s = 0) => enterChapter(c, s);
        S.St = St; S.P = P; S.freeze = (on, k = 'clarice') => freeze(on, k); S.mus = mus; S.MIC = MIC; S.playChoice = playChoice;
        B.ready.then(() => enterChapter(0));
        wake();
      },
      dispose() { S.dispose?.(); W?.dispose(); style?.remove(); },
      update() {},
      debug: {
        get S() { return S; }, get at() { return S.state?.(); }, go: (c, s) => S.go?.(c, s),
        qa: [
          { name: '1a 翻盖盖着', run: () => S.go(0, 1), wait: 3 },
          { name: '1a 翻盖掀开', run: () => S.go(0, 2), wait: 3 },
          { name: '1b 第一遍', run: () => S.go(1, 0), wait: 3 },
          { name: '1b 打勾', run: () => S.go(1, 10), wait: 3 },
          { name: '1c 子弹时间', run: () => { S.go(2, 5); setTimeout(() => S.freeze(true, 'clarice'), 200); }, wait: 3 },
          { name: '1c 揭晓', run: () => S.go(2, 6), wait: 5 },
          { name: '1c 写进表格', run: () => S.go(2, 7), wait: 3 },
          { name: '1c 摆手说不', run: () => S.go(2, 13), wait: 3 },
          { name: '1d 话筒给你', run: () => S.go(3, 1), wait: 3 },
          { name: '大问题', run: () => S.go(4, 0), wait: 3 },
        ],
      },
    };
  },
};
