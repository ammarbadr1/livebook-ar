// 图17.4-1 / 17.4-3 欧姆定律在串、并联电路中的应用。把课本的两道例题搭成真的电路：
//   例题1（图17.4-1）：18 V 电源，R₁ 与 R₂ 串联，S₂ 并在 R₂ 两端。先闭合 S₂ 读电流求 R₁；再断开 S₂，选一个 R₂ 使 R₁ 两端电压为 16 V（电压表测 R₂：2 V）。
//   例题2（图17.4-3）：R₁ = 10 Ω，R₂ 与 S₂ 串联后和 R₁ 并联。S₂ 断开读 1.2 A 求电压；闭合后读 1.5 A 求 R₂。
// 学生自己算，选出答案；电路给出真实的读数来检验。
import * as THREE from 'three';
import { seg, buttons, goals, note, readout } from './kit/ui.js';
import { Circuit, switchPart, meterPart, resistorPart, psuPart } from './kit/circuit.js';
import { Bench } from './kit/bench.js';

const R2S = [1, 2.5, 5, 10];

export default {
  id: 'equivr',
  fig: '',
  title: 'تطبيق قانون أوم في الوصل على التسلسل والتفرع',
  stampText: 'استنتاج',
  predict: {
    q: 'المقاومتان \u2066R₁\u2069 و\u2066R₂\u2069 على التسلسل، موصولتان بمولّد توتره ثابت.<br>إذا أغلقنا القاطعة \u2066S₂\u2069 الموصولة على التفرع بين طرفي \u2066R₂\u2069 (فتُقصَر \u2066R₂\u2069)، فإن قراءة مقياس الأمبير…',
    hint: 'الكهرباء · ربط المقاومات',
    options: ['تزداد', 'تنقص', 'لا تتغير'],
    answer: 0,
  },
  conclusion: {
    page: 113, rect: [62, 130, 362, 364],     // 课本第 107 页
    quote: 'التوتر وشدة التيار والمقاومة في عبارة قانون أوم تخص الجسم المدروس نفسه… وعند حل مسائل الوصل على التسلسل والتفرع، يمكننا أن نختار أولاً ناقلاً ما موضوعاً للدراسة، فنحسب بقانون أوم شدة التيار المار فيه أو التوتر بين طرفيه، ثم نستنتج الجواب من علاقة وصله على التسلسل أو التفرع مع النواقل الأخرى.',
    formula: 'على التسلسل \u2066<i>I</i> = <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub>، <i>U</i> = <i>U</i><sub>1</sub> + <i>U</i><sub>2</sub>\u2069　　على التفرع \u2066<i>U</i> = <i>U</i><sub>1</sub> = <i>U</i><sub>2</sub>، <i>I</i> = <i>I</i><sub>1</sub> + <i>I</i><sub>2</sub>\u2069',
    why: 'المثال 1: عندما تُغلق \u2066S₂\u2069 تُقصَر \u2066R₂\u2069، فلا يبقى إلا \u2066R₁\u2069 موصولة على \u206618 V\u2069، و\u2066I = 0.9 A\u2069، و\u2066R₁ = 20 Ω\u2069؛ وبعد فتح \u2066S₂\u2069 تصبح \u2066R₁\u2069 و\u2066R₂\u2069 على التسلسل، ولكي يكون \u2066U₁ = 16 V\u2069 يجب أن تكون \u2066I = 0.8 A\u2069، فيكون نصيب \u2066R₂\u2069 \u20662 V\u2069، و\u2066R₂ = 2.5 Ω\u2069. المثال 2: عندما تكون \u2066S₂\u2069 مفتوحة لا يوجد إلا \u2066R₁\u2069، و\u2066U = 1.2 A × 10 Ω = 12 V\u2069؛ وبعد إغلاق \u2066S₂\u2069 تصبح المقاومتان على التفرع، وتيار \u2066R₂\u2069 \u20660.3 A\u2069، و\u2066R₂ = 40 Ω\u2069. مقاومة الدارة كلها: على التسلسل \u2066R₁ + R₂ = 22.5 Ω\u2069، أكبر من كل منهما؛ وعلى التفرع \u206612 V ÷ 1.5 A = 8 Ω\u2069، أصغر من كل منهما.',
    src: 'الكهرباء · ربط المقاومات على التسلسل وعلى التفرع',
  },

  create({ tag }) {
    const group = new THREE.Group();
    let C, bench, A, V, S1, S2, R1, R2;
    const S = { ex: 1, r2: 3, step: {} };
    let W = null;
    const tags = [];

    const build = () => {
      if (C) { group.remove(C.group); C.dispose(); }
      for (const t of tags.splice(0)) t.remove();
      C = new Circuit();
      if (S.ex === 1) {
        // 图17.4-1：上面 S₂ 跨在 R₂ 两端；中间 R₂、R₁；右边电流表；下面电源、S₁。电压表并在 R₂ 两端
        C.add(psuPart('E', { U: 18 }), [-0.17, 0.06]);
        S1 = C.add(switchPart('S1', { closed: false }), [0.07, 0.1]);
        S2 = C.add(switchPart('S2', { closed: true }), [-0.05, -0.1]);
        R2 = C.add(resistorPart('R2', { R: R2S[S.r2] }), [-0.05, -0.02]);
        R1 = C.add(resistorPart('R1', { R: 20 }), [0.08, -0.02]);
        A = C.add(meterPart('A', { type: 'A' }), [0.19, -0.03]);
        V = C.add(meterPart('V', { type: 'V' }), [-0.06, 0.1]);
        C.wire('E.+', 'R2.a').wire('R2.b', 'R1.a').wire('R1.b', 'A.3').wire('A.-', 'S1.b').wire('S1.a', 'E.-').wire('S2.a', 'R2.a').wire('S2.b', 'R2.b').wire('V.15', 'R2.a').wire('V.-', 'R2.b');
        for (const [txt, x, z] of [['S₁', 0.07, 0.13], ['S₂', -0.05, -0.128], [`R₂ = ${R2S[S.r2]} Ω`, -0.05, 0.005], ['R₁', 0.08, 0.005], ['مقياس الفولت يقيس \u2066R₂\u2069', -0.06, 0.15]]) tags.push(tag(txt, 'pill').loc(group, x, 0.005, z));
      } else {
        // 图17.4-3：上面 S₂、R₂ 一条支路；中间 R₁；右边电流表；下面 S₁、电源
        C.add(psuPart('E', { U: 12 }), [0.05, 0.1]);
        S1 = C.add(switchPart('S1', { closed: false }), [-0.1, 0.1]);
        S2 = C.add(switchPart('S2', { closed: false }), [-0.07, -0.1]);
        R2 = C.add(resistorPart('R2', { R: 40 }), [0.07, -0.1]);
        R1 = C.add(resistorPart('R1', { R: 10 }), [0.07, -0.02]);
        A = C.add(meterPart('A', { type: 'A' }), [0.19, 0.03]);
        V = null;
        C.wire('E.+', 'A.3').wire('A.-', 'R1.b').wire('R1.b', 'R2.b').wire('R2.a', 'S2.b').wire('S2.a', 'R1.a').wire('R1.a', 'S1.b').wire('S1.a', 'E.-');
        for (const [txt, x, z] of [['S₁', -0.1, 0.13], ['S₂', -0.07, -0.128], ['R₂ = ?', 0.07, -0.072], ['R₁ = 10 Ω', 0.07, 0.008]]) tags.push(tag(txt, 'pill').loc(group, x, 0.005, z));
      }
      A.group.scale.setScalar(0.8);
      V?.group.scale.setScalar(0.8);
      group.add(C.group);
      C.solve();
      S.sig0 = sig();
      bench = new Bench(C, group, { onChange: (c, ev) => judge(ev), unscrew: false });
      judge();
    };

    // 电路的接法（所有导线的两端）：和刚按课本接好时一样，才是例题里的电路
    const sig = () => C.wires.map((w) => [w.a, w.b].sort().join('~')).sort().join('|');
    const standard = () => sig() === S.sig0;
    const rd = () => ({ i: Math.round(Math.abs(A.value || 0) * 10) / 10, u: V ? Math.round(Math.abs(V.value || 0) * 2) / 2 : 0 });
    let ask = () => {}, keyNow = () => '', dropStale = () => {};
    const judge = (ev = {}) => {
      if (!W) return;
      dropStale();      // 电路条件变了：之前没答完的题作废（它依赖的读数已经不在了）
      if (ev.msg) return W.status(ev.msg);
      const { i, u } = rd();
      W.out.set('i', i, 1); W.out.set('u', V ? u.toFixed(1) : '—');
      W.out.set('s', `S₁ ${S1.closed ? 'مغلقة' : 'مفتوحة'}، S₂ ${S2.closed ? 'مغلقة' : 'مفتوحة'}`);
      if (!standard()) return W.status(`الدارة <b>لم تعد مطابقة</b> لمخطط المثال (نُزع سلك أو غُيّر وصله)، وقراءة مقياس الأمبير الآن \u2066${i.toFixed(1)} A\u2069. لا تصلح هذه القراءة لحل المثال. انقر «أعِد الوصل كما في المثال» ثم تابع.`);
      if (!S1.closed) return W.status('انقر على القاطعة \u2066S₁\u2069 لإغلاقها.');
      if (S.ex === 1) {
        if (S2.closed) { ask('ex1R1', `\u2066S₂\u2069 مغلقة، فقُصِرت \u2066R₂\u2069، ولا يبقى في الدارة إلا \u2066R₁\u2069 موصولة على \u206618 V\u2069. قراءة مقياس الأمبير \u2066${i.toFixed(1)} A\u2069. <b>كم تساوي ⁦R₁⁩؟</b>`, ['20 Ω', '0.05 Ω', '16.2 Ω'], 0, 'صحيح: \u2066R₁ = 18 V ÷ 0.9 A = 20 Ω\u2069. افتح الآن \u2066S₂\u2069.'); return; }
        const u1 = 18 - Math.abs(V.value || 0);
        if (Math.abs(Math.abs(V.value) - 2) < 0.05) { W.goal.done('ex1R2'); return W.status(`\u2066R₂ = ${R2S[S.r2]} Ω\u2069: قراءة مقياس الفولت (يقيس ⁦R₂⁩) \u20662 V\u2069، وشدة التيار \u2066${i.toFixed(1)} A\u2069، والتوتر بين طرفي ⁦R₁⁩ هو \u2066U₁ = 18 V − 2 V = <b>16 V</b>\u2069. وهذا مطابق لحساب المثال.`); }
        return W.status(`\u2066S₂\u2069 مفتوحة، و⁦R₁⁩ و⁦R₂⁩ على التسلسل: شدة التيار \u2066${i.toFixed(1)} A\u2069، والتوتر بين طرفي ⁦R₂⁩ \u2066${u.toFixed(1)} V\u2069، وبين طرفي ⁦R₁⁩ نحو \u2066${u1.toFixed(1)} V\u2069. لكي يصبح التوتر بين طرفي ⁦R₁⁩ \u206616 V\u2069، كم يجب أن تكون ⁦R₂⁩؟ احسب أولاً، ثم غيّر ⁦R₂⁩ وجرّب.`);
      }
      if (!S2.closed) { ask('ex2U', `\u2066S₁\u2069 مغلقة و\u2066S₂\u2069 مفتوحة: لا يوجد في الدارة إلا \u2066R₁ = 10 Ω\u2069، وقراءة مقياس الأمبير \u2066${i.toFixed(1)} A\u2069. <b>كم التوتر بين طرفي ⁦R₁⁩؟</b>`, ['12 V', '8.3 V', '0.12 V'], 0, 'صحيح: \u2066U₁ = 1.2 A × 10 Ω = 12 V\u2069. أغلق الآن \u2066S₂\u2069.'); return; }
      ask('ex2R2', `أُغلقت \u2066S₂\u2069 أيضاً: صارت ⁦R₁⁩ و⁦R₂⁩ على التفرع، وأصبحت قراءة مقياس الأمبير \u2066${i.toFixed(1)} A\u2069. <b>كم تساوي ⁦R₂⁩؟</b>`, ['40 Ω', '8 Ω', '30 Ω'], 0, `صحيح: المقاومتان على التفرع، \u2066U₂ = U₁ = 12 V\u2069، و\u2066I₂ = 1.5 A − 1.2 A = 0.3 A\u2069، و\u2066R₂ = 12 V ÷ 0.3 A = 40 Ω\u2069. ومقاومة الدارة كلها \u206612 V ÷ 1.5 A = 8 Ω\u2069، أصغر من ⁦R₁⁩ ومن ⁦R₂⁩.`);
    };

    return {
      group,
      size: { w: 0.48, d: 0.3, h: 0.09 },
      view: { elev: 48, azim: 0, lookY: 0.25, margin: 1.0 },
      pointer: { down: (r, e) => bench.pointer().down(r, e), move: (r, e) => bench.pointer().move(r, e), up: (r, e) => bench.pointer().up(r, e) },
      mount(ui) {
        const out = readout([{ key: 'i', label: 'مقياس الأمبير', unit: 'A' }, { key: 'u', label: 'مقياس الفولت', unit: 'V' }, { key: 's', label: 'القاطعة', span: true }]);
        const ex = seg('المثال', ['المثال 1 (على التسلسل)', 'المثال 2 (على التفرع)'], (_, k) => { S.ex = k + 1; r2.el.hidden = !!k; build(); });
        const r2 = seg('R₂', R2S.map((r) => `${r} Ω`), (_, k) => { S.r2 = k; const c1 = S1.closed, c2 = S2.closed; build(); S1.closed = c1; S2.closed = c2; C.solve(); judge(); }, { value: 3 });
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        let cur = null;
        keyNow = () => `${S.ex}|${S1.closed}|${S2.closed}|${S.r2}|${sig()}|${rd().i}|${rd().u}`;     // 开关、R₂、接法、读数，任何一个变了，题就作废
        dropStale = () => { if (cur && cur.key !== keyNow()) { cur = null; choices.el.hidden = true; } };
        ask = (id, q, opts, right, ok) => {
          if (S.step[id]) { W.status(ok.replace(/^对：/, '')); choices.el.hidden = true; return; }
          // 读数和例题对不上（比如电源接触不良、电表接错），就不出这道题
          const want = { ex1R1: 0.9, ex2U: 1.2, ex2R2: 1.5 }[id];
          if (want != null && Math.abs(rd().i - want) > 0.05) { choices.el.hidden = true; cur = null; return W.status(`قراءة مقياس الأمبير \u2066${rd().i.toFixed(1)} A\u2069، وهي لا توافق دارة المثال. تحقّق من الدارة، أو انقر «أعِد الوصل كما في المثال».`); }
          cur = { id, opts, right, ok, key: keyNow() };
          W.status(q);
          choices.btns.forEach((b, j) => (b.textContent = opts[j]));
          choices.el.hidden = false;
        };
        const answer = (j) => {
          dropStale();
          if (!cur) return;
          if (j !== cur.right) return ui.status(`غير صحيح. ${cur.id === 'ex1R1' ? 'استعمل قانون أوم: ⁦R = U / I⁩.' : cur.id === 'ex2U' ? '⁦U = I R⁩.' : 'في الوصل على التفرع يكون التوتر بين طرفي ⁦R₂⁩ أيضاً ⁦12 V⁩؛ والتيار المار في ⁦R₂⁩ هو الفرق بين القراءتين.'}`);
          S.step[cur.id] = true;
          W.goal.done(cur.id);
          choices.el.hidden = true;
          ui.status(cur.ok);
          cur = null;
        };
        const rewire = buttons([{ text: 'أعِد الوصل كما في المثال', ghost: true, onClick: () => { build(); } }]);
        ui.controls.append(ex.el, r2.el, out.el, choices.el, rewire.el, note('وُصلت الدارة بحسب مخطط الكتاب، وتوتر المولّد ثابت. انقر على القاطعة لتغلقها أو تفتحها؛ احسب بنفسك أولاً، ثم اختر الجواب.'));
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['ex1R1', 'المثال 1: احسب \u2066R₁\u2069'], ['ex1R2', 'المثال 1: جِد \u2066R₂\u2069 التي تجعل التوتر بين طرفي \u2066R₁\u2069 يساوي \u206616 V\u2069'], ['ex2U', 'المثال 2: احسب التوتر بين طرفي \u2066R₁\u2069'], ['ex2R2', 'المثال 2: احسب \u2066R₂\u2069']]) };
        build();
      },
      update(dt) { C?.update(dt); bench?.update(dt); },
      debug: { get C() { return C; } },
    };
  },
};
