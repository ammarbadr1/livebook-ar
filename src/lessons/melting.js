// 图3.2-2 观察熔化现象：试管中装海波（或石蜡），放在盛水的烧杯里用酒精灯加热（水浴法），每隔 1 min 记录温度。
// 能量模型：Q 均匀地流入试管物质。海波是晶体（熔点 48 ℃），熔化时吸热但温度不变；石蜡是非晶体，没有固定熔点。
import * as THREE from 'three';
import { draggable } from './kit/interact.js';
import { seg, buttons, readout, chart, table, goals, note } from './kit/ui.js';
import { beaker, alcoholLamp, thermometer, stand } from './kit/props.js';
import { paint, hull, glassEdge } from '../live/ink.js';

const START = 26;
const SUBS = {
  hypo: { name: 'الهيبو', mp: 48, cs: 1, cl: 1.4, L: 26, color: 0xf2f2ec, liquid: 0xe8f3f6 },
  wax: { name: 'شمع البارافين', cs: 1.2, color: 0xf6eecf, liquid: 0xf2e6b8 },
};

export default {
  id: 'melting',
  fig: '',
  title: 'استقصاء تغيّر درجة حرارة جسم صلب أثناء انصهاره',
  predict: {
    q: 'نسخّن الهيبو باستمرار بمصباح كحولي.<br>كيف تتغير درجة حرارته أثناء انصهاره؟',
    hint: 'الحرارة والغازات · التحولات الحرارية للمواد',
    options: ['ترتفع باستمرار', 'تبقى ثابتة', 'تنخفض ثم ترتفع'],
    answer: 1,
  },
  conclusion: {
    quote: 'بعض الأجسام الصلبة تبقى درجة حرارتها ثابتة أثناء انصهارها رغم التسخين المستمر، ولها درجة انصهار محددة، مثل الجليد والهيبو والمعادن. وتُسمّى هذه الأجسام الصلبة: أجساماً متبلورة.',
    why: 'درجة الحرارة التي ينصهر عندها الجسم المتبلور تُسمّى <b>درجة الانصهار</b> (للهيبو نحو \u206648 ℃\u2069). ترتفع درجة حرارة الهيبو قبل الانصهار باستمرار، وتبقى ثابتة أثناء الانصهار، ثم تتابع الارتفاع بعده، ويمتص الحرارة باستمرار أثناء الانصهار. أما شمع البارافين فما دام يمتص الحرارة ترتفع درجة حرارته باستمرار أثناء انصهاره، وليس له درجة انصهار محددة؛ وتُسمّى هذه الأجسام <b>أجساماً غير متبلورة</b>. ودرجة تجمّد الجسم المتبلور تساوي درجة انصهاره.',
    src: 'الحرارة والغازات · الانصهار والتجمّد',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const st = stand({ height: 0.32, baseW: 0.2 });
    st.position.set(-0.04, 0, 0);
    group.add(st);
    const rodX = st.position.x + st.rodX;
    const ringY = 0.098;
    st.clamp(ringY, -rodX, { ring: true, r: 0.04 });   // 石棉网架
    const gauze = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.002, 32), paint(0xc8ccd2));
    gauze.position.set(0, ringY + 0.004, 0);
    group.add(gauze);
    const cup = beaker({ r: 0.04, h: 0.09, level: 0.07 });
    cup.position.set(0, gauze.position.y + 0.001, 0);
    group.add(cup);
    // 试管
    const tube = new THREE.Group();
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.12, 20, 1, true), paint(0xdff1f8, { transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }));
    glass.position.y = 0.06;
    glassEdge(glass, 0.0008);
    const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.009, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), paint(0xdff1f8, { transparent: true, opacity: 0.4 }));
    tube.add(glass, bottom);
    // 试管里的物质：固体颗粒 + 液体
    const solid = new THREE.Group();
    const grains = [];
    for (let i = 0; i < 26; i++) {
      const g = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.004, 0.004), paint(0xf2f2ec, { unique: true }));
      g.position.set((Math.random() - 0.5) * 0.011, 0.002 + Math.random() * 0.038, (Math.random() - 0.5) * 0.011);
      g.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      solid.add(g);
      grains.push(g);
    }
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 1, 16), paint(0xe8f3f6, { unique: true, transparent: true, opacity: 0.8 }));
    liq.geometry.translate(0, 0.5, 0);
    tube.add(solid, liq);
    tube.position.set(-0.012, cup.position.y + 0.015, 0);
    group.add(tube);
    // 在杯口以上夹住试管，让夹圈贴住管壁。
    const gripR = 0.012;
    const gripX = tube.position.x - rodX;
    st.clamp(tube.position.y + 0.105, gripX, { ring: true, r: gripR });
    const th = thermometer({ min: 0, max: 100, length: 0.2 });
    th.position.set(tube.position.x, tube.position.y + 0.008, 0);
    th.scale.setScalar(0.85);
    group.add(th);
    const lamp = alcoholLamp();
    lamp.position.y = 0.0163;
    lamp.flame.scale.setScalar(0.65);
    lamp.scale.setScalar(0.85);
    group.add(lamp);
    const tT = tag('', 'pill');

    const S = { sub: 'hypo', heat: false, Q: 0, T: START, frac: 0, t: 0, nextRead: 0, done: new Set(), recording: false };
    let G = null;

    // 物质的温度与熔化比例由累计吸热 Q 决定
    const stateFromQ = (Q) => {
      const s = SUBS[S.sub];
      if (S.sub === 'wax') {
        // 非晶体：温度一直上升，但在 45~60 ℃ 之间变软变稀，上升略慢
        const T = START + Q / s.cs - Math.max(0, Math.min(Q / s.cs - 20, 15)) * 0.25;
        return { T, frac: Math.min(1, Math.max(0, (T - 44) / 18)) };
      }
      const q1 = (s.mp - START) * s.cs;
      if (Q < q1) return { T: START + Q / s.cs, frac: 0 };
      if (Q < q1 + s.L) return { T: s.mp, frac: (Q - q1) / s.L };
      return { T: s.mp + (Q - q1 - s.L) / s.cl, frac: 1 };
    };

    const reset = () => {
      S.Q = 0; S.t = 0; S.nextRead = 0; S.heat = false; S.recording = false; S.paused = false;
      Object.assign(S, stateFromQ(0));
      G?.reset();
    };

    // 直接点酒精灯：没点着就点火，点着了就熄灭（和纸卡上的按钮做同一件事）
    let lampTap = null, G_ask = null;
    const tLamp = tag('انقر على المصباح الكحولي لإشعاله', 'pill');
    const pointer = draggable(group, [{ obj: lamp, onTap: () => lampTap?.() }], { taps: [{ obj: th, onTap: () => lookTh() }] });
    // 凑近看温度计：对准液柱顶端（温度计可能挂在别的组里，换算到实验的坐标）
    const lookTh = () => { group.updateMatrixWorld(true); const l = group.worldToLocal(th.localToWorld(new THREE.Vector3(0.006, th.yOf(S.T), 0))); look([l.x, l.y, l.z], [0.15, 0.05, 1], 0.09, () => back()); };

    return {
      group,
      pointer,
      size: { w: 0.30, d: 0.12, h: 0.32 },
      view: { elev: 12, azim: -24, lookY: 0.42, margin: 1.0 },
      mount(ui) {
        const out = readout([{ key: 'T', label: 'درجة الحرارة', unit: '℃', secret: true }, { key: 't', label: 'زمن التسخين', unit: 'min' }]);
        const sub = seg('في أنبوب الاختبار', ['الهيبو (متبلور)', 'شمع البارافين (غير متبلور)'], (_, k) => { S.sub = k ? 'wax' : 'hypo'; for (const g of grains) g.material.color.setHex(SUBS[S.sub].color); liq.material.color.setHex(SUBS[S.sub].liquid); reset(); });
        const btn = buttons([{ text: '🔥 أشعل المصباح الكحولي، وابدأ التسجيل', onClick: () => { if (S.t > 0 && !S.heat) { reset(); } S.heat = true; S.recording = true; } }, { text: 'أطفئ', ghost: true, onClick: () => { S.heat = false; } }]);
        lampTap = () => (S.heat ? btn.btns[1] : btn.btns[0]).click();
        const ch = chart({ x: { label: 'الزمن \u2066/min\u2069', min: 0, max: 15 }, y: { label: 'درجة الحرارة \u2066/℃\u2069', min: 20, max: 80 }, series: [{ color: '#d9483b', points: [], dots: true }, { color: '#2f7fd8', points: [], dots: true }], fit: true, legend: 'الأحمر: الهيبو　الأزرق: شمع البارافين (يبقى المنحنيان كلاهما، لتسهل المقارنة)' });
        const tb = table(['الزمن \u2066/min\u2069', 'درجة الحرارة \u2066/℃\u2069', 'الحالة']);
        // 每到整分钟，计时暂停，学生读温度计、看试管里的状态，记一行
        const ask = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        ask.el.hidden = true;
        const q = (text, opts, right, hint, ok) => { ask.btns.forEach((b, j) => { b.hidden = j >= opts.length; if (b.hidden) return; b.textContent = opts[j]; b.onclick = () => { if (j !== right) return ui.status(hint); ask.el.hidden = true; ok(); }; }); ask.el.hidden = false; ui.status(text); };
        G_ask = (m, T, state) => {
          const Tr = Math.round(T);
          const ts = [...new Set([Tr, Tr + 2, Tr - 2])].sort(() => Math.random() - 0.5);
          q(`الدقيقة <b>\u2066${m} min\u2069</b> (التوقيت متوقف): اقرأ ميزان الحرارة، كم درجة الحرارة الآن بالـ ℃؟`, ts.map((x) => `${x} ℃`), ts.indexOf(Tr), 'انظر مرة أخرى إلى قمة عمود السائل في ميزان الحرارة (كل قسم صغير \u20661 ℃\u2069). انقر على الميزان لتقترب.', () => {
            const states = S.sub === 'wax' ? ['صلبة', 'تلين وتميع', 'سائلة'] : ['صلبة', 'صلبة وسائلة معاً', 'سائلة'];
            const si = states.indexOf(state);
            const finish = () => {
              G.ch.series[S.sub === 'wax' ? 1 : 0].points.push([m, Tr]); G.ch.draw();
              G.tb.add([String(m), String(Tr), m % 2 ? '' : state]);
              out.reveal('T');
              S.paused = false;
              if (m >= 15) { S.recording = false; S.heat = false; G.goal.done(S.sub); ui.status(S.sub === 'hypo' ? 'انظر إلى المنحني الذي رسمته: عند انصهار الهيبو يوجد جزء <b>أفقي</b>؛ أي أن درجة الحرارة ثابتة، مع أن المصباح الكحولي يسخّن باستمرار، فهو يمتص الحرارة باستمرار.' : 'انظر إلى المنحني الذي رسمته: درجة حرارة شمع البارافين <b>ترتفع باستمرار</b>، وليس له درجة انصهار محددة.'); }
              else ui.status(`سُجّلت الدقيقة ${m}. تابع التسخين…`);
            };
            if (m % 2) return finish();      // 状态每 2 min 看一次，温度每分钟都读
            q(`\u2066${Tr} ℃\u2069. انظر الآن إلى ${SUBS[S.sub].name} في أنبوب الاختبار: ما حالته الآن؟`, states, si, 'اقترب من أنبوب الاختبار: هل بقيت حبيبات صلبة؟ هل يوجد سائل؟', finish);
          });
        };
        const lookBtn = buttons([{ text: 'اقترب من ميزان الحرارة', ghost: true, onClick: () => lookTh() }]);
        ui.controls.append(sub.el, btn.el, ask.el, lookBtn.el, out.el, note('الزمن مسرَّع: الدقيقة الواحدة تُعرض في \u20661.5 s\u2069. عند كل دقيقة كاملة يتوقف التوقيت قليلاً، فتقرأ ميزان الحرارة، وترى الحالة، وتسجّل سطراً. ونسخّن بطريقة «الحمّام المائي»، فتسخن المادة بانتظام وترتفع درجة حرارتها ببطء، فيسهل الرصد.'));
        ui.data.append(ch.el, tb.el);
        G = {
          out, ch, tb, ui,
          goal: goals(ui, [['hypo', 'سخّن الهيبو حتى ينصهر كله'], ['wax', 'سخّن شمع البارافين، وقارن المنحنيين']]),
          reset: () => { ch.series[S.sub === 'wax' ? 1 : 0].points = []; ch.draw(); tb.clear(); },
        };
        this._G = G;
        ui.status('أشعل المصباح الكحولي (بالنقر على المصباح أو بالزر). عند كل دقيقة كاملة اقرأ ميزان الحرارة مرة، وانظر إلى الحالة مرة.');
      },
      update(dt, t) {
        lamp.flame.setOn(S.heat);
        tLamp.loc(group, lamp.position.x + 0.05, 0.03, 0.03).text(S.heat ? 'انقر لتطفئ' : 'انقر على المصباح الكحولي لإشعاله');
        lamp.flame.update(t);
        if (S.heat && !S.paused) {
          const SPEED = 1 / 1.5;      // 1.5 s = 1 min
          S.t += dt * SPEED;
          S.Q += dt * SPEED * 4.2;    // 每分钟吸热（单位任意）
          Object.assign(S, stateFromQ(S.Q));
        }
        th.setTemp(S.T);
        // 固体颗粒随熔化比例消失；液面随之升高
        grains.forEach((g, i) => { g.visible = i / grains.length >= S.frac * 1.02; });
        liq.visible = S.frac > 0.01;
        liq.scale.y = 0.004 + S.frac * 0.03;
        liq.material.opacity = 0.5 + S.frac * 0.35;
        tT.loc(group, 0.05, 0.3, 0).text('');     // 温度要学生自己从温度计上读
        const G = this._G;
        if (!G) return;
        G.out.set('T', S.T, 1);
        G.out.set('t', S.t, 1);
        if (S.recording && !S.paused && S.t >= S.nextRead) {
          const m = Math.round(S.nextRead);
          S.t = S.nextRead; S.paused = true; S.nextRead += 1;
          const state = S.sub === 'wax' ? (S.frac < 0.05 ? 'صلبة' : S.frac < 0.95 ? 'تلين وتميع' : 'سائلة') : S.frac <= 0.001 ? 'صلبة' : S.frac < 0.999 ? 'صلبة وسائلة معاً' : 'سائلة';
          G_ask?.(m, S.T, state);
        }
      },
    };
  },
};
