import { CoupledPendulums } from './kit/coupledPendulums.js';
import { coupledPendulumsRig, PIVOT_Y } from './kit/coupledPendulumsRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, table } from './kit/ui.js';
export default {
  id: 'coupledpendulums',
  fig: '',
  title: 'عرض ظاهرة الرنين',
  stampText: 'تجربة',
  predict: {
    q: 'إذا أزحنا النواس الثقيل D وحده، فأي النواسات الأخرى تكون استجابته أوضح؟',
    options: ['A وG المساويان لـ D في الطول', 'النواس الأقصر E', 'النواسات كلها متساوية'],
    answer: 0,
    hint: 'انظر أولاً كيف تبدأ الحركة، ثم قارن خلال عدة أدوار متتالية.',
  },
  conclusion: {
    page: 60, rect: [216.49, 54.73, 531.5, 161.23],
    quote: 'بالرصد نجد أن النواسين A وG، اللذين تواترهما الخاص مساوٍ لتواتر النواس D، تكون سعتهما أكبر ما يمكن، والنواسين C وE، اللذين يختلف تواترهما الخاص كثيراً عن تواتر D، تكون سعتهما أصغر ما يمكن. وهذا يدل على أن الجسم الذي يهتز اهتزازاً قسرياً، كلما صغر الفرق بين تواتر القوة المحرِّضة وتواتره الخاص كبرت سعة اهتزازه القسري؛ وعندما يتساوى تواتر القوة المحرِّضة مع التواتر الخاص للجسم تبلغ سعة الاهتزاز القسري قيمتها العظمى.',
    why: 'ينقل النواس الثقيل D الطاقة عبر عارضة يمكنها التحرك قليلاً. وA وG مساويان لـ D في الطول، فتواترهما الخاص واحد، وبعد المرحلة الانتقالية الأولى تكون استجابتهما أوضح. وD أثقل من غيره، فطاقته الابتدائية أكبر؛ لكن الكتلة الكبيرة لا تُصغّر التواتر الخاص لنواس بسيط له الطول نفسه. ولا يوجد هنا تحريض كهربائي مستمر، فيحدث لاحقاً تخامد وانتقال للطاقة ذهاباً وإياباً.',
    src: 'تجارب إضافية · الاهتزازات والأمواج',
  },
  create(ctx) {
    const model = new CoupledPendulums(),
      rig = coupledPendulumsRig(model),
      records = [];
    let ui,
      rows,
      capture = null,
      clean = false,
      near = false;
    const bar = lessonBar({
      ...ctx,
      group: rig.group,
      back: leave,
      steps: [
        {
          id: 'release',
          title: 'أزِح النواس الثقيل',
          todo: 'اسحب الكرة الكبيرة D في الوسط إلى الأمام أو الخلف، وأفلتها بعد إبعادها عن الوضع الشاقولي.',
          target: () => rig.bobs[3],
        },
        {
          id: 'observe',
          title: 'قارن الاستجابات',
          todo: 'انظر أولاً كيف تبدأ النواسات الصغيرة بالحركة تدريجياً، ثم ارصد باستمرار A وG والنواسات الأخرى المختلفة في الطول.',
        },
      ],
    });
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    function guide() {
      if (capture)
        return bar.say(
          model.time - capture.start < 8
            ? 'ارصد أولاً كيف تبدأ النواسات الصغيرة بالحركة تدريجياً. ينقل D الطاقة عبر العارضة؛ فلا تلمس الكرات بعد ذلك، وقارن السعات في الفترة نفسها.'
            : 'تابع رصد الذهاب والإياب في هذه الفترة: A وG مساويان لـ D في الطول، فقارن استجابتهما باستجابة C وE. والتسجيل المساعد يأخذ فترة الرصد نفسها فقط.',
        );
      if (bar.finished)
        return bar.say(
          'رُصدت هذه الجولة. استجابة A وG أوضح، واستجابة C وE أصغر. ويمكنك متابعة رؤية التخامد لاحقاً؛ وإزاحة D مرة أخرى تغيّر الطاقة، ويبقى السجل الأصلي.',
        );
      bar.say('اسحب الكرة الكبيرة D في الوسط إلى الأمام أو الخلف، مسافة تقارب قطر كرة، ثم أفلتها؛ وتحرّك العارضة النواسات الأخرى، فلا تُزاح كلها تلقائياً معاً.');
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
      ctx.look([0, 0.465, 0], [0, 0.2, 1], ctx.camera.aspect < 1 ? 0.65 : 0.6, leave);
      bar.say('العارضة نفسها موصولة بالحامل الحديدي بمسندين مرنين في طرفيها. والحركة الصغيرة للمسندين والعارضة تنقل الطاقة؛ فعُد إلى المنظر الكامل وقارن الكرات.');
    }
    const desk = draggable(
      rig.group,
      [
        {
          obj: rig.bobs[3],
          plane: 'yz',
          keepOffset: true,
          hint: 'أزِح D إلى الأمام أو الخلف، ثم أفلتها',
          onStart() {
            enter();
            const s = model.observe();
            clean = s.bobs.every((b, i) => i === 3 || (Math.abs(b.angle) < 0.005 && Math.abs(b.omega) < 0.02));
            capture = null;
            model.hold(3);
          },
          onDrag(p) {
            model.moveHeld(clamp(Math.atan2(p.z - model.state[0], PIVOT_Y - p.y), -0.23, 0.23));
            rig.animate();
            bar.say('أفلت D لتتأرجح بحرية. فهي تحرّك النواسات الأخرى عبر العارضة، ولا حاجة إلى تحريك النواسات الصغيرة واحداً واحداً.');
          },
          onEnd() {
            const angle = model.observe().bobs[3].angle;
            model.release();
            if (Math.abs(angle) < 0.09) {
              bar.say('الإزاحة هذه المرة صغيرة جداً، فالنواسات الأخرى ستستجيب، لكن يصعب رؤية ذلك. أزِح D مرة أخرى إلى الأمام أو الخلف مسافة تقارب قطر كرة ثم أفلتها.');
              return;
            }
            if (!clean) {
              bar.say(
                'النواسات الأخرى ما زالت تتحرك، وهذا التحريك يضيف طاقة جديدة. يمكنك متابعة الرصد؛ ولإعادة مقارنة جولة تبدأ من السكون، افتح الدفتر وانقر «أعِد كل شيء».',
              );
              return;
            }
            bar.done('release');
            capture = {
              start: model.time,
              angle,
              min: Array(7).fill(Infinity),
              max: Array(7).fill(-Infinity),
              observing: false,
            };
            guide();
          },
        },
      ],
      { highlight: true, taps: [{ obj: rig.beam, hint: 'اقترب من العارضة الأصلية والمسندين المرنين', onTap: inspect }] },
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
      model.reset();
      capture = null;
      records.length = 0;
      rows.clear();
      rows.el.hidden = true;
      bar.undo('release', 'observe');
      rig.animate();
      leave();
    }
    return {
      group: rig.group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.56, d: 0.24, h: 0.52 },
      view: { elev: 15, azim: -35, margin: 1.12 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = table(['الجولة', 'فترة الرصد \u2066/ s\u2069', ...model.pendulums.map((p) => p.name + ' / mm')]);
        rows.el.hidden = true;
        ui.data.append(rows.el);
        ui.notes.append(
          note(
            'أزِح الكرة الكبيرة D إلى الأمام أو الخلف ثم أفلتها. طول النواس يُقاس من نقطة التعليق إلى مركز الكرة، وA وD وG متساوية الطول؛ وكتلة D أكبر. ارصد أولاً مرحلة البدء، ثم قارن سعة الذهاب والإياب في الفترة نفسها. ولم تُكبَّر الحركة الصغيرة للعارضة. والتسجيل المساعد يأخذ نصف المدى من القمة إلى القمة للانتقال الأفقي لكل كرة بالنسبة إلى نقطة تعليقها، خلال \u20668–13 s\u2069 بعد الإفلات، للمراجعة، وليس بيانات مقيسة من الكتاب.',
          ),
          buttons([
            { text: 'اقترب من العارضة', onClick: inspect },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'لا يتلقى هذا الجهاز طاقة إلا عند إزاحة D في البداية، ولا يوجد محرك يعوّض الطاقة باستمرار. ونافذة الرصد فترة مقارنة في هذا النموذج، ولا تمثل حالة مستقرة دائمة؛ وقد يحدث لاحقاً انتقال للطاقة ذهاباً وإياباً. ويستعمل النموذج عارضة تتحرك قليلاً، ونواسات بكتل نقطية، وتخامداً؛ والنواسات المتساوية الطول المختلفة الكتلة لها التواتر الخاص نفسه عند الزوايا الصغيرة. وإمساك D من جديد لا يعيد ضبط النواسات الأخرى.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        // Sample at intervals no longer than 10 ms, even when rendering is slower.
        let remaining = dt;
        while (remaining > 0) {
          const h = Math.min(remaining, 0.01);
          remaining -= h;
          const s = model.advance(h);
          if (capture) {
            const elapsed = model.time - capture.start;
            if (elapsed >= 8 && elapsed <= 13) {
              if (!capture.observing) {
                capture.observing = true;
                guide();
              }
              s.bobs.forEach((b, i) => {
                const x = b.horizontal - s.x;
                capture.min[i] = Math.min(capture.min[i], x);
                capture.max[i] = Math.max(capture.max[i], x);
              });
            }
            if (elapsed > 13) {
              const r = capture;
              capture = null;
              const amplitudes = r.max.map((v, i) => ((v - r.min[i]) / 2) * 1000);
              records.push(amplitudes);
              rows?.add([String(records.length), '8–13', ...amplitudes.map((v) => v.toFixed(1))]);
              if (rows) rows.el.hidden = false;
              bar.done('observe');
              guide();
            }
          }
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
