// 图8.2-3 探究二力平衡的条件。光滑的水平桌面上放一辆小车，两端的细绳跨过桌边的定滑轮挂着托盘，往托盘里加钩码。
//   1 两边钩码质量不相等 → 小车向重的一边加速运动；2 相等 → 小车保持静止（推一下，就保持匀速直线运动）；
//   3 相等，但把小车扭转一个角度后释放 → 两个拉力不在同一直线上，小车转回来。
// 物理：整体 a = (m右 − m左)g / (M + m左 + m右)；扭转后两根绳的拉力对小车中心有力矩，使它转回来（有阻尼）。
import * as THREE from 'three';
import { buttons, goals, note, readout, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, inked, hull, arrow, MAGENTA } from '../live/ink.js';

const G = 9.8, MC = 0.2, MP = 0.01, MW = 0.05;   // 小车、托盘、每个钩码的质量（kg）
const TY = 0.22, HALF = 0.2, PX = HALF + 0.016;   // 桌面高度、桌面半长、滑轮位置
const D = 0.045, HOOKY = TY + 0.022, PR = 0.012;  // 小车挂钩离中心、挂钩高度、滑轮半径

export default {
  id: 'twoforce',
  fig: '',
  title: 'دراسة شرط توازن قوتين',
  stampText: 'استقصاء',
  predict: {
    q: 'كتلتا الأثقال في الكفتين متساويتان، والعربة ساكنة.<br>إذا <b>أدرنا العربة بزاوية</b> على الطاولة ثم أفلتناها، فإن العربة…',
    hint: 'القوى والتوازن · دراسة توازن جسم تحت تأثير عدة قوى',
    options: ['تبقى في الوضع الذي أُديرت إليه', 'تدور عائدة', 'تستمر في الدوران'],
    answer: 1,
  },
  conclusion: {
    page: 29, rect: [62, 302, 360, 368],        // 课本第 25 页
    quote: 'إذا أثّرت في جسم واحد قوتان متساويتان شدةً ومتعاكستان جهةً ولهما حامل واحد، فإن القوتين متوازنتان. وهذا هو شرط توازن قوتين.',
    why: 'عندما تكون الأثقال في الجهتين غير متساوية، تكون قوتا الشد غير متساويتين، فتتسارع العربة نحو جهة القوة الأكبر؛ وعندما تتساوى، تخضع العربة لقوتي شد متساويتين ومتعاكستين، فتبقى ساكنة؛ وإذا دفعناها تتابع حركتها مستقيمة منتظمة، وهذه أيضاً حالة توازن. وإذا أدرنا العربة بزاوية، فإن القوتين مع أنهما متساويتان ومتعاكستان، لا يكون لهما حامل واحد، فتديران العربة حتى تعود القوتان إلى حامل واحد.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag }) {
    const group = new THREE.Group();
    const wood = paint(0xe9d7b0), woodD = paint(0xcdb68a);
    // 桌子
    const top = inked(new THREE.Mesh(new THREE.BoxGeometry(HALF * 2, 0.012, 0.1), wood), { width: 1.3 });
    top.position.y = TY - 0.006;
    const apron = inked(new THREE.Mesh(new THREE.BoxGeometry(HALF * 1.7, 0.02, 0.08), woodD), { width: 1.1 });
    apron.position.y = TY - 0.022;
    group.add(top, apron);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const leg = inked(new THREE.Mesh(new THREE.BoxGeometry(0.014, TY - 0.012, 0.014), woodD), { width: 1.1 });
      leg.position.set(sx * HALF * 0.8, (TY - 0.012) / 2, sz * 0.03);
      group.add(leg);
    }
    // 滑轮
    const pulleys = [-1, 1].map((s) => {
      const g = new THREE.Group();
      const wheel = hull(new THREE.Mesh(new THREE.CylinderGeometry(PR, PR, 0.006, 24), paint(0xc8cdd4)), 0.0012);
      wheel.rotation.x = Math.PI / 2;
      const brk = inked(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.006, 0.014), paint(0x8f99a8)), { width: 1 });
      brk.position.set(-s * 0.01, -PR - 0.003, 0);
      g.add(wheel, brk);
      g.position.set(s * PX, HOOKY - PR, 0);
      group.add(g);
      return { g, wheel };
    });
    // 小车
    const cart = new THREE.Group();
    const body = inked(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.018, 0.04), paint(0xe3a86a)), { width: 1.3 });
    body.position.y = 0.017;
    cart.add(body);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const w = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.005, 18), paint(0xdfe3e8)), 0.0012);
      w.rotation.x = Math.PI / 2; w.position.set(sx * 0.024, 0.008, sz * 0.022);
      cart.add(w);
    }
    for (const sx of [-1, 1]) { const hk = new THREE.Mesh(new THREE.TorusGeometry(0.004, 0.001, 6, 12, Math.PI * 1.5), paint(0x8f99a8)); hk.position.set(sx * (D - 0.002), HOOKY - TY, 0); cart.add(hk); }
    group.add(cart);
    // 绳子
    const strings = [0, 1].map(() => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0x3a3f4e })); group.add(l); return l; });
    // 托盘 + 钩码
    const pans = [-1, 1].map((s) => {
      const g = new THREE.Group();
      const disc = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.003, 24), paint(0xc8cdd4)), 0.001);
      const cone = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([0, 1, 2].flatMap((k) => { const a = (k / 3) * Math.PI * 2; return [new THREE.Vector3(0, 0.035, 0), new THREE.Vector3(Math.cos(a) * 0.02, 0.002, Math.sin(a) * 0.02)]; })), new THREE.LineBasicMaterial({ color: 0x3a3f4e }));
      g.add(disc, cone);
      const ws = Array.from({ length: 6 }, (_, k) => { const m = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 18), paint(0x8a93a3)), 0.001); m.position.y = 0.0075 + k * 0.0125; g.add(m); return m; });
      group.add(g);
      return { g, ws, s };
    });
    const arrows = [arrow(MAGENTA, 0.0022), arrow(MAGENTA, 0.0022)];
    arrows.forEach((a) => group.add(a));
    const fTags = [tag('', 'pill'), tag('', 'pill')];

    const S = { n: [2, 1], x: 0, v: 0, th: 0, w: 0, held: true, seen: new Set(), still: 0, pushed: false, twisted: false, lastX: 0, lastT: 0, vx: 0 };
    // 桌子前沿一盒钩码：拖一个到托盘上就加一个；从托盘上拖走最上面那个就减一个
    const boxW = inked(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.008, 0.026), new THREE.MeshLambertMaterial({ color: 0x6b4a2b })), { width: 1 });
    boxW.position.set(-0.13, TY + 0.004, 0.036);
    const spare = Array.from({ length: 4 }, (_, k) => { const m = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 18), paint(0x8a93a3)), 0.001); m.position.set(-0.154 + k * 0.016, TY + 0.014, 0.036); return m; });
    group.add(boxW, ...spare);
    const fw = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.012, 18), paint(0x8a93a3)), 0.001);   // 正被拖着的那个钩码
    fw.visible = false; group.add(fw);
    // 按着小车的手（一开始按着，松手小车才开始动）
    const hand = hull(new THREE.Mesh(new THREE.SphereGeometry(0.011, 14, 10), paint(0xf1c7a2)), 0.0012);
    hand.scale.set(1.4, 0.7, 1); group.add(hand);
    tag('ثقل (50 غ)', 'pill').loc(group, -0.13, TY + 0.005, 0.06);
    let W = null;
    // 绳的拉力：静止或匀速时等于托盘和钩码的重力；加速时不等（下落的一边拉力小于 mg，被拉起的一边大于 mg）
    const tension = (k) => {
      const mL = S.n[0] * MW + MP, mR = S.n[1] * MW + MP, m = k ? mR : mL;
      const free = !S.held && Math.abs(S.x) < 0.079;
      const a = free ? ((mR - mL) * G) / (MC + mL + mR) : 0;     // 向右为正
      return k ? m * (G - a) : m * (G + a);
    };
    let grab = null, fwFrom = null;
    const dropWeight = () => {
      fw.visible = false;
      const k = [0, 1].find((i) => fw.position.distanceTo(pans[i].g.position.clone().add(new THREE.Vector3(0, 0.03, 0))) < 0.065);
      if (k != null && S.n[k] < 6) { S.n[k]++; S.still = 0; S.pushed = false; W?.status(`أُضيف ثقل إلى الكفة ${k ? 'اليمنى' : 'اليسرى'}: في الكفة اليسرى ${S.n[0]}، وفي اليمنى ${S.n[1]}. ${S.held ? 'انقر على العربة لتفلتها.' : ''}`); }
      else if (fwFrom == null) W?.status('اسحب الثقل إلى <b>الكفة</b> اليسرى أو اليمنى وأفلته.');
    };
    const pointer = draggable(group, [
      // 小车：按住拖——左右拖是移动它，往前后拖是扭转它；松手时有速度就是“推了一下”
      { obj: body, plane: 'xz', offset: TY + 0.02, hint: () => (S.held ? 'انقر لتفلتها؛ اضغط واسحب لتحريك العربة أو إدارتها' : 'اضغط واسحب: لتحريك العربة أو إدارتها؛ وحرّكها بسرعة لتدفعها'),
        onStart: (p) => { grab = p ? p.clone() : null; S.held = true; S.v = 0; S.w = 0; S.lastX = S.x; S.lastT = performance.now(); S.vx = 0; },
        onDrag: (p) => {
          if (!grab) return;
          const now = performance.now(), nx = clamp(p.x - grab.x + S.lastX * 0 + (S.dragX0 ?? (S.dragX0 = S.x)), -0.08, 0.08);
          S.vx = S.vx * 0.6 + ((nx - S.x) / Math.max(0.008, (now - S.lastT) / 1000)) * 0.4; S.lastT = now;
          S.x = nx;
          S.th = clamp(Math.atan2(-(p.z - grab.z) * 1.5, 0.05), -0.9, 0.9);
        },
        onEnd: (moved) => {
          S.dragX0 = undefined; grab = null; S.held = false; S.still = 0;
          if (moved && Math.abs(S.vx) > 0.02) { S.v = clamp(S.vx * 0.6, -0.08, 0.08); S.pushed = true; S.pushT = 0; W?.status('دفعتها قليلاً؛ انظر كيف تتحرك بعد الإفلات.'); }
          if (Math.abs(S.th) > 0.15) { S.twisted = true; W?.status('أفلتّها بعد الإدارة؛ انظر كيف تتحرك العربة.'); }
          else if (!moved) W?.status('أفلتّ العربة؛ انظر كيف تتحرك.');
        } },
      // 钩码：从盒子里拖一个到托盘上
      { obj: boxW, plane: 'xy', offset: 0, hint: 'اسحب ثقلاً إلى الكفة',
        onStart: (p) => { fwFrom = null; fw.visible = true; if (p) fw.position.copy(p); },
        onDrag: (p) => fw.position.copy(p), onEnd: () => dropWeight() },
      ...spare.map((m) => ({ obj: m, plane: 'xy', offset: 0, hint: 'اسحبه إلى الكفة', onStart: (p) => { fwFrom = null; fw.visible = true; if (p) fw.position.copy(p); }, onDrag: (p) => fw.position.copy(p), onEnd: () => dropWeight() })),
      // 托盘：拖走最上面的一个钩码
      ...[0, 1].map((k) => ({ obj: pans[k].g, plane: 'xy', offset: 0, hint: () => (S.n[k] ? 'اسحب الثقل العلوي بعيداً' : 'الكفة (10 غ)'),
        onStart: (p) => { if (!S.n[k]) { fwFrom = -1; return; } S.n[k]--; S.still = 0; S.pushed = false; fwFrom = k; fw.visible = true; if (p) fw.position.copy(p); },
        onDrag: (p) => { if (fw.visible) fw.position.copy(p); },
        onEnd: () => { if (fwFrom === -1) return; const was = fwFrom; dropWeight(); fwFrom = null; if (was != null && !fw.visible) W?.status(`أُزيل ثقل: في الكفة اليسرى ${S.n[0]}، وفي اليمنى ${S.n[1]}.`); } })),
    ], { tip: tag('', 'pill') });

    const layout = () => {
      cart.position.set(S.x, TY, 0);
      cart.rotation.y = S.th;
      hand.visible = S.held; hand.position.set(S.x, TY + 0.03, 0.01);
      const c = Math.cos(S.th), sn = Math.sin(S.th);
      for (let k = 0; k < 2; k++) {
        const s = k ? 1 : -1;
        const hook = new THREE.Vector3(S.x + s * D * c, HOOKY, -s * D * sn);
        const ptop = new THREE.Vector3(s * PX, HOOKY, 0), side = new THREE.Vector3(s * (PX + PR), HOOKY - PR, 0);
        const horiz = hook.distanceTo(ptop);
        const panY = 0.105 + (horiz - (PX - D));    // 绳长不变：水平段变短，多出来的绳子垂下去，托盘就下降
        const panTop = new THREE.Vector3(s * (PX + PR), panY + 0.035, 0);
        const pos = strings[k].geometry.attributes.position;
        pos.setXYZ(0, hook.x, hook.y, hook.z); pos.setXYZ(1, ptop.x, ptop.y, ptop.z); pos.setXYZ(2, panTop.x, panTop.y, panTop.z);
        pos.needsUpdate = true;
        void side;
        pans[k].g.position.set(s * (PX + PR), panY, 0);
        pans[k].ws.forEach((m, i) => (m.visible = i < S.n[k]));
        // 力的示意：画在小车的挂钩上，沿绳子方向
        const dir = ptop.clone().sub(hook).normalize();
        const F = tension(k);
        arrows[k].set(hook.clone().setY(HOOKY + 0.012), dir.multiplyScalar(0.02 + F * 0.03));
        fTags[k].loc(group, hook.x + s * 0.05, HOOKY + 0.035, hook.z).text(`F${k ? '₂' : '₁'} = ${F.toFixed(2)} N`);
      }
    };
    layout();

    return {
      group,
      size: { w: 0.5, d: 0.12, h: 0.26 },
      view: { elev: 22, azim: 0, lookY: 0.45, margin: 1.05 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 'm', label: 'أثقال الكفة اليسرى / اليمنى', span: true }, { key: 's', label: 'العربة', span: true }]);
        const add = (k, d) => () => { S.n[k] = clamp(S.n[k] + d, 0, 6); S.still = 0; S.pushed = false; S.seen.delete('_'); ui.status(`في الكفة اليسرى ${S.n[0]} أثقال، وفي اليمنى ${S.n[1]}. راقب العربة…`); };
        const b1 = buttons([{ text: 'الكفة اليسرى +1', ghost: true, onClick: add(0, 1) }, { text: 'الكفة اليسرى −1', ghost: true, onClick: add(0, -1) }, { text: 'الكفة اليمنى +1', ghost: true, onClick: add(1, 1) }, { text: 'الكفة اليمنى −1', ghost: true, onClick: add(1, -1) }]);
        const b3 = buttons([
          { text: 'أفلِت / أمسك العربة', ghost: true, onClick: () => { S.held = !S.held; S.v = 0; S.still = 0; } },
          { text: 'أعِد العربة إلى الوسط', ghost: true, onClick: () => { S.x = 0; S.v = 0; S.th = 0; S.w = 0; S.still = 0; S.pushed = false; S.held = true; } },
          { text: 'ادفع العربة قليلاً', ghost: true, onClick: () => { S.held = false; S.v = 0.04; S.pushed = true; S.pushT = 0; } },
          { text: 'أدِر العربة ثم أفلتها', ghost: true, onClick: () => { S.held = false; S.th = 0.6; S.w = 0; S.twisted = true; } },
        ]);
        ui.controls.append(b1.el, b3.el);
        ui.controls.append(note('كل ثقل 50 غ، والكفة 10 غ. يمكنك أيضاً العمل باليد مباشرة: <b>اسحب الأثقال من العلبة على الطاولة إلى الكفة</b> (واسحبها من الكفة لتنقصها). و<b>اضغط على العربة</b> لتحريكها، واسحبها للأمام أو للخلف لتديرها، ثم أفلتها وانظر كيف تتحرك؛ واضغط عليها وحرّكها بسرعة إلى الجانب لتدفعها.'), out.el);
        // 每种情况的观察记进表里；四种都做过以后，学生自己说出二力平衡的条件
        const tb = table(['شدة القوتين', 'هل لهما حامل واحد', 'حال العربة'], { note: 'سطح الطاولة أملس، ويمكن إهمال قوة الاحتكاك المؤثرة في العربة.' });
        ui.data.append(tb.el);
        const law = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        law.el.hidden = true;
        ui.controls.prepend(law.el);
        const LAW = ['متساويتان شدةً، ومتعاكستان جهةً، ولهما حامل واحد', 'يكفي أن تتساويا شدةً، ولا تهم الجهة ولا الحامل', 'متعاكستان جهةً ولهما حامل واحد، ولا يلزم أن تتساويا شدةً'];
        W = { row: (cells) => tb.add(cells), askLaw: () => {
          const sh = [0, 1, 2].sort(() => Math.random() - 0.5);
          law.btns.forEach((b, j) => { b.textContent = LAW[sh[j]]; b.onclick = () => { if (sh[j]) return ui.status('قارن الجدول: في أي الأسطر بقيت العربة ساكنة أو بسرعة ثابتة؟ وما المشترك بين القوتين في تلك الأسطر؟'); law.el.hidden = true; W.goal.done('law'); ui.status('صحيح: إذا أثّرت في جسم واحد قوتان <b>متساويتان شدةً ومتعاكستان جهةً ولهما حامل واحد</b>، فإن القوتين متوازنتان.'); }; });
          law.el.hidden = false; ui.status('رأيت الحالات الأربع. قارن الجدول: متى تكون العربة في حالة توازن؟ وما الشرط الذي تحققه القوتان المؤثرتان فيها عندئذ؟');
        }, out, status: (m) => ui.status(m), goal: goals(ui, [['unequal', 'كتلتا الأثقال في الكفتين غير متساويتين'], ['equal', 'كتلتا الأثقال في الكفتين متساويتان'], ['twist', 'عند تساوي الكتلتين، أدِر العربة بزاوية ثم أفلتها'], ['push', '(عند التوازن) ادفع العربة قليلاً وانظر كيف تتحرك'], ['law', 'اذكر شرط توازن قوتين بالاستناد إلى التسجيل']]) };
        ui.status('سطح الطاولة أملس. أنت تمسك العربة الآن: في الكفة اليسرى ثقلان، وفي اليمنى ثقل واحد. <b>انقر على العربة</b> لتفلتها، وانظر كيف تتحرك.');
      },
      update(dt) {
        if (W && !S.askedLaw && ['unequal', 'equal', 'twist', 'push'].every((k) => S.seen.has(k))) { S.lawT = (S.lawT || 0) + dt; if (S.lawT > 2.5) { S.askedLaw = true; W.askLaw(); } }     // 最后一个现象看完 2.5 s 再问
        const h = Math.min(dt, 1 / 30) * 0.6;     // 慢放
        const T1 = tension(0), T2 = tension(1);
        const mL = S.n[0] * MW + MP, mR = S.n[1] * MW + MP;
        if (!S.held) {
          // 直线运动
          const a = ((mR - mL) * G) / (MC + mL + mR);
          S.v += a * h;
          S.x += S.v * h;
          const lim = 0.08;          // 桌面两端有挡板
          if (Math.abs(S.x) > lim) { S.x = Math.sign(S.x) * lim; S.v = 0; }
          // 转动：τ = −(T₁ + T₂)·D·sinθ，阻尼让它停下来
          const I = (MC * 0.08 * 0.08) / 12;
          const tau = -(T1 + T2) * D * Math.sin(S.th);
          S.w += (tau / I) * h * 0.04 - S.w * 3 * h;
          S.th += S.w * h;
        }
        layout();
        const eq = S.n[0] === S.n[1];
        const moving = Math.abs(S.v) > 0.003;
        W?.out.set('m', `${S.n[0]} (${(mL * 1000).toFixed(0)} غ) / ${S.n[1]} (${(mR * 1000).toFixed(0)} غ)`);
        W?.out.set('s', S.held ? 'أنت تديرها' : Math.abs(S.w) > 0.05 ? 'تدور' : moving ? (eq ? 'حركة مستقيمة منتظمة' : `تتسارع نحو ${S.v > 0 ? 'اليمين' : 'اليسار'}`) : Math.abs(S.x) > 0.079 ? 'اصطدمت بالحاجز على حافة الطاولة' : 'ساكنة');
        if (!W) return;
        if (!eq && moving && Math.abs(S.v) > 0.03 && !S.seen.has('unequal')) { S.seen.add('unequal'); W.goal.done('unequal'); W.row([`غير متساويتين (الأثقال في ${T1 > T2 ? 'اليسار' : 'اليمين'} أكثر)`, 'نعم', 'تتسارع نحو جهة القوة الأكبر، فتتغير حالتها الحركية']); W.status(`كتلتا الأثقال في الجهتين غير متساويتين: \u2066F₁ = ${T1.toFixed(2)} N\u2069، \u2066F₂ = ${T2.toFixed(2)} N\u2069. تتسارع العربة نحو جهة القوة <b>الأكبر</b>، فتتغير حالتها الحركية؛ أي أنها غير متوازنة.`); }
        if (eq && !moving && !S.held && Math.abs(S.th) < 0.02 && Math.abs(S.x) < 0.075) { S.still += dt; if (S.still > 1.2 && !S.seen.has('equal')) { S.seen.add('equal'); W.goal.done('equal'); W.row([`متساويتان (كل منهما \u2066${T1.toFixed(2)} N\u2069)`, 'نعم', 'تبقى ساكنة']); W.status(`الجهتان متساويتان: \u2066F₁ = F₂ = ${T1.toFixed(2)} N\u2069، والقوتان متعاكستان ولهما حامل واحد، فتبقى العربة <b>ساكنة</b>. جرّب الآن أن تدفعها، أو تديرها.`); } }
        if (S.twisted && eq && Math.abs(S.th) < 0.05 && Math.abs(S.w) < 0.1 && !S.held) { S.twisted = false; if (!S.seen.has('twist')) { S.seen.add('twist'); W.goal.done('twist'); W.row(['متساويتان', 'بعد الإدارة <b>ليس</b> لهما حامل واحد', 'تدور عائدة حتى يصبح للقوتين حامل واحد']); W.status('بعد الإدارة تكون القوتان متساويتين ومتعاكستين، لكن <b>ليس لهما حامل واحد</b>؛ فتدور العربة عائدة، ولا تتوقف حتى يعود للقوتين حامل واحد.'); } }
        if (S.pushed && eq) { S.pushT += dt; if (S.pushT > 1.5 && moving && !S.seen.has('push')) { S.seen.add('push'); W.goal.done('push'); W.row(['متساويتان', 'نعم', 'بعد الدفع تتابع حركة مستقيمة منتظمة']); W.status('عند التوازن ندفعها قليلاً: تتابع العربة (قبل أن تصطدم بالحاجز) <b>حركة مستقيمة منتظمة</b>؛ وهذه أيضاً حالة توازن، فحالتها الحركية لم تتغير.'); } }
      },
      debug: { S, body, spare, pans, fw },
    };
  },
};
