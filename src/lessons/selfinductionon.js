import { selfInductionRig } from './kit/selfInductionRig.js';
import { SelfInductionCircuit } from './kit/selfInduction.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, seg, table, chart } from './kit/ui.js';

export default {
  id: 'selfinductionon',
  fig: '',
  title: 'رصد التحريض الذاتي عند وصل التيار',
  stampText: 'رصد',
  predict: {
    q: 'ضُبط المصباحان ليكون سطوعهما في الحالة المستقرة واحداً. إذا قطعنا التيار ثم وصلناه من جديد، فهل يضيئان معاً؟',
    options: ['مصباح فرع الوشيعة يضيء أبطأ', 'يضيء المصباحان معاً', 'مصباح فرع الوشيعة يضيء أولاً'],
    answer: 0,
    hint: 'تساوي الحالة المستقرة لا يعني تساويهما لحظة الوصل.',
  },
  conclusion: {
    page: 45, rect: [63.78, 406.54, 384.81, 472.38],
    quote: 'في الدارة، لحظة إغلاق القاطعة، يتحول التيار من العدم إلى الوجود، فتتولد في الوشيعة L قوة محركة متحرضة. وبحسب قانون لنز، تعاكس هذه القوة المحركة ازدياد التيار، لذا يضيء المصباح \u2066A₁\u2069 أبطأ.',
    why: 'نضبط أولاً المصباحين ليتساوى سطوعهما في الحالة المستقرة، ثم نقارن لحظة إعادة الوصل، فنستبعد أثر اختلاف السطوع الأصلي. وبعد قطع التيار لا يزول تيار الوشيعة فوراً، فيشكّل المصباحان عبر فرعيهما الأصليين دارة على التسلسل، ثم ينطفئان معاً.',
    src: 'تجارب إضافية · الكهرباء والمغناطيسية',
  },
  create(ctx) {
    const rig = selfInductionRig(),
      model = new SelfInductionCircuit({ balanceResistance: 100, sourceResistance: 50 });
    let ui,
      rows,
      plot,
      speed = 1,
      near = false,
      changed = 0,
      elapsed = 0,
      adjustedR = false,
      adjustedR1 = false,
      run = null,
      candidate = null,
      accumulator = 0;
    const records = [];
    const bar = lessonBar({
      ...ctx,
      group: rig.group,
      back: leave,
      steps: [
        {
          id: 'balance',
          title: 'اضبط المصباحين بالسطوع نفسه',
          todo: 'أغلق S، واسحب زالقة R، حتى يتساوى سطوع المصباحين في الحالة المستقرة.',
          target: () => (near ? null : model.closed ? rig.balance.slider : rig.sw.group),
        },
        {
          id: 'normal',
          title: 'اضبط السطوع النظامي',
          todo: 'اسحب \u2066R₁\u2069، ليكون توتر \u2066A₁\u2069 مساوياً للتوتر الاسمي \u20664 V\u2069.',
          target: () => (near ? null : rig.common.slider),
        },
        { id: 'reclose', title: 'افتح ثم أغلق', todo: 'افتح S، وانتظر حتى ينطفئ المصباحان، ثم أغلقها وارصد.', target: () => rig.sw.group },
        { id: 'observe', title: 'قارن ترتيب الإضاءة', todo: 'انظر جيداً إلى الفرق بين المصباحين لحظة الوصل، وانقر على المصباح الذي أضاء أولاً.' },
      ],
    });
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    const stable = () => model.closed && model.time - changed > 0.4;
    const equal = () => {
      const s = model.observe();
      return Math.abs(s.coilCurrent - s.otherCurrent) < 0.0015;
    };
    const normal = () => equal() && Math.abs(model.current * 100 - 4) < 0.15;
    const say = (text) => bar.say((speed === 0.1 ? 'عرض بطيء \u20660.1×\u2069.' : '') + text);
    function guide() {
      if (bar.finished)
        return say('رُصد في الشروط نفسها أن \u2066A₂\u2069 أضاء أولاً، ثم لحق به \u2066A₁\u2069. يمكنك تكرار الفتح والإغلاق، أو مقارنة منحنيات هذه الجولة في الدفتر.');
      if (!bar.has('balance'))
        return say(
          model.closed ? 'اسحب الزالقة السوداء لـ R، وانتظر حتى يستقر سطوع المصباحين ثم قارن؛ واضبط R وحدها أولاً.' : 'أغلق S، واستعمل R أولاً ليتساوى سطوع المصباحين في الحالة المستقرة.',
        );
      if (!bar.has('normal'))
        return say(
          model.closed
            ? 'تساوى سطوع المصباحين. اسحب \u2066R₁\u2069 لتضبط السطوع الكلي، وانقر على مقياس الفولت على اليمين لتقترب، حتى يبلغ \u2066A₁\u2069 التوتر الاسمي \u20664 V\u2069.'
            : 'أغلق S، ثم اضبط \u2066R₁\u2069؛ والتوتر الاسمي \u20664 V\u2069.',
        );
      if (!bar.has('reclose'))
        return say(
          model.closed
            ? 'أضاء المصباحان نظامياً. افتح S، وانتظر حتى يزول التوهج المتبقي، ثم أغلقها من جديد؛ وأبقِ المقاومات ثابتة.'
            : 'أبقِ R و\u2066R₁\u2069 ثابتتين، وانتظر حتى ينطفئ المصباحان، ثم أغلق S. ويمكنك النقر على لوحة التوقيت لتختار العرض البطيء \u20660.1×\u2069.',
        );
      if (run) return say('المصباحان يضيئان الآن. انظر أيهما يضيء أولاً؛ ولوحة التوقيت تعرض الزمن الفيزيائي الحقيقي.');
      return say(
        candidate
          ? 'انقر على المصباح الذي أضاء أولاً قبل قليل. وإذا لم ترَ بوضوح فافتح وأعِد؛ ويمكن تبديل لوحة التوقيت إلى \u20660.1×\u2069 والاقتراب من المصباحين.'
          : 'افتح الدارة، وانتظر حتى يزول التوهج المتبقي، ثم أغلق S وارصد المصباحين.',
      );
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function toggle() {
      enter();
      const closing = !model.closed;
      const eligible = closing && bar.has('normal') && model.current < 0.0002 && Math.max(...model.lampResponse) < 0.01;
      model.switch(closing);
      changed = model.time;
      candidate = null;
      if (closing) {
        elapsed = 0;
        run = {
          eligible,
          points: [[], []],
          cross: [null, null],
          R: model.balanceResistance,
          R1: model.sourceResistance,
        };
        if (eligible) bar.done('reclose');
      } else run = null;
      guide();
    }
    function speedChange(value) {
      speed = value;
      speedControl?.set(value === 1 ? 0 : 1);
      guide();
    }
    function adjust(which, p) {
      enter();
      const part = which === 'R' ? rig.balance : rig.common;
      part.setPos(clamp(part.posFromLocalX(p.x - part.group.position.x), 0, 1));
      if (which === 'R') {
        model.balanceResistance = part.pos * part.Rmax;
        adjustedR = true;
        bar.undo('balance');
      } else {
        model.sourceResistance = part.pos * part.Rmax;
        adjustedR1 = true;
      }
      changed = model.time;
      run = candidate = null;
      bar.undo('normal', 'reclose', 'observe');
      guide();
    }
    function observe(index) {
      enter();
      if (!bar.has('reclose') || !candidate) return guide();
      const earlier = candidate.cross[0] < candidate.cross[1] ? 0 : 1;
      if (index !== earlier) return say('في هذه الجولة انظر مرة أخرى إلى بداية إضاءة المصباحين. افتح S وأعِد، أو اختر \u20660.1×\u2069؛ ففي الحالة المستقرة يعود المصباحان متساويين في السطوع.');
      records.push(candidate);
      rows.el.hidden = plot.el.hidden = false;
      rows.add([
        String(records.length),
        candidate.R.toFixed(1),
        candidate.R1.toFixed(1),
        'A' + (index + 1),
        ...candidate.cross.map((t) => (t * 1000).toFixed(0)),
      ]);
      plot.series = candidate.points.map((points, i) => ({ points, color: i ? '#9e704e' : '#27636c' }));
      plot.draw();
      candidate = null;
      bar.done('observe');
      guide();
    }
    const pointer = draggable(
      rig.group,
      [
        ...[
          [rig.balance, 'R'],
          [rig.common, 'R1'],
        ].map(([part, name]) => ({
          obj: part.slider,
          plane: 'xz',
          offset: 0.038,
          keepOffset: true,
          hint: 'اسحب زالقة ' + name + '',
          onDrag: (p) => adjust(name, p),
        })),
      ],
      {
        highlight: true,
        taps: [
          { obj: rig.sw.group, hint: 'افتح S وأغلقها، وارصد المصباحين أنفسهما', onTap: toggle },
          ...rig.lamps.map((lamp, i) => ({
            obj: lamp.group,
            hint: 'اختر المصباح A الذي أضاء أولاً قبل قليل' + (i + 1),
            onTap: () => observe(i),
          })),
          {
            obj: rig.clock,
            hint: 'بدّل سرعة الرصد، واقترب من المصباحين والقاطعة أنفسها',
            onTap() {
              speedChange(speed === 1 ? 0.1 : 1);
              near = true;
              bar.near(true);
              ctx.look([0.13, 0.03, 0.035], [0, 1, 0.5], ctx.camera.aspect < 1 ? 0.56 : 0.75, leave);
            },
          },
          {
            obj: rig.meter.group,
            hint: 'اقترب من مقياس الفولت لـ \u2066A₁\u2069',
            onTap() {
              near = true;
              bar.near(true);
              ctx.look([0.25, 0.05, -0.01], [0, 0.5, 1], ctx.camera.aspect < 1 ? 0.29 : 0.17, leave);
              guide();
            },
          },
        ],
      },
    );
    let speedControl;
    function reset() {
      model.reset();
      model.balanceResistance = 100;
      model.sourceResistance = 50;
      rig.balance.setPos(100 / 150);
      rig.common.setPos(50 / 75);
      changed = elapsed = accumulator = 0;
      adjustedR = adjustedR1 = false;
      run = candidate = null;
      records.length = 0;
      rows.clear();
      rows.el.hidden = plot.el.hidden = true;
      plot.series = [];
      speedChange(1);
      bar.undo('balance', 'normal', 'reclose', 'observe');
      leave();
      rig.draw(model, 1, speed, elapsed);
    }
    rig.draw(model, 1, speed, 0);
    return {
      group: rig.group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.68, d: 0.55, h: 0.12 },
      view: { elev: 51, azim: -6, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = table(['الجولة', 'R / Ω', 'R₁ / Ω', 'أضاء أولاً', 'A₁ / ms', 'A₂ / ms']);
        plot = chart({
          x: { label: 't / s', min: 0, max: 0.4 },
          y: { label: 'استجابة الإضاءة النسبية', min: 0, max: 1.6 },
          legend:
            'الأزرق المخضر \u2066A₁\u2069، والبني المحمر \u2066A₂\u2069. والزمن هو الزمن الفيزيائي بعد إعادة الوصل في هذه الجولة؛ واللحظات في الجدول مسجلة عند عتبة استجابة الإضاءة نفسها \u20660.2\u2069، وهي أداة مساعدة للرصد فقط.',
        });
        rows.el.hidden = plot.el.hidden = true;
        ui.data.append(rows.el, plot.el);
        speedControl = seg('سرعة الرصد', ['سرعة حقيقية', 'عرض بطيء \u20660.1×\u2069'], (_, i) => speedChange(i === 0 ? 1 : 0.1));
        ui.notes.append(
          note(
            'الوصل الثابت يوافق المخطط الأصلي. اضبط R أولاً ليتساوى السطوع، ثم اضبط \u2066R₁\u2069، ليشير مقياس الفولت الكبير المقاومة الموصول على التفرع مع \u2066A₁\u2069 إلى \u20664 V\u2069. ويمكن تبديل سرعة الرصد مباشرة من لوحة التوقيت؛ والعرض البطيء لا يغيّر الذاتية أو المقاومة.',
          ),
          speedControl.el,
          buttons([
            { text: 'افتح S وأغلقها', onClick: toggle },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'النموذج: المولّد \u20668 V\u2069، والوشيعة \u20668 H / 50 Ω\u2069، وشكل اللفات توضيحي؛ ويُحسب المصباحان بمقاومة مكافئة \u2066100 Ω\u2069 عند نقطة العمل \u20664 V / 0.04 A\u2069، ويُضاف إلى العرض قصور ضوئي \u20660.02 s\u2069. ونهمل حمل مقياس الفولت؛ ولا نحاكي اللاخطية الكاملة لسلك التنغستن ولا إشباع القلب الحديدي.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        accumulator += dt * speed;
        while (accumulator >= 0.001) {
          accumulator -= 0.001;
          model.advance(0.001);
          if (model.closed) elapsed += 0.001;
          if (run) {
            run.points.forEach((a, i) => {
              a.push([elapsed, model.lampResponse[i]]);
              if (run.cross[i] === null && model.lampResponse[i] >= 0.2) run.cross[i] = elapsed;
            });
            if (elapsed >= 0.4) {
              candidate = run.eligible && run.cross.every((t) => t !== null) ? run : null;
              run = null;
              guide();
            }
          }
        }
        if (stable()) {
          if (adjustedR && equal() && !bar.has('balance')) {
            bar.done('balance');
            guide();
          }
          if (bar.has('balance') && adjustedR1 && normal() && !bar.has('normal')) {
            bar.done('normal');
            guide();
          }
        }
        rig.draw(model, dt, speed, elapsed);
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
