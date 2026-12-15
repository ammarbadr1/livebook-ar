// 人教版必修二图 5.3-2。坐标单位 m；h 是球底到承接面的垂直距离。
import * as THREE from 'three';
import { inked, paint, hull } from '../live/ink.js';
import { woodBlock, rulerMesh, textPlate, C } from './kit/props.js';
import { clamp, draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { sfx } from './kit/audio.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, table, note } from './kit/ui.js';

const R = 0.018,
  FLOOR = 0.012,
  ORIGIN = -0.23,
  G = 9.8;
// 同一把锤从静止摆下，击打速度随 sin(摆角/2) 增大；传给 A 的速率按固定比例近似。
const launchSpeed = (pull) => 3.1 * Math.sin(pull / 2);
const degrees = (pull) => Math.round((pull * 180) / Math.PI);

export default {
  id: 'projectile',
  fig: '',
  title: 'دراسة المركّبة الشاقولية للقذف الأفقي',
  stampText: 'استقصاء',
  predict: {
    q: 'من الارتفاع نفسه وفي اللحظة نفسها، تُضرب الكرة A أفقياً، وتسقط الكرة B من السكون. أيهما تتوقع أن تصل إلى الأرض أولاً؟',
    options: ['A أولاً', 'معاً', 'B أولاً'],
    answer: 1,
  },
  conclusion: {
    page: 20, rect: [217.0, 411.81, 531.07, 514.0],
    quote: 'المركّبة y لحركة الجسم حركة متسارعة بانتظام تبدأ من السكون، تسارعها g، و\u2066v<sub>y</sub> = gt\u2069.',
    why: 'نتخذ نقطة القذف مبدأً، والاتجاه الشاقولي نحو الأسفل اتجاهاً موجباً للمحور y. وبإهمال مقاومة الهواء، تكون السرعة الشاقولية الابتدائية لـ A ولـ B صفراً، والتسارع الشاقولي لكل منهما g. فالمركّبة الشاقولية للقذف الأفقي سقوط حر.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const root = new THREE.Group();
    const group = new THREE.Group();
    root.add(group);
    function block(parent, w, h, d, x, y, z, color) {
      const mesh = inked(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), paint(color)));
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    }
    const mat = block(group, 0.64, FLOOR, 0.14, -0.012, FLOOR / 2, 0, 0xd6c4a5);
    const standBase = woodBlock(0.16, 0.022, 0.15);
    standBase.position.set(-0.31, 0.011, -0.151);
    group.add(standBase);
    block(group, 0.018, 0.61, 0.018, -0.31, 0.321, -0.11, C.metal);
    const scale = rulerMesh({ length: 0.5, width: 0.025, divisions: 500, every: 10, labelEvery: 50 });
    scale.rotation.order = 'ZXY';
    scale.rotation.z = Math.PI / 2;
    scale.rotation.x = Math.PI / 2;
    scale.position.set(-0.324, FLOOR + 0.25, -0.096);
    group.add(scale);
    const assembly = new THREE.Group();
    assembly.position.x = ORIGIN;
    group.add(assembly);
    const collar = block(assembly, 0.070, 0.042, 0.062, -0.08, 0.082, -0.11, C.darkMetal);
    block(assembly, 0.11, 0.018, 0.03, -0.047, 0.082, -0.081, C.metal);
    block(assembly, 0.024, 0.018, 0.105, 0, 0.082, -0.039, C.darkMetal);
    const leaf = new THREE.Group();
    assembly.add(leaf);
    leaf.position.set(0, 0.08, 0);
    block(leaf, 0.005, 0.085, 0.039, 0, -0.0425, 0, C.metal);
    // 弹片下端推动水平滑舌。B 球坐在滑舌左端，A 球坐在固定托座右沿。
    const tongue = new THREE.Group();
    assembly.add(tongue);
    block(tongue, 0.026, 0.004, 0.018, -0.011, -R - 0.002, 0, C.metal);
    block(tongue, 0.004, R, 0.018, 0.002, -R / 2, 0, C.metal);
    // 固定托座开槽，两侧支承避开向右撤出的滑舌。
    for (const z of [-0.012, 0.012])
      block(assembly, 0.015, 0.005, 0.005, 0.0145, -Math.sqrt(R * R - 0.0095 ** 2) - 0.0025, z, C.wood);
    block(assembly, 0.015, 0.012, 0.021, 0.0145, -0.028, -0.001, C.darkMetal);
    block(assembly, 0.015, 0.012, 0.1, 0.0145, -0.028, -0.053, C.darkMetal);
    block(assembly, 0.105, 0.014, 0.017, -0.031, -R - 0.011, -0.095, C.darkMetal);
    block(assembly, 0.021, 0.13, 0.018, -0.08, 0.03, -0.095, C.metal);
    const hammer = new THREE.Group();
    assembly.add(hammer);
    hammer.position.set(-0.032, 0.195, 0);
    block(assembly, 0.012, 0.114, 0.012, -0.032, 0.139, -0.081, C.metal);
    block(assembly, 0.016, 0.014, 0.1, -0.032, 0.195, -0.041, C.metal);
    const handle = woodBlock(0.014, 0.134, 0.018);
    const head = block(hammer, 0.057, 0.026, 0.037, 0, -0.143, 0, C.darkMetal);
    head.add(handle);
    handle.position.y = 0.076;
    // 正面浅色端盖让锤头和后面的夹头容易区分。
    block(head, 0.009, 0.027, 0.038, 0.023, 0, 0, C.metal);
    const indexMark = new THREE.Group();
    indexMark.position.copy(hammer.position);
    assembly.add(indexMark);
    block(indexMark, 0.006, 0.034, 0.005, 0, -0.157, -0.022, 0xa64a35);
    block(assembly, 0.046, 0.004, 0.012, -0.081, -R, -0.083, 0xa85236);
    const balls = ['A', 'B'].map((name, i) => {
      const ball = hull(new THREE.Mesh(new THREE.SphereGeometry(R, 32, 24), paint(i ? 0x93b8c1 : 0xb98961)), 0.001);
      group.add(ball);
      const plate = textPlate(name, { w: 0.022, h: 0.018, color: '#172529', font: 'bold 380px sans-serif' });
      plate.position.z = R + 0.0002;
      ball.add(plate);
      return ball;
    });
    // 每隔相同的物理时间留一对点，只画两球已经走过的路。
    const interval = 0.025;
    const tracks = balls.map((_, i) => {
      const dot = new THREE.SphereGeometry(0.0032, 10, 8);
      const marks = Array.from({ length: 13 }, () => {
        const mesh = new THREE.Mesh(dot, paint(i ? 0x3b7682 : 0x9a5b33));
        group.add(mesh);
        return mesh;
      });
      const impact = new THREE.Mesh(new THREE.RingGeometry(0.022, 0.025, 48),
        new THREE.MeshBasicMaterial({ color: i ? 0x3b7682 : 0x9a5b33, side: THREE.DoubleSide }));
      impact.rotation.x = -Math.PI / 2;
      group.add(impact);
      return { marks, impact };
    });

    const cm = (h) => Math.round(h * 100);
    const rad = THREE.MathUtils.degToRad;
    const startX = (i) => ORIGIN + (i ? -0.024 : 0.022);
    const rows = table(['الجولة', 'الارتفاع \u2066/ cm\u2069', 'زاوية سحب المطرقة', 'ترتيب الوصول إلى الأرض']);
    const slowCaption = 'عرض بطيء بربع السرعة، والكرتان تنطلقان معاً من الارتفاع نفسه.';
    const firstGuide = 'اسحب رأس المطرقة نحو اليسار ثم أفلته، وانظر أي الكرتين تصل إلى الأرض أولاً: A الطائرة أفقياً أم B الساقطة سقوطاً حراً.';
    const trials = [];
    const reference = () => trials[trials.length - 1];
    let ui, height, phase, angle, elapsed, trial, replay, result;

    function target() {
      if (!canSet() || ui?.step !== 1) return null;
      if (bar.current === 'height' && height === reference().h) return collar;
      if (bar.current === 'speed' && height !== reference().h) return collar;
      return head;
    }
    const bar = lessonBar({ ...ctx, group, steps: [
      { id: 'drop', title: 'قارن ترتيب الوصول', todo: firstGuide, target },
      { id: 'height', title: 'غيّر الارتفاع فقط', todo: 'اسحب الملقط للأعلى وللأسفل لتغيّر الارتفاع، ثم اسحب رأس المطرقة إلى الخط الأحمر وأفلته، لتبقى قوة الضرب كما في الجولة السابقة.', target },
      { id: 'speed', title: 'غيّر قوة الضرب فقط', todo: 'أبقِ الارتفاع، واسحب أكثر من الخط الأحمر أو أقل ثم أفلت، وقارن ترتيب الوصول.', target },
    ] });
    const actions = buttons([
      { text: 'عرض بطيء للمراجعة', ghost: true, onClick: review },
      { text: 'أعِد كل شيء', ghost: true, onClick: reset },
    ]);
    const replayButton = actions.btns[0];
    const canSet = () => phase === 'ready' || phase === 'landed';
    const hint = (enabled, words) => () => ui?.step === 1 && enabled() ? words : '';
    function guide() {
      if (bar.finished) return bar.say('غيّرت الشروط مرتين، ووصلت الكرتان إلى الأرض معاً في كل مرة. يمكنك كشف استنتاج الكتاب، أو متابعة التجربة.');
      if (bar.current === 'height' && height !== reference().h)
        return bar.say('تغيّر الارتفاع. اسحب مركز رأس المطرقة إلى الخط الأحمر ثم أفلته، لتقارن بقوة الجولة السابقة.');
      if (bar.current === 'speed' && height !== reference().h)
        return bar.say('اسحب الملقط للأعلى وللأسفل، لتعود إلى ⁦' + cm(reference().h) + ' cm⁩، ثم غيّر قوة الضرب وحدها.');
      bar.say(null);
    }
    function prepare() {
      phase = 'ready';
      replayButton.hidden = true;
      assembly.position.y = FLOOR + height + R;
      balls.forEach((b, i) => b.position.set(startX(i), assembly.position.y, 0));
      tracks.forEach(({ marks, impact }) => {
        marks.forEach(m => { m.visible = false; });
        impact.visible = false;
      });
      tongue.position.x = leaf.rotation.z = hammer.rotation.z = 0;
      showReference();
    }
    function showReference() {
      indexMark.visible = !!reference();
      if (indexMark.visible) indexMark.rotation.z = -rad(reference().angle);
    }
    function reset() {
      height = 0.34;
      angle = elapsed = 0;
      trial = null;
      trials.length = 0;
      replay = false;
      result = '';
      rows.clear();
      bar.undo('drop', 'height', 'speed');
      ui?.relock();
      ui?.status('الكرتان على الحاملين عند الارتفاع نفسه.');
      prepare();
      hideTip();
      if (ui) ctx.reframe();
      guide();
    }
    function enter() {
      if (ui.step !== 1) ui.go(1);
    }
    function land() {
      phase = 'landed';
      replayButton.hidden = false;
      tracks.forEach(({ impact }, i) => {
        impact.position.set(balls[i].position.x, FLOOR + 0.0005, 0);
        impact.visible = true;
      });
      sfx.clink({ freq: 510 });
      if (!replay) {
        const samePull = trials.find(t => t.angle === angle && t.h !== height);
        const sameHeight = trials.find(t => t.h === height && t.angle !== angle);
        const repeated = trials.find(t => t.h === height && t.angle === angle);
        trial.round = trials.length + 1;
        trials.push(trial);
        rows.add([String(trial.round), String(cm(height)), angle + '°', 'معاً']);
        if (trial.round === 1) {
          result = 'طارت A على مسار منحنٍ، وسقطت B شاقولياً. ولمست الكرتان لوح الاستقبال معاً.';
          bar.done('drop');
        } else if (samePull || sameHeight) {
          const comparisons = [];
          if (samePull) {
            const observation = height > samePull.h ? 'وُضعتا أعلى، فطال زمن سقوط الكرتين كلتيهما.' : 'وُضعتا أخفض، فقصر زمن سقوط الكرتين كلتيهما.';
            comparisons.push(`بقوة الجولة ${samePull.round} نفسها، هذه المرة: ${observation}`);
            bar.done('height');
          }
          if (sameHeight) {
            const observation = angle > sameHeight.angle ? 'الضربة أقوى، فطارت A أبعد.' : 'الضربة أضعف، فطارت A أقرب.';
            comparisons.push(`بارتفاع الجولة ${sameHeight.round} نفسه، هذه المرة: ${observation}`);
            bar.done('speed');
          }
          result = comparisons.join('') + 'ما زالت الكرتان تصلان إلى الأرض معاً.';
        } else {
          result = repeated ? `بارتفاع الجولة ${repeated.round} وقوتها نفسيهما، ما زالت الكرتان تصلان إلى الأرض معاً.` : 'وصلت الكرتان إلى الأرض معاً. لكن الارتفاع والقوة تغيّرا معاً، فلا يمكن مقارنة أحد الشرطين وحده.';
        }
      }
      showReference();
      ui.status(result);
      guide();
    }
    function positionAt(obj, i, t) {
      obj.position.set(startX(i) + (i ? 0 : trial.v * t),
        FLOOR + R + Math.max(0, trial.h - G * t * t / 2), 0);
    }
    function fly() {
      phase = 'flight';
      replayButton.hidden = true;
      elapsed = 0;
      hammer.rotation.z = 0;
      balls.forEach((ball, i) => {
        positionAt(ball, i, 0);
        tracks[i].impact.visible = false;
        tracks[i].marks.forEach((m, j) => {
          positionAt(m, i, j * interval);
          m.visible = false;
        });
      });
      indexMark.visible = false;
      ui.status(slowCaption);
      bar.say('انظر إلى المسار الذي قطعته كل كرة، ثم إلى لحظة لمسهما اللوح.');
      sfx.clink({ freq: 1100 });
    }
    const landed = () => phase === 'landed';
    function review() {
      enter();
      replay = true;
      fly();
    }
    const drags = [
      {
        obj: head, plane: 'xy', keepOffset: true, enabled: canSet,
        hint: hint(canSet, 'اسحب نحو اليسار: اسحب رأس المطرقة'),
        onStart() { enter(); },
        onDrag(p) {
          if (phase === 'landed') prepare();
          const dx = ORIGIN + hammer.position.x - p.x;
          const dy = assembly.position.y + hammer.position.y - p.y;
          const pull = clamp(Math.atan2(dx, Math.max(0.001, dy)), 0, rad(62));
          const ref = reference();
          const aligned = ref && pull >= rad(16) && Math.abs(degrees(pull) - ref.angle) <= 3;
          angle = aligned ? ref.angle : degrees(pull);
          hammer.rotation.z = aligned ? -rad(angle) : -pull;
          ui.status(aligned ? 'رأس المطرقة مصوّب نحو الخط الأحمر، فتكون القوة نفسها عند الإفلات.' : 'سُحب رأس المطرقة نحو ⁦' + angle + '°\u2069.');
        },
        onEnd(moved) {
          if (!moved && phase === 'landed') { guide(); return; }
          if (!moved || -hammer.rotation.z < rad(16)) {
            angle = -hammer.rotation.z * 180 / Math.PI;
            elapsed = 0;
            phase = 'returning';
            ui.status('لم يُسحب رأس المطرقة إلى موضع يستطيع فيه تحريك الصفيحة النابضية، فبقيت الكرتان على الحاملين.');
            return;
          }
          trial = { h: height, angle, end: Math.sqrt(2 * height / G), v: launchSpeed(rad(angle)) };
          phase = 'strike';
          elapsed = 0;
          replay = false;
          indexMark.visible = false;
        },
      },
      {
        obj: collar, plane: 'xy', offset: -0.11, keepOffset: true, enabled: canSet,
        hint: hint(canSet, 'اسحب للأعلى وللأسفل: اضبط ارتفاع الإفلات'),
        onStart: enter,
        onDrag(p) {
          height = Math.round(clamp(p.y - 0.082 - FLOOR - R, 0.22, 0.44) * 100) / 100;
          prepare();
          ui.status('بعد أسفل الكرتين عن لوح الاستقبال ⁦' + cm(height) + ' cm\u2069.');
          guide();
        },
      },
    ];
    const tip = ctx.tag('', 'pill');
    const hideTip = () => tip.loc(group, 0, -9, 0);
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    const pointer = draggable(group, drags, { tip,
      taps: [{ obj: mat, enabled: landed, hint: hint(landed, 'انقر: اعرض هذه الجولة ببطء'), onTap: review }],
    });
    reset();

    // 两种运行方式共用鼠标的落点，角度按锤头绕轴的圆弧计算。
    const pullTo = (a) => () => new THREE.Vector3(ORIGIN + hammer.position.x - 0.143 * Math.sin(rad(a)),
      assembly.position.y + hammer.position.y - 0.143 * Math.cos(rad(a)), 0);
    const check = (ok, message) => { if (!ok) throw new Error(message); };
    return {
      group: root, pointer, reset, toggles: ['steps'],
      size: { w: 0.86, d: 0.43, h: 0.69 },
      view: {
        elev: 14, azim: 0, lookY: 0.5,
        // 夹头升到 44 cm 时，锤轴会高过立柱；窄屏还要给上下操作栏留位置。
        get frameMargin() { return innerWidth <= 760 ? 1.24 : 1.15; },
      },
      mount(panel) {
        ui = panel;
        bar.attach({ need() {}, unlock() { ui.unlock(); ui.need(''); } });
        ui.status('الكرتان على الحاملين عند الارتفاع نفسه.');
        ui.controls.append(actions.el);
        const source = ui.el.querySelector('.answer .src');
        Object.assign(source.style, { minHeight: '62px', paddingRight: '82px' });
        ui.data.previousElementSibling.textContent = 'سجل الرصد';
        ui.data.append(rows.el, note('في كل فترة زمنية متساوية تُترك نقطة لكل كرة، تبيّن موضعهما عندئذ (توضيحي).'));
      },
      update(dt) {
        tip.show(ui?.step === 1);
        const delta = dt * bar.update(dt);
        if (phase === 'returning') {
          elapsed += delta;
          hammer.rotation.z = -rad(angle) * (1 - clamp(elapsed / 0.35, 0, 1)) ** 2;
          if (elapsed >= 0.35) phase = 'ready';
        } else if (phase === 'strike') {
          elapsed += delta;
          hammer.rotation.z = -rad(angle) * (1 - clamp(elapsed / 0.18, 0, 1) ** 2);
          if (elapsed >= 0.18) fly();
        } else if (phase === 'flight') {
          elapsed = Math.min(trial.end, elapsed + delta / 4);
          balls.forEach((ball, i) => {
            positionAt(ball, i, elapsed);
            tracks[i].marks.forEach((m, j) => { m.visible = j * interval <= elapsed; });
          });
          // 滑舌与 A 同向起动，速度不超过球速；等 B 完全落过托座再复位。
          tongue.position.x = Math.min(0.022, trial.v * elapsed) * clamp((0.18 - elapsed) / 0.055, 0, 1);
          leaf.rotation.z = Math.asin(tongue.position.x / 0.08);
          if (elapsed === trial.end) land();
        }
      },
      dispose() {
        canvas.removeEventListener('pointerleave', hideTip);
        pointer.dispose();
        bar.dispose();
      },
      debug: { bar, get state() { return { phase, height, angle, elapsed, result, records: rows.rows }; },
        qa: qaFlow(pointer, [
          { name: 'سحب خفيف لم يحرّك الصفيحة النابضية', drag: head, to: pullTo(4) },
          { name: 'الكرتان ما زالتا على الحاملين', run() { check(phase === 'ready' && !rows.rows.length, 'السحب الخفيف أطلق الكرتين'); } },
          { name: 'الضربة الأولى', drag: head, to: pullTo(34), wait: 2 },
          { name: 'تلمسان اللوح في اللحظة نفسها', run() {
            check(bar.current === 'height' && tracks.every(t => t.impact.visible) &&
              balls.every(b => Math.abs(b.position.y - FLOOR - R) < 1e-6), 'خطأ في الوصول الأول');
          } },
          { name: 'راجع الضربة نفسها', tap: mat, wait: 2 },
          { name: 'غيّر ارتفاع الإفلات', drag: collar, to: new THREE.Vector3(-0.31, FLOOR + R + 0.42 + 0.082, -0.11) },
          { name: 'اضرب مرة أخرى بالقوة الأصلية', drag: head, to: pullTo(34), wait: 2 },
          { name: 'تحقق من مقارنة الارتفاع', run() {
            check(bar.current === 'speed' && rows.rows.length === 2 && trial.h === 0.42 &&
              trial.angle === trials[0].angle && trial.end > trials[0].end, 'خطأ في مقارنة الارتفاع أو عدّ المراجعة');
          } },
          { name: 'زد القوة عند الارتفاع نفسه', drag: head, to: pullTo(56), wait: 2 },
          { name: 'تحقق من مقارنة القوة والاستنتاج', run() {
            check(bar.finished && rows.rows.length === 3 && trial.end === trials[1].end &&
              trial.v > trials[1].v && !ui.el.querySelector('.flap').classList.contains('locked'), 'خطأ في مقارنة القوة أو الاستنتاج');
          } },
          { name: 'أعِد وبدّل ترتيب المقارنتين', run: reset },
          { name: 'سجّل الارتفاع والقوة الأصليين', drag: head, to: pullTo(34), wait: 2 },
          { name: 'غيّر القوة وحدها أولاً', drag: head, to: pullTo(56), wait: 2 },
          { name: 'تحقق من مقارنة القوة المكتملة أولاً', run() {
            check(bar.has('speed') && bar.current === 'height' && result.includes('بارتفاع الجولة 1 نفسه') &&
              ui.el.querySelector('.flap').classList.contains('locked'), 'خطأ في التقدم عند تغيير القوة أولاً');
          } },
          { name: 'ثم غيّر الارتفاع', drag: collar, to: new THREE.Vector3(-0.31, FLOOR + R + 0.42 + 0.082, -0.11) },
          { name: 'اضرب بقوة الجولة الثانية', drag: head, to: pullTo(56), wait: 2 },
          { name: 'تحقق من مقارنة الارتفاع في الجولتين الثانية والثالثة', run() {
            check(bar.finished && rows.rows.length === 3 && result.includes('بقوة الجولة 2 نفسها') &&
              !ui.el.querySelector('.flap').classList.contains('locked'), 'لم يُفتح الاستنتاج بعد تبديل الترتيب');
          } },
        ]),
      },
    };
  },
};
