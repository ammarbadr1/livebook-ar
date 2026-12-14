import * as THREE from 'three';
import { ampereRig } from './kit/ampereRig.js';
import { ampereForce, swingRod } from './kit/ampereRod.js';
import { lessonBar } from './kit/lessonbar.js';
import { draggable, clamp } from './kit/interact.js';
import { buttons, table, note } from './kit/ui.js';

export default {
  id: 'amperedirection',
  fig: 'الصف التاسع · التجربة 16',
  title: 'رصد جهة القوة الكهرطيسية (قوة لابلاس)',
  stampText: 'رصد',
  predict: {
    q: 'انحرف القضيب الناقل الذي يمر فيه تيار إلى جهة ما. إذا بدّلنا القطبين العلوي والسفلي فقط، فإلى أين ينحرف القضيب؟',
    options: ['ينحرف إلى الجهة نفسها', 'ينحرف إلى الجهة المعاكسة', 'يبقى في الوسط'],
    answer: 1,
  },
  conclusion: {
    page: 7, rect: [57.78, 265.34, 378.87, 433.72],
    quote: 'تدل وقائع كثيرة على أن جهة القوة الكهرطيسية التي يخضع لها ناقل يمر فيه تيار في حقل مغناطيسي عمودية على جهة التيار وعلى جهة الحقل المغناطيسي.',
    why: 'إذا عكسنا الحقل وحده أو التيار وحده، تنعكس جهة القوة الكهرطيسية. وإذا عكسناهما معاً، تعود القوة إلى جهتها الأصلية. للتحقق استعمل قاعدة اليد اليسرى: تشير الأصابع الأربعة إلى جهة التيار الاصطلاحية، وتدخل خطوط الحقل في راحة الكف، فيشير الإبهام إلى جهة القوة.',
    src: 'المنهاج: الصف التاسع · الكهرباء والمغناطيسية · التجربة 16 — نموذج مُعرَّب عن مشروع Livebook',
  },
  create(ctx) {
    const rig = ampereRig(),
      { group } = rig;
    let polarity = 0,
      flipPosition = 0,
      flipping = false,
      settling = false,
      closeView = false,
      ui,
      rows,
      aim,
      draggedLead;
    const connection = [0, 1],
      state = { angle: 0, speed: 0 },
      observed = new Set();
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        { id: 'base', title: 'مرّر التيار وراقب الانحراف', todo: 'أغلق القاطعة، وانظر هل ينحرف القضيب نحو المولّد أم إلى الجهة الأخرى.', target: () => aim },
        { id: 'field', title: 'تبديل القطبين فقط', todo: 'بعد قطع التيار اقلب المغناطيس النعلي، وأبقِ الأسلاك كما هي، ثم مرّر التيار.', target: () => aim },
        {
          id: 'current',
          title: 'تبديل التيار فقط',
          todo: 'اقطع التيار، وأبقِ القطبين في مكانهما، وبدّل السلكين على المولّد، ثم مرّر التيار.',
          target: () => aim,
        },
      ],
    });
    const current = () =>
      rig.sw.closed && connection.every((k) => k !== null) ? (connection[0] === 0 ? 2.5 : -2.5) : 0;
    const key = (field, sign) => field + ',' + sign;
    function leave() {
      closeView = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function say(s, obj) {
      aim = obj;
      bar.say(s);
    }
    function guide() {
      if (bar.finished) return say('قارنت مجموعتين بتغيير متغير واحد في كل منهما. عند تبديل القطبين فقط، وعند تبديل التيار فقط، انعكست جهة انحراف القضيب.');
      if (draggedLead !== undefined) return;
      if (rig.sw.closed && connection.includes(null))
        return say('الدارة لم تُغلق بعد. افتح القاطعة، ثم صِل السلكين بمربطين مختلفين في المولّد.', rig.sw.group);
      if (connection.includes(null))
        return say(
          'صِل السلك المنزوع بالقطب الآخر. إذا كان المربط مشغولاً، فاسحب ذلك السلك أولاً إلى الطاولة. انقر على المولّد لتقترب.',
          rig.plugs[connection.indexOf(null)],
        );
      const sign = connection[0] === 0 ? 1 : -1;
      if (closeView) return say('السلكان موصولان. عد إلى المنظر العام، وأغلق القاطعة وراقب القضيب المعلّق.');
      if (!observed.has(key(polarity, sign)))
        return say(
          rig.sw.closed ? 'راقب خيطي التعليق. عندما يبتعد القضيب عن الوسط، انظر هل ينحرف نحو المولّد أم بعيداً عنه.' : 'أغلق القاطعة، وانظر إلى أي جهة ينحرف القضيب هذه المرة.',
          rig.sw.group,
        );
      if (rig.sw.closed) return say('انقر على القاطعة لقطع التيار، وانتظر حتى يعود القضيب إلى الوسط، ثم غيّر شرطاً واحداً فقط.', rig.sw.group);
      if (!bar.has('field')) return say('أبقِ الأسلاك كما هي، واسحب طرف المغناطيس النعلي للأعلى أو للأسفل لتقلب القطبين.', rig.magnet);
      return say('أبقِ القطبين كما هما. انقر على المولّد لتقترب، واسحب طرف أحد السلكين أولاً إلى الطاولة، ثم بدّل السلكين.', rig.plugs[0]);
    }
    function record(sign) {
      const k = key(polarity, sign);
      if (observed.has(k)) return;
      observed.add(k);
      rows.add([
        polarity ? 'N في الأعلى وS في الأسفل' : 'S في الأعلى وN في الأسفل',
        sign > 0 ? 'من A إلى B' : 'من B إلى A',
        state.angle > 0 ? 'نحو المولّد' : 'بعيداً عن المولّد',
      ]);
      bar.done('base');
      if (observed.has(key(1 - polarity, sign))) bar.done('field');
      if (observed.has(key(polarity, -sign))) bar.done('current');
      guide();
    }
    function reset() {
      if (closeView) leave();
      flipping = settling = false;
      rig.sw.closed = false;
      polarity = flipPosition = 0;
      rig.flip(0);
      state.angle = state.speed = 0;
      rig.swing(0);
      observed.clear();
      rig.socket.forEach((p, i) => {
        connection[i] = i;
        rig.lead(i, p);
      });
      draggedLead = undefined;
      rows?.clear();
      bar.undo('base', 'field', 'current');
      guide();
    }
    const pointer = draggable(
      group,
      [
        {
          obj: rig.magnet,
          plane: 'xy',
          offset: 0,
          hint: 'اسحب القطبين للأعلى أو للأسفل، أخرِج المغناطيس واقلبه ثم أدخله',
          onStart() {
            flipping = !rig.sw.closed && !settling;
          },
          onDrag(p, start) {
            if (rig.sw.closed) return say('انقر على القاطعة أولاً لقطع التيار، ثم اقلب المغناطيس.', rig.sw.group);
            if (start && flipping) {
              const stroke = clamp(Math.abs(p.y - start.y) / 0.066, 0, 1);
              flipPosition = polarity ? 1 - stroke : stroke;
              rig.flip(flipPosition);
            }
          },
          onEnd() {
            if (!flipping) return;
            flipping = false;
            polarity = flipPosition >= 0.5 ? 1 : 0;
            settling = polarity !== flipPosition;
            guide();
          },
        },
        ...rig.plugs.map((plug, i) => ({
          obj: plug,
          plane: 'xz',
          offset: 0.052,
          hint: 'اسحب طرف السلك، وصِله بمربط آخر في المولّد',
          onStart() {
            draggedLead = i;
          },
          onDrag(p) {
            if (rig.sw.closed) return say('افتح القاطعة أولاً، ثم حرّك طرف السلك.', rig.sw.group);
            rig.lead(i, new THREE.Vector3(p.x, 0.052, p.z));
          },
          onEnd(moved) {
            draggedLead = undefined;
            if (moved && !rig.sw.closed) {
              const p = plug.position,
                nearest = rig.socket.map((v) => Math.hypot(v.x - p.x, v.z - p.z));
              const k = nearest[0] < nearest[1] ? 0 : 1;
              if (nearest[k] < 0.022 && connection[1 - i] !== k) {
                connection[i] = k;
                rig.lead(i, rig.socket[k]);
              } else {
                connection[i] = null;
                rig.lead(i, new THREE.Vector3(clamp(p.x, -0.14, 0.18), 0.008, Math.max(0.145, Math.min(p.z, 0.18))));
              }
            }
            guide();
          },
        })),
      ],
      {
        highlight: true,
        taps: [
          {
            obj: rig.source.group,
            hint: 'الاقتراب من مربطي المولّد',
            onTap() {
              closeView = true;
              bar.near(true);
              ctx.look([0.1, 0.033, 0.121], [0, 0.95, 0.45], ctx.camera.aspect < 1 ? 0.18 : 0.22, leave);
              guide();
            },
          },
          {
            obj: rig.sw.group,
            hint: 'إغلاق القاطعة أو فتحها',
            onTap() {
              if (settling || flipping) return say('انتظر حتى يعود المغناطيس إلى موضعه في الحامل، ثم أغلق القاطعة.', rig.magnet);
              rig.sw.toggle();
              guide();
            },
          },
        ],
      },
    );
    return {
      group,
      size: { w: 0.39, h: 0.265, d: 0.44 },
      view: { azim: 28, elev: 28, margin: 1.06, lookY: 0.5 },
      toggles: ['steps'],
      pointer: {
        ...pointer,
        down(ray, e) {
          if (document.body.classList.contains('predicting')) ui?.go(1);
          return pointer.down(ray, e);
        },
      },
      mount(panel) {
        ui = panel;
        bar.attach(panel);
        rows = table(['القطبان', 'التيار في القضيب', 'الانحراف']);
        panel.data.append(rows.el);
        panel.notes.append(
          note(
            'لاحظ أولاً موضع سكون القضيب تحت خيطي التعليق. عندما يكون القطب N في الأسفل والقطب S في الأعلى، يكون الحقل في الفجوة متجهاً للأعلى. تتجه شدة التيار من القطب الموجب للمولّد عبر القاطعة والأسلاك والقضيب إلى القطب السالب، ونأخذ الجهة التي فيها المولّد مرجعاً لجهة الانحراف.',
          ),
          buttons([{ text: 'إعادة كل شيء', onClick: reset }]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        rig.sw.update(dt);
        if (settling) {
          const delta = polarity - flipPosition;
          flipPosition += Math.sign(delta) * Math.min(Math.abs(delta), dt * 2);
          rig.flip(flipPosition);
          settling = Math.abs(polarity - flipPosition) > 1e-6;
          if (!settling) guide();
        }
        const i = current(),
          f = ampereForce(i, polarity ? -1 : 1);
        swingRod(state, dt, f);
        rig.swing(state.angle);
        if (rows && i && state.angle * Math.sign(f) > 0.13 && Math.abs(state.speed) < 0.3) record(Math.sign(i));
      },
      dispose() {
        pointer.dispose();
        bar.dispose();
      },
    };
  },
};
