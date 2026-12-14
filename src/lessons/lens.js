// 图5.1-5 / 5.1-6 凸透镜使光会聚、凹透镜使光发散；焦点和焦距；想想做做：用阳光测凸透镜的焦距（图5.1-4）。
import * as THREE from 'three';
import { seg, slider, readout, goals, note, h, buttons } from './kit/ui.js';
import { canvasTex, rulerMesh } from './kit/props.js';
import { OpticsScene, RayView, lensMesh } from './kit/optics.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, inked, polyline } from '../live/ink.js';

const LENSES = [
  { label: 'عدسة محدبة سميكة', f: 0.05, thick: 0.02, convex: true },
  { label: 'عدسة محدبة أرق', f: 0.1, thick: 0.011, convex: true },
  { label: 'عدسة مقعرة', f: -0.08, thick: 0.014, convex: false },
];
const Y = 0.1;   // 主光轴高度

export default {
  id: 'lens',
  fig: '',
  title: 'تأثير العدسات في الضوء',
  predict: {
    q: 'نوجّه عدة حزم ضوئية موازية للمحور الأساسي نحو عدسة محدبة ثم نحو عدسة مقعرة.<br>بعد عبور العدسة، ماذا يحدث لهذه الحزم؟',
    hint: 'البصريات · البعد المحرقي لعدسة محدبة',
    options: ['تبقى كلها متوازية', 'العدسة المحدبة تجمع الضوء، والمقعرة تفرّقه', 'العدسة المحدبة تفرّق الضوء، والمقعرة تجمعه'],
    answer: 1,
  },
  conclusion: {
    quote: 'العدسة المحدبة مجمِّعة للضوء، والعدسة المقعرة مفرِّقة له.',
    why: 'تجمع العدسة المحدبة الأشعة الموازية لمحورها الأساسي في نقطة على المحور الأساسي، تُسمّى <b>محرق</b> العدسة المحدبة؛ والمسافة من المحرق إلى المركز البصري تُسمّى <b>البعد المحرقي</b>. وكلما صغر البعد المحرقي للعدسة المحدبة كان تجميعها للضوء أقوى. ويمكن عدّ ضوء الشمس ضوءاً متوازياً: نوجّه العدسة المحدبة نحو الشمس مباشرة، ونحرّك ورقة بيضاء في الجهة الأخرى، وعندما تظهر على الورقة أصغر بقعة ضوئية وأسطعها، تكون المسافة من البقعة إلى العدسة هي البعد المحرقي.',
    src: 'البصريات · العدسات',
  },

  create({ tag, look, back, camera, aim }) {
    const group = new THREE.Group();
    const bench = new THREE.Group(), sun = new THREE.Group();
    group.add(bench, sun);

    // ---- 光路板（深色，光路看得清） ----
    const board = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.18), new THREE.MeshBasicMaterial({ color: 0x1a2030, side: THREE.DoubleSide }));
    board.position.set(0.02, Y, -0.045);   // 背板在整片透镜后面
    bench.add(board);
    const axis = polyline([new THREE.Vector3(-0.2, Y, -0.015), new THREE.Vector3(0.25, Y, -0.015)], { dashed: true, color: 0x8fa3c0, width: 1.2, dash: 0.01, gap: 0.006 });
    bench.add(axis);
    const box = inked(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.09, 0.05), paint(0x3b4150)));
    box.position.set(-0.2, Y, 0);
    bench.add(box);
    let lens = null;
    const lensHolder = new THREE.Group();
    lensHolder.position.set(0, Y, 0);
    bench.add(lensHolder);
    const rays = new RayView({ width: 2, glow: 7 });
    bench.add(rays.group);
    const observer = new THREE.Vector3();
    const fDot = new THREE.Mesh(new THREE.SphereGeometry(0.003, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffe066 }));
    bench.add(fDot);
    const tF = tag('<i>F</i>', 'mag big'), tf = tag('', 'pill');
    tF.el.style.color = '#ffe066';

    // ---- 阳光测焦距 ----
    const paperTex = canvasTex(512, 512, () => {});
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshBasicMaterial({ map: paperTex }));     // 纸被太阳照着：颜色就是画上去的明暗，不再被场景灯光压暗
    paper.rotation.x = -Math.PI / 2;
    paper.position.y = 0.001;
    sun.add(paper);
    const sunLens = new THREE.Group();
    sun.add(sunLens);
    const handle = inked(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.008, 0.012), paint(0x2c313c)));
    handle.position.set(-0.075, 0, 0);
    sunLens.add(handle);
    const ruler = rulerMesh({ length: 0.2, width: 0.02, divisions: 200, every: 10 });
    ruler.rotation.z = Math.PI / 2;
    ruler.rotation.y = Math.PI / 2;
    ruler.position.set(0.062, 0.1, 0);          // 和透镜在同一竖直面里，读数没有视差
    sun.add(ruler);
    const sunRays = new RayView({ width: 1.4, glow: 6 });
    sun.add(sunRays.group);
    const tH = tag('', 'pill');
    let burn = 0;

    const S = { mode: 0, lens: 1, H: 0.14, tried: new Set([1]), minSpot: 1 };
    let G = null;
    const sc = new OpticsScene();

    const setLens = (k) => {
      S.lens = k;
      if (lens) lensHolder.remove(lens);
      const L = LENSES[k];
      lens = lensMesh({ r: 0.04, convex: L.convex, thick: L.thick });
      lensHolder.add(lens);
      S.tried.add(k);
      if (sunLensMesh) sunLens.remove(sunLensMesh);
      sunLensMesh = lensMesh({ r: 0.035, convex: L.convex, thick: L.thick });
      sunLensMesh.rotation.z = Math.PI / 2;
      sunLens.add(sunLensMesh);
    };
    let sunLensMesh = null;

    const layoutBench = () => {
      const L = LENSES[S.lens];
      sc.lenses.length = 0;
      sc.lenses.push({ x: 0, y: Y, h: 0.04, f: L.f });
      const paths = [], virt = [];
      for (const dy of [-0.03, -0.015, 0, 0.015, 0.03]) {
        const t = sc.trace({ x: -0.18, y: Y + dy }, { x: 1, y: 0 }, { maxLen: 0.42 });
        const pts = t.pts.map((p) => ({ x: Math.min(p.x, 0.24), y: clamp(p.y, Y - 0.085, Y + 0.085) }));
        paths.push({ pts, color: 0xff3b3b });
        if (L.f < 0 && dy !== 0) virt.push({ pts: [t.pts[1], { x: L.f, y: Y }], color: 0xffb0b0 });
      }
      rays.set(paths, (x, y) => new THREE.Vector3(x, y, 0), virt);
      fDot.position.set(L.f, Y, 0.002);
      tF.loc(bench, L.f, Y - 0.014, 0.01).text(L.f > 0 ? '<i>F</i> (المحرق)' : '<i>F</i> (المحرق الوهمي)');
      tf.loc(bench, L.f / 2, Y + 0.05, 0.01).text(`البعد المحرقي \u2066<i>f</i> = ${Math.abs(L.f * 100).toFixed(0)} cm\u2069`);
      if (G) {
        G.status(L.f > 0 ? `يتجمع الضوء المتوازي بعد عبور العدسة المحدبة في المحرق <i>F</i>، والبعد المحرقي \u2066${Math.round(L.f * 100)} cm\u2069.` : 'يتفرّق الضوء المتوازي بعد عبور العدسة المقعرة، وتلتقي امتداداته العكسية في نقطة؛ هي المحرق الوهمي للعدسة المقعرة.');
        if (L.f < 0) G.goal.done('concave');
        if (S.tried.has(0) && S.tried.has(1)) G.goal.done('thick');
      }
    };

    const layoutSun = () => {
      const L = LENSES[S.lens];
      sunLens.position.set(0, S.H, 0);
      const f = L.f;
      const R = 0.035;          // 透镜半径：照到透镜上的阳光，全部落进纸上的光斑
      // 凸透镜：光斑半径 R·|H − f| / f；凹透镜：光从虚焦点发散出去，光斑半径 R·(|f| + H) / |f|
      const spot = f > 0 ? Math.max(0.0012, (R * Math.abs(S.H - f)) / f) : (R * (-f + S.H)) / -f;
      S.spot = spot;
      // 阳光：从上面竖直射下，经透镜会聚（凸）或发散（凹）
      const paths = [];
      for (const dx of [-0.03, -0.015, 0, 0.015, 0.03]) paths.push({ pts: [{ x: dx, y: S.H + 0.12 }, { x: dx, y: S.H }, { x: dx - (dx / f) * S.H, y: 0.002 }], color: 0xffd34d });
      sunRays.set(paths, (x, y) => new THREE.Vector3(x, y, 0));
      // 纸面明暗：纸被阳光照着；透镜挡住的那一圆（透镜的影子）暗下来，挡下的光全都落进光斑里——
      // 光斑越小，同样多的光挤得越紧，就越亮（亮度 ∝ 透镜面积 / 光斑面积）
      const g = paperTex.canvas.getContext('2d'), W = 512, px = W / 0.16, c = W / 2;
      const disc = (r, fill) => { g.fillStyle = fill; g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2); g.fill(); };
      g.fillStyle = '#e9e1cc'; g.fillRect(0, 0, W, W);
      disc(R * px, 'rgba(88,74,52,0.5)');
      const r = spot * px, k = (R / spot) ** 2;
      if (k < 1) {
        // 光斑比透镜还大（凹透镜，或凸透镜离纸太远）：光摊开了——影子里只剩摊薄的光，比周围暗；影子外的一圈多了一点光，略亮
        disc(R * px, `rgba(233,225,204,${k})`);
        g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2); g.arc(c, c, R * px, 0, Math.PI * 2, true); g.fillStyle = `rgba(255,250,232,${Math.min(0.8, k * 1.2)})`; g.fill();
      } else {
        // 光斑比透镜小：越小越亮——外面一圈耀眼的光晕，中心发白
        const glow = Math.min(1, Math.log2(k) / 8), halo = r + 4 + glow * 26;
        const gr = g.createRadialGradient(c, c, r * 0.6, c, c, halo);
        gr.addColorStop(0, `rgba(255,236,150,${0.35 + glow * 0.6})`); gr.addColorStop(1, 'rgba(255,220,120,0)');
        disc(halo, gr);
        disc(r, `rgb(255,${Math.round(236 + 19 * glow)},${Math.round(170 + 85 * glow)})`);
      }
      if (burn > 0.05) disc(3 + burn * 6, `rgba(80,45,20,${Math.min(0.85, burn)})`);
      paperTex.needsUpdate = true;
      tH.loc(sun, 0.09, S.H, 0).text('المسافة من العدسة إلى الورقة: انظر إلى المسطرة');
      if (G) {
        G.out.set('h', S.H * 100, 1); G.out.set('s', spot * 200, 1);
        if (spot <= 0.0015 && L.convex) G.found();
        else { G.lost(); G.status(L.convex ? 'حرّك العدسة المحدبة للأعلى وللأسفل، وابحث على الورقة عن <b>أصغر بقعة ضوئية وأسطعها</b>.' : 'العدسة المقعرة <b>تفرّق</b> ضوء الشمس: البقعة على الورقة أكبر دائماً من العدسة وأخفت مما حولها، ولا تجد نقطة تجمّع ساطعة.'); }
      }
    };

    const layout = () => {
      if (bench.visible !== (S.mode === 0)) aim?.(S.mode === 0 ? [0, 0.17, 0.98] : [0, 0.5, 0.87]);     // 测焦距时从斜上方看，纸上的光斑才看得清
      bench.visible = S.mode === 0; sun.visible = S.mode === 1;
      tF.show(S.mode === 0); tf.show(S.mode === 0 && LENSES[S.lens].f !== 0); tH.show(S.mode === 1);
      if (S.mode === 0) layoutBench(); else layoutSun();
    };
    setLens(1);
    layout();

    const pointer = draggable(group, [
      { obj: sunLens, plane: 'xy', hint: 'اسحب العدسة للأعلى وللأسفل: ابحث عن أصغر بقعة وأسطعها', onDrag: (p) => { S.H = clamp(p.y, 0.02, 0.2); layout(); G?.syncH(); } },
    ]);

    return {
      group,
      size: { w: 0.48, d: 0.18, h: 0.22 },
      view: { elev: 10, azim: 0, lookY: 0.48, margin: 1.05 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 'h', label: 'المسافة من العدسة إلى الورقة', unit: 'cm', secret: 'انظر إلى المسطرة' }, { key: 's', label: 'قطر البقعة الضوئية', unit: 'cm', secret: 'انظر إلى الورقة' }]);
        const mode = seg('ماذا تفعل', ['ضوء متوازٍ نحو العدسة', 'قياس البعد المحرقي بضوء الشمس'], (_, k) => { S.mode = k; d1.hidden = k !== 0; d2.hidden = k !== 1; if (k === 1 && !LENSES[S.lens].convex) { setLens(1); lensSel.set(1); } layout(); if (k === 0) layoutBench(); });
        const lensSel = seg('استبدل العدسة', LENSES.map((l) => l.label), (_, k) => { setLens(k); layout(); }, { value: 1 });
        const hs = slider('ارتفاع العدسة عن الورقة (ويمكنك سحب العدسة)', { min: 2, max: 20, step: 0.1, value: 14, fmt: () => '', onInput: (v) => { S.H = v / 100; layout(); } });
        const d1 = h('div', {}, note('يصدر المنبع على اليسار خمس حزم متوازية. استبدل العدسات وانظر.'));
        // 找到最小光斑后，学生自己从刻度尺上读透镜到纸的距离
        let fq = null;
        const fpick = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => {
          if (!fq) return;
          if (fq.opts[j] !== fq.right) return ui.status('اقرأ مرة أخرى: انظر إلى المسطرة، العدسة (الخط الأوسط) تقابل كم سنتيمتراً؟ كل قسم صغير \u20661 mm\u2069.');
          fpick.el.hidden = true; back(); G.goal.done('sun'); out.reveal('h');
          ui.status(`صحيح: عندما تكون البقعة أصغر ما يمكن وأسطع ما يمكن، تكون المسافة من العدسة إلى الورقة نحو \u2066${fq.right} cm\u2069؛ وهذا هو <b>البعد المحرقي</b> لهذه العدسة المحدبة.`);
          fq.done = true;
        } })));
        fpick.el.hidden = true;
        const nearR = buttons([{ text: 'اقترب من المسطرة', ghost: true, onClick: () => look([0.04, S.H, 0], [0, 0.2, 1], 0.16, () => back()) }]);     // 平视：眼睛和透镜一样高，读数才没有视差
        const d2 = h('div', { hidden: true }, hs.el, fpick.el, nearR.el, out.el, note('الشمس بعيدة جداً عنا، فيمكن عدّ ضوئها الواصل إلى الأرض ضوءاً متوازياً. حرّك العدسة المحدبة للأعلى وللأسفل، وابحث عن أصغر بقعة وأسطعها.'));
        ui.controls.append(mode.el, lensSel.el, d1, d2);
        G = {
          out, status: (m) => ui.status(m),
          goal: goals(ui, [['thick', 'قارن البعد المحرقي لعدستين محدبتين سميكة ورقيقة'], ['concave', 'استبدل بها عدسة مقعرة'], ['sun', 'جِد محرق العدسة المحدبة بضوء الشمس']]),
          syncH: () => hs.set(+(S.H * 100).toFixed(1)),
          found: () => {
            if (fq && Math.abs(fq.H - S.H) < 0.002) return;
            const r = Math.round(S.H * 100);
            fq = { H: S.H, right: r, opts: [r - 2, r, r + 2].sort(() => Math.random() - 0.5) };
            fpick.btns.forEach((b, k) => { b.textContent = `${fq.opts[k]} cm`; });
            fpick.el.hidden = false;
            ui.status('صارت البقعة أصغر ما يمكن وأسطع ما يمكن! انظر إلى المسطرة (ويمكنك النقر على «اقترب من المسطرة»): كم المسافة من العدسة إلى الورقة؟');
          },
          lost: () => { if (fq && !fq.done) { fq = null; fpick.el.hidden = true; } },
          mode, lensSel, answer: () => fpick.btns.find((b) => b.textContent === `${fq?.right} cm`)?.click(), done: () => !!fq?.done,
        };
        layout();
      },
      debug: {
        S,
        qa: (() => {
          const click = (sel, k) => () => G[sel].el.querySelectorAll('button')[k].click();
          const need = (ok, msg) => { if (!ok) throw new Error(msg); };
          const dragTo = (H) => ({ name: `نُقلت العدسة إلى \u2066${Math.round(H * 100)} cm\u2069 عن الورقة`, mouse: { kind: 'drag', obj: handle, to: () => new THREE.Vector3(-0.075, H, 0) }, run: () => pointer.items()[0].onDrag(new THREE.Vector3(0, H, 0)) });
          return [
            { name: 'استبدل بها العدسة المحدبة السميكة', run: click('lensSel', 0) },
            { name: 'استبدل بها العدسة المقعرة', run: click('lensSel', 2) },
            { name: 'تحقق: العدسة المقعرة تفرّق الضوء', run: () => need(lens && S.lens === 2, 'لم تُركّب العدسة المقعرة') },
            { name: 'قياس البعد المحرقي بضوء الشمس', run: click('mode', 1) },
            { name: 'تحقق: العدسة المحدبة مرئية تحت ضوء الشمس', run: () => need(sunLens.visible && sunLensMesh && LENSES[S.lens].convex, 'العدسة المحدبة غير مرئية عند قياس البعد المحرقي') },
            dragTo(0.16),
            { name: 'تحقق: بعيداً عن المحرق تكون البقعة كبيرة', run: () => need(S.spot > 0.01, 'البقعة صغيرة رغم البعد الكبير عن المحرق') },
            dragTo(0.1),
            { name: 'اقرأ البعد المحرقي على المسطرة', run: () => { G.answer(); need(G.done(), 'لم تُقبل القراءة بعد إيجاد أصغر بقعة'); } },
            { name: 'استبدال العدسة المقعرة عند قياس البعد المحرقي', run: click('lensSel', 2) },
            { name: 'تحقق: العدسة المقعرة مرئية، والبقعة أكبر من العدسة', run: () => need(sunLens.visible && sunLensMesh && S.spot > 0.035, 'العدسة المقعرة غير مرئية تحت ضوء الشمس، أو البقعة لم تتفرّق') },
          ];
        })(),
      },
      update(dt) {
        const front = S.mode === 0 && bench.worldToLocal(camera.getWorldPosition(observer)).z > board.position.z;
        tF.show(front); tf.show(front);
        if (S.mode === 1 && S.spot <= 0.0016) { burn = Math.min(1, burn + dt * 0.25); layoutSun(); }
      },
    };
  },
};
