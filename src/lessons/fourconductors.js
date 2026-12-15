import { fourConductorRig } from './kit/fourConductorRig.js';
import { FOUR_SAMPLES, sampleContact } from './kit/fourConductors.js';
import { meterProbes } from './kit/meterProbes.js';
import { draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, note, buttons } from './kit/ui.js';

export default {
  id: 'fourconductors',
  fig: '',
  title: 'دراسة مقاومة النواقل بنسب التوتر في الوصل على التسلسل',
  stampText: 'تجربة',
  predict: {
    q: 'أربعة نواقل على التسلسل، فكيف نقارن مقاوماتها دون أن نحسب شدة التيار أولاً؟',
    options: ['نقارن التوتر بين طرفي كل جزء', 'نقارن شدة التيار في كل جزء', 'نقارن لون النواقل فقط'],
    answer: 0,
    hint: 'في الوصل على التسلسل تكون شدة التيار في الأجزاء متساوية تقريباً، فنسبة التوترات تعكس نسبة المقاومات.',
  },
  conclusion: {
    crops: [
      { page: 62, rect: [240.5, 744.41, 531.5, 767.44] },
      { page: 63, rect: [63.77, 54.2, 378.78, 132.5] },
    ],
    quote: 'نستنتج من التجربة السابقة: أن مقاومة ناقل R من مادة واحدة تتناسب طرداً مع طوله l، وعكساً مع مساحة مقطعه S؛ وتتعلق مقاومة الناقل أيضاً بالمادة المصنوع منها.',
    why: 'a/b يختلفان في الطول فقط، وa/c في مساحة المقطع فقط، وa/d في المادة فقط. عند موضع واحد للزالقة نقيس التوتر بين طرفي كل جزء من الأجزاء الأربعة، ونعدّ نسبة التوترات تقريباً لنسبة المقاومات؛ وبعد تغيير موضع الزالقة لتتغير شدة التيار تبقى النسب متقاربة. والمادة تؤثر في المقاومة أيضاً. ولمقياس الفولت مقاومة دخل محدودة، فتسبب تفرعاً صغيراً جداً للتيار.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const rig = fourConductorRig(),
      { group, circuit, sw, rheostat, meter, digital } = rig;
    let ui,
      body,
      report,
      analysisTitle,
      ratioInputs,
      relation,
      aim,
      pair,
      round = null,
      rounds = [],
      stable = 0,
      sampleAge = 0,
      feedback = '',
      lastHint = '';
    const complete = () => rounds.filter((r) => r.complete && !r.aborted);
    const bar = lessonBar({
      ...ctx,
      group,
      steps: [
        { id: 'one', title: 'المجموعة الأولى من التوترات', todo: 'أغلق القاطعة، وصِل المسبارين الأحمر والأسود بطرفي a، وانقر على المقياس الرقمي لتقرأ.', target: () => aim },
        { id: 'two', title: 'غيّر شدة التيار وقِس مجدداً', todo: 'حرّك الزالقة الأصلية، وأبقِها ثابتة، ثم اقرأ توترات الأجزاء الأربعة.', target: () => aim },
        { id: 'three', title: 'قِس مجموعة أخرى', todo: 'انتقل إلى موضع ثالث للزالقة، وكرّر القراءات.', target: () => aim },
        { id: 'compare', title: 'قارن نسب التوتر', todo: 'افتح الدفتر، وقارن الشروط الثلاثة بالقراءات الفعلية.', target: () => aim },
        { id: 'off', title: 'اقطع التيار في الختام', todo: 'افتح القاطعة الأصلية، واحتفظ بالقراءات.', target: () => aim },
      ],
    });
    function say(text, obj = null) {
      aim = obj;
      const msg = feedback + text;
      if (msg !== lastHint) {
        lastHint = msg;
        bar.say(msg);
      }
    }
    function enter() {
      feedback = '';
      if (ui && document.body.classList.contains('predicting')) ui.go(1);
    }
    const contact = () => sampleContact(pair.probes.red.target, pair.probes.black.target);
    function guide() {
      if (bar.has('compare')) {
        if (sw.closed) return say('اكتملت المقارنة. انقر على القاطعة الأصلية لتقطع التيار، وتنهي هذه التجربة.', sw.group);
        bar.done('off');
        return say('حُفظت المجموعات الثلاث من القراءات الأصلية، والدارة مفتوحة.');
      }
      if (complete().length >= 3) return say('حُفظت المجموعات الثلاث. افتح الدفتر، واحسب نسب التوتر وقارن شروط النواقل.');
      if (!sw.closed) return say('انقر على القاطعة يمين خلف الطاولة لتغلقها؛ والنواقل الأربعة موصولة دائماً على التسلسل في الدارة نفسها.', sw.group);
      if (!round && complete().some((r) => Math.abs(r.pos - rheostat.pos) < 0.15))
        return say('قِيس هذا الموضع للزالقة من قبل. حرّكها على امتداد ساقها نحو خُمس الطول، لتتغير شدة التيار.', rheostat.slider);
      const id = FOUR_SAMPLES.find((s) => !round?.values[s.id])?.id || 'a';
      const wanted = rig.samples.find((s) => s.name === id);
      const left = circuit.terminalWorld(id + '.a').x < wanted.group.position.x;
      if (contact() === id && meter.value < -0.005)
        return say('التوتر يظهر بإشارة سالبة، فالمسباران معكوسان. بدّل المسبارين الأحمر والأسود ثم اقرأ.', pair.probes.red.handle);
      if (contact() !== id) {
        // Other unread conductors are allowed; the guide suggests a consistent order only.
        const actual = contact();
        if (actual && !round?.values[actual] && meter.value > 0.005)
          return say(`المسباران الآن بين ${actual}. أبقِ الزالقة ثابتة، وانقر على المقياس الرقمي لتحفظ هذه القراءة.`, digital.screen);
        const red = pair.probes.red.target === id + '.a';
        return say(
          `صِل الجزء ${id} كما في الوجه الأمامي للوحة: المسبار الأحمر إلى المربط ${left ? 'الأيسر' : 'الأيمن'}، والأسود إلى المربط ${left ? 'الأيمن' : 'الأيسر'}. اسحب المسبار ليلامس رأسه المعدني أعلى المربط.`,
          red ? pair.probes.black.handle : pair.probes.red.handle,
        );
      }
      if (stable < 0.3) return say('أبقِ الزالقة والمسبارين ثابتة، وانتظر حتى تستقر قراءة المقياس الرقمي.', digital.screen);
      say(`يُقاس الآن الجزء ${id}. انقر على المقياس الرقمي الأصلي، لتسجّل القيمة الظاهرة في الدفتر.`, digital.screen);
    }
    function changed(reason) {
      stable = 0;
      sampleAge = 0;
      if (reason) return say(reason);
      guide();
    }
    pair = meterProbes(
      circuit,
      FOUR_SAMPLES.flatMap((s) => [s.id + '.a', s.id + '.b']),
      {
        changed,
        allow: () => '',
        mayLift: () => '',
        bearing(name, target) {
          if (!target) return name === 'red' ? -Math.PI / 2 : Math.PI / 2;
          if (target.startsWith('a.')) return target === 'a.a' ? 3 * Math.PI / 4 : Math.PI;
          if (target.startsWith('c.') || (target.startsWith('b.') && name === 'black')) return Math.PI / 2;
          return 0;
        },
        guides(name, target) {
          if (!target?.startsWith('a.')) return;
          // 最后排的两柱由右侧绕入。去左柱的线走外圈，右柱的线走内圈。
          return target === 'a.a'
            ? [[0.13,0.007,0.30],[0.29,0.006,0.30],[0.316,0.006,0.25],[0.316,0.006,-0.165],
              [0.291,0.006,-0.179],[-0.219,0.006,-0.174]]
            : [[0.222,0.007,0.281],[0.288,0.006,0.265],[0.298,0.006,0.23],[0.298,0.006,-0.143],
              [0.279,0.006,-0.159],[0.016,0.006,-0.159]];
        },
        bounds: { x: [-0.33, 0.33], z: [-0.32, 0.32] },
        homes: { red: [0.12, 0.001, 0.16], black: [0.23, 0.001, 0.16] },
      },
    );
    for (const drag of pair.drags) {
      const start = drag.onStart;
      drag.onStart = (p) => {
        enter();
        start(p);
      };
    }
    function newRound() {
      const cells = FOUR_SAMPLES.map(() => h('td', {}, '—'));
      const num = h('td', {}, String(rounds.length + 1)),
        el = h('tr', {}, num, ...cells);
      const r = {
        number: rounds.length + 1,
        pos: rheostat.pos,
        values: {},
        cells,
        num,
        el,
        complete: false,
        aborted: false,
      };
      rounds.push(r);
      body.append(el);
      return r;
    }
    function read() {
      enter();
      if (!sw.closed) return guide();
      if (stable < 0.3) return say('انتظر حتى تستقر القراءة، ثم انقر على المقياس لتحفظها.', digital.screen);
      if (complete().length >= 3) return guide();
      const id = contact();
      if (!id)
        return say('يجب أن يكون المسباران على طرفي ناقل واحد؛ فلا يُعدّ توتراً لجزء واحد إذا امتدا على عدة أجزاء أو كانا على النقطة نفسها أو معلّقين.', pair.probes.red.handle);
      if (meter.value < -0.005)
        return say('المقياس يُظهر إشارة سالبة، فالمسباران معكوسان. بدّل المسبارين الأحمر والأسود، واحتفظ بقراءة هبوط التوتر الموجبة.', pair.probes.red.handle);
      if (!round && complete().some((r) => Math.abs(r.pos - rheostat.pos) < 0.15)) return guide();
      if (round?.values[id]) return guide();
      if (!round) round = newRound();
      const value = Number(digital.digits);
      if (!(value > 0)) return say('لا توجد الآن قراءة صالحة، فتحقق هل يلامس المسباران طرفي الناقل نفسه.');
      round.values[id] = { value, text: digital.digits };
      round.cells[FOUR_SAMPLES.findIndex((s) => s.id === id)].textContent = digital.digits;
      feedback = `سُجّل ${id}: \u2066${digital.digits} V\u2069.`;
      if (FOUR_SAMPLES.every((s) => round.values[s.id])) {
        round.complete = true;
        round = null;
        bar.done(['one', 'two', 'three'][complete().length - 1]);
        if (complete().length === 3) {
          report.hidden = false;
          analysisTitle.textContent = `احسب النسب الثلاث بالتوترات الفعلية للمجموعة ${complete()[0].number}، إلى رقمين بعد الفاصلة. والمجموعات الثلاث قِيست بالأدوات نفسها.`;
        }
      }
      guide();
    }
    function slide(p) {
      const next = rheostat.posFromLocalX(p.x - rheostat.group.position.x);
      rheostat.setPos(next);
      if (round && Math.abs(round.pos - rheostat.pos) > 0.005) {
        round.aborted = true;
        round.num.textContent = round.number + '*';
        feedback = `تغيّر موضع الزالقة، فبقيت المجموعة ${round.number} غير المكتملة باسم ${round.number}*. ابدأ مجموعة جديدة من البداية.`;
        round = null;
      }
      changed();
    }
    const pointer = draggable(
      group,
      [
        ...pair.drags,
        {
          obj: rheostat.slider,
          plane: 'xz',
          offset: 0.038,
          keepOffset: true,
          onStart: enter,
          onDrag: slide,
          onEnd: guide,
        },
      ],
      {
        highlight: true,
        taps: [
          {
            obj: sw.group,
            onTap() {
              enter();
              sw.toggle();
              if (sw.closed) bar.undo('off');
              changed();
            },
          },
          { obj: digital.screen, onTap: read },
        ],
      },
    );
    function reset() {
      round = null;
      rounds = [];
      body.replaceChildren();
      report.hidden = true;
      ratioInputs.forEach((i) => (i.value = ''));
      relation.value = '';
      sw.closed = false;
      rheostat.setPos(1);
      pair.reset();
      circuit.solve();
      digital.draw(0);
      stable = sampleAge = 0;
      feedback = '';
      bar.undo('one', 'two', 'three', 'compare', 'off');
      guide();
    }
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.72, d: 0.72, h: 0.08 },
      view: { elev: 55, azim: 0, lookY: 0.25, margin: 1.06 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        body = h('tbody');
        const data = h(
          'table',
          { class: 'data' },
          h(
            'thead',
            {},
            h(
              'tr',
              {},
              ['المجموعة', 'a / V', 'b / V', 'c / V', 'd / V'].map((t) => h('th', {}, t)),
            ),
          ),
          body,
        );
        analysisTitle = note('');
        ratioInputs = ['Ub/Ua', 'Uc/Ua', 'Ud/Ua'].map((label) =>
          h('input', { type: 'number', step: '.01', 'aria-label': label, placeholder: label }),
        );
        relation = h(
          'select',
          { 'aria-label': 'علاقة مقاومة الناقل' },
          h('option', { value: '' }, 'قارن الطول ومساحة المقطع والمادة'),
          h('option', { value: 'right' }, 'R تتناسب طرداً مع l وعكساً مع S، والمادة تؤثر في R أيضاً'),
          h('option', { value: 'both' }, 'R تتناسب طرداً مع l ومع S'),
          h('option', { value: 'current' }, 'تغيير شدة التيار وحده يغيّر مقاومة الناقل'),
        );
        for (const el of [...ratioInputs, relation])
          el.addEventListener('input', () => {
            feedback = '';
            bar.undo('compare', 'off');
            guide();
          });
        report = h(
          'div',
          {},
          analysisTitle,
          ...ratioInputs.map((el, i) => h('label', { class: 'read-row' }, ['Ub/Ua: ', 'Uc/Ua: ', 'Ud/Ua: '][i], el)),
          h('div', { class: 'read-row' }, relation),
          buttons([
            {
              text: 'تحقق من المقارنة',
              onClick() {
                enter();
                if (complete().length < 3) return guide();
                const values = complete()[0].values;
                for (let i = 0; i < 3; i++) {
                  const id = ['b', 'c', 'd'][i],
                    raw = ratioInputs[i].value.trim(),
                    v = Number(raw),
                    expected = values[id].value / values.a.value;
                  if (!raw || !Number.isFinite(v) || Math.abs(v - expected) > 0.025)
                    return say(`اقسم توتر ${id} في المجموعة ${complete()[0].number} على توتر a، واكتب النسبة الفعلية؛ ولا تكتب القيمة النظرية مباشرة.`);
                }
                if (relation.value !== 'right')
                  return say('a/b يختلفان في الطول فقط، وa/c في مساحة المقطع فقط، وa/d في المادة فقط. قارن بالنسب الثلاث التي قستها.');
                bar.done('compare');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(data, note('في المجموعة الموسومة بـ * حُرّكت الزالقة قبل اكتمال القراءات، فتبقى القراءات الموجودة، ولا تُستعمل في مقارنة النسب عند شدة التيار نفسها.'), report);
        ui.notes.append(
          note(
            'الأسلاك الأربعة موصولة دائماً على التسلسل. أغلق القاطعة، واسحب المسبارين الأحمر والأسود ليمتدا على طرفي كل جزء بالترتيب، وانقر على المقياس الرقمي لتحفظ القراءة؛ ويمكنك البدء بأي جزء. وفي كل مجموعة أبقِ الزالقة ثابتة أثناء قياس الأجزاء الأربعة، ثم غيّر موضعها. ويمكن تحريك مسباري مقياس الفولت والدارة مغذّاة؛ ولا تعدّ امتداد المسبارين على عدة أجزاء جزءاً واحداً.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'في البطاقات \u2066l = 24 cm\u2069 و\u2066S = 0.0314 mm²\u2069؛ وطول b هو \u20662l\u2069، ومساحة مقطع c هي \u20662S\u2069 (قطرها \u2066√2\u2069 مرة)، وd من المنغنين. وقطر الأسلاك الرفيعة معروض مكبّراً 4 مرات، مع الحفاظ على الطول والسماكة النسبية؛ فلا تقِس قطر السلك الفعلي بعرض العرض. والمقاومية النوعية للمادتين عند \u206620 ℃\u2069 مأخوذة من جدول الكتاب؛ والطول والمقطع والمولّد إعدادات اسمية لهذا النموذج.',
          ),
          note(
            'نعتمد تقريب الناقل الأومي بدرجة حرارة ثابتة \u206620 ℃\u2069 وتغذية قصيرة، ونهمل التسخين الذاتي. المولّد \u20663 V\u2069، ومقاومته الداخلية \u20660.30 Ω\u2069؛ والمقاومة المتغيرة \u206620 Ω\u2069؛ ودخل مقياس الفولت \u20661 MΩ\u2069، ويعرض حتى \u20660.01 V\u2069. والحمل المحدود للمقياس يسبب تفرعاً ضئيلاً، فتعكس النسب نسبة المقاومات تقريباً؛ ولا نحوّل الانحراف الناتج عن تقريب المقياس الرقمي إلى جواب نموذجي.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        circuit.update(dt);
        stable += dt;
        sampleAge += dt;
        if (sampleAge >= 0.2) {
          digital.draw(Math.abs(meter.value) < 0.005 ? 0 : meter.value);
          sampleAge = 0;
        }
        if (stable >= 0.3 && stable - dt < 0.3) guide();
      },
      dispose() {
        pointer.dispose();
        pair.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
