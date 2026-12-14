import * as THREE from 'three';
import { inclineRig, SCALE_Z, WIDTH, PAN_X, PAN_Z, PAN_Y } from './kit/inclineRig.js';
import { TRACK_Y } from './kit/momentumRig.js';
import { GATES, FLAG_WIDTH } from './kit/momentum.js';
import { inclineRun, measuredEnergy, energyIntervals } from './kit/inclineEnergy.js';
import { lessonBar } from './kit/lessonbar.js';
import { draggable, clamp } from './kit/interact.js';
import { table, note, h, buttons } from './kit/ui.js';

const MASS = 200;
export default {
  id: 'inclineenergy',
  fig: 'الصف التاسع · التجربة 1',
  title: 'دراسة الطاقة الميكانيكية لجسم ينزلق على سطح مائل',
  stampText: 'تحقق',
  predict: {
    q: 'تنزلق زالقة على سكة هوائية مائلة وتمر عبر بوابتين ضوئيتين. بماذا نقارن نقص الطاقة الكامنة الثقالية؟',
    options: ['بزيادة الطاقة الحركية بين البوابتين', 'بكل الطاقة الحركية عند البوابة الثانية', 'بالفرق بين زمني الحجب في البوابتين'],
    answer: 0,
    hint: 'عند مرور الزالقة بالبوابة الأولى تكون لها سرعة من قبل.',
  },
  conclusion: {
    page: 99, rect: [63.77, 170.17, 378.83, 254.29],
    quote: 'ينص قانون انحفاظ الطاقة الميكانيكية على أنه في جملة لا يبذل فيها شغلاً إلا الثقل أو قوة المرونة، تبقى الطاقة الميكانيكية الكلية ثابتة عندما تتحوّل الطاقة الحركية والطاقة الكامنة إحداهما إلى الأخرى.',
    why: 'نقرأ الخطين الأحمرين للبوابتين على المسطرة الشاقولية نفسها لنحسب فرق الارتفاع. ونقسم عرض لوح الحجب على زمن الحجب في كل بوابة لنقدّر سرعة الزالقة عند مرورها بكل منهما. ثم نقارن \u2066mgΔh\u2069 مع \u2066m(v₂²−v₁²)/2\u2069.',
    src: 'المنهاج: الصف التاسع · الميكانيك والطاقة · التجربة 1 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const rig = inclineRig(),
      { group, rail, screw, power, ruler, timers, massScreen } = rig,
      cart = rig.carts[0];
    let ui,
      rows,
      form,
      fields,
      evidence,
      near,
      aim,
      air,
      slope,
      weighed,
      onPan,
      heights,
      run,
      t,
      passed,
      finished,
      saved;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'mass', title: 'وزن الزالقة', todo: 'ضع الزالقة التي تحمل لوح الحجب على الميزان لتقيس كتلتها.', target: () => aim },
        { id: 'height', title: 'قياس فرق الارتفاع', todo: 'ارفع الطرف الأيسر، واقرأ بالمسطرة الشاقولية ارتفاع الخطين الأحمرين للبوابتين.', target: () => aim },
        { id: 'time', title: 'قياس زمن الحجب', todo: 'شغّل الهواء، وأفلت الزالقة من السكون فوق البوابة اليسرى.', target: () => aim },
        {
          id: 'energy',
          title: 'مقارنة الطاقة الميكانيكية',
          todo: 'احسب من قراءات هذه الجولة نقص الطاقة الكامنة وزيادة الطاقة الحركية بين البوابتين.',
          target: () => aim,
        },
      ],
    });
    const say = (s, obj) => {
      aim = near === null ? obj : null;
      bar.say(s);
    };
    const at = (obj) => group.worldToLocal(obj.getWorldPosition(new THREE.Vector3()));
    const moving = () => run && !finished;
    function leave() {
      ctx.back();
      near = null;
      bar.near(false);
      guide();
    }
    function look(key, p, dir, dist) {
      near = key;
      bar.near(true);
      ctx.look(p.toArray(), dir, dist, leave);
      guide();
    }
    function updateForm() {
      if (!form) return;
      form.hidden = !(weighed && heights.every(Number.isFinite) && passed.every(Boolean) && !saved);
      evidence.textContent =
        (weighed ? 'الزالقة مع لوح الحجب ' + MASS + ' g.' : '') +
        heights.map((mm, i) => (mm === null ? '' : (i ? 'البوابة اليمنى' : 'البوابة اليسرى') + ' — خطها الأحمر ' + mm + ' mm.')).join('');
    }
    function guide() {
      if (near === 'height') return say('اقرأ حتى المليمتر عند الموضع الذي يحاذي فيه الخط الأحمر المسطرة، وانقر على خط التدريج الذي بجانبه.');
      if (near === 'mass') return say('هذه هي الكتلة الكلية للزالقة مع لوح الحجب. بعد العودة إلى المنظر العام عدّل السكة.');
      if (typeof near === 'number')
        return say('الرقم هو زمن الحجب في ' + (near ? 'البوابة اليمنى' : 'البوابة اليسرى') + '، بالميلي ثانية. سجّل القراءة، وعد إلى المنظر العام لتقارن البوابتين.');
      if (moving()) return say('راقب لوح الحجب وهو يقطع الحزمتين الضوئيتين؛ كل بوابة تُبقي الزمن عند انتهاء الحجب.');
      if (saved) return say('حُفظت هذه القياسات. يمكنك تغيير ارتفاع الطرف الأيسر، وتحريك المسطرة وإعادة القياس، ثم الإفلات من فوق البوابة اليسرى مرة أخرى.');
      if (!weighed) return say('اسحب الزالقة التي تحمل لوح الحجب الأسود إلى كفّة الميزان المعدنية في المقدمة يميناً.', cart);
      if (slope < 0.02) return say('ارفع عجلة الضبط الذهبية في القدم اليسرى لترفع الطرف الأيسر للسكة، حتى يصبح بين البوابتين فرق ارتفاع يمكن قياسه.', screw);
      const i = heights.findIndex((v) => v === null);
      if (i >= 0) return say('اسحب المسطرة الشاقولية على الطاولة إلى جانب الخط الأحمر لـ' + (i ? 'البوابة اليمنى' : 'البوابة اليسرى') + '، وانقر على المسطرة لتقترب، واقرأ بالنسبة إلى مرجع الارتفاع نفسه.', ruler);
      if (!air) return say('شغّل مصدر الهواء في المقدمة يساراً. دون هواء تتوقف الزالقة على هذا المنحدر الخفيف إذا أُفلتت من السكون.', power);
      if (finished && !passed.every(Boolean))
        return say('هذه المرة لم تُحجب البوابتان حجباً كاملاً. أعِد الزالقة إلى جهة أعلى المنحدر من البوابة اليسرى، وأفلتها من السكون.', cart);
      if (!passed.every(Boolean)) return say('أمسك الزالقة، وضعها في جهة أعلى المنحدر من البوابة اليسرى، ثم أفلتها لتنزلق وحدها.', cart);
      say('حُفظ توقيت البوابتين. انقر على المؤقّت لتقترب؛ وافتح الدفتر لتسجّل القراءات بالميلي ثانية وتقارن الطاقتين.');
    }
    function emptyTimes() {
      run = null;
      t = 0;
      passed = [false, false];
      finished = saved = false;
      timers.forEach((timer) => timer.draw([]));
      bar.undo('time', 'energy');
      updateForm();
      fields?.forEach((f) => (f.value = ''));
    }
    function start() {
      if (onPan) return guide();
      emptyTimes();
      run = inclineRun({ start: cart.position.x, slope, air });
      guide();
    }
    function reset() {
      if (near !== undefined && near !== null) leave();
      near = null;
      air = weighed = onPan = false;
      slope = 0;
      heights = [null, null];
      rail.add(cart);
      cart.rotation.set(0, 0, 0);
      cart.position.set(-0.46, TRACK_Y, 0);
      rig.level(0);
      rig.weigh(0);
      power.position.y = 0.067;
      ruler.position.set(-0.044, 0, SCALE_Z);
      emptyTimes();
      bar.undo('mass', 'height');
      rows?.clear();
      guide();
    }
    const rulerEdge = () => ruler.position.x - WIDTH / 2;
    const beside = () => rig.refs().findIndex((v) => Math.abs(rulerEdge() - v.x - 0.01) < 0.008);
    let grab, oldSlope, point, dragged;
    const manip = draggable(
      group,
      [
        {
          obj: cart,
          plane: 'xz',
          offset: TRACK_Y,
          enabled: () => !moving() && near === null,
          hint: 'ارفع الزالقة، وانقلها إلى الكفّة أو إلى السكة ثم أفلتها',
          onStart() {
            grab = at(cart);
            dragged = false;
          },
          onDrag(p, startPoint) {
            if (!startPoint) return;
            dragged = true;
            group.attach(cart);
            cart.rotation.set(0, 0, 0);
            cart.position.copy(grab);
            cart.position.x += p.x - startPoint.x;
            cart.position.z += p.z - startPoint.z;
            cart.position.y = Math.max(grab.y, TRACK_Y) + 0.035;
          },
          onEnd() {
            if (!dragged) return;
            const p = cart.position.clone();
            if (Math.abs(p.x - PAN_X) < 0.11 && Math.abs(p.z - (PAN_Z - 0.018)) < 0.085) {
              onPan = weighed = true;
              emptyTimes();
              cart.position.set(PAN_X, PAN_Y + 0.028, PAN_Z - 0.018);
              rig.weigh(MASS);
              bar.done('mass');
              guide();
            } else if (Math.abs(p.z) < 0.08 && Math.abs(p.x) < 0.6) {
              onPan = false;
              rail.attach(cart);
              cart.rotation.set(0, 0, 0);
              cart.position.set(clamp(cart.position.x, -0.55, 0.55), TRACK_Y, 0);
              rig.weigh(0);
              start();
            } else if (onPan) {
              cart.position.set(PAN_X, PAN_Y + 0.028, PAN_Z - 0.018);
              guide();
            } else {
              rail.attach(cart);
              cart.position.copy(rail.worldToLocal(group.localToWorld(grab.clone())));
              cart.rotation.set(0, 0, 0);
              guide();
            }
          },
        },
        {
          obj: screw,
          plane: 'xy',
          offset: 0.077,
          enabled: () => !moving() && near === null,
          hint: 'عدّل ارتفاع الطرف الأيسر للأعلى أو للأسفل',
          onStart() {
            oldSlope = slope;
          },
          onDrag(p, startPoint) {
            if (!startPoint) return;
            const next = clamp(oldSlope + (p.y - startPoint.y) / 0.96, 0, 0.084);
            if (Math.abs(next - slope) < 0.0001) return;
            slope = next;
            rig.level(-slope);
            heights = [null, null];
            bar.undo('height');
            emptyTimes();
          },
          onEnd() {
            if (air && !onPan) start();
            else guide();
          },
        },
        {
          obj: ruler,
          plane: 'xy',
          offset: SCALE_Z,
          enabled: () => !moving() && (near === null || near === 'height'),
          hint: 'حرّك المسطرة الشاقولية، واقرأ الارتفاع عند الخط الأحمر',
          onStart(p) {
            grab = ruler.position.clone();
            point = p?.clone();
          },
          onDrag(p, startPoint) {
            if (!startPoint || near !== null) return;
            ruler.position.x = clamp(grab.x + p.x - startPoint.x, -0.36, 0.36);
          },
          onEnd(moved) {
            if (!moved || near !== null) return;
            const i = beside();
            if (i >= 0) ruler.position.x = rig.refs()[i].x + 0.01 + WIDTH / 2;
            guide();
          },
          onTap() {
            const i = beside();
            if (i < 0) return say('يجب أن يلامس حدّ التدريجات في المسطرة الطرفَ الأيمن للخط الأحمر أمام إحدى البوابتين.', ruler);
            if (near === null) {
              const pos = rig.refs()[i];
              pos.x += 0.021;
              pos.z = SCALE_Z;
              look('height', pos, [0, 0, 1], ctx.camera.aspect < 1 ? 0.09 : 0.14);
              return;
            }
            if (!point) return;
            const mm = Math.round(point.y * 1000);
            if (Math.abs(mm - rig.refs()[i].y * 1000) > 1) return say('انظر أفقياً على امتداد الخط الأحمر نحو المسطرة، وانقر على خط المليمتر الذي في مستواه.');
            heights[i] = mm;
            if (heights.every(Number.isFinite) && heights[0] - heights[1] >= 10) bar.done('height');
            else if (heights.every(Number.isFinite)) {
              heights = [null, null];
              leave();
              return say('فرق الارتفاع بين البوابتين أقل من 10 مم. ارفع الطرف الأيسر أكثر، وأعِد قراءة الارتفاعين.', screw);
            }
            updateForm();
            leave();
          },
        },
      ],
      {
        highlight: true,
        taps: [
          {
            obj: power,
            enabled: () => !moving() && near === null,
            hint: 'تشغيل مصدر الهواء أو إيقافه',
            onTap() {
              air = !air;
              power.position.y = air ? 0.064 : 0.067;
              if (air && !onPan && !finished) start();
              else guide();
            },
          },
          {
            obj: massScreen,
            enabled: () => near === null,
            hint: 'الاقتراب من قراءة الميزان الإلكتروني',
            onTap() {
              look('mass', at(massScreen), [0, 1, 0.1], 0.26);
            },
          },
          ...timers.map((tm, i) => ({
            obj: tm.screen,
            enabled: () => near === null,
            hint: 'الاقتراب من المؤقّت الرقمي لهذه البوابة',
            onTap() {
              look(i, at(tm.screen), [0, 1, 0.1], 0.38);
            },
          })),
        ],
      },
    );
    function record() {
      if (!weighed || !passed.every(Boolean) || !heights.every(Number.isFinite) || saved) return;
      const [ms1, ms2, loss, gain] = fields.map((f) => f.valueAsNumber);
      if (ms1 !== run.gates[0]?.milliseconds || ms2 !== run.gates[1]?.milliseconds)
        return say('قارن المؤقّتين، واستعمل الميلي ثانية في العمودين الأيسر والأيمن.');
      const data = {
        massGrams: MASS,
        heightMm: heights[0] - heights[1],
        timesMs: [ms1, ms2],
        flagMm: FLAG_WIDTH * 1000,
      };
      const values = measuredEnergy(data);
      if (!Number.isFinite(loss) || Math.abs(loss - values.loss) > 0.0006)
        return say('حوّل الكتلة إلى kg وفرق الارتفاع إلى m، ثم احسب \u2066mgΔh\u2069 وسجّله بدقة \u20660.001 J\u2069.');
      if (!Number.isFinite(gain) || Math.abs(gain - values.gain) > 0.0006)
        return say('اقسم 10 مم على عدد الميلي ثانية في كل بوابة لتحصل على السرعة بـ m/s؛ ويجب أن تطرح من زيادة الطاقة الحركية الطاقةَ الحركية عند البوابة الأولى، وسجّل بدقة \u20660.001 J\u2069.');
      const { potential, kinetic } = energyIntervals(data);
      const overlaps = potential[0] <= kinetic[1] && kinetic[0] <= potential[1];
      evidence.textContent +=
        'بتقدير نصف قسم في المسطرة المليمترية وفي المؤقّت بالميلي ثانية، مجال نقص الطاقة الكامنة ' +
        potential.map((v) => v.toFixed(3)).join('–') +
        ' J، ومجال زيادة الطاقة الحركية ' +
        kinetic.map((v) => v.toFixed(3)).join('–') +
        ' J.';
      rows.add([
        String(MASS),
        heights.join(' → '),
        data.timesMs.join(' → '),
        values.v1.toFixed(3) + ' → ' + values.v2.toFixed(3),
        loss.toFixed(3),
        gain.toFixed(3),
      ]);
      saved = true;
      form.hidden = true;
      if (overlaps) {
        bar.done('energy');
        say(
          'في هذه الجولة نقصت الطاقة الكامنة ' +
            loss.toFixed(3) +
            ' J، وزادت الطاقة الحركية ' +
            gain.toFixed(3) +
            ' J؛ والقيمتان متوافقتان ضمن خطأ قراءة المسطرة والمؤقّت.',
        );
      } else say('مجالا الخطأ للقيمتين لا يتداخلان. احتفظ بهذه الجولة؛ وتحقّق من فرق الارتفاع أو غيّر الميل وأعِد القياس.');
    }
    reset();
    return {
      group,
      size: { w: 1.49, h: 0.28, d: 0.46 },
      view: { azim: -9, elev: 27, lookY: 0.44, margin: 1.02 },
      toggles: ['steps'],
      pointer: {
        ...manip,
        down(ray, e) {
          if (document.body.classList.contains('predicting')) ui?.go(1);
          return manip.down(ray, e);
        },
      },
      mount(panel) {
        ui = panel;
        bar.attach(panel);
        rows = table(['الكتلة الكلية / غ', 'ارتفاع البوابتين / مم', 'الحجب \u2066/ ms\u2069', 'السرعة \u2066/ (m/s)\u2069', 'نقص الطاقة الكامنة \u2066/ J\u2069', 'زيادة الطاقة الحركية \u2066/ J\u2069']);
        const labels = ['حجب البوابة اليسرى \u2066/ ms\u2069', 'حجب البوابة اليمنى \u2066/ ms\u2069', 'نقص الطاقة الكامنة \u2066/ J\u2069', 'زيادة الطاقة الحركية \u2066/ J\u2069'];
        fields = labels.map((label, i) =>
          h('input', { type: 'number', step: i < 2 ? '1' : '0.001', 'aria-label': label }),
        );
        form = h(
          'div',
          { class: 'ctl' },
          note('عرض لوح الحجب 10 مم. \u2066v ≈\u2069 عرض لوح الحجب ÷ زمن الحجب، و\u2066g = 9.8 m/s²\u2069. سجّل الطاقتين كلتيهما بدقة \u20660.001 J\u2069.'),
          ...fields.map((f, i) => h('label', {}, labels[i] + ' ', f)),
          buttons([{ text: 'سجّل وقارن', onClick: record }]).el,
        );
        evidence = note('');
        form.hidden = true;
        panel.data.append(evidence, rows.el, form);
        panel.notes.append(
          note(
            'عند تشغيل مصدر الهواء يُهمل احتكاك الزالقة. نقرأ ارتفاع الحزمتين الضوئيتين بالمسطرة الشاقولية؛ ولوح الحجب نفسه يهبط بين البوابتين الارتفاعَ نفسه. ونعتبر السرعة المتوسطة أثناء الحجب سرعةَ المرور بالبوابة تقريباً.',
          ),
          buttons([{ text: 'إعادة كل شيء', onClick: reset }]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        if (!moving()) return;
        t = Math.min(run.end, t + dt);
        cart.position.x = run.position(t);
        run.gates.forEach((g, i) => {
          if (g && !passed[i] && t >= g.exit) {
            passed[i] = true;
            timers[i].draw([g]);
          }
        });
        if (t >= run.end) {
          finished = true;
          if (passed.every(Boolean)) bar.done('time');
          updateForm();
          guide();
        }
      },
      dispose() {
        manip.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
