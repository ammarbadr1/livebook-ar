// 图5.3-2 探究凸透镜成像规律的装置：光具座上依次是发光二极管（“F”形光源）、凸透镜、光屏。
// 透镜固定在 50 cm 刻度处，焦距 10 cm。光屏上的像按 1/u + 1/v = 1/f 计算；光屏偏离像的位置越多，像越模糊。
import * as THREE from 'three';
import { readout, buttons, table, goals, note, slider, seg } from './kit/ui.js';
import { canvasTex } from './kit/props.js';
import { opticalBench, benchPost, lensMesh, screenBoard } from './kit/optics.js';
import { describeImage } from './kit/lensbench.js';
import { draggable, clamp } from './kit/interact.js';
import { varyBox, qaFlow } from './kit/chemlesson.js';
import { paint, inked } from '../live/ink.js';

const LEN = 1.0, LENS_X = 0.5, F = 0.1, H = 0.12;

export default {
  id: 'convex',
  fig: '',
  title: 'استقصاء قواعد تشكّل الخيالات بالعدسة المحدبة',
  predict: {
    q: 'نقرّب جسماً مضيئاً ببطء من بعيد نحو عدسة محدبة (بعدها المحرقي \u206610 cm\u2069)،<br>فعندما يصبح بعد الجسم أصغر من البعد المحرقي، هل يبقى بالإمكان التقاط الخيال على الحاجز؟',
    hint: 'البصريات · تشكّل الخيالات بالعدسات',
    options: ['نعم، ويكبر الخيال أكثر فأكثر', 'لا، لكن عبر العدسة نرى خيالاً وهمياً معتدلاً مكبّراً', 'نعم، ويصبح الخيال معتدلاً'],
    answer: 1,
  },
  world: true,
  // 课本第 123 页印着的空表格（PDF 点）：表格外框、第一行数据的位置、行高、每列宽度
  worldTable: {
    rect: [68, 461, 475, 655], firstRow: 36, rowH: 25.3, pageCols: [62.6, 89.1, 88.3, 90, 77],
    headers: ['بعد الجسم \u2066/cm\u2069', 'حقيقي/وهمي', 'الحجم', 'معتدل/مقلوب', 'بعد الخيال \u2066/cm\u2069'], cols: [0.16, 0.2, 0.22, 0.2, 0.22],
  },
  stampText: 'استقصاء',
  conclusion: {
    page: 130, rect: [160, 316, 462, 414],     // 课本第 124 页上那段“实验表明……”的原文
    quote: 'عندما يكون بعد الجسم أكبر من ضعفي البعد المحرقي، تعطي العدسة المحدبة خيالاً حقيقياً مقلوباً مصغّراً؛ وعندما يساوي بعد الجسم ضعفي البعد المحرقي، تعطي خيالاً حقيقياً مقلوباً مساوياً للجسم؛ وعندما يكون بعد الجسم أصغر من ضعفي البعد المحرقي وأكبر منه، تعطي خيالاً حقيقياً مقلوباً مكبّراً؛ وعندما يكون بعد الجسم أصغر من البعد المحرقي، تعطي خيالاً وهمياً معتدلاً مكبّراً.',
    why: 'هذه هي <b>قواعد تشكّل الخيالات بالعدسة المحدبة</b>. وأوضح ما يكون باتخاذ البعد المحرقي <i>f</i> مرجعاً: \u2066<i>u</i> = 2<i>f</i>\u2069 هي الحد الفاصل بين التكبير والتصغير، و\u2066<i>u</i> = <i>f</i>\u2069 هي الحد الفاصل بين الخيال الحقيقي والوهمي. وعند تشكّل خيال حقيقي، كلما صغر بعد الجسم ازداد بعد الخيال، وكبر الخيال أيضاً.',
    src: 'البصريات · تشكّل الخيالات بالعدسات',
  },

  create({ tag, world, mode, look, back, camera }) {
    const ctxLook = look, ctxBack = back;
    const group = new THREE.Group();
    group.position.x = -LEN / 2;
    const root = new THREE.Group();
    root.add(group);
    const bench = opticalBench({ length: LEN });
    group.add(bench);
    const y0 = bench.railY;

    // 光源：“F”形发光二极管
    const src = benchPost(H - 0.02);
    const ledTex = canvasTex(128, 128, (g) => {
      g.fillStyle = '#1b1d24'; g.fillRect(0, 0, 128, 128);
      g.fillStyle = '#ff3b2f'; g.shadowColor = '#ff3b2f'; g.shadowBlur = 12;
      g.fillRect(40, 18, 14, 92); g.fillRect(40, 18, 52, 14); g.fillRect(40, 56, 40, 13);
    });
    const led = inked(new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.05, 0.05), [new THREE.MeshBasicMaterial({ map: ledTex }), paint(0x2c313c), paint(0x2c313c), paint(0x2c313c), paint(0x2c313c), paint(0x2c313c)]));
    led.position.y = 0.02;
    src.mount.add(led);
    group.add(src);
    // 凸透镜
    const lp = benchPost(H - 0.04);
    const lens = lensMesh({ r: 0.04, thick: 0.014 });
    lens.position.y = 0.04;
    lp.mount.add(lens);
    lp.position.x = LENS_X;
    group.add(lp);
    // 光屏
    const sp = benchPost(H - 0.05);
    const scr = screenBoard({ w: 0.13, h: 0.12 });
    scr.position.y = 0.05;
    sp.mount.add(scr);
    group.add(sp);
    for (const p of [src, lp, sp]) p.position.y = y0;
    // 换个条件再试：一块纸板挡住透镜上半边（贴在透镜靠光源的一侧）
    const card = inked(new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.046, 0.094), paint(0xb08d5e)), { width: 1.2 });
    card.position.set(-0.012, 0.023, 0);
    card.visible = false;
    lens.add(card);
    // 支架可以调高低：托着的东西升降，支杆跟着伸缩
    const lift = (post, base, d) => { post.mount.position.y = base + d; const rod = post.children[1]; rod.scale.y = (base + d) / base; rod.position.y = (base + d) / 2; };

    const tU = tag('', 'pill'), tV = tag('', 'pill'), tS = tag('', 'pill');
    const S = { u: 0.3, s: 0.15, look: false, rows: [], zones: new Set(), cover: false, ly: 0, lh: 0, sh: 0 };       // ly/lh/sh：光源、透镜、光屏的中心比原来高多少（米）
    let G = null, W = null, onBack = null;
    // 虚像（透过透镜看时才出现）
    // 透过透镜看到的样子：只在镜片范围内，看到放大、正立的“F”
    const eye = new THREE.Vector3();
    const aperture = 0.037;
    // 留一个透明边缘，让射线偏离发光板时露出镜片本身。
    const ghostTex = canvasTex(128, 128, (g) => g.drawImage(ledTex.canvas, 1, 1, 126, 126));
    ghostTex.wrapS = ghostTex.wrapT = THREE.ClampToEdgeWrapping;
    const ghost = new THREE.Mesh(new THREE.CircleGeometry(aperture, 48), new THREE.MeshBasicMaterial({ map: ghostTex, transparent: true, opacity: 0.92, depthWrite: false }));
    ghost.rotation.y = Math.PI / 2;
    ghost.renderOrder = 12;
    ghost.visible = false;
    group.add(ghost);
    // 世界内的操作：钉在器材旁边的纸签
    const recTag = world ? tag('✎ سجّل هذه المجموعة', 'pill', () => recordNow()) : null;
    const eyeTag = world ? tag('👁 انزع الحاجز، وانظر عبر العدسة', 'pill', () => lookThrough()) : null;
    const backTag = world ? tag('↩ انتهيت من النظر', 'pill', () => lookBack()) : null;
    backTag?.show(false);
    const recordNow = () => {
      const d = describeImage(S.u, F);
      if (!S.sharp) return W.status('الخيال على الحاجز ليس واضحاً بعد.');
      if (S.rows.some((r) => Math.abs(r - S.u) < 0.01)) return W.status('سُجّل بعد الجسم هذا من قبل؛ غيّر بعد الجسم وابحث عن الخيال من جديد.');
      S.rows.push(S.u);
      W.record([(S.u * 100).toFixed(1), 'حقيقي', d.size, 'مقلوب', (d.v * 100).toFixed(1)]);
      const zone = S.u > 2 * F + 0.004 ? 'far' : S.u > 2 * F - 0.004 ? 'eq' : 'mid';
      W.done(zone);
      W.status(`سُجّل: عندما يكون بعد الجسم \u2066${(S.u * 100).toFixed(1)} cm\u2069 يتشكّل ${d.text}، وبعد الخيال \u2066${(d.v * 100).toFixed(1)} cm\u2069.`);
    };
    const lookThrough = () => {
      const d = describeImage(S.u, F);
      S.look = true;
      sp.visible = false;
      ghost.position.set(LENS_X, y0 + H, 0);
      look([LENS_X - LEN / 2, y0 + H, 0], [1, 0, 0], 0.3, () => lookBack());
      W.done('virtual');
      W.status(`بالنظر عبر العدسة: ترى <b>${d.text}</b>، في جهة الجسم نفسها من العدسة. ولا يمكن التقاطه على الحاجز. (انقر على مكان فارغ لتعود)`);
      layout();
    };
    const lookBack = () => { S.look = false; sp.visible = true; ghost.visible = false; back(); onBack?.(); layout(); };

    const layout = () => {
      src.position.x = LENS_X - S.u;
      sp.position.x = LENS_X + S.s;
      lift(src, H - 0.02, S.ly); lift(lp, H - 0.04, S.lh); lift(sp, H - 0.05, S.sh);
      card.visible = S.cover;
      const d = describeImage(S.u, F);
      const real = d.real && Number.isFinite(d.v);
      const blurPx = real ? Math.min(60, (Math.abs(S.s - d.v) / Math.max(0.02, d.v)) * 260) : 999;
      S.sharp = real && blurPx < 3.5;
      scr.paint((g, W, Hh) => {
        g.fillStyle = 'rgba(25,24,22,.55)'; g.fillRect(0, 0, W, Hh);
        if (!real) {    // 虚像（或在焦点上）：光屏上只有一片很淡的光
          const gr = g.createRadialGradient(W / 2, Hh / 2, 0, W / 2, Hh / 2, W * 0.45);
          gr.addColorStop(0, 'rgba(255,70,50,.35)'); gr.addColorStop(1, 'rgba(255,70,50,0)');
          g.fillStyle = gr; g.fillRect(0, 0, W, Hh);
          return;
        }
        const m = Math.abs(d.m) * (S.s / d.v);   // 光屏不在像处时，光斑大小大致按光屏位置缩放
        const px = W / 0.13;
        const size = 0.05 * m * px;
        if (blurPx > 50) {
          const gr = g.createRadialGradient(W / 2, Hh / 2, 0, W / 2, Hh / 2, W * 0.4);
          gr.addColorStop(0, 'rgba(255,70,50,.5)'); gr.addColorStop(1, 'rgba(255,70,50,0)');
          g.fillStyle = gr; g.fillRect(0, 0, W, Hh);
        }
        // 像的中心在光屏上的高低：光沿直线穿过透镜中心——物体低了，像就高（像是倒立的）
        const up = S.lh + (S.lh - S.ly) * (S.s / S.u) - S.sh;
        S.off = up;
        g.save();
        g.translate(W / 2, Hh / 2 - up * px);
        g.scale(1, -1);             // 光屏迎光面和光源朝向相反，两面的纹理横轴也相反
        g.filter = `blur(${blurPx.toFixed(1)}px)`;
        // 纸板挡住透镜上半边：每一点的光只剩一半穿过透镜，像还完整，只是暗一半
        g.globalAlpha = Math.min(1, 1.3 / Math.max(0.6, m)) * (S.cover ? 0.5 : 1);
        g.drawImage(ledTex.canvas, -size / 2, -size / 2, size, size);
        g.restore();
      });
      const L = (x, y) => [group, x, y0 + y, 0.04];
      tU.loc(...L(LENS_X - S.u / 2, 0.02)).text('بعد الجسم <i>u</i>');
      tV.loc(...L(LENS_X + S.s / 2, 0.02)).text('من الحاجز إلى العدسة');
      tS.loc(group, LENS_X + S.s, y0 + H + 0.03, 0).text(real || S.sharp ? '' : 'لا يُلتقط خيال على الحاجز').show(!S.look);     // 清不清楚要学生自己看
      if (world) {
        const recorded = S.rows.some((r) => Math.abs(r - S.u) < 0.01);
        recTag.loc(group, LENS_X + S.s + 0.075, y0 + H - 0.01, 0).show(S.sharp && !recorded && !S.look);
        eyeTag.loc(group, LENS_X + 0.03, y0 + H + 0.06, 0).show(!real && !S.look && d.real !== null);
        backTag.loc(group, LENS_X + 0.05, y0 + H + 0.05, 0).show(S.look);
        tU.show(!S.look); tV.show(!S.look);
      }
      if (G) {
        G.out.set('u', S.u * 100, 1); G.out.set('s', S.s * 100, 1);
        // 位置一变，状态栏就说现在看到的，不再停在上一条记录上
        const key = `${S.u.toFixed(3)}|${S.s.toFixed(3)}`;
        if (G.lastKey && G.lastKey !== key && !S.look) G.ui.status(real || S.sharp ? 'حرّك الحاجز إلى الأمام والخلف، حتى تجد الموضع الذي يكون فيه الخيال على الحاجز <b>أوضح ما يمكن</b>، ثم سجّل.' : d.real === null ? 'الجسم في المحرق: لا يُلتقط خيال على الحاجز.' : 'الجسم داخل البعد المحرقي: لا يُلتقط خيال على الحاجز. جرّب النظر عبر العدسة من جهة الحاجز.');
        G.lastKey = key;
      }
    };
    layout();
    const pointer = draggable(group, [
      { obj: src, plane: 'xy', onDrag: (p) => { if (S.look) lookBack(); S.u = Math.round(clamp(LENS_X - p.x, 0.04, 0.45) * 100) / 100; layout(); G?.sync(); } },
      { obj: sp, plane: 'xy', onDrag: (p) => { S.s = clamp(p.x - LENS_X, 0.06, 0.48); layout(); G?.sync(); } },
      // 透镜固定在 50 cm 处，只能上下调高低
      { obj: lens, anchor: lens, plane: 'xy', keepOffset: true, hint: 'اسحب للأعلى وللأسفل: اضبط ارتفاع العدسة', onDrag: (p) => { S.lh = clamp(p.y - (y0 + H), -0.03, 0.03); layout(); G?.sync(); G?.heightSaid(); } },
    ]);

    return {
      group: root,
      size: { w: LEN, d: 0.2, h: 0.22 },
      scale: 1.0,
      view: { elev: 13, azim: -34, lookY: 0.55, lookZ: 0.04, margin: 0.82 },
      pointer,
      update() {
        if (!S.look) return;
        group.worldToLocal(camera.getWorldPosition(eye));
        const distance = eye.x - LENS_X;
        ghost.visible = distance > 0.0001;
        if (!ghost.visible) return;
        // 把透镜圆面上的每条视线延长到虚像平面，斜看时 F 会移出镜片。
        const image = describeImage(S.u, F);
        const depthRatio = -image.v / distance;
        const imageSize = 0.05 * image.m;
        const span = 2 * aperture * (1 + depthRatio) / imageSize;
        ghostTex.repeat.set(span, span);
        ghostTex.offset.set((1 - span) / 2 + eye.z * depthRatio / imageSize,
          (1 - span) / 2 - (eye.y - ghost.position.y) * depthRatio / imageSize);
      },
      // 自动化测试用：直接设置位置、记录、透过透镜看
      debug: {
        set: (u, sc) => { S.u = u; S.s = sc ?? describeImage(u, F).v; layout(); G?.sync(); }, record: () => recordNow(), look: () => lookThrough(), back: () => lookBack(),
        S,
        // 换个条件再试：遮住透镜上半边；光源调低 → 像上移 → 拖透镜调回中央；光源调高 → 调光屏调回中央
        qa: (() => {
          const need = (ok, msg) => { if (!ok) throw new Error(msg); };
          const lensAt = () => new THREE.Vector3(LENS_X, y0 + H + S.ly * S.s / (S.u + S.s), 0);       // 透镜中心和光源、像在一条直线上时像居中
          return [
            { name: 'ضع الحاجز في موضع الخيال', run: () => { S.u = 0.3; S.s = describeImage(0.3, F).v; layout(); G.sync(); } },
            { name: 'غطِّ النصف العلوي من العدسة بالورق المقوّى', run: () => G.cover.el.querySelectorAll('button')[1].click() },
            { name: 'تحقق: الورق المقوّى يغطي، والخيال ما زال واضحاً', run: () => need(card.visible && S.cover && S.sharp, 'الورق المقوّى لم يُوضع، أو صار الخيال غير واضح') },
            { name: 'انزع الورق المقوّى', run: () => G.cover.el.querySelectorAll('button')[0].click() },
            { name: 'اخفض المنبع الضوئي \u20662 cm\u2069', run: () => G.ly.set(-2, true) },
            { name: 'تحقق: الخيال يتحرك نحو الأعلى', run: () => need(S.off > 0.005, 'انخفض المنبع لكن الخيال لم يرتفع') },
            ...qaFlow(pointer, [{ name: 'اسحب العدسة نحو الأسفل، لتعيد الخيال إلى الوسط', drag: lens, to: lensAt }]),
            { name: 'تحقق: عاد الخيال إلى الوسط', run: () => need(Math.abs(S.off) < 0.003, 'الخيال لم يعد إلى وسط الحاجز') },
            { name: 'أعِد العدسة إلى ارتفاعها الأصلي، وارفع المنبع \u20662 cm\u2069', run: () => { G.lh.set(0, true); G.ly.set(2, true); } },
            { name: 'تحقق: الخيال يتحرك نحو الأسفل', run: () => need(S.off < -0.005, 'ارتفع المنبع لكن الخيال لم ينخفض') },
            { name: 'اخفض الحاجز \u20661 cm\u2069', run: () => G.sh.set(-1, true) },
            { name: 'تحقق: عاد الخيال إلى الوسط مرة أخرى', run: () => need(Math.abs(S.off) < 0.003, 'بعد ضبط الحاجز لم يعد الخيال إلى الوسط') },
          ];
        })(),
      },
      // 世界内界面下的机位
      worldView: { card: { elev: 16, azim: -26, lookY: 0.5, lookZ: 0.02, margin: 0.92 }, page: { elev: 40, azim: 0, margin: 0.94 }, desk: { elev: 42, azim: 0, margin: 1.0 } },
      mountWorld(ui) {
        W = ui;
        ui.setGoals([['far', 'عندما يكون بعد الجسم أكبر من ضعفي البعد المحرقي، جِد خيالاً واضحاً وسجّله'], ['eq', 'عندما يساوي بعد الجسم ضعفي البعد المحرقي، سجّل مرة أخرى'], ['mid', 'عندما يكون بعد الجسم بين البعد المحرقي وضعفيه، سجّل مرة أخرى'], ['virtual', 'عندما يكون بعد الجسم أصغر من البعد المحرقي، انظر عبر العدسة']]);
        ui.status('خمّن أولاً في السجل. ثم اسحب الحاجز، وجِد أوضح خيال.');
        layout();
      },
      mount(ui) {
        const out = readout([{ key: 'u', label: 'بعد الجسم', unit: 'cm', secret: 'انظر إلى تدريج المقعد البصري' }, { key: 's', label: 'من الحاجز إلى العدسة', unit: 'cm', secret: 'انظر إلى تدريج المقعد البصري' }]);
        const us = slider('حرّك الجسم المضيء (بعد الجسم)', { min: 4, max: 45, step: 1, value: 30, fmt: () => '',  onInput: (v) => { if (S.look) lookBack(); S.u = v / 100; layout(); } });
        const ss = slider('حرّك الحاجز', { min: 6, max: 48, step: 0.5, value: 15, fmt: () => '', onInput: (v) => { S.s = v / 100; layout(); } });
        const auto = buttons([{ text: 'تلميح: ساعدني في إيجاد أوضح موضع', ghost: true, onClick: () => {
          const d = describeImage(S.u, F);
          if (!d.real || d.v > 0.48) { ui.status(d.real ? 'بعد الخيال كبير جداً، والمقعد البصري لا يكفي. أبعِد الجسم قليلاً.' : 'الجسم داخل البعد المحرقي (أو في المحرق تماماً)، فلا يُلتقط خيال على الحاجز.'); return; }
          S.s = d.v; layout(); G.sync();
        } }]);
        const look = buttons([{ text: 'انظر عبر العدسة من جهة الحاجز', ghost: true, onClick: () => {
          if (S.look) { lookBack(); look.btns[0].textContent = 'انظر عبر العدسة من جهة الحاجز'; return; }
          const d = describeImage(S.u, F);
          if (d.real) return ui.status('الآن يمكن التقاط خيال حقيقي على الحاجز. انقل الجسم إلى داخل البعد المحرقي ثم انظر عبر العدسة.');
          if (d.real === null) return ui.status('الجسم في المحرق تماماً: لا يتشكّل خيال.');
          lookThrough();
          onBack = () => { look.btns[0].textContent = 'انظر عبر العدسة من جهة الحاجز'; };
          look.btns[0].textContent = '↩ انتهيت من النظر، عُد إلى المقعد البصري';
        } }]);
        const tb = table(['بعد الجسم \u2066/cm\u2069', 'حقيقي/وهمي', 'الحجم', 'معتدل/مقلوب', 'بعد الخيال \u2066/cm\u2069'], { note: 'جدول تسجيل الخيالات. البعد المحرقي \u2066<i>f</i> = 10 cm\u2069.' });
        const rec = buttons([{ text: 'سجّل هذه المجموعة', onClick: () => {
          const d = describeImage(S.u, F);
          if (!d.real) return ui.status('لا يُلتقط خيال على الحاجز، فلا يمكن التسجيل.');
          if (!S.sharp) return ui.status('الخيال على الحاجز ليس واضحاً بما يكفي. حرّك الحاجز إلى الأمام والخلف، وجِد أوضح موضع.');
          const zone = S.u > 2 * F + 0.004 ? 'far' : S.u > 2 * F - 0.004 ? 'eq' : 'mid';
          if (S.rows.some((r) => Math.abs(r - S.u) < 0.01)) return ui.status('سُجّل بعد الجسم هذا من قبل.');
          // 学生自己判断像的正倒、大小（凑近看光屏，和发光物体比一比）
          const ask = (q, opts, right, hint, ok) => { pick.btns.forEach((b, j) => { b.hidden = j >= opts.length; if (b.hidden) return; b.textContent = opts[j]; b.onclick = () => { if (opts[j] !== right) return ui.status(hint); pick.el.hidden = true; ok(); }; }); pick.el.hidden = false; ui.status(q); };
          ask('اقترب من الخيال على الحاجز، وقارنه بالجسم المضيء F: هل الخيال <b>معتدل</b> أم <b>مقلوب</b>؟', ['معتدل', 'مقلوب'], 'مقلوب', 'انظر إلى أي جهة يتجه الخط الأفقي في الحرف F، وفي أي جهة الخط العمودي؛ هل انقلب أعلاه وأسفله ويمينه ويساره؟', () =>
            ask('هل الخيال <b>أكبر</b> من الجسم (F المضيء) أم <b>أصغر</b>؟', ['مكبّر', 'مصغّر', 'مساوٍ للجسم'], d.size, 'قارن F على الحاجز بـ F على الجسم المضيء: أيهما أكبر؟ ويمكنك «الاقتراب من الحاجز».', () => {
              // 物距、像距也由学生从光具座的刻度上读：透镜在 50 cm 刻度处
              const u = Math.round(S.u * 100), v = Math.round(S.s * 100);
              const three = (x) => [...new Set([x, x + 2, x - 2])].sort(() => Math.random() - 0.5).map((y) => `${y} cm`);
              (S.readPh = 'u', ask)('اقرأ تدريج المقعد البصري (العدسة عند <b>\u206650 cm\u2069</b>، ويمكنك النقر على «اقترب من التدريج»): بعد الجسم \u2066<i>u</i> = ?\u2069', three(u), `${u} cm`, `بعد الجسم هو المسافة من الجسم إلى العدسة. انظر إلى أي تدريجة تشير قاعدة الجسم المضيء (الآن \u2066${50 - u} cm\u2069)، واطرحها من 50.`, () =>
                (S.readPh = 'v', ask)('اقرأ الآن موضع الحاجز: بعد الخيال \u2066<i>v</i>\u2069 (من الحاجز إلى العدسة) = ?', three(v), `${v} cm`, `بعد الخيال هو المسافة من الحاجز إلى العدسة. انظر إلى أي تدريجة تشير قاعدة الحاجز (نحو \u2066${50 + v} cm\u2069)، واطرح منها 50.`, () => {
                  S.rows.push(S.u);
                  tb.add([u, 'حقيقي', d.size, 'مقلوب', v]);
                  out.reveal('u'); out.reveal('s');
                  G.goal.done(zone);
                  ui.status(`سُجّل: بعد الجسم \u2066${u} cm\u2069، خيال حقيقي مقلوب ${d.size}، وبعد الخيال نحو \u2066${v} cm\u2069.`);
                }));
            }));
        } }]);
        let near = false;
        const peek = buttons([{ text: 'اقترب من الحاجز', ghost: true, onClick: () => {
          near = !near;
          if (near) {
            ctxLook([LENS_X - LEN / 2 + S.s, y0 + H, 0], [-1, 0.12, 0.4], 0.28, () => { near = false; peek.btns[0].textContent = 'اقترب من الحاجز'; ctxBack(); });
            peek.btns[0].textContent = '↩ عُد إلى المقعد البصري';
          } else { ctxBack(); peek.btns[0].textContent = 'اقترب من الحاجز'; }
        } }]);
        let nearS = false;
        const scale = buttons([{ text: 'اقترب من التدريج', ghost: true, onClick: () => {
          nearS = !nearS;
          if (!nearS) { ctxBack(); scale.btns[0].textContent = 'اقترب من التدريج'; return; }
          const v = S.readPh === 'v';
          const x = v ? LENS_X + S.s / 2 : LENS_X - S.u / 2, span = v ? S.s : S.u;
          ctxLook([x - LEN / 2, y0, 0.03], [0, 0.9, 1], Math.max(0.3, span * 2.4), () => { nearS = false; scale.btns[0].textContent = 'اقترب من التدريج'; ctxBack(); });
          scale.btns[0].textContent = '↩ عُد إلى المقعد البصري';
        } }]);
        const pick = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        pick.el.hidden = true;
        // 换个条件再试：课本第 123 页讨论的两件事——遮住透镜的一部分；光源变低了，像往哪儿跑、怎样调回光屏中央
        const cover = seg('غطِّ العدسة بالورق المقوّى', ['دون تغطية', 'غطِّ النصف العلوي'], (_, k) => {
          S.cover = !!k; layout();
          ui.status(k ? 'الخيال على الحاجز <b>ما زال كاملاً</b>، لكنه <b>صار أخفت</b>: فالضوء الصادر عن كل نقطة من الجسم ما زال جزء منه يعبر النصف السفلي من العدسة، ويتجمع في النقطة نفسها من الخيال؛ وقلّ الضوء العابر للعدسة إلى النصف، فخفت الخيال.' : 'نُزع الورق المقوّى، فعاد الخيال ساطعاً.');
        });
        const cm = (v) => `${v > 0 ? '+' : ''}${v} cm`;
        const ly = slider('ارتفاع المنبع الضوئي (كأن الشمعة احترقت وقصرت)', { min: -3, max: 3, step: 0.5, value: 0, fmt: cm, onInput: (v) => { S.ly = v / 100; layout(); G.heightSaid(true); } });
        const lh = slider('ارتفاع العدسة (ويمكنك سحب العدسة للأعلى وللأسفل)', { min: -3, max: 3, step: 0.5, value: 0, fmt: cm, onInput: (v) => { S.lh = v / 100; layout(); G.heightSaid(); } });
        const sh = slider('ارتفاع الحاجز', { min: -3, max: 3, step: 0.5, value: 0, fmt: cm, onInput: (v) => { S.sh = v / 100; layout(); G.heightSaid(); } });
        const vary = varyBox('إذا غطّينا جزءاً من العدسة، هل ينقص جزء من الخيال على الحاجز؟ وإذا خفضنا المنبع، فإلى أين يتحرك الخيال؟ ثم اضبط ارتفاع العدسة أو الحاجز، لتعيد الخيال إلى وسط الحاجز.', cover.el, ly.el, lh.el, sh.el);
        ui.controls.append(us.el, ss.el, peek.el, out.el, rec.el, pick.el, scale.el, look.el, auto.el, vary, note('ويمكنك أيضاً سحب المنبع والحاجز مباشرة.'));
        ui.data.append(tb.el);
        G = {
          out, rec, ui,
          goal: goals(ui, [['far', 'سجّل مرة عندما يكون بعد الجسم أكبر من ضعفي البعد المحرقي'], ['eq', 'سجّل مرة عندما يساوي بعد الجسم ضعفي البعد المحرقي'], ['mid', 'سجّل مرة عندما يكون بعد الجسم بين البعد المحرقي وضعفيه'], ['virtual', 'عندما يكون بعد الجسم أصغر من البعد المحرقي، انظر عبر العدسة']]),
          cover, ly, lh, sh,
          sync: () => { us.set(Math.round(S.u * 200) / 2); ss.set(Math.round(S.s * 200) / 2); lh.set(Math.round(S.lh * 200) / 2); },
          // 调了高低以后说一句现在像在哪儿
          heightSaid: (source) => {
            const d = describeImage(S.u, F);
            if (!d.real) return;
            const off = S.off ?? 0;
            if (Math.abs(off) < 0.003) return ui.status(source ? 'الخيال ما زال في وسط الحاجز.' : 'عاد الخيال إلى <b>وسط الحاجز</b>.');
            ui.status(`${source ? (S.ly < 0 ? 'انخفض المنبع، فتحرك الخيال على العكس <b>نحو الأعلى</b>: ' : 'ارتفع المنبع، فتحرك الخيال على العكس <b>نحو الأسفل</b>: ') + 'يعبر الضوء مركز العدسة على خط مستقيم، فإذا كان الجسم في الأسفل كان الخيال في الأعلى. ' : ''}انزاح الخيال ${off > 0 ? 'نحو الأعلى' : 'نحو الأسفل'}، ${source ? 'فاضبط ارتفاع العدسة أو الحاجز، لتعيده إلى وسط الحاجز.' : 'فتابع الضبط.'}`);
          },
        };
        // 透过透镜看、记录这些动作在两种界面下共用
        W = { status: (m) => ui.status(m), done: (id) => G.goal.done(id), record: (cells) => tb.add(cells) };
        ui.status('حرّك الحاجز حتى يظهر عليه أوضح خيال.');
        layout();
      },
    };
  },
};
