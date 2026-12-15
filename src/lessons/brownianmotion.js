import { microscopeRig, SLIDE_START, STAGE, SCREEN } from './kit/microscopeRig.js';
import { advanceParticle, makeParticles, meanSquareStep } from './kit/brownianSample.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons, table, chart } from './kit/ui.js';

const COVER = [-0.082, 0.01, 0.092],
  STEPS = 6;
export default {
  id: 'brownianmotion',
  fig: '',
  title: 'رصد حركة حبيبات الفحم بالمجهر',
  stampText: 'رصد',
  predict: {
    q: 'تحت مجهر كبير التكبير، ما النقاط الداكنة التي تهتز باستمرار في الحبر المخفف؟',
    options: ['حبيبات فحم صغيرة معلّقة', 'جزيئات ماء منفردة', 'فقاعات يولّدها جريان الماء'],
    answer: 0,
  },
  conclusion: {
    crops: [
      { page: 7, rect: [63.78, 730.29, 378.7, 772.41] },
      { page: 8, rect: [56.66, 598.11, 199.66, 723.19] },
    ],
    quote: 'من نتيجة التجربة نرى أن حركة حبيبات الفحم الصغيرة عشوائية، وكلما ارتفعت درجة الحرارة كانت حركتها أوضح. … والحركة العشوائية للحبيبات المعلّقة ليست حركة الجزيئات نفسها، لكن هذه الظاهرة تعكس بشكل غير مباشر عشوائية حركة جزيئات السائل.',
    why: 'جزيئات ماء كثيرة تصطدم باستمرار بحبيبة الفحم من كل الجهات. وبعد تغيير درجة الحرارة يجب مقارنة انتقالات عدة للحبيبة نفسها في فترات زمنية متساوية. فالانتقال الواحد، بل حتى مجموعة صغيرة من التسجيلات، قد يبتعد عن الاتجاه العام. والقطع بين نقاط التسجيل تصل مواضع العيّنات فقط.',
    src: 'تجارب إضافية · الحرارة والجزيئات',
  },
  create(ctx) {
    const rig = microscopeRig(),
      { group } = rig;
    let particles,
      selected,
      covered,
      mounted,
      near,
      temp,
      setpoint,
      mag,
      focus,
      capture,
      elapsed,
      points,
      ui,
      rows,
      traces,
      aim,
      base,
      point,
      fieldClock = 0;
    let center = { x: 0, y: 0 },
      panStart;
    const results = new Map();
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'slide', title: 'جهّز العيّنة', todo: 'غطِّ قطرة الحبر المخففة، وانقل الشريحة إلى تحت العدسة الشيئية مباشرة.', target: () => aim },
        {
          id: 'track',
          title: 'تتبّع حبيبة فحم',
          todo: 'اضبط البؤرة، واختر حبيبة فحم على الشاشة، وسجّل موضعها كل ثانية.',
          target: () => aim,
        },
        {
          id: 'temp',
          title: 'غيّر حرارة الماء',
          todo: 'غيّر درجة الحرارة، وتتبّع الحبيبة نفسها، وقارن بالتسجيل المتساوي الفترات في حرارة الغرفة.',
          target: () => aim,
        },
      ],
    });
    const sharp = () => Math.abs(focus) < (mag === 400 ? 0.2 : 0.115);
    const stable = () => Math.abs(temp - setpoint) < 0.15;
    function say(s, obj) {
      aim = near ? null : obj;
      bar.say(s);
    }
    function guide() {
      if (!covered) return say('على الشريحة قطرة حبر مخففة. اسحب الساترة المربعة الصغيرة المجاورة إلى قطرة الحبر.', rig.cover);
      if (!mounted) return say('أمسك الشريحة المغطاة، واسحبها إلى المنصة، لتقابل قطرة الحبر العدسة الشيئية.', rig.slide);
      if (capture)
        return say('تُتبّع الآن حبيبة الفحم داخل الدائرة، وتُترك نقطة كل ثانية. سُجّل حتى الآن ' + (points.length - 1) + ' / ' + STEPS + ' مقاطع.');
      if (!sharp())
        return say(
          near
            ? 'الصورة غير واضحة. عُد إلى المنظر الكامل، واسحب عجلة البؤرة على جانب حامل المجهر للأعلى وللأسفل، حتى تتضح حواف النقاط الداكنة.'
            : 'اسحب عجلة البؤرة على جانب حامل المجهر للأعلى وللأسفل، وراقب الشاشة، حتى تتضح النقاط الداكنة.',
          rig.focus,
        );
      if (!stable()) return say('انظر إلى درجة الحرارة على الشاشة، وانتظر حتى تستقر حرارة الماء، ثم سجّل الحبيبة نفسها.');
      if (results.has(setpoint) && !bar.finished)
        return say(
          near
            ? 'بقيت المجموعة الأولى في الدفتر. عُد إلى المنظر الكامل، واضبط زر التحكم بالحرارة بجانب المنصة.'
            : 'اضبط زر التحكم بالحرارة أمام المنصة لتغيّر حرارة الماء، وأبقِ الحبيبة نفسها وفترة العيّنات نفسها.',
          rig.dial,
        );
      if (bar.finished) return say('سُجّل التسجيلان المتساويا الفترات في درجتي الحرارة. افتح الدفتر وقارن متوسط مربع الانتقال، ويمكنك أيضاً اختيار الحبيبة الأصلية وأخذ العيّنات من جديد.');
      if (!near)
        return say('انقر على الشاشة لتقترب، ' + (selected ? 'ثم انقر على حبيبة الفحم نفسها داخل الدائرة.' : 'واختر حبيبة فحم داكنة لتتبّعها.'), rig.screen);
      return say(
        selected
          ? 'انقر على الحبيبة الأصلية داخل الدائرة، لتسجّل مجموعة ثانية من المواضع بالفترة نفسها.'
          : 'انقر على حبيبة فحم داكنة واضحة. وستصل قطع قصيرة المواضع المسجلة كل ثانية.',
      );
    }
    function draw() {
      rig.field({
        particles,
        selected,
        points,
        focusError: focus,
        magnification: mag,
        temperature: temp,
        mounted,
        elapsed: capture ? elapsed : null,
        center,
      });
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
      ctx.look([SCREEN.x, SCREEN.y, SCREEN.z], [0, 0.01, 1], ctx.camera.aspect < 1 ? 0.34 : 0.28, leave);
      guide();
    }
    function record(p) {
      if (!mounted) return guide();
      if (!near) {
        inspect();
        return;
      }
      if (capture || !stable() || !sharp()) return guide();
      const u = (p.x - SCREEN.x) / SCREEN.w + 0.5,
        v = 0.5 - (p.y - SCREEN.y) / SCREEN.h;
      if (v < 0 || v >= 446 / 504) return guide();
      const span = mag === 400 ? 60 : 24,
        x = center.x + (u - 0.5) * span,
        y = center.y + ((223 - v * 504) * span) / 640;
      const candidates = selected ? [selected] : particles;
      const best = candidates.reduce((best, q) =>
        Math.hypot(q.x - x, q.y - y) < Math.hypot(best.x - x, best.y - y) ? q : best,
      );
      if (Math.hypot(best.x - x, best.y - y) > Math.max(best.radius * 1.6, span * 0.024))
        return say(
          selected
            ? 'صوّب نحو النقطة الداكنة الأصلية داخل الدائرة. وإذا خرجت من الصورة، يمكنك العودة إلى المنظر الكامل وسحب الشريحة قليلاً لتحريك حقل الرؤية.'
            : 'انقر على مركز حبيبة الفحم؛ فلا توجد نقطة داكنة يمكن تتبّعها في الماء الفارغ.',
        );
      selected = best;
      elapsed = 0;
      points = [{ x: best.x, y: best.y }];
      capture = true;
      guide();
      draw();
    }
    function reset() {
      if (near) leave();
      covered = mounted = near = capture = false;
      particles = makeParticles();
      selected = null;
      temp = setpoint = 20;
      mag = 400;
      focus = -0.78;
      elapsed = 0;
      points = [];
      center = { x: 0, y: 0 };
      results.clear();
      group.add(rig.cover);
      rig.cover.position.fromArray(COVER);
      rig.slide.position.fromArray(SLIDE_START);
      rig.turret.rotation.y = 0;
      rig.dial.rotation.y = 0;
      rig.drop.scale.set(1, 0.16, 1);
      rows?.clear();
      if (traces) {
        traces.series.length = 0;
        traces.el.hidden = true;
      }
      rig.turret.position.y = 0.158 + focus * 0.003;
      bar.undo('slide', 'track', 'temp');
      guide();
      draw();
    }
    function sample(dt) {
      while (dt > 1e-8) {
        const interval = capture ? Math.min(dt, points.length - elapsed) : dt;
        for (const q of particles) advanceParticle(q, temp, interval);
        dt -= interval;
        if (!capture) continue;
        elapsed += interval;
        if (elapsed + 1e-8 >= points.length) {
          points.push({ x: selected.x, y: selected.y });
          if (points.length === STEPS + 1) {
            capture = false;
            const value = meanSquareStep(points);
            results.set(setpoint, value);
            const relative = points.map((p) => [p.x - points[0].x, p.y - points[0].y]);
            traces.series.push({ points: relative, dots: true, color: setpoint === 20 ? '#367584' : '#ae5c37' });
            const aspect = (680 - 74 - 22) / (340 - 26 - 56);
            const range = Math.ceil(
              Math.max(
                2,
                ...traces.series.flatMap((s) => s.points.map(([x, y]) => Math.max(Math.abs(x) / aspect, Math.abs(y)))),
              ),
            );
            traces.y.min = -range;
            traces.y.max = range;
            traces.x.min = -range * aspect;
            traces.x.max = range * aspect;
            traces.draw();
            traces.el.hidden = false;
            rows.add([setpoint + ' °C', 'كل \u20661 s\u2069، ' + STEPS + ' مقاطع', value.toFixed(2)]);
            bar.done('track');
            if (results.size === 2) bar.done('temp');
          }
          guide();
        }
      }
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.cover,
          plane: 'xz',
          offset: 0.011,
          enabled: () => !covered,
          hint: 'انقل الساترة المربعة إلى قطرة الحبر',
          onDrag(p) {
            rig.cover.position.set(p.x, 0.014, p.z);
          },
          onEnd(moved) {
            if (
              moved &&
              Math.hypot(rig.cover.position.x - SLIDE_START[0], rig.cover.position.z - SLIDE_START[2]) < 0.019
            ) {
              covered = true;
              rig.slide.add(rig.cover);
              rig.cover.position.set(0, 0.0023, 0);
              rig.drop.scale.set(1.25, 0.07, 1.25);
            } else rig.cover.position.fromArray(COVER);
            guide();
          },
        },
        {
          obj: rig.slide,
          plane: 'xy',
          offset: STAGE[2],
          enabled: () => covered && !near && !capture,
          hint: 'حرّك الشريحة لتقابل العيّنة العدسة الشيئية',
          onStart() {
            panStart = { ...center };
          },
          onDrag(p, start) {
            if (!start) return;
            if (mounted) {
              center.x = clamp(panStart.x - (p.x - start.x) * 450, -38, 38);
              center.y = clamp(panStart.y - (p.y - start.y) * 450, -38, 38);
              draw();
            } else {
              const t = clamp((p.y - SLIDE_START[1]) / (STAGE[1] - SLIDE_START[1]), 0, 1);
              rig.slide.position.set(p.x, Math.max(0.01, p.y), SLIDE_START[2] + (STAGE[2] - SLIDE_START[2]) * t);
            }
          },
          onEnd(moved) {
            if (!mounted) {
              if (moved && Math.hypot(rig.slide.position.x - STAGE[0], rig.slide.position.y - STAGE[1]) < 0.043) {
                rig.slide.position.fromArray(STAGE);
                mounted = true;
                bar.done('slide');
              } else rig.slide.position.fromArray(SLIDE_START);
            }
            guide();
            draw();
          },
        },
        {
          obj: rig.focus,
          plane: 'xy',
          offset: -0.05,
          enabled: () => mounted && !capture,
          hint: 'اسحب عجلة البؤرة للأعلى وللأسفل، وراقب حواف النقاط الداكنة',
          onStart() {
            base = focus;
          },
          onDrag(p, start) {
            if (start) {
              focus = clamp(base + (p.y - start.y) * 21, -1.6, 1.6);
              rig.turret.position.y = 0.158 + focus * 0.003;
              draw();
              guide();
            }
          },
        },
        {
          obj: rig.screen,
          plane: 'xy',
          offset: SCREEN.z,
          hint: 'اقترب من الشاشة واختر حبيبة فحم',
          onStart(p) {
            point = p?.clone();
          },
          onTap() {
            if (point) record(point);
          },
        },
      ],
      {
        highlight: true,
        taps: [
          {
            obj: rig.turret,
            enabled: () => mounted && !capture,
            hint: 'أدِر قرص العدسات الشيئية لتبدّل التكبير',
            onTap() {
              mag = mag === 400 ? 1000 : 400;
              rig.turret.rotation.y = mag === 400 ? 0 : Math.PI;
              focus += mag === 400 ? -0.14 : 0.14;
              draw();
              guide();
            },
          },
          {
            obj: rig.dial,
            enabled: () => mounted && !capture,
            hint: 'بدّل الحرارة المضبوطة لمنصة التحكم بالحرارة',
            onTap() {
              setpoint = setpoint === 20 ? 40 : 20;
              rig.dial.rotation.y = setpoint === 40 ? Math.PI / 3 : -Math.PI / 3;
              points = [];
              draw();
              guide();
            },
          },
        ],
      },
    );
    reset();
    return {
      group,
      size: { w: 0.39, h: 0.24, d: 0.24 },
      view: { azim: -9, elev: 23, lookY: 0.5, margin: 1.08 },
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
        rows = table(['حرارة الماء', 'فترة العيّنات', 'متوسط مربع الانتقال \u2066/ μm²\u2069']);
        traces = chart({
          x: { label: 'Δx / μm', min: -5, max: 5 },
          y: { label: 'Δy / μm', min: -2, max: 2 },
          legend: 'نُقل أول موضع في كل مجموعة إلى مبدأ مشترك. الأزرق المخضر \u206620 °C\u2069، والبني المحمر \u206640 °C\u2069، والمحوران بالمقياس نفسه. والفترة بين نقطتين متجاورتين ثانية واحدة.',
        });
        traces.el.hidden = true;
        panel.data.append(rows.el, traces.el);
        panel.notes.append(
          note(
            'العيّنة قطرة من حبر مخفف. تعرض الشاشة مكبّراً المنطقة الوسطى من حقل الرؤية الحالي، والمقياس \u20665 μm\u2069. وبعد ضبط البؤرة يمكن التبديل بين \u2066400×\u2069 و\u20661000×\u2069؛ وفي كل تتبّع تُسجّل ستة انتقالات ثنائية البعد بفاصل ثانية، ويُقارن متوسط مربعاتها. ومنصة التحكم بالحرارة تسخّن بانتظام تقريباً، ونهمل الحمل الكلي.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (!mounted) return;
        const wasStable = stable();
        temp += (setpoint - temp) * (1 - Math.exp(-dt * 1.5));
        if (!wasStable && stable()) guide();
        sample(dt);
        fieldClock += dt;
        if (fieldClock >= 1 / 24) {
          fieldClock = 0;
          draw();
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
