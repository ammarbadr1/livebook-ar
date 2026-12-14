import * as THREE from 'three';
import { AmpereFactors } from './kit/ampereFactors.js';
import { ampereFactorsRig, AMPERE_PIVOT } from './kit/ampereFactorsRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { readMeterTick } from './kit/meterReading.js';
import { h, note, buttons } from './kit/ui.js';
export default {
  id: 'amperefactors',
  fig: '',
  title: 'استقصاء العوامل المؤثرة في شدة القوة الكهرطيسية (قوة لابلاس)',
  stampText: 'تجربة',
  predict: {
    q: 'لنحكم كيف يؤثر الطول الذي يمر فيه التيار في القوة الكهرطيسية، ماذا يجب أن نثبّت بعد تغيير نقطتي الوصل؟',
    options: ['نُبقي شدة التيار نفسها', 'نزيد شدة التيار في الوقت نفسه', 'نستبدل القضيب المعلّق'],
    answer: 0,
  },
  conclusion: {
    page: 114, rect: [216.55, 188.22, 531.56, 293.34],
    quote: 'بعد تحليل وقائع تجريبية كثيرة أدرك العلماء أن الناقل الذي يمر فيه تيار، إذا كان عمودياً على الحقل المغناطيسي، تكون شدة القوة المؤثرة فيه متناسبة طرداً مع طوله l، ومتناسبة طرداً مع شدة التيار فيه I، أي أنها تتناسب طرداً مع الجداء Il، ونعبّر عن ذلك بالعلاقة \u2066F = IlB\u2069',
    why: 'تبقى المغانط الثلاثة ثابتة، والقضيب المعلّق نفسه: نثبّت أولاً الطول الذي يمر فيه التيار ونقارن شدات تيار مختلفة، ثم نثبّت شدة التيار ونقارن أطوالاً مختلفة. وحجم الانحراف يدعم المقارنة بين شدات القوة؛ وعند التوازن \u2066tanθ = F/(mg)\u2069، فلا يمكن عدّ زاوية الانحراف نفسها قيمةً للقوة مباشرة.',
    src: 'المغناطيسية والتحريض · القوة المغناطيسية على ناقل يمر فيه تيار',
  },
  create(ctx) {
    const model = new AmpereFactors(),
      rig = ampereFactorsRig(),
      { group, sw, rheostat, meter } = rig;
    let ui,
      body,
      report,
      choice,
      aim,
      near = '',
      pending = null,
      records = [],
      age = 0,
      dragging = false,
      last = '',
      feedback = '';
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'base', title: 'المجموعة الأولى للجزء القصير', todo: 'أغلق القاطعة، واقرأ شدة التيار، ثم اقترب من خيطي التعليق وسجّل الانحراف.', target: () => aim },
        { id: 'current', title: 'غيّر شدة التيار فقط', todo: 'أبقِ الوصل بين 2 و3، واسحب الزالقة لتغيّر شدة التيار، ثم قِس مرة أخرى.', target: () => aim },
        { id: 'length', title: 'غيّر الطول فقط', todo: 'اقطع التيار وغيّر الوصل إلى 1 و4، وأعِد شدة التيار إلى القيمة المقيسة، ثم سجّل الانحراف.', target: () => aim },
        { id: 'compare', title: 'قارن الأدلة', todo: 'افتح الدفتر، وقارن رصدَي المتغير الواحد.', target: () => aim },
        { id: 'off', title: 'اقطع التيار في الختام', todo: 'افتح القاطعة.', target: () => aim },
      ],
    });
    const short = () => records.filter((r) => r.ports === '2—3' && r.I >= 0.4),
      longMatch = () =>
        records.find(
          (r) => r.ports === '1—4' && short().some((s) => s.I === r.I && Math.abs(s.actual - r.actual) < 0.06),
        );
    function say(s, obj = null) {
      aim = obj;
      const text = feedback + s;
      if (last !== text) {
        bar.say(text);
        last = text;
      }
    }
    function enter() {
      feedback = '';
      last = '';
      if (document.body.classList.contains('predicting')) ui?.go(1);
    }
    function leave() {
      near = '';
      ctx.back();
      bar.near(false);
      guide();
    }
    function guide() {
      if (dragging) return;
      if (near === 'meter') return say('نستعمل مجال \u20663 A\u2069، وكل قسم صغير \u20660.1 A\u2069. تتبّع المؤشر وانقر على خط التدريج الذي يشير إليه.');
      if (near === 'rod')
        return say(
          model.settled
            ? 'ارصد ميل خيطي التعليق، ثم انقر على الخيط لتسجّل هذا الظل الجانبي في الدفتر.'
            : 'القضيب المعلّق ما زال يتحرك. انتظر حتى يستقر، ثم انقر على خيط التعليق لتسجّل الرصد.',
          rig.observation,
        );
      if (bar.has('compare')) {
        if (sw.closed) return say('اكتملت المقارنة. انقر على القاطعة لتقطع التيار، ويبقى رصد هذه المرة.', sw.group);
        bar.done('off');
        return say('حُفظت مقارنتا المتغير الواحد، والدارة مفتوحة.');
      }
      if (model.connections.includes(null))
        return say(
          'افتح القاطعة أولاً، واسحب طرفي السلكين الطليقين إلى نقطتي الوصل الفارغتين. السلك الأحمر على اليسار، والأسود على اليمين.',
          sw.closed ? sw.group : rig.plugs[model.connections.indexOf(null)],
        );
      if (sw.closed && model.signedLength < 0)
        return say('الوصل معكوس، فانحرف القضيب إلى الجهة الأخرى أيضاً. اقطع التيار أولاً، وبدّل السلكين الأحمر والأسود، لتبقى جهة التيار واحدة عند المقارنة.', sw.group);
      if (pending) return say(`قرأت \u2066${pending.I.toFixed(1)} A\u2069. انقر على خيط التعليق الأيمن لتقترب، وبعد الرصد انقر مرة أخرى لتحفظ الظل الجانبي.`, rig.observation);
      if (bar.has('length') && bar.has('current')) return say('حصلت على دليلين لمتغير واحد. افتح الدفتر، وقارن الظلال الجانبية الفعلية.');
      if (!sw.closed) {
        if (bar.has('current') && model.connections.join() !== '0,3')
          return say(
            'أبقِ المغانط ثابتة: اسحب السلك الأحمر من 2 إلى 1، والأسود من 3 إلى 4، ثم أغلق القاطعة.',
            rig.plugs[model.connections[0] === 0 ? 1 : 0],
          );
        return say('انقر على القاطعة الأمامية لتغلقها. يمر التيار في القضيب المعلّق بين نقطتي الوصل.', sw.group);
      }
      if (model.signedLength < 0)
        return say('الوصل معكوس، فانحرف القضيب إلى الجهة الأخرى أيضاً. اقطع التيار أولاً، وبدّل السلكين الأحمر والأسود، لتبقى جهة التيار واحدة عند المقارنة.', sw.group);
      if (!['1,2', '0,3'].includes(model.connections.join()))
        return say('هذا أيضاً طول فعال يمر فيه التيار. لكن المقارنة في هذا الدرس بين 2–3 و1–4؛ فاقطع التيار أولاً ثم غيّر الوصل.', sw.group);
      if (!pending) {
        if (bar.has('current') && model.connections.join() === '1,2')
          return say('قُورنت شدتا التيار في الجزء القصير. اقطع التيار أولاً، ثم صِل السلك الأحمر بـ 1 والأسود بـ 4.', sw.group);
        if (age < 1 || !model.settled) return say('انتظر حتى يستقر المؤشر والقضيب المعلّق، وأبقِ الزالقة ثابتة.', meter.dial);
        const target = short()
          .map((s) => s.I.toFixed(1))
          .filter((v, i, a) => a.indexOf(v) === i)
          .join(' أو ');
        return say(
          model.connections.join() === '0,3' && target
            ? `أبقِ الجزء الطويل 1–4، واسحب الزالقة إلى شدة التيار المقيسة \u2066${target} A\u2069. انقر على مقياس الأمبير لتقترب وتقرأ.`
            : 'انقر على مقياس الأمبير لتقترب، واقرأ شدة التيار بحسب مجال \u20663 A\u2069.',
          meter.dial,
        );
      }
      say(`قرأت \u2066${pending.I.toFixed(1)} A\u2069. انقر على خيط التعليق الأيمن لتقترب، وبعد الرصد انقر مرة أخرى لتحفظ الظل الجانبي.`, rig.observation);
    }
    function changed() {
      pending = null;
      age = 0;
      if (near) leave();
      guide();
    }
    function observe() {
      enter();
      if (!sw.closed || !pending) return guide();
      if (!model.settled) return say('القضيب المعلّق ما زال يتأرجح. انتظر حتى يستقر، ثم سجّل هذا الرصد.', rig.observation);
      if (near !== 'rod') {
        near = 'rod';
        bar.near(true);
        ctx.look([0.06, 0.115, 0.016], [1, 0.02, 0.02], 0.45, leave);
        return guide();
      }
      const ports = model.connections.map((i) => i + 1).join('—'),
        r = { ...pending, ports, angle: model.angle };
      if (records.some((s) => s.ports === ports && s.I === r.I && Math.abs(s.actual - r.actual) < 0.06)) {
        leave();
        return say('سُجّلت هذه الشروط من قبل. أبقِ الوصل كما هو، واسحب الزالقة إلى شدة تيار مختلفة بوضوح.', rheostat.slider);
      }
      records.push(r);
      const sketch = h('canvas', { width: 130, height: 112, 'aria-label': `الظل الجانبي لخيط التعليق في المجموعة ${records.length}` });
      sketch.style.width = '100px';
      sketch.style.height = '86px';
      const c = sketch.getContext('2d');
      c.strokeStyle = '#a09b8d';
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(42, 10);
      c.lineTo(42, 100);
      c.stroke();
      c.setLineDash([]);
      c.strokeStyle = '#474d4d';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(42, 10);
      const x = 42 + 90 * Math.sin(r.angle),
        y = 10 + 90 * Math.cos(r.angle);
      c.lineTo(x, y);
      c.stroke();
      c.fillStyle = '#ae8445';
      c.beginPath();
      c.arc(x, y, 4, 0, Math.PI * 2);
      c.fill();
      body.append(
        h(
          'tr',
          {},
          h('td', {}, String(records.length)),
          h('td', {}, ports),
          h('td', {}, r.I.toFixed(1)),
          h('td', {}, sketch),
        ),
      );
      if (short().length) bar.done('base');
      if (short().some((a) => short().some((b) => Math.abs(a.I - b.I) >= 0.35))) bar.done('current');
      if (longMatch()) bar.done('length');
      report.hidden = !(bar.has('current') && bar.has('length'));
      pending = null;
      leave();
      if (ports === '1—4' && !longMatch())
        return say(
          'حُفظ رصد الجزء الطويل، لكن شدة التيار تغيّرت أيضاً. أعِدها إلى شدة التيار المقيسة في الجزء القصير، ثم اقرأ المقياس وارصد، لتقارن الطول وحده.',
          rheostat.slider,
        );
      if (!bar.has('current'))
        return say(
          'حُفظ هذا الظل الجانبي. أبقِ الوصل بين 2 و3، واسحب الزالقة لتتغير شدة التيار بوضوح (بفرق \u20660.4 A\u2069 على الأقل)، ثم اقرأ المقياس وانظر إلى خيط التعليق.',
          rheostat.slider,
        );
      guide();
    }
    function read(ray) {
      enter();
      if (!sw.closed || age < 1 || !model.settled) return guide();
      if (near !== 'meter') {
        near = 'meter';
        bar.near(true);
        const p = group.worldToLocal(meter.group.face.getWorldPosition(new THREE.Vector3()));
        ctx.look(p.toArray(), [0, 0.01, 1], 0.13, leave);
        return guide();
      }
      const hit = ray.intersectObject(meter.dial, false)[0];
      if (!hit) return;
      const { value, error } = readMeterTick(meter, hit);
      if (error) return say(error);
      if (value < 0.4) return say('شدة التيار صغيرة جداً، فلا تسهل مقارنة الانحراف. عُد إلى المنظر الكامل، وأنقص المقاومة الموصولة من المقاومة المتغيرة ثم اقرأ.');
      pending = { I: value, actual: model.electrical().current };
      leave();
    }
    const pointer = draggable(
      group,
      [
        ...rig.plugs.map((plug, i) => ({
          obj: plug,
          plane: 'xz',
          offset: AMPERE_PIVOT + 0.006,
          keepOffset: true,
          onStart() {
            enter();
            dragging = true;
          },
          onDrag(p) {
            if (sw.closed) return say('افتح القاطعة الأمامية أولاً، ثم حرّك طرف السلك.', sw.group);
            rig.lead(i, new THREE.Vector3(clamp(p.x, -0.1, 0.1), AMPERE_PIVOT + 0.006, clamp(p.z, -0.025, 0.065)));
          },
          onEnd(moved) {
            dragging = false;
            if (sw.closed) return say('افتح القاطعة الأمامية أولاً، ثم حرّك طرف السلك.', sw.group);
            if (!moved) return guide();
            const distances = rig.sockets.map((p) => p.distanceTo(plug.position)),
              k = distances.indexOf(Math.min(...distances));
            if (distances[k] < 0.016 && model.connections[1 - i] !== k) {
              model.connections[i] = k;
              rig.lead(i, rig.sockets[k]);
            } else {
              model.connections[i] = null;
              rig.lead(i, new THREE.Vector3(i ? -0.19 : 0.24, 0.008, 0.13));
            }
            changed();
          },
        })),
        {
          obj: rheostat.slider,
          plane: 'xz',
          offset: 0.038,
          keepOffset: true,
          onStart: enter,
          onDrag(p) {
            rheostat.setPos(rheostat.posFromLocalX(p.x - rheostat.group.position.x));
            model.setPosition(rheostat.pos);
            changed();
          },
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
              model.setClosed(sw.closed);
              if (sw.closed) bar.undo('off');
              changed();
            },
          },
          { obj: meter.dial, onTap: read },
          { obj: rig.observation, onTap: observe },
        ],
      },
    );
    function reset() {
      enter();
      if (near) leave();
      model.reset();
      sw.closed = false;
      rheostat.setPos(0.5);
      rig.sockets.slice(1, 3).forEach((p, i) => rig.lead(i, p));
      rig.swing(0);
      pending = null;
      records = [];
      body.replaceChildren();
      report.hidden = true;
      choice.value = '';
      age = 0;
      bar.undo('base', 'current', 'length', 'compare', 'off');
      guide();
    }
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.58, d: 0.58, h: 0.24 },
      view: { elev: 24, azim: 25, lookY: 0.45, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        body = h('tbody');
        ui.data.append(
          h(
            'table',
            { class: 'data' },
            h(
              'thead',
              {},
              h(
                'tr',
                {},
                ['المجموعة', 'نقطتا الوصل', 'I / A', 'ظل جانبي بالمقياس نفسه'].map((s) => h('th', {}, s)),
              ),
            ),
            body,
          ),
          note('الخط المتقطع هو الاتجاه الشاقولي عند قطع التيار. والظلال الجانبية من خيط التعليق نفسه في حينها؛ ولا نعدّ زاوية الانحراف قيمةً للقوة مباشرة.'),
        );
        choice = h(
          'select',
          { 'aria-label': 'مقارنة القوة الكهرطيسية' },
          h('option', { value: '' }, 'اختر بحسب دليلَي ضبط المتغيرات'),
          h('option', { value: 'right' }, 'كلما كانت شدة التيار أكبر أو الطول الذي يمر فيه التيار أطول، كان الانحراف أكبر'),
          h('option', { value: 'angle' }, 'زاوية الانحراف تتناسب طرداً تماماً مع شدة التيار والطول'),
          h('option', { value: 'both' }, 'تغيير شدة التيار والطول معاً يكفي لمعرفة أثر كل منهما'),
        );
        choice.addEventListener('input', () => {
          enter();
          bar.undo('compare', 'off');
          guide();
        });
        report = h(
          'div',
          {},
          note('قارن شدات تيار مختلفة في 2–3، ثم قارن 2–3 و1–4 عند شدة التيار نفسها. وكتلة القضيب المعلّق والحقل المغناطيسي وطول خيط التعليق تبقى ثابتة دائماً.'),
          choice,
          buttons([
            {
              text: 'تحقق من المقارنة',
              onClick() {
                enter();
                if (choice.value !== 'right')
                  return say('قارن فقط سطرين تتساوى فيهما الشروط الأخرى. يمكن الحكم على حجم الانحراف من الظل الجانبي؛ وعلاقة التوازن \u2066tanθ = F/(mg)\u2069، لا تناسب θ طرداً مع F.');
                bar.done('compare');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(report);
        ui.notes.append(
          note(
            'أغلق القاطعة أولاً، وانقر على مقياس الأمبير لتقترب ثم انقر على خط التدريج عند المؤشر؛ وعُد إلى المنظر الكامل وانقر على خيط التعليق الأيمن، وانظر من الجانب إلى الانحراف المستقر، ثم انقر مرة أخرى لتسجّل. اسحب الزالقة أولاً لتغيّر شدة التيار فقط. ولتغيير الطول اقطع التيار، واسحب السلك الأحمر من 2 إلى 1، والأسود من 3 إلى 4؛ ثم أعِد شدة التيار إلى القيمة المسجلة. لا تُحرَّك المغانط، ولا يُستبدل القضيب المعلّق.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'تقريب مثالي: نأخذ في فجوات المغانط الثلاثة حقلاً منتظماً بجهة واحدة \u20660.35 T\u2069، ونهمل الشقوق الضيقة والحقل عند الحواف؛ والكتلة الكلية للقضيب المعلّق وما يتحرك معه \u206616 g\u2069، وطول خيط التعليق \u206614 cm\u2069. والطول بين 2 و3 هو \u20664 cm\u2069، وبين 1 و4 هو \u206612 cm\u2069. وهذه إعدادات اسمية لهذا النموذج، وليست نتائج قياس من الكتاب.',
          ),
          note(
            'المولّد \u20663 V\u2069، ومقاومته الداخلية \u20660.1 Ω\u2069؛ وعلى التسلسل مقاومة حماية ظاهرة \u20661.5 Ω/10 W\u2069 ومقاومة متغيرة \u20665 Ω\u2069، ومقياس الأمبير موصول بمربط \u20663 A\u2069. ونحتفظ بالقوة المحركة الناتجة عن حركة الناقل وبالتخامد الميكانيكي، ونهمل التحريض الذاتي وارتفاع حرارة المقاومة وصلابة خيط التعليق. وفي الحالة المستقرة \u2066tanθ = BIl/(mg)\u2069، والظل الجانبي يدعم اتجاه المقدار فقط، ولا يغني عن القياس الكمي للقوة.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        const was = model.settled;
        model.advance(dt);
        age += dt;
        rig.swing(model.angle);
        sw.update(dt);
        meter.read([{ I: 0 }, { I: model.electrical().current }]);
        meter.update(dt);
        if (!dragging && ((!was && model.settled) || (age >= 1 && age - dt < 1))) guide();
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
      },
    };
  },
};
