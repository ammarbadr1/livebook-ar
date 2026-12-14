// 选择性必修二，第 24–26 页，图 2.1-1。
import * as THREE from 'three';
import { lenzRig, COIL_X, COIL_BOTTOM } from './kit/lenzRig.js';
import { fluxLinkage, inductionStep, MAGNET_LENGTH, COIL_HEIGHT } from './kit/inductionCoil.js';
import { clamp, draggable } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, h } from './kit/ui.js';

const UP = 0.101, TOP_STOP = 0.125, DOWN = 0.009;
const outside = COIL_HEIGHT + 0.012, inside = COIL_HEIGHT - 0.01;
const conditions = ['إدخال القطب N', 'إدخال القطب S', 'إخراج القطب N', 'إخراج القطب S'];
const currents = ['باتجاه عقارب الساعة', 'بعكس اتجاه عقارب الساعة'], fields = ['نحو الأسفل', 'نحو الأعلى'];
const guideIn = 'تابع السحب نحو الأسفل، حتى يصل الخط الأبيض للزالقة إلى العلامة السفلى.';
const guideOut = 'تابع السحب نحو الأعلى، حتى يصل الخط الأبيض للزالقة إلى العلامة العليا.';
const returning = 'لم يصل إلى العلامة بعد، والمغناطيس يعود إلى مكانه.';
const retry = 'لم تُرَ جهة الانحراف بوضوح هذه المرة. انتظر حتى يعود المؤشر إلى الصفر، ثم أعِد هذا البند.';
const blocked = 'أخرجه أولاً نحو الأعلى حتى يصل الخط الأبيض للزالقة إلى العلامة العليا، ثم اسحبه أفقياً لتبدّل القطب.';
const visibleDeflection = 0.10;
const conclusionQuote = 'للتيار المتحرض جهة بحيث يعاكس الحقلُ المغناطيسي للتيار المتحرض دائماً تغيّرَ التدفق المغناطيسي الذي سبّبه.';
const calibration = 'بحسب الوصل في المخطط، انحراف المؤشر نحو اليمين يقابل تياراً بعكس اتجاه عقارب الساعة إذا نظرنا من الأعلى، وانحرافه نحو اليسار يقابل تياراً باتجاه عقارب الساعة.';

// 留下运动时的偏向；这里和课本插图一样，只示意方向，不表示电流大小。
function dialSketch(sign) {
  const canvas = h('canvas', { width: 48, height: 29, role: 'img',
    'aria-label': sign > 0 ? 'عند الحركة ينحرف المؤشر نحو اليمين' : 'عند الحركة ينحرف المؤشر نحو اليسار', style: 'display:block;margin:auto;width:43px' });
  const c = canvas.getContext('2d');
  c.strokeStyle = '#756e60';
  c.beginPath(); c.arc(24, 27, 23, -2.38, -0.76); c.stroke();
  c.beginPath(); c.moveTo(24, 3); c.lineTo(24, 8); c.stroke();
  c.strokeStyle = '#ad392b'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(24, 26); c.lineTo(24 + sign * 13, 9); c.stroke();
  return h('img', { src: canvas.toDataURL(), alt: canvas.getAttribute('aria-label'),
    style: 'display:block;margin:auto;width:43px' });
}

export default {
  id: 'lenzcoil',
  fig: '',
  title: 'استقصاء العوامل المؤثرة في جهة التيار المتحرض',
  stampText: 'استقصاء',
  predict: {
    q: 'بأي العوامل تتعلق جهة التيار المتحرض؟ إذا أدخلنا القطب N ثم القطب S في الوشيعة المغلقة نفسها، فكيف ينحرف المؤشر؟',
    options: ['ينحرف في المرتين بجهتين متعاكستين', 'ينحرف في المرتين بالجهة نفسها', 'ينحرف في مرة واحدة فقط'],
    answer: 0,
  },
  conclusion: {
    page: 30, rect: [216.66, 298.9, 537.63, 385.06],
    quote: conclusionQuote,
    why: 'عندما يزداد التدفق المغناطيسي، يكون الحقل الذي يولّده التيار المتحرض معاكساً للحقل الأصلي؛ وعندما ينقص التدفق، يكون بجهته. وعند إدخال القطب نفسه وإخراجه تكون جهة التيار في الوشيعة، إذا نظرنا من الأعلى، متعاكسة.',
    src: 'المغناطيسية والتحريض · قانون لنز',
  },
  create(ctx) {
    const rig = lenzRig(inside, outside), root = new THREE.Group();
    root.add(rig.group);
    let ui, bottom, rotation, north, inCoil, flux, current, needle, lastTime, hand, settling;
    let records, sheet, observation, pendingNeedle;
    let motionAge, motionNeedle;
    const body = h('tbody');
    const feedback = h('p', { class: 'status', 'aria-live': 'polite' });
    function say(text) { if (feedback.textContent !== text) feedback.textContent = text; }
    function fillDirection(row, kind, sign, select) {
      const record = records[row];
      if (!record || !select.value) return;
      const positive = sign > 0, field = kind === 'field';
      const expected = (field ? fields : currents)[Number(positive)];
      if (select.value !== expected) {
        select.value = '';
        say(field ? 'اثنِ أصابع اليد اليمنى الأربعة ' + record.current + '، فيشير الإبهام ' + expected + '؛ وهذا هو اتجاه الحقل داخل الوشيعة.'
          : 'رأس المؤشر على ' + (positive ? 'يمين' : 'يسار') + ' خط الصفر. وبحسب الوصل في المخطط، يجب أن يكون التيار إذا نظرنا من الأعلى ' + expected + '.');
        return;
      }
      record[kind] = expected;
      renderRow(row);
      if (field) {
        say(row < 2 ? 'عند الإدخال يزداد التدفق المغناطيسي، فيكون حقل التيار المتحرض معاكساً للحقل الأصلي.'
          : 'عند الإخراج ينقص التدفق المغناطيسي، فيكون حقل التيار المتحرض بجهة الحقل الأصلي.');
      } else {
        say('إذا نظرنا من أعلى الوشيعة، يسري التيار ' + expected + '. حدّد بيدك اليمنى الحقل الذي يولّده.');
      }
    }
    function directionCell(i, kind, options, label) {
      const r = records[i];
      if (!r || (kind === 'field' && !r.current)) return '—';
      if (r[kind]) return r[kind];
      const select = h('select', { 'aria-label': conditions[i] + ' — ' + label,
        style: 'font:inherit;color:#244d71;background:#fffaf0;border:1px solid #b6b4a7;border-radius:4px;max-width:100%',
        onchange: () => fillDirection(i, kind, r.sign, select) },
        h('option', { value: '' }, 'اختر'), options.map(s => h('option', { value: s }, s)));
      return select;
    }
    function renderRow(i) {
      const r = records[i], tr = body.children[i];
      tr.textContent = '';
      const values = [conditions[i], r ? dialSketch(r.sign) : '—',
        r ? fields[i % 2] : '—', directionCell(i, 'current', currents, 'جهة التيار من الأعلى'),
        directionCell(i, 'field', fields, 'جهة الحقل المتحرض')];
      tr.append(...values.map(value => h('td', { style: 'height:34px;padding:2px 1px' }, value)));
    }
    function remember(entering, sign) {
      const i = (north ? 0 : 1) + (entering ? 0 : 2);
      if (!records[i]) {
        if (!records.some(Boolean)) ui.data.prepend(sheet);
        records[i] = { sign };
        renderRow(i);
        if (records.every(Boolean)) { ui.unlock(); ui.need(''); }
      }
      say(conditions[i] + ': ينحرف المؤشر ' + (sign > 0 ? 'نحو اليمين' : 'نحو اليسار') + '، والتدفق المغناطيسي عبر الوشيعة ' + (entering ? 'يزداد.' : 'ينقص.'));
    }
    function draw() {
      rig.pose(bottom, rotation);
      rig.pivot.rotation.z = -needle * 0.7;
    }
    function elapsed() {
      const now = performance.now(), dt = (now - lastTime) / 1000;
      lastTime = now;
      return dt;
    }
    function sample(dt) {
      motionAge += dt;
      const linked = fluxLinkage(bottom, true) * Math.cos(rotation);
      if (linked === flux) {
        // 静止帧只显示回零过程，不切短下一段位移对应的时间。
        needle = motionNeedle * Math.exp(-motionAge / 0.17);
        return;
      }
      // 先积分电流对表针的作用，再限制机械偏角。同一时间戳按 1 ms 的短脉冲处理。
      const span = Math.max(0.001, motionAge);
      current = inductionStep(flux, linked, span, true, current).current;
      const target = current / 0.00009;
      const response = Math.abs(target) > Math.abs(motionNeedle) ? 0.055 : 0.17;
      needle = clamp(motionNeedle + (target - motionNeedle) * -Math.expm1(-span / response), -1, 1);
      flux = linked;
      motionNeedle = needle;
      motionAge = 0;
    }
    function settle(kind, to) {
      settling = { kind, from: kind === 'slide' ? bottom : rotation, to, age: 0 };
    }
    function advance(dt) {
      if (settling) {
        settling.age += dt;
        const t = Math.min(1, settling.age / 0.38);
        const value = t === 1 ? settling.to : settling.from + (settling.to - settling.from) * t * t * (3 - 2 * t);
        if (settling.kind === 'flip') rotation = value;
        else {
          bottom = value;
          if (t === 1) say(inCoil ? guideOut : guideIn);
        }
        if (t === 1) settling = null;
      }
      sample(dt);
      needle = pendingNeedle ?? needle;
      pendingNeedle = null;
      draw();
    }
    function reset() {
      hand = settling = observation = pendingNeedle = null;
      bottom = UP; rotation = 0; north = true; inCoil = false;
      flux = fluxLinkage(UP, true); current = needle = motionNeedle = motionAge = 0; lastTime = performance.now();
      draw();
      records = conditions.map(() => null);
      body.textContent = '';
      conditions.forEach((_, i) => { body.append(h('tr')); renderRow(i); });
      if (sheet) ui.data.before(sheet);
      say('');
      ui?.relock();
      if (ui) { ui.fold(false); ctx.reframe(); }
    }
    const drag = {
      obj: rig.pick, plane: 'xy', keepOffset: true, anchor: rig.carrier,
      enabled: () => !settling,
      hint: () => ui?.step === 1 ? 'اسحب المغناطيس: حرّكه للأعلى وللأسفل، أو اسحبه أفقياً لتقلبه' : '',
      onStart() {
        if (ui.step !== 1) ui.go(1);
        sample(elapsed());
        current = inductionStep(flux, flux, motionAge, true, current).current;
        motionNeedle = needle;
        motionAge = 0;
        hand = { bottom, rotation, kind: '', crossed: false };
      },
      onDrag(p, start) {
        if (!hand || !start) return;
        const dx = p.x - COIL_X, dy = p.y - (COIL_BOTTOM + hand.bottom + MAGNET_LENGTH / 2);
        if (!hand.kind) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 0.0015) return;
          hand.kind = Math.abs(dx) > 1.35 * Math.abs(dy) ? 'flip' : 'slide';
          observation = null;
          say('');
        }
        if (hand.kind === 'flip') {
          if (bottom < outside) { say(blocked); return; }
          rotation = hand.rotation + Math.PI * clamp(dx / 0.064, -1, 1);
          sample(elapsed());
          draw();
          return;
        }
        const next = clamp(hand.bottom + dy, DOWN, TOP_STOP);
        if (next === bottom) return;
        const descending = next < bottom;
        if (observation && descending !== observation.entering) {
          observation = null;
          say(retry);
        }
        bottom = next;
        sample(elapsed());
        draw();
        // 线圈口两侧各留一点余量；手在口沿抖动不会反复记行。
        if ((!inCoil && bottom <= inside) || (inCoil && bottom >= outside)) {
          inCoil = !inCoil;
          hand.crossed = true;
          observation = { entering: inCoil, sign: inCoil === north ? 1 : -1 };
          say('');
        } else if (bottom > inside && bottom < outside) {
          say(inCoil ? guideOut : guideIn);
        }
        if (observation && needle * observation.sign >= visibleDeflection) {
          // 在拖动事件中锁存实测针位。即使下一帧前已经松手，记录图和表盘仍能显示这次偏转。
          pendingNeedle = needle;
          remember(observation.entering, Math.sign(needle));
          observation = null;
        }
      },
      onEnd() {
        if (!hand) return;
        if (hand.kind === 'flip' && bottom >= outside) {
          const turn = Math.round((rotation - hand.rotation) / Math.PI);
          settle('flip', hand.rotation + turn * Math.PI);
          if (turn) north = !north;
          say(turn ? (north ? 'N' : 'S') + ': صار هذا القطب نحو الأسفل، ويمكنك إدخاله في الوشيعة مرة أخرى.' : 'عاد المغناطيس إلى وضعه الأصلي. اسحبه أفقياً حتى يصبح القطب الآخر نحو الأسفل ثم أفلته، فيتبدّل القطب.');
        }
        if (hand.kind === 'slide' && Math.abs(bottom - hand.bottom) > 0.0001 &&
            (!hand.crossed || (bottom > inside && bottom < outside))) {
          observation = null;
          settle('slide', hand.crossed ? (inCoil ? inside : outside) : hand.bottom);
          say(returning);
        }
        if (observation) {
          observation = null;
          say(retry);
        }
        hand = null;
      },
    };
    const pointer = draggable(rig.group, [drag], { tip: ctx.tag('', 'pill') });
    reset();

    const target = (height, x = COIL_X) => new THREE.Vector3(x, COIL_BOTTOM + height + MAGNET_LENGTH / 2, 0);
    const move = (name, height, dx = 0) => ({ name, drag: rig.pick, to: target(height, COIL_X + dx), wait: 0 });
    const check = (ok, message) => { if (!ok) throw new Error(message); };
    function afterMove(name, verify) {
      return { name, wait: 0, run() {
        const ready = () => !hand && !settling && pendingNeedle === null && Math.abs(needle) < 0.02;
        for (let frame = 0; frame < 300 && !ready(); frame++) advance(1 / 60);
        check(ready(), name + ': لم تعُد الأدوات إلى مواضعها أو لم يعُد المؤشر إلى الصفر');
        verify?.();
      } };
    }
    function qaSelect(row, value) {
      const select = body.children[row].querySelector('select');
      check(select, 'لا توجد خيارات لملء خانة السجل');
      select.value = value;
      select.dispatchEvent(new Event('change'));
    }
    return {
      group: root, pointer, reset,
      size: { w: 0.33, d: 0.15, h: 0.22 }, view: { elev: 20, azim: 3, frameMargin: 1.10 },
      mount(panel) {
        ui = panel;
        ui.status('قارن جهة التيار المتحرض في الحالات الأربع. انتظر في كل مرة حتى يعود المؤشر إلى الصفر، ثم اسحب المغناطيس. عند الإدخال أوصل الخط الأبيض للزالقة إلى العلامة السفلى، وعند الإخراج إلى العلامة العليا. وبعد الإخراج اسحبه أفقياً لتبدّل القطب.');
        const headings = ['حركة القطب', 'المؤشر (توضيحي)', 'الحقل الأصلي', 'التيار من الأعلى', 'الحقل المتحرض'];
        sheet = h('table', { class: 'data', 'aria-label': 'سجل التجربة للحالات الأربع', style: 'width:100%;table-layout:fixed;text-align:center' },
          h('thead', {}, h('tr', {}, headings.map(s => h('th', { style: 'padding:4px 1px' }, s)))), body);
        ui.controls.append(feedback);
        // 空白表只供预览；有观察后再放进会随关页保存的数据区。
        ui.data.before(sheet);
        ui.data.after(h('p', { class: 'note' }, calibration),
          buttons([{ text: 'أعِد كل شيء', ghost: true, onClick: reset }]).el);
        for (const select of ui.el.querySelectorAll('.prev-record select')) select.replaceWith('—');
        ui.el.querySelector('.answer').style.paddingBottom = '72px';
      },
      update() { advance(elapsed()); },
      dispose() { pointer.dispose(); },
      debug: {
        get state() { return { bottom, north, inCoil, needle, records }; },
        qa: qaFlow(pointer, [
          move('الإفلات فور دخول فوهة الوشيعة', COIL_HEIGHT - 0.005),
          afterMove('يعود بعد سحب قصير دون تسجيل', () => {
            check(bottom === UP && !records.some(Boolean) && feedback.textContent === guideIn, 'السحب القصير لم يعُد أو سُجّل خطأً');
          }),
          move('إدخال القطب N', DOWN),
          afterMove('تحقق من إدخال القطب N', () => check(inCoil && records[0]?.sign === 1, 'لم يُسجَّل انحراف نحو اليمين عند إدخال القطب N')),
          move('الإفلات فور الخروج من فوهة الوشيعة', COIL_HEIGHT + 0.005),
          afterMove('الإخراج لم يصل إلى العلامة، ويبقى سجل الإدخال بعد العودة', () => {
            check(inCoil && Math.abs(bottom - DOWN) < 0.001 && records[0]?.sign === 1 && !records[2] && feedback.textContent === guideOut, 'سُجّل السحب القصير للإخراج خطأً');
          }),
          move('محاولة القلب داخل الوشيعة', DOWN, 0.065),
          { name: 'الوشيعة تمنع القلب', run() { check(north && feedback.textContent === blocked, 'انقلب المغناطيس داخل الوشيعة'); } },
          move('إخراج القطب N', UP),
          afterMove('تحقق من إخراج القطب N', () => check(!inCoil && records[2]?.sign === -1, 'لم يُسجَّل انحراف نحو اليسار عند إخراج القطب N')),
          move('اقلب المغناطيس', UP, 0.065),
          afterMove('تحقق من اكتمال القلب', () => check(!north, 'القطب S لم يصل إلى الأسفل')),
          move('إدخال القطب S', DOWN),
          afterMove('تحقق من إدخال القطب S', () => check(inCoil && records[1]?.sign === -1, 'لم يُسجَّل انحراف نحو اليسار عند إدخال القطب S')),
          move('إخراج القطب S', UP),
          afterMove('تحقق من الجهات الأربع والعودة إلى الصفر عند السكون', () => {
            check(!north && !inCoil && Math.abs(needle) < 0.02, 'خلل في موضع المغناطيس أو في العودة إلى الصفر');
            check(records.every((r, i) => r?.sign === [1, -1, -1, 1][i]), 'السجل لا يطابق الانحرافات الأربعة');
            check(!ui.el.querySelector('.flap.locked'), 'لم يُفتح الاستنتاج بعد الرصود الأربعة');
          }),
          { name: 'ملء جهة التيار عند إدخال القطب N معكوسة', run() {
            qaSelect(0, 'باتجاه عقارب الساعة');
            check(!records[0].current && feedback.textContent.includes('رأس المؤشر على يمين'), 'لم يُبيَّن الانحراف المقروء خطأً');
          } },
          { name: 'املأ التيار والحقل بحسب الرصود الأربعة', run() {
            for (const [i, positive] of [1, 0, 0, 1].entries()) {
              qaSelect(i, currents[positive]);
              qaSelect(i, fields[positive]);
              check(records[i].field === fields[positive], 'لم تُسجَّل جهة الحقل');
            }
          } },
          { name: 'قارن باستنتاج الكتاب', run() {
            ui.go(2);
            ui.el.querySelector('.flap-front').click();
            const answer = ui.el.querySelector('.flap.open .answer');
            check(answer?.querySelector('.page-crop') || answer?.querySelector('blockquote')?.textContent === conclusionQuote, 'لم يُكشف نص الكتاب');
          } },
          { name: 'أعِد كل شيء', run() {
            reset();
            check(north && bottom === UP && !records.some(Boolean) && ui.step === 0, 'لم تُستعد الشروط الابتدائية');
            check(ui.el.querySelector('.flap.locked') && !ui.data.querySelector('tr'), 'ما زالت سجلات هذه الجولة موجودة بعد الإعادة');
          } },
        ]),
      },
    };
  },
};
