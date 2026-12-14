// 英语 九年级上册 Unit 6 Beyond Earth · Section B 1a–1e 阅读 Reaching for the Stars（课本第 56–57 页，PDF 第 64–65 页）。
// 一部能停下来的短片。
//   序（不放课文）：李白在山顶仰望星空，《夜宿山寺》整首 → 镜头升进真正的太空：太阳系的轨道，Section A 的天宫、巡天、嫦娥六号、祝融号。
//   第 1–4 段：整段课文排在画面下方（我们自己排的字），朗读到哪一句，那一句亮起来，画面换成那一句说的样子。
//     停下来等学生的地方：第 1 段读完停在 Can we visit the stars one day?；第 2 段读到 25 billion kilometres 之前，
//     学生把旅行者 1 号拖到自己觉得它现在在的位置，按下一步揭晓；金唱片在画面里，点它听地球的问候（朗读先停，听完接着读）；
//     第 3 段吃喝、健康安全两个问题读完停住。
//   结尾：Every step counts，四级台阶一级一级升起来，每一级带着课本 1d 的两句话，点空格出答案。
// 老师控制：◀ ▶（翻页笔也行）一句一句走；空格暂停 / 接着读（暂停时 ▶ 就是老师自己一句一句推）；点下面任何一句就从那一句读；
//   字幕三档（整段 + 这一句的中文 / 只留关键词 / 不显示）；上面一排是章节，随时跳。鼠标几秒不动，控制条和标题自己隐去。
// 朗读文件只在本机（public/audio/yingyu-9s/u6/local，已 gitignore）；没有朗读文件时照样能放：字幕按估计的时间走，没有声音。
// 事实：天宫轨道高约 390 km；巡天计划与天宫共轨；嫦娥六号 2024 年在月球背面取样 1,935.3 克；祝融号 2021 年在火星着陆；
//   阿波罗 13 号 1970 年离地球 400,171 km；阿波罗 11 号 1969 年登月（静海，北纬 0.67°、东经 23.47°）；
//   旅行者 1 号 1977 年发射，1979 年飞过木星，1980 年飞过土星，速度约 17 km/s；光速约 30 万 km/s；比邻星 4.2 光年 ≈ 40 万亿 km；
//   仙女座星系约 250 万光年；金唱片封面上 14 颗脉冲星标出太阳的位置，唱片里有 115 幅图、55 种语言的问候。
import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { englishWorld } from './kit/englishWorld.js';
import { buildSpace, SPACE_CSS, POS, RAD, AU, LY, MOON_YAW } from './kit/spaceScene.js';
import { enNum, zhNum } from './kit/distanceRail.js';
import { createSfx } from './kit/sfx.js';
import { assetUrl } from './kit/assetUrl.js';
import { sentenceAnatomy, ANATOMY_CSS } from './kit/sentenceAnatomy.js';

const ART = '/english/space/';
const AUD = '/audio/yingyu-9s/u6/local/';
let VOICE = true;          // 朗读开着：进一段就读，读完一句接下一句；暂停以后 ▶ 就是老师自己一句一句推
let SUBL = 0;              // 字幕：0 英文，1 英文 + 这一句的中文，2 只留这一句的关键词，3 不显示（默认只给英文，中文由老师按需打开）
let SFX_ON = true;         // 音效（克制的环境声和动作音）
let MUTE_NARR = false;     // 复述：片子照常走，朗读静音，只留关键词
const SUBS = ['英文', '英文+中文', '关键词', '不显示'];
let RETELL = null;         // 复述时记下原来的字幕档位，退出复述时还原

// 课文（我们自己排的字）：[ ] 里是关键词，那一句亮起来时是金色；“关键词”那一档只显示它们
const TEXT = {
  p1: [
    ['Since the beginning of human history, people have [looked up at the stars] and [wondered] what they were like.', '自从有了人类历史，人们就仰望星空，想知道星星是什么样子的。'],
    ['Many [ancient cultures] believed that these [points of light] were from [gods] or other [mysterious worlds].', '许多古代文化认为，这些光点来自神灵，或者来自别的神秘世界。'],
    ['However, as [science and technology] developed, we learnt [the truth] about stars.', '然而，随着科学技术的发展，我们知道了星星的真相。'],
    ['They are [real places] like our own sun, and they are [farther away than anyone imagined].', '它们是和我们的太阳一样真实的地方，而且比任何人想象的都要远。'],
    ['This raises the question: [Can we visit the stars one day?]', '这就引出了一个问题：有一天我们能去星星那里吗？'],
  ],
  p2: [
    ['The [man-made object] which has [travelled farthest] from Earth is [Voyager 1].', '离地球最远的人造物体是旅行者 1 号。'],
    ['This spacecraft was [launched in 1977].', '这艘飞船 1977 年发射。'],
    ['[In case] Voyager 1 is found by [alien life], a special [record] with [sounds and pictures] from Earth is carried on board.', '万一旅行者 1 号被外星生命发现，飞船上带着一张特别的唱片，里面有来自地球的声音和图片。'],
    ['It shows [who we are] and [where we are from].', '它告诉对方我们是谁、我们从哪里来。'],
    ['By 2025, Voyager 1 was over [25 billion kilometres] from Earth, but that is still [a long way from] Earth’s second-closest star, [Proxima Centauri].', '到 2025 年，旅行者 1 号离地球已经超过 250 亿千米，可离地球第二近的恒星比邻星还远得很。'],
    ['That star is [4.2 light years] away—about [40 trillion kilometres]!', '那颗星在 4.2 光年之外——大约 40 万亿千米！'],
  ],
  p3: [
    ['The [challenge] of visiting the stars gets even bigger for [space flights with humans].', '如果是载人飞行，去星星那里的挑战就更大了。'],
    ['The farthest that any human has travelled in space is only about [400,000 kilometres], to [the far side of the moon].', '人类在太空中到过最远的地方，只有大约 40 万千米远：月球的背面。'],
    ['[Time] is a big problem.', '时间是个大问题。'],
    ['At present, even a journey to the planet Mars will take around [six to nine months].', '目前，就算只是去火星，也要六到九个月左右。'],
    ['What will the astronauts [eat and drink] during this period?', '这段时间里，宇航员吃什么、喝什么？'],
    ['And how about their [health and safety]?', '他们的健康和安全又怎么办？'],
    ['These problems [grow] when we talk about visiting [another star].', '说到去另一颗恒星，这些问题就更大了。'],
    ['It might take [hundreds of thousands of years] to get there!', '到那里可能要几十万年！'],
  ],
  p4: [
    ['Scientists, however, believe that visiting the stars is [not a completely wild dream].', '不过，科学家们相信，去星星那里并不完全是异想天开。'],
    ['One idea is to have the astronauts [sleep during their journey], like some animals do in winter.', '一个办法是让宇航员在路上睡觉，就像有些动物冬天冬眠那样。'],
    ['Another is to [develop much faster spacecraft].', '另一个办法是造出快得多的飞船。'],
    ['While this is not possible right now, with [nations and scientists cooperating] with one another, there is [hope] that the necessary technology will be developed.', '虽然现在还做不到，但只要各国和科学家们相互合作，需要的技术就有希望造出来。'],
    ['Humans have [photographed other galaxies], [set foot on the moon], and even successfully [landed rovers on Mars].', '人类已经拍到了别的星系，登上了月球，甚至把火星车成功送上了火星。'],
    ['It seems likely that one day we will [reach the stars].', '看来，总有一天我们会到达星星那里。'],
  ],
};
const keysOf = (s) => [...s.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
const fmt = (s) => s.replace(/\[([^\]]+)\]/g, '<span class="k">$1</span>');

// 结尾的台阶：每一级是课本 1d 思维导图的一支（[ ] 是要学生说出来的空）
const STEPS = [
  { w: 'Curiosity', b: 'Human Imagination', p: ['Humans looked up at the stars and [wondered] what they were like.', 'People learnt the [truth] about stars as science and technology developed.'] },
  { w: 'Experiment', b: 'Achievement', p: ['Voyager 1 was launched in [1977].', 'Voyager 1 carried a special [record].'] },
  { w: 'Challenge', b: 'Challenge', p: ['Even a journey to the planet Mars will take around [six to nine] months.', 'Astronauts may face health and [safety] problems.'] },
  { w: 'Expectation', b: 'Expectation', p: ['Astronauts can [sleep] during their journey.', 'We can [develop] much faster spacecraft.'] },
];

// 课本 1c：每段的大意（课本给的四句，按段排好）；每段里 1d 那两句出自第几句；段和段之间原文里的衔接
const MAIN = ['Humans have long been curious about the stars.', 'No spacecraft has travelled close to a star.', 'Long distance space travel is difficult for humans.', 'In the future, it may be possible to visit a star.'];
const KEYSENT = [[0, 2], [1, 2], [3, 5], [1, 2]];
const HINGE = ['This raises the question…', '…gets even bigger', 'however'];
// 指代：读到这个词时，一道光连回它指的那一块（第几句、原文里的写法，带关键词的方括号）
const REFS = {
  p1: [{ s: 1, w: 'these [points of light]', to: [[0, 'the stars']] }, { s: 3, w: 'They', to: [[2, 'stars.']] }],
  p2: [{ s: 1, w: 'This spacecraft', to: [[0, '[Voyager 1]']] }, { s: 3, w: 'It', to: [[2, 'a special [record]']] }, { s: 4, w: 'that', to: [[4, '[25 billion kilometres]']] }, { s: 5, w: 'That star', to: [[4, '[Proxima Centauri]']] }],
  p3: [{ s: 6, w: 'These problems', to: [[4, '[eat and drink]'], [5, '[health and safety]']] }, { s: 7, w: 'there', to: [[6, '[another star]']] }],
  p4: [{ s: 2, w: 'Another', to: [[1, 'One idea']] }, { s: 3, w: 'this', to: [[2, '[develop much faster spacecraft]']] }],
};
// 本课星座：每颗星是这一课里的一处（c 第几章，s 那一章的第几个画面），连起来就是复述的路线
const NODES = [          // k 第几段，sent 那一段的第几句
  { k: 'p1', sent: 0, x: -0.8, y: -0.52, t: 'looked up at the stars', z: '第 1 段' },
  { k: 'p1', sent: 3, x: -0.61, y: -0.24, t: 'real places like our sun' },
  { k: 'p1', sent: 4, x: -0.42, y: -0.46, t: 'Can we visit the stars?' },
  { k: 'p2', sent: 1, x: -0.22, y: -0.08, t: 'Voyager 1 · 1977', z: '第 2 段' },
  { k: 'p2', sent: 2, x: -0.02, y: -0.3, t: 'a special record' },
  { k: 'p2', sent: 4, x: 0.17, y: 0.06, t: '25 billion km · 4.2 light years' },
  { k: 'p3', sent: 1, x: 0.33, y: -0.18, t: '400,000 km · the far side of the moon', z: '第 3 段' },
  { k: 'p3', sent: 3, x: 0.48, y: 0.2, t: 'six to nine months' },
  { k: 'p4', sent: 1, x: 0.63, y: 0.0, t: 'sleep · much faster spacecraft', z: '第 4 段' },
  { k: 'p4', sent: 5, x: 0.8, y: 0.42, t: 'reach the stars' },
];

// 长难句拆开（第几段:第几句）：主干、修饰挂在哪个词上、每一块回答什么问题、顺着英语的顺序每一块是什么意思（g）、术语（gl）
const ANAT = {
  'p2:0': {
    nodes: [
      { id: 'obj', t: 'The man-made object', kind: 'trunk', g: '这个人造物体', gl: '主语' },
      { id: 'which', t: 'which has travelled farthest from Earth', kind: 'mod', head: 'obj', q: 'Which object?', qz: '哪一个物体？', g: '它飞得离地球最远', gl: '定语从句' },
      { id: 'is', t: 'is', kind: 'trunk', g: '是', gl: '系动词' },
      { id: 'v1', t: 'Voyager 1.', kind: 'trunk', g: '旅行者 1 号。', gl: '表语' },
    ],
    en: ['obj', 'which', 'is', 'v1'],
  },
  'p2:2': {
    nodes: [
      { id: 'cond', t: 'In case Voyager 1 is found by alien life,', kind: 'clause', head: 'carried', q: 'In what case?', qz: '什么情况下用得上？', g: '万一旅行者 1 号被外星生命发现，', gl: '条件状语从句 · 被动' },
      { id: 'rec', t: 'a special record', kind: 'trunk', g: '一张特别的唱片', gl: '主语' },
      { id: 'with', t: 'with sounds and pictures', kind: 'mod', head: 'rec', q: 'What kind of record?', qz: '什么样的唱片？', g: '载有声音和图片', gl: '介词短语 · 后置定语' },
      { id: 'from', t: 'from Earth', kind: 'mod', head: 'with', q: 'From where?', qz: '从哪里来的？', g: '来自地球', gl: '介词短语 · 后置定语' },
      { id: 'carried', t: 'is carried on board.', kind: 'trunk', g: '被带上了飞船。', gl: '谓语 · 被动语态' },
    ],
    en: ['cond', 'rec', 'with', 'from', 'carried'],
  },
  'p4:3': {
    nodes: [
      { id: 'while', t: 'While this is not possible right now,', kind: 'clause', head: 'hope', q: 'Although…', qz: '虽然……', g: '虽然现在还做不到，', gl: '让步状语从句' },
      { id: 'with', t: 'with nations and scientists cooperating with one another,', kind: 'mod', head: 'hope', q: 'On what condition?', qz: '靠什么？', g: '只要各国和科学家们相互合作，', gl: 'with 复合结构 · 状语' },
      { id: 'hope', t: 'there is hope', kind: 'trunk', g: '就有希望', gl: 'there be 句型 · 主干' },
      { id: 'that', t: 'that the necessary technology will be developed.', kind: 'mod', head: 'hope', q: 'Hope for what?', qz: '希望什么？', g: '需要的技术会被研发出来。', gl: '同位语从句 · 被动' },
    ],
    en: ['while', 'with', 'hope', 'that'],
  },
};

const CSS = `
${SPACE_CSS}
${ANATOMY_CSS}
.sr-sub .ana{pointer-events:auto;cursor:pointer;color:#ffd59a;font-size:1.05em;margin:0 .3em 0 .2em;vertical-align:.04em;text-shadow:0 0 12px rgba(255,200,120,.85),0 0 2px rgba(255,220,170,.9);animation:sr-ana 2.4s ease-in-out infinite}
@keyframes sr-ana{50%{text-shadow:0 0 20px rgba(255,200,120,1),0 0 4px rgba(255,230,190,1)}}
.sr-sub .ana:hover{color:#fff}
.pt{position:absolute;inset:0;overflow:hidden;z-index:1;background:#02040a;transition:opacity 1.2s ease,transform .8s ease;pointer-events:none}
.pt .lay{position:absolute;left:-4%;top:-4%;width:108%;height:108%;will-change:transform}
.pt .lay img{position:absolute;display:block}
.pt .sky img{left:0;top:0;width:100%;height:100%;object-fit:cover}
.pt .tower img{right:-6%;bottom:-5%;width:78%;height:auto}
.pt .poet img{left:2%;bottom:2%;width:52%;height:auto}
.pt .glow{position:absolute;left:0;right:0;bottom:0;height:62%;background:linear-gradient(to top,rgba(92,112,150,.62),rgba(60,78,118,.32) 38%,rgba(30,40,70,0));pointer-events:none}
.pt .glow::after{content:"";position:absolute;left:-10%;width:70%;bottom:-10%;height:70%;background:radial-gradient(ellipse at 40% 80%,rgba(150,165,200,.35),transparent 65%)}
.pt canvas{position:absolute;inset:0;width:100%;height:100%}
.pt .bloom{position:absolute;inset:0;background:radial-gradient(circle at var(--sx,55%) var(--sy,30%),rgba(240,245,255,var(--a,0)) 0,rgba(205,220,255,calc(var(--a,0) * .6)) calc(var(--r,0) * 1vmax),rgba(0,0,0,0) calc(var(--r,0) * 2.6vmax))}
.lb-poem{position:absolute;left:38vw;top:14vh;z-index:4;pointer-events:none;display:flex;gap:1.4vw;align-items:flex-start;transition:opacity 1.2s,transform .8s ease}
.lb-poem .cols{writing-mode:vertical-rl;white-space:nowrap;font:500 clamp(26px,2.6vw,44px)/2.05 "Kaiti SC","STKaiti","KaiTi","Songti SC",serif;color:rgba(247,241,228,.94);letter-spacing:.24em;text-shadow:0 2px 22px rgba(0,0,0,.9)}
.lb-poem .cols span{display:block;transition:color .8s}
.lb-poem .cols span.hl{color:#ffd59a}
.lb-poem .ti{writing-mode:vertical-rl;font:500 clamp(13px,1.05vw,17px)/1.6 "Kaiti SC","STKaiti","KaiTi",serif;color:rgba(255,213,154,.78);letter-spacing:.28em;margin-top:.4em}
.sr-read{position:absolute;right:28px;top:76px;z-index:4;text-align:right;pointer-events:none;transition:opacity .5s}
.sr-read .n{font:600 clamp(26px,2.6vw,46px)/1.1 Georgia,serif;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.6)}
.sr-read .n small{font-size:.55em;color:rgba(255,255,255,.75)}
.sr-read .z{font:500 clamp(14px,1.2vw,19px)/1.5 "PingFang SC",sans-serif;color:#ffd59a;margin-top:2px}
.sr-read .w{font:500 13px/1.6 "PingFang SC",sans-serif;color:rgba(255,255,255,.7);margin-top:4px}
.sr-ask{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);z-index:4;text-align:center;pointer-events:none;animation:sr-in 1s ease-out both;width:max-content;max-width:min(1200px,84vw)}
.sr-ask .q{font:600 clamp(30px,3.4vw,58px)/1.25 Georgia,serif;color:#fff;text-shadow:0 2px 26px rgba(0,0,0,.85)}
.sr-ask .zh{font:500 clamp(14px,1.2vw,19px)/1.6 "PingFang SC",sans-serif;color:rgba(255,236,210,.85);margin-top:10px;text-shadow:0 1px 10px rgba(0,0,0,.8)}
@keyframes sr-in{from{opacity:0;transform:translate(-50%,calc(-50% + 14px))}to{opacity:1;transform:translate(-50%,-50%)}}
.sr-qs{position:absolute;left:6vw;top:17vh;z-index:4;pointer-events:none;max-width:36vw}
.sr-qs div{font:600 clamp(24px,2.5vw,42px)/1.3 Georgia,serif;color:#fff;text-shadow:0 2px 22px rgba(0,0,0,.85);margin-bottom:.45em;animation:sr-up .9s ease-out both}
.sr-qs div small{display:block;font:500 clamp(13px,1.05vw,17px)/1.6 "PingFang SC",sans-serif;color:rgba(255,236,210,.82);margin-top:2px}
@keyframes sr-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.sr-scrim{position:absolute;left:0;right:0;bottom:0;height:0;z-index:3;pointer-events:none;background:linear-gradient(to top,rgba(2,4,10,.9),rgba(2,4,10,.66) 52%,rgba(2,4,10,0));transition:height .7s ease}
.sr-sub{position:absolute;left:50%;bottom:88px;transform:translateX(-50%);width:min(1240px,82vw);z-index:4;pointer-events:none;transition:opacity .45s}
.sr-sub.off,.sr-sub.lvh{opacity:0}
.sr-sub.off .s,.sr-sub.lvh .s{pointer-events:none}
.sr-sub:not(.zhon) .zh{display:none}
.sr-sub .tx{font:400 clamp(18px,1.4vw,26px)/1.62 Georgia,"Times New Roman",serif;color:rgba(255,255,255,.38);text-shadow:0 1px 12px rgba(0,0,0,.75)}
.sr-sub .s{pointer-events:auto;cursor:pointer;transition:color .6s}
.sr-sub .s.past{color:rgba(255,255,255,.56)}
.sr-sub .s.on{color:#fff}
.sr-sub .s .k{transition:color .6s}
.sr-sub .s.on .k{color:#ffcf86}
.sr-sub .s:hover{color:rgba(255,255,255,.86)}
.sr-sub .zh{font:500 clamp(14px,1.1vw,18px)/1.6 "PingFang SC",sans-serif;color:rgba(244,239,230,.84);margin-top:10px;min-height:1.6em;text-shadow:0 1px 10px rgba(0,0,0,.85)}
.sr-sub .ky{display:none;text-align:center;font:600 clamp(26px,2.5vw,44px)/1.35 Georgia,serif;color:#ffcf86;text-shadow:0 2px 18px rgba(0,0,0,.7);min-height:1.35em}
.sr-sub .ky span+span::before{content:"·";margin:0 .6em;color:rgba(255,255,255,.45)}
.sr-sub.lvk .tx,.sr-sub.lvk .zh{display:none}
.sr-sub.lvk .ky{display:block}
.sr-sub .ky .op{color:rgba(255,255,255,.75);font-weight:400}
.sr-sub .ky .op::after{content:"";margin-right:.6em}
.sr-sub .rf,.sr-sub .rt{font-weight:inherit;transition:color .5s,text-shadow .5s}
.sr-sub .rf.lit{color:#bfe0ff;text-shadow:0 0 12px rgba(150,200,255,.8)}
.sr-sub .rt.lit{color:#bfe0ff;text-shadow:0 0 12px rgba(150,200,255,.7)}
.sr-sub svg.arcs{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.sr-sub svg.arcs path{fill:none;stroke:rgba(170,210,255,.85);stroke-width:1.6;stroke-linecap:round;filter:drop-shadow(0 0 4px rgba(150,200,255,.8))}
.sr-sub svg.arcs circle{fill:#d6ecff;filter:drop-shadow(0 0 4px rgba(150,200,255,.9))}
.sr-opt{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:4;display:flex;gap:2.2vw;pointer-events:none}
.sr-opt div{pointer-events:auto;cursor:pointer;min-width:15vw;padding:22px 26px;border-radius:14px;border:1px solid rgba(255,214,150,.45);background:linear-gradient(180deg,rgba(50,58,96,.6),rgba(12,14,28,.8));box-shadow:0 18px 50px rgba(0,0,0,.5);color:#ffe2b0;font:400 clamp(20px,1.7vw,28px)/1.3 Georgia,serif;text-align:center;transition:transform .4s,border-color .4s,box-shadow .4s;animation:sr-up .8s ease-out both}
.sr-opt div b{display:block;font:600 clamp(14px,1.1vw,17px) "PingFang SC",sans-serif;color:rgba(255,236,210,.7);margin-bottom:6px}
.sr-opt div.on{border-color:#ffd59a;box-shadow:0 0 0 2px rgba(255,213,154,.5),0 18px 50px rgba(0,0,0,.5);transform:translateY(-6px)}
.sr-page{position:absolute;left:50%;top:54%;transition:top .8s ease;transform:translate(-50%,-50%) perspective(1600px) rotateY(-6deg) rotateX(3deg);z-index:4;width:min(980px,64vw);padding:34px 44px 30px;border-radius:6px;background:linear-gradient(180deg,rgba(244,238,224,.96),rgba(228,220,200,.96));box-shadow:0 40px 90px rgba(0,0,0,.6);color:#2a241a;pointer-events:none;animation:sr-page 1s ease-out both}
@keyframes sr-page{from{opacity:0;transform:translate(-50%,-46%) perspective(1600px) rotateY(-14deg) rotateX(6deg)}}
.sr-page h1{margin:0 0 4px;font:600 clamp(26px,2.4vw,40px)/1.15 Georgia,serif;color:#1d2b4a}
.sr-page .kick{font:600 12px "PingFang SC",sans-serif;letter-spacing:.2em;color:#a2702c;text-transform:uppercase;margin-bottom:14px}
.sr-page .cols{columns:2;column-gap:34px;font:clamp(11px,.92vw,15px)/1.55 Georgia,serif;text-align:justify}
.sr-page .cols p{margin:0 0 .7em}
.sr-page .tt{position:absolute;right:26px;top:-16px;padding:8px 16px;border-radius:20px;background:#1d2b4a;color:#ffe2b0;font:600 clamp(14px,1.1vw,17px) "PingFang SC",Georgia,sans-serif;opacity:0;transition:opacity .6s}
.sr-page.typed .tt{opacity:1}
.sr-ctl{position:absolute;right:24px;bottom:22px;z-index:6;display:flex;align-items:center;gap:2px;padding:5px;border-radius:30px;background:rgba(6,8,14,.5);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:opacity .6s}
.sr-ctl button{height:40px;min-width:40px;padding:0 13px;border-radius:20px;border:0;background:none;color:rgba(255,255,255,.88);font:500 14px "PingFang SC",sans-serif;cursor:pointer;white-space:nowrap}
.sr-ctl button:hover{background:rgba(255,255,255,.1)}
.sr-ctl button:disabled{opacity:.28;cursor:default;background:none}
.sr-ctl button[hidden]{display:none}
.sr-ctl .nx{background:rgba(255,255,255,.14);color:#fff;font-weight:600;padding:0 18px}
.sr-ctl .nx.wait{background:#ffcf86;color:#1a1206;animation:sr-go 1.8s ease-in-out infinite}
@keyframes sr-go{50%{box-shadow:0 0 0 6px rgba(255,207,134,.18)}}
.sr-ctl b{display:inline-block;width:12px;text-align:center;margin-right:6px;font-weight:600}
.sr-chap{position:absolute;left:50%;top:16px;transform:translateX(-50%);z-index:6;display:flex;gap:2px;transition:opacity .6s}
.sr-chap button{border:0;background:none;color:rgba(244,239,230,.58);font:500 13px/1 "PingFang SC",Georgia,sans-serif;padding:9px 11px;cursor:pointer;border-radius:16px;white-space:nowrap}
.sr-chap button:hover{color:#fff}
.sr-chap button.on{color:#ffcf86;background:rgba(255,255,255,.08)}
.ew-root .ew-top{transition:opacity .6s}
.ew-root.sr-idle .ew-top,.ew-root.sr-idle .sr-ctl,.ew-root.sr-idle .sr-chap{opacity:0;pointer-events:none}
.ew-root.sr-idle{cursor:none}
.sr-ring{position:absolute;left:0;top:0;z-index:4;pointer-events:none;border-radius:50%;border:2px solid rgba(255,214,150,.7);box-shadow:0 0 26px rgba(255,200,120,.3);animation:sr-ring 2.2s ease-out infinite;display:none}
@keyframes sr-ring{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.16);opacity:0}}
.sr-tip{position:absolute;left:0;top:0;z-index:4;pointer-events:none;transform:translate(-50%,0);font:500 14px "PingFang SC",sans-serif;color:rgba(255,236,210,.9);text-shadow:0 1px 10px rgba(0,0,0,.9);white-space:nowrap;display:none}
.sr-hello{position:absolute;left:0;top:0;z-index:4;pointer-events:none;transform:translate(-50%,0);font:italic 400 clamp(17px,1.4vw,24px)/1.4 Georgia,serif;color:#ffe2b0;text-shadow:0 2px 16px rgba(0,0,0,.9);white-space:nowrap;opacity:0;transition:opacity .6s}
.sr-rt{font:600 clamp(15px,1.2vw,20px)/1.25 Georgia,serif;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.95);transform:translate(calc(-100% - 16px),-50%);text-align:right;transition:opacity .8s}
.sr-rt small{display:block;font:500 12px/1.5 "PingFang SC",sans-serif;color:rgba(255,224,180,.88)}
.sr-flash{position:absolute;inset:0;z-index:5;pointer-events:none;background:#fff;opacity:0}
.sr-vf{position:absolute;z-index:4;pointer-events:none;opacity:0;transition:opacity .4s}
.sr-vf i{position:absolute;width:26px;height:26px;border:2px solid rgba(255,255,255,.85)}
.sr-vf i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}.sr-vf i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}
.sr-vf i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}.sr-vf i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
.sr-title{position:absolute;left:6vw;top:15vh;z-index:4;pointer-events:none;transition:opacity 1s}
.sr-title b{display:block;font:600 clamp(34px,3.8vw,64px)/1.15 Georgia,serif;color:#fff;text-shadow:0 2px 26px rgba(0,0,0,.8)}
.sr-title small{display:block;font:500 clamp(14px,1.2vw,19px)/1.6 "PingFang SC",sans-serif;color:rgba(255,236,210,.82);margin-top:8px}
.sr-st{transform:translate(0,calc(-100% - 12px));width:30vh;white-space:normal;pointer-events:auto;transition:opacity .9s;box-sizing:border-box;padding-right:14px}
.sr-st b{display:block;font:600 clamp(26px,4.2vh,48px)/1.1 Georgia,serif;color:#ffcf86;text-shadow:0 2px 16px rgba(0,0,0,.8)}
.sr-st i{display:block;font:normal 600 clamp(11px,1.45vh,15px)/1.6 "PingFang SC",sans-serif;letter-spacing:.12em;color:rgba(255,236,210,.7);text-transform:uppercase;margin:2px 0 8px}
.sr-st p{margin:0 0 9px;font:clamp(17px,2.4vh,28px)/1.38 Georgia,serif;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.9);white-space:normal}
.sr-st u{text-decoration:none;display:inline-block;min-width:3.6em;border-bottom:2px solid rgba(255,213,154,.8);text-align:center;color:transparent;cursor:pointer;transition:color .4s;line-height:1.2}
.sr-st u.on{color:#ffd59a}
.sr-goal{transform:translate(calc(-100% - 30px),-50%);text-align:right;white-space:nowrap;transition:opacity 1s}
.sr-goal b{display:block;font:600 clamp(20px,1.9vw,32px)/1.2 Georgia,serif;color:#fff;text-shadow:0 2px 20px rgba(0,0,0,.85)}
.sr-pblk{position:absolute;left:0;top:0;z-index:4;pointer-events:none;transform:translate(0,calc(-100% - 12px));font:clamp(12px,1.55vh,15px)/1.45 Georgia,serif;color:rgba(255,255,255,.62);text-shadow:0 1px 8px rgba(0,0,0,.9)}
.sr-pblk b{display:block;font:600 11px/1.6 "PingFang SC",sans-serif;letter-spacing:.14em;color:rgba(255,236,210,.6);text-transform:uppercase;margin-bottom:4px}
.sr-pblk .s{transition:color .5s}
.sr-pblk .s.key{color:#ffe2b0}
.sr-riser .cv{cursor:pointer;color:transparent;border-bottom:2px solid rgba(255,213,154,.55);transition:color .45s,border-color .45s}
.sr-riser .cv.on{color:inherit;border-color:transparent}
.sr-riser{transform:translate(-50%,-50%);text-align:center;font:italic clamp(14px,1.9vh,19px)/1.35 Georgia,serif;color:rgba(255,255,255,.9);white-space:normal;text-shadow:0 1px 8px rgba(0,0,0,.8)}
.sr-hinge{transform:translate(10px,-100%);font:italic 600 clamp(12px,1.6vh,16px)/1.2 Georgia,serif;color:#ffcf86;white-space:nowrap;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.sr-node.dn{transform:translate(-50%,16px)}
.sr-node{transform:translate(-50%,calc(-100% - 16px));text-align:center;font:600 clamp(14px,1.8vh,18px)/1.25 Georgia,serif;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.95);white-space:nowrap;pointer-events:auto;cursor:pointer}
.sr-node small{display:block;font:500 11px/1.5 "PingFang SC",sans-serif;color:rgba(255,224,180,.85)}
.sr-node:hover{color:#ffcf86}
.sr-credit{position:absolute;left:24px;bottom:10px;z-index:4;font:11px "PingFang SC",sans-serif;color:rgba(255,255,255,.3);pointer-events:none}
`;

export default {
  id: 'starreach',
  fig: 'Section B 1b',
  title: 'Reaching for the Stars：从李白到旅行者 1 号',
  flow: 'explore',
  ask: 'Can we visit the stars one day?',
  need: '课文里的数字就是飞过的距离。',
  conclusion: { crops: [{ page: 64, rect: [60, 255, 505, 360] }, { page: 64, rect: [60, 640, 505, 700] }], quote: 'They are real places like our own sun, and they are farther away than anyone imagined.', src: '课本 · Unit 6 Section B Reaching for the Stars' },

  create() {
    const group = new THREE.Group();
    let W = null, style = null, dead = false;
    const S = {};

    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 6 Beyond Earth', title: 'Reaching for the Stars · Section B 1a–1e', unit: 'u6open', director: false, exposure: 1.0, bloom: { strength: 0.7, radius: 0.5, threshold: 0.72 } });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, root } = W;
        const V3 = THREE.Vector3;
        camera.near = 0.05; camera.far = 30000; camera.updateProjectionMatrix();
        const el = (cls, html = '', before = null) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; if (before) root.insertBefore(e, before); else root.append(e); return e; };
        const clamp01 = (x) => Math.min(1, Math.max(0, x));
        const now = () => performance.now();
        el('sr-credit', '银河、行星贴图：Solar System Scope（CC BY 4.0）· 旅行者 1 号模型：NASA · 剪影：AI 生成');
        const sp = buildSpace(W);
        const sfx = createSfx(); if (!SFX_ON) sfx.setMuted(true);
        const wakeAudio = () => sfx.resume(); addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);

        // ── 李白仰望星空：真实的银河（同一张全景，后面太空里也是它）+ 山顶高楼和诗人的剪影
        const pt = el('pt', `<div class="lay sky"><img src="${assetUrl(`${ART}sky-ground.jpg`)}" alt=""></div><canvas></canvas><div class="glow"></div><div class="lay tower"><img src="${assetUrl(`${ART}tower-sil.png`)}" alt=""></div><div class="lay poet"><img src="${assetUrl(`${ART}libai-sil.png`)}" alt=""></div><div class="bloom"></div>`, root.querySelector('.ew-labels'));
        const [laySky, layTower, layPoet] = ['.sky', '.tower', '.poet'].map((q) => pt.querySelector(q));
        const bloom = pt.querySelector('.bloom'), tw = pt.querySelector('canvas');
        const cam = { x: 0, y: 0, s: 1, tx: 0, ty: 0, ts: 1, sp: 0.45 };
        const twk = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random() * 0.6, r: Math.random() * 1.1 + 0.5, p: Math.random() * 6.28 }));
        W.tick((dt, t) => {
          if (pt.style.opacity === '0') return;
          const k = Math.min(1, dt * cam.sp);
          cam.x += (cam.tx - cam.x) * k; cam.y += (cam.ty - cam.y) * k; cam.s += (cam.ts - cam.s) * k;
          const px = W.pointer.x, py = W.pointer.y;
          const put = (e, f) => { e.style.transform = `translate(${(cam.x - px * 0.8) * f}%, ${(cam.y - py * 0.5) * f}%) scale(${1 + (cam.s - 1) * f})`; };
          put(laySky, 0.35); put(layTower, 0.8); put(layPoet, 1.15);
          const w = (tw.width = tw.clientWidth), hh = (tw.height = tw.clientHeight), g = tw.getContext('2d'); g.clearRect(0, 0, w, hh);
          for (const s of twk) { const a = Math.max(0, Math.sin(t * 1.1 + s.p)) ** 10; if (a < 0.02) continue; g.fillStyle = `rgba(232,240,255,${a * 0.7})`; g.beginPath(); g.arc(s.x * w, s.y * hh, s.r, 0, 7); g.fill(); }
        });
        const poem = el('lb-poem', '<div class="cols"><span>危楼高百尺，</span><span>手可摘星辰。</span><span>不敢高声语，</span><span>恐惊天上人。</span></div><div class="ti">夜宿山寺 · 李白</div>');
        const lines = [...poem.querySelectorAll('.cols span')];
        const paintingOn = (on) => { pt.style.opacity = on ? '1' : '0'; poem.style.opacity = on ? '1' : '0'; sp.group.visible = !on; sfx.ambience(on ? 'night' : 'space'); };
        const intoSky = () => new Promise((done) => {
          bloom.style.setProperty('--sx', '52%'); bloom.style.setProperty('--sy', '34%');
          cam.sp = 1.1; cam.ts = 2.2; cam.ty = 10; sfx.swell(2.4);
          const t0 = now();
          const off = W.tick(() => { const k = Math.min(1, (now() - t0) / 2300), e = k * k * k; bloom.style.setProperty('--a', Math.min(1, e * 1.2).toFixed(3)); bloom.style.setProperty('--r', (e * 70).toFixed(2)); if (k >= 1) { off(); done(); } });
        });
        const resetPainting = (s0 = 1) => { cam.sp = 0.45; bloom.style.setProperty('--a', 0); cam.s = s0; };

        // ── 右上角的读数（只放数字和换算，句子本身在字幕里）
        const read = el('sr-read'); read.style.opacity = 0;
        const drawRead = (km, what = '') => { const e = enNum(km).split(' '); read.innerHTML = `<div class="n">${e[0]} <small>${e[1] ? `${e[1]} ` : ''}km</small></div><div class="z">= ${zhNum(km)} 千米</div>${what ? `<div class="w">${what}</div>` : ''}`; read.style.opacity = 1; };
        const readText = (html) => { read.style.opacity = 1; read.innerHTML = html; };

        // ── 标签：有的画面要换一下标签上的字，收场时换回来
        const TAG0 = {};
        const setTag = (k, html) => { const e = sp.tags[k].el.firstChild; if (!(k in TAG0)) TAG0[k] = e.innerHTML; e.innerHTML = html; };
        const restoreTags = () => { for (const k of Object.keys(TAG0)) { sp.tags[k].el.firstChild.innerHTML = TAG0[k]; delete TAG0[k]; } };
        const labels = (...k) => { for (const x of k) sp.vis.labels.add(x); };          // 先加的优先：挤在一起时留它

        // ── Section A 学过的：天宫、巡天绕着地球，嫦娥六号在月球背面，祝融号在火星
        const orbitPts = (r, n = 160) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return new V3(Math.cos(a) * r, Math.sin(a) * r * 0.35, -Math.sin(a) * r).add(POS.earth); });
        const tgOrbit = sp.line(orbitPts(6761), POS.earth, { color: 0x9fd0ff, width: 1.6, opacity: 0.85 });
        const tg = sp.dot('tiangong', POS.earth, { color: 0xffffff, px: 16, label: 'Tiangong · 天宫<small>空间站 · 离地约 390 km · Section A</small>' });
        const xt = sp.dot('xuntian', POS.earth, { color: 0xffe3a6, px: 13, label: 'Xuntian · 巡天<small>中国空间站望远镜（计划发射）· Section A</small>', cls: 'l' });
        const onSurface = (bodyKm, r, lat, lon, yaw = 0) => { const phi = THREE.MathUtils.degToRad(lon + 180), th = THREE.MathUtils.degToRad(90 - lat); return new V3(-Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th)).applyAxisAngle(new V3(0, 1, 0), yaw).multiplyScalar(r).add(bodyKm); };          // yaw：球转过的角度（月球的正面朝着地球）
        sp.dot('change6', onSurface(POS.moon, RAD.moon * 1.02, -41.6, -154, MOON_YAW), { color: 0xffd28a, px: 12, label: "Chang'e-6 · 嫦娥六号<small>2024 · 月球背面 · 取回 1,935.3 克样品</small>" });
        sp.dot('zhurong', onSurface(POS.mars, RAD.mars * 1.02, 25.1, 109.9), { color: 0xffd28a, px: 12, label: 'Zhurong · 祝融号<small>2021 · 在火星着陆</small>' });
        sp.dot('apollo11', onSurface(POS.moon, RAD.moon * 1.02, 0.674, 23.473, MOON_YAW), { color: 0xffd28a, px: 12, label: 'Apollo 11 · 1969<small>人类第一次踏上月球</small>' });
        W.tick((dt, t) => { if (!sp.group.visible) return; const a = t * 0.9; const p = (ph) => new V3(Math.cos(a + ph) * 6761, Math.sin(a + ph) * 6761 * 0.35, -Math.sin(a + ph) * 6761).add(POS.earth); tg.km.copy(p(0)); xt.km.copy(p(-0.35)); });
        const md = POS.moon.clone().sub(POS.earth).normalize(), mside = new V3().crossVectors(md, new V3(0, 1, 0)).normalize();
        const apollo = sp.line(Array.from({ length: 201 }, (_, i) => { const a = (i / 200) * Math.PI * 2, R0 = RAD.earth + 190; return md.clone().multiplyScalar(R0 + (1 - Math.cos(a)) * 0.5 * (384400 + 14700 - R0)).add(mside.clone().multiplyScalar(Math.sin(a) * 21000)).add(POS.earth); }), POS.earth, { color: 0xffc27a, width: 2 });
        sp.dot('apollo', POS.earth.clone().add(md.clone().multiplyScalar(399100)), { color: 0xffd28a, px: 0, label: 'Apollo 13, 1970<small>人类到过的最远处 · 400,171 km</small>' }); sp.tags.apollo.dy = 26;
        const moonOrbit = sp.line(Array.from({ length: 181 }, (_, i) => { const a = (i / 180) * Math.PI * 2; return md.clone().multiplyScalar(Math.cos(a) * 384400).add(mside.clone().multiplyScalar(Math.sin(a) * 384400)).add(POS.earth); }), POS.earth, { color: 0xbfd2ff, width: 1.4, opacity: 0.6 });

        // ── 光年：一个光点从太阳出发，路上标出 8 分钟、23 小时、4.2 年
        const lightDot = sp.dot('light', POS.sun, { color: 0xffffff, px: 26, label: 'light · 光', cls: 'u' });
        const starLine = sp.line([POS.sun, POS.proxima], POS.sun, { color: 0xffd28a, width: 1.6, dashed: true, opacity: 0.75 }); starLine.dash = 4.0e13 / 90;

        // ── 去火星：霍曼转移轨道，飞船一个月一个月往前走
        const hoh = (() => { const r1 = AU, r2 = 1.524 * AU, a = (r1 + r2) / 2, e = (r2 - r1) / (r2 + r1), ang0 = 0.4; return Array.from({ length: 161 }, (_, i) => { const th = (i / 160) * Math.PI; const r = (a * (1 - e * e)) / (1 + e * Math.cos(th)); return new V3(Math.cos(ang0 + th) * r, 0, -Math.sin(ang0 + th) * r); }); })();
        const hohLine = sp.line(hoh, POS.sun, { color: 0xffc27a, width: 2 });
        const craft = sp.dot('craft', hoh[0], { color: 0xffd28a, px: 22, label: '', cls: 'u' }); sp.tags.craft.dy = -10;
        const sailDot = sp.dot('sail', POS.sun, { color: 0xbfe0ff, px: 30, label: 'a much faster spacecraft<small>快得多的飞船（设想）</small>', cls: 'u' });
        W.tick((dt) => { if (S.sailAt == null || !sp.group.visible) return; S.sailAt = Math.min(0.8, S.sailAt + dt * (S.sailV ?? 0) * 0.18); sailDot.km.copy(POS.proxima).multiplyScalar(S.sailAt); });

        // ── 几个常用的镜头；镜头飞的时候有风声，飞得越远（比例变化越大）声音越大
        const fly = (view, dur = 2.6) => { const fromS = sp.rig.S, toS = view.S ?? fromS, dz = Math.abs(Math.log10(toS / fromS)), dm = view.tgt ? view.tgt.distanceTo(sp.rig.tgt) / Math.max(fromS, toS) : 0; const k = Math.min(1, dz / 9 + Math.min(0.35, dm / 40)); if (sp.group.visible && k > 0.05) sfx.whoosh(dur, 0.25 + 0.75 * k); return sp.fly(view, dur); };
        const lineView = (a, b, frac = 10.5) => { const Lv = b.clone().sub(a).normalize(), Y = new V3(0, 1, 0), upv = Y.clone().sub(Lv.clone().multiplyScalar(Y.dot(Lv))).normalize(); let dir = new V3().crossVectors(upv, Lv).add(upv.clone().multiplyScalar(0.3)).normalize(); if (new V3().crossVectors(dir.clone().negate(), upv).dot(Lv) < 0) dir = new V3().crossVectors(Lv, upv).add(upv.clone().multiplyScalar(0.3)).normalize(); return { tgt: a.clone().lerp(b, 0.5), S: a.distanceTo(b) / frac, dir, dist: 14, fov: 45, up: upv }; };
        const earthMoonView = (() => { const Sx = 12742; const tgt = POS.earth.clone().add(md.clone().multiplyScalar(384400 * 0.18)).add(new V3(0, -0.32 * Sx, 0)); const c = POS.earth.clone().add(md.clone().multiplyScalar(-3.07 * Sx)).add(new V3(0, 0.66 * Sx, 0)).add(mside.clone().multiplyScalar(2.18 * Sx)); const d = c.clone().sub(tgt); return { tgt, S: Sx, dir: d.clone().normalize(), dist: d.length() / Sx, fov: 48 }; })();
        const innerSolar = { tgt: POS.sun, S: (1.75 * AU) / 6, dir: new V3(0.1, 0.62, 0.78).normalize(), dist: 13, fov: 45 };
        const GC = new V3(1, 0, 0).applyEuler(new THREE.Euler(0.95, 0.4, 0.3)), GN = new V3(0, 1, 0).applyEuler(new THREE.Euler(0.95, 0.4, 0.3));          // 银河中心、银河北极（世界坐标）
        const skyView = { tgt: POS.sun, S: 3e15, dir: GC.clone().addScaledVector(GN, 0.42).normalize().negate(), dist: 14, fov: 55, up: GN.clone() };
        const vegaPoint = { tgt: POS.vega, S: 2e12, dir: POS.sun.clone().sub(POS.vega).normalize().add(new V3(0.12, 0.1, 0)).normalize(), dist: 14, fov: 50 };
        const starView = () => lineView(POS.sun, POS.proxima);
        const voyagerView = () => { const ax = sp.vgAxes(); return { tgt: POS.voyager.clone().addScaledVector(ax.y, 0.0022 * 1.1), S: 0.0022, dir: ax.z.clone().multiplyScalar(0.62).add(ax.x.clone().multiplyScalar(0.7)).add(ax.y.clone().multiplyScalar(0.28)).normalize(), dist: 11.5, fov: 40, up: ax.y }; };
        const nightEarth = (() => { const R = RAD.earth, toSun = POS.sun.clone().sub(POS.earth).normalize(), up = new V3(0, 1, 0), side = new V3().crossVectors(toSun, up).normalize(); const off = toSun.clone().multiplyScalar(-2.9 * R).addScaledVector(up, -0.55 * R).addScaledVector(side, 0.3 * R); return { tgt: POS.earth.clone().addScaledVector(up, 1.15 * R), S: R / 3, dir: off.clone().normalize(), dist: off.length() / (R / 3), fov: 50 }; })();
        const E = { yaw: 0, base: 0, t0: 0, w: 0.02 };
        const faceEarth = (lonDeg, view) => { const cam = view.tgt.clone().addScaledVector(view.dir.clone().normalize(), view.dist * view.S).sub(POS.earth); E.base = Math.atan2(-cam.z, cam.x) - THREE.MathUtils.degToRad(lonDeg) - 0.08; E.t0 = now() / 1000; };          // 贴图上经度 lon 那一面转向镜头
        W.tick((dt) => { const want = E.base + E.w * (now() / 1000 - E.t0); const d = Math.atan2(Math.sin(want - E.yaw), Math.cos(want - E.yaw)); E.yaw += d * Math.min(1, dt * 2.5); sp.bodies.earth.mesh.rotation.y = E.yaw; });          // 地球一直在慢慢自转
        const nationsView = { tgt: POS.earth, S: RAD.earth / 2.4, dir: POS.sun.clone().sub(POS.earth).normalize().add(new V3(0.35, 0.42, 0)).normalize(), dist: 10, fov: 45 };
        const marsView = () => { const n = sp.dots.zhurong.km.clone().sub(POS.mars).normalize(); return { tgt: POS.mars, S: RAD.mars / 2.1, dir: n.add(new V3(0, 0.15, 0)).normalize(), dist: 10, fov: 45 }; };

        // ── 旅行者 1 号近景：细小的尘埃从前面迎过来，看得出它在飞
        const dust = (() => {
          const n = 260, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) pos.set([(Math.random() - 0.5) * 60, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 120], i * 3);
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.55, depthWrite: false })); pts.frustumCulled = false; pts.visible = false; sp.group.add(pts); return pts;
        })();
        W.tick((dt) => {
          dust.visible = sp.group.visible && !!S.dustOn;
          if (!dust.visible) return;
          const a = dust.geometry.attributes.position;
          for (let i = 0; i < a.count; i++) { let z = a.getZ(i) + dt * 26; if (z > 60) z -= 120; a.setZ(i, z); }
          a.needsUpdate = true; dust.position.copy(sp.place(POS.voyager, new V3())); dust.quaternion.copy(sp.vg.group.quaternion); dust.scale.setScalar(0.001 / sp.rig.S);
        });

        // ── 旅行者 1 号的路：1977 从地球出发，1979 飞过木星，1980 飞过土星，然后离开行星所在的平面一直往外；
        //    2025 年以后的那一段也算出来，学生猜的时候可以拖过头
        const vgCurve = new THREE.CatmullRomCurve3([POS.earth.clone(), POS.earth.clone().lerp(POS.jupiter, 0.5).add(new V3(0, 0, 0.6 * AU)), POS.jupiter.clone(), POS.saturn.clone(), POS.saturn.clone().lerp(POS.voyager, 0.25), POS.voyager.clone()], false, 'centripetal');
        const GP = vgCurve.getSpacedPoints(400), iVoy = 400;
        { const out = POS.voyager.clone().sub(GP[392]).normalize(); for (let i = 1; i <= 240; i++) GP.push(POS.voyager.clone().addScaledVector(out, (i / 240) * 2.2e10)); }
        const nearGP = (p) => { let b = 0, bd = Infinity; GP.forEach((q, i) => { const d = q.distanceToSquared(p); if (d < bd) { bd = d; b = i; } }); return b; };
        const iJup = nearGP(POS.jupiter), iSat = nearGP(POS.saturn);
        const trail = sp.line(GP, POS.sun, { color: 0xffc27a, width: 2, opacity: 1 });          // 比辉光门槛暗一点：太亮的细线在辉光里会变成一串亮珠
        const gTrail = sp.line(GP, POS.sun, { color: 0x9aa6bd, width: 1.6, opacity: 1 });
        const setTrail = (o, n) => { o.line.geometry.instanceCount = Math.max(1, Math.min(GP.length - 1, n)); };          // 只画前 n 段
        const vgMover = sp.dot('vgmove', POS.earth, { color: 0xffe3a6, px: 20, label: '', cls: 'u' }); sp.tags.vgmove.dy = -8;
        const guessDot = sp.dot('guess', GP[iSat], { color: 0xffffff, px: 22, label: 'Voyager 1 · 2025 ?<small>拖着它往外走</small>', cls: 'u' }); sp.tags.guess.dy = -8;
        const yearAt = (n) => (n <= iJup ? 1977.7 + (1.5 * n) / iJup : n <= iSat ? 1979.2 + (1.7 * (n - iJup)) / (iSat - iJup) : 1980.9);
        const G = { on: false, g: -1, drag: false };
        const guessView = () => { const v = lineView(POS.sun, POS.voyager, 6.4); v.tgt = POS.sun.clone().lerp(POS.voyager, 0.6); return v; };

        // ── 金唱片：画面里的一张金色圆盘（封面上刻着唱片和唱针、图像信号、氢原子、脉冲星地图），点它听地球的问候
        const REC = (() => {
          const N = 1024, C = N / 2;
          const PUL = [[0, 92], [22, 70], [40, 118], [65, 84], [90, 110], [118, 60], [140, 96], [165, 75], [190, 122], [215, 66], [240, 104], [262, 88], [290, 72], [325, 112]];
          const draw = (g, part) => {
            g.lineCap = 'round'; g.lineJoin = 'round';
            if (part !== 'map') { // 左上：唱片和唱针（俯视、侧视），一圈刻度
              const x = C - 200, y = C - 175;
              g.beginPath(); g.arc(x, y, 92, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, 13, 0, 7); g.stroke();
              g.beginPath(); g.moveTo(x + 128, y - 70); g.lineTo(x + 46, y - 22); g.stroke();
              g.beginPath(); g.moveTo(x - 92, y + 132); g.lineTo(x + 92, y + 132); g.moveTo(x + 46, y + 120); g.lineTo(x + 128, y + 96); g.stroke();
              for (let k = 0; k < 11; k++) { const a = -2.6 + k * 0.29, r2 = k % 3 === 0 ? 124 : 112; g.beginPath(); g.moveTo(x + Math.cos(a) * 102, y + Math.sin(a) * 102); g.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); g.stroke(); }
            }
            if (part === 'all') {
              const x = C + 60, y = C - 300;          // 右上：怎样把信号还原成图像
              for (let w = 0; w < 3; w++) { g.beginPath(); for (let i = 0; i <= 48; i++) { const xx = x + i * 4, yy = y + w * 36 + (Math.floor(i / 6) % 2 ? 16 : 0); if (i) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); }
              g.strokeRect(x + 22, y + 124, 150, 112); g.beginPath(); g.arc(x + 97, y + 180, 32, 0, 7); g.stroke();
              const hx = C + 175, hy = C + 185;          // 右下：氢原子的两种状态
              for (const s of [-1, 1]) { g.beginPath(); g.arc(hx + s * 52, hy, 24, 0, 7); g.stroke(); g.beginPath(); g.arc(hx + s * 52, hy, 4.5, 0, 7); g.fill(); }
              g.beginPath(); g.moveTo(hx - 28, hy); g.lineTo(hx + 28, hy); g.moveTo(hx, hy - 10); g.lineTo(hx, hy - 34); g.stroke();
            }
            if (part !== 'rec') { // 左下：脉冲星地图，14 条线从太阳的位置放射出去，线上的刻度是二进制写的闪烁周期
              const x = C - 175, y = C + 175, sc = 1.15;
              for (const [a, l] of PUL) { const r = (a * Math.PI) / 180, dx = Math.cos(r) * l * sc, dy = Math.sin(r) * l * sc; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.stroke(); for (let k = 0; k < 6; k++) { const f = 0.35 + k * 0.1, w = ((k + a) % 3 === 0 ? 6 : 3) * sc; g.beginPath(); g.moveTo(x + dx * f - Math.sin(r) * w, y + dy * f + Math.cos(r) * w); g.lineTo(x + dx * f + Math.sin(r) * w, y + dy * f - Math.cos(r) * w); g.stroke(); } }
              g.beginPath(); g.moveTo(x, y); g.lineTo(x + 165, y); g.stroke(); g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
            }
          };
          const canvasTex = (f, srgb) => { const c = document.createElement('canvas'); c.width = c.height = N; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; return t; };
          const map = canvasTex((g) => {
            const gr = g.createRadialGradient(C * 0.78, C * 0.7, 20, C, C, C); gr.addColorStop(0, '#f6dc98'); gr.addColorStop(0.55, '#d8a84c'); gr.addColorStop(1, '#a87a28');
            g.fillStyle = gr; g.fillRect(0, 0, N, N);
            for (let i = 0; i < 3200; i++) { const r = 30 + Math.random() * (C - 30), a = Math.random() * 6.283; g.strokeStyle = Math.random() < 0.5 ? `rgba(255,244,210,${0.04 + Math.random() * 0.06})` : `rgba(110,72,18,${0.04 + Math.random() * 0.06})`; g.lineWidth = 1; g.beginPath(); g.arc(C, C, r, a, a + 0.05 + Math.random() * 0.3); g.stroke(); }
            g.strokeStyle = 'rgba(120,80,22,.55)'; g.lineWidth = 7; g.beginPath(); g.arc(C, C, C - 10, 0, 7); g.stroke();
            g.save(); g.translate(1.6, 1.8); g.strokeStyle = g.fillStyle = 'rgba(255,240,200,.55)'; g.lineWidth = 3.4; draw(g, 'all'); g.restore();
            g.strokeStyle = g.fillStyle = 'rgba(78,50,10,.9)'; g.lineWidth = 3; draw(g, 'all');
          }, true);
          const emi = canvasTex((g) => { g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.globalCompositeOperation = 'lighter'; g.lineWidth = 7; g.strokeStyle = g.fillStyle = '#ff0000'; draw(g, 'map'); g.strokeStyle = g.fillStyle = '#00ff00'; draw(g, 'rec'); }, false);
          const face = new THREE.ShaderMaterial({
            uniforms: { map: { value: map }, emi: { value: emi }, uA: { value: 0 }, uB: { value: 0 }, uSpin: { value: 0 } },
            vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
            fragmentShader: `uniform sampler2D map; uniform sampler2D emi; uniform float uA; uniform float uB; uniform float uSpin; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
              void main(){ vec2 p = vUv - 0.5; float r = length(p) * 2.0; float ang = atan(p.y, p.x);
                vec3 base = texture2D(map, vUv).rgb;
                float sheen = pow(abs(cos(ang - uSpin)), 18.0) * 0.8 + pow(abs(cos(ang - uSpin + 1.3)), 36.0) * 0.35;
                float fr = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.0);
                vec3 c = base * (0.7 + sheen * smoothstep(0.1, 0.6, r)) + vec3(1.0, 0.86, 0.56) * fr * 0.25;
                vec4 e = texture2D(emi, vUv); c += vec3(1.0, 0.9, 0.62) * (e.r * uA + e.g * uB) * 1.8;
                gl_FragColor = vec4(c, 1.0); }`,
          });
          const geo = new THREE.CylinderGeometry(0.5, 0.5, 0.016, 128, 1); geo.rotateX(Math.PI / 2);
          const disc = new THREE.Mesh(geo, [new THREE.MeshBasicMaterial({ color: 0x8a6422 }), face, new THREE.MeshBasicMaterial({ color: 0x5e4216 })]);
          disc.rotation.z = Math.PI / 2;          // 圆柱顶面的贴图是转了 90° 的，摆正
          const holder = new THREE.Group(); holder.add(disc); holder.visible = false; W.scene.add(holder);
          return { holder, disc, face, a: 0, target: 0, turn: 0, turnT: 0, spin: 0, spinV: 0, glowA: 0, glowB: 0, hint: false };
        })();
        const ring = el('sr-ring'), tip = el('sr-tip', '点一下 · 听听地球的问候'), hello = el('sr-hello', '“Hello from the children of planet Earth.”');
        const rtWhere = W.tag('<div class="sr-rt">where we are from<small>14 颗脉冲星标出太阳在银河里的位置</small></div>', () => REC.holder.localToWorld(new V3(-0.36, -0.2, 0.02)));
        const rtWho = W.tag('<div class="sr-rt">who we are<small>地球上的声音和图片，55 种语言的问候</small></div>', () => REC.holder.localToWorld(new V3(-0.4, 0.2, 0.02)));
        rtWhere.hidden = rtWho.hidden = true;
        const helloAudio = new Audio(assetUrl('/audio/yingyu-9s/u6/hello-earth.m4a')); helloAudio.preload = 'auto';
        const _q = new THREE.Quaternion(), _e = new THREE.Euler();
        W.tick((dt) => {
          REC.a += (REC.target - REC.a) * Math.min(1, dt * (REC.target ? 2.2 : 7));
          REC.turn += (REC.turnT - REC.turn) * Math.min(1, dt * 1.6);
          REC.holder.visible = REC.a > 0.01 && sp.group.visible;
          const shown = REC.holder.visible && REC.a > 0.85;
          rtWhere.hidden = !(shown && REC.glowA > 0.5); rtWho.hidden = !(shown && REC.glowB > 0.5);
          if (!REC.holder.visible) { ring.style.display = tip.style.display = 'none'; return; }
          const e = REC.a, cq = camera.quaternion;
          const fwd = new V3(0, 0, -1).applyQuaternion(cq), rt = new V3(1, 0, 0).applyQuaternion(cq), upv = new V3(0, 1, 0).applyQuaternion(cq);
          REC.holder.position.copy(camera.position).addScaledVector(fwd, 3.2).addScaledVector(rt, 1.3 - (1 - e) * 1.1).addScaledVector(upv, 0.3 + (1 - e) * 0.2);
          _e.set(0.1, -0.62 + 0.5 * REC.turn - (1 - e) * 0.8, 0);
          REC.holder.quaternion.copy(cq).multiply(_q.setFromEuler(_e));
          REC.holder.scale.setScalar((0.3 + 0.7 * e) * 0.86);
          REC.spin += dt * REC.spinV; REC.disc.rotation.z = Math.PI / 2 + REC.spin;
          const u = REC.face.uniforms; u.uSpin.value = 0.9 + performance.now() * 0.00012 - REC.spin;
          u.uA.value += (REC.glowA - u.uA.value) * Math.min(1, dt * 2); u.uB.value += (REC.glowB - u.uB.value) * Math.min(1, dt * 2);
          const c = REC.holder.position.clone().project(camera), edge = REC.holder.localToWorld(new V3(0, 0.5, 0)).project(camera);
          const cx = (c.x * 0.5 + 0.5) * innerWidth, cy = (-c.y * 0.5 + 0.5) * innerHeight, r = Math.abs(edge.y - c.y) * 0.5 * innerHeight * 1.04;
          const showRing = REC.hint && shown;
          ring.style.display = showRing ? 'block' : 'none'; tip.style.display = showRing ? 'block' : 'none';
          if (showRing) { ring.style.width = ring.style.height = `${r * 2}px`; ring.style.left = `${cx - r}px`; ring.style.top = `${cy - r}px`; tip.style.left = `${cx}px`; tip.style.top = `${cy + r + 14}px`; }
          hello.style.left = `${cx}px`; hello.style.top = `${cy + r + 16}px`;
        });
        const playHello = () => {
          if (!helloAudio.paused) return;
          const was = !!narr?.playing, my = SID;
          if (was) narr.pause();
          REC.hint = false; REC.spinV = 3.2; hello.style.opacity = 1; sfx.crackle(3.6);
          helloAudio.currentTime = 0; helloAudio.play().catch(() => {});
          helloAudio.onended = () => { REC.spinV = 0; setTimeout(() => { hello.style.opacity = 0; }, 900); if (was && my === SID && VOICE && narr) narr.play(); };
        };

        // ── 另一个星系（第 4 段 photographed other galaxies）：画在画面里，“咔嚓”一下拍下来
        const galaxy = (() => {
          const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), C = 256;
          g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); g.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 11000; i++) { const arm = i % 2, t = Math.random() ** 0.75, r = t * 230, a = arm * Math.PI + t * 4.4 + (Math.random() - 0.5) * 0.7 * (1.1 - t * 0.6); const x = C + Math.cos(a) * r, y = C + Math.sin(a) * r * 0.4; const b = (1 - t) * 0.55 + 0.12; g.fillStyle = `rgba(${Math.round(190 + 60 * (1 - t))},${Math.round(185 + 45 * (1 - t))},235,${(b * 0.3).toFixed(3)})`; g.fillRect(x, y, 1.6, 1.6); }
          const core = g.createRadialGradient(C, C, 0, C, C, 80); core.addColorStop(0, 'rgba(255,240,214,1)'); core.addColorStop(0.35, 'rgba(255,222,176,.4)'); core.addColorStop(1, 'rgba(255,222,176,0)'); g.fillStyle = core; g.save(); g.translate(C, C); g.scale(1, 0.48); g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); g.restore();
          const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
          const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); s.visible = false; W.scene.add(s);
          return { s, on: false };
        })();
        const galTag = W.tag('<div class="sp-tag u">Andromeda Galaxy<small>仙女座星系 · 约 250 万光年</small></div>', () => galaxy.s.position.clone().add(new V3(0, 0.9, 0).applyQuaternion(camera.quaternion)));
        galTag.hidden = true;
        const flash = el('sr-flash'), vf = el('sr-vf', '<i></i><i></i><i></i><i></i>');
        W.tick((dt) => {
          const m = galaxy.s.material; m.opacity += ((galaxy.on ? 1 : 0) - m.opacity) * Math.min(1, dt * 2.5);
          galaxy.s.visible = m.opacity > 0.01 && sp.group.visible; galTag.hidden = !(galaxy.on && sp.group.visible);
          if (!galaxy.s.visible) return;
          const cq = camera.quaternion, p = new V3(3.6, 2.0, -24).applyQuaternion(cq).add(camera.position);
          galaxy.s.position.copy(p); galaxy.s.scale.setScalar(8.5); m.rotation = -0.35;
          const c = p.clone().project(camera), cx = (c.x * 0.5 + 0.5) * innerWidth, cy = (-c.y * 0.5 + 0.5) * innerHeight, r = (8.5 / (2 * 24 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)))) * innerHeight * 0.42;
          Object.assign(vf.style, { left: `${cx - r * 1.25}px`, top: `${cy - r * 0.75}px`, width: `${r * 2.5}px`, height: `${r * 1.5}px` });
        });
        const snapPhoto = () => { sfx.shutter(); flash.animate([{ opacity: 0.8 }, { opacity: 0 }], { duration: 650, easing: 'ease-out' }); vf.style.opacity = 1; setTimeout(() => { vf.style.opacity = 0; }, 1400); };

        // ── 结尾的台阶：四块发光的台阶一级一级升起来，通向一颗亮星
        const stairs = (() => {
          const g = new THREE.Group(); g.visible = false; W.scene.add(g);
          const mk = (w, h, d) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.ShaderMaterial({
            uniforms: { uHalf: { value: new V3(w / 2, h / 2, d / 2) }, uA: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
            vertexShader: 'varying vec3 vP; varying vec3 vNl; void main(){ vP = position; vNl = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
            fragmentShader: `uniform vec3 uHalf; uniform float uA; varying vec3 vP; varying vec3 vNl;
              void main(){ vec3 d = uHalf - abs(vP); vec3 an = abs(vNl);
                float e = an.x > 0.5 ? min(d.y, d.z) : an.y > 0.5 ? min(d.x, d.z) : min(d.x, d.y);
                float edge = 1.0 - smoothstep(0.0, 0.09, e);
                float top = vNl.y > 0.5 ? 1.0 : 0.0, front = vNl.z > 0.5 ? 1.0 : 0.0;
                vec3 gold = vec3(1.0, 0.78, 0.45), blue = vec3(0.36, 0.48, 0.95);
                vec3 c = blue * (0.025 + 0.025 * front) + gold * (edge * 1.05 + top * 0.1);
                gl_FragColor = vec4(c * uA, 1.0); }`,
          }));
          const steps = STEPS.map((_, i) => { const w = 4.0, top = -3.71 + i * 1.044, h = top + 4.6, d = 1.5, m = mk(w, h, d); m.userData = { w, h, d, x: -6.15 + i * 4.1, y: -4.6 + h / 2 }; m.position.set(m.userData.x, m.userData.y - 1.4, 0); g.add(m); return { m, a: 0, on: false }; });
          const glowC = document.createElement('canvas'); glowC.width = glowC.height = 128; { const x = glowC.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.12, 'rgba(255,250,235,.85)'); r.addColorStop(0.35, 'rgba(255,230,190,.2)'); r.addColorStop(1, 'rgba(255,230,190,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); x.globalCompositeOperation = 'lighter'; for (const [w, hh] of [[128, 2.5], [2.5, 128]]) { const l = x.createLinearGradient(64 - w / 2, 64 - hh / 2, 64 + w / 2, 64 + hh / 2); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(0.5, 'rgba(255,255,255,.8)'); l.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = l; x.fillRect(64 - w / 2, 64 - hh / 2, w, hh); } }
          const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(glowC), color: 0xfff1d8, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); star.position.set(6.4, 4.35, -2); star.scale.setScalar(2.4); g.add(star);
          return { g, steps, star, starOn: false };
        })();
        const stairTags = stairs.steps.map((s, i) => {
          const d = STEPS[i];
          const t = W.tag(`<div class="sr-st"><b>${d.w}</b><i>Paragraph ${i + 1} · ${d.b}</i>${d.p.map((x) => `<p>${x.replace(/\[([^\]]+)\]/g, '<u>$1</u>')}</p>`).join('')}</div>`, () => s.m.localToWorld(new V3(-s.m.userData.w / 2 + 0.3, s.m.userData.h / 2, -s.m.userData.d / 2)));          // 字立在台阶面的后沿上
          t.el.style.pointerEvents = 'auto'; t.hidden = true;
          t.el.addEventListener('click', (e) => { const b = e.target.closest('u'); if (!b) return; b.classList.toggle('on'); if (b.classList.contains('on')) sfx.chime(); });
          return t;
        });
        const riserTags = stairs.steps.map((s, i) => { const t = W.tag(`<div class="sr-riser"><span class="cv">${MAIN[i]}</span></div>`, () => s.m.localToWorld(new V3(0, -s.m.userData.h / 2 + Math.min(0.45, s.m.userData.h / 2), s.m.userData.d / 2))); t.hidden = true; t.el.style.pointerEvents = 'auto'; t.el.addEventListener('click', () => { const c = t.el.querySelector('.cv'); c.classList.toggle('on'); if (c.classList.contains('on')) sfx.chime(); }); return t; });          // 1c 大意写在台阶正面，先盖着，学生说了再点开
        const hingeTags = [0, 1, 2].map((i) => { const a = stairs.steps[i].m.userData, b = stairs.steps[i + 1].m.userData; const t = W.tag(`<div class="sr-hinge">${HINGE[i]}</div>`, () => stairs.steps[i + 1].m.localToWorld(new V3(-b.w / 2, a.y + a.h / 2 - b.y + 0.12, b.d / 2))); t.hidden = true; return t; });          // 段和段之间的衔接
        stairs.explodedOn = false;
        let pblks = [];
        const finalAnchor = (i) => { const u = stairs.steps[i].m.userData; stairs.g.updateMatrixWorld(); return stairs.g.localToWorld(new V3(u.x - u.w / 2 + 0.3, u.y + u.h / 2, -u.d / 2)); };
        const hidePassage = () => { pblks.forEach((e) => e.remove()); pblks = []; };
        const showPassage = () => { hidePassage(); pblks = ['p1', 'p2', 'p3', 'p4'].map((k, i) => el('sr-pblk', `<b>Paragraph ${i + 1}</b>${TEXT[k].map(([en], j) => `<span class="s" data-j="${j}">${en.replace(/[\[\]]/g, '')}</span>`).join(' ')}`)); };
        const goalTag = W.tag('<div class="sr-goal"><b>Can we visit the stars one day?</b></div>', () => stairs.star.getWorldPosition(new V3())); goalTag.hidden = true;
        const stTitle = el('sr-title', '<b>Every step counts.</b><small>每一步都算数：从好奇，到尝试，到挑战，到期待</small>'); stTitle.style.opacity = 0;
        W.tick((dt) => {
          if (!stairs.g.visible) return;
          stairs.steps.forEach((s, i) => {
            s.a += ((s.on ? 1 : 0) - s.a) * Math.min(1, dt * 2.2);
            s.m.position.y = s.m.userData.y - (1 - s.a) * 1.4; s.m.material.uniforms.uA.value = s.a;
            stairTags[i].hidden = s.a < 0.05; stairTags[i].el.style.opacity = clamp01((s.a - 0.3) / 0.7).toFixed(2);
          });
          stairs.steps.forEach((s, i) => { const u = s.m.userData, a = s.m.localToWorld(new V3(-u.w / 2, u.h / 2, u.d / 2)).project(camera), b = s.m.localToWorld(new V3(u.w / 2, u.h / 2, u.d / 2)).project(camera); const px = Math.round((b.x - a.x) * 0.5 * innerWidth * 0.78); const e = stairTags[i].el.firstChild; if (e && e._w !== px) { e._w = px; e.style.width = `${px}px`; } });          // 字的宽度跟台阶一样宽
          riserTags.forEach((t, i) => { const a = stairs.steps[i].a, u = stairs.steps[i].m.userData; t.hidden = !stairs.explodedOn || a < 0.05; t.el.style.opacity = clamp01((a - 0.5) / 0.5).toFixed(2); const e = t.el.firstChild, w = stairTags[i].el.firstChild?._w; if (w && e._w !== w) { e._w = w; e.style.width = `${Math.round(w * 1.05)}px`; } });
          hingeTags.forEach((t, i) => { const a = Math.min(stairs.steps[i].a, stairs.steps[i + 1].a); t.hidden = !stairs.explodedOn || a < 0.6; t.el.style.opacity = clamp01((a - 0.7) / 0.3).toFixed(2); });
          pblks.forEach((e, i) => { const q = finalAnchor(i).project(camera); e.style.left = `${(q.x * 0.5 + 0.5) * innerWidth}px`; e.style.top = `${(-q.y * 0.5 + 0.5) * innerHeight}px`; e.style.width = `${stairTags[i].el.firstChild._w || 260}px`; });
          const m = stairs.star.material; m.opacity += ((stairs.starOn ? 1 : 0) - m.opacity) * Math.min(1, dt * 1.5);
          goalTag.hidden = m.opacity < 0.05; goalTag.el.style.opacity = m.opacity.toFixed(2);
        });
        const STAIRS_VIEW = (() => { const look = GC.clone().addScaledVector(GN, -0.3).normalize(), up = GN.clone().sub(look.clone().multiplyScalar(GN.dot(look))).normalize(); return { tgt: POS.sun.clone().addScaledVector(look, 1e16), S: 1e14, dir: look.clone().negate(), dist: 14 * Math.max(1, 1.55 / (innerWidth / innerHeight)), fov: 45, up }; })();
        const stairsOn = (on) => {
          stairs.g.visible = on; stTitle.style.opacity = on ? 1 : 0; W.bloomPass.strength = on ? 0.42 : 0.7;
          if (!on) { hidePassage(); stairs.explodedOn = false; riserTags.forEach((t) => { t.hidden = true; t.el.querySelector('.cv').classList.remove('on'); }); hingeTags.forEach((t) => { t.hidden = true; }); stairs.steps.forEach((s, i) => { s.on = false; s.a = 0; stairTags[i].hidden = true; stairTags[i].el.querySelectorAll('u').forEach((b) => b.classList.remove('on')); }); stairs.starOn = false; stairs.star.material.opacity = 0; goalTag.hidden = true; return; }
          const m4 = new THREE.Matrix4().lookAt(STAIRS_VIEW.dir.clone().multiplyScalar(STAIRS_VIEW.dist), new V3(), STAIRS_VIEW.up);
          stairs.g.quaternion.setFromRotationMatrix(m4).multiply(_q.setFromEuler(_e.set(0.2, 0, 0)));
        };

        const consto = (() => {
          const g = new THREE.Group(); g.visible = false; W.scene.add(g);
          const stars = NODES.map(() => { const x = new THREE.Sprite(new THREE.SpriteMaterial({ map: stairs.star.material.map, color: 0xfff1d8, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); g.add(x); return x; });
          const geo = new LineGeometry(); geo.setPositions(new Array(NODES.length * 3).fill(0).map((v, i) => i));
          const mat = new LineMaterial({ color: 0xcdb98e, linewidth: 1.4, transparent: true, opacity: 0.5, worldUnits: false }); mat.resolution.set(innerWidth, innerHeight);
          const line = new Line2(geo, mat); line.frustumCulled = false; g.add(line);
          W.onResize.add((w, hh) => mat.resolution.set(w, hh));
          return { g, stars, geo, line, t0: 0 };
        })();
        const consTitle = el('sr-title', '<b>The journey</b><small>本课星座：每颗星是这一课里的一处，点一颗回到那里复述</small>'); consTitle.style.opacity = 0;
        const nodeTags = NODES.map((n, i) => { const t = W.tag(`<div class="sr-node${i % 2 ? '' : ' dn'}">${n.t}${n.z ? `<small>${n.z}</small>` : ''}</div>`, () => consto.stars[i].position); t.hidden = true; t.el.style.pointerEvents = 'auto'; t.el.addEventListener('click', () => retellAt(n)); return t; });
        const constOn = (on) => {
          consto.g.visible = on; consTitle.style.opacity = on ? 1 : 0;
          if (!on) { nodeTags.forEach((t) => { t.hidden = true; }); return; }
          const D = 30, pos = STAIRS_VIEW.dir.clone().multiplyScalar(STAIRS_VIEW.dist), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(pos, new V3(), STAIRS_VIEW.up));
          const hh = D * Math.tan(THREE.MathUtils.degToRad(STAIRS_VIEW.fov / 2)), ww = hh * (innerWidth / innerHeight), fwd = new V3(0, 0, -1).applyQuaternion(q), rt = new V3(1, 0, 0).applyQuaternion(q), up = new V3(0, 1, 0).applyQuaternion(q);
          const pts = NODES.map((n) => pos.clone().addScaledVector(fwd, D).addScaledVector(rt, n.x * ww * 0.9).addScaledVector(up, n.y * hh * 0.82));
          consto.stars.forEach((x, i) => { x.position.copy(pts[i]); x.scale.setScalar(i === NODES.length - 1 ? 2.2 : 1.3); x.material.opacity = 0; });
          consto.geo.setPositions(pts.flatMap((v) => [v.x, v.y, v.z])); consto.line.computeLineDistances(); consto.t0 = now(); sfx.shimmer(1);
        };
        W.tick(() => {
          if (!consto.g.visible) return;
          const k = (now() - consto.t0 - 400) / 300;
          consto.stars.forEach((x, i) => { const a = clamp01(k - i); x.material.opacity = a; nodeTags[i].hidden = a < 0.05; nodeTags[i].el.style.opacity = a.toFixed(2); });
          consto.geo.instanceCount = Math.max(0, Math.min(NODES.length - 1, Math.floor(k)));
        });

        // ── 每个画面开始前先把上一个画面的东西收掉
        let ask = null, qs = null;
        const showAsk = (q, zh, top = '30%') => { ask?.remove(); ask = el('sr-ask', `<div class="q">${q}</div>${zh && SUBL === 1 ? `<div class="zh">${zh}</div>` : ''}`); ask.style.top = top; sfx.hit(); };          // 中文跟着字幕档位：默认只给英文
        const addQ = (i) => { if (!qs) qs = el('sr-qs'); if (qs.querySelector(`[data-i="${i}"]`)) return; const d = document.createElement('div'); d.dataset.i = i; d.innerHTML = i === 0 ? 'What will the astronauts eat and drink?<small>宇航员吃什么、喝什么？</small>' : 'And how about their health and safety?<small>他们的健康和安全怎么办？</small>'; qs.append(d); sfx.hit(0.6); };
        const clean = () => {
          hidePassage();
          ask?.remove(); ask = null; qs?.remove(); qs = null;
          S.dustOn = false; S.extra = null; S.sailAt = null; S.xs = 0; S.liftK = null; S.lastMark = -1;
          sp.vis.labels = new Set(); sp.vis.dots = new Set(); sp.vis.orbits = 0; sp.vis.voyager = 1;
          for (const o of sp.lines) if (!o.orbit) o.on = false;
          REC.target = 0; REC.turnT = 0; REC.glowA = REC.glowB = 0; REC.hint = false;
          G.on = false; galaxy.on = false;
          restoreTags(); read.style.opacity = 0; for (const l of lines) l.classList.remove('hl');
          lift();
        };
        W.tick((dt, t) => { if (S.extra) S.extra(dt, t); });

        // ── 画面（每个画面一个函数：stale() 为真说明老师已经往前或往后走了，别再动画面；seq 为真说明上一个画面还在，接着加就行）
        const LB0 = (stale) => { clean(); resetPainting(1.08); paintingOn(true); Object.assign(cam, { tx: 0, ty: 0, ts: 1.0 }); setTimeout(() => { if (!stale()) sfx.bell(); }, 900); };
        const LB1 = () => { clean(); paintingOn(true); Object.assign(cam, { tx: 0, ty: 3, ts: 1.05 }); lines[1].classList.add('hl'); lines[3].classList.add('hl'); };
        const OR0 = async (stale) => { clean(); if (pt.style.opacity !== '0') { paintingOn(true); await intoSky(); if (stale()) return; } paintingOn(false); setTimeout(() => resetPainting(1), 1300); sp.jump({ tgt: POS.sun, S: 3e14, dir: innerSolar.dir, dist: 13, fov: 45 }); sp.vis.orbits = 1; labels('sun', 'earth', 'mars', 'venus', 'mercury'); fly(innerSolar, 4.2); };
        const OR1 = () => { clean(); paintingOn(false); faceEarth(105, earthMoonView); moonOrbit.on = true; tgOrbit.on = true; labels('tiangong', 'xuntian', 'change6', 'moon', 'earth'); sp.vis.dots = new Set(['tiangong', 'xuntian', 'change6']); fly(earthMoonView, 3.6); };
        const OR2 = () => { clean(); paintingOn(false); sp.vis.orbits = 1; labels('zhurong', 'mars', 'earth', 'sun'); sp.vis.dots = new Set(['zhurong']); fly(marsView(), 3.6); };

        // 第 1 段：人们仰望星空（地球的夜面，城市的灯）→ 古人以为那些光点是神灵（织女星）→ 科学：它是一颗真实的太阳 → 比想象的远 → 问题
        const P1 = [
          () => { clean(); paintingOn(false); faceEarth(118, nightEarth); labels('earth'); setTag('earth', 'Earth<small>地球 · 夜里的这一面</small>'); fly(nightEarth, 3.4); },
          () => { clean(); paintingOn(false); labels('vega'); setTag('vega', '织女星<small>古人眼里：天上的织女</small>'); fly(vegaPoint, 3.6); },
          () => { clean(); paintingOn(false); labels('vega'); setTag('vega', 'Vega · 织女星<small>一颗真实的太阳</small>'); fly({ tgt: POS.vega, S: RAD.vega / 0.75, dir: new V3(0.3, 0.2, 1), dist: 10, fov: 45 }, 4.0); },
          () => { clean(); paintingOn(false); labels('vega', 'sun'); setTag('vega', 'Vega · 织女星<small>25 光年</small>'); drawRead(25 * LY, '织女星离我们 25 光年'); fly(lineView(POS.sun, POS.vega), 3.6); },
          (st, seq) => { if (!seq) { clean(); paintingOn(false); labels('vega', 'sun'); fly(lineView(POS.sun, POS.vega), 1.2); } if (!VOICE) showAsk('Can we visit the stars one day?', '我们有一天能去星星那里吗？'); },
        ];

        // 第 2 段：旅行者 1 号 → 1977 发射 → 金唱片 → 学生猜它现在在哪 → 250 亿千米，离比邻星还远得很 → 光年
        const vgClose = () => { clean(); paintingOn(false); labels('voyager'); sp.vis.voyager = 0; S.dustOn = true; S.liftK = 0.16; lift(); fly(voyagerView(), 3.6); };
        const launchHeld = () => {          // 读到 launched in 1977：画面里年份先不出，旅行者号停在地球边上
          clean(); paintingOn(false); sp.vis.orbits = 1; sp.vis.voyager = 0; labels('vgmove', 'jupiter', 'saturn', 'earth', 'sun'); sp.vis.dots.add('vgmove'); trail.on = true; setTrail(trail, 1); vgMover.km.copy(GP[0]); sp.tags.vgmove.el.firstChild.innerHTML = 'Voyager 1 · ?<small>launched in ____</small>';
          fly({ tgt: POS.sun, S: 3.2e8, dir: new V3(0.1, 0.8, 0.6).normalize(), dist: 13, fov: 45 }, 2.6);
        };
        const launch = () => {
          clean(); paintingOn(false); sp.vis.orbits = 1; sp.vis.voyager = 0; labels('vgmove', 'jupiter', 'saturn', 'earth', 'sun'); sp.vis.dots.add('vgmove'); trail.on = true; setTimeout(() => sfx.rumble(2.4, 0.8), 500);
          const t0 = now(); let last = -1;
          S.extra = () => {
            const k = clamp01((now() - t0 - 700) / 3600), n = Math.round((1 - (1 - k) ** 2) * iSat); setTrail(trail, n); vgMover.km.copy(GP[n]);
            const yr = Math.floor(yearAt(n)), what = n < 14 ? '从地球出发' : Math.abs(n - iJup) < 14 ? '飞过木星' : n > iSat - 14 ? '飞过土星' : '', key = yr + what; if (key !== last) { last = key; sp.tags.vgmove.el.firstChild.innerHTML = `Voyager 1 · ${yr}${what ? `<small>${what}</small>` : ''}`; }
          };
          fly({ tgt: POS.sun, S: 3.2e8, dir: new V3(0.1, 0.8, 0.6).normalize(), dist: 13, fov: 45 }, 2.6);
        };
        const recOut = () => { clean(); paintingOn(false); sp.vis.voyager = 0; S.dustOn = true; S.xs = -0.17; S.liftK = 0.16; lift(); REC.target = 1; REC.hint = true; sfx.shimmer(); fly(voyagerView(), 1.6); };
        const recShow = (st, seq) => { if (!seq) recOut(); REC.turnT = 1; REC.glowA = 1; REC.glowB = 1; };
        const guess = () => {
          clean(); paintingOn(false); sp.vis.orbits = 1; sp.vis.voyager = 0; labels('guess', 'neptune', 'saturn', 'sun'); setTag('neptune', 'Neptune · 海王星<small>最远的行星 · 离太阳约 45 亿千米</small>');
          trail.on = true; setTrail(trail, iSat); gTrail.on = true; G.on = true;
          const n = G.g >= 0 ? G.g : iSat; guessDot.km.copy(GP[n]); setTrail(gTrail, n); sp.vis.dots.add('guess');
          showAsk('Where is Voyager 1 now?', '旅行者 1 号现在在哪？拖着它往外走，放到你觉得的位置', '17%');
          fly(guessView(), 2.8);
        };
        const reveal = (stale) => {
          clean(); paintingOn(false); sp.vis.orbits = 1; sp.vis.voyager = 0; const hadGuess = G.g >= 0;
          labels(...(hadGuess ? ['guess'] : []), 'neptune', 'saturn', 'sun'); setTag('neptune', 'Neptune · 海王星<small>最远的行星 · 离太阳约 45 亿千米</small>');
          trail.on = true; setTrail(trail, iSat);
          if (hadGuess) { gTrail.on = true; setTrail(gTrail, G.g); guessDot.km.copy(GP[G.g]); sp.vis.dots.add('guess'); setTag('guess', '你的猜测<small>' + (GP[G.g].distanceTo(POS.earth) / 1e9).toFixed(0) + ' billion km</small>'); }
          setTag('voyager', 'Voyager 1 · 2025<small>over 25 billion km · 超过 250 亿千米</small>');
          const t0 = now(); let pulled = false; sfx.swell(1.9, 0.55);
          S.extra = () => {
            const k = clamp01((now() - t0 - 300) / 1700); setTrail(trail, Math.round(iSat + (iVoy - iSat) * (1 - (1 - k) ** 2)));
            if (k >= 1 && !sp.vis.voyager) { sp.vis.voyager = 1; sfx.ping(); sp.vis.labels = new Set(['voyager', ...sp.vis.labels]); drawRead(2.5e10, 'Voyager 1 · 2025 年离地球'); }
            if (!pulled && now() - t0 > 4300) {
              pulled = true; if (stale()) return;
              starLine.on = true; sp.vis.labels = new Set(['proxima', 'sun']); setTag('sun', 'the Sun · Voyager 1<small>飞了 48 年，还在太阳边上</small>');
              readText('<div class="n">25 billion <small>km</small></div><div class="z">比邻星：40 万亿千米</div><div class="w">旅行者 1 号走了还不到这段路的 1/1600</div>');
              fly(lineView(POS.sun, POS.proxima), 3.8);
            }
          };
          if (!hadGuess || sp.rig.S > 1e11) fly(guessView(), 1.4);
        };
        const lightYear = () => {
          clean(); paintingOn(false); starLine.on = true; labels('light', 'proxima', 'sun'); sp.vis.dots.add('light');
          const marks = [[1.496e8, '到地球 8 分钟'], [2.5e10, '到旅行者 1 号约 23 小时'], [4.0e13, '到比邻星 4.2 年']];
          const t0 = now();
          S.extra = () => { const k = ((now() - t0) / 9000) % 1, km = Math.exp(Math.log(1e7) + (Math.log(4.0e13) - Math.log(1e7)) * k); lightDot.km.copy(POS.proxima.clone().normalize().multiplyScalar(km)); const m = marks.filter(([d]) => km >= d).pop(), mi = marks.filter(([d]) => km >= d).length - 1; if (mi !== S.lastMark) { if (mi > (S.lastMark ?? -1) && mi >= 0) sfx.blip(0.8); S.lastMark = mi; } readText(`<div class="n">1 <small>light year</small></div><div class="z">光走一年的距离 ≈ 9.46 万亿千米</div><div class="w">光每秒走 30 万千米${m ? ` · ${m[1]}` : ''}<br>比邻星：4.2 光年 ≈ 40 万亿千米</div>`); };
          fly(starView(), 3.6);
        };

        // 第 3 段：地球和月球 → 阿波罗 13 号 40 万千米 → 去火星六到九个月 → 吃喝？健康安全？ → 去另一颗恒星，几十万年
        const emView = () => { clean(); paintingOn(false); faceEarth(105, earthMoonView); labels('moon', 'earth'); fly(earthMoonView, 3.6); };
        const apolloShot = (st, seq) => { if (!seq) emView(); apollo.on = true; labels('apollo'); drawRead(400000, '人类到过的最远处'); };
        const marsTrip = (months = true) => {          // months 为 false：飞船照样飞，月数先不出（等学生说出 six to nine months）
          clean(); paintingOn(false); sp.vis.orbits = 1; hohLine.on = true; sp.vis.dots.add('craft'); labels('craft', 'mars', 'earth', 'sun'); S.xs = 0.2; lift();
          const t0 = now(); let shown = -1;
          S.extra = () => { const k = clamp01((now() - t0 - 1200) / 13000); craft.km.copy(hoh[Math.floor(k * (hoh.length - 1))]); const m = Math.floor(k * 8.5); if (m !== shown) { if (shown >= 0 && months) sfx.tick(0.15 + m * 0.05); shown = m; sp.tags.craft.el.firstChild.innerHTML = months ? `month ${m}<small>第 ${m} 个月</small>` : 'month ?'; } };
          fly({ tgt: POS.sun, S: (2.25 * AU) / 6, dir: new V3(0.0, 0.85, 0.52), dist: 12, fov: 45 }, 2.6);
        };
        const grow = () => { clean(); paintingOn(false); starLine.on = true; labels('proxima', 'sun'); fly(starView(), 3.4); };
        const years = (st, seq) => { if (!seq) grow(); const t0 = now(); S.extra = () => { const k = clamp01((now() - t0 - 400) / 5200); const y = Math.pow(10, 1 + k * 4); readText(`<div class="n">${y >= 100000 ? '100,000+' : Math.round(y).toLocaleString('en-US')} <small>years</small></div><div class="z">飞了这么多年，还在路上</div>`); }; };

        // 第 4 段：不是空想 → 在路上睡觉 → 快得多的飞船 → 各国合作（白天的地球）→ 拍到别的星系、登上月球、火星车 → 回到李白
        const dream = () => { clean(); paintingOn(false); starLine.on = true; labels('proxima', 'sun'); fly(starView(), 2.4); };
        const sleep = (st, seq) => { if (!seq) dream(); sp.vis.dots.add('craft'); craft.km.copy(POS.proxima).multiplyScalar(0.18); labels('craft'); sp.tags.craft.el.firstChild.innerHTML = 'the crew sleep<small>宇航员一路睡着</small>'; };
        const faster = () => { clean(); paintingOn(false); starLine.on = true; labels('sail', 'proxima', 'sun'); sp.vis.dots.add('sail'); S.sailAt = 0; S.sailV = 1; sfx.whoosh(3.2, 0.7); readText('<div class="n">about 21 <small>years</small></div><div class="z">如果飞船能达到光速的 20%</div>'); fly(starView(), 1.2); };
        const nations = () => { clean(); paintingOn(false); faceEarth(78, nationsView); labels('earth'); fly(nationsView, 3.0); };
        const achieve = async (stale) => {
          clean(); paintingOn(false);
          fly(skyView, 1.6); galaxy.on = true; setTimeout(() => { if (!stale()) snapPhoto(); }, 1100);
          await new Promise((r) => setTimeout(r, 2700)); if (stale()) return;
          galaxy.on = false; sp.vis.labels = new Set(['apollo11']); sp.vis.dots = new Set(['apollo11']);
          const n = sp.dots.apollo11.km.clone().sub(POS.moon).normalize();
          await fly({ tgt: POS.moon, S: RAD.moon / 2.2, dir: n.add(new V3(0, 0.12, 0)).normalize(), dist: 10, fov: 45 }, 2.0); if (stale()) return;
          await new Promise((r) => setTimeout(r, 700)); if (stale()) return;
          sp.vis.labels = new Set(['zhurong']); sp.vis.dots = new Set(['zhurong']); fly(marsView(), 2.0);
        };
        const backToLibai = () => { clean(); resetPainting(1.06); paintingOn(true); Object.assign(cam, { tx: 0, ty: 1, ts: 1.0 }); lines[1].classList.add('hl'); };

        // 结尾：台阶
        const stairShot = (n) => (st, seq) => {
          if (!seq) { clean(); paintingOn(false); sp.jump(STAIRS_VIEW); stairsOn(true); }
          stairs.steps.forEach((s, i) => { const on = i < n; if (on && !s.on) setTimeout(() => sfx.step(i), 120); s.on = on; }); if (n >= 4 && !stairs.starOn) setTimeout(() => sfx.shimmer(1.2), 600); stairs.starOn = n >= 4;
        };
        const passageShot = () => { clean(); paintingOn(false); sp.jump(STAIRS_VIEW); stairsOn(true); stTitle.style.opacity = 0; stairs.explodedOn = false; stairs.steps.forEach((x) => { x.on = false; x.a = 0; }); stairs.starOn = false; showPassage(); };
        const explodeShot = (st, seq) => {
          if (!seq || !pblks.length) { passageShot(); hidePassage(); stairs.explodedOn = true; stairs.steps.forEach((x) => { x.on = true; }); stairs.starOn = true; stTitle.style.opacity = 1; return; }
          sfx.swell(1.6, 0.5);
          pblks.forEach((e, i) => e.querySelectorAll('.s').forEach((x) => { const key = KEYSENT[i].includes(+x.dataset.j); x.classList.toggle('key', key); x.animate(key ? [{ transform: 'translateY(0)' }, { transform: 'translateY(-12px)' }] : [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(3px)' }], { duration: 750, fill: 'forwards', easing: 'ease-out' }); }));
          setTimeout(() => { if (st()) return; pblks.forEach((e) => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: 'forwards' })); stairs.explodedOn = true; stTitle.style.opacity = 1; stairs.steps.forEach((x, i) => setTimeout(() => { if (!st()) { x.on = true; sfx.step(i); } }, i * 170)); setTimeout(() => { if (!st()) { stairs.starOn = true; sfx.shimmer(1.2); } }, 800); }, 1150);
          setTimeout(() => { if (!st()) hidePassage(); }, 1900);
        };
        const revealAll = (st, seq) => { if (!seq) explodeShot(st, false); riserTags.forEach((t) => t.el.querySelector('.cv').classList.add('on')); let k = 0; stairTags.forEach((t) => t.el.querySelectorAll('u').forEach((b) => { if (!b.classList.contains('on')) setTimeout(() => sfx.chime(), 90 * k++); b.classList.add('on'); })); };

        // ── 读前（课本 1a、1b）：先说自己从哪里了解太空，再快速扫一遍这篇文章，判断它是什么文体、会出现在哪里
        let opts = null, page = null;
        const OPTS = [['A', 'Popular science magazines', '科普杂志'], ['B', 'Science fiction books', '科幻小说'], ['C', 'Online news', '网络新闻']];
        const optsEl = () => { opts?.remove(); opts = el('sr-opt', OPTS.map(([l, en, zh]) => `<div data-l="${l}"><b>${l}</b>${en}${SUBL === 1 ? `<small style="display:block;font:500 14px 'PingFang SC';color:rgba(255,236,210,.7);margin-top:6px">${zh}</small>` : ''}</div>`).join('')); opts.addEventListener('click', (e) => { const d = e.target.closest('div[data-l]'); if (d) { d.classList.toggle('on'); sfx.chime(); } }); };
        const pre1a = () => { clean(); paintingOn(false); opts?.remove(); opts = null; page?.remove(); page = null; fly(skyView, 3); showAsk('Where do you prefer to find information about space exploration?', '你喜欢从哪里了解太空探索？', '22%'); optsEl(); };
        const pre1b = () => {
          clean(); paintingOn(false); opts?.remove(); opts = null; page?.remove(); fly(skyView, 1.2);
          showAsk('Read the title and the text quickly. Where would you find an article like this?', '快速读标题和课文：这样的文章会出现在哪里？', '10%');
          page = el('sr-page', `<span class="tt">a popular science article · 科普文章</span><div class="kick">How far can we go into space?</div><h1>Reaching for the Stars</h1><div class="cols">${['p1', 'p2', 'p3', 'p4'].map((k) => `<p>${TEXT[k].map(([en]) => en.replace(/[\[\]]/g, '')).join(' ')}</p>`).join('')}</div>`);
        };
        const pre1bType = (st, seq) => { if (!seq || !page) pre1b(); page.classList.add('typed'); page.style.top = '44%'; ask?.remove(); ask = null; optsEl(); opts.style.top = '87%'; opts.querySelector('[data-l="A"]').classList.add('on'); sfx.chime(); };
        // 讨论（课本 1e）：四个问题各回到它说的那个画面上，由老师组织讨论
        const TALK = [
          { q: 'What did some ancient cultures think about the stars? Why?', zh: '古代的一些文化是怎么看星星的？为什么？', run: () => { clean(); resetPainting(1.04); paintingOn(true); Object.assign(cam, { tx: 0, ty: 2, ts: 1.03 }); showAsk(TALK[0].q, TALK[0].zh, '84%'); } },
          { q: 'What is carried on board by Voyager 1? Why?', zh: '旅行者 1 号上带着什么？为什么？', run: () => { recOut(); REC.hint = false; showAsk(TALK[1].q, TALK[1].zh, '84%'); } },
          { q: 'What is the farthest trip that a human has travelled from Earth? Do you know any details about it?', zh: '人类离开地球最远到过哪里？你知道其中的细节吗？', run: () => { emView(); apollo.on = true; labels('apollo'); showAsk(TALK[2].q, TALK[2].zh, '84%'); } },
          { q: 'What do you think about the future of space exploration?', zh: '你怎么看太空探索的未来？', run: () => { clean(); paintingOn(false); labels('vega'); setTag('vega', 'Vega · 织女星<small>25 光年</small>'); fly(vegaPoint, 3); showAsk(TALK[3].q, TALK[3].zh, '84%'); } },
        ];

        // ── 整部片子：章节 → 画面。s 是这个画面对应课文的第几句（朗读到那一句时换到这个画面）；hold 的画面没有句子，朗读停在这里等学生
        const CH = [
          { k: 'pro', name: '李白', shots: [{ run: LB0 }, { run: LB1 }, { run: OR0 }, { run: OR1 }, { run: OR2 }] },
          { k: 'pre', name: '读前', leave: () => { opts?.remove(); opts = null; page?.remove(); page = null; }, shots: [{ run: pre1a }, { run: pre1b }, { run: pre1bType }] },
          { k: 'p1', name: '第1段', audio: true, shots: P1.map((run, s) => ({ s, run })), done: () => { showAsk('Can we visit the stars one day?', '我们有一天能去星星那里吗？'); sub.classList.add('off'); lift(); } },
          { k: 'p2', name: '第2段', audio: true, enter: () => { G.g = -1; }, shots: [{ s: 0, run: vgClose }, { s: 1, run: launchHeld }, { hold: true, lit: [1], run: (st, seq) => { if (!seq) launchHeld(); showAsk('Voyager 1 was launched in ____.', '旅行者 1 号是哪一年发射的？', '20%'); } }, { lit: [1], run: launch }, { s: 2, run: recOut }, { s: 3, run: recShow }, { hold: true, run: guess }, { s: 4, run: reveal }, { s: 5, run: lightYear }] },
          { k: 'p3', name: '第3段', audio: true, shots: [{ s: 0, run: emView }, { s: 1, run: apolloShot }, { s: 2, run: () => marsTrip(false) }, { s: 3, run: (st, seq) => { if (!seq) marsTrip(false); } }, { hold: true, lit: [3], run: (st, seq) => { if (!seq) marsTrip(false); showAsk('A journey to Mars will take around ____ months.', '去火星要多久？', '14%'); } }, { lit: [3], run: () => marsTrip(true) }, { s: 4, run: (st, seq) => { if (!seq) marsTrip(true); addQ(0); } }, { s: 5, run: (st, seq) => { if (!seq) { marsTrip(true); addQ(0); } addQ(1); } }, { hold: true, lit: [4, 5], run: (st, seq) => { if (!seq) { marsTrip(true); addQ(0); } addQ(1); } }, { s: 6, run: grow }, { s: 7, run: years }] },
          { k: 'p4', name: '第4段', audio: true, done: () => { sub.classList.add('off'); lift(); }, shots: [{ s: 0, run: dream }, { s: 1, run: sleep }, { s: 2, run: faster }, { s: 3, run: nations }, { s: 4, run: achieve }, { s: 5, run: backToLibai }] },
          { k: 'end', name: '台阶', leave: () => stairsOn(false), shots: [{ run: passageShot }, { run: explodeShot }, { run: revealAll }] },
          { k: 'talk', name: '讨论', shots: TALK.map((q) => ({ run: q.run })) },
          { k: 'retell', name: '复述', leave: () => constOn(false), shots: [{ run: () => { clean(); paintingOn(false); sp.jump(STAIRS_VIEW); constOn(true); } }] },
        ];

        // ── 字幕：整段课文，正在读的那一句亮起来；下面一行是这一句的中文
        const scrim = el('sr-scrim');
        const sub = el('sr-sub off', '<div class="tx"></div><div class="zh"></div><div class="ky"></div>');
        const subTx = sub.querySelector('.tx'), subZh = sub.querySelector('.zh'), subKy = sub.querySelector('.ky');
        let spans = [];
        const subLevel = () => { sub.classList.toggle('zhon', SUBL === 1); sub.classList.toggle('lvk', SUBL === 2); sub.classList.toggle('lvh', SUBL === 3); };
        const showText = (k) => {
          const marked = TEXT[k].map(([en], i) => {          // 指代词和它指的那一块先做上记号，排版后再连线
            let raw = en;
            (REFS[k] || []).forEach((r, ri) => { r.to.forEach(([ts, tw], ti) => { if (ts === i) raw = raw.replace(tw, `⟦t${ri}_${ti}⟧${tw}⟦/⟧`); }); if (r.s === i) raw = raw.replace(r.w, `⟦r${ri}⟧${r.w}⟦/⟧`); });
            return fmt(raw).replace(/⟦r(\d+)⟧/g, '<b class="rf" data-r="$1">').replace(/⟦t(\d+)_(\d+)⟧/g, '<b class="rt" data-t="$1">').replace(/⟦\/⟧/g, '</b>');
          });
          subTx.innerHTML = marked.map((h, i) => `<span class="s" data-i="${i}">${h}</span>${ANAT[`${k}:${i}`] ? `<span class="ana" data-a="${k}:${i}" title="拆开这一句">✦</span>` : ''}`).join(' ');
          spans = [...subTx.querySelectorAll('.s')]; subZh.textContent = ''; subKy.innerHTML = '';
          sub.classList.remove('off'); subLevel();
        };
        const litText = (sh) => {
          const ch = CH[ci]; if (!ch.audio) return;
          const idx = sh.lit ?? (sh.s != null ? [sh.s] : []);
          const first = idx.length ? Math.min(...idx) : (ch.shots.slice(si + 1).find((x) => x.s != null)?.s ?? TEXT[ch.k].length);
          spans.forEach((x, i) => { x.classList.toggle('on', idx.includes(i)); x.classList.toggle('past', !idx.includes(i) && i < first); });
          subZh.textContent = idx.map((i) => TEXT[ch.k][i][1]).join(' ');
          const opener = (en) => en.replace(/[\[\]]/g, '').split(' ').slice(0, 3).join(' ') + ' …';          // 复述的支架：每句的开头几个词
          subKy.innerHTML = (RETELL != null ? idx.map((i) => `<span class="op">${opener(TEXT[ch.k][i][0])}</span>`).join('') : '') + idx.flatMap((i) => keysOf(TEXT[ch.k][i][0])).map((x) => `<span>${x}</span>`).join('') + (RETELL == null ? idx.filter((i) => ANAT[`${ch.k}:${i}`]).map((i) => `<i class="ana" data-a="${ch.k}:${i}" title="拆开这一句">✦</i>`).join('') : '');
          drawArcs(idx);
        };
        sub.addEventListener('click', (e) => { const an = e.target.closest('.ana'); if (an) { openAna(an.dataset.a); return; } const x = e.target.closest('.s'); if (!x) return; const j = CH[ci].shots.findIndex((sh) => sh.s === +x.dataset.i); if (j >= 0) gotoShot(j, { seq: j === si + 1 }); });
        // 指代的光：正在读的这一句里有 This / It / that 这类词，就从它连一道光回到它指的那一块
        const arcs = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); arcs.setAttribute('class', 'arcs'); sub.prepend(arcs);
        let arcIdx = [];
        function drawArcs(idx = arcIdx) {
          arcIdx = idx; arcs.innerHTML = ''; sub.querySelectorAll('.rf.lit,.rt.lit').forEach((e) => e.classList.remove('lit'));
          const ch = CH[ci]; if (!ch?.audio || SUBL >= 2 || sub.classList.contains('off')) return;
          const o = sub.getBoundingClientRect();
          (REFS[ch.k] || []).forEach((r, ri) => {
            if (!idx.includes(r.s)) return;
            const a = subTx.querySelector(`.rf[data-r="${ri}"]`); if (!a) return; a.classList.add('lit');
            const ra = a.getBoundingClientRect(), ax = ra.left + ra.width / 2 - o.left, ay = ra.top - o.top + 2;
            subTx.querySelectorAll(`.rt[data-t="${ri}"]`).forEach((b) => {
              b.classList.add('lit'); const rb = b.getBoundingClientRect(), bx = rb.left + rb.width / 2 - o.left, by = rb.top - o.top + 2;
              const h = 22 + Math.min(60, Math.abs(ax - bx) * 0.08) + Math.abs(ay - by) * 0.3, top = Math.min(ay, by) - h;
              const path = document.createElementNS('http://www.w3.org/2000/svg', 'path'); path.setAttribute('d', `M ${ax} ${ay} C ${ax} ${top}, ${bx} ${top}, ${bx} ${by}`); arcs.append(path);
              const len = path.getTotalLength(); path.style.strokeDasharray = `${len}`; path.style.strokeDashoffset = `${len}`; path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 900, delay: 350, fill: 'forwards', easing: 'ease-out' });
              const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('cx', bx); dot.setAttribute('cy', by); dot.setAttribute('r', '3.2'); dot.style.opacity = '0'; dot.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 1200, fill: 'forwards' }); arcs.append(dot);
            });
          });
        }
        W.onResize.add(() => drawArcs());
        // 字幕占了下面一块：太空往上挪，主角留在上面（画也往上提）
        function lift() {
          const w = innerWidth, hh = innerHeight, on = !!CH[ci]?.audio && !sub.classList.contains('off') && SUBL !== 3;
          const sh = on ? sub.offsetHeight + 88 : 0, off = Math.round(sh * (S.liftK ?? 0.45)), xs = (S.xs || 0) * w;
          scrim.style.height = on ? `${sh + 70}px` : '0';
          if (off || xs) camera.setViewOffset(w, hh, -xs, off, w, hh); else camera.clearViewOffset();
          pt.style.transform = off ? `translateY(${-off}px)` : '';
        }
        W.onResize.add(() => lift());

        // ── 朗读：一段一个音频，cues.json 给出每一句从第几秒开始；没有音频文件就按估计的时间无声地走
        let CUES = null; fetch(assetUrl(`${AUD}cues.json`)).then((r) => (r.ok ? r.json() : null)).then((j) => { CUES = j; }).catch(() => {});
        const estCues = (k) => { let t = 0; return TEXT[k].map(([en]) => { const c = t; t += 0.9 + en.length * 0.062; return c; }).concat([t]); };
        const narrator = (k) => {
          const est = estCues(k), a = new Audio(assetUrl(`${AUD}${k}.m4a`)); a.preload = 'auto'; a.muted = MUTE_NARR;
          let ok = true, ft = 0, fplay = false;
          a.onerror = () => { ok = false; };
          const N = {
            get cues() { return CUES?.[k] ?? est; },
            get t() { return ok ? a.currentTime : ft; },
            get dur() { return ok && Number.isFinite(a.duration) ? a.duration : est[est.length - 1]; },
            get playing() { return ok ? !a.paused && !a.ended : fplay; },
            play() { if (!ok) { fplay = true; return; } a.play().catch((err) => { if (err?.name === 'NotAllowedError') { VOICE = false; updCtl(); } else { ok = false; fplay = true; } }); },
            pause() { a.pause(); fplay = false; },
            seek(t) { ft = t; try { a.currentTime = t; } catch (e) { /* 还没加载好 */ } },
            tick(dt) { if (!ok && fplay) { ft += dt; if (ft >= N.dur) { ft = N.dur; fplay = false; } } },
            stop() { a.pause(); a.removeAttribute('src'); a.load(); },
          };
          return N;
        };

        // ── 放映
        let ci = 0, si = 0, SID = 0, narr = null, wasPlaying = false, ended = false;
        const gotoShot = (i, { seq = false, play = VOICE, tick = false } = {}) => {
          const ch = CH[ci]; si = i; ended = false; const sh = ch.shots[i]; const my = ++SID;
          const stale = () => my !== SID || dead;
          if (ch.audio && sub.classList.contains('off')) sub.classList.remove('off');
          sh.run(stale, seq);
          litText(sh);
          if (narr) {
            if (sh.hold) narr.pause();
            else if (sh.s != null) { if (!tick) narr.seek(narr.cues[sh.s]); if (play) narr.play(); else narr.pause(); }
          }
          updCtl();
        };
        const enterChapter = (i, at = 0, play = VOICE) => {
          const old = CH[ci]; old?.leave?.(); narr?.stop(); narr = null; helloAudio.pause();
          ci = i; const ch = CH[ci];
          chap.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === ci));
          if (ch.audio) { narr = narrator(ch.k); showText(ch.k); } else sub.classList.add('off');
          ch.enter?.();
          gotoShot(at === 'last' ? ch.shots.length - 1 : at, { play });
          lift();
        };
        const next = () => {
          if (ANA?.on) { if (!ANA.step(1)) afterAna(); else updCtl(); return; }
          const ch = CH[ci];
          if (si < ch.shots.length - 1) gotoShot(si + 1, { seq: true });
          else if (ci < CH.length - 1) enterChapter(ci + 1);
        };
        const prev = () => {
          if (ANA?.on) { if (!ANA.step(-1)) afterAna(); else updCtl(); return; }
          const ch = CH[ci], sh = ch.shots[si];
          if (narr?.playing && sh.s != null && narr.t - narr.cues[sh.s] > 1.6) { narr.seek(narr.cues[sh.s]); return; }          // 正读到一半：从这一句的开头再读
          if (si > 0) gotoShot(si - 1, { play: VOICE && !!narr?.playing });
          else if (ci > 0) enterChapter(ci - 1, 'last', false);
        };
        const toggleVoice = () => {
          if (!narr) return;
          if (narr.playing) { narr.pause(); VOICE = false; updCtl(); return; }
          VOICE = true; const ch = CH[ci], sh = ch.shots[si];
          if (sh.hold || ended) { if (ended && si === ch.shots.length - 1) { sub.classList.remove('off'); ask?.remove(); ask = null; gotoShot(0, { play: true }); } else next(); return; }
          if (sh.s == null) { next(); return; }
          narr.play(); updCtl();
        };
        W.tick((dt) => {
          if (!narr) return;
          narr.tick(dt);
          const ch = CH[ci];
          if (narr.playing) {
            const nx = ch.shots[si + 1];
            if (nx?.hold) { const af = ch.shots.slice(si + 2).find((x) => x.s != null), te = af ? narr.cues[af.s] : narr.dur; if (narr.t >= te - 0.06) { narr.pause(); narr.seek(te); gotoShot(si + 1, { seq: true, tick: true }); } }
            else if (nx?.s != null && narr.t >= narr.cues[nx.s] - 0.04) gotoShot(si + 1, { seq: true, tick: true });
          }
          if (wasPlaying && !narr.playing && narr.t >= narr.dur - 0.2 && si === ch.shots.length - 1) { ended = true; ch.done?.(); updCtl(); }
          wasPlaying = narr.playing;
        });
        W.tick(() => { const pl = !!narr?.playing; if (pl !== S.ducked) { S.ducked = pl; sfx.duck(pl); } });

        // ── 控制：章节（上面一排）+ ◀ 朗读 下一步 ▶ 字幕（右下）；鼠标不动几秒就隐去
        const chap = el('sr-chap', CH.map((c, i) => `<button data-i="${i}">${c.name}</button>`).join(''));
        chap.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { exitRetell(); enterChapter(+b.dataset.i); } });
        const ctl = el('sr-ctl', '<button class="pv" title="上一句（← / PageUp）">◀</button><button class="vo" title="暂停 / 接着读（空格）"></button><button class="nx" title="下一句（→ / PageDown）">下一步 ▶</button><button class="sb" title="字幕三档：整段 / 只留关键词 / 不显示"></button><button class="fx" title="音效 开 / 关"></button><button class="tm" title="术语：定语从句、被动语态……（T）">术语</button>');
        const [bPrev, bVoice, bNext, bSub, bFx, bTerm] = ['.pv', '.vo', '.nx', '.sb', '.fx', '.tm'].map((q) => ctl.querySelector(q));
        function updCtl() {
          const ch = CH[ci], last = ci === CH.length - 1 && si === ch.shots.length - 1;
          bPrev.disabled = ci === 0 && si === 0; bNext.disabled = last;
          bVoice.hidden = !narr; bVoice.innerHTML = narr?.playing ? (MUTE_NARR ? '<b>❚❚</b>复述' : '<b>❚❚</b>朗读') : '<b>▶</b>朗读';
          const waiting = !!narr && !narr.playing && (ch.shots[si].hold || ended);
          bNext.classList.toggle('wait', waiting); bNext.textContent = ended && si === ch.shots.length - 1 && ci < CH.length - 1 ? '下一段 ▶' : waiting ? '接着来 ▶' : '下一步 ▶';
          bSub.textContent = `字幕：${SUBS[SUBL]}`; bSub.hidden = !ch.audio;
          const ana = typeof ANA !== 'undefined' && ANA.on; bTerm.hidden = !ana; bTerm.style.opacity = ana && ANA.terms ? '1' : '.55';
          if (RETELL != null && narr && !ana) { bVoice.hidden = false; bVoice.innerHTML = '回到星座'; }
          if (ana) { bVoice.hidden = false; bVoice.disabled = true; bVoice.innerHTML = `拆句 ${ANA.stepNo}/${ANA.steps}`; bNext.classList.remove('wait'); bNext.textContent = ANA.stepNo >= ANA.steps ? '回到朗读 ▶' : '下一步 ▶'; bSub.hidden = true; } else bVoice.disabled = false;
          bFx.innerHTML = `<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M3 8h3l4-3.5v11L6 12H3z" fill="currentColor" stroke="none"/>${SFX_ON ? '<path d="M13 7.2a4 4 0 0 1 0 5.6M15.4 5a7 7 0 0 1 0 10"/>' : '<path d="M13.5 7.5l4 5M17.5 7.5l-4 5"/>'}</svg>`; bFx.style.opacity = SFX_ON ? '1' : '.55';
        }
        bPrev.onclick = prev; bNext.onclick = next; bVoice.onclick = () => { if (RETELL != null && !ANA.on) toConstellation(); else toggleVoice(); }; bFx.onclick = () => { SFX_ON = !SFX_ON; sfx.setMuted(!SFX_ON); updCtl(); };
        bTerm.onclick = () => { ANA.setTerms(!ANA.terms); updCtl(); };
        bSub.onclick = () => { SUBL = RETELL != null ? (SUBL === 2 ? 3 : 2) : (SUBL + 1) % 4; subLevel(); lift(); updCtl(); drawArcs(); };          // 复述时只在“关键词加句子开头”和“只看画面”之间切
        const retellAt = (n) => { if (RETELL == null) RETELL = SUBL; MUTE_NARR = true; VOICE = false; SUBL = 2; const c = CH.findIndex((x) => x.k === n.k); enterChapter(c, Math.max(0, CH[c].shots.findIndex((x) => x.s === n.sent)), false); };
        const exitRetell = () => { if (RETELL != null) { SUBL = RETELL; RETELL = null; } MUTE_NARR = false; VOICE = true; subLevel(); lift(); };
        const toConstellation = () => enterChapter(CH.findIndex((x) => x.k === 'retell'));
        const ANA = sentenceAnatomy({ root, tick: W.tick, sfx });
        let anaResume = false;
        const openAna = (id) => { if (!ANAT[id]) return; anaResume = !!narr?.playing; narr?.pause(); const sEl = subTx.querySelector(`.s[data-i="${id.split(':')[1]}"]`) || sub, r = sEl.getBoundingClientRect(); ANA.open(ANAT[id], { x: r.left + r.width / 2, y: r.top + r.height / 2 }); sub.style.opacity = '0'; updCtl(); };
        const afterAna = () => { sub.style.opacity = ''; if (anaResume && narr && VOICE) narr.play(); anaResume = false; updCtl(); };
        S.ana = openAna;
        const onKey = (e) => {
          if (e.target?.closest?.('input,textarea,[contenteditable]')) return;
          if (e.key === 'Escape' && ANA.on) { ANA.close(); afterAna(); return; }
          if ((e.key === 't' || e.key === 'T') && ANA.on) { ANA.setTerms(!ANA.terms); updCtl(); return; }
          if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); next(); }
          else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
          else if (e.key === ' ') { e.preventDefault(); if (ANA.on || RETELL != null) next(); else if (narr) toggleVoice(); else next(); }
        };
        addEventListener('keydown', onKey);
        let idleT = 0;
        const wake = (e) => { root.classList.remove('sr-idle'); clearTimeout(idleT); if (e?.target?.closest?.('.sr-ctl,.sr-chap,.ew-top')) return; idleT = setTimeout(() => root.classList.add('sr-idle'), 2600); };
        addEventListener('pointermove', wake);

        // ── 拖旅行者 1 号 / 点金唱片
        const ray = new THREE.Raycaster();
        const nearestOnPath = (x, y) => { let b = -1, bd = Infinity; for (let i = iSat; i < GP.length; i += 2) { const s = sp.screenOf(GP[i]); if (!s.front) continue; const d = (s.x - x) ** 2 + (s.y - y) ** 2; if (d < bd) { bd = d; b = i; } } return { i: b, d: Math.sqrt(bd) }; };
        const setGuess = (i) => { G.g = Math.max(iSat, i); if (Math.abs(G.g - (G.tk ?? -99)) >= 8) { G.tk = G.g; sfx.tick((G.g - iSat) / (GP.length - iSat)); } guessDot.km.copy(GP[G.g]); setTrail(gTrail, G.g); setTag('guess', 'Voyager 1 · 2025 ?<small>你觉得它在这里</small>'); };
        const onDown = (e) => {
          if (e.target.closest('.sr-ctl,.sr-chap,.ew-top,.sr-sub .s,.sr-st')) return;
          if (G.on) { const r = nearestOnPath(e.clientX, e.clientY); if (r.i >= 0 && r.d < 90) { G.drag = true; setGuess(r.i); } return; }
          if (REC.holder.visible && REC.a > 0.8) { ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), camera); if (ray.intersectObject(REC.disc).length) playHello(); }
        };
        const onMove = (e) => { if (!G.drag) return; const r = nearestOnPath(e.clientX, e.clientY); if (r.i >= 0) setGuess(r.i); };
        const onUp = () => { G.drag = false; };
        const gRing = el('sr-ring');
        W.tick(() => { const on = G.on && G.g < 0 && sp.group.visible && !sp.flying; gRing.style.display = on ? 'block' : 'none'; if (!on) return; const s = sp.screenOf(GP[iSat]); gRing.style.width = gRing.style.height = '56px'; gRing.style.left = `${s.x - 28}px`; gRing.style.top = `${s.y - 28}px`; });
        root.addEventListener('pointerdown', onDown); addEventListener('pointermove', onMove); addEventListener('pointerup', onUp);

        S.jumpTo = (c, s = 0) => enterChapter(c, s);
        S.cleanup = () => { ANA.dispose(); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); sfx.dispose(); removeEventListener('keydown', onKey); removeEventListener('pointermove', wake); removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); clearTimeout(idleT); narr?.stop(); helloAudio.pause(); };
        S.state = () => ({ ci, si, playing: !!narr?.playing, t: narr?.t ?? 0 });
        S.dbg = { trail, gTrail, sp, G, REC, GP, iSat, camera };
        enterChapter(0);
        wake();
      },
      dispose() { dead = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      update() {},
      debug: { get S() { return S; }, get at() { return S.state?.(); }, go: (c, s) => S.jumpTo?.(c, s), qa: [{ name: '李白', run: () => {}, wait: 1.0 }, { name: '第 2 段', run: () => S.jumpTo(3, 0), wait: 4 }, { name: '台阶', run: () => S.jumpTo(6, 2), wait: 3 }] },
    };
  },
};
