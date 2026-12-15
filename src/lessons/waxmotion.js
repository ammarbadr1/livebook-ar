import { waxMotion } from './kit/waxMotion.js';
import { waxMotionRig, WAX_SCALE, WAX_CENTER_Y, WAX_START_X } from './kit/waxMotionRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons } from './kit/ui.js';

export default {
  id: 'waxmotion',
  fig: '',
  title: 'رصد الحركة المحصّلة لقطعة الشمع',
  stampText: 'رصد',
  predict: {
    q: 'عندما تصعد قطعة الشمع بانتظام، إذا حرّكنا أنبوب الماء الشاقولي بانتظام نحو اليمين، فكيف يكون مسارها بالنسبة إلى الخلفية الثابتة؟',
    options: ['خط مستقيم نحو الأعلى واليمين', 'ما زال شاقولياً نحو الأعلى', 'خط منحنٍ حتماً'],
    answer: 0,
  },
  conclusion: {
    page: 11, rect: [63.78, 613, 378.86, 681.1],
    quote: 'أي أن مسار حركة قطعة الشمع خط مستقيم.',
    why: 'تصعد قطعة الشمع بالنسبة إلى الأنبوب، والأنبوب ينتقل أفقياً بالنسبة إلى الخلفية. ولا يقترب التسجيل على الخلفية من خط مستقيم مائل إلا إذا كانت الحركتان المركّبتان منتظمتين تقريباً؛ وإذا تحركت اليد بسرعة متغيرة أو توقفت، تغيّر المسار الفعلي. ولا يجوز عدّ مرحلة التسارع في بداية الطفو حركة منتظمة.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const rig = waxMotionRig(),
      { group } = rig;
    let model = waxMotion(),
      ui,
      angle = 0,
      targetAngle = 0,
      x = WAX_START_X / WAX_SCALE;
    let turning = false,
      moving = false,
      near = false,
      steadyTime = 0;
    let record = null,
      records = [],
      points = [],
      nextSampleTime = 0,
      movedDistance = 0,
      horizontalSamples = 0,
      lastX = x;
    let previousPointerAngle = 0;
    const pose = () => ({ x, angle });
    const vertical = () => Math.abs(Math.sin(angle)) < 0.025 && Math.abs(targetAngle - angle) < 0.005;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        {
          id: 'flip',
          title: 'اقلب الأنبوب',
          todo: 'أمسك السدادة المطاطية العلوية، وأدِرها نصف دورة نحو اليمين، لتقلبها إلى الأسفل.',
          target: () => rig.stopper,
        },
        { id: 'rise', title: 'ارصد الصعود', todo: 'لا تنقل الأنبوب أفقياً أولاً، وانظر إلى صعود قطعة الشمع ونقاط المواضع المتساوية الأزمنة على الخلفية الثابتة.' },
        {
          id: 'move',
          title: 'انقل الأنبوب أفقياً',
          todo: 'أمسك الأنبوب الزجاجي من منتصفه، واسحبه ببطء نحو اليمين، وارصد الحركة بالنسبة إلى الخلفية.',
          target: () => rig.shell,
        },
        { id: 'compare', title: 'قارن المسارات', todo: 'انقر على الخلفية الثابتة لتقترب: قارن النقاط قبل النقل الأفقي وبعده.' },
      ],
    });
    function guide() {
      if (near) return bar.say('الفاصل بين النقاط \u20660.2 s\u2069 دائماً. قارن التسجيلات أثناء الصعود الشاقولي والنقل الأفقي والتوقف؛ وبعد الانتهاء يمكنك العودة إلى المنظر الكامل.');
      if (turning) return bar.say('أمسك السدادة المطاطية، وأدِرها ببطء نصف دورة حول مركز الأنبوب على الجانب الأيمن؛ ولا تسحب السدادة مباشرة عبر الأنبوب.');
      if (!vertical()) return bar.say('الأنبوب ما زال مائلاً. أمسك السدادة المطاطية، وتابع تدويرها على امتداد القوس حتى الأعلى تماماً أو الأسفل تماماً.');
      if (bar.has('move') && !bar.has('compare')) return bar.say('انقر على الخلفية الخضراء الثابتة، لتقترب من تسجيل المواضع قبل النقل الأفقي وبعده.');
      if (model.snapshot().atEnd && bar.has('flip'))
        return bar.say('وصلت قطعة الشمع إلى طرف الأنبوب. اقلب الأنبوب الأصلي نصف دورة مرة أخرى لتعيد المحاولة، ويبقى تسجيل المواضع القديم.');
      if (!bar.has('flip')) return bar.say('أمسك السدادة المطاطية البنية في أعلى الأنبوب، وأدِرها نصف دورة نحو اليمين، لتقلبها إلى الأسفل.');
      if (!bar.has('rise')) return bar.say('أوقف الأنبوب أولاً، وارصد صعود قطعة الشمع؛ وعندما تقترب المسافات بين نقاط المواضع المتجاورة من التساوي، انقله أفقياً.');
      if (!bar.has('move') && movedDistance > 0.3 && horizontalSamples < 5)
        return bar.say('كان النقل الأفقي سريعاً بعض الشيء، ونقاط المواضع لا تكفي للمقارنة. أمسك جسم الأنبوب وحرّكه ببطء، لتترك تسجيلاً متصلاً للنقل الأفقي.');
      if (!bar.has('move')) return bar.say('أمسك الأنبوب الزجاجي من منتصفه، واسحبه ببطء نحو اليمين ثلاثة أقسام على الأقل؛ وتبقى الخلفية والمسطرة ثابتتين.');
      if (!bar.has('compare')) return bar.say('انقر على الخلفية الخضراء الثابتة، لتقترب من تسجيل المواضع قبل النقل الأفقي وبعده.');
      bar.say('المسار ذو السرعة المتغيرة والتوقف يبقى كما هو أيضاً. يمكنك متابعة التحريك، أو قلب الأنبوب الأصلي والمحاولة مرة أخرى.');
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      if (turning || moving) return;
      near = true;
      bar.near(true);
      ctx.look([0, 0.25, -0.04], [0, 0.08, 1], Math.max(1.2, (0.72 * innerWidth) / innerHeight), leave);
      if (bar.has('move')) bar.done('compare');
      guide();
    }
    function beginRecord() {
      record = rig.makeTrace(records.length % 2 ? 0x9cd9ec : 0xf1c979);
      records.push(record);
      movedDistance = horizontalSamples = 0;
      points = [];
      nextSampleTime = model.snapshot().time + 0.2;
    }
    function reset() {
      if (near) leave();
      model = waxMotion();
      angle = targetAngle = 0;
      x = WAX_START_X / WAX_SCALE;
      turning = moving = false;
      steadyTime = nextSampleTime = movedDistance = horizontalSamples = 0;
      lastX = x;
      record = null;
      records = [];
      points = [];
      rig.clearTraces();
      bar.undo('flip', 'rise', 'move', 'compare');
      rig.draw(model.snapshot(), pose());
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.stopper,
          plane: 'xy',
          enabled: () => !near,
          onStart(p) {
            turning = true;
            record = null;
            steadyTime = 0;
            previousPointerAngle = Math.atan2(p.x - x * WAX_SCALE, p.y - WAX_CENTER_Y);
            guide();
          },
          onDrag(p) {
            const dx = p.x - x * WAX_SCALE,
              dy = p.y - WAX_CENTER_Y;
            if (Math.hypot(dx, dy) < 0.07) return;
            const a = Math.atan2(dx, dy);
            let delta = a - previousPointerAngle;
            while (delta > Math.PI) delta -= 2 * Math.PI;
            while (delta < -Math.PI) delta += 2 * Math.PI;
            targetAngle = clamp(targetAngle + delta, 0, Math.PI);
            previousPointerAngle = a;
          },
          onEnd() {
            turning = false;
            // 松手后不继续追赶旧鼠标目标，也不自动翻转到另一端。
            targetAngle = angle;
            if (angle < 0.025) targetAngle = 0;
            else if (Math.PI - angle < 0.025) targetAngle = Math.PI;
            guide();
          },
        },
        {
          obj: rig.shell,
          anchor: rig.tube,
          plane: 'xy',
          keepOffset: true,
          enabled: () => !near,
          onStart() {
            moving = true;
            lastX = x;
          },
          onDrag(p) {
            if (!vertical()) return;
            x = clamp(p.x / WAX_SCALE, -0.425, 0.5);
            if (bar.has('rise') && !model.snapshot().atEnd) movedDistance += Math.abs(x - lastX);
            lastX = x;
          },
          onEnd() {
            moving = false;
            guide();
          },
          onTap: guide,
        },
      ],
      { highlight: true, taps: [{ obj: rig.board, onTap: inspect }] },
    );
    rig.draw(model.snapshot(), pose());
    return {
      group,
      size: { w: 0.96, d: 0.2, h: 0.54 },
      view: { elev: 14, azim: 0, margin: 1.05 },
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
          note('أمسك السدادة واقلب الأنبوب نفسه على امتداد القوس، وأمسك الأنبوب الزجاجي من منتصفه لتنقله أفقياً. تتسارع قطعة الشمع أولاً ثم تقترب من الصعود المنتظم؛ فأوقف الأنبوب أولاً وارصد، ثم انقله أفقياً ببطء.'),
          note(
            'النقاط على الخلفية الثابتة تسجيل مساعد للمواضع، نقطة كل \u20660.2 s\u2069، وليست أثراً تتركه قطعة الشمع بملامسة السبورة. والسرعة المتغيرة والتوقف يُحفظان كما هما، ولا يُصحَّحان تلقائياً إلى خط مستقيم.',
          ),
          buttons([
            { text: 'اقترب من تسجيل المواضع', onClick: inspect },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'الأنبوب الممتلئ بالماء والمسدود بإحكام جاهز. نعتمد تقريب الطفو البطيء في أنبوب ضيق ومقاومة مكافئة، ولا نحاكي الهزّ السريع والدوامات والاحتكاك بالجدار؛ وثوابت المقاومة ليست معايرة مقيسة لقطعة شمع.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        const duration = Math.min(dt, 0.1),
          start = angle,
          change = clamp(targetAngle - angle, -duration * 0.8, duration * 0.8);
        const startTime = model.snapshot().time;
        // 轴向动力学持续运行；角度在这帧内连续变化，蜡块不随步骤重置。
        const control = (t) => ({
          x,
          angle: start + change * clamp((t - startTime) / (duration || 1), 0, 1),
          omega: change / (duration || 1),
        });
        let state = model.snapshot(control(startTime));
        const endTime = startTime + duration;
        while (state.time < endTime - 1e-10) {
          const recording = record && vertical() && !turning && !state.atEnd;
          const h = Math.min(endTime - state.time, recording ? Math.max(0, nextSampleTime - state.time) : Infinity);
          state = model.step(h, control);
          if (recording && state.time >= nextSampleTime - 1e-9) {
            if (points.length && Math.abs(state.x - points.at(-1).x) > 0.003) horizontalSamples++;
            points.push(state);
            rig.drawTrace(record, points);
            nextSampleTime += 0.2;
          }
        }
        angle = start + change;
        rig.draw(state, pose());
        if (vertical() && !turning) {
          if (!bar.has('flip') && angle > 3.1) {
            bar.done('flip');
            guide();
          }
          if (bar.has('flip') && !state.atEnd) {
            if (!record) beginRecord();
            const accel = model.acceleration(state.s, state.velocity, pose());
            if (!moving && Math.abs(accel) < 0.005 && Math.abs(state.velocity) > 0.06) steadyTime += duration;
            else steadyTime = 0;
            if (!bar.has('rise') && steadyTime > 1 && points.length >= 10) {
              bar.done('rise');
              guide();
            }
            if (bar.has('rise') && !bar.has('move') && movedDistance > 0.3 && horizontalSamples >= 5) {
              bar.done('move');
              guide();
            }
          }
        }
        if (state.atEnd && Math.abs(state.velocity) === 0 && bar.has('flip')) guide();
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
