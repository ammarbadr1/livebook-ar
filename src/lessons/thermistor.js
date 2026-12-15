// 选必二p.99无独立装置图：同一封装NTC在手指、冷水和空气之间连续移动。
import { thermistorRig } from './kit/thermistorRig.js';
import { thermistorState, THERMISTOR_WATER } from './kit/thermistor.js';
import { thermistorMove, THERMISTOR_HOME, THERMISTOR_CLEARANCE } from './kit/thermistorMotion.js';
import { meterProbes } from './kit/meterProbes.js';
import { METER_STOPS, ohmScaleValue } from './kit/multimeter.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, note, table, buttons } from './kit/ui.js';
const LABELS = {
  room: 'هواء الغرفة (ابتدائي)',
  hand: 'تماس الإصبعين (مستقر)',
  water: 'الغمر في الماء البارد (مستقر)',
  recover: 'في الهواء بعد الماء (قراءة لحظية)',
};
export default {
  id: 'thermistor',
  fig: '',
  title: 'رصد خصائص المقاومة الحرارية',
  stampText: 'قياس',
  predict: {
    q: 'إذا أخرجنا المقاومة الحرارية NTC نفسها من الماء البارد، فهل تعود مقاومتها فوراً إلى قيمتها الأصلية في درجة حرارة الغرفة؟',
    options: ['تعود فوراً', 'تعود تدريجياً', 'لا تتغير بعد ذلك'],
    answer: 1,
    hint: 'رأس الحسّاس نفسه يحتاج أيضاً إلى تبادل الحرارة مع ما حوله.',
  },
  conclusion: {
    page: 102, rect: [216.5, 472.33, 531.55, 642.23],
    quote: 'خلافاً للمعادن، تزداد قدرة بعض أنصاف النواقل على النقل الكهربائي عند ارتفاع درجة الحرارة، لذا يمكن صنع المقاومات الحرارية من مواد نصف ناقلة. وأحد أنواع المقاومات الحرارية يُصنع بتلبيد أكاسيد معدنية مثل أكسيد المنغنيز، وتتغير مقاومته مع درجة الحرارة تغيراً واضحاً جداً. وبالمقارنة مع المقاومة الحرارية، فإن المقاومة المعدنية الحرارية أكثر ثباتاً كيميائياً، ومجال قياسها للحرارة أوسع، لكن حساسيتها أضعف.',
    why: 'أبقِ طريقة الوصل وتدريجة المقاومة دون تغيير، وغيّر درجة حرارة رأس الحسّاس نفسه بالإصبعين والماء البارد. وبعد إعادته إلى الهواء، تقترب المقاومة تدريجياً من التسجيل الابتدائي في الغرفة، والقراءة بعد الخروج من الماء لم تعد بالضرورة إلى قيمة درجة حرارة الغرفة. ويستعمل هذا الدرس NTC؛ ولا يمكن تطبيق هذه النتيجة مباشرة على المقاومة المعدنية الحرارية وPTC.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const look = ctx.look;
    ctx = { ...ctx, look: (at, ...args) => look([at[0], at[1] + 0.006, at[2]], ...args) };
    const rig = thermistorRig(),
      { group, circuit, meter, thermistor, probe, grip } = rig;
    let model,
      ui,
      rows,
      choice,
      pair,
      near = false,
      aim = null,
      instruction = '',
      zeroed = false,
      calibrated = false,
      adjustment = 0,
      stable = 0,
      waiting = false;
    let recoveryEligible = false;
    let records = {},
      lastR = 0,
      rate = 0;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'room', title: 'وصل الجهاز والقراءة الابتدائية', todo: 'بعد ضبط الصفر صِل رأس الحسّاس الأصلي، وسجّل المقاومة في هواء الغرفة.', target: () => aim },
        { id: 'hand', title: 'التسخين بالإصبعين', todo: 'ضع رأس الحسّاس الأصلي بين الإصبعين، وراقب تغير المؤشر ثم اقرأ.', target: () => aim },
        { id: 'water', title: 'التبريد بالماء البارد', todo: 'ارفعه أولاً فوق حافة الكأس، ثم اغمر رأس الحسّاس في الماء البارد.', target: () => aim },
        { id: 'recover', title: 'التعافي بعد الماء', todo: 'ارفعه عن سطح الماء، وراقبه في الهواء ثم اقرأ مرة أخرى.', target: () => aim },
        { id: 'compare', title: 'قارن التسجيلات', todo: 'استعمل الدفتر الأصلي لتقارن التسخين والتبريد والتعافي.', target: () => aim },
        { id: 'off', title: 'إعادة الجهاز', todo: 'أبعد المجسّين، وأعِد المفتاح إلى OFF.', target: () => aim },
      ],
    });
    function say(msg, obj = null) {
      instruction = msg;
      aim = near ? null : obj;
      bar.say(msg);
    }
    function enter() {
      if (ui && document.body.classList.contains('predicting')) ui.go(1);
    }
    const stop = () => METER_STOPS[meter.stop];
    function connected() {
      const t = [pair.probes.red.target, pair.probes.black.target];
      return t.includes('N.a') && t.includes('N.b');
    }
    function condition() {
      const { contact, immersion } = rig.exposure();
      if (contact >= 0.75) return 'hand';
      if (immersion >= 0.99) return 'water';
      if (contact < 0.001 && immersion < 0.001)
        return records.room && records.water && recoveryEligible ? 'recover' : 'room';
      return null;
    }
    function recoveryReady() {
      return recoveryEligible && records.water && thermistor.R < records.water.value * 0.92;
    }
    function ready(c) {
      return c === 'recover'
        ? recoveryReady()
        : stable > 0.6 && (c !== 'room' || Math.abs(model.temperature - 22) < 0.45);
    }
    function guide() {
      waiting = false;
      if (bar.has('compare')) {
        if (near) return say('انتهت المقارنة، عُد أولاً إلى المنظر الكامل وأعِد الجهاز.');
        const p = pair.probes.red.target || pair.shorted ? pair.probes.red : pair.probes.black;
        if (pair.probes.red.target || pair.probes.black.target || pair.shorted)
          return say('ارفع المجسّين عن نقطتي الوصل، وضعهما متباعدين على الطاولة الفارغة.', p.handle);
        if (meter.stop !== 0) return say('أدِر مفتاح الاختيار الأصلي إلى OFF.', meter.selector);
        bar.done('off');
        return say('حُفظت التسجيلات، وأُعيد جهاز القياس المتعدد إلى مكانه.');
      }
      if (!zeroed)
        return say(near ? 'في تدريجة OFF اسحب برغي الضبط، ليقابل رأس المؤشر الصفر في الطرف الأيسر.' : 'انقر على المينا لتقترب، واضبط الصفر الميكانيكي أولاً في تدريجة OFF.', meter.zero);
      if (stop().mode !== 'ohm') return say('أدِر مفتاح الاختيار إلى تدريجة المقاومة، وجرّب أولاً معاملاً مناسباً.', meter.selector);
      if (!calibrated) {
        if (near && !pair.shorted) return say('عُد أولاً إلى المنظر الكامل، واجعل الطرفين المعدنيين للمجسّين الأحمر والأسود يتلامسان.');
        if (!pair.shorted) return say('أبعد المجسّين عن نقطتي الوصل، واجعل طرفيهما المعدنيين يتلامسان، استعداداً لضبط صفر الأوم.', pair.probes.red.handle);
        return say(near ? 'اسحب مقبض ضبط صفر Ω ببطء، ليقابل رأس المؤشر الصفر في الطرف الأيمن من التدريج الخارجي.' : 'أبقِ المجسّين متلامسين، وانقر على المينا الأصلي لتقترب واضبط صفر Ω.', meter.trim);
      }
      if (!connected())
        return say(
          near ? 'عُد إلى المنظر الكامل، وصِل المجسّين بنقطتي الوصل الجافتين لرأس الحسّاس.' : 'صِل المجسّين الأحمر والأسود بالعمودين المعدنيين لـ«نقطتي وصل رأس الحسّاس».',
          pair.probes.red.target ? pair.probes.black.handle : pair.probes.red.handle,
        );
      if (meter.fraction < 0.2 || meter.fraction > 0.8)
        return say('رأس المؤشر قريب جداً من أحد طرفي التدريج. استعمل تدريجة \u2066×100\u2069، ثم لامس المجسّين واضبط الصفر من جديد.', meter.selector);
      if (['room', 'hand', 'water', 'recover'].every((id) => records[id]))
        return say('افتح الدفتر على اليسار، وقارن التسجيلات الأربعة؛ والأخير قراءة أثناء التعافي.');
      const c = condition(),
        need = ['room', 'hand', 'water', 'recover'].find((id) => !records[id]);
      if (c && !records[c]) {
        if (!ready(c)) {
          waiting = true;
          if (c === 'room') return say('اترك رأس الحسّاس في الهواء أولاً، وانتظر حتى يعود المؤشر ويستقر، ثم سجّل القيمة الابتدائية.', grip);
          if (c === 'recover') return say('خرج رأس الحسّاس من الماء. تابع رصد المؤشر الأصلي، وانتظر قليلاً حتى تتعافى المقاومة بوضوح ثم اقرأ.', meter.face);
          return say(
            'أبقِ رأس الحسّاس ' + (c === 'hand' ? 'بين الإصبعين' : 'مغموراً في الماء البارد') + '، وراقب المؤشر الأصلي؛ وانتظر حتى يستقر ثم اقرأ.',
            meter.face,
          );
        }
        return say(
          near
            ? 'انقر على امتداد رأس المؤشر على تدريج Ω الأحمر الخارجي، واضرب القراءة بالمعامل المختار.'
            : c === 'recover'
              ? 'المؤشر في طور التعافي. انقر على المينا لتقرأ القيمة في هذه اللحظة، ولا تعدّها القيمة النهائية لدرجة حرارة الغرفة.'
              : 'استقر المؤشر. انقر على المينا الأصلي لتقترب واقرأ تدريج Ω الخارجي.',
          meter.face,
        );
      }
      if (near) return say('عُد أولاً إلى المنظر الكامل، ثم حرّك المقبض الأسود الأصلي لتغيّر موضع رأس الحسّاس.');
      if (need === 'room') return say('انقل المقبض الأسود إلى ما بين اليد وكأس الماء، ليبقى رأس الحسّاس السفلي في الهواء.', grip);
      if (need === 'hand') return say('اسحب المقبض الأسود، وضع رأس الحسّاس الدائري السفلي بين الإبهام والسبابة.', grip);
      if (need === 'water') {
        const aboveCup = Math.abs(probe.position.x - THERMISTOR_WATER.x) <= THERMISTOR_WATER.radius - 0.006;
        if (aboveCup) return say('حرّك المقبض الأسود نحو الأسفل، واغمر رأس الحسّاس السفلي كلياً في الماء البارد.', grip);
        if (probe.position.y < THERMISTOR_CLEARANCE) return say('ارفع المقبض الأسود أولاً، ليصير رأس الحسّاس السفلي أعلى من حافة الكأس.', grip);
        return say('أبقِه مرفوعاً، وانقل رأس الحسّاس أفقياً إلى ما فوق كأس الماء البارد مباشرة.', grip);
      }
      if (!recoveryEligible) {
        if (rig.exposure().immersion >= 0.99) {
          waiting = true;
          return say('أبقِه مغموراً في الماء البارد أولاً، وانتظر حتى يستقر المؤشر الأصلي، ثم ارفعه عن سطح الماء وارصد التعافي.', grip);
        }
        return say('أعِد رأس الحسّاس أولاً إلى الماء البارد، وانتظر حتى يستقر المؤشر، ثم ارفعه عن سطح الماء وارصد التعافي.', grip);
      }
      return say('ارفع المقبض الأسود، ليخرج رأس الحسّاس كلياً من الماء، ويبقى في الهواء.', grip);
    }
    pair = meterProbes(circuit, ['N.a', 'N.b'], {
      changed(reason) {
        enter();
        stable = 0;
        if (reason) say(reason);
        else guide();
      },
      allow() {
        return '';
      },
      mayLift() {
        return '';
      },
    });
    function leave() {
      if (near) ctx.back();
      near = false;
      bar.near(false);
      guide();
    }
    function inspect() {
      enter();
      if (near) return;
      near = true;
      bar.near(true);
      const reading = connected() && zeroed && calibrated;
      ctx.look(
        [meter.group.position.x, 0.019, meter.group.position.z + (reading ? -0.048 : 0)],
        [0, 1, 0.04],
        (reading ? 0.2 : 0.36) / Math.max(0.5, 1 - 140 / innerHeight),
        leave,
      );
      guide();
    }
    function choose(index) {
      enter();
      if (index === meter.stop) return guide();
      if (!zeroed && index !== 0) return say('أكمل أولاً ضبط الصفر الميكانيكي في تدريجة OFF.', meter.zero);
      calibrated = false;
      stable = 0;
      meter.trimOffset = adjustment + ({ 1: 0.13, 10: -0.11, 100: 0.08 }[METER_STOPS[index].multiplier] || 0);
      meter.setStop(index);
      guide();
    }
    function adjust(obj, isZero) {
      let grab;
      return {
        obj,
        plane: 'xz',
        offset: meter.selector.position.y,
        hint: isZero ? 'اسحب برغي الضبط الميكانيكي' : 'اسحب مقبض ضبط صفر الأوم',
        onStart() {
          enter();
          grab = isZero ? meter.mechanical : adjustment;
        },
        onDrag(p, from) {
          if (!from) return;
          if (isZero) {
            if (meter.stop !== 0 || pair.shorted || pair.probes.red.target || pair.probes.black.target)
              return say('باعد بين المجسّين أولاً، وأبعدهما عن العنصر، وأدِر إلى OFF.');
            let v = clamp(grab + (p.x - from.x) * 2.5, -0.12, 0.12);
            if (Math.abs(v) < 0.005) v = 0;
            meter.mechanical = v;
            meter.zero.rotation.y = v * 8;
          } else {
            if (stop().mode !== 'ohm' || !pair.shorted) return say('اختر تدريجة الأوم أولاً، واجعل الطرفين المعدنيين للمجسّين يتلامسان.');
            const bias = { 1: 0.13, 10: -0.11, 100: 0.08 }[stop().multiplier];
            adjustment = clamp(grab + (p.x - from.x) * 10, -0.3, 0.3);
            if (Math.abs(adjustment + bias) < 0.015) adjustment = -bias;
            meter.trimOffset = adjustment + bias;
            meter.trim.rotation.y = adjustment * 8;
            circuit.solve();
          }
          stable = 0;
        },
        onEnd(moved) {
          if (!moved) return inspect();
          zeroed = meter.mechanical === 0;
          calibrated = zeroed && stop().mode === 'ohm' && pair.shorted && Math.abs(meter.trimOffset) < 0.001;
          guide();
        },
      };
    }
    function renderRows() {
      if (!rows) return;
      rows.clear();
      for (const id of ['room', 'hand', 'water', 'recover']) {
        const r = records[id];
        if (r) rows.add([LABELS[id], r.range, String(r.raw), r.value + ' Ω']);
      }
      rows.el.hidden = !rows.rows.length;
    }
    function read(p) {
      if (!zeroed || !calibrated || stop().mode !== 'ohm') return guide();
      if (!connected()) return say('يجب وصل المجسّين بنقطتي وصل مختلفتين لرأس الحسّاس، فلا تقرأ المقاومة وهما متلامسان أو معلّقان.');
      if (meter.fraction < 0.2 || meter.fraction > 0.8) return guide();
      const c = condition();
      if (!c) return say('رأس الحسّاس لم يلتصق جيداً بباطن الإصبعين، أو انغمر جزئياً فقط. عُد إلى المنظر الكامل واضبط الموضع ثم قِس.');
      if (!ready(c)) {
        guide();
        return;
      }
      const mark = meter.pickScale(p);
      if (!mark || mark.scale !== 'ohm') return say('اقرأ تدريج Ω الأحمر الخارجي، لا تدريج الجهد الداخلي.');
      if (Math.abs(mark.fraction - meter.display) > 0.017) return say('جِد التدريج الخارجي على امتداد رأس المؤشر الأصلي، ثم اقرأ مرة أخرى.');
      const estimate = ohmScaleValue(mark.fraction),
        scale = estimate < 10 ? 10 : 1,
        raw = Math.round(estimate * scale) / scale;
      if (c === 'water') {
        delete records.recover;
        bar.undo('recover');
        recoveryEligible = true;
      }
      records[c] = { raw, range: stop().label, value: raw * stop().multiplier };
      renderRows();
      bar.done(c);
      bar.undo('compare', 'off');
      choice.value = '';
      leave();
      const next = instruction;
      say(`${LABELS[c]}: ${raw}×${stop().multiplier}＝${records[c].value} Ω.` + next, aim);
    }
    const desk = draggable(
      group,
      [
        ...pair.drags,
        adjust(meter.zero, true),
        adjust(meter.trim, false),
        {
          obj: meter.selector,
          plane: 'xz',
          offset: meter.selector.position.y,
          hint: 'أدِر مفتاح الاختيار',
          onDrag(p) {
            choose(meter.pickStop(meter.group.worldToLocal(group.localToWorld(p.clone()))));
          },
          onTap: inspect,
        },
        {
          obj: grip,
          anchor: probe,
          plane: 'xy',
          offset: THERMISTOR_WATER.z,
          keepOffset: true,
          hint: 'اسحب المقبض الأسود، لتحرّك رأس الحسّاس السفلي',
          onStart: enter,
          onDrag(p) {
            const next = thermistorMove(probe.position, { x: p.x, y: p.y, z: THERMISTOR_WATER.z });
            rig.setProbe(next);
            stable = 0;
            if (next.blocked)
              say(
                next.y < 0.012 ? 'وصل رأس الحسّاس إلى قرب قعر الكأس. ارفعه قليلاً.' : 'جدار الكأس يعترض رأس الحسّاس. ارفعه أولاً فوق الحافة، ثم انقله أفقياً.',
                grip,
              );
            else guide();
          },
          onEnd: guide,
        },
      ],
      {
        highlight: true,
        taps: [
          {
            obj: meter.face,
            hint: 'اقترب من المينا الأصلي واقرأ',
            onTap(ray) {
              const hit = ray.intersectObject(meter.face)[0];
              if (!hit) return;
              const p = meter.group.worldToLocal(hit.point.clone()),
                r = Math.hypot(p.x - meter.selector.position.x, p.z - meter.selector.position.z);
              if (r > 0.014 && r < 0.028) choose(meter.pickStop(p));
              else if (near) read(p);
              else inspect();
            },
          },
        ],
      },
    );
    function compare() {
      if (!['room', 'hand', 'water', 'recover'].every((id) => records[id]))
        return say('سجّل أولاً الحالات الأربع: الغرفة ابتدائياً، وتماس الإصبعين، والماء البارد، والتعافي بعد الماء.');
      if (choice.value !== 'ntc') return say('قارن سطري الإصبعين والماء البارد، ثم انظر هل تعود القراءة فور الخروج من الماء إلى قيمة الغرفة الابتدائية.');
      bar.done('compare');
      leave();
    }
    function reset() {
      ctx.back();
      near = false;
      bar.near(false);
      pair.reset();
      rig.setProbe(THERMISTOR_HOME);
      model = thermistorState();
      thermistor.R = model.resistance;
      lastR = model.resistance;
      rate = 0;
      adjustment = 0;
      meter.trimOffset = 0;
      meter.mechanical = 0.032;
      meter.zero.rotation.y = 0.032 * 8;
      meter.trim.rotation.y = 0;
      meter.setStop(0);
      zeroed = calibrated = false;
      stable = 0;
      waiting = false;
      records = {};
      recoveryEligible = false;
      choice.value = '';
      renderRows();
      bar.undo('room', 'hand', 'water', 'recover', 'compare', 'off');
      guide();
    }
    const mounted = new group.constructor();
    mounted.add(group);
    group.position.y = 0.006;
    return {
      group: mounted,
      card: false,
      pointer: desk,
      toggles: ['steps'],
      size: { w: 0.58, d: 0.34, h: 0.3 },
      view: { azim: 0, elev: 38, lookY: 0.38, margin: 1.07 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = table(['حالة رأس الحسّاس', 'المعامل', 'تدريج Ω الخارجي', 'المقاومة']);
        choice = h(
          'select',
          {
            'aria-label': 'درجة حرارة NTC ومقاومتها',
            onchange() {
              bar.undo('compare', 'off');
            },
          },
          h('option', { value: '' }, 'اختر بحسب التسجيل'),
          h('option', { value: 'ntc' }, 'التسخين ينقص المقاومة، والتبريد يزيدها، والتعافي تدريجي'),
          h('option', { value: 'metal' }, 'التسخين يزيد المقاومة، والتبريد ينقصها'),
          h('option', { value: 'instant' }, 'تعود فور الخروج من الماء إلى المقاومة الابتدائية'),
        );
        ui.data.append(
          rows.el,
          h('div', { class: 'read-row' }, h('label', {}, 'قارن التغير ', choice)),
          buttons([{ text: 'تحقق من المقارنة', onClick: compare }]).el,
        );
        ui.notes.append(
          note(
            'هذا رأس حسّاس NTC مغلّف بعازل، ونقطتا وصله تبقيان جافتين. أمسك المقبض الأسود وحرّكه، فيلامس الرأس الدائري السفلي الإصبعين أو ينغمر في الماء؛ ولا يمكنه اختراق جدار الكأس. واقرأ القراءات الثلاث الأولى بعد الاستقرار، وسجّل بعد الخروج من الماء القيمة أثناء التعافي. ولا نقيس هنا درجة الحرارة المطلقة، ولا نعمّم قاعدة NTC على المعادن أو PTC.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
        );
        reset();
      },
      update(dt) {
        if (!model) return;
        const exp = rig.exposure();
        model.step(dt, { ...exp, power: thermistor.power });
        thermistor.R = model.resistance;
        rate = dt > 0 ? Math.abs((thermistor.R - lastR) / dt) : rate;
        lastR = thermistor.R;
        circuit.solve();
        circuit.update(dt);
        stable = rate < 8 && Math.abs(meter.display - meter.fraction) < 0.003 ? stable + dt : 0;
        if (exp.contact > 0.001) recoveryEligible = false;
        if (
          exp.immersion >= 0.99 &&
          stable > 0.6 &&
          records.water &&
          Math.abs(thermistor.R - records.water.value) < thermistor.R * 0.06
        )
          recoveryEligible = true;
        if (waiting && ready(condition())) guide();
        bar.update(dt);
      },
      dispose() {
        desk.dispose();
        pair.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
