// 图20.2-3 在通电螺线管周围放置小磁针 · 探究通电螺线管外部磁场的方向；图20.2-6 安培定则。
// 桌上：螺线管（导线绕在纸筒上）、电池盒、开关，螺线管周围一圈小磁针，玻璃板上还可以撒铁屑。
// 直接操作：点开关通电 / 断电；点电池盒把它掉个头（电流反向）；点铁棒把它插进螺线管（磁场变强）；拖小磁针；点铁屑瓶、点玻璃板。
// 面板上也有同样的操作，另外可以换一种绕法。通电螺线管外部的磁场和条形磁体一样（kit/magnet.js 的磁荷模型）；没通电时小磁针只受地磁场。
import * as THREE from 'three';
import { seg, buttons, goals, note } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { compass, filings, fieldAt, fieldLines } from './kit/magnet.js';
import { battery, switchPart } from './kit/circuit.js';
import { paint, inked, hull } from '../live/ink.js';

const PW = 0.34, PD = 0.2, PY = 0.035;            // 玻璃板（架高，螺线管在板下）
const CL = 0.11, CR = 0.013, TURNS = 14;          // 螺线管长度、半径、匝数
const EARTH = [0, -30];

export default {
  id: 'solenoid',
  fig: 'الصف التاسع · التجربة 15',
  title: 'الحقل المغناطيسي لوشيعة يمر فيها تيار',
  stampText: 'استقصاء',
  predict: {
    q: 'وضعنا حول وشيعة يمر فيها تيار حلقة من الإبر المغناطيسية الصغيرة. <b>إذا بدّلنا قطبي البطارية</b> (فانعكست جهة التيار)، فإن الإبر…',
    hint: 'الكهرباء والمغناطيسية · دراسة تأثير التيار الكهربائي في المجال المغناطيسي',
    options: ['لا تتغير', 'تدور كلها فتشير إلى الاتجاه المعاكس', 'تدور الإبر عند الطرفين فقط'],
    answer: 1,
  },
  conclusion: {
    crops: [{ page: 161, rect: [62, 50, 362, 240] }],
    quote: 'تبيّن التجربة أن الحقل المغناطيسي خارج وشيعة يمر فيها تيار يشبه حقل مغناطيس مستقيم. فطرفا الوشيعة يقابلان قطبي المغناطيس المستقيم، ويتعلق نوع كل قطب بجهة التيار في الوشيعة. ويمكن التعبير عن هذه العلاقة بقاعدة اليد اليمنى: نقبض على الوشيعة باليد اليمنى بحيث تشير الأصابع الأربعة إلى جهة التيار في لفّاتها، فيشير الإبهام إلى الطرف الذي هو القطب الشمالي N للوشيعة.',
    why: 'قبل مرور التيار لا تتأثر الإبر الصغيرة إلا بالحقل المغناطيسي الأرضي، فتشير كلها إلى الشمال والجنوب. وعند مرور التيار يصبح طرفا الوشيعة كقطبي مغناطيس مستقيم، فتترتب الإبر حولها كما تترتب حول المغناطيس المستقيم؛ وبعد قطع التيار تعود إلى اتجاهها الأصلي. وإذا بدّلنا قطبي المولّد، أو غيّرنا طريقة لفّ السلك، تنعكس جهة دوران التيار، فيتبادل القطبان N وS للوشيعة. وإذا أدخلنا في الوشيعة قضيباً من الحديد فإنه يتمغنط، ويصبح الحقل المغناطيسي أقوى بكثير.',
    src: 'المنهاج: الصف التاسع · الكهرباء والمغناطيسية · التجربة 15 — نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const S = { on: false, flip: 1, wind: 1, iron: false, lines: false, shaken: false, tapped: 0, seen: new Set(), t: 0, quiz: null };
    let W = null;
    // ---- 螺线管 ----
    const coil = new THREE.Group();
    coil.position.set(0, CR + 0.004, 0);
    const tube = hull(new THREE.Mesh(new THREE.CylinderGeometry(CR * 0.86, CR * 0.86, CL + 0.01, 24, 1, true), paint(0xf0d9a0, { side: THREE.DoubleSide })), 0.0008);
    tube.rotation.z = Math.PI / 2;
    coil.add(tube);
    let helix = null, helixCurve = null;
    const buildHelix = () => {
      if (helix) { coil.remove(helix); helix.geometry.dispose(); }
      const pts = [];
      for (let i = 0; i <= 600; i++) { const t = i / 600, a = t * Math.PI * 2 * TURNS * S.wind; pts.push(new THREE.Vector3(-CL / 2 + t * CL, Math.cos(a) * CR, Math.sin(a) * CR)); }
      // 两头的引线往前伸出来
      pts.unshift(new THREE.Vector3(-CL / 2 - 0.004, CR, 0.012)); pts.push(new THREE.Vector3(CL / 2 + 0.004, Math.cos(Math.PI * 2 * TURNS * S.wind) * CR, 0.012));
      helixCurve = new THREE.CatmullRomCurve3(pts);
      helix = new THREE.Mesh(new THREE.TubeGeometry(helixCurve, 1200, 0.0011, 5, false), paint(0xc8743a));
      coil.add(helix);
    };
    buildHelix();
    const iron = hull(new THREE.Mesh(new THREE.CylinderGeometry(CR * 0.5, CR * 0.5, CL + 0.03, 16), paint(0x6b7280)), 0.001);
    iron.rotation.z = Math.PI / 2;
    group.add(coil, iron);
    const ironHome = new THREE.Vector3(0, CR * 0.5 + 0.001, -PD / 2 - 0.03), ironIn = new THREE.Vector3(0, CR + 0.004, 0);
    iron.position.copy(ironHome);
    const ironTag = tag('قضيب حديد', 'pill');
    // 电流点：沿螺旋线流动
    const NDOT = 80;
    const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0016, 6, 4), new THREE.MeshBasicMaterial({ color: 0xfff2a8 }), NDOT);
    dots.frustumCulled = false;     // 实例位置会变，包围球不准
    dots.raycast = () => {}; coil.add(dots);
    // 线圈朝着你的那一面：几个小箭头标出导线里电流的方向（判断 N 极用）
    const curArrows = [2, 5, 8, 11].map(() => { const c = new THREE.Mesh(new THREE.ConeGeometry(0.0022, 0.007, 10), new THREE.MeshBasicMaterial({ color: 0xd4006c })); coil.add(c); return c; });
    const placeArrows = () => {
      const up = -S.wind * S.flip;        // 前面那几段导线：电流向上（+1）还是向下（−1）
      curArrows.forEach((c, i) => {
        const t = ([2, 5, 8, 11][i] + (S.wind > 0 ? 0.25 : 0.75)) / TURNS;
        c.position.set(-CL / 2 + t * CL, 0, CR + 0.0035);
        c.rotation.set(0, 0, up > 0 ? 0 : Math.PI);
        c.visible = !!S.on;
      });
    };
    const endTags = [tag('', 'mag big'), tag('', 'mag big')];
    // ---- 玻璃板、小磁针、铁屑 ----
    const plate = new THREE.Mesh(new THREE.BoxGeometry(PW, 0.003, PD), paint(0xe6f1f7, { unique: true, transparent: true, opacity: 0.4, depthWrite: false }));
    plate.position.y = PY; group.add(plate);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const b = inked(new THREE.Mesh(new THREE.BoxGeometry(0.014, PY - 0.0015, 0.014), paint(0xd9b98a)), { width: 1 }); b.position.set(sx * (PW / 2 - 0.01), (PY - 0.0015) / 2, sz * (PD / 2 - 0.01)); group.add(b); }
    const ring = [];
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; ring.push([Math.cos(a) * 0.1, Math.sin(a) * 0.055]); }
    const cps = ring.map(([x, z]) => { const c = compass({ r: 0.01 }); c.position.set(x, PY + 0.0015, z); c.setAngle(-Math.PI / 2); group.add(c); return c; });
    const fl = filings({ w: PW - 0.01, d: PD - 0.01, n: 2400, y: PY + 0.0018 });
    group.add(fl.mesh);
    const shaker = new THREE.Group();
    const jar = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.036, 18), paint(0x9aa3b2)), 0.001); jar.position.y = 0.018;
    shaker.add(jar); shaker.position.set(PW / 2 + 0.035, 0, -0.05); group.add(shaker);
    tag('برادة حديد', 'pill').loc(group, shaker.position.x, 0.005, shaker.position.z + 0.022);
    let lines = null;
    // ---- 电池、开关、导线 ----
    const bat = battery('E', { cells: 2 }); bat.group.position.set(-0.04, 0, PD / 2 + 0.045); bat.group.scale.setScalar(0.8);
    const sw = switchPart('S'); sw.group.position.set(0.09, 0, PD / 2 + 0.045);
    group.add(bat.group, sw.group);
    tag('انقر على علبة البطارية: بدّل القطبين', 'pill').loc(group, -0.04, 0.005, PD / 2 + 0.075);
    const wires = [];
    const wire = (pts) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 30, 0.0013, 6, false), paint(0xe08a3c)); m.name = "circuit-lead"; group.add(m); wires.push(m); };
    const connect = () => {
      for (const m of wires) { group.remove(m); m.geometry.dispose(); }
      wires.length = 0;
      // 左端接正极时，电流沿 helixCurve 从左到右；电池掉头后两个接点跟着变。
      bat.group.rotation.y = S.flip > 0 ? Math.PI : 0;
      const terminal = (part, key) => group.worldToLocal(part.group.localToWorld(
        new THREE.Vector3(...part.terminals[key]))).toArray();
      const left = terminal(bat, S.flip > 0 ? '+' : '-'), right = terminal(bat, S.flip > 0 ? '-' : '+');
      const a = terminal(sw, 'a'), b = terminal(sw, 'b');
      const start = helixCurve.getPoint(0).add(coil.position).toArray();
      const end = helixCurve.getPoint(1).add(coil.position).toArray();
      wire([start, [-0.085, 0.019, 0.065], [left[0], 0.032, left[2] - 0.015], left]);
      wire([end, [0.12, 0.017, 0.065], [b[0] + 0.017, 0.021, b[2] - 0.015], b]);
      wire([a, [a[0] - 0.01, 0.027, a[2] + 0.012], [right[0] + 0.012, 0.027, right[2] + 0.012], right]);
    };
    connect();

    // 电流环绕方向 × 绕法 → N 极在哪一端（+1：+x 端是 N）
    const north = () => S.flip * S.wind;
    const poles = () => {
      if (!S.on) return [];
      const q = (S.iron ? 4 : 1) * 1.2 * north(), out = [];
      for (const dz of [-CR * 0.5, 0, CR * 0.5]) { out.push({ x: CL / 2 - 0.006, z: dz, q: q / 3 }, { x: -CL / 2 + 0.006, z: dz, q: -q / 3 }); }
      return out;
    };
    const inside = (x, z, pad = 0.003) => Math.abs(x) < CL / 2 + pad && Math.abs(z) < CR + pad;
    const redraw = () => { if (lines) { group.remove(lines); lines = null; } if (S.lines && S.on) { lines = fieldLines(poles(), { n: 14, bounds: [-PW / 2, PW / 2, -PD / 2, PD / 2], y: PY + 0.003, inside }); group.add(lines); } if (S.shaken) { fl.sprinkle(fl.shown); S.tapped = 0; } };

    const status = (m) => W?.status(m);
    const toggle = () => {
      sw.closed = !sw.closed; S.on = sw.closed; redraw();
      if (S.on) { S.seen.add('on'); status('مرّ التيار! دارت الإبر الصغيرة وترتبت بنظام معيّن. قارنها بالإبر حول مغناطيس مستقيم.'); }
      else { if (S.seen.has('on')) W?.goal.done('off'); status('انقطع التيار: عادت الإبر إلى اتجاهها الأصلي (نحو الشمال والجنوب).'); }
      W?.sync();
    };
    const flipBat = () => {
      S.flip *= -1; connect(); redraw();
      if (S.on) { W?.goal.done('reverse'); status('بعد تبديل قطبي المولّد انعكست جهة التيار، فـ<b>دارت</b> الإبر كلها، وتبادل القطبان N وS للوشيعة.'); }
      else status('قُلبت علبة البطارية (تبدّل القطبان). أغلق القاطعة وانظر.');
      W?.sync();
    };
    const toggleIron = () => { S.iron = !S.iron; redraw(); if (S.iron && S.on) W?.goal.done('iron'); status(S.iron ? 'أُدخل قضيب الحديد في الوشيعة: تمغنط القضيب، وصار الحقل أقوى بكثير (ترتّب البرادة أوضح).' : 'أُخرج قضيب الحديد.'); W?.sync(); };
    const sprinkle = () => { fl.sprinkle(2400); S.shaken = true; S.tapped = 0; status('نُثرت برادة الحديد. <b>انقر على اللوح الزجاجي</b> لتنقره نقراً خفيفاً.'); };
    const tap = () => { if (!S.shaken) return status('انقر أولاً على قارورة البرادة لتنثرها.'); if (!S.on) return status('لا يمر تيار، فلن تترتب البرادة. أغلق القاطعة أولاً.'); fl.tap(poles(), inside); S.tapped++; if (S.tapped >= 2) { W?.goal.done('filings'); status('الشكل الذي ترتبت عليه البرادة يشبه شكلها حول المغناطيس المستقيم: الحقل خارج الوشيعة التي يمر فيها تيار يشبه حقل المغناطيس المستقيم.'); } };
    const drags = cps.map((c) => ({ obj: c, plane: 'xz', offset: PY, keepOffset: true, hint: 'اسحبها إلى موضع آخر', onDrag: (p) => c.position.set(clamp(p.x, -PW / 2 + 0.012, PW / 2 - 0.012), PY + 0.0015, clamp(p.z, -PD / 2 + 0.012, PD / 2 - 0.012)) }));
    const pointer = draggable(group, drags, { tip: tag('', 'pill'), taps: [
      { obj: sw.group, hint: () => (sw.closed ? 'انقر: افتح الدارة' : 'انقر: مرّر التيار'), onTap: toggle },
      { obj: bat.group, hint: 'انقر: اقلب علبة البطارية (اعكس جهة التيار)', onTap: flipBat },
      { obj: iron, hint: () => (S.iron ? 'انقر: أخرج قضيب الحديد' : 'انقر: أدخل قضيب الحديد في الوشيعة'), onTap: toggleIron },
      { obj: shaker, hint: 'انقر: انثر البرادة', onTap: sprinkle },
      { obj: plate, hint: 'انقر: انقر اللوح الزجاجي برفق', onTap: tap },
    ] });

    return {
      group,
      size: { w: 0.42, d: 0.3, h: 0.06 },
      view: { elev: 58, azim: 0, lookY: 0.2, margin: 1.05 },
      pointer,
      mount(ui) {
        const wind = seg('طريقة لفّ السلك', ['اللفّ الأول', 'اللفّ الثاني (معاكس)'], (_, k) => { S.wind = k ? -1 : 1; buildHelix(); redraw(); if (k && S.on) W.goal.done('wind'); });
        const ln = seg('خطوط الحقل', ['إخفاء', 'إظهار'], (_, k) => { S.lines = !!k; redraw(); });
        const btns = buttons([
          { text: 'القاطعة', ghost: true, onClick: toggle },
          { text: 'تبديل قطبي البطارية', ghost: true, onClick: flipBat },
          { text: 'إدخال / إخراج قضيب الحديد', ghost: true, onClick: toggleIron },
          { text: 'نثر البرادة', ghost: true, onClick: sprinkle },
          { text: 'نقر اللوح الزجاجي', ghost: true, onClick: tap },
          // 用安培定则要看清线圈前面那几匝导线里电流往哪边走（近看时先把玻璃板上的铁屑藏起来，免得挡住线圈）
          { text: 'الاقتراب لرؤية جهة التيار في اللفّات', ghost: true, onClick: () => { fl.mesh.visible = false; look([-0.03, CR + 0.004, 0], [0.1, 0.25, 1], 0.12, () => { fl.mesh.visible = true; back(); }); ui.status('انظر عن قرب: في <b>وجه الوشيعة المقابل لك</b>، هل يصعد التيار في السلك (الأسهم الحمراء الصغيرة والنقاط المتحركة) أم ينزل؟ اقبض على الوشيعة بيدك اليمنى، والأصابع الأربعة باتجاه التيار، فيكون الطرف الذي يشير إليه الإبهام هو القطب N. انقر على مكان فارغ لتعود (وستظهر البرادة من جديد).'); } },
        ]);
        // 安培定则：看电流的环绕方向，判断哪端是 N 极
        const quiz = buttons([{ text: 'الطرف الأيسر هو القطب N', ghost: true, onClick: () => answer(-1) }, { text: 'الطرف الأيمن هو القطب N', ghost: true, onClick: () => answer(1) }]);
        const answer = (k) => {
          if (!S.on) return ui.status('مرّر التيار أولاً.');
          if (k !== north()) return ui.status('اقبض على الوشيعة بيدك <b>اليمنى</b>، والأصابع الأربعة باتجاه التيار في اللفّات (انظر كيف تدور نقاط التيار الصفراء)، فيكون الطرف الذي يشير إليه الإبهام هو القطب N. انظر مرة أخرى.');
          S.seen.add(`q${S.flip}${S.wind}`); endTags.forEach((t) => (t._shown = true));
          ui.status('صحيح! نقبض على الوشيعة باليد اليمنى، والأصابع الأربعة باتجاه التيار، فيشير الإبهام إلى القطب N؛ وهذه هي <b>قاعدة اليد اليمنى</b>. وكذلك تدل عليه اتجاهات الإبر الصغيرة.');
          if ([...S.seen].filter((x) => x.startsWith('q')).length >= 2) W.goal.done('ampere');
        };
        ui.controls.append(note('<b>انقر على القاطعة</b> لتمرير التيار؛ و<b>انقر على علبة البطارية</b> لتبديل القطبين؛ و<b>انقر على قضيب الحديد</b> لإدخاله في الوشيعة؛ و<b>اسحب إبرة مغناطيسية</b> لتغيّر موضعها؛ و<b>انقر على قارورة البرادة</b> لتنثرها، و<b>على اللوح الزجاجي</b> لتنقره. ويمكنك أيضاً استعمال أزرار اللوحة.'), btns.el, wind.el, ln.el, note('<b>قاعدة اليد اليمنى</b>: انظر كيف يدور التيار في اللفّات، واحكم…'), quiz.el);
        W = { status: (m) => ui.status(m), sync: () => { endTags.forEach((t) => (t._shown = false)); }, goal: goals(ui, [['off', 'مرّر التيار واقطعه، وراقب تغيّر الإبر الصغيرة'], ['filings', 'انثر البرادة لترى شكل الحقل خارج الوشيعة التي يمر فيها تيار'], ['reverse', 'بدّل قطبي البطارية والتيار مارّ'], ['ampere', 'حدّد بقاعدة اليد اليمنى طرف القطب N في المرتين'], ['iron', 'أدخل قضيب الحديد']]) };
        ui.status('لا يمر تيار في الوشيعة بعد، والإبر الصغيرة كلها تشير إلى الشمال والجنوب (بتأثير الحقل الأرضي). <b>انقر على القاطعة</b> لتمرير التيار.');
      },
      update(dt) {
        S.t += dt;
        const P = poles();
        for (const c of cps) c.update(fieldAt(P, c.position.x, c.position.z).map((v) => v * 1), dt, EARTH);
        fl.update(dt);
        iron.position.lerp(S.iron ? ironIn : ironHome, Math.min(1, dt * 6));
        ironTag.loc(group, iron.position.x + CL / 2 + 0.03, iron.position.y, iron.position.z).text(S.iron ? '' : 'قضيب حديد');
        // 电流点（初始从正极经左端流入线圈，经右端和开关回到负极）
        const m = new THREE.Matrix4();
        placeArrows();
        dots.count = S.on ? NDOT : 0;
        if (S.on) for (let i = 0; i < NDOT; i++) { let u = ((i / NDOT) + S.t * 0.05) % 1; if (S.flip < 0) u = 1 - u; const p = helixCurve.getPointAt(u); m.makeTranslation(p.x, p.y, p.z); dots.setMatrixAt(i, m); }
        dots.instanceMatrix.needsUpdate = true;
        // 两端的 N / S 标签：答对安培定则以后才显示
        const n = north();
        endTags[0].loc(group, -CL / 2 - 0.02, CR * 2 + 0.01, 0).text(S.on && endTags[0]._shown ? (n > 0 ? 'S' : 'N') : '');
        endTags[1].loc(group, CL / 2 + 0.02, CR * 2 + 0.01, 0).text(S.on && endTags[1]._shown ? (n > 0 ? 'N' : 'S') : '');
      },
      debug: { S, toggle, flipBat },
    };
  },
};
