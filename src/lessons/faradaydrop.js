// 选必二第 30–31 页：手插磁体看闭合回路的电流，图 2.2-1 用高阻电压传感器测峰值。
import * as THREE from 'three';
import { FaradayDrop, DROP_TOP, dropFlux } from './kit/faradayDrop.js';
import { faradayDropRig, MAGNET_DOCKS } from './kit/faradayDropRig.js';
import { draggable, clamp } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { faradayDropPlot } from './kit/faradayDropPlot.js';
import { h, seg, table, buttons } from './kit/ui.js';

const HAND_COIL = 0.094, UP = 0.183, DOWN = HAND_COIL + 0.008;
const HAND_R = 1000;
const point = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const mouth = point(0, DROP_TOP), docks = MAGNET_DOCKS.map(x => point(x, 0.035));
const modes = ['إدخال المغناطيس باليد', 'سقوط داخل أنبوب'];
const hints = [
  'اسحب المغناطيس، لتنتقل الزالقة من العلامة العليا إلى العلامة السفلى. ثم ارفع المغناطيس إلى العلامة العليا، وأدخله مرة أخرى بسرعة مختلفة.',
  'انقل الوشيعة إلى بعد \u206620\u2069 أو \u206630\u2069 أو \u206640\u2069 أو \u206650 cm\u2069 عن فوهة الأنبوب، واسحب المقبض نحو اليمين لتفلت المغناطيس. ويمكنك أيضاً تغيير عدد اللفات أو تغيير المغناطيس.',
];
const missedPlug = 'القابس لم يُصوَّب نحو المربط، فأُعيد إلى المأخذ السابق.';
const still = 'عندما يتوقف المغناطيس، يعود المؤشر إلى الصفر حتى لو كانت خطوط الحقل تجتاز الوشيعة.';
const noSpeedComparison = 'لم تُقارن السرعة في هذه الجولة.';
const markedInsertion = r => r.direction === 'إدخال' && Math.abs(r.startY - UP) < 0.001 && Math.abs(r.endY - DOWN) < 0.001;

function dropFactor(a, b) {
  const sameHeight = Math.round(a.distance * 1000) === Math.round(b.distance * 1000);
  if (sameHeight && a.turns === b.turns && a.magnet !== b.magnet) return 'magnet';
  if (sameHeight && a.turns !== b.turns && a.magnet === b.magnet) return 'turns';
  if (Math.abs(a.distance - b.distance) > 0.003 && a.turns === b.turns && a.magnet === b.magnet) return 'height';
}

export default {
  id: 'faradaydrop',
  fig: '',
  title: 'استقصاء العوامل المؤثرة في القوة المحركة الكهربائية المتحرضة',
  stampText: 'تجربة',
  predict: {
    q: 'بالمغناطيس نفسه والوشيعة نفسها، ننقل الزالقة من العلامة العليا إلى العلامة السفلى. مرة ندخله ببطء، ومرة بسرعة؛ ففي أي مرة يكون أكبر انحراف لمقياس التيار أكبر؟',
    options: ['عند الإدخال السريع', 'متساوٍ في المرتين', 'عند الإدخال البطيء'], answer: 0,
  },
  conclusion: {
    page: 35, rect: [64.52, 119.12, 379.55, 245.5],
    quote: 'القوة المحركة الكهربائية المتحرضة في دارة مغلقة تتناسب طرداً مع سرعة تغيّر التدفق المغناطيسي الذي يجتاز هذه الدارة.',
    why: 'بالمغناطيس نفسه، ننقل الزالقة من العلامة العليا إلى العلامة السفلى، فيكون تغيّر التدفق المغناطيسي عبر كل لفة واحداً في المرتين. وعند المرور بالموضع نفسه، كلما كانت حركة المغناطيس أسرع كان تغيّر التدفق أسرع، فتكون القوة المحركة المتحرضة أكبر. وعندما تكون مقاومة الدارة ثابتة، فإن لحظة أسرع تغيّر في التدفق هي أيضاً اللحظة التي يبتعد فيها التيار أكثر ما يمكن عن الصفر. وعندما تتساوى سرعة تغيّر التدفق عبر كل لفة، فإن مضاعفة عدد اللفات تضاعف القوة المحركة المتحرضة أيضاً.',
    src: 'المغناطيسية والتحريض · قانون فاراداي',
  },
  create(ctx) {
    const rig = faradayDropRig(UP, DOWN), root = new THREE.Group();
    const fieldLabel = ctx.tag('خطوط الحقل (توضيحي)', 'sticky').loc(rig.magnets[0], -0.042, 0.044, 0);
    fieldLabel.el.style.cssText = 'font:600 clamp(12px,1.05vw,16px)/1.3 sans-serif;color:#216965;background:#fff9eb;padding:2px 5px;border-radius:3px;white-space:nowrap';
    root.add(rig.group);
    const plot = faradayDropPlot();
    const legend = h('p', { class: 'note' });
    const feedback = h('p', { class: 'status', 'aria-live': 'polite' });
    const instruction = h('p', { class: 'note' });
    const rows = table(['البعد عن فوهة الأنبوب \u2066/ cm\u2069', 'عدد اللفات', 'المغناطيس', 'القيمة العظمى \u2066|U| / V\u2069']);
    const captions = ['تغيّر شدة التيار مع الزمن (محاكاة)', 'تغيّر التوتر مع زمن السقوط (محاكاة)'];
    const caption = h('b', {}, captions[0]);
    const recordBox = h('div', {}, h('p', { class: 'note' }, 'سجل السقوط (قيم محاكاة)'), rows.el);
    const handTraces = [], dropTraces = [];
    let ui, drop = false, turns = 300, distance = 0.2, loaded = 0, activeMagnet = 0;
    let model = new FaradayDrop(), hand = null, retreat = null, carrying = false;
    let trace = null, reference = null, needle = 0, signal = 0, flux = -1, dialKey = '', dirty = true;
    let lastPlot = 0, trayMagnet = null;
    const say = text => { feedback.textContent = text; };
    const enter = () => { if (ui.step !== 1) ui.go(1); };
    const unlocked = () => { ui.unlock(); ui.need(''); };
    const free = () => !model.running && !retreat && !carrying && !hand;
    const hint = (enabled, text) => () => ui?.step === 1 && enabled() ? text : '';
    const port = n => point(n === 300 ? 0.085 : 0.125, rig.coil.position.y - 0.027, 0.055);
    const fluxMax = dropFlux(0, { turns: 1, strength: 2 }).linkage;
    function readFlux(y, strength = 1) {
      flux = dropFlux(y - rig.coil.position.y, { turns: 1, strength }).linkage / fluxMax;
    }
    function showField() {
      rig.fields.forEach((field, i) => { field.visible = i === activeMagnet; });
      const magnet = rig.magnets[activeMagnet];
      if (drop) fieldLabel.text(`خطوط حقل المغناطيس ${activeMagnet ? 'B' : 'A'} (توضيحي)`);
      else fieldLabel.text('خطوط الحقل (توضيحي)').loc(magnet, -0.042, 0.044, 0);
    }
    function instrument() {
      if (drop) fieldLabel.loc(rig.group, -0.20, clamp(rig.magnets[activeMagnet].position.y + 0.015, 0.095, DROP_TOP), 0);
      const state = !drop ? 'التيار المتحرض' : model.running ? 'التسجيل جارٍ · عرض بطيء' : loaded !== null ? 'بانتظار الإفلات' : 'انتهى التسجيل';
      const shownFlux = carrying || retreat?.obj === rig.magnets[activeMagnet] || rig.magnets[activeMagnet].position.x !== 0 ? -1 : flux;
      const key = [state, Math.round(needle * (drop ? 1200 : 25)), Math.round(shownFlux * 32)].join('/');
      if (key !== dialKey) { rig.display(drop, needle, shownFlux, state); dialKey = key; }
    }
    function describe(r) {
      if (r.drop) return +(r.distance * 100).toFixed(1) + ' cm · ' + r.turns + ' لفة · ' + (r.magnet ? 'B' : 'A');
      return r.direction + ' · ' + r.turns + ' لفة' + (r.strokeTime ? ' · ' + r.strokeTime.toFixed(2) + ' s' : '');
    }
    function graph() {
      plot.draw(drop, trace, reference);
      legend.textContent = trace ? 'الخط المتصل: ' + describe(trace) + (reference ? '　الخط المتقطع: ' + describe(reference) : '') : '';
      dirty = false;
    }
    function setup(isDrop) {
      drop = isDrop; hand = retreat = null; carrying = false;
      loaded = 0; activeMagnet = 0; trayMagnet = null; model = new FaradayDrop(); needle = signal = 0;
      rig.arrangement(drop); rig.moveCoil(drop ? distance : DROP_TOP - HAND_COIL, turns);
      rig.magnets[0].position.set(0, drop ? DROP_TOP : UP, 0); rig.magnets[1].position.copy(docks[1]);
      showField();
      rig.gate.position.x = 0;
      const list = drop ? dropTraces : handTraces;
      trace = list[list.length - 1]; reference = trace?.reference;
      readFlux(rig.magnets[0].position.y); instrument();
      choices.set(Number(drop)); caption.textContent = captions[Number(drop)]; instruction.textContent = hints[Number(drop)];
      recordBox.hidden = !drop || !dropTraces.length; graph(); say('');
    }
    const choices = seg('', modes, (_, index) => {
      if (drop === !!index) return;
      if (!free()) { choices.set(Number(drop)); return; }
      desk.clearDropzones(); hideTip(); setup(!!index); ctx.reframe();
    });
    function addSample(r, t, value) {
      r.time = t; r.peak = Math.max(r.peak, Math.abs(value));
      const s = r.samples;
      if (!value && s.length > 1 && !s[s.length - 1][1] && !s[s.length - 2][1]) s[s.length - 1][0] = t;
      else s.push([t, value]);
      dirty = true;
    }
    function startHand() {
      enter();
      const y = rig.magnets[0].position.y;
      hand = { startY: y, lastY: y, last: performance.now(), start: 0, trial: null };
    }
    function slide(y) {
      const now = performance.now(), dy = y - hand.lastY;
      if (Math.abs(dy) < 0.00001) return;
      if (!hand.trial) {
        hand.start = hand.last;
        const direction = dy < 0 ? 'إدخال' : 'إخراج';
        trace = { turns, direction, startY: hand.startY, samples: [[0, 0]], time: 0, peak: 0 };
        reference = handTraces.slice().reverse().find(r => r.direction === direction);
        trace.reference = reference; hand.trial = trace;
      }
      const movingText = dy < 0 ? 'أُدخل المغناطيس، فازداد التدفق المغناطيسي عبر الوشيعة.' : 'أُخرج المغناطيس، فنقص التدفق المغناطيسي عبر الوشيعة.';
      if (feedback.textContent !== movingText) say(movingText);
      if ((dy < 0 && trace.direction === 'إخراج') || (dy > 0 && trace.direction === 'إدخال')) {
        trace.direction = 'ذهاب وإياب'; reference = trace.reference = null;
      }
      // Approximate the actual stroke as linear between pointer events. Integrate changes
      // in flux linkage so a fast pointer crossing cannot skip the active part of the coil.
      const seconds = Math.max(0.001, (now - hand.last) / 1000);
      const slices = Math.max(1, Math.ceil(Math.abs(dy) / 0.002));
      const start = (hand.last - hand.start) / 1000;
      let linkage = dropFlux(hand.lastY - HAND_COIL, { turns }).linkage;
      for (let i = 1; i <= slices; i++) {
        const next = dropFlux(hand.lastY + dy * i / slices - HAND_COIL, { turns }).linkage;
        signal = -(next - linkage) / (seconds / slices) / HAND_R * 1e6;
        addSample(trace, start + seconds * i / slices, signal); linkage = next;
      }
      rig.magnets[0].position.y = y;
      trace.strokeTime = trace.time; trace.endY = y;
      hand.last = now; hand.lastY = y; readFlux(y);
    }
    function stopHand() {
      if (!hand) return;
      signal = 0;
      if (hand.trial) {
        addSample(trace, (performance.now() - hand.start) / 1000, 0);
        let message = still;
        if (markedInsertion(trace)) {
          const prior = handTraces.slice().reverse().find(r => markedInsertion(r) && r.turns === trace.turns &&
            Math.max(r.strokeTime, trace.strokeTime) > 1.1 * Math.min(r.strokeTime, trace.strokeTime));
          if (prior) {
            reference = trace.reference = prior;
            const [fast, slow] = trace.strokeTime < prior.strokeTime ? [trace, prior] : [prior, trace];
            message = `من العلامة العليا إلى العلامة السفلى، القيمة العظمى للتيار في المرة الأقصر زمناً نحو \u2066${fast.peak.toFixed(1)} μA\u2069، وفي المرة الأطول زمناً نحو \u2066${slow.peak.toFixed(1)} μA\u2069.`;
            ui.observePrediction(message); unlocked();
          } else message = 'عاد المؤشر إلى الصفر. ارفعه إلى العلامة العليا، وأبقِ عدد اللفات نفسه، ثم أدخله حتى العلامة السفلى بسرعة مختلفة بوضوح.';
        } else if (trace.direction === 'إدخال') message = 'عاد المؤشر إلى الصفر. لمقارنة السرعة، انقل الزالقة في المرتين من العلامة العليا إلى العلامة السفلى.';
        handTraces.push(trace); say(message);
      } else say('عندما تمسكه ثابتاً لا يتغير التدفق المغناطيسي، فيبقى المؤشر عند الصفر.');
      hand = null;
    }
    const handEnabled = () => !drop && !retreat;
    const handDrag = { obj: rig.picks[0], anchor: rig.magnets[0], plane: 'xy', keepOffset: true,
      enabled: handEnabled, hint: hint(handEnabled, 'اسحب للأعلى وللأسفل: أدخل المغناطيس أو أخرجه'),
      onStart: startHand, onDrag(p) { slide(clamp(p.y, DOWN, 0.223)); }, onEnd: stopHand };
    function slideBack(obj, path, update) {
      const route = new THREE.CurvePath();
      for (let i = path.length - 1; i > 0; i--) {
        if (!path[i].equals(path[i - 1])) route.add(new THREE.LineCurve3(path[i], path[i - 1]));
      }
      if (route.curves.length) retreat = { obj, route, time: 0, update };
    }
    const plugEnabled = () => !model.running && !retreat;
    const plugDrag = { obj: rig.plug, plane: 'xy', offset: 0.055, keepOffset: true, enabled: plugEnabled,
      hint: hint(plugEnabled, 'اسحب القابس: غيّر عدد لفات الوشيعة الموصولة'),
      dropzones: [300, 600].map(n => ({ name: n + ' لفة', position: () => port(n), radius: 0.010,
        enabled: plugEnabled, onDrop() { turns = n; } })),
      onStart() { enter(); },
      onDrag(p) { rig.plug.position.set(clamp(p.x, 0.05, 0.16), clamp(p.y, rig.coil.position.y - 0.073, rig.coil.position.y + 0.01), 0.055); rig.updateWires(); },
      onEnd(moved, zone) {
        if (!moved) return;
        if (!zone) slideBack(rig.plug, [port(turns), rig.plug.position.clone()], rig.updateWires);
        say(zone ? 'وُصلت ' + turns + ' لفة؛ أبقِ المغناطيس وطريقة الحركة كما هما ثم قارن.' : missedPlug);
      } };
    const dropEnabled = () => drop && free();
    const handle = { obj: rig.handle, anchor: rig.coil, plane: 'xy', offset: -0.055, keepOffset: true,
      enabled: dropEnabled, hint: hint(dropEnabled, 'اسحب للأعلى وللأسفل: غيّر ارتفاع الوشيعة'),
      onStart: enter,
      onDrag(p) {
        distance = clamp(DROP_TOP - p.y, 0.2, 0.5); rig.moveCoil(distance, turns);
        readFlux(rig.magnets[activeMagnet].position.y, activeMagnet + 1);
      },
      onEnd(moved) {
        if (moved) say('بعد الوشيعة عن فوهة الأنبوب ⁦' + (distance * 100).toFixed(1) + ' cm⁩. أفلت المغناطيس في كل مرة من السكون عند فوهة الأنبوب.');
      } };
    function release() {
      activeMagnet = loaded; loaded = null;
      model = new FaradayDrop({ distance, turns, strength: activeMagnet + 1 }); model.release();
      trace = { drop: true, distance, turns, magnet: activeMagnet, samples: model.samples, time: 0, peak: 0 };
      reference = dropTraces.slice().reverse().find(r => dropFactor(trace, r)) || dropTraces[dropTraces.length - 1];
      trace.reference = reference;
      dirty = true; say('يسقط المغناطيس من السكون، والحسّاس يسجّل التوتر.');
    }
    const gateEnabled = () => dropEnabled() && loaded !== null;
    const clearTrayHint = () => {
      const letter = trayMagnet === 0 ? 'A' : 'B';
      return `ما زال المغناطيس ${letter} في الصحن. اسحبه أولاً عائداً إلى القاعدة المعلّمة ${letter}، ثم اسحب المقبض لتفلت.`;
    };
    const gate = { obj: rig.gateHandle, anchor: rig.gate, keepOffset: true, enabled: gateEnabled,
      hint: hint(gateEnabled, 'اسحب نحو اليمين: افتح الملقط وأفلت المغناطيس'), onStart: enter,
      onDrag(p) {
        if (loaded === null) return;
        if (trayMagnet !== null) { say(clearTrayHint()); return; }
        rig.gate.position.x = clamp(p.x, 0, 0.042);
        if (rig.gate.position.x >= 0.023) release();
      },
      onEnd() { if (loaded !== null) { rig.gate.position.x = 0; say(trayMagnet !== null ? clearTrayHint() : 'الملقط ما زال يمسك المغناطيس؛ اسحب نحو اليمين أكثر قليلاً.'); } } };
    // The glass wall constrains the actual path, including on an unsuccessful return.
    function carry(i) {
      const m = rig.magnets[i];
      let trail;
      const available = () => drop && !model.running && !retreat;
      const atMouth = () => loaded === null || loaded === i;
      return { obj: rig.picks[i], anchor: m, plane: 'xy', keepOffset: true, enabled: available,
        hint: hint(available, 'اسحب المغناطيس: ضعه عند فوهة الأنبوب أو على القاعدة'),
        dropzones: [
          { name: 'فوهة الأنبوب', position: mouth, radius: 0.015, enabled: atMouth },
          { name: 'القاعدة', position: docks[i], radius: 0.018, enabled: () => true },
        ],
        onStart() { enter(); carrying = true; trail = [m.position.clone()]; },
        onDrag(p) {
          const start = m.position.clone();
          const end = point(clamp(p.x, -0.24, 0), clamp(p.y, 0.035, 0.647));
          const steps = Math.max(1, Math.ceil(start.distanceTo(end) / 0.003));
          for (let j = 1; j <= steps; j++) {
            let x = start.x + (end.x - start.x) * j / steps, y = start.y + (end.y - start.y) * j / steps;
            const here = m.position;
            if (here.x === 0 && here.y >= DROP_TOP && here.y < 0.623) {
              x = 0; y = Math.max(y, DROP_TOP);
            } else if (x > -0.026 && y > 0.054 && y < 0.623) {
              if (here.y <= 0.054) y = 0.054;
              else if (here.y >= 0.623 && here.x > -0.026) {
                if (atMouth() && Math.abs(x) < 0.006) x = 0;
                else y = 0.623;
              } else x = -0.026;
            }
            if (!atMouth() && x > -0.025 && y > 0.56) x = -0.026;
            here.set(x, y, 0);
            if (!here.equals(trail[trail.length - 1])) trail.push(here.clone());
          }
          if (i === activeMagnet) readFlux(m.position.y, i + 1);
        },
        onEnd(moved, zone) {
          carrying = false;
          if (!moved) return;
          if (zone && m.position.distanceTo(zone.position) < 0.001) {
            if (trayMagnet === i) trayMagnet = null;
            if (zone.position === mouth) {
              loaded = activeMagnet = i; rig.gate.position.x = 0;
              showField();
              readFlux(m.position.y, i + 1);
              say(trayMagnet !== null ? clearTrayHint() : 'المغناطيس مثبّت عند فوهة الأنبوب، ويمكن إفلاته من السكون.');
            } else {
              if (loaded === i) loaded = null;
              say(loaded !== null ? 'الصحن فارغ، فيمكنك سحب المقبض لإفلات المغناطيس عند فوهة الأنبوب.' : 'أُعيد المغناطيس إلى قاعدته، ويمكنك نقل المغناطيس الآخر إلى فوهة الأنبوب.');
            }
          } else {
            slideBack(m, trail, () => { if (i === activeMagnet) readFlux(m.position.y, i + 1); });
            say('المغناطيس ليس في موضعه. ارفعه على امتداد الأنبوب من الخارج، أعلى من الفوهة، ثم ضعه فيها.');
          }
        } };
    }
    // The first magnet has one pick and two distinct physical arrangements.
    const carriers = [carry(0), carry(1)];
    const tip = ctx.tag('', 'pill');
    const hideTip = () => tip.loc(root, 0, -9, 0).text('');
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    const deskHand = draggable(rig.group, [handDrag, plugDrag], { tip });
    const deskDrop = draggable(rig.group, [handle, plugDrag, gate, ...carriers], { tip });
    const activeDesk = () => drop ? deskDrop : deskHand;
    const desk = {
      items: () => activeDesk().items(), hovered: () => activeDesk().hovered(),
      down: (...a) => activeDesk().down(...a), move: (...a) => activeDesk().move(...a), up: (...a) => activeDesk().up(...a),
      update: dt => activeDesk().update(dt), clearDropzones: () => activeDesk().clearDropzones(),
    };
    function reset() {
      desk.clearDropzones(); turns = 300; distance = 0.2;
      handTraces.length = dropTraces.length = 0; rows.clear(); setup(false);
      hideTip(); ui.observePrediction(noSpeedComparison); ui.relock(); ctx.reframe();
    }
    setup(false);
    function finishDrop() {
      trayMagnet = activeMagnet;
      dropTraces.push(trace); recordBox.hidden = false;
      rows.add([(distance * 100).toFixed(1), String(turns), activeMagnet ? 'B' : 'A', trace.peak.toFixed(3)]);
      let message = 'عند دخول الوشيعة والخروج منها تكون إشارة التوتر متعاكسة، وبعد توقف المغناطيس يعود التوتر إلى الصفر. أعِد المغناطيس على امتداد الأنبوب من الخارج إلى الفوهة، وغيّر شرطاً واحداً فقط ثم قِس مرة أخرى.';
      const factor = reference && dropFactor(trace, reference);
      if (factor === 'height') message = 'في المرة التي كانت فيها الوشيعة أخفض، مرّ المغناطيس بها أسرع، فكانت القيمة العظمى للتوتر أكبر.';
      if (factor === 'turns') message = 'المغناطيس نفسه يمر بالموضع نفسه، فتكون القيمة العظمى للتوتر في وشيعة \u2066600\u2069 لفة نحو ضعفيها في وشيعة \u2066300\u2069 لفة.';
      if (factor === 'magnet') message = 'موضع الوشيعة وعدد لفاتها متساويان، والمغناطيس الأقوى B يولّد قيمة عظمى أكبر للتوتر.';
      say(message);
      if (factor) unlocked();
    }
    const check = (ok, message) => { if (!ok) throw Error(message); };
    const locked = () => ui.el.querySelector('.flap').classList.contains('locked');
    const qa = qaFlow(desk, [
      { name: 'أدخل المغناطيس', drag: rig.picks[0], to: point(0, DOWN) },
      { name: 'تحقق: يوجد تدفق مغناطيسي والتيار يعود إلى الصفر', run() { check(locked() && handTraces.length === 1 && flux > 0.4 && trace.peak > 0 && Math.abs(needle) < 0.1, 'ظاهرة الإدخال الواحد أو حالة الإنجاز غير مطابقة'); } },
      { name: 'أخرج المغناطيس', drag: rig.picks[0], to: point(0, UP) },
      { name: 'القابس بين مربطين', drag: rig.plug, to: () => point(0.105, rig.coil.position.y - 0.06, 0.055) },
      { name: 'تحقق من عودة القابس', run() { check(feedback.textContent === missedPlug && rig.plug.position.distanceTo(port(300)) < 0.001, 'وصل القابس خطأً'); } },
      { name: 'صِل ستمئة لفة', drag: rig.plug, to: () => port(600) },
      { name: 'أدخل المغناطيس مرة أخرى', drag: rig.picks[0], to: point(0, DOWN) },
      { name: 'قارن الإدخالين', run() { check(trace.turns === 600 && reference.turns === 300 && reference.direction === 'إدخال', 'لم يُحفظ المنحني'); choices.el.querySelectorAll('button')[1].click(); } },
      { name: 'انقل الوشيعة إلى خمسين سنتيمتراً', drag: rig.handle, to: point(0, 0.1) },
      { name: 'افتح الملقط وسجّل التوتر', drag: rig.gateHandle, to: point(0.04, DROP_TOP + 0.01), wait: 12 },
      { name: 'تحقق من السقوط الأول، وضع المغناطيس B من خارج الأنبوب', run() {
        check(locked() && model.finished && rows.rows.length === 1 && Math.abs(distance - 0.5) < 0.004 && trace.peak > 0.24, 'سجل السقوط الأول أو حالة الإنجاز غير مطابقة');
        const b = desk.items().find(d => d.obj === rig.picks[1]);
        b.onStart(docks[1]);
        for (const p of [point(docks[1].x, 0.64), point(0, 0.64), mouth]) b.onDrag(p, docks[1]);
        b.onEnd(true);
        check(loaded === 1 && feedback.textContent === clearTrayHint(), 'لم يُنبَّه إلى إفراغ الصحن عند تغيير المغناطيس');
      } },
      { name: 'محاولة سحب المقبض وفي الصحن مغناطيس', drag: rig.gateHandle, to: point(0.04, DROP_TOP + 0.01) },
      { name: 'تحقق من أن الملقط ما زال مغلقاً', run() { check(locked() && loaded === 1 && trayMagnet === 0 && rig.gate.position.x === 0 && rows.rows.length === 1, 'سُمح بالإفلات قبل إفراغ الصحن'); } },
      { name: 'أعِد المغناطيس القديم إلى القاعدة A', drag: rig.picks[0], to: docks[0] },
      { name: 'أفلت المغناطيس الأقوى', drag: rig.gateHandle, to: point(0.04, DROP_TOP + 0.01), wait: 12 },
      { name: 'تحقق من مقارنة المغناطيسين واكشف النص', run() {
        check(!locked() && trayMagnet === 1 && rows.rows.length === 2 && Math.abs(trace.peak / reference.peak - 2) < 0.001, 'خطأ في مقارنة المغناطيسين أو في حكم الإنجاز');
        ui.go(2); ui.el.querySelector('.flap-front').click();
        check(ui.el.querySelector('.verdict').textContent.includes(noSpeedComparison), 'سُجّلت مقارنة السقوط على أنها نتيجة مقارنة سرعة الإدخال باليد');
      } },
    ]);
    return {
      group: root, pointer: desk, reset, toggles: [], card: false,
      size: { w: 0.65, d: 0.26, h: 0.65 }, view: { elev: 16, azim: -8, frameMargin: 1.05 },
      mount(panel) {
        // Reserve a place beside the citation for the notebook's completion stamp.
        const source = panel.el.querySelector('.answer .src');
        if (source) { source.style.paddingRight = '84px'; source.style.minHeight = '68px'; }
        ui = panel; ui.observePrediction(noSpeedComparison); ui.status('قارن سرعة تغيّر التدفق المغناطيسي بشدة القوة المحركة المتحرضة.');
        ui.controls.append(choices.el, h('div', {}, instruction, feedback));
        ui.data.append(caption, plot.el, legend, recordBox, buttons([{ text: 'أعِد كل شيء', ghost: true, onClick: reset }]).el);
        ui.notes.append(h('p', { class: 'note' }, 'عند الإدخال باليد تكون المقاومة الكلية للدارة ثابتة \u20661 kΩ\u2069. وعند السقوط نصل بدلاً من ذلك حسّاس توتر كبير المقاومة، ويُعرض المشهد مبطّأً 8 مرات، والزمن في المخطط هو زمن السقوط الفعلي. وكلما كثرت النقاط، كان صافي التدفق المغناطيسي عبر لفة واحدة أكبر.'));
      },
      update(dt) {
        desk.update(dt);
        const now = performance.now();
        if (retreat) {
          retreat.time = Math.min(1, retreat.time + dt / 0.38);
          retreat.route.getPointAt(retreat.time, retreat.obj.position); retreat.update();
          if (retreat.time >= 1) retreat = null;
        }
        if (drop && model.running) {
          const s = model.advance(dt / 8);
          rig.magnets[activeMagnet].position.y = model.y;
          trace.time = model.time; trace.peak = model.peak;
          signal = s.voltage; readFlux(model.y, activeMagnet + 1); dirty = true;
          if (model.finished) finishDrop();
        }
        if (hand && now - hand.last > 90) {
          if (hand.trial) { addSample(trace, (now - hand.start) / 1000, 0); if (feedback.textContent !== still) say(still); }
          hand.last = now; signal = 0;
        }
        needle += (signal - needle) * -Math.expm1(-dt / (drop ? 0.025 : 0.055));
        instrument();
        if (dirty && now - lastPlot > 40) { graph(); lastPlot = now; }
      },
      dispose() { canvas.removeEventListener('pointerleave', hideTip); deskHand.dispose(); deskDrop.dispose(); rig.dispose(); },
      debug: { qa, get state() { return { drop, turns, distance, loaded, flux, signal, needle, records: rows.rows, traces: handTraces.map(t => [t.direction, t.turns, t.peak, t.time]), y: rig.magnets[0].position.y }; } },
    };
  },
};
