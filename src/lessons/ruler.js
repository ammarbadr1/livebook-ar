// 图1.1-4 / 1.1-5 用刻度尺测量长度：零刻度线对准物体一端、刻度线紧靠被测物体、视线正对刻度线，估读到分度值的下一位。
import * as THREE from 'three';
import { seg, readout, buttons, table, goals, note, h } from './kit/ui.js';
import { rulerMesh, woodBlock } from './kit/props.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, polyline } from '../live/ink.js';

const THICK = 0.006;     // 刻度尺很厚（木尺），斜着看会有明显的读数偏差

export default {
  id: 'ruler',
  fig: '',
  title: 'قياس الطول بالمسطرة المدرّجة',
  predict: {
    q: 'نقيس طول ممحاة بمسطرة أصغر تدريجة فيها 1 مم.<br>أي التسجيلات الآتية صحيح؟',
    hint: 'الحركة والميكانيك · قياس الأطوال',
    options: ['3.4 cm', '3.46 cm', '3.4600 cm'],
    answer: 1,
  },
  conclusion: {
    quote: 'عند استعمال أي أداة قياس، يجب أن نعرف أولاً مجال قياسها وأصغر تدريجة فيها.',
    why: 'الاستعمال الصحيح للمسطرة: نجعل خط الصفر مقابل أحد طرفي الجسم، ونلصق الحافة المدرّجة بالجسم موازية للضلع المقيس دون ميل؛ وعند القراءة يكون النظر عمودياً على خط التدريج؛ ونقدّر رقماً واحداً بعد أصغر تدريجة؛ ونكتب النتيجة بالقيمة والواحدة. يوجد دائماً فرق بين القيمة المقيسة والقيمة الحقيقية، وهذا هو <b>الخطأ</b>. لا يمكننا إلغاء الخطأ، لكن تكرار القياس وأخذ المتوسط، واختيار أداة أدق، وتحسين طريقة القياس، كلها تُنقص الخطأ.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag }) {
    const group = new THREE.Group();
    const L = 0.0346 + Math.round(Math.random() * 8) * 0.0001;   // 橡皮的真实长度（每次略有不同）
    const eraser = woodBlock(L, 0.012, 0.022, { color: 0xffb3b3 });
    eraser.material = paint(0xf6a3a8);
    eraser.position.set(0, 0.006, 0);
    group.add(eraser);
    const ruler = rulerMesh({ length: 0.16, width: 0.028, thick: THICK, divisions: 150, every: 10, labelEvery: 10 });
    group.add(ruler);
    // 眼睛
    const eye = new THREE.Group();
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.006, 16, 12), paint(0xffffff));
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.003, 12, 8), paint(0x22252e));
    pupil.position.y = -0.005;
    eye.add(ball, pupil);
    group.add(eye);
    const sight = new THREE.Group();
    group.add(sight);
    const tA = tag('', 'pill');

    const S = { offset: 0.035, eyeAng: 0, tilt: false, reads: [], aligned: false };
    let G = null;
    // 尺的局部：x = −0.075 处是 0 刻度（刻度从左端 8/4096 处开始，近似）
    const zeroX = () => ruler.position.x - 0.08 + 0.16 * (8 / 4096);

    const reading = () => {
      // 物体右端对着的刻度（cm）；斜着看时，因为尺有厚度，读数偏差 = 厚度 × tan(视线偏角)
      const left = -L / 2, right = L / 2;
      const parallax = THICK * Math.tan(S.eyeAng * Math.PI / 180) * 1.0;
      const start = (left - zeroX()) * 100, end = (right - zeroX() + parallax) * 100;
      return { start, end, len: end - start };
    };

    const layout = () => {
      ruler.position.set(S.offset, THICK / 2, 0.026);
      ruler.rotation.y = S.tilt ? -0.12 : 0;
      if (Math.abs((-L / 2 - zeroX()) * 100) < 0.03) S.offset += (-L / 2 - zeroX());
      const rd = reading();
      S.aligned = Math.abs(rd.start) < 0.03 && !S.tilt;
      eye.position.set(L / 2 + Math.tan(S.eyeAng * Math.PI / 180) * 0.09, 0.1, 0.03);
      sight.clear();
      sight.add(polyline([eye.position.clone(), new THREE.Vector3(L / 2 + Math.tan(S.eyeAng * Math.PI / 180) * -0.0, THICK, 0.02)], { dashed: true, color: 0x2f7fd8, width: 1.4, dash: 0.006, gap: 0.004 }));
      tA.loc(group, L / 2, 0.035, 0.05).text(S.eyeAng ? 'النظر مائل' : 'النظر عمودي على خط التدريج');
      if (G) {
        G.zoom(rd);
        G.out.set('s', S.aligned ? 'خط الصفر مقابل أحد الطرفين ✓' : S.tilt ? 'المسطرة مائلة' : `الطرف الأيسر مقابل \u2066${rd.start.toFixed(2)} cm\u2069`);
      }
    };
    layout();

    const pointer = draggable(group, [{ obj: ruler, plane: 'xz', offset: 0, onDrag: (p, st) => { S.offset = clamp(p.x + (S._grab ?? 0), -0.02, 0.09); layout(); }, onStart: (p) => { S._grab = S.offset - p.x; } }]);

    return {
      group,
      size: { w: 0.23, d: 0.1, h: 0.1 },
      view: { elev: 52, azim: 0, lookY: 0.05, lookZ: 0.01, margin: 1.1 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 's', label: 'وضع المسطرة', span: true }]);
        const eyeSel = seg('من أين تنظر العين', ['النظر مائل نحو اليسار', 'عمودي على خط التدريج', 'النظر مائل نحو اليمين'], (_, k) => { S.eyeAng = [-40, 0, 40][k]; layout(); if (k !== 1) G.goal.done('parallax'); }, { value: 1 });
        const tilt = seg('المسطرة', ['موازية للضلع المقيس', 'موضوعة بميل'], (_, k) => { S.tilt = k === 1; layout(); });
        const zc = h('canvas', { class: 'chart', width: 680, height: 260 });
        zc.style.height = '130px';
        const choices = seg('سجّل نتيجة هذه المرة', ['', '', '', ''], (_, k) => answer(k));
        const tb = table(['المرة', 'التسجيل', 'ملاحظة']);
        let opts = [];
        const makeOpts = () => {
          const v = Math.round(reading().len * 100) / 100;
          opts = [{ t: `${v.toFixed(1)} cm`, ok: false, why: 'لم يُقدَّر رقم بعد أصغر تدريجة' }, { t: `${v.toFixed(2)} cm`, ok: true, why: 'صحيح: القيمة الدقيقة + رقم مقدَّر واحد + الواحدة' }, { t: `${v.toFixed(2)}`, ok: false, why: 'لم تُكتب الواحدة' }, { t: `${(v * 10).toFixed(1)} mm`, ok: true, why: 'صحيح (محوّل إلى المليمتر)' }];
          choices.el.querySelectorAll('button').forEach((b, i) => { b.textContent = opts[i].t; b.classList.remove('on'); });
        };
        const answer = (k) => {
          const o = opts[k];
          if (!S.aligned) return ui.status('اجعل أولاً خط الصفر في المسطرة مقابل الطرف الأيسر للممحاة، والحافة المدرّجة ملاصقة للممحاة وموازية للضلع المقيس (اسحب المسطرة).');
          if (S.eyeAng !== 0) return ui.status('عند القراءة يجب أن يكون النظر عمودياً على خط التدريج؛ اختر «عمودي على خط التدريج» ثم اقرأ.');
          if (!o.ok) { ui.status(`غير صحيح: ${o.why}.`); return; }
          S.reads.push(reading().len);
          tb.add([S.reads.length, o.t, o.why]);
          G.goal.done('read');
          if (S.reads.length >= 3) {
            const avg = S.reads.reduce((a, b) => a + b, 0) / S.reads.length;
            G.goal.done('avg');
            ui.status(`متوسط القياسات الثلاثة نحو <b>\u2066${avg.toFixed(2)} cm\u2069</b>. تكرار القياس وأخذ المتوسط يُنقصان الخطأ.`);
          } else ui.status(`سُجّل. أبعِد المسطرة ثم أعِدها، وقِس مرة أخرى (المرة ${S.reads.length + 1}).`);
          S.offset = 0.03 + Math.random() * 0.02; layout(); makeOpts();
        };
        ui.controls.append(note('اسحب المسطرة حتى يصبح خط الصفر مقابل الطرف الأيسر للممحاة. في الأسفل صورة مكبّرة لما حول الطرف الأيمن.'), zc, out.el, eyeSel.el, tilt.el, choices.el);
        ui.data.append(tb.el);
        G = {
          out,
          goal: goals(ui, [['read', 'اقرأ وسجّل مرة واحدة بشكل صحيح'], ['parallax', 'جرّب النظر بميل، وانظر ماذا يحدث للقراءة'], ['avg', 'قِس 3 مرات، واحسب المتوسط']]),
          zoom: (rd) => {
            const g = zc.getContext('2d'), W = 680, H = 260;
            g.fillStyle = '#f5f1e6'; g.fillRect(0, 0, W, H);
            // 以物体右端附近 ±6 mm 放大
            const center = rd.end, px = 48;    // 每毫米 48 像素
            const x0 = W / 2 - center * 10 * px;
            const trueEnd = (L / 2 - zeroX()) * 100;
            const edgeX = W / 2 + (trueEnd - center) * 10 * px;
            g.fillStyle = '#f6a3a8'; g.fillRect(0, 150, edgeX, 90);
            g.strokeStyle = '#b8606a'; g.lineWidth = 2; g.strokeRect(-2, 150, edgeX + 2, 90);
            g.strokeStyle = '#1d2433'; g.fillStyle = '#1d2433'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center';
            for (let mm = Math.floor(center * 10) - 8; mm <= Math.ceil(center * 10) + 8; mm++) {
              const x = x0 + mm * px;
              const major = mm % 10 === 0, half = mm % 5 === 0;
              g.lineWidth = major ? 4 : 2.5;
              g.beginPath(); g.moveTo(x, 0); g.lineTo(x, major ? 70 : half ? 52 : 36); g.stroke();
              if (major) g.fillText(String(mm / 10), x, 108);
            }
            g.textAlign = 'left'; g.font = '22px sans-serif'; g.fillStyle = '#6b6252';
            g.fillText('cm', W - 50, 108);
            g.fillStyle = '#2f7fd8'; g.fillRect(W / 2 - 1.5, 0, 3, H);
            g.fillStyle = '#2f7fd8'; g.font = '22px sans-serif'; g.fillText(S.eyeAng ? 'الموضع الذي تراه بالنظر المائل' : 'الطرف الأيمن للممحاة', W / 2 + 8, H - 12);
          },
        };
        makeOpts();
        ui.status('أصغر تدريجة في المسطرة 1 مم. اسحب المسطرة أولاً حتى يصبح خط الصفر مقابل الطرف الأيسر للممحاة.');
        layout();
      },
    };
  },
};
