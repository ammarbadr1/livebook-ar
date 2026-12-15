import * as THREE from 'three';
import { SquatSupport, SQUAT_HEIGHT, squatPose, squatHeightFromTorso } from './kit/squatSupport.js';
import { squatSupportRig, SQUAT_SCALE, FORCE_SCREEN, forcePlotRange } from './kit/squatSupportRig.js';
import { draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, note, buttons, chart } from './kit/ui.js';
const PHASES = ['القرفصاء · قوة الضغط أصغر', 'القرفصاء · قوة الضغط أكبر', 'الوقوف · قوة الضغط أكبر', 'الوقوف · قوة الضغط أصغر'];
function phase(p, weight) {
  if (p.velocity < -0.015 && p.acceleration < -0.1 && p.force < weight - 5) return 0;
  if (p.velocity < -0.015 && p.acceleration > 0.1 && p.force > weight + 5) return 1;
  if (p.velocity > 0.015 && p.acceleration > 0.1 && p.force > weight + 5) return 2;
  if (p.velocity > 0.015 && p.acceleration < -0.1 && p.force < weight - 5) return 3;
  return -1;
}
export default {
  id: 'squatsupport',
  fig: '',
  title: 'رصد قوة الاستناد عند القرفصاء والوقوف',
  stampText: 'رصد',
  predict: {
    q: 'إذا وقفت على حسّاس قوة ثم جلست القرفصاء، فهل تصغر قوة الضغط طوال عملية القرفصاء؟',
    options: ['تصغر طوال الوقت', 'تصغر أولاً، ثم تكبر عند التباطؤ', 'لا تتغير أبداً'],
    answer: 1,
  },
  conclusion: {
    page: 115, rect: [63.77, 594.5, 384.82, 699.61],
    quote: 'تدل هذه النتيجة على أنه عندما يتحرك الإنسان مع المصعد متسارعاً نحو الأعلى أو متباطئاً نحو الأسفل، يكون \u2066F<sub>N</sub>′ > G\u2069، أي أن قوة ضغط الإنسان على المصعد أكبر من ثقله، فتحدث ظاهرة الثقل الظاهري الزائد. وبالمثل، إذا نزل المصعد متسارعاً (أو صعد متباطئاً)، يكون \u2066F<sub>N</sub>′ < G\u2069، أي أن قوة ضغط الإنسان على المصعد أصغر من ثقله، فتحدث ظاهرة نقص الثقل الظاهري.',
    why: 'نختار الاتجاه الشاقولي نحو الأعلى موجباً، \u2066F<sub>N</sub> − mg = ma\u2069. في بداية القرفصاء يتسارع الجسم نحو الأسفل، فتكون قوة الضغط أصغر من الثقل؛ وعند تباطؤ القرفصاء يكون التسارع نحو الأعلى، فتكون قوة الضغط أكبر من الثقل. وعند الوقوف يكون أثقل أولاً ثم أخف. وعند السكون تعود قوة الضغط إلى قيمة الثقل، ولا تتغير كتلة الإنسان ولا ثقله بذلك.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const model = new SquatSupport(),
      rig = squatSupportRig(),
      { group } = rig;
    let ui,
      aim,
      near = false,
      dragging = false,
      startHeight = 0,
      baselineAge = 0,
      drawAge = 0,
      downEnd = null,
      selection = [],
      body,
      report,
      answers,
      plot,
      last = '',
      started = false;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'base', title: 'سجّل القراءة في السكون', todo: 'انقر زر التسجيل، وابقَ واقفاً دون حركة أولاً.', target: () => aim },
        { id: 'down', title: 'اجلس القرفصاء واثبت', todo: 'اسحب الجزء العلوي الأزرق من الجسم نحو الأسفل، وبعد الإفلات ابقَ في وضع القرفصاء.', target: () => aim },
        { id: 'up', title: 'قف واثبت', todo: 'اسحب الجزء العلوي الأصلي نحو الأعلى، وبعد العودة إلى الوقوف أفلت.', target: () => aim },
        { id: 'read', title: 'ارصد المنحني الفعلي', todo: 'أوقف التسجيل، وانقر على الشاشة لترى تغيرات القرفصاء والوقوف.', target: () => aim },
        { id: 'compare', title: 'فسّر التغيرات', todo: 'افتح الدفتر، وقارن قوة الضغط بالثقل.', target: () => aim },
      ],
    });
    function say(s, obj = null) {
      aim = obj;
      if (last !== s) {
        last = s;
        bar.say(s);
      }
    }
    function enter() {
      last = '';
      if (document.body.classList.contains('predicting')) ui?.go(1);
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function window() {
      const samples = model.samples;
      if (!samples.length) return [0, 12];
      const moving = samples.filter((p) => Math.abs(p.velocity) > 0.015);
      let start = 0,
        end = Math.max(12, Math.ceil(samples.at(-1).t / 6) * 6);
      if (!model.recording && moving.length) {
        start = Math.max(0, Math.floor(moving[0].t - 0.6));
        end = Math.max(start + 8, Math.ceil(moving.at(-1).t + 1));
      }
      return [start, end];
    }
    function guide() {
      if (bar.finished) return say('حُفظ المنحني الأصلي والرصود الأربعة. تغيّرت قوة الضغط، ولم يتغير ثقل الإنسان.');
      if (near) {
        if (model.recording) return say('يُسجَّل المنحني الآن مع هذه الحركة. عُد إلى المنظر الكامل وتابع الحركة، وبعد الانتهاء انقر زر التسجيل لتوقف.');
        if (!bar.has('up')) return say('هذا هو المنحني المسجل حتى الآن. عُد إلى المنظر الكامل، وانقر زر التسجيل لتتابع، وأكمل القرفصاء والوقوف.');
        const k = selection.length;
        return say(
          k < 4
            ? [
                'انقر على جزء منحني القرفصاء الذي يقع تحت خط السكون المتقطع.',
                'ثم انقر على جزء منحني القرفصاء الذي يقع فوق خط السكون المتقطع.',
                'انقر على جزء منحني الوقوف الذي يقع فوق خط السكون المتقطع.',
                'ثم انقر على جزء منحني الوقوف الذي يقع تحت خط السكون المتقطع.',
              ][k]
            : 'حُفظت الرصود الأربعة. عُد إلى المنظر الكامل، وافتح الدفتر وقارن.',
          k < 4 ? rig.screen : null,
        );
      }
      if (!started) return say('انقر الزر «تسجيل / إيقاف» أسفل الشاشة، لتسجّل أولاً قوة الضغط وأنت واقف دون حركة.', rig.button);
      if (!model.recording && !bar.has('up'))
        return say('توقف التسجيل، وبقي المنحني الأصلي. انقر الزر نفسه لتتابع التسجيل، ثم أكمل الحركة.', rig.button);
      if (!bar.has('base'))
        return say(
          model.height < SQUAT_HEIGHT.high - 0.015
            ? 'اسحب الجزء العلوي الأزرق أولاً نحو الأعلى لتعود إلى الوقوف، وابقَ ساكناً، لتحصل على قراءة السكون.'
            : 'قف أولاً دون حركة لحظات، لتسجّل قوة الضغط في السكون.',
          model.height < SQUAT_HEIGHT.high - 0.015 ? rig.torso : rig.screen,
        );
      if (!bar.has('down'))
        return say(
          model.height < SQUAT_HEIGHT.high - 0.2
            ? model.settled && !dragging
              ? 'التغير في هذه القرفصاء صغير جداً أو لم يُسجَّل كاملاً. تابع التسجيل، وقف أولاً ثم اجلس القرفصاء أسرع قليلاً.'
              : 'ابقَ في وضع القرفصاء، وانتظر حتى يثبت الجسم. وستعود قوة الضغط على الشاشة إلى قيمة السكون.'
            : 'اسحب الجزء العلوي الأزرق نحو الأسفل، واجلس القرفصاء بوضوح ثم أفلت؛ وانظر كيف تتغير قوة الضغط على الشاشة.',
          rig.torso,
        );
      if (!bar.has('up'))
        return say(
          model.height > SQUAT_HEIGHT.high - 0.02
            ? model.settled && !dragging
              ? 'لم يُسجَّل هذا الوقوف كاملاً. تابع التسجيل، واجلس القرفصاء أولاً، ثم قف واثبت.'
              : 'ابقَ واقفاً، وانتظر حتى يثبت الجسم.'
            : 'اسحب الجزء العلوي الأزرق الأصلي نحو الأعلى، وبعد أن تقف مستقيماً أفلت؛ ولاحظ كيف يختلف هذا المنحني عن منحني القرفصاء.',
          rig.torso,
        );
      if (model.recording) return say('سُجّلت القرفصاء والوقوف. انقر زر التسجيل لتوقف، ثم انقر على الشاشة الأصلية لتقترب من المنحني.', rig.button);
      if (!bar.has('read')) return say('انقر على الشاشة الأصلية لتقترب، وجِد في القرفصاء والوقوف الأجزاء التي تكون فيها قوة الضغط أصغر من قيمة السكون وأكبر منها.', rig.screen);
      say('سُجّلت القراءات الأربع في الدفتر. افتح الدفتر، وقارن ترتيب التغيرات بالثقل.');
    }
    function acquisition() {
      enter();
      if (model.recording) {
        model.stop();
        draw();
        return guide();
      }
      if (!started) {
        if (!model.settled || model.height < SQUAT_HEIGHT.high - 0.015)
          return say('اسحب الجزء العلوي الأزرق أولاً نحو الأعلى لتعود إلى الوقوف، وانتظر حتى يثبت الجسم، ثم ابدأ التسجيل.', rig.torso);
        model.start();
        started = true;
      } else if (!model.resume()) return say('امتلأ تسجيل الستين ثانية لهذه المرة، وبقي المنحني. ابدأ جولة جديدة بـ«أعِد كل شيء» في الدفتر.');
      if (bar.has('read') || bar.has('compare')) {
        bar.undo('read', 'compare');
        selection = [];
        body.replaceChildren();
        report.hidden = true;
      }
      guide();
      draw();
    }
    function inspect(ray) {
      enter();
      if (!near) {
        near = true;
        bar.near(true);
        ctx.look([FORCE_SCREEN.x, FORCE_SCREEN.y, FORCE_SCREEN.z], [0, 0.01, 1], 0.59, leave);
        return guide();
      }
      if (model.recording || !bar.has('up') || selection.length >= 4) return guide();
      const hit = ray.intersectObject(rig.screen, false)[0];
      if (!hit) return;
      const local = rig.screen.worldToLocal(hit.point.clone()),
        s = FORCE_SCREEN,
        px = (local.x / s.width + 0.5) * s.W,
        py = (0.5 - local.y / s.height) * s.H,
        [a, b] = window();
      if (px < s.L || px > s.R || py < s.T || py > s.B) return say('انقر على المنحني الفعلي الأحمر في شبكة الإحداثيات، لا على العنوان أو أرقام المحاور.');
      const t = a + ((px - s.L) / (s.R - s.L)) * (b - a),
        candidate = model.samples.reduce(
          (best, p) => (Math.abs(p.t - t) < Math.abs(best.t - t) ? p : best),
          model.samples[0],
        ),
        range = forcePlotRange(model.samples, model.weight),
        y = s.B - ((candidate.force - range[0]) / (range[1] - range[0])) * (s.B - s.T),
        k = selection.length;
      if (Math.abs(py - y) > 24) return say('انقر على امتداد المنحني الأحمر، فالقراءة من حركتك قبل قليل.');
      if (phase(candidate, model.weight) !== k || (k >= 2 && candidate.t < downEnd))
        return say(
          [
            'ابحث أولاً أثناء القرفصاء عن جزء يقع فيه الخط الأحمر تحت خط السكون المتقطع.',
            'ابحث الآن أثناء القرفصاء عن جزء يقع فيه الخط الأحمر فوق خط السكون المتقطع.',
            'ابحث الآن أثناء الوقوف عن جزء يقع فيه الخط الأحمر فوق خط السكون المتقطع.',
            'ابحث الآن أثناء الوقوف عن جزء يقع فيه الخط الأحمر تحت خط السكون المتقطع.',
          ][k],
        );
      selection.push(candidate);
      body.append(
        h(
          'tr',
          {},
          h('td', {}, PHASES[k]),
          h('td', {}, candidate.t.toFixed(2)),
          h('td', {}, candidate.force.toFixed(0)),
        ),
      );
      if (selection.length === 4) {
        bar.done('read');
        report.hidden = false;
        leave();
      }
      draw();
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.torso,
          plane: 'xy',
          offset: 0,
          keepOffset: true,
          onStart() {
            enter();
            if (near) leave();
            dragging = true;
            startHeight = squatPose(model.angle).torsoHeight;
          },
          onDrag(p, start) {
            if (start) model.setTarget(squatHeightFromTorso(startHeight + (p.y - start.y) / SQUAT_SCALE));
            guide();
          },
          onEnd() {
            dragging = false;
            guide();
          },
        },
      ],
      {
        highlight: true,
        taps: [
          { obj: rig.button, onTap: acquisition },
          { obj: rig.screen, onTap: inspect },
        ],
      },
    );
    function draw() {
      rig.draw(model, window(), selection);
      if (plot) {
        const [start, end] = window(),
          [low, high] = forcePlotRange(model.samples, model.weight);
        plot.x.min = start;
        plot.x.max = end;
        plot.y.min = low;
        plot.y.max = high;
        const series = [];
        let current = null,
          previous = null;
        for (const p of model.samples) {
          if (p.t < start || p.t > end) continue;
          if (!current || p.t - previous.t > 0.031) {
            current = { color: '#ae5940', points: [], line: true };
            series.push(current);
          }
          current.points.push([p.t, p.force]);
          previous = p;
        }
        series.push(
          {
            color: '#607e7a',
            points: [
              [start, model.weight],
              [end, model.weight],
            ],
            dash: true,
          },
          { color: '#305d79', points: selection.map((p) => [p.t, p.force]), line: false, dots: true },
        );
        plot.series = series;
        plot.draw();
      }
    }
    function reset() {
      enter();
      if (near) leave();
      model.reset();
      rig.pose(model.angle);
      baselineAge = drawAge = 0;
      downEnd = null;
      selection = [];
      started = false;
      body.replaceChildren();
      report.hidden = true;
      answers.forEach((e) => (e.value = ''));
      bar.undo('base', 'down', 'up', 'read', 'compare');
      draw();
      guide();
    }
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.64, d: 0.38, h: 0.35 },
      view: { azim: 20, elev: 22, lookY: 0.5, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        plot = chart({
          x: { label: 't / s', min: 0, max: 12 },
          y: { label: 'F / N', min: 400, max: 650 },
          height: 180,
          legend: 'الخط المتقطع قوة الضغط في السكون. والمحور العمودي بمجال تلقائي، والفراغ يعني توقف التسجيل.',
        });
        plot.canvas.setAttribute('aria-label', 'منحني حسّاس القوة لهذه المرة');
        body = h('tbody');
        ui.data.append(
          plot.el,
          h(
            'table',
            { class: 'data' },
            h(
              'thead',
              {},
              h(
                'tr',
                {},
                ['الجزء المختار', 't / s', 'F / N'].map((x) => h('th', {}, x)),
              ),
            ),
            body,
          ),
        );
        answers = ['تغيّر قوة الضغط عند القرفصاء', 'تغيّر قوة الضغط عند الوقوف', 'ثقل الإنسان'].map((name, i) => {
          const select = h(
            'select',
            { 'aria-label': name },
            h('option', { value: '' }, name),
            ...(i < 2
              ? [
                  ['lowhigh', 'أصغر من الثقل أولاً، ثم أكبر منه'],
                  ['highlow', 'أكبر من الثقل أولاً، ثم أصغر منه'],
                  ['same', 'كما هي طوال العملية'],
                ]
              : [
                  ['same', 'ثقل الإنسان لا يتغير'],
                  ['change', 'ثقل الإنسان يتغير بالحركة'],
                ]
            ).map(([value, text]) => h('option', { value }, text)),
          );
          select.addEventListener('input', () => {
            enter();
            bar.undo('compare');
            guide();
          });
          return select;
        });
        report = h(
          'div',
          {},
          note('قارن بالمنحني الأصلي البداية والتباطؤ والسكون الأخير. فهنا تغيّرت الحركة فقط، ولم تتغير كتلة الإنسان.'),
          ...answers.map((e) => h('div', { class: 'read-row' }, e)),
          buttons([
            {
              text: 'تحقق من التفسير',
              onClick() {
                enter();
                if (answers.map((e) => e.value).join() !== 'lowhigh,highlow,same')
                  return say(
                    'قارن بالأجزاء الفعلية الأربعة: في أي جهة من خط السكون تقع قوة الضغط؟ وإلى أين تعود بعد الثبات في القرفصاء والوقوف؟ ولا تعدّ جهة الحركة جهة التسارع مباشرة.',
                  );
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
            'انقر زر التسجيل، وابقَ واقفاً لتحصل على مرجع؛ واسحب الجزء العلوي الأزرق لتجلس القرفصاء وتثبت، ثم اسحبه لتقف وتثبت. وانقر الزر نفسه لتوقف، وانقر على الشاشة الأصلية لتقترب. واختر بحسب التوجيه في الأسفل أربعة رصود على المنحني الفعلي. والتوقف في المنتصف يُبقي المنحني الأصلي، وعند متابعة التسجيل لا يوصل الفراغ.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'هذا نموذج تعليمي لحركة جسم إنسان \u206655 kg\u2069، والسحب يمثل التحكم الإرادي في القرفصاء والوقوف: القدمان لا تفارقان المنصة، والكاحل والركبة والورك تنثني باستمرار، والجذع يميل إلى الأمام في الوقت نفسه. ونحسب مركز الكتلة من الكتل الاسمية للأجزاء ووضعياتها، ثم نحسب قوة الاستناد من \u2066F<sub>N</sub> = m(g + a)\u2069؛ وقوة الضغط تساوي قوة الاستناد بالشدة وتعاكسها بالجهة. واستجابة التحكم في الحركة ممهّدة، ولا تحاكي تفاصيل قوة العضلات، ولا تصلح للتنبؤ في الميكانيك الحيوي للإنسان.',
          ),
          note(
            'نأخذ \u2066g = 9.8 m/s²\u2069، وأخذ العيّنات \u206650 Hz\u2069، وزمن استجابة الحسّاس \u206625 ms\u2069؛ وللقراءة تأخر استجابة قصير. والمنحني ناتج عن حركتك هذه المرة، وقد يظهر فيه توقف في المنتصف أو تذبذبات متعددة، فلا ينبغي أن يطابق المنحني المثال في الكتاب. وأقصى تسجيل تراكمي في المرة الواحدة ستون ثانية، وعند امتلائه يتوقف ويُحفظ السجل.',
          ),
        );
        draw();
        guide();
      },
      update(dt) {
        bar.update(dt);
        const was = model.settled,
          recording = model.recording;
        model.advance(dt);
        rig.pose(model.angle);
        if (model.recording) {
          if (!bar.has('base')) {
            baselineAge = model.settled && model.height > SQUAT_HEIGHT.high - 0.015 ? baselineAge + dt : 0;
            if (baselineAge > 0.4) {
              bar.done('base');
              guide();
            }
          }
          if (
            bar.has('base') &&
            !bar.has('down') &&
            !dragging &&
            model.settled &&
            model.height < SQUAT_HEIGHT.high - 0.2 &&
            [0, 1].every((k) => model.samples.some((p) => phase(p, model.weight) === k))
          ) {
            bar.done('down');
            downEnd = model.time - model.recordStart;
            guide();
          }
          if (
            bar.has('down') &&
            !bar.has('up') &&
            !dragging &&
            model.settled &&
            model.height > SQUAT_HEIGHT.high - 0.015 &&
            [2, 3].every((k) => model.samples.some((p) => p.t > downEnd && phase(p, model.weight) === k))
          ) {
            bar.done('up');
            guide();
          }
        }
        if ((!was && model.settled) || recording !== model.recording) guide();
        drawAge += dt;
        if (drawAge > 0.08) {
          draw();
          drawAge = 0;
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
