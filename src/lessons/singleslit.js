import { singleSlitRig, SINGLE_SLIT_X, SINGLE_SCREEN_X, SINGLE_AXIS } from './kit/singleSlitRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, note, buttons } from './kit/ui.js';
const SCREW_PITCH = 0.5,
  GRIP_RADIUS = 0.0067;
export default {
  id: 'singleslit',
  fig: '',
  title: 'رصد حيود الضوء عبر شق واحد',
  stampText: 'رصد',
  predict: {
    q: 'إذا ضيّقنا تدريجياً شقاً واحداً مضاءً، فهل تضيق المنطقة المضيئة المركزية على الحاجز دائماً؟',
    options: ['تضيق دائماً', 'عندما يصبح ضيقاً بما يكفي تتسع على العكس', 'يتغير اللون فقط'],
    answer: 1,
  },
  conclusion: {
    page: 108, rect: [216.49, 367.19, 537.52, 577.3],
    quote: 'نركّب على حاجز شقاً قابلاً لضبط العرض، ونضع خلفه حاجز استقبال. فإذا أضأنا الشق بضوء متوازٍ وحيد اللون، رأينا أنه عندما يكون الشق عريضاً نسبياً، يعبر الضوء الشق على خط مستقيم، ويُحدث على الحاجز هدباً مضيئاً بعرض الشق تقريباً. لكن عندما نضيّق الشق كثيراً، يزداد عرض الهدب المضيء على العكس، مع أن سطوعه ينقص، وتظهر أيضاً أهداب مضيئة ومظلمة متناوبة. وهذا يدل على أن الضوء لم ينتشر على خط مستقيم، بل التف حول حافتي الشق، فوصل إلى منطقة واسعة. وهذه ظاهرة حيود الضوء.',
    why: 'إذا أبقينا المنبع الضوئي وبعد الحاجز ثابتين، وتابعنا تضييق الشق الضيق، اتسع الهدب المضيء المركزي، ونقص في الوقت نفسه الضوء النافذ الكلي، فقلّ السطوع. والمنطقة المضيئة القريبة للشق العريض تحتفظ تقريباً بعرض الشق الهندسي، فلا يجوز تطبيق علاقة المجال البعيد على كل عروض الشق.',
    src: 'تجارب إضافية · البصريات',
  },
  create(ctx) {
    const rig = singleSlitRig(),
      { group } = rig;
    let ui,
      aim,
      near = '',
      lit = false,
      width = 0.0016,
      from = width,
      age = 0,
      dirty = false,
      body,
      report,
      answer,
      records = [],
      last = '';
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'wide', title: 'ارصد الشق العريض', todo: 'انقر على قاطعة المنبع الضوئي، ثم انقر على الحاجز لتقترب من المنطقة المضيئة للشق العريض.', target: () => aim },
        { id: 'narrow', title: 'ضيّق الشق', todo: 'اسحب العجلة البنية نحو الأعلى، لتضيّق الشق الأصلي، ثم انظر إلى الحاجز الأصلي.', target: () => aim },
        { id: 'narrower', title: 'تابع التضييق', todo: 'ضيّق الشق نفسه مرة أخرى، وقارن عرض الهدب المضيء وسطوعه.', target: () => aim },
        { id: 'compare', title: 'قارن الرصود', todo: 'افتح الدفتر، وقارن التسجيلات المتساوية التعريض.', target: () => aim },
        { id: 'off', title: 'أطفئ الضوء في الختام', todo: 'انقر على قاطعة المنبع الضوئي الأصلية لتطفئه.', target: () => aim },
      ],
    });
    function say(s, obj = null) {
      aim = obj;
      if (last !== s) {
        bar.say(s);
        last = s;
      }
    }
    function enter() {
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
      if (bar.has('compare')) {
        if (lit) return say('اكتملت المقارنة. انقر على قاطعة المنبع الضوئي الأصلية لتطفئه، ويبقى الرصد محفوظاً.', rig.power);
        bar.done('off');
        return say('حُفظت الرصود الثلاثة، وأُطفئ المنبع الضوئي.');
      }
      if (!lit) return say('انقر على القاطعة الصغيرة في قاعدة المنبع الضوئي على اليسار، لتضيء الشق نفسه.', rig.power);
      if (width < 0.00002) return say('الشق مغلق، فالضوء محجوب. اسحب العجلة البنية نحو الأسفل لتفتح الشق من جديد.', rig.screw.grip);
      if (near === 'screen')
        return say('هذا هو الوجه المقابل للضوء من الحاجز نفسه. ارصد عرض المنطقة المضيئة والأهداب المضيئة والمظلمة والسطوع، ثم انقر على سطح الحاجز مرة أخرى لتحفظ.', rig.screen);
      if (bar.has('narrower')) return say('حُفظت الرصود الثلاثة المتساوية التعريض. افتح الدفتر، وقارن المنطقة المضيئة المركزية والسطوع.');
      if (!bar.has('wide'))
        return say(
          width < 0.0012
            ? 'اسحب العجلة نحو الأسفل أولاً لتوسّع الشق، فتحصل على مقارنة الشق العريض (نحو \u20661.2–1.6 mm\u2069).'
            : 'انقر على الحاجز في الطرف الأيمن لتقترب؛ وبعد الرصد انقر مرة أخرى لتحفظ المنطقة المضيئة للشق العريض.',
          width < 0.0012 ? rig.screw.grip : rig.screen,
        );
      if (!bar.has('narrow'))
        return say(
          width > 0.00028
            ? near === 'slit'
              ? 'اسحب العجلة البنية نحو الأعلى على دفعات، حتى نحو \u20660.2 mm\u2069. ثم عُد إلى المنظر الكامل، وانقر على الحاجز لترصد.'
              : 'انقر على العجلة البنية لتقترب، واسحبها نحو الأعلى على دفعات حتى نحو \u20660.2 mm\u2069، ثم عُد إلى المنظر الكامل وانظر إلى الحاجز.'
            : width < 0.00014
              ? 'الشق ضيق جداً، فوسّعه أولاً قليلاً نحو الأسفل حتى نحو \u20660.2 mm\u2069، لتحتفظ بمقارنة وسطى.'
              : near === 'slit'
                ? 'ضُبط الشق الضيق. عُد إلى المنظر الكامل، وانقر على الحاجز الأصلي لتحفظ الشكل.'
                : 'انقر على الحاجز الأصلي لتقترب وتحفظ شكل الشق الضيق.',
          width > 0.00028 || width < 0.00014 ? rig.screw.grip : rig.screen,
        );
      const first = records[1]?.width;
      if (width < 0.000045) return say('الشق ضيق جداً هذه المرة. وسّعه قليلاً نحو الأسفل حتى نحو نصف الشق الضيق السابق، ثم ارصد.', rig.screw.grip);
      return say(
        width > first * 0.65
          ? 'تابع سحب العجلة نحو الأعلى، حتى نحو نصف الشق الضيق السابق (نحو \u20660.1 mm\u2069)، ثم انظر إلى الحاجز الأصلي.'
          : near === 'slit'
            ? 'عُد إلى المنظر الكامل، وانقر على الحاجز الأصلي لتحفظ هذا الشكل الأضيق.'
            : 'انقر على الحاجز الأصلي لتقترب وتحفظ هذا الشكل الأضيق.',
        width > first * 0.65 ? rig.screw.grip : rig.screen,
      );
    }
    function focusSlit() {
      enter();
      near = 'slit';
      bar.near(true);
      ctx.look([SINGLE_SLIT_X, SINGLE_AXIS, 0.04], [-1, 0.3, 0.55], 0.18, leave);
      guide();
    }
    function inspect() {
      enter();
      if (!lit || width < 0.00002) return guide();
      if (near !== 'screen') {
        near = 'screen';
        bar.near(true);
        ctx.look(
          [SINGLE_SCREEN_X - 0.0021, SINGLE_AXIS, 0],
          [-1, 0, 0.025],
          ctx.camera.aspect > 2 ? 0.18 : 0.16,
          leave,
        );
        return guide();
      }
      if (age < 0.2) return say('ضُبطت العجلة للتو، فانتظر حتى يتحدث الشكل ثم سجّل.');
      let id;
      if (!bar.has('wide')) {
        if (width < 0.0012) {
          leave();
          return guide();
        }
        id = 'wide';
      } else if (!bar.has('narrow')) {
        if (width < 0.00014 || width > 0.00028) {
          leave();
          return guide();
        }
        id = 'narrow';
      } else if (!bar.has('narrower')) {
        if (width < 0.000045 || width > records[1].width * 0.65) {
          leave();
          return say('يجب الاحتفاظ بشق أضيق غير معدوم، نحو نصف الشق الضيق السابق. واسحب نحو الأسفل لتفتح الشق من جديد.', rig.screw.grip);
        }
        id = 'narrower';
      } else return guide();
      const canvas = h('canvas', {
        width: 800,
        height: 240,
        'aria-label': `الحاجز الفعلي عند عرض شق \u2066${(width * 1000).toFixed(2)} mm\u2069`,
      });
      canvas.style.width = '100%';
      canvas.style.height = 'auto';
      canvas
        .getContext('2d')
        .drawImage(rig.canvas, 0, 256 * (0.5 - 0.006 / 0.045), 1024, (256 * 0.012) / 0.045, 0, 0, 800, 240);
      records.push({ width, canvas });
      body.append(
        h(
          'div',
          {},
          note(`المرة ${records.length} · عرض الشق \u2066${(width * 1000).toFixed(2)} mm\u2069 · منطقة ارتفاعها \u206612 mm\u2069 في وسط الحاجز · التعريض نفسه`),
          canvas,
        ),
      );
      bar.done(id);
      if (id === 'narrower') report.hidden = false;
      leave();
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.screw.grip,
          plane: 'xy',
          offset: 0.06,
          onStart() {
            enter();
            from = width;
          },
          onDrag(p, start) {
            if (start) {
              width = clamp(from - ((p.y - start.y) * SCREW_PITCH) / (2 * Math.PI * GRIP_RADIUS) / 1000, 0, 0.0016);
              dirty = true;
              age = 0;
              guide();
            }
          },
          onEnd: guide,
          onTap: focusSlit,
        },
      ],
      {
        highlight: true,
        taps: [
          {
            obj: rig.power,
            onTap() {
              enter();
              lit = !lit;
              if (lit) bar.undo('off');
              rig.update(width, lit);
              guide();
            },
          },
          { obj: rig.screen, onTap: inspect },
          {
            obj: rig.holder,
            onTap: focusSlit,
          },
        ],
      },
    );
    function reset() {
      enter();
      if (near) leave();
      lit = false;
      width = 0.0016;
      rig.update(width, lit);
      dirty = false;
      age = 0;
      records = [];
      body.replaceChildren();
      report.hidden = true;
      answer.value = '';
      bar.undo('wide', 'narrow', 'narrower', 'compare', 'off');
      guide();
    }
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 1.02, d: 0.38, h: 0.19 },
      view: { azim: -28, elev: 27, lookY: 0.5, margin: 1.08 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        body = h('div');
        answer = h(
          'select',
          { 'aria-label': 'رصد حيود الشق الواحد' },
          h('option', { value: '' }, 'قارن شكلي الشق الضيق'),
          h('option', { value: 'right' }, 'الشق أضيق، والهدب المضيء المركزي أعرض وأقل سطوعاً'),
          h('option', { value: 'brighter' }, 'الشق أضيق، والهدب المضيء المركزي أعرض وأكثر سطوعاً'),
          h('option', { value: 'thin' }, 'كلما ضاق الشق ضاقت المنطقة المضيئة على الحاجز دائماً'),
        );
        answer.addEventListener('input', () => {
          enter();
          bar.undo('compare', 'off');
          guide();
        });
        report = h(
          'div',
          {},
          answer,
          buttons([
            {
              text: 'تحقق من الرصد',
              onClick() {
                enter();
                if (answer.value !== 'right')
                  return say('انظر إلى التسجيلين الأخيرين المتساويي التعريض: إلى أين يمتد الهدب المضيء المركزي للشق الأضيق؟ وكيف يتغير السطوع؟');
                bar.done('compare');
                guide();
              },
            },
          ]).el,
        );
        report.hidden = true;
        ui.data.append(body, report);
        ui.notes.append(
          note(
            'بعد إشعال الضوء انقر على الحاجز الأصلي لتقترب، ثم انقر مرة أخرى لتترك تسجيلاً. وعُد إلى المنظر الكامل، واسحب العجلة البنية نحو الأعلى لتضيّق الشق، ونحو الأسفل لتوسّعه؛ ويمكن السحب على عدة دفعات. ويمكن النقر على العجلة البنية والجلبة الصغيرة للاقتراب، وهي رأس ميكرومتر أصلي بخطوة نصف مليمتر. وعند إغلاق الشق يظلم الحاجز، وتكفي إعادة فتح الشق.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
          note(
            'طول موجة الضوء الأحمر \u2066650 nm\u2069، والمسافة من الشق إلى الحاجز \u206655 cm\u2069؛ ويمكن ضبط العرض باستمرار بين \u20660–1.6 mm\u2069. والحافة الثابتة لا تتحرك، والحافة الأخرى تتحرك مع اللولب، لذا ينزاح مركز الشق قليلاً. والحاجز معتم، فلا تظهر الأهداب إلا على وجهه المقابل للضوء.',
          ),
          note(
            'يُحسب الشكل بتكامل الحقل العددي لفرينل عبر فتحة مستطيلة، ويحتفظ بالتغير المستمر من المجال القريب للشق العريض إلى المجال البعيد للشق الضيق؛ وهو ليس صورة جاهزة، ولا تُوحَّد فيه القمة في كل مرة. ونعتمد منحني تعريض/عرض ثابتاً، والصور للمقارنة النوعية فقط، فلا تعدّ بكسلات العرض مقياساً للإضاءة. ونهمل الاستقطاب وسماكة الحافة وعدم تجانس المنبع الحقيقي.',
          ),
          note(
            'التعريف الرياضي والتحقق العددي: <a href="https://dlmf.nist.gov/7.2#iii" target="_blank">تكاملات فرينل في NIST DLMF</a>؛ ولا يُستعمل sinc المجال البعيد بديلاً عن المجال القريب للشق العريض.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        age += dt;
        if (dirty) {
          rig.update(width, lit);
          dirty = false;
        }
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
