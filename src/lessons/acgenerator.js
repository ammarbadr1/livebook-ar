import * as THREE from 'three';
import { generatorState, GENERATOR } from './kit/acGenerator.js';
import { acGeneratorRig, AXLE_Y, CRANK_Z, CRANK_RADIUS } from './kit/acGeneratorRig.js';
import { generatorPlot } from './kit/acGeneratorPlot.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, h } from './kit/ui.js';

const SPEED = Math.PI;
const atNeutral = 'عندما يمر الإطار بالمستوي المحايد، تكون جهة حركة الضلعين AB وCD موازية للحقل المغناطيسي، فتكون القوة المحركة المتحرضة صفراً.';
const lights = 'عند تدوير المقبض بالاتجاه نفسه، يضيء المصباحان الأحمر والأصفر بالتناوب.';
const missed = 'القابس لم يُصوَّب نحو المأخذ، فعاد إلى مكانه.';
const disconnected = 'الدارة مفتوحة، فلا يمر تيار حتى عند دوران الإطار.';
const stopped = 'توقف الإطار، فلم يعد التدفق المغناطيسي يتغير، والتيار صفر.';
const reversed = 'تغيّر اتجاه دوران المقبض. أدِره بالاتجاه نفسه حتى يتجاوز المستوي المحايد، ثم قارن التيار قبله وبعده.';
const sockets = ['مقياس التيار', 'لوحة المصابيح'];

export default {
  id: 'acgenerator',
  fig: '',
  title: 'رصد جهة التيار المتناوب',
  stampText: 'رصد',
  predict: {
    q: 'مصباحان موصولان على التفرع بشكل متعاكس، فإذا أدرنا المقبض بانتظام بالاتجاه نفسه، فماذا ترى؟',
    options: ['يضيء مصباح واحد فقط', 'يضيء المصباحان الأحمر والأصفر بالتناوب', 'يضيء المصباحان معاً دائماً'],
    answer: 1,
  },
  conclusion: {
    page: 54,
    rect: [216.5, 555.08, 537.5, 702.19],
    quote: 'التيار الذي يولّده المولّد التعليمي يتغير باستمرار في شدته وجهته، وهو نوع من التيار المتناوب.',
    why: 'عندما يتجاوز الإطار المستوي المحايد بالاتجاه نفسه، تمر القوة المحركة المتحرضة بالصفر وتنعكس إشارتها. وعند وصل حمل أومي صرف، تنعكس جهة التيار معها. وإذا دار الإطار بانتظام، تغيّر تيار هذه الدارة تغيّراً جيبياً. وعند وصل لوحة المصابيح الموصولة على التفرع بشكل متعاكس، ينطفئ المصباحان قرب المستوي المحايد. ولا يمر التيار المعاكس إلا عندما تكفي القوة المحركة المعاكسة لإضاءة المصباح الآخر.',
    src: 'المغناطيسية والتحريض · التيار المتناوب',
  },
  create(ctx) {
    const rig = acGeneratorRig(), plot = generatorPlot();
    let ui, theta = 0, omega = 0, t = 0, current = 0;
    let load = -1, opposed = false, unplugged = true, returning = null;
    let running = false, held = false, started = false, frozen = false, freezeAt = null;
    let bearing = 0, handTarget = 0, handDirection = 0, reversedHand = false;
    let direction = 0, firstSign = 0, crossed = false;
    const bar = lessonBar({
      group: rig.group, look: ctx.look, back: ctx.back,
      steps: [
        { id: 'wire', title: 'الوصل على التفرع بشكل متعاكس', todo: 'انقر على قاعدة المصباح الأصفر، لتبدّل قطبيه، فيتجه القطبان الموجبان للمصباحين اتجاهين مختلفين.', target: () => rig.yellowSeat },
        { id: 'plug', title: 'صِل لوحة المصابيح', todo: 'اسحب القابس المزدوج للمولّد إلى مأخذ لوحة المصابيح، لتغلق الدارة.', target: () => rig.plug },
        { id: 'observe', title: 'ارصد الضوء', todo: 'أدِر المقبض بالاتجاه نفسه، أو انقر «دوران منتظم»، وانظر أي مصباح يضيء قبل المستوي المحايد وبعده.', target: () => rig.knob },
      ],
    });
    const feedback = h('p', { class: 'status', 'aria-live': 'polite' });
    const enter = () => { if (ui.step !== 1) ui.go(1); };
    const say = (s) => { if (feedback.textContent !== s) feedback.textContent = s; };
    const hint = (s) => () => (ui?.step === 1 ? s : '');
    ctx.tag('جهة الحقل المغناطيسي (توضيحي)', 'pill').loc(rig.group, 0, 0.187, -0.04);

    function clearEvidence() {
      direction = firstSign = 0;
      crossed = false;
    }
    function record(neutral = false) {
      const lamp = !unplugged && load === 1;
      const meter = !unplugged && load === 0;
      const e = generatorState(theta, omega, lamp, { parallelForward: !opposed });
      current = meter ? e.emf / (GENERATOR.coilResistance + GENERATOR.meterResistance) : e.current;
      if (neutral) current = 0;
      plot.sample(t, current, neutral && !unplugged);
      rig.animate(theta, current, meter, e.redCurrent, e.yellowCurrent);
      if (!lamp || !opposed || !omega || bar.finished) return;
      if (Math.sign(omega) !== direction) {
        clearEvidence();
        direction = Math.sign(omega);
      }
      if (neutral && firstSign) crossed = true;
      if (Math.abs(current) < 0.0001) return;
      const sign = Math.sign(current);
      if (crossed && firstSign === -sign) {
        bar.done('observe');
        ui.need('');
        ui.observePrediction(lights);
        bar.say('رُصد تناوب إضاءة المصباحين. صِل مقياس التيار بدلاً منها، لتقارن متى يمر المؤشر بالصفر.');
      }
      firstSign = sign;
      crossed = false;
    }
    const draw = () => plot.draw(theta, current, unplugged ? 'الدارة مفتوحة' : sockets[load]);
    function motionFeedback() {
      if (returning) return;
      if (unplugged) return say(disconnected);
      if (held && reversedHand) return say(reversed);
      if (load === 0) {
        if (Math.abs(current) > GENERATOR.meterRange) return say('التيار يتجاوز مجال مقياس التيار. أدِر أبطأ قليلاً، ثم اقرأ المقياس.');
        if (current === 0) return say(atNeutral);
        return say(current > 0 ? 'انحرف المؤشر نحو اليمين: التيار يسري من E عبر المقياس إلى F.' : 'انحرف المؤشر نحو اليسار: التيار يسري من F عبر المقياس إلى E.');
      }
      if (!opposed && current) return say('التيار يسري من E عبر لوحة المصابيح إلى F. والوصل بالاتجاه نفسه لا يسمح إلا بتيار في هذا الاتجاه.');
      if (!opposed && omega * Math.sin(theta) < 0) return say('انطفأ المصباحان. عندما يكون المصباحان على التفرع بالاتجاه نفسه، لا يستطيع التيار المعاكس المرور.');
      if (!current) return say('التوتر الآن لا يكفي لإضاءة أي مصباح.');
      say(current > 0 ? 'أضاء المصباح الأحمر، والتيار يسري من E عبر لوحة المصابيح إلى F.' : 'أضاء المصباح الأصفر، والتيار يسري من F عبر لوحة المصابيح إلى E.');
    }
    // 在这一帧实际扫过的角区间中插入中性面样本，正摇和反摇共用同一时钟。
    function moveTo(end, dt) {
      const delta = end - theta, sense = Math.sign(delta);
      omega = delta / dt;
      const boundary = (sense > 0 ? Math.floor(theta / Math.PI) + 1 : Math.ceil(theta / Math.PI) - 1) * Math.PI;
      const endTime = t + dt;
      if ((end - boundary) * sense >= 0) {
        t += (boundary - theta) / omega;
        theta = boundary;
        record(true);
      }
      t = endTime;
      if (end !== boundary) {
        theta = end;
        record();
      }
    }
    function stop() {
      clearEvidence();
      omega = 0;
      record();
      draw();
      say(stopped);
    }
    const motion = buttons([
      {
        text: 'دوران منتظم',
        onClick: () => {
          if (running) {
            running = false;
            freezeAt = null;
            stop();
          } else {
            clearEvidence();
            started = running = true;
            frozen = false;
          }
          syncButtons();
        },
      },
      {
        text: 'توقف عند المستوي المحايد', ghost: true,
        onClick: () => {
          if (!running) clearEvidence();
          freezeAt = (Math.floor(theta / Math.PI + 1e-9) + 1) * Math.PI;
          started = running = true;
          frozen = false;
          syncButtons();
        },
      },
    ]);
    function syncButtons() {
      motion.btns[0].textContent = running ? 'أوقف الدوران' : frozen ? 'تابع الدوران المنتظم' : 'دوران منتظم';
      motion.btns[1].disabled = freezeAt !== null;
    }
    const phase = (p) => Math.atan2(p.y - AXLE_Y, p.x);
    const wheel = {
      obj: rig.knobPick, plane: 'xy', offset: CRANK_Z, hint: hint('اسحب حول المحور: أدِر الإطار'),
      onStart(p) {
        enter();
        clearEvidence();
        running = frozen = reversedHand = false;
        freezeAt = null;
        held = true;
        omega = handDirection = 0;
        handTarget = theta;
        bearing = p ? phase(p) : theta;
        if (started) { record(); draw(); }
        syncButtons();
      },
      onDrag(p) {
        const a = phase(p), delta = Math.atan2(Math.sin(a - bearing), Math.cos(a - bearing));
        if (Math.abs(delta) < 1e-6) return;
        if (handDirection && Math.sign(delta) !== handDirection) {
          clearEvidence();
          reversedHand = true;
        }
        handDirection = Math.sign(delta);
        handTarget += delta;
        bearing = a;
        started = true;
      },
      onEnd() {
        held = false;
        // 鼠标松开可能早于下一帧。保留最后的位置，松手时的速度为零。
        theta = handTarget;
        if (started) stop();
      },
    };
    function syncWiring() {
      if (bar.finished) return;
      if (opposed) bar.done('wire'); else bar.undo('wire');
      if (opposed && !unplugged && load === 1) bar.done('plug'); else bar.undo('plug');
    }
    const flip = {
      obj: rig.yellowPick, hint: hint('انقر على قاعدة المصباح: بدّل قطبي المصباح الأصفر'),
      onTap() {
        enter();
        opposed = !opposed;
        rig.setWiring(opposed);
        clearEvidence();
        syncWiring();
        if (load === 1 && !unplugged) { t = 0; plot.reset(); record(); draw(); }
        say(opposed ? 'القطبان الموجبان للمصباحين باتجاهين متعاكسين.' : 'القطبان الموجبان للمصباحين الآن باتجاه واحد.');
      },
    };
    const socketPosition = () => load < 0 ? rig.rest : rig.sites[load];
    const plug = {
      obj: rig.plugPick, anchor: rig.plug, keepOffset: true, plane: 'xz', offset: rig.sites[0].y,
      enabled: () => !returning, hint: hint('اسحب القابس: صِل الدارة'),
      dropzones: rig.sites.map((position, i) => ({ name: sockets[i], position, radius: 0.018 })),
      onStart: enter,
      onDrag(p) {
        if (!unplugged) clearEvidence();
        unplugged = true;
        rig.plug.position.set(clamp(p.x, 0.1, 0.42), rig.sites[0].y, clamp(p.z, 0.091, 0.19));
        rig.layoutLeads();
        syncWiring();
        current = 0;
        rig.animate(theta, 0, false);
        draw();
        say(disconnected);
      },
      onEnd(moved, zone) {
        if (!moved) return;
        if (zone) {
          const nextLoad = sockets.indexOf(zone.name);
          if (nextLoad !== load) { t = 0; plot.reset(); }
          load = nextLoad;
          unplugged = false;
          syncWiring();
          say(load ? 'وُصلت لوحة المصابيح بالمولّد.' : 'وُصل مقياس التيار. انحراف المؤشر نحو اليمين يعني أن التيار يسري من E عبر المقياس إلى F.');
        } else {
          returning = { from: rig.plug.position.clone(), elapsed: 0 };
          say(missed);
        }
        if (started) record();
        draw();
      },
    };
    const desk = draggable(rig.group, [wheel, plug], { taps: [flip], tip: ctx.tag('', 'pill') });
    function reset() {
      desk.clearDropzones();
      running = held = started = frozen = opposed = reversedHand = false;
      unplugged = true;
      load = -1;
      returning = freezeAt = null;
      theta = omega = current = t = handTarget = handDirection = 0;
      clearEvidence();
      bar.undo('wire', 'plug', 'observe');
      rig.setWiring(false);
      rig.plug.position.copy(rig.rest);
      rig.layoutLeads();
      rig.animate(0, 0, false);
      syncButtons();
      plot.reset();
      say('');
      ui.relock();
      ui.observePrediction(null);
    }
    function advance(dt) {
      if (frozen || !started || dt <= 0) return;
      if (running) {
        const end = freezeAt === null ? theta + SPEED * dt : Math.min(freezeAt, theta + SPEED * dt);
        if (end > theta) moveTo(end, (end - theta) / SPEED);
        if (freezeAt !== null && theta === freezeAt) {
          freezeAt = null;
          frozen = true;
          running = false;
          omega = 0;
          clearEvidence();
          syncButtons();
          say(atNeutral);
        } else motionFeedback();
      } else if (held && handTarget !== theta) {
        moveTo(handTarget, dt);
        motionFeedback();
      } else {
        if (omega) { clearEvidence(); say(stopped); }
        omega = 0;
        t += dt;
        record();
      }
      draw();
    }
    const qaCheck = (ok, msg) => { if (!ok) throw new Error(msg); };
    return {
      group: rig.root, card: false,
      size: { w: 0.59, d: 0.398, h: 0.195 },
      view: { elev: 32, azim: 12, frameMargin: 1.01 },
      toggles: [], pointer: desk, reset,
      mount(panel) {
        ui = panel;
        bar.attach({ unlock: ui.unlock, need: () => {} });
        ui.controls.append(motion.el, feedback);
        ui.data.append(
          plot.canvas,
          h('p', { class: 'note' }, 'النقطة الممتلئة هي اللحظة الحالية، والنقاط المفرغة لحظات المرور بالمستوي المحايد. والأسهم على الإطار تبيّن جهة التيار (توضيحي).'),
          h('details', {}, h('summary', {}, 'قيم النموذج'), h('p', { class: 'note' },
            'عدد لفات الإطار \u2066400\u2069، ومساحته \u20660.0064 m²\u2069، وشدة الحقل المغناطيسي \u20660.35 T\u2069، ويدور بانتظام دورة كل \u20662 s\u2069. مقاومة الإطار \u206660 Ω\u2069، والمقاومة الداخلية لمقياس التيار \u2066180 Ω\u2069. وفي لوحة المصابيح مقاومة حماية إضافية \u2066180 Ω\u2069، وتوتر عتبة المصباح الأحمر \u20661.8 V\u2069 والأصفر \u20662.0 V\u2069، وبعد العتبة يزداد تيار المصباح الواحد \u20661 mA\u2069 مع كل زيادة في التوتر مقدارها \u20660.01 V\u2069.')),
          buttons([{ text: 'أعِد كل شيء', ghost: true, onClick: reset }]).el,
        );
        ui.observePrediction(null);
      },
      update(dt) {
        desk.update(dt);
        bar.update(dt);
        if (returning) {
          returning.elapsed += dt;
          const u = Math.min(1, returning.elapsed / 0.36);
          rig.plug.position.lerpVectors(returning.from, socketPosition(), u * u * (3 - 2 * u));
          rig.layoutLeads();
          if (u === 1) {
            returning = null;
            unplugged = load < 0;
            syncWiring();
            draw();
          }
        }
        advance(dt);
      },
      dispose() { desk.dispose(); bar.dispose(); },
      debug: {
        get bar() { return ui?.step === 1 ? bar : null; },
        get state() { return { theta, omega, current, t, load, running, frozen, unplugged, opposed, finished: bar.finished, samples: plot.samples }; },
        qa: [
          ...qaFlow(desk, [{ name: 'صِل المولّد بمقياس التيار', drag: plug.obj, to: rig.sites[0] }]),
          {
            name: 'اسحب المقبض ربع دورة', wait: 0.1,
            mouse: { kind: 'drag', obj: wheel.obj, to: () => new THREE.Vector3(0, AXLE_Y + CRANK_RADIUS, CRANK_Z), over: desk.hovered },
            run() {
              wheel.onStart(new THREE.Vector3(CRANK_RADIUS, AXLE_Y, CRANK_Z));
              wheel.onDrag(new THREE.Vector3(0, AXLE_Y + CRANK_RADIUS, CRANK_Z));
              advance(0.1);
              wheel.onEnd();
            },
          },
          ...qaFlow(desk, [
            { name: 'تحقق من التوقف بعد التدوير باليد', run() {
              qaCheck(load === 0 && theta > 1 && current === 0 && plot.samples.some((s) => s.ma > 0), 'سجل التوقف بعد التدوير باليد غير مطابق');
              motion.btns[0].click();
            }, wait: 2.5 },
            { name: 'تحقق من أن مقياس التيار لا يتجاوز لوحة المصابيح', run() {
              qaCheck(plot.samples.some((s) => s.ma < -1) && !bar.finished, 'حكم دارة مقياس التيار غير مطابق');
              motion.btns[1].click();
            }, wait: 1.5 },
            { name: 'تحقق من المستوي المحايد', run() {
              qaCheck(frozen && current === 0 && Math.abs(Math.sin(theta)) < 1e-9 && rig.needle.rotation.z === 0, 'المستوي المحايد لم يمر بالصفر في الوقت نفسه');
            } },
            { name: 'القابس في غير مكانه', drag: plug.obj, to: new THREE.Vector3(0.25, 0.033, 0.15), wait: 0.6 },
            { name: 'تحقق من عودة القابس', run() { qaCheck(!returning && !unplugged && load === 0 && feedback.textContent === missed, 'القابس لم يعُد'); } },
            { name: 'بدّل قطبي المصباح الأصفر', tap: flip.obj },
            { name: 'صِل لوحة المصابيح بدلاً منه', drag: plug.obj, to: rig.sites[1] },
            { name: 'ارصد المصباحين بالاتجاه نفسه', run() {
              qaCheck(opposed && load === 1 && !bar.finished, 'وصل لوحة المصابيح أو تقدّم الرصد غير مطابق');
              motion.btns[0].click();
            }, wait: 3.5 },
            { name: 'تحقق من سجل الضوء والمستوي المحايد', run() {
              qaCheck(bar.finished && plot.samples.some((s) => s.neutral) && plot.samples.some((s) => s.ma > 1) && plot.samples.some((s) => s.ma < -1), 'لم يُرصد تناوب الضوء عند الدوران بالاتجاه نفسه');
              motion.btns[0].click();
            } },
            { name: 'ابدأ من جديد', run() {
              reset();
              qaCheck(ui.step === 0 && !plot.samples.length && theta === 0 && unplugged && load === -1 && !opposed && !bar.finished, 'الإعادة غير مكتملة');
            } },
          ]),
        ],
      },
    };
  },
};
