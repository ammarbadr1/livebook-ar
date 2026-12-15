// 选择性必修二图 5.3-2。门扇带动磁体，干簧管控制继电器，实际接线决定灯和报警器的工作状态。
import * as THREE from 'three';
import { alarmRig, alarmNotebook, HINGE, DOOR_Z, MOUNT_Z } from './kit/alarmRig.js';
import { alarmState, axialField, stepAlarm } from './kit/reedAlarm.js';
import { Tone, sfx } from './kit/audio.js';
import { lessonBar } from './kit/lessonbar.js';
import { draggable, clamp } from './kit/interact.js';
import { buttons, h, table } from './kit/ui.js';
import { qaFlow } from './kit/chemlesson.js';
const expected = ['K', 'neg', 'a', 'b'];
const reedAxis = new THREE.Vector3(1, 0, 0);
export default {
  id: 'dooralarm',
  fig: '',
  title: 'جهاز إنذار ضد السرقة للأبواب والنوافذ',
  stampText: 'صنع',
  predict: {
    q: 'كيف نجعل المصباح الأخضر يضيء عندما يكون الباب مغلقاً، والإنذار ينطلق فور فتحه؟ خمّن أولاً: عند فتح الباب، ماذا يحدث للصفيحتين المعدنيتين داخل القاطعة القصبية؟',
    options: ['تنفصلان، فتنفتح القاطعة القصبية', 'تتجاذبان، فتنغلق القاطعة القصبية'],
    answer: 0,
    hint: 'المغناطيس مثبت على الباب، والقاطعة القصبية على إطار الباب.',
  },
  conclusion: {
    page: 108,
    rect: [216.49, 321.32, 531.5, 491.22],
    quote:
      'نغلق القاطعة S، فيصبح النظام في حالة الحماية. عندما تكون الأبواب والنوافذ مغلقة، يقترب المغناطيس M من القاطعة القصبية SA، فتتمغنط صفيحتاها وتتجاذبان فتغلقان دارة وشيعة المرحّل K، فيعمل المرحّل. فتتصل نقطة التماس المتحركة c بنقطة التماس المفتوحة عادة a، فيضيء الثنائي الضوئي LED، دلالةً على أن الدارة تعمل نظامياً. وعندما تُفتح الأبواب والنوافذ، يبتعد المغناطيس عن القاطعة القصبية، فتزول مغنطتها وتنفتح، فينقطع التيار عن المرحّل. فتتصل نقطة التماس المتحركة c بنقطة التماس المغلقة عادة b، فيصدر الطنّان H صوت الإنذار. والقاطعة القصبية تؤدي في الدارة دور الحسّاس وقاطعة التحكم، أما المرحّل فهو بمنزلة قاطعة آلية ذات اتجاهين.',
    why: 'عندما يكون الباب مغلقاً تنغلق القاطعة القصبية، فيجذب المرحّل، وتتصل c بـ a، فيضيء المصباح الأخضر. وعند فتح الباب تتحرر الصفيحتان، وينقطع التيار عن المرحّل، فتعود c إلى b، فيرن الطنّان.',
    src: 'تجارب إضافية · الكهرباء والمغناطيسية',
  },
  create(ctx) {
    const rig = alarmRig();
    const { group, magnet, magnetPick, door, handle, S, switchPick, wires, tips } = rig;
    const root = new THREE.Group();
    group.position.y = 0.006;
    root.add(group);
    const vec = (x, y, z) => new THREE.Vector3(x, y, z);
    const seat = () => rig.mountingPoint().clone();
    const magnetPlane = DOOR_Z + MOUNT_Z;
    const canvas = h('canvas', { width: 310, height: 90, style: 'width:100%;display:block' });
    const diagram = alarmNotebook(canvas);
    const rows = table(['المغناطيس على الباب', 'القاطعة القصبية', 'نقاط التماس', 'المصباح الأخضر', 'الطنّان']);
    const returns = new Map();
    let ui,
      aim,
      state = alarmState(),
      nearSeen = false,
      mounted = false,
      angle = 0;
    let reversedSeen = false,
      cancelled = false;
    let heldMagnet = false,
      grabAngle = 0,
      initialAngle = 0,
      boardView = false;
    let tone,
      sounding = false;
    const steps = [
      ['reed', 'اختبر القاطعة القصبية', 'انقل المغناطيس إلى تحت الأنبوب الزجاجي في إطار الباب، ثم أبعده، لتختبر هل تتجاذب الصفيحتان وتنفصلان.'],
      ['mount', 'ركّب المغناطيس', 'الصفيحتان تنفصلان مع المغناطيس. ضع المغناطيس في حامل ضلفة الباب تحت الأنبوب الزجاجي مباشرة.'],
      ['circuit', 'صِل بحسب المخطط', 'فُحصت العناصر الأخرى ووُجدت سليمة، ووُصلت الأسلاك الثابتة. صِل الأسلاك الأربعة بحسب المخطط: البني إلى K، والأسود إلى القطب السالب، والأخضر إلى a، والأصفر إلى b.'],
      ['door', 'اختبر بفتح الباب وإغلاقه', 'افتح الباب ثم أغلقه، لتختبر هل ينطلق الإنذار ويتوقف تلقائياً.'],
    ];
    function back() {
      ctx.back();
      boardView = false;
      bar.near(false);
      guide();
    }
    const bar = lessonBar({
      ...ctx,
      group,
      back,
      steps: steps.map(([id, title, todo]) => ({
        id,
        title,
        todo,
        target: () => (ui?.step === 1 ? aim : null),
      })),
    });
    const wired = () => wires.every((w, i) => w.to === expected[i]);
    function say(message, target) {
      bar.say(message);
      aim = target;
    }
    const instructions = [
      'صِل السلك البني بـ K، لتتحكم القاطعة القصبية في الوشيعة.',
      'صِل السلك الأسود لنقطة التماس المتحركة c بالقطب السالب للمولّد.',
      'بالرجوع إلى مخطط الوصل، صِل السلك الأخضر للمصباح الأخضر بإحدى نقطتي التماس.',
      'صِل السلك الأصفر للطنّان بنقطة التماس الأخرى.',
    ];
    function guide(prefix = '') {
      if (!mounted && S.closed) return say('القاطعة مغلقة. افصل التيار أولاً، ثم اختبر مغناطيس الباب أو ركّبه.', S.group);
      if (bar.current === 'reed')
        return say(nearSeen && state.reed ? 'تجاذبت الصفيحتان. اسحب المغناطيس بعيداً، وانظر هل تنفصلان.' : steps[0][2], magnet);
      if (!mounted) return say(steps[1][2], magnet);
      if (!S.closed) {
        if (reversedSeen && wires[2].to === 'b' && wires[3].to === 'a')
          return say('فُصل التيار. اسحب أولاً قابس السلك الأخضر عائداً إلى الدائرة الخضراء، لتحرّر b.', wires[2].plug);
        if (reversedSeen && wires[2].to === null && wires[3].to === 'a')
          return say('تحرّرت b. انقل السلك الأصفر للطنّان من a إلى b.', wires[3].plug);
        if (wires.every((w) => w.to === null)) return say(steps[2][2], wires[0].plug);
        const i = wires.findIndex((w) => w.to === null);
        if (i >= 0) return say(prefix + instructions[i], wires[i].plug);
        return say(prefix + 'أغلق القاطعة S، واختبر الفرعين.', S.group);
      }
      if (!wired()) {
        if (wires.some((w) => w.to === null)) return say('الدارة لم تكتمل بعد. افتح S، وصِل الأسلاك الناقصة.', S.group);
        reversedSeen = true;
        if (state.contact)
          return say(
            (state.buzzing ? 'الطنّان يرن، والمصباح الأخضر منطفئ.' : 'المصباح الأخضر مضيء، والطنّان متوقف.') + 'الفرعان معكوسان؛ افتح S ثم بدّل السلكين الأخضر والأصفر.',
            S.group,
          );
        return;
      }
      if (boardView) return back();
      const result = state.ledCurrent ? 'c موصولة بـ a: المصباح الأخضر مضيء، والطنّان متوقف.' : state.buzzing ? 'c موصولة بـ b: المصباح الأخضر منطفئ، والطنّان يرن.' : '';
      if (bar.finished) return say(result + 'يمكنك كشف استنتاج الكتاب.');
      if (!rows.rows.length) return say(result + 'ادفع الباب نحو إطاره، ليقترب المغناطيس من القاطعة القصبية.', handle);
      if (rows.rows.length === 1) return say(result + 'اسحب المقبض لتفتح الباب، وارصد أي فرع ينغلق بعد ابتعاد المغناطيس.', handle);
      say(result + 'ادفع الباب ليعود، وارصد متى يتوقف الإنذار.', handle);
    }
    function returnTo(obj, destination, update) {
      returns.set(obj, { start: obj.position.clone(), destination: destination.clone(), t: 0, update });
    }
    function reset() {
      if (boardView) back();
      returns.clear();
      reversedSeen = false;
      nearSeen = heldMagnet = mounted = false;
      angle = door.rotation.y = 0;
      group.add(magnet);
      magnet.position.copy(rig.homeMagnet);
      S.closed = false;
      S.update(1);
      if (sounding) tone.on(false);
      sounding = false;
      state = alarmState();
      for (const [i, w] of wires.entries()) {
        w.to = null;
        w.plug.position.copy(w.home);
        rig.route(i);
      }
      rows.clear();
      rows.el.hidden = true;
      diagram(false, state, false, false);
      rig.draw(state);
      bar.undo(...steps.map((step) => step[0]));
      ui?.relock();
      guide();
    }
    const hint = (value) => () => (ui?.step === 1 ? value : '');
    function invalidateCircuit() {
      if (!bar.has('circuit')) return;
      rows.clear();
      rows.el.hidden = true;
      bar.undo('circuit', 'door');
      ui.relock({ full: false });
    }
    const plugs = wires.map((w, i) => {
      let origin, previous, moved;
      return {
        obj: w.plug,
        plane: 'xz',
        offset: 0.011,
        keepOffset: true,
        enabled: () => mounted && !returns.has(w.plug),
        hint: hint('اسحب القابس: صِل السلك أو انزعه'),
        onStart() {
          origin = w.plug.position.clone();
          previous = w.to;
          moved = false;
        },
        onDrag(p, start) {
          if (S.closed) return say('التيار ما زال موصولاً؛ افتح S أولاً ثم غيّر الأسلاك.', S.group);
          if (!moved && p.distanceTo(start) < 0.0003 && p.distanceTo(origin) < 0.0003) return;
          moved = true;
          w.to = null;
          w.plug.position.set(clamp(p.x, -0.09, 0.22), 0.011, clamp(p.z, -0.06, 0.12));
          rig.route(i);
        },
        onEnd() {
          if (!moved) return;
          if (cancelled) {
            w.to = previous;
            returnTo(w.plug, origin, () => rig.route(i));
            guide();
            return;
          }
          const id = Object.keys(tips).find(
            (key) => Math.hypot(w.plug.position.x - tips[key].x, w.plug.position.z - tips[key].z) < 0.012,
          );
          const allowed = i < 2 ? id === expected[i] : id === 'a' || id === 'b';
          const occupied = id && wires.some((other) => other !== w && other.to === id);
          if (id && allowed && !occupied) {
            w.to = id;
            w.plug.position.copy(tips[id]).y += 0.005;
            rig.route(i);
            if (previous !== id) invalidateCircuit();
            guide('وُصل ' + (id === 'neg' ? 'القطب السالب' : id) + '.');
          } else if (!id && previous && w.plug.position.distanceTo(w.home) < 0.019) {
            returnTo(w.plug, w.home, () => rig.route(i));
            invalidateCircuit();
            guide('نُزع القابس.');
          } else {
            w.to = previous;
            returnTo(w.plug, origin, () => rig.route(i));
            say(
              occupied
                ? 'المربط مشغول. اسحب القابس السابق أولاً عائداً إلى الدائرة التي بلونه.'
                : id
                  ? 'هذا السلك وُصل بمربط خاطئ، فأُعيد. ابحث في المخطط عن المربط الذي يجب أن يوصل به.'
                  : 'القابس لم يوصل جيداً، فأُعيد. صوّبه نحو المربط ثم أفلته.',
              w.plug,
            );
          }
        },
      };
    });
    const pointer = draggable(
      group,
      [
        {
          obj: magnetPick,
          anchor: magnet,
          keepOffset: true,
          plane: 'xy',
          offset: magnetPlane,
          enabled: () => !mounted && !S.closed && !returns.has(magnet),
          hint: hint('اسحب المغناطيس: قرّبه أو أبعده'),
          onStart() {
            heldMagnet = true;
          },
          onDrag(p) {
            magnet.position.set(clamp(p.x, HINGE - 0.02, -0.055), clamp(p.y, 0.0035, 0.177), magnetPlane);
            update(0);
          },
          onEnd(moved) {
            heldMagnet = false;
            if (!moved) return;
            if (cancelled) {
              returnTo(magnet, rig.homeMagnet);
              guide();
              return;
            }
            if (magnet.position.distanceTo(seat()) < 0.01) {
              magnet.position.copy(seat());
              if (bar.has('reed')) {
                door.attach(magnet);
                mounted = true;
                bar.done('mount');
                guide();
              }
            } else {
              returnTo(magnet, rig.homeMagnet);
              if (!bar.has('reed')) say('المغناطيس لم يُصوَّب بعد. اسحبه إلى تحت الأنبوب الزجاجي في إطار الباب مباشرة.', magnet);
              else if (bar.current === 'mount' && magnet.position.y > 0.115)
                say('المغناطيس لم يستقر في الحامل. صوّبه نحو ما تحت الأنبوب الزجاجي مباشرة ثم أفلته.', magnet);
            }
          },
        },
        {
          obj: handle,
          plane: 'xz',
          offset: 0.076,
          enabled: () => mounted && !boardView,
          hint: hint('اسحب المقبض: افتح الباب أو أغلقه'),
          onStart(p) {
            initialAngle = angle;
            grabAngle = Math.atan2(p.z - DOOR_Z, p.x - HINGE);
          },
          onDrag(p) {
            angle = clamp(initialAngle + Math.atan2(p.z - DOOR_Z, p.x - HINGE) - grabAngle, 0, 1.35);
            door.rotation.y = -angle;
          },
        },
        ...plugs,
      ],
      {
        tip: ctx.tag('', 'pill'),
        taps: [
          {
            obj: switchPick,
            hint: () => (ui?.step === 1 ? (S.closed ? 'انقر: افصل التيار' : 'انقر: صِل التيار') : ''),
            onTap() {
              S.toggle();
              guide();
            },
          },
          {
            obj: rig.relay.group,
            enabled: () => mounted && !S.closed,
            hint: hint('انقر: اقترب من الوصل'),
            onTap() {
              if (boardView) return back();
              boardView = true;
              ctx.look([0.073, 0.025, 0.004], [0.04, 1, 0.65], ctx.camera.aspect < 1 ? 0.54 : 0.48, back);
              bar.near(true);
            },
          },
        ],
      },
    );
    function update(dt) {
      bar.update(dt);
      S.update(dt);
      for (const [obj, r] of returns) {
        r.t = Math.min(1, r.t + dt / 0.4);
        obj.position.lerpVectors(r.start, r.destination, r.t * (2 - r.t));
        r.update?.();
        if (r.t === 1) {
          obj.position.copy(r.destination);
          returns.delete(obj);
        }
      }
      const { position, axis } = rig.fieldGeometry();
      const previous = state;
      state = stepAlarm(state, dt, {
        field: axialField(position, axis, rig.reed.position, reedAxis),
        power: S.closed,
        coilWire: wires[0].to === 'K',
        commonWire: wires[1].to === 'neg',
        ledWire: wires[2].to,
        buzzerWire: wires[3].to,
      });
      diagram(mounted, state, wired(), S.closed);
      rig.draw(state);
      const audible = state.buzzing && !sfx.muted;
      if (audible !== sounding) {
        if (audible && !tone) tone = new Tone({ type: 'square', freq: 1220, gain: 0.027 });
        tone?.on(audible);
        sounding = audible;
      }
      if (!bar.has('reed')) {
        if (state.reed && !previous.reed) {
          nearSeen = true;
          guide();
        }
        if (heldMagnet && nearSeen && !state.reed && previous.reed) {
          bar.done('reed');
          guide();
        }
      }
      if (!mounted || !S.closed) return;
      if (!wired()) {
        if (
          state.contact &&
          (previous.contact !== state.contact ||
            previous.buzzing !== state.buzzing ||
            previous.ledCurrent !== state.ledCurrent)
        )
          guide();
        return;
      }
      if (!bar.has('circuit')) {
        bar.done('circuit');
        guide();
      }
      const near = state.reed && state.ledCurrent > 0;
      const far = !state.reed && state.buzzing;
      if (!bar.finished && (rows.rows.length === 1 ? far : near)) {
        rows.add([
          near ? 'قريب' : 'بعيد',
          state.reed ? 'مغلقة' : 'مفتوحة',
          'c–' + state.contact,
          state.ledCurrent ? 'مضيء' : 'منطفئ',
          state.buzzing ? 'يرن' : 'متوقف',
        ]);
        rows.el.hidden = false;
        if (rows.rows.length === 3) bar.done('door');
        guide();
      } else if (state.buzzing !== previous.buzzing || state.ledCurrent !== previous.ledCurrent) {
        guide();
      }
    }
    reset();
    const connect = (i, id) => ({ name: 'وصل ' + i + ' → ' + id, drag: wires[i].plug, to: tips[id] });
    const power = { name: 'أغلق التيار وافتحه', tap: switchPick };
    const check = (name, test) => ({
      name,
      run() {
        if (!test()) throw Error(name);
      },
    });
    const handleAt = (a) =>
      vec(HINGE + 0.095 * Math.cos(a) - 0.012 * Math.sin(a), 0.076, DOOR_Z + 0.095 * Math.sin(a) + 0.012 * Math.cos(a));
    function doorStep(name, angle) {
      const action = qaFlow(pointer, [{ name, drag: handle, to: () => handleAt(angle) }])[0];
      action.run = () => {
        const item = pointer.items().find((entry) => entry.obj === handle);
        item.onStart(group.worldToLocal(handle.getWorldPosition(vec(0, 0, 0))));
        item.onDrag(handleAt(angle));
      };
      return action;
    }
    return {
      group: root,
      size: { w: 0.5, d: 0.255, h: 0.17 },
      card: false,
      view: { azim: 9, elev: 32, frameMargin: 1.02 },
      toggles: ['steps'],
      reset,
      pointer: {
        ...pointer,
        items: () => pointer.items().filter((it) => it.enabled?.() !== false),
        down(ray, e) {
          if (ui?.step === 2) return false;
          const hit = pointer.down(ray, e);
          if (hit && ui?.step === 0) ui.go(1);
          return hit;
        },
        move(ray, e) {
          return ui?.step === 1 && pointer.move(ray, e);
        },
        up(ray, e) {
          cancelled = e?.type === 'pointercancel';
          const handled = pointer.up(ray, e);
          cancelled = false;
          return handled;
        },
      },
      mount(panel) {
        ui = panel;
        bar.attach({ need: () => ui.need(''), unlock: () => ui.unlock() });
        ui.controls.append(canvas);
        ui.data.append(rows.el);
        ui.controls.append(buttons([{ text: 'ابدأ من جديد', ghost: true, onClick: reset }]).el);
        const source = ui.el.querySelector('.answer .src');
        if (source) {
          source.style.paddingRight = '76px';
          source.style.minHeight = '48px';
        }
        guide();
      },
      update,
      debug: {
        bar,
        qa: [
          { name: 'قرّبه من القاطعة القصبية', drag: magnetPick, to: seat },
          check('بعد التقريب يجب أن تتجاذب الصفيحتان', () => nearSeen && state.reed && !bar.has('reed')),
          { name: 'أبعد المغناطيس', drag: magnetPick, to: rig.homeMagnet },
          { name: 'الإفلات بعيداً عن الحامل', drag: magnetPick, to: () => seat().add(vec(0.027, 0, 0)) },
          check('إذا لم يُركّب بدقة يجب أن يعود', () => bar.has('reed') && !mounted && magnet.position.equals(rig.homeMagnet)),
          { name: 'ثبّت المغناطيس على الباب', drag: magnetPick, to: seat },
          connect(0, 'K'),
          connect(1, 'neg'),
          connect(2, 'b'),
          connect(3, 'a'),
          power,
          check('الإنذار عند إغلاق الباب في حالة الوصل المعكوس', () => state.buzzing && !state.ledCurrent && !bar.has('circuit')),
          power,
          { name: 'انزع السلك الأخضر', drag: wires[2].plug, to: wires[2].home },
          connect(3, 'b'),
          connect(2, 'a'),
          power,
          check('مع الوصل الصحيح يضيء المصباح عند إغلاق الباب', () => rows.rows.length === 1 && state.ledCurrent && !state.buzzing),
          doorStep('افتح الباب قليلاً لتطلق الإنذار', 0.21),
          check('عند فتح الباب قليلاً يجب أن يُسجَّل الإنذار', () => rows.rows.length === 2 && state.buzzing && !state.ledCurrent),
          doorStep('ادفعه حتى يقترب المغناطيس فيتوقف الإنذار', 0.1),
          check('أغلق الباب ثم افتحه ثم أغلقه', () => bar.finished && rows.rows.length === 3 && state.ledCurrent && !state.buzzing),
          {
            name: 'اكشف نص الكتاب',
            run() {
              ui.go(2);
              ui.el.querySelector('.flap-front').click();
            },
          },
        ].map((step) => (step.mouse ? step : qaFlow(pointer, [step])[0])),
      },
      dispose() {
        tone?.stop();
        pointer.dispose();
        bar.dispose();
      },
    };
  },
};
