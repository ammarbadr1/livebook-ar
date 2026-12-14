// 图15.3-1 / 15.3-2 两个小灯泡的串联和并联；图15.3-3 / 15.3-4 开关的控制作用。
// 桌上：电池盒、干路开关 S、两个支路开关 S₁ S₂、两个小灯泡。学生自己连。点小灯泡可以拧下 / 拧上。
import * as THREE from 'three';
import { readout, buttons, goals, note } from './kit/ui.js';
import { Circuit, battery, switchPart, lampPart } from './kit/circuit.js';
import { Bench, voltageOf } from './kit/bench.js';

export default {
  id: 'seriesparallel',
  fig: '',
  title: 'الوصل على التسلسل والوصل على التفرع',
  stampText: 'استقصاء',
  predict: {
    q: 'مصباحان صغيران <b>على التسلسل</b>، وكلاهما مضيء.<br>إذا فككنا أحدهما، ماذا يحدث للآخر؟',
    hint: 'الكهرباء · ربط المصابيح على التسلسل وعلى التفرع',
    options: ['يبقى مضيئاً', 'ينطفئ أيضاً', 'يضيء أكثر'],
    answer: 1,
  },
  conclusion: {
    page: 57, rect: [62, 555, 362, 640],     // 课本第 51 页：实验结果表明……
    quote: 'في الدارة على التسلسل تتحكم القاطعة في جميع الأجهزة، وتغيير موضعها لا يؤثر في تحكمها بالأجهزة؛ وفي الدارة على التفرع تتحكم القاطعة في الفرع الرئيسي بجميع الأجهزة، أما قاطعة الفرع فتتحكم فقط بأجهزة الفرع الذي توجد فيه.',
    why: 'في الدارة على التسلسل يوجد مسار واحد فقط للتيار: إذا فككنا مصباحاً انقطعت الدارة، وانطفأ المصباح الآخر. أما في الدارة على التفرع فكل مصباح في فرع مستقل: إذا فككنا أحدهما بقي التيار يمر في الفرع الآخر، وبقي المصباح الآخر مضيئاً. ومعظم المصابيح والتلفاز والحاسوب في البيت موصولة على التفرع.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag }) {
    const group = new THREE.Group();
    const C = new Circuit();
    // 摆法照课本图15.3-4：上面一排干路（开关 S、电源），下面两条支路上下排（S₁→L₁、S₂→L₂）。
    // 以前四样排成一排，连并联要拉一根绕一大圈的线（反馈 2026-11-15：连并联很不顺手，初学者不直观）
    const bat = C.add(battery('E', { cells: 2 }), [0.07, -0.088]);
    const S = C.add(switchPart('S'), [-0.075, -0.088]);
    const S1 = C.add(switchPart('S1'), [-0.075, 0.002]);
    const L1 = C.add(lampPart('L1'), [0.07, 0.002]);
    const S2 = C.add(switchPart('S2'), [-0.075, 0.09]);
    const L2 = C.add(lampPart('L2'), [0.07, 0.09]);
    group.add(C.group);
    for (const [txt, x, z] of [['المولّد', 0.07, -0.118], ['القاطعة S', -0.075, -0.116], ['القاطعة \u2066S₁\u2069', -0.075, 0.03], ['L₁', 0.07, 0.036], ['القاطعة \u2066S₂\u2069', -0.075, 0.118], ['L₂', 0.07, 0.124]]) tag(txt, 'pill').loc(group, x, 0.005, z);
    void bat;

    let W = null;
    const seen = new Set();
    const lit = (L) => L.screwed && !L.broken && (L.brightness || 0) > 0.04;
    // 判断两个灯是串联还是并联（都要在电路里、都亮着时才判断）
    const kind = () => {
      if (!lit(L1) || !lit(L2)) return null;
      const u1 = voltageOf(C, 'L1'), u2 = voltageOf(C, 'L2'), U = Math.abs(bat.U || 0);
      if (u1 > 0.8 * U && u2 > 0.8 * U) return 'parallel';           // 每个灯两端都是电源电压
      if (Math.abs(u1 + u2 - U) < 0.08 * U) return 'series';          // 两个灯分电源电压
      return null;
    };
    let mode = null;          // 最近一次确认的连接方式

    const judge = (circuit, ev = {}) => {
      if (!W) return;
      if (ev.msg) return W.status(ev.msg);
      W.out.set('l', [lit(L1) ? '\u2066L₁\u2069 مضيء' : L1.screwed ? '\u2066L₁\u2069 غير مضيء' : '\u2066L₁\u2069 مفكوك', lit(L2) ? '\u2066L₂\u2069 مضيء' : L2.screwed ? '\u2066L₂\u2069 غير مضيء' : '\u2066L₂\u2069 مفكوك'].join('، '));
      W.out.set('s', [S, S1, S2].map((x) => `${x.name.replace('1', '₁').replace('2', '₂')}${x.closed ? 'مغلقة' : 'مفتوحة'}`).join(' '));
      // 连接方式要两个灯都亮着才确认；改了接线（连、拆导线），之前确认的就作废，等重新亮起来再说——
      // 以前只在确认时写、从不清掉：拆光导线、连成没接电源的一圈，还一直显示“并联”（反馈 2026-11-15 的截图）
      const k = kind();
      if (k) mode = k;
      else if (ev.added || ev.removed) mode = null;
      W.out.set('k', mode === 'series' ? 'على التسلسل' : mode === 'parallel' ? 'على التفرع' : '—');
      if (bat.short) return W.status('<b>حدث قِصَر في المولّد!</b> انزع ذلك السلك فوراً.');
      if (k === 'series') { W.goal.done('series'); return W.status('المصباحان <b>على التسلسل</b>: للتيار مسار واحد فقط، يمر في \u2066L₁\u2069 ثم في \u2066L₂\u2069. جرّب فك أحد المصباحين (انقر على المصباح)، ثم جرّب فتح القاطعة في مواضع مختلفة.'); }
      if (k === 'parallel') { W.goal.done('parallel'); return W.status('المصباحان <b>على التفرع</b>: طرفا المصباحين موصولان معاً، فيتفرع التيار إلى فرعين. جرّب فك أحد المصباحين، ثم جرّب فتح قاطعة أحد الفرعين فقط.'); }
      // 拧下 / 断开开关之后看到的现象
      if (ev.unscrewed && mode) {
        const other = ev.unscrewed === 'L1' ? L2 : L1, gone = ev.unscrewed === 'L1' ? L1 : L2;
        if (!gone.screwed) {
          if (mode === 'series' && !lit(other)) { W.goal.done('s-unscrew'); return W.status('عند الوصل على التسلسل، إذا فككنا مصباحاً انقطعت الدارة؛ و<b>انطفأ</b> المصباح الآخر <b>أيضاً</b>.'); }
          if (mode === 'parallel' && lit(other)) { W.goal.done('p-unscrew'); return W.status('عند الوصل على التفرع، إذا فككنا مصباحاً بقي الفرع الآخر مغلقاً؛ و<b>بقي</b> المصباح الآخر <b>مضيئاً</b>.'); }
        }
      }
      if (ev.toggled && mode === 'parallel' && !circuit.get(ev.toggled).closed) {
        if ((ev.toggled === 'S1' && !lit(L1) && lit(L2)) || (ev.toggled === 'S2' && !lit(L2) && lit(L1))) { W.goal.done('branch'); return W.status('فُتحت <b>قاطعة الفرع</b>: انطفأ مصباح فرعها فقط، وبقي المصباح الآخر مضيئاً؛ فقاطعة الفرع تتحكم فقط بالفرع الذي توجد فيه.'); }
        if (ev.toggled === 'S' && !lit(L1) && !lit(L2)) { W.goal.done('main'); return W.status('فُتحت <b>قاطعة الفرع الرئيسي</b> S: انطفأ المصباحان كلاهما؛ فقاطعة الفرع الرئيسي تتحكم بجميع الأجهزة.'); }
      }
      if (ev.toggled && mode === 'series' && !circuit.get(ev.toggled).closed && !lit(L1) && !lit(L2)) { seen.add(ev.toggled); return W.status(`في الدارة على التسلسل، فُتحت القاطعة ${ev.toggled}، فانطفأ المصباحان كلاهما. ${seen.size < 2 ? 'ضع القاطعة في موضع آخر على التسلسل في الدارة، وجرّب مرة أخرى.' : 'أينما وُضعت القاطعة، فإنها تتحكم بجميع الأجهزة.'}`); }
      return W.status('التوصيل: اضغط على مربط واسحبه إلى مربط آخر. اجعل المصباحين يضيئان معاً أولاً (على التسلسل أو على التفرع).');
    };

    const bench = new Bench(C, group, { onChange: judge, maxWires: 12 });
    const demo = (k) => {
      C.clearWires();
      for (const x of [S, S1, S2]) x.closed = true;
      // 串联：S → 电源 → L₁ → L₂ → S₂ → 沿左边回到 S（一条路，两个开关都在这条路上）；并联：照图15.3-4，左边、右边各连成一条竖线，两条支路并在中间
      if (k === 'series') C.wire('S.b', 'E.-').wire('E.+', 'L1.b').wire('L1.a', 'L2.b').wire('L2.a', 'S2.b').wire('S2.a', 'S.a', { points: [[-0.128, 0.012, 0.1], [-0.128, 0.012, -0.08]] });
      else C.wire('S.b', 'E.-').wire('S.a', 'S1.a').wire('S1.a', 'S2.a').wire('S1.b', 'L1.a').wire('S2.b', 'L2.a').wire('E.+', 'L1.b').wire('L1.b', 'L2.b');
      L1.screwed = L2.screwed = true;
      C.solve(); judge(C);
    };

    return {
      group,
      size: { w: 0.36, d: 0.26, h: 0.08 },
      view: { elev: 44, azim: 0, lookY: 0.3, margin: 1.0 },
      pointer: bench.pointer(),
      mount(ui) {
        const out = readout([{ key: 'k', label: 'طريقة الوصل' }, { key: 's', label: 'القاطعة' }, { key: 'l', label: 'المصباح', span: true }]);
        const btn = buttons([{ text: 'نموذج: على التسلسل', ghost: true, onClick: () => demo('series') }, { text: 'نموذج: على التفرع', ghost: true, onClick: () => demo('parallel') }, { text: 'انزع كل الأسلاك', ghost: true, onClick: () => { C.clearWires(); C.solve(); mode = null; judge(C); } }]);
        ui.controls.append(note('<b>وصل سلك</b>: اضغط على مربط واسحبه إلى مربط آخر. <b>نزع سلك</b>: انقر على السلك. انقر على القاطعة لتغلقها أو تفتحها؛ و<b>انقر على المصباح لتفكه أو تركّبه</b>.'), out.el, btn.el);
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['series', 'صِل المصباحين على التسلسل'], ['s-unscrew', 'فُكّ مصباحاً في الوصل على التسلسل'], ['parallel', 'صِل المصباحين على التفرع (قاطعة في الفرع الرئيسي، وقاطعة في كل فرع)'], ['p-unscrew', 'فُكّ مصباحاً في الوصل على التفرع'], ['branch', 'في الوصل على التفرع افتح قاطعة فرع واحد فقط'], ['main', 'في الوصل على التفرع افتح قاطعة الفرع الرئيسي']]) };
        judge(C);
      },
      update(dt) { C.update(dt); bench.update(dt); },
      debug: { demo, C },
    };
  },
};
