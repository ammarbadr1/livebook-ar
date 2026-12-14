// 图8.3-4 探究滑动摩擦力。用弹簧测力计水平拉木块，使它在长木板上匀速滑动，读出滑动摩擦力；
// 在木块上放钩码改变压力；换表面粗糙的长木板保持压力不变。
// 课本问“实验中遇到了什么困难，能否优化方案”：手拉很难做到匀速——改成测力计固定、拉动木板，木块相对桌面静止，示数就稳定了。
// 物理：木块受弹簧拉力 F = k·伸长 和摩擦力；静摩擦最大 1.2μN，滑动摩擦 μN（μ 光滑木板 0.3、粗糙木板 0.5）。
import * as THREE from 'three';
import { seg, buttons, goals, note, table, readout, guard } from './kit/ui.js';
import { draggable, clamp } from './kit/interact.js';
import { woodBlock, hookWeight } from './kit/props.js';
import { forceMeter, FM } from './kit/forcemeter.js';
import { paint, inked } from '../live/ink.js';

const GB = 2, GW = 1;                        // 木块重 2 N，每个钩码 1 N
const BOARDS = [{ label: 'لوح خشبي أملس', mu: 0.3 }, { label: 'لوح خشبي خشن السطح', mu: 0.5 }];
const BY = 0.012, BW = 0.09, BL = 0.46;      // 木板厚度、木块长、木板长
const K = 1 / FM.PER_N, HOOK = FM.L + 0.03;  // 弹簧劲度、圆环到挂钩末端的距离
const Z = 0;

export default {
  id: 'friction',
  fig: '',
  title: 'استقصاء قوة الاحتكاك الانزلاقي',
  stampText: 'استقصاء',
  predict: {
    q: 'نشدّ قطعة خشبية أفقياً بمقياس القوة النابضي فتنزلق بانتظام.<br>إذا وضعنا ثقلاً آخر فوق القطعة (فتزداد قوة الضغط)، فإن قوة الاحتكاك الانزلاقي…',
    hint: 'الحركة والقوى · العوامل المؤثرة في قوة الاحتكاك',
    options: ['تزداد', 'تنقص', 'لا تتغير'],
    answer: 0,
  },
  conclusion: {
    page: 33, rect: [62, 556, 362, 664],          // 课本第 29 页
    quote: 'تتعلق شدة قوة الاحتكاك الانزلاقي بقوة الضغط على سطح التماس؛ فكلما ازدادت قوة الضغط ازدادت قوة الاحتكاك الانزلاقي؛ وتتعلق أيضاً بدرجة خشونة سطح التماس؛ فكلما كان السطح أخشن ازدادت قوة الاحتكاك الانزلاقي. وتتعلق كذلك بمادة سطحي التماس.',
    why: 'عندما تنزلق القطعة الخشبية بانتظام، تكون قوة الشد وقوة الاحتكاك الانزلاقي المؤثرتان فيها أفقياً قوتين متوازنتين، لذا تساوي قراءة المقياس قوة الاحتكاك الانزلاقي. وإذا لم يكن الشد منتظماً فإن قوة الشد لا تساوي قوة الاحتكاك، فتتذبذب القراءة؛ وتكون القراءة أكبر ما يمكن لحظة بدء الحركة (وهي أكبر قوة احتكاك سكوني). وإذا ثبّتنا المقياس وسحبنا اللوح من تحت القطعة، تبقى القطعة ساكنة بالنسبة إلى الطاولة، ومهما كانت سرعة سحب اللوح تساوي القراءة قوة الاحتكاك الانزلاقي، فتستقر القراءة.',
    src: 'نموذج مُعرَّب عن مشروع Livebook',
  },

  create({ tag }) {
    const group = new THREE.Group();
    const boardMats = [paint(0xe7d2a8), new THREE.MeshLambertMaterial({ map: roughTex() })];
    const board = inked(new THREE.Mesh(new THREE.BoxGeometry(BL, BY, 0.07), [paint(0xd9bf8f), paint(0xd9bf8f), boardMats[0], paint(0xd9bf8f), paint(0xd9bf8f), paint(0xd9bf8f)]), { width: 1.3 });
    group.add(board);
    const block = new THREE.Group();
    const bb = woodBlock(BW, 0.045, 0.055);
    bb.position.y = 0.0225;
    const eye = new THREE.Mesh(new THREE.TorusGeometry(0.005, 0.0012, 6, 12), paint(0x8f99a8));
    eye.rotation.y = Math.PI / 2; eye.position.set(BW / 2 + 0.004, 0.02, 0);
    block.add(bb, eye);
    const ws = [0, 1].map((k) => { const w = hookWeight({ r: 0.013, h: 0.022 }); w.position.set((k - 0.5) * 0.034, 0.045 + w.height, 0); block.add(w); return w; });
    group.add(block);
    const sc = forceMeter();
    sc.rotation.z = -Math.PI / 2;
    group.add(sc);
    const post = inked(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.06, 0.02), paint(0x8f99a8)), { width: 1.1 });
    group.add(post);
    const hTag = tag('', 'pill');

    const S = { surf: 0, nW: 0, mode: 'hand', xb: -0.16, vb: 0, xr: 0, bx: 0, bv: 0, F: 0, steady: 0, sample: null, rows: [], drag: false };
    const mu = () => BOARDS[S.surf].mu, N = () => GB + GW * S.nW, fk = () => mu() * N(), fs = () => 1.2 * mu() * N();
    let W = null, cur = null, cancelReading = () => {}, ask = () => {};
    const reset = () => { S.xb = -0.16; S.vb = 0; S.bx = 0; S.bv = 0; S.xr = S.xb + BW / 2 + HOOK + 0.004; S.F = 0; S.steady = 0; S.sample = null; cur = null; cancelReading(); };
    reset();

    const pick = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
    pick.userData.pick = true;
    group.add(pick);
    const pointer = draggable(group, [
      { obj: pick, plane: 'xy', offset: Z, onStart: () => (S.drag = true), onEnd: () => (S.drag = false), onDrag: (p) => { if (S.mode === 'hand') S.xr = clamp(p.x, S.xb + BW / 2 + HOOK - 0.01, 0.36); } },
      { obj: board, plane: 'xy', offset: Z, keepOffset: true, onStart: () => (S.drag = true), onEnd: () => (S.drag = false), onDrag: (p) => { if (S.mode === 'board') { const nx = clamp(p.x, -0.12, 0.02); S.bv = (nx - S.bx) / 0.016; S.bx = nx; } } },
    ]);

    const layout = () => {
      board.position.set(S.bx, BY / 2, Z);
      board.material[2] = boardMats[S.surf];
      block.position.set(S.xb, BY, Z);
      ws.forEach((w, i) => (w.visible = i < S.nW));
      const ext = S.F * FM.PER_N;
      sc.set(cur?.f ?? S.F);
      sc.position.set(S.xb + BW / 2 + 0.004 + HOOK + ext - 0.0, BY + 0.02, Z + 0.0);
      post.position.set(sc.position.x + 0.012, 0.03, Z);
      post.visible = S.mode === 'board';
      pick.position.set(sc.position.x, BY + 0.02, Z);
      hTag.loc(group, S.mode === 'hand' ? sc.position.x + 0.02 : S.bx - BL / 2 + 0.03, 0.06, Z).text(S.mode === 'hand' ? 'اسحب الحلقة' : 'اسحب اللوح');
    };

    return {
      group,
      size: { w: 0.52, d: 0.12, h: 0.1 },
      view: { elev: 24, azim: 0, lookY: 0.3, margin: 1.05 },
      pointer,
      mount(ui) {
        const out = readout([{ key: 'f', label: 'قراءة المقياس', unit: 'N', secret: true }, { key: 'p', label: 'قوة الضغط', unit: 'N' }, { key: 's', label: 'قطعة خشبية', span: true }]);
        const surf = seg('لوح خشبي طويل', BOARDS.map((b) => b.label), (_, k) => { S.surf = k; reset(); });
        const wt = seg('الأثقال على القطعة', ['بلا أثقال', 'ثقل واحد', 'ثقلان'], (_, k) => { S.nW = k; reset(); });
        const mode = seg('طريقة الشد', ['نشد المقياس باليد فيسحب القطعة', 'تحسين: نثبّت المقياس ونسحب اللوح'], (_, k) => { S.mode = k ? 'board' : 'hand'; reset(); if (k) S.xr = 0; W.status(k ? 'حلقة المقياس مثبتة بالحامل على اليمين. <b>اضغط على اللوح واسحبه نحو اليسار</b>؛ بسرعة أو ببطء كما تشاء، وراقب قراءة المقياس.' : '<b>اضغط على حلقة المقياس واسحبها نحو اليمين</b>، وحاول أن تجعل القطعة تنزلق بانتظام.'); });
        const choices = buttons([0, 1, 2].map((j) => ({ text: '', ghost: true, onClick: () => answer(j) })));
        choices.el.hidden = true;
        cancelReading = () => { choices.el.hidden = true; };
        S.guard = guard(choices.el, () => `${S.surf}|${S.nW}|${S.mode}`, () => { cur = null; ui.status('تغيّرت الشروط (اللوح أو الأثقال أو طريقة الشد)، فأُلغي سؤال القراءة السابق.'); });     // 条件变了，待答的题作废
        const tb = table(['الرقم', 'سطح التماس', 'قوة الضغط \u2066N/N\u2069', 'قوة الاحتكاك الانزلاقي \u2066f/N\u2069']);

        ask = () => {
          if (!S.sample) return ui.status(S.mode === 'hand' ? 'القراءة غير مستقرة بعد: لا تساوي قوة الشد قوة الاحتكاك الانزلاقي إلا عندما تنزلق القطعة <b>بانتظام</b>. اسحب أبطأ وبثبات أكثر.' : 'اسحب اللوح أولاً، لتنزلق القطعة واللوح أحدهما بالنسبة إلى الآخر.');
          if (S.rows.some((r) => r.surf === S.surf && r.n === S.nW)) return ui.status('سجّلت هذه الحالة من قبل؛ غيّر قوة الضغط أو اللوح.');
          const f = S.sample.f;
          const opts = [...new Set([f, +(f + 0.2).toFixed(1), +(f - 0.2).toFixed(1)])].filter((x) => x > 0).sort(() => Math.random() - 0.5);
          cur = { f, opts, surf: S.surf, n: S.nW };
          choices.btns.forEach((b, j) => { b.hidden = j >= opts.length; b.textContent = `${opts[j]?.toFixed(1)} N`; });
          choices.el.hidden = false; S.guard?.arm();
          ui.status('احتُفظ بقراءة الانزلاق المستقر الأخيرة، والمؤشر يبيّن القيمة المقيسة. كم قراءة المقياس؟');
        };
        const answer = (j) => {
          if (!cur) return;
          if (cur.opts[j] !== cur.f) return ui.status('انظر إلى المؤشر مرة أخرى (كل قسم صغير \u20660.2 N\u2069، ويمكن التقدير حتى \u20660.1 N\u2069).');
          choices.el.hidden = true;
          out.reveal('f');
          S.rows.push({ surf: cur.surf, n: cur.n, f: cur.f });
          tb.add([String(S.rows.length), BOARDS[cur.surf].label.replace('لوح خشبي ', ''), (GB + GW * cur.n).toFixed(1), cur.f.toFixed(1)]);
          const smooth = S.rows.filter((r) => r.surf === 0).map((r) => r.n), rough = S.rows.filter((r) => r.surf === 1).map((r) => r.n);
          if (new Set(smooth).size >= 2) W.goal.done('press');
          if (rough.some((n) => smooth.includes(n))) W.goal.done('rough');
          ui.status(`سُجّل: قوة الضغط \u2066${(GB + GW * cur.n).toFixed(1)} N\u2069، وقوة الاحتكاك الانزلاقي \u2066${cur.f.toFixed(1)} N\u2069. ${new Set(smooth).size < 2 ? 'ضع أثقالاً على القطعة لتغيّر قوة الضغط، وقِس مرة أخرى.' : !rough.some((n) => smooth.includes(n)) ? 'استبدل اللوح الخشن السطح، وحافظ على قوة الضغط نفسها، وقِس.' : ''}`);
          cur = null;
        };
        ui.controls.append(surf.el, wt.el, mode.el, buttons([{ text: 'اقرأ وسجّل…', onClick: () => ask() }, { text: 'أعِد القطعة إلى الطرف الأيسر', ghost: true, onClick: reset }]).el, choices.el, out.el, note('ثقل القطعة \u20662 N\u2069، وثقل كل ثقل \u20661 N\u2069.'));
        ui.data.append(tb.el);
        W = { out, status: (m) => ui.status(m), goal: goals(ui, [['press', 'على اللوح الأملس، قِس مرة عند كل من قوتي ضغط مختلفتين'], ['rough', 'استبدل اللوح الخشن السطح، وقِس بقوة الضغط نفسها'], ['improve', 'جرّب الطريقة المحسّنة: ثبّت المقياس واسحب اللوح']]) };
        ui.status('<b>اضغط على حلقة المقياس واسحبها نحو اليمين</b>، لتنزلق القطعة على اللوح الطويل بانتظام.');
      },
      update(dt) { S.guard?.check();
        const h = Math.min(dt, 1 / 30);
        const m = N() / 9.8;
        if (S.mode === 'hand') {
          // 手拉圆环：F = k·(圆环位置 − 不受力时的位置)
          S.F = Math.max(0, (S.xr - (S.xb + BW / 2 + 0.004 + HOOK)) * K);
          if (S.vb === 0 && S.F <= fs()) { /* 拉不动 */ }
          else { S.vb = Math.max(0, S.vb + ((S.F - fk()) / m - S.vb * 5) * h); S.xb += S.vb * h; if (S.vb < 0.002 && S.F < fk()) S.vb = 0; }
          if (S.xb > 0.06) { S.xb = 0.06; S.vb = 0; }
          const moving = S.vb > 0.004;
          S.steady = moving && Math.abs(S.F - fk()) < 0.08 ? S.steady + dt : Math.max(0, S.steady - dt * 3);
          W?.out.set('s', S.xb >= 0.06 ? 'وصلت إلى الطرف الأيمن من اللوح؛ أعِدها إلى اليسار واسحب مجدداً' : moving ? (S.steady > 0.5 ? 'تنزلق بانتظام' : 'تنزلق (لم تنتظم بعد)') : S.F > 0.02 ? 'لم تتحرك (احتكاك سكوني)' : 'ساكنة');
        } else {
          // 拉木板：测力计右端固定；木块受弹簧拉力（向右）和木板给的摩擦力（木板向左动时向左）
          S.bv *= S.drag ? 1 : 0.8;          // 松手后木板很快停下
          // 木板滑动时，木块相对木板滑动，受滑动摩擦力；弹簧被拉伸到 F = f滑 就平衡，木块相对桌面静止。
          // 木板停下时，静摩擦力撑住弹簧（不超过最大静摩擦）。弹簧很硬，木块的位移只有几毫米。
          const xr0 = 0.2;
          const target = Math.abs(S.bv) > 0.004 ? fk() : Math.min(S.F, fs());
          S.F += (target - S.F) * Math.min(1, h * 8);
          S.xb = xr0 - BW / 2 - 0.004 - HOOK - S.F / K;
          const sliding = Math.abs(S.bv) > 0.004;
          S.steady = sliding && Math.abs(S.F - fk()) < 0.08 ? S.steady + dt : Math.max(0, S.steady - dt * 3);
          if (S.steady >= 0.5) W?.goal.done('improve');
          W?.out.set('s', sliding ? 'اللوح يتحرك، والقطعة ساكنة بالنسبة إلى الطاولة' : 'ساكنة');
        }
        if (S.steady >= 0.5 && !S.sample) { S.sample = {f: Math.round(fk() * 10) / 10}; W?.status('التُقطت قراءة الانزلاق المستقر؛ بعد إفلات الفأرة انقر <b>اقرأ وسجّل…</b>.'); }
        layout();
        if (cur) W?.out.set('s', 'عرض قراءة الانزلاق المستقر الأخيرة');
        W?.out.set('f', cur?.f ?? S.F, 1); W?.out.set('p', N(), 1);
      },
      debug: { S },
    };
  },
};

function roughTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#d9bf8f'; g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${90 + Math.random() * 60},${70 + Math.random() * 40},40,${0.25 + Math.random() * 0.4})`; g.fillRect(Math.random() * 512, Math.random() * 128, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
