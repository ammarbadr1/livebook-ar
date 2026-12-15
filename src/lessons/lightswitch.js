// 图5.3-5甲。可调电阻、光敏面、遮光片与红灯一直留在同一块实验板上。
import { lightSwitchRig, SENSOR_X, SHADE_HOME } from './kit/lightSwitchRig.js';
import { VISIBLE_CURRENT, sensorLux, lightSwitchReadings, DAYLIGHT_LUX } from './kit/lightSwitch.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { table, buttons, h } from './kit/ui.js';

const initialR = 8000;
const dialGain = 400000;
const stepTitles = { connect: 'صِل الأسلاك وغذِّ الدارة', trim: 'اضبط المصباح في الضوء', cover: 'احجب الضوء فيضيء', uncover: 'أزِل الحاجبة فينطفئ' };
const connectHints = ['اسحب قابس \u2066R₁\u2069 إلى المربط الموجب الأحمر.', 'اسحب قابس RG إلى المربط السالب الأسود.', 'اسحب قابس المصباح الأحمر إلى المجمِّع c.'];
const leadNames = ['R₁', 'RG', 'المصباح الأحمر'];

// 照图 5.3-5 甲画成接线参照，两条支路共用电源正、负极。
function circuitFigure() {
  const canvas = h('canvas', { width: 300, height: 160, role: 'img',
    'aria-label': 'منتصف \u2066R₁\u2069 وRG موصول بالقاعدة b، والمصباح الأحمر موصول بالسالب عبر المجمِّع c والباعث e.',
    style: 'display:block;width:100%;max-width:320px;height:auto;margin:4px auto' });
  const g = canvas.getContext('2d');
  g.strokeStyle = g.fillStyle = '#374640';
  g.lineWidth = 1.7;
  g.lineJoin = 'round';
  function line(...points) {
    g.beginPath(); g.moveTo(...points[0]);
    points.slice(1).forEach(p => g.lineTo(...p));
    g.stroke();
  }
  function arrow(x, y, dx, dy) {
    const a = Math.atan2(dy, dx);
    line([x, y], [x + dx, y + dy]);
    g.beginPath(); g.moveTo(x + dx, y + dy);
    for (const d of [-0.45, 0.45]) g.lineTo(x + dx - 6 * Math.cos(a + d), y + dy - 6 * Math.sin(a + d));
    g.closePath(); g.fill();
  }
  g.font = '15px sans-serif';
  line([260, 14], [70, 14], [70, 36]);
  g.strokeRect(65, 36, 10, 25);
  line([87, 14], [87, 48]); arrow(87, 48, -11, 0);
  line([70, 61], [70, 102]); g.strokeRect(65, 102, 10, 22);
  arrow(45, 96, 14, 12); arrow(42, 104, 14, 12);
  line([70, 124], [70, 145], [260, 145]);
  line([191, 14], [191, 29]); g.strokeRect(186, 29, 10, 19);
  line([191, 48], [191, 57]); line([184, 57], [198, 57], [191, 69], [184, 57]);
  line([184, 69], [198, 69]); arrow(201, 61, 9, -7); arrow(205, 68, 9, -7);
  line([191, 69], [191, 78], [170, 92]); line([170, 83], [170, 112]);
  line([70, 97], [170, 97]); arrow(170, 103, 21, 14); line([191, 117], [191, 145]);
  for (const [x, y] of [[70, 14], [87, 14], [191, 14], [70, 97], [191, 145]]) {
    g.beginPath(); g.arc(x, y, 2.7, 0, 2 * Math.PI); g.fill();
  }
  for (const [label, x, y] of [['＋', 264, 20], ['−', 266, 151], ['R₁', 39, 53], ['RG', 79, 121],
    ['R₂', 200, 45], ['LED', 218, 71], ['b', 153, 92], ['c', 197, 86], ['e', 198, 122]]) g.fillText(label, x, y);
  return canvas;
}
export default {
  id: 'lightswitch',
  fig: '',
  title: 'صنع قاطعة ضوئية بمقاومة ضوئية',
  stampText: 'ضبط',
  predict: {
    q: 'كيف نجعل مصباح الشارع يضيء تلقائياً عند حلول الظلام، وينطفئ تلقائياً عند طلوع النهار؟ اضبطه أولاً في الضوء حتى ينطفئ المصباح الأحمر بالكاد، ثم احجب المقاومة الضوئية؛ فماذا تتوقع أن يحدث للمصباح الأحمر؟',
    options: ['يضيء', 'يبقى منطفئاً'],
    answer: 0,
  },
  conclusion: {
    page: 110, rect: [216.5, 369.38, 537.56, 497.68],
    quote: 'عندما يكون ضوء المحيط قوياً نسبياً، تكون قيمة المقاومة الضوئية RG صغيرة جداً، فلا يتوصّل الترانزستور، وتكون دارة الثنائي الضوئي أو المرحّل بمنزلة دارة مفتوحة، أي أن الثنائي الضوئي لا يعمل؛ والمرحّل في حالة الفتح العادية، فلا يضيء المصباح الصغير L. وعندما يكون ضوء المحيط ضعيفاً نسبياً، تكبر قيمة المقاومة الضوئية RG، فيتوصّل الترانزستور، ويحصل على تيار قاعدة كافٍ، فيتولد تيار مجمِّع كبير نسبياً، يضيء الثنائي الضوئي أو يحرّك المرحّل فيجذب ويضيء المصباح الصغير L.',
    why: 'المقاومة القابلة للضبط موصولة بالموجب، والمقاومة الضوئية بالسالب، ومنتصفهما موصول بالقاعدة. وموضع الذراعين العلوية والسفلية، والضوء، والمقاومة القابلة للضبط، تحدد معاً هل يتوصّل الترانزستور.',
    src: 'تجارب إضافية · الكهرباء',
  },
  create(ctx) {
    const rig = lightSwitchRig();
    const { group, S, shade, knob, leads, ports } = rig;
    const rows = table(['إضاءة المقاومة الضوئية', 'المصباح الأحمر']);
    const tip = h('div', { class: 'hover-tip' });
    const layout = h('style', {}, `
      @media (max-width:760px) {
        body.lesson-on #viewctl { flex-direction:row; align-items:center; top:54px; bottom:auto; right:8px; gap:4px }
        #viewctl .lesson-community { margin:0; border:0; padding:0 }
        #viewctl .show-tg:last-of-type { margin:0 }
      }
    `);
    const canvas = document.getElementById('c');
    const returns = new Map();
    let ui, aim, resistance, atGrab, firstR, firstX, compared, dragging, cancelled;
    const bar = lessonBar({ ...ctx, group, steps: Object.entries(stepTitles).map(([id, title]) => ({
      id, title, todo: title, target: () => aim,
    })) });
    const rail = i => ({ p: '+', n: '−' }[leads[i].to?.[0]] || null);
    const missing = () => [rail(0) === '+', rail(1) === '−', leads[2].to === 'c'].indexOf(false);
    const uncovered = () => sensorLux(shade.position.x - SENSOR_X, 0) >= DAYLIGHT_LUX - 0.001;
    const current = (x = shade.position.x, dial = resistance) => lightSwitchReadings({
      power: S.closed, resistance: dial, lux: sensorLux(x - SENSOR_X, 0), r1Rail: rail(0), photoRail: rail(1),
      collectorWire: leads[2].to === 'c',
    }).collector;
    const lit = x => current(x) >= VISIBLE_CURRENT;
    const draw = () => rig.draw(resistance, current());
    function say(text, target) {
      aim = target;
      bar.say(text);
    }
    function guide(prefix = '') {
      const give = (text, target) => say(prefix + text, target);
      const i = missing();
      if (i !== -1) {
        if (S.closed) return give('الوصل غير جاهز. افتح القاطعة أولاً، ثم تحقق من القوابس بحسب المخطط.', rig.switchPick);
        return give(connectHints[i], leads[i].plug);
      }
      if (!S.closed) return give('وُصلت الأسلاك الثلاثة، فأغلق القاطعة لتغذية الدارة.', rig.switchPick);
      if (bar.finished) {
        if (compared) return give('بعد زيادة \u2066R₁\u2069، لا يضيء المصباح إلا بعد أن تتجاوز الحاجبة الخط الأحمر السابق.');
        return give('ويمكنك أيضاً زيادة \u2066R₁\u2069 في الضوء، ثم تجربة متى يضيء المصباح.');
      }
      if (!bar.has('trim')) {
        if (!uncovered()) return give('أبعد الحاجبة أولاً عن فوق RG، لتتلقى ضوءاً كافياً.', shade);
        if (lit()) return give('المصباح الأحمر ما زال مضيئاً في الضوء. اسحب الزر، ليتجه المؤشر نحو تدريجة أكبر، وتوقف عندما ينطفئ المصباح بالكاد.', knob);
        return give('تجاوزت الضبط. أنقص \u2066R₁\u2069 أولاً ليضيء المصباح، ثم زدها ببطء حتى ينطفئ بالكاد.', knob);
      }
      if (!bar.has('cover')) return give('ادفع الحاجبة نحو RG، وارصد متى يضيء المصباح الأحمر.', shade);
      if (!lit()) return give('انطفأ المصباح. ادفع الحاجبة أولاً نحو RG، حتى يضيء المصباح الأحمر من جديد.', shade);
      return give('أبعد الحاجبة عن فوق RG، وارصد متى ينطفئ المصباح الأحمر عندما يشتد الضوء.', shade);
    }
    function turnPower() {
      S.toggle();
      draw();
      if (S.closed && missing() === -1) bar.done('connect');
      guide(S.closed ? 'أُغلقت القاطعة.' : 'فُتحت القاطعة.');
    }
    function wireItem(lead, i) {
      let origin, moved;
      return {
        obj: lead.plug, plane: 'xz', offset: 0.014, keepOffset: true,
        hint: 'اسحب: صِل قابس ' + leadNames[i] + '',
        enabled: () => !returns.has(lead),
        onStart() { moved = false; origin = lead.plug.position.clone(); },
        onDrag(p) {
          if (S.closed) return say('القابس ما زال في مكانه. افتح القاطعة أولاً ثم غيّر الوصل.', rig.switchPick);
          moved = true;
          lead.plug.position.set(clamp(p.x, -0.19, 0.20), origin.y, clamp(p.z, -0.11, 0.12));
          rig.route(i);
        },
        onEnd() {
          if (!moved) return;
          if (cancelled) {
            returns.set(lead, { from: lead.plug.position.clone(), origin, i, t: 0 });
            return guide();
          }
          const pos = lead.plug.position;
          const nearest = Object.keys(ports).reduce((best, key) => {
            const d = Math.hypot(ports[key].x - pos.x, ports[key].z - pos.z);
            return d < best.d ? { key, d } : best;
          }, { key: null, d: 0.014 });
          const key = nearest.key;
          const occupied = key && leads.some(l => l !== lead && l.to === key);
          if (!key || occupied || (i === 2) !== (key === 'c')) {
            returns.set(lead, { from: pos.clone(), origin, i, t: 0 });
            return guide(occupied ? 'في هذا المربط قابس آخر.' : 'القابس لم يوصل، فأُعيد إلى مكانه.');
          }
          lead.to = key;
          pos.copy(ports[key]); pos.y += 0.005;
          rig.route(i); draw();
          if (!bar.finished && missing() !== -1 && bar.has('connect')) {
            bar.undo('connect', 'trim', 'cover');
            rows.clear(); firstX = firstR = null; rig.mark.visible = false;
          }
          const wrong = i === 0 && rail(0) !== '+' || i === 1 && rail(1) !== '−';
          const feedback = ['وُصلت \u2066R₁\u2069 بالموجب.', 'وُصلت RG بالسالب.', 'وُصل المصباح الأحمر بالمجمِّع.'];
          guide(wrong ? 'هذا القابس موصول بقطبية خاطئة.' : missing() === -1 ? '' : feedback[i]);
        },
      };
    }
    let crossed;
    function slide(p) {
      const from = shade.position.x;
      shade.position.x = clamp(p.x, SENSOR_X, SHADE_HOME);
      draw();
      if (!S.closed || missing() !== -1 || !bar.has('trim')) return;
      const x = shade.position.x;
      if (x < from && !lit(from) && lit(x)) {
        if (!bar.has('cover')) {
          crossed = true;
          // 保存刚达到可见亮度的位置，快拖时也不会把松手处误作阈值。
          let lo = x, hi = from;
          for (let n = 0; n < 16; n++) {
            const mid = (lo + hi) / 2;
            if (lit(mid)) lo = mid; else hi = mid;
          }
          firstX = lo; firstR = resistance;
          rig.mark.position.x = firstX; rig.mark.visible = true;
          rows.add(['احجب الضوء تدريجياً', 'يضيء']);
          bar.done('cover');
          guide('ضعف الضوء، فكبرت قيمة RG، فأضاء المصباح الأحمر.');
        } else if (!bar.finished) {
          crossed = true; guide('أضاء المصباح الأحمر.');
        } else if (resistance > firstR && !lit(firstX)) {
          compared = true; guide();
        }
      }
      if (x > from && bar.has('cover') && !bar.finished && lit(from) && !lit(x)) {
        crossed = true;
        rows.add(['أعِد الضوء', 'ينطفئ']);
        bar.done('uncover'); guide('اشتد الضوء، فانطفأ المصباح الأحمر تلقائياً.');
      }
    }
    const desk = draggable(group, [
      ...leads.map(wireItem),
      { obj: shade, anchor: shade, keepOffset: true, plane: 'xz', offset: shade.position.y,
        hint: 'اسحب يميناً ويساراً: احجب الضوء أو اسمح به', onStart() { crossed = false; }, onDrag: slide,
        onEnd(moved) {
          if (!moved || crossed) return;
          if (!bar.has('trim') || !S.closed || missing() !== -1) guide();
          else if (!bar.has('cover')) guide('الحجب غير كافٍ بعد، والمصباح ما زال منطفئاً.');
          else if (!bar.finished && lit()) guide('المصباح الأحمر مضيء.');
        } },
      { obj: knob, plane: 'xz', offset: knob.position.y, hint: 'اسحب يميناً ويساراً: أدِر \u2066R₁\u2069',
        onStart() { atGrab = resistance; },
        onDrag(p, start) {
          if (bar.has('trim') && (!uncovered() || !S.closed || missing() !== -1 || (bar.has('cover') && !bar.finished))) return;
          resistance = clamp(atGrab + (p.x - start.x) * dialGain, 1000, 51000);
          if (atGrab !== resistance) compared = false;
          draw();
        },
        onEnd(moved) {
          if (cancelled) { resistance = atGrab; draw(); return guide(); }
          if (!moved || atGrab === resistance || bar.finished || !S.closed || missing() !== -1 || !uncovered()) return guide();
          // 容许学生在灯熄灭的边缘有少量手势误差。
          if (!lit() && current(shade.position.x, resistance / 1.12) >= VISIBLE_CURRENT) {
            if (!bar.has('trim')) rows.add(['اضبط \u2066R₁\u2069 في الضوء', 'ينطفئ بالكاد']);
            bar.done('trim'); guide('في الضوء انطفأ المصباح الأحمر بالكاد.');
          } else {
            if (bar.has('trim')) { bar.undo('trim'); rows.clear(); }
            guide();
          }
        } },
    ], { taps: [{ obj: rig.switchPick, hint: () => S.closed ? 'انقر: افتح القاطعة' : 'انقر: أغلق القاطعة', onTap: turnPower }] });
    const hideTip = () => tip.classList.remove('on');
    canvas.addEventListener('pointerleave', hideTip);
    const pointer = {
      items: () => desk.items().filter(it => it.enabled?.() !== false),
      down(ray, e) {
        if (ui?.step === 2) return false;
        hideTip();
        dragging = desk.down(ray, e);
        if (dragging && ui?.step === 0) ui.go(1);
        return dragging;
      },
      move(ray, e) {
        if (!dragging && ui?.step !== 1) { hideTip(); return false; }
        const held = desk.move(ray, e), item = desk.hovered();
        if (held || !item || !e || e.pointerType === 'touch') { hideTip(); return held; }
        tip.textContent = typeof item.hint === 'function' ? item.hint() : item.hint;
        tip.style.transform = 'translate(' + clamp(e.clientX + 12, 4, innerWidth - tip.offsetWidth - 4) + 'px,' +
          Math.min(e.clientY + 18, innerHeight - 36) + 'px)';
        tip.classList.add('on');
        return false;
      },
      up(ray, e) {
        cancelled = e?.type === 'pointercancel'; dragging = false;
        const handled = desk.up(ray, e);
        cancelled = false; return handled;
      },
    };
    function reset() {
      returns.clear(); rows.clear(); hideTip();
      S.closed = false; S.update(1);
      resistance = initialR; firstR = firstX = null; compared = dragging = false;
      shade.position.x = SHADE_HOME; rig.mark.visible = false;
      leads.forEach((l, i) => { l.to = null; l.plug.position.copy(l.home); rig.route(i); });
      bar.undo(...Object.keys(stepTitles)); ui?.relock(); draw(); guide();
      if (ui) ctx.reframe();
    }
    reset();
    const mounted = new group.constructor();
    mounted.add(group); group.position.y = 0.0066;
    const wire = (i, key) => ({ name: leadNames[i] + ' إلى ' + key, drag: leads[i].plug, to: ports[key] });
    function adjust(value) {
      const step = qaFlow(desk, [{ name: 'اضبط الزر على ' + value, drag: knob,
        to: () => knob.position.clone().setX(knob.position.x + (value - resistance) / dialGain) }])[0];
      step.run = () => {
        const d = desk.items().find(it => it.obj === knob);
        d.onStart(); d.onDrag(step.mouse.to(), knob.position); d.onEnd(true);
      };
      return step;
    }
    const toggle = { name: 'حرّك القاطعة السكينية', tap: rig.switchPick };
    const cover = { name: 'احجب السطح الحساس للضوء', drag: shade, to: () => shade.position.clone().setX(SENSOR_X) };
    const uncover = { name: 'أعِد الضوء', drag: shade, to: () => shade.position.clone().setX(SHADE_HOME) };
    const check = (pass, msg) => { if (!pass) throw Error(msg); };
    const qa = [
      { name: 'القابس لم يوضع على المربط', drag: leads[0].plug, to: leads[0].home.clone().setX(-0.026) },
      { name: 'تحقق من عودة القابس', run: () => check(leads[0].plug.position.equals(leads[0].home), 'لم يعُد') },
      toggle, { name: 'لا يضيء المصباح الأحمر والدارة مفتوحة', run: () => check(!lit() && bar.current === 'connect', 'اكتمل التغذية دون وصل الأسلاك') }, toggle,
      wire(0, 'n1'), wire(0, 'p1'), wire(1, 'n1'), wire(2, 'c'), toggle,
      adjust(32000), { name: 'تجاوز ضبط الزر', run: () => check(!lit() && bar.current === 'trim', 'اكتمل رغم تجاوز الضبط') },
      adjust(10500), adjust(15200), cover, uncover,
      { name: 'تحقق من سجل الإضاءة والإطفاء', run: () => check(bar.finished && !lit() && rows.rows.length === 3, 'لم يكتمل رصد الإضاءة والإطفاء') },
      adjust(34000), cover, { name: 'زيادة المقاومة تتطلب حجباً أشد', run: () => check(compared && lit(), 'لم تظهر الظاهرة المقارنة') }, uncover,
      { name: 'اكشف نص الكتاب', run() { ui.go(2); ui.el.querySelector('.flap-front').click(); } },
    ].map(s => s.mouse ? s : qaFlow(desk, [s])[0]);
    return {
      group: mounted, card: false, size: { w: 0.43, h: 0.20, d: 0.27 },
      view: { elev: 35, azim: 3, frameMargin: 1.06 }, toggles: ['steps'], pointer, reset,
      mount(panel) {
        ui = panel;
        bar.attach({ need: () => ui.need(''), unlock() { ui.unlock(); ui.need(''); } });
        ui.status('الثنائي الضوئي الأحمر يحاكي مصباح الشارع.');
        ui.controls.append(circuitFigure(), h('p', {}, 'عندما تحجب الحاجبة RG تماماً، يبقى قليل من الضوء المتبعثر يصل إليها. وقيمة RG وشرط الإضاءة الذي يضيء عنده المصباح الأحمر بالكاد توضيحيان في النموذج.'));
        ui.data.append(rows.el, buttons([{ text: 'ابدأ من جديد', ghost: true, onClick: reset }]).el);
        ui.el.querySelector('.answer .src').style.cssText = 'padding-right:82px;min-height:52px';
        document.head.append(layout); document.body.append(tip); guide();
      },
      update(dt) {
        bar.update(dt); S.update(dt);
        for (const [lead, r] of returns) {
          r.t = Math.min(1, r.t + dt / 0.36);
          if (r.t === 1) { lead.plug.position.copy(r.origin); returns.delete(lead); }
          else lead.plug.position.lerpVectors(r.from, r.origin, r.t * (2 - r.t));
          rig.route(r.i);
        }
        if (ui?.step !== 1) hideTip();
      },
      dispose() { canvas.removeEventListener('pointerleave', hideTip); tip.remove(); layout.remove(); desk.dispose(); bar.dispose(); },
      debug: { bar, qa },
    };
  },
};
