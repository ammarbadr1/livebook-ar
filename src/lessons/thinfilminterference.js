import * as THREE from 'three';
import {
  ThinFilmInterference,
  THIN_FILM,
  filmReflectance,
  filmThickness,
  flameShape,
  reflectedFlame,
} from './kit/thinFilmInterference.js';
import { thinFilmInterferenceRig } from './kit/thinFilmInterferenceRig.js';
import { draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, note, buttons } from './kit/ui.js';
export default {
  id: 'thinfilminterference',
  fig: '',
  title: 'رصد تداخل لهب المصباح المنعكس على غشاء الصابون',
  stampText: 'رصد',
  predict: {
    q: 'إذا نظرنا مباشرة إلى لهب المصباح الأصفر لا نرى أهدابًا أفقية؛ فماذا يحدث إذا نظرنا إلى خياله المنعكس على غشاء الصابون؟',
    options: ['قد تظهر على الخيال أهداب مضيئة ومظلمة متناوبة', 'يصفرّ كله فقط', 'يظهر خلف الغشاء مصباح إضافي'],
    answer: 0,
  },
  conclusion: {
    crops: [
      { page: 102, rect: [215.97, 651.66, 536.98, 756.77] },
      { page: 103, rect: [63.78, 56.12, 384.79, 119.23] },
    ],
    quote: 'خيال لهب المصباح والظاهرة المذكورة في «سؤال» بداية الفقرة، كلاهما يتكوّن من الضوء المنعكس عن الوجهين الأمامي والخلفي لغشاء السائل. فالضوء المنعكس عن الوجهين يتراكب ويحدث تداخلاً، ويُسمّى أيضاً تداخل الأغشية الرقيقة. …… ففي بعض المواضع تتقوّى الموجتان بعد التراكب، فتظهر أهداب مضيئة؛ وفي مواضع أخرى تضعف إحداهما الأخرى بعد التراكب، فتظهر أهداب مظلمة.',
    why: 'في الخيال المنعكس للهب نفسه، يختلف سمك الغشاء من موضع إلى آخر، فيختلف فرق الطور بين الأشعة المنعكسة؛ وتصريف السائل يغيّر سمك الغشاء، فيتغير الإضاءة والإظلام في الموضع نفسه تبعاً لذلك. والخيال المنعكس يتحرك مع اتجاه النظر وتحدّه حدود الغشاء، وليس صورة أهداب ملصقة على الغشاء.',
    src: 'تجارب إضافية · البصريات',
  },
  create(ctx) {
    const model = new ThinFilmInterference(),
      rig = thinFilmInterferenceRig(),
      { group } = rig;
    let ui,
      aim,
      near = false,
      rows,
      report,
      choice,
      bright = null,
      dark = false,
      time = 0,
      last = '',
      drawNumber = 0;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'dip', title: 'غمس الحلقة', todo: 'اسحب الملقط للأعلى والأسفل، لتنغمر الحلقة الأصلية كاملة في ماء الصابون ثم تخرجها.', target: () => aim },
        { id: 'light', title: 'أشعل المصباح الأصفر', todo: 'انقر على المصباح الكحولي الأصلي المنثور عليه الملح لتشعله.', target: () => aim },
        { id: 'bands', title: 'ارصد الأهداب المضيئة والمظلمة', todo: 'انقر على الحلقة الأصلية لتقترب من خيال اللهب، وجِد هدباً مضيئاً ثم هدباً مظلماً.', target: () => aim },
        { id: 'change', title: 'ارصد التغير في الموضع نفسه', todo: 'أبقِ الغشاء الأصلي، وارصد كيف يتغير موضع الهدب المضيء الذي رأيته قبل قليل.', target: () => aim },
        { id: 'explain', title: 'قارن اللهب بالخيال', todo: 'افتح الدفتر وقارن اللهب المباشر بالخيال في الغشاء.', target: () => aim },
        { id: 'off', title: 'أطفئ المصباح وأنهِ', todo: 'انقر على المصباح الكحولي الأصلي لتطفئه.', target: () => aim },
      ],
    });
    function say(s, o = null) {
      aim = o;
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
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function guide() {
      if (bar.has('explain')) {
        if (model.lit) return say('انتهت المقارنة. عُد إلى المنظر الكامل، وانقر على المصباح الكحولي الأصلي لتطفئه.', rig.lamp);
        bar.done('off');
        return say('حُفظ رصد هذا الغشاء، وأُطفئ المصباح.');
      }
      if (!model.film)
        return say(
          model.wet ? 'الحلقة الأصلية مبللة. اسحب الملقط للأعلى، لتخرج الحلقة كلها من الماء.' : 'اسحب الملقط البني فوق الحلقة نحو الأسفل، لتنغمر حلقة السلك كلها في ماء الصابون.',
          rig.handle,
        );
      if (model.height - 0.045 <= 0.125) return say('أخرج الحلقة كلها من الماء أولاً، ثم ارصد هذا الغشاء.', rig.handle);
      if (!model.lit) return say('انقر على المصباح الكحولي الأصلي المنثور عليه الملح أمام المنصة، لتشعل الضوء الأصفر.', rig.lamp);
      if (!near)
        return say(
          bar.has('change') ? 'افتح الدفتر، وقارن اللهب الحقيقي بالخيال المنعكس في الغشاء.' : 'انقر على حلقة السلك الأصلية لتقترب، واستعمل غشاء الصابون مرآةً لترصد خيال اللهب.',
          bar.has('change') ? null : rig.rim,
        );
      if (!bright) return say('اللهب المباشر بلا أهداب أفقية. انقر على هدب مضيء في خيال اللهب في الغشاء.');
      if (!dark) return say('انقر الآن على هدب مظلم بين الأهداب المضيئة في خيال اللهب نفسه.');
      if (!bar.has('change')) return say('الدائرة الزرقاء تعلّم موضع الهدب المضيء الذي اخترته. أبقِ الغشاء الأصلي، وبعد أن يتغير الإضاءة انقر على الدائرة الزرقاء.');
      say('تغيّر الإضاءة في الموضع نفسه. عُد إلى المنظر الكامل، وافتح الدفتر وقارن.');
    }
    function relative(p) {
      const eye = group.worldToLocal(ctx.camera.getWorldPosition(new THREE.Vector3())),
        v = eye.clone().sub(p).normalize(),
        ct = Math.sqrt(1 - (1 - v.z * v.z) / THIN_FILM.index ** 2),
        h = filmThickness(p.y - model.height, model.age),
        max = filmReflectance(THIN_FILM.wavelength / (4 * THIN_FILM.index * ct), Math.max(0, v.z));
      return { eye: eye.toArray(), ratio: filmReflectance(h, Math.max(0, v.z)) / Math.max(1e-8, max) };
    }
    function record(label) {
      rows.append(h('tr', {}, h('td', {}, String(model.draws)), h('td', {}, model.age.toFixed(1)), h('td', {}, label)));
    }
    function inspect(ray) {
      enter();
      if (!model.film || !model.lit || model.height - 0.045 <= 0.125) return guide();
      if (!near) {
        near = true;
        bar.near(true);
        ctx.look([-0.08, model.height, 0], [-0.485, 0.06, 0.875], 0.33, leave);
        return guide();
      }
      const hit = ray.intersectObject(rig.pick, false)[0];
      if (!hit) return;
      const p = group.worldToLocal(hit.point.clone()),
        r = relative(p);
      if (!reflectedFlame(p.toArray(), r.eye, flameShape(time), rig.ring.position.toArray()))
        return say('هذا الموضع ليس في خيال اللهب المنعكس. انقر على هدب مضيء أو مظلم داخل خيال اللهب الأصفر في الغشاء.');
      if (!bright) {
        if (r.ratio < 0.55) return say('انقر أولاً على هدب أصفر مضيء نسبياً، لتسجّل موضعه.');
        bright = { point: p.clone(), ratio: r.ratio, age: model.age };
        rig.marker.position.set(p.x + 0.08, p.y - model.height, 0.0005);
        rig.marker.userData.marked = true;
        record('خيال اللهب: هدب مضيء');
        return guide();
      }
      if (!dark) {
        if (r.ratio > 0.18) return say('جِد هدباً أفقياً أظلم بين هدبين مضيئين، وانقر عليه داخل حدود خيال اللهب أيضاً.');
        dark = true;
        bar.done('bands');
        record('خيال اللهب: هدب مظلم');
        return guide();
      }
      if (!bar.has('change')) {
        const local = rig.ring.worldToLocal(hit.point.clone()),
          distance = Math.hypot(local.x - rig.marker.position.x, local.y - rig.marker.position.y);
        if (distance > 0.006) return say('انقر على الموضع الأصلي المعلّم بالدائرة الزرقاء، لتقارن الموضع نفسه لا موضعاً آخر.');
        const point = new THREE.Vector3(rig.marker.position.x - 0.08, rig.marker.position.y + model.height, 0),
          now = relative(point);
        if (model.age - bright.age < 3 || Math.abs(now.ratio - bright.ratio) < 0.25)
          return say('التغير في هذا الموضع غير واضح بعد. تابع النظر إلى الغشاء الأصلي، ثم انقر على الدائرة الزرقاء بعد قليل.');
        bar.done('change');
        record(now.ratio < bright.ratio ? 'أظلم موضع الهدب المضيء الأصلي' : 'ازداد الموضع الأصلي إضاءة');
        report.hidden = false;
        leave();
        guide();
      }
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.handle,
          plane: 'xy',
          offset: 0,
          keepOffset: true,
          onStart() {
            enter();
            if (near) leave();
          },
          onDrag(p) {
            model.setHeight(p.y - 0.115);
            if (model.draws !== drawNumber) {
              drawNumber = model.draws;
              bright = null;
              dark = false;
              rig.marker.userData.marked = false;
              report.hidden = true;
              bar.undo('bands', 'change', 'explain', 'off');
              bar.done('dip');
            }
            guide();
          },
          onEnd: guide,
        },
      ],
      {
        highlight: true,
        taps: [
          {
            obj: rig.lamp,
            onTap() {
              enter();
              model.lit = !model.lit;
              if (model.lit) {
                bar.done('light');
                bar.undo('off');
              }
              guide();
            },
          },
          { obj: rig.ring, onTap: inspect },
        ],
      },
    );
    function reset() {
      enter();
      if (near) leave();
      model.reset();
      bright = null;
      dark = false;
      drawNumber = 0;
      rig.marker.userData.marked = false;
      rows.replaceChildren();
      choice.value = '';
      report.hidden = true;
      bar.undo('dip', 'light', 'bands', 'change', 'explain', 'off');
      guide();
    }
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.52, d: 0.51, h: 0.45 },
      view: { azim: -28, elev: 20, lookY: 0.53, margin: 1.1 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = h('tbody');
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
                ['الغشاء', 'بعد الإخراج \u2066/ s\u2069', 'الرصد الفعلي'].map((t) => h('th', {}, t)),
              ),
            ),
            rows,
          ),
        );
        choice = h(
          'select',
          { 'aria-label': 'مصدر أهداب الغشاء الرقيق' },
          h('option', { value: '' }, 'قارن اللهب بخياله في الغشاء'),
          h('option', { value: 'film' }, 'تداخل الضوء المنعكس عن وجهي الغشاء، وتغيّر السمك يغيّر الإضاءة'),
          h('option', { value: 'flame' }, 'ظهرت أهداب أفقية في اللهب نفسه'),
          h('option', { value: 'paint' }, 'الأهداب نقوش ثابتة على حلقة السلك'),
        );
        choice.addEventListener('input', () => {
          enter();
          bar.undo('explain', 'off');
          guide();
        });
        report = h(
          'div',
          {},
          choice,
          buttons([
            {
              text: 'تحقق من الرصد',
              onClick() {
                enter();
                if (choice.value !== 'film')
                  return say('انظر مباشرة إلى اللهب: لا أهداب أفقية فيه؛ والإضاءة في الموضع نفسه من الغشاء الأصلي تتغير مع الزمن. قارن هذين الرصدين.');
                bar.done('explain');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(report);
        ui.notes.append(
          note(
            'اسحب الملقط فوق الحلقة الأصلية للأعلى والأسفل، لتغمسها كاملة في ماء الصابون ثم تخرجها. نُثر الملح على الفتيل، فانقر على المصباح الكحولي ليشتعل بضوء أصفر. وانقر على الحلقة لتقترب، وجِد هدباً مضيئاً وآخر مظلماً؛ والدائرة الزرقاء تعلّم فقط الموضع الذي اخترته، فأبقِ الغشاء الأصلي وقارن الإضاءة في الموضع نفسه. وإعادة الغمس الكامل تكوّن غشاءً جديداً، وتبقى التسجيلات القديمة، لكن يجب الرصد من جديد.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'يستعمل النموذج الضوئي انعكاس فرينل والتراكب متعدد الأشعة لنظام هواء—غشاء صابون—هواء، مع انقلاب طور عند انعكاس واحد وزاوية داخل الغشاء عند الورود المائل؛ ونقرّب ضوء الصوديوم الأصفر بـ\u2066589.3 nm\u2069، ونأخذ قرينة الانكسار الاسمية \u20661.333\u2069. ويُحسب الخيال بانعكاس خط النظر الحالي إلى موضع اللهب الحقيقي، وتحدّه حدود حلقة السلك. والتعريض الثابت لرؤية الانعكاس الضعيف بوضوح.',
          ),
          note(
            'لعرض التصريف، يتغير سمك الغشاء الابتدائي باستمرار من \u20660.2 μm\u2069 في الأعلى إلى \u20661.8 μm\u2069 في الأسفل، ويقترب ببطء من \u206625 nm\u2069 بثابت زمني اسمي \u206645 s\u2069، ويُحسب الحجم المصرَّف في السائل عند الحافة. وهذا تقريب نوعي للتصريف، لا يتنبأ بسرعة الترقق أو خطوط الجريان أو التمزق لوصفة فعلية؛ والأهداب تُحسب من المسار الضوئي الحالي في كل موضع، دون صورة أهداب جاهزة.',
          ),
          note(
            'مرجع ضوئي إضافي: <a href="https://openstax.org/books/university-physics-volume-3/pages/3-4-interference-in-thin-films" target="_blank" rel="noopener">OpenStax: تداخل الأغشية الرقيقة وطور الانعكاس</a>.',
          ),
        );
        guide();
      },
      update(dt, t) {
        bar.update(dt);
        time = t;
        model.advance(dt);
        rig.update(model, ctx.camera, t);
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
      },
    };
  },
};
