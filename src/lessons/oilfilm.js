// 同一支注射器标定单滴体积并滴到水面；油膜面积只从学生自己留下的轮廓取得。
import * as THREE from 'three';
import {
  oilFilmRig,
  STOCK_X,
  CUP_X,
  PAN_X,
  PAN_W,
  WATER_Y,
  PLATE_Y,
  BAG_HOME,
  CAPACITY,
  STROKE,
  SYRINGE_ZERO,
} from './kit/oilFilmRig.js';
import {
  OIL_FRACTION,
  GRID,
  DROP_ML,
  MODEL_THICKNESS_NM,
  pureOilPerDrop,
  filmOutline,
  polygonArea,
  countFilmSquares,
  molecularSizeNm,
} from './kit/oilFilm.js';
import { clamp, draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { h, note } from './kit/ui.js';

export default {
  id: 'oilfilm',
  fig: '',
  title: 'تقدير حجم جزيء حمض الأولييك بطريقة غشاء الزيت',
  stampText: 'تقدير',
  predict: {
    q: 'تنتشر كمية حمض الأولييك في قطرة من المحلول المخفف انتشاراً تاماً على سطح الماء، فتشكّل غشاء زيت أحادي الجزيء. أي طول يمكن استعماله لتقدير قطر جزيء حمض الأولييك؟',
    options: ['سماكة غشاء الزيت', 'طول أعرض موضع في غشاء الزيت', 'قطر القطرة قبل سقوطها'],
    answer: 0,
  },
  conclusion: {
    crops: [
      { page: 11, rect: [63.78, 408.37, 384.83, 492.49] },
      { page: 11, rect: [63.76, 658.45, 381.1, 702.49] },
    ],
    quote: 'مع أن لجزيء حمض الأولييك بنية وشكلاً معقدين، وبين الجزيئات فجوات، فعند تقدير حجمه يمكن تبسيطه إلى كرة، وعدّ الجزيئات متراصّة. فإذا قسنا سماكة غشاء الزيت d، كانت مكافئة لقطر الجزيء. … ويمكن هنا أن نعدّ تقريبياً أن سماكة غشاء الزيت d تساوي نسبة حجم حمض الأولييك النقي V في قطرة واحدة من محلول حمض الأولييك في الكحول، إلى المساحة S التي ينتشر عليها فوق سطح الماء.',
    why: `يذوب الكحول في الماء ويتبخر بسرعة، فيبقى حمض الأولييك على سطح الماء، والطرف المحب للماء في الجزيء متجه نحو الماء. وإذا عددنا جزيئات حمض الأولييك طبقة واحدة من كرات صغيرة متراصّة، أمكن تقدير قطر الجزيء من سماكة الغشاء. وتولّد هذه المحاكاة محيط غشاء الزيت بسماكة توضيحية \u2066${MODEL_THICKNESS_NM.toFixed(1)} nm\u2069. وتقديرك يتعلق بحجم حمض الأولييك النقي الذي سجّلته وبالمساحة التي عددتها من الرسم.`,
    src: 'تجارب إضافية · الحرارة والجزيئات',
  },
  create(ctx) {
    const rig = oilFilmRig();
    const { group, syringe, thumb, scale, bag, plate } = rig;
    const point = (x, y, z) => new THREE.Vector3(x, y, z);
    const local = (obj) => group.worldToLocal(obj.getWorldPosition(new THREE.Vector3()));
    group.position.x = -0.076;
    const steps = [
      ['drop', 'قِس حجم قطرة واحدة'], ['powder', 'انثر بودرة التلك'], ['spread', 'أسقط قطرة من المحلول'],
      ['trace', 'ارسم محيط غشاء الزيت'], ['area', 'عُدّ المربعات'], ['size', 'قدّر القطر'],
    ];
    let ui, aim, view, fieldKind, ret, moving;
    let slideY;
    let ml, startMl, count, pure, area, residue, liquid, grabMl;
    let film, origin, spread, spoiled, covered, trace, traced, erasing, shakeAt;
    const marks = new Set(), drops = [];
    let queuedCupDrops = 0, rippleTime = 0;
    const stock = () => Math.abs(syringe.position.x - STOCK_X) < 0.013 && Math.abs(syringe.position.z) < 0.013;
    const cup = () => Math.abs(syringe.position.x - CUP_X) < 0.014 && Math.abs(syringe.position.z) < 0.014;
    const overWater = () => Math.max(Math.abs(syringe.position.x - PAN_X), Math.abs(syringe.position.z)) < PAN_W / 2 - 0.004;
    const dispensing = () => queuedCupDrops > 0 || drops.length > 0;
    const full = () => ml >= CAPACITY - 0.00001;
    const bar = lessonBar({ ...ctx, group, back: leave, steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => aim })) });
    const say = (text, obj = null) => { aim = obj; bar.say(text); };
    const label = h('label', { for: 'oil-measure' });
    const input = h('input', { id: 'oil-measure', type: 'number', step: 'any', inputmode: 'decimal',
      style: 'font:inherit;width:5.2em;padding:4px 7px;border:1px solid #a99c82;border-radius:3px;background:#fffcf4' });
    const submit = h('button', { type: 'submit', class: 'go', style: 'width:auto;margin:0;padding:5px 12px' }, 'سجّل');
    const form = h('form', { hidden: true, onsubmit(e) { e.preventDefault(); record(); } },
      label, h('div', { style: 'display:flex;gap:8px;margin:6px 0 14px' }, input, submit));
    const captions = { volume: 'حجم المحلول \u2066/ mL\u2069', drops: 'عدد القطرات الساقطة في الكأس', pure: 'حمض الأولييك النقي في كل قطرة \u2066/ μL\u2069', area: 'عدد المربعات داخل المحيط', size: 'قطر الجزيء \u2066/ nm\u2069' };
    const work = h('div');
    const resetTray = h('button', { class: 'go ghost', hidden: true, onclick: newTray }, 'استبدل بصينية ماء نقي');
    const retry = h('button', { class: 'go ghost', hidden: true, onclick: restartDrops }, 'عُدّ القطرات من جديد');
    function field(kind) {
      if (kind !== fieldKind) input.value = '';
      fieldKind = kind;
      form.hidden = !kind;
      label.textContent = captions[kind] || '';
    }
    function leave() {
      ctx.back();
      view = null;
      bar.near(false);
      guide();
    }
    function near(which) {
      view = which;
      const wide = ctx.camera.aspect >= 1;
      if (which === 'drip') {
        ctx.look([group.position.x + PAN_X, 0.079, 0], [0.12, 0.65, 1], wide ? 0.64 : 0.47, leave);
      } else if (which === 'syringe') {
        const { x, y, z } = syringe.position;
        const distance = wide ? 0.43 : startMl === null ? 0.19 : 0.41;
        ctx.look([group.position.x + x + 0.008, y + (wide ? 0.054 : 0.045), z], [0, 0.03, 1], distance, leave);
      } else ctx.look([group.position.x + PAN_X, PLATE_Y, 0], [0, 1, 0.001], wide ? 0.60 : 0.62, leave);
      bar.near(true);
      guide();
    }
    function guide() {
      if (bar.finished) return say('إذا عددنا جزيئات حمض الأولييك طبقة واحدة من كرات صغيرة متراصّة، فإن سماكة الغشاء التي حسبتها هي تقدير لقطر الجزيء.');
      if (spoiled) return say(spoiled);
      if (!bar.has('drop')) {
        if (startMl === null) {
          if (!view || !cup()) field(null);
          if (!full()) return say('قِس أولاً كمية حمض الأولييك النقي في قطرة واحدة. اسحب المكبس إلى نهايته نحو الأعلى، لتملأ الأنبوب بالمحلول المخفف.', thumb);
          if (!cup()) return say('امتلأ الأنبوب. اسحب الملقط البني إلى فوق كأس عدّ القطرات، استعداداً لقياس حجم هذا الأنبوب.', rig.clamp);
          if (!view) return say('انقر على تدريج المحقنة، واقترب لتقرأ حجم المحلول في الأنبوب.', scale);
          field('volume');
          return say('انظر أفقياً إلى الحافة السفلى للسدادة المطاطية السوداء، وكل قسم صغير \u20660.01 mL\u2069. وسجّل القراءة في الدفتر.');
        }
        if (fieldKind === 'pure') return say('قطرة واحدة فيها جزء صغير فقط من حمض الأولييك. حوّل بحسب نسبة تحضير المحلول، واكتب حجم حمض الأولييك النقي.');
        if (ml > 0.00001) return say('ادفع المكبس ببطء، وعُدّ مرة مع كل قطرة تسقط. تأكد من سقوط القطرة في الكأس ثم ادفع، حتى يفرغ الأنبوب كله.', thumb);
        if (dispensing()) return say('تابع النظر إلى رأس الإبرة والكأس. عُدّ مرة مع كل قطرة، حتى تسقط القطرة الأخيرة في الكأس.');
        field('drops');
        return say('فرغ محلول الأنبوب كله. سجّل عدد القطرات الذي عددته، فتحسب الحجم المتوسط لقطرة واحدة.');
      }
      if (!bar.has('powder')) return say('حجم حمض الأولييك النقي في قطرة معلوم. اسحب كيس البودرة حول سطح الماء، فإذا انتثرت بانتظام سهل رؤية حدود الغشاء.', bag);
      if (!film) {
        if (ml + residue < DROP_ML - 0.00001) return stock()
          ? say('رأس الإبرة مغموس في المحلول المخفف. اسحب المكبس نحو الأعلى، لتأخذ ما يكفي لإسقاط قطرة.', thumb)
          : say('انتثرت البودرة بانتظام على سطح الماء. أعِد المحقنة نفسها إلى كأس المحلول المخفف، ثم اسحب المكبس لتأخذ المحلول.', rig.clamp);
        if (!overWater()) return say('اسحب الملقط إلى منتصف الصينية، ليجد المحلول مساحة كافية من سطح الماء لينتشر.', rig.clamp);
        return say('ادفع المكبس بلطف، وأفلت فور انفصال القطرة الأولى عن رأس الإبرة. وارصد حبيبات البودرة على سطح الماء.', thumb);
      }
      if (spread < 1) return say('يذوب الكحول في الماء ويتبخر بسرعة، وينتشر حمض الأولييك الباقي على سطح الماء، فيدفع حبيبات البودرة نحو الأطراف. انتظر حتى تستقر الحدود.');
      if (!covered) {
        if (!cup()) return say('المنطقة الخالية من البودرة هي غشاء الزيت. أعِد المحقنة إلى كأس عدّ القطرات، لتفسح المكان للوح الزجاجي.', rig.clamp);
        return say('استقرت الحدود. اسحب لوح المربعات الزجاجي على اليمين إلى حافة الصينية، وحاذِ أضلاعه الأربعة.', plate);
      }
      if (!traced) return view === 'plate'
        ? say('ارسم حول الحافة الداخلية لحبيبات البودرة دورة كاملة حتى نقطة البداية، لتترك شكل غشاء الزيت على اللوح الزجاجي.')
        : say('غُطّي اللوح الزجاجي. انقر عليه لتنظر من الأعلى، وجِد حدود المنطقة الخالية من البودرة.', plate);
      if (!bar.has('area')) return say('عُدّ صفاً صفاً على امتداد الرسم، ويمكنك التأشير على المربعات. أهمل ما يقل عن نصف مربع، وعُدّ ما يزيد عليه مربعاً كاملاً.', view ? null : plate);
      say('اقسم حجم حمض الأولييك النقي V على المساحة S، فتحصل على سماكة هذا الغشاء. وسجّل بالـ nm.');
    }
    function entry(text) {
      work.append(h('p', { style: 'margin:6px 0;font-size:15px;line-height:1.55;color:#344d53' }, text));
    }
    function restartDrops() {
      if (view) leave();
      drops.forEach(d => { d.mesh.visible = false; });
      drops.length = 0;
      ml = count = residue = liquid = queuedCupDrops = rippleTime = 0;
      startMl = pure = null;
      rig.position(STOCK_X, 0.047, 0);
      rig.volume(0);
      rig.cup.setLevel(0);
      retry.hidden = true;
      rig.hanging.visible = ripple.visible = false;
      work.replaceChildren();
      field(null);
      guide();
    }
    function newTray() {
      if (view) leave();
      for (let i = drops.length - 1; i >= 0; i--) {
        if (drops[i].site === 'pan') { drops[i].mesh.visible = false; drops.splice(i, 1); }
      }
      ret = moving = slideY = null;
      film = origin = spoiled = null;
      spread = 0;
      covered = traced = false;
      area = null;
      trace = [];
      marks.clear();
      rig.resetTray();
      resetTray.hidden = true;
      bar.undo('powder', 'spread', 'trace', 'area', 'size');
      field(null);
      guide();
    }
    function reset() {
      bar.undo('drop');
      newTray();
      restartDrops();
      ui?.relock();
      guide();
    }
    function record() {
      const v = input.valueAsNumber;
      if (!Number.isFinite(v)) return say('اكتب قيمة هذا البند أولاً، ثم سجّل.');
      switch (fieldKind) {
        case 'volume':
          if (Math.abs(v - ml) > 0.00001) return say('انظر مرة أخرى إلى طرف السدادة المطاطية القريب من رأس الإبرة. ومن الصفر، كل قسم صغير \u20660.01 mL\u2069.');
          startMl = v;
          entry('أنبوب المحلول　' + v.toFixed(2) + ' mL');
          field(null);
          if (view && ctx.camera.aspect < 1) near('syringe');
          return guide();
        case 'drops':
          if (v !== count) { retry.hidden = false; return say('عدد القطرات لا يطابق المرات الفعلية للسقوط في الكأس. يمكنك التصحيح، أو ملء أنبوب جديد وعدّه.'); }
          retry.hidden = true;
          entry('قطرة المحلول　' + startMl.toFixed(2) + ' ÷ ' + count + ' = ' + (startMl / count).toFixed(3) + ' mL');
          field('pure');
          return guide();
        case 'pure': {
          const expected = pureOilPerDrop(startMl, 0, count) * 1000;
          if (Math.abs(v - expected) > 0.0005) return say('اضرب حجم قطرة المحلول في \u20661/500\u2069، ثم حوّل mL إلى μL. \u20661 mL = 1 000 μL\u2069.');
          pure = v / 1000;
          entry('حمض الأولييك النقي V　' + (startMl / count).toFixed(3) + ' × 1/500 × 1 000 ≈ ' + v + ' μL');
          field(null);
          bar.done('drop');
          if (view) leave();
          return guide();
        }
        case 'area': {
          const expected = countFilmSquares(trace);
          if (!Number.isInteger(v)) return say('بعد الإهمال والاحتساب عند الحواف، يُعدّ كل مربع باقٍ مربعاً واحداً. اكتب عدداً صحيحاً.');
          if (Math.abs(v - expected) > 2)
            return say(v > expected ? 'عددت أكثر من الصحيح. تحقق من مربعات الحافة التي يمر بها الرسم، فما يقل عن نصف مربع يُهمل.' : 'عددت أقل من الصحيح. تحقق من مربعات الحافة التي يمر بها الرسم، فما يزيد على نصف مربع يُعدّ مربعاً.');
          area = v;
          entry('مساحة غشاء الزيت S　' + v + ' × 1 cm² = ' + v + ' cm²');
          bar.done('area');
          field('size');
          return guide();
        }
        case 'size': {
          const nm = molecularSizeNm(pure, area);
          if (Math.abs(v - nm) > 0.05 || v <= 0) return say('وحّد الوحدات أولاً. \u20661 μL = 10⁻⁹ m³\u2069، و\u20661 cm² = 10⁻⁴ m²\u2069، و\u20661 m = 10⁹ nm\u2069.');
          entry('التقدير المحاكى في هذه الجولة　سماكة الغشاء \u2066d = V/S\u2069　' + (pure * 1000).toFixed(3) + ' × 10⁻⁹ ÷ (' + area + ' × 10⁻⁴) m ≈ ' + v + ' nm');
          field(null);
          bar.done('size');
          return guide();
        }
      }
    }
    const ripple = new THREE.Mesh(new THREE.RingGeometry(0.006, 0.007, 32),
      new THREE.MeshBasicMaterial({ color: 0x54827d, transparent: true, depthWrite: false }));
    ripple.rotation.x = -Math.PI / 2;
    group.add(ripple);
    function release(site) {
      let mesh = rig.drops.children.find(m => !m.visible);
      if (!mesh) {
        mesh = new THREE.Mesh(new THREE.SphereGeometry(0.0020, 16, 12), new THREE.MeshBasicMaterial({ color: 0x619891 }));
        rig.drops.add(mesh);
      }
      mesh.visible = true;
      mesh.position.copy(syringe.position);
      drops.push({ mesh, site, from: mesh.position.y, t: 0 });
    }
    function land(d) {
      d.mesh.visible = false;
      if (d.site === 'cup') {
        count++;
        liquid += DROP_ML;
        rig.cup.setLevel(0.004 + liquid * 1e-6 / (Math.PI * rig.cup.inner ** 2));
        rippleTime = 0.35;
        ripple.position.set(CUP_X, rig.cup.level + 0.002, 0);
      } else {
        const x = d.mesh.position.x - PAN_X, z = d.mesh.position.z;
        const extra = !!film;
        if (!origin) origin = { x, z };
        film = filmOutline(origin.x, origin.z, DROP_ML * OIL_FRACTION * (extra ? 2 : 1), origin.x * 10);
        spread = 0;
        if (extra) spoiled = 'سقطت قطرة أخرى، فاختلط غشاء الزيت. استبدل بصينية ماء نقي وقِس قطرة واحدة من جديد.';
        else if (!rig.powdered) spoiled = 'لم تُنثر البودرة بانتظام، فلا تظهر حدود غشاء الزيت كاملة. استبدل بصينية ماء نقي، وانثر البودرة بانتظام أولاً.';
        else if (film.some(p => Math.max(Math.abs(p.x), Math.abs(p.z)) >= PAN_W / 2))
          spoiled = 'لامس غشاء الزيت حافة الصينية، فلم ينتشر انتشاراً تاماً. استبدل بصينية ماء نقي، وأسقط القطرة التالية في المنتصف.';
        if (spoiled) resetTray.hidden = false;
      }
      guide();
    }
    function moveVolume(next) {
      if (next < ml) {
        residue += ml - next;
        while (residue + 1e-9 >= DROP_ML) {
          residue = Math.max(0, residue - DROP_ML);
          if (cup()) queuedCupDrops++;
          else release('pan');
        }
      } else residue = Math.max(0, residue - (next - ml));
      ml = next;
      rig.volume(ml);
      rig.hanging.visible = residue > 0.0003;
      rig.hanging.scale.setScalar(Math.cbrt(residue / DROP_ML));
      rig.hanging.position.y = -0.0017 * rig.hanging.scale.x;
    }
    function mark(p) {
      const x = p.x - PAN_X, z = p.z;
      const last = trace[trace.length - 1];
      if (traced) {
        const key = Math.floor(x / GRID) + '/' + Math.floor(z / GRID);
        if (erasing) marks.delete(key); else marks.add(key);
        rig.grid(trace, marks);
      } else if (!last || Math.hypot(last.x - x, last.z - z) > 0.0008) {
        trace.push({ x, z });
        rig.grid(trace);
      }
    }
    function finishTrace() {
      const first = trace[0], last = trace[trace.length - 1];
      if (trace.length < 12 || Math.hypot(first.x - last.x, first.z - last.z) > 0.009)
        return say('الرسم لم ينغلق بعد. تابع الرسم من نهاية الخط حتى نقطة البداية.');
      const off = trace.filter(p => film.every(q => Math.hypot(q.x - p.x, q.z - p.z) > 0.007));
      if (off.length > trace.length * 0.1 || Math.abs(polygonArea(trace) / polygonArea(film) - 1) > 0.12) {
        trace = []; rig.grid();
        return say('ابتعد هذا الرسم عن الحافة الداخلية لحبيبات البودرة. ارسم دورة جديدة على امتداد حدود المنطقة الخالية من البودرة.');
      }
      trace.push(first);
      traced = true;
      rig.grid(trace);
      field('area');
      bar.done('trace');
      guide();
    }
    const current = (s) => s === bar.current;
    function returnTo(obj, home) { ret = { obj, from: obj.position.clone(), home: home.clone(), t: 0 }; }
    const piston = {
      obj: thumb, plane: 'xy', get offset() { return syringe.position.z; },
      enabled: () => !ret && !spoiled && !covered && !fieldKind && (stock() || (cup() && startMl !== null && !pure) || (pure && overWater())),
      hint: () => stock() ? 'اسحب نحو الأعلى: خذ المحلول المخفف' : 'ادفع نحو الأسفل: أسقط المحلول',
      onStart() { grabMl = ml; },
      onDrag(p, start) {
        if (!start || spoiled) return;
        const volume = clamp(grabMl + (p.y - start.y) * CAPACITY / STROKE, 0, CAPACITY);
        moveVolume(stock() ? Math.max(ml, volume) : Math.min(ml, volume));
      },
      onEnd() { guide(); },
    };
    const carriage = {
      obj: rig.clamp, plane: 'xz', get offset() { return (slideY == null ? syringe.position.y : slideY) + rig.clamp.position.y; },
      enabled: () => !ret && !spoiled && !covered && !dispensing() && !view && (pure || (startMl === null && full())),
      hint: 'اسحب الملقط: حرّك المحقنة',
      onStart() { moving = syringe.position.clone(); slideY = moving.y; },
      onDrag(p, start) {
        if (!start) return;
        const x = moving.x + p.x - start.x, z = moving.z + p.z - start.z;
        const lift = Math.min(1, Math.hypot(x - moving.x, z - moving.z) / 0.008);
        rig.position(clamp(x, STOCK_X - 0.012, PAN_X + PAN_W / 2), moving.y + (0.065 - moving.y) * lift, clamp(z, -0.12, 0.12));
      },
      onEnd(moved) {
        slideY = null;
        if (!moved) return;
        if (stock()) rig.position(STOCK_X, 0.047, 0);
        else if (cup()) rig.position(CUP_X, 0.054, 0);
        else if (!pure || !overWater()) { returnTo(syringe, moving); return say('رأس الإبرة لم يُصوَّب نحو الوعاء، فعاد الملقط. صوّب نحو فوهة الكأس أو سطح الماء ثم أفلت.', rig.clamp); }
        if (overWater() && !film && rig.powdered) near('drip');
        else guide();
      },
    };
    const powderBag = {
      obj: bag, plane: 'xz', offset: WATER_Y + 0.023, keepOffset: true,
      enabled: () => !ret && bar.has('drop') && !film && !view && !covered,
      hint: 'اسحب كيس البودرة: انثر البودرة على سطح الماء',
      onStart() { shakeAt = null; },
      onDrag(p) {
        bag.position.set(p.x, WATER_Y + 0.023, p.z);
        if (!shakeAt || p.distanceTo(shakeAt) > 0.012) { rig.sprinkle(p.x - PAN_X, p.z); shakeAt = p.clone(); }
      },
      onEnd(moved) {
        if (!moved) return;
        returnTo(bag, BAG_HOME);
        if (rig.powdered) { bar.done('powder'); guide(); }
        else say('ما زال جزء من سطح الماء دون بودرة. مرّر الكيس فوق الأجزاء المكشوفة.', bag);
      },
    };
    const glass = {
      obj: plate, plane: 'xz', offset: PLATE_Y,
      enabled: () => !ret && !spoiled && bar.has('spread') && cup() && !bar.finished && (!covered || !view || !bar.has('area')),
      hint: () => !covered ? 'اسحب اللوح الزجاجي: غطِّ الصينية' : !view ? 'انقر: انظر إلى المربعات من الأعلى' : traced ? 'انقر أو مرّر: أشّر أو امسح' : 'اسحب على امتداد الحافة: ارسم محيط غشاء الزيت',
      onStart(p) {
        moving = plate.position.clone();
        if (covered && view === 'plate' && p) {
          erasing = marks.has(Math.floor((p.x - PAN_X) / GRID) + '/' + Math.floor(p.z / GRID));
          const last = trace[trace.length - 1];
          if (!traced && last && Math.hypot(p.x - PAN_X - last.x, p.z - last.z) > 0.014) trace = [];
          mark(p);
        }
      },
      onDrag(p, start) {
        if (!start) return;
        if (!covered) plate.position.copy(moving).add(p.clone().sub(start));
        else if (view === 'plate') mark(p);
      },
      onEnd(moved) {
        if (!moved) return;
        if (covered) { if (view === 'plate' && !traced) finishTrace(); return; }
        if (Math.hypot(plate.position.x - PAN_X, plate.position.z) > 0.023) {
          returnTo(plate, rig.plateHome);
          return say('حافة اللوح لم تستقر. حاذِ أضلاع اللوح الزجاجي الأربعة مع حافة الصينية ثم أفلت.', plate);
        }
        plate.position.set(PAN_X, PLATE_Y, 0);
        covered = true;
        guide();
      },
      onTap() { if (covered && !view) near('plate'); },
    };
    const manip = draggable(group, [piston, carriage, powderBag, glass], {
      taps: [{ obj: scale, enabled: () => !view && cup() && (startMl === null || (current('drop') && !fieldKind)),
        hint: 'انقر: اقترب من التدريج', onTap: () => near('syringe') }],
    });
    const tip = ctx.tag('', 'pill');
    const hideTip = () => tip.loc(group, 0, -9, 0);
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    reset();
    const atThumb = (v) => point(syringe.position.x, syringe.position.y + SYRINGE_ZERO + STROKE * v / CAPACITY + thumb.position.y, syringe.position.z);
    const atClamp = (x, z = 0) => point(x + rig.clamp.position.x, syringe.position.y + rig.clamp.position.y, z + rig.clamp.position.z);
    const push = (name, volume) => ({ name, drag: thumb, to: () => atThumb(volume) });
    const slide = (name, x, z = 0) => ({ name, drag: rig.clamp, to: () => atClamp(x, z) });
    const write = (name, kind, value) => ({ name, run() {
      if (form.hidden || fieldKind !== kind) throw Error('خانة القراءة لم تصل إلى ' + kind);
      input.value = String(typeof value === 'function' ? value() : value);
      submit.click();
    } });
    const qa = qaFlow(manip, [
      push('املأ أنبوباً', CAPACITY + 0.01), slide('انقله إلى الكأس', CUP_X), { name: 'اقترب من التدريج', tap: scale },
      write('قراءة خاطئة للسدادة', 'volume', 0.15), write('سجّل حجم المحلول', 'volume', CAPACITY),
      { ...push('ادفع المكبس ببطء وعُدّ القطرات', -0.01), wait: 6 },
      write('تحقق من القطرات غير المعدودة', 'drops', 9), write('سجّل عدد القطرات', 'drops', 10), write('حوّل إلى حجم حمض الأولييك النقي', 'pure', 0.04),
      { name: 'مرّر على مقدمة سطح الماء', drag: bag, to: point(PAN_X + 0.080, WATER_Y + 0.023, 0.065) },
      { name: 'مرّر على الزاوية الخلفية اليسرى', drag: bag, to: point(PAN_X - 0.074, WATER_Y + 0.023, -0.082) },
      { name: 'مرّر على مؤخرة سطح الماء', drag: bag, to: point(PAN_X + 0.080, WATER_Y + 0.023, -0.078) },
      slide('أعِدها إلى المحلول المخفف', STOCK_X), push('خذ المحلول مرة أخرى', CAPACITY + 0.01), slide('قرّبها من منتصف الصينية', PAN_X),
      push('أسقط قطرة واحدة', CAPACITY - DROP_ML * 1.35), slide('أبعد المحقنة', CUP_X),
      { name: 'غطِّ بلوح المربعات', drag: plate, to: point(PAN_X, PLATE_Y, 0) }, { name: 'انظر إلى غشاء الزيت من الأعلى', tap: plate },
      { name: 'أغلق الرسم على امتداد حافة البودرة', run() {
        if (!covered || view !== 'plate' || !film) throw Error('لا يوجد غشاء زيت للرسم');
        const path = film.map(p => point(PAN_X + p.x, PLATE_Y, p.z));
        glass.onStart(path[0]);
        for (const p of path) glass.onDrag(p, path[0]);
        glass.onDrag(path[0], path[0]); glass.onEnd(true);
      } },
      write('خطأ في إهمال مربعات الحافة واحتسابها', 'area', 250), write('سجّل مساحة المربعات', 'area', () => countFilmSquares(trace)),
      write('خطأ في وحدة القطر', 'size', 0.002), write('قدّر القطر ببيانات هذه الجولة', 'size', () => molecularSizeNm(pure, area).toFixed(2)),
      { name: 'اكشف النص', run() {
        if (!bar.finished || work.children.length !== 5) throw Error('سجل القياس غير مكتمل');
        ui.go(2); ui.el.querySelector('.flap-front').click();
      } },
    ]);
    // 没有真实鼠标的质检也从器材原位起拖。
    for (const step of qa) if (step.mouse?.kind === 'drag') {
      step.run = () => {
        const item = manip.items().find(i => i.obj === step.mouse.obj);
        const start = local(item.obj);
        const end = step.mouse.to();
        item.onStart(start);
        for (let k = 1; k <= 16; k++) item.onDrag(start.clone().lerp(end, k / 16), start);
        item.onEnd(true);
      };
    }
    return {
      group: new THREE.Group().add(group), size: { w: 0.78, h: 0.23, d: 0.34 },
      view: { elev: 39, azim: 8, frameMargin: 0.99 }, toggles: ['steps'], reset,
      pointer: {
        items: () => manip.items().filter(i => i.enabled()),
        down(ray, e) {
          hideTip();
          if (ui?.step === 2) return false;
          const held = manip.down(ray, e);
          if (held && ui?.step === 0) ui.go(1);
          return held;
        },
        move(ray, e) {
          if (ui?.step !== 1) { hideTip(); return false; }
          const dragging = manip.move(ray, e), item = manip.hovered();
          if (dragging || !item) hideTip();
          else {
            const hit = ray.intersectObject(item.obj, true)[0];
            if (hit) {
              const p = group.worldToLocal(hit.point.clone());
              tip.loc(group, p.x, p.y + 0.013, p.z).text(typeof item.hint === 'function' ? item.hint() : item.hint);
            }
          }
          return dragging;
        },
        up(ray, e) { hideTip(); return manip.up(ray, e); },
      },
      mount(panel) {
        ui = panel;
        document.querySelector('.lbar').dataset.oilfilm = '';
        panel.el.append(h('style', {}, `@media (max-width:760px) {
          .lbar[data-oilfilm] { flex-wrap:wrap; gap:3px 6px; padding:5px 8px }
          .lbar[data-oilfilm] .lb-main { flex:0 0 calc(100% - 32px) }
          .lbar[data-oilfilm] .lb-steps { margin-left:26px; max-width:none; flex-wrap:nowrap }
          .lbar[data-oilfilm] .lb-snd { margin-left:auto }
        }`));
        bar.attach({ need: () => ui.need(''), unlock() { ui.unlock(); ui.need(''); } });
        const source = ui.el.querySelector('.answer .src');
        source.style.minHeight = '58px';
        source.style.paddingRight = '82px';
        panel.controls.append(form, retry, resetTray);
        panel.data.append(note('تحضير المحلول: نأخذ \u20661 mL\u2069 من حمض الأولييك، ونضيف الكحول حتى يصبح الحجم الكلي \u2066500 mL\u2069.'), work);
        panel.notes.append(note('القطرات وحبيبات البودرة وعملية انتشار غشاء الزيت توضيحية. وطول ضلع كل مربع صغير في اللوح الزجاجي \u20661 cm\u2069.'),
          h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        guide();
      },
      update(dt) {
        dt *= bar.update(dt);
        if (ret) {
          ret.t = Math.min(1, ret.t + dt / 0.40);
          const pos = ret.obj.position.lerpVectors(ret.from, ret.home, ret.t * (2 - ret.t));
          if (ret.obj === syringe) rig.position(pos.x, pos.y, pos.z);
          if (ret.t === 1) ret = null;
        }
        rippleTime = Math.max(0, rippleTime - dt);
        for (let i = drops.length - 1; i >= 0; i--) {
          const d = drops[i];
          d.t += dt;
          d.mesh.position.y = d.from - 0.85 * d.t ** 2;
          if (d.mesh.position.y <= (d.site === 'cup' ? Math.max(0.004, rig.cup.level) : WATER_Y)) {
            drops.splice(i, 1);
            land(d);
          }
        }
        if (queuedCupDrops > 0 && !drops.length && rippleTime === 0) {
          queuedCupDrops--;
          release('cup');
        }
        ripple.visible = rippleTime > 0;
        ripple.scale.setScalar(0.3 + 1.7 * (1 - rippleTime / 0.35));
        ripple.material.opacity = rippleTime / 0.35;
        if (film && spread < 1) {
          spread = Math.min(1, spread + dt / 1.4);
          rig.water(film, origin, 1 - (1 - spread) ** 2);
          if (spread === 1) {
            if (!spoiled) bar.done('spread');
            if (view === 'drip') leave(); else guide();
          }
        }
      },
      dispose() { canvas.removeEventListener('pointerleave', hideTip); manip.dispose(); bar.dispose(); },
      debug: { bar, qa },
    };
  },
};
