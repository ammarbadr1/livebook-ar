// 图15.2-7 电路和电路图 / 图15.2-8 小灯泡被短路。亲手连电路：通路、断路、短路。
// 桌上：电池盒（两节干电池）、开关、两个小灯泡。从接线柱拖到接线柱连导线，点导线拆掉，点开关合上/断开。
import * as THREE from 'three';
import { readout, buttons, goals, note, h } from './kit/ui.js';
import { Circuit, battery, switchPart, lampPart } from './kit/circuit.js';
import { Bench, nets } from './kit/bench.js';

export default {
  id: 'circuit',
  fig: '',
  title: 'الدارة المغلقة والمفتوحة والقصيرة',
  stampText: 'استقصاء',
  predict: {
    q: 'مصباحان صغيران على التسلسل، وكلاهما مضيء.<br>إذا وصلنا طرفي المصباح \u2066L₁\u2069 بسلك توصيل، ماذا يحدث؟',
    hint: 'الكهرباء · الدارة الكهربائية البسيطة',
    options: ['يزداد إضاءة المصباحين كليهما', 'ينطفئ \u2066L₁\u2069، ويزداد \u2066L₂\u2069 إضاءة', 'ينطفئ المصباحان كلاهما'],
    answer: 1,
  },
  conclusion: {
    page: 54, rect: [160, 76, 462, 242],    // 课本第 48 页：通路、断路、短路
    quote: 'الدارة الموصولة بشكل طبيعي، أي التي يمكن أن يعمل فيها الجهاز الكهربائي، تُسمّى دارة مغلقة. وإذا انقطعت الدارة في موضع ما فلا يمر فيها تيار، وتُسمّى هذه الحالة دارة مفتوحة. وإذا وصلنا قطبي المولّد الموجب والسالب مباشرة بسلك، يحدث في المولّد قِصَر (دارة قصيرة)… وهذا غير مسموح!',
    why: 'تتألف الدارة من مولّد وجهاز كهربائي وقاطعة وأسلاك توصيل. عندما يُقصَر المصباح \u2066L₁\u2069 بسلك، يمر التيار في هذا السلك متجاوزاً \u2066L₁\u2069، فينطفئ؛ ولا يبقى في الدارة إلا \u2066L₂\u2069، فيزداد التوتر بين طرفيه، فيضيء أكثر. وإذا وصلنا قطبي المولّد مباشرة بسلك، تكون شدة التيار كبيرة جداً، وقد يتلف المولّد.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const C = new Circuit();
    const bat = C.add(battery('E', { cells: 2 }), [0.02, -0.075]);
    const sw = C.add(switchPart('S'), [-0.11, -0.075]);
    const L1 = C.add(lampPart('L1'), [-0.07, 0.055]);
    const L2 = C.add(lampPart('L2'), [0.07, 0.055]);
    group.add(C.group);
    for (const [p, txt, x, z] of [[bat, 'المولّد', 0.02, -0.11], [sw, 'القاطعة S', -0.11, -0.105], [L1, 'المصباح \u2066L₁\u2069', -0.07, 0.09], [L2, 'المصباح \u2066L₂\u2069', 0.07, 0.09]]) tag(txt, 'pill').loc(group, x, 0.005, z);
    void L1; void L2;

    let W = null;
    const S = { seen: new Set() };
    const lit = (L) => L.screwed && !L.broken && (L.brightness || 0) > 0.05;

    const judge = (circuit, ev = {}) => {
      if (!W) return;
      if (ev.msg) return W.status(ev.msg);
      const f = nets(circuit);
      const l1 = lit(L1), l2 = lit(L2);
      const shortBat = bat.short;
      const l1Shorted = f('L1.a') === f('L1.b') && (l2 || shortBat);
      const l2Shorted = f('L2.a') === f('L2.b') && (l1 || shortBat);
      W.out.set('s', sw.closed ? 'مغلقة' : 'مفتوحة');
      W.out.set('l', [l1 ? '\u2066L₁\u2069 مضيء' : '\u2066L₁\u2069 غير مضيء', l2 ? '\u2066L₂\u2069 مضيء' : '\u2066L₂\u2069 غير مضيء'].join('، '));
      W.out.set('i', Math.abs(bat.I || 0), 2);
      if (shortBat) {
        S.seen.add('short');
        W.goal.done('short');
        return W.status('<b>حدث قِصَر في المولّد!</b> شدة التيار كبيرة جداً (نحو \u2066' + Math.abs(bat.I).toFixed(1) + ' A\u2069)، والبطارية تسخن، والسلك يحمرّ؛ وهذا غير مسموح. انقر فوراً على ذلك السلك لتنزعه!');
      }
      if (l1 || l2) {
        W.goal.done('lit');
        if (l1 && l2) { S.seen.add('both'); W.goal.done('both'); }
        if ((l1Shorted && !l1 && l2) || (l2Shorted && !l2 && l1)) { W.goal.done('lampShort'); return W.status(`وصل السلك طرفي ${l1Shorted ? '⁦L₁⁩' : '⁦L₂⁩'}: فمرّ التيار في هذا السلك <b>متجاوزاً</b> المصباح، فانطفأ؛ وازداد التوتر بين طرفي المصباح الآخر، فأضاء أكثر؛ لقد <b>قُصِر</b> هذا المصباح.`); }
        return W.status(l1 && l2 ? 'أضاء المصباحان كلاهما. الآن صِل بسلك طرفي أحد المصباحين وجرّب.' : '<b>دارة مغلقة</b>: يخرج التيار من القطب الموجب للمولّد، ويمر في القاطعة والمصباح ويعود إلى القطب السالب، فيضيء المصباح. افتح القاطعة الآن وانظر.');
      }
      if (S.everLit && !sw.closed) { W.goal.done('open'); return W.status('القاطعة مفتوحة: انقطعت الدارة عند القاطعة، فلا يمر تيار؛ هذه <b>دارة مفتوحة</b>، والمصباح لا يضيء.'); }
      if (!circuit.wires.length) return W.status('اضغط على مربط علبة البطارية واسحبه إلى مربط القاطعة، فيُوصل سلك.');
      return W.status(sw.closed ? 'المصباح لم يضئ بعد: تحقق هل تبدأ الدارة من القطب الموجب، وتمر بالقاطعة والمصباح، وتعود إلى القطب السالب.' : 'القاطعة مفتوحة. انقر عليها لتغلقها.');
    };

    const bench = new Bench(C, group, { unscrew: false, onChange: (c, ev) => { if ([L1, L2].some(lit)) S.everLit = true; judge(c, ev); } });

    // 示范接法（课本图15.2-7：电源—开关—灯）
    const demo = () => {
      C.clearWires().wire('E.+', 'S.b').wire('S.a', 'L1.a').wire('L1.b', 'E.-');
      sw.closed = true; C.solve(); S.everLit = true; judge(C);
    };

    return {
      group,
      size: { w: 0.34, d: 0.26, h: 0.08 },
      view: { elev: 42, azim: 0, lookY: 0.3, margin: 1.0 },
      pointer: bench.pointer(),
      mount(ui) {
        const out = readout([{ key: 's', label: 'القاطعة' }, { key: 'i', label: 'شدة التيار في الدارة', unit: 'A' }, { key: 'l', label: 'المصباح', span: true }]);
        const btn = buttons([{ text: 'اعرض طريقة توصيل نموذجية', ghost: true, onClick: demo }, { text: 'انزع كل الأسلاك', ghost: true, onClick: () => { C.clearWires(); C.solve(); judge(C); } }]);
        ui.controls.append(note('<b>وصل سلك</b>: اضغط على مربط، واسحبه إلى مربط آخر وأفلته. <b>نزع سلك</b>: انقر على السلك. <b>القاطعة</b>: انقر عليها.'), out.el, btn.el);
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['lit', 'صِل دارة مغلقة، ليضيء المصباح'], ['open', 'افتح القاطعة، وشاهد الدارة المفتوحة'], ['both', 'اجعل المصباحين كليهما يضيئان'], ['lampShort', 'اقصُر أحد المصباحين بسلك'], ['short', 'جرّب: ماذا يحدث إذا وصلنا قطبي المولّد مباشرة']]) };
        judge(C);
      },
      update(dt) { C.update(dt); bench.update(dt); },
      debug: { demo, C },
    };
  },
};
