import { RopeSuperposition } from './kit/ropeSuperposition.js';
import { ropeWaveRig, ROPE_Y } from './kit/ropeWaveRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons } from './kit/ui.js';

export default {
  id: 'ropesuperposition',
  fig: '',
  title: 'رصد تراكب الأمواج',
  stampText: 'رصد',
  predict: {
    q: 'إذا التقى نتوءان على حبل وجهاً لوجه، فهل يرتدّان كما ترتد كرتان صغيرتان؟',
    options: ['يعبر كل منهما الآخر، ويتابع جهته الأصلية', 'يرتد كل منهما بعد التصادم', 'يندمجان في نتوء واحد لا ينفصل'],
    answer: 0,
  },
  conclusion: {
    page: 78, rect: [216.5, 592.81, 537.5, 697.93],
    quote: 'يمكن أن نلاحظ أن الموجتين بعد التقائهما وعبور إحداهما الأخرى، يبقى شكلهما كما كان قبل الالتقاء، ويبقى انتشارهما كما كان قبل الالتقاء. وكذلك أمواج الماء الشائعة في الحياة: إذا التقت موجتان عبرت إحداهما الأخرى، وحافظت كل منهما على خصائص حركتها، وتابعت الانتشار، كأنها لم تلتقِ بالأخرى.',
    why: 'في موضع الالتقاء حبل واحد فقط. وانتقال النقطة المادية على الحبل يساوي المجموع المتجهي لانتقاليها لو انتشرت كل موجة وحدها. فالانتقالات المتماثلة الجهة تُجمع، والمتعاكسة تُطرح، لكن الأمواج لا ترتد كما ترتد الكرات المتصادمة. أما الانعكاس الذي يحدث لاحقاً عند وصولها إلى طرف الحبل فأمر آخر.',
    src: 'تجارب إضافية · الاهتزازات والأمواج',
  },
  create(ctx) {
    const model = new RopeSuperposition({ length: 2, tension: 4 }),
      rig = ropeWaveRig(model, { twoHands: true, markerIndex: 80, reference: false, scale: 0.36 });
    let ui,
      episodes = [null, null],
      pulses = [null, null],
      pair = null,
      failed = false,
      passed = false,
      phase = '',
      held = [false, false];
    const rate = 0.03;
    const handles = [rig.handle, rig.rightHandle];
    const bar = lessonBar({
      ...ctx,
      group: rig.group,
      steps: [
        {
          id: 'launch',
          title: 'هزّ الطرفين',
          todo: 'هزّ الطرف الأيسر نحو الأعلى وأعِده إلى الوسط، ثم هزّ فوراً الطرف الأيمن نحو الأعلى وأعِده إلى الوسط.',
          target: () => (pulses[0] ? rig.rightHandle : rig.handle),
        },
        {
          id: 'observe',
          title: 'انظر إلى الالتقاء والعبور',
          todo: 'ارصد النتوءين يلتقيان ثم يتعابران، ثم انقر على العلامة الحمراء على الحبل لتؤكد.',
          target: () => (passed ? rig.marker : null),
        },
      ],
    });
    const say = (text) => bar.say('عرض بطيء \u20660.03×\u2069.' + text);
    function guide() {
      if (bar.finished) return say('التقى النتوءان ثم تعابرا. يمكنك متابعة هزّ الحبل، وانتبه إلى الأمواج الراجعة من الطرفين.');
      if (failed) return say(failed + 'انقر «أعِد كل شيء» في الدفتر وجرّب مرة أخرى.');
      if (held.some(Boolean)) return;
      if (passed) return say('تعابرت الموجتان. بعد المشاهدة انقر على العلامة الحمراء على الحبل لتؤكد.');
      if (pair)
        return say(phase === 'overlap' ? 'انظر كيف يتراكب النتوءان، ثم ينتشران نحو الجهة المقابلة.' : 'انظر إلى النتوءين يقتربان أحدهما من الآخر، ولا حاجة إلى تحريك المقبضين مرة أخرى.');
      if (pulses[0] || pulses[1]) return say(`اسحب فوراً المقبض الدائري في الطرف ${pulses[0] ? 'الأيمن' : 'الأيسر'} نحو الأعلى، ثم أعِده إلى خط الوسط.`);
      say('اسحب المقبض الأيسر نحو الأعلى وأعِده إلى الوسط، ثم انتقل فوراً إلى المقبض الأيمن واسحبه نحو الأعلى وأعِده إلى الوسط.');
    }
    function mark() {
      if (document.body.classList.contains('predicting')) ui?.go(1);
      if (!passed) {
        if (pair) return say('لم تتعابر الموجتان بعد، فانظر أولاً إلى التغير على الحبل.');
        return guide();
      }
      bar.done('observe');
      guide();
    }
    const pointer = draggable(
      rig.group,
      handles.map((obj, side) => ({
        obj,
        anchor: obj,
        plane: 'xy',
        keepOffset: true,
        hint: 'هزّه نحو الأعلى مرة، ثم أعِده إلى خط الوسط الأحمر',
        onStart() {
          if (document.body.classList.contains('predicting')) ui?.go(1);
          held[side] = true;
        },
        onDrag(p) {
          const y = clamp((p.y - ROPE_Y) / 0.36, -0.18, 0.18);
          if (side) model.setRightHand(y);
          else model.setHand(y);
        },
        onEnd() {
          held[side] = false;
          const target = side ? model.rightTarget : model.target;
          if (Math.abs(target) < 0.04) {
            if (side) model.setRightHand(0);
            else model.setHand(0);
          }
          if (Math.abs(target) >= 0.04) say('أعِد هذا المقبض الدائري إلى خط الوسط الأحمر، فهذه هي الهزّة الواحدة.');
          else guide();
        },
      })),
      { highlight: true, taps: [{ obj: rig.marker, hint: 'بعد مشاهدة الالتقاء والعبور أكّد', onTap: mark }] },
    );
    function reset() {
      model.reset();
      episodes = [null, null];
      pulses = [null, null];
      pair = null;
      failed = passed = false;
      phase = '';
      held = [false, false];
      bar.undo('launch', 'observe');
      rig.animate();
      guide();
    }
    function readMovement() {
      if (failed || passed || bar.finished) return;
      for (let side = 0; side < 2; side++) {
        const y = model.y[side ? model.segments : 0],
          target = side ? model.rightTarget : model.target;
        if (!episodes[side] && Math.abs(y) > 0.02)
          episodes[side] = { start: model.time, peak: y, peakTime: model.time, min: y };
        const e = episodes[side];
        if (e) {
          if (y > e.peak) {
            e.peak = y;
            e.peakTime = model.time;
          }
          e.min = Math.min(e.min, y);
          if (Math.abs(y) < 0.012 && Math.abs(target) < 0.02) {
            episodes[side] = null;
            if (e.peak > 0.045 && e.min > -0.02 && model.time - e.start < 0.065 && !pulses[side]) pulses[side] = e;
            else {
              failed =
                e.min <= -0.02
                  ? 'هززت هذه المرة نحو الأسفل؛ جرّب أولاً هزّ الطرفين نحو الأعلى.'
                  : e.peak <= 0.045
                    ? 'الهزّة صغيرة جداً، فقمة الموجة غير واضحة.'
                    : pulses[side]
                      ? 'تكررت الهزّة في طرف واحد، فظهرت أمواج أكثر.'
                      : 'بقي المقبض مدة طويلة، فلم تتشكل نبضة قصيرة.';
              guide();
              return;
            }
            guide();
          }
        }
      }
      if (!pair && pulses.every(Boolean)) {
        if (Math.abs(pulses[0].peakTime - pulses[1].peakTime) > 0.08) {
          failed = 'تأخرت كثيراً في الانتقال إلى الطرف الآخر، فلم تلحق بالتقاء هذه الجولة.';
          guide();
          return;
        }
        pair = { cross: (pulses[0].peakTime + pulses[1].peakTime + model.length / model.speed) / 2 };
        bar.done('launch');
        guide();
      }
      if (!pair && pulses.some(Boolean) && model.time - pulses.find(Boolean).peakTime > 0.12) {
        failed = 'تأخرت كثيراً في الانتقال إلى الطرف الآخر، فلم تلحق بالتقاء هذه الجولة.';
        guide();
      }
      if (pair && model.time >= pair.cross - 0.018 && phase !== 'overlap') {
        phase = 'overlap';
        guide();
      }
      if (pair && model.time >= pair.cross + 0.035) {
        passed = true;
        guide();
      }
    }
    return {
      group: rig.group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.9, d: 0.23, h: 0.33 },
      view: { elev: 24, azim: -4, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(panel);
        panel.notes.append(
          note(
            'اسحب أولاً المقبض الدائري في أحد الطرفين نحو الأعلى، ثم أعِده بنفسك إلى خط الوسط الأحمر على الساق، وانتقل فوراً إلى الطرف الآخر وكرّر الحركة نفسها. وإذا كانت إحدى الهزّتين أعلى قليلاً والأخرى أخفض، سهل تمييز موضع النتوءين قبل التعابر وبعده. والطرفان كلاهما بيدك، ولا توجد موجة ثانية تتولد تلقائياً. وإذا تأخرت في الانتقال أو أمسكت المقبض عالياً دون إعادته إلى الوسط، فلا تُعدّ هذه الجولة مقارنة واضحة لنبضتين، ويمكنك الإعادة.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'عرض بطيء ثابت \u20660.03×\u2069، فيتقدم الزمن الفيزيائي بنسبة \u20663%\u2069 من زمن الصورة، ليسهل على شخص واحد تشغيل الطرفين بالتتابع. طول الحبل \u20662 m\u2069، وقوة الشد \u20664 N\u2069، والكثافة الطولية \u20660.04 kg/m\u2069، وسرعة الموجة \u206610 m/s\u2069؛ ونموذج خطي بميول صغيرة، فيه تدلٍّ سكوني وتخامد وانعكاس عند الطرفين. والجهاز معروض بمقياس مصغّر، وسماكة الحبل والعلامة الحمراء مكبّرتان لتسهيل الرصد. والمقبض الدائري يقوم مقام اليد التي تمسك طرف الحبل، وقرب خط الوسط توجد نقطة إعادة إلى الوسط.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        let remaining = dt * rate;
        while (remaining > 0) {
          const h = Math.min(0.001, remaining);
          remaining -= h;
          model.advance(h);
          readMovement();
        }
        rig.animate();
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
