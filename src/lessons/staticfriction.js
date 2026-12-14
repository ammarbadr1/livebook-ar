import * as THREE from 'three';
import { FM } from './kit/forcemeter.js';
import { frictionTrial, pullTo } from './kit/staticFriction.js';
import { AXIS, BOARD, BLOCK, RING, vec, staticFrictionRig } from './kit/staticFrictionRig.js';
import { draggable, clamp } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { lessonBar } from './kit/lessonbar.js';
import { h, chart, table } from './kit/ui.js';

const division = 0.2;
const nearestTick = (force) => Math.round(force / division);
// 读到最近刻线：偏差达到半格，或已跨到另一条最近刻线，都需重新测量。
const overshot = (s) => s.slipped && (s.slidingPeak - s.onsetForce >= division / 2 ||
  nearestTick(s.slidingPeak) !== nearestTick(s.onsetForce));

export default {
  id: 'staticfriction',
  fig: '',
  title: 'قياس أكبر قوة احتكاك سكوني',
  stampText: 'قياس',
  predict: {
    q: 'نشدّ قطعة خشبية أفقياً، فمتى تخبرك قراءة مقياس القوة بأكبر قوة احتكاك سكوني؟',
    options: ['عندما نشدّ بلطف والقطعة لم تتحرك بعد', 'عندما توشك القطعة أن تبدأ الحركة', 'بعد أن تبدأ القطعة بالانزلاق'],
    answer: 1,
  },
  conclusion: {
    crops: [
      { page: 69, rect: [57.77, 505.08, 384.7, 631.19] },
      { page: 70, rect: [216.48, 369.33, 531.52, 477.16] },
    ],
    quote: 'بما أن الجسمين المتلامسين في هذه الحالة لديهما ميل إلى الحركة النسبية دون حركة نسبية فعلية، تُسمّى قوة الاحتكاك هنا قوة الاحتكاك السكوني. وجهة قوة الاحتكاك السكوني تعاكس دائماً جهة ميل الجسم إلى الحركة النسبية. وما دام لا توجد حركة نسبية بين الأريكة والأرض، فإن شدة قوة الاحتكاك السكوني تزداد بازدياد قوة الدفع، وتبقى مساوية لها. … ولازدياد قوة الاحتكاك السكوني حدّ. فالقيمة العظمى لقوة الاحتكاك السكوني F<sub>max</sub> المؤثرة في القطعة تساوي عددياً قوة الشد لحظة توشك أن تبدأ الحركة. وقوة الاحتكاك السكوني الفعلية F بين جسمين تقع بين الصفر والقيمة العظمى F<sub>max</sub>، أي \u20660 < F ≤ F<sub>max</sub>\u2069.',
    why: 'عندما تكون القطعة ساكنة، تكون قوة الاحتكاك السكوني مساوية لقوة الشد الأفقية بالشدة ومعاكسة لها بالجهة. وعندما توشك القطعة أن تتحرك، تبلغ قوة الاحتكاك السكوني قيمتها العظمى. وعند الشد البطيء، يمكن قراءة قوة الشد لحظة توشك القطعة أن تتحرك من الموضع الذي تتركه كرة الورق.',
    src: 'القوى · الاحتكاك السكوني والحركي',
  },
  create(ctx) {
    const rig = staticFrictionRig();
    const { group, grip, paper, paperPick, blockPick, meter, face, home, seat } = rig;
    const trace = [];
    const graph = chart({
      x: { label: 't / s', min: 0, max: 2 }, y: { label: 'F / N', min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5] },
      series: [{ points: trace, color: '#b24430' }], height: 130,
    });
    const rows = table(['قطعة خشبية', 'سجل الرصد']);
    const caption = h('p', { class: 'note' }, 'تغيّر قوة الشد مع الزمن في هذا السحب (نموذج)');
    const record = h('div', {}, caption, graph.el);
    let ui, s, inserted, held, unload, near, returnDrag, draggingBlock, blockStart, target;
    let retry, reading, t, nextDraw, aim, onset, release;
    graph.extra = (c, X, Y) => {
      const peak = inserted && overshot(s) ? [s.slidingPeakTime, s.slidingPeak, 'القمة بعد الانزلاق'] : null;
      for (const mark of [onset, peak || release]) {
        if (!mark) continue;
        const [time, force, label] = mark;
        const x = X(time), y = Y(force), first = label === 'بدأت الحركة';
        c.fillStyle = c.strokeStyle = first ? '#8c392a' : '#38556b';
        c.beginPath(); c.arc(x, y, 4, 0, 2 * Math.PI); c.fill();
        c.font = '22px sans-serif'; c.textAlign = 'left';
        const width = c.measureText(label).width;
        const left = clamp(first ? x - 12 - width : x + 12, X(0) + 3, X(graph.x.max) - width);
        const base = first && peak ? y + 34 : Math.max(24, y - 15);
        c.beginPath(); c.moveTo(x, y); c.lineTo(clamp(x, left, left + width), base > y ? base - 19 : base + 3); c.stroke();
        c.fillText(label, left, base);
      }
    };
    const steps = [
      ['light', 'اشدد القطعة بلطف', 'اشدد الحلقة نحو اليمين بلطف. عندما يبتعد المؤشر الأحمر عن الصفر والقطعة ما زالت على خط البداية، أفلت.'],
      ['paper', 'ضع كرة الورق', 'اسحب كرة الورق الصغيرة إلى جانب المؤشر الأحمر القريب من القطعة، لتسجّل أبعد موضع بلغه المؤشر.'],
      ['pull', 'اشدد حتى تبدأ الحركة', 'اشدد الحلقة نحو اليمين ببطء، حتى تغادر القطعة خط البداية. انتبه إلى تغيّر المؤشر الأحمر لحظة بدء حركتها.'],
      ['read', 'اقرأ أكبر قوة شد', 'انقر على مقياس القوة لترى التدريج كاملاً، واقرأ أكبر قوة احتكاك سكوني من موضع كرة الورق.'],
    ];
    const boardSurface = new THREE.Group();
    boardSurface.position.y = BOARD;
    group.add(boardSurface);
    const bar = lessonBar({ ...ctx, group: boardSurface, back: leave, steps: steps.map(([id, title, todo]) => ({ id, title, todo, target: () => aim })) });
    const status = (text) => ui?.status(text);
    const field = h('input', { type: 'number', step: 'any', inputmode: 'decimal', 'aria-label': 'قراءة كرة الورق \u2066(N)\u2069' });
    field.style.cssText = 'width:5em;padding:5px 8px;font-size:16px';
    const form = h('form', { onsubmit(e) { e.preventDefault(); read(); } },
      h('label', {}, 'قراءة كرة الورق ', field, ' N　'), h('button', { class: 'go ghost', type: 'submit' }, 'سجّل القراءة'));
    const help = 'كل قسم صغير \u20660.2 N\u2069. ابحث عن جانب كرة الورق المتجه نحو الصفر، واقرأ أقرب خط تدريج.';
    function guide() {
      aim = null;
      if (retry) { aim = unload || draggingBlock || returnDrag ? null : rig.block; bar.say('اسحب القطعة نحو اليسار عائداً إلى خط البداية، واشدد بلطف من جديد.'); }
      else if (near) bar.say(help);
      else if (bar.finished) bar.say('قرأت قوة الشد لحظة توشك القطعة أن تتحرك، فيمكنك كشف استنتاج الكتاب.');
      else if (held || unload || returnDrag) bar.say(held && s.slipped ? 'غادرت القطعة خط البداية. انظر كيف ينفصل المؤشر الأحمر عن كرة الورق، ثم أفلت.' : '');
      else {
        aim = { light: meter.ring, paper, pull: meter.ring, read: paper }[bar.current];
        bar.say('');
      }
    }
    function leave() {
      if (near) ctx.back();
      near = false; form.hidden = true; bar.near(false); guide();
    }
    function inspect() {
      near = true; bar.near(true); form.hidden = false;
      const narrow = ctx.camera.aspect < 1;
      ctx.look([meter.position.x - (narrow ? 0.077 : 0.112), AXIS + 0.005, 0], [0, 1, 0.012], narrow ? 0.44 : 0.34, leave);
      guide();
    }
    function read() {
      if (!near) return;
      const value = field.valueAsNumber, tick = nearestTick(s.peak) * division;
      if (!Number.isFinite(value) || value < 0 || value > FM.MAX) return status('مجال قياس هذا المقياس \u20660～5 N\u2069.');
      if (Math.abs(tick - value) > 0.001) {
        status(value === 0 ? 'ما قرأته هو المؤشر الأحمر بعد الإفلات. أما كرة الورق فما زالت عند أعلى قراءة سابقة.'
          : 'قراءتك ' + (value > tick ? 'أكبر من الصحيح' : 'أصغر من الصحيح') + '. انظر إلى الحافة اليمنى لكرة الورق؛ بين كل تدريجتين صحيحتين خمسة أقسام صغيرة.');
        return;
      }
      reading = value;
      rows.add(['توشك أن تتحرك', 'أكبر قوة احتكاك سكوني نحو ⁦' + value.toFixed(1) + ' N\u2069']);
      bar.done('read'); leave();
      status('عندما توشك القطعة أن تتحرك تبلغ قوة الاحتكاك السكوني قيمتها العظمى، وهي نحو ⁦' + value.toFixed(1) + ' N\u2069.');
    }
    function newTrace() {
      onset = release = null; trace.length = 0; trace.push([0, 0]);
      t = nextDraw = 0; graph.x.max = 2; graph.draw(); record.hidden = false;
    }
    function sample(dt, last) {
      t += dt;
      const previous = trace[trace.length - 1], older = trace[trace.length - 2];
      if (older && older[1] === previous[1] && previous[1] === s.tension) previous[0] = t;
      else trace.push([t, s.tension]);
      // 长时间反复拉同一轮时，每组保留最大值和最小值，峰值始终留在记录里。
      if (trace.length > 1800) {
        const compact = [trace[0]];
        for (let i = 1; i < trace.length - 1; i += 4) {
          const batch = trace.slice(i, Math.min(i + 4, trace.length - 1)).sort((a, b) => a[1] - b[1]);
          compact.push(...[batch[0], batch[batch.length - 1]].sort((a, b) => a[0] - b[0]));
        }
        trace.splice(0, trace.length - 1, ...compact);
      }
      if (t >= nextDraw || last) { nextDraw = t + 0.08; graph.x.max = Math.max(2, Math.ceil(t)); graph.draw(); }
    }
    function draw() { rig.draw(s, inserted ? s.peak : null); }
    function returnTo(obj, origin) { returnDrag = { obj, from: obj.position.clone(), origin, elapsed: 0 }; }
    function rewind() {
      s = frictionTrial(); held = unload = retry = draggingBlock = false; target = 0;
      inserted = false; paper.position.copy(home); draw();
      if (bar.has('light')) bar.undo('paper', 'pull', 'read');
      onset = release = null; trace.length = 0; record.hidden = true; graph.draw();
      status('عادت القطعة إلى خط البداية.'); guide();
    }
    function reset() {
      if (near) leave();
      reading = null; returnDrag = null; field.value = ''; form.hidden = true; rows.clear();
      bar.undo(...steps.map(([id]) => id)); rewind(); ui?.relock(); status(''); guide();
    }
    function endPull() {
      if (s.tension > 0.2) release = [t, s.tension, 'الإفلات'];
      held = false; unload = s.handle > s.x || s.v > 0;
      if (s.slipped && (!inserted || overshot(s))) {
        retry = true;
        status(inserted ? 'بعد أن بدأت القطعة الحركة، دفع المؤشر كرة الورق أبعد. اسحب القطعة إلى خط البداية، واشدد ببطء من جديد.'
          : 'تجاوزت القطعة خط البداية. شددت كثيراً هذه المرة، فلم ترَ حالتها وهي ساكنة.');
      } else if (!s.slipped && s.peak >= 0.2 && bar.current === 'light') {
        rows.add(['ساكنة', 'انحرف المؤشر الأحمر، والقطعة ما زالت على خط البداية']);
        bar.done('light'); status('لم تتحرك القطعة، لكن المؤشر الأحمر انحرف. قوة الاحتكاك السكوني تساوي قوة الشد نحو اليمين بالشدة، وجهتها نحو اليسار.');
      } else if (s.slipped) {
        bar.done('pull'); status('في هذا الشد البطيء، القراءة التي تحتفظ بها كرة الورق توافق القراءة لحظة توشك القطعة أن تتحرك.');
      } else if (s.peak > 0 && inserted) status('القطعة ما زالت على خط البداية، وكرة الورق سجّلت فقط قوة الشد والقطعة ساكنة. اشدد أبعد قليلاً.');
      guide();
    }
    // 纸团从木板升到指针所在的高度。沿连接两个落点的斜面拾取，两端都在鼠标下面。
    let handRay, paperOffset;
    const travelPlane = new THREE.Plane();
    function paperAtHand() {
      const dest = seat(), pos = new THREE.Vector3();
      travelPlane.setFromCoplanarPoints(home, home.clone().add(vec(1, 0, 0)), dest);
      const ray = handRay.ray.clone().applyMatrix4(group.matrixWorld.clone().invert());
      if (!ray.intersectPlane(travelPlane, pos)) return paper.position.clone();
      const y = clamp(pos.y, home.y, dest.y);
      if (pos.y !== y) ray.intersectPlane(travelPlane.set(vec(0, 1, 0), -y), pos);
      return pos;
    }
    const tip = (text) => () => ui?.step === 1 ? text : '';
    const canRead = () => bar.current === 'read' && !unload && !near;
    const pointer = draggable(group, [
      { obj: grip, anchor: meter, keepOffset: true, plane: 'xz', offset: AXIS,
        enabled: () => !retry && !unload && (bar.current === 'light' || bar.current === 'pull'),
        hint: tip('اسحب نحو اليمين: اشدد القطعة أفقياً'),
        onStart() { held = true; target = s.handle; status(''); newTrace(); guide(); },
        onDrag(p) { target = clamp(p.x - RING, 0, 0.118); },
        onEnd() { advance(1 / 480); endPull(); },
      },
      { obj: paperPick, anchor: paper, keepOffset: true, plane: 'xz', offset: AXIS + 0.008,
        enabled: () => (bar.current === 'paper' && !unload && !returnDrag) || canRead(),
        hint: () => ui?.step === 1 ? (inserted ? 'انقر: اقترب من التدريج كاملاً' : 'اسحب كرة الورق: ضعها بجانب المؤشر الأحمر') : '',
        onTap() { if (canRead()) inspect(); },
        onStart() { paperOffset = handRay ? paper.position.clone().sub(paperAtHand()) : null; },
        onDrag(p) {
          if (inserted) return;
          if (handRay && paperOffset) paper.position.copy(paperAtHand().add(paperOffset));
          else paper.position.copy(p);
        },
        onEnd(moved) {
          if (inserted || !moved) return;
          if (paper.position.distanceTo(seat()) > 0.013) {
            returnTo(paper, home); status('كرة الورق لا تلامس المؤشر الأحمر، فلا يستطيع دفعها.'); guide(); return;
          }
          inserted = true; s.peak = 0; draw(); bar.done('paper');
          status('لامست كرة الورق المؤشر الأحمر. يستطيع المؤشر دفعها إلى الأمام، وعند رجوعه ينفصل عنها.'); guide();
        },
      },
      { obj: blockPick, anchor: rig.block, keepOffset: true, plane: 'xz', offset: BOARD + 0.025,
        enabled: () => retry && !unload && !returnDrag, hint: tip('اسحب نحو اليسار: أعِد القطعة'),
        onStart() { draggingBlock = true; blockStart = s.x; guide(); },
        onDrag(p) { s.handle = s.x = clamp(p.x - BLOCK, 0, blockStart); draw(); },
        onEnd() {
          draggingBlock = false;
          if (s.x < 0.004) {
            if (inserted) returnTo(paper, home);
            rewind();
            if (returnDrag) paper.position.copy(returnDrag.from);
          } else { returnTo(rig.block, vec(BLOCK + blockStart, BOARD, 0)); guide(); }
        },
      },
    ], { tip: ctx.tag('', 'pill'), taps: [
      { obj: face, enabled: canRead, hint: tip('انقر: اقترب من التدريج كاملاً'), onTap: inspect },
    ] });
    function advance(dt) {
      const before = s.slipped, previousPeak = s.slidingPeak;
      pullTo(s, held ? target : Math.max(s.x, s.handle - dt * 0.25), dt, t);
      draw();
      if (!before && s.slipped && held) {
        onset = [s.onsetTime, s.onsetForce, 'بدأت الحركة'];
        trace.push(onset.slice(0, 2)); guide();
      }
      if (s.slidingPeak > previousPeak && s.slidingPeak > s.onsetForce) trace.push([s.slidingPeakTime, s.slidingPeak]);
      if (unload && Math.abs(s.handle - s.x) < 0.00005 && !s.v) {
        s.handle = s.x; s.tension = 0; unload = false; draw(); sample(dt, true); guide();
      } else sample(dt, false);
    }
    reset();
    const enterRead = (value) => { field.value = String(value); form.querySelector('button').click(); };
    return {
      group: new THREE.Group().add(group), size: { w: 0.52, d: 0.19, h: 0.08 },
      view: { azim: -5, elev: 45, frameMargin: 1.01 }, toggles: ['steps'], reset,
      pointer: {
        items: () => pointer.items().filter(d => d.enabled()),
        down(ray, e) { if (ui?.step === 2) return false; handRay = ray; const hit = pointer.down(ray, e); if (hit && ui?.step === 0) ui.go(1); return hit; },
        move(ray, e) { handRay = ray; return ui?.step === 1 && pointer.move(ray, e); },
        up(ray, e) { handRay = null; return pointer.up(ray, e); },
      },
      mount(panel) {
        ui = panel; bar.attach({ need() {}, unlock() { panel.unlock(); panel.need(''); } });
        panel.controls.append(form); panel.data.append(record, rows.el);
        panel.notes.append(h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        const src = panel.el.querySelector('.answer .src');
        src.style.minHeight = '54px'; src.style.paddingRight = '76px';
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (held || unload) advance(dt);
        if (returnDrag) {
          const r = returnDrag; r.elapsed += dt;
          const k = Math.min(1, r.elapsed / 0.4);
          r.obj.position.lerpVectors(r.from, r.origin, k * (2 - k));
          if (r.obj === rig.block) { s.x = s.handle = rig.block.position.x - BLOCK; draw(); }
          if (k === 1) { returnDrag = null; guide(); }
        }
      },
      dispose() { pointer.dispose(); bar.dispose(); },
      debug: { bar, qa: qaFlow(pointer, [
        { name: 'شدّ لطيف والقطعة لا تتحرك', drag: grip, to: vec(RING + 0.032, AXIS, 0) },
        { name: 'كرة الورق في غير موضعها', drag: paperPick, to: vec(home.x - 0.045, home.y, home.z) },
        { name: 'كرة الورق تعود إلى مكانها', run() { if (inserted || !paper.position.equals(home)) throw Error('وُضعت خطأً ولم تُعَد'); } },
        { name: 'ضعها عند المؤشر', drag: paperPick, to: () => seat() },
        { name: 'الإفلات قبل الشد', drag: grip, to: vec(RING + 0.043, AXIS, 0) },
        { name: 'شدّ بطيء حتى تتحرك القطعة', drag: grip, to: vec(RING + 0.0719, AXIS, 0) },
        { name: 'قارن المؤشر العائد إلى الصفر بكرة الورق', tap: paperPick },
        { name: 'قراءة المؤشر العائد خطأً', run() { enterRead(0); if (!near || bar.finished) throw Error('قُبلت القراءة الخاطئة'); } },
        { name: 'سجّل التدريجة عند كرة الورق', run() { enterRead(nearestTick(s.peak) * division); } },
        { name: 'اكشف نص الكتاب', run() {
          if (!bar.finished || rows.rows.length !== 2 || reading < 2.8 || reading > 3.2 || !s.slipped || s.tension || s.x <= 0) throw Error('ينقص سجل القياس أو لم تتحرك القطعة');
          ui.go(2); ui.el.querySelector('.flap-front').click();
        } },
      ]) },
    };
  },
};
