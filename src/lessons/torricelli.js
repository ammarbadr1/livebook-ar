// 图9.3-3 托里拆利实验（课本是录像演示）。长约 1 m、一端封闭的玻璃管灌满水银，堵住管口倒插在水银槽中，放开手指，
// 管内水银面下降到一定高度就不再下降：管内外水银面的高度差约 760 mm；管内水银面上方是真空。
// 可以做：倾斜玻璃管（竖直高度差不变，水银柱变长）；把管往下按 / 往上提（高度差不变）；到高山上去（大气压变小，高度差变小）；
// 管顶破一个小孔（空气进去，水银柱落回槽中）；换成水（要 10 m 多高，1 m 的管子装不下——管里一直是满的）。
// 场景按 1 m = 0.3 单位缩小；刻度尺按真实毫米标注。大气压 p = p₀·e^(−海拔/8400 m)。
import * as THREE from 'three';
import { seg, slider, buttons, goals, note, readout } from './kit/ui.js';
import { canvasTex } from './kit/props.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, inked, hull } from '../live/ink.js';

const K = 0.3, TL = 1.0;                 // 场景缩放、玻璃管长（m）
const TX = 0, TROUGH = 0.03;             // 管的位置、槽内水银面高度（场景单位）
const DIP = 0.04;                        // 管口插入水银面以下的深度（m）
const ALT = [{ label: 'قرب مستوى سطح البحر', h: 0 }, { label: 'على جبل (ارتفاع \u20661000 m\u2069)', h: 1000 }, { label: 'هضبة (ارتفاع \u20663000 m\u2069)', h: 3000 }];

export default {
  id: 'torricelli',
  fig: '',
  title: 'تجربة تورشيلي',
  stampText: 'رصد',
  predict: {
    q: 'فرق الارتفاع بين سطحي الزئبق داخل الأنبوب وخارجه نحو \u2066760 mm\u2069.<br>إذا <b>أملنا</b> الأنبوب الزجاجي، فإن فرق الارتفاع بين سطحي الزئبق داخل الأنبوب وخارجه…',
    hint: 'تجارب إضافية · الموائع',
    options: ['يزداد', 'ينقص', 'لا يتغير'],
    answer: 2,
  },
  conclusion: {
    crops: [{ page: 57, rect: [62, 578, 360, 664] }, { page: 58, rect: [160, 50, 456, 160] }],
    quote: 'في التجربة يكون فوق سطح الزئبق داخل الأنبوب الزجاجي فراغ، وفوق سطح الزئبق خارج الأنبوب هواء، لذا فالضغط الجوي هو الذي يحمل عمود الزئبق داخل الأنبوب فلا يسقط، وقيمة الضغط الجوي تساوي الضغط الناتج عن عمود الزئبق هذا. …… ويُسمّى عادة الضغط الجوي بهذه القيمة الضغط الجوي النظامي.',
    formula: '\u2066<i>p</i><sub>0</sub> = <i>ρ</i><sub>Hg</sub><i>gh</i> ≈ 13.6×10³ kg/m³ × 9.8 N/kg × 0.76 m ≈ 1.013×10⁵ Pa\u2069',
    why: 'الضغط الناتج عن عمود الزئبق يتعلق فقط بارتفاعه الشاقولي \u2066(p = ρgh)\u2069، لذا فإمالة الأنبوب، أو دفعه للأسفل أو رفعه للأعلى، أو استبداله بأنبوب أعرض، يُبقي فرق الارتفاع الشاقولي \u2066760 mm\u2069 ما دام الضغط الجوي الخارجي ثابتاً؛ وعند الإمالة يطول عمود الزئبق على امتداد الأنبوب، ويقصر الفراغ في الأنبوب. وعلى الجبال العالية يقل الضغط الجوي، فينخفض عمود الزئبق الذي يمكنه حمله. وإذا انكسر رأس الأنبوب، دخل الهواء إليه، فصار الضغط الجوي يؤثر داخله وخارجه، فيسقط عمود الزئبق حتى يتساوى مع سطح السائل في الحوض. وكثافة الماء \u20661/13.6\u2069 فقط من كثافة الزئبق، والضغط الجوي يحمل عمود ماء ارتفاعه نحو \u206610 m\u2069، لذا يلزم للتجربة بالماء أنبوب طوله أكثر من عشرة أمتار.',
    src: 'تجارب إضافية · الموائع',
  },

  create({ tag }) {
    const group = new THREE.Group();
    // 水银槽
    const trough = new THREE.Group();
    const tw = 0.12, td = 0.07;
    const tray = inked(new THREE.Mesh(new THREE.BoxGeometry(tw, 0.04, td), [paint(0xb8bec8), paint(0xb8bec8), new THREE.MeshBasicMaterial({ visible: false }), paint(0xb8bec8), paint(0xb8bec8), paint(0xb8bec8)]), { width: 1.2 });
    tray.position.y = 0.02;
    const hg = new THREE.Mesh(new THREE.BoxGeometry(tw - 0.006, TROUGH - 0.004, td - 0.006), paint(0xc3c8d0, { unique: true }));
    hg.position.y = 0.002 + (TROUGH - 0.004) / 2;
    trough.add(tray, hg);
    group.add(trough);
    // 玻璃管（可以绕管口所在的点倾斜）
    const pivot = new THREE.Group();
    pivot.position.set(TX, TROUGH - DIP * K, 0);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, TL * K, 16, 1, true), paint(0xd6ecf5, { unique: true, transparent: true, opacity: 0.35, depthWrite: false }));
    glass.position.y = (TL * K) / 2;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), glass.material);
    cap.position.y = TL * K;
    const merc = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 1, 14), paint(0xc3c8d0, { unique: true }));
    merc.geometry.translate(0, 0.5, 0);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 1, 14), paint(0x9fd3ec, { unique: true, transparent: true, opacity: 0.7 }));
    water.geometry.translate(0, 0.5, 0);
    pivot.add(glass, cap, merc, water);
    const finger = hull(new THREE.Mesh(new THREE.SphereGeometry(0.008, 14, 10), paint(0xf1c7a2)), 0.0012);
    group.add(pivot, finger);
    // 刻度尺：0 在槽内水银面，向上到 1000 mm
    const rulerTex = canvasTex(160, 1600, (c, w, h) => {
      c.fillStyle = '#f5f1e2'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#23293a'; c.fillStyle = '#23293a'; c.font = 'bold 30px sans-serif'; c.textAlign = 'left';
      for (let mm = 0; mm <= 1000; mm += 10) {
        const y = h - (mm / 1000) * (h - 20) - 10, major = mm % 100 === 0, mid = mm % 50 === 0;
        c.lineWidth = major ? 3 : 1.5;
        c.beginPath(); c.moveTo(0, y); c.lineTo(major ? 50 : mid ? 36 : 22, y); c.stroke();
        if (major) c.fillText(String(mm), 58, y + 10);
      }
      c.fillText('mm', 58, 34);
    });
    const ruler = inked(new THREE.Mesh(new THREE.BoxGeometry(0.03, TL * K + 0.006, 0.004), [paint(0xe8e2cf), paint(0xe8e2cf), paint(0xe8e2cf), paint(0xe8e2cf), new THREE.MeshBasicMaterial({ map: rulerTex }), paint(0xe8e2cf)]), { width: 1 });
    ruler.position.set(TX - 0.028, TROUGH + (TL * K) / 2, -0.004);
    group.add(ruler);
    const vTag = tag('', 'pill'), hTag = tag('', 'pill');
    const level = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineDashedMaterial({ color: 0x2a3040, dashSize: 0.005, gapSize: 0.004 }));
    group.add(level);

    // step: full（灌满、手指堵住、竖直朝上）→ inverted（倒插、手指还堵着）→ open（放开手指）
    const S = { step: 'inverted', tilt: 0, lift: 0, alt: 0, hole: false, liquid: 'hg', col: TL, seen: new Set(), readOK: false };
    let W = null, ask = () => {};
    const p = () => Math.exp(-ALT[S.alt].h / 8400);                       // 大气压 / 标准大气压
    const hTarget = () => (S.hole ? 0 : (S.liquid === 'hg' ? 0.76 : 10.3) * p());   // 能支持的竖直高度（m）
    const layout = () => {
      const th = (S.tilt * Math.PI) / 180;
      const dip = DIP - S.lift;                                         // 管口在槽内液面下的深度（m）
      pivot.position.set(TX + 0, TROUGH - dip * K, 0);
      pivot.rotation.z = -th;
      // 水银柱：沿管的长度 = (竖直高度 + 插入深度) / cosθ，最多到管顶
      const along = Math.min(TL, (S.col + dip) / Math.cos(th));
      const m = S.liquid === 'hg' ? merc : water;
      merc.visible = S.liquid === 'hg'; water.visible = S.liquid === 'water';
      m.scale.y = Math.max(0.001, along * K);
      const vert = along * Math.cos(th) - dip;                          // 管内液面比槽内液面高多少（m）
      S.vert = vert;
      const topLocal = new THREE.Vector3(0, along * K, 0).applyEuler(pivot.rotation).add(pivot.position);
      level.geometry.setFromPoints([topLocal, new THREE.Vector3(TX - 0.028, topLocal.y, 0)]);
      level.computeLineDistances();
      level.visible = S.step === 'open';
      finger.visible = S.step !== 'open';
      finger.position.copy(pivot.position).add(new THREE.Vector3(0, -0.004, 0.006));
      vTag.loc(group, TX + 0.03, TROUGH + TL * K * 0.92, 0).text(S.step === 'open' && !S.hole && along < TL - 0.002 ? 'فراغ' : '');
      hTag.loc(group, TX + 0.07, TROUGH + 0.01, 0.03).text(S.liquid === 'hg' ? 'حوض الزئبق' : 'حوض الماء');
    };
    layout();

    // 直接抓住玻璃管：左右拖让它倾斜，上下拖把它提起 / 按下（管口不离开液面）
    const tubePick = new THREE.Mesh(new THREE.BoxGeometry(0.03, TL * K, 0.03), new THREE.MeshBasicMaterial({ visible: false }));
    tubePick.position.y = (TL * K) / 2; pivot.add(tubePick);
    let g0 = null;
    const pointer = draggable(group, [{ obj: tubePick, plane: 'xy', offset: 0, hint: 'اسحب يميناً ويساراً: أمِل الأنبوب؛ وللأعلى والأسفل: ارفعه / ادفعه',
      onStart: (p) => { g0 = p ? { p: p.clone(), tilt: S.tilt, lift: S.lift } : null; S.drop?.(); },
      onDrag: (p) => {
        if (!g0) return;
        S.tilt = Math.round(clamp(g0.tilt + (p.x - g0.p.x) * 400, 0, 60));
        S.lift = Math.round(clamp(g0.lift + (p.y - g0.p.y) / K, -0.02, 0.03) * 100) / 100;
        S.sliders?.tilt.set(S.tilt); S.sliders?.lift.set(Math.round(S.lift * 100));
        if (S.step === 'open') { if (S.tilt > 20) S.seen.add('tilt'); if (Math.abs(S.lift) > 0.005) S.seen.add('lift'); }
      } }], { tip: tag('', 'pill') });

    return {
      group,
      pointer,
      size: { w: 0.24, d: 0.1, h: 0.34 },
      view: { elev: 8, azim: 0, lookY: 0.5, margin: 1.1 },
      mount(ui) {
        const tilt = slider('أمِل الأنبوب الزجاجي', { min: 0, max: 60, value: 0, fmt: (v) => (v ? `${v}°` : 'شاقولي'), onInput: (v) => { S.tilt = v; S.drop?.(); if (v > 20 && S.step === 'open') S.seen.add('tilt'); } });
        const lift = slider('ارفع الأنبوب الزجاجي / ادفعه للأسفل (دون أن تخرج فوهته من السائل)', { min: -2, max: 3, value: 0, fmt: (v) => (v === 0 ? 'الموضع الأصلي' : v > 0 ? `مرفوع \u2066${v} cm\u2069` : `مدفوع للأسفل \u2066${-v} cm\u2069`), onInput: (v) => { S.lift = v / 100; S.drop?.(); if (v && S.step === 'open') S.seen.add('lift'); } });
        const alt = seg('أين تُجرى التجربة', ALT.map((a) => a.label), (_, k) => { S.alt = k; S.drop?.(); if (k && S.step === 'open') S.seen.add('alt'); });
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        const out = readout([{ key: 'p', label: 'الضغط الجوي الخارجي', span: true }]);
        let cur = null;
        S.drop = () => { if (cur) { cur = null; choices.el.hidden = true; ui.status('تغيّرت الشروط، فأُلغي سؤال القراءة السابق. انتظر حتى يستقر السطح، ثم انقر «اقرأ فرق الارتفاع…».'); } };
        S.sliders = { tilt, lift };
        ask = () => {
          if (S.step !== 'open' || S.liquid !== 'hg' || S.hole) return ui.status('أبعد إصبعك أولاً، وانتظر حتى يستقر عمود الزئبق.');
          if (!S.stable) return ui.status('عمود الزئبق ما زال يتحرك، فانتظر حتى <b>يستقر</b> ثم اقرأ.');
          const v = Math.round((S.vert * 1000) / 10) * 10;
          const len = Math.round((S.vert + DIP - S.lift) / Math.cos((S.tilt * Math.PI) / 180) * 100) * 10;   // 沿管子量的长度（常见的错）
          const opts = [...new Set([v, S.tilt > 10 ? len : v + 50, v - 100])].slice(0, 3).sort(() => Math.random() - 0.5);
          cur = { v, opts };
          choices.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${opts[j]} mm`; });
          choices.el.hidden = false;
          ui.status('انظر إلى المسطرة: كم <b>فرق الارتفاع بين سطحي الزئبق داخل الأنبوب وخارجه</b>؟ (قِس الارتفاع الشاقولي، من سطح الزئبق في الحوض إلى الخط المتقطع عند سطح الزئبق في الأنبوب)');
        };
        const answer = (j) => {
          if (!cur) return;
          if (cur.opts[j] !== cur.v) return ui.status(S.tilt ? 'يجب قياس فرق الارتفاع <b>الشاقولي</b>، لا الطول على امتداد الأنبوب المائل. انظر إلى أين يقابل الخط المتقطع على المسطرة.' : 'انظر مرة أخرى: أي تدريجة على المسطرة يقابلها الخط المتقطع؟');
          choices.el.hidden = true;
          W.goal.done(S.tilt > 10 ? 'readTilt' : 'read');
          ui.status(`صحيح، فرق الارتفاع نحو \u2066${cur.v} mm\u2069. ${S.tilt > 10 ? 'بعد الإمالة، طال عمود الزئبق على امتداد الأنبوب، لكن ارتفاعه الشاقولي لم يتغير.' : ''}`);
          cur = null;
        };
        const steps = buttons([
          { text: 'أبعد إصبعك', onClick: () => { if (S.step === 'open') return; S.step = 'open'; ui.status('أبعد إصبعك: ينخفض سطح الزئبق في الأنبوب……'); } },
          { text: 'أعِد (املأ بالزئبق، وسدّ الفوهة، واقلبه في الحوض)', ghost: true, onClick: () => { S.step = 'inverted'; S.col = TL; S.hole = false; ui.status('مُلئ الأنبوب الزجاجي بالزئبق، وسُدّت فوهته بالإصبع، وقُلب في الحوض.'); } },
          { text: 'اقرأ فرق الارتفاع…', onClick: () => ask() },
        ]);
        const what = buttons([
          { text: 'اثقب رأس الأنبوب ثقباً صغيراً', ghost: true, onClick: () => { if (S.step !== 'open') return ui.status('أبعد إصبعك أولاً.'); S.hole = true; W.goal.done('hole'); } },
          { text: 'جرّب بالماء', ghost: true, onClick: () => { S.liquid = S.liquid === 'hg' ? 'water' : 'hg'; S.step = 'inverted'; S.col = TL; S.hole = false; what.btns[1].textContent = S.liquid === 'hg' ? 'جرّب بالماء' : 'عُد إلى الزئبق'; hg.material.color.setHex(S.liquid === 'hg' ? 0xc9ced6 : 0x9fd3ec); ui.status(S.liquid === 'hg' ? 'عدنا إلى الزئبق.' : 'مُلئ الأنبوب الزجاجي بالماء، وقُلب في حوض الماء. أبعد إصبعك وانظر.'); } },
        ]);
        ui.controls.append(steps.el, choices.el, tilt.el, lift.el, alt.el, what.el, out.el, note('صفر المسطرة يقابل سطح الزئبق في الحوض. المشهد مصغّر بمقياس، والتدريج بالميليمترات الحقيقية.'));
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['release', 'أبعد إصبعك، وانظر إلى أي ارتفاع ينخفض سطح الزئبق في الأنبوب'], ['read', 'اقرأ فرق الارتفاع بين سطحي الزئبق داخل الأنبوب وخارجه'], ['readTilt', 'أمِل الأنبوب الزجاجي، واقرأ فرق الارتفاع مرة أخرى'], ['lift', 'ارفع الأنبوب الزجاجي أو ادفعه للأسفل'], ['alt', 'أجرِ التجربة على جبل عالٍ'], ['hole', 'فكّر: ماذا يحدث إذا انثقب رأس الأنبوب ثقباً صغيراً']]) };
        ui.status('مُلئ أنبوب زجاجي طوله نحو \u20661 m\u2069 بالزئبق، وسُدّت فوهته بالإصبع، وقُلب في حوض الزئبق. انقر «أبعد إصبعك».');
      },
      update(dt) {
        if (S.step === 'open') {
          const t = hTarget(), dip = DIP - S.lift, maxCol = TL * Math.cos((S.tilt * Math.PI) / 180) - dip;
          const goal = Math.min(t, maxCol);
          S.col += (goal - S.col) * Math.min(1, dt * 3);
          S.stable = Math.abs(S.col - goal) < 0.002;
          if (Math.abs(S.col - goal) < 0.002 && W) {
            if (!S.seen.has('release') && S.liquid === 'hg' && !S.hole) { S.seen.add('release'); W.goal.done('release'); W.status('ينخفض سطح الزئبق في الأنبوب إلى ارتفاع معين ثم يتوقف. وفوق سطح الزئبق في الأنبوب <b>فراغ</b>، والضغط الجوي الخارجي هو الذي يحمل عمود الزئبق هذا. اقرأ فرق الارتفاع.'); }
            if (S.seen.has('tilt') && !S.saidTilt) { S.saidTilt = true; W.status(maxCol < t ? 'الأنبوب مائل كثيراً، والارتفاع الشاقولي لرأسه صار أقل من \u2066760 mm\u2069، فيملأ الزئبق الأنبوب كله.' : 'بعد الإمالة، طال عمود الزئبق في الأنبوب، لكن <b>فرق الارتفاع الشاقولي</b> لم يتغير. اقرأه.'); }
            if (S.seen.has('lift') && !S.saidLift) { S.saidLift = true; W.goal.done('lift'); W.status('ارفع الأنبوب أو ادفعه للأسفل: تحرّك الأنبوب، لكن الارتفاع الشاقولي من سطح الزئبق في الأنبوب إلى سطح الزئبق في الحوض لم يتغير؛ <b>ففرق الارتفاع ثابت</b> (ما تغيّر هو طول الفراغ فوق سطح الزئبق في الأنبوب فقط).'); }
            if (S.seen.has('alt') && !S.saidAlt) { S.saidAlt = true; W.goal.done('alt'); W.status(`الارتفاع \u2066${ALT[S.alt].h} m\u2069: قلّ الضغط الجوي، وفرق الارتفاع نحو \u2066${Math.round(S.vert * 1000)} mm\u2069. فكلما ازداد الارتفاع انخفض الضغط الجوي.`); }
            if (S.hole && !S.saidHole) { S.saidHole = true; W.status('انكسر رأس الأنبوب، ودخل الهواء إليه، فصار الضغط الجوي يؤثر في سطحي الزئبق داخل الأنبوب وخارجه، فيسقط عمود الزئبق حتى <b>يتساوى</b> مع سطح الزئبق في الحوض.'); }
            if (S.liquid === 'water' && !S.saidWater) { S.saidWater = true; W.status('بالماء: أبعد إصبعك، فلا ينخفض الماء أبداً، ويبقى الأنبوب ممتلئاً. فالضغط الجوي يحمل عمود ماء ارتفاعه نحو \u206610 m\u2069، والأنبوب ذو المتر الواحد قصير جداً.'); }
          }
        } else S.col = TL;
        layout();
        W?.out.set('p', `${(1.013 * p()).toFixed(2)}×10⁵ Pa${S.alt ? '(أقل منه عند سطح البحر)' : '(نحو \u20661\u2069 ضغط جوي نظامي)'}`);
      },
      debug: { S },
    };
  },
};
