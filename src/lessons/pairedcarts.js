import * as THREE from 'three';
import { pairedCartRig, START_X, TOP, LANES, TRAVEL } from './kit/pairedCartRig.js';
import { WEDGE } from './kit/ticker/apparatus.js';
import { tractionRun } from './kit/ticker/traction.js';
import { advance } from './kit/ticker/motion.js';
import { liftBrake, movePair, pairedRun, pressBrake } from './kit/ticker/pairedCarts.js';
import { draggable, clamp } from './kit/interact.js';
import { block } from './kit/electronicsBench.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, h, note, table } from './kit/ui.js';

const names = ['العربة الأمامية', 'العربة الخلفية'];
const steps = [['balance', 'موازنة المقاومة'], ['hook', 'علّق الكفتين'], ['same', 'قارن العربتين الفارغتين'], ['mass', 'غيّر كتلة العربة']];
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const cm = meters => (100 * meters).toFixed(1);

export default {
  id: 'pairedcarts', fig: '', title: 'قياس نسبة التسارعين بنسبة الانتقالين', stampText: 'مقارنة',
  predict: {
    q: 'تنطلق العربتان معاً من السكون، وتتحرك كل منهما حركة مستقيمة متسارعة بانتظام، ثم تتوقفان معاً. فهل يمكن مقارنة التسارعين دون ساعة إيقاف، بقياس الانتقالين فقط؟',
    options: ['نعم، بنسبة الانتقالين', 'يمكن فقط معرفة أيهما أسرع', 'لا، يجب قياس الزمن حتماً'], answer: 0,
    hint: 'انتبه إلى ما تفعله كل من العربتين عند رفع ممحاة السبورة وعند خفضها.',
  },
  conclusion: {
    page: 93, rect: [63.8, 430.33, 378.79, 528.61],
    quote: 'إذا استطعنا أن نجعل زمن حركة جسمين يتحركان حركة مستقيمة متسارعة بانتظام من سرعة ابتدائية صفرية متساوياً، فإن نسبة انتقاليهما تساوي نسبة تسارعيهما…',
    why: 'ممحاة السبورة تجعل زمن حركة العربتين واحداً. وكلتاهما تتحرك من السكون حركة مستقيمة متسارعة بانتظام، \u2066x = at²/2\u2069، وعند القسمة يُختصر \u2066t²/2\u2069.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const rig = pairedCartRig(), { group, board, brake, cars, weights, wedge } = rig;
    const local = obj => group.worldToLocal(obj.getWorldPosition(new THREE.Vector3()));
    const boardAt = (x, y, z) => group.worldToLocal(board.localToWorld(point(x, y, z)));
    const body = cars.map(cart => cart.car.children[0]), pans = cars.map(cart => cart.pan.children[0]);
    const eraser = brake.children[1], scales = cars.map(cart => cart.scale);
    const wedgeGrip = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.037, 0.17), new THREE.MeshBasicMaterial({ visible: false }));
    wedgeGrip.position.set(0.062, 0.0185, 0); wedgeGrip.userData.pick = true; wedge.add(wedgeGrip);
    const homes = weights.map(weight => weight.position.clone());
    const marks = LANES.map(z => Array.from({ length: 4 }, () => block(board, 0.0017, 0.0008, 0.012, 0, 0.001, z + 0.059, 0xa34831)));
    const label = ctx.tag('', 'pill'), tip = ctx.tag('', 'pill');
    const returns = new Map();
    let ui, aim, lift, trial, pair, near, held, fallSpeed, verified, hooked, loaded, owners, positions, measured, result;
    const bar = lessonBar({ ...ctx, group, back: leave, steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => aim })) });
    const rows = table(['العربة أمامية/خلفية \u2066(kg)\u2069', 'الكفة أمامية/خلفية \u2066(g)\u2069', 'العربة الأمامية \u2066(cm)\u2069', 'العربة الخلفية \u2066(cm)\u2069']);
    const gaps = h('p', { style: 'font-size:16px;font-variant-numeric:tabular-nums' });
    const work = h('div', {}), field = h('input', { type: 'number', step: '0.1', inputmode: 'decimal', style: 'width:6em' });
    const caption = h('label', {}), submit = h('button', { type: 'submit', class: 'go' }, 'سجّل القراءة');
    caption.append(field);
    const form = h('form', { novalidate: true, onsubmit: event => { event.preventDefault(); read(); } }, caption, submit);
    const nextCar = () => measured[0] == null ? 0 : 1;
    const sync = index => rig.setCart(index, positions[index], hooked[index], verified.every(Boolean) && !positions.some(Boolean));
    const mass = index => 0.50 + owners.filter(owner => owner === index).length * 0.25;
    const mixed = () => mass(0) !== mass(1);
    const invalid = () => pair?.state === 'missed' || (pair?.state === 'stopped' && pair.carts.some(cart => cart.x < 0.007));
    const reading = () => pair?.state === 'stopped' && !invalid() && !result && !bar.finished;
    function say(message, target) { aim = target; bar.say(message); }
    function guide(prefix = '') {
      const tell = (message, target) => say(prefix + message, target);
      const away = positions.findIndex(value => value > 0.00001);
      if (bar.finished) return tell('قطعت ' + names[mass(0) > mass(1) ? 0 : 1] + ' المثقلة مسافة أقصر. فكلتا العربتين تتحرك من السكون حركة مستقيمة متسارعة بانتظام، وزمن الحركة واحد، لذا تساوي نسبة الانتقالين نسبة التسارعين.');
      if (trial) return tell('قارن الانتقالات الثلاثة المتساوية الزمن بجانب العربة: لا تكون الحركة منتظمة إلا إذا تساوت المسافات بين العلامات.');
      if (!pair && away >= 0) return tell('اسحب ' + names[away] + ' نحو اليمين إلى خط الصفر.', body[away]);
      if (!bar.has('balance')) {
        const index = verified[0] ? 1 : 0;
        return tell('ادفع ' + names[index] + ' نحو اليسار بلطف ثم أفلتها؛ ودون تعليق الكفة يجب أن تتساوى المسافات بين العلامات في الأزمنة المتساوية.', body[index]);
      }
      if (!bar.has('hook')) {
        const index = hooked[0] ? 1 : 0;
        return tell('ارفع كفة ' + names[index] + ' وعلّقها بطرف الخيط، ويجب أن تتساوى الكتلة الكلية للكفتين.', pans[index]);
      }
      if (pair?.state === 'moving') return tell('انطلقت العربتان معاً. اخفض ممحاة السبورة قبل أن تصطدما بالمصدّ، لتضغط على الخيطين الخلفيين معاً.', eraser);
      if (pair?.state === 'atEnd') return tell('اصطدمت العربة بالمصدّ، ولم توقفها ممحاة السبورة. ارفع الممحاة.', eraser);
      if (reading()) return near ? tell('عُدّ من خط الصفر نحو اليسار حتى المؤشر الأحمر لـ' + names[nextCar()] + '، وكل قسم صغير ⁦0.1 cm⁩.') : tell('أوقفت ممحاة السبورة العربتين معاً. انقر على المسطرة، واقرأ انتقال كل منهما.', scales[nextCar()]);
      if (pair && away >= 0) return tell((invalid() ? pair.state === 'missed' ? 'اصطدمت إحدى العربتين بالمصدّ أولاً، فلا تصح المقارنة هذه المرة.' : 'الانتقال قصير جداً، فلا تمكن قراءته بدقة.' : '') + 'اسحب ' + names[away] + ' نحو اليمين إلى خط الصفر.', body[away]);
      if (bar.has('same') && !mixed()) return tell('أبقِ الكفتين كما هما، وضع ثقلاً \u2066250 g\u2069 على إحدى العربتين ثم قارن.', weights[0]);
      if (rows.rows.length && loaded[0] !== loaded[1]) return tell('سُجّلت قراءات الكفتين المختلفتين. اجعل الكفتين متساويتين، ثم قارن العربتين الفارغتين.', cars[loaded.indexOf(false)].disc);
      return tell('ارفع ممحاة السبورة لتنطلق العربتان معاً، وبعد مسافة اخفضها.', eraser);
    }
    function leave() { if (near) ctx.back(); near = false; bar.near(false); form.hidden = true; guide(); }
    function scaleView() {
      if (!reading() || near) return;
      near = true; bar.near(true);
      ctx.look(boardAt(START_X - TRAVEL / 2 + 0.017, 0, 0.021).toArray(), [0, 1, 0.12], 0.53, leave);
      form.hidden = false; updateField(); guide();
    }
    function updateField() {
      caption.replaceChildren(document.createTextNode(names[nextCar()] + ': الانتقال \u2066(cm)\u2069 '), field); field.value = '';
    }
    function read() {
      if (!near || !reading()) return;
      const index = nextCar(), value = Number(field.value), expected = Number(cm(positions[index]));
      if (!field.value.trim() || value !== expected) {
        return say('لم تطابق المؤشر الأحمر لـ' + names[index] + '. بين الخطين الطويلين ⁦1 cm⁩، وبينهما عشرة أقسام صغيرة.');
      }
      measured[index] = value;
      if (index === 0) { updateField(); return guide('سُجّلت قراءة العربة الأمامية.'); }
      const ratio = (measured[0] / measured[1]).toFixed(2);
      rows.add([[mass(0), mass(1)].map(number => number.toFixed(2)).join(' / '), loaded.map(on => on ? 20 : 10).join(' / '), ...measured.map(number => number.toFixed(1))]);
      work.append(h('p', { style: 'font-size:15px;color:#354d52;margin:8px 0' }, '\u2066a<sub>أ</sub> / a<sub>خ</sub> = x<sub>أ</sub> / x<sub>خ</sub> ≈ \u2069' + measured.map(number => number.toFixed(1)).join(' / ') + ' ≈ ' + ratio));
      result = true;
      const equalPans = loaded[0] === loaded[1];
      if (equalPans) bar.done(bar.has('same') ? 'mass' : 'same');
      leave(); guide(bar.finished ? '' : equalPans ? 'قطعت العربتان الفارغتان المسافة نفسها، فتسارعهما واحد.' : 'العربتان متماثلتان، والعربة المعلّقة بالكفة الأثقل قطعت مسافة أبعد.');
    }
    const seat = index => index ? 0.019 : -0.019;
    const attachWeight = (weight, index) => {
      const owner = owners[index];
      if (owner == null) { group.add(weight); weight.position.copy(homes[index]); }
      else { cars[owner].car.add(weight); weight.position.set(seat(index), 0.0525, 0); }
      weight.quaternion.identity();
    };
    const displayLift = () => label.loc(wedge, 0.09, 0.054, 0).text('الرفع ' + Math.round(lift) + ' mm').show(!bar.has('balance'));
    function reset() {
      if (near) ctx.back();
      near = held = result = false; fallSpeed = lift = 0; trial = pair = null;
      verified = [false, false]; hooked = [false, false]; loaded = [true, true]; owners = [null, null]; positions = [0, 0]; measured = [null, null];
      returns.clear(); rows.clear(); work.replaceChildren(); gaps.hidden = form.hidden = true; field.value = ''; brake.position.y = 0;
      rig.setLift(lift); cars.forEach((_, index) => sync(index)); weights.forEach(attachWeight);
      cars.forEach(({ pan, disc }) => { pan.add(disc); disc.position.set(0, -0.0255, 0); });
      marks.flat().forEach(mark => { mark.visible = false; }); bar.near(false); bar.undo(...steps.map(step => step[0]));
      tip.loc(group, 0, -9, 0); displayLift(); ui?.relock(); guide();
    }
    const settle = (key, draw, end) => returns.set(key, { time: 0, draw, end });
    const free = () => !returns.size && !trial && !near && !bar.finished;
    const wedgeDrag = { obj: wedgeGrip, anchor: wedge, plane: 'xy', offset: 0.085, keepOffset: true,
      enabled: () => free() && !bar.has('balance') && positions.every(value => !value), hint: 'اسحب يميناً ويساراً: اضبط ارتفاع الإسفين',
      onDrag(pos) {
        gaps.hidden = true;
        lift = clamp((0.388 - pos.x) * 1000 * WEDGE.rise / WEDGE.len, 0, 30);
        verified.fill(false); rig.setLift(lift); cars.forEach((_, index) => sync(index));
        marks.flat().forEach(mark => { mark.visible = false; }); displayLift();
      }, onEnd() { lift = Math.round(lift); rig.setLift(lift); cars.forEach((_, index) => sync(index)); displayLift(); guide(); },
    };
    const carDrags = cars.map((cart, index) => {
      let before, origin, samples;
      return { obj: body[index], plane: 'xz', get offset() { return local(body[index]).y; }, keepOffset: true,
        enabled: () => free() && (pair ? (result || invalid()) && positions[index] > 0 : !hooked.some(Boolean) && (positions[index] > 0 || !bar.has('balance') && !verified[index] && !positions.some(Boolean))),
        hint: () => positions[index] ? 'اسحب نحو اليمين: أعِد العربة إلى الصفر' : 'ادفع نحو اليسار: أفلت لتجرّب الانزلاق',
        onStart(_, time = performance.now()) {
          before = positions[index]; origin = local(body[index]).x;
          samples = [{ time, x: before }];
        },
        onDrag(pos, _, time = performance.now()) {
          const x = clamp(before + (origin - pos.x) / Math.cos(board.rotation.z), 0, before || TRAVEL);
          if (!before) {
            if (x !== positions[index]) {
              gaps.hidden = true;
              marks[index].forEach(mark => { mark.visible = false; });
            }
            samples.push({ time, x });
            while (samples.length > 2 && samples[1].time <= time - 100) samples.shift();
          }
          positions[index] = x; sync(index);
        },
        onEnd(moved, time = performance.now()) {
          if (!moved) return;
          const from = positions[index];
          if (before) {
            const dest = from < 0.006 ? 0 : before;
            return settle(body[index], t => { positions[index] = from + (dest - from) * t; sync(index); }, () => {
              if (positions.every(value => !value)) { pair = null; result = false; measured.fill(null); cars.forEach((_, lane) => sync(lane)); }
              if (!pair && !verified[index] && before && dest === 0 && marks[index][3].visible) return say(lift < 15 ? 'المسافات بين العلامات تقصر، فالعربة تتباطأ. ادفع الإسفين نحو اليسار، لترفع الطرف الأيمن.' : 'المسافات بين العلامات تطول، فالعربة تتسارع. اسحب الإسفين نحو اليمين، لتخفض الطرف الأيمن.', wedge);
              guide();
            });
          }
          const first = samples[0], last = samples.at(-1);
          const pushSpeed = time - last.time > 160 ? 0 : (last.x - first.x) * 1000 / Math.max(1, last.time - first.time);
          if (!from) return guide();
          if (pushSpeed <= 0) return say('اسحبها نحو اليمين إلى خط الصفر، ثم ادفعها نحو اليسار بلطف، وأفلتها والعربة ما زالت تتحرك.', body[index]);
          const run = tractionRun({ mode: 'balance', lift, cartIndex: 0, hangerIndex: 0, startOffset: from, pushSpeed });
          const discriminant = run.v0 ** 2 + 2 * run.a * (TRAVEL - from);
          if (discriminant >= 0) run.end = 2 * (TRAVEL - from) / (run.v0 + Math.sqrt(discriminant));
          trial = { run, index, from }; guide();
        },
      };
    });
    const panDrags = cars.map((cart, index) => ({ obj: pans[index], anchor: cart.pan, keepOffset: true, plane: 'xy', offset: LANES[index],
      enabled: () => free() && bar.has('balance') && !positions.some(Boolean) && !hooked[index], hint: 'اسحب نحو الأعلى: علّق الكفة',
      onDrag(pos) { cart.pan.position.copy(pos); },
      onEnd(moved) {
        if (!moved) return;
        const from = cart.pan.position.clone(), target = rig.panHook(index);
        hooked[index] = from.distanceTo(target) < 0.026;
        const dest = hooked[index] ? target : rig.panHome(index);
        settle(cart.pan, t => cart.pan.position.lerpVectors(from, dest, t), () => {
          sync(index); if (hooked[index]) { marks[index].forEach(mark => { mark.visible = false; }); gaps.hidden = true; }
          if (hooked.every(Boolean)) bar.done('hook');
          guide(hooked[index] ? 'عُلّقت الكفة بإحكام.' : 'لم تُعلَّق بطرف الخيط.');
        });
      },
    }));
    const weightDrags = weights.map((weight, index) => {
      let origin, planeZ, target;
      return { obj: weight, plane: 'xy', get offset() { return origin ? planeZ : local(weight).z; }, keepOffset: true,
        enabled: () => free() && bar.has('same') && !pair, hint: 'اسحب الثقل: غيّر كتلة العربة',
        onStart() { origin = local(weight); planeZ = origin.z; group.attach(weight); target = -1; },
        onDrag(pos) {
          const home = homes[index], top = boardAt(START_X, 0.0525, 0).y;
          const eye = group.worldToLocal(ctx.camera.getWorldPosition(new THREE.Vector3())), ray = pos.clone().sub(eye);
          const slope = (home.z - 0.135) / (top - home.y);
          let along = (home.z + slope * home.y - eye.z - slope * eye.y) / (ray.z + slope * ray.y);
          const height = eye.y + along * ray.y;
          if (height > top || height < home.y) along = (clamp(height, home.y, top) - eye.y) / ray.y;
          weight.position.copy(eye).addScaledVector(ray, along);
          target = LANES.findIndex(z => weight.position.distanceTo(boardAt(START_X, 0.0525, z)) < 0.042);
        },
        onEnd(moved) {
          const from = weight.position.clone(); origin = null;
          if (moved && target >= 0) owners[index] = target;
          else if (moved && from.distanceTo(homes[index]) < 0.04) owners[index] = null;
          const owner = owners[index];
          const dest = owner == null ? homes[index] : boardAt(START_X + seat(index), 0.0525, LANES[owner]);
          settle(weight, t => weight.position.lerpVectors(from, dest, t), () => { weights.forEach(attachWeight); guide(target >= 0 && mixed() ? 'الكفتان لم تتغيرا، وكتلتا العربتين صارتا مختلفتين.' : ''); });
        },
      };
    });
    const brakeDrag = { obj: eraser, anchor: brake, keepOffset: true, plane: 'xy', offset: 0,
      enabled: () => free() && bar.has('hook') && (!bar.has('same') || mixed()) && (!pair || ['moving', 'atEnd'].includes(pair.state)), hint: 'اسحب للأعلى وللأسفل: أطلق العربتين أو أوقفهما',
      onStart() { held = true; fallSpeed = 0; },
      onDrag(pos) {
        brake.position.y = clamp(pos.y - boardAt(brake.position.x, 0, 0).y, 0, 0.065);
        if (!pair && brake.position.y > 0.003) {
          pair = pairedRun(owners.map((_, index) => ({ lift, cartIndex: owners.filter(owner => owner === index).length, hangerIndex: loaded[index] ? 1 : 0 })), TRAVEL);
          liftBrake(pair); guide();
        } else if (pair && brake.position.y <= 0.001) { brake.position.y = 0; pressBrake(pair); guide(); }
      }, onEnd() { held = false; if (pair?.state === 'stopped' && !positions.some(Boolean)) { pair = null; guide(); } },
    };
    const discHome = index => rig.panHome(index).add(point(-0.012, -0.0295, 0));
    const discDrags = cars.map(({ pan, disc }, index) => ({ obj: disc, keepOffset: true, plane: 'xy', offset: LANES[index],
      enabled: () => free() && bar.has('hook') && !bar.has('same') && !pair,
      hint: () => loaded[index] ? 'اسحب الثقل إلى الأسفل: خفّف الكفة' : 'أعِده إلى الكفة: ثقّل الكفة',
      onStart() { group.attach(disc); }, onDrag(pos) { disc.position.copy(pos); disc.position.y = Math.max(0.0035, pos.y); },
      onEnd(moved) {
        const from = disc.position.clone(), socket = local(pan).add(point(0, -0.0255, 0));
        if (moved && from.distanceTo(socket) < 0.02) loaded[index] = true;
        else if (moved && from.distanceTo(discHome(index)) < 0.045) loaded[index] = false;
        const dest = loaded[index] ? socket : discHome(index);
        settle(disc, t => disc.position.lerpVectors(from, dest, t), () => {
          if (loaded[index]) { pan.add(disc); disc.position.set(0, -0.0255, 0); }
          guide(loaded[0] === loaded[1] ? 'الكفتان متساويتان.' : 'الكفتان مختلفتان، فلا يمكن في هذه الجولة إلا مقارنة أثر تغيير قوة الجر.');
        });
      },
    }));
    const pointer = draggable(group, [wedgeDrag, ...carDrags, ...panDrags, ...discDrags, ...weightDrags, brakeDrag], { tip,
      taps: scales.map(scale => ({ obj: scale, enabled: () => reading() && !near, hint: 'انقر على المسطرة: اقترب واقرأ', onTap: scaleView })),
    });
    const canvas = document.getElementById('c'), clearTip = () => tip.loc(group, 0, -9, 0);
    canvas.addEventListener('pointerleave', clearTip);
    function update(dt) {
      tip.show(ui?.step === 1);
      const speed = bar.update(dt);
      for (const [key, ret] of returns) { ret.time = Math.min(1, ret.time + dt / 0.36); ret.draw(1 - (1 - ret.time) ** 2); if (ret.time === 1) { returns.delete(key); ret.end(); } }
      if (trial) {
        const { run, index, from } = trial; advance(run, dt * speed); positions[index] = from + run.x; sync(index);
        const track = marks[index];
        track.forEach((mark, number) => {
          const time = number * 0.12;
          if (mark.visible || time > run.t) return;
          mark.position.x = START_X - from - run.v0 * time - run.a * time ** 2 / 2;
          mark.visible = true;
          if (number === 3) {
            const distances = track.slice(1).map((end, i) => ((track[i].position.x - end.position.x) * 1000).toFixed(1));
            gaps.textContent = names[index] + ': الانتقالات الثلاثة المتساوية الزمن نحو ⁦' + distances.join('، ') + ' mm\u2069.';
            gaps.hidden = false;
          }
        });
        if (run.t >= run.end) {
          trial = null; verified[index] = track[3].visible && Math.abs(run.a) < 0.013;
          if (verified.every(Boolean)) { bar.done('balance'); displayLift(); }
          if (!track[3].visible) guide(positions[index] >= TRAVEL - 1e-8 ? 'لم تترك العربة أربع علامات قبل المصدّ.' : 'توقفت العربة قبل العلامة الرابعة.');
          else guide(verified[index] ? 'المسافات بين العلامات متساوية، فقد وُوزنت المقاومة.' : run.a < 0 ? 'المسافات بين العلامات تقصر، فالعربة تتباطأ.' : 'المسافات بين العلامات تطول، فالعربة تتسارع.');
        }
      }
      dt *= 0.5;
      if (!held && brake.position.y > 0) {
        const fall = (Math.sqrt(fallSpeed ** 2 + 19.6 * brake.position.y) - fallSpeed) / 9.8;
        const falling = Math.min(dt * speed, fall); brake.position.y = Math.max(0, brake.position.y - fallSpeed * falling - 4.9 * falling ** 2); fallSpeed += 9.8 * falling;
        if (fall <= dt * speed) brake.position.y = 0;
        dt = falling / speed;
      }
      if (pair && ['moving', 'atEnd'].includes(pair.state)) {
        const previous = pair.state; movePair(pair, dt * speed);
        pair.carts.forEach((cart, index) => { positions[index] = cart.x; sync(index); });
        if (!held && !brake.position.y) pressBrake(pair);
        if (previous !== pair.state) guide();
      }
    }
    reset();
    const dragTo = (name, obj, to, extra) => ({ name, drag: obj, to, ...extra });
    const push = index => {
      const action = qaFlow(pointer, [dragTo('جرّب الانزلاق' + names[index], body[index], () => boardAt(START_X - 0.022, 0.028, LANES[index]), { wait: 4 })])[0];
      action.run = () => {
        const drag = carDrags[index];
        drag.onStart(null, 0);
        drag.onDrag(action.mouse.to(), null, 150);
        drag.onEnd(true, 150);
      };
      return action;
    };
    const zero = index => dragTo(names[index] + 'أعِدها إلى الصفر', body[index], () => boardAt(START_X, 0.028, LANES[index]));
    const hang = index => dragTo('علّق كفة ' + names[index] + '', pans[index], () => rig.panHook(index), { scale: 1 });
    const release = () => {
      const action = qaFlow(pointer, [dragTo('ارفع الممحاة لتطلق العربتين ثم أفلت', eraser, () => boardAt(brake.position.x, 0.061, 0), { scale: 1 })])[0];
      action.run = () => { brakeDrag.onStart(); brakeDrag.onDrag(action.mouse.to()); for (let tick = 0; tick < 50; tick++) update(0.016); brakeDrag.onEnd(); };
      return action;
    };
    const entry = (wrong = false) => ({ name: wrong ? 'جرّب قراءة خاطئة' : 'سجّل انتقال عربة', run() {
      if (!near) throw Error('لم تُفتح قراءة المسطرة');
      field.value = wrong ? '99' : cm(positions[nextCar()]); submit.click();
      if (wrong && measured[0] != null) throw Error('قُبلت القراءة الخاطئة');
    } });
    return {
      group: new THREE.Group().add(group), card: false, size: { w: 0.91, d: 0.39, h: 0.29 }, view: { elev: 38, azim: -12, frameMargin: 1.02 }, toggles: ['steps'], reset,
      pointer: { ...pointer, items: () => pointer.items().filter(item => item.enabled()), down(ray, event) { const hit = pointer.down(ray, event); if (hit && ui?.step === 0) ui.go(1); return hit; }, move(ray, event) { return ui?.step === 1 && pointer.move(ray, event); } },
      mount(panel) {
        ui = panel; bar.attach({ ...panel, need: () => {} }); panel.controls.append(form, gaps);
        panel.data.append(note('في هذا النموذج كتلة كل عربة فارغة \u20660.50 kg\u2069، وكتلة الكفة الصغيرة والثقل الذي فيها \u206610 g\u2069 لكل منهما. وعند تجربة الانزلاق يُترك خط أحمر كل \u20660.12 s\u2069؛ وتُعرض حركة العربتين بنصف السرعة.'), rows.el, work, buttons([{ text: 'ابدأ من جديد', ghost: true, onClick: reset }]).el);
        const source = ui.el.querySelector('.answer .src'); source.style.paddingRight = '84px'; source.style.minHeight = '52px';
        guide();
      }, update, dispose() { canvas.removeEventListener('pointerleave', clearTip); bar.dispose(); pointer.dispose(); },
      debug: { bar, qa: [push(0), zero(0), dragTo('ادفع الإسفين لترفع الطرف الأيمن', wedgeGrip, () => point(0.348, TOP - 0.017, 0)),
        push(0), zero(0), push(1), zero(1), hang(0), hang(1),
        dragTo('انزع الثقل من الكفة الأمامية', cars[0].disc, () => discHome(0)),
        { name: 'تحقق من اختلاف الكفتين', run() { if (loaded[0] || !loaded[1]) throw Error('نزع الثقل لم يغيّر ثقل الكفة'); } },
        dragTo('استعد تساوي الكفتين', cars[0].disc, () => local(cars[0].pan).add(point(0, -0.0255, 0)), { scale: 1 }),
        release(), { name: 'انظر إلى المسطرتين', tap: scales[0] }, entry(true), entry(), entry(),
        zero(0), zero(1), dragTo('أضف ثقلاً إلى العربة الأمامية', weights[0], () => boardAt(START_X, 0.0525, LANES[0]), { scale: 1 }), release(), { name: 'انظر إلى المسطرة مرة أخرى', tap: scales[0] }, entry(), entry(),
        { name: 'تحقق من السجل وافتح النص', run() { if (!bar.finished || rows.rows.length !== 2 || !mixed()) throw Error('ينقص قياسان صالحان'); ui.go(2); ui.el.querySelector('.flap-front').click(); } },
      ].map(action => action.mouse ? action : qaFlow(pointer, [action])[0]) },
    };
  },
};
