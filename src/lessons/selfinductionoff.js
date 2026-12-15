import { SelfInductionCircuit } from './kit/selfInduction.js';
import { selfInductionOffRig, SLOT, PARKS, COIL_COLOR, LAMP_COLOR } from './kit/selfInductionOffRig.js';
import { draggable } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, chart, h, note } from './kit/ui.js';

const GOAL = 'ارصد في لحظة فتح القاطعة: كم يكون المصباح ساطعاً، وإلى أي جهة يسري التيار في كل من الفرعين.';
const CHANGE = 'انقر على القاطعة لتقرر مدة مرور التيار. وعندما ترى «يمكنك تبديل الوشيعة»، اسحب الوشيعة عائداً إلى المأخذ الفارغ على اليمين، ثم ركّب الأخرى.';
const LIVE = 'الوشيعة ما زالت مغذّاة، فافتح القاطعة أولاً.';
const REPLAY = 'تُعرض عملية قطع التيار ببطء، فانتظر قليلاً.';
const DISCHARGING = 'الوشيعة ما زالت تتفرغ، فانتظر قليلاً.';
const READY = 'يمكنك تبديل الوشيعة.';
const MISSED = 'الوشيعة لم تُصوَّب نحو المأخذ الفارغ، فعادت إلى موضعها.';
const FLASH = 'أومض المصباح بوضوح مرة، ثم خفت.';
const SLIGHT = 'أومض المصباح قليلاً، ثم خفت.';
const FADE = 'خفت المصباح تدريجياً.';
const NO_COIL = 'مأخذ الوشيعة فارغ. بعد قطع التيار يزول تيار المصباح فوراً، ولا يبقى إلا التوهج المتبقي للسلك المتوهج.';
const PRE = 0.12, POST = 0.24, SAMPLE = 0.004;

export default {
  id: 'selfinductionoff',
  fig: '',
  title: 'رصد التحريض الذاتي عند قطع التيار',
  stampText: 'رصد',
  predict: {
    q: 'المصباح والوشيعة على التفرع. بعد قطع المولّد، هل يومض المصباح حتماً ثم ينطفئ؟',
    options: ['ليس حتماً، فهذا يتعلق بتيار الوشيعة قبل القطع', 'حتماً', 'ينطفئ فوراً حتماً'],
    answer: 0,
  },
  conclusion: {
    page: 47, rect: [64.0, 578.0, 384.0, 745.0],
    quote: 'بعد فتح القاطعة لا يزول التيار في الوشيعة فوراً… فعندما تُوصل الوشيعة بالمولّد للتو، تعاكس القوة المحركة الذاتية ازدياد التيار في الوشيعة؛ وعندما يُقطع المولّد، تعاكس القوة المحركة الذاتية تناقص التيار في الوشيعة. وكلما كبر معامل التحريض الذاتي للوشيعة كانت الظاهرة أوضح، فالوشيعة تُظهر «عطالة» الكهرباء.',
    why: 'بعد قطع المولّد، تبقى الوشيعة والمصباح دارة مغلقة، وتتحول الطاقة المغناطيسية المخزنة في الوشيعة تدريجياً إلى طاقة داخلية. فإذا كان تيار الوشيعة قبل القطع أكبر من تيار المصباح، كان التيار المعاكس المار في المصباح لحظة القطع أكبر من تياره الأصلي، فقد يومض المصباح ثم ينطفئ.',
    src: 'تجارب إضافية · الكهرباء والمغناطيسية',
  },
  create(ctx) {
    const rig = selfInductionOffRig();
    const model = new SelfInductionCircuit({ kind: 'turnOff' });
    const plot = chart({
      x: { label: 't / s', min: -PRE, max: POST, ticks: [-0.12, 0, 0.12, 0.24] },
      y: { label: 'I / mA', min: -85, max: 85, ticks: [-80, -40, 0, 40, 80] },
      height: 148, fit: false,
    });
    const coilLine = { points: [], color: COIL_COLOR, width: 5 };
    const lampLine = { points: [], color: LAMP_COLOR, width: 5 };
    plot.series = [coilLine, lampLine];
    const feedback = h('p', { class: 'status', 'aria-live': 'polite' });
    const legend = h('p', { class: 'note' },
      h('b', { style: 'color:' + COIL_COLOR }, 'الوشيعة L'), '　',
      h('b', { style: 'color:' + LAMP_COLOR }, 'المصباح A'), '　نحو اليمين موجب (توضيحي)');
    let ui, toggleButton, mounted = 0, held = null, returning = null;
    let eventTime = null, opening = null, settled = false, sampleClock = 0;
    let result = '', graphLabel = '', history = [];
    const enter = () => { if (ui.step !== 1) ui.go(1); };
    const say = text => { feedback.textContent = text; };
    const safe = () => !model.closed && !opening && model.current < 1e-6 && model.lampResponse[0] < 0.001;
    function sample() {
      const s = model.observe();
      return [model.time, s.coilCurrent * 1000, s.otherCurrent * 1000];
    }
    function append([t, coil, lamp]) {
      coilLine.points.push([t - eventTime, coil]);
      lampLine.points.push([t - eventTime, lamp]);
    }
    plot.extra = (g, X, Y) => {
      g.strokeStyle = '#887d67'; g.lineWidth = 2; g.setLineDash([5, 5]);
      g.beginPath(); g.moveTo(X(0), Y(81)); g.lineTo(X(0), Y(-81)); g.stroke(); g.setLineDash([]);
      if (eventTime !== null) {
        g.font = '22px sans-serif'; g.fillStyle = '#534b3a';
        g.textAlign = 'right';
        g.fillText(graphLabel, X(plot.x.max) - 4, Y(-68));
      }
    };
    function toggle() {
      enter();
      if (held || returning) return say('ثبّت الوشيعة أولاً، ثم استعمل القاطعة.');
      const before = sample();
      const closing = !model.closed;
      if (!closing) {
        opening = { before, baseline: model.lampResponse[0], peak: model.lampResponse[0] };
      } else opening = null;
      graphLabel = (mounted === null ? 'بلا وشيعة' : model.coilResistance + ' Ω') + (closing ? ' · إغلاق' : ' · فتح');
      eventTime = model.time;
      plot.x.max = closing ? 0.72 : POST;
      plot.x.ticks = closing ? [0, 0.24, 0.48, 0.72] : [-PRE, 0, 0.12, POST];
      coilLine.points.length = lampLine.points.length = 0;
      for (const point of history) if (point[0] >= eventTime - PRE) append(point);
      append(before);
      model.switch(closing);
      const after = sample();
      append(after);
      history.push(before, after);
      settled = false;
      result = '';
      toggleButton.textContent = closing ? 'افتح القاطعة' : 'أغلق القاطعة';
      plot.draw(); rig.draw(model);
      if (closing) say(mounted === null ? 'أضاء المصباح، ومأخذ الوشيعة فارغ، فالتيار يمر في المصباح فقط.' : 'أضاء المصباح، وتيارا الفرعين كلاهما نحو اليمين، وتيار الوشيعة يزداد تدريجياً.');
      else say(mounted === null ? NO_COIL : 'عرض بطيء لقطع التيار. فُتح فرع المولّد، وتيار الوشيعة ما زال نحو اليمين، فيمر في المصباح من اليمين إلى اليسار على امتداد السلك.');
    }
    function complete() {
      result = NO_COIL;
      if (mounted !== null) {
        const [, coil, lamp] = opening.before;
        const comparison = coil > lamp ? 'أكبر من تيار المصباح الأصلي' : coil < lamp ? 'أصغر من تيار المصباح الأصلي' : 'يساوي تيار المصباح الأصلي';
        const rise = opening.peak - opening.baseline;
        const light = rise > Math.max(0.08, opening.baseline * 0.15) ? FLASH : rise > 0 ? SLIGHT : FADE;
        result = `لحظة الفتح لا تتغير جهة تيار الوشيعة. وينعكس تيار المصباح، وشدته تساوي تيار الوشيعة قبل الفتح، أي ${comparison}. ${light}`;
      }
      ui.observePrediction(result);
      if (mounted !== null && opening.before[1] > 0.5) { ui.unlock(); ui.need(''); }
      opening = null;
      if (!safe()) say(result + DISCHARGING);
    }
    function advance(dt) {
      const wasSafe = safe();
      const end = model.time + dt;
      let dirty = false;
      while (model.time < end - 1e-9) {
        const step = Math.min(SAMPLE - sampleClock, end - model.time);
        model.advance(step);
        sampleClock += step;
        if (opening) opening.peak = Math.max(opening.peak, model.lampResponse[0]);
        if (sampleClock >= SAMPLE - 1e-9) {
          sampleClock = 0;
          const point = sample();
          history.push(point);
          while (history.length && history[0][0] < model.time - PRE) history.shift();
          if (model.time - eventTime <= plot.x.max + 1e-9) { append(point); dirty = true; }
        }
      }
      if (dirty) plot.draw();
      if (opening && model.time - eventTime >= POST - 1e-8) complete();
      if (!wasSafe && safe()) say(result + READY);
      if (model.closed && !settled && model.time - eventTime > 0.65) {
        settled = true;
        if (mounted !== null) say('استقرت إضاءة المصباح. افتح القاطعة الآن، وانظر كيف يتغير الضوء وسهما التيار في الفرعين.');
      }
    }
    function connect(i) {
      model.coilResistance = i ? 150 : 50;
      model.setCoilConnected(true);
      mounted = i;
    }
    function restore(i, home) {
      rig.coils[i].body.position.copy(home);
      if (home.equals(SLOT)) connect(i);
    }
    const drags = rig.coils.map(({ body, pick }, i) => ({
      obj: pick, anchor: body, plane: 'xz', offset: 0.03, keepOffset: true,
      hint: () => ui?.step === 1 && safe() ? (mounted === i ? 'اسحب: أخرج الوشيعة' : 'اسحب: ركّب الوشيعة') : '',
      onStart() {
        enter();
        if (returning) return;
        if (!safe()) { say(model.closed ? LIVE : opening ? REPLAY : DISCHARGING); return; }
        held = { i, home: body.position.clone() };
      },
      onDrag(p) {
        if (held?.i !== i) return;
        if (mounted === i) { model.setCoilConnected(false); mounted = null; }
        body.position.set(Math.max(-0.26, Math.min(0.26, p.x)), 0, Math.max(-0.19, Math.min(0.19, p.z)));
      },
      dropzones: [
        { name: 'مأخذ الوشيعة', position: SLOT, radius: 0.028, enabled: () => held?.i === i && (mounted === null || mounted === i) },
        { name: 'المأخذ الاحتياطي', position: PARKS[i], radius: 0.032, enabled: () => held?.i === i },
      ],
      onEnd(moved, zone) {
        if (held?.i !== i) return;
        const home = held.home;
        held = null;
        if (!moved) return;
        if (zone) {
          restore(i, zone.position);
          say(zone.position === SLOT ? (i ? '150 Ω' : '50 Ω') + ' وُصلت الوشيعة، وهي على التفرع مع المصباح.' :
            mounted === null ? 'أُعيدت الوشيعة إلى المأخذ الاحتياطي، ومأخذ الوشيعة فارغ.' : 'أُعيدت الوشيعة إلى المأخذ الاحتياطي.');
        } else {
          returning = { i, from: body.position.clone(), home, t: 0 }; say(MISSED);
        }
      },
    }));
    const tip = ctx.tag('', 'pill');
    tip.el.style.marginLeft = '32px';
    const desk = draggable(rig.group, drags, { tip, taps: [{
      obj: rig.switchPick, hint: () => ui?.step === 1 ? (model.closed ? 'انقر: افتح القاطعة' : 'انقر: أغلق القاطعة') : '', onTap: toggle,
    }] });
    function reset() {
      desk.clearDropzones(); model.reset(); connect(0);
      rig.coils.forEach(({ body }, i) => body.position.copy(i ? PARKS[i] : SLOT));
      held = returning = opening = eventTime = null;
      settled = false; result = ''; history = []; sampleClock = 0;
      coilLine.points.length = lampLine.points.length = 0;
      plot.x.max = POST; plot.x.ticks = [-PRE, 0, 0.12, POST];
      rig.draw(model); plot.draw(); say(''); toggleButton.textContent = 'أغلق القاطعة';
      ui.observePrediction(null); ui.relock(); ctx.reframe();
    }
    rig.draw(model);
    const assert = (test, message) => { if (!test) throw new Error(message); };
    return {
      group: rig.root, card: false, pointer: desk, reset, toggles: [],
      size: { w: 0.68, d: 0.46, h: 0.095 },
      view: { elev: 51, azim: -3, frameMargin: 1.04 },
      mount(panel) {
        ui = panel; ui.status(GOAL);
        const controls = buttons([{ text: 'أغلق القاطعة', onClick: toggle }, { text: 'أعِد كل شيء', ghost: true, onClick: reset }]);
        toggleButton = controls.el.querySelector('button');
        ui.controls.append(h('div', {}, note(CHANGE), controls.el, feedback));
        ui.data.append(legend, plot.el,
          note('المحور الأفقي زمن النموذج، و\u20660 s\u2069 لحظة تبديل القاطعة. وعند إمرار التيار يُبطَّأ العرض 5 مرات، وفي أول \u20660.24 s\u2069 بعد القطع يُبطَّأ 25 مرة.'),
          note('المنحنيات محسوبة بالنموذج. ذاتية كل من الوشيعتين \u20668 H\u2069، وتبديل الوشيعة يغيّر مقاومتها فقط.'),
          note('القوة المحركة للمولّد \u20664 V\u2069، ومقاومته الداخلية \u20662 Ω\u2069. ونأخذ مقاومة المصباح \u2066100 Ω\u2069، ونقرّب تغيّر سطوع السلك المتوهج بزمن استجابة \u206620 ms\u2069.'));
      },
      update(dt) {
        desk.update(dt);
        if (returning) {
          const r = returning;
          r.t = Math.min(1, r.t + dt / 0.38);
          rig.coils[r.i].body.position.lerpVectors(r.from, r.home, 1 - (1 - r.t) ** 2);
          if (r.t === 1) { restore(r.i, r.home); returning = null; }
        }
        if (eventTime !== null) {
          const speed = model.closed ? 0.2 : opening ? 0.04 : 1;
          advance(dt * speed * (window.__lbTimeScale || 1));
        }
        rig.draw(model);
      },
      dispose() { desk.dispose(); rig.dispose(); },
      debug: {
        get state() { return { closed: model.closed, mounted, current: model.current, lamp: model.observe().otherCurrent,
          brightness: model.lampResponse[0], elapsed: model.time - eventTime, discharge: !!opening, result, settled }; },
        qa: qaFlow(desk, [
          { name: 'أغلق على الجهاز الحقيقي', tap: rig.switchPick, wait: 4.5 },
          { name: 'محاولة إخراج الوشيعة والدارة مغذّاة', drag: rig.coils[0].pick, to: PARKS[0] },
          { name: 'تحقق من جهة التيار والحماية', run() { assert(model.closed && mounted === 0 && feedback.textContent === LIVE && model.current > model.observe().otherCurrent, 'حالة التغذية غير مطابقة'); } },
          { name: 'افتح القاطعة وانظر إلى الانعكاس', tap: rig.switchPick, wait: 0.1 },
          { name: 'تحقق من القفزة والاستمرارية', run() {
            const k = coilLine.points.findIndex(p => p[0] === 0);
            const l = coilLine.points[k][1], a = lampLine.points[k][1];
            assert(l > a && a > 0 && coilLine.points[k + 1][1] === l && lampLine.points[k + 1][1] === -l, 'التيار لحظة التبديل غير مطابق');
          }, wait: 6.8 },
          { name: 'تحقق من الوميض والفتح', run() { assert(result.includes('أكبر من تيار المصباح الأصلي') && result.endsWith(FLASH) && !ui.el.querySelector('.flap.locked'), 'لم يكتمل رصد قطع التيار'); } },
          { name: 'الإفلات بعد وضع الوشيعة منحرفة', drag: rig.coils[0].pick, to: SLOT.clone().set(0.05, 0, -0.16) },
          { name: 'تحقق من العودة إلى المأخذ الأصلي', run() { assert(mounted === 0 && feedback.textContent === MISSED && rig.coils[0].body.position.equals(SLOT), 'وُضعت منحرفة ولم تعُد'); } },
          { name: 'أخرج الوشيعة الصغيرة المقاومة', drag: rig.coils[0].pick, to: PARKS[0] },
          { name: 'ركّب الوشيعة الكبيرة المقاومة', drag: rig.coils[1].pick, to: SLOT },
          { name: 'أغلق لتستقر إضاءة المصباح', tap: rig.switchPick, wait: 4 },
          { name: 'افتح وانظر إلى الانطفاء التدريجي', tap: rig.switchPick, wait: 8 },
          { name: 'تحقق: بعد تبديل الوشيعة أعِد', run() {
            assert(mounted === 1 && result.includes('أصغر من تيار المصباح الأصلي') && result.endsWith(FADE) && feedback.textContent.endsWith(READY) && lampLine.points.some(p => p[1] < 0), 'مقارنة الوشيعة الكبيرة المقاومة غير مطابقة');
            reset(); assert(ui.step === 0 && model.current === 0 && !coilLine.points.length && mounted === 0, 'الإعادة لم تُرجع الحالة الأصلية');
          } },
        ]),
      },
    };
  },
};
