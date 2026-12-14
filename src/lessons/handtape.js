// 必修一图 1.3-2。在一条真实依照手势打出的纸带上，把 DG 和 DF 都用于估计 E 点速度。
import * as THREE from 'three';
import { paint, inked, polyline } from '../live/ink.js';
import { canvasTex, rulerMesh, textPlate, woodBlock } from './kit/props.js';
import { clamp, draggable } from './kit/interact.js';
import { chart, h, table } from './kit/ui.js';
import { lessonBar } from './kit/lessonbar.js';
import { tickerHead, powerControls, SLOT_Y } from './kit/ticker/head.js';
import { handTrace, comparison } from './kit/ticker/handtrace.js';
import { qaFlow } from './kit/chemlesson.js';
import { PERIOD } from './kit/ticker/motion.js';

const LENGTH = 0.28,
  WIDTH = 0.028,
  LEAD = 0.066,
  LIMIT = 0.195,
  ZERO = -0.114,
  LANE = 0.105,
  RULE_Z = 0.135;
const W = 3072,
  H = 256;
// 侧视剖面把上盖内的振片、振针和复写纸分开画，便于对照桌上的器材。
function constructionDiagram() {
  const pic = canvasTex(640, 310, (g, w, height) => {
    g.fillStyle = '#faf5e7';
    g.fillRect(0, 0, w, height);
    const block = (x, y, width, depth, fill) => {
      g.fillStyle = fill;
      g.fillRect(x, y, width, depth);
    };
    const steel = '#4a5960';
    block(78, 97, 26, 111, steel);
    block(86, 104, 322, 8, steel);
    for (let x = 115; x < 221; x += 15) block(x, 88, 10, 40, '#ae6d39');
    block(395, 111, 6, 64, steel);
    block(327, 53, 67, 24, '#526e70');
    block(345, 178, 111, 4, '#47423f');
    block(39, 183, 553, 8, '#dbb675');
    for (const x of [266, 493]) {
      block(x, 159, 11, 22, '#78878a');
      block(x, 192, 11, 17, '#78878a');
    }
    block(56, 208, 497, 13, '#4f6571');
    function label(text, x, y, partX, partY, fromAbove) {
      g.fillStyle = '#303e48';
      g.font = '22px sans-serif';
      g.textAlign = 'center';
      g.fillText(text, x, y);
      g.strokeStyle = '#65747b';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(x, y + (fromAbove ? 6 : -23));
      g.lineTo(partX, partY);
      g.stroke();
    }
    label('الوشيعة', 142, 49, 151, 87, true);
    label('الصفيحة المهتزة', 244, 49, 284, 103, true);
    label('مغناطيس دائم', 370, 32, 365, 52, true);
    label('إبرة الطَّرق', 459, 92, 400, 148, true);
    label('ورق كربون', 550, 135, 443, 177, true);
    label('ثقب التوجيه', 282, 267, 271, 190, false);
    label('الشريط الورقي', 568, 247, 567, 191, false);
  });
  const canvas = pic.canvas;
  canvas.style.cssText = 'width:100%;height:auto;display:block';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'مخطط بنية المؤقّت الكهرطيسي ذي النقاط');
  const el = h(
    'figure',
    { style: 'margin:12px 0' },
    canvas,
    h('figcaption', { class: 'note' }, 'مخطط بنية المؤقّت الكهرطيسي ذي النقاط'),
  );
  return { el, dispose: () => pic.dispose() };
}
export default {
  id: 'handtape',
  fig: '',
  title: 'قياس السرعة بشريط ورقي نسحبه باليد',
  stampText: 'قياس',
  predict: {
    q: 'تسحب الشريط نفسه ببطء أولاً ثم بسرعة، والمؤقّت يطبع نقطة كل \u20660.02 s\u2069 دائماً. في أي جزء تكون المسافات بين النقاط أكبر؟',
    options: ['عند السحب البطيء', 'عند السحب السريع', 'متساوية في الجزأين'],
    answer: 1,
    hint: 'كيف نقدّر بهذا الصف من النقاط سرعة الشريط لحظة طُبعت النقطة E؟',
  },
  conclusion: {
    page: 27,
    rect: [63.75, 492.1, 384.8, 662.06],
    quote:
      'يمكننا التفكير هكذا: النقطة E تقع بين النقطتين D وG، ويمكننا حساب السرعة الوسطية بين D وG. وإذا لم نطلب دقة كبيرة، فلا بأس أن نعدّ هذه السرعة الوسطية تقريباً للسرعة اللحظية عند E. لكن إذا أخذنا فترة أصغر تحتوي E، مثل القطعة DF، فإن الزمن Δt اللازم للانتقال من D إلى F يصبح أقصر، والسرعة الوسطية المحسوبة من الانتقال Δx والزمن Δt بين النقطتين تمثل السرعة اللحظية للشريط عند E بدقة أكبر. وكلما اقتربت D وF من E، اقتربت السرعة الوسطية المحسوبة من السرعة اللحظية عند E.',
    why: 'المسطرة تعطي الانتقال، وفاصل الطباعة يعطي الزمن. في DG خمس فترات، وفي DF ثلاث، والقطعتان كلتاهما تحتويان E. عندما تتغير السرعة بسلاسة، فإن تقصير زمن العيّنة يعبّر عادة عن الحركة القريبة بشكل أفضل؛ لكن إذا قصُر كثيراً صار خطأ قراءة المسطرة نفسه نسبة أكبر.',
    src: 'القياس والحركة · السرعة من منحني الموقع والزمن',
  },
  create(ctx) {
    const group = new THREE.Group(),
      timer = tickerHead();
    group.add(timer.group);
    // 计时器正面（朝镜头）的电源开关和指示灯，和其他打点计时器的课一样：点开关接通、断开电源
    const showPower = powerControls(timer.group, { y: 0.02, z: 0.0362, rockerX: 0.016, lampX: -0.018 });
    const switchPick = new THREE.Mesh(
      new THREE.BoxGeometry(0.034, 0.027, 0.013),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    switchPick.position.set(0.016, 0.02, 0.042);
    switchPick.userData.pick = true;
    timer.group.add(switchPick);
    const supply = inked(new THREE.Mesh(new THREE.BoxGeometry(0.079, 0.042, 0.064), paint(0x37686d)));
    supply.position.set(0.03, 0.021, -0.095);
    group.add(supply);
    const plate = textPlate('AC  50 Hz', {
      w: 0.065,
      h: 0.023,
      color: '#33434a',
      bg: '#e7e1d1',
      font: 'bold 86px sans-serif',
    });
    plate.position.set(0, 0.003, 0.0322);
    supply.add(plate);
    for (const off of [-0.015, 0.015])
      group.add(
        polyline(
          [
            [off, 0.025, -0.034],
            [off, 0.01, -0.053],
            [0.03 + off, 0.026, -0.065],
          ].map((p) => new THREE.Vector3(...p)),
          { color: 0x42494b, width: 1.5 },
        ),
      );
    for (const [x, length] of [
      [-0.181, 0.284],
      [0.166, 0.254],
    ]) {
      const board = woodBlock(length, SLOT_Y - 0.001, 0.055);
      board.position.set(x, (SLOT_Y - 0.001) / 2, 0);
      group.add(board);
    }
    const direction = textPlate('جهة الحركة الموجبة →', {
      w: 0.135, h: 0.026, font: 'bold 72px sans-serif', color: '#294953', bg: '#f7edcf',
    });
    direction.position.set(-0.18, 0.022, 0.028);
    group.add(direction);
    const texture = canvasTex(W, H, () => {}),
      ink = texture.canvas.getContext('2d');
    const paper = new THREE.Mesh(
      new THREE.PlaneGeometry(LENGTH, WIDTH),
      new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }),
    );
    paper.rotation.x = -Math.PI / 2;
    group.add(paper);
    const ruler = rulerMesh({
      length: (0.28 * 4096) / 4080,
      width: 0.032,
      divisions: 280,
      every: 10,
      labelEvery: 20,
    });
    // 尺的两端没有相邻标号，向尺内排字，使 0 和 28 都能完整读出。
    const face = ruler.material[2].map;
    const scaleInk = face.canvas.getContext('2d');
    const { width, height } = face.canvas;
    scaleInk.font = 'bold ' + Math.round(height * 0.32) + 'px sans-serif';
    for (const [label, x, align] of [
      ['0', 8, 'left'],
      ['28', width - 8, 'right'],
    ]) {
      const room = scaleInk.measureText(label).width + 8;
      scaleInk.fillStyle = '#f5f1e6';
      scaleInk.fillRect(align === 'left' ? 0 : width - room, height * 0.45, room, height * 0.55);
      scaleInk.fillStyle = '#1d2433';
      scaleInk.textAlign = align;
      scaleInk.fillText(label, x, height * 0.82);
    }
    face.needsUpdate = true;
    ruler.position.set(ZERO + LENGTH / 2, 0.002, RULE_Z);
    group.add(ruler);
    const grip = new THREE.Group();
    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(0.031, 0.012, WIDTH),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    hit.userData.pick = true;
    grip.add(hit);
    // 留出纸带折起的一端，手抓的位置在计时器的压纸桥外。
    const folded = new THREE.Mesh(
      new THREE.PlaneGeometry(0.021, WIDTH),
      paint(0xf5d99d, { side: THREE.DoubleSide }),
    );
    folded.rotation.order = 'ZXY';
    folded.rotation.x = -Math.PI / 2;
    folded.rotation.z = -0.32;
    folded.position.set(-0.005, 0.0036, 0);
    hit.add(folded);
    group.add(grip);
    grip.add(paper);
    paper.position.x = LENGTH / 2 - 0.015;
    const point = (x, y, z) => new THREE.Vector3(x, y, z);
    const home = point(0.06, SLOT_Y, 0);
    const threaded = point(0.015 - LEAD, SLOT_Y, 0);
    const extracted = point(0.015 - LENGTH - 0.043, SLOT_Y, 0);
    const ruled = point(ZERO - LEAD + 0.015, 0.004, LANE);
    const foot = woodBlock(0.045, 0.012, 0.04);
    foot.position.set(-0.024, 0.006, 0.047);
    group.add(foot);
    const bolt = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.009, 6), paint(0x788390)));
    bolt.position.set(-0.024, 0.021, 0.05);
    group.add(bolt);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.001, 0.002), paint(0x384147));
    slot.position.y = 0.0046;
    bolt.add(slot);
    const guide = new THREE.Mesh(
      new THREE.PlaneGeometry(LENGTH, WIDTH),
      new THREE.MeshBasicMaterial({ color: 0xcac5b7, transparent: true, opacity: 0.38 }),
    );
    guide.rotation.x = -Math.PI / 2;
    guide.position.set(ruled.x + LENGTH / 2 - 0.015, 0.001, LANE);
    group.add(guide);

    let phase, ui, trace, segment, origin, powered, returning, records, near;
    let reading, counts, values, firstColumn, rawReadings;
    const anatomy = constructionDiagram();
    const estimates = [];
    const graph = chart({
      x: { label: 't / s', min: 0, max: 0.2 },
      y: { label: 'v / (m/s)', min: 0, max: 0.1 },
      fit: true,
      height: 125,
      series: [{ points: estimates, line: false, dots: true }],
      legend: 'نعدّ أول نقطة ابتعدت لحظة الصفر. كل نقطة في الرسم تمثل تقديراً لسرعة النقطة E، والقيمة الموجبة تعني أن الشريط يتحرك نحو اليسار.',
    });
    const now = () => performance.now() / 1000;
    const pulled = () => threaded.x - grip.position.x;
    const atPullLimit = () => grip.position.x <= threaded.x - LIMIT;
    const steps = [
      ['fix', 'ثبّت المؤقّت', 'ابحث عن الوشيعة النحاسية اللون وإبرة الطَّرق، وشدّ البرغي أمام القاعدة لتثبيت المؤقّت.'],
      ['install', 'ركّب الشريط', 'ثُبّتت القاعدة. أدخل رأس الشريط من اليمين نحو اليسار عبر ثقب التوجيه، حتى يظهر طرفه الأيسر.'],
      ['mark', 'شغّل التيار واسحب الشريط', 'رُكّب الشريط. انقر على القاطعة لتشغيل التيار، فتبدأ إبرة الطَّرق بطباعة النقاط.'],
      ['take', 'انزع الشريط', 'انطفأ المصباح. تابع سحب الشريط نحو اليسار حتى يخرج طرفه الأيمن من ثقب التوجيه.'],
      ['count', 'عُدّ النقاط واحسب الزمن', 'اختر على الشريط جزءاً نقاطه واضحة، وانقر عليه لتكبيره.'],
      ['measure', 'قِس الانتقال', 'اقرأ بالمسطرة موضعي D وG، واحسب الانتقال DG.'],
      ['short', 'قدّر السرعة اللحظية', 'احتفظ بقراءة D، ثم قِس القطعة الأقصر DF.'],
    ];
    function target() {
      if (near || returning || phase === 'retry') return null;
      if (phase === 'fix') return bolt;
      if (phase === 'mark' && (!powered || segment || atPullLimit())) return timer.group;
      if (['select', 'read'].includes(phase)) return paper;
      return hit;
    }
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: steps.map(([id, title, todo]) => ({ id, title, todo, target })),
    });
    const say = (msg) => bar.say(msg);
    function draw() {
      ink.fillStyle = '#f8dfac';
      ink.fillRect(0, 0, W, H);
      ink.fillStyle = '#b89358';
      ink.fillRect(0, 0, W, 3);
      ink.fillRect(0, H - 3, W, 3);
      const px = (x) => ((LEAD + x) / LENGTH) * W;
      ink.fillStyle = '#39352d';
      for (const m of trace?.marks || []) {
        ink.beginPath();
        ink.ellipse(px(m.x), 138, 4.5, (((4.5 * H) / W) * LENGTH) / WIDTH, 0, 0, 2 * Math.PI);
        ink.fill();
      }
      if (phase === 'read') {
        const labels = [
          [0, 'D', 75, 'right'],
          [1, 'E', 230, 'left'],
          [5, 'G', 75, 'left'],
        ];
        if (reading >= 2) labels.push([3, 'F', 65, 'right']);
        for (const [i, label, y, align] of labels) {
          const x = px(segment[i].x);
          ink.fillStyle = '#275965';
          ink.fillRect(x - 1.5, Math.min(y + 4, 138), 3, Math.abs(138 - y - 4));
          ink.font = 'bold 50px sans-serif';
          ink.textAlign = align;
          ink.fillText(label, x + (align === 'right' ? -3 : 3), y);
        }
      }
      texture.needsUpdate = true;
    }
    const field = h('input', { type: 'number', step: 'any', inputmode: 'decimal', style: 'width:5.5em' });
    const label = h('label', { for: 'handtape-value' });
    field.id = 'handtape-value';
    const submit = h('button', { class: 'go ghost', type: 'submit' }, 'سجّل');
    const form = h(
      'form',
      {
        onsubmit(e) {
          e.preventDefault();
          record();
        },
      },
      label,
      field,
      submit,
    );
    const header = h(
      'select',
      { 'aria-label': 'ترتيب الزمن والانتقال' },
      ...['اختر العمود', 'الزمن \u2066/ s\u2069', 'الانتقال \u2066/ mm\u2069'].map((t, i) => h('option', { value: i }, t)),
    );
    const design = h('label', {}, 'بعد اسم الفترة سجّل أولاً ', header);
    header.onchange = () => {
      if (!Number(header.value)) return;
      firstColumn = Number(header.value);
      const cols = ['الزمن \u2066/ s\u2069', 'الانتقال \u2066/ mm\u2069'];
      if (firstColumn === 2) cols.reverse();
      records = table(['لحظة E \u2066/ s\u2069', 'الفترة', ...cols, 'السرعة الوسطية \u2066/ (m/s)\u2069'], {
        note: 'نختار جهة اليسار موجبة. طُبعت النقاط على الشريط من اليسار إلى اليمين بالترتيب، والفرق بين قراءتي المسطرة لنقطتين يعطي مقدار الانتقال.',
      });
      ui.data.prepend(records.el);
      say('تحدّد رأس الجدول. عُدّ كم فترة طباعة بين D وG.');
      fields();
    };
    const work = h('p', { class: 'note', style: 'color:#394955;font-size:14px;line-height:1.55' });
    const status = ['عدد فترات DG', 'قراءة المسطرة عند D \u2066/ mm\u2069', 'قراءة المسطرة عند G \u2066/ mm\u2069', 'عدد فترات DF', 'قراءة المسطرة عند F \u2066/ mm\u2069'];
    function fields() {
      design.hidden = !(near && !firstColumn);
      form.hidden = !(near && firstColumn && reading < 5);
      label.textContent = (status[reading] || '') + ' ';
      field.setAttribute('aria-label', status[reading] || 'القراءة');
      field.value = '';
    }
    function record() {
      if (form.hidden) return;
      const n = reading === 0 || reading === 3 ? Number(field.value) : Math.round(Number(field.value) * 10) / 10;
      if (!field.value || !Number.isFinite(n)) return say('اكتب أولاً عدد الفترات الذي عددته أو قيمة التدريجة التي قرأتها.');
      if (reading === 0 || reading === 3) {
        const j = reading === 0 ? 5 : 3;
        if (n !== j) return say('الفترة الواحدة هي ما بين نقطتين متجاورتين. ابدأ من D، وعُدّ فترة فترة حتى النهاية.');
        counts.push(n);
        if (reading === 0) bar.done('count');
        say(
          n +
            ' فترات، مدتها ⁦' +
            n +
            ' × 0.02 s = ' +
            (n * PERIOD).toFixed(2) +
            ' s\u2069.' +
            (reading === 0 ? 'اقرأ المسطرة تحت النقطة D. الأرقام على المسطرة بالسنتيمتر، وكل قسم صغير \u20661 mm\u2069، وقدّر حتى \u20660.1 mm\u2069.' : 'اقرأ المسطرة عند النقطة F، واطرح منها قراءة D.'),
        );
      } else {
        const j = reading === 1 ? 0 : reading === 2 ? 5 : 3;
        const diff = n - segment[j].x * 1000;
        if (Math.abs(diff) > 0.7)
          return say('القراءة ' + (diff > 0 ? 'أكبر من الصحيح' : 'أصغر من الصحيح') + '. صوّب نحو مركز النقطة، و\u20661 cm\u2069 على المسطرة يُكتب \u206610 mm\u2069.');
        values.push(n);
        if (reading === 1) {
          rawReadings = h('span');
          work.append(rawReadings, h('br'));
        }
        rawReadings.textContent = 'قراءات المسطرة \u2066(mm)\u2069　' +
          values.map((value, i) => ['D', 'G', 'F'][i] + ' ' + value.toFixed(1)).join('　');
        if (reading === 1) say('سُجّلت قراءة D. اقرأ المسطرة نفسها تحت النقطة G.');
        else {
          const name = reading === 2 ? 'DG' : 'DF';
          const dx = +(n - values[0]).toFixed(1),
            dt = counts[counts.length - 1] * PERIOD,
            v = dx / 1000 / dt;
          const cells = [dt.toFixed(2), dx.toFixed(1)];
          if (firstColumn === 2) cells.reverse();
          const firstMoving = trace.marks.find((m) => m.x > trace.marks[0].x);
          const time = (segment[1].tick - firstMoving.tick) * PERIOD;
          records.add([time.toFixed(2), name, ...cells, v.toFixed(3)]);
          if (reading === 4) {
            const old = estimates.find((p) => p[0] === time);
            if (old) old[1] = v;
            else estimates.push([time, v]);
            graph.el.hidden = false;
            graph.draw();
          }
          work.append(
            h(
              'span',
              {},
              name +
                ': (' +
                n.toFixed(1) +
                ' − ' +
                values[0].toFixed(1) +
                ') mm = ' +
                dx.toFixed(1) +
                ' mm؛ ' +
                (dx / 1000).toFixed(4) +
                ' m ÷ ' +
                dt.toFixed(2) +
                ' s ≈ ' +
                v.toFixed(3) +
                ' m/s.',
            ),
            h('br'),
          );
          bar.done(reading === 2 ? 'measure' : 'short');
          say(
            reading === 2
              ? 'السرعة الوسطية في DG تقدير تقريبي لسرعة E. انتقل الآن إلى القطعة الأقصر DF، وعُدّ فتراتها أولاً.'
              : 'تحتوي DF النقطة E، وزمنها أقصر، فسرعتها الوسطية تصف حركة أقرب إلى E. يمكنك كشف الاستنتاج.',
          );
        }
      }
      reading++;
      fields();
      draw();
    }
    function inspect(ray) {
      if (phase === 'select' || reading === 5) {
        if (reading === 5) {
          reading = 0;
          values = [];
          counts = [];
        }
        const contact = ray?.intersectObject(paper)[0];
        if (contact) segment = comparison(trace.marks, group.worldToLocal(contact.point.clone()).x - ZERO);
        phase = 'read';
        draw();
      }
      near = true;
      bar.near(true);
      ctx.look(
        [ZERO + (segment[0].x + segment[5].x) / 2, 0.004, (LANE + RULE_Z) / 2],
        [0, 1, 0.001],
        Math.max(0.16, (segment[5].x - segment[0].x + 0.04) * 2.2),
        leave,
      );
      if (!firstColumn) say('حُدّد هذا الجزء من النقاط. اختر ترتيب عمودي الزمن والانتقال، ثم عُدّ النقاط.');
      else if (reading < 5) say('تابع التسجيل' + status[reading] + '.');
      fields();
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      fields();
      if (reading === 5) say('انقر على موضع آخر من الشريط، لتقدّر السرعة في لحظة أخرى.');
      else say('انقر على الشريط، واقترب لترى النقاط وتدريجات المسطرة.');
    }
    function fix() {
      bolt.rotation.y = Math.PI / 2;
      bolt.position.y = 0.0165;
      phase = 'install';
      anatomy.el.hidden = true;
      bar.done('fix');
    }
    function toggle() {
      if (!powered) {
        powered = true;
        origin = now();
        trace = handTrace(origin, pulled());
        say('أضاء المصباح. نختار جهة اليسار موجبة؛ أمسك الطرف الأيسر للشريط واسحبه أفقياً نحو اليسار، وجرّب تغيير سرعة يدك.');
      } else {
        trace.sample(now(), pulled());
        powered = false;
        segment = comparison(trace.marks);
        phase = 'extract';
        bar.done('mark');
        if (!segment) say('قُطع التيار. النقاط لا تكفي لتمييز ست نقاط متتالية؛ اسحب هذا الشريط نحو اليسار وأخرجه أولاً.');
      }
      draw();
    }
    function rebound(to, msg) {
      returning = { from: grip.position.clone(), to, elapsed: 0 };
      say(msg);
    }
    let start,
      held = false,
      lastMove = 0;
    const gripDrag = {
      obj: hit,
      anchor: grip,
      keepOffset: true,
      plane: 'xz',
      offset: SLOT_Y,
      enabled: () => !returning && ['install', 'mark', 'extract', 'lay'].includes(phase),
      hint: () =>
        phase === 'install'
          ? 'اسحب نحو اليسار: عبر ثقب التوجيه'
          : phase === 'lay'
            ? 'اسحب نحو الأمام: ضعه بجانب المسطرة'
            : phase === 'extract'
              ? 'اسحب نحو اليسار: أخرج الشريط'
              : 'اسحب نحو اليسار: اسحب الشريط',
      onStart() {
        start = grip.position.clone();
        held = true;
        lastMove = now();
        if (powered) trace.sample(lastMove, pulled());
      },
      onDrag(p) {
        lastMove = now();
        if (phase === 'lay') {
          // 指针射线与纸带实际移动的表面相交：先离开木轨，再沿斜面落到尺旁。
          const eye = group.worldToLocal(ctx.camera.getWorldPosition(new THREE.Vector3()));
          const ray = p.clone().sub(eye);
          const slope = (ruled.y - SLOT_Y) / 0.035;
          const atY = (y) => eye.clone().addScaledVector(ray, (y - eye.y) / ray.y);
          let dest = p;
          if (p.z > 0.05) {
            const t = (SLOT_Y + slope * (eye.z - 0.05) - eye.y) / (ray.y - slope * ray.z);
            dest = eye.clone().addScaledVector(ray, t);
            if (dest.z >= 0.085) dest = atY(ruled.y);
          }
          const z = clamp(dest.z, 0, LANE + 0.022);
          const clearance = clamp((z - 0.039) / 0.022, 0, 1);
          grip.position.set(
            clamp(dest.x, extracted.x, extracted.x + (home.x - extracted.x) * clearance),
            SLOT_Y + (ruled.y - SLOT_Y) * clamp((z - 0.05) / 0.035, 0, 1),
            z,
          );
        } else {
          const lower = phase === 'install' ? threaded.x : phase === 'extract' ? extracted.x : threaded.x - LIMIT;
          grip.position.x = clamp(p.x, lower, phase === 'install' ? home.x : start.x);
          if (powered) {
            trace.sample(now(), pulled());
            draw();
          }
        }
      },
      onEnd(moved) {
        held = false;
        if (!moved) return;
        if (phase === 'install') {
          if (grip.position.x > threaded.x + 0.003)
            return rebound(home, 'رأس الشريط لم يخرج بعد. ادفعه على امتداد المجرى نحو اليسار، حتى يظهر طرفه الأيسر.');
          grip.position.copy(threaded);
          phase = 'mark';
          bar.done('install');
        } else if (phase === 'mark') {
          if (!powered) return rebound(start, 'المصباح لم يضئ، فلا نقاط على الشريط المسحوب. شغّل التيار أولاً.');
          trace.sample(now(), pulled());
          segment = comparison(trace.marks);
          if (segment) say('ترك الشريط صفاً من النقاط. بعد انتهاء الطباعة انقر على القاطعة فوراً لقطع التيار.');
          else if (atPullLimit()) say('سُحب الشريط إلى آخره، والنقاط الواضحة لا تكفي. اقطع التيار أولاً، وانزع الشريط وضعه مستوياً، ثم استبدل به شريطاً جديداً واسحبه أبطأ.');
          else say('النقاط الواضحة لا تكفي بعد. تابع سحب جزء آخر بثبات، ثم اقطع التيار.');
        } else if (phase === 'extract') {
          if (grip.position.x > extracted.x + 0.002) return say('الطرف الأيمن ما زال في الثقب. تابع السحب نحو اليسار حتى يخرج الشريط كله.');
          phase = 'lay';
          guide.visible = true;
          say('خرج الشريط من المؤقّت. اسحبه إلى الشريط الفاتح بجانب المسطرة، وضعه مستوياً ثم عُدّ النقاط.');
        } else if (phase === 'lay') {
          if (Math.abs(grip.position.z - LANE) > 0.014 || Math.abs(grip.position.x - ruled.x) > 0.025)
            return rebound(extracted, 'الشريط لم يُحاذَ بعد. اجعل طرفي الشريط يحاذيان طرفي الشريط الفاتح بجانب المسطرة.');
          grip.position.copy(ruled);
          guide.visible = false;
          if (!segment) {
            phase = 'retry';
            say('ليس على هذا الشريط نقاط متتالية واضحة بما يكفي. استبدل به شريطاً جديداً، وشغّل التيار واسحب جزءاً آخر.');
            retry.hidden = false;
          } else {
            phase = 'select';
            bar.done('take');
          }
        }
      },
    };
    const pointer = draggable(group, [gripDrag], {
      tip: ctx.tag('', 'pill'),
      taps: [
        { obj: bolt, enabled: () => phase === 'fix', hint: 'انقر: شدّ البرغي', onTap: fix },
        {
          obj: switchPick,
          enabled: () => phase === 'mark' && !returning,
          hint: () => (powered ? 'انقر: اقطع التيار' : 'انقر: شغّل التيار'),
          onTap: toggle,
        },
        {
          obj: paper,
          enabled: () => !near && ['select', 'read'].includes(phase),
          hint: 'انقر: اقترب من النقاط',
          onTap: inspect,
        },
      ],
    });
    function newTape() {
      phase = 'install';
      trace = segment = returning = null;
      powered = near = false;
      reading = firstColumn = 0;
      values = [];
      counts = [];
      estimates.length = 0;
      graph.el.hidden = true;
      graph.draw();
      grip.position.copy(home);
      guide.visible = false;
      retry.hidden = true;
      header.value = '0';
      records?.el.remove();
      work.replaceChildren();
      fields();
      draw();
      bar.undo(...steps.slice(1).map((s) => s[0]));
      bar.say(null);
    }
    const retry = h('button', { class: 'go ghost', onclick: newTape }, 'شريط جديد');
    function reset() {
      newTape();
      phase = 'fix';
      anatomy.el.hidden = false;
      bolt.rotation.y = 0;
      bolt.position.y = 0.021;
      ctx.back();
      bar.near(false);
      bar.undo('fix');
      ui?.relock();
    }
    reset();
    const dragTo = (name, to) => ({ name, drag: hit, to });
    const qaStep = (spec) => {
      const [step] = qaFlow(pointer, [spec]);
      return spec.run ? { ...step, run: spec.run } : step;
    };
    function pullUntilMarked() {
      if (!powered || phase !== 'mark' || returning) throw Error('الشريط غير جاهز للسحب مع التيار');
      gripDrag.onStart();
      const from = grip.position.clone(), began = now();
      function move() {
        if (!held || !powered || phase !== 'mark') return;
        // 以 0.2 m/s 拉带，让计时器按真实经过的时间打点。
        gripDrag.onDrag(point(from.x - 0.2 * (now() - began), SLOT_Y, 0));
        if (comparison(trace.marks) || atPullLimit()) gripDrag.onEnd(true);
        else requestAnimationFrame(move);
      }
      move();
    }
    function layTarget() {
      // onDrag 接收抓取平面上的坐标；沿视线把尺旁的落点投回该平面。
      const eye = group.worldToLocal(ctx.camera.getWorldPosition(new THREE.Vector3()));
      return eye.clone().lerp(ruled, (SLOT_Y - eye.y) / (ruled.y - eye.y));
    }
    const input = (name, getValue) => ({
      name,
      run() {
        field.value = String(getValue());
        submit.click();
      },
    });
    const mm = (j) => Math.round(segment[j].x * 10000) / 10;
    const root = new THREE.Group();
    root.add(group);
    return {
      group: root,
      size: { w: 0.71, d: 0.34, h: 0.085 },
      view: { elev: 32, azim: 0, lookY: 0.33 },
      toggles: ['steps'],
      reset,
      pointer: {
        items: () => pointer.items().filter((i) => i.enabled()),
        down(ray, e) {
          const took = pointer.down(ray, e);
          if (took && ui?.step === 0) ui.go(1);
          return took;
        },
        move(ray, e) {
          return ui?.step === 1 && pointer.move(ray, e);
        },
        up: (ray, e) => pointer.up(ray, e),
      },
      mount(panel) {
        ui = panel;
        bar.attach({ ...ui, need: () => ui.need('') });
        ui.status('يمر في الوشيعة تيار متناوب تواتره \u206650 Hz\u2069، فتحرّك الصفيحة المهتزة إبرة الطَّرق، فتترك نقطة على الشريط عبر ورق الكربون كل \u20660.02 s\u2069.');
        ui.controls.append(anatomy.el, design, form, retry);
        ui.data.append(work, graph.el, h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        const source = ui.el.querySelector('.answer .src');
        source.style.paddingRight = '85px';
        source.style.minHeight = '46px';
        fields();
      },
      update(dt) {
        direction.visible = !near;
        if (powered && (!held || now() - lastMove > 0.065)) trace.sample(now(), pulled());
        timer.update(powered, powered ? now() - origin : 0);
        showPower(powered);
        if (returning) {
          returning.elapsed += dt;
          const t = Math.min(1, returning.elapsed / 0.38);
          grip.position.lerpVectors(returning.from, returning.to, 1 - (1 - t) ** 2);
          if (t === 1) returning = null;
        }
        bar.update(dt);
      },
      dispose() {
        anatomy.dispose();
        pointer.dispose();
        bar.dispose();
        texture.dispose();
      },
      debug: {
        bar,
        qa: [
          { name: 'ثبّت القاعدة', tap: bolt },
          dragTo('أدخل الشريط', threaded),
          dragTo('سحب الشريط دون تيار', point(threaded.x - 0.038, SLOT_Y, 0)),
          { name: 'شغّل التيار', tap: switchPick },
          { ...dragTo('اسحب الشريط أفقياً', point(threaded.x - LIMIT, SLOT_Y, 0)), run: pullUntilMarked },
          { name: 'تحقق من النقاط', run() {
            if (!segment) throw Error('بعد السحب الأفقي لا توجد ست نقاط متتالية مميزة');
          } },
          { name: 'اقطع التيار', tap: switchPick },
          dragTo('أخرج الشريط', extracted),
          dragTo('ضعه مستوياً بجانب المسطرة', layTarget),
          { name: 'اختر جزءاً واقترب', tap: paper },
          {
            name: 'صمّم رأس الجدول',
            run() {
              header.value = '1';
              header.dispatchEvent(new Event('change'));
            },
          },
          input('عدّ النقاط على أنها فترات', () => 6),
          input('عُدّ فترات DG', () => 5),
          input('قراءة خاطئة لـ D', () => mm(0) + 10),
          input('اقرأ D', () => mm(0)),
          input('اقرأ G', () => mm(5)),
          input('عُدّ فترات DF', () => 3),
          input('اقرأ F', () => mm(3)),
          {
            name: 'اعرض الاستنتاج',
            run() {
              if (!bar.finished || records.rows.length !== 2) throw Error('لم يكتمل القياسان');
              ui.go(2);
              ui.el.querySelector('.flap-front').click();
            },
          },
        ].map(qaStep),
      },
    };
  },
};
