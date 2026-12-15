// 图10.4-5 / 10.4-6 跨学科实践：制作微型密度计。实心塑料杆（直径约 3 mm，长 8 cm）做标度杆，中部套一个直径约 1.2 cm 的泡沫塑料球做浮子，
// 下端缠铜丝做配重。① 在水中调节配重：浮子浸没、水面上方露出一段标度杆；② 放入标准消毒酒精（0.87 g/cm³），在液面处贴彩色胶布做记号；
// ③ 测老师准备的三瓶酒精，判断哪瓶合格、哪瓶密度偏大、哪瓶偏小。
// 直接操作：拖密度计放进某个瓶子；点铜丝多缠一圈 / 面板减一圈；点标度杆上液面的位置贴胶布。
// 物理：漂浮时 ρ液 g V排 = m g，V排 = 铜丝体积 + 浸入部分的标度杆 + 浮子浸入的部分；解出浸入深度。
import * as THREE from 'three';
import { buttons, goals, note, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, inked, hull } from '../live/ink.js';

const K = 1;                                   // 场景 1 单位 = 1 m；标度杆 8 cm 画成真实大小再放大
const SC = 2.2;                                // 放大倍数（器材很小）
const ROD = 0.11, A = 0.07e-4, BALL_R = 0.006, BALL_Y = 0.025, M_ROD = 0.62e-3, M_BALL = 0.02e-3, CU_TURN = 0.06e-3, RHO_CU = 8.9e3;
const BOTTLES = [{ k: 'water', label: 'ماء', rho: 1.0 }, { k: 'std', label: 'كحول تعقيم نظامي', rho: 0.87 }, { k: 'a', label: 'الكحول (أ)', rho: 0.87 }, { k: 'b', label: 'الكحول (ب)', rho: 0.83 }, { k: 'c', label: 'الكحول (ج)', rho: 0.92 }];
const BH = 0.22, BRAD = 0.02;                 // 瓶子（真实尺寸的放大后）

// 浸入深度 d（从杆底量）时排开液体的体积（m³）
function vSub(d, cuV) {
  let v = cuV + A * clamp(d, 0, ROD);
  const h = clamp(d - (BALL_Y - BALL_R), 0, 2 * BALL_R);          // 球浸入的高度
  v += (Math.PI * h * h * (3 * BALL_R - h)) / 3;
  return v;
}

export default {
  id: 'hydrometer',
  fig: '',
  title: 'صنع مكثاف صغير',
  stampText: 'قياس',
  predict: {
    q: 'المكثاف نفسه، إذا طفا في كحول كثافته <b>أصغر</b>، فبالمقارنة مع طفوه في كحول كثافته أكبر…',
    hint: 'تجارب إضافية · الموائع',
    options: ['ينغمر أعمق (يكون السطح أعلى على ساق التدريج)', 'ينغمر أقل', 'ينغمر بالعمق نفسه'],
    answer: 0,
  },
  conclusion: {
    page: 82, rect: [160, 46, 460, 262],
    quote: 'شدة الدافعة المؤثرة في المكثاف تساوي ثقله، وشدة الدافعة تحدد حجم الكحول المزاح. … ويمكن عدّ كحول التعقيم مطابقاً للمواصفة إذا كانت كثافته بين \u20660.86×10³\u2069 و\u20660.88×10³ kg/m³\u2069.',
    why: 'عندما يطفو المكثاف تساوي الدافعة ثقله، فهي واحدة في أي سائل. ومن \u2066F = ρgV\u2069، كلما صغرت كثافة السائل كبر حجم السائل المزاح، فانغمر المكثاف أعمق؛ لذا فالكحول الذي يقع سطحه <b>فوق</b> العلامة النظامية كثافته أقل من اللازم، والذي يقع سطحه <b>تحت</b> العلامة كثافته أكبر. وساق التدريج رفيعة، فإذا تغيّرت كثافة السائل قليلاً تغيّر موضع السطح بوضوح، فتكون القراءة أكثر حساسية؛ ويوضع الثقل في الأسفل ليطفو المكثاف شاقولياً.',
    src: 'تجارب إضافية · الموائع',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const S = { turns: 6, in: null, d: 0, mark: null, held: false, pos: new THREE.Vector3(), seen: new Set(), judged: {} };
    let W = null;
    const status = (m) => W?.status(m);
    // 瓶子排成一排
    const bottles = BOTTLES.map((b, i) => {
      const g = new THREE.Group(); g.position.set(-0.16 + i * 0.08, 0, 0);
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(BRAD, BRAD, BH, 24, 1, true), paint(0xd6ecf5, { unique: true, transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide })); wall.position.y = BH / 2;
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(BRAD * 0.96, BRAD * 0.96, BH * 0.85, 24), new THREE.MeshBasicMaterial({ color: b.k === 'water' ? 0x9fd3ec : 0xe6f0f4, transparent: true, opacity: 0.45, depthWrite: false })); liq.position.y = BH * 0.425;
      const surf = new THREE.Mesh(new THREE.CircleGeometry(BRAD * 0.96, 24), new THREE.MeshBasicMaterial({ color: 0x7fb6d6, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })); surf.rotation.x = -Math.PI / 2; surf.position.y = BH * 0.85;
      g.add(wall, liq, surf); group.add(g);
      tag(b.label, 'pill').loc(group, g.position.x, 0.0, 0.03);
      return { ...b, g, top: BH * 0.85 };
    });
    // 密度计（按 SC 放大画）
    const hm = new THREE.Group();
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.0015 * SC, 0.0015 * SC, ROD * SC, 10), paint(0xeef4ea)); rod.position.y = (ROD * SC) / 2;
    const ball = hull(new THREE.Mesh(new THREE.SphereGeometry(BALL_R * SC, 20, 14), paint(0xf08a7a)), 0.001); ball.position.y = BALL_Y * SC;
    const cu = new THREE.Group(); hm.add(rod, ball, cu);
    // 铜丝很细，点它不容易点中：套一个看不见的拾取盒
    const cuPick = new THREE.Mesh(new THREE.BoxGeometry(0.012 * SC, 0.014 * SC, 0.012 * SC), new THREE.MeshBasicMaterial({ visible: false }));
    cuPick.position.y = 0.007 * SC; cuPick.userData.pick = true; hm.add(cuPick);
    const tape = new THREE.Mesh(new THREE.CylinderGeometry(0.0017 * SC, 0.0017 * SC, 0.0008 * SC, 10), paint(0xd9483b)); tape.visible = false; hm.add(tape);     // 窄窄一道红线：比的是液面和这道线
    const buildCu = () => { while (cu.children.length) cu.remove(cu.children[0]); for (let i = 0; i < S.turns; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.0019 * SC, 0.0005 * SC, 6, 14), paint(0xc8743a)); t.rotation.x = Math.PI / 2; t.position.y = (0.0015 + i * 0.0011) * SC; cu.add(t); } };
    buildCu();
    group.add(hm);
    // 改配重（放在瓶子里也可以直接改，密度计会重新浮到新的位置）；已经贴好的记号随之作废
    const setTurns = (n) => {
      n = Math.max(0, Math.min(16, n)); if (n === S.turns) return;
      S.turns = n; buildCu();
      if (S.mark != null) { S.mark = null; tape.visible = false; S.judged = {}; W?.hideAsk?.(); W?.restart?.(); return status(`لفات السلك النحاسي ${n}. تغيّر الثقل، فـ<b>أُلغيت</b> العلامة الملصقة سابقاً، وأُلغيت الأحكام أعلاه أيضاً؛ فألصق العلامة من جديد في الكحول النظامي، ثم احكم على القوارير الثلاث.`); }
      if (S.in) return dropInto(S.in);
      status(`لفات السلك النحاسي ${n}.`);
    };
    const mass = () => M_ROD + M_BALL + S.turns * CU_TURN;
    const cuV = () => (S.turns * CU_TURN) / RHO_CU;
    // 在液体 rho 中漂浮的浸入深度（m）；沉底返回 Infinity
    const depth = (rho) => { const m = mass(); let lo = 0, hi = ROD; if (rho * 1000 * vSub(ROD, cuV()) < m) return Infinity; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (rho * 1000 * vSub(mid, cuV()) > m) hi = mid; else lo = mid; } return (lo + hi) / 2; };
    const home = new THREE.Vector3(0.24, 0.0, 0.0);
    S.pos.copy(home);

    const dropInto = (b) => {
      S.in = b; S.d = 0;
      const dd = depth(b.rho);
      if (b.k === 'water') {
        if (dd === Infinity) return status('<b>غاص</b> المكثاف إلى القاع: الثقل كبير جداً. انقر «أنقص لفة من السلك النحاسي».');
        if (dd < BALL_Y + BALL_R) return status('العوّامة لم تنغمر، والمكثاف يطفو عالياً جداً، فلا يظهر الفرق حتى في الكحول. <b>لفّ بضع لفات أخرى من السلك النحاسي</b> (انقر على السلك).');
        W?.goal.done('water'); status(`ضُبط: العوّامة منغمرة في الماء، ويظهر فوق سطح الماء \u2066${((ROD - dd) * 100).toFixed(1)} cm\u2069 من ساق التدريج. ضعه الآن في <b>كحول التعقيم النظامي</b>.`);
      } else if (b.k === 'std') {
        if (!S.seen.has('waterOK') && !W?.goal.has?.('water')) {}
        status(dd === Infinity ? 'غاص إلى القاع في الكحول: الثقل كبير جداً، فعُد إلى الماء واضبطه.' : 'انتظر حتى يسكن المكثاف، ثم <b>انقر على موضع السطح على ساق التدريج</b>، لتلصق شريطاً أحمر علامةً.');
      } else {
        if (S.mark == null) return status('ضع العلامة أولاً في كحول التعقيم النظامي.');
        W?.ask(b, dd);
      }
    };
    const pointer = draggable(group, [
      { obj: rod, anchor: hm, plane: 'xy', offset: 0, keepOffset: true, hint: 'اسحبه وضعه في إحدى القوارير', onStart: () => { S.held = true; S.in = null; W?.hideAsk?.(); }, onDrag: (p) => { S.pos.set(clamp(p.x, -0.2, 0.26), clamp(p.y, 0, 0.3), 0); },
        onEnd: () => { S.held = false; const b = bottles.find((x) => Math.abs(x.g.position.x - S.pos.x) < 0.03); if (b) dropInto(b); else { S.pos.copy(home); } } },
    ], { tip: tag('', 'pill'), taps: [
      { obj: cuPick, hint: 'انقر: لفّ لفة أخرى من السلك النحاسي', onTap: () => setTurns(S.turns + 1) },
    ] });
    // 贴胶布：点标度杆（在标准酒精里时）
    const markTap = { down: (ray, e) => {
      if (S.in?.k === 'std' && S.mark == null && ray.intersectObject(rod, false).length && !S.held) {     // 贴好以后再按住标度杆就是拖走它
        const dd = depth(S.in.rho); if (dd === Infinity) return true;
        S.mark = dd; tape.visible = true; tape.position.y = dd * SC; W?.goal.done('mark');
        status('أُلصقت العلامة (شريط أحمر). ضع المكثاف الآن في كل من قوارير الكحول الثلاث <b>(أ) و(ب) و(ج)</b>، وانظر هل السطح فوق العلامة أم تحتها.');
        return true;
      }
      return pointer.down(ray, e);
    }, items: pointer.items, move: (r, e) => pointer.move(r, e), up: (r, e) => pointer.up(r, e) };

    return {
      group,
      size: { w: 0.5, d: 0.08, h: 0.26 },
      view: { elev: 8, azim: 0, lookY: 0.5, margin: 1.05 },
      pointer: markTap,
      mount(ui) {
        const tb = table(['الكحول', 'السطح بالنسبة إلى العلامة', 'الحكم']);
        const pick = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        pick.el.hidden = true;
        W = { status: (m) => ui.status(m), hideAsk: () => (pick.el.hidden = true), restart: () => { tb.clear(); W.goal.undo('mark', 'judge'); } };
        W.ask = (b, dd) => {
          if (S.judged[b.k]) return ui.status(`حُكم على ${b.label} من قبل.`);
          const right = Math.abs(b.rho - 0.87) < 0.005 ? 'مطابق' : b.rho < 0.87 ? 'كثافته أقل من اللازم' : 'كثافته أكبر من اللازم';
          const opts = ['مطابق', 'كثافته أقل من اللازم', 'كثافته أكبر من اللازم'];
          pick.btns.forEach((bt, j) => { bt.textContent = opts[j]; bt.onclick = () => {
            if (opts[j] !== right) return ui.status('انظر مرة أخرى: هل السطح فوق العلامة الحمراء (انغمر أعمق) أم تحتها (انغمر أقل)؟ كلما انغمر أعمق كانت كثافة السائل أصغر.');
            if (S.mark == null) { pick.el.hidden = true; return ui.status('تغيّر الثقل، فأُلغيت العلامة؛ عُد أولاً إلى الكحول النظامي وألصق العلامة من جديد.'); }
            pick.el.hidden = true; S.judged[b.k] = true;
            tb.add([b.label, Math.abs(dd - S.mark) < 0.0004 ? 'عند العلامة تماماً' : dd > S.mark ? 'فوق' : 'تحت', right]);
            if (Object.keys(S.judged).length >= 3) W.goal.done('judge');
            back();
            ui.status(`${b.label}: ${right}.${Object.keys(S.judged).length < 3 ? 'اسحب المكثاف إلى قارورة الكحول التالية.' : ''}`);
          }; });
          pick.el.hidden = false;
          look([b.g.position.x, b.top + 0.01, 0], [0, 0.1, 1], 0.12, () => back());
          ui.status(`اقترب وانظر: هل سطح ${b.label} فوق الخط الأحمر أم تحته؟ هذا الكحول…`);
        };
        ui.controls.append(note('<b>اسحب المكثاف</b> وضعه في قارورة؛ و<b>انقر على السلك النحاسي</b> لتلفّ لفة أخرى؛ وفي الكحول النظامي <b>انقر على ساق التدريج</b> لتلصق العلامة.'), buttons([{ text: 'لفّ لفة أخرى من السلك النحاسي', ghost: true, onClick: () => setTurns(S.turns + 1) }, { text: 'أنقص لفة من السلك النحاسي', ghost: true, onClick: () => setTurns(S.turns - 1) }, { text: 'أخرجه', ghost: true, onClick: () => { S.in = null; S.pos.copy(home); pick.el.hidden = true; } }]).el, pick.el);
        ui.data.append(tb.el);
        W.goal = goals(ui, [['water', '① اضبط الثقل في الماء: تنغمر العوّامة، ويظهر جزء من ساق التدريج'], ['mark', '② ألصق العلامة في كحول التعقيم النظامي'], ['judge', '③ احكم على قوارير الكحول الثلاث (أ) و(ب) و(ج)']]);
        ui.status('اضبط الثقل أولاً: <b>اسحب المكثاف إلى الماء</b>، وانظر كيف يطفو.');
      },
      update(dt) {
        let target;
        if (S.in && !S.held) {
          const dd = depth(S.in.rho);
          const bottomY = dd === Infinity ? 0.004 : S.in.top - dd * SC;
          target = new THREE.Vector3(S.in.g.position.x, Math.max(0.004, bottomY), 0);
        } else target = S.pos;
        hm.position.lerp(target, Math.min(1, dt * (S.held ? 30 : 4)));
      },
      debug: { S, depth },
    };
  },
};
