import { ReflectionTank } from './kit/reflectionTank.js';
import { reflectionRig } from './kit/reflectionRig.js';
import { WATER } from './kit/rippleRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons } from './kit/ui.js';

export default {
  id: 'wavereflection',
  fig: '',
  title: 'رصد انعكاس الأمواج المائية',
  stampText: 'رصد',
  predict: {
    q: 'إذا صادفت موجة مائية مستوية حاجزاً مائلاً، فكيف تنتشر بعد ذلك؟',
    options: ['يتغير اتجاهها، فترتد نحو الجهة الأمامية للحاجز', 'تعبر الحاجز مباشرة', 'تتوقف الموجة كلها عند الحاجز'],
    answer: 0,
  },
  conclusion: {
    page: 75, rect: [63.78, 641.58, 378.7, 683.69],
    quote: 'الشعاع المنعكس والناظم والشعاع الوارد في مستوٍ واحد، والشعاع المنعكس والشعاع الوارد على جانبي الناظم، وزاوية الانعكاس تساوي زاوية الورود.',
    why: 'اتجاه الانتشار عمودي على خط قمة الموجة. والشعاع الوارد والشعاع المنعكس وناظم الحاجز في مستوٍ واحد، والشعاعان الوارد والمنعكس على جانبي الناظم. وتُقاس الزوايا كلها من الناظم. وعند تغيير اتجاه الحاجز يتغير اتجاه انتشار الموجة المنعكسة تبعاً لذلك؛ ويحدث عند طرف الحاجز انعراج أيضاً.',
    src: 'تجارب إضافية · الاهتزازات والأمواج',
  },
  create(ctx) {
    const tank = new ReflectionTank(),
      rig = reflectionRig(tank),
      { group } = rig;
    let on = false,
      settling = false,
      near = false,
      age = 0,
      firstAngle = null,
      point,
      startAngle,
      startBearing,
      ui,
      photos;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'source', title: 'ولّد أمواجاً مائية', todo: 'اضغط المفتاح الأحمر خلف الحوض، وارصد صفيحة الاهتزاز المستقيمة وهي تضرب الماء.', target: () => rig.knob },
        { id: 'first', title: 'انظر إلى الموجة المنعكسة', todo: 'انقر على سطح الماء لتقترب، وتابع القمم التي تبتعد عن الحاجز.' },
        { id: 'turn', title: 'أدِر الحاجز', todo: 'أوقف المنبع، ثم اسحب المقبض الدائري عند طرف الحاجز على امتداد سطح الماء.', target: () => rig.grips[1] },
        { id: 'second', title: 'قارن مرة أخرى', todo: 'شغّل المنبع من جديد، وارصد كيف يتغير اتجاه الانعكاس.' },
      ],
    });
    function guide() {
      if (bar.finished) return bar.say('حُفظ شكلا الموجة. وعند تدوير الحاجز يتغير اتجاه الانعكاس تبعاً لذلك.');
      if (bar.current === 'turn')
        return bar.say(on ? 'اضغط المفتاح الأحمر أولاً لإيقاف الاهتزاز، ثم اسحب المقبض الدائري عند طرف الحاجز لتديره.' : 'اسحب المقبض الدائري عند طرف الحاجز على امتداد سطح الماء، وغيّر اتجاهه تغييراً واضحاً.');
      if (!on) return bar.say('اضغط المفتاح الأحمر خلف الحوض، لتضرب صفيحة الاهتزاز المستقيمة الماء.');
      if (age < 2.5) return bar.say('انظر إلى القمم المستقيمة وهي تصل إلى الحاجز المائل، ثم تنتشر في اتجاه آخر.');
      if (!near) return bar.say('انقر على سطح الماء، لتقترب من الأعلى من الموجة المنعكسة أمام الحاجز.');
      return bar.say('انقر على التموجات المنتشرة نحو اليمين أمام الحاجز، لتترك رصداً.');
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
      ctx.look([0, WATER, -0.005], [0, 1, 0.025], ctx.camera.aspect < 1 ? 0.61 : 0.72, leave);
      guide();
    }
    function toggle() {
      on = !on;
      settling = true;
      if (on) {
        age = 0;
        bar.done('source');
      }
      guide();
    }
    function observe(p) {
      if (!near) return inspect();
      if (!on || age < 2.5 || !['first', 'second'].includes(bar.current)) return guide();
      if (bar.current === 'second' && Math.abs(tank.angle - firstAngle) < (12 * Math.PI) / 180)
        return bar.say('عاد الحاجز إلى اتجاهه الأصلي. أوقف الاهتزاز أولاً، ثم أدِره قليلاً للمقارنة.');
      const normalDistance = -p.x * Math.sin(tank.angle) + p.z * Math.cos(tank.angle);
      if (p.x < 0.035 || normalDistance > -0.018)
        return bar.say('انظر إلى وجه الحاجز المقابل للمنبع، وانقر على التموجات المنتشرة نحو اليمين؛ لا خلف الحاجز.');
      let amplitude = 0;
      for (let j = -3; j <= 3; j++)
        for (let i = -3; i <= 3; i++)
          amplitude = Math.max(amplitude, Math.abs(tank.sample(p.x + i * 0.0025, p.z + j * 0.0025)));
      if (amplitude < 0.05) return bar.say('التموجات هنا ما زالت ضعيفة، فاقترب من الحاجز على امتداد القمم الظاهرة.');
      const figure = document.createElement('figure'),
        caption = document.createElement('figcaption');
      caption.textContent = firstAngle === null ? 'المرة الأولى · اتجاه الحاجز الأصلي' : 'المرة الثانية · بعد تدوير الحاجز نفسه';
      figure.append(rig.snapshot(), caption);
      photos?.append(figure);
      if (firstAngle === null) {
        firstAngle = tank.angle;
        bar.done('first');
      } else bar.done('second');
      guide();
    }
    const pointer = draggable(
      group,
      [
        ...rig.grips.map((obj) => ({
          obj,
          plane: 'xz',
          offset: 0.039,
          hint: 'بعد إيقاف الاهتزاز أدِر الحاجز على امتداد سطح الماء',
          onStart(p) {
            startAngle = tank.angle;
            startBearing = p ? Math.atan2(p.z, p.x) : null;
            if (on) guide();
          },
          onDrag(p) {
            if (on || startBearing === null) return;
            let delta = Math.atan2(p.z, p.x) - startBearing;
            delta = Math.atan2(Math.sin(delta), Math.cos(delta));
            tank.setBoard(clamp(startAngle + delta, (25 * Math.PI) / 180, (65 * Math.PI) / 180));
            rig.layout();
            age = 0;
          },
          onEnd() {
            if (firstAngle !== null && Math.abs(tank.angle - firstAngle) >= (12 * Math.PI) / 180) bar.done('turn');
            guide();
            if (!on && bar.current === 'turn') bar.say('التدوير هذه المرة غير واضح، فأدِره أكثر قليلاً على امتداد سطح الماء.');
          },
        })),
        {
          obj: rig.water,
          plane: 'xz',
          offset: WATER,
          hint: 'اقترب وارصد الموجة المنعكسة',
          onStart(p) {
            point = p?.clone();
          },
          onTap() {
            if (point) observe(point);
          },
        },
      ],
      { highlight: true, taps: [rig.knob, rig.drive].map((obj) => ({ obj, hint: 'شغّل المنبع / أوقفه', onTap: toggle })) },
    );
    function reset() {
      if (near) leave();
      on = settling = false;
      age = 0;
      firstAngle = null;
      tank.setBoard(Math.PI / 4);
      tank.clear();
      rig.layout();
      rig.paintWave();
      rig.normal.visible = false;
      photos?.replaceChildren();
      bar.undo('source', 'first', 'turn', 'second');
      guide();
    }
    return {
      group,
      size: { w: 0.44, d: 0.35, h: 0.05 },
      view: { elev: 58, azim: -6, margin: 1.06, lookY: 0.42 },
      toggles: ['steps'],
      pointer: {
        ...pointer,
        down(ray, e) {
          if (document.body.classList.contains('predicting')) ui?.go(1);
          return pointer.down(ray, e);
        },
      },
      mount(panel) {
        ui = panel;
        bar.attach(panel);
        photos = document.createElement('div');
        panel.data.append(photos);
        panel.notes.append(
          note(
            'يبقى المنبع نفسه على \u20665 Hz\u2069، وسرعة الموجة في النموذج \u20660.16 m/s\u2069، وطول الموجة \u20663.2 cm\u2069. والإضاءة والإظلام يمثلان ارتفاع سطح الماء وانخفاضه، والسعة الشاقولية مكبّرة للتوضيح. والناظم المتقطع عمودي على الحاجز، وتُقاس زاويتا الورود والانعكاس منه. وترصد هذه الصفحة اتجاه القمم، ولا تقيس الزوايا بدقة. أوقف الاهتزاز ثم أدِر الحاجز، ثم شغّل وقارن؛ والنموذج يُبقي الأمواج المتبقية، لكنه لا يحاكي الأمواج التي يثيرها تحريك الحاجز نفسه.',
          ),
          buttons([
            {
              text: 'أظهِر / أخفِ الناظم',
              onClick() {
                rig.normal.visible = !rig.normal.visible;
              },
            },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (!on && !settling) return;
        tank.advance(dt, on);
        rig.paintWave();
        if (!on && !tank.surface.some((h) => Math.abs(h) > 0.002) && !tank.previous.some((h) => Math.abs(h) > 0.002))
          settling = false;
        if (on) {
          const before = age;
          age += dt;
          if (before < 2.5 && age >= 2.5) guide();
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
