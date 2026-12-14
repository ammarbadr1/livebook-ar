import { SpringPhase } from './kit/springPhase.js';
import { springPhaseRig, PHASE_BALL_Z } from './kit/springPhaseRig.js';
import { draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, table, buttons, chart, h } from './kit/ui.js';

export default {
  id: 'springphase',
  fig: 'الصف التاسع · التجربة 17',
  title: 'رصد اهتزاز كرتين',
  stampText: 'رصد',
  predict: {
    q: 'نواسان مرنان متماثلان سُحبا المسافة نفسها، وأُفلتا أحدهما بعد الآخر. ما الذي يمكن أن يتغير؟',
    options: ['توافق الاهتزازين (الطور)', 'صلابة النابض', 'كتلة الكرة الفولاذية'],
    answer: 0,
  },
  conclusion: {
    page: 43, rect: [63.78, 125.77, 384.77, 188.88],
    quote: 'في المثال السابق تبقى الكرتان اللتان أُفلتتا معاً متوافقتين دائماً في اهتزازهما، فنقول إن طوريهما متساويان؛ أما الكرتان اللتان لم تُفلتا معاً، فنقول إن طور الكرة الثانية متأخر عن طور الكرة الأولى.',
    why: 'عندما تُفلت الكرتان من الموضع نفسه في اللحظة نفسها، تعبران موضع التوازن معاً، وتصلان إلى الطرف نفسه معاً. الإفلات المتتابع يغيّر علاقة الطور، لكنه لا يغيّر زمن الدور الخاص بكل منهما؛ وإذا كان الفارق عدداً صحيحاً من الأدوار تماماً، فقد تبقيان متفقتين في الطور. في هذا الجهاز تخامد ضعيف، فالكرة التي أُفلتت أولاً تتخامد مدة أطول، ولا يعني ذلك أن سعتها الابتدائية مختلفة. ملقط الكرتين مجرد وسيلة مساعدة للعمل بالفأرة، ولا يقيّد الكرة بعد أن يُفتح.',
    src: 'المنهاج: الصف التاسع · الاهتزازات والأمواج · التجربة 17 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const model = new SpringPhase(),
      rig = springPhaseRig(model),
      { group } = rig;
    let ui,
      aim,
      near = false,
      startCarriage = 0,
      startQ = 0,
      capture = null,
      waitingFor = null,
      lastFrame = null;
    let log, plots, compare, whole, report;
    const records = [];
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'pull', title: 'السحب معاً', todo: 'اسحب المقبض البني المشترك للأسفل، لتسحب الكرتين معاً بعيداً عن الخط O.', target: () => aim },
        { id: 'same', title: 'الإفلات معاً', todo: 'اضغط الزر الأزرق في الوسط لتفلت الكرتين معاً، وراقب توافق اهتزازهما.', target: () => aim },
        { id: 'return', title: 'إعادة الكرتين إلى الملقطين', todo: 'اسحب الكرتين A وB كلاً إلى ملقطها المفتوح، ثم أفلتها لتُمسَك.', target: () => aim },
        { id: 'different', title: 'الإفلات المتتابع', todo: 'اضغط الزر A، وعندما تعبر A الخط O أول مرة اضغط الزر B، ثم راقب.', target: () => aim },
        { id: 'compare', title: 'مقارنة التوافق', todo: 'قارن في الدفتر بين الرصدين: زمن الدور، وخط المواضع البياني، وفارق زمن الإفلات.', target: () => aim },
      ],
    });
    const say = (text, obj = null) => {
      aim = obj;
      bar.say(text);
    };
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    const names = ['A', 'B'];
    const bothHeld = () => model.clamped.every(Boolean);
    function guide() {
      if (capture) return say('أُفلتت الكرتان. لاحظ هل تعبران الخط O معاً، وتصلان إلى الطرف نفسه معاً؛ راقب نحو 4 ثوانٍ متواصلة، ولا تلمس الكرتين.');
      if (bar.has('same') && bar.has('different'))
        return say(
          bar.finished
            ? 'التسجيلان الأصليان محفوظان. يمكنك تجربة فوارق مختلفة في زمن الإفلات، ومنها فارق يساوي دوراً كاملاً.'
            : 'رُصدت الحالتان. افتح الدفتر، وقارن التوافق بخطوط المواضع الأصلية وتسجيل أدوار العبور.',
        );
      if (bothHeld()) {
        const q = model.bodies.map((b) => b.q);
        if (Math.min(...q) < 0.025)
          return say(
            near
              ? 'اسحب المقبض البني في الوسط للأسفل، لتبعد الكرتين نحو قطر ونصف قطر الكرة، ثم أفلت المقبض. يبقى الملقطان ممسكين بالكرتين.'
              : 'اسحب المقبض البني في الوسط للأسفل، لتبعد الكرتين نحو قطر ونصف قطر الكرة؛ وانقر على اللوح الخلفي لتنظر إليه من الأمام عن قرب.',
            rig.handle,
          );
        if (Math.abs(q[0] - q[1]) > 0.002)
          return say('ارتفاعا الكرتين في الملقطين مختلفان قليلاً. أمسك كل كرة وضعها في منتصف ملقطها ثم أفلتها، حتى تكون المسافتان متساويتين قدر الإمكان.', rig.balls[0]);
        bar.done('pull');
        if (bar.has('same')) {
          bar.done('return');
          return say('عادت الكرتان إلى ملقطيهما. اضغط الزر A على اليسار، وعندما تعبر A الخط O أول مرة اضغط الزر B على اليمين.', rig.buttons[0]);
        }
        return say('الكرتان ما زالتا في الملقطين. اضغط الزر الأزرق في الوسط «إفلات معاً»؛ فإفلات المقبض المشترك لا يفلت الكرتين.', rig.releaseBoth);
      }
      const waiting = waitingFor;
      if (waiting !== null && model.clamped[waiting])
        return say(
          'الكرة ' +
            names[1 - waiting] +
            ' وحدها أُفلتت. عندما تعبر الخط O اضغط الزر ' +
            names[waiting] +
            ' لتفلت الكرة الأخرى؛ ولا تضغط زر كرة أُفلتت من قبل.',
          rig.buttons[waiting],
        );
      const missing = model.clamped.findIndex((v) => !v);
      say(
        'أمسك الكرة ' + names[missing] + '، واسحبها للأعلى أو للأسفل إلى ملقطها المفتوح، حتى يحاذي مركزها منتصف فكّي الملقط، ثم أفلتها. وتبقى الكرة الأخرى كما هي.',
        rig.balls[missing],
      );
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      enter();
      near = true;
      bar.near(true);
      ctx.look([0, rig.equilibriumY, 0.015], [0, 0, 1], Math.max(0.78, (0.48 * innerWidth) / innerHeight), leave);
      guide();
    }
    function interrupt() {
      if (!capture) return;
      for (const b of model.bodies) b.stopRecording();
      finish('عمل في منتصف الطريق، لم يكتمل الرصد');
    }
    function startObservation() {
      if (model.bodies.some((b) => b.held) || model.releases.some((r) => !r)) return guide();
      const r = model.releases.map((v) => ({ ...v }));
      if (Math.min(...r.map((v) => v.q)) < 0.025) {
        say('السحب في هذه الجولة قليل جداً، أو كان الإفلات من فوق الخط O. أعِد الكرتين أولاً إلى الملقطين، ثم اسحب المقبض المشترك للأسفل وحاول مرة أخرى.', rig.balls[0]);
        return;
      }
      for (const b of model.bodies) b.startRecording({ interval: 0.04, duration: 3.4 });
      capture = { start: model.time, releases: r };
      guide();
    }
    function release(index) {
      enter();
      const previouslyBoth = bothHeld();
      const changed = index === null ? model.openBoth() : model.clamped[index] && model.open(index);
      rig.pose();
      if (!changed) {
        say('هذا الملقط مفتوح من قبل، والزر لن يعيد تحريك الكرة. لتعيد التجربة، أمسك الكرة وأرجعها إلى الملقط ثم أفلتها.', rig.balls[index ?? 0]);
        return;
      }
      waitingFor = previouslyBoth && index !== null ? 1 - index : null;
      if (!near) inspect();
      startObservation();
    }
    function finish(interrupted = '') {
      if (!capture) return;
      const r = capture;
      capture = null;
      const c = model.comparison(),
        periods = [model.period(0), model.period(1)];
      const aligned = Math.abs(r.releases[0].q - r.releases[1].q) <= 0.002;
      const delay = r.releases[1].time - r.releases[0].time;
      let kind = interrupted
        ? 'interrupted'
        : !aligned
          ? 'unequal'
          : Math.abs(delay) < 0.001
            ? 'same'
            : Math.abs(c?.difference ?? 0) < 0.2
              ? 'whole'
              : Math.abs(c?.difference ?? 0) < 0.45
                ? 'small'
                : 'different';
      if (!interrupted && (!c || periods.some((v) => !v))) kind = 'interrupted';
      const rec = {
        ...r,
        delay,
        periods,
        kind,
        points: model.bodies.map((b) => b.samples.map((s) => [s.t, s.q * 100])),
      };
      records.push(rec);
      log.el.hidden = false;
      log.add([
        String(records.length),
        Math.abs(delay) < 0.001 ? 'معاً' : delay > 0 ? 'A أولاً' : 'B أولاً',
        Math.abs(delay).toFixed(3),
        ...periods.map((p) => (p ? p.period.toFixed(3) : '—')),
        interrupted || (kind === 'unequal' ? 'ارتفاعا الإفلات مختلفان' : 'رُصد'),
      ]);
      const plot = chart({
        x: { label: '\u2066t / s\u2069 (بعد إفلات الكرتين)', min: 0, max: 3.4 },
        y: { label: '\u2066x / cm\u2069 (الاتجاه للأسفل موجب)', min: -6, max: 6 },
        height: 205,
        preserveAspect: true,
        series: [
          { color: '#397d90', points: rec.points[0] },
          { color: '#b8794a', points: rec.points[1], dash: true },
        ],
        legend: 'الجولة ' + records.length + ': الخط الأزرق المتصل A، والخط البني المتقطع B. تؤخذ العينات في اللحظة نفسها، وعندما يتطابق الاهتزازان ينطبق الخطان.',
      });
      plots.append(plot.el);
      if (kind === 'same') bar.done('same');
      if (kind === 'different' && bar.has('same') && bar.has('return')) {
        bar.done('different');
        if (report) report.hidden = false;
      }
      if (kind === 'whole')
        return say(
          'مع أن الإفلات كان متتابعاً، عادت الكرتان قريبتين من التوافق في الطور: فارق زمن الإفلات قريب من دور كامل. التسجيل الأصلي محفوظ؛ أعِد الكرتين إلى الملقطين، وفي المرة القادمة أفلت B عندما تعبر A الخط O أول مرة.',
          rig.balls[0],
        );
      if (kind === 'small')
        return say('فرق الطور هذه المرة صغير جداً ويصعب رؤيته. التسجيل الأصلي محفوظ؛ أعِد الكرتين إلى الملقطين، وفي المرة القادمة أفلت B عندما تعبر A الخط O أول مرة.', rig.balls[0]);
      if (kind === 'unequal')
        return say('ارتفاعا الإفلات هذه المرة مختلفان، فلا تصلح للمقارنة بسعة واحدة. التسجيل الأصلي محفوظ؛ ضع كل كرة في منتصف ملقطها، ثم أفلت.', rig.balls[0]);
      if (kind === 'different' && !bar.has('same'))
        return say('حُفظ تسجيل الإفلات المتتابع في هذه الجولة. بقي أن تقارن بالإفلات معاً: أعِد الكرتين إلى الملقطين، ثم اضغط الزر الأزرق في الوسط.', rig.balls[0]);
      guide();
    }
    const manip = draggable(
      group,
      [
        {
          obj: rig.handle,
          plane: 'xy',
          offset: 0.07,
          onStart() {
            enter();
            if (model.clamped.some(Boolean)) interrupt();
            startCarriage = model.carriage;
          },
          onDrag(p, from) {
            if (!from) return;
            model.moveCarriage(startCarriage - (p.y - from.y));
            rig.pose();
          },
          onEnd() {
            guide();
          },
        },
        ...rig.balls.map((ball, i) => ({
          obj: ball,
          plane: 'xy',
          offset: PHASE_BALL_Z,
          onStart() {
            enter();
            interrupt();
            waitingFor = null;
            startQ = model.bodies[i].q;
            model.grab(i);
            rig.pose();
          },
          onDrag(p, from) {
            if (!from) return;
            model.move(i, startQ - (p.y - from.y));
            rig.pose();
            say('ضع مركز الكرة ' + names[i] + ' في منتصف فكّي ملقطها، ثم أفلتها لتُمسَك؛ ولن تتحرك الكرة الأخرى.');
          },
          onEnd() {
            const caught = model.drop(i);
            rig.pose();
            if (!caught) return say(names[i] + 'الكرة ليست في منتصف الملقط، فبقيت تهتز حرة بعد الإفلات. أمسكها مرة أخرى، واجعل مركزها في منتصف فكّي الملقط.', ball);
            guide();
          },
        })),
      ],
      {
        highlight: true,
        taps: [
          { obj: rig.releaseBoth, onTap: () => release(null) },
          ...rig.buttons.map((obj, i) => ({ obj, onTap: () => release(i) })),
          { obj: rig.board, onTap: inspect },
        ],
      },
    );
    function reset() {
      document.querySelector('.chart-zoom')?.click();
      model.reset();
      capture = null;
      waitingFor = null;
      records.length = 0;
      lastFrame = null;
      rig.pose();
      log?.clear();
      if (log) log.el.hidden = true;
      plots?.replaceChildren();
      if (report) report.hidden = true;
      if (compare) compare.value = '';
      if (whole) whole.value = '';
      bar.undo('pull', 'same', 'return', 'different', 'compare');
      if (near) leave();
      else guide();
    }
    return {
      group,
      size: { w: 0.6, d: 0.24, h: 0.53 },
      card: false,
      view: { elev: 0, azim: 0, lookY: rig.equilibriumY / 0.53, margin: 1.08 },
      toggles: ['steps'],
      pointer: manip,
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        log = table(['الجولة', 'ترتيب الإفلات', 'فارق الزمن / ث', 'دور A / ث', 'دور B / ث', 'سجّل']);
        log.el.hidden = true;
        plots = h('div', {});
        compare = h(
          'select',
          { 'aria-label': 'زمن الدور والتوافق' },
          h('option', { value: '' }, 'قارن بين جولتي الرصد'),
          h('option', { value: 'phase' }, 'زمنا الدور متساويان تقريباً، أما التوافق فقد يختلف'),
          h('option', { value: 'period' }, 'الكرة التي أُفلتت أولاً يطول زمن دورها'),
          h('option', { value: 'always' }, 'تساوي زمني الدور يعني حتماً تطابق الاهتزازين'),
        );
        whole = h(
          'select',
          { 'aria-label': 'تأخير بدور كامل' },
          h('option', { value: '' }, 'إذا كان الفارق بين الإفلاتين دوراً كاملاً'),
          h('option', { value: 'same' }, 'فقد تبقيان متفقتين في الطور'),
          h('option', { value: 'different' }, 'فإنهما حتماً مختلفتان في الطور'),
        );
        for (const el of [compare, whole]) el.addEventListener('change', () => bar.undo('compare'));
        report = h(
          'div',
          {},
          note('تسجيل مساعد: يُحسب زمن الدور بمتوسط ثلاثة أدوار فعلية بين مرات العبور للخط O بالاتجاه نفسه؛ ويؤخذ في خط المواضع البياني موضع الكرة الفعلي كل \u20660.04 s\u2069، وليس منحنى جاهزاً.'),
          h('div', { class: 'read-row' }, compare),
          h('div', { class: 'read-row' }, whole),
          buttons([
            {
              text: 'تحقق من المقارنة',
              onClick() {
                if (!bar.has('same') || !bar.has('different')) return guide();
                if (compare.value !== 'phase' || whole.value !== 'same')
                  return say('قارن زمني الدور في الجولتين والخطين البيانيين للمواضع: الإفلات المتتابع يغيّر التوافق؛ وإذا انتظرت دوراً كاملاً عاد الطوران متفقين.');
                bar.done('compare');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(log.el, plots, report);
        ui.notes.append(
          note(
            'ملقط الكرتين وسيلة مساعدة للعمل بالفأرة: اسحب المقبض البني لتبعد الكرتين معاً، والزر الأزرق يفتح الملقطين، والزران A وB يفتحان كل ملقط على حدة. إذا أعدت الكرة إلى ملقطها المفتوح وجعلتها في منتصفه ثم أفلتها، يمسكها الملقط؛ ولا تُفلت من جديد إلا بالضغط على الزر.',
          ),
          note(
            'انقر على اللوح الخلفي لتنظر إليه من الأمام عن قرب. الخط O يساعد على رصد موضع التوازن فقط، واللوح ليس مسطرة قياس. النابضان متماثلان والحامل يُعدّ صلباً؛ والتخامد الضعيف يجعل الكرة التي أُفلتت أولاً تتخامد مدة أطول.',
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
        if (capture && model.time - capture.start >= 3.4) finish();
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
