import * as THREE from 'three';
import { MutualInduction, couplingAtHeight } from './kit/mutualInduction.js';
import { mutualInductionRig, COIL_CENTER, INSERTED_BOTTOM, RAISED_BOTTOM } from './kit/mutualInductionRig.js';
import { draggable, clamp } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, h, table } from './kit/ui.js';

const goal = 'استقصِ في أي الشروط يتولد تيار متحرض في الوشيعة المغلقة B.';
const conditions = new Map([
  ['close', 'لحظة الإغلاق'], ['open', 'لحظة الفتح'],
  ['steady', 'مغلقة · ثبات'], ['fast', 'مغلقة · تحريك سريع للزالقة'],
]);
const conclusionQuote = 'تبيّن التجارب السابقة ووقائع أخرى أنه: عندما يتغير التدفق المغناطيسي عبر دارة ناقلة مغلقة، يتولد في الدارة الناقلة المغلقة تيار متحرض. وهذا هو شرط توليد التيار المتحرض.';
const scaleLimit = 0.7;
const limitText = 'وصل إلى الحد الأعلى للتدريج التوضيحي';
const retrySlide = 'اسحب على الجزء نفسه نحو جهة واحدة بانتظام، ثم قارن السرعة.';

// 在相等的路段上比较用时。让手在起点等多久、松手后等多久，都不算滑动时间。
function slideMotion(points, pressedAt) {
  const from = points[0].r, to = points.at(-1).r;
  const direction = Math.sign(to - from);
  let previous = points[0];
  for (const point of points.slice(1)) {
    if ((point.r - previous.r) * direction <= 0 || point.t - previous.t > 250) return {};
    previous = point;
  }
  const first = points[1], next = points[2];
  const firstDuration = next ? (next.t - first.t) * Math.abs((first.r - from) / (next.r - first.r)) : 16;
  const start = first.t - Math.min(first.t - pressedAt, 80, firstDuration);
  const duration = Math.max(1, points.at(-1).t - start);
  const rate = 1000 * Math.abs(to - from) / duration;
  // 分段插值抑制指针事件的时间抖动，同时识别短促快推接慢爬。
  const parts = Math.min(8, Math.max(2, Math.floor(Math.abs(to - from) / 3)));
  let segment = 1, last = start;
  for (let i = 1; i <= parts; i++) {
    const target = from + (to - from) * i / parts;
    while (segment < points.length - 1 && (points[segment].r - target) * direction < 0) segment++;
    const a = points[segment - 1], b = points[segment], t = segment === 1 ? start : a.t;
    const crossing = t + (b.t - t) * (target - a.r) / (b.r - a.r);
    const ratio = (crossing - last) * parts / duration;
    if (ratio < 0.4 || ratio > 2.2) return {};
    last = crossing;
  }
  return { speed: rate > 50 ? 'تحريك سريع' : 'تحريك بطيء', rate, comparable: points.length >= 3 };
}
const miss = 'الذراع الأفقية لم تصل إلى الطرف الآخر، فعادت الوشيعة على امتداد الساق إلى موضعها. اسحبها إلى أعلى الساق أو أسفلها ثم أفلت.';
const overlap = 'المؤشر ما زال يتأرجح، فتراكب انحرافا العمليتين. انتظر حتى يعود إلى الصفر ثم جرّب مرة واحدة منفصلة.';
const inference = 'في المرات التي انحرف فيها المؤشر، ما الصفة المشتركة للتدفق المغناطيسي عبر B؟';
const visibleAngle = 0.018;
const coilPoint = y => new THREE.Vector3(COIL_CENTER[0], y, COIL_CENTER[1]);

// 留下本轮实际画过的最大偏角，便于针回零后比较同一段路快移、慢移的结果。
function needleMark(angle) {
  const degrees = (angle * 180 / Math.PI).toFixed(1);
  const reading = Math.abs(angle) < visibleAngle ? 'غير واضح' : angle < 0 ? 'انحراف نحو اليسار' : 'انحراف نحو اليمين';
  return '<span style="white-space:nowrap"><svg width="30" height="22" viewBox="0 0 32 22" aria-hidden="true" style="vertical-align:middle">' +
    '<path d="M4 8 Q16 -2 28 8 M16 3v3" fill="none" stroke="#8b8577"/>' +
    '<path d="M16 20V4" fill="none" stroke="#bb4438" stroke-width="2" transform="rotate(' + degrees + ' 16 20)"/></svg>' + reading + '</span>';
}

export default {
  id: 'mutualinduction',
  fig: '',
  title: 'استقصاء شروط توليد التيار المتحرض',
  stampText: 'تجربة',
  predict: {
    q: 'الوشيعة A موصولة بالمولّد، والوشيعة B التي تحيط بها موصولة بمقياس التيار. إذا أغلقنا القاطعة، وأبقينا الوشيعتين والزالقة ثابتة، فكيف يتصرف المؤشر؟',
    options: ['ينحرف قليلاً، ثم يعود إلى الصفر', 'يبقى منحرفاً إلى جهة واحدة', 'لا ينحرف أبداً'],
    answer: 0,
  },
  conclusion: {
    page: 120, rect: [216.49, 182.07, 531.55, 245.23],
    quote: conclusionQuote,
    src: 'تجارب إضافية · الكهرباء والمغناطيسية',
  },
  create(ctx) {
    const rig = mutualInductionRig(), root = new THREE.Group();
    root.add(rig.group);
    const model = new MutualInduction({ meterOmega: 10, meterDamping: 1 });
    const maxLinkage = model.M * model.voltage / model.primaryR;
    const flux = () => model.M * model.observe().i1 / maxLinkage;
    const angle = () => clamp(model.observe().meter / 0.000044, -1, 1) * scaleLimit;
    const rows = table(['شروط العملية', 'خطوط الحقل في B', 'أكبر انحراف']);
    const sheet = rows.el.querySelector('table');
    sheet.style.cssText = 'width:100%;table-layout:fixed';
    rows.el.style.cssText = 'max-height:min(32vh,280px);overflow:auto';
    [...sheet.querySelectorAll('th')].forEach((th, i) => {
      th.style.cssText = 'position:sticky;top:0;background:#f6efdd;z-index:1;width:' + [43, 27, 30][i] + '%';
    });
    const instruction = h('p', { class: 'note' });
    const observed = new Set();
    const feedback = h('p', { class: 'status', 'aria-live': 'polite' });
    const writing = h('textarea', { rows: 2, 'aria-label': inference, style: 'width:100%;box-sizing:border-box;font:inherit' });
    const thinking = h('details', { class: 'how-to' }, h('summary', {}, 'اكتب تعميمي (اختياري)'), h('label', {}, inference, writing));
    const myWords = h('p', { class: 'why' });
    writing.addEventListener('input', () => {
      myWords.hidden = !writing.value.trim();
      myWords.textContent = 'تعميمي:' + writing.value.trim();
    });
    const fieldLabel = ctx.tag('التدفق المغناطيسي عبر B (عدد خطوط الحقل توضيحي)', 'pill').loc(rig.group, COIL_CENTER[0] + 0.087, 0.165, COIL_CENTER[1]);
    fieldLabel.el.style.color = '#126583';
    const switchLabel = ctx.tag('', 'pill').loc(rig.sw.group, 0, 0.002, 0.040);
    const records = [];
    let ui, historyCheck, hand, capture, returning, near = false, bottom = INSERTED_BOTTOM;
    let steadySince = 0, steadyRecorded = false, unlocked = false;

    function say(text) { feedback.textContent = text; }
    function enter() { if (ui.step !== 1) ui.go(1); }
    function draw() {
      const fraction = flux();
      rig.draw(model, fraction, angle());
      fieldLabel.show(!near && fraction > 0.002);
      switchLabel.text(model.closed ? 'القاطعة مغلقة' : 'القاطعة مفتوحة').show(!near);
    }
    function lift(y) {
      if (y === bottom) return;
      bottom = y;
      rig.lift(y);
      model.setCoupling(couplingAtHeight(y));
    }
    function guide() {
      if (unlocked) return 'ويمكنك أيضاً تحريك الزالقة على الجزء نفسه بسرعة ثم ببطء، أو سحب الذراع الأفقية للوشيعة A للأعلى وللأسفل، ومراقبة المؤشر.';
      if (near) return 'انقر على اللوحة لتعود إلى المنظر الكامل، وتابع العمل.';
      if (bottom !== INSERTED_BOTTOM) return 'اسحب الذراع الأفقية إلى الأسفل، لتعيد A داخل B.';
      if (capture) return 'ارصد هل ينحرف المؤشر، وأين يستقر في النهاية.';
      if (!model.closed) return observed.has('close') ? 'أغلق القاطعة من جديد، وانتظر حتى يعود المؤشر إلى الصفر.' : 'أغلق القاطعة، وارصد المؤشر لحظة الإغلاق.';
      if (!observed.has('steady')) return 'أبقِ القاطعة مغلقة، والوشيعتين والزالقة ساكنة، وارصد المؤشر.';
      if (!observed.has('open') || !observed.has('close')) return 'افتح القاطعة، وارصد المؤشر لحظة الفتح.';
      return 'أبقِ القاطعة مغلقة، وحرّك الزالقة بسرعة نحو جهة واحدة، وارصد المؤشر.';
    }
    function remember(kind, label, change, peak, still = false, slide = null, condition = null) {
      if (kind === 'steady' && records.some(r => r.label === label)) return;
      const limited = Math.abs(peak) >= scaleLimit;
      const reading = still ? 'لا ينحرف' : needleMark(peak) + (limited ? '<br>' + limitText : '');
      const cells = [label, change, reading];
      records.push({ kind, label, change, peak, slide, limited });
      if (condition && !(condition === 'fast' && observed.has('fast'))) {
        const index = [...conditions.keys()].indexOf(condition);
        rows.set(index, [conditions.get(condition), change, reading]);
        observed.add(condition);
        rows.el.scrollTop = 0;
      } else {
        rows.add(cells);
        rows.el.scrollTop = rows.el.scrollHeight;
      }
      if (!unlocked && observed.size === conditions.size) {
        unlocked = true;
        ui.unlock();
        ui.need('');
        thinking.hidden = false;
      }
    }
    function start(kind) {
      // 极短间隔的另一操作可以照做；仍在摆动的针不能当作新动作单独引起的偏转。
      if (capture && capture.age > 0.16) finish();
      capture = { kind, previous: flux(), up: false, down: false, age: 0, peak: 0,
        mixed: Math.abs(angle()) >= visibleAngle || !!capture, closed: model.closed,
        height: bottom, resistance: model.resistance };
      steadyRecorded = false;
      say('');
    }
    function sample(dt) {
      const c = capture;
      c.age += dt;
      const f = flux(), a = angle();
      if (Math.abs(a) > Math.abs(c.peak)) c.peak = a;
      if (!c.mixed && !c.seen && Math.abs(a) >= visibleAngle) {
        c.seen = true;
        say(a < 0 ? 'المؤشر ينحرف الآن نحو اليسار.' : 'المؤشر ينحرف الآن نحو اليمين.');
      }
      // 只在磁通累计变到可分辨时改变方向，避免把数值误差记为往返。
      if (Math.abs(f - c.previous) > 0.0001) {
        if (f > c.previous) c.up = true;
        else c.down = true;
        c.previous = f;
      }
    }
    function finish() {
      const c = capture;
      capture = null;
      if (c.mixed) { say(overlap); return; }
      const change = c.up && c.down ? 'ازدادت ونقصت' : c.up ? 'ازدادت' : c.down ? 'نقصت' : 'لم تتغير';
      let label, slide = null, samePath;
      if (c.kind === 'slide') {
        slide = { from: c.resistance, to: model.resistance, height: c.height, ...slideMotion(c.points, c.pressedAt) };
        label = (c.closed ? 'مغلقة' : 'مفتوحة') + '·' + (slide.speed || 'تحريك') + ' للزالقة';
        const tolerance = Math.min(1, Math.abs(slide.to - slide.from) * 0.03);
        if (c.closed && slide.comparable && Math.abs(c.peak) < scaleLimit && c.up !== c.down)
          samePath = records.slice().reverse().find(r => r.slide?.comparable && !r.limited &&
            r.slide.speed !== slide.speed && r.change === change && r.slide.height === c.height &&
            Math.max(r.slide.rate, slide.rate) > 1.5 * Math.min(r.slide.rate, slide.rate) &&
            Math.abs(r.slide.from - slide.from) < tolerance && Math.abs(r.slide.to - slide.to) < tolerance);
      } else if (c.kind === 'coil') {
        label = (c.closed ? 'مغذّاة' : 'مقطوعة') + '·' + (bottom < c.height ? 'إدخال A' : 'إخراج A');
      } else label = c.kind === 'close' ? 'لحظة الإغلاق' : 'لحظة الفتح';
      if (c.kind !== 'coil' && c.height === RAISED_BOTTOM) label += ' (A في الخارج)';
      const zero = change === 'لم تتغير' && Math.abs(c.peak) < visibleAngle;
      let condition = null;
      if (c.height === INSERTED_BOTTOM && Math.abs(c.peak) >= visibleAngle) {
        if (c.kind === 'open' || c.kind === 'close') condition = c.kind;
        if (c.closed && slide?.speed === 'تحريك سريع') condition = 'fast';
      }
      remember(c.kind, label, change, c.peak, zero, slide, condition);
      if (zero) say(model.closed ? 'عدد خطوط الحقل لم يتغير بوضوح، والمؤشر ما زال قرب الصفر.' : 'القاطعة مفتوحة، وخطوط الحقل عبر B لم تتغير، فبقي المؤشر عند الصفر.');
      else if (samePath) {
        const difference = Math.abs(c.peak) - Math.abs(samePath.peak);
        const comparison = Math.abs(difference) < visibleAngle ? 'أكبر انحراف في المرتين متقارب' :
          'أكبر انحراف هذه المرة (' + slide.speed + ') مقارنة بـ(' + samePath.slide.speed + '): ' + (difference > 0 ? 'أكبر' : 'أصغر');
        say('بالتحريك على الجزء نفسه نحو الجهة نفسها، ' + comparison + '.');
      }
      else if (Math.abs(c.peak) < visibleAngle) say('تغيّرت خطوط الحقل عبر B، لكن انحراف المؤشر هذه المرة صغير جداً، فلا يظهر بوضوح في المنظر الكامل.');
      else say('خطوط الحقل عبر B ' + (change === 'ازدادت ونقصت' ? 'ازدادت ونقصت بالتتابع' : change + '') + '، وأبعد انحراف للمؤشر كان ' +
        (c.peak < 0 ? 'نحو اليسار' : 'نحو اليمين') + '.');
      if (c.kind === 'open' && condition) say('لحظة الفتح انحرف المؤشر قليلاً نحو اليمين، ثم عاد إلى الصفر.');
      if (slide && Math.abs(c.peak) >= scaleLimit) say(feedback.textContent + 'المؤشر ' + limitText + '.');
      if (slide && !slide.speed) say(feedback.textContent + retrySlide);
      if (c.kind === 'close' && c.height === INSERTED_BOTTOM && Math.abs(c.peak) >= visibleAngle)
        ui.observePrediction('لحظة إغلاق القاطعة انحرف مؤشر B قليلاً.');
    }
    function toggle() {
      enter();
      start(model.closed ? 'open' : 'close');
      model.switch(!model.closed);
      draw();
    }
    const hint = text => ui?.step === 1 ? text : '';
    const coil = {
      obj: rig.coilPick, anchor: rig.inner.group, keepOffset: true, plane: 'xy', offset: COIL_CENTER[1] - 0.006,
      enabled: () => !returning && !near,
      hint: () => hint('اسحب للأعلى وللأسفل: أدخل A أو أخرجها'),
      onStart() { enter(); hand = { kind: 'coil', from: bottom, moved: false }; },
      onDrag(p) {
        const y = clamp(p.y, INSERTED_BOTTOM, RAISED_BOTTOM);
        if (!hand || Math.abs(y - bottom) < 1e-6) return;
        if (!hand.moved) { start('coil'); hand.moved = true; }
        lift(y);
      },
      onEnd(moved, zone) {
        if (hand?.moved && !zone) {
          returning = { from: bottom, to: hand.from, elapsed: 0 };
          capture = null;
          say(miss);
        }
        hand = null;
        steadySince = model.time;
      },
      dropzones: [
        { name: 'الطرف السفلي', position: coilPoint(INSERTED_BOTTOM), radius: 0.019, enabled: () => hand?.from === RAISED_BOTTOM },
        { name: 'الطرف العلوي', position: coilPoint(RAISED_BOTTOM), radius: 0.019, enabled: () => hand?.from === INSERTED_BOTTOM },
      ],
    };
    function beginSlide(now) {
      enter();
      hand = { kind: 'slide', moved: false, start: now };
    }
    function moveSlider(p, now) {
      if (!hand) return;
      const r = 100 * clamp((p.x - rig.rheostat.group.position.x) / rig.rheostat.L + 0.5, 0, 1);
      if (Math.abs(r - model.resistance) < 0.01) return;
      if (!hand.moved) {
        start('slide');
        hand.moved = true;
        capture.pressedAt = hand.start;
        capture.points = [{ r: model.resistance, t: now }];
      }
      capture.points.push({ r, t: now });
      model.setResistance(r);
      rig.rheostat.setPos(r / 100);
    }
    const slider = {
      obj: rig.sliderPick, anchor: rig.sliderPick, plane: 'xz', offset: 0.038, keepOffset: true, enabled: () => !near && !returning,
      hint: () => hint('اسحب يميناً ويساراً: حرّك الزالقة بسرعة أو ببطء'),
      onStart() { beginSlide(performance.now()); },
      onDrag(p) { moveSlider(p, performance.now()); },
      onEnd() { hand = null; steadySince = model.time; },
    };
    function leave() { near = false; ctx.back(); draw(); }
    function look() {
      enter();
      if (near) { leave(); return; }
      near = true;
      draw();
      ctx.look([0.185, 0.074, 0.052], [0, 0.18, 1], 0.36, leave);
    }
    const tip = ctx.tag('', 'pill');
    const hideTip = () => tip.loc(rig.group, 0, -9, 0).text('');
    const canvas = document.getElementById('c');
    hideTip();
    canvas.addEventListener('pointerleave', hideTip);
    const desk = draggable(rig.group, [coil, slider], {
      tip,
      taps: [
        { obj: rig.switchPick, enabled: () => !near && !returning, hint: () => hint(model.closed ? 'انقر: افتح القاطعة' : 'انقر: أغلق القاطعة'), onTap: toggle },
        { obj: rig.meterPick, hint: () => hint(near ? 'انقر: عُد إلى المنظر الكامل' : 'انقر: اقترب من المؤشر'), onTap: look },
      ],
    });
    function reset() {
      hideTip();
      desk.clearDropzones();
      hand = capture = returning = null;
      model.reset();
      bottom = INSERTED_BOTTOM;
      model.setCoupling(couplingAtHeight(bottom));
      rig.lift(bottom);
      steadySince = 0; steadyRecorded = unlocked = false;
      rows.clear(); records.length = 0; observed.clear();
      for (const label of conditions.values()) rows.add([label, 'بانتظار الرصد', '—'], { highlight: false });
      rows.el.scrollTop = 0;
      writing.value = ''; myWords.hidden = true; myWords.textContent = '';
      thinking.open = false; thinking.hidden = true;
      say('');
      if (near) leave();
      draw();
      if (ui) { ui.observePrediction(''); ui.relock(); ui.fold(false); ctx.reframe(); }
    }
    reset();
    function update(dt) {
      desk.update(dt);
      if (returning) {
        returning.elapsed += dt;
        const t = Math.min(1, returning.elapsed / 0.38);
        lift(t === 1 ? returning.to : returning.from + (returning.to - returning.from) * t * t * (3 - 2 * t));
        if (t === 1) { returning = null; steadySince = model.time; }
      }
      model.advance(dt);
      draw();
      if (capture) {
        sample(dt);
        if (!hand && capture.age >= 0.16 && Math.abs(angle()) < visibleAngle && Math.abs(model.observe().meterSpeed) < 0.000004) {
          finish();
          steadySince = model.time;
        }
      } else if (!hand && !returning && model.closed && !steadyRecorded && model.time - steadySince > 0.6 && Math.abs(angle()) < visibleAngle) {
        steadyRecorded = true;
        const lastAction = records[records.length - 1];
        const lastKind = lastAction && Math.abs(lastAction.peak) >= visibleAngle ? lastAction.kind : '';
        remember('steady', 'مغلقة · ثبات' + (bottom === RAISED_BOTTOM ? ' (A في الخارج)' : ''), 'لم تتغير', 0, true, null, bottom === INSERTED_BOTTOM ? 'steady' : null);
        if (records.some(r => r.kind === 'close' && r.label === 'لحظة الإغلاق') && bottom === INSERTED_BOTTOM)
          ui.observePrediction('انحرف المؤشر لحظة الإغلاق، وبعد الثبات عاد إلى الصفر.');
        if (lastKind === 'close' && feedback.textContent !== miss && feedback.textContent !== overlap) say('انحرف المؤشر قليلاً عند الإغلاق. والقاطعة ما زالت مغلقة، فاستقر عدد خطوط الحقل، وعاد المؤشر إلى الصفر.');
      }
      const next = guide();
      if (instruction.textContent !== next) instruction.textContent = next;
    }
    const check = (ok, message) => { if (!ok) throw new Error(message); };
    const gesture = step => qaFlow(desk, [{ ...step, wait: 0 }])[0];
    const dragCoil = (name, y) => gesture({ name, drag: coil.obj, to: coilPoint(y) });
    const tapSwitch = name => gesture({ name, tap: rig.switchPick });
    const sliderPoint = fraction => new THREE.Vector3(
      rig.rheostat.group.position.x + (fraction - 0.5) * rig.rheostat.L, 0.038, rig.rheostat.group.position.z);
    function dragSlider(name, fraction) {
      const step = gesture({ name, drag: slider.obj, to: sliderPoint(fraction) });
      // 脚本输入一段带时间戳的匀速轨迹，逐帧采样表针。真鼠标仍由 qa.mjs 拖动。
      step.run = () => {
        const from = model.resistance / 100, start = performance.now();
        beginSlide(start);
        for (let frame = 1; frame <= 12; frame++) {
          moveSlider(sliderPoint(from + (fraction - from) * frame / 12), start + frame * 1000 / 60);
          update(1 / 60);
        }
        slider.onEnd();
      };
      return step;
    }
    function afterMotion(name, verify) {
      return { name, wait: 0, run() {
        const settled = () => !returning && !hand && !capture && (!model.closed || steadyRecorded);
        for (let frame = 0; frame < 600 && !settled(); frame++) update(1 / 60);
        check(settled(), 'الأدوات لم تعُد أو لم ينتهِ رصد المؤشر');
        verify?.();
      } };
    }
    return {
      group: root, pointer: desk, reset, toggles: [],
      size: { w: 0.59, d: 0.42, h: 0.23 }, view: { elev: 30, azim: -3, frameMargin: 1.04 },
      mount(panel) {
        ui = panel;
        // 公共面板会在下一任务恢复旧印章。本轮的结论须以本轮四项记录为准。
        historyCheck = setTimeout(() => {
          if (!unlocked && ui.el.querySelector('.flap:not(.locked)')) ui.relock({ full: false });
        }, 0);
        ui.status(goal);
        ui.now.after(h('div', {}, instruction, feedback));
        ui.data.append(rows.el);
        ui.data.after(thinking, buttons([{ text: 'ابدأ من جديد', ghost: true, onClick: reset }]).el);
        ui.el.querySelector('.answer .src').before(myWords);
        ui.el.querySelector('.answer').style.paddingBottom = '68px';
        ui.observePrediction('');
      },
      update,
      dispose() { clearTimeout(historyCheck); canvas.removeEventListener('pointerleave', hideTip); desk.dispose(); rig.dispose(); },
      debug: {
        get state() { return { bottom, closed: model.closed, resistance: model.resistance, fraction: flux(), angle: angle(), records, near }; },
        qa: [
          dragCoil('سُحبت الذراع الأفقية إلى المنتصف فقط', 0.061),
          afterMotion('تحقق من العودة غير المكتملة', () => { check(bottom === INSERTED_BOTTOM && !records.length && feedback.textContent === miss, 'السحب القصير لم يعُد أو سُجّل خطأً'); }),
          dragSlider('حرّك الزالقة والقاطعة مفتوحة', 0.36),
          afterMotion('لا تيار متحرض في الدارة المفتوحة', () => { check(records.some(r => r.kind === 'slide' && r.change === 'لم تتغير' && Math.abs(r.peak) < visibleAngle), 'سجل الزالقة في الدارة المفتوحة غير مطابق'); }),
          tapSwitch('أغلق وانتظر عودة المؤشر إلى الصفر'),
          afterMotion('تحقق من الإغلاق والحالة المستقرة', () => {
            check(records.some(r => r.kind === 'close' && r.peak < -visibleAngle && r.change === 'ازدادت'), 'خطأ في انحراف الإغلاق');
            check(records.some(r => r.kind === 'steady') && !unlocked && ui.el.querySelector('.flap.locked') && flux() > 0, 'تنقص مقارنة التدفق الثابت');
          }),
          tapSwitch('افتح وارصد اللحظة'),
          afterMotion('بعد الفتح ما زال سجل التحريك السريع ناقصاً', () => { check(observed.has('open') && !unlocked, 'فُتح قبل التحريك السريع'); }),
          tapSwitch('أغلق القاطعة من جديد'),
          afterMotion('انتظر عودة المؤشر إلى الصفر بعد الإغلاق الجديد'),
          dragSlider('حرّك الزالقة نحو اليمين عند الإغلاق', 0.82),
          afterMotion('تحقق من رصد البنود الأربعة', () => { check(unlocked && observed.size === 4, 'بنود الكتاب الأربعة غير مكتملة'); }),
          dragSlider('حرّك الزالقة نحو اليسار عند الإغلاق', 0.20),
          afterMotion('انتظر عودة المؤشر إلى الصفر بعد تحريك الزالقة يساراً'),
          dragCoil('أخرج A من B', RAISED_BOTTOM),
          afterMotion('بعد إخراج A انتظر عودة المؤشر إلى الصفر'),
          dragCoil('أعِد A إلى B', INSERTED_BOTTOM),
          afterMotion('بعد إعادة A انتظر عودة المؤشر إلى الصفر'),
          tapSwitch('افتح القاطعة'),
          afterMotion('تحقق من جهة التغير في الشروط الثلاثة', () => {
            for (const [kind, sign] of [['slide', 1], ['slide', -1], ['coil', 1], ['coil', -1], ['open', 1]])
              check(records.some(r => r.kind === kind && sign * r.peak > visibleAngle && r.change === (sign > 0 ? 'نقصت' : 'ازدادت')), kind + ' جهة الانحراف لا توافق تغير التدفق');
            check(!model.closed && bottom === INSERTED_BOTTOM && Math.abs(flux()) < 0.0001, 'التدفق ليس صفراً بعد قطع التيار');
          }),
          { name: 'قارن بنص الكتاب', run() {
            ui.go(2);
            ui.el.querySelector('.flap-front').click();
            const answer = ui.el.querySelector('.flap.open .answer');
            check(answer?.querySelector('.page-crop') || answer?.querySelector('blockquote')?.textContent === conclusionQuote, 'لم يُكشف النص');
          } },
          { name: 'ابدأ من جديد', run() { reset(); check(ui.step === 0 && !records.length && !model.closed && bottom === INSERTED_BOTTOM && !unlocked, 'لم يعُد إلى الحالة الابتدائية'); } },
        ],
      },
    };
  },
};
