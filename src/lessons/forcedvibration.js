import { ForcedVibration } from './kit/forcedVibration.js';
import { forcedVibrationRig } from './kit/forcedVibrationRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, table } from './kit/ui.js';
export default {
  id: 'forcedvibration',
  fig: '',
  title: 'دراسة تواتر الاهتزاز القسري',
  stampText: 'تجربة',
  predict: {
    q: 'لدينا نابضان مختلفان في الصلابة، فهل يختلف تواترا اهتزازهما بعد الاستقرار؟',
    options: ['متساويان، وكلاهما يتبع تواتر القوة المحرِّضة', 'النابض اللين أبطأ حتماً', 'النابض الصلب أبطأ حتماً'],
    answer: 0,
    hint: 'ارصد أولاً المرحلة الانتقالية عند البدء، ثم قارن التواترات الثلاثة بعد الاستقرار.',
  },
  conclusion: {
    page: 59, rect: [63.85, 431.39, 382.85, 473.5],
    quote: 'تؤكد تجارب كثيرة أن: الجسم الذي يهتز اهتزازاً قسرياً، بعد أن يستقر، يكون تواتر اهتزازه مساوياً لتواتر القوة المحرِّضة، ولا يتعلق بتواتره الخاص.',
    why: 'يحرّك المحرك عبر دولاب لا مركزي الطرفين العلويين للنابضين. قد تختلف الحركة اللحظية للثقلين وسعتاهما وطوراهما، لكن بعد تخامد المرحلة الانتقالية يتبع تواتر اهتزاز كل منهما المحرك. وبعد تغيير سرعة الدوران يجب انتظار الاستقرار من جديد؛ وبعد قطع التيار لا يستمر الاهتزاز القسري.',
    src: 'الاهتزازات والأمواج · الرنين',
  },
  create(ctx) {
    const model = new ForcedVibration(),
      rig = forcedVibrationRig(model),
      records = [];
    let ui,
      rows,
      near = false,
      capture = null,
      values = null,
      drawClock = 0,
      knobStart = 0,
      lastAngle = 0;
    const bar = lessonBar({
      ...ctx,
      group: rig.group,
      back: leave,
      steps: [
        { id: 'start', title: 'شغّل التيار', todo: 'انقر على مفتاح التيار يسار القاعدة، وارصد الثقلين من السكون حتى الاهتزاز.', target: () => rig.power },
        {
          id: 'first',
          title: 'قِس ثلاثة أدوار',
          todo: 'انقر زر قياس الدور على اليمين، وبعد انتهاء المرحلة الانتقالية سجّل المحرِّض وA وB.',
          target: () => rig.record,
        },
        { id: 'change', title: 'غيّر السرعة وقِس مجدداً', todo: 'اسحب زر سرعة الدوران على امتداد القوس، وبعد تغيير السرعة قِس الدور مرة أخرى.', target: () => rig.knob },
        { id: 'off', title: 'اقطع التيار وارصد', todo: 'اقطع التيار، وارصد كيف يتابع الدولاب الدوران حتى يتوقف، وكيف يتخامد اهتزاز الثقلين.', target: () => rig.power },
      ],
    });
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    function guide() {
      if (capture)
        return bar.say(
          capture.waiting
            ? 'ضُغط زر قياس الدور. ارصد أولاً المرحلة الانتقالية عند البدء أو تغيير السرعة؛ وبعد الاستقرار يبدأ مقياس الدور تلقائياً، فلا تختلط بيانات المرحلة الانتقالية بالسجل.'
            : 'أبقِ الزر ثابتاً. مقياس الدور يقيس لكل من المحرِّض وA وB ثلاثة أدوار كاملة.',
        );
      if (bar.finished)
        return bar.say('قارنت سرعتي دوران. قد تختلف السعة والطور، لكن التواتر بعد الاستقرار يتبع المحرِّض دائماً. ويمكنك تجربة سرعات أخرى.');
      if (!model.powered)
        return bar.say(
          bar.current === 'off'
            ? 'المحرك يدور بالقصور الذاتي، واهتزاز الثقلين يتخامد؛ ارصد كيف يتوقفان تدريجياً.'
            : 'انقر على مفتاح التيار يسار القاعدة، ثم انقر «قِس الدور» على اليمين؛ وارصد أولاً المرحلة الانتقالية للثقلين.',
        );
      if (bar.current === 'change') return bar.say('اسحب الزر الأيسر على امتداد القوس، وغيّر السرعة المضبوطة \u206615\u2069 دورة/دقيقة على الأقل، ثم انقر «قِس الدور» وقارن.');
      if (bar.current === 'off') return bar.say('حُفظ السجلّان. انقر على مفتاح التيار لقطعه، وارصد هل يتوقف المحرك والثقلان فوراً.');
      bar.say('ارصد الثقلين، ثم انقر «قِس الدور» يمين القاعدة. ينتظر مقياس الدور انتهاء المرحلة الانتقالية ثم يقيس لكل منها ثلاثة أدوار.');
    }
    function cancel() {
      capture = null;
    }
    function power() {
      enter();
      model.switch(!model.powered);
      cancel();
      if (model.powered) bar.done('start');
      guide();
    }
    function measure() {
      enter();
      if (!model.powered) return bar.say('شغّل التيار من المفتاح الأيسر أولاً. فالتخامد بعد قطع التيار لا يُعدّ اهتزازاً قسرياً مستقراً.');
      if (capture) return;
      capture = { waiting: true };
      values = null;
      guide();
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      near = true;
      bar.near(true);
      ctx.look([0.025, 0.045, 0.091], [0, 0.04, 1], ctx.camera.aspect < 1 ? 0.38 : 0.42, leave);
      bar.say('يسجّل مقياس الدور لكل منها ثلاثة أدوار ثم يحسب التواتر. والقيم ليست القيمة المضبوطة على الزر؛ عُد إلى المنظر الكامل لتغيير السرعة أو قطع التيار.');
    }
    const desk = draggable(
      rig.group,
      [
        {
          obj: rig.knob,
          plane: 'xy',
          offset: 0.107,
          hint: 'أدِر الزر على امتداد القوس، لتغيّر سرعة دوران المحرك',
          onStart(p) {
            enter();
            knobStart = model.frequency;
            lastAngle = Math.atan2(p.x + 0.115, p.y - 0.048);
          },
          onDrag(p) {
            const angle = Math.atan2(p.x + 0.115, p.y - 0.048);
            let delta = angle - lastAngle;
            if (delta > Math.PI) delta -= 2 * Math.PI;
            if (delta < -Math.PI) delta += 2 * Math.PI;
            lastAngle = angle;
            knobStart = clamp(knobStart + (delta / (1.5 * Math.PI)) * 2, 0.6, 2.6);
            model.setFrequency(knobStart);
            cancel();
            bar.say(`السرعة المضبوطة على الزر \u2066${(model.frequency * 60).toFixed(0)}\u2069 دورة/دقيقة. بعد الإفلات انقر «قِس الدور»، وانتظر انتهاء المرحلة الانتقالية الجديدة.`);
          },
          onEnd() {
            guide();
          },
        },
      ],
      {
        highlight: true,
        taps: [
          { obj: rig.power, hint: 'شغّل التيار أو اقطعه', onTap: power },
          { obj: rig.record, hint: 'قِس دور المحرِّض والثقلين', onTap: measure },
          { obj: rig.screen, hint: 'اقترب من مقياس الدور نفسه', onTap: inspect },
        ],
      },
    );
    const pointer = {
      items: desk.items,
      down(ray, e) {
        return near || desk.down(ray, e);
      },
      move(ray) {
        return near || desk.move(ray);
      },
      up() {
        return desk.up();
      },
      dispose() {
        desk.dispose();
      },
    };
    function reset() {
      model.frequency = 1;
      model.reset();
      cancel();
      values = null;
      records.length = 0;
      rows.clear();
      rows.el.hidden = true;
      bar.undo('start', 'first', 'change', 'off');
      leave();
    }
    return {
      group: rig.group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.44, d: 0.26, h: 0.53 },
      view: { elev: 14, azim: -4, margin: 1.12 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = table(['المجموعة', 'المحرِّض \u2066/ Hz\u2069', 'A / Hz', 'B / Hz']);
        rows.el.hidden = true;
        ui.data.append(rows.el);
        ui.notes.append(
          note(
            'انقر على مفتاح التيار الأيسر، واسحب زر السرعة على امتداد القوس، وانقر «قِس الدور» على اليمين. بعد تخامد المرحلة الانتقالية، يقيس مقياس الدور ثلاثة أدوار كاملة لكل منها: بالدورات الكاملة للمحرِّض، وبمرور الثقل بموضع التوازن في الاتجاه نفسه. وتغيير السرعة أو قطع التيار أثناء التسجيل يلغي القياس الحالي، وتبقى السجلات القديمة.',
          ),
          buttons([
            { text: 'التيار', onClick: power },
            { text: 'قِس الدور', onClick: measure },
            { text: 'اقترب من مقياس الدور', onClick: inspect },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'كتلة كل ثقل في النموذج \u206650 g\u2069، وثابتا صلابة النابضين \u20668\u2069 و\u20664.5 N/m\u2069. الدولاب اللامركزي والعارضة الموجِّهة ومقياس الدور الضوئي تُستعمل لتحقيق التحريض الدوري وقياس التواتر كما في الكتاب؛ ومقياس الدور الضوئي أداة مساعدة. اللامركزية \u20663 mm\u2069، والنابض خطي والتخامد لزج تقريباً، ولا يتنبأ النموذج بتيار المحرك الحقيقي أو ضبط سرعته تحت الحمل أو ضياع النقل.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        model.advance(dt);
        rig.animate();
        if (capture?.waiting && model.settled()) {
          capture.waiting = false;
          model.clearReadings();
          guide();
        }
        if (capture && !capture.waiting) {
          const r = [0, 1, 2].map((i) => model.reading(i));
          if (r.every(Boolean)) {
            values = r.map((q) => q.frequency);
            records.push(values);
            rows?.add([String(records.length), ...values.map((v) => v.toFixed(2))]);
            if (rows) rows.el.hidden = false;
            capture = null;
            bar.done('first');
            if (records.some((v) => Math.abs(v[0] - values[0]) >= 0.25)) bar.done('change');
            guide();
            if (records.length > 1 && !bar.has('change'))
              bar.say('سُجّل هذا القياس، لكن تواتر المحرِّض يختلف عن المجموعات السابقة بأقل من \u20660.25 Hz\u2069. أدِر الزر أكثر قليلاً، وغيّر السرعة \u206615\u2069 دورة/دقيقة على الأقل ثم أعِد القياس.');
          }
        }
        if (!model.powered && bar.has('change') && !bar.has('off') && model.time - model.lastChange > 1.5) {
          const s = model.observe();
          if (s.frequency < 0.01 && s.bodies.every((b) => Math.abs(b.q - s.base) < 0.0003 && Math.abs(b.v) < 0.001)) {
            bar.done('off');
            guide();
            if (records.length > 1 && !bar.has('change'))
              bar.say('سُجّل هذا القياس، لكن تواتر المحرِّض يختلف عن المجموعات السابقة بأقل من \u20660.25 Hz\u2069. أدِر الزر أكثر قليلاً، وغيّر السرعة \u206615\u2069 دورة/دقيقة على الأقل ثم أعِد القياس.');
          }
        }
        drawClock += dt;
        if (drawClock > 0.1) {
          drawClock = 0;
          rig.draw(
            capture
              ? capture.waiting
                ? 'انتظار انتهاء المرحلة الانتقالية'
                : `الأدوار الكاملة: \u2066${model.crossings.map((a) => Math.min(3, Math.max(0, a.length - 1)) + '/3').join('   ')}\u2069`
              : values
                ? 'القياسات المحفوظة'
                : model.powered
                  ? 'انقر الزر الأيمن لقياس الدور'
                  : 'التيار مقطوع',
            values,
            records.length,
          );
        }
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
