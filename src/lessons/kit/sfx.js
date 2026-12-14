// 英语活页的音效（只给英语用）：全部用 Web Audio 现场合成，没有音频文件，也就没有版权问题。
// 克制：音量低，统一过一个混响（像在一个很大的空间里），朗读时自动压低；老师可以一键关掉。
// 环境声：太空是很低的和声垫底，李白那一幕是山顶的风，开头远处一声寺钟。
// 动作音：镜头飞（风声随距离大小变化）、升进太空（上扬）、问题出现（一声低沉的定音）、旅行者号揭晓（清亮的一声）、
//   拖动（轻轻的刻度声）、光点经过（短促的提示）、金唱片（金属的微光、唱针的沙沙声）、拍照（快门）、台阶升起（一级比一级高的暖音）。
const noop = () => {};
const NAMES = ['resume', 'setMuted', 'ambience', 'duck', 'whoosh', 'swell', 'hit', 'ping', 'tick', 'blip', 'shutter', 'shimmer', 'crackle', 'bell', 'rumble', 'step', 'chime', 'dispose'];

export function createSfx({ context = null } = {}) {
  const api = { ok: false, muted: false };
  for (const n of NAMES) api[n] = noop;
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = context;
  if (!ctx) { if (!AC) return api; try { ctx = new AC(); } catch (e) { return api; } }
  api.ok = true; api.ctx = ctx;
  const T = () => ctx.currentTime;
  const sr = ctx.sampleRate;

  // 总线：总音量 → 压缩 → 输出；混响是一段两声道、指数衰减的噪声
  const out = ctx.createGain(); out.gain.value = 0.8;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = 0.005; comp.release.value = 0.25;
  out.connect(comp); comp.connect(ctx.destination);
  const buf = (ch, sec) => ctx.createBuffer(ch, Math.max(1, Math.round(sr * sec)), sr);
  const ir = buf(2, 3.6);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t / 3.6, 2.4) * Math.min(1, t / 0.015); } }
  const verb = ctx.createConvolver(); verb.buffer = ir;
  const verbOut = ctx.createGain(); verbOut.gain.value = 0.45; verb.connect(verbOut); verbOut.connect(out);
  const white = buf(1, 3); { const d = white.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const bus = (dry, wet) => { const g = ctx.createGain(); const d = ctx.createGain(); d.gain.value = dry; const w = ctx.createGain(); w.gain.value = wet; g.connect(d); d.connect(out); g.connect(w); w.connect(verb); return g; };
  const amb = bus(1, 0.4), fx = bus(0.8, 0.6), far = bus(0.25, 1.1);          // 环境声、动作音、远处的声音（几乎全是混响）

  const noise = (t0, dur, loop = true) => { const s = ctx.createBufferSource(); s.buffer = white; s.loop = loop; s.start(t0, Math.random() * 2); s.stop(t0 + dur + 0.05); return s; };
  const filt = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  const gainEnv = (t0, a, peak, d, hold = 0) => { const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + a); if (hold) g.gain.setValueAtTime(Math.max(0.0002, peak), t0 + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + hold + d); return g; };
  const tone = (t0, f, type, a, peak, d, dest, detune = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = detune; const g = gainEnv(t0, a, peak, d); o.connect(g); g.connect(dest); o.start(t0); o.stop(t0 + a + d + 0.05); return o; };
  const chain = (...n) => { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); return n[n.length - 1]; };

  // ── 环境声
  const beds = {};
  const LEVEL = { space: 0.022, night: 0.11 };          // 垫底的声音要低：太空约 -39 dBFS，风约 -43 dBFS（朗读约 -27）
  const makeSpace = () => {
    const g = ctx.createGain(); g.gain.value = 0; g.connect(amb);
    const lp = filt('lowpass', 380, 0.5); lp.connect(g);
    for (const [f, a] of [[55, 0.5], [82.41, 0.3], [110, 0.2], [164.81, 0.07]]) for (const det of [-4, 4]) { const o = ctx.createOscillator(); o.frequency.value = f; o.detune.value = det; const og = ctx.createGain(); og.gain.value = a * 0.5; o.connect(og); og.connect(lp); o.start(); }
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.045; const lg = ctx.createGain(); lg.gain.value = 140; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    const n = ctx.createBufferSource(); n.buffer = white; n.loop = true; const ng = ctx.createGain(); ng.gain.value = 0.06; chain(n, filt('lowpass', 260), ng, g); n.start();
    return g;
  };
  const makeNight = () => {
    const g = ctx.createGain(); g.gain.value = 0; g.connect(amb);
    const n = ctx.createBufferSource(); n.buffer = white; n.loop = true;
    const bp = filt('bandpass', 480, 0.75), wg = ctx.createGain(); wg.gain.value = 0.25;
    chain(n, bp, wg, g); n.start();
    const l1 = ctx.createOscillator(); l1.frequency.value = 0.09; const l1g = ctx.createGain(); l1g.gain.value = 0.15; l1.connect(l1g); l1g.connect(wg.gain); l1.start();
    const l2 = ctx.createOscillator(); l2.frequency.value = 0.06; const l2g = ctx.createGain(); l2g.gain.value = 200; l2.connect(l2g); l2g.connect(bp.frequency); l2.start();
    return g;
  };
  api.ambience = (kind) => {
    if (kind && !beds[kind]) beds[kind] = kind === 'space' ? makeSpace() : makeNight();
    for (const [k, g] of Object.entries(beds)) { const p = g.gain; p.cancelScheduledValues(T()); p.setValueAtTime(p.value, T()); p.linearRampToValueAtTime(k === kind ? LEVEL[k] : 0, T() + 2.4); }
  };
  // 朗读时环境声和动作音都压低一点，让人声清楚
  api.duck = (on) => { for (const [g, v] of [[amb, on ? 0.4 : 1], [fx, on ? 0.7 : 1]]) { g.gain.cancelScheduledValues(T()); g.gain.setValueAtTime(g.gain.value, T()); g.gain.linearRampToValueAtTime(v, T() + 0.5); } };

  // ── 镜头飞：带通噪声扫上去再落下来，从左到右；k 是这次飞的“大小”（0..1）
  api.whoosh = (dur = 2, k = 0.6) => {
    if (k <= 0.03) return;
    const t0 = T(), d = Math.max(0.7, dur * 0.95), peakT = t0 + d * 0.45;
    const bp = filt('bandpass', 240, 0.9);
    bp.frequency.setValueAtTime(240, t0); bp.frequency.exponentialRampToValueAtTime(900 + 1100 * k, peakT); bp.frequency.exponentialRampToValueAtTime(280, t0 + d);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.03 + 0.08 * k, peakT); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    const last = chain(noise(t0, d), bp, g);
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.setValueAtTime(-0.45, t0); p.pan.linearRampToValueAtTime(0.45, t0 + d); last.connect(p); p.connect(fx); } else last.connect(fx);
  };
  // 升进太空 / 镜头一下拉得极远：空气声上扬，加一个开放五度慢慢涨起来
  api.swell = (dur = 2.4, k = 1) => {
    const t0 = T();
    const hp = filt('highpass', 300, 0.6); hp.frequency.setValueAtTime(300, t0); hp.frequency.exponentialRampToValueAtTime(2600, t0 + dur);
    chain(noise(t0, dur + 1.2), hp, gainEnv(t0, dur * 0.85, 0.045 * k, 1.2), fx);
    for (const [f, a] of [[110, 0.035], [164.81, 0.025], [220, 0.018], [329.63, 0.009]]) tone(t0, f, 'sine', dur * 0.9, a * k, 2.8, fx);
  };
  // 问题出现：一声很低的定音，带一点钟声的泛音
  api.hit = (k = 1) => {
    const t0 = T();
    const o = ctx.createOscillator(); o.frequency.setValueAtTime(72, t0); o.frequency.exponentialRampToValueAtTime(44, t0 + 1.4);
    chain(o, gainEnv(t0, 0.012, 0.16 * k, 1.8), fx); o.start(t0); o.stop(t0 + 2);
    tone(t0, 392, 'sine', 0.008, 0.035 * k, 3.2, fx); tone(t0, 587.33, 'sine', 0.008, 0.022 * k, 2.6, fx); tone(t0, 784, 'sine', 0.006, 0.01 * k, 1.8, fx);
  };
  // 揭晓：清亮的一声
  api.ping = (k = 1) => { const t0 = T(); tone(t0, 1318.5, 'sine', 0.004, 0.05 * k, 2.4, fx); tone(t0, 1975.5, 'sine', 0.004, 0.022 * k, 1.8, fx); tone(t0, 659.25, 'sine', 0.01, 0.025 * k, 2.6, fx); };
  // 拖动的刻度声：p 越大越高
  api.tick = (p = 0.5) => { const t0 = T(); chain(noise(t0, 0.06), filt('bandpass', 1500 + 2500 * p, 7), gainEnv(t0, 0.002, 0.35, 0.045), fx); };
  // 光点经过一个标记
  api.blip = (k = 1) => { const t0 = T(); tone(t0, 1046.5, 'sine', 0.005, 0.06 * k, 0.9, fx); tone(t0, 523.25, 'sine', 0.008, 0.026 * k, 1.1, fx); };
  // 快门：两下很短的“咔”
  api.shutter = () => { const t0 = T(); for (const dt of [0, 0.075]) chain(noise(t0 + dt, 0.04), filt('bandpass', 2800, 1.6), gainEnv(t0 + dt, 0.001, 0.18, 0.035), fx); tone(t0, 130, 'sine', 0.002, 0.08, 0.09, fx); };
  // 金属的微光（金唱片出现、台阶顶上的星亮起）
  api.shimmer = (k = 1) => { const t0 = T(); for (let i = 0; i < 6; i++) tone(t0 + i * 0.07, 2000 + Math.random() * 1800, 'sine', 0.35, 0.009 * k, 1.6, fx, (Math.random() - 0.5) * 30); };
  // 唱针的沙沙声（放问候的时候）
  api.crackle = (dur = 3.4) => {
    const t0 = T(), b = buf(1, dur), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.03 + (Math.random() < 28 / sr ? (Math.random() * 2 - 1) * 0.4 : 0);
    const s = ctx.createBufferSource(); s.buffer = b; chain(s, filt('highpass', 900, 0.5), gainEnv(t0, 0.15, 0.16, 0.5, Math.max(0, dur - 0.7)), fx); s.start(t0);
  };
  // 远处山寺的一声钟（不协和的泛音，衰减很长，几乎全走混响）
  api.bell = (k = 1) => {
    const t0 = T(), f0 = 98;
    for (const [r, a, d] of [[1, 1, 7], [2.03, 0.55, 5], [2.71, 0.4, 4], [3.96, 0.25, 3], [5.33, 0.16, 2.2], [6.8, 0.1, 1.6]]) tone(t0, f0 * r, 'sine', 0.006, 0.085 * a * k, d, far);
    chain(noise(t0, 0.05), filt('lowpass', 1400), gainEnv(t0, 0.001, 0.05 * k, 0.04), far);
  };
  // 发射的低沉轰鸣
  api.rumble = (dur = 2.6, k = 1) => { const t0 = T(); chain(noise(t0, dur + 0.5), filt('lowpass', 130, 0.8), gainEnv(t0, 0.25, 0.22 * k, dur * 0.8, dur * 0.2), fx); tone(t0, 38, 'sine', 0.3, 0.1 * k, dur, fx); };
  // 台阶升起：一级比一级高的暖音（C E G C）
  api.step = (i = 0) => { const t0 = T(), f = [130.81, 164.81, 196, 261.63][Math.min(3, i)]; tone(t0, f, 'sine', 0.22, 0.07, 3, fx); tone(t0, f * 1.5, 'sine', 0.25, 0.03, 2.6, fx); tone(t0, f * 2, 'triangle', 0.28, 0.012, 2.2, fx); };
  // 空格出答案：五声音阶里随机一个高音
  api.chime = () => { const t0 = T(), f = [1046.5, 1174.66, 1318.51, 1567.98, 1760][Math.floor(Math.random() * 5)]; tone(t0, f, 'sine', 0.004, 0.04, 1.4, fx); tone(t0, f / 2, 'sine', 0.006, 0.015, 1.2, fx); };

  api.resume = () => { if (ctx.state === 'suspended') ctx.resume?.().catch(() => {}); };
  api.setMuted = (m) => { api.muted = m; out.gain.cancelScheduledValues(T()); out.gain.setValueAtTime(out.gain.value, T()); out.gain.linearRampToValueAtTime(m ? 0 : 0.8, T() + 0.3); };
  api.dispose = () => { if (!context) ctx.close?.().catch(() => {}); };
  return api;
}
