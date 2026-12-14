// 图13.1-2 / 13.1-3 用相同的电加热器加热质量相等的水和食用油。两只烧杯各 200 g，初温相同，各插一支温度计和一个电加热器。
// 加热器相同：每秒放出的热量相同，液体每秒吸收的热量也相同——所以“加热时间”就代表“吸收的热量”。
// 做法：给两杯同时（或分别）通电加热，各自升到 50 ℃ 时断电；比较两杯用的加热时间（吸收的热量）。
// 直接操作：点每个加热器的插头通电 / 断电；点温度计凑近读数。面板也能做。
// 物理：Δt = Pt/(cm)，c水 = 4.2×10³、c油 ≈ 2.1×10³ J/(kg·℃)，加热器 100 W，略去散热；时间按 15 倍加快。
import * as THREE from 'three';
import { buttons, goals, note, table, readout, chart } from './kit/ui.js';
import { draggable } from './kit/interact.js';
import { beaker, thermometer, glowTexture } from './kit/props.js';
import { Particles } from './kit/fx.js';
import { paint, inked, hull } from '../live/ink.js';

const M = 0.2, P = 100, T0 = 20, TGT = 50, FAST = 15;
const LIQ = [{ name: 'الماء', c: 4200, color: 0xcfe6f3 }, { name: 'زيت الطعام', c: 2100, color: 0xe9c95a }];

export default {
  id: 'specificheat',
  fig: '',
  title: 'مقارنة امتصاص الحرارة في مواد مختلفة',
  stampText: 'استقصاء',
  predict: {
    q: 'بمسخّنين كهربائيين متماثلين، نسخّن كتلتين متساويتين من الماء وزيت الطعام من \u206620 ℃\u2069 إلى \u206650 ℃\u2069.<br>أي الكأسين تحتاج زمن تسخين أطول (تمتص حرارة أكثر)؟',
    hint: 'الحرارة والغازات · السعة الحرارية النوعية',
    options: ['الماء', 'زيت الطعام', 'الزمن نفسه'],
    answer: 0,
  },
  conclusion: {
    crops: [{ page: 9, rect: [62, 308, 362, 352] }, { page: 9, rect: [62, 413, 362, 540] }],
    quote: 'تبيّن التجربة أن: لكتلتين متساويتين من الماء وزيت الطعام، عند الارتفاع نفسه في درجة الحرارة، يمتص الماء حرارة أكثر مما يمتص الزيت. … وتبيّن تجارب كثيرة أن: المواد المختلفة، عند تساوي الكتلة والارتفاع في درجة الحرارة، تمتص عموماً كميات مختلفة من الحرارة. … ونسمّي نسبة كمية الحرارة التي تمتصها كتلة من مادة ما عند ارتفاع درجة حرارتها، إلى جداء كتلتها في مقدار ارتفاع درجة حرارتها: السعة الحرارية النوعية لهذه المادة.',
    formula: '<i>c</i> = <i>Q</i> / (<i>m</i>Δ<i>t</i>)　　<i>Q</i> = <i>cm</i>Δ<i>t</i>',
    why: 'المسخّنان متماثلان، فتمتص الكأسان في الزمن نفسه كمية الحرارة نفسها، لذا يدل طول زمن التسخين على مقدار الحرارة الممتصة (طريقة التحويل). وفي التجربة نثبّت الكتلة والارتفاع في درجة الحرارة، ونغيّر نوع المادة فقط (طريقة ضبط المتغيرات). يحتاج الماء ليرتفع \u206630 ℃\u2069 زمناً يقارب ضعفي زمن زيت الطعام، والحرارة التي يمتصها تقارب الضعفين أيضاً؛ فالسعة الحرارية النوعية للماء نحو ضعفي سعة زيت الطعام. وبالعكس: إذا امتصّا الكمية نفسها من الحرارة، ترتفع درجة حرارة الماء أقل.',
    src: 'الحرارة والغازات · السعة الحرارية النوعية',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const cups = LIQ.map((L, i) => {
      const x = i ? 0.075 : -0.075;
      const bk = beaker({ r: 0.035, h: 0.09, level: 0.06, color: L.color, opacity: i ? 0.75 : 0.5 });
      bk.position.set(x, 0, 0);
      group.add(bk);
      const th = thermometer({ min: 0, max: 100, length: 0.18 });
      th.position.set(x - 0.006, 0.012, 0.005);
      group.add(th);
      // 电加热器：一根弯成螺旋的金属管 + 木柄 + 电线插头
      const heater = new THREE.Group();
      const pts = [];
      for (let k = 0; k <= 80; k++) { const a = (k / 80) * Math.PI * 4; pts.push(new THREE.Vector3(Math.cos(a) * 0.018, 0.012 + (k / 80) * 0.004, Math.sin(a) * 0.018)); }
      pts.push(new THREE.Vector3(0.02, 0.05, 0), new THREE.Vector3(0.03, 0.1, 0), new THREE.Vector3(0.045, 0.105, 0));
      const coilMat = paint(0x7d8593, { unique: true });
      const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.0025, 6, false), coilMat);
      const handle = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.007, 0.03, 12), paint(0xc8955a)), 0.001);
      handle.rotation.z = Math.PI / 2; handle.position.set(0.06, 0.106, 0);
      heater.add(coil, handle);
      // 通电后电热丝发红发光，周围的液体受热上升（看得见的“热流”）
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xff5a2a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.set(0.06, 0.03, 1); glow.position.y = 0.014; heater.add(glow);
      const shimmer = new Particles({ max: 60, sprite: true, color: i ? 0xffd36a : 0xffffff });
      shimmer.mesh.position.set(x, 0, 0); group.add(shimmer.mesh);
      heater.position.set(x, 0, 0);
      group.add(heater);
      const plug = inked(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.014), paint(0xf0f0f0)), { width: 1 });
      plug.position.set(x + 0.06, 0.006, 0.07);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 10, 8), new THREE.MeshBasicMaterial({ color: 0x553333 }));
      lamp.position.set(x + 0.06, 0.014, 0.07);
      const cord = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(x + 0.075, 0.106, 0), new THREE.Vector3(x + 0.1, 0.06, 0.03), new THREE.Vector3(x + 0.07, 0.008, 0.07)]), 20, 0.0012, 5, false), paint(0x2b2f3a));
      group.add(plug, lamp, cord);
      tag(`${L.name} 200 g`, 'pill').loc(group, x, 0.005, 0.05);
      return { L, bk, th, coilMat, plug, lamp, glow, shimmer, T: T0, on: false, t: 0, done: null, x, bubbles: 0, pts: [] };
    });
    const S = { rows: [], seen: new Set() };
    let W = null;
    const status = (m) => W?.status(m);
    const toggle = (c) => {
      if (c.done != null && !c.on) return status(`انتهى قياس ${c.L.name} (التسخين \u2066${c.done.toFixed(0)} s\u2069). انقر «ابدأ من جديد» لتعيد التجربة.`);
      if (c.stop && !c.on) return status(`اقرأ أولاً ما يشير إليه ميزان الحرارة في ${c.L.name} لحظة قطع التيار (اختر قيمة في الأسفل).`);
      c.on = !c.on;
      if (c.on) status(`شُغّل مسخّن ${c.L.name}، وبدأ التوقيت. راقب ميزان الحرارة، وعندما يصل إلى \u2066${TGT} ℃\u2069 اقطع التيار.`);
      else askStop(c);
    };
    let askStop = () => {};
    const pointer = draggable(group, [], { tip: tag('', 'pill'), taps: [
      ...cups.map((c) => ({ obj: c.plug, hint: () => (c.on ? 'انقر: اقطع التيار (أوقف التوقيت)' : 'انقر: شغّل المسخّن'), onTap: () => toggle(c) })),
      ...cups.map((c) => ({ obj: c.th, hint: 'انقر: اقترب من ميزان الحرارة', onTap: () => look([c.x - 0.006, 0.012 + c.th.yOf(c.T), 0.005], [0, 0.1, 1], 0.12, () => back()) })),
    ] });

    return {
      group,
      size: { w: 0.3, d: 0.16, h: 0.2 },
      view: { elev: 14, azim: 0, lookY: 0.45, margin: 1.1 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 'a', label: 'زمن تسخين الماء', unit: 's' }, { key: 'b', label: 'زمن تسخين الزيت', unit: 's' }, { key: 'ta', label: 'حرارة الماء', unit: '℃', secret: true }, { key: 'tb', label: 'حرارة الزيت', unit: '℃', secret: true }]);
        const tb = table(['المادة', 'الكتلة \u2066m/g\u2069', 'درجة الحرارة الابتدائية \u2066/℃\u2069', 'درجة الحرارة النهائية \u2066/℃\u2069', 'زمن التسخين \u2066/s\u2069']);
        const choices = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        choices.el.hidden = true;
        // 每杯断电时把“加热时间、温度”拍成快照排队等学生读数；两杯的问题互不覆盖，重新开始会全部作废
        const queue = [];
        const ask = () => {
          const c = queue[0];
          if (!c) { choices.el.hidden = true; return; }
          const { T, t } = c.stop;
          const opts = [...new Set([T, T + 3, T - 3])].sort(() => Math.random() - 0.5);
          choices.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${c.L.name} ${opts[j]} ℃`; b.onclick = () => {
            if (c.stop?.T !== T || queue[0] !== c) return;
            if (opts[j] !== T) return status(`انظر مرة أخرى إلى ميزان الحرارة في ${c.L.name} (كل قسم صغير \u20661 ℃\u2069). انقر على الميزان لتقترب.`);
            queue.shift(); c.stop = null;
            if (Math.abs(T - TGT) > 2) { c.t = 0; c.T = T0; c.done = null; status(`كانت حرارة ${c.L.name} لحظة قطع التيار \u2066${T} ℃\u2069، والمطلوب قطع التيار عند \u2066${TGT} ℃\u2069 (يجب أن يتساوى الارتفاع في درجة الحرارة لتصح المقارنة). بردت هذه الكأس، فسخّنها من جديد.`); return ask(); }
            c.done = t;
            S.chart.series[cups.indexOf(c)].points = c.pts.filter((q) => q[0] <= t).concat([[t, T]]); S.chart.x.max = Math.max(300, Math.ceil(Math.max(...cups.map((x) => x.done || 0)) / 50) * 50); S.chart.draw();
            tb.add([c.L.name, String(M * 1000), String(T0), String(T), t.toFixed(0)]);
            out.reveal(c === cups[0] ? 'ta' : 'tb');
            const other = cups.find((x) => x !== c);
            const [w, o] = cups.map((x) => x.done);
            if (w > 0 && o > 0 && Number.isFinite(w / o)) { W.goal.done('both'); status(`استغرق الماء \u2066${w.toFixed(0)} s\u2069، وزيت الطعام \u2066${o.toFixed(0)} s\u2069. عند الارتفاع نفسه في درجة الحرارة، زمن الماء نحو \u2066${(w / o).toFixed(1)}\u2069 ضعفاً من زمن الزيت؛ <b>فالماء يمتص حرارة أكثر</b>.`); }
            else status(`${c.L.name}: احتاج إلى \u2066${t.toFixed(0)} s\u2069 ليصل إلى \u2066${T} ℃\u2069. ${other.stop ? `اقرأ الآن ميزان حرارة ${other.L.name}.` : other.on ? 'الكأس الأخرى ما زالت تُسخَّن.' : `سخّن الآن ${other.L.name} حتى ⁦${TGT} ℃⁩.`}`);
            ask();
          }; });
          choices.el.hidden = false;
        };
        askStop = (c) => {
          if (c.t < 1) { c.t = 0; c.T = T0; return status(`قُطع تيار ${c.L.name} فور تشغيله، فلم يبدأ التسخين بعد.`); }
          c.stop = { T: Math.round(c.T), t: c.t };
          queue.push(c);
          if (queue[0] === c) { ask(); status(`قُطع تيار ${c.L.name} (التسخين \u2066${c.t.toFixed(0)} s\u2069). اقرأ ميزان الحرارة: كم درجة الحرارة الآن بالـ ℃؟`); }
          else status(`قُطع تيار ${c.L.name} أيضاً. اقرأ أولاً حرارة ${queue[0].L.name}، ثم حرارة ${c.L.name}.`);
        };
        const reset = () => {
          queue.length = 0; choices.el.hidden = true; tb.clear(); W.goal.undo('both');
          cups.forEach((c, i) => { c.on = false; c.T = T0; c.t = 0; c.done = null; c.stop = null; c.pts = []; S.chart.series[i].points = []; }); S.chart.x.max = 300; S.chart.draw();
          status('البدء من جديد: بردت الكأسان كلتاهما إلى \u206620 ℃\u2069، ومُسح الجدول.');
        };
        const btns = buttons([
          { text: 'الماء: تشغيل/قطع', ghost: true, onClick: () => toggle(cups[0]) },
          { text: 'الزيت: تشغيل/قطع', ghost: true, onClick: () => toggle(cups[1]) },
          { text: 'شغّل الاثنين معاً', ghost: true, onClick: () => cups.forEach((c) => { if (!c.on && c.done == null && !c.stop) toggle(c); }) },
          { text: 'ابدأ من جديد', ghost: true, onClick: reset },
        ]);
        ui.controls.append(note(`كتلة كل من السائلين \u2066200 g\u2069، ودرجة الحرارة الابتدائية لكل منهما \u2066${T0} ℃\u2069، والمسخّنان متماثلان. <b>انقر على قابس المسخّن</b> لتشغيل التيار، وعندما تصل الحرارة إلى \u2066${TGT} ℃\u2069 انقر مرة أخرى لقطعه (سرعة اليد تختلف، فقطع التيار بين \u2066${TGT - 2}–${TGT + 2} ℃\u2069 يُعدّ وصولاً). <b>انقر على ميزان الحرارة</b> لتقترب وتقرأ. (الزمن مسرَّع \u2066${FAST}\u2069 مرة)`), btns.el, choices.el, out.el);
        // 温度—时间图像：两杯一起画，一眼看出哪杯升温快
        const ch = chart({ x: { label: 'زمن التسخين \u2066t/s\u2069', min: 0, max: 300 }, y: { label: 'درجة الحرارة \u2066/ ℃\u2069', min: 20, max: 60 }, series: [{ color: '#2f7fd8', points: [], line: true }, { color: '#d9a21c', points: [], line: true }], legend: '<span style="color:#2f7fd8">━</span> الماء　<span style="color:#d9a21c">━</span> زيت الطعام　(الخط المتقطع هو ⁦50 ℃⁩؛ ويُرسم المنحني بعد قراءة الميزان وتسجيل القيمة)', height: 150 });
        ch.extra = (g, X, Y) => { g.save(); g.setLineDash([8, 6]); g.strokeStyle = '#c0392b'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(0), Y(TGT)); g.lineTo(X(300), Y(TGT)); g.stroke(); g.restore(); };
        S.chart = ch;
        ui.data.append(tb.el, ch.el);
        ch.draw();
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['both', `سخّن الماء وزيت الطعام كليهما من ⁦${T0} ℃⁩ إلى ⁦${TGT} ℃⁩، وقارن زمني التسخين`]]) };
        ui.status('انقر «شغّل الاثنين معاً» بين الكأسين، أو انقر على قابس كل مسخّن على حدة.');
      },
      update(dt) {
        for (const [i, c] of cups.entries()) {
          if (c.on) { c.t += dt * FAST; c.T += (P * dt * FAST) / (c.L.c * M); }
          c.T = Math.min(98, c.T);
          c.th.setTemp(c.T);
          c.lamp.material.color.setHex(c.on ? 0xff3b2f : 0x553333);
          c.coilMat.color.setHex(c.on ? 0xc8442a : 0x7d8593);
          c.glow.material.opacity += ((c.on ? 0.55 : 0) - c.glow.material.opacity) * Math.min(1, dt * 4);
          if (c.on && Math.random() < dt * 25) { const a = Math.random() * Math.PI * 2, r = Math.random() * 0.018; c.shimmer.spawn({ p: new THREE.Vector3(Math.cos(a) * r, 0.016, Math.sin(a) * r), v: new THREE.Vector3(0, 0.02 + Math.random() * 0.015, 0), size: 0.008, life: 1.8, alpha: 0 }); }
          c.shimmer.update(dt, (p, d) => { p.p.addScaledVector(p.v, d); p.p.x += Math.sin(p.age * 6 + p.size * 999) * 0.0002; const k = p.age / p.life; p.alpha = Math.sin(Math.PI * k) * 0.35; return p.p.y < 0.058; });
          if (c.on && (!c.pts.length || c.t - c.pts[c.pts.length - 1][0] > 3)) c.pts.push([c.t, c.T]);     // 先记着，读完数才画出来（不然看图就知道温度了）
          W?.out.set(i ? 'b' : 'a', c.t, 0); W?.out.set(i ? 'tb' : 'ta', c.T, 1);
          if (c.on && c.T > TGT + 6 && !c.warned) { c.warned = true; status(`تجاوز ${c.L.name} درجة \u2066${TGT} ℃\u2069، فاقطع التيار فوراً.`); }
          if (!c.on) c.warned = false;
        }
      },
      debug: { cups },
    };
  },
};
