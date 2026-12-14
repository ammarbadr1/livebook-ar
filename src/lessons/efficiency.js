// 图12.4-2 测量滑轮组的机械效率。一个定滑轮、一个动滑轮组成滑轮组，3 段绳子承担物重，用弹簧测力计竖直向上匀速拉动绳端。
// 读出拉力 F，量出钩码升高的高度 h 和绳端移动的距离 s，算出有用功、总功和机械效率；改变钩码的数量重复实验。
// 模型：动滑轮重 0.4 N，绳与轮之间的摩擦使拉力增加 5%：F = (G + G动)/3 × 1.05。
import * as THREE from 'three';
import { seg, buttons, goals, note, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { rig } from './kit/pulleys.js';
import { polyline } from '../live/ink.js';

const TOP = 0.7, WG = 0.5;          // 横梁高一些：6 个钩码时滑轮组的测力计竖直往上，也能把钩码提起 5 cm 以上

export default {
  id: 'efficiency',
  fig: 'الصف التاسع · التجربة 5',
  title: 'قياس مردود جملة بكرات (الشغل المفيد والشغل الكلي)',
  stampText: 'قياس',
  predict: {
    q: 'نرفع أثقالاً بجملة البكرات نفسها. كلما زاد ثقل الأثقال، فإن مردود جملة البكرات…',
    hint: 'الميكانيك والطاقة · دراسة الشغل الميكانيكي',
    options: ['يزداد', 'يقلّ', 'لا يتغير'],
    answer: 0,
  },
  conclusion: {
    page: 124, rect: [160, 512, 456, 622],      // 课本第 120 页
    quote: 'رفع المردود يتيح الاستفادة الكاملة من الآلات، وله أهمية كبيرة في توفير الطاقة وتقليل الهدر وزيادة الفائدة الاقتصادية. والطريقة الأساسية لرفع المردود تحسين تصميم الآلة، لتصبح أكثر ملاءمة وأخف وزناً.',
    formula: '\u2066<i>η</i> = <i>W</i><sub>مفيد</sub> / <i>W</i><sub>كلي</sub> = <i>Gh</i> / <i>Fs</i>\u2069',
    why: 'عند رفع الأثقال يكون الشغل الكلي الذي تبذله قوة الشد \u2066W = Fs\u2069، والشغل الذي نحتاجه منه هو الشغل المفيد \u2066W = Gh\u2069 فقط؛ وعلينا أيضاً أن نرفع البكرة المتحركة معها، وأن نتغلب على الاحتكاك بين الحبل والبكرات، وهذا هو الشغل الإضافي. في جملة البكرات نفسها لا يتغير الشغل الإضافي كثيراً، فكلما زاد ثقل الأثقال كبرت نسبة الشغل المفيد إلى الشغل الكلي، وارتفع المردود. لذا تختلف قيم المردود في القياسات الثلاثة: يتأثر مردود جملة البكرات بثقل الجسم وثقل البكرة المتحركة والاحتكاك. والمردود دائماً أصغر من 1.',
    src: 'المنهاج: الصف التاسع · الميكانيك والطاقة · التجربة 5 — نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const outer = new THREE.Group();
    let R = null;
    const S = { nW: 2, s: 0, rows: [] };
    let W = null;
    const tags = { h: tag('', 'pill'), s: tag('', 'pill') };
    const pick = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.03), new THREE.MeshBasicMaterial({ visible: false }));      // 整个测力计都能抓（不只是圆环）
    pick.userData.pick = true;
    outer.add(pick);
    const marks = polyline([new THREE.Vector3(), new THREE.Vector3(1, 0, 0), new THREE.Vector3(), new THREE.Vector3(1, 0, 0), new THREE.Vector3(), new THREE.Vector3(1, 0, 0), new THREE.Vector3(), new THREE.Vector3(1, 0, 0)], { dashed: true, width: 1.2, dash: 0.006, gap: 0.004 });
    outer.add(marks);
    // 取景用的空盒：测力计往上拉 12 cm 左右（够记录了）时，表身也要在画面里
    const reach = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.01), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
    reach.raycast = () => {}; outer.add(reach);
    const build = () => {
      if (R) outer.remove(R.group);
      R = rig('g3', { top: TOP, nW: S.nW, wG: WG, gm: 0.8, mu: 0.05 });     // 动滑轮重 0.8 N：三组钩码的 η 在 0.1 N 的读数精度下也分得开
      outer.add(R.group);
      S.s = 0; R.info.set(0);
      S.start = { load: R.info.loadTop, end: R.info.end.y };
      reach.position.copy(R.info.ring).add(new THREE.Vector3(0, 0.15, 0));
    };
    build();
    let start = 0;
    const pointer = draggable(outer, [{ obj: pick, plane: 'xy', offset: 0, onStart: (p) => { start = p.y - S.s; S.drop?.(); }, onDrag: (p) => { S.s = clamp(p.y - start, 0, Math.min(0.24, R.info.sMax)); } }]);
    const layout = () => {
      const I = R.info;
      I.set(S.s);
      pick.position.copy(I.ring).add(new THREE.Vector3(0, -0.11, 0));
      marks.geometry.setPositions([-0.03, S.start.load, 0, 0.12, S.start.load, 0, -0.03, I.loadTop, 0, 0.12, I.loadTop, 0,
        I.end.x - 0.03, S.start.end, 0, I.end.x + 0.03, S.start.end, 0, I.end.x - 0.03, I.end.y, 0, I.end.x + 0.03, I.end.y, 0]);
      marks.computeLineDistances();
      tags.h.loc(outer, 0.15, (S.start.load + I.loadTop) / 2, 0).text(`h = ${(I.h * 100).toFixed(1)} cm`);
      tags.s.loc(outer, I.end.x - 0.07, (S.start.end + I.end.y) / 2, 0).text(`s = ${(I.s * 100).toFixed(1)} cm`);
    };
    layout();

    return {
      group: outer,
      size: { w: 0.3, d: 0.08, h: 0.86 },
      view: { elev: 4, azim: 0, lookY: 0.46, margin: 0.98 },
      pointer,
      mount(ui) {
        const nw = seg('الأثقال (كل منها \u20660.5 N\u2069)', ['اثنان', 'أربعة', 'ستة'], (_, k) => { S.nW = [2, 4, 6][k]; build(); layout(); S.drop?.(); });
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        const tb = table(['الرقم', 'G/N', 'h/m', 'الشغل المفيد \u2066/J\u2069', 'F/N', 's/m', 'الشغل الكلي \u2066/J\u2069', 'η']);
        // 一次测量 = 一个快照（拉到的位置、钩码重、拉力）。之后钩码被放下、拉得更高、换了钩码，没答完的题就作废。
        let cur = null;
        const drop = () => { if (cur) { cur = null; choices.el.hidden = true; back(); } };
        S.drop = drop;
        const ask = () => {
          const I = R.info;
          if (I.h < 0.04) return ui.status('ارفع الأثقال بسرعة ثابتة مسافة ما (4 سم على الأقل)، ثم اقرأ قوة الشد.');
          if (S.rows.some((r) => r.G === I.G)) return ui.status('قِست هذا الثقل من قبل؛ بدّل مجموعة الأثقال.');
          const Fr = Math.round(I.F * 10) / 10;      // 读到 0.1 N 的估读
          const naive = +(I.G / 3).toFixed(1);
          const opts = [...new Set([Fr, +(Fr + 0.2).toFixed(1), naive === Fr ? +(Fr - 0.2).toFixed(1) : naive])].sort(() => Math.random() - 0.5);
          const h = Math.round(I.h * 100) / 100;
          cur = { step: 'F', Fr, opts, naive, snap: { s: S.s, nW: S.nW, G: I.G, h, sEnd: +(h * 3).toFixed(2) } };
          choices.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${opts[j].toFixed(1)} N`; });
          choices.el.hidden = false;
          { const c = R.meter.getWorldPosition(new THREE.Vector3()); look(outer.worldToLocal(c).add(new THREE.Vector3(0, -0.06, 0)).toArray(), [0, 0.05, 1], 0.3, () => back()); }     // 凑近看测力计
          ui.status('<b>ثبّت المقياس</b>، واقرأ قوة الشد F على مقياس القوة (كل قسم صغير \u20660.2 N\u2069، وقدّر حتى \u20660.1 N\u2069):');
        };
        const answer = (j) => {
          if (!cur) return;
          const sn = cur.snap;
          if (cur.step === 'F') {
            if (cur.opts[j] !== cur.Fr) return ui.status(cur.opts[j] === cur.naive ? 'هذا «ثلث ثقل الجسم»؛ أما قوة الشد الفعلية فيدخل فيها أيضاً ثقل البكرة المتحركة والاحتكاك. انظر إلى مؤشر مقياس القوة.' : 'انظر إلى موضع المؤشر مرة أخرى.');
            // 第二问：学生自己算机械效率
            const eta = (sn.G * sn.h) / (cur.Fr * sn.sEnd);
            const pct = (x) => `${Math.round(x * 100)}%`;
            const opts = [...new Set([pct(eta), pct(Math.min(1, (sn.G * sn.sEnd) / (cur.Fr * sn.sEnd * 3))), pct((cur.Fr * sn.sEnd) / (sn.G * sn.h) / 3)])].sort(() => Math.random() - 0.5);
            cur = { ...cur, step: 'eta', eta, right: pct(eta), opts2: opts };
            choices.btns.forEach((b, k) => { b.hidden = k >= opts.length; b.textContent = opts[k]; });
            return ui.status(`\u2066F = ${cur.Fr.toFixed(1)} N\u2069. ارتفعت الأثقال \u2066h = ${sn.h.toFixed(2)} m\u2069، وانتقل طرف الحبل \u2066s = ${sn.sEnd.toFixed(2)} m\u2069 (انظر إلى الخطوط المتقطعة والتدريجات). <b>المردود η = الشغل المفيد ÷ الشغل الكلي = ?</b>`);
          }
          if (cur.opts2[j] !== cur.right) return ui.status('الشغل المفيد \u2066= Gh\u2069 (شغل رفع الأثقال)، والشغل الكلي \u2066= Fs\u2069 (شغل قوة الشد)، والمردود η = الشغل المفيد ÷ الشغل الكلي.');
          choices.el.hidden = true; back();
          const wy = sn.G * sn.h, wz = cur.Fr * sn.sEnd;
          if (!(sn.h > 0 && wz > 0 && Number.isFinite(cur.eta))) { cur = null; return ui.status('هذه القياسات غير صالحة؛ أعِد القياس.'); }
          S.rows.push({ G: sn.G, eta: cur.eta });
          tb.add([String(S.rows.length), sn.G.toFixed(1), sn.h.toFixed(2), wy.toFixed(3), cur.Fr.toFixed(1), sn.sEnd.toFixed(2), wz.toFixed(3), cur.right]);
          if (S.rows.length >= 3) W.goal.done('three');
          // 结论按学生自己记下的数说：严格变大才说“越重越高”，否则如实说分辨不出
          let tail = 'غيّر عدد الأثقال، وقِس مرة أخرى.';
          if (S.rows.length >= 3) {
            const r = [...S.rows].sort((a, b) => a.G - b.G).map((x) => Math.round(x.eta * 100));
            tail = r.every((x, i) => i === 0 || x > r[i - 1]) ? `بترتيب G من الأصغر إلى الأكبر، المردود η هو ${r.map((x) => '⁦' + x + '%⁩').join('، ')}: <b>كلما زاد ثقل الجسم المرفوع ارتفع المردود</b> (الشغل الإضافي متقارب، والشغل المفيد زاد).` : `بترتيب G من الأصغر إلى الأكبر، المردود η هو ${r.map((x) => '⁦' + x + '%⁩').join('، ')}: بهذه الدقة في القراءة لم نستطع تمييز الفرق في بعض المرات. فكّر: كيف نقيس لنرى الفرق بوضوح أكبر؟`;
          }
          ui.status(`الشغل المفيد \u2066= ${wy.toFixed(3)} J\u2069، والشغل الكلي \u2066= ${wz.toFixed(3)} J\u2069، والمردود \u2066η = ${cur.right}\u2069. ${tail}`);
          cur = null;
        };
        ui.controls.append(nw.el, buttons([{ text: 'اقرأ قوة الشد وسجّلها…', onClick: ask }, { text: 'أنزِل الأثقال', ghost: true, onClick: () => { S.s = 0; S.drop?.(); } }]).el, choices.el, note('<b>اسحب مقياس القوة</b> شاقولياً للأعلى بسرعة ثابتة، فترتفع الأثقال مسافة h، وينتقل طرف الحبل مسافة s (الخطوط المتقطعة تعلّم نقطتي البداية والنهاية).'));
        ui.data.append(tb.el);
        W = { status: (m) => ui.status(m), goal: goals(ui, [['three', 'قِس المردود مرة بكل من 3 مجموعات مختلفة العدد من الأثقال']]) };
        ui.status('جملة البكرات مركّبة. اسحب مقياس القوة للأعلى، وارفع الأثقال بسرعة ثابتة.');
      },
      update() { layout(); },
      debug: { S },
    };
  },
};
