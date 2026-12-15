import { CapillaryTube, CAPILLARY_SPECS, CAPILLARY_WATER } from './kit/capillary.js';
import { capillaryRig, CAPILLARY_X, CAPILLARY_RULERS } from './kit/capillaryRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, note, buttons } from './kit/ui.js';
export default {
  id: 'capillarity',
  fig: '',
  title: 'رصد الخاصة الشعرية في الأنابيب الرفيعة',
  stampText: 'تجربة',
  predict: {
    q: 'نغمس في الماء أنبوباً زجاجياً نظيفاً وأنبوب قلم بلاستيكياً كارهاً للماء، لهما القطر الداخلي نفسه. هل يكون سطح السائل داخل الأنبوبين حتماً أعلى من سطح الماء خارجهما؟',
    options: ['يرتفع في كليهما', 'قد يرتفع في أحدهما وينخفض في الآخر', 'يتعلق فقط بعمق الغمس'],
    answer: 1,
  },
  conclusion: {
    page: 42, rect: [216.5, 530.92, 531.42, 615.3],
    quote: 'تبيّن نتيجة التجربة أن سطح السائل في الأنبوب الزجاجي الرفيع النظيف أعلى من سطح الماء؛ وفي أنبوب القلم البلاستيكي أخفض من سطح الماء. وكلما صغر القطر الداخلي للأنبوب كانت الظاهرة أوضح. وتُسمّى هذه الظاهرة، أي ارتفاع السائل المبلِّل في الأنبوب الرفيع وانخفاض السائل غير المبلِّل فيه، الخاصة الشعرية.',
    why: 'في هذه التجربة يكون سطح السائل في الأنبوب الزجاجي النظيف مقعّراً، وفي أنبوب القلم PP الكاره للماء اسمياً محدّباً. وعند بقاء الماء ونوع السطح كما هما، كلما صغر القطر الداخلي ازدادت القيمة المطلقة لفرق الارتفاع عن سطح الماء الخارجي. وحالة السطح تؤثر أيضاً في النتيجة، فلا يمكن عدّ كل البلاستيك أو الزجاج الملوّث مطابقاً للشروط هنا.',
    src: 'تجارب إضافية · الحرارة والجزيئات',
  },
  create(ctx) {
    const rig = capillaryRig(),
      { group } = rig,
      models = CAPILLARY_SPECS.map((s) => new CapillaryTube(s));
    let ui,
      aim,
      selected = null,
      dragged = null,
      body,
      report,
      choices,
      records = {},
      last = '',
      drawAge = 0;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'glass', title: 'مقارنة الأنابيب الزجاجية', todo: 'اسحب المقبض الرمادي للحامل الأيسر نحو الأسفل، لتغمس الأنابيب الثلاثة في الماء.', target: () => aim },
        { id: 'plastic', title: 'مقارنة أنابيب الأقلام البلاستيكية', todo: 'اسحب المقبض الأخضر للحامل الأيمن نحو الأسفل، وقارن بأنابيب الأقلام ذات القطر الداخلي نفسه.', target: () => aim },
        { id: 'compare', title: 'قارن القراءات الأصلية', todo: 'افتح الدفتر، وقارن فرق الارتفاع في المجموعتين.', target: () => aim },
        { id: 'out', title: 'ارفع الأنابيب في الختام', todo: 'اسحب المقبضين نحو الأعلى، لتخرج قواعد الأنابيب من الماء.', target: () => aim },
      ],
    });
    function say(s, obj = null) {
      aim = selected === null ? obj : null;
      if (last !== s) {
        last = s;
        bar.say(s);
      }
    }
    function enter() {
      last = '';
      if (document.body.classList.contains('predicting')) ui?.go(1);
    }
    function leave() {
      selected = null;
      ctx.back();
      bar.near(false);
      guide();
    }
    function groupReady(k) {
      return models.slice(k * 3, k * 3 + 3).every((m) => m.settled && m.filled > 0.001);
    }
    function guide() {
      if (dragged !== null) return;
      if (selected !== null) {
        const m = models[selected];
        if (!m.connected) return say('خرجت قاعدة الأنبوب من الماء، والسائل المتبقي لا يُعدّ ارتفاعاً شعرياً في حالة التوازن. عُد إلى المنظر الكامل واغمسه من جديد.');
        if (!m.settled) return say('أبقِ المقبض ثابتاً، وانتظر حتى يستقر سطح السائل في هذا الأنبوب.');
        return say(
          `تُقرأ الآن ${m.spec.id}: صفر المسطرة يحاذي سطح الماء الخارجي. انقر على الموضع من المسطرة على اليمين الذي يحاذي ${selected < 3 ? 'أدنى نقطة في السطح المقعّر' : 'أعلى نقطة في السطح المحدّب'}، وقدّر حتى ⁦0.1 mm⁩.`,
        );
      }
      if (bar.has('compare')) {
        const k = models[0].bottom <= CAPILLARY_WATER.level ? 0 : models[3].bottom <= CAPILLARY_WATER.level ? 1 : null;
        if (k !== null)
          return say('اكتملت المقارنة. اسحب المقبضين نحو الأعلى، لتخرج قواعد المجموعتين من الماء؛ وانتبه إلى أن السائل قد يبقى في الأنابيب الزجاجية.', rig.assemblies[k].grip);
        bar.done('out');
        return say('حُفظت القراءات الأصلية للمجموعتين. خرجت قواعد الأنابيب من الماء، ولم يُفرَّغ السائل المتبقي؛ وارتفاع السائل المتبقي لا يُستعمل في مقارنة التوازن.');
      }
      const k = bar.has('glass') ? 1 : 0,
        missing = CAPILLARY_SPECS.findIndex((s, i) => (i < 3 ? 0 : 1) === k && !records[s.id]);
      if (missing < 0) return say('حُفظت القراءات الست. افتح الدفتر، وقارن المادة والقطر الداخلي.');
      if (!groupReady(k))
        return say(
          models[k * 3].bottom > 0.022
            ? `اسحب المقبض ${k ? 'الأخضر للحامل الأيمن' : 'الرمادي للحامل الأيسر'} نحو الأسفل، لتنغمس قواعد الأنابيب الثلاثة في الماء بوضوح.`
            : 'أبقِ المقبض ثابتاً، وانتظر حتى يستقر سطح السائل.',
          rig.assemblies[k].grip,
        );
      say(`انقر على الأنبوب ${CAPILLARY_SPECS[missing].id} لتقترب، وقارن سطح السائل داخله بخط الصفر على المسطرة المجاورة.`, rig.tubes[missing].group);
    }
    function near(i) {
      enter();
      if (!models[i].connected || models[i].filled < 0.001)
        return say(
          'اسحب مقبض هذه المجموعة نحو الأسفل أولاً، لتنغمس قواعد الأنابيب جيداً في الماء؛ فلا يمكن قراءة الارتفاع الشعري والأنبوب في الهواء أو لم يدخل الماء فوهته.',
          rig.assemblies[i < 3 ? 0 : 1].grip,
        );
      selected = i;
      bar.near(true);
      const x = (CAPILLARY_X[i] + CAPILLARY_RULERS[i < 3 ? 0 : 1]) / 2;
      ctx.look([x, 0.055, 0], [0, 0, 1], 0.25, leave);
      guide();
    }
    function read(k, ray) {
      enter();
      if (selected === null) return say('انقر أولاً على أحد الأنابيب لتقترب، ثم اقرأ موضع المسطرة الذي يحاذي سطح السائل فيه.', rig.tubes[k * 3].group);
      if ((selected < 3 ? 0 : 1) !== k) return say('اقرأ المسطرة المجاورة لهذه المجموعة.');
      const m = models[selected];
      if (!m.settled || m.filled < 0.001) return guide();
      const hit = ray.intersectObject(rig.rulers[k], false)[0];
      if (!hit) return;
      const p = group.worldToLocal(hit.point.clone()),
        value = Math.round((p.y - CAPILLARY_WATER.level) * 10000) / 10,
        expected = (m.center - CAPILLARY_WATER.level) * 1000;
      if (Math.abs(value - expected) > 0.65)
        return say('انظر مرة أخرى إلى سطح السائل بالنسبة إلى خطوط التدريج؛ في الزجاج اقرأ أدنى نقطة في السطح المقعّر، وفي البلاستيك أعلى نقطة في السطح المحدّب.');
      records[m.spec.id] = { id: m.spec.id, d: m.spec.radius * 2000, value };
      renderRows();
      leave();
      if ([0, 1, 2].every((i) => records[CAPILLARY_SPECS[i].id])) bar.done('glass');
      if ([3, 4, 5].every((i) => records[CAPILLARY_SPECS[i].id])) bar.done('plastic');
      report.hidden = !(bar.has('glass') && bar.has('plastic'));
      last = '';
      guide();
    }
    function renderRows() {
      body.replaceChildren(
        ...CAPILLARY_SPECS.filter((s) => records[s.id]).map((s) => {
          const r = records[s.id];
          return h('tr', {}, h('td', {}, r.id), h('td', {}, r.d.toFixed(1)), h('td', {}, r.value.toFixed(1)));
        }),
      );
    }
    const pointer = draggable(
      group,
      rig.assemblies.map((a, k) => ({
        obj: a.grip,
        plane: 'xy',
        offset: -0.078,
        keepOffset: true,
        onStart() {
          enter();
          if (selected !== null) leave();
          dragged = k;
        },
        onDrag(p) {
          const y = clamp(p.y - 0.102, 0.011, 0.09);
          for (let i = k * 3; i < k * 3 + 3; i++) models[i].setBottom(y);
          rig.update(models);
          if (bar.has('out') && y < CAPILLARY_WATER.level) bar.undo('out');
          say(
            y < CAPILLARY_WATER.level
              ? 'أبقِ المقبض، وراقب التغير المتواصل لسطح السائل في الأنبوب.'
              : bar.has('compare')
                ? 'خرجت قواعد الأنابيب من الماء، فارصد السائل المتبقي؛ وأخرج المجموعة الأخرى من الماء أيضاً.'
                : 'قاعدة الأنبوب فوق سطح الماء. تابع السحب نحو الأسفل لترصد التوازن الشعري.',
          );
        },
        onEnd() {
          dragged = null;
          guide();
        },
      })),
      {
        highlight: true,
        taps: [
          ...rig.tubes.map((t, i) => ({ obj: t.group, onTap: () => near(i) })),
          ...rig.rulers.map((r, k) => ({ obj: r, onTap: (ray) => read(k, ray) })),
        ],
      },
    );
    function reset() {
      enter();
      if (selected !== null) leave();
      models.forEach((m) => m.reset());
      records = {};
      body.replaceChildren();
      report.hidden = true;
      choices.forEach((c) => (c.value = ''));
      bar.undo('glass', 'plastic', 'compare', 'out');
      rig.update(models);
      guide();
    }
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.47, d: 0.37, h: 0.29 },
      view: { azim: 16, elev: 20, lookY: 0.45, margin: 1.08 },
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
                ['الأنبوب', 'القطر الداخلي \u2066/ mm\u2069', 'بالنسبة إلى سطح الماء الخارجي \u2066/ mm\u2069'].map((s) => h('th', {}, s)),
              ),
            ),
            body,
          ),
          note('الإشارة الموجبة تعني أعلى من سطح الماء الخارجي، والسالبة أخفض منه. والقراءة من موضع المسطرة الذي اخترته؛ وإعادة قراءة الأنبوب نفسه تصحّح سطره.'),
        );
        choices = [
          h(
            'select',
            { 'aria-label': 'المادة وسطح السائل' },
            h('option', { value: '' }, 'مقارنة المادة عند القطر نفسه'),
            h('option', { value: 'right' }, 'يرتفع في الأنبوب الزجاجي، وينخفض في أنابيب الأقلام البلاستيكية هذه'),
            h('option', { value: 'both' }, 'يرتفع في النوعين'),
          ),
          h(
            'select',
            { 'aria-label': 'القطر الداخلي وفرق الارتفاع' },
            h('option', { value: '' }, 'مقارنة القطر عند المادة نفسها'),
            h('option', { value: 'right' }, 'كلما صغر القطر الداخلي، ازدادت القيمة المطلقة لفرق الارتفاع'),
            h('option', { value: 'large' }, 'كلما كبر القطر الداخلي، ازدادت القيمة المطلقة لفرق الارتفاع'),
          ),
        ];
        choices.forEach((c) =>
          c.addEventListener('input', () => {
            enter();
            bar.undo('compare', 'out');
            guide();
          }),
        );
        report = h(
          'div',
          {},
          ...choices.map((c) => h('div', { class: 'read-row' }, c)),
          buttons([
            {
              text: 'تحقق من المقارنة',
              onClick() {
                enter();
                if (choices.some((c) => c.value !== 'right'))
                  return say('انظر أولاً إلى الإشارة، ثم قارن القيمة المطلقة لفرق الارتفاع في \u2066G1—G3\u2069 وفي \u2066P1—P3\u2069 كلاً على حدة؛ وترتيب الأقطار في المجموعتين واحد.');
                for (let k = 0; k < 2; k++) {
                  const rs = CAPILLARY_SPECS.slice(k * 3, k * 3 + 3).map((s) => records[s.id]);
                  if (
                    !rs.every((r) => r && (k ? r.value < 0 : r.value > 0)) ||
                    !(Math.abs(rs[0].value) > Math.abs(rs[1].value) && Math.abs(rs[1].value) > Math.abs(rs[2].value))
                  )
                    return say('بعض القراءات لا تُظهر ترتيباً واضحاً. انقر على الأنبوب المعني وموضع المسطرة لتعيد القراءة، واحتفظ بالقيمة الفعلية المقدّرة.');
                }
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
            'تبقى الأنابيب الرفيعة الأصلية المفتوحة الطرفين على حواملها دائماً. اسحب المقبض نحو الأسفل لتغمسها في حوض الماء نفسه، وانتظر الاستقرار؛ وانقر على الأنبوب لتقترب، ثم انقر على المسطرة اليمنى عند الموضع الذي يحاذي سطح السائل. في الزجاج يُقرأ أدنى السطح المقعّر، وفي البلاستيك أعلى السطح المحدّب. وصفر المسطرة يحاذي سطح الماء الخارجي.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'لرؤية السطح الفاصل داخل الأنبوب بوضوح، كُبّر قطر الأنبوب أفقياً فقط 4 مرات، ولم يُكبَّر الارتفاع ولا المسطرة. الأقطار الداخلية \u20660.8\u2069 و\u20661.6\u2069 و\u20662.4 mm\u2069، وطول الأنبوب \u206612 cm\u2069. الماء بدرجة \u206620 ℃\u2069؛ ونفترض للزجاج النظيف تبليلاً تاماً \u2066θ = 0°\u2069، ولأنابيب PP هذه سطحاً كارهاً للماء اسمياً \u2066θ = 100°\u2069. وتتغير زاوية التماس بالتلوث ومعالجة السطح، فلا تمثل كل أنابيب الأقلام البلاستيكية.',
          ),
          note(
            'يحدد التوازنَ الضغطُ الشعري والثقل؛ ويُقرَّب الجريان بمقاومة لزوجة طويلة الأمد، ولا نحاكي العطالة الأولية عند الفوهة ولا التبخر ولا التخلف الكامل لزاوية التماس، فلا يُستعمل زمن الحالة العابرة للقياس الكمي. وبعد الخروج من الماء يبقى السائل المتبقي حتى حد التحمّل لتثبيت خط التماس عند الفوهة السفلى، وما زاد يُفرَّغ؛ والسائل المتبقي فعلياً يتعلق أيضاً بحالة الفوهة، فلا يُعدّ ارتفاع توازن شعري.',
          ),
          note(
            'التوتر السطحي للماء من مرجع <a href="https://iapws.org/technical-guidance/release/Surf-H2O" target="_blank">IAPWS</a>؛ واعتماد زاوية تماس البولي بروبيلين على السطح من <a href="https://pubs.rsc.org/en/content/articlehtml/2015/ra/c5ra01233c" target="_blank">البحث الأصلي في RSC Advances</a>. و\u2066θ = 100°\u2069 إعداد اسمي في هذا الدرس.',
          ),
        );
        rig.update(models);
        guide();
      },
      update(dt) {
        bar.update(dt);
        const before = models.map((m) => m.settled);
        models.forEach((m) => m.advance(dt));
        drawAge += dt;
        if (drawAge > 0.04) {
          rig.update(models);
          drawAge = 0;
        }
        if (models.some((m, i) => m.settled !== before[i])) guide();
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
