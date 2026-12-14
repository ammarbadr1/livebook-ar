// 英语 九年级上册 Unit 7 · Section A 1a–1d 听说 · 版本 C「一镜穿页」（试做，给作者比较用）。
// 课本第 62 页摊在台灯下的书桌上，是整节课的中枢：采访到谁，镜头就从课本 1c 表格里他（她）那一行穿进去，
// 进到只属于这个人的一小段现场（黑暗里一束光、一个人，半身近景，第一人称拿着话筒）。
//   听：英语先到，揭晓前字幕里的关键词只是一道光；说到关键词，时间停住——光收成一束打在脸上、浮尘停住、镜头慢慢推近，
//       背景声沉下去（低通），关键词只在声音里；老师按下一步揭晓：黑暗炸开成这种音乐的世界（民乐暖金水墨、摇滚琥珀逆光、
//       说唱冷青节拍光、流行粉橙夕阳），真录音从第一拍响起，人跟着拍子动；
//   再按：镜头退回课本，答案写进 1c 表格这一行。1b 是第一遍：四个人一口气听完（不停），回到书上勾 1b。
//   1a 在书上：三张图先蒙着，只听声音，揭晓时那张图亮起来、名字写上去。1d：话筒转向全班，书上方四个人等你说 I like music that…，
//   老师点谁，谁的音乐响、谁动起来。
// 人物和背景是 AI 生成的手绘风格图（每人 4 个姿势），在实时 3D 里重新打光（从图的轮廓算出柔和的法线，加轮廓光）。
// 课本页图是老师自己导入的（/books/yingyu-9s/hi/070.jpg、071.jpg）；对话朗读在本机 public/audio/yingyu-9s/u7a/local（不上线）。
import * as THREE from 'three';
import { englishWorld } from './kit/englishWorld.js';
import { openBook } from './kit/openBook.js';
import { u7music } from './kit/u7music.js';
import { createSfx } from './kit/sfx.js';
import { assetUrl } from './kit/assetUrl.js';

const IMG = '/english/u7c/';
const AUD = '/audio/yingyu-9s/u7a/local/';
const MUSIC = '/english/u7a/music/';
// 课本第 62 页上的位置（页图像素 1450 × 2048，从 PDF 量的）
const PG = {"d1a":[189,1709,680,1753],"d1b":[189,1754,965,1798],"rows":{"tengfei":[1196,1280],"clarice":[1280,1371],"jack":[1371,1465],"debbie":[1465,1555]},"table":[189,1112,1255,1555],"fav":{"tengfei":[366,1215,550,1251],"clarice":[366,1302,550,1339],"jack":[366,1394,550,1431],"debbie":[366,1487,550,1523]},"com":{"tengfei":[972,1215,1156,1251],"jack":[1015,1394,1199,1431],"debbie":[823,1468,1006,1505]},"name":{"tengfei":[200,1216,312,1259],"clarice":[200,1304,297,1346],"jack":[200,1396,265,1438],"debbie":[200,1488,304,1531]},"tick":{"classical":[188,878,222,915],"folk":[544,878,578,915],"pop":[872,878,906,915],"jazz":[188,929,222,965],"rock":[544,929,578,965],"rap":[872,929,906,965]},"pics":[[189,487,534,717],[548,487,892,717],[909,487,1254,717]],"h1a":[189,243,814,287],"h1b":[189,809,1114,853],"h1c":[189,1043,697,1086],"h1d":[189,1643,1041,1687]};
// 人物图：每张的像素宽高、腰的位置（横向，占宽的比例）、头的中心
const FIG = {"tengfei_talk":{"w":411,"h":489,"waist":0.5618,"head":[0.4584,0.1385]},"tengfei_sway":{"w":479,"h":488,"waist":0.6253,"head":[0.4782,0.1393]},"tengfei_listen":{"w":416,"h":492,"waist":0.4976,"head":[0.4701,0.1375]},"tengfei_think":{"w":352,"h":492,"waist":0.517,"head":[0.3741,0.1389]},"clarice_talk":{"w":335,"h":468,"waist":0.5836,"head":[0.4887,0.1455]},"clarice_dance1":{"w":530,"h":473,"waist":0.3698,"head":[0.4294,0.1691]},"clarice_dance2":{"w":477,"h":480,"waist":0.4182,"head":[0.5369,0.1477]},"clarice_listen":{"w":454,"h":476,"waist":0.5396,"head":[0.4659,0.1468]},"jack_talk":{"w":375,"h":489,"waist":0.5733,"head":[0.6004,0.1403]},"jack_nod1":{"w":378,"h":485,"waist":0.5728,"head":[0.6024,0.1456]},"jack_nod2":{"w":414,"h":497,"waist":0.5237,"head":[0.5265,0.1442]},"jack_slump":{"w":350,"h":489,"waist":0.5086,"head":[0.6763,0.1436]},"debbie_talk":{"w":368,"h":481,"waist":0.5231,"head":[0.4919,0.1405]},"debbie_no":{"w":377,"h":479,"waist":0.5199,"head":[0.4682,0.1385]},"debbie_sing":{"w":440,"h":479,"waist":0.4364,"head":[0.3735,0.1344]},"debbie_listen":{"w":374,"h":485,"waist":0.5107,"head":[0.4742,0.1404]}};

const WHO = { han: 'Han Lin', teng: 'Teng Fei', clar: 'Clarice', jack: 'Jack', deb: 'Debbie' };
const LINES = {
  h1: { who: 'han', en: 'Hey, everyone! The New Year School Concert is around the corner. We want to find out what kind of music everyone likes. How about you, Teng Fei?', zh: '大家好！新年校园音乐会快到了。我们想了解一下大家都喜欢什么样的音乐。你呢，滕飞？' },
  t1: { who: 'teng', en: 'I love traditional ⟨music that {tells a story}⟩, for example, {folk music}.', zh: '我喜欢讲故事的传统音乐，比如民间音乐。', b: 'I love traditional music that tells a story, for example, {folk} music.' },
  h2: { who: 'han', en: 'Folk music is great. What’s your favourite, Clarice?', zh: '民间音乐很棒。你最喜欢什么，克拉丽斯？', b: '{Folk} music is great. What’s your favourite, Clarice?' },
  c1: { who: 'clar', en: 'Of course it’s {rock}. I like ⟨music that I can dance to⟩.', zh: '当然是摇滚。我喜欢能跟着跳舞的音乐。' },
  h3: { who: 'han', en: 'What about you, Jack?', zh: '你呢，杰克？' },
  j1: { who: 'jack', en: 'Well, I need ⟨something that has a strong {rhythm}⟩, like {rap}. Wouldn’t you agree, Debbie?', zh: '嗯，我需要节奏感强的，比如说唱。你不同意吗，黛比？', b: 'Well, I need something that has a strong rhythm, like {rap}. Wouldn’t you agree, Debbie?' },
  d1: { who: 'deb', en: 'Hmm … I’m not that into {rap}.', zh: '嗯……我不怎么喜欢说唱。' },
  h4: { who: 'han', en: 'Then what kind of music do you like?', zh: '那你喜欢什么样的音乐？' },
  d2: { who: 'deb', en: 'I prefer ⟨music that I can sing along to⟩, so it’s {pop} for me.', zh: '我更喜欢能跟着唱的音乐，所以我选流行音乐。' },
  q1: { who: 'clar', en: 'What kind of music do you like?', zh: '你喜欢什么样的音乐？' },
  r_teng: { who: 'teng', en: 'Me too! I love ⟨music that tells a story⟩.', zh: '我也是！我喜欢讲故事的音乐。' },
  r_clar: { who: 'clar', en: 'Oh, I agree! I like ⟨music that I can dance to⟩.', zh: '我同意！我喜欢能跟着跳舞的音乐。' },
  r_jack: { who: 'jack', en: 'Me too! I need ⟨music that has a strong rhythm⟩.', zh: '我也是！我需要节奏感强的音乐。' },
  r_deb: { who: 'deb', en: 'Me too! I like ⟨music that I can sing along to⟩.', zh: '我也是！我喜欢能跟着唱的音乐。' },
  r_lyr: { who: 'deb', en: 'Oh, I agree! Songs with beautiful lyrics are the best.', zh: '我同意！歌词美的歌最好了。' },
  a_prefer: { who: 'clar', en: 'Well, I prefer ⟨music that I can dance to⟩.', zh: '嗯，我更喜欢能跟着跳舞的音乐。' },
  a_how: { who: 'clar', en: 'How about you?', zh: '你呢？' },
  rt_teng: { who: 'han', en: 'Teng Fei likes {folk music}. He loves traditional ⟨music that {tells a story}⟩.', zh: '滕飞喜欢民间音乐。他喜欢讲故事的传统音乐。' },
  rt_clar: { who: 'han', en: 'Clarice likes {rock}. She likes ⟨music that she can {dance to}⟩.', zh: '克拉丽斯喜欢摇滚。她喜欢能跟着跳舞的音乐。' },
  rt_jack: { who: 'han', en: 'Jack likes {rap}. He needs ⟨music that has a strong {rhythm}⟩.', zh: '杰克喜欢说唱。他需要节奏感强的音乐。' },
  rt_deb: { who: 'han', en: 'Debbie isn’t into {rap}. She prefers {pop}, ⟨music that she can {sing along to}⟩.', zh: '黛比不怎么喜欢说唱。她更喜欢流行音乐——能跟着唱的音乐。' },
};
const CUE0 = { r_teng: { dur: 3.2 }, r_clar: { dur: 3.4 }, r_jack: { dur: 3.4 }, r_deb: { dur: 3.4 }, r_lyr: { dur: 3.6 }, a_prefer: { dur: 2.9 }, a_how: { dur: 1.3 }, rt_teng: { dur: 5.2 }, rt_clar: { dur: 4.4 }, rt_jack: { dur: 4.4 }, rt_deb: { dur: 5.4 }, h1: { dur: 9.62 }, t1: { dur: 6.04, key: 2.1 }, h2: { dur: 3.37 }, c1: { dur: 4.37, key: 1.1 }, h3: { dur: 2.0 }, j1: { dur: 6.0, key: 2.36 }, d1: { dur: 2.97, key: 1.46 }, h4: { dur: 2.57 }, d2: { dur: 4.59, key: 2.92 }, q1: { dur: 2.6 } };
// 每个人：他（她）那一段现场的音乐和光、四个姿势、揭晓时写进表格的答案
const PEOPLE = {
  teng: { k: 'tengfei', genre: 'folk', col: 0xffc47a, poses: ['talk', 'sway', 'listen', 'think'], act: ['sway'], fav: 'folk', com: 'tells a story' },
  clar: { k: 'clarice', genre: 'rock', col: 0xff7a3a, poses: ['talk', 'dance1', 'dance2', 'listen'], act: ['dance1', 'dance2'], fav: 'rock' },
  jack: { k: 'jack', genre: 'rap', col: 0x46d6ff, poses: ['talk', 'nod1', 'nod2', 'slump'], act: ['nod1', 'nod2'], fav: 'rap', com: 'rhythm' },
  deb: { k: 'debbie', genre: 'pop', col: 0xff8fb0, poses: ['talk', 'no', 'sing', 'listen'], act: ['sing'], fav: 'pop', com: 'rap' },
};

const CSS = `
.c-sub{position:absolute;left:0;right:0;bottom:0;z-index:4;pointer-events:none;padding:17vh 8vw 6.5vh;text-align:center;background:linear-gradient(to top,rgba(6,5,4,.96) 0%,rgba(6,5,4,.86) 30%,rgba(6,5,4,.45) 62%,rgba(6,5,4,0) 100%);transition:opacity .5s}
.c-sub.blind .en,.c-sub.blind .zh{opacity:0}
.c-sub.solid{background:linear-gradient(to top,rgba(6,5,4,.99) 0%,rgba(6,5,4,.97) 48%,rgba(6,5,4,.6) 75%,rgba(6,5,4,0) 100%)}
.c-kw{transform:translate(-50%,-100%);font:italic 600 clamp(19px,1.56vw,28px)/1.2 Georgia,serif;color:rgba(255,230,190,.9);white-space:nowrap;text-align:center;text-shadow:0 1px 8px rgba(0,0,0,.9);padding:4px 14px 6px;border-radius:16px;background:radial-gradient(ellipse at center,rgba(12,9,6,.72) 0%,rgba(12,9,6,.5) 60%,rgba(12,9,6,0) 100%);transition:color .4s}
.c-kw.on{color:#ffcf7a;font-size:clamp(22px,1.85vw,33px)}
.c-scrim{position:absolute;left:0;right:0;bottom:0;height:30vh;z-index:3;pointer-events:none;opacity:0;transition:opacity .6s;background:linear-gradient(to top,rgba(10,8,6,.96) 0%,rgba(10,8,6,.82) 40%,rgba(10,8,6,0) 100%)}
.c-sub .en .rc{border-bottom:2px solid rgba(170,205,255,.6);padding-bottom:1px}
.c-sub .who{font:600 clamp(12px,1vw,15px)/1.4 "PingFang SC",sans-serif;letter-spacing:.14em;color:rgba(255,220,170,.82);text-transform:uppercase;margin-bottom:6px}
.c-sub .en{font:400 clamp(20px,1.85vw,32px)/1.45 Georgia,serif;color:#fff;text-shadow:0 1px 12px rgba(0,0,0,.8)}
.c-sub .en .gap{display:inline-block;min-width:3.4em;height:.18em;vertical-align:.1em;border-radius:3px;background:linear-gradient(90deg,rgba(255,206,120,.15),rgba(255,206,120,.95),rgba(255,206,120,.15));box-shadow:0 0 14px rgba(255,190,110,.9)}
.c-sub .en .k{color:#ffcf7a}
.c-sub .zh{font:500 clamp(14px,1.1vw,18px)/1.6 "PingFang SC",sans-serif;color:rgba(244,239,230,.8);margin-top:8px}
.c-sub.nozh .zh{display:none}
.c-sub.off{opacity:0}
.c-wipe{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(circle at var(--x,50%) var(--y,60%),rgba(255,236,200,1) 0,rgba(255,214,150,.9) 14%,rgba(255,190,110,.35) 32%,rgba(255,190,110,0) 60%)}
.c-q .k{color:#ffcf7a}
.c-q .gap{display:inline-block;min-width:4.2em;height:.16em;vertical-align:.12em;margin:0 .2em;border-radius:3px;background:linear-gradient(90deg,rgba(255,206,120,.2),rgba(255,206,120,.95),rgba(255,206,120,.2));box-shadow:0 0 16px rgba(255,190,110,.9)}
.c-q{position:absolute;left:50%;top:12vh;transform:translateX(-50%);z-index:4;pointer-events:none;text-align:center;font:600 clamp(26px,2.8vw,48px)/1.25 Georgia,serif;color:#fff;text-shadow:0 2px 22px rgba(0,0,0,.9);transition:opacity .6s;width:max-content;max-width:86vw}
.c-ends{position:absolute;left:0;right:0;bottom:0;z-index:5;padding:12vh 4vw 5vh;text-align:center;pointer-events:none;opacity:0;transition:opacity .5s;background:linear-gradient(to top,rgba(6,5,4,.96) 0%,rgba(6,5,4,.86) 45%,rgba(6,5,4,0) 100%);font:400 clamp(24px,2.35vw,40px)/1.6 Georgia,serif;color:rgba(255,255,255,.94)}
.c-ends.on{opacity:1}
.c-ends b{display:none}
.c-ends span{display:inline-block;margin:0 .55em;pointer-events:auto;cursor:pointer;border-bottom:2px solid rgba(255,206,120,.4);transition:color .4s,border-color .4s;text-shadow:0 1px 10px rgba(0,0,0,.9)}
.c-ends span:hover{color:#fff}
.c-ends span.on{color:#ffcf7a;border-color:#ffcf7a}
.c-qdim{position:absolute;left:0;right:0;top:0;height:34vh;z-index:3;pointer-events:none;opacity:0;transition:opacity .6s;background:linear-gradient(to bottom,rgba(6,5,4,.92),rgba(6,5,4,.7) 55%,rgba(6,5,4,0))}
.c-tag{transform:translate(-50%,-100%);font:italic 600 clamp(18px,1.5vw,26px)/1 Georgia,serif;color:#3d2415;white-space:nowrap;text-shadow:0 0 6px rgba(255,250,236,.9)}
.c-ctl{position:absolute;right:24px;bottom:22px;z-index:6;display:flex;gap:2px;padding:5px;border-radius:30px;background:rgba(10,8,6,.5);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:opacity .6s}
.c-ctl button{height:40px;min-width:40px;padding:0 13px;border-radius:20px;border:0;background:none;color:rgba(255,255,255,.88);font:500 14px "PingFang SC",sans-serif;cursor:pointer;white-space:nowrap}
.c-ctl button:hover{background:rgba(255,255,255,.1)}
.c-ctl .nx{background:rgba(255,255,255,.14);color:#fff;font-weight:600;padding:0 18px}
.c-ctl .nx.wait{background:#ffcf86;color:#1a1206}
.c-chap{position:absolute;left:50%;top:16px;transform:translateX(-50%);z-index:6;display:flex;gap:2px;transition:opacity .6s}
.c-chap button{border:0;background:none;color:rgba(244,239,230,.58);font:500 13px/1 "PingFang SC",sans-serif;padding:9px 11px;cursor:pointer;border-radius:16px}
.c-chap button.on{color:#ffcf86;background:rgba(255,255,255,.08)}
.ew-root.c-idle .c-ctl,.ew-root.c-idle .c-chap,.ew-root.c-idle .ew-top{opacity:0;pointer-events:none}
.ew-root.c-idle{cursor:none}
.c-credit{position:absolute;left:24px;bottom:8px;z-index:5;font:11px "PingFang SC",sans-serif;color:rgba(255,255,255,.3);pointer-events:none}
`;

export default {
  id: 'u7talkc',
  fig: 'Section A 1a',
  title: 'Feel the Rhythm：一镜穿页（版本 C）',
  flow: 'explore',
  ask: 'What do you like about music?',
  need: '课本是中枢，每个人一段现场。',
  conclusion: { crops: [{ page: 70, rect: [60, 360, 470, 570] }], quote: 'I like music that I can dance to.', src: '课本 · Unit 7 Section A' },

  create(opts = {}) {
    const group = new THREE.Group();
    let W = null, style = null, gone = false;
    const S = {};
    const BLIND = !!opts.blind, VER = BLIND ? 'D' : 'C';          // 版本 D：先听见，再看见（听的时候人不出现）
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7 Feel the Rhythm', title: `What do you like about music? · Section A 1a–1d（版本 ${VER}）`, unit: '', director: false, exposure: 1.0, bloom: { strength: 0.15, radius: 0.45, threshold: 0.94 }, vignette: 0.4 });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, scene, root } = W;
        const V3 = THREE.Vector3;
        const now = () => performance.now();
        const clamp01 = (x) => Math.min(1, Math.max(0, x));
        const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
        scene.background = new THREE.Color(0x050403);
        camera.near = 0.02; camera.far = 200; camera.fov = 30; camera.updateProjectionMatrix();
        const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; root.append(e); return e; };
        const sfx = createSfx();
        const ac = sfx.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const mus = u7music(ac, ac.destination, { rec: {
          rock: { url: assetUrl(MUSIC + 'rock.m4a'), bpm: 129.0, beat0: 0.081 },
          rap: { url: assetUrl(MUSIC + 'rap.m4a'), bpm: 80.0, beat0: 0.708 },
          pop: { url: assetUrl(MUSIC + 'pop.m4a'), bpm: 99.95, beat0: 0.557 },
          folk: { url: assetUrl(MUSIC + 'folk.m4a'), bpm: 100, beat0: 0 },
          opera: { url: assetUrl(MUSIC + 'opera.m4a') },
          pingtan: { url: assetUrl(MUSIC + 'pingtan.m4a') },
        } });
        const wakeAudio = () => { sfx.resume(); if (ac.state === 'suspended') ac.resume(); }; addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);

        // ── 课本：第 62–63 页摊在台灯下的书桌上
        const BK = openBook(W, { left: '/books/yingyu-9s/hi/070.jpg', right: '/books/yingyu-9s/hi/071.jpg', pageH: 2.6 });
        scene.add(BK.group);
        const hemi = new THREE.HemisphereLight(0xffe6c4, 0x120c08, 0.45); scene.add(hemi);
        const lamp = new THREE.SpotLight(0xffd29a, 26, 0, 0.62, 0.7, 1.6); lamp.position.set(-1.6, 3.6, 1.0); lamp.target.position.set(-0.9, 0, 0.2); scene.add(lamp, lamp.target);
        const bookView = (r, { fill = 0.9, el = 62, side = 'left' } = {}) => {
          const c = BK.center(side, r), wW = ((r[2] - r[0]) / BK.imgW) * BK.pageW, hW = ((r[3] - r[1]) / BK.imgH) * BK.pageH;
          const tf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), e = THREE.MathUtils.degToRad(el);
          const d = Math.max(wW / fill / (2 * tf * camera.aspect), (hW * Math.sin(e)) / fill / (2 * tf));
          return { tgt: c, pos: c.clone().add(new V3(0, Math.sin(e) * d, Math.cos(e) * d)) };
        };

        // ── 镜头：一个目标视角，飞过去或者直接切过去；停住时可以绕一点、推一点
        const R = { pos: new V3(0, 3, 3), tgt: new V3(), from: null, t0: 0, dur: 1, to: null, orbit: 0, orbitTo: 0, push: 0, pushTo: 0, shake: 0 };
        const fly = (v, dur = 1.6) => { R.from = { pos: R.pos.clone(), tgt: R.tgt.clone() }; R.to = v; R.t0 = now(); R.dur = dur * 1000; };
        const cut = (v) => { R.from = null; R.to = v; R.pos.copy(v.pos); R.tgt.copy(v.tgt); };
        W.tick((dt, t) => {
          if (R.to) {
            if (R.from) { const k = clamp01((now() - R.t0) / R.dur), e = ease(k); R.pos.lerpVectors(R.from.pos, R.to.pos, e); R.tgt.lerpVectors(R.from.tgt, R.to.tgt, e); if (k >= 1) R.from = null; }
            else { R.pos.copy(R.to.pos); R.tgt.copy(R.to.tgt); }
          }
          R.orbit += (R.orbitTo - R.orbit) * Math.min(1, dt * 0.6); R.push += (R.pushTo - R.push) * Math.min(1, dt * 0.7);
          const off = R.pos.clone().sub(R.tgt).applyAxisAngle(new V3(0, 1, 0), R.orbit).multiplyScalar(1 - R.push);
          camera.position.copy(R.tgt).add(off);
          if (R.shake > 0.001) { camera.position.x += Math.sin(t * 23) * R.shake * 0.01; camera.position.y += Math.sin(t * 31 + 1) * R.shake * 0.008; R.shake *= Math.exp(-dt * 6); }
          camera.lookAt(R.tgt);
        });

        // ── 每个人一小段现场（放在远处，互相看不见）：背景图、光柱、浮尘、人（重新打光的手绘图）、近处一个虚焦的话筒
        const loadTex = (url, srgb = true) => { const t = new THREE.TextureLoader().load(assetUrl(url)); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; return t; };
        // 从图的透明度算出柔和的法线（像一个鼓起来的软垫），让平面的人在光里有明暗和轮廓光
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
          if (tex.image && tex.image.width) run(); else tex.onUpdate = () => { tex.onUpdate = null; run(); };
        });
        const personMat = (tex) => {
          const m = new THREE.ShaderMaterial({
            uniforms: { map: { value: tex }, nmap: { value: null }, uAmb: { value: new THREE.Color(0.55, 0.55, 0.6) }, uKey: { value: new THREE.Color(0.9, 0.86, 0.8) }, uKeyDir: { value: new V3(-0.4, 0.5, 0.8).normalize() }, uRim: { value: new THREE.Color(0, 0, 0) }, uSpot: { value: 0 }, uSpotC: { value: new THREE.Vector2(0.5, 0.85) }, uSpotR: { value: 0.22 }, uGrey: { value: 0 }, uShow: { value: 1 }, uFlash: { value: new THREE.Color(0, 0, 0) } },
            transparent: true, depthWrite: false,          // 腰下淡出的那一段不挡住脚下那圈光（不然那圈光上留一道人形的硬边）
            vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
            fragmentShader: `uniform sampler2D map; uniform sampler2D nmap; uniform vec3 uAmb; uniform vec3 uKey; uniform vec3 uKeyDir; uniform vec3 uRim; uniform float uSpot; uniform vec2 uSpotC; uniform float uSpotR; uniform float uGrey; uniform float uShow; uniform vec3 uFlash; varying vec2 vUv;
              void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.5) discard;
                vec3 n = texture2D(nmap, vUv).xyz * 2.0 - 1.0; n = normalize(n + vec3(0.0, 0.0, 0.0001));
                float nl = max(dot(n, uKeyDir), 0.0) * 0.6 + 0.4;
                float sp = 1.0 - smoothstep(uSpotR * 0.55, uSpotR * 1.25, distance(vec2(vUv.x, vUv.y * 1.35), vec2(uSpotC.x, uSpotC.y * 1.35)));
                vec3 lit = uAmb + uKey * nl * mix(1.0, sp, uSpot);
                float edge = pow(clamp(1.0 - n.z, 0.0, 1.0), 1.6);
                vec3 col = c.rgb * lit + uRim * edge * 0.55 * (0.6 + 0.4 * max(dot(normalize(n.xy + 1e-4), normalize(-uKeyDir.xy + 1e-4)), 0.0));
                float g = dot(col, vec3(0.3, 0.59, 0.11)); col = mix(col, vec3(g), uGrey);
                float waist = smoothstep(0.05, 0.32, vUv.y);          // 腰下面那一刀淡进暗处，不留一条硬边
                float nz = fract(sin(dot(floor(vUv * vec2(150.0, 210.0)), vec2(12.9898, 78.233))) * 43758.5453);
                float vis = smoothstep(nz - 0.06, nz + 0.06, uShow * 1.12 - 0.06); if (vis < 0.01) discard;
                gl_FragColor = vec4(col + uFlash, waist * vis); }`,
          });
          normalFrom(tex).then((n) => { m.uniforms.nmap.value = n; });
          return m;
        };
        const beamTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); const h = x.getImageData(0, 0, 64, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 64; i++) { const k = (j * 64 + i) * 4 + 3, e = Math.sin((i / 63) * Math.PI) ** 2.2; h.data[k] *= e; } x.putImageData(h, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,240,220,.5)'); r.addColorStop(1, 'rgba(255,240,220,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const micTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.filter = 'blur(7px)'; const r = x.createRadialGradient(110, 100, 10, 128, 128, 100); r.addColorStop(0, '#5f5a53'); r.addColorStop(0.6, '#2c2925'); r.addColorStop(1, '#151311'); x.fillStyle = r; x.beginPath(); x.arc(128, 128, 96, 0, 7); x.fill(); x.lineWidth = 7; x.strokeStyle = 'rgba(255,226,180,.55)'; x.beginPath(); x.arc(128, 128, 92, Math.PI * 1.05, Math.PI * 1.7); x.stroke(); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.12)'; for (let i = -4; i <= 4; i++) { x.beginPath(); x.moveTo(60, 128 + i * 15); x.lineTo(196, 128 + i * 15); x.stroke(); } x.filter = 'none'; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();          // 虚焦的话筒头：网罩上一道受光的边，认得出是话筒
        const PLATE = { hall: loadTex(IMG + 'pl/hall.webp'), void: loadTex(IMG + 'pl/void.webp'), folk: loadTex(IMG + 'pl/folk.webp'), rock: loadTex(IMG + 'pl/rock.webp'), rap: loadTex(IMG + 'pl/rap.webp'), pop: loadTex(IMG + 'pl/pop.webp') };
        // 版本 D：说话的人还没出现时，他（她）的声音是站在那里的一团暖光尘，跟着音节一胀一缩；揭晓时光尘聚成这个人
        const MOTE_N = 1100;
        const makeMotes = (s) => {
          const g = new THREE.BufferGeometry(), home = new Float32Array(MOTE_N * 3), seed = new Float32Array(MOTE_N * 4), pos = new Float32Array(MOTE_N * 3);
          for (let k = 0; k < MOTE_N; k++) {          // 先用一个大致的人形（头 + 上身），图载入以后换成这个人真实的轮廓
            if (Math.random() < 0.22) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 0.17; home.set([Math.cos(a) * r, 1.24 + Math.sin(a) * r * 1.2, 0], k * 3); }
            else { const y = 0.12 + Math.random() * 0.92, hw = 0.44 - (y - 0.12) * 0.14; home.set([(Math.random() * 2 - 1) * hw, y, 0], k * 3); }
            seed.set([Math.random(), Math.random(), Math.random(), Math.random()], k * 4);
          }
          g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('home', new THREE.BufferAttribute(home, 3)); g.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
          const mat = new THREE.ShaderMaterial({
            uniforms: { uT: { value: 0 }, uAmp: { value: 0 }, uConv: { value: 0 }, uA: { value: 0 }, uCol: { value: new THREE.Color(s.p.col) }, uMap: { value: dotTex }, uScale: { value: 400 } },
            transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
            vertexShader: `attribute vec3 home; attribute vec4 seed; uniform float uT; uniform float uAmp; uniform float uConv; uniform float uScale; varying float vB; varying float vBig;
              void main(){ float ph = seed.x * 6.2831;
                vec3 c = vec3(home.x * 0.6, home.y, 0.0);
                float r = 0.12 + 0.3 * seed.y + uAmp * 0.34 * seed.z;
                c.x += sin(uT * (0.3 + 0.45 * seed.z) + ph) * r; c.z += cos(uT * (0.25 + 0.4 * seed.y) + ph) * r * 0.7;
                c.y += sin(uT * 0.45 + ph * 1.7) * 0.1 + (fract(seed.w + uT * 0.025) - 0.5) * 0.28 + uAmp * 0.06 * (seed.y - 0.5);
                vec3 p = mix(c, home, smoothstep(0.0, 1.0, uConv));
                vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
                float tw = 0.6 + 0.4 * sin(uT * (1.6 + 3.0 * seed.y) + ph);
                vBig = step(0.86, seed.w) * (1.0 - uConv);          // 一部分是失焦的大光斑，像光柱里的尘
                vB = tw * (0.5 + 1.1 * uAmp * (0.4 + seed.z) + 0.5 * uConv) * mix(1.0, 0.28, vBig);
                gl_PointSize = mix(0.026 + 0.05 * seed.y * seed.y, 0.13 + 0.1 * seed.z, vBig) * (1.0 + 0.6 * uAmp) * uScale / -mv.z; }`,
            fragmentShader: `uniform sampler2D uMap; uniform vec3 uCol; uniform float uA; varying float vB; varying float vBig;
              void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(mix(uCol, vec3(1.0, 0.93, 0.82), mix(0.45, 0.15, vBig)) * vB, t.a * uA); }`,
          });
          const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.position.z = 0.05; pts.renderOrder = 3; s.g.add(pts);
          const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: dotTex, color: s.p.col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); glow.position.set(0, 0.95, -0.05); glow.renderOrder = 2; s.g.add(glow);          // 胸口高度一团柔光，跟着声音一胀一缩
          // 图载入以后，按这个人说话那张图的轮廓重新撒光尘的落点
          const fit = () => {
            const m = s.poses.talk, img = m?.material.uniforms.map.value?.image; if (!img || !img.width) return false;
            try {
              const cw = 80, chh = Math.round((cw * img.height) / img.width), cv = document.createElement('canvas'); cv.width = cw; cv.height = chh;
              const x = cv.getContext('2d'); x.drawImage(img, 0, 0, cw, chh); const d = x.getImageData(0, 0, cw, chh).data, inside = [];
              for (let j = 0; j < chh * 0.84; j++) for (let i = 0; i < cw; i++) if (d[(j * cw + i) * 4 + 3] > 140) inside.push([i / cw, j / chh]);
              if (inside.length < 50) return true;
              const w = m.geometry.parameters.width, h = m.geometry.parameters.height;
              for (let k = 0; k < MOTE_N; k++) { const [u, v] = inside[(Math.random() * inside.length) | 0]; home.set([m.position.x + (u - 0.5) * w + (Math.random() - 0.5) * 0.012, m.position.y + (0.5 - v) * h, (Math.random() - 0.5) * 0.04], k * 3); }
              g.attributes.home.needsUpdate = true;
            } catch { /* file:// 下取不到像素：留着大致的人形 */ }
            return true;
          };
          return { pts, mat, glow, fit, fitted: false, t: 0, amp: 0, conv: 0, a: 0, aTo: 0 };
        };
        const ENV = {};          // 每句话的响度包络（每秒 60 个点），从同一个录音文件解出来；取不到就用一个像说话的起伏
        const envOf = (id) => {
          if (ENV[id]) return ENV[id]; const o = (ENV[id] = { e: null });
          fetch(assetUrl(`${AUD}${id}.m4a`)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 24000).decodeAudioData(b)).then((ab) => {
            const d = ab.getChannelData(0), hop = Math.round(ab.sampleRate / 60), n = Math.floor(d.length / hop), e = new Float32Array(n); let mx = 1e-4;
            for (let i = 0; i < n; i++) { let q = 0; for (let j = 0; j < hop; j++) { const v = d[i * hop + j]; q += v * v; } e[i] = Math.sqrt(q / hop); if (e[i] > mx) mx = e[i]; }
            for (let i = 0; i < n; i++) e[i] = Math.min(1, e[i] / (mx * 0.75)); o.e = e;
          }).catch(() => {});
          return o;
        };
        const SL = {};
        Object.entries(PEOPLE).forEach(([key, p], i) => {
          const g = new THREE.Group(); g.position.set(60 + i * 40, 0, 0); scene.add(g);
          const H = 1.45;          // 说话那张图在场景里的高度（腰到头顶）
          const base = FIG[`${p.k}_talk`], kpx = H / base.h;
          // 背景：远处一张大图（平时是暗的空场，揭晓时换成这种音乐的世界）
          const plateGeo = new THREE.PlaneGeometry(16, 9);
          const pv = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({ map: PLATE.hall, transparent: true, depthWrite: false, fog: false, color: 0xffffff }));
          const pg = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({ map: PLATE[p.genre], transparent: true, opacity: 0, depthWrite: false, fog: false }));
          pv.position.set(0, 1.0, -6); pg.position.set(0, 1.0, -5.99); pv.renderOrder = -2; pg.renderOrder = -1; g.add(pv, pg);
          // 光柱：揭晓时这种音乐的光（从背后上方打下来，跟着拍子扫）
          const beams = Array.from({ length: 6 }, (_, j) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 7), new THREE.MeshBasicMaterial({ map: beamTex, color: p.col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.position.set(-2.6 + j * 1.05, 4.2, -2.4); m.geometry.translate(0, -3.5, 0); m.userData.base = (j - 2.5) * 0.16; g.add(m); return m; });
          // 停住时那一束顶光
          const spot = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 5), new THREE.MeshBasicMaterial({ map: beamTex, color: 0xeef2ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); spot.geometry.translate(0, -2.5, 0); spot.position.set(0, 4.3, -0.5); g.add(spot);
          // 浮尘
          const n = 90, pos = new Float32Array(n * 3); for (let k = 0; k < n; k++) pos.set([(Math.random() - 0.5) * 1.4, 0.3 + Math.random() * 2.4, -0.4 + Math.random() * 1.2], k * 3);          // 只在人周围那一柱光里
          const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          const dust = new THREE.Points(dg, new THREE.PointsMaterial({ map: dotTex, color: 0xffe6c8, size: 0.03, transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending })); dust.frustumCulled = false; g.add(dust);
          // 人：每个姿势一张图，用同一个比例；腰对在同一个点上
          const poses = {};
          for (const name of p.poses) {
            const f = FIG[`${p.k}_${name}`]; if (!f) continue;
            const w = f.w * kpx, h = f.h * kpx, mat = personMat(loadTex(`${IMG}ch/${p.k}_${name}.webp`));
            mat.uniforms.uSpotC.value.set(f.head[0], 1 - f.head[1]);
            const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set((0.5 - f.waist) * w, h / 2 - 0.02, 0); m.visible = false; g.add(m); poses[name] = m;
          }
          const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ map: dotTex, color: 0xfff0dc, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, -0.01, 0.1); g.add(pool);          // 脚下一圈淡淡的光：人站在地上，不是飘在黑里
          // 近处的话筒（第一人称，虚焦，压暗）
          const mic = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: micTex, transparent: true, depthWrite: false })); mic.position.set(0.27, 0.5, 2.6); g.add(mic);
          const micYou = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: micTex, transparent: true, depthWrite: false, opacity: 0 })); micYou.position.set(0, 0.5, 3.15); g.add(micYou);          // 1d：话筒转过来对着你（全班）
          const handle = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.5), new THREE.MeshBasicMaterial({ color: 0x15130f })); handle.position.set(0.3, 0.24, 2.62); handle.rotation.z = -0.15; g.add(handle);
          SL[key] = { key, p, g, pv, pg, beams, spot, dust, pool, mic, handle, micYou, poses, cur: null, mode: 'off', genreA: 0, beamA: 0, spotA: 0, frozen: false, beat: 0, H, show: 1, mat: null, view: () => ({ tgt: g.position.clone().add(new V3(0, H * 0.62, 0)), pos: g.position.clone().add(new V3(0, H * 0.72, 4.7)) }) };
        });
        if (BLIND) for (const s of Object.values(SL)) s.motes = makeMotes(s);
        const pose = (s, name) => { if (s.cur === name) return; for (const [k, m] of Object.entries(s.poses)) m.visible = k === name; s.cur = name; };
        // Debbie 说不喜欢说唱的时候，Jack 从左边探半个身子进来，蔫了（从版本 B 搬过来）
        const peek = (() => {
          const f = FIG.jack_slump, kpx = SL.deb.H / FIG.jack_talk.h, w = f.w * kpx, h = f.h * kpx, mat = personMat(loadTex(`${IMG}ch/jack_slump.webp`));
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(-1.55, h / 2 - 0.02, 0.45); m.visible = false; SL.deb.g.add(m);
          return { m, x: -1.95, xTo: -1.95 };
        })();
        W.tick((dt) => { peek.x += (peek.xTo - peek.x) * Math.min(1, dt * 5); peek.m.position.x = peek.x; peek.m.visible = peek.x > -1.9; });
        // 现场的三种光：听（柔和的冷暖光）、停住（顶光一束，其余都暗下去）、揭晓（这种音乐的光和背景）
        const LOOK = {
          listen: { amb: [0.55, 0.53, 0.55], key: [0.95, 0.9, 0.82], spot: 0, plate: 0.34, genre: 0, beams: 0, top: 0, rim: 0, vig: 0.4 },          // 听：远处是走廊，暗暗的、暖的
          freeze: { amb: [0.07, 0.07, 0.09], key: [1.55, 1.5, 1.45], spot: 1, plate: 0.03, genre: 0, beams: 0, top: 0.6, rim: 0, vig: 0.68 },          // 停住：一下子全黑，只剩一束偏冷的窄光
          reveal: { amb: [0.55, 0.5, 0.52], key: [1.05, 0.98, 0.9], spot: 0, plate: 0, genre: 0.82, beams: 1, top: 0, rim: 0.8, vig: 0.36 },
        };
        const setLook = (s, name) => { s.mode = name; s.look = LOOK[name]; };
        W.tick((dt, t) => {
          for (const s of Object.values(SL)) {
            const L = s.look; if (!L) continue;
            const k = Math.min(1, dt * (s.mode === 'freeze' ? 5 : 3));
            for (const m of Object.values(s.poses)) {
              const u = m.material.uniforms;
              u.uAmb.value.lerp(new THREE.Color(...L.amb).multiply(new THREE.Color(s.mode === 'reveal' ? s.p.col : 0xffffff).lerp(new THREE.Color(0xffffff), 0.6)), k);
              u.uKey.value.lerp(new THREE.Color(...L.key), k); u.uSpot.value += (L.spot - u.uSpot.value) * k;
              u.uRim.value.lerp(new THREE.Color(s.p.col).multiplyScalar(L.rim * ({ folk: 0.4, pop: 0.55 }[s.p.genre] ?? 1) * (s.mode === 'reveal' ? 0.9 + 0.5 * s.beat : 0.6)), k);          // 亮的世界里轮廓光收着点，白校服不起白晕
            }
            s.pv.material.color.setScalar(s.pv.material.color.r + (L.plate - s.pv.material.color.r) * k);
            s.genreA += (L.genre - s.genreA) * Math.min(1, dt * 4); s.pg.material.opacity = s.genreA;
            s.beamA += (L.beams - s.beamA) * Math.min(1, dt * 4);
            s.beams.forEach((b, j) => { b.material.opacity = s.beamA * (0.18 + 0.3 * s.beat) * (j % 2 ? 0.8 : 1); b.rotation.z = b.userData.base + Math.sin(t * 0.9 + j) * 0.18 * s.beamA; });
            s.spotA += (L.top - s.spotA) * k; s.spot.material.opacity = s.spotA; s.spot.scale.x += ((s.mode === 'freeze' ? 0.62 : 1) - s.spot.scale.x) * k;
            if (s === active && L.vig != null) W.lens.uniforms.uVig.value += (L.vig - W.lens.uniforms.uVig.value) * k;
            s.pool.material.opacity += ((s.mode === 'freeze' ? 0.45 : s.mode === 'reveal' ? 0.1 : 0.22) - s.pool.material.opacity) * k;
            s.beat *= Math.exp(-dt * 5);
            s.micYou.material.opacity += ((s.micYou.userData.on ? 1 : 0) - s.micYou.material.opacity) * Math.min(1, dt * 4);
            const dA = s.mode === 'freeze' ? 0.75 : s.mode === 'reveal' ? 0.3 : 0.12; s.dust.material.opacity += (dA - s.dust.material.opacity) * k;          // 停住时浮尘在那束光里看得见
            if (!s.frozen) { const a = s.dust.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * 0.05; if (y > 3.2) y = 0; a.setY(i, y); } a.needsUpdate = true; }
          }
        });
        if (BLIND) W.tick((dt) => {
          const scale = W.renderer.domElement.height / 2;
          for (const s of Object.values(SL)) {
            const M = s.motes; if (!M) continue;
            if (!M.fitted) M.fitted = M.fit();
            // 这个人正在说的那句话有多响
            let amp = 0; const a = voice, L = a && LINES[a.lid];
            if (s === active && L && L.who === s.key && s.show < 1) {
              const t = a.failed ? (now() - a.t0) / 1000 : a.currentTime, E = ENV[a.lid]?.e, dur = (CUES[a.lid] || CUE0[a.lid] || { dur: 3 }).dur;
              if (!a.paused || a.failed) amp = E ? E[Math.min(E.length - 1, Math.floor(t * 60))] || 0 : t < dur - 0.25 ? Math.max(0, Math.sin(t * 9.5) * Math.sin(t * 2.3 + 1)) : 0;
            }
            M.amp += (amp - M.amp) * Math.min(1, dt * 22);
            if (!s.frozen) M.t += dt * (1 + M.amp * 1.4);
            if (s.mat) {          // 揭晓：光尘往人形里收（0.55 秒），人从光尘里显出来，带一下暖光
              s.mat.t += dt; const q = s.mat.t;
              M.conv = Math.min(1, q / 0.55); s.show = Math.min(1, Math.max(0, (q - 0.38) / 0.5)); M.a = q < 0.6 ? 0.95 + q : Math.max(0, 1.55 - (q - 0.6) * 2.2);
              const f = (1 - s.show) * (s.show > 0 ? 1 : 0); for (const m of Object.values(s.poses)) m.material.uniforms.uFlash.value.setHex(s.p.col).lerp(new THREE.Color(0xfff2dc), 0.5).multiplyScalar(f * 0.75);
              if (q > 1.4) { s.mat = null; M.a = M.aTo = 0; }
            } else { M.a += (M.aTo - M.a) * Math.min(1, dt * 4); }
            for (const m of Object.values(s.poses)) m.material.uniforms.uShow.value = s.show;
            const U = M.mat.uniforms; U.uT.value = M.t; U.uAmp.value = s.frozen ? 0 : M.amp; U.uConv.value = M.conv; U.uA.value = M.a * (s === active ? 1 : 0); U.uScale.value = scale;
            M.pts.visible = U.uA.value > 0.003;
            M.glow.visible = M.pts.visible; M.glow.material.opacity = U.uA.value * (s.frozen ? 0.1 : 0.13 + M.amp * 0.3) * (1 - M.conv * 0.6); M.glow.scale.setScalar(0.9 + M.amp * 0.25);
            if (s === active && s.show < 1 && !s.mat) s.pool.material.opacity = Math.max(s.pool.material.opacity, 0.2 + M.amp * 0.35);          // 脚下那圈光也跟着声音亮一下
          }
        });
        const hideFor = (s) => { if (!BLIND || !s.motes) return; s.show = 0; s.mat = null; s.motes.conv = 0; s.motes.aTo = 0.9; s.motes.a = Math.max(s.motes.a, 0.3); for (const m of Object.values(s.poses)) m.material.uniforms.uFlash.value.setRGB(0, 0, 0); };
        const showFor = (s) => { if (!s.motes) return; s.show = 1; s.mat = null; s.motes.aTo = 0; s.motes.a = 0; for (const m of Object.values(s.poses)) m.material.uniforms.uFlash.value.setRGB(0, 0, 0); };
        // 揭晓以后人跟着拍子动：换姿势 + 轻轻一压
        let actOn = null;
        mus.onBeat((i) => {
          const s = actOn; if (!s || s.mode !== 'reveal' || s.talking) return;
          s.beat = 1; R.shake = (s.p.genre === 'rock' ? 0.8 : s.p.genre === 'rap' ? 0.6 : 0.25) * (active === LUA ? 0.5 : 1);
          const acts = s.p.act; pose(s, acts[i % acts.length]);
          const m = s.poses[s.cur]; if (m) { m.scale.y = 0.975; setTimeout(() => { m.scale.y = 1; }, 90); }
        });

        // ── 字幕（我们自己排）：{ } 里的词揭晓前是一道光
        const sub = el('c-sub off nozh', '<div class="who"></div><div class="en"></div><div class="zh"></div>');
        let SUBL = 0;
        const fmt = (s, shown) => s.replace(/⟨([^⟩]+)⟩/g, (m, w) => (shown ? `<span class="rc">${w}</span>` : w)).replace(/\{([^}]+)\}/g, (m, w) => (shown ? `<span class="k">${w}</span>` : '<span class="gap"></span>'));          // 揭晓以后，that 引出的那半句下面一道细线（这一单元的定语从句）
        const showLine = (id, { shown = false, first = false } = {}) => { const L = LINES[id]; sub.querySelector('.who').textContent = WHO[L.who]; sub.querySelector('.en').innerHTML = fmt(first && L.b ? L.b : L.en, shown); sub.querySelector('.zh').textContent = L.zh; sub.classList.toggle('off', SUBL === 3); sub.classList.toggle('nozh', SUBL !== 2); sub.dataset.id = id; };
        const hideSub = () => sub.classList.add('off');
        const solidSub = (on) => sub.classList.toggle('solid', on);          // 镜头在书上时字幕底下是实的，不压书上的印刷字
        let CUES = CUE0; fetch(assetUrl(`${AUD}cues.json`)).then((r) => (r.ok ? r.json() : null)).then((j) => { if (j) CUES = j; }).catch(() => {});
        let voice = null;
        const say = (id, { onKey, onEnd } = {}) => {
          voice?.pause(); const a = new Audio(assetUrl(`${AUD}${id}.m4a`)); voice = a; a.lid = id; if (BLIND) envOf(id);
          const c = CUES[id] || CUE0[id] || { dur: 3 }; let keyDone = !onKey, ended = false, t0 = now(); a.t0 = t0;
          const fin = () => { if (ended) return; ended = true; onEnd?.(); };
          a.onended = fin; a.onerror = () => { a.failed = true; };
          a.play().catch(() => { a.failed = true; });
          const off = W.tick(() => {
            if (voice !== a) { off(); return; }
            const t = a.failed ? (now() - t0) / 1000 : a.currentTime;
            if (!keyDone && c.key != null && t >= c.key + 0.35) { keyDone = true; onKey(); }
            if (a.failed && t >= c.dur) { off(); fin(); }
          });
          return a;
        };
        const stopVoice = () => { voice?.pause(); voice = null; };

        // ── 书上：1a 三张图先蒙着（暗的一层），1b 勾、1c 写答案（openBook 的荧光笔和手写）
        const veilTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 176; const x = c.getContext('2d'); x.fillStyle = '#e8dec8'; x.fillRect(0, 0, 256, 176); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${i % 2 ? '120,95,60' : '255,250,240'},${0.04 + ((i * 0.37) % 1) * 0.05})`; x.fillRect((i * 97) % 256, (i * 53) % 176, 2, 1); } x.fillStyle = 'rgba(120,90,55,.35)'; x.font = '600 96px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 128, 92); x.strokeStyle = 'rgba(120,90,55,.25)'; x.lineWidth = 3; x.strokeRect(4, 4, 248, 168); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();          // 1a：三张图先用一张暖白的纸卡盖死（只听声音）
        const veils = PG.pics.map((r) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: veilTex, transparent: true, opacity: 0.98, depthWrite: false }));
          const c = BK.center('left', r), w = ((r[2] - r[0]) / BK.imgW) * BK.pageW, h = ((r[3] - r[1]) / BK.imgH) * BK.pageH;
          m.scale.set(w * 1.02, h * 1.04, 1); m.rotation.x = -Math.PI / 2; m.position.copy(c).add(new V3(0, 0.012, 0)); m.renderOrder = 4; scene.add(m); m.userData.a = 0.98; m.userData.to = 0.98; return m;
        });
        W.tick((dt) => { for (const v of veils) { v.userData.a += (v.userData.to - v.userData.a) * Math.min(1, dt * 2.5); v.material.opacity = v.userData.a; v.visible = v.userData.a > 0.01; } });
        const picTags = PG.pics.map((r, i) => { const t = W.tag(`<div class="c-tag">${['Suzhou pingtan', 'Beijing opera', 'Northern Shaanxi folk music'][i]}</div>`, BK.at('left', (r[0] + r[2]) / 2, r[1] - 10, 0.02)); t.hidden = true; return t; });
        const MK = new Map();
        const mark = (key, make) => { if (!MK.has(key)) MK.set(key, make()); return MK.get(key); };
        const clearMarks = (keep = () => false) => { for (const [k, h] of MK) if (!keep(k)) { h.remove(); MK.delete(k); } };
        const writeAns = (key, r, text, delay = 0) => mark(key, () => BK.write('left', r, text, { delay }));
        const answers = (pk, upto = 9) => {          // 这个人这一行该写的答案
          const p = PEOPLE[pk], k = p.k;
          writeAns(`fav-${k}`, PG.fav[k], p.fav, 0.1);
          if (p.com && PG.com[k] && upto > 0) writeAns(`com-${k}`, PG.com[k], p.com, 0.6);
        };
        const ORDER = ['teng', 'clar', 'jack', 'deb'];
        const doneUpTo = (n) => { for (const pk of ORDER.slice(0, n)) answers(pk); };

        // ── 转场：从书上这一行穿进去（金光 + 一层暖白的光幕），从现场退回书上
        const wipe = el('c-wipe');
        const flash = (ms = 700, at = null, inward = false) => new Promise((done) => {          // 一团光：从书上那一行炸开（at：屏幕上的位置，百分比）；inward：退回时光收进那一行
          const [x, y] = at || [50, 55]; wipe.style.setProperty('--x', `${x}%`); wipe.style.setProperty('--y', `${y}%`); wipe.style.transformOrigin = `${x}% ${y}%`;
          const k = inward ? [{ opacity: 0, transform: 'scale(2.6)' }, { opacity: 1, transform: 'scale(1.5)', offset: 0.45 }, { opacity: 0, transform: 'scale(0.25)' }] : [{ opacity: 0, transform: 'scale(0.25)' }, { opacity: 1, transform: 'scale(1.5)', offset: 0.45 }, { opacity: 0, transform: 'scale(2.6)' }];
          wipe.animate(k, { duration: ms, easing: 'cubic-bezier(.5,0,.3,1)' }); setTimeout(done, ms * 0.45);
        });
        const rowAt = (k) => { const r = PG.rows[k], nc = PG.name[k]; const v = BK.at('left', (nc[0] + nc[2] + 30) / 2, (r[0] + r[1]) / 2, 0.02).project(camera); return [(v.x * 0.5 + 0.5) * 100, (-v.y * 0.5 + 0.5) * 100]; };
        let active = null;
        const enterSlice = async (key, st, { look = 'listen', poseName = 'talk', fromBook = true } = {}) => {
          const s = SL[key], stay = !fromBook && active === s && s.show === 1;          // 同一个人接着说：已经出现了就不再消失
          if (fromBook) {
            const r = PG.rows[s.p.k]; const row = [PG.table[0], r[0], PG.table[2], r[1]];
            fly(bookView(row, { fill: 0.92, el: 74 }), 0.9); sfx.whoosh?.(0.9, 0.3);
            mark(`row-${s.p.k}`, () => BK.highlight('left', [PG.name[s.p.k][0], r[0] + 6, PG.name[s.p.k][2] + 30, r[1] - 6], { color: 0xffd27a }));
            await new Promise((x) => setTimeout(x, 800)); if (st()) return false;
            const nc = PG.name[s.p.k]; fly(bookView([nc[0], r[0] + 6, nc[2] + 30, r[1] - 6], { fill: 0.75, el: 82 }), 0.8); sfx.whoosh?.(0.8, 0.45);          // 镜头扎进这一行亮着的名字
            await new Promise((x) => setTimeout(x, 330)); if (st()) return false;
          }
          await flash(fromBook ? 820 : 520, fromBook ? rowAt(s.p.k) : null); if (st()) return false;
          solidSub(false); active = s; setLook(s, look); pose(s, poseName); s.frozen = false; R.orbitTo = 0; R.pushTo = 0; R.orbit = 0; R.push = 0;
          if (stay) { /* 留着 */ } else if (BLIND && ['1b', '1c'].includes(CH[ci]?.k)) hideFor(s); else showFor(s);
          const v = s.view(); cut({ tgt: v.tgt, pos: v.pos.clone().add(new V3(0, -0.05, -0.6)) }); fly(v, 1.4);
          return true;
        };
        const backToBook = async (st, view) => { await flash(600, null, true); if (st()) return; active = null; actOn = null; mus.stop(0.6); R.orbit = R.orbitTo = 0; R.push = R.pushTo = 0; const near = { tgt: view.tgt.clone(), pos: view.tgt.clone().lerp(view.pos, 0.55) }; cut(near); fly(view, 0.9); };          // 从那一行里退出来

        // ── 停住和揭晓
        const freeze = (s) => { sub.classList.remove('blind'); setLook(s, 'freeze'); s.frozen = true; R.orbitTo = 0.12; R.pushTo = 0.08; mus.setMuffle(true); sfx.rumble?.(0.6, 0.35); };
        const hearAgain = (s, id) => { const my = SID; setTimeout(() => { if (my !== SID || active !== s) return; mus.duck(true); showLine(id, { shown: true }); say(id, { onEnd: () => { if (my === SID) mus.duck(false); } }); }, 2200); };          // 揭晓以后：音乐压低，把这一整句清清楚楚再听一遍（可以跟读）
        const reveal = (s) => {
          sub.classList.remove('blind'); if (s.show < 1 && s.motes) { s.mat = { t: 0 }; sfx.swell?.(0.5, 0.25); }
          hearAgain(s, sub.dataset.id);
          setLook(s, 'reveal'); s.frozen = false; R.orbitTo = -0.04; R.pushTo = -0.04; actOn = s;
          sub.querySelector('.en').innerHTML = fmt(LINES[sub.dataset.id]?.en || '', true);
          if (s.key === 'deb' && SHOT_NAME() === 'd1') {          // 不怎么喜欢说唱：说唱的冷光一亮就灭，她委婉地摆手
            actOn = null; pose(s, 'no'); s.pg.material.map = PLATE.rap; mus.play('rap'); setTimeout(() => { if (active === s) { mus.cut(); setLook(s, 'listen'); pose(s, 'no'); sfx.hit?.(0.4); peek.xTo = -1.45; } }, 1400);          // 说唱的冷光一亮就灭，她还摆着手
            return;
          }
          s.pg.material.map = PLATE[s.p.genre]; mus.play(s.p.genre); sfx.swell?.(0.8, 0.35);
          pose(s, s.p.act[0]);
        };

        // ── 整节课：章节 → 画面（run 返回后等老师按下一步；auto 为真的画面自己往下走）
        const OVER = () => bookView([150, 180, 1320, 1700], { fill: 0.95, el: 60 });
        const V1A = () => bookView([150, 230, 1320, 800], { fill: 0.94, el: 70 });
        const V1B = () => bookView([150, 780, 1320, 1000], { fill: 0.9, el: 72 });
        const V1C = () => bookView([150, 1020, 1320, 1580], { fill: 0.96, el: 72 });
        const V1D = () => bookView([150, 1620, 1320, 1900], { fill: 0.9, el: 70 });
        const qdim = el('c-qdim'); const q = el('c-q'); q.style.opacity = 0;
        const ask = (html) => { q.innerHTML = html; q.style.opacity = html ? 1 : 0; qdim.style.opacity = html ? 1 : 0; };          // 问题下面压暗一层，不压在书上的字上
        const base = () => { sub.classList.remove('blind'); if (CH[ci]?.k !== '1a') veils.forEach((v) => { v.userData.to = 0; }); peek.xTo = -1.95; luReset(); solidSub(false); for (const o of Object.values(SL)) { o.micYou.userData.on = false; o.mic.visible = o.handle.visible = true; } stopVoice(); hideSub(); ask(''); R.orbitTo = 0; R.pushTo = 0; for (const s of Object.values(SL)) { s.frozen = false; setLook(s, 'listen'); } };
        const atBook = (view, flyIt = true) => { active = null; actOn = null; R.orbit = R.orbitTo = 0; R.push = R.pushTo = 0; if (flyIt) fly(view, 1.2); else cut(view); };
        const ONE_A = ['pingtan', 'opera', 'xintianyou'];
        const lineShot = (id, key, extra = {}) => ({ name: id, run: async (st) => {
          base(); const s = SL[key];
          if (!(await enterSlice(key, st, { fromBook: !extra.cont }))) return;
          showLine(id, { first: extra.first }); mus.stop(0.3); mus.setMuffle(false); sub.classList.toggle('blind', LINES[id].who === key && ((BLIND && s.show < 1) || SUBL === 0));          // 先听后看：这四个人说话时屏幕上只有名字（Han 的话是全班自己的台词，照常显示）
          say(id, { onKey: extra.first ? null : () => { if (!st()) freeze(s); }, onEnd: () => { if (!st() && extra.auto) S.next(); } });
        } });
        const hanShot = (id, key, extra = {}) => ({ name: id, run: async (st) => {          // Han Lin（就是我们）问下一个人：镜头在书上这一行
          base(); solidSub(true); clearMarks((k) => !k.startsWith('row-')); doneUpTo(extra.done ?? 0);
          const r = PG.rows[PEOPLE[key].k]; atBook(bookView([PG.table[0], r[0] - 60, PG.table[2], r[1] + 60], { fill: 0.9, el: 72 }));
          showLine(id); say(id, { onEnd: () => { if (!st() && extra.auto) S.next(); } });
        } });
        const revealShot = (key, id) => ({ name: id, run: (st, seq) => { const s = SL[key]; if (!seq || active !== s) { base(); active = s; cut(s.view()); showLine(id); if (BLIND) { hideFor(s); s.motes.a = 0.9; } } reveal(s); } });
        const writeShot = (key, n) => ({ name: `w${key}`, run: async (st) => {
          stopVoice(); hideSub();
          await backToBook(st, bookView([PG.table[0], PG.rows[PEOPLE[key].k][0] - 40, PG.table[2], PG.rows[PEOPLE[key].k][1] + 40], { fill: 0.92, el: 74 }));
          if (st()) return; clearMarks((k) => k.startsWith('fav-') || k.startsWith('com-')); doneUpTo(n - 1); answers(key); sfx.chime?.();
          setTimeout(() => { if (!st() && key !== 'deb') S.next(); }, 1900);          // 答案写好，接着 Han 问下一个人，不用老师多按一下
        } });
        let SHOT = null; const SHOT_NAME = () => SHOT?.name;
        const LU = (() => {          // 1d：四个人站成一排看着全班（远处是走廊）；选到谁，谁往前一步，背后亮起他（她）的音乐世界
          const g = new THREE.Group(); g.position.set(320, 0, 0); scene.add(g);
          const plateGeo = new THREE.PlaneGeometry(16, 9);
          const hallM = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({ map: PLATE.hall, depthWrite: false, fog: false })); hallM.position.set(0, 1.2, -6); hallM.renderOrder = -2; hallM.material.color.setScalar(0.5); g.add(hallM);
          const gen = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({ map: PLATE.folk, transparent: true, opacity: 0, depthWrite: false, fog: false })); gen.position.set(0, 1.2, -5.99); gen.renderOrder = -1; g.add(gen);
          const people = {};
          ['teng', 'clar', 'jack', 'deb'].forEach((key, i) => {
            const p = PEOPLE[key], pg = new THREE.Group(); g.add(pg); const kpx = 1.45 / FIG[`${p.k}_talk`].h, poses = {};
            for (const name of p.poses) { const f = FIG[`${p.k}_${name}`]; if (!f) continue; const w = f.w * kpx, h = f.h * kpx, mat = personMat(loadTex(`${IMG}ch/${p.k}_${name}.webp`)); mat.uniforms.uAmb.value.setRGB(0.6, 0.57, 0.56); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set((0.5 - f.waist) * w, h / 2 - 0.02, 0); m.visible = false; pg.add(m); poses[name] = m; }
            const home = new V3(-1.5 + i * 1.0, 0, -0.9);
            people[key] = { key, p, g: pg, poses, cur: null, mode: 'listen', beat: 0, home, z: home.z, zTo: home.z, sc: 0.95, scTo: 0.95, H: 1.45 };
          });
          const view = { tgt: new V3(320, 1.45 * 0.78, -0.9), pos: new V3(320, 1.45 * 0.86, 5.5) };
          return { g, gen, genA: 0, genTo: 0, people, view, chosen: null };
        })();
        const IDLE = { teng: 'listen', clar: 'listen', jack: 'talk', deb: 'listen' };
        const luReset = () => { LU.chosen = null; LU.genTo = 0; for (const o of Object.values(LU.people)) { o.talking = false; pose(o, IDLE[o.key]); o.zTo = o.home.z; o.scTo = 0.95; o.mode = 'listen'; for (const m of Object.values(o.poses)) m.material.uniforms.uRim.value.setRGB(0, 0, 0); } };
        W.tick((dt, t) => {
          LU.genA += (LU.genTo - LU.genA) * Math.min(1, dt * 3); LU.gen.material.opacity = LU.genA;
          for (const o of Object.values(LU.people)) { o.z += (o.zTo - o.z) * Math.min(1, dt * 4); o.sc += (o.scTo - o.sc) * Math.min(1, dt * 4); o.g.position.set(o.home.x, Math.sin(t * 1.6 + o.home.x) * 0.004, o.z); o.g.scale.setScalar(o.sc); o.beat *= Math.exp(-dt * 5); if (o === LU.chosen) for (const m of Object.values(o.poses)) m.material.uniforms.uRim.value.setHex(o.p.col).multiplyScalar(0.45 + 0.35 * o.beat); }
          scrimC.style.opacity = active === LUA ? 1 : 0;
        });
        const LUA = { key: 'lineup' };          // 镜头在这一排人前面时的 active
        const scrimC = el('c-scrim');
        // 转述时每个人头上一行 1c 表格里的关键词（提示，不是答案句）
        const KW = { teng: 'folk<br>tells a story', clar: 'rock<br>dance to', jack: 'rap<br>strong rhythm', deb: 'not rap · pop<br>sing along to' };
        const kwTags = ['teng', 'clar', 'jack', 'deb'].map((k) => { const o = LU.people[k]; const t = W.tag(`<div class="c-kw">${KW[k]}</div>`, () => o.g.localToWorld(new V3(0, 1.62, 0))); t.hidden = true; return t; });
        // 1d：全班说出自己的 I like music that …；老师点学生说的那一种（或者用翻页笔一种一种往下推），那个人的世界打开、他（她）的音乐响起
        const ENDS = [['tells a story', 'teng', 'sway'], ['I can dance to', 'clar', 'dance1'], ['has a strong rhythm', 'jack', 'nod1'], ['I can sing along to', 'deb', 'sing'], ['has beautiful lyrics', 'deb', 'sing']];
        const ends = el('c-ends', `<b>I like music that</b>${ENDS.map(([t], i) => `<span data-i="${i}">${t}</span>`).join('')}`);
        const toLineup = async (st, flashIt = true) => { if (active !== LUA) { if (flashIt) { await flash(520); if (st()) return false; } solidSub(false); active = LUA; R.orbit = R.orbitTo = 0; R.push = R.pushTo = 0; cut({ tgt: LU.view.tgt.clone(), pos: LU.view.pos.clone().add(new V3(0, 0, 0.5)) }); fly(LU.view, 1.2); } return true; };
        const playEnd = async (i, st) => {          // 学生说了哪一种：那个人往前一步，背后亮起他（她）的音乐世界，跟着拍子动
          const [text, key, poseName] = ENDS[i]; ask(`I like music that <span class="k">${text}</span>.`);          // 选好以后上面这句补全，全班对着整句说
          ends.classList.add('on'); ends.querySelectorAll('span').forEach((x, j) => x.classList.toggle('on', j === i));
          if (!(await toLineup(st))) return;
          luReset(); const o = LU.people[key]; LU.chosen = o; o.zTo = o.home.z + 0.75; o.scTo = 1.06; o.mode = 'reveal'; pose(o, poseName);
          LU.gen.material.map = PLATE[o.p.genre]; LU.genTo = 0.92; actOn = o; mus.play(o.p.genre); sfx.swell?.(0.8, 0.35);
          // 课本里的人回应：这个人说“我也是”，问话的 Clarice 照课本 1d 的样子接（Oh, I agree! / Well, I prefer …），最后问回去 How about you?
          const R1 = ['r_teng', 'r_clar', 'r_jack', 'r_deb', 'r_lyr'][i], my = SID;
          const talk = (id, who, then) => { if (my !== SID) return; ends.classList.remove('on'); mus.duck(true); const L = LU.people[who]; const was = L.cur; L.talking = true; pose(L, 'talk'); showLine(id, { shown: true }); say(id, { onEnd: () => { L.talking = false; if (my !== SID) return; pose(L, was === 'talk' ? IDLE[who] : was); then?.(); } }); };
          setTimeout(() => talk(R1, key, () => {
            const end = () => talk('a_how', 'clar', () => { hideSub(); mus.duck(false); ends.classList.add('on'); });
            if (key === 'clar') end(); else talk('a_prefer', 'clar', end);
          }), 2200);
        };
        ends.addEventListener('click', (e) => { const x = e.target.closest('span'); if (!x) return; const i = +x.dataset.i; const j = CH[ci].shots.findIndex((sh) => sh.name === `end${i}`); if (j >= 0) go(ci, j); });
        const CH = [
          { k: 'open', name: '开场', shots: [{ name: 'open', run: () => { base(); clearMarks(); cut(OVER()); mark('h', () => BK.highlight('left', [396, 106, 1086, 178], { color: 0xffd27a })); } }] },
          { k: '1a', name: '1a', shots: [
            ...ONE_A.flatMap((m, i) => [
              { name: `1a${i}`, run: () => { base(); atBook(V1A()); veils.forEach((v, j) => { v.userData.to = j < i ? 0 : 0.98; }); picTags.forEach((t, j) => { t.hidden = j >= i; }); mus.play(m, { muffle: true }); } },
              { name: `1a${i}r`, run: (st, seq) => { if (!seq) CH[1].shots[i * 2].run(st); veils[i].userData.to = 0; picTags[i].hidden = false; mus.play(m, { muffle: false }); sfx.chime?.(); } },
            ]),
            { name: '1aq', run: () => { base(); mus.stop(0.8); veils.forEach((v) => { v.userData.to = 0; }); picTags.forEach((t) => { t.hidden = false; }); atBook(V1A()); ask('What other kinds of music do you know?'); } },
          ], leave: () => { picTags.forEach((t) => { t.hidden = true; }); mus.stop(0.4); } },
          { k: '1b', name: '1b', shots: [
            { name: '1bq', run: () => { base(); clearMarks(); veils.forEach((v) => { v.userData.to = 0; }); atBook(V1B()); mark('h1b', () => BK.highlight('left', PG.h1b, { color: 0xffd27a })); } },
            hanShot('h1', 'teng', { auto: true }), lineShot('t1', 'teng', { first: true, auto: true }), lineShot('h2', 'teng', { first: true, auto: true, cont: true }), lineShot('c1', 'clar', { first: true, auto: true }), lineShot('h3', 'clar', { first: true, auto: true, cont: true }), lineShot('j1', 'jack', { first: true, auto: true }), lineShot('d1', 'deb', { first: true, auto: true }), lineShot('h4', 'deb', { first: true, auto: true, cont: true }), lineShot('d2', 'deb', { first: true }),
            { name: '1bt', run: async (st) => { stopVoice(); hideSub(); await backToBook(st, V1B()); } },
            { name: '1bk', run: () => { ['folk', 'rock', 'rap', 'pop'].forEach((w, i) => { const r = PG.tick[w]; writeAns(`tick-${w}`, [r[0] - 6, r[1] - 4, r[2] + 14, r[3] + 4], '✓', i * 0.35); }); } },
          ] },
          { k: '1c', name: '1c', shots: [
            { name: '1cq', run: () => { base(); clearMarks(); atBook(V1C()); mark('h1c', () => BK.highlight('left', PG.h1c, { color: 0xffd27a })); } },
            hanShot('h1', 'teng', { auto: true }), lineShot('t1', 'teng'), revealShot('teng', 't1'), writeShot('teng', 1),
            hanShot('h2', 'clar', { done: 1, auto: true }), lineShot('c1', 'clar'), revealShot('clar', 'c1'), writeShot('clar', 2),
            hanShot('h3', 'jack', { done: 2, auto: true }), lineShot('j1', 'jack'), revealShot('jack', 'j1'), writeShot('jack', 3),
            lineShot('d1', 'deb'), revealShot('deb', 'd1'),
            { name: 'h4c', run: async (st) => { const s = SL.deb; showLine('h4'); setLook(s, 'listen'); pose(s, 'listen'); mus.stop(0.3); say('h4', { onEnd: () => { if (!st()) S.next(); } }); } },
            lineShot('d2', 'deb', { cont: true }), revealShot('deb', 'd2'), { ...writeShot('deb', 4), name: 'wdeb' },
          ] },
          { k: 'rt', name: '转述', leave: () => { kwTags.forEach((t) => { t.hidden = true; }); }, shots: [
            { name: 'rt0', run: async (st) => { base(); if (!(await toLineup(st, active !== null))) return; luReset(); kwTags.forEach((t) => { t.hidden = false; t.el.classList.remove('on'); }); ask('Who likes what? Why?'); } },
            ...['teng', 'clar', 'jack', 'deb'].flatMap((k) => [
              { name: `rt-${k}`, run: async (st) => { base(); if (!(await toLineup(st, active !== null))) return; luReset(); kwTags.forEach((t, j) => { t.hidden = false; t.el.classList.toggle('on', ['teng', 'clar', 'jack', 'deb'][j] === k); }); const o = LU.people[k]; o.zTo = o.home.z + 0.6; o.scTo = 1.04; showLine(`rt_${k}`); } },          // 往前一步：全班先转述（字幕里关键处是空的）
              { name: `rt-${k}m`, run: (st, seq) => { if (!seq) CH[CH.findIndex((c) => c.k === 'rt')].shots.find((x) => x.name === `rt-${k}`).run(st); showLine(`rt_${k}`, { shown: true }); say(`rt_${k}`); } },          // 再听一遍示范
            ]),
          ] },
          { k: '1d', name: '1d', leave: () => { ends.classList.remove('on'); }, shots: [
            { name: 'q1', run: async (st) => { base(); if (!(await enterSlice('clar', st, { fromBook: false, poseName: 'talk' }))) return; showLine('q1'); say('q1', { onEnd: () => { if (!st()) pose(SL.clar, 'listen'); } }); } },
            { name: '1dk', run: async (st) => {          // 话筒转向全班：四个同学站成一排看着你，I like music that ____ . 等全班开口
              base(); stopVoice(); hideSub(); if (!(await toLineup(st))) return; luReset(); mus.stop(0.5);
              ask('I like music that <span class="gap"></span> .');
              ends.classList.add('on'); ends.querySelectorAll('span').forEach((x) => x.classList.remove('on'));
            } },
            ...ENDS.map((e, i) => ({ name: `end${i}`, run: (st) => playEnd(i, st) })),
          ] },
          { k: 'q', name: 'Why?', shots: [
            { name: 'w1', run: async (st) => { base(); ends.classList.remove('on'); if (active) await backToBook(st, OVER()); else atBook(OVER()); clearMarks(); doneUpTo(4); mark('h', () => BK.highlight('left', [396, 106, 1086, 178], { color: 0xffd27a })); ask('What do you like about music?'); } },
            { name: 'w2', run: async (st, seq) => { if (!seq) { base(); if (active) await backToBook(st, OVER()); else atBook(OVER()); clearMarks(); doneUpTo(4); } ask('Why do we need music?'); sfx.chime?.(); } },
          ] },
        ];

        // ── 放映和老师控制（翻页笔 ← →，空格也是下一步；R 重听这一句）
        let ci = 0, si = 0, SID = 0;
        const chap = el('c-chap', CH.map((c, i) => `<button data-i="${i}">${c.name}</button>`).join(''));
        const ctl = el('c-ctl', '<button class="pv" title="上一步（←）">◀</button><button class="rp" title="重听这一句（R）">重听</button><button class="nx" title="下一步（→ / 空格）">下一步 ▶</button><button class="sb" title="字幕：先听后看（听的时候不给字，停住才出带空的句子）/ 英文 / 英文+中文 / 不显示">字幕：先听后看</button>');
        const go = (c, s, seq = false) => {
          if (c !== ci) CH[ci]?.leave?.();
          ci = c; si = s; SHOT = CH[ci].shots[si]; const my = ++SID;
          chap.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === ci));
          SHOT.run(() => my !== SID || gone, seq);
        };
        S.next = () => { const ch = CH[ci]; if (si < ch.shots.length - 1) go(ci, si + 1, true); else if (ci < CH.length - 1) go(ci + 1, 0); };
        S.prev = () => { if (si > 0) go(ci, si - 1); else if (ci > 0) go(ci - 1, CH[ci - 1].shots.length - 1); };
        const replay = () => { const id = sub.dataset.id; if (id && LINES[id]) { const s = active; if (s) { setLook(s, 'listen'); s.frozen = false; R.orbitTo = 0; R.pushTo = 0; pose(s, 'talk'); } say(id, { onKey: s && LINES[id].en.includes('{') ? () => freeze(s) : null }); } };
        chap.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i, 0); });
        ctl.querySelector('.pv').onclick = S.prev; ctl.querySelector('.nx').onclick = S.next; ctl.querySelector('.rp').onclick = replay;
        const bSub = ctl.querySelector('.sb'); bSub.onclick = () => { SUBL = (SUBL + 1) % 4; bSub.textContent = `字幕：${['先听后看', '英文', '英文+中文', '不显示'][SUBL]}`; if (sub.dataset.id) { sub.classList.toggle('off', SUBL === 3); sub.classList.toggle('nozh', SUBL !== 2); } if (SUBL !== 0 && !(BLIND && active?.show < 1)) sub.classList.remove('blind'); };
        const onKey = (e) => {
          if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); S.next(); }
          else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); S.prev(); }
          else if (e.key === 'r' || e.key === 'R') replay();
        };
        addEventListener('keydown', onKey);
        let idleT = 0; const wake = () => { root.classList.remove('c-idle'); clearTimeout(idleT); idleT = setTimeout(() => root.classList.add('c-idle'), 2600); };
        addEventListener('pointermove', wake);
        el('c-credit', `音乐：Kevin MacLeod、Mseq、张培建、梅兰芳、魏钰卿等（见 CREDITS）· 人物和背景：AI 生成 · 版本 ${VER} 试做`);
        S.cleanup = () => { removeEventListener('keydown', onKey); removeEventListener('pointermove', wake); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); clearTimeout(idleT); stopVoice(); mus.dispose(); sfx.dispose(); };
        S.go = go; S.SL = SL; S.R = R; S.BK = BK; S.state = () => ({ ci, si, name: SHOT?.name });
        BK.ready.then(() => { if (!gone) go(0, 0); });
        wake();
      },
      dispose() { gone = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      update() {},
      debug: { get S() { return S; }, get at() { return S.state?.(); }, go: (c, s) => S.go?.(c, s), qa: [{ name: '开场', run: () => {}, wait: 2 }, { name: '1c', run: () => S.go(3, 2), wait: 4 }] },
    };
  },
};
