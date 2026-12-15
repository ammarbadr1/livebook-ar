// 图16.3-4 影响导体电阻大小的因素。电源、开关、电流表已经串好，留出两个接头；把示教板上的一根电阻丝接进去，看电流表的示数。
// 示教板上四根电阻丝（课本演示的两组对比 + 材料对比）：
//   ① 镍铬 1.0 m 0.1 mm²   ② 镍铬 0.5 m 0.1 mm²   ③ 镍铬 1.0 m 0.2 mm²   ④ 锰铜 1.0 m 0.1 mm²
// 电阻 R = ρl/S（ρ 镍铬 1.1、锰铜 0.44 μΩ·m）。学生也可以把两根串起来（相当于变长）或并起来（相当于变粗）。
import * as THREE from 'three';
import { seg, buttons, goals, note, table } from './kit/ui.js';
import { Circuit, battery, switchPart, meterPart, wirePart } from './kit/circuit.js';
import { Bench } from './kit/bench.js';
import { canvasTex } from './kit/props.js';
import { paint, inked } from '../live/ink.js';

const WIRES = [
  { k: '①', mat: 'نيكل-كروم', l: 1.0, s: 0.1, rho: 1.1 },
  { k: '②', mat: 'نيكل-كروم', l: 0.5, s: 0.1, rho: 1.1 },
  { k: '③', mat: 'نيكل-كروم', l: 1.0, s: 0.2, rho: 1.1 },
  { k: '④', mat: 'منغنين', l: 1.0, s: 0.1, rho: 0.44 },
].map((w) => ({ ...w, R: (w.rho * w.l) / w.s }));
const BOARD = { x: 0.085, z: -0.05, w: 0.2, d: 0.15 };
const ROWZ = [-0.098, -0.066, -0.034, -0.002];
const FULL = 0.15;     // 1.0 m 的电阻丝在板上画成 15 cm（课本的示教板也是缩小画的）

export default {
  id: 'resistance',
  fig: '',
  title: 'العوامل المؤثرة في مقاومة الناقل',
  stampText: 'استقصاء',
  predict: {
    q: 'سلكان من سبيكة النيكل-كروم متساويا مساحة المقطع مختلفا الطول، يوصل كل منهما بالدارة نفسها.<br>فإن قراءة مقياس الأمبير…',
    hint: 'تجارب إضافية · الكهرباء',
    options: ['تكون أكبر مع السلك الطويل', 'تكون أكبر مع السلك القصير', 'متساوية'],
    answer: 1,
  },
  conclusion: {
    crops: [{ page: 85, rect: [62, 314, 360, 400] }, { page: 85, rect: [62, 546, 360, 590] }],   // 课本第 79 页
    quote: 'عند تساوي مساحة المقطع يكون التيار في سلك النيكل-كروم الأطول أصغر؛ وعند تساوي الطول يكون التيار في سلك النيكل-كروم الأصغر مقطعاً أصغر. ومقاومة الناقل خاصية للناقل نفسه، وتتعلق قيمتها بمادته وطوله ومساحة مقطعه وعوامل أخرى.',
    why: 'توتر المولّد ثابت، فكلما كبرت مقاومة الناقل الموصول صغرت شدة التيار في الدارة؛ لذا يمكن مقارنة المقاومات بقراءة مقياس الأمبير. ونغيّر في كل مرة عاملاً واحداً فقط (الطول أو مساحة المقطع أو المادة)، ونُبقي العوامل الأخرى نفسها، وهذا يُسمّى <b>ضبط المتغيرات</b>. وكلما كان الناقل أطول وأرفع كانت مقاومته أكبر؛ وعند تساوي الطول والسماكة تكون مقاومة سلك النيكل-كروم أكبر من مقاومة سلك المنغنين. ووصل سلكين متماثلين على التسلسل يكافئ إطالة السلك، ووصلهما على التفرع يكافئ زيادة سماكته.',
    src: 'تجارب إضافية · الكهرباء',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const C = new Circuit();
    // 课本图16.3-4 的摆法：电池左上，示教板右上，电流表左下，开关右下
    C.add(battery('E', { cells: 2, r: 0.15 }), [-0.1, -0.1]);
    const sw = C.add(switchPart('S', { closed: true }), [0.12, 0.085]);
    const A = C.add(meterPart('A', { type: 'A' }), [-0.07, 0.065]);
    // 示教板：浅蓝色的板子，上面写着每根丝的材料、长度、横截面积
    const boardTex = canvasTex(1024, 768, (g, W, H) => {
      g.fillStyle = '#dfe9f6'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#2c3a55'; g.font = 'bold 34px PingFang SC, sans-serif'; g.textAlign = 'left';
      WIRES.forEach((w, i) => {
        // 字写在电阻丝的前面（靠近看的人），不会被接线柱挡住
        const y = ((ROWZ[i] + 0.008 + 0.009 - (BOARD.z - BOARD.d / 2)) / BOARD.d) * H + 10;
        g.fillText(`${w.k} سلك ${w.mat}  ⁦${w.l.toFixed(1)} m  ${w.s} mm²⁩`, 150, y);
      });
    });
    const board = inked(new THREE.Mesh(new THREE.BoxGeometry(BOARD.w, 0.008, BOARD.d), [paint(0xc9d6e8), paint(0xc9d6e8), new THREE.MeshLambertMaterial({ map: boardTex }), paint(0xc9d6e8), paint(0xc9d6e8), paint(0xc9d6e8)]), { width: 1.2 });
    board.position.set(BOARD.x, 0.004, BOARD.z);
    group.add(board);
    const parts = WIRES.map((w, i) => {
      const len = FULL * w.l;
      const p = C.add(wirePart(`W${i + 1}`, { length: len, R: w.R, color: w.mat === 'منغنين' ? 0xc0814f : 0x8e97a6, thick: w.s > 0.15 ? 0.0018 : 0.0011 }), [BOARD.x - FULL / 2 + len / 2, ROWZ[i] + 0.008]);
      p.group.position.y = 0.008;
      return p;
    });
    // 从每行右柱水平出板，过板边才垂到桌面。
    C.wireGuides = parts.map((wire) => {
      const row = wire.group.position.z;
      return [wire.name + '.b', 'S.b', [
        [0.177, 0.020, row], [0.194, 0.018, row + 0.004], [0.199, 0.007, row + 0.023],
        [0.199, 0.006, 0.051], [0.161, 0.014, 0.080],
      ]];
    });
    group.add(C.group);
    C.wire('S.a', 'A.0.6').wire('A.-', 'E.-');
    for (const [txt, x, z] of [['المولّد', -0.1, -0.135], ['القاطعة', 0.12, 0.112], ['مقياس الأمبير', -0.07, 0.115]]) tag(txt, 'pill').loc(group, x, 0.005, z);

    let W = null;
    const S = { rows: new Map() };
    // 哪根丝接在电路里：有电流通过、并且电流就是整个电路的电流
    const inCircuit = () => parts.filter((p) => Math.abs(p.I || 0) > 0.005);
    const judge = (circuit, ev = {}) => {
      if (!W) return;
      if (ev.msg) return W.status(ev.msg);
      const on = inCircuit(), i = Math.abs(A.value || 0);
      if (!on.length) return W.status(!sw.closed ? 'فُتحت القاطعة.' : 'صِل المربط «+» للمولّد والمربط الآخر للقاطعة بطرفي سلك مقاومة <b>واحد</b> على لوحة العرض.');
      if (A.reverse) return W.status('انحرف مؤشر مقياس الأمبير بالاتجاه المعاكس: يجب أن يدخل التيار من المربط «0.6» أو «3»، ويخرج من «−».');
      if (A.over) return W.status(`تجاوز التيار \u20660.6 A\u2069، فوصل المؤشر إلى نهايته؛ فصِل مربط «3» لمقياس الأمبير ثم اقرأ.`);
      const div = A.range > 1 ? 0.1 : 0.02;
      const v = Math.round(i / div) * div;
      if (on.length > 1) {
        const ser = on.every((p) => Math.abs(Math.abs(p.I) - i) < 0.005);
        return W.status(`الآن السلكان ${on.map((p) => WIRES[parts.indexOf(p)].k).join('')} ${ser ? 'موصولان <b>على التسلسل</b> في الدارة، وهذا يكافئ إطالة السلك' : 'موصولان <b>على التفرع</b> في الدارة، وهذا يكافئ زيادة سماكة السلك'}: شدة التيار \u2066${v.toFixed(2)} A\u2069.`);
      }
      const w = WIRES[parts.indexOf(on[0])];
      W.status(`وُصل ${w.k} ${w.mat} \u2066${w.l.toFixed(1)} m\u2069 \u2066${w.s} mm²\u2069: قراءة مقياس الأمبير \u2066${v.toFixed(2)} A\u2069. انقر «سجّل هذا السلك».`);
    };
    const bench = new Bench(C, group, { onChange: judge, maxWires: 8 });

    const use = (k) => {
      C.clearWires().wire('S.a', 'A.0.6').wire('A.-', 'E.-').wire('E.+', `W${k + 1}.a`).wire(`W${k + 1}.b`, 'S.b');
      sw.closed = true; C.solve(); judge(C);
    };
    let near = false;

    return {
      group,
      size: { w: 0.4, d: 0.29, h: 0.09 },
      view: { elev: 48, azim: 0, lookY: 0.25, margin: 1.0 },
      pointer: bench.pointer(),
      mount(ui) {
        const pick = seg('أي سلك مقاومة تصل في الدارة', WIRES.map((w) => w.k), (_, k) => use(k), { value: -1 });
        const tb = table(['سلك المقاومة', 'المادة', 'الطول \u2066/m\u2069', 'مساحة المقطع \u2066/mm²\u2069', 'شدة التيار \u2066/A\u2069']);
        const rec = buttons([{ text: 'سجّل هذا السلك', onClick: () => {
          const on = inCircuit();
          if (on.length !== 1 || A.reverse || A.over) return ui.status('صِل أولاً سلك مقاومة <b>واحداً</b> فقط في الدارة، لينحرف مقياس الأمبير انحرافاً نظامياً.');
          const k = parts.indexOf(on[0]), w = WIRES[k];
          const div = A.range > 1 ? 0.1 : 0.02, v = +(Math.round(Math.abs(A.value) / div) * div).toFixed(2);
          if (S.rows.has(k)) return ui.status(`سُجّل ${w.k} من قبل، فاستبدل به سلكاً آخر.`);
          S.rows.set(k, v);
          tb.add([w.k, w.mat, w.l.toFixed(1), w.s, v.toFixed(2)]);
          pick.tick(k);
          const has = (a, b) => S.rows.has(a) && S.rows.has(b);
          if (has(0, 1)) W.goal.done('length');
          if (has(0, 2)) W.goal.done('area');
          if (has(0, 3)) W.goal.done('material');
          const tip = has(0, 1) && !W.said1 ? (W.said1 = '① و② يختلفان في الطول فقط: الأطول تياره أصغر، فمقاومته أكبر.') : has(0, 2) && !W.said2 ? (W.said2 = '① و③ يختلفان في السماكة فقط: الأرفع تياره أصغر، فمقاومته أكبر.') : has(0, 3) && !W.said3 ? (W.said3 = '① و④ يختلفان في المادة فقط: التيار في سلك النيكل-كروم أصغر، فمقاومته أكبر من المنغنين.') : '';
          ui.status(`سُجّل ${w.k}: \u2066${v.toFixed(2)} A\u2069. ${tip || 'استبدل به سلكاً آخر، وقارنه بـ ① (اجعل عاملاً واحداً فقط مختلفاً في كل مرة).'}`);
        } }]);
        const close = buttons([{ text: 'اقترب من مقياس الأمبير', ghost: true, onClick: () => {
          near = !near;
          if (near) { look([-0.07, 0.056, 0.085], [0.25, 0.45, 0.86], 0.15, () => { near = false; close.btns[0].textContent = 'اقترب من مقياس الأمبير'; back(); }); close.btns[0].textContent = '↩ عُد إلى الدارة كاملة'; }
          else { back(); close.btns[0].textContent = 'اقترب من مقياس الأمبير'; }
        } }]);
        ui.controls.append(pick.el, rec.el, close.el, note('ويمكنك الوصل بنفسك: اسحب من المربط «+» للمولّد إلى أحد طرفي سلك المقاومة، ثم من طرفه الآخر إلى القاطعة. وجرّب وصل سلكين <b>على التسلسل</b> أو <b>على التفرع</b>.'));
        ui.data.append(tb.el);
        W = { status: (m) => ui.status(m), goal: goals(ui, [['length', 'قارن ① و② (يختلفان في الطول فقط)'], ['area', 'قارن ① و③ (يختلفان في مساحة المقطع فقط)'], ['material', 'قارن ① و④ (يختلفان في المادة فقط)']]) };
        judge(C);
      },
      update(dt) { C.update(dt); bench.update(dt); },
      debug: { use, C },
    };
  },
};
