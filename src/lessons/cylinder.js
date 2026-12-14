// 图6.3-3 用量筒测量形状不规则固体的体积 · 测量小石块的密度。
//   1 称出小石块的质量 m（这里用电子天平，天平的用法见第 1 节）  2 量筒里倒入适量的水，读出 V₁
//   3 用细线拴住小石块慢慢放入水中，读出 V₂；V = V₂ − V₁  4 ρ = m / V
// “适量”：水要能浸没石块，放入石块后又不能超过量程。读数时视线与凹液面的底部相平。
import * as THREE from 'three';
import { seg, slider, buttons, goals, note, table } from './kit/ui.js';
import { canvasTex, beaker } from './kit/props.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, inked, hull } from '../live/ink.js';

const R = 0.016, RI = 0.0152, A = Math.PI * (RI * 100) ** 2;     // 量筒内截面积（cm²）
const Y0 = 0.008, CAP = 100, H = Y0 + CAP / A / 100 + 0.02;       // 0 mL 的高度、量程、量筒高
const mlY = (v) => Y0 + v / A / 100;
const STONES = [{ label: 'حجر صغير', V: 10, rho: 2.6 }, { label: 'حجر آخر', V: 14, rho: 2.5 }];

export default {
  id: 'cylinder',
  fig: '',
  title: 'قياس كثافة حجر صغير',
  stampText: 'قياس',
  predict: {
    q: 'في المخبار المدرج 50 مل من الماء، وبعد وضع الحجر الصغير ارتفع السطح إلى 60 مل.<br>حجم الحجر الصغير…',
    hint: 'الحركة والميكانيك · قياس الحجم بالمخبار المدرج',
    options: ['60 cm³', '10 cm³', '110 cm³'],
    answer: 1,
  },
  conclusion: {
    page: 156, rect: [40, 245, 345, 292],          // 课本第 150 页
    quote: 'إذا قسنا حجم الحجر الذي لا يمتص الماء وكتلته، أمكننا الحصول على كثافته من العلاقة \u2066ρ = m/V\u2069.',
    formula: '<i>V</i> = <i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>　　<i>ρ</i> = <i>m</i> / (<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>)',
    why: 'لا يمكن قياس حجم جسم صلب غير منتظم الشكل بالمسطرة، فنستعمل «طريقة الإزاحة»: نغمر الحجر في الماء، فيكون حجم الماء المزاح هو حجمه، أي أن الفرق بين قراءتي السطح \u2066V₂ − V₁\u2069 هو حجم الحجر (\u20661 mL = 1 cm³\u2069). ويجب أن تكون كمية الماء «مناسبة»: إذا كانت قليلة جداً لا تغمر الحجر، وإذا كانت كثيرة جداً تتجاوز مجال المخبار بعد وضع الحجر. وعند القراءة يكون النظر في مستوى أسفل السطح المقعّر. ويجب قياس الكتلة قبل الحجم؛ لأن الحجر المُخرَج من الماء يبقى مبللاً، فتكون كتلته المقيسة أكبر.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    // ---- 量筒 ----
    const cyl = new THREE.Group();
    cyl.position.set(0, 0, 0);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, 32, 1, true), paint(0xd6ecf5, { unique: true, transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide }));
    glass.position.y = H / 2; glass.renderOrder = 6;
    const foot = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.006, 6), paint(0xd6ecf5, { unique: true, transparent: true, opacity: 0.6 })), { width: 1 });
    foot.position.y = 0.003;
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(RI, RI, 0.002, 32), paint(0xd6ecf5));
    floor.position.y = Y0 - 0.001;
    // 刻度：每 1 mL 一小格，10 mL 一个数字，0 刻度在 Y0
    const PH = H - 0.004;
    const tex = canvasTex(128, 2048, (c, w, h) => {
      const px = h / PH;
      c.strokeStyle = '#23293a'; c.fillStyle = '#23293a'; c.font = 'bold 34px sans-serif'; c.textAlign = 'left';
      for (let v = 0; v <= CAP; v++) {
        const y = h - (mlY(v) - 0.004) * px, major = v % 10 === 0, mid = v % 5 === 0;
        c.lineWidth = major ? 4 : 2;
        c.beginPath(); c.moveTo(0, y); c.lineTo(major ? 56 : mid ? 40 : 26, y); c.stroke();
        if (major && v) c.fillText(String(v), 62, y + 12);
      }
      c.font = 'bold 28px sans-serif'; c.fillText('mL', 62, h - (mlY(CAP) - 0.004) * px - 40);
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.012, PH), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    plate.position.set(-0.002, 0.004 + PH / 2, R + 0.0006); plate.renderOrder = 8;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(RI * 0.99, RI * 0.99, 1, 32, 1, true), paint(0x8fcdea, { unique: true, transparent: true, opacity: 0.55, depthWrite: false }));
    water.geometry.translate(0, 0.5, 0); water.position.y = Y0; water.renderOrder = 5;
    // 凹液面：中间低一点的浅碗形
    const men = new THREE.Mesh(new THREE.SphereGeometry(RI * 0.99, 24, 8, 0, Math.PI * 2, Math.PI * 0.82, Math.PI * 0.18), paint(0x5fb4dd, { unique: true, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide }));
    men.scale.y = 0.35; men.renderOrder = 7;
    cyl.add(glass, foot, floor, plate, water, men);
    group.add(cyl);
    tag('مخبار مدرج \u2066100 mL\u2069', 'pill').loc(group, 0, H + 0.015, 0);
    // ---- 电子天平 ----
    const SX = 0.13;
    const sb = inked(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.018, 0.08), paint(0xe9edf2)), { width: 1.2 });
    sb.position.set(SX, 0.009, 0);
    const lcdTex = canvasTex(256, 80, () => {});
    const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.0155), new THREE.MeshBasicMaterial({ map: lcdTex }));
    lcd.rotation.x = -Math.PI / 2; lcd.position.set(SX, 0.0185, 0.03);
    group.add(sb, lcd);
    let shown = null;
    const drawLcd = (m) => { if (shown === m) return; shown = m; const g = lcdTex.image.getContext('2d'); g.fillStyle = '#b9d8b0'; g.fillRect(0, 0, 256, 80); g.fillStyle = '#1d2a1d'; g.font = 'bold 58px Menlo, monospace'; g.textAlign = 'right'; g.fillText(m.toFixed(1), 210, 62); g.font = 'bold 30px sans-serif'; g.fillText('g', 246, 62); lcdTex.needsUpdate = true; };
    drawLcd(0);
    tag('ميزان إلكتروني', 'pill').loc(group, SX, 0.005, 0.055);
    // ---- 小石块（不规则多面体）+ 细线 ----
    const stoneMat = paint(0x7d756b, { unique: true });
    const stone = hull(new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), stoneMat), 0.08);
    group.add(stone);
    stone.geometry.computeBoundingBox();
    const stoneBottom = -stone.geometry.boundingBox.min.y;
    const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.0003, 0.0003, 1, 4), new THREE.MeshBasicMaterial({ color: 0x444444 }));
    thread.geometry.translate(0, 0.5, 0);
    group.add(thread);

    const S = { st: 0, water: 0, where: 'table', dragPos: new THREE.Vector3(), y: 0, m: null, v1: null, v2: null, rows: [], spill: false };
    const sizeOf = () => Math.cbrt((STONES[S.st].V * 1e-6) / 2.17);      // 外接半径为 r 的十二面体 V ≈ 2.785 r³，再压扁成 0.72 × 1.5 × 0.72
    let W = null;
    const level = () => {
      const st = STONES[S.st];
      const r = sizeOf();
      const sub = S.where === 'in' ? Math.min(1, Math.max(0, (mlY(S.water) - (S.y - 1.5 * r)) / (3 * r))) : 0;
      return Math.min(CAP + 4, S.water + st.V * (S.where === 'in' ? smooth(sub) : 0));
    };
    const smooth = (t) => t * t * (3 - 2 * t);
    const layout = () => {
      const r = sizeOf();
      stone.scale.set(r * 0.72, r * 1.5, r * 0.72);
      const lv = level();
      const ly = mlY(Math.min(CAP, lv));
      water.visible = S.water > 0.2; men.visible = water.visible;
      water.scale.y = Math.max(0.0005, ly - Y0 + RI * 0.99 * 0.35 * (0.98 + Math.cos(Math.PI * 0.82)));     // 水柱一直到凹液面的边沿（贴着筒壁的那一圈），中间最低处正好在读数位置
      men.position.y = ly + RI * 0.99 * 0.35 * 0.98;
      if (S.where === 'drag') stone.position.copy(S.dragPos);
      else if (S.where === 'table') stone.position.set(-0.03, r * 1.5 * stoneBottom + 0.001, 0.035);
      else if (S.where === 'scale') stone.position.set(SX, 0.018 + r * 1.5 * stoneBottom + 0.001, -0.005);
      else stone.position.set(0, S.y, 0);
      thread.visible = S.where === 'in' || S.where === 'drag';
      thread.position.set(0, S.y + r * 1.5, 0); thread.scale.y = Math.max(0.001, H + 0.04 - (S.y + r * 1.5));
      drawLcd(S.where === 'scale' ? +(STONES[S.st].V * STONES[S.st].rho).toFixed(1) : 0);
      S.level = lv;
    };
    layout();

    // 旁边一杯水：按住它就往量筒里倒（松手停）。按住量筒（里面没放石块时）就把水倒回杯里一些。
    const jug = beaker({ r: 0.026, h: 0.07, level: 0.055 });
    const JUG = new THREE.Vector3(-0.075, 0, -0.02);
    jug.position.copy(JUG);
    group.add(jug);
    const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 1, 6), paint(0x8fcdea, { unique: true, transparent: true, opacity: 0.8 }));
    stream.geometry.translate(0, -0.5, 0); stream.visible = false;
    group.add(stream);
    tag('كأس ماء', 'pill').loc(group, JUG.x, 0.005, JUG.z + 0.04);
    S.pour = 0; S.pourOut = 0; S.tilt = 0;
    let act = {};
    const SXc = SX;
    const pointer = draggable(group, [
      { obj: stone, plane: 'xy', offset: 0.0, keepOffset: true, hint: () => (S.where === 'in' ? 'اسحب للأعلى: أخرِج الحجر' : S.m == null ? 'اسحبه إلى الميزان الإلكتروني' : 'اسحبه إلى فوهة المخبار وضعه في الماء'),
        onStart: () => { if (S.where === 'in') S.wasIn = true; S.where = 'drag'; S.dragPos.copy(stone.position); },
        onDrag: (p) => { S.dragPos.set(clamp(p.x, -0.12, 0.2), clamp(p.y, 0.01, H + 0.08), 0.0); },
        onEnd: () => {
          const p = S.dragPos;
          if (S.wasIn) { S.wasIn = false; S.where = 'table'; S.v2 = S.v2; return W?.status('أُخرج الحجر، وسطحه مبلل بالماء.'); }
          if (Math.abs(p.x - SXc) < 0.05 && p.y < 0.08) { S.where = 'scale'; act.weigh?.(); }
          else if (Math.abs(p.x) < 0.03 && p.y > H - 0.02) act.lower?.();
          else S.where = 'table';
        } },
    ], {
      tip: tag('', 'pill'),
      taps: [
        { obj: plate, hint: () => (S.where === 'in' ? 'انقر: اقترب لقراءة \u2066V₂\u2069' : 'انقر: اقترب لقراءة حجم الماء'), onTap: () => (S.where === 'in' ? act.readV2?.() : act.readV1?.()) },
      ],
    });
    // 按住杯子倒水 / 按住量筒倒出一些：用 onClick 接住按下，抬起时停
    const holdPick = { down: (ray) => {
      if (ray.intersectObject(jug, true).length) { if (S.where === 'in') { W?.status('الحجر موضوع في المخبار. لتعيد صبّ الماء، أخرِج الحجر أولاً.'); return true; } S.pour = 1; S.v1 = null; return true; }
      if (ray.intersectObject(plate, false).length || ray.intersectObject(stone, false).length) return false;
      if (ray.intersectObject(glass, false).length && S.where !== 'in') { S.pourOut = 1; S.v1 = null; return true; }
      return false;
    } };
    const ptr = { down: (r, e) => holdPick.down(r) || pointer.down(r, e), move: (r, e) => { const m = pointer.move(r, e); if (!m && r.intersectObject(jug, true).length) document.getElementById('c').style.cursor = 'pointer'; return m; }, up: (r, e) => { const was = S.pour || S.pourOut; S.pour = 0; S.pourOut = 0; return pointer.up(r, e) || !!was; } };

    return {
      group,
      pointer: ptr,
      size: { w: 0.34, d: 0.1, h: 0.2 },
      view: { elev: 10, azim: 0, lookY: 0.45, margin: 1.1 },
      mount(ui) {
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        const tb = table(['', 'm/g', 'V₁/mL', 'V₂/mL', 'V/cm³', 'ρ/(g/cm³)']);
        let cur = null;
        const ask = (id, q, right, wrongs, unit, hint, ok) => {
          const opts = [...new Set([right, ...wrongs])].slice(0, 3).sort(() => Math.random() - 0.5);
          cur = { id, right, opts, hint, ok };
          choices.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${opts[j]} ${unit}`; });
          choices.el.hidden = false;
          ui.status(q);
        };
        const answer = (j) => {
          if (!cur) return;
          if (cur.opts[j] !== cur.right) return ui.status(cur.hint);
          choices.el.hidden = true;
          const c = cur; cur = null;
          c.ok();
        };
        const bStone = seg('الحجر', STONES.map((s) => s.label), (_, k) => { S.st = k; S.where = 'table'; S.m = S.v1 = S.v2 = null; S.wet = false; S.wasIn = false; choices.el.hidden = true; W.goal.undo('m', 'v1', 'rho'); ui.status(`بُدّل بـ${STONES[k].label} جاف. أعِد القياس: الكتلة أولاً، ثم الحجم بطريقة الإزاحة.`); });
        act.weigh = () => {
            if (S.v2 != null || S.wet) { S.where = 'scale'; return ui.status('الحجر أُخرج من الماء للتو وسطحه مبلل، فتكون الكتلة المقيسة الآن <b>أكبر</b> من الحقيقة. يجب قياس الكتلة أولاً ثم الحجم.'); }
            S.where = 'scale';
            const m = +(STONES[S.st].V * STONES[S.st].rho).toFixed(1);
            if (S.m != null) return ui.status(`كتلة الحجر \u2066m = ${S.m} g\u2069، وقد سُجّلت.`);
            ask('m', 'اقرأ الميزان الإلكتروني: كتلة الحجر \u2066m = ?\u2069', m, [+(m / 10).toFixed(2), +(m + 1).toFixed(1)], 'g', 'انظر إلى الرقم على شاشة الميزان الإلكتروني.', () => { S.m = m; W.goal.done('m'); ui.status(`\u2066m = ${m} g\u2069. أنزِل الحجر، و<b>اضغط على كأس الماء المجاورة</b> لتصبّ في المخبار كمية <b>مناسبة</b> من الماء.`); });
        };
        act.readV1 = () => {
            if (S.where === 'in') return ui.status('الحجر في الماء من قبل.');
            const st = STONES[S.st];
            if (S.water < 2) return ui.status('صُبّ الماء في المخبار أولاً.');
            if (mlY(S.water + STONES[S.st].V) < 3 * sizeOf() + Y0 + 0.003) return ui.status('الماء قليل جداً: لن يغمر الحجر بعد وضعه. صُبّ كمية أخرى.');
            if (S.water + st.V > CAP) return ui.status(`الماء كثير جداً: بعد وضع حجر حجمه نحو \u2066${st.V} cm³\u2069 سيتجاوز مجال المخبار \u2066100 mL\u2069. اسكب بعضه.`);
            look([0, mlY(S.water), 0], [0, 0, 1], 0.07, () => back());
            S.water = Math.round(S.water);
            ask('v1', 'اجعل نظرك في مستوى <b>أسفل</b> السطح المقعّر. \u2066V₁ = ?\u2069', S.water, [S.water + 1, S.water - 1], 'mL', 'انظر إلى أي خط تدريج يقابل أخفض نقطة في السطح المقعّر (كل قسم صغير 1 مل).', () => { S.v1 = S.water; W.goal.done('v1'); back(); ui.status(`\u2066V₁ = ${S.water} mL\u2069. الآن <b>اسحب الحجر إلى فوهة المخبار</b>، وأنزِله ببطء مربوطاً بخيط رفيع.`); });
        };
        act.lower = () => { if (S.m == null) { S.where = 'table'; return ui.status('قِس كتلة الحجر أولاً (بعد وضعه في الماء يصبح مبللاً): اسحبه إلى الميزان الإلكتروني.'); } if (S.v1 == null) { S.where = 'table'; return ui.status('اقرأ أولاً حجم الماء \u2066V₁\u2069 قبل وضع الحجر: <b>انقر على تدريجات المخبار</b>.'); } S.where = 'in'; S.y = H + 0.02; S.wet = true; ui.status('الحجر مربوط بخيط رفيع، يُنزَل ببطء في الماء… وبعد أن يستقر في القاع، <b>انقر على تدريجات المخبار</b> لتقرأ \u2066V₂\u2069.'); };
        act.readV2 = () => {
            if (S.where !== 'in' || S.y > 1.5 * sizeOf() + Y0 + 0.002) return ui.status('انتظر حتى يستقر الحجر في قاع المخبار.');
            const v2 = Math.round(S.level);
            look([0, mlY(v2), 0], [0, 0, 1], 0.07, () => back());
            ask('v2', 'ارتفع السطح بعد غمر الحجر. \u2066V₂ = ?\u2069', v2, [v2 + 1, v2 - 1], 'mL', 'انظر إلى أخفض نقطة في السطح المقعّر (كل قسم صغير 1 مل).', () => {
              S.v2 = v2; back();
              const V = v2 - S.v1;
              ask('rho', `\u2066V = V₂ − V₁ = ${v2} − ${S.v1} = ${V} cm³\u2069. كثافة الحجر \u2066ρ = ?\u2069`, +(S.m / V).toFixed(1), [+(S.m / v2).toFixed(1), +(V / S.m).toFixed(2)], 'g/cm³', '\u2066ρ = m / V\u2069، وV هو \u2066V₂ − V₁\u2069 وليس \u2066V₂\u2069.', () => {
                const rho = +(S.m / V).toFixed(1);
                S.rows.push(S.st);
                tb.add([STONES[S.st].label, S.m.toFixed(1), String(S.v1), String(v2), String(V), rho.toFixed(1)]);
                W.goal.done('rho');
                ui.status(`كثافة الحجر الصغير نحو \u2066${rho} g/cm³ = ${(rho * 1000).toFixed(0)} kg/m³\u2069.`);
              });
            });
        };
        const sw = slider('الماء في المخبار', { min: 0, max: 90, value: 0, fmt: (v) => (v ? 'صُبّت كمية' : 'فارغ'), onInput: (v) => { if (S.where === 'in') { sw.set(Math.round(S.water)); return ui.status('الحجر موضوع في المخبار. لتعيد صبّ الماء، أخرِج الحجر أولاً.'); } S.water = v; S.v1 = null; choices.el.hidden = true; } });
        S.syncW = () => sw.set(Math.round(S.water));
        const acts = buttons([
          { text: '① ضعه على الميزان الإلكتروني', ghost: true, onClick: () => { S.where = 'scale'; act.weigh(); } },
          { text: '② اقرأ \u2066V₁\u2069', ghost: true, onClick: () => act.readV1() },
          { text: '③ ضعه في الماء', ghost: true, onClick: () => act.lower() },
          { text: '④ اقرأ \u2066V₂\u2069', ghost: true, onClick: () => act.readV2() },
          { text: 'أخرِج الحجر', ghost: true, onClick: () => { if (S.where === 'in') { S.where = 'table'; ui.status('أُخرج الحجر، وسطحه مبلل بالماء.'); } } },
        ]);
        ui.controls.append(acts.el, sw.el);
        ui.controls.append(note('يمكنك أيضاً العمل باليد مباشرة: <b>اسحب الحجر</b> إلى الميزان الإلكتروني لتقيس كتلته؛ و<b>اضغط على كأس الماء</b> لتصبّ في المخبار (والضغط على المخبار يسكب بعض الماء)؛ و<b>انقر على تدريجات المخبار</b> لتقرأ الحجم؛ و<b>اسحب الحجر إلى فوهة المخبار</b> لتضعه في الماء، واسحبه خارجاً لترفعه. كل قسم صغير في المخبار 1 مل (\u20661 mL = 1 cm³\u2069).'), bStone.el, choices.el);
        ui.data.append(tb.el);
        W = { status: (m) => ui.status(m), goal: goals(ui, [['m', 'قِس كتلة الحجر m'], ['v1', 'صُبّ كمية مناسبة من الماء، واقرأ \u2066V₁\u2069'], ['rho', 'ضع الحجر واقرأ \u2066V₂\u2069، واحسب الكثافة']]) };
        ui.status('زِن الحجر أولاً: <b>اسحبه إلى الميزان الإلكتروني</b>.');
      },
      update(dt) {
        // 倒水：杯子侧过来、水柱落进量筒；量筒里的水每秒涨约 12 mL
        S.tilt += ((S.pour ? 1 : 0) - S.tilt) * Math.min(1, dt * 8);
        jug.position.set(JUG.x + S.tilt * 0.05, S.tilt * (H - 0.02), JUG.z + S.tilt * 0.02);
        jug.rotation.z = -S.tilt * 1.6;
        stream.visible = !!S.pour && S.tilt > 0.8;
        if (stream.visible) { stream.position.set(0.0, H + 0.01, 0); stream.scale.y = H + 0.01 - mlY(S.water); S.water = Math.min(CAP + 3, S.water + dt * 12); }
        cyl.rotation.z = S.pourOut ? Math.min(0.5, (cyl.rotation.z || 0) + dt * 2) : Math.max(0, (cyl.rotation.z || 0) - dt * 3);
        if (S.pourOut && cyl.rotation.z > 0.4) S.water = Math.max(0, S.water - dt * 10);
        if (S.pour || S.pourOut) S.syncW?.();
        if ((S.pour || S.pourOut) && W) W.status(`في المخبار نحو ${Math.round(S.water)} مل من الماء (تقديراً). الكمية المناسبة: تغمر الحجر، ولا تتجاوز \u2066100 mL\u2069 بعد وضعه. أفلِت، ثم انقر على التدريجات لتقترب وتقرأ.`);
        if (S.where === 'in') { const r = sizeOf(); const bottom = Y0 + r * 1.5 + 0.001; S.y = Math.max(bottom, S.y - dt * 0.05); }
        layout();
      },
      debug: { S, stone, jug, plate, glass },
    };
  },
};
