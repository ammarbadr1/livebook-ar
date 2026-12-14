// 选择性必修一图 4.1-3。读数来自四个实插针孔重建的路径。
import * as THREE from 'three';
import { glassPinRig, PAPER_Y, EYE_Z, DOCK_X, RADIUS } from './kit/glassPinRig.js';
import { PIN_HEIGHT, HEAD_RADIUS, SHAFT_RADIUS } from './kit/glassBrick.js';
import { SLAB_WIDTH, SLAB_THICKNESS, tracePins, sightPin, indexFromPins, headSpan, hides } from './kit/glassSlab.js';
import { draggable, clamp, rayToLocal } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { table, h } from './kit/ui.js';

const names = 'ABCD',
  half = SLAB_WIDTH / 2,
  front = -SLAB_THICKNESS / 2,
  back = -front,
  deg = Math.PI / 180;
const dist = (p, q) => Math.hypot(p.x - q.x, p.z - q.z);
export default {
  id: 'glasspins',
  fig: '',
  title: 'قياس قرينة انكسار الزجاج',
  stampText: 'قياس',
  predict: {
    q: 'كيف نقيس قرينة انكسار الزجاج بأربعة دبابيس؟ بعد إزالة متوازي المستطيلات الزجاجي، أي نقطتين تحددان الشعاع داخل الزجاج؟',
    options: ['نقطة الورود O ونقطة الخروج \u2066O′\u2069', 'ثقبا الدبوسين A وB في جهة الورود', 'ثقبا الدبوسين C وD في جهة الخروج'],
    answer: 0,
  },
  conclusion: {
    page: 91,
    rect: [64.05, 573.73, 380.27, 679.73],
    quote:
      'إحدى الطرائق: عندما يجتاز الضوء بزاوية ورود معينة متوازي مستطيلات زجاجياً وجهاه متوازيان، يكفي أن نجد الشعاع الخارج \u2066O′D\u2069 المقابل للشعاع الوارد AO، فنستطيع رسم الشعاع المنكسر \u2066OO′\u2069 بعد دخول الضوء من الهواء إلى الزجاج، ومن ثم نقيس زاوية الورود \u2066θ₁\u2069 وزاوية الانكسار \u2066θ₂\u2069. وبحسب قانون الانكسار، يمكن حساب قرينة انكسار الزجاج.',
    why: 'الدبوسان A وB يحددان الشعاع الوارد، وC وD يحددان الشعاع الخارج. نمدّ كلاً منهما حتى السطحين الفاصلين، ونصل نقطتي التقاطع على الورقة، فنحصل على الشعاع داخل الزجاج. وقرينة انكسار الهواء تساوي 1 تقريباً، لذا \u2066n ≈ sin i / sin r\u2069. ويساعد اختيار ورود مائل وزيادة المسافة بين الدبوسين في الجهة نفسها على قراءة الزوايا بدقة.',
    src: 'البصريات · تحديد قرينة الانكسار',
  },
  create(ctx) {
    const rig = glassPinRig();
    const { group, work, sheet, pins, brick, eye, prot, homes } = rig;
    const v = (x, y, z) => new THREE.Vector3(x, y, z);
    const steps = [
      ['edges', 'ارسم السطحين الفاصلين'],
      ['incident', 'اغرز A وB'],
      ['sight', 'حاذِ الدبابيس عبر الزجاج'],
      ['path', 'ارسم مسار الضوء من ثقوب الدبابيس'],
      ['measure', 'قِس الزاويتين واحسب القرينة'],
    ];
    let ui, aim, view, edges, holes, removed, lines, sketch, sighted, docked, aligned, read;
    let start, edge, rawAngle, startAngle, turning, cancelled, eyeDrag, staged, previewHome;
    const returns = new Map();
    const bar = lessonBar({
      ...ctx,
      group: work,
      back: leave,
      steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => (ui?.step === 1 ? aim : null) })),
    });
    const rows = table(['زاوية الورود \u2066θ₁\u2069', 'زاوية الانكسار \u2066θ₂\u2069', 'القرينة المقدّرة n']);
    const formula = h('p', { class: 'note' });
    const repeatNote = h('p', { class: 'note', hidden: true },
      'إذا غيّرت جهة الورود، تبقى قرينة انكسار الزجاج نفسها. وقراءة الزوايا إلى أقرب درجة تسبب انحرافاً في التقدير، ولا سيما عندما تكون الزوايا صغيرة.');
    const inputs = ['زاوية الورود \u2066θ₁\u2069', 'زاوية الانكسار \u2066θ₂\u2069'].map((name) =>
      h('input', {
        type: 'number',
        step: '1',
        inputmode: 'numeric',
        'aria-label': name,
        style: 'width:4.5em',
      }),
    );
    const submit = h('button', { class: 'go', type: 'submit' }, 'سجّل القراءة');
    const form = h(
      'form',
      {
        hidden: true,
        novalidate: true,
        onsubmit(e) {
          e.preventDefault();
          record();
        },
      },
      ...inputs.map((field, i) =>
        h('label', { style: 'display:block;margin:7px 0' }, i ? 'زاوية الانكسار \u2066θ₂\u2069　' : 'زاوية الورود \u2066θ₁\u2069　', field, ' °'),
      ),
      submit,
    );
    const tip = ctx.tag('', 'pill');
    const canvas = document.getElementById('c');
    function say(message, target = null) {
      aim = !view && ui?.step !== 2 ? target : null;
      bar.say(message);
    }
    const draw = () =>
      rig.draw({
        edges,
        holes,
        lines: sketch ? lines.concat([sketch]) : lines,
        normal: lines.length === 3 ? lines[0][1].x : null,
        reading: view === 'scale',
        sighting: view === 'eye',
      });
    const rays = () => tracePins(holes[0], holes[1]);
    const measured = () => indexFromPins(...holes);
    const eyeX = (ray) => ray.exit + (EYE_Z - back) * ray.slope;
    const xyz = (p) => ({ x: p.x, z: p.z });
    function spring(obj, destination) {
      returns.set(obj, { from: obj.position.clone(), to: destination.clone(), t: 0 });
    }
    const edgeDone = (i) => edges[i] && edges[i][0] === -half && edges[i][1] === half;
    const side = () => (edgeDone(0) ? 1 : 0);
    const activePin = () => (holes[2] ? 3 : 2);
    function guide() {
      if (!bar.has('edges'))
        return say(
          edgeDone(0)
            ? 'رُسم الحد الخلفي a. ارسم على امتداد الضلع الطويل الأمامي من طرف إلى آخر، لتترك السطح الفاصل الثاني.'
            : 'ارسم على امتداد الضلع الطويل الخلفي لمتوازي المستطيلات من طرف إلى آخر، لتترك موضع السطح الفاصل على الورقة.',
          brick,
        );
      if (!holes[0]) return say('رُسم السطحان الفاصلان على الورقة. اسحب الدبوس الأحمر A من حامله إلى خلف الزجاج، واترك مسافة للدبوس B.', pins[0]);
      if (!holes[1]) return say('غُرز A. اغرز الدبوس الأزرق B بين A والزجاج، ليتجه AB مائلاً نحو منتصف الزجاج.', pins[1]);
      if (!bar.has('sight')) {
        if (!view) return say('حدّد AB جهة الورود. انقر «انظر» على الحافة الأمامية، لترى الدبابيس عبر الزجاج من الجهة الأخرى.', eye);
        if (!sighted) return say('عينك في الجهة الأخرى من الزجاج. اسحب منظرك يميناً ويساراً، وعندما يحجب الدبوس الأزرق B الدبوس الأحمر A تماماً أفلت.');
        return say(
          holes[2]
            ? 'حجب C الدبوسين A وB. اسحب الدبوس الأصفر D أفقياً حتى يحجب الدبوس الأخضر C، ثم أفلته ليُغرز.'
            : 'حجب B الدبوس A. أبقِ موضع عينك، واسحب الدبوس الأخضر C أفقياً حتى يحجب الدبوس الأزرق B، ثم أفلته ليُغرز.',
        );
      }
      if (view === 'eye') return say('لم يعد يُرى إلا D، فحدّد CD جهة الخروج. عُد إلى المنظر الكامل، واترك ثقوب الدبابيس للرسم.');
      if (!removed.every(Boolean))
        return say('اسحب كل دبوس من الدبابيس الأربعة إلى حامله، فثقوب الدبابيس الأربعة الباقية على الورقة هي أساس الرسم.', pins[removed.indexOf(false)]);
      if (!docked) return say('بقيت ثقوب الدبابيس الأربعة. اسحب الزجاج نحو اليمين إلى القاعدة الخشبية، ليظهر السطحان الفاصلان.', brick);
      if (lines.length < 3)
        return say(
          [
            'ارسم من ثقب A مروراً بثقب B حتى الحد a، لتجد موضع دخول الضوء إلى الزجاج O.',
            'وُجدت نقطة الورود O. ارسم من ثقب D مروراً بثقب C حتى الحد \u2066a′\u2069، لتجد نقطة الخروج \u2066O′\u2069.',
            'رُسم الشعاعان الخارجيان. ارسم من O إلى \u2066O′\u2069، لتكمل مسار الضوء داخل الزجاج.',
          ][lines.length],
          rig.holeMarks[lines.length === 0 ? 0 : lines.length === 1 ? 3 : 4],
        );
      if (bar.finished) return say('قِيست القرينة بمسار الضوء هذا، فيمكنك كشف نص الكتاب.');
      if (view === 'scale') return say('ابدأ من \u20660°\u2069 على الناظم، وقِس الزاوية الحادة بين كل من OA و\u2066OO′\u2069 والناظم، إلى أقرب \u20661°\u2069.');
      if (aligned) return say('المركز عند O، وخط الصفر منطبق على الناظم. انقر على المركز، لترى التدريج كاملاً من الأعلى.', prot);
      return say('\u2066OO′\u2069 هو الشعاع داخل الزجاج. اسحب مركز المنقلة إلى O، ثم اسحب الحلقة الخارجية، ليطابق خط الصفر الناظم المتقطع.', prot);
    }
    function unstage() {
      if (staged !== null) {
        returns.delete(pins[staged]);
        pins[staged].position.copy(homes[staged]);
        staged = null;
      }
    }
    let savedZoom = null;
    function restoreLens() {
      if (savedZoom === null) return;
      ctx.camera.zoom = savedZoom;
      ctx.camera.updateProjectionMatrix();
      savedZoom = null;
    }
    function leave() {
      restoreLens();
      if (view) ctx.back();
      unstage();
      view = null;
      eyeDrag = null;
      form.hidden = true;
      tip.show(false);
      bar.near(false);
      draw();
      guide();
    }
    let eyeTime = 0;
    const lens = v(0, 0, 0),
      focus = v(0, 0, 0);
    function eyeShot() {
      const e = { x: eye.position.x, z: EYE_Z };
      const line = sightPin(holes[1], e);
      lens.set(e.x, PIN_HEIGHT, EYE_Z);
      focus.set(line ? line.exit : rays().exit, PIN_HEIGHT - 0.026, back);
      ctx.lookFrom(lens.clone().add(work.position).toArray(), focus.clone().add(work.position).toArray(), leave);
    }
    function openEye() {
      savedZoom = ctx.camera.zoom;
      view = 'eye';
      eyeTime = 0;
      bar.near(true);
      draw();
      eyeShot();
      if (sighted) preparePin();
      guide();
    }
    function preparePin() {
      const i = activePin(),
        z = i === 2 ? 0.065 : 0.105;
      const e = { x: eye.position.x, z: EYE_Z };
      const line = sightPin(holes[1], e);
      // 待插的针拿在近侧，给学生留出可见的横向偏差。
      const width = (EYE_Z - z) * Math.min(0.18, Math.tan((ctx.camera.fov * deg) / 2) * ctx.camera.aspect * 0.5);
      previewHome = v(e.x - (EYE_Z - z) * line.slope + width, 0, z);
      staged = i;
      pins[i].position.copy(previewHome);
    }
    const eyeAt = () => ({ x: eye.position.x, z: EYE_Z });
    const span = (p, through, radius) => headSpan(p, eyeAt(), radius, through);
    function covers(near, far, nearThrough, farThrough) {
      return [HEAD_RADIUS, SHAFT_RADIUS].every((radius) =>
        hides(span(near, nearThrough, radius), span(far, farThrough, radius)),
      );
    }
    const gain = () => 0.068 / Math.min(innerWidth * 0.7, 560);
    const eyeItems = () => (!sighted ? [eyeSurface] : staged === null ? [] : [eyePins[staged - 2]]);
    const eyeSurface = { obj: brick, hint: 'اسحب يميناً ويساراً: حرّك موضع العين' };
    const eyePins = [2, 3].map((i) => ({ obj: pins[i], hint: 'اسحب أفقياً: حاذِ الدبوس ' + names[i] + '' }));
    function inEye(ray, e, down) {
      if (!eyeDrag) {
        const target = eyeItems()[0];
        const hit = target && (!sighted || ray.intersectObject(target.obj, true).length);
        if (!down) {
          canvas.style.cursor = hit ? 'grab' : '';
          if (hit) tip.loc(target.obj, 0, target.obj === brick ? 0.008 : PIN_HEIGHT + 0.007, 0).text(target.hint);
          tip.show(!!hit && ui?.step === 1);
        } else if (hit && !returns.has(target.obj)) {
          tip.show(false);
          const p = staged === null ? null : rayToLocal(ray, work, 'xy', pins[staged].position.z);
          eyeDrag = { client: e.clientX, x: staged === null ? eye.position.x : pins[staged].position.x, p };
        }
      } else if (!down) {
        if (staged === null) {
          eye.position.x = clamp(eyeDrag.x + (e.clientX - eyeDrag.client) * gain(), -0.173, 0.173);
          eyeShot();
        } else {
          const pin = pins[staged],
            p = rayToLocal(ray, work, 'xy', pin.position.z);
          if (p && eyeDrag.p) pin.position.x = clamp(eyeDrag.x + p.x - eyeDrag.p.x, -0.169, 0.169);
        }
      }
      return true;
    }
    function endEye() {
      if (!eyeDrag) return;
      if (staged === null) {
        if (cancelled) {
          eye.position.x = eyeDrag.x;
          eyeShot();
        } else if (covers(holes[1], holes[0], true, true)) {
          sighted = true;
          preparePin();
          guide();
        } else say('الدبوس الأحمر ما زال ظاهراً بجانب الأزرق. اضبط موضع عينك قليلاً يميناً ويساراً، حتى لا ترى إلا الدبوس الأزرق.');
      } else {
        const i = staged,
          pin = pins[i];
        if (cancelled || !covers(pin.position, holes[i - 1], false, i === 2)) {
          spring(pin, previewHome);
          say('الدبوس الخلفي ما زال ظاهراً بجانبه. هذا الدبوس لم يُغرز، فاسحبه أفقياً من جديد وحاذِه.');
        } else {
          holes[i] = xyz(pin.position);
          staged = null;
          draw();
          if (i === 2) preparePin();
          else if (measured()) bar.done('sight');
          else {
            holes[3] = null;
            preparePin();
            draw();
          }
          guide();
        }
      }
      eyeDrag = null;
    }

    const pinDrags = pins.map((pin, i) => ({
      obj: pin,
      plane: 'xz',
      offset: PIN_HEIGHT,
      keepOffset: true,
      enabled: () =>
        !returns.has(pin) &&
        (bar.has('sight')
          ? !removed[i]
          : bar.has('edges') && !bar.has('incident') && i < 2 && (i === 0 || !!holes[0])),
      hint: () => (bar.has('sight') ? 'اسحبه إلى حامله: انزع الدبوس' : 'اسحب إلى الورقة: اغرز الدبوس ' + names[i] + ''),
      onStart() {
        start = pin.position.clone();
      },
      onDrag(p) {
        pin.position.set(p.x, start.y, p.z);
      },
      onEnd(moved) {
        if (!moved) return;
        const reject = (text) => {
          spring(pin, start);
          say(text, pin);
        };
        if (cancelled) return spring(pin, start);
        if (bar.has('sight')) {
          if (dist(pin.position, homes[i]) > 0.027) return reject('الدبوس لم يُعَد إلى موضع حرفه، وموضع ثقبه باقٍ كما هو.');
          pin.position.copy(homes[i]);
          removed[i] = true;
          guide();
          return;
        }
        const p = xyz(pin.position);
        if (Math.abs(p.x) > 0.168 || p.z < -0.162 || p.z >= front - 0.009)
          return reject('يجب أن يقع رأس الدبوس على الورقة البيضاء خلف الزجاج.');
        if (i === 1) {
          const ray = tracePins(holes[0], p);
          if (p.z <= holes[0].z || dist(holes[0], p) < 0.035)
            return reject('يجب أن يتباعد الدبوسان قليلاً. ضع B بين A والزجاج، لتسهل معرفة الجهة.');
          if (!ray || Math.abs(ray.slope) < 0.22 || Math.abs(eyeX(ray)) > 0.159)
            return reject('لا تسهل رؤية هذه الجهة من الحافة الأمامية. حرّك A أو B، ليقطع AB منتصف الضلعين الطويلين مائلاً.');
          eye.position.x = eyeX(ray) + (eyeX(ray) > 0 ? -0.018 : 0.018);
          bar.done('incident');
        }
        holes[i] = p;
        pin.position.y = 0;
        draw();
        guide();
      },
    }));
    let traceHeight = 0;
    const brickDrag = {
      obj: brick,
      plane: 'xz',
      get offset() {
        return traceHeight;
      },
      enabled: () => !returns.has(brick) && (!bar.has('edges') || (removed.every(Boolean) && !docked)),
      hint: () => (bar.has('edges') ? 'اسحب نحو اليمين: أبعد الزجاج' : 'اسحب على امتداد الحافة: ارسم السطح الفاصل'),
      onStart(p) {
        start = p.clone();
        edge = side();
      },
      onDrag(p) {
        if (bar.has('edges')) {
          brick.position.x = clamp(p.x - start.x, -0.02, DOCK_X + 0.018);
          return;
        }
        const z = edge ? back : front;
        if (Math.abs(start.z - z) > 0.014 || Math.abs(p.z - z) > 0.018) return;
        edges[edge] = [clamp(Math.min(start.x, p.x), -half, half), clamp(Math.max(start.x, p.x), -half, half)];
        draw();
      },
      onEnd(moved) {
        if (!moved) return;
        if (bar.has('edges')) {
          if (cancelled || Math.abs(brick.position.x - DOCK_X) > 0.024) {
            spring(brick, v(0, brick.position.y, 0));
            say('الزجاج لم يستقر على القاعدة الخشبية في اليمين، والحد ما زال محجوباً.', brick);
            return;
          }
          brick.position.set(DOCK_X, brick.geometry.parameters.height / 2 + 0.002, 0);
          docked = true;
        } else {
          const range = edges[edge];
          if (cancelled || !range || range[0] > -half + 0.009 || range[1] < half - 0.009) {
            edges[edge] = null;
            draw();
            say('الحد لم يُرسم كاملاً بعد. ارسم ملاصقاً لهذا الضلع الطويل، من طرف إلى الطرف الآخر.', brick);
            return;
          }
          edges[edge] = [-half, half];
          draw();
          if (edgeDone(0) && edgeDone(1)) bar.done('edges');
        }
        guide();
      },
    };
    function segment(i) {
      const m = measured(),
        entry = { x: m.entry, z: front },
        exit = { x: m.exit, z: back };
      return [
        [holes[0], entry],
        [holes[3], exit],
        [entry, exit],
      ][i];
    }
    const paperDrag = {
      obj: sheet,
      plane: 'xz',
      offset: 0.0001,
      enabled: () => docked && lines.length < 3,
      hint: 'اسحب على الورقة: ارسم الشعاع',
      onStart(p) {
        start = xyz(p);
      },
      onDrag(p) {
        sketch = [start, xyz(p)];
        draw();
      },
      onEnd(moved) {
        if (!moved || !sketch) return;
        const ends = segment(lines.length),
          last = sketch[1];
        sketch = null;
        const matches = (a, b) => dist(start, a) < 0.009 && dist(last, b) < 0.009;
        if (cancelled || !(matches(...ends) || matches(ends[1], ends[0]))) {
          draw();
          say(
            'القطعة لم تصل إلى الطرفين.' +
              ['ارسم من A مروراً بـ B حتى الحد a.', 'ارسم من D مروراً بـ C حتى الحد \u2066a′\u2069.', 'صِل نقطتي التقاطع O و\u2066O′\u2069.'][
                lines.length
              ],
            rig.holeMarks[lines.length === 0 ? 0 : lines.length === 1 ? 3 : 4],
          );
          return;
        }
        lines.push(ends);
        if (lines.length === 1) rig.holeMarks[4].position.set(ends[1].x, 0, front);
        if (lines.length === 3) bar.done('path');
        draw();
        guide();
      },
    };
    const scaleAngle = (p) => Math.atan2(p.x - prot.position.x, prot.position.z - p.z);
    const centred = () => dist(prot.position, lines[0][1]) < 0.005;
    function openScale() {
      view = 'scale';
      bar.near(true);
      form.hidden = false;
      draw();
      const spaceForSteps = ctx.camera.aspect < 1 || innerWidth <= 1024;
      ctx.look(
        [work.position.x + prot.position.x, PAPER_Y + prot.position.y, front + (spaceForSteps ? 0.014 : 0)],
        [0, 1, 0.001],
        0.32,
        leave,
      );
      guide();
    }
    const scaleDrag = {
      obj: prot,
      plane: 'xz',
      offset: 0.001,
      enabled: () => lines.length === 3 && !read && !returns.has(prot),
      hint: () => (aligned ? 'انقر على المركز: اقترب واقرأ' : 'اسحب: حرّك المركز أو أدِر الحلقة الخارجية'),
      onStart(p) {
        start = prot.position.clone();
        rawAngle = scaleAngle(p);
        startAngle = prot.rotation.z;
        turning = dist(p, start) > RADIUS * 0.57;
      },
      onDrag(p, from) {
        if (turning) prot.rotation.z = startAngle - (scaleAngle(p) - rawAngle);
        else prot.position.set(start.x + p.x - from.x, 0.001, start.z + p.z - from.z);
      },
      onEnd(moved) {
        if (!moved) return;
        if (cancelled || !centred()) {
          prot.rotation.z = startAngle;
          spring(prot, start);
          say('مركز المنقلة لم يقع بعد على نقطة الورود O. اسحب وسط المنقلة، وضع الصليب المركزي على O.', prot);
          return;
        }
        prot.position.set(lines[0][1].x, 0.001, front);
        aligned = Math.abs(Math.sin(prot.rotation.z)) < Math.sin(3 * deg);
        if (aligned) {
          prot.rotation.z = Math.round(prot.rotation.z / Math.PI) * Math.PI;
          guide();
        } else say('المركز عند O. اسحب الحلقة الخارجية، وأدِر الخط بين الصفرين ليطابق الناظم المتقطع.', prot);
      },
      onTap() {
        if (aligned && !turning) openScale();
        else guide();
      },
    };
    function record() {
      if (view !== 'scale' || read) return;
      const m = measured(),
        values = inputs.map((f) => f.valueAsNumber);
      const expected = [m.incident, m.refracted].map((a) => Math.abs(a / deg));
      for (let i = 0; i < 2; i++) {
        const value = values[i];
        // 半格时两边都可读，只为角度换算的浮点舍入留余量。
        if (Number.isInteger(value) && value > 0 && value < 90 && Math.abs(value - expected[i]) <= 0.5 + 1e-12) continue;
        const name = i ? 'زاوية الانكسار' : 'زاوية الورود',
          ray = i ? 'OO′' : 'OA';
        const reference = Number.isFinite(value) && Math.abs(value - (90 - expected[i])) <= 2;
        say(
          (i ? 'قراءة زاوية الورود صحيحة.' : '') +
            (reference ? name + ': قرأتها زاويةً بين الشعاع والسطح الفاصل. ' : name + ': اقرأها مرة أخرى. ') +
            'عُدّ من ⁦0°⁩ على الناظم حتى ' +
            ray +
            '، وكل قسم صغير ⁦1°⁩.',
        );
        return;
      }
      const [a, b] = values,
        n = (Math.sin(a * deg) / Math.sin(b * deg)).toFixed(2);
      rows.add([a + '°', b + '°', n]);
      formula.textContent = 'n ≈ sin ' + a + '° / sin ' + b + '° ≈ ' + n;
      read = true;
      bar.done('measure');
      leave();
      say('بحسب قراءات هذه الجولة في المحاكاة، قرينة انكسار الزجاج المقدّرة ⁦n ≈ ' + n + '\u2069.');
    }
    const manip = draggable(work, [...pinDrags, brickDrag, paperDrag, scaleDrag], {
      tip,
      taps: [
        {
          obj: eye,
          enabled: () => bar.has('incident') && !bar.has('sight'),
          hint: 'انقر: انظر إلى الدبابيس عبر الزجاج',
          onTap: openEye,
        },
      ],
    });
    const hideTip = () => tip.show(false);
    canvas.addEventListener('pointerleave', hideTip);
    const pointer = {
      items: () => (view === 'eye' ? eyeItems() : view ? [] : manip.items().filter((item) => item.enabled())),
      down(ray, e) {
        if (ui?.step === 2) return false;
        cancelled = false;
        hideTip();
        if (view === 'eye') return inEye(ray, e, true);
        if (view === 'scale') return true;
        traceHeight = 0;
        if (!bar.has('edges')) {
          // 在可见的上棱或贴纸的下棱起笔，都沿学生抓住的高度描同一个界面。
          const z = side() ? back : front,
            height = brick.geometry.parameters.height;
          const top = rayToLocal(ray, work, 'xz', height),
            foot = rayToLocal(ray, work, 'xz', 0);
          if (top && foot && Math.abs(top.z - z) < Math.abs(foot.z - z)) traceHeight = height;
        }
        return manip.down(ray, e);
      },
      move(ray, e) {
        if (ui?.step !== 1) {
          hideTip();
          return false;
        }
        if (view === 'eye') return inEye(ray, e, false);
        if (view) return true;
        tip.show(true);
        return manip.move(ray, e);
      },
      up(ray, e) {
        cancelled = e?.type === 'pointercancel';
        if (view === 'eye') {
          endEye();
          return true;
        }
        return view === 'scale' || manip.up(ray, e);
      },
    };
    function trial() {
      restoreLens();
      if (view) ctx.back();
      rig.reset();
      returns.clear();
      staged = eyeDrag = view = sketch = null;
      edges = [null, null];
      holes = Array(4).fill(null);
      removed = Array(4).fill(false);
      lines = [];
      sighted = docked = aligned = read = false;
      inputs.forEach((f) => {
        f.value = '';
      });
      form.hidden = true;
      bar.near(false);
      bar.undo(...steps.map((s) => s[0]));
      hideTip();
      draw();
      guide();
    }
    function reset() {
      trial();
      rows.clear();
      formula.textContent = '';
      repeatNote.hidden = true;
      ui?.relock();
      if (ui) ctx.reframe();
      guide();
    }
    const again = h(
      'button',
      {
        class: 'go ghost',
        hidden: true,
        onclick() {
          trial();
          ui.relock({ full: false });
          ui.unlock();
          ui.need('');
          repeatNote.hidden = false;
          again.hidden = true;
        },
      },
      'غيّر جهة الورود وقِس مجدداً',
    );
    function update(dt) {
      bar.update(dt);
      if (view === 'eye') {
        // 鼠标视差会改变真实遮挡关系。进入观察位后，相机严格落在水平针头截面的眼点。
        eyeTime = Math.min(1, eyeTime + dt / 0.55);
        const camera = ctx.camera,
          target = work.localToWorld(focus.clone());
        const zoom = savedZoom * (innerWidth <= 760 && camera.aspect < 1 ? 0.32 : 1);
        if (camera.zoom !== zoom) {
          camera.zoom = zoom;
          camera.updateProjectionMatrix();
        }
        camera.position.lerp(work.localToWorld(lens.clone()), eyeTime);
        const original = camera.quaternion.clone();
        camera.lookAt(target);
        camera.quaternion.slerp(original, 1 - eyeTime);
        camera.updateMatrixWorld();
      }
      for (const [obj, r] of returns) {
        r.t = Math.min(1, r.t + dt / 0.38);
        obj.position.lerpVectors(r.from, r.to, 1 - (1 - r.t) ** 2);
        if (r.t === 1) returns.delete(obj);
      }
      again.hidden = !read;
      if (ui?.step !== 1) hideTip();
    }
    reset();
    return {
      group,
      card: false,
      size: { w: 0.66, d: 0.44, h: 0.06 },
      view: { azim: 0, elev: 49, frameMargin: 1.07 },
      toggles: ['steps'],
      pointer,
      reset,
      update,
      mount(panel) {
        ui = panel;
        document.querySelector('.lbar').dataset.lesson = 'glasspins';
        ui.el.append(
          h(
            'style',
            {},
            `
          @media (max-width:1024px) {
            .lbar[data-lesson="glasspins"] { flex-wrap:wrap; gap:3px 7px; }
            .lbar[data-lesson="glasspins"] .lb-main { flex:1 0 calc(100% - 45px); }
            .lbar[data-lesson="glasspins"] .lb-steps { margin-left:auto; }
          }
        `,
          ),
        );
        bar.attach({ need: () => ui.need(''), unlock: () => ui.unlock() });
        ui.controls.append(form);
        ui.data.append(rows.el, formula, repeatNote);
        ui.controls.append(again);
        ui.notes.append(h('button', { class: 'go ghost', onclick: reset }, 'ابدأ من جديد'));
        const source = ui.el.querySelector('.answer .src');
        source.style.minHeight = '55px';
        source.style.paddingRight = '80px';
        guide();
      },
      debug: { bar, qa: buildQA() },
      dispose() {
        restoreLens();
        canvas.removeEventListener('pointerleave', hideTip);
        manip.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
    function buildQA() {
      // 描边、连线、转外圈的起点都在器材的特定位置。投影这些点，和学生走同一套拾取逻辑。
      const marker = new THREE.Mesh(new THREE.BufferGeometry());
      marker.geometry.boundingBox = new THREE.Box3(v(0, 0, 0), v(0, 0, 0));
      marker.geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
      const at = (point) => (typeof point === 'function' ? point() : point.clone());
      function gesture(name, from, to) {
        const mouse = {
          kind: to ? 'drag' : 'tap',
          get obj() {
            marker.position.copy(work.localToWorld(at(from)));
            return marker;
          },
          to: () => at(to),
        };
        return {
          name,
          mouse,
          run() {
            const fire = (method, point) => {
              const ndc = work.localToWorld(point).project(ctx.camera),
                ray = new THREE.Raycaster();
              ray.setFromCamera(ndc, ctx.camera);
              pointer[method](ray, {
                clientX: ((ndc.x + 1) * innerWidth) / 2,
                clientY: ((1 - ndc.y) * innerHeight) / 2,
              });
            };
            const first = at(from),
              end = to ? at(to) : first.clone();
            fire('down', first);
            if (to) fire('move', end.clone());
            fire('up', end);
          },
        };
      }
      const head = (i) => () => pins[i].position.clone().setY(PIN_HEIGHT);
      const paperPoint = (p) => v(p.x, 0.0001, p.z);
      const slideEye = () => {
        const p = work.localToWorld(glassPoint()).project(ctx.camera);
        p.x += (2 * (eyeX(rays()) - eye.position.x)) / (gain() * innerWidth);
        return work.worldToLocal(p.unproject(ctx.camera));
      };
      const glassPoint = () => v(rays().exit, PIN_HEIGHT, back);
      const align = (i) => () => {
        const pos = head(i)(),
          line = sightPin(holes[1], eyeAt());
        pos.x = eye.position.x - (EYE_Z - pos.z) * line.slope;
        return pos;
      };
      const join = (i, end) => () => paperPoint(segment(i)[end]);
      const center = () => v(measured().entry, 0.001, front);
      const rim = (angle) => () =>
        center().add(v(RADIUS * 0.86 * Math.sin(angle), 0, -RADIUS * 0.86 * Math.cos(angle)));
      function check(condition, message) {
        if (!condition) throw Error(message);
      }
      const reading = (name, wrong) => ({
        name,
        run() {
          check(view === 'scale', 'لم تُفتح القراءة من الأعلى');
          const m = measured(),
            a = Math.round(Math.abs(m.incident / deg)),
            b = Math.round(Math.abs(m.refracted / deg));
          inputs[0].value = String(a);
          inputs[1].value = String(wrong ? 90 - b : b);
          submit.click();
          if (wrong) check(view === 'scale' && !rows.rows.length && !bar.finished, 'سُجّلت القراءة الخاطئة');
          else
            check(
              bar.finished && rows.rows.length === 1 && formula.textContent.includes(rows.rows[0][2]),
              'لم تُسجّل القراءة أو العلاقة',
            );
        },
      });
      return [
        gesture(
          'ارسم السطح الخلفي',
          v(-half + 0.002, brick.geometry.parameters.height, front + 0.001),
          v(half, brick.geometry.parameters.height, front),
        ),
        gesture('ارسم السطح الأمامي', v(-half + 0.001, 0, back), v(half, 0, back)),
        gesture('محاولة الغرز على الزجاج', head(0), v(-0.065, PIN_HEIGHT, 0)),
        {
          name: 'تحقق من إعادة الغرز الخاطئ',
          run() {
            check(!holes[0] && pins[0].position.equals(homes[0]), 'لم يُعَد بعد الغرز الخاطئ');
          },
        },
        gesture('اغرز A', head(0), v(-0.092, PIN_HEIGHT, -0.146)),
        gesture('اغرز B', head(1), v(-0.052, PIN_HEIGHT, -0.081)),
        gesture('انظر من الجهة الأخرى', () => eye.position.clone()),
        gesture('حرّك موضع العين ليحجب B الدبوس A', glassPoint, slideEye),
        gesture('محاولة غرز C منحرفاً', head(2), () => head(2)().add(v(-0.002, 0, 0))),
        gesture('C يحجب A وB', head(2), align(2)),
        gesture('D يحجب الدبابيس الثلاثة', head(3), align(3)),
        {
          name: 'عُد إلى الورقة',
          run() {
            check(bar.has('sight'), 'الدبابيس الأربعة لم تتحاذَ بعد');
            document.querySelector('.lb-back').click();
          },
        },
        ...pins.map((_, i) =>
          gesture('أعِد ' + names[i] + ' إلى حامله', head(i), () => homes[i].clone().setY(PIN_HEIGHT)),
        ),
        gesture('انقل الزجاج إلى القاعدة الخشبية', v(0, 0, 0), v(DOCK_X, 0, 0)),
        gesture('جد O على امتداد AB', join(0, 0), join(0, 1)),
        gesture('جد \u2066O′\u2069 على امتداد DC', join(1, 0), join(1, 1)),
        gesture('صِل O و\u2066O′\u2069', join(2, 0), join(2, 1)),
        gesture('مركز المنقلة على O', () => prot.position.clone(), center),
        gesture('أدِر الحلقة الخارجية نحو الناظم', rim(0), rim(0.38)),
        gesture('انظر إلى التدريج كاملاً من الأعلى', center),
        reading('قراءة زاوية الانكسار متممتها', true),
        reading('سجّل الزاويتين', false),
        {
          name: 'افتح نص الكتاب',
          run() {
            ui.go(2);
            ui.el.querySelector('.flap-front').click();
            check(ui.el.querySelector('.flap.open'), 'الاستنتاج لم يُفتح');
          },
        },
      ];
    }
  },
};
