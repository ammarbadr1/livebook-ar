import { protractorTexture } from './kit/protractor.js';
// 图4.4-3 光的折射 + 图4.4-1 让硬币出现。只有世界内界面：所有操作都是场景里的实物。
//   ① 激光射入水中：拖激光笔绕入射点 O 转（拖进水里就是“从水中射入空气”），或用实验板上的选项；
//   ② 让硬币出现：往杯里加水。两个小实验之间像立体书一样折叠切换。
// 坐标：竖直面 xy，水面 y = Y0，入射点 O = (0, Y0)。激光笔的位置用极角 φ 表示：从 +y 量起，左负右正。
import * as THREE from 'three';
import { beaker } from './kit/props.js';
import { OpticsScene, RayView, laserPen } from './kit/optics.js';
import { draggable, clamp, deg } from './kit/interact.js';
import { popup } from './kit/world.js';
import { seg, readout, buttons, table, goals, note } from './kit/ui.js';
import { paint, inked, polyline, hull } from '../live/ink.js';

const N_WATER = 1.33;
const TW = 0.3, TD = 0.12, TH = 0.11;   // 水槽
const Y0 = TH + 0.004;                   // 水面高度
const RA = 0.11, RW = 0.095;             // 激光笔离 O 的距离：空气中 / 水中
const onScale = (x, y) => new THREE.Vector3(x, y, 0);

// 从水面交点沿原方向截短线段，保留量角器上读出的夹角。
function visibleRayEnd(start, end) {
  const dx = end.x - start.x, dy = end.y - start.y;
  const tx = dx ? ((dx > 0 ? TW / 2 : -TW / 2) - start.x) / dx : Infinity;
  const ty = dy ? ((dy > 0 ? Y0 + 0.16 : 0.003) - start.y) / dy : Infinity;
  const t = Math.min(1, tx, ty);
  return { x: start.x + t * dx, y: start.y + t * dy };
}

const CRIT = Math.asin(1 / N_WATER) / deg;

export default {
  id: 'refraction',
  fig: '',
  title: 'انكسار الضوء',
  stampText: 'رصد',
  predict: {
    q: 'نوجّه حزمة ليزر من الهواء إلى الماء بشكل مائل. ماذا يحدث للضوء عند سطح الماء؟',
    options: ['يتابع سيره على استقامته', 'ينحرف مبتعداً عن الناظم', 'ينحرف مقترباً من الناظم'],
    answer: 2,
  },
  worldTable: { headers: ['زاوية الورود', 'زاوية الانكسار', 'مسار الضوء'], cols: [0.3, 0.3, 0.4] },
  conclusion: {
    page: 110, rect: [160, 324, 462, 472],      // 课本第 104 页：“当光从空气斜射入水中……光路可逆。”
    quote: 'عندما ينتقل الضوء من الهواء إلى الماء بشكل مائل يتغير اتجاه انتشاره، وتُسمّى هذه الظاهرة انكسار الضوء.',
    why: 'عندما ينتقل الضوء من الهواء إلى الماء بشكل مائل، ينحرف الشعاع المنكسر مقترباً من الناظم، فتكون <b>زاوية الانكسار أصغر من زاوية الورود</b>؛ وإذا ازدادت زاوية الورود ازدادت زاوية الانكسار أيضاً. وإذا سقط الضوء على الماء عمودياً لا يتغير اتجاه انتشاره. وفي الانكسار يكون <b>مسار الضوء عكوساً</b>. انظر إلى قطعة النقود في الماء: عندما ينتقل الضوء المنعكس عنها من الماء إلى الهواء بشكل مائل، تكون زاوية الانكسار أكبر من زاوية الورود، والعين ترى على امتداد الشعاع المنكسر خيالاً وهمياً <b>أعلى</b> من الموضع الحقيقي؛ لذا يبدو الماء أقل عمقاً مما هو في الحقيقة.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back, camera }) {
    const group = new THREE.Group();
    const laserScene = new THREE.Group(), coinScene = new THREE.Group();
    group.add(laserScene, coinScene);
    // 硬币小实验放大一些，和水槽差不多大；在同一个位置原地切换，镜头和实验板都不动
    const coinInner = new THREE.Group();
    coinInner.scale.setScalar(1.7);
    coinInner.position.set(-0.03, 0, 0);
    coinScene.add(coinInner);

    // ======================= ① 激光射入水中 =======================
    const tank = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(TW, TH + 0.04, TD), paint(0xdff1f8, { transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }));
    box.position.y = TH / 2 + 0.02;
    box.renderOrder = 6;
    inked(box, { width: 1.3, color: 0x5d7f95 });
    const water = new THREE.Mesh(new THREE.BoxGeometry(TW - 0.004, TH, TD - 0.004), paint(0xb9dcec, { transparent: true, opacity: 0.42, depthWrite: false }));
    water.position.y = TH / 2 + 0.002;
    water.renderOrder = 5;
    const surf = new THREE.Mesh(new THREE.PlaneGeometry(TW - 0.004, TD - 0.004), new THREE.MeshBasicMaterial({ color: 0x7cc2e2, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
    surf.rotation.x = -Math.PI / 2;
    surf.position.y = Y0;
    tank.add(box, water, surf);
    laserScene.add(tank);
    // 法线（虚线）
    const normal = polyline([onScale(0, 0.01), onScale(0, Y0 + 0.13)], { dashed: true, color: 0x1d2433, width: 1.4, dash: 0.008, gap: 0.006 });
    normal.material.transparent = true;
    normal.renderOrder = 18;
    laserScene.add(normal);
    // 量角器：一块竖直的圆形刻度盘，圆心在入射点，0° 在法线上，每 1° 一小格、10° 标数字（课本实验里用光屏上的量角器读角）
    const protTex = protractorTexture();
    const prot = new THREE.Mesh(new THREE.CircleGeometry(0.075, 64), new THREE.MeshBasicMaterial({ map: protTex, transparent: true, depthWrite: false }));
    prot.position.copy(onScale(0, Y0)); prot.renderOrder = 1;
    laserScene.add(prot);
    const tN = tag('الناظم', 'pill');
    // 激光笔 + 幽灵笔（光路可逆的提示）
    const pen = laserPen();
    laserScene.add(pen);
    const rays = new RayView({ width: 2.4, glow: 9 });
    const weak = new RayView({ width: 1.2, glow: 3 });
    weak.core.material.opacity = 0.35;
    laserScene.add(rays.group, weak.group);
    const arcs = new THREE.Group();
    laserScene.add(arcs);
    const tI = tag('', 'mag'), tR = tag('', 'mag');
    const sc = new OpticsScene();
    sc.media.push({ poly: [{ x: -TW / 2, y: 0.002 }, { x: TW / 2, y: 0.002 }, { x: TW / 2, y: Y0 }, { x: -TW / 2, y: Y0 }], n: N_WATER });

    // ======================= ② 让硬币出现 =======================
    // 不透明的瓷杯（课本：从杯沿刚好看不到杯底的硬币——杯子必须不透明）
    const CR = 0.035, CH = 0.07, WALL = 0.003;
    const cup = new THREE.Group();
    const prof = [new THREE.Vector2(0.001, 0), new THREE.Vector2(CR, 0), new THREE.Vector2(CR, CH), new THREE.Vector2(CR - WALL, CH), new THREE.Vector2(CR - WALL, WALL), new THREE.Vector2(0.001, WALL)];
    const porcelain = inked(new THREE.Mesh(new THREE.LatheGeometry(prof, 48), paint(0xf4f0e6, { side: THREE.DoubleSide })), { width: 1.3, angle: 60 });
    const bandRing = new THREE.Mesh(new THREE.CylinderGeometry(CR + 0.0003, CR + 0.0003, 0.006, 48, 1, true), paint(0x3f7cb0, { keep: true, side: THREE.DoubleSide }));
    bandRing.position.y = CH - 0.01;
    cup.add(porcelain, bandRing);
    const cupWater = new THREE.Mesh(new THREE.CylinderGeometry(CR - WALL - 0.0005, CR - WALL - 0.0005, 1, 40), paint(0x8fc8e6, { unique: true, transparent: true, opacity: 0.45, depthWrite: false }));
    cupWater.geometry.translate(0, 0.5, 0);
    cupWater.renderOrder = 5;
    cup.add(cupWater);
    cup.setLevel = (lv) => { cupWater.visible = lv > 0.001; cupWater.scale.y = Math.max(0.001, lv - WALL); cupWater.position.y = WALL; };
    const coinGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.002, 24);
    const coin = hull(new THREE.Mesh(coinGeo, paint(0xd7b24a)), 0.001);
    coin.position.set(-0.018, WALL + 0.001, 0);
    cup.add(coin);
    // 眼睛看到的硬币（加水后被“抬高”的像）：只在“从眼睛的位置看”时出现
    const coinImg = new THREE.Mesh(coinGeo, paint(0xd7b24a, { unique: true }));
    coinImg.visible = false;
    cup.add(coinImg);
    coinInner.add(cup);
    const eye = new THREE.Group();
    const ball = hull(new THREE.Mesh(new THREE.SphereGeometry(0.008, 16, 12), paint(0xffffff)), 0.0012);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.0042, 12, 8), paint(0x22252e));
    pupil.position.x = -0.006;
    eye.add(ball, pupil);
    eye.position.set(0.1 + 0.006, 0.135, 0);
    coinInner.add(eye);
    const coinRays = new RayView({ width: 2, glow: 6 });
    coinInner.add(coinRays.group);
    const tEye = tag('انظر من هنا', 'pill');
    const observer = new THREE.Vector3();

    // ======================= 场景切换（纸卡） =======================
    const pop = popup({ laser: laserScene, coin: coinScene }, { onShown: (id) => onScene(id) });
    // ======================= 状态 =======================
    const S = { pred: true, phi: -45, rows: [], lastAir: null, perpT: 0, level: 0, coinSeen: false, scene: 'laser', tirSaid: false };
    let W = null;

    const geom = () => {
      const fromWater = Math.abs(S.phi) > 90;
      const i = fromWater ? 180 - Math.abs(S.phi) : Math.abs(S.phi);
      const r0 = fromWater ? RW : RA;
      const a = S.phi * deg;
      const start = { x: Math.sin(a) * r0, y: Y0 + Math.cos(a) * r0 };
      return { fromWater, i, start, side: Math.sign(S.phi) || -1 };
    };

    const layoutLaser = () => {
      const G = geom();
      pen.position.copy(onScale(G.start.x, G.start.y));
      pen.rotation.z = Math.atan2(Y0 - G.start.y, -G.start.x);
      const d = { x: -G.start.x, y: Y0 - G.start.y };
      const tr = sc.trace(G.start, d, { maxLen: 0.32 });
      const hit = tr.hits.find((x) => x.kind === 'refract' || x.kind === 'tir');
      const tir = hit?.kind === 'tir';
      const pts = tr.pts.slice(0, 2);
      if (!S.pred && tr.pts.length > 2) pts.push(visibleRayEnd(pts[1], tr.pts[2]));
      rays.set([{ pts, color: 0xff2a2a }], onScale);
      // 水面处总有一点反射光（全反射时就是全部）
      const refl = { x: -G.start.x * 0.85, y: Y0 + (G.start.y - Y0) * 0.85 };
      weak.set(tir || S.pred ? [] : [{ pts: [{ x: 0, y: Y0 }, refl], color: 0xff5a5a }], onScale);
      const r = hit && !tir ? hit.r / deg : null;
      const f = (x) => (Math.round(x * 10) / 10).toString();
      S.cur = { ...G, r, tir };
      // 角度弧
      arcs.clear();
      const arcAt = (ang, up, sgn, col) => {
        const p = [];
        for (let k = 0; k <= 20; k++) { const t = (ang * deg * k) / 20; p.push(onScale(sgn * Math.sin(t) * 0.032, Y0 + (up ? 1 : -1) * Math.cos(t) * 0.032)); }
        const arc = polyline(p, { color: col, width: 1.6 });
        arc.material.transparent = true;
        arc.renderOrder = 18;
        arcs.add(arc);
      };
      if (G.i > 0.5) arcAt(G.i, !G.fromWater, G.side, 0xd4006c);
      if (r != null && r > 0.5 && !S.pred) arcAt(r, G.fromWater, -G.side, 0x2f7fd8);
      const half = (G.i / 2) * deg, hr = ((r ?? 0) / 2) * deg;
      tI.loc(laserScene, G.side * Math.sin(half) * 0.055, Y0 + (G.fromWater ? -1 : 1) * Math.cos(half) * 0.055, 0.004).text(`زاوية الورود \u2066${f(G.i)}°\u2069`);
      tR.loc(laserScene, -G.side * Math.sin(hr) * 0.055, Y0 + (G.fromWater ? 1 : -1) * Math.cos(hr) * 0.055, 0.004).text(tir ? 'انعكاس كلي: لا يوجد شعاع منكسر' : S.rows.some((row) => r != null && Math.abs(row.r - r) < 0.05) ? `زاوية الانكسار \u2066${f(r)}°\u2069` : 'زاوية الانكسار ?').show(r != null || tir);
      tR.el.style.color = '#2f7fd8';
      tN.loc(laserScene, 0.012, Y0 + 0.135, 0);
      // 状态
      if (!W) return;
      W.out.set('i', `${f(G.i)}°`); W.out.set('r', tir ? 'انعكاس كلي' : r == null ? '—' : `${f(r)}°`); W.out.set('dir', G.fromWater ? 'ماء ← هواء' : 'هواء ← ماء');
      const L = S.lastAir;
      if (G.i < 0.5) W.status('يسقط الضوء على سطح الماء <b>عمودياً</b>: لا يتغير اتجاه انتشاره.');
      else if (tir) { W.status(`عندما يتجه الضوء من الماء إلى الهواء، وتتجاوز زاوية الورود نحو \u2066${CRIT.toFixed(0)}°\u2069، ينعكس الضوء كله عائداً إلى الماء، ولا يوجد شعاع منكسر في الهواء (ويُسمّى هذا الانعكاس الكلي، وستدرسه في المرحلة الثانوية).`); }
      else if (L && G.fromWater && Math.abs(G.i - L.r) < 0.6) {
        W.status(`يتجه الضوء من الماء نحو سطح الماء بزاوية \u2066${f(G.i)}°\u2069؛ انظر إلى الضوء في الهواء: إنه يخرج تماماً على امتداد الشعاع الوارد الأصلي (اقرأ زاوية الانكسار، وقارنها بزاوية الورود الأصلية \u2066${f(L.i)}°\u2069). عاد الضوء على مساره نفسه: <b>مسار الضوء عكوس</b>.`);
        W.done('reverse');
      } else W.status(G.fromWater ? 'ينتقل الضوء من الماء إلى الهواء بشكل مائل. انظر إلى المنقلة: هل الشعاع المنكسر <b>أبعد عن الناظم أم أقرب إليه</b> من الشعاع الوارد؟ اقرأ زاوية الانكسار وسجّلها.' : 'ينتقل الضوء من الهواء إلى الماء بشكل مائل. انظر إلى المنقلة: هل الشعاع المنكسر <b>أبعد عن الناظم أم أقرب إليه</b> من الشعاع الوارد؟ اقرأ زاوية الانكسار وسجّلها.');
    };

    const record = () => {
      const c = S.cur;
      if (!c || c.tir || c.i < 0.5) return;
      if (S.rows.some((row) => Math.abs(row.i - c.i) < 0.05 && row.fromWater === c.fromWater)) return W.status('سجّلت هذه المجموعة من قبل. غيّر الزاوية.');
      const f = (x) => (Math.round(x * 10) / 10).toString();
      // 学生自己从量角器上读折射角（读到整数度）
      const rr = Math.round(c.r), opts = [...new Set([rr, Math.round(90 - c.r), Math.round(c.i)])].filter((x) => x !== rr || true).slice(0, 3).sort(() => Math.random() - 0.5);
      W.ask(`اقرأ من المنقلة <b>زاوية الانكسار</b> (الزاوية بين الشعاع المنكسر والناظم، بالدرجات الصحيحة):`, opts.map((x) => `${x}°`), `${rr}°`, (opt) => opt === `${Math.round(90 - c.r)}°` ? 'زاوية الانكسار هي الزاوية بين الشعاع المنكسر و<b>الناظم</b>، وليست الزاوية مع سطح الماء.' : 'انظر مرة أخرى إلى أي تدريجة في المنقلة يقابل الشعاع المنكسر (مقيسةً من الناظم).', () => {
        S.rows.push(c);
        W.record([`${f(c.i)}°`, `${rr}°`, c.fromWater ? 'ماء ← هواء' : 'هواء ← ماء']);
        if (!c.fromWater) { S.lastAir = c; W.status(`سُجّل: زاوية الورود \u2066${f(c.i)}°\u2069، وزاوية الانكسار نحو \u2066${rr}°\u2069. غيّر الزاوية وقِس مرة أخرى، أو جرّب «أعِد الضوء بعكس الشعاع المنكسر».`); }
        if (S.rows.filter((row) => !row.fromWater).length >= 3) W.done('air3');
        layoutLaser();
      });
    };

    // ---- 硬币 ----
    const LEVELS = [0, 0.032, 0.062];
    // 从硬币到观察者的光在水面折射。求水下光线的水平位移，再将空气中的光线反向延长。
    const surfaceOffset = (depth, airHeight, separation) => {
      let lo = 0, hi = separation;
      for (let i = 0; i < 20; i++) {
        const x = (lo + hi) / 2, airX = separation - x;
        if (N_WATER * x / Math.hypot(x, depth) > airX / Math.hypot(airX, airHeight)) hi = x;
        else lo = x;
      }
      return (lo + hi) / 2;
    };
    const layoutCoin = () => {
      const lv = S.level;
      cup.setLevel(lv);
      const coinP = { x: coin.position.x, y: coin.position.y };
      const rim = { x: CR, y: CH }, eyeP = { x: 0.1, y: 0.135 };
      const x = lv ? surfaceOffset(lv - coinP.y, eyeP.y - lv, eyeP.x - coinP.x) : 0;
      const exit = lv ? { x: coinP.x + x, y: lv } : coinP;
      const yAtRim = exit.y + (eyeP.y - exit.y) * (rim.x - exit.x) / (eyeP.x - exit.x);
      const visible = exit.x < CR - WALL && yAtRim > rim.y;
      applyEyeView();
      const pts = visible ? [coinP, exit, eyeP] : [coinP, rim];
      coinRays.set([{ pts, color: visible ? 0xffc23a : 0xd9c48a }], (x, y) => new THREE.Vector3(x, y, 0.036));
      tEye.loc(coinInner, eyeP.x + 0.02, eyeP.y + 0.02, 0);
      if (!W || S.eyeView) return;
      if (visible && lv > 0) W.status('بعد إضافة الماء، <b>ينحرف</b> الضوء الصادر عن قطعة النقود عندما ينتقل من الماء إلى الهواء بشكل مائل، فيتجاوز حافة الكأس ويدخل العين. انظر من موضع العين.');
      else if (lv > 0) W.status('ما زالت قطعة النقود غير مرئية. أضف قليلاً من الماء.');
      else W.status('الكأس فارغة. انقر «انظر من موضع العين»، وتأكد أنك لا ترى قطعة النقود في قاع الكأس.');
    };

    // 从眼睛的位置看：镜头就在眼睛那里；看到的是“像”，不是光路
    S.eyeView = false;
    const applyEyeView = () => {
      S.eyeMessage = null;
      const on = S.eyeView;
      coinRays.group.visible = !on;
      eye.visible = !on;
      tEye.show(!on && S.scene === 'coin');
      coinImg.visible = false;
      coin.visible = true;
    };
    const reportEye = (message, seen = false) => {
      if (!W || message === S.eyeMessage) return;
      S.eyeMessage = message;
      W.status(message);
      if (seen && !S.coinSeen) { S.coinSeen = true; W.done('coin'); }
    };
    const updateCoinImage = () => {
      cup.worldToLocal(camera.getWorldPosition(observer));
      const airHeight = observer.y - S.level;
      const depth = S.level - coin.position.y;
      if (airHeight <= 0 || depth <= 0) {
        coin.visible = true;
        coinImg.visible = false;
        reportEye(depth <= 0 ? 'الكأس فارغة. أدِر زاوية النظر لترى كيف تحجب حافة الكأس قطعة النقود، ثم أضف الماء وجرّب.' : 'ارصد قطعة النقود من فوق سطح الماء.');
        return;
      }
      const dx = observer.x - coin.position.x, dz = observer.z - coin.position.z;
      const separation = Math.hypot(dx, dz);
      const x = surfaceOffset(depth, airHeight, separation);
      const fraction = separation > 1e-7 ? x / separation : 0;
      const exitRadius = Math.hypot(coin.position.x + dx * fraction, coin.position.z + dz * fraction);
      coin.visible = false;
      coinImg.visible = exitRadius < CR - WALL;
      const apparentDepth = separation > 1e-7 ? airHeight * x / (separation - x) : depth / N_WATER;
      coinImg.position.set(coin.position.x, S.level - apparentDepth, coin.position.z);
      // 出射光线到杯口高度时仍在内壁以内，才能从这个角度看到硬币中心。
      const rimFraction = fraction + (1 - fraction) * Math.min(1, (CH - S.level) / airHeight);
      const clear = coinImg.visible && Math.hypot(coin.position.x + dx * rimFraction, coin.position.z + dz * rimFraction) < CR - WALL;
      reportEye(clear ? 'من هنا يبدو <b>خيال</b> قطعة النقود أعلى من قاع الكأس.' : 'من هذه الزاوية يحجب جدار الكأس قطعة النقود. غيّر الزاوية أو أضف بعض الماء ثم انظر.', clear);
    };
    const eyeLook = (on) => {
      S.eyeView = on;
      if (on) {
        // coinInner 局部 → 实验组局部：×1.7，再左移 0.03
        const E = { x: 0.1 * 1.7 - 0.03, y: 0.135 * 1.7 }, T = { x: -0.018 * 1.7 - 0.03, y: 0.03 * 1.7 };
        const d = Math.hypot(E.x - T.x, E.y - T.y);
        look([T.x, T.y, 0], [(E.x - T.x) / d, (E.y - T.y) / d, 0.0001], d * 1.9, () => { eyeLook(false); W?.syncEye?.(false); });
      } else back();
      if (S.scene === 'coin') layoutCoin(); else applyEyeView();
    };

    const onScene = (id) => {
      S.scene = id;
      const laser = id === 'laser';
      for (const t of [tN, tI, tR]) t.show(laser);
      tEye.show(!laser);
      if (S.eyeView && laser) eyeLook(false);
      if (laser) layoutLaser(); else layoutCoin();
    };

    // ======================= 指针 =======================
    const pointer = draggable(group, [
      { obj: pen, plane: 'xy', onDrag: (p) => {
        let phi = Math.atan2(p.x, p.y - Y0) / deg;
        // 不能贴着水面：80°~100° 之间吸到最近的一边
        if (Math.abs(phi) > 80 && Math.abs(phi) < 100) phi = Math.sign(phi) * (Math.abs(phi) < 90 ? 80 : 100);
        let i = Math.round(Math.abs(phi) > 90 ? 180 - Math.abs(phi) : Math.abs(phi));
        if (i < 2) i = 0;                                   // 吸附到垂直
        S.phi = (Math.abs(phi) > 90 ? 180 - i : i) * (Math.sign(phi) || -1);
        if (i === 0) S.phi = Math.abs(phi) > 90 ? 180 : 0;
        layoutLaser(); W?.sync();
      } },
    ]);

    layoutLaser();
    onScene('laser');
    tEye.show(false);
    const reverse = () => { const L = S.lastAir; if (!L) return W?.status('اجعل الضوء أولاً ينتقل من الهواء إلى الماء، وسجّل مجموعة.'); S.phi = (180 - L.r) * -L.side; layoutLaser(); W.sync(); };

    return {
      group,
      size: { w: 0.36, d: 0.3, h: 0.26 },
      view: { elev: 18, azim: 0, lookY: 0.4, margin: 1.5 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 'i', label: 'زاوية الورود' }, { key: 'r', label: 'زاوية الانكسار', secret: true }, { key: 'dir', label: 'مسار الضوء', span: true }]);
        const which = seg('ماذا تفعل', ['الليزر يدخل الماء', 'اجعل قطعة النقود تظهر'], (_, k) => { pop.switchTo(k ? 'coin' : 'laser'); laserBox.hidden = k === 1; coinBox.hidden = k === 0; ui.status(k ? 'في قاع الكأس قطعة نقود. موضع العين ثابت، وعندما تكون الكأس فارغة تحجب حافتها قطعة النقود تماماً. أضف الماء إلى الكأس ببطء، وانظر ماذا يحدث.' : 'ينتقل الليزر من الهواء إلى الماء بشكل مائل. غيّر زاوية الورود، وانظر كيف ينحرف الشعاع المنكسر.'); });
        const from = seg('من أين يأتي الضوء', ['هواء ← ماء', 'ماء ← هواء'], (_, k) => { const i = Math.min(geom().i, k ? 45 : 80); S.phi = (k ? 180 - i : i) * (geom().side || -1); layoutLaser(); sync(); });
        const ANG = [0, 20, 30, 45, 60];
        const ang = seg('زاوية الورود (ويمكنك سحب قلم الليزر مباشرة)', ANG.map((a) => `${a}°`), (_, k) => { const g = geom(); S.phi = (g.fromWater ? 180 - ANG[k] : ANG[k]) * (g.side || -1); if (ANG[k] === 0) S.phi = g.fromWater ? 180 : 0; layoutLaser(); });
        const acts = buttons([{ text: 'سجّل هذه المجموعة', onClick: () => record() }, { text: 'أعِد الضوء بعكس الشعاع المنكسر', ghost: true, onClick: () => reverse() }, { text: 'اقترب من المنقلة', ghost: true, onClick: () => { group.updateMatrixWorld(true); const l = group.worldToLocal(prot.getWorldPosition(new THREE.Vector3())); look([l.x, l.y, l.z], [0, 0.1, 1], 0.2, () => back()); } }]);
        const tb = table(['زاوية الورود', 'زاوية الانكسار', 'مسار الضوء']);
        const water = seg('أضف الماء إلى الكأس', ['كأس فارغة', 'نصف ممتلئة', 'ممتلئة'], (_, k) => { S.level = LEVELS[k]; layoutCoin(); });
        const laserBox = document.createElement('div'), coinBox = document.createElement('div');
        laserBox.append(from.el, ang.el, out.el, acts.el, note('احذر أن يدخل الليزر في العين.'));
        const eyeBtn = buttons([{ text: '👁 انظر من موضع العين', ghost: true, onClick: () => { eyeLook(!S.eyeView); syncEye(S.eyeView); } }]);
        const syncEye = (on) => { eyeBtn.btns[0].textContent = on ? '↩ عد إلى النظر من الجانب (لترى مسار الضوء)' : '👁 انظر من موضع العين'; };
        coinBox.append(eyeBtn.el, water.el, note('موضع العين ثابت لا يتحرك. عندما تكون الكأس فارغة تحجب حافتها قطعة النقود في القاع تماماً. ومن الجانب ترى كيف يسير الضوء.'));
        coinBox.hidden = true;
        ui.controls.append(which.el, laserBox, coinBox);
        ui.data.append(tb.el);
        const G = goals(ui, [['air3', 'الضوء من الهواء إلى الماء: سجّل عند 3 زوايا ورود مختلفة'], ['perp', 'اجعل الضوء يسقط على سطح الماء عمودياً'], ['reverse', 'أعِد الضوء بعكس الشعاع المنكسر'], ['coin', 'انظر من موضع العين، واجعل قطعة النقود في القاع «تظهر»']]);
        const sync = () => { const g = geom(); from.set(g.fromWater ? 1 : 0); const k = ANG.findIndex((a) => Math.abs(a - g.i) < 0.05); ang.set(k); };
        const askB = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        askB.el.hidden = true;
        ui.controls.append(askB.el);
        W = { out, status: (m) => ui.status(m), done: (id) => G.done(id), record: (cells) => { tb.add(cells); out.reveal('r'); }, sync, syncEye,
          ask: (q, opts, right, hint, ok) => { askB.btns.forEach((b, j) => { b.hidden = j >= opts.length; if (b.hidden) return; b.textContent = opts[j]; b.onclick = () => { if (opts[j] !== right) return ui.status(hint(opts[j])); askB.el.hidden = true; ok(); }; }); askB.el.hidden = false; ui.status(q); } };
        ui.status('اسحب قلم الليزر، وانظر كيف ينحرف الضوء عند سطح الماء.');
        layoutLaser(); sync();
      },
      predicting(on) { S.pred = on; layoutLaser(); },
      update(dt, t) {
        pop.update(dt);
        if (S.eyeView && S.scene === 'coin') updateCoinImage();
        if (S.scene === 'laser' && S.cur?.i < 0.5) { S.perpT += dt; if (S.perpT > 0.6) W?.done('perp'); } else S.perpT = 0;
      },
      debug: { set: (phi) => { S.phi = phi; layoutLaser(); }, record: () => record(), ghost: () => reverse(), scene: (id) => pop.switchTo(id), pour: () => { const k = LEVELS.findIndex((l) => l > S.level + 1e-6); if (k >= 0) { S.level = LEVELS[k]; layoutCoin(); } }, state: () => ({ ...S.cur, rows: S.rows.length }) },
    };
  },
};
