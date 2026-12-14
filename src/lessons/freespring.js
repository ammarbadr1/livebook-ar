// 图2.2-3与图2.1-4共用同一钢球：多周期计时、半振幅复测和辅助等时记录。
import { FreeSpring, springTimingMark } from './kit/freeSpring.js';
import { freeSpringRig, FREE_SPRING_TOP } from './kit/freeSpringRig.js';
import { lessonBar } from './kit/lessonbar.js';
import { draggable } from './kit/interact.js';
import { note, table, buttons, chart, h } from './kit/ui.js';

const MIN_CYCLES = 10;
export default {
  id: 'freespring',
  fig: 'الصف التاسع · التجربة 18',
  title: 'قياس زمن دور النواس المرن',
  stampText: 'قياس',
  predict: {
    q: 'إذا أنقصنا مسافة إفلات الكرة الفولاذية إلى النصف، وبقي النابض ضمن حد المرونة، فماذا يحدث لزمن الدور؟',
    options: ['لا يتغير تقريباً', 'ينقص إلى النصف أيضاً', 'يصبح ضعفين'],
    answer: 0,
    hint: 'قارن المجموعتين بالجهاز نفسه وطريقة التوقيت نفسها، واحتفظ بفروق القياس.',
  },
  conclusion: {
    page: 42, rect: [216.58, 55.77, 531.65, 118.88],
    quote: 'من هذه التجربة تجد أن زمن دور اهتزاز النواس المرن لا يتعلق بسعة الاهتزاز. وليس هذا خاصاً بالنواس المرن، فزمن دور كل حركة توافقية بسيطة لا يتعلق بسعتها.',
    why: 'الموضع الذي كانت الكرة ساكنة فيه هو موضع التوازن. نحصل على زمن الدور من الزمن الكلي t لعدة اهتزازات كاملة وعددها n: \u2066T = t/n\u2069؛ وبعد تغيير مسافة الإفلات نعيد القياس، ولا نستبدل بقراءة الساعة زمن الدور النظري. أخذ موضع الكرة كل \u20660.04 s\u2069 يُظهر تغيّراً جيبياً تقريباً؛ ويحتفظ هذا الجهاز بتخامد ضعيف، لذا تتناقص السعة ببطء، أما الحركة التوافقية المثالية فتهمل هذا الضياع.',
    src: 'المنهاج: الصف التاسع · الاهتزازات والأمواج · التجربة 18 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const model = new FreeSpring(),
      rig = freeSpringRig(model),
      { group } = rig;
    const samples = [],
      traces = [];
    let ui,
      aim,
      near = false,
      initialQ = 0,
      release = null,
      started = null,
      pending = null;
    let log,
      countForm,
      countInput,
      report,
      recordArea,
      traceNote,
      compare,
      shape,
      periodInputs = [];
    let lastFrame = null,
      lastPlot = 0,
      activeTrace = null;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        {
          id: 'release',
          title: 'السحب والإفلات',
          todo: 'تأكد أن خط الصفر على المسطرة يحاذي مركز الكرة. اسحب الكرة الفولاذية للأسفل 3–5 سم ثم أفلتها.',
          target: () => aim,
        },
        { id: 'time', title: 'التوقيت لعدة أدوار', todo: 'شغّل الساعة، وعُدّ 10 اهتزازات كاملة على الأقل، ثم أوقفها عندما تعبر الكرة الصفر بالاتجاه نفسه.', target: () => aim },
        { id: 'half', title: 'إنقاص السعة إلى النصف', todo: 'أمسك الكرة نفسها، واسحبها حسب المسطرة نفسها إلى نصف المسافة الأولى، ثم أفلتها.', target: () => aim },
        { id: 'retime', title: 'التوقيت مرة أخرى', todo: 'أعِد القياس بالساعة نفسها وطريقة العدّ نفسها، واحتفظ بتسجيلي المجموعتين.', target: () => aim },
        {
          id: 'trace',
          title: 'تسجيل المواضع في أزمنة متساوية',
          todo: 'افتح الدفتر، وابدأ التسجيل المساعد في أزمنة متساوية، ولاحظ تغيّر موضع الكرة نفسها.',
          target: () => aim,
        },
        { id: 'compare', title: 'مقارنة النتائج', todo: 'احسب زمن الدور من الزمن والعدد الأصليين، وقارن المجموعتين بخط المواضع البياني.', target: () => aim },
      ],
    });
    const say = (text, obj = null) => {
      aim = obj;
      bar.say(text);
    };
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    const halfTarget = () => samples[0]?.q / 2;
    const cm = (q) => (100 * q).toFixed(1);
    function guide() {
      if (pending)
        return say('قراءة الساعة ' + pending.t.toFixed(2) + ' ثانية. افتح الدفتر، واكتب عدد الاهتزازات الكاملة الذي عددته، ثم انقر «سجّل هذه الجولة».');
      if (started)
        return say(
          'عند تشغيل الساعة كانت الكرة تعبر الصفر نحو ' +
            (started.direction > 0 ? 'الأسفل' : 'الأعلى') +
            '. الذهاب والإياب معاً يُحسبان مرة واحدة؛ عُدّ 10 مرات على الأقل، ثم اضغط الزر البرتقالي عندما تعبر الصفر بالاتجاه نفسه.',
          rig.key,
        );
      if (model.held) return;
      if (samples.length === 2) {
        if (model.recording?.active) return say('يُسجَّل موضع الكرة كل \u20660.04 s\u2069 مدة \u20662.4 s\u2069. لا تمسك الكرة؛ ستزداد النقاط على الخط البياني تباعاً.');
        if (!bar.has('trace')) return say('سُجّل التوقيتان. افتح الدفتر وانقر «ابدأ التسجيل في أزمنة متساوية»؛ تستمر الكرة نفسها في حركتها دون تبديل.');
        if (!bar.has('compare')) return say('احسب زمن الدور لكل مجموعة من t÷n في الجدول، ثم قارن المجموعتين بخط المواضع البياني.');
        return say('قارنت سعتين مختلفتين بالكرة نفسها. التسجيلات الأصلية محفوظة، ويمكنك سحب الكرة من جديد أو تسجيل مقطع آخر من تغيّر المواضع.');
      }
      if (!release) {
        if (samples.length)
          return say(
            'كانت مسافة الإفلات في الجولة الأولى ' + cm(samples[0].q) + ' سم. أمسك الكرة نفسها واسحبها إلى نحو ' + cm(halfTarget()) + ' سم تحت الصفر، ثم أفلتها وأعِد القياس.',
            rig.ball,
          );
        return say(
          near
            ? 'كان مركز الكرة مقابل الصفر. اسحب الكرة للأسفل 3–5 سم، وانظر إلى التدريجة المقابلة لمركزها، ثم أفلتها.'
            : 'انقر على المسطرة الشاقولية لترى مركز الكرة وخط الصفر عن قرب، ثم اسحب الكرة للأسفل 3–5 سم وأفلتها.',
          near ? rig.ball : rig.ruler,
        );
      }
      if (!near) return say('أُفلتت الكرة. انقر على الساعة لتقترب منها، بحيث يبقى مركز الكرة وخط الصفر والزر في الصورة معاً.', rig.watch);
      say('عندما يعبر مركز الكرة خط الصفر صعوداً أو نزولاً، اضغط الزر البرتقالي لتشغيل الساعة، واعتبرها المرة 0؛ وتذكّر الاتجاه.', rig.key);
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
        near = true;
        bar.near(true);
        ctx.look([-0.012, 0.13, 0.035], [0, 0.18, 1], Math.max(0.74, (0.39 * innerWidth) / innerHeight), leave);
      }
      guide();
    }
    function clock() {
      enter();
      if (!near) return inspect();
      if (pending || !release || model.held || samples.length >= 2) return guide();
      const mark = springTimingMark(model);
      if (!started) {
        if (!mark.atCenter) return say('لم تعبر الكرة خط الصفر بعد. راقب مركزها، وانتظر حتى تعبر الصفر ثم اضغط الزر البرتقالي.', rig.key);
        started = mark;
        rig.display(0);
        guide();
        return;
      }
      const elapsed = model.time - started.time,
        n = mark.ordinal - started.ordinal;
      const valid = mark.atCenter && mark.direction === started.direction;
      started = null;
      rig.display(elapsed);
      if (!valid)
        return say('قراءة الساعة ' + elapsed.toFixed(2) + ' ثانية، لكن موضع التشغيل والإيقاف أو اتجاههما مختلفان. انتظر حتى تعبر الكرة الصفر بالاتجاه نفسه، وأعِد التشغيل.', rig.key);
      if (n < MIN_CYCLES) return say('هذه المرة ' + n + ' اهتزازات كاملة فقط. أعِد تشغيل الساعة عند العبور التالي للصفر، وعُدّ 10 مرات على الأقل قبل الإيقاف.', rig.key);
      pending = { q: release.q, t: +elapsed.toFixed(2), n };
      countForm.hidden = false;
      guide();
    }
    function saveCount() {
      if (!pending) return;
      if (countInput.valueAsNumber !== pending.n)
        return say('العدد الذي كتبته لا يطابق عدد مرات العبور بالاتجاه نفسه في هذه الجولة. العبور مرة للأعلى ومرة للأسفل يساوي اهتزازة كاملة واحدة؛ ويمكنك أيضاً النقر على «أعِد التوقيت» والعدّ من جديد.');
      const row = { ...pending };
      samples.push(row);
      pending = null;
      release = null;
      log.el.hidden = false;
      log.add([String(samples.length), cm(row.q), String(row.n), row.t.toFixed(2)]);
      countInput.value = '';
      countForm.hidden = true;
      bar.done(samples.length === 1 ? 'time' : 'retime');
      if (samples.length === 2) buildReport();
      guide();
    }
    function buildReport() {
      report.replaceChildren();
      periodInputs = [];
      report.append(note('احسب \u2066T = t/n\u2069 من التسجيل الأصلي، بثلاث مراتب عشرية. إزاحة الإفلات تسجيل مساعد لموضع الإفلات؛ والزمن هو قراءة الساعة الفعلية.'));
      samples.forEach((s, i) => {
        const label = 'زمن دور المجموعة ' + (i + 1) + ' / ث';
        const input = h('input', { type: 'number', step: '0.001', 'aria-label': label, style: 'width:6em' });
        input.addEventListener('input', () => bar.undo('compare'));
        periodInputs.push(input);
        report.append(h('div', { class: 'read-row' }, h('label', {}, label + ' ', input)));
      });
      compare = h(
        'select',
        { 'aria-label': 'السعة وزمن الدور' },
        h('option', { value: '' }, 'اختر نتيجة مقارنة المجموعتين'),
        h('option', { value: 'same' }, 'زمنا الدور متساويان تقريباً'),
        h('option', { value: 'half' }, 'زمن الدور نقص إلى النصف أيضاً'),
        h('option', { value: 'double' }, 'زمن الدور صار ضعفين'),
      );
      shape = h(
        'select',
        { 'aria-label': 'خط المواضع البياني في أزمنة متساوية' },
        h('option', { value: '' }, 'اختر خاصية خط المواضع البياني'),
        h('option', { value: 'sine' }, 'تغيّر جيبي تقريباً حول الصفر'),
        h('option', { value: 'line' }, 'تزداد الإزاحة بانتظام مع الزمن'),
        h('option', { value: 'equal' }, 'تتحرك مسافات متساوية في أزمنة متساوية'),
      );
      for (const el of [compare, shape]) el.addEventListener('change', () => bar.undo('compare'));
      report.append(
        h('div', { class: 'read-row' }, compare),
        h('div', { class: 'read-row' }, shape),
        buttons([
          {
            text: 'تحقق من المقارنة',
            onClick() {
              if (!bar.has('trace')) return say('انقر أولاً «ابدأ التسجيل في أزمنة متساوية»، وأكمل تسجيل مقطع دون تدخل اليد، ثم قارن.');
              if (
                periodInputs.some(
                  (input, i) =>
                    !Number.isFinite(input.valueAsNumber) ||
                    Math.abs(input.valueAsNumber - samples[i].t / samples[i].n) > 0.0006,
                )
              )
                return say('قسّم الزمن الكلي لكل مجموعة على عدد اهتزازاتها الكاملة، بثلاث مراتب عشرية؛ ولا تكتب زمن الدور النظري.');
              if (compare.value !== 'same' || shape.value !== 'sine')
                return say('قارن زمني الدور المحسوبين ونقاط المواضع: الإزاحة لا تتغير بانتظام، وإنقاص مسافة الإفلات إلى النصف لم ينقص زمن الدور إلى النصف.');
              bar.done('compare');
              guide();
            },
          },
        ]).el,
      );
      recordArea.hidden = false;
    }
    function startTrace() {
      if (samples.length < 2) return guide();
      if (model.recording?.active) return say('هذا المقطع ما زال قيد التسجيل؛ انتظر انتهاءه أو انقر «أوقف هذا المقطع».');
      if (
        model.held ||
        Math.hypot(model.q, model.v / Math.sqrt(model.parameters.stiffness / model.parameters.mass)) < 0.008
      )
        return say('الكرة تكاد تتوقف. اسحبها للأسفل قليلاً ثم أفلتها، وبعدها ابدأ التسجيل.', rig.ball);
      model.startRecording({ interval: 0.04, duration: 2.4 });
      const plot = chart({
        x: { label: 't / s', min: 0, max: 2.4 },
        y: { label: '\u2066x / cm\u2069 (الاتجاه للأسفل موجب)', min: -6, max: 6 },
        series: [{ color: '#397d90', points: [], line: false, dots: true }],
        height: 210,
        preserveAspect: true,
        legend: 'نقطة كل \u20660.04 s\u2069؛ تسجيل مساعد للموضع الفعلي للكرة نفسها، وليس صورة من كاميرا.',
      });
      const status = note('المقطع ' + (traces.length + 1) + ' · التسجيل جارٍ');
      activeTrace = { plot, status, count: -1, finished: false, valid: false };
      traces.push(activeTrace);
      traceNote.append(status, plot.el);
      guide();
    }
    function drawTrace() {
      if (!activeTrace || activeTrace.finished) return;
      const a = activeTrace,
        points = model.samples;
      if (a.count !== points.length) {
        a.count = points.length;
        a.plot.series[0].points = points.map((s) => [s.t, s.q * 100]);
        a.plot.draw();
      }
      if (!model.recording?.active) {
        a.finished = true;
        const crossings = points.slice(1).filter((s, i) => s.q * points[i].q < 0).length;
        a.valid = !a.interrupted && points.at(-1).t >= 2.39 && !points.some((s) => s.held) && crossings >= 4;
        a.status.textContent =
          'المقطع ' +
          traces.length +
          ' · ' +
          (a.valid ? 'تسجيل كامل لاهتزاز حر' : 'توقّف مبكراً أو تدخّلت اليد؛ التسجيل الأصلي محفوظ، ويمكنك تسجيل مقطع آخر');
        if (a.valid) bar.done('trace');
        guide();
      }
    }
    const manip = draggable(
      group,
      [
        {
          obj: rig.ball,
          plane: 'xy',
          offset: FREE_SPRING_TOP.z,
          enabled: () => !pending,
          onStart() {
            enter();
            initialQ = model.q;
            if (activeTrace && !activeTrace.finished) activeTrace.interrupted = true;
            if (samples.length === 0) bar.undo('release');
            else if (samples.length === 1) bar.undo('half');
            model.grab();
            started = null;
            release = null;
          },
          onDrag(p, from) {
            if (!from) return;
            model.move(initialQ - (p.y - from.y));
            rig.pose();
            if (samples.length === 1) say('اجعل مركز الكرة مقابل نحو ' + cm(halfTarget()) + ' سم تحت الصفر، ثم أفلت؛ واستعمل المسطرة نفسها.');
            else say('انظر إلى التدريجة المقابلة لمركز الكرة، واسحبها للأسفل 3–5 سم، ثم أفلتها.');
          },
          onEnd(moved) {
            model.release();
            rig.pose();
            if (samples.length >= 2) return guide();
            if (samples.length === 0 && model.q >= 0.029 && model.q <= 0.055) {
              release = { q: model.q };
              bar.done('release');
            } else if (samples.length === 1 && Math.abs(model.q - halfTarget()) <= 0.002) {
              release = { q: model.q };
              bar.done('half');
            }
            if (!moved && !near) inspect();
            else guide();
          },
        },
      ],
      {
        highlight: true,
        taps: [
          { obj: rig.key, onTap: clock },
          { obj: rig.watch, onTap: inspect },
          { obj: rig.ruler, onTap: inspect },
        ],
      },
    );
    function reset() {
      document.querySelector('.chart-zoom')?.click();
      if (near) leave();
      model.reset();
      samples.length = traces.length = 0;
      release = started = pending = activeTrace = null;
      lastFrame = null;
      rig.pose();
      rig.display(0);
      if (log) {
        log.clear();
        log.el.hidden = true;
        countInput.value = '';
        countForm.hidden = true;
        report.replaceChildren();
        traceNote.replaceChildren();
        recordArea.hidden = true;
      }
      bar.undo('release', 'time', 'half', 'retime', 'trace', 'compare');
      guide();
    }
    return {
      group,
      size: { w: 0.46, d: 0.24, h: 0.53 },
      card: false,
      view: { elev: 14, azim: -6, lookY: 0.5, margin: 1.07 },
      toggles: ['steps'],
      pointer: manip,
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        log = table(['المجموعة', 'إزاحة الإفلات / سم (مساعد)', 'عدد الاهتزازات الكاملة', 'الساعة / ث']);
        log.el.hidden = true;
        countInput = h('input', { type: 'number', step: '1', 'aria-label': 'عدد الاهتزازات الكاملة', style: 'width:6em' });
        countForm = h(
          'div',
          {},
          h('div', { class: 'read-row' }, h('label', {}, 'عدد الاهتزازات الكاملة ', countInput)),
          buttons([
            { text: 'سجّل هذه الجولة', onClick: saveCount },
            {
              text: 'أعِد التوقيت',
              onClick() {
                pending = started = null;
                countForm.hidden = true;
                guide();
              },
            },
          ]).el,
        );
        countForm.hidden = true;
        report = h('div', {});
        traceNote = h('div', {});
        recordArea = h(
          'div',
          {},
          note('تسجيل مساعد في أزمنة متساوية: تستمر الكرة نفسها في حركتها، ويؤخذ موضعها الفعلي كل \u20660.04 s\u2069. كل مقطع يُحفظ تسجيله الأصلي على حدة.'),
          buttons([
            { text: 'ابدأ التسجيل في أزمنة متساوية', onClick: startTrace },
            {
              text: 'أوقف هذا المقطع',
              onClick() {
                model.stopRecording();
                drawTrace();
              },
            },
          ]).el,
          traceNote,
        );
        recordArea.hidden = true;
        ui.data.append(countForm, log.el, recordArea, report);
        ui.notes.append(
          note(
            'انقر على المسطرة الشاقولية أو الساعة لتقترب منهما؛ واسحب الكرة ثم أفلتها. اضغط الزر البرتقالي لتشغيل الساعة وإيقافها عندما يعبر مركز الكرة خط الصفر بالاتجاه نفسه؛ العبور مرة للأعلى ومرة للأسفل اهتزازة كاملة واحدة. العدد 10 هو الحد الأدنى في هذا النموذج، والأفضل عدد أكبر.',
          ),
          note(
            'نابض خفيف ضمن حد المرونة الخطية، وكتلته مهملة، مع تخامد ضعيف بمقاومة الهواء. تتوقف الكرة عندما تُمسَك، وبعد الإفلات تبدأ الاهتزاز من ذلك الموضع؛ ولا تُستبدل الكرة ولا تُمحى التسجيلات الأصلية تلقائياً.',
          ),
          buttons([{ text: 'إعادة كل شيء', onClick: reset }]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        const now = performance.now(),
          elapsed = lastFrame === null ? 0 : Math.min(0.25, (now - lastFrame) / 1000);
        lastFrame = now;
        model.advance(elapsed);
        rig.pose();
        if (started) rig.display(model.time - started.time);
        if (now - lastPlot > 100 || (activeTrace && !model.recording?.active)) {
          lastPlot = now;
          drawTrace();
        }
      },
      dispose() {
        document.querySelector('.chart-zoom')?.click();
        manip.dispose();
        rig.dispose();
        bar.dispose();
      },
    };
  },
};
