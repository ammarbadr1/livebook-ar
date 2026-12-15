// 图13.2-3 气体扩散实验装置 / 墨水扩散快慢与温度的关系。
//   ① 下面的瓶子装红棕色的二氧化氮（密度比空气大），上面倒扣一个装空气的瓶子，中间隔一块玻璃板。抽掉玻璃板，两种气体慢慢混合，颜色变均匀。
//      也可以把两个瓶子上下对调（二氧化氮在上）——那样即使混合了，也说明不了是分子在运动（可能是二氧化氮重、自己往下掉）。
//   ② 一杯热水、一杯冷水，各滴一滴墨水，比较扩散的快慢。
// 直接操作：拖玻璃板把它抽出来；点滴管滴墨水。面板也有。画面里的小点是“分子”的示意，实际看不见。
// 模型：每个“分子”做随机行走（布朗运动式），步长 ∝ √T；二氧化氮分子受一点重力偏移。墨水用粒子扩散，热水的扩散系数约是冷水的 3 倍（示意）。
import * as THREE from 'three';
import { seg, buttons, goals, note } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, inked, hull } from '../live/ink.js';

const BR = 0.03, BH = 0.07, N = 700;

export default {
  id: 'diffusion',
  fig: '',
  title: 'ظاهرة الانتشار',
  stampText: 'رصد',
  predict: {
    q: 'كثافة ثنائي أكسيد الآزوت أكبر من كثافة الهواء، وهو في القارورة <b>السفلى</b>. إذا أزلنا اللوح الزجاجي في الوسط، فإن القارورة العليا…',
    hint: 'تجارب إضافية · الحرارة والجزيئات',
    options: ['تبقى عديمة اللون (ثنائي أكسيد الآزوت ثقيل فلا يصعد)', 'تصبح ببطء بنية محمرة أيضاً', 'ينزل الهواء العلوي كله إلى الأسفل'],
    answer: 1,
  },
  conclusion: {
    page: 15, rect: [62, 282, 362, 346],
    quote: 'نرى في التجربة أن الغازين في القارورتين يختلطان، ويصبح لونهما في النهاية متجانساً. وتُسمّى هذه الظاهرة، أي دخول المواد المختلفة بعضها في بعض عند تلامسها، الانتشار. … ويمكن أن يحدث الانتشار بين السوائل أيضاً.',
    why: 'ثنائي أكسيد الآزوت أثقل من الهواء، ومع ذلك «يصعد» إلى القارورة العليا، وهذا يدل على أن السبب ليس الثقل، بل إن الجزيئات تتحرك حركة عشوائية دائمة، فيدخل بعضها في بعض. ووضع ثنائي أكسيد الآزوت في الأعلى غير مناسب: فقد يكون الاختلاط ناتجاً عن سقوطه هو، فلا يدل على حركة الجزيئات. وانتشار الحبر في الماء الساخن أسرع، وهذا يدل على أنه كلما ارتفعت درجة الحرارة اشتدت الحركة العشوائية للجزيئات؛ لذا تُسمّى هذه الحركة الحركة الحرارية للجزيئات. (النقاط الصغيرة في الصورة توضيحية فقط، والجزيئات الحقيقية أصغر من أن تُرى.)',
    src: 'تجارب إضافية · الحرارة والجزيئات',
  },

  create({ tag, reframe }) {
    const group = new THREE.Group();
    const S = { scene: 'gas', plate: 1, top: 'air', t: 0, seen: new Set(), inkHot: null, inkCold: null };
    let W = null;
    const status = (m) => W?.status(m);
    const glassMat = () => paint(0xd6ecf5, { unique: true, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });

    // ================= ① 气体扩散 =================
    const gasG = new THREE.Group();
    const Y0 = 0, YM = Y0 + BH, Y1 = YM + 0.004 + BH;      // 下瓶底、瓶口相接处、上瓶顶
    const b1 = new THREE.Mesh(new THREE.CylinderGeometry(BR, BR, BH, 32, 1, true), glassMat()); b1.position.y = Y0 + BH / 2;
    const b2 = new THREE.Mesh(new THREE.CylinderGeometry(BR, BR, BH, 32, 1, true), glassMat()); b2.position.y = YM + 0.004 + BH / 2;
    const bot = new THREE.Mesh(new THREE.CircleGeometry(BR, 32), glassMat()); bot.rotation.x = -Math.PI / 2; bot.position.y = Y0;
    const topC = new THREE.Mesh(new THREE.CircleGeometry(BR, 32), glassMat()); topC.rotation.x = Math.PI / 2; topC.position.y = Y1;
    const fill = [0, 1].map((k) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(BR * 0.97, BR * 0.97, BH * 0.98, 32), new THREE.MeshBasicMaterial({ color: 0xa04a20, transparent: true, opacity: 0, depthWrite: false })); m.position.y = k ? YM + 0.004 + BH / 2 : Y0 + BH / 2; gasG.add(m); return m; });
    const plate = inked(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.003, 0.09), paint(0xcfe6f0, { unique: true, transparent: true, opacity: 0.7 })), { width: 1 });
    plate.position.y = YM + 0.002;
    gasG.add(b1, b2, bot, topC, plate);
    const mol = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0011, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), N);
    mol.frustumCulled = false;     // 实例位置会变，包围球不准
    mol.raycast = () => {}; gasG.add(mol);
    const P = [];
    const resetGas = () => {
      P.length = 0;
      for (let i = 0; i < N; i++) {
        const no2 = i < N / 2;
        const inTop = S.top === 'no2' ? no2 : !no2;
        const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * BR * 0.92;
        P.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, y: inTop ? YM + 0.004 + Math.random() * BH : Y0 + Math.random() * BH, no2 });
      }
      S.plate = 1; S.t = 0;
      const c = new THREE.Color();
      P.forEach((p, i) => mol.setColorAt(i, c.setHex(p.no2 ? 0xb4501e : 0xc9d3dc)));
      mol.instanceColor.needsUpdate = true;
    };
    resetGas();
    const tTop = tag('', 'pill'), tBot = tag('', 'pill');
    group.add(gasG);

    // ================= ② 墨水 =================
    const inkG = new THREE.Group();
    const cups = [{ x: -0.05, hot: true, label: 'ماء ساخن' }, { x: 0.05, hot: false, label: 'ماء بارد' }].map((c) => {
      const g = new THREE.Group(); g.position.x = c.x;
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.028, 0.07, 32, 1, true), glassMat()); wall.position.y = 0.035;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.0285, 0.027, 0.055, 32), new THREE.MeshBasicMaterial({ color: c.hot ? 0xe9f2f6 : 0xdcecf6, transparent: true, opacity: 0.4, depthWrite: false })); water.position.y = 0.0285;
      const cloud = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0009, 5, 4), new THREE.MeshBasicMaterial({ color: 0x1e3a8a, transparent: true, opacity: 0.35, depthWrite: false }), 1500);
      cloud.count = 0; cloud.raycast = () => {}; cloud.frustumCulled = false; cloud.renderOrder = 5;     // 实例是后来才加的，包围球不准，别让它被裁掉
      const dropper = new THREE.Group();
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0015, 0.04, 10), paint(0xd6ecf5, { unique: true, transparent: true, opacity: 0.6 })); tube.position.y = 0.02;
      const bulbD = hull(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 10), paint(0x2b2f3a)), 0.001); bulbD.position.y = 0.044; bulbD.scale.y = 1.4;
      dropper.add(tube, bulbD); dropper.position.set(0, 0.075, 0);
      g.add(wall, water, cloud, dropper);
      if (c.hot) { for (let k = 0; k < 3; k++) { const st = new THREE.Mesh(new THREE.TorusGeometry(0.006, 0.0008, 6, 16, Math.PI), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })); st.position.set(-0.012 + k * 0.012, 0.085, 0); st.rotation.y = Math.PI / 2; g.add(st); } }
      inkG.add(g);
      tag(`${c.label} (${c.hot ? 80 : 10} ℃)`, 'pill').loc(inkG, c.x, 0.0, 0.04);
      return { ...c, g, cloud, dropper, pts: [], dropped: false };
    });
    group.add(inkG);

    const setScene = (k) => { if (S.scene !== k) reframe?.(); S.scene = k; gasG.visible = k === 'gas'; inkG.visible = k === 'ink'; tTop.loc(group, 0, -9, 0); tBot.loc(group, 0, -9, 0); };
    setScene('gas');
    const pullPlate = () => { if (S.plate < 1) return; S.pulling = true; status('أُزيل اللوح الزجاجي… انظر جيداً إلى اللون في القارورتين.'); };
    const drop = (c) => { if (c.dropped) return; c.dropped = true; c.pts = Array.from({ length: 1500 }, () => ({ x: (Math.random() - 0.5) * 0.003, y: 0.052 + (Math.random() - 0.5) * 0.003, z: (Math.random() - 0.5) * 0.003, vy: -0.03 })); c.t = 0; };
    const pointer = draggable(group, [
      { obj: plate, plane: 'xz', offset: YM + 0.002, keepOffset: true, hint: 'اسحب نحو الخارج: أزِل اللوح الزجاجي', onDrag: (p) => { if (S.plate < 1 && S.plate > 0) return; plate.position.x = clamp(p.x, 0, 0.12); if (plate.position.x > 0.06) { S.plate = 0; plate.visible = false; status('أُزيل اللوح الزجاجي… انظر جيداً إلى اللون في القارورتين.'); } } },
    ], { tip: tag('', 'pill'), taps: cups.map((c) => ({ obj: c.dropper, hint: 'انقر: أسقط قطرة حبر', onTap: () => { drop(c); if (cups.every((x) => x.dropped)) status('أُسقطت قطرة حبر في كل من الكأسين. قارن أيهما ينتشر فيها أسرع.'); else status(`أُسقطت قطرة حبر في ${c.label}. أسقط قطرة في الكأس الأخرى أيضاً (كلما كان ذلك أقرب إلى التزامن كان أفضل).`); } })) });

    const m4 = new THREE.Matrix4();
    return {
      group,
      size: { w: 0.2, d: 0.1, h: 0.18 },
      view: { elev: 10, azim: 0, lookY: 0.5, margin: 1.15 },
      pointer,
      mount(ui) {
        const sc = seg('ماذا تفعل', ['① انتشار الغازات', '② الحبر في الماء الساخن والبارد'], (_, k) => { setScene(k ? 'ink' : 'gas'); order.el.hidden = !!k; status(k ? '<b>انقر على القطّارة</b>، وأسقط قطرة حبر في كل من الكأسين.' : '<b>اسحب اللوح الزجاجي في الوسط نحو الخارج</b>، لتزيله.'); });
        const order = seg('ثنائي أكسيد الآزوت في', ['القارورة السفلى', 'القارورة العليا'], (_, k) => { S.top = k ? 'no2' : 'air'; plate.visible = true; plate.position.x = 0; resetGas(); wq.el.hidden = true; S.seen.delete('wrongAsk'); status(k ? 'هذه المرة نضع ثنائي أكسيد الآزوت في القارورة <b>العليا</b>. أزِل اللوح الزجاجي وانظر.' : 'ثنائي أكسيد الآزوت في الأسفل.'); });
        const wq = buttons(['لا: ثنائي أكسيد الآزوت أثقل من الهواء، فنزوله وحده يسبب الاختلاط', 'نعم: يدل على أن الجزيئات تتحرك باستمرار'].map((t, j) => ({ text: t, ghost: true, onClick: () => { if (j) return status('فكّر: ثنائي أكسيد الآزوت أثقل من الهواء. حتى لو لم تتحرك الجزيئات، ألا ينزل هو وحده إلى الأسفل؟'); wq.el.hidden = true; W.goal.done('wrong'); status('صحيح. عندما يكون ثنائي أكسيد الآزوت في الأعلى، قد يكون الاختلاط ناتجاً فقط عن ثقله ونزوله، فلا يمكن <b>بهذه الظاهرة وحدها</b> إثبات حركة الجزيئات. لذا يضع الكتاب ثنائي أكسيد الآزوت الأكثف في <b>الأسفل</b>: فـ«صعوده» لا يمكن أن يكون إلا بسبب حركة الجزيئات.'); } })));
        wq.el.hidden = true;
        const btns = buttons([{ text: 'أزِل اللوح الزجاجي', ghost: true, onClick: () => { S.plate = 0; plate.visible = false; status('أُزيل اللوح الزجاجي… انظر جيداً إلى اللون في القارورتين.'); } }, { text: 'أعِد التركيب', ghost: true, onClick: () => { plate.visible = true; plate.position.x = 0; resetGas(); } }, { text: 'أسقط الحبر في الكأسين معاً', ghost: true, onClick: () => cups.forEach(drop) }, { text: 'استبدل بماء نقي في الكأسين', ghost: true, onClick: () => { cups.forEach((c) => { c.dropped = false; c.pts = []; c.cloud.count = 0; c.t = 0; }); S.seen.delete('inkAsk'); W.hideInk?.(); } }]);
        ui.controls.append(sc.el, note('نفّذ بيدك: <b>اسحب اللوح الزجاجي</b> لتخرجه؛ و<b>انقر على القطّارة</b> لتسقط الحبر. والنقاط الصغيرة تمثيل «للجزيئات».'), order.el, btns.el, wq.el);
        const iq = buttons(['ينتشر في الماء الساخن أسرع', 'ينتشر في الماء البارد أسرع', 'متقاربان'].map((t, j) => ({ text: t, ghost: true, onClick: () => {
          if (j) return status('انظر مرة أخرى إلى الكأسين: في أيهما انتشر الحبر وصار لونه أكثر تجانساً؟');
          iq.el.hidden = true; W.goal.done('ink');
          status('صحيح: انتشر الحبر في الماء الساخن بسرعة، وبقي في الماء البارد متجمعاً. <b>كلما ارتفعت درجة الحرارة كان الانتشار أسرع</b>؛ فالحركة العشوائية للجزيئات أشد.');
        } })));
        iq.el.hidden = true;
        ui.controls.append(iq.el);
        W = { hideInk: () => { iq.el.hidden = true; }, askInk: () => { iq.el.hidden = false; status('أُسقط الحبر في الكأسين. قارن: في أيهما ينتشر الحبر أسرع؟'); }, askWrong: () => { wq.el.hidden = false; status('اختلط الغازان في القارورتين أيضاً. لكن ثنائي أكسيد الآزوت في الأعلى؛ فهل يدل هذا الاختلاط على حركة الجزيئات؟'); }, status: (m) => ui.status(m), goal: goals(ui, [['gas', '① أزِل اللوح الزجاجي، وانظر هل يدخل ثنائي أكسيد الآزوت القارورة العليا'], ['wrong', '① فكّر: لماذا نضع ثنائي أكسيد الآزوت في الأسفل'], ['ink', '② قارن سرعة انتشار الحبر في الماء الساخن والبارد']]) };
        ui.status('في القارورة السفلى ثنائي أكسيد الآزوت البني المحمر، وفي العليا هواء، وبينهما لوح زجاجي. <b>اسحب اللوح الزجاجي نحو الخارج</b>، لتزيله.');
      },
      update(dt) {
        const h = Math.min(dt, 1 / 30);
        // ---- ① ----
        if (S.scene === 'gas') {
          if (S.plate === 0) S.t += h;
          const gap = S.plate ? 0.004 : 0;
          b2.position.y = YM + gap + BH / 2;
          fill[1].position.y = b2.position.y;
          topC.position.y = YM + gap + BH;
          let topN = 0, botN = 0;
          const step = 0.009;
          P.forEach((p, i) => {
            const wasTop = p.y > YM + 0.002;          // 走这一步之前在哪个瓶子里（玻璃板挡着时不能跨过去）
            p.x += (Math.random() - 0.5) * step; p.z += (Math.random() - 0.5) * step; p.y += (Math.random() - 0.5) * step - (p.no2 ? 0.000006 : 0);
            const r = Math.hypot(p.x, p.z); if (r > BR * 0.95) { p.x *= (BR * 0.95) / r; p.z *= (BR * 0.95) / r; }
            const lo = S.plate === 1 ? (wasTop ? YM + 0.004 : Y0) : Y0, hi = S.plate === 1 ? (wasTop ? Y1 : YM) : topC.position.y;
            p.y = clamp(p.y, lo + 0.001, hi - 0.001);
            if (p.no2) { if (p.y > YM + gap / 2) topN++; else botN++; }
            m4.makeTranslation(p.x, p.y, p.z); mol.setMatrixAt(i, m4);
          });
          mol.instanceMatrix.needsUpdate = true;
          const tot = N / 2;
          fill[0].material.opacity = (botN / tot) * 0.55; fill[1].material.opacity = (topN / tot) * 0.55;
          const nTop = S.top === 'no2' ? botN : topN;      // 进入原来装空气的那个瓶子的二氧化氮
          tTop.loc(group, BR + 0.03, YM + BH / 2, 0).text(S.top === 'no2' ? 'ثنائي أكسيد الآزوت' : 'هواء'); tBot.loc(group, BR + 0.03, Y0 + BH / 2, 0).text(S.top === 'no2' ? 'هواء' : 'ثنائي أكسيد الآزوت');
          if (S.plate === 0 && S.top === 'no2' && nTop / tot > 0.25 && !S.seen.has('wrongAsk')) { S.seen.add('wrongAsk'); W?.askWrong(); }
          if (S.plate === 0 && S.top === 'air' && nTop / tot > 0.25 && !S.seen.has('gas')) { S.seen.add('gas'); W?.goal.done('gas'); status('صارت القارورة العليا بنية محمرة أيضاً، ولون القارورتين يزداد تجانساً؛ فثنائي أكسيد الآزوت أثقل من الهواء ومع ذلك دخل القارورة العليا: هذا هو <b>الانتشار</b>، وهو يدل على أن الجزيئات تتحرك باستمرار.'); }
        }
        // ---- ② ----
        if (S.scene === 'ink') {
          for (const c of cups) {
            if (!c.dropped) continue;
            c.t = (c.t || 0) + h;
            const s = (c.hot ? 0.0016 : 0.0005);
            c.pts.forEach((p, i) => {
              if (p.vy) { p.y += p.vy * h; p.vy *= 0.9; if (Math.abs(p.vy) < 0.002) p.vy = 0; }
              p.x += (Math.random() - 0.5) * s; p.y += (Math.random() - 0.5) * s; p.z += (Math.random() - 0.5) * s;
              const r = Math.hypot(p.x, p.z); if (r > 0.026) { p.x *= 0.026 / r; p.z *= 0.026 / r; }
              p.y = clamp(p.y, 0.003, 0.055);
              m4.makeTranslation(p.x, p.y, p.z); c.cloud.setMatrixAt(i, m4);
            });
            c.cloud.count = c.pts.length; c.cloud.instanceMatrix.needsUpdate = true;
          }
          if (cups.every((c) => c.dropped && c.t > 5) && !S.seen.has('inkAsk')) { S.seen.add('inkAsk'); W?.askInk(); }
        }
      },
      debug: { S },
    };
  },
};
