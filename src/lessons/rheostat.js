// 图16.4-3 连接滑动变阻器。电源、开关、小灯泡、电流表已经连好一部分，留出两个接头接滑动变阻器。
// 滑动变阻器四个接线柱：A、B 在线圈两端（下面），C、D 在金属杆两端（上面）。要“一上一下”接入，滑片才能改变接入电路的电阻丝长度。
// 接两个下接线柱：整根电阻丝都接进去，电阻最大且不变；接两个上接线柱：只接了金属杆，电阻几乎为 0。
import * as THREE from 'three';
import { slider, buttons, goals, note, readout } from './kit/ui.js';
import { Circuit, battery, switchPart, lampPart, meterPart, rheostatPart } from './kit/circuit.js';
import { Bench } from './kit/bench.js';

export default {
  id: 'rheostat',
  fig: '',
  title: 'التدرّب على استعمال المقاومة المتغيرة',
  stampText: 'استقصاء',
  predict: {
    q: 'المقاومة المتغيرة موصولة بالمربطين A وD (واحد في الأعلى وواحد في الأسفل).<br>إذا حرّكنا الزالقة من الطرف A نحو الطرف B، فإن المصباح الصغير…',
    hint: 'تجارب إضافية · الكهرباء',
    options: ['يضيء أكثر', 'يخفت', 'لا تتغير إضاءته'],
    answer: 1,
  },
  conclusion: {
    crops: [{ page: 88, rect: [228, 396, 458, 622] }, { page: 90, rect: [160, 240, 458, 366] }],   // 课本第 82、84 页
    quote: 'العنصر الذي يمكنه تغيير قيمة المقاومة الموصولة في الدارة يُسمّى مقاومة متغيرة. … وعادة، قبل الاستعمال، يجب ضبط المقاومة المتغيرة على قيمتها العظمى.',
    why: 'يجب أن توصل المقاومة المتغيرة مع الجهاز الكهربائي <b>على التسلسل</b>، وبطريقة «واحد في الأعلى وواحد في الأسفل»: يدخل التيار الوشيعة من المربط السفلي، ويمر في جزء من سلك المقاومة حتى الزالقة، ثم يخرج من الساق المعدنية. وتحريك الزالقة يغيّر <b>طول سلك المقاومة الموصول في الدارة</b>، فيغيّر المقاومة، ومن ثم شدة التيار في الدارة وإضاءة المصباح. وعند الوصل بـ A، كلما ابتعدت الزالقة عن A طال سلك المقاومة الموصول، فخفت المصباح. والوصل بالمربطين السفليين فقط يكافئ مقاومة ثابتة عظمى؛ والوصل بالمربطين العلويين فقط يكافئ سلك توصيل.',
    src: 'تجارب إضافية · الكهرباء',
  },

  create({ tag }) {
    const group = new THREE.Group();
    const C = new Circuit();
    // 课本图16.4-3 的样子（左右镜像，让电池的正极朝右）：电池在上，电流表右上，开关左边，变阻器和小灯泡在前排
    C.add(battery('E', { cells: 2, r: 0.15 }), [-0.02, -0.1]);
    const A = C.add(meterPart('A', { type: 'A' }), [0.14, -0.065]);
    const sw = C.add(switchPart('S'), [-0.16, -0.005]);
    const R = C.add(rheostatPart('R', { Rmax: 20, pos: 0.5 }), [-0.04, 0.075]);
    const L = C.add(lampPart('L'), [0.12, 0.08]);
    group.add(C.group);
    C.wire('E.+', 'A.0.6').wire('A.-', 'L.b').wire('S.a', 'E.-');
    for (const k of ['A', 'B', 'C', 'D']) { const p = C.terminalWorld(`R.${k}`); tag(`<i>${k}</i>`, 'mag').loc(group, p.x + (p.x < -0.04 ? -0.016 : 0.016), p.y + 0.008, p.z + 0.006); }
    for (const [txt, x, z] of [['المولّد', -0.02, -0.135], ['القاطعة', -0.16, -0.035], ['المقاومة المتغيرة', -0.04, 0.115], ['المصباح الصغير', 0.12, 0.115], ['مقياس الأمبير', 0.14, -0.015]]) tag(txt, 'pill').loc(group, x, 0.005, z);

    let W = null;
    const S = { iMin: 9, iMax: 0 };
    // 变阻器的接法和此刻接入电路的电阻
    const how = () => {
      const ends = ['A', 'B', 'C', 'D'].filter((k) => C.wires.some((w) => w.a === `R.${k}` || w.b === `R.${k}`));
      const low = ends.filter((k) => k === 'A' || k === 'B'), up = ends.filter((k) => k === 'C' || k === 'D');
      if (ends.length < 2) return { k: 'off' };
      if (low.length === 2 && !up.length) return { k: 'bottom', R: R.Rmax };
      if (up.length >= 1 && !low.length) return { k: 'top', R: 0 };
      if (low.length === 1 && up.length >= 1) return { k: 'updown', low: low[0], R: low[0] === 'A' ? R.pos * R.Rmax : (1 - R.pos) * R.Rmax };
      return { k: 'other' };
    };
    const lit = () => (L.brightness || 0) > 0.03;

    const judge = (circuit, ev = {}) => {
      if (!W) return;
      if (ev.msg) return W.status(ev.msg);
      const h = how(), i = Math.abs(A.value || 0);
      W.out.set('i', i, 2);
      W.out.set('l', !lit() ? 'لا يضيء' : L.brightness > 0.7 ? 'ساطع جداً' : L.brightness > 0.3 ? 'ساطع' : 'خافت');
      if (S.asking && (S.asking === 'range' ? h.k !== 'updown' : h.k !== S.asking || !sw.closed)) W.drop();     // 接法变了，问的那种接法已经不在了
      if (sw.closed && h.k === 'updown') W.goal.done('updown');
      if (ev.toggled === 'S' && sw.closed && h.k === 'updown') {
        if (h.R > 0.85 * R.Rmax) { W.goal.done('safe'); return W.status('قبل إغلاق القاطعة، كانت الزالقة في موضع <b>المقاومة الموصولة العظمى</b>: فشدة التيار أصغر ما يمكن، وهذا أكثر أماناً. حرّك الزالقة الآن، ليتحول المصباح من الخفوت إلى السطوع.'); }
        return W.status(`أُغلقت القاطعة. لكن يُستحسن قبل الإغلاق أن تنقل الزالقة إلى موضع <b>المقاومة الموصولة العظمى</b> (الطرف الأبعد عن الطرف ${h.low})؛ فتكون شدة التيار في البداية أصغر ما يمكن. افتح القاطعة، وجرّب مرة.`);
      }
      if (!sw.closed || (h.k !== 'bottom' && h.k !== 'top')) S.baseKey = null;     // 断开、拆线、换成别的接法：下次重新从头算
      if (!sw.closed) return W.status(h.k === 'off' ? 'صِل المقاومة المتغيرة في الدارة: من المربط الأيسر للمصباح ومن المربط الأيمن للقاطعة، اسحب سلكاً من كل منهما إلى مربطي المقاومة المتغيرة.' : 'القاطعة مفتوحة. قبل إغلاقها، فكّر أولاً أين يجب أن تكون الزالقة.');
      if (h.k === 'off' || h.k === 'other') return W.status('المقاومة المتغيرة لم توصل في الدارة بشكل صحيح بعد: يجب أن يخرج منها سلكان من مربطيها، أحدهما إلى المصباح والآخر إلى القاطعة.');
      // 两下、两上：先让学生动一动滑片，再说出为什么不变
      if (h.k === 'bottom' || h.k === 'top') {
        const key = h.k;
        S.moved ||= {};
        // 每换一次接法，从“现在的滑片位置”重新算起：只有在这种接法下真的移动过滑片，才算看到了“亮度不变”
        if (S.baseKey !== key) { S.baseKey = key; S.lastPos = R.pos; S.moved[key] = false; }
        else if (Math.abs(S.lastPos - R.pos) > 0.2) S.moved[key] = true;
        if (!S.moved[key]) return W.status(`وُصل المربطان ${key === 'bottom' ? 'السفليان' : 'العلويان'}. المصباح ${L.brightness > 0.7 ? 'ساطع جداً' : 'خافت نسبياً'}. حرّك الزالقة وجرّب: هل تتغير إضاءة المصباح؟`);
        if (!W.goal.has(key) && !S.asking) W.ask(key);
        return;
      }
      S.lastPos = null; S.baseKey = null;
      W.goal.done('updown');
      S.iMin = Math.min(S.iMin, i); S.iMax = Math.max(S.iMax, i);
      const far = h.low === 'A' ? 'B' : 'A';
      if (S.iMax - S.iMin > 0.12 && !W.goal.has('range') && !S.asking) { S.low = h.low; return W.ask('range'); }
      if (!S.asking) W.status(`طريقة «واحد في الأعلى وواحد في الأسفل». حرّك الزالقة، وانظر إلى مقياس الأمبير والمصباح: نحو أي طرف تتحرك الزالقة فيضيء المصباح أكثر؟`);
    };
    const bench = new Bench(C, group, { onChange: (c, ev) => { W?.slider.set(Math.round(R.pos * 100)); judge(c, ev); }, unscrew: false });

    const demo = () => { C.clearWires().wire('E.+', 'A.0.6').wire('A.-', 'L.b').wire('S.a', 'E.-').wire('S.b', 'R.A').wire('R.D', 'L.a'); R.setPos(1); W.slider.set(100); sw.closed = false; C.solve(); judge(C); W.status('وُصلت بحسب الكتاب: A وD واحد في الأعلى وواحد في الأسفل، والزالقة عند الطرف B (المقاومة الموصولة العظمى). انقر على القاطعة لتغلق الدارة.'); };

    return {
      group,
      size: { w: 0.4, d: 0.28, h: 0.09 },
      view: { elev: 46, azim: 0, lookY: 0.25, margin: 1.0 },
      pointer: bench.pointer(),
      mount(ui) {
        const out = readout([{ key: 'i', label: 'قراءة مقياس الأمبير', unit: 'A' }, { key: 'l', label: 'المصباح الصغير' }]);
        const sl = slider('موضع الزالقة (ويمكنك سحب الزالقة مباشرة)', { min: 0, max: 100, value: 50, fmt: (v) => (v <= 2 ? 'الطرف A' : v >= 98 ? 'الطرف B' : `على بعد \u2066${v}%\u2069 من الطرف A`), onInput: (v) => { R.setPos(v / 100); judge(C, { slid: true }); } });
        W = {};
        ui.controls.append(note('<b>وصل سلك</b>: اضغط على مربط واسحبه إلى مربط آخر. <b>نزع سلك</b>: انقر على السلك. انقر على القاطعة لتغلقها أو تفتحها.'), out.el, sl.el, buttons([{ text: 'نموذج: الوصل كما في الكتاب', ghost: true, onClick: demo }, { text: 'انزع أسلاك المقاومة المتغيرة', ghost: true, onClick: () => { C.clearWires().wire('E.+', 'A.0.6').wire('A.-', 'L.b').wire('S.a', 'E.-'); C.solve(); judge(C); } }]).el);
        const qb = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        qb.el.hidden = true;
        ui.controls.append(qb.el);
        const Q = {
          range: () => ({ q: `صار المصباح يتحول من الخفوت إلى السطوع. عندما تتحرك الزالقة نحو الطرف <b>${S.low}</b> يضيء المصباح أكثر، لأن جزء سلك المقاومة الموصول في الدارة (بين الطرف ${S.low} والزالقة)…`, opts: ['قصر، فصغرت المقاومة، وكبرت شدة التيار', 'طال، فكبرت المقاومة، وكبرت شدة التيار', 'لم يتغير طوله، بل كبر التوتر'], ok: 'صحيح: تغيّر المقاومة المتغيرة المقاومة بتغيير <b>طول سلك المقاومة الموصول في الدارة</b>، فتتغير شدة التيار في الدارة.' }),
          bottom: () => ({ q: 'عند الوصل بالمربطين السفليين، لا تتغير إضاءة المصباح عند تحريك الزالقة. والسبب أن…', opts: ['سلك المقاومة كله موصول في الدارة، والزالقة بلا أثر، فهي تكافئ مقاومة ثابتة', 'سلك المقاومة كله غير موصول في الدارة، فهي تكافئ سلك توصيل', 'الزالقة معطلة'], ok: 'صحيح: المربطان السفليان يصلان <b>سلك المقاومة كله</b> في الدارة، فالمقاومة عظمى وثابتة، والمقاومة المتغيرة تكافئ مقاومة ثابتة.' }),
          top: () => ({ q: 'عند الوصل بالمربطين العلويين، يكون المصباح ساطعاً جداً، ولا يتغير بتحريك الزالقة. والسبب أن…', opts: ['التيار يمر في الساق المعدنية فقط، وسلك المقاومة غير موصول، فهي تكافئ سلك توصيل', 'سلك المقاومة كله موصول في الدارة', 'مقياس الأمبير معطل'], ok: 'صحيح: بين المربطين العلويين الساق المعدنية فقط، و<b>مقاومتها صفر تقريباً</b>، فالمقاومة المتغيرة تكافئ سلك توصيل.' }),
        };
        W.ask = (id) => {
          const c = Q[id](), sh = [0, 1, 2].sort(() => Math.random() - 0.5);
          S.asking = id;
          qb.btns.forEach((b, j) => { b.innerHTML = c.opts[sh[j]]; b.onclick = () => { if (sh[j]) return ui.status('فكّر مرة أخرى: في أي جزء من سلك المقاومة يجب أن يمر التيار؟'); qb.el.hidden = true; S.asking = null; W.goal.done(id); ui.status(c.ok); }; });
          qb.el.hidden = false; ui.status(c.q);
        };
        W.drop = () => { if (S.asking) { S.asking = null; qb.el.hidden = true; } };
        Object.assign(W, { out, slider: sl, status: (m) => ui.status(m), goal: goals(ui, [['updown', 'صِل المقاومة المتغيرة على التسلسل في الدارة بطريقة «واحد في الأعلى وواحد في الأسفل»'], ['safe', 'قبل إغلاق القاطعة، ضع الزالقة في موضع المقاومة الموصولة العظمى'], ['range', 'حرّك الزالقة، ليتحول المصباح من الخفوت إلى السطوع'], ['bottom', 'جرّب الوصل بالمربطين السفليين فقط'], ['top', 'جرّب الوصل بالمربطين العلويين فقط']]) });
        judge(C);
      },
      update(dt) { C.update(dt); bench.update(dt); },
      debug: { demo, C, how },
    };
  },
};
