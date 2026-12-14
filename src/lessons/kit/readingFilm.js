// 英语阅读活页的放映（只给英语用）。每一课只给课文、画面和章节；放映的规矩都在这里：
//   整段课文排成字幕（我们自己排的字），朗读到哪一句，那一句亮起来，画面换成那一句说的样子；
//   hold 的画面停下来等学生（朗读和画面都停住，老师按“接着来”）；点下面任何一句就从那一句读；
//   字幕四档（英文 / 英文+中文 / 关键词 / 不显示，默认只给英文）；上面一排章节随时跳；鼠标不动几秒，控制条自己隐去；
//   难句后面有 ✦，点开是长难句拆开；读到 This / it 这类词，一道光连回它指的那一块；复述时朗读静音、只留关键词。
//   翻页笔就是 ← →（PageUp / PageDown），空格暂停 / 接着读。音乐（课文里说到的那首曲子）在朗读时自动压低。
// 用法：const film = readingFilm(W, { TEXT, REFS, ANAT, audio: '/audio/…/local/', sfx, chapters, retellBack: '回到卷轴' })；
//   chapters：[{ k, name, audio?: true（这一章是课文的一段，k 就是 TEXT 的键）, shots: [{ s?: 第几句, hold?: true, lit?: [句], run(stale, seq) }], enter?, leave?, done? }]
import { sentenceAnatomy, ANATOMY_CSS } from './sentenceAnatomy.js';
import { assetUrl } from './assetUrl.js';

let VOICE = true;          // 朗读开着：进一段就读，读完一句接下一句；暂停以后 ▶ 就是老师自己一句一句推
let SUBL = 0;              // 字幕：0 英文，1 英文 + 这一句的中文，2 只留这一句的关键词，3 不显示
let SFX_ON = true;
let MUTE_NARR = false;     // 复述：片子照常走，朗读静音，只留关键词
let RETELL = null;         // 复述时记下原来的字幕档位，退出复述时还原
const SUBS = ['英文', '英文+中文', '关键词', '不显示'];

export const keysOf = (s) => [...s.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
export const plainOf = (s) => s.replace(/[[\]]/g, '');
const fmt = (s) => s.replace(/\[([^\]]+)\]/g, '<span class="k">$1</span>');

export const FILM_CSS = `
${ANATOMY_CSS}
.rf-sub .ana{pointer-events:auto;cursor:pointer;color:#ffd59a;font-size:1.05em;margin:0 .3em 0 .2em;vertical-align:.04em;text-shadow:0 0 12px rgba(255,200,120,.85),0 0 2px rgba(255,220,170,.9);animation:rf-ana 2.4s ease-in-out infinite}
@keyframes rf-ana{50%{text-shadow:0 0 20px rgba(255,200,120,1),0 0 4px rgba(255,230,190,1)}}
.rf-sub .ana:hover{color:#fff}
.rf-scrim{position:absolute;left:0;right:0;bottom:0;height:0;z-index:3;pointer-events:none;background:linear-gradient(to top,rgba(4,3,2,.92),rgba(4,3,2,.7) 52%,rgba(4,3,2,0));transition:height .7s ease}
.rf-sub{position:absolute;left:50%;bottom:88px;transform:translateX(-50%);width:min(1240px,82vw);z-index:4;pointer-events:none;transition:opacity .45s}
.rf-sub.off,.rf-sub.lvh{opacity:0}
.rf-sub.off .s,.rf-sub.lvh .s{pointer-events:none}
.rf-sub:not(.zhon) .zh{display:none}
.rf-sub .tx{font:400 clamp(18px,1.4vw,26px)/1.62 Georgia,"Times New Roman",serif;color:rgba(255,255,255,.38);text-shadow:0 1px 12px rgba(0,0,0,.75)}
.rf-sub .s{pointer-events:auto;cursor:pointer;transition:color .6s}
.rf-sub .s.past{color:rgba(255,255,255,.56)}
.rf-sub .s.on{color:#fff}
.rf-sub .s .k{transition:color .6s}
.rf-sub .s.on .k{color:#ffcf86}
.rf-sub .s:hover{color:rgba(255,255,255,.86)}
.rf-sub .zh{font:500 clamp(14px,1.1vw,18px)/1.6 "PingFang SC",sans-serif;color:rgba(244,239,230,.84);margin-top:10px;min-height:1.6em;text-shadow:0 1px 10px rgba(0,0,0,.85)}
.rf-sub .ky{display:none;text-align:center;font:600 clamp(26px,2.5vw,44px)/1.35 Georgia,serif;color:#ffcf86;text-shadow:0 2px 18px rgba(0,0,0,.7);min-height:1.35em}
.rf-sub .ky span+span::before{content:"·";margin:0 .6em;color:rgba(255,255,255,.45)}
.rf-sub.lvk .tx,.rf-sub.lvk .zh{display:none}
.rf-sub.lvk .ky{display:block}
.rf-sub .ky .op{color:rgba(255,255,255,.75);font-weight:400}
.rf-sub .ky .op::after{content:"";margin-right:.6em}
.rf-sub .rf,.rf-sub .rt{font-weight:inherit;transition:color .5s,text-shadow .5s}
.rf-sub .rf.lit{color:#bfe0ff;text-shadow:0 0 12px rgba(150,200,255,.8)}
.rf-sub .rt.lit{color:#bfe0ff;text-shadow:0 0 12px rgba(150,200,255,.7)}
.rf-sub svg.arcs{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.rf-sub svg.arcs path{fill:none;stroke:rgba(170,210,255,.85);stroke-width:1.6;stroke-linecap:round;filter:drop-shadow(0 0 4px rgba(150,200,255,.8))}
.rf-sub svg.arcs circle{fill:#d6ecff;filter:drop-shadow(0 0 4px rgba(150,200,255,.9))}
.rf-ask{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);z-index:4;text-align:center;pointer-events:none;animation:rf-in 1s ease-out both;width:max-content;max-width:min(1200px,84vw)}
.rf-ask .q{font:600 clamp(30px,3.4vw,58px)/1.25 Georgia,serif;color:#fff;text-shadow:0 2px 26px rgba(0,0,0,.85)}
.rf-ask .q u{text-decoration:none;display:inline-block;min-width:2.4em;border-bottom:3px solid rgba(255,213,154,.85);color:#ffd59a}
.rf-ask .zh{font:500 clamp(14px,1.2vw,19px)/1.6 "PingFang SC",sans-serif;color:rgba(255,236,210,.85);margin-top:10px;text-shadow:0 1px 10px rgba(0,0,0,.8)}
@keyframes rf-in{from{opacity:0;transform:translate(-50%,calc(-50% + 14px))}to{opacity:1;transform:translate(-50%,-50%)}}
.rf-ctl{position:absolute;right:24px;bottom:22px;z-index:6;display:flex;align-items:center;gap:2px;padding:5px;border-radius:30px;background:rgba(10,8,6,.5);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:opacity .6s}
.rf-ctl button{height:40px;min-width:40px;padding:0 13px;border-radius:20px;border:0;background:none;color:rgba(255,255,255,.88);font:500 14px "PingFang SC",sans-serif;cursor:pointer;white-space:nowrap}
.rf-ctl button:hover{background:rgba(255,255,255,.1)}
.rf-ctl button:disabled{opacity:.28;cursor:default;background:none}
.rf-ctl button[hidden]{display:none}
.rf-ctl .nx{background:rgba(255,255,255,.14);color:#fff;font-weight:600;padding:0 18px}
.rf-ctl .nx.wait{background:#ffcf86;color:#1a1206;animation:rf-go 1.8s ease-in-out infinite}
@keyframes rf-go{50%{box-shadow:0 0 0 6px rgba(255,207,134,.18)}}
.rf-ctl b{display:inline-block;width:12px;text-align:center;margin-right:6px;font-weight:600}
.rf-chap{position:absolute;left:50%;top:16px;transform:translateX(-50%);z-index:6;display:flex;gap:1px;transition:opacity .6s}
.rf-chap button{border:0;background:none;color:rgba(244,239,230,.58);font:500 13px/1 "PingFang SC",Georgia,sans-serif;padding:9px 9px;cursor:pointer;border-radius:16px;white-space:nowrap}
.rf-chap button:hover{color:#fff}
.rf-chap button.on{color:#ffcf86;background:rgba(255,255,255,.08)}
.ew-root .ew-top{transition:opacity .6s}
.ew-root.rf-idle .ew-top,.ew-root.rf-idle .rf-ctl,.ew-root.rf-idle .rf-chap{opacity:0;pointer-events:none}
.ew-root.rf-idle{cursor:none}
.rf-credit{position:absolute;left:24px;bottom:10px;z-index:4;font:11px "PingFang SC",sans-serif;color:rgba(255,255,255,.3);pointer-events:none}
`;

export function readingFilm(W, { TEXT, REFS = {}, ANAT = {}, audio = '', sfx, chapters: CH, retellBack = '回到总览', onShot } = {}) {
  const { root, camera } = W;
  let dead = false;
  const el = (cls, html = '', before = null) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; if (before) root.insertBefore(e, before); else root.append(e); return e; };
  const view = { liftK: 0.45, xs: 0 };          // 字幕占了下面一块：画面往上提多少（0–1），左右挪多少（屏宽的比例）

  // ── 提问（读完停下来的那一句）
  let askEl = null;
  const ask = (q, zh = '', top = '30%') => { askEl?.remove(); askEl = el('rf-ask', `<div class="q">${q.replace(/____/g, '<u>&nbsp;</u>')}</div>${zh && SUBL === 1 ? `<div class="zh">${zh}</div>` : ''}`); askEl.style.top = top; sfx?.hit(); return askEl; };
  const clearAsk = () => { askEl?.remove(); askEl = null; };

  // ── 字幕
  const scrim = el('rf-scrim');
  const sub = el('rf-sub off', '<div class="tx"></div><div class="zh"></div><div class="ky"></div>');
  const subTx = sub.querySelector('.tx'), subZh = sub.querySelector('.zh'), subKy = sub.querySelector('.ky');
  let spans = [];
  const subLevel = () => { sub.classList.toggle('zhon', SUBL === 1); sub.classList.toggle('lvk', SUBL === 2); sub.classList.toggle('lvh', SUBL === 3); };
  const showText = (k) => {
    const marked = TEXT[k].map(([en], i) => {          // 指代词和它指的那一块先做上记号，排版后再连线
      let raw = en;
      (REFS[k] || []).forEach((r, ri) => { r.to.forEach(([ts, tw], ti) => { if (ts === i) raw = raw.replace(tw, `⟦t${ri}_${ti}⟧${tw}⟦/⟧`); }); if (r.s === i) raw = raw.replace(r.w, `⟦r${ri}⟧${r.w}⟦/⟧`); });
      return fmt(raw).replace(/⟦r(\d+)⟧/g, '<b class="rf" data-r="$1">').replace(/⟦t(\d+)_(\d+)⟧/g, '<b class="rt" data-t="$1">').replace(/⟦\/⟧/g, '</b>');
    });
    subTx.innerHTML = marked.map((h, i) => `<span class="s" data-i="${i}">${h}</span>${ANAT[`${k}:${i}`] ? `<span class="ana" data-a="${k}:${i}" title="拆开这一句">✦</span>` : ''}`).join(' ');
    spans = [...subTx.querySelectorAll('.s')]; subZh.textContent = ''; subKy.innerHTML = '';
    sub.classList.remove('off'); subLevel();
  };
  const litText = (sh) => {
    const ch = CH[ci]; if (!ch.audio) return;
    const idx = sh.lit ?? (sh.s != null ? [sh.s] : []);
    const first = idx.length ? Math.min(...idx) : (ch.shots.slice(si + 1).find((x) => x.s != null)?.s ?? TEXT[ch.k].length);
    spans.forEach((x, i) => { x.classList.toggle('on', idx.includes(i)); x.classList.toggle('past', !idx.includes(i) && i < first); });
    subZh.textContent = idx.map((i) => TEXT[ch.k][i][1]).join(' ');
    const opener = (en) => plainOf(en).split(' ').slice(0, 3).join(' ') + ' …';          // 复述的支架：每句的开头几个词
    subKy.innerHTML = (RETELL != null ? idx.map((i) => `<span class="op">${opener(TEXT[ch.k][i][0])}</span>`).join('') : '') + idx.flatMap((i) => keysOf(TEXT[ch.k][i][0])).map((x) => `<span>${x}</span>`).join('') + (RETELL == null ? idx.filter((i) => ANAT[`${ch.k}:${i}`]).map((i) => `<i class="ana" data-a="${ch.k}:${i}" title="拆开这一句">✦</i>`).join('') : '');
    drawArcs(idx);
  };
  sub.addEventListener('click', (e) => { const an = e.target.closest('.ana'); if (an) { openAna(an.dataset.a); return; } const x = e.target.closest('.s'); if (!x) return; const j = CH[ci].shots.findIndex((sh) => sh.s === +x.dataset.i); if (j >= 0) gotoShot(j, { seq: j === si + 1 }); });
  // 指代的光
  const arcs = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); arcs.setAttribute('class', 'arcs'); sub.prepend(arcs);
  let arcIdx = [];
  function drawArcs(idx = arcIdx) {
    arcIdx = idx; arcs.innerHTML = ''; sub.querySelectorAll('.rf.lit,.rt.lit').forEach((e) => e.classList.remove('lit'));
    const ch = CH[ci]; if (!ch?.audio || SUBL >= 2 || sub.classList.contains('off')) return;
    const o = sub.getBoundingClientRect();
    (REFS[ch.k] || []).forEach((r, ri) => {
      if (!idx.includes(r.s)) return;
      const a = subTx.querySelector(`.rf[data-r="${ri}"]`); if (!a) return; a.classList.add('lit');
      const ra = a.getBoundingClientRect(), ax = ra.left + ra.width / 2 - o.left, ay = ra.top - o.top + 2;
      subTx.querySelectorAll(`.rt[data-t="${ri}"]`).forEach((b) => {
        b.classList.add('lit'); const rb = b.getBoundingClientRect(), bx = rb.left + rb.width / 2 - o.left, by = rb.top - o.top + 2;
        const h = 22 + Math.min(60, Math.abs(ax - bx) * 0.08) + Math.abs(ay - by) * 0.3, top = Math.min(ay, by) - h;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path'); path.setAttribute('d', `M ${ax} ${ay} C ${ax} ${top}, ${bx} ${top}, ${bx} ${by}`); arcs.append(path);
        const len = path.getTotalLength(); path.style.strokeDasharray = `${len}`; path.style.strokeDashoffset = `${len}`; path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 900, delay: 350, fill: 'forwards', easing: 'ease-out' });
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('cx', bx); dot.setAttribute('cy', by); dot.setAttribute('r', '3.2'); dot.style.opacity = '0'; dot.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 1200, fill: 'forwards' }); arcs.append(dot);
      });
    });
  }
  W.onResize.add(() => drawArcs());
  // 字幕占了下面一块：画面往上提，主角留在上面
  function lift() {
    const w = innerWidth, hh = innerHeight, on = !!CH[ci]?.audio && !sub.classList.contains('off') && SUBL !== 3;
    const sh = on ? sub.offsetHeight + 88 : 0, off = Math.round(sh * view.liftK), xs = (view.xs || 0) * w;
    scrim.style.height = on ? `${sh + 70}px` : '0';
    if (off || xs) camera.setViewOffset(w, hh, -xs, off, w, hh); else camera.clearViewOffset();
  }
  W.onResize.add(() => lift());

  // ── 朗读：一段一个音频，cues.json 给出每一句从第几秒开始；没有音频文件就按估计的时间无声地走
  let CUES = null; if (audio) fetch(assetUrl(`${audio}cues.json`)).then((r) => (r.ok ? r.json() : null)).then((j) => { CUES = j; }).catch(() => {});
  const estCues = (k) => { let t = 0; return TEXT[k].map(([en]) => { const c = t; t += 0.9 + en.length * 0.062; return c; }).concat([t]); };
  const narrator = (k) => {
    const est = estCues(k), a = new Audio(assetUrl(`${audio}${k}.m4a`)); a.preload = 'auto'; a.muted = MUTE_NARR;
    let ok = !!audio, ft = 0, fplay = false;
    a.onerror = () => { ok = false; };
    const N = {
      get cues() { return CUES?.[k] ?? est; },
      get t() { return ok ? a.currentTime : ft; },
      get dur() { return ok && Number.isFinite(a.duration) ? a.duration : est[est.length - 1]; },
      get playing() { return ok ? !a.paused && !a.ended : fplay; },
      play() { if (!ok) { fplay = true; return; } a.play().catch((err) => { if (err?.name === 'NotAllowedError') { VOICE = false; updCtl(); } else { ok = false; fplay = true; } }); },
      pause() { a.pause(); fplay = false; },
      seek(t) { ft = t; try { a.currentTime = t; } catch (e) { /* 还没加载好 */ } },
      tick(dt) { if (!ok && fplay) { ft += dt; if (ft >= N.dur) { ft = N.dur; fplay = false; } } },
      stop() { a.pause(); a.removeAttribute('src'); a.load(); },
    };
    return N;
  };

  // ── 音乐：课文里说到的曲子；朗读的时候自己压低，换章节时淡出
  const M = { a: null, vol: 0, want: 0, base: 0.8, fadeK: 1 };
  const music = (url, { at = 0, vol = 0.8, fade = 1.6 } = {}) => {
    if (M.a && M.url === url && !M.a.paused) { M.base = vol; M.want = 1; M.fadeK = 1 / Math.max(0.1, fade); return; }
    if (M.a) { const old = M.a, v0 = old.volume, t0 = performance.now(); const f = () => { const k = Math.min(1, (performance.now() - t0) / 700); old.volume = v0 * (1 - k); if (k < 1) requestAnimationFrame(f); else old.pause(); }; f(); }
    const a = new Audio(assetUrl(url)); a.preload = 'auto'; a.volume = 0;
    try { a.currentTime = at; } catch (e) { /* 等元数据 */ }
    a.addEventListener('loadedmetadata', () => { if (Math.abs(a.currentTime - at) > 0.5) a.currentTime = at; }, { once: true });
    a.play().catch(() => {});
    Object.assign(M, { a, url, vol: 0, base: vol, want: 1, fadeK: 1 / Math.max(0.1, fade) });
  };
  const musicStop = (fade = 1.4) => { M.want = 0; M.fadeK = 1 / Math.max(0.1, fade); };
  W.tick((dt) => {
    if (!M.a) return;
    M.vol += Math.sign(M.want - M.vol) * Math.min(Math.abs(M.want - M.vol), dt * M.fadeK);
    const duck = narr?.playing && !MUTE_NARR ? 0.28 : 1;
    M.cur = (M.cur ?? 0) + (duck - (M.cur ?? 0)) * Math.min(1, dt * 3);
    M.a.volume = Math.max(0, Math.min(1, M.vol * M.base * M.cur));
    if (M.want === 0 && M.vol <= 0.001) { M.a.pause(); M.a = null; }
  });

  // ── 放映
  let ci = 0, si = 0, SID = 0, narr = null, wasPlaying = false, ended = false;
  const gotoShot = (i, { seq = false, play = VOICE, tick = false } = {}) => {
    const ch = CH[ci]; si = i; ended = false; const sh = ch.shots[i]; const my = ++SID;
    const stale = () => my !== SID || dead;
    if (ch.audio && sub.classList.contains('off')) sub.classList.remove('off');
    sh.run(stale, seq);
    litText(sh);
    if (narr) {
      if (sh.hold) narr.pause();
      else if (sh.s != null) { if (!tick) narr.seek(narr.cues[sh.s]); if (play) narr.play(); else narr.pause(); }
    }
    onShot?.(ci, si);
    updCtl(); lift();
  };
  const enterChapter = (i, at = 0, play = VOICE) => {
    const old = CH[ci]; old?.leave?.(); narr?.stop(); narr = null; clearAsk();
    ci = i; const ch = CH[ci];
    chap.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === ci));
    if (ch.audio) { narr = narrator(ch.k); showText(ch.k); } else sub.classList.add('off');
    ch.enter?.();
    gotoShot(at === 'last' ? ch.shots.length - 1 : at, { play });
    lift();
  };
  const next = () => {
    if (ANA?.on) { if (!ANA.step(1)) afterAna(); else updCtl(); return; }
    const ch = CH[ci];
    if (si < ch.shots.length - 1) gotoShot(si + 1, { seq: true });
    else if (ci < CH.length - 1) enterChapter(ci + 1);
  };
  const prev = () => {
    if (ANA?.on) { if (!ANA.step(-1)) afterAna(); else updCtl(); return; }
    const ch = CH[ci], sh = ch.shots[si];
    if (narr?.playing && sh.s != null && narr.t - narr.cues[sh.s] > 1.6) { narr.seek(narr.cues[sh.s]); return; }          // 正读到一半：从这一句的开头再读
    if (si > 0) gotoShot(si - 1, { play: VOICE && !!narr?.playing });
    else if (ci > 0) enterChapter(ci - 1, 'last', false);
  };
  const toggleVoice = () => {
    if (!narr) return;
    if (narr.playing) { narr.pause(); VOICE = false; updCtl(); return; }
    VOICE = true; const ch = CH[ci], sh = ch.shots[si];
    if (sh.hold || ended) { if (ended && si === ch.shots.length - 1) { sub.classList.remove('off'); clearAsk(); gotoShot(0, { play: true }); } else next(); return; }
    if (sh.s == null) { next(); return; }
    narr.play(); updCtl();
  };
  W.tick((dt) => {
    if (!narr) return;
    narr.tick(dt);
    const ch = CH[ci];
    if (narr.playing) {
      const nx = ch.shots[si + 1];
      if (nx?.hold) { const af = ch.shots.slice(si + 2).find((x) => x.s != null), te = af ? narr.cues[af.s] : narr.dur; if (narr.t >= te - 0.06) { narr.pause(); narr.seek(te); gotoShot(si + 1, { seq: true, tick: true }); } }
      else if (nx?.s != null && narr.t >= narr.cues[nx.s] - 0.04) gotoShot(si + 1, { seq: true, tick: true });
    }
    if (wasPlaying && !narr.playing && narr.t >= narr.dur - 0.2 && si === ch.shots.length - 1) { ended = true; ch.done?.(); updCtl(); }
    wasPlaying = narr.playing;
  });
  let ducked = false;
  W.tick(() => { const pl = !!narr?.playing && !MUTE_NARR; if (pl !== ducked) { ducked = pl; sfx?.duck(pl); } });

  // ── 控制：章节（上面一排）+ ◀ 朗读 下一步 ▶ 字幕 音效（右下）；鼠标不动几秒就隐去
  const chap = el('rf-chap', CH.map((c, i) => `<button data-i="${i}">${c.name}</button>`).join(''));
  chap.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { exitRetell(); enterChapter(+b.dataset.i); } });
  const ctl = el('rf-ctl', '<button class="pv" title="上一句（← / PageUp）">◀</button><button class="vo" title="暂停 / 接着读（空格）"></button><button class="nx" title="下一步（→ / PageDown）">下一步 ▶</button><button class="sb" title="字幕四档：英文 / 英文+中文 / 关键词 / 不显示"></button><button class="fx" title="音效 开 / 关"></button><button class="tm" title="术语：定语从句、被动语态……（T）">术语</button>');
  const [bPrev, bVoice, bNext, bSub, bFx, bTerm] = ['.pv', '.vo', '.nx', '.sb', '.fx', '.tm'].map((q) => ctl.querySelector(q));
  function updCtl() {
    const ch = CH[ci], last = ci === CH.length - 1 && si === ch.shots.length - 1;
    bPrev.disabled = ci === 0 && si === 0; bNext.disabled = last;
    bVoice.hidden = !narr; bVoice.innerHTML = narr?.playing ? (MUTE_NARR ? '<b>❚❚</b>复述' : '<b>❚❚</b>朗读') : '<b>▶</b>朗读';
    const waiting = (!!narr && !narr.playing && (ch.shots[si].hold || ended)) || (!narr && !!ch.shots[si].hold);
    bNext.classList.toggle('wait', waiting); bNext.textContent = ended && si === ch.shots.length - 1 && ci < CH.length - 1 ? '下一段 ▶' : waiting ? '接着来 ▶' : '下一步 ▶';
    bSub.textContent = `字幕：${SUBS[SUBL]}`; bSub.hidden = !ch.audio;
    const ana = ANA?.on; bTerm.hidden = !ana; bTerm.style.opacity = ana && ANA.terms ? '1' : '.55';
    if (RETELL != null && narr && !ana) { bVoice.hidden = false; bVoice.innerHTML = retellBack; }
    if (ana) { bVoice.hidden = false; bVoice.disabled = true; bVoice.innerHTML = `拆句 ${ANA.stepNo}/${ANA.steps}`; bNext.classList.remove('wait'); bNext.textContent = ANA.stepNo >= ANA.steps ? '回到朗读 ▶' : '下一步 ▶'; bSub.hidden = true; } else bVoice.disabled = false;
    bFx.innerHTML = `<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M3 8h3l4-3.5v11L6 12H3z" fill="currentColor" stroke="none"/>${SFX_ON ? '<path d="M13 7.2a4 4 0 0 1 0 5.6M15.4 5a7 7 0 0 1 0 10"/>' : '<path d="M13.5 7.5l4 5M17.5 7.5l-4 5"/>'}</svg>`; bFx.style.opacity = SFX_ON ? '1' : '.55';
  }
  bPrev.onclick = () => prev(); bNext.onclick = () => next(); bVoice.onclick = () => { if (RETELL != null && !ANA.on) toRetell(); else toggleVoice(); }; bFx.onclick = () => { SFX_ON = !SFX_ON; sfx?.setMuted(!SFX_ON); updCtl(); };
  bTerm.onclick = () => { ANA.setTerms(!ANA.terms); updCtl(); };
  bSub.onclick = () => { SUBL = RETELL != null ? (SUBL === 2 ? 3 : 2) : (SUBL + 1) % 4; subLevel(); lift(); updCtl(); drawArcs(); };          // 复述时只在“关键词加句子开头”和“只看画面”之间切
  if (!SFX_ON) sfx?.setMuted(true);

  // ── 复述：从总览里点一处，回到那一幕；朗读静音，只留关键词和每句开头几个词
  let retellKey = null;
  const retellAt = (k, sent) => { if (RETELL == null) RETELL = SUBL; MUTE_NARR = true; VOICE = false; SUBL = 2; const c = CH.findIndex((x) => x.k === k); enterChapter(c, Math.max(0, CH[c].shots.findIndex((x) => x.s === sent)), false); };
  const exitRetell = () => { if (RETELL != null) { SUBL = RETELL; RETELL = null; } MUTE_NARR = false; VOICE = true; subLevel(); lift(); };
  const toRetell = () => { const c = CH.findIndex((x) => x.k === retellKey); if (c >= 0) enterChapter(c); };

  // ── 长难句拆开
  const ANA = sentenceAnatomy({ root, tick: W.tick, sfx });
  let anaResume = false;
  const openAna = (id) => { if (!ANAT[id]) return; anaResume = !!narr?.playing; narr?.pause(); const sEl = subTx.querySelector(`.s[data-i="${id.split(':')[1]}"]`) || sub, r = sEl.getBoundingClientRect(); ANA.open(ANAT[id], { x: r.left + r.width / 2, y: r.top + r.height / 2 }); sub.style.opacity = '0'; updCtl(); };
  const afterAna = () => { sub.style.opacity = ''; if (anaResume && narr && VOICE) narr.play(); anaResume = false; updCtl(); };

  const onKey = (e) => {
    if (e.target?.closest?.('input,textarea,[contenteditable]')) return;
    if (e.key === 'Escape' && ANA.on) { ANA.close(); afterAna(); return; }
    if ((e.key === 't' || e.key === 'T') && ANA.on) { ANA.setTerms(!ANA.terms); updCtl(); return; }
    if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === ' ') { e.preventDefault(); if (ANA.on || RETELL != null) next(); else if (narr) toggleVoice(); else next(); }
  };
  addEventListener('keydown', onKey);
  let idleT = 0;
  const wake = (e) => { root.classList.remove('rf-idle'); clearTimeout(idleT); if (e?.target?.closest?.('.rf-ctl,.rf-chap,.ew-top')) return; idleT = setTimeout(() => root.classList.add('rf-idle'), 2600); };
  addEventListener('pointermove', wake);
  const wakeAudio = () => sfx?.resume(); addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);

  const F = {
    el, view, ask, clearAsk, music, musicStop, lift, sub,
    get ci() { return ci; }, get si() { return si; }, get narr() { return narr; }, get subLevel() { return SUBL; }, get retelling() { return RETELL != null; },
    enter: enterChapter, goto: gotoShot, next, prev, openAna,
    chapter: (k) => CH.findIndex((x) => x.k === k),
    retellAt, exitRetell, setRetellChapter: (k) => { retellKey = k; },
    state: () => ({ ci, si, playing: !!narr?.playing, t: narr?.t ?? 0, hold: !!CH[ci]?.shots[si]?.hold }),
    start() { enterChapter(0); wake(); },
    dispose() {
      dead = true; ANA.dispose(); narr?.stop(); if (M.a) M.a.pause();
      removeEventListener('keydown', onKey); removeEventListener('pointermove', wake); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); clearTimeout(idleT);
    },
  };
  return F;
}
