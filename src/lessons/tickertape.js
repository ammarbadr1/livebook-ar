import * as THREE from 'three';
import { disposeTree, inked, paint } from '../live/ink.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, h, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { apparatus } from './kit/ticker/apparatus.js';
import { stampMass } from './kit/ticker/loadRack.js';
import { advance, makeRun } from './kit/ticker/motion.js';
import { speedTape, seriesColors } from './kit/ticker/speedTape.js';
import { speedGraph } from './kit/ticker/speedGraph.js';

const TRAVEL = 0.12,
  HANGER_SCALE = 0.70,
  HOOK_START = TRAVEL + 0.061 * HANGER_SCALE + 0.004,
  TRACK_TOP = HOOK_START + 0.006,
  START = 0.14,
  DISC = 0.009;
const masses = [10, 20, 30];
const steps = [
  ['first', 'تنقيط الشريط الأول'],
  ['repeat', 'تبديل الثقل والشريط'],
  ['read', 'قياس المسافات وحساب السرعة'],
  ['plot', 'رسم الخط البياني للسرعة'],
];
function newRun(index) {
  const r = makeRun(masses[index] / 1000);
  r.end = Math.sqrt((2 * TRAVEL) / r.a);
  return r;
}
export default {
  id: 'tickertape',
  fig: '',
  title: 'دراسة تغيّر سرعة عربة مع الزمن',
  stampText: 'قياس',
  predict: {
    q: 'تنطلق عربة من السكون يجرّها ثقل معلّق. كيف تتغير سرعتها في كل فترة زمنية متساوية؟',
    options: ['تزداد بالمقدار نفسه', 'تزداد بمقدار أكبر فأكبر', 'تبقى ثابتة'],
    answer: 0,
    hint: 'استعمل الشريط لمقارنة سرعة العربة نفسها في لحظات مختلفة.',
  },
  conclusion: {
    page: 43,
    rect: [64.28, 369.61, 381.28, 456.39],
    quote:
      'مهما اخترنا المجال \u2066Δt\u2069، تبقى نسبة تغيّر السرعة \u2066Δv\u2069 إلى تغيّر الزمن \u2066Δt\u2069 واحدة، أي أن تسارع الجسم ثابت. لذا فحركة العربة في التجربة حركة بتسارع ثابت.',
    why: 'كل خمس فترات تنقيط على الشريط تقابل \u20660.10 s\u2069. نقيس الانتقال الكلي في \u20660.10 s\u2069 قبل نقطة العدّ و\u20660.10 s\u2069 بعدها، ونقسمه على \u20660.20 s\u2069، فنحصل على السرعة الوسطية في هذا المقطع. وفي الحركة المتسارعة بانتظام تساوي هذه السرعة السرعة اللحظية في منتصف المدة. وعلى الخط البياني للسرعة بدلالة الزمن نقارن نقطتين من الشريط نفسه، فيكون فرق السرعتين مقسوماً على فرق الزمنين هو التسارع في هذا المقطع.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create(ctx) {
    const rig = apparatus({ low: true, levelTravel: TRAVEL, powerSwitch: true });
    const base = new THREE.Group(),
      root = new THREE.Group().add(base);
    base.position.set(-0.052, 0, -0.055);
    const deckMount = new THREE.Group();
    deckMount.position.y = TRACK_TOP - rig.top;
    deckMount.add(rig.board.parent);
    disposeTree(rig.group);
    base.add(deckMount);
    function support(width, height, depth, x, z) {
      const block = inked(new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), paint(0xb48c5a)), { width: 0.85 });
      block.position.set(x, height / 2, z);
      base.add(block);
    }
    const supportHeight = TRACK_TOP - rig.board.geometry.parameters.height;
    support(0.19, supportHeight, 0.069, -0.17, 0);
    support(0.19, supportHeight, 0.069, 0.316, 0);
    support(0.10, TRACK_TOP, 0.068, 0.347, -0.092);
    rig.pan.scale.y = HANGER_SCALE;
    rig.cart.scale.z = 1.32;
    const tape = speedTape(base);
    const cartPick = new THREE.Mesh(
      new THREE.BoxGeometry(0.105, 0.045, 0.071),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    cartPick.userData.pick = true;
    cartPick.position.y = 0.025;
    rig.cart.add(cartPick);
    const discs = [],
      textures = [];
    for (let i = 0; i < 3; i++) {
      const profile = [
        [0.002, -DISC / 2],
        [0.023, -DISC / 2],
        [0.023, DISC / 2],
        [0.002, DISC / 2],
        [0.002, -DISC / 2],
      ];
      const mesh = new THREE.Mesh(
        new THREE.LatheGeometry(
          profile.map((p) => new THREE.Vector2(...p)),
          36,
        ),
        paint(0xb58d4d),
      );
      textures.push(stampMass(mesh, 10, 0.03, 0.012, DISC / 2));
      discs.push({ mesh, home: new THREE.Vector3(-0.4 + 0.065 * i, DISC / 2, 0.145) });
    }
    let ui, form, field, rows, archive, graph, result, tableBox, tapeDetail;
    let load = 0,
      run = newRun(0),
      state = 'ready',
      powered = false,
      near = false,
      message = '';
    let which = 0,
      count = 0,
      plotted = 0,
      added = false,
      returning = null;
    const sheets = [],
      values = [];
    const canRead = () => bar.current === 'read';
    const sheet = () => sheets[which];
    const display = () => (canRead() || bar.has('read') ? sheet().run : run);
    const eligible = (r, i) => i > 0 && i + 20 < r.marks.length && r.marks[i].x - r.marks[i - 1].x >= 0.0007;
    const valid = () => run.marks.some((_, i) => eligible(run, i));
    const needMass = () => state === 'saved' && !added && sheets.length < 3;
    const canReturn = () => state === 'bad' || (state === 'saved' && added);
    const hint = (text) => (ui?.step === 1 ? text : '');
    const bar = lessonBar({
      look: ctx.look,
      back: leave,
      group: base,
      steps: steps.map(([id, title]) => ({ id, title, todo: title, target })),
    });
    function target() {
      if (near || returning || bar.has('read')) return null;
      if (canRead()) return tape.mesh;
      if (needMass()) return discs[load + 1].mesh;
      if (canReturn() || state === 'position') return cartPick;
      if (state === 'running') return null;
      return state === 'ready' && powered ? cartPick : rig.timer;
    }
    function instruction() {
      if (bar.finished) return 'النقاط الثلاث للشريط نفسه قريبة من مستقيم صاعد. في الأزمنة المتساوية تزداد سرعة العربة بالمقدار نفسه تقريباً.';
      if (bar.current === 'plot') {
        const r = values[plotted];
        return (
          'ارسم على الخط البياني نقطة الشريط ' +
          (r.index + 1) +
          ': المحور الأفقي ' +
          r.t.toFixed(2) +
          ' s، والمحور الشاقولي ' +
          r.v.toFixed(3) +
          ' m/s.'
        );
      }
      if (canRead()) {
        if (!near) return 'حُفظت الأشرطة الثلاثة. انقر على الشريط في المقدمة لترى النقاط والمسطرة مكبّرة.';
        if (sheet().origin == null)
          return 'الشريط ' + (which + 1) + ': أهمل النقاط المتقاربة في البداية، وانقر على نقطة واضحة لتكون بداية التوقيت، واترك على يمينها ما يكفي لأربع فترات \u20660.10 s\u2069.';
        return (
          'خط الصفر في المسطرة مقابل النقطة ' +
          count +
          '. اقرأ عدد المليمترات تحت النقطة ' +
          (count + 2) +
          '، لتحسب السرعة عند النقطة الوسطى ' +
          (count + 1) +
          '.'
        );
      }
      if (state === 'position') return 'اسحب العربة نحو اليمين إلى جانب المؤقّت، لتترك لها مسافة تتحرك فيها.';
      if (needMass())
        return 'حُفظ الشريط ' + sheets.length + '. اسحب ثقلاً 10 غ إلى الخطاف في الطرف الأيسر، لتغيّر قوة جرّ العربة.';
      if (canReturn())
        return (added ? 'زِيد الثقل المعلّق إلى ' + masses[load] + ' g.' : '') + 'اسحب العربة نحو اليمين، وضع شريطاً جديداً عند نقطة البداية.';
      if (state === 'running')
        return powered ? 'تُطبع نقطة في كل فترة زمنية متساوية؛ انظر كيف تتغير المسافات بين النقاط على الشريط في المقدمة.' : 'العربة ما زالت تتحرك، وبعد قطع التيار لا تظهر نقاط جديدة على الشريط.';
      if (state === 'stopped') return 'توقفت العربة. انقر على القاطعة فوراً لقطع التيار، واحتفظ بشريط هذه المرة.';
      return powered
        ? 'أضاء المصباح الأخضر. انقر على العربة لتفلتها، فتتحرك جارّةً الشريط.'
        : 'العربة متوقفة بجانب المؤقّت. انقر على القاطعة أولاً لتشغيل التيار، حتى يبدأ الشريط بتسجيل النقاط من لحظة الإفلات.';
    }
    function say(feedback = '') {
      message = feedback;
      bar.say((feedback ? feedback + ' ' : '') + instruction());
    }
    function drawRig(x = run.x) {
      rig.draw({ ...run, x, powered, tied: true, hookY: HOOK_START - x - deckMount.position.y, wheel: x });
    }
    const narrowRead = () => near && innerWidth <= 760 && sheet()?.origin != null;
    function drawTape() {
      const reading = canRead() || bar.has('read');
      tape.draw(
        display(),
        reading ? which : added ? load - 1 : load,
        reading ? sheet().origin : null,
        count,
        reading,
        narrowRead(),
      );
    }
    function mountDisc(i) {
      const d = discs[i];
      if (i <= load) {
        rig.pan.add(d.mesh);
        d.mesh.scale.y = 1 / HANGER_SCALE;
        d.mesh.position.set(0, -0.058 + (i + 0.5) * DISC / HANGER_SCALE, 0);
      } else {
        base.add(d.mesh);
        d.mesh.scale.y = 1;
        d.mesh.position.copy(d.home);
      }
    }
    function enter() {
      if (ui?.step === 0) ui.go(1);
    }
    function showForm() {
      if (!form) return;
      tapeDetail.hidden = !near || innerWidth > 760;
      tapeDetail.scrollLeft = 0;
      form.hidden = !canRead() || !near || sheet()?.origin == null;
      field.value = '';
    }
    function inventory() {
      if (!archive) return;
      archive.replaceChildren(
        ...sheets.map((s, i) =>
          h(
            'span',
            { style: 'color:' + seriesColors[i] + ';margin-right:12px' },
            'الشريط ' + (i + 1) + ' · ' + masses[i] + ' g',
          ),
        ),
      );
    }
    function save() {
      if (!valid()) {
        state = 'bad';
        say(run.marks.length ? 'قُطع التيار مبكراً جداً، فالنقاط القابلة للقياس غير كافية.' : 'المؤقّت لم يكن موصولاً بالتيار، فهذا شريط فارغ.');
        return;
      }
      sheets.push({ run, origin: null });
      state = 'saved';
      inventory();
      if (sheets.length === 1) bar.done('first');
      if (sheets.length === 3) bar.done('repeat');
      if (canRead()) {
        which = 0;
        count = 0;
      }
      drawTape();
      say('في الأزمنة المتساوية تتباعد النقاط تدريجياً، فالعربة تزداد سرعتها.');
    }
    function toggle() {
      if (state !== 'ready' && !powered) return;
      enter();
      powered = !powered;
      run.recording = powered;
      if (powered) {
        run.next = 0;
        run.marks.length = 0;
        advance(run, 0);
      }
      drawRig();
      drawTape();
      if (!powered && state === 'stopped') save();
      else say();
    }
    function release() {
      if (state !== 'ready') return;
      enter();
      state = 'running';
      say();
    }
    function resetCart() {
      added = false;
      state = 'ready';
      powered = false;
      run = newRun(load);
      rig.setPaperVisible(true);
      drawRig();
      drawTape();
      say('مرّ الشريط الجديد عبر المؤقّت.');
    }
    function leave() {
      if (!near) return;
      near = false;
      ctx.back();
      drawTape();
      bar.near(false);
      showForm();
      say();
    }
    function frameTape() {
      const narrow = innerWidth <= 760;
      ctx.look(narrow ? [0.032, 0.065, 0.04] : [0.005, 0.095, 0.01], tape.normal, narrow ? 1.54 : 1.36, leave);
    }
    function inspect() {
      near = true;
      bar.near(true);
      drawTape();
      frameTape();
      ui.fold(false);
      showForm();
      say();
    }
    function chooseOrigin(i) {
      if (!near || !canRead() || sheet().origin != null) return;
      const r = sheet().run;
      if (i < 0) return say('انقر على نقطة حبر في الشريط.');
      if (i + 20 >= r.marks.length) return say('هذه النقطة متأخرة جداً، والفترات على يمينها غير كافية.');
      if (!eligible(r, i)) return say('النقاط هنا ما زالت متقاربة؛ ابحث أبعد نحو اليمين.');
      sheet().origin = i;
      count = 0;
      drawTape();
      showForm();
      say('هذه هي النقطة 0، ونأخذ نقطة عدّ كل خمس فترات تنقيط.');
    }
    function expected() {
      const i = sheet().origin + 5 * count,
        marks = sheet().run.marks;
      return (marks[i + 10].x - marks[i].x) * 1000;
    }
    function submit() {
      if (form.hidden) return;
      const d = Math.round(field.valueAsNumber * 10) / 10;
      if (!Number.isFinite(d)) return say('اكتب المسافة بين الطرفين بالمليمتر.');
      const error = d - expected();
      if (Math.abs(error) > 0.55) return say('قراءتك للمسافة ' + (error > 0 ? 'أكبر' : 'أصغر') + ' من الصحيح. كل قسم صغير 1 مم.');
      // 点距以 0.1 mm 记下，速度以 0.001 m/s 入表。
      const v = Math.round(Math.round(d * 10) / 2) / 1000,
        t = (count + 1) / 10;
      values.push({ index: which, t, v });
      const formula = (d / 1000).toFixed(4) + ' m ÷ 0.20 s ≈ ' + v.toFixed(3) + ' m/s';
      result.textContent = 'الشريط ' + (which + 1) + ' · ' + t.toFixed(2) + ' s: ' + formula;
      rows.add([masses[which], t.toFixed(2), d.toFixed(1), v.toFixed(3)]);
      tableBox.hidden = false;
      count++;
      let feedback = ': القراءة صحيحة.';
      if (count === 3) {
        feedback = 'قِست على هذا الشريط ثلاث لحظات، والسرعة تزداد في كل مرة.';
        if (which < 2) {
          which++;
          count = 0;
        } else {
          count = 2;
          bar.done('read');
          leave();
          graph.set(values);
          graph.canvas.hidden = false;
          ui.fold(false);
          ui.el.querySelector('.p-body').scrollTop = 0;
        }
      }
      drawTape();
      showForm();
      say(feedback);
    }
    function onPoint(ok, n) {
      if (!ok) return say('هذا الموضع لا يطابق القراءة.');
      plotted = n;
      if (plotted === values.length) bar.done('plot');
      say(plotted % 3 === 0 && !bar.finished ? 'النقاط الثلاث لهذا الشريط قريبة من مستقيم واحد.' : '');
    }
    const canGrabCart = () =>
      !returning && (state === 'position' || state === 'ready' || canReturn()) && !canRead() && !bar.has('read');
    const cartDrag = {
      obj: cartPick,
      anchor: rig.cart,
      keepOffset: true,
      plane: 'xy',
      offset: 0,
      enabled: canGrabCart,
      hint: () =>
        canGrabCart()
          ? hint(state === 'position' ? 'اسحب نحو اليمين: ضع العربة في مكانها' : canReturn() ? 'اسحب نحو اليمين: بدّل الشريط' : 'انقر: أفلِت العربة')
          : '',
      onStart: enter,
      onTap: release,
      onDrag(p) {
        if (state === 'position') drawRig(clamp(START - p.x, 0, TRAVEL));
        else if (canReturn()) {
          rig.setPaperVisible(false);
          drawRig(clamp(START - p.x, 0, TRAVEL));
        }
      },
      onEnd(moved) {
        if (!moved) return;
        if (state === 'position') {
          if (rig.cart.position.x >= START - 0.009) {
            state = 'ready';
            drawRig();
            say();
          } else {
            returning = { cart: true, from: START - rig.cart.position.x, to: 0.072, t: 0 };
            say('العربة لم تصل إلى جانب المؤقّت بعد.');
          }
          return;
        }
        if (!canReturn()) return;
        if (rig.cart.position.x >= START - 0.009) resetCart();
        else {
          returning = { cart: true, from: START - rig.cart.position.x, to: TRAVEL, t: 0 };
          say('العربة لم تعد إلى نقطة البداية بعد.');
        }
      },
    };
    const seat = () => new THREE.Vector3(-0.324, HOOK_START - TRAVEL - 0.058 * HANGER_SCALE + (load + 1.5) * DISC, 0);
    const massDrags = discs.slice(1).map(({ mesh, home }, j) => {
      const i = j + 1;
      // 运输平面经过待取槽码和挂钩。沿鼠标视线与平面求交，保持实际抓取偏移。
      let offset;
      function onPlane(p) {
        const cam = base.worldToLocal(ctx.camera.getWorldPosition(new THREE.Vector3()));
        const dir = p.clone().sub(cam),
          target = seat(),
          slope = (target.y - home.y) / (target.z - home.z);
        const k = (home.y - cam.y + slope * (cam.z - home.z)) / (dir.y - slope * dir.z);
        return cam.addScaledVector(dir, k);
      }
      const enabled = () => needMass() && !returning && i === load + 1;
      return {
        obj: mesh,
        plane: 'xz',
        offset: home.y,
        enabled,
        hint: () => (enabled() ? hint('اسحب: علّق ثقلاً إضافياً') : ''),
        onStart(p) {
          offset = p ? home.clone().sub(onPlane(p)) : new THREE.Vector3();
        },
        onDrag(p) {
          mesh.position.copy(onPlane(p).add(offset));
          mesh.position.y = Math.max(DISC / 2, mesh.position.y);
        },
        onEnd(moved) {
          if (!moved) return;
          if (mesh.position.distanceTo(seat()) < 0.034) {
            added = true;
            load++;
            mountDisc(i);
            say();
          } else {
            returning = { mesh, home, from: mesh.position.clone(), t: 0 };
            say('الثقل لم يُعلَّق في الخطاف.');
          }
        },
      };
    });
    const pointer = draggable(base, [cartDrag, ...massDrags], {
      tip: ctx.tag('', 'pill'),
      taps: [
        {
          obj: rig.switchPick,
          enabled: () => state === 'ready' || powered,
          hint: () =>
            state === 'ready' || powered ? hint(powered ? 'انقر: افصل التيار' : 'انقر: شغّل التيار') : '',
          onTap: toggle,
        },
        {
          obj: tape.mesh,
          enabled: () => canRead() && (!near || sheet().origin == null),
          hint: () =>
            canRead() && (!near || sheet().origin == null)
              ? hint(near ? 'انقر على نقطة حبر: اختر بداية التوقيت' : 'انقر: كبّر الشريط')
              : '',
          onTap(ray) {
            if (!near) inspect();
            else chooseOrigin(ray ? tape.hit(ray) : -1);
          },
        },
      ],
    });
    function reset() {
      if (near) leave();
      load = which = count = plotted = 0;
      added = powered = false;
      returning = null;
      sheets.length = values.length = 0;
      state = 'position';
      run = newRun(0);
      bar.undo(...steps.map((s) => s[0]));
      discs.forEach((_, i) => mountDisc(i));
      rig.setPaperVisible(true);
      drawRig(0.072);
      drawTape();
      inventory();
      showForm();
      if (ui) {
        rows.clear();
        tableBox.hidden = true;
        result.textContent = '';
        graph.set([]);
        graph.canvas.hidden = true;
        ui.relock();
        ui.fold(false);
      }
      say();
    }
    reset();
    function update(dt) {
      const scale = bar.update(dt);
      if (returning) {
        const r = returning;
        r.t = Math.min(1, r.t + dt / 0.4);
        const k = 1 - (1 - r.t) ** 2;
        if (r.cart) drawRig(r.from + (r.to - r.from) * k);
        else r.mesh.position.lerpVectors(r.from, r.home, k);
        if (r.t === 1) {
          if (r.cart) rig.setPaperVisible(true);
          returning = null;
        }
      }
      if (state !== 'running') return;
      const before = run.marks.length;
      advance(run, dt * scale);
      drawRig();
      if (run.marks.length !== before) drawTape();
      if (run.t >= run.end) {
        state = 'stopped';
        if (powered) say();
        else save();
      }
    }
    function qaRead(wrong) {
      if (!canRead() || form.hidden) throw Error('لم يُختَر الشريط وبداية التوقيت بعد');
      field.value = (expected() + (wrong ? 5 : 0)).toFixed(1);
      form.querySelector('button').click();
    }
    const sw = (name) => ({ name, tap: rig.switchPick });
    function qaStop(endState) {
      // 质检按正常帧推进小车，直到停车；用本次行程时长限制帧数。
      const maxFrames = Math.ceil(run.end * 60) + 1;
      for (let frame = 0; state === 'running' && frame < maxFrames; frame++) update(1 / 60);
      if (state !== endState) throw Error('حالة العربة ' + state + '، والمتوقع ' + endState);
    }
    const rewind = () => ({
      name: 'إعادة العربة وتبديل الشريط',
      drag: cartPick,
      to: () => new THREE.Vector3(START, TRACK_TOP, 0),
    });
    const pickOrigin = () => {
      const i = sheet().run.marks.findIndex((_, j) => eligible(sheet().run, j)) + 1;
      return i;
    };
    function hangMass(i) {
      const drag = massDrags[i - 1];
      const [step] = qaFlow(pointer, [{ name: 'تعليق ثقل إضافي', drag: drag.obj, to: seat }]);
      step.run = () => {
        if (!drag.enabled()) throw Error('لا يمكن تعليق ثقل إضافي الآن');
        drag.onStart(discs[i].home);
        drag.onDrag(seat());
        drag.onEnd(true);
        if (load !== i) throw Error('الثقل لم يُعلَّق في الخطاف');
      };
      return step;
    }
    const qa = [
      { ...rewind(), name: 'سحب العربة إلى جانب المؤقّت' },
      { name: 'نسيان تشغيل التيار', tap: cartPick, wait: 0 },
      {
        name: 'تحقق من الشريط الفارغ',
        run() {
          qaStop('bad');
          if (run.marks.length) throw Error('خطأ في الشريط الفارغ');
        },
      },
      rewind(),
      ...masses.flatMap((_, i) => [
        ...(i ? [hangMass(i), rewind()] : []),
        sw('تشغيل التيار'),
        { name: 'إفلات العربة', tap: cartPick, wait: 0 },
        { name: 'انتظار توقف العربة', run: () => qaStop('stopped') },
        sw('قطع التيار وحفظ الشريط'),
      ]),
      { name: 'الاقتراب من الشريط الأول', tap: tape.mesh },
      ...masses.flatMap((_, i) => [
        {
          name: 'اختيار بداية التوقيت',
          run() {
            chooseOrigin(pickOrigin());
          },
        },
        ...(!i
          ? [
              {
                name: 'قراءة خاطئة للمسطرة المليمترية',
                run() {
                  qaRead(true);
                  if (values.length || !message.includes('أكبر من الصحيح')) throw Error('لم يُنبَّه إلى القراءة الخاطئة');
                },
              },
            ]
          : []),
        ...[1, 2, 3].map((n) => ({ name: 'قراءة سرعة النقطة ' + n + '', run: () => qaRead(false) })),
      ]),
      {
        name: 'رسم النقاط من تسع مجموعات قراءات',
        run() {
          if (values.length !== 9 || bar.current !== 'plot') throw Error('تسجيل الأشرطة ناقص');
          graph.mark(0, 0);
          if (plotted) throw Error('دخلت نقطة خاطئة في الخط البياني');
          for (const r of values) graph.mark(...graph.point(r));
          if (!bar.finished) throw Error('الخط البياني للسرعة لم يكتمل');
        },
      },
      {
        name: 'كشف الاستنتاج',
        run() {
          ui.go(2);
          ui.el.querySelector('.flap-front').click();
        },
      },
    ].map((step) => (step.mouse ? step : qaFlow(pointer, [step])[0]));
    // 质检鼠标落在真实墨点上，沿用学生的纸带射线拾取。
    for (const q of qa.filter((q) => q.name === 'اختيار بداية التوقيت')) {
      const spot = new THREE.Mesh(new THREE.PlaneGeometry(0.001, 0.001));
      spot.visible = false;
      base.add(spot);
      q.mouse = {
        kind: 'tap',
        get obj() {
          spot.position.copy(base.worldToLocal(tape.localDot(pickOrigin())));
          return spot;
        },
      };
    }
    return {
      group: root,
      size: { w: 0.82, d: 0.36, h: TRACK_TOP + 0.09 },
      view: { elev: 33, azim: -8, frameMargin: 1.02 },
      pointer,
      toggles: ['steps'],
      reset,
      update,
      mount(panel) {
        ui = panel;
        // 给结论页的印章留出纸面，书名和页码完整可读。
        ui.el.querySelector('.answer').style.paddingBottom = '88px';
        bar.attach({ ...ui, need: () => {} });
        ui.status('كيف تتغير سرعة العربة مع الزمن وهي يجرّها ثقل معلّق؟');
        archive = h('p', { class: 'note' });
        result = h('p', { class: 'note', 'aria-live': 'polite' });
        field = h('input', {
          type: 'number',
          step: 'any',
          inputmode: 'decimal',
          required: true,
          style: 'width:6em',
        });
        form = h(
          'form',
          {
            hidden: true,
            onsubmit(e) {
              e.preventDefault();
              submit();
            },
          },
          h('label', {}, 'المسافة بين النقطتين / مم　', field),
          h('button', { class: 'go', type: 'submit' }, 'سجّل المسافة'),
        );
        rows = table(['الثقل المعلّق / غ', 't / s', 'المسافة بين النقطتين / مم', 'v / (m/s)']);
        tableBox = rows.el;
        tableBox.hidden = true;
        graph = speedGraph(onPoint);
        graph.set([]);
        graph.canvas.hidden = true;
        tapeDetail = h('div', { style: 'overflow-x:auto' }, tape.canvas);
        tapeDetail.hidden = true;
        tape.canvas.style.cssText = 'display:block;width:185%;max-width:none;height:auto';
        tape.canvas.onclick = (event) => {
          const rect = tape.canvas.getBoundingClientRect();
          chooseOrigin(tape.dotAt((event.clientX - rect.left) * tape.canvas.width / rect.width, (event.clientY - rect.top) * tape.canvas.height / rect.height));
        };
        ui.controls.append(archive, tapeDetail, form, result, graph.canvas);
        ui.data.append(tableBox, buttons([{ text: 'إعادة كل شيء', ghost: true, onClick: reset }]).el);
        ui.notes.append(
          h(
            'p',
            { class: 'note' },
            'في النموذج كتلة العربة 450 غ، واللوح أفقي، وتُهمل المقاومة وكتلة الخيط والخطاف. تواتر التنقيط \u206650 Hz\u2069.',
          ),
        );
        say();
      },
      dispose() {
        rig.dispose();
        tape.dispose();
        pointer.dispose();
        bar.dispose();
        textures.forEach((t) => t.dispose());
      },
      debug: {
        bar,
        qa,
        get S() {
          return { load, state, powered, near, which, count, plotted, origin: sheet()?.origin };
        },
        dot: (i) => tape.localDot(i),
      },
    };
  },
};
