// 必修第三册图 11.3-7。尺寸、图线和计算均来自本轮在同一根丝上的读数。
import * as THREE from 'three';
import { Bench, nets } from './kit/bench.js';
import { resistivityQA } from './kit/resistivityQA.js';
import { resistivityBench } from './kit/resistivityBench.js';
import { wireLengthStation } from './kit/wireLength.js';
import { wireDiameterStation } from './kit/wireDiameter.js';
import { hitAny } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { table, chart, note, h, buttons } from './kit/ui.js';

const mean = (values) => values.reduce((sum, n) => sum + n, 0) / values.length;
export default {
  id: 'resistivity',
  fig: '',
  title: 'قياس المقاومية لسلك معدني',
  stampText: 'قياس',
  predict: {
    q: 'يبرز من طرفي السلك المعدني جزء صغير خارج كل مربط. عند حساب المقاومية، أي طول يجب أن نأخذ؟',
    options: ['ما بين نقطتي الوصل', 'من أحد طرفي السلك إلى الطرف الآخر', 'الجزأين الخارجين عن المربطين'],
    answer: 0,
    hint: 'انظر من أين يدخل التيار، ومن أين يخرج.',
  },
  conclusion: {
    page: 69, rect: [63.77, 412.21, 378.8, 530.94],
    quote: 'يمكن إجراء هذه التجربة بالدارة التجريبية. نأخذ جزءاً من سلك مقاومة معدني ونصله بالدارة، فيكفي أن نقيس مقاومة السلك R وطوله l وقطره d… لنحسب المقاومية للمادة المصنوع منها السلك…',
    why: 'عندما تبقى درجة الحرارة ثابتة تقريباً ويكون السلك المعدني منتظم السماكة، يعطي ميل المخطط \u2066U–I\u2069 المقاومة R. ونستعمل متوسط الطول بين نقطتي الوصل l، ومتوسط القطر في ثلاثة مواضع d، فنحسب \u2066ρ = πd²R/(4l)\u2069. ومقياس الفولت موصول بين طرفي السلك، ومقياس الأمبير يتضمن تيار مقياس الفولت الصغير جداً.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const { circuit, sw, divider, sample, ammeter, voltmeter, fixed, leads } = resistivityBench();
    const group = circuit.group,
      lengths = [],
      diameters = [],
      points = [],
      line = [];
    let chosen = null,
      aim = null,
      meter = null,
      current = null,
      ui,
      lengthLog,
      diameterLog,
      viLog,
      plot,
      report,
      inputs;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'first', title: 'اختر أداة القياس وقِس الأبعاد', todo: 'قِس المسافة بين المربطين وقطر السلك. خذ أولاً الأداة المناسبة لأحدهما.', target: () => aim },
        { id: 'both', title: 'قِس البعد الآخر', todo: 'اترك سجلين للطول والقطر.', target: () => aim },
        { id: 'circuit', title: 'صِل المقياسين واضبط التوتر', todo: 'صِل مقياس الأمبير ومقياس الفولت بحسب المخطط، وابدأ من خرج صفري.', target: () => aim },
        { id: 'points', title: 'اقرأ U وI', todo: 'اضبط زالقة مقسّم التوتر، واقرأ عدة مجموعات من U وI.', target: () => aim },
        { id: 'rho', title: 'احسب المقاومية', todo: 'اقطع التيار، واحسب المقاومة من المخطط، ثم احسب المقاومية بالأبعاد المقيسة.', target: () => aim },
      ],
    });
    const say = (s, obj = null) => {
      aim = obj;
      bar.say(s);
    };
    const enter = () => {
      if (ui && document.body.classList.contains('predicting')) ui.go(1);
    };
    let onReading = null;
    const readingLabel = h('span');
    const readingInput = h('input', { type: 'number', step: 'any', inputmode: 'decimal',
      style: 'width:6em;padding:4px 6px;border:1px solid #8a8270;background:#fffdf6;font-size:16px' });
    const readingForm = h('form', {
      hidden: true,
      onsubmit(e) {
        e.preventDefault();
        onReading?.(readingInput.valueAsNumber);
      },
    }, h('label', {}, readingLabel, ' ', readingInput), h('button', { class: 'go', type: 'submit' }, 'سلّم القراءة'));
    const nearCtx = {
      look(target, dir, dist) {
        bar.near(true);
        ctx.look(target, dir, dist, leave);
      },
      ask(label, submit) {
        enter();
        if (ui.el.classList.contains('folded')) ui.fold(false);
        readingLabel.textContent = label;
        onReading = submit;
        readingInput.value = '';
        readingForm.hidden = false;
        readingInput.focus();
      },
      back() {
        onReading = null;
        readingForm.hidden = true;
        readingInput.blur();
        bar.near(false);
        ctx.back();
      },
      enter, say,
      finish() { dimensionsDone(); guide(); },
    };
    const switchLever = sw.group.children.at(-1);
    const bench = new Bench(circuit, group, { onChange: changed, locked: fixed, unscrew: false }),
      wiring = bench.pointer();
    const length = wireLengthStation(group, circuit, {
      ...nearCtx,
      record(a, b) {
        lengths.push(b - a);
        lengthLog.el.hidden = false;
        lengthLog.add([String(a), String(b), String(b - a)]);
        say(
          'الطول الفعال هذه المرة ⁦' +
            (b - a) +
            ' mm\u2069.' +
            (lengths.length === 1
              ? 'انقل المسطرة على امتداد السلك أكثر من نصف سنتيمتر، ثم اقرأ الطرفين.'
              : 'أعِد المسطرة إلى مقدمة الطاولة. فالمسافة بين المربطين تتجاوز مجال الميكرومتر \u206625 mm\u2069.'),
          length.grip,
        );
      },
    });
    const diameter = wireDiameterStation(group, sample, {
      ...nearCtx,
      record(x, d) {
        diameters.push(d);
        diameterLog.el.hidden = false;
        diameterLog.add([String(Math.round((x - sample.terminals.a[0]) * 1000)), d.toFixed(3)]);
        say(
          'على بعد ⁦' +
            Math.round((x - sample.terminals.a[0]) * 1000) +
            ' mm⁩ من نقطة الوصل اليسرى قُرئ ⁦' +
            d.toFixed(3) +
            ' mm\u2069.' +
            (diameters.length < 3 ? 'افتح سطحي القياس، وارفع الحامل وقِس في موضع آخر.' : 'افتح سطحي القياس، وارفع الحامل عن السلك وأعِده إلى مقدمة الطاولة.'),
        );
      },
    });
    function dimensionsDone() {
      if ((lengths.length >= 2 && length.stowed) || (diameters.length >= 3 && diameter.parked)) bar.done('first');
      if (lengths.length >= 2 && diameters.length >= 3 && length.stowed && diameter.parked) bar.done('both');
    }
    function phase() {
      if (length.near || !length.stowed) return 'length';
      if (diameter.near || !diameter.parked) return 'diameter';
      if (lengths.length >= 2 && diameters.length >= 3) return 'electrical';
      if (lengths.length >= 2) return 'diameter';
      if (diameters.length >= 3) return 'length';
      return chosen;
    }
    function guide() {
      const stage = phase();
      if (!stage) return say('يجب قياس المسافة بين نقطتي الوصل وقطر السلك الرفيع. كل قسم صغير في المسطرة المستقيمة أمام الطاولة \u20661 mm\u2069، ومجال الميكرومتر \u206625 mm\u2069. اختر أداة وابدأ القياس.');
      if (stage === 'length') {
        if (lengths.length >= 2) say('قُرئ الطول مرتين. اسحب المسطرة نحو مقدمة الطاولة، لتحرّر السلك المعدني.', length.grip);
        else length.guide();
      } else if (stage === 'diameter') diameter.guide();
      else guideElectrical();
    }
    function topology() {
      const net = nets(circuit, { closedSwitch: false });
      const missing = leads.find(([a, b]) => net(a) !== net(b));
      const main = ['E.+', 'E.-', 'P.B', 'A.-', 'X.b'].map(net);
      return { missing, extra: new Set(main).size !== 5 || ['A.3', 'V.15'].some((k) => main.includes(net(k))) };
    }
    function guideElectrical() {
      const { missing, extra } = topology();
      if (extra || missing) {
        if (sw.closed) return say('الوصل يحتاج إلى تعديل. افتح القاطعة أولاً، ثم غيّر الوصل.', sw.group);
        if (extra) return say('أحد الأسلاك يتجاوز أداة أو موصول بمجال آخر. انقر على السلك الزائد لتنزعه.');
        const i = leads.indexOf(missing),
          post = bench.posts.find((p) => p.id === missing[0]);
        return say(
          [
            'اسحب سلكاً من المربط الأيمن للسلك المعدني إلى مربط \u20660.6 A\u2069 في مقياس الأمبير، ليصبح مقياس الأمبير على التسلسل في الفرع.',
            'صِل المربط الأيسر للسلك المعدني بمربط \u20663 V\u2069 في مقياس الفولت.',
            'صِل المربط الأيمن للسلك المعدني بالمربط الأسود لمقياس الفولت، ليمتد بين طرفي الجزء المقيس.',
          ][i],
          post?.ring,
        );
      }
      if (!sw.closed) {
        if (bar.has('points')) return say('قُطع التيار. افتح الدفتر، واحسب المقاومية بالمخطط \u2066U–I\u2069 والأبعاد المقيسة.');
        if (divider.pos > 0.025) return say('اسحب الزالقة أولاً إلى أقصى اليسار، ليكون التوتر الابتدائي بين طرفي السلك المقيس قريباً من الصفر.', divider.slider);
        return say('وُصل المقياسان. انقر على القاطعة لتغلقها، وابدأ من خرج صفري.', sw.group);
      }
      if (!bar.has('circuit')) {
        if (divider.pos > 0.025) return say('اقطع التيار أولاً، وأعِد الزالقة إلى أقصى اليسار ثم أغلق.', sw.group);
        bar.done('circuit');
      }
      if (ammeter.over || voltmeter.over || ammeter.reverse || voltmeter.reverse)
        return say('تجاوز المؤشر المجال أو انحرف بالاتجاه المعاكس. اقطع التيار أولاً وتحقق.', sw.group);
      if (bar.has('points')) return say('سُجّلت أربع مجموعات مختلفة من القراءات. افتح القاطعة، واقرأ المخطط في الدفتر.', sw.group);
      if (lowReading()) return say('انحراف المؤشر أقل من قسم صغير. حرّك الزالقة نحو اليمين، وانتظر حتى يتضح المقياسان ثم اقرأ.', divider.slider);
      say(
        current === null ? 'انقر على مقياس الأمبير لتقترب، وقدّر موضع المؤشر.' : 'أبقِ الزالقة ثابتة، وانقر على مقياس الفولت لتقرأ توتر المجموعة نفسها.',
        current === null ? ammeter.group : voltmeter.group,
      );
    }
    function changed(c, ev = {}) {
      if (!ui) return;
      current = null;
      if (ev.msg) return say(ev.msg);
      guideElectrical();
    }
    function leave() {
      if (meter) {
        meter = null;
        nearCtx.back();
        guideElectrical();
        return;
      }
      if (length.near) length.leave();
      else if (diameter.near) diameter.leave();
    }
    function lowReading() {
      return [ammeter, voltmeter].some(part => part.value < part.range / 30);
    }
    function meterTap(ray) {
      for (const part of [ammeter, voltmeter]) {
        if (!ray.intersectObject(part.dial, false).length) continue;
        const { missing, extra } = topology();
        if (!sw.closed || !bar.has('circuit') || missing || extra || lowReading() || ammeter.over || voltmeter.over) {
          guideElectrical();
          return true;
        }
        if (part === voltmeter && current === null) {
          say('اقرأ مقياس الأمبير أولاً، لتكون القراءتان من موضع الزالقة نفسه.', ammeter.group);
          return true;
        }
        meter = part;
        const p = group.worldToLocal(part.dial.getWorldPosition(new THREE.Vector3()));
        nearCtx.look(p.toArray(), [0, 0.01, 1], 0.13);
        const isCurrent = part === ammeter;
        say(isCurrent ? 'كل قسم صغير في مقياس الأمبير \u20660.02 A\u2069، وقدّر حتى \u20660.001 A\u2069.' : 'كل قسم صغير في مقياس الفولت \u20660.1 V\u2069، وقدّر حتى \u20660.01 V\u2069.');
        nearCtx.ask(isCurrent ? 'شدة التيار \u2066I / A\u2069' : 'التوتر \u2066U / V\u2069', value => {
          const digits = isCurrent ? 3 : 2;
          if (!Number.isFinite(value) || Number(value.toFixed(digits)) !== value ||
              Math.abs(value - part.value) > 0.25 * part.range / 30) {
            return say('اقرأ التدريج أولاً بحسب المجال الموصول، ثم قدّر موضع المؤشر بين خطين متجاورين.');
          }
          leave();
          recordMeter(part, value);
        });
        return true;
      }
      return false;
    }
    function recordMeter(part, value) {
      if (part === ammeter) {
        current = value;
        guideElectrical();
        return;
      }
      const i = current;
      current = null;
      if (points.some((p) => p[0] === i)) {
        say('سُجّلت شدة التيار هذه من قبل. حرّك الزالقة ثم قِس.', divider.slider);
        return;
      }
      points.push([i, value]);
      viLog.add([i.toFixed(3), value.toFixed(2)]);
      viLog.el.hidden = plot.el.hidden = false;
      const currents = points.map((p) => p[0]);
      if (points.length >= 4 && Math.max(...currents) - Math.min(...currents) >= 0.18) {
        bar.done('points');
        bar.undo('rho');
        report.hidden = false;
        const R = slope();
        line.splice(0, line.length, [0, 0], [0.6, R * 0.6]);
      }
      plot.draw();
      say(
        'قُرئ ⁦' +
          i.toFixed(3) +
          ' A، ' +
          value.toFixed(2) +
          ' V\u2069.' +
          (bar.has('points') ? 'افتح القاطعة، واقرأ المخطط في الدفتر.' : 'حرّك الزالقة، وخذ مجموعة قراءات متباعدة.'),
        bar.has('points') ? sw.group : divider.slider,
      );
    }
    const slope = () => points.reduce((s, [i, u]) => s + i * u, 0) / points.reduce((s, [i]) => s + i * i, 0);
    function accept() {
      if (sw.closed || !bar.has('points')) return say('اقطع التيار أولاً، واحتفظ ببيانات قياسك ثم احسب.', sw.group);
      const [R, rho] = inputs.map((el) => el.valueAsNumber);
      if (!Number.isFinite(R) || Math.abs(R / slope() - 1) > 0.06)
        return say('خذ على المستقيم \u2066U–I\u2069 نقطتين متباعدتين، واقسم فرق التوتر على فرق شدة التيار.');
      const value = (R * Math.PI * (mean(diameters) * 1e-3) ** 2) / (4 * mean(lengths) * 1e-3);
      if (!Number.isFinite(rho) || Math.abs(rho / (value * 1e6) - 1) > 0.045)
        return say('احسب مساحة المقطع الدائري من متوسط القطر، واقسمها على متوسط الطول الفعال. وانتبه إلى تحويل الوحدات.');
      bar.done('rho');
      say('بحسب قراءات هذه المجموعة، ⁦R ≈ ' + R.toFixed(2) + ' Ω، ρ ≈ ' + rho.toFixed(2) + ' × 10⁻⁶ Ω·m\u2069.');
    }
    function reset() {
      leave();
      chosen = null;
      length.reset();
      diameter.reset();
      for (const arr of [lengths, diameters, points, line]) arr.length = 0;
      sw.closed = false;
      circuit.clearWires();
      for (const [a, b, options] of fixed) circuit.wire(a, b, options);
      divider.setPos(0);
      bench.drag = null;
      bench.temp.visible = false;
      current = null;
      for (const t of [lengthLog, diameterLog, viLog]) {
        t.clear();
        t.el.hidden = true;
      }
      report.hidden = plot.el.hidden = true;
      plot.draw();
      inputs.forEach((i) => (i.value = ''));
      bar.undo('first', 'both', 'circuit', 'points', 'rho');
      guide();
    }
    let active = null,
      hovered = null;
    const electric = {
      down(ray, e) {
        if (meter) return true;
        if (wiring.down(ray, e)) {
          enter();
          if (sw.closed && (bench.drag?.from || bench.drag?.wire)) {
            bench.drag = null;
            say('اقطع التيار أولاً، ثم غيّر وصل الأسلاك.', sw.group);
          }
          return true;
        }
        return meterTap(ray);
      },
      move(ray, e) {
        return !!meter || wiring.move(ray, e);
      },
      up(ray, e) {
        return wiring.up(ray, e);
      },
    };
    const instruments = { length: length.pointer, diameter: diameter.pointer, electrical: electric };
    const targets = new Map(
      [length, diameter].flatMap((station, i) =>
        station.pointer.items().map((item) => [item.obj, i ? 'diameter' : 'length']),
      ),
    );
    const objects = [...targets.keys()];
    function pointerFor(ray, select = false) {
      const stage = phase();
      if (stage === 'electrical' || length.near || diameter.near || !length.stowed || !diameter.parked)
        return instruments[stage];
      if (lengths.length >= 2 || diameters.length >= 3) return instruments[stage];
      const name = targets.get(hitAny(ray, objects));
      if (select && name) chosen = name;
      return instruments[name || stage];
    }
    const pointer = {
      items() {
        if (onReading) return [];
        const stage = phase();
        if (stage === 'electrical') return [
          ...bench.posts.map(p => ({ obj: p.pick })), { obj: switchLever.children[1] },
          { obj: divider.slider.children[0] }, { obj: ammeter.dial }, { obj: voltmeter.dial },
        ];
        const options = !length.stowed || !diameter.parked || lengths.length >= 2 || diameters.length >= 3
          ? [instruments[stage]] : [length.pointer, diameter.pointer];
        return options.flatMap(p => p.items()).filter(d => d.enabled?.() !== false);
      },
      down(ray, e) {
        if (onReading) return true;
        active = pointerFor(ray, true);
        return active?.down(ray, e) || false;
      },
      move(ray, e) {
        if (onReading) return true;
        if (active) return active.move(ray, e);
        const next = pointerFor(ray);
        if (hovered && next !== hovered) hovered.move(ray, e);
        hovered = next;
        return next?.move(ray, e) || false;
      },
      up(ray, e) {
        const last = active;
        active = null;
        return last?.up(ray, e);
      },
    };
    return {
      group,
      size: { w: 0.83, d: 0.58, h: 0.1 },
      view: { azim: 0, elev: 48, lookY: 0.28, margin: 1.04 },
      toggles: ['steps'],
      pointer, reset,
      debug: { bar, qa: resistivityQA({ group, camera: ctx.camera, pointer, length, diameter, bench,
        switchLever, divider, ammeter, voltmeter, leads, readingForm, bar,
        results: () => ({ inputs, report, points }), panel: () => ui.el,
      }) },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        ui.controls.append(readingForm);
        lengthLog = table(['الطرف الأيسر \u2066/ mm\u2069', 'الطرف الأيمن \u2066/ mm\u2069', 'الطول الفعال \u2066/ mm\u2069']);
        diameterLog = table(['البعد عن المربط الأيسر \u2066/ mm\u2069', 'القطر المقيس \u2066/ mm\u2069']);
        viLog = table(['I / A', 'U / V']);
        plot = chart({
          x: { label: 'I / A', min: 0, max: 0.6 },
          y: { label: 'U / V', min: 0, max: 1.5 },
          series: [
            { points, dots: true, line: false },
            { points: line, color: '#a95332' },
          ],
          legend: 'النقاط من قراءات المقياسين الفعلية. والمستقيم موافق يمر بالمبدأ، وميله تقدير لمقاومة الجزء المقيس.',
        });
        inputs = ['المقاومة \u2066R / Ω\u2069', 'المقاومية \u2066/ (10⁻⁶ Ω·m)\u2069'].map((s) =>
          h('input', { type: 'number', step: 'any', 'aria-label': s, style: 'width:6em' }),
        );
        report = h(
          'div',
          {},
          note('احسب R من المستقيم الموافق. وخذ متوسطي الطول والقطر في الجدول، وعوّض في \u2066ρ = πd²R/(4l)\u2069.'),
          ...inputs.map((el, i) => h('label', {}, el.getAttribute('aria-label') + ' ', el)),
          buttons([{ text: 'تحقق من نتيجة القياس', onClick: accept }]).el,
        );
        for (const el of [lengthLog.el, diameterLog.el, viLog.el, plot.el, report]) el.hidden = true;
        ui.data.append(lengthLog.el, diameterLog.el, viLog.el, plot.el, report);
        ui.notes.append(
          note('قِس الأبعاد أولاً والتيار مقطوع. والطرفان الثابتان لمقسّم التوتر في المخطط موصولان بالمولّد، ونأخذ توتراً متغيراً من الزالقة.'),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
        );
        guide();
      },
      update(dt) {
        length.update(dt);
        diameter.update(dt);
        circuit.update(dt);
        bench.update(dt);
        bar.update(dt);
      },
      dispose() {
        length.dispose();
        diameter.dispose();
        bar.dispose();
      },
    };
  },
};
