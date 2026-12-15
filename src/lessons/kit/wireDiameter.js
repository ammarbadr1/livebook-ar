// 螺杆沿台面的 z 轴运动，丝横穿两测面。不同位置用同一支测微器。
import * as THREE from 'three';
import { draggable, clamp } from './interact.js';
import { micrometerTool, ANVIL_X, AXIS_Y, SCALE_ZERO } from './micrometerTool.js';
import { turnSpindle, SCREW_PITCH, micrometerReading } from './micrometer.js';
import { sfx } from './audio.js';

export function wireDiameterStation(group, sample, { look, back, say, record, finish, enter, ask, tip }) {
  const tool = micrometerTool({ textbookScale: true }), base = tool.group;
  base.rotation.order = 'YXZ';
  base.rotation.y = base.rotation.x = -Math.PI / 2;
  group.add(base);
  const height = sample.wireMesh.position.y;
  const diameter = sample.wireMesh.geometry.parameters.radiusTop * 2000;
  const contactZ = sample.group.position.z - ANVIL_X - diameter / 2000;
  const home = new THREE.Vector3(0.15, height, 0.154);
  // 拾取框落在尺架弓背上，和两个旋钮分开。
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.016, 0.013), new THREE.MeshBasicMaterial({ visible: false }));
  frame.userData.pick = true;
  frame.position.set(-0.03, AXIS_Y, 0.033);
  base.add(frame);
  const fine = tool.ratchet.children[0];
  const sites = [];
  const changeover = diameter + 0.12;
  const approach = 'اسحب المقبض الكبير نحو اليمين، ليقترب لولب الميكرومتر من السلك المعدني.';
  const useFine = 'اقترب اللولب من السلك. استعمل مقبض الضبط الدقيق الصغير واسحبه نحو اليمين، وأفلت عندما تسمع صوت السقّاطة.';
  const backOff = 'دفع المقبض الكبير اللولب حتى السلك. أرجعه قليلاً نحو اليسار، ثم أطبق برفق بمقبض الضبط الدقيق.';
  let coarseContact = false;
  let gap, turns, zeroed, onWire, slipped, view, origin, returning, startGap, startTurns, locked;
  const x = () => base.position.x + AXIS_Y;
  const fresh = () => sites.every(previous => Math.abs(x() - previous) > 0.045);
  function guide(prefix = '') {
    let text, target;
    if (locked) { text = 'اللولب مقفل. انقر على زر القفل لتحرّره، كي تتمكن من ضبط وجهي القياس.'; target = tool.screw; }
    else if (coarseContact) { text = backOff; target = tool.grip; }
    else if (!zeroed) { text = 'اسحب مقبض الضبط الدقيق الصغير نحو اليمين، وأطبق الوجهين دون شيء، وتحقق من خط الصفر.'; target = fine; }
    else if ((!onWire || !fresh()) && gap < diameter + 0.06) {
      text = 'اسحب المقبض الكبير نحو اليسار، لتفتح وجهي القياس، وتترك فراغاً للسلك المعدني.'; target = tool.grip;
    } else if (!onWire || !fresh() || sites.length === 3) {
      text = sites.length === 3 ? 'اسحب الإطار عائداً إلى مقدمة الطاولة، وأعِد الميكرومتر إلى مكانه.' : 'أمسك الإطار الأخضر واسحبه، لتضع وجهي القياس على السلك المعدني ' + (sites.length ? 'في موضع آخر' : 'بين العمودين') + '.';
      target = frame;
    } else if (gap > changeover) { text = approach; target = tool.grip; }
    else { text = useFine; target = fine; }
    say(prefix + text, target === frame ? tool.frame : target);
  }
  function read() {
    view = true;
    const p = group.worldToLocal(base.localToWorld(new THREE.Vector3(SCALE_ZERO + gap / 1000, AXIS_Y, 0)));
    look(p.toArray(), [-0.012, 1, 0], 0.040);
    say(zeroed ? 'اقرأ أولاً أنصاف الميليمترات الظاهرة على الجلبة، ثم أضف قراءة الأسطوانة الدوّارة. كل قسم صغير \u20660.01 mm\u2069، وقدّر رقماً إضافياً.' : 'انطبق الوجهان برفق. انظر إلى خط الصفر على الجلبة الثابتة وخط الصفر على الأسطوانة الدوّارة، واقرأ القراءة عندئذ.');
    ask(zeroed ? 'القطر \u2066d / mm\u2069' : 'قراءة الصفر \u2066/ mm\u2069', value => {
      if (!Number.isFinite(value) || Math.abs(value - gap) > (zeroed ? 0.0011 : 0.0001)) {
        if (!zeroed) return say('انطبق الوجهان. انظر أي خط على الأسطوانة الدوّارة يقابل خط الأساس الثابت.');
        const correct = micrometerReading(gap);
        return say(Math.floor(value * 2) / 2 !== correct.sleeve
          ? 'انظر مرة أخرى إلى الجلبة الثابتة، فحافة الأسطوانة الدوّارة كشفت خط نصف الميليمتر.'
          : 'قرأت نصف الميليمتر صحيحاً. انظر بين أي قسمين من الأسطوانة الدوّارة يقع خط الأساس، ثم قدّر رقماً إضافياً.');
      }
      view = slipped = false;
      back();
      if (!zeroed) { zeroed = true; guide('خطا الصفر متطابقان، فيمكن القياس.'); }
      else {
        sites.push(x());
        record(x(), value, sites.length);
      }
    });
  }
  function roller(obj, isFine) {
    return { obj, plane: 'xz', offset: height, enabled: () => !view && !returning,
      hint: isFine ? 'اسحب يميناً: أطبق الوجهين برفق' : 'اسحب يميناً ويساراً: أدِر المقبض الكبير',
      onStart() { enter(); startGap = gap; startTurns = turns; },
      onDrag(p, from) {
        if (!from || locked) return;
        const delta = (from.x - p.x) / (2 * Math.PI * (isFine ? 0.004 : 0.0067));
        if (coarseContact && isFine) return;
        if (onWire && isFine && startGap > changeover && delta < 0) {
          say(approach, tool.grip);
          return;
        }
        const result = turnSpindle(startGap, delta, onWire ? diameter : 0, isFine);
        if (onWire && !isFine) {
          coarseContact = result.gap <= diameter;
          if (delta < 0 && result.gap <= changeover) say(coarseContact ? backOff : useFine, coarseContact ? tool.grip : fine);
        }
        if (result.slipped && !slipped) sfx.clink({ freq: 1750, gain: 0.055 });
        gap = result.gap;
        slipped = result.slipped;
        turns = startTurns + (isFine ? delta : (gap - startGap) / SCREW_PITCH);
        tool.update(gap, turns);
      },
      onEnd() {
        if (slipped && (!zeroed || (onWire && fresh() && sites.length < 3))) read();
        else guide();
      },
      onTap() { if (slipped && (!zeroed || (onWire && fresh()))) read(); else guide(); },
    };
  }
  const frameDrag = {
    obj: frame, plane: 'xz', offset: height + 0.033, keepOffset: true, anchor: base,
    enabled: () => !view && !returning, hint: 'اسحب الإطار: غيّر موضع القياس',
    onStart() { enter(); origin = base.position.clone(); },
    onDrag(p) {
      if (locked || !zeroed || gap < diameter + 0.06) return;
      base.position.set(clamp(p.x, -0.25, 0.25), height + 0.012, clamp(p.z, contactZ - 0.04, home.z + 0.03));
    },
    onEnd(moved) {
      if (!moved || base.position.equals(origin)) { guide(); return; }
      if (sites.length < 3 && Math.abs(base.position.z - contactZ) < 0.025 && fresh()) {
        base.position.set(base.position.x, height, contactZ);
        onWire = true;
        slipped = false;
        guide();
      } else if (base.position.distanceTo(home) < 0.035) {
        base.position.copy(home); onWire = slipped = false;
        if (sites.length === 3) finish(); else guide();
      } else {
        returning = { start: base.position.clone(), t: 0 };
        say(fresh() ? 'وجها القياس غير موجّهين نحو السلك، فعاد الإطار إلى مكانه.' : 'قِست هنا من قبل، فانتقل إلى موضع آخر على السلك ثم أطبق.', tool.frame);
      }
    },
  };
  const pointer = draggable(group, [roller(tool.grip, false), roller(fine, true), frameDrag], { tip, taps: [
    { obj: tool.screw, enabled: () => !view && !returning, hint: 'انقر: اقفل أو حرّر', onTap() {
      enter(); locked = !locked; tool.screw.rotation.z = locked ? 0.55 : 0; guide();
    } },
  ] });
  function reset() {
    gap = 0.4; turns = gap / SCREW_PITCH;
    coarseContact = false;
    view = zeroed = onWire = slipped = locked = false;
    returning = null;
    sites.length = 0;
    base.position.copy(home);
    tool.screw.rotation.z = 0;
    tool.update(gap, turns);
  }
  reset();
  return { pointer, base, frame, grip: tool.grip, fine, home, contactZ, guide, reset, diameter,
    get opening() { return gap; },
    get near() { return view; },
    get parked() { return !returning && base.position.equals(home); },
    leave() { view = false; back(); guide(); },
    update(dt) {
      if (!returning) return;
      returning.t = Math.min(1, returning.t + dt / 0.38);
      base.position.lerpVectors(returning.start, origin, 1 - (1 - returning.t) ** 2);
      if (returning.t === 1) returning = null;
    },
    dispose() { pointer.dispose(); tool.dispose(); },
  };
}
