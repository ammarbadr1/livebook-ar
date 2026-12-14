// 图16.2-2 / 16.2-4 探究串、并联电路中电压的规律。同一个电路，把电压表依次并联到不同的两点；换不同规格的小灯泡再测。
// 串联：A 在 L₁ 左端，B 在 L₁、L₂ 之间，C 在 L₂ 右端，测 U_AB、U_BC、U_AC。并联：测 L₁、L₂ 两端和电源两端的电压。
import * as THREE from 'three';
import { seg, buttons, goals, note, table } from './kit/ui.js';
import { Circuit, battery, switchPart, lampPart, meterPart } from './kit/circuit.js';
import { Bench, nets, voltageOf } from './kit/bench.js';

const SPECS = [
  { label: 'المصباحان كلاهما \u20662.5 V\u2069', L1: { R0: 4, Rhot: 10, rated: 2.5 }, L2: { R0: 4, Rhot: 10, rated: 2.5 } },
  { label: 'L₁ 2.5 V، L₂ 3.8 V', L1: { R0: 4, Rhot: 10, rated: 2.5 }, L2: { R0: 6, Rhot: 15, rated: 3.8 } },
];
// 电压表接到哪两点：[接 “3” 的一端（电势高的一端）, 接 “−” 的一端]
const PAIRS = {
  series: [['L1.b', 'L1.a'], ['L2.b', 'L2.a'], ['L2.b', 'L1.a']],
  parallel: [['L1.b', 'L1.a'], ['L2.a', 'L2.b'], ['E.+', 'E.-']],     // 并联时 L₂ 转了 −90°：a 端在后
};
const NAMES = {
  series: ['\u2066U<sub>AB</sub>\u2069 (بين طرفي L₁)', '\u2066U<sub>BC</sub>\u2069 (بين طرفي L₂)', '\u2066U<sub>AC</sub>\u2069 (بين النقطتين A وC)'],
  parallel: ['\u2066U₁\u2069 (بين طرفي L₁)', '\u2066U₂\u2069 (بين طرفي L₂)', '\u2066U\u2069 (بين طرفي المولّد)'],
};

export default {
  id: 'voltagelaw',
  fig: 'الصف التاسع · التجربة 13',
  title: 'قانون التوترات في التسلسل والتفرع',
  stampText: 'استقصاء',
  predict: {
    q: 'مصباحان صغيران <b>مختلفان</b> موصولان على التسلسل.<br>ما العلاقة بين التوتر \u2066U<sub>AB</sub>\u2069 بين طرفي L₁، والتوتر \u2066U<sub>BC</sub>\u2069 بين طرفي L₂، والتوتر \u2066U<sub>AC</sub>\u2069 بين النقطتين A وC؟',
    hint: 'الكهرباء والمغناطيسية · دراسة توصيل المقاومات على التوالي',
    options: ['التوترات الثلاثة متساوية', 'مجموع التوترين بين طرفي L₁ وL₂ يساوي التوتر بين A وC', 'لا توجد علاقة محددة'],
    answer: 1,
  },
  conclusion: {
    crops: [{ page: 79, rect: [62, 326, 360, 408] }, { page: 80, rect: [160, 598, 456, 664] }],   // 课本第 73、74 页
    quote: 'في دارة من مصباحين موصولين على التسلسل، يساوي التوتر بين طرفي المولّد مجموع التوترات بين طرفي المصباحين. وفي التفرع يساوي التوتر بين طرفي مصباح كل فرع التوتر بين طرفي المولّد.',
    formula: 'التسلسل \u2066<i>U</i><sub>AC</sub> = <i>U</i><sub>AB</sub> + <i>U</i><sub>BC</sub>\u2069　　التفرع \u2066<i>U</i> = <i>U</i><sub>1</sub> = <i>U</i><sub>2</sub>\u2069',
    why: 'في التسلسل «يتقاسم» المصباحان توتر المولّد: المصباحان المختلفان يأخذان توترين مختلفين، لكن مجموعهما يساوي التوتر بين طرفي المولّد. وفي التفرع يتصل طرفا كل مصباح بطرفي المولّد مباشرة، فيساوي التوتر بين طرفي كل منهما التوتر بين طرفي المولّد. قراءة مقياس التوتر دقيقة حتى \u20660.1 V\u2069، فالفرق \u20660.1 V\u2069 في مجموع قراءتين خطأ قراءة.',
    src: 'المنهاج: الصف التاسع · الكهرباء والمغناطيسية · التجربة 13 — نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    let C, bench, V;
    const S = { mode: 'series', at: 0, spec: 1, rows: { series: [], parallel: [] }, v: 0 };
    let W = null;
    const tags = [];

    const build = () => {
      if (C) { group.remove(C.group); C.dispose(); }
      for (const t of tags.splice(0)) t.remove();
      C = new Circuit();
      const sp = SPECS[S.spec], ser = S.mode === 'series';
      // 课本电路图的样子：电源、开关在后排，小灯泡在中间，电压表摆在最前面
      C.add(battery('E', { cells: 2, r: 0.1 }), [-0.06, -0.12]);
      C.add(switchPart('S', { closed: true }), [0.08, -0.12]);
      // 并联：两个灯竖着摆成左右两条支路（后端连在一起、前端连在一起），电压表的导线从两灯中间走，不跨过灯泡
      const L1 = C.add(lampPart('L1', sp.L1), ser ? [-0.065, -0.03] : [-0.065, -0.035], ser ? 0 : Math.PI / 2);
      const L2 = C.add(lampPart('L2', sp.L2), ser ? [0.065, -0.03] : [0.045, -0.035], ser ? 0 : -Math.PI / 2);
      V = C.add(meterPart('V', { type: 'V' }), [0, 0.095]);
      group.add(C.group);
      if (!ser && S.at === 0) {
        // 表跨左灯：后排母线绕到电源后面；两条表线在表的左边分开。
        C.wireGuides = [
          ['E.+', 'S.a', [[0.012,0.019,-0.105], [0.04,0.019,-0.107]]],
          ['S.b', 'L2.a', [[0.11,0.022,-0.10], [0.078,0.009,-0.086], [0.035,0.022,-0.078]]],
          ['L2.a', 'L1.b', [[0.063,0.022,-0.068], [0.13,0.01,-0.10], [0.129,0.009,-0.15], [-0.118,0.009,-0.155], [-0.142,0.009,-0.125], [-0.13,0.009,-0.091], [-0.083,0.020,-0.071]]],
          ['E.-', 'L1.a', [[-0.095,0.021,-0.089], [-0.042,0.009,-0.074], [-0.036,0.013,-0.036], [-0.041,0.022,-0.018]]],
          ['L1.a', 'L2.b', [[-0.039,0.022,-0.012], [0.015,0.018,-0.012]]],
          ['V.3', 'L1.b', [[0.002,0.031,0.134], [-0.018,0.016,0.15], [-0.065,0.009,0.146], [-0.092,0.009,0.004], [-0.093,0.018,-0.051], [-0.081,0.023,-0.059]]],
          ['V.-', 'L1.a', [[-0.025,0.031,0.126], [-0.045,0.021,0.13], [-0.05,0.012,0.08], [-0.052,0.022,0.007]]],
        ];
      }
      if (!ser && S.at === 1) {
        C.wireGuides = [['V.3', 'L2.a', [[0.014, 0.030, 0.135], [0.06, 0.009, 0.125],
          [0.085, 0.008, 0.065], [0.087, 0.008, -0.035], [0.074, 0.018, -0.059], [0.051, 0.023, -0.061]]]];
      }
      C.wire('E.+', 'S.a');
      if (ser) C.wire('S.b', 'L2.b').wire('L2.a', 'L1.b').wire('L1.a', 'E.-');
      else C.wire('S.b', 'L2.a').wire('L2.a', 'L1.b').wire('E.-', 'L1.a',
        S.at === 0 ? {} : { points: [[-0.125, 0.025, -0.06], [-0.105, 0.025, 0.005], [-0.055, 0.024, 0.005]] }).wire('L1.a', 'L2.b');
      const [hi, lo] = PAIRS[S.mode][S.at];
      C.wire('V.3', hi).wire('V.-', lo);
      C.solve();
      bench = new Bench(C, group, { onChange: () => read(), unscrew: false });
      if (ser) {
        const p = (t) => C.terminalWorld(t);
        for (const [k, t] of [['A', 'L1.a'], ['B', 'L1.b'], ['C', 'L2.b']]) { const q = p(t); tags.push(tag(`<i>${k}</i>`, 'mag big').loc(group, k === 'B' ? 0 : q.x, 0.03, q.z - 0.03)); }
      }
      tags.push(tag('L₁', 'pill').loc(group, L1.group.position.x - 0.05, 0.005, L1.group.position.z + 0.01), tag('L₂', 'pill').loc(group, L2.group.position.x + 0.05, 0.005, L2.group.position.z + 0.01));
      read();
    };
    const read = () => {
      if (!W || !V) return;
      S.v = Math.round(Math.abs(V.value || 0) * 10) / 10;
      W.drop?.();
      W.status(`مقياس التوتر موصول ${NAMES[S.mode][S.at].replace(/\s*\(.*\)/, '').replace(/<\/?sub>/g, '')}. ${V.reverse ? 'انحرف المؤشر بالاتجاه المعاكس؛ المربطان الموجب والسالب معكوسان.' : 'اقرأ مقياس التوتر، ثم انقر «سجّل هذا التوتر».'}`);
    };

    // 记录之前核对：电压表实际并联在哪两点（学生可能自己改过线），电路是不是要研究的接法
    const check = () => {
      const lamps = ['L1', 'L2'].map((n) => C.get(n));
      if (V.reverse) return 'انحرف المؤشر بالاتجاه المعاكس: المربطان الموجب والسالب معكوسان.';
      if (lamps.some((L) => !L.screwed || L.broken || (L.brightness || 0) < 0.03)) return 'أحد المصباحين لا يضيء؛ فالدارة لم تعد كالتي ندرسها. أعِد الدارة أولاً.';
      const U = Math.abs(C.get('E').U || 0), u1 = voltageOf(C, 'L1'), u2 = voltageOf(C, 'L2');
      if (S.mode === 'series' && Math.abs(u1 + u2 - U) > 0.1 * U) return 'المصباحان الآن ليسا على التسلسل؛ أعِد التسلسل أولاً.';
      if (S.mode === 'parallel' && !(u1 > 0.8 * U && u2 > 0.8 * U)) return 'المصباحان الآن ليسا على التفرع؛ أعِد التفرع أولاً.';
      const f = nets(C), [hi, lo] = PAIRS[S.mode][S.at];
      const on = (t) => C.wires.some((w) => w.a === t || w.b === t);
      const plus = on('V.3') ? 'V.3' : on('V.15') ? 'V.15' : null;
      if (!plus || !on('V.-')) return 'مقياس التوتر لم يوصل بشكل صحيح بعد.';
      if (!(f(plus) === f(hi) && f('V.-') === f(lo))) return `مقياس التوتر موصول فعلياً على التفرع مع غير ${NAMES[S.mode][S.at].replace(/<\/?sub>/g, '')}؛ انظر إلى أي نقطتين وُصل سلكاه.`;
      return null;
    };
    const record = () => {
      const bad = check();
      if (bad) return W.status(`<b>لا يمكن التسجيل هذه المرة:</b> ${bad}`);
      // 学生自己读电压表（“3” 接线柱，每小格 0.1 V）
      const v = +S.v.toFixed(1);
      W.ask(`اقرأ مقياس التوتر (المربط «3»، كل قسم صغير \u20660.1 V\u2069): القراءة = ?`, [v, +(v + 0.1).toFixed(1), +(v * 5).toFixed(1)].map((x) => `${x.toFixed(1)} V`), `${v.toFixed(1)} V`, 'انظر إلى المؤشر مرة أخرى: الوصل على مجال \u20663 V\u2069، فاقرأ الصف السفلي من التدريجات، وكل قسم صغير \u20660.1 V\u2069.', () => save());
      look(group.worldToLocal(V.group.getWorldPosition(new THREE.Vector3())).toArray(), [0, 1, 0.35], 0.12, () => back());
    };
    const save = () => {
      back();
      const list = S.rows[S.mode];
      let row = list.find((r) => r.spec === S.spec);
      if (!row) { row = { spec: S.spec, u: [] }; list.push(row); }
      row.u[S.at] = S.v;
      redraw();
      const done = list.filter((r) => [0, 1, 2].every((i) => r.u[i] != null));
      const next = [0, 1, 2].find((i) => row.u[i] == null);
      const nm = (i) => NAMES[S.mode][i].replace(/\s*\(.*\)/, '').replace(/<\/?sub>/g, '');
      if (next != null) return W.status(`سُجّل \u2066${nm(S.at)} = ${S.v.toFixed(1)} V\u2069. صِل مقياس التوتر الآن بالموضع التالي، وقِس \u2066${nm(next)}\u2069.`);
      if (done.length < 2) return W.status('اكتمل قياس المواضع الثلاثة في هذه المجموعة. بدّل المصباح بمصباح آخر مختلف وقِس مجموعة أخرى.');
      // 两组都测完：学生自己从表里找关系（相差一个小格算读数误差）
      const f = (t) => t.replace(/U_(\w+)/g, '<i>U</i><sub>$1</sub>');
      const opts = S.mode === 'series' ? ['U_AC = U_AB + U_BC', 'U_AB = U_BC = U_AC', 'U_AC = U_AB − U_BC'] : ['U_1 = U_2 = U', 'U = U_1 + U_2', 'U_1 + U_2 = 0'];
      W.ask(`اكتمل قياس المجموعتين. انظر إلى جدول دارة ${S.mode === 'series' ? 'التسلسل' : 'التفرع'} (الفرق بقسم صغير واحد خطأ قراءة):`, opts.map(f), f(opts[0]), 'قارن الأعداد الثلاثة في كل سطر من الجدول، واجمعها.', () => {
        W.goal.done(S.mode);
        W.status(S.mode === 'series' ? 'صحيح: <b>في دارة التسلسل يساوي التوتر بين طرفي المولّد مجموع التوترات بين طرفي الأجهزة</b>.' : 'صحيح: <b>في دارة التفرع يساوي التوتر بين طرفي جهاز كل فرع التوتر بين طرفي المولّد</b>.');
      });
    };

    let redraw = () => {};

    return {
      group,
      size: { w: 0.36, d: 0.3, h: 0.09 },
      view: { elev: 50, azim: 0, lookY: 0.25, margin: 1.0 },
      pointer: { down: (r, e) => bench.pointer().down(r, e), move: (r, e) => bench.pointer().move(r, e), up: (r, e) => bench.pointer().up(r, e) },
      mount(ui) {
        const atS = seg('صِل مقياس التوتر', ['بين النقطتين A وB', 'بين النقطتين B وC', 'بين النقطتين A وC'], (_, k) => { S.at = k; build(); });
        const atP = seg('صِل مقياس التوتر', ['بين طرفي L₁', 'بين طرفي L₂', 'بين طرفي المولّد'], (_, k) => { S.at = k; build(); });
        atP.el.hidden = true;
        const mode = seg('الدارة', ['تسلسل', 'تفرع'], (_, k) => {
          S.mode = k ? 'parallel' : 'series'; S.at = 0;
          atS.el.hidden = !!k; atP.el.hidden = !k; atS.set(0); atP.set(0);
          build();
        });
        const spec = seg('المصباح الصغير', SPECS.map((x) => x.label), (_, k) => { S.spec = k; build(); }, { value: 1 });
        const rec = buttons([{ text: 'سجّل هذا التوتر', onClick: record }]);
        const tb = { series: table(['نوع المصباح', ...NAMES.series.map((x) => `<i>${x.replace(/\s*\(.*\)/, '')}</i>/V`)]), parallel: table(['نوع المصباح', ...NAMES.parallel.map((x) => `<i>${x.replace(/\s*\(.*\)/, '')}</i>/V`)]) };
        redraw = () => {
          for (const m of ['series', 'parallel']) {
            tb[m].clear();
            for (const r of S.rows[m]) tb[m].add([SPECS[r.spec].label, ...[0, 1, 2].map((i) => (r.u[i] != null ? r.u[i].toFixed(1) : ''))], { highlight: false });
          }
        };
        ui.controls.append(mode.el, atS.el, atP.el, spec.el, rec.el, note('الدارة موصولة، ومقياس التوتر على المربطين «−» و«3» (أصغر تدريجة \u20660.1 V\u2069). انقر «صِل مقياس التوتر» لنقل وصله؛ ويمكنك أيضاً فكّ الأسلاك وإعادة وصلها بنفسك.'));
        ui.data.append(note('<b>التسلسل</b>'), tb.series.el, note('<b>التفرع</b>'), tb.parallel.el);
        const qb = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        qb.el.hidden = true;
        ui.controls.append(qb.el);
        W = { ask: (q, opts, right, hint, ok) => {
          const sh = opts.slice().sort(() => Math.random() - 0.5);
          qb.btns.forEach((b, j) => { b.innerHTML = sh[j]; b.onclick = () => { if (sh[j] !== right) return ui.status(hint); qb.el.hidden = true; ok(); }; });
          qb.el.hidden = false; ui.status(q);
        }, drop: () => { if (!qb.el.hidden) { qb.el.hidden = true; back(); } }, status: (m) => ui.status(m), goal: goals(ui, [['series', 'التسلسل: بمصباحين من نوعين، قِس التوترات بين النقاط A وB وC'], ['parallel', 'التفرع: بمصباحين من نوعين، قِس التوتر بين طرفي L₁ وL₂ والمولّد']]) };
        build();
      },
      update(dt) { C?.update(dt); bench?.update(dt); },
      debug: { get C() { return C; }, record, set: (m, at, sp) => { S.mode = m; S.at = at; S.spec = sp; build(); } },
    };
  },
};
