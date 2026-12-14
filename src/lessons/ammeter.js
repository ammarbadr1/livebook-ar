// 图15.4-3 电流表的连接。电流表必须和被测用电器串联；电流从“+”（红色）接线柱流进、“−”流出；选对测量范围。
// 桌上：电池盒、开关、小灯泡、电流表（“−”“0.6”“3”三个接线柱）。学生自己连；接错的后果都按电路算出来。
import * as THREE from 'three';
import { readout, buttons, goals, note, table } from './kit/ui.js';
import { Circuit, battery, switchPart, lampPart, meterPart } from './kit/circuit.js';
import { Bench, nets } from './kit/bench.js';

export default {
  id: 'ammeter',
  fig: 'الصف التاسع · التجربة 9',
  title: 'قياس الشدة بمقياس الشدة',
  stampText: 'قياس',
  predict: {
    q: 'لنقيس بمقياس الشدة التيار المارّ في مصباح صغير، كيف يجب أن نصل المقياس؟',
    hint: 'الكهرباء والمغناطيسية · قياس شدة التيار الكهربائي',
    options: ['على التفرع مع المصباح', 'على التسلسل مع المصباح', 'مباشرة بين قطبي البطارية'],
    answer: 1,
  },
  conclusion: {
    page: 62, rect: [40, 362, 342, 522],     // 课本第 56 页：电流表的连接（第一、第二）
    quote: 'أولاً، يجب أن يوصل مقياس الشدة على التسلسل مع الجهاز المقيس. ثانياً، يجب أن يدخل التيار من المربط الأحمر (إشارة «+») ويخرج من المربط الأسود (إشارة «−»). ثالثاً، يجب اختيار مجال القياس المناسب.',
    why: 'مقاومة مقياس الشدة صغيرة جداً. عندما يوصل على التسلسل مع المصباح لا يكاد يؤثر في الدارة، ويقيس التيار المارّ في المصباح؛ وإذا وُصل خطأً على التفرع مع المصباح، يمر التيار كله تقريباً في المقياس، فتكون الشدة كبيرة جداً، ويتلف المقياس بسهولة؛ ووصله مباشرة بين قطبي المولّد أخطر. عند الوصل بالمربط «0.6» نقرأ أرقام الصف السفلي (أصغر تدريجة \u20660.02 A\u2069)، وعند الوصل بالمربط «3» نقرأ الصف العلوي (أصغر تدريجة \u20660.1 A\u2069). وإذا لم نستطع تقدير الشدة، نبدأ بالمجال الكبير بـ<b>لمسة سريعة</b>.',
    src: 'المنهاج: الصف التاسع · الكهرباء والمغناطيسية · التجربة 9 — نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const C = new Circuit();
    C.add(battery('E', { cells: 2 }), [-0.04, -0.085]);
    const sw = C.add(switchPart('S'), [-0.14, -0.06]);
    const L = C.add(lampPart('L'), [-0.08, 0.06]);
    const A = C.add(meterPart('A', { type: 'A' }), [0.09, 0.0]);
    group.add(C.group);
    for (const [txt, x, z] of [['المولّد', -0.04, -0.12], ['القاطعة', -0.14, -0.09], ['المصباح الصغير', -0.08, 0.095], ['مقياس الشدة', 0.09, 0.05]]) tag(txt, 'pill').loc(group, x, 0.005, z);

    let W = null;
    const S = { rows: [], ranges: new Set() };
    const lit = () => L.screwed && !L.broken && (L.brightness || 0) > 0.05;
    // 电流表接法：串联（它和灯通过同样的电流）/ 并联在灯两端 / 直接在电源两极 / 没接上
    const how = () => {
      const f = nets(C);
      const ends = ['-', '0.6', '3'].filter((t) => C.wires.some((w) => w.a === `A.${t}` || w.b === `A.${t}`));
      if (ends.length < 2) return 'off';
      const iA = Math.abs(A.value || 0), iL = Math.abs(L.I || 0);
      if (iA > 2.5) return f(`A.${ends[0]}`) === f('L.a') || f(`A.${ends[0]}`) === f('L.b') ? 'parallel' : 'battery';
      if (iA > 0.01 && Math.abs(iA - iL) < 0.01) return 'series';
      if (iA > 0.5 && iL < 0.05) return 'parallel';
      return 'off';
    };

    const judge = (circuit, ev = {}) => {
      if (!W) return;
      if (ev.msg) return W.status(ev.msg);
      W.stale?.();
      const h = how(), v = A.value || 0;
      W.out.set('r', A.range ? `\u20660 ~ ${A.range} A\u2069` : '—');
      W.out.set('l', lit() ? 'يضيء' : 'لا يضيء');
      if (h === 'parallel' || h === 'battery') { W.goal.done('wrong'); return W.status(`<b>وُصل مقياس الشدة خطأً!</b> ${h === 'parallel' ? 'مقياس الشدة على التفرع مع المصباح: يمر التيار كله تقريباً في المقياس، والمصباح لا يضيء' : 'مقياس الشدة موصول مباشرة بين قطبي المولّد'}، وانحرف المؤشر إلى النهاية دفعة واحدة؛ وهكذا يتلف المقياس بسهولة. أزِل ذلك السلك فوراً.`); }
      if (h === 'series' && A.reverse) { W.goal.done('reverse'); return W.status('انحرف المؤشر نحو <b>اليسار</b>: دخل التيار من المربط «−»، أي أن المربطين الموجب والسالب معكوسان.'); }
      if (h === 'series' && A.over) return W.status('تجاوز المؤشر أكبر تدريجة: المجال المختار صغير، فانقل الوصل إلى المربط «3».');
      if (h === 'series') {
        W.goal.done('series');
        S.ranges.add(A.range);
        return W.status(`مقياس الشدة على التسلسل مع المصباح، والتيار يدخل من «+»، وانحرف المؤشر نحو اليمين. ${A.range > 1 ? 'الوصل بالمربط «3»؛ اقرأ تدريجات الصف العلوي.' : 'الوصل بالمربط «0.6»؛ اقرأ تدريجات الصف السفلي.'} اقترب وانظر إلى أي قسم يشير المؤشر، ثم سجّل القراءة.`);
      }
      if (!sw.closed && circuit.wires.length >= 3) return W.status('القاطعة ما زالت مفتوحة.');
      return W.status('صِل أولاً المولّد والقاطعة والمصباح ومقياس الشدة في دارة واحدة. المربط «−» في مقياس الشدة أسود، والمربطان «0.6» و«3» أحمران.');
    };
    const bench = new Bench(C, group, { onChange: judge, unscrew: false });

    const demo = () => { C.clearWires().wire('E.+', 'S.b').wire('S.a', 'A.0.6').wire('A.-', 'L.b').wire('L.a', 'E.-'); sw.closed = true; C.solve(); judge(C); };
    let near = false;

    return {
      group,
      size: { w: 0.36, d: 0.26, h: 0.1 },
      view: { elev: 40, azim: 0, lookY: 0.3, margin: 1.0 },
      pointer: bench.pointer(),
      mount(ui) {
        const out = readout([{ key: 'r', label: 'مجال القياس' }, { key: 'l', label: 'المصباح الصغير' }]);
        const tb = table(['المربط', 'مجال القياس \u2066/A\u2069', 'أصغر تدريجة \u2066/A\u2069', 'القراءة \u2066/A\u2069'], { note: 'عليك أن تقرأ التدريجة بنفسك وتكتبها؛ عند النقر على «سجّل» اختر القيمة التي قرأتها.' });
        const close = buttons([{ text: 'اقترب من مقياس الشدة', ghost: true, onClick: () => {
          near = !near;
          if (near) { look([0.09, 0.056, 0.02], [0, 0.2, 1], 0.14, () => { near = false; close.btns[0].textContent = 'اقترب من مقياس الشدة'; back(); }); close.btns[0].textContent = '↩ العودة إلى الدارة كاملة'; }
          else { back(); close.btns[0].textContent = 'اقترب من مقياس الشدة'; }
        } }]);
        // 读数练习：给 3 个候选读数，学生选自己看到的
        const pick = buttons([{ text: 'سجّل القراءة…', onClick: () => ask() }]);
        const choices = buttons([{ text: '', ghost: true, onClick: () => answer(0) }, { text: '', ghost: true, onClick: () => answer(1) }, { text: '', ghost: true, onClick: () => answer(2) }]);
        choices.el.hidden = true;
        let opts = [];
        const ask = () => {
          if (how() !== 'series' || A.reverse || A.over) return ui.status('صِل مقياس الشدة أولاً على التسلسل بشكل صحيح في الدارة، حتى ينحرف المؤشر انحرافاً طبيعياً.');
          const v = Math.abs(A.value), r = A.range, div = r > 1 ? 0.1 : 0.02;
          const right = Math.round(v / div) * div;
          const wrongScale = r > 1 ? right / 5 : right * 5;           // 读错了排（量程看反了）
          opts = [right, wrongScale, right + div].map((x) => +x.toFixed(2)).sort(() => Math.random() - 0.5);
          opts.right = +right.toFixed(2);
          opts.snap = snap();
          if (!near) close.btns[0].click();     // 自动凑近，按钮也跟着变成“回到整个电路”
          choices.btns.forEach((b, i) => (b.textContent = `${opts[i]} A`));
          choices.el.hidden = false;
          ui.status(`الوصل بالمربط «${r}». انظر إلى ${r > 1 ? 'الصف العلوي' : 'الصف السفلي'} من التدريجات: كم تقرأ؟`);
        };
        const answer = (i) => {
          if (!opts.snap || opts.snap !== snap()) { choices.el.hidden = true; opts = []; if (near) close.btns[0].click(); return ui.status('تغيّرت الدارة (المجال أو طريقة الوصل أو القراءة ليست كما كانت عند طرح السؤال)، فأُلغي هذا السؤال. انقر «سجّل القراءة…» من جديد.'); }
          const r = A.range;
          if (opts[i] !== opts.right) return ui.status(opts[i] === +(opts.right * (r > 1 ? 0.2 : 5)).toFixed(2) ? `قرأت الصف الخطأ: عند الوصل بالمربط «${r}» يجب أن تقرأ أرقام ${r > 1 ? 'الصف العلوي' : 'الصف السفلي'}.` : 'عُدّ مرة أخرى بانتباه: كم قسماً صغيراً تجاوز المؤشر؟');
          choices.el.hidden = true; if (near) close.btns[0].click();
          if (S.rows.includes(r)) return ui.status('سجّلت هذا المجال من قبل؛ انتقل إلى المجال الآخر وقِس مرة أخرى.');
          S.rows.push(r);
          tb.add([`«−» و«${r}»`, `\u20660 ~ ${r}\u2069`, r > 1 ? 0.1 : 0.02, opts.right]);
          if (S.rows.length >= 2) W.goal.done('both');
          ui.status(`سُجّل \u2066${opts.right} A\u2069. ${S.rows.length < 2 ? 'انقل الوصل إلى مربط المجال الآخر، وقِس مرة أخرى.' : 'المجالان قاسا الشدة نفسها. في المجال الكبير كل قسم صغير ⁦0.1 A⁩، فلا نقرأ إلا حتى ⁦0.1 A⁩؛ وفي المجال الصغير كل قسم صغير ⁦0.02 A⁩، فالقراءة أدق، والقراءتان متوافقتان كل ضمن دقته.'}`);
        };
        ui.controls.append(note('<b>لوصل سلك</b>: اضغط على مربط واسحب إلى مربط آخر. <b>لإزالة سلك</b>: انقر عليه. وانقر على القاطعة لإغلاقها أو فتحها.'), out.el, close.el, pick.el, choices.el, buttons([{ text: 'عرض طريقة توصيل نموذجية', ghost: true, onClick: demo }, { text: 'إزالة كل الأسلاك', ghost: true, onClick: () => { C.clearWires(); C.solve(); judge(C); } }]).el);
        ui.data.append(tb.el);
        // 出题时的条件：接法正确、量程、读数；任何一个变了，旧题就作废
        const snap = () => (how() === 'series' && !A.reverse && !A.over ? `${A.range}|${Math.abs(A.value).toFixed(3)}` : 'bad');
        W = { stale: () => { if (opts.snap && opts.snap !== snap()) { opts = []; choices.el.hidden = true; if (near) close.btns[0].click(); } }, out, status: (m) => ui.status(m), goal: goals(ui, [['series', 'صِل مقياس الشدة على التسلسل في الدارة بشكل صحيح'], ['both', 'اقرأ وسجّل بمجالي \u20660.6 A\u2069 و\u20663 A\u2069 كلٍّ على حدة'], ['reverse', 'جرّب أن تعكس المربطين الموجب والسالب'], ['wrong', 'جرّب أن تصل مقياس الشدة على التفرع مع المصباح (وانظر لماذا لا يصح)']]) };
        judge(C);
      },
      update(dt) { C.update(dt); bench.update(dt); },
      debug: { demo, C },
    };
  },
};
