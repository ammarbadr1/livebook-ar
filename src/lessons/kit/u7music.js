// Unit 7 Section A 的音乐（只给 u7talk 用）：有录音的放录音（public/english/u7a/music，来源见同目录上一级 CREDITS.md），
// 拍子回调按量好的速度推，跳舞、点头跟着真拍子走。陕北民歌没有可靠的公版录音，仍用下面 Web Audio 合成的旋律占位（页面上注明）。
// 下面的合成段落：录音加载失败时也拿来顶上。
//   rock 摇滚（120 拍）、rap 说唱（90 拍，重鼓）、folk 民乐（五声音阶、像拉弦的旋律）、pop 流行（能跟着唱的四和弦）、
//   lyrics 抒情（钢琴分解和弦）；1a 三段：xintianyou 信天游（像人声的长音大跳）、pingtan 评弹（弹拨）、opera 京剧（胡琴 + 板鼓）。
// 用法：const M = u7music(ctx, dest)；M.play('rock', { muffle: true })；M.stop()；M.onBeat((i, kind) => …)；M.setMuffle(false)

const PENT = [0, 2, 4, 7, 9];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

export function u7music(ctx, dest, { rec = {} } = {}) {
  const out = ctx.createGain(); out.gain.value = 0;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 18000; lp.Q.value = 0.4;
  out.connect(lp); lp.connect(dest);
  const white = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); { const d = white.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const dist = ctx.createWaveShaper(); { const n = 1024, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = (i / n) * 2 - 1; c[i] = Math.tanh(x * 6); } dist.curve = c; }
  const distIn = ctx.createGain(); distIn.gain.value = 0.5; const distOut = ctx.createGain(); distOut.gain.value = 0.16;
  const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2600;
  distIn.connect(dist); dist.connect(dlp); dlp.connect(distOut); distOut.connect(out);

  const env = (t, a, peak, d, node = out) => { const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); g.connect(node); return g; };
  const osc = (t, type, f, a, peak, d, node, glide) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(glide ?? f, t); if (glide) o.frequency.exponentialRampToValueAtTime(f, t + 0.08); o.connect(env(t, a, peak, d, node)); o.start(t); o.stop(t + a + d + 0.05); return o; };
  const nz = (t, f, q, a, peak, d, type = 'bandpass', node = out) => { const s = ctx.createBufferSource(); s.buffer = white; const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b); b.connect(env(t, a, peak, d, node)); s.start(t, Math.random() * 0.5); s.stop(t + a + d + 0.05); };
  const kick = (t, p = 0.9) => { const o = ctx.createOscillator(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14); o.connect(env(t, 0.003, p, 0.32)); o.start(t); o.stop(t + 0.4); };
  const snare = (t, p = 0.45) => { nz(t, 1800, 0.8, 0.002, p, 0.18); osc(t, 'triangle', 190, 0.002, p * 0.5, 0.08); };
  const hat = (t, p = 0.12) => nz(t, 8000, 1.2, 0.001, p, 0.045, 'highpass');
  const clap = (t, p = 0.35) => { for (const o of [0, 0.012, 0.024]) nz(t + o, 1400, 1.5, 0.001, p, 0.09); };
  const pluck = (t, f, p = 0.22, d = 0.5) => { osc(t, 'triangle', f, 0.002, p, d); osc(t, 'sine', f * 2, 0.002, p * 0.35, d * 0.5); nz(t, f * 3, 2, 0.001, p * 0.25, 0.03); };
  const bowed = (t, f, len, p = 0.12, from) => {          // 拉弦：锯齿波 + 低通 + 颤音，可以从上一个音滑过来
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(from || f, t); if (from) o.frequency.exponentialRampToValueAtTime(f, t + 0.12);
    const v = ctx.createOscillator(); v.frequency.value = 5.5; const vg = ctx.createGain(); vg.gain.value = f * 0.012; v.connect(vg); vg.connect(o.frequency);
    const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f * 2.2; b.Q.value = 1.2;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(p, t + 0.09); g.gain.setValueAtTime(p, t + len * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(b); b.connect(g); g.connect(out); o.start(t); v.start(t); o.stop(t + len + 0.05); v.stop(t + len + 0.05);
  };
  const voice = (t, f, len, p = 0.1, from) => {          // 像人声的长音：锯齿波过两个共振峰（“啊”）
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(from || f, t); if (from) o.frequency.exponentialRampToValueAtTime(f, t + 0.18);
    const v = ctx.createOscillator(); v.frequency.value = 5; const vg = ctx.createGain(); vg.gain.value = f * 0.018; v.connect(vg); vg.connect(o.frequency);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(p, t + 0.15); g.gain.setValueAtTime(p, t + len * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    for (const [ff, q, a] of [[800, 6, 1], [1200, 7, 0.6], [2600, 8, 0.25]]) { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = ff; b.Q.value = q; const bg = ctx.createGain(); bg.gain.value = a; o.connect(b); b.connect(bg); bg.connect(g); }
    g.connect(out); o.start(t); v.start(t); o.stop(t + len + 0.05); v.stop(t + len + 0.05);
  };
  const chord = (t, ms, len, p = 0.05, type = 'triangle') => ms.forEach((m) => { osc(t, type, hz(m), 0.03, p, len); osc(t, type, hz(m) * 1.003, 0.03, p * 0.6, len); });
  const power = (t, m, len) => { for (const x of [m, m + 7, m + 12]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(x); o.connect(env(t, 0.005, 0.5, len, distIn)); o.start(t); o.stop(t + len + 0.05); } };

  // 每一种：拍速、一小节几个十六分音符、每一步做什么
  const K = {
    rock: { bpm: 120, steps: 32, fn(s, t, b) { const st = s % 16; if (st === 0 || st === 8 || st === 10) kick(t); if (st === 4 || st === 12) snare(t, 0.5); if (s % 2 === 0) hat(t, 0.1); if (s % 4 === 0) power(t, [40, 40, 43, 45, 40, 40, 47, 45][Math.floor(s / 4)], b * 0.9); } },
    rap: { bpm: 90, steps: 32, fn(s, t, b) { const st = s % 16; const sw = s % 2 ? b * 0.12 : 0; if (st === 0 || st === 7 || st === 10) kick(t, 1); if (st === 4 || st === 12) snare(t, 0.6); hat(t + sw, s % 4 === 2 ? 0.14 : 0.08); if (st === 0 || st === 10) osc(t, 'sine', hz([33, 33, 36, 31][Math.floor(s / 8)]), 0.01, 0.4, b * 3); if (s === 0) chord(t, [57, 60, 64], b * 14, 0.025); if (s === 16) chord(t, [55, 59, 62], b * 14, 0.025); } },
    folk: { bpm: 76, steps: 32, mel: [[0, 69, 4], [4, 72, 2], [6, 74, 2], [8, 76, 6], [14, 74, 2], [16, 72, 4], [20, 69, 2], [22, 67, 2], [24, 69, 8]], fn(s, t, b) { const n = this.mel.find((x) => x[0] === s); if (n) { const i = this.mel.indexOf(n); bowed(t, hz(n[1]), n[2] * b * 1.02, 0.11, i ? hz(this.mel[i - 1][1]) : 0); } if (s % 8 === 0) pluck(t, hz(45 + PENT[(s / 8) % 5]), 0.16, 1.2); if (s === 0) osc(t, 'sine', hz(45), 0.4, 0.05, b * 30); } },
    pop: { bpm: 112, steps: 64, mel: [[0, 76, 2], [2, 76, 2], [4, 79, 4], [8, 76, 2], [10, 74, 2], [12, 72, 4], [16, 74, 2], [18, 74, 2], [20, 76, 4], [24, 74, 8], [32, 72, 2], [34, 72, 2], [36, 76, 4], [40, 79, 2], [42, 81, 2], [44, 79, 4], [48, 76, 4], [52, 74, 4], [56, 72, 8]], fn(s, t, b) { const st = s % 16; if (st % 4 === 0) kick(t, 0.6); if (st === 4 || st === 12) clap(t); if (s % 2 === 1) hat(t, 0.06); if (s % 16 === 0) chord(t, [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]][s / 16], b * 15, 0.035); const n = this.mel.find((x) => x[0] === s); if (n) osc(t, 'square', hz(n[1]), 0.01, 0.035, n[2] * b * 0.9); } },
    lyrics: { bpm: 72, steps: 32, fn(s, t, b) { const ch = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]][Math.floor(s / 8)]; if (s % 2 === 0) { const m = ch[[0, 1, 2, 3, 2, 1, 2, 3][(s / 2) % 8]]; osc(t, 'sine', hz(m), 0.004, 0.12, 1.6); osc(t, 'sine', hz(m) * 2, 0.004, 0.03, 0.6); } if (s % 8 === 0) osc(t, 'sine', hz(ch[0] - 12), 0.01, 0.12, b * 8); } },
    xintianyou: { bpm: 60, steps: 32, mel: [[0, 69, 6, 64], [6, 76, 2], [8, 74, 8, 76], [16, 72, 4], [20, 69, 4], [24, 67, 8, 69]], fn(s, t, b) { const n = this.mel.find((x) => x[0] === s); if (n) voice(t, hz(n[1]), n[2] * b, 0.1, n[3] ? hz(n[3]) : 0); } },
    pingtan: { bpm: 96, steps: 32, mel: [69, 72, 74, 76, 74, 72, 69, 67, 69, 72, 69, 67, 64, 67, 69, 69], fn(s, t, b) { if (s % 2 === 0) { const m = this.mel[(s / 2) % 16]; pluck(t, hz(m), 0.2, 0.45); if (s % 4 === 0) pluck(t + b * 0.5, hz(m - 12), 0.1, 0.3); } if (s % 8 === 0) pluck(t, hz(45), 0.12, 0.9); } },
    opera: { bpm: 100, steps: 32, mel: [[8, 81, 3], [11, 79, 1], [12, 76, 4], [16, 79, 2], [18, 81, 2], [20, 84, 6], [26, 81, 2], [28, 79, 4]], fn(s, t, b) { if (s < 8) { if ([0, 2, 4, 5, 6].includes(s)) nz(t, 2400, 6, 0.001, 0.35, 0.04); if (s === 7) { nz(t, 600, 0.6, 0.002, 0.25, 1.4); nz(t, 4500, 0.8, 0.002, 0.08, 1.2); } } const n = this.mel.find((x) => x[0] === s); if (n) bowed(t, hz(n[1]), n[2] * b, 0.08); if (s >= 8 && s % 4 === 0) nz(t, 2400, 6, 0.001, 0.18, 0.04); } },
  };

  let kind = null, step = 0, next = 0, timer = 0, gen = 0;
  const beats = new Set();
  const sched = () => {
    const k = K[kind]; if (!k) return;
    const b = 60 / k.bpm / 4;          // 一个十六分音符
    while (next < ctx.currentTime + 0.12) {
      k.fn(step, next, b * 4 / 4 * 1, b);
      if (step % 4 === 0) { const at = next, i = step / 4, my = gen, kd = kind; setTimeout(() => { if (my === gen) beats.forEach((f) => f(i, kd)); }, Math.max(0, (at - ctx.currentTime) * 1000)); }
      step = (step + 1) % k.steps; next += b;
    }
  };
  // 注意：K 里的 fn(s, t, b) 用到的 b 是“一拍”的长度
  for (const k of Object.values(K)) { const f = k.fn; k.fn = function (s, t, _x, b16) { return f.call(this, s, t, b16 * 4); }; }

  // 真录音：先解码成 AudioBuffer，循环播放；拍子按量好的速度和第一拍的位置推（rec[k] = { url, bpm, beat0 }）
  const bufs = {};
  const loadRec = (k) => (bufs[k] ||= fetch(rec[k].url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => ctx.decodeAudioData(b)).catch(() => null));
  for (const k of Object.keys(rec)) loadRec(k);
  let src = null, recT0 = 0, recTimer = 0;
  const stopSrc = (fade) => { if (!src) return; const s = src; src = null; clearInterval(recTimer); try { s.stop(ctx.currentTime + fade + 0.05); } catch (e) { /* 已停 */ } };
  const playRec = (k, my) => loadRec(k).then((buf) => {
    if (my !== gen) return;
    if (!buf) { if (K[k]) { step = 0; next = ctx.currentTime + 0.06; clearInterval(timer); timer = setInterval(sched, 25); sched(); } return; }          // 没加载到：有合成的就用合成的顶上
    stopSrc(0.05);
    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.connect(out); s.start(); src = s; recT0 = ctx.currentTime;
    const { bpm, beat0 = 0 } = rec[k]; if (!bpm) return;
    let last = -1;
    recTimer = setInterval(() => {
      if (my !== gen) return;
      const t = (ctx.currentTime - recT0) % buf.duration, i = Math.floor(((t - beat0) * bpm) / 60);
      if (i !== last && i >= 0) { last = i; beats.forEach((f) => f(i, k)); }
      if (i < last) last = i;
    }, 20);
  });

  const M = {
    kinds: Object.keys(K),
    get kind() { return kind; },
    play(k, { muffle = false, vol = 0.55 } = {}) {
      if (ctx.state === 'suspended') ctx.resume();
      M.setMuffle(muffle);
      if (kind === k) { out.gain.setTargetAtTime(vol, ctx.currentTime, 0.2); return; }
      if (rec[k]) { gen++; kind = k; clearInterval(timer); out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(vol, ctx.currentTime, 0.05); playRec(k, gen); return; }
      stopSrc(0.05);
      gen++; kind = k; step = 0; next = ctx.currentTime + 0.06;
      out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(vol, ctx.currentTime, 0.05);
      clearInterval(timer); timer = setInterval(sched, 25); sched();
    },
    stop(fade = 0.5) { gen++; kind = null; clearInterval(timer); stopSrc(fade); out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(0, ctx.currentTime, fade / 4); },
    cut() { M.stop(0.04); },
    setMuffle(on) { lp.frequency.setTargetAtTime(on ? 650 : 18000, ctx.currentTime, 0.15); },
    duck(on) { out.gain.setTargetAtTime(kind ? (on ? 0.22 : 0.55) : 0, ctx.currentTime, 0.25); },
    onBeat(f) { beats.add(f); return () => beats.delete(f); },
    dispose() { M.stop(0.05); beats.clear(); },
  };
  return M;
}
