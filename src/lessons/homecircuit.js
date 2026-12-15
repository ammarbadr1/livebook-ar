// 第十九章 第2节 家庭电路的基本组成。三个小实验放在一张桌上，切换：
//   ① 图19.2-1 金属丝会熔断吗：铅锑合金丝 AB、导线 BC、铜丝 CD 串联在电路里，拖滑动变阻器的滑片使电流增大——铅锑合金丝发红、熔断，铜丝没事。
//   ② 图19.2-5 用测电笔辨别相线和中性线：拿着测电笔，笔尖碰插座的两个孔；手指要抵住笔尾的金属帽，接触相线时氖管才发光。
//   ③ 图19.2-6 电灯和开关怎样接入家庭电路：开关接在相线上还是中性线上？断开开关后去摸灯座的金属部分，看安不安全。
// 物理：① 电流 I = U/(R变 + R丝)，电阻丝温度跟 I² 成正比地升高，铅锑合金熔点低（约 200 ℃）、电阻大，铜熔点高、电阻小。示意数值。
import * as THREE from 'three';
import { seg, buttons, goals, note } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { glowTexture, canvasTex } from './kit/props.js';
import { paint, inked, hull } from '../live/ink.js';

export default {
  id: 'homecircuit',
  fig: '',
  title: 'الدارة المنزلية: المصهر وقلم الاختبار وطريقة وصل القاطعة',
  stampText: 'استقصاء',
  predict: {
    q: 'سلك من سبيكة الرصاص والأنتيموان وسلك نحاسي موصولان على التسلسل في دارة (شدة التيار واحدة)، ونزيد شدة التيار تدريجياً…',
    hint: 'تجارب إضافية · الكهرباء',
    options: ['ينصهر السلك النحاسي أولاً', 'ينصهر سلك سبيكة الرصاص والأنتيموان أولاً', 'ينصهران معاً'],
    answer: 1,
  },
  conclusion: {
    crops: [{ page: 140, rect: [158, 580, 460, 656] }, { page: 141, rect: [60, 44, 360, 98] }, { page: 142, rect: [158, 530, 460, 656] }, { page: 143, rect: [60, 44, 360, 70] }],
    quote: 'سلك سبيكة الرصاص والأنتيموان المساوي للسلك النحاسي في الطول ومساحة المقطع، مقاومته أكبر بكثير، ودرجة انصهاره أخفض بكثير. فإذا كبرت شدة التيار أكثر من اللازم، انصهر سلك السبيكة لارتفاع حرارته، فقطع الدارة، فيحميها. … ومن منظور السلامة، يجب أن تُوصل قاطعة المصباح بين خط الطور والمصباح.',
    why: 'في الوصل على التسلسل تكون شدة التيار واحدة، ومن \u2066Q = I²Rt\u2069 فإن سلك السبيكة الأكبر مقاومة يولّد حرارة أكثر، ودرجة انصهاره أخفض، فينصهر أولاً ويقطع الدارة؛ وهذا دور المصهر. ولا يجوز استبدال المصهر بسلك نحاس أو حديد. وإذا لامس رأس قلم الاختبار خط الطور، مرّ التيار عبر القلم والجسم إلى الأرض، فأضاء أنبوب النيون؛ وإذا لامس الخط المحايد لم يضئ. وفي القلم مقاومة كبيرة جداً، فالتيار صغير جداً، ولا خطر على الإنسان؛ لكن لا يجوز لمس معدن رأس القلم باليد. والقاطعة موصولة بخط الطور، فإذا فُتحت انفصل حامل المصباح عن خط الطور، فيكون إصلاح المصباح آمناً.',
    src: 'تجارب إضافية · الكهرباء',
  },

  create({ tag, reframe }) {
    const group = new THREE.Group();
    const S = { scene: 'fuse', pos: 1, fuseT: 25, cuT: 25, blown: false, held: false, cap: true, pen: new THREE.Vector3(0.0, 0.075, -0.016), swOn: true, swLive: true, seen: new Set(), shockT: 0 };
    let W = null;
    const status = (m) => W?.status(m);

    // ================= ① 熔丝 =================
    const fuseG = new THREE.Group();
    const board = inked(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.008, 0.06), paint(0xdfe9f4)), { width: 1.2 }); board.position.set(0, 0.03, -0.02);
    const legs = [-1, 1].map((s) => { const l = inked(new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.03, 0.05), paint(0xb8bec8)), { width: 1 }); l.position.set(s * 0.09, 0.015, -0.02); return l; });
    fuseG.add(board, ...legs);
    const PX = [-0.08, -0.025, 0.025, 0.08];
    PX.forEach((x, i) => { const p = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.008, 12), paint(0xc0392b)), 0.0008); p.position.set(x, 0.038, -0.02); fuseG.add(p); tag('ABCD'[i], 'mag').loc(fuseG, x, 0.04, 0.0); });
    const mkWire = (x0, x1, col, r) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, x1 - x0, 8), new THREE.MeshBasicMaterial({ color: col })); m.rotation.z = Math.PI / 2; m.position.set((x0 + x1) / 2, 0.042, -0.02); fuseG.add(m); return m; };
    const fuseL = mkWire(PX[0], PX[1], 0x8a8f99, 0.0009), fuseR = null;
    const lead = mkWire(PX[1], PX[2], 0xe08a3c, 0.0012);
    const cu = mkWire(PX[2], PX[3], 0xc8743a, 0.0009);
    const glowF = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xff6a2a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); glowF.position.set((PX[0] + PX[1]) / 2, 0.045, -0.02); glowF.scale.set(0.06, 0.02, 1); fuseG.add(glowF);
    const drops = [0, 1].map((s) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.002, 8, 6), paint(0x8a8f99)); d.visible = false; fuseG.add(d); return d; });
    for (const [t, x] of [['سلك سبيكة الرصاص والأنتيموان', -0.052], ['سلك التوصيل', 0], ['سلك نحاسي', 0.052]]) tag(t, 'pill').loc(fuseG, x, 0.06, -0.02);
    void fuseR;
    const rh = new THREE.Group(); rh.position.set(0, 0, 0.06);
    const rc = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.12, 20), paint(0x8a5a34)), 0.001); rc.rotation.z = Math.PI / 2; rc.position.y = 0.014;
    const slider = inked(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.016), paint(0x3b4150)), { width: 1 }); slider.position.y = 0.028;
    rh.add(rc, slider); fuseG.add(rh);
    tag('المقاومة المتغيرة (موصولة بالمولّد)', 'pill').loc(fuseG, 0, 0.0, 0.09);
    for (const pts of [[[PX[0], 0.038, -0.02], [-0.1, 0.03, 0.02], [-0.06, 0.015, 0.06]], [[PX[3], 0.038, -0.02], [0.1, 0.03, 0.02], [0.06, 0.015, 0.06]]]) fuseG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 20, 0.0012, 5, false), paint(0xe08a3c)));
    group.add(fuseG);
    const tI = tag('', 'pill');

    // ================= ② 测电笔 =================
    const penG = new THREE.Group();
    const socket = inked(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.012), paint(0xf4f4f0)), { width: 1.2 }); socket.position.set(0, 0.04, -0.04);
    const holes = [-1, 1].map((s) => { const h = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.012, 0.004), new THREE.MeshBasicMaterial({ color: 0x222222 })); h.position.set(s * 0.016, 0.04, -0.0335); penG.add(h); return h; });
    // 墙里的两根线看不出哪根是相线，要用测电笔找
    const backWires = [[0x6b6f78, -0.016], [0x6b6f78, 0.016]].map(([c, x]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.08, 6), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, 0.08, -0.047); penG.add(m); return m; });
    void backWires;
    penG.add(socket);
    tag('الثقب الأيسر', 'pill').loc(penG, -0.03, 0.075, -0.035); tag('الثقب الأيمن', 'pill').loc(penG, 0.03, 0.075, -0.035);
    const pen = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.07, 12), paint(0x9fd0ea, { unique: true, transparent: true, opacity: 0.7 })); body.position.y = 0.035;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.0025, 0.012, 8), paint(0xc8cdd4)); tip.rotation.x = Math.PI; tip.position.y = -0.006;
    const neon = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.012, 8), new THREE.MeshBasicMaterial({ color: 0x553333 })); neon.position.y = 0.05;
    const neonGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xff5a2a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); neonGlow.scale.setScalar(0.04); neonGlow.position.y = 0.05;
    const capM = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.006, 12), paint(0xc8cdd4)); capM.position.y = 0.073;
    const finger = hull(new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.02, 6, 10), paint(0xf1c7a2)), 0.001); finger.position.y = 0.088;
    pen.add(body, tip, neon, neonGlow, capM, finger);
    pen.rotation.set(0.75, 0, -0.55);          // 笔从右前上方斜着插向插座面板（笔尾朝右上、朝你）
    const TIP = new THREE.Vector3(0, -0.012, 0).applyEuler(pen.rotation);     // 笔尖相对笔的原点
    const PZ = -0.0335 - TIP.z;                                                // 笔尖刚好在面板上时，笔原点的 z
    S.pen.z = PZ;
    penG.add(pen);
    group.add(penG);

    // ================= ③ 电灯和开关 =================
    const lampG = new THREE.Group();
    const lines = [[0xd9483b, 0.05, 'خط الطور (الحار)'], [0x2f6fd0, 0.02, 'الخط المحايد (البارد)']].map(([c, z, t]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.26, 8), new THREE.MeshBasicMaterial({ color: c })); m.rotation.z = Math.PI / 2; m.position.set(0, 0.004, -z); lampG.add(m); tag(t, 'pill').loc(lampG, -0.15, 0.004, -z); return m; });
    void lines;
    const lampHolder = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.014, 16), paint(0xc8cdd4)), 0.001); lampHolder.position.set(0.04, 0.03, 0.03);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.014, 16, 12), new THREE.MeshBasicMaterial({ color: 0xf2f2f2, transparent: true, opacity: 0.8 })); bulb.position.set(0.04, 0.05, 0.03);
    const bulbGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffd98a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); bulbGlow.scale.setScalar(0.08); bulbGlow.position.copy(bulb.position);
    const swBase = inked(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.01, 0.03), paint(0xf4f4f0)), { width: 1 }); swBase.position.set(-0.04, 0.005, 0.03);
    const swKey = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.006, 0.02), paint(0xe0e0e0)); swKey.position.set(-0.04, 0.012, 0.03);
    const hand = hull(new THREE.Mesh(new THREE.CapsuleGeometry(0.007, 0.03, 6, 10), paint(0xf1c7a2)), 0.001); hand.rotation.z = Math.PI / 2; hand.position.set(0.1, 0.03, 0.03);
    lampG.add(lampHolder, bulb, bulbGlow, swBase, swKey, hand);
    tag('حامل المصباح (الجزء المعدني)', 'pill').loc(lampG, 0.04, 0.012, 0.06); tag('القاطعة', 'pill').loc(lampG, -0.04, 0.0, 0.06); tag('اليد', 'pill').loc(lampG, 0.13, 0.03, 0.03);
    const lwires = [];
    const buildLamp = () => {
      lwires.forEach((m) => { lampG.remove(m); m.geometry.dispose(); }); lwires.length = 0;
      const w = (pts, col = 0xe08a3c) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 20, 0.0012, 5, false), paint(col)); lampG.add(m); lwires.push(m); };
      const live = -0.05, neu = -0.02;
      if (S.swLive) { w([[-0.06, 0.004, live], [-0.055, 0.01, 0.0], [-0.05, 0.01, 0.03]]); w([[-0.03, 0.01, 0.03], [0.0, 0.02, 0.03], [0.032, 0.03, 0.03]]); w([[0.048, 0.03, 0.03], [0.06, 0.015, 0.0], [0.065, 0.004, neu]]); }
      else { w([[0.06, 0.004, live], [0.06, 0.015, 0.0], [0.048, 0.03, 0.03]]); w([[0.032, 0.03, 0.03], [0.0, 0.02, 0.03], [-0.03, 0.01, 0.03]]); w([[-0.05, 0.01, 0.03], [-0.055, 0.01, 0.0], [-0.06, 0.004, neu]]); }
    };
    buildLamp();
    group.add(lampG);

    const setScene = (k) => { if (S.scene !== k) reframe?.(); S.scene = k; fuseG.visible = k === 'fuse'; penG.visible = k === 'pen'; lampG.visible = k === 'lamp'; };
    setScene('fuse');
    const I = () => (S.blown ? 0 : 0.5 + (1 - S.pos) * 3.5);     // A（示意）
    const holeLive = (h) => h === holes[1];          // 两孔插座：左零右火
    const pointer = draggable(group, [
      { obj: slider, plane: 'xz', offset: 0.028, hint: 'اسحب الزالقة يميناً ويساراً: غيّر شدة التيار', onDrag: (p) => { S.pos = clamp((p.x + 0.06) / 0.12, 0, 1); } },
      { obj: body, anchor: pen, plane: 'xy', offset: PZ, keepOffset: true, hint: 'اسحب قلم الاختبار: أدخل رأسه في ثقب المقبس', onDrag: (p) => { S.pen.set(clamp(p.x, -0.06, 0.06), clamp(p.y, 0.025, 0.11), PZ); } },
      { obj: hand, plane: 'xy', offset: 0.03, hint: 'اسحب اليد لتلمس الجزء المعدني من حامل المصباح', onDrag: (p) => { hand.position.set(clamp(p.x, 0.04, 0.12), clamp(p.y, 0.02, 0.05), 0.03); } },
    ], { tip: tag('', 'pill'), taps: [
      { obj: swKey, hint: () => (S.swOn ? 'انقر: افتح القاطعة' : 'انقر: أغلق القاطعة'), onTap: () => { S.swOn = !S.swOn; status(S.swOn ? 'أُغلقت القاطعة، فأضاء المصباح.' : 'فُتحت القاطعة، فانطفأ المصباح. الآن <b>اسحب اليد لتلمس حامل المصباح</b> (مثلاً لتبديل المصباح).'); } },
      { obj: capM, hint: () => (S.cap ? 'انقر: أبعد الإصبع عن الغطاء المعدني في ذيل القلم' : 'انقر: ضع الإصبع على الغطاء المعدني في ذيل القلم'), onTap: () => { S.cap = !S.cap; } },
      { obj: board, hint: 'انقر: استبدل بسلك سبيكة الرصاص والأنتيموان سلكاً جديداً', onTap: () => { if (S.blown) { S.blown = false; S.fuseT = 25; S.pos = 1; status('رُكّب سلك سبيكة جديد، وأُعيدت الزالقة إلى موضع المقاومة العظمى.'); } } },
    ] });

    return {
      group,
      size: { w: 0.3, d: 0.16, h: 0.12 },
      view: { elev: 26, azim: 0, lookY: 0.4, margin: 1.1 },
      pointer,
      mount(ui) {
        const sc = seg('ماذا تفعل', ['① هل ينصهر السلك المعدني؟', '② قلم الاختبار', '③ بأي خط نصل القاطعة؟'], (_, k) => { setScene(['fuse', 'pen', 'lamp'][k]); status(['اسحب زالقة المقاومة المتغيرة، لتزداد شدة التيار ببطء، وانظر إلى السلكين.', '<b>اسحب قلم الاختبار</b>، ليلامس رأسه الثقب الأيسر ثم الأيمن في المقبس، وانظر هل يضيء أنبوب النيون. وانقر على الغطاء المعدني في ذيل القلم لتبعد الإصبع عنه أو تضعه عليه.', 'وُصل المصباح والقاطعة. <b>انقر على القاطعة</b> لتفتحها، ثم <b>اسحب اليد لتلمس الجزء المعدني من حامل المصباح</b>. ثم جرّب طريقة وصل أخرى.'][k]); });
        const wiring = seg('③ القاطعة موصولة', ['بين خط الطور والمصباح', 'بين الخط المحايد والمصباح'], (_, k) => { S.swLive = !k; buildLamp(); S.shockT = 0; hand.position.set(0.1, 0.03, 0.03); S.lastTouch = null; ui.status(k ? 'غُيّر وصل القاطعة لتكون بين <b>الخط المحايد</b> والمصباح. افتح القاطعة، ثم المس حامل المصباح.' : 'غُيّر وصل القاطعة لتكون بين <b>خط الطور</b> والمصباح. افتح القاطعة، ثم المس حامل المصباح.'); });
        const btns = buttons([{ text: 'استبدل سلك السبيكة بسلك جديد', ghost: true, onClick: () => { S.blown = false; S.fuseT = 25; S.pos = 1; } }, { text: 'ضع الإصبع على الغطاء المعدني / أبعده', ghost: true, onClick: () => { S.cap = !S.cap; } }, { text: 'القاطعة: إغلاق / فتح', ghost: true, onClick: () => { S.swOn = !S.swOn; } }]);
        ui.controls.append(sc.el, note('يمكنك تنفيذ كل شيء على الطاولة مباشرة: <b>اسحب الزالقة</b>، و<b>اسحب قلم الاختبار</b>، و<b>اسحب اليد</b>، و<b>انقر على القاطعة وعلى الغطاء المعدني</b>.'), btns.el, wiring.el);
        const lq = buttons(['الثقب الأيسر موصول بخط الطور', 'الثقب الأيمن موصول بخط الطور'].map((t, j) => ({ text: t, ghost: true, onClick: () => {
          if (!j) return ui.status('فكّر مرة أخرى: عندما يكون الإصبع على الغطاء المعدني، في أي ثقب يضيء أنبوب النيون؟');
          lq.el.hidden = true; S.liveKnown = true; W.goal.done('live');
          ui.status('صحيح: عند إدخاله في الثقب الأيمن أضاء أنبوب النيون، فالثقب الأيمن موصول بـ<b>خط الطور</b> (الحار)؛ ففي المقبس المنزلي ذي الثقبين يكون «الأيسر محايداً والأيمن حاراً». ويمر التيار عبر القلم والجسم إلى الأرض، وفي القلم مقاومة كبيرة جداً، فالتيار صغير جداً، ولا خطر على الإنسان. الآن <b>انقر على الغطاء المعدني في ذيل القلم</b> لتبعد الإصبع عنه، وجرّب الثقب الأيمن مرة أخرى.');
        } })));
        lq.el.hidden = true;
        ui.controls.append(lq.el);
        const hq = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        hq.el.hidden = true;
        const askQ = (text, opts, hint, ok) => {
          const sh = [0, 1, 2].sort(() => Math.random() - 0.5);
          hq.btns.forEach((b, j) => { b.textContent = opts[sh[j]]; b.onclick = () => { if (sh[j]) return ui.status(hint); hq.el.hidden = true; ok(); }; });
          hq.el.hidden = false; ui.status(text);
        };
        ui.controls.append(hq.el);
        W = { askFuse: () => askQ('<b>انصهر سلك سبيكة الرصاص والأنتيموان</b>، وبقي السلك النحاسي سليماً. السلكان على التسلسل، وشدة التيار فيهما واحدة. فلماذا انقطع سلك السبيكة أولاً؟', ['مقاومته كبيرة فيولّد حرارة أكثر، ودرجة انصهاره أخفض', 'شدة التيار فيه أكبر من السلك النحاسي', 'إنه أثخن من السلك النحاسي'], 'السلكان على التسلسل، وشدة التيار فيهما واحدة. فكّر في \u2066Q = I²Rt\u2069: أيهما مقاومته أكبر؟ وأيهما درجة انصهاره أخفض؟', () => { W.goal.done('fuse'); ui.status('صحيح: في الوصل على التسلسل تكون شدة التيار واحدة، وسلك السبيكة <b>مقاومته كبيرة</b> فيولّد حرارة أكثر، و<b>درجة انصهاره أخفض</b>، فينصهر أولاً ويقطع الدارة؛ وهذا هو المصهر. ولا يجوز استبدال المصهر بسلك نحاسي.'); }),
          askSwitch: () => askQ('جرّبت طريقتي الوصل كلتيهما. يجب أن تُوصل قاطعة المصباح…', ['بخط الطور (بين خط الطور والمصباح)', 'بالخط المحايد (بين الخط المحايد والمصباح)', 'بأي خط، فالأمر سيّان'], 'تذكّر: عندما وُصلت القاطعة بأي خط حدثت الصعقة عند لمس حامل المصباح بعد فتح القاطعة؟', () => { W.goal.done('where'); ui.status('صحيح: يجب أن تُوصل القاطعة <b>بين خط الطور والمصباح</b>. فإذا فُتحت انفصل حامل المصباح عن خط الطور؛ أما إذا وُصلت بالخط المحايد، فيبقى حامل المصباح مكهرباً بعد فتحها، فيُصعق من يبدّل المصباح.'); }),
          askLive: () => { lq.el.hidden = false; ui.status('جرّبت الثقبين كليهما. أي ثقب موصول بخط الطور (الحار)؟'); }, status: (m) => ui.status(m), goal: goals(ui, [['fuse', '① زد شدة التيار، وانظر أي السلكين ينصهر'], ['live', '② جِد خط الطور بقلم الاختبار'], ['cap', '② أبعد الإصبع عن الغطاء المعدني وجرّب مرة أخرى'], ['safe', '③ صِل القاطعة بخط الطور، وبعد فتحها المس حامل المصباح'], ['danger', '③ صِل القاطعة بالخط المحايد، وبعد فتحها المس حامل المصباح'], ['where', '③ قل بأي خط يجب أن تُوصل القاطعة']]) };
        ui.status('① هل ينصهر السلك المعدني: <b>اسحب زالقة المقاومة المتغيرة</b>، لتزداد شدة التيار ببطء.');
      },
      update(dt) {
        // ① 温度：趋向 25 + k·I²·R（铅锑电阻大）
        slider.position.x = -0.06 + S.pos * 0.12;
        const i = I();
        S.fuseT += ((25 + i * i * 24) - S.fuseT) * Math.min(1, dt * 1.5);
        S.cuT += ((25 + i * i * 2.4) - S.cuT) * Math.min(1, dt * 1.5);
        if (!S.blown && S.fuseT > 200) { S.blown = true; drops.forEach((d, k) => { d.visible = true; d.position.set(-0.052 + (k - 0.5) * 0.01, 0.042, -0.02); }); S.seen.add('fuse'); W?.askFuse(); }
        fuseL.visible = !S.blown;
        fuseL.material.color.setRGB(0.54 + Math.min(0.46, (S.fuseT - 25) / 300), 0.56 - Math.min(0.3, (S.fuseT - 25) / 500), 0.6 - Math.min(0.5, (S.fuseT - 25) / 300));
        glowF.material.opacity = S.blown ? 0 : Math.max(0, (S.fuseT - 120) / 100);
        drops.forEach((d) => { if (d.visible && d.position.y > 0.035) d.position.y -= dt * 0.05; });
        if (S.scene === 'fuse') tI.loc(group, 0.07, 0.0, 0.09).text(S.blown ? 'شدة التيار 0' : `شدة التيار نحو \u2066${i.toFixed(1)} A\u2069`); else tI.loc(group, 0, -9, 0);
        // ② 测电笔
        pen.position.copy(S.pen);
        finger.visible = S.cap;
        const touching = holes.find((h) => Math.abs(h.position.x - S.pen.x - TIP.x) < 0.006 && Math.abs(S.pen.y + TIP.y - h.position.y) < 0.007);     // 笔尖在孔里
        const glow = touching && holeLive(touching) && S.cap;
        neon.material.color.setHex(glow ? 0xff6a3a : 0x553333); neonGlow.material.opacity = glow ? 0.9 : 0;
        if (touching && S.scene === 'pen') {
          const key = `${holeLive(touching)}|${S.cap}`;
          if (key !== S.penKey) {
            S.penKey = key;
            const side = touching === holes[0] ? 'الثقب الأيسر' : 'الثقب الأيمن';
            if (S.cap) {
              (S.tried ||= {})[side] = !!glow;
              if (S.liveKnown) status(glow ? 'أضاء أنبوب النيون: هذا خط الطور.' : 'لم يضئ أنبوب النيون: هذا الخط المحايد.');
              else if (S.tried['الثقب الأيسر'] != null && S.tried['الثقب الأيمن'] != null) W?.askLive();
              else status(`أُدخل رأس القلم في ${side}: أنبوب النيون ${glow ? '<b>أضاء</b>' : '<b>لم يضئ</b>'}. جرّب الثقب الآخر.`);
            } else if (holeLive(touching) && S.liveKnown) { W?.goal.done('cap'); status('الإصبع ليس على الغطاء المعدني في ذيل القلم: فلا مسار للتيار، ولا <b>يضيء</b> أنبوب النيون؛ وبهذا قد يُظن خط الطور خطاً محايداً!'); }
            else status(`أُدخل رأس القلم في ${side}: لم يضئ أنبوب النيون. (الإصبع ليس على الغطاء المعدني في ذيل القلم)`);
          }
        } else S.penKey = null;
        // ③ 电灯
        swKey.rotation.x = S.swOn ? 0.25 : -0.25;
        bulbGlow.material.opacity = S.swOn ? 0.8 : 0; bulb.material.color.setHex(S.swOn ? 0xfff2c0 : 0xf2f2f2);
        const touch = hand.position.x < 0.055;
        if (touch && S.scene === 'lamp' && !S.swOn) {
          const key = `${S.swLive}`;
          if (S.touchKey !== key) {
            S.touchKey = key;
            if (S.swLive) { W?.goal.done('safe'); status('القاطعة موصولة بـ<b>خط الطور</b>: بعد فتحها لمست اليد حامل المصباح <b>دون صعقة</b>.'); }
            else { W?.goal.done('danger'); S.shockT = 1; status('<b>صعقة كهربائية!</b> القاطعة موصولة بالخط المحايد: فُتحت القاطعة وانطفأ المصباح، لكن لمس حامل المصباح ما زال يصعق.'); }
            if (W?.goal.has('safe') && W?.goal.has('danger')) W?.askSwitch();
          }
        } else if (!touch) S.touchKey = null;
        S.shockT = Math.max(0, S.shockT - dt);
        hand.position.y += S.shockT > 0 ? Math.sin(S.shockT * 60) * 0.0006 : 0;
        hand.material.color.setHex(S.shockT > 0 ? 0xff9a7a : 0xf1c7a2);
      },
      debug: { S, setScene },
    };
  },
};
