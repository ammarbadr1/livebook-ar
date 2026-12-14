// 图20.6-2 / 20.6-3 探究导体在磁场中运动时产生感应电流的条件。
// 蹄形磁体（上 N 下 S，磁感线竖直向下），一根导线 ab 水平穿过两极之间，两端用导线接到灵敏电流计，组成闭合电路。
// 直接操作：拖导线 ab（在竖直平面里：可以上下动、前后动）；拖磁体前后移动（导线不动、磁体动）；点电流计旁的接线柱拆掉 / 接上一根导线。
// 面板：换强一点的磁体、让导线“沿自身方向左右移动”、断开电路。
// 物理：感应电流 I ∝ B·L·v⊥（v⊥ 是垂直于磁感线、垂直于导线的速度分量），只有闭合电路才有电流；电流计零点在中间，左右偏表示方向。
import * as THREE from 'three';
import { seg, buttons, goals, note } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { galvanometer } from './kit/galvanometer.js';
import { paint, inked, hull } from '../live/ink.js';

const GAP_Y0 = 0.02, GAP_Y1 = 0.065;      // 两磁极之间的高度范围
const MZ0 = -0.02, MD = 0.07;             // 磁体（两臂）在 z 方向的中心和深度

export default {
  id: 'induction',
  fig: '',
  title: 'التحريض الكهرطيسي',
  stampText: 'استقصاء',
  predict: {
    q: 'السلك ab بين قطبي مغناطيس على شكل نعل فرس (خطوط الحقل شاقولية). إذا حرّكنا السلك <b>للأعلى وللأسفل</b> (على امتداد خطوط الحقل)، فإن مؤشر المقياس الحساس…',
    hint: 'المغناطيسية والتحريض · التحريض الكهرطيسي',
    options: ['ينحرف', 'لا ينحرف', 'ينحرف عند الحركة للأعلى والأسفل وعند السكون أيضاً'],
    answer: 1,
  },
  conclusion: {
    page: 174, rect: [180, 300, 460, 410],
    quote: 'عندما يتحرك جزء من دارة مغلقة في حقل مغناطيسي حركةً يقطع فيها خطوط الحقل المغناطيسي، يتولد فيه تيار. وتُسمّى هذه الظاهرة، أي توليد التيار بحركة ناقل في حقل مغناطيسي، التحريض الكهرطيسي، ويُسمّى التيار المتولد التيار المتحرض.',
    why: 'عندما يكون السلك ساكناً، أو يتحرك للأعلى والأسفل على امتداد خطوط الحقل، أو ينتقل على امتداد طوله، فإنه لا «يقطع» خطوط الحقل، فلا يتولد تيار متحرض. أما إذا تحرك السلك للأمام والخلف (عمودياً على خطوط الحقل) فإنه يقطعها، فينحرف مؤشر المقياس؛ وإذا انعكست جهة الحركة انعكست جهة الانحراف أيضاً؛ وكلما كانت الحركة أسرع والمغناطيس أقوى كان التيار أشد. وإذا بقي السلك ساكناً وتحرك المغناطيس، فإن السلك يقطع خطوط الحقل أيضاً. وإذا كانت الدارة مفتوحة فلا يمر تيار حتى لو قُطعت خطوط الحقل. وعلى هذا المبدأ صُنع المولّد الكهربائي.',
    src: 'المغناطيسية والتحريض · التحريض الكهرطيسي',
  },

  create({ tag }) {
    const group = new THREE.Group();
    const S = { strong: false, closed: true, wy: 0.042, wz: 0.0, mz: 0, vw: new THREE.Vector3(), I: 0, ang: 0, w: 0, seen: new Set(), last: null, slideT: 0, slideV: 0, quietT: 0 };
    let W = null;
    const status = (m) => W?.status(m);
    // ---- 蹄形磁体：开口朝 +x，上臂 N、下臂 S ----
    const shoe = new THREE.Group();
    const armT = inked(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, MD), paint(0xd9483b)), { width: 1.2 }); armT.position.set(0, GAP_Y1 + 0.006, 0);
    const armB = inked(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, MD), paint(0x2f6fd0)), { width: 1.2 }); armB.position.set(0, GAP_Y0 - 0.006, 0);
    const back = inked(new THREE.Mesh(new THREE.BoxGeometry(0.014, GAP_Y1 - GAP_Y0 + 0.024, MD), paint(0x8f99a8)), { width: 1.2 }); back.position.set(-0.057, (GAP_Y0 + GAP_Y1) / 2, 0);
    shoe.add(armT, armB, back);
    shoe.position.z = MZ0;
    group.add(shoe);
    const tN = tag('N', 'mag big'), tS = tag('S', 'mag big');
    // 磁感线（竖直的细线，示意）
    const fieldG = new THREE.Group();
    for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.0004, 0.0004, GAP_Y1 - GAP_Y0, 4), new THREE.MeshBasicMaterial({ color: 0x5b6272, transparent: true, opacity: 0.5 })); l.position.set(-0.04 + i * 0.02, (GAP_Y0 + GAP_Y1) / 2, -0.024 + k * 0.024); fieldG.add(l); }
    shoe.add(fieldG);
    // ---- 导线 ab（沿 x），两根竖杆模拟课本里用手拿着的支架 ----
    const wireG = new THREE.Group();
    const ab = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.18, 10), paint(0xc8743a)), 0.0008);
    ab.rotation.z = Math.PI / 2;
    const pick = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.026, 0.026), new THREE.MeshBasicMaterial({ visible: false }));
    wireG.add(ab, pick);
    // 导线右端的两个双向小箭头：竖的是“上下”（顺着磁感线），横的是“前后”（切割磁感线）
    const arrows = new THREE.Group();
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0x6b7385, transparent: true, opacity: 0.75 });
    for (const axis of ['y', 'z']) {
      const a = new THREE.Group();
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.03, 6), arrowMat);
      a.add(shaft);
      for (const sgn of [1, -1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.0028, 0.007, 10), arrowMat); c.position.y = sgn * 0.017; if (sgn < 0) c.rotation.z = Math.PI; a.add(c); }
      if (axis === 'z') a.rotation.x = Math.PI / 2;
      arrows.add(a);
    }
    arrows.position.set(0.075, 0, 0);
    wireG.add(arrows);
    group.add(wireG);
    const tA = tag('<i>a</i>', 'mag'), tB = tag('<i>b</i>', 'mag');
    // ---- 灵敏电流计（零点在中间） ----
    const { group: G, pivot, posts } = galvanometer();
    G.position.set(0.06, 0, -0.13); G.rotation.y = 1.0;
    group.add(G);
    tag('مقياس غلفاني حساس', 'pill').loc(group, 0.08, 0.005, -0.1);
    // 两根连接导线（随导线 ab 一起动）
    const leads = [new THREE.Mesh(new THREE.BufferGeometry(), paint(0x8a2b2b)), new THREE.Mesh(new THREE.BufferGeometry(), paint(0x8a2b2b))];
    leads.forEach((m) => group.add(m));
    const layout = () => {
      wireG.position.set(0, S.wy, S.wz);
      shoe.position.z = MZ0 + S.mz;
      const ends = [new THREE.Vector3(-0.09, S.wy, S.wz), new THREE.Vector3(0.09, S.wy, S.wz)];
      G.updateMatrixWorld(); const tgt = posts.map((pp) => group.worldToLocal(pp.getWorldPosition(new THREE.Vector3())).add(new THREE.Vector3(0, 0.004, 0)));
      leads.forEach((m, i) => {
        m.visible = i === 1 || S.closed;
        const a = ends[i], b = tgt[i];
        const pts = i === 0 ? [a, a.clone().add(new THREE.Vector3(-0.02, -0.02, -0.02)), new THREE.Vector3(-0.1, 0.003, -0.12), new THREE.Vector3(0.0, 0.003, -0.16), b] : [a, a.clone().add(new THREE.Vector3(0.02, -0.01, -0.02)), new THREE.Vector3(0.1, 0.003, -0.08), b];
        m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0012, 5, false);
      });
      tA.loc(group, -0.1, S.wy + 0.01, S.wz); tB.loc(group, 0.1, S.wy + 0.01, S.wz);
      tN.loc(group, 0.04, GAP_Y1 + 0.02, MZ0 + S.mz); tS.loc(group, 0.04, GAP_Y0 - 0.025, MZ0 + S.mz + MD / 2);
    };
    layout();

    let last = null;
    const pointer = draggable(group, [
      { obj: pick, plane: 'yz', offset: 0, keepOffset: true, hint: () => 'اسحب السلك: السحب الشاقولي حركة للأعلى والأسفل، والسحب الأفقي حركة للأمام والخلف',
        // 一次拖动只沿一个方向（先动得多的那个方向），这样“上下”和“前后”分得清
        onStart: (p) => { S.lock = null; S.p0 = p ? p.clone() : null; S.w0 = [S.wy, S.wz]; },
        onDrag: (p) => {
          if (!S.p0) return;
          const dy = p.y - S.p0.y, dz = p.z - S.p0.z;
          if (!S.lock && Math.hypot(dy, dz) > 0.004) S.lock = Math.abs(dy) > Math.abs(dz) ? 'y' : 'z';
          if (S.lock === 'y') S.wy = clamp(S.w0[0] + dy, GAP_Y0 + 0.004, GAP_Y1 + 0.04);
          if (S.lock === 'z') S.wz = clamp(S.w0[1] + dz, -0.1, 0.08);
        } },
      { obj: back, anchor: shoe, plane: 'xz', offset: 0, keepOffset: true, hint: 'اسحب المغناطيس للأمام والخلف: يتحرك المغناطيس ويبقى السلك ساكناً', onDrag: (p) => { S.mz = clamp(p.z - MZ0, -0.06, 0.06); } },     // 抓磁体的弯头（两臂中间是导线，不和导线抢）
    ], { tip: tag('', 'pill'), taps: [{ obj: posts[0], hint: () => (S.closed ? 'انقر: انزع هذا السلك (تُفتح الدارة)' : 'انقر: صِله (تُغلق الدارة)'), onTap: () => { S.closed = !S.closed; W?.sync(); status(S.closed ? 'وُصل: السلك ab والمقياس يشكّلان دارة مغلقة.' : 'نُزع سلك: فُتحت الدارة.'); } }] });

    return {
      group,
      size: { w: 0.32, d: 0.31, h: 0.09 },
      view: { elev: 16, azim: 62, lookY: 0.4, margin: 1.05 },
      pointer,
      mount(ui) {
        const mag = seg('المغناطيس', ['مغناطيس عادي', 'مغناطيس قوي'], (_, k) => { S.strong = !!k; });
        const circ = seg('الدارة', ['مغلقة', 'مفتوحة (نُزع سلك)'], (_, k) => { S.closed = !k; });
        const btns = buttons([{ text: 'حرّك السلك على امتداد طوله (يميناً ويساراً)', ghost: true, onClick: () => { S.slideT = 1.2; } }, { text: 'أعِد السلك إلى منتصف ما بين القطبين', ghost: true, onClick: () => { S.wy = 0.042; S.wz = 0; S.mz = 0; } }]);
        ui.controls.append(note('<b>اسحب السلك ab</b>: يمكن أن يتحرك للأعلى والأسفل (على امتداد خطوط الحقل)، أو للأمام والخلف (عمودياً على خطوط الحقل)؛ و<b>اسحب المغناطيس</b> للأمام والخلف؛ و<b>انقر على المربط الأيسر للمقياس</b> لتنزع السلك أو تصله.'), mag.el, circ.el, btns.el);
        W = { status: (m) => ui.status(m), sync: () => circ.set(S.closed ? 0 : 1), goal: goals(ui, [['still', 'السلك ساكن، راقب المؤشر'], ['along', 'السلك يتحرك للأعلى والأسفل (على امتداد خطوط الحقل)'], ['slide', 'السلك ينتقل على امتداد طوله (يميناً ويساراً)'], ['cut', 'السلك يتحرك للأمام والخلف (يقطع خطوط الحقل)'], ['back', 'اقطع خطوط الحقل بالاتجاه المعاكس، وانظر إلى جهة الانحراف'], ['magnet', 'السلك ساكن، والمغناطيس يتحرك للأمام والخلف'], ['open', 'اقطع خطوط الحقل والدارة مفتوحة']]) };
        ui.status('السلك ab ساكن بين القطبين؛ راقب مؤشر المقياس. ثم <b>اسحب السلك</b>.');
        setTimeout(() => { if (Math.abs(S.ang) < 0.01) W.goal.done('still'); }, 1500);
      },
      update(dt) {
        const h = Math.max(1e-3, Math.min(dt, 1 / 30));
        // 导线相对磁体的速度
        const pos = new THREE.Vector3(S.slideT > 0 ? Math.sin((1.2 - S.slideT) * 6) * 0.02 : 0, S.wy, S.wz - S.mz);
        S.slideT = Math.max(0, S.slideT - dt);
        if (!last) last = pos.clone();
        const v = pos.clone().sub(last).divideScalar(h); last.copy(pos);
        S.vw.lerp(v, 0.5);
        // 导线在磁场里吗（两极之间，z 在磁体范围内）
        const inField = S.wy > GAP_Y0 && S.wy < GAP_Y1 && Math.abs(S.wz - (MZ0 + S.mz)) < MD / 2 + 0.003;
        const B = (S.strong ? 2.2 : 1) * (inField ? 1 : 0);
        const emf = B * S.vw.z;                      // 只有垂直于 B（y）和导线（x）的速度分量 vz 才切割磁感线
        S.I = S.closed ? emf : 0;
        const target = clamp(S.I * 6, -0.7, 0.7);
        S.w += ((target - S.ang) * 300 - S.w * 22) * h; S.ang += S.w * h;
        pivot.rotation.z = -S.ang;
        if (pointer) layout();
        if (!W) return;
        const moving = S.vw.length() > 0.01, defl = Math.abs(S.ang) > 0.06;
        if (Math.abs(S.vw.y) > 0.03 && Math.abs(S.vw.z) < 0.008 && inField && S.closed) { S.seen.add('along'); W.goal.done('along'); if (S.last !== 'along') { S.last = 'along'; status('يتحرك السلك على امتداد خطوط الحقل للأعلى والأسفل: المؤشر <b>لا ينحرف</b>؛ فهو لا يقطع خطوط الحقل.'); } }
        if (S.slideT > 0 && inField && S.closed) { W.goal.done('slide'); if (S.last !== 'slide') { S.last = 'slide'; status('ينتقل السلك على امتداد طوله: لا يقطع خطوط الحقل أيضاً، فلا ينحرف المؤشر.'); } }
        if (defl && S.closed) {
          const dir = Math.sign(S.ang);
          if (Math.abs(S.mz - (S.mzLast ?? S.mz)) > 1e-4 && Math.abs(S.wz - (S.wzLast ?? S.wz)) < 1e-5) { W.goal.done('magnet'); if (S.last !== 'magnet') { S.last = 'magnet'; status('السلك ساكن والمغناطيس يتحرك، فالسلك <b>يقطع خطوط الحقل</b> أيضاً، فينحرف المؤشر.'); } }
          else if (S.last !== `cut${dir}`) {
            if (S.seen.has(`cut${-dir}`)) W.goal.done('back');
            S.seen.add(`cut${dir}`); W.goal.done('cut'); S.last = `cut${dir}`;
            status(`يتحرك السلك للأمام والخلف، فـ<b>يقطع خطوط الحقل</b>: ينحرف المؤشر نحو ${dir > 0 ? 'اليمين' : 'اليسار'}؛ أي تولّد في الدارة تيار متحرض. ${S.seen.has(`cut${-dir}`) ? 'انعكست جهة الحركة، فانعكست جهة التيار أيضاً.' : 'حرّكه الآن بالاتجاه المعاكس.'}`);
          }
        }
        if (!S.closed && Math.abs(emf) > 0.03 && inField) { W.goal.done('open'); if (S.last !== 'open') { S.last = 'open'; status('عندما تكون الدارة مفتوحة، يقطع السلك خطوط الحقل لكن المؤشر <b>لا ينحرف</b> أيضاً؛ فلكي يتولد تيار متحرض يجب أن تكون الدارة مغلقة.'); } }
        if (!moving) { S.quietT += dt; if (S.quietT > 0.6 && S.last && S.last.startsWith('cut')) S.last = null; } else S.quietT = 0;
        S.mzLast = S.mz; S.wzLast = S.wz;
      },
      debug: { S },
    };
  },
};
