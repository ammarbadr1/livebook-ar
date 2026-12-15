import { LongitudinalSpring } from './kit/longitudinalSpring.js';
import { longitudinalSpringRig, LONGITUDINAL_SCALE, LONGITUDINAL_MARKER } from './kit/longitudinalSpringRig.js';
import { draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, h } from './kit/ui.js';

export default {
  id: 'longitudinalwave',
  fig: '',
  title: 'رصد الموجة في نابض',
  stampText: 'عرض',
  predict: {
    q: 'ندفع الطرف الأيسر للنابض ونسحبه على امتداد محوره، فما الذي ينتقل إلى البعيد؟',
    options: ['تغيّر التضاغط والتخلخل', 'اللفة نفسها من الطرف الأيسر', 'النابض كله ينزاح نحو اليمين'],
    answer: 0,
  },
  conclusion: {
    crops: [
      { page: 68, rect: [216.5, 695.51, 537.55, 760.28] },
      { page: 69, rect: [63.66, 56.13, 378.58, 98.24] },
    ],
    quote: 'في الموجة المبينة، تهتز النقاط المادية يميناً ويساراً، والموجة تنتشر نحو اليمين، والجهتان على مستقيم واحد. والموجة التي تكون فيها جهة اهتزاز النقاط المادية وجهة انتشار الموجة على مستقيم واحد تُسمّى موجة طولية.',
    why: 'تحرّك اليد على امتداد المحور اللفة القريبة، والقريبة تحرّك البعيدة. فينتشر تغيّر التضاغط والتخلخل على امتداد النابض، والحلقة الحمراء هي اللفة نفسها دائماً، وتتحرك ذهاباً وإياباً حول موضع معين. وطرف هذا الجهاز الأيمن حر، فتنعكس الموجة عند وصولها إليه؛ والموجة الراجعة ليست نابضاً جديداً، ولا تعني أن الحلقة الحمراء انتقلت مع الموجة.',
    src: 'تجارب إضافية · الاهتزازات والأمواج',
  },
  create(ctx) {
    const model = new LongitudinalSpring(),
      rig = longitudinalSpringRig(model),
      { group } = rig;
    let ui, aim, report, motion, direction;
    let near = false,
      held = false,
      lastFrame = null;
    let swings = [],
      nearArrival = null,
      farArrival = null,
      compressed = false,
      sparse = false;
    let redSwings = [],
      nearSince = 0;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'drive', title: 'ادفع الطرف الأيسر واسحبه', todo: 'اسحب اليد عند الطرف الأيسر يميناً ويساراً على امتداد المحور، وانظر كيف ينتقل التضاغط والتخلخل نحو اليمين.', target: () => aim },
        {
          id: 'marker',
          title: 'ارصد الحلقة الحمراء',
          todo: 'انقر على الحلقة الحمراء الأصلية لتقترب، وتابع الدفع والسحب، وقارن موضعها بالخط الأحمر الثابت.',
          target: () => aim,
        },
        {
          id: 'compare',
          title: 'قارن الجهتين',
          todo: 'سجّل في الدفتر كيف تتحرك الحلقة الحمراء، وما علاقة حركتها بجهة الانتشار.',
          target: () => aim,
        },
      ],
    });
    const say = (text, object = null) => {
      aim = object;
      bar.say(text);
    };
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    function guide() {
      if (bar.finished) return say('حُفظ السجل. يمكنك متابعة الدفع والسحب، ورصد الموجة الراجعة من الطرف الحر؛ والحلقة الحمراء ما زالت اللفة الأصلية.');
      if (!bar.has('drive')) {
        if (swings.length >= 4 && (!compressed || !sparse))
          return say('دفعت وسحبت ذهاباً وإياباً. أسرع قليلاً، ليتتابع التضاغط والتخلخل نحو اليمين؛ ولا تتوقف عند جهة واحدة.', rig.hand);
        return say('أمسك اليد عند الطرف الأيسر، وادفعها واسحبها يميناً ويساراً على امتداد النابض مرتين، ثم أعِدها إلى خط البداية الأخضر؛ وانظر كيف ينتقل التضاغط والتخلخل نحو اليمين.', rig.hand);
      }
      if (!bar.has('marker')) {
        if (!near) return say('انتقل تغيّر التضاغط والتخلخل إلى البعيد. انقر على الحلقة الحمراء على النابض لتقترب، فهي اللفة الأصلية نفسها.', rig.marker);
        return say('تابع دفع اليد عند الطرف الأيسر وسحبها يميناً ويساراً؛ وانظر كيف تتحرك الحلقة الحمراء نحو الجهتين بالنسبة إلى الخط الأحمر الثابت. وعندما تتوقف اليد تبقى ممسكة بالطرف الأيسر.', rig.hand);
      }
      say('رأيت الحلقة الحمراء الأصلية تتحرك ذهاباً وإياباً. افتح الدفتر، وقارن حركة الحلقة الحمراء بجهة انتشار تغيّر التضاغط والتخلخل.');
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      enter();
      if (!near) {
        redSwings = [];
        nearSince = model.time;
      }
      near = true;
      bar.near(true);
      // Keep the original hand and marked turn together in view, so observing
      // the marker never strands the student away from the wave source.
      ctx.look([-0.18, rig.axisY, 0], [0, 0.7, 1], Math.max(0.68, 0.31 * ctx.camera.aspect), leave);
      guide();
    }
    const manip = draggable(
      group,
      [
        {
          obj: rig.hand,
          anchor: rig.hand,
          plane: 'xz',
          offset: rig.hand.position.y,
          keepOffset: true,
          onStart() {
            enter();
            held = true;
          },
          onDrag(p) {
            model.setHand((p.x - rig.left) / LONGITUDINAL_SCALE);
          },
          onEnd() {
            held = false;
            // Releasing the pointer stops moving the depicted hand; it still grips
            // the spring. No automatic snap to a new centre and no deletion of waves.
            model.setHand(model.q[0]);
            guide();
          },
        },
      ],
      { highlight: true, taps: [{ obj: rig.marker, onTap: inspect }] },
    );

    function readMotion() {
      const hand = model.q[0],
        sign = hand > 0.03 ? 1 : hand < -0.03 ? -1 : 0;
      if (sign && swings.at(-1) !== sign) {
        swings.push(sign);
        if (swings.length > 4) swings.shift();
      }
      const nearStrain = (model.q[17] - model.q[16]) / model.pitch;
      const farStrain = (model.q[57] - model.q[56]) / model.pitch;
      if (nearArrival === null && Math.abs(nearStrain) > 0.07) nearArrival = model.time;
      if (farArrival === null && Math.abs(farStrain) > 0.07) farArrival = model.time;
      if (farStrain < -0.07) compressed = true;
      if (farStrain > 0.07) sparse = true;
      if (
        !bar.has('drive') &&
        swings.length >= 4 &&
        compressed &&
        sparse &&
        nearArrival !== null &&
        farArrival > nearArrival + 0.1
      ) {
        bar.done('drive');
        if (!held) guide();
      }
      // Do not count a moment glimpsed during the camera move as an observation.
      // Three alternating sides describe one complete out-and-back, not a single crossing.
      if (near && model.time - nearSince > 0.8 && bar.has('drive') && !bar.has('marker')) {
        const q = (model.q[LONGITUDINAL_MARKER] + model.q[LONGITUDINAL_MARKER + 1]) / 2;
        const side = q < -0.006 ? -1 : q > 0.006 ? 1 : 0;
        if (side && side !== redSwings.at(-1)) redSwings.push(side);
        if (redSwings.length >= 3) {
          bar.done('marker');
          if (report) report.hidden = false;
          if (!held) guide();
        }
      }
    }
    function reset() {
      model.reset();
      swings = [];
      nearArrival = farArrival = null;
      compressed = sparse = held = false;
      redSwings = [];
      nearSince = 0;
      lastFrame = null;
      if (motion) motion.value = '';
      if (direction) direction.value = '';
      if (report) report.hidden = true;
      bar.undo('drive', 'marker', 'compare');
      rig.pose();
      if (near) leave();
      else guide();
    }
    return {
      group,
      pointer: manip,
      card: false,
      toggles: ['steps'],
      size: { w: 0.94, d: 0.24, h: 0.1 },
      view: { elev: 36, azim: 0, margin: 1.05 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        motion = h(
          'select',
          { 'aria-label': 'كيف تتحرك الحلقة الحمراء' },
          h('option', { value: '' }, 'كيف تتحرك الحلقة الحمراء؟'),
          h('option', { value: 'oscillate' }, 'ذهاباً وإياباً على امتداد محور النابض'),
          h('option', { value: 'travel' }, 'تتحرك دائماً نحو اليمين مع التضاغط'),
          h('option', { value: 'still' }, 'ثابتة، والحلقات الأخرى فقط تتحرك'),
        );
        direction = h(
          'select',
          { 'aria-label': 'جهة الاهتزاز وجهة الانتشار' },
          h('option', { value: '' }, 'ما العلاقة بين جهة الاهتزاز وجهة الانتشار؟'),
          h('option', { value: 'parallel' }, 'على مستقيم واحد'),
          h('option', { value: 'perpendicular' }, 'متعامدتان'),
        );
        for (const el of [motion, direction]) el.addEventListener('change', () => bar.undo('compare'));
        report = h(
          'div',
          {},
          note('املأ بحسب حركة النابض الأصلي قبل قليل، ولا حاجة إلى قياس سرعة الموجة أو استعمال أدوات أخرى.'),
          h('div', { class: 'read-row' }, motion),
          h('div', { class: 'read-row' }, direction),
          buttons([
            {
              text: 'تحقق من الرصد',
              onClick() {
                if (!bar.has('marker')) return guide();
                if (motion.value !== 'oscillate')
                  return say('انظر مرة أخرى إلى الحلقة الحمراء الأصلية والخط الأحمر الثابت: التضاغط ينتشر إلى الأمام، والحلقة الحمراء تتحرك ذهاباً وإياباً نحو الجهتين.');
                if (direction.value !== 'parallel')
                  return say('تتحرك الحلقة الحمراء على امتداد محور النابض، وينتشر تغيّر التضاغط والتخلخل على امتداد المحور نفسه أيضاً؛ وهذا يختلف عن هزّ الحبل للأعلى والأسفل.');
                bar.done('compare');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(report);
        ui.notes.append(
          note(
            'ما تسحبه هو اليد الممسكة دائماً بالطرف الأيسر. السحب ذهاباً وإياباً على امتداد المحور يولّد الموجة؛ وإفلات الفأرة يعني فقط أن اليد توقفت، وتستمر الحركة الموجودة في النابض بالانتشار. وعند النقر على الحلقة الحمراء للاقتراب تبقى اليد اليسرى في الصورة؛ وعُد إلى المنظر الكامل بزر العودة الأصلي.',
          ),
          note(
            'اللون الأحمر يميّز فقط اللفة الأصلية، والخط الأحمر على الطاولة ثابت. والطرف الأيمن حر، ولا يوجد ملقط خفي، لذا تنعكس الموجة. والدفع والسحب مرتين للرصد الكافي، وليس شرطاً للقياس في الكتاب.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'عرض بالسرعة الحقيقية، بمقياس موحّد. الطول الأصلي الاسمي للنابض \u20660.96 m\u2069، وكتلته \u20660.12 kg\u2069، وصلابته المحورية الكلية \u20660.075 N/m\u2069؛ ونعتمد قوى مرونة محورية بين اللفات المتجاورة، وتخامداً ضعيفاً، وتقريب التماس المرن عند التضاغط الشديد، ونحاكي الحركة المحورية فقط. والثوابت غير معايَرة على جهاز حقيقي، فلا تقدّر سرعة الموجة في الجهاز الحقيقي من الصورة.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        const now = performance.now();
        let remaining = lastFrame === null ? 0 : Math.min(0.25, (now - lastFrame) / 1000);
        lastFrame = now;
        while (remaining > 1e-8) {
          const h = Math.min(0.004, remaining);
          model.advance(h);
          readMotion();
          remaining -= h;
        }
        rig.pose();
      },
      dispose() {
        manip.dispose();
        rig.dispose();
        bar.dispose();
      },
    };
  },
};
