// 选必二图5.2-2：同一多用电表测光敏电阻，再测去掉一小块漆的普通电阻。
import { photoresistorRig, HAND_HOME, PAPER_HOME, PHOTO_POS } from './kit/photoresistorRig.js';
import { photoresistorState, photoIlluminance } from './kit/photoresistor.js';
import { meterProbes } from './kit/meterProbes.js';
import { METER_STOPS, ohmScaleValue } from './kit/multimeter.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, note, table, buttons } from './kit/ui.js';

const CONDITIONS = ['room', 'shade', 'bright'];
const LABELS = { room: 'ضوء الغرفة الطبيعي', shade: 'حجب الضوء براحة اليد', bright: 'إضاءة قوية' };
export default {
  id: 'photoresistor',
  fig: '',
  title: 'كيف تغيّر الإضاءة المقاومة',
  stampText: 'قياس',
  predict: {
    q: 'إذا حجبنا المقاومة الضوئية باليد، ثم أبعدنا اليد، فكيف يتغير مؤشر مقياس الأوم؟',
    options: ['عند الحجب ينحرف نحو طرف المقاومة الكبيرة، وبعد إبعاد اليد يعود', 'عند الحجب ينحرف نحو طرف الصفر أوم', 'كل المقاومات لا تتغير بالإضاءة'],
    answer: 0,
    hint: 'نرصد هنا قيمة المقاومة، وصفر تدريج مقياس الأوم في الطرف الأيمن.',
  },
  conclusion: {
    page: 102, rect: [216.5, 56.12, 531.56, 119.23],
    quote: 'تتغير مقاومة المقاومة الضوئية عند إضاءتها، والسبب: أن كبريتيد الكادميوم مادة نصف ناقلة، ففي غياب الضوء تكون حاملات الشحنة قليلة جداً، والناقلية ضعيفة؛ وبازدياد شدة الإضاءة تكثر حاملات الشحنة، فتتحسن الناقلية.',
    why: 'يُظهر العنصر الضوئي نفسه قيماً مختلفة للمقاومة عند الحجب وفي ضوء الغرفة وتحت الضوء القوي؛ أما المقاومة العادية، فبعد كشف جزء صغير من غشائها الناقل، لا يظهر فيها تغيّر واضح مماثل عند المقارنة بدرجة حرارة ثابتة تقريباً. وخطوط التدريج عند طرف المقاومة الكبيرة متقاربة جداً، فلا تعدّ قراءة الحجب دارة مفتوحة أو قيمة دقيقة.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const look = ctx.look;
    ctx = { ...ctx, look: (at, ...args) => look([at[0], at[1] + 0.006, at[2]], ...args) };
    const rig = photoresistorRig(),
      { group, circuit, meter, photo, regular, hand, sandpaper, lamp, lampBase, power } = rig;
    let model,
      ui,
      rows,
      choice,
      near = false,
      aim = null,
      zeroed = false,
      calibrated = false;
    let instruction = '';
    let adjustment = 0,
      on = false,
      wear = 0,
      stable = 0,
      lastFraction = 0,
      pair;
    const records = { P: {}, R: {} };
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'zero', title: 'ضبط الصفر', todo: 'اضبط الصفر الميكانيكي أولاً، ثم اختر الوضع ×100 واضبط الصفر بقصر المسبارين.', target: () => aim },
        { id: 'photo', title: 'قِس المقاومة الضوئية', todo: 'احجب العنصر نفسه، ثم أبعد اليد، ثم سلّط عليه ضوءاً قوياً، واقرأ المؤشر الأصلي.', target: () => aim },
        { id: 'prepare', title: 'أزِل طلاء المقاومة العادية', todo: 'اصنفر المقاومة العادية بلطف بورق صنفرة ناعم، لتكشف جزءاً صغيراً من الغشاء الناقل.', target: () => aim },
        { id: 'regular', title: 'مقارنة بالمقاومة العادية', todo: 'انقل المسبارين، وكرّر شروط الإضاءة الثلاثة.', target: () => aim },
        { id: 'compare', title: 'قارن السجلات', todo: 'افتح الدفتر الأصلي، وقارن القراءات الست للمقاومتين.', target: () => aim },
        { id: 'off', title: 'أعِد المقياس', todo: 'أطفئ المنبع الضوئي، وأبعد المسبارين، وأعِد المفتاح إلى OFF.', target: () => aim },
      ],
    });
    function say(msg, obj = null) {
      aim = near ? null : obj;
      instruction = msg;
      bar.say(msg);
    }
    function enter() {
      if (ui && document.body.classList.contains('predicting')) ui.go(1);
    }
    const stop = () => METER_STOPS[meter.stop];
    function connected() {
      const ts = [pair.probes.red.target, pair.probes.black.target];
      return ['P', 'R'].find((n) => ts.includes(n + '.a') && ts.includes(n + '.b')) || null;
    }
    function light(part, lit = on) {
      const source = { x: lamp.position.x, y: rig.emitter.position.y, z: lamp.position.z, intensity: 80 };
      return photoIlluminance({ sensor: rig.sensorPoint(part), shade: hand.position, lamp: lit ? source : null });
    }
    function condition(part) {
      const room = light(part, false),
        total = light(part);
      if (!on && room > 490) return 'room';
      if (!on && room < 12) return 'shade';
      if (on && room > 490 && total > 3500) return 'bright';
      return null;
    }
    function paperOnR() {
      return (
        Math.abs(sandpaper.position.x - regular.group.position.x) < 0.032 &&
        Math.abs(sandpaper.position.z - regular.group.position.z) < 0.02
      );
    }
    function needed(name) {
      return CONDITIONS.find((c) => !records[name][c]);
    }
    function guide() {
      if (!zeroed) return say('انقر على اللوحة لتقترب. وعلى الوضع OFF اسحب برغي الضبط، ليشير رأس المؤشر إلى الصفر في الطرف الأيسر.', meter.zero);
      if (bar.has('compare')) {
        if (near) return say('قُورنت القراءات. عُد أولاً إلى المنظر الكامل لتعيد المقياس.');
        if (on) return say('أطفئ المفتاح البني للمنبع الضوئي القوي.', power);
        const p = pair.probes.red.target || pair.shorted ? pair.probes.red : pair.probes.black;
        if (pair.probes.red.target || pair.probes.black.target || pair.shorted)
          return say('انقل المسبارين إلى سطح الطاولة الفارغ، وافصلهما.', p.handle);
        if (meter.stop !== 0) return say('أدِر مفتاح الاختيار ليعود إلى OFF.', meter.selector);
        bar.done('off');
        return say('حُفظت القراءات الست، وأُعيد المسباران والتغذية.');
      }
      if (meter.stop !== 3) return say('نستعمل هذه المرة وضع المقاومة ×100. أدِر مفتاح الاختيار الأصلي، أو انقر على الكتابة ×100 بجانبه.', meter.selector);
      if (!calibrated) {
        if (near && !pair.shorted) return say('عُد أولاً إلى المنظر الكامل، ثم اجعل الرأسين المعدنيين للمسبارين يتلامسان.');
        if (!pair.shorted) return say('أبعد المسبارين عن المربطين، واجعل الرأسين المعدنيين الأحمر والأسود يتلامسان.', pair.probes.red.handle);
        return say('بعد القصر انقر على اللوحة لتقترب، واسحب زر ضبط صفر الأوم ببطء نحو اليسار، ليشير رأس المؤشر إلى الصفر في الطرف الأيمن.', meter.trim);
      }
      if (bar.has('photo') && wear < 1) {
        if (near) return say('قِيست شروط الإضاءة الثلاثة. عُد إلى المنظر الكامل، واصنفر طبقة طلاء المقاومة العادية بلطف بورق الصنفرة الناعم.');
        if (on) return say('أطفئ المنبع الضوئي القوي أولاً، ثم استعد للمقارنة بالمقاومة العادية.', power);
        if ([pair.probes.red.target, pair.probes.black.target].some((t) => t?.startsWith('R.')))
          return say(
            'قبل إزالة الطلاء أبعد المسبارين عن المقاومة العادية.',
            pair.probes.red.target?.startsWith('R.') ? pair.probes.red.handle : pair.probes.black.handle,
          );
        return say('اسحب ورق الصنفرة الناعم إلى المقاومة العادية في مقدمة الطاولة، وألصقه بطبقة الطلاء وافرك بلطف ذهاباً وإياباً.', sandpaper);
      }
      if (bar.has('photo') && bar.has('regular')) return say('افتح الدفتر على اليسار، وقارن السجلات الست واختر الاستنتاج.');
      const name = !bar.has('photo') ? 'P' : 'R',
        part = name === 'P' ? photo : regular,
        need = needed(name);
      if (near && connected() !== name)
        return say('عُد أولاً إلى المنظر الكامل، ثم صِل المسبارين بطرفي المقاومة ' + (name === 'P' ? 'الضوئية' : 'العادية') + '.');
      if (connected() !== name) {
        const p =
          [pair.probes.red, pair.probes.black].find((p) => !p.target?.startsWith(name + '.')) || pair.probes.black;
        return say('اسحب المسبارين الأحمر والأسود إلى نقطتي التماس المعدنيتين للمقاومة ' + (name === 'P' ? 'الضوئية في الصف الخلفي' : 'العادية في مقدمة الطاولة') + '.', p.handle);
      }
      if (name === 'R' && paperOnR()) return say('أعِد ورق الصنفرة إلى مكان فارغ في مقدمة الطاولة، ليظهر الغشاء الناقل الذي كُشف للتو.', sandpaper);
      const current = condition(part);
      if (current && !records[name][current])
        return say(
          near
            ? 'انقر على تدريج الأوم الأحمر الخارجي عند رأس المؤشر. واضرب القراءة في 100؛ وقرب الطرف ∞ سجّل مجال المقاومة الكبيرة فقط.'
            : LABELS[current] + 'في الموضع. انقر على اللوحة لتقترب، واقرأ المؤشر الأصلي.',
          meter.face,
        );
      if (near) return say('سُجّل هذا الشرط من قبل. عُد إلى المنظر الكامل، وغيّر إضاءة العنصر الأصلي ثم قِس.');
      if (need !== 'bright' && on) return say('أطفئ المفتاح البني أولاً، لتزيل الضوء القوي الإضافي.', power);
      if (need === 'shade') return say('انقل راحة اليد الحاجبة إلى فوق العنصر المقيس مباشرة.', hand);
      if (light(part, false) <= 490) return say('انقل اليد الحاجبة إلى مكان فارغ على اليمين، ليظهر العنصر.', hand);
      if (need === 'bright') {
        if (Math.hypot(lamp.position.x - part.group.position.x, lamp.position.z - part.group.position.z) > 0.02)
          return say('اسحب قاعدة المصباح، لتنقل رأسه إلى فوق العنصر المقيس.', lampBase);
        if (!on) return say('انقر على المفتاح البني في قاعدة المصباح، ليضيء الضوء القوي العنصر.', power);
        return say('قرّب رأس المصباح إلى فوق العنصر مباشرة، ليصل الضوء القوي إلى سطحه.', lampBase);
      }
      return say('أبعد اليد، وأطفئ الضوء القوي، واستعد ضوء الغرفة الطبيعي ثم اقرأ المقياس.', hand);
    }
    pair = meterProbes(circuit, ['P.a', 'P.b', 'R.a', 'R.b'], {
      obstacles: [sandpaper, lampBase],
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
      // 同一只原表，校准时保留选择开关，读数时才更近地看刻度。
      const reading = connected() && zeroed && calibrated && meter.stop === 3;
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
      if (!zeroed && index !== 0) return say('اضبط أولاً برغي الضبط على الوضع OFF، ليعود رأس المؤشر إلى الصفر في الطرف الأيسر.', meter.zero);
      calibrated = false;
      stable = 0;
      meter.trimOffset = adjustment + ({ 1: 0.13, 10: -0.11, 100: 0.08 }[METER_STOPS[index].multiplier] || 0);
      meter.setStop(index);
      guide();
    }
    function read(point) {
      if (!zeroed || !calibrated || meter.stop !== 3) return guide();
      const name = connected();
      if (!name) return say('يجب أن يوصل المسباران بطرفي المقاومة نفسها؛ فلا تُسجَّل مقاومة العنصر والمسباران مقصوران أو معلّقان.');
      if (name === 'R' && (wear < 1 || paperOnR()))
        return say('يجب أولاً كشف جزء صغير من الغشاء الناقل في المقاومة العادية، وإبعاد ورق الصنفرة، ثم إجراء المقارنة بالإضاءة.');
      const c = condition(name === 'P' ? photo : regular);
      if (!c) return say('الإضاءة الحالية بين شرطين. عُد إلى المنظر الكامل وصوّب راحة اليد أو رأس المصباح، ثم اقرأ.');
      if (stable < 0.45) return say('المؤشر ما زال يتغير، فانتظر قليلاً حتى يستقر ثم اقرأ.');
      const mark = meter.pickScale(point);
      if (!mark || mark.scale !== 'ohm') return say('اقرأ تدريج الأوم الأحمر الخارجي، لا تدريج التوتر الداخلي.');
      if (Math.abs(mark.fraction - meter.display) > 0.017) return say('اتبع اتجاه المؤشر الأصلي حتى التدريج الخارجي، وانقر مرة أخرى.');
      // 200以外已没有细分刻度，不能按光照模型反算伪精确结果。
      const high = meter.display < 20 / 220,
        estimate = ohmScaleValue(mark.fraction),
        scale = estimate < 10 ? 10 : 1,
        raw = high ? null : Math.round(estimate * scale) / scale;
      const value = high ? 'أكبر من \u206620 kΩ\u2069 (طرف المقاومة الكبيرة)' : raw * 100 + ' Ω';
      records[name][c] = { raw, value };
      renderRows();
      bar.undo('compare', 'off');
      if (choice) choice.value = '';
      if (!needed(name)) bar.done(name === 'P' ? 'photo' : 'regular');
      leave();
      const next = instruction;
      say(
        (name === 'P' ? 'المقاومة الضوئية' : 'المقاومة العادية') +
          '·' +
          LABELS[c] +
          ': ' +
          (high ? 'لا يمكن إلا قراءة أنها أكبر من \u206620 kΩ\u2069، وهذه ليست دارة مفتوحة.' : `${raw}×100＝${value}.`) +
          next,
        aim,
      );
    }
    function renderRows() {
      if (!rows) return;
      rows.clear();
      for (const name of ['P', 'R'])
        for (const c of CONDITIONS) {
          const r = records[name][c];
          if (r)
            rows.add([
              name === 'P' ? 'المقاومة الضوئية' : 'المقاومة العادية',
              LABELS[c],
              r.raw === null ? 'تتجاوز خط التدريج 200' : String(r.raw),
              r.value,
            ]);
        }
      rows.el.hidden = rows.rows.length === 0;
    }
    function adjust(obj, isZero) {
      let grab;
      return {
        obj,
        plane: 'xz',
        offset: meter.selector.position.y,
        hint: isZero ? 'اسحب برغي الضبط الميكانيكي للصفر' : 'اسحب زر ضبط صفر الأوم',
        onStart() {
          enter();
          grab = isZero ? meter.mechanical : adjustment;
        },
        onDrag(p, from) {
          if (!from) return;
          if (isZero) {
            if (meter.stop !== 0 || pair.shorted || pair.probes.red.target || pair.probes.black.target)
              return say('افصل المسبارين أولاً، وأبعدهما عن العنصر، وأدِر إلى OFF.');
            let v = clamp(grab + (p.x - from.x) * 2.5, -0.12, 0.12);
            if (Math.abs(v) < 0.005) v = 0;
            meter.mechanical = v;
            meter.zero.rotation.y = v * 8;
          } else {
            if (meter.stop !== 3 || !pair.shorted) return say('اختر أولاً الوضع ×100، واجعل رأسي المسبارين يتلامسان.');
            adjustment = clamp(grab + (p.x - from.x) * 10, -0.3, 0.3);
            if (Math.abs(adjustment + 0.08) < 0.015) adjustment = -0.08;
            meter.trimOffset = adjustment + 0.08;
            meter.trim.rotation.y = adjustment * 8;
            circuit.solve();
          }
          stable = 0;
        },
        onEnd(moved) {
          if (!moved) return inspect();
          zeroed = meter.mechanical === 0;
          calibrated = zeroed && meter.stop === 3 && pair.shorted && Math.abs(meter.trimOffset) < 0.001;
          if (zeroed && calibrated) bar.done('zero');
          else bar.undo('zero');
          guide();
        },
      };
    }
    let previousPaper;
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
          obj: hand,
          plane: 'xz',
          offset: HAND_HOME[1] + 0.007,
          keepOffset: true,
          hint: 'حرّك راحة اليد لتحجب العنصر أو تكشفه',
          onStart: enter,
          onDrag(p) {
            hand.position.set(clamp(p.x, -0.025, 0.22), HAND_HOME[1], clamp(p.z, -0.1, 0.14));
            stable = 0;
            guide();
          },
          onEnd: guide,
        },
        {
          obj: lampBase,
          anchor: lamp,
          plane: 'xz',
          offset: 0.012,
          keepOffset: true,
          hint: 'اسحب قاعدة المصباح لتغيّر موضع الإضاءة',
          onStart: enter,
          onDrag(p) {
            lamp.position.set(clamp(p.x, 0.02, 0.17), 0, clamp(p.z, -0.09, 0.09));
            stable = 0;
            guide();
          },
          onEnd: guide,
        },
        {
          obj: sandpaper,
          plane: 'xz',
          offset: 0.035,
          keepOffset: true,
          hint: 'ألصق ورق الصنفرة بالمقاومة العادية وافرك بلطف ذهاباً وإياباً',
          onStart() {
            enter();
            previousPaper = sandpaper.position.clone();
          },
          onDrag(p) {
            if ([pair.probes.red.target, pair.probes.black.target].some((t) => t?.startsWith('R.')))
              return say('أبعد المسبارين أولاً عن المقاومة العادية، ثم اصنفر طبقة الطلاء بلطف.');
            const x = clamp(p.x, -0.04, 0.18),
              z = clamp(p.z, -0.02, 0.15),
              rx = regular.group.position.x,
              rz = regular.group.position.z;
            const length = Math.hypot(x - previousPaper.x, z - previousPaper.z),
              n = Math.max(1, Math.ceil(length / 0.002));
            let contact = 0;
            for (let i = 1; i <= n; i++) {
              const t = (i - 0.5) / n,
                px = previousPaper.x + (x - previousPaper.x) * t,
                pz = previousPaper.z + (z - previousPaper.z) * t;
              if (Math.abs(px - rx) < 0.014 && Math.abs(pz - rz) < 0.012) contact += length / n;
            }
            wear = clamp(wear + contact / 0.13, 0, 1);
            rig.expose(wear);
            sandpaper.position.set(x, Math.abs(x - rx) < 0.032 && Math.abs(z - rz) < 0.02 ? 0.0271 : 0.004, z);
            previousPaper.copy(sandpaper.position);
            if (wear >= 1) bar.done('prepare');
            if (wear >= 1) say('كُشف جزء صغير من الغشاء الناقل. أعِد ورق الصنفرة إلى مكان فارغ في مقدمة الطاولة، ثم انقل المسبارين إلى المقاومة العادية.', sandpaper);
            else say('يجب أن يلتصق ورق الصنفرة بطبقة طلاء المقاومة العادية، ويتحرك بلطف ذهاباً وإياباً.', sandpaper);
          },
          onEnd: guide,
        },
      ],
      {
        highlight: true,
        taps: [
          {
            obj: power,
            hint: 'شغّل المنبع الضوئي القوي أو أطفئه',
            onTap() {
              enter();
              on = !on;
              rig.illuminate(on);
              stable = 0;
              guide();
            },
          },
          {
            obj: meter.face,
            hint: 'اقترب من اللوحة الأصلية واقرأ التدريج الخارجي',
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
      if (!bar.has('photo') || !bar.has('regular')) return say('أكمل أولاً التسجيلات الست للمقاومتين في شروط الإضاءة الثلاثة.');
      if (choice.value !== 'photo') return say('قارن السجلات قبل تغيير الشرط في السطر نفسه وبعده: أي العنصرين تتغير مقاومته بوضوح مع الإضاءة؟');
      bar.done('compare');
      leave();
    }
    function reset() {
      ctx.back();
      near = false;
      bar.near(false);
      pair.reset();
      on = false;
      rig.illuminate(false);
      hand.position.set(...HAND_HOME);
      sandpaper.position.set(...PAPER_HOME);
      lamp.position.set(PHOTO_POS[0], 0, PHOTO_POS[1]);
      wear = 0;
      rig.expose(0);
      model = photoresistorState();
      photo.R = model.resistance;
      regular.R = model.regularResistance;
      adjustment = 0;
      meter.trimOffset = 0;
      meter.mechanical = 0.032;
      meter.zero.rotation.y = 0.032 * 8;
      meter.trim.rotation.y = 0;
      meter.setStop(0);
      zeroed = calibrated = false;
      stable = 0;
      lastFraction = 0;
      records.P = {};
      records.R = {};
      if (choice) choice.value = '';
      renderRows();
      bar.undo('zero', 'photo', 'prepare', 'regular', 'compare', 'off');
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
      size: { w: 0.54, d: 0.38, h: 0.19 },
      view: { azim: 0, elev: 48, lookY: 0.3, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = table(['العنصر', 'شرط الإضاءة', 'تدريج الأوم الخارجي', 'المقاومة بعد الضرب ×100']);
        choice = h(
          'select',
          {
            'aria-label': 'أثر الإضاءة في المقاومة',
            onchange() {
              bar.undo('compare', 'off');
            },
          },
          h('option', { value: '' }, 'اختر بحسب السجل'),
          h('option', { value: 'photo' }, 'المقاومة الضوئية تتغير بوضوح؛ والمقاومة العادية لا تتغير تقريباً'),
          h('option', { value: 'both' }, 'المقاومتان كلتاهما تنقصان بوضوح'),
          h('option', { value: 'none' }, 'المقاومتان كلتاهما لا تتغيران'),
        );
        ui.data.append(
          rows.el,
          h('div', { class: 'read-row' }, h('label', {}, 'قارن أثر الإضاءة', choice)),
          buttons([{ text: 'تحقق من المقارنة', onClick: compare }]).el,
        );
        ui.notes.append(
          note(
            'اضرب تدريج الأوم الخارجي في 100. وما يتجاوز خط التدريج 200 يُسجَّل «أكبر من ⁦20 kΩ⁩» فقط، ولا يُعدّ دارة مفتوحة. والمنبع الضوئي القوي يقوم مقام ضوء الشمس في مقارنة نوعية؛ ودرجة الحرارة ثابتة تقريباً، ولا نحاكي ارتفاع الحرارة بالإضاءة.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
        );
        reset();
      },
      update(dt) {
        if (!model) return;
        photo.R = model.step(dt, light(photo));
        circuit.solve();
        circuit.update(dt);
        rig.updateLight();
        stable =
          Math.abs(meter.fraction - lastFraction) < 0.001 && Math.abs(meter.display - meter.fraction) < 0.003
            ? stable + dt
            : 0;
        lastFraction = meter.fraction;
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
