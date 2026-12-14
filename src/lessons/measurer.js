// 图17.3-2 用电流表和电压表测量电阻（伏安法）。桌上的器材没有连，学生按电路图自己连：
// 待测电阻、电流表串联，电压表并在待测电阻两端，滑动变阻器“一上一下”串联进来改变电压。多测几组，算出电阻再求平均值。
// 想想做做：把电阻器换成小灯泡——算出来的电阻随电压升高而变大（灯丝温度升高，电阻变大），这时求平均值没有意义。
import * as THREE from 'three';
import { seg, slider, buttons, goals, note, table, chart } from './kit/ui.js';
import { Circuit, battery, switchPart, meterPart, resistorPart, rheostatPart, lampPart } from './kit/circuit.js';
import { Bench, nets } from './kit/bench.js';

const RX = 8;     // 待测电阻的阻值（学生不知道）

export default {
  id: 'measurer',
  fig: 'الصف التاسع · التجربة 11',
  title: 'قياس المقاومة بمقياس الشدة ومقياس التوتر',
  stampText: 'قياس',
  predict: {
    q: 'نقيس بالطريقة نفسها مقاومة <b>مصباح صغير</b>: كلما ارتفع التوتر ازدادت إضاءة المصباح.<br>المقاومة التي نحسبها في كل مرة…',
    hint: 'الكهرباء والمغناطيسية · قياس المقاومة الكهربائية',
    options: ['متقاربة كلها، والفرق مجرد خطأ', 'كلما ارتفع التوتر كانت المقاومة المحسوبة أكبر', 'كلما ارتفع التوتر كانت المقاومة المحسوبة أصغر'],
    answer: 1,
  },
  conclusion: {
    crops: [{ page: 107, rect: [62, 280, 360, 344] }, { page: 107, rect: [62, 498, 360, 572] }],   // 课本第 101 页
    quote: 'يمكن قياس مقاومة الناقل بطريقة غير مباشرة، بقياس التوتر بين طرفيه وشدة التيار المارّ فيه؛ وتُسمّى هذه الطريقة أحياناً طريقة الفولتمتر والأمبيرمتر. ولإنقاص الخطأ نغيّر في القياس الفعلي التوتر بين طرفي الناقل، ونقيس التوتر والشدة عدة مرات، ونحسب المقاومة في كل مرة، ثم نأخذ متوسطها.',
    formula: '<i>R</i> = <i>U</i> / <i>I</i>',
    why: 'مقاومة الناقل الأومي لا تتغير تقريباً مع التوتر، والقيم المحسوبة في المرات المختلفة تختلف قليلاً بسبب أخطاء القراءة فقط، وأخذ المتوسط يُنقص الخطأ. أما المصباح الصغير فمختلف: كلما ارتفع التوتر ازدادت حرارة السلك المتوهج وكبرت مقاومته؛ وهذا ليس خطأً، بل تغيّر مقاومة السلك مع درجة الحرارة، لذا لا يجوز أخذ المتوسط مقاومةً للمصباح. وقبل إغلاق القاطعة توضع زالقة المقاومة المتغيرة في موضع أكبر مقاومة، لتكون الشدة أصغر ما يمكن عند بدء القياس.',
    src: 'المنهاج: الصف التاسع · الكهرباء والمغناطيسية · التجربة 11 — نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    let C, bench, A, V, P, X, sw;
    const S = { dut: 'R', rows: { R: [], L: [] } };
    let W = null;
    const tags = [];

    const build = (keep) => {
      const wires = keep && C ? C.wires.map((w) => [w.a, w.b]) : [];
      const closed = sw?.closed || false, pos = P?.pos ?? 1;
      if (C) { group.remove(C.group); C.dispose(); }
      for (const t of tags.splice(0)) t.remove();
      C = new Circuit();
      C.add(battery('E', { cells: 2, r: 0.1 }), [-0.03, -0.115]);
      sw = C.add(switchPart('S', { closed }), [-0.17, -0.04]);
      A = C.add(meterPart('A', { type: 'A' }), [0.15, -0.055]);
      V = C.add(meterPart('V', { type: 'V' }), [0.0, -0.005]);
      P = C.add(rheostatPart('P', { Rmax: 20, pos }), [-0.1, 0.1]);
      X = C.add(S.dut === 'R' ? resistorPart('X', { R: RX }) : lampPart('X'), [0.1, 0.1]);
      A.group.scale.setScalar(0.85); V.group.scale.setScalar(0.85);
      group.add(C.group);
      for (const [a, b] of wires) C.wire(a, b);
      C.solve();
      bench = new Bench(C, group, { onChange: (c, ev) => { W?.slider.set(Math.round(P.pos * 100)); judge(ev); }, unscrew: false });
      for (const [txt, x, z] of [[S.dut === 'R' ? 'المقاومة المجهولة \u2066Rₓ\u2069' : 'مصباح صغير (\u20662.5 V\u2069)', 0.1, 0.138], ['المقاومة المتغيرة', -0.1, 0.135], ['المولّد', -0.03, -0.145], ['القاطعة', -0.17, -0.07]]) tags.push(tag(txt, 'pill').loc(group, x, 0.005, z));
      judge();
    };

    // 电路连对了没有
    const check = () => {
      const f = nets(C);
      const iA = Math.abs(A.value || 0), iX = Math.abs(X.I || 0);
      const vEnds = ['3', '15'].filter((t) => C.wires.some((w) => w.a === `V.${t}` || w.b === `V.${t}`));
      const vOn = vEnds.length === 1 && [f('V.-'), f(`V.${vEnds[0]}`)].sort().join() === [f('X.a'), f('X.b')].sort().join();
      const pEnds = ['A', 'B', 'C', 'D'].filter((k) => C.wires.some((w) => w.a === `P.${k}` || w.b === `P.${k}`));
      const updown = pEnds.filter((k) => k < 'C').length === 1 && pEnds.some((k) => k >= 'C');
      const pI = Math.max(Math.abs(P.Iap || 0), Math.abs(P.Ipb || 0));
      if (!sw.closed) return { k: 'open' };
      if (iA > 1) return { k: 'bad', msg: 'انحرف مؤشر مقياس الشدة إلى نهاية التدريجة دفعة واحدة؛ ربما وُصل مقياس الشدة مباشرة بين طرفي المولّد، أو على التفرع مع العنصر المقيس. افتح القاطعة فوراً وتحقّق.' };
      if (iA < 0.005 && Math.abs(V.value || 0) > 2) return { k: 'bad', msg: 'مقياس الشدة لا يكاد يُظهر قراءة، ومقياس التوتر يقرأ قرابة توتر المولّد: مقياس التوتر موصول <b>على التسلسل</b> في الدارة. يجب أن يوصل مقياس التوتر <b>على التفرع</b> مع العنصر المقيس.' };
      if (iA < 0.005) return { k: 'none' };
      if (Math.abs(iA - iX) > 0.005) return { k: 'bad', msg: 'مقياس الشدة لا يقيس الشدة المارّة في العنصر المقيس: يجب أن يوصل مقياس الشدة <b>على التسلسل</b> مع العنصر المقيس.' };
      if (!vOn) return { k: 'bad', msg: 'يجب أن يوصل مقياس التوتر على التفرع بين طرفي <b>العنصر المقيس</b> (أحد طرفيه على «−» والآخر على «3»).' };
      if (A.reverse || V.reverse) return { k: 'bad', msg: 'انحرف مؤشر أحد المقياسين بالاتجاه المعاكس: يجب أن يدخل التيار من المربط «+» ويخرج من المربط «−».' };
      if (pI < 0.005 || !updown) return { k: 'nor', msg: pI < 0.005 ? 'المقاومة المتغيرة غير موصولة في الدارة، فلا يمكن تغيير التوتر بين طرفي العنصر المقيس. صِلها على التسلسل بمربط علوي وآخر سفلي.' : 'توصل المقاومة المتغيرة بمربط علوي وآخر سفلي، حتى تغيّر الزالقة المقاومة.' };
      return { k: 'ok' };
    };
    const reading = () => ({ u: Math.round(Math.abs(V.value || 0) * 10) / 10, i: Math.round(Math.abs(A.value || 0) / 0.02) * 0.02 });

    const judge = (ev = {}) => {
      if (!W || !A) return;
      if (ev.msg) return W.status(ev.msg);
      const c = check();
      const { u, i } = reading();
      if (S.ask && (c.k !== 'ok' || S.ask.u !== u || S.ask.i !== i)) {
        W.drop();
        return W.status('تغيّرت الدارة، فأُلغيت القراءات السابقة. تحقّق من الدارة وسجّل من جديد.');
      }
      if (ev.toggled === 'S' && sw.closed && c.k === 'ok') {
        const pEnd = ['A', 'B'].find((k) => C.wires.some((w) => w.a === `P.${k}` || w.b === `P.${k}`));
        const rIn = pEnd === 'A' ? P.pos : 1 - P.pos;
        if (rIn > 0.85) W.goal.done('safe');
        else return W.status('الدارة صحيحة. لكن <b>قبل</b> إغلاق القاطعة يجب أن تحرّك الزالقة إلى موضع أكبر مقاومة، لتكون الشدة أصغر ما يمكن عند بدء القياس. افتح القاطعة، وحرّك الزالقة، ثم أغلقها مرة أخرى.');
      }
      if (c.k === 'open') return W.status(C.wires.length < 5 ? 'صِل الدارة كما في المخطط: اضغط على مربط واسحب إلى مربط آخر. انقر «طريقة توصيل نموذجية» لترى إحدى طرق التوصيل.' : 'القاطعة مفتوحة. قبل إغلاقها ضع الزالقة في موضع أكبر مقاومة.');
      if (c.k === 'none') return W.status('لا يمر تيار في الدارة: تحقّق هل الدارة مفتوحة.');
      if (c.msg) return W.status(c.msg);
      W.goal.done('wire');
      if (!S.ask) W.status('أظهر المقياسان قراءات. اقرأ المقياسين وانقر «سجّل هذه القراءات»؛ ثم حرّك الزالقة وقِس عدة مجموعات.');
    };

    let redraw = () => {};
    const record = () => {
      const c = check();
      if (c.k !== 'ok') return W.status(c.msg || 'صِل الدارة أولاً وأغلق القاطعة، حتى ينحرف المقياسان انحرافاً طبيعياً.');
      const { u, i } = reading();
      const list = S.rows[S.dut];
      if (list.some((r) => Math.abs(r.u - u) < 0.05)) return W.status('قِست هذا التوتر من قبل؛ حرّك الزالقة واختر توتراً آخر.');
      // 学生自己读两个电表，再自己算 R = U / I
      S.ask = { u, i };
      const at = (m) => group.worldToLocal(m.group.getWorldPosition(new THREE.Vector3())).toArray();
      look(at(V), [0, 1, 0.35], 0.12, () => back());
      W.ask('اقرأ <b>مقياس التوتر</b> (المربط «3»، كل قسم صغير \u20660.1 V\u2069): \u2066<i>U</i> = ?\u2069', [u, u + 0.1, u * 5].map((x) => `${x.toFixed(1)} V`), `${u.toFixed(1)} V`, 'انظر إلى مؤشر مقياس التوتر مرة أخرى: في مجال \u20663 V\u2069 نقرأ الصف السفلي من التدريجات، وكل قسم صغير \u20660.1 V\u2069.', () => {
        look(at(A), [0, 1, 0.35], 0.12, () => back());
        W.ask('ثم اقرأ <b>مقياس الشدة</b> (المربط «0.6»، كل قسم صغير \u20660.02 A\u2069): \u2066<i>I</i> = ?\u2069', [i, i + 0.02, i * 5].map((x) => `${x.toFixed(2)} A`), `${i.toFixed(2)} A`, 'في مجال \u20660.6 A\u2069 نقرأ الصف السفلي من التدريجات، وكل قسم صغير \u20660.02 A\u2069.', () => {
          back();
          const R = u / i;
          W.ask(`\u2066<i>U</i> = ${u.toFixed(1)} V\u2069، \u2066<i>I</i> = ${i.toFixed(2)} A\u2069. احسب: \u2066<i>R</i> = ?\u2069`, [R, i / u, u * i].map((x) => `${x.toFixed(x < 1 ? 2 : 1)} Ω`), `${R.toFixed(R < 1 ? 2 : 1)} Ω`, 'طريقة الفولتمتر والأمبيرمتر: \u2066R = U ÷ I\u2069.', () => { S.ask = null; save(u, i); });
        });
      });
    };
    const save = (u, i) => {
      const list = S.rows[S.dut];
      list.push({ u, i, r: u / i });
      list.sort((a, b) => a.u - b.u);
      redraw();
      const spread = list[list.length - 1].u - list[0].u;
      if (S.dut === 'R') {
        if (list.length < 3) return W.status(`سُجّلت المجموعة ${list.length}. حرّك الزالقة وقِس عند توتر آخر.`);
        // 电阻器：学生自己求平均值
        const avg = list.reduce((s, r) => s + r.r, 0) / list.length;
        const f = (x) => `${x.toFixed(1)} Ω`;
        W.ask(`قِست الناقل الأومي ${list.length} مرات. انظر إلى العمود الأخير في الجدول واحسب المتوسط: \u2066<i>R</i> ≈ ?\u2069`, [avg, list[list.length - 1].r === avg ? avg + 1 : list[list.length - 1].r, avg * list.length].map(f), f(avg), `اجمع قيم R المحسوبة في كل المجموعات، ثم اقسم المجموع على ${list.length}.`, () => {
          W.goal.done('rx'); S.avgOK = true; redraw();
          W.status(`صحيح: المتوسط \u2066<i>R</i> ≈ ${avg.toFixed(1)} Ω\u2069. القيم المحسوبة تختلف قليلاً في كل مرة بسبب خطأ القراءة؛ وتكرار القياس وأخذ المتوسط يُنقصان الخطأ.`);
        });
      } else {
        if (list.length < 3 || spread < 1) return W.status(list.length < 3 ? `سُجّلت المجموعة ${list.length}. قِس مجموعات أخرى، من الإضاءة الخافتة إلى الساطعة.` : 'باعِد بين قيم التوتر أكثر (من مصباح خافت جداً إلى إضاءة طبيعية).');
        W.ask('قِست المصباح الصغير عدة مرات. قارن في الجدول: كلما ارتفع التوتر (وازدادت الإضاءة) كانت المقاومة المحسوبة…', ['أكبر', 'أصغر', 'ثابتة تقريباً'], 'أكبر', 'انظر إلى العمود الأخير في الجدول من الأعلى إلى الأسفل (التوتر من المنخفض إلى المرتفع): هل تكبر القيم أم تصغر؟', () => {
          W.goal.done('lamp');
          W.status('صحيح: كلما ارتفع التوتر ازدادت حرارة السلك المتوهج، و<b>كبرت مقاومة السلك</b>. هذا ليس خطأً، لذا لا يجوز أخذ المتوسط مقاومةً للمصباح الصغير.');
        });
      }
    };

    return {
      group,
      size: { w: 0.42, d: 0.29, h: 0.09 },
      view: { elev: 48, azim: 0, lookY: 0.25, margin: 1.0 },
      pointer: { down: (r, e) => bench.pointer().down(r, e), move: (r, e) => bench.pointer().move(r, e), up: (r, e) => bench.pointer().up(r, e) },
      mount(ui) {
        const dut = seg('العنصر المقيس', ['الناقل الأومي \u2066Rₓ\u2069', 'المصباح الصغير'], (_, k) => { W.drop(); S.dut = k ? 'L' : 'R'; build(true); redraw(); });
        const sl = slider('موضع الزالقة (يمكنك سحب الزالقة مباشرة)', { min: 0, max: 100, value: 100, fmt: (v) => (v <= 2 ? 'الطرف A' : v >= 98 ? 'الطرف B' : `${v}% من الطرف A`), onInput: (v) => { P.setPos(v / 100); judge(); } });
        const rec = buttons([{ text: 'سجّل هذه القراءات', onClick: record }]);
        const demo = () => {
          C.clearWires().wire('E.+', 'A.0.6').wire('A.-', 'X.b').wire('X.a', 'P.C').wire('P.A', 'S.b').wire('S.a', 'E.-').wire('V.3', 'X.b').wire('V.-', 'X.a');
          sw.closed = false; P.setPos(1); sl.set(100); C.solve(); judge();
          W.status('الدارة موصولة كما في المخطط، والزالقة في الطرف B (أكبر مقاومة). انقر على القاطعة لإغلاق الدارة، ثم حرّك الزالقة وقِس عدة مجموعات.');
        };
        const tb = { R: table(['الرقم', 'U/V', 'I/A', 'R = U/I /Ω']), L: table(['الرقم', 'U/V', 'I/A', 'R = U/I /Ω', 'الإضاءة']) };
        const avgEl = note('');
        const ch = chart({ x: { label: 'U/V', min: 0, max: 3 }, y: { label: 'I/A', min: 0, max: 0.4 }, series: [{ color: '#1f6fb8', points: [], dots: true }, { color: '#d98a1c', points: [], dots: true }], legend: '<span style="color:#1f6fb8">●</span> الناقل الأومي　<span style="color:#d98a1c">●</span> المصباح الصغير' });
        redraw = () => {
          for (const k of ['R', 'L']) {
            tb[k].clear();
            S.rows[k].forEach((r, j) => tb[k].add([String(j + 1), r.u.toFixed(1), r.i.toFixed(2), r.r.toFixed(1), ...(k === 'L' ? [r.u > 2.2 ? 'ساطعة نسبياً' : r.u > 1.2 ? 'خافتة نسبياً' : 'خافتة جداً'] : [])], { highlight: false }));
          }
          const l = S.rows.R;
          avgEl.innerHTML = S.avgOK && l.length >= 2 ? `متوسط مقاومة الناقل الأومي \u2066R ≈ (${l.map((r) => r.r.toFixed(1)).join(' + ')}) ÷ ${l.length} ≈ <b>${(l.reduce((s, r) => s + r.r, 0) / l.length).toFixed(1)} Ω</b>\u2069` : '';
          ch.series[0].points = l.map((r) => [r.u, r.i]); ch.series[0].line = l.length > 1;
          ch.series[1].points = S.rows.L.map((r) => [r.u, r.i]); ch.series[1].line = S.rows.L.length > 1;
          ch.draw();
        };
        ui.controls.append(note('<b>لوصل سلك</b>: اضغط على مربط واسحب إلى مربط آخر؛ <b>لإزالة سلك</b>: انقر عليه. استعمل المربط «3» في مقياس التوتر، والمربط «0.6» في مقياس الشدة.'), dut.el, sl.el, rec.el,
          buttons([{ text: 'طريقة توصيل نموذجية', ghost: true, onClick: demo }, { text: 'إزالة كل الأسلاك', ghost: true, onClick: () => { C.clearWires(); C.solve(); judge(); } }]).el);
        ui.data.append(note('<b>الناقل الأومي</b>'), tb.R.el, avgEl, note('<b>المصباح الصغير</b>'), tb.L.el, ch.el);
        const qb = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        qb.el.hidden = true;
        ui.controls.append(qb.el);
        W = { ask: (q, opts, right, hint, ok) => {
          const sh = [...new Set(opts)].sort(() => Math.random() - 0.5);
          qb.btns.forEach((b, j) => { b.hidden = j >= sh.length; if (b.hidden) return; b.innerHTML = sh[j]; b.onclick = () => { if (sh[j] !== right) return ui.status(hint); qb.el.hidden = true; ok(); }; });
          qb.el.hidden = false; ui.status(q);
        }, drop: () => { S.ask = null; if (!qb.el.hidden) { qb.el.hidden = true; back(); } }, slider: sl, status: (m) => ui.status(m), goal: goals(ui, [['wire', 'صِل الدارة كما في المخطط'], ['safe', 'قبل إغلاق القاطعة، ضع الزالقة في موضع أكبر مقاومة'], ['rx', 'قِس الناقل الأومي: 3 مجموعات على الأقل، واحسب المتوسط'], ['lamp', 'بدّله بالمصباح الصغير: قِس 3 مجموعات أو أكثر من الخافت إلى الساطع']]) };
        build();
      },
      update(dt) { C?.update(dt); bench?.update(dt); },
      debug: { get C() { return C; }, record, set: (p) => { P.setPos(p); judge(); } },
    };
  },
};
