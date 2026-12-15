// 图20.3-6 电磁继电器的构造 / 练习图20.3-7 影响电磁铁磁性强弱的因素。
// 场景一：电磁铁吸大头针。铁钉上绕着线圈（可选 50 匝 / 100 匝），串着滑动变阻器、开关、电池。闭合开关，把铁钉从大头针盒里提起来，
//   看吸起几枚大头针；改变电流（拖滑片）、匝数，再比较。断电，大头针掉下来。
// 场景二：电磁继电器。低压控制电路（电池、按钮开关）接 D、E；高压工作电路（220 V 电源、电动机、红绿两盏灯）接 A、B、C。
//   按下按钮：线圈中有电流，电磁铁把衔铁吸下，B、C 接通（电动机转、绿灯亮），A、B 断开（红灯灭）；松开按钮，弹簧把衔铁拉回去。
// 直接操作：点开关 / 按住按钮；拖铁钉上下；拖滑片。面板也有。
import * as THREE from 'three';
import { relayMechanism } from './kit/relayMechanism.js';
import { seg, buttons, goals, note, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { battery, switchPart } from './kit/circuit.js';
import { glowTexture } from './kit/props.js';
import { paint, inked, hull } from '../live/ink.js';

const NPIN = 24;

export default {
  id: 'relay',
  fig: '',
  title: 'المغناطيس الكهربائي · المرحّل الكهرطيسي',
  stampText: 'استقصاء',
  predict: {
    q: 'دارة التحكم المنخفضة التوتر للمرحّل الكهرطيسي موصولة بعمودين جافين فقط.<br>فهل تستطيع التحكم في محرك يعمل على \u2066220 V\u2069؟',
    hint: 'تجارب إضافية · الكهرباء والمغناطيسية',
    options: ['لا، فالتوتر منخفض جداً', 'نعم، فالمغناطيس الكهربائي يجذب الحافظة، فتنغلق الدارة ذات التوتر المرتفع', 'تتحكم فقط في مصباح صغير'],
    answer: 1,
  },
  conclusion: {
    page: 165, rect: [62, 382, 362, 512],
    quote: 'المرحّل الكهرطيسي قاطعة تستعمل المغناطيس الكهربائي للتحكم في دارة العمل. … فعندما يُطبَّق توتر منخفض بين المربطين D وE، ويمر تيار صغير في الوشيعة، يجذب المغناطيس الكهربائي الحافظة نحو الأسفل، فتتصل نقطتا التماس الموصولتان بالمربطين B وC، فيمر تيار كبير عبر B وC ويشغّل الآلة.',
    why: 'يكون المغناطيس الكهربائي ممغنطاً عند مرور التيار، وتزول مغنطته عند انقطاعه؛ وكلما كبرت شدة التيار وكثرت لفات الوشيعة كانت مغنطته أقوى (فيجذب دبابيس أكثر). والمرحّل الكهرطيسي يستفيد من ذلك: فبدارة تحكم منخفضة التوتر ضعيفة التيار، يجذب المغناطيس الكهربائي الحافظة، فيغلق دارة عمل عالية التوتر قوية التيار أو يفتحها. والإنسان لا يلمس إلا زر التوتر المنخفض، وهذا آمن ومريح، ويتيح أيضاً التحكم عن بعد والتحكم الآلي.',
    src: 'تجارب إضافية · الكهرباء والمغناطيسية',
  },

  create({ tag, look, back, reframe }) {
    const group = new THREE.Group();
    const S = { scene: 'nail', on: false, turns: 50, pos: 0.5, ny: 0.03, held: [], btn: false, arm: 0, motorA: 0, seen: new Set(), counts: {} };
    let W = null;
    const status = (m) => W?.status(m);

    // ================= 场景一：电磁铁吸大头针 =================
    const nailG = new THREE.Group();
    const box = inked(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.012, 0.05), paint(0xd9b98a)), { width: 1 });
    box.position.set(0, 0.006, 0);
    const nail = new THREE.Group();
    const shaft = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.09, 12), paint(0x9aa3b2)), 0.0008);
    const headM = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.003, 14), paint(0x9aa3b2)); headM.position.y = 0.046;
    nail.add(shaft, headM);
    const coilMesh = { m: null };
    const buildCoil = () => {
      if (coilMesh.m) { nail.remove(coilMesh.m); coilMesh.m.geometry.dispose(); }
      const pts = [], n = S.turns === 100 ? 22 : 11, len = S.turns === 100 ? 0.05 : 0.025;
      for (let i = 0; i <= n * 30; i++) { const t = i / (n * 30), a = Math.PI + t * (n - 0.5) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 0.0045, 0.02 - t * len, Math.sin(a) * 0.0045)); }
      coilMesh.m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 40, 0.0008, 5, false), paint(0xc8743a));
      nail.add(coilMesh.m);
    };
    buildCoil();
    nailG.add(box, nail);
    const pins = Array.from({ length: NPIN }, (_, i) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.02, 5), paint(0xd2d6dc, { unique: true }));
      p.userData.home = new THREE.Vector3((Math.random() - 0.5) * 0.055, 0.013, (Math.random() - 0.5) * 0.035);
      p.userData.rot = new THREE.Euler(Math.PI / 2, Math.random() * Math.PI, 0);
      p.position.copy(p.userData.home); p.rotation.copy(p.userData.rot);
      nailG.add(p); return p;
    });
    const rh = new THREE.Group();
    const coilR = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 18), paint(0x8a5a34)), 0.001); coilR.rotation.z = Math.PI / 2; coilR.position.y = 0.012;
    const slide = inked(new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.01, 0.014), paint(0x3b4150)), { width: 1 }); slide.position.y = 0.024;
    rh.add(coilR, slide); rh.position.set(0.1, 0, 0.06);
    nailG.add(rh);
    tag('المقاومة المتغيرة', 'pill').loc(nailG, 0.1, 0.0, 0.085);
    tag('دبابيس', 'pill').loc(nailG, 0, 0.0, 0.035);
    const nTag = tag('', 'pill');
    group.add(nailG);

    // ================= 场景二：电磁继电器 =================
    const { group: relG, arm: armG } = relayMechanism();
    for (const [t, x, y] of [['A', 0.05, 0.062], ['B', 0.055, 0.05], ['C', 0.05, 0.038], ['D', -0.015, 0.005], ['E', 0.005, 0.005]]) tag(t, 'mag').loc(relG, x, y, 0.012);
    tag('الحافظة', 'pill').loc(relG, -0.005, 0.065, 0); tag('المغناطيس الكهربائي', 'pill').loc(relG, -0.005, 0.01, 0.03); tag('النابض', 'pill').loc(relG, -0.06, 0.02, 0.02);
    // 工作电路：电动机（风扇）、红灯（A–B 接通时亮）、绿灯（B–C 接通时亮）
    const motor = new THREE.Group(); motor.position.set(0.13, 0.03, -0.02);
    const mb = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.03, 18), paint(0x5b6272)), 0.001); mb.rotation.z = Math.PI / 2;
    const fan = new THREE.Group(); fan.position.x = 0.02;
    for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.002, 0.03, 0.01), paint(0xd9483b)); b.position.y = 0.015; const g = new THREE.Group(); g.rotation.x = (k / 3) * Math.PI * 2; g.add(b); fan.add(g); }
    motor.add(mb, fan);
    const mkLamp = (col, x) => { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.SphereGeometry(0.008, 16, 12), new THREE.MeshBasicMaterial({ color: 0x555555 })); s.position.y = 0.012; const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); h.scale.setScalar(0.05); h.position.y = 0.012; const st = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, 0.008, 10), paint(0x8f99a8)); st.position.y = 0.004; g.add(st, s, h); g.position.set(x, 0, 0.05); g.set = (on) => { s.material.color.setHex(on ? col : 0x555555); h.material.opacity = on ? 0.8 : 0; }; return g; };
    const red = mkLamp(0xff4a3a, 0.11), green = mkLamp(0x3adf6a, 0.15);
    relG.add(motor, red, green);
    tag('دارة العمل \u2066220 V\u2069', 'pill').loc(relG, 0.14, 0.07, 0);
    const btnG = new THREE.Group(); btnG.position.set(-0.08, 0, 0.06);
    const btnBase = inked(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.01, 0.03), paint(0xe9edf2)), { width: 1 }); btnBase.position.y = 0.005;
    const btnTop = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.008, 16), paint(0x2f8b57)); btnTop.position.y = 0.014;
    btnG.add(btnBase, btnTop); relG.add(btnG);
    tag('الزر (اضغط مطولاً)', 'pill').loc(relG, -0.08, 0.0, 0.085);
    group.add(relG);

    // 电池、开关（两个场景共用）
    const bat = battery('E', { cells: 2 }); bat.group.scale.setScalar(0.7); bat.group.position.set(-0.03, 0, 0.1);
    const sw = switchPart('S'); sw.group.position.set(-0.11, 0, 0.1);
    group.add(bat.group, sw.group);
    // 场景一的导线：线圈两头 → 开关、滑动变阻器（铁钉上下动，导线跟着）
    const leads = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), paint(0xe08a3c)); m.name = "circuit-lead"; nailG.add(m); return m; });
    const fixed = [];
    const fwire = (pts) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 20, 0.0012, 5, false), paint(0xe08a3c)); m.name = "circuit-lead"; nailG.add(m); fixed.push(m); };
    fwire([[-0.11 + 0.022, 0.02, 0.1], [-0.06, 0.02, 0.11], [-0.03 - 0.035, 0.012, 0.11]]);
    fwire([[-0.03 + 0.035, 0.012, 0.11], [0.03, 0.02, 0.1], [0.1 - 0.04, 0.012, 0.06]]);
    const updLeads = () => {
      const y = S.ny + 0.045 + 0.02;
      const ends = [[[-0.0045, y, 0], [-0.04, y + 0.01, 0.04], [-0.11 - 0.022, 0.02, 0.1]], [[0.0045, y - (S.turns === 100 ? 0.05 : 0.025), 0], [0.05, 0.05, 0.03], [0.1, 0.03, 0.06]]];
      leads.forEach((m, i) => { m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ends[i].map((q) => new THREE.Vector3(...q))), 24, 0.0012, 5, false); });
    };
    const I = () => (S.scene === 'nail' ? (sw.closed ? 0.3 + (1 - S.pos) * 0.7 : 0) : S.btn ? 1 : 0);
    const strength = () => I() * (S.turns / 50);
    const setScene = (k) => { if (S.scene !== k) reframe?.(); S.scene = k; nailG.visible = k === 'nail'; relG.visible = k === 'relay'; sw.group.visible = k === 'nail'; sw.closed = false; S.btn = false; };
    setScene('nail');

    const toggle = () => { sw.closed = !sw.closed; status(sw.closed ? 'مرّ التيار. <b>ارفع المسمار الحديدي</b>، وانظر كم دبوساً يجذب.' : 'انقطع التيار: فقد المغناطيس الكهربائي مغنطته، فسقطت الدبابيس.'); if (!sw.closed && S.held.length) { S.seen.add('off'); W?.goal.done('off'); } };
    const pointer = draggable(group, [
      { obj: nail, plane: 'xy', offset: 0, keepOffset: true, hint: 'اسحب للأعلى وللأسفل: أدخل المسمار الحديدي في علبة الدبابيس وارفعه', onDrag: (p) => { S.ny = clamp(p.y, 0.03, 0.09); } },
      { obj: slide, plane: 'xz', offset: 0.024, hint: 'اسحب الزالقة يميناً ويساراً: غيّر شدة التيار', onDrag: (p) => { S.pos = clamp((p.x - 0.1 + 0.04) / 0.08, 0, 1); } },
    ], { tip: tag('', 'pill'), taps: [{ obj: sw.group, hint: () => (sw.closed ? 'انقر: افتح' : 'انقر: أغلق'), onTap: toggle }] });
    // 按钮要“按住”：按下时导通，松开就断
    const ptr = {
      down: (ray, e) => { if (S.scene === 'relay' && ray.intersectObject(btnG, true).length) { S.btn = true; S.seen.add('press'); return true; } return pointer.down(ray, e); },
      items: pointer.items, move: (r, e) => pointer.move(r, e),
      up: (r, e) => { if (S.btn) { S.btn = false; return true; } return pointer.up(r, e); },
    };

    return {
      group,
      size: { w: 0.3, d: 0.21, h: 0.12 },
      view: { elev: 26, azim: 0, lookY: 0.4, margin: 1.1 },
      pointer: ptr,
      mount(ui) {
        const sc = seg('ماذا تفعل', ['① المغناطيس الكهربائي يجذب الدبابيس', '② المرحّل الكهرطيسي'], (_, k) => { setScene(k ? 'relay' : 'nail'); status(k ? 'دارة التحكم المنخفضة التوتر موصولة بـ D وE. <b>اضغط مطولاً على الزر الأخضر</b>، وانظر إلى الحافظة والمحرك والمصباحين؛ ثم أفلته وانظر مرة أخرى.' : 'أغلق القاطعة، وارفع المسمار الحديدي.'); });
        const turns = seg('عدد لفات الوشيعة', ['50 لفة', '100 لفة'], (_, k) => { S.turns = k ? 100 : 50; buildCoil(); });
        const tb = table(['القاطعة', 'عدد لفات الوشيعة', 'شدة التيار', 'الدبابيس المجذوبة / عدد']);
        const btns = buttons([{ text: 'القاطعة', ghost: true, onClick: toggle }, { text: 'ارفع المسمار الحديدي', ghost: true, onClick: () => { S.ny = 0.03; setTimeout(() => (S.ny = 0.085), 150); } }, { text: 'أدخله في علبة الدبابيس', ghost: true, onClick: () => { S.ny = 0.03; } }, { text: 'عُدّها وسجّل', onClick: () => {
          if (S.ny < 0.07) return ui.status('ارفع المسمار الحديدي أولاً.');
          if (!sw.closed) return ui.status('القاطعة مفتوحة، فلا تيار في الوشيعة؛ والمسمار الحديدي غير ممغنط، فلا يجذب أي دبوس. أغلق القاطعة وجرّب مرة أخرى.');
          const n = S.held.length, cur = S.pos < 0.33 ? 'كبيرة' : S.pos > 0.66 ? 'صغيرة' : 'متوسطة';
          // 凑近铁钉下端，学生自己数
          look([0, S.ny - 0.014, 0], [0.2, 0.35, 1], 0.13, () => back());
          const opts = [...new Set([n, n + 1, Math.max(0, n - 1)])].sort((a, b) => a - b);
          S.ask = { n, cur, turns: S.turns, ny: S.ny };
          cnt.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${opts[j]} دبابيس`; b.onclick = () => {
            const q = S.ask; if (!q) return;
            if (opts[j] !== q.n) return ui.status('عُدّ بدقة مرة أخرى الدبابيس المعلّقة بالطرف السفلي للمسمار الحديدي.');
            cnt.el.hidden = true; S.ask = null; back();
            const key = `${q.turns}|${q.cur}`;
            tb.add(['مغلقة', `${q.turns}`, q.cur, String(q.n)]); S.counts[key] = q.n;
            const has = (t, c) => S.counts[`${t}|${c}`] != null;
            ui.status(`سُجّل: ${q.turns} لفة، والتيار ${q.cur}، فجذب ${q.n} دبابيس. ${Object.keys(S.counts).length < 2 ? 'اسحب الزالقة لتغيّر شدة التيار، وأعِد المسمار إلى العلبة ثم ارفعه وقارن.' : 'قارن الأسطر في الجدول.'}`);
            // 有了一对只差一个条件的记录，就让学生自己说出规律
            const RANK = { 小: 0, 中: 1, 大: 2 };
            if (!W.goal.has('current')) { const same = Object.keys(S.counts).filter((k) => k.startsWith(`${q.turns}|`)); if (same.length >= 2) { const [a, b] = same.map((k) => k.split('|')[1]).sort((x, y) => RANK[x] - RANK[y]); return lawQ('current', `في الجدول سطران <b>عدد لفاتهما واحد (${q.turns} لفة)</b> وشدة تيارهما مختلفة: عندما كان التيار ${a} جذب ${S.counts[`${q.turns}|${a}`]} دبابيس، وعندما كان ${b} جذب ${S.counts[`${q.turns}|${b}`]} دبابيس. وهذا يدل على أن…`, ['كلما كبرت شدة التيار، كانت مغنطة المغناطيس الكهربائي أقوى', 'كلما صغرت شدة التيار، كانت مغنطة المغناطيس الكهربائي أقوى', 'قوة المغنطة لا تتعلق بشدة التيار']); } }
            if (!W.goal.has('turns')) { const c = ['كبيرة', 'متوسطة', 'صغيرة'].find((x) => has(50, x) && has(100, x)); if (c) return lawQ('turns', `في الجدول سطران <b>شدة تيارهما واحدة (${c})</b> وعدد لفاتهما مختلف: 50 لفة جذبت ${S.counts[`50|${c}`]} دبابيس، و100 لفة جذبت ${S.counts[`100|${c}`]} دبابيس. وهذا يدل على أن…`, ['عند تساوي شدة التيار، كلما كثرت لفات الوشيعة كانت المغنطة أقوى', 'كلما قلّت اللفات كانت المغنطة أقوى', 'قوة المغنطة لا تتعلق بعدد اللفات']); }
          }; });
          cnt.el.hidden = false;
          ui.status('اقترب من الطرف السفلي للمسمار الحديدي: كم دبوساً جذب؟');
        } }]);
        const cnt = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        const lawQ = (goal, q, opts) => {
          const sh = [0, 1, 2].sort(() => Math.random() - 0.5);
          cnt.btns.forEach((b, j) => { b.hidden = false; b.textContent = opts[sh[j]]; b.onclick = () => {
            if (sh[j] !== 0) return ui.status('قارن مرة أخرى بالسطرين في الجدول: أي سطر جذب دبابيس أكثر؟ وهل كانت شدة التيار (أو عدد اللفات) في ذلك السطر كبيرة أم صغيرة؟');
            cnt.el.hidden = true; W.goal.done(goal);
            ui.status(goal === 'current' ? 'صحيح: عند تساوي عدد اللفات، <b>كلما كبرت شدة التيار كانت مغنطة المغناطيس الكهربائي أقوى</b>. انتقل الآن إلى 100 لفة، وأبقِ شدة التيار نفسها وقارن.' : 'صحيح: عند تساوي شدة التيار، <b>كلما كثرت لفات الوشيعة كانت مغنطة المغناطيس الكهربائي أقوى</b>.');
          }; });
          cnt.el.hidden = false; ui.status(q);
        };
        cnt.el.hidden = true;
        S.dropAsk = () => { if (S.ask) { S.ask = null; cnt.el.hidden = true; back(); ui.status('تغيّر المسمار أو شدة التيار أو عدد اللفات، فارفعه من جديد وعُدّ.'); } };
        const press = buttons([{ text: 'اضغط الزر / أفلته', ghost: true, onClick: () => { S.btn = !S.btn; S.seen.add('press'); } }]);
        ui.controls.append(sc.el, note('<b>انقر على القاطعة</b> لإمرار التيار؛ و<b>اسحب المسمار الحديدي للأعلى وللأسفل</b>؛ و<b>اسحب الزالقة</b> لتغيّر شدة التيار. وفي المرحّل يجب <b>الضغط مطولاً على الزر</b>.'), turns.el, btns.el, cnt.el, press.el);
        ui.data.append(tb.el);
        W = { status: (m) => ui.status(m), goal: goals(ui, [['current', 'عند تساوي عدد اللفات، غيّر شدة التيار وقارن الدبابيس المجذوبة'], ['turns', 'عند تساوي شدة التيار، غيّر عدد اللفات وقارن'], ['off', 'اقطع التيار والدبابيس مجذوبة'], ['relay', 'تحكم في المرحّل الكهرطيسي بالزر، ليدور المحرك'], ['release', 'أفلت الزر، وانظر كيف تعود الحافظة']]) };
        ui.status('المغناطيس الكهربائي يجذب الدبابيس: <b>انقر على القاطعة</b> لإمرار التيار، ثم <b>ارفع</b> المسمار الحديدي من علبة الدبابيس.');
      },
      update(dt) {
        sw.update?.(dt);
        // ---- 电磁铁 ----
        if (S.scene === 'nail') {
          nail.position.set(0, S.ny + 0.045, 0);
          updLeads();
          slide.position.x = -0.04 + S.pos * 0.08;
          const cap = Math.round(strength() * 9);         // 能吸住几枚
          const tipY = S.ny;
          if (tipY < 0.035 && strength() > 0) { while (S.held.length < cap) { const p = pins.find((x) => !S.held.includes(x)); if (!p) break; S.held.push(p); } }
          while (S.held.length > cap) S.held.pop();
          pins.forEach((p) => {
            const k = S.held.indexOf(p);
            if (k >= 0) {
              // 第一圈 5 枚吸在钉尖上、向外张开；多的挂在第一圈大头针的下端（被磁化的大头针也吸大头针），数得清
              const ring = Math.min(5, S.held.length), a = ((k % 5) / ring) * Math.PI * 2 + (k >= 5 ? 0.35 : 0), t = k < 5 ? 0.5 : 0.3;
              const dir = new THREE.Vector3(Math.cos(a) * Math.sin(t), -Math.cos(t), Math.sin(a) * Math.sin(t));
              const top = k < 5 ? new THREE.Vector3(Math.cos(a) * 0.002, tipY, Math.sin(a) * 0.002) : S.held[k - 5].userData.bot.clone();
              p.position.copy(top).addScaledVector(dir, 0.01);
              p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
              p.userData.bot = top.clone().addScaledVector(dir, 0.019);
            }
            else { p.position.lerp(p.userData.home, Math.min(1, dt * 8)); p.rotation.copy(p.userData.rot); }
          });
          nTag.loc(group, 0, -9, 0);
          if (S.ask && (S.ask.n !== S.held.length || S.ask.turns !== S.turns || Math.abs(S.ask.ny - S.ny) > 0.01)) S.dropAsk?.();
        } else nTag.loc(group, 0, -9, 0);
        // ---- 继电器 ----
        if (S.scene === 'relay') {
          const pull = S.btn ? 1 : 0;
          S.arm += (pull - S.arm) * Math.min(1, dt * 14);
          armG.rotation.z = -S.arm * 0.13;
          btnTop.position.y = S.btn ? 0.011 : 0.014;
          const BC = S.arm > 0.6, AB = S.arm < 0.4;
          red.set(AB); green.set(BC);
          if (BC) S.motorA += dt * 25; fan.rotation.x = S.motorA;
          if (BC && !S.seen.has('relay')) { S.seen.add('relay'); W?.goal.done('relay'); status('ضغطت الزر: مرّ تيار في الوشيعة، فـ<b>جذب</b> المغناطيس الكهربائي <b>الحافظة</b> نحو الأسفل، فاتصلت نقطتا التماس B وC؛ فدار المحرك ذو التوتر \u2066220 V\u2069، وأضاء المصباح الأخضر؛ وانفصلت A وB، فانطفأ المصباح الأحمر.'); }
          if (S.seen.has('relay') && AB && !S.btn && !S.seen.has('release')) { S.seen.add('release'); W?.goal.done('release'); status('أفلتّ الزر: فقد المغناطيس الكهربائي مغنطته، فسحب <b>النابض</b> الحافظة إلى مكانها، فانفصلت B وC، وتوقف المحرك، وأضاء المصباح الأحمر من جديد.'); }
        }
      },
      debug: { S, toggle, setScene },
    };
  },
};
