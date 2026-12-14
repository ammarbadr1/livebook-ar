// 图1.4-2 测量小车运动的平均速度：斜面、小车、金属片、刻度尺、停表。
// 学生自己做：点小车释放它（停表同时开始走），听到小车撞上金属片“啪”的一声，自己按停表；读刻度尺上的路程，算平均速度。
// 直接操作：点小车释放 / 拖小车放到斜面顶端或中点；拖金属片到斜面底端或中点；点停表停止 / 清零。面板也有同样的按钮。
// 物理：小车沿斜面做加速运动 a = g(sinθ − μcosθ)。人按停表的反应时间是真实的——就是你自己的反应。
import * as THREE from 'three';
import { seg, buttons, readout, table, goals, note } from './kit/ui.js';
import { woodBlock, rulerMesh, canvasTex } from './kit/props.js';
import { draggable, clamp } from './kit/interact.js';
import { audio } from './kit/audio.js';
import { paint, inked, hull } from '../live/ink.js';

const G0 = 9.8, LEN = 0.8, TH = (4 * Math.PI) / 180, MU = 0.01;
const ACC = G0 * (Math.sin(TH) - MU * Math.cos(TH));
const SCALE = 0.5;   // 模型：1 m 斜面画成 0.5 m（刻度尺按真实厘米标）
const CAR = 0.04;    // 小车长（真实的 4 cm 画成 2 cm）
const BAD_LATE = 0.5; // 听到“啪”以后超过 0.5 s 才按停表，这次计时就算不准

function clack() {
  const a = audio(), n = Math.floor(a.sampleRate * 0.05), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
  const src = a.createBufferSource(), g = a.createGain(); g.gain.value = 0.25;
  src.buffer = buf; src.connect(g).connect(a.destination); src.start();
}

export default {
  id: 'avgspeed',
  fig: '',
  title: 'قياس السرعة الوسطية لعربة',
  stampText: 'قياس',
  predict: {
    q: 'تنزلق عربة من السكون من أعلى سطح مائل.<br>أي السرعتين الوسطيتين أكبر: في النصف الأول من المسافة أم في النصف الثاني؟',
    hint: 'الحركة والميكانيك · قياس الزمن وحساب السرعة الوسطية',
    options: ['في النصف الأول أكبر', 'في النصف الثاني أكبر', 'متساويتان'],
    answer: 1,
  },
  conclusion: {
    quote: 'في الحركة المستقيمة المتغيرة نستعمل عادة السرعة الوسطية \u2066v = s/t\u2069 لنصف سرعة الحركة تقريبياً.',
    why: 'نقيس المسافة <i>s</i> بالمسطرة والزمن <i>t</i> بساعة الإيقاف، ونحسب السرعة الوسطية من \u2066<i>v</i> = <i>s</i>/<i>t</i>\u2069. تنزلق العربة على السطح المائل بسرعة متزايدة: السرعة الوسطية في النصف الثاني \u2066<i>v</i><sub>3</sub> = (<i>s</i><sub>1</sub> − <i>s</i><sub>2</sub>)/(<i>t</i><sub>1</sub> − <i>t</i><sub>2</sub>)\u2069 أكبر من سرعة النصف الأول \u2066<i>v</i><sub>2</sub>\u2069. وللضغط على ساعة الإيقاف زمن رد فعل دائماً، لذا يختلف الزمن المقيس قليلاً في كل مرة، ويمكن تكرار القياس وأخذ المتوسط؛ وإذا كان ميل السطح صغيراً طال زمن حركة العربة فقيس بدقة أكبر. وإذا أُفلتت العربة من منتصف السطح، فالقيمة المقيسة ليست السرعة الوسطية «للنصف الثاني»؛ لأن سرعة العربة عند المنتصف تكون عندئذ صفراً.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const L = LEN * SCALE;
    const VIS = TH * 3;                      // 画面里斜度放大一些，看得清
    const topY = Math.sin(VIS) * (L + 0.04);
    const incline = new THREE.Group();
    incline.rotation.z = -VIS;
    incline.position.set(-L / 2, topY + 0.008, 0);
    group.add(incline);
    const board = woodBlock(L + 0.04, 0.008, 0.07);
    board.position.set(L / 2, -0.004, 0);
    incline.add(board);
    // 刻度尺：0 刻度在斜面顶端（小车车头开始的位置），按真实厘米标到 80 cm
    const ruler = rulerMesh({ length: L, width: 0.016, thick: 0.002, divisions: 80, every: 10, labelEvery: 10 });
    ruler.position.set(L / 2, 0.0012, 0.03);
    incline.add(ruler);
    tag('cm', 'pill').loc(incline, L + 0.012, 0.004, 0.03);
    const block = woodBlock(0.04, topY, 0.07, { color: 0xc99a64 });
    block.position.set(-L / 2 + 0.01, topY / 2, 0);
    group.add(block);
    const plate = inked(new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.03, 0.06), paint(0xb0b7c3)));
    incline.add(plate);
    const cart = new THREE.Group();
    const cb = inked(new THREE.Mesh(new THREE.BoxGeometry(CAR * SCALE * 2, 0.012, 0.03), paint(0x2f7fd8)));
    cb.position.set(-CAR * SCALE, 0.012, 0);      // 车头在 cart 的原点
    cart.add(cb);
    for (const [x, z] of [[-0.033, 0.016], [-0.007, 0.016], [-0.033, -0.016], [-0.007, -0.016]]) {
      const w = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.004, 14), paint(0x23262e)), 0.001);
      w.rotation.x = Math.PI / 2; w.position.set(x, 0.005, z);
      cart.add(w);
    }
    incline.add(cart);
    // 停表（立在桌上）：表盘 + 数字，点它停止
    const watch = new THREE.Group();
    const wb = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 32), paint(0xe9edf2)), 0.0012);
    wb.rotation.x = Math.PI / 2;
    const face = canvasTex(256, 256, () => {});
    const disp = new THREE.Mesh(new THREE.CircleGeometry(0.026, 32), new THREE.MeshBasicMaterial({ map: face }));
    disp.position.z = 0.0055;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.01, 12), paint(0x5b6272)); crown.position.y = 0.035;
    watch.add(wb, disp, crown);
    watch.position.set(0.02, 0.035, 0.085);
    group.add(watch);
    let shownT = null;
    const drawWatch = (t, run) => {
      const key = `${t.toFixed(1)}${run}`; if (key === shownT) return; shownT = key;
      const g = face.image.getContext('2d');
      g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, 256, 256);
      g.strokeStyle = '#1d2433'; g.lineWidth = 4;
      for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; const r0 = i % 5 ? 112 : 100; g.beginPath(); g.moveTo(128 + Math.sin(a) * r0, 128 - Math.cos(a) * r0); g.lineTo(128 + Math.sin(a) * 122, 128 - Math.cos(a) * 122); g.stroke(); }
      const a = ((t % 30) / 30) * Math.PI * 2;             // 秒针 30 s 一圈
      g.strokeStyle = '#d23b2b'; g.lineWidth = 5; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100); g.stroke();
      g.fillStyle = '#1d2433'; g.font = 'bold 44px Menlo, monospace'; g.textAlign = 'center'; g.fillText(t.toFixed(1), 128, 190);
      g.font = '22px sans-serif'; g.fillText(run ? 'التوقيت جارٍ…' : 's', 128, 222);
      face.needsUpdate = true;
    };
    drawWatch(0, false);
    tag('ساعة الإيقاف (انقر عليها)', 'pill').loc(group, 0.02, 0.0, 0.11);

    const S = { plate: 'end', start: 0, s: 0, v: 0, t: 0, moving: false, timing: false, watch: 0, data: {}, hit: false, rows: [], n: 0, last: '' };
    // 停表旁的小卡片：这一次（第几次）测得的路程、时间、平均速度；不采用的写明原因
    const card = tag('', 'pill');
    const showCard = () => card.loc(group, 0.02, 0.16, 0.085).text(S.last).show(!!S.last && !S.moving && !S.timing);
    let G = null;
    const plateS = () => (S.plate === 'end' ? LEN : LEN / 2);
    const layout = () => {
      plate.position.set(plateS() * SCALE + 0.002, 0.015, 0);
      cart.position.set(S.s * SCALE, 0, 0);
      drawWatch(S.watch, S.timing);
    };
    layout();
    const status = (m) => G?.ui.status(m);
    const release = () => {
      if (S.moving || S.timing) return;
      S.s = S.start; S.v = 0; S.t = 0; S.watch = 0; S.moving = true; S.timing = true; S.hit = false; G?.ask?.hide();
      status('انزلقت العربة، وبدأت ساعة الإيقاف… عندما تسمع «طق» (اصطدام العربة بالصفيحة المعدنية) <b>انقر على ساعة الإيقاف</b>.');
    };
    const stopWatch = () => {
      if (!S.timing) { if (!S.moving) { S.watch = 0; S.s = S.start; layout(); status('صُفّرت ساعة الإيقاف، وأُعيدت العربة إلى مكانها.'); } return; }
      S.timing = false;
      if (!S.hit) {
        S.n++; S.last = `المرة ${S.n}: مرفوضة (ضغطت الساعة قبل أن تصل العربة إلى الصفيحة المعدنية)`;
        G?.tb.add([`المرة ${S.n} · مرفوضة: ضغطت الساعة قبل أن تصل العربة إلى الصفيحة المعدنية`, '—', S.watch.toFixed(1), '—']);
        status(`ضغطت ساعة الإيقاف قبل أن تصل العربة إلى الصفيحة المعدنية (\u2066${S.watch.toFixed(1)} s\u2069)، فهذه المرة <b>مرفوضة</b>: الزمن المقيس ليس زمن قطع هذه المسافة. انتظر حتى تتوقف العربة، وانقر على الساعة لتصفيرها ثم أعِد.`); return;
      }
      const late = S.watch - S.hitT;
      G?.record({ s: plateS() - S.start, t: +S.watch.toFixed(1), late });
    };
    const pointer = draggable(incline, [
      { obj: cb, plane: 'xy', offset: 0, hint: () => (S.moving ? '' : 'انقر: أطلِق العربة؛ اسحب يميناً ويساراً: ضعها في الأعلى أو في المنتصف'), keepOffset: false,
        onStart: (p) => { S.dragFrom = p?.x; S.dragged = false; },
        onDrag: (p) => { if (S.moving || S.timing) return; S.dragged = true; const x = clamp(p.x / SCALE, 0, LEN * 0.6); S.start = x > LEN / 4 ? LEN / 2 : 0; S.s = S.start; layout(); },
        onEnd: (moved) => { if (!moved || !S.dragged) release(); else status(S.start ? 'وُضعت العربة في <b>منتصف</b> السطح المائل (مقدمتها مقابل 40 سم).' : 'وُضعت العربة في <b>أعلى</b> السطح المائل (مقدمتها مقابل الصفر).'); } },
      { obj: plate, plane: 'xy', offset: 0, hint: 'اسحب يميناً ويساراً: ضعها في أسفل السطح المائل أو في منتصفه', onDrag: (p) => { if (S.moving) return; S.plate = p.x / SCALE < LEN * 0.75 ? 'mid' : 'end'; layout(); } },
    ], { tip: tag('', 'pill'), taps: [{ obj: ruler, hint: 'انقر: اقترب من المسطرة', onTap: () => { const x = plateS() * SCALE; const w = incline.localToWorld(new THREE.Vector3(x, 0, 0.03)); const l = group.worldToLocal(w); look([l.x - 0.03, l.y, l.z], [0, 0.6, 0.8], 0.16, () => back()); } }] });
    const watchPick = { down: (ray) => { if (ray.intersectObject(watch, true).length) { stopWatch(); return true; } return pointer.down(ray); }, move: (r) => pointer.move(r), up: (r) => pointer.up(r), items: pointer.items };

    return {
      group,
      size: { w: 0.56, d: 0.14, h: 0.12 },
      view: { elev: 14, azim: -6, lookY: 0.4, margin: 1.02 },
      pointer: watchPick,
      debug: { S },
      mount(ui) {
        const out = readout([{ key: 's', label: 'المسافة (المسطرة)', unit: 'm' }, { key: 't', label: 'الزمن (ساعة الإيقاف)', unit: 's' }, { key: 'v', label: 'السرعة الوسطية \u2066<i>v</i> = <i>s</i>/<i>t</i>\u2069', unit: 'm/s', span: true }]);
        const pl = seg('موضع الصفيحة المعدنية', ['أسفل السطح المائل (لقياس المسافة كلها \u2066s₁\u2069)', 'منتصف السطح المائل (لقياس النصف الأول \u2066s₂\u2069)'], (_, k) => { S.plate = k ? 'mid' : 'end'; layout(); });
        const st = seg('من أين تُطلَق العربة', ['أعلى السطح المائل', 'منتصف السطح المائل'], (_, k) => { S.start = k ? LEN / 2 : 0; S.s = S.start; layout(); });
        const btn = buttons([{ text: '▶ أطلِق العربة (تبدأ ساعة الإيقاف)', onClick: release }, { text: '⏱ اضغط ساعة الإيقاف', onClick: stopWatch }]);
        const tb = table(['', 'المسافة \u2066s/m\u2069', 'الزمن \u2066t/s\u2069', 'السرعة الوسطية \u2066v/(m·s⁻¹)\u2069'], { note: 'الزمن تقيسه أنت بالضغط على ساعة الإيقاف؛ كرّر عدة مرات، وستختلف القيمة قليلاً في كل مرة.' });
        const ask = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        ask.el.hidden = true;
        const q = (text, right, wrongs, fmt, hint, ok) => {
          const opts = [...new Set([right, ...wrongs].map((x) => +x.toFixed(2)))].sort(() => Math.random() - 0.5);
          ask.btns.forEach((b, j) => { b.hidden = j >= opts.length; if (b.hidden) return; b.textContent = fmt(opts[j]); b.onclick = () => { if (opts[j] !== +right.toFixed(2)) return ui.status(hint); ask.el.hidden = true; ok(); }; });
          ask.el.hidden = false; ui.status(text);
        };
        G = {
          out, tb, ui, ask: { hide: () => (ask.el.hidden = true) },
          goal: goals(ui, [['full', 'قِس السرعة الوسطية في المسافة كلها \u2066v₁\u2069'], ['half', 'قِس السرعة الوسطية في النصف الأول \u2066v₂\u2069'], ['v3', 'احسب السرعة الوسطية في النصف الثاني \u2066v₃\u2069'], ['mid', 'جرّب إطلاق العربة من منتصف السطح المائل']]),
          record: ({ s, t, late }) => {
            const name = S.start > 0 ? 'الإطلاق من المنتصف' : S.plate === 'end' ? 'المسافة كلها' : 'النصف الأول';
            const startCm = S.start * 100, endCm = plateS() * 100;
            // 先读路程：车头从哪个刻度出发、到金属片是哪个刻度
            q(`ساعة الإيقاف: \u2066${t.toFixed(1)} s\u2069 (تأخّر رد فعلك نحو \u2066${late.toFixed(2)} s\u2069). انظر إلى المسطرة: انطلقت مقدمة العربة من ${startCm.toFixed(0)} سم، فعند أي تدريجة الصفيحة المعدنية؟ <b>المسافة \u2066s = ?\u2069</b>`, s, [endCm / 100, s + CAR], (x) => `${x.toFixed(2)} m`,
              `المسافة هي ما قطعته مقدمة العربة من الانطلاق حتى الاصطدام بالصفيحة: تدريجة الصفيحة ناقص تدريجة مقدمة العربة عند الانطلاق.`, () => {
                out.set('s', s, 2); out.set('t', t, 1);
                const v = s / t;
                q(`\u2066s = ${s.toFixed(2)} m\u2069، \u2066t = ${t.toFixed(1)} s\u2069. <b>السرعة الوسطية \u2066v = ?\u2069</b>`, v, [t / s, s * t], (x) => `${x.toFixed(2)} m/s`, '\u2066v = s ÷ t\u2069 (المسافة مقسومة على الزمن).', () => {
                  out.set('v', v, 2);
                  // 停表按晚了很多：照样记下（这是真实的数据），但标出来，后面不能拿它证明规律
                  const bad = late > BAD_LATE;
                  S.n++;
                  tb.add([`المرة ${S.n} · ${name}` + (bad ? `(مرفوضة: تأخّر الضغط على الساعة نحو \u2066${late.toFixed(1)} s\u2069، فالزمن أكبر من الحقيقة)` : ''), s.toFixed(2), t.toFixed(1), bad ? '—' : v.toFixed(2)]);
                  S.last = bad ? `المرة ${S.n} ${name}: مرفوضة (تأخّر الضغط على الساعة نحو \u2066${late.toFixed(1)} s\u2069)` : `المرة ${S.n} ${name}　\u2066s ${s.toFixed(2)} m\u2069　\u2066t ${t.toFixed(1)} s\u2069　\u2066v ${v.toFixed(2)} m/s\u2069`;
                  if (bad) { ui.status(`المرة ${S.n}: ضغطت ساعة الإيقاف بعد نحو \u2066${late.toFixed(1)} s\u2069 من سماع «طق»، فالزمن المقيس أطول كثيراً من الزمن الفعلي لحركة العربة، و<b>هذه القياسات مرفوضة</b>. أعِد قياس ${name}، واضغط الساعة فور سماع صوت الاصطدام.`); return; }
                  const warn = '';
                  if (S.start > 0) {
                    const v3 = S.data.v3;
                    G.goal.done('mid');
                    ui.status(`الإطلاق من السكون من المنتصف: \u2066${v.toFixed(2)} m/s\u2069. ${v3 != null ? `سرعة النصف الثاني التي حسبتها ⁦v₃ = ${v3.toFixed(2)} m/s⁩. ${v < v3 ? 'أصغر من v₃: ' : 'ليست أصغر من v₃، وقد يكون هذا من خطأ التوقيت؛ '}العربة تبدأ من المنتصف من <b>السكون</b>، أما في الحركة على المسافة كلها فتكون لها سرعة عند مرورها بالمنتصف، لذا لا تصلح هذه الطريقة لقياس السرعة الوسطية في النصف الثاني.` : 'احسب أولاً v₃ للنصف الثاني، ثم قارن.'}${warn}`);
                  }
                  else if (S.plate === 'end') { S.data.full = { s, t, bad }; S.data.v3 = null; G.goal.done('full'); ui.status(`المسافة كلها \u2066v₁ = ${v.toFixed(2)} m/s\u2069. الآن <b>اسحب الصفيحة المعدنية إلى المنتصف</b>، وقِس النصف الأول. ${warn}`); }
                  else { S.data.half = { s, t, bad }; S.data.v3 = null; G.goal.done('half'); ui.status(`النصف الأول \u2066v₂ = ${v.toFixed(2)} m/s\u2069. ${S.data.full ? 'يمكنك الآن حساب النصف الثاني.' : 'قِس الآن المسافة كلها.'}${warn}`); }
                });
              });
          },
        };
        const calc = buttons([{ text: 'احسب السرعة الوسطية في النصف الثاني \u2066v₃\u2069…', ghost: true, onClick: () => {
          const a = S.data.full, b = S.data.half;
          if (!a || !b) return ui.status('قِس أولاً المسافة كلها والنصف الأول كلاً على حدة.');
          const v3 = (a.s - b.s) / (a.t - b.t);
          if (!(a.t > b.t)) return ui.status('يجب أن يكون زمن المسافة كلها أطول من زمن النصف الأول؛ أعِد القياس.');
          q(`النصف الثاني: \u2066s₃ = s₁ − s₂\u2069، \u2066t₃ = t₁ − t₂\u2069. <b>\u2066v₃ = ?\u2069</b>`, v3, [a.s / a.t, (a.s - b.s) / a.t], (x) => `${x.toFixed(2)} m/s`, 'مسافة النصف الثاني \u2066s₁ − s₂\u2069، وزمنه \u2066t₁ − t₂\u2069.', () => {
            const v2 = b.s / b.t;
            tb.add(['النصف الثاني (محسوب)', (a.s - b.s).toFixed(2), (a.t - b.t).toFixed(1), v3.toFixed(2)]);
            S.data.v3 = v3;
            // 比较交给学生：按他自己的数据说话
            const right = v3 > v2 ? 0 : 1;
            q(`\u2066v₂\u2069 (النصف الأول) = \u2066${v2.toFixed(2)} m/s\u2069، و\u2066v₃\u2069 (النصف الثاني) = \u2066${v3.toFixed(2)} m/s\u2069. حسب بياناتك…`, right, [1 - right, 2], (x) => ['النصف الثاني أسرع من الأول', 'النصف الثاني ليس أسرع من الأول', 'لا يمكن المقارنة'][x], 'انظر أي العددين أكبر.', () => {
              if (a.bad || b.bad) return ui.status(`لكن ضغطك على الساعة في قياس ${a.bad ? 'المسافة كلها' : 'النصف الأول'} تأخّر كثيراً، فالزمن غير دقيق، و<b>لا تصلح هذه القياسات للاستنتاج</b>. أعِد قياس ${a.bad ? 'المسافة كلها' : 'النصف الأول'} (اضغط الساعة فور سماع «طق»)، ثم احسب v₃.`);
              if (right) return ui.status('التوقيتان ليسا بعيدين جداً عن الصحيح، لكن النتيجة أن النصف الثاني ليس أسرع من الأول؛ وربما يعود ذلك إلى اختلاف سرعة ضغطك على الساعة. كرّر القياس وخذ المتوسط، أو أعِد القياس ثم احسب.');
              G.goal.done('v3');
              ui.status(`سرعة النصف الثاني \u2066v₃ ≈ ${v3.toFixed(2)} m/s\u2069 أكبر من سرعة النصف الأول \u2066v₂ ≈ ${v2.toFixed(2)} m/s\u2069: تنزلق العربة على السطح المائل <b>بسرعة متزايدة</b>، أي أن حركتها متغيرة.`);
            });
          });
        } }]);
        ui.controls.append(note('<b>انقر على العربة</b> لتطلقها (وتبدأ ساعة الإيقاف معها)، وعندما تسمع «طق» <b>انقر على ساعة الإيقاف</b>. <b>اسحب الصفيحة المعدنية</b> لتنقلها إلى المنتصف؛ و<b>اسحب العربة</b> لتغيّر نقطة الانطلاق. ويمكنك أيضاً استعمال أزرار اللوحة.'), pl.el, st.el, btn.el, ask.el, out.el, calc.el);
        ui.data.append(tb.el);
        ui.status('الصفيحة المعدنية في أسفل السطح المائل. <b>انقر على العربة</b> لتطلقها، وعندما تسمع صوت الاصطدام <b>انقر على ساعة الإيقاف</b>.');
      },
      update(dt) {
        if (S.moving) {
          const n = 10, h = dt / n;
          for (let i = 0; i < n && S.moving; i++) {
            S.v += ACC * h; S.s += S.v * h;
            if (S.s >= plateS()) { S.s = plateS(); S.v = 0; S.moving = false; S.hit = true; S.hitT = S.watch + (i + 1) * h; clack(); }
          }
        }
        if (S.timing) S.watch += dt;
        if (S.timing && S.watch > 12) { S.timing = false; status('ساعة الإيقاف تعمل منذ مدة طويلة؛ اضغطها فور سماع صوت الاصطدام. انقر على الساعة لتصفيرها ثم أعِد.'); }
        layout(); showCard();
      },
    };
  },
};
