// 图16.5-1 简易调光台灯（跨学科实践）。用图16.4-1 的办法——夹子在铅笔芯上移动——做变阻器。
// 底座上：电池盒、开关、一根铅笔芯（一端的夹子固定，另一端的夹子可以滑动）、一根透明塑料管，管顶是小灯泡和灯罩，
// 连小灯泡的两根导线从管中穿下来。学生自己把电路连好，选电源和小灯泡的规格（要匹配），移动夹子调亮度，加上灯罩比较桌面的亮度。
import * as THREE from 'three';
import { seg, buttons, goals, note, readout } from './kit/ui.js';
import { Circuit, battery, switchPart, lampPart } from './kit/circuit.js';
import { Bench } from './kit/bench.js';
import { canvasTex } from './kit/props.js';
import { paint, inked, hull } from '../live/ink.js';

const LEAD = 0.1;          // 铅笔芯长 10 cm
const R_PER_CM = 2.5;      // 自动铅笔芯（0.5 mm）每厘米约几欧姆，这里取 2.5 Ω
const TUBE = { x: 0.11, z: -0.045, h: 0.15 };
const SUPPLY = [{ label: 'عمودان جافان 3 V', cells: 2 }, { label: '3 أعمدة 4.5 V', cells: 3 }, { label: '4 أعمدة 6 V', cells: 4 }];
const LAMPS = [{ label: 'مصباح صغير 2.5 V', R0: 4, Rhot: 10, rated: 2.5 }, { label: 'مصباح صغير 3.8 V', R0: 6, Rhot: 15, rated: 3.8 }];

const post = (color = 0xc0392b) => {
  const g = new THREE.Group();
  const p = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.01, 12), paint(color)), 0.0012);
  p.position.y = 0.005;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.003, 12), paint(color));
  cap.position.y = 0.011;
  g.add(p, cap);
  return g;
};
// 鳄鱼夹
const clip = (color) => {
  const g = new THREE.Group();
  const jaw = inked(new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.006, 0.02), paint(color)), { width: 1.1 });
  jaw.position.set(0, 0.016, 0.008);
  jaw.rotation.x = -0.25;
  const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.002, 0.004), paint(0xb0b7c3));
  tooth.position.set(0, 0.013, -0.001);
  g.add(jaw, tooth);
  return g;
};

/** 铅笔芯变阻器：A 端夹子固定，P 是滑动的夹子（借用滑动变阻器的拖动方式）。A–P 间的铅笔芯接入电路。 */
function leadPart(name) {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) {
    const s = inked(new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.01, 0.014), paint(0xe8d6b0)), { width: 1.1 });
    s.position.set(sx * (LEAD / 2 - 0.002), 0.005, 0);
    g.add(s);
  }
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, LEAD, 10), paint(0x3a3d44));
  rod.rotation.z = Math.PI / 2;
  rod.position.y = 0.012;
  const fixed = clip(0xd9483b);
  fixed.position.x = -LEAD / 2 + 0.006;
  const slider = clip(0x2b2f3a);
  const pa = post(0x8f99a8);
  pa.position.set(-LEAD / 2 - 0.012, 0, 0.012);
  g.add(rod, fixed, slider, pa);
  const part = {
    name, group: g, kind: 'rheostat', clickable: true, slider, pos: 0.8, dragY: 0.014,
    terminals: { A: [-LEAD / 2 - 0.012, 0.012, 0.012], P: [0, 0.022, 0.016] },
    shorted: [],
    // A 端的接线柱通过固定夹子接到铅笔芯 x = -LEAD/2 + 0.006 处；P 夹子在 pos 处
    get length() { return Math.max(0.002, this.pos * (LEAD - 0.012)); },
    branches() { return [{ a: 'A', b: 'P', R: (this.length * 100) * R_PER_CM }]; },
    read(bs) { this.I = bs[0].I; },
    setPos(p) {
      this.pos = Math.min(1, Math.max(0.03, p));
      const x = -LEAD / 2 + 0.006 + this.pos * (LEAD - 0.012);
      slider.position.x = x;
      this.terminals.P = [x, 0.022, 0.016];
      if (this.circuit) { this.circuit._dirty = true; this.circuit.solve(); }
    },
    posFromLocalX(x) { return (x + LEAD / 2 - 0.006) / (LEAD - 0.012); },
  };
  part.setPos(part.pos);
  return part;
}

/** 塑料管脚下的接线块：两个接线柱，各通过一根穿管导线接到管顶的小灯泡 */
function blockPart(name) {
  const g = new THREE.Group();
  const b = inked(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.006, 0.016), paint(0x4d5668)), { width: 1.1 });
  b.position.y = 0.003;
  const pa = post(0xd9483b), pb = post(0xf2f2f2);
  pa.position.set(-0.009, 0.004, 0.012); pb.position.set(0.009, 0.004, 0.012);
  g.add(b, pa, pb);
  return {
    name, group: g, kind: 'block',
    terminals: { a: [-0.009, 0.016, 0.012], b: [0.009, 0.016, 0.012], ia: [-0.007, 0.006, 0.002], ib: [0.007, 0.006, 0.002] },
    shorted: [['a', 'ia'], ['b', 'ib']],
    branches() { return []; },
  };
}

export default {
  id: 'dimmer',
  fig: '',
  title: 'صنع مصباح مكتب بسيط متغير الإضاءة',
  stampText: 'استقصاء',
  predict: {
    q: 'نستعمل رصاص قلم مقاومةً متغيرة لمصباح المكتب.<br>لكي يضيء المصباح أكثر، يجب أن يكون الملقط المتحرك…',
    hint: 'تجارب إضافية · الكهرباء',
    options: ['أقرب إلى الملقط الثابت', 'أبعد عن الملقط الثابت', 'في أي مكان، فالأمر سيّان'],
    answer: 0,
  },
  conclusion: {
    crops: [{ page: 88, rect: [140, 300, 456, 360] }],    // 课本第 82 页：接入电路中的铅笔芯越短，电阻越小，小灯泡越亮
    quote: 'عندما يتحرك الملقط على رصاص القلم، تتغير إضاءة المصباح الصغير. وكلما قصر جزء رصاص القلم الموصول في الدارة صغرت المقاومة، وأضاء المصباح أكثر.',
    why: 'مصباح المكتب المتغير الإضاءة دارة على التسلسل: المولّد والقاطعة والمقاومة المتغيرة والمصباح موصولة بالترتيب. وتغيير طول رصاص القلم الموصول يغيّر المقاومة، فيتغير التوتر بين طرفي المصباح وشدة التيار المار فيه، فتتغير إضاءته. ويجب أن <b>يتوافق</b> توتر المولّد مع مواصفات المصباح: فإذا كان توتر المولّد أعلى بكثير من التوتر الاسمي للمصباح، يحترق المصباح عندما يقترب الملقط لارتفاع التوتر بين طرفيه؛ وإذا كان منخفضاً جداً، لا يضيء المصباح بما يكفي حتى لو وصل الملقط إلى النهاية. والجدار الداخلي لغطاء المصباح عاكس، فيعكس الضوء المتجه نحو الأعلى والجوانب إلى سطح الطاولة.',
    src: 'تجارب إضافية · الكهرباء',
  },

  create({ tag }) {
    const group = new THREE.Group();
    // 底座：一排冰棒棍拼成的木板
    const woodTex = canvasTex(512, 256, (g, W, H) => {
      for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#d8b98a' : '#dfc396'; g.fillRect(0, (i * H) / 8, W, H / 8); g.fillStyle = 'rgba(120,80,40,.25)'; g.fillRect(0, ((i + 1) * H) / 8 - 2, W, 2); }
    });
    const board = inked(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.008, 0.2), [paint(0xcfae7c), paint(0xcfae7c), new THREE.MeshLambertMaterial({ map: woodTex }), paint(0xcfae7c), paint(0xcfae7c), paint(0xcfae7c)]), { width: 1.2 });
    board.position.y = -0.004;
    board.userData.qaSupport = true;
    group.add(board);

    let C, bench, E, sw, L, N, T, spot;
    const S = { supply: 1, lamp: 0, shade: true, bMin: 9, bMax: 0, matched: false, burnt: 0 };
    let W = null;
    const tags = [];
    // 管、灯罩
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, TUBE.h, 18, 1, true), new THREE.MeshLambertMaterial({ color: 0xdfe8f0, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
    tube.position.set(TUBE.x, TUBE.h / 2, TUBE.z);
    group.add(tube);
    const shadeTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#f3e6a2'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(200,170,80,.6)'; for (let y = 10; y < h; y += 26) for (let x = (y / 26) % 2 ? 14 : 0; x < w; x += 28) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } });
    const shade = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.045, 0.045, 28, 1, true), new THREE.MeshLambertMaterial({ map: shadeTex, side: THREE.DoubleSide, emissive: 0xffe9a0, emissiveIntensity: 0 })), 0.0012);
    shade.position.set(TUBE.x, TUBE.h + 0.012, TUBE.z);
    group.add(shade);
    // 桌面上的一圈光：有灯罩时光被反射到下面，集中而亮；没有灯罩时散开
    const poolTex = canvasTex(256, 256, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,236,170,1)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
    const pool = new THREE.Mesh(new THREE.CircleGeometry(0.1, 40), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(TUBE.x + 0.04, 0.0015, TUBE.z + 0.02);
    group.add(pool);

    const build = () => {
      const keep = C ? C.wires.filter((w) => !w.locked).map((w) => [w.a, w.b]) : null;
      if (C) { group.remove(C.group); C.dispose(); }
      for (const t of tags.splice(0)) t.remove();
      C = new Circuit();
      // 底座上的摆法：塑料管和灯在后面右侧，开关在后面左侧，电池盒、铅笔芯在前面
      E = C.add(battery('E', { cells: SUPPLY[S.supply].cells, r: 0.15 }), [-0.05 - (SUPPLY[S.supply].cells - 2) * 0.025, 0.06]);
      sw = C.add(switchPart('S'), [-0.1, -0.05]);
      N = C.add(leadPart('N'), [0.075, 0.065]);
      T = C.add(blockPart('T'), [TUBE.x, TUBE.z]);
      L = C.add(lampPart('L', LAMPS[S.lamp]), [TUBE.x, TUBE.z - 0.004]);
      L.group.position.y = TUBE.h;
      L.group.scale.setScalar(0.4);
      group.add(C.group);
      // 穿过塑料管的两根导线（固定），活动夹子接到接线块
      const down = (s) => [
        [TUBE.x + s * 0.008, TUBE.h + 0.008, TUBE.z + 0.014],
        [TUBE.x + s * 0.008, TUBE.h - 0.008, TUBE.z + 0.014],
        [TUBE.x + s * 0.005, TUBE.h - 0.02, TUBE.z + 0.002],
        [TUBE.x + s * 0.005, 0.02, TUBE.z + 0.002],
      ];
      C.wire('L.a', 'T.ia', { points: down(-1), color: 0xd9483b, locked: true }).wire('L.b', 'T.ib', { points: down(1), color: 0xf2f2f2, locked: true }).wire('N.P', 'T.b', { locked: true });
      const plus = C.terminalWorld('E.+'), clip = C.terminalWorld('N.A');
      C.wireGuides = [['E.+', 'N.A', [[plus.x, plus.y + 0.009, plus.z + 0.004],
        [clip.x, clip.y + 0.012, clip.z + 0.006]]]];
      for (const [a, b] of keep || []) C.wire(a, b);
      C.solve();
      bench = new Bench(C, group, { onChange: judge, unscrew: false, locked: [['L.a', 'T.ia'], ['L.b', 'T.ib'], ['N.P', 'T.b']] });
      for (const [txt, x, y, z] of [['علبة البطاريات', -0.05, 0.005, 0.092], ['القاطعة', -0.1, 0.005, -0.08], ['رصاص القلم', 0.075, 0.005, 0.092]]) tags.push(tag(txt, 'pill').loc(group, x, y, z));
      judge(C);
    };

    const judge = (circuit, ev = {}) => {
      if (!W || !L) return;
      if (ev.msg) return W.status(ev.msg);
      const b = L.broken ? 0 : L.brightness || 0;
      W.out.set('len', N.length * 100, 1);
      W.out.set('l', L.broken ? 'احترق' : b < 0.03 ? 'لا يضيء' : b > 1.25 ? 'شديد الإضاءة (أعلى من التوتر الاسمي)' : b > 0.75 ? 'إضاءة نظامية' : b > 0.25 ? 'خافت' : 'خافت جداً');
      if (L.broken) {
        S.burnt++;
        W.goal.done('burn');
        return W.status(`<b>احترق المصباح!</b> مولّد ${SUPPLY[S.supply].label.replace(/.*?(\d(\.\d)? V)/, '$1')} مع مصباح ⁦${LAMPS[S.lamp].rated} V⁩، والتوتر مرتفع جداً: فعندما اقترب الملقط تجاوز التوتر بين طرفي المصباح ما يتحمله. استبدل بالمصباح مصباحاً آخر، واختر مولّداً مناسباً.`);
      }
      if (b < 0.03) {
        if (!circuit.wires.some((w) => !w.locked)) return W.status('صِل الدارة أولاً: «+» علبة البطاريات ← مربط في أحد طرفي رصاص القلم؛ والمربط الآخر في قطعة الوصل أسفل الأنبوب البلاستيكي ← القاطعة ← «−» علبة البطاريات. وبعد الوصل أغلق القاطعة.');
        return W.status(sw.closed ? 'المصباح لا يضيء: تحقق هل تبدأ الدارة من القطب الموجب للبطارية، وتمر بالقاطعة ورصاص القلم والمصباح، وتعود إلى القطب السالب.' : 'القاطعة مفتوحة، فانقر عليها.');
      }
      W.goal.done('wire');
      S.bMin = Math.min(S.bMin, b); S.bMax = Math.max(S.bMax, b);
      if (S.bMax - S.bMin > 0.4) W.goal.done('dim');
      // 匹配：夹子靠得最近时灯接近正常发光（不过亮），离得最远时明显变暗
      // （试算两种极端位置，不改变真实状态：试算时不能把灯“烧坏”）
      const old = N.pos;
      N.pos = 0.03; C.solve(); const bHi = L.brightness;
      N.pos = 1; C.solve(); const bLo = L.brightness;
      N.pos = old; L.broken = false; C.solve();
      const ok = bHi > 0.75 && bHi < 1.6 && bLo < 0.6;
      if (ok) W.goal.done('match');
      W.status(ok
        ? `هذا التوافق مناسب: عند اقتراب الملقط يضيء المصباح نظامياً، وعند ابتعاده يخفت. بُعد الملقط عن الملقط الثابت \u2066${(N.length * 100).toFixed(1)} cm\u2069. ${S.shade ? '' : 'أضف غطاء المصباح، وانظر ما الفرق في الضوء على سطح الطاولة.'}`
        : bHi >= 1.6 ? 'عند اقتراب الملقط يصبح المصباح <b>شديد الإضاءة</b>؛ فتوتر المولّد مرتفع جداً لهذا المصباح، فاحذر أن يحترق. اختر مولّداً مناسباً.' : bHi <= 0.75 ? 'حتى عندما يصل الملقط إلى النهاية، لا يبلغ المصباح إضاءته النظامية؛ فتوتر المولّد منخفض جداً لهذا المصباح.' : `حرّك الملقط: طول رصاص القلم الموصول \u2066${(N.length * 100).toFixed(1)} cm\u2069.`);
    };

    return {
      group,
      size: { w: 0.32, d: 0.2, h: 0.2 },
      card: false,          // 自己有木底座
      view: { elev: 36, azim: 0, lookY: 0.42, margin: 1.3 },
      pointer: { down: (r, e) => bench.pointer().down(r, e), move: (r, e) => bench.pointer().move(r, e), up: (r, e) => bench.pointer().up(r, e) },
      mount(ui) {
        const out = readout([{ key: 'len', label: 'رصاص القلم الموصول', unit: 'cm' }, { key: 'l', label: 'المصباح الصغير' }]);
        const sup = seg('المولّد', SUPPLY.map((x) => x.label), (_, k) => { S.supply = k; build(); }, { value: 1 });
        const lamp = seg('المصباح الصغير', LAMPS.map((x) => x.label), (_, k) => { S.lamp = k; build(); });
        const sh = seg('غطاء المصباح', ['أضف الغطاء', 'دون غطاء'], (_, k) => { S.shade = !k; shade.visible = S.shade; if (!k) W.goal.done('shade'); judge(C); });
        const demo = () => { C.clearWires(); build(); C.wire('E.+', 'N.A').wire('T.a', 'S.b').wire('S.a', 'E.-'); sw.closed = true; C.solve(); judge(C); };
        ui.controls.append(note('<b>وصل سلك</b>: اضغط على مربط واسحبه إلى مربط آخر. <b>اسحب الملقط الأسود</b> لينزلق على رصاص القلم. انقر على القاطعة لتغلقها أو تفتحها.'), sup.el, lamp.el, sh.el, out.el,
          buttons([{ text: 'اعرض طريقة الوصل', ghost: true, onClick: demo }, { text: 'استبدل بمصباح جديد', ghost: true, onClick: () => { L.broken = false; C.solve(); judge(C); } }]).el);
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['wire', 'صِل الدارة، ليضيء المصباح'], ['dim', 'حرّك الملقط، ليتحول المصباح من الخفوت إلى السطوع'], ['match', 'اختر مولّداً ومصباحاً متوافقين'], ['shade', 'قارن إضاءة سطح الطاولة مع الغطاء ودونه']]) };
        build();
      },
      update(dt) {
        C?.update(dt); bench?.update(dt);
        const b = L && !L.broken ? Math.min(1.5, L.brightness || 0) : 0;
        pool.material.opacity = S.shade ? b * 0.7 : b * 0.28;
        pool.scale.setScalar(S.shade ? 0.75 : 1.4);
        shade.material.emissiveIntensity = S.shade ? b * 0.5 : 0;
      },
      debug: { get C() { return C; }, get N() { return N; }, get L() { return L; }, set: (s, l) => { S.supply = s; S.lamp = l; build(); } },
    };
  },
};
