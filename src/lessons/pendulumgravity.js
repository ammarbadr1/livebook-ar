// 选择性必修第一册，第 51–53 页。用图 2.5-3 的直接读尺法量到球心。
import { gravityPendulumRig, SUSPEND, RADIUS } from './kit/gravityPendulumRig.js';
import { GRAVITY, advancePendulum, pendulumEstimate, timingMark } from './kit/gravityPendulum.js';
import { lessonBar } from './kit/lessonbar.js';
import { draggable, clamp } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { table, chart, h } from './kit/ui.js';

const DEG = Math.PI / 180;
const HOME = SUSPEND.x - 0.14, ALIGNED = SUSPEND.x - RADIUS - 0.028;
const stages = [['length', 'قياس طول النواس'], ['time', 'قياس عدة اهتزازات كاملة'], ['repeat', 'إعادة القياس وأخذ المتوسط']];
const first = 'اسحب المسطرة الشاقولية يميناً إلى جانب الخيط، وقِس المسافة من نقطة التعليق إلى مركز الكرة.';
const cm = n => (n * 100).toFixed(1);

export default {
  id: 'pendulumgravity', fig: 'الصف التاسع · التجربة 19', title: 'قياس تسارع الجاذبية بالنواس البسيط', stampText: 'قياس',
  predict: {
    q: 'لقياس تسارع الجاذبية هنا بالنواس البسيط، ما الكميتان اللتان يجب قياسهما؟',
    options: ['طول الخيط وزمن الدور', 'المسافة من نقطة التعليق إلى مركز الكرة وزمن الدور', 'كتلة الكرة وزمن الدور'], answer: 1,
  },
  conclusion: {
    page: 55, rect: [64.0, 359.0, 381.0, 440.0],
    quote: 'عندما تكون زاوية الانحراف صغيرة، يهتز النواس البسيط اهتزازاً توافقياً بسيطاً، ومن علاقة زمن دوره نحصل على',
    formula: 'g = 4π²l / T²',
    why: 'طول النواس هو طول الخيط مضافاً إليه نصف قطر الكرة. وعندما نقسم الزمن الكلي لعدة اهتزازات كاملة على عددها، يتوزع خطأ رد الفعل عند التشغيل والإيقاف على عدة أدوار.',
    src: 'المنهاج: الصف التاسع · الاهتزازات والأمواج · التجربة 19 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const rig = gravityPendulumRig(), { group, scale, ball, grip, caseFace } = rig;
    const point = (x, y, z) => new ctx.THREE.Vector3(x, y, z);
    const local = obj => group.worldToLocal(obj.getWorldPosition(point(0, 0, 0)));
    const samples = [], points = [];
    let ui, target, view, aligned, returning, length, measured, readings;
    let angle, omega, amplitude, running, elapsed, turns, start, pending, stopped;
    let catching, grabAngle, grabLength, grabX, lastFrame;
    const bar = lessonBar({ ...ctx, group, back: leave, steps: stages.map(([id, title]) =>
      ({ id, title, todo: id === 'length' ? first : title, target: () => ui?.step === 1 ? target : null })) });
    const stepBar = document.querySelector('.lbar');
    let shortOverview = false, holding = false, layoutPending = false, adjusting = false;
    const say = (message, obj = null) => { target = obj; bar.say(message); };
    const labels = ['تدريجة نقطة التعليق / سم', 'تدريجة قمة الكرة / سم', 'تدريجة مركز الكرة / سم'];
    const heights = () => [SUSPEND.y, SUSPEND.y - length + RADIUS, SUSPEND.y - length];
    const scaleValue = () => (rig.ruler.position.y - heights()[readings.length]) * 100;
    const field = (label, step) => h('input', { type: 'number', step, inputmode: step === '1' ? 'numeric' : 'decimal',
      'aria-label': label, style: 'width:5.5em;font:inherit;padding:4px 6px' });
    const rulerInput = field(labels[0], '0.1'), count = field('عدد الاهتزازات الكاملة N', '1'), time = field('قراءة ساعة الإيقاف \u2066t / s\u2069', '0.01');
    const rulerLabel = h('span'), rulerLine = h('label', {}, rulerLabel, '　', rulerInput);
    function form(rows, caption, submit) {
      return h('form', { hidden: true, novalidate: true, onsubmit(e) { e.preventDefault(); submit(); } },
        rows.map(label => h('div', { class: 'read-row' }, label)), h('button', { class: 'go', type: 'submit' }, caption));
    }
    const rulerForm = form([rulerLine], 'سجّل التدريجة', readLength);
    const timerForm = form([h('label', {}, 'عدد الاهتزازات الكاملة N　', count), h('label', {}, 'قراءة ساعة الإيقاف \u2066t / s\u2069　', time)], 'سجّل هذه المجموعة', record);
    const log = table(['l / m', 'N / مرة', 't / s', 'T / s', 'g / (m/s²)']);
    const work = h('p', { class: 'note' }), average = h('p', { class: 'note' });
    const graph = chart({ preserveAspect: true,
      x: { label: 'l / m', min: 0, max: 0.9 }, y: { label: 'T² / s²', min: 0, max: 4 },
      series: [{ points, dots: true, line: false, color: '#28656f' }] });
    const comparison = h('div', { class: 'sum-ctx', hidden: true });
    const data = h('div', {}, log.el, graph.el, average, comparison);
    const resetButton = h('button', { class: 'go ghost', onclick: reset }, 'البدء من جديد بالكامل');

    function guide() {
      if (bar.finished) return say('سُجّلت المجموعات الثلاث. نعبّر عن نتيجة هذا القياس بمتوسط قيم g في المجموعات.');
      if (view === 'ruler') {
        const prompts = ['انظر أفقياً إلى المكان الذي يخرج منه الخيط من الملقط، واقرأ تدريجة نقطة التعليق. كل قسم صغير 1 مم.',
          'سُجّلت نقطة التعليق. اقرأ الحافة العليا للكرة، لتعرف أولاً طول الخيط.',
          'اقرأ تدريجة مركز الكرة على امتداد الحافة العليا للمثلث. المسافة من قمة الكرة إلى مركزها هي نصف القطر.'];
        return say(prompts[readings.length]);
      }
      if (pending) return say('توقفت الساعة. سجّل عدد الاهتزازات الكاملة الذي عددته، وعدد الثواني على الساعة.');
      if (start) return say('عند تشغيل الساعة كانت الكرة تعبر الخط الأوسط نحو ' + (start.dir > 0 ? 'اليمين' : 'اليسار') + '. عُدّ مرة كلما عادت عابرةً بالاتجاه نفسه، واضغط الساعة بعد 20 مرة أو أكثر.', caseFace);
      if (running) return say('اضغط الساعة عندما يعبر مركز الكرة الخط الأوسط الأحمر، واعتبرها المرة 0، وتذكّر اتجاه الحركة.', caseFace);
      if (measured !== null) return say('اسحب الكرة جانباً بلطف، ثم أفلتها لتهتز بزاوية صغيرة.', ball);
      if (!aligned) return say(first, scale);
      say('انقر على المسطرة الشاقولية لتقترب وتقرأ. يبدأ طول النواس من نقطة التعليق تحت الملقط.', scale);
    }
    function closeView() {
      if (view || shortOverview) ctx.back();
      shortOverview = false;
      rig.straightedge.visible = false;
      view = null;
      rulerForm.hidden = true;
      bar.near(false);
      fitLayout();
    }
    function leave() { closeView(); guide(); }
    function readView() {
      view = 'ruler';
      const k = readings.length;
      rig.straightedge.visible = k === 2;
      const y = heights()[k];
      rulerLabel.textContent = labels[k]; rulerInput.setAttribute('aria-label', labels[k]); rulerInput.value = '';
      rulerForm.hidden = false;
      if (ui?.el.classList.contains('folded')) ui.fold(false);
      ctx.look([(ALIGNED + SUSPEND.x) / 2, y, 0], [0, 0, 1], 0.34, leave);
      bar.near(true); guide();
    }
    function frameWatch() {
      const y = SUSPEND.y - length;
      ctx.look([-0.038, (y + 0.37) / 2, 0.035], [0, 0.015, 1], Math.max(amplitude > 5 * DEG ? 0.93 : 0.75, Math.abs(y - 0.37) * 2.8 + 0.29), leave);
    }
    function watchView() {
      view = 'watch';
      bar.near(true);
      fitLayout();
    }
    // 矮横屏按顶栏和步骤栏之间的实际空位取景。计时只框住摆球的运动范围、中线和停表。
    function fitLayout() {
      if (!ui || view === 'ruler' || !document.body.classList.contains('lesson-on')) return;
      if (holding) { layoutPending = true; return; }
      layoutPending = false;
      const bounds = stepBar.getBoundingClientRect();
      if (innerWidth <= 760 || innerHeight > 600 || !bounds.height) {
        if (view === 'watch') frameWatch();
        else if (shortOverview) ctx.back();
        shortOverview = false;
        return;
      }
      const watch = view === 'watch', y = SUSPEND.y - length;
      const low = watch ? Math.min(y - RADIUS - 0.04, rig.watch.position.y) : -0.02;
      const high = watch ? Math.max(y + length * (1 - Math.cos(amplitude)) + RADIUS, rig.watch.position.y + 0.10) : 1.03;
      const top = (document.querySelector('#btn-import')?.getBoundingClientRect().bottom || 48) + 8;
      const bottom = bounds.top - 8;
      const swing = length * Math.sin(amplitude) + RADIUS;
      const left = watch ? SUSPEND.x - swing : -0.40;
      const right = watch ? Math.max(rig.watch.position.x + 0.07, SUSPEND.x + swing) : 0.40;
      const pxPerMeter = Math.min(Math.max(40, bottom - top) / (high - low), Math.max(80, bounds.width - 64) / (right - left));
      const centerY = (high + low) / 2 - (innerHeight - top - bottom) / (2 * pxPerMeter);
      const center = point((left + right) / 2, centerY, 0.035);
      const dist = innerHeight / (2 * Math.tan(ctx.camera.fov * DEG / 2) * pxPerMeter) + 0.07;
      const dir = watch ? point(0, 0, 1) : point(-0.12, 0.18, 1).normalize();
      ctx.lookFrom(center.clone().addScaledVector(dir, dist).toArray(), center.toArray(), leave);
      shortOverview = !watch;
    }
    const layoutObserver = new ResizeObserver(fitLayout);
    function readLength() {
      if (view !== 'ruler') return;
      const value = rulerInput.valueAsNumber, correct = scaleValue(), k = readings.length;
      if (!Number.isFinite(value)) return say('اكتب أولاً عدد السنتيمترات الذي تراه.');
      if (Math.abs(value - correct) > 0.055) {
        if (k === 2 && Math.abs(value - readings[1]) < 0.07) return say('هذه تدريجة قمة الكرة، وينقصها نصف قطر. اقرأ المسطرة أفقياً عند أعرض موضع في الكرة.');
        return say(['انظر أفقياً إلى المسطرة عند الحافة السفلى للملقط حيث يخرج الخيط.', 'انظر أفقياً إلى المسطرة عند النقطة التي يلامس فيها الخيط قمة الكرة.', 'انظر أفقياً إلى المسطرة عند أعرض موضع في الكرة.'][k] + 'كل 10 أقسام صغيرة تساوي 1 سم.');
      }
      readings.push(value);
      work.textContent = 'نقطة التعليق ' + readings[0].toFixed(1) + ' cm' + (k > 0 ? '، قمة الكرة ' + readings[1].toFixed(1) + ' cm' : '') + '.';
      if (k < 2) { readView(); return; }
      const cord = readings[1] - readings[0], radius = value - readings[1];
      measured = (value - readings[0]) / 100;
      work.textContent = 'طول الخيط ' + cord.toFixed(1) + ' سم، ونصف قطر الكرة ' + radius.toFixed(1) + ' سم. طول النواس l = ' + cm(measured) + ' cm.';
      bar.done('length'); closeView();
      say('طول النواس الكامل يُقاس حتى مركز الكرة. اسحب الكرة بلطف وأفلتها لتهتز بزاوية صغيرة.', ball);
    }
    function tick(dt) {
      if (!running) return;
      const state = advancePendulum(angle, omega, length, dt);
      angle = state.angle; omega = state.omega; elapsed += dt;
      for (const cross of state.crossings) turns[cross.direction]++;
      rig.pose(length, angle);
      if (start) rig.display(elapsed - start.t, 'التوقيت جارٍ');
    }
    function press() {
      if (!running || bar.finished) return;
      if (view !== 'watch') { watchView(); guide(); return; }
      if (pending) { pending = null; timerForm.hidden = true; }
      const mark = timingMark(angle, omega, amplitude, turns);
      if (!start) {
        if (!mark.atCenter) return say('مركز الكرة لم يصل إلى الخط الأوسط الأحمر بعد. شغّل الساعة عندما يعبره.', caseFace);
        start = { ...mark, t: elapsed }; rig.display(0, 'التوقيت جارٍ'); guide(); return;
      }
      stopped = Number((elapsed - start.t).toFixed(2));
      const n = mark.ordinal - start.ordinal, same = mark.dir === start.dir;
      start = null; rig.display(stopped, 'توقفت الساعة');
      if (!same || !mark.atCenter) return say('موضع التشغيل والإيقاف أو اتجاههما مختلفان، فلم تُعَدّ في هذا المقطع اهتزازات كاملة. أعِد التوقيت عندما تعبر الكرة الخط بالاتجاه نفسه.', caseFace);
      if (n < 20) return say('عددت ' + n + ' مرات فقط. شغّل الساعة مرة أخرى وعُدّ 20 مرة، ليتوزع خطأ التشغيل والإيقاف على أدوار أكثر.', caseFace);
      if (amplitude > 5 * DEG) return say('زاوية الانحراف كبيرة، فعلاقة الزوايا الصغيرة ليست دقيقة. أعِد الكرة إلى الخط الأوسط، واسحبها قليلاً ثم قِس.', ball);
      pending = { n, t: stopped };
      count.value = time.value = ''; timerForm.hidden = false;
      if (ui.el.classList.contains('folded')) ui.fold(false); guide();
    }
    function record() {
      if (!pending) return;
      const n = count.valueAsNumber, t = time.valueAsNumber;
      if (n !== pending.n) return say('العدد لا يطابق عدد مرات العبور بالاتجاه نفسه. عند التشغيل يُحسب 0، ولا يُحسب 1 إلا بعد الذهاب إلى الجهة المقابلة والعودة. يمكنك إعادة القياس.', caseFace);
      if (t !== pending.t) return say('تحقق من شاشة الساعة المتوقفة، واقرأ معها المرتبتين بعد الفاصلة.');
      const row = { l: measured, n, t, ...pendulumEstimate(measured, t, n) };
      samples.push(row); points.push([row.l, row.period ** 2]); graph.draw();
      log.add([row.l.toFixed(3), String(n), t.toFixed(2), row.period.toFixed(3), row.gravity.toFixed(2)]);
      work.textContent = 'T = ' + t.toFixed(2) + ' ÷ ' + n + ' ≈ ' + row.period.toFixed(3) + ' s؛ g = 4π² × ' +
        row.l.toFixed(3) + ' / T² ≈ ' + row.gravity.toFixed(2) + ' m/s².';
      graph.el.hidden = false; pending = null; timerForm.hidden = true; closeView(); bar.done('time');
      if (samples.length === 3) {
        const mean = samples.reduce((sum, s) => sum + s.gravity, 0) / samples.length;
        average.textContent = 'المتوسط g = (' + samples.map(s => s.gravity.toFixed(2)).join(' + ') + ') / 3 ≈ ' + mean.toFixed(2) + ' m/s².';
        comparison.replaceChildren(
          h('div', {}, 'قيمة g في المحاكاة = ' + GRAVITY + ' m/s²، والفرق بينها وبين متوسط هذه الجولة نحو ' + Math.abs(mean - GRAVITY).toFixed(2) + ' m/s².'),
          h('div', {}, 'فكّر: كيف تؤثر قراءة طول النواس وتوقيت تشغيل الساعة وإيقافها في قيمة g المحسوبة؟'),
          h('div', {}, 'اختياري: ابحث عن تسارع الجاذبية في منطقتك، وقارنه بنتيجة قياسك.'));
        comparison.hidden = false;
        bar.done('repeat'); guide();
        comparison.scrollIntoView({ block: 'nearest' });
      } else say('رُسمت المجموعة ' + samples.length + ' على الخط البياني. قِس ثلاث مجموعات وخذ المتوسط. يمكنك إعادة تشغيل الساعة، أو إعادة الكرة إلى الخط الأوسط وسحب طرف الخيط لتغيير طول النواس.', ball);
    }
    const ready = () => !bar.finished && !returning && !adjusting;
    const hint = text => () => ui?.step === 1 ? text : '';
    const tip = ctx.tag('', 'pill').show(false);
    tip.el.style.transition = 'none';
    const canvas = document.getElementById('c');
    const hideTip = () => tip.show(false);
    canvas.addEventListener('pointerleave', hideTip);
    const pointer = draggable(group, [
      { obj: scale, plane: 'xy', offset: -0.012, enabled: () => ready() && !view && !running && measured === null,
        hint: () => ui?.step !== 1 ? '' : aligned ? 'انقر: اقترب لقراءة المسطرة' : 'اسحب يميناً: قرّب المسطرة من الخيط',
        onStart() { grabX = rig.ruler.position.x; },
        onDrag(p, from) { if (from && !aligned) rig.ruler.position.x = clamp(grabX + p.x - from.x, HOME - 0.09, ALIGNED); },
        onEnd(moved) {
          if (aligned || !moved) return;
          if (rig.ruler.position.x < ALIGNED - 0.006) {
            returning = { x: rig.ruler.position.x, t: 0 }; say('المسطرة ما زالت بعيدة عن الخيط. اسحبها إلى جانب الكرة ثم أفلتها.', scale);
          } else { aligned = true; rig.ruler.position.x = ALIGNED; readView(); }
        },
        onTap() { if (aligned) readView(); else guide(); } },
      { obj: ball, plane: 'xy', offset: SUSPEND.z, enabled: () => ready() && measured !== null && !pending && view !== 'ruler',
        hint: () => ui?.step !== 1 ? '' : running ? 'اسحب إلى الخط الأوسط: أوقف الكرة' : 'اسحب يميناً ويساراً: أبعِد الكرة',
        onStart() { catching = running; grabAngle = angle; running = false; omega = 0; start = null; rig.display(0, 'بانتظار التوقيت'); },
        onDrag(p, from) {
          if (!from) return;
          const x = clamp(length * Math.sin(grabAngle) + p.x - from.x, -0.16, 0.16);
          angle = catching && Math.abs(x) < 0.011 ? 0 : Math.asin(x / length);
          rig.pose(length, angle);
        },
        onEnd() {
          amplitude = Math.abs(angle); running = amplitude > 0.35 * DEG; turns = { 1: 0, '-1': 0 }; elapsed = 0;
          if (!running) {
            angle = 0; rig.pose(length, angle); closeView();
            return say('الكرة مستقرة. يمكنك سحب طرف الخيط للأعلى أو للأسفل لتغيير طول النواس، أو سحب الكرة بلطف والقياس مرة أخرى.', grip);
          }
          watchView(); guide();
          if (amplitude > 5 * DEG) say('زاوية الانحراف نحو ' + Math.round(amplitude / DEG) + '°، فتنحرف علاقة الزوايا الصغيرة. اسحب الكرة إلى الخط الأوسط، ثم أبعِدها بلطف إلى أقل من 5°.', ball);
        } },
      { obj: grip, plane: 'xy', offset: SUSPEND.z, enabled: () => ready() && !running && !view && !pending,
        hint: hint('اضغط لفتح الملقط، واسحب الخيط للأعلى أو للأسفل'),
        onStart() { grabLength = length; adjusting = true; rig.openClamp(true); say('الملقط مفتوح. اسحب طرف الخيط للأعلى أو للأسفل لتغيير طول النواس، ثم أفلِت ليُغلق.'); },
        onDrag(p, from) { if (from) { length = clamp(grabLength + p.y - from.y, 0.46, 0.83); rig.pose(length, 0); } },
        onEnd() {
          adjusting = false; rig.openClamp(false);
          if (Math.abs(length - grabLength) < 1e-6) { guide(); return; }
          readings = []; measured = null; work.textContent = ''; rig.display(0, 'بانتظار التوقيت');
          if (aligned) { readView(); say('أُغلق الملقط. اقرأ تدريجة نقطة التعليق من جديد، وقِس طول النواس لهذه المجموعة.'); } else guide();
        } },
    ], { tip, taps: [{ obj: caseFace, enabled: () => ready() && running && view !== 'ruler',
      hint: () => ui?.step !== 1 ? '' : !view ? 'انقر: اقترب من ساعة الإيقاف' : start ? 'انقر: أوقف الساعة' : 'انقر: شغّل الساعة', onTap: press }] });

    function reset() {
      adjusting = false; rig.openClamp(false); holding = layoutPending = false;
      qaClock = false; closeView(); aligned = running = false; returning = start = pending = measured = null;
      readings = []; samples.length = points.length = 0; length = 0.64;
      angle = omega = amplitude = elapsed = stopped = 0; turns = { 1: 0, '-1': 0 }; lastFrame = null;
      rig.ruler.position.set(HOME, SUSPEND.y + 0.035, -0.012);
      rig.pose(length, 0); rig.display(0, 'بانتظار التوقيت');
      work.textContent = average.textContent = ''; count.value = time.value = rulerInput.value = '';
      log.clear(); graph.draw(); graph.el.hidden = timerForm.hidden = comparison.hidden = true;
      bar.undo(...stages.map(s => s[0])); ui?.relock(); ui?.fold(false); guide();
    }
    // 质检把实验时钟停在穿越中线的那一帧，鼠标仍需按真实的表键。
    // 从起表到停表逐帧积分，与课堂里使用同一套过线计数和停表逻辑。
    let qaClock = false;
    function crossing(dir, n = 0) {
      return { name: 'انتظر أن تعبر الكرة الخط بالاتجاه نفسه ' + n + ' مرة', run() {
        if (!running) throw Error('الكرة لم تُفلت');
        qaClock = true;
        const threshold = start ? start.ordinal + n : turns[dir] + 1;
        for (let i = 0; i < 9000; i++) {
          const before = turns[dir];
          tick(1 / 120);
          if (turns[dir] > before && turns[dir] >= threshold) return;
        }
        throw Error('لم يُرصد العبور المتوقع');
      } };
    }
    function qaRead(k, wrong = false) {
      return { name: (wrong ? 'قراءة خاطئة' : 'تسجيل') + labels[k], run() {
        if (view !== 'ruler' || readings.length !== k) throw Error('موضع قراءة المسطرة غير صحيح');
        rulerInput.value = String(wrong ? readings[1] : Number(scaleValue().toFixed(1)));
        rulerForm.querySelector('button').click();
        if (wrong && (readings.length !== k || !document.querySelector('.lb-txt').textContent.includes('نصف قطر'))) throw Error('لم يُنبَّه إلى القراءة الخاطئة لقمة الكرة');
      } };
    }
    function trial(i) {
      return [
        qaRead(0), qaRead(1), ...(i === 0 ? [qaRead(2, true)] : []), qaRead(2),
        { name: 'سحب بلطف ثم إفلات', drag: ball, to: () => point(SUSPEND.x + 0.036, SUSPEND.y - length, SUSPEND.z) },
        crossing(1), { name: 'تشغيل الساعة عند العبور بالاتجاه نفسه', tap: caseFace },
        ...(i === 0 ? [crossing(1, 1), { name: 'إيقاف الساعة بعد مرة واحدة', tap: caseFace }, crossing(1), { name: 'إعادة تشغيل الساعة', tap: caseFace }] : []),
        crossing(1, 20), { name: 'إيقاف الساعة بعد اكتمال العدّ', tap: caseFace },
        ...(i === 0 ? [{ name: 'خطأ في نقل المراتب العشرية للساعة', run() {
          if (!pending) throw Error('الساعة لم تتوقف'); count.value = '20'; time.value = String(pending.t + 1);
          timerForm.querySelector('button').click(); if (samples.length || !pending) throw Error('دخلت القراءة الخاطئة في التسجيل');
        } }] : []),
        { name: 'سُجّل في المجموعة ' + (i + 1) + '', run() {
          if (pending?.n !== 20) throw Error('العدد غير مطابق');
          count.value = '20'; time.value = pending.t.toFixed(2); timerForm.querySelector('button').click();
          if (samples.length !== i + 1 || points.length !== i + 1) throw Error('التسجيل لم يُرسم على الخط البياني');
        } },
      ];
    }
    const qa = qaFlow(pointer, [
      { name: 'إفلات المسطرة قبل تقريبها', drag: scale, to: () => local(scale).add(point(0.022, 0, 0)) },
      { name: 'وضع المسطرة الشاقولية بجانب الخيط', drag: scale, to: () => local(scale).setX(ALIGNED) },
      ...trial(0),
      ...[0.50, 0.77].flatMap((len, i) => [
        { name: 'إعادة الكرة إلى الخط الأوسط', drag: ball, to: () => point(SUSPEND.x, SUSPEND.y - length, SUSPEND.z) },
        { name: 'سحب طرف الخيط لتغيير طول النواس', drag: grip, to: () => local(grip).add(point(0, len - length, 0)) },
        ...trial(i + 1),
      ]),
      { name: 'كشف الاستنتاج', run() {
        if (!bar.finished || samples.length !== 3 || !average.textContent.includes('m/s²')) throw Error('لم تكتمل المجموعات الثلاث');
        qaClock = false; ui.go(2); ui.el.querySelector('.flap-front').click();
      } },
    ]);
    for (const step of qa) {
      if (step.mouse?.kind !== 'drag') continue;
      step.run = () => {
        const item = pointer.items().find(d => d.obj === step.mouse.obj);
        const from = local(item.obj), to = step.mouse.to();
        item.onStart(from); item.onDrag(to, from); item.onEnd(true);
      };
    }
    reset();
    return {
      group: new ctx.THREE.Group().add(group), size: { w: 0.84, d: 0.43, h: 1.02 },
      view: { elev: 10, azim: -7, lookY: 0.50, margin: 1.13 }, toggles: ['steps'],
      reset,
      pointer: {
        items: () => pointer.items().filter(d => d.enabled()),
        down(ray, event) {
          const handled = pointer.down(ray, event);
          if (handled) { holding = true; if (ui?.step === 0) ui.go(1); }
          return handled;
        },
        move(ray, event) { tip.show(ui?.step === 1); return ui?.step === 1 && pointer.move(ray, event); },
        up(ray, event) {
          holding = false;
          const handled = pointer.up(ray, event);
          if (layoutPending) fitLayout();
          return handled;
        },
      },
      mount(panel) {
        ui = panel;
        layoutObserver.observe(stepBar); layoutObserver.observe(canvas);
        bar.attach({ need: () => ui.need(''), unlock() { ui.unlock(); ui.need(''); } });
        if (ui.el.querySelector('.page-crop')) ui.el.querySelector('.answer .formula').hidden = true;
        const source = ui.el.querySelector('.answer .src');
        source.style.paddingRight = '82px'; source.style.minHeight = '48px';
        ui.status('تجربة محاكاة · الخيط لا يكاد يستطيل، والكرة مصمتة.');
        ui.controls.append(rulerForm, timerForm);
        ui.data.append(work, data);
        ui.notes.append(resetButton);
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (returning) {
          returning.t = Math.min(1, returning.t + dt / 0.38);
          rig.ruler.position.x = HOME + (returning.x - HOME) * (1 - returning.t) ** 2;
          if (returning.t === 1) returning = null;
        }
        const now = performance.now();
        if (!qaClock && lastFrame !== null) tick(Math.min(0.25, (now - lastFrame) / 1000));
        lastFrame = now;
      },
      debug: { bar, qa },
      dispose() { layoutObserver.disconnect(); canvas.removeEventListener('pointerleave', hideTip); pointer.dispose(); rig.dispose(); bar.dispose(); },
    };
  },
};
