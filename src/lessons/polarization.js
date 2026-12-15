import { PolarizationBench, POLAR } from './kit/polarization.js';
import { polarizationRig, PZ, QZ } from './kit/polarizationRig.js';
import { draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons } from './kit/ui.js';
export default {
  id: 'polarization',
  fig: '',
  title: 'رصد استقطاب الضوء',
  stampText: 'رصد',
  predict: {
    q: 'هل يكون تغيّر الإضاءة واحداً عند تدوير صفيحة استقطاب واحدة، وعند تدوير الصفيحة الثانية من صفيحتين؟',
    options: ['لا، ففي الصفيحتين تتغير مع اتجاههما النسبي', 'نعم، ففي الحالتين يتناوب السطوع والخفوت', 'لا تتغير الإضاءة في الحالتين'],
    answer: 0,
  },
  conclusion: {
    page: 114, rect: [216.48, 138.42, 537.49, 329.19],
    quote: 'عندما يعبر الضوء الطبيعي صفيحة الاستقطاب P، لا يعبرها بسهولة إلا الضوء الذي يكون اتجاه اهتزازه موافقاً لاتجاه النفاذ في الصفيحة. أي أن الضوء العابر لـ P يهتز في المستوي العمودي على جهة الانتشار باتجاه محدد. ويُسمّى هذا الضوء ضوءاً مستقطباً. وعندما يسقط الضوء المستقطب العابر لـ P على الصفيحة Q، فإذا كان اتجاها النفاذ في الصفيحتين متوازيين، كان اتجاه اهتزاز الضوء المستقطب موافقاً لاتجاه نفاذ Q، فيعبرها؛ وإذا كانا متعامدين، كان اتجاه اهتزاز الضوء المستقطب عمودياً على اتجاه نفاذ Q، فلا يعبرها.',
    why: 'عند تدوير صفيحة واحدة لا تتغير شدة الضوء النافذ مع الاتجاه؛ وفي صفيحتين يكون الضوء أسطع عندما يتوازى اتجاها النفاذ، وأخفت ما يكون عندما يتعامدان. والإضاءة هنا تتعلق بالاتجاه النسبي للصفيحتين، لا بالاتجاه المطلق لإحداهما على الطاولة.',
    src: 'تجارب إضافية · البصريات',
  },
  create(ctx) {
    const model = new PolarizationBench(),
      rig = polarizationRig(model),
      { group } = rig;
    let ui,
      near = false,
      singleMin = 0,
      singleMax = 0,
      seenBright = false,
      darkAngle = 0,
      dragAngle = 0,
      dragStart = 0;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        {
          id: 'single',
          title: 'أدِر صفيحة واحدة',
          todo: 'اسحب المقبض البني على امتداد إطار P الدائري، وأدِره نحو ربع دورة، ثم انقر على الحاجز في الخلف لترصد.',
          target: () => rig.p.handle,
        },
        {
          id: 'dark',
          title: 'أضف صفيحة ثانية',
          todo: 'اسحب قاعدة Q على امتداد المجرى إلى مسار الضوء، وأدِر Q، من السطوع حتى أخفت إضاءة، ثم انقر على الحاجز.',
          target: () => (model.qx > 0.005 ? rig.q.base : rig.q.handle),
        },
        {
          id: 'bright',
          title: 'أدِرها حتى تعود ساطعة',
          todo: 'تابع تدوير الصفيحة Q نفسها، ليعود سطوع البقعة الضوئية، ثم انقر على الحاجز.',
          target: () => rig.q.handle,
        },
      ],
    });
    const inserted = () => model.qx <= 0.005;
    function guide() {
      if (bar.finished)
        return bar.say('عند تدوير صفيحة واحدة لا تتغير الإضاءة؛ وعند تغيير الاتجاه النسبي للصفيحتين يزداد الضوء النافذ سطوعاً أو خفوتاً. ويمكنك متابعة التحريك والتدوير للمقارنة.');
      if (bar.current === 'single')
        return bar.say(
          model.qx < 0.085
            ? 'اسحب قاعدة Q أولاً عائداً إلى الطرف الأيمن، ولا تُبقِ في مسار الضوء إلا P.'
            : singleMax - singleMin < Math.PI / 2 - 0.08
              ? 'اسحب المقبض البني على امتداد إطار P الدائري، وأدِره نحو ربع دورة؛ ثم انقر على الحاجز في الخلف.'
              : 'دارت P إلى اتجاه مختلف. انظر إلى البقعة الضوئية في الخلف، وانقر على الحاجز لتتأكد أن الإضاءة لم تتغير.',
        );
      if (!inserted()) return bar.say('اسحب قاعدة Q على امتداد المجرى إلى الطرف الأيسر، لتحاذي P.');
      if (bar.current === 'dark')
        return bar.say(
          seenBright
            ? 'أدِر المقبض البني على امتداد إطار Q الدائري، حتى تجد أخفت موضع، ثم انقر على الحاجز في الخلف.'
            : 'أدِر Q أولاً، لتسطع البقعة الضوئية؛ ثم تابع حتى أخفت موضع، وانقر على الحاجز.',
        );
      return bar.say('تابع تدوير Q على امتداد الإطار الدائري، لتعود البقعة الأصلية ساطعة، ثم انقر على الحاجز.');
    }
    function changed() {
      rig.draw();
      if (model.qx >= 0.085) {
        singleMin = Math.min(singleMin, model.p);
        singleMax = Math.max(singleMax, model.p);
      } else singleMin = singleMax = model.p;
      if (bar.has('single') && inserted() && model.mean() > 0.44) seenBright = true;
      guide();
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
      ctx.look([0.025, 0.115, -0.015], [0.35, 0.42, 1], ctx.camera.aspect < 1 ? 0.51 : 0.65, leave);
      guide();
    }
    function observe() {
      const power = model.mean();
      if (bar.current === 'single') {
        if (model.qx < 0.085 || singleMax - singleMin < Math.PI / 2 - 0.08) return guide();
        bar.done('single');
      } else if (bar.current === 'dark') {
        if (!inserted()) return guide();
        if (!seenBright || power > 0.015) return bar.say('انظر أولاً إلى بقعة ضوئية ساطعة، ثم أدِر Q لتجد أخفت موضع؛ وأبقِ القاعدة في الطرف الأيسر.');
        darkAngle = model.q;
        bar.done('dark');
      } else if (bar.current === 'bright') {
        if (!inserted()) return guide();
        if (power < 0.44 || Math.abs(model.q - darkAngle) < 0.5)
          return bar.say('تابع تدوير Q، حتى تجد بقعة ساطعة؛ ولا تُبعد Q بدلاً من تدويرها.');
        bar.done('bright');
      }
      guide();
    }
    const rotation = (which, z) => ({
      obj: rig[which].handle,
      plane: 'xy',
      offset: z + 0.006,
      hint: `اسحب على امتداد الإطار الدائري: ${which.toUpperCase()}`,
      onStart(p) {
        dragAngle = Math.atan2(p.y - POLAR.height, p.x - (which === 'q' ? model.qx : 0));
        dragStart = model[which];
      },
      onDrag(p) {
        const a = Math.atan2(p.y - POLAR.height, p.x - (which === 'q' ? model.qx : 0));
        const d = Math.atan2(Math.sin(a - dragAngle), Math.cos(a - dragAngle));
        model.setAngle(which, dragStart + d);
        dragStart = model[which];
        dragAngle = a;
        changed();
      },
    });
    const pointer = draggable(
      group,
      [
        rotation('p', PZ),
        rotation('q', QZ),
        {
          obj: rig.q.base,
          plane: 'xz',
          offset: 0.012,
          keepOffset: true,
          hint: 'حرّك الصفيحة الثانية Q على امتداد المجرى',
          onDrag(p) {
            model.moveQ(p.x);
            changed();
          },
          onEnd() {
            if (model.qx < 0.008) model.moveQ(0);
            if (model.qx > POLAR.park - 0.008) model.moveQ(POLAR.park);
            changed();
          },
        },
        { obj: rig.screen, onTap: observe, hint: 'ارصد الحاجز الأصلي، وتأكد من الإضاءة' },
      ],
      { highlight: true },
    );
    function reset() {
      if (near) leave();
      model.reset();
      singleMin = singleMax = darkAngle = 0;
      seenBright = false;
      bar.undo('single', 'dark', 'bright');
      changed();
    }
    return {
      group,
      size: { w: 0.39, d: 0.47, h: 0.23 },
      view: { elev: 34, azim: 30, margin: 1.08 },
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
        panel.notes.append(
          note(
            'تبقى P في مسار الضوء. والمقبض البني يدير صفيحة الاستقطاب على امتداد الإطار الدائري؛ وقاعدة Q تنزلق على امتداد المجرى، فتدخل الصفيحة نفسها مسار الضوء أو تخرج منه. والعلامتان القصيرتان على الإطار تبيّنان اتجاه النفاذ، ولا يوجد في الصفيحة الرقيقة شق. وبعد الرصد انقر على الحاجز الأصلي لتترك سجلاً.',
          ),
          buttons([
            { text: 'اقترب من الأدوات الأصلية', onClick: inspect },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'المنبع الضوئي ضوء طبيعي مسدَّد، والحاجز يستقبل الضوء النافذ. ونحسب بصفائح استقطاب خطية مثالية، دون حيود الحواف أو أثر الورود المائل؛ وإطار الصفيحة يحجب الضوء. وفي الموضع الخافت يبقى ضوء المحيط، لذا لا تصبح الشاشة سوداء تماماً. وتدوير نحو ربع دورة شرط عملي لمقارنة الصفيحة الواحدة، وليس عتبة لحدوث الاستقطاب.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
