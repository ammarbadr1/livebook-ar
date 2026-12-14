// 图4.2-3 探究光反射时的规律：平面镜平放，纸板 ENF 竖直立在镜面上，激光贴着纸板射到 O 点。
// 坐标：纸板在 xy 平面（z = 0），镜面是 y = 0，O 在原点，法线 ON 沿 +y。
import * as THREE from 'three';
import { seg, readout, buttons, table, goals, note, guard } from './kit/ui.js';
import { canvasTex } from './kit/props.js';
import { RayView, laserPen } from './kit/optics.js';
import { draggable, clamp, deg } from './kit/interact.js';
import { paint, inked, polyline } from '../live/ink.js';

const BW = 0.12, BH = 0.12, R = 0.105;
const PENS = ['#d33a2c', '#2f6fd0', '#2e9b4f', '#a24bd0', '#e08a1e'];

export default {
  id: 'reflection',
  fig: '',
  title: 'دراسة قانون انعكاس الضوء',
  predict: {
    q: 'نوجّه حزمة ضوئية ملاصقة للوح الورقي نحو النقطة O على مرآة مستوية.<br>إذا ازدادت زاوية الورود، فكيف تتغير زاوية الانعكاس؟',
    hint: 'الحرارة والضوء والصوت · انعكاس الضوء عن المرآة. تُقاس زاوية الورود i وزاوية الانعكاس r من الناظم ON',
    options: ['تصغر زاوية الانعكاس', 'تكبر زاوية الانعكاس أيضاً، وتساوي زاوية الورود دائماً', 'لا تتغير زاوية الانعكاس، فهي \u206645°\u2069 دائماً'],
    answer: 1,
  },
  conclusion: {
    quote: 'في الانعكاس يقع الشعاع المنعكس والشعاع الوارد والناظم في مستوٍ واحد؛ ويقع الشعاعان المنعكس والوارد على جانبي الناظم؛ وزاوية الانعكاس تساوي زاوية الورود.',
    why: 'هذا هو <b>قانون انعكاس الضوء</b>. إذا ثنينا اللوح NOF إلى الخلف لا نرى الشعاع المنعكس عليه؛ وهذا يدل على أن الشعاع المنعكس والشعاع الوارد والناظم في مستوٍ واحد. وإذا وجّهنا الضوء نحو المرآة بعكس الشعاع المنعكس الأصلي، فإنه ينعكس بعكس الشعاع الوارد الأصلي: <b>في الانعكاس يكون مسار الضوء عكوساً</b>.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, camera }) {
    const group = new THREE.Group();

    // 平面镜（镜面和实验台板顶面同高：画的时候让镜面略微靠前，免得两者重合闪烁）
    const mirror = inked(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.006, 0.16), [paint(0x9aa8b8), paint(0x9aa8b8), new THREE.MeshPhongMaterial({ color: 0xcfe3f2, shininess: 120, specular: 0xffffff, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 }), paint(0x9aa8b8), paint(0x9aa8b8), paint(0x9aa8b8)]));
    mirror.position.y = -0.003;
    mirror.userData.qaSupport = true;
    group.add(mirror);

    // 纸板（两半，各一张画布：量角刻度 + 笔迹）
    const half = (side) => {
      const tex = canvasTex(512, 512, () => {});
      const plain = paint(0xfbfaf5);
      const m = new THREE.Mesh(new THREE.BoxGeometry(BW, BH, 0.0008),
        [plain, plain, plain, plain, new THREE.MeshBasicMaterial({ map: tex }), plain]);
      m.position.set((side * BW) / 2, BH / 2, 0);
      const edge = polyline([new THREE.Vector3(-BW / 2, -BH / 2, 0), new THREE.Vector3(-BW / 2, BH / 2, 0), new THREE.Vector3(BW / 2, BH / 2, 0), new THREE.Vector3(BW / 2, -BH / 2, 0)], { width: 1.3 });
      m.add(edge);
      const pivot = new THREE.Group();
      pivot.add(m);
      group.add(pivot);
      return { tex, mesh: m, pivot, side };
    };
    const E = half(-1), F = half(1);
    const traces = [];   // { i, r, color, reverse }
    const paintBoard = () => {
      for (const b of [E, F]) {
        const g = b.tex.canvas.getContext('2d'), W = 512;
        g.fillStyle = '#fbfaf5'; g.fillRect(0, 0, W, W);
        // O 在画布底边：左半张的 O 在右下角，右半张在左下角
        const ox = b.side < 0 ? W : 0, oy = W, rr = (R / BW) * W;
        g.strokeStyle = 'rgba(40,50,70,.55)'; g.lineWidth = 2;
        g.beginPath(); g.arc(ox, oy, rr, b.side < 0 ? Math.PI : -Math.PI / 2, b.side < 0 ? -Math.PI / 2 : 0); g.stroke();
        g.fillStyle = 'rgba(40,50,70,.75)'; g.font = '22px sans-serif'; g.textAlign = 'center';
        for (let a = 0; a <= 90; a += 5) {
          const t = (a * Math.PI) / 180, dx = Math.sin(t) * b.side, dy = -Math.cos(t);
          const l = a % 10 === 0 ? 18 : 10;
          g.lineWidth = a % 10 === 0 ? 2.5 : 1.5;
          g.beginPath(); g.moveTo(ox + dx * rr, oy + dy * rr); g.lineTo(ox + dx * (rr - l), oy + dy * (rr - l)); g.stroke();
          if (a % 10 === 0 && a > 0 && a < 90) g.fillText(String(a), ox + dx * (rr - 34), oy + dy * (rr - 34) + 8);
        }
        // 法线
        g.setLineDash([12, 9]); g.strokeStyle = '#1d2433'; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, 0); g.stroke(); g.setLineDash([]);
        g.font = 'italic bold 34px "Times New Roman", serif'; g.fillStyle = '#1d2433';
        if (b.side < 0) { g.fillText('E', 30, 40); g.fillText('N', W - 24, 36); }
        else g.fillText('F', W - 30, 40);
        // 笔迹
        for (const tr of traces) {
          const a = (b.side < 0) !== tr.reverse ? tr.i : tr.r;
          const t = a * deg;
          g.strokeStyle = tr.color; g.lineWidth = 4;
          g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + Math.sin(t) * b.side * W * 1.4, oy - Math.cos(t) * W * 1.4); g.stroke();
        }
        b.tex.needsUpdate = true;
      }
    };
    paintBoard();
    const oLabel = tag('<i>O</i>', 'mag'); oLabel.el.style.color = '#1d2433';
    oLabel.loc(group, 0.006, -0.006, 0.01);

    // 激光笔
    const pen = laserPen();
    group.add(pen);
    const rays = new RayView({ width: 2.4, glow: 8 });
    const ghost = new RayView({ width: 1.2, glow: 0 });
    ghost.core.material.opacity = 0.25;
    group.add(rays.group, ghost.group);
    // 箭头沿可见光路贴在纸面内，避开 O 点的角度弧和外圈刻度。
    const arrowHead = () => polyline([
      new THREE.Vector3(-0.003, -0.006, 0),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.003, -0.006, 0),
    ], { width: 2.4, color: 0xd42622 });
    const incidentHead = arrowHead(), reflectedHead = arrowHead();
    group.add(incidentHead, reflectedHead);
    const tI = tag('', 'mag'), tR = tag('', 'mag');
    const arcI = new THREE.Group(), arcR = new THREE.Group();
    group.add(arcI, arcR);

    const observer = new THREE.Vector3();
    const S = { i: 40, fold: 0, reverse: false, rows: [] };
    let G = null;

    const layout = () => {
      const i = S.i * deg;
      // 入射光从哪一侧来
      const inSide = S.reverse ? 1 : -1;
      const start = { x: inSide * Math.sin(i) * R, y: Math.cos(i) * R };
      pen.position.set(start.x, start.y, 0.008);   // 笔身贴近纸板正面
      pen.rotation.z = Math.atan2(-start.y, -start.x);
      const outEnd = { x: -inSide * Math.sin(i) * R * 1.12, y: Math.cos(i) * R * 1.12 };
      F.pivot.rotation.y = S.fold * deg;          // 向后折：纸板 NOF 绕 ON 往后（离开看的人）转
      const folded = S.fold > 2;
      const toW = (x, y) => new THREE.Vector3(x, y, 0.0015);
      // 入射光总在不动的那半张纸上能看到（除非反向时入射在 F 上且 F 折了）
      const incOnPaper = !(S.reverse && folded);
      const outOnPaper = !(!S.reverse && folded);
      const vis = [], faint = [];
      (incOnPaper ? vis : faint).push({ pts: [start, { x: 0, y: 0 }], color: 0xff2a2a });
      (outOnPaper ? vis : faint).push({ pts: [{ x: 0, y: 0 }, outEnd], color: 0xff2a2a });
      rays.set(vis, toW);
      ghost.set(faint, toW);
      incidentHead.position.copy(toW(start.x * 0.65, start.y * 0.65));
      incidentHead.rotation.z = Math.atan2(start.x, -start.y);
      incidentHead.visible = incOnPaper;
      reflectedHead.position.copy(toW(outEnd.x * 0.65, outEnd.y * 0.65));
      reflectedHead.rotation.z = Math.atan2(-outEnd.x, outEnd.y);
      reflectedHead.visible = outOnPaper;
      // 角度弧
      for (const [grp, side] of [[arcI, inSide], [arcR, -inSide]]) {
        grp.clear();
        const pts = [];
        for (let k = 0; k <= 20; k++) { const t = (i * k) / 20; pts.push(new THREE.Vector3(side * Math.sin(t) * 0.035, Math.cos(t) * 0.035, 0.002)); }
        grp.add(polyline(pts, { color: 0xd4006c, width: 1.6 }));
      }
      arcI.visible = incOnPaper;
      arcR.visible = outOnPaper;
      tI.loc(group, inSide * Math.sin(i / 2) * 0.05, Math.cos(i / 2) * 0.05, 0.004).text(`<i>i</i> ${S.i}°`);
      tR.loc(group, -inSide * Math.sin(i / 2) * 0.05, Math.cos(i / 2) * 0.05, 0.004).text(S.rows.includes(S.i) ? `<i>r</i> ${S.i}°` : '<i>r</i> ?').show(outOnPaper);     // 反射角要学生自己从量角器上读
      if (G) {
        G.out.set('i', `${S.i}°`); G.out.set('r', outOnPaper ? `${S.i}°` : 'لا يُرى');
        if (folded) G.goal.done('fold');
        G.status(folded ? 'ثُني اللوح NOF إلى الخلف: <b>لا نرى</b> الشعاع المنعكس على اللوح.' : S.reverse ? 'يرد الضوء باتجاه الشعاع المنعكس الأصلي، فينعكس باتجاه الشعاع الوارد الأصلي.' : '');
      }
    };
    layout();

    const pointer = draggable(group, [
      { obj: pen, plane: 'xy', onDrag: (p) => { const side = S.reverse ? 1 : -1; S.i = Math.round(clamp(Math.atan2(side * p.x, Math.max(0.001, p.y)) / deg, 5, 85)); layout(); G?.sync(); } },
      { obj: F.mesh, plane: 'xz', onDrag: (p) => { S.fold = Math.round(clamp((Math.atan2(-p.z, Math.max(0.005, p.x)) / deg), 0, 80)); layout(); G?.syncFold(); } },
    ]);

    return {
      group,
      size: { w: 0.3, d: 0.18, h: 0.14 },
      view: { elev: 22, azim: 0, lookY: 0.4, margin: 1.12 },
      pointer,
      update() {
        S.guard?.check();
        const front = group.worldToLocal(camera.getWorldPosition(observer)).z > 0;
        tI.show(front && (!S.reverse || S.fold <= 2));
        tR.show(front && (S.reverse || S.fold <= 2));
        oLabel.show(front);
      },
      mount(ui) {
        const out = readout([{ key: 'i', label: 'زاوية الورود \u2066∠<i>i</i>\u2069' }, { key: 'r', label: 'زاوية الانعكاس \u2066∠<i>r</i>\u2069', secret: true }]);
        const ang = seg('زاوية الورود (ويمكنك سحب قلم الليزر)', ['20°', '30°', '40°', '50°', '60°', '70°'], (v) => { S.i = parseInt(v, 10); layout(); }, { value: 2 });
        const fold = seg('اللوح NOF', ['مفرود', 'مثني للخلف \u206630°\u2069', 'مثني للخلف \u206660°\u2069'], (_, k) => { S.fold = [0, 30, 60][k]; layout(); });
        const dir = seg('الضوء الوارد', ['يرد من جهة E', 'يرد بعكس الشعاع المنعكس الأصلي'], (_, k) => {
          S.reverse = k === 1; layout();
          if (S.reverse) G.goal.done('reverse');
        });
        const tb = table(['الرقم', '∠<i>i</i>', '∠<i>r</i>']);
        const btn = buttons([{ text: 'ارسم مسار الضوء، وسجّل الزاويتين', onClick: () => {
          if (S.fold > 2) return ui.status('افرد اللوح أولاً، حتى تستطيع رسم الشعاع المنعكس عليه.');
          if (S.reverse) return ui.status('عند التسجيل اجعل الضوء يرد من جهة E.');
          if (S.rows.includes(S.i)) return ui.status('سجّلت هذه الزاوية من قبل؛ غيّر زاوية الورود.');
          // 先让学生读反射角：量角器从法线 ON 量起
          const r = S.i, opts = [...new Set([r, 90 - r, r + 10])].sort(() => Math.random() - 0.5);
          pick.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `∠r = ${opts[j]}°`; b.onclick = () => {
            if (opts[j] !== r) return ui.status(opts[j] === 90 - r ? 'زاوية الانعكاس هي الزاوية بين الشعاع المنعكس و<b>الناظم ON</b>، وليست الزاوية مع سطح المرآة. ابدأ العدّ من ON.' : 'انظر مرة أخرى إلى أي تدريجة في المنقلة يقابل الشعاع المنعكس (مقيسةً من الناظم ON).');
            pick.el.hidden = true;
            S.rows.push(S.i);
            traces.push({ i: S.i, r: S.i, color: PENS[traces.length % PENS.length], reverse: false });
            paintBoard(); layout();
            tb.add([S.rows.length, `${S.i}°`, `${r}°`]);
            out.reveal('r');
            if (S.rows.length >= 3) G.goal.done('rows');
            ui.status(`رُسم مسار الضوء ${S.rows.length}: \u2066∠i = ${S.i}°\u2069، \u2066∠r = ${r}°\u2069. ${S.rows.length < 3 ? 'غيّر زاوية الورود وجرّب مرة أخرى.' : 'قارن ⁦∠i⁩ و⁦∠r⁩ في كل سطر.'}`);
          }; });
          pick.el.hidden = false; S.guard?.arm();
          ui.status('اقرأ من المنقلة <b>زاوية الانعكاس</b> \u2066∠r\u2069 (الزاوية بين الشعاع المنعكس والناظم ON):');
        } }]);
        const pick = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        pick.el.hidden = true;
        S.guard = guard(pick.el, () => `${S.i}|${S.fold}|${S.reverse}`, () => { ui.status('تغيّرت زاوية الورود أو اللوح، فأُلغي سؤال القراءة السابق.'); });     // 条件变了，待答的题作废
        ui.controls.append(ang.el, fold.el, dir.el, out.el, btn.el, pick.el, note('يمكن سحب قلم الليزر على امتداد المنقلة؛ ويمكنك أيضاً ثني اللوح NOF إلى الخلف بالفأرة مباشرة.'));
        ui.data.append(tb.el);
        G = {
          out, status: (m) => m && ui.status(m),
          goal: goals(ui, [['rows', 'ارسم مسار الضوء مرة عند كل من 3 زوايا ورود مختلفة'], ['fold', 'اثنِ اللوح NOF إلى الخلف'], ['reverse', 'اجعل الضوء يرد بعكس الشعاع المنعكس']]),
          sync: () => ang.set([20, 30, 40, 50, 60, 70].indexOf(S.i)),
          syncFold: () => fold.set(S.fold < 15 ? 0 : S.fold < 45 ? 1 : 2),
        };
        ui.status('احذر أن يدخل الليزر في العين. اسحب قلم الليزر، وانظر كيف يتغير الشعاع المنعكس.');
        layout();
      },
    };
  },
};
