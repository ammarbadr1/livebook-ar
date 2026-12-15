import { RefractionTank } from './kit/refractionTank.js';
import { refractionRig, REFRACTION_SCALE as SCALE } from './kit/refractionRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, h } from './kit/ui.js';

export default {
  id: 'waverefraction',
  fig: '',
  title: 'رصد الانكسار في الماء العميق والضحل',
  stampText: 'رصد',
  predict: {
    q: 'إذا انتقلت أمواج مائية من المنبع نفسه مائلةً من منطقة عميقة إلى منطقة ضحلة، فكيف تصبح القمم؟',
    options: ['يتغير اتجاهها والمسافة بينها', 'يتغير اتجاهها فقط، وتبقى المسافة بينها', 'تختفي مباشرة'],
    answer: 0,
  },
  conclusion: {
    page: 76, rect: [216.5, 56.12, 531.42, 119.5],
    quote: 'عندما تنتشر موجة مائية في مناطق مختلفة العمق، يحدث عند السطح الفاصل انكسار (refraction).',
    why: 'في هذا الحوض تنتشر الموجة أبطأ في المنطقة الضحلة، وتردد المنبع نفسه لا يتغير، فتقصر المسافة بين القمم. وعند عبور الحد الفاصل بين العميق والضحل مائلةً، ينحرف اتجاه الانتشار نحو الناظم؛ وعند الانتشار عمودياً على الحد لا يتغير الاتجاه، لكن المسافة تقصر أيضاً. انظر إلى القمم أمام منتصف صفيحة الاهتزاز، فاتجاه الانتشار عمودي على خط القمة؛ والأمواج القوسية عند طرفي الصفيحة تتضمن انعراجاً أيضاً.',
    src: 'تجارب إضافية · الاهتزازات والأمواج',
  },
  create(ctx) {
    const tank = new RefractionTank(),
      rig = refractionRig(tank),
      { group } = rig,
      p = tank.parameters;
    let ui, aim, photos, report, oblique, normal, spacing;
    let near = false,
      nearSince = 0,
      age = 0,
      lastFrame = null,
      startBearing = null,
      startAngle = 0,
      point = null,
      ready = false;
    const records = new Map();
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'source', title: 'ولّد أمواجاً مائية', todo: 'اضغط المفتاح الأحمر خلف الحوض، لتضرب صفيحة الاهتزاز الأصلية الماء.', target: () => aim },
        {
          id: 'oblique',
          title: 'الورود المائل',
          todo: 'انقر على سطح الماء لتقترب، وقارن اتجاه القمم والمسافة بينها قبل عبور الحد الفاصل وبعده.',
          target: () => aim,
        },
        {
          id: 'normal',
          title: 'الورود العمودي',
          todo: 'بعد إيقاف الاهتزاز أدِر الصفيحة الأصلية، لتصبح موازية للحد الفاصل، ثم شغّل المنبع للمقارنة.',
          target: () => aim,
        },
        { id: 'compare', title: 'قارن المرتين', todo: 'افتح الدفتر، وقارن بتسجيلي التموجات اللذين أخذتهما قبل قليل.', target: () => aim },
      ],
    });
    const say = (text, object = null) => {
      aim = object;
      bar.say(text);
    };
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    const condition = () =>
      tank.angle < Math.PI / 60 ? 'oblique' : p.boundaryAngle - tank.angle < Math.PI / 60 ? 'normal' : null;
    function guide() {
      if (bar.finished) return say('حُفظ التسجيلان. ويمكنك متابعة تغيير اتجاه الصفيحة، لترى كيف تنتشر الأمواج على سطح الماء نفسه.');
      if (records.size === 2) return say('سُجّلت التموجات مرتين في الدفتر. افتحه، وقارن الاتجاه والمسافة بين القمم.');
      const wanted = records.has('oblique') ? 'normal' : 'oblique';
      const current = condition();
      if (current !== wanted && (!current || records.has(current))) {
        if (tank.powered) return say('اضغط المفتاح الأحمر أولاً لإيقاف الاهتزاز، ثم أدِر الصفيحة نفسها، لتغيّر اتجاه الورود.', rig.knob);
        if (!tank.canTurn()) return say('الصفيحة تتوقف، والأمواج الموجودة تتابع الانتشار. انتظر لحظة ثم اسحب المقبض الدائري.', rig.grips[1]);
        return say(
          wanted === 'normal'
            ? 'اسحب المقبض الدائري عند طرف الصفيحة، لتصبح موازية لخط الحد الفاصل بين العميق والضحل في القاع؛ ثم اضغط المفتاح الأحمر.'
            : 'اسحب المقبض الدائري، لتعيد الصفيحة موازية للحافة الخلفية للحوض؛ ثم شغّل المنبع، وانظر إلى الموجة تعبر الحد الفاصل مائلةً.',
          rig.grips[1],
        );
      }
      if (!tank.powered) return say('اضغط المفتاح الأحمر خلف الحوض، لتضرب هذه الصفيحة الماء؛ والمنطقتان العميقة والضحلة ماء الحوض نفسه دائماً.', rig.knob);
      if (!near) return say('انقر على سطح الماء لتقترب من الأعلى: الخط المائل في القاع يفصل المنطقة العميقة عن الضحلة، فانتبه كيف تعبره القمم.', rig.water);
      if (age < 4.5) return say('انتظر حتى تعبر القمم الحد الفاصل؛ وقارن القمم في الوسط، فعند طرفي الصفيحة توجد أمواج قوسية أيضاً.');
      return say('قارن اتجاه القمم والمسافة بينها قبل الحد وبعده؛ وانقر على التموجات في المنطقة الضحلة، لتترك هذا الرصد.');
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      if (!near) nearSince = tank.time;
      near = true;
      bar.near(true);
      // Keep the source switch and both depth labels in the overhead view too.
      ctx.look([0, rig.waterY, -0.006], [0, 1, 0.025], Math.max(1.05, ctx.camera.aspect * 0.45), leave);
      guide();
    }
    function toggle() {
      enter();
      tank.setPower(!tank.powered);
      if (tank.powered) {
        age = 0;
        bar.done('source');
      }
      rig.pose();
      guide();
    }
    function observe(local) {
      enter();
      if (!near) return inspect();
      if (!tank.powered || age < 4.5 || tank.time - nearSince < 1) return guide();
      const kind = condition();
      if (!kind) return say('هذا اتجاه وسطي. أوقف الاهتزاز أولاً، واجعل الصفيحة موازية للحافة الخلفية للحوض أو لخط الحد الفاصل، لتسهل المقارنة بين المرتين.', rig.knob);
      if (records.has(kind)) return guide();
      const x = local.x / SCALE,
        z = local.z / SCALE;
      if (Math.abs(x) > tank.width / 2 - p.spongeWidth || Math.abs(z) > tank.length / 2 - p.spongeWidth)
        return say('الشريط الرمادي عند حافة الحوض يمتص الأمواج. انقر على التموجات في المنطقة الضحلة داخله، لتسجّل القمم بعد عبور الحد.');
      if (tank.signedDistance(x, z) < 0.025)
        return say('هذا الموضع ما زال في المنطقة العميقة أو قرب الحد. انظر إلى الأضحل على امتداد اتجاه انتشار القمم، ثم انقر على التموجات هناك.');
      let amplitude = 0;
      for (let j = -3; j <= 3; j++)
        for (let i = -3; i <= 3; i++)
          amplitude = Math.max(amplitude, Math.abs(tank.sample(x + i * 0.005, z + j * 0.005)));
      if (amplitude < 0.000008) return say('التموجات هنا ضعيفة، فانقر على التموجات الواضحة أمام منتصف الصفيحة بعد عبور الحد.');
      const figure = h(
        'figure',
        {},
        rig.snapshot(),
        h('figcaption', {}, kind === 'oblique' ? 'ورود مائل · الصفيحة موازية للحافة الخلفية للحوض' : 'ورود عمودي · الصفيحة موازية للحد الفاصل'),
      );
      records.set(kind, { angle: tank.angle, time: tank.time });
      photos.append(figure);
      bar.done(kind);
      if (report) report.hidden = records.size !== 2;
      guide();
    }
    const pointer = draggable(
      group,
      [
        ...rig.grips.map((obj) => ({
          obj,
          plane: 'xz',
          offset: rig.waterY + 0.014,
          onStart(local) {
            enter();
            startAngle = tank.angle;
            startBearing = local ? Math.atan2(local.z - p.sourceZ * SCALE, local.x - p.sourceX * SCALE) : null;
            if (!tank.canTurn()) say('اضغط المفتاح الأحمر أولاً لإيقاف الاهتزاز، وانتظر حتى تتوقف الصفيحة، ثم اسحب المقبض الدائري عند طرفها.', rig.knob);
          },
          onDrag(local) {
            if (startBearing === null || !tank.canTurn()) return;
            const bearing = Math.atan2(local.z - p.sourceZ * SCALE, local.x - p.sourceX * SCALE);
            const delta = Math.atan2(Math.sin(bearing - startBearing), Math.cos(bearing - startBearing));
            tank.setSourceAngle(clamp(startAngle + delta, 0, p.boundaryAngle));
            rig.pose();
            age = 0;
          },
          onEnd() {
            guide();
          },
        })),
        {
          obj: rig.water,
          plane: 'xz',
          offset: rig.waterY,
          onStart(local) {
            point = local?.clone();
          },
          onTap() {
            if (point) observe(point);
          },
        },
      ],
      { highlight: true, taps: [rig.knob, rig.drive].map((obj) => ({ obj, onTap: toggle })) },
    );
    function reset() {
      tank.reset();
      age = 0;
      lastFrame = null;
      ready = false;
      records.clear();
      photos.replaceChildren();
      for (const el of [oblique, normal, spacing]) el.value = '';
      report.hidden = true;
      rig.normal.visible = false;
      rig.paintWave();
      bar.undo('source', 'oblique', 'normal', 'compare');
      if (near) leave();
      else guide();
    }
    return {
      group,
      pointer,
      card: false,
      toggles: ['steps'],
      size: { w: tank.width * SCALE + 0.072, d: tank.length * SCALE + 0.1, h: 0.07 },
      view: { elev: 57, azim: 0, margin: 1.06 },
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
        oblique = select('اتجاه الانتشار عند الورود المائل', [
          ['bend', 'ينحرف نحو الناظم'],
          ['same', 'يبقى على اتجاهه'],
          ['away', 'ينحرف مبتعداً عن الناظم'],
        ]);
        normal = select('اتجاه الانتشار عند الورود العمودي', [
          ['same', 'يبقى على اتجاهه'],
          ['bend', 'ينعطف أيضاً بوضوح'],
        ]);
        spacing = select('المسافة بين القمم في المنطقة الضحلة', [
          ['shorter', 'أصغر من العميقة في المرتين'],
          ['same', 'لا تتغير في المرتين'],
          ['larger', 'أكبر من العميقة في المرتين'],
        ]);
        for (const el of [oblique, normal, spacing]) el.addEventListener('change', () => bar.undo('compare'));
        report = h(
          'div',
          {},
          note('قارن بتسجيلي التموجات اللذين أخذتهما بنفسك. وانظر أمام منتصف الصفيحة، فاتجاه الانتشار عمودي على خط القمة.'),
          ...[oblique, normal, spacing].map((el) => h('div', { class: 'read-row' }, el)),
          buttons([
            {
              text: 'تحقق من الرصد',
              onClick() {
                if (records.size !== 2) return guide();
                if (oblique.value !== 'bend')
                  return say('راجع تسجيل الورود المائل: تغيّر اتجاه القمم في المنطقة الضحلة، وصار اتجاه الانتشار أقرب إلى ناظم الحد الفاصل.');
                if (normal.value !== 'same')
                  return say('راجع تسجيل الورود العمودي: بقيت القمم في الوسط متوازية قبل عبور الحد وبعده، ولم ينعطف اتجاه الانتشار.');
                if (spacing.value !== 'shorter')
                  return say('قارن القمم المتجاورة على جانبي الحد في الصورتين: في المنطقة الضحلة تترتب بكثافة أكبر، والمسافة بين القمم أقصر.');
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
            'الزر الأحمر يشغّل المنبع ويوقفه. وبعد إيقاف الاهتزاز اسحب المقبض الدائري عند الطرف، لتدير الصفيحة نفسها؛ ولوح القاع ثابت، والأمواج المتبقية تتابع الانتشار. وانقر على سطح الماء لتقترب، ثم انقر على التموجات في المنطقة الضحلة لتترك تسجيلاً. ويمكنك البدء بالورود العمودي ثم المائل أيضاً.',
          ),
          buttons([
            {
              text: 'أظهِر / أخفِ الناظم',
              onClick() {
                rig.normal.visible = !rig.normal.visible;
              },
            },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'الناظم عمودي على الحد الفاصل بين العميق والضحل، وتُقاس الزوايا منه. ولوح القاع الثابت يجعل عمق الماء \u20666 mm\u2069 و\u20662 mm\u2069، والمنبع \u20662 Hz\u2069 دائماً. والإضاءة والإظلام يُظهران ارتفاع سطح الماء وانخفاضه، والإزاحة الشاقولية مكبّرة 4 مرات؛ والشريط الرمادي عند حافة الحوض يمتص الأمواج. وهذه الصفحة رصد نوعي، ولا تُقاس الزوايا بدقة من الصورة.',
          ),
          note(
            'الشكل في الكتاب صورة مثال لانكسار الأمواج المائية، ومقارنة تدوير الصفيحة في هذه الورقة لرصد تغير الشروط، وليست خطوة تجربة إلزامية مستقلة في الكتاب. ونعتمد تقريب أمواج الجاذبية الطويلة ذات السعة الصغيرة، ونهمل التوتر السطحي والتشتت الشاقولي والأمواج التي يثيرها تدوير الصفيحة؛ والقمم ناتجة عن حساب متصل لسطح الماء نفسه، وليست صورة جاهزة.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        const now = performance.now();
        const elapsed = lastFrame === null ? 0 : Math.min(0.25, (now - lastFrame) / 1000);
        lastFrame = now;
        const before = age;
        tank.advance(elapsed);
        if (tank.powered) age += elapsed;
        rig.paintWave();
        if ((before < 4.5 && age >= 4.5) || ready !== tank.canTurn()) guide();
        ready = tank.canTurn();
      },
      dispose() {
        pointer.dispose();
        rig.dispose();
        bar.dispose();
      },
    };
  },
};
