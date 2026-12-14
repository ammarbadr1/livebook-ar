// 图3.1-4 温度计的使用和读数方法：玻璃泡全部浸入、不碰杯底杯壁、等示数稳定再读、视线与液面相平。
import * as THREE from 'three';
import { seg, readout, buttons, table, goals, note, guard } from './kit/ui.js';
import { beaker, thermometer } from './kit/props.js';
import { draggable, clamp } from './kit/interact.js';
import { paint, polyline } from '../live/ink.js';

const WATERS = [{ name: 'ماء بارد', T: 12 }, { name: 'ماء فاتر', T: 41 }, { name: 'ماء ساخن', T: 76 }];
const ROOM = 24;

export default {
  id: 'thermometer',
  fig: '',
  title: 'قياس درجة حرارة الماء بميزان الحرارة',
  predict: {
    q: 'نغمس ميزان الحرارة في ماء ساخن ونقرأ فوراً.<br>كيف تكون درجة الحرارة المقروءة؟',
    hint: 'الحرارة والضوء والصوت · تمدد الأجسام بالحرارة',
    options: ['تساوي درجة حرارة الماء الساخن تماماً', 'أقل من درجة الحرارة الفعلية للماء الساخن', 'أعلى من درجة الحرارة الفعلية للماء الساخن'],
    answer: 1,
  },
  conclusion: {
    quote: 'يجب أن يُغمر مستودع ميزان الحرارة كله في السائل المقيس، دون أن يلمس قاع الإناء أو جداره.',
    why: 'بعد غمر المستودع في السائل المقيس <b>ننتظر قليلاً</b> حتى تستقر القراءة ثم نقرأ؛ ويبقى المستودع في السائل أثناء القراءة، و<b>يكون النظر في مستوى سطح السائل في الأنبوب</b>؛ فالنظر من الأعلى يعطي قراءة أكبر، والنظر من الأسفل يعطي قراءة أصغر. وتعتمد موازين الحرارة السائلة الشائعة على <b>تمدد السائل بالحرارة وتقلّصه بالبرودة</b>.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag, look, back }) {
    const group = new THREE.Group();
    const cups = WATERS.map((w, i) => {
      const b = beaker({ r: 0.035, h: 0.09, level: 0.065, color: i === 0 ? 0xa8dcf2 : i === 1 ? 0x9fd2ea : 0x8fc7e6 });
      b.position.set((i - 1) * 0.1, 0, 0);
      group.add(b);
      const t = tag(w.name, 'pill'); t.loc(group, (i - 1) * 0.1, -0.012, 0.04);
      return b;
    });
    const th = thermometer({ min: -20, max: 110, length: 0.22 });
    const holder = new THREE.Group();
    holder.add(th);
    group.add(holder);
    const eye = new THREE.Group();
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.007, 16, 12), paint(0xffffff));
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 12, 8), paint(0x22252e));
    pupil.position.z = -0.006;
    eye.add(ball, pupil);
    eye.rotation.y = Math.PI;
    group.add(eye);
    const sight = new THREE.Group();
    group.add(sight);
    const tState = tag('', 'pill');

    const S = { cup: -1, x: 0.17, y: 0.1, T: ROOM, eye: 0, tried: new Set(), rows: [] };
    let G = null;

    const placement = () => {
      if (S.cup < 0) return 'out';
      const c = cups[S.cup];
      const bulbBottom = S.y - 0.009;
      const dx = Math.abs(S.x - c.position.x);
      if (bulbBottom < 0.006) return 'bottom';
      if (dx > 0.026) return 'wall';
      if (S.y > c.level - 0.004) return 'shallow';
      return 'ok';
    };

    const layout = () => {
      holder.position.set(S.x, S.y, 0);
      const pl = placement();
      tState.loc(group, S.x + 0.03, S.y + 0.24, 0).text({ out: 'في الهواء', bottom: 'المستودع يلمس قاع الكأس ✗', wall: 'المستودع يلمس جدار الكأس ✗', shallow: 'المستودع غير مغمور كلياً ✗', ok: 'المستودع مغمور كلياً ✓' }[pl]);
      tState.el.style.color = pl === 'ok' ? '#2f8a4c' : pl === 'out' ? '' : '#c0392b';
      // 眼睛位置：在液柱顶端的高度，或高/低
      const top = S.y + th.yOf(S.T);
      eye.position.set(S.x + 0.09, top + S.eye * 0.05, 0.04);
      sight.clear();
      sight.add(polyline([eye.position.clone(), new THREE.Vector3(S.x + 0.01, top, 0.004)], { dashed: true, color: 0x2f7fd8, width: 1.4, dash: 0.006, gap: 0.004 }));
    };

    // 读数：视线不平时，因为刻度在玻璃管前面一点，读数偏差
    const reading = () => S.T + S.eye * 3;

    const pointer = draggable(group, [{ obj: holder, plane: 'xy', onStart: (p) => { S._g = [S.x - p.x, S.y - p.y]; }, onDrag: (p) => {
      S.x = clamp(p.x + S._g[0], -0.15, 0.2); S.y = clamp(p.y + S._g[1], 0.0, 0.16);
      // 落到哪个杯子里
      S.cup = -1;
      cups.forEach((c, i) => { if (Math.abs(S.x - c.position.x) < 0.04 && S.y < 0.085) S.cup = i; });
      if (S.cup >= 0 && S.y - 0.009 < 0.004) S.y = 0.013;   // 不能穿过杯底
      S.since = 0;
      layout();
    } }]);
    layout();

    return {
      group,
      size: { w: 0.42, d: 0.12, h: 0.36 },
      view: { elev: 12, azim: -6, lookY: 0.5, margin: 1.22 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 't', label: 'قراءة ميزان الحرارة', unit: '℃', secret: true }, { key: 'st', label: 'القراءة' }]);
        const eyeSel = seg('عند القراءة، العين', ['تنظر من الأسفل (قراءة أصغر)', 'في مستوى سطح السائل', 'تنظر من الأعلى (قراءة أكبر)'], (_, k) => { S.eye = k - 1; layout(); if (S.eye) G.goal.done('eye'); }, { value: 1 });
        const tb = table(['الكأس', 'درجة الحرارة / °C', 'ملاحظة']);
        const rec = buttons([{ text: 'اقرأ وسجّل', onClick: () => {
          const pl = placement();
          if (pl === 'out') return ui.status('ضع ميزان الحرارة أولاً في كأس ماء (اسحبه).');
          if (pl !== 'ok') return ui.status(`غير صحيح: ${{ bottom: 'المستودع يلمس قاع الكأس، فلا يقيس حرارة الماء وحده.', wall: 'المستودع يلمس جدار الكأس.', shallow: 'يجب أن يُغمر المستودع كله في السائل المقيس.' }[pl]}`);
          if (!S.stable) { G.goal.done('early'); return ui.status('القراءة ما زالت تتغير؛ يجب أن تنتظر حتى <b>تستقر</b> القراءة ثم تقرأ.'); }
          if (S.eye) return ui.status(`النظر ليس في مستوى سطح السائل: قرأت \u2066${reading().toFixed(0)} °C\u2069، وهي ${S.eye > 0 ? 'أكبر' : 'أصغر'} من الصحيح.`);
          const w = WATERS[S.cup];
          if (S.tried.has(S.cup)) return ui.status('قِست هذه الكأس من قبل؛ قِس كأساً أخرى.');
          const T = Math.round(S.T), opts = [...new Set([T, T + 2, T - 2])].sort(() => Math.random() - 0.5);
          pick.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${opts[j]} ℃`; b.onclick = () => {
            if (opts[j] !== T) return ui.status('انظر مرة أخرى إلى أي خط تدريج يقابل رأس عمود السائل (كل قسم صغير درجة واحدة). اقترب قليلاً، واجعل نظرك في مستوى رأس العمود.');
            pick.el.hidden = true; back();
            S.tried.add(S.cup);
            tb.add([w.name, T, 'قراءة صحيحة']);
            out.reveal('t');
            if (S.tried.size >= 3) G.goal.done('three');
            ui.status(`درجة حرارة ${w.name} <b>\u2066${T} °C\u2069</b>. ${S.tried.size < 3 ? 'قِس كأساً أخرى.' : ''}`);
          }; });
          pick.el.hidden = false; S.guard?.arm();
          if (innerWidth < 760) nearTh();
          ui.status('اجعل نظرك في مستوى رأس عمود السائل، واقرأ ميزان الحرارة (يمكنك النقر على «اقترب من ميزان الحرارة»):');
        } }]);
        const pick = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        pick.el.hidden = true;
        S.guard = guard(pick.el, () => `${S.cup}|${S.eye}|${placement()}`, () => { back(); ui.status('تغيّر موضع ميزان الحرارة أو اتجاه النظر عند القراءة، فأُلغي سؤال القراءة السابق.'); });     // 条件变了，待答的题作废
        // 凑近看液柱顶端：视线和液柱顶端相平（手机上画面小，答题时自动凑近）
        const nearTh = () => { const p = holder.position.clone().add(th.position); look([p.x, p.y + th.yOf(S.T), p.z], [0, 0, 1], 0.09, () => back()); };
        const near = buttons([{ text: 'اقترب من ميزان الحرارة', ghost: true, onClick: nearTh }]);
        ui.controls.append(note('اسحب ميزان الحرارة، وضعه في كأس ماء.'), out.el, eyeSel.el, rec.el, pick.el, near.el);
        ui.data.append(tb.el);
        G = { out, goal: goals(ui, [['three', 'قِس درجات حرارة الماء البارد والفاتر والساخن بشكل صحيح'], ['early', 'جرّب القراءة قبل أن تستقر'], ['eye', 'جرّب القراءة بالنظر من الأسفل أو من الأعلى']]) };
        this._G = G;
        ui.status('أصغر تدريجة درجة واحدة، ومجال القياس من \u2066−20 °C\u2069 إلى \u2066110 °C\u2069.');
      },
      update(dt) { S.guard?.check();
        const pl = placement();
        const env = pl === 'out' ? ROOM : pl === 'shallow' ? (WATERS[S.cup].T + ROOM) / 2 : pl === 'bottom' || pl === 'wall' ? WATERS[S.cup].T * 0.85 + ROOM * 0.15 : WATERS[S.cup].T;
        const prev = S.T;
        S.T += (env - S.T) * (1 - Math.exp(-dt * 0.9));
        S.stable = Math.abs(S.T - env) < 0.3;
        th.setTemp(S.T);
        layout();
        const G = this._G;
        if (G) { G.out.set('t', reading(), 1); G.out.set('st', S.stable ? 'استقرت' : Math.abs(S.T - prev) > 1e-3 ? (S.T < env ? 'ترتفع…' : 'تنخفض…') : '—'); }
      },
    };
  },
};
