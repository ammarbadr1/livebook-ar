import * as THREE from 'three';
import { fallingRig, X, HEAD, BASE, LEAD, TRAVEL, L, WIDTH, ZERO, LANE, RULER_Z } from './kit/ticker/fallRig.js';
import { fallingTape, energyPoints, GRAVITY } from './kit/ticker/fall.js';
import { PERIOD } from './kit/ticker/motion.js';
import { lessonBar } from './kit/lessonbar.js';
import { draggable, clamp } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { note, table, h } from './kit/ui.js';

const MASS = 0.2, RESISTANCE = 0.1;
// 同一把 1 mm 刻度尺的六次估读共用这个允许偏差（mm）。
const READ_ERROR_MM = 0.35;
const resistanceNote = 'المقاومة في النموذج تبذل شغلاً سالباً على الثقل.';
const conservationNote = 'عند إهمال المقاومة، يمكن اعتبار الطاقة الميكانيكية لجملة الثقل والأرض محفوظة.';
const steps = [['drop', 'تنقيط شريط السقوط'], ['select', 'اختيار نقطتي البداية والنهاية'], ['height', 'قياس ارتفاع الهبوط'], ['speed', 'قياس السرعة ومقارنة الطاقة']];
const labels = ['A', 'B', 'النقطة قبل A', 'النقطة بعد A', 'النقطة قبل B', 'النقطة بعد B'];
const fmt = value => Number(value.toFixed(1));

export default {
  id: 'fallenergy', fig: 'الصف التاسع · التجربة 7', title: 'التحقق من انحفاظ الطاقة الميكانيكية', stampText: 'قياس',
  predict: {
    q: 'يسقط ثقل من A إلى B. هل تتحوّل كل الطاقة الكامنة الثقالية التي نقصت إلى طاقة حركية؟',
    options: ['تتحوّل كلها تقريباً إلى طاقة حركية', 'يتحوّل جزء صغير منها فقط إلى طاقة حركية', 'لا تزداد الطاقة الحركية'], answer: 0,
    hint: 'بالشريط نفسه، قارن نقص الطاقة الكامنة الثقالية بزيادة الطاقة الحركية في هذا الجزء من السقوط.',
  },
  conclusion: {
    page: 99, rect: [63.77, 170.17, 378.83, 254.29],
    quote: 'ينص قانون انحفاظ الطاقة الميكانيكية على أنه في جملة لا يبذل فيها شغلاً إلا الثقل أو قوة المرونة، تبقى الطاقة الميكانيكية الكلية ثابتة عندما تتحوّل الطاقة الحركية والطاقة الكامنة إحداهما إلى الأخرى.',
    why: resistanceNote + conservationNote,
    src: 'المنهاج: الصف التاسع · الميكانيك والطاقة · التجربة 7 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const { group, head, showPower, switchPick, jaw, weight, tape, tex, ink, ruler, vertical, flat } = fallingRig({ powerSwitch: true, onPage: true });
    const root = new THREE.Group(); root.add(group);
    head.group.attach(switchPick);
    const vec = (x, y, z) => new THREE.Vector3(x, y, z);
    const top = vec(X, BASE, 0), rest = vec(X, BASE - TRAVEL, 0);
    const hanging = rest.clone().add(vec(0, L / 2, 0)), laid = vec(ZERO - LEAD + L / 2, 0.004, LANE);
    const extracted = vec(X, HEAD + 0.056 + L / 2, 0);
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(vec(0, LANE, extracted.y - laid.y).normalize(), extracted);
    const slot = new THREE.Mesh(new THREE.PlaneGeometry(L + 0.006, WIDTH + 0.006), new THREE.MeshBasicMaterial({ color: 0xd7c8a9 }));
    slot.rotation.x = -Math.PI / 2; slot.position.copy(laid).y = 0.0005; group.add(slot);
    function pick(parent, width, height, depth, x = 0, y = 0) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), new THREE.MeshBasicMaterial({ visible: false }));
      mesh.position.set(x, y, 0); mesh.userData.pick = true; parent.add(mesh); return mesh;
    }
    const clip = pick(jaw, 0.055, 0.029, 0.024, 0.019);
    const lowerJaw = new THREE.Group();
    lowerJaw.position.set(-0.015, -0.004, 0.006);
    weight.add(lowerJaw);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.031, 0.012, 0.006), jaw.children[0].material);
    lever.position.x = 0.015;
    lowerJaw.add(lever);
    const latch = pick(lowerJaw, 0.04, 0.022, 0.016, 0.015);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.015, WIDTH, 0.0003), new THREE.MeshBasicMaterial({ color: 0xfff8e5 }));
    tip.position.x = L / 2 - 0.0075;
    tape.add(tip);
    const grip = pick(weight, 0.05, 0.042, 0.048, 0, -0.028);
    const middle = pick(tape, 0.14, WIDTH * 1.25, 0.005);
    const dots = [], taps = [];
    function addDotPick() {
      const k = dots.length, obj = pick(tape, 1, WIDTH, 0.002);
      obj.visible = false;
      dots.push(obj);
      taps.push({ obj, enabled: () => close && last === null && k < run.marks.length,
        hint: () => first === null ? 'انقر: اختر نقطة البداية A' : k === first ? 'انقر: اختر نقطة البداية من جديد' : 'انقر: اختر نقطة النهاية B', onTap: () => choose(k) });
      return obj;
    }
    // 正常供电时需要的拾取盒。中途反复通电可能打出更多点，铺带时按需补齐。
    for (let i = 0; i <= Math.ceil(Math.sqrt(2 * TRAVEL / (GRAVITY - RESISTANCE / MASS)) / PERIOD); i++) addDotPick();
    const scale = ruler.material[2].map, canvas = scale.image, pen = canvas.getContext('2d');
    ruler.scale.x = 0.28 / ruler.geometry.parameters.width; ruler.position.x = ZERO + 0.13;
    pen.fillStyle = '#f4eddb'; pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = '#293744'; pen.font = '600 56px sans-serif'; pen.textAlign = 'center';
    for (let mm = 0; mm <= 260; mm++) {
      const x = (10 + mm) / 280 * canvas.width;
      pen.fillRect(x - 1.1, 0, 2.2, canvas.height * (mm % 10 === 0 ? 0.41 : mm % 5 === 0 ? 0.3 : 0.18));
      if (mm % 10 === 0) pen.fillText(String(mm), x, canvas.height * 0.65);
    }
    pen.fillText('mm', canvas.width * 0.965, canvas.height * 0.93); scale.needsUpdate = true;
    let ui, target, phase, run, released, powerAt, powered = false, stationary = false, poweredAtRelease = false, close = false;
    let first = null, last = null, reads = [], ray, grabOffset, returning, result = '';
    const now = () => performance.now() / 1000;
    const index = () => [first, last, first - 1, first + 1, last - 1, last + 1][reads.length];
    const expected = () => run.marks[index()].x * 1000;
    const validPair = (left, right) => right >= left + 3 && run.marks[right].x - run.marks[left].x >= 0.04;
    const enough = () => { const centers = energyPoints(run.marks); return centers.length > 1 && validPair(centers[0], centers[centers.length - 1]); };
    function gapBefore(k) {
      const mark = run.marks[k];
      if (k > 0) return mark.segment !== run.marks[k - 1].segment;
      return stationary && (!poweredAtRelease || mark.segment > 1) && mark.x > 0;
    }
    const bar = lessonBar({ ...ctx, group, back: leave, steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => target })) });
    const guide = (message, object = null) => { target = object; bar.say(message); };
    const input = h('input', { type: 'number', inputmode: 'decimal', step: '0.1', required: true, style: 'width:6em;margin:0 6px;padding:5px' });
    const caption = h('span'), submit = h('button', { class: 'go', type: 'submit', style: 'width:auto;margin:0' }, 'سجّل');
    const form = h('form', { hidden: true, onsubmit(event) { event.preventDefault(); read(input.valueAsNumber); } }, h('label', {}, caption, input), submit);
    const rows = table(['المقطع على الشريط', 'موضعا الطرفين / مم', 'المسافة / مم']);
    const calculations = h('div', { class: 'energy-math' });
    const comparison = h('div', { class: 'energy-compare', hidden: true });
    const repeat = h('button', { class: 'go ghost', onclick: reselect }, 'اختر نقطتين أخريين على هذا الشريط');
    function draw() {
      const { width, height } = tex.canvas;
      const px = pos => (LEAD + pos) / L * width;
      ink.fillStyle = '#fff8e5'; ink.fillRect(0, 0, width, height);
      function dot(pos) { ink.fillStyle = '#302c27'; ink.beginPath(); ink.arc(px(pos), height / 2, 6, 0, 2 * Math.PI); ink.fill(); }
      run.marks.forEach((mark, k) => {
        if (phase !== 'bench' || !gapBefore(k)) return;
        const left = px(k ? run.marks[k - 1].x : 0), right = px(mark.x);
        ink.save();
        ink.beginPath(); ink.rect(left, 0, right - left, height); ink.clip();
        ink.fillStyle = '#efdec3'; ink.fillRect(left, 0, right - left, height);
        ink.strokeStyle = '#c8ab81'; ink.lineWidth = 3;
        for (let x = left - height; x < right; x += 30) {
          ink.beginPath(); ink.moveTo(x, height); ink.lineTo(x + height, 0); ink.stroke();
        }
        ink.restore();
      });
      if (stationary) dot(0);
      const selected = [first, last];
      const active = last !== null && reads.length < 6 ? index() : null;
      run.marks.forEach((mark, k) => {
        const loc = px(mark.x);
        const label = k === active ? labels[reads.length] : selected.includes(k) ? labels[selected.indexOf(k)] : '';
        if (label) {
          ink.fillStyle = k === active ? '#953e2c' : '#21646a';
          ink.fillRect(loc - 1.6, height * 0.52, 3.2, height * 0.48);
          ink.font = 'bold 64px sans-serif'; ink.textAlign = 'center';
          if (k === active || active === null || Math.abs(mark.x - run.marks[active].x) > 0.0065) ink.fillText(selected.includes(k) ? labels[selected.indexOf(k)] : '▼', loc, height * 0.38);
        }
        dot(mark.x);
      });
      tex.needsUpdate = true;
    }
    function next() {
      if (phase === 'ready') return powered ? guide('أضاء المصباح الأخضر. افتح الملقط العلوي ليسقط الثقل من السكون.', jaw) : guide('انقر على القاطعة أولاً، وبعد أن يضيء المصباح الأخضر افتح الملقط، وإلا فلن يسجّل الشريط عملية السقوط.', head.group);
      if (phase === 'fall') return guide(powered ? 'الثقل يسقط جارّاً الشريط، ويترك المؤقّت نقطة كل \u20660.02 s\u2069.' : 'الثقل يسقط، والمؤقّت لا ينقّط.');
      if (phase === 'landed') return powered ? guide('وصل الثقل إلى الوسادة. افصل التيار فوراً، ثم خذ الشريط.', head.group) : guide('انقر على الملقط فوق الثقل لتحرّر الطرف السفلي للشريط.', lowerJaw);
      if (phase === 'unclipped') return guide('أمسك طرف الشريط الظاهر فوق المؤقّت واسحبه للأعلى حتى يخرج طرفه السفلي من ثقب التوجيه.', tip);
      if (phase === 'extracted') return guide('خرج الشريط. أمسكه من وسطه، وافرشه في المجرى الفاتح بجانب المسطرة.', tape);
      if (!enough()) return guide((run.marks.length || stationary ? 'لا يمكن اختيار نقطتين A وB متباعدتين بما يكفي؛ فقياس السرعة عند كل نقطة يحتاج إلى ثلاث نقاط متتالية.' : 'هذا شريط فارغ، ولا يصلح لقياس السرعة.') + 'ارفع الثقل للأعلى وضع شريطاً جديداً، وشغّل التيار أولاً ثم أفلت.', weight);
      if (reads.length === 6) return guide(result);
      if (!close) return guide('انقر على الشريط لتقترب منه، واستعمل نقاطه لقياس الارتفاع والسرعة.', tape);
      if (first === null && run.marks.some((_, k) => gapBefore(k))) return guide('في الموضع المخطط انقطع التنقيط. قارن المسافات بين النقاط داخل المقطع المتصل نفسه فقط. اختر أولاً ثلاث نقاط متتالية مبكرة، وانقر على الوسطى لتكون A.');
      if (first === null) return guide('النقاط المطبوعة في أزمنة متساوية تتباعد أكثر فأكثر، فالثقل يسقط بسرعة متزايدة. اختر نقطة مبكرة لتكون A، واترك نقطة قبلها ونقطة بعدها.');
      if (last === null) return guide('عُلّمت A. اختر B أبعد نحو اليمين، ويجب أن تكون B والنقطتان قبلها وبعدها مطبوعة بالتتابع.');
      guide('اقرأ تدريجة المليمتر المقابلة لمؤشر «' + labels[reads.length] + '»، وقدّر حتى \u20660.1 mm\u2069.');
    }
    function fresh() {
      phase = 'ready'; stationary = poweredAtRelease = false; lowerJaw.rotation.y = 0; first = last = null; reads = []; result = '';
      run = fallingTape(MASS, RESISTANCE, TRAVEL);
      weight.position.copy(top); tape.position.copy(top).y += L / 2; tape.quaternion.copy(vertical); jaw.rotation.y = 0;
      dots.forEach(dot => { dot.visible = false; }); draw(); next();
    }
    function power() {
      const time = now(); powered = !powered;
      if (powered) { powerAt = time; if (phase === 'ready') { stationary = true; draw(); } }
      if (phase === 'fall') run.power(powered, time - released);
      showPower(powered); next();
    }
    function drop() {
      released = now(); poweredAtRelease = powered; if (powered) run.power(true, powerAt - released);
      phase = 'fall'; jaw.rotation.y = -0.85; next();
    }
    function inspect() {
      close = true; bar.near(true);
      const reading = last !== null;
      form.hidden = !reading; input.value = '';
      if (reading) caption.textContent = labels[reads.length] + ' — الموضع / مم';
      const end = run.marks[run.marks.length - 1].x;
      const center = reading ? clamp(expected() / 1000, 0.028, 0.236) : end / 2;
      ctx.look([ZERO + center, 0.004, (LANE + RULER_Z) / 2], [0, 1, 0.01], reading ? 0.17 : (end + 0.044) * 1.72, leave);
      next();
    }
    function leave() { close = false; form.hidden = true; bar.near(false); ctx.back(); next(); }
    function choose(k) {
      const centers = energyPoints(run.marks);
      if (!centers.includes(k)) return guide('ليس قبل هذه النقطة وبعدها مسافتان واضحتان ومتتاليتان. اختر نقطة أبعد عن الطرف.');
      if (first === null) {
        if (!centers.some(other => validPair(k, other))) return guide('نقطة البداية هذه متأخرة جداً، فتبقى المسافة إلى B قصيرة جداً. اختر نحو اليسار.');
        first = k;
      } else if (k === first) first = null;
      else if (k < first) return guide('B موضع لاحق، فيجب أن تكون على يمين A.');
      else if (!validPair(first, k)) return guide('A وB متقاربتان جداً، فيكون للخطأ نفسه في قراءة المسطرة أثر نسبي أكبر. اختر أبعد نحو اليمين، أو انقر على A لتختارها من جديد.');
      else { last = k; bar.done('select'); }
      draw(); inspect();
      if (last !== null) guide('المسافة بين A وB هي ارتفاع الهبوط. اقرأ A أولاً ثم B؛ كل قسم صغير 1 مم، وقدّر حتى \u20660.1 mm\u2069.');
    }
    function read(value) {
      if (!close || last === null || reads.length >= 6 || !Number.isFinite(value)) return;
      const diff = value - expected();
      if (Math.abs(diff) > READ_ERROR_MM) { guide('القراءة ' + (diff > 0 ? 'أكبر' : 'أصغر') + ' من الصحيح. عُدّ من خط العشرات على يسار الخط الأحمر؛ كل قسم صغير 1 مم.'); input.select(); return; }
      reads.push(fmt(value)); draw();
      const count = reads.length, distance = fmt(reads[count - 1] - reads[count - 2]);
      if (count % 2 === 0) {
        rows.el.hidden = false;
        rows.add([['من A إلى B', 'حول النقطة A', 'حول النقطة B'][count / 2 - 1], reads[count - 2] + ' → ' + reads[count - 1], String(distance)]);
      }
      if (count === 2) { bar.done('height'); calculations.append(note(`Δh = (${reads[1]} − ${reads[0]}) mm = ${distance} mm`)); }
      if (count === 4 || count === 6) calculations.append(note(`v${count === 4 ? 'A' : 'B'} ≈ ${distance} × 10⁻³ m ÷ 0.04 s ≈ ${(distance / 40).toFixed(3)} m/s`));
      if (count < 6) {
        inspect();
        if (count === 2) guide(`هبط الثقل ${distance} مم. اقرأ نقطة قبل A ونقطة بعدها، واستعمل السرعة المتوسطة في هذه \u20660.04 s\u2069 لتقدير السرعة عند A.`);
        else if (count === 4) guide(`السرعة عند A نحو \u2066${(distance / 40).toFixed(3)} m/s\u2069. بالطريقة نفسها اقرأ نقطة قبل B ونقطة بعدها.`);
        else guide(`سُجّل ${reads[count - 1]} مم. اقرأ الآن الخط الأحمر لـ«${labels[count]}».`);
        return;
      }
      const height = (reads[1] - reads[0]) / 1000, slow = (reads[3] - reads[2]) / 40, fast = distance / 40;
      const potential = MASS * GRAVITY * height, kinetic = MASS / 2 * (fast ** 2 - slow ** 2);
      const largest = Math.max(potential, kinetic);
      comparison.hidden = false;
      for (const [name, value, formula] of [
        ['نقص الطاقة الكامنة الثقالية', potential, `mgΔh = 0.200 × 9.8 × ${+height.toFixed(4)}`],
        ['زيادة الطاقة الحركية', kinetic, `½m(vB² − vA²) ≈ 0.100 × (${fast.toFixed(3)}² − ${slow.toFixed(3)}²)`],
      ]) {
        comparison.append(h('div', {}, h('span', {}, name), h('b', {}, `≈ ${value.toFixed(3)} J`)),
          h('i', { style: `width:${100 * value / largest}%` }), h('small', {}, formula));
      }
      // 两端位置各有一次估读误差。用势能减少的下界和动能增加的上界比较。
      const spanError = 2 * READ_ERROR_MM;
      const dv = spanError / (2 * PERIOD * 1000);
      const minPotential = potential - MASS * GRAVITY * spanError / 1000;
      const maxKinetic = MASS / 2 * ((fast + dv) ** 2 - Math.max(0, slow - dv) ** 2);
      result = (minPotential > maxKinetic
        ? 'في هذا القياس كان نقص الطاقة الكامنة الثقالية أكبر قليلاً من زيادة الطاقة الحركية.'
        : 'التغيّران متقاربان ضمن دقة القراءة هذه المرة، ولا يمكن تمييز الفرق بينهما.') + resistanceNote;
      ui.el.querySelector('.answer .why').textContent = result + conservationNote;
      bar.done('speed'); leave(); repeat.hidden = false;
      if (innerWidth <= 760) comparison.scrollIntoView({ block: 'center' });
    }
    function clearSheet() { if (ui) ui.el.querySelector('.answer .why').textContent = resistanceNote + conservationNote; rows.clear(); rows.el.hidden = repeat.hidden = comparison.hidden = true; calculations.replaceChildren(); comparison.replaceChildren(); input.value = ''; }
    function reselect() { first = last = null; reads = []; result = ''; clearSheet(); bar.undo('select', 'height', 'speed'); draw(); inspect(); }
    function reset() { returning = ray = grabOffset = null; powered = close = false; form.hidden = true; showPower(false); bar.near(false); ctx.back(); clearSheet(); bar.undo(...steps.map(step => step[0])); fresh(); ui?.relock(); ui?.fold(false); }
    function layAt(pos) {
      tape.position.copy(pos);
      const fraction = clamp((pos.y - laid.y) / (extracted.y - laid.y), 0, 1);
      tape.rotation.set(-Math.PI / 2 * (1 - fraction), 0, Math.asin(fraction), 'ZXY');
    }
    function hitPlane() {
      const hit = ray?.ray.intersectPlane(plane.clone().applyMatrix4(group.matrixWorld), new THREE.Vector3());
      return hit && group.worldToLocal(hit);
    }
    function recover(obj, dest, msg) { returning = { obj, from: obj.position.clone(), dest, time: 0 }; guide(msg); }
    const available = () => !returning && !close;
    const pointer = draggable(group, [
      { obj: tip, anchor: tape, keepOffset: true, plane: 'xy', enabled: () => available() && phase === 'unclipped',
        hint: 'اسحب للأعلى: أخرِج الشريط', onDrag(pos) { tape.position.y = clamp(pos.y, hanging.y, extracted.y); },
        onEnd(moved) {
          if (!moved) return;
          if (tape.position.y < extracted.y - 0.003) return recover(tape, hanging, 'الشريط ما زال في الثقب. أمسك طرفه واسحبه للأعلى أكثر.');
          phase = 'extracted'; next();
        } },
      { obj: middle, anchor: tape, keepOffset: true, plane: 'xy', enabled: () => available() && phase === 'extracted',
        hint: 'اسحب الوسط: افرشه بجانب المسطرة', onStart() { const pos = hitPlane(); grabOffset = pos && tape.position.clone().sub(pos); },
        onDrag(pos) { const hit = hitPlane(), dest = hit && grabOffset ? hit.add(grabOffset) : pos.clone();
          dest.y = clamp(dest.y, laid.y, extracted.y); dest.z = LANE * (extracted.y - dest.y) / (extracted.y - laid.y); layAt(dest); },
        onEnd(moved) { if (!moved) return;
          if (tape.position.distanceTo(laid) > 0.032) return recover(tape, extracted, 'الشريط لم يوضع في المجرى. أمسكه من وسطه، وضعه في منتصف المجرى الفاتح ثم أفلته.');
          layAt(laid); tape.quaternion.copy(flat); phase = 'bench'; draw();
          if (enough()) { bar.done('drop'); run.marks.forEach((mark, k, marks) => {
            const box = dots[k] || addDotPick(); box.position.x = LEAD + mark.x - L / 2;
            box.scale.x = Math.min(0.019, k ? mark.x - marks[k - 1].x : 0.019, k + 1 < marks.length ? marks[k + 1].x - mark.x : 0.019) * 0.98; box.visible = true;
          }); }
          next(); } },
      { obj: grip, anchor: weight, keepOffset: true, plane: 'xy', enabled: () => available() && phase === 'bench' && !enough(),
        hint: 'اسحب للأعلى: ارفع الثقل وغيّر الشريط', onDrag(pos) { weight.position.y = clamp(pos.y, rest.y, BASE); }, onEnd(moved) { if (!moved) return;
          if (weight.position.y < BASE - 0.022) return recover(weight, rest, 'الثقل لم يُرفع إلى تحت المؤقّت بعد. ارفعه إلى ارتفاعه الأصلي ثم أفلته.'); fresh(); } },
    ], { tip: ctx.tag('', 'pill'), taps });
    taps.push(
      { obj: switchPick, enabled: () => available() && (phase === 'ready' || phase === 'fall' || powered), hint: () => powered ? 'انقر: افصل التيار' : 'انقر: شغّل التيار', onTap: power },
      { obj: latch, enabled: () => available() && phase === 'landed' && !powered, hint: 'انقر على الملقط: حرّر الشريط', onTap() { lowerJaw.rotation.y = -1.15; phase = 'unclipped'; next(); } },
      { obj: clip, enabled: () => available() && phase === 'ready', hint: 'انقر على الملقط: أفلت الثقل', onTap: drop },
      { obj: tape, enabled: () => available() && phase === 'bench' && enough() && reads.length < 6, hint: 'انقر على الشريط: اقترب لرؤية النقاط', onTap: inspect },
    );
    const stepBar = document.querySelector('.lbar');
    const layout = h('style', {}, `
      .energy-sheet .energy-math p {margin:5px 0;color:#394247;font-size:14px}
      .energy-sheet .energy-compare {margin:12px 0;font-size:14px;font-variant-numeric:tabular-nums}
      .energy-compare div {display:flex;justify-content:space-between}
      .energy-compare i {display:block;height:5px;background:#28666b;margin:4px 0}
      .energy-compare i:nth-of-type(2) {background:#a15338}
      .energy-compare small {display:block;color:#514c43;margin-bottom:9px;font-size:13px}
      #panel.energy-sheet .answer .src {padding-right:78px;min-height:45px}
      @media(max-width:760px){body:not(.predicting):not(.hide-steps) #panel.energy-sheet{height:calc(52vh - var(--energy-bar,76px));bottom:calc(8px + var(--energy-bar,76px))}body.lesson-on .lbar[data-energy]{bottom:6px}}`);
    const observer = new ResizeObserver(() => ui.el.style.setProperty('--energy-bar', stepBar.offsetHeight + 8 + 'px'));
    clearSheet(); fresh();
    const readTest = (k, wrong = false) => ({ name: wrong ? 'قراءة خاطئة لتدريجة المليمتر' : 'تسجيل' + labels[k], run() {
      if (!close || reads.length !== k || last === null) throw Error('حالة قراءة المسطرة غير مطابقة');
      input.value = String(fmt(expected()) + (wrong ? 10 : 0)); submit.click();
      if (reads.length !== (wrong ? k : k + 1)) throw Error('عدد التسجيلات غير مطابق');
    } });
    const lay = { name: 'فرش الشريط', drag: middle, to: laid }, release = { name: 'إفلات الثقل', tap: clip }, toggle = { name: 'تبديل التيار', tap: switchPick };
    const removeTape = [{ name: 'فتح ملقط الثقل', tap: latch }, { name: 'سحب الشريط للأعلى', drag: tip, to: extracted }, lay];
    return {
      group: root, reset, toggles: ['steps'], size: { w: 0.57, d: 0.38, h: 0.71 }, view: { elev: 16, azim: 4, get frameMargin() { return innerWidth <= 760 ? 1.25 : 1.20; } },
      pointer: { items: () => pointer.items().filter(item => item.enabled()), down(cast, event) { if (ui?.step === 2) return false; ray = cast; const held = pointer.down(cast, event); if (held && ui?.step === 0) ui.go(1); return held; },
        move(cast, event) { ray = cast; return ui?.step === 1 && pointer.move(cast, event); }, up(cast, event) { ray = null; return pointer.up(cast, event); } },
      mount(panel) {
        ui = panel; ui.el.classList.add('energy-sheet'); stepBar.dataset.energy = ''; ui.el.append(layout); observer.observe(stepBar);
        bar.attach({ need: () => ui.need(''), unlock() { ui.unlock(); ui.need(''); } }); ui.controls.append(form);
        ui.data.append(note('الثقل \u20660.200 kg\u2069　·　المؤقّت \u206650 Hz\u2069'), rows.el, calculations, comparison, repeat);
        ui.notes.append(note('يحلّ الملقط العلوي محل اليد في إمساك الشريط. اجعل الشريط يمر شاقولياً عبر ثقب التوجيه، واختر ثقلاً صغير الحجم كبير الكتلة، فيقلّ أثر المقاومة. يأخذ النموذج \u2066g = 9.8 m/s²\u2069، والمقاومة الكلية \u20660.10 N\u2069. عند مقارنة طرفي المساواة يمكن حذف الكتلة.'), h('button', { class: 'go ghost', onclick: reset }, 'البدء من جديد بالكامل')); next();
      },
      update(dt) {
        bar.update(dt); const time = now(); head.update(powered, powered ? time - powerAt : 0);
        if (returning) { const ret = returning; ret.time += dt; const ratio = Math.min(1, ret.time / 0.4), pos = ret.from.clone().lerp(ret.dest, ratio * (2 - ratio));
          if (ret.obj === tape && phase === 'extracted') layAt(pos); else ret.obj.position.copy(pos); if (ratio === 1) returning = null; }
        if (phase !== 'fall') return;
        const elapsed = time - released, count = run.marks.length; run.advance(elapsed);
        weight.position.y = BASE - run.position(elapsed); tape.position.y = weight.position.y + L / 2;
        if (count !== run.marks.length) draw(); if (elapsed >= run.end) { phase = 'landed'; next(); }
      },
      debug: { bar, qa: qaFlow(pointer, [release, ...removeTape, { name: 'تحقق من الشريط الفارغ', run() { if (phase !== 'bench' || run.marks.length || bar.has('drop')) throw Error('خلل في الشريط الفارغ'); } },
        { name: 'رفع الثقل', drag: grip, to: top }, toggle, release, toggle, ...removeTape, { name: 'الاقتراب من الشريط', tap: tape },
        { name: 'اختيار A', tap: dots[3] }, { name: 'محاولة اختيار B ملاصقة', tap: dots[4] }, { name: 'اختيار B', tap: dots[8] }, readTest(0, true), ...labels.map((_, k) => readTest(k)),
        { name: 'كشف النص الأصلي', run() { if (!bar.finished || rows.rows.length !== 3) throw Error('تسجيلات القياس ناقصة'); ui.el.querySelectorAll('.p-step')[1].querySelector(':scope > button.go').click(); ui.el.querySelector('.flap-front').click(); if (!ui.el.querySelector('.flap.open')) throw Error('لم يُكشف الاستنتاج'); } },
      ]) },
      dispose() { observer.disconnect(); layout.remove(); ui?.el.classList.remove('energy-sheet'); ui?.el.style.removeProperty('--energy-bar'); pointer.dispose(); bar.dispose(); tex.dispose(); },
    };
  },
};
