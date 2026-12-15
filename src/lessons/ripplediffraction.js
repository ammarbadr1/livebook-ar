import { RippleTank, WAVELENGTH, DX, NX, NZ } from './kit/rippleTank.js';
import { rippleRig, TANK_W, TANK_D, WATER, WALL_Z } from './kit/rippleRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { note, buttons } from './kit/ui.js';

export default {
  id: 'ripplediffraction',
  fig: '',
  title: 'رصد أمواج الماء عبر شق',
  stampText: 'رصد',
  predict: {
    q: 'مع إبقاء طول الموجة، نضيّق الشق العريض حتى يقارب طول موجة واحدة. فكيف تصبح قمم الأمواج خلف الشق؟',
    options: ['تنتشر نحو الجانبين بوضوح أكبر', 'لا تتقدم إلا بالاتجاه الأصلي', 'يقصر طول الموجة الواردة أيضاً'],
    answer: 0,
  },
  conclusion: {
    page: 77, rect: [63.59, 268.9, 378.51, 332.01],
    quote: 'تبيّن التجربة أنه لا يمكن رصد ظاهرة حيود واضحة إلا عندما يكون عرض الشق أو الثقب أو بُعد العائق مقارباً لطول الموجة، أو أصغر منه.',
    why: 'سطح الموجة في وسط الشق العريض يتقدم تقريباً بالاتجاه الأصلي، ويحدث حيود عند حافتي الشق أيضاً. وبعد تضييق الشق، تستطيع الموجة النافذة الالتفاف خلف الحاجز. والمقارنة هنا لتوزّع جهات الانتشار؛ والطاقة الكلية العابرة للشق الضيق تتغير أيضاً.',
    src: 'تجارب إضافية · الاهتزازات والأمواج',
  },
  create(ctx) {
    const tank = new RippleTank(),
      rig = rippleRig(tank),
      { group } = rig;
    let on = false,
      near = false,
      age = 0,
      settling = false,
      origin,
      point,
      ui,
      photos;
    const saved = new Set();
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'source', title: 'ولّد موجة مستوية', todo: 'شغّل المنبع الاهتزازي، وانظر إلى الصفيحة المهتزة المستقيمة الطويلة تضرب الماء.', target: () => rig.knob },
        { id: 'wide', title: 'الشكل الموجي عبر الشق العريض', todo: 'انظر من الأعلى إلى قمم الأمواج خلف الشق العريض.' },
        { id: 'narrow', title: 'الشكل الموجي عبر الشق الضيق', todo: 'ادفع الحاجزين نحو الداخل، وقارن سطوح الأمواج عند طول الموجة نفسه.' },
      ],
    });
    const gap = () => tank.right - tank.left;
    const regime = () => (gap() >= 3 * WAVELENGTH ? 'wide' : gap() > DX && gap() <= WAVELENGTH ? 'narrow' : null);
    function guide() {
      if (bar.finished) return bar.say('حُفظ شكلان موجيان. خلف الشق الضيق تنحني قمم الأمواج نحو الجانبين، وطول الموجة في جهة المنبع ما زال \u20663.2 cm\u2069.');
      if (!on) return bar.say('اضغط المفتاح الأحمر على المنبع الاهتزازي خلف الحوض، وارصد قمم الأمواج المستقيمة تنتشر نحو الحاجزين.');
      if (age < 1.7) return bar.say('انظر إلى قمم الأمواج تنتقل من الصفيحة المهتزة إلى فوهة الشق، ثم إلى ما خلف الحاجزين.');
      if (gap() <= DX) return bar.say('الحاجزان منطبقان. اسحب أحدهما نحو الخارج، لتستطيع أمواج الماء العبور.');
      const kind = regime();
      if (!kind || saved.has(kind))
        return bar.say(
          saved.has('wide')
            ? 'اسحب المقبضين الدائريين للحاجزين نحو الداخل، لتضيّق الشق إلى أقل من طول موجة واحدة \u2066(3.2 cm)\u2069.'
            : 'اسحب الحاجز نحو الخارج، ليتجاوز عرض الشق ثلاثة أطوال موجية، ثم انظر إلى الشكل الموجي العابر للشق.',
        );
      if (!near) return bar.say('انقر على سطح الماء خلف الشق، واقترب من الأعلى من هذه المجموعة من التموجات.');
      return bar.say(
        kind === 'wide'
          ? 'أمام الشق العريض مباشرة، انقر على التموجات التي انتشرت، لتحفظها للمقارنة.'
          : 'انظر كيف تلتف قمم الأمواج خلف الحاجزين، وانقر على التموجات المنحنية أمام فوهة الشق مائلاً.',
      );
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
      ctx.look([0, WATER, 0.016], [0, 1, 0.025], ctx.camera.aspect < 1 ? 0.61 : 0.39, leave);
      guide();
    }
    function observe(p) {
      if (!near) {
        inspect();
        return;
      }
      const kind = regime();
      if (!on || age < 1.7 || !kind || saved.has(kind)) return guide();
      const beyond = p.z - WALL_Z,
        offset = Math.max(tank.left - p.x, p.x - tank.right);
      if (beyond < 0.036 || (kind === 'wide' ? offset > -0.005 : offset < 0.012))
        return bar.say(kind === 'wide' ? 'تتبّع الأمواج أمام الشق العريض، وانقر على قمة موجة أمام الشق مباشرة.' : 'انقر على التموجات المنحنية على جانبي فوهة الشق خلف الحاجزين.');
      const col = clamp(Math.round((p.x + TANK_W / 2) / DX), 0, NX - 1),
        row = clamp(Math.round((p.z + TANK_D / 2) / DX), 0, NZ - 1);
      let amplitude = 0;
      for (let z = Math.max(0, row - 4); z <= Math.min(NZ - 1, row + 4); z++)
        for (let x = Math.max(0, col - 4); x <= Math.min(NX - 1, col + 4); x++)
          amplitude = Math.max(amplitude, Math.abs(tank.surface[z * NX + x]));
      if (amplitude < 0.06) return bar.say('التموجات هنا ما زالت ضعيفة، فتتبّع التموجات المرئية نحو فوهة الشق.');
      const caption = document.createElement('figcaption');
      caption.textContent = (kind === 'wide' ? 'شق عريض' : 'شق ضيق') + ' \u2066' + (gap() * 100).toFixed(1) + ' cm⁩ · طول الموجة ⁦3.2 cm⁩';
      const figure = document.createElement('figure');
      figure.append(rig.snapshot(p.x, p.z), caption);
      photos.append(figure);
      saved.add(kind);
      bar.done(kind);
      guide();
    }
    function toggle() {
      on = !on;
      settling = !on;
      age = 0;
      if (on) bar.done('source');
      guide();
    }
    const pointer = draggable(
      group,
      [
        ...rig.boards.map(({ b, s }) => ({
          obj: b,
          plane: 'xz',
          offset: 0.033,
          hint: 'حرّك الحاجز يميناً ويساراً على امتداد عرض الحوض',
          onStart() {
            origin = s < 0 ? tank.left : tank.right;
          },
          onDrag(p, start) {
            if (!start) return;
            const end = origin + p.x - start.x;
            const left = s < 0 ? clamp(end, -TANK_W / 4, 0) : tank.left;
            const right = s > 0 ? clamp(end, 0, TANK_W / 4) : tank.right;
            if (left === tank.left && right === tank.right) return;
            tank.setGap(left, right);
            rig.layout();
            age = 0;
          },
          onEnd() {
            guide();
          },
        })),
        {
          obj: rig.water,
          plane: 'xz',
          offset: WATER,
          hint: 'اقترب من التموجات خلف الشق',
          onStart(p) {
            point = p?.clone();
          },
          onTap() {
            if (point) observe(point);
          },
        },
      ],
      { highlight: true, taps: [rig.knob, rig.drive].map((obj) => ({ obj, hint: 'شغّل المنبع الاهتزازي أو أطفئه', onTap: toggle })) },
    );
    function reset() {
      if (near) leave();
      on = settling = false;
      age = 0;
      tank.clear();
      tank.setGap(-0.064, 0.064);
      rig.layout();
      rig.paintWave();
      saved.clear();
      photos?.replaceChildren();
      bar.undo('source', 'wide', 'narrow');
      guide();
    }
    return {
      group,
      size: { w: 0.56, d: 0.35, h: 0.048 },
      view: { elev: 53, azim: -6, margin: 1.06, lookY: 0.42 },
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
            'تواتر الصفيحة المهتزة ثابت \u20665 Hz\u2069، وسرعة أمواج الماء في النموذج \u20660.16 m/s\u2069. والمسافة بين القمم نحو \u20663.2 cm\u2069، والأرقام على تدريج جانب الحوض بالسنتيمتر. والأهداب المضيئة والمظلمة تمثل تموج سطح الماء. والشكلان الموجيان اللذان تحفظهما بالنقر على سطح الماء يمكن مقارنتهما في الدفتر.',
          ),
          buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (!on && !settling) return;
        tank.advance(dt, on);
        rig.paintWave();
        if (on) {
          const latest = age;
          age += dt;
          if (latest < 1.7 && age >= 1.7) guide();
        } else if (!tank.surface.some((h) => Math.abs(h) > 0.002) && !tank.previous.some((h) => Math.abs(h) > 0.002)) {
          settling = false;
          tank.clear();
          rig.paintWave();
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
