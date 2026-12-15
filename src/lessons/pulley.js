// 图12.3-4 研究定滑轮和动滑轮的特点 / 图12.3-5 滑轮组。用弹簧测力计拉绳端把钩码匀速提起，记下拉力的大小和方向、
// 钩码升高的高度 h 和绳端移动的距离 s。钩码 4 个共 2 N，动滑轮重 0.2 N（忽略绳重和摩擦）。
import * as THREE from 'three';
import { seg, buttons, goals, note, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { rig, RIG } from './kit/pulleys.js';
import { polyline } from '../live/ink.js';

const TOP = 0.62, KINDS = ['direct', 'fixed', 'movable', 'g3', 'g2'];

export default {
  id: 'pulley',
  fig: '',
  title: 'خصائص البكرة الثابتة والبكرة المتحركة',
  stampText: 'استقصاء',
  predict: {
    q: 'نرفع بـ<b>بكرة متحركة</b> ثقلاً وزنه \u20662 N\u2069 مسافة \u206610 cm\u2069.<br>بالمقارنة مع رفعه مباشرة…',
    hint: 'تجارب إضافية · الميكانيك',
    options: ['نوفر في القوة، لكن يجب سحب طرف الحبل مسافة أطول', 'نوفر في القوة وفي المسافة أيضاً', 'لا نوفر في القوة، لكن يمكن تغيير جهتها'],
    answer: 0,
  },
  conclusion: {
    crops: [{ page: 118, rect: [160, 516, 456, 612] }, { page: 119, rect: [62, 50, 362, 166] }],
    quote: 'تبيّن نتيجة التجربة: أن استعمال البكرة الثابتة لا يوفر في القوة، لكنه يغيّر جهتها؛ واستعمال البكرة المتحركة يوفر في القوة، لكنه لا يغيّر جهتها، ويتطلب مسافة أكبر. … وعند رفع ثقل بجملة بكرات، إذا كان الثقل محمولاً على عدد من أجزاء الحبل المتصلة بالبكرة المتحركة، كانت القوة الرافعة جزءاً من الثقل بقدر هذا العدد.',
    formula: '\u2066<i>F</i> = (<i>G</i> + <i>G</i><sub>م</sub>) / <i>n</i>\u2069　　\u2066<i>s</i> = <i>nh</i>\u2069',
    why: 'محور البكرة الثابتة ثابت لا يتحرك، وقوتا الشد على جانبي الحبل متساويتان، فهي تحوّل فقط قوة الشد نحو الأسفل إلى قوة ترفع الثقل نحو الأعلى. والبكرة المتحركة ترتفع مع الثقل، ويحمل جزءان من الحبل معاً ثقل الثقل والبكرة المتحركة، لذا تكون قوة الشد نحو نصف ثقلهما الكلي؛ لكن إذا ارتفع الثقل h، يجب أن يقصر كل من الجزأين h، فيُسحب طرف الحبل 2h؛ فوفّرنا في القوة وخسرنا في المسافة. وفي جملة البكرات، إذا حمل الثقل عدد من أجزاء الحبل (عُدّ الأجزاء المتصلة بالبكرة المتحركة)، كانت قوة الشد نحو جزء من الثقل الكلي بقدر هذا العدد، والمسافة التي ينتقلها طرف الحبل أضعاف ارتفاع الثقل بالعدد نفسه.',
    src: 'تجارب إضافية · الميكانيك',
  },

  create({ tag }) {
    const outer = new THREE.Group();
    let R = null;
    const S = { kind: 'direct', s: 0, rows: [] };
    let W = null;
    const tags = { h: tag('', 'pill'), s: tag('', 'pill'), k: tag('', 'pill') };
    const pick = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.03), new THREE.MeshBasicMaterial({ visible: false }));      // 整个测力计都能抓（不只是圆环）
    pick.userData.pick = true;
    outer.add(pick);
    let start = 0;
    const marks = polyline([new THREE.Vector3(), new THREE.Vector3(1, 0, 0), new THREE.Vector3(), new THREE.Vector3(1, 0, 0)], { dashed: true, width: 1.2, dash: 0.006, gap: 0.004 });
    outer.add(marks);

    const build = () => {
      if (R) outer.remove(R.group);
      R = rig(S.kind, { top: TOP, nW: 4, wG: 0.5, gm: 0.2 });
      outer.add(R.group);
      S.s = 0;
      R.info.set(0);
      S.start = { load: R.info.loadTop, end: R.info.end.y };
    };
    build();
    const smax = () => Math.min(RIG[S.kind].n * 0.08, R.info.sMax);     // 钩码最多升高 8 cm；滑轮组甲的测力计竖直往上，拉到横梁旁就停
    const pointer = draggable(outer, [{ obj: pick, plane: 'xy', offset: 0, onStart: (p) => { start = p.y - (RIG[S.kind].down ? -S.s : S.s); S.drop?.(); }, onDrag: (p) => { const d = p.y - start; S.s = clamp(RIG[S.kind].down ? -d : d, 0, smax()); } }]);
    const layout = () => {
      R.info.set(S.s);
      pick.position.copy(R.info.ring).add(new THREE.Vector3(0, R.info.down ? 0.11 : -0.11, 0));
      const I = R.info;
      const x0 = 0.13;
      marks.geometry.setPositions([-0.06, S.start.load, 0, x0, S.start.load, 0, -0.06, I.loadTop, 0, x0, I.loadTop, 0]);
      marks.computeLineDistances();
      tags.h.loc(outer, x0 + 0.03, (S.start.load + I.loadTop) / 2, 0).text(`h = ${(I.h * 100).toFixed(1)} cm`);
      if (S.kind === 'direct') tags.s.loc(outer, 0, -9, 0); else tags.s.loc(outer, I.end.x + (I.end.x < 0 ? -0.06 : 0.06), I.end.y + (I.down ? 0.02 : -0.02), 0).text(`انتقال طرف الحبل \u2066s = ${(I.s * 100).toFixed(1)} cm\u2069`);
      tags.k.loc(outer, 0, TOP + 0.04, 0).text(RIG[S.kind].label);
    };
    layout();

    return {
      group: new THREE.Group().add(outer),          // 外面再套一层：测试脚本按第一层子节点（outer）的坐标算鼠标落点
      size: { w: 0.3, d: 0.08, h: 0.86 },
      view: { elev: 4, azim: 0, lookY: 0.46, margin: 0.98 },
      pointer,
      mount(ui) {
        const kind = seg('الجهاز', ['رفع مباشر', 'بكرة ثابتة', 'بكرة متحركة', 'جملة البكرات (أ)', 'جملة البكرات (ب)'], (_, k) => { S.kind = KINDS[k]; build(); layout(); choices.el.hidden = true; ui.status(`${RIG[S.kind].label}: اسحب مقياس القوة ${RIG[S.kind].down ? 'نحو الأسفل' : 'نحو الأعلى'}، وارفع الثقل ببطء.`); });
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        const tb = table(['الجهاز', 'قوة الشد \u2066F/N\u2069', 'جهة الشد', 'h/cm', 's/cm']);
        let cur = null;
        S.drop = () => { if (cur) { cur = null; choices.el.hidden = true; } };
        const ask = () => {
          if (R.info.h < 0.02) return ui.status('ارفع الثقل أولاً مسافة (\u20662 cm\u2069 على الأقل)، وقراءة المقياس أثناء السحب هي قوة الشد.');
          const F = Math.round(R.info.F * 10) / 10;
          const opts = [...new Set([F, +(F + 0.2).toFixed(1), +(Math.max(0.1, F - 0.2)).toFixed(1)])].sort(() => Math.random() - 0.5);
          cur = { F, opts };
          choices.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${opts[j].toFixed(1)} N`; });
          choices.el.hidden = false;
          ui.status('كم قراءة مقياس القوة؟ (كل قسم صغير \u20660.2 N\u2069)');
        };
        const answer = (j) => {
          if (!cur) return;
          if (cur.opts[j] !== cur.F) return ui.status('انظر مرة أخرى إلى موضع المؤشر.');
          choices.el.hidden = true;
          const I = R.info;
          S.rows.push({ kind: S.kind, F: cur.F });
          tb.add([({ g3: 'جملة البكرات (أ) (3 أجزاء من الحبل)', g2: 'جملة البكرات (ب) (جزءان من الحبل)' }[S.kind] || RIG[S.kind].label.replace(/（.*）/, '')), cur.F.toFixed(1), I.down ? 'نحو الأسفل' : 'نحو الأعلى', (I.h * 100).toFixed(1), S.kind === 'direct' ? (I.h * 100).toFixed(1) : (I.s * 100).toFixed(1)]);
          W.goal.done(S.kind === 'g2' ? 'g3' : S.kind);
          const d = S.rows.find((r) => r.kind === 'direct');
          ui.status(`سُجّل. ${d && S.kind !== 'direct' ? `بالمقارنة مع الرفع المباشر (⁦${d.F.toFixed(1)} N⁩): ${cur.F < d.F - 0.15 ? 'يوفر في القوة' : 'لا يوفر في القوة'}؛ والمسافة التي ينتقلها طرف الحبل ${RIG[S.kind].n} أضعاف ارتفاع الثقل.` : ''}`);
          cur = null;
        };
        ui.controls.append(kind.el, buttons([{ text: 'اقرأ قوة الشد وسجّل…', onClick: ask }, { text: 'أنزل الثقل', ghost: true, onClick: () => { S.s = 0; S.drop?.(); } }]).el, choices.el, note('<b>اسحب مقياس القوة</b> لترفع الثقل بانتظام. ثقل الأثقال الكلي \u20662 N\u2069، وثقل البكرة المتحركة \u20660.2 N\u2069.'));
        ui.data.append(tb.el);
        W = { kindSel: kind, status: (m) => ui.status(m), goal: goals(ui, [['direct', 'ارفع الثقل بمقياس القوة مباشرة'], ['fixed', 'ارفع الثقل ببكرة ثابتة'], ['movable', 'ارفع الثقل ببكرة متحركة'], ['g3', 'ارفع الثقل بجملة بكرات']]) };
        ui.status('ارفع الثقل أولاً بمقياس القوة مباشرة: اسحب المقياس نحو الأعلى.');
      },
      update() { layout(); },
      debug: {
        S,
        get rig() { return R; },
        // 每种装置：换上 → 拖测力计把钩码提起 5 cm → 核对每段绳子都竖直（拉力竖直向上或向下）
        qa: KINDS.flatMap((k, i) => {
          const lift = () => { const d = RIG[k].n * 0.05; return pick.position.clone().add(new THREE.Vector3(0, RIG[k].down ? -d : d, 0)); };
          return [
            { name: `انتقل إلى ${RIG[k].label}`, run: () => W.kindSel.el.querySelectorAll('button')[i].click() },
            { name: `${RIG[k].label}: اسحب مقياس القوة`, mouse: { kind: 'drag', obj: pick, to: lift }, run: () => { const it = pointer.items()[0]; it.onStart(pick.position.clone()); it.onDrag(lift()); it.onEnd?.(true); } },
            { name: `${RIG[k].label}: الحبال كلها شاقولية`, run: () => {
              if (R.info.h < 0.03) throw new Error('لم يُرفع الثقل');
              const a = R.group.children.find((o) => o.isLine).geometry.attributes.position;
              for (let j = 1; j < a.count; j++) if (Math.hypot(a.getX(j) - a.getX(j - 1), a.getY(j) - a.getY(j - 1)) > 0.02 && Math.abs(a.getX(j) - a.getX(j - 1)) > 1e-6) throw new Error(`أحد أجزاء الحبل مائل (الجزء ${j})`);
            } },
          ];
        }),
      },
    };
  },
};
