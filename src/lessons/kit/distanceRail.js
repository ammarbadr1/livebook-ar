// 大数的尺子（英语 Unit 6 阅读用）：对数刻度，从一千千米到一百万亿千米。
// 上面是英文的数词（thousand、million、billion、trillion，每 1000 倍换一个），下面是中文的单位（万、亿、万亿，每 10000 倍换一个），
// 两排刻度对不齐的地方，就是 billion 常被当成“亿”的地方。拖着上面的小牌子走，onDrag(千米)；松手 onDrop(千米)。
const EN = [[1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']];
const ZH = [[1e12, '万亿'], [1e8, '亿'], [1e4, '万']];
const sig = (x) => (x >= 10 ? Math.round(x) : Math.round(x * 10) / 10).toLocaleString('en-US');
export const enNum = (km) => { for (const [v, w] of EN) if (km >= v) return `${sig(km / v)} ${w}`; return sig(km); };
export const zhNum = (km) => { for (const [v, w] of ZH) if (km >= v) return `${sig(km / v)} ${w}`; return sig(km); };

export const RAIL_CSS = `
.dr{position:absolute;left:50%;bottom:clamp(250px,31vh,300px);transform:translateX(-50%);width:min(980px,80vw);z-index:5;user-select:none;-webkit-user-select:none;touch-action:none;transition:opacity .4s}
.dr-track{position:relative;height:64px;cursor:pointer}
.dr-line{position:absolute;left:0;right:0;top:32px;height:2px;background:linear-gradient(90deg,rgba(255,255,255,.15),rgba(255,213,154,.55),rgba(255,255,255,.15))}
.dr-t{position:absolute;top:26px;width:1px;height:14px;background:rgba(255,255,255,.35)}
.dr-t.big{top:20px;height:26px;background:rgba(255,213,154,.8)}
.dr-en{position:absolute;top:0;transform:translateX(-50%);font:600 13px Georgia,serif;color:#ffd59a;white-space:nowrap}
.dr-zh{position:absolute;top:48px;transform:translateX(-50%);font:600 13px "PingFang SC",sans-serif;color:#9fc4ff;white-space:nowrap}
.dr-zt{position:absolute;top:34px;width:1px;height:12px;background:rgba(159,196,255,.7)}
.dr-tok{position:absolute;top:32px;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px;cursor:grab;pointer-events:auto}
.dr-tok i{width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#fff 0 30%,#ffd28a 45%,rgba(255,210,138,0) 72%);box-shadow:0 0 18px rgba(255,210,138,.8)}
.dr-tok b{position:absolute;bottom:22px;font:600 15px Georgia,serif;color:#fff;white-space:nowrap;text-shadow:0 1px 8px rgba(0,0,0,.9)}
.dr-tok span{position:absolute;top:22px;font:600 13px "PingFang SC",sans-serif;color:#fff;white-space:nowrap;background:rgba(8,10,16,.7);padding:3px 8px;border-radius:10px;border:1px solid rgba(255,255,255,.18)}
.dr-tok.drag{cursor:grabbing}
.dr-end{position:absolute;top:22px;font:500 12px "PingFang SC",sans-serif;color:rgba(255,255,255,.55)}
`;

export function distanceRail(root, { label = '', from = 1e3, to = 1e14, start = 1e3, onDrag, onDrop } = {}) {
  const L0 = Math.log10(from), L1 = Math.log10(to);
  const x = (km) => ((Math.log10(km) - L0) / (L1 - L0)) * 100;
  const el = document.createElement('div'); el.className = 'dr';
  let html = '<div class="dr-track"><div class="dr-line"></div>';
  for (let e = Math.ceil(L0); e <= L1; e++) html += `<div class="dr-t${e % 3 === 0 ? ' big' : ''}" style="left:${x(10 ** e)}%"></div>`;
  for (const [v, w] of EN) if (v >= from && v <= to) html += `<div class="dr-en" style="left:${x(v)}%">1 ${w}</div>`;
  for (const [v, w] of ZH) if (v >= from && v <= to) html += `<div class="dr-zt" style="left:${x(v)}%"></div><div class="dr-zh" style="left:${x(v)}%">1 ${w}</div>`;
  html += `<div class="dr-end" style="left:-46px">Earth</div><div class="dr-tok"><i></i><b>${label}</b><span></span></div></div>`;
  el.innerHTML = html; root.append(el);
  const track = el.querySelector('.dr-track'), tok = el.querySelector('.dr-tok'), val = tok.querySelector('span');
  let km = start, drag = false, done = false;
  const set = (k) => { km = Math.min(to, Math.max(from, k)); tok.style.left = `${x(km)}%`; val.textContent = `${enNum(km)} km = ${zhNum(km)} 千米`; };
  const kmAt = (cx) => { const r = track.getBoundingClientRect(); const f = Math.min(1, Math.max(0, (cx - r.left) / r.width)); return 10 ** (L0 + f * (L1 - L0)); };
  const down = (e) => { if (done) return; drag = true; tok.classList.add('drag'); track.setPointerCapture?.(e.pointerId); set(kmAt(e.clientX)); onDrag?.(km); e.preventDefault(); };
  const move = (e) => { if (!drag) return; set(kmAt(e.clientX)); onDrag?.(km); };
  const up = () => { if (!drag) return; drag = false; tok.classList.remove('drag'); onDrop?.(km); };
  track.addEventListener('pointerdown', down); track.addEventListener('pointermove', move); track.addEventListener('pointerup', up); track.addEventListener('pointercancel', up);
  set(start);
  return { el, set, get km() { return km; }, lock() { done = true; el.style.opacity = '0.55'; }, remove() { el.remove(); } };
}
