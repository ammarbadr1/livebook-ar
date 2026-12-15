// 选择性必修第一册第 17–19 页，图 1.4-1 至图 1.4-4。
import * as THREE from 'three';
import { draggable, clamp } from './kit/interact.js';
import { inviteRing } from './kit/invite.js';
import { show } from '../ui/prefs.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { table, h } from './kit/ui.js';
import { FLAG_WIDTH, gliderTrial } from './kit/momentum.js';
import { springRelease } from './kit/momentumSpring.js';
import { TRACK_Y } from './kit/momentumRig.js';
import { momentumBench, point, panSeat, coilHome, freeLength, springSeat } from './kit/momentumBench.js';

const names = ['المنزلقة أ', 'المنزلقة ب'];
const modes = ['الارتداد', 'الالتصاق', 'الانفصال بالنابض'];
const stages = [
  ['mass', 'زِن المنزلقتين'],
  ['level', 'شغّل الهواء وسوِّ السكة'],
  ['elastic', 'الارتداد'],
  ['stick', 'الالتصاق'],
  ['spring', 'الانفصال بالنابض'],
];
const homeX = [-0.46, 0];
const springX = [-0.118, 0.096];
const squeeze = 0.05;
const tiltGain = 0.12;
const tms = (e) => Number(((e.exit - e.enter) * 1000).toFixed(1));
const atRail = (x) => point(x, TRACK_Y, 0);
const eventName = (e) => (e.stage ? 'بعد التصادم: ' : 'قبل التصادم: ') + names[e.glider];
const gateName = (i) => (i ? 'البوابة اليمنى' : 'البوابة اليسرى');
const kg = (m) => (m / 1000).toFixed(3);

export default {
  id: 'momentum',
  fig: '',
  title: 'التحقق من مبدأ انحفاظ كمية الحركة',
  stampText: 'تحقق',
  predict: {
    q: 'منزلقتان مختلفتا الكتلة تتصادمان على سكة هوائية أفقية. إذا التصقتا بعد التصادم، فكيف تتغير كمية الحركة الكلية للمنزلقتين؟',
    options: ['أصغر مما قبل التصادم', 'تساوي تقريباً ما قبل التصادم', 'أكبر مما قبل التصادم'],
    answer: 1,
  },
  conclusion: {
    page: 17,
    rect: [64.26, 479.57, 378.34, 542.0],
    quote:
      'تبيّن النظرية والتجربة أن الجملة التي لا تخضع لقوى خارجية، أو محصلة القوى الخارجية المؤثرة فيها صفر، تبقى كمية حركتها الكلية ثابتة. وهذا هو مبدأ انحفاظ كمية الحركة.',
    why: 'المنزلقتان تشكّلان جملة. والوسادة الهوائية تنقص الاحتكاك، وبعد تسوية السكة تكون محصلة القوى الخارجية على امتداد السكة صفراً تقريباً. ونختار جهة اليمين موجبة، فتُجمع كميتا حركة المنزلقتين مع إشارتيهما.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const rig = momentumBench(),
      { group, carts, cartPicks, timers } = rig;
    const root = new THREE.Group().add(group);
    const phoneStyle = h(
      'style',
      {},
      `.board .momentum-note, .momentum-totals .note { font-size:14px; line-height:1.5; color:#354750; }
      @media (max-width:760px) {
      body.lesson-on #viewctl { top:52px; bottom:auto; flex-direction:row; align-items:center; }
      #viewctl .lesson-community { margin:0; padding:0; border:0; }
      .lbar.do { flex-wrap:wrap; row-gap:2px; }
      .lbar.do .lb-main { flex:1 1 calc(100% - 45px); }
      .lbar.do .lb-steps { margin-left:31px; max-width:none; }
    }`,
    );
    let ui,
      aim,
      near = null,
      ballast,
      pan,
      masses,
      air,
      tilt,
      drift,
      leftDrift,
      held,
      settle,
      round,
      run,
      time,
      passed;
    let events, readings, placed, sleeves, coilOn, tied, ray, returning;
    let tieStartZ, lastDragZ;
    // 木座上的小件也要在器材高度显示步骤光圈。
    const ring = inviteRing(group, { ground: 0.004 });
    const bar = lessonBar({
      ...ctx,
      back: leave,
      steps: stages.map(([id, title]) => ({ id, title, todo: title, target: () => aim })),
    });
    const data = table(['كمية الحركة الكلية<br>\u2066kg·m/s\u2069', 'قبل التصادم', 'بعد التصادم', 'القيمة المطلقة للفرق'], {
      note: 'يقرأ المؤقّت حتى \u20660.1 ms\u2069 فقط، فقد تختلف كمية الحركة الكلية المحسوبة قليلاً. وكمية الحركة الكلية والفرق في الجدول محسوبان بالسرعات غير المقرّبة.',
    });
    data.el.classList.add('momentum-totals');
    const speeds = table(['المنزلقة', 'Δt / ms', 'v / (m/s)']);
    const massLine = h('p', { class: 'note', style: 'font-size:15px;color:#354750' }),
      formula = h('p', { class: 'note', style: 'font-size:15px;line-height:1.6;color:#354750' }),
      archive = h('div');
    const numeric = (label) =>
      h('input', {
        type: 'number',
        step: 'any',
        inputmode: 'decimal',
        'aria-label': label,
        style: 'width:6.2em;padding:4px',
      });
    const value = numeric('قراءة الجهاز'),
      before = numeric('كمية الحركة الكلية قبل التصادم'),
      after = numeric('كمية الحركة الكلية بعد التصادم');
    const unit = h('span'),
      dir = h(
        'select',
        { 'aria-label': 'جهة الحركة' },
        h('option', { value: '' }, 'جهة الحركة'),
        h('option', { value: '1' }, 'نحو اليمين'),
        h('option', { value: '-1' }, 'نحو اليسار'),
      );
    function form(kids, label, action) {
      return h(
        'form',
        {
          onsubmit: (e) => {
            e.preventDefault();
            action();
          },
          style: 'margin:8px 0',
        },
        ...kids,
        h('button', { class: 'go', type: 'submit' }, label),
      );
    }
    const readForm = form([h('label', {}, unit, ' ', value), ' ', dir], 'سجّل القراءة', read);
    const pForm = form(
      [h('div', {}, h('label', {}, 'قبل التصادم ', before)), h('div', {}, h('label', {}, 'بعد التصادم ', after))],
      'تحقق من كمية الحركة الكلية',
      compare,
    );
    const local = (obj) => group.worldToLocal(obj.getWorldPosition(point(0, 0, 0)));
    function tell(s, obj = null) {
      aim = near === null ? obj : null;
      bar.say(s);
    }
    function mark(x) {
      rig.marker.visible = x !== null;
      if (x !== null) rig.marker.position.x = x;
    }
    const springRound = () => round === 2;
    const onScale = () => pan !== null;
    const pendingEvent = () => events[readings.length];
    function measured() {
      return run && passed === run.events.length;
    }
    function updateForms() {
      const event = pendingEvent();
      const weighing = bar.current === 'mass' && onScale() && masses[pan] === null;
      readForm.hidden = !(weighing || (measured() && event && near === event.gate));
      unit.textContent = weighing ? names[pan] + ': الكتلة \u2066/ g\u2069' : (event ? eventName(event) : '') + ' / ms';
      dir.hidden = weighing;
      pForm.hidden = !(measured() && !event && !bar.finished);
      speeds.el.hidden = bar.finished || !readings.length;
      data.el.hidden = !data.rows.length;
    }
    function guide(prefix = '') {
      mark(null);
      updateForms();
      const say = (s, obj) => tell(prefix + s, obj);
      if (bar.finished) return say('تحققت المجموعات الثلاث، فيمكنك كشف نص الكتاب.');
      if (bar.current === 'mass') {
        if (ballast === null) return say('اسحب الثقل \u2066100 g\u2069 إلى أي من المنزلقتين، لتختلف كتلتاهما.', rig.weight);
        if (onScale()) {
          if (masses[pan] === null) return say('اقرأ الكتلة الكلية من شاشة الميزان، مع احتساب الثقل.', rig.lcd);
          mark(homeX[pan]);
          return say('أعِد ' + names[pan] + ' بعد وزنها إلى علامة المثلث على السكة.', carts[pan]);
        }
        const i = masses.indexOf(null);
        return say('اسحب ' + names[i] + ' إلى كفة الميزان في الأمام، لتقيس كتلتها التي ستدخل بها التصادم.', carts[i]);
      }
      if (bar.current === 'level') {
        if (!air) return say('انقر لتشغيل مصدر الهواء فينقص الاحتكاك، وارصد هل تنزلق المنزلقة ب وحدها بعد إفلاتها.', rig.power);
        if (tilt !== 0)
          return say(near === 'level' ? 'اسحب عجلة التسوية الذهبية للأعلى وللأسفل، حتى تتوسط الفقاعة.' : 'السكة مائلة، فتنزلق المنزلقة ب نحو الأخفض. انقر على عجلة التسوية الذهبية لتقترب، أو اسحبها للأعلى وللأسفل حتى تتوسط الفقاعة.', rig.screw);
        if (near === 'level') return say('توسطت الفقاعة. عُد إلى المنظر الكامل، وأفلت المنزلقة ب لتتحقق هل السكة أفقية.');
        if (!settle) {
          mark(0);
          return say('اسحب المنزلقة ب إلى ما بين البوابتين ثم أفلتها. فإذا بقيت في مكانها، فالسكة مسوّاة.', carts[1]);
        }
        return say('ارصد هل تبقى المنزلقة ب في مكانها بعد إفلاتها.');
      }
      if (run) {
        if (!measured())
          return say(
            springRound()
              ? 'تنفصل المنزلقتان من السكون باتجاهين متعاكسين، فانتبه إلى البوابة التي تمر بها كل منهما.'
              : 'تمر المنزلقة أ أولاً بالبوابة اليسرى. انظر إلى أين تذهب كل منهما بعد التصادم، وأيهما تمر بالبوابة أولاً.',
          );
        const e = pendingEvent();
        if (e) {
          const prompt = 'اقرأ زمن حجب الضوء — ' + eventName(e) + '.';
          if (near === null) return say(prompt + 'انقر على المؤقّت الذي مرّت به.', timers[e.gate].screen);
          if (near !== e.gate) return say('لا يوجد في هذه البوابة تسجيل لهذه المرة. عُد إلى المنظر الكامل، وابحث عن البوابة التي مرّت بها — ' + eventName(e) + '.');
          return say(prompt + 'ترقّم القراءات في البوابة الواحدة بحسب ترتيب المرور؛ ونختار جهة اليمين موجبة.');
        }
        return say('اضرب كتلة كل منزلقة في سرعتها مع إشارتها واجمع، واكتب كمية الحركة الكلية قبل التصادم وبعده (إلى ثلاثة أرقام بعد الفاصلة).');
      }
      if (springRound() && sleeves.some(Boolean)) {
        const i = sleeves.indexOf(true);
        return say('اسحب أولاً شريط اللاصق لـ' + names[i] + ' عائداً إلى القاعدة الخشبية اليمنى، لتحرّر المكان بين المنزلقتين.', rig.sleeves[i]);
      }
      const i = placed.indexOf(false);
      if (i !== -1) {
        const x = (springRound() ? springX : homeX)[i];
        mark(x);
        return say('اسحب ' + names[i] + ' إلى علامة المثلث وأوقفها، استعداداً لـ' + modes[round] + '.', carts[i]);
      }
      if (round === 1 && !sleeves.every(Boolean)) {
        const i = sleeves.indexOf(false);
        return say('اسحب شريط اللاصق لـ' + names[i] + ' إلى طرفها المواجه للمنزلقة الأخرى، لتلتصقا عند التصادم.', rig.sleeves[i]);
      }
      if (springRound()) {
        if (!coilOn) return say('ضع النابض الخفيف الموجود على القاعدة الخشبية بين المنزلقتين.', rig.coil);
        if (!tied) {
          if (tieStartZ !== null) return say('تابع الضغط على المنزلقة أ، واسحبها نحو جهة الميزان، لتشدّ الحلقة.');
          mark(springX[0] + squeeze);
          return say('ادفع المنزلقة أ نحو اليمين لتضغط النابض، وأبقِ الضغط عند العلامة.', carts[0]);
        }
        if (held) return say('شُدّ الخيط، فيمكنك الإفلات.');
        return say('المنزلقتان مثبتتان بخيط، وكلتاهما ساكنة. انقر على الخيط لتحاكي حرقه، وارصد الجهة بعد الانفصال.', rig.thread);
      }
      return say('سكنت المنزلقة ب. ادفع المنزلقة أ نحو اليمين بلطف، وأفلتها قبل البوابة اليسرى، ليمر حاجب الضوء بالبوابة الضوئية بحرية.', carts[0]);
    }
    function closeView() {
      if (near !== null) ctx.back();
      near = null;
      bar.near(false);
    }
    function leave() {
      closeView();
      guide();
    }
    function inspect(obj, which, dist) {
      near = which;
      bar.near(true);
      ctx.look(local(obj).toArray(), which === 'level' ? [0, 0.8, 1] : [0, 1, 0.22], ctx.camera.aspect < 1 ? dist * 1.35 : dist, leave);
      guide();
    }
    function clearEntry() {
      value.value = '';
      dir.value = '';
      before.value = '';
      after.value = '';
    }
    function resetTrial() {
      run = null;
      time = passed = 0;
      events = [];
      readings = [];
      speeds.clear();
      clearEntry();
      formula.textContent = '';
      timers.forEach((_, i) => {
        rig.timer(i, []);
        rig.gateLight(i, false);
      });
    }
    function reset() {
      closeView();
      bar.undo(...stages.map(([id]) => id));
      masses = [null, null];
      pan = ballast = null;
      round = 0;
      air = held = coilOn = tied = false;
      tieStartZ = null;
      settle = drift = leftDrift = 0;
      tilt = 0.006;
      sleeves = [false, false];
      placed = [true, true];
      returning = null;
      rig.level(tilt);
      rig.air(false);
      rig.weigh(0);
      carts.forEach((c, i) => {
        rig.rail.add(c);
        c.rotation.set(0, 0, 0);
        c.position.copy(atRail(homeX[i]));
        rig.setSleeve(i, false);
      });
      rig.springPads.forEach((o) => (o.visible = false));
      rig.massAt(null);
      rig.coil.position.copy(coilHome);
      rig.coil.scale.x = 1;
      rig.thread.visible = false;
      archive.replaceChildren();
      data.clear();
      massLine.textContent = 'المنزلقة أ — kg　المنزلقة ب — kg';
      resetTrial();
      ui?.relock();
      guide();
    }
    function setLevel(slope) {
      tilt = Math.abs(slope) < 0.0014 ? 0 : clamp(slope, -0.012, 0.012);
      rig.level(tilt);
      settle = 0;
      guide();
    }
    function recordMass() {
      const grams = value.valueAsNumber,
        actual = 200 + (pan === ballast ? 100 : 0);
      if (grams !== actual) return tell('اقرأ الشاشة أمام كفة الميزان، والوحدة g. وعندما يكون الثقل على المنزلقة، يكون الميزان قد احتسبه.');
      masses[pan] = grams;
      massLine.textContent = names
        .map((n, i) => n + ' ' + (masses[i] === null ? '—' : kg(masses[i]) + ' kg'))
        .join('　');
      closeView();
      clearEntry();
      guide('الكتلة المقيسة ' + grams + ' g.');
    }
    function startTrial(launch) {
      const m = masses.map((v) => v / 1000),
        xs = carts.map((c) => c.position.x);
      run = springRound()
        ? springRelease(m, xs, squeeze)
        : gliderTrial({ m1: m[0], m2: m[1], launch, restitution: round === 0 ? 1 : 0, x1: xs[0], x2: xs[1] });
      // 学生按实际的过门顺序读，光电门本身只编号和计时。
      events = run.events.slice();
      rig.thread.visible = false;
      guide();
    }
    function momentum() {
      const byStage = [[null, null], [null, null]];
      for (const r of readings) byStage[r.event.stage][r.event.glider] = r;
      const terms = byStage.map((pair) =>
        pair.map((r, i) => {
          const velocity = r ? '(' + (r.speed < 0 ? '−' : '') + '10/' + r.dt.toFixed(1) + ')' : '0';
          return kg(masses[i]) + ' × ' + velocity;
        }).join(' + '),
      );
      const total = (speedOf) => byStage.map((pair) =>
        pair.reduce((sum, r, i) => sum + (r ? (masses[i] / 1000) * speedOf(r) : 0), 0),
      );
      return { terms, sums: total((r) => r.speed), displayedSums: total((r) => Number(r.speed.toFixed(3))) };
    }
    function read() {
      if (bar.current === 'mass' && onScale() && masses[pan] === null) return recordMass();
      const e = pendingEvent();
      if (!e || near !== e.gate || !measured()) return;
      const dt = value.valueAsNumber,
        sign = Number(dir.value);
      const j = run.events.filter((a) => a.gate === e.gate).indexOf(e) + 1;
      if (dt !== tms(e)) return tell('انظر إلى ' + gateName(e.gate) + '، السطر ' + j + '، وانقل عدد الميلي ثانية، إلى رقم واحد بعد الفاصلة.');
      if (sign !== e.direction)
        return tell(
          'قراءة الزمن صحيحة.' + eventName(e) + (e.direction > 0 ? 'مرّت بالبوابة نحو اليمين، فالسرعة موجبة.' : 'مرّت بالبوابة نحو اليسار، فالسرعة سالبة.'),
        );
      const speed = (sign * FLAG_WIDTH * 1000) / dt;
      readings.push({ event: e, dt, speed });
      speeds.add([eventName(e), dt.toFixed(1), speed.toFixed(3)]);
      formula.textContent =
        'v ≈ ' + (sign < 0 ? '−' : '') + '10 / ' + dt.toFixed(1) + ' ≈ ' + speed.toFixed(3) + ' m/s';
      closeView();
      clearEntry();
      if (!pendingEvent()) {
        const { terms } = momentum();
        formula.append(h('br'), 'قبل التصادم　' + terms[0], h('br'), 'بعد التصادم　' + terms[1], h('br'), 'وحدة كمية الحركة الكلية \u2066kg·m/s\u2069');
      }
      guide(eventName(e) + (sign < 0 ? 'نحو اليسار، فالسرعة سالبة.' : 'نحو اليمين، فالسرعة موجبة.'));
    }
    function compare() {
      if (!measured() || pendingEvent() || bar.finished) return;
      const { sums, displayedSums, terms } = momentum(),
        inputs = [before, after];
      for (let i = 0; i < 2; i++) {
        const answer = inputs[i].valueAsNumber;
        if (![sums[i], displayedSums[i]].some((sum) => Math.abs(answer - sum) <= 0.0005 + 1e-12))
          return tell((i ? 'بعد التصادم: ' : 'قبل التصادم: ') + 'كمية الحركة الكلية: اضرب kg في m/s، واجمع الحدين مع إشارتيهما.');
      }
      const result = sums.map((sum) => sum.toFixed(3).replace(/^-0\.000$/, '0.000'));
      const difference = Math.abs(sums[1] - sums[0]);
      data.add([modes[round], ...result, difference < 1e-12 ? '0' : String(Number(difference.toPrecision(2)))]);
      archive.append(
        h(
          'details',
          {},
          h('summary', {}, modes[round] + ' · قراءات محاكاة'),
          speeds.el.cloneNode(true),
          h(
            'p',
            { class: 'note' },
            'قبل التصادم　' + terms[0] + ' ≈ ' + result[0],
            h('br'),
            'بعد التصادم　' + terms[1] + ' ≈ ' + result[1] + ' kg·m/s',
          ),
        ),
      );
      const msg = springRound()
        ? 'لكل من المنزلقتين كمية حركة، بجهتين متعاكستين، ومجموعهما ما زال صفراً تقريباً.'
        : modes[round] + 'كمية الحركة الكلية للمنزلقتين بعد التصادم تساوي تقريباً ما قبله.';
      bar.done(stages[round + 2][0]);
      if (bar.finished) {
        pForm.hidden = true;
        readForm.hidden = true;
        speeds.el.hidden = true;
        formula.textContent = '';
        data.el.hidden = false;
        return guide(msg);
      }
      round++;
      placed = [false, false];
      resetTrial();
      guide(msg);
    }
    // 秤盘、收纳座都在轨道前方。沿经过原位和落点的斜面拖动；
    // 射线与该平面的交点随手指移动，提起或放下的高度也随之改变。
    function carry(obj, pick, enabled, destinations, onPlace, hint) {
      let origin, plane, offset, owner;
      const hit = () => {
        if (!ray) return null;
        const p = ray.ray.intersectPlane(plane.clone().applyMatrix4(group.matrixWorld), point(0, 0, 0));
        return p && group.worldToLocal(p);
      };
      return {
        obj: pick,
        anchor: obj,
        keepOffset: true,
        enabled: () => !returning && enabled(),
        hint,
        onStart() {
          owner = obj.parent;
          origin = local(obj);
          const to = destinations()[0];
          const dy = to.y - origin.y,
            dz = to.z - origin.z;
          const normal = Math.abs(dz) > 0.005 ? point(0, 1, -dy / dz).normalize() : point(0, 1, 0);
          plane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, origin);
          const p = hit();
          offset = p && origin.clone().sub(p);
        },
        onDrag(pos) {
          const p = hit();
          group.attach(obj);
          obj.position.copy(p && offset ? p.add(offset) : pos);
        },
        onEnd(moved) {
          if (!moved) return;
          const p = local(obj),
            targets = destinations(),
            index = targets.findIndex((t) => p.distanceTo(t) < 0.046);
          if (!cancelled && index !== -1) {
            onPlace(index);
            return;
          }
          returning = { obj, owner, from: p, to: origin, t: 0 };
          guide('لم تستقر، فعادت الأداة إلى مكانها.');
        },
      };
    }
    const free = () => near === null && !run && !bar.finished;
    const cartPos = (i, at) => group.worldToLocal(rig.rail.localToWorld(atRail(at)));
    function weighItem(i) {
      const to = () => (onScale() ? cartPos(i, homeX[i]) : panSeat);
      return carry(
        carts[i],
        cartPicks[i],
        () =>
          free() &&
          bar.current === 'mass' &&
          ballast !== null &&
          (pan === i ? masses[i] !== null : !onScale() && masses[i] === null),
        () => [to()],
        () => {
          if (onScale()) {
            rig.rail.add(carts[i]);
            carts[i].rotation.set(0, 0, 0);
            carts[i].position.copy(atRail(homeX[i]));
            pan = null;
            rig.weigh(0);
            if (masses.every((v) => v !== null)) bar.done('mass');
            guide('أُعيدت المنزلقة.');
          } else {
            group.attach(carts[i]);
            carts[i].position.copy(panSeat);
            carts[i].rotation.set(0, 0, 0);
            pan = i;
            rig.weigh(200 + (ballast === i ? 100 : 0));
            inspect(rig.lcd, 'mass', 0.4);
          }
        },
        () => (onScale() ? 'اسحب: أعِدها إلى السكة' : 'اسحب: ضعها على الكفة'),
      );
    }
    function sleeveItem(i) {
      const remove = () => springRound();
      return carry(
        rig.sleeves[i],
        rig.sleevePicks[i],
        () => free() && ((round === 1 && placed.every(Boolean) && !sleeves[i]) || (remove() && sleeves[i])),
        () => [remove() ? rig.sleeveHome[i] : group.worldToLocal(rig.face(i))],
        () => {
          sleeves[i] = !remove();
          rig.setSleeve(i, sleeves[i]);
          rig.springPads[i].visible = remove();
          guide(sleeves[i] ? 'أُلصق الشريط اللاصق.' : 'نُزع الشريط اللاصق.');
        },
        () => (remove() ? 'اسحب: انزع الشريط اللاصق' : 'اسحب: ألصق الشريط اللاصق'),
      );
    }
    let cancelled = false;
    let cartStart, lastX, lastMove, firstMove, tiltStart;
    const railReady = () => free() && bar.has('level') && !returning && (!springRound() || !sleeves.some(Boolean));
    function springShape() {
      const left = carts[0].position.x + 0.055,
        right = carts[1].position.x - 0.055;
      rig.coil.position.set((left + right) / 2, springSeat.y, 0);
      rig.coil.scale.x = clamp((right - left) / freeLength, 0.15, 1);
    }
    function lowerThread(fraction) {
      const a = -0.48 * (1 - fraction);
      rig.thread.rotation.z = a;
      rig.thread.scale.z = 1 + 0.7 * (1 - fraction);
      rig.thread.position.set(0.14 * (1 - Math.cos(a)), TRACK_Y + 0.004 - 0.14 * Math.sin(a), 0);
    }
    function compress(p) {
      const cart = carts[0], stop = springX[0] + squeeze;
      if (tieStartZ === null) {
        const last = cart.position.x;
        cart.position.x = clamp(p.x, springX[0], stop);
        springShape();
        if (cart.position.x >= stop - 0.001) {
          const fraction = clamp((stop - last) / Math.max(0.001, p.x - last), 0, 1);
          tieStartZ = lastDragZ + fraction * (p.z - lastDragZ);
          cart.position.x = stop;
          springShape();
          guide();
        }
      }
      lastDragZ = p.z;
      if (tieStartZ === null || tied) return;
      const fraction = clamp((p.z - tieStartZ) / 0.067, 0, 1);
      lowerThread(fraction);
      if (fraction === 1) {
        tied = true;
        guide();
      }
    }
    function railItem(i) {
      const preparing = () => !placed[i];
      return {
        obj: cartPicks[i],
        plane: 'xz',
        offset: TRACK_Y,
        anchor: carts[i],
        keepOffset: true,
        enabled: () =>
          free() &&
          ((bar.current === 'level' && air && i === 1) ||
            (railReady() &&
              (preparing() ||
                (i === 0 &&
                  placed.every(Boolean) &&
                  (round === 0 ||
                    (round === 1 && sleeves.every(Boolean)) ||
                    (springRound() && coilOn && !tied)))))),
        hint: () =>
          bar.current === 'level'
            ? 'اسحب يميناً ويساراً: أفلت لتختبر التسوية'
            : preparing()
              ? 'اسحب يميناً ويساراً: إلى الموضع'
              : springRound()
                ? 'ادفع نحو اليمين: اضغط النابض'
                : 'ادفع نحو اليمين: أفلت للتصادم',
        onStart() {
          held = true;
          drift = settle = 0;
          cartStart = lastX = carts[i].position.x;
          lastDragZ = 0;
          firstMove = lastMove = performance.now();
        },
        onDrag(p) {
          if (springRound() && coilOn) return compress(p);
          let lo = -0.56,
            hi = 0.56;
          if (!preparing() && i === 0) {
            lo = cartStart;
            hi = homeX[0] + 0.12;
          }
          if (i === 1) lo = carts[0].position.x + 0.11;
          else hi = Math.min(hi, carts[1].position.x - 0.11);
          const x = clamp(p.x, lo, hi);
          if (Math.abs(lastX - x) > 0.0001) {
            lastX = x;
            lastMove = performance.now();
          }
          carts[i].position.x = x;
        },
        onEnd(moved) {
          held = false;
          if (bar.current === 'level') {
            if (!tilt && Math.abs(carts[1].position.x) < 0.073) settle = 0.001;
            return guide();
          }
          const x = carts[i].position.x,
            dx = x - cartStart;
          if (preparing()) {
            const dest = (springRound() ? springX : homeX)[i];
            if (!cancelled && Math.abs(x - dest) < 0.035) {
              placed[i] = true;
              carts[i].position.x = dest;
              return guide('استقرت المنزلقة في موضعها.');
            }
          } else if (springRound()) {
            tieStartZ = null;
            if (tied) return guide();
            lowerThread(0);
          } else if (!cancelled && moved && dx > 0.012 && performance.now() - lastMove < 330) {
            const launch = clamp(dx / Math.max(0.03, (lastMove - firstMove) / 1000), 0.16, 0.72);
            return startTrial(launch);
          }
          if (Math.abs(dx) > 0.0001) {
            const from = local(carts[i]),
              to = cartPos(i, cartStart);
            returning = { obj: carts[i], owner: rig.rail, from, to, t: 0 };
            group.attach(carts[i]);
          }
          if (preparing()) return guide('لم تصل إلى العلامة بعد.');
          if (springRound()) return guide(dx > 0 ? 'الخيط لم يُشدّ بإحكام، فدفع النابض المنزلقة أ إلى الخلف.' : '');
          guide('عند الإفلات يجب أن تتحرك المنزلقة أ نحو اليمين.');
        },
      };
    }
    const weightDest = (i) => group.worldToLocal(carts[i].localToWorld(point(-0.024, 0.02, 0.002)));
    const weight = carry(
      rig.weight,
      rig.weightPick,
      () => free() && ballast === null,
      () => [weightDest(0), weightDest(1)],
      (i) => {
        ballast = i;
        rig.massAt(i);
        guide('صارت كتلتا المنزلقتين مختلفتين.');
      },
      'اسحب: أضف ثقلاً إلى المنزلقة',
    );
    const coil = carry(
      rig.coil,
      rig.coilPick,
      () => free() && springRound() && placed.every(Boolean) && !coilOn,
      () => [springSeat],
      () => {
        coilOn = true;
        springShape();
        lowerThread(0);
        rig.thread.visible = true;
        guide('النابض يلامس الطرفين تماماً.');
      },
      'اسحب: ضع النابض الخفيف',
    );
    const screw = {
      obj: rig.screwPick,
      plane: 'xy',
      offset: 0.077,
      enabled: () => bar.current === 'level' && air && (near === null || near === 'level'),
      hint: 'اسحب للأعلى وللأسفل: سوِّ السكة',
      onStart() {
        tiltStart = tilt;
      },
      onDrag(p, start) {
        if (start) setLevel(tiltStart - (p.y - start.y) * tiltGain);
      },
      onTap() {
        inspect(rig.screw, 'level', 0.45);
      },
    };
    const cartMoves = carts.map((_, i) => railItem(i)),
      weighMoves = carts.map((_, i) => weighItem(i));
    // 称量和沿轨道推同一个滑块，按当前步骤分发，避免两个重合的拾取体争抢。
    const cartActions = cartMoves.map((move, i) => {
      const weigh = weighMoves[i],
        active = () => (bar.current === 'mass' ? weigh : move);
      return {
        ...move,
        enabled: () => active().enabled(),
        hint: () => active().hint(),
        onStart: (...a) => active().onStart(...a),
        onDrag: (...a) => active().onDrag(...a),
        onEnd: (...a) => active().onEnd(...a),
      };
    });
    const pointer = draggable(group, [weight, ...cartActions, screw, ...[0, 1].map(sleeveItem), coil], {
      tip: ctx.tag('', 'pill'),
      taps: [
        {
          obj: rig.powerPick,
          enabled: () => bar.current === 'level' && near === null,
          hint: 'انقر: شغّل مصدر الهواء أو أطفئه',
          onTap() {
            air = !air;
            drift = settle = 0;
            leftDrift = 0;
            rig.air(air);
            guide(air ? 'أضاء مصباح مصدر الهواء.' : 'أُطفئ مصدر الهواء.');
          },
        },
        {
          obj: rig.lcd,
          enabled: () => onScale() && masses[pan] === null && near === null,
          hint: 'انقر: اقترب من الميزان',
          onTap() {
            inspect(rig.lcd, 'mass', 0.4);
          },
        },
        ...timers.map((t, i) => ({
          obj: t.screen,
          enabled: () => near === null && !!measured() && !!pendingEvent(),
          hint: 'انقر: اقرأ زمن حجب الضوء',
          onTap: () => inspect(t.screen, i, 0.48),
        })),
        {
          obj: rig.threadPick,
          enabled: () => free() && tied && !held,
          hint: 'انقر: حاكِ حرق الخيط',
          onTap: () => startTrial(0),
        },
      ],
    });
    reset();
    function update(dt) {
      const scale = bar.update(dt);
      ring.update(show.steps && ui?.step === 1 ? bar.target : null, dt);
      if (returning) {
        const r = returning;
        r.t = Math.min(1, r.t + dt / 0.38);
        r.obj.position.lerpVectors(r.from, r.to, 1 - (1 - r.t) ** 2);
        if (coilOn && r.obj === carts[0]) springShape();
        if (r.t === 1) {
          r.owner.attach(r.obj);
          returning = null;
        }
      }
      if (bar.current === 'level' && air) {
        leftDrift -= 9.8 * Math.sin(Math.atan(tilt)) * dt;
        const nx = carts[0].position.x + leftDrift * dt;
        carts[0].position.x = clamp(nx, -0.56, carts[1].position.x - 0.11);
        if (nx !== carts[0].position.x) leftDrift = 0;
      }
      if (bar.current === 'level' && air && !held) {
        drift -= 9.8 * Math.sin(Math.atan(tilt)) * dt;
        const next = carts[1].position.x + drift * dt;
        carts[1].position.x = clamp(next, carts[0].position.x + 0.11, 0.56);
        if (next !== carts[1].position.x) drift = 0;
        if (settle > 0 && !tilt && Math.abs(drift) < 0.002 && near === null) {
          settle += dt;
          if (settle > 0.65) {
            placed[0] = false;
            leftDrift = 0;
            bar.done('level');
            guide('بقيت المنزلقة ب في مكانها بعد إفلاتها، فالسكة مسوّاة.');
          }
        }
      }
      if (!run || time >= run.end) return;
      time = Math.min(run.end, time + dt * scale);
      run.positions(time).forEach((x, i) => {
        carts[i].position.x = x;
      });
      if (springRound()) {
        if (time <= run.duration) springShape();
        else {
          const end = run.positions(run.duration);
          rig.coil.scale.x = 1;
          rig.coil.position.set(
            (end[0] + end[1]) / 2,
            Math.max(0.013, springSeat.y - 4.9 * (time - run.duration) ** 2),
            Math.min(0.073, (time - run.duration) * 0.93),
          );
        }
      }
      timers.forEach((_, i) =>
        rig.gateLight(
          i,
          events.some((e) => e.gate === i && e.enter <= time && time < e.exit),
        ),
      );
      while (passed < events.length && events[passed].exit <= time) {
        const e = events[passed++];
        rig.timer(
          e.gate,
          events.slice(0, passed).filter((ev) => ev.gate === e.gate),
        );
        if (passed === events.length)
          guide(
            springRound() ? 'مرّت المنزلقتان بالبوابتين باتجاهين متعاكسين.' : round === 1 ? 'التصقت المنزلقتان، ومرّتا بالبوابة اليمنى الواحدة بعد الأخرى.' : 'انفصلت المنزلقتان بعد التصادم.',
          );
      }
    }
    const gesture = (step) => qaFlow(pointer, [step])[0];
    const move = (name, obj, to) => gesture({ name, drag: obj, to });
    const tap = (name, obj) => gesture({ name, tap: obj });
    function advanceUntil(ready, failure) {
      for (let frame = 0; frame < 1800 && !ready(); frame++) update(1 / 60);
      if (!ready()) throw Error(failure);
    }
    const submit = (f) => f.querySelector('button').click();
    function massStep(i) {
      return [
        move('ضع ' + names[i] + ' على الكفة', cartPicks[i], panSeat),
        {
          name: 'اقرأ الميزان',
          run() {
            if (pan !== i) throw Error('المنزلقة ليست على الكفة');
            value.value = String(200 + (i === ballast ? 100 : 0));
            submit(readForm);
          },
        },
        move('أعِدها' + names[i], cartPicks[i], () => cartPos(i, homeX[i])),
      ];
    }
    function recordStep(j, incorrect = false) {
      return {
        name: incorrect ? 'قراءة خاطئة للزمن' : 'سجّل زمن حجب الضوء والجهة',
        run() {
          const e = events[j];
          if (!e || !measured() || near !== e.gate) throw Error('لم يُرَ التوقيت الكامل للبوابة المقابلة');
          value.value = String(tms(e) + (incorrect ? 1 : 0));
          dir.value = String(e.direction);
          submit(readForm);
          if (incorrect && readings.length !== j) throw Error('قُبلت القراءة الخاطئة');
        },
      };
    }
    function qaMeasure(gates, first) {
      const steps = [{
        name: 'انتظر حتى تكمل البوابتان التوقيت',
        run() {
          if (!run) throw Error('المنزلقة لم تبدأ الحركة بعد');
          advanceUntil(measured, 'لم يكتمل توقيت المرور');
        },
      }];
      gates.forEach((gate, i) => {
        steps.push(tap('انظر إلى ' + gateName(gate), timers[gate].screen));
        if (first && i === 0) steps.push(recordStep(i, true));
        steps.push(recordStep(i));
      });
      if (first)
        steps.push({
          name: 'حساب خاطئ لكمية الحركة الكلية',
          run() {
            before.value = '9';
            after.value = '9';
            submit(pForm);
            if (data.rows.length) throw Error('قُبلت كمية الحركة الخاطئة');
          },
        });
      steps.push({
        name: 'تحقق من كمية الحركة قبل التصادم وبعده',
        run() {
          const { sums } = momentum();
          before.value = sums[0].toFixed(3);
          after.value = sums[1].toFixed(3);
          submit(pForm);
        },
      });
      return steps;
    }
    const park = (i, x) => move('أوقف ' + names[i] + ' عند العلامة', cartPicks[i], atRail(x));
    const push = () => move('ادفع المنزلقة أ نحو اليمين بلطف', cartPicks[0], atRail(-0.385));
    const levelTarget = () => local(rig.screwPick).add(point(0, tilt / tiltGain, 0));
    const qa = [
      move('الثقل في غير موضعه', rig.weightPick, point(0.33, 0.08, 0.08)),
      move('أضف ثقلاً إلى المنزلقة ب', rig.weightPick, () => weightDest(1)),
      ...massStep(0),
      ...massStep(1),
      tap('شغّل مصدر الهواء', rig.powerPick),
      {
        ...move('سوِّ السكة', rig.screwPick, levelTarget),
        run() {
          // 调平轮按相对位移转动，脚本拖动也要传入按下时的位置。
          const start = local(rig.screwPick);
          screw.onStart();
          screw.onDrag(levelTarget(), start);
        },
      },
      park(1, 0),
      { name: 'تأكد أن المنزلقة ب تستقر بعد إفلاتها', run: () => advanceUntil(() => bar.has('level'), 'لم تنجح السكة في اختبار التسوية بعد إفلات المنزلقة ب') },
      park(0, homeX[0]),
      push(),
      ...qaMeasure([0, 1, 0], true),
      park(0, homeX[0]),
      park(1, homeX[1]),
      ...[0, 1].map((i) =>
        move('ألصق شريط ' + names[i] + '', rig.sleevePicks[i], () => group.worldToLocal(rig.face(i))),
      ),
      push(),
      ...qaMeasure([0, 1, 1], false),
      ...[0, 1].map((i) => move('انزع شريط ' + names[i] + '', rig.sleevePicks[i], rig.sleeveHome[i])),
      park(0, springX[0]),
      park(1, springX[1]),
      move('ضع النابض الخفيف', rig.coilPick, springSeat),
      move('الإفلات قبل الضغط حتى العلامة', cartPicks[0], atRail(springX[0] + squeeze)),
      { name: 'تحقق من الارتداد', run() {
        advanceUntil(() => !returning, 'لم تعُد المنزلقة بعد الإفلات');
        if (tied || Math.abs(carts[0].position.x - springX[0]) > 1e-6 || Math.abs(rig.coil.scale.x - 1) > 1e-6)
          throw Error('الإفلات دون خيط يجب أن يعيد النابض إلى طوله الأصلي');
      } },
      move('اضغط المنزلقة أ وشدّ الخيط', cartPicks[0], point(springX[0] + 0.12, TRACK_Y, 0.16)),
      tap('احرق الخيط', rig.threadPick),
      ...qaMeasure([0, 1], false),
      {
        name: 'اكشف الاستنتاج',
        run() {
          if (!bar.finished || data.rows.length !== 3) throw Error('لم تكتمل الحالات الثلاث');
          ui.go(2);
          ui.el.querySelector('.flap-front').click();
        },
      },
    ];
    return {
      group: root,
      size: { w: 1.36, d: 0.66, h: 0.2 },
      view: { elev: 34, azim: 5, frameMargin: 0.96 },
      toggles: ['steps'],
      reset,
      update,
      pointer: {
        items: () => pointer.items().filter((it) => it.enabled()),
        down(hit, e) {
          ray = hit;
          const handled = pointer.down(hit, e);
          if (handled && ui?.step === 0) ui.go(1);
          return handled;
        },
        move(hit, e) {
          ray = hit;
          if (ui?.step !== 1) return false;
          return pointer.move(hit, e);
        },
        up(hit, e) {
          ray = null;
          cancelled = e?.type === 'pointercancel';
          const handled = pointer.up(hit, e);
          cancelled = false;
          return handled;
        },
      },
      mount(panel) {
        ui = panel;
        ui.el.append(phoneStyle);
        bar.attach({ need: () => ui.need(''), unlock: () => ui.unlock() });
        ui.status('عرض حاجب الضوء \u206610 mm\u2069. والاتجاه نحو اليمين على امتداد السكة موجب.');
        ui.controls.append(readForm, formula, pForm);
        ui.data.append(
          h('p', { class: 'note momentum-note' }, 'قراءات محاكاة. بعد التسوية نهمل المقاومة. ويُحسب الارتداد تصادماً مرناً مثالياً، وبعد الالتصاق تكون للمنزلقتين السرعة نفسها. ونهمل كتلة الشريط اللاصق.'),
          massLine,
          speeds.el,
          data.el,
          archive,
          h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'),
        );
        const src = ui.el.querySelector('.answer .src');
        src.style.paddingRight = '78px';
        src.style.minHeight = '48px';
        guide();
      },
      dispose() {
        phoneStyle.remove();
        pointer.dispose();
        ring.dispose();
        bar.dispose();
        rig.dispose();
      },
      debug: { bar, qa },
    };
  },
};
