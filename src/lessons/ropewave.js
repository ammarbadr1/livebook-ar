import { RopeWave } from './kit/ropeWave.js';
import { ropeWaveRig, ROPE_Y, ROPE_SCALE, MARKER_INDEX } from './kit/ropeWaveRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, table } from './kit/ui.js';
export default {
  id: 'ropewave',
  fig: 'الصف التاسع · التجربة 20',
  title: 'رصد تشكّل الموجة في الحبل وانتشارها',
  stampText: 'تجربة',
  predict: {
    q: 'تنتشر القمة على امتداد الحبل. هل تتحرك العلامة الحمراء على الحبل معها؟',
    options: ['لا، إنها تتحرك للأعلى وللأسفل قرب موضعها', 'نعم، تتبع القمة دائماً', 'تتبع القعر فقط'],
    answer: 0,
    hint: 'راقب في الوقت نفسه انتشار القمة، وخط المرجع الثابت خلف العلامة الحمراء.',
  },
  conclusion: {
    page: 67, rect: [63.96, 56.12, 379.03, 119.23],
    quote: 'بالتدقيق نجد أن كل نقطة من الحبل تهتز للأعلى وللأسفل حول موضع معيّن فقط، ولا تتقدم إلى الأمام، أما الاهتزاز نفسه فينتشر.',
    why: 'يحرّك المقبضُ الجزءَ المجاور من الحبل، وهذا الجزء يحرّك الجزء الذي يليه. تبقى العلامة الحمراء على الجزء نفسه من الحبل دائماً، أما شكل الموجة فيمر بها ويتقدم. الطرف الأيمن مثبّت، لذا تنعكس الموجة عند وصولها إليه، فلا تعتبر الموجة الراجعة دليلاً على أن النقطة الحمراء تتحرك مع الموجة.',
    src: 'المنهاج: الصف التاسع · الاهتزازات والأمواج · التجربة 20 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const model = new RopeWave(),
      rig = ropeWaveRig(model),
      records = [];
    let ui,
      rows,
      rate = 0.1,
      near = false,
      episode = null,
      train = [],
      lastSign = 0,
      redUp = false,
      redDown = false,
      held = false;
    const bar = lessonBar({
      ...ctx,
      group: rig.group,
      back: leave,
      steps: [
        { id: 'up', title: 'هزّة للأعلى', todo: 'أمسك المقبض الدائري في الطرف الأيسر واسحبه للأعلى، ثم أعِده إلى الخط الأحمر الأوسط على الحامل.', target: () => rig.handle },
        { id: 'down', title: 'هزّة للأسفل', todo: 'اسحب المقبض للأسفل، ثم أعِده إلى الخط الأوسط، وراقب انتشار القعر.', target: () => rig.handle },
        {
          id: 'train',
          title: 'هزّ متواصل',
          todo: 'حرّك المقبض للأعلى وللأسفل ذهاباً وإياباً مرتين متتاليتين، ثم أعِده إلى الخط الأوسط، وراقب قطار الموجات.',
          target: () => rig.handle,
        },
        {
          id: 'marker',
          title: 'مراقبة العلامة الحمراء',
          todo: 'راقب حركة العلامة الحمراء بالنسبة إلى خط المرجع الثابت، ثم انقر على العلامة نفسها لتؤكد.',
          target: () => rig.marker,
        },
      ],
    });
    const say = (text) => bar.say(`${rate === 1 ? 'السرعة الحقيقية' : 'إبطاء 0.1×'}.${text}`);
    const enter = () => {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    };
    function guide() {
      if (bar.finished) return say('النقطة الحمراء ما زالت تتحرك للأعلى وللأسفل في مكانها. يمكنك متابعة هزّ الحبل، وانتبه إلى الموجة الراجعة من الطرف المثبّت.');
      if (bar.current === 'up') return say('اسحب المقبض الدائري في الطرف الأيسر للأعلى، ثم أعِده إلى الخط الأحمر الأوسط، وانظر كيف تنتشر القمة نحو اليمين.');
      if (bar.current === 'down') return say('اسحب المقبض هذه المرة للأسفل، ثم أعِده إلى الخط الأوسط، وانظر كيف ينتشر القعر نحو اليمين.');
      if (bar.current === 'train') return say('حرّك المقبض للأعلى وللأسفل ذهاباً وإياباً مرتين متتاليتين، ثم أعِده إلى الخط الأوسط، وانظر إلى قطار الموجات المتناوبة بين قمم وقعور.');
      say('راقب حركة العلامة الحمراء بالنسبة إلى خط المرجع الثابت، ثم انقر عليها لتؤكد.');
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect() {
      near = true;
      bar.near(true);
      ctx.look([-0.18, 0.22, 0], [0, 0.3, 1], ctx.camera.aspect < 1 ? 0.44 : 0.48, leave);
      say('ما زالت هي العلامة الحمراء نفسها على الحبل. قارنها بخط المرجع الثابت، ثم عد إلى المنظر العام وتابع هزّ الحبل.');
    }
    function mark() {
      enter();
      if (!bar.has('train')) return say('أكمل أولاً الهزّ للأعلى وللأسفل بالمقبض؛ النقر على العلامة وحده لا يُحدث موجة.');
      if (!redUp || !redDown) return say('هزّ الحبل للأعلى وللأسفل مرة أخرى، لتمر الموجة بالعلامة الحمراء؛ لاحظ أنها ترتفع فوق موضعها الأصلي ثم تنخفض تحته، ثم أكّد.');
      bar.done('marker');
      guide();
    }
    function setRate(r) {
      rate = r;
      episode = null;
      train = [];
      lastSign = 0;
      guide();
    }
    const desk = draggable(
      rig.group,
      [
        {
          obj: rig.handle,
          anchor: rig.handle,
          plane: 'xy',
          keepOffset: true,
          hint: 'أمسك المقبض الدائري واسحبه للأعلى وللأسفل، ثم أعِده إلى الخط الأحمر الأوسط',
          onStart() {
            enter();
            held = true;
          },
          onDrag(p) {
            model.setHand(clamp((p.y - ROPE_Y) / ROPE_SCALE, -0.18, 0.18));
          },
          onEnd() {
            held = false;
            if (Math.abs(model.target) < 0.04) model.setHand(0);
            if (Math.abs(model.target) > 0.025)
              say('المقبض متوقف في موضعه الحالي. اسحبه إلى الخط الأحمر الأوسط على الحامل لتكمل هذه الهزّة؛ إذا أفلتّه بعيداً عن الخط الأوسط فلن يعود إليه تلقائياً.');
            else guide();
          },
        },
      ],
      { highlight: true, taps: [{ obj: rig.marker, hint: 'أكّد أن العلامة الحمراء تتحرك للأعلى وللأسفل قرب موضعها', onTap: mark }] },
    );
    const pointer = {
      items: desk.items,
      down(ray, e) {
        return near || desk.down(ray, e);
      },
      move(ray) {
        return near || desk.move(ray);
      },
      up() {
        return desk.up();
      },
      dispose() {
        desk.dispose();
      },
    };
    function reset() {
      model.reset();
      episode = null;
      train = [];
      lastSign = 0;
      redUp = redDown = held = false;
      rate = 0.1;
      records.length = 0;
      rows.clear();
      rows.el.hidden = true;
      bar.undo('up', 'down', 'train', 'marker');
      rig.animate();
      leave();
    }
    function readMovement() {
      const y = model.y[0],
        sign = y > 0.06 ? 1 : y < -0.06 ? -1 : 0;
      if (!episode && Math.abs(y) > 0.025) episode = { max: y, min: y };
      if (episode) {
        episode.max = Math.max(episode.max, y);
        episode.min = Math.min(episode.min, y);
        if (Math.abs(y) < 0.015 && Math.abs(model.target) < 0.02) {
          const e = episode;
          episode = null;
          lastSign = 0;
          if (e.max > 0.06) bar.done('up');
          if (e.min < -0.06) bar.done('down');
          if (train.length >= 4 && model.time - train.at(-1).time < 0.16) bar.done('train');
          if (e.max > 0.06 || e.min < -0.06) {
            records.push(e);
            rows?.add([
              String(records.length),
              e.max > 0.06 && e.min < -0.06 ? 'للأعلى وللأسفل ذهاباً وإياباً' : e.max > 0.06 ? 'للأعلى ثم العودة إلى الوسط' : 'للأسفل ثم العودة إلى الوسط',
            ]);
            if (rows) rows.el.hidden = false;
            if (!held) guide();
          }
        }
      }
      if (sign && sign !== lastSign) {
        if (train.length && model.time - train.at(-1).time > 0.16) train = [];
        if (!train.length || train.at(-1).sign !== sign) train.push({ sign, time: model.time });
        if (train.length > 4) train.shift();
        lastSign = sign;
      }
      if (model.y[MARKER_INDEX] > 0.02) redUp = true;
      if (model.y[MARKER_INDEX] < -0.02) redDown = true;
    }
    return {
      group: rig.group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.9, d: 0.23, h: 0.33 },
      view: { elev: 24, azim: -4, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = table(['مرة', 'الحركة الفعلية للمقبض']);
        rows.el.hidden = true;
        ui.data.append(rows.el);
        ui.notes.append(
          note(
            'يحلّ المقبض في الطرف الأيسر محل اليد في إمساك طرف الحبل، ويمكن سحبه للأعلى وللأسفل على امتداد الحامل؛ إذا أفلتّه بعيداً عن الخط الأوسط يبقى عند ارتفاعه، وقرب الخط الأوسط يعود إليه. في كل هزّة يجب أن تعيده بنفسك إلى الخط الأحمر الأوسط. انظر أولاً كيف تنتشر الموجة نحو اليمين، ثم انظر إلى حركة العلامة الحمراء بالنسبة إلى خط المرجع الثابت. الطرف البعيد مثبّت، والموجة الراجعة التي تظهر لاحقاً موجة منعكسة.',
          ),
          buttons([
            { text: 'إبطاء 0.1×', onClick: () => setRate(0.1) },
            { text: 'السرعة الحقيقية', onClick: () => setRate(1) },
            { text: 'الاقتراب من العلامة الحمراء', onClick: inspect },
            { text: 'إعادة كل شيء', onClick: reset },
          ]).el,
          note(
            'الوضع الافتراضي إبطاء 0.1×، أي أن الزمن الفيزيائي يتقدم بعُشر زمن الصورة، وخصائص الحبل لا تتغير. في النموذج طول الحبل 4 م، وقوة الشد \u206616 N\u2069، والكتلة الخطية \u20660.04 kg/m\u2069، وسرعة الموجة \u206620 m/s\u2069؛ ويُستعمل تقريب الميل الصغير، مع الإبقاء على الترهل الساكن والتخامد. الجهاز معروض بمقياس مصغّر، وثخن الحبل والعلامة الحمراء مكبَّران لتسهيل الرصد، فلا يصح تقدير سرعة الموجة الحقيقية من أبعاد الشاشة.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        let remaining = dt * rate;
        while (remaining > 0) {
          const h = Math.min(0.002, remaining);
          remaining -= h;
          model.advance(h);
          readMovement();
        }
        rig.animate();
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
