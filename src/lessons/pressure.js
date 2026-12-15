// 图9.1-3 压力和受力面积对海绵形变的影响。小桌放在软海绵上：甲 桌腿朝下；乙 桌腿朝下、桌面上放一个钩码；丙 桌面朝下、上面放一个钩码。
// 海绵的凹陷深度和压强 p = F/S 成正比（近似）。海绵上表面是一张细分的网格，压在下面的部分按压强凹下去，周围平滑过渡。
import * as THREE from 'three';
import { seg, goals, note, table, readout, buttons } from './kit/ui.js';
import { canvasTex, hookWeight } from './kit/props.js';
import { draggable } from './kit/interact.js';
import { paint, inked } from '../live/ink.js';

const SW = 0.22, SD = 0.14, SH = 0.05;      // 海绵
const TW = 0.09, TD = 0.066, LEG = 0.045, LW = 0.009;     // 小桌：桌面、桌腿
const GT = 1, GW = 2;                        // 小桌重 1 N，钩码重 2 N
const KS = 4.2e5;                            // 海绵的“软硬”：凹陷深度 = p / KS（米）
const S_LEGS = 4 * LW * LW, S_TOP = TW * TD;

export default {
  id: 'pressure',
  fig: '',
  title: 'أثر قوة الضغط ومساحة السطح في تشوّه الإسفنج',
  stampText: 'رصد',
  predict: {
    q: 'نضع على الطاولة الصغيرة ثقلاً واحداً نفسه. إذا وُضعت الطاولة على الإسفنج <b>وأرجلها نحو الأسفل</b>، ثم <b>وسطحها نحو الأسفل</b>،<br>ففي أي مرة يتقعّر الإسفنج أكثر؟',
    hint: 'تجارب إضافية · الموائع',
    options: ['الأرجل نحو الأسفل', 'السطح نحو الأسفل', 'التقعّر نفسه'],
    answer: 0,
  },
  conclusion: {
    page: 45, rect: [62, 393, 360, 560],       // 课本第 41 页
    quote: 'تبيّن نتيجة التجربة أن تشوّه الإسفنج تحت تأثير قوة الضغط لا يتعلق بشدة قوة الضغط فقط، بل يتعلق أيضاً بمساحة السطح الذي تؤثر فيه. وفي الفيزياء نسمّي نسبة شدة قوة الضغط المؤثرة في جسم إلى مساحة السطح الذي تؤثر فيه: الضغط.',
    formula: '<i>p</i> = <i>F</i> / <i>S</i>',
    why: '(أ) و(ب): مساحة السطح واحدة (الأرجل الأربع في الحالتين)، وقوة الضغط في (ب) أكبر، فيتقعّر الإسفنج أكثر. (ب) و(ج): قوة الضغط واحدة (الطاولة الصغيرة وثقل واحد)، ومساحة السطح في (ج) أكبر بكثير، فلا يكاد يُرى تقعّر في الإسفنج. لذا فأثر قوة الضغط (درجة تشوّه الإسفنج) يتعلق بقوة الضغط وبمساحة السطح كليهما؛ فكلما كبرت قوة الضغط وصغرت مساحة السطح كان الأثر أوضح. وهذا هو الضغط \u2066p = F/S\u2069.',
    src: 'تجارب إضافية · الموائع',
  },

  create({ tag }) {
    const group = new THREE.Group();
    // ---- 海绵：侧面是盒子，上表面是一张会凹下去的网格 ----
    const spongeTex = canvasTex(512, 320, (g, w, h) => {
      g.fillStyle = '#efc94c'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 520; i++) { const r = 1.5 + Math.random() * 5; g.fillStyle = `rgba(${170 + Math.random() * 40},${120 + Math.random() * 30},20,${0.25 + Math.random() * 0.35})`; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, r, r * 0.8, 0, 0, 7); g.fill(); }
    });
    const side = new THREE.MeshLambertMaterial({ map: spongeTex });
    const box = inked(new THREE.Mesh(new THREE.BoxGeometry(SW, SH, SD), [side, side, new THREE.MeshBasicMaterial({ visible: false }), side, side, side]), { width: 1.2 });
    box.position.y = SH / 2;
    group.add(box);
    const NX = 110, NZ = 70;
    const topGeo = new THREE.PlaneGeometry(SW, SD, NX, NZ);
    topGeo.rotateX(-Math.PI / 2);
    const top = new THREE.Mesh(topGeo, new THREE.MeshLambertMaterial({ map: spongeTex }));
    top.position.y = SH;
    group.add(top);
    const base = topGeo.attributes.position.array.slice();

    // ---- 小桌 ----
    const tbl = new THREE.Group();
    const steel = paint(0x8fc2d6);
    const plate = inked(new THREE.Mesh(new THREE.BoxGeometry(TW, 0.004, TD), steel), { width: 1.2 });
    plate.position.y = LEG + 0.002;
    tbl.add(plate);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const l = inked(new THREE.Mesh(new THREE.BoxGeometry(LW, LEG, LW), steel), { width: 1 });
      l.position.set(sx * (TW / 2 - LW), LEG / 2, sz * (TD / 2 - LW));
      tbl.add(l);
    }
    group.add(tbl);
    const weights = [hookWeight({ r: 0.012, h: 0.022 }), hookWeight({ r: 0.012, h: 0.022 })];
    weights.forEach((w) => group.add(w));
    const dTag = tag('', 'pill');

    const S = { flip: false, n: 0, d: 0, seen: new Map(), asked: {}, settle: 0, on: [], drag: null, dragPos: new THREE.Vector3(), flipT: 1 };   // on：放在小桌上的钩码；flipT 0→1 是翻转动画
    let W = null;
    const F = () => GT + GW * S.n, area = () => (S.flip ? S_TOP : S_LEGS), target = () => F() / area() / KS;
    // 接触区域（局部 xz 上的矩形）
    const rects = () => S.flip ? [[-TW / 2, TW / 2, -TD / 2, TD / 2]] : [-1, 1].flatMap((sx) => [-1, 1].map((sz) => { const cx = sx * (TW / 2 - LW), cz = sz * (TD / 2 - LW); return [cx - LW / 2, cx + LW / 2, cz - LW / 2, cz + LW / 2]; }));
    const deform = () => {
      const pos = topGeo.attributes.position, R = rects(), fall = S.flip ? 0.018 : 0.014;
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3], z = base[i * 3 + 2];
        let k = 0;
        for (const [x0, x1, z0, z1] of R) {
          const dx = Math.max(x0 - x, 0, x - x1), dz = Math.max(z0 - z, 0, z - z1), dd = Math.hypot(dx, dz);
          k = Math.max(k, dd === 0 ? 1 : Math.max(0, 1 - dd / fall) ** 2);
        }
        pos.setY(i, -S.d * k);
      }
      pos.needsUpdate = true;
      topGeo.computeVertexNormals();
    };
    const layout = () => {
      // 小桌：腿朝下时腿底陷进海绵 d；桌面朝下时桌面陷进 d
      // 翻转动画：绕桌子中心转半圈，同时抬起来一点
      const t = S.flip ? S.flipT : 1 - S.flipT, e = t * t * (3 - 2 * t);
      const yUp = SH - S.d, yDn = SH - S.d + LEG + 0.004;
      tbl.rotation.x = Math.PI * e;
      tbl.position.set(0, yUp + (yDn - yUp) * e + Math.sin(Math.PI * e) * 0.04, 0);
      const topY = S.flip ? SH - S.d + 0.004 : SH - S.d + LEG + 0.004;     // 钩码放的那个面
      S.n = S.on.length;
      S.on.forEach((w, i) => w.position.set((i - (S.n - 1) / 2) * 0.03, topY + w.height + (S.flipT < 1 ? 0.06 : 0), 0));
      let k = 0;
      weights.forEach((w) => { if (w === S.drag) w.position.copy(S.dragPos); else if (!S.on.includes(w)) { w.position.set(SW / 2 + 0.03 + k * 0.032, w.height, 0.02); k++; } });
      dTag.loc(group, SW / 2 - 0.02, SH + 0.02, SD / 2).text(`التقعّر نحو \u2066${(S.d * 1000).toFixed(1)} mm\u2069`);
    };
    deform(); layout();
    // 直接动手：拖钩码放到小桌上 / 拿下来；点小桌把它翻过来
    const pointer = draggable(group, [
      ...weights.map((w) => ({ obj: w, plane: 'xy', offset: 0, keepOffset: true, hint: () => (S.on.includes(w) ? 'اسحبه بعيداً لتنزعه' : 'اسحبه إلى الطاولة الصغيرة'),
        onStart: () => { S.on = S.on.filter((x) => x !== w); S.drag = w; S.dragPos.copy(w.position); S.settle = 0; },
        onDrag: (p) => S.dragPos.copy(p),
        onEnd: () => { S.drag = null; if (Math.abs(S.dragPos.x) < TW / 2 + 0.01 && S.dragPos.y > SH && S.dragPos.y < SH + LEG + 0.09) { S.on.push(w); S.settle = 0; } } })),
    ], { tip: tag('', 'pill'), taps: [{ obj: tbl, hint: () => (S.flip ? 'انقر: أعِدها (الأرجل نحو الأسفل)' : 'انقر: اقلب الطاولة الصغيرة (السطح نحو الأسفل)'), onTap: () => { if (S.flipT < 1) return; S.flip = !S.flip; S.flipT = 0; S.settle = 0; } }] });
    const name = () => (S.flip ? '(ج)' : S.n ? '(ب)' : '(أ)');

    return {
      group,
      pointer,
      size: { w: 0.36, d: 0.16, h: 0.1 },
      view: { elev: 24, azim: 0, lookY: 0.35, margin: 1.15 },
      mount(ui) {
        const out = readout([{ key: 'f', label: 'قوة الضغط F', unit: 'N' }, { key: 's', label: 'مساحة السطح S', unit: 'cm²' }, { key: 'd', label: 'تقعّر الإسفنج (قيمة محاكاة)', unit: 'mm' }]);
        const tb = table(['', 'الطاولة الصغيرة', 'قوة الضغط \u2066F/N\u2069', 'مساحة السطح', 'تقعّر الإسفنج'], { note: 'عدد المليمترات للتقعّر قيمة محاكاة مقدّرة بحسب ليونة الإسفنج؛ والكتاب يقارن فقط «عميق وضحل».' });
        const flip = seg('الطاولة الصغيرة', ['الأرجل نحو الأسفل', 'السطح نحو الأسفل'], (_, k) => { if (!!k !== S.flip && S.flipT >= 1) { S.flip = !!k; S.flipT = 0; S.settle = 0; } });
        const nw = seg('الثقل على الطاولة', ['لا شيء', 'ثقل واحد', 'ثقلان'], (_, k) => { S.on = weights.slice(0, k); S.settle = 0; });
        S.sync = () => { flip.set(S.flip ? 1 : 0); nw.set(S.on.length); };
        ui.controls.append(flip.el, nw.el, note('ويمكنك التنفيذ بيدك مباشرة: <b>اسحب الثقل المجاور إلى الطاولة الصغيرة</b> (واسحبه بعيداً لتنزعه)؛ و<b>انقر على الطاولة الصغيرة</b> لتقلبها.'), out.el, note('ثقل الطاولة الصغيرة \u20661 N\u2069، وثقل كل ثقل \u20662 N\u2069. للطاولة 4 أرجل، مساحة قاعدة كل منها \u20660.81 cm²\u2069؛ ومساحة سطحها \u206659 cm²\u2069.'));
        ui.data.append(tb.el);
        const cq = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        cq.el.hidden = true;
        ui.controls.prepend(cq.el);
        const CMP = {
          ab: { q: 'قارن (أ) و(ب): <b>مساحة السطح واحدة</b> (الأرجل نحو الأسفل في الحالتين)، وقوة الضغط في (ب) أكبر. انظر إلى الإسفنج:', opts: ['كلما كبرت قوة الضغط، ازداد تقعّر الإسفنج', 'كلما كبرت قوة الضغط، قلّ تقعّر الإسفنج', 'التقعّر نفسه، ولا علاقة له بقوة الضغط'], ok: 'صحيح: عند تساوي مساحة السطح، <b>كلما كبرت قوة الضغط</b> كان أثرها أوضح. اقلب الآن الطاولة الصغيرة (السطح نحو الأسفل)، وأبقِ ثقلاً واحداً.' },
          bc: { q: 'قارن (ب) و(ج): <b>قوة الضغط واحدة</b> (ثقل واحد في الحالتين)، وفي (ج) السطح نحو الأسفل، فمساحة السطح كبيرة. انظر إلى الإسفنج:', opts: ['كلما صغرت مساحة السطح، ازداد تقعّر الإسفنج', 'كلما كبرت مساحة السطح، ازداد تقعّر الإسفنج', 'التقعّر نفسه، ولا علاقة له بمساحة السطح'], ok: 'صحيح: عند تساوي قوة الضغط، <b>كلما صغرت مساحة السطح</b> كان أثرها أوضح.' },
        };
        W = { askCmp: (id) => {
          const c = CMP[id], sh = [0, 1, 2].sort(() => Math.random() - 0.5);
          cq.btns.forEach((b, j) => { b.textContent = c.opts[sh[j]]; b.onclick = () => { if (sh[j]) return ui.status('انظر مرة أخرى إلى تقعّر الإسفنج في هذين السطرين من الجدول، وإلى ما يختلف بين المرتين.'); cq.el.hidden = true; W.goal.done(id); ui.status(c.ok); }; });
          cq.el.hidden = false; ui.status(c.q);
        }, out, tb, status: (m) => ui.status(m), goal: goals(ui, [['ab', 'قارن (أ) و(ب): مساحة السطح واحدة، وقوة الضغط مختلفة'], ['bc', 'قارن (ب) و(ج): قوة الضغط واحدة، ومساحة السطح مختلفة']]) };
        ui.status('الحالة (أ): الطاولة الصغيرة على الإسفنج وأرجلها نحو الأسفل. <b>اسحب</b> ثقلاً <b>إلى الطاولة الصغيرة</b> (الحالة ب)، ثم <b>انقر على الطاولة الصغيرة</b> لتقلبها (الحالة ج)، وقارن تقعّر الإسفنج.');
      },
      update(dt) {
        S.flipT = Math.min(1, S.flipT + dt * 1.6);
        S.sync?.();
        S.d += ((S.flipT < 1 ? 0 : target()) - S.d) * Math.min(1, dt * 5);
        S.settle += dt;
        deform(); layout();
        if (!W) return;
        W.out.set('f', F(), 0); W.out.set('s', area() * 1e4, 1); W.out.set('d', S.d * 1000, 1);
        if (S.settle > 1 && S.flipT >= 1 && !S.drag && !S.seen.has(`${S.flip}|${S.n}`)) {
          S.seen.set(`${S.flip}|${S.n}`, true);
          const lab = !S.flip && S.n === 0 ? '(أ)' : !S.flip && S.n === 1 ? '(ب)' : S.flip && S.n === 1 ? '(ج)' : '—';
          W.tb.add([lab, S.flip ? 'السطح نحو الأسفل' : 'الأرجل نحو الأسفل', F().toFixed(0), S.flip ? 'كبيرة (السطح)' : 'صغيرة (الأرجل الأربع)', `${(S.d * 1000).toFixed(1)} mm`], { highlight: false });
          const has = (f, n) => S.seen.has(`${f}|${n}`);
          // 有了能比较的两组，就让学生自己比
          if (has(false, 0) && has(false, 1) && !S.asked.ab) { S.asked.ab = true; W.askCmp('ab'); return; }
          if (has(false, 1) && has(true, 1) && !S.asked.bc) { S.asked.bc = true; W.askCmp('bc'); return; }
          W.status(`الحالة ${name()}: قوة الضغط \u2066${F()} N\u2069، و${S.flip ? 'سطح الطاولة' : 'الأرجل الأربع'} على الإسفنج، وتقعّر الإسفنج نحو \u2066${(S.d * 1000).toFixed(1)} mm\u2069. ${has(false, 0) && has(false, 1) && !has(true, 1) ? 'اقلب الآن الطاولة الصغيرة (السطح نحو الأسفل)، وأبقِ ثقلاً واحداً.' : ''}`);
        }
      },
      debug: { S, weights, tbl },
    };
  },
};
