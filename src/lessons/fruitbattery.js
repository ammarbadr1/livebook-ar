import * as THREE from 'three';
import { fruitRig, Y } from './kit/fruitRig.js';
import { polarize, fitFruit } from './kit/fruitCell.js';
import { Bench, nets } from './kit/bench.js';
import { draggable } from './kit/interact.js';
import { readMeterTick } from './kit/meterReading.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, buttons, table, note, chart } from './kit/ui.js';

const fixed = [
  ['E.-', 'S.b'],
  ['S.a', 'R.b'],
];
const links = [
  ['E.+', 'R.a', 'صِل المربط الأحمر لصفيحة النحاس بالمربط الأيسر لعلبة المقاومات.'],
  ['R.a', 'V.1.5', 'صِل المربط الأحمر \u20661.5 V\u2069 لمقياس الفولت بالمربط الأيسر لعلبة المقاومات.'],
  ['R.b', 'V.-', 'صِل المربط الأسود لمقياس الفولت بالمربط الأيمن لعلبة المقاومات، ليصبح على التفرع معها.'],
];
export default {
  id: 'fruitbattery',
  fig: '',
  title: 'قياس القوة المحركة الكهربائية لبطارية فاكهة ومقاومتها الداخلية',
  stampText: 'قياس',
  predict: {
    q: 'نُبقي موضعي الصفيحتين المعدنيتين، وننقص المقاومة الخارجية. فكيف يتغير التوتر بين طرفي بطارية الفاكهة؟',
    options: ['ينقص', 'لا يتغير', 'يزداد'],
    answer: 0,
    hint: 'عندما تتغير المقاومة الخارجية، قد يتغير هبوط التوتر داخل البطارية أيضاً.',
  },
  conclusion: {
    crops: [
      { page: 95, rect: [76.0, 422.0, 526.0, 507.0] },
      { page: 95, rect: [76.0, 702.0, 526.0, 742.0] },
    ],
    quote: 'من \u2066E = U + Ir\u2069 يمكن أن نكتب \u2066E = U + (U/R)r\u2069… والمقاومة الداخلية لبطارية الفاكهة كبيرة، فيسهل قياسها. لكنها تتغير بوضوح أثناء التجربة. لذا يجب أن يكون القياس سريعاً قدر الإمكان، وأن ينتهي قبل أن تتغير المقاومة الداخلية كثيراً.',
    why: 'صفيحة النحاس قطب موجب، وصفيحة الزنك قطب سالب. مقياس الفولت موصول بين طرفي علبة المقاومات، ونعدّ \u2066U/R\u2069 تقريباً تيار المولّد؛ والتقاطع مع المحور العمودي في المخطط \u2066U–I\u2069 هو E، والقيمة المطلقة للميل هي r. والمسافة بين القطبين وعمق الغرس والتفريغ المستمر قد تؤثر كلها في المقاومة الداخلية، فيجب أخذ مجموعة القراءات بسرعة في الشروط نفسها.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const rig = fruitRig(),
      { group, circuit, fruit, box, sw, meter } = rig;
    function fixLeads() {
      circuit.wire(...fixed[0], {
        color: 0x463f39,
        points: [
          [-0.175, 0.02, 0.105],
          [-0.147, 0.012, 0.124],
          [0.131, 0.012, 0.124],
          [0.159, 0.01, 0.088],
          [0.152, 0.02, 0.054],
        ],
      });
      circuit.wire(...fixed[1], {
        points: [
          [0.108, 0.024, 0.041],
          [0.103, 0.022, 0.025],
          [0.099, 0.009, 0.008],
          [0.089, 0.02, -0.004],
        ],
      });
    }
    fixLeads();
    const bench = new Bench(circuit, group, { locked: fixed, unscrew: false, onChange: changed }),
      wiring = bench.pointer();
    let ui,
      rows,
      plot,
      form,
      fields,
      summary,
      aim,
      near = false,
      active = null,
      series,
      number,
      baseline,
      reference,
      alternate,
      comparison,
      elapsed,
      pending;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'cell', title: 'اصنع بطارية فاكهة', todo: 'اغرس صفيحتي النحاس والزنك في الإجاصة، على بعد نحو \u20661 cm\u2069 بينهما.', target: () => aim },
        { id: 'wire', title: 'صِل الدارة', todo: 'استعمل علبة المقاومات حملاً، وصِل مقياس الفولت على التفرع معها.', target: () => aim },
        { id: 'measure', title: 'غيّر المقاومة واقرأ التوتر', todo: 'أبقِ موضعي القطبين، وقِس التوتر بين طرفي المولّد عند عدة مقاومات خارجية.', target: () => aim },
        { id: 'fit', title: 'قدّر E وr', todo: 'افتح القاطعة، وارسم في الدفتر U بدلالة \u2066U/R\u2069.', target: () => aim },
        {
          id: 'compare',
          title: 'غيّر موضع القطبين',
          todo: 'أبقِ المقاومة الخارجية نفسها، وقارن التوتر بين الطرفين بعد تغيير المسافة بين الصفيحتين أو عمق الغرس.',
          target: () => aim,
        },
      ],
    });
    const say = (s, o) => {
      aim = near ? null : o;
      bar.say(s);
    };
    const snap = () => {
      const g = fruit.source.geometry();
      return { spacing: Math.round(g.spacing), depths: g.depths.map(Math.round) };
    };
    const formed = () => fruit.source.geometry().depths.every((d) => d > 0);
    function topology() {
      const net = nets(circuit, { closedSwitch: false }),
        missing = links.find(([a, b]) => net(a) !== net(b));
      const nodes = ['E.+', 'E.-', 'R.b'].map(net);
      return { missing, extra: new Set(nodes).size !== 3 || nodes.includes(net('V.3')) };
    }
    const enough = (rows) => {
      const rs = rows.map((p) => p.ohms);
      return new Set(rs).size >= 4 && Math.max(...rs) >= 3 * Math.min(...rs);
    };
    function guide() {
      if (near === 'meter') return say('اقرأ التدريج \u20660–1.5 V\u2069 على امتداد المؤشر، وكل قسم صغير \u20660.05 V\u2069. انقر على خط التدريج المقابل لتسجّل هذه المجموعة.');
      if (!formed()) {
        const i = fruit.source.geometry().depths.findIndex((d) => d <= 0);
        return say('أمسك ملقط ' + (i ? 'صفيحة الزنك' : 'صفيحة النحاس') + '، وادفعه في لب الإجاصة. والمسافة بين الصفيحتين نحو ⁦1 cm⁩.', fruit.blades[i]);
      }
      if (near === 'plates') {
        const g = snap();
        const target = alternate
          ? 'المسافة الأصلية بين الصفيحتين ⁦' + baseline.geo.spacing + ' mm⁩، وعمق الغرس الأصلي ⁦' + baseline.geo.depths.join(' / ') + ' mm\u2069.'
          : '';
        return say(
          'المسافة الحالية بين الصفيحتين ⁦' + g.spacing + ' mm⁩، وعمق غرس النحاس والزنك ⁦' + g.depths.join(' / ') + ' mm\u2069.' + target + 'بعد التثبيت عُد إلى المنظر الكامل وتابع.',
        );
      }
      const { missing, extra } = topology();
      if (extra || missing) {
        if (sw.closed && meter.reverse)
          return say('انحرف المؤشر يسار خط الصفر. افتح القاطعة، وصِل المربط الأحمر لمقياس الفولت بالجهة الأعلى كموناً من علبة المقاومات.', sw.group);
        if (sw.closed) return say('افتح القاطعة أولاً، ثم غيّر وصل مقياس الفولت أو علبة المقاومات.', sw.group);
        return say(
          extra ? 'أحد الأسلاك يتجاوز عنصراً أو موصول بمجال آخر؛ فتحقق منه وانزعه.' : missing[2],
          extra ? null : bench.posts.find((p) => p.id === missing[0]).ring,
        );
      }
      if (comparison) return say(comparison);
      if (baseline) {
        if (box.part.R !== reference.ohms)
          return say('أعِد علبة المقاومات إلى ⁦' + reference.ohms + ' Ω⁩، وأبقِ المقاومة الخارجية نفسها، ثم قارن موضع القطبين.', box.knobs[0]);
        const g = snap(),
          sp = Math.abs(g.spacing - baseline.geo.spacing) > 1,
          dep = g.depths.some((d, i) => Math.abs(d - baseline.geo.depths[i]) > 1);
        if (alternate && (sp || dep))
          return say(
            sw.closed
              ? 'قِيس الموضع بعد التغيير. افتح القاطعة، ثم أعِد القطبين إلى ثقبيهما الأصليين.'
              : 'أعِد المسافة الأصلية بين الصفيحتين ⁦' +
                  baseline.geo.spacing +
                  ' mm⁩، وعمق غرس النحاس والزنك ⁦' +
                  baseline.geo.depths.join(' / ') +
                  ' mm⁩. ثم قِس عند المقاومة نفسها، لتتحقق هل انحرفت البطارية.',
            sw.closed ? sw.group : fruit.blades[alternate.index],
          );
        if (alternate)
          return say(
            sw.closed ? 'اقرأ التوتر بين الطرفين مرة أخرى في الموضع الأصلي، وقارنه بالقراءة السابقة.' : 'أُعيد الموضع، فأغلق القاطعة واقرأ التوتر بين الطرفين.',
            sw.closed ? meter.group : sw.group,
          );
        if (!sp && !dep)
          return say(
            sw.closed ? 'افتح القاطعة أولاً، ثم غيّر المسافة بين الصفيحتين أو عمق الغرس فقط.' : 'أبقِ علبة المقاومات ثابتة، واغرس إحدى الصفيحتين أعمق قليلاً، أو انقل إحداهما أفقياً لتغيّر المسافة بينهما.',
            sw.closed ? sw.group : fruit.blades[0],
          );
        if (sp && dep) return say('تغيّرت المسافة والعمق معاً. أعِد أحد الشرطين، ثم قارن.', fruit.blades[0]);
      } else if (series && enough(series.samples)) {
        return say(
          sw.closed
            ? 'سُجّلت قراءات المقاومات الخارجية الأربع. افتح القاطعة، وقارن في الدفتر U و\u2066U/R\u2069.'
            : 'افتح الدفتر، وقدّر E وr من المخطط \u2066U–I\u2069 لهذه المجموعة.',
          sw.closed ? sw.group : null,
        );
      }
      if (!box.part.R) return say('علبة المقاومات على وضع \u20660 Ω\u2069، فلا يمكن حساب التيار من \u2066U/R\u2069. أدِر الزر لتصل مقاومة.', box.knobs[0]);
      if (!sw.closed) return say('أغلق القاطعة، واقرأ على اللوحة التوتر بين طرفي علبة المقاومات.', sw.group);
      if (series?.samples.at(-1)?.ohms === box.part.R && !baseline)
        return say('سُجّلت ⁦' + box.part.R + ' Ω⁩. يمكنك فتح القاطعة ثم تغيير القيمة، لتقصّر زمن كل تفريغ.', box.knobs[0]);
      say('علبة المقاومات ⁦' + box.part.R + ' Ω⁩. انقر على مقياس الفولت لتقترب، واقرأ التوتر بين طرفي المولّد.', meter.group);
    }
    function changed(_, ev = {}) {
      if (ev.msg) return say(ev.msg);
      const { missing, extra } = topology();
      if (formed() && sw.closed && !missing && !extra && box.part.R > 0) bar.done('wire');
      updateGraph();
      guide();
    }
    function leave() {
      if (near) ctx.back();
      near = false;
      bar.near(false);
      guide();
    }
    function viewMeter() {
      near = 'meter';
      bar.near(true);
      const p = group.worldToLocal(meter.group.face.getWorldPosition(new THREE.Vector3()));
      ctx.look(p.toArray(), [0, 0.012, 1], 0.14, leave);
      guide();
    }
    function updateGraph() {
      if (!plot) return;
      const samples = baseline?.samples || series?.samples || [],
        fit = fitFruit(samples);
      plot.el.hidden = !samples.length;
      plot.series[0].points = samples.map((p) => [(1000 * p.volts) / p.ohms, p.volts]);
      plot.x.max = Math.max(0.45, ...plot.series[0].points.map((p) => p[0] * 1.1));
      plot.series[1].points =
        fit && enough(samples)
          ? [
              [0, fit.emf],
              [plot.x.max, fit.emf - fit.kOhm * plot.x.max],
            ]
          : [];
      plot.draw();
      form.hidden = !!baseline || sw.closed || !enough(samples);
      const shown = baseline || series;
      summary.textContent = shown
        ? 'المجموعة ' +
          shown.id +
          ' في المخطط: المسافة بين الصفيحتين ⁦' +
          shown.geo.spacing +
          ' mm⁩، وعمق غرس النحاس والزنك ⁦' +
          shown.geo.depths.join(' / ') +
          ' mm\u2069.' +
          (baseline ? 'التقدير في هذه المجموعة: ⁦E = ' + baseline.emf.toFixed(2) + ' V، r = ' + baseline.kOhm.toFixed(2) + ' kΩ\u2069.' : '')
        : '';
    }
    function read(hit) {
      const fault = topology();
      if (!formed() || !sw.closed || fault.missing || fault.extra || !box.part.R) {
        leave();
        return;
      }
      const reading = readMeterTick(meter, hit);
      if (reading.error) return say(reading.error);
      const geo = snap(),
        ohms = box.part.R,
        volts = reading.value;
      const old = !baseline && series?.samples.find((p) => p.ohms === ohms);
      const drift = old && Math.abs(old.volts - volts) > 0.049;
      if (!series || drift) series = { id: ++number, geo, samples: [] };

      rows.add([
        String(series.id),
        String(geo.spacing) + ' / ' + geo.depths.join(' / '),
        String(ohms),
        volts.toFixed(2),
        ((1000 * volts) / ohms).toFixed(3),
        Math.round(elapsed) + ' s',
      ]);
      if (baseline) {
        const sp = Math.abs(geo.spacing - baseline.geo.spacing) > 1,
          dep = geo.depths.some((d, i) => Math.abs(d - baseline.geo.depths[i]) > 1);
        if (ohms === reference.ohms) {
          if (alternate && !sp && !dep) {
            const bracket = [reference.volts, volts];
            const above = bracket.every((v) => alternate.volts - v >= 0.049),
              below = bracket.every((v) => v - alternate.volts >= 0.049);
            if (Math.abs(reference.volts - volts) <= 0.051 && (above || below)) {
              comparison =
                ohms +
                ' Ω⁩: القراءة في الموضع الأصلي ⁦' +
                reference.volts.toFixed(2) +
                ' V⁩، وبعد تغيير ' +
                alternate.what +
                ' القراءة ⁦' +
                alternate.volts.toFixed(2) +
                ' V⁩، وبعد الإعادة إلى الموضع الأصلي ⁦' +
                volts.toFixed(2) +
                ' V\u2069.';
              bar.done('compare');
            } else {
              reference = { ohms, volts };
              alternate = null;
              updateGraph();
              leave();
              return say('بعد إعادة الموضع، لا تكفي القراءات الثلاث للتمييز بين أثر الموضع وانحراف التفريغ. افتح الدارة وانتظر قليلاً، واتخذ القراءة الحالية مرجعاً للمقارنة من جديد.');
            }
          } else if (!alternate && sp !== dep) {
            if (Math.abs(volts - reference.volts) < 0.049) {
              updateGraph();
              leave();
              return say('الفرق بين القراءتين أقل من قسم. أبقِ المقاومة الخارجية نفسها، وغيّر المسافة بين الصفيحتين أو عمق الغرس أكثر قليلاً.');
            }
            const displacement = fruit.blades.map((blade, i) => blade.position.distanceTo(baseline.positions[i]));
            alternate = { volts, what: sp ? 'المسافة بين الصفيحتين' : 'عمق الغرس', index: displacement[0] >= displacement[1] ? 0 : 1 };
          }
        }
      } else {
        if (!old || drift) series.samples.push({ ohms, volts });
        if (drift) {
          bar.undo('measure');
          updateGraph();
          leave();
          return say('تغيّرت قراءة الحمل نفسه قسماً على الأقل. تبقى المجموعة القديمة في الجدول، وتبدأ القراءة الحالية مجموعة جديدة.');
        }
        if (enough(series.samples)) bar.done('measure');
      }
      updateGraph();
      leave();
    }
    function estimate() {
      if (sw.closed || !series || !enough(series.samples)) return;
      const fit = fitFruit(series.samples);
      if (!fit || fit.kOhm <= 0) return say('نقاط هذه المجموعة لا تُظهر اتجاهاً هابطاً، فراجع موضع القطبين والمقاومة الخارجية وقراءة المقياس.');
      const maxResidual = Math.max(
        ...series.samples.map((p) => Math.abs(p.volts - fit.emf + (fit.kOhm * 1000 * p.volts) / p.ohms)),
      );
      if (maxResidual > 0.055) return say('بعض النقاط تبتعد عن المستقيم أكثر من قسم صغير. احتفظ بهذا الجدول، وبعد قطع التيار قِس مجموعة أخرى، وقصّر زمن كل تغذية.');
      const [e, r] = fields.map((f) => f.valueAsNumber);
      if (!Number.isFinite(e) || Math.abs(e - fit.emf) > 0.035) return say('اقرأ التقاطع مع المحور العمودي عند مد المستقيم إلى \u2066I = 0\u2069، بوحدة V.');
      if (!Number.isFinite(r) || Math.abs(r - fit.kOhm) > Math.max(0.12, fit.kOhm * 0.1))
        return say('اقسم هبوط التوتر على المستقيم على زيادة شدة التيار؛ والمحور الأفقي بـ mA، فتكون وحدة المقاومة الداخلية kΩ.');
      baseline = { ...series, emf: e, kOhm: r, positions: fruit.blades.map((b) => b.position.clone()) };
      reference = series.samples.at(-1);
      bar.done('fit');
      updateGraph();
      guide();
    }
    let from, axis, angle, initialDigit, knobBase;
    const drags = [
      ...fruit.blades.map((b, i) => ({
        obj: b,
        plane: 'xz',
        offset: Y,
        hint: 'أمسك الملقط وادفعه أو اسحبه، وانقله أفقياً لتغيّر المسافة بين الصفيحتين',
        enabled: () => near !== 'meter',
        onTap() {
          if (near) return;
          near = 'plates';
          bar.near(true);
          ctx.look([-0.115, Y, 0.06], [0, 1, 0.32], ctx.camera.aspect < 1 ? 0.2 : 0.29, leave);
          guide();
        },
        onStart() {
          from = b.position.clone();
          axis = null;
        },
        onDrag(p, start) {
          if (!start) return;
          if (sw.closed) return say('افتح القاطعة أولاً، ثم حرّك صفيحتي النحاس والزنك، كي لا تسجّل شرطين هندسيين مختلفين في مجموعة واحدة.', sw.group);
          const old = b.position.clone();
          const dx = p.x - start.x,
            dz = p.z - start.z;
          if (!axis && Math.max(Math.abs(dx), Math.abs(dz)) > 0.0015)
            axis = Math.abs(dx) > Math.abs(dz) ? 'spacing' : 'depth';
          if (!axis) return;
          fruit.shift(i, from, dx, dz, axis === 'spacing');
          if (old.distanceToSquared(b.position) < 1e-12) return;
          if (series) {
            series = null;
            if (!baseline) bar.undo('measure');
          }
          circuit.solve();
          const g = snap();
          say('المسافة بين الصفيحتين ⁦' + g.spacing + ' mm⁩؛ وعمق غرس النحاس والزنك ⁦' + g.depths.join(' / ') + ' mm\u2069.');
        },
        onEnd() {
          if (alternate && !sw.closed && b.position.distanceTo(baseline.positions[i]) < 0.003) {
            const dest = baseline.positions[i];
            fruit.set(i, dest.x, dest.z);
            circuit.solve();
          }
          if (formed()) bar.done('cell');
          updateGraph();
          guide();
        },
      })),
      ...box.knobs.map((knob, i) => ({
        obj: knob,
        plane: 'xz',
        offset: 0.043,
        enabled: () => !near,
        hint: i ? 'أدِر زر خانة المئات' : 'أدِر زر خانة الآلاف',
        onStart(p) {
          knobBase = group.worldToLocal(knob.getWorldPosition(new THREE.Vector3()));
          angle = p ? Math.atan2(p.x - knobBase.x, knobBase.z - p.z) : 0;
          initialDigit = box.digits[i];
        },
        onDrag(p, start) {
          if (!start) return;
          let delta = Math.atan2(p.x - knobBase.x, knobBase.z - p.z) - angle;
          delta = Math.atan2(Math.sin(delta), Math.cos(delta));
          const fromCenter = Math.hypot(start.x - knobBase.x, start.z - knobBase.z) < 0.004;
          box.set(i, initialDigit + Math.round(fromCenter ? (p.x - start.x) / 0.005 : delta / (Math.PI / 5)));
          circuit.solve();
          changed();
        },
        onEnd: guide,
      })),
    ];
    const manip = draggable(group, drags, { highlight: true });
    function freshGroup() {
      if (sw.closed) return say('افتح القاطعة أولاً، ثم ابدأ مجموعة جديدة.', sw.group);
      series = baseline = reference = alternate = comparison = null;
      fields.forEach((f) => (f.value = ''));
      bar.undo('measure', 'fit', 'compare');
      updateGraph();
      guide();
    }
    function reset() {
      if (near) leave();
      baseline = series = reference = alternate = comparison = null;
      pending = elapsed = number = 0;
      fruit.reset();
      box.set(0, 5);
      box.set(1, 0);
      sw.closed = false;
      circuit.clearWires();
      fixLeads();
      circuit.solve();
      bench.drag = null;
      bench.temp.visible = false;
      active = null;
      rows?.clear();
      if (summary) summary.textContent = '';
      fields?.forEach((f) => (f.value = ''));
      bar.undo('cell', 'wire', 'measure', 'fit', 'compare');
      updateGraph();
      guide();
    }
    reset();
    return {
      group,
      size: { w: 0.43, d: 0.26, h: 0.14 },
      view: { azim: 1, elev: 46, lookY: 0.37, margin: 1.05 },
      toggles: ['steps'],
      pointer: {
        items: () => drags,
        down(ray, e) {
          if (document.body.classList.contains('predicting')) ui?.go(1);
          if (near === 'plates') {
            if (manip.down(ray, e)) active = manip;
            return true;
          }
          if (near === 'meter') {
            const hit = ray.intersectObject(meter.dial, false)[0];
            if (hit) read(hit);
            return true;
          }
          if (wiring.down(ray, e)) {
            active = wiring;
            if (sw.closed && (bench.drag?.from || bench.drag?.wire)) {
              bench.drag = null;
              say('افتح القاطعة أولاً، ثم غيّر وصل الأسلاك.', sw.group);
            }
            return true;
          }
          if (manip.down(ray, e)) {
            active = manip;
            return true;
          }
          if (ray.intersectObject(meter.dial, false).length) {
            viewMeter();
            return true;
          }
          return false;
        },
        move(ray) {
          if (near === 'meter') return true;
          if (active) return active.move(ray);
          if (near === 'plates') return manip.move(ray);
          if (wiring.move(ray)) return true;
          return manip.move(ray);
        },
        up() {
          const last = active;
          active = null;
          return last?.up();
        },
      },
      mount(panel) {
        ui = panel;
        bar.attach(panel);
        rows = table(['المجموعة', 'المسافة/عمق النحاس/عمق الزنك \u2066mm\u2069', 'R / Ω', 'U / V', 'U/R / mA', 'زمن التغذية المتراكم']);
        plot = chart({
          x: { label: 'I / mA', min: 0, max: 0.45 },
          y: { label: 'U / V', min: 0, max: 1 },
          series: [
            { color: '#24696d', points: [], dots: true, line: false },
            { color: '#a86443', points: [] },
          ],
          height: 190,
        });
        summary = note('');
        fields = ['القوة المحركة \u2066/ V\u2069', 'المقاومة الداخلية \u2066/ kΩ\u2069'].map((label) =>
          h('input', { type: 'number', step: '.01', 'aria-label': label }),
        );
        form = h(
          'div',
          { class: 'ctl' },
          note('\u2066I ≈ U/R\u2069. من المخطط \u2066U–I\u2069 لترتيب القطبين نفسه، اقرأ التقاطع مع المحور العمودي، واحسب القيمة المطلقة للميل.'),
          h('label', {}, 'E / V ', fields[0]),
          h('label', {}, 'r / kΩ ', fields[1]),
          buttons([{ text: 'تحقق من التقدير', onClick: estimate }]).el,
        );
        panel.data.append(summary, plot.el, form, rows.el);
        panel.notes.append(
          note(
            'صفيحة النحاس موصولة بالموجب، والزنك بالسالب. وتُقرَّب المقاومة داخل الإجاصة بحسب المسافة بين الصفيحتين ومساحة التماس؛ وفي التفريغ المستمر تزداد المقاومة الداخلية الفعالة تدريجياً، وبعد الفصل تعود تدريجياً. والقراءات نتيجة هذه البطارية المحاكاة. ومقاومة مقياس الفولت الداخلية على مجال \u20661.5 V\u2069 هي \u20663 MΩ\u2069، وهي أكبر بكثير من قيم علبة المقاومات في هذه التجربة.',
          ),
          buttons([
            { text: 'احتفظ بالسجل، وقِس مجموعة أخرى', onClick: freshGroup },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
        );
        updateGraph();
        guide();
      },
      update(dt) {
        bar.update(dt);
        bench.update(dt);
        pending += dt;
        if (sw.closed) elapsed += dt;
        if (pending >= 0.15) {
          fruit.source.polarization = polarize(fruit.source.polarization, fruit.source.I, pending);
          circuit.solve();
          pending = 0;
        }
        circuit.update(dt);
      },
      dispose() {
        manip.dispose();
        bar.dispose();
        circuit.dispose();
      },
    };
  },
};
