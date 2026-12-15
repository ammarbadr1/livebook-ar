import { ShieldingExperiment, SHIELDING_HINGE } from './kit/staticShielding.js';
import { shieldingRig } from './kit/shieldingRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, h } from './kit/ui.js';

export default {
  id: 'staticshielding',
  fig: '',
  title: 'رصد الحجب الكهربائي الساكن',
  stampText: 'رصد',
  predict: {
    q: 'إذا أبقينا الكرة المشحونة نفسها عند موضع الاقتراب نفسه، وغطّينا الكشّاف بشبكة معدنية، فكيف تصبح ورقتا الكشّاف الأصلي؟',
    options: ['يصغر انفراجهما بوضوح', 'يكبر انفراجهما', 'لا يتغيران أبداً حتماً'],
    answer: 0,
  },
  conclusion: {
    crops: [
      { page: 23, rect: [64.0, 645.0, 384.0, 728.0] },
      { page: 24, rect: [216.5, 231.08, 537.5, 336.19] },
    ],
    quote: 'إذا وضعنا جهازاً كهربائياً داخل غلاف معدني مغلق، فحتى لو وُجد حقل كهربائي خارج الغلاف، تبقى شدة الحقل داخله صفراً، فلا يؤثر الحقل الخارجي في الجهاز الذي بداخله. ويُسمّى هذا الدور للغلاف المعدني الحجب الكهربائي الساكن. ولا يلزم لتحقيق الحجب وعاء معدني محكم، فالشبكة المعدنية أيضاً تقوم بدور الحجب.',
    why: 'تُعيد الكرة الخارجية توزيع الشحنات الحرة في الشبكة المعدنية، فيضعف الحقل في الداخل، لذا يكون انفراج الورقتين أصغر عند الاقتراب نفسه. وفي هذا الجهاز القفص الشبكي والكشّاف معزول كل منهما، والقفص غير موصول بالأرض، ولم يُفرَّغ الكشّاف. وفتحات الشبكة المحدودة والفتحة السفلية تتركان أثراً متبقياً، فلا يجوز القول إن «عدم الانفراج الواضح» يعني أن الحقل في الداخل صفر تماماً في كل مكان؛ وانفراج الورقتين وحده لا يحدد نوع الشحنة.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const look = ctx.look;
    ctx = { ...ctx, look: (at, ...args) => look([at[0], at[1] + 0.01, at[2]], ...args) };
    const model = new ShieldingExperiment();
    function initialPose() {
      model.reset();
      model.setCageAngle(Math.PI / 2);
      model.setCage([0, 0, 0]);
    }
    initialPose();
    const rig = shieldingRig(model),
      { group } = rig,
      records = new Map();
    let ui, aim, photos, report, effect, reason;
    let near = false,
      nearSince = 0,
      lastChange = 0,
      wasReady = false,
      startBearing = null,
      startAngle = 0,
      activeKind = 'open';
    const approached = { open: true, covered: false };
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'open', title: 'الرصد دون غطاء', todo: 'قرّب الكرة المشحونة، واقترب من ورقتي الكشّاف الأصلي.', target: () => aim },
        { id: 'covered', title: 'الرصد مع الغطاء', todo: 'أبعد الكرة، وأعِد الشبكة المعدنية، ثم انقل الكرة نفسها إلى الموضع القريب الأصلي.', target: () => aim },
        { id: 'compare', title: 'قارن وفسّر', todo: 'افتح الدفتر، وقارن الرصدين وفسّر.', target: () => aim },
      ],
    });
    const kind = () =>
      model.cageAngle > (89 * Math.PI) / 180 ? 'open' : model.cageAngle < Math.PI / 180 ? 'covered' : null;
    const far = () => model.source[2] > 0.4595,
      close = () => model.source[2] < 0.1505;
    const ready = () =>
      near &&
      model.time - nearSince > 1 &&
      model.time - lastChange > 1.2 &&
      Math.max(...model.velocities.map(Math.abs)) < 0.003;
    const say = (text, obj = null) => {
      aim = obj;
      bar.say(text);
    };
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    function guide() {
      if (bar.finished) return say('حُفظ الرصدان. ويمكنك متابعة فتح القفص وإغلاقه، وتقريب الكرة وإبعادها، لترصد التغير المتواصل للورقتين نفسيهما.');
      if (records.size === 2) return say('سُجّل الرصدان في الدفتر. افتحه، وقارن درجة انفراج الورقتين، وفسّر دور القفص الشبكي.');
      const current = kind(),
        wanted = records.has('open') ? 'covered' : 'open';
      if (!current || records.has(current)) {
        if (near)
          return say(
            !current
              ? 'القفص الشبكي متوقف في وضع وسطي. انقر «عُد إلى المنظر الكامل»، وأبعد الكرة أولاً، ثم افتح القفص كلياً أو أغلقه.'
              : 'رصدت هذا من قبل. انقر «عُد إلى المنظر الكامل»، وأبعد الكرة، ثم غيّر حالة القفص للمقارنة.',
          );
        if (!far()) return say('أمسك العمود العازل أولاً، وأعِد الكرة نفسها على امتداد المجرى إلى مصدّ «بعيد».', rig.sourceGrip);
        return say(
          wanted === 'covered'
            ? 'أمسك المقبض الأفقي الأخضر للقفص، واسحبه على امتداد القوس نحو الأمام والأسفل، حتى يُغطّى القفص الأصلي كلياً.'
            : 'أمسك المقبض الأفقي الأخضر للقفص، واسحبه على امتداد القوس نحو الخلف والأعلى، لتفتحه إلى الخلف.',
          rig.coverGrip,
        );
      }
      if (!approached[current]) {
        if (near) return say('انقر «عُد إلى المنظر الكامل»، وأعِد الكرة أولاً إلى البعيد، ثم قرّبها على امتداد المجرى الأصلي؛ وهذه المرة أبقِ حالة القفص كما هي.');
        return say('اسحب الكرة نفسها أولاً عائداً إلى مصدّ «بعيد»، ثم قرّبها على امتداد المجرى الأصلي، وارصد التغير هذه المرة.', rig.sourceGrip);
      }
      if (!close()) {
        if (near) return say('انقر «عُد إلى المنظر الكامل»، واسحب الكرة على امتداد المجرى الخشبي الأصلي إلى مصدّ «قريب»، ثم اقترب من الورقتين.');
        return say('أمسك العمود العازل الأخضر الفاتح، واسحب الكرة على امتداد المجرى الخشبي إلى مصدّ «قريب»؛ والكرة لا تلمس الكشّاف أبداً.', rig.sourceGrip);
      }
      if (!near) return say('الكرة في الموضع القريب. انقر على النافذة الزجاجية للكشّاف، لتقترب من الورقتين المعدنيتين الأصليتين.', rig.scopePick);
      if (!ready()) return say('انتبه إلى تغيّر الورقتين الأصليتين. وانتظر حتى تستقرا، ثم انقر على النافذة الزجاجية لتترك هذا الرصد.');
      return say(
        current === 'open'
          ? 'انظر جيداً إلى انفراج الورقتين دون غطاء؛ ثم انقر على النافذة الزجاجية، لتترك هذا الرصد.'
          : records.has('open')
            ? 'قارن بما رأيت قبل قليل: كم انفرجت الورقتان مع الغطاء؟ ثم انقر على النافذة الزجاجية لتترك الرصد.'
            : 'انظر جيداً إلى انفراج الورقتين مع الغطاء؛ ثم انقر على النافذة الزجاجية، لتترك هذا الرصد.',
      );
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      near = true;
      nearSince = model.time;
      bar.near(true);
      ctx.look([0, 0.097, 0], [0.55, 0.12, 1], Math.max(0.34, ctx.camera.aspect * 0.18), leave);
      guide();
    }
    function snapshot(record) {
      const canvas = h('canvas', {
        width: 300,
        height: 210,
        'aria-label': record.kind === 'open' ? 'سجل الورقتين جانبياً دون غطاء' : 'سجل الورقتين جانبياً مع الغطاء',
      });
      canvas.style.cssText = 'width:100%;height:auto;display:block';
      const g = canvas.getContext('2d');
      g.fillStyle = '#f5efdf';
      g.fillRect(0, 0, 300, 210);
      g.strokeStyle = '#ad9978';
      g.lineWidth = 5;
      g.beginPath();
      g.arc(150, 108, 73, 0, 2 * Math.PI);
      g.stroke();
      g.strokeStyle = '#879496';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(150, 23);
      g.lineTo(150, 92);
      g.stroke();
      g.fillStyle = '#a6adb0';
      g.beginPath();
      g.arc(150, 21, 8, 0, 2 * Math.PI);
      g.fill();
      g.strokeStyle = '#aa7d27';
      g.lineWidth = 3.5;
      record.angles.forEach((angle, i) => {
        const side = i ? 1 : -1;
        g.beginPath();
        g.moveTo(150 + side * 1.2, 92);
        g.lineTo(150 + side * (1.2 + 70 * Math.sin(angle)), 92 + 70 * Math.cos(angle));
        g.stroke();
      });
      g.fillStyle = '#66645a';
      g.font = '13px sans-serif';
      g.textAlign = 'center';
      g.fillText('المسقط الجانبي للورقتين عندئذ · ليس مقياس قياس', 150, 200);
      return h(
        'figure',
        {},
        canvas,
        h('figcaption', {}, record.kind === 'open' ? 'دون غطاء · الكرة عند المصدّ القريب' : 'مع الغطاء · الكرة نفسها، والمصدّ القريب نفسه'),
      );
    }
    function observe() {
      enter();
      if (!near) return inspect();
      const current = kind();
      if (!current || records.has(current) || !approached[current] || !close() || !ready()) return guide();
      const record = { kind: current, angles: [...model.angles], source: [...model.source], time: model.time };
      records.set(current, record);
      photos.append(snapshot(record));
      bar.done(current);
      report.hidden = records.size !== 2;
      guide();
    }
    function changed() {
      lastChange = model.time;
      const current = kind();
      if (current !== activeKind) {
        approached.open = approached.covered = false;
        activeKind = current;
      }
      if (current && far()) approached[current] = true;
      rig.pose();
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.sourcePick,
          anchor: rig.source,
          plane: 'xz',
          offset: 0.085,
          keepOffset: true,
          onStart: enter,
          onDrag(p) {
            const z = clamp(p.z, 0.15, 0.46);
            if (Math.abs(z - model.source[2]) < 1e-7) return;
            model.setSource([0, 0.17, z]);
            changed();
          },
          onEnd: guide,
        },
        {
          obj: rig.coverPick,
          plane: 'yz',
          offset: 0,
          onStart(p) {
            enter();
            startAngle = model.cageAngle;
            startBearing = p ? Math.atan2(p.y - SHIELDING_HINGE[1], p.z - SHIELDING_HINGE[2]) : null;
          },
          onDrag(p) {
            if (startBearing === null) return;
            const bearing = Math.atan2(p.y - SHIELDING_HINGE[1], p.z - SHIELDING_HINGE[2]),
              delta = Math.atan2(Math.sin(bearing - startBearing), Math.cos(bearing - startBearing));
            const angle = clamp(startAngle + delta, 0, Math.PI / 2);
            if (Math.abs(angle - model.cageAngle) < 1e-6) return;
            model.setCageAngle(angle);
            changed();
          },
          onEnd: guide,
        },
      ],
      { highlight: true, taps: [{ obj: rig.scopePick, onTap: observe }] },
    );
    function reset() {
      initialPose();
      records.clear();
      photos.replaceChildren();
      report.hidden = true;
      effect.value = reason.value = '';
      approached.open = true;
      approached.covered = false;
      activeKind = 'open';
      lastChange = 0;
      wasReady = false;
      rig.pose();
      bar.undo('open', 'covered', 'compare');
      if (near) leave();
      else guide();
    }
    const mounted = new group.constructor();
    mounted.add(group);
    group.position.y = 0.01;
    return {
      group: mounted,
      pointer,
      card: false,
      toggles: ['steps'],
      size: { w: 0.34, d: 1.09, h: 0.43 },
      view: { elev: 25, azim: 32, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        photos = h('div');
        const select = (label, options) =>
          h(
            'select',
            { 'aria-label': label },
            h('option', { value: '' }, label),
            ...options.map(([value, text]) => h('option', { value }, text)),
          );
        effect = select('انفراج الورقتين بعد التغطية', [
          ['less', 'صغر بوضوح'],
          ['more', 'كبر بوضوح'],
          ['same', 'لم يتغير تقريباً'],
        ]);
        reason = select('لماذا يؤثر القفص الشبكي', [
          ['field', 'تُعاد توزيع الشحنات، فيضعف الحقل في الداخل'],
          ['ground', 'وصل الكشّاف بالأرض فأفرغه'],
          ['source', 'جعل الكرة الخارجية تفقد شحنتها'],
        ]);
        for (const el of [effect, reason])
          el.addEventListener('change', () => {
            bar.undo('compare');
            guide();
          });
        report = h(
          'div',
          {},
          note('الكشّاف نفسه والكرة نفسها، والكرة عند المصدّ القريب نفسه في المرتين. والقفص غير موصول بالأرض؛ والسجلان يرسمان زاوية الورقتين الأصليتين عندئذ.'),
          ...[effect, reason].map((el) => h('div', { class: 'read-row' }, el)),
          buttons([
            {
              text: 'تحقق من الرصد',
              onClick() {
                if (records.size !== 2) return guide();
                if (effect.value !== 'less') return say('قارن بسجلي الورقتين: مع الغطاء كان الانفراج أصغر بوضوح، لا أكبر ولا مساوياً.');
                if (reason.value !== 'field')
                  return say('الكرة الأصلية ما زالت مشحونة، والكشّاف غير موصول بالأرض. فالشحنات الحرة في الشبكة المعدنية يُعاد توزيعها، فيضعف الحقل في الداخل.');
                bar.done('compare');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(photos, report);
        ui.notes.append(
          note(
            'اسحب العمود العازل الأخضر الفاتح، لتقرّب الكرة أو تبعدها على امتداد المجرى الخشبي. واسحب المقبض الأفقي الأخضر أعلى القفص، لتفتحه أو تغلقه على امتداد القوس. وانقر على النافذة الزجاجية لتقترب، وبعد الاستقرار انقر مرة أخرى لتترك الرصد؛ وانقر «عُد إلى المنظر الكامل» لتتابع العمل. ويمكن تبديل ترتيب رصد حالتي القفص.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'الكرة والكشّاف لا يتلامسان أبداً. وقد أُفرغت الشحنة الصافية المتبقية في الكشّاف أولاً، ويبقى معزولاً أثناء الرصد؛ ولا نصله بالأرض باستمرار. وزاوية الانفراج للمقارنة النوعية فقط، ولا تحدد نوع الشحنة.',
          ),
          note(
            'لتسهيل المقارنة المتكررة، نستعمل هنا قفصاً شبكياً بغطاء قلاب محمولاً على مسند عازل، وهو توسيع عملي لجهاز الكتاب. والشبكة المعدنية ذات الأوجه الخمسة مفتوحة من الأسفل، ولم نضف لوحاً معدنياً سفلياً؛ والمفصل الاحتكاكي يمكنه الإبقاء على الوضع الوسطي.',
          ),
          note(
            'نعتمد تقريب تساوي الكمون لأسلاك محدودة القطر وحساب القوى على الورقتين، ونهمل الوسط الزجاجي واستقطاب الكرة الخارجية نفسها؛ وهذه ليست معايرة لجهاز حقيقي. وفتحات الشبكة المحدودة والفتحة السفلية تجعل الحقل المتبقي في الداخل ليس صفراً تماماً.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        model.advance(dt);
        rig.pose();
        const current = kind();
        if (current && far()) approached[current] = true;
        const isReady = ready();
        if (isReady !== wasReady) {
          wasReady = isReady;
          guide();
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
