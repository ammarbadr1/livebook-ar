// 图4.3-2 探究平面镜成像的特点：竖立的玻璃板代替平面镜，前面点燃的蜡烛 A，后面拿一支一样的未点燃蜡烛 B 去找像。
// 坐标：桌面 y = 0；玻璃板在 z = 0 竖立、沿 x 方向；A 在 z > 0（学生这一侧），像在 z < 0。
import * as THREE from 'three';
import { seg, readout, buttons, table, goals, note } from './kit/ui.js';
import { candle, canvasTex } from './kit/props.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, polyline } from '../live/ink.js';

export default {
  id: 'planemirror',
  fig: '',
  title: 'استقصاء خصائص الخيال في المرآة المستوية',
  predict: {
    q: 'نبعد الشمعة المشتعلة A ببطء عن اللوح الزجاجي، فكيف يتغير خيالها خلف اللوح؟',
    hint: 'تجارب إضافية · البصريات',
    options: ['يبتعد الخيال أيضاً عن اللوح، ويبقى حجمه نفسه', 'يصغر الخيال', 'يبقى موضع الخيال نفسه'],
    answer: 0,
  },
  conclusion: {
    quote: 'الخيال في المرآة المستوية خيال وهمي، حجمه يساوي حجم الجسم، وبعدا الخيال والجسم عن المرآة متساويان، والمستقيم الواصل بين الخيال والجسم عمودي على سطح المرآة.',
    why: 'باستعمال شمعة B مماثلة تماماً لـ A لتنطبق على الخيال، نجد موضع الخيال ونقارن حجمه. وإذا وضعنا حاجزاً في موضع الخيال، لم نلتقط عليه الخيال، وهذا يدل على أنه <b>خيال وهمي</b>. ويمكن القول أيضاً: إن الخيال في المرآة المستوية والجسم متناظران بالنسبة إلى سطح المرآة.',
    src: 'تجارب إضافية · البصريات',
  },

  create({ tag, look, back, camera }) {
    const group = new THREE.Group();

    // 白纸 + 画在纸上的镜面线
    const paperTex = canvasTex(1024, 1024, () => {});
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.36), new THREE.MeshLambertMaterial({ map: paperTex }));
    paper.rotation.x = -Math.PI / 2;
    paper.position.y = 0.0008;
    paper.receiveShadow = true;
    group.add(paper);
    const marks = [];
    const paintPaper = () => {
      const g = paperTex.canvas.getContext('2d'), W = 1024, px = W / 0.36;
      g.fillStyle = '#fdfcf7'; g.fillRect(0, 0, W, W);
      g.strokeStyle = '#2b3345'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(40, W / 2); g.lineTo(W - 40, W / 2); g.stroke();
      g.font = '28px PingFang SC, sans-serif'; g.fillStyle = '#2b3345';
      g.fillText('موضع سطح المرآة', 50, W / 2 - 14);
      for (const m of marks) {
        const ax = W / 2 + m.x * px, az = W / 2 + m.z * px, bz = W / 2 - m.zb * px;
        g.strokeStyle = m.color; g.fillStyle = m.color; g.lineWidth = 3;
        g.setLineDash([10, 8]); g.beginPath(); g.moveTo(ax, az); g.lineTo(ax, bz); g.stroke(); g.setLineDash([]);
        for (const [y, t] of [[az, 'A'], [bz, 'B']]) { g.beginPath(); g.arc(ax, y, 7, 0, Math.PI * 2); g.fill(); g.fillText(t + m.n, ax + 12, y + 10); }
      }
      paperTex.needsUpdate = true;
    };
    paintPaper();

    // 玻璃板
    const glassMat = new THREE.MeshPhongMaterial({ color: 0xbfe0ee, transparent: true, opacity: 0.22, shininess: 100, side: THREE.DoubleSide, depthWrite: false });
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.15, 0.003), glassMat);
    glass.position.set(0, 0.075, 0);
    glass.renderOrder = 10;
    glass.add(polyline([new THREE.Vector3(-0.13, -0.075, 0), new THREE.Vector3(-0.13, 0.075, 0), new THREE.Vector3(0.13, 0.075, 0), new THREE.Vector3(0.13, -0.075, 0)], { width: 1.6, color: 0x5d7f95 }));
    const clipL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.03), paint(0x4d5668));
    clipL.position.set(-0.1, -0.069, 0);
    const clipR = clipL.clone(); clipR.position.x = 0.1;
    glass.add(clipL, clipR);
    group.add(glass);

    // 蜡烛 A（点燃）、B（不点燃），以及“像”A′（半透明，在镜后对称处）
    const eye = new THREE.Vector3();
    const { width, height } = glass.geometry.parameters;
    const corners = [[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([x, y]) =>
      new THREE.Vector3(x * width / 2, y * height, 0));
    const clipPlanes = corners.map(() => new THREE.Plane());
    const imageCenter = new THREE.Vector3();
    const sizes = [0.07, 0.05];
    const A = candle({ height: sizes[0], r: 0.008, color: 0xf0e6d2 });
    const B = candle({ height: sizes[0], r: 0.008, color: 0xf0e6d2 });
    B.flame.setOn(false);
    const img = candle({ height: sizes[0], r: 0.008, color: 0xf0e6d2 });
    // 虚像不向场景投光、投影。烛身、火焰和光晕共用玻璃板边缘的裁切面。
    img.flame.remove(...img.flame.children.filter((o) => o.isLight));
    img.traverse((o) => {
      if (!o.material) return;
      o.castShadow = false;
      o.material = o.material.clone();
      o.material.transparent = true;
      o.material.opacity = 0.42;
      o.material.depthWrite = false;
      o.material.clippingPlanes = clipPlanes;
    });
    img.renderOrder = 4;
    group.add(A, B, img);

    // 光屏（可以放到像的位置上）
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.003), paint(0xfbfaf6));
    screen.position.set(0, 0.04, -0.3);
    screen.visible = false;
    group.add(screen);

    // 刻度尺：平放在白纸上，和镜面垂直，0 刻度对着镜面那条线。可以左右拖，靠到纸上的记号旁边去量
    const RL = 0.34, RW = 0.026;
    const rulerTex = canvasTex(256, 2048, (g, w, h) => {
      g.fillStyle = '#f3e3b5'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#2b2f3a'; g.fillStyle = '#2b2f3a'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center';
      const px = h / (RL * 1000);                       // 每毫米多少像素
      for (let mm = -170; mm <= 170; mm++) {
        const y = h / 2 - mm * px, cm = mm % 10 === 0, half = mm % 5 === 0;
        g.lineWidth = cm ? 4 : 2;
        g.beginPath(); g.moveTo(0, y); g.lineTo(cm ? 80 : half ? 56 : 36, y); g.stroke();
        if (cm && mm) { g.save(); g.translate(120, y); g.rotate(Math.PI / 2); g.fillText(String(Math.abs(mm / 10)), 0, 10); g.restore(); }
      }
      g.fillStyle = '#c0392b'; g.fillRect(0, h / 2 - 3, w, 6);
    });
    const ruler = new THREE.Mesh(new THREE.BoxGeometry(RW, 0.002, RL), [0, 0, new THREE.MeshLambertMaterial({ map: rulerTex }), 0, 0, 0].map((m) => m || paint(0xe2cf98)));
    ruler.position.set(0.15, 0.0018, 0);
    group.add(ruler);
    const tR = tag('المسطرة', 'pill').loc(group, 0.15, 0.01, 0.16);
    const tA = tag('الشمعة A', 'pill'), tB = tag('الشمعة B', 'pill'), tImg = tag('خيال A', 'pill');
    const S = { ax: 0.02, az: 0.09, bx: -0.05, bz: 0.13, size: 0, screen: false, rows: [], sizeTried: new Set([0]) };
    let G = null;

    const layout = () => {
      A.position.set(S.ax, 0, S.az);
      img.position.set(S.ax, 0, -S.az);
      // 放光屏时，蜡烛 B 拿开放到一边
      if (S.screen) B.position.set(-0.15, 0, -0.14); else B.position.set(S.bx, 0, -S.bz);
      const err = Math.hypot(S.bx - S.ax, S.bz - S.az);
      const ok = err < 0.006 && !S.screen;
      screen.visible = S.screen;
      if (S.screen) screen.position.set(S.ax, 0.045, -S.az);
      tA.loc(group, S.ax, sizes[S.size] + 0.045, S.az);
      tB.loc(group, S.bx, 0.12, -S.bz).text(ok ? 'الشمعة B ✓ تنطبق على الخيال' : 'الشمعة B').show(!S.screen);
      tImg.loc(group, S.ax, sizes[S.size] + 0.045, -S.az);
      if (G) {
        G.out.set('a', S.az * 100, 1); G.out.set('b', S.bz * 100, 1);
        G.out.set('ok', ok ? 'انطبقت ✓' : err < 0.02 ? 'أوشكت أن تنطبق' : 'لم تنطبق');
        G.canRecord(ok);
      }
      return ok;
    };
    const setSize = (k) => {
      S.size = k;
      for (const c of [A, B, img]) c.setHeight(sizes[k]);
      S.sizeTried.add(k);
      if (S.sizeTried.size > 1) G?.goal.done('size');
      layout();
    };
    layout();

    const pointer = draggable(group, [
      { obj: B, plane: 'xz', keepOffset: true, onDrag: (p) => {
        S.bx = clamp(p.x, -0.15, 0.15); S.bz = clamp(-p.z, 0.02, 0.16); G?.drop();
        // 靠得很近时吸附（手感）
        if (Math.hypot(S.bx - S.ax, S.bz - S.az) < 0.008) { S.bx = S.ax; S.bz = S.az; }
        layout();
      } },
      { obj: A, plane: 'xz', keepOffset: true, onDrag: (p) => { S.ax = clamp(p.x, -0.12, 0.12); S.az = Math.round(clamp(p.z, 0.03, 0.16) * 200) / 200; G?.drop(); layout(); } },     // A 放在半厘米的位置上，方便读
      { obj: ruler, plane: 'xz', offset: 0.0018, keepOffset: true, hint: 'اسحب المسطرة يميناً ويساراً، وضعها بجانب العلامة على الورقة', onDrag: (p) => { ruler.position.x = clamp(p.x, -0.16, 0.16); tR.loc(group, ruler.position.x, 0.01, 0.16); } },
    ]);

    return {
      group,
      size: { w: 0.36, d: 0.36, h: 0.16 },
      view: { elev: 24, azim: -8, lookY: 0.3, lookZ: -0.02, margin: 1.3 },
      card: false,
      pointer,
      mount(ui) {
        const out = readout([{ key: 'a', label: 'بعد الشمعة A عن سطح المرآة', unit: 'cm', secret: true }, { key: 'b', label: 'بعد الشمعة B عن سطح المرآة', unit: 'cm', secret: true }, { key: 'ok', label: 'B والخيال', span: true }]);
        const size = seg('طول الشمعة', ['شمعة طويلة', 'شمعة قصيرة'], (_, k) => setSize(k));
        const behindBtn = buttons([{ text: 'دُر إلى خلف اللوح الزجاجي، وانظر إلى الحاجز مباشرة', ghost: true, onClick: () => setBehind(!S.behind) }]);
        behindBtn.el.hidden = true;
        const setBehind = (on) => {
          S.behind = on;
          if (on) {
            look([S.ax, 0.045, -S.az], [0.35, 0.25, -1], 0.36, () => setBehind(false));
            ui.status('عندما تنظر إلى الحاجز مباشرة من خلف اللوح الزجاجي: <b>لا شيء</b> على الحاجز. فالحاجز لا يلتقط هذا الخيال؛ والخيال في المرآة المستوية <b>وهمي</b>.');
            G.goal.done('screen');
          } else { back(); if (S.screen) ui.status('عُد إلى الأمام، وانظر عبر اللوح الزجاجي: ما زال الخيال في موضع الحاجز. لكن هل هو فعلاً على الحاجز؟'); }
          behindBtn.btns[0].textContent = on ? '↩ عُد إلى الأمام، وانظر عبر اللوح الزجاجي' : 'دُر إلى خلف اللوح الزجاجي، وانظر إلى الحاجز مباشرة';
          layout();
        };
        const scr = seg('في موضع الخيال', ['ضع الشمعة B', 'ضع الحاجز'], (_, k) => {
          S.screen = k === 1; behindBtn.el.hidden = !S.screen;
          if (!S.screen && S.behind) setBehind(false);
          layout();
          if (S.screen) ui.status('خذ الشمعة B، وضع حاجزاً في موضع الخيال. إذا نظرت عبر اللوح الزجاجي يبدو الخيال ما زال هناك؛ فهل التقطه الحاجز؟');
        });
        const tb = table(['الرقم', 'بعد الشمعة عن المرآة المستوية \u2066/cm\u2069', 'بعد خيال الشمعة عن المرآة المستوية \u2066/cm\u2069'], { note: 'جدول القياس. وتبقى على الورقة علامات موضعي A وB في كل مرة.' });
        const rec = buttons([{ text: 'سجّل الموضعين على الورقة', onClick: () => {
          if (G.busy()) return ui.status('قِس المسافتين لهذه المرة أولاً.');
          if (!layout()) return ui.status('حرّك الشمعة B أولاً، لتنطبق تماماً على خيال A.');
          if (S.rows.some((r) => Math.abs(r - S.az) < 0.01)) return ui.status('جرّب بعداً آخر: حرّك الشمعة A إلى الأمام أو الخلف قليلاً.');
          S.rows.push(S.az);
          marks.push({ x: S.ax, z: S.az, zb: S.bz, color: ['#d33a2c', '#2f6fd0', '#2e9b4f', '#a24bd0'][marks.length % 4], n: marks.length + 1 });
          paintPaper();
          // 纸上有了记号，学生自己用刻度尺量两段距离
          G.measure({ n: S.rows.length, a: +(S.az * 100).toFixed(1), b: +(S.bz * 100).toFixed(1) });
        } }]);
        const mq = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => mAnswer(j) })));
        mq.el.hidden = true;
        let mcur = null;
        const mAsk = () => {
          const v = mcur.step === 'a' ? mcur.a : mcur.b;
          mcur.opts = [...new Set([v, v + 1, v - 1])].sort(() => Math.random() - 0.5);
          mq.btns.forEach((b, k) => { b.hidden = k >= mcur.opts.length; b.textContent = `${mcur.opts[k].toFixed(1)} cm`; });
          mq.el.hidden = false;
          ui.status(`رُسمت على الورقة علامات المرة ${mcur.n}. <b>اسحب المسطرة إلى جانب العلامة</b> (صفرها مقابل خط سطح المرآة) وقِس: كم بعد ${mcur.step === 'a' ? 'الشمعة A' : 'الشمعة B (الخيال)'} عن سطح المرآة؟`);
        };
        const mAnswer = (j) => {
          if (!mcur) return;
          const v = mcur.step === 'a' ? mcur.a : mcur.b;
          if (mcur.opts[j] !== v) return ui.status('قِس مرة أخرى: من خط سطح المرآة (الخط الأحمر على المسطرة، والصفر) حتى العلامة، وكل قسم صغير \u20661 mm\u2069. ويمكنك النقر على «اقترب من المسطرة».');
          if (mcur.step === 'a') { mcur.step = 'b'; return mAsk(); }
          mq.el.hidden = true;
          tb.add([mcur.n, mcur.a.toFixed(1), mcur.b.toFixed(1)]);
          out.reveal('a'); out.reveal('b');
          if (tb.rows.length >= 3) G.goal.done('rows');
          ui.status(`سُجّل: بعد A عن سطح المرآة \u2066${mcur.a.toFixed(1)} cm\u2069، وبعد الخيال عن سطح المرآة \u2066${mcur.b.toFixed(1)} cm\u2069. ${tb.rows.length < 3 ? 'حرّك الشمعة A، وجِد الخيال مرة أخرى.' : 'قارن المجموعات الثلاث في الجدول.'}`);
          mcur = null;
        };
        const nearR = buttons([{ text: 'اقترب من المسطرة', ghost: true, onClick: () => look([ruler.position.x, 0, mcur ? (mcur.step === 'a' ? mcur.a : -mcur.b) / 200 : 0], [0.1, 1, 0.3], 0.3, () => back()) }]);
        ui.controls.append(note('اسحب الشمعة B في الخلف، لتنطبق تماماً على خيال A؛ ويمكنك أيضاً سحب الشمعة A. وبعد تسجيل الموضعين، <b>اسحب المسطرة</b> إلى جانب العلامة على الورقة وقِس البعد.'), out.el, rec.el, mq.el, nearR.el, size.el, scr.el, behindBtn.el);
        ui.data.append(tb.el);
        G = { busy: () => !!mcur, measure: (m) => { mcur = { ...m, step: 'a' }; mAsk(); }, drop: () => { if (mcur) { mcur = null; mq.el.hidden = true; S.rows.pop(); marks.pop(); paintPaper(); ui.status('تحركت الشمعة، فأُلغيت علامات المرة السابقة. اجعل B تنطبق على الخيال من جديد، ثم سجّل مرة أخرى.'); } }, out, canRecord: (ok) => { rec.btns[0].disabled = !ok; }, goal: goals(ui, [['rows', 'جِد الخيال في 3 مواضع مختلفة وسجّله'], ['size', 'استبدل بها شمعة مختلفة الطول'], ['screen', 'ضع الحاجز، ثم دُر إلى خلف اللوح الزجاجي وانظر إلى الحاجز مباشرة']]) };
        ui.status('رُئي خيال A خلف اللوح الزجاجي. اسحب الشمعة B لتجده.');
        layout();
      },
      update(dt, t) {
        // 按镜头所在的一侧判断，拖动绕行和按钮切换机位都走这里。
        const front = group.worldToLocal(camera.getWorldPosition(eye)).z > 0;
        img.visible = front;
        let throughGlass = false;
        if (front) {
          // 每条板边和视点确定一个裁切面，四个面只保留透过玻璃轮廓看到的部分。
          imageCenter.copy(img.position).y += sizes[S.size] / 2;
          group.localToWorld(imageCenter);
          for (let i = 0; i < corners.length; i++) {
            clipPlanes[i].setFromCoplanarPoints(eye, corners[(i + 1) % 4], corners[i])
              .applyMatrix4(group.matrixWorld);
          }
          throughGlass = clipPlanes.every((plane) => plane.distanceToPoint(imageCenter) >= 0);
        }
        tImg.show(throughGlass || (!front && S.screen)).text(S.screen ? (front ? 'عبر الزجاج: ما زال الخيال هنا على الحاجز' : 'لا شيء على الحاجز') : 'خيال A');
        A.flame.update(t); B.flame.update(t + 0.3); img.flame.update(t);
      },
    };
  },
};
