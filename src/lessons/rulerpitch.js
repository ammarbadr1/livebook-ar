// 图2.2-2 钢尺振动：伸出桌边越短，振动越快（频率高）、音调越高；拨得越用力，振幅越大、响度越大。
// 悬臂梁基频 f ∝ 1/L²：伸出 20 cm 时约 20 Hz（很低），伸出 6 cm 时约 220 Hz。
import * as THREE from 'three';
import { slider, buttons, readout, goals, note, h, table } from './kit/ui.js';
import { Tone, drawScope, synthWave } from './kit/audio.js';
import { paint, inked } from '../live/ink.js';
import { woodBlock } from './kit/props.js';
import { draggable, clamp } from './kit/interact.js';

const K = 20 * 0.2 * 0.2;      // f = K / L²
const SEG = 40;

export default {
  id: 'rulerpitch',
  fig: 'الصف التاسع · التجربة 21',
  title: 'اهتزاز المسطرة الفولاذية: حدّة الصوت وشدّته',
  predict: {
    q: 'اضغط المسطرة الفولاذية بقوة على سطح الطاولة، واهزز طرفها البارز عن حافة الطاولة.<br>إذا قصّرت الجزء البارز ثم هززته بالقوة نفسها، فماذا يحدث للصوت؟',
    hint: 'الاهتزازات والأمواج · دراسة خصائص الصوت',
    options: ['يصبح أحدّ', 'يصبح أغلظ', 'يعلو الصوت وتبقى حدّته كما هي'],
    answer: 0,
  },
  conclusion: {
    quote: 'التواتر يحدد حدّة الصوت (ارتفاعه): كلما زاد التواتر كان الصوت أحدّ، وكلما قلّ كان أغلظ.',
    why: 'عدد الاهتزازات التي يُنجزها الجسم في ثانية واحدة يُسمّى <b>التواتر</b>، وواحدته الهرتز \u2066(Hz)\u2069. كلما قصُر الجزء البارز من المسطرة اهتزت أسرع، فيزداد التواتر ويصبح الصوت أحدّ. وكلما هززتها بقوة أكبر كبُرت <b>سعة</b> اهتزازها، فتزداد <b>شدة</b> الصوت. وإذا كان الجزء البارز طويلاً جداً اهتزت المسطرة ببطء شديد (أقل من \u206620 Hz\u2069) فلا تسمعها الأذن البشرية، وهذه <b>أمواج تحت صوتية</b>.',
    src: 'المنهاج: الصف التاسع · الاهتزازات والأمواج · التجربة 21 — نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag }) {
    const group = new THREE.Group();
    // 桌子一角
    const desk = woodBlock(0.24, 0.04, 0.14);
    desk.position.set(-0.12, 0.02, 0);
    group.add(desk);
    // 钢尺：一条细长的盒子，分段弯曲
    const W = 0.028, T = 0.0012, TOTAL = 0.3;
    const geo = new THREE.BoxGeometry(1, T, W, SEG, 1, 1);
    const base = geo.attributes.position.array.slice();
    const rulerMat = new THREE.MeshPhongMaterial({ color: 0xc8cfd8, specular: 0xffffff, shininess: 80 });
    const steel = new THREE.Mesh(geo, rulerMat);
    steel.castShadow = true;
    group.add(steel);
    const hand = inked(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.016, 0.05), paint(0xf3c9a5)));
    hand.position.set(-0.03, 0.04 + T + 0.008, 0);
    group.add(hand);
    const tL = tag('', 'pill'), tF = tag('', 'pill');

    const S = { L: 0.12, amp: 0, ampSet: 0.6, phase: 0, f: 0, rows: [], press: 0 };
    let tone = null, G = null;
    const freq = () => K / (S.L * S.L);

    const bend = () => {
      const pos = geo.attributes.position;
      // 整根尺从 x = −(TOTAL−L) 到 x = L；桌面以内的部分不动
      for (let i = 0; i < pos.count; i++) {
        const u = base[i * 3] + 0.5;                    // 0..1
        const x = -(TOTAL - S.L) + u * TOTAL;
        let y = 0;
        if (x > 0) {
          const s = x / S.L;
          // 悬臂梁第一振型（近似）
          y = S.amp * Math.sin(S.phase) * 0.03 * (1 - Math.cos((Math.PI * s) / 2)) * (S.L / 0.12);
        }
        pos.setXYZ(i, x, 0.04 + T / 2 + base[i * 3 + 1] + y, base[i * 3 + 2]);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
    };
    bend();

    const pluck = () => {
      tone ||= new Tone({ type: 'triangle', freq: freq(), gain: 0.3 });
      S.amp = S.ampSet;
      S.f = freq();
      const audible = S.f >= 20;
      tone.freq(Math.max(20, S.f));
      if (audible) tone.pluck(1.4, 0.05 + S.ampSet * 0.35);
      G?.after(audible);
    };

    // 尺的两个抓手：桌面上的那一段（左右拖改变伸出长度），伸出去的尖端（往下按住再松手 = 拨一下，按得越深越用力）
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.04), new THREE.MeshBasicMaterial({ visible: false }));
    const tipPick = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.05), new THREE.MeshBasicMaterial({ visible: false }));
    group.add(grip, tipPick);
    let x0 = null;
    const pointer = draggable(group, [
      { obj: grip, plane: 'xz', offset: 0.04, hint: 'اسحب يميناً ويساراً: لتغيير طول الجزء البارز', onStart: (p) => { x0 = p ? { x: p.x, L: S.L } : null; }, onDrag: (p) => { if (!x0) return; S.L = clamp(Math.round((x0.L + (p.x - x0.x)) * 200) / 200, 0.04, 0.22); S.amp = 0; G?.syncL?.(); bend(); } },
      { obj: tipPick, plane: 'xy', offset: 0, hint: 'اضغط للأسفل ثم أفلِت: لهزّ المسطرة (كلما ضغطت أعمق كانت الهزّة أقوى)', onStart: () => { S.amp = 0; S.press = 0; }, onDrag: (p) => { S.press = clamp((0.04 - p.y) / 0.03, 0, 1); S.phase = -Math.PI / 2; S.amp = S.press; bend(); }, onEnd: () => { if (S.press > 0.05) { S.ampSet = Math.max(0.1, S.press); G?.syncA?.(); pluck(); S.phase = -Math.PI / 2; } S.press = 0; } },
    ], { tip: tag('', 'pill') });

    return {
      group,
      pointer,
      size: { w: 0.46, d: 0.16, h: 0.1 },
      view: { elev: 26, azim: -30, lookY: 0.3, margin: 1.5 },
      mount(ui) {
        let last = null;
        const cmp = buttons([0, 1, 2].map(() => ({ text: '', ghost: true, onClick: () => {} })));
        cmp.el.hidden = true;
        const out = readout([{ key: 'f', label: 'تواتر الاهتزاز', unit: 'Hz', secret: 'استمع أولاً' }, { key: 'a', label: 'السعة' }]);
        const ls = slider('طول الجزء البارز', { min: 4, max: 22, step: 0.5, value: 12, fmt: (v) => `${v} سم`, onInput: (v) => { S.L = v / 100; S.amp = 0; bend(); } });
        const as = slider('قوة الهزّ', { min: 10, max: 100, value: 60, fmt: (v) => (v < 35 ? 'هزّ خفيف' : v > 75 ? 'هزّ قوي' : 'متوسط'), onInput: (v) => { S.ampSet = v / 100; } });
        const btn = buttons([{ text: '🎵 اهزز المسطرة', onClick: () => pluck() }]);
        const scope = h('canvas', { width: 680, height: 200, style: 'width:100%;height:100px;border-radius:9px;display:block;margin-bottom:10px' });
        const tb = table(['الطول البارز/سم', 'سرعة الاهتزاز', 'حدّة الصوت (كما تسمعها)', 'السعة', 'شدة الصوت (كما تسمعها)']);
        ui.controls.append(cmp.el, note('يمكنك العمل باليد مباشرة: <b>اسحب الجزء الموجود على الطاولة يميناً ويساراً</b> لتغيير الطول البارز؛ و<b>اضغط الطرف البارز للأسفل ثم أفلِته</b> لتهزّ المسطرة.'), ls.el, as.el, btn.el, out.el, h('div', { class: 'ctl-label' }, 'شكل موجة الصوت (راسم الاهتزاز)'), scope, note('شغّل الصوت في جهازك.'));
        ui.data.append(tb.el);
        G = {
          out, scope, syncL: () => ls.set(S.L * 100), syncA: () => as.set(Math.round(S.ampSet * 100)),
          goal: goals(ui, [['pitch', 'هزّ المسطرة بأطوال بارزة مختلفة وقارن حدّة الصوت'], ['loud', 'أبقِ الطول البارز ثابتاً، وهزّها بقوى مختلفة وقارن شدة الصوت'], ['infra', 'اجعل الجزء البارز طويلاً جداً، وانظر هل ما زلت تسمع الصوت']]),
          after: (audible) => {
            const f = S.f, lvl = S.ampSet, L = Math.round(S.L * 100);
            const prev = last; last = { f, lvl, L, audible };
            if (!audible) { tb.add([L.toFixed(0), 'بطيء جداً (ترى الاهتزاز بعينك)', 'لا يُسمع', lvl > 0.6 ? 'كبيرة' : 'صغيرة', '—']); G.goal.done('infra'); ui.status('المسطرة تهتز، لكنك <b>لا تسمع</b> صوتاً: اهتزازها بطيء جداً (أقل من 20 اهتزازة في الثانية)، وهذه أمواج تحت صوتية.'); return; }
            if (!prev || !prev.audible) { tb.add([L.toFixed(0), '', '(المرة الأولى، مرجع للمقارنة)', lvl > 0.6 ? 'كبيرة' : lvl < 0.35 ? 'صغيرة' : 'متوسطة', '']); ui.status('تذكّر هذا الصوت. الآن <b>غيّر الطول البارز</b> (أو غيّر قوة الهزّ فقط) واهزز المسطرة مرة أخرى وقارن.'); return; }
            const sameL = prev.L === L, sameA = Math.abs(prev.lvl - lvl) < 0.12;
            if (!sameL && !sameA) return ui.status('تغيّر الطول وقوة الهزّ معاً، فلا يمكن معرفة أيّهما سبّب التغيير. <b>غيّر متغيراً واحداً فقط في كل مرة</b> (ضبط المتغيرات).');
            if (sameL && sameA) return ui.status('مثل المرة السابقة تماماً: جرّب تغيير الطول البارز أو قوة الهزّ.');
            const ask = sameA ? { q: 'مقارنةً بالمرة السابقة، <b>حدّة الصوت</b> هذه المرة…', opts: ['أحدّ', 'أغلظ', 'تقريباً كما هي'], right: f > prev.f * 1.08 ? 0 : f < prev.f / 1.08 ? 1 : 2 } : { q: 'مقارنةً بالمرة السابقة، <b>شدة الصوت</b> هذه المرة…', opts: ['أكبر', 'أصغر', 'تقريباً كما هي'], right: lvl > prev.lvl ? 0 : 1 };
            cmp.btns.forEach((bt, j) => { bt.textContent = ask.opts[j]; bt.onclick = () => {
              if (j !== ask.right) return ui.status('استمع مرة أخرى (انقر «اهزز المسطرة»). لاحظ: هل تهتز المسطرة بسرعة أم ببطء؟ وهل سعتها كبيرة أم صغيرة؟');
              cmp.el.hidden = true;
              const word = ask.opts[j];
              if (sameA) { tb.add([L.toFixed(0), f > prev.f ? 'أسرع' : 'أبطأ', word, 'كما سبق', 'كما سبق']); G.goal.done('pitch'); ui.status(`صار الجزء البارز ${L < prev.L ? 'أقصر' : 'أطول'}، فأصبح الاهتزاز ${f > prev.f ? 'أسرع' : 'أبطأ'}، وحدّة الصوت: ${word}.`); }
              else { tb.add([L.toFixed(0), 'كما سبق', 'كما سبق', lvl > prev.lvl ? 'أكبر' : 'أصغر', word]); G.goal.done('loud'); ui.status(`هززتها ${lvl > prev.lvl ? 'بقوة أكبر' : 'بقوة أقل'}، فصارت السعة ${lvl > prev.lvl ? 'أكبر' : 'أصغر'}، وشدة الصوت: ${word}؛ أما حدّته فلم تتغير.`); }
            }; });
            cmp.el.hidden = false;
            ui.status(ask.q);
          },
        };
        this._G = G;
        ui.status('اضغط المسطرة على حافة الطاولة، و<b>اضغط طرفها البارز للأسفل ثم أفلِته</b> (أو انقر «اهزز المسطرة»). واستمع.');
      },
      update(dt) {
        const f = freq();
        // 屏幕上的振动放慢显示（真实频率太快看不清），但快慢的对比保留
        const shown = Math.min(14, f * 0.12 + 1);
        if (!S.press) S.phase += dt * shown * Math.PI * 2;
        if (!S.press) S.amp *= Math.exp(-dt * 2.2);
        bend();
        grip.position.set(-0.06, 0.042, 0); tipPick.position.set(S.L - 0.01, 0.04, 0);
        tL.loc(group, S.L / 2, 0.06, 0.02).text(`بارز ${(S.L * 100).toFixed(1)} سم`);
        tF.loc(group, 0, -9, 0);
        const G = this._G;
        if (!G) return;
        G.out.set('f', f, 0);
        G.out.set('a', S.amp > 0.05 ? (S.amp > 0.5 ? 'كبيرة' : S.amp > 0.2 ? 'متوسطة' : 'صغيرة') : '—');
        // 示波器：用合成波形显示（周期数 ∝ 频率，高度 ∝ 振幅）
        const cycles = Math.max(0.6, f / 30);
        drawScope(G.scope, synthWave(1024, (x) => S.amp * Math.sin(x * cycles * Math.PI * 2)), { gain: 1.2, label: f < 20 ? 'أقل من \u206620 Hz\u2069: لا يُسمع' : '' });
      },
      dispose() { tone?.stop(); },
    };
  },
};
