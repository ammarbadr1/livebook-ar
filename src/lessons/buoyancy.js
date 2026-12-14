// 图10.1-5 探究浮力的大小与哪些因素有关。弹簧测力计下挂一个圆柱体（侧面画着刻线），先在空气中测出重力 G，
// 再把它逐渐浸入液体中，读测力计的示数 F，浮力 F浮 = G − F。
//   1 逐渐增大浸在液体中的体积  2 浸没后改变深度（检验“与深度有关”的猜想）  3 浸没在不同的液体中
// 物理：F浮 = ρ液 g V排；液面会随圆柱体浸入而升高（按烧杯截面积算）。圆柱体 G = 3.0 N，体积 100 cm³，高 8 cm。
import * as THREE from 'three';
import { seg, buttons, goals, note, table, guard } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { beaker, stand, canvasTex } from './kit/props.js';
import { meterHanger, forceMeter } from './kit/forcemeter.js';
import { paint, hull } from '../live/ink.js';

const G0 = 3.0, V = 100e-6, CH = 0.08, CR = Math.sqrt(V / CH / Math.PI);   // 圆柱体
const LIQ = [{ label: 'ماء', rho: 1000, color: 0x9fd3ec }, { label: 'كحول', rho: 800, color: 0xd8ecf2 }, { label: 'ماء مالح', rho: 1200, color: 0x8cc6e0 }];
const BR = 0.045, BH = 0.21, L0 = 0.15, BX = 0;      // 杯子够深：圆柱体浸没以后还能再往下放约 6 cm
const AB = Math.PI * (BR * 0.95) ** 2, AC = Math.PI * CR * CR;

export default {
  id: 'buoyancy',
  fig: '',
  title: 'دراسة العوامل التي تتعلق بها شدة الدافعة',
  stampText: 'استقصاء',
  predict: {
    q: 'الأسطوانة <b>مغمورة كلياً</b> في الماء. إذا أنزلناها أعمق قليلاً (دون أن تلمس قاع الكأس)،<br>فإن قراءة مقياس القوة…',
    hint: 'القوى والتوازن · مقارنة وزن الجسم في الهواء والماء',
    options: ['تصغر (تكبر الدافعة)', 'تكبر (تصغر الدافعة)', 'لا تتغير'],
    answer: 2,
  },
  conclusion: {
    page: 70, rect: [160, 482, 456, 576],      // 课本第 66 页
    quote: 'تبيّن نتائج التجربة أن شدة الدافعة المؤثرة في جسم داخل سائل تتعلق بحجم الجزء المغمور منه في السائل، وبكثافة السائل؛ فكلما كبر حجم الجزء المغمور، وكلما كبرت كثافة السائل، كانت الدافعة أكبر.',
    formula: '\u2066<i>F</i><sub>A</sub> = <i>G</i> − <i>F</i>\u2069',
    why: 'كلما غُمر جزء أكبر من الأسطوانة صغرت قراءة مقياس القوة، أي أن الدافعة تكبر. وبعد الغمر الكامل، إذا أنزلناها أعمق لا يتغير حجم الجزء المغمور، فلا تتغير القراءة؛ أي أن الدافعة لا تتعلق بعمق الغمر (ويظن بعضهم أن «الدافعة تكبر كلما زاد العمق»؛ لأن حجم الجزء المغمور يكبر مع النزول قبل الغمر الكامل). والقراءة عند الغمر في الماء المالح أصغر ما يمكن، وفي الكحول أكبر ما يمكن: كلما كبرت كثافة السائل كبرت الدافعة.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const st = stand({ height: 0.72, baseW: 0.12, baseD: 0.09 });
    st.position.set(-0.15 - st.rodX, 0, -0.03);
    const arm = meterHanger(st, BX, 0.7, 0);      // 铁夹跟着测力计上下移动（相当于调节铁夹的高度）
    group.add(st);
    const bk = beaker({ r: BR, h: BH, level: L0, spout: false });
    bk.position.set(BX, 0, 0);
    group.add(bk);
    const sc = forceMeter();
    group.add(sc);
    // 圆柱体：侧面每 2 cm 一条刻线
    const sideTex = canvasTex(256, 256, (c, w, h) => {
      c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#6b5a3a'; c.lineWidth = 4;
      for (let i = 1; i < 4; i++) { const y = (i / 4) * h; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    });
    const cyl = hull(new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, CH, 28), [new THREE.MeshLambertMaterial({ map: sideTex }), paint(0xd9cba8), paint(0xd9cba8)]), 0.0012);
    cyl.geometry.translate(0, -CH / 2, 0);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.004, 0.001, 6, 12), paint(0x8f99a8));
    loop.position.y = 0.004;
    const body = new THREE.Group();
    body.add(cyl, loop);
    group.add(body);
    const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.0005, 0.0005, 1, 4), new THREE.MeshBasicMaterial({ color: 0x444444 }));
    thread.geometry.translate(0, -0.5, 0);
    group.add(thread);
    const tSub = tag('', 'pill');

    const S = { liq: 0, top: 0.66, G: null, rows: [], F: G0, sub: 0, level: L0 };
    let W = null, ask = () => {};
    // 由测力计圆环的高度算出：圆柱体底面高度、浸入深度、液面高度、测力计示数（互相有关，迭代两次就够）
    const solve = () => {
      let F = S.F;
      for (let k = 0; k < 3; k++) {
        sc.set(F);
        const hookY = S.top + sc.hookEnd;
        const yb = Math.max(0.006, hookY - 0.012 - CH);      // 圆柱体底面（不会穿过杯底）
        S.rest = yb <= 0.006;
        const sub = clamp((L0 - yb) / (1 - AC / AB), 0, CH);
        const level = L0 + (sub * AC) / AB;
        const fb = LIQ[S.liq].rho * 9.8 * AC * Math.min(CH, Math.max(0, level - yb));
        F = Math.max(0, G0 - fb - (S.rest ? 0.3 : 0));          // 碰到杯底：杯底也托着它
        Object.assign(S, { yb, sub: Math.min(CH, Math.max(0, level - yb)), level, fb });
      }
      S.F += (F - S.F) * 0.5;
    };
    const pick = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.04), new THREE.MeshBasicMaterial({ visible: false }));
    pick.userData.pick = true;
    group.add(pick);
    const pointer = draggable(group, [{ obj: pick, plane: 'xy', offset: 0, keepOffset: true, onDrag: (p) => { S.top = clamp(p.y + 0.13, 0.4, 0.68); } }]);
    const layout = () => {
      sc.position.set(BX, S.top, 0);
      arm.position.y = S.top - 0.002;
      const hookY = S.top + sc.hookEnd;
      body.position.set(BX, S.yb + CH, 0);
      thread.position.set(BX, hookY, 0); thread.scale.y = Math.max(0.001, hookY - (S.yb + CH));
      bk.setLevel(S.level);
      pick.position.set(BX, S.top - 0.13, 0);
      tSub.loc(group, BX + BR + 0.035, S.yb + CH / 2, 0).text(S.sub < 0.001 ? 'في الهواء' : S.sub >= CH - 0.0005 ? `مغمورة كلياً، وعمق قاعدتها \u2066${((S.level - S.yb) * 100).toFixed(1)} cm\u2069` : `المغمور منها \u2066${(S.sub * 100).toFixed(1)} cm\u2069 (\u2066${Math.round((S.sub / CH) * 100)}%\u2069)`);
    };
    solve(); layout();

    return {
      group,
      size: { w: 0.35, d: 0.15, h: 0.72 },
      view: { elev: 8, azim: 0, lookY: 0.52, margin: 1.08 },
      pointer,
      mount(ui) {
        const liq = seg('السائل في الكأس', LIQ.map((l) => l.label), (_, k) => { S.liq = k; bk.setColor(LIQ[k].color, k === 1 ? 0.4 : 0.55); });
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        S.guard = guard(choices.el, () => `${S.liq}|${Math.round(S.F * 10)}`, () => { cur = null; back(); ui.status('تغيّر موضع الأسطوانة أو السائل، فتغيّرت القراءة، وأُلغي سؤال القراءة السابق. انقر على القراءة من جديد.'); });     // 条件变了，待答的题作废
        const tb = table(['السائل', 'حالة الغمر', 'القراءة \u2066F/N\u2069', 'الدافعة \u2066F<sub>A</sub>/N\u2069']);
        let cur = null;
        const nearBtn = () => [...ui.controls.querySelectorAll('button')].find((b) => /凑近看测力计|回到整个实验/.test(b.textContent));
        const nearMeter = () => { const c = sc.pointer.getWorldPosition(new THREE.Vector3()); look(group.worldToLocal(c).toArray(), [0, 0.1, 1], 0.16, () => back()); S.near = true; const b = nearBtn(); if (b) b.textContent = '↩ العودة إلى التجربة كاملة'; };
        const back0 = back; back = () => { back0(); S.near = false; const b = nearBtn(); if (b) b.textContent = 'اقترب من مقياس القوة'; };
        ask = () => {
          if (S.rest) return ui.status('لامست الأسطوانة قاع الكأس، فالقاع يحملها أيضاً، ولا تصلح هذه القراءة. ارفعها قليلاً.');
          const r = Math.round(S.F * 10) / 10;
          const opts = [...new Set([r, +(r + 0.2).toFixed(1), +(Math.max(0, r - 0.2)).toFixed(1)])].sort(() => Math.random() - 0.5);
          cur = { r, opts, sub: S.sub, depth: S.level - S.yb, liq: S.liq };
          choices.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${opts[j]?.toFixed(1)} N`; });
          choices.el.hidden = false; S.guard?.arm();
          nearMeter();      // 凑近看测力计的指针（手机上尤其需要）
          ui.status('كم قراءة مقياس القوة؟ (كل قسم صغير \u20660.2 N\u2069)');
        };
        const answer = (j) => {
          if (!cur) return;
          if (cur.opts[j] !== cur.r) return ui.status('انظر إلى موضع المؤشر مرة أخرى.');
          choices.el.hidden = true; back();
          const c = cur; cur = null;
          if (c.sub < 0.001) { S.G = c.r; W.goal.done('g'); tb.add(['(في الهواء)', '—', c.r.toFixed(1), '0']); return ui.status(`ثقل الأسطوانة \u2066G = ${c.r.toFixed(1)} N\u2069. الآن اغمرها ببطء في الماء.`); }
          if (S.G == null) return ui.status('قِس أولاً ثقل الأسطوانة G في الهواء.');
          const full = c.sub >= CH - 0.0005;
          const fb = +(S.G - c.r).toFixed(1);
          S.rows.push({ liq: c.liq, full, frac: Math.round((c.sub / CH) * 4) / 4, depth: Math.round(c.depth * 200) / 2, fb });
          tb.add([LIQ[c.liq].label, full ? `مغمورة كلياً، والعمق \u2066${(c.depth * 100).toFixed(1)} cm\u2069` : `المغمور \u2066${Math.round((c.sub / CH) * 100)}%\u2069`, c.r.toFixed(1), fb.toFixed(1)]);
          const R = S.rows;
          ui.status(`الدافعة \u2066F<sub>A</sub> = G − F = ${S.G.toFixed(1)} N − ${c.r.toFixed(1)} N = ${fb.toFixed(1)} N\u2069.`);
          // 某一组对照的数据够了：让学生自己从表里说出关系，答对才算完成这个目标
          const ready = {
            vol: new Set(R.filter((x) => x.liq === 0 && !x.full).map((x) => x.frac)).size >= 2 && R.some((x) => x.liq === 0 && x.full),
            depth: new Set(R.filter((x) => x.liq === 0 && x.full).map((x) => x.depth)).size >= 2,
            rho: new Set(R.filter((x) => x.full).map((x) => x.liq)).size >= 2,
          };
          const id = ['vol', 'depth', 'rho'].find((k) => ready[k] && !W.goal.has(k));
          if (id) W.law(id);
        };
        ui.controls.append(liq.el, buttons([{ text: 'اقرأ وسجّل…', onClick: () => ask() }, { text: 'اقترب من مقياس القوة', ghost: true, onClick: () => (S.near ? back() : nearMeter()) }]).el, choices.el, note('<b>اسحب مقياس القوة للأعلى أو للأسفل</b> (يرتفع الملقط الحديدي معه أو ينخفض)، لتغمر الأسطوانة في السائل ببطء. على جانب الأسطوانة خط كل 2 سم، وارتفاعها 8 سم، وحجمها \u2066100 cm³\u2069.'));
        ui.data.append(tb.el);
        const lq = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        lq.el.hidden = true;
        ui.controls.prepend(lq.el);
        const LAW = {
          vol: { q: 'انظر إلى أسطر الماء في الجدول: كلما كبر <b>حجم الجزء المغمور</b> من الأسطوانة في الماء، فإن الدافعة…', opts: ['تكبر', 'تصغر', 'لا تتغير'], ok: 'صحيح: في السائل نفسه، كلما <b>كبر حجم السائل المزاح</b> كبرت الدافعة.' },
          depth: { q: 'انظر إلى أسطر الغمر الكلي في الماء بأعماق مختلفة: بعد الغمر الكلي، إذا زاد العمق فإن الدافعة…', opts: ['لا تتغير', 'تكبر', 'تصغر'], ok: 'صحيح: بعد الغمر الكلي <b>لا تتعلق</b> الدافعة بعمق الغمر (حجم السائل المزاح لا يتغير).' },
          rho: { q: 'انظر إلى أسطر الغمر الكلي في سوائل مختلفة: كلما كبرت كثافة السائل، فإن الدافعة…', opts: ['تكبر', 'تصغر', 'لا تتغير'], ok: 'صحيح: عند تساوي حجم السائل المزاح، كلما <b>كبرت كثافة السائل</b> كبرت الدافعة.' },
        };
        const law = (id) => {
          const c = LAW[id], sh = [0, 1, 2].sort(() => Math.random() - 0.5);
          lq.btns.forEach((b, j) => { b.textContent = c.opts[sh[j]]; b.onclick = () => { if (sh[j]) return ui.status('قارن تلك الأسطر في الجدول، وانظر إلى العمود الأخير «الدافعة».'); lq.el.hidden = true; W.goal.done(id); ui.status(c.ok); }; });
          lq.el.hidden = false; ui.status(c.q);
        };
        W = { law, status: (m) => ui.status(m), goal: goals(ui, [['g', 'قِس ثقل الأسطوانة G في الهواء'], ['vol', 'في الماء: قِس مرة عند كل حجم مغمور مختلف (ومنها الغمر الكلي)'], ['depth', 'بعد الغمر الكلي، غيّر العمق وقِس مرة أخرى'], ['rho', 'اغمرها كلياً في سوائل مختلفة']]) };
        ui.status('اقرأ أولاً مقياس القوة في الهواء؛ هذه القراءة هي ثقل الأسطوانة G.');
      },
      update() { S.guard?.check(); solve(); layout(); },
      debug: { S },
    };
  },
};
