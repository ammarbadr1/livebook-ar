// 英语听说“走进课文”共用的一套：
//   projectedRoom：把一张按单点透视画的场景（走廊、礼堂），从画它的那个眼睛位置投影到一个真的盒子空间上（地面、两面墙、天花板、尽头的墙）。
//                  从原来的位置看和原画一模一样；镜头一动（子弹时间绕一点、呼吸一点），墙、地面、尽头会按真的透视错开，空间是立体的。
//   person：一个人（重新打光的手绘半身图），按图的轮廓鼓起来有体积（顶点按柔化的轮廓往前推），会呼吸、头会轻微动，换姿势时淡入淡出。
//   handMic：第一人称手里的话筒（挂在镜头上），说话时抬起来、指示灯亮。
//   voiceIn / chat / speak：开口——浏览器的语音识别；老师自己填的 API（OpenAI 兼容）让课文里的人接话；没有对应原录音的话用浏览器朗读。
import * as THREE from 'three';
import { assetUrl } from './assetUrl.js';

const V3 = THREE.Vector3;

export function loadTex(url, srgb = true) { const t = new THREE.TextureLoader().load(assetUrl(url)); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; return t; }

// ── 投影贴图的房间
// eye：画这张画的眼睛位置；fov：画的竖直视角；box：{ w 宽, h 高, d 深（到尽头那面墙）, y0 地面高度 }
export function projectedRoom(scene, { tex, eye, fov = 50, aspect = 16 / 9, box }) {
  const pc = new THREE.PerspectiveCamera(fov, aspect, 0.05, 200); pc.position.copy(eye); pc.lookAt(eye.x, eye.y, eye.z - 10); pc.updateMatrixWorld(true); pc.updateProjectionMatrix();
  const PV = new THREE.Matrix4().multiplyMatrices(pc.projectionMatrix, pc.matrixWorldInverse);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: tex }, uPV: { value: PV }, uTint: { value: new THREE.Color(1, 1, 1) }, uDim: { value: 1 }, uSat: { value: 1 } },
    transparent: true, depthWrite: true, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D uMap; uniform mat4 uPV; uniform vec3 uTint; uniform float uDim; uniform float uSat; varying vec3 vW;
      void main(){ vec4 p = uPV * vec4(vW, 1.0); vec2 uv = clamp(p.xy / max(p.w, 1e-4) * 0.5 + 0.5, vec2(0.001), vec2(0.999));
        vec4 c = texture2D(uMap, uv); if (c.a < 0.04) discard; float g = dot(c.rgb, vec3(0.3, 0.59, 0.11)); vec3 cc = mix(vec3(g) * vec3(0.9, 0.96, 1.06), c.rgb, uSat); gl_FragColor = vec4(cc * uTint * uDim, c.a); }`,
  });
  const g = new THREE.Group(); scene.add(g);
  const { w, h, d } = box, y0 = box.y0 ?? 0, cx = eye.x, z0 = eye.z;
  const plane = (pw, ph, pos, rot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), mat); m.position.copy(pos); m.rotation.set(...rot); g.add(m); return m; };
  const L = d + 2;          // 墙往镜头后面多伸一点，镜头退一点时也不会露底
  plane(w, L, new V3(cx, y0, z0 - d / 2 + 1), [-Math.PI / 2, 0, 0]);          // 地面
  plane(w, L, new V3(cx, y0 + h, z0 - d / 2 + 1), [Math.PI / 2, 0, 0]);          // 天花板
  plane(L, h, new V3(cx - w / 2, y0 + h / 2, z0 - d / 2 + 1), [0, Math.PI / 2, 0]);          // 左墙
  plane(L, h, new V3(cx + w / 2, y0 + h / 2, z0 - d / 2 + 1), [0, -Math.PI / 2, 0]);          // 右墙
  const end = plane(w, h, new V3(cx, y0 + h / 2, z0 - d), [0, 0, 0]);          // 尽头那面墙（窗是透明的）
  return { group: g, mat, end, pc };
}

// ── 从图的轮廓算柔和的法线和“鼓起来”的深度
function shapeFrom(tex) {
  return new Promise((done) => {
    const run = () => {
      const img = tex.image, w = 160, h = Math.round((160 * img.height) / img.width), c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d', { willReadFrequently: true }); x.filter = 'blur(7px)'; x.drawImage(img, 0, 0, w, h); x.filter = 'none';
      const d = x.getImageData(0, 0, w, h).data, a = (i, j) => d[(Math.min(h - 1, Math.max(0, j)) * w + Math.min(w - 1, Math.max(0, i))) * 4 + 3] / 255;
      const nC = document.createElement('canvas'); nC.width = w; nC.height = h; const nx2 = nC.getContext('2d'); const o = nx2.createImageData(w, h);
      const dC = document.createElement('canvas'); dC.width = w; dC.height = h; const dx2 = dC.getContext('2d'); const od = dx2.createImageData(w, h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const nx = (a(i - 1, j) - a(i + 1, j)) * 2.4, ny = (a(i, j + 1) - a(i, j - 1)) * 2.4, l = Math.hypot(nx, ny, 1), k = (j * w + i) * 4;
        o.data[k] = ((nx / l) * 0.5 + 0.5) * 255; o.data[k + 1] = ((ny / l) * 0.5 + 0.5) * 255; o.data[k + 2] = ((1 / l) * 0.5 + 0.5) * 255; o.data[k + 3] = 255;
        const v = Math.sqrt(a(i, j)) * 255; od.data[k] = od.data[k + 1] = od.data[k + 2] = v; od.data[k + 3] = 255;
      }
      nx2.putImageData(o, 0, 0); dx2.putImageData(od, 0, 0);
      const nt = new THREE.CanvasTexture(nC); nt.colorSpace = THREE.NoColorSpace; const dt = new THREE.CanvasTexture(dC); dt.colorSpace = THREE.NoColorSpace;
      done({ n: nt, d: dt });
    };
    if (tex.image?.width) run(); else { const iv = setInterval(() => { if (tex.image?.width) { clearInterval(iv); run(); } }, 60); }
  });
}

// ── 一个人：每个姿势一张图，同一个比例，腰对在同一点；有体积、呼吸、头轻微动、换姿势淡入淡出
// fig：{ name: { w, h, waist, head:[x,y] } }（像素）；H：腰到头顶的高度（米）
export function person({ base, names, fig, key, H = 0.86, relief = 0.09, light = {} }) {
  const g = new THREE.Group(), poses = {};
  const kpx = H / fig[`${key}_talk`].h;
  const L = { amb: new THREE.Color(...(light.amb || [0.86, 0.84, 0.82])), key: new THREE.Color(...(light.key || [0.5, 0.47, 0.42])), dir: new V3(...(light.dir || [-0.4, 0.5, 0.75])).normalize() };
  for (const name of names) {
    const f = fig[`${key}_${name}`]; if (!f) continue;
    const w = f.w * kpx, h = f.h * kpx, tex = loadTex(`${base}${key}_${name}.webp`);
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, nmap: { value: null }, dmap: { value: null }, uRelief: { value: 0 }, uAmb: { value: L.amb.clone() }, uKey: { value: L.key.clone() }, uKeyDir: { value: L.dir }, uRim: { value: new THREE.Color(0, 0, 0) }, uA: { value: 0 }, uT: { value: 0 }, uHead: { value: new THREE.Vector2(f.head[0], 1 - f.head[1]) }, uTalk: { value: 0 } },
      transparent: true, depthWrite: false,
      vertexShader: `uniform sampler2D dmap; uniform float uRelief; uniform float uT; uniform vec2 uHead; uniform float uTalk; varying vec2 vUv;
        void main(){ vUv = uv; vec3 p = position; float dd = texture2D(dmap, uv).r; p.z += dd * uRelief;
          float hw = smoothstep(uHead.y - 0.28, uHead.y - 0.02, uv.y);          // 头和肩以上：轻轻地点头、转一点
          p.x += hw * (sin(uT * 0.9) * 0.006 + sin(uT * 2.3) * 0.002 * uTalk);
          p.y += hw * (sin(uT * 1.3) * 0.003 + abs(sin(uT * 4.1)) * 0.004 * uTalk);
          p.y += sin(uT * 1.6) * 0.004 * smoothstep(0.2, 0.6, uv.y);          // 呼吸
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }`,
      fragmentShader: `uniform sampler2D map; uniform sampler2D nmap; uniform vec3 uAmb; uniform vec3 uKey; uniform vec3 uKeyDir; uniform vec3 uRim; uniform float uA; varying vec2 vUv;
        void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.5 || uA < 0.01) discard;
          vec3 n = texture2D(nmap, vUv).xyz * 2.0 - 1.0; n = normalize(n + vec3(0.0, 0.0, 0.0001));
          float nl = max(dot(n, uKeyDir), 0.0) * 0.6 + 0.4; float edge = pow(clamp(1.0 - n.z, 0.0, 1.0), 1.6);
          vec3 col = c.rgb * (uAmb + uKey * nl) + uRim * edge * 0.5;
          float waist = smoothstep(0.02, 0.22, vUv.y);
          gl_FragColor = vec4(col, waist * uA); }`,
    });
    shapeFrom(tex).then(({ n, d }) => { mat.uniforms.nmap.value = n; mat.uniforms.dmap.value = d; mat.uniforms.uRelief.value = relief; });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 40, 56), mat); m.position.set((0.5 - f.waist) * w, h / 2, 0); m.renderOrder = 5; m.frustumCulled = false; g.add(m);
    poses[name] = { m, a: 0, aTo: 0 };
  }
  const P = { group: g, poses, cur: null, talk: 0, frozen: false, t: Math.random() * 10 };
  P.pose = (name) => { if (!poses[name]) name = poses.talk ? 'talk' : Object.keys(poses)[0]; if (P.cur === name) return; for (const [k, o] of Object.entries(poses)) o.aTo = k === name ? 1 : 0; if (P.cur == null) for (const o of Object.values(poses)) o.a = o.aTo; P.cur = name; };
  P.update = (dt) => {
    if (!P.frozen) P.t += dt;
    for (const o of Object.values(poses)) { o.a += (o.aTo - o.a) * Math.min(1, dt * 30); const u = o.m.material.uniforms; u.uA.value = o.a; u.uT.value = P.t; u.uTalk.value = P.talk; o.m.visible = o.a > 0.01; }
  };
  P.setLight = (amb, key, rim) => { for (const o of Object.values(poses)) { const u = o.m.material.uniforms; if (amb) u.uAmb.value.copy(amb); if (key) u.uKey.value.copy(key); if (rim) u.uRim.value.copy(rim); } };
  return P;
}

// ── 第一人称手里的话筒（挂在镜头上）
export function handMic(camera, scene) {
  if (!camera.parent) scene.add(camera);
  const g = new THREE.Group(); camera.add(g);
  const dark = new THREE.MeshStandardMaterial({ color: 0x1d1d22, roughness: 0.35, metalness: 0.6 });
  const grilleTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#5a5c64'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#d6d8de'; x.lineWidth = 1.4; for (let i = 0; i < 128; i += 6) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 128); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(128, i); x.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.034, 32, 24), new THREE.MeshStandardMaterial({ map: grilleTex, roughness: 0.4, metalness: 0.7 }));
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 32), dark); ring.position.y = -0.03;
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.014, 0.2, 32), dark); handle.position.y = -0.135;
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.004, 12, 8), new THREE.MeshBasicMaterial({ color: 0x441111 })); led.position.set(0, -0.08, 0.02);
  const mic = new THREE.Group(); mic.add(head, ring, handle, led);
  // 拿着话筒的手（校服袖口 + 手）
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, 0.26, 24), new THREE.MeshStandardMaterial({ color: 0x2f5fb8, roughness: 0.8 })); sleeve.position.set(0.02, -0.33, 0.05); sleeve.rotation.x = 0.25;
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.051, 0.051, 0.03, 24), new THREE.MeshStandardMaterial({ color: 0xf2f2f0, roughness: 0.8 })); cuff.position.set(0.018, -0.21, 0.02); cuff.rotation.x = 0.25;
  const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 24, 16), new THREE.MeshStandardMaterial({ color: 0xe8c3a6, roughness: 0.7 })); hand.scale.set(1, 1.35, 0.9); hand.position.set(0.012, -0.17, 0.012);
  g.add(mic, sleeve, cuff, hand);
  const lamp = new THREE.PointLight(0xfff2e0, 0.6, 1.2); lamp.position.set(-0.3, 0.3, 0.4); g.add(lamp);
  const rest = new V3(0.16, -0.12, -0.42), up = new V3(0.11, -0.07, -0.36);
  g.position.copy(rest); g.rotation.set(0.12, 0.35, -0.1);
  const M = { group: g, on: false, t: 0 };
  M.update = (dt, t) => { const to = M.on ? up : rest; g.position.lerp(to.clone().add(new V3(Math.sin(t * 1.1) * 0.004, Math.sin(t * 1.7) * 0.003, 0)), Math.min(1, dt * 5)); led.material.color.setHex(M.on ? (Math.sin(t * 8) > 0 ? 0xff3a3a : 0xaa1818) : 0x441111); };
  M.setVisible = (v) => { g.visible = v; };
  return M;
}

// ── 开口：浏览器的语音识别（Chrome / Edge）
export function voiceIn({ lang = 'en-US' } = {}) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const V = { supported: !!SR, rec: null, on: false };
  V.start = ({ onInterim, onFinal, onEnd } = {}) => {
    if (!SR) { onEnd?.(''); return false; }
    try { V.rec?.abort(); } catch {}
    const r = new SR(); r.lang = lang; r.interimResults = true; r.maxAlternatives = 1; V.rec = r; V.on = true; let fin = '';
    r.onresult = (e) => { let s = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t; else s += t; } onInterim?.((fin + ' ' + s).trim()); };
    r.onerror = () => {};
    r.onend = () => { V.on = false; if (fin) onFinal?.(fin.trim()); onEnd?.(fin.trim()); };
    try { r.start(); } catch { V.on = false; return false; }
    return true;
  };
  V.stop = () => { try { V.rec?.stop(); } catch {} };
  return V;
}

// ── 课文里的人接话：老师自己填的 API（OpenAI 兼容），存在本机；没填就不用
const AIK = 'livebook.english.ai';
export const aiConf = () => { try { return JSON.parse(localStorage.getItem(AIK) || 'null'); } catch { return null; } };
export const aiReady = () => { const c = aiConf(); return !!(c && c.key && c.base); };
export async function chat(messages, { maxTokens = 90 } = {}) {
  const c = aiConf(); if (!c?.key || !c?.base) return null;
  try {
    const r = await fetch(c.base.replace(/\/$/, '') + '/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${c.key}` }, body: JSON.stringify({ model: c.model || 'gpt-4o-mini', messages, max_tokens: maxTokens, temperature: 0.7 }) });
    if (!r.ok) return null; const j = await r.json(); return j.choices?.[0]?.message?.content?.trim() || null;
  } catch { return null; }
}
// AI 设置：一个小齿轮，老师自己填 API 地址、key、模型（存在这台电脑的浏览器里，不上传）
export function aiPanel(root) {
  const b = document.createElement('button'); b.className = 'im-gear'; b.textContent = 'AI 对话'; root.append(b);
  const p = document.createElement('div'); p.className = 'im-ai'; p.hidden = true;
  p.innerHTML = '<div class="t">让课文里的人接学生的话（可选）</div><label>API 地址<input class="b" placeholder="https://…/v1"></label><label>API key<input class="k" type="password" autocomplete="off"></label><label>对话模型<input class="m" placeholder="gpt-4o-mini"></label><label>识别模型（听学生说话）<input class="st" placeholder="whisper-1"></label><div class="r"><button class="s">保存</button><button class="c">清除</button></div><div class="n">只存在这台电脑的浏览器里。不填也能用：原录音、子弹时间、老师点选都照常。</div>';
  root.append(p);
  const c = aiConf() || {}; p.querySelector('.b').value = c.base || ''; p.querySelector('.m').value = c.model || ''; p.querySelector('.st').value = c.stt || '';
  b.onclick = () => { p.hidden = !p.hidden; };
  p.querySelector('.s').onclick = () => { const v = { base: p.querySelector('.b').value.trim(), key: p.querySelector('.k').value.trim() || (aiConf()?.key || ''), model: p.querySelector('.m').value.trim(), stt: p.querySelector('.st').value.trim() }; localStorage.setItem(AIK, JSON.stringify(v)); p.querySelector('.k').value = ''; p.hidden = true; b.classList.toggle('on', aiReady()); };
  p.querySelector('.c').onclick = () => { localStorage.removeItem(AIK); p.querySelector('.k').value = ''; b.classList.remove('on'); };
  b.classList.toggle('on', aiReady());
  return { button: b, panel: p, remove: () => { b.remove(); p.remove(); } };
}
// ── 录一句、交给老师自己填的 API 去识别（国内网络下浏览器自带识别常常用不了，这条路更稳）
export function recorder() {
  const R = { on: false, mr: null, chunks: [], supported: !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder) };
  R.start = async () => { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); R.stream = st; R.chunks = []; const mr = new MediaRecorder(st); R.mr = mr; mr.ondataavailable = (e) => R.chunks.push(e.data); mr.start(); R.on = true; };
  R.stop = () => new Promise((done) => { if (!R.mr || R.mr.state === 'inactive') { R.on = false; done(null); return; } R.mr.onstop = () => { R.stream?.getTracks().forEach((t) => t.stop()); R.on = false; done(new Blob(R.chunks, { type: R.mr.mimeType || 'audio/webm' })); }; R.mr.stop(); });
  return R;
}
export async function transcribe(blob) {
  const c = aiConf(); if (!c?.key || !c?.base || !blob) return null;
  const fd = new FormData(); fd.append('file', blob, 'speech.webm'); fd.append('model', c.stt || 'whisper-1'); fd.append('language', 'en');
  try { const r = await fetch(c.base.replace(/\/$/, '') + '/audio/transcriptions', { method: 'POST', headers: { Authorization: `Bearer ${c.key}` }, body: fd }); if (!r.ok) return null; const j = await r.json(); return (j.text || '').trim() || null; } catch { return null; }
}
// 学生开口：填了 API 就录音交给 API 识别；没填就用浏览器自带的识别；都不行，就由老师点学生说的那一句
export function talker() {
  const SRok = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  const vi = voiceIn(), rc = recorder();
  const T = { on: false, cb: {} };
  Object.defineProperty(T, 'supported', { get: () => (aiReady() ? rc.supported : SRok) });
  T.start = async ({ onInterim, onFinal, onEnd } = {}) => {
    const fin = onFinal || onEnd; T.on = true; T.cb = { onInterim, fin };
    if (aiReady() && rc.supported) { try { await rc.start(); onInterim?.('…'); } catch { T.on = false; fin?.(''); } }
    else if (SRok) vi.start({ onInterim, onEnd: (s) => { T.on = false; fin?.(s); } });
    else { T.on = false; fin?.(''); }
  };
  T.stop = async () => {
    if (!T.on) return;
    if (rc.on) { const b = await rc.stop(); T.cb.onInterim?.('（识别中…）'); const s = await transcribe(b); T.on = false; T.cb.fin?.(s || ''); }
    else vi.stop();
  };
  return T;
}
// 浏览器朗读（课本原录音里没有的话才用）
export function speak(text, { female = false, onEnd } = {}) {
  const ss = window.speechSynthesis; if (!ss) { onEnd?.(); return; }
  const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.95;
  const vs = ss.getVoices().filter((v) => /en[-_]/i.test(v.lang)); const pick = vs.find((v) => (female ? /female|samantha|karen|zira|jenny|aria/i : /male|daniel|alex|guy|david|fred/i).test(v.name)) || vs[0]; if (pick) u.voice = pick;
  u.onend = () => onEnd?.(); ss.cancel(); ss.speak(u);
}

export const IM_CSS = `
.im-sub{position:absolute;left:0;right:0;bottom:0;z-index:4;pointer-events:none;padding:13vh 8vw 6.6vh;text-align:center;background:linear-gradient(to top,rgba(18,14,10,.72) 0%,rgba(18,14,10,.42) 40%,rgba(18,14,10,0) 100%);transition:opacity .4s}
.im-sub.off{opacity:0}
.im-sub .who{font:600 clamp(12px,1vw,15px)/1.4 "PingFang SC",sans-serif;letter-spacing:.14em;color:rgba(255,232,196,.92);text-transform:uppercase;margin-bottom:8px}
.im-sub .en{font:400 clamp(22px,2vw,34px)/1.55 Georgia,serif;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.6);min-height:1.55em}
.im-sub .en.hide{opacity:0}
.im-sub .gap{display:inline-block;min-width:3.6em;height:.18em;margin:0 .2em;vertical-align:.12em;border-radius:3px;background:linear-gradient(90deg,rgba(255,206,120,.15),rgba(255,206,120,.95),rgba(255,206,120,.15));box-shadow:0 0 14px rgba(255,190,110,.9)}
.im-sub .k{color:#ffd27a}
.im-sub .you{color:#bfe3ff}
.im-hint{position:absolute;left:50%;bottom:2.2vh;transform:translateX(-50%);z-index:5;font:500 13px/1 "PingFang SC",sans-serif;color:rgba(255,242,224,.75);letter-spacing:.06em;pointer-events:none;white-space:nowrap;text-shadow:0 1px 6px rgba(0,0,0,.55)}
.im-talk{position:absolute;right:4vw;bottom:15vh;z-index:6;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none;opacity:0;transition:opacity .3s}
.im-talk.on{opacity:1;pointer-events:auto}
.im-talk button{border:1px solid rgba(255,226,180,.55);background:rgba(40,28,18,.5);color:#fff2da;font:600 15px/1 "PingFang SC",sans-serif;padding:12px 20px;border-radius:24px;cursor:pointer;backdrop-filter:blur(6px)}
.im-talk button.rec{background:rgba(200,40,40,.75);border-color:#ffb0a0}
.im-talk .heard{font:italic 400 clamp(16px,1.3vw,22px)/1.3 Georgia,serif;color:#cfeaff;text-shadow:0 1px 8px rgba(0,0,0,.6);max-width:40vw;text-align:right}
.im-picks{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;max-width:46vw}
.im-picks button{font:500 14px/1.2 Georgia,serif;padding:8px 14px}
.im-gear{position:absolute;right:16px;top:58px;z-index:7;border:1px solid rgba(255,255,255,.25);background:rgba(20,16,12,.35);color:rgba(255,255,255,.7);font:500 12px "PingFang SC",sans-serif;padding:6px 10px;border-radius:14px;cursor:pointer}
.im-gear.on{color:#bff0c8;border-color:rgba(160,240,180,.6)}
.im-ai{position:absolute;right:16px;top:92px;z-index:8;width:300px;padding:14px;border-radius:12px;background:rgba(24,20,16,.92);color:#f3eadb;font:13px/1.5 "PingFang SC",sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.im-ai .t{font-weight:600;margin-bottom:8px}
.im-ai label{display:block;margin:6px 0}
.im-ai input{display:block;width:100%;margin-top:3px;padding:6px 8px;border-radius:6px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff}
.im-ai .r{display:flex;gap:8px;margin-top:8px}
.im-ai .r button{flex:1;padding:6px;border-radius:6px;border:0;cursor:pointer}
.im-ai .n{margin-top:8px;color:rgba(243,234,219,.6);font-size:12px}
.im-paper{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 50%,#fffaf0 0%,#f6ecd8 60%,#efe2c8 100%)}
.im-credit{position:absolute;left:24px;bottom:8px;z-index:5;font:11px "PingFang SC",sans-serif;color:rgba(255,255,255,.45);pointer-events:none}
`;
