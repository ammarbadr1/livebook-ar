import { LCOscillation } from './kit/lcOscillation.js';
import { lcOscillationRig, LC_PIVOT_Z, LC_THROW, SCOPE } from './kit/lcOscillationRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons } from './kit/ui.js';
export default {
  id: 'lcoscillation',
  fig: '',
  title: 'رصد الشكل الموجي للتوتر في الدارة المهتزة LC',
  stampText: 'رصد',
  predict: {
    q: 'بعد شحن المكثفة نصلها بالوشيعة، فهل يبقى التوتر بين طرفيها بالإشارة نفسها دائماً؟',
    options: ['ينعكس، ويتغير ذهاباً وإياباً', 'ينخفض فقط ببطء من التوتر الموجب إلى الصفر', 'يبقى بقيمة توتر الشحن'],
    answer: 0,
  },
  conclusion: {
    page: 76, rect: [216.87, 135.08, 531.96, 303.19],
    quote: 'في التجربة السابقة يتغير توتر الدارة تغيّراً دورياً، ويتغير التيار في الدارة تغيّراً دورياً أيضاً. والتيار الذي تتغير شدته وجهته دورياً وبسرعة يُسمّى تياراً مهتزاً، والدارة التي تولّده تُسمّى دارة مهتزة. وعندما تكون القاطعة في جهة الوشيعة، فإن الدارة المؤلفة من الوشيعة L والمكثفة C هي أبسط دارة مهتزة، وتُسمّى الدارة المهتزة LC.',
    why: 'عندما تتفرغ المكثفة تتحول طاقة الحقل الكهربائي إلى طاقة حقل مغناطيسي في الوشيعة؛ وبعد أن ينخفض توتر المكثفة إلى الصفر، يستمر تيار الوشيعة، فيشحن المكثفة شحناً معاكساً. وتنتقل الطاقة ذهاباً وإياباً، وتنقص تدريجياً بسبب ضياعها في المقاومة وغيرها، لذا تتناقص سعة الشكل الموجي هنا تدريجياً.',
    src: 'الاهتزازات والدوائر · الدارة المهتزة LC',
  },
  create(ctx) {
    const model = new LCOscillation(),
      rig = lcOscillationRig(),
      { group } = rig;
    let ui,
      angle = 0,
      near = false,
      point,
      shot = null,
      ticks = 0,
      drawAge = 0;
    const history = [];
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        {
          id: 'charge',
          title: 'اشحن المكثفة',
          todo: 'اسحب المقبض الأسود للقاطعة نحو «المولّد»، وانظر كيف يرتفع التوتر إلى \u20665.5 V\u2069.',
          target: () => rig.handle,
        },
        {
          id: 'capture',
          title: 'صِل الوشيعة',
          todo: 'حرّك المقبض نفسه نحو «الوشيعة»، وارصد تغيّر ما تسجّله الشاشة.',
          target: () => rig.handle,
        },
        { id: 'read', title: 'انظر إلى انعكاس التوتر', todo: 'انقر على الشاشة لتقترب، ثم انقر على الشكل الموجي تحت خط الصفر.', target: () => rig.screen },
      ],
    });
    function guide() {
      if (bar.finished) return bar.say('يمر التوتر بالصفر مرات متكررة، وتتناقص السعة. يمكنك الشحن من جديد وتسجيل جولة أخرى.');
      if (shot?.capturing) return bar.say('يُسجَّل الآن هذا الجزء \u20660.4 s\u2069؛ لا تحرّك القاطعة، وانظر كيف يتغير التوتر ذهاباً وإياباً.');
      if (bar.current === 'read' && shot?.valid)
        return bar.say(near ? 'انقر على الشكل الموجي تحت خط الصفر في المرات الأولى، لتتأكد أن التوتر انعكس.' : 'انقر على الشاشة لتقترب: هل تجاوز الشكل الموجي خط الصفر؟');
      if (model.contact === 'charge')
        return bar.say(
          model.voltage < 5.5 ? 'أبقِ القاطعة في جهة المولّد، وانظر كيف يرتفع التوتر على الشاشة إلى \u20665.5 V\u2069.' : 'اكتمل الشحن. اسحب المقبض نفسه إلى «الوشيعة» على اليسار.',
        );
      if (shot?.interrupted) return bar.say('التحويل في منتصف الطريق غيّر الشكل الموجي. أعِد القاطعة إلى المولّد لتشحن أولاً، ثم صِل الوشيعة وأعِد المحاولة.');
      if (model.contact === 'oscillate') return bar.say('الشحن غير كافٍ هذه المرة. حرّك القاطعة نحو المولّد أولاً، وانتظر حتى \u20665.5 V\u2069 ثم صِل الوشيعة.');
      return bar.say('المقبض الأسود الآن في وضع الفصل. اسحبه نحو «المولّد» على اليمين.');
    }
    function mode(contact) {
      if (contact === model.contact) return;
      if (shot?.capturing && contact !== 'oscillate') shot.interrupted = true;
      model.setSwitch(contact);
      if (contact === 'oscillate')
        shot = {
          start: model.time,
          initial: model.voltage,
          samples: [{ time: model.time, voltage: model.voltage }],
          capturing: true,
          frozen: false,
          interrupted: false,
          valid: false,
          min: model.voltage,
        };
      guide();
    }
    function move(q) {
      angle = clamp(q, -LC_THROW, LC_THROW);
      rig.setAngle(angle);
      mode(angle < -0.53 ? 'oscillate' : angle > 0.53 ? 'charge' : 'open');
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      near = true;
      bar.near(true);
      ctx.look([0, SCOPE.y, SCOPE.z], [0, 0.02, 1], ctx.camera.aspect < 1 ? 0.45 : 0.58, leave);
      guide();
    }
    function read(p) {
      if (!near) return inspect();
      if (!bar.has('capture') || !shot?.frozen || !shot.valid) return guide();
      const px = (p.x / SCOPE.width + 0.5) * SCOPE.W,
        py = (0.5 - (p.y - SCOPE.y) / SCOPE.height) * SCOPE.H;
      const t = shot.start + ((px - SCOPE.L) / (SCOPE.R - SCOPE.L)) * SCOPE.duration;
      const sample = shot.samples.reduce(
        (best, s) => (Math.abs(s.time - t) < Math.abs(best.time - t) ? s : best),
        shot.samples[0],
      );
      const y = (SCOPE.T + SCOPE.B) / 2 - ((sample.voltage / SCOPE.range) * (SCOPE.B - SCOPE.T)) / 2;
      if (px < SCOPE.L || px > SCOPE.R || sample.voltage > -0.8 || Math.abs(py - y) > 26)
        return bar.say('انظر إلى الخط الأفقي المعلّم بـ 0، وانقر على المنحني في المرات الأولى التي يقع فيها تحته.');
      bar.done('read');
      guide();
    }
    model.onStep = (s) => {
      ticks++;
      if (ticks % 5 === 0) {
        history.push({ time: s.time, voltage: s.voltage });
        while (history[0]?.time < s.time - 0.4) history.shift();
      }
      if (model.contact === 'charge' && s.voltage >= 5.5 && !bar.has('charge')) {
        bar.done('charge');
        guide();
      }
      if (shot?.capturing) {
        shot.min = Math.min(shot.min, s.voltage);
        if (ticks % 5 === 0) shot.samples.push({ time: s.time, voltage: s.voltage });
        if (s.time - shot.start >= SCOPE.duration) {
          shot.capturing = false;
          shot.frozen = true;
          shot.valid = !shot.interrupted && shot.initial >= 5.5 && shot.min < -1 && bar.has('charge');
          if (shot.valid) bar.done('capture');
          guide();
        }
      }
    };
    const pointer = draggable(
      group,
      [
        {
          obj: rig.handle,
          plane: 'xz',
          offset: 0.028,
          keepOffset: true,
          hint: 'اسحب المقبض لتنتقل بين المولّد والوشيعة',
          onDrag(p) {
            move(Math.atan2(p.x, LC_PIVOT_Z - p.z));
          },
          onEnd() {
            move(Math.abs(angle) > 0.4 ? Math.sign(angle) * LC_THROW : 0);
          },
        },
        {
          obj: rig.screen,
          plane: 'xy',
          offset: SCOPE.z + 0.0095,
          hint: 'اقترب من الشكل الموجي الأصلي للتوتر',
          onStart(p) {
            point = p?.clone();
          },
          onTap() {
            if (point) read(point);
          },
        },
      ],
      { highlight: true },
    );
    function reset() {
      if (near) leave();
      model.reset();
      angle = ticks = drawAge = 0;
      shot = null;
      history.length = 0;
      rig.setAngle(0);
      bar.undo('charge', 'capture', 'read');
      rig.draw(0, [], { now: 0 });
      guide();
    }
    return {
      group,
      size: { w: 0.45, d: 0.46, h: 0.23 },
      view: { elev: 38, azim: -5, margin: 1.06 },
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
        panel.notes.append(
          note(
            'القاطعة نفسها تصل المولّد على اليمين والوشيعة على اليسار، وفي الوسط تكون مفصولة. اشحن أولاً حتى \u20665.5 V\u2069، ثم حرّكها نحو الوشيعة؛ فتسجّل الشاشة توتر المكثفة الفعلي في الـ \u20660.4 s\u2069 التالية وتحتفظ به. وعند إعادة الشحن يبقى المنحني المحفوظ على الشاشة، ويظهر التوتر الحالي في أعلاها يميناً؛ ولا يبدأ تسجيل جديد إلا عند وصل الوشيعة مرة أخرى. والتحويل في منتصف الطريق لا يمسح توتر المكثفة أو تيار الوشيعة.',
          ),
          buttons([
            { text: 'اقترب من الشاشة', onClick: inspect },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'جهاز توضيحي: مكثفة غير قطبية \u206647 μF\u2069، ووشيعة \u20660.5 H / 8 Ω\u2069، ومولّد \u20666 V\u2069، ومقاومة حماية للشحن \u206610 kΩ\u2069، ودخل الحسّاس \u20661 MΩ\u2069. عدد لفات الوشيعة وشكل الأدوات توضيحيان، فلا تُستنتج السعة أو الذاتية من أبعاد الصورة. و\u20665.5 V\u2069 شرط شحن في هذه الصفحة ليسهل رؤية الشكل الموجي، وليس عتبة لحدوث الاهتزاز. ويستوعب النموذج الحالة العابرة للقاطعة بسعة طفيلية مكافئة، ولا يتنبأ بالقوس الكهربائي أو الانهيار.',
          ),
        );
        rig.draw(0, [], { now: 0 });
        guide();
      },
      update(dt) {
        bar.update(dt);
        model.advance(dt);
        drawAge += dt;
        if (drawAge > 0.035) {
          drawAge = 0;
          rig.draw(model.voltage, shot?.samples || history, {
            capturing: shot?.capturing,
            frozen: shot?.frozen,
            start: shot?.start || 0,
            now: model.time,
          });
        }
      },
      dispose() {
        model.onStep = null;
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
