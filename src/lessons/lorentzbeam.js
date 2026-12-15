import * as THREE from 'three';
import { electronBeamRig } from './kit/electronBeamRig.js';
import { traceBeam, coilField } from './kit/electronBeam.js';
import { beamDiagrams } from './kit/electronBeamDiagram.js';
import { draggable, clamp } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { h, table } from './kit/ui.js';

const conclusionQuote = 'في التجربة السابقة، دون حقل مغناطيسي يكون مسار حزمة الإلكترونات مستقيماً. وبعد إضافة الحقل المغناطيسي يصبح مسار الحزمة دائرة. وعندما تبقى سرعة خروج الحزمة ثابتة وتكبر شدة الحقل المغناطيسي، يصغر نصف قطر هذه الدائرة؛ وعندما تبقى شدة الحقل ثابتة وتكبر سرعة خروج الحزمة، يكبر نصف قطر الدائرة.';

export default {
  id: 'lorentzbeam',
  fig: '',
  title: 'جهاز عرض قوة لورنتز',
  stampText: 'رصد',
  predict: {
    q: 'تخرج حزمة الإلكترونات نحو اليسار، والحقل المغناطيسي متجه منك نحو خلف الحبابة الزجاجية، فإلى أي جهة تنحني الحزمة؟',
    options: ['نحو الأعلى', 'نحو الأسفل', 'تبقى مستقيمة'],
    answer: 0,
    hint: 'الإلكترون سالب الشحنة، فحدّد أولاً جهة السرعة وجهة الحقل.',
  },
  conclusion: {
    page: 19, rect: [63.59, 56.36, 378.51, 161.47],
    quote: conclusionQuote,
    why: 'عند الدخول عمودياً، يتحرك الإلكترون حركة دائرية في الحقل المغناطيسي المنتظم. فإذا بقيت السرعة ثابتة، كلما قوي الحقل صغر نصف القطر؛ وإذا بقي الحقل ثابتاً، كلما زادت سرعة الإلكترون كبر نصف القطر. وعند الدخول مائلاً، تتركب الحركة على امتداد الحقل مع الحركة الدائرية العمودية عليه فتعطي مساراً حلزونياً؛ وعند الدخول موازياً لا توجد قوة مغناطيسية. وما يضيء في الحبابة الزجاجية هو مسار يُظهره غاز مخلخل، فلا تعدّ الشريط الضوئي المرئي إلكتروناً واحداً يتحرك ببطء.',
    src: 'تجارب إضافية · الكهرباء والمغناطيسية',
  },
  create(ctx) {
    const rig = electronBeamRig(), diagram = beamDiagrams();
    const initial = { on: false, volts: 150, amps: 0, angle: 0, polarity: -1 };
    const state = { ...initial };
    const feedback = h('p', { class: 'status', 'aria-live': 'polite' });
    const legend = h('p', { class: 'note' });
    let ui, orbit = null, previous = null, startValue, startY, before;
    const records = table(['التوتر \u2066/ V\u2069', 'تيار التهييج \u2066/ A\u2069', 'الحقل المغناطيسي', 'الزاوية', 'المسار']);
    const history = h('details', { hidden: true }, h('summary', {}, 'سجل الرصد'), records.el);
    const noFieldVolts = new Set(), speedFields = new Set(), directionFields = new Set();
    let matchedInward = false, comparedCurrent = false, sawInward = false, unlocked = false;
    let lastRow = '';
    const field = () => state.on ? state.polarity * coilField(state.amps) : 0;
    const fullCircle = trace => trace?.kind === 'circle' && !trace.hitWall;
    function nextAction() {
      if (unlocked) return 'اكتملت المقارنات، فيمكنك رؤية الاستنتاج.';
      if (!state.on) return 'انقر على مفتاح التغذية، وارصد حزمة الإلكترونات.';
      if (!state.volts) return 'اسحب زر توتر التسريع نحو الأعلى، ليطلق مدفع الإلكترونات حزمة.';
      const setting = state.polarity * state.amps;
      if (speedFields.has(setting)) return 'أبقِ التيار والتوتر ثابتين، واسحب زر زاوية الفوهة للأعلى وللأسفل، وقارن المسارين في الاتجاهين.';
      if (state.angle) return 'أعِد زاوية الفوهة إلى \u20660°\u2069، لتخرج الحزمة نحو اليسار.';
      if (!matchedInward) {
        if (!noFieldVolts.has(state.volts)) return 'أبقِ التوتر ثابتاً، واضبط تيار التهييج على \u20660 A\u2069، لترى أولاً المسار دون حقل مغناطيسي.';
        if (state.polarity > 0) return 'انقر على عاكس الاتجاه ليعود إلى وضع «نحو الداخل»، وتحقق إلى أي جهة تنحني الحزمة الخارجة نحو اليسار.';
        return 'أبقِ التوتر وجهة الفوهة ثابتين، واسحب زر تيار التهييج نحو الأعلى، وانظر إلى أي جهة ينحني المستقيم.';
      }
      if (!fullCircle(orbit)) {
        if (state.polarity > 0) return 'انقر على عاكس الاتجاه ليعود إلى وضع «نحو الداخل»، لتنحني الحزمة نحو داخل الحبابة الزجاجية.';
        return 'اضبط تيار التهييج على \u20662.00 A\u2069، لتظهر في الحبابة الزجاجية دائرة كاملة.';
      }
      if (!comparedCurrent) return 'أبقِ التوتر ثابتاً، واسحب زر تيار التهييج للأعلى وللأسفل، وقارن نصفي قطري الدائرتين الكاملتين.';
      return 'أبقِ تيار التهييج ثابتاً، واسحب زر توتر التسريع للأعلى وللأسفل، وقارن نصفي قطري الدائرتين الكاملتين.';
    }
    function record(key, old, reference) {
      const setting = state.polarity * state.amps;
      if (orbit) {
        if (!setting && !state.angle) noFieldVolts.add(state.volts);
        if (setting < 0 && !state.angle) {
          sawInward = true;
          if (noFieldVolts.has(state.volts)) matchedInward = true;
        }
        // 只比较一次拖动的起点和松手档位，经过的中间刻度不算另一次实验。
        if (matchedInward && old !== state[key] && reference) {
          const twoCircles = fullCircle(reference) && fullCircle(orbit);
          if (key === 'amps' && twoCircles) comparedCurrent = true;
          if (comparedCurrent && key === 'volts' && twoCircles) speedFields.add(setting);
          if (comparedCurrent && key === 'angle' && setting) directionFields.add(setting);
          if (!unlocked && speedFields.has(setting) && directionFields.has(setting)) {
            unlocked = true;
            ui.unlock();
            ui.need('');
          }
        }
        const row = [String(state.volts), state.amps.toFixed(2), !setting ? 'لا يوجد' : setting < 0 ? 'نحو الداخل' : 'نحو الخارج',
          state.angle + '°', orbit.kind === 'line' ? 'مستقيم' : orbit.kind === 'helix' ? 'حلزوني' : orbit.hitWall ? 'قوس دائري' : 'دائرة'];
        if (lastRow !== row.join('/')) {
          lastRow = row.join('/');
          records.add(row);
          history.hidden = false;
        }
      }
      ui.observePrediction(sawInward ? 'عندما يكون الحقل نحو الداخل، تنحني الحزمة الخارجة نحو اليسار نحو الأعلى.' :
        'في وضع «نحو الداخل» اضبط الفوهة على \u20660°\u2069، لتدخل الحزمة الحقل، ثم قارن بتوقّعك.');
      ui.status(nextAction());
    }
    function refresh() {
      const B = field(), emitted = state.on && state.volts > 0;
      orbit = emitted ? traceBeam({ voltage: state.volts, field: B, angle: state.angle }) : null;
      rig.show({ ...state, field: B });
      rig.beam(orbit, emitted);
      diagram.drawHand({ field: B, emitted, angle: state.angle });
      diagram.drawPlots(orbit, previous);
      legend.textContent = !orbit ? (previous ? 'يحتفظ الخط المتقطع بمسار الحزمة قبل اختفائها.' : '') : previous ? 'الخط المتصل هو المسار الحالي، والمتقطع هو المسار قبل الضبط السابق.' : 'الخط المتصل هو مسار حزمة الإلكترونات في الحبابة الزجاجية.';
    }
    const enter = () => { if (ui.step !== 1) ui.go(1); };
    function explain(key, old) {
      if (!state.on) return 'فُصلت التغذية، فلا توجد حزمة إلكترونات في الحبابة الزجاجية.';
      if (!state.volts) return 'توتر التسريع صفر، فلا تُرى الحزمة. ارفع التوتر لترى المسار.';
      if (!state.amps) return key === 'polarity' ? 'تيار التهييج صفر، فبعد عكس الاتجاه يبقى المسار مستقيماً. زد تيار التهييج وجرّب مرة أخرى.' : 'لا تيار في الوشيعتين، فتخرج الحزمة من الفوهة على خط مستقيم.';
      if (state.angle === 90) return 'الفوهة على امتداد محور الوشيعتين، فتتجه الحزمة على خط مستقيم نحو الجدار الأمامي للحبابة.';
      if (state.angle) return 'يدور الإلكترون ويتحرك في الوقت نفسه نحو مقدمة الحبابة، فيترك مساراً حلزونياً.';
      const up = field() < 0, direction = up ? 'نحو الأعلى' : 'نحو الأسفل';
      if (key === 'polarity') return 'انعكس الحقل، فصارت الحزمة تنحني ' + direction + '، ونصف قطر المسار الدائري لم يتغير.';
      if (key === 'amps' && old > 0 && state.amps !== old) return state.amps > old ? 'سرعة خروج الإلكترونات ثابتة، والحقل اشتد، فصغر نصف قطر المسار الدائري.' : 'سرعة خروج الإلكترونات ثابتة، والحقل ضعف، فكبر نصف قطر المسار الدائري.';
      if (key === 'volts' && old > 0 && state.volts !== old) return state.volts > old ? 'الحقل ثابت، والإلكترونات أسرع، فكبر نصف قطر المسار الدائري.' : 'الحقل ثابت، والإلكترونات أبطأ، فصغر نصف قطر المسار الدائري.';
      return 'تنحني الحزمة من الفوهة ' + direction + '، ' + (orbit.hitWall ? 'ولا تترك حتى جدار الحبابة إلا قوساً دائرياً.' : 'وتشكّل داخل الحبابة دائرة.');
    }
    function change(key, value, old, reference) {
      if (state[key] === value) return;
      state[key] = value;
      previous = reference;
      refresh();
      feedback.textContent = explain(key, old);
    }
    const hint = text => () => ui?.step === 1 ? text : '';
    function dial(obj, key, max, step, unitsPerMetre, action) {
      return { obj, plane: 'xy', offset: obj.position.z, hint: hint(action),
        onStart(p) { enter(); startValue = state[key]; startY = p.y; before = orbit; },
        onEnd() { record(key, startValue, before); },
        onDrag(p) {
          const v = startValue + (p.y - startY) * unitsPerMetre;
          change(key, clamp(Math.round(v / step) * step, 0, max), startValue, before);
        },
      };
    }
    const controls = [
      dial(rig.current, 'amps', 4, 0.25, 50, 'اسحب للأعلى وللأسفل: اضبط تيار التهييج'),
      dial(rig.voltage, 'volts', 300, 25, 3750, 'اسحب للأعلى وللأسفل: اضبط توتر التسريع'),
      dial(rig.turn, 'angle', 90, 15, 1500, 'اسحب للأعلى وللأسفل: أدِر الفوهة'),
    ];
    const tip = ctx.tag('', 'pill');
    const canvas = document.getElementById('c');
    const clearTip = () => tip.loc(rig.group, 0, -9, 0);
    canvas.addEventListener('pointerleave', clearTip);
    // 旋钮上方紧邻读数窗，把提示条放到仪表上沿之外。
    const dialTip = { loc(obj, x, y, z) { return tip.loc(obj, x, y < 0 ? y : 0.13, z); } };
    const pointer = draggable(rig.group, controls, { tip: dialTip, taps: [
      { obj: rig.power, hint: hint('انقر: شغّل التغذية أو افصلها'), onTap() { enter(); change('on', !state.on, state.on, orbit); record(); } },
      { obj: rig.polarity, hint: hint('انقر: اعكس الحقل'), onTap() { enter(); change('polarity', -state.polarity, state.polarity, orbit); record(); } },
    ] });
    function reset() {
      Object.assign(state, initial);
      noFieldVolts.clear(); speedFields.clear(); directionFields.clear();
      lastRow = ''; records.clear(); history.hidden = true;
      sawInward = matchedInward = comparedCurrent = unlocked = false;
      previous = before = null;
      feedback.textContent = 'فُصلت التغذية، فلا توجد حزمة إلكترونات في الحبابة الزجاجية.';
      clearTip();
      ui?.relock(); ui?.observePrediction(''); refresh();
      if (ui) { ui.status(nextAction()); ui.fold(false); ctx.reframe(); }
    }
    reset();
    const test = (name, verify) => ({ name, run() { if (!verify()) throw Error(name); } });
    // 旋钮绕固定轴转动。鼠标目标为相对位移，不能用会追着拾取体平移的锚点。
    function turn(name, control, dy) {
      const from = control.obj.position, to = from.clone(); to.y += dy;
      const step = qaFlow(pointer, [{ name, drag: control.obj, to }])[0];
      step.run = () => { control.onStart(from); control.onDrag(to); control.onEnd(); };
      return step;
    }
    const tap = (name, obj) => qaFlow(pointer, [{ name, tap: obj }])[0];
    return {
      group: new THREE.Group().add(rig.group), pointer, reset, toggles: [],
      size: { w: 0.50, d: 0.36, h: 0.38 },
      view: { elev: 10, azim: -7, lookY: 0.185, frameMargin: 1.03 },
      mount(panel) {
        ui = panel;
        ui.status(nextAction());
        ui.controls.append(feedback, diagram.hand);
        ui.data.previousElementSibling.textContent = 'مقارنة المسارات (توضيحي)';
        ui.data.before(diagram.plots, legend); ui.data.append(history);
        ui.data.after(h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        ui.el.querySelector('.answer').style.paddingBottom = '90px';
        ui.observePrediction('');
      },
      update() { tip.show(ui?.step === 1); },
      dispose() { canvas.removeEventListener('pointerleave', clearTip); pointer.dispose(); rig.dispose(); },
      debug: {
        get state() { return { ...state, radius: orbit?.radius, kind: orbit?.kind, unlocked }; },
        qa: [
          tap('شغّل التغذية وارصد المستقيم دون حقل', rig.power),
          test('المسار مستقيم دون حقل', () => orbit?.kind === 'line' && !field() && ui.step === 1),
          tap('جرّب العكس عندما يكون التيار صفراً', rig.polarity),
          test('العكس دون أثر مع تلميح للتصحيح', () => orbit.kind === 'line' && feedback.textContent.includes('يبقى المسار مستقيماً')),
          turn('أضف تياراً في وضع «نحو الخارج»', controls[0], 0.025),
          test('في وضع «نحو الخارج» تنحرف نحو الأسفل وتصطدم بالجدار، والتوقع ما زال بانتظار التحقق', () => orbit.hitWall && orbit.points[5].y < orbit.points[0].y && !sawInward && !matchedInward && !unlocked),
          turn('انتقل إلى الدخول المائل', controls[2], 0.02),
          tap('في الدخول المائل بدّل إلى وضع «نحو الداخل»', rig.polarity),
          test('الدخول المائل لا يتحقق من توقّع الخروج الأفقي', () => orbit.kind === 'helix' && orbit.points[10].z > 0 && !sawInward),
          turn('مع إبقاء الدخول المائل غيّر التوتر', controls[1], 0.0133),
          turn('عُد إلى الخروج الأفقي', controls[2], -0.02),
          test('الانحراف الأفقي نحو الداخل يتحقق من التوقع، والتوترات المختلفة لا تكمل المقارنة دون حقل', () => sawInward && !matchedInward),
          turn('استعد التوتر المستعمل عند الرصد دون حقل', controls[1], -0.0133),
          test('في حقل \u2066150 V\u2069 و\u20661.25 A\u2069 نحو الداخل تظهر دائرة كاملة، ويبقى مطلوباً مقارنة نصف القطر', () => state.volts === 150 && state.amps === 1.25 && fullCircle(orbit) && orbit.points[5].y > orbit.points[0].y && matchedInward && !comparedCurrent && !unlocked),
          turn('قوِّ الحقل فقط', controls[0], 0.015),
          test('الدائرتان الكاملتان عند التوتر نفسه مختلفتان في نصف القطر', () => comparedCurrent && orbit.radius < previous.radius && !unlocked),
          turn('ارفع توتر التسريع فقط', controls[1], 0.0267),
          test('في الحقل نفسه، الأسرع دائرته أكبر، ويبقى مطلوباً مقارنة الجهة', () => orbit.radius > previous.radius && speedFields.has(-state.amps) && !unlocked),
          tap('اعكس الحقل', rig.polarity),
          test('بعد العكس يتساوى نصف القطر، وينتهي الجزء المرئي عند جدار الحبابة السفلي', () => orbit.points[5].y < orbit.points[0].y && orbit.hitWall && orbit.radius === previous.radius),
          turn('غيّر الجهة في حقل نحو الخارج', controls[2], 0.02),
          test('يجب أن يكون الحقل واحداً في مقارنتي المقدار والجهة', () => orbit.kind === 'helix' && !unlocked),
          tap('عُد إلى الحقل المستعمل عند مقارنة السرعة', rig.polarity),
          turn('انتقل إلى الخروج على امتداد المحور', controls[2], 0.04),
          test('على امتداد المحور لا يوجد انحراف، واكتملت المقارنات الأربع', () => orbit.kind === 'line' && state.angle === 90 && field() < 0 && unlocked),
          turn('اخفض توتر التسريع إلى الصفر', controls[1], -0.08),
          test('عند التوتر الصفري تختفي الحزمة ويبقى الحقل', () => !orbit && field() < 0 && feedback.textContent.includes('التوتر صفر')),
          tap('افصل التغذية', rig.power),
          test('فُصلت التغذية وزال الحقل، وحُفظ سجل الرصد', () => !orbit && !field() && records.rows.length >= 6),
          test('اكشف نص الكتاب وتحقق منه', () => {
            ui.go(2);
            ui.el.querySelector('.flap-front').click();
            const answer = ui.el.querySelector('.flap.open .answer');
            const hasOriginal = answer?.querySelector('.page-crop') || answer?.querySelector('blockquote')?.textContent === conclusionQuote;
            return hasOriginal && answer.querySelector('.verdict')?.textContent.includes('الحزمة الخارجة نحو اليسار تنحني نحو الأعلى');
          }),
          test('إعادة كل شيء تعيد صفحة التوقع', () => { reset(); return ui.step === 0 && !orbit && !previous && !unlocked && !state.amps && state.angle === 0 && !records.rows.length; }),
        ],
      },
    };
  },
};
