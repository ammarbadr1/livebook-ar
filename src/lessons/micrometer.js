// 必修第三册图 11.3-4、11.3-6。学生在同一把仪器上查零和测电阻丝。
import * as THREE from 'three';
import { paint } from '../live/ink.js';
import { h, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { lessonBar } from './kit/lessonbar.js';
import { sfx } from './kit/audio.js';
import { woodBlock } from './kit/props.js';
import { turnSpindle, micrometerReading, SCREW_PITCH } from './kit/micrometer.js';
import { micrometerTool, ANVIL_X, AXIS_Y, SCALE_ZERO } from './kit/micrometerTool.js';

const DIAMETER = 0.625;
const WIRE_X = ANVIL_X + DIAMETER / 2000, HOME_Z = -0.032, WIRE_HALF = 0.018;

export default {
  id: 'micrometer',
  fig: '',
  title: 'قياس قطر سلك مقاومة بالميكرومتر اللولبي',
  stampText: 'قياس',
  predict: {
    q: 'كيف نقيس قطر سلك مقاومة بالميكرومتر اللولبي؟ إذا ظهر عند حافة الأسطوانة الدوّارة خط نصف مليمتر، فأين نحسب هذا النصف مليمتر؟',
    options: ['نضيفه إلى قراءة التدريجة الثابتة', 'نقرأ المليمترات الصحيحة فقط', 'نضيفه إلى قراءة التدريجة الدوّارة'],
    answer: 0,
  },
  conclusion: {
    crops: [
      { page: 68, rect: [216.49, 675.89, 537.5, 761.66] },
      { page: 69, rect: [87.78, 54.73, 345.33, 98.5] },
    ],
    quote: 'عند القراءة نقرأ أولاً تدريجة الأسطوانة الثابتة B: نلاحظ أن خط نصف المليمتر على B قد ظهر، فقراءة B هي \u20666.5 mm\u2069؛ ثم نقرأ تدريجة الأسطوانة الدوّارة E، وكل قسم منها يقابل \u20660.01 mm\u2069، فقراءة E هي… \u206622.5 × 0.01 mm = 0.225 mm\u2069؛ وبجمع قراءتي B وE يكون الطول المقيس \u20666.725 mm\u2069.',
    why: 'كل قسم في الأسطوانة الدوّارة يقابل \u20660.01 mm\u2069، ويمكن التقدير حتى \u20660.001 mm\u2069. ويجب أن يُحسب أيضاً خط نصف المليمتر الظاهر. وعند الاقتراب من السلك نستعمل زر الضبط الدقيق، وانزلاق السقّاطة يدل على بلوغ ضغط القياس المناسب.',
    src: 'القياس والحركة · استخدام الميكرومتر اللولبي',
  },
  create(ctx) {
    const tool = micrometerTool({ textbookScale: true }), group = tool.group;
    const root = new THREE.Group();
    root.add(group);
    const vec = (x, y, z) => new THREE.Vector3(x, y, z);
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(DIAMETER / 2000, DIAMETER / 2000, WIRE_HALF * 2, 24), paint(0xb5623d));
    wire.geometry.rotateX(Math.PI / 2);
    group.add(wire);
    function pick(parent, width, height, depth, x = 0) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), new THREE.MeshBasicMaterial({ visible: false }));
      mesh.position.x = x;
      mesh.userData.pick = true;
      parent.add(mesh);
      return mesh;
    }
    const wirePick = pick(wire, 0.0034, 0.003, WIRE_HALF * 2);
    const finePick = pick(tool.ratchet, 0.008, 0.009, 0.009, 0.004);
    for (const [x, z, w, d, height] of [
      [-0.051, 0.009, 0.005, 0.010, AXIS_Y - 0.0045],
      [-0.012, 0.009, 0.007, 0.010, AXIS_Y - 0.0045],
    ]) {
      const foot = woodBlock(w, height, d);
      foot.position.set(x, height / 2, z);
      group.add(foot);
    }
    // 浅 V 槽支住圆丝，送入和退出时保持同一高度。
    const notch = new THREE.Shape(), valley = AXIS_Y - Math.SQRT2 * DIAMETER / 2000;
    const top = valley + 0.0009;
    for (const [i, [x, y]] of [[-0.0025, 0], [0.0025, 0], [0.0025, top],
      [0.0009, top], [0, valley], [-0.0009, top], [-0.0025, top]].entries()) {
      if (i === 0) notch.moveTo(x, y); else notch.lineTo(x, y);
    }
    const seatGeometry = new THREE.ExtrudeGeometry(notch, { depth: 0.005, bevelEnabled: false });
    for (const z of [-0.044, -0.020, 0.007]) {
      const seat = new THREE.Mesh(seatGeometry, paint(0xbb946b));
      seat.position.set(WIRE_X, 0, z);
      group.add(seat);
    }
    // 不对称的小柄显示锁紧方向，端轮上的一道深纹让棘轮空转也看得见。
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.0012, 0.0018), paint(0x454f50));
    lever.position.set(0.002, 0.002, 0);
    tool.screw.add(lever);
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.00038, 0.00055), paint(0x56554f));
    rib.position.set(0.004, 0.0041, 0);
    tool.ratchet.add(rib);

    let gap, ratchetTurns, inserted, zeroed, slipped, coarseContact, locked, near, returning, ui;
    let savedGap, savedTurns, formula = '';
    const minimum = () => inserted ? DIAMETER : 0;
    const openEnough = () => gap >= DIAMETER + 0.12;
    const checkedZero = 'عند إطباق سطحي القياس، تحقّق من أن الحافة اليسرى للأسطوانة الدوّارة تقابل تماماً خط الصفر في التدريجة الثابتة.';
    const backOff = 'دفع الزر الكبير المحورَ حتى لامس السلك. اسحب الزر الكبير نحو الأسفل لتبعده قليلاً، ثم أطبِق بلطف بزر الضبط الدقيق.';
    const openWire = 'اسحب الزر الكبير نحو الأسفل، لتفتح سطحي القياس وتترك فراغاً للسلك.';
    const feedWire = 'انفتح سطحا القياس. اسحب السلك على امتداد القاعدة الخشبية نحو الأمام، لتضعه بين سطحي القياس.';
    const fineTurn = 'اسحب زر الضبط الدقيق في أقصى اليمين نحو الأعلى، وتوقف عندما تسمع صوت «طق طق».';
    const approach = 'وُضع السلك. اسحب الزر الكبير نحو الأعلى، ليقترب المحور من السلك، ثم انتقل إلى زر الضبط الدقيق.';
    const readScales = 'اقرأ أولاً التدريجة الثابتة الظاهرة عند الحافة اليسرى للأسطوانة الدوّارة، ثم قدّر قراءة التدريجة الدوّارة على امتداد الخط الأفقي، واكتبهما في الدفتر.';
    // 两条引线的端点分别钉在固定零刻线和微分筒左缘的表面。
    function zeroLabel(text, y, radius) {
      const tag = ctx.tag('').loc(group, SCALE_ZERO, AXIS_Y + y, Math.sqrt(radius * radius - y * y)).show(false);
      const label = h('span', { style: 'display:flex;align-items:center;position:absolute;right:0;transform:translateY(-50%);font-size:15px' },
        h('span', { style: 'padding:4px 7px;background:#fffdf4;color:#263b44;border-radius:3px' }, text),
        h('span', { style: 'width:28px;border-top:2px solid #795735;transform:rotate(-12deg);transform-origin:right center' }));
      tag.el.append(label);
      return tag;
    }
    const zeroLabels = [zeroLabel('خط الصفر في التدريجة الثابتة B', -0.00134, 0.0044), zeroLabel('الحافة اليسرى للأسطوانة الدوّارة E', 0.0026, 0.00455)];
    const bar = lessonBar({ ...ctx, group, back: leave, steps: [
      { id: 'zero', title: 'أطبِق وتحقّق من الصفر', todo: 'اسحب زر الضبط الدقيق نحو الأعلى، لتطبق سطحي القياس بلطف، وتحقّق من انطباق خطي الصفر.', target },
      { id: 'place', title: 'ضع السلك', todo: openWire, target },
      { id: 'measure', title: 'أطبِق على السلك بلطف', todo: approach, target },
      { id: 'read', title: 'اقرأ التدريجتين', todo: readScales, target },
    ] });
    const mainField = field('التدريجة الثابتة B \u2066/ mm\u2069');
    const drumField = field('التدريجة الدوّارة E \u2066/\u2069 قسم');
    function field(label) {
      const input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': label,
        style: 'box-sizing:border-box;width:100%;margin-top:4px;padding:5px 8px;border:1px solid #8a8270;background:#fffdf6;color:#243743;font:16px/1.3 sans-serif' });
      return { input, el: h('label', { style: 'flex:1;min-width:0;font-size:14px' }, label, input) };
    }
    const form = h('form', { hidden: true, style: 'margin:0 0 14px', onsubmit(e) { e.preventDefault(); submit(); } },
      h('div', { style: 'display:flex;gap:10px;margin:8px 0' }, mainField.el, drumField.el),
      h('button', { class: 'go', type: 'submit' }, 'تحقق من القراءة'));
    const records = table(['التدريجة الثابتة \u2066/ mm\u2069', 'التدريجة الدوّارة / قسم', 'القطر \u2066/ mm\u2069']);
    function target() {
      if (near || returning || bar.finished) return null;
      if (locked && !slipped) return tool.screw;
      if (!zeroed) return tool.ratchet;
      if (!inserted) return openEnough() ? wire : tool.grip;
      if (coarseContact) return tool.grip;
      if (slipped) return tool.scale;
      return gap - DIAMETER > 0.18 ? tool.grip : tool.ratchet;
    }
    function guide() {
      if (near === 'zero') return bar.say(checkedZero);
      if (near === 'read') return bar.say(formula || readScales);
      if (formula) return bar.say(formula);
      if (locked && !slipped) return bar.say('المحور مقفل. انقر على ذراع القفل لترخيه، ثم أدر الزر.');
      if (!zeroed) return bar.say(null);
      if (!inserted) return bar.say(openEnough() ? feedWire : openWire);
      if (coarseContact) return bar.say(backOff);
      if (slipped) return bar.say('انزلقت السقّاطة، فأطبق سطحا القياس على السلك بلطف. انقر على التدريجة لتقترب وتقرأ.');
      bar.say(gap - DIAMETER > 0.18 ? approach : fineTurn);
    }
    function enter() { if (ui?.step === 0) ui.go(1); }
    function leave() {
      if (near) ctx.back();
      near = null;
      zeroLabels.forEach(label => label.show(false));
      form.hidden = true;
      bar.near(false);
      guide();
    }
    function inspect() {
      enter();
      if (!zeroed || !slipped) return guide();
      near = inserted ? 'read' : 'zero';
      zeroLabels.forEach(label => label.show(near === 'zero'));
      if (ui.el.classList.contains('folded')) ui.fold(false);
      form.hidden = near !== 'read' || !!formula;
      bar.near(true);
      ctx.look([SCALE_ZERO + gap / 1000 + 0.0013, AXIS_Y, 0.0045], [0, 0, 1], 0.032, leave);
      guide();
    }
    function submit() {
      if (form.hidden || near !== 'read' || !slipped) return;
      const parse = input => /^\d+(?:\.\d+)?$|^\.\d+$/.test(input.value.trim()) ? Number(input.value) : NaN;
      const coarse = parse(mainField.input), division = parse(drumField.input);
      const expected = micrometerReading(gap);
      const mainOK = coarse === expected.sleeve;
      const drumOK = Math.abs(division - expected.division) <= 0.101 && Math.abs(division * 10 - Math.round(division * 10)) < 1e-6;
      if (!Number.isFinite(coarse) || !Number.isFinite(division)) return bar.say('يجب أن تملأ الخانتين برقمين. في التدريجة الثابتة اكتب المليمترات، وفي الدوّارة اكتب عدد الأقسام.');
      if (!mainOK || !drumOK) {
        const main = mainOK ? 'قراءة التدريجة الثابتة صحيحة.' : 'انظر إلى التدريجة الثابتة مرة أخرى: خط نصف المليمتر الظاهر قرب خط الصفر يجب أن يُحسب أيضاً.';
        const drum = drumOK ? 'قراءة التدريجة الدوّارة صحيحة.' : 'انظر إلى التدريجة الدوّارة مرة أخرى: يقع الخط الأفقي بين القسمين 12 و13، فقدّر حتى عُشر القسم.';
        return bar.say(main + drum);
      }
      const value = coarse + division / 100;
      records.add([coarse.toFixed(1), division.toFixed(1), value.toFixed(3)]);
      formula = 'حُسب خط نصف المليمتر. القطر = ⁦' + coarse.toFixed(1) + ' mm + ' + division.toFixed(1) + ' × 0.01 mm = ' + value.toFixed(3) + ' mm\u2069.';
      form.hidden = true;
      bar.done('read');
      guide();
    }
    const hint = text => ui?.step === 1 && !near ? text : '';
    function roll(obj, fine, radius) {
      let tooth;
      return { obj, plane: 'xz', offset: AXIS_Y, enabled: () => !near && !returning,
        hint: () => hint(fine ? 'اسحب للأعلى وللأسفل: أدر زر الضبط الدقيق' : 'اسحب للأعلى وللأسفل: أدر الزر الكبير'),
        onStart() { enter(); savedGap = gap; savedTurns = ratchetTurns; tooth = undefined; },
        onDrag(p, from) {
          if (!from || locked) return;
          const turns = (p.z - from.z) / (2 * Math.PI * radius);
          const next = turnSpindle(savedGap, turns, minimum(), fine);
          if (inserted && next.gap === DIAMETER && !fine && turns < 0) coarseContact = true;
          if (next.gap > DIAMETER) coarseContact = false;
          if (next.gap !== gap || coarseContact) {
            if (slipped) {
              mainField.input.value = drumField.input.value = '';
              if (!bar.finished) bar.undo('measure');
            }
            slipped = false;
            formula = '';
          }
          gap = next.gap;
          ratchetTurns = savedTurns + (fine ? turns : (gap - savedGap) / SCREW_PITCH);
          tool.update(gap, ratchetTurns);
          // 越过棘齿才响，手停下来时微调旋钮也停。
          if (next.slipped && tooth !== Math.floor(ratchetTurns * 8)) {
            tooth = Math.floor(ratchetTurns * 8);
            sfx.clink({ freq: 1750, gain: 0.045 });
          }
          if (next.slipped && !slipped && !coarseContact) {
            slipped = true;
            if (inserted) bar.done('measure');
          }
          guide();
        },
        onEnd() {
          if (slipped && !zeroed) {
            zeroed = true;
            bar.done('zero');
            inspect();
          } else guide();
        },
      };
    }
    const wireDrag = {
      obj: wirePick, anchor: wire, keepOffset: true, plane: 'xz', offset: AXIS_Y,
      enabled: () => !near && !returning, hint: () => hint(inserted ? 'اسحب للخلف: أعِد السلك' : 'اسحب للأمام: أدخل السلك'),
      onStart: enter,
      onDrag(p) {
        if (inserted && gap <= DIAMETER) return;
        // 电阻丝沿木座上的同一条轴线送入。测面未张开，丝头会停在螺杆外壁。
        wire.position.z = clamp(p.z, HOME_Z - 0.004, !inserted && !openEnough() ? -WIRE_HALF - 0.0032 : 0.003);
      },
      onEnd(moved) {
        if (!moved) return;
        if (inserted && gap <= DIAMETER) return bar.say('السلك ما زال بين سطحي القياس. افتح السطحين أولاً ثم أخرجه.');
        let message;
        if (!inserted && !zeroed) message = 'قبل القياس أطبِق سطحي القياس فارغين، وتحقّق من الصفر.';
        else if (!inserted && !openEnough()) message = 'سطحا القياس يمنعان رأس السلك. افتحهما أكثر قليلاً ليمر السلك.';
        else if (Math.abs(wire.position.z) <= 0.004) {
          if (!inserted) {
            inserted = true; slipped = false;
            bar.done('place');
          }
        } else if (Math.abs(wire.position.z - HOME_Z) < 0.004) {
          if (inserted) {
            inserted = false; slipped = false;
            if (!bar.finished) bar.undo('place', 'measure');
          }
        } else message = 'السلك لم يصل إلى موضعه بعد، فعاد إلى مكانه عند الإفلات.';
        const to = inserted ? 0 : HOME_Z;
        if (wire.position.z !== to) returning = { from: wire.position.z, to, t: 0 };
        if (message) bar.say(message); else guide();
      },
    };
    const tip = ctx.tag('', 'pill').show(false);
    const canvas = document.getElementById('c');
    const hideTip = () => tip.show(false);
    canvas.addEventListener('pointerleave', hideTip);
    const desk = draggable(group, [roll(tool.grip, false, 0.0067), roll(finePick, true, 0.004), wireDrag], {
      tip,
      taps: [
        { obj: tool.screw, hint: () => hint(locked ? 'انقر: أرخِ المحور' : 'انقر: اقفل المحور'), onTap() {
          enter(); locked = !locked;
          tool.screw.rotation.y = locked ? 1.25 : 0;
          if (locked && slipped) bar.say('المحور مقفل، والتدريجة باقية في موضعها. انقر على التدريجة لتقترب.');
          else if (!locked) bar.say('أُرخي ذراع القفل، فصار الزر يدور.');
          else guide();
        } },
        ...[tool.scale, tool.sleevePick].map(obj => ({ obj, enabled: () => slipped, hint: () => slipped ? hint('انقر: اقترب من التدريجة') : '', onTap: inspect })),
      ],
    });
    function reset() {
      if (near) leave();
      gap = 0.20;
      ratchetTurns = gap / SCREW_PITCH;
      inserted = zeroed = slipped = coarseContact = locked = false;
      near = returning = null;
      formula = mainField.input.value = drumField.input.value = '';
      form.hidden = true;
      wire.position.set(WIRE_X, AXIS_Y, HOME_Z);
      tool.screw.rotation.y = 0;
      tool.update(gap, ratchetTurns);
      records.clear();
      bar.undo('zero', 'place', 'measure', 'read');
      ui?.relock();
      guide();
    }
    reset();
    const center = obj => group.worldToLocal(obj.getWorldPosition(new THREE.Vector3()));
    function rollStep(name, obj, distance) {
      const to = () => center(obj).add(vec(0, 0, distance));
      const step = qaFlow(desk, [{ name, drag: obj, to }])[0];
      step.run = () => {
        const d = desk.items().find(item => item.obj === obj);
        d.onStart(); d.onDrag(to(), center(obj)); d.onEnd();
      };
      return step;
    }
    function entry(name, fixed, dial, check) {
      return { name, run() {
        mainField.input.value = fixed; drumField.input.value = dial;
        form.querySelector('button').click();
        if (!check()) throw Error(name);
      } };
    }
    const qa = [
      rollStep('أطبِق وتحقّق من الصفر', finePick, -0.025),
      { name: 'بعد التحقق من الصفر عُد إلى المنظر الكامل', run() { if (near !== 'zero') throw Error('لم يظهر الصفر'); leave(); } },
      { name: 'إدخال السلك والسطحان مطبقان', drag: wirePick, to: vec(WIRE_X, AXIS_Y, 0) },
      rollStep('افتح سطحي القياس', tool.grip, 0.046),
      rollStep('تابع الفتح', tool.grip, 0.044),
      { name: 'ضع السلك', drag: wirePick, to: vec(WIRE_X, AXIS_Y, 0) },
      rollStep('قرّب الزر الكبير', tool.grip, -0.032),
      rollStep('الزر الكبير يدفع حتى السلك', tool.grip, -0.025),
      rollStep('تدوير إضافي دقيق في الموضع نفسه', finePick, -0.012),
      { name: 'بعد الضبط الخشن يجب الإبعاد', run() {
        inspect();
        if (gap !== DIAMETER || near || bar.current !== 'measure' || document.querySelector('.lb-txt').textContent !== backOff)
          throw Error('التدوير الدقيق الإضافي بعد ملامسة الضبط الخشن يبقى في خطوة الإطباق اللطيف، مع التنبيه إلى الإبعاد');
      } },
      rollStep('أبعد الزر الكبير قليلاً', tool.grip, 0.012),
      rollStep('اضبط بدقة حتى تنزلق السقّاطة', finePick, -0.025),
      { name: 'انقر على التدريجة واقرأ', tap: tool.scale },
      entry('نسيان نصف المليمتر', '0', '12.5', () => !bar.finished && document.querySelector('.lb-txt').textContent.includes('قراءة التدريجة الدوّارة صحيحة')),
      entry('قراءة خاطئة للتدريجة الدوّارة', '0.5', '13', () => !bar.finished && document.querySelector('.lb-txt').textContent.includes('قراءة التدريجة الثابتة صحيحة')),
      entry('سجّل قطر السلك', '0.5', '12.5', () => records.rows.length === 1 && records.rows[0][2] === '0.625'),
      { name: 'اكشف نص الكتاب', run() {
        if (!bar.finished) throw Error('القياس لم يكتمل');
        leave(); ui.go(2); ui.el.querySelector('.flap-front').click();
      } },
    ].map(step => step.mouse ? step : qaFlow(desk, [step])[0]);
    return {
      group: root, size: { w: 0.115, d: 0.095, h: 0.021 },
      view: { azim: -5, elev: 48, frameMargin: 0.94 }, toggles: ['steps'], reset, debug: { bar, qa },
      pointer: {
        items: () => near ? [] : desk.items(),
        down(ray, e) { return near ? true : desk.down(ray, e); },
        move(ray, e) {
          tip.show(ui?.step === 1 && !near);
          return near || desk.move(ray, e);
        },
        up: desk.up,
      },
      mount(panel) {
        ui = panel;
        bar.attach({ need: () => ui.need(''), unlock() { ui.unlock(); ui.need(''); } });
        ui.status('على اليسار التدريجة الثابتة B. وعلى اليمين التدريجة الدوّارة E، وفي دورتها الكاملة 50 قسماً، ويتقدم المحور في كل دورة \u20660.5 mm\u2069، فكل قسم يقابل \u20660.01 mm\u2069.');
        ui.controls.append(form);
        ui.data.append(records.el, h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        ui.el.querySelector('.answer').style.paddingBottom = '76px';
        ui.el.querySelector('.flap-front').addEventListener('click', () => {
          if (!records.rows.length) return;
          const verdict = ui.el.querySelector('.verdict'), guess = ui.prediction();
          const prefix = guess === null ? '' : 'توقّعك: «' + panel.el.querySelectorAll('.opt')[guess].textContent + '».';
          verdict.textContent = prefix + 'القطر المقروء فعلاً لهذا السلك \u2066' + records.rows[records.rows.length - 1][2] + ' mm\u2069. وفي الأسفل مثال القراءة من الكتاب.';
        });
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (!returning) return;
        returning.t = Math.min(1, returning.t + dt / 0.38);
        wire.position.z = returning.to + (returning.from - returning.to) * (1 - returning.t) ** 2;
        if (returning.t === 1) returning = null;
      },
      dispose() { canvas.removeEventListener('pointerleave', hideTip); desk.dispose(); bar.dispose(); tool.dispose(); },
    };
  },
};
