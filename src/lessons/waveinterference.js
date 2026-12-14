import * as THREE from 'three';
import { InterferenceTank } from './kit/interferenceTank.js';
import { interferenceRig } from './kit/interferenceRig.js';
import { WATER } from './kit/rippleRig.js';
import { draggable, clamp } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';
import { buttons, note, table, chart } from './kit/ui.js';

export default {
  id: 'waveinterference',
  fig: '',
  title: 'رصد تداخل أمواج الماء',
  stampText: 'رصد',
  predict: {
    q: 'قضيبان يهتزان بتوافق فيولّدان أمواجاً على الماء. إذا رفعنا أحد القضيبين عند منطقة تبقى هادئة نسبياً، فكيف قد يتغير الاهتزاز هناك؟',
    options: ['يشتد على العكس', 'يضعف حتماً', 'لا يتغير أبداً'],
    answer: 0,
    hint: 'قارن اهتزاز الموضع نفسه خلال عدة أدوار.',
  },
  conclusion: {
    page: 79, rect: [63.76, 361.5, 378.76, 426.4],
    quote: 'بعد أن تلتقي هاتان الموجتان، يتشكل في منطقة تراكبهما شكل فيه مناطق هادئة نسبياً ومناطق تهتز بشدة على سطح الماء، ومواضع هذين النوعين من المناطق ثابتة.',
    why: 'عندما تلتقي قمة بقمة أو قعر بقعر يشتد الاهتزاز؛ وعندما تلتقي موجتان انتقالاهما متعاكسان قد يصغر الانتقال المحصّل. ومنطقة الضعف لا تعني أنه لا تصلها أمواج. فإذا رفعنا أحد القضيبين، فقد يصبح الاهتزاز أوضح في الموضع الذي كانت تتلاشى فيه الموجتان. ولقطة واحدة لسطح ماء مستوٍ لا تثبت أن الاهتزاز هناك ضعيف باستمرار.',
    src: 'الاهتزازات والأمواج · التداخل والحيود',
  },
  create(ctx) {
    const tank = new InterferenceTank(),
      rig = interferenceRig(tank),
      { group } = rig;
    const reference = new THREE.Mesh(
      new THREE.TorusGeometry(0.005, 0.0005, 6, 24),
      new THREE.MeshBasicMaterial({ color: 0x656c5b }),
    );
    reference.rotation.x = -Math.PI / 2;
    reference.position.y = WATER + 0.001;
    reference.visible = false;
    group.add(reference);
    let on = false,
      near = false,
      settling = false,
      changedAt = 0,
      capture = null,
      live = [],
      weak = null,
      strong = null,
      single = null,
      point,
      origin,
      originalLift,
      ui,
      rows,
      plot;
    const records = [];
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: [
        {
          id: 'source',
          title: 'منبعان متوافقان',
          todo: 'شغّل المنبع، وارصد القضيبين على الصفيحة المهتزة نفسها.',
          target: () => (near ? null : on ? rig.rods.find((_, i) => !tank.active[i]) : rig.knob),
        },
        { id: 'contrast', title: 'قارن الاهتزاز في موضعين', todo: 'اختر موضعين على سطح الماء، وسجّل كلاً منهما خمسة أدوار متتالية.' },
        {
          id: 'single',
          title: 'رفع قضيب في الموضع نفسه للمقارنة',
          todo: 'أبقِ الموضع الأضعف، وارفع أحد القضيبين ثم سجّل.',
          target: () => (near ? null : rig.rods[1]),
        },
        {
          id: 'restore',
          title: 'أعِد القضيب وقِس مجدداً',
          todo: 'أعِد القضيب إلى الماء، وسجّل من جديد في الموضع الأصلي.',
          target: () => (near ? null : rig.rods.find((_, i) => !tank.active[i])),
        },
      ],
    });
    const mode = () => tank.active.filter(Boolean).length;
    const stable = () => on && tank.time - changedAt >= 3;
    const samePoint = () => weak && Math.hypot(rig.marker.position.x - weak.x, rig.marker.position.z - weak.z) < 0.004;
    const condition = () =>
      mode() === 2 ? 'القضيبان في الماء' : mode() === 1 ? (tank.active[0] ? 'القضيب الأيسر وحده في الماء' : 'القضيب الأيمن وحده في الماء') : 'القضيبان مرفوعان';
    const rms = (s) => Math.sqrt(s.reduce((sum, p) => sum + p[1] ** 2, 0) / s.length);
    function guide() {
      if (capture) return bar.say('يُسجَّل الاهتزاز المتواصل عند P، نحو خمسة أدوار. أبقِ العلامة والقضيب المغمور ثابتين.');
      if (near === 'trace') return bar.say('هنا يظهر الاهتزاز المتواصل في الموضع الأصلي P، والمحور الأفقي نحو \u20661 s\u2069. بعد العودة إلى المنظر الكامل يمكنك نقل P أو رفع القضيبين وإنزالهما.');
      if (!on) return bar.say('انقر على المفتاح الأحمر خلف الحوض. بعد إيقاف التحريض، تستمر الأمواج التي انطلقت بالانتشار والتخامد.');
      if (!mode()) return bar.say('القضيبان كلاهما خارج الماء. أنزِل قضيباً واحداً على الأقل إلى الماء.');
      if (!stable()) return bar.say('تغيّرت الشروط للتو؛ انتظر حتى تمر التموجات الموجودة، ثم قارن الاهتزاز المتواصل.');
      if (!bar.has('source')) return bar.say('اجعل القضيبين في الماء، ليضربا الماء بتوافق بالصفيحة المهتزة المشتركة، ثم ارصد التموجات المتراكبة.');
      if (bar.finished) return bar.say('أُجريت في الموضع نفسه ثلاث مقارنات: منبعان، ثم منبع واحد، ثم منبعان من جديد. ويحتفظ الدفتر بمنحنيات الاهتزاز الفعلية.');
      if (bar.current === 'contrast') {
        if (mode() !== 2) return bar.say('أعِد القضيبين أولاً إلى الماء، وقارن الاهتزاز في مواضع مختلفة بوجود منبعين.');
        return bar.say(
          near
            ? 'انقر على سطح الماء أو اسحب الحلقة الحمراء لتنقل P؛ ثم انقر على الحلقة الحمراء لتسجّل نحو خمسة أدوار. ابحث على امتداد التموجات عن موضع آخر يختلف اهتزازه بوضوح.'
            : 'انقر على سطح الماء لتقترب. اختر الموضع بالحلقة الحمراء P، ثم انقر عليها لتسجّل الاهتزاز المتواصل.',
        );
      }
      if (!samePoint()) return bar.say('اسحب الحلقة الحمراء P عائداً إلى الحلقة الرمادية المتروكة، لتقارن في الموضع نفسه من سطح الماء.');
      if (bar.current === 'single')
        return bar.say(
          mode() === 2
            ? (near ? 'عُد إلى المنظر الكامل، ثم ' : '') + 'ارفع المقبض البني الأسطواني لأحد القضيبين الرفيعين، وأبقِ القضيب الآخر في الماء.'
            : 'P ما زالت في الموضع الأضعف الأصلي. انقر على الحلقة الحمراء لتسجّل، وانظر هل يشتد الاهتزاز بعد رفع القضيب.',
        );
      return bar.say(
        mode() === 1
          ? (near ? 'عُد إلى المنظر الكامل، ثم ' : '') + 'أنزِل القضيب المرفوع، ثم سجّل في الموضع الأصلي P.'
          : 'عاد القضيبان إلى الماء. انقر على الحلقة الحمراء لتسجّل، وتحقّق هل عاد الموضع الأصلي هادئاً نسبياً.',
      );
    }
    function enter() {
      if (document.body.classList.contains('predicting')) ui?.go(1);
    }
    function cancel() {
      capture = null;
      live = [];
    }
    function toggle() {
      enter();
      on = !on;
      settling = true;
      changedAt = tank.time;
      cancel();
      guide();
    }
    function setRod(i, active) {
      if (tank.active[i] === active) return;
      tank.active[i] = active;
      changedAt = tank.time;
      settling = true;
      cancel();
      rig.animate();
      guide();
    }
    function inspect() {
      near = 'water';
      bar.near(true);
      ctx.look([0, WATER, 0.025], [0, 1, 0.025], ctx.camera.aspect < 1 ? 0.72 : 0.5, leave);
      guide();
    }
    function leave() {
      near = false;
      ctx.back();
      bar.near(false);
      guide();
    }
    function locate(p) {
      enter();
      rig.marker.position.x = clamp(p.x, -0.12, 0.12);
      rig.marker.position.z = clamp(p.z, 0.02, 0.1);
      cancel();
      guide();
    }
    function record() {
      enter();
      if (capture || !on || !stable() || !mode()) return guide();
      capture = {
        x: rig.marker.position.x,
        z: rig.marker.position.z,
        active: [...tank.active],
        label: condition(),
        start: tank.time,
        samples: [],
      };
      guide();
    }
    function finish() {
      const r = capture,
        previousStep = bar.current;
      capture = null;
      r.rms = rms(r.samples);
      records.push(r);
      rows.el.hidden = false;
      rows.add([
        String(records.length),
        r.label,
        String(Math.round(r.x * 1000)) + ', ' + Math.round(r.z * 1000),
        r.rms.toFixed(4),
      ]);
      if (!bar.has('contrast') && r.active.every(Boolean)) {
        for (const old of records) {
          if (old === r || !old.active.every(Boolean) || Math.hypot(old.x - r.x, old.z - r.z) < 0.012) continue;
          const lo = old.rms < r.rms ? old : r,
            hi = old.rms < r.rms ? r : old;
          if (hi.rms > 0.004 && lo.rms / hi.rms < 0.45) {
            weak = lo;
            strong = hi;
            bar.done('contrast');
            reference.position.x = lo.x;
            reference.position.z = lo.z;
            reference.visible = true;
            break;
          }
        }
      } else if (weak && samePoint() && mode() === 1 && r.rms > weak.rms * 1.4) {
        single = r;
        bar.done('single');
      } else if (bar.has('single') && samePoint() && mode() === 2 && r.rms < single.rms * 0.6) bar.done('restore');
      plot.el.hidden = false;
      const selected = bar.has('contrast')
        ? [strong, weak, single, r].filter((s, i, a) => s && a.indexOf(s) === i)
        : records.slice(-3);
      plot.series = selected.map((r, i) => ({
        color: ['#9e704e', '#27636c', '#735887', '#474f59'][i % 4],
        points: r.samples,
      }));
      plot.el.querySelector('.note').textContent =
        selected
          .map((r, i) => ['البني المحمر', 'الأزرق المخضر', 'البنفسجي', 'الرمادي الداكن'][i] + ': التسجيل ' + (records.indexOf(r) + 1) + ' ' + r.label)
          .join('؛ ') + '. المحور الأفقي هو الزمن، والعمودي ارتفاع الموجة المنسوب، بالمقياس نفسه.';
      plot.draw();
      guide();
      if (previousStep === 'contrast' && bar.has('contrast'))
        bar.say(
          'الاهتزاز في الموضعين ' +
            strong.rms.toFixed(4) +
            '، ' +
            weak.rms.toFixed(4) +
            ' (منسوب). تركت الحلقة الرمادية الموضع الأضعف.' +
            (samePoint() ? 'أبقِ P، وعُد إلى المنظر الكامل وارفع أحد القضيبين.' : 'أعِد P إلى الحلقة الرمادية، ثم عُد إلى المنظر الكامل وارفع أحد القضيبين.'),
        );
      else if (previousStep === 'single' && bar.has('single'))
        bar.say(
          'في الموضع نفسه P ازداد الاهتزاز من ' +
            weak.rms.toFixed(4) +
            ' إلى ' +
            single.rms.toFixed(4) +
            '، أي أنه اشتد بعد رفع القضيب. عُد إلى المنظر الكامل وأعِد القضيب، ثم سجّل في الموضع الأصلي.',
        );
      else if (previousStep === 'restore' && bar.has('restore'))
        bar.say('بعد إعادة القضيبين، انخفض الاهتزاز في الموضع الأصلي إلى ' + r.rms.toFixed(4) + ' (منسوب). حُفظت المنحنيات الثلاثة، ويمكنك المقارنة في الدفتر.');
      else if (bar.current === 'contrast')
        bar.say(
          'سُجّل الاهتزاز ' + r.rms.toFixed(4) + ' (جذر متوسط المربعات المنسوب). ابحث على سطح الماء عن موضع آخر يختلف اهتزازه بوضوح، ولا تكتفِ بالنظر هل السطح مستوٍ في هذه اللحظة.',
        );
      else if (bar.current === 'single' && mode() === 1 && samePoint())
        bar.say('لم يشتد الاهتزاز هنا بوضوح بعد رفع القضيب. يمكنك إعادة القضيبين، واختيار موضع للمقارنة في منطقة ضعف أوضح.');
    }
    tank.onStep = () => {
      const h = tank.sample(rig.marker.position.x, rig.marker.position.z);
      live.push([tank.time, h]);
      while (live.length && tank.time - live[0][0] > 1.01) live.shift();
      if (capture) {
        capture.samples.push([tank.time - capture.start, h]);
        if (tank.time - capture.start >= 1) finish();
      }
    };
    const pointer = draggable(
      group,
      [
        ...rig.rods.map((rod, i) => ({
          obj: rod,
          plane: 'xy',
          offset: -0.06,
          enabled: () => !near,
          hint: 'اسحب المقبض للأعلى وللأسفل لترفع القضيب الرفيع أو تعيده',
          onStart(p) {
            origin = p?.y;
            originalLift = rod.userData.lift;
          },
          onDrag(p) {
            if (origin === undefined) return;
            rod.userData.lift = clamp(originalLift + p.y - origin, 0, 0.029);
            setRod(i, rod.userData.lift <= 0.0035);
            rig.animate();
          },
          onEnd() {
            rod.userData.lift = rod.userData.lift < 0.0145 ? 0 : 0.029;
            setRod(i, rod.userData.lift === 0);
            rig.animate();
          },
        })),
        {
          obj: rig.marker,
          plane: 'xz',
          offset: WATER + 0.002,
          hint: 'اسحب P لتختار الموضع؛ وانقر على الحلقة الحمراء لتسجّل خمسة أدوار',
          onDrag: locate,
          onTap: record,
        },
        {
          obj: rig.water,
          plane: 'xz',
          offset: WATER,
          hint: 'اقترب أو اختر موضعاً على سطح الماء',
          onStart(p) {
            point = p?.clone();
          },
          onTap() {
            if (near !== 'water') inspect();
            else if (point) locate(point);
          },
        },
      ],
      {
        highlight: true,
        taps: [
          { obj: rig.knob, hint: 'شغّل المنبعين المتوافقين أو أطفئهما', onTap: toggle },
          {
            obj: rig.screen,
            hint: 'اقترب من سجل الاهتزاز عند P',
            onTap() {
              near = 'trace';
              bar.near(true);
              ctx.look([0, 0.0265, 0.19], [0, 1, 0.025], ctx.camera.aspect < 1 ? 0.52 : 0.26, leave);
              guide();
            },
          },
        ],
      },
    );
    function reset() {
      on = settling = false;
      tank.clear();
      tank.active = [true, true];
      rig.rods.forEach((r) => (r.userData.lift = 0));
      changedAt = 0;
      cancel();
      weak = strong = single = null;
      reference.visible = false;
      records.length = 0;
      rows.clear();
      rows.el.hidden = plot.el.hidden = true;
      plot.series = [];
      rig.marker.position.set(0, WATER + 0.002, 0.065);
      bar.undo('source', 'contrast', 'single', 'restore');
      rig.animate();
      leave();
    }
    rig.animate();
    rig.drawTrace([], 'سطح الماء عند P · ارتفاع الموجة المنسوب');
    return {
      group,
      pointer,
      toggles: ['steps'],
      size: { w: 0.56, d: 0.49, h: 0.125 },
      view: { elev: 49, azim: -6, margin: 1.06, lookY: 0.4 },
      mount(panel) {
        ui = panel;
        bar.attach(ui);
        rows = table(['التسجيل', 'القضبان المغمورة', 'موضع P \u2066x,z / mm\u2069', 'جذر متوسط مربع ارتفاع الموجة']);
        plot = chart({
          x: { label: 't / s', min: 0, max: 1.05 },
          y: { label: 'ارتفاع الموجة المنسوب', min: -0.06, max: 0.06 },
          legend: 'يسجّل المنحني نحو خمسة أدوار، وليس صورة واحدة للتموجات. والقيم المسجلة للمقارنة في النموذج نفسه فقط، ولا تمثل ارتفاع سطح الماء الفعلي بالمليمتر.',
        });
        rows.el.hidden = plot.el.hidden = true;
        ui.data.append(rows.el, plot.el);
        ui.notes.append(
          note(
            'يحرّك القضيبين صفيحة مهتزة واحدة، فتواتر كل منهما \u20665 Hz\u2069 وفرق الطور صفر. سرعة الموجة في النموذج \u20660.16 m/s\u2069، والمسافة بين المنبعين \u206690 mm\u2069؛ وتظهر تموجات السطح وظلالها مكبّرة. والحلقة الحمراء وشاشة التسجيل أدوات رصد مساعدة. انقر على سطح الماء لتختار P، ويستمر التسجيل الواحد نحو \u20661 s\u2069.',
          ),
          buttons([
            {
              text: 'ابحث من جديد عن موضعين للمقارنة',
              onClick() {
                weak = strong = single = null;
                reference.visible = false;
                records.length = 0;
                rows.clear();
                rows.el.hidden = plot.el.hidden = true;
                bar.undo('contrast', 'single', 'restore');
                cancel();
                guide();
              },
            },
            { text: 'أعِد كل شيء', onClick: reset },
          ]).el,
        );
        guide();
      },
      update(dt) {
        bar.update(dt);
        const before = stable();
        if (on || settling) {
          tank.advance(dt, on);
          rig.animate();
          if (on && stable() && mode() === 2 && !bar.has('source')) bar.done('source');
          if (!before && stable()) guide();
          if (
            !on &&
            !tank.surface.some((h) => Math.abs(h) > 0.0001) &&
            !tank.previous.some((h) => Math.abs(h) > 0.0001)
          ) {
            settling = false;
          }
        }
        const values = capture ? capture.samples : live.map(([t, h]) => [t - (live[0]?.[0] || 0), h]);
        rig.drawTrace(values, (on ? condition() : tank.time > 0 ? 'بعد إيقاف الاهتزاز' : 'المنبع غير مشغّل') + ' · ارتفاع الموجة المنسوب عند P', !!capture);
      },
      dispose() {
        tank.onStep = null;
        pointer.dispose();
        bar.dispose();
        rig.dispose();
      },
    };
  },
};
