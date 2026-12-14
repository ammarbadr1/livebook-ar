// 英语 九年级上册 Unit 7 · Section A 1a–1d 听说 · 版本 B「书在你手里」（试做，给作者比较用）。
// 第一人称站在新年音乐会前的学校走廊里，全班就是拿话筒采访的 Han Lin：同学一个个走到你面前，真人大小的半身近景；
// 老师那本课本第 62–63 页就在你手里——平时放低在画面外，核对 1b、1c 时举起来，答案写在书上原来的位置。
//   听：英语先到，揭晓前字幕里的关键词只是一道光；说到关键词时间停住（走廊一下子暗下去、一束窄光打在脸上、浮尘停住、镜头推近），
//   老师揭晓：这种音乐的光从窗那边漫进走廊、真录音响起、人跟着拍子动、旁边的人也跟着晃；然后音乐压低，这一整句再听一遍（可以跟读）。
//   Debbie 说不喜欢说唱：说唱一响就被掐断，她摆手，Jack 从旁边探进来、蔫了。
//   1d：话筒转向全班——四个同学站成一排看着你等你说 I like music that …；学生说了哪一种，那个人往前一步、他（她）的音乐响起来。
// 人物和走廊背景是 AI 生成的手绘写实风格图，在实时 3D 里重新打光。课本页图是老师自己导入的；对话朗读在本机（不上线）。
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
.c-sub.blind .en,.c-sub.blind .zh{opacity:0}
.c-kw{transform:translate(-50%,-100%);font:italic 600 clamp(19px,1.56vw,28px)/1.2 Georgia,serif;color:rgba(255,230,190,.9);white-space:nowrap;text-align:center;text-shadow:0 1px 8px rgba(0,0,0,.9);padding:4px 14px 6px;border-radius:16px;background:radial-gradient(ellipse at center,rgba(12,9,6,.72) 0%,rgba(12,9,6,.5) 60%,rgba(12,9,6,0) 100%);transition:color .4s}
.c-kw.on{color:#ffcf7a;font-size:clamp(22px,1.85vw,33px)}
.c-scrim{position:absolute;left:0;right:0;bottom:0;height:30vh;z-index:3;pointer-events:none;opacity:0;transition:opacity .6s;background:linear-gradient(to top,rgba(10,8,6,.96) 0%,rgba(10,8,6,.82) 40%,rgba(10,8,6,0) 100%)}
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
  id: 'u7talkb',
  fig: 'Section A 1a',
  title: 'Feel the Rhythm：书在你手里（版本 B）',
  flow: 'explore',
  ask: 'What do you like about music?',
  need: '第一人称在现场，课本就在你手里。',
  conclusion: { crops: [{ page: 70, rect: [60, 360, 470, 570] }], quote: 'I like music that I can dance to.', src: '课本 · Unit 7 Section A' },

  create() {
    const group = new THREE.Group();
    let W = null, style = null, gone = false;
    const S = {};
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7 Feel the Rhythm', title: 'What do you like about music? · Section A 1a–1d（版本 B）', unit: '', director: false, exposure: 1.0, bloom: { strength: 0.2, radius: 0.45, threshold: 0.93 }, vignette: 0.38 });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, scene, root } = W;
        const V3 = THREE.Vector3;
        const now = () => performance.now();
        const clamp01 = (x) => Math.min(1, Math.max(0, x));
        const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
        scene.background = new THREE.Color(0x0c0907);
        camera.near = 0.02; camera.far = 200; camera.fov = 30; camera.updateProjectionMatrix();
        scene.add(camera);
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
        const hemi = new THREE.HemisphereLight(0xffe6c4, 0x120c08, 0.5); scene.add(hemi);

        // ── 镜头：第一人称，站在走廊里面对说话的人（停住时推近一点、绕一点）
        const H = 1.45;
        const FACE = { tgt: new V3(0, H * 0.62, 0), pos: new V3(0, H * 0.72, 4.7) };
        const LINEUP = { tgt: new V3(0, H * 0.78, -0.9), pos: new V3(0, H * 0.86, 5.5) };          // 四个人站成一排：腰在下面那条暗带里
        const R = { pos: FACE.pos.clone(), tgt: FACE.tgt.clone(), from: null, t0: 0, dur: 1, to: FACE, orbit: 0, orbitTo: 0, push: 0, pushTo: 0, shake: 0 };
        const fly = (v, dur = 1.6) => { R.from = { pos: R.pos.clone(), tgt: R.tgt.clone() }; R.to = v; R.t0 = now(); R.dur = dur * 1000; };
        W.tick((dt, t) => {
          if (R.from) { const k = clamp01((now() - R.t0) / R.dur), e = ease(k); R.pos.lerpVectors(R.from.pos, R.to.pos, e); R.tgt.lerpVectors(R.from.tgt, R.to.tgt, e); if (k >= 1) R.from = null; }
          else { R.pos.copy(R.to.pos); R.tgt.copy(R.to.tgt); }
          R.orbit += (R.orbitTo - R.orbit) * Math.min(1, dt * 0.6); R.push += (R.pushTo - R.push) * Math.min(1, dt * 0.7);
          const off = R.pos.clone().sub(R.tgt).applyAxisAngle(new V3(0, 1, 0), R.orbit).multiplyScalar(1 - R.push);
          camera.position.copy(R.tgt).add(off);
          camera.position.y += Math.sin(t * 0.7) * 0.006;          // 手持的一点点呼吸
          if (R.shake > 0.001) { camera.position.x += Math.sin(t * 23) * R.shake * 0.01; camera.position.y += Math.sin(t * 31 + 1) * R.shake * 0.008; R.shake *= Math.exp(-dt * 6); }
          camera.lookAt(R.tgt);
        });

        // ── 课本在你手里：老师那本第 62–63 页，平时放低在画面外，核对 1b、1c 时举起来
        const BK = openBook(W, { left: '/books/yingyu-9s/hi/070.jpg', right: '/books/yingyu-9s/hi/071.jpg', pageH: 2.6 });
        BK.group.traverse((o) => { if (o.isMesh && o.geometry?.parameters?.width > BK.pageW * 2 + 1) o.visible = false; });          // 不要书桌
        const holder = new THREE.Group(); camera.add(holder); holder.add(BK.group);
        const bookLight = new THREE.DirectionalLight(0xfff0dc, 2.6); bookLight.position.set(0.3, 0.6, 0.4); bookLight.target.position.set(0, 0, -2); camera.add(bookLight, bookLight.target);
        const BH = { from: null, to: null, t0: 0, dur: 1, up: false };
        const heldPose = (r, { fill = 0.92, tilt = 0.16, up = true } = {}) => {
          BK.group.updateMatrixWorld(true);
          const c = BK.group.worldToLocal(BK.center('left', r));
          const d = 1.6, tf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), visH = 2 * d * tf, visW = visH * camera.aspect;
          const wL = ((r[2] - r[0]) / BK.imgW) * BK.pageW, hL = ((r[3] - r[1]) / BK.imgH) * BK.pageH;
          const k = Math.min((fill * visW) / wL, (fill * visH) / (hL * Math.cos(tilt)));
          const rot = new THREE.Euler(Math.PI / 2 - tilt, 0, 0), q = new THREE.Quaternion().setFromEuler(rot);
          const pos = new V3(0, up ? 0 : -visH * 1.25, -d).sub(c.clone().multiplyScalar(k).applyQuaternion(q));
          if (!up) q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.55, 0, 0)));
          return { pos, q, k };
        };
        const moveBook = (target, dur = 0.8) => { BH.from = { pos: BK.group.position.clone(), q: BK.group.quaternion.clone(), k: BK.group.scale.x }; BH.to = target; BH.t0 = now(); BH.dur = dur * 1000; };
        W.tick(() => {
          if (!BH.to) return;
          const k = BH.from ? ease(clamp01((now() - BH.t0) / BH.dur)) : 1, F = BH.from || BH.to;
          BK.group.position.lerpVectors(F.pos, BH.to.pos, k); BK.group.quaternion.slerpQuaternions(F.q, BH.to.q, k); BK.group.scale.setScalar(F.k + (BH.to.k - F.k) * k);
          BK.group.visible = !(k >= 1 && !BH.up);
          if (k >= 1) BH.from = null;
        });
        let bookRect = [150, 1020, 1320, 1580];
        const bookUp = (r, dur = 0.85) => { bookRect = r; const was = BH.up; BH.up = true; BK.group.visible = true; if (!was) { const lo = heldPose(r, { up: false }); BK.group.position.copy(lo.pos); BK.group.quaternion.copy(lo.q); BK.group.scale.setScalar(lo.k); sfx.whoosh?.(0.5, 0.15); } moveBook(heldPose(r), was ? 1.0 : dur); dimPeople(true); };
        const bookDown = (dur = 0.6) => { if (!BH.up) return; BH.up = false; moveBook(heldPose(bookRect, { up: false }), dur); dimPeople(false); };
        { const lo = heldPose(bookRect, { up: false }); BH.to = lo; BK.group.visible = false; }

        // ── 走廊：远处一张虚焦的走廊（新年音乐会前，窗花、海报、冬天下午的光），揭晓时这种音乐的光从侧面漫进来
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
          if (tex.image && tex.image.width) run(); else tex.onUpdate = () => { tex.onUpdate = null; run(); };
        });
        const personMat = (tex) => {
          const m = new THREE.ShaderMaterial({
            uniforms: { map: { value: tex }, nmap: { value: null }, uAmb: { value: new THREE.Color(0.62, 0.58, 0.55) }, uKey: { value: new THREE.Color(0.95, 0.88, 0.78) }, uKeyDir: { value: new V3(-0.55, 0.45, 0.7).normalize() }, uRim: { value: new THREE.Color(0, 0, 0) }, uSpot: { value: 0 }, uSpotC: { value: new THREE.Vector2(0.5, 0.85) }, uSpotR: { value: 0.22 }, uFade: { value: 1 } },
            transparent: true,
            vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
            fragmentShader: `uniform sampler2D map; uniform sampler2D nmap; uniform vec3 uAmb; uniform vec3 uKey; uniform vec3 uKeyDir; uniform vec3 uRim; uniform float uSpot; uniform vec2 uSpotC; uniform float uSpotR; uniform float uFade; varying vec2 vUv;
              void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.5) discard;
                vec3 n = texture2D(nmap, vUv).xyz * 2.0 - 1.0; n = normalize(n + vec3(0.0, 0.0, 0.0001));
                float nl = max(dot(n, uKeyDir), 0.0) * 0.6 + 0.4;
                float sp = 1.0 - smoothstep(uSpotR * 0.55, uSpotR * 1.25, distance(vec2(vUv.x, vUv.y * 1.35), vec2(uSpotC.x, uSpotC.y * 1.35)));
                vec3 lit = uAmb + uKey * nl * mix(1.0, sp, uSpot);
                float edge = pow(clamp(1.0 - n.z, 0.0, 1.0), 1.6);
                vec3 col = c.rgb * lit + uRim * edge * 0.55;
                float waist = smoothstep(0.0, 0.16, vUv.y) * uFade;
                gl_FragColor = vec4(col, waist); }`,
          });
          normalFrom(tex).then((n) => { m.uniforms.nmap.value = n; });
          return m;
        };
        const beamTex = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); const h = x.getImageData(0, 0, 64, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 64; i++) { const k = (j * 64 + i) * 4 + 3, e = Math.sin((i / 63) * Math.PI) ** 2.2; h.data[k] *= e; } x.putImageData(h, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,240,220,.5)'); r.addColorStop(1, 'rgba(255,240,220,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const washTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(40, 40, 10, 90, 64, 220); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const micTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.filter = 'blur(7px)'; const r = x.createRadialGradient(110, 100, 10, 128, 128, 100); r.addColorStop(0, '#5f5a53'); r.addColorStop(0.6, '#2c2925'); r.addColorStop(1, '#151311'); x.fillStyle = r; x.beginPath(); x.arc(128, 128, 96, 0, 7); x.fill(); x.lineWidth = 7; x.strokeStyle = 'rgba(255,226,180,.55)'; x.beginPath(); x.arc(128, 128, 92, Math.PI * 1.05, Math.PI * 1.7); x.stroke(); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.12)'; for (let i = -4; i <= 4; i++) { x.beginPath(); x.moveTo(60, 128 + i * 15); x.lineTo(196, 128 + i * 15); x.stroke(); } x.filter = 'none'; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const hall = new THREE.Mesh(new THREE.PlaneGeometry(18, 10.1), new THREE.MeshBasicMaterial({ map: loadTex(IMG + 'pl/hall.webp'), depthWrite: false, fog: false })); hall.position.set(0, 1.2, -7); hall.renderOrder = -2; scene.add(hall);
        const wash = new THREE.Mesh(new THREE.PlaneGeometry(18, 10.1), new THREE.MeshBasicMaterial({ map: washTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); wash.position.set(0, 1.2, -6.9); wash.renderOrder = -1; scene.add(wash);          // 音乐的光从窗那边漫进来
        const GPL = { folk: loadTex(IMG + 'pl/folk.webp'), rock: loadTex(IMG + 'pl/rock.webp'), rap: loadTex(IMG + 'pl/rap.webp'), pop: loadTex(IMG + 'pl/pop.webp') };
        const gplate = new THREE.Mesh(new THREE.PlaneGeometry(18, 10.1), new THREE.MeshBasicMaterial({ map: GPL.folk, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); gplate.position.set(0, 1.2, -6.95); gplate.renderOrder = -1; scene.add(gplate);          // 揭晓：这种音乐自己的光（民乐金雾、摇滚逆光、说唱灯柱、流行光点）透进走廊
        let gplateTo = 0;
        const spotBeam = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 5), new THREE.MeshBasicMaterial({ map: beamTex, color: 0xfff0d8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); spotBeam.geometry.translate(0, -2.5, 0); spotBeam.position.set(0, 4.3, -0.5); scene.add(spotBeam);
        const n = 90, dpos = new Float32Array(n * 3); for (let k = 0; k < n; k++) dpos.set([(Math.random() - 0.5) * 1.6, 0.3 + Math.random() * 2.4, -0.4 + Math.random() * 1.2], k * 3);
        const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
        const dust = new THREE.Points(dg, new THREE.PointsMaterial({ map: dotTex, color: 0xffe6c8, size: 0.03, transparent: true, opacity: 0.15, depthWrite: false, blending: THREE.AdditiveBlending })); dust.frustumCulled = false; scene.add(dust);
        const mic = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: micTex, transparent: true, depthWrite: false })); mic.position.set(0.27, 0.5, 2.6); scene.add(mic);
        const handle = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.5), new THREE.MeshBasicMaterial({ color: 0x15130f })); handle.position.set(0.3, 0.24, 2.62); handle.rotation.z = -0.15; scene.add(handle);

        // ── 四个同学：每人一组姿势图，平时只有站在你面前的那一个；1d 时四个人站成一排看着你
        const PEEPS = {};
        Object.entries(PEOPLE).forEach(([key, p]) => {
          const g = new THREE.Group(); scene.add(g);
          const base = FIG[`${p.k}_talk`], kpx = H / base.h, poses = {};
          for (const name of p.poses) {
            const f = FIG[`${p.k}_${name}`]; if (!f) continue;
            const w = f.w * kpx, h = f.h * kpx, mat = personMat(loadTex(`${IMG}ch/${p.k}_${name}.webp`));
            mat.uniforms.uSpotC.value.set(f.head[0], 1 - f.head[1]);
            const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set((0.5 - f.waist) * w, h / 2 - 0.02, 0); m.visible = false; g.add(m); poses[name] = m;
          }
          PEEPS[key] = { key, p, g, poses, cur: null, fade: 0, fadeTo: 0, x: 0, xTo: 0, z: 0, zTo: 0, s: 1, sTo: 1, beat: 0 };
        });
        const IDLE = { teng: 'listen', clar: 'listen', jack: 'talk', deb: 'listen' };          // 听别人说话时的样子（Jack 没有单独的“听”）
        const pose = (s, name) => { if (!s.poses[name]) name = name === 'listen' ? IDLE[s.key] : 'talk'; if (s.cur === name) return; for (const [k, m] of Object.entries(s.poses)) m.visible = k === name; s.cur = name; };
        const place = (s, x, z, sc = 1, fadeTo = 1, snap = false) => { s.xTo = x; s.zTo = z; s.sTo = sc; s.fadeTo = fadeTo; if (snap) { s.x = x; s.z = z; s.s = sc; } };
        let front = null, LINE = false;
        const stepIn = (key, poseName = 'talk') => {          // 下一个人走到你面前（上一个往左让开）
          const s = PEEPS[key]; pose(s, poseName);
          if (front === s) { place(s, 0, 0, 1, 1); return; }
          for (const o of Object.values(PEEPS)) if (o !== s && o.fadeTo > 0) place(o, o.x - 1.1, o.z - 0.3, 1, 0);
          place(s, 0.9, -0.2, 1, 0, true); place(s, 0, 0, 1, 1); front = s;
        };
        // 转述时每个人头上一行 1c 表格里的关键词（提示，不是答案句）
        const KW = { teng: 'folk<br>tells a story', clar: 'rock<br>dance to', jack: 'rap<br>strong rhythm', deb: 'not rap · pop<br>sing along to' };
        const kwTags = ['teng', 'clar', 'jack', 'deb'].map((k) => { const o = PEEPS[k]; const t = W.tag(`<div class="c-kw">${KW[k]}</div>`, () => o.g.localToWorld(new V3(0, 1.62, 0))); t.hidden = true; return t; });
        const lineup = () => { front = null; LINE = true; ['teng', 'clar', 'jack', 'deb'].forEach((k, i) => { const s = PEEPS[k]; pose(s, 'listen'); place(s, -1.5 + i * 1.0, -0.9, 0.95, 1); }); };
        const LOOK = {
          listen: { amb: [0.62, 0.58, 0.55], key: [0.95, 0.88, 0.78], spot: 0, hall: 0.86, wash: 0, top: 0, rim: 0 },
          freeze: { amb: [0.12, 0.11, 0.13], key: [1.6, 1.45, 1.25], spot: 1, hall: 0.2, wash: 0, top: 0.5, rim: 0 },
          reveal: { amb: [0.62, 0.56, 0.54], key: [1.05, 0.96, 0.86], spot: 0, hall: 0.62, wash: 0.55, top: 0, rim: 0.9 },
        };
        let mode = 'listen', look = LOOK.listen, washCol = new THREE.Color(0xffffff), beat = 0, frozen = false, dimmed = 0, dimTo = 0;
        const setLook = (name, col = 0xffffff, genre = null) => { mode = name; look = LOOK[name]; washCol = new THREE.Color(col); if (genre) { gplate.material.map = GPL[genre]; gplateTo = 0.7; } else if (name !== 'reveal') gplateTo = 0; };
        function dimPeople(on) { dimTo = on ? 1 : 0; }          // 举起课本看的时候，后面的人暗下去
        W.tick((dt, t) => {
          const k = Math.min(1, dt * (mode === 'freeze' ? 5 : 3));
          dimmed += (dimTo - dimmed) * Math.min(1, dt * 3);
          for (const s of Object.values(PEEPS)) {
            s.x += (s.xTo - s.x) * Math.min(1, dt * 4.5); s.z += (s.zTo - s.z) * Math.min(1, dt * 4.5); s.s += (s.sTo - s.s) * Math.min(1, dt * 4); s.fade += (s.fadeTo - s.fade) * Math.min(1, dt * 4);
            const breath = mode === 'freeze' ? 0 : Math.sin(t * 1.6 + s.x) * 0.004;
            s.g.position.set(s.x, breath, s.z); s.g.scale.setScalar(s.s); s.g.visible = s.fade > 0.01;
            for (const m of Object.values(s.poses)) {
              const u = m.material.uniforms, mine = front === s || !front;
              const lk = mine ? look : LOOK.listen;
              u.uAmb.value.lerp(new THREE.Color(...lk.amb).multiplyScalar(1 - dimmed * 0.6), k);
              u.uKey.value.lerp(new THREE.Color(...lk.key).multiplyScalar(1 - dimmed * 0.6), k); u.uSpot.value += ((mine ? lk.spot : 0) - u.uSpot.value) * k;
              u.uRim.value.lerp(washCol.clone().multiplyScalar(mine ? lk.rim * (0.8 + 0.6 * beat) : 0), k);
              u.uFade.value = s.fade;
            }
          }
          hall.material.color.setScalar(hall.material.color.r + (look.hall * (1 - dimmed * 0.5) - hall.material.color.r) * k);
          gplate.material.opacity += ((mode === 'reveal' ? gplateTo * (0.85 + 0.3 * beat) : 0) - gplate.material.opacity) * Math.min(1, dt * 3.5);
          wash.material.color.lerp(washCol, k); wash.material.opacity += (look.wash * (0.75 + 0.5 * beat) - wash.material.opacity) * Math.min(1, dt * 4);
          spotBeam.material.opacity += (look.top - spotBeam.material.opacity) * k;
          dust.material.opacity += ((mode === 'freeze' ? 0.7 : 0.15) - dust.material.opacity) * k;
          if (!frozen) { const a = dust.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * 0.05; if (y > 3.2) y = 0; a.setY(i, y); } a.needsUpdate = true; }
          beat *= Math.exp(-dt * 5);
          mic.visible = handle.visible = !BH.up && !LINE;          // 站成一排看着全班时，不再是我们拿话筒采访谁
          scrim.style.opacity = LINE && !BH.up ? 1 : 0;
        });
        let actOn = null;
        mus.onBeat((i) => {
          beat = 1; const s = actOn; if (!s || mode !== 'reveal' || s.talking) return;
          R.shake = s.p.genre === 'rock' ? 0.7 : s.p.genre === 'rap' ? 0.5 : 0.2;
          const acts = s.p.act; pose(s, acts[i % acts.length]);
          const m = s.poses[s.cur]; if (m) { m.scale.y = 0.975; setTimeout(() => { m.scale.y = 1; }, 90); }
          for (const o of Object.values(PEEPS)) if (o !== s && o.fadeTo > 0 && o.cur === 'listen') { o.g.rotation.z = (i % 2 ? 1 : -1) * 0.015; }          // 旁边的人跟着轻轻晃
        });

        // ── 字幕（我们自己排）：{ } 里的词揭晓前是一道光
        const scrim = el('c-scrim');          // 站成一排时下面一条暗带（人是半身像，腰在暗带里）
        const sub = el('c-sub off nozh', '<div class="who"></div><div class="en"></div><div class="zh"></div>');
        let SUBL = 0;
        const fmt = (s, shown) => s.replace(/⟨([^⟩]+)⟩/g, (m, w) => (shown ? `<span class="rc">${w}</span>` : w)).replace(/\{([^}]+)\}/g, (m, w) => (shown ? `<span class="k">${w}</span>` : '<span class="gap"></span>'));
        const showLine = (id, { shown = false, first = false } = {}) => { const L = LINES[id]; sub.querySelector('.who').textContent = WHO[L.who]; sub.querySelector('.en').innerHTML = fmt(first && L.b ? L.b : L.en, shown); sub.querySelector('.zh').textContent = L.zh; sub.classList.toggle('off', SUBL === 3); sub.classList.toggle('nozh', SUBL !== 2); sub.dataset.id = id; };
        const hideSub = () => sub.classList.add('off');
        let CUES = CUE0; fetch(assetUrl(`${AUD}cues.json`)).then((r) => (r.ok ? r.json() : null)).then((j) => { if (j) CUES = j; }).catch(() => {});
        let voice = null;
        const say = (id, { onKey, onEnd } = {}) => {
          voice?.pause(); const a = new Audio(assetUrl(`${AUD}${id}.m4a`)); voice = a;
          const c = CUES[id] || CUE0[id] || { dur: 3 }; let keyDone = !onKey, ended = false, t0 = now();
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

        // ── 书上：1a 三张图先蒙着，1b 勾、1c 写答案
        BK.group.updateMatrixWorld(true);
        const veilTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 176; const x = c.getContext('2d'); x.fillStyle = '#e8dec8'; x.fillRect(0, 0, 256, 176); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${i % 2 ? '120,95,60' : '255,250,240'},${0.04 + ((i * 0.37) % 1) * 0.05})`; x.fillRect((i * 97) % 256, (i * 53) % 176, 2, 1); } x.fillStyle = 'rgba(120,90,55,.35)'; x.font = '600 96px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 128, 92); x.strokeStyle = 'rgba(120,90,55,.25)'; x.lineWidth = 3; x.strokeRect(4, 4, 248, 168); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const veils = PG.pics.map((r) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: veilTex, transparent: true, opacity: 0.98, depthWrite: false }));
          const c = BK.group.worldToLocal(BK.center('left', r)), w = ((r[2] - r[0]) / BK.imgW) * BK.pageW, h = ((r[3] - r[1]) / BK.imgH) * BK.pageH;
          m.scale.set(w * 1.02, h * 1.04, 1); m.rotation.x = -Math.PI / 2; m.position.copy(c).add(new V3(0, 0.012, 0)); m.renderOrder = 4; BK.group.add(m); m.userData.a = 0.98; m.userData.to = 0.98; return m;
        });
        W.tick(() => { for (const t of picTags) if (!BH.up) t.hidden = true; });
        W.tick((dt) => { for (const v of veils) { v.userData.a += (v.userData.to - v.userData.a) * Math.min(1, dt * 2.5); v.material.opacity = v.userData.a; v.visible = v.userData.a > 0.01; } });
        const picTags = PG.pics.map((r, i) => { const t = W.tag(`<div class="c-tag">${['Suzhou pingtan', 'Beijing opera', 'Northern Shaanxi folk music'][i]}</div>`, () => BK.at('left', (r[0] + r[2]) / 2, r[1] - 10, 0.02)); t.hidden = true; return t; });
        const MK = new Map();
        const mark = (key, make) => { if (!MK.has(key)) MK.set(key, make()); return MK.get(key); };
        const clearMarks = (keep = () => false) => { for (const [k, h] of MK) if (!keep(k)) { h.remove(); MK.delete(k); } };
        const writeAns = (key, r, text, delay = 0) => mark(key, () => BK.write('left', r, text, { delay }));
        const answers = (pk) => { const p = PEOPLE[pk], k = p.k; writeAns(`fav-${k}`, PG.fav[k], p.fav, 0.1); if (p.com && PG.com[k]) writeAns(`com-${k}`, PG.com[k], p.com, 0.6); };
        const ORDER = ['teng', 'clar', 'jack', 'deb'];
        const doneUpTo = (nn) => { for (const pk of ORDER.slice(0, nn)) answers(pk); };

        // ── 停住和揭晓
        const freeze = () => { sub.classList.remove('blind'); setLook('freeze'); frozen = true; R.orbitTo = 0.1; R.pushTo = 0.08; mus.setMuffle(true); sfx.rumble?.(0.6, 0.35); };
        let SHOT = null; const SHOT_NAME = () => SHOT?.name;
        const hearAgain = (s, id) => { const my = SID; setTimeout(() => { if (my !== SID || front !== s) return; mus.duck(true); showLine(id, { shown: true }); say(id, { onEnd: () => { if (my === SID) mus.duck(false); } }); }, 2200); };          // 揭晓以后：音乐压低，这一整句再听一遍
        const reveal = (s) => {
          sub.classList.remove('blind'); hearAgain(s, sub.dataset.id);
          setLook('reveal', s.p.col, s.p.genre); frozen = false; R.orbitTo = -0.03; R.pushTo = -0.03; actOn = s;
          sub.querySelector('.en').innerHTML = fmt(LINES[sub.dataset.id]?.en || '', true);
          if (s.key === 'deb' && SHOT_NAME() === 'd1') {          // 不怎么喜欢说唱：说唱的冷光一亮就灭，她委婉地摆手，Jack 从旁边探进来、蔫了
            actOn = null; pose(s, 'no'); setLook('reveal', PEOPLE.jack.col, 'rap'); mus.play('rap');
            setTimeout(() => { if (front !== s) return; mus.cut(); setLook('listen'); sfx.hit?.(0.4); const j = PEEPS.jack; pose(j, 'slump'); place(j, -1.75, 0.35, 1, 0, true); place(j, -1.45, 0.35, 1, 1); }, 1400);
            return;
          }
          mus.play(s.p.genre); sfx.swell?.(0.8, 0.35); pose(s, s.p.act[0]);
        };

        // ── 整节课
        const RECT = { over: [150, 120, 1320, 1700], a: [150, 230, 1320, 800], b: [150, 780, 1320, 1000], c: [150, 1020, 1320, 1580], d: [150, 1620, 1320, 1900] };
        const qdim = el('c-qdim'); const q = el('c-q'); q.style.opacity = 0;
        const ask = (html) => { q.innerHTML = html; q.style.opacity = html ? 1 : 0; qdim.style.opacity = html ? 1 : 0; };
        const base = () => { sub.classList.remove('blind'); for (const o of Object.values(PEEPS)) o.talking = false; LINE = false; stopVoice(); hideSub(); ask(''); R.orbitTo = 0; R.pushTo = 0; frozen = false; setLook('listen'); actOn = null; for (const s of Object.values(PEEPS)) { s.g.rotation.z = 0; if (s.key === 'jack' && s.cur === 'slump' && front !== s) place(s, -1.75, 0.35, 1, 0); } };
        const face = (key, poseName = 'talk', { look: lk = 'listen' } = {}) => { LINE = false; bookDown(); fly(FACE, 0.9); stepIn(key, poseName); setLook(lk); };
        const ONE_A = ['pingtan', 'opera', 'xintianyou'];
        const lineShot = (id, key, extra = {}) => ({ name: id, run: (st) => {
          base(); face(key, 'talk'); showLine(id, { first: extra.first }); mus.stop(0.3); mus.setMuffle(false); sub.classList.toggle('blind', SUBL === 0 && LINES[id].who === key);          // 先听后看：这个人说话时屏幕上只有名字
          say(id, { onKey: extra.first ? null : () => { if (!st()) freeze(); }, onEnd: () => { if (!st()) { if (extra.auto) S.next(); else if (extra.first) pose(PEEPS[key], 'listen'); } } });
        } });
        const hanShot = (id, key, extra = {}) => ({ name: id, run: (st) => {          // Han Lin 就是我们：话筒伸向下一个人，他（她）听着
          base(); clearMarks((k) => k.startsWith('fav-') || k.startsWith('com-') || k.startsWith('tick-')); face(key, 'listen');
          showLine(id); say(id, { onEnd: () => { if (!st() && extra.auto) S.next(); } });
        } });
        const revealShot = (key, id) => ({ name: id, run: (st, seq) => { const s = PEEPS[key]; if (!seq || front !== s) { base(); face(key, 'talk'); showLine(id); } reveal(s); } });
        const writeShot = (key, nn) => ({ name: `w${key}`, run: (st) => {
          stopVoice(); hideSub(); mus.stop(0.8); setLook('listen'); actOn = null;
          const r = PG.rows[PEOPLE[key].k]; bookUp([PG.table[0], r[0] - 50, PG.table[2], r[1] + 50]);
          clearMarks((k) => k.startsWith('fav-') || k.startsWith('com-') || k.startsWith('tick-')); doneUpTo(nn - 1);
          setTimeout(() => { if (st()) return; answers(key); sfx.chime?.(); }, 800);
          setTimeout(() => { if (!st() && key !== 'deb') S.next(); }, 2400);          // 答案写好，接着 Han 问下一个人
        } });
        const ENDS = [['tells a story', 'teng', 'sway'], ['I can dance to', 'clar', 'dance1'], ['has a strong rhythm', 'jack', 'nod1'], ['I can sing along to', 'deb', 'sing'], ['has beautiful lyrics', 'deb', 'sing']];
        const ends = el('c-ends', `<b>I like music that</b>${ENDS.map(([t], i) => `<span data-i="${i}">${t}</span>`).join('')}`);
        const playEnd = (i) => {          // 学生说了哪一种，那个人往前一步、他（她）的音乐响起来，旁边的人跟着晃
          const [text, key, poseName] = ENDS[i], s = PEEPS[key]; ask(`I like music that <span class="k">${text}</span>.`);
          ends.classList.add('on'); ends.querySelectorAll('span').forEach((x, j) => x.classList.toggle('on', j === i));
          lineup(); fly(LINEUP, 0.6); place(s, s.xTo, -0.2, 1.08, 1); pose(s, poseName); front = s;
          setLook('reveal', s.p.col, s.p.genre); actOn = s; mus.play(s.p.genre); sfx.swell?.(0.8, 0.35);
          // 课本里的人回应：这个人说“我也是”，问话的 Clarice 照课本 1d 的样子接（Oh, I agree! / Well, I prefer …），最后 How about you? 把话交给下一个学生
          const R1 = ['r_teng', 'r_clar', 'r_jack', 'r_deb', 'r_lyr'][i], my = SID;
          const talk = (id, who, then) => { if (my !== SID) return; ends.classList.remove('on'); mus.duck(true); const L = PEEPS[who]; const was = L.cur; L.talking = true; pose(L, 'talk'); showLine(id, { shown: true }); say(id, { onEnd: () => { L.talking = false; if (my !== SID) return; pose(L, was === 'talk' ? 'listen' : was); then?.(); } }); };
          setTimeout(() => talk(R1, key, () => {
            const end = () => talk('a_how', 'clar', () => { hideSub(); mus.duck(false); ends.classList.add('on'); });
            if (key === 'clar') end(); else talk('a_prefer', 'clar', end);
          }), 2200);
        };
        ends.addEventListener('click', (e) => { const x = e.target.closest('span'); if (!x) return; const i = +x.dataset.i; const j = CH[ci].shots.findIndex((sh) => sh.name === `end${i}`); if (j >= 0) go(ci, j); });
        const CH = [
          { k: 'open', name: '开场', shots: [{ name: 'open', run: () => { base(); clearMarks(); lineup(); fly(LINEUP, 0.1); bookDown(0.1); mark('h', () => BK.highlight('left', [396, 106, 1086, 178], { color: 0xffd27a })); ask('What do you like about music?'); } }] },
          { k: '1a', name: '1a', shots: [
            ...ONE_A.flatMap((m, i) => [
              { name: `1a${i}`, run: () => { base(); bookUp(RECT.a); veils.forEach((v, j) => { v.userData.to = j < i ? 0 : 0.98; }); picTags.forEach((t, j) => { t.hidden = j >= i; }); mus.play(m, { muffle: true }); } },
              { name: `1a${i}r`, run: (st, seq) => { if (!seq) CH[1].shots[i * 2].run(st); veils[i].userData.to = 0; picTags[i].hidden = false; mus.play(m, { muffle: false }); sfx.chime?.(); } },
            ]),
            { name: '1aq', run: () => { base(); mus.stop(0.8); veils.forEach((v) => { v.userData.to = 0; }); picTags.forEach((t) => { t.hidden = false; }); bookUp(RECT.a); ask('What other kinds of music do you know?'); } },
          ], leave: () => { picTags.forEach((t) => { t.hidden = true; }); mus.stop(0.4); } },
          { k: '1b', name: '1b', shots: [
            { name: '1bq', run: () => { base(); clearMarks(); veils.forEach((v) => { v.userData.to = 0; }); bookUp(RECT.b); mark('h1b', () => BK.highlight('left', PG.h1b, { color: 0xffd27a })); } },
            hanShot('h1', 'teng', { auto: true }), lineShot('t1', 'teng', { first: true, auto: true }), hanShot('h2', 'clar', { auto: true }), lineShot('c1', 'clar', { first: true, auto: true }), hanShot('h3', 'jack', { auto: true }), lineShot('j1', 'jack', { first: true, auto: true }), lineShot('d1', 'deb', { first: true, auto: true }), hanShot('h4', 'deb', { auto: true }), lineShot('d2', 'deb', { first: true }),
            { name: '1bt', run: () => { stopVoice(); hideSub(); bookUp(RECT.b); } },
            { name: '1bk', run: () => { ['folk', 'rock', 'rap', 'pop'].forEach((w, i) => { const r = PG.tick[w]; writeAns(`tick-${w}`, [r[0] - 6, r[1] - 4, r[2] + 14, r[3] + 4], '✓', i * 0.35); }); } },
          ] },
          { k: '1c', name: '1c', shots: [
            { name: '1cq', run: () => { base(); clearMarks(); bookUp(RECT.c); mark('h1c', () => BK.highlight('left', PG.h1c, { color: 0xffd27a })); } },
            hanShot('h1', 'teng', { auto: true }), lineShot('t1', 'teng'), revealShot('teng', 't1'), writeShot('teng', 1),
            hanShot('h2', 'clar', { auto: true }), lineShot('c1', 'clar'), revealShot('clar', 'c1'), writeShot('clar', 2),
            hanShot('h3', 'jack', { auto: true }), lineShot('j1', 'jack'), revealShot('jack', 'j1'), writeShot('jack', 3),
            lineShot('d1', 'deb'), revealShot('deb', 'd1'),
            hanShot('h4', 'deb', { auto: true }),
            lineShot('d2', 'deb'), revealShot('deb', 'd2'), writeShot('deb', 4),
          ] },
          { k: 'rt', name: '转述', leave: () => { kwTags.forEach((t) => { t.hidden = true; }); }, shots: [
            { name: 'rt0', run: () => { base(); bookDown(); lineup(); fly(LINEUP, 1.2); kwTags.forEach((t) => { t.hidden = false; t.el.classList.remove('on'); }); ask('Who likes what? Why?'); } },
            ...['teng', 'clar', 'jack', 'deb'].flatMap((k) => [
              { name: `rt-${k}`, run: () => { base(); bookDown(); lineup(); fly(LINEUP, 0.8); kwTags.forEach((t, j) => { t.hidden = false; t.el.classList.toggle('on', ['teng', 'clar', 'jack', 'deb'][j] === k); }); const o = PEEPS[k]; place(o, o.xTo, -0.45, 1.02, 1); showLine(`rt_${k}`); } },          // 往前一步：全班先转述（字幕里关键处是空的）
              { name: `rt-${k}m`, run: (st, seq) => { if (!seq) CH[CH.findIndex((x) => x.k === 'rt')].shots.find((x) => x.name === `rt-${k}`).run(st); showLine(`rt_${k}`, { shown: true }); say(`rt_${k}`); } },          // 再听一遍示范
            ]),
          ] },
          { k: '1d', name: '1d', leave: () => { ends.classList.remove('on'); }, shots: [
            { name: 'q1', run: (st) => { base(); face('clar', 'talk'); showLine('q1'); say('q1', { onEnd: () => { if (!st()) pose(PEEPS.clar, 'listen'); } }); } },
            { name: '1dk', run: () => { base(); bookDown(); lineup(); fly(LINEUP, 1.2); ask('I like music that <span class="gap"></span> .'); ends.classList.add('on'); ends.querySelectorAll('span').forEach((x) => x.classList.remove('on')); } },          // 话筒转向全班：四个人站成一排，看着你等你说
            ...ENDS.map((e, i) => ({ name: `end${i}`, run: () => { base(); playEnd(i); } })),          // playEnd 里自己补全上面那句
          ] },
          { k: 'q', name: 'Why?', shots: [
            { name: 'w1', run: () => { base(); ends.classList.remove('on'); bookUp(RECT.over); clearMarks(); doneUpTo(4); mark('h', () => BK.highlight('left', [396, 106, 1086, 178], { color: 0xffd27a })); ask('What do you like about music?'); } },
            { name: 'w2', run: () => { base(); bookDown(); lineup(); fly(LINEUP, 1.2); ask('Why do we need music?'); sfx.chime?.(); } },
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
        const replay = () => { const id = sub.dataset.id; if (id && LINES[id]) { const s = front; if (s) { setLook('listen'); frozen = false; R.orbitTo = 0; R.pushTo = 0; pose(s, 'talk'); } say(id, { onKey: s && LINES[id].en.includes('{') ? () => freeze() : null }); } };
        chap.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i, 0); });
        ctl.querySelector('.pv').onclick = S.prev; ctl.querySelector('.nx').onclick = S.next; ctl.querySelector('.rp').onclick = replay;
        const bSub = ctl.querySelector('.sb'); bSub.onclick = () => { SUBL = (SUBL + 1) % 4; bSub.textContent = `字幕：${['先听后看', '英文', '英文+中文', '不显示'][SUBL]}`; if (sub.dataset.id) { sub.classList.toggle('off', SUBL === 3); sub.classList.toggle('nozh', SUBL !== 2); } if (SUBL !== 0) sub.classList.remove('blind'); };
        const onKey = (e) => {
          if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); S.next(); }
          else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); S.prev(); }
          else if (e.key === 'r' || e.key === 'R') replay();
        };
        addEventListener('keydown', onKey);
        let idleT = 0; const wake = () => { root.classList.remove('c-idle'); clearTimeout(idleT); idleT = setTimeout(() => root.classList.add('c-idle'), 2600); };
        addEventListener('pointermove', wake);
        el('c-credit', '音乐：Kevin MacLeod、Mseq、张培建、梅兰芳、魏钰卿等（见 CREDITS）· 人物和背景：AI 生成 · 版本 B 试做');
        S.cleanup = () => { removeEventListener('keydown', onKey); removeEventListener('pointermove', wake); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); clearTimeout(idleT); stopVoice(); mus.dispose(); sfx.dispose(); };
        S.go = go; S.PEEPS = PEEPS; S.R = R; S.BK = BK; S.state = () => ({ ci, si, name: SHOT?.name });
        BK.ready.then(() => { if (!gone) go(0, 0); });
        wake();
      },
      dispose() { gone = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      update() {},
      debug: { get S() { return S; }, get at() { return S.state?.(); }, go: (c, s) => S.go?.(c, s), qa: [{ name: '开场', run: () => {}, wait: 2 }, { name: '1c', run: () => S.go(3, 2), wait: 4 }] },
    };
  },
};
