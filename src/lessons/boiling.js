// 图3.3-2 观察水沸腾的实验装置：水温接近 90 ℃ 时开始计时，每隔 0.5 min 读数一次，直到沸腾 4~5 min。
// 沸腾前：气泡在上升过程中变小（底部的气泡遇冷液化）；沸腾时：气泡在上升过程中变大，到水面破裂。
// 撤去酒精灯，水停止沸腾 → 沸腾要持续吸热。加盖可以减少热量散失（时间更短）。
import * as THREE from 'three';
import { draggable } from './kit/interact.js';
import { seg, buttons, readout, chart, table, goals, note } from './kit/ui.js';
import { beaker, alcoholLamp, thermometer, stand } from './kit/props.js';
import { bubbles, steam } from './kit/fx.js';
import { paint, inked } from '../live/ink.js';

const BP = 99;   // 实验室里常见的沸点（课本：不同地方气压不同，可能不是 100 ℃）

export default {
  id: 'boiling',
  fig: '',
  title: 'استقصاء تغيّر درجة حرارة الماء قبل الغليان وبعده',
  predict: {
    q: 'بعد أن يغلي الماء نتابع تسخينه بالمصباح الكحولي،<br>فكيف تصبح درجة حرارة الماء؟',
    hint: 'تجارب إضافية · الحرارة والجزيئات',
    options: ['تتابع الارتفاع', 'تبقى ثابتة', 'تبدأ بالانخفاض'],
    answer: 1,
  },
  stampText: 'استقصاء',
  conclusion: {
    page: 78, rect: [160, 156, 460, 386],      // 课本第 72 页：“实验表明……液体在沸腾的过程中不断吸热。”
    quote: 'تبيّن التجربة أن درجة حرارة الماء قبل الغليان ترتفع باستمرار، وبعد الغليان تبقى ثابتة.',
    why: 'أثناء الغليان، ومع أن درجة حرارة الماء تبقى ثابتة، يجب الاستمرار في التسخين بالمصباح الكحولي؛ أي أن <b>السائل يمتص الحرارة باستمرار أثناء غليانه</b>. فإذا أبعدنا المصباح يتوقف الماء عن الغليان بسرعة. ولكل سائل درجة حرارة محددة يغلي عندها، تُسمّى <b>درجة الغليان</b>. والغليان تبخّر عنيف يحدث في داخل السائل وعلى سطحه معاً: فعند الغليان تكبر فقاعات كثيرة أثناء صعودها، ثم تنفجر عند سطح الماء.',
    src: 'تجارب إضافية · الحرارة والجزيئات',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const st = stand({ height: 0.34, baseW: 0.2 });
    st.position.set(-0.04, 0, 0);
    group.add(st);
    const rodX = st.position.x + st.rodX;
    const ringY = 0.098;
    st.clamp(ringY, -rodX, { ring: true, r: 0.045 });
    const gauze = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.002, 32), paint(0xc8ccd2));
    gauze.position.set(0, ringY + 0.004, 0);
    group.add(gauze);
    const cup = beaker({ r: 0.045, h: 0.1, level: 0.065 });
    cup.position.set(0, gauze.position.y + 0.001, 0);
    group.add(cup);
    const lid = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.003, 32), paint(0xd8b07a)));
    lid.position.set(0, cup.position.y + 0.102, 0);
    group.add(lid);
    const th = thermometer({ min: 0, max: 110, length: 0.22 });
    th.position.set(0.012, cup.position.y + 0.015, 0);
    th.scale.setScalar(0.9);
    group.add(th);
    st.clamp(0.29, th.position.x - rodX);
    const lamp = alcoholLamp();
    lamp.position.y = 0.0163;  // 灯底放在铁架台底座上
    lamp.flame.scale.setScalar(0.65);
    lamp.scale.setScalar(0.85);
    group.add(lamp);
    const bub = bubbles({ r: 0.04 });
    bub.mesh.position.set(0, cup.position.y + 0.002, 0);
    group.add(bub.mesh);
    const vap = steam({ max: 160 });
    group.add(vap.mesh);
    const tT = tag('', 'pill big');

    const S = { heat: false, lid: false, T: 86, t: 0, rec: false, next: 0, boilT: 0, offAfterBoil: false, lidTried: { on: null, off: null } };
    let G = null;

    // 直接点酒精灯：没点着就点火，点着了就熄灭（和纸卡上的按钮做同一件事）
    let lampTap = null;
    const tLamp = tag('انقر على المصباح الكحولي لإشعاله', 'pill');
    const pointer = draggable(group, [{ obj: lamp, onTap: () => lampTap?.() }], { taps: [{ obj: th, onTap: () => lookTh() }] });
    // 凑近看温度计：对准液柱顶端（温度计可能挂在别的组里，换算到实验的坐标）
    const lookTh = () => { group.updateMatrixWorld(true); const l = group.worldToLocal(th.localToWorld(new THREE.Vector3(0.006, th.yOf(S.T), 0))); look([l.x, l.y, l.z], [0.15, 0.05, 1], 0.09, () => back()); };

    let G_ask = null;
    return {
      group,
      pointer,
      size: { w: 0.30, d: 0.12, h: 0.36 },
      view: { elev: 12, azim: -12, lookY: 0.42, margin: 1.2 },
      mount(ui) {
        const out = readout([{ key: 'T', label: 'حرارة الماء', unit: '℃', secret: true }, { key: 't', label: 'التوقيت', unit: 'min' }]);
        const lidSel = seg('فوق الكأس', ['دون غطاء', 'غطاء ورقي (فيه ثقب صغير)'], (_, k) => { S.lid = k === 1; lid.visible = S.lid; });
        const btn = buttons([{ text: '🔥 أشعل المصباح الكحولي', onClick: () => { S.heat = true; if (!S.rec) { S.rec = true; S.t = 0; S.next = 0; S.T = 86; G.reset(); } } }, { text: 'أبعد المصباح الكحولي', ghost: true, onClick: () => { S.heat = false; if (S.T >= BP - 0.05) { S.offAfterBoil = true; } } }]);
        lampTap = () => (S.heat ? btn.btns[1] : btn.btns[0]).click();
        const ch = chart({ x: { label: 'الزمن \u2066/min\u2069', min: 0, max: 8 }, y: { label: 'درجة الحرارة \u2066/℃\u2069', min: 85, max: 102 }, series: [{ color: '#d9483b', points: [], dots: true }], fit: true });
        const tb = table(['الزمن \u2066/min\u2069', 'درجة الحرارة \u2066/℃\u2069', 'هل يغلي؟']);
        // 每到记录时刻，计时暂停：学生读温度计、判断水是否沸腾（看气泡）
        const pick = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        const lookBtn = buttons([{ text: 'اقترب من ميزان الحرارة', ghost: true, onClick: () => lookTh() }]);
        pick.el.hidden = true;
        const ask = (q, opts, right, hint, ok) => { pick.btns.forEach((b, j) => { b.hidden = j >= opts.length; if (b.hidden) return; b.textContent = opts[j]; b.onclick = () => { if (opts[j] !== right) return ui.status(hint); pick.el.hidden = true; ok(); }; }); pick.el.hidden = false; ui.status(q); };
        G_ask = (tm, T, boiling) => {
          const Tr = Math.round(T);
          const ts = [...new Set([Tr, Tr + 1, Tr - 2])].map((x) => `${x} ℃`).sort(() => Math.random() - 0.5);
          ask(`<b>\u2066${tm.toFixed(0)} min\u2069</b> (التوقيت متوقف): اقرأ ميزان الحرارة، كم حرارة الماء؟`, ts, `${Tr} ℃`, 'انظر مرة أخرى إلى أي قسم تقابله قمة عمود السائل (كل قسم صغير \u20661 ℃\u2069). انقر على الميزان لتقترب.', () => {
            const done = () => { G.ch.series[0].points.push([tm, Tr]); G.ch.draw(); G.tb.add([tm.toFixed(0), String(Tr), boiling ? 'نعم' : 'لا']); out.reveal('T'); S.paused = false; ui.status('سُجّل، تابع التسخين…'); };
            if (S.askedBoil && boiling === S.lastBoil) return done();
            S.askedBoil = true; S.lastBoil = boiling;
            ask('انظر إلى الفقاعات في الكأس: هل <b>غلى</b> الماء؟', ['غلى', 'لم يغلِ بعد'], boiling ? 'غلى' : 'لم يغلِ بعد', 'عند الغليان تصعد فقاعات كثيرة في الماء و<b>تكبر</b>، ثم تنفجر عند السطح؛ وقبل الغليان تكون الفقاعات قليلة، و<b>تصغر</b> أثناء صعودها.', done);
          });
        };
        ui.controls.append(lidSel.el, btn.el, pick.el, lookBtn.el, out.el, note('الزمن مسرَّع: الدقيقة الواحدة تُعرض في \u20662 s\u2069. يبدأ التوقيت من \u206686 ℃\u2069، وكل دقيقة يتوقف قليلاً، فتقرأ ميزان الحرارة، وتنظر إلى الفقاعات، وتسجّل سطراً. درجة الغليان المضبوطة في هذه التجربة \u206699 ℃\u2069 (وهذا شائع في المختبر: إذا كان الضغط أقل قليلاً من الضغط الجوي النظامي، تكون درجة غليان الماء أقل من \u2066100 ℃\u2069).'));
        ui.data.append(ch.el, tb.el);
        G = {
          out, ch, tb, ui,
          goal: goals(ui, [['boil', 'سخّن حتى يغلي الماء، وتابع التسخين \u20663 min\u2069 على الأقل'], ['off', 'بعد غليان الماء أبعد المصباح الكحولي، وارصد'], ['bubble', 'قارن الفقاعات قبل الغليان وأثناءه']]),
          reset: () => { ch.series[0].points = []; ch.draw(); tb.clear(); },
        };
        lid.visible = false;
        this._G = G;
        ui.status('أشعل المصباح الكحولي. وانتبه إلى تغيّر الفقاعات في الماء.');
      },
      update(dt, t) {
        lamp.flame.setOn(S.heat);
        tLamp.loc(group, lamp.position.x + 0.05, 0.03, 0.03).text(S.heat ? 'انقر لتطفئ' : 'انقر على المصباح الكحولي لإشعاله');
        lamp.flame.update(t);
        const SPEED = 0.5;    // 2 s = 1 min
        const boiling = S.T >= BP - 0.05 && S.heat;
        if (S.rec && !S.paused) S.t += dt * SPEED;
        // 加热功率 vs 散热：加盖散热少
        const loss = S.rec ? (S.T - 25) * (S.lid ? 0.01 : 0.022) : 0;   // 还没开始时水温保持 86 ℃
        const gain = S.heat ? 4.6 : 0;
        const run = S.paused ? 0 : 1;      // 读数时计时暂停（气泡照样冒，方便看）
        S.T = Math.min(BP, S.T + (gain - loss) * dt * SPEED * run);
        if (boiling) S.boilT += dt * SPEED * run;
        th.setTemp(S.T);
        // 气泡：沸腾前少、上升变小；沸腾时多、上升变大
        const pre = S.heat && S.T > 90 && !boiling;
        bub.update(dt, { level: cup.level - 0.002, rate: boiling ? 70 : pre ? 10 + (S.T - 90) * 3 : 0, grow: boiling });
        vap.update(dt, { rate: boiling ? (S.lid ? 10 : 26) : S.T > 92 ? 3 : 0, origin: new THREE.Vector3(0, S.lid ? lid.position.y : cup.position.y + cup.level, 0), spread: S.lid ? 0.006 : 0.06, up: 0.05, size: 0.025 });
        tT.loc(group, 0.06, 0.32, 0).text('');
        const G = this._G;
        if (!G) return;
        G.out.set('T', S.T, 1);
        G.out.set('t', S.t, 1);
        if (pre) G._pre = true;
        if (boiling && G._pre) G.goal.done('bubble');
        if (S.rec && !S.paused && S.t >= S.next) {
          S.paused = true;
          G_ask?.(S.next, S.T, boiling);
          S.next += 1;
          if (S.boilT >= 3) { G.goal.done('boil'); if (!G._said) { G._said = true; G.ui.status(`بعد أن غلى الماء عند \u2066${BP} ℃\u2069 وتابعنا التسخين، <b>بقيت</b> درجة الحرارة <b>ثابتة</b>. جرّب الآن إبعاد المصباح الكحولي.`); } }
          if (S.next > 12) S.rec = false;
        }
        if (S.offAfterBoil && !S.heat && S.T < BP - 0.3) { S.offAfterBoil = false; G.goal.done('off'); G.ui.status('بعد إبعاد المصباح الكحولي توقف الماء عن الغليان بسرعة: فالماء يحتاج أثناء غليانه إلى <b>امتصاص الحرارة باستمرار</b>.'); }
      },
      dispose() { bub.dispose(); vap.dispose(); },
    };
  },
};
