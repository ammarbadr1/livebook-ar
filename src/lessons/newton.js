// 图8.1-2 阻力对物体运动的影响：小车从同一斜面顶端由静止滑下，在不同表面上滑行。
// 物理：斜面上 a = g(sinα − μ₀cosα)，水平面上 a = −μg，逐步积分；时间放慢一半便于观察。
import { h } from '../ui/Panel.js';

const G = 9.8;
const ALPHA = (22 * Math.PI) / 180;
const LR = 0.5;            // 斜面长 (m)
const LB = 1.7;            // 水平木板长 (m)
const MU_RAMP = 0.03;      // 斜面（木板）上的阻力系数
const Y0 = 0.02;           // 木板上表面离纸面的高度
const SLOW = 0.5;          // 慢放

const SURFACES = [
  { id: 'towel', name: 'منشفة (اختياري)', mu: 0.5, force: 'الأكبر', color: 0x5b8fd6 },
  { id: 'cotton', name: 'قماش قطني', mu: 0.25, force: 'كبيرة', color: 0xd29a3a },
  { id: 'wood', name: 'لوح خشبي', mu: 0.12, force: 'صغيرة', color: 0x8d6a3d },
  { id: 'ideal', name: 'مثالي · أملس', mu: 0, force: 'معدومة', color: 0x2aa58c, imagined: true },
];

function canvasTex(THREE, w, h, draw, repeat = [1, 1]) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(...repeat);
  t.anisotropy = 8;
  return t;
}

function surfaceTextures(THREE) {
  const rnd = (a, b) => a + Math.random() * (b - a);
  return {
    wood: canvasTex(THREE, 1024, 128, (g, w, h) => {
      g.fillStyle = '#e6cda6'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) {
        g.strokeStyle = `rgba(150,105,60,${rnd(0.08, 0.22)})`; g.lineWidth = rnd(0.5, 2);
        const y = rnd(0, h); g.beginPath(); g.moveTo(0, y);
        for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x * 0.01 + i) * rnd(1, 4));
        g.stroke();
      }
    }),
    towel: canvasTex(THREE, 512, 128, (g, w, h) => {
      g.fillStyle = '#f5f3ee'; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(110,160,220,.55)';
      for (let x = 0; x < w; x += 128) g.fillRect(x + 80, 0, 22, h);
      for (let i = 0; i < 2600; i++) {
        g.strokeStyle = `rgba(120,120,140,${rnd(0.12, 0.3)})`; g.lineWidth = 1;
        g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(1.2, 2.6), 0, Math.PI * 2); g.stroke();
      }
    }, [3.4, 1]),
    cotton: canvasTex(THREE, 256, 64, (g, w, h) => {
      g.fillStyle = '#ecdfc3'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(160,130,80,.28)'; g.lineWidth = 1;
      for (let x = 0; x < w; x += 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      g.strokeStyle = 'rgba(160,130,80,.18)';
      for (let y = 0; y < h; y += 4) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    }, [6.8, 1]),
    ideal: canvasTex(THREE, 512, 64, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, '#d7f1f7'); gr.addColorStop(1, '#bfe6f1');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3;
      for (let x = -60; x < w; x += 90) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 40, 0); g.stroke(); }
    }, [3.4, 1]),
  };
}

export default {
  id: 'newton',
  fig: '',
  title: 'أثر المقاومة في حركة الجسم',
  predict: {
    q: 'عند ركوب لوح التزلج، إذا توقفنا عن الدفع بالقدم، يتوقف اللوح بعد مدة.<br>هل تحتاج الحركة إلى قوة تحافظ عليها؟',
    hint: 'الحركة والقوى · دراسة تأثير القوة في حركة جسم',
    options: ['نعم؛ إذا لم تدفعه قوة يتوقف الجسم', 'لا؛ يتوقف الجسم لأنه يخضع لمقاومة', 'لا يمكن الجزم، فالأمر يتعلق بثقل الجسم'],
    answer: 1,
  },
  need: 'دع العربة تنزلق مرة على القماش القطني ومرة على اللوح الخشبي (ويمكنك تجربة المنشفة أيضاً)',
  stampText: 'استنتاج',
  conclusion: {
    page: 24, rect: [160, 262, 462, 452],     // 课本第 20 页：牛顿第一定律原文 + “通过进一步的推理而概括出来的”
    quote: 'يحافظ كل جسم على حالة السكون أو الحركة المستقيمة المنتظمة، ما لم تؤثر فيه قوة تجبره على تغيير هذه الحالة.',
    why: 'عندما نزيل القماش القطني تقل المقاومة التي تخضع لها العربة، فتزداد المسافة التي تقطعها. واستنتج غاليليو أنه لو كانت المقاومة المؤثرة في الجسم المتحرك معدومة، لما نقصت سرعته، ولتابع الحركة بسرعة ثابتة إلى ما لا نهاية. <b>فحركة الجسم لا تحتاج إلى قوة تحافظ عليها، والجسم المتحرك يتوقف لأنه يخضع لمقاومة.</b> والسطح عديم المقاومة لا يمكن تحقيقه في الواقع؛ فقانون نيوتن الأول استُنتج بالتفكير المبني على التجربة. (معاملات المقاومة للسطوح في النموذج قيم توضيحية.)',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },


  create({ THREE, ink, tag }) {
    const { paint, inked, hull, arrow, polyline } = ink;
    const group = new THREE.Group();
    const world = new THREE.Group();
    group.add(world);
    const tex = surfaceTextures(THREE);

    // ---- 斜面、木板、垫块 ----
    const topPt = new THREE.Vector2(-LR * Math.cos(ALPHA), Y0 + LR * Math.sin(ALPHA));
    const dirDown = new THREE.Vector2(Math.cos(ALPHA), -Math.sin(ALPHA));
    const woodMat = new THREE.MeshToonMaterial({ map: tex.wood, gradientMap: paint(0xffffff).gradientMap });
    const board = inked(new THREE.Mesh(new THREE.BoxGeometry(LB, 0.02, 0.18), [woodMat, woodMat, woodMat, woodMat, woodMat, woodMat]), { opacity: 0.8 });
    board.position.set(LB / 2, Y0 - 0.01, 0);
    world.add(board);
    const ramp = inked(new THREE.Mesh(new THREE.BoxGeometry(LR + 0.012, 0.015, 0.18), woodMat), { opacity: 0.8 });
    const mid = topPt.clone().addScaledVector(dirDown, LR / 2);
    const nrm = new THREE.Vector2(Math.sin(ALPHA), Math.cos(ALPHA));
    ramp.position.set(mid.x - nrm.x * 0.0075, mid.y - nrm.y * 0.0075, 0);
    ramp.rotation.z = -ALPHA;
    world.add(ramp);
    const blockH = topPt.y - 0.02;
    const block = inked(new THREE.Mesh(new THREE.BoxGeometry(0.06, blockH, 0.16), paint(0xc99a64)), { opacity: 0.8 });
    block.position.set(topPt.x + 0.045, blockH / 2, 0);
    world.add(block);
    const stopper = inked(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.03, 0.18), paint(0xb98a55)));
    stopper.position.set(topPt.x - 0.01, topPt.y + 0.012, 0);
    world.add(stopper);

    // 想象中的延长木板（只在“理想”时出现）
    const ghost = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.18),
        paint(0xbfe6f1, { unique: true, transparent: true, opacity: 0.5 - i * 0.11, depthWrite: false }));
      seg.position.set(LB + 0.1 + i * 0.2, Y0 - 0.01, 0);
      ghost.add(seg);
    }
    ghost.add(polyline([new THREE.Vector3(LB, Y0 + 0.001, 0.09), new THREE.Vector3(LB + 0.8, Y0 + 0.001, 0.09)], { dashed: true, dash: 0.03, gap: 0.02, color: 0x2aa58c }));
    ghost.add(polyline([new THREE.Vector3(LB, Y0 + 0.001, -0.09), new THREE.Vector3(LB + 0.8, Y0 + 0.001, -0.09)], { dashed: true, dash: 0.03, gap: 0.02, color: 0x2aa58c }));
    ghost.visible = false;
    world.add(ghost);

    // 铺在木板上的表面（毛巾/棉布/理想），切换时从斜面底端“铺开”
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.172), new THREE.MeshToonMaterial({ gradientMap: paint(0xffffff).gradientMap }));
    cloth.geometry.translate(0.5, 0, 0);
    cloth.rotation.x = -Math.PI / 2;
    cloth.position.set(0.004, Y0 + 0.0018, 0);
    cloth.receiveShadow = true;
    world.add(cloth);
    let clothRoll = 1;

    // ---- 小车 ----
    const cart = new THREE.Group();
    const cartMats = [];
    const cm = (c) => { const m = paint(c, { unique: true, transparent: true }); cartMats.push(m); return m; };
    const body = inked(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.028, 0.055), cm(0xe8704a)));
    body.position.y = 0.026;
    const top = inked(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.04), cm(0xf3a27f)));
    top.position.set(-0.008, 0.046, 0);
    cart.add(body, top);
    const wheels = [];
    const wg = new THREE.CylinderGeometry(0.012, 0.012, 0.01, 18);
    wg.rotateX(Math.PI / 2);
    for (const [x, z] of [[-0.026, 0.031], [0.026, 0.031], [-0.026, -0.031], [0.026, -0.031]]) {
      const w = hull(new THREE.Mesh(wg, cm(0x3b4150)), 0.002);
      w.position.set(x, 0.012, z);
      cart.add(w); wheels.push(w);
    }
    cart.scale.setScalar(1.5);           // 玩具车比例放大一点，看得清
    world.add(cart);

    const vArrow = arrow(0x2f7fd8, 0.0045);
    const fArrow = arrow(ink.MAGENTA, 0.0045);
    world.add(vArrow, fArrow);
    const vTag = tag('<i>v</i>', 'mag big'); vTag.el.style.color = '#2f7fd8';
    const fTag = tag('<i>f</i>', 'mag big');
    const endTag = tag('لو لم توجد مقاومة… لتابعت الحركة دون توقف ←', 'pill');
    endTag.show(false);

    // ---- 标记旗 ----
    const flags = new Map();
    const placeFlag = (sf, x) => {
      let f = flags.get(sf.id);
      if (!f) {
        const g = new THREE.Group();
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.14, 6), paint(0x3b4150));
        pole.position.y = 0.07;
        const shape = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.055, -0.016), new THREE.Vector2(0, -0.032)]);
        const flag = inked(new THREE.Mesh(new THREE.ShapeGeometry(shape), paint(sf.color, { side: THREE.DoubleSide })), { width: 1 });
        flag.position.y = 0.14;
        g.add(pole, flag);
        world.add(g);
        f = { g, label: tag('', 'pill') };
        flags.set(sf.id, f);
      }
      f.g.position.set(x, Y0, -0.1);
      f.x = x;
      f.label.text(`${sf.name} ${x.toFixed(2)} m`);
    };

    // 把整个场景挪到中心
    world.position.x = -((topPt.x + LB) / 2) + 0.05;

    // ---- 状态 ----
    const S = { surface: SURFACES[0], phase: 'ready', s: 0, v: 0, vBottom: null, fade: 1, goneT: 0, runs: {}, wheelAngle: 0 };
    const listeners = {};

    const setSurface = (sf) => {
      S.surface = sf;
      if (sf.id === 'wood') cloth.visible = false;
      else {
        cloth.visible = true;
        cloth.material.map = tex[sf.id];
        cloth.material.needsUpdate = true;
        clothRoll = 0;
      }
      ghost.visible = sf.id === 'ideal';
      reset();
      listeners.surface?.();
    };
    const reset = () => {
      Object.assign(S, { phase: 'ready', s: 0, v: 0, fade: 1, goneT: 0 });
      endTag.show(false);
      listeners.state?.();
    };
    const release = () => {
      if (S.phase !== 'ready') reset();
      S.phase = 'run';
      listeners.state?.();
    };

    const v3 = new THREE.Vector3();
    const toWorld = (x, y, z) => world.localToWorld(v3.set(x, y, z)).clone();

    const step = (dt) => {
      const sf = S.surface;
      if (S.phase !== 'run') return;
      const n = 8, h = dt / n;
      for (let i = 0; i < n; i++) {
        if (S.s < LR) {
          S.v += G * (Math.sin(ALPHA) - MU_RAMP * Math.cos(ALPHA)) * h;
          S.s += S.v * h;
          if (S.s >= LR) S.vBottom = S.v;
        } else {
          S.v -= sf.mu * G * h;
          if (S.v <= 0) { S.v = 0; S.phase = 'stopped'; break; }
          S.s += S.v * h;
          if (sf.mu === 0 && S.s - LR > LB + 0.45) { S.phase = 'gone'; break; }
        }
      }
      if (S.phase === 'stopped') {
        const d = S.s - LR;
        S.runs[sf.id] = d;
        placeFlag(sf, d);
        listeners.run?.(sf, d);
        listeners.state?.();
      }
      if (S.phase === 'gone') {
        S.runs[sf.id] = Infinity;
        endTag.show(true);
        listeners.run?.(sf, Infinity);
        listeners.state?.();
      }
    };

    const pose = () => {
      let x, y, rot;
      if (S.s < LR) {
        const p = topPt.clone().addScaledVector(dirDown, S.s);
        x = p.x; y = p.y; rot = -ALPHA;
        const k = Math.max(0, (S.s - (LR - 0.04)) / 0.04);
        rot *= 1 - k * 0.5;
      } else {
        x = S.s - LR; y = Y0;
        rot = -ALPHA * 0.5 * Math.max(0, 1 - (S.s - LR) / 0.04);
      }
      cart.position.set(x, y, 0);
      cart.rotation.z = rot;
      S.wheelAngle = -S.s / 0.018;
      for (const w of wheels) w.rotation.z = S.wheelAngle;

      // 在理想表面上冲出木板后慢慢淡出
      const over = Math.max(0, x - LB);
      S.fade = Math.max(0, 1 - over / 0.45);
      for (const m of cartMats) m.opacity = S.fade;

      const moving = S.phase === 'run' && S.v > 0.01;
      const dir = new THREE.Vector3(Math.cos(rot), Math.sin(rot), 0);
      const front = new THREE.Vector3(x, y + 0.045, 0).addScaledVector(dir, 0.065);
      vArrow.set(front, dir.clone().multiplyScalar(moving ? S.v * 0.05 : 0));
      vArrow.visible = !!(moving && S.fade > 0.3);
      vTag.show(vArrow.visible).at(toWorld(...front.clone().addScaledVector(dir, S.v * 0.05 + 0.02).toArray()));
      const onBoard = S.s >= LR && S.surface.mu > 0;
      const back = new THREE.Vector3(x - 0.065, y + 0.008, 0);
      fArrow.set(back, new THREE.Vector3(-1, 0, 0).multiplyScalar(moving && onBoard ? 0.03 + S.surface.mu * 0.12 : 0));
      fArrow.visible = !!(moving && onBoard);
      fTag.show(fArrow.visible).at(toWorld(back.x - 0.05 - S.surface.mu * 0.12, back.y + 0.02, 0));
      for (const f of flags.values()) f.label.at(toWorld(f.x + 0.03, Y0 + 0.175, -0.1));
      endTag.at(toWorld(LB + 0.42, Y0 + 0.12, 0));
    };

    setSurface(SURFACES[1]);   // 课本：先铺棉布
    clothRoll = 1;
    pose();

    return {
      group,
      size: { w: (LB - topPt.x) + 0.15, d: 0.36, h: 0.26 },
      scale: 1.25,
      view: { elev: 24, azim: 0, lookY: 0.3, margin: 1.0 },

      mount(ui) {
        const segBtns = SURFACES.map((sf) => h('button', { onclick: () => setSurface(sf) }, sf.name));
        const relBtn = h('button', { class: 'go', onclick: () => release() }, '▶ أفلِت العربة لتنزلق');
        const resetBtn = h('button', { class: 'go ghost', onclick: () => reset() }, '↺ أعِدها إلى الأعلى');
        const out = { v: h('b'), s: h('b'), vb: h('b') };
        const quiz = h('div', { class: 'btn-row', hidden: true, style: 'margin-bottom:12px' });
        ui.controls.append(
          quiz,
          h('div', { class: 'ctl' }, h('div', { class: 'ctl-label' }, 'ماذا نفرش على السطح الأفقي'), h('div', { class: 'seg' }, segBtns)),
          h('div', { class: 'btn-row' }, relBtn, resetBtn),
          h('p', { class: 'note' }, 'تنزلق العربة في كل مرة من السكون من أعلى السطح المائل (الصورة مبطّأة ×0.5). ويمكنك أيضاً النقر على العربة مباشرة.'),
          h('div', { class: 'readout', style: 'margin-top:12px' },
            h('div', {}, h('span', {}, 'السرعة v'), out.v),
            h('div', {}, h('span', {}, 'تنزلق على السطح الأفقي'), out.s),
            h('div', { style: 'grid-column: span 2' }, h('span', {}, 'السرعة عند أسفل السطح المائل (واحدة في كل مرة)'), out.vb)));

        const tbody = h('tbody');
        ui.data.append(
          h('table', { class: 'data' }, h('thead', {}, h('tr', {}, h('th', {}, 'السطح'), h('th', {}, 'المقاومة'), h('th', {}, 'مسافة الانزلاق'))), tbody));
        const chart = h('canvas', { class: 'chart', width: 680, height: 300 });
        ui.data.append(chart);

        const drawChart = () => {
          const g = chart.getContext('2d'), W = chart.width, H = chart.height;
          g.clearRect(0, 0, W, H);
          const base = H - 46, left = 50, bw = 90, gap = (W - left - 30 - bw * 4) / 3, maxD = 1.8;
          g.strokeStyle = '#cfc6b5'; g.lineWidth = 2;
          g.beginPath(); g.moveTo(left, 16); g.lineTo(left, base); g.lineTo(W - 16, base); g.stroke();
          g.fillStyle = '#8b8170'; g.font = '22px PingFang SC, sans-serif';
          g.fillText('المسافة', 4, 30);
          const tops = [];
          SURFACES.forEach((sf, i) => {
            const x = left + 16 + i * (bw + gap), d = S.runs[sf.id];
            g.fillStyle = '#5e5648'; g.textAlign = 'center';
            g.fillText(sf.name.replace('مثالي · ', ''), x + bw / 2, base + 30);
            if (d == null) return;
            const hgt = d === Infinity ? base - 14 : (d / maxD) * (base - 24);
            g.fillStyle = '#' + sf.color.toString(16).padStart(6, '0');
            g.globalAlpha = d === Infinity ? 0.45 : 0.85;
            g.fillRect(x, base - hgt, bw, hgt);
            g.globalAlpha = 1;
            g.fillStyle = '#23293a';
            g.fillText(d === Infinity ? '∞' : `${d.toFixed(2)}m`, x + bw / 2, base - hgt - 8);
            if (d !== Infinity) tops.push([x + bw / 2, base - hgt]);
          });
          g.textAlign = 'left';
          // 推理：沿着趋势延长到“阻力为零”
          if (S.reasoned && ['cotton', 'wood'].every((k) => S.runs[k] != null)) {
            g.setLineDash([8, 7]); g.strokeStyle = '#2aa58c'; g.lineWidth = 3;
            g.beginPath(); g.moveTo(...tops[0]);
            for (const p of tops.slice(1)) g.lineTo(...p);
            const last = tops[tops.length - 1];
            g.lineTo(last[0] + bw + gap, 10); g.stroke(); g.setLineDash([]);
            g.fillStyle = '#2aa58c'; g.fillText('استنتاج: المقاومة معدومة ← حركة دائمة', W - 300, 34);
          }
        };

        const refreshTable = () => {
          tbody.innerHTML = '';
          for (const sf of SURFACES) {
            const d = S.runs[sf.id];
            if (d == null) continue;
            tbody.append(h('tr', { class: sf === S.surface ? 'new' : '' }, h('td', {}, sf.name), h('td', {}, sf.force), h('td', {}, d === Infinity ? 'حركة دائمة' : `${d.toFixed(2)} m`)));
          }
          drawChart();
        };

        listeners.surface = () => segBtns.forEach((b, i) => {
          b.classList.toggle('on', SURFACES[i] === S.surface);
          b.innerHTML = SURFACES[i].name + (S.runs[SURFACES[i].id] != null ? '<span class="tick">✓</span>' : '');
        });
        listeners.state = () => {
          relBtn.textContent = S.phase === 'run' ? 'تنزلق…' : S.phase === 'ready' ? '▶ أفلِت العربة لتنزلق' : '▶ انزلاق آخر';
          relBtn.disabled = S.phase === 'run';
        };
        listeners.run = (sf, d) => {
          refreshTable();
          listeners.surface();
          const left = ['cotton', 'wood'].filter((k) => S.runs[k] == null).map((k) => SURFACES.find((x) => x.id === k).name);
          if (d === Infinity) ui.status('على السطح الأملس المتخيَّل لا تنقص سرعة العربة أبداً، وبعد أن تتجاوز اللوح الخشبي تتابع الحركة دون توقف.');
          else if (left.length) ui.status(`انزلقت على <b>${sf.name}</b> مسافة <b>\u2066${d.toFixed(2)} m\u2069</b>. هل تجرّب سطحاً آخر؟`);
          if (left.length) { ui.need(`ما زال مطلوباً أن تنزلق مرة على كل من: ${left.join('، ')}`); return; }
          if (S.reasoned || S.asking) return;
          // 两种真实表面都做了：先让学生比较，再推理阻力为零时会怎样
          S.asking = true;
          const ask = (q, opts, hint, ok) => {
            quiz.innerHTML = ''; quiz.hidden = false;
            [0, 1, 2].sort(() => Math.random() - 0.5).forEach((k) => quiz.append(h('button', { class: 'go ghost', html: opts[k], onclick: () => { if (k) return ui.status(hint); ok(); } })));
            ui.status(q); ui.need('ما زال مطلوباً: قارن النتيجتين، واستنتج ماذا يحدث عندما تنعدم المقاومة');
          };
          ask(`انظر إلى الجدول: انزلقت العربة على القماش القطني \u2066${S.runs.cotton.toFixed(2)} m\u2069، وعلى اللوح الخشبي \u2066${S.runs.wood.toFixed(2)} m\u2069. كلما كان السطح أملس (المقاومة أصغر)، فإن العربة…`, ['تنزلق أبعد، وتنقص سرعتها أبطأ', 'تنزلق مسافة أقصر', 'تنزلق المسافة نفسها'], 'قارن المسافتين للسطحين في الجدول.', () =>
            ask('لو كان السطح أملس تماماً، فلا تخضع العربة <b>لأي مقاومة</b>، فإنها…', ['تتابع الحركة بالسرعة نفسها دون توقف', 'تتوقف تدريجياً', 'تتوقف فوراً'], 'كلما صغرت المقاومة نقصت السرعة أبطأ؛ فإذا انعدمت المقاومة، هل تنقص السرعة؟', () => {
              quiz.hidden = true; S.reasoned = true; S.asking = false; drawChart(); ui.unlock();
              ui.status('صحيح: <b>كلما صغرت المقاومة انزلقت العربة أبعد؛ ولو لم تخضع لمقاومة لتابعت الحركة بسرعة ثابتة إلى ما لا نهاية.</b> وهذا استنتاج لا يمكن تحقيقه في الواقع؛ ويمكنك اختيار «مثالي · أملس» لترى الحالة المتخيَّلة.');
            }));
        };
        this._out = out;
        listeners.surface(); listeners.state(); drawChart();
        ui.status('اختر سطحاً، ثم أفلِت العربة.');
      },

      update(dt) {
        step(dt * SLOW);
        clothRoll = Math.min(1, clothRoll + dt * 2.2);
        cloth.scale.x = LB * (1 - Math.pow(1 - clothRoll, 3)) - 0.008;
        pose();
        if (this._out) {
          this._out.v.innerHTML = `${S.v.toFixed(2)}<i>m/s</i>`;
          const d = Math.max(0, S.s - LR);
          this._out.s.innerHTML = S.phase === 'gone' ? '∞' : `${d.toFixed(2)}<i>m</i>`;
          this._out.vb.innerHTML = S.vBottom ? `${S.vBottom.toFixed(2)}<i>m/s</i>` : '—';
        }
      },

      pointer: {
        down(ray) {
          if (ray.intersectObject(cart, true).length) { release(); return true; }
          return false;
        },
      },
    };
  },
};
