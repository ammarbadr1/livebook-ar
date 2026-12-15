import * as THREE from 'three';
import { doubleSlitRig, drawAlignment, AXIS, DOUBLE_X, SINGLE_X, FILTER_X, SCREEN_X } from './kit/doubleSlitRig.js';
import { SLIT_SEPARATIONS, FILTER_WAVELENGTH, measuredWavelength, stripeIntensity } from './kit/doubleSlit.js';
import { clamp, draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { h, table } from './kit/ui.js';

const length = SCREEN_X - DOUBLE_X;
const stations = [SINGLE_X, DOUBLE_X, DOUBLE_X, FILTER_X, FILTER_X];
const labels = ['صفيحة الشق الواحد', 'صفيحة شقين \u20660.36 mm\u2069', 'صفيحة شقين \u20660.18 mm\u2069', 'مرشّح أحمر', 'مرشّح أزرق'];
const trials = [[1, 4], [1, 3], [2, 3]];
const point = (x, y, z) => new THREE.Vector3(x, y, z);

export default {
  id: 'doubleslit', fig: '', title: 'قياس طول موجة الضوء بتداخل الشقين', stampText: 'قياس',
  predict: {
    q: 'كيف نقيس طول موجة الضوء بتداخل الشقين؟ إذا أبقينا بعد الحاجز والمسافة بين الشقين ثابتين، واستبدلنا الضوء الأحمر بالأزرق، فكيف تتغير المسافة بين الأهداب المضيئة؟',
    options: ['تكبر المسافة', 'تصغر المسافة', 'تبقى المسافة نفسها'], answer: 0,
  },
  conclusion: {
    page: 105, rect: [64.27, 637.19, 379.6, 698.35],
    quote: 'المقادير الفيزيائية المطلوب قياسها في هذه التجربة هي بعد الشقين عن الحاجز l، والمسافة بين هدبين مضيئين متجاورين \u2066Δx\u2069 (والمسافة بين الشقين d معلومة).',
    src: 'تجارب إضافية · البصريات',
  },
  create(ctx) {
    const rig = doubleSlitRig();
    const { group, lamp, housing, power, ruler, scope, screw, cards, homes } = rig;
    const root = new THREE.Group();
    root.add(group);
    const picks = cards.map(card => card.children.find(child => child.userData.pick));
    const installed = new Set(), returns = new Map();
    let ui, lit, aligned, view, trial, mm, marks, ends, order, target, ray, offset, startMM, startYaw, startHeight, lampDrag, showSeats;
    const steps = [['axis', 'اضبط المنبع الضوئي'], ['cards', 'ركّب صفيحة الشق والمرشّح'], ['length', 'قِس بعد الحاجز'], ['spacing', 'قِس المسافة بين الأهداب المضيئة'], ['compare', 'استبدل الصفيحة وقارن']];
    const bar = lessonBar({ ...ctx, group, back: leave, steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => target })) });
    const rows = table(['الضوء', 'd / mm', 'Δx / mm', 'λ / nm']);
    const field = h('input', { type: 'number', step: 'any', inputmode: 'decimal', required: true, style: 'width:6em;margin:0 .4em' });
    const caption = h('span'), submit = h('button', { type: 'submit', class: 'go', style: 'width:auto;margin:0' }, 'سجّل');
    const form = h('form', { onsubmit: event => { event.preventDefault(); read(); } }, h('label', {}, caption, field), submit);
    const work = h('div', { style: 'color:#453f37;font-size:14px;line-height:1.55;font-variant-numeric:tabular-nums' });
    const preview = h('canvas', { width: 300, height: 112, style: 'width:min(100%,300px);height:auto' });
    const screen = scope.screen;
    const yawGain = 0.4;
    const spotX = () => (SCREEN_X - lamp.position.x) * Math.tan(lamp.rotation.y);
    const heightOK = () => Math.abs(lamp.position.y - AXIS) <= 0.002;
    const angleOK = () => Math.abs(spotX()) <= 0.002;
    const cardAt = index => point(stations[index], AXIS, 0);
    const pair = () => trials[trial];
    const pending = () => pair() && [0, ...pair()].find(index => !installed.has(index));
    const ready = () => pair() && pending() === undefined;
    const separation = () => SLIT_SEPARATIONS[pair()[0] - 1];
    const wave = () => FILTER_WAVELENGTH[pair()[1] === 4 ? 'blue' : 'red'];
    const pitch = () => wave() * length / separation() * 1000;
    const endpoint = () => ends.length ? SCREEN_X : DOUBLE_X;
    function expose() {
      const filter = installed.has(4) ? 'blue' : installed.has(3) ? 'red' : null;
      rig.illuminate(lit, filter);
      scope.expose({ lit, single: installed.has(0), double: installed.has(1) || installed.has(2), filter,
        separation: SLIT_SEPARATIONS[installed.has(2) ? 1 : 0], length, offset: installed.size ? 0 : spotX() / scope.group.scale.x,
        height: (lamp.position.y - AXIS) / scope.group.scale.y, marks: view === 'count' ? marks : [] });
      scope.move(installed.size ? mm : 8);
      scope.cross.visible = lit && (view === 'scope' || !installed.size);
      rig.showReading(view === 'drum', mm);
      preview.hidden = !lit || !!view || !pair() || (installed.size > 0 && !showSeats);
      if (!preview.hidden) drawAlignment(preview, scope, installed.has(0), installed.has(1) || installed.has(2), installed.has(2));
    }
    function say(text, obj) { target = obj || null; bar.say(text); }
    function guide(prefix = '') {
      const tell = (text, obj) => say(prefix + text, obj);
      if (!pair()) return tell('سُجّلت أطوال الموجات الثلاثة، فيمكنك كشف استنتاج الكتاب.');
      if (!lit) return tell('انقر على قاطعة قاعدة المصباح، وانظر أولاً ماذا يظهر على الحاجز دون الشقين.', power);
      if (!aligned) {
        if (heightOK()) return tell('ضُبط الارتفاع. اسحب المصباح يميناً ويساراً لتضبط الزاوية، حتى تنتقل البقعة المضيئة إلى مركز الحاجز.', housing);
        if (angleOK()) return tell('ضُبطت الزاوية. اسحب المصباح للأعلى وللأسفل لتضبط الارتفاع، حتى تنتقل البقعة المضيئة إلى مركز الحاجز.', housing);
        return tell('اسحب المصباح للأعلى وللأسفل لتضبط الارتفاع، ويميناً ويساراً لتضبط الزاوية، حتى تنتقل البقعة المضيئة إلى مركز الحاجز.', housing);
      }
      const index = pending();
      if (index !== undefined) {
        const old = [...installed].find(card => stations[card] === stations[index]);
        if (old !== undefined) return tell(`اسحب ${labels[old]} عائداً إلى موضعه، ثم ضع ${labels[index]}.`, cards[old]);
        return tell(`اسحب ${labels[index]} إلى ${index === 0 ? 'حامل الشق الواحد أمام فوهة الأنبوب' : index < 3 ? 'حامل الشقين عند فوهة الأنبوب' : 'ما بين العدسة والشق الواحد'}.`, cards[index]);
      }
      if (ends.length < 2) return view === 'ruler' ? tell(`اقرأ تدريجة المسطرة التي يشير إليها خط ${ends.length ? 'الحاجز الزجاجي المصنفر' : 'الشقين'}، وسجّل الموضع.`) : tell('انقر على المسطرة، واقرأ موضعي الشقين والحاجز.', rig.indices[ends.length]);
      if (view === 'drum') return tell('اقرأ تدريجة الأسطوانة الثابتة وتدريجة العجلة اليدوية، وسجّل مجموعهما.');
      if (view === 'count') return tell('مع احتساب الطرفين، كم هدباً مضيئاً عددت؟');
      if (view !== 'scope') return tell('انقر على العينية في الطرف الأيمن، وانظر إلى الأهداب ولوح التقسيم.', screen);
      return tell(marks.length ? 'أدِر نحو هدب مضيء آخر، وعُدّ أثناء الإدارة؛ وبعد التصويب انقر على الهدب لتقرأ.' : 'اسحب العجلة اليدوية للأعلى وللأسفل، ليصوّب الخط العمودي نحو مركز الهدب المضيء؛ ثم انقر على الهدب لتقرأ.', screw.grip);
    }
    function fields() {
      form.hidden = !['ruler', 'drum', 'count'].includes(view);
      field.value = '';
      caption.textContent = view === 'ruler' ? (ends.length ? 'موضع الحاجز \u2066/ cm\u2069' : 'موضع الشقين \u2066/ cm\u2069') : view === 'count' ? 'عدد الأهداب المضيئة n' : 'قراءة العجلة اليدوية \u2066/ mm\u2069';
      if (!form.hidden) ui?.fold(false);
    }
    function leave() {
      ctx.back(); view = null;
      bar.near(false); fields(); expose(); guide();
    }
    function closeup(which, pos, dir, dist) {
      view = which; ctx.look(pos, dir, dist, leave); bar.near(true); fields(); expose(); guide();
    }
    function eye() { closeup(marks.length === 2 ? 'count' : 'scope', [SCREEN_X + 0.016, AXIS, -0.022], [1, 0, 0], ctx.camera.aspect < 1 ? 0.31 : 0.235); }
    function scaleView() { closeup('ruler', [endpoint(), 0.009, 0.074], [0, 1, 0.02], 0.17); }
    function inspect() {
      order = Math.round((mm - 8) / pitch());
      if (Math.abs(mm - 8 - order * pitch()) > pitch() * 0.065) return say('انحرف الخط العمودي عن مركز الهدب المضيء. أدِر العجلة قليلاً.', screw.grip);
      if (stripeIntensity((mm - 8) / 1000, length, separation(), wave()) < 0.08) return say('هذا الهدب خافت جداً، فاختر هدباً واضحاً.', screw.grip);
      if (marks.length && marks[0].order === order) return say('ما زال الهدب نفسه. أدِر إلى هدب آخر ثم اقرأ.', screw.grip);
      closeup('drum', [SCREEN_X + 0.007, AXIS, -(rig.screwFrame.position.x + mm / 1000 - 0.004)], [1, 0, 0], 0.048);
    }
    function read() {
      const value = field.valueAsNumber;
      if (!Number.isFinite(value)) return;
      if (view === 'ruler') {
        const expected = (endpoint() - ruler.position.x + 0.5) * 100;
        if (Math.abs(value - expected) > 0.051) return say('لم تطابق الخط. الأرقام على المسطرة بالسنتيمتر، وكل قسم صغير \u20660.1 cm\u2069.');
        ends.push(value);
        if (ends.length === 1) { scaleView(); guide(`الشقان عند \u2066${value} cm\u2069.`); }
        else {
          const distance = Number(((ends[1] - ends[0]) * 10).toFixed(2));
          work.replaceChildren(h('p', {}, `l = (${ends[1]} − ${ends[0]}) cm = ${distance} mm`));
          bar.done('length'); leave(); guide(`بُعد الحاجز \u2066${distance} mm\u2069.`);
        }
      } else if (view === 'drum') {
        if (Math.abs(value - mm) > 0.006) return say('القراءة غير مطابقة. انظر أولاً إلى الأقسام الكاملة وأنصاف الأقسام الظاهرة، ثم أضف عدد أقسام العجلة المحاذية × \u20660.01 mm\u2069.');
        marks.push({ value, order, position: mm });
        if (marks.length === 1) { eye(); guide(`قراءة الهدب الأول \u2066${value} mm\u2069.`); }
        else { eye(); guide(`قراءة الهدب الثاني \u2066${value} mm\u2069.`); }
      } else if (view === 'count') {
        if (value !== Math.abs(marks[1].order - marks[0].order) + 1) return say('عدد الأهداب ليس عدد الفواصل. يجب احتساب الهدبين المضيئين في الطرفين.');
        const [first, last] = marks.map(mark => mark.value);
        const span = Number(Math.abs(last - first).toFixed(4)), distance = Number(((ends[1] - ends[0]) * 10).toFixed(2));
        const spacing = span / (value - 1), slit = (separation() * 1000).toFixed(2);
        const nm = Math.round(measuredWavelength(first, last, value, distance, Number(slit)) * 1e6);
        const color = installed.has(4) ? 'الأزرق' : 'الأحمر';
        rows.add([color, slit, spacing.toFixed(3), String(nm)]);
        work.append(h('p', {}, h('b', {}, `الضوء ${color} · \u2066${slit} mm\u2069`), h('br'), `a = |${last} − ${first}| = ${span} mm`, h('br'), `Δx = a/(n − 1) = ${span}/(${value} − 1) ≈ ${spacing.toFixed(3)} mm`, h('br'), `λ = (d/l)Δx ≈ (${slit}/${distance}) × ${spacing.toFixed(3)} mm ≈ ${nm} nm`));
        trial++; marks = []; leave(); bar.done(trial === 3 ? 'compare' : 'spacing');
        guide(`طول الموجة المقيس في هذه المجموعة نحو \u2066${nm} nm\u2069.`);
      }
    }
    const dragPlane = new THREE.Plane().setFromNormalAndCoplanarPoint(point(0, 1, (AXIS - homes[0].y) / homes[0].z).normalize(), point(0, AXIS, 0));
    function cardPoint() {
      if (!ray) return null;
      const hit = ray.ray.intersectPlane(dragPlane.clone().applyMatrix4(group.matrixWorld), point(0, 0, 0));
      return hit && group.worldToLocal(hit);
    }
    function cardDrag(card, index) {
      const seat = cardAt(index), home = homes[index];
      const origin = () => installed.has(index) ? seat : home;
      function reject(text) { returns.set(card, { from: card.position.clone(), to: origin(), t: 0 }); guide(text); }
      return {
        obj: picks[index], anchor: card, keepOffset: true, plane: 'xz', offset: AXIS,
        enabled: () => lit && aligned && !view && pending() !== undefined && !returns.has(card),
        hint: () => `اسحب: ${installed.has(index) ? 'انزع' : 'ركّب'} ${labels[index]}`,
        onStart() { const pos = cardPoint(); offset = pos && card.position.clone().sub(pos); },
        onDrag(pos) { const hit = cardPoint(); card.position.copy(hit && offset ? hit.add(offset) : pos); },
        onEnd(moved) {
          if (!moved) return;
          const needed = pending();
          if (installed.has(index)) {
            if (card.position.distanceTo(home) > 0.038 || stations[needed] !== stations[index]) return reject('هذه الصفيحة لم تُنزع.');
            installed.delete(index); card.position.copy(home);
          } else {
            if (index !== needed || [...installed].some(other => stations[other] === stations[index])) return reject('لا يمكن تركيب هذه الصفيحة بعد.');
            if (card.position.distanceTo(seat) > 0.031) return reject('لم تستقر في حامل الصفيحة.');
            installed.add(index); card.position.copy(seat);
          }
          showSeats = index < 3;
          expose();
          if (!installed.has(index)) return guide('أصبح حامل الصفيحة فارغاً.');
          if (ready()) bar.done('cards');
          const alignment = 'يضمن حامل الصفيحة توازي الشق الواحد والشقين، ووقوع منتصف الشق على محور الأنبوب.';
          const feedback = [
            'يجعل حامل الصفيحة منتصف الشق الواحد على محور الأنبوب.',
            alignment + 'ظهرت على الحاجز أهداب ملونة.',
            alignment + 'الضوء الأحمر لم يتغير، وتباعدت الأهداب المضيئة.',
            'بعد تركيب المرشّح الأحمر صارت الأهداب حمراء وتباعدت.',
            'المرشّح الأزرق حجب الألوان الأخرى، فلم يبقَ إلا أهداب زرقاء.',
          ];
          guide(feedback[index]);
        },
      };
    }
    const gain = 85;
    const pointer = draggable(group, [
      ...cards.map(cardDrag),
      { obj: housing, anchor: lamp, keepOffset: true, enabled: () => lit && !aligned, hint: 'اضبط الارتفاع للأعلى وللأسفل، والزاوية يميناً ويساراً',
        onStart() { startYaw = lamp.rotation.y; startHeight = lamp.position.y; lampDrag = null; },
        onDrag(pos) {
          const dx = pos.x - lamp.position.x, dy = pos.y - startHeight;
          // 一次拖动只调一个自由度，避免斜视光具座时横拖灯又改变已调好的高度。
          if (!lampDrag) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 0.001) return;
            lampDrag = Math.abs(dx) > Math.abs(dy) ? 'angle' : 'height';
          }
          if (lampDrag === 'angle') lamp.rotation.y = clamp(startYaw + dx * yawGain, -0.032, 0.032);
          else lamp.position.y = clamp(pos.y, AXIS - 0.024, AXIS + 0.024);
          expose();
        },
        onEnd(moved) {
          if (!moved) return;
          if (!heightOK() || !angleOK()) return guide();
          aligned = true; bar.done('axis'); guide('توسطت البقعة المضيئة، فالحزمة تضيء الحاجز على امتداد محور الأنبوب.');
        } },
      { obj: screw.grip, plane: 'yz', offset: SCREEN_X + 0.004, enabled: () => view === 'scope', hint: 'اسحب للأعلى وللأسفل: أدِر العجلة اليدوية',
        onStart() { startMM = mm; }, onDrag(pos, start) { if (start) { mm = clamp(startMM + (pos.y - start.y) * gain, 0.25, 15.75); rig.turn(mm); } },
        onEnd(moved) { if (moved) say('تحرّك خط التدريج، ولم تتحرك الأهداب. صوّب نحو مركز الهدب المضيء ثم انقر عليه لتقرأ.', screen); } },
    ], { tip: ctx.tag('', 'pill'), taps: [
      { obj: power, enabled: () => !view && !!pair(), hint: 'انقر: شغّل المنبع الضوئي أو أطفئه', onTap() { lit = !lit; expose(); guide(lit ? 'أضاء المصباح.' : 'انطفأ المصباح، وأظلم الحاجز أيضاً.'); } },
      { obj: ruler, enabled: () => !view && lit && ready() && ends.length < 2, hint: 'انقر: انظر إلى تدريجة المسطرة', onTap: scaleView },
      { obj: screen, enabled: () => lit && ready() && ends.length === 2 && (!view || view === 'scope'), hint: () => view === 'scope' ? 'انقر على الهدب المضيء: اقرأ العجلة اليدوية' : 'انقر: انظر في العينية', onTap() { if (view === 'scope') inspect(); else eye(); } },
    ] });
    function reset() {
      if (view) ctx.back();
      lit = aligned = false; view = null; trial = 0; mm = 7.6; marks = []; ends = []; ray = null;
      installed.clear(); returns.clear(); rows.clear(); work.replaceChildren();
      cards.forEach((card, index) => card.position.copy(homes[index]));
      showSeats = false; lamp.rotation.y = -0.024; lamp.position.y = AXIS - 0.023; rig.turn(mm); fields(); expose(); bar.near(false);
      bar.undo(...steps.map(([id]) => id)); ui?.relock(); guide();
    }
    reset();
    const dragCard = (index, remove = false) => ({ name: (remove ? 'انزع' : 'ركّب') + labels[index], drag: picks[index], to: remove ? homes[index] : cardAt(index) });
    const submitValue = value => { field.value = String(value); form.requestSubmit ? form.requestSubmit() : submit.click(); };
    const readStep = (name, value) => ({ name, run: () => submitValue(typeof value === 'function' ? value() : value) });
    const turnStep = (name, number) => ({ name, drag: screw.grip, to: () => { const pos = group.worldToLocal(screw.grip.getWorldPosition(point(0, 0, 0))); pos.y += (8 + number * pitch() - mm) / gain; return pos; } });
    function qaTurn(name, number) {
      const step = qaFlow(pointer, [turnStep(name, number)])[0];
      step.run = () => {
        const wheel = pointer.items().find(item => item.obj === screw.grip);
        const start = group.worldToLocal(screw.grip.getWorldPosition(point(0, 0, 0)));
        wheel.onStart(); wheel.onDrag(step.mouse.to(), start); wheel.onEnd(true);
      };
      return step;
    }
    const measure = (checkErrors = false) => [
      { name: 'انظر إلى الأهداب عبر العينية', tap: screen }, ...(checkErrors ? [{ name: 'القراءة قبل التصويب', tap: screen }] : []), qaTurn('أدِر العجلة اليدوية نحو الهدب المضيء المركزي', 0), { name: 'انظر إلى تدريجة العجلة للهدب الأول', tap: screen }, ...(checkErrors ? [readStep('قراءة خاطئة للعجلة اليدوية', 7)] : []), readStep('سجّل الهدب الأول', () => Number(mm.toFixed(2))),
      qaTurn('تجاوز فاصلين', 2), { name: 'انظر إلى تدريجة العجلة للهدب الثاني', tap: screen }, readStep('سجّل الهدب الثاني', () => Number(mm.toFixed(2))), ...(checkErrors ? [readStep('نسيان هدب في أحد الطرفين', 2)] : []), readStep('سجّل ثلاثة أهداب مضيئة', 3),
    ];
    return {
      group: root, size: { w: 1.29, d: 0.47, h: 0.2 }, view: { elev: 23, azim: 46, frameMargin: 0.96 }, toggles: ['steps'], reset,
      pointer: {
        items: () => pointer.items().filter(item => item.enabled()),
        down(hit, event) { ray = hit; const held = pointer.down(hit, event); if (held && ui?.step === 0) ui.go(1); return held; },
        move(hit, event) { if (ui?.step !== 1) return false; ray = hit; return pointer.move(hit, event); },
        up(hit, event) { ray = null; return pointer.up(hit, event); },
      },
      mount(panel) {
        ui = panel; bar.attach({ need: () => ui.need(''), unlock: () => ui.unlock() });
        const source = ui.el.querySelector('.answer .src');
        if (source) { source.style.paddingRight = '84px'; source.style.minHeight = '48px'; }
        ui.controls.append(preview, form); ui.data.append(rows.el, work, h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        ui.status('مسار الضوء وصورة الحاجز المكبّرة توضيحيان.');
        ui.notes.append(h('p', { class: 'note' }, 'تتقدم العجلة اليدوية \u20660.5 mm\u2069 في كل دورة، وهي مقسومة إلى 50 قسماً.'));
        guide();
      },
      update(dt) { bar.update(dt); for (const [card, ret] of returns) { ret.t = Math.min(1, ret.t + dt / 0.38); card.position.lerpVectors(ret.from, ret.to, 1 - (1 - ret.t) ** 2); if (ret.t === 1) returns.delete(card); } },
      dispose() { rig.dispose(); pointer.dispose(); bar.dispose(); },
      debug: { bar, qa: [
        { name: 'شغّل المصباح وانظر إلى البقعة المنحرفة عن المركز', tap: power }, { name: 'اضبط المصباح أولاً على ارتفاع محور الأنبوب', drag: housing, to: point(lamp.position.x, AXIS, 0) },
        { name: 'اضبط الزاوية لتتوسط البقعة', drag: housing, to: () => point(lamp.position.x - lamp.rotation.y / yawGain, AXIS, 0) },
        { name: 'لا يمكن تركيب الشقين أولاً', drag: picks[1], to: cardAt(1) }, dragCard(0), dragCard(1), dragCard(4),
        { name: 'انظر إلى خط الشقين', tap: ruler }, readStep('قراءة خاطئة لمسطرة السنتيمتر', 20), readStep('موضع الشقين', 20.3), readStep('موضع الحاجز', 92.3),
        ...measure(true), dragCard(4, true), dragCard(3), ...measure(), dragCard(1, true), dragCard(2), ...measure(),
        { name: 'تحقق من المجموعات الثلاث واكشف النص', run() { if (!bar.finished || rows.rows.length !== 3) throw Error('لم تكتمل القياسات الثلاثة'); ui.go(2); ui.el.querySelector('.flap-front').click(); } },
      ].map(step => step.mouse ? step : qaFlow(pointer, [step])[0]) },
    };
  },
};
