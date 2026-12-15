// 必修第二册第 12 页，图 5.3-3。长度用 m，纸上原点是水平槽口处的球心。
import * as THREE from 'three';
import { projectilePaperRig, EXIT_X, EXIT_Y, RAMP_LENGTH, BALL_R, PAPER_Z, PAPER_H, PAPER_W, PAPER_LEFT, PAPER_TOP, rampY } from './kit/projectilePaperRig.js';
import { printAtDrop, rollingExitSpeed, tracedX, TIME_STEP, fallDistance } from './kit/projectileTrack.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { qaFlow } from './kit/chemlesson.js';
import { buttons, table, note, h } from './kit/ui.js';

const levels = [1, 2, 3].map(n => fallDistance(n * TIME_STEP));
const bottom = 0.203;
const ballZ = PAPER_Z + BALL_R + 0.00035;
const vec = (x, y, z) => new THREE.Vector3(x, y, z);
const cm = (m, places = 1) => (m * 100).toFixed(places);
const last = a => a[a.length - 1];
const steps = [
  ['origin', 'حدّد المبدأ وافرد الورق', 'انقر على مركز الكرة عند فوهة المجرى، لتحدد نقطة البداية المشتركة لقياس الانتقال الأفقي وفرق السقوط.'],
  ['print', 'غيّر الارتفاع وخذ النقاط', 'اسحب الكرة الفولاذية إلى أعلى المجرى المائل، وأفلتها لتتدحرج من السكون.'],
  ['curve', 'ارسم المسار على امتداد الآثار', 'اسحب المقبض الخشبي نحو الأعلى، وارفع ورق الكربون، وانظر أي النقاط بقيت على الورقة البيضاء.'],
  ['equal', 'قارن الانتقالات في أزمنة متساوية', 'صوّب نحو فروق السقوط في ثلاث لحظات متساوية الفواصل، واقرأ الموضع الأفقي لكل منها.'],
];

export default {
  id: 'projectilepaper', fig: '', title: 'دراسة المركّبة الأفقية للقذف الأفقي بنقاط السقوط', stampText: 'استقصاء',
  predict: {
    q: 'بعد أن تغادر الكرة الفولاذية فوهة المجرى الأفقية، كيف تتغير المسافة التي تتقدمها في كل فترة زمنية متساوية؟',
    options: ['متساوية في كل فترة', 'تزداد في كل فترة', 'تنقص في كل فترة'], answer: 0,
  },
  conclusion: {
    page: 20, rect: [217.0, 306.81, 531.02, 413.0],
    quote: 'نعرف من المناقشة السابقة أن المركّبة x لحركة الجسم المقذوف أفقياً حركة مستقيمة منتظمة، \u2066v<sub>x</sub> = v<sub>0</sub>\u2069. ومن علاقة الانتقال بالزمن في الحركة المستقيمة المنتظمة، تكون علاقة الانتقال الأفقي لهذا الجسم بالزمن: \u2066x = v<sub>0</sub>t\u2069 (1)',
    why: 'عند الإفلات من السكون من الموضع نفسه، تغادر الكرة الفولاذية المجرى في كل مرة بالسرعة نفسها. وبحسب نموذج القذف الأفقي في الكتاب، تكون الانتقالات الأفقية في الأزمنة المتساوية متساوية.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const rig = projectilePaperRig();
    const { group, ball, paper, tab, knob, pencil, grip, ruleBar } = rig;
    const root = new THREE.Group().add(group);
    let ui, aim, origin, release, drop, carbon, reader, shot, view, traced, returning;
    let ballHome, carbonHome, penDown, writing;
    const marks = [], trace = [], readings = [];
    const valid = () => marks.filter(m => m.valid);
    function sortedDrops() {
      const ds = [];
      for (const d of valid().map(m => m.drop).sort((a, b) => a - b))
        if (!ds.length || d - last(ds) > 0.003) ds.push(d);
      return ds;
    }
    function nextDrop() {
      const ds = sortedDrops();
      if (!ds.length) return drop;
      if (ds[0] > 0.018) return levels[0];
      if (last(ds) < levels[2] + 0.001) return 0.116;
      const bounds = [0, ...ds];
      let index = 1;
      for (let i = 2; i < bounds.length; i++)
        if (bounds[i] - bounds[i - 1] > bounds[index] - bounds[index - 1]) index = i;
      if (ds.length >= 5 && bounds[index] - bounds[index - 1] <= 0.045) return null;
      return (bounds[index] + bounds[index - 1]) / 2;
    }
    const parked = () => drop >= bottom - 0.002;
    const canDraw = () => bar.has('print') && carbon === 0 && parked() && view && !traced;
    const bar = lessonBar({ ...ctx, group, back: leave, steps: steps.map(([id, title, todo]) => ({ id, title, todo, target: () => aim })) });
    const rows = table(['t / s', 'y النظري \u2066/ cm\u2069', 'x / cm', 'Δx لهذا الجزء \u2066/ cm\u2069']);
    const status = s => ui?.status(s);
    const field = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'الموضع الأفقي \u2066(cm)\u2069', style: 'width:5em;font:inherit' });
    const form = h('form', { hidden: true, onsubmit(e) { e.preventDefault(); read(); } },
      h('label', {}, 'الموضع الأفقي x ', field, ' cm '), h('button', { class: 'go', type: 'submit' }, 'سجّل'));
    const work = note('');
    const actions = buttons([
      { text: 'احتفظ بالآثار، وارسم وقِس من جديد', ghost: true, onClick: remeasure },
      { text: 'ابدأ من جديد', ghost: true, onClick: reset },
    ]);
    function guide(text, target) {
      aim = target || null;
      bar.say(text);
    }
    function refresh() {
      rig.ink(origin, marks, trace, readings);
      rig.setReader(reader, traced && !bar.finished);
      pencil.visible = !!canDraw();
      form.hidden = !(view && traced && !bar.finished);
      actions.btns[0].hidden = !bar.finished;
      if (bar.finished) return guide('قارن قيم Δx الثلاث في الجدول، واكشف الاستنتاج وقارنه بالكتاب.');
      if (!origin) return guide(steps[0][2], ball);
      if (shot) return guide('انظر إلى الكرة الفولاذية تطير من فوهة المجرى الأفقية، وتسقط على اللوح المائل.');
      if (!bar.has('print')) {
        if (carbon !== 1) return guide('اسحب المقبض الخشبي على اليمين نحو الأسفل، ليغطي ورق الكربون الحافة السفلى للورقة البيضاء، فيترك الاصطدام أثراً.', tab);
        if (release === null) return guide(steps[1][2], ball);
        if (valid().some(m => Math.abs(m.drop - drop) < 0.003))
          return guide('اسحب الزر الدائري على اليمين للأعلى وللأسفل، لتنقل اللوح إلى نحو ⁦' + cm(nextDrop()) + ' cm⁩ تحت O، ثم أفلت الكرة من العلامة الأصلية.', knob);
        return guide('اسحب الكرة الفولاذية عائداً إلى العلامة النحاسية على المجرى المائل، فيجب أن تكون نقطة البداية واحدة في كل إفلات.', ball);
      }
      if (carbon !== 0) return guide(steps[2][2], tab);
      if (!parked()) return guide('اخفض الزر الدائري على اليمين إلى أسفله، ليبتعد اللوح والكرة عن الجزء المراد رسمه من الورقة.', knob);
      if (!view) return guide('انقر على الورقة البيضاء، وانظر إليها مباشرة لترى الآثار والتدريج بوضوح.', paper);
      if (!traced) return guide('ارسم من O منحنياً أملس يمر بالنقاط السوداء نحو اليمين والأسفل.' + (marks.some(m => !m.valid) ? 'تجاوز النقاط الموسومة بـ ×.' : ''), grip);
      const i = readings.length;
      const aligned = Math.abs(reader - levels[i]) <= 0.0009;
      return aligned ? guide('الحافة العليا للمسطرة الأفقية مصوّبة نحو فرق السقوط، فاقرأ التدريجة الأفقية لنقطة تقاطع المنحني مع حافة المسطرة، حتى \u20660.1 cm\u2069.')
        : guide('من O بعد سقوط ⁦' + ((i + 1) * TIME_STEP).toFixed(2) + ' s⁩، فرق السقوط النظري نحو ⁦' + cm(levels[i], 2) + ' cm⁩. انقل الحافة العليا للمسطرة الأفقية إلى هذا الارتفاع.', ruleBar);
    }
    function leave() {
      view = false; ctx.back(); bar.near(false); refresh();
    }
    function near() {
      view = true; bar.near(true);
      // 正对纸面读尺时，以整套装置居中，给左侧高槽和下方底座留出空间。
      // 竖屏右侧有工具按钮，下方有步骤栏，可用画面的中心略偏左上。
      if (ctx.camera.aspect < 1) ctx.look([0.004, 0.102, PAPER_Z], [0, 0, 1], 0.71, leave);
      else ctx.look([-0.018, 0.14, PAPER_Z], [0, 0, 1], 0.68, leave);
      refresh();
    }
    function markOrigin() {
      origin = true; status('O عند مركز الكرة لحظة مغادرتها المجرى، ونقيس x نحو اليمين، وy نحو الأسفل.'); refresh();
    }
    function launch(x) {
      const height = rampY(x) - EXIT_Y;
      if (release === null && carbon === 1) {
        release = x;
        rig.releaseMark.position.set(x, rampY(x) - BALL_R - 0.0015, ballZ);
        rig.releaseMark.visible = true;
      }
      const points = [{ x, y: rampY(x), t: 0 }];
      for (let i = 1; i <= 64; i++) {
        const u = x + (EXIT_X - x) * i / 64, y = rampY(u), prev = last(points);
        const speeds = rollingExitSpeed(rampY(x) - prev.y) + rollingExitSpeed(rampY(x) - y);
        points.push({ x: u, y, t: prev.t + 2 * Math.hypot(u - prev.x, y - prev.y) / speeds });
      }
      shot = { points, t: 0, speed: rollingExitSpeed(height), hit: printAtDrop(height, drop),
        valid: release !== null && Math.abs(release - x) < 0.0025, printed: false };
      refresh();
    }
    function print(s) {
      s.printed = true;
      if (carbon !== 1) return status('اصطدمت الكرة الفولاذية باللوح، ولم تترك هذه المرة أثراً جديداً.');
      marks.push({ ...s.hit, valid: s.valid });
      rig.press(marks);
      if (!s.valid) status('تغيّر ارتفاع الإفلات هذه المرة، فتغيّرت سرعة المغادرة أيضاً. وعلى الورقة وُسم أثر هذه المرة بـ ×.');
      else {
        const count = sortedDrops().length;
        status('ضغطت الكرة الفولاذية ورق الكربون، فتركت حتى الآن آثاراً لموضع الإفلات نفسه عند ' + count + ' ارتفاعات مختلفة.');
        if (nextDrop() === null) bar.done('print');
      }
      rig.ink(origin, marks, trace, readings);
    }
    function updateShot(dt) {
      const s = shot;
      s.t += dt;
      const fly = s.t - last(s.points).t;
      if (fly < 0) {
        const i = s.points.findIndex(p => p.t >= s.t), a = s.points[Math.max(0, i - 1)], b = s.points[i];
        const f = (s.t - a.t) / (b.t - a.t || 1);
        rig.placeBall(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f);
      } else if (fly < s.hit.t) rig.placeBall(EXIT_X + s.speed * fly, EXIT_Y - fallDistance(fly));
      else {
        if (!s.printed) print(s);
        const t = Math.min(fly - s.hit.t, 0.08);
        rig.placeBall(Math.min(PAPER_LEFT + PAPER_W - 0.02, EXIT_X + s.hit.x + s.speed * t * (1 - t / 0.16)), EXIT_Y - drop);
        if (fly - s.hit.t >= 0.32) { shot = null; refresh(); }
      }
    }
    const penAt = p => pencil.position.set(EXIT_X + p.x, EXIT_Y - p.drop, PAPER_Z + 0.0005);
    function draw(p) {
      const q = { x: p.x - EXIT_X, drop: EXIT_Y - p.y };
      if (q.x < -0.003 || q.drop < -0.003 || p.x > PAPER_LEFT + PAPER_W || p.y < PAPER_TOP - PAPER_H) return;
      const prev = last(trace);
      if (!prev || Math.hypot(q.x - prev.x, q.drop - prev.drop) > 0.0005) {
        trace.push(q); penAt(q); rig.ink(origin, marks, trace, readings);
      }
    }
    function checkLine() {
      const dots = valid().sort((a, b) => a.drop - b.drop);
      // 以实际落点检查笔迹，也检查相邻点之间的偏离。
      const path = [{ x: 0, drop: 0 }, ...dots];
      const off = trace.find((q, i) => {
        const x = tracedX(path, q.drop);
        return (i && (q.x < trace[i - 1].x - 0.002 || q.drop < trace[i - 1].drop - 0.002)) ||
          (x !== null && Math.abs(q.x - x) > 0.016) || q.drop > last(dots).drop + 0.007;
      });
      if (off) {
        status('الخط عند فرق السقوط نحو ⁦' + cm(off.drop) + ' cm⁩ ارتدّ أو ابتعد عن الأثر. ارسم من O من جديد.'); return;
      }
      const missed = dots.find(m => !trace.some(p => Math.hypot(p.x - m.x, p.drop - m.drop) < 0.005));
      if (missed) {
        status('الرسم لم يمر بعد بالنقطة السوداء عند فرق السقوط نحو ⁦' + cm(missed.drop) + ' cm⁩.' +
          (last(trace).drop > missed.drop ? 'ارسم من O من جديد.' : 'تابع الرسم من نهاية الخط.')); return;
      }
      if (levels.some(d => tracedX(trace, d) === null)) {
        status('الخط لم يكتمل بعد، فتابع الرسم من نهايته. ويمكنك إعادة الرسم بالبدء من O.'); return;
      }
      // 按学生实际笔迹的弧长取样，再用样条柔化折角。读数和画线使用同一条曲线。
      const knots = [vec(trace[0].x, trace[0].drop, 0)];
      let travel = 0;
      for (let i = 1; i < trace.length; i++) {
        travel += Math.hypot(trace[i].x - trace[i - 1].x, trace[i].drop - trace[i - 1].drop);
        if (travel >= 0.006 || i === trace.length - 1) {
          knots.push(vec(trace[i].x, trace[i].drop, 0));
          travel = 0;
        }
      }
      const curve = new THREE.CatmullRomCurve3(knots);
      const smooth = curve.getPoints(knots.length * 5).map(v => ({ x: v.x, drop: v.y }));
      trace.splice(0, trace.length, ...smooth);
      traced = true; bar.done('curve');
      status('اتصلت النقاط السوداء فشكّلت مسار الكرة الفولاذية. والاتجاه الشاقولي سقوط حر، فاستعمل \u2066y = gt²/2\u2069 لتجد المواضع في اللحظات المتساوية الفواصل.');
      refresh();
    }
    function read() {
      if (form.hidden) return;
      const i = readings.length, d = levels[i];
      if (Math.abs(reader - d) > 0.0009) return status('ارتفاع المسطرة الأفقية غير صحيح بعد، فانظر أولاً إلى تدريج فرق السقوط على اليسار.');
      const raw = field.value.trim(), val = Number(raw), x = tracedX(trace, reader);
      if (!/^\d+(\.\d)?$/.test(raw)) return status('اكتب الموضع الأفقي بالسنتيمتر، حتى رقم واحد بعد الفاصلة.');
      if (x === null) return status('حافة المسطرة لم تتقاطع بعد مع الخط المرسوم.');
      if (Math.abs(val - x * 100) > 0.11) return status('القراءة الأفقية ' + (val > x * 100 ? 'أكبر من الصحيح' : 'أصغر من الصحيح') + '؛ انظر من صفر المسطرة الأفقية إلى نقطة التقاطع مع المنحني، وكل قسم صغير ⁦0.1 cm⁩.');
      const prev = i ? last(readings).x : 0, r = { x: val / 100, drop: reader };
      readings.push(r); field.value = '';
      const delta = cm(r.x - prev);
      rows.add([((i + 1) * TIME_STEP).toFixed(2), cm(d, 2), val.toFixed(1), delta]);
      work.textContent = 'Δx = ' + val.toFixed(1) + ' − ' + cm(prev) + ' = ' + delta + ' cm';
      status('استغرق هذا الجزء \u20660.05 s\u2069، وتقدمت الكرة الفولاذية نحو ⁦' + delta + ' cm\u2069.');
      if (readings.length === 3) {
        const segments = readings.map((p, j) => p.x - (j ? readings[j - 1].x : 0));
        bar.done('equal');
        status('كل جزء يستغرق \u20660.05 s\u2069، والفرق بين أطول انتقال أفقي وأقصره ⁦' + cm(Math.max(...segments) - Math.min(...segments)) +
          ' cm⁩. وإذا أردت إعادة القياس، فراجع الخط المرسوم وارتفاع المسطرة وقراءة نقطة التقاطع.');
      }
      refresh();
    }
    function remeasure() {
      readings.length = 0; trace.length = 0;
      trace.push({ x: 0, drop: 0 }); penAt(trace[0]);
      traced = false; reader = 0; rows.clear(); work.textContent = field.value = '';
      bar.undo('curve', 'equal'); ui.relock({ full: false });
      status('حُفظت الآثار، فارسم الخط من جديد من O على امتداد النقاط السوداء.'); near();
    }
    const handleDrag = {
      obj: tab, anchor: rig.handle, keepOffset: true, plane: 'xy', offset: 0.0065,
      enabled: () => origin && !shot && !traced && !returning && !(bar.has('print') && carbon === 0),
      hint: () => carbon >= 0.5 ? 'اسحب نحو الأعلى: ارفع ورق الكربون' : 'اسحب نحو الأسفل: افرد ورق الكربون',
      onStart() { carbonHome = carbon; },
      onDrag(p) { carbon = clamp((PAPER_TOP - p.y) / PAPER_H, 0, 1); rig.setCarbon(carbon); },
      onEnd(moved) {
        if (!moved) return;
        if (carbon > 0.965 || carbon < 0.035) {
          carbon = carbon > 0.5 ? 1 : 0; rig.setCarbon(carbon);
          if (carbon === 1) bar.done('origin');
          status(carbon ? 'غطّى ورق الكربون الورقة البيضاء، فعندما تصطدم الكرة باللوح تترك أثراً.' : 'رُفع ورق الكربون، وبقي على الورقة البيضاء ' + marks.length + ' أثراً.');
        } else { returning = { sheet: true, from: carbon, to: carbonHome, t: 0 }; status('شريط التثبيت لم يصل إلى حافة الورقة، فعاد ورق الكربون إلى موضعه.'); }
        refresh();
      },
    };
    const ballDrag = {
      obj: ball, keepOffset: true, plane: 'xy', offset: ballZ,
      enabled: () => !shot && !returning && !bar.has('print'),
      hint: () => origin ? 'اسحب إلى المجرى: أفلت الكرة' : 'انقر على مركز الكرة: حدّد المبدأ',
      onStart() { ballHome = ball.position.clone(); },
      onTap() { if (!origin) markOrigin(); },
      onDrag(p) {
        if (!origin) return;
        const x = clamp(p.x, EXIT_X - RAMP_LENGTH, PAPER_LEFT + PAPER_W - BALL_R);
        // 只在球靠近槽面时贴合，悬在斜槽上方松手会归位。
        const y = x <= EXIT_X && Math.abs(p.y - rampY(x)) < 0.012 ? rampY(x) : clamp(p.y, 0.015, EXIT_Y + 0.085);
        rig.placeBall(x, y);
      },
      onEnd(moved) {
        if (!moved || !origin) return;
        const { x, y } = ball.position;
        if (x >= EXIT_X || Math.abs(y - rampY(x)) > 0.001 || rampY(x) - EXIT_Y < 0.009) {
          returning = { from: ball.position.clone(), to: ballHome, t: 0 };
          status('الكرة الفولاذية ليست في أعلى المجرى المائل، فستعود إلى موضعها.'); return;
        }
        const start = release !== null && Math.abs(x - release) < 0.0025 ? release : x;
        launch(start);
      },
    };
    const knobDrag = {
      obj: knob, keepOffset: true, plane: 'xy', offset: 0.045,
      enabled: () => origin && !shot && !returning && !traced && !(bar.has('print') && parked()),
      hint: 'اسحب للأعلى وللأسفل: اضبط ارتفاع اللوح',
      onDrag(p) {
        // 挡板最下方留作收纳位，描线时能让出最深的实测点。
        drop = clamp(EXIT_Y - p.y, 0.008, bar.has('print') ? bottom : bottom - 0.02);
        rig.setDrop(drop);
        if (ball.position.x > EXIT_X) rig.placeBall(ball.position.x, EXIT_Y - drop);
      }, onEnd(moved) { if (moved) refresh(); },
    };
    const ruleDrag = {
      obj: ruleBar, keepOffset: true, plane: 'xy', offset: PAPER_Z + 0.0018,
      enabled: () => view && traced && !bar.finished, hint: 'اسحب للأعلى وللأسفل: صوّب نحو فرق السقوط',
      onDrag(p) { reader = clamp(EXIT_Y - p.y - ruleBar.geometry.parameters.height / 2, 0, bottom - 0.014); rig.setReader(reader, true); },
      onEnd(moved) {
        if (!moved) return;
        const target = levels[readings.length];
        if (Math.abs(reader - target) <= 0.0009) reader = target;
        refresh();
      },
    };
    const penDrag = {
      obj: grip, anchor: pencil, keepOffset: true, plane: 'xy', offset: PAPER_Z + 0.0005,
      enabled: canDraw, hint: 'اسحب القلم: ارسم على امتداد الآثار',
      onDrag: draw, onEnd(moved) { if (moved) checkLine(); },
    };
    const paperDrag = {
      obj: paper, plane: 'xy', offset: PAPER_Z,
      enabled: () => !shot && !returning && carbon === 0 && (!origin || (bar.has('print') && parked() && (!view || !traced))),
      hint: () => !origin ? 'انقر على مركز الكرة: حدّد المبدأ' : view ? 'اضغط واسحب: ارسم على امتداد الآثار' : 'انقر: انظر إلى الورقة مباشرة',
      onStart(p) {
        penDown = p; writing = false;
        if (!p || !canDraw()) return;
        const nearOrigin = Math.hypot(p.x - EXIT_X, p.y - EXIT_Y) <= 0.006;
        if (nearOrigin) { trace.length = 0; trace.push({ x: 0, drop: 0 }); penAt(trace[0]); }
        const end = last(trace);
        writing = !!end && Math.hypot(p.x - EXIT_X - end.x, EXIT_Y - p.y - end.drop) < 0.008;
      },
      onDrag(p) { if (writing) draw(p); },
      onEnd(moved) { if (writing && moved) checkLine(); else if (canDraw() && moved) status('ابدأ الرسم من O أو من نهاية الخط، لتصل هذه النقاط في مسار واحد.'); writing = false; },
      onTap() {
        if (!origin) {
          if (penDown && Math.hypot(penDown.x - EXIT_X, penDown.y - EXIT_Y) < BALL_R) markOrigin();
          else status('لا يوجد هنا مركز الكرة لحظة مغادرة المجرى، فلم يُحدَّد المبدأ بعد.');
        } else if (!view) near();
      },
    };
    const tip = ctx.tag('', 'pill');
    const manip = draggable(group, [handleDrag, knobDrag, ballDrag, ruleDrag, penDrag, paperDrag], { tip });
    const hideTip = () => tip.loc(group, 0, -9, 0);
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    function reset() {
      if (view) ctx.back();
      view = origin = traced = writing = false; shot = release = returning = null;
      drop = 0.014; carbon = reader = 0; marks.length = readings.length = trace.length = 0;
      trace.push({ x: 0, drop: 0 });
      rig.releaseMark.visible = false; rig.press([]); rig.placeBall(EXIT_X, EXIT_Y);
      rig.setDrop(drop); rig.setCarbon(0); penAt(trace[0]);
      rows.clear(); work.textContent = field.value = ''; bar.near(false);
      bar.undo(...steps.map(s => s[0])); ui?.relock(); hideTip(); refresh();
      status('نهاية المجرى المائل أفقية، واللوح مائل نحو جهة اللوح الخلفي.');
    }
    reset();
    const location = (obj) => group.worldToLocal(obj.getWorldPosition(new THREE.Vector3()));
    const startX = EXIT_X - 0.12;
    const put = x => vec(x, rampY(x), ballZ);
    const tray = d => ({ name: 'اضبط اللوح على ' + cm(d), drag: knob, to: () => location(knob).setY(EXIT_Y - d) });
    const roll = (x = startX) => ({ name: x === startX ? 'أفلت من الموضع نفسه' : 'جرّب الإفلات من موضع آخر', drag: ball, to: put(x), wait: 4 });
    const sheet = cover => ({ name: cover ? 'افرد ورق الكربون' : 'ارفع الورق وانظر إلى الآثار', drag: tab, to: () => rig.handle.position.clone().setY(PAPER_TOP - (cover ? PAPER_H : 0)) });
    const drawTo = (name, point) => ({ name, drag: grip, to: () => { const p = point(); return vec(EXIT_X + p.x, EXIT_Y - p.drop, pencil.position.z); } });
    const submit = wrong => ({ name: wrong ? 'قراءة خاطئة للموضع الأفقي' : 'سجّل الموضع الأفقي', run() {
      field.value = wrong ? '20.0' : cm(tracedX(trace, reader)); form.querySelector('button').click();
    } });
    const qa = [
      { name: 'نقطة خارج مركز الكرة', tap: paper }, { name: 'حدّد المبدأ عند مركز الكرة', tap: ball }, sheet(true), roll(),
      tray(0.033), roll(startX + 0.025), roll(), tray(0.052), roll(), tray(0.082), roll(), tray(0.116), roll(),
      sheet(false), tray(bottom), { name: 'انظر إلى الآثار مباشرة', tap: paper },
      drawTo('ابدأ الرسم أفقياً من المبدأ', () => ({ x: valid()[0].x / 2, drop: valid()[0].drop / 4 })),
      ...[0, 1, 2, 3, 4].map(i => drawTo('ارسم حتى النقطة السوداء رقم ' + (i + 1) + '', () => valid()[i])),
      ...levels.flatMap((d, i) => [{ name: 'صوّب نحو فرق السقوط رقم ' + (i + 1) + '', drag: ruleBar, to: () => ruleBar.position.clone().setY(EXIT_Y - d - ruleBar.geometry.parameters.height / 2) },
        ...(i === 0 ? [submit(true)] : []), submit(false)]),
      { name: 'اكشف النص', run() {
        if (!bar.finished || readings.length !== 3) throw Error('لم تُسجَّل الانتقالات الأفقية الثلاثة كاملة');
        ui.go(2); ui.el.querySelector('.flap-front').click();
      } },
    ];
    return {
      group: root, size: { w: 0.43, h: 0.31, d: 0.115 }, view: { azim: 4, elev: 17, frameMargin: 1.08 },
      toggles: ['steps'], reset, debug: { bar, qa: qaFlow(manip, qa) },
      pointer: {
        items: () => manip.items().filter(d => d.enabled()),
        down(ray, event) { if (ui?.step === 2) return false; const held = manip.down(ray, event); if (held && ui?.step === 0) ui.go(1); return held; },
        move(ray, event) { return ui?.step === 1 && manip.move(ray, event); },
        up: manip.up,
      },
      predicting: hideTip,
      mount(panel) {
        ui = panel; bar.attach({ need() {}, unlock() { ui.unlock(); ui.need(''); } });
        work.style.cssText = 'font-size:15px;color:#385e61';
        ui.controls.append(form); ui.data.append(rows.el, work, actions.el);
        ui.notes.append(note('يُقاس فرق السقوط من O نحو الأسفل. وبحسب نموذج السقوط الحر نأخذ \u2066g = 9.8 m/s²\u2069، وعند \u2066t = 0.05\u2069 و\u20660.10\u2069 و\u20660.15 s\u2069 تكون نسبة فروق السقوط \u20661∶4∶9\u2069.'));
        const src = ui.el.querySelector('.answer .src');
        const quote = ui.el.querySelector('.answer blockquote');
        if (quote) quote.replaceChildren(...quote.textContent.split(/(vx|v0)/).map(part =>
          part === 'vx' || part === 'v0' ? h('span', {}, 'v', h('sub', {}, part[1])) : part));
        src.style.cssText = 'padding-right:80px;min-height:48px';
        status('نهاية المجرى المائل أفقية، واللوح مائل نحو جهة اللوح الخلفي.'); refresh();
      },
      update(dt) {
        const scale = bar.update(dt);
        if (shot) updateShot(dt * scale);
        if (returning) {
          const r = returning; r.t = Math.min(1, r.t + dt / 0.38);
          const f = 1 - (1 - r.t) ** 2;
          if (r.sheet) { carbon = r.from + (r.to - r.from) * f; rig.setCarbon(carbon); }
          else ball.position.lerpVectors(r.from, r.to, f);
          if (r.t === 1) { returning = null; refresh(); }
        }
      },
      dispose() { canvas.removeEventListener('pointerleave', hideTip); manip.dispose(); bar.dispose(); },
    };
  },
};
