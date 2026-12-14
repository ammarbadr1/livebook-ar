// 必修三图 12.3-1。电流表在负载支路，电压表跨接在负载与电流表两端。
import * as THREE from 'three';
import { Circuit, battery, switchPart, rheostatPart, meterPart, drawSchematic } from './kit/circuit.js';
import { Bench, nets } from './kit/bench.js';
import { rayToLocal } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { chart, table, note, h } from './kit/ui.js';

const fixed = [
  ['A.-', 'R.C'],
  ['R.A', 'S.b'],
  ['S.a', 'E.-'],
];
const links = [
  ['E.+', 'A.0.6', 'افتح القاطعة، واسحب سلكاً من المربط الأحمر للبطارية إلى مربط \u20660.6 A\u2069 في مقياس الأمبير، لتصل مقياس الأمبير على التسلسل في فرع الحمل.'],
  ['V.3', 'E.+', 'وُصل مقياس الأمبير على التسلسل. صِل مربط \u20663 V\u2069 في مقياس الفولت بالقطب الموجب للبطارية.'],
  ['V.-', 'S.b', 'صِل المربط الأسود لمقياس الفولت بالمربط الأيمن للقاطعة. وهكذا يصبح مقياس الفولت موصولاً على التفرع بين طرفي الفرع المؤلف من مقياس الأمبير والمقاومة المتغيرة على التسلسل.'],
];
const readingTolerance = meter => meter.range / 30 * 0.55;
function bestLine(points) {
  const n = points.length;
  const meanI = points.reduce((s, p) => s + p[0], 0) / n,
    meanU = points.reduce((s, p) => s + p[1], 0) / n;
  const slope =
    points.reduce((s, [i, u]) => s + (i - meanI) * (u - meanU), 0) / points.reduce((s, [i]) => s + (i - meanI) ** 2, 0);
  return { e: meanU - slope * meanI, r: -slope };
}
export default {
  id: 'batteryemf',
  fig: '',
  title: 'قياس القوة المحركة الكهربائية لبطارية ومقاومتها الداخلية',
  stampText: 'قياس',
  predict: {
    q: 'كيف نقيس بمقياسين القوة المحركة الكهربائية لعمود جاف قديم ومقاومته الداخلية؟ خمّن أولاً: إذا أنقصنا المقاومة الخارجية فازدادت شدة التيار، فكيف يتغير التوتر بين طرفي المولّد؟',
    options: ['يرتفع', 'ينخفض', 'يبقى ثابتاً'],
    answer: 1,
  },
  conclusion: {
    page: 94, rect: [217.39, 533.68, 531.74, 739.31],
    quote: 'قيمة نقطة تقاطع المستقيم مع محور U تمثل التوتر بين طرفي المولّد عندما تكون الدارة مفتوحة، وعندئذ يساوي التوتر U القوة المحركة الكهربائية للمولّد E. … ومن جهة أخرى، إذا فهمنا الأمر من معادلة المستقيم \u2066U = −Ir + E\u2069، يمكننا أيضاً حساب المقاومة الداخلية للمولّد r من القيمة المطلقة لميل المخطط \u2066U-I\u2069…',
    why: 'للمولّد مقاومة داخلية، والتوتر بين طرفيه \u2066U = E − Ir\u2069. ومقاومة مقياس الفولت الداخلية أكبر بكثير من مقاومة الحمل، لذا نعدّ في هذه التجربة قراءة مقياس الأمبير تقريباً شدة تيار المولّد. نأخذ عدة نقاط ضمن مجال القياس، ثم نمدّ المستقيم الموافق حتى \u2066I = 0\u2069؛ ولحساب الميل نأخذ نقطتين متباعدتين على المستقيم.',
    src: 'الكهرباء · القوة المحركة الكهربائية',
  },
  create(ctx) {
    const group = new THREE.Group();
    const c = new Circuit({ showCurrent: false });
    group.add(c.group);
    const cell = c.add(battery('E', { cells: 1, emf: 1.48, r: 1.8 }), [-0.14, -0.075]);
    const sw = c.add(switchPart('S'), [-0.14, 0.065]);
    const load = c.add(rheostatPart('R', { Rmax: 20, pos: 0.38 }), [0.026, 0.103]);
    const A = c.add(meterPart('A', { type: 'A' }), [0.125, -0.065]);
    const V = c.add(meterPart('V', { type: 'V' }), [-0.008, -0.035]);
    function connectFixed() {
      // 电流表与滑动触点间的线先落到台面，再从侧面接入，正对电压表时也不挡指针。
      c.wire('A.-', 'R.C', { points: [[0.102, 0.028, -0.039], [0.091, 0.009, -0.016],
        [0.071, 0.005, 0.026], [0.004, 0.005, 0.054], [-0.042, 0.013, 0.076], [-0.041, 0.05, 0.092]] });
      for (const [a, b] of fixed.slice(1)) c.wire(a, b);
    }
    connectFixed();
    const bench = new Bench(c, group, { onChange: changed, locked: fixed, unscrew: false });
    const wiring = bench.pointer();
    const post = id => bench.posts.find(p => p.id === id);
    const hinge = sw.group.children.find(o => o.children.some(m => m.position.x === 0.025));
    const knob = hinge.children[1];
    const grip = load.slider.children[0];
    // 接线柱的悬停只用文字。步骤栏的光圈始终指向当下要操作的位置。
    for (const p of bench.posts) p.ring.material.visible = false;
    const cap = id => {
      const p = post(id);
      return p.part.group.children.find(o => o.isGroup && o.position.x === p.pick.position.x &&
        Math.abs(o.position.z - p.pick.position.z) < 0.001 && o.children.some(m => m.geometry?.type === 'CylinderGeometry'));
    };
    const points = [], fitted = [];
    let ui, near = null, first = null, aim = null, gripped = null, returning = null;
    let tested = false, mustOpen = false, line = null, zoomAxis = false;
    const bar = lessonBar({ ...ctx, group, back: leave, steps: [
      { id: 'wire', title: 'صِل المقياسين', todo: links[0][2], target: () => aim },
      { id: 'power', title: 'تجربة بمقاومة كبيرة', todo: 'زد المقاومة أولاً، لتحدّ من شدة التيار عند الإغلاق.', target: () => aim },
      { id: 'measure', title: 'غيّر المقاومة واقرأ المقياسين', todo: 'أنقص المقاومة مرة بعد مرة، وسجّل أربع مجموعات على الأقل من شدة التيار والتوتر بين طرفي المولّد.', target: () => aim },
      { id: 'graph', title: 'احسب E وr من المخطط', todo: 'افتح القاطعة، وارسم بالقراءات مستقيماً، واحسب القوة المحركة الكهربائية والمقاومة الداخلية.', target: () => aim },
    ] });
    const say = (msg, obj = null) => { aim = obj; bar.say(msg); };
    const meterName = m => m === A ? 'مقياس الأمبير' : 'مقياس الفولت';
    const field = name => h('input', { type: 'number', inputmode: 'decimal', step: 'any', 'aria-label': name,
      style: 'width:5em;padding:4px;font:inherit' });
    const button = (text, fn) => h('button', { type: 'button', class: 'go', onclick: fn }, text);
    const readField = field('قراءة اللوحة'), readLabel = h('span');
    const readForm = h('form', { hidden: true, onsubmit(e) { e.preventDefault(); submitReading(); } },
      h('label', {}, readLabel, readField), h('button', { class: 'go', type: 'submit' }, 'سجّل القراءة'));
    const records = table(['المجموعة', 'I / A', 'U / V']);
    const plot = chart({ x: { label: 'I / A', min: 0, max: 0.6 }, y: { label: 'U / V', min: 0, max: 1.6 },
      preserveAspect: true, height: 180, series: [
        { points: fitted, color: '#975336' }, { points, dots: true, line: false, color: '#28656f' },
      ] });
    const axes = button('وسّع تدريج التوتر', () => { zoomAxis = !zoomAxis; drawPlot(); });
    const fit = button('ارسم مستقيم الاتجاه', fitLine);
    const eField = field('القوة المحركة الكهربائية E'), rField = field('المقاومة الداخلية r');
    const estimates = h('form', { hidden: true, onsubmit(e) { e.preventDefault(); accept(); } },
      h('label', {}, 'E / V ', eField), h('label', {}, '　r / Ω ', rField),
      h('button', { type: 'submit', class: 'go' }, 'تحقق من قراءة المخطط'));
    const result = h('div', { style: 'margin:10px 0;font-size:15px;line-height:1.6;color:#393e43;white-space:pre-line' });
    const extrapolation = note('');
    extrapolation.hidden = true;
    const graphActions = h('div', { hidden: true }, extrapolation, h('div', { class: 'btn-row', style: 'margin-bottom:9px' }, axes, fit), estimates, result);
    const diagram = h('canvas', { width: 360, height: 150, 'aria-label': 'دارة القياس',
      style: 'display:block;width:100%;height:auto' });
    const diagramBox = h('div', {}, diagram, note('مقياس الأمبير على التسلسل، ومقياس الفولت على التفرع'));
    function drawCircuit() {
      const g = diagram.getContext('2d');
      g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, 360, 150);
      drawSchematic(g, {
        wires: [[[44, 124], [44, 26], [155, 26], [155, 45]], [[181, 58], [291, 58], [291, 124], [44, 124]],
          [[44, 86], [291, 86]]],
        parts: [{ type: 'ammeter', x: 44, y: 55, rot: 90 }, { type: 'voltmeter', x: 180, y: 86 },
          { type: 'battery', x: 145, y: 124 }, { type: 'switch', x: 237, y: 124, state: sw.closed },
          { type: 'node', x: 44, y: 86 }, { type: 'node', x: 291, y: 86 }] });
      g.strokeStyle = g.fillStyle = '#1d2433'; g.lineWidth = 2.5;
      g.strokeRect(129, 51, 52, 14);
      g.beginPath(); g.moveTo(150, 43); g.lineTo(155, 50); g.lineTo(160, 43); g.fill();
    }
    function topology() {
      const net = nets(c, { closedSwitch: false }), nodes = ['E.+', 'A.-', 'S.b', 'E.-'].map(net);
      const missing = links.find(([a, b]) => net(a) !== net(b));
      const extra = new Set(nodes).size !== 4 || ['A.3', 'V.15', 'R.B'].some(id => nodes.includes(net(id)));
      return { missing, extra };
    }
    function ready() {
      const { missing, extra } = topology();
      return tested && !mustOpen && sw.closed && !missing && !extra && !A.over && !V.over && !A.reverse && !V.reverse && A.value > 0;
    }
    function changed(_, event = {}) {
      if (!ui) return;
      if (event.msg) return say(event.msg);
      first = null;
      const { missing, extra } = topology();
      drawCircuit();
      if (!sw.closed) mustOpen = false;
      if (bar.finished) return;
      if (bar.has('measure') && !sw.closed) {
        graphActions.hidden = false;
        ui.fold(false);
        return say(line ? slopePrompt() : 'القاطعة مفتوحة. وسّع تدريج التوتر، وارصد توزّع النقاط، ثم ارسم مستقيم الاتجاه.');
      }
      graphActions.hidden = true;
      const stillUnsafe = missing || extra || A.over || V.over || A.reverse || V.reverse || (!tested && load.pos < 0.85);
      if (sw.closed && (mustOpen || stillUnsafe)) {
        if (mustOpen && !stillUnsafe) return say('افتح القاطعة أولاً، وتأكد من الوصل وقيمة المقاومة، ثم أغلقها.', knob);
        mustOpen = true;
        const fault = A.over || V.over ? 'تجاوز المؤشر نهاية التدريج' : A.reverse || V.reverse ? 'انحرف المؤشر بالاتجاه المعاكس' :
          missing || extra ? 'الوصل لا يسمح بالقياس بعد' : 'المقاومة الموصولة صغيرة، والتيار في البداية كبير';
        return say(fault + '. افتح القاطعة، وتحقّق من الوصل أو زد المقاومة.', knob);
      }
      if (missing || extra) {
        tested = false;
        bar.undo('wire', 'power');
        diagramBox.hidden = false;
        return extra ? say('أحد المرابط موصول خطأً. انقر على السلك الخاطئ لتنزعه، ثم صِل بحسب مخطط الدارة.') : say(missing[2], cap(missing[0]));
      }
      bar.done('wire');
      if (!sw.closed) return load.pos < 0.85 && !tested
        ? say('وُصل المقياسان. اسحب الزالقة نحو اليمين، لتحدّ أولاً بمقاومة كبيرة من تيار الإغلاق.', grip)
        : say('انقر على ذراع القاطعة لإغلاقها، فينحرف مؤشرا المقياسين وتمكن القراءة.', knob);
      tested = true;
      bar.done('power');
      diagramBox.hidden = true;
      if (bar.has('measure')) return say('تباعدت القراءات، فافتح القاطعة واحسب القوة المحركة والمقاومة الداخلية من المخطط.', knob);
      say(points.length ? 'انقر على لوحة المقياس، واقرأ شدة التيار والتوتر عند موضع الزالقة نفسه.' :
        'انحرف المؤشران كلاهما. انقر على لوحة أحد المقياسين، واقرأ شدة التيار والتوتر بين طرفي المولّد عند موضع الزالقة نفسه.', A.dial);
    }
    function closeView() { near = null; ctx.back(); bar.near(false); readForm.hidden = true; }
    function leave() {
      closeView();
      if (first) say('أبقِ الزالقة ثابتة، وانقر على المقياس الآخر لتكمل هذه المجموعة.', first.meter === A ? V.dial : A.dial);
      else changed(c);
    }
    function inspect(m) {
      if (!ready() || bar.finished) return changed(c);
      near = m;
      const p = group.worldToLocal(m.group.face.getWorldPosition(new THREE.Vector3()));
      const portrait = ctx.camera.aspect < 1;
      p.y -= portrait ? 0.023 : 0.012;
      ctx.look(p.toArray(), [0, 0.24, 1], portrait ? 0.205 : 0.193, leave);
      bar.near(true);
      ui.fold(false);
      readForm.hidden = false;
      readField.value = '';
      readLabel.textContent = m === A ? 'شدة التيار \u2066I / A\u2069　' : 'التوتر بين طرفي المولّد \u2066U / V\u2069　';
      say(m === A ? 'الموصول هو مجال \u20660.6 A\u2069، فاقرأ التدريج الداخلي، وقدّر بين خطين متجاورين.' : 'الموصول هو مجال \u20663 V\u2069، فاقرأ التدريج الداخلي، وقدّر بين خطين متجاورين.');
    }
    function submitReading() {
      if (!near || !ready()) return;
      const m = near, unit = m === A ? ' A' : ' V', tolerance = readingTolerance(m);
      const value = readField.valueAsNumber;
      if (!Number.isFinite(value)) return say('اكتب أولاً الرقم الذي يشير إليه المؤشر في إطار القراءة.');
      if (value < 0 || value > m.range || Math.abs(value - m.value) > tolerance) {
        const wrongRange = Math.abs(value / 5 - m.value) < tolerance;
        return say(wrongRange ? 'قرأت التدريج الخارجي. المربط المختار هو المجال الصغير، فاقرأ التدريج الداخلي على امتداد المؤشر نفسه.' :
          meterName(m) + ': قراءتك ' + (value < m.value ? 'أصغر من الصحيح' : 'أكبر من الصحيح') + '. كل قسم صغير في التدريج الداخلي ⁦' + (m === A ? '0.02 A' : '0.1 V') + '⁩، فانظر بين أي قسمين يقع المؤشر.');
      }
      const reading = +value.toFixed(m === A ? 3 : 2);
      if (!first || first.meter === m) {
        first = { meter: m, value: reading };
        inspect(m === A ? V : A);
        return say(meterName(m) + ': قراءتك صحيحة، نحو ⁦' + reading + unit + '⁩. أبقِ الزالقة ثابتة، واقرأ التدريج الداخلي للمقياس الآخر.');
      }
      const i = m === A ? reading : first.value, u = m === V ? reading : first.value;
      first = null;
      closeView();
      if (points.some(p => Math.abs(p[0] - i) < 0.0199))
        return say('شدة التيار في هذه المجموعة قريبة جداً من القراءات السابقة. حرّك الزالقة مسافة أخرى، لتتباعد النقاط على المخطط.', grip);
      const last = points[points.length - 1];
      points.push([i, u]);
      records.add([String(points.length), i.toFixed(3), u.toFixed(2)]);
      records.el.hidden = plot.el.hidden = false;
      const span = Math.max(...points.map(p => p[0])) - Math.min(...points.map(p => p[0]));
      let trend = 'وقعت المجموعة الأولى على المخطط. خذ أربع مجموعات على الأقل، واجعل النقاط متباعدة.';
      let remeasure = false;
      if (last) {
        const di = i - last[0], du = u - last[1];
        // 两次估读的偏差可方向相反。用记录精度比较，避免浮点减法把边界判作明显变化。
        remeasure = Math.abs(+di.toFixed(3)) <= 2 * readingTolerance(A) ||
          Math.abs(+du.toFixed(2)) <= 2 * readingTolerance(V) || di * du >= 0;
        trend = remeasure ? 'قد تتأثر القراءتان المسجلتان بالتقدير. باعد بين قيمتي شدة التيار وقِس مجموعة أخرى.' :
          'في هاتين القراءتين، يقابل التيار الأكبر توتراً أصغر.';
      }
      if (points.length >= 4 && span >= 0.15) {
        bar.done('measure');
        line = null; fitted.length = 0;
        estimates.hidden = true; fit.hidden = false; eField.value = rField.value = '';
        say(trend + 'سُجّلت أربع مجموعات، فيمكنك فتح القاطعة ورؤية الاتجاه العام للنقاط.', knob);
      } else say(trend + (remeasure ? '' : 'اسحب الزالقة نحو اليسار لتنقص المقاومة، وقِس مجموعة أخرى.') +
        (points.length >= 4 ? 'اجعل الفرق بين أكبر شدة تيار وأصغرها \u20660.15 A\u2069 على الأقل.' : ''), grip);
      drawPlot();
    }
    const farI = () => Math.floor(Math.max(...points.map(p => p[0])) * 20) / 20;
    const slopePrompt = () => 'اقرأ التوتر عند ⁦I = 0⁩ فتحصل على E، ثم اقرأ التوتر عند الخط المتقطع. واقسم هبوط التوتر هذا على ⁦' + farI().toFixed(2) + ' A⁩ فتحصل على r.';
    function drawPlot() {
      plot.x.max = line && !zoomAxis ? Math.max(0.6, Math.ceil(10 * line.e / line.r) / 10) : 0.6;
      plot.y.min = zoomAxis && points.length ? Math.max(0, Math.floor((Math.min(...points.map(p => p[1])) - 0.06) * 10) / 10) : 0;
      plot.y.max = Math.max(1.6, line ? Math.ceil(line.e * 10) / 10 : 0);
      axes.textContent = zoomAxis ? 'اعرض المحورين كاملين' : 'وسّع تدريج التوتر';
      fitted.length = 0;
      extrapolation.hidden = !line || zoomAxis;
      if (line) {
        extrapolation.textContent = 'بالمد حتى ⁦U = 0⁩ يكون التقاطع مع المحور الأفقي نحو ⁦' + (line.e / line.r).toFixed(2) + ' A⁩، وهذا تيار القِصَر المستنتج من المخطط.';
        const right = Math.min(plot.x.max, (line.e - plot.y.min) / line.r);
        fitted.push([0, line.e], [right, line.e - right * line.r]);
      }
      plot.draw();
    }
    plot.extra = (g, X, Y) => {
      if (!line) return;
      const i = farI(), u = line.e - i * line.r;
      g.save(); g.strokeStyle = '#636b77'; g.lineWidth = 2; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(X(0), Y(u)); g.lineTo(X(i), Y(u)); g.lineTo(X(i), Y(plot.y.min)); g.stroke();
      g.restore();

    };
    function fitLine() {
      if (!bar.has('measure') || sw.closed || bar.finished) return;
      line = bestLine(points);
      estimates.hidden = false;
      fit.hidden = true;
      drawPlot();
      say(slopePrompt());
    }
    function accept() {
      if (!line || sw.closed || bar.finished) return;
      const e = eField.valueAsNumber, r = rField.valueAsNumber;
      if (!Number.isFinite(e) || Math.abs(e - line.e) > 0.04)
        return say('انظر إلى المحور العمودي مرة أخرى. ارتفاع المستقيم عند \u2066I = 0\u2069 هو القوة المحركة الكهربائية.');
      if (!Number.isFinite(r) || Math.abs(r - line.r) > 0.16)
        return say('قراءة القوة المحركة صحيحة. خذ فرق التوتر الهابط، واقسمه على الزيادة الموجبة في شدة التيار، فتكون المقاومة الداخلية موجبة.');
      const i = farI(), u = line.e - i * line.r;
      result.textContent = 'المستقيم الموافق لقراءات هذه الجولة يهبط بازدياد شدة التيار.\nالتقاطع مع المحور العمودي　⁦E ≈ ' + line.e.toFixed(2) + ' V⁩\nالمقاومة الداخلية　⁦r = |ΔU/ΔI|⁩\n⁦≈ (' +
        line.e.toFixed(2) + ' − ' + u.toFixed(2) + ') V / ' + i.toFixed(2) + ' A ≈ ' + line.r.toFixed(1) + ' Ω⁩\n' +
        `تعتمد المحاكاة على ⁦U = E − Ir⁩. القيم المضبوطة في هذا الدرس: ⁦E = ${cell.E} V⁩، و⁦r = ${cell.r} Ω⁩، وأكبر مقاومة للمقاومة المتغيرة ⁦${load.Rmax} Ω⁩.`;
      result.hidden = false;
      estimates.hidden = true;
      bar.done('graph');
      say('التقاطع يعطي التوتر عندما تكون الدارة مفتوحة، والقيمة المطلقة للميل تعطي المقاومة الداخلية. يمكنك كشف استنتاج الكتاب.');
    }
    const tip = h('div', { class: 'hover-tip' });
    const canvas = document.getElementById('c');
    const hideTip = () => { tip.classList.remove('on'); canvas.style.cursor = ''; };
    canvas.addEventListener('pointerleave', hideTip);
    const items = [];
    const register = (obj, kind, label, data) => {
      const item = { obj, kind, data, hint: () => ui?.step === 1 && !near && !bar.finished ? label() : '' };
      items.push(item);
      return item;
    };
    for (const p of bench.posts) register(p.pick, 'post', () => sw.closed ? 'انقر على القاطعة: اقطع التيار أولاً' : 'اسحب: صِل المرابط', p.id);
    register(knob, 'switch', () => sw.closed ? 'انقر: افتح القاطعة' : 'انقر: أغلق القاطعة');
    register(hinge.children[0], 'switch', () => sw.closed ? 'انقر: افتح القاطعة' : 'انقر: أغلق القاطعة');
    register(sw.group.children[0], 'switch', () => sw.closed ? 'انقر: افتح القاطعة' : 'انقر: أغلق القاطعة');
    register(grip, 'slider', () => 'اسحب يميناً ويساراً: غيّر المقاومة');
    for (const m of [A, V]) register(m.dial, 'meter', () => 'انقر: اقترب' + meterName(m), m);
    const objects = items.map(it => it.obj);
    function pick(ray) {
      const hit = ray.intersectObjects(objects, false)[0];
      if (hit) return items.find(it => it.obj === hit.object);
      const wire = ray.intersectObjects(c.wireGroup.children, false)[0]?.object.userData.wire;
      if (!wire) return null;
      const locked = bench.locked.has([wire.a, wire.b].sort().join('~'));
      return { kind: 'wire', hint: () => sw.closed ? 'انقر على القاطعة: اقطع التيار أولاً' : locked ? 'انقر: اعرض السلك الثابت' : 'انقر: انزع السلك' };
    }
    let pressed = null;
    function stopReturn() { returning = null; bench.temp.visible = false; }
    function slideAt(ray) { return rayToLocal(ray, load.group, 'xz', grip.position.y); }
    const pointer = {
      items: () => items,
      down(ray, e) {
        if (near || bar.finished) return !!near;
        const hit = pick(ray);
        if (!hit) return false;
        hideTip(); stopReturn();
        if (hit.kind === 'switch' || hit.kind === 'meter')
          pressed = { hit, x: e.clientX, y: e.clientY };
        else if (hit.kind === 'slider') {
          const p = slideAt(ray);
          if (p) gripped = { offset: load.slider.position.x - p.x };
        } else if (sw.closed) say('افتح القاطعة أولاً، ثم غيّر وصل الأسلاك.', knob);
        else {
          wiring.down(ray, e);
          const next = topology().missing;
          if (bench.drag?.from && next && next.slice(0, 2).includes(bench.drag.from))
            aim = cap(next[bench.drag.from === next[0] ? 1 : 0]);
        }
        return true;
      },
      move(ray, e) {
        if (pressed) return true;
        if (gripped) {
          const p = slideAt(ray);
          if (p) {
            const pos = Math.max(0, Math.min(1, load.posFromLocalX(p.x + gripped.offset)));
            if (Math.abs(pos - load.pos) > 0.00001) { load.setPos(pos); changed(c); }
          }
          return true;
        }
        if (bench.drag) return wiring.move(ray, e);
        if (!e || near || bar.finished || ui?.step !== 1) { hideTip(); return false; }
        const hit = pick(ray);
        if (!hit) { hideTip(); return false; }
        canvas.style.cursor = hit.kind === 'slider' || hit.kind === 'post' ? 'grab' : 'pointer';
        tip.textContent = hit.hint();
        tip.style.transform = 'translate(' + Math.min(e.clientX + 12, innerWidth - 150) + 'px,' + (e.clientY + 16) + 'px)';
        tip.classList.add('on');
        return false;
      },
      up(ray, e) {
        if (pressed) {
          const { hit, x, y } = pressed;
          pressed = null;
          if (e?.type !== 'pointercancel' && Math.hypot(e.clientX - x, e.clientY - y) <= 6) {
            if (hit.kind === 'switch') { sw.toggle(); changed(c); } else inspect(hit.data);
          }
          return true;
        }
        if (gripped) { gripped = null; return true; }
        const d = bench.drag;
        if (!d) return false;
        if (d.from && d.moved && (!d.to || e?.type === 'pointercancel')) {
          const start = c.terminalWorld(d.from);
          const end = rayToLocal(ray, c.group, 'xz', start.y);
          if (end) returning = { start, end, t: 0 };
        }
        const handled = wiring.up(ray, e);
        if (returning) { changed(c); bench.temp.visible = true; }
        return handled;
      },
    };
    function reset() {
      stopReturn(); hideTip(); closeView();
      bench.drag = gripped = pressed = first = line = null;
      tested = mustOpen = zoomAxis = sw.closed = false;
      c.clearWires();
      connectFixed();
      load.setPos(0.38);
      points.length = 0; records.clear();
      for (const input of [readField, eField, rField]) input.value = '';
      result.textContent = '';
      graphActions.hidden = result.hidden = estimates.hidden = records.el.hidden = plot.el.hidden = true;
      diagramBox.hidden = fit.hidden = false;
      bar.undo('wire', 'power', 'measure', 'graph');
      drawPlot(); changed(c); ui.relock(); ui.fold(false);
    }
    const tap = (name, obj) => ({ name, mouse: { kind: 'tap', obj }, run() { if (obj === knob) { sw.toggle(); changed(c); } else inspect(A); } });
    const drag = (name, obj, to, run) => ({ name, mouse: { kind: 'drag', obj, to }, run });
    const setSlide = pos => drag('حرّك الزالقة', grip, () => load.group.position.clone().add(new THREE.Vector3((pos - 0.5) * load.L, grip.position.y, 0)),
      () => { load.setPos(pos); changed(c); });
    const qaRead = (m, wrong = false) => ({ name: wrong ? 'قراءة خاطئة للمجال الكبير' : 'سجّل' + meterName(m), run() {
      if (near !== m) throw new Error('لم تُفتح لوحة المقياس المناسبة');
      readField.value = (m.value * (wrong ? 5 : 1)).toFixed(m === A ? 3 : 2);
      readForm.querySelector('button').click();
      if ((near === m) !== wrong) throw new Error('حالة التغذية الراجعة للقراءة خاطئة');
    } });
    return {
      group, pointer, reset, toggles: ['steps'],
      size: { w: 0.45, d: 0.32, h: 0.1 },
      view: { elev: 39, azim: 0, lookY: 0.30, margin: 1.04 },
      mount(panel) {
        ui = panel;
        Object.assign(panel.el.querySelector('.answer .src').style, { minHeight: '60px', paddingRight: '80px' });
        bar.attach({ ...panel, need: () => {} });
        document.body.append(tip);
        result.hidden = records.el.hidden = plot.el.hidden = true;
        ui.controls.append(readForm, diagramBox);
        ui.data.append(note('قياس محاكى'), plot.el, graphActions, records.el);
        ui.notes.append(button('أعِد كل شيء', reset));
        changed(c);
      },
      update(dt) {
        c.update(dt); bench.update(dt); bar.update(dt);
        if (returning) {
          returning.t += dt / 0.4;
          const { start, end, t } = returning;
          if (t >= 1) stopReturn();
          else bench._tempWire(start, end.clone().lerp(start, t * (2 - t)));
        }
        if (ui?.step !== 1 && tip.classList.contains('on')) hideTip();
      },
      debug: { bar, picks: { slider: grip }, qa: [
        ...links.map(([a, b]) => drag('وصل ' + a + ' → ' + b, post(a).pick, () => c.terminalWorld(b),
          () => { c.wire(a, b); c.solve(); changed(c); })),
        tap('إغلاق تجريبي بمقاومة صغيرة', knob), tap('التعديل بعد الفتح', knob), setSlide(0.98), tap('الإغلاق بمقاومة كبيرة', knob),
        ...[0.98, 0.50, 0.23, 0.095].flatMap((pos, k) => [
          ...(k ? [setSlide(pos)] : []), tap('اقترب من مقياس الأمبير', A.dial), ...(k ? [] : [qaRead(A, true)]), qaRead(A), qaRead(V),
        ]),
        tap('اقطع التيار بعد القياس', knob),
        { name: 'وسّع محور التوتر وارسم', run() { axes.click(); fit.click(); if (!line || points.length !== 4) throw new Error('تنقص القراءات أو المستقيم'); } },
        { name: 'احسب الثوابت من التقاطع والميل', run() {
          eField.value = line.e.toFixed(2); rField.value = line.r.toFixed(2);
          estimates.querySelector('button').click();
          if (!bar.finished || result.hidden) throw new Error('لم يُتحقّق من ثوابت المخطط');
        } },
      ] },
      dispose() { canvas.removeEventListener('pointerleave', hideTip); hideTip(); tip.remove(); bar.dispose(); },
    };
  },
};
