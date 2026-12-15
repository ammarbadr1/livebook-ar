// 可拆变压器：接线决定原、副绕组；指针是当前所接两抽头间的交流有效值。
import * as THREE from 'three';
import { transformerRig, AC_STOPS, LEGS, CORE_Z, LEG_TOP, BASE_H } from './kit/transformerRig.js';
import { transformerReadings, TAP_TURNS } from './kit/transformer.js';
import { draggable } from './kit/interact.js';
import { lessonBar } from './kit/lessonbar.js';

import { transformerNotebook } from './kit/transformerNotebook.js';
import { qaFlow } from './kit/chemlesson.js';

const mid = (LEGS[0] + LEGS[1]) / 2;
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const titles = { plan: 'حدّد الخطة', core: 'ركّب النواة الحديدية', secondary: 'ثبّت لفات الابتدائية', primary: 'ثبّت لفات الثانوية' };
export default {
  id: 'transformer',
  fig: '',
  title: 'استقصاء العلاقة بين جهدي الوشيعتين الابتدائية والثانوية للمحوّل وعدد لفاتهما',
  stampText: 'استقصاء',
  predict: {
    q: 'إذا وُصلت الوشيعة الابتدائية بمنبع التيار المتناوب المنخفض نفسه، وبقي عدد لفاتها ثابتاً، وضاعفنا عدد اللفات الفعّالة للوشيعة الثانوية، فكيف يصبح جهد الثانوية؟',
    options: ['نحو ضعف قيمته الأصلية', 'نحو نصف قيمته الأصلية', 'يبقى ثابتاً'],
    answer: 0,
    hint: 'ما العلاقة بين جهدي طرفي الوشيعتين الابتدائية والثانوية للمحوّل وعدد لفات كل منهما؟',
  },
  conclusion: {
    page: 64,
    rect: [217.04, 329.12, 531.48, 421.9],
    quote: 'تدل التجربة والتحليل النظري على أن نسبة جهدي الوشيعتين الابتدائية والثانوية للمحوّل المثالي تساوي نسبة عددي لفاتهما، أي',
    why: 'التدفق المغناطيسي المتناوب المشترك يولّد في كل لفة قوة محركة كهربائية متحرّضة. وكلما ازداد عدد اللفات ازدادت القوة المحركة المتحرّضة. والقراءات الفعلية تتأثر بمقاومة اللفات وتسرّب التدفق وحمل جهاز القياس.',
    src: 'تجارب إضافية · الكهرباء والمغناطيسية',
  },
  create(ctx) {
    const rig = transformerRig(),
      { group, coils, yoke, meter, leads } = rig;
    const parts = [...coils.map((c) => c.group), yoke];
    const homes = [...rig.homes, rig.homeYoke];
    const seated = [null, null, null];
    const seat = (i, leg, lifted = false) =>
      point(
        i === 2 ? mid : LEGS[leg],
        i === 2 || lifted ? LEG_TOP + (lifted && i !== 2 ? 0.003 : 0) : BASE_H,
        CORE_Z,
      );
    let ui, book, aim, ray, returning, cancel, primaryRead;
    let trials = [],
      index = 0,
      on = false,
      checked = false,
      sampled = false,
      near = false,
      settled = false,
      stable = 0;
    const bar = lessonBar({
      ...ctx,
      group,
      back: leave,
      steps: Object.keys(titles).map((id) => ({
        id,
        title: titles[id],
        todo: titles[id],
        target: () => aim,
      })),
    });
    function pick(parent, w, h, d, x, y, z) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ visible: false }));
      mesh.userData.pick = true;
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    }
    const partsPick = parts.map((o, i) =>
      i === 2 ? pick(o, 0.15, 0.021, 0.03, 0, 0.01, 0) : pick(o, 0.068, 0.061, 0.095, 0, 0.03, 0.014),
    );
    const plugs = leads.map((l, i) =>
      i < 2
        ? pick(l.obj, 0.014, 0.019, 0.016, 0, 0.009, 0)
        : l.obj.children[0].children.find((o) => o.userData.pick),
    );
    const dial = AC_STOPS.map((s, i) => {
      const a = -Math.PI * 0.66 + (i * Math.PI) / 2;
      return pick(meter.group, 0.018, 0.002, 0.012, 0.0315 * Math.sin(a), 0.019, 0.0365 - 0.0315 * Math.cos(a));
    });
    function pair(i) {
      const a = leads[i],
        b = leads[i + 1];
      if (a.side === null || a.side !== b.side || a.turns === b.turns) return null;
      const lo = Math.min(a.turns, b.turns),
        hi = Math.max(a.turns, b.turns);
      return { side: a.side, lo, hi, n: hi - lo, key: [a.side, lo, hi].join('/') };
    }
    function readings() {
      const p = pair(0),
        v = pair(2),
        same = p && v && p.side === v.side;
      return transformerReadings({
        primary: p?.n || 0,
        secondary: v?.n || 0,
        energized: on,
        coreClosed: seated[2] !== null,
        meterSide: v && meter.stop ? (same ? 'primary' : 'secondary') : null,
        range: AC_STOPS[meter.stop].range || 50,
        meterTurns: v?.n || 0,
        overlapTurns: same ? Math.max(0, Math.min(p.hi, v.hi) - Math.max(p.lo, v.lo)) : 0,
      });
    }
    const needPrimary = () => !primaryRead || primaryRead.key !== pair(0)?.key;
    const best = () => AC_STOPS.findIndex((s) => s.range >= readings().meterV);
    function matchesPlan() {
      const src = pair(0),
        v = pair(2),
        trial = trials[index];
      return !!(
        trial &&
        src &&
        v &&
        src.n === trial[0] &&
        (needPrimary() ? src.key === v.key : v.side !== src.side && v.n === trial[1])
      );
    }
    function nextLead(start, side, n) {
      const a = leads[start],
        b = leads[start + 1];
      const correct = (l) => l.side === side && (l.turns === 0 || l.turns === n);
      return leads[start + (correct(a) && (!correct(b) || a.turns === b.turns) ? 1 : 0)].obj;
    }
    function guidance() {
      if (!trials.length) return ['اختر عدد لفات الثانوية في المجموعة الأولى، وانقر «سجّل الخطة» ثم ركّب الوشيعتين. والخطوات والتوقع اختيارية.'];
      if (seated.includes(null)) {
        const i = seated.indexOf(null);
        return i === 2
          ? ['اسحب النير الأفقي إلى أعلى العمودين، لتنغلق النواة الحديدية.', parts[i]]
          : ['وجّه الثقب المربع للوشيعة نحو رأس عمود النواة الفارغ، ثم أفلت لتنزل عليه.', parts[i]];
      }
      if (index === trials.length)
        return on
          ? ['سُجّلت المجموعات الخمس كاملة. افصل منبع التيار المتناوب المنخفض، ثم قارن بالكتاب.', rig.power]
          : ['في القراءات الخمس، كانت نسبة الجهود قريبة دائماً من نسبة اللفات. افتح الاستنتاج، وقارن بعلاقة المحوّل المثالي.'];
      const [n1, n2] = trials[index],
        src = pair(0),
        probe = pair(2);
      if (on && !matchesPlan()) return ['افصل التيار أولاً، ثم انقل الأسلاك بحسب وصل القياس التالي.', rig.power];
      if (!src || src.n !== n1) {
        const side = leads[0].side ?? leads[1].side ?? 0;
        return ['صِل سلكي المنبع بمربطي \u20660\u2069 و' + n1 + ' لفة للوشيعة نفسها.', nextLead(0, side, n1)];
      }
      const primary = needPrimary(),
        side = primary ? src.side : 1 - src.side,
        n = primary ? n1 : n2;
      const wired = primary ? probe?.key === src.key : probe?.side === side && probe.n === n;
      if (!wired)
        return [
          primary ? 'صِل المجسّين على التفرع بالمربطين الموصولين بالمنبع، لتقيس الجهد الابتدائي.' : 'صِل المجسّين بمربطي \u20660\u2069 و' + n2 + ' لفة للوشيعة الثانوية.',
          nextLead(2, side, n),
        ];
      if (!checked) return ['قارن بمخطط الدارة، وتحقق من سلكي المنبع والمجسّين واحداً واحداً، ثم أكّد.'];
      if (!on && meter.stop !== 3)
        return [
          near ? 'انقر تدريجة \u206650 V ~\u2069، وقِس أولاً بأكبر مجال.' : 'انقر على المينا لتقترب، واختر أكبر تدريجة جهد متناوب للقياس التجريبي.',
          near ? meter.selector : meter.face,
        ];
      if (!on && near) return ['اخترت أكبر مجال. عُد إلى المنظر الكامل، وشغّل المنبع.'];
      if (!on) return ['انتهى التحقق. شغّل منبع التيار المتناوب \u20663 V\u2069، وانظر انحراف المؤشر.', rig.power];
      if (!sampled) return ['انظر أولاً إلى الانحراف على أكبر مجال، وانتظر حتى يستقر المؤشر.', near ? null : meter.face];
      if (!near) return ['انقر على المينا لتقترب، واختر المجال المناسب بحسب انحراف القياس التجريبي.', meter.face];
      if (!meter.stop) return ['جهاز القياس مطفأ. اختر تدريجة الجهد المتناوب، وراقب المؤشر.'];
      if (readings().meterV > AC_STOPS[meter.stop].range) return ['تجاوز المؤشر نهاية التدريج. استعمل تدريجة جهد متناوب أكبر.'];
      if (meter.stop !== best()) return ['انحراف المؤشر صغير جداً. انقر تدريجة جهد متناوب أصغر لا يتجاوزها المؤشر.'];
      if (!settled) return ['انتظر حتى يستقر المؤشر، ثم اقرأ الحلقة الداخلية السوداء.'];
      return ['اقرأ الحلقة الداخلية السوداء، وحوّلها إلى فولط بحسب المجال المختار، ثم سجّل القراءة.'];
    }
    function guide(prefix = '') {
      const [msg, target] = guidance();
      aim = target || null;
      bar.say(prefix + msg);
      if (!book) return;
      const { range, digits } = AC_STOPS[meter.stop];
      const primary = needPrimary();
      book.fields({
        planning: !trials.length,
        check: !!trials[index] && leads.every((l) => l.side !== null) && !on && !checked,
        reading: near && on && sampled && settled && meter.stop === best() && matchesPlan(),
        primary,
        finished: bar.finished,
        range: near && range,
        digits,
      });
      if (trials.length) book.diagram(leads, pair(0), pair(2), !on && trials[index]);
    }
    function warn(text, target) {
      aim = target || null;
      bar.say(text);
    }
    function leave() {
      if (near) ctx.back();
      near = false;
      bar.near(false);
      guide();
    }
    function inspect() {
      if (near) return;
      near = true;
      bar.near(true);
      ui.fold(false);
      const portrait = ctx.camera.aspect < 1;
      ctx.look([0.155, 0.019, portrait ? -0.008 : -0.023], [0, 1, 0.015], 0.34, leave);
      guide();
    }
    function inspectScale() {
      if (near && on && sampled && meter.stop === best() && ctx.camera.aspect < 1)
        ctx.look([0.155, 0.019, -0.067], [0, 1, 0.015], 0.17, leave);
    }
    function plan(first) {
      if (trials.length) return;
      trials = [first, ...[100, 200, 400].filter((n) => n !== first)]
        .map((n) => [200, n])
        .concat([
          [100, 200],
          [400, 200],
        ]);
      book.planned(first);
      bar.done('plan');
      guide('أبقِ الوشيعة الابتدائية أولاً على 200 لفة.');
    }
    const hint = (enabled, text) => () => (ui?.step === 1 && enabled() ? text : '');
    // 拖动平面经过起点和柱顶（或接线柱）。抓住器材的哪一点，就一直从那一点跟手。
    function carried(obj, target, clearance = 0) {
      const origin = obj.position.clone(),
        dy = target.y - origin.y,
        dz = target.z + clearance - origin.z;
      const slope = Math.abs(dz) > 0.004 ? dy / dz : 0;
      const plane = new THREE.Plane()
        .setFromNormalAndCoplanarPoint(point(0, 1, -slope).normalize(), origin)
        .applyMatrix4(group.matrixWorld);
      function hit(surface) {
        const p = ray?.ray.intersectPlane(surface, new THREE.Vector3());
        return p && group.worldToLocal(p);
      }
      const start = hit(plane);
      const offset = start && origin.clone().sub(start);
      // 靠近铁芯前先提过柱顶，之后在柱顶上方平移，方孔边缘不会扫过铁柱。
      const top = new THREE.Plane(point(0, 1, 0), -(target.y - (offset?.y || 0))).applyMatrix4(group.matrixWorld);
      return (fallback) => {
        let p = hit(plane);
        if (clearance && p && offset && p.y + offset.y > target.y) p = hit(top);
        obj.position.copy(p && offset ? p.add(offset) : fallback);
        obj.position.clamp(point(-0.32, 0, -0.155), point(0.24, 0.18, 0.22));
      };
    }
    function settle(obj, to, done, draw, lower = false) {
      returning = { obj, from: obj.position.clone(), to, time: 0, done, draw, lower };
    }
    function assemble(i) {
      const obj = parts[i],
        enabled = () => !near && !returning && seated[i] === null;
      let move, plannedAtPickup;
      return {
        obj: partsPick[i],
        anchor: obj,
        keepOffset: true,
        plane: 'xz',
        enabled,
        hint: hint(enabled, i === 2 ? 'اسحب: أغلق النير' : 'اسحب: أدخل الوشيعة'),
        onStart() {
          plannedAtPickup = trials.length > 0;
          move = carried(obj, seat(i, i === 2 ? 0 : i, true), i === 2 ? 0.09 : 0.05);
        },
        onDrag(p) {
          if (i === 2 && seated.slice(0, 2).includes(null)) return warn('أدخل الوشيعتين على العمودين أولاً، ثم أغلق النير.');
          move(p);
        },
        onEnd(moved) {
          if (!moved || obj.position.equals(homes[i])) return;
          if (!plannedAtPickup) return settle(obj, homes[i], () => guide());
          const leg = [0, 1].find(
            (k) =>
              (i === 2 || !seated.slice(0, 2).includes(k)) && obj.position.distanceTo(seat(i, k, true)) < 0.018,
          );
          const fits = !cancel && leg !== undefined;
          settle(
            obj,
            fits ? seat(i, leg) : homes[i],
            () => {
              if (fits) seated[i] = leg;
              if (seated[2] !== null) bar.done('core');
              guide(fits ? (i === 2 ? 'انغلقت النواة الحديدية.' : 'استقرت الوشيعة في مكانها.') : 'لم تكن موجّهة نحو رأس العمود، فأُعيدت القطعة.');
            },
            null,
            fits && i !== 2,
          );
        },
      };
    }
    function wire(i) {
      const l = leads[i],
        enabled = () => seated[2] !== null && !near && !returning && index < trials.length;
      let move, from;
      return {
        obj: plugs[i],
        anchor: l.obj,
        keepOffset: true,
        plane: 'xz',
        enabled,
        hint: hint(enabled, i < 2 ? 'اسحب: غيّر وصل سلك المنبع' : 'اسحب: غيّر وصل المجسّ'),
        onStart() {
          from = l.obj.position.clone();
          move = carried(l.obj, rig.tap(0, 0));
        },
        onDrag(p) {
          if (on) return warn('لا تلمس مرابط الوصل والتيار موصول. افصل التيار أولاً، ثم غيّر الوصل.', rig.power);
          move(p);
          rig.drawLead(i);
        },
        onEnd(moved) {
          if (!moved || on || l.obj.position.equals(from)) return;
          let hit,
            distance = 0.016;
          for (let side = 0; side < 2; side++)
            for (const turns of TAP_TURNS) {
              const pos = rig.tap(side, turns),
                d = pos.distanceTo(l.obj.position);
              if (d < distance) {
                distance = d;
                hit = { side, turns, pos };
              }
            }
          if (!hit || cancel)
            return settle(
              l.obj,
              from,
              () => guide('لم يلامس مربط وصل، فأُعيد إلى مكانه.'),
              () => rig.drawLead(i),
            );
          const mate = leads[i ^ 1];
          if (mate.side === hit.side && mate.turns === hit.turns)
            return settle(
              l.obj,
              from,
              () =>
                guide(i < 2 ? 'لا يجوز وصل سلكي المنبع بالمربط نفسه، فهذا يسبب دارة قصيرة.' : 'المجسّان على المربط نفسه، فلا يمكن قياس الجهد بين طرفي الوشيعة.'),
              () => rig.drawLead(i),
            );
          const old = pair(0)?.key;
          l.side = hit.side;
          l.turns = hit.turns;
          l.obj.position.copy(hit.pos);
          if (i >= 2) l.obj.position.z += 0.004;
          if (old !== pair(0)?.key) primaryRead = null;
          checked = sampled = false;
          stable = 0;
          rig.drawLead(i);
          guide();
        },
      };
    }
    function confirm() {
      if (!matchesPlan()) return guide('الوصل لا يطابق هذا القياس.');
      checked = true;
      guide('الوصل يطابق الخطة.');
    }
    function toggle() {
      if (on) {
        on = checked = sampled = settled = false;
        stable = 0;
        if (index === trials.length) bar.done('primary');
        guide(index === 3 && !needPrimary() && pair(0)?.n === 200 ? 'الجولتان تشتركان في تسجيل \u2066200\u2069 لفة للابتدائية و\u2066200\u2069 للثانوية.' : 'فُصل المنبع.');
        return;
      }
      if (!trials.length || seated[2] === null) return guide('يبقى المنبع مفصولاً.');
      if (!checked) return guide('لم يُتحقق من الوصل بعد، فيبقى المنبع مفصولاً.');
      if (meter.stop !== 3) return guide('اختر أولاً أكبر مجال، لحماية جهاز القياس.');
      on = true;
      stable = 0;
      guide('أضاء المصباح الدال.');
    }
    function range(i) {
      if (on && !sampled && i !== 3) return warn('انظر أولاً إلى الانحراف بوضوح على أكبر مجال، ثم غيّر التدريجة.');
      if (i !== meter.stop) settled = false;
      meter.setStop(i);
      if (!on && near && checked && i === 3) leave();
      else guide();
    }
    function submit(value) {
      if (!on || !near || !sampled || !settled || meter.stop !== best() || !matchesPlan()) return guide();
      const { range: full, digits } = AC_STOPS[meter.stop];
      const div = full / 50;
      const v = Number(readings().meterV.toFixed(digits));
      if (!Number.isFinite(value)) return warn('أدخل أولاً الجهد الذي قرأته، بالفولط.');
      const record = value.toFixed(digits);
      if (Math.abs(Number(record) - v) > div / 2 + 1e-9) {
        if (full !== 10 && Math.abs(value - (v * 10) / full) < 0.15)
          return warn('قرأت تدريج الحلقة الداخلية صحيحاً. اضرب رقم التدريج بـ ' + full + ' / 10، لتحوّله إلى فولط.');
        return warn('القراءة ' + (value > v ? 'أكبر من اللازم' : 'أصغر من اللازم') + '. انظر إلى الخطوط السوداء التي يمر بها رأس المؤشر، فكل قسم صغير ' + div + ' V.');
      }
      if (needPrimary()) {
        primaryRead = { key: pair(0).key, value: record };
        leave();
        guide('الجهد الابتدائي نحو ' + record + ' V، وقد سُجّل.');
        return;
      }
      const [n1, n2] = trials[index];
      book.add(n1, primaryRead.value, n2, record);
      index++;
      if (index === 3) bar.done('secondary');
      leave();
      if (index === trials.length) return guide('عندما يكون الجهد الابتدائي نحو \u20663 V\u2069 والثانوية مثبتة على 200 لفة، كلما ازداد عدد لفات الابتدائية انخفض الجهد الثانوي.');
      const feedback = index === 3
        ? 'عندما يكون الجهد الابتدائي نحو \u20663 V\u2069 والابتدائية مثبتة على 200 لفة، كلما ازداد عدد لفات الثانوية ارتفع الجهد الثانوي.'
        : 'الجهد الثانوي لهذه المجموعة نحو ' + record + ' V.';
      guide(feedback);
    }
    const powerEnabled = () => !near && !bar.finished;
    const faceEnabled = () => !near && checked && matchesPlan();
    const selectorEnabled = () => near;
    const tip = ctx.tag('', 'pill');
    const hideTip = () => tip.loc(group, 0, -9, 0);
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    const manip = draggable(
      group,
      [
        ...parts.map((_, i) => assemble(i)),
        ...leads.map((_, i) => wire(i)),
        {
          obj: meter.selector,
          plane: 'xz',
          offset: 0.022,
          enabled: selectorEnabled,
          hint: hint(selectorEnabled, 'أدِر: اختر المجال'),
          onDrag(p) {
            range(meter.pickStop(meter.group.worldToLocal(group.localToWorld(p.clone()))));
          },
          onEnd: inspectScale,
        },
      ],
      {
        tip,
        taps: [
          {
            obj: rig.power,
            enabled: powerEnabled,
            hint: () => (ui?.step === 1 && powerEnabled() ? (on ? 'انقر: افصل المنبع' : 'انقر: شغّل المنبع') : ''),
            onTap: toggle,
          },
          { obj: meter.face, enabled: faceEnabled, hint: hint(faceEnabled, 'انقر: اقترب لقراءة الجهاز'), onTap: inspect },
          ...dial.map((obj, i) => ({
            obj,
            enabled: selectorEnabled,
            hint: hint(selectorEnabled, 'انقر: اختر المجال'),
            onTap() {
              range(i);
              inspectScale();
            },
          })),
        ],
      },
    );
    const pointer = {
      ...manip,
      down(r, e) {
        ray = r;
        return manip.down(r, e);
      },
      move(r, e) {
        ray = r;
        return manip.move(r, e);
      },
      up(r, e) {
        ray = r;
        cancel = e?.type === 'pointercancel';
        const consumed = manip.up(r, e);
        ray = null;
        cancel = false;
        return consumed;
      },
    };
    function reset() {
      if (near) ctx.back();
      near = checked = sampled = settled = on = false;
      index = stable = 0;
      trials = [];
      primaryRead = returning = null;
      seated.fill(null);
      parts.forEach((o, i) => o.position.copy(homes[i]));
      leads.forEach((l, i) => {
        l.side = l.turns = null;
        l.obj.position.copy(l.home);
        rig.drawLead(i);
      });
      meter.setStop(0);
      meter.fraction = meter.display = 0;
      meter.update(1);
      bar.near(false);
      bar.undo(...Object.keys(titles));
      book?.clear();
      ui?.relock();
      guide();
    }
    function update(dt) {
      bar.update(dt);
      if (returning) {
        const r = returning,
          t = Math.min(1, (r.time += dt) / 0.36);
        if (r.lower) {
          r.obj.position.lerpVectors(r.from, r.to, Math.min(1, t * 4));
          r.obj.position.y = THREE.MathUtils.lerp(r.from.y, r.to.y, Math.max(0, (t - 0.25) / 0.75));
        } else r.obj.position.lerpVectors(r.from, r.to, t * (2 - t));
        if (t === 1) r.obj.position.copy(r.to);
        r.draw?.();
        if (t === 1) {
          returning = null;
          r.done();
        }
      }
      rig.power.rotation.x = on ? -0.32 : 0.18;
      rig.indicator.material.color.setHex(on ? 0x72fa7a : 0x384749);
      rig.powerLabels.forEach((label, i) => (label.visible = i === Number(on)));
      meter.fraction = meter.stop ? readings().meterV / AC_STOPS[meter.stop].range : 0;
      meter.update(dt);
      if (on && meter.stop && !settled && Math.abs(meter.display - meter.fraction) < 0.001) {
        settled = true;
        guide();
      }
      if (on && !sampled && meter.stop === 3 && settled && (stable += dt) > 0.35) {
        sampled = true;
        guide();
      }
    }
    reset();
    const qa = [];
    function action(name, run) {
      qa.push({ name, run });
    }
    function tap(name, obj, wait) {
      qa.push({ name, tap: obj, wait });
    }
    function drag(name, obj, to) {
      qa.push({ name, drag: obj, to });
    }
    function check(condition, message) {
      if (!condition) throw new Error(message);
    }
    function readTrial(primary, value, stop, wrong) {
      action('تحقق مستقل', () => {
        check(!book.review.el.hidden, 'تعذّر التحقق من الوصل');
        book.review.btns[0].click();
      });
      tap('انظر إلى المجال', meter.face);
      tap('اختر أكبر تدريجة متناوبة', dial[3]);
      tap('شغّل المنبع المنخفض', rig.power, 2.4);
      if (primary && wrong) {
        drag('جرّب نقل المجسّ والتيار موصول', plugs[2], () => rig.tap(1, 0));
        action('بقي الوصل في مكانه أثناء التشغيل', () => check(on && pair(0).key === pair(2).key, 'تغيّر الوصل أثناء التشغيل'));
      }
      tap('اقترب من انحراف القياس التجريبي', meter.face);
      if (primary && wrong) {
        tap('جرّب مجالاً صغيراً جداً', dial[1]);
        action('تحقق من تجاوز المجال', () => check(meter.fraction > 1 && book.form.hidden, 'يمكن التسجيل رغم تجاوز المجال'));
      }
      tap('اختر المجال المناسب', dial[stop]);
      function enter(n) {
        check(!book.form.hidden, 'لم يظهر حقل القراءة');
        book.value.value = n;
        book.form.querySelector('button').click();
      }
      if (wrong)
        action('جرّب قراءة خاطئة مرة', () => {
          enter(wrong);
          check(near && !book.form.hidden, 'سُجّلت القراءة الخاطئة');
        });
      action(primary ? 'سجّل الجهد الابتدائي' : 'سجّل الجهد الثانوي', () => {
        enter(value);
        check(!near, 'لم تُسجّل القراءة الصالحة');
      });
      if (primary && wrong)
        action('لا يجوز تسجيل القراءة الابتدائية مكرراً جهداً ثانوياً', () => {
          check(
            !matchesPlan() && !faceEnabled() && book.form.hidden && book.record.rows.length === 0,
            'يمكن تسجيل الجهد الثانوي دون نقل المجسّين',
          );
        });
      tap('افصل المنبع', rig.power);
    }
    function connect(i, side, n) {
      drag('صِل بمربط ' + n + ' لفة', plugs[i], () => rig.tap(side, n));
    }
    drag('جرّب وضع الوشيعة قبل التأكيد', partsPick[0], seat(0, 0, true));
    action('يمكن ملء الخطة بعد التأكيد', () =>
      check(!trials.length && !book.planner.hidden && seated[0] === null && parts[0].position.equals(homes[0]),
        'تجاوز السحب التجريبي تأكيد الخطة'),
    );
    action('سجّل خطة التجربة', () => book.planner.querySelector('button').click());
    drag('جرّب الوضع خارج العمود', partsPick[0], point(-0.19, 0.06, 0.01));
    action('تحقق من العودة إلى المكان', () => check(parts[0].position.equals(homes[0]), 'لم تعد الوشيعة إلى مكانها'));
    parts.forEach((o, i) => drag('ركّب ' + (i === 2 ? 'النير' : 'الوشيعة'), partsPick[i], seat(i, i === 2 ? 0 : i, true)));
    connect(0, 0, 0);
    connect(1, 0, 200);
    connect(2, 0, 0);
    connect(3, 0, 200);
    tap('جرّب التشغيل دون تحقق', rig.power);
    action('تحقق من القفل الأمني', () => check(!on && !checked, 'شُغّل دون فحص'));
    readTrial(true, 3, 2, 8);
    connect(2, 1, 0);
    connect(3, 1, 100);
    readTrial(false, 1.48, 1, 5.9);
    connect(3, 1, 200);
    readTrial(false, 3.0, 2);
    connect(3, 1, 400);
    readTrial(false, 5.9, 2);
    for (const [n, v, stop] of [
      [100, 6.0, 2],
      [400, 1.48, 1],
    ]) {
      connect(1, 0, n);
      connect(2, 0, 0);
      connect(3, 0, n);
      readTrial(true, 3, 2);
      connect(2, 1, 0);
      connect(3, 1, 200);
      readTrial(false, v, stop);
    }
    action('افحص تسجيلات المجموعات الخمس', () =>
      check(!on && bar.finished && book.record.rows.length === 5, 'بيانات المجموعات الخمس أو الفصل الختامي ناقصة'),
    );
    return {
      group: new THREE.Group().add(group),
      pointer,
      reset,
      update,
      size: { w: 0.62, d: 0.38, h: 0.15 },
      view: { azim: 0, elev: 48, frameMargin: 1.01 },
      toggles: ['steps'],
      mount(panel) {
        ui = panel;
        const quote = panel.el.querySelector('.answer blockquote');
        if (quote) {
          const formula = document.createElement('div');
          formula.className = 'formula';
          formula.textContent = 'U₁/U₂ = n₁/n₂';
          quote.append(formula);
        }
        const source = panel.el.querySelector('.answer .src');
        source.style.minHeight = '60px';
        source.style.paddingRight = '80px';
        book = transformerNotebook(panel, { plan, confirm, submit, reset });
        bar.attach({ ...panel, need: () => {} });
        guide();
      },
      debug: { bar, qa: qaFlow(pointer, qa) },
      dispose() {
        canvas.removeEventListener('pointerleave', hideTip);
        manip.dispose();
        bar.dispose();
        meter.dispose();
      },
    };
  },
};
