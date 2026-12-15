// 图18.2-4 改变小灯泡两端的电压（演示：小灯泡的电功率随电压变化）。电路按图连好：电源、开关、电流表、小灯泡（2.5 V）、滑动变阻器串联，
// 电压表并在小灯泡两端。移动滑片，使小灯泡两端的电压分别等于、低于和略高于 2.5 V，读两个电表，算出电功率 P = UI，比较亮度。
// 电压调得太高（超过额定电压很多）小灯泡会烧坏。灯丝电阻随温度变化（kit/circuit.js 的 lampPart）。
import * as THREE from 'three';
import { slider, buttons, goals, note, table } from './kit/ui.js';
import { Circuit, battery, switchPart, meterPart, lampPart, rheostatPart } from './kit/circuit.js';
import { Bench } from './kit/bench.js';

export default {
  id: 'bulbpower',
  fig: '',
  title: 'تغيّر الاستطاعة الكهربائية لمصباح صغير مع التوتر',
  stampText: 'قياس',
  predict: {
    q: 'مصباح صغير مكتوب عليه «⁦2.5 V⁩»، عندما يكون التوتر بين طرفيه أقل من \u20662.5 V\u2069…',
    hint: 'تجارب إضافية · الكهرباء',
    options: ['تكون استطاعته أصغر منها عند الإضاءة النظامية، فيخفت المصباح', 'تبقى استطاعته ثابتة، وإضاءته كما هي', 'تكبر استطاعته، فيضيء أكثر'],
    answer: 0,
  },
  conclusion: {
    crops: [{ page: 121, rect: [60, 616, 362, 664] }, { page: 122, rect: [160, 50, 460, 305] }],          // 课本第 116 页
    quote: 'عند توترات مختلفة تختلف إضاءة المصباح نفسه، وتختلف استطاعته الكهربائية أيضاً؛ فاستطاعة المصباح تتغير بتغيّر التوتر بين طرفيه. … والتوتر الذي يعمل عنده الجهاز الكهربائي عملاً نظامياً يُسمّى التوتر الاسمي، والاستطاعة عند التوتر الاسمي تُسمّى الاستطاعة الاسمية. … فإذا كان التوتر الفعلي منخفضاً كانت الاستطاعة منخفضة، ولم يعمل الجهاز عملاً نظامياً. وإذا كان مرتفعاً فقد يتلف الجهاز.',
    formula: '<i>P</i> = <i>UI</i>',
    why: 'إضاءة المصباح تحددها استطاعته الفعلية: عندما يساوي U التوتر الاسمي \u20662.5 V\u2069، تساوي الاستطاعة الفعلية الاستطاعة الاسمية، فيضيء نظامياً؛ وعندما يكون U أقل من \u20662.5 V\u2069، تصغر شدة التيار أيضاً، فتكون الاستطاعة الفعلية أصغر من الاسمية، والمصباح أخفت؛ وعندما يكون U أعلى قليلاً من \u20662.5 V\u2069، تكون الاستطاعة الفعلية أكبر من الاسمية، والمصباح أسطع من المعتاد، لكنه يتلف بسهولة مع الوقت. لذا عندما نذكر استطاعة جهاز كهربائي يجب أن نحدد التوتر. (مقاومة السلك المتوهج تزداد بارتفاع حرارته، لذا إذا تضاعف التوتر لا تصبح الاستطاعة أربعة أضعاف.)',
    src: 'تجارب إضافية · الكهرباء',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const C = new Circuit();
    // 课本图18.2-4 的电路：上面电池、开关；左边电流表；中间小灯泡，上面并着电压表；右下滑动变阻器
    const E = C.add(battery('E', { cells: 3, r: 0.1 }), [-0.04, -0.11]);
    const sw = C.add(switchPart('S', { closed: false }), [0.13, -0.11]);
    const A = C.add(meterPart('A', { type: 'A' }), [-0.17, -0.0]);
    const L = C.add(lampPart('L'), [-0.02, 0.08]);
    const V = C.add(meterPart('V', { type: 'V' }), [-0.02, -0.01]);
    const R = C.add(rheostatPart('R', { Rmax: 20, pos: 1 }), [0.13, 0.08]);
    A.group.scale.setScalar(0.85); V.group.scale.setScalar(0.85);
    group.add(C.group);
    C.wire('E.+', 'S.a').wire('S.b', 'R.D').wire('R.A', 'L.b').wire('L.a', 'A.0.6').wire('A.-', 'E.-').wire('V.3', 'L.b').wire('V.-', 'L.a');
    for (const [txt, x, z] of [['مصباح صغير \u2066(2.5 V)\u2069', -0.02, 0.118], ['المقاومة المتغيرة', 0.13, 0.118], ['المولّد (3 أعمدة جافة)', -0.04, -0.142], ['القاطعة', 0.13, -0.137]]) tag(txt, 'pill').loc(group, x, 0.005, z);
    void E;

    let W = null, sl = null;
    const S = { rows: [], seen: new Set() };
    const lit = () => !L.broken && (L.brightness || 0) > 0.03;
    const judge = (c, ev = {}) => {
      if (!W) return;
      sl?.set(Math.round(R.pos * 100));
      const pre = S.stale?.() ? '<b>تغيّرت الدارة، فأُلغيت مجموعة القراءات السابقة</b>؛ اضبطها ثم اقرأ من جديد.' : '';
      if (L.broken) return W.status('<b>احترق المصباح!</b> التوتر بين طرفيه أعلى بكثير من التوتر الاسمي \u20662.5 V\u2069، فكانت استطاعته الفعلية كبيرة جداً، فانقطع السلك المتوهج. انقر «استبدل بمصباح جديد»، وأعِد الزالقة إلى طرف المقاومة العظمى ثم أغلق القاطعة.');
      if (pre || ev.msg) return W.status(pre || ev.msg);
      if (!sw.closed) return W.status('القاطعة مفتوحة. الزالقة في الطرف الذي تكون فيه المقاومة الموصولة أكبر ما يمكن (الطرف B)، فانقر على القاطعة لتغلق الدارة.');
      const u = Math.abs(V.value || 0);
      if (V.over) return W.status('تجاوز مؤشر مقياس الفولت \u20663 V\u2069؛ فالتوتر بين طرفي المصباح مرتفع جداً، فحرّك الزالقة فوراً نحو الطرف B!');
      W.status(`${u > 2.6 ? 'المصباح <b>أسطع</b> مما في الإضاءة النظامية، ' : u > 2.4 ? 'المصباح <b>يضيء نظامياً</b>. ' : lit() ? 'المصباح يضيء، لكنه <b>خافت</b>. ' : 'المصباح يكاد لا يضيء. '}حرّك الزالقة، لتكون قراءة مقياس الفولت مساوية لـ ⁦2.5 V⁩ ثم أقل منها ثم أعلى قليلاً، واقترب في كل مرة لتقرأ المقياسين.`);
    };
    const bench = new Bench(C, group, { onChange: judge, unscrew: false });

    let near = null;
    return {
      group,
      size: { w: 0.42, d: 0.29, h: 0.09 },
      view: { elev: 48, azim: 0, lookY: 0.25, margin: 1.0 },
      pointer: bench.pointer(),
      mount(ui) {
        sl = slider('موضع الزالقة (ويمكنك سحب الزالقة مباشرة)', { min: 0, max: 100, value: 100, fmt: (v) => (v <= 2 ? 'الطرف A' : v >= 98 ? 'الطرف B' : `على بعد \u2066${v}%\u2069 من الطرف A`), onInput: (v) => { R.setPos(v / 100); judge(C); } });
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        const tb = table(['', 'U/V', 'I/A', 'P = UI /W', 'الإضاءة']);
        let q = null;
        const opts3 = (v, step) => [...new Set([v, +(v + step).toFixed(2), +(v - step).toFixed(2)])].sort(() => Math.random() - 0.5);
        const ask = (stage, right, step, unit, text) => { q = { stage, right, opts: opts3(right, step) }; choices.btns.forEach((b, j) => { b.hidden = j >= q.opts.length; b.textContent = `${q.opts[j].toFixed(step < 0.1 ? 2 : 1)} ${unit}`; }); choices.el.hidden = false; ui.status(text); };
        let cur = null;
        // 电路一变（滑片、开关、灯丝），正在读的那组读数就作废，要重新读
        S.stale = () => {
          if (!cur) return;
          const u = Math.round(Math.abs(V.value || 0) * 10) / 10;
          if (sw.closed && !L.broken && Math.abs(u - cur.u) < 0.05) return;
          cur = null; q = null; choices.el.hidden = true;
          return true;
        };
        const start = () => {
          if (L.broken) return ui.status('انقطع السلك المتوهج للمصباح، والدارة مفتوحة، فلا يمكن القراءة. انقر «استبدل بمصباح جديد».');
          if (!sw.closed || !lit()) return ui.status('أغلق القاطعة أولاً، ليضيء المصباح.');
          if (V.over) return ui.status('تجاوز مقياس الفولت مجاله، فخفّض التوتر أولاً.');
          const u = Math.round(Math.abs(V.value) * 10) / 10, i = Math.round(Math.abs(A.value) / 0.02) * 0.02;
          const kind = u > 2.55 ? 'high' : u >= 2.45 ? 'rated' : 'low';
          cur = { u, i: +i.toFixed(2), kind };
          look([-0.02, 0.05, 0.02], [0, 0.35, 1], 0.2, () => back());
          ask('u', u, 0.1, 'V', 'اقرأ <b>مقياس الفولت</b> (المربط «3»، وكل قسم صغير \u20660.1 V\u2069): التوتر بين طرفي المصباح \u2066U = ?\u2069');
        };
        const answer = (j) => {
          if (!q) return;
          const P = +(cur.u * cur.i).toFixed(2);
          const LOOKS = { low: 'أخفت من الإضاءة النظامية', rated: 'إضاءة نظامية', high: 'أسطع من الإضاءة النظامية' };
          if (q.stage === 'lit') {
            if (q.opts[j] !== q.right) return ui.status(`انظر إلى المصباح مرة أخرى: قراءة مقياس الفولت \u2066${cur.u.toFixed(1)} V\u2069، والتوتر الاسمي \u20662.5 V\u2069.`);
          } else if (q.opts[j] !== q.right) {
            return ui.status(q.stage === 'p' ? `الاستطاعة الكهربائية \u2066P = UI\u2069: اضرب \u2066${cur.u.toFixed(1)} V\u2069 في \u2066${cur.i.toFixed(2)} A\u2069.` : 'انظر إلى المؤشر مرة أخرى (كل قسم صغير ' + (q.stage === 'u' ? '0.1 V' : '0.02 A') + ').');
          }
          if (q.stage === 'u') { look([-0.17, 0.05, 0.02], [0.2, 0.35, 1], 0.2, () => back()); return ask('i', cur.i, 0.02, 'A', 'اقرأ الآن <b>مقياس الأمبير</b> (المربط «0.6»، وكل قسم صغير \u20660.02 A\u2069): \u2066I = ?\u2069'); }
          if (q.stage === 'i') {
            back();
            const opts = [...new Set([P, +(cur.u / cur.i).toFixed(2), +(cur.u + cur.i).toFixed(2)])].sort(() => Math.random() - 0.5);
            q = { stage: 'p', right: P, opts };
            choices.btns.forEach((b, k) => { b.hidden = k >= opts.length; b.textContent = `${opts[k]} W`; });
            return ui.status(`\u2066U = ${cur.u.toFixed(1)} V\u2069، \u2066I = ${cur.i.toFixed(2)} A\u2069. احسب الاستطاعة الفعلية للمصباح \u2066P = ?\u2069`);
          }
          if (q.stage === 'p') {
            const opts = ['low', 'rated', 'high'];
            q = { stage: 'lit', right: cur.kind, opts };
            choices.btns.forEach((b, k) => { b.hidden = false; b.textContent = `المصباح: ${LOOKS[opts[k]]}`; });
            return ui.status('انظر إلى إضاءة المصباح الآن:');
          }
          choices.el.hidden = true; q = null;
          const name = { rated: 'يساوي \u20662.5 V\u2069', low: 'أقل من \u20662.5 V\u2069', high: 'أعلى قليلاً من \u20662.5 V\u2069' }[cur.kind];
          S.rows.push(cur); S.seen.add(cur.kind);
          tb.add([name, cur.u.toFixed(1), cur.i.toFixed(2), P.toFixed(2), { rated: 'إضاءة نظامية', low: 'أخفت', high: 'أسطع' }[cur.kind]]);
          W.goal.done(cur.kind);
          ui.status(`سُجّل: عند \u2066${cur.u.toFixed(1)} V\u2069 تكون \u2066P ≈ ${P.toFixed(2)} W\u2069، والمصباح ${LOOKS[cur.kind]}. ${cur.kind === 'rated' ? 'هذه هي <b>الاستطاعة الاسمية</b> للمصباح. ' : ''}${S.seen.size < 3 ? 'اضبط توتراً آخر وجرّب.' : 'قارن الاستطاعة والإضاءة في المرات الثلاث: كلما ارتفع التوتر، كبرت الاستطاعة الفعلية، وأضاء المصباح أكثر.'}`);
          cur = null;
        };
        ui.controls.append(note('وُصلت الدارة بحسب المخطط، والزالقة في الطرف B حيث المقاومة الموصولة أكبر ما يمكن. <b>انقر على القاطعة</b> لتغلق الدارة، و<b>اسحب زالقة المقاومة المتغيرة</b> لتغيّر التوتر بين طرفي المصباح (أو استعمل شريط التمرير في الأسفل).'), sl.el,
          buttons([{ text: 'القاطعة', ghost: true, onClick: () => { sw.toggle(); judge(C); } }, { text: 'اقرأ المقياسين وسجّل…', onClick: start }, { text: 'استبدل بمصباح جديد', ghost: true, onClick: () => { L.broken = false; R.setPos(1); sw.closed = false; C.solve(); judge(C); } }]).el, choices.el);
        ui.data.append(tb.el);
        W = { status: (m) => ui.status(m), goal: goals(ui, [['rated', 'التوتر يساوي التوتر الاسمي \u20662.5 V\u2069'], ['low', 'التوتر أقل من \u20662.5 V\u2069'], ['high', 'التوتر أعلى قليلاً من \u20662.5 V\u2069 (دون أن يتجاوز \u20663 V\u2069)']]) };
        judge(C);
        void near;
      },
      update(dt) { C.update(dt); bench.update(dt); },
      debug: { C, R },
    };
  },
};
