// 英语活页的舞台（只给英语用；别的科目不引用它）。
// 英语的范式：每一页是课本里一个“睡着的”场景——铅笔线稿，安安静静；英语先到（一句录音、一句原文），
// 全班先判断，听懂了，这一块才活过来（线稿变成会动的彩色画面）；没听懂就还睡着，再听一遍（慢放）。
// 舞台占满整个屏幕（英语的画面按英语的需要来，不压在书页上）；左边的纸面板收起来，课本只做入口和“对照课本”。
// 用法：const st = englishStage(ui, { crumb, title, qAt }); st.sleep(sketchUrl); st.reveal(colorUrl, { x, y, via }); ...
// 画面切换都先隐藏再换图（不闪）：彩色先淡出，线稿换图用交叉淡化，彩色从一点长出来。

const CSS = `
.es-root{position:fixed;inset:0;z-index:60;background:#efe7d6;color:#2b2620;font-family:"PingFang SC","Hiragino Sans GB",sans-serif;overflow:hidden;user-select:none}
.es-scene{position:absolute;inset:0;overflow:hidden;background:#efe7d6}
.es-scene img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.es-sketch{filter:contrast(1.05)}
.es-color{opacity:0;--x:50%;--y:50%;--r:-14%;-webkit-mask-image:radial-gradient(circle at var(--x) var(--y),#000 var(--r),transparent calc(var(--r) + 14%));mask-image:radial-gradient(circle at var(--x) var(--y),#000 var(--r),transparent calc(var(--r) + 14%));transform-origin:var(--x) var(--y)}
.es-color.alive{animation:es-kb 22s ease-in-out infinite alternate}
@keyframes es-kb{from{transform:scale(1)}to{transform:scale(1.06)}}
.es-canvas{position:absolute;inset:0;width:100%;height:100%}
.es-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:14px;padding:14px 22px;background:linear-gradient(rgba(20,18,16,.38),rgba(20,18,16,0));color:#fff;z-index:3}
.es-crumb{font-size:13px;opacity:.85;letter-spacing:.02em}
.es-title{font:600 17px/1.2 Georgia,"Songti SC",serif}
.es-back{margin-left:auto;font:600 14px "PingFang SC",sans-serif;color:#fff;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:20px;padding:7px 14px;cursor:pointer}
.es-root.paper .es-top{background:linear-gradient(rgba(243,236,224,.9),rgba(243,236,224,0));color:#3b332b}
.es-root.paper .es-back{color:#3b332b;background:rgba(255,255,255,.55);border-color:rgba(59,51,43,.28)}
.es-root.paper .es-dots i{background:rgba(59,51,43,.16);box-shadow:none}
.es-root.paper .es-dots i.done{background:rgba(59,51,43,.5)}
.es-root.paper .es-dots i.on{background:#d8892c}
.es-q{position:absolute;left:50%;top:64px;transform:translateX(-50%);max-width:min(1040px,86vw);background:rgba(255,251,242,.93);border-radius:14px;padding:14px 22px;box-shadow:0 8px 30px rgba(0,0,0,.14);text-align:center;z-index:3}
.es-q.left{left:40px;top:84px;transform:none;text-align:left;max-width:min(520px,38vw)}
.es-q .en{font:600 clamp(20px,2.1vw,34px)/1.3 Georgia,"Times New Roman",serif;color:#2b2620}
.es-q .zh{font:500 clamp(13px,1.1vw,17px)/1.5 "PingFang SC",sans-serif;color:#7a6f63;margin-top:4px}
.es-q[hidden],.es-sub[hidden],.es-opts[hidden],.es-card[hidden]{display:none}
.es-sub{position:absolute;left:0;right:0;bottom:0;padding:26px 40px 92px;background:linear-gradient(rgba(16,14,12,0),rgba(16,14,12,.72) 38%);color:#fff;z-index:3}
.es-sub .en{font:500 clamp(20px,2vw,36px)/1.35 Georgia,"Times New Roman",serif;text-shadow:0 1px 6px rgba(0,0,0,.4)}
.es-sub .en .k{color:#ffb35a}
.es-sub .zh{font:500 clamp(13px,1.05vw,17px)/1.5 "PingFang SC",sans-serif;opacity:.85;margin-top:4px}
.es-opts{position:absolute;left:50%;bottom:110px;transform:translateX(-50%);display:flex;gap:14px;z-index:4;width:min(1180px,92vw);justify-content:center}
.es-opt{flex:1;max-width:380px;display:flex;gap:12px;align-items:flex-start;background:rgba(255,251,242,.95);border:2px solid transparent;border-radius:14px;padding:14px 16px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.14);transition:transform .15s,border-color .2s,opacity .3s}
.es-opt:hover{transform:translateY(-2px);border-color:#e8a24a}
.es-opt b{flex:none;width:34px;height:34px;border-radius:50%;background:#2b2620;color:#fff;display:grid;place-items:center;font:700 18px Georgia,serif}
.es-opt span{font:500 clamp(16px,1.35vw,22px)/1.35 Georgia,"Times New Roman",serif;color:#2b2620}
.es-opt.wrong{opacity:.42;animation:es-shake .4s}
.es-opt.right{border-color:#e8902e;box-shadow:0 0 0 4px rgba(232,144,46,.25),0 6px 20px rgba(0,0,0,.14)}
@keyframes es-shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.es-ctl{position:absolute;right:22px;bottom:22px;display:flex;gap:10px;z-index:5}
.es-ctl button{min-width:52px;height:52px;padding:0 16px;border-radius:26px;border:1px solid rgba(255,255,255,.5);background:rgba(30,26,22,.55);color:#fff;font:600 13px "PingFang SC",sans-serif;cursor:pointer;backdrop-filter:blur(6px)}
.es-ctl button.main{padding:0 20px;background:#d8892c;border-color:#d8892c;font-size:15px}
.es-ctl button:disabled{opacity:.35;cursor:default}
.es-ctl button[hidden]{display:none}
.es-dots{position:absolute;left:22px;bottom:26px;display:flex;gap:8px;z-index:5}
.es-dots i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.45);box-shadow:0 0 0 1px rgba(0,0,0,.15)}
.es-dots i.on{background:#ffb35a}
.es-dots i.done{background:#fff}
.es-tip{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(30,26,22,.78);color:#fff;font:500 16px/1.5 "PingFang SC",sans-serif;padding:10px 18px;border-radius:10px;z-index:6;opacity:0;transition:opacity .3s;pointer-events:none;max-width:70vw;text-align:center}
.es-tip.show{opacity:1}
.es-card{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:min(980px,88vw);max-height:76vh;overflow:auto;background:rgba(255,251,242,.97);border-radius:18px;padding:26px 30px;box-shadow:0 16px 50px rgba(0,0,0,.22);z-index:6}
.es-hot{position:absolute;transform:translate(-50%,-50%);border-radius:50%;border:2px dashed rgba(232,144,46,.0);cursor:pointer;z-index:2}
.es-hot:hover{border-color:rgba(232,144,46,.8);background:rgba(255,190,110,.12)}
.es-label{position:absolute;transform:translate(-50%,-100%);font:600 clamp(16px,1.5vw,26px) Georgia,serif;color:#fff;background:rgba(30,26,22,.62);padding:4px 12px;border-radius:8px;z-index:3;white-space:nowrap;animation:es-pop .4s ease-out}
@keyframes es-pop{from{opacity:0;transform:translate(-50%,-80%)}to{opacity:1;transform:translate(-50%,-100%)}}
`;

let audioEl = null;
/** 放一段录音（同一时间只放一段）。返回 Audio，结束时 onended。 */
export function playClip(url) {
  try { audioEl?.pause(); } catch (e) { /* ignore */ }
  audioEl = new Audio(url);
  audioEl.play().catch(() => {});
  return audioEl;
}
export function stopClip() { try { audioEl?.pause(); } catch (e) { /* ignore */ } }

const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

export function englishStage(ui, { crumb = '', title = '', qAt = 'center' } = {}) {
  const style = h('style'); style.textContent = CSS; document.head.appendChild(style);
  const root = h('div', 'es-root paper');
  const scene = h('div', 'es-scene');
  const sketch = h('img', 'es-sketch'); const sketch2 = h('img', 'es-sketch'); const color = h('img', 'es-color');
  sketch2.style.opacity = '0';
  scene.append(sketch, sketch2, color);
  const top = h('div', 'es-top'); const back = h('button', 'es-back', '返回课本');
  top.append(h('div', '', `<div class="es-crumb">${crumb}</div><div class="es-title">${title}</div>`), back);
  const q = h('div', qAt === 'left' ? 'es-q left' : 'es-q'); q.hidden = true;
  const sub = h('div', 'es-sub'); sub.hidden = true;
  const opts = h('div', 'es-opts'); opts.hidden = true;
  const ctl = h('div', 'es-ctl');
  const dots = h('div', 'es-dots');
  const tip = h('div', 'es-tip');
  const card = h('div', 'es-card'); card.hidden = true;
  root.append(scene, top, q, sub, opts, ctl, dots, tip, card);
  document.body.appendChild(root);
  const panel = ui?.el; const prevDisplay = panel?.style.display;
  if (panel) panel.style.display = 'none';          // 英语活页不用左边的纸面板
  back.onclick = () => { stopClip(); panel?.querySelector('.p-close')?.click(); };

  let revealRun = 0;
  const spots = [];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const shown = () => parseFloat(getComputedStyle(color).opacity) > 0.01;
  const decode = async (img) => { try { await img.decode(); } catch (e) { /* ignore */ } };
  /** rAF 动画：f(e)，e 是缓出后的 0→1；run 变了就停 */
  const anim = (dur, f, run) => new Promise((done) => {
    const t0 = performance.now();
    const step = (t) => { if (run !== revealRun) return done(); const k = Math.min(1, (t - t0) / dur); f(1 - (1 - k) ** 3); if (k < 1) requestAnimationFrame(step); else done(); };
    requestAnimationFrame(step);
  });
  const paintSpots = () => {
    const m = spots.map((p) => `radial-gradient(ellipse ${Math.max(0.01, p.rx * p.e * 1.3).toFixed(2)}vw ${Math.max(0.01, p.ry * p.e * 1.3).toFixed(2)}vh at ${p.x}% ${p.y}%, #000 72%, transparent 100%)`).join(',');
    color.style.webkitMaskImage = m; color.style.maskImage = m;
  };
  const clearMask = () => { color.style.webkitMaskImage = color.style.maskImage = ''; };
  const loadColor = (url) => new Promise((res) => { if (color.src.endsWith(url) && color.complete) return res(); color.onload = () => res(); color.src = url; });
  /** 线稿换图：新线稿在上面淡入，再换到底层（不闪） */
  const crossSketch = async (url, run, ms = 450) => {
    if (!url || sketch.src.endsWith(url)) return;
    if (!sketch.getAttribute('src')) { sketch.src = url; return decode(sketch); }
    sketch2.style.transition = 'none'; sketch2.style.opacity = '0'; sketch2.src = url; await decode(sketch2);
    if (run !== revealRun) return;
    sketch2.style.transition = `opacity ${ms}ms`; sketch2.style.opacity = '1'; await wait(ms + 30);
    sketch.src = url; await decode(sketch);
    sketch2.style.transition = 'none'; sketch2.style.opacity = '0';
  };
  /** 彩色淡出（看不见了才清掉遮罩和镜头动画） */
  const fadeColor = async (run, ms = 550) => {
    if (shown()) { color.style.transition = `opacity ${ms}ms`; color.style.opacity = '0'; await wait(ms + 30); if (run !== revealRun) return; }
    color.style.transition = 'none'; color.style.opacity = '0';
    spots.length = 0; clearMask(); color.classList.remove('alive'); color.style.setProperty('--r', '-14%');
  };
  const S = {
    root, scene, ctl,
    /** 睡着：只显示线稿 */
    async sleep(url) {
      const run = ++revealRun; root.classList.add('paper');
      if (url && shown() && !spots.length && !sketch.src.endsWith(url)) { sketch.src = url; await decode(sketch); }      // 彩色还盖着，底下先换好
      if (run !== revealRun) return;
      await fadeColor(run, 600);
      if (run !== revealRun) return;
      await crossSketch(url, run);
    },
    /** 活过来：彩色画面从 (x%, y%) 一圈圈长出来；via 是这张彩色图对应的线稿（先把线稿换过去，再上色） */
    reveal(url, { x = 50, y = 50, dur = 1600, via } = {}) {
      const run = ++revealRun;
      return (async () => {
        if (spots.length && shown() && color.src.endsWith(url)) {           // 已经局部活了：再长一圈盖满全图
          const sp = { x, y, rx: 170, ry: (170 * innerWidth) / innerHeight, e: 0 }; spots.push(sp);
          await anim(dur, (e) => { sp.e = e; paintSpots(); if (e > 0.4) root.classList.remove('paper'); }, run);
          if (run !== revealRun) return;
          color.style.setProperty('--x', `${x}%`); color.style.setProperty('--y', `${y}%`); color.style.setProperty('--r', '150%');
          spots.length = 0; clearMask(); color.classList.add('alive'); return;
        }
        await fadeColor(run, 500); if (run !== revealRun) return;
        await crossSketch(via, run); if (run !== revealRun) return;
        await loadColor(url); await decode(color); if (run !== revealRun) return;
        color.style.setProperty('--x', `${x}%`); color.style.setProperty('--y', `${y}%`); color.style.setProperty('--r', '-14%');
        color.style.transition = 'none'; color.style.opacity = '1';
        await anim(dur, (e) => { color.style.setProperty('--r', `${-14 + e * 164}%`); if (e > 0.4) root.classList.remove('paper'); }, run);
        if (run === revealRun) color.classList.add('alive');
      })();
    },
    /** 局部活过来：在 (x%, y%) 长出一个椭圆（rx 是画面宽度的百分比，ry 是高度的百分比，不给就是圆），可以叠好几个；整幅 reveal() 会接着长满 */
    revealSpot(url, x, y, rx = 16, dur = 900, ry) {
      const run = revealRun;
      (async () => {
        if (!spots.length) { await fadeColor(run, 300); if (run !== revealRun) return; await loadColor(url); await decode(color); if (run !== revealRun) return; }
        const sp = { x, y, rx, ry: ry ?? (rx * innerWidth) / innerHeight, e: 0 }; spots.push(sp); paintSpots();
        color.style.transition = 'none'; color.style.opacity = '1';
        await anim(dur, (e) => { sp.e = e; paintSpots(); }, run);
      })();
    },
    /** 线稿/彩色两种底色下顶栏的颜色（画布自己画的页面用） */
    paper(on) { root.classList.toggle('paper', !!on); },
    question(en, zh) { if (!en) { q.hidden = true; return; } q.hidden = false; q.innerHTML = `<div class="en">${en}</div>${zh ? `<div class="zh">${zh}</div>` : ''}`; },
    subtitle(en, zh) { if (!en) { sub.hidden = true; return; } sub.hidden = false; sub.innerHTML = `<div class="en">${en}</div>${zh ? `<div class="zh">${zh}</div>` : ''}`; },
    /** 全班判断：A/B/C 三张卡；onPick(key) 返回 true 表示对了 */
    options(list, onPick) {
      opts.innerHTML = ''; opts.hidden = !list?.length; if (!list?.length) return;
      list.forEach((o, i) => {
        const b = h('div', 'es-opt', `<b>${'ABCD'[i]}</b><span>${o.label}</span>`);
        b.onclick = () => { if (b.classList.contains('wrong') || opts.dataset.done) return; const ok = onPick(o.key); b.classList.add(ok ? 'right' : 'wrong'); if (ok) { opts.dataset.done = '1'; S.tip(null); } };
        opts.append(b);
      });
      delete opts.dataset.done;
    },
    hideOptions() { opts.hidden = true; },
    /** 右下角按钮：[{ id, text, main, onClick }] */
    buttons(list) { ctl.innerHTML = ''; for (const b of list) { const e = h('button', b.main ? 'main' : '', b.text); e.title = b.title || ''; e.onclick = b.onClick; e.dataset.id = b.id; if (b.hidden) e.hidden = true; ctl.append(e); } },
    button(id) { return ctl.querySelector(`[data-id="${id}"]`); },
    steps(n, i) { dots.innerHTML = ''; for (let k = 0; k < n; k++) dots.append(h('i', k < i ? 'done' : k === i ? 'on' : '')); },
    tip(text, ms = 2600) { if (!text) { clearTimeout(tip._t); tip.classList.remove('show'); return; } tip.textContent = text; tip.classList.add('show'); clearTimeout(tip._t); tip._t = setTimeout(() => tip.classList.remove('show'), ms); },
    card(html) { if (!html) { card.hidden = true; return null; } card.hidden = false; card.innerHTML = html; return card; },
    /** 场景里能点的地方：中心 (x%, y%)，rx 是画面宽度的百分比，ry 是高度的百分比（不给就是圆） */
    hotspot(x, y, rx, onTap, ry) { const e = h('div', 'es-hot'); e.style.left = `${x}%`; e.style.top = `${y}%`; e.style.width = `${rx * 2}vw`; e.style.height = ry != null ? `${ry * 2}vh` : `${rx * 2}vw`; e.onclick = () => onTap(e); scene.append(e); return e; },
    label(x, y, text) { const e = h('div', 'es-label', text); e.style.left = `${x}%`; e.style.top = `${y}%`; scene.append(e); return e; },
    dispose() { revealRun++; stopClip(); root.remove(); style.remove(); if (panel) panel.style.display = prevDisplay || ''; },
  };
  return S;
}
