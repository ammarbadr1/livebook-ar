// 图7.2-2 弹簧测力计 · 实验“用弹簧测力计测量力”。按课本的步骤：
//   1 认清测量范围和分度值  2 检查指针是否指在零刻度线，调零  3 用手拉挂钩到 1 N、3 N、5 N
//   4 (1) 挂文具袋，读 F₁  (2) 沿水平方向拖动桌上的文具袋，读 F₂  5 总结操作要求
// 板式测力计（课本图丙）：0~5 N，分度值 0.2 N，弹簧的伸长与拉力成正比（在弹性限度内）。拉过头弹簧会被拉坏（不再回到零）。
import * as THREE from 'three';
import { slider, buttons, goals, note, readout } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { stand } from './kit/props.js';
import { meterHanger, forceMeter, FM } from './kit/forcemeter.js';
import { paint, inked, hull } from '../live/ink.js';

const { MAX, PER_N, L } = FM;                              // 量程、每牛顿伸长、刻度板长
const BAG = 2.4, FS = 1.2, FK = 1.0, MBAG = BAG / 9.8;    // 文具袋重、最大静摩擦、滑动摩擦
const TOPY = 0.37;                                         // 吊挂点高度

export default {
  id: 'springscale',
  fig: '',
  title: 'قياس القوة بمقياس القوة النابضي',
  stampText: 'قياس',
  predict: {
    q: 'أكبر قيمة يقيسها مقياس قوة نابضي \u20665 N\u2069.<br>ماذا يحدث إذا شددناه باليد بقوة تتجاوز \u20665 N\u2069 بكثير؟',
    hint: 'القوى والتوازن · دراسة قوى الشد والضغط',
    options: ['تستمر القراءة في الزيادة، ولا يحدث شيء', 'قد يتلف النابض، فيصبح المقياس غير دقيق', 'يتوقف المؤشر عند \u20665 N\u2069 ولا يتحرك'],
    answer: 1,
  },
  conclusion: {
    page: 12, rect: [196, 94, 456, 262],       // 课本第 8 页
    quote: 'الأداة التي نقيس بها شدة القوة تُسمّى مقياس القوة. وضمن حد المرونة، كلما زادت قوة الشد في النابض زادت استطالته. وعند استعمال مقياس القوة النابضي يجب أولاً أن نعرف مجال قياسه. ولا يجوز أن تتجاوز القوة المؤثرة فيه أكبر قيمة يقيسها، وإلا تلف المقياس.',
    why: 'انتبه عند استعمال مقياس القوة النابضي: ① اعرف أولاً مجال القياس وأصغر تدريجة (هذا المقياس من 0 إلى \u20665 N\u2069، وكل قسم صغير \u20660.2 N\u2069)؛ ② تحقق قبل الاستعمال أن المؤشر على خط الصفر، وإلا فاضبطه على الصفر؛ ③ لا تتجاوز القوة المقيسة أكبر قيمة يقيسها المقياس؛ ④ عند القياس يكون محور النابض باتجاه القوة المقيسة؛ ⑤ عند القراءة يكون النظر عمودياً على خط التدريج. وعند جرّ حقيبة الأدوات أفقياً، يجب أن نجرّها أفقياً بسرعة ثابتة، حتى تساوي القراءة قوة احتكاك الطاولة بالحقيبة.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const st = stand({ height: 0.4, baseW: 0.14, baseD: 0.1 });
    st.position.set(-0.11 - st.rodX, 0, -0.055);
    meterHanger(st, 0, TOPY, -0.03);
    group.add(st);
    const sc = forceMeter();
    group.add(sc);
    // 文具袋
    const bag = new THREE.Group();
    const bagBody = inked(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.032, 0.038), paint(0x3f7cc4)), { width: 1.2 });
    bagBody.position.y = 0.016;
    const zip = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.002, 0.004), paint(0xd9d9d9));
    zip.position.y = 0.0325;
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.006, 0.0015, 6, 14), paint(0x2b2f3a));
    bag.add(bagBody, zip, loop);
    group.add(bag);
    const handTag = tag('اليد', 'pill');
    // 状态
    const S = { mode: 'hang', pull: 0, zero: 0.2, broken: false, hits: new Set(), bag: false, xr: 0.13, xb: -0.02, vb: 0, steady: 0, F: 0, drag: false };
    let W = null;
    const reading = () => S.F + S.zero + (S.broken ? 0.6 : 0);

    const layout = () => {
      if (S.mode === 'hang') {
        sc.rotation.z = 0;
        sc.position.set(0, TOPY, -0.03);
        S.F = S.bag ? BAG : S.pull;
        sc.set(S.F, S.zero + (S.broken ? 0.6 : 0), S.broken, S.zero);
        if (S.bag) { bag.visible = true; bag.rotation.set(0, 0, 0); bag.position.set(0, TOPY + sc.hookEnd - 0.036, -0.03); loop.position.set(0, 0.038, 0); }
        else bag.visible = false;
        handTag.loc(group, 0, TOPY + sc.hookEnd - 0.012, -0.012).text(S.bag ? '' : 'اسحب الخطاف');
      } else {
        // 测力计横放在桌面上（侧立，刻度朝着你），挂钩钩住文具袋，手拉圆环
        sc.rotation.z = -Math.PI / 2;
        sc.set(S.F, S.zero + (S.broken ? 0.6 : 0), S.broken, S.zero);
        sc.position.set(S.xr, 0.026, 0.1);
        bag.visible = true;
        bag.position.set(S.xb, 0, 0.1);
        loop.position.set(0.039, 0.016, 0); loop.rotation.set(Math.PI / 2, 0, 0);
        handTag.loc(group, S.xr + 0.012, 0.05, 0.1).text('اسحب الحلقة');
      }
    };
    // 水平时：圆环在 xr，挂钩在 xr − (板长 + 伸长)，钩住文具袋右端
    const hookOffset = () => 0.012 + L + 0.012 + 0.006;
    const pickHook = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
    pickHook.userData.pick = true;
    group.add(pickHook);
    // 调零螺母：左右拖就是拧（往右拧，弹簧上端升高，指针往上走）
    const pickNut = new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
    pickNut.userData.pick = true;
    group.add(pickNut);
    let setZero = () => {}, nut0 = null;

    const pointer = draggable(group, [{ obj: pickNut, plane: 'xy', offset: 0, hint: 'اسحب يميناً ويساراً: أدِر برغي الضبط على الصفر', enabled: () => S.mode === 'hang', onStart: (p) => { nut0 = p ? { x: p.x, v: S.zero } : null; }, onDrag: (p) => { if (nut0) setZero(clamp(nut0.v - (p.x - nut0.x) / 0.05 * 0.2, -0.4, 0.4)); } }, { obj: pickHook, plane: 'xy', offset: -0.03, onStart: () => { S.drag = true; }, onEnd: () => { S.drag = false; if (S.mode === 'hang' && !S.bag) S.pull = 0; }, onDrag: (p) => {
      if (S.mode === 'hang') {
        if (S.bag) return;
        // 手往下拉：拉力 = 伸长 / 每牛伸长
        const hook0 = TOPY - 0.012 - L - 0.012 - 0.006;
        S.pull = clamp((hook0 - p.y) / PER_N, 0, 6.6);
      } else S.xr = clamp(p.x, 0.2, 0.42);
    } }]);

    const status = (m) => W?.status(m);
    let asked = null, ask = () => {};

    return {
      group,
      size: { w: 0.42, d: 0.22, h: 0.4 },
      view: { elev: 14, azim: 0, lookY: 0.5, margin: 1.15 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 'r', label: 'التدريجة التي يشير إليها المؤشر', unit: 'N', secret: true }, { key: 'm', label: '' }]);
        const zero = slider('الضبط على الصفر (أدِر البرغي في الأعلى، أو اسحبه مباشرة)', { min: -40, max: 40, value: 20, fmt: () => 'انظر هل المؤشر مقابل خط الصفر', onInput: (v) => setZero(v / 100, true) });
        // 调零：面板滑块和拖螺母都走这里
        setZero = (v, fromSlider) => {
          if (S.bag || S.pull > 0.05 || S.mode !== 'hang') { zero.set(Math.round(S.zero * 100)); status('يُضبط الصفر و<b>المقياس غير مشدود</b>: أزِل أولاً الشيء المعلّق، وعلّق المقياس شاقولياً ثم اضبطه.'); return; }
          const was = S.zero;
          S.zero = Math.abs(v) < 0.025 ? 0 : Math.round(v * 100) / 100;
          if (!fromSlider || S.zero === 0) zero.set(Math.round(S.zero * 100));
          if (S.zero === 0 && was !== 0) { W.goal.done('zero'); status('انطبق المؤشر على خط الصفر. الآن اسحب الخطاف في الأسفل نحو الأسفل حتى \u20661 N\u2069 و\u20663 N\u2069 و\u20665 N\u2069، لتشعر بهذه القوى.'); }
        };
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        ask = (id, q, opts0, right0, ok, hint) => { const order = opts0.map((_, i) => i).sort(() => Math.random() - 0.5); const opts = order.map((i) => opts0[i]), right = order.indexOf(right0); asked = { id, opts, right, ok, hint }; status(q); choices.btns.forEach((b, j) => (b.textContent = opts[j])); choices.el.hidden = false; };
        const answer = (j) => { if (!asked) return; if (j !== asked.right) return status(asked.hint); choices.el.hidden = true; W.goal.done(asked.id); if (asked.id === 'f1' || asked.id === 'f2') out.reveal('r'); const a = asked; asked = null; status(a.ok); };
        const acts = buttons([
          { text: 'علّق حقيبة الأدوات', onClick: () => {
            if (S.mode !== 'hang') return status('أعِد المقياس أولاً إلى الحامل الحديدي.');
            if (S.zero !== 0 || S.broken) return status(S.broken ? 'تلف النابض، فالقياس غير دقيق؛ بدّله بمقياس جديد.' : 'المؤشر ليس مقابل خط الصفر بعد، فالقوة المقيسة لن تكون دقيقة؛ <b>اضبطه على الصفر أولاً</b>.');
            S.bag = true; S.pull = 0; layout();
            setTimeout(() => ask('f1', 'بعد أن تسكن حقيبة الأدوات، انظر إلى أي قسم يشير المؤشر: <b>\u2066F₁ = ?\u2069</b>', ['2.4 N', '2.2 N', '12 N'], 0, 'صحيح: \u2066F₁ = 2.4 N\u2069 (قسمان صغيران تحت \u20662 N\u2069، وكل قسم صغير \u20660.2 N\u2069).', 'عُدّ مرة أخرى: كل قسم صغير \u20660.2 N\u2069، فكم قسماً تحت \u20662 N\u2069 يشير إليه المؤشر؟'), 900);
          } },
          { text: 'اسحب حقيبة الأدوات أفقياً', ghost: true, onClick: () => {
            if (S.zero !== 0 || S.broken) return status(S.broken ? 'تلف النابض؛ بدّله بمقياس جديد.' : 'اضبطه على الصفر أولاً.');
            S.mode = 'flat'; S.bag = false; S.xr = 0.24; S.xb = 0.24 - hookOffset() - 0.035; S.vb = 0; S.F = 0; layout();
            look([0.12, 0.03, 0.1], [0, 0.55, 1], 0.8, () => back());       // 镜头移到桌面上
            status('وُضع المقياس أفقياً، وعُلّق بحقيبة الأدوات على الطاولة. <b>اضغط على الحلقة واسحب نحو اليمين</b>، لتتحرك الحقيبة على الطاولة بسرعة ثابتة.');
          } },
          { text: 'أعِده إلى الحامل الحديدي', ghost: true, onClick: () => { S.mode = 'hang'; S.bag = false; S.pull = 0; layout(); back(); status('المقياس معلّق شاقولياً على الحامل الحديدي.'); } },
          { text: 'بدّله بمقياس جديد', ghost: true, onClick: () => { S.broken = false; S.zero = 0.2; zero.set(20); if (S.mode !== 'hang') back(); S.mode = 'hang'; S.bag = false; layout(); status('بُدّل المقياس بمقياس جديد، ومؤشره أيضاً ليس مقابل خط الصفر؛ تذكّر أن تضبطه على الصفر أولاً.'); } },
        ]);
        ui.controls.append(acts.el, zero.el, out.el, choices.el, note('اسحب <b>برغي الضبط</b> في الأعلى يميناً ويساراً لتضبط الصفر؛ واسحب <b>الخطاف</b> لتشدّ باليد نحو الأسفل؛ وعند السحب الأفقي اسحب <b>الحلقة</b>.'));
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['div', 'تعرّف إلى مجال القياس وأصغر تدريجة'], ['zero', 'تحقق أن المؤشر مقابل خط الصفر، واضبطه على الصفر'], ['feel', 'شُدّ الخطاف باليد حتى \u20661 N\u2069 و\u20663 N\u2069 و\u20665 N\u2069'], ['f1', 'علّق حقيبة الأدوات واقرأ \u2066F₁\u2069'], ['f2', 'اسحب حقيبة الأدوات أفقياً بسرعة ثابتة، واقرأ \u2066F₂\u2069']]) };
        layout();
        ask('div', 'انظر أولاً إلى مقياس القوة النابضي هذا: أكبر قيمة يقيسها \u20665 N\u2069. <b>كم نيوتن يمثّل كل قسم صغير؟</b>', ['0.1 N', '0.2 N', '0.5 N'], 1, 'صحيح: بين كل نيوتنين متتاليين 5 أقسام صغيرة، وكل قسم \u20660.2 N\u2069. انظر الآن إلى المؤشر: هل هو على خط الصفر؟', 'عُدّ كم قسماً صغيراً بين 0 و\u20661.0\u2069.');
      },
      update(dt) {
        if (S.mode === 'flat') {
          // 弹簧拉力 F = k·(伸长)；文具袋：静摩擦最大 1.2 N，滑动后摩擦 1.0 N
          const k = 1 / PER_N;
          const ext = S.xr - hookOffset() - (S.xb + 0.035);
          S.F = Math.max(0, ext * k);
          if (S.vb === 0 && S.F <= FS) { /* 静止 */ }
          else {
            const a = (S.F - FK) / MBAG - S.vb * 6;          // 加一点阻尼，让拖动平稳一些
            S.vb = Math.max(0, S.vb + a * dt);
            S.xb += S.vb * dt;
            if (S.vb < 0.002 && S.F < FK) S.vb = 0;
          }
          if (S.vb > 0.01 && Math.abs(S.F - FK) < 0.15) S.steady += dt; else S.steady = Math.max(0, S.steady - dt * 2);
          // 文具袋匀速移动了一会儿：让学生读此时的示数
          if (S.steady > 0.6 && !asked && W && !W.goal.has('f2')) {
            S.steady = -99;
            ask('f2', 'تتحرك حقيبة الأدوات على الطاولة بسرعة ثابتة. <b>كم قراءة المقياس الآن \u2066F₂ = ?\u2069</b>', ['1.0 N', '1.2 N', '2.4 N'], 0, 'صحيح: \u2066F₂ = 1.0 N\u2069. عند السحب بسرعة ثابتة تتساوى قوة شد المقياس وقوة احتكاك الطاولة بالحقيبة، وهي أصغر كثيراً من ثقلها \u20662.4 N\u2069.', 'انظر أين يتوقف المؤشر عندما تتحرك الحقيبة بسرعة ثابتة. في لحظة بدء السحب تكون القراءة أكبر قليلاً، لأن الحركة لم تصبح منتظمة بعد.');
          }
          if (S.F > MAX * 1.1) S.broken = true;
        } else if (S.mode === 'hang' && !S.bag) {
          S.F = S.pull;
          for (const f of [1, 3, 5]) if (Math.abs(S.pull - f) < 0.1 && S.drag) S.hits.add(f);
          if (S.hits.size === 3 && W && !W.goal.has('feel')) { W.goal.done('feel'); status('شددت حتى \u20661 N\u2069 و\u20663 N\u2069 و\u20665 N\u2069: كلما زادت قوة الشد استطال النابض أكثر. الآن انقر «علّق حقيبة الأدوات».'); }
          if (S.pull > 5.2 && S.pull <= 6 && S.drag) status('<b>تجاوزت أكبر قيمة يقيسها المقياس!</b> لا تشدّ أكثر، وإلا تلف النابض.');
          if (S.pull > 6 && !S.broken) { S.broken = true; status('<b>تلف النابض:</b> بعد الإفلات لم يعد المؤشر إلى خط الصفر. لا يجوز أن تتجاوز القوة المؤثرة في مقياس القوة أكبر قيمة يقيسها. انقر «بدّله بمقياس جديد».'); }
        }
        layout();
        group.worldToLocal(sc.nut.getWorldPosition(pickNut.position));
        pickHook.position.set(S.mode === 'hang' ? 0 : S.xr, S.mode === 'hang' ? TOPY + sc.hookEnd : 0.026, S.mode === 'hang' ? -0.03 : 0.1);
        W?.out.set('r', Math.max(0, reading()).toFixed(1));
        W?.out.set('m', S.broken ? 'تلف النابض' : S.mode === 'flat' ? (S.vb > 0.005 ? 'الحقيبة تتحرك' : 'الحقيبة لا تتحرك') : S.bag ? 'حقيبة الأدوات معلّقة' : S.pull > 0.05 ? 'اليد تشدّ' : '');
      },
      debug: { S },
    };

  },
};
