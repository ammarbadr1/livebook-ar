// 图16.1-5 用电压表测量电压。电源、开关、小灯泡已经连成通路；电压表先接在小灯泡两端，再接在电源两端，比较两次的示数。
// 电压表必须和被测用电器并联；“−”接线柱靠近电源负极；先用 15 V 量程试触，不超过 3 V 再改用 3 V。接错（串联、反接）的后果都按电路算出来。
import * as THREE from 'three';
import { readout, buttons, goals, note, table, guard } from './kit/ui.js';
import { Circuit, battery, switchPart, lampPart, meterPart } from './kit/circuit.js';
import { Bench, nets } from './kit/bench.js';

export default {
  id: 'voltmeter',
  fig: 'الصف التاسع · التجربة 10',
  title: 'قياس التوتر بمقياس التوتر',
  stampText: 'قياس',
  predict: {
    q: 'في الدارة مصباح صغير واحد. نصل مقياس التوتر أولاً بين طرفي المصباح، ثم بين طرفي المولّد.<br>بمقارنة القراءتين…',
    hint: 'الكهرباء والمغناطيسية · قياس التوتر الكهربائي',
    options: ['القراءة بين طرفي المولّد أكبر', 'القراءتان متساويتان', 'القراءة بين طرفي المصباح أكبر'],
    answer: 1,
  },
  conclusion: {
    page: 75, rect: [62, 598, 360, 664],     // 课本第 69 页：实验结果表明……
    quote: 'تبيّن نتيجة التجربة أن قراءتي مقياس التوتر متساويتان؛ أي أنه في دارة فيها جهاز كهربائي واحد، يكون التوتر بين طرفي الجهاز مساوياً للتوتر بين طرفي المولّد.',
    why: 'مقاومة مقياس التوتر كبيرة جداً، فعندما يوصل <b>على التفرع</b> مع المصباح لا يكاد يمر فيه تيار، فلا يؤثر في الدارة، ويقيس التوتر بين طرفي المصباح. ويجب أن يدخل التيار من المربط «+» ويخرج من المربط «−»، أي أن المربط «−» يكون إلى جهة القطب السالب للمولّد. وإذا وُصل مقياس التوتر خطأً على التسلسل في الدارة، فإن مقاومته الكبيرة تجعل الشدة في الدارة شبه معدومة، فلا يضيء المصباح، وتقترب قراءة المقياس من توتر المولّد. عند الوصل بالمربط «3» نقرأ الصف السفلي من التدريجات (أصغر تدريجة \u20660.1 V\u2069)، وعند الوصل بالمربط «15» نقرأ الصف العلوي (أصغر تدريجة \u20660.5 V\u2069).',
    src: 'المنهاج: الصف التاسع · الكهرباء والمغناطيسية · التجربة 10 — نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const C = new Circuit();
    const bat = C.add(battery('E', { cells: 2, r: 0.1 }), [0.05, -0.08]);
    const sw = C.add(switchPart('S', { closed: true }), [-0.11, -0.08]);
    const L = C.add(lampPart('L'), [-0.05, 0.04]);
    const V = C.add(meterPart('V', { type: 'V' }), [0.1, 0.075], -0.35);   // 表盘略朝向小灯泡这边
    group.add(C.group);
    // 课本图16.1-5：开关—电池—小灯泡连成一圈，电压表摆在前面
    C.wire('S.b', 'E.-').wire('E.+', 'L.b').wire('L.a', 'S.a');
    for (const [txt, x, z] of [['المولّد', 0.05, -0.115], ['القاطعة', -0.11, -0.11], ['المصباح الصغير', -0.05, 0.077], ['مقياس التوتر', 0.115, 0.112]]) tag(txt, 'pill').loc(group, x, 0.005, z);

    let W = null;
    const S = { rows: [], tried15: false };
    const lit = () => L.screwed && !L.broken && (L.brightness || 0) > 0.05;
    // 电压表接在哪：小灯泡两端 / 电源两端 / 开关两端 / 串联在电路里 / 没接上
    const how = () => {
      const ends = ['-', '3', '15'].filter((t) => C.wires.some((w) => w.a === `V.${t}` || w.b === `V.${t}`));
      if (ends.length < 2 || !ends.includes('-')) return { k: 'off' };
      const f = nets(C, { closedSwitch: false });
      const pair = (a, b) => { const x = f('V.-'), y = f(`V.${ends[1]}`); return (x === f(a) && y === f(b)) || (x === f(b) && y === f(a)); };
      if (pair('L.a', 'L.b')) return { k: 'lamp' };
      if (pair('E.+', 'E.-')) return { k: 'battery' };
      if (pair('S.a', 'S.b')) return { k: 'switch' };
      if (Math.abs(V.value || 0) > 0.5 && !lit()) return { k: 'series' };
      return { k: 'other' };
    };

    const judge = (circuit, ev = {}) => {
      if (!W) return;
      if (ev.msg) return W.status(ev.msg);
      const h = how().k, v = V.value || 0;
      W.out.set('r', h === 'off' ? '—' : `\u20660 ~ ${V.range} V\u2069`);
      W.out.set('l', lit() ? 'يضيء' : 'لا يضيء');
      if (bat.short) return W.status('<b>حدثت دارة قصيرة في المولّد!</b> أزِل ذلك السلك فوراً.');
      if (h === 'series') { W.goal.done('series'); return W.status('مقياس التوتر موصول <b>على التسلسل</b> في الدارة: مقاومته كبيرة جداً، فالشدة في الدارة شبه معدومة، والمصباح لا يضيء، لكن قراءة المقياس قريبة من توتر المولّد. يجب أن يوصل مقياس التوتر <b>على التفرع</b> مع الجهاز المقيس.'); }
      if (h === 'off' || h === 'other') return W.status(C.wires.length < 3 ? 'الدارة مفتوحة: يجب أن يتصل المولّد والقاطعة والمصباح في حلقة مغلقة حتى يضيء المصباح.' : 'صِل مربطي مقياس التوتر <b>بطرفي المصباح</b> (أحدهما بالمربط «−»، والآخر بالمربط «15» أولاً).');
      if (V.reverse) { W.goal.done('reverse'); return W.status('انحرف المؤشر نحو <b>اليسار</b>: المربط «−» موصول بالطرف القريب من القطب <b>الموجب</b> للمولّد، أي أن المربطين معكوسان.'); }
      if (V.range > 5) S.tried15 = true;
      else if (S.tried15) W.goal.done('range');
      if (h === 'switch') return W.status(sw.closed ? 'مقياس التوتر موصول بين طرفي القاطعة: عندما تكون القاطعة مغلقة لا يكاد يوجد توتر بين طرفيها، فتكون القراءة 0. افتح القاطعة وانظر.' : 'عندما تكون القاطعة مفتوحة يتصل مقياس التوتر عبر المصباح بطرفي المولّد، فتقترب القراءة من توتر المولّد.');
      const where = h === 'lamp' ? 'بين طرفي المصباح' : 'بين طرفي المولّد';
      if (!sw.closed) return W.status(h === 'lamp' ? 'القاطعة مفتوحة، فلا يمر تيار في الدارة، ولا يوجد توتر بين طرفي المصباح. أغلق القاطعة.' : 'مقياس التوتر موصول بين طرفي المولّد. حتى والقاطعة مفتوحة توجد قراءة، لأن بين طرفي المولّد توتراً أصلاً.');
      return W.status(`مقياس التوتر موصول <b>${where}</b>، وانحرف المؤشر نحو اليمين. ${V.range > 5 ? 'الوصل بالمربط «15» (اقرأ الصف العلوي): هل تجاوز المؤشر ⁦3 V⁩؟ إن لم يتجاوزه، فانقل الوصل إلى المربط «3» لتقرأ بدقة أكبر.' : 'الوصل بالمربط «3» (اقرأ الصف السفلي). اقترب وانظر إلى أي قسم يشير المؤشر، ثم سجّل القراءة.'}`);
    };
    const bench = new Bench(C, group, { onChange: judge, unscrew: false });

    const demo = () => {
      C.clearWires().wire('S.b', 'E.-').wire('E.+', 'L.b').wire('L.a', 'S.a').wire('V.-', 'L.a').wire('V.3', 'L.b');
      sw.closed = true; C.solve(); judge(C);
    };
    let near = false;

    return {
      group,
      size: { w: 0.4, d: 0.29, h: 0.1 },
      view: { elev: 40, azim: 0, lookY: 0.3, margin: 1.0 },
      pointer: bench.pointer(),
      mount(ui) {
        const out = readout([{ key: 'r', label: 'مجال القياس' }, { key: 'l', label: 'المصباح الصغير' }]);
        const tb = table(['موضع وصل مقياس التوتر', 'المربط', 'أصغر تدريجة \u2066/V\u2069', 'القراءة \u2066/V\u2069'], { note: 'عليك أن تقرأ التدريجة بنفسك؛ انقر «سجّل القراءة» واختر القيمة التي قرأتها.' });
        const close = buttons([{ text: 'اقترب من مقياس التوتر', ghost: true, onClick: () => {
          near = !near;
          if (near) { look([0.103, 0.058, 0.085], [-0.3, 0.5, 0.82], 0.15, () => { near = false; close.btns[0].textContent = 'اقترب من مقياس التوتر'; back(); }); close.btns[0].textContent = '↩ العودة إلى الدارة كاملة'; }
          else { back(); close.btns[0].textContent = 'اقترب من مقياس التوتر'; }
        } }]);
        const pick = buttons([{ text: 'سجّل القراءة…', onClick: () => ask() }]);
        const choices = buttons([0, 1, 2].map((i) => ({ text: '', ghost: true, onClick: () => answer(i) })));
        choices.el.hidden = true;
        S.guard = guard(choices.el, () => `${V.range}|${Math.abs(V.value || 0).toFixed(3)}|${how().k}|${V.reverse}|${sw.closed}`, () => { ui.status('تغيّرت الدارة (المجال أو طريقة الوصل أو القراءة ليست كما كانت عند طرح السؤال)، فأُلغي سؤال القراءة السابق.'); });     // 条件变了，待答的题作废
        let opts = [], asked = null;
        const ask = () => {
          const k = how().k;
          if ((k !== 'lamp' && k !== 'battery') || V.reverse || !sw.closed) return ui.status('صِل مقياس التوتر أولاً على التفرع بشكل صحيح بين طرفي المصباح (أو المولّد)، وأغلق القاطعة، حتى ينحرف المؤشر انحرافاً طبيعياً.');
          const v = Math.abs(V.value), r = V.range, div = r > 5 ? 0.5 : 0.1;
          const right = +(Math.round(v / div) * div).toFixed(1);
          const wrong = +(r > 5 ? right / 5 : right * 5).toFixed(1);          // 读错了排
          opts = [...new Set([right, wrong, +(right - div).toFixed(1)])].sort(() => Math.random() - 0.5);
          asked = { right, wrong, r, div, k };
          choices.btns.forEach((b, i) => { b.hidden = i >= opts.length; b.textContent = `${opts[i]} V`; });
          choices.el.hidden = false; S.guard?.arm();
          ui.status(`الوصل بالمربط «${r}». انظر إلى ${r > 5 ? 'الصف العلوي' : 'الصف السفلي'} من التدريجات: كم تقرأ؟`);
        };
        const answer = (i) => {
          const a = asked; if (!a) return;
          if (opts[i] !== a.right) return ui.status(opts[i] === a.wrong ? `قرأت الصف الخطأ: عند الوصل بالمربط «${a.r}» يجب أن تقرأ أرقام ${a.r > 5 ? 'الصف العلوي' : 'الصف السفلي'}.` : 'عُدّ مرة أخرى بانتباه: كم قسماً صغيراً تجاوز المؤشر؟');
          choices.el.hidden = true;
          const where = a.k === 'lamp' ? 'بين طرفي المصباح' : 'بين طرفي المولّد';
          tb.add([where, `«−» و«${a.r}»`, a.div, a.right.toFixed(1)]);
          S.rows.push({ k: a.k, r: a.r, v: a.right });
          if (a.r < 5) W.goal.done(a.k);
          const has = (k) => S.rows.some((x) => x.k === k && x.r < 5);
          if (has('lamp') && has('battery')) {
            const [u1, u2] = ['lamp', 'battery'].map((k) => S.rows.filter((x) => x.k === k && x.r < 5).pop().v);
            return ui.status(`بين طرفي المصباح \u2066${u1.toFixed(1)} V\u2069، وبين طرفي المولّد \u2066${u2.toFixed(1)} V\u2069؛ ${u1 === u2 ? 'القراءتان <b>متساويتان</b>.' : 'متساويتان تقريباً.'}`);
          }
          ui.status(`سُجّل \u2066${a.right.toFixed(1)} V\u2069. ${a.r > 5 ? 'انقل الوصل إلى المربط «3» واقرأ مرة أخرى.' : a.k === 'lamp' ? 'صِل مقياس التوتر الآن بين طرفي المولّد وقِس مرة أخرى.' : 'صِل مقياس التوتر الآن بين طرفي المصباح وقِس مرة أخرى.'}`);
        };
        ui.controls.append(note('المولّد والقاطعة والمصباح موصولة مسبقاً. اضغط على مربط مقياس التوتر واسحب إلى مربط المصباح لتصل سلكاً؛ و<b>انقر على سلك</b> لتزيله.'), out.el, close.el, pick.el, choices.el, buttons([{ text: 'طريقة توصيل نموذجية', ghost: true, onClick: demo }]).el);
        ui.data.append(tb.el);
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['range', 'جرّب أولاً بلمسة سريعة على مجال \u206615 V\u2069، ثم انتقل إلى مجال \u20663 V\u2069'], ['lamp', 'قِس التوتر بين طرفي المصباح (مجال \u20663 V\u2069)'], ['battery', 'قِس التوتر بين طرفي المولّد (مجال \u20663 V\u2069)'], ['reverse', 'جرّب أن تعكس المربطين الموجب والسالب'], ['series', 'جرّب أن تصل مقياس التوتر على التسلسل في الدارة (وانظر لماذا لا يصح)']]) };
        judge(C);
      },
      update(dt) { S.guard?.check(); C.update(dt); bench.update(dt); },
      debug: { demo, C, how },
    };
  },
};
