import * as THREE from 'three';
import { ballRangeRig, LIP, PAPER_Y, CY, PAN_X, PAN_Y, RELEASE_X, trackHeight, BOB_Z, TRIAL_SLOPE } from './kit/ballRangeRig.js';
import { rangeShot, BALL_MASSES, BALL_RADIUS as R } from './kit/ballRange.js';
import { rollingExitSpeed } from './kit/projectileTrack.js';
import { inviteRing } from './kit/invite.js';
import { show } from '../ui/prefs.js';
import { lessonBar } from './kit/lessonbar.js';
import { draggable, clamp, rayToLocal } from './kit/interact.js';
import { qaFlow } from './kit/chemlesson.js';
import { table, h, buttons } from './kit/ui.js';

const vec = (x, y, z) => new THREE.Vector3(x, y, z);
const seats = RELEASE_X.map(x => vec(x, CY + trackHeight(x), 0));
const homes = [0.093, 0.141].map(x => vec(x, PAPER_Y + R, 0.111));
const panAt = vec(PAN_X, PAN_Y + R, 0.052), lipAt = vec(LIP, CY, 0);
const rulerHome = vec(LIP - 0.183, PAPER_Y + 0.001, 0.068);
const rulerAt = vec(LIP - 0.2, PAPER_Y + 0.001, 0.022);
const letters = ['A', 'B'], names = ['الكرة الثقيلة', 'الكرة الخفيفة'];
const predictions = ['نقارن مجموع جداءات كتلة كل كرة في مداها', 'نجمع فقط مدَيي الكرتين بعد التصادم', 'نقارن أي الكرتين تصل إلى الأرض أولاً'];
const labels = ['P', 'M', 'N'], descriptions = ['الكرة الثقيلة وحدها', 'الكرة الثقيلة بعد التصادم', 'الكرة الخفيفة بعد التصادم'];
const steps = [['setup', 'زِن الكرتين وحدّد المبدأ'], ['level', 'تحقق من أفقية فوهة المجرى'], ['solo', 'قِس المدى قبل التصادم'], ['hit', 'قِس المديين بعد التصادم'], ['repeat', 'غيّر الارتفاع وأعِد القياس']];
const massLabel = 'الكتلة المضبوطة في النموذج';
const inspectLip = 'انقر: تحقق من فوهة المجرى';
const originResult = 'يتقاطع خط الصفر مع خط منتصف الطيران في O. ومن O نقيس المدى بجهة الطيران.';
const checkLevel = 'انقر على مقبض الضبط بجانب فوهة المجرى، وقارن بالخط الأفقي لتتحقق هل الفوهة أفقية.';
const initialStatus = 'الكرتان متساويتان في الحجم.';
const cm = mm => (mm / 10).toFixed(1);

export default {
  id: 'ballrange',
  fig: '',
  title: 'التحقق من انحفاظ كمية الحركة بنقاط سقوط كرتين',
  stampText: 'تحقق',
  predict: {
    q: 'دون قياس السرعة، كيف نتحقق بنقاط سقوط الكرتين من انحفاظ كمية الحركة الكلية قبل التصادم وبعده؟',
    options: predictions,
    answer: 0,
  },
  conclusion: {
    page: 24, rect: [68.5, 131.46, 520.69, 193.54],
    quote: 'يمكن في هذه التجربة ألا نقيس القيمة العددية للسرعة. فالكرتان المقذوفتان أفقياً تسقطان إلى الأرض من الارتفاع نفسه، فزمن طيرانهما واحد. لذا تساوي نسبة سرعتي الكرتين بعد التصادم نسبة المسافتين الأفقيتين اللتين قطعتاهما حتى الأرض. وبهذه الفكرة يمكن أيضاً التحقق من مبدأ انحفاظ كمية الحركة.',
    why: 'تخرج الكرتان من فوهة المجرى الأفقية نفسها، فارتفاع سقوطهما واحد. وإذا قسمنا جداء الكتلة في المدى على زمن الطيران المشترك، حصلنا على كمية الحركة الأفقية. وأثناء التصادم يمكن إهمال الدفع الكلي للقوى الخارجية المؤثرة في الكرتين في الاتجاه الأفقي.',
    src: 'تجارب إضافية · الميكانيك',
  },
  create(ctx) {
    const rig = ballRangeRig();
    const { group, balls, paper, scale, bob, screen } = rig;
    const masses = [null, null], records = [], marks = [];
    const rows = table(['نقطة الإفلات', 'OP / cm', 'OM / cm', 'ON / cm'], { note: 'المدى مأخوذ من نقاط السقوط المحاكاة، ويُقرأ حتى المليمتر.' });
    const massNote = h('p', { class: 'note', style: 'font-size:14px;color:#514b42' });
    const sums = h('div', { style: 'font-size:14px;color:#463e34;line-height:1.55;font-variant-numeric:tabular-nums' });
    const field = h('input', { type: 'number', inputmode: 'decimal', step: 'any', required: true, style: 'width:5em;font:inherit' });
    const caption = h('span');
    const form = h('form', { onsubmit(e) { e.preventDefault(); read(); } },
      h('label', {}, caption, ' ', field), ' ', h('button', { class: 'go', type: 'submit', style: 'width:auto;margin:0' }, 'سجّل القراءة'));
    let ui, near, aim, origin, pan, attached, soloSeat, shot, returning, held, cancelled;
    let zeroed, first, dragDepth, candidate, slope, inspected;
    const ring = inviteRing(group, { ground: -1 });
    const bar = lessonBar({ ...ctx, back: leave,
      steps: steps.map(([id, title]) => ({ id, title, todo: title, target: () => aim })) });
    const pending = () => marks.find(m => !m.excluded && m.mm === null);
    const measured = () => marks.filter(m => !m.excluded);
    const tell = text => ui?.status(text);
    const ink = () => rig.ink(origin, marks, near === 'origin');
    const lightOnPaper = () => records.length > 0 && soloSeat === null && !balls[1].position.equals(homes[1]) && pan !== 1;
    function guide() {
      aim = null;
      function say(text, obj) { aim = near || shot || held || ui?.step === 0 ? null : obj; bar.say(text); }
      if (shot) return say('انظر إلى أول موضع تلمس فيه الكرة الورقة، فتترك عليها أثراً.');
      if (near === 'mass') return say('اقرأ عدد الغرامات على الميزان، وسجّل كتلة هذه الكرة.');
      if (near === 'origin' && origin) return say('بعد إيجاد O، عُد إلى المنظر الكامل وتحقق من فوهة المجرى.');
      if (near === 'origin') return say('انقر على الدائرة الصغيرة على الورقة تحت رأس الشاقول مباشرة، لتحدد بهذا المسقط خط الصفر.');
      if (near === 'level') return say('اسحب مقبض الضبط نحو الأعلى، ليطابق الخيط الرفيع على المقبض الخط الأفقي، أو عُد إلى المنظر الكامل وجرّب أولاً إفلات الكرة الثقيلة.');
      if (near === 'read') return say('اقرأ على امتداد الخيط الرفيع لنقطة السقوط أقرب خط مليمتري، وسجّل بالسنتيمتر.');
      if (bar.finished) return say('تُحقّق من الارتفاعين كليهما، فيمكنك كشف استنتاج الكتاب.');
      if (masses.includes(null)) {
        if (pan !== null && masses[pan] === null) return say('انقر على شاشة الميزان، واقرأ كتلة الكرة.', screen);
        if (pan !== null) return say('اسحب الكرة الموزونة عائداً إلى القاعدة الخشبية، لتحرّر كفة الميزان.', balls[pan]);
        const i = masses[0] === null ? 0 : 1;
        return say('اسحب ' + names[i] + ' إلى كفة الميزان الفارغة، لتزنها وحدها.', balls[i]);
      }
      if (!origin) return say('انقر على الشاقول لتقترب، وجِد مسقطه على الورقة.', bob);
      if (!inspected || (slope && marks.length)) return say(checkLevel, rig.grip);
      if (slope) return say('فوهة المجرى مرفوعة. اسحب الكرة الثقيلة إلى A أو B لتجرّب الإفلات، أو انقر على مقبض الضبط لتسوّيها.', balls[0]);
      if (pending()) {
        if (!zeroed) return say('اسحب المسطرة إلى جانب نقطة السقوط، ليطابق صفرها الخط O.', scale);
        return say('انقر على المسطرة لتقترب، وقِس — ' + descriptions[labels.indexOf(pending().label)] + ': المسافة من O إلى ' + pending().label + '.', scale);
      }
      if (lightOnPaper())
        return say('اسحب الكرة الخفيفة عائداً إلى القاعدة الخشبية، وأفرغ منطقة السقوط ثم غيّر الارتفاع.', balls[1]);
      if (soloSeat === null) return say(records.length ? 'انتقل إلى علامة الحرف الأخرى، ودع الكرة الثقيلة تتدحرج وحدها أولاً.' : 'اترك فوهة المجرى فارغة، واسحب الكرة الثقيلة إلى A أو B وأفلتها، لتترك نقطة السقوط P قبل التصادم.', balls[0]);
      if (!attached) return say('اسحب الكرة الخفيفة إلى فوهة المجرى الأفقية، لتبقى ساكنة بانتظار التصادم.', balls[1]);
      return say('اسحب الكرة الثقيلة عائداً إلى ' + letters[soloSeat] + ' وأفلتها، لتكون سرعتها قبل التصادم مثل سرعتها عندما طارت وحدها.', balls[0]);
    }
    function leave() {
      if (near) ctx.back();
      near = null;
      ink();
      form.hidden = true;
      bar.near(false);
      guide();
    }
    function close(which, at, direction, distance) {
      near = which;
      ink();
      form.hidden = which === 'origin' || which === 'level';
      if (!form.hidden) {
        ui.fold(false);
        caption.textContent = which === 'mass' ? names[pan] + 'الكتلة \u2066/ g\u2069' : 'O' + pending().label + ' / cm';
        field.value = '';
      }
      bar.near(true);
      ctx.look(at.toArray(), direction, distance, leave);
      guide();
    }
    function inspectScale() {
      const m = pending();
      if (!m || !zeroed) return guide();
      // 看得到落点两侧的整段厘米、毫米刻度，避免用镜头中心充当读数线。
      const center = LIP - Math.round(m.range * 20) / 20;
      close('read', vec(center, PAPER_Y, 0.005), [0, 1, 0.045], 0.17);
    }
    function read() {
      const value = field.valueAsNumber;
      if (!Number.isFinite(value)) return;
      if (near === 'mass') {
        const expected = BALL_MASSES[pan] * 1000;
        if (value !== expected) return tell('القراءة لا تطابق شاشة الميزان، والوحدة المعروضة هي الغرام.');
        masses[pan] = value;
        massNote.textContent = massLabel + '　' + names.map((n, i) => n + ' ' + (masses[i] === null ? '—' : masses[i] + ' g')).join('　');
        tell(names[pan] + ': سُجّلت الكتلة ' + value + ' g.');
        leave();
      } else if (near === 'read') {
        const m = pending();
        const expected = Math.round(m.range * 1000);
        if (Math.abs(value * 10 - expected) > 1e-6) {
          return tell(value >= expected * 0.8 ? 'الأرقام على المسطرة بالسنتيمتر، وكل قسم صغير \u20660.1 cm\u2069.' :
            'قراءتك ' + (value * 10 > expected ? 'أكبر من الصحيح' : 'أصغر من الصحيح') + '. عُدّ من الخط الطويل المرقّم حتى خيط نقطة السقوط، وكل قسم ⁦0.1 cm⁩.');
        }
        m.mm = Math.round(value * 10);
        rows.set(records.length, [letters[soloSeat], ...labels.map(l => {
          const mark = measured().find(d => d.label === l);
          return mark && mark.mm !== null ? cm(mark.mm) : '—';
        })]);
        if (m.label === 'P') {
          bar.done('solo');
          tell('OP = ' + cm(m.mm) + ' cm، سُجّل مدى الطيران المنفرد من الارتفاع نفسه.');
        } else if (m.label === 'M') tell('OM = ' + cm(m.mm) + ' cm، وهذا مدى الكرة الثقيلة بعد التصادم.');
        else compare();
        leave();
      }
    }
    function compare() {
      const [p, m, n] = measured().map(mark => mark.mm);
      const before = masses[0] * p / 10, after = (masses[0] * m + masses[1] * n) / 10;
      sums.append(h('p', {}, h('b', {}, letters[soloSeat] + ' · الكتلة × المدى'), h('br'),
        'قبل التصادم　' + masses[0] + ' × ' + cm(p) + ' = ' + before.toFixed(1) + ' g·cm', h('br'),
        'بعد التصادم　' + masses[0] + ' × ' + cm(m) + ' + ' + masses[1] + ' × ' + cm(n) + ' = ' + after.toFixed(1) + ' g·cm'));
      records.push(soloSeat);
      tell('ON = ' + cm(n) + ' cm. بالقراءة حتى المليمتر، جداء كتلة الكرة الثقيلة في مداها قبل التصادم يقارب مجموع جداءي كتلتي الكرتين في مديَيهما بعد التصادم.');
      bar.done('hit');
      if (records.length === 2) bar.done('repeat');
      soloSeat = null;
    }
    function start(seat, collision) {
      const x = RELEASE_X[seat], height = trackHeight(x, slope), end = LIP + (collision ? 2 * R : 0);
      const pts = [{ x, y: CY + height, t: 0 }];
      for (let j = 1; j <= 64; j++) {
        const u = x + (end - x) * j / 64, y = CY + trackHeight(u, slope), prev = pts[j - 1];
        const v0 = rollingExitSpeed(Math.max(0, CY + height - prev.y));
        const v1 = rollingExitSpeed(Math.max(0, CY + height - y));
        pts.push({ x: u, y, t: prev.t + 2 * Math.hypot(u - prev.x, y - prev.y) / (v0 + v1) });
      }
      if (!collision) {
        marks.length = 0;
        if (!slope) {
          soloSeat = seat;
          rows.add([letters[seat], '—', '—', '—']);
        }
      } else marks.splice(1);
      ink();
      rig.trialPath(null);
      shot = { collision, seat, pts, physics: rangeShot(height, collision, slope), t: 0, printed: [] };
      balls[0].position.copy(seats[seat]);
      attached = false;
      tell('');
      guide();
    }
    function advance(dt) {
      const s = shot;
      s.t += dt;
      const flightTime = s.t - s.pts[s.pts.length - 1].t;
      if (flightTime < 0) {
        const i = s.pts.findIndex(q => q.t >= s.t), a = s.pts[Math.max(0, i - 1)], b = s.pts[i];
        const f = a.t === b.t ? 0 : (s.t - a.t) / (b.t - a.t);
        balls[0].position.set(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, 0);
        return;
      }
      s.physics.flights.forEach((f, i) => {
        const p = s.physics.position(i, flightTime), drift = clamp(flightTime - f.land, 0, 0.12);
        balls[i].position.set(LIP - p.x - f.v * drift * (1 - drift / 0.24), CY - p.drop, 0);
        if (!s.printed[i] && flightTime >= f.land) {
          s.printed[i] = true;
          marks.push({ label: labels[s.collision ? 1 + i : 0], range: f.range, mm: null, excluded: s.seat !== soloSeat });
          ink();
        }
      });
      if (flightTime < Math.max(...s.physics.flights.map(f => f.land)) + 0.13) return;
      // 轻球先离槽，两个落点仍须按 P、M、N 参与同一组计算。
      marks.sort((a, b) => labels.indexOf(a.label) - labels.indexOf(b.label));
      shot = null;
      if (slope) {
        rig.trialPath(s.physics);
        tell('طارت الكرة الثقيلة أولاً نحو الأعلى ثم سقطت، فكان زمن طيرانها أطول منه في القذف الأفقي. سوِّ الفوهة ثم خذ النقاط من جديد.');
      } else if (s.seat !== soloSeat) tell('نقطة الإفلات ' + (s.seat < soloSeat ? 'أخفض، فسرعة الدخول أصغر من اللازم' : 'أعلى، فسرعة الدخول أكبر من اللازم') + '. العلامتان × تخصان هذا التصادم، فلا يمكن جمعهما مع P في مجموعة واحدة.');
      else tell(s.collision ? 'انفصلت الكرتان. M نقطة سقوط الكرة الثقيلة، وN نقطة سقوط الكرة الخفيفة.' : 'P موضع أول تماس للكرة الثقيلة مع الورقة.');
      guide();
    }
    function reject(obj, from, msg) {
      returning = { obj, from: obj.position.clone(), to: from, t: 0 };
      tell(msg);
      guide();
    }
    const free = () => !shot && !returning && !near && !bar.finished;
    const hint = (enabled, text) => () => enabled() && ui?.step === 1 ? (typeof text === 'function' ? text() : text) : '';
    function ballHint(i) {
      if (masses[i] === null) return 'اسحب: ضعها على الكفة';
      if (masses.includes(null) || (i === 1 && (lightOnPaper() || attached))) return 'اسحب: أعِدها إلى القاعدة الخشبية';
      return i ? 'اسحب: ضعها عند فوهة المجرى' : 'اسحب: أفلت الكرة من العلامة';
    }
    function ballDrag(obj, i) {
      // 通过所抓球心的视线找目标。秤盘、木座与轨道不在同一深度，换深度时仍保持在指尖。
      const sites = [{ kind: 'home', at: homes[i], radius: 0.022 }, { kind: 'pan', at: panAt, radius: 0.026 },
        ...(i ? [{ kind: 'lip', at: lipAt, radius: 0.021 }] : seats.map((at, seat) => ({ kind: 'rail', seat, at, radius: 0.023 })))];
      return { obj, plane: 'xy', get offset() { return held === obj ? dragDepth : obj.position.z; },
        keepOffset: true, enabled: free, hint: hint(free, () => ballHint(i)),
        onStart() { first = obj.position.clone(); dragDepth = first.z; held = obj; candidate = null; },
        onDrag(p) {
          const eye = group.worldToLocal(ctx.camera.getWorldPosition(vec()));
          const atDepth = z => Math.abs(p.z - eye.z) < 1e-8 ? p.clone() : eye.clone().lerp(p, (z - eye.z) / (p.z - eye.z));
          let best = 1;
          candidate = null;
          for (const site of sites) {
            const d = atDepth(site.at.z).distanceTo(site.at) / site.radius;
            if (d < best) { best = d; candidate = site; }
          }
          const to = atDepth(candidate ? candidate.at.z : dragDepth);
          obj.position.copy(to);
          obj.position.y = Math.max(PAPER_Y + R, to.y);
          if (pan === i) rig.weigh(0);
        },
        onTap: guide,
        onEnd(moved) {
          held = null;
          if (!moved) return;
          const fail = msg => reject(obj, first, msg);
          if (cancelled || !candidate) return fail('الكرة لم تستقر، فعادت إلى موضعها السابق.');
          const { kind, at, seat } = candidate;
          if (kind === 'pan' && pan !== null && pan !== i) return fail('على الكفة كرة، والكرتان يجب أن تُوزنا منفصلتين.');
          if (kind === 'rail' || kind === 'lip') {
            if (!origin) return fail('الكتلتان والمبدأ لم تكتمل بعد، فلم تُفلت الكرة هذه المرة.');
            if (!inspected) return fail(checkLevel);
            if (pending()) return fail('على هذه الورقة نقطة سقوط لم تُقرأ، فسجّل أولاً مدى هذه الكرة.');
            if (kind === 'lip' && soloSeat === null) return fail('اترك فوهة المجرى فارغة أولاً، وقِس مدى الكرة الثقيلة وحدها.');
            if (kind === 'rail' && soloSeat !== null && !attached) return fail('سُجّل المدى المنفرد، وينقص فوهة المجرى الكرة الخفيفة.');
            if (kind === 'rail' && lightOnPaper())
              return fail('ما زالت الكرة الخفيفة على الورقة، فأعِدها أولاً إلى القاعدة الخشبية.');
            if (kind === 'rail' && soloSeat === null && records.includes(seat)) return fail('تُحقّق من هذا الارتفاع من قبل، فانتقل إلى العلامة الأخرى.');
          }
          if (pan === i) pan = null;
          if (i) attached = kind === 'lip';
          obj.position.copy(at);
          if (kind === 'pan') pan = i;
          rig.weigh(pan === null ? 0 : BALL_MASSES[pan] * 1000);
          if (kind === 'rail') return start(seat, attached);
          if (kind === 'pan' && masses[i] === null) {
            close('mass', screen.position.clone().setZ(0.071), [0, 1, 0.5], 0.18);
            tell('استقرت شاشة الميزان.');
          } else {
            tell(kind === 'lip' ? 'الكرة الخفيفة ساكنة عند فوهة المجرى الأفقية.' : kind === 'home' ? 'أُعيدت الكرة إلى القاعدة الخشبية.' : 'استقرت الكرة.');
            guide();
          }
        },
      };
    }
    function rulerDrag() {
      const enabled = () => free() && origin && !!pending();
      return { obj: scale, plane: 'xz', offset: rulerAt.y, keepOffset: true, enabled,
        hint: hint(enabled, () => zeroed ? 'انقر: اقترب واقرأ المسطرة' : 'اسحب: طابق خط الصفر مع O'),
        onStart() { first = scale.position.clone(); held = scale; },
        onDrag(p) { scale.position.set(clamp(p.x, LIP - 0.25, LIP - 0.15), rulerAt.y, clamp(p.z, 0.012, 0.08)); },
        onEnd(moved) {
          held = null;
          if (!moved) return;
          if (cancelled || Math.abs(scale.position.x - rulerAt.x) > 0.005 || Math.abs(scale.position.z - rulerAt.z) > 0.007)
            return reject(scale, first, 'خط الصفر للمسطرة لم يطابق O، فعادت المسطرة إلى مكانها.');
          zeroed = true;
          scale.position.copy(rulerAt);
          tell('طابق خط الصفر O، وحافة المسطرة موازية لجهة الخروج.');
          guide();
        }, onTap: inspectScale,
      };
    }
    const needOrigin = () => free() && !origin && !masses.includes(null);
    const pickPaper = () => near === 'origin' && !origin;
    const inspectOrigin = () => close('origin', vec(LIP, PAPER_Y, BOB_Z / 2), [0.55, 1, 0.65], 0.18);
    const massScreen = () => free() && pan !== null;
    function markOrigin(p) {
      if (!p || Math.hypot(p.x - LIP, p.z - BOB_Z) > 0.005) return tell('انقر على الدائرة الصغيرة على الورقة تحت رأس الشاقول مباشرة.');
      origin = true;
      ink(); bar.done('setup'); guide();
      tell(originResult);
    }
    const tip = ctx.tag('', 'pill');
    const hideTip = () => tip.loc(group, 0, -9, 0);
    const canvas = document.getElementById('c');
    canvas.addEventListener('pointerleave', hideTip);
    const grip = rig.grip;
    const canAdjust = () => origin && !bar.has('level') && !shot && !returning && (!near || near === 'level');
    function inspectLevel() {
      inspected = true;
      close('level', vec(LIP + 0.025, CY - R, 0.012), [0, 0.12, 1], 0.22);
    }
    const gripDrag = {
      obj: grip, plane: 'xy', offset: grip.position.z, keepOffset: true, enabled: canAdjust,
      hint: hint(canAdjust, () => near ? 'اسحب للأعلى: سوِّ فوهة المجرى' : inspectLip),
      onStart() { held = grip; first = slope; },
      onDrag(p) {
        if (near !== 'level') return;
        slope = rig.slopeAtGrip(p.y);
        rig.setSlope(slope);
      },
      onEnd(moved) {
        held = null;
        if (!moved || near !== 'level') return;
        if (cancelled) {
          slope = first;
          rig.setSlope(slope);
          return;
        }
        if (slope > 0.05) return;
        slope = 0;
        rig.setSlope(0);
        marks.length = 0;
        rig.trialPath(null);
        bar.done('level'); leave();
        tell('سُوّيت فوهة المجرى. ابدأ الآن التسجيل من نقطة السقوط المنفرد P.');
      },
      onTap: inspectLevel,
    };
    const manip = draggable(group, [...balls.map(ballDrag), rulerDrag(), gripDrag], { tip, taps: [
      { obj: bob, enabled: needOrigin, hint: hint(needOrigin, 'انقر: اقترب من الشاقول'), onTap: inspectOrigin },
      { obj: paper, enabled: () => pickPaper() || needOrigin(), hint: hint(() => pickPaper() || needOrigin(), () => near ? 'انقر على الورقة: حدّد خط الصفر' : 'انقر: اقترب من الشاقول'),
        onTap(ray) { if (near) markOrigin(rayToLocal(ray, group, 'xz', PAPER_Y)); else inspectOrigin(); } },
      { obj: screen, enabled: massScreen, hint: hint(massScreen, 'انقر: اقرأ شاشة الميزان'), onTap() {
        close('mass', screen.position.clone().setZ(0.071), [0, 1, 0.5], 0.18);
      } },
    ] });
    const pointer = { ...manip, down(ray, e) {
      const hit = manip.down(ray, e);
      if (hit && ui?.step === 0) { ui.go(1); guide(); }
      return hit;
    }, up(ray, e) { cancelled = e?.type === 'pointercancel'; const ok = manip.up(ray, e); cancelled = false; return ok; } };
    function reset() {
      if (near) ctx.back();
      near = shot = returning = held = pan = soloSeat = null;
      origin = attached = zeroed = inspected = false;
      slope = TRIAL_SLOPE;
      rig.setSlope(slope);
      rig.trialPath(null);
      masses.fill(null);
      records.length = marks.length = 0;
      balls.forEach((b, i) => b.position.copy(homes[i]));
      rig.weigh(0); scale.position.copy(rulerHome); ink();
      form.hidden = true; field.value = ''; sums.replaceChildren(); rows.clear();
      massNote.textContent = massLabel + '　الثقيلة —　الخفيفة —';
      tell(initialStatus);
      bar.near(false); bar.undo(...steps.map(s => s[0]));
      ui?.relock(); guide();
    }
    reset();
    const submit = (name, value, check) => ({ name, run() {
      if (form.hidden) throw Error('لم تُفتح القراءة');
      field.value = String(value);
      form.querySelector('button').click();
      if (!check()) throw Error('حالة القراءة أو السجل غير مطابقة');
    } });
    const paperPoint = (name, dx) => {
      const p = vec(LIP + dx, PAPER_Y, BOB_Z), obj = new THREE.Mesh(new THREE.PlaneGeometry(0, 0));
      obj.visible = false; obj.position.copy(p); group.add(obj);
      return { name, mouse: { kind: 'tap', obj }, run: () => markOrigin(p) };
    };
    const carry = (name, i, to) => ({ name, drag: balls[i], to });
    const openRuler = () => ({ name: 'اقترب من نقطة السقوط وتدريج المسطرة', tap: scale });
    const trial = (seat, testMistakes) => {
      const x = seats[seat], h0 = trackHeight(x.x);
      const ranges = [rangeShot(h0, false).flights[0], ...rangeShot(h0, true).flights].map(f => cm(Math.round(f.range * 1000)));
      return [
        carry('من ' + letters[seat] + ' طيران منفرد', 0, x),
        ...(testMistakes ? [{ name: 'طابق خط الصفر مع O', drag: scale, to: rulerAt }] : []),
        openRuler(),
        ...(testMistakes ? [submit('خطأ قسم واحد في القراءة', +ranges[0] + 0.1, () => near === 'read' && pending()?.mm === null)] : []),
        submit('سجّل OP', ranges[0], () => near === null && measured()[0]?.mm === +ranges[0] * 10),
        carry('الكرة الخفيفة في موضعها', 1, lipAt),
        ...(testMistakes ? [carry('إفلات خاطئ من العلامة الأخفض', 0, seats[0]), { name: 'تحقق من الأثرين الملغيين', run() {
          if (marks.filter(m => m.excluded).length !== 2 || pending()) throw Error('دخلت بيانات من ارتفاع مختلف في هذه المجموعة');
        } }, carry('ضع الكرة الخفيفة من جديد', 1, lipAt)] : []),
        carry('التصادم من العلامة الأصلية', 0, x), openRuler(),
        submit('سجّل OM', ranges[1], () => pending()?.label === 'N'),
        openRuler(), submit('سجّل ON وقارن', ranges[2], () => records.includes(seat)),
      ];
    };
    const qa = qaFlow(manip, [
      carry('محاولة وضعها خارج الكفة', 0, vec(0.045, 0.12, 0.05)),
      { name: 'تحقق من عودة الكرة', run() { if (!balls[0].position.equals(homes[0])) throw Error('لم تعُد'); } },
      carry('زِن الكرة الثقيلة', 0, panAt), submit('اقرأ كتلة الكرة الثقيلة', 32, () => masses[0] === 32),
      carry('حرّر الكفة', 0, homes[0]), carry('زِن الكرة الخفيفة', 1, panAt),
      submit('اقرأ كتلة الكرة الخفيفة', 11, () => masses[1] === 11), { name: 'اقترب من الشاقول', tap: bob },
    ]);
    qa.push(paperPoint('محاولة نقطة بعيدة عن رأس الشاقول', -0.016), paperPoint('حدّد المبدأ O', 0),
      ...qaFlow(manip, [
        { name: 'انظر جيداً إلى تقاطع خط الصفر مع خط منتصف الطيران', run() {
          if (!origin || near !== 'origin') throw Error('لم يُحدَّد المبدأ على الورقة');
          document.querySelector('.lb-back').click();
        } },
        { name: 'تحقق من الفوهة المرفوعة', tap: grip },
        { name: 'احتفظ بالإفلات التجريبي المائل', run: () => document.querySelector('.lb-back').click() },
        carry('إفلات الكرة الثقيلة من فوهة مائلة', 0, seats[1]),
        { name: 'تحقق من الإفلات التجريبي المرفوع', run() {
          if (marks.length !== 1 || !marks[0].excluded || pending() || rows.rows.length || soloSeat !== null)
            throw Error('دخلت نقطة السقوط التجريبية السجل الرسمي');
        } },
        { name: 'اقترب من مقبض الضبط', tap: grip },
        { name: 'اسحب للأعلى لتسوّي', drag: grip, to: () => grip.position.clone().setY(rig.levelY) },
        { name: 'تحقق من التسوية والتنظيف', run() {
          if (slope || marks.length || !bar.has('level')) throw Error('لم تُسوَّ، أو لم تُمسح آثار التجربة');
        } },
        ...trial(1, true), carry('اجمع الكرة الخفيفة عن الورقة', 1, homes[1]), ...trial(0, false)]),
      { name: 'تحقق من الاختبارين واكشف الاستنتاج', run() {
        if (!bar.finished || records.join() !== '1,0' || rows.rows.length !== 2 || sums.children.length !== 2) throw Error('المجموعتان غير مكتملتين');
        ui.go(2); ui.el.querySelector('.flap-front').click();
      } });
    return {
      group: new THREE.Group().add(group), pointer, reset,
      size: { w: 0.65, d: 0.245, h: 0.38 }, view: { azim: 2, elev: 27, frameMargin: 1.03 },
      toggles: ['steps'], predicting() { if (ui) guide(); },
      mount(panel) {
        ui = panel;
        bar.attach({ need: () => panel.need(''), unlock: () => panel.unlock() });
        panel.controls.append(form);
        panel.data.append(massNote, rows.el, sums);
        panel.notes.append(h('p', { class: 'note' }, 'نهمل مقاومة الهواء في النموذج. والنقطة السوداء على الورقة تسجّل أول موضع تلمس فيه الكرة الورقة.'), buttons([{ text: 'أعِد كل شيء', onClick: reset }]).el);
        panel.el.querySelector('.answer').style.paddingBottom = '90px';
        panel.el.querySelector('.flap-front').addEventListener('click', () => {
          if (!bar.finished) return;
          const prediction = panel.prediction();
          const yourPick = prediction === null || prediction === undefined ? '' : 'توقّعك: «' + predictions[prediction] + '».';
          panel.el.querySelector('.verdict').textContent = yourPick + 'في جولتي القراءة المحاكاة، يتقارب مجموع جداءات الكتلة في المدى قبل التصادم وبعده. وزمن الطيران واحد، فيمكن بهذين المجموعين مقارنة كمية الحركة الأفقية الكلية.';
        });
        tell(initialStatus);
        guide();
      },
      update(dt) {
        const speed = bar.update(dt);
        const target = show.steps && ui?.step === 1 && !near && !held && !returning ? aim : null;
        ring.update(target === scale ? rig.zero : target, dt);
        if (returning) {
          const r = returning;
          r.t = Math.min(1, r.t + dt / 0.38);
          r.obj.position.lerpVectors(r.from, r.to, r.t * (2 - r.t));
          if (r.t === 1) {
            r.obj.position.copy(r.to);
            returning = null;
            rig.weigh(pan === null ? 0 : BALL_MASSES[pan] * 1000);
            guide();
          }
        }
        if (shot) advance(dt * speed);
      },
      debug: { bar, qa },
      dispose() { canvas.removeEventListener('pointerleave', hideTip); manip.dispose(); bar.dispose(); ring.dispose(); },
    };
  },
};
