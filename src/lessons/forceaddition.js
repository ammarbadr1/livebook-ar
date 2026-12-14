// 人教版必修一图 3.4-3。两次使用同一根橡皮条，以环心的平面位置判定作用效果。
import * as THREE from 'three';
import { paint } from '../live/ink.js';
import { canvasTex, woodBlock } from './kit/props.js';
import { forceMeter, FM } from './kit/forcemeter.js';
import { lessonBar } from './kit/lessonbar.js';
import { draggable, rayToLocal, clamp } from './kit/interact.js';
import { buttons, h, table } from './kit/ui.js';
import { qaFlow } from './kit/chemlesson.js';
import { balanceRing, FIXED, RUBBER_K, RUBBER_LENGTH, CORD_LENGTH } from './kit/ringforces.js';

const W = 0.87,
  D = 0.55,
  Y = 0.023,
  E = { x: FIXED.x + RUBBER_LENGTH, z: 0 },
  tol = 0.005;
const origin = { x: -0.365, z: 0.158 };
const dock = { x: 0.383, z: 0.234 };
const vec = (p, y = Y) => new THREE.Vector3(p.x, y, p.z);
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const shift = (p, d, length) => ({ x: p.x + length * d.x, z: p.z + length * d.z });
const colors = ['#346c86', '#a45539'],
  numbers = ['①', '②'];
const unit = (dx, dz) => {
  const length = Math.hypot(dx, dz) || 1;
  return { x: dx / length, z: dz / length };
};
const degrees = (a) => (a * 180) / Math.PI;
function included(dirs) {
  return degrees(Math.acos(clamp(dirs[0].x * dirs[1].x + dirs[0].z * dirs[1].z, -1, 1)));
}
function cord(parent, radius, color) {
  const n = 2,
    pieces = [];
  const geo = new THREE.CylinderGeometry(radius, radius, 1, 8),
    mat = paint(color),
    up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < n; i++) {
    const mesh = new THREE.Mesh(geo, mat);
    parent.add(mesh);
    pieces.push(mesh);
  }
  return (a, b, rest, side) => {
    const dx = b.x - a.x,
      dz = b.z - a.z,
      y0 = a.y ?? Y,
      dy = (b.y ?? Y) - y0,
      length = Math.hypot(dx, dy, dz),
      dir = unit(dx, dz);
    // 松弛时折向纸面一侧；折线两边总长仍为原长。
    const bend = (side * Math.sqrt(Math.max(0, rest ** 2 - length ** 2))) / 2;
    let prev = new THREE.Vector3(a.x, y0, a.z);
    for (let i = 1; i <= n; i++) {
      const t = i / n,
        s = bend * (1 - Math.abs(2 * t - 1)),
        v = new THREE.Vector3(a.x + t * dx - dir.z * s, y0 + t * dy, a.z + t * dz + dir.x * s),
        m = pieces[i - 1];
      const delta = v.clone().sub(prev);
      m.position.copy(prev).lerp(v, 0.5);
      m.scale.y = delta.length();
      if (m.scale.y > 0) m.quaternion.setFromUnitVectors(up, delta.normalize());
      prev = v;
    }
  };
}
function pickBox(w, h, d) {
  const obj = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ visible: false }));
  obj.userData.pick = true;
  return obj;
}

export default {
  id: 'forceaddition',
  fig: 'الصف التاسع · التجربة 3',
  title: 'دراسة تركيب قوتين متلاقيتين',
  stampText: 'استقصاء',
  predict: {
    q: 'قوتان معاً تشدّان الحلقة إلى النقطة O. نستبدل بهما قوة واحدة تشدّ الحلقة إلى النقطة O نفسها. ما علاقة شدة هذه القوة وحاملها بالقوتين؟',
    options: ['شدتها تساوي مجموع شدتي القوتين', 'شدتها واتجاهها تحددهما القوتان معاً', 'اتجاهها دائماً هو اتجاه القوة الأكبر'],
    answer: 1,
  },
  conclusion: {
    page: 77, rect: [63.78, 613.94, 378.79, 698.32],
    quote: 'بتكرار التجربة نجد أنه عند تركيب قوتين، إذا رسمنا متوازي أضلاع ضلعاه المتجاوران هما القطعتان الموجّهتان اللتان تمثلان القوتين، فإن القطر المحصور بين هذين الضلعين يمثّل شدة المحصلة واتجاهها. تُسمّى هذه القاعدة قاعدة متوازي الأضلاع.',
    why: 'الطرف الثابت للشريط المطاطي نفسه لا يتحرك، والحلقة تتوقف في المرتين عند النقطة O نفسها، فيكون استطالة الشريط واتجاهه متماثلين. عند توازن الحلقة يساوي المجموعُ المتجهي لقوتي المقياسين قوةَ المقياس الواحد. في القراءة وفي إعادة الحلقة إلى موضعها أخطاء، لذا قد يختلف قليلاً السهم المرسوم من قراءة المقياس الواحد عن القطر الناتج من الرسم.',
    src: 'المنهاج: الصف التاسع · الميكانيك والطاقة · التجربة 3 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const group = new THREE.Group(),
      board = woodBlock(W, 0.012, D);
    board.position.y = 0.006;
    group.add(board);
    const pixels = 3072,
      paperTex = canvasTex(pixels, Math.round((pixels * D) / W), () => {}),
      g = paperTex.canvas.getContext('2d');
    const paper = new THREE.Mesh(
      new THREE.PlaneGeometry(W - 0.008, D - 0.008),
      new THREE.MeshBasicMaterial({ map: paperTex }),
    );
    paper.rotation.x = -Math.PI / 2;
    paper.position.y = 0.0122;
    group.add(paper);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.007, 0.025, 20), paint(0x776451));
    pin.position.set(FIXED.x, 0.024, 0);
    group.add(pin);
    const ring = new THREE.Group();
    group.add(ring);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.0018, 8, 32), paint(0x4f6375, { unique: true, keep: true }));
    hoop.rotation.x = Math.PI / 2;
    ring.add(hoop);
    const pick = new THREE.Mesh(
      new THREE.SphereGeometry(0.016, 12, 8),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    pick.userData.pick = true;
    ring.add(pick);
    const elastic = cord(group, 0.0024, 0xaa794e);
    const meters = [0, 1].map((i) => {
      const mesh = forceMeter();
      group.add(mesh);
      const badge = new THREE.Mesh(
        new THREE.PlaneGeometry(0.022, 0.012),
        new THREE.MeshBasicMaterial({
          map: canvasTex(128, 70, (c, w, h) => {
            c.fillStyle = colors[i];
            c.fillRect(0, 0, w, h);
            c.fillStyle = '#fff';
            c.font = 'bold 58px sans-serif';
            c.textAlign = 'center';
            c.fillText(numbers[i], w / 2, 58);
          }),
        }),
      );
      badge.position.set(0, -0.184, 0.006);
      mesh.add(badge);
      const grip = pickBox(0.054, 0.217, 0.019);
      grip.position.y = -0.102;
      mesh.add(grip);
      const strings = new THREE.Group();
      group.add(strings);
      return {
        mesh, grip,
        strings,
        tie: cord(strings, 0.0011, i ? 0xa45539 : 0x346c86),
        handle: { x: 0, z: 0 },
        dir: { x: 1, z: 0 },
        force: 0,
      };
    });
    const meterRest = -meters[0].mesh.hookEnd + CORD_LENGTH + 0.009;

    const steps = [['pair', 'قياس القوتين المركِّبتين'], ['single', 'قياس القوة الواحدة المكافئة'], ['draw', 'المقارنة بالرسم'], ['repeat', 'التحقق بزاوية أخرى']];
    const rounds = [];
    const rows = table(['المجموعة', 'الزاوية', 'F₁ / N', 'F₂ / N', 'المقياس الواحد \u2066/ N\u2069', 'بالرسم \u2066/ N\u2069'], { note: '\u2066F₁\u2069 و\u2066F₂\u2069 والقوة الواحدة F كلها قراءات مقياس قوة محاكى.' });
    const calculation = h('p', { class: 'note' });
    for (const note of [rows.el.querySelector('.note'), calculation]) {
      note.style.color = '#594f40';
      note.style.fontSize = '14px';
    }
    const paperY = paper.position.y + 0.0004;
    const sheet = pickBox(0.28, 0.001, 0.20);
    sheet.position.set(-0.263, paperY, 0.145);
    const pen = pickBox(0.019, 0.001, 0.019);
    group.add(sheet, pen);
    let phase, point, mark, single, near, aim, ui, scale, pencil, returning, start, lifted;
    const guideLayer = new THREE.Group();
    guideLayer.position.y = paperY;
    group.add(guideLayer);
    const bar = lessonBar({ ...ctx, group: guideLayer, back: leave, steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => ui?.step === 1 ? aim : null })) });
    const penDot = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.0006, 20), paint(0x464b46));
    pen.add(penDot);
    const paperCorner = penDot.clone();
    paperCorner.position.set(-0.137, 0.0003, -0.093);
    sheet.add(paperCorner);
    const tip = ctx.tag('', 'pill');
    const field = h('input', { type: 'number', step: 'any', inputmode: 'decimal', required: true, style: 'width:5em;margin:0 .5em' });
    const headerPaper = h('style', {}, 'body.theme-day #hud-top .brand{background:#fff7e5;padding:5px 8px;border-radius:3px}');
    const fieldName = h('span');
    const form = h('form', { onsubmit(e) { e.preventDefault(); if (phase === 'measure') recordLength(); else recordGauge(); } },
      h('label', {}, fieldName, field), h('button', { type: 'submit', class: 'go', style: 'width:auto;margin:0' }, 'سجّل'));
    const enter = () => { if (ui?.step !== 1) ui?.go(1); };
    function say(text, obj) {
      const meter = meters.find(m => m.grip === obj);
      aim = meter ? (canRead(meters.indexOf(meter)) ? meter.mesh.pointer : meter.mesh.ring) : obj === pick ? hoop : obj || null;
      bar.say(text);
    }
    function initialHandles() {
      meters.forEach((m, i) => {
        const a = (i ? 1 : -1) * 0.43;
        m.handle = shift(E, { x: Math.cos(a), z: Math.sin(a) }, meterRest);
      });
    }
    function activeMeters() {
      return !lifted && ['pair', 'readPair', 'park'].includes(phase) ? meters : meters.slice(0, 1);
    }
    function equilibrium(active) {
      return balanceRing(active.length === 1 ? E : point, active.map(m => m.handle), meterRest, FM.PER_N);
    }
    function updateRig() {
      const active = activeMeters(), state = equilibrium(active);
      point = state.point;
      ring.position.set(point.x, Y, point.z);
      const along = unit(point.x - FIXED.x, point.z - FIXED.z);
      elastic(FIXED, { x: point.x - 0.009 * along.x, z: point.z - 0.009 * along.z }, RUBBER_LENGTH - 0.009, 1);
      meters.forEach((m, i) => {
        const attached = i < active.length;
        m.force = state.readings[i]?.force || 0;
        if (attached) m.dir = unit(m.handle.x - point.x, m.handle.z - point.z);
        const dir = m.dir;
        m.mesh.position.set(m.handle.x, Y, m.handle.z);
        m.mesh.quaternion.setFromRotationMatrix(
          new THREE.Matrix4().makeBasis(
            new THREE.Vector3(-dir.z, 0, dir.x),
            new THREE.Vector3(dir.x, 0, dir.z),
            new THREE.Vector3(0, 1, 0),
          ),
        );
        m.mesh.set(m.force);
        const end = { x: m.handle.x + dir.x * m.mesh.hookEnd, z: m.handle.z + dir.z * m.mesh.hookEnd };
        if (attached) {
          const rim = { x: point.x + 0.009 * dir.x, z: point.z + 0.009 * dir.z };
          m.tie(rim, end, CORD_LENGTH, i ? 1 : -1);
        } else {
          // 解下的是环端；短绳仍留在测力计的挂钩上，垂落到纸面。
          m.tie(
            {
              x: end.x - 0.025 * dir.x + 0.015 * dir.z,
              z: end.z - 0.025 * dir.z - 0.015 * dir.x,
              y: paper.position.y + 0.0012,
            },
            end,
            CORD_LENGTH,
            1,
          );
        }
      });
    }
    function paperPoint(p) {
      return [(p.x / (W - 0.008) + 0.5) * pixels, (p.z / (D - 0.008) + 0.5) * paperTex.canvas.height];
    }
    function line(a, b, color, width, dash = []) {
      const [x, y] = paperPoint(a),
        [u, v] = paperPoint(b);
      g.strokeStyle = color;
      g.lineWidth = width;
      g.setLineDash(dash);
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(u, v);
      g.stroke();
      g.setLineDash([]);
    }
    function label(text, p, color, size = 0.013) {
      g.font = '600 ' + Math.round(size * pixels / W) + 'px sans-serif';
      g.fillStyle = color;
      g.fillText(text, ...paperPoint(p));
    }
    function circle(p, r, color) {
      const [x, y] = paperPoint(p);
      g.beginPath();
      g.arc(x, y, r * pixels / (W - 0.008), 0, Math.PI * 2);
      g.strokeStyle = color;
      g.lineWidth = 3;
      g.stroke();
    }
    function cross(p, color) {
      line({ x: p.x - 0.014, z: p.z }, { x: p.x + 0.014, z: p.z }, color, 3);
      line({ x: p.x, z: p.z - 0.014 }, { x: p.x, z: p.z + 0.014 }, color, 3);
    }
    function arrow(a, b, color, width = 5, dash = []) {
      line(a, b, color, width, dash);
      const d = unit(b.x - a.x, b.z - a.z);
      const size = Math.min(0.005, distance(a, b) / 3);
      for (const side of [-1, 1]) {
        line(b, { x: b.x - size * (d.x - side * 0.55 * d.z), z: b.z - size * (d.z + side * 0.55 * d.x) }, color, width);
      }
    }
    const forceTip = i => shift(origin, mark.dirs[i], scale * mark.values[i]);
    const vertex = () => shift(forceTip(0), mark.dirs[1], scale * mark.values[1]);
    const gridSize = () => scale / 2;
    function atVertex(p) {
      const from = phase === 'side' ? forceTip(0) : origin;
      return distance(p, vertex()) <= Math.min(0.007, distance(from, vertex()) * 0.18);
    }
    function drawGraduations() {
      const end = vertex(), dir = unit(end.x - origin.x, end.z - origin.z);
      const normal = { x: -dir.z, z: dir.x };
      const zero = shift(origin, normal, 0.009);
      const tenths = Math.ceil(distance(origin, end) / gridSize() * 10) + 2;
      line(zero, shift(zero, dir, tenths * gridSize() / 10), '#71695d', 2);
      for (let i = 0; i <= tenths; i++) {
        const tick = shift(zero, dir, i * gridSize() / 10);
        line(tick, shift(tick, normal, i % 5 === 0 ? 0.004 : 0.002), '#71695d', 2);
        if (i % 10 === 0) {
          const p = shift(tick, normal, 0.012);
          const [x, y] = paperPoint(p);
          g.fillStyle = '#fffdf4';
          g.fillRect(x - 14, y - 24, 28, 28);
          g.textAlign = 'center';
          label(String(i / 10), p, '#534c42', 0.007);
          g.textAlign = 'start';
        }
      }
      line(end, shift(end, normal, 0.009), '#71695d', 2, [4, 3]);
    }
    const drawingPhase = () => phase === 'side' || phase === 'diagonal';
    function drawSheet() {
      const left = -0.406, right = -0.119, top = 0.048, bottom = 0.254;
      const [x, y] = paperPoint({ x: left, z: top }), [u, v] = paperPoint({ x: right, z: bottom });
      g.fillStyle = '#fffdf4';
      g.fillRect(x, y, u - x, v - y);
      g.strokeStyle = '#c0b7a2'; g.lineWidth = 3; g.strokeRect(x, y, u - x, v - y);
      for (let xx = left + gridSize(); xx < right; xx += gridSize())
        line({ x: xx, z: top + 0.034 }, { x: xx, z: bottom - 0.024 }, '#e8e6d9', 1.4);
      for (let zz = top + 0.034; zz <= bottom - 0.024; zz += gridSize())
        line({ x: left, z: zz }, { x: right, z: zz }, '#e8e6d9', 1.4);
      const groupNo = rounds.length + (phase === 'result' ? 0 : 1);
      label('المجموعة ' + groupNo + ' · تمثيل القوى', { x: left + 0.009, z: top + 0.022 }, '#534c42', 0.012);
      const key = { x: right - scale - 0.034, z: top + 0.016 };
      line(key, { x: key.x + scale, z: key.z }, '#534c42', 4);
      for (const dx of [0, gridSize(), scale])
        line({ x: key.x + dx, z: key.z - 0.002 }, { x: key.x + dx, z: key.z + 0.002 }, '#534c42', 3);
      label('1 N', { x: key.x + scale + 0.005, z: key.z + 0.003 }, '#534c42', 0.01);
      mark.values.forEach((value, i) => {
        if (value !== null) arrow(origin, forceTip(i), colors[i]);
      });
      if (single) arrow(origin, shift(origin, single.dir, single.value * scale), '#278063', 8);
      if (['diagonal', 'measure', 'result'].includes(phase)) {
        for (const i of [0, 1]) line(forceTip(i), vertex(), '#625d52', 3, [11, 8]);
      }
      if (phase === 'measure' || phase === 'result') arrow(origin, vertex(), '#383933', 3.8, [9, 8]);
      if (phase === 'measure' && near === 'paper') drawGraduations();
      if (drawingPhase() && near === 'paper') {
        const from = phase === 'side' ? forceTip(0) : origin;
        pen.position.copy(vec(from, paperY));
        circle(from, 0.004, phase === 'side' ? colors[0] : '#514941');
        if (pencil) {
          const snapped = atVertex(pencil);
          arrow(from, snapped ? vertex() : pencil, '#484640', 4, [9, 7]);
          if (snapped) circle(vertex(), 0.004, '#484640');
        }
      }
      label('O', { x: origin.x - 0.012, z: origin.z + 0.004 }, '#554c41', 0.011);
      [[colors[0], 'F₁'], [colors[1], 'F₂'], ['#278063', 'المقياس الواحد F'], ['#383933', 'القطر']].forEach(([color, name], i) => {
        if ((i === 2 && !single) || (i === 3 && phase !== 'result' && phase !== 'measure')) return;
        const a = { x: left + [0.009, 0.062, 0.113, 0.199][i], z: bottom - 0.011 };
        line(a, { x: a.x + 0.014, z: a.z }, color, 4, i === 3 ? [8, 5] : []);
        label(name, { x: a.x + 0.018, z: a.z + 0.004 }, color, 0.01);
      });
    }
    function drawPaper() {
      g.fillStyle = '#fff7e3'; g.fillRect(0, 0, pixels, paperTex.canvas.height);
      cross(E, '#938876');
      label('G', { x: FIXED.x - 0.007, z: -0.019 }, '#5f574c');
      label('E', { x: E.x - 0.006, z: -0.019 }, '#5f574c');
      pen.visible = drawingPhase() && near === 'paper';
      sheet.visible = !!mark;
      if (mark) {
        const color = '#a44432';
        cross(mark.o, color); circle(mark.o, 0.010, color);
        label('O', { x: mark.o.x + 0.008, z: mark.o.z + 0.022 }, color);
        mark.dirs.forEach((d, i) => line(mark.o, shift(mark.o, d, 0.058), colors[i], 3, [8, 7]));
        drawSheet();
      }
      if (phase === 'park' || (mark && phase !== 'readPair')) {
        const a = { x: dock.x - 0.215, z: dock.z - 0.026 }, b = { x: dock.x + 0.006, z: dock.z + 0.026 };
        for (const [c, d] of [[a, { x: b.x, z: a.z }], [{ x: b.x, z: a.z }, b], [b, { x: a.x, z: b.z }], [{ x: a.x, z: b.z }, a]])
          line(c, d, '#996c50', 3, [10, 7]);
        if (phase === 'park') label('②', { x: dock.x - 0.11, z: dock.z + 0.008 }, colors[1], 0.02);
      }
      paperTex.needsUpdate = true;
    }

    function guide(prefix = '') {
      const tell = (s, obj) => say(prefix + s, obj);
      if (phase === 'pair') {
        const i = meters.findIndex(m => m.force < 0.32);
        return i < 0 ? tell('الخيطان مشدودان. انقر على الحلقة لتعلّم النقطة O واتجاهي القوتين.', pick)
          : tell('اسحب المقياس ' + numbers[i] + ' نحو الخارج، ليُشدّ الخيطان مائلين وتبتعد الحلقة عن موضعها الأصلي E.', meters[i].grip);
      }
      if (typeof near === 'number') return tell('كل قسم صغير \u20660.2 N\u2069. اقرأ أقرب خط تدريج إلى المؤشر الأحمر، واكتبه في خانة القراءة.');
      if (phase === 'readPair') {
        const i = mark.values.findIndex(v => v === null);
        return tell('انقر على المقياس ' + numbers[i] + ' واقرأه، لتحديد طول سهم هذه القوة المركِّبة.', meters[i].grip);
      }
      if (phase === 'park') return tell('سُجّلت القوتان المركِّبتان. اسحب المقياس ② إلى الإطار المنقّط أسفل اليمين لتزيل قوته.', meters[1].grip);
      if (phase === 'release') return tell('قرّب المقياس ① نحو E حتى يرتخي الخيط ويعود المؤشر الأحمر إلى الصفر، ثم أفلته.', meters[0].grip);
      if (phase === 'single') return tell('اسحب المقياس ① وحده حتى يصبح مركز الحلقة فوق O، ثم أفلته؛ هكذا تعيد الأثر نفسه الذي أحدثه المقياسان معاً.', meters[0].grip);
      if (phase === 'readSingle') return tell('عاد مركز الحلقة إلى O، وطول الشريط المطاطي واتجاهه كما كانا مع المقياسين. انقر على المقياس ① لتقرأ القوة المكافئة.', meters[0].grip);
      if (drawingPhase() && near !== 'paper') return tell('رُسمت القوى الثلاث بمقياس رسم واحد. انقر على رسم القوى أسفل اليسار وقارن الأسهم الثلاثة.', sheet);
      if (phase === 'measure') return near === 'paper'
        ? tell('رأس القلم مثبّت على نقطة التقاطع. اقرأ طول القطر؛ كل قسم كبير مقسوم إلى عشرة أقسام صغيرة.')
        : tell('انقر على رسم القوى أسفل اليسار، وقِس طول القطر.', sheet);
      if (phase === 'side') return tell('اسحب من رأس السهم الأزرق ضلعاً موازياً للسهم البني، بالاتجاه نفسه والطول نفسه.', pen);
      if (phase === 'diagonal') return tell('صار كل ضلعين متقابلين متوازيين ومتساويين. اسحب من O إلى الرأس المقابل، وقارن بسهم المقياس الواحد الأخضر.', pen);
      if (phase === 'result' && near === 'paper' && rounds.length === 1)
        return tell(mark.comparison + 'عد إلى المنظر العام، وتحقق بزاوية أخرى.');
      if (rounds.length === 1) return tell('انقر على ورقة التسجيل أسفل اليسار لتبدأ مجموعة جديدة، وتحقق مما وجدته بزاوية مختلفة.', sheet);
      return tell(rounds.every(r => r.close) ? 'في المجموعتين، طول القطر واتجاهه قريبان مما قاسه المقياس الواحد. يمكنك الآن كشف الاستنتاج.'
        : 'انتهى قياس المجموعتين. قارن الفرق بين سهم المقياس الواحد والقطر، ثم انظر في الاستنتاج.');
    }
    function noteRing() {
      enter();
      const dirs = meters.map(m => ({ ...m.dir })), angle = included(dirs);
      const slack = meters.find(m => m.force < 0.32);
      if (slack) return say('انحراف أحد المؤشرين الأحمرين صغير جداً. اسحب هذا المقياس نحو الخارج حتى تتضح القراءتان.', slack.grip);
      if (angle < 16 || angle > 150) return say('الخيطان على استقامة واحدة تقريباً. غيّر اتجاه الشد واترك زاوية واضحة بينهما.', meters[1].grip);
      const along = unit(point.x - FIXED.x, point.z - FIXED.z);
      const net = (distance(point, FIXED) - RUBBER_LENGTH) * RUBBER_K;
      const hand = shift(point, along, meterRest + FM.PER_N * net);
      if (net > FM.MAX || meters.some(m => m.force > FM.MAX))
        return say('القوة كبيرة جداً، ومجال مقياس القوة لا يكفي. قرّب المقياس من الحلقة قليلاً ثم علّم O.', meters[0].grip);
      if (hand.x > 0.408 || Math.abs(hand.z) > 0.18)
        return say('النقطة O قريبة جداً من حافة الورقة، فلا يبقى للمقياس الواحد مجال للشد. قرّب المقياسين من الحلقة قليلاً وحاول مرة أخرى.', meters[0].grip);
      if (rounds.length && Math.abs(angle - rounds[0].angle) < 12)
        return say('الزاوية هذه المرة قريبة جداً من زاوية المجموعة السابقة. باعد بين الخيطين أو قرّبهما أكثر.', meters[1].grip);
      mark = { o: { ...point }, angle, dirs, values: [null, null] };
      scale = Math.min(0.077, 0.19 / (net + 0.25), 0.062 / Math.max(1, ...meters.map(m => Math.abs(m.dir.z) * (m.force + 0.1)), Math.abs(along.z) * (net + 0.15)));
      rows.add([String(rounds.length + 1), '≈' + Math.round(angle) + '°', '—', '—', '—', '—']);
      phase = 'readPair'; drawPaper(); guide('عُلّمت النقطة O واتجاها الخيطين.');
    }
    function leave() {
      near = null; pencil = null; form.hidden = true;
      bar.near(false); ctx.back(); drawPaper(); guide();
    }
    function openGauge(i) {
      near = i; ui.fold(false); bar.near(true); form.hidden = false;
      field.value = ''; fieldName.textContent = (phase === 'readSingle' ? 'المقياس الواحد F' : ['F₁', 'F₂'][i]) + ' / N';
      const m = meters[i], narrow = innerWidth <= 760;
      const center = group.worldToLocal(m.mesh.localToWorld(new THREE.Vector3(0, narrow ? -0.132 : m.mesh.hookEnd / 2, 0.005)));
      const dist = narrow ? 0.405 : (0.015 - m.mesh.hookEnd) * 1.94;
      ctx.look(center.toArray(), [-0.25 * m.dir.x, 1, -0.25 * m.dir.z], dist, leave);
      guide();
    }
    function recordGauge() {
      if (typeof near !== 'number') return;
      const m = meters[near], value = Number(field.value);
      if (!field.value.trim() || !Number.isFinite(value) || value < 0 || value > FM.MAX)
        return say('مجال هذا المقياس من 0 إلى \u20665 N\u2069، فاقرأ ضمن هذا المجال.');
      if (Math.abs(value * 5 - Math.round(value * 5)) > 1e-6)
        return say('كل قسم صغير \u20660.2 N\u2069؛ سجّل القسم الأقرب إلى المؤشر الأحمر.');
      if (Math.abs(m.force - value) > 0.100001)
        return say((value > m.force ? 'القراءة أكبر من الصحيح.' : 'القراءة أصغر من الصحيح.') + 'عُدّ من خط التدريج الطويل المرقّم نحو المؤشر الأحمر؛ كل قسم صغير \u20660.2 N\u2069.');
      const i = near, row = rows.rows[rounds.length].slice();
      const last = phase === 'readSingle';
      row[last ? 4 : 2 + i] = value.toFixed(1);
      rows.set(rounds.length, row);
      if (last) {
        single = { value, dir: { ...m.dir } };
        phase = 'side'; if (!rounds.length) bar.done('single');
      } else {
        mark.values[i] = value;
        if (mark.values.every(n => n !== null)) { phase = 'park'; if (!rounds.length) bar.done('pair'); }
      }
      leave();
      if (phase === 'readPair') guide('رُسم حسب القراءة السهم ' + ['الأزرق', 'البني'][i] + '.');
    }
    function openSheet() {
      if (phase === 'result' && rounds.length === 1) { startRound(); return; }
      near = 'paper'; bar.near(true); drawPaper();
      if (phase === 'measure') showLengthField();
      const narrow = innerWidth <= 760;
      ctx.look([narrow ? -0.253 : -0.263, paperY, narrow ? 0.187 : 0.151], [0, 1, 0.016], narrow ? 0.52 : 0.49, leave);
      guide();
    }
    function finishLine() {
      if (!pencil) return;
      const snapped = atVertex(pencil);
      pencil = null;
      if (!snapped) {
        drawPaper();
        return say(phase === 'side' ? 'هذا الضلع لا يساوي السهم البني أو لا يوازيه بعد. انظر إلى خطوط الشبكة وارسمه مرة أخرى من رأس السهم الأزرق.'
          : 'هذا الخط لا يصل إلى نقطة تقاطع الخطين المنقّطين. ارسمه مرة أخرى من O.', pen);
      }
      if (phase === 'side') phase = 'diagonal';
      else {
        phase = 'measure';
        showLengthField();
      }
      drawPaper(); guide();
    }
    function showLengthField() {
      ui.fold(false); form.hidden = false; field.value = '';
      fieldName.textContent = 'طول القطر / قسم كبير';
    }
    function recordLength() {
      if (near !== 'paper') return;
      const end = vertex(), grids = Number(field.value);
      if (!(grids > 0) || Math.abs(grids - distance(origin, end) / gridSize()) > 0.11 ||
          Math.abs(grids * 10 - Math.round(grids * 10)) > 1e-6)
        return say('عُدّ من خط الصفر بجانب O حتى نهاية القطر، واقرأ بدقة 0.1 قسم كبير.');
      const force = grids / 2;
      const direction = unit(end.x - origin.x, end.z - origin.z);
      const angle = included([direction, single.dir]);
      mark.close = angle <= 6 && Math.abs(force - single.value) <= 0.25;
      mark.comparison = mark.close ? 'القطر وسهم المقياس الواحد متطابقان تقريباً.'
        : 'يختلف اتجاه السهمين بنحو ' + Math.round(angle) + '°، وفرق الطول يعادل نحو ' + Math.abs(force - single.value).toFixed(1) + ' N.';
      calculation.textContent = 'التحويل حسب الرسم: ' + grids + ' قسم كبير ÷ 2 قسم كبير × 1 N = ' + force + ' N.';
      const row = rows.rows[rounds.length].slice();
      row[5] = '≈' + force;
      rows.set(rounds.length, row); rounds.push(mark);
      form.hidden = true; phase = 'result'; bar.done(rounds.length === 1 ? 'draw' : 'repeat');
      drawPaper(); guide();
    }
    function restoreHandle(dt) {
      if (!returning) return;
      returning.t = Math.min(1, returning.t + dt / 0.4);
      const { m, from, to, t, dir, angle } = returning, f = 1 - (1 - t) ** 2;
      m.handle = { x: from.x + (to.x - from.x) * f, z: from.z + (to.z - from.z) * f };
      if (lifted) m.dir = { x: Math.cos(angle + (dir - angle) * f), z: Math.sin(angle + (dir - angle) * f) };
      if (t === 1) { lifted = false; returning = null; }
      updateRig();
    }
    function reject(m, message) {
      returning = { m, t: 0, from: { ...m.handle }, to: start.handle,
        angle: Math.atan2(m.dir.z, m.dir.x), dir: Math.atan2(start.dir.z, start.dir.x) };
      say(message, m.grip);
    }
    // 表身绕环心转动。用抓住的那个点反求提环的位置，转向时手指仍贴在原处。
    let contact = null;
    function pull(m, i, p) {
      const raw = start.contact;
      const dx = raw.x - start.handle.x, dz = raw.z - start.handle.z;
      const along = dx * start.dir.x + dz * start.dir.z;
      const across = -dx * start.dir.z + dz * start.dir.x;
      const x = p.x + dx, z = p.z + dz;
      const active = activeMeters();
      for (let j = 0; j < 8; j++) {
        const last = m.handle;
        m.handle = { x: clamp(x - along * m.dir.x + across * m.dir.z, -0.04, 0.411),
          z: clamp(z - along * m.dir.z - across * m.dir.x, i === 1 ? 0.035 : -0.239,
            phase === 'pair' && i === 0 ? -0.035 : phase === 'single' ? 0.187 : 0.244) };
        if (phase === 'release' || phase === 'single') {
          // 细绳可以弯下，表的硬挂钩不能推过圆环。
          const minReach = meterRest - CORD_LENGTH * 0.65;
          const dz = m.handle.z - E.z;
          m.handle.x = Math.max(m.handle.x, E.x + Math.sqrt(Math.max(0, minReach ** 2 - dz ** 2)));
        }
        if (lifted) {
          const f = clamp(distance(start.handle, m.handle) / Math.max(0.006, distance(start.handle, dock)), 0, 1);
          const a = Math.atan2(start.dir.z, start.dir.x) * (1 - f);
          m.dir = { x: Math.cos(a), z: Math.sin(a) };
        } else {
          const center = equilibrium(active).point;
          m.dir = unit(m.handle.x - center.x, m.handle.z - center.z);
        }
        if (distance(last, m.handle) < 0.00005) break;
      }
      updateRig();
    }
    const canRead = i => (phase === 'readPair' && mark.values[i] === null) || (phase === 'readSingle' && i === 0);
    const drags = meters.map((m, i) => {
      const enabled = () => near === null && !returning && (phase === 'pair' || canRead(i) ||
        (phase === 'park' && i === 1) || ((phase === 'release' || phase === 'single') && i === 0));
      return {
        obj: m.grip, anchor: m.mesh, plane: 'xz', offset: Y, keepOffset: true, enabled,
        hint: () => !enabled() || ui?.step !== 1 ? '' : canRead(i) ? 'انقر: اقرأ مقياس القوة' : phase === 'park' ? 'اسحب: ضع المقياس ②' : phase === 'release' ? 'ادفع نحو الحلقة: أرخِ المقياس ①' : phase === 'single' ? 'اسحب: أعِد الحلقة إلى O' : 'اسحب نحو الخارج: شُدّ الخيط',
        onStart() { enter(); start = { handle: { ...m.handle }, dir: { ...m.dir }, contact: contact || { ...m.handle } }; },
        onTap() { if (canRead(i)) openGauge(i); },
        onDrag(p) {
          if (canRead(i)) return;
          lifted = phase === 'park';
          pull(m, i, p);
          if (phase === 'single') {
            const atO = distance(point, mark.o) <= tol;
            hoop.material.color.set(atO ? 0x278063 : 0x4f6375);
            if (atO) say('مركز الحلقة فوق O الآن، أفلِت لتثبّت هذا الموضع.', pick);
            else guide();
          }
        },
        onEnd(moved) {
          if (!moved || canRead(i) || !start) return;
          if (phase === 'park') {
            if (distance(m.handle, dock) > 0.016) return reject(m, 'المقياس ② لم يوضع في الإطار المنقّط بعد، فعاد الخيط مشدوداً. ضع المقياس مستوياً داخل الإطار.');
            lifted = false; m.handle = { ...dock }; m.dir = { x: 1, z: 0 };
            phase = 'release'; updateRig(); drawPaper(); guide('عاد المقياس ② إلى الصفر.');
          } else if (phase === 'release') {
            if (m.force > 1e-6 || distance(point, m.handle) > meterRest - 0.003)
              return reject(m, 'الخيط لم يرتخِ بعد. قرّب المقياس ① نحو E أكثر.');
            phase = 'single'; guide('أُزيلت القوتان كلتاهما.');
          } else if (phase === 'single') {
            if (distance(point, mark.o) > tol) {
              const lengthOK = Math.abs(distance(point, FIXED) - distance(mark.o, FIXED)) <= tol;
              return reject(m, lengthOK ? 'طول الشريط المطاطي صار قريباً، لكن الاتجاه ينقصه قليل. حرّك جانبياً حتى يصبح مركز الحلقة فوق O.'
                : 'مركز الحلقة لم يعد إلى O بعد، فأثر الشدّتين مختلف. عدّل الشد على امتداد GO وحاول مرة أخرى.');
            }
            phase = 'readSingle'; guide();
          } else guide();
        },
      };
    });
    const penEnabled = () => near === 'paper' && drawingPhase();
    drags.push({
      obj: pen, plane: 'xz', offset: paperY, enabled: penEnabled,
      hint: () => penEnabled() && ui?.step === 1 ? phase === 'side' ? 'اسحب: أكمل الضلع الموازي' : 'اسحب: ارسم القطر' : '',
      onDrag(p) {
        pencil = { x: clamp(p.x, -0.405, -0.12), z: clamp(p.z, 0.05, 0.25) };
        drawPaper();
      },
      onEnd(moved) { if (moved) finishLine(); },
    });
    const ringEnabled = () => phase === 'pair' && near === null && !returning;
    const sheetEnabled = () => near === null && (drawingPhase() || phase === 'measure' || phase === 'result');
    const desk = draggable(group, drags, {
      tip, taps: [
        { obj: pick, enabled: ringEnabled, hint: () => ringEnabled() && ui?.step === 1 ? 'انقر: علّم مركز الحلقة' : '', onTap: noteRing },
        { obj: sheet, enabled: sheetEnabled, hint: () => !sheetEnabled() || ui?.step !== 1 ? '' : phase === 'result' && rounds.length === 1 ? 'انقر: ورقة تسجيل جديدة' : 'انقر: اقترب لرؤية الرسم', onTap: openSheet },
      ],
    });
    const pointer = { ...desk, items: () => desk.items().filter(item => item.enabled()),
      down(ray, event) {
        contact = rayToLocal(ray, group, 'xz', Y);
        const handled = desk.down(ray, event);
        contact = null;
        return handled;
      },
    };
    const hideTip = () => tip.loc(group, 0, -9, 0).text('');
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    function startRound() {
      phase = 'pair'; near = mark = single = pencil = returning = start = null;
      calculation.textContent = ''; lifted = false; scale = 0.04; point = { ...E }; form.hidden = true;
      hoop.material.color.set(0x4f6375);
      initialHandles(); updateRig(); drawPaper(); hideTip();
      guide(rounds.length ? 'غيّر الزاوية.' : '');
    }
    function reset() {
      rounds.length = 0; rows.clear();
      bar.undo(...steps.map(s => s[0])); bar.near(false); ctx.back();
      ui?.relock(); startRound(); ctx.reframe();
    }
    startRound();
    const submitReading = (name, value) => ({ name, run() {
      if (typeof near !== 'number') throw Error('لم يُفتح عرض القراءة');
      field.value = String(value === undefined ? Math.round(meters[near].force * 5) / 5 : value);
      form.querySelector('button').click();
    } });
    const toO = () => {
      const d = unit(mark.o.x - FIXED.x, mark.o.z - FIXED.z);
      const net = (distance(mark.o, FIXED) - RUBBER_LENGTH) * RUBBER_K;
      return vec(shift(mark.o, d, meterRest + FM.PER_N * net));
    };
    const roundQA = (n, a, b) => [
      { name: 'شد المقياس الأول', drag: meters[0].grip, to: vec(a) },
      { name: 'شد المقياس الثاني', drag: meters[1].grip, to: vec(b) },
      { name: 'تعليم O والاتجاهين', tap: pick },
      { name: 'الاقتراب من المقياس الأول', tap: meters[0].grip },
      ...(n === 1 ? [submitReading('قراءة خاطئة للمقياس الأول', 4.8)] : []),
      submitReading('تسجيل القوة المركِّبة الأولى'),
      { name: 'الاقتراب من المقياس الثاني', tap: meters[1].grip }, submitReading('تسجيل القوة المركِّبة الثانية'),
      ...(n === 1 ? [{ name: 'وضعه خارج الإطار', drag: meters[1].grip, to: vec({ x: 0.23, z: 0.145 }) }] : []),
      { name: 'إزالة المقياس الثاني', drag: meters[1].grip, to: vec(dock) },
      ...(n === 1 ? [{ name: 'الشد إلى O مباشرة مع بقاء القوة السابقة', drag: meters[0].grip, to: toO },
        { name: 'تحقق: القوة السابقة لم تُزَل بعد', run() { if (phase !== 'release') throw Error('الانتقال إلى قياس المقياس الواحد دون إرخاء'); } }] : []),
      { name: 'إرخاء المقياس الأول', drag: meters[0].grip, to: vec(shift(E, unit(1, -0.52), meterRest - 0.021)) },
      { name: 'تحقق من إزالة القوى ومن العلامة الأصلية', run() {
        if (phase !== 'single' || distance(point, E) > tol || meters.some(m => m.force > 1e-6) ||
            distance(point, meters[0].handle) > meterRest - 0.003 || !mark.values.every(v => v > 0))
          throw Error('المقياسان لم يعودا إلى الصفر، أو الخيط لم يرتخِ، أو ضاع التسجيل');
      } },
      ...(n === 1 ? [{ name: 'الإفلات ومركز الحلقة بعيد عن O', drag: meters[0].grip, to: vec({ x: 0.235, z: -0.045 }) }] : []),
      { name: 'إعادة الحلقة إلى O بالمقياس الواحد', drag: meters[0].grip, to: toO },
      { name: 'الاقتراب من المقياس الواحد', tap: meters[0].grip }, submitReading('تسجيل القوة المكافئة'),
      { name: 'الاقتراب من القوى الثلاث', tap: sheet },
      ...(n === 1 ? [{ name: 'الضلع الموازي مرسوم أقصر', drag: pen, to: () => vec(forceTip(0), paperY).lerp(vec(vertex(), paperY), 0.45) }] : []),
      { name: 'إكمال الضلع الموازي', drag: pen, to: () => vec(vertex(), paperY) },
      { name: 'رسم القطر', drag: pen, to: () => vec(shift(vertex(), { x: 0, z: 1 }, 0.004), paperY) },
      ...(n === 1 ? [{ name: 'تحقق: يمكن إعادة القياس بعد قراءة خاطئة للرسم', run() {
        if (phase !== 'measure') throw Error('القطر غير مثبّت على نقطة التقاطع');
        field.value = '0.2'; form.requestSubmit();
        if (form.hidden || rows.rows[0][5] !== '—') throw Error('سُجّلت القراءة الخاطئة');
        leave();
      } }, { name: 'العودة إلى رسم القوى لقياس الطول', tap: sheet }] : []),
      { name: 'قراءة طول القطر من الرسم', run() {
        if (phase !== 'measure' || form.hidden || rows.rows[n - 1][5] !== '—') throw Error('كتابة النتيجة قبل القياس على الرسم');
        const grids = Math.floor(distance(origin, vertex()) / gridSize() * 10) / 10;
        field.value = String(grids); form.requestSubmit();
        if (rows.rows[n - 1][5] !== '≈' + grids / 2) throw Error('التسجيل لم يستخدم قراءة هذه الجولة من الرسم');
      } },
      { name: 'تحقق من رسم هذه المجموعة وتسجيلها', run() {
        if (phase !== 'result' || rounds.length !== n || rows.rows[n - 1].includes('—')) throw Error('قياس هذه المجموعة لم يكتمل بعد');
        const row = rows.rows[n - 1];
        if (Math.abs(+row[4] - Number(row[5].slice(1))) > 0.3) throw Error('الفرق بين المقياس الواحد والرسم أكبر من دقة القراءة');
        leave();
      } },
    ];
    return {
      group: new THREE.Group().add(group), pointer, reset, card: false,
      size: { w: W, d: D, h: 0.045 },
      view: { elev: 63, azim: 0, frameMargin: 1.05 }, toggles: ['steps'],
      mount(panel) {
        ui = panel;
        const source = ui.el.querySelector('.answer .src');
        source.style.paddingRight = '84px';
        source.style.minHeight = '58px';
        bar.attach({ need: () => ui.need(''), unlock: () => { ui.unlock(); ui.need(''); } });
        ui.status('G هو الطرف الثابت، وE موضع مركز الحلقة عندما يكون الشريط المطاطي مستقيماً دون شد.');
        ui.controls.append(form, headerPaper);
        ui.data.append(rows.el, calculation, buttons([{ text: 'البدء من جديد بالكامل', ghost: true, onClick: reset }]).el);
        guide();
      },
      update(dt) { bar.update(dt); restoreHandle(dt); tip.show(ui?.step === 1); },
      dispose() {
        headerPaper.remove();
        canvas.removeEventListener('pointerleave', hideTip);
        pointer.dispose(); bar.dispose(); paperTex.dispose();
      },
      debug: { bar, qa: qaFlow(pointer, [
        { name: 'التعليم قبل شد الخيطين', tap: pick },
        ...roundQA(1, { x: 0.245, z: -0.199 }, { x: 0.206, z: 0.19 }),
        { name: 'التحقق بورقة جديدة', tap: sheet },
        ...roundQA(2, { x: 0.272, z: -0.098 }, { x: 0.238, z: 0.1 }),
        { name: 'كشف النص الأصلي', run() {
          if (!bar.finished || Math.abs(rounds[0].angle - rounds[1].angle) < 12) throw Error('لم تكتمل المقارنة بزاويتين مختلفتين');
          ui.go(2); ui.el.querySelector('.flap-front').click();
        } },
      ]) },
    };
  },
};
