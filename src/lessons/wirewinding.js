import * as THREE from 'three';
import { windingRig, CLIP, AXIS, START, SPAN, RULE_W, RADIUS, GRIP_R } from './kit/windingRig.js';
import { advanceWinding, windingEdges, WIRE_MM, woundTurns, MAX_TURNS } from './kit/wireWinding.js';
import { draggable, clamp } from './kit/interact.js';
import { inviteRing } from './kit/invite.js';
import { show } from '../ui/prefs.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { h, table, buttons } from './kit/ui.js';

const alignZ = RADIUS + WIRE_MM / 1000 + RULE_W / 2;
const clip = new THREE.Vector3(...CLIP);
const free = new THREE.Vector3(0.001, clip.y, -0.026);
const rulerHome = new THREE.Vector3(-0.002, AXIS - 0.0009, 0.041);
const circumference = 2 * Math.PI * GRIP_R;
const mm = (v) => v.toFixed(1);
const readingTolerance = 0.15; // 两端各自允许的估读偏差，单位 mm。
const loose = (edges) => edges.widestGap > 0.001;

export default {
  id: 'wirewinding',
  fig: '',
  title: 'قياس قطر سلك رفيع بالمسطرة',
  stampText: 'تقدير',
  predict: {
    q: 'السلك أرفع من القسم الصغير لمسطرة الميليمتر. فكيف نقدّر قطره بالمسطرة نفسها؟',
    options: ['نلفّه لفات كثيرة متلاصقة، ونقيس العرض الكلي ثم نقسم على عدد اللفات', 'نقرأ فقط كم قسماً يشغل السلك الواحد', 'نُرخي اللفات، لنزيد العرض الكلي'],
    answer: 0,
    hint: 'فكّر: ما الأطوال التي يتضمنها العرض الكلي؟',
  },
  conclusion: {
    page: 70, rect: [210.51, 227.87, 525.75, 334.2],
    quote: 'إذا قسنا قطر سلك المقاومة d مباشرة بمسطرة أصغر تدريجاتها \u20661 mm\u2069 كان الخطأ كبيراً جداً. ولحل هذه المشكلة، يمكننا اعتماد طريقة التراكم، أي نأخذ قطعة جديدة من سلك المقاومة، ونلفّها لفاً متلاصقاً على جسم أسطواني، ونقيس العرض الكلي بمسطرة أصغر تدريجاتها \u20661 mm\u2069، ثم نقسم على عدد اللفات، فنحسّن بذلك دقة قياس قطر سلك المقاومة.',
    why: 'كلما ازداد عدد اللفات المتلاصقة، صغر نصيب كل لفة من خطأ القراءة نفسه. وترك فراغات بين اللفات يزيد العرض الكلي، لكن الفرق الصغير جداً قد يغطيه خطأ القراءة.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const rig = windingRig();
    const { group, end, knob, guide, scale } = rig;
    const parts = [], readings = [];
    const tip = free.clone(), rulerStart = rulerHome.clone();
    let attached = false, docked = false, near = false, gap = 0, returning = null;
    let needsRewind = false;
    let startGap, startTurns, ui, form, field, label, records, working, submitButton;
    const edges = () => windingEdges(parts);
    const ready = () => (edges()?.count || 0) >= 2;
    const render = () => rig.render(parts, attached, gap, tip);
    const rewindText = 'الفراغات زادت العرض الكلي، والفراغات الصغيرة قد لا تُقرأ. دحرج المقبض الخشبي إلى الخلف، لتفك اللفات المرخية.';
    const tightenText = 'ادفع حلقة توجيه السلك نحو اليسار حتى تلتصق، ثم دحرج المقبض الخشبي إلى الأمام، لتلف لفات أكثر.';
    const looseWireRemains = () => parts.some(p => p.pitch > WIRE_MM);
    const windText = 'دحرج المقبض الخشبي الأيمن إلى الأمام، لتلتصق عدة لفات من السلك في طبقة واحدة، فيتراكم قطر السلك الواحد إلى عرض كلي يمكن قراءته.';
    const dockText = 'اسحب حافة التدريج في المسطرة إلى مقدمة اللفات، وبعد أن تلاصقها اقرأ الطرفين من الأعلى مباشرة.';
    const countText = 'عدّ من اليسار إلى اليمين على امتداد الصف الملاصق لحافة المسطرة، وعدّ كل سلك مرة واحدة فقط.';
    const target = () => {
      if (returning || near || ui?.step !== 1 || bar.finished) return null;
      if (!attached) return end;
      if (needsRewind && !looseWireRemains() && gap) return guide;
      return ready() && !needsRewind ? rig.rulerGrip : knob;
    };
    const ring = inviteRing(group, { ground: 0.001 });
    const bar = lessonBar({
      ...ctx, back: leave,
      steps: [
        { id: 'clip', title: 'ثبّت طرف السلك', todo: 'اسحب طرف السلك المنفلت إلى المشبك على يسار الأسطوانة، ولا يمكن اللف إلا بعد تثبيته جيداً.', target },
        { id: 'wind', title: 'لُفّ طبقة واحدة', todo: windText, target },
        { id: 'read', title: 'قِس العرض الكلي', todo: dockText, target },
        { id: 'count', title: 'عدّ اللفات واحسب القطر', todo: countText, target },
      ],
    });
    function reset() {
      if (near) leave();
      attached = docked = near = needsRewind = false;
      gap = 0;
      returning = null;
      parts.length = readings.length = 0;
      tip.copy(free);
      scale.position.copy(rulerHome);
      records?.clear();
      if (form) {
        form.hidden = true;
        field.value = '';
        working.textContent = '';
      }
      bar.undo('clip', 'wind', 'read', 'count');
      bar.say(null);
      ui?.relock();
      render();
    }
    function leave() {
      ctx.back();
      near = false;
      rig.markRow(null);
      bar.near(false);
      form.hidden = true;
      if (docked && !bar.finished) bar.say('انقر على وجه المسطرة لتقترب، وتابع هذا القياس.');
    }
    function updateForm() {
      const side = ['الطرف الأيسر', 'الطرف الأيمن', 'عدد اللفات الكاملة'][readings.length];
      label.textContent = readings.length === 2 ? side : side + 'القراءة \u2066/ mm\u2069';
      submitButton.textContent = readings.length === 2 ? 'سجّل عدد اللفات' : 'سجّل القراءة';
      field.step = readings.length === 2 ? '1' : '0.1';
      field.value = '';
      form.hidden = false;
    }
    function inspect() {
      if (!docked || !ready() || bar.finished) return;
      const e = edges();
      near = true;
      rig.markRow(e);
      bar.near(true);
      ui.fold(false);
      const width = (e.right - e.left) / 1000;
      ctx.look([START + (e.left + e.right) / 2000, AXIS, alignZ - 0.006],
        [0, 1, 0.005], Math.max(0.056, (width + 0.018) * 1.55), leave);
      bar.say(readings.length === 2 ? countText : readText(readings.length === 1));
      updateForm();
    }
    function edgeReading(side) {
      return (START - scale.position.x + SPAN / 2) * 1000 + edges()[side];
    }
    function readText(right) {
      return 'جِد على امتداد حافة المسطرة اللفات الكاملة بين المثلثين الأزرقين، واقرأ الحافة الخارجية ' + (right ? 'اليمنى' : 'اليسرى') + '. كل قسم صغير \u20661 mm\u2069، ثم قدّر رقماً إضافياً.';
    }
    function submit() {
      if (!near || !docked || !ready() || bar.finished) return;
      const value = field.valueAsNumber;
      if (readings.length < 2) {
        const right = readings.length === 1;
        const diff = value - edgeReading(right ? 'right' : 'left');
        if (!Number.isFinite(value) || Math.abs(value * 10 - Math.round(value * 10)) > 1e-6)
          return bar.say('سجّل بالميليمتر، وقدّر حتى \u20660.1 mm\u2069.');
        if (Math.abs(diff) > readingTolerance) return bar.say((right ? 'الطرف الأيمن' : 'الطرف الأيسر') + ': القراءة ' + (diff > 0 ? 'أكبر من اللازم' : 'أصغر من اللازم') + '.' + readText(right));
        readings.push(value);
        if (right) {
          bar.done('read');
          working.textContent = widthFormula();
          bar.say('قُرئ الطرفان كلاهما.' + countText);
        } else {
          working.textContent = 'الطرف الأيسر ' + mm(value) + ' mm';
          bar.say(readText(true));
        }
        updateForm();
        return;
      }
      const e = edges();
      if (!Number.isInteger(value) || value < 1) return bar.say('يجب أن يكون عدد اللفات الكاملة عدداً صحيحاً موجباً.');
      if (value !== e.count) return bar.say((value > e.count ? 'عددت أكثر من اللازم.' : 'عددت أقل من اللازم.') + 'عدّ فقط أسلاك الصف الملاصق لحافة المسطرة، ولا تعدّ الفراغات أو طرف السلك البارز.');
      const width = readings[1] - readings[0];
      const isLoose = loose(e), diameter = (width / value).toFixed(2);
      // 两端的估读偏差叠加后，每圈仍可能相差至少一个估读位（0.1 mm）。
      const coarse = 2 * readingTolerance >= value / 10;
      records.add([readings.map(mm).join(' → '), String(value), diameter + (coarse ? ' (قياس تقريبي)' : ''), isLoose ? 'بفراغات' : 'متلاصق']);
      working.textContent = widthFormula() + '\n' + (isLoose ? 'حاصل القسمة مع الفراغات' : 'قطر السلك') + ' = ' + mm(width) + ' mm ÷ ' + value + ' ≈ ' + diameter + ' mm';
      if (coarse) working.textContent += '\nعدد اللفات قليل، فالقياس تقريبي فقط. يمكنك لف لفات أكثر ثم القياس.';
      leave();
      if (isLoose) {
        readings.length = 0;
        needsRewind = true;
        bar.undo('wind', 'read');
        bar.say(rewindText);
      } else {
        bar.done('count');
        bar.say(coarse ? 'سُجّلت نتيجة القياس التقريبي. يمكنك فتح نص الكتاب الأصلي، أو النقر على «أعِد كل شيء»، ولف لفات أكثر ثم القياس.' : 'اقسم العرض الكلي للفات المتلاصقة على عدد اللفات، لتحصل على قيمة تقديرية لقطر السلك. يمكنك فتح نص الكتاب الأصلي الآن.');
      }
    }
    function widthFormula() {
      return 'العرض الكلي = ' + mm(readings[1]) + ' − ' + mm(readings[0]) + ' = ' + mm(readings[1] - readings[0]) + ' mm';
    }
    function invalidate() {
      if (readings.length || needsRewind) {
        readings.length = 0;
        working.textContent = '';
        bar.undo('read');
      }
    }
    function afterRewind() {
      if (!needsRewind) return false;
      if (looseWireRemains()) bar.say(rewindText);
      else if (gap) bar.say(tightenText);
      else {
        needsRewind = false;
        return false;
      }
      return true;
    }
    function begin() { if (ui.step !== 1) ui.go(1); }
    const canWind = () => attached && !near && !returning && !bar.finished;
    const canMoveRuler = () => !near && !returning && ready() && !needsRewind && !bar.finished;
    const hint = (enabled, text) => () => ui?.step === 1 && enabled() ? text : '';
    const canClip = () => !attached && !returning;
    function springBack(obj, home) {
      returning = { obj, from: obj.position.clone(), home: home.clone(), time: 0 };
    }
    const hover = ctx.tag('', 'pill').loc(group, 0, -9, 0);
    const hideHint = () => hover.loc(group, 0, -9, 0);
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideHint);
    const pointer = draggable(group, [
      {
        obj: end, plane: 'xz', offset: clip.y, keepOffset: true, enabled: canClip,
        hint: hint(canClip, 'اسحب طرف السلك: أدخله في المشبك'), onStart: begin,
        onDrag(p) { tip.copy(p); render(); },
        onEnd(moved) {
          if (!moved) return;
          if (tip.distanceTo(clip) > 0.0045) {
            springBack(end, free);
            bar.say('لم يُثبَّت طرف السلك. وجّهه نحو المشبك الداكن على الأسطوانة ثم أفلت.');
          } else {
            attached = true;
            render();
            bar.done('clip');
            bar.say('ثُبّت طرف السلك جيداً.' + windText);
          }
        },
      },
      {
        obj: knob, plane: 'xz', offset: AXIS, enabled: canWind,
        hint: hint(canWind, 'دحرج المقبض الخشبي: لُفّ السلك أو فُكّه'),
        onStart() { begin(); startTurns = woundTurns(parts); },
        onDrag(p, start) {
          if (!start) return;
          const to = clamp(startTurns + (p.z - start.z) / circumference, 0, MAX_TURNS);
          if (Math.abs(to - woundTurns(parts)) < 1e-6) return;
          invalidate();
          advanceWinding(parts, to - woundTurns(parts), WIRE_MM + gap);
          render();
        },
        onEnd(moved) {
          if (!moved) return;
          const turns = woundTurns(parts), rest = Math.round(turns) - turns;
          if (Math.abs(rest) < 0.20) advanceWinding(parts, rest, WIRE_MM + gap);
          render();
          if (afterRewind()) return;
          if (!ready()) {
            bar.undo('wind');
            bar.say(turns < 1.8 ? windText : 'اللفة الأخيرة ينقصها جزء. دحرج المقبض الخشبي ببطء، ليعود الخط الفاتح إلى الأعلى.');
          } else {
            bar.done('wind');
            bar.say(docked ? 'لاصقت المسطرة اللفات، فانقر على وجه المسطرة لتقرأ.' : (loose(edges()) ? 'تُرى فراغات بين اللفات.' : 'ترتبت اللفات في طبقة واحدة متلاصقة.') + dockText);
          }
        },
      },
      {
        obj: guide, plane: 'xz', offset: clip.y, enabled: canWind,
        hint: hint(canWind, 'اسحب حلقة توجيه السلك أفقياً: اضبط المسافة بين اللفات'),
        onStart() { begin(); startGap = gap; },
        onDrag(p, start) {
          if (!start) return;
          const spacing = clamp(startGap + (p.x - start.x) / 0.006, 0, 1.2);
          gap = spacing < 0.04 ? 0 : spacing;
          render();
        },
        onEnd(moved) {
          if (!moved) return;
          const repairing = needsRewind;
          if (afterRewind()) return;
          if (repairing && ready()) {
            bar.done('wind');
            bar.say('لاصقت المسطرة اللفات، فانقر على وجه المسطرة لتقرأ.');
          } else if (repairing) bar.say(windText);
          else bar.say(gap ? 'انتقلت حلقة توجيه السلك نحو اليمين، فستبقى عند اللف فراغات بين اللفات.' : 'حلقة توجيه السلك ملاصقة، فستتلاصق اللفات التالية.');
        },
      },
      {
        obj: scale, plane: 'xz', offset: rulerHome.y, keepOffset: true, enabled: canMoveRuler,
        hint: () => ui?.step === 1 && canMoveRuler() ? (docked ? 'انقر على وجه المسطرة: اقترب لتقرأ' : 'اسحب المسطرة: قرّبها من اللفات') : '',
        onStart() { begin(); rulerStart.copy(scale.position); },
        onDrag(p) {
          scale.position.set(clamp(p.x, -0.005, 0.005), rulerHome.y, clamp(p.z, alignZ, 0.055));
        },
        onEnd(moved) {
          if (!moved) return;
          if (scale.position.z > alignZ + 0.0015) {
            springBack(scale, rulerStart);
            bar.say('حافة المسطرة ما زالت بعيدة عن اللفات، فألصقها بمقدمة اللفات ثم أفلت.');
          } else {
            if (!docked || Math.abs(scale.position.x - rulerStart.x) > 0.00001) invalidate();
            docked = true;
            scale.position.z = alignZ;
            inspect();
          }
        },
        onTap: inspect,
      },
    ], { tip: hover });

    reset();
    return {
      group: new THREE.Group().add(group), pointer, reset, toggles: ['steps'],
      size: { w: 0.15, h: 0.05, d: 0.12 },
      view: { azim: 0, elev: 48, lookY: 0.32, frameMargin: 1.1 },
      mount(panel) {
        ui = panel;
        bar.attach({ ...ui, need: () => {} });
        ui.el.querySelector('.answer').style.paddingBottom = '85px';
        ui.el.querySelector('.progress-need').hidden = true;
        ui.status('أداة القياس: مسطرة أصغر تدريجاتها \u20661 mm\u2069.');
        label = h('span');
        field = h('input', { type: 'number', inputmode: 'decimal', min: '0', step: '0.1',
          style: 'width:6em;font:inherit;color:inherit;padding:4px 6px' });
        submitButton = h('button', { type: 'submit', class: 'go', style: 'margin-top:6px' });
        form = h('form', { hidden: true, style: 'margin-bottom:12px', novalidate: true, onsubmit(event) { event.preventDefault(); submit(); } },
          h('label', { style: 'display:flex;align-items:center;gap:10px' }, label, field), submitButton);
        ui.controls.append(form);
        working = h('p', { class: 'status', style: 'white-space:pre-line', 'aria-live': 'polite' });
        records = table(['قراءتا الطرفين \u2066/ mm\u2069', 'عدد اللفات', 'العرض الكلي ÷ عدد اللفات \u2066/ mm\u2069', 'طريقة اللف']);
        ui.data.append(records.el, working);
        ui.data.after(buttons([{ text: 'أعِد كل شيء', ghost: true, onClick: reset }]).el);
      },
      update(dt) {
        bar.update(dt);
        ring.update(show.steps ? target() : null, dt);
        if (ui?.step !== 1) hideHint();
        if (!returning) return;
        const r = returning;
        const t = Math.min(1, (r.time += dt) / 0.4);
        r.obj.position.lerpVectors(r.from, r.home, t * (2 - t));
        if (t === 1) r.obj.position.copy(r.home);
        if (r.obj === end) { tip.copy(end.position); render(); }
        if (t === 1) returning = null;
      },
      debug: { bar, qa: makeFlow() },
      dispose() { canvas.removeEventListener('pointerleave', hideHint); ring.dispose(); rig.dispose(); pointer.dispose(); bar.dispose(); },
    };

    function makeFlow() {
      function check(ok, error) { if (!ok) throw new Error(error); }
      const drag = (name, obj, to) => qaFlow(pointer, [{ name, drag: obj, to }])[0];
      const rollEnd = new THREE.Vector3(0.056, AXIS, circumference * 1.5);
      function roll() {
        const q = drag('دحرج المقبض الخشبي', knob, rollEnd);
        q.run = () => {
          const d = pointer.items().find((item) => item.obj === knob);
          d.onStart(); d.onDrag(rollEnd, rollEnd.clone().setZ(0)); d.onEnd(true);
        };
        return q;
      }
      function enter(name, get, verify) {
        return { name, run() {
          check(near && !form.hidden, 'منطقة القراءة غير مفتوحة');
          field.value = String(get());
          submitButton.click();
          check(verify(), name + ': الاستجابة أو التسجيل خاطئ');
        } };
      }
      return [
        drag('تثبيت منحرف', end, free.clone().setX(0.015)),
        { name: 'تحقق من عودة طرف السلك', run() { check(!attached && tip.equals(free), 'لم يعد طرف السلك إلى مكانه'); } },
        drag('ثبّت طرف السلك', end, clip),
        ...Array.from({ length: 4 }, roll),
        { name: 'تحقق من اللفات الكاملة', run() { check(ready() && bar.has('wind'), 'لم يكتمل اللف المتلاصق'); } },
        drag('المسطرة غير ملاصقة', scale, rulerHome.clone().setZ(0.028)),
        drag('ألصق المسطرة وانظر عمودياً', scale, rulerHome.clone().setZ(alignZ)),
        enter('قراءة الطرف الأيسر أكبر', () => 80, () => !readings.length),
        enter('سجّل الطرف الأيسر', () => mm(edgeReading('left')), () => readings.length === 1),
        enter('قراءة الطرف الأيمن أصغر', () => 4, () => readings.length === 1),
        enter('سجّل الطرف الأيمن', () => mm(edgeReading('right')), () => bar.has('read')),
        enter('نسيان عدّ لفة', () => edges().count - 1, () => !bar.finished && !records.rows.length),
        enter('عدّ اللفات واحسب القطر', () => edges().count, () => bar.finished && records.rows.length === 1 && working.textContent.includes('قطر السلك')),
        { name: 'افتح نص الكتاب الأصلي', run() { ui.go(2); ui.el.querySelector('.flap-front').click(); check(ui.el.querySelector('.flap.open'), 'الاستنتاج غير مفتوح'); } },
      ];
    }
  },
};
