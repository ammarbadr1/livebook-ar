// 图12.2-2 自制杆秤（跨学科实践）。一根约 40 cm 的筷子：A 槽挂小盆做秤盘，B 槽系提纽，20 g 钩码做秤砣。
//   1 秤盘空着，移动秤砣使秤杆平衡，标出定盘星 O；2 盘里放 100 g 砝码，再平衡，标出 C（100 g）；3 O 到 C 之间均匀画 49 条刻度线，每格 2 g；
//   4 用它称几样东西，和天平称的结果比一比。
// 直接操作：拖秤砣的挂绳沿秤杆移动；点秤杆标记当前秤砣的位置；拖东西放进秤盘。面板也有。
// 物理：以提纽 B 为支点，杠杆平衡 m盘·AB + m物·AB = m杆·(重心到 B) + m砣·(砣到 B)；秤杆转动有阻尼，碰到限位停住。
import * as THREE from 'three';
import { seg, buttons, goals, note, table } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { canvasTex, hookWeight, stand } from './kit/props.js';
import { paint, inked, hull } from '../live/ink.js';

const LEN = 0.4, AB = 0.04, M_ROD = 10, X_CG = 0.2, M_PAN = 50;      // 秤杆（m）、A 到 B、秤杆质量 g、重心离 A、秤盘 g
const OBJS = [{ name: 'ثقل \u2066100 g\u2069', m: 100 }, { name: 'ممحاة', m: 24 }, { name: 'تفاحة', m: 152 }, { name: 'علبة مناديل', m: 66 }];
const TOP = 0.3;

export default {
  id: 'steelyard',
  fig: '',
  title: 'صنع قبّان بسيط',
  stampText: 'قياس',
  predict: {
    q: 'كلما كان الشيء في كفة القبّان أثقل، يجب أن يُعلَّق الرمانة…',
    hint: 'تجارب إضافية · الميكانيك',
    options: ['أبعد عن العروة', 'أقرب إلى العروة', 'في الموضع نفسه'],
    answer: 0,
  },
  conclusion: {
    page: 116, rect: [40, 290, 460, 478],
    quote: 'نربط ثقلاً \u206620 g\u2069 بخيط رفيع، ونجعله رمانة القبّان. ونضبط موضع الرمانة حتى يتوازن ذراع القبّان، فيكون موضع الخيط على الذراع عندئذ نقطة الصفر O… ثم نضع في الكفة ثقلاً \u2066100 g\u2069، ونمسك العروة، ونضبط موضع الرمانة حتى يتوازن الذراع. فنعلّم عندئذ موضع خيط الرمانة على الذراع C، ونكتب عنده \u2066100 g\u2069. ونرسم بين O وC بانتظام 49 خط تدريج، فيمثل كل قسم \u20662 g\u2069.',
    formula: '\u2066<i>m</i><sub>جسم</sub>·<i>l</i><sub>AB</sub> = <i>m</i><sub>رمانة</sub>·Δ<i>l</i>\u2069',
    why: 'العروة هي نقطة الارتكاز. وعزم الشيء الموضوع في الكفة توازنه عزم الرمانة بتحريكها: فكلما كان الشيء أثقل وجب أن تبتعد الرمانة عن العروة أكثر. وثقل الكفة والذراع نفسيهما متوازن عند نقطة الصفر O، لذا فابتداءً من O، كل انتقال متساوٍ للرمانة يقابل زيادة متساوية في الكتلة؛ فالتدريج منتظم. وباستعمال رمانة أثقل، أو بتقريب العروة من الكفة، يمكن وزن أشياء أثقل (يكبر المجال، لكن الجزء نفسه من الذراع يمثل كتلة أكبر، فيقل الدقة).',
    src: 'تجارب إضافية · الميكانيك',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const st = stand({ height: TOP + 0.06, baseW: 0.1, baseD: 0.08 });
    st.position.set(-0.09 - st.rodX, 0, -0.04);
    st.clamp(TOP + 0.05, Math.hypot(0.09, 0.04)).rotation.y = -Math.atan2(0.04, 0.09);
    group.add(st);
    const S = { xw: 0.12, mw: 20, ang: 0, w: 0, onPan: null, O: null, C: null, marks: false, rows: [], drag: null, dragPos: new THREE.Vector3() };
    let W = null;
    const status = (m) => W?.status(m);
    // 秤杆：绕提纽 B 转动；局部 x 从 A（−AB）到 −AB + LEN
    const beam = new THREE.Group(); beam.position.set(0, TOP, 0);
    let scaleTex = null;
    const rodMat = [paint(0xd9b98a), paint(0xd9b98a), null, paint(0xd9b98a), paint(0xd9b98a), paint(0xd9b98a)];
    const drawScale = () => {
      scaleTex = canvasTex(2048, 64, (c, w, h) => {
        c.fillStyle = '#e4c99a'; c.fillRect(0, 0, w, h);
        const px = (x) => ((x + AB) / LEN) * w;
        c.fillStyle = '#23293a';
        if (S.O != null) { c.beginPath(); c.arc(px(S.O), h / 2, 9, 0, 7); c.fill(); }
        if (S.C != null) { c.fillStyle = '#d9483b'; c.beginPath(); c.arc(px(S.C), h / 2, 9, 0, 7); c.fill(); c.fillStyle = '#23293a'; }
        if (S.marks && S.O != null && S.C != null) {
          const step = (S.C - S.O) / 50;
          for (let i = 0; i * step + S.O < LEN - AB; i++) { const x = px(S.O + i * step); c.fillRect(x - 1.5, i % 5 ? h * 0.55 : h * 0.25, 3, h); if (i % 10 === 0) { c.font = 'bold 26px sans-serif'; c.fillText(String(i * 2), x + 4, 26); } }
        }
      });
      rodMat[2] = new THREE.MeshLambertMaterial({ map: scaleTex });
      rod.material = rodMat;
    };
    const rod = inked(new THREE.Mesh(new THREE.BoxGeometry(LEN, 0.008, 0.008), rodMat.map((m) => m || paint(0xd9b98a))), { width: 1.2 });
    rod.position.x = -AB + LEN / 2;
    beam.add(rod);
    drawScale();
    for (const [x, t] of [[-AB, 'A'], [0, 'B']]) tag(t, 'mag').loc(beam, x, 0.012, 0.01);
    group.add(beam);
    // 提纽（挂在铁架台的横杆上）
    const hold = new THREE.Mesh(new THREE.CylinderGeometry(0.0006, 0.0006, 0.05, 6), new THREE.MeshBasicMaterial({ color: 0x444444 })); hold.position.set(0, TOP + 0.025, 0); group.add(hold);
    // 秤盘（挂在 A）
    const pan = new THREE.Group();
    const bowl = hull(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.018, 0.015, 24, 1, true), paint(0xc8cdd4, { side: THREE.DoubleSide })), 0.001); bowl.position.y = 0.0075;
    const bowlB = new THREE.Mesh(new THREE.CircleGeometry(0.018, 24), paint(0xc8cdd4)); bowlB.rotation.x = -Math.PI / 2;
    pan.add(bowl, bowlB); group.add(pan);
    const panStr = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0x444444 })); group.add(panStr);
    // 秤砣
    const wt = hookWeight({ r: 0.009, h: 0.016 }); group.add(wt);
    const wStr = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0x444444 })); group.add(wStr);
    // 秤砣挂绳在秤杆上套的那个绳圈（从上面看得见，读数就看它对着哪条刻度）
    const wLoop = new THREE.Mesh(new THREE.BoxGeometry(0.0012, 0.0092, 0.0092), new THREE.MeshBasicMaterial({ color: 0x3b2f2a })); beam.add(wLoop);
    const wPick = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, 0.03), new THREE.MeshBasicMaterial({ visible: false })); group.add(wPick);
    // 桌上的东西
    const items = OBJS.map((o, i) => {
      let m;
      if (o.name === 'تفاحة') m = hull(new THREE.Mesh(new THREE.SphereGeometry(0.016, 18, 14), paint(0xd9483b)), 0.001);
      else if (o.name === 'ممحاة') m = inked(new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.008, 0.015), paint(0xf0f0f0)), { width: 1 });
      else if (o.name === 'علبة مناديل') m = inked(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.015, 0.025), paint(0x8fc4ea)), { width: 1 });
      else { m = new THREE.Group(); const w = hookWeight({ r: 0.011, h: 0.02 }); w.position.y = 0.026; m.add(w); }
      m.userData.home = new THREE.Vector3(0.05 + i * 0.06, o.name === 'تفاحة' ? 0.016 : 0.008, 0.07);
      m.position.copy(m.userData.home); group.add(m);
      const t = tag(o.name === 'ثقل \u2066100 g\u2069' ? '100 g' : o.name, 'pill').loc(group, m.userData.home.x, 0.0, 0.1);
      return { ...o, mesh: m, tag: t };
    });

    const torque = () => {
      const mObj = S.onPan ? S.onPan.m : 0;
      return (M_PAN + mObj) * AB - M_ROD * (X_CG - AB) - S.mw * S.xw;       // >0：左边（秤盘一侧）下沉
    };
    const balanced = () => Math.abs(torque()) < 0.06 && Math.abs(S.w) < 0.05;
    const reading = () => (S.O != null && S.C != null ? ((S.xw - S.O) / (S.C - S.O)) * 100 : null);

    const markHere = () => {
      if (!balanced()) return status('ذراع القبّان لم يتوازن بعد (ما زال مائلاً أو يتأرجح)، فانتظر حتى <b>يسكن أفقياً</b> ثم علّم.');
      if (S.O == null) { if (S.onPan) return status('أخرج أولاً ما في الكفة: فنقطة الصفر تُعلَّم والكفة فارغة.'); S.O = S.xw; drawScale(); W?.goal.done('O'); return status('عُلّمت نقطة الصفر O. ضع الآن <b>الثقل \u2066100 g\u2069</b> في الكفة، ثم حرّك الرمانة ليتوازن الذراع.'); }
      if (S.C == null) { if (S.onPan?.m !== 100) return status('عند تعليم C يجب أن يكون في الكفة الثقل \u2066100 g\u2069.'); S.C = S.xw; S.calMw = S.mw; (S.Cd ||= {})[S.mw] = S.C - S.O; drawScale(); W?.goal.done('C'); if (S.mw === 50 && S.Cd[20] != null) { W?.askHeavy(); return; } return status('عُلّمت C \u2066(100 g)\u2069. انقر «ارسم خطوط التدريج»، لترسم بين O وC بانتظام 49 خط تدريج.'); }
      status('التدريج جاهز.');
    };
    const drags = [
      { obj: wPick, plane: 'xy', offset: 0, keepOffset: true, hint: 'اسحب يميناً ويساراً: حرّك الرمانة', onDrag: (p) => { S.xw = Math.round(clamp(p.x, -0.03, LEN - AB - 0.01) * 1000) / 1000; W?.drop?.(); } },
      ...items.map((it) => ({ obj: it.mesh, plane: 'xy', offset: 0.07, keepOffset: true, hint: S.onPan === it ? 'اسحبه إلى الخارج' : 'اسحبه إلى الكفة', onStart: () => { if (S.onPan === it) S.onPan = null; S.drag = it; S.dragPos.copy(it.mesh.position); W?.drop?.(); }, onDrag: (p) => S.dragPos.set(p.x, p.y, 0.07), onEnd: () => { S.drag = null; if (Math.abs(S.dragPos.x + AB) < 0.06 && !S.onPan) S.onPan = it; } })),
    ];
    const pointer = draggable(group, drags, { tip: tag('', 'pill'), taps: [{ obj: rod, hint: 'انقر: ضع علامة عند خيط الرمانة', onTap: markHere }] });

    return {
      group,
      size: { w: 0.48, d: 0.17, h: 0.36 },
      view: { elev: 8, azim: 0, lookY: 0.5, margin: 1.05 },
      pointer,
      mount(ui) {
        const tb = table(['الجسم', 'الرمانة \u2066/g\u2069', 'قراءة القبّان \u2066/g\u2069', 'الموزون مسبقاً بالميزان \u2066/g\u2069'], { note: 'العمود الأخير هو الكتلة الموزونة مسبقاً بالميزان والمكتوبة على البطاقة، لنتحقق من دقة القبّان المصنوع.' });
        const pick = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        pick.el.hidden = true;
        W = { status: (m) => ui.status(m), drop: () => { if (!pick.el.hidden) { pick.el.hidden = true; back(); } } };
        const weigh = () => {
          if (!S.marks) return ui.status('جهّز التدريج أولاً: علّم O، وعلّم C، وارسم خطوط التدريج.');
          if (S.calMw !== S.mw) return ui.status('تغيّرت الرمانة، والتدريج على الذراع صُنع برمانة أخرى، فـ<b>لم يعد صالحاً</b>. علّم O وC من جديد وارسم التدريج.');
          if (!S.onPan) return ui.status('اسحب الشيء المراد وزنه إلى الكفة.');
          if (!balanced()) return ui.status('حرّك الرمانة، ليتوازن الذراع <b>أفقياً</b>، ثم اقرأ.');
          const r = Math.round(reading() / 2) * 2;
          // 凑近看秤砣挂绳对着的刻度
          look([S.xw * Math.cos(S.ang), TOP + S.xw * Math.sin(S.ang), 0], [0, 1, 0.55], 0.14, () => back());
          const opts = [...new Set([r, r + 2, r - 10])].sort(() => Math.random() - 0.5);
          pick.btns.forEach((b, j) => { b.hidden = j >= opts.length; if (b.hidden) return; b.textContent = `${opts[j]} g`; b.onclick = () => {
            if (opts[j] !== r) return ui.status('انظر إلى أي خط تدريج يقابل خيط الرمانة: كل قسم صغير \u20662 g\u2069، والخط الطويل \u206610 g\u2069، وتُكتب الأرقام كل \u206620 g\u2069.');
            pick.el.hidden = true; back();
            tb.add([S.onPan.name, String(S.mw), String(r), String(S.onPan.m)]);
            S.rows.push(S.onPan.name);
            if (new Set(S.rows).size >= 2) W.goal.done('weigh');
            ui.status(`قراءة القبّان \u2066${r} g\u2069، وعلى البطاقة (الموزون مسبقاً بالميزان) \u2066${S.onPan.m} g\u2069. ${Math.abs(r - S.onPan.m) <= 2 ? 'الدقة متقاربة جداً.' : 'يوجد فرق بسيط؛ فكّر كيف تحسّن الدقة.'}`);
          }; });
          pick.el.hidden = false;
          ui.status('توازن الذراع. اقرأ التدريج الذي يقابله خيط الرمانة:');
        };
        const mw = seg('الرمانة', ['ثقل \u206620 g\u2069', 'ثقل \u206650 g\u2069'], (_, k) => {
          S.mw = k ? 50 : 20; wt.scale.setScalar(k ? 1.35 : 1); W.drop(); hq.el.hidden = true;
          // 刻度是按某一个秤砣做的：换了秤砣，整套标定都作废，要重新做
          if (S.O != null || S.marks) { S.O = S.C = null; S.marks = false; drawScale(); W.goal.undo('O', 'C', 'marks'); ui.status(`استُبدلت الرمانة بأخرى كتلتها \u2066${S.mw} g\u2069: فنقطة الصفر والتدريج الأصليان صُنعا برمانة أخرى، فـ<b>أُلغيا</b>. والكفة فارغة، فوازن من جديد وعلّم O، ثم ضع الثقل \u2066100 g\u2069 وعلّم C.`); }
        });
        const hq = buttons(['C أقرب إلى العروة', 'C أبعد عن العروة', 'كما كانت'].map((t, j) => ({ text: t, ghost: true, onClick: () => {
          if (j) return ui.status(`انظر إلى الذراع: قارن C المعلّمة بالرمانة \u206650 g\u2069 بـ C المعلّمة قبل قليل بالرمانة \u206620 g\u2069 (على بعد نحو \u2066${(S.Cd[20] * 100).toFixed(1)} cm\u2069 من العروة).`);
          hq.el.hidden = true; W.goal.done('heavy');
          ui.status(`صحيح: صارت الرمانة أثقل، فتكفي لموازنة \u2066100 g\u2069 نقطة أقرب إلى العروة (من O إلى C نحو \u2066${(S.Cd[50] * 100).toFixed(1)} cm\u2069، وكانت نحو \u2066${(S.Cd[20] * 100).toFixed(1)} cm\u2069). فبالذراع نفسه يمكن وزن أشياء <b>أثقل</b>؛ أي أن المجال كبر؛ لكن المسافة من O إلى C قصرت، فتراصّت أقسام \u20662 g\u2069، وصارت القراءة أقل دقة مما كانت.`);
        } })));
        hq.el.hidden = true;
        W.askHeavy = () => { hq.el.hidden = false; ui.status('عُلّمت C \u2066(100 g)\u2069 بالرمانة \u206650 g\u2069. بالمقارنة مع استعمال الرمانة \u206620 g\u2069 قبل قليل، فإن C بالنسبة إلى العروة…'); };
        ui.controls.append(note('<b>اسحب الرمانة</b> على امتداد الذراع؛ وعندما يسكن الذراع أفقياً <b>انقر على الذراع</b> لتضع علامة عند الخيط؛ و<b>اسحب الأشياء على الطاولة</b> إلى الكفة أو منها.'), buttons([{ text: 'ضع علامة عند الرمانة', ghost: true, onClick: markHere }, { text: 'ارسم خطوط التدريج', ghost: true, onClick: () => { if (S.O == null || S.C == null) return ui.status('علّم O وC أولاً.'); S.marks = true; drawScale(); W.goal.done('marks'); ui.status('رُسم بين O وC بانتظام 49 خط تدريج، كل قسم \u20662 g\u2069. زِن الآن الأشياء على الطاولة.'); } }, { text: 'اقرأ وسجّل…', onClick: weigh }, { text: 'أعِد صنع التدريج', ghost: true, onClick: () => { S.O = S.C = null; S.marks = false; drawScale(); W.drop(); W.goal.undo('O', 'C', 'marks'); } }]).el, pick.el, mw.el, hq.el);
        ui.data.append(tb.el);
        W.goal = goals(ui, [['O', 'والكفة فارغة، بعد التوازن علّم نقطة الصفر O'], ['C', 'ضع الثقل \u2066100 g\u2069، وبعد التوازن علّم C'], ['marks', 'ارسم التدريج بين O وC'], ['weigh', 'زِن شيئين، وقارن بنتيجة الميزان المسبقة'], ['heavy', 'استبدل الرمانة برمانة \u206650 g\u2069 وأعِد المعايرة، وقارن موضع C']]);
        ui.status('الكفة فارغة. <b>اسحب الرمانة</b> يميناً ويساراً، ليتوازن الذراع أفقياً، ثم <b>انقر على الذراع</b> لتعلّم نقطة الصفر O.');
      },
      update(dt) {
        const h = Math.min(dt, 1 / 30);
        const tq = torque();
        const target = clamp(tq * 0.04, -0.25, 0.25);
        S.w += ((target - S.ang) * 30 - S.w * 6) * h; S.ang += S.w * h;
        beam.rotation.z = S.ang;
        const at = (x) => new THREE.Vector3(x * Math.cos(S.ang), TOP + x * Math.sin(S.ang), 0);
        const A = at(-AB); pan.position.set(A.x, A.y - 0.08, 0);
        panStr.geometry.setFromPoints([A, new THREE.Vector3(A.x, A.y - 0.065, 0)]);
        wLoop.position.x = S.xw;
        const Wp = at(S.xw); wt.position.set(Wp.x, Wp.y - 0.05, 0); wPick.position.set(Wp.x, Wp.y - 0.04, 0);
        wStr.geometry.setFromPoints([Wp, new THREE.Vector3(Wp.x, Wp.y - 0.05, 0)]);
        for (const it of items) {
          it.tag.show(S.onPan !== it && S.drag !== it);
          if (S.drag === it) it.mesh.position.copy(S.dragPos);
          else if (S.onPan === it) it.mesh.position.set(pan.position.x, pan.position.y + 0.004 + (it.name === 'تفاحة' ? 0.016 : it.name === 'ثقل \u2066100 g\u2069' ? 0 : 0.006), 0);
          else it.mesh.position.lerp(it.mesh.userData.home, Math.min(1, dt * 8));
        }
      },
      debug: { S, torque },
    };
  },
};
