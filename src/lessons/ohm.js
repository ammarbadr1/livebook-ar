// 图17.1-1 探究电流与电压、电阻的关系。定值电阻 R、滑动变阻器、电流表串联；电压表并在 R 两端。
// ① 电阻一定：移动滑片改变 R 两端的电压，记几组 U、I，描 I–U 图像。
// ② 电压一定：换不同阻值的定值电阻，每次都要调滑片让电压表示数回到同一个值，再记电流。忘了调就记，会被指出来。
import * as THREE from 'three';
import { seg, slider, buttons, goals, note, table, chart } from './kit/ui.js';
import { Circuit, battery, switchPart, meterPart, resistorPart, rheostatPart } from './kit/circuit.js';
import { Bench, nets } from './kit/bench.js';

const RS = [5, 10, 15, 20, 25];
const COLORS = ['#1f6fb8', '#d9483b', '#2e8b57', '#a0522d', '#7b4bb3'];

export default {
  id: 'ohm',
  fig: 'الصف التاسع · التجربة 12',
  title: 'العلاقة بين شدة التيار والتوتر والمقاومة',
  stampText: 'استقصاء',
  predict: {
    q: 'نُبقي المقاومة الثابتة R دون تغيير، ونرفع التوتر بين طرفيها من 1 فولت إلى 2 فولت.<br>شدة التيار المارّ فيها ستصبح…',
    hint: 'الكهرباء والمغناطيسية · التحقق من قانون أوم',
    options: ['ضعف ما كانت عليه', 'أكبر، لكن أقل من الضعف', 'لا تتغير'],
    answer: 0,
  },
  conclusion: {
    crops: [{ page: 100, rect: [160, 618, 456, 662] }, { page: 101, rect: [62, 577, 360, 621] }],   // 课本第 94、95 页
    quote: 'عندما تكون المقاومة ثابتة، تتناسب شدة التيار المارّ في الناقل طرداً مع التوتر بين طرفيه. وعندما يكون التوتر ثابتاً، تتناسب شدة التيار عكساً مع مقاومة الناقل.',
    formula: '\u2066<i>R</i>\u2069 ثابتة: \u2066<i>I</i> ∝ <i>U</i>\u2069　　\u2066<i>U</i>\u2069 ثابت: \u2066<i>I</i> ∝ 1/<i>R</i>\u2069',
    why: 'عندما تكون المقاومة ثابتة يكون الخط البياني \u2066I–U\u2069 مستقيماً يمر بالمبدأ؛ وكلما كبرت المقاومة صار المستقيم أقل ميلاً (عند التوتر نفسه تكون الشدة أصغر). عند دراسة العلاقة بين الشدة والمقاومة، يجب بعد كل تبديل للمقاومة أن تحرّك الزالقة ليعود مقياس التوتر إلى قيمته السابقة، وهذا هو <b>ضبط المتغيرات</b>: نغيّر المقاومة وحدها ونُبقي التوتر ثابتاً. ودور المقاومة المتغيرة مختلف في التجربتين: في الأولى <b>تغيّر</b> التوتر بين طرفي المقاومة، وفي الثانية <b>تحافظ</b> عليه ثابتاً.',
    src: 'المنهاج: الصف التاسع · الكهرباء والمغناطيسية · التجربة 12 — نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag }) {
    const group = new THREE.Group();
    const C = new Circuit();
    // 课本图17.1-1 的摆法
    C.add(battery('E', { cells: 2, r: 0.1 }), [-0.03, -0.115]);
    const sw = C.add(switchPart('S', { closed: true }), [-0.17, -0.04]);
    const A = C.add(meterPart('A', { type: 'A' }), [0.15, -0.055]);
    const V = C.add(meterPart('V', { type: 'V' }), [0.0, -0.005]);
    const Rh = C.add(rheostatPart('P', { Rmax: 20, pos: 0.6 }), [-0.1, 0.1]);
    const R = C.add(resistorPart('R', { R: 5 }), [0.1, 0.105]);
    A.group.scale.setScalar(0.85); V.group.scale.setScalar(0.85);
    group.add(C.group);
    C.wire('E.+', 'A.0.6').wire('A.-', 'R.b').wire('R.a', 'P.C').wire('P.A', 'S.b').wire('S.a', 'E.-').wire('V.3', 'R.b').wire('V.-', 'R.a');
    const tR = tag('', 'pill').loc(group, 0.1, 0.005, 0.135);
    for (const [txt, x, z] of [['المولّد', -0.03, -0.145], ['القاطعة', -0.17, -0.07], ['المقاومة المتغيرة', -0.1, 0.135]]) tag(txt, 'pill').loc(group, x, 0.005, z);

    let W = null;
    const S = { mode: 0, ri: 0, iu: new Map(), ir: [], U0: null };
    const reading = () => ({ u: Math.round(Math.abs(V.value || 0) * 10) / 10, i: Math.round(Math.abs(A.value || 0) / 0.02) * 0.02 });
    const judge = (circuit, ev = {}) => {
      if (!W) return;
      if (ev.msg) return W.status(ev.msg);
      W.slider.set(Math.round(Rh.pos * 100));
      tR.text(`المقاومة الثابتة \u2066R = ${R.R} Ω\u2069`);
      if (!sw.closed) return W.status('القاطعة مفتوحة.');
      if (A.reverse || V.reverse) return W.status('مؤشر أحد المقياسين انحرف بالاتجاه المعاكس: تحقّق من المربطين الموجب والسالب.');
      const { u, i } = reading();
      if (S.mode === 0) return W.status(`\u2066R = ${R.R} Ω\u2069: مقياس التوتر ${u.toFixed(1)} فولت، مقياس الشدة ${i.toFixed(2)} أمبير. حرّك الزالقة لتغيير التوتر، وسجّل القراءات في كل مرة.`);
      if (S.U0 == null) return W.status(`حرّك الزالقة أولاً واختر توتراً (مثلاً 2.0 فولت)، ثم سجّل الشدة عندما \u2066R = ${R.R} Ω\u2069.`);
      const off = Math.abs(u - S.U0) > 0.05;
      W.status(off ? `قراءة مقياس التوتر ${u.toFixed(1)} فولت وليست ${S.U0.toFixed(1)} فولت؛ فبعد تبديل المقاومة تغيّر التوتر بين طرفي R. <b>حرّك الزالقة</b> ليعود مقياس التوتر إلى ${S.U0.toFixed(1)} فولت.` : `مقياس التوتر ${u.toFixed(1)} فولت كما في السابق. عندما \u2066R = ${R.R} Ω\u2069 تكون الشدة ${i.toFixed(2)} أمبير، يمكنك تسجيلها.`);
    };
    const bench = new Bench(C, group, { onChange: judge, unscrew: false });

    let redraw = () => {};
    const record = () => {
      if (!sw.closed || A.reverse || V.reverse || A.over || V.over) return W.status('في الدارة خلل؛ اجعل المقياسين ينحرفان انحرافاً طبيعياً أولاً.');
      const { u, i } = reading();
      const f = nets(C);
      const vEnds = ['3', '15'].filter(t => C.wires.some(w => w.a === `V.${t}` || w.b === `V.${t}`));
      const vOn = vEnds.length === 1 && [f('V.-'), f(`V.${vEnds[0]}`)].sort().join() === [f('R.a'), f('R.b')].sort().join();
      const pEnds = ['A', 'B', 'C', 'D'].filter(t => C.wires.some(w => w.a === `P.${t}` || w.b === `P.${t}`));
      const pI = Math.max(Math.abs(Rh.Iap || 0), Math.abs(Rh.Ipb || 0));
      if (!Number.isFinite(u) || !Number.isFinite(i) || u <= 0 || i <= 0 || !vOn ||
          Math.abs(Math.abs(A.value) - Math.abs(R.I)) > 0.005 || pI < 0.005 ||
          pEnds.filter(t => t < 'C').length !== 1 || !pEnds.some(t => t >= 'C')) {
        return W.status('الدارة غير مكتملة أو موصولة خطأً، فلا يمكن التسجيل: مقياس الشدة والمقاومة الثابتة والمقاومة المتغيرة تُوصل على التسلسل، ومقياس التوتر يُوصل على التفرع بين طرفي المقاومة الثابتة.');
      }
      if (S.mode === 0) {
        const list = S.iu.get(R.R) || [];
        if (list.some((p) => Math.abs(p[0] - u) < 0.05)) return W.status('سجّلت هذا التوتر من قبل؛ حرّك الزالقة واختر توتراً آخر.');
        list.push([u, i]); list.sort((a, b) => a[0] - b[0]); S.iu.set(R.R, list);
        const spread = list.length ? list[list.length - 1][0] - list[0][0] : 0;
        const full = [...S.iu.values()].filter((l) => l.length >= 5 && l[l.length - 1][0] - l[0][0] >= 1);
        if (full.length >= 1) W.goal.done('iu');
        if ([...S.iu.values()].filter((l) => l.length >= 3).length >= 2) W.goal.done('iu2');
        W.status(`سُجّل: \u2066U = ${u.toFixed(1)} V\u2069، \u2066I = ${i.toFixed(2)} A\u2069 (\u2066U/I ≈ ${(u / i).toFixed(1)}\u2069). ${list.length < 5 ? `سجّل قراءات أخرى (لديك ${list.length} حتى الآن).` : spread < 1 ? 'باعِد بين قيم التوتر أكثر ثم سجّل.' : 'هل تقع النقاط على مستقيم يمر بالمبدأ؟ بدّل المقاومة وكرّر بمجموعة أخرى.'}`);
      } else {
        if (S.U0 == null) S.U0 = u;
        if (Math.abs(u - S.U0) > 0.05) return W.status(`<b>لا يمكن التسجيل!</b> قراءة مقياس التوتر ${u.toFixed(1)} فولت تختلف عن القيمة السابقة ${S.U0.toFixed(1)} فولت؛ بذلك تغيّرت المقاومة والتوتر معاً، ولا يمكن معرفة العلاقة بين الشدة والمقاومة. حرّك الزالقة أولاً ليعود التوتر إلى ${S.U0.toFixed(1)} فولت.`);
        if (S.ir.some((p) => p[0] === R.R)) return W.status(`سجّلت \u2066R = ${R.R} Ω\u2069 من قبل؛ بدّل المقاومة.`);
        S.ir.push([R.R, i]); S.ir.sort((a, b) => a[0] - b[0]);
        if (S.ir.length >= 4) W.goal.done('ir');
        W.status(`سُجّل: \u2066R = ${R.R} Ω\u2069، \u2066I = ${i.toFixed(2)} A\u2069 (\u2066I·R ≈ ${(i * R.R).toFixed(1)} V\u2069). ${S.ir.length < 4 ? 'بدّل المقاومة (الأسلم أن تفتح القاطعة قبل التبديل)، ثم حرّك الزالقة ليعود التوتر إلى ' + S.U0.toFixed(1) + ' فولت.' : 'إذا تضاعفت المقاومة، كم تصبح الشدة؟'}`);
      }
      redraw();
    };

    return {
      group,
      size: { w: 0.42, d: 0.29, h: 0.09 },
      view: { elev: 48, azim: 0, lookY: 0.25, margin: 1.0 },
      pointer: bench.pointer(),
      mount(ui) {
        const sl = slider('موضع الزالقة (يمكنك سحب الزالقة مباشرة)', { min: 0, max: 100, value: 60, fmt: (v) => (v <= 2 ? 'الطرف A' : v >= 98 ? 'الطرف B' : `${v}% من الطرف A`), onInput: (v) => { Rh.setPos(v / 100); judge(C); } });
        const rSel = seg('المقاومة الثابتة', RS.map((r) => `\u2066${r} Ω\u2069`), (_, k) => {
          R.R = RS[k]; C.solve(); judge(C);
        });
        const modeSel = seg('الاستقصاء', ['① المقاومة ثابتة: I و U', '② التوتر ثابت: I و R'], (_, k) => {
          S.mode = k;
          for (const [el, m] of [[ivBox, 0], [irBox, 1]]) el.hidden = m !== k;
          judge(C);
        });
        const rec = buttons([{ text: 'سجّل هذه القراءة', onClick: record }]);
        // 数据：① 每个电阻一张表、一条线；② 一张表
        const tIU = table(['R/Ω', 'التوتر \u2066U/V\u2069', 'الشدة \u2066I/A\u2069', 'U/I']);
        const chIU = chart({ x: { label: 'U/V', min: 0, max: 3 }, y: { label: 'I/A', min: 0, max: 0.6 }, series: RS.map((r, k) => ({ color: COLORS[k], points: [], dots: true })), legend: 'كل لون يمثّل مقاومة مختلفة.' });
        const tIR = table(['المقاومة \u2066R/Ω\u2069', 'الشدة \u2066I/A\u2069', 'I·R']);
        const chIR = chart({ x: { label: 'R/Ω', min: 0, max: 30 }, y: { label: 'I/A', min: 0, max: 0.6 }, series: [{ color: '#1f6fb8', points: [], dots: true }] });
        const ivBox = document.createElement('div'), irBox = document.createElement('div');
        ivBox.append(tIU.el, chIU.el); irBox.append(note('U = <b class="u0">—</b> V'), tIR.el, chIR.el); irBox.hidden = true;
        redraw = () => {
          tIU.clear();
          for (const [r, list] of S.iu) for (const [u, i] of list) tIU.add([String(r), u.toFixed(1), i.toFixed(2), i ? (u / i).toFixed(1) : '—'], { highlight: false });
          RS.forEach((r, k) => {
            const list = S.iu.get(r) || [];
            chIU.series[k].points = list;
            chIU.series[k].line = false;
          });
          // 每个电阻：过原点的拟合直线（I = U/R 的最小二乘斜率）
          chIU.extra = (g, X, Y) => {
            RS.forEach((r, k) => {
              const list = S.iu.get(r) || [];
              if (list.length < 3) return;
              const kk = list.reduce((s, [u, i]) => s + u * i, 0) / list.reduce((s, [u]) => s + u * u, 0);
              g.strokeStyle = COLORS[k]; g.lineWidth = 2; g.setLineDash([8, 6]);
              g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(3), Y(Math.min(0.6, kk * 3))); g.stroke(); g.setLineDash([]);
              g.fillStyle = COLORS[k]; g.font = '20px PingFang SC, sans-serif'; const ux = Math.min(2.2, 0.45 / kk); g.textAlign = 'right'; g.fillText(`${r} Ω`, X(ux) - 6, Y(kk * ux) - 8); g.textAlign = 'left';
            });
          };
          chIU.draw();
          tIR.clear();
          for (const [r, i] of S.ir) tIR.add([String(r), i.toFixed(2), (i * r).toFixed(1)], { highlight: false });
          irBox.querySelector('.u0').textContent = S.U0 != null ? S.U0.toFixed(1) : '—';
          chIR.series[0].points = S.ir;
          chIR.series[0].line = S.ir.length > 1;
          chIR.draw();
        };
        ui.controls.append(modeSel.el, rSel.el, sl.el, rec.el, note('الدارة موصولة مسبقاً: مقياس التوتر على التفرع بين طرفي R (المربط «3»، أصغر تدريجة 0.1 فولت)، ومقياس الشدة على المربط «0.6» (أصغر تدريجة 0.02 أمبير).'),
          buttons([{ text: 'أعِد هذا الجزء من البداية', ghost: true, onClick: () => { if (S.mode === 0) S.iu.clear(); else { S.ir = []; S.U0 = null; } redraw(); judge(C); } }]).el);
        ui.data.append(ivBox, irBox);
        W = { slider: sl, status: (m) => ui.status(m), goal: goals(ui, [['iu', '① المقاومة نفسها: سجّل الشدة عند 5 قيم مختلفة للتوتر أو أكثر'], ['iu2', '① بدّل المقاومة وسجّل 3 قيم أخرى أو أكثر'], ['ir', '② أبقِ التوتر ثابتاً، وجرّب 4 مقاومات مختلفة أو أكثر، وسجّل الشدة']]) };
        judge(C);
      },
      update(dt) { C.update(dt); bench.update(dt); },
      debug: { C, record, set: (pos) => { Rh.setPos(pos); judge(C); } },
    };
  },
};
