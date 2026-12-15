// 图7.3-2 测量钩码所受的重力 · 探究重力的大小跟质量的关系。
// 弹簧测力计挂在铁架台上，一个个挂上 50 g 的钩码；钩码静止后读测力计的示数（学生自己读），记入表格，描 G–m 图像。
import * as THREE from 'three';
import { buttons, goals, note, table, chart, guard } from './kit/ui.js';
import { stand, hookWeight } from './kit/props.js';
import { draggable } from './kit/interact.js';
import { meterHanger, forceMeter } from './kit/forcemeter.js';

const G = 9.8, M1 = 0.05, TOPY = 0.5, MAXN = 6;

export default {
  id: 'gravity',
  fig: '',
  title: 'العلاقة بين الثقل والكتلة',
  stampText: 'استقصاء',
  predict: {
    q: 'نعلّق ثقلاً واحداً بمقياس القوة النابضي، فتكون القراءة نحو \u20660.5 N\u2069.<br>إذا علّقنا 4 أثقال مماثلة، تكون القراءة نحو…',
    hint: 'تجارب إضافية · الميكانيك',
    options: ['1 N', '2 N', '4 N'],
    answer: 1,
  },
  conclusion: {
    page: 17, rect: [62, 50, 362, 262],          // 课本第 13 页
    quote: 'تبيّن التجارب الدقيقة أن الثقل الذي يخضع له الجسم يتناسب طرداً مع كتلته. … ويمكن كتابة العلاقة بين ثقل جسم قرب الأرض وكتلته على الشكل \u2066g = G/m\u2069، أي \u2066G = mg\u2069. … \u2066g = 9.8 N/kg\u2069. وفي الحسابات التقريبية يمكن أخذ \u2066g = 10 N/kg\u2069.',
    formula: '<i>G</i> = <i>mg</i>　　<i>g</i> = 9.8 N/kg',
    why: 'عندما يكون الثقل ساكناً، تتوازن قوة شد المقياس له مع الثقل الذي يخضع له، لذا تساوي قراءة المقياس ثقل الجسم. إذا تضاعفت الكتلة عدة مرات تضاعف الثقل بالقدر نفسه، والمخطط \u2066G–m\u2069 مستقيم يمر بالمبدأ؛ والنسبة \u2066G/m\u2069 في كل مجموعة تساوي نحو \u20669.8 N/kg\u2069. وأصغر تدريجة في المقياس \u20660.2 N\u2069، فلا يمكن التقدير إلا حتى \u20660.1 N\u2069، لذا تختلف النسبة المحسوبة قليلاً من مجموعة إلى أخرى.',
    src: 'تجارب إضافية · الميكانيك',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const st = stand({ height: 0.53, baseW: 0.14, baseD: 0.1 });
    st.position.set(-0.11 - st.rodX, 0, -0.025);
    meterHanger(st, 0, TOPY, 0);
    group.add(st);
    const sc = forceMeter();
    sc.position.set(0, TOPY, 0);
    group.add(sc);
    // 桌上的一盒钩码
    const tray = new THREE.Group();
    tray.position.set(0.135, 0, 0);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.012, 0.05), new THREE.MeshLambertMaterial({ color: 0x6b4a2b }));
    box.position.y = 0.006;
    tray.add(box);
    group.add(tray);
    const weights = Array.from({ length: MAXN }, () => hookWeight());
    weights.forEach((w) => group.add(w));
    tag('الأثقال (كل منها \u206650 g\u2069)', 'pill').loc(group, 0.135, 0.005, 0.04);

    const S = { n: 0, settle: 0, rows: [], hung: [], drag: null, dragPos: new THREE.Vector3() };   // hung：挂着的钩码（从上到下）
    const layout = (dt = 0) => {
      // 测力计的伸长跟着挂的钩码数，短时间晃一下再停住
      S.settle = Math.max(0, S.settle - dt);
      const F = S.n * M1 * G * (1 + 0.06 * Math.sin(S.settle * 18) * S.settle);
      sc.set(F);
      let y = TOPY + sc.hookEnd + 0.004;
      S.n = S.hung.length;
      S.hung.forEach((w) => { w.position.set(0, y, 0); y -= w.height + 0.002; });
      S.bottomY = y;
      let k = 0;
      weights.forEach((w) => {
        if (w === S.drag) w.position.copy(S.dragPos);
        else if (!S.hung.includes(w)) { w.position.set(0.07 + k * 0.026, 0.012 + w.height, 0); k++; }    // 没挂的放在盒子里
      });
    };
    layout();
    let ask = () => {}, W = null;
    // 拖钩码：从盒子里拖到挂钩（或最下面那个钩码的钩子）下面松手就挂上；把最下面的那个拖开就取下
    const drags = weights.map((w) => ({
      obj: w, plane: 'xy', offset: 0, keepOffset: true,
      hint: () => (S.hung.includes(w) ? 'اسحبه بعيداً لتنزعه' : 'اسحبه إلى ما تحت خطاف المقياس'),
      enabled: () => !S.hung.includes(w) || S.hung[S.hung.length - 1] === w,
      onStart: () => {
        if (S.hung.includes(w)) { if (S.hung[S.hung.length - 1] !== w) return; S.hung.pop(); S.settle = 0.6; }
        S.drag = w; S.dragPos.copy(w.position);
      },
      onDrag: (p) => { if (S.drag === w) S.dragPos.copy(p); },
      onEnd: () => {
        if (S.drag !== w) return;
        S.drag = null;
        const hookY = S.bottomY + 0.004;
        if (S.hung.length >= MAXN) { W?.status('إذا علّقت المزيد تجاوزت أكبر قيمة يقيسها المقياس \u20665 N\u2069.'); return; }
        if (Math.abs(S.dragPos.x) < 0.035 && S.dragPos.y < hookY + 0.03 && S.dragPos.y > hookY - 0.08) { S.hung.push(w); S.settle = 0.9; W?.choices.el && (W.choices.el.hidden = true); W?.status(`عُلّق ${S.hung.length} من الأثقال (⁦${S.hung.length * 50} g⁩). انتظر حتى يسكن، ثم اقرأ المقياس.`); }
        else W?.status(S.hung.length ? `معلّق ${S.hung.length} من الأثقال.` : 'اسحب الثقل إلى ما تحت خطاف المقياس وأفلته، فيُعلَّق.');
      },
    }));
    const pointer = draggable(group, drags, { tip: tag('', 'pill') });
    const reading = () => Math.round(S.n * M1 * G * 10) / 10;

    return {
      group,
      size: { w: 0.43, d: 0.16, h: 0.53 },
      view: { elev: 12, azim: 0, lookY: 0.5, margin: 1.12 },
      pointer,
      mount(ui) {
        const tb = table(['الرقم', 'الكتلة \u2066m/kg\u2069', 'الثقل \u2066G/N\u2069', 'G/m (N/kg)']);
        const ch = chart({ x: { label: 'm/kg', min: 0, max: 0.3 }, y: { label: 'G/N', min: 0, max: 3 }, series: [{ color: '#1f6fb8', points: [], dots: true }] });
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        S.guard = guard(choices.el, () => `${S.n}|${reading()}`, () => { cur = null; ui.status('تغيّرت الأثقال، فأُلغي سؤال القراءة السابق. انتظر حتى تسكن الأثقال ثم اقرأ.'); });     // 条件变了，待答的题作废
        let cur = null;
        ask = () => {
          look([0, TOPY - 0.11, 0], [0, 0.1, 1], 0.32, () => back());
          if (S.settle > 0) return ui.status('الأثقال ما زالت تتأرجح، فانتظر حتى <b>تسكن</b> ثم اقرأ.');
          if (S.n === 0) return ui.status('علّق الأثقال أولاً.');
          if (S.rows.some((r) => r.n === S.n)) return ui.status('سُجّل هذا العدد من الأثقال من قبل؛ أضف ثقلاً أو انزع ثقلاً ثم قِس.');
          const r = reading();
          const opts = [r, +(r + 0.2).toFixed(1), +(Math.max(0.1, r - 0.2)).toFixed(1)].sort(() => Math.random() - 0.5);
          cur = { r, opts };
          choices.btns.forEach((b, j) => (b.textContent = `${opts[j].toFixed(1)} N`));
          choices.el.hidden = false; S.guard?.arm();
          ui.status(`عُلّق ${S.n} من الأثقال (⁦m = ${(S.n * M1).toFixed(2)} kg⁩). انظر إلى المؤشر: كم قراءة المقياس؟ (أصغر تدريجة ⁦0.2 N⁩، وقدّر حتى ⁦0.1 N⁩)`);
        };
        const answer = (j) => {
          if (!cur) return;
          if (cur.opts[j] !== cur.r) return ui.status('انظر مرة أخرى: بين أي خطي تدريج يقع المؤشر؟ كل قسم صغير \u20660.2 N\u2069.');
          choices.el.hidden = true;
          const m = S.n * M1;
          S.rows.push({ n: S.n, m, g: cur.r });
          S.rows.sort((a, b) => a.m - b.m);
          tb.clear();
          S.rows.forEach((x, i) => tb.add([String(i + 1), x.m.toFixed(2), x.g.toFixed(1), (x.g / x.m).toFixed(1)], { highlight: false }));
          ch.series[0].points = S.rows.map((x) => [x.m, x.g]);
          ch.extra = S.rows.length >= 3 ? (g, X, Y) => { g.strokeStyle = '#d9483b'; g.setLineDash([8, 6]); g.lineWidth = 2; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(0.3), Y(0.3 * 9.8)); g.stroke(); g.setLineDash([]); } : null;
          ch.draw();
          if (S.rows.length >= 5) W.goal.done('rows');
          ui.status(`سُجّل: \u2066m = ${m.toFixed(2)} kg\u2069، \u2066G = ${cur.r.toFixed(1)} N\u2069، \u2066G/m ≈ ${(cur.r / m).toFixed(1)} N/kg\u2069. ${S.rows.length < 5 ? 'استعمل عدداً مختلفاً من الأثقال، وقِس مجموعات أخرى.' : 'النقاط المرسومة على مستقيم يمر بالمبدأ؛ فالثقل يتناسب طرداً مع الكتلة.'}`);
          cur = null;
        };
        const free = () => weights.filter((w) => !S.hung.includes(w));
        const btn = buttons([
          { text: 'علّق ثقلاً', ghost: true, onClick: () => { if (S.hung.length >= MAXN) return ui.status('إذا علّقت المزيد تجاوزت أكبر قيمة يقيسها المقياس \u20665 N\u2069.'); S.hung.push(free()[0]); S.settle = 0.9; choices.el.hidden = true; ui.status(`عُلّق ${S.hung.length} من الأثقال. انتظر حتى يسكن.`); } },
          { text: 'انزع ثقلاً', ghost: true, onClick: () => { if (S.hung.length) { S.hung.pop(); S.settle = 0.6; choices.el.hidden = true; } } },
          { text: 'اقرأ وسجّل…', onClick: () => ask() },
        ]);
        ui.controls.append(btn.el, choices.el, note('<b>اسحب الثقل من العلبة إلى ما تحت خطاف المقياس</b>، وعلّق كل ثقل تحت الآخر؛ واسحب الأسفل بعيداً لتنزعه. وقد ضُبط صفر المقياس.'));
        ui.data.append(tb.el, ch.el);
        W = { choices, status: (m) => ui.status(m), goal: goals(ui, [['rows', 'علّق أعداداً مختلفة من الأثقال، وقِس 5 مجموعات على الأقل، وارسم المخطط \u2066G–m\u2069']]) };
        ui.status('اسحب ثقلاً من العلبة <b>إلى ما تحت خطاف المقياس</b> وأفلته.');
      },
      update(dt) { S.guard?.check(); layout(dt); },
      debug: { S, weights },
    };
  },
};
