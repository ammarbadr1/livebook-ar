// 图15.1-2 带电玻璃棒间的相互作用 / 图15.1-3 验电器。
// 两个场景（同一张桌子，切换）：① 用丝线吊起一根丝绸摩擦过的玻璃棒（带正电），能绕吊线转动；② 验电器（金属球、金属杆、两片金属箔）。
// 手里横握着一根棒（玻璃棒或橡胶棒），棒在你面前的竖直平面里跟着鼠标移动——屏幕上看起来碰到了，就是真的碰到了。
//   · 摩擦：把棒拖到桌上的丝绸 / 毛皮上来回蹭，蹭得越多带电越多（有噼啪声）；
//   · 靠近吊着的玻璃棒：它被推开或吸过来；
//   · 棒尖碰验电器的金属球：一部分电荷转移到验电器上，金属箔张开；靠近但不碰，箔片因静电感应也微微张开，拿开就合拢；
//   · 点一下金属球 = 用手摸它：电荷导入大地，箔片合拢。
// 模型：电荷以“份”为单位（示意，不是库仑）；吊棒受的力 ∝ q₁q₂/r²；接触时按 6 : 4 重新分配。
import * as THREE from 'three';
import { seg, buttons, goals, note, readout } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { canvasTex, stand, glowTexture } from './kit/props.js';
import { audio } from './kit/audio.js';
import { paint, inked, hull, glassEdge } from '../live/ink.js';

const H = 0.12;                  // 吊棒、金属球的高度
const ROD = 0.13, QMAX = 3;
// 桌上同时摆着两套：左边吊着的玻璃棒，中间验电器，右边丝绸、毛皮。手里的棒在 z = 0 的竖直平面里移动；
// 吊棒的转轴放在后面一点，让它朝外的那一端正好在这个平面附近（这样棒尖能“对准”它）。
const PH = new THREE.Vector3(-0.17, H, -0.044), PE = new THREE.Vector3(-0.01, H, 0);
const CLOTH_Y = 0.014;

let _sign = {};
const signTex = (s) => (_sign[s] ||= canvasTex(64, 64, (g) => { g.fillStyle = s > 0 ? '#d23b2b' : '#2a62c9'; g.font = 'bold 56px sans-serif'; g.textAlign = 'center'; g.fillText(s > 0 ? '+' : '−', 32, 50); }));
// 一组电荷记号（+ 或 −），沿一条线段排开
function marks(n = 9, size = 0.009) {
  const g = new THREE.Group();
  const list = [];
  for (let i = 0; i < n; i++) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: signTex(1), depthTest: false, transparent: true }));
    m.scale.setScalar(size); m.renderOrder = 40; m.visible = false;
    g.add(m); list.push(m);
  }
  g.show = (q, a, b, off = new THREE.Vector3(0, 0.007, 0)) => {
    const k = g.visible ? Math.min(list.length, Math.round(Math.abs(q) * 3)) : 0;
    list.forEach((m, i) => {
      m.visible = i < k;
      if (!m.visible) return;
      m.material.map = signTex(Math.sign(q));
      m.position.lerpVectors(a, b, k === 1 ? 0.5 : i / (k - 1)).add(off);
    });
  };
  return g;
}
// 摩擦的噼啪声、接触的“嗒”一声：很短的噪声脉冲
function crackle(gain = 0.05, dur = 0.03) {
  const a = audio(), n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
  const src = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
  f.type = 'highpass'; f.frequency.value = 2500; g.gain.value = gain;
  src.buffer = buf; src.connect(f).connect(g).connect(a.destination); src.start();
}

export default {
  id: 'electroscope',
  fig: '',
  title: 'نوعا الشحنة · الكشّاف الكهربائي',
  stampText: 'رصد',
  predict: {
    q: 'نلمس بساق زجاجية مدلوكة بالحرير الكرة المعدنية للكشّاف الكهربائي.<br>فإن الورقتين المعدنيتين في أسفل الكشّاف…',
    hint: 'تجارب إضافية · الكهرباء',
    options: ['تنفرجان', 'تنطبقان أكثر', 'لا تتغيران'],
    answer: 0,
  },
  conclusion: {
    crops: [{ page: 47, rect: [62, 116, 362, 262] }, { page: 47, rect: [62, 344, 362, 430] }],   // 课本第 41 页
    quote: 'في الطبيعة نوعان فقط من الشحنة. سمّى العلماء الشحنة التي تحملها ساق زجاجية مدلوكة بالحرير شحنة موجبة، والشحنة التي تحملها ساق مطاطية مدلوكة بالفرو شحنة سالبة. الشحنات المتماثلة تتنافر، والمختلفة تتجاذب. … وإذا لمسنا الكرة المعدنية للكشّاف بجسم مشحون، انتقل جزء من الشحنة إلى ورقتيه المعدنيتين، فتحمل الورقتان شحنة من نوع واحد، فتنفرجان لتنافرهما.',
    why: 'ساقان زجاجيتان مدلوكتان بالحرير تحملان شحنة من نوع واحد، فعند تقريبهما تُدفع الساق المعلّقة بعيداً؛ أما الساق المطاطية المدلوكة بالفرو فتحمل النوع الآخر، فعند تقريبها تجذب الساق الزجاجية. والكرة المعدنية والساق المعدنية والورقتان المعدنيتان في الكشّاف كلها نواقل، فما إن يلمس جسم مشحون الكرة حتى تنتقل الشحنة إلى الورقتين، فتتنافر الشحنات المتماثلة وتنفرج الورقتان؛ وكلما زادت الشحنة زادت زاوية الانفراج. وإذا لمسناها بعد ذلك بساق تحمل شحنة مختلفة، تعادلت الشحنتان، فتنطبق الورقتان أولاً. وإذا لمسنا الكرة باليد، انتقلت الشحنة عبر الجسم إلى الأرض، فانطبقت الورقتان. (علامتا «+» و«−» في الصورة توضيحيتان، فالشحنات الحقيقية لا تُرى.)',
    src: 'تجارب إضافية · الكهرباء',
  },

  create({ tag }) {
    const group = new THREE.Group();
    const glassMat = () => new THREE.MeshPhysicalMaterial({ color: 0xbfe3f2, transparent: true, opacity: 0.8, roughness: 0.1 });

    // ================= 场景①：吊着的玻璃棒 =================
    const rodsG = new THREE.Group();
    const st = stand({ height: 0.25, baseW: 0.09, baseD: 0.07 });
    st.position.set(PH.x - 0.09 - st.rodX, 0, PH.z - 0.03);
    const arm = st.clamp(0.24, 0.1);
    arm.rotation.y = -Math.atan2(0.03, 0.09);
    const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.0004, 0.0004, 0.24 - H - 0.006, 4), new THREE.MeshBasicMaterial({ color: 0x555555 }));
    thread.position.set(PH.x, (0.24 + H + 0.006) / 2, PH.z);
    const hang = new THREE.Group();
    hang.position.copy(PH);
    const hr = glassEdge(new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, ROD, 14), glassMat()));
    hr.rotation.z = Math.PI / 2;
    const stir = inked(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.009, 0.009), paint(0xc8cdd4)), { width: 1 });
    stir.position.y = 0.004;
    hang.add(hr, stir);
    rodsG.add(st, thread, hang);
    group.add(rodsG);
    const hangMarks = marks(); group.add(hangMarks);

    // ================= 场景②：验电器 =================
    const scope = new THREE.Group();
    scope.position.set(PE.x, 0, PE.z);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.075, 0.032), new THREE.MeshLambertMaterial({ color: 0x9fd0ea, transparent: true, opacity: 0.22, depthWrite: false }));
    box.position.y = 0.0425;
    const frame = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: 0x4f9ccc }));
    frame.position.copy(box.position);
    const foot = inked(new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.005, 0.04), paint(0x5aa9d6)));
    foot.position.y = 0.0025;
    const pad = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.006, 14), paint(0xf2f2f2)));
    pad.position.y = 0.083;
    const metal = paint(0xc9ccd2);
    const srod = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, H - 0.045, 10), metal);
    srod.position.y = 0.045 + (H - 0.045) / 2 - 0.004;
    const ball = hull(new THREE.Mesh(new THREE.SphereGeometry(0.008, 20, 14), metal), 0.001);
    ball.position.y = H - 0.002;
    const leafGeo = new THREE.PlaneGeometry(0.009, 0.03); leafGeo.translate(0, -0.015, 0);
    const leafMat = new THREE.MeshLambertMaterial({ color: 0xe8c96a, side: THREE.DoubleSide, emissive: 0x3a2a00 });
    const leaves = [-1, 1].map((sx) => { const l = new THREE.Mesh(leafGeo, leafMat); l.position.y = 0.047; l.userData.s = sx; return l; });
    scope.add(box, frame, foot, pad, srod, ball, ...leaves);
    group.add(scope);
    const ballMarks = marks(4), leafMarks = [marks(3), marks(3)];
    group.add(ballMarks, ...leafMarks);
    // 接触时的小火花
    const spark = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xbfe0ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    spark.scale.setScalar(0.03); group.add(spark);
    // 来摸金属球的手指
    const finger = hull(new THREE.Mesh(new THREE.CapsuleGeometry(0.0065, 0.03, 6, 12), paint(0xf1c7a2)), 0.001);
    finger.visible = false; group.add(finger);

    // ================= 手里的棒、丝绸、毛皮 =================
    const held = new THREE.Group();
    const mk = (type) => {
      const m = type === 'glass' ? glassEdge(new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, ROD, 14), glassMat())) : hull(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, ROD, 14), paint(0x2b2b30)), 0.001);
      m.rotation.z = Math.PI / 2; m.position.x = ROD / 2;          // 棒尖在 held 的原点，手握在 +x 那一端
      return m;
    };
    const rods = { glass: mk('glass'), rubber: mk('rubber') };
    const hand = hull(new THREE.Mesh(new THREE.SphereGeometry(0.012, 14, 10), paint(0xf1c7a2)), 0.0012);
    hand.scale.set(1.5, 1, 1); hand.position.set(ROD - 0.006, 0, 0);
    const pick = new THREE.Mesh(new THREE.BoxGeometry(ROD + 0.03, 0.04, 0.04), new THREE.MeshBasicMaterial({ visible: false }));
    pick.position.x = ROD / 2; pick.userData.pick = true;
    held.add(rods.glass, rods.rubber, hand, pick);
    group.add(held);
    const heldMarks = marks(9);
    group.add(heldMarks);
    // 桌上一个小托盘：丝绸、毛皮
    const tray = inked(new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.006, 0.05), paint(0xdcd2bd)), { width: 1 });
    const fuzz = canvasTex(128, 64, (g, w, h) => { g.fillStyle = '#8a6a48'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.strokeStyle = `rgba(${50 + Math.random() * 70},${35 + Math.random() * 35},20,.7)`; const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y + 6); g.stroke(); } });
    const silk = inked(new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.008, 0.04), new THREE.MeshLambertMaterial({ color: 0xf6f1e6 })), { width: 1 });
    const fur = inked(new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.012, 0.04), new THREE.MeshLambertMaterial({ map: fuzz })), { width: 1 });
    const cloths = { glass: silk, rubber: fur };
    // 托盘前沿放着另一根棒：点它就换着拿
    const spare = { glass: mk('glass'), rubber: mk('rubber') };
    for (const m of Object.values(spare)) { m.position.set(0.1, 0.011, 0.034); group.add(m); }
    group.add(tray, silk, fur);
    const clothMarks = { glass: marks(6, 0.007), rubber: marks(6, 0.007) };
    group.add(clothMarks.glass, clothMarks.rubber);
    const tSilk = tag('حرير', 'pill'), tFur = tag('فرو', 'pill'), tHint = tag('', 'pill');

    const S = { type: 'glass', q: 0, cq: { glass: 0, rubber: 0 }, hangQ: 2, Qe: 0, ang: -0.75, av: 0, touching: false, rubbing: 0, grabOff: 0.06, lastX: null, spark: 0, finger: 0, seen: new Set(), show: true, wrongT: 0, rubDrag: { glass: 0, rubber: 0 } };
    let W = null;
    const zPlane = () => 0;
    const clothX = { glass: 0.13, rubber: 0.2 };
    const layoutCloths = () => {
      const z = zPlane();
      tray.position.set(0.165, 0.003, z);
      silk.position.set(clothX.glass + S.rubDrag.glass, 0.006 + 0.004, z);
      fur.position.set(clothX.rubber + S.rubDrag.rubber, 0.006 + 0.006, z);
      tSilk.loc(group, clothX.glass, 0.004, z + 0.04); tFur.loc(group, clothX.rubber, 0.004, z + 0.04);
    };
    const setType = (t) => { S.type = t; S.q = 0; rods.glass.visible = t === 'glass'; rods.rubber.visible = t === 'rubber'; spare.glass.visible = t !== 'glass'; spare.rubber.visible = t !== 'rubber'; };
    const resetHeld = () => { held.position.set(0.08, H + 0.04, 0); S.touching = false; };
    const status = (m) => W?.status(m);
    const hint = (t, x, y, z) => (t ? tHint.loc(group, x, y, z).text(t) : tHint.loc(group, 0, -9, 0));
    const tip = () => held.position;
    const ballPos = () => new THREE.Vector3(PE.x, H - 0.002, PE.z);
    const qText = () => (Math.abs(S.q) < 0.15 ? 'غير مشحونة' : `تحمل شحنة ${S.q > 0 ? 'موجبة' : 'سالبة'} (${'●'.repeat(Math.max(1, Math.round(Math.abs(S.q))))})`);
    // 拖动：棒在面前的竖直平面里移动；碰到金属球就停在球面上；不会穿进桌面和托盘
    const drag = { obj: pick, anchor: held, plane: 'xy', offset: 0, keepOffset: true, onDrag: (p) => {
      const x = clamp(p.x, -0.2, 0.2), y = clamp(p.y, CLOTH_Y + 0.0045 + 0.004, 0.22);
      const dx = S.lastX == null ? 0 : x - S.lastX;
      S.lastX = x;
      held.position.set(x, y, zPlane());
      {
        const b = ballPos(), d = held.position.clone().sub(b);
        if (d.length() < 0.0125) held.position.copy(b).add(d.setLength(0.0125));
      }
      // 是否压在某块布上：棒身和布在 x 方向有重叠，并且贴着布面
      // 蹭的是哪块布：看手按着棒的那一点（鼠标）在哪块布的上方
      const onCloth = y < CLOTH_Y + 0.016 ? Object.keys(cloths).find((k) => Math.abs(p.x + S.grabOff - clothX[k]) < 0.035) : null;
      if (onCloth && Math.abs(dx) > 1e-5) {
        S.rubDrag[onCloth] = clamp(S.rubDrag[onCloth] + dx * 0.25, -0.006, 0.006);        // 布被带着动一点
        if (onCloth === S.type) {
          const before = Math.abs(S.q);
          S.q = clamp(S.q + (S.type === 'glass' ? 1 : -1) * Math.abs(dx) * 7, -QMAX, QMAX);
          S.cq[onCloth] = -S.q;                                                          // 布带上等量的异种电荷
          if (Math.random() < Math.min(0.9, Math.abs(dx) * 60)) crackle(0.03 + Math.random() * 0.03);
          if (Math.floor(Math.abs(S.q) * 2) > Math.floor(before * 2)) W?.out.set('q', qText());
          S.rubbing = 0.4;
        } else if (S.wrongT <= 0) { S.wrongT = 2; status(S.type === 'glass' ? 'في الكتاب نَدلك الساق الزجاجية بـ<b>الحرير</b>. اسحبها إلى الحرير وافركها.' : 'في الكتاب نَدلك الساق المطاطية بـ<b>الفرو</b>. اسحبها إلى الفرو وافركها.'); }
      }
    }, onStart: (p0) => { S.lastX = held.position.x; S.grabOff = p0 ? p0.x - held.position.x : 0.06; }, onEnd: () => { S.lastX = null; } };
    const touchBall = () => {
      S.finger = 1; S.askAway = false; W?.hideAsk?.();
      const had = Math.abs(S.Qe) > 0.05;
      setTimeout(() => { S.Qe = 0; crackle(0.06, 0.02); if (had) { W?.goal.done('ground'); status('لمست الكرة المعدنية باليد: انتقلت الشحنة عبر الجسم إلى الأرض، فلم يعد الكشّاف مشحوناً، و<b>انطبقت</b> الورقتان.'); } else status('الكشّاف غير مشحون أصلاً، فلم تتغير الورقتان.'); }, 250);
    };
    drag.hint = () => (Math.abs(S.q) < 0.3 ? `اضغط واسحب إلى ${S.type === 'glass' ? 'الحرير' : 'الفرو'} وافرك ذهاباً وإياباً` : 'اسحبها: قرّبها من الساق الزجاجية المعلّقة، أو المس بها الكرة المعدنية للكشّاف');
    const pointer = draggable(group, [drag], {
      tip: tag('', 'pill'),
      taps: [{ obj: ball, hint: 'انقر = المس الكرة المعدنية باليد', onTap: () => touchBall() },
        ...['glass', 'rubber'].map((k) => ({ obj: spare[k], hint: k === 'glass' ? 'انقر: خذ الساق الزجاجية' : 'انقر: خذ الساق المطاطية', onTap: () => { setType(k); S.typeSeg?.set(k === 'glass' ? 0 : 1); resetHeld(); W?.out.set('q', qText()); status(k === 'rubber' ? 'أخذت الساق المطاطية. اسحبها إلى <b>الفرو</b> وافركها ذهاباً وإياباً بضع مرات.' : 'أخذت الساق الزجاجية. اسحبها إلى <b>الحرير</b> وافركها ذهاباً وإياباً بضع مرات.'); } }))],
    });
    setType('glass');

    return {
      group,
      size: { w: 0.55, d: 0.2, h: 0.25 },
      view: { elev: 28, azim: 0, lookY: 0.42, margin: 1.15 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 'q', label: 'الساق في يدك', span: true }, { key: 'e', label: 'ورقتا الكشّاف المعدنيتان', span: true }]);
        const type = seg('في اليد', ['ساق زجاجية', 'ساق مطاطية'], (_, k) => { setType(k ? 'rubber' : 'glass'); resetHeld(); W.out.set('q', qText()); status(k ? 'أخذت الساق المطاطية. اسحبها إلى <b>الفرو</b> وافركها ذهاباً وإياباً بضع مرات.' : 'أخذت الساق الزجاجية. اسحبها إلى <b>الحرير</b> وافركها ذهاباً وإياباً بضع مرات.'); });
        S.typeSeg = type;
        const showQ = seg('الشحنات (توضيحي)', ['أظهر', 'أخفِ'], (_, k) => { S.show = !k; });
        ui.controls.append(note('على يسار الطاولة ساق زجاجية معلّقة، وفي الوسط الكشّاف الكهربائي، وعلى اليمين الحرير والفرو، وأمام الصينية ساق أخرى (انقر عليها لتبدّل بينهما). <b>اضغط على الساق التي في يدك واسحبها</b>، وافركها أولاً بالقماش ذهاباً وإياباً، ثم اسحبها وجرّب. و<b>النقر على الكرة المعدنية</b> = لمسها باليد.'), type.el, out.el, showQ.el, buttons([{ text: 'ادلكها', ghost: true, onClick: () => { S.q = clamp(S.q + (S.type === 'glass' ? 1 : -1), -QMAX, QMAX); S.cq[S.type] = -S.q; crackle(0.05); W.out.set('q', qText()); status(S.type === 'glass' ? 'صارت الساق الزجاجية تحمل شحنة <b>موجبة</b> (والحرير شحنة سالبة مساوية). اسحبها وقرّبها من الساق الزجاجية المعلّقة، أو المس بها الكرة المعدنية للكشّاف.' : 'صارت الساق المطاطية تحمل شحنة <b>سالبة</b> (والفرو شحنة موجبة مساوية). اسحبها وجرّب.'); } }, { text: 'المس الكرة المعدنية باليد', ghost: true, onClick: () => touchBall() }]).el, buttons([{ text: 'خذ ساقاً غير مشحونة', ghost: true, onClick: () => { setType(S.type); resetHeld(); W.out.set('q', qText()); } }]).el);
        const away = buttons(['الورقتان ما زالتا منفرجتين', 'انطبقت الورقتان', 'انفرجتا أكثر مما عند اللمس'].map((t, j) => ({ text: t, ghost: true, onClick: () => {
          if (j !== 0) return status('انظر مرة أخرى إلى الورقتين المعدنيتين أسفل الكشّاف.');
          away.el.hidden = true; S.hideLeaf = false; W.goal.done('open'); S.seen.add('open');
          status(`صحيح: بعد إبعاد الساق <b>بقيت</b> الورقتان <b>منفرجتين</b>؛ فعند اللمس انتقلت الشحنة من الساق إلى الكشّاف، فحملت الورقتان شحنة من <b>نوع واحد</b>، فتنافرتا. ${S.sawNear ? '(قبل قليل عندما قرّبت الساق دون لمس انفرجت الورقتان قليلاً، ثم انطبقتا عند إبعادها؛ فذلك كان إعادة توزّع للشحنات داخل الكشّاف بالجذب والتنافر، ولم تنتقل إليه شحنة.) ' : ''}انقر الآن على الكرة المعدنية، لتلمسها باليد.`);
        } })));
        away.el.hidden = true;
        ui.controls.append(away.el);
        W = { hideAsk: () => { away.el.hidden = true; S.hideLeaf = false; }, ask: () => { away.el.hidden = false; S.hideLeaf = true; status('أُبعدت الساق. كيف حال الورقتين الآن؟'); }, out, status: (m) => ui.status(m), goal: goals(ui, [['repel', 'قرّب ساقاً زجاجية مدلوكة بالحرير من الساق الزجاجية المعلّقة'], ['attract', 'قرّب ساقاً مطاطية مدلوكة بالفرو من الساق الزجاجية المعلّقة'], ['open', 'اجعل ورقتي الكشّاف تنفرجان'], ['ground', 'المس الكرة المعدنية باليد، لتنطبق الورقتان']]) };
        W.out.set('q', qText()); W.out.set('e', 'منطبقتان');
        resetHeld(); layoutCloths();
        status('في يدك ساق زجاجية. <b>اضغط عليها، واسحبها إلى الحرير في الزاوية اليمنى السفلى، وافركها يميناً ويساراً بضع مرات</b>، لتُشحن.');
      },
      update(dt) {
        S.wrongT -= dt;
        for (const k of Object.keys(S.rubDrag)) S.rubDrag[k] *= 1 - Math.min(1, dt * 6);
        layoutCloths();
        if (S.rubbing > 0) { S.rubbing -= dt; if (S.rubbing <= 0 && Math.abs(S.q) > 0.5 && held.position.y < 0.05) status(`${S.type === 'glass' ? 'صارت الساق الزجاجية تحمل شحنة <b>موجبة</b>، والحرير شحنة سالبة مساوية' : 'صارت الساق المطاطية تحمل شحنة <b>سالبة</b>، والفرو شحنة موجبة مساوية'}. اسحب الساق الآن: قرّبها من طرف <b>الساق الزجاجية المعلّقة</b> على اليسار، أو المس بها الكرة المعدنية في أعلى <b>الكشّاف</b>.`); }
        const T = tip();
        // ---- 吊棒的转动：两端各带一半电荷，受手中棒尖附近电荷的力 ----
        {
          // 手中棒上的电荷：摩擦过的那一段（棒尖起 8 cm），分成 4 个点
          const srcs = [0.006, 0.026, 0.046, 0.066].map((d) => T.clone().add(new THREE.Vector3(d, 0, 0)));
          const dirOf = (a) => new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
          let torque = 0;
          const dir = dirOf(S.ang);
          for (const sgn of [1, -1]) {
            const r = dir.clone().multiplyScalar(((sgn * ROD) / 2) * 0.85);
            const e = PH.clone().add(r);
            for (const src of srcs) {
              const d = e.clone().sub(src), dist = Math.max(0.012, d.length());
              const F = d.normalize().multiplyScalar(((S.q / 4) * (S.hangQ / 2) * 1.4e-4) / (dist * dist));
              torque += r.z * F.x - r.x * F.z;
            }
          }
          const prev = S.ang;
          S.av += (torque * 900 - S.av * 0.9) * dt;      // 阻尼小一些：吊棒会晃一晃再停
          S.ang += S.av * dt;
          // 两根棒不能互相穿过：吊棒碰到手中的棒就停在那里（被吸过来时会贴住）
          const gap = (a) => {
            const dd = dirOf(a); let m = 9;
            for (let i = -5; i <= 5; i++) {
              const q = PH.clone().add(dd.clone().multiplyScalar((i / 5) * (ROD / 2)));
              const px = clamp(q.x, T.x, T.x + ROD);
              m = Math.min(m, Math.hypot(q.x - px, q.y - T.y, q.z - T.z));
            }
            return m;
          };
          if (gap(S.ang) < 0.0085 && gap(S.ang) < gap(prev)) {
            S.ang = gap(prev) >= 0.0085 ? prev : [prev + 0.03, prev - 0.03].sort((x, y) => gap(y) - gap(x))[0];
            S.av = 0;
            if (Math.abs(S.q) > 0.4 && S.q * S.hangQ < 0 && !S.seen.has('attract')) { S.seen.add('attract'); W?.goal.done('attract'); status('<b>انجذبت</b> الساق الزجاجية المعلّقة حتى التصقت بالساق المطاطية في يدك: فهما تحملان شحنتين <b>مختلفتين</b>، فتتجاذبان.'); }
          }
          const src = srcs[0];
          hang.rotation.y = S.ang;
          const near = Math.min(...[1, -1].map((sg) => PH.clone().add(dir.clone().multiplyScalar((sg * ROD) / 2)).distanceTo(src)));
          if (near < 0.06 && Math.abs(S.av) > 0.25 && Math.abs(S.q) > 0.4) {
            const rep = S.q * S.hangQ > 0, key = rep ? 'repel' : 'attract';
            if (!S.seen.has(key)) { S.seen.add(key); W?.goal.done(key); status(rep ? '<b>دُفعت</b> الساق الزجاجية المعلّقة بعيداً: فالساقان الزجاجيتان المدلوكتان بالحرير تحملان شحنة من <b>نوع واحد</b>، فتتنافران. جرّب الآن الساق المطاطية (المدلوكة بالفرو).' : '<b>انجذبت</b> الساق الزجاجية المعلّقة: فالساق المطاطية المدلوكة بالفرو والساق الزجاجية المدلوكة بالحرير تحملان شحنتين <b>مختلفتين</b>، فتتجاذبان.'); }
          }
          const [e1, e2] = [1, -1].map((sg) => PH.clone().add(dir.clone().multiplyScalar(((sg * ROD) / 2) * 0.9)));
          hangMarks.visible = S.show; hangMarks.show(S.hangQ, e1, e2);
          S.nearH = near;
        }
        // ---- 验电器：接触转移电荷；靠近感应 ----
        {
          const db = T.distanceTo(ballPos());
          const touch = db < 0.0135;
          if (touch && !S.touching) {
            const tot = S.q + S.Qe, before = S.Qe;
            S.Qe = tot * 0.4; S.q = tot * 0.6;
            if (Math.abs(tot) > 0.1) { crackle(0.08, 0.02); S.spark = 1; }
            W?.out.set('q', qText());
            if (Math.abs(S.Qe) > 0.2) { if (!S.seen.has('open')) { S.askAway = true; S.hideLeaf = true; } status(Math.abs(before) > 0.2 && Math.sign(before) !== Math.sign(tot) ? 'تعادل جزء من شحنة الكشّاف الأصلية مع الشحنة المختلفة على الساق، فانطبقت الورقتان أولاً ثم انفرجتا من جديد.' : 'لمست الساق الكرة المعدنية، فانفرجت الورقتان. <b>أبعد الساق</b> الآن، وراقب الورقتين.'); }
            else if (Math.abs(before) > 0.2) status('تعادلت الشحنتان، فانطبقت الورقتان.');
            else if (Math.abs(tot) <= 0.1) status('هذه الساق غير مشحونة، فلا تتحرك ورقتا الكشّاف. ادلكها أولاً.');
          }
          S.touching = touch;
          const ind = touch ? 0 : S.q * Math.min(0.25, Math.pow(0.02 / Math.max(0.014, db), 3)) * 0.4;     // 感应：比接触后小得多
          const leafQ = S.Qe + ind;
          const target = Math.min(0.85, 0.5 * Math.sqrt(Math.max(0, Math.abs(leafQ) - 0.02)));
          for (const l of leaves) l.rotation.z += (l.userData.s * target - l.rotation.z) * Math.min(1, dt * 6);
          W?.out.set('e', S.hideLeaf ? 'انظر إلى الورقتين أسفل الكشّاف' : target < 0.05 ? 'منطبقتان' : `منفرجتان (نحو \u2066${Math.round((target * 2 * 180) / Math.PI)}°\u2069)`);
          if (Math.abs(S.Qe) < 0.05 && target > 0.08 && !touch) S.sawNear = true;         // 只靠近、没碰：也会张开一点（感应）
          // 碰过球、把棒拿开以后，让学生自己说箔片怎样
          if (S.askAway && db > 0.05 && Math.abs(S.Qe) > 0.2) { S.askAway = false; W?.ask(); }
          const bp = ballPos(), lb = new THREE.Vector3(PE.x, 0.047, PE.z);
          ballMarks.visible = S.show; leafMarks.forEach((m) => (m.visible = S.show));
          ballMarks.show(touch ? 0 : -ind * 0.8 + S.Qe * 0.3, bp.clone().add(new THREE.Vector3(-0.006, 0.006, 0)), bp.clone().add(new THREE.Vector3(0.006, 0.006, 0)), new THREE.Vector3(0, 0.004, 0.006));
          leaves.forEach((l, i) => { const a = l.rotation.z; leafMarks[i].show(leafQ * 0.5, lb.clone().add(new THREE.Vector3(Math.sin(a) * 0.01, -Math.cos(a) * 0.01, 0.004)), lb.clone().add(new THREE.Vector3(Math.sin(a) * 0.024, -Math.cos(a) * 0.024, 0.004)), new THREE.Vector3(l.userData.s * 0.004, 0, 0)); });
          // 提示：带了电、棒尖离哪个近就提示哪个
          if (Math.abs(S.q) > 0.4 && db < 0.09 && db > 0.03 && db < S.nearH) hint('المس هنا (الكرة المعدنية)', PE.x, H + 0.03, 0);
          else if (Math.abs(S.q) > 0.4 && S.nearH < 0.1 && S.nearH > 0.05) hint('قرّب رأس الساق من هذا الطرف', PH.x + 0.05, H + 0.03, 0);
          else hint('');
        }
        // 火花、手指
        S.spark = Math.max(0, S.spark - dt * 4);
        spark.position.copy(ballPos()); spark.material.opacity = S.spark;
        S.finger = Math.max(0, S.finger - dt * 1.6);
        finger.visible = S.finger > 0;
        if (finger.visible) { const k = Math.sin(S.finger * Math.PI); finger.position.set(PE.x - 0.006, H + 0.008 + 0.03 * (1 - k), 0.004); finger.rotation.z = 0.5; }
        // 电荷记号：棒上（摩擦过的那一段）、布上
        heldMarks.visible = S.show;
        heldMarks.show(S.q, held.position.clone().add(new THREE.Vector3(0.006, 0, 0)), held.position.clone().add(new THREE.Vector3(ROD * 0.65, 0, 0)));
        for (const k of Object.keys(cloths)) { clothMarks[k].visible = S.show; const c = cloths[k].position; clothMarks[k].show(S.cq[k] * 0.6, c.clone().add(new THREE.Vector3(-0.02, 0, 0)), c.clone().add(new THREE.Vector3(0.02, 0, 0)), new THREE.Vector3(0, 0.01, 0)); }
      },
      debug: { S, held },
    };
  },
};
