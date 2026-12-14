// 必修三图 11.5-1～3。两支实物表笔在灯泡电路、串入处和独立定值电阻间移动。
import * as THREE from 'three';
import { paint } from '../live/ink.js';
import { Circuit, battery, switchPart, lampPart, resistorPart } from './kit/circuit.js';
import { qaFlow } from './kit/chemlesson.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, table } from './kit/ui.js';
import { METER_STOPS, ohmScaleValue } from './kit/multimeter.js';
import { multimeterTool } from './kit/multimeterTool.js';
import { meterProbes } from './kit/meterProbes.js';

export default {
  id: 'multimeter',
  fig: '',
  title: 'التدرّب على استعمال المقياس متعدد الأغراض ذي المؤشر',
  stampText: 'قياس',
  predict: {
    q: 'كيف نقيس بمقياس واحد التوتر بين طرفي مصباح وشدة التيار المار فيه وقيمة مقاومة ثابتة؟ عند الانتقال من قياس التوتر إلى قياس التيار، كيف نصل المسبارين؟',
    options: ['نقطع التيار، ونفتح الدارة في موضع، ونصل المقياس على التسلسل', 'نُبقيه على التفرع، ونغيّر إلى وضع التيار فقط', 'نجعل المسبارين يتلامسان مباشرة'],
    answer: 0,
  },
  conclusion: {
    page: 76, rect: [216.5, 655.02, 531.56, 718.13],
    quote: 'قبل الاستعمال يجب ضبط برغي تثبيت المؤشر، ليشير المؤشر إلى صفر التدريج. وعند الاستعمال، ندير أولاً مفتاح الاختيار إلى الموضع المقابل للمقدار الفيزيائي المقيس، ونختار المجال المناسب.',
    why: 'وضع التوتر المستمر يوصل على التفرع بين طرفي المصباح، ووضع التيار المستمر يوصل على التسلسل في موضع القطع. ووضع المقاومة يغذّيه عمود داخل المقياس. فإذا كان العنصر موصولاً في دارة، نقطع أولاً المولّد الخارجي، ثم نفصل أحد طرفي العنصر، ليصبح معزولاً عن الفروع الأخرى. وعند كل تغيير للمضاعِف نقصر المسبارين أولاً ونضبط الصفر. وصفر تدريج الأوم في الطرف الأيمن، ويجب ضرب القراءة بالمضاعِف.',
    src: 'الكهرباء · الدارات الكهربائية',
  },
  create(ctx) {
    const circuit = new Circuit(),
      group = circuit.group;
    const meter = circuit.add(multimeterTool({ largeSelector: true }), [-0.14, 0]);
    // 让螺丝槽略高于表壳，调零时步骤光圈落在槽口这一层。
    meter.zero.scale.y = 1.4;
    meter.zero.position.y += 0.0002;
    circuit.add(battery('E', { cells: 1, emf: 1.5, r: 0.2 }), [0.04, -0.11]);
    const sw = circuit.add(switchPart('S'), [0.15, -0.1]);
    const lamp = circuit.add(lampPart('L', { rated: 1.5, R0: 3, Rhot: 12 }), [0.16, 0]);
    const resistor = circuit.add(resistorPart('R', { R: 1000 }), [0.105, 0.106]);
    for (const sign of [-1, 1]) {
      const lead = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sign * 0.012, 0.016, -0.004),
        new THREE.Vector3(sign * 0.021, 0.016, -0.004),
        new THREE.Vector3(sign * 0.024, 0.016, 0.006),
      ]);
      resistor.group.add(new THREE.Mesh(new THREE.TubeGeometry(lead, 12, 0.00072, 8, false), paint(0x8f9692)));
    }
    const plug = new THREE.Group(),
      metal = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.011, 16), paint(0xb5b2a2));
    metal.position.y = 0.006;
    plug.add(metal);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.0045, 0.019, 20), paint(0x986849));
    grip.position.set(0, 0.011, -0.005);
    grip.rotation.x = -0.58;
    plug.add(grip);
    circuit.add({ name: 'J', group: plug, terminals: { pin: [0, 0.002, 0] }, branches: () => [] }, [0, 0]);
    const attached = circuit.terminalWorld('L.a'),
      loose = new THREE.Vector3(0.073, 0.001, -0.016);
    let plugged = true,
      pair;
    function parkPlug(on) {
      circuit.removeWire('J.pin', 'L.a');
      plugged = on;
      plug.position.copy(on ? attached : loose);
      pair?.follow('J.pin');
      if (on) circuit.wire('J.pin', 'L.a', { draw: false });
      circuit.solve();
    }
    circuit.wire('E.+', 'S.a', { color: 0xac5140 });
    circuit.wire('S.b', 'J.pin');
    circuit.wire('L.b', 'E.-', { color: 0x535b60, points: [
      [0.195, 0.018, 0.001], [0.202, 0.009, -0.132], [0.006, 0.008, -0.139], [0.005, 0.02, -0.105],
    ] });
    parkPlug(true);
    // 台面上的套圈标出笔尖和拔下的插头可以停放的位置。
    const point = (x, y, z) => new THREE.Vector3(x, y, z);
    function seat(at, color) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.008, 0.0094, 40),
        new THREE.MeshBasicMaterial({ color }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(at.x, 0.0006, at.z);
      group.add(ring);
    }
    seat(loose, 0xaa8667);
    const lampLeft = 'L.a', lampRight = 'L.b', pin = 'J.pin';
    const bothOn = (a, b) => (red.target === a && black.target === b) || (black.target === a && red.target === b);
    const stop = () => METER_STOPS[meter.stop];
    const bias = () => ({ 1: 0.13, 10: -0.11, 100: 0.08 }[stop().multiplier] || 0);
    const steps = [['zero', 'الضبط الميكانيكي للصفر'], ['volt', 'قِس التوتر'], ['amp', 'قِس التيار'], ['cal', 'ضبط صفر الأوم'], ['ohm', 'قِس المقاومة'], ['off', 'أعِد المقياس']];
    let ui, aim, overload = false, near = '', calibrated = false, adjustment = 0, plugReturn, movingPlug;
    const bar = lessonBar({ ...ctx, group, back: leave,
      steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => ui?.step === 1 ? aim : null })) });
    pair = meterProbes(circuit, [lampLeft, lampRight, pin, 'R.a', 'R.b'], {
      bearing: (name, target) => target === lampRight ? Math.PI / 4 : target === lampLeft && name === 'red' ? -Math.PI / 4 : 0,
      guides(name, target, joined) {
        if (joined && name === 'red') {
          const tip = pair.probes.red.handle.position;
          return [[tip.x + 0.038, 0.009, tip.z - 0.016], [tip.x + 0.047, 0.007, tip.z + 0.030], [tip.x + 0.035, 0.007, tip.z + 0.057]];
        }
      },
      dock: { radius: 0.02, miss: 'رأس المسبار لم يلامس نقطة التوصيل، فعاد المسبار إلى موضعه.' },
      homes: { red: [-0.015, 0.001, 0.067], black: [-0.061, 0.001, 0.067] },
      allow(name, target) {
        if (!target) return '';
        if (stop().mode === 'ohm' && !target.startsWith('R.')) return 'وضع الأوم يغذّيه عمود داخل المقياس، فقِس مقاومة منفصلة عن الدارة.';
        if (stop().mode === 'amp' && sw.closed) return 'القاطعة ما زالت مغلقة؛ اقطع التيار أولاً ثم صِل مقياس الأمبير.';
        const other = name === 'red' ? black : red;
        if (target === other.target) return 'لامس المسباران المربط نفسه؛ صِل كلاً منهما بطرف.';
        if (stop().mode === 'amp' && plugged && [other.target, target].every(t => t === lampLeft || t === lampRight))
          return 'وصل وضع التيار على التفرع بين طرفي المصباح يقصُر المصباح. اقطع التيار أولاً، وافصل السلك في موضع واحد.';
        return '';
      },
      mayLift: name => sw.closed && stop().mode === 'amp' && pair.probes[name].target ? 'افتح القاطعة أولاً، ثم حرّك المسبار الموصول على التسلسل في الدارة.' : '',
      changed(reason) { guide(reason); },
    });
    const { red, black } = pair.probes;
    seat(red.home, 0xaa5140);
    seat(black.home, 0x4d595b);
    const parked = p => p.handle.position.distanceTo(p.home) < 0.0001 && !p.target && !pair.shorted;
    const unparked = () => !parked(red) ? red : !parked(black) ? black : null;
    const onCircuit = p => [lampLeft, lampRight, pin].includes(p.target);
    const connected = () => {
      if (bar.current === 'volt') return stop().mode === 'volt' && sw.closed && plugged && red.target === lampLeft && black.target === lampRight;
      if (bar.current === 'amp') return stop().mode === 'amp' && sw.closed && !plugged && red.target === pin && black.target === lampLeft;
      return bar.current === 'ohm' && stop().mode === 'ohm' && calibrated && bothOn('R.a', 'R.b');
    };
    const readable = () => connected() && meter.fraction > 0 && meter.fraction <= 1 &&
      (stop().mode !== 'ohm' || (meter.fraction >= 0.2 && meter.fraction <= 0.8));
    const rows = table(['الوضع', 'التدريج', 'القيمة المقيسة']);
    const field = () => h('input', { type: 'number', step: 'any', inputmode: 'decimal', required: true,
      style: 'width:5.4em;font:inherit;padding:3px 6px;margin-left:6px' });
    const raw = field(), value = field(), rawLabel = h('span'), resultLabel = h('span');
    const form = h('form', { hidden: true, 'data-keep': '1', onsubmit(e) { e.preventDefault(); record(); },
      style: 'line-height:1.8;font-variant-numeric:tabular-nums' },
      h('label', { style: 'display:block' }, rawLabel, raw),
      h('label', { style: 'display:block' }, resultLabel, value),
      h('button', { type: 'submit', class: 'go', style: 'margin-top:6px' }, 'سجّل القراءة'));
    const status = h('p', { class: 'status', style: 'font-variant-numeric:tabular-nums' });
    const bypass = h('figure', { hidden: true, style: 'margin:0 0 8px' },
      h('figcaption', {}, 'لو أُغلقت القاطعة، كيف يتوزع التيار؟ (توضيحي)'),
      h('div', { html: `<svg viewBox="0 0 264 90" style="display:block;width:100%;max-width:290px" role="img" aria-label="يمر جزء صغير من التيار في المصباح، ومعظمه في مقياس الأمبير ذي المقاومة الداخلية الصغيرة، فيتجاوز المجال.">
        <g fill="none" stroke="#536068" stroke-width="2">
          <path d="M6 43h24m0 0V22h202v21h24 M30 43v28h202V43"/>
          <circle cx="30" cy="43" r="2" fill="#536068"/><circle cx="232" cy="43" r="2" fill="#536068"/>
          <circle cx="130" cy="22" r="11" fill="#fffaf0"/><path d="m122 14 16 16m-16 0 16-16"/>
          <circle cx="130" cy="71" r="14" fill="#fffaf0"/>
        </g>
        <path d="m83 18 9 4-9 4z" fill="#536068"/>
        <path d="M43 67h38v-5l15 9-15 9v-5H43z" fill="#a44e37"/>
        <g text-anchor="middle" font-family="sans-serif" font-size="15">
          <text x="130" y="76" fill="#38494e">A</text>
          <text x="183" y="17" fill="#38494e">المصباح</text><text x="183" y="65" fill="#93432f">تجاوز المجال</text>
        </g></svg>` }));
    const unit = () => ({ volt: 'V', amp: 'mA', ohm: 'Ω' }[stop().mode]);
    const dcPlaces = () => ({ '2.5 V': 2, '10 V': 1, '50 mA': 1, '500 mA': 0 }[stop().label]);
    const dcGuide = () => 'التدريج الداخلي: كل قسم صغير ⁦0.2⁩، ونقدّر حتى ⁦0.1⁩. حوّل بحسب المجال، وقرّب إلى ' + 10 ** -dcPlaces() + ' ' + unit() + '.';
    const active = () => !pair.returning && !plugReturn;
    const atDesk = () => !near && active() && !bar.finished;
    // 只在玻璃窗上近看；调零、选挡时保留整表，读数时正对两条完整刻度弧。
    const windowPick = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.0003, 0.065),
      new THREE.MeshBasicMaterial({ visible: false }));
    windowPick.userData.pick = true;
    windowPick.position.set(0, 0.0202, -0.049);
    meter.group.add(windowPick);
    function inspect() {
      if (near) return;
      near = readable() ? 'scale' : 'meter';
      bar.near(true);
      const small = ctx.camera.aspect < 1;
      const checkingZero = bar.current === 'zero';
      const z = near === 'scale' ? -0.054 : checkingZero ? -0.042 : -0.003;
      const distance = near === 'scale' ? (small ? 0.17 : 0.155) : checkingZero ? 0.218 : 0.315;
      ctx.look([meter.group.position.x, 0.02, z], [0, 1, 0.015], distance, leave);
      guide();
    }
    function leave() {
      if (near) ctx.back();
      near = '';
      bar.near(false);
      guide();
    }
    function guide(feedback = '', showBypass = false) {
      const mode = bar.current;
      bypass.hidden = !showBypass;
      const set = (text, obj) => {
        const offscreen = near && obj && ![meter.selector, meter.zero, meter.trim, meter.group].includes(obj);
        const knob = [meter.zero, meter.trim, meter.selector].includes(obj);
        aim = offscreen ? null : knob ? obj.children[0] : obj || null;
        if (offscreen) text = 'عُد إلى المنظر الكامل.' + text;
        bar.say([feedback, text].filter(Boolean).join(' '));
      };
      status.textContent = 'الوضع ' + stop().label + '　·　' + (sw.closed ? 'القاطعة مغلقة' : 'القاطعة مفتوحة') + '　·　' + (lamp.brightness > 0.1 ? 'المصباح مضيء' : 'المصباح مطفأ');
      const show = readable() && near === 'scale';
      if (form.hidden === show) { raw.value = value.value = ''; form.hidden = !show; }
      if (show) {
        rawLabel.textContent = mode === 'ohm' ? 'التدريج الخارجي' : 'التدريج الداخلي';
        resultLabel.textContent = 'القيمة المقيسة (' + unit() + ')';
      }
      if (showBypass && mode === 'volt') return set('أعِد المفتاح أولاً إلى وضع التوتر المستمر، ثم شغّل المصباح.', meter.selector);
      if (!mode) return set('أُعيد المسباران، وعاد مفتاح الاختيار إلى OFF. يمكنك كشف الاستنتاج.');
      if (mode === 'zero') return near
        ? set('أدِر برغي التثبيت قليلاً يميناً ويساراً، ليشير المؤشر إلى الصفر في الطرف الأيسر من التدريج الداخلي.', meter.zero)
        : set('المسباران منفصلان، ومفتاح الاختيار على OFF. انقر على اللوحة لتقترب، وتحقّق من صفر التيار المستمر.', meter.group);
      if (mode === 'off') {
        const p = unparked();
        if (p) return set('انتهى القياس؛ أعِد رأسي المسبارين إلى الدائرتين اللتين بلونهما على الطاولة.', p.handle);
        if (stop().mode !== 'off') return set('انفصل المسباران؛ أعِد مفتاح الاختيار إلى OFF.', meter.selector);
        bar.done('off');
        return guide();
      }
      if (mode === 'volt') {
        if (!plugged) return set('أعِد القابس البني إلى المربط الأيسر للمصباح، لتعود دارة التغذية.', grip);
        if (!sw.closed) return set('أغلق القاطعة، ليغذي العمود المصباح الصغير بشكل طبيعي.', sw.group);
        if (stop().mode !== 'volt') return set('أضاء المصباح. توتر المولّد \u20661.5 V\u2069، فاختر مجال توتر مستمر أكبر من التوتر المتوقع.', meter.selector);
        if (bothOn(lampLeft, lampRight) && meter.fraction < 0) return set('انحرف المؤشر نحو اليسار بالاتجاه المعاكس. بدّل المسبارين، ليتصل المسبار الأحمر بالطرف الأعلى كموناً.', red.handle);
        if (red.target !== lampLeft) return set('صِل رأس المسبار الأحمر بالمربط الأيسر للمصباح، وهذا الطرف متصل بالقطب الموجب للمولّد.', red.handle);
        if (black.target !== lampRight) return set('صِل رأس المسبار الأسود بالمربط الأيمن للمصباح، ليصبح مقياس الفولت على التفرع بين طرفي المصباح.', black.handle);
      } else if (mode === 'amp') {
        if (plugged) {
          if (sw.closed) return set('افتح القاطعة، واستعد لوصل مقياس الأمبير على التسلسل في دارة المصباح.', sw.group);
          if (unparked()) return set('انطفأ المصباح؛ أعِد المسبارين إلى الدائرتين اللتين بلونهما.', unparked().handle);
          return set('اسحب القابس البني من المربط الأيسر للمصباح إلى الدائرة البنية، لتترك فتحة للوصل على التسلسل.', grip);
        }
        if (sw.closed && !bothOn(pin, lampLeft)) return set('الفتحة لم تُوصل بعد، فافتح القاطعة أولاً.', sw.group);
        if (stop().mode !== 'amp') return set('فُصل السلك. شدة التيار مجهولة، فاختر أولاً مجال تيار مستمر كبيراً.', meter.selector);
        if (sw.closed && meter.fraction < 0) return set('انحرف المؤشر نحو اليسار بالاتجاه المعاكس. اقطع التيار أولاً، ثم بدّل المسبارين.', sw.group);
        if (!sw.closed && black.target === pin) {
          if (red.target === lampLeft) return set('المسباران معكوسان. أعِد أولاً المسبار الأسود إلى الدائرة السوداء، لتحرّر القابس البني.', black.handle);
          return set('انقل المسبار الأسود من القابس البني إلى المربط الأيسر للمصباح.', black.handle);
        }
        if (red.target !== pin) return set('صِل رأس المسبار الأحمر بالقابس البني، ليدخل التيار المقياس من المسبار الأحمر.', red.handle);
        if (black.target !== lampLeft) return set('صِل رأس المسبار الأسود بالمربط الأيسر الفارغ للمصباح، ليكتمل طريق التيار.', black.handle);
        if (!sw.closed) {
          if (overload) return set('قُطع التيار؛ اختر مجال تيار أكبر ثم أغلق القاطعة.', meter.selector);
          return set('وُصل مقياس الأمبير على التسلسل في الفتحة؛ أغلق القاطعة وراقب المؤشر.', sw.group);
        }
        if (meter.fraction > 1) return set('تجاوز المؤشر نهاية التدريج. افتح القاطعة، واختر مجالاً أكبر.', sw.group);
      } else {
        if (sw.closed) return set('افتح القاطعة، وأبعد المسبارين عن دارة المصباح.', sw.group);
        const p = [red, black].find(onCircuit);
        if (p) return set('أعِد رأسي المسبارين إلى الدائرتين اللتين بلونهما، ليصبح المقياس منفصلاً عن المولّد الخارجي.', p.handle);
        if (stop().mode !== 'ohm') return set('المقاومة المراد قياسها غير موصولة بمولّد. قيمتها مجهولة، فيمكنك التجربة أولاً بمضاعِف متوسط \u2066×10\u2069.', meter.selector);
        if (!calibrated) {
          if (!pair.shorted) {
            if (red.target || black.target) return set('بعد تغيير المضاعِف يجب ضبط الصفر من جديد. أعِد المسبارين إلى الدائرتين اللتين بلونهما، ثم اجعل رأسيهما يتلامسان.', (red.target ? red : black).handle);
            return set('اسحب رأس أحد المسبارين إلى رأس الآخر؛ فقصرهما يكافئ وصل مقاومة صفرية.', red.handle);
          }
          return set('قُصر المسباران. ' + (meter.trimOffset > 0 ? 'أدِر زر ⁦Ω⁩ بدقة نحو اليسار' : 'أدِر زر ⁦Ω⁩ بدقة نحو اليمين') + '، ليشير رأس المؤشر إلى الصفر في الطرف الأيمن من التدريج الخارجي.', meter.trim);
        }
        if (!bothOn('R.a', 'R.b')) return set('افصل المسبارين، وصِل كلاً منهما بأحد طرفي المقاومة الثابتة أمام الطاولة.', !red.target ? red.handle : black.handle);
        if (!readable()) return set('رأس المؤشر قريب من ' + (meter.fraction < 0.2 ? 'الطرف ∞، فكبّر' : 'طرف الصفر، فصغّر') + ' المضاعِف، ليقع المؤشر في المنطقة الوسطى.', meter.selector);
      }
      if (show && feedback) return set('');
      if (readable()) return show
        ? set(mode === 'ohm' ? 'اقرأ التدريج الأحمر الخارجي، واضربه بالمضاعِف المختار، واكتب قيمة المقاومة.' : dcGuide())
        : set('انحرف المؤشر. انقر على اللوحة لتقترب، واقرأ ' + ({ volt: 'التوتر بين طرفي المصباح', amp: 'شدة التيار المار في المصباح', ohm: 'قيمة المقاومة الثابتة' }[mode]) + '.', meter.group);
    }
    function choose(index) {
      const next = METER_STOPS[index];
      if (index === meter.stop) return guide();
      if (bar.current === 'zero') return guide('عاير المؤشر أولاً على وضع OFF.');
      if (bar.current === 'off' && next.mode === 'off' && unparked()) return guide();
      if (sw.closed && (onCircuit(red) || onCircuit(black)) && (stop().mode === 'amp' || next.mode === 'amp'))
        return guide('تغيير الوضع إلى التيار والدارة مغذّاة فيه خطر قِصَر؛ افتح القاطعة أولاً.');
      if (next.mode === 'ohm' && (onCircuit(red) || onCircuit(black))) return guide('أبعد المسبارين عن الدارة الخارجية أولاً، ثم انتقل إلى وضع المقاومة.');
      calibrated = overload = false;
      meter.setStop(index);
      meter.trimOffset = adjustment + bias();
      circuit.solve();
      if (near) leave();
      guide();
    }
    function record() {
      if (form.hidden || !readable()) return;
      const mode = bar.current, a = raw.valueAsNumber, b = value.valueAsNumber;
      if (!Number.isFinite(a) || !Number.isFinite(b)) return;
      const ohm = mode === 'ohm';
      const expected = ohm ? ohmScaleValue(meter.fraction) : meter.fraction * 10;
      // 黑圈每小格 0.2；本电阻在 ×100 挡的指针位于红圈 10 这条刻线上。
      if (a < 0 || Math.abs(a - expected) > (ohm ? 0.5 : 0.101)) {
        return guide('قراءة التدريج ' + (a > expected ? 'أكبر من الصحيح' : 'أصغر من الصحيح') + '. ' + (ohm ? 'التدريج الخارجي يزداد من اليمين إلى اليسار، وخطوطه غير متساوية التباعد.' : 'التدريج الداخلي يزداد من اليسار إلى اليمين، وكل قسم صغير \u20660.2\u2069.'));
      }
      const factor = ohm ? stop().multiplier : stop().range * (mode === 'amp' ? 1000 : 1) / 10;
      if (!ohm && !Number.isInteger(a * 10)) return guide(dcGuide());
      // 用十分之一格的整数换算，避免 1.475 一类的中点因浮点误差向下舍入。
      const digits = ohm ? 0 : dcPlaces();
      const rounded = ohm ? a * factor : Math.round((a * 10) * factor * 10 ** digits / 10) / 10 ** digits;
      if (!ohm && b !== Number(b.toFixed(digits))) return guide(dcGuide());
      if (ohm ? Math.abs(b - rounded) > 0.00001 : b !== rounded)
        return guide(ohm ? 'قراءة التدريج صحيحة، ويجب ضرب قيمة المقاومة أيضاً بالمضاعِف الذي يشير إليه مفتاح الاختيار.' : 'قراءة التدريج صحيحة. الرقم 10 في التدريج الداخلي يقابل نهاية المجال، فاقسم قراءة التدريج على 10 ثم اضربها بالمجال.');
      const scaleReading = ohm ? String(a) : a.toFixed(1);
      const measurement = ohm ? String(b) : rounded.toFixed(digits);
      rows.add([stop().label, scaleReading, '≈ ' + measurement + ' ' + unit()]);
      const calc = ohm ? a + ' × ' + stop().multiplier : scaleReading + ' ÷ 10 × ' + stop().label;
      const result = ({ volt: 'التوتر بين طرفي المصباح', amp: 'شدة التيار المار في المصباح', ohm: 'قيمة المقاومة' }[mode]) + ' نحو ' + measurement + ' ' + unit() + '.';
      rows.el.hidden = false;
      bar.done(mode);
      leave();
      guide(result);
      work.textContent = calc + (Math.abs(a * factor - b) < 0.000001 ? ' = ' : ' ≈ ') + measurement + ' ' + unit();
    }
    const work = h('p', { class: 'note' });
    const canAdjust = isZero => active() && (near !== 'scale') && (isZero ? bar.current === 'zero' : ['cal', 'ohm'].includes(bar.current));
    function adjust(isZero) {
      const obj = isZero ? meter.zero : meter.trim;
      let initial;
      return {
        obj, plane: 'xz', offset: obj.position.y,
        enabled: () => canAdjust(isZero),
        hint: isZero ? 'اسحب يميناً ويساراً: اضبط الصفر الميكانيكي' : 'اسحب يميناً ويساراً: اضبط صفر الأوم',
        onStart() { initial = isZero ? meter.mechanical : adjustment; },
        onDrag(p, from) {
          if (isZero) {
            let v = clamp(initial + (p.x - from.x) * 2.5, -0.12, 0.12);
            if (Math.abs(v) < 0.005) v = 0;
            meter.mechanical = v;
            meter.zero.rotation.y = v * 8;
          } else if (stop().mode === 'ohm' && pair.shorted) {
            adjustment = clamp(initial + (p.x - from.x) * 10, -0.3, 0.3);
            if (Math.abs(adjustment + bias()) < 0.016) adjustment = -bias();
            meter.trimOffset = adjustment + bias();
            meter.trim.rotation.y = adjustment * 8;
            circuit.solve();
          }
        },
        onEnd(moved) {
          if (!moved) return;
          if (isZero && meter.mechanical === 0) {
            bar.done('zero');
            leave();
            return guide('أشار المؤشر إلى صفر التيار المستمر.');
          }
          if (!isZero) {
            if (stop().mode !== 'ohm' || !pair.shorted) return guide('لا يُضبط صفر الأوم إلا بقصر المسبارين على وضع المقاومة.');
            calibrated = meter.trimOffset === 0;
            if (calibrated) {
              bar.done('cal');
              leave();
              return guide('عند القصر يشير المؤشر إلى \u20660 Ω\u2069، فضُبط الصفر لهذا المضاعِف.');
            }
          }
          guide('المؤشر لم يشر إلى خط الصفر بعد.');
        },
        onTap: inspect,
      };
    }
    const probeDrags = pair.drags.map((d, i) => {
      const p = i === 0 ? red : black;
      return { ...d, obj: p.grip.children.find(c => c.userData.pick), anchor: p.handle,
        enabled: () => atDesk() && bar.current !== 'zero',
        hint: i === 0 ? 'اسحب رأس المسبار: حرّك المسبار الأحمر' : 'اسحب رأس المسبار: حرّك المسبار الأسود' };
    });
    const switchPick = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.032, 0.025),
      new THREE.MeshBasicMaterial({ visible: false }));
    switchPick.position.y = 0.017;
    switchPick.userData.pick = true;
    sw.group.add(switchPick);
    function toggle() {
      if (!sw.closed && stop().mode === 'amp' && plugged && bothOn(lampLeft, lampRight)) {
        return guide('مقاومة مقياس الأمبير الداخلية صغيرة، فلو أُغلقت القاطعة لمر معظم التيار في مقياس الأمبير.', true);
      }
      if (!sw.closed && stop().mode === 'amp' && (onCircuit(red) || onCircuit(black)) && (plugged || !bothOn(pin, lampLeft)))
        return guide('وضع التيار لم يوصل على التسلسل في الفتحة بعد، فأبقِ التيار مقطوعاً.');
      sw.toggle();
      if (sw.closed && stop().mode === 'amp') overload = meter.fraction > 1;
      guide();
    }
    const canMovePlug = () => atDesk() && bar.current === 'amp' && !onCircuit(red) && !onCircuit(black);
    const canSelect = () => active() && near !== 'scale' && !bar.finished;
    let previewStop;
    const selectDrag = {
      obj: meter.selector, plane: 'xz', offset: meter.selector.position.y, enabled: canSelect,
      hint: 'انقر أو أدِر: اقترب أو اختر الوضع',
      onStart() { previewStop = meter.stop; },
      onDrag(p) {
        const local = meter.group.worldToLocal(group.localToWorld(p.clone()));
        previewStop = meter.pickStop(local);
        meter.selector.rotation.y = Math.PI * 0.66 - previewStop * 2 * Math.PI / METER_STOPS.length;
      },
      onEnd(moved) {
        if (!moved) return;
        meter.setStop(meter.stop);
        choose(previewStop);
      },
      onTap: inspect,
    };
    const plugDrag = {
      obj: grip, anchor: plug, plane: 'xz', offset: 0.025, keepOffset: true,
      enabled: canMovePlug, hint: 'اسحب: انزع سلك المصباح أو صِله',
      onStart() { movingPlug = false; },
      onDrag(p) {
        if (sw.closed) return;
        if (!movingPlug) {
          if (Math.hypot(p.x - plug.position.x, p.z - plug.position.z) < 0.0005) return;
          circuit.removeWire(pin, lampLeft);
          circuit.solve();
          movingPlug = true;
        }
        plug.position.set(p.x, 0.025, p.z);
        circuit._dirty = true;
      },
      onEnd(moved) {
        if (!moved) return;
        if (sw.closed) return guide('القاطعة ما زالت مغلقة؛ اقطع التيار أولاً ثم انزع السلك أو صِله.');
        if (!movingPlug) return;
        movingPlug = false;
        const dest = plugged ? loose : attached;
        if (Math.hypot(plug.position.x - dest.x, plug.position.z - dest.z) <= 0.018) parkPlug(!plugged);
        else plugReturn = { start: plug.position.clone(), t: 0 };
        guide(plugReturn ? 'القابس لم يُصوَّب، فعاد إلى موضعه.' : '');
      },
    };
    const tapItems = [
      { obj: switchPick, enabled: () => atDesk() && bar.current !== 'zero', hint: () => sw.closed ? 'انقر: افتح القاطعة' : 'انقر: أغلق القاطعة', onTap: toggle },
      { obj: windowPick, enabled: () => !near && active() && !bar.finished, hint: 'انقر: اقترب من اللوحة', onTap: inspect },
      { obj: meter.face, enabled: canSelect, hint: 'انقر على الوضع: أدِر مفتاح الاختيار', onTap(ray) {
        const hit = ray.intersectObject(meter.face)[0];
        if (!hit) return;
        const p = meter.group.worldToLocal(hit.point.clone());
        const r = Math.hypot(p.x - meter.selector.position.x, p.z - meter.selector.position.z);
        if (r > 0.014 && r < 0.039) choose(meter.pickStop(p));
        else if (!near) inspect();
      } },
    ];
    const desk = draggable(group, [...probeDrags, adjust(true), adjust(false), selectDrag, plugDrag],
      { tip: ctx.tag('', 'pill'), taps: tapItems });
    function reset() {
      near = '';
      ctx.back(); bar.near(false);
      plugReturn = null;
      movingPlug = false;
      sw.closed = false;
      pair.reset();
      parkPlug(true);
      meter.mechanical = 0.032;
      meter.zero.rotation.y = meter.mechanical * 8;
      meter.trimOffset = adjustment = meter.trim.rotation.y = 0;
      meter.setStop(0);
      meter.update(1);
      calibrated = overload = false;
      rows.clear(); rows.el.hidden = false; work.textContent = '';
      form.hidden = true; raw.value = value.value = '';
      bar.undo(...steps.map(s => s[0]));
      ui.relock(); guide();
    }
    const stepBar = document.querySelector('.lbar');
    const mobileLayout = h('style', {}, `
      @media(max-width:760px) {
        body.lesson-on .lbar[data-meter] {bottom:6px;flex-wrap:wrap;gap:3px 8px}
        .lbar[data-meter] .lb-main {flex:1 1 85%}
        .lbar[data-meter] .lb-steps {margin-left:30px;max-width:none}
        .lbar[data-meter] .lb-snd {margin-left:auto}
        body:not(.predicting):not(.hide-steps) #panel.meter-panel {
          bottom:calc(8px + var(--meter-bar));height:calc(52vh - var(--meter-bar))
        }
      }`);
    const observeBar = new ResizeObserver(() => ui.el.style.setProperty('--meter-bar', (stepBar.offsetHeight + 6) + 'px'));
    const center = obj => group.worldToLocal(obj.getWorldPosition(point()));
    const target = id => circuit.terminalWorld(id);
    const select = index => {
      const a = -Math.PI * 0.66 + index * Math.PI / 4;
      return { name: 'اختر ' + METER_STOPS[index].label, drag: meter.selector,
        to: () => center(meter.selector).add(point(0.023 * Math.sin(a), 0, -0.023 * Math.cos(a))) };
    };
    const turn = (isZero, delta) => {
      const obj = isZero ? meter.zero : meter.trim;
      const step = qaFlow(desk, [{ name: isZero ? 'اضبط صفر التيار المستمر' : 'اضبط صفر الأوم', drag: obj,
        to: () => center(obj).add(point(delta, 0, 0)) }])[0];
      step.run = () => {
        const d = desk.items().find(it => it.obj === obj), start = center(obj);
        d.onStart(); d.onDrag(step.mouse.to(), start); d.onEnd(true);
      };
      return step;
    };
    function carry(i, to, name) {
      return { name, drag: probeDrags[i].obj,
        to: () => (typeof to === 'string' ? target(to) : to()).clone().setY(0.025) };
    }
    const home = i => carry(i, () => (i ? black : red).home, i ? 'أعِد المسبار الأسود' : 'أعِد المسبار الأحمر');
    const short = () => carry(0, () => black.handle.position, 'اقصُر رأسي المسبارين');
    const pressSwitch = { name: 'حرّك القاطعة', tap: switchPick };
    const zoom = { name: 'اقترب من اللوحة', tap: windowPick };
    function write(name, a, b, next) {
      return { name, run() {
        if (form.hidden) throw Error('لم تُفتح القراءة');
        raw.value = String(a); value.value = String(b); form.querySelector('button').click();
        if (bar.current !== next) throw Error(name + 'خطأ في الخطوات اللاحقة');
      } };
    }
    return {
      group: new THREE.Group().add(group), toggles: ['steps'], reset,
      size: { w: 0.44, d: 0.31, h: 0.055 }, view: { azim: 0, elev: 55, lookY: 0.26, get frameMargin() { return innerWidth <= 760 ? 1.12 : 0.99; } },
      pointer: {
        items: () => desk.items().filter(d => d.enabled()),
        down(ray, event) {
          if (ui.step === 2) return false;
          const held = desk.down(ray, event);
          if (held && ui.step === 0) ui.go(1);
          return held;
        },
        move(ray, event) { return ui?.step === 1 && desk.move(ray, event); },
        up: desk.up,
      },
      mount(panel) {
        ui = panel;
        stepBar.dataset.meter = '';
        ui.el.classList.add('meter-panel');
        ui.el.append(mobileLayout);
        observeBar.observe(stepBar);
        bar.attach({ need: () => ui.need(''), unlock: () => ui.unlock() });
        const src = ui.el.querySelector('.answer .src');
        src.style.paddingRight = '78px'; src.style.minHeight = '54px';
        ui.controls.append(status, bypass, form);
        ui.data.append(rows.el, work, h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        reset();
      },
      update(dt) {
        pair.update(dt);
        if (plugReturn) {
          const r = plugReturn;
          r.t = Math.min(1, r.t + dt / 0.4);
          plug.position.lerpVectors(r.start, plugged ? attached : loose, r.t * (2 - r.t));
          circuit._dirty = true;
          if (r.t === 1) { parkPlug(plugged); plugReturn = null; }
        }
        circuit.update(dt);
        if (circuit.dots) circuit.dots.visible = false;
        bar.update(dt);
      },
      debug: { bar, qa: [
        zoom, turn(true, -0.0128), pressSwitch, select(4),
        carry(0, () => point(0, 0, 0), 'أعِده بعد وضعه منحرفاً'), carry(0, lampLeft, 'المسبار الأحمر على الطرف الأعلى كموناً'), carry(1, lampRight, 'المسبار الأسود على الطرف الأدنى كموناً'),
        zoom, write('قراءة خاطئة لتدريج التيار المستمر', 4, 1, 'volt'), write('خطأ في التحويل بحسب المجال', 5.9, 5.9, 'volt'),
        write('أرقام كثيرة جداً في تقدير التدريج الداخلي', 5.92, 1.48, 'volt'), write('أرقام كثيرة جداً في التوتر', 5.9, 1.47001, 'volt'),
        write('في التحويل يجب تقريب نقطة المنتصف إلى الأعلى', 5.9, 1.47, 'volt'), write('سجّل التوتر', 5.9, 1.48, 'amp'),
        pressSwitch, select(7), pressSwitch,
        { name: 'رفض الإغلاق مع وضع التيار على التفرع وعرض توزّع التيار', run() {
          if (sw.closed || bypass.hidden) throw Error('تنقص حماية قطع التيار أو تغذية توزّع التيار');
        } },
        home(0), home(1), { name: 'افصل أحد طرفي المصباح', drag: grip, to: () => loose.clone().setY(0.025) },
        carry(0, lampLeft, 'المسبار الأحمر موصول خطأً بالمصباح'), carry(1, pin, 'المسبار الأسود موصول خطأً بالقابس'), pressSwitch, pressSwitch,
        { name: 'بعد قطع التيار للوصل المعكوس يُوجَّه إلى المسبار الأسود', run() {
          if (sw.closed || aim !== black.handle || !bypass.hidden) throw Error('لم يُوجَّه إلى تحرير القابس');
        } },
        home(1), carry(0, pin, 'المسبار الأحمر على القابس'), carry(1, lampLeft, 'انقل المسبار الأسود إلى الفتحة'), pressSwitch, zoom, write('سجّل التيار', 2.4, 120, 'cal'),
        pressSwitch, home(0), home(1), select(2), short(), turn(false, 0.011),
        carry(0, 'R.a', 'المسبار الأحمر على المقاومة'), carry(1, 'R.b', 'انحراف صغير جداً في التجربة'), select(3),
        home(0), home(1), short(), turn(false, -0.019), carry(0, 'R.a', 'أعِد وصل المسبار الأحمر بالمقاومة'), carry(1, 'R.b', 'رأس المؤشر في المنطقة الوسطى'),
        zoom, write('نسيان الضرب بالمضاعِف', 10, 10, 'ohm'), write('سجّل المقاومة', 10, 1000, 'off'), home(0), home(1), select(0),
        { name: 'اكشف الاستنتاج', run() {
          if (!bar.finished || rows.rows.length !== 3 || !parked(red) || !parked(black)) throw Error('لم يكتمل القياس أو إعادة المقياس');
          ui.go(2); ui.el.querySelector('.flap-front').click();
          if (!ui.el.querySelector('.flap.open')) throw Error('الاستنتاج لم يُفتح');
        } },
      ].map(s => s.mouse ? s : qaFlow(desk, [s])[0]) },
      dispose() {
        observeBar.disconnect(); mobileLayout.remove();
        ui?.el.classList.remove('meter-panel'); ui?.el.style.removeProperty('--meter-bar');
        desk.dispose(); pair.dispose(); meter.dispose(); bar.dispose(); circuit.dispose(); },
    };
  },
};
