// 必修一图 2.4-2：同一计时器、同一把尺，改变实际下落重物的质量。
import * as THREE from 'three';
import { fallingRig, X, BASE, LEAD, TRAVEL, L, WIDTH, ZERO, LANE } from './kit/ticker/fallRig.js';
import { fallingTape } from './kit/ticker/fall.js';
import { fallQuartets, compareIntervals, STRIDE } from './kit/ticker/fallAcceleration.js';
import { PERIOD } from './kit/ticker/motion.js';
import { paint } from '../live/ink.js';
import { textPlate } from './kit/props.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { chart, h, note, table } from './kit/ui.js';

const DRAG = 0.015,
  T = STRIDE * PERIOD;
export default {
  id: 'fallacceleration',
  fig: '',
  title: 'دراسة السقوط الحر بشريط المؤقّت',
  stampText: 'قياس',
  predict: {
    q: 'يسقط ثقل من السكون، فهل يزداد تسارعه أكثر فأكثر؟',
    options: ['يزداد أكثر فأكثر', 'يبقى ثابتاً تقريباً', 'ينقص أكثر فأكثر'],
    answer: 1,
    hint: 'قِسه بشريط المؤقّت، ثم استبدل به ثقلاً أثقل وقارن.',
  },
  conclusion: {
    page: 53, rect: [57.78, 98.12, 378.84, 182.5],
    quote: 'تبيّن نتائج التجارب على أجسام مختلفة أن تسارع السقوط الحر لكل الأجسام واحد في المكان نفسه، ويُسمّى هذا التسارع تسارع السقوط الحر، أو تسارع الجاذبية، ويُرمز له عادة بـ g.',
    why: 'في الشريطين تزداد السرعة المقيسة بانتظام تقريباً مع الزمن. وبعد تغيير الكتلة يبقى التسارع المقيس متقارباً. وللشريط مقاومة، فالقياس يعكس السقوط الحر تقريبياً.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const rig = fallingRig({ mass: 150, powerSwitch: true, onPage: true });
    const { group, head, showPower, switchPick, jaw, weight, tape, tex, ink, ruler, massPlate, vertical, flat } = rig;
    const ledge = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.004, 48), paint(0xaa8450));
    ledge.position.y = -0.037;
    weight.add(ledge);
    const ring = new THREE.Group();
    const ringMesh = new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          [0.0216, -0.007],
          [0.029, -0.007],
          [0.029, 0.007],
          [0.0216, 0.007],
          [0.0216, -0.007],
        ].map(([x, y]) => new THREE.Vector2(x, y)),
        48,
      ),
      paint(0x9c865d),
    );
    ring.add(ringMesh);
    const ringLabel = textPlate('+100 g', { w: 0.04, h: 0.014, font: 'bold 150px sans-serif', bg: '#e8c58d' });
    ringLabel.position.set(0, 0, 0.0292);
    ring.add(ringLabel);
    group.add(ring);
    const v = (x, y, z) => new THREE.Vector3(x, y, z);
    const rack = v(-0.13, 0.008, 0);
    const rest = v(X, BASE - TRAVEL, 0);
    const top = v(X, BASE, 0);
    const hanging = v(X, rest.y + L / 2, 0);
    const laid = v(ZERO - LEAD + L / 2, 0.004, LANE);
    const seat = () => v(X, weight.position.y - 0.028, 0);
    const root = new THREE.Group();
    root.add(group);

    function pick(parent, w, height, depth, x, y, z) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, height, depth), new THREE.MeshBasicMaterial({ visible: false }));
      mesh.userData.pick = true;
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    }
    const clipPick = pick(jaw, 0.054, 0.03, 0.025, 0.019, 0, 0);
    const weightPick = pick(weight, 0.055, 0.042, 0.05, 0, -0.028, 0);
    const ringPick = pick(ring, 0.061, 0.023, 0.058, 0, 0, 0);
    // 拿住纸带中央，它从竖直面移到前方的尺边。纸带中心走的平面包含两处实物位置。
    const tapePick = pick(tape, 0.10, WIDTH * 1.3, 0.006, 0, 0, 0);
    const tapePlane = new THREE.Plane().setFromNormalAndCoplanarPoint(v(0, LANE, hanging.y - laid.y).normalize(), hanging);
    const slot = new THREE.Mesh(new THREE.PlaneGeometry(L + 0.006, WIDTH + 0.006), new THREE.MeshBasicMaterial({ color: 0xd6c9ac }));
    slot.rotation.x = -Math.PI / 2;
    slot.position.copy(laid).y = 0.0004;
    group.add(slot);

    // 在尺身两端留白，零刻线和纸带的打点原点在同一个局部坐标。
    const rulerMap = ruler.material[2].map, cv = rulerMap.image;
    const rulerLength = 0.35, rulerLead = 0.01;
    ruler.scale.x = rulerLength / ruler.geometry.parameters.width;
    ruler.position.x = ZERO - rulerLead + rulerLength / 2;
    const pen = cv.getContext('2d');
    pen.fillStyle = '#f4eddb';
    pen.fillRect(0, 0, cv.width, cv.height);
    pen.fillStyle = '#283139';
    pen.textAlign = 'center';
    pen.font = '600 54px sans-serif';
    for (let mm = 0; mm <= 330; mm++) {
      const x = (rulerLead + mm / 1000) / rulerLength * cv.width;
      pen.fillRect(x - 0.9, 0, 1.8, cv.height * (mm % 10 === 0 ? 0.43 : mm % 5 === 0 ? 0.31 : 0.2));
      if (mm % 10 === 0) pen.fillText(String(mm), x, cv.height * 0.68);
    }
    pen.fillText('mm', cv.width * 0.96, cv.height * 0.93);
    rulerMap.needsUpdate = true;

    const phases = [['drop', 'اطبع الشريط الأول'], ['read', 'قِس تسارع السقوط'], ['change', 'استبدل الثقل واطبع من جديد'], ['compare', 'قارن القياسين']];
    let ui, target, phase, run, on = false, added = false, near = false, released, powerAt;
    let start = null, restStamp = false, returning = null, dragRay, tapeOffset;
    const sets = [[], []];
    const index = () => Number(added);
    const values = () => sets[index()];
    const mass = () => added ? 250 : 150;
    const pointMM = k => run.marks[start + k * STRIDE].x * 1000;
    const bar = lessonBar({ ...ctx, group, back: leave, steps: phases.map(([id, title]) => ({ id, title, todo: title, target: () => target })) });
    const rows = table(['الثقل', 'P₀', 'P₁', 'P₂', 'P₃']);
    const series = ['#27636c', '#a15338'].map((color, i) => ({ points: [], dots: true, color, dash: !!i }));
    const graph = chart({ x: { label: 't / s', min: 0, max: 0.18, ticks: [0, 0.03, 0.09, 0.15] },
      y: { label: 'v / (m/s)', min: 0, max: 2.5, ticks: [0, 1, 2] }, series, height: 135 });
    const formula = h('div', { style: 'font-size:14px;line-height:1.55;font-variant-numeric:tabular-nums' });
    const field = h('input', { type: 'number', inputmode: 'decimal', step: 'any', required: true, style: 'width:6em;margin:0 8px;padding:4px' });
    const label = h('span');
    const reread = h('button', { class: 'go ghost', hidden: true, onclick: rereadTape }, 'أعِد قراءة هذا الشريط');
    const submit = h('button', { type: 'submit', class: 'go', style: 'width:auto;margin:0' }, 'سجّل');
    const detail = h('canvas', { width: 336, height: 144, style: 'display:block;width:100%;height:auto;margin:0 0 4px' });
    const form = h('form', { hidden: true, onsubmit(e) { e.preventDefault(); read(field.valueAsNumber); } }, detail, h('label', {}, label, field), submit);
    function recordSheet() {
      reread.hidden = phase !== 'bench' || values().length !== 4;
      rows.clear();
      formula.replaceChildren();
      sets.forEach((positions, i) => {
        const { steps, estimates } = compareIntervals(positions);
        const g = i ? 250 : 150;
        series[i].points = steps.map((s, k) => [(k + 0.5) * T, s / (1000 * T)]);
        if (!positions.length) return;
        rows.add([g + ' g', ...Array.from({ length: 4 }, (_, k) => positions[k] === undefined ? '—' : String(positions[k]))]);
        if (positions.length === 4) {
          const a = (estimates[0] + estimates[1]) / 2;
          formula.append(h('p', {}, h('b', {}, g + ' g'), '　الانتقالات في أزمنة متساوية ' + steps.map(s => +s.toFixed(1)).join('، ') + ' mm', h('br'),
            'a = (s₃ − s₁)/(2T²) ≈ (' + (+steps[2].toFixed(1)) + ' − ' + (+steps[0].toFixed(1)) + ') × 10⁻³ / (2 × 0.06²) ≈ ' + a.toFixed(2) + ' m/s²'));
        }
      });
      graph.draw();
    }
    function guide(text, obj = null) { target = obj; bar.say(text); }
    function next() {
      if (phase === 'ready') {
        if (sets[0].length === 4 && !added) return guide('اسحب الثقل الإضافي \u2066100 g\u2069 إلى الثقل، وقِس مرة أخرى من الارتفاع نفسه.', ringPick);
        return on ? guide('أضاء المصباح الأخضر. انقر على الملقط العلوي لتحرّر الشريط، فيسقط الثقل من السكون.', clipPick)
          : guide('انقر على قاطعة المؤقّت. وبعد أن يضيء المصباح الأخضر أفلت، لتسجّل عملية السقوط.', switchPick);
      }
      if (phase === 'fall') return guide(on ? 'يسقط الثقل جاراً الشريط، ويطبع المؤقّت نقطة كل \u20660.02 s\u2069.' : 'المؤقّت غير مشغّل، فلم يترك الشريط نقاطاً عند مروره.');
      if (phase === 'landed') {
        if (on) return guide('سقط الثقل على الوسادة. أطفئ المؤقّت الآن، لتنهي الطباعة.', switchPick);
        return guide((run.marks.length ? 'انتهت الطباعة.' : 'لا توجد على الشريط نقاط للسقوط.') + 'اسحب الجزء الأوسط من الشريط إلى المجرى الفاتح بجانب المسطرة.', tapePick);
      }
      if (start === null) return guide((run.marks.length ? 'النقاط المتتالية قليلة جداً، فلا يمكن قياس ثلاثة انتقالات.' : 'لا يوجد على هذا الشريط تسجيل للسقوط.') + 'اسحب الثقل نحو الأعلى عائداً، واستبدل الشريط، وشغّل المؤقّت أولاً ثم أفلت.', weightPick);
      if (values().length === 4) {
        if (added) return guide('ميلا خطي السرعة في المرتين متقاربان: صار الثقل أثقل، وبقي تسارع السقوط نفسه تقريباً. يمكنك كشف الاستنتاج.');
        return guide('نقاط السرعة الثلاث قريبة من مستقيم واحد، فتسارع السقوط ثابت تقريباً. اسحب الثقل نحو الأعلى عائداً، واستعد لتغيير الكتلة.', weightPick);
      }
      if (near) return guide('اقرأ التدريجة المليمترية التي يشير إليها خط P' + values().length + '، وقدّر حتى ⁦0.1 mm⁩.');
      guide('خذ نقطة كل ثلاث فترات طباعة. انقر على الشريط لتقترب، واقرأ أربعة مواضع، وقارن الانتقالات في ثلاث فترات مدة كل منها \u20660.06 s\u2069.', tape);
    }
    function draw() {
      const { width: w, height: h } = tex.canvas;
      const px = m => (LEAD + m) / L * w;
      ink.fillStyle = '#fff9e9';
      ink.fillRect(0, 0, w, h);
      const dot = x => { ink.beginPath(); ink.arc(px(x), h * 0.50, 6, 0, 2 * Math.PI); ink.fill(); };
      ink.fillStyle = '#39352d';
      if (restStamp) dot(0);
      run.marks.forEach(m => dot(m.x));
      if (start !== null) for (let k = 0; k < 4; k++) {
        const x = px(pointMM(k) / 1000);
        ink.fillStyle = k === values().length ? '#a15338' : '#27636c';
        ink.textAlign = 'center';
        ink.font = 'bold 64px sans-serif';
        ink.fillText('P' + k, x, 76);
        ink.fillRect(x - 1.1, h * 0.56, 2.2, h * 0.44);
      }
      tex.needsUpdate = true;
    }
    function placeRing() {
      ring.position.copy(added ? seat() : rack);
      massPlate.visible = !added;
      ringLabel.visible = !added;
      totalLabel.visible = added;
    }
    const totalLabel = textPlate('250 g', { w: 0.044, h: 0.017, bg: '#e8c58d', font: 'bold 175px sans-serif' });
    totalLabel.position.set(0, 0, 0.03);
    ring.add(totalLabel);
    function fresh() {
      reread.hidden = true;
      phase = 'ready'; start = null; restStamp = false;
      run = fallingTape(mass() / 1000, DRAG, TRAVEL);
      weight.position.copy(top);
      placeRing();
      tape.position.set(X, BASE + L / 2, 0);
      tape.quaternion.copy(vertical);
      jaw.rotation.y = 0;
      draw(); next();
    }
    function switchPower() {
      on = !on;
      const t = performance.now() / 1000;
      if (on) powerAt = t;
      if (on && phase === 'ready') { restStamp = true; draw(); }
      if (phase === 'fall') run.power(on, t - released);
      showPower(on); next();
    }
    function release() {
      released = performance.now() / 1000;
      if (on) run.power(true, powerAt - released);
      phase = 'fall';
      jaw.rotation.y = -0.85;
      next();
    }
    function setTape(p) {
      tape.position.copy(p);
      const u = clamp((p.y - laid.y) / (hanging.y - laid.y), 0, 1);
      tape.rotation.set(-Math.PI / 2 * (1 - u), 0, Math.asin(u), 'ZXY');
    }
    function rayPoint() {
      if (!dragRay) return null;
      const world = dragRay.ray.intersectPlane(tapePlane.clone().applyMatrix4(group.matrixWorld), v(0, 0, 0));
      return world && group.worldToLocal(world);
    }
    function putBack(obj, dest, feedback) {
      returning = { obj, from: obj.position.clone(), dest, elapsed: 0 };
      guide(feedback, obj === tape ? tapePick : obj === ring ? ringPick : weightPick);
    }
    function inspect() {
      near = true; bar.near(true); form.hidden = false; field.value = '';
      label.textContent = 'P' + values().length + ': الموضع \u2066/ mm\u2069';
      // 从这次打出的纸带和实尺贴图截取同一段；主镜头始终容纳整套装置。
      const span = 0.1;
      // 窗口两边落在半厘米处，整十刻度的数字不会被切半。
      const left = clamp(Math.floor(pointMM(values().length) / 10) * 10 - 45, -5, 205) / 1000;
      const g = detail.getContext('2d');
      function strip(image, length, lead, srcY, srcHeight, y, height) {
        const px = image.width / length;
        g.drawImage(image, (left + lead) * px, srcY, span * px, srcHeight, 0, y, detail.width, height);
      }
      strip(tex.canvas, L, LEAD, 12, 180, 0, 70);
      strip(cv, rulerLength, rulerLead, 0, cv.height * 0.72, 70, detail.height - 70);
      next();
    }
    function leave() {
      near = false; form.hidden = true; bar.near(false); next();
    }
    function rereadTape() {
      if (phase !== 'bench' || values().length !== 4) return;
      values().length = 0;
      bar.undo(added ? 'compare' : 'read');
      if (added) ui.relock({ full: false });
      recordSheet(); draw(); inspect();
    }
    function read(value) {
      if (!near || !Number.isFinite(value)) return;
      const k = values().length, diff = value - pointMM(k);
      if (Math.abs(diff) > 0.3) {
        guide('قراءتك ' + (diff > 0 ? 'أكبر من الصحيح' : 'أصغر من الصحيح') + '. ابدأ العدّ من خط العشرات الكامل يسار P' + k + '، وكل قسم صغير ⁦1 mm⁩.');
        field.select(); return;
      }
      values().push(Math.round(value * 10) / 10);
      draw(); recordSheet();
      if (k === 3) { bar.done(added ? 'compare' : 'read'); leave(); }
      else { inspect(); guide('سُجّل P' + k + '. اقرأ التدريجة المليمترية التي يشير إليها خط P' + (k + 1) + '.'); }
    }
    const waitingMass = () => !added && sets[0].length === 4 && phase === 'ready';
    const available = () => !near && !returning;
    const tapeDrag = {
      obj: tapePick, anchor: tape, plane: 'xy', keepOffset: true,
      enabled: () => available() && phase === 'landed' && !on,
      hint: 'اسحب الجزء الأوسط: ضع الشريط بجانب المسطرة',
      onStart() { const p = rayPoint(); tapeOffset = p && tape.position.clone().sub(p); },
      onDrag(p) {
        const hit = rayPoint();
        const q = hit && tapeOffset ? hit.add(tapeOffset) : p.clone();
        q.y = clamp(q.y, laid.y, hanging.y);
        q.z = LANE * (hanging.y - q.y) / (hanging.y - laid.y);
        q.x = clamp(q.x, -0.23, 0.23);
        setTape(q);
      },
      onEnd(moved) {
        if (!moved) return;
        if (tape.position.distanceTo(laid) > 0.033) return putBack(tape, hanging, 'الشريط لم يوضع مستوياً بعد. أمسك جزأه الأوسط، وضعه في منتصف المجرى الفاتح بجانب المسطرة.');
        setTape(laid); tape.quaternion.copy(flat);
        phase = 'bench';
        const starts = fallQuartets(run.marks);
        start = starts.length ? starts[starts.length - 1] : null;
        if (start !== null) bar.done(added ? 'change' : 'drop');
        draw(); next();
      },
    };
    const lift = {
      obj: weightPick, anchor: weight, plane: 'xy', keepOffset: true,
      enabled: () => available() && phase === 'bench' && (start === null || (!added && values().length === 4)),
      hint: 'اسحب نحو الأعلى: ارفع الثقل واستبدل الشريط',
      onDrag(p) { weight.position.y = clamp(p.y, rest.y, BASE); placeRing(); },
      onEnd(moved) {
        if (!moved) return;
        if (weight.position.y < BASE - 0.022) return putBack(weight, rest, 'الثقل لم يُرفع بعد إلى ما تحت المؤقّت. ارفعه أكثر إلى الارتفاع الأصلي.');
        fresh();
      },
    };
    const change = {
      obj: ringPick, anchor: ring, plane: 'xy', keepOffset: true,
      enabled: () => available() && !on && !added && phase === 'ready',
      hint: 'اسحب الثقل الإضافي: ركّبه على الثقل',
      onDrag(p) { ring.position.set(clamp(p.x, -0.26, 0.25), clamp(p.y, rack.y, BASE + 0.06), 0); },
      onEnd(moved) {
        if (!moved) return;
        if (!waitingMass()) return putBack(ring, rack, 'قِس أولاً الثقل الأصلي \u2066150 g\u2069، لتترك أساساً للمقارنة.');
        if (ring.position.distanceTo(seat()) > 0.033) return putBack(ring, rack, 'الثقل الإضافي لم يُركّب. صوّب ثقبه نحو الثقل ثم أفلته.');
        added = true; fresh();
        guide('صارت الكتلة الكلية \u2066250 g\u2069. شغّل التيار، واطبع شريطاً آخر من الارتفاع نفسه.', switchPick);
      },
    };
    const pointer = draggable(group, [tapeDrag, lift, change], { tip: ctx.tag('', 'pill'), taps: [
      { obj: switchPick, enabled: () => available() && !waitingMass() && (phase === 'ready' || phase === 'fall' || on),
        hint: () => on ? 'انقر: افصل التيار' : 'انقر: صِل التيار', onTap: switchPower },
      { obj: clipPick, enabled: () => available() && phase === 'ready' && !waitingMass(), hint: 'انقر على الملقط: حرّر الشريط', onTap: release },
      { obj: tape, enabled: () => available() && phase === 'bench' && start !== null && values().length < 4,
        hint: 'انقر على الشريط: اقترب واقرأ المسطرة', onTap: inspect },
    ] });
    function reset() {
      if (near) leave();
      added = on = false; returning = null; tapeOffset = dragRay = null;
      sets.forEach(s => { s.length = 0; });
      bar.undo(...phases.map(([id]) => id)); bar.near(false);
      field.value = ''; form.hidden = true;
      fresh(); recordSheet(); showPower(false); ui?.relock();
    }
    // 手机上把步骤栏放在笔记本下方，给竖直装置留出完整的上半屏。
    const mobileLayout = h('style', {}, `
      @media (max-width:760px) {
        body:not(.predicting):not(.hide-steps) #panel.fall-sheet {
          height:calc(52vh - var(--fall-steps, 76px)); bottom:calc(8px + var(--fall-steps, 76px));
        }
        body.lesson-on .lbar[data-fall-steps] { bottom:6px; }
      }
    `);
    const stepBar = document.querySelector('.lbar');
    const fitSteps = new ResizeObserver(() => {
      if (ui) ui.el.style.setProperty('--fall-steps', (stepBar.offsetHeight + 8) + 'px');
    });
    // 读数时仍可拖动全景；轻点画布退出局部放大。
    let detailPress = null;
    const sceneCanvas = document.getElementById('c');
    function closeDetail(e) {
      if (near && detailPress && Math.hypot(e.clientX - detailPress.x, e.clientY - detailPress.y) < 5) leave();
      detailPress = null;
    }
    fresh();
    const qaRead = (k, wrong = false) => ({ name: wrong ? 'تحقق من التغذية الراجعة بعد القراءة الخاطئة' : 'سجّل P' + k, run() {
      if (!near || values().length !== k) throw Error('لم تُفتح قراءة النقطة الحالية');
      field.value = String(Math.round(pointMM(k) * 10) / 10 + (wrong ? 10 : 0)); submit.click();
      if (values().length !== (wrong ? k : k + 1)) throw Error('خطأ في سجل القراءة');
    } });
    const lay = { name: 'افرد الشريط بجانب المسطرة', drag: tapePick, to: laid };
    const raise = { name: 'ارفع الثقل واستبدل الشريط', drag: weightPick, to: top };
    const power = { name: 'حرّك قاطعة التيار', tap: switchPick };
    const drop = { name: 'حرّر الشريط', tap: clipPick };
    const measure = [power, drop, power, lay, { name: 'ارصد الشريط والتدريج', tap: tape }];
    return {
      group: root, reset, size: { w: 0.57, d: 0.38, h: 0.71 },
      view: { elev: 18, azim: 4, lookY: 0.5, get frameMargin() { return innerWidth <= 760 ? 1.30 : 1.17; } },
      toggles: ['steps'],
      pointer: {
        items: () => pointer.items().filter(item => item.enabled()),
        down(ray, e) {
          detailPress = near ? { x: e.clientX, y: e.clientY } : null;
          dragRay = ray; const held = pointer.down(ray, e);
          if (held && ui?.step === 0) ui.go(1);
          return held;
        },
        move(ray, e) { if (ui?.step !== 1) return false; dragRay = ray; return pointer.move(ray, e); },
        up(ray, e) { dragRay = null; return pointer.up(ray, e); },
      },
      mount(panel) {
        ui = panel;
        sceneCanvas.addEventListener('click', closeDetail);
        ui.el.classList.add('fall-sheet'); stepBar.dataset.fallSteps = '';
        ui.el.append(mobileLayout); fitSteps.observe(stepBar);
        bar.attach({ need: () => ui.need(''), unlock() { ui.unlock(); ui.need(''); } });
        ui.controls.append(form);
        ui.data.append(note('الموضع \u2066/ mm\u2069　　الفاصل بين نقطتي عدّ متجاورتين \u2066T = 0.06 s\u2069'), rows.el, graph.el,
          note('مخطط السرعة　الخط الأزرق المتصل \u2066150 g\u2069، والخط البني المتقطع \u2066250 g\u2069. نعدّ \u2066P₀\u2069 بداية التوقيت، والاتجاه نحو الأسفل موجباً. نقسم كل انتقال على T فنحصل على السرعة الوسطية، ونضعها عند منتصف فترتها.'), formula);
        ui.notes.append(reread, note('يقوم الملقط العلوي مقام اليد في إمساك الشريط. يفترض النموذج \u2066g = 9.8 m/s²\u2069، ومقاومة الشريط \u20660.015 N\u2069.'),
          h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        const source = ui.el.querySelector('.answer .src');
        source.style.cssText = 'padding-right:82px;min-height:52px';
        recordSheet(); next();
      },
      update(dt) {
        bar.update(dt);
        const t = performance.now() / 1000;
        head.update(on, on ? t - powerAt : 0);
        if (returning) {
          const r = returning;
          r.elapsed += dt;
          const u = Math.min(1, r.elapsed / 0.4);
          const p = r.from.clone().lerp(r.dest, u * (2 - u));
          if (r.obj === tape) setTape(p);
          else { r.obj.position.copy(p); if (r.obj === weight) placeRing(); }
          if (u === 1) returning = null;
        }
        if (phase !== 'fall') return;
        const elapsed = t - released, count = run.marks.length;
        run.advance(elapsed);
        weight.position.y = BASE - run.position(elapsed);
        placeRing(); tape.position.y = weight.position.y + L / 2;
        if (count !== run.marks.length) draw();
        if (elapsed >= run.end) { phase = 'landed'; next(); }
      },
      dispose() {
        sceneCanvas.removeEventListener('click', closeDetail);
        fitSteps.disconnect(); mobileLayout.remove();
        ui?.el.classList.remove('fall-sheet'); ui?.el.style.removeProperty('--fall-steps');
        pointer.dispose(); bar.dispose(); tex.dispose();
      },
      debug: { bar, qa: qaFlow(pointer, [
        drop, lay, { name: 'تحقق من الشريط الفارغ', run() { if (phase !== 'bench' || run.marks.length || bar.has('drop')) throw Error('طُبع شريط صالح دون تيار'); } }, raise,
        ...measure, qaRead(0, true), ...[0, 1, 2, 3].map(k => qaRead(k)), raise,
        { name: 'الثقل الإضافي لم يُركّب بدقة', drag: ringPick, to: v(-0.06, 0.14, 0) },
        { name: 'ركّب الثقل الإضافي', drag: ringPick, to: seat }, ...measure, ...[0, 1, 2, 3].map(k => qaRead(k)),
        { name: 'تحقق من النتيجة واكشف الكتاب', run() {
          if (!bar.finished || series.some(s => s.points.length !== 3) || rows.rows.length !== 2) throw Error('لم يكتمل القياسان');
          ui.go(2); ui.el.querySelector('.flap-front').click();
        } },
      ]) },
    };
  },
};
