// 探究加速度与力、质量的关系（课本第 88–92 页，参考案例 1，图 4.2-2）。
// 三步：平衡阻力 → 只改拉力 → 只改质量。告诉学生做什么的只有底部步骤栏；面板只放目标、表、图和结论。
// 木板架在两块矮木块上，右端下面一块楔形垫块；槽码挂钩落到台面的软垫上为止，之后小车靠惯性匀速滑到挡块。
// 前排正中是一条放大 4 倍的纸带：点跟着打点一个个长出来，计数点和相邻间隔标在上面。
import * as THREE from 'three';
import { paint, inked } from '../live/ink.js';
import { canvasTex } from './kit/props.js';
import { lessonBar } from './kit/lessonbar.js';
import { buttons, chart, h, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { newtoncartCord } from './kit/newtoncartCord.js';
import { inviteRing } from './kit/invite.js';
import { show } from '../ui/prefs.js';
import { apparatus, LOW_PIVOT, WEDGE } from './kit/ticker/apparatus.js';
import { PERIOD, TRAVEL } from './kit/ticker/motion.js';
import { qaFlow } from './kit/chemlesson.js';

const G = 9.8,
  T = 5 * PERIOD, // 计数周期：每 5 个点取一个计数点
  MAG = 4; // 放大纸带的倍数
const START = 0.14,
  EDGE = 0.44,
  SPAN = EDGE - LOW_PIVOT; // 两支点相距 0.705 m
// 滚动阻力按与正压力成正比算；垫高 15 mm 时重力沿板的分力恰好与它平衡（示意值）。
const MU = Math.tan(Math.asin(0.015 / SPAN));
const CART = 0.5,
  PLATE = 0.25,
  DISC = 0.01,
  HEAVY = 0.15;
const K = WEDGE.rise / WEDGE.len; // 垫块斜面的坡度
const LIFT_MAX = 30;
// 挂钩高度（台面坐标）：小车在起点时、落到软垫上时。
const HOOK0 = 0.176,
  LAND = 0.065;
const DISC_H = 0.0045,
  HEAVY_H = 0.018,
  PLATE_TOP = -0.058; // 挂钩底托上表面（挂钩坐标）
// 放大纸带的卡片（放在台面前排的斜座上）
const CARD_W = 0.6,
  CARD_H = 0.13,
  TILT = (36 * Math.PI) / 180,
  CARD_FRONT = 0.285;
const PX_PER_M = 5000;
const X0 = -0.27; // 第一个点在卡片上的位置（卡片坐标）
const BAND_Y = CARD_H / 2 - 0.038; // 纸带中线（卡片坐标）
const RACK = new THREE.Vector3(-0.3, 0, 0.21),
  HEAVY_HOME = new THREE.Vector3(-0.37, HEAVY_H / 2, 0.21);
const CARD_X = 0.1;

const lightLoad = (m) => m <= 5 * DISC + 1e-9;
const coastText = 'بعد أن يلامس الثقلُ الأرض لا تعود العربة مشدودة، فتتابع حركتها بسرعة ثابتة. خذ النقاط التي قبل ملامسة الأرض فقط.';
const powerOffText = 'بعد انتهاء التنقيط افصل التيار فوراً.';
const takeText = 'انزع الشريط الورقي واقرأه.';
const liveTapeText = 'افصل التيار أولاً، ثم انزع الشريط.';
const heavyReason = 'الثقل الكبير ليس أخف كثيراً من العربة';
const heavyEffect = 'استُعمل \u2066m₀g\u2069 بدل قوة الشد، فابتعدت هذه النقطة عن المستقيم.';
const massStep = '<b>غيّر الكتلة فقط</b>: الأثقال المعلّقة ثابتة، فقوة الشد ثابتة تقريباً. اسحب قطعة كتلة 250 غ إلى العربة.';
const massConclusion = 'النقاط على الخط البياني \u2066a–1/m\u2069 قريبة من مستقيم يمر بالمبدأ. البيانات تؤيد أن التسارع يتناسب عكساً تقريباً مع كتلة العربة. اكشف <b>الاستنتاج</b> في اللوحة.';
const fmt = (v, d = 1) => v.toFixed(d);
const fmtA = (a) => (a >= 1 ? a.toFixed(2) : a.toFixed(3));

// 小车沿板的运动：分几段匀变速（槽码落地前、落地后），碰到挡块或速度减到零就停。
function plan(x0, v0, phases) {
  const segs = [];
  let t = 0,
    x = x0,
    v = v0;
  for (const { a, len } of phases) {
    const room = TRAVEL - x,
      limit = Math.min(len, room);
    if (limit <= 1e-9 || (v <= 1e-9 && a <= 1e-9)) break;
    const disc = v * v + 2 * a * limit;
    const stops = disc < 0;
    const dur = stops ? -v / a : Math.abs(a) < 1e-12 ? limit / v : (-v + Math.sqrt(disc)) / a;
    segs.push({ t0: t, x0: x, v0: v, a, dur });
    t += dur;
    x += v * dur + 0.5 * a * dur * dur;
    v += a * dur;
    if (stops || len >= room) break;
  }
  return { segs, end: t };
}
function posAt(p, t) {
  if (!p.segs.length) return null;
  let s = p.segs[0];
  for (const q of p.segs) if (t >= q.t0) s = q;
  const u = Math.min(t - s.t0, s.dur);
  return s.x0 + s.v0 * u + 0.5 * s.a * u * u;
}

export default {
  id: 'newtoncart',
  fig: 'الصف التاسع · التجربة 2',
  title: 'دراسة العلاقة بين التسارع والقوة والكتلة',
  stampText: 'استقصاء',
  predict: {
    q: 'نرفع الطرف الأيمن للوح الخشبي، ولا نعلّق أي ثقل، وندفع العربة المربوطة بالشريط الورقي دفعة خفيفة نحو اليسار. كيف تكون النقاط على الشريط عندما يكون الاحتكاك موازَناً تماماً؟',
    options: ['تتقارب النقاط أكثر فأكثر', 'المسافات بين نقاط العدّ المتتالية متساوية', 'تتباعد النقاط أكثر فأكثر'],
    answer: 1,
    hint: 'وازِن الاحتكاك أولاً، ثم غيّر شيئاً واحداً في كل مرة: إما قوة الشد فقط، وإما كتلة العربة فقط.',
  },
  conclusion: {
    crops: [
      { page: 95, rect: [63.78, 434.6, 378.78, 541.63] },
      { page: 96, rect: [216.5, 53.73, 531.52, 149.76] },
    ],
    quote:
      'إذا وقعت النقاط قرب مستقيم يمر بالمبدأ، فإن التسارع a يتناسب طرداً مع قوة الشد F، وإلا فيلزم تحليل إضافي. وإذا كان الخط البياني \u2066a–1/m\u2069 مستقيماً يمر بالمبدأ، أمكن الحكم بأن التسارع a يتناسب عكساً مع الكتلة m.',
    why: 'نرفع الطرف الأيمن للوح حتى تتحرك العربة بسرعة ثابتة وهي تجرّ الشريط دون ثقل معلّق، فيكون الاحتكاك موازَناً؛ وعندما نعلّق الأثقال تكون قوة شد الخيط هي محصلة القوى المؤثرة في العربة. الثقل نفسه يتسارع نحو الأسفل، لذا فإن قوة الشد \u2066F = m₀(g − a)\u2069 أصغر من ثقله \u2066m₀g\u2069 (حيث m₀ كتلة الأثقال المعلّقة)؛ ولا يجوز اعتبار ثقل الأثقال المعلّقة قوة شد إلا إذا كانت كتلتها أصغر كثيراً من كتلة العربة. بيانات الأثقال الخفيفة تؤيد تناسب a طرداً مع F، وعند تثبيت الأثقال تؤيد البيانات تناسب a عكساً تقريباً مع كتلة العربة.',
    src: 'المنهاج: الصف التاسع · الميكانيك والطاقة · التجربة 2 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const rig = apparatus({ low: true, powerSwitch: true });
    const base = rig.group;
    const root = new THREE.Group();
    root.add(base);
    base.position.set(-0.085, 0, -0.08);
    const TOP = rig.top;
    const drawCord = newtoncartCord(rig);
    const powerSwitch = rig.timer.children.find(child => child.isGroup && child.position.z === rig.switchPick.position.z);
    const hintRing = inviteRing(base);


    // ---------- 器材：软垫、槽码、放大纸带 ----------
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.027, 0.004, 28), paint(0x5e6f5a));
    pad.position.set(-0.324, 0.002, 0);
    base.add(pad);
    const textures = [];
    function ringGeo(r, hgt) {
      const pts = [
        new THREE.Vector2(0.0026, -hgt / 2),
        new THREE.Vector2(r, -hgt / 2),
        new THREE.Vector2(r, hgt / 2),
        new THREE.Vector2(0.0026, hgt / 2),
        new THREE.Vector2(0.0026, -hgt / 2),
      ];
      return new THREE.LatheGeometry(pts, 32);
    }
    function stamp(mesh, text, w, hgt, y, z) {
      const tex = canvasTex(256, 96, (g) => {
        g.fillStyle = '#d9b77c';
        g.fillRect(0, 0, 256, 96);
        g.fillStyle = '#2f2a24';
        g.font = 'bold 66px sans-serif';
        g.textAlign = 'center';
        g.fillText(text, 128, 72);
      });
      textures.push(tex);
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(w, hgt), new THREE.MeshBasicMaterial({ map: tex }));
      plate.rotation.x = -Math.PI / 2;
      plate.position.set(0, y + 0.0002, z);
      mesh.add(plate);
    }
    const masses = [];
    for (let i = 0; i < 5; i++) {
      const mesh = new THREE.Mesh(ringGeo(0.016, DISC_H), paint(0xb58d4d));
      inked(mesh, { width: 0.7 });
      stamp(mesh, '10 g', 0.017, 0.0064, DISC_H / 2, 0.0085);
      masses.push({ mesh, mass: DISC, h: DISC_H, label: 'ثقل 10 غ' });
    }
    const heavy = new THREE.Mesh(ringGeo(0.021, HEAVY_H), paint(0xa77b3c));
    inked(heavy, { width: 0.8 });
    stamp(heavy, '150 g', 0.022, 0.008, HEAVY_H / 2, 0.0122);
    masses.push({ mesh: heavy, mass: HEAVY, h: HEAVY_H, label: 'ثقل 150 غ', heavy: true });
    for (const it of masses) {
      base.add(it.mesh);
      // 槽码中间有孔：拾取用一个实心的、看不见的圆柱
      const r = it.heavy ? 0.021 : 0.016;
      const pick = new THREE.Mesh(new THREE.CylinderGeometry(r, r, it.h + 0.002, 16), new THREE.MeshBasicMaterial({ visible: false }));
      pick.userData.pick = true;
      it.mesh.add(pick);
    }

    // 斜座 + 卡片
    const rise = CARD_H * Math.sin(TILT),
      run = CARD_H * Math.cos(TILT);
    const standShape = new THREE.Shape([
      new THREE.Vector2(-CARD_FRONT, 0),
      new THREE.Vector2(-(CARD_FRONT - run), 0),
      new THREE.Vector2(-(CARD_FRONT - run), rise),
    ]);
    const standGeo = new THREE.ExtrudeGeometry(standShape, { depth: CARD_W + 0.02, bevelEnabled: false });
    standGeo.translate(0, 0, -(CARD_W + 0.02) / 2);
    standGeo.rotateY(Math.PI / 2);
    standGeo.translate(CARD_X, 0, 0);
    const stand = new THREE.Mesh(standGeo, paint(0xc7a576));
    inked(stand, { width: 0.8 });
    base.add(stand);
    const cardTex = canvasTex(CARD_W * PX_PER_M, CARD_H * PX_PER_M, () => {});
    const card = new THREE.Mesh(new THREE.PlaneGeometry(CARD_W, CARD_H), new THREE.MeshBasicMaterial({ map: cardTex }));
    card.rotation.x = -Math.PI / 2 + TILT;
    const normal = new THREE.Vector3(0, Math.cos(TILT), Math.sin(TILT));
    card.position.set(CARD_X, rise / 2, CARD_FRONT - run / 2).addScaledVector(normal, 0.0008);
    base.add(card);
    const dotMesh = new THREE.InstancedMesh(
      new THREE.CircleGeometry(0.0024, 14),
      new THREE.MeshBasicMaterial({ color: 0x243140 }),
      240,
    );
    dotMesh.count = 0;
    dotMesh.frustumCulled = false;
    dotMesh.position.z = 0.0004;
    card.add(dotMesh);
    const cartPick = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.044, 0.075), new THREE.MeshBasicMaterial({ visible: false }));
    cartPick.position.y = 0.024; // 顶面低于车上砝码的底面，砝码拿得到
    cartPick.userData.pick = true;
    rig.cart.add(cartPick);


    // ---------- 状态 ----------
    let lift = 0,
      wedgeLift = 0, // 垫块当前位置对应的垫高（拖动时连续变化）
      x = 0, // 小车离起点的距离（沿板向左为正）
      tied = false,
      ballast = 0,
      running = false,
      held = false,
      zoomed = false,
      toggled = false,
      result = null, // 上一次平推试滑的结论：'dec' | 'inc' | 'even' | 'short'
      wedgeMoved = false;
    // 打点计时器：点开关接通 / 断开。先接通电源，再释放小车（课本第一章打点计时器的操作顺序）
    let powered = false,
      clock = 0,
      ranPowered = false; // 通着电跑完了一次：提示可以断开
    let runState = null; // 正在跑 / 刚跑完的一次
    let tape = null; // 放大纸带上显示的那一次 { marks, intervals, origin, read, ... }
    const hanger = []; // 挂钩上的槽码（从下往上）
    const rack = masses.slice(0, 5); // 台面上那一摞 10 g 槽码（从下往上）
    let heavyOnHook = false;
    const forceData = new Map(); // 槽码质量 → a（小车 0.50 kg）
    const massData = new Map(); // 小车质量 → a（槽码不变）
    let massLoad = null, pendingLoad = null;
    const returning = []; // 松手没放到位、正在回原处的东西

    const load = () => hanger.reduce((s, it) => s + it.mass, 0);
    const mass = () => CART + ballast * PLATE;
    const hookAt = (pos) => (tied ? Math.max(LAND, HOOK0 - pos) : HOOK0);
    const angle = () => Math.asin(lift / 1000 / SPAN);
    const drift = () => {
      const s = lift / 1000 / SPAN;
      return G * (s - MU * Math.sqrt(1 - s * s));
    };
    const balanced = () => lift === 15;

    function drawRig(t = clock, recording = powered) {
      const hookY = hookAt(x);
      rig.draw({
        angle: angle(),
        ballast,
        load: load(),
        x,
        startOffset: 0,
        marks: runState?.marks || [],
        recording,
        powered,
        t,
        hookY,
        tied,
        wheel: tied ? HOOK0 - hookY : 0,
      });
      drawCord(tied ? Math.max(0, x - (HOOK0 - LAND)) : 0);
      rig.wedge.position.x = EDGE - wedgeLift / 1000 / K;
      placeMasses();
    }
    // 槽码：挂钩上的按顺序叠在底托上；台面上的叠成一摞；正被拖着、正回原处的不动。
    function placeMasses() {
      let y = PLATE_TOP;
      for (const it of hanger) {
        if (it.mesh.parent !== rig.pan) rig.pan.add(it.mesh);
        it.mesh.position.set(0, y + it.h / 2, 0);
        it.mesh.quaternion.identity();
        y += it.h;
      }
      rack.forEach((it, i) => {
        if (it.busy) return;
        if (it.mesh.parent !== base) base.add(it.mesh);
        it.mesh.position.set(RACK.x, DISC_H * (i + 0.5), RACK.z);
        it.mesh.quaternion.identity();
      });
      const hv = masses[5];
      if (!heavyOnHook && !hv.busy) {
        if (hv.mesh.parent !== base) base.add(hv.mesh);
        hv.mesh.position.copy(HEAVY_HOME);
        hv.mesh.quaternion.identity();
      }
    }

    // ---------- 放大纸带 ----------
    const ink = cardTex.canvas.getContext('2d');
    const cx = (u) => (u + CARD_W / 2) * PX_PER_M; // 卡片坐标 → 画布像素
    const cy = (v) => (CARD_H / 2 - v) * PX_PER_M;
    const mmY = (mm) => mm * 5; // 从卡片上沿往下量的毫米 → 像素
    function text(str, x0, y0, size, color = '#2f3a44', align = 'center', weight = '') {
      ink.font = `${weight} ${size * 5}px "PingFang SC", "Songti SC", sans-serif`;
      ink.fillStyle = color;
      ink.textAlign = align;
      ink.fillText(str, x0, y0);
    }
    const tapeX = (m) => X0 + MAG * (m.x - tape.marks[0].x);
    function drawCard() {
      const W = cardTex.canvas.width,
        H = cardTex.canvas.height;
      ink.fillStyle = '#e8d9b8';
      ink.fillRect(0, 0, W, H);
      // 纸带
      ink.fillStyle = 'rgba(90,70,40,.18)';
      ink.fillRect(cx(-CARD_W / 2 + 0.01) + 6, mmY(26) + 8, W - 0.02 * PX_PER_M, mmY(24));
      ink.fillStyle = '#fffaf0';
      ink.fillRect(cx(-CARD_W / 2 + 0.01), mmY(26), W - 0.02 * PX_PER_M, mmY(24));
      text('الشريط الورقي (مكبَّر 4 مرات)', W - 0.012 * PX_PER_M, mmY(124), 8, '#7a6c55', 'right');
      if (tape) {
        const cps = tape.points; // 计数点在 marks 里的下标
        cps.forEach((i, k) => {
          const px = cx(tapeX(tape.marks[i]));
          ink.fillStyle = '#286a71';
          ink.fillRect(px - 4, mmY(24), 8, mmY(29));
          text(String(k), px, mmY(21), 15, '#286a71', 'center', 'bold');
        });
        tape.intervals.forEach((v, k) => {
          const a = cx(tapeX(tape.marks[cps[k]])),
            b = cx(tapeX(tape.marks[cps[k + 1]]));
          ink.fillStyle = '#8a7a5e';
          ink.fillRect(a + 8, mmY(55.5), b - a - 16, 5);
          ink.fillRect(a + 8, mmY(53), 5, mmY(5));
          ink.fillRect(b - 13, mmY(53), 5, mmY(5));
          text(fmt(v), (a + b) / 2, mmY(73), 16, '#2f3a44');
          if (tape.read && k > 0) text((v - tape.intervals[k - 1] >= 0 ? '+' : '−') + fmt(Math.abs(v - tape.intervals[k - 1])), a, mmY(90), 11, '#a44730');
        });
        if (tape.intervals.length) text('mm', cx(tapeX(tape.marks[cps.at(-1)])) + 0.01 * PX_PER_M, mmY(73), 10, '#7a6c55', 'left');
        if (tape.read && tape.a != null) {
          const n = tape.intervals.length,
            left = cx(-CARD_W / 2 + 0.014);
          text(`\u2066T = 0.1 s\u2069　متوسط الفرق بين المسافات المتتالية \u2066Δx = (${fmt(tape.intervals[n - 1])} − ${fmt(tape.intervals[0])}) ÷ ${n - 1} = ${tape.dx.toFixed(2)} mm\u2069`, left, mmY(107), 10, '#2f3a44', 'left');
          text(`a = Δx / T² = ${tape.dx.toFixed(2)} mm ÷ (0.1 s)² = ${fmtA(tape.a)} m/s²`, left, mmY(123), 10, '#2f3a44', 'left', 'bold');
        }
      }
      cardTex.needsUpdate = true;
    }
    const marker = new THREE.Object3D();
    function drawDots() {
      if (!tape) {
        dotMesh.count = 0;
        return;
      }
      let n = 0;
      for (const m of tape.marks) {
        const u = tapeX(m);
        if (u > CARD_W / 2 - 0.012 || n >= 240) break;
        marker.position.set(u, BAND_Y, 0);
        marker.updateMatrix();
        dotMesh.setMatrixAt(n++, marker.matrix);
      }
      dotMesh.count = n;
      dotMesh.instanceMatrix.needsUpdate = true;
    }
    // 计数点：从第一个点起每 5 个点取一个。挂槽码时只取槽码落地以前的完整间隔，
    // 并从间隔够 10 mm 的那一段开始（开头的点太密，放大了也挤在一起）；最多 6 段。
    function updateTape() {
      const marks = runState.marks;
      const pulled = runState.pulled;
      const intervals = [],
        points = [];
      for (let k = 0; 5 * (k + 1) < marks.length; k++) {
        const tk = marks[5 * (k + 1)].t;
        if (pulled && tk >= runState.tLand - 1e-9) break;
        const v = Math.round((marks[5 * (k + 1)].x - marks[5 * k].x) * 10000) / 10;
        if (pulled && !points.length && v < 10) continue;
        if (!points.length) points.push(5 * k);
        points.push(5 * (k + 1));
        intervals.push(v);
        if (intervals.length >= (pulled ? 6 : 5)) break;
      }
      const changed = !tape || tape.intervals.length !== intervals.length;
      tape = { marks, intervals, points, read: false, pulled, run: runState };
      drawDots();
      if (changed) drawCard();
    }

    // ---------- 一次运动 ----------
    function startRun(v0) {
      const M = mass(),
        m = tied ? load() : 0,
        d = drift();
      const pulled = tied && m > 0 && hookAt(x) > LAND + 1e-6;
      const phases = pulled
        ? [
            { a: (m * G + M * d) / (M + m), len: hookAt(x) - LAND },
            { a: d, len: Infinity },
          ]
        : [{ a: d, len: Infinity }];
      const p = plan(x, v0, phases);
      if (!p.segs.length) return false;
      const tLand = pulled ? p.segs[0].t0 + p.segs[0].dur : Infinity;
      runState = { p, t: 0, marks: [], next: 0, pulled, tLand, M, m, lift, v0, judged: false, recorded: false, powered };
      ranPowered = false;
      running = true;
      result = null;
      tape = null;
      drawDots();
      drawCard();
      refresh();
      return true;
    }
    function step(dt) {
      const r = runState;
      const previousTime = r.t;
      r.t = Math.min(r.p.end, r.t + dt);
      // 没通电：纸带上没有点。中途断电：从那一刻起不再打点。
      if (!powered) r.cut = true;
      while (r.next <= r.t + 1e-9) {
        if (r.powered && !r.cut) r.marks.push({ t: r.next, x: posAt(r.p, r.next) });
        r.next += PERIOD;
      }
      x = posAt(r.p, r.t);
      const before = tape?.intervals.length || 0;
      updateTape();
      if (r.powered && !r.pulled && !r.judged && (tape.intervals.length >= 5 || r.t >= r.p.end)) judge();
      if (tape.intervals.length !== before || (previousTime < r.tLand && r.t >= r.tLand)) refresh();
      if (r.t >= r.p.end) {
        running = false;
        if (!r.powered) result = 'nopower';
        else if (!r.pulled && !r.judged) judge();
        ranPowered = powered;
        refresh();
      }
    }
    // 平推试滑：看相邻计数点的间隔怎样变
    function judge() {
      const r = runState;
      r.judged = true;
      const v = tape.intervals;
      if (v.length < 3) result = 'short';
      else {
        const change = v.at(-1) - v[0];
        result = Math.abs(change) < 0.3 ? 'even' : change < 0 ? 'dec' : 'inc';
      }
      wedgeMoved = false;
      if (result === 'even' && !bar.has('balanced')) {
        bar.done('balanced');
        bar.say(
          'المسافات متساوية: العربة تتحرك بسرعة ثابتة، والاحتكاك موازَن. عندما تعلّق الأثقال الآن تكون قوة شدّها هي محصلة القوى المؤثرة في العربة.<br><b>غيّر قوة الشد فقط</b> (كتلة العربة ثابتة): اسحب أولاً ثقلاً 10 غ إلى الخطاف تحت البكرة.',
          'force',
        );
      }
    }

    // 读纸带：放大看，标出 Δx，算出 a，记进表里
    function lookCard() {
      const c = card.position.clone().add(base.position);
      zoomed = true;
      bar.near(true);
      ctx.look(c.toArray(), normal.toArray(), CARD_W * 1.75, () => {
        zoomed = false;
        bar.near(false);
        refresh();
      });
      refresh();
    }
    function leave() {
      if (!zoomed) return;
      ctx.back();
      zoomed = false;
      bar.near(false);
      refresh();
    }
    function readTape() {
      if (!tape || running) return;
      if (!powered) tape.taken = true;
      const r = tape.run;
      if (r.pulled && tape.intervals.length >= 2 && !tape.read) {
        const v = tape.intervals,
          n = v.length;
        tape.dx = (v[n - 1] - v[0]) / (n - 1);
        tape.a = tape.dx / 1000 / (T * T);
        tape.read = true;
        drawCard();
        record(r, tape.a);
      }
      lookCard();
    }

    // ---------- 交互 ----------
    let grab = null;
    const camLocal = () => base.worldToLocal(ctx.camera.getWorldPosition(new THREE.Vector3()));
    // 从台面上拿到高处：按光标那条视线，和“从原处斜着通到目标”的那张面求交，东西一直在光标下面。
    function carry(p, home, target) {
      const cam = camLocal(),
        d = p.clone().sub(cam);
      const k = (home.z - target.z) / Math.max(0.01, target.y - home.y);
      const tz = (home.z + k * home.y - k * cam.y - cam.z) / (d.z + k * d.y);
      let q = cam.clone().addScaledVector(d, tz);
      if (q.z < target.z) q = cam.clone().addScaledVector(d, (target.z - cam.z) / d.z);
      if (q.z > home.z) q = cam.clone().addScaledVector(d, (home.z - cam.z) / d.z);
      return q;
    }
    const inBase = (obj, v = new THREE.Vector3()) => base.worldToLocal(obj.localToWorld(v));
    const rodPoint = () => inBase(rig.pan, new THREE.Vector3(0, -0.03, 0));
    const cartTop = () => inBase(rig.cart, new THREE.Vector3(0, 0.052 + ballast * 0.009, 0));
    function homeOf(it) {
      if (it.heavy) return HEAVY_HOME.clone();
      return new THREE.Vector3(RACK.x, DISC_H * (rack.length + 0.5), RACK.z);
    }
    function sendBack(obj, to, done) {
      returning.push({ obj, from: obj.position.clone(), to, t: 0, done });
    }
    const loadLocked = () => !bar.has('balanced') || running || zoomed || (bar.has('force') && massLoad != null);
    function massDrag(it) {
      let from = null;
      const onHook = () => hanger.at(-1) === it;
      return {
        obj: it.mesh,
        plane: 'xy',
        offset: RACK.z,
        enabled: () => !loadLocked() && !it.busy && (onHook() || (it.heavy ? !heavyOnHook : rack.at(-1) === it)),
        hint: () => (onHook() ? it.label + ': اسحبه إلى الطاولة' : it.label + ': اسحبه إلى الخطاف'),
        onStart() {
          from = onHook() ? 'hook' : 'rack';
          it.busy = true;
          if (from === 'hook') {
            hanger.pop();
            if (it.heavy) heavyOnHook = false;
          } else if (!it.heavy) rack.pop();
          base.attach(it.mesh);
          it.mesh.quaternion.identity();
          it.target = rodPoint();
          it.home = homeOf(it);
          drawRig();
        },
        onDrag(p) {
          const q = carry(p, it.home, it.target);
          q.y = Math.max(it.home.y, q.y);
          it.mesh.position.copy(q);
          refresh();
        },
        onEnd() {
          const q = it.mesh.position,
            rod = it.target;
          const onRod = Math.abs(q.x - rod.x) < 0.03 && Math.abs(q.z - rod.z) < 0.03 && q.y > rod.y - 0.045 && q.y < rod.y + 0.05;
          it.busy = false;
          if (onRod) {
            hanger.push(it);
            if (it.heavy) heavyOnHook = true;
            if (pendingLoad != null && load() === pendingLoad) beginMass();
            drawRig();
            refresh();
            return;
          }
          if (pendingLoad != null && load() === pendingLoad) beginMass();
          // 没挂上：很快放回台面
          it.busy = true;
          sendBack(it.mesh, it.home, () => {
            it.busy = false;
            if (!it.heavy) rack.push(it);
            drawRig();
          });
          refresh();
        },
      };
    }
    // 250 g 砝码：只动最上面那块（台面那摞的顶上，或者车上的顶上）
    let weightHeld = null;
    function weightDrag(w, i) {
      return {
        obj: w,
        plane: 'xy',
        offset: 0.21,
        enabled: () => bar.has('force') && !running && !zoomed && !weightHeld && (i === ballast || i === ballast - 1),
        hint: () => (i < ballast ? 'كتلة 250 غ: اسحبها إلى الطاولة' : 'كتلة 250 غ: اسحبها إلى العربة'),
        onStart() {
          weightHeld = { w, i, onCart: i < ballast, home: w.userData.home.clone(), target: cartTop() };
          if (weightHeld.onCart) {
            ballast--;
            weightHeld.target = cartTop();
          }
          w.userData.held = true;
          base.attach(w);
          w.quaternion.identity();
          drawRig();
        },
        onDrag(p) {
          const H = weightHeld;
          const q = carry(p, H.home, H.target);
          q.y = Math.max(H.home.y, q.y);
          w.position.copy(q);
          refresh();
        },
        onEnd() {
          const H = weightHeld,
            q = w.position,
            t = H.target;
          const onCart = Math.abs(q.x - t.x) < 0.045 && Math.abs(q.z - t.z) < 0.03 && q.y > t.y - 0.02 && q.y < t.y + 0.05;
          if (onCart) {
            ballast = i + 1;
            w.userData.held = false;
            weightHeld = null;
            drawRig();
            refresh();
            return;
          }
          sendBack(w, H.home, () => {
            w.userData.held = false;
            weightHeld = null;
            drawRig();
            refresh();
          });
          refresh();
        },
      };
    }
    const toTravel = (p) => {
      const local = rig.board.parent.worldToLocal(base.localToWorld(p.clone()));
      return clamp(START - local.x, 0, TRAVEL);
    };
    // 平衡好阻力以后，小车回到起点时把细绳系上（挂钩这时正好挂在起点的高度，不跳）
    function tie() {
      if (!tied && bar.has('balanced') && x < 0.02) {
        x = 0;
        tied = true;
        refresh();
      }
    }
    const cartDrag = {
      obj: cartPick,
      anchor: rig.cart,
      plane: 'xy',
      offset: 0,
      keepOffset: true,
      enabled: () => !running && !zoomed && !weightHeld,
      hint: () =>
        tied && load() > 0
          ? x < 0.01
            ? 'انقر: أطلِق العربة'
            : 'اسحبها إلى الطرف الأيمن ثم أفلتها'
          : 'اضغط على العربة وادفعها نحو اليسار',
      onStart() {
        grab = { x0: x, t0: performance.now(), t1: performance.now(), x1: x };
        held = true;
        drawRig();
      },
      onDrag(p) {
        if (!grab) return;
        const nx = toTravel(p);
        if (Math.abs(nx - grab.x1) > 1e-5) {
          grab.x1 = nx;
          grab.t1 = performance.now();
        }
        x = nx;
        tie();
        drawRig();
      },
      onEnd(moved) {
        const g = grab;
        grab = null;
        held = false;
        if (!g) return;
        if (!moved) {
          drawRig();
          return;
        }
        const stroke = x - g.x0;
        if (tied && load() > 0) startRun(0) || refresh();
        else if (stroke > 0.005) {
          const v = stroke / Math.max(0.05, (g.t1 - g.t0) / 1000);
          startRun(clamp(v, 0.18, 0.22)) || refresh();
        } else {
          drawRig();
          refresh();
        }
      },
      onTap() {
        if (running) return;
        tie();
        if (tied && load() > 0) startRun(0);
        else startRun(0.18);
      },
    };
    const wedgeDrag = {
      obj: rig.wedge,
      plane: 'xy',
      offset: 0.036,
      keepOffset: true,
      enabled: () => !bar.has('balanced') && !running && !zoomed,
      hint: 'اسحب يميناً ويساراً: لرفع الإسفين أو خفضه',
      onStart() {
        wedgeLift = lift;
      },
      onDrag(p) {
        wedgeLift = clamp((EDGE - p.x) * K * 1000, 0, LIFT_MAX);
        lift = wedgeLift;
        rig.wedgeText(Math.round(wedgeLift) + ' mm');
        drawRig();
      },
      onEnd() {
        const snapped = clamp(Math.round(wedgeLift / 5) * 5, 0, LIFT_MAX);
        if (snapped !== lift || wedgeLift !== snapped) wedgeMoved = true;
        lift = wedgeLift = snapped;
        rig.wedgeText(snapped + ' mm');
        drawRig();
        refresh();
      },
    };
    // 现在不能动的东西不给提示（提示文字为空）
    const quiet = (it) => {
      const h0 = it.hint;
      it.hint = () => (it.enabled() ? (typeof h0 === 'function' ? h0() : h0) : '');
      return it;
    };
    const pointer = draggable(
      base,
      [cartDrag, wedgeDrag, ...masses.map(massDrag), ...rig.ballast.map(weightDrag)].map(quiet),
      {
        tip: ctx.tag('', 'pill'),          // 鼠标移上去，旁边一条短提示“怎么动：做什么”（不加光晕；预测页上不显示，进了实验才有）
        taps: [
          quiet({
            obj: rig.switchPick,
            enabled: () => !zoomed,
            hint: () => (powered ? 'انقر: افصل التيار' : 'انقر: شغّل التيار'),
            onTap: () => {
              powered = !powered;
              if (!powered) ranPowered = false;
              drawRig();
              refresh();
            },
          }),
          quiet({
            obj: card,
            enabled: () => !running && !zoomed && !!tape?.marks.length,
            hint: () => powered ? liveTapeText : (tape?.run.pulled && !tape.read ? 'انقر: اقترب لقراءة الشريط' : 'انقر: اقترب لرؤية الشريط'),
            onTap: readTape,
          }),
        ],
      },
    );

    // ---------- 步骤栏 ----------
    function nextDisc() {
      return rack.at(-1)?.mesh || null;
    }
    function target() {
      const t = target0();
      return t === rig.cart && !powered ? rig.timer : t;          // 光圈套住整台打点计时器（开关在它正面）
    }
    function target0() {
      if (running || zoomed || weightHeld) return null;
      if (ranPowered && powered) return powerSwitch;
      if (tape?.marks.length && !tape.taken) return powered ? powerSwitch : card;
      if (pendingLoad != null) return load() > pendingLoad ? hanger.at(-1)?.mesh : nextDisc();
      const cur = bar.current;
      if (cur === 'balanced') {
        if ((result === 'dec' || result === 'inc') && !wedgeMoved) return rig.wedge;
        return rig.cart;
      }
      if (cur === 'force') {
        if (!load() || forceData.has(load())) return nextDisc() || rig.cart;
        return rig.cart;
      }
      if (cur === 'mass') {
        if (massData.size >= 3) return null;
        if (massData.has(mass())) return rig.ballast[ballast] || null;
        return rig.cart;
      }
      return null;
    }
    const bar = lessonBar({
      look: ctx.look,
      back: leave,
      steps: [
        {
          id: 'balanced',
          title: 'موازنة الاحتكاك',
          todo: '<b>موازنة الاحتكاك</b>: دون أثقال معلّقة. شغّل التيار أولاً، ثم اضغط على العربة وادفعها نحو اليسار. إذا تساوت المسافات بين نقاط العدّ المتتالية فالعربة تتحرك بسرعة ثابتة، والاحتكاك موازَن.',
          target,
        },
        { id: 'force', title: 'تغيير قوة الشد فقط', todo: '<b>غيّر قوة الشد فقط</b> (كتلة العربة ثابتة): اسحب ثقلاً 10 غ إلى الخطاف تحت البكرة.', target },
        { id: 'mass', title: 'تغيير الكتلة فقط', todo: massStep, target },
      ],
    });
    // 当下这一件事（只在步骤栏里说）
    function refresh() {
      if (!ui) return;
      const cur = bar.current;
      let say = null;
      if (running) {
        if (runState.t >= runState.tLand) say = coastText;
        else if (runState.pulled) say = powered ? 'العربة تتسارع، والمؤقّت ينقّط على الشريط.' : 'العربة تتسارع.';
        else say = 'انظر إلى الشريط المكبَّر: النقاط تُطبع واحدة تلو الأخرى.';
      } else if (zoomed && powered) say = liveTapeText;
      else if (!zoomed && ranPowered && powered) say = powerOffText;
      else if (!zoomed && tape?.marks.length && !tape.taken) say = powered ? liveTapeText : takeText;
      else if (pendingLoad != null) {
        say = 'المجموعة المرجعية استُعمل فيها ثقل ' + Math.round(pendingLoad * 1000) + ' غ. أعِد الثقل المعلّق إلى هذه الكتلة، ثم غيّر كتلة العربة.';
      } else if (cur === 'balanced') {
        if (result === 'nopower') say = x > 0.12 ? 'اسحب العربة أولاً إلى الطرف الأيمن، ثم ادفعها نحو اليسار.' : null;
        else if (result === 'short') say = 'النقاط قليلة جداً: العربة قريبة جداً من المصدّ. اسحبها أولاً إلى الطرف الأيمن، ثم ادفعها نحو اليسار.';
        else if (result === 'dec')
          say = wedgeMoved
            ? 'ارتفاع الإسفين ' + lift + ' مم. ادفع العربة نحو اليسار مرة أخرى، وانظر إلى المسافات بين النقاط.'
            : 'النقاط تتقارب: العربة تتباطأ. ادفع الإسفين إلى الداخل لترفع اللوح قليلاً، ثم ادفعها مرة أخرى.';
        else if (result === 'inc')
          say = wedgeMoved
            ? 'ارتفاع الإسفين ' + lift + ' مم. ادفع العربة نحو اليسار مرة أخرى، وانظر إلى المسافات بين النقاط.'
            : 'النقاط تتباعد: العربة تتسارع. اسحب الإسفين إلى الخارج لتخفض اللوح قليلاً، ثم ادفعها مرة أخرى.';
        else if (x > 0.12) say = 'اسحب العربة أولاً إلى الطرف الأيمن، ثم ادفعها نحو اليسار.';
      } else if (zoomed) {
        say = tape?.read && tape.run.pulled ? recordSay || entrySay[cur] || 'سُجّلت في الجدول.' : 'بعد أن تنتهي انقر «العودة إلى المنظر العام».';
      } else if (tape?.run.pulled && !tape.read) say = 'نقاط العدّ قليلة جداً ولا يمكن حساب التسارع: اسحب العربة إلى الطرف الأيمن وأفلتها مرة أخرى.';
      else if (cur === 'force' || cur === 'mass') {
        const recorded = cur === 'force' ? forceData.has(load()) : massData.has(mass());
        if (!load())
          say = cur === 'mass' ? 'أعِد الثقل إلى الخطاف.' : forceData.size ? 'اسحب ثقلاً 10 غ إلى الخطاف تحت البكرة.' : entrySay.force;
        else if (recorded) say = recordSay || entrySay[cur];
        else if (x > 0.01) say = 'اسحب العربة إلى الطرف الأيمن (قرب المؤقّت)، ثم أفلتها لتنطلق.';
        else say = 'انقر على العربة لتطلقها.';
      }
      if (!running && !zoomed && cur) {
        if (result === 'nopower' && !powered) say = 'التيار غير موصول، فالمؤقّت لا ينقّط ولا توجد نقاط على الشريط: شغّل التيار أولاً ثم أطلق العربة.';
        else if (target0() === rig.cart && !powered && (say || cur !== 'balanced')) say = 'شغّل التيار أولاً، ثم أطلق العربة.' + (say ? '<br>' + say : ''); // 刚打开时步骤栏的话里已经说了
      }
      bar.say(say || (cur ? null : massConclusion), cur || 'end');
    }
    const entrySay = {
      force:
        'المسافات متساوية: العربة تتحرك بسرعة ثابتة، والاحتكاك موازَن. عندما تعلّق الأثقال الآن تكون قوة شدّها هي محصلة القوى المؤثرة في العربة.<br><b>غيّر قوة الشد فقط</b> (كتلة العربة ثابتة): اسحب أولاً ثقلاً 10 غ إلى الخطاف تحت البكرة.',
      mass: null,
    };
    let recordSay = null;

    // ---------- 记录 ----------
    let ui = null,
      t1,
      t2,
      heavyTableNote,
      chartF,
      chartM,
      boxF,
      boxM,
      flip;
    function beginMass() {
      massLoad = pendingLoad;
      pendingLoad = null;
      massData.set(CART, forceData.get(massLoad));
      bar.done('force');
      recordSay = null;
      entrySay.mass = 'نقاط مجموعات الأثقال الخفيفة قريبة من مستقيم يمر بالمبدأ، وهذا يؤيد تناسب a طرداً مع F. يسجّل الجدول 2 أولاً المجموعة المرجعية (0.50 كغ).<br>' + massStep;
      fill();
    }
    function record(r, a) {
      const lines = [];
      const F = r.m * G,
        heavyRun = !lightLoad(r.m);
      if (r.M === CART) {
        forceData.set(r.m, a);
        lines.push((heavyRun ? 'سُجّل في الجدول 1: m₀g = ' : 'سُجّل في الجدول 1: F ≈ ') + F.toFixed(3) + ' N، a = ' + fmtA(a) + ' m/s².');
      }
      if (bar.has('force') && r.m === massLoad) {
        massData.set(r.M, a);
        lines.push('سُجّل في الجدول 2: m = ' + r.M.toFixed(2) + ' kg، a = ' + fmtA(a) + ' m/s².');
      }
      if (heavyRun)
        lines.push(
          'الثقل المعلّق ليس أخف كثيراً من العربة: قوة شد الخيط F = m₀(g − a) ≈ ' +
            (r.m * (G - a)).toFixed(2) +
            ' N، وهي أصغر كثيراً من ثقله ' +
            F.toFixed(2) +
            ' N، لذا ستقع هذه النقطة تحت المستقيم الذي تشكّله نقاط الأثقال الخفيفة.',
        );
      if (!bar.has('force')) {
        const light = [...forceData.keys()].filter(lightLoad).length;
        if (light >= 3 && !heavyRun) {
          pendingLoad = r.m;
          if (load() === pendingLoad) beginMass();
          else fill();
          refresh();
          return;
        }
        lines.push(
          heavyRun
            ? 'أزِل الثقل الكبير، وتابع القياس بأثقال 10 غ.'
            : light === 1
              ? 'علّق ثقلاً آخر 10 غ وقِس عند قوة شد أخرى (ثلاث قوى على الأقل؛ ويمكنك أيضاً تجربة الثقل الكبير 150 غ).'
              : 'علّق ثقلاً آخر 10 غ وقِس عند قوة الشد الثالثة.',
        );
      } else if (!bar.has('mass')) {
        if (massData.size >= 3) {
          if (toggled) {
            fill();
            finishMass();
            return;
          }
          lines.push('النقاط على الخط البياني \u2066a–m\u2069 تشكّل منحنياً، ويصعب أن نعرف هل هو قطع زائد. انقر «التحويل إلى الخط البياني \u2066a–1/m\u2069» تحت الخط البياني.');
        } else if (ballast < 4) lines.push('أضف قطعة كتلة أخرى إلى العربة، وقِس عند كتلة أخرى (ثلاث كتل على الأقل).');
      }
      recordSay = lines.join('<br>');
      fill();
      refresh();
    }
    function finishMass() {
      if (bar.has('mass')) return;
      recordSay = null;
      bar.done('mass');
      bar.say(massConclusion, 'end');
    }
    // 两张表、两张图
    let flipK = 0,
      flipTo = 0;
    function fill() {
      t1.clear();
      [...forceData.entries()]
        .sort((p, q) => p[0] - q[0])
        .forEach(([m, a]) => t1.add([String(Math.round(m * 1000)) + (lightLoad(m) ? '' : '(ثقيل)'), (m * G).toFixed(3), fmtA(a)], { highlight: false }));
      heavyTableNote.hidden = ![...forceData.keys()].some(m => !lightLoad(m));
      t2.clear();
      [...massData.entries()]
        .sort((p, q) => p[0] - q[0])
        .forEach(([M, a]) => t2.add([M.toFixed(2), (1 / M).toFixed(2), fmtA(a)], { highlight: false }));
      boxF.hidden = !forceData.size;
      boxM.hidden = !massData.size;
      if (massLoad != null) boxM.querySelector('.cap').textContent = 'الجدول 2　الأثقال المعلّقة ثابتة، وقوة الشد ثابتة تقريباً (' + Math.round(massLoad * 1000) + ' g)';
      flip.btns[0].disabled = massData.size < 2;
      drawF();
      drawM();
      const el = massData.size && bar.has('force') ? boxM : boxF;
      if (!el.hidden) el.scrollIntoView({ block: 'nearest' });
    }
    function niceMax(v) {
      const p = Math.pow(10, Math.floor(Math.log10(v)));
      for (const k of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (k * p >= v) return k * p;
      return 10 * p;
    }
    function drawF() {
      const pts = [...forceData.entries()].map(([m, a]) => [m * G, a]);
      const xmax = niceMax(Math.max(0.5, ...pts.map((p) => p[0] * 1.1)));
      const ymax = niceMax(Math.max(0.8, ...pts.map((p) => p[1] * 1.15)));
      chartF.x.max = xmax;
      chartF.y.max = ymax;
      const light = pts.filter(([F]) => lightLoad(F / G));
      const k = light.length >= 2 ? light.reduce((s, [F, a]) => s + F * a, 0) / light.reduce((s, [F]) => s + F * F, 0) : 0;
      chartF.series[0].points = k ? [[0, 0], [Math.min(xmax, ymax / k), Math.min(xmax, ymax / k) * k]] : [];
      chartF.series[1].points = light;
      chartF.series[2].points = pts.filter(([F]) => !lightLoad(F / G));
      chartF.draw();
    }
    // a–m 与 a–1/m 共用一张图：横轴按比例画，切换时同一批点从 m 的位置滑到 1/m 的位置
    const MMAX = 1.6,
      VMAX = 2.2;
    function drawM() {
      chartM.draw();
    }
    function chartMExtra(g, xAt, Y) {
      const X = (fraction) => xAt(fraction * chartM.x.max);
      const k = flipK * flipK * (3 - 2 * flipK);
      const pts = [...massData.entries()];
      const u = (M) => (M / MMAX) * (1 - k) + (1 / M / VMAX) * k;
      g.save();
      const H = g.canvas.height / 2;
      g.font = 'italic 22px "Times New Roman", serif';
      g.textAlign = 'right';
      const W = g.canvas.width / 2;
      g.fillStyle = `rgba(75,82,99,${1 - k})`;
      g.fillText('m / kg', W - 6, H - 8);
      g.fillStyle = `rgba(75,82,99,${k})`;
      g.fillText('1/m / kg⁻¹', W - 6, H - 8);
      // 过这些点的 a = c/m：在 a–m 图上是弯线，换到 a–1/m 就成了过原点的直线
      if (pts.length >= 3) {
        const c = pts.reduce((s, [M, a]) => s + a / M, 0) / pts.reduce((s, [M]) => s + 1 / (M * M), 0);
        g.beginPath();
        g.rect(X(0), Y(chartM.y.max), X(1) - X(0), Y(0) - Y(chartM.y.max));
        g.clip();
        g.strokeStyle = 'rgba(31,111,184,.55)';
        g.lineWidth = 2.5;
        g.setLineDash([10, 8]);
        g.beginPath();
        for (let i = 0; i <= 120; i++) {
          const M = 0.3 * Math.pow(60 / 0.3, i / 120);
          const px = X(u(M)),
            py = Y(c / M);
          i ? g.lineTo(px, py) : g.moveTo(px, py);
        }
        g.stroke();
        g.setLineDash([]);
      }
      g.restore();
      if (pts.length >= 3) {
        g.font = '22px sans-serif';
        g.fillStyle = '#365c80';
        g.fillText('الخط المتقطع: المستقيم الأقرب للنقاط', X(0.55), Y(chartM.y.max) + 24);
      }
      g.fillStyle = '#1f6fb8';
      for (const [M, a] of pts) {
        g.beginPath();
        g.arc(X(u(M)), Y(a), 6, 0, Math.PI * 2);
        g.fill();
      }
    }

    function resetAll(full = true) {
      leave();
      running = held = false;
      grab = null;
      lift = wedgeLift = 0;
      rig.wedgeText('0 mm');
      x = 0;
      tied = false;
      ballast = 0;
      result = null;
      wedgeMoved = false;
      powered = ranPowered = false;
      runState = null;
      tape = null;
      returning.length = 0;
      weightHeld = null;
      for (const w of rig.ballast) w.userData.held = false;
      hanger.length = 0;
      rack.length = 0;
      rack.push(...masses.slice(0, 5));
      for (const it of masses) it.busy = false;
      heavyOnHook = false;
      forceData.clear();
      massData.clear();
      massLoad = pendingLoad = null;
      toggled = false;
      flipK = flipTo = 0;
      recordSay = null;
      entrySay.mass = null;
      if (flip) flip.btns[0].textContent = 'التحويل إلى الخط البياني \u2066a–1/m\u2069';
      bar.undo('balanced', 'force', 'mass');
      bar.say(null);
      if (ui) {
        fill();
        if (full) ui.relock?.();
      }
      drawDots();
      drawCard();
      drawRig();
      refresh();
    }

    rig.wedgeText('0 mm');
    drawCard();
    drawRig();

    let pushTarget = null;
    const cartAt = (tr) => inBase(rig.board.parent, new THREE.Vector3(START - tr, TOP, 0));
    const flowTo = {
      wedge15: () => new THREE.Vector3(EDGE - 0.015 / K, rig.wedge.position.y, 0),
      push: () => (held ? pushTarget : (pushTarget = cartAt(x + 0.07))), // 拖着的时候目标不跟着车走
      back: () => cartAt(0),
      rod: () => rodPoint(),
      cart: () => cartTop(),
    };
    const S = {};
    const switchStep = (name) => ({ name, tap: rig.switchPick });
    const takeSteps = (label) => [
      switchStep('افصل التيار (' + label + ')'),
      { name: 'انزع الشريط واقرأه (' + label + ')', tap: card },
      { name: 'العودة إلى المنظر العام (' + label + ')', run: leave },
    ];
    return {
      group: root,
      size: { w: 0.94, d: 0.44, h: 0.27 },
      view: { elev: 28, azim: -14, frameMargin: 1.06 },
      pointer,
      toggles: ['steps'],
      reset: () => resetAll(false),
      mount(panel) {
        ui = panel;
        // 不要面板上的“还差……”：要做什么只在步骤栏里说
        bar.attach({ ...panel, need: () => {} });
        panel.status('<b>ما العلاقة الكمية بين التسارع والقوة والكتلة؟</b><br>ضبط المتغيرات: نغيّر شيئاً واحداً في كل مرة.');
        heavyTableNote = h('p', { class: 'note' }, heavyReason + '.' + heavyEffect);
        t1 = table(['الثقل المعلّق / غ', 'ثقل الأثقال \u2066m₀g / N\u2069', 'a / (m·s⁻²)']);
        t2 = table(['كتلة العربة \u2066m / kg\u2069', '1/m / kg⁻¹', 'a / (m·s⁻²)']);
        chartF = chart({
          x: { label: 'm₀g / N', min: 0, max: 0.5 },
          y: { label: 'a / (m·s⁻²)', min: 0, max: 0.8 },
          series: [
            { points: [], line: true, dash: true, width: 2.5, color: 'rgba(31,111,184,.55)' },
            { points: [], dots: true, line: false, color: '#1f6fb8' },
            { points: [], dots: true, line: false, color: '#ab492e' },
          ],
        });
        chartF.extra = (g, X, Y) => {
          const heavy = chartF.series[2].points;
          if (!heavy.length) return;
          g.font = '22px sans-serif';
          g.fillStyle = '#983f28';
          const left = X(0.38 * chartF.x.max);
          g.fillText(heavyReason, left, Y(0.22 * chartF.y.max));
          g.fillText(heavyEffect, left, Y(0.22 * chartF.y.max) + 26);
        };
        chartM = chart({ x: { label: '', min: 0, max: MMAX, ticks: [0, 0.5, 1, 1.5] }, y: { label: 'a / (m·s⁻²)', min: 0, max: 0.5 } });
        chartM.extra = chartMExtra;
        const _drawM = chartM.draw;
        chartM.draw = () => {
          const k = flipK * flipK * (3 - 2 * flipK);
          chartM.x.max = MMAX + (VMAX - MMAX) * k;
          chartM.x.ticks = [0, 0.5, 1, 1.5, 2].filter(v => v <= chartM.x.max);
          const ys = [...massData.values()];
          chartM.y.max = niceMax(Math.max(0.3, ...ys.map((a) => a * 1.15)));
          _drawM();
        };
        flip = buttons([
          {
            text: 'التحويل إلى الخط البياني \u2066a–1/m\u2069',
            ghost: true,
            onClick: () => {
              flipTo = flipTo ? 0 : 1;
              flip.btns[0].textContent = flipTo ? 'العودة إلى الخط البياني \u2066a–m\u2069' : 'التحويل إلى الخط البياني \u2066a–1/m\u2069';
              if (flipTo) {
                toggled = true;
                if (massData.size >= 3 && bar.has('force')) finishMass();
              }
            },
          },
        ]);
        flip.el.dataset.keep = '1';
        const cap = (t) => h('p', { class: 'cap note' }, t);
        boxF = h('div', { hidden: true }, cap('الجدول 1　كتلة العربة ثابتة (\u2066m = 0.50 kg\u2069)'), t1.el, heavyTableNote, chartF.el);
        boxM = h('div', { hidden: true }, cap('الجدول 2　الأثقال المعلّقة ثابتة، وقوة الشد ثابتة تقريباً'), t2.el, chartM.el, flip.el);
        const notes = h(
          'details',
          { class: 'more' },
          h('summary', {}, 'النموذج والتقريبات والمصادر'),
          h('p', {
            class: 'fineprint',
            html: 'كتلة العربة 0.50 كغ، وكل قطعة كتلة 250 غ؛ وكل ثقل معلّق 10 غ، ويوجد ثقل واحد 150 غ؛ كتلة الخطاف مهملة، والخيط خفيف والبكرة مثالية. يُحسب الاحتكاك متناسباً مع القوة الناظمية (قيمة توضيحية: يتوازن الاحتكاك تماماً عندما يُرفع الطرف الأيمن للوح 15 مم، والإسفين يتغيّر بخطوات 5 مم). بعد أن يسقط الثقل على الوسادة الطرية يرتخي الخيط.' + coastText + 'ينقّط المؤقّت نقطة كل \u20660.02 s\u2069، ونأخذ نقطة عدّ كل 5 نقاط، فيكون \u2066T = 0.1 s\u2069؛ والشريط في المقدمة مرسوم مكبَّراً 4 مرات، وتُقرأ المسافات بدقة 0.1 مم ابتداءً من المقطع الذي تبلغ فيه المسافة 10 مم. يُحسب التسارع من فرق المسافات المتتالية \u2066Δx = aT²\u2069 (بأخذ المتوسط). قوة الشد \u2066F = m₀(g − a)\u2069 أصغر من ثقل الأثقال المعلّقة \u2066m₀g\u2069، ولا يتساويان تقريباً إلا عندما تكون كتلة الأثقال أصغر كثيراً من كتلة العربة.',
          }),
        );
        const redo = buttons([{ text: 'البدء من جديد بالكامل', ghost: true, onClick: () => resetAll(true) }]);
        panel.data.append(boxF, boxM, notes, redo.el);
        fill();
        refresh();
      },
      update(dt) {
        const k = bar.update(dt);
        const d = Math.min(dt, 1 / 30) * k;
        if (powered) clock += d;
        if (running) step(d);
        if (running || powered) drawRig();
        const focus = show.steps ? target() : null;
        hintRing.update(focus, dt);
        // 开关在计时器正面，光圈贴着开关面板，其余器材仍用水平光圈。
        hintRing.mesh.rotation.x = focus === powerSwitch ? 0 : -Math.PI / 2;
        if (focus === powerSwitch) hintRing.mesh.position.z += 0.009;
        for (let i = returning.length - 1; i >= 0; i--) {
          const r = returning[i];
          const previousTime = r.t;
      r.t = Math.min(1, r.t + dt / 0.35);
          const u = r.t * r.t * (3 - 2 * r.t);
          r.obj.position.lerpVectors(r.from, r.to, u);
          r.obj.position.y += 0.03 * Math.sin(Math.PI * u);
          if (r.t >= 1) {
            returning.splice(i, 1);
            r.done();
          }
        }
        if (flipK !== flipTo) {
          flipK = flipTo > flipK ? Math.min(flipTo, flipK + dt / 0.9) : Math.max(flipTo, flipK - dt / 0.9);
          chartM.draw();
        }
        Object.assign(S, { result, iv: tape?.intervals.join(','), lift, x: +x.toFixed(4), tied, ballast, load: load(), running, zoomed, steps: [bar.has('balanced'), bar.has('force'), bar.has('mass')] });
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
        hintRing.dispose();
        rig.dispose();
        cardTex.dispose();
        for (const t of textures) t.dispose();
      },
      debug: {
        bar,
        S,
        // 截图脚本用：按真实的拖放处理函数做一步
        act(kind, i) {
          const items = pointer.items();
          const go = (obj, to) => {
            const d = items.find((q) => q.obj === obj);
            d.onStart(to.clone());
            d.onDrag(to.clone(), to.clone());
            d.onEnd(true);
          };
          if (kind === 'hang') go(masses[i].mesh, flowTo.rod());
          if (kind === 'unhang') go(masses[i].mesh, masses[i].heavy ? HEAVY_HOME.clone().setY(0.05) : new THREE.Vector3(RACK.x, 0.05, RACK.z));
          if (kind === 'back') go(cartPick, flowTo.back());
          if (kind === 'lift') {
            wedgeLift = lift = i;
            rig.wedgeText(i + ' mm');
            drawRig();
          }
          if (kind === 'push') go(cartPick, flowTo.push());
          if (kind === 'read') readTape();
          if (kind === 'leave') leave();
          if (kind === 'flip') flip.btns[0].click();
          if (kind === 'weight') go(rig.ballast[ballast], flowTo.cart());
          if (kind === 'power') items.find((q) => q.obj === rig.switchPick).onTap();
        },
        get state() {
          return { lift, x, tied, ballast, load: load(), result, tape, forceData, massData };
        },
        qa: qaFlow(pointer, [
          { name: 'دفع العربة دون تيار', drag: cartPick, to: flowTo.push, wait: 3 },
          { name: 'تحقق: لا نقاط دون تيار', run: () => { if (result !== 'nopower' || runState.marks.length) throw new Error('ظهرت نقاط رغم عدم وجود تيار'); } },
          { name: 'إعادة العربة (محاولة دون تيار)', drag: cartPick, to: flowTo.back },
          { name: 'تشغيل المؤقّت', tap: rig.switchPick },
          { name: 'دفع العربة نحو اليسار (اللوح ما زال أفقياً)', drag: cartPick, to: flowTo.push, wait: 3 },
          ...takeSteps('تجربة الانزلاق على اللوح الأفقي'),
          { name: 'دفع الإسفين إلى الداخل ورفع اللوح 15 مم', drag: rig.wedge, to: flowTo.wedge15 },
          { name: 'إعادة العربة', drag: cartPick, to: flowTo.back },
          switchStep('تشغيل التيار وإعادة تجربة الانزلاق'),
          { name: 'الدفع مرة أخرى', drag: cartPick, to: flowTo.push, wait: 4 },
          ...takeSteps('موازنة الاحتكاك'),
          { name: 'تعليق ثقل 10 غ', drag: masses[4].mesh, to: flowTo.rod },
          switchStep('تشغيل التيار (10 غ)'),
          { name: 'إعادة العربة وإفلاتها', drag: cartPick, to: flowTo.back, wait: 4 },
          ...takeSteps('10 g'),
          { name: 'تعليق ثقل آخر', drag: masses[3].mesh, to: flowTo.rod },
          switchStep('تشغيل التيار (20 غ)'),
          { name: 'إعادة العربة (20 غ)', drag: cartPick, to: flowTo.back, wait: 4 },
          ...takeSteps('20 g'),
          { name: 'الثقل الثالث', drag: masses[2].mesh, to: flowTo.rod },
          switchStep('تشغيل التيار (30 غ)'),
          { name: 'إعادة العربة (30 غ)', drag: cartPick, to: flowTo.back, wait: 4 },
          { name: 'تعليق ثقل زائد قبل قراءة الشريط', drag: masses[1].mesh, to: flowTo.rod },
          ...takeSteps('30 g'),
          { name: 'تحقق: المجموعة المرجعية لم تُثبَّت بعد', run: () => {
            if (pendingLoad !== 0.03 || massLoad != null || load() !== 0.04) throw new Error('لم يُكتشف الثقل الزائد المعلّق');
          } },
          { name: 'إزالة الثقل الزائد', drag: masses[1].mesh, to: () => new THREE.Vector3(RACK.x, 0.02, RACK.z) },
          ...[0.75, 1, 1.25].flatMap((M, i) => [
            { name: 'إضافة كتلة حتى ' + M + ' kg', drag: rig.ballast[i], to: flowTo.cart },
            switchStep('تشغيل التيار (' + M + ' kg)'),
            { name: 'إعادة العربة (' + M + ' kg)', drag: cartPick, to: flowTo.back, wait: 5 },
            ...takeSteps(M + ' kg'),
          ]),
          { name: 'تحقق من المجموعات الأربع في الجدول 2', run: () => {
            if (massLoad !== 0.03 || massData.size !== 4) throw new Error('لم تكتمل المجموعات الأربع بعد استعادة المجموعة المرجعية');
          } },
          { name: 'التحويل إلى الخط البياني \u2066a–1/m\u2069', run: () => flip.btns[0].click(), wait: 2 },
        ]),
      },
    };
  },
};
