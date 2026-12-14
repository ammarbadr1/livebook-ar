import { capacitorSharingRig } from './kit/capacitorSharingRig.js';
import { CapacitorSharing } from './kit/capacitorSharing.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, buttons, note, table } from './kit/ui.js';

export default {
  id: 'capacitorsharing',
  fig: '',
  title: 'دراسة الشحنة والتوتر بمكثفتين',
  stampText: 'تجربة',
  predict: {
    q: 'نشحن A، ثم نصلها على التفرع مع B المماثلة لها وغير المشحونة أصلاً؛ فكيف يصبح توتر A؟',
    options: ['ينقص إلى النصف تقريباً', 'يبقى ثابتاً تقريباً', 'يتضاعف تقريباً'],
    answer: 0,
    hint: 'المكثفتان متماثلتان؛ وبعد الوصل على التفرع يتساوى التوتران، وتتوزع الشحنة الأصلية من جديد.',
  },
  conclusion: {
    page: 44, rect: [216.5, 445.82, 537.42, 571.93],
    quote: 'تبيّن التجربة السابقة أن المكثفة إذا صارت شحنتها نصف ما كانت، صار فرق الكمون بين لبوسيها نصف ما كان أيضاً. … وتبيّن التجارب الدقيقة أن نسبة الشحنة Q التي تحملها مكثفة إلى فرق الكمون U بين لبوسيها ثابتة. وتختلف هذه النسبة عموماً من مكثفة إلى أخرى، فنسبة الشحنة Q إلى فرق الكمون U تعبّر عن خاصية المكثفة في تخزين الشحنات.',
    why: 'في المكثفتين المتماثلتين A وB، تكون B غير مشحونة أصلاً. وبعد فصل المولّد ووصلهما على التفرع، تتوزع الشحنة بينهما بالتساوي تقريباً، فينقص كل من Q وU للمكثفة A إلى النصف تقريباً. وإذا عزلنا A أولاً وفرّغنا B، ثم وصلناهما على التفرع، أمكن متابعة المقارنة. أما إذا بقيت في B شحنة متبقية فلا يتحقق شرط التوزع المتساوي. وQ هي القيمة المطلقة لشحنة أحد اللبوسين.',
    src: 'الكهرباء · الطاقة المختزنة في المكثفة',
  },
  create(ctx) {
    const rig = capacitorSharingRig(),
      { group, selector: s1, discharge: s2, meter } = rig;
    const model = new CapacitorSharing();
    let angle = 0,
      lift = s2.openAngle,
      startLift = lift,
      startBearing = null;
    let ui,
      records,
      report,
      ratio,
      relation,
      aim,
      baseline = null,
      pending = null;
    let qualified = 0,
      run = 0,
      fault = false,
      changedAt = 0,
      displayedAt = 0,
      sampleAt = 0;
    let feedback = '';
    let lastHint = '',
      lastStep = '',
      wasReady = false,
      wasEmpty = true;
    const bar = lessonBar({
      ...ctx,
      group,
      steps: [
        { id: 'charge', title: 'سجّل القيمة الابتدائية', todo: 'اسحب المقبض الأسود للقاطعة \u2066S₁\u2069 إلى 1، وانقر على مقياس الفولت لتسجّل القراءة.', target: () => aim },
        { id: 'first', title: 'التوزع المتساوي الأول', todo: 'حرّك \u2066S₁\u2069 إلى 2، وانقر على المقياس نفسه لتسجّل التوتر.', target: () => aim },
        {
          id: 'again',
          title: 'فرّغ B ثم وزّع بالتساوي',
          todo: 'افتح \u2066S₁\u2069 أولاً، وأغلق \u2066S₂\u2069 لتفرّغ B، ثم افتح \u2066S₂\u2069 وصِل 2.',
          target: () => aim,
        },
        { id: 'compare', title: 'قارن السجلات', todo: 'افتح الدفتر، وقارن التوتر قبل التوزعين المتساويين وبعدهما.', target: () => aim },
      ],
    });
    const ready = () => model.time - changedAt > 0.25 && displayedAt > changedAt + 0.08;
    const emptyB = () => Math.abs(model.voltages[1]) < Math.max(0.002, Math.abs(model.voltages[0]) * 0.002);
    function say(text, target = null) {
      text = feedback + text;
      aim = target;
      const step = bar.current;
      if (text === lastHint && step === lastStep) return;
      lastHint = text;
      lastStep = step;
      bar.say(text);
    }
    function guide() {
      if (fault) {
        if (model.contact === 2) return say('\u2066S₂\u2069 تفرّغ شحنتي A وB معاً. اسحب \u2066S₁\u2069 أولاً عائداً إلى الوسط لتفصلها.', s1.handle);
        if (model.discharging) return say('ارفع المقبض الأسود لـ \u2066S₂\u2069 لتفتحها، ثم حرّك \u2066S₁\u2069 إلى 1، لتشحن A من جديد.', s2.handle);
        return say('أُوقفت هذه المجموعة، وبقيت السجلات القديمة. حرّك \u2066S₁\u2069 إلى 1، لتشحن A من جديد.', s1.handle);
      }
      if (!ready()) return say('انظر إلى مقياس الفولت نفسه، وانتظر حتى تستقر القراءة ثم انقر على المقياس لتسجّل.', meter.screen);
      if (pending) return say('انقر على مقياس الفولت، وسجّل القراءة الفعلية بعد هذا الوصل على التفرع.', meter.screen);
      if (!baseline) {
        if (model.voltages[0] < 0.5) return say('اسحب المقبض الأسود لـ \u2066S₁\u2069 إلى نقطة التماس اليسرى 1، لتشحن A؛ وتبقى B على حالتها.', s1.handle);
        return say('انقر على مقياس الفولت، وسجّل توتر A الآن نقطة بداية لهذه المجموعة.', meter.screen);
      }
      if (qualified >= 2)
        return say(
          bar.finished
            ? 'اكتملت جولتان من التوزع المتساوي والمقارنة. ويمكنك متابعة تحريك القاطعتين، لترصد النتيجة عندما لا تُفرَّغ B.'
            : 'حُفظ سجل الجولتين. افتح الدفتر على اليسار، وقارن نسبة التوتر و\u2066Q/U\u2069.',
        );
      if (model.voltages[0] < 0.5) return say('التوتر المتبقي صغير جداً. حرّك \u2066S₁\u2069 إلى 1، واشحن من جديد ثم ابدأ مجموعة تسجيل.', s1.handle);
      if (model.contact === 2) return say('اسحب المقبض الأسود لـ \u2066S₁\u2069 عائداً إلى الوسط، لتعزل A أولاً، ثم فرّغ B.', s1.handle);
      if (model.discharging) {
        if (!emptyB()) return say('\u2066S₂\u2069 تفرّغ B الآن. ثم ارفع المقبض الأسود لـ \u2066S₂\u2069 لتفتحها.', s2.handle);
        return say('فُرّغت B. ارفع المقبض الأسود لـ \u2066S₂\u2069 لتفتحها، ثم حرّك \u2066S₁\u2069 إلى 2.', s2.handle);
      }
      if (!emptyB()) {
        if (model.contact !== 0) return say('ما زالت في B شحنة. اسحب \u2066S₁\u2069 أولاً إلى الوسط، ثم اضغط \u2066S₂\u2069 لتفرّغ B.', s1.handle);
        return say('اضغط المقبض الأسود لـ \u2066S₂\u2069، لتنزل الشفرة على نقطة التماس فتفرّغ B. وتبقى A معزولة.', s2.handle);
      }
      if (Math.abs(model.voltages[0] - baseline) > 0.025)
        return say('تغيّر توتر A. انقر على المقياس أولاً لتحدّث قراءة ما قبل الوصل على التفرع، ثم حرّكها إلى 2.', meter.screen);
      say('فُرّغت B، و\u2066S₂\u2069 مفتوحة. اسحب المقبض الأسود لـ \u2066S₁\u2069 إلى نقطة التماس اليمنى 2، لتصبح A وB على التفرع.', s1.handle);
    }
    function enter() {
      feedback = '';
      if (ui && document.body.classList.contains('predicting')) ui.go(1);
    }
    function restartRecords() {
      baseline = pending = null;
      qualified = 0;
      bar.undo('charge', 'first', 'again', 'compare');
      if (report) {
        report.hidden = true;
        ratio.value = relation.value = '';
      }
    }
    function bothDischarge() {
      if (model.contact !== 2 || !model.discharging || fault) return;
      records?.add([String(run), '—', '—', 'أُوقفت: أُغلقت ⁦S₂⁩ و⁦S₁⁩ موصولة بـ 2، فتفرّغت A وB معاً']);
      if (records) records.el.hidden = false;
      restartRecords();
      fault = true;
    }
    function setSelector(q) {
      angle = clamp(q, -s1.throwAngle, s1.throwAngle);
      s1.setAngle(angle);
      const next = Math.abs(angle) >= s1.throwAngle - 0.035 ? (angle < 0 ? 1 : 2) : 0;
      if (next === model.contact) return;
      if (next === 1) {
        restartRecords();
        run++;
        fault = false;
      }
      if (next === 2) {
        pending = {
          before: baseline,
          empty: emptyB(),
          reference: baseline !== null && Math.abs(model.voltages[0] - baseline) <= 0.025,
        };
      }
      model.setContact(next);
      changedAt = model.time;
      bothDischarge();
      guide();
    }
    function setDischarge(q) {
      lift = clamp(q, 0, s2.openAngle);
      s2.setAngle(lift);
      const closed = lift < 0.035;
      if (closed === model.discharging) return;
      model.setDischarge(closed);
      changedAt = model.time;
      bothDischarge();
      guide();
    }
    function read() {
      enter();
      if (fault || !ready()) return guide();
      const value = Number(meter.digits);
      if (pending) {
        if (!run) run = 1;
        const valid =
          pending.empty && pending.reference && pending.before >= 0.5 && Math.abs(value / pending.before - 0.5) < 0.03;
        records.el.hidden = false;
        records.add([
          String(run),
          pending.reference ? pending.before.toFixed(2) : '—',
          meter.digits,
          valid
            ? 'B غير مشحونة أصلاً، توزع متساوٍ'
            : !pending.empty
              ? 'B لم تُفرَّغ، فلا يُعدّ توزعاً متساوياً'
              : !pending.reference
                ? 'تنقص قراءة ما قبل هذا الوصل على التفرع'
                : 'تغيّرت الشروط، فأعِد هذه الجولة',
        ]);
        feedback = `سُجّل \u2066${pending.reference ? pending.before.toFixed(2) + ' → ' : ''}${meter.digits} V\u2069. ${!pending.empty ? 'B لم تُفرَّغ، فهذه الجولة ليست توزعاً متساوياً.' : !pending.reference ? 'تنقص قراءة ما قبل الوصل على التفرع، فنبدأ من جديد بالقراءة الحالية.' : ''}`;
        pending = null;
        baseline = value;
        if (value >= 0.5) bar.done('charge');
        if (valid) {
          qualified++;
          bar.done(qualified === 1 ? 'first' : 'again');
        }
        report.hidden = qualified < 2;
        guide();
        return;
      }
      if (value < 0.5) return guide();
      if (baseline !== null && Math.abs(value - baseline) <= 0.025) return guide();
      if (!run) run = 1;
      baseline = value;
      feedback = `سُجّلت نقطة البداية \u2066${meter.digits} V\u2069.`;
      records.el.hidden = false;
      records.add([String(run), meter.digits, '—', 'سجّل نقطة بداية A']);
      bar.done('charge');
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: s1.blade,
          plane: 'xz',
          offset: 0.024,
          onStart: enter,
          onDrag(p) {
            const pivot = s1.group.position.clone().add(s1.blade.position);
            setSelector(Math.atan2(p.x - pivot.x, pivot.z - p.z));
          },
          onEnd(moved) {
            if (moved) setSelector(Math.abs(angle) > s1.throwAngle * 0.65 ? Math.sign(angle) * s1.throwAngle : 0);
            guide();
          },
        },
        {
          obj: s2.blade,
          plane: 'xy',
          offset: s2.group.position.z,
          onStart(p) {
            enter();
            startLift = lift;
            const pivot = s2.group.position.clone().add(s2.blade.position);
            startBearing = p ? Math.atan2(p.y - pivot.y, p.x - pivot.x) : null;
          },
          onDrag(p) {
            if (startBearing === null) return;
            const pivot = s2.group.position.clone().add(s2.blade.position),
              bearing = Math.atan2(p.y - pivot.y, p.x - pivot.x);
            setDischarge(startLift + Math.atan2(Math.sin(bearing - startBearing), Math.cos(bearing - startBearing)));
          },
          onEnd(moved) {
            // Knife seats against its contact stop when released close to it.
            // Move the actual blade first; conduction still follows its pose.
            if (moved && lift < 0.14) setDischarge(0);
            guide();
          },
        },
      ],
      { highlight: true, taps: [{ obj: meter.screen, onTap: read }] },
    );
    function reset() {
      model.reset();
      feedback = '';
      angle = 0;
      lift = s2.openAngle;
      s1.setAngle(angle);
      s2.setAngle(lift);
      meter.draw(0);
      fault = false;
      run = 0;
      changedAt = displayedAt = sampleAt = 0;
      wasReady = false;
      wasEmpty = true;
      restartRecords();
      records.clear();
      records.el.hidden = true;
      guide();
    }
    s1.setAngle(angle);
    s2.setAngle(lift);
    meter.draw(0);
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.6, d: 0.38, h: 0.08 },
      view: { elev: 50, azim: 0, lookY: 0.3, margin: 1.06 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        records = table(['المجموعة', 'قبل الوصل على التفرع \u2066U / V\u2069', 'بعد الوصل على التفرع \u2066U / V\u2069', 'الشروط والسجل']);
        records.el.hidden = true;
        const select = (label, options) =>
          h(
            'select',
            { 'aria-label': label },
            h('option', { value: '' }, label),
            ...options.map(([value, text]) => h('option', { value }, text)),
          );
        ratio = select('التوتر بعد التوزع المتساوي يقارب', [
          ['half', '1/2'],
          ['quarter', '1/4'],
          ['same', 'مثله'],
        ]);
        relation = select('\u2066Q/U\u2069 للمكثفة نفسها', [
          ['same', 'تبقى ثابتة'],
          ['half', 'تنقص إلى النصف كل مرة'],
          ['double', 'تتضاعف كل مرة'],
        ]);
        for (const el of [ratio, relation])
          el.addEventListener('change', () => {
            feedback = '';
            bar.undo('compare');
            guide();
          });
        report = h(
          'div',
          {},
          note(
            'قارن فقط السجلات الموسومة «توزع متساوٍ»: B المماثلة غير مشحونة أصلاً، فتأخذ بعد الوصل على التفرع نحو نصف الشحنة. قارن تغيّر شحنة A بالنسبة الفعلية للتوتر.',
          ),
          ...[ratio, relation].map((el) => h('div', { class: 'read-row' }, el)),
          buttons([
            {
              text: 'تحقق من السجل',
              onClick() {
                feedback = '';
                if (qualified < 2) return guide();
                if (ratio.value !== 'half') return say('اقسم «بعد الوصل على التفرع» على «قبل الوصل على التفرع» في كل سطر: وقارن فقط الجولتين اللتين كانت فيهما B غير مشحونة أصلاً.');
                if (relation.value !== 'same')
                  return say('عند التوزع المتساوي، ينقص كل من Q وU للمكثفة A إلى النصف تقريباً. إذا نقص المقداران معاً إلى النصف، فكيف تتغير النسبة بينهما؟');
                bar.done('compare');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(records.el, report);
        ui.notes.append(
          note(
            '\u2066S₁\u2069 هي القاطعة ذات الوضعين في الوسط: 1 للشحن، و2 للوصل على التفرع، والوسط مفصول. و\u2066S₂\u2069 على يسار B: الضغط عليها يفرّغ، ورفعها يفصل. انقر على مقياس الفولت الرقمي نفسه لتحفظ القراءة الظاهرة عندئذ. وتبقى السجلات في الدفتر.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'في المرة الأولى تكون B غير مشحونة. بعد ذلك افتح ⁦S₁⁩ أولاً، وأغلق ⁦S₂⁩ لتفرّغ B، ثم افتح ⁦S₂⁩ وصِل 2. وإذا كانت ⁦S₁⁩ ما زالت على 2، فإغلاق ⁦S₂⁩ يفرّغ A وB معاً؛ وإعادة الشحن لا تفرّغ B تلقائياً.',
          ),
          note(
            'سعة كل من المكثفتين \u20662200 μF\u2069، والمولّد \u20666 V\u2069، والمقياس موصول بين طرفي A، ويعرض حتى \u20660.01 V\u2069. ومقاومة الدخل المحدودة لمقياس الفولت تجعل A تتسرّب ببطء؛ والتوزع المتساوي التقريبي للشحنة لا يعني انحفاظ طاقة الحقل الكهربائي، ففي أثناء الوصل تُستهلك طاقة في المقاومة. وQ هي مقدار شحنة أحد اللبوسين.',
          ),
          note(
            'تقريب بالمقادير المركّزة: مقاومات مسارات الشحن والوصل على التفرع والتفريغ \u20661\u2069 و\u20662\u2069 و\u20662 Ω\u2069 على الترتيب، وتمثل ضياع المولّد والأسلاك ونقاط التماس؛ ودخل المقياس \u206610 MΩ\u2069. ونهمل المقاومة المكافئة الذاتية للمكثفة والتحريض والامتصاص العازل وأي تسرّب إضافي في العزل، وهذا ليس معايرةً لجهاز حقيقي.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        model.advance(dt);
        if (model.time - sampleAt >= 0.2) {
          sampleAt = displayedAt = model.time;
          meter.draw(model.voltages[0]);
        }
        const r = ready(),
          e = emptyB();
        if (r !== wasReady || e !== wasEmpty) {
          wasReady = r;
          wasEmpty = e;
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
