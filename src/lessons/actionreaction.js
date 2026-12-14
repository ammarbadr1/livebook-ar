import * as THREE from 'three';
import { actionReactionRig, REST, PER_N, MAX, AXIS_Z, RING_Y, COLORS } from './kit/actionReactionRig.js';
import { forcePlot } from './kit/actionReactionPlot.js';
import { labBase } from '../live/ink.js';
import { draggable, clamp } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, h, table } from './kit/ui.js';

const names = ['B', 'A'];
const homeX = (i) => i ? REST : -REST;
const rounded = (v) => (Math.round(v * 5) / 5).toFixed(1);
const goal = 'قارن قوتي الشد المؤثرتين في الخطافين في اللحظة نفسها.';
const tryIt = 'يمكنك الشد بسرعة أو ببطء: زوج القوتين بين الخطافين متساويتان شدةً ومتعاكستان جهةً في كل لحظة (وتُظهره مستشعرات القوة). أما مؤشر مقياس القوة النابضي فيُقرأ عند الشد البطيء أو عند التوقف.';
const pulled = 'الخطاف B يخضع لقوة شد F من A نحو اليمين، والخطاف A يخضع لقوة شد \u2066F′\u2069 من B نحو اليسار.';
const locked = 'عند نزع المسمار قبل قليل كان المقياسان ما زالا مشدودين، فبقي مسمار التثبيت في مكانه. بعد عودتهما إلى الصفر يمكنك تبديل الطرف.';

export default {
  id: 'actionreaction',
  fig: 'الصف التاسع · التجربة 4',
  title: 'الفعل ورد الفعل',
  stampText: 'تجربة',
  predict: {
    q: 'يتبارى رجل وطفل في ليّ الذراع، فيضغط الرجل يد الطفل على الطاولة بسهولة. هل القوتان اللتان يؤثر بهما كل منهما في الآخر متساويتان؟',
    options: ['قوة الرجل أكبر', 'القوتان متساويتان', 'قوة الطفل أكبر'],
    answer: 1,
  },
  conclusion: {
    page: 73, rect: [63.78, 384.77, 378.81, 448.2],
    quote: 'بيّن نيوتن أن قوتي الفعل ورد الفعل بين جسمين متساويتان دائماً شدةً، ومتعاكستان جهةً، ولهما حامل واحد. وهذا هو قانون نيوتن الثالث.',
    why: 'في ليّ الذراع أيضاً تتساوى القوتان اللتان يؤثر بهما الرجل والطفل كلٌّ في الآخر. إحدى القوتين تؤثر في يد الطفل، والأخرى في يد الرجل.',
    src: 'المنهاج: الصف التاسع · الميكانيك والطاقة · التجربة 4 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const plot = forcePlot(), rig = actionReactionRig(plot.texture);
    const root = new THREE.Group();
    const board = labBase(1.166, 0.504, 0.008);
    root.add(rig.group, board);
    const handles = names.map((_, i) => ({ x: homeX(i), z: AXIS_Z }));
    rig.arrows.forEach((arrow, i) => {
      const label = ctx.tag(i ? 'F′' : 'F').loc(arrow, 0.78, 0, 0);
      label.el.style.cssText = `font:italic bold clamp(14px,1.3vw,20px) Georgia,serif;color:${COLORS[i]};margin:-12px 0 0 ${i ? -6 : 6}px;text-shadow:0 0 3px white`;
    });
    const diagramLabel = ctx.tag('رسم توضيحي').loc(rig.arrows[0], 0, 0, 0);
    diagramLabel.el.style.cssText = 'font:12px/1.1 sans-serif;color:#49524b;margin-top:13px';
    const readings = rig.meters.map((m, i) => {
      const card = ctx.tag('', 'pill sticky');
      card.el.style.cssText = 'font:600 clamp(13px,1.3vw,21px)/1.2 Arial,sans-serif;color:' + COLORS[i] +
        ';background:#fffcf3;padding:4px 9px;border-radius:5px;border:1px solid currentColor;white-space:nowrap;font-variant-numeric:tabular-nums;pointer-events:none';
      return card.loc(m.body, 0.123, 0.010, i ? -0.076 : 0.076);
    });
    const narrow = matchMedia('(max-width: 760px)');
    const toolbar = document.getElementById('viewctl');
    const chart = plot.texture.canvas;
    chart.style.cssText = 'width:100%;height:auto;display:block;margin:6px 0;border:1px solid #9aa79a';
    chart.setAttribute('aria-label', 'تغيّر قوة الشد مع الزمن');
    function layout() {
      rig.monitor.visible = !narrow.matches;
      board.scale.z = narrow.matches ? 0.52 : 1;
      board.position.z = narrow.matches ? AXIS_Z : 0;
      chart.style.display = narrow.matches ? 'block' : 'none';
      plot.setCompact(narrow.matches);
    }
    layout();
    narrow.addListener(layout);
    const rows = table(['الجولة', 'الطرف المثبّت', 'A / N', 'B / N']);
    let fixed = 0, state, panel, feedback, held = false, peak = 0;
    let unloading = null, pinHeld = false, returnPin = null;
    const pinHome = () => new THREE.Vector3(homeX(fixed), 0.026, AXIS_Z);
    const say = (s) => { feedback.textContent = s; };
    const enter = () => { if (panel.step !== 1) panel.go(1); };
    function draw() {
      state = rig.draw(handles, fixed);
      readings[0].text('B　' + rounded(state.force) + ' N');
      readings[1].text('A　' + rounded(state.force) + ' N');
    }
    function moveFree(x) {
      const i = 1 - fixed, sign = i ? 1 : -1;
      handles[i].x = sign * (REST + clamp(sign * x - REST, 0, MAX * 2 * PER_N));
      draw();
      plot.sample(performance.now(), state);
    }
    const pulls = rig.meters.map((m, i) => ({
      obj: m.pick, plane: 'xz', offset: RING_Y, keepOffset: true, anchor: m.body,
      enabled: () => i !== fixed && !pinHeld && !returnPin,
      hint: () => i !== fixed && panel?.step === 1 ? 'اسحب حلقة الرفع: شُدّ نحو الخارج' : '',
      onStart() {
        enter();
        held = true; unloading = null; peak = state.force;
        plot.sample(performance.now(), state);
      },
      onDrag(p) {
        if (!held) return;
        moveFree(p.x);
        if (state.force > peak) peak = state.force;
        if (state.force >= 0.1 && feedback.textContent !== pulled) say(pulled);
      },
      onEnd() {
        if (!held) return;
        held = false;
        if (peak >= 0.1) {
          rows.add([String(rows.rows.length + 1), names[fixed], rounded(peak), rounded(peak)]);
          if (rows.rows.length === 1) { panel.unlock(); panel.need(''); }
          say('هذه المرة كانت القيمة العظمى لقوتي الشد في الخطافين كلتيهما نحو ' + rounded(peak) + ' N. بعد عودة المقياسين إلى الصفر يمكنك سحب مسمار التثبيت إلى الطرف الآخر.');
        }
        if (state.force > 1e-8)
          unloading = { x: handles[i].x, time: performance.now() };
      },
    }));
    const pinDrag = {
      obj: rig.pinPick, anchor: rig.pin, plane: 'xz', offset: 0.026, keepOffset: true,
      hint: () => panel?.step === 1 ? 'اسحب مسمار التثبيت: بدّل الطرف' : '',
      enabled: () => !returnPin,
      onStart() {
        enter();
        pinHeld = !held && !unloading && state.force < 1e-8;
        if (!pinHeld) say(locked);
      },
      onDrag(p) {
        if (pinHeld) {
          rig.pin.position.set(clamp(p.x, -0.57, 0.57), 0.026, clamp(p.z, -0.20, 0.19));
          rig.hand.visible = false;
          rig.pinShaft.position.y = 0.040;
        }
      },
      onEnd(moved) {
        if (!pinHeld) return;
        pinHeld = false;
        const p = rig.pin.position;
        const socket = handles.findIndex((h) => Math.hypot(p.x - h.x, p.z - h.z) < 0.048);
        if (moved && socket >= 0) {
          fixed = socket; draw();
          say(names[fixed] + ' مثبّت الآن، ويمكنك شد ' + names[1 - fixed] + '.');
        } else if (moved) say('مسمار التثبيت لم يكن مقابل حلقة الرفع، فعاد إلى ثقبه الأصلي.');
        if (moved) returnPin = { from: p.clone(), to: pinHome(), time: performance.now() };
      },
    };
    const pointer = draggable(rig.group, [...pulls, pinDrag], { tip: ctx.tag('', 'pill') });
    function reset() {
      fixed = 0; held = pinHeld = false; peak = 0; unloading = returnPin = null;
      handles.forEach((p, i) => { p.x = homeX(i); });
      rig.pin.position.copy(pinHome()); rig.pinShaft.position.y = 0; rig.hand.visible = true; draw();
      rows.clear(); plot.reset(); say(''); panel.relock();
    }
    draw();
    rig.pin.position.copy(pinHome());
    const target = (i, f = 0) => new THREE.Vector3(homeX(i) + (i ? 1 : -1) * f * 2 * PER_N, RING_Y, AXIS_Z);
    const check = (condition, message) => { if (!condition) throw new Error(message); };
    return {
      group: root, card: false, pointer, reset, toggles: [],
      size: { w: 1.10, d: 0.45, h: 0.28 },
      view: { elev: 45, azim: -3, frameMargin: 1.01 },
      mount(ui) {
        panel = ui;
        toolbar?.classList.add('actionreaction');
        ui.status(goal);
        feedback = h('p', { class: 'status', 'aria-live': 'polite' });
        ui.controls.append(h('div', {}, h('p', { class: 'note' }, tryIt), chart, feedback));
        ui.data.append(h('p', { class: 'note' }, 'القيمة العظمى لقوتي الشد في الخطافين في كل شدّة (تقريباً)'), rows.el,
          buttons([{ text: 'إعادة كل شيء', ghost: true, onClick: reset }]).el);
      },
      update() {
        const now = performance.now();
        if (unloading) {
          const u = Math.min(1, (now - unloading.time) / 450), home = homeX(1 - fixed);
          moveFree(home + (unloading.x - home) * (1 - u) * (1 - u));
          if (u === 1) unloading = null;
        } else if (held) plot.sample(now, state);
        if (returnPin) {
          const u = Math.min(1, (now - returnPin.time) / 350);
          const slide = Math.min(1, u / 0.7);
          rig.pin.position.lerpVectors(returnPin.from, returnPin.to, slide * slide * (3 - 2 * slide));
          rig.pinShaft.position.y = 0.040 * Math.min(1, (1 - u) / 0.3);
          if (u === 1) { returnPin = null; rig.hand.visible = true; }
        }
        plot.draw();
      },
      dispose() {
        toolbar?.classList.remove('actionreaction');
        narrow.removeListener(layout); pointer.dispose(); rig.dispose(); plot.texture.dispose();
      },
      debug: {
        get state() { return { fixed, force: state.force, peak, samples: plot.samples, rows: rows.rows }; },
        qa: qaFlow(pointer, [
          { name: 'تثبيت B وشد A', drag: pulls[1].obj, to: target(1, 2), wait: 0.6 },
          { name: 'زيادة قوة الشد', drag: pulls[1].obj, to: target(1, 4), wait: 0.6 },
          { name: 'تحقق من التسجيلين ومن إزالة الحمل', run() {
            check(rows.rows.length === 2 && state.force < 1e-8, 'لم يُسجَّل أو لم يُزَل الحمل');
            for (let k = 0; k < 2; k++) {
              const row = rows.rows[k];
              check(row[2] === row[3] && Math.abs(+row[2] - 2 * (k + 1)) <= 0.2, 'خطأ في قراءتي المقياسين');
            }
            check(plot.samples.some(s => s.b > 3.7) && plot.samples.every(s => s.a === -s.b), 'المنحني مفقود أو غير متناظر');
          } },
          { name: 'محاولة نزع المسمار أثناء الشد', run() {
            pulls[1].onStart(); pulls[1].onDrag(target(1, 2)); pulls[1].onEnd();
            pinDrag.onStart(); pinDrag.onDrag(target(1)); pinDrag.onEnd(true);
            check(fixed === 0 && feedback.textContent === locked && !pinHeld, 'تبديل الطرف تحت الحمل');
          }, wait: 0.6 },
          { name: 'سحب مسمار التثبيت إلى ما بين الحلقتين', drag: rig.pinPick, to: new THREE.Vector3(0, 0.026, 0.16), wait: 0.5 },
          { name: 'تحقق من عودة مسمار التثبيت إلى مكانه', run() { check(fixed === 0 && rig.pin.position.distanceTo(pinHome()) < 0.001, 'مسمار التثبيت لم يعد إلى مكانه'); } },
          { name: 'تثبيت الطرف A', drag: rig.pinPick, to: target(1), wait: 0.5 },
          { name: 'تثبيت A وشد B', drag: pulls[0].obj, to: target(0, 3), wait: 0.6 },
          { name: 'تحقق من القوى بعد تبديل الطرف', run() {
            const row = rows.rows[rows.rows.length - 1];
            check(fixed === 1 && row[1] === 'A' && row[2] === row[3] && Math.abs(+row[2] - 3) <= 0.2, 'القراءة غير مطابقة بعد تبديل الطرف');
            check(plot.samples.some(s => s.b > 2.7) && plot.samples.every(s => s.a === -s.b), 'الجهة خاطئة بعد تبديل الطرف');
          } },
        ]),
      },
    };
  },
};
