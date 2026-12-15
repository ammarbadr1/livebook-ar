import { SoapFilm } from './kit/soapFilm.js';
import { soapFilmRig, FILM_Y, RING_X, NEEDLE_HOME } from './kit/soapFilmRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons } from './kit/ui.js';
export default {
  id: 'surfacetension',
  fig: '',
  title: 'رصد غشاء الصابون والخيط القطني',
  stampText: 'رصد',
  predict: {
    q: 'إذا ثقبنا الغشاء في أحد جانبي الخيط القطني المرتخي، فكيف يتغير الخيط؟',
    options: ['يشدّه الغشاء المتبقي نحو الجانب الذي فيه غشاء', 'يُشدّ نحو الجانب الذي انثقب غشاؤه', 'يتعادل الجانبان، فيبقى على شكله'],
    answer: 0,
  },
  conclusion: {
    page: 41, rect: [64.22, 56.12, 384.74, 119.23],
    quote: 'تدل نتيجة الرصد على أنه بعد ثقب الغشاء في أحد جانبي الخيط القطني بإبرة ساخنة، ينكمش غشاء الصابون في الجانب الآخر فوراً فيشدّ الخيط المرتخي، وينكمش دائماً نحو جانب غشاء الصابون؛ فلسطح السائل ميل إلى الانكماش.',
    why: 'عندما يكون الغشاء كاملاً تتعادل قوتا الشد على جانبي الخيط. وبعد ثقب أحد الجانبين، يشدّ الغشاء المتبقي الخيط نحوه؛ وبعد ثقب داخل الحلقة، ينكمش الغشاء الخارجي ويفتح الحلقة، فتقترب من الشكل الدائري. واتساع الحلقة ونقص مساحة الغشاء الخارجي عملية واحدة.',
    src: 'تجارب إضافية · الحرارة والجزيئات',
  },
  create(ctx) {
    const models = [new SoapFilm(), new SoapFilm({ loop: true })],
      rig = soapFilmRig(models),
      { group } = rig;
    let ui,
      near = false,
      active = -1,
      dip = null,
      drawAge = 0;
    const moving = [false, false],
      observed = [false, false];
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        {
          id: 'span',
          title: 'اثقب جانباً',
          todo: 'اسحب مقبض الإبرة الساخنة، وانقل رأسها إلى أحد جانبي الخيط في الحلقة اليسرى، وأفلت لتثقب الغشاء.',
          target: () => rig.handle,
        },
        {
          id: 'pull',
          title: 'ارصد جهة الشد',
          todo: 'انتظر حتى يشتد الخيط، وانقر على الحلقة اليسرى لترصد نحو أي جانب ينحني.',
          target: () => rig.rings[0].rim,
        },
        {
          id: 'loop',
          title: 'اثقب داخل الحلقة',
          todo: 'اسحب الإبرة نفسها، وانقل رأسها إلى داخل حلقة الخيط الصغيرة في الحلقة اليمنى، وأفلت.',
          target: () => rig.handle,
        },
        {
          id: 'round',
          title: 'ارصد انفتاح الحلقة',
          todo: 'انتظر حتى تنفتح الحلقة، وانقر على الحلقة اليمنى لترصد الثقب الدائري والغشاء المتبقي.',
          target: () => rig.rings[1].rim,
        },
      ],
    });
    function valid(i) {
      const m = models[i];
      return i === 0 ? m.a !== m.b : !m.a && m.b;
    }
    function guide() {
      if (bar.finished) return bar.say('يُشدّ الخيط نحو الغشاء المتبقي؛ وعندما يتسع الثقب الدائري، تنقص مساحة الغشاء الخارجي.');
      const i = bar.current === 'span' || bar.current === 'pull' ? 0 : 1,
        m = models[i];
      if ((!m.a && !m.b) || (i === 1 && !m.b))
        return bar.say('غشاء هذه الحلقة لم يعد صالحاً لهذه المقارنة. افتح الشرح المساعد، وانقر «أعِد كل شيء» لتجهّز من جديد.');
      if (valid(i) && moving[i]) return bar.say('انظر كيف يشدّ الغشاء المتبقي الخيط الأصلي، وانتظر قليلاً حتى يستقر، ثم انقر على هذه الحلقة لترصد.');
      if (near && (bar.current === 'span' || bar.current === 'loop'))
        return bar.say('انظر أولاً إلى الخيط المرتخي. انقر «عُد إلى المنظر الكامل»، ثم اسحب الإبرة الساخنة لتثقب الغشاء.');
      if (bar.current === 'span') return bar.say('اسحب مقبض الإبرة الساخنة، ووجّه رأسها إلى أحد جانبي الخيط في الحلقة اليسرى، وأفلت لتثقب الغشاء.');
      if (bar.current === 'pull') return bar.say('انقر على الحلقة اليسرى لترصد: ينحني الخيط نحو الجانب الذي ما زال فيه غشاء أزرق فاتح.');
      if (bar.current === 'loop') return bar.say('اسحب الإبرة الساخنة نفسها، ووجّه رأسها إلى داخل الحلقة الصغيرة في الحلقة اليمنى، وأفلت.');
      return bar.say('انقر على الحلقة اليمنى لترصد: تحيط الحلقة بثقب دائري، والغشاء في الخارج ما زال موجوداً.');
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function inspect(i) {
      near = true;
      bar.near(true);
      ctx.look([RING_X[i], FILM_Y, 0], [0.1, 1, 0.5], ctx.camera.aspect < 1 ? 0.32 : 0.42, leave);
      guide();
    }
    function observe(i) {
      if (!valid(i)) {
        if (!near) inspect(i);
        return guide();
      }
      if (moving[i]) {
        if (!near) inspect(i);
        return guide();
      }
      observed[i] = true;
      if (i === 0) {
        bar.done('span');
        bar.done('pull');
        if (valid(1)) bar.done('loop');
        if (observed[1] && valid(1)) bar.done('round');
      } else if (bar.has('pull')) {
        bar.done('loop');
        bar.done('round');
      }
      if (near) leave();
      guide();
    }
    function puncture() {
      const i = active;
      if (i < 0) return;
      const m = models[i],
        region = m.regionAt(rig.needle.position.x - RING_X[i], -rig.needle.position.z);
      if (region === 'thread') return bar.say('لمس رأس الإبرة الخيط. انقل الإبرة إلى الغشاء بجانبه، ثم أفلت.');
      if (!region) return bar.say('لم يقع رأس الإبرة داخل الغشاء. وجّهه إلى الغشاء داخل الحلقة، ثم أفلت.');
      if (!m.puncture(region)) return bar.say('لم يعد هنا غشاء. حرّك رأس الإبرة لتتفقد الغشاء المتبقي، أو أعِد في الشرح المساعد.');
      moving[i] = true;
      observed[i] = false;
      rig.rings[i].draw();
      if (valid(i)) {
        if (i === 0) bar.done('span');
        else if (bar.has('pull')) bar.done('loop');
      }
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.handle,
          plane: 'xz',
          offset: NEEDLE_HOME[1] + 0.077,
          keepOffset: true,
          hint: 'حرّك رأس الإبرة، وأفلت لتثقب الغشاء',
          onStart() {
            dip = null;
            rig.needle.position.y = NEEDLE_HOME[1];
          },
          onDrag(p) {
            rig.needle.position.x = clamp(p.x, -0.21, 0.25);
            rig.needle.position.z = clamp(p.z, -0.095, 0.16);
          },
          onEnd() {
            const x = rig.needle.position.x,
              z = rig.needle.position.z;
            active = RING_X.findIndex((cx) => Math.hypot(x - cx, z) < 0.072);
            if (active < 0) return bar.say('رأس الإبرة غير موجّه إلى الحلقة المعدنية. انقله إلى داخل الحلقة ثم أفلت.');
            dip = { age: 0, hit: false };
          },
        },
        ...rig.rings.map((r, i) => ({ obj: r.pick, onTap: () => observe(i), hint: 'ارصد الخيط الأصلي والغشاء المتبقي' })),
      ],
      { highlight: true },
    );
    function reset() {
      if (near) leave();
      models.forEach((m) => m.reset());
      moving.fill(false);
      observed.fill(false);
      active = -1;
      dip = null;
      rig.needle.position.set(...NEEDLE_HOME);
      rig.draw();
      bar.undo('span', 'pull', 'loop', 'round');
      guide();
    }
    return {
      group,
      size: { w: 0.5, d: 0.34, h: 0.2 },
      view: { elev: 55, azim: 0, margin: 1.08 },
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
            'غُمست الحلقتان في محلول الصابون ونُصبتا، والخيط ما زال مرتخياً؛ والإبرة الساخنة جاهزة. اسحب المقبض لتحرّك رأس الإبرة، وعند الإفلات ينزل الرأس ويثقب الغشاء. ويمكن ثقب أي جانب في الحلقة اليسرى، أما في اليمنى فيجب ثقب داخل الحلقة الصغيرة. والثقب الخاطئ يُبقي النتيجة الحقيقية، ولا يُستبدل الغشاء تلقائياً.',
          ),
          buttons([
            { text: 'اقترب من الحلقة اليسرى', onClick: () => inspect(0) },
            { text: 'اقترب من الحلقة اليمنى', onClick: () => inspect(1) },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
          note(
            'ترصد هذه الصفحة القوى والتشوه في المستوي، باعتماد خيط قطني فوق مخمّد وغير قابل للتمدد تقريباً؛ ولا تحاكي انتقال حرارة الإبرة، ولا الارتداد السريع لحافة الغشاء المنثقب، ولا تصريف السائل. واللون الأزرق الفاتح للمساعدة على تمييز الغشاء، وليس قراءة للسماكة أو درجة الحرارة. ومدة التشوه ليست قيمة مقيسة. و«أعِد كل شيء» تعيد الجهاز الأصلي المجهّز.',
          ),
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (dip) {
          dip.age += dt;
          const t = dip.age;
          rig.needle.position.y =
            NEEDLE_HOME[1] - (NEEDLE_HOME[1] - FILM_Y) * Math.max(0, 1 - Math.abs(t - 0.18) / 0.18);
          if (t >= 0.18 && !dip.hit) {
            dip.hit = true;
            puncture();
          }
          if (t >= 0.36) {
            dip = null;
            rig.needle.position.y = NEEDLE_HOME[1];
          }
        }
        let changed = false;
        models.forEach((m, i) => {
          if (!moving[i]) return;
          m.advance(dt);
          changed = true;
          if (m.time > 0.5 && Math.max(...m.rates(m.points).v.map((v) => Math.hypot(...v))) < 0.0003) {
            moving[i] = false;
            guide();
          }
        });
        drawAge += dt;
        if (changed && drawAge > 0.035) {
          rig.draw();
          drawAge = 0;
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
