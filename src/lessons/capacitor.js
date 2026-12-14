// 必修三图 10.4-1。开关、两块仪表、笔记本始终观察同一只电容器。
import { capacitorRig } from './kit/capacitorRig.js';
import { observeCapacitor, SOURCE_VOLTS } from './kit/capacitor.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { buttons, chart, h, note, table } from './kit/ui.js';
import { drawSchematic } from './kit/circuit.js';
import { qaFlow } from './kit/chemlesson.js';

const chargeTask = 'حرّك المقبض الأسود إلى 1 لشحن المكثفة، وانظر إلى أي جهة ينحرف المؤشر، وانتظر حتى تستقر قراءة مقياس الفولت.';
const dischargeTask = 'استقر التوتر، وعاد مؤشر مقياس الأمبير إلى قرب خط الصفر. حرّكه إلى 2، لتتفرغ المكثفة عبر المقاومة.';
const complete = 'عند التفريغ انحرف المؤشر بالاتجاه المعاكس، ثم عاد إلى قرب خط الصفر؛ وانخفض التوتر أيضاً إلى الصفر. يمكنك كشف نص الكتاب.';

const wireTasks = [
  'أبقِ القاطعة في الوضع الأوسط. اسحب طرف السلك الخارج من القاطعة إلى المربط الأحمر لمقياس الأمبير.',
  'اسحب طرف السلك الخارج من القطب الموجب للمكثفة إلى المربط الأسود لمقياس الأمبير، ليصبح مقياس الأمبير على التسلسل في الدارة.',
  'اسحب طرف السلك الأحمر لمقياس الفولت الرقمي إلى القطب الموجب للمكثفة.',
  'اسحب طرف السلك الأسود لمقياس الفولت الرقمي إلى القطب السالب للمكثفة، ليصبح مقياس الفولت على التفرع بين اللبوسين.',
];
const colors = ['#69665e', '#ad4d30', '#226e83'];

function wiringDiagram() {
  const canvas = h('canvas', { width: 340, height: 135, role: 'img', 'aria-label': 'دارة شحن المكثفة وتفريغها',
    style: 'width:100%;height:auto' });
  const g = canvas.getContext('2d');
  g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, 340, 135);
  drawSchematic(g, {
    wires: [[[38, 110], [38, 20], [114, 20]], [[87, 110], [87, 43], [114, 43]],
      [[113, 31], [292, 31], [292, 110], [38, 110]], [[233, 31], [233, 63]], [[233, 72], [233, 110]],
      [[221, 63], [245, 63]], [[221, 72], [245, 72]]],
    parts: [{ type: 'battery', x: 38, y: 67, rot: 90 }, { type: 'ammeter', x: 180, y: 31 },
      { type: 'voltmeter', x: 292, y: 70, rot: 90 }, { type: 'resistor', x: 155, y: 110, label: 'R', ly: -12 },
      ...[[140, 31], [87, 110], [233, 31], [233, 110]].map(([x, y]) => ({ type: 'node', x, y }))],
  });
  g.fillStyle = '#1d2433'; g.font = '14px sans-serif';
  g.fillText('1', 106, 16); g.fillText('2', 106, 59); g.fillText('S', 134, 23);
  return canvas;
}

export default {
  id: 'capacitor',
  fig: '',
  title: 'رصد شحن المكثفة وتفريغها',
  stampText: 'رصد',
  predict: {
    q: 'كيف «تُملأ» المكثفة بالشحنات و«تُفرَّغ» منها؟ نصلها أولاً بـ 1 لنشحنها، ثم بـ 2 لنفرّغها، فكيف ينحرف مؤشر مقياس الأمبير نفسه؟',
    options: ['ينحرف أولاً إلى جهة، وعند التفريغ إلى الجهة الأخرى', 'ينحرف في المرتين إلى الجهة نفسها', 'يشير إلى الصفر دائماً عند التفريغ'],
    answer: 0,
    hint: 'قارن جهة التيار في مقياس الأمبير نفسه.',
  },
  conclusion: {
    crops: [
      { page: 42, rect: [216.38, 695.23, 537.38, 759.22] },
      { page: 43, rect: [63.79, 54.2, 384.89, 161.5] },
    ],
    quote: 'بازدياد فرق الكمون بين اللبوسين، يتناقص تيار الشحن تدريجياً حتى يصبح صفراً، وعندئذ يحمل اللبوسان شحنتين متساويتين ومتعاكستين. وحتى إذا فصلنا المولّد، تبقى الشحنات على اللبوسين محفوظة في المكثفة بسبب تجاذبها. … نصل القاطعة S بـ 2، فتتفرغ المكثفة في المقاومة R. ومن مقياس الأمبير نعرف أن تيار التفريغ يسري من اللبوس الموجب عبر المقاومة R إلى اللبوس السالب، فتتعادل الشحنات الموجبة والسالبة. وعندئذ تنقص شحنة اللبوسين، وينقص فرق الكمون، وينقص تيار التفريغ أيضاً، حتى يصبح فرق الكمون بين اللبوسين وتيار التفريغ كلاهما صفراً.',
    why: 'عند الشحن يتراكم على اللبوسين شحنتان متساويتان ومتعاكستان، فيرتفع التوتر وتتناقص شدة التيار تدريجياً. وبعد فتح القاطعة تبقى الشحنات مؤقتاً. وعند وصل دارة التفريغ تتفرغ المكثفة عبر المقاومة، فينخفض التوتر وتقترب شدة التيار تدريجياً من الصفر.',
    src: 'الكهرباء · شحن المكثفة وتفريغها',
  },
  create(ctx) {
    const rig = capacitorRig(), { group, pivot, radius, throwAngle } = rig;
    // qaFlow 的鼠标终点与拖动平面都使用装置的局部坐标。
    const root = new ctx.THREE.Group();
    root.add(group);
    let ui, graph, records, plates, form, input, reading, near = false;
    let angle = 0, contact = 0, voltage = 0, current = 0, elapsed = 0, startV = 0;
    let held = false, origin = 0, releaseSlot = null, returning = null, trace = null;
    const segments = [];
    let clock = 0, resumeNotes, diagram, movingLead = null, retract = null;
    const nextLead = () => rig.leads.findIndex(lead => !lead.connected);
    const atAngle = q => rig.neutral.clone().setX(pivot.x + radius * Math.sin(q)).setZ(pivot.z - radius * Math.cos(q));
    const slotAngle = slot => slot === 1 ? -throwAngle : slot === 2 ? throwAngle : 0;
    const stable = () => contact === 0 || Math.abs(voltage - (contact === 1 ? SOURCE_VOLTS : 0)) < 0.005;
    const target = () => near || held || (contact && !stable()) ? null : rig.handle;
    const bar = lessonBar({ ...ctx, group, back: leave, steps: [
      { id: 'wire', title: 'صِل بحسب المخطط', todo: wireTasks[0],
        target: () => movingLead || retract ? null : rig.leads[nextLead()]?.tip },
      { id: 'charge', title: 'صِل بـ 1 للشحن', todo: chargeTask, target },
      { id: 'discharge', title: 'صِل بـ 2 للتفريغ', todo: dischargeTask, target },
    ] });

    function guide() {
      if (!bar.has('wire')) { bar.say(wireTasks[nextLead()]); return; }
      if (near) {
        bar.say('على اليسار انظر إلى خط الصفر في مقياس الأمبير وإلى المؤشر، وعلى اليمين اقرأ التوتر بين اللبوسين. عُد إلى المنظر الكامل لتحرّك القاطعة مرة أخرى.');
        return;
      }
      if (contact === 0) {
        if (voltage >= 0.005) {
          bar.say('الشفرة مفصولة، والتيار صفر، والتوتر باقٍ على قيمته.' + (bar.has('charge') ? 'حرّكها إلى 2 وانظر إلى التفريغ.' : 'أعِدها إلى 1 لتتابع الشحن.'));
        } else bar.say(bar.finished ? 'اقترب التيار والتوتر كلاهما من الصفر، فيمكنك الشحن مرة أخرى.' : chargeTask);
      } else if (contact === 1) {
        bar.say(stable() ? dischargeTask : 'يسري التيار من القطب الموجب للمولّد إلى اللبوس الموجب، فينحرف المؤشر نحو اليمين ثم يعود. أبقِها على 1، وانظر كيف يرتفع التوتر حتى يستقر.');
      } else if (startV < 0.005) {
        bar.say('المقياسان يشيران إلى الصفر، فلا يوجد تيار تفريغ يمكن رصده. حرّكها إلى 1 لتشحن أولاً.');
      } else if (!bar.has('charge')) {
        bar.say('وصلتها بـ 2 قبل أن تكتمل الشحنة، فانخفض التوتر من قيمته السابقة. أعِدها إلى 1، وانتظر حتى يستقر التوتر.');
      } else {
        bar.say(stable() ? complete : 'انحرف المؤشر نحو اليسار؛ فالتيار يسري من اللبوس الموجب عبر المقاومة إلى اللبوس السالب. أبقِها على 2، وانظر كيف ينخفض التيار والتوتر إلى الصفر.');
      }
    }
    function readForm() {
      if (!form) return;
      form.hidden = !near || !stable();
    }
    function clearReading() {
      if (!reading) return;
      input.value = '';
      reading.textContent = '';
    }
    function connect(next) {
      if (next === contact) return;
      if (trace) trace.points.push([clock, current * 1000]);
      contact = next; elapsed = 0; startV = voltage;
      current = observeCapacitor(startV, contact, 0).current;
      if (trace || current !== 0) {
        if (next === 1 && startV >= 0.005) {
          resumeNotes.append(h('div', {}, `متابعة الشحن عند \u2066${clock.toFixed(1)} s\u2069، والتوتر الابتدائي \u2066${startV.toFixed(2)} V\u2069.`));
        }
        trace = { slot: next, points: [[clock, current * 1000]], color: colors[next], dash: next === 0, width: 5 };
        segments.push(trace);
        graph.draw();
      }
      rig.draw(voltage, current);
      clearReading(); readForm(); guide();
    }
    function setAngle(q) {
      angle = q;
      rig.setAngle(q);
      connect(q <= -throwAngle + 0.045 ? 1 : q >= throwAngle - 0.045 ? 2 : 0);
    }
    function inspect() {
      if (near) return;
      near = true;
      ctx.look([innerWidth <= 760 ? 0.147 : 0.133, 0.024, -0.085], [0, 1, 0.18], 0.405, leave);
      bar.near(true); readForm(); guide();
    }
    function leave() {
      if (near) ctx.back();
      near = false;
      bar.near(false); clearReading(); readForm(); guide();
    }
    function record(readVoltage = '—') {
      const slot = ['الوضع الأوسط مفصول', 'موصولة بـ 1 للشحن', 'موصولة بـ 2 للتفريغ'][contact];
      const trend = ['يبقى على قيمته', 'يرتفع ثم يستقر', 'ينخفض إلى الصفر'][contact];
      const cells = [slot, Math.abs(startV - voltage) < 0.005 && contact ? 'القراءة مستقرة' : trend, readVoltage];
      const index = records.rows.findIndex(row => row[0] === slot);
      if (index < 0) records.add(cells);
      else records.set(index, cells);
      records.el.hidden = false;
    }
    function checkReading(event) {
      event.preventDefault();
      if (!near || !stable()) return;
      const value = Number(input.value), shown = Number(voltage.toFixed(2));
      if (!input.value.trim() || !Number.isFinite(value)) reading.textContent = 'اكتب القراءة الظاهرة على مقياس الفولت الرقمي.';
      else if (Math.abs(value - shown) > 0.00001)
        reading.textContent = 'قراءتك ' + (value > shown ? 'أكبر من الصحيح' : 'أصغر من الصحيح') + '. انظر جيداً إلى الفاصلة العشرية والرقمين بعدها في مقياس الفولت على اليمين.';
      else {
        reading.textContent = 'قراءتك صحيحة، يعرض مقياس الفولت ⁦' + shown.toFixed(2) + ' V\u2069.';
        record(shown.toFixed(2));
      }
    }
    // 拖动平面贴着台面。越靠近接线柱，线头沿同一视线抬到柱顶。
    function onPlane(point, y) {
      const eye = group.worldToLocal(ctx.camera.getWorldPosition(new ctx.THREE.Vector3()));
      return eye.lerp(point, (y - eye.y) / (point.y - eye.y));
    }
    const wireDrags = rig.leads.map(lead => ({
      obj: lead.tip, plane: 'xz', offset: lead.home.y, keepOffset: true,
      enabled: () => !lead.connected && !retract && !near,
      hint: 'اسحب طرف السلك إلى المربط',
      onStart() { movingLead = lead; },
      onDrag(p) {
        const distance = p.distanceTo(onPlane(lead.socket, lead.home.y));
        const lift = clamp(1 - distance / 0.025, 0, 1);
        lead.place(onPlane(p, lead.home.y + lift * (lead.socket.y - lead.home.y)));
      },
      onEnd(moved) {
        movingLead = null;
        if (!moved) return;
        if (lead.tip.position.distanceTo(lead.socket) > 0.011) {
          retract = { lead, from: lead.tip.position.clone(), t: 0 };
          bar.say('طرف السلك لم يوصل جيداً؛ قارن بالمخطط وحاول مرة أخرى.');
          return;
        }
        lead.connected = true;
        lead.place(lead.socket); lead.tip.visible = false;
        if (nextLead() < 0) { bar.done('wire'); diagram.hidden = true; }
        guide();
      },
    }));
    const desk = draggable(group, [...wireDrags, {
      obj: rig.grip, anchor: rig.grip, keepOffset: true, plane: 'xz', offset: rig.neutral.y,
      hint: 'حرّك يميناً ويساراً: بدّل نقطة التماس', enabled: () => bar.has('wire') && !near && !returning,
      onStart() { held = true; origin = contact; releaseSlot = origin; },
      onDrag(p) {
        const raw = Math.atan2(p.x - pivot.x, pivot.z - p.z);
        setAngle(clamp(raw, -throwAngle, throwAngle));
        releaseSlot = contact || (Math.abs(angle) < 0.16 ? 0 : null);
      },
      onEnd(moved) {
        held = false;
        if (!moved) return;
        const slot = releaseSlot == null ? origin : releaseSlot;
        if (releaseSlot == null) {
          returning = { from: angle, slot, t: 0 };
          bar.say('الشفرة لم تستقر على نقطة تماس أو في الوسط، فعادت إلى موضعها عند الإفلات.');
        } else {
          setAngle(slotAngle(slot)); guide();
        }
      },
    }], { taps: [rig.dial, rig.screen].map(obj => ({
      obj, enabled: () => bar.has('wire') && !near, hint: 'انقر: اقترب من المقياسين', onTap: inspect,
    })) });
    const tip = ctx.tag('', 'pill');
    tip.show(false);
    const hideTip = () => tip.show(false);
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    // 两极板同时增减一对符号。符号数量表示相对电荷量，部分显现的符号使变化连续。
    function drawPlates() {
      const ratio = Math.round(voltage / SOURCE_VOLTS * 120) / 120;
      if (plates.dataset.level === String(ratio)) return;
      plates.dataset.level = String(ratio);
      const c = plates.getContext('2d');
      c.clearRect(0, 0, 300, 55);
      c.font = '14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (const [y, positive] of [[14, true], [40, false]]) {
        c.fillStyle = '#454b49'; c.fillText(positive ? 'اللبوس الموجب' : 'اللبوس السالب', 28, y);
        c.fillStyle = '#e9e6dc'; c.fillRect(58, y - 10, 236, 20);
        c.fillStyle = '#817e72'; c.fillRect(58, y + (positive ? 10 : -11), 236, 1);
        c.fillStyle = '#324442';
        for (let i = 0; i < 10; i++) {
          c.globalAlpha = clamp(ratio * 10 - i, 0, 1);
          const x = 70 + ((i * 7 + 4) % 10) * 23.5;
          c.fillRect(x - 4.5, y - 0.9, 9, 1.8);
          if (positive) c.fillRect(x - 0.9, y - 4.5, 1.8, 9);
        }
        c.globalAlpha = 1;
      }
    }
    function reset() {
      if (near) leave();
      returning = trace = null; held = false;
      elapsed = startV = current = contact = voltage = 0;
      clock = 0; segments.length = 0; graph.x.max = 16;
      resumeNotes.replaceChildren();
      retract = movingLead = null;
      for (const lead of rig.leads) {
        lead.connected = false; lead.tip.visible = true; lead.place(lead.home);
      }
      diagram.hidden = false;
      records.clear(); records.el.hidden = true;
      setAngle(0); rig.draw(0, 0); drawPlates(); graph.draw(); hideTip(); clearReading(); readForm();
      bar.undo('wire', 'charge', 'discharge'); ui.relock(); ctx.reframe(); guide();
    }
    const qa = qaFlow(desk, [
      { name: 'يعود طرف السلك بعد وصله بمربط خاطئ', drag: rig.leads[0].tip, to: () => onPlane(rig.leads[1].socket, rig.leads[0].home.y) },
      { name: 'تحقق من الأسلاك المفصولة', run() {
        if (nextLead() !== 0 || !rig.leads[0].tip.position.equals(rig.leads[0].home) || desk.items().find(d => d.obj === rig.grip).enabled())
          throw Error('سُمح بالإغلاق قبل وصل المقياسين، أو لم يعُد طرف السلك');
      } },
      ...rig.leads.map((lead, i) => ({ name: wireTasks[i], drag: lead.tip, to: () => onPlane(lead.socket, lead.home.y) })),
      { name: 'الوصل بـ 2 أولاً، والمقياسان يشيران إلى الصفر', drag: rig.grip, to: atAngle(throwAngle), scale: 1 },
      { name: 'صِل بـ 1 وارصد الشحن', drag: rig.grip, to: atAngle(-throwAngle).add(new ctx.THREE.Vector3(-0.018, 0, 0)), wait: 1, scale: 1 },
      { name: 'افصل أثناء الشحن، وارصد بقاء التوتر', drag: rig.grip, to: atAngle(0) },
      { name: 'اقترب من المقياسين', tap: rig.screen },
      { name: 'تحقق من القراءة عند الفصل', run() {
        if (!near || contact !== 0 || voltage !== startV || voltage <= 0 || current !== 0) throw Error('فشل رصد الفصل');
        input.value = '9'; form.querySelector('button').click();
        if (!reading.textContent.includes('أكبر من الصحيح')) throw Error('لم تُعطَ تغذية راجعة للقراءة الخاطئة');
        input.value = voltage.toFixed(2); form.querySelector('button').click();
        if (!reading.textContent.includes('قراءتك صحيحة')) throw Error('لم تُؤكَّد القراءة الصحيحة');
        leave();
      } },
      { name: 'صِل بـ 1 من جديد، وانتظر استقرار التوتر', drag: rig.grip, to: atAngle(-throwAngle), wait: 20 },
      { name: 'حرّكها مباشرة من 1 إلى 2، وارصد التيار المعاكس', drag: rig.grip, to: atAngle(throwAngle), wait: 20 },
      { name: 'تحقق من المنحنيين والاستنتاج', run() {
        const charges = segments.filter(s => s.slot === 1), open = segments.find(s => !s.slot);
        if (!bar.finished || charges.length < 2 || charges[0].points[0][1] !== 6 ||
            !open || open.points.at(-1)[0] <= open.points[0][0] || open.points.some(p => p[1] !== 0) ||
            !resumeNotes.childElementCount || trace.points[0][1] >= -5.99 || !stable())
          throw Error('السجل لا يطابق المقياسين');
        ui.go(2); ui.el.querySelector('.flap-front').click();
      } },
    ]);
    return {
      group: root, size: { w: 0.48, d: 0.28, h: 0.06 },
      view: { elev: 54, azim: 0, get frameMargin() { return innerWidth <= 760 ? 1.20 : 1.00; } }, toggles: ['steps'], reset,
      debug: { bar, qa },
      predicting() { hideTip(); },
      pointer: {
        items: () => desk.items().filter(item => item.enabled()),
        down(ray, e) {
          hideTip();
          if (near) return false;
          const used = desk.down(ray, e);
          if (used && ui?.step === 0) ui.go(1);
          return used;
        },
        move(ray, e) {
          if (!movingLead && !held && (near || ui?.step !== 1)) { hideTip(); return false; }
          const used = desk.move(ray, e), item = desk.hovered();
          if (!movingLead && !held && item) {
            const p = group.worldToLocal(item.obj.getWorldPosition(new ctx.THREE.Vector3()));
            tip.loc(group, p.x, p.y + 0.023, p.z).text(item.hint).show(true);
          } else hideTip();
          return used;
        },
        up(ray, e) { return desk.up(ray, e); },
      },
      mount(panel) {
        ui = panel;
        bar.attach({ need: () => ui.need(''), unlock: () => ui.unlock() });
        ui.status('الشحنات على اللبوسين وأسهم التيار على الأسلاك توضيحية.');
        plates = h('canvas', { width: 300, height: 55, role: 'img', 'aria-label': 'الشحنتان المتساويتان والمتعاكستان على اللبوسين', style: 'width:100%;height:auto;display:block' });
        drawPlates();
        diagram = wiringDiagram();
        ui.controls.append(diagram, plates);
        input = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', style: 'width:5em;margin:0 .5em;padding:.2em .4em;font:inherit' });
        form = h('form', { class: 'ctl', hidden: true, onsubmit: checkReading },
          h('label', {}, 'قراءة مقياس الفولت \u2066(V)\u2069 ', input), h('button', { type: 'submit', class: 'go ghost', style: 'width:auto;margin:0;padding:.2em .7em' }, 'تحقق'));
        reading = h('p', { class: 'note', 'aria-live': 'polite' }); form.append(reading);
        ui.controls.append(form);
        graph = chart({
          x: { label: 't / s', min: 0, max: 16 },
          y: { label: 'I / mA', min: -6.5, max: 6.5, ticks: [-6, -3, 0, 3, 6] },
          series: segments,
          legend: '<b style="color:#ad4d30">موصولة بـ 1 للشحن</b>　<b style="color:#226e83">موصولة بـ 2 للتفريغ</b>　مفصولة (متقطع)',
        });
        resumeNotes = h('div', { class: 'note' });
        records = table(['وضع القاطعة', 'تغيّر التوتر', 'التوتر المقروء \u2066/ V\u2069']);
        records.el.hidden = true;
        ui.data.append(graph.el, resumeNotes, records.el, buttons([{ text: 'ابدأ من جديد', ghost: true, onClick: reset }]).el);
        ui.notes.append(note('يفترض النموذج مولّداً \u20666 V\u2069، ومقاومة \u20661 kΩ\u2069، ومكثفة \u20662200 μF\u2069، ويهمل التسرّب. ونعدّ التيار موجباً عندما يدخل اللبوس الموجب للمكثفة.'));
        const source = ui.el.querySelector('.answer .src');
        source.style.paddingRight = '84px'; source.style.minHeight = '48px';
        readForm(); guide(); rig.draw(0, 0);
      },
      update(dt) {
        const scale = bar.update(dt);
        if (retract) {
          const { lead, from } = retract;
          retract.t = Math.min(1, retract.t + dt / 0.4);
          lead.place(from.clone().lerp(lead.home, retract.t));
          if (retract.t === 1) { lead.place(lead.home); retract = null; guide(); }
        }
        if (returning) {
          returning.t = Math.min(1, returning.t + dt / 0.40);
          setAngle(slotAngle(returning.slot) + (returning.from - slotAngle(returning.slot)) * (1 - returning.t) ** 2);
          if (returning.t === 1) { returning = null; guide(); }
        }
        if (!trace) return;
        clock += dt * scale;
        const wasStable = stable();
        elapsed += dt * scale;
        const state = observeCapacitor(startV, contact, elapsed);
        voltage = state.voltage; current = state.current;
        rig.draw(voltage, current); drawPlates();
        const points = trace.points;
        if ((!bar.finished || !stable()) && clock - points.at(-1)[0] >= 0.16) {
          if (contact === 0 && points.length > 1) points.pop();
          points.push([clock, current * 1000]);
          graph.x.max = Math.max(graph.x.max, Math.ceil(clock / 8) * 8);
          graph.draw();
        }
        if (!wasStable && stable()) {
          record();
          if (contact === 1) bar.done('charge');
          else if (bar.has('charge')) bar.done('discharge');
          readForm(); guide();
        }
      },
      dispose() { canvas.removeEventListener('pointerleave', hideTip); desk.dispose(); bar.dispose(); rig.dispose(); },
    };
  },
};
