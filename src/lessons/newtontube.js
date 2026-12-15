import { newtonTubeRig, CX, CY } from './kit/newtonTubeRig.js';
import { AIR_PRESSURE, TUBE_DROP, DRAG, tubePressure, dropDistance, landingTime } from './kit/newtonTube.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, table } from './kit/ui.js';

const PORTS = ['pump', 'closed', 'vent'];
export default {
  id: 'newtontube',
  fig: '',
  title: 'سقوط الريشة والقطعة المعدنية في أنبوب نيوتن',
  stampText: 'مقارنة',
  predict: {
    q: 'إذا سحبنا معظم الهواء، وتركنا القطعة المعدنية والريشة تسقطان معاً من السكون من الارتفاع نفسه، فماذا نرى؟',
    options: ['تبقى القطعة المعدنية متقدمة بوضوح', 'تصلان إلى القاع معاً تقريباً', 'تتقدم الريشة بوضوح'],
    answer: 1,
  },
  conclusion: {
    page: 52, rect: [216.5, 331.75, 537.49, 436.86],
    quote: 'نرى في التجربة أنه بعد سحب الهواء من الأنبوب الزجاجي، وزوال أثر مقاومة الهواء، يسقط الجسم الخفيف والجسم الثقيل بالسرعة نفسها. وفي الحياة اليومية نرى الأجسام تسقط بسرعات مختلفة بسبب أثر مقاومة الهواء. فلو لم توجد مقاومة الهواء، لسقطت كل الأجسام بالسرعة نفسها.',
    why: 'في الهواء يكون أثر المقاومة في تسارع الريشة أوضح. وبعد سحب الهواء يصغر الفرق الزمني بين وصول الجسمين أنفسهما إلى القاع، وإذا أدخلنا الهواء من جديد ازداد الفرق مرة أخرى. وعند ضغط محدود يبقى غاز متبقٍّ، والفراغ المثالي هو الحد النهائي لهذه المقارنة.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const rig = newtonTubeRig(),
      { group } = rig;
    let pressure,
      port,
      pump,
      end,
      angle,
      lastAngle,
      near,
      running,
      elapsed,
      launchPressure,
      landing,
      ironTime,
      featherTime,
      aim,
      ui,
      rows,
      base,
      turning;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'air', title: 'مع الهواء', todo: 'أفلت القطعة المعدنية والريشة في أعلى الأنبوب، وقارن لحظتي وصولهما إلى القاع.', target: () => aim },
        { id: 'vac', title: 'اسحب الهواء ثم أسقطهما', todo: 'اسحب الهواء، واقلب الأنبوب نفسه، ثم أفلت الجسمين.', target: () => aim },
        { id: 'again', title: 'أعِد الهواء', todo: 'أدخل الهواء إلى الأنبوب، لتستعيد شروط المرة الأولى ثم قِس.', target: () => aim },
      ],
    });
    const upright = () => Math.abs(Math.sin(angle)) < 0.002 && end * Math.cos(angle) > 0.99;
    const gate = () => rig.gates[end > 0 ? 1 : 0];
    function say(s, target) {
      aim = near ? null : target;
      bar.say(s);
    }
    function guide() {
      if (near) return say('انظر إلى الضغط المطلق والتوقيتين. القطعة المعدنية والريشة تُفلتان من الحامل نفسه، ويتوقف توقيت كل منهما عند وصوله إلى الطرف السفلي.');
      if (running) return say('انظر أين تكون الريشة عندما تصل القطعة المعدنية إلى الطرف السفلي.');
      if (bar.finished) return say('في الهواء تصل القطعة المعدنية أولاً، وبعد سحب الهواء يصغر الفرق الزمني؛ وإذا أُعيد الهواء ازداد الفرق مرة أخرى.');
      if (bar.current === 'vac' && pressure >= 1.5) {
        if (port !== 'pump') return say('اسحب مقبض الصمام الأصفر نحو اليسار إلى «سحب»، ليتصل الأنبوب الزجاجي بالمضخة.', rig.valve);
        if (!pump) return say('اضغط المفتاح الأحمر على المضخة لتسحب الهواء، وراقب انخفاض الضغط.', rig.switchKey);
        return say('انتظر حتى ينخفض الضغط في الأنبوب تحت \u20661.5 kPa\u2069، ثم أعِد مقبض الصمام إلى الوسط لتغلق الأنبوب.', rig.screen);
      }
      if ((bar.current === 'again' || bar.current === 'air') && pressure <= 99) {
        return say(
          port === 'vent'
            ? 'الهواء يدخل الأنبوب الزجاجي الآن. انتظر حتى يعود الضغط إلى نحو \u2066101 kPa\u2069.'
            : 'اسحب مقبض الصمام نحو اليمين إلى «إدخال»، ليمتلئ الأنبوب نفسه بالهواء من جديد.',
          rig.valve,
        );
      }
      if (port !== 'closed') return say('أعِد مقبض الصمام إلى الوسط «إغلاق»، لتحبس الغاز داخل الأنبوب.', rig.valve);
      if (!upright()) return say('اسحب الأنبوب الزجاجي على امتداد القوس، واقلبه نصف دورة، ليصبح الطرف الذي فيه الجسمان شاقولياً في الأعلى.', rig.glass);
      return say('انقر على ذراع الحامل النحاسي في الطرف العلوي، لتسقط القطعة المعدنية والريشة معاً من السكون.', gate().gate);
    }
    function leave() {
      ctx.back();
      near = false;
      bar.near(false);
      guide();
    }
    function inspect() {
      near = true;
      bar.near(true);
      ctx.look(rig.screen.position.toArray(), [0, 0.08, 1], ctx.camera.aspect < 1 ? 0.23 : 0.18, leave);
      guide();
    }
    function armGates() {
      for (const g of rig.gates) g.fork.position.x = g.s === end && !running ? 0 : 0.049;
    }
    function reset() {
      if (near) leave();
      pressure = AIR_PRESSURE;
      port = 'closed';
      pump = false;
      rig.switchKey.position.y = 0.062;
      end = 1;
      angle = elapsed = 0;
      running = turning = false;
      ironTime = featherTime = null;
      rig.tube.rotation.z = rig.valve.rotation.y = 0;
      rig.pieces(end, 0, 0);
      armGates();
      rig.display(pressure, null, null);
      rows?.clear();
      bar.undo('air', 'vac', 'again');
      guide();
    }
    function release(s) {
      if (running) return;
      if (port !== 'closed') return say('أعِد صمام الأنبوب أولاً إلى الوسط، لتحبس غاز هذا القياس.', rig.valve);
      if (s !== end || !upright()) return say('يجب أن يكون الجسمان في الأعلى. اقلب الأنبوب أولاً حتى يصبح شاقولياً، ثم افتح الحامل العلوي.', rig.glass);
      running = true;
      launchPressure = pressure;
      elapsed = 0;
      ironTime = featherTime = null;
      landing = [landingTime(pressure, DRAG.iron), landingTime(pressure, DRAG.feather)];
      armGates();
      guide();
    }
    function finish() {
      running = false;
      end *= -1;
      rig.pieces(end, 0, 0);
      armGates();
      const left = TUBE_DROP - dropDistance(ironTime, launchPressure, DRAG.feather);
      rows.add([
        launchPressure.toFixed(1),
        ironTime.toFixed(3),
        featherTime.toFixed(3),
        (Math.max(0, left) * 100).toFixed(1),
      ]);
      if (bar.current === 'air' && launchPressure > 99) bar.done('air');
      else if (bar.current === 'vac' && launchPressure < 1.5) bar.done('vac');
      else if (bar.current === 'again' && launchPressure > 99) bar.done('again');
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.glass,
          plane: 'xy',
          offset: 0,
          enabled: () => !running && !near,
          hint: 'اقلب الأنبوب الزجاجي على امتداد القوس',
          onStart(p) {
            turning = true;
            lastAngle = p ? Math.atan2(p.y - CY, p.x - CX) : null;
          },
          onDrag(p) {
            if (Math.hypot(p.x - CX, p.y - CY) < 0.04) return;
            const a = Math.atan2(p.y - CY, p.x - CX);
            if (lastAngle !== null) {
              angle += Math.atan2(Math.sin(a - lastAngle), Math.cos(a - lastAngle));
              rig.tube.rotation.z = angle;
            }
            lastAngle = a;
          },
          onEnd() {
            turning = false;
            const vertical = Math.round(angle / Math.PI) * Math.PI;
            if (Math.abs(vertical - angle) < 0.22) angle = vertical;
            rig.tube.rotation.z = angle;
            guide();
          },
        },
        {
          obj: rig.valve,
          plane: 'xz',
          offset: 0.043,
          enabled: () => !running && !near,
          hint: 'اسحب مقبض الصمام يميناً ويساراً، لتختار السحب أو الإغلاق أو الإدخال',
          onStart() {
            base = PORTS.indexOf(port);
          },
          onDrag(p, start) {
            if (!start) return;
            const index = clamp(Math.round(base + (p.x - start.x) / 0.024), 0, 2);
            port = PORTS[index];
            rig.valve.rotation.y = (index - 1) * 0.75;
            guide();
          },
        },
      ],
      {
        highlight: true,
        taps: [
          ...rig.gates.map((g) => ({
            obj: g.button,
            enabled: () => !running && !near,
            hint: 'افتح حامل الإفلات في هذا الطرف',
            onTap() {
              release(g.s);
            },
          })),
          {
            obj: rig.switchKey,
            enabled: () => !near,
            hint: 'شغّل مضخة السحب أو أطفئها',
            onTap() {
              pump = !pump;
              rig.switchKey.position.y = pump ? 0.06 : 0.062;
              guide();
            },
          },
          { obj: rig.screen, hint: 'اقترب من الضغط وتوقيتي الوصول إلى القاع', onTap: inspect },
        ],
      },
    );
    reset();
    return {
      group,
      size: { w: 0.44, h: 0.464, d: 0.204 },
      view: { azim: 9, elev: 14, margin: 1.05, lookY: 0.5 },
      toggles: ['steps'],
      pointer: {
        ...pointer,
        down(ray, e) {
          if (document.body.classList.contains('predicting')) ui?.go(1);
          return pointer.down(ray, e);
        },
      },
      mount(panel) {
        ui = panel;
        bar.attach(panel);
        rows = table(['الضغط المطلق \u2066/ kPa\u2069', 'القطعة المعدنية \u2066/ s\u2069', 'الريشة \u2066/ s\u2069', 'بعد الريشة عن القاع عند وصول القطعة المعدنية \u2066/ cm\u2069']);
        panel.data.append(rows.el);
        panel.notes.append(
          note(
            'يضمن حاملا الإفلات في الطرفين أن يبدأ الإفلات في كل جولة من فرق ارتفاع \u206634 cm\u2069 نفسه، ومن السكون معاً. وبالاقتراب من المقياسين يمكن قراءة الضغط المطلق داخل الأنبوب والتوقيتين. ويثبّت النموذج وضعية الريشة، وتتغير المقاومة مع كثافة الغاز ومربع السرعة؛ والقياس عند الضغط المنخفض يقارب الفراغ.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        const before = pressure;
        pressure = tubePressure(pressure, dt, port, pump);
        if (!turning && ((before >= 1.5 && pressure < 1.5) || (before <= 99 && pressure > 99))) guide();
        if (running) {
          elapsed += dt;
          const d = landing.map((t, i) =>
            elapsed >= t ? TUBE_DROP : dropDistance(elapsed, launchPressure, i ? DRAG.feather : DRAG.iron),
          );
          rig.pieces(end, ...d);
          if (elapsed >= landing[0]) ironTime = landing[0];
          if (elapsed >= landing[1]) {
            featherTime = landing[1];
            finish();
          }
        }
        rig.display(pressure, ironTime, featherTime);
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
