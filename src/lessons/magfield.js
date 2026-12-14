// 图20.1-6 条形磁体磁场的分布 · 实验“研究磁体周围磁场的方向”。
// 甲：在磁体周围放几个小磁针，看 N 极的指向；乙：在磁体上面放一块玻璃板，撒一层铁屑，轻轻敲打玻璃板，铁屑排列起来。
// 直接操作：拖小磁针到任意位置（它会转向）；拖、转磁体（拖两端可以转）；点铁屑瓶撒铁屑；点玻璃板＝轻轻敲一下。
// 面板也能做同样的事，另外可以画出磁感线、换成蹄形磁体。磁场用“磁荷”模型（kit/magnet.js），小磁针还受一点地磁场。
import * as THREE from 'three';
import { seg, buttons, goals, note } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { barMagnet, horseshoe, compass, filings, fieldAt, fieldLines } from './kit/magnet.js';
import { paint, inked, hull } from '../live/ink.js';

const PW = 0.34, PD = 0.22, PY = 0.016;      // 玻璃板
const EARTH = [0, -40];                      // 地磁场（指向 −z，画面里的“北”朝后）

export default {
  id: 'magfield',
  fig: '',
  title: 'دراسة اتجاه الحقل المغناطيسي حول المغناطيس',
  stampText: 'رصد',
  predict: {
    q: 'نضع إبرة مغناطيسية صغيرة أمام <b>القطب N</b> لمغناطيس مستقيم مباشرة (على محور المغناطيس).<br>القطب N للإبرة يتجه…',
    hint: 'المغناطيسية · الحقل المغناطيسي وخطوطه',
    options: ['نحو المغناطيس (باتجاه القطب N)', 'مبتعداً عن المغناطيس (على امتداد المحور نحو الخارج)', 'عمودياً على المغناطيس'],
    answer: 1,
  },
  conclusion: {
    crops: [{ page: 154, rect: [160, 580, 460, 662] }, { page: 155, rect: [62, 408, 362, 580] }],
    quote: 'في الفيزياء نعدّ اتجاه الحقل المغناطيسي في نقطة هو الاتجاه الذي يشير إليه القطب الشمالي لإبرة مغناطيسية صغيرة موضوعة فيها عندما تستقر. … تنتظم الإبر المغناطيسية (أو برادة الحديد بعد تمغنطها) بفعل الحقل المغناطيسي حول المغناطيس. … وعند وصف الحقل المغناطيسي بخطوط الحقل، تخرج خطوط الحقل خارج المغناطيس كلها من القطب N وتعود إلى القطب S.',
    why: 'الحقل المغناطيسي لا يُرى ولا يُلمس، لكنه يؤثر بقوة في الإبرة المغناطيسية الموضوعة فيه، لذا يمكننا «الكشف» عنه بإبرة مغناطيسية: اختلاف اتجاه الإبرة في المواضع المختلفة يدل على اختلاف اتجاه الحقل في النقاط المختلفة. وبرادة الحديد بعد تمغنطها تصبح كإبر مغناطيسية صغيرة كثيرة، فإذا نقرنا على اللوح الزجاجي دارت البرادة، وانتظمت على امتداد الحقل في خطوط منحنية؛ وتكون البرادة أكثف ما يمكن قرب القطبين، وهذا يدل على أن الحقل هناك أقوى ما يمكن. وخطوط الحقل المغناطيسي خطوط نرسمها لوصف الحقل، وليست موجودة فعلاً.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag }) {
    const group = new THREE.Group();
    // 玻璃板（架在四个小木块上，比磁体高一点）
    const plate = new THREE.Mesh(new THREE.BoxGeometry(PW, 0.003, PD), paint(0xe6f1f7, { unique: true, transparent: true, opacity: 0.5, depthWrite: false }));
    plate.position.y = PY;
    group.add(plate);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const b = inked(new THREE.Mesh(new THREE.BoxGeometry(0.016, PY - 0.0015, 0.016), paint(0xd9b98a)), { width: 1 }); b.position.set(sx * (PW / 2 - 0.01), (PY - 0.0015) / 2, sz * (PD / 2 - 0.01)); group.add(b); }
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(plate.geometry), new THREE.LineBasicMaterial({ color: 0x8fb6cc }));
    edge.position.copy(plate.position); group.add(edge);
    // 磁体（在玻璃板下面）
    const mags = { bar: barMagnet({ L: 0.1, w: 0.022, h: 0.012 }), shoe: horseshoe({ L: 0.08, gap: 0.04 }) };
    for (const m of Object.values(mags)) { m.position.y = 0.001; group.add(m); }
    let M = mags.bar; mags.shoe.visible = false;
    const plateRaycast = plate.raycast;
    plate.raycast = function (ray, hits) {
      if (ray.intersectObject(M, true).length) return;
      plateRaycast.call(this, ray, hits);
    };
    // 小磁针（在玻璃板上面）
    const ring = [];
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8; ring.push([Math.cos(a) * 0.085, Math.sin(a) * 0.06]); }
    const cps = ring.map(([x, z]) => { const c = compass({ r: 0.0105 }); c.position.set(x, PY + 0.0015, z); group.add(c); return c; });
    // 铁屑瓶
    const shaker = new THREE.Group();
    const jar = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.04, 18), paint(0x9aa3b2)), 0.001);
    jar.position.y = 0.02;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.006, 18), paint(0x5b6272)); cap.position.y = 0.043;
    shaker.add(jar, cap);
    shaker.position.set(PW / 2 + 0.04, 0, 0.06);
    group.add(shaker);
    tag('برادة الحديد', 'pill').loc(group, shaker.position.x, 0.005, shaker.position.z + 0.025);
    const fl = filings({ w: PW - 0.01, d: PD - 0.01, n: 2600, y: PY + 0.0018 });
    group.add(fl.mesh);
    let lines = null;
    const S = { lines: false, shaken: false, tapped: 0, seen: new Set(), shakeT: 0, tapT: 0, moved: false };
    let W = null;

    const poles = () => M.poles();
    const inside = (x, z) => M.inside(x, z, 0.003);
    const redrawLines = () => { if (lines) { group.remove(lines); lines = null; } if (S.lines) { lines = fieldLines(poles(), { n: 16, bounds: [-PW / 2, PW / 2, -PD / 2, PD / 2], y: PY + 0.003, inside }); group.add(lines); } };
    const sprinkle = () => { fl.sprinkle(2600); S.shaken = true; S.shakeT = 1; S.tapped = 0; W?.status('نُثرت طبقة من برادة الحديد، وهي مبعثرة بلا نظام. <b>انقر على اللوح الزجاجي</b> (انقر عليه بلطف)، وانظر ماذا يحدث.'); };
    const tap = () => {
      if (!S.shaken) return W?.status('لا توجد برادة حديد على اللوح الزجاجي بعد. انقر أولاً على قارورة البرادة، لتنثر طبقة منها.');
      fl.tap(poles(), inside); S.tapped++; S.tapT = 1;
      if (S.tapped >= 2) { W?.goal.done('filings'); W?.status('تتمغنط برادة الحديد، فتصبح كل ذرة منها «إبرة مغناطيسية» صغيرة، فإذا نقرنا عليها دارت، وانتظمت على امتداد الحقل في خطوط منحنية من قطب إلى آخر. وتكون أكثف ما يمكن قرب القطبين؛ فالحقل هناك أقوى ما يمكن.'); }
      else W?.status('نقرت مرة: تحركت البرادة قليلاً. انقر بضع مرات أخرى.');
    };
    const changed = () => { S.moved = true; S.dropQ?.(); if (S.lines) redrawLines(); if (S.shaken) { fl.sprinkle(fl.shown); S.tapped = 0; } };

    // ---- 直接操作 ----
    const drags = cps.map((c) => ({ obj: c, plane: 'xz', offset: PY, keepOffset: true, hint: 'اسحبها إلى موضع آخر', onStart: () => S.dropQ?.(), onDrag: (p) => { c.position.set(clamp(p.x, -PW / 2 + 0.012, PW / 2 - 0.012), PY + 0.0015, clamp(p.z, -PD / 2 + 0.012, PD / 2 - 0.012)); S.cpMoved = true; }, onEnd: (moved) => { if (moved) S.later = { c, t: 1.3 }; } }));
    // 这枚小磁针的 N 极（=这一点的磁场方向）是：背离磁体、指向磁体，还是和磁体平行？按真实的磁场方向判
    const kindAt = (c) => {
      const P = poles(), n = P.filter((q) => q.q > 0), sp = P.filter((q) => q.q < 0);
      const avg = (a) => new THREE.Vector2(a.reduce((t, q) => t + q.x, 0) / a.length, a.reduce((t, q) => t + q.z, 0) / a.length);
      const N = avg(n), Sp = avg(sp), ctr = N.clone().add(Sp).multiplyScalar(0.5);
      const [bx, bz] = fieldAt(P, c.position.x, c.position.z);
      const f = new THREE.Vector2(bx, bz).normalize(), r = new THREE.Vector2(c.position.x, c.position.z).sub(ctr).normalize();
      const d = f.dot(r);
      return d > 0.62 ? 'out' : d < -0.62 ? 'in' : Math.abs(d) < 0.3 ? 'par' : null;
    };
    let grab = null;
    for (const m of Object.values(mags)) drags.push({ obj: m, plane: 'xz', offset: 0.006, keepOffset: true, hint: 'اسحب من الوسط: تحريك؛ اسحب من طرف: تدوير',
      onDrag: (p) => {
        if (!grab) return;
        if (grab.rot) { const c = M.position; M.rotation.y = -Math.atan2(p.z - c.z, p.x - c.x) + (grab.end || 0); }
        else M.position.set(clamp(p.x, -0.1, 0.1), 0.001, clamp(p.z, -0.06, 0.06));
        changed();
      } });
    const pointer = draggable(group, drags, { tip: tag('', 'pill'), taps: [{ obj: shaker, hint: 'انقر: انثر برادة الحديد على اللوح الزجاجي', onTap: sprinkle }, { obj: plate, hint: () => (S.shaken ? 'انقر: انقر بلطف على اللوح الزجاجي' : 'اللوح الزجاجي (انثر البرادة أولاً)'), onTap: tap }] });
    // 拖磁体时：抓中间是移动，抓一端是转动（记住抓的是哪一端，转动时那一端跟着鼠标）
    for (const d of drags.slice(cps.length)) d.onStart = (p) => {
      if (!p) return; const l = M.worldToLocal(group.localToWorld(p.clone()));
      grab = { rot: Math.abs(l.x) > 0.028, end: l.x < 0 ? Math.PI : 0 };
    };

    return {
      group,
      size: { w: 0.42, d: 0.24, h: 0.06 },
      view: { elev: 62, azim: 0, lookY: 0.2, margin: 1.05 },
      pointer,
      mount(ui) {
        const kind = seg('المغناطيس', ['مغناطيس مستقيم', 'مغناطيس على شكل نعل فرس'], (_, k) => { M.visible = false; M = k ? mags.shoe : mags.bar; M.visible = true; M.position.set(0, 0.001, 0); M.rotation.y = 0; changed(); if (k) W.goal.done('shoe'); });
        const ln = seg('خطوط الحقل المغناطيسي', ['دون رسم', 'ارسمها'], (_, k) => { S.lines = !!k; redrawLines(); if (k) W.goal.done('lines'); });
        const btns = buttons([
          { text: 'انثر البرادة', ghost: true, onClick: sprinkle },
          { text: 'انقر بلطف على اللوح', ghost: true, onClick: tap },
          { text: 'أزِل البرادة', ghost: true, onClick: () => { fl.clear(); S.shaken = false; } },
          { text: 'أعِد الإبر إلى الدائرة', ghost: true, onClick: () => cps.forEach((c, k) => c.position.set(ring[k][0], PY + 0.0015, ring[k][1])) },
        ]);
        ui.controls.append(note('<b>اسحب الإبرة المغناطيسية</b> وضعها في مواضع مختلفة حول المغناطيس؛ و<b>اسحب المغناطيس</b> لتحريكه (واسحب أحد طرفيه لتدويره). <b>انقر على قارورة البرادة</b> لتنثرها، و<b>انقر على اللوح الزجاجي</b> لتنقر عليه بلطف. ويمكن تنفيذ ذلك أيضاً بأزرار اللوحة.'), kind.el, btns.el, ln.el);
        const KIND = { out: 'يبتعد عن المغناطيس (نحو الخارج)', in: 'يتجه نحو المغناطيس', par: 'يوازي المغناطيس تقريباً' };
        const cpQ = buttons(['out', 'in', 'par'].map((k) => ({ text: `القطب N ${KIND[k]}`, ghost: true, onClick: () => {
          const q = S.q; if (!q) return;
          if (k !== q.right) return ui.status('انظر مرة أخرى إلى أين يتجه الطرف <b>الأحمر</b> (القطب N) لهذه الإبرة.');
          cpQ.el.hidden = true; S.q = null; S.kinds.add(q.right);
          if (S.kinds.size >= 3 && !S.seen.has('compass')) { S.seen.add('compass'); W.goal.done('compass'); ui.status('تعرّفت الحالات الثلاث كلها: يختلف اتجاه القطب N للإبرة باختلاف موضعها؛ فقرب القطب N يبتعد عن المغناطيس، وقرب القطب S يتجه نحوه، وبجانب منتصف المغناطيس يوازيه (من الطرف N نحو الطرف S). والاتجاه الذي يشير إليه القطب N للإبرة عندما تستقر هو <b>اتجاه الحقل المغناطيسي</b> في تلك النقطة.'); }
          else ui.status(`صحيح. تعرّفت حتى الآن ${S.kinds.size} من الحالات. ${S.kinds.size < 3 ? 'اسحب الإبرة إلى موضع آخر (لم تجد بعد موضعاً يكون فيه القطب N: ' + ['out', 'in', 'par'].filter((x) => !S.kinds.has(x)).map((x) => KIND[x]).join('، ') + ').' : ''}`);
        } })));
        cpQ.el.hidden = true;
        ui.controls.prepend(cpQ.el);
        S.kinds = new Set();
        S.dropQ = () => { if (S.q) { S.q = null; cpQ.el.hidden = true; } };
        W = { askCp: (c) => {
          if (M !== mags.bar || S.seen.has('compass')) return;
          const k = kindAt(c);
          if (!k) return ui.status('اتجاه الإبرة في هذا الموضع يصعب الحكم عليه؛ ضعها في مكان آخر (مثلاً قرب أحد الطرفين، أو بجانب المغناطيس مباشرة).');
          S.q = { right: k }; cpQ.el.hidden = false;
          ui.status('انتظر حتى تستقر الإبرة. إلى أين يتجه <b>قطبها N (الأحمر)</b>؟');
        }, status: (m) => ui.status(m), goal: goals(ui, [['compass', 'انقل الإبرة إلى مواضع مختلفة، وتعرّف الاتجاهات الثلاثة للقطب N'], ['filings', 'انثر البرادة، وانقر بلطف على اللوح الزجاجي'], ['lines', 'ارسم خطوط الحقل، وقارنها بالبرادة والإبر'], ['shoe', 'استبدل به مغناطيساً على شكل نعل فرس وانظر']]) };
        ui.status('وُضعت حول المغناطيس المستقيم دائرة من الإبر المغناطيسية. الطرف الأحمر هو القطب N. <b>اسحب إبرة</b> إلى مكان آخر، وانظر إلى أين يتجه قطبها N.');
      },
      update(dt) {
        const P = poles();
        for (const c of cps) {
          const [bx, bz] = fieldAt(P, c.position.x, c.position.z);
          c.update([bx * 1, bz * 1], dt, EARTH);
        }
        if (S.later) { S.later.t -= dt; if (S.later.t <= 0) { const c = S.later.c; S.later = null; W?.askCp(c); } }
        fl.update(dt);
        // 敲击时玻璃板抖一下
        S.tapT = Math.max(0, S.tapT - dt * 5);
        plate.position.y = PY + Math.sin(S.tapT * 30) * 0.0008 * S.tapT;
        S.shakeT = Math.max(0, S.shakeT - dt * 3);
        shaker.rotation.z = Math.sin(S.shakeT * 20) * 0.4 * S.shakeT + (S.shakeT > 0 ? 1.2 : 0);
        shaker.position.y = S.shakeT > 0 ? 0.05 : 0;
      },
      debug: { S, sprinkle, tap, cps },
    };
  },
};
