// 英语 九年级上册 Unit 6 Beyond Earth · Section A 2b–2d 天宫课堂（课本第 53 页，PDF 第 61 页）。
// 抓手：你听懂了，课本才活过来。听懂了，画面才动；说清了，课本里的人才回应你。
// 一页的骨架：
//   全班把课本 2b 里的问题问出口（说清了，宇航员才回答）→ 她的回答先到（只有声音，画面是睡着的线稿）
//   → 全班判断（A/B/C，对上中考“听后选择”）→ 听懂了，舱里这一块才活过来；没听懂，画面还睡着，慢放再听
//   → 字幕和原句出来，跟着说（模仿朗读）→ 四问做完，对上课本 2c 的思维导图
//   → 换一份没见过的同难度材料（另一个问题，不给选项）→ 给没来的同学留一句口信（听后转述）→ 回到单元大问题。
// 录音：Kokoro-82M（Apache-2.0）制作时生成，学生 bf_emma，宇航员 af_heart；插画：我们自己生成的（不用课本照片），每张配一张铅笔线稿。
// 事实：天宫有一百多种航天食品；睡袋固定在舱壁上；空间站约 90 分钟绕地球一圈，一天大约看到 16 次日出。
import * as THREE from 'three';
import { englishStage, playClip } from './kit/englishStage.js';

const IMG = (k) => `/english/u6/${k}.jpg`;
const AU = (k) => `/audio/yingyu-9s/u6/${k}.m4a`;

const QS = [
  {
    key: 'feel', img: 'move', at: [6, 31],            // 从她推舱壁的那只手开始活
    ask: 'How does it feel to be weightless?',
    judge: 'How do they move around in the station?',
    options: [{ key: 'walk', label: 'They walk on the floor.' }, { key: 'push', label: 'They push against the walls and float.' }, { key: 'swim', label: 'They swim with their arms.' }],
    right: 'push',
    sub: 'It feels amazing! We can <span class="k">float easily</span>, and we move around by <span class="k">pushing against the walls</span>.',
    zh: '失重的感觉很奇妙！我们能轻松地飘起来，推一下舱壁就能移动。',
  },
  {
    key: 'eat', img: 'eat', at: [46, 46],             // 从手里的食物包开始
    ask: 'How do you eat up there?',
    judge: 'What did she say about their food?',
    options: [{ key: 'packets', label: 'It is prepared on Earth and kept in small packets.' }, { key: 'kitchen', label: 'It is cooked fresh in a kitchen every day.' }, { key: 'water', label: 'They only drink water in space.' }],
    right: 'packets',
    sub: 'Our food is <span class="k">prepared on Earth</span>. It’s <span class="k">kept in small packets</span>, and we have <span class="k">over a hundred kinds</span> of food to choose from.',
    zh: '食物在地球上做好，装在小包里，有一百多种可以选。',
  },
  {
    key: 'sleep', img: 'sleep', at: [27, 50],         // 从把睡袋固定在舱壁上的带子开始
    ask: 'Is it hard to sleep in space?',
    judge: 'How do they sleep?',
    options: [{ key: 'bed', label: 'In beds, just like at home.' }, { key: 'float', label: 'They float freely around the cabin.' }, { key: 'tied', label: 'In sleeping bags, tied down to the wall.' }],
    right: 'tied',
    sub: 'At first it was <span class="k">hard to fall asleep</span>. We sleep in sleeping bags, and we <span class="k">have to be tied down</span>, or we would float away!',
    zh: '一开始很难睡着。我们睡在睡袋里，得被固定住，不然会飘走！',
  },
  {
    key: 'visit', img: 'visit', at: [76, 36], future: true,   // 从窗外来的飞船开始
    ask: 'Will you be visited by other astronauts?',
    judge: 'Who is going to move?',
    options: [{ key: 'back', label: 'The astronauts here will fly back to Earth.' }, { key: 'sent', label: 'Three more astronauts will be sent here.' }, { key: 'bus', label: 'Visitors will come on a space bus tour.' }],
    right: 'sent',
    sub: 'Yes! Three more astronauts <span class="k">will be sent</span> here next month. Their spaceship <span class="k">will dock</span> right outside this window.',
    zh: '会的！下个月还会有三名宇航员被送上来，他们的飞船就停靠在这扇窗外。',
  },
];
const STEPS = QS.length + 4;          // 四问 + 思维导图 + 新材料 + 口信 + 大问题

export default {
  id: 'tiangong',
  fig: 'Section A 2b',
  title: '天宫课堂：你听懂了，舱里才活过来',
  flow: 'explore',
  ask: 'Life in a space station：全班向天宫里的宇航员提问。',
  need: '听懂她的回答，舱里才活过来。',
  conclusion: { page: 61, rect: [90, 120, 505, 640], quote: 'Listen to the conversation from a live class in space…', src: '课本 · Unit 6 Section A 2b–2d' },

  create() {
    const group = new THREE.Group();
    let st = null, dead = false, i = -1;
    const later = (ms, fn) => setTimeout(() => { if (!dead) fn(); }, ms);
    const q = () => QS[i];

    const askStep = () => {
      const it = q();
      st.sleep(IMG('idle-sketch')); st.subtitle(null); st.hideOptions(); st.card(null); st.steps(STEPS, i);
      st.question(it.ask, '全班把这个问题问出口——问清楚了，她才回答');
      st.buttons([
        { id: 'model', text: '示范', title: '先听一遍这个问题怎么问', onClick: () => playClip(AU(`q-${it.key}`)) },
        { id: 'ask', text: '问出口了 →', main: true, onClick: answerStep },
      ]);
    };
    const answerStep = () => {
      const it = q();
      st.question(it.judge, '听她怎么回答（不看原文）。听完，全班举 A、B、C');
      playClip(AU(`a-${it.key}`));
      st.options(it.options, (k) => pick(k));
      st.buttons([
        { id: 'again', text: '再听', onClick: () => playClip(AU(`a-${it.key}`)) },
        { id: 'slow', text: '慢放', onClick: () => playClip(AU(`a-${it.key}-slow`)) },
      ]);
    };
    const pick = (k) => {
      const it = q();
      if (k !== it.right) {
        st.tip('还没听懂，画面还睡着。再听一遍，慢一点。');
        later(700, () => playClip(AU(`a-${it.key}-slow`)));
        return false;
      }
      later(250, () => {
        st.hideOptions(); st.question(null);
        st.reveal(IMG(it.img), { x: it.at[0], y: it.at[1], via: IMG(`${it.img}-sketch`) }).then(() => {
          if (dead || q() !== it) return;
          st.subtitle(it.sub, it.zh + (it.future ? '（will be sent：还没发生，是下个月的事）' : ''));
          playClip(AU(`a-${it.key}`));
          st.buttons([
            { id: 'repeat', text: '跟着说', title: '再放一遍，全班跟着读', onClick: () => playClip(AU(`a-${it.key}`)) },
            { id: 'next', text: i < QS.length - 1 ? '下一个问题 →' : '对上课本 2c →', main: true, onClick: next },
          ]);
        });
      });
      return true;
    };
    const boardStep = () => {
      st.steps(STEPS, QS.length); st.subtitle(null); st.question(null);
      st.reveal(IMG('idle'), { x: 50, y: 50, dur: 1200, via: IMG('idle-sketch') });
      st.card(`<div style="font:600 14px PingFang SC;color:#9a8a76;letter-spacing:.08em">对上课本 2c · Life in Space</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px 26px;margin-top:14px;font:20px/1.5 Georgia,serif">
          <div><b style="color:#b8621c">Movement</b><br>can float easily<br>move by pushing against the walls</div>
          <div><b style="color:#b8621c">Food</b><br>prepared on Earth<br>kept in small packets · over a hundred kinds</div>
          <div><b style="color:#b8621c">Sleep</b><br>hard to fall asleep at first<br>have to be tied down</div>
          <div><b style="color:#b8621c">Visitor</b><br>will be visited by three more astronauts<br>they will be sent here next month</div>
        </div>
        <div style="margin-top:14px;font:15px/1.6 PingFang SC;color:#7a6f63">翻到课本第 53 页，对着 2c 的思维导图，把空填上。</div>`);
      st.buttons([{ id: 'next', text: '换一份新材料 →', main: true, onClick: transferStep }]);
    };
    const transferStep = () => {
      st.card(null); st.steps(STEPS, QS.length + 1); st.sleep(IMG('idle-sketch'));
      st.question('What do you do for fun in space?', '一段没听过的回答，这次不给选项。听完，全班用英语说：她们闲下来做什么？');
      st.buttons([
        { id: 'play', text: '▶ 听', main: true, onClick: () => playClip(AU('a-fun')) },
        { id: 'slow', text: '慢放', onClick: () => playClip(AU('a-fun-slow')) },
        { id: 'show', text: '揭晓', onClick: () => {
          st.question(null);
          st.reveal(IMG('fun'), { x: 96, y: 32, dur: 1700, via: IMG('fun-sketch') });      // 从窗外的日出开始
          st.subtitle('We <span class="k">watch the sun rise</span> about <span class="k">sixteen times a day</span>. And on weekends, we <span class="k">play music</span> and <span class="k">talk with our families</span>.', '我们一天大约看到 16 次日出（空间站约 90 分钟绕地球一圈）。周末，我们弹琴唱歌，和家人通话。');
          st.buttons([{ id: 'next', text: '给没来的同学留口信 →', main: true, onClick: retellStep }]);
        } },
      ]);
    };
    const retellStep = () => {
      st.subtitle(null); st.steps(STEPS, QS.length + 2); st.sleep(IMG('idle-sketch'));
      st.card(`<div style="font:600 14px PingFang SC;color:#9a8a76;letter-spacing:.08em">听后转述</div>
        <div style="font:600 24px/1.5 Georgia,serif;margin-top:10px">李华今天没来上课。用英语给李华留一句口信，说说天宫里的生活。</div>
        <div style="font:20px/1.8 Georgia,serif;color:#5a5047;margin-top:10px">The astronauts on Tiangong can … <br>Their food … <br>When they sleep, they … <br>Next month, three more astronauts …</div>
        <div style="margin-top:12px;font:15px/1.6 PingFang SC;color:#7a6f63">同桌先互相说一遍；老师再请两三位同学说给全班听。</div>`);
      st.buttons([{ id: 'next', text: '回到单元大问题 →', main: true, onClick: bigStep }]);
    };
    const bigStep = () => {
      st.steps(STEPS, QS.length + 3);
      st.reveal(IMG('idle'), { x: 50, y: 50, dur: 1400, via: IMG('idle-sketch') });
      st.card(`<div style="font:600 14px PingFang SC;color:#9a8a76;letter-spacing:.08em">Unit 6 · BIG Question</div>
        <div style="font:600 34px/1.3 Georgia,serif;margin-top:8px">What does it take to explore space?</div>
        <div style="font:17px/1.7 PingFang SC;color:#5a5047;margin-top:12px">从天宫课堂里听到的：吃、睡、走路都得重新学，还要离开家人很久。<br>探索太空，需要什么？用一句英语说说你的想法。</div>
        <div style="margin-top:14px;font:15px/1.6 PingFang SC;color:#7a6f63">对照课本：第 53 页 2b–2e。</div>`);
      st.buttons([{ id: 'back', text: '回到单元首页', main: true, onClick: () => { st.root.querySelector('.es-back').click(); setTimeout(() => { location.hash = '#live=u6open'; }, 600); } }]);
    };
    const next = () => { i++; if (i < QS.length) askStep(); else boardStep(); };

    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        st = englishStage(u, { crumb: '人教版 英语 九年级上册 · Unit 6 Beyond Earth · Section A 2b', title: 'Live class from space · 天宫课堂', qAt: 'left' });
        st.sleep(IMG('idle-sketch'));
        for (const k of ['idle', 'move', 'eat', 'sleep', 'visit', 'fun']) { new Image().src = IMG(k); new Image().src = IMG(`${k}-sketch`); }      // 先下好，判断对了马上活
        st.question('Life in a space station', '天宫课堂：全班向空间站里的宇航员提问。听懂了她的回答，舱里才会活过来。');
        st.steps(STEPS, -1);
        st.buttons([{ id: 'start', text: '开始上课 →', main: true, onClick: next }]);
      },
      dispose() { dead = true; st?.dispose(); },
      update() {},
      debug: {
        get i() { return i; }, QS,
        qa: [
          { name: '开始', run: () => next(), wait: 0.6 },
          { name: '第一问：问出口', run: () => answerStep(), wait: 1.2 },
          { name: '选错一次', run: () => pick('walk'), wait: 1.0 },
          { name: '选对', run: () => pick('push'), wait: 3.4 },
        ],
      },
    };
  },
};
