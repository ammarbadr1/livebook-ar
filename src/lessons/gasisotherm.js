// 选择性必修第三册第 23–24 页，图 2.2-1。封闭同一柱空气，逐组测量，再换横轴检验。
import * as THREE from 'three';
import { openAir, movePiston, ROOM_T, MIN_LENGTH, MAX_LENGTH, AREA } from './kit/gasColumn.js';
import { gasColumnRig, ZERO_Y, STEM, DIAL_FRONT, CAP_HOME, SEAT } from './kit/gasColumnRig.js';
import { clamp, draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { chart, table, buttons, h } from './kit/ui.js';
import { qaFlow } from './kit/chemlesson.js';

const initialLength = 0.032;
const areaCm2 = AREA * 10000;
const lengthError = 0.5, pressureError = 2.5;
const volumeError = lengthError * areaCm2 / 10;
const volumeAxis = { min: 0, max: 4.5, ticks: [0, 1, 2, 3, 4], label: 'V / cm³' };
const inverseAxis = { min: 0, max: 0.7, ticks: [0, 0.2, 0.4, 0.6], label: '(1/V) / cm⁻³' };
const goal = 'ما العلاقة بين ضغط كتلة الهواء نفسها وحجمها عندما تبقى درجة حرارتها ثابتة؟';
const first = 'اسحب الغطاء المطاطي البني المحمر إلى الفتحة في أسفل الأسطوانة، لتحبس كتلة الهواء نفسها.';

function referenceFor(data) {
  const ranges = data.map(({ v, p }) => [(v - volumeError) * (p - pressureError), (v + volumeError) * (p + pressureError)]);
  const lower = Math.max(...ranges.map(range => range[0])), upper = Math.min(...ranges.map(range => range[1]));
  const slope = (lower + upper) / 2;
  return { slope, count: ranges.filter(([low, high]) => low <= slope && slope <= high).length };
}

function predictionEvidence(data) {
  let pair, closest = Infinity;
  for (const small of data) for (const large of data) {
    const difference = Math.abs(large.v - 2 * small.v);
    if (large.v > small.v && difference <= 3 * volumeError && difference < closest) {
      pair = [large, small]; closest = difference;
    }
  }
  const reading = row => `${row.v.toFixed(2)} cm³، ${row.p} kPa`;
  return pair ? `القياس الفعلي في هذه الجولة: \u2066${reading(pair[0])} → ${reading(pair[1])}\u2069.` :
    'لا يوجد في هذه الجولة زوج قراءات نسبة حجميهما نحو اثنين إلى واحد. ومن علاقة التناسب العكسي في التحول متساوي الحرارة نستنتج: إذا نقص الحجم إلى النصف، صار الضغط ضعفي ما كان.';
}

export default {
  id: 'gasisotherm',
  fig: '',
  title: 'استقصاء قانون التحول متساوي درجة الحرارة للغاز',
  stampText: 'استقصاء',
  predict: {
    q: 'كتلة الهواء نفسها تبقى بدرجة حرارتها الأصلية، ونضغطها حتى يصير حجمها نصف ما كان. فكيف يتغير الضغط؟',
    options: ['يصير ضعفي ما كان', 'يبقى ثابتاً', 'يصير نصف ما كان'],
    answer: 0,
  },
  conclusion: {
    page: 28, rect: [216.5, 486.49, 531.5, 583.92],
    quote: 'اكتشف العالم الإنكليزي بويل والعالم الفرنسي ماريوت، كلٌّ بتجاربه، أن ضغط كتلة معينة من غاز ما p يتناسب عكساً مع حجمها V عندما تبقى درجة حرارتها ثابتة…',
    why: 'إذا كانت نقاط القياس على المخطط \u2066p–1/V\u2069 قريبة من خط مستقيم واحد يمر بالمبدأ، فهذا يدعم تناسب الضغط عكساً مع الحجم.',
    src: 'الحرارة والغازات · العلاقة بين ضغط الغاز وحجمه',
  },
  create(ctx) {
    const rig = gasColumnRig();
    const { group, holder, face, ruler, cap, grip, capPick } = rig;
    const data = [];
    let length = initialLength, air = openAir(length);
    let ui, target, view, returning, column = null, reference = null;
    let sealed = false, dragging = false, settled = true;
    let fraction = 0, inverse = false;
    const steps = [['seal', 'احبس الهواء'], ['read', 'قِس المجموعة الأولى'], ['vary', 'غيّر الحجم'], ['graph', 'بدّل المحور وتحقّق']];
    const bar = lessonBar({ ...ctx, group, back: leave,
      steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => ui?.step === 1 ? target : null })) });
    const rows = table(['طول العمود \u2066/ mm\u2069', 'V / cm³', 'p / kPa', '1/V / cm⁻³']);
    const calc = h('p', { class: 'note' });
    const field = h('input', { type: 'number', inputmode: 'decimal', step: 'any', required: true,
      style: 'width:5em;padding:.28em .4em;margin:0 .5em;font:inherit' });
    const label = h('span');
    const record = h('button', { type: 'submit', class: 'go', style: 'width:auto;margin:0;padding:.35em .8em' }, 'سجّل');
    const form = h('form', { hidden: true, onsubmit: e => { e.preventDefault(); read(); } }, h('label', {}, label, field), record);
    const plot = chart({ x: volumeAxis, y: { min: 0, max: 300, ticks: [0, 100, 200, 300], label: 'p / kPa' }, height: 154 });
    const flip = buttons([{ text: 'حوّل إلى المخطط \u2066p–1/V\u2069', onClick() {
      if (!bar.has('vary')) return;
      inverse = !inverse;
      choices.el.hidden = key.hidden = true;
      flip.btns[0].textContent = inverse ? 'عُد إلى المخطط \u2066p–V\u2069' : 'حوّل إلى المخطط \u2066p–1/V\u2069';
      guide();
    } }]);
    const choices = buttons(['قريبة', 'غير قريبة'].map(text => ({ text, ghost: true, onClick() {
      if (!inverse || fraction !== 1 || reference) return;
      reference = referenceFor(data);
      choices.el.hidden = true;
      key.textContent = `حكمك: ${text}. الخط المتقطع: مرجع التناسب العكسي.`;
      key.hidden = false;
      bar.done('graph'); drawGraph(); guide();
    } })));
    const key = h('p', { class: 'note' });
    function evidence() {
      return `بتقدير نصف قسم صغير في المسطرة والمقياس، توافق ${reference.count} من ${data.length} نقاط خط المرجع.` +
        (reference.count === data.length ? 'هذه القراءات تدعم علاقة التناسب العكسي.' : 'يوجد انحراف بسيط؛ راجع القراءات أولاً، ثم فكّر في علاقات أخرى.');
    }
    function drawGraph() {
      plot.x = fraction === 0 ? volumeAxis : fraction === 1 ? inverseAxis : { min: 0, max: 1, ticks: [], label: '' };
      plot.draw();
    }
    plot.extra = (g, X, Y) => {
      const k = fraction * fraction * (3 - 2 * fraction);
      const xAt = v => X(plot.x.max * ((1 - k) * v / volumeAxis.max + k / (v * inverseAxis.max)));
      if (bar.has('vary') && (fraction === 0 || (fraction === 1 && reference))) {
        g.save();
        g.beginPath();
        g.rect(X(0), Y(300), X(plot.x.max) - X(0), Y(0) - Y(300));
        g.clip();
        g.beginPath();
        g.strokeStyle = '#54808a';
        g.lineWidth = 2.5;
        if (fraction === 1) {
          g.setLineDash([8, 6]);
          g.moveTo(X(0), Y(0));
          g.lineTo(X(inverseAxis.max), Y(reference.slope * inverseAxis.max));
        } else {
          [...data].sort((left, right) => left.v - right.v).forEach((point, index) => {
            if (!index) g.moveTo(xAt(point.v), Y(point.p)); else g.lineTo(xAt(point.v), Y(point.p));
          });
        }
        g.stroke();
        g.restore();
      }
      g.fillStyle = '#224f72';
      for (const d of data) {
        g.beginPath(); g.arc(xAt(d.v), Y(d.p), 6.5, 0, 2 * Math.PI); g.fill();
      }
    };
    function say(text, obj = null) { target = obj; bar.say(text); }
    const stable = () => !dragging && Math.abs(air.temperature - ROOM_T) < 0.65;
    const repeat = () => data.some(d => Math.abs(d.length - length) < 0.001);
    function guide(prefix = '') {
      if (inverse && fraction === 1) return say(reference ? evidence() : 'انظر إلى النقاط فقط: هل هي قريبة من خط مستقيم واحد يمر بالمبدأ؟');
      if (bar.has('vary')) return say(inverse ? 'تحتفظ كل نقطة بارتفاعها، ويصبح محورها الأفقي مقلوب الحجم.' :
        prefix + 'انقر «حوّل إلى المخطط ⁦p–1/V⁩»، لتتحقق هل يتناسب الضغط عكساً مع الحجم.');
      if (!sealed) return say(prefix + first, cap);
      if (!stable()) return say('توقّف المكبس لكن المؤشر ما زال يتحرك؛ فالهواء يعود إلى درجة حرارة الغرفة. انتظر حتى يستقر المؤشر ثم اقرأ.', face);
      if (view === 'dial') return say('اقرأ الضغط المطلق عند رأس المؤشر، وكل قسم صغير \u20665 kPa\u2069.');
      if (view === 'scale') return say('انظر أفقياً إلى الحافة الحمراء أسفل المكبس، واقرأ طول عمود الهواء، وكل قسم صغير \u20661 mm\u2069.');
      if (column !== null) return say(prefix + 'انقر على مقياس الضغط، واقرأ الضغط عند الحجم نفسه.', face);
      if (repeat()) {
        if (data.length >= 4) return say('هذه النقاط متقاربة جداً. ادفع المكبس أكثر أو اسحبه أعلى، ليتسع مجال الحجوم.', grip);
        return say(prefix + 'ادفع المقبض البني أو اسحبه ببطء، واختر حجوماً مختلفة، وقِس أربع مجموعات.', grip);
      }
      return say(prefix + 'انقر على المسطرة بجانب الأسطوانة، وقِس طول عمود الهواء.', ruler);
    }
    function leave() {
      if (view) ctx.back();
      view = null;
      bar.near(false);
      form.hidden = true;
      field.value = '';
      guide();
    }
    function inspect(which) {
      if (!sealed || !stable() || bar.has('vary')) return guide();
      if (repeat()) return guide('سُجّل هذا الموضع من قبل.');
      if (which === 'dial' && column === null) return guide('قِس طول العمود أولاً.');
      view = which;
      const scale = which === 'scale';
      const targetY = scale ? ZERO_Y + 0.026 : holder.position.y + STEM;
      const portrait = ctx.camera.aspect < 1;
      ui?.fold(false);
      ctx.look([scale ? 0.008 : 0, targetY, scale ? 0.00585 : DIAL_FRONT], [0, 0, 1],
        scale ? (portrait ? 0.14 : 0.18) : (portrait ? 0.115 : 0.15), leave);
      bar.near(true);
      label.textContent = scale ? 'طول العمود \u2066l / mm\u2069' : 'الضغط \u2066p / kPa\u2069';
      field.value = '';
      form.hidden = false;
      if (innerWidth <= 760) form.scrollIntoView({ block: 'nearest' });
      guide();
    }
    function read() {
      const v = field.valueAsNumber;
      if (!Number.isFinite(v) || !view || !stable()) return;
      if (view === 'scale') {
        const delta = v - length * 1000;
        if (Math.abs(delta) > lengthError) return say(`قراءة طول العمود ${delta > 0 ? 'أكبر' : 'أصغر'} من الصحيح. انظر إلى التدريجة المحاذية للحافة الحمراء، وكل قسم صغير ⁦1 mm⁩.`);
        const cm = v / 10, volume = cm * areaCm2;
        const cmText = String(Number(cm.toPrecision(14)));
        column = { raw: field.value, volume, formula: `${field.value} mm = ${cmText} cm؛ V = Sl = ${areaCm2.toFixed(2)} cm² × ${cmText} cm ≈ ${volume.toFixed(2)} cm³` };
        calc.textContent = column.formula;
        leave(); guide('حُسب الحجم من طول العمود.');
        return;
      }
      const delta = v - air.pressure / 1000;
      if (Math.abs(delta) > pressureError) return say(`قراءة الضغط ${delta > 0 ? 'أكبر' : 'أصغر'} من الصحيح. عُدّ من الخط الطويل المرقّم حتى رأس المؤشر، وكل قسم صغير ⁦5 kPa⁩.`);
      const p = Number(v.toFixed(1));
      const previous = data[data.length - 1];
      const volume = column.volume;
      data.push({ v: volume, p, length });
      rows.add([column.raw, volume.toFixed(2), String(p), (1 / volume).toFixed(3)]);
      calc.textContent = `${column.formula}　·　1/V ≈ ${(1 / volume).toFixed(3)} cm⁻³`;
      const compare = !previous ? 'وقعت المجموعة الأولى على المخطط.' :
        `الحجم ${volume > previous.v ? 'أكبر' : 'أصغر'} من المجموعة السابقة، والضغط ${p === previous.p ? 'قراءته نفسها' : p > previous.p ? 'ارتفع' : 'انخفض'}.`;
      column = null;
      bar.done('read');
      const volumes = data.map(d => d.v);
      if (data.length >= 4 && Math.max(...volumes) - Math.min(...volumes) >= 1) {
        bar.done('vary');
        flip.el.hidden = false;
      }
      drawGraph(); leave(); guide(compare);
      if (innerWidth <= 760) plot.el.scrollIntoView({ block: 'start' });
    }
    function clearData() {
      data.length = 0;
      column = reference = null;
      choices.el.hidden = key.hidden = true;
      fraction = 0;
      inverse = false;
      rows.clear();
      calc.textContent = '';
      flip.el.hidden = true;
      flip.btns[0].textContent = 'حوّل إلى المخطط \u2066p–1/V\u2069';
      bar.undo('seal', 'read', 'vary', 'graph');
      drawGraph();
    }
    function putCap(moved) {
      if (!moved) return;
      const destination = sealed ? CAP_HOME : SEAT;
      const aligned = Math.hypot(cap.position.x - SEAT.x, cap.position.z - SEAT.z) <= 0.0011;
      const seated = aligned && cap.position.y >= SEAT.y - 0.002 && cap.position.y <= SEAT.y + 0.0006;
      if (sealed ? cap.position.distanceTo(destination) > 0.008 : !seated) {
        returning = { from: cap.position.clone(), time: 0 };
        say(sealed ? 'الغطاء المطاطي ما زال يسد فتحة الأسطوانة.' : 'فتحة الأسطوانة ما زالت مفتوحة. صوّب نحو الطرف السفلي للأنبوب الرفيع ثم أفلت.', cap);
        return;
      }
      cap.position.copy(destination);
      sealed = !sealed;
      air = openAir(length);
      settled = true;
      if (sealed) {
        bar.done('seal'); guide('سُدّت فتحة الأسطوانة، فصارت كتلة الهواء ثابتة.');
      } else {
        clearData(); guide('فُتحت فتحة الأسطوانة، ومُسح سجل هذه المجموعة.');
      }
    }
    const desk = () => !view && !returning && !bar.has('vary') && ui?.step !== 2;
    const tip = ctx.tag('', 'pill');
    const pointer = draggable(group, [
      { obj: capPick, anchor: cap, keepOffset: true, enabled: desk,
        hint: () => sealed ? 'اسحب: انزع الغطاء المطاطي' : 'اسحب: سدّ الفتحة أسفل الأسطوانة',
        onDrag(p) { cap.position.set(p.x, clamp(p.y, CAP_HOME.y, ZERO_Y + 0.008), 0); }, onEnd: putCap },
      { obj: grip, anchor: holder, keepOffset: true, enabled: desk, hint: 'اسحب للأعلى وللأسفل: ادفع المكبس أو اسحبه',
        onDrag(p) {
          const next = clamp(p.y - ZERO_Y, MIN_LENGTH, MAX_LENGTH);
          if (next === length) return;
          if (column) calc.textContent = '';
          length = next; dragging = true; column = null;
          rig.set(length, air.pressure);
        },
        onEnd(moved) {
          dragging = false;
          if (moved) guide(sealed ? '' : 'يدخل الهواء ويخرج عبر الفتحة، فيستقر المؤشر قرب الضغط الجوي.');
        } },
    ], { tip, taps: [
      { obj: ruler, enabled: desk, hint: 'انقر: اقترب واقرأ طول العمود', onTap: () => inspect('scale') },
      { obj: face, enabled: desk, hint: 'انقر: اقترب واقرأ الضغط', onTap: () => inspect('dial') },
    ] });
    const hideTip = () => tip.loc(group, 0, -9, 0);
    const stepBar = document.querySelector('.lbar');
    const mobileLayout = h('style', {}, `
      @media (max-width:760px) {
        body:not(.predicting):not(.hide-steps) #panel.gas-sheet {
          height:calc(52vh - var(--gas-steps, 76px)); bottom:calc(8px + var(--gas-steps, 76px));
        }
        body.lesson-on .lbar[data-gas-steps] { bottom:6px; }
      }
    `);
    const fitSteps = new ResizeObserver(() => ui.el.style.setProperty('--gas-steps', (stepBar.offsetHeight + 8) + 'px'));
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    function reset() {
      leave();
      length = initialLength; air = openAir(length);
      sealed = dragging = false; settled = true; returning = null;
      cap.position.copy(CAP_HOME); rig.set(length, air.pressure);
      clearData(); guide(); hideTip(); ui?.relock();
    }
    reset();
    function qaRead(name, which, value, wrong = false) {
      return { name, run() {
        if (view !== which || form.hidden) throw Error('إطار القراءة لم يُفتح');
        field.value = String(typeof value === 'function' ? value() : value);
        record.click();
        if (Boolean(view) !== wrong) throw Error('الحالة بعد تسليم القراءة غير مطابقة');
      } };
    }
    const measure = (i, l) => [
      ...(i ? [{ name: 'حرّك المكبس ' + i, drag: grip, to: new THREE.Vector3(0, ZERO_Y + l, 0), wait: 14 }] : []),
      { name: 'اقترب من طول العمود ' + i, tap: ruler },
      ...(!i ? [qaRead('عدّ الحجم طولاً للعمود', 'scale', 3.2, true)] : []),
      qaRead('سجّل طول العمود ' + i, 'scale', () => (length * 1000).toFixed(1)),
      { name: 'اقترب من المقياس ' + i, tap: face },
      ...(!i ? [qaRead('قراءة خاطئة للضغط', 'dial', 150, true)] : []),
      qaRead('سجّل الضغط ' + i, 'dial', () => Math.round(air.pressure / 1000)),
    ];
    return {
      group: new THREE.Group().add(group), card: false, toggles: ['steps'], reset,
      size: { w: 0.125, d: 0.092, h: 0.165 }, view: { elev: 11, azim: 4, get frameMargin() { return innerWidth <= 760 ? 1.33 : 1.22; } },
      pointer: {
        items: () => pointer.items().filter(d => d.enabled()),
        down(ray, e) {
          const handled = pointer.down(ray, e);
          if (handled && ui?.step === 0) ui.go(1);
          return handled;
        },
        move: (ray, e) => ui?.step === 1 && pointer.move(ray, e),
        up: (ray, e) => pointer.up(ray, e),
      },
      mount(panel) {
        ui = panel;
        panel.el.classList.add('gas-sheet');
        stepBar.dataset.gasSteps = '';
        panel.el.append(mobileLayout);
        fitSteps.observe(stepBar);
        bar.attach({ need: () => panel.need(''), unlock: () => { panel.unlock(); panel.need(''); } });
        panel.status('<b>' + goal + '</b><br>أسفل الأسطوانة يحاذي الصفر. \u2066S = 1.00 cm²\u2069، \u2066V = Sl\u2069.');
        panel.controls.append(form, calc);
        panel.data.append(plot.el, key, choices.el, flip.el, rows.el);
        panel.notes.append(h('p', { class: 'note' }, 'يفترض النموذج درجة حرارة الغرفة \u206620 ℃\u2069، ويهمل حجم الوصلات.'),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el);
        panel.el.querySelector('.flap-front').addEventListener('click', () => {
          const flap = panel.el.querySelector('.flap.open');
          if (!flap) return;
          const guess = ui.prediction();
          const prefix = guess == null ? '' : `توقّعك: «${panel.el.querySelectorAll('.opt')[guess].textContent}».`;
          flap.querySelector('.verdict').textContent = prefix + predictionEvidence(data);
          flap.style.minHeight = `${flap.querySelector('.answer').offsetHeight}px`;
        });
        const src = panel.el.querySelector('.answer .src');
        src.style.minHeight = '64px'; src.style.paddingRight = '76px';
        guide();
      },
      update(dt) {
        dt *= bar.update(dt);
        if (returning) {
          returning.time += dt;
          const u = Math.min(1, returning.time / 0.4);
          cap.position.lerpVectors(returning.from, sealed ? SEAT : CAP_HOME, u * (2 - u));
          if (u === 1) returning = null;
        }
        air = movePiston(air, length, dt, sealed);
        rig.set(length, air.pressure);
        const ready = stable();
        if (ready !== settled) {
          settled = ready;
          guide(ready && sealed ? 'استقر المؤشر، فيمكن المقارنة عند درجة الحرارة نفسها.' : '');
        }
        const end = inverse ? 1 : 0;
        if (fraction !== end) {
          fraction += Math.sign(end - fraction) * Math.min(Math.abs(end - fraction), dt / 0.95);
          drawGraph();
          if (fraction === 1) {
            choices.el.hidden = !!reference; key.hidden = !reference; guide();
          }
        }
      },
      debug: { bar, qa: qaFlow(pointer, [
        { name: 'الغطاء المطاطي منحرف سبعة مليمترات', drag: capPick, to: SEAT.clone().add(new THREE.Vector3(0.007, 0, 0)) },
        { name: 'الغطاء المطاطي مُدخل بعمق قليل', drag: capPick, to: SEAT.clone().add(new THREE.Vector3(0, -0.004, 0)) },
        { name: 'مفتوح رغم الوضع الخاطئ', run() { if (sealed || cap.position.distanceTo(CAP_HOME) > 0.0001) throw Error('الغطاء المطاطي لم يعُد إلى مكانه'); } },
        { name: 'سدّ فتحة الأسطوانة', drag: capPick, to: SEAT },
        ...[initialLength, 0.024, 0.016, 0.04].flatMap((l, i) => measure(i, l)),
        { name: 'بدّل المحور الأفقي', run: () => flip.btns[0].click(), wait: 2 },
        { name: 'احكم بعد رصد النقاط', run() {
          if (bar.finished || choices.el.hidden || !key.hidden) throw Error('ظهرت النتيجة قبل الحكم');
          choices.btns[1].click();
          if (!reference || reference.count !== data.length || key.hidden) throw Error('لم يُتحقّق بحسب القراءات');
        } },
        { name: 'اكشف استنتاج الكتاب', run() {
          if (!bar.finished || data.length !== 4 || fraction !== 1) throw Error('نقاط القياس أو تبديل المحور لم يكتمل');
          ui.go(2);
          ui.el.querySelector('.flap-front').click();
          if (!ui.el.querySelector('.flap.open')) throw Error('الاستنتاج لم يُفتح');
        } },
      ]) },
      dispose() {
        fitSteps.disconnect();
        ui?.el.classList.remove('gas-sheet');
        ui?.el.style.removeProperty('--gas-steps');
        mobileLayout.remove();
        canvas.removeEventListener('pointerleave', hideTip);
        pointer.dispose(); bar.dispose();
      },
    };
  },
};
