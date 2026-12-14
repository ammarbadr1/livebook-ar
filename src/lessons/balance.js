// 图6.1-4 托盘天平：放在水平桌面上 → 游码移到零刻度线 → 调平衡螺母使指针指在分度盘中线 → 左物右码 → 加减砝码、移动游码 → 读数。
// 横梁的转动：力矩平衡 + 阻尼，指针摆动后停下来。
import * as THREE from 'three';
import { seg, slider, readout, buttons, goals, note, h, table, guard } from './kit/ui.js';
import { canvasTex } from './kit/props.js';
import { paint, inked, hull } from '../live/ink.js';
import { draggable, rayToLocal } from './kit/interact.js';

const ARM = 0.09;                                  // 横梁半长
const WEIGHTS = [100, 50, 20, 20, 10, 5];          // 砝码盒（g）
const PAN_UP = 0.035, NEEDLE = 0.06;               // 托盘架高（托盘在横梁端上方多高）、指针长
const NUT_C = 0.012, NUT_TRAVEL = 0.008, NUT_ROD = 0.026;     // 平衡螺母：中间位置离横梁端 12 mm，左右各走 8 mm（最靠里时刚好贴着横梁端），螺杆长 26 mm
const DIV = 0.2;                                   // 标尺的分度值（g）
const TICK = 0.1;                                  // 分度盘上一小格对应左右两盘相差多少克
const THETA_PER_G = 0.024 / TICK;                  // 相差 1 g，横梁稳定后转多少（弧度），超过就碰到限位
const OBJECTS = [{ name: 'ممحاة', m: 23.4, color: 0xf6a3a8, size: 0.022 }, { name: 'علبة أقلام', m: 86.8, color: 0x5b8fd6, size: 0.04 }, { name: 'قطعة معدنية', m: 157.0, color: 0xb8c2cf, size: 0.026 }];

export default {
  id: 'balance',
  fig: '',
  title: 'قياس الكتلة بالميزان ذي الكفتين',
  predict: {
    q: 'وُضع الميزان في مكانه، ونُقل الراكب إلى خط الصفر، لكن المؤشر ينحرف إلى <b>يمين</b> لوحة التدريج (كما الآن).<br>كيف نضبط برغي التوازن؟',
    hint: 'الحركة والميكانيك · قياس الكتل',
    options: ['نحرّكه نحو اليسار', 'نحرّكه نحو اليمين', 'لا نحرّك البرغي، بل نضيف أثقالاً إلى الكفة اليمنى'],
    answer: 0,
  },

  stampText: 'قياس',
  conclusion: {
    page: 148, rect: [40, 290, 460, 412],      // 课本第 142 页：托盘天平的使用步骤 2、3
    quote: 'نضع الجسم المراد قياسه في الكفة اليسرى، ونضيف الأثقال المعيارية إلى الكفة اليمنى أو نزيلها، ونحرّك الراكب على المسطرة، حتى يعود الذراع إلى التوازن الأفقي. عندئذ تساوي كتلة الجسم مجموعَ كتل الأثقال في الكفة اليمنى مضافاً إليه الكتلة المقابلة لموضع الراكب على المسطرة.',
    why: 'قبل الاستعمال: ضع الميزان على سطح أفقي، وانقل الراكب إلى خط الصفر في الطرف الأيسر للمسطرة، واضبط <b>برغي التوازن</b> على الذراع حتى يشير المؤشر إلى منتصف لوحة التدريج. وعند الوزن: الجسم في اليسار والأثقال في اليمين، ونضيف الأثقال أو نزيلها بالملقط من الأكبر إلى الأصغر؛ و<b>لا يجوز ضبط برغي التوازن أثناء الوزن</b>. الكتلة هي مقدار ما يحويه الجسم من مادة، ولا تتغير بتغيّر شكل الجسم أو حالته أو مكانه.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    // 底座
    const base = inked(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.016, 0.07), paint(0x9aa3b2)));
    base.position.y = 0.008;
    const post = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.009, 0.08, 14), paint(0x8f99a8)), 0.0015);
    post.position.y = 0.056;
    group.add(base, post);
    // 分度盘
    const dialTex = canvasTex(256, 128, (g, W, H) => {
      g.fillStyle = '#f6f4ec'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#1d2433'; g.lineWidth = 3;
      const step = ((NEEDLE - 0.008) * 0.024 / 0.05) * W;        // 刻线在指针上离转轴约 5 cm 处：一格 = 相差 0.1 g 时指针在那里移动的距离
      for (let i = -15; i <= 15; i++) { const x = W / 2 + i * step; g.lineWidth = i === 0 ? 4 : i % 5 === 0 ? 3 : 2; g.beginPath(); g.moveTo(x, 10); g.lineTo(x, i === 0 ? 76 : i % 5 === 0 ? 58 : 40); g.stroke(); }
    });
    const dial = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.025), new THREE.MeshBasicMaterial({ map: dialTex }));
    dial.position.set(0, 0.1 + NEEDLE - 0.008, 0.008); dial.rotation.z = Math.PI;        // 课本图 6.1-4：分度盘在横梁上方正中间，指针从下面指上来
    group.add(dial);
    // 横梁（可转动）
    const beam = new THREE.Group();
    beam.position.set(0, 0.1, 0);
    group.add(beam);
    const bar = inked(new THREE.Mesh(new THREE.BoxGeometry(ARM * 2, 0.008, 0.012), paint(0xc8ced8)));
    beam.add(bar);
    // 标尺（游码在上面滑）。刻度、游码步进、游码读数端共用同一套几何：
    //   标尺长 RULER_L，0 g 刻度在 x0，5 g 刻度在 x0 + SPAN；每 0.2 g 一条小刻线；读游码的【左端】。
    const RULER_L = 0.1, MARGIN = 0.005, SPAN = RULER_L - 2 * MARGIN, X0 = -RULER_L / 2 + MARGIN, RIDER_W = 0.004;
    const gToX = (g) => X0 + (g / 5) * SPAN;
    const scaleTex = canvasTex(2048, 180, (g, W, H) => {
      g.fillStyle = '#f6f4ec'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#1d2433'; g.fillStyle = '#1d2433'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center';
      const px = (gr) => ((gToX(gr) + RULER_L / 2) / RULER_L) * W;
      for (let i = 0; i <= 25; i++) {
        const gr = i * DIV, x = px(gr), major = i % 5 === 0;
        g.lineWidth = major ? 6 : 3.5;
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, major ? 78 : 46); g.stroke();
        if (major) g.fillText(String(gr), x, 150);
      }
      g.font = 'bold 44px sans-serif'; g.textAlign = 'right'; g.fillText('g', W - 8, 150);
    });
    const ruler = new THREE.Mesh(new THREE.PlaneGeometry(RULER_L, 0.009), new THREE.MeshBasicMaterial({ map: scaleTex }));
    ruler.position.set(0, -0.012, 0.0062);
    const rulerBack = inked(new THREE.Mesh(new THREE.BoxGeometry(RULER_L + 0.004, 0.011, 0.002), paint(0xe9e6dc)));
    rulerBack.position.set(0, -0.012, 0.005);
    beam.add(rulerBack, ruler);
    // 游码：一个骑在标尺上的小方框，左边缘有一道红线（读数就读这条线对着的刻度）
    const rider = new THREE.Group();
    const riderBox = inked(new THREE.Mesh(new THREE.BoxGeometry(RIDER_W, 0.013, 0.006), paint(0x3b4150)));
    riderBox.position.x = RIDER_W / 2;
    const riderEdge = new THREE.Mesh(new THREE.BoxGeometry(0.0005, 0.013, 0.0005), new THREE.MeshBasicMaterial({ color: 0xd4006c }));
    riderEdge.position.set(0, 0, 0.0034);
    rider.add(riderBox, riderEdge);
    rider.position.set(gToX(0), -0.012, 0.007);
    beam.add(rider);
    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.0016, NEEDLE, 0.001), new THREE.MeshBasicMaterial({ color: 0x1d2433 }));
    needle.geometry.translate(0, NEEDLE / 2, 0);        // 指针固定在横梁中间，朝上，跟着横梁一起转：哪边重，指针就偏向哪边
    needle.position.set(0, 0, 0.0095);
    beam.add(needle);
    const nuts = [];
    for (const s of [-1, 1]) {
      // 横梁两端各伸出一小段螺杆，平衡螺母套在螺杆上左右旋动（不会旋进横梁里）
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, NUT_ROD, 8), paint(0xc8ced8)); rod.rotation.z = Math.PI / 2; rod.position.x = s * (ARM + NUT_ROD / 2); beam.add(rod);
      const n = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.008, 10), paint(0xc9a347)), 0.001); n.rotation.z = Math.PI / 2; n.position.x = s * (ARM + NUT_C); beam.add(n); nuts.push(n);
      const pk = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.014, 0.014), new THREE.MeshBasicMaterial({ visible: false })); pk.userData.pick = true; n.add(pk);       // 螺母只有 8 mm，加一圈看不见的拿取区
    }
    // 两个托盘：放在横梁两端的托盘架上（在横梁上方，始终保持水平；课本图 6.1-4）
    const pans = [-1, 1].map((s) => {
      const g = new THREE.Group();
      const pan = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.004, 32), paint(0xd5d9de)), 0.0012);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, PAN_UP, 8), paint(0x9aa3b2));        // 托盘架：从横梁端竖直托起托盘
      stem.position.y = -PAN_UP / 2;
      g.add(pan, stem);
      group.add(g);
      g.side = s;
      return g;
    });
    const content = [new THREE.Group(), new THREE.Group()];
    pans.forEach((p, i) => p.add(content[i]));
    // 砝码盒
    const box = inked(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.05), paint(0x9a6a3a)));
    box.position.set(0.19, 0.006, 0.02);
    group.add(box);
    const tN = tag('', 'pill');

    const S = { nut: 0.6, rider: 0, obj: -1, onRight: [], angle: 0.1, w: 0, stage: 'setup', calibrated: false, nutAfterLoad: false, rows: [] };
    let G = null;

    const leftMass = () => (S.obj >= 0 ? OBJECTS[S.obj].m : 0);
    const rightMass = () => S.onRight.reduce((a, b) => a + b, 0);
    // 力矩：左盘 m_L·ARM，右盘 m_R·ARM + 游码 rider·ARM（游码读数 rider 克等效到右盘）+ 平衡螺母偏差
    // 左盘比右盘重多少克（平衡螺母偏离中间时相当于给某一边加了一点，最多 ±2 g）
    const imbal = () => leftMass() - rightMass() - S.rider - S.nut * 2;

    const rebuildContent = () => {
      content[0].clear(); content[1].clear(); syncBox?.();
      if (S.obj >= 0) {
        const o = OBJECTS[S.obj];
        const m = inked(new THREE.Mesh(new THREE.BoxGeometry(o.size * 1.4, o.size * 0.7, o.size), paint(o.color)));
        m.position.y = 0.002 + o.size * 0.35;
        content[0].add(m);
      }
      S.onRight.forEach((w, i) => {
        const r = 0.006 + Math.cbrt(w) * 0.0022, hh = r * 1.4;
        const c = hull(new THREE.Mesh(new THREE.CylinderGeometry(r, r, hh, 20), paint(0xc9a347)), 0.0012);
        const knob = new THREE.Mesh(new THREE.SphereGeometry(r * 0.35, 10, 8), paint(0xc9a347));
        knob.position.y = hh / 2 + r * 0.2;
        c.add(knob);
        c.position.set(-0.018 + (i % 3) * 0.018, 0.002 + hh / 2 + Math.floor(i / 3) * (hh + 0.004), -0.008 + (i % 2) * 0.012);
        c.userData.w = w; c.userData.i = i;
        content[1].add(c);
      });
    };

    // 指针偏向重的一边（课本：指针偏右，说明右边重，平衡螺母向左调）
    const pointerDir = () => (S.angle > 0.012 ? 'نحو اليسار' : S.angle < -0.012 ? 'نحو اليمين' : 'على الخط الأوسط');
    const settled = () => Math.abs(S.w) < 0.01;

    // 直接拖游码：在横梁的局部坐标里取 x，按分度值吸附
    let onRider = null;
    // ---- 直接动手的器材：桌上的被测物体、砝码盒里的砝码、横梁两端的平衡螺母 ----
    const A = {};          // 动作（面板按钮和器材共用）：mount 里填上要说话的部分
    const objMeshes = OBJECTS.map((o, k) => {
      const m = inked(new THREE.Mesh(new THREE.BoxGeometry(o.size * 1.4, o.size * 0.7, o.size), paint(o.color)));
      m.userData.home = new THREE.Vector3(-0.14 + k * 0.055, o.size * 0.35, 0.075);
      m.position.copy(m.userData.home); group.add(m);
      m.userData.tag = tag(o.name, 'pill').loc(group, m.userData.home.x, 0, 0.1);
      return m;
    });
    const boxW = WEIGHTS.map((w, i) => {
      const r = 0.006 + Math.cbrt(w) * 0.0022, hh = r * 1.4;
      const c = hull(new THREE.Mesh(new THREE.CylinderGeometry(r, r, hh, 20), paint(0xc9a347)), 0.0012);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(r * 0.35, 10, 8), paint(0xc9a347)); knob.position.y = hh / 2 + r * 0.2; c.add(knob);
      c.position.set(0.163 + (i % 3) * 0.027, 0.012 + hh / 2, 0.008 + Math.floor(i / 3) * 0.024);
      c.userData.w = w; group.add(c);
      return c;
    });
    tag('علبة الأثقال', 'pill').loc(group, 0.19, 0, 0.05);
    const syncBox = () => {
      // 盘里有几个这种质量的砝码，盒里就少几个
      const used = {};
      for (const w of S.onRight) used[w] = (used[w] || 0) + 1;
      boxW.forEach((c) => { const w = c.userData.w; c.visible = !(used[w] > 0 && used[w]-- > 0); });
      objMeshes.forEach((m, k) => { m.visible = S.obj !== k; m.userData.tag.show(m.visible); });
    };
    let nut0 = null;
    const beamPtr = draggable(beam, [
      { obj: rider, plane: 'xy', offset: 0.007, hint: 'اسحب الراكب يميناً ويساراً', onDrag: (p) => {
        const g = Math.round(Math.max(0, Math.min(5, ((p.x - X0) / SPAN) * 5)) / DIV) * DIV;
        if (g !== S.rider) { S.rider = +g.toFixed(1); onRider?.(S.rider); }
      } },
      ...nuts.map((n) => ({ obj: n, plane: 'xy', offset: 0, hint: 'اسحب يميناً ويساراً: أدِر برغي التوازن', onStart: (p) => { nut0 = p ? { x: p.x, v: S.nut } : null; }, onDrag: (p) => { if (nut0) A.nut?.(Math.round(Math.max(-1, Math.min(1, nut0.v + (p.x - nut0.x) / 0.2)) * 20) / 20); } })),     // 拧一下走 0.05（一小格的一半）；拖 1 cm 走 0.05，拖得准
    ], { tip: tag('', 'pill') });
    const pickIn = (ray, objs) => { const hit = ray.intersectObjects(objs.filter((o) => o.visible), true)[0]; if (!hit) return null; for (let o = hit.object; o; o = o.parent) if (objs.includes(o)) return o; return null; };
    const tablePtr = draggable(group, [], { tip: tag('', 'pill'), taps: [
      ...objMeshes.map((m, k) => ({ obj: m, hint: 'انقر: ضعه في الكفة اليسرى', onTap: () => A.putObj?.(k) })),
      ...boxW.map((c) => ({ obj: c, hint: `انقر: انقل بالملقط ثقلاً ${c.userData.w} غ إلى الكفة اليمنى`, onTap: () => A.addW?.(c.userData.w) })),
      { obj: content[1], hint: 'انقر: أعِد هذا الثقل بالملقط إلى العلبة', onTap: (ray) => { const c = pickIn(ray, content[1].children); if (c) A.removeW?.(c.userData.i); } },
      { obj: content[0], hint: 'انقر: أنزِل الجسم', onTap: () => A.takeObj?.() },
    ] });
    const pointer = {
      down: (r, e) => beamPtr.down(r, e) || tablePtr.down(r, e),
      move: (r, e) => beamPtr.move(r, e) || tablePtr.move(r, e),
      up: (r, e) => beamPtr.up(r, e) || tablePtr.up(r, e),
      items: () => [...beamPtr.items(), ...tablePtr.items()],
    };

    return {
      group,
      pointer,
      size: { w: 0.46, d: 0.18, h: 0.18 },
      view: { elev: 14, azim: -10, lookY: 0.45, margin: 1.06 },
      mount(ui) {
        const out = readout([{ key: 'p', label: 'المؤشر' }, { key: 'm', label: 'الأثقال + الراكب', unit: 'g', secret: 'عُدّ الأثقال واقرأ الراكب بنفسك' }]);
        A.nut = (v, fromSlider) => { S.nut = Math.round(v * 100) / 100; if (!fromSlider) nut.set(Math.round(S.nut * 100)); if (S.calibrated && S.obj < 0 && !S.onRight.length && Math.abs(imbal()) > TICK / 2) { S.calibrated = false; G?.goal.undo('cal'); } if (S.obj >= 0 || S.onRight.length) { S.nutAfterLoad = true; ui.status('<b>لا يجوز ضبط برغي التوازن أثناء الوزن!</b> يمكنك فقط إضافة الأثقال أو إزالتها وتحريك الراكب.'); } };
        const nut = slider('برغي التوازن (يمكنك أيضاً سحب البرغيين في طرفي الذراع مباشرة)', { min: -100, max: 100, value: 60, fmt: (v) => (v > 0 ? `نحو اليمين ${v}` : v < 0 ? `نحو اليسار ${-v}` : 'في الوسط'), onInput: (v) => A.nut(v / 100, true) });
        const rid = slider(`الراكب (أصغر تدريجة ${DIV} غ، اقرأ الطرف الأيسر للراكب؛ ويمكنك سحبه مباشرة)`, { min: 0, max: 5, step: DIV, value: 0, fmt: (v) => (v ? 'مُحرَّك' : 'خط الصفر'), onInput: (v) => { S.rider = Math.round(v / DIV) * DIV; } });
        onRider = (g) => rid.set(g);
        let near = false;
        // 窄屏（手机）看不全整条标尺：镜头对准游码附近
        const peek = buttons([{ text: 'اقترب من المسطرة', ghost: true, onClick: () => {
          near = !near;
          if (near) { look([innerWidth < 760 ? gToX(Math.min(4, Math.max(1, S.rider))) : 0, 0.088, 0.01], [0, 0.15, 1], 0.12, () => { near = false; peek.btns[0].textContent = 'اقترب من المسطرة'; back(); }); peek.btns[0].textContent = '↩ انظر إلى الميزان كاملاً'; ui.status('اقرأ التدريجة المقابلة لـ<b>الطرف الأيسر</b> للراكب (الخط الأحمر). كل قسم صغير \u20660.2 g\u2069.'); }
          else { back(); peek.btns[0].textContent = 'اقترب من المسطرة'; }
        } }]);
        A.putObj = (k) => {
          if (!S.calibrated) { ui.status('انقل الراكب أولاً إلى خط الصفر، واضبط برغي التوازن حتى يشير المؤشر إلى منتصف لوحة التدريج.'); objSel.set(-1); return; }
          if (S.obj >= 0 && S.obj !== k) return ui.status('في الكفة اليسرى شيء من قبل. انقر عليه أولاً لتنزله (أو انقر «أنزِل الجسم والأثقال وأعِد ضبط التوازن»).');
          S.obj = k; objSel.set(k); rebuildContent(); ui.status(`وُضع في الكفة اليسرى: ${OBJECTS[k].name}. انقل بالملقط الأثقال من العلبة إلى الكفة اليمنى <b>من الأكبر إلى الأصغر</b> (انقر على الثقل في العلبة).`);
        };
        A.takeObj = () => { if (S.obj < 0) return; if (S.onRight.length) return ui.status('أعِد أولاً أثقال الكفة اليمنى إلى العلبة.'); S.obj = -1; objSel.set(-1); rebuildContent(); };
        A.addW = (w) => { if (S.obj < 0) return ui.status('ضع أولاً الجسم المراد قياسه في الكفة اليسرى (انقر على الشيء الموجود على الطاولة).'); if (S.onRight.filter((x) => x === w).length >= WEIGHTS.filter((x) => x === w).length) return ui.status(`نفدت أثقال ${w} غ.`); S.onRight.push(w); rebuildContent(); };
        A.removeW = (i) => { S.onRight.splice(i, 1); rebuildContent(); };
        const objSel = seg('ضع الجسم المراد قياسه في الكفة اليسرى (أو انقر على الشيء الموجود على الطاولة)', OBJECTS.map((o) => o.name), (_, k) => A.putObj(k));
        objSel.set(-1);
        const wBtns = WEIGHTS.map((w) => h('button', { onclick: () => A.addW(w) }, `+${w} g`));
        const clear = buttons([{ text: 'أزِل آخر ثقل وضعته', ghost: true, onClick: () => { S.onRight.pop(); rebuildContent(); } }]);
        const tb = table(['الجسم', 'الأثقال / غ', 'الراكب / غ', 'الكتلة / غ']);
        const rec = buttons([{ text: 'اقرأ وسجّل', onClick: () => {
          if (S.obj < 0) return;
          if (!settled()) return ui.status('الذراع ما زال يتأرجح؛ انتظر حتى يتوقف المؤشر ثم اقرأ.');
          if (S.nutAfterLoad) return ui.status('ضبطت برغي التوازن أثناء الوزن قبل قليل، فالنتيجة غير دقيقة. أنزِل الجسم والأثقال، واضبط التوازن من جديد ثم زِن.');
          if (Math.abs(imbal()) > TICK / 2 + 1e-9) return ui.status(`المؤشر ${pointerDir()}، والذراع لم يتوازن بعد: ${imbal() > 0 ? 'الكفة اليمنى أخف؛ أضف ثقلاً أو حرّك الراكب نحو اليمين' : 'الكفة اليمنى أثقل؛ أزِل ثقلاً أو حرّك الراكب نحو اليسار'}.`);
          const m = rightMass() + S.rider;
          const o = OBJECTS[S.obj];
          // 学生自己读：砝码的总质量 + 游码左端对着的刻度
          if (!S.answered) {
            const opts = [...new Set([m, rightMass() + S.rider + 0.2, rightMass() + (5 - S.rider), rightMass()].map((x) => +x.toFixed(1)))].slice(0, 3).sort(() => Math.random() - 0.5);
            pick.btns.forEach((b, j) => { b.hidden = j >= opts.length; if (b.hidden) return; b.textContent = `${opts[j].toFixed(1)} g`; b.onclick = () => {
              if (opts[j] !== +m.toFixed(1)) return ui.status(opts[j] === +rightMass().toFixed(1) ? 'لا تنسَ أن تضيف قراءة الراكب.' : 'اقرأ التدريجة المقابلة لـ<b>الطرف الأيسر</b> للراكب (كل قسم صغير \u20660.2 g\u2069)، ثم أضف كتل كل الأثقال في الكفة اليمنى. يمكنك «الاقتراب من المسطرة».');
              pick.el.hidden = true; S.answered = true; out.reveal('m'); rec.btns[0].click(); S.answered = false;
            }; });
            pick.el.hidden = false; S.guard?.arm();
            return ui.status('عُدّ الأثقال في الكفة اليمنى، ثم اقرأ الراكب: <b>كم كتلة الجسم؟</b>');
          }
          const old = S.rows.findIndex((r) => r.name === o.name);
          const row = { name: o.name, w: rightMass(), r: S.rider, m };
          if (old >= 0) S.rows[old] = row; else S.rows.push(row);
          tb.clear();
          for (const r of S.rows) tb.add([r.name, r.w, r.r.toFixed(1), r.m.toFixed(1)]);
          ui.status(`كتلة ${o.name} = \u2066${rightMass()} g + ${S.rider.toFixed(1)} g = <b>${m.toFixed(1)} g</b>\u2069. ${old >= 0 ? '(أُعيد الوزن وصُحّحت القيمة)' : ''}`);
          if (S.rows.length >= 2) G.goal.done('two');
        } }, { text: 'أنزِل الجسم والأثقال وأعِد ضبط التوازن', ghost: true, onClick: () => { S.obj = -1; S.onRight = []; S.nutAfterLoad = false; S.calibrated = false; S.stage = 'setup'; rebuildContent(); objSel.set(-1); rid.set(0, true); ui.status('أعِد الراكب إلى الصفر، واضبط برغي التوازن حتى يتوازن الذراع.'); } }]);
        const pick = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        pick.el.hidden = true;
        S.guard = guard(pick.el, () => `${S.obj}|${S.onRight.join()}|${S.rider}|${S.nut}`, () => { ui.status('تغيّر ما في الكفتين أو الأثقال أو الراكب، فأُلغي سؤال القراءة السابق. اقرأ بعد أن يتوازن الميزان.'); });     // 条件变了，待答的题作废
        ui.controls.append(h('div', { class: 'bar-title' }, '① ضبط الميزان'), rid.el, peek.el, nut.el,
          h('div', { class: 'bar-title' }, '② الوزن'), objSel.el, h('div', { class: 'ctl-label' }, 'أضف الأثقال إلى الكفة اليمنى (من الأكبر إلى الأصغر؛ ويمكنك النقر على الأثقال في العلبة مباشرة)'), h('div', { class: 'seg', style: 'margin-bottom:8px' }, wBtns), clear.el, out.el, rec.el, pick.el);
        ui.data.append(tb.el);
        G = { out, ui, goal: goals(ui, [['cal', 'أعِد الراكب إلى الصفر، واضبط برغي التوازن حتى يتوازن الذراع'], ['two', 'زِن جسمين']]) };
        this._G = G;
        ui.status('ذراع الميزان غير متوازن: المؤشر منحرف إلى جهة. اضبط الميزان أولاً.');
      },
      debug: { S },
      update(dt) { S.guard?.check();
        // 横梁转动：I·α = τ − mg·d·sinθ（横梁重心略低于支点，自己会回到平衡）− c·ω
        const target = Math.max(-0.2, Math.min(0.2, imbal() * THETA_PER_G));
        S.w += (-(S.angle - target) * 16 - S.w * 2.6) * dt;
        S.angle += S.w * dt;
        if (Math.abs(S.angle) > 0.2) { S.angle = Math.sign(S.angle) * 0.2; S.w = 0; }   // 碰到限位
        beam.rotation.z = S.angle;
        for (const p of pans) {
          const x = p.side * ARM * Math.cos(S.angle), y = 0.1 + p.side * ARM * Math.sin(S.angle);
          p.position.set(x, y + PAN_UP, 0);
        }
        rider.position.x = gToX(S.rider);     // 游码左端对准读数
        nuts.forEach((n) => (n.position.x = n.position.x > 0 ? ARM + NUT_C + S.nut * NUT_TRAVEL : -(ARM + NUT_C) + S.nut * NUT_TRAVEL));
        tN.loc(group, 0, 0.1 + NEEDLE + 0.012, 0.01).text(`المؤشر ${pointerDir()}`);
        const G = this._G;
        if (!G) return;
        G.out.set('p', pointerDir());
        G.out.set('m', rightMass() + S.rider, 1);
        if (!S.calibrated && S.obj < 0 && !S.onRight.length && S.rider === 0 && Math.abs(imbal()) <= TICK / 2 && settled()) {
          S.calibrated = true; G.goal.done('cal'); G.ui.status('توازن الذراع، والمؤشر يشير إلى منتصف لوحة التدريج. ضع الآن في الكفة اليسرى الجسم الذي تريد وزنه.');
        }
      },
    };
  },
};
