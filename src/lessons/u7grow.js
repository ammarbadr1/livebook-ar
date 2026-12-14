// 英语 九年级上册 Unit 7 · Section B 阅读《Chopin: A Great Inspiration》第 5 段 · 读到哪，书里就长出哪（试做）。
// 不切换场景：就在打开的这本课本上（和别的科目一样，书还在、能转、能看），第 66–67 页。
// 朗读（本机合成，以后换课本原录音）读到哪个词，书上那个词亮起来；读到一个说得出样子的短语，一根细线从那几个字
// 拉到右页上，那样东西从纸里长出来（先是墨色，再长成真的颜色），它的那几个字印在它脚下的纸上——字和东西一一对上：
//   Polish folk music → 拉琴、吹风笛、跳舞的人；a kind of music → 旁边还有别的音乐（宫廷里的两个人），这只是其中一种；
//   that some people looked down on → 一块高台从纸里长起来，上面的人往下看，看的正是那一种（从句挑出是哪一种）；
//   it was seen as too simple and common → 那一圈人灰下去、矮下去；
//   But it became … Chopin’s music → 肖邦和钢琴长出来，民间的旋律一串串飘进钢琴，那一圈人重新有了颜色；
//   His use of … caused people to see it as a valuable art form → 钢琴推出一圈光，那一圈人被托上台座，高台上的人改成平视、鼓掌。
// 每句读完，时间慢下来定格：动作停在半截，这一句说的东西亮着、别的淡下去，书上这一句也亮着，镜头转到另一边看。
import * as THREE from 'three';

const AUD = '/audio/yingyu-9s/u7a/local/holo/';
const WORDS = {"page": 74, "words": [{"w": "Polish", "b": [188, 1402, 276, 1448], "s": 0.0, "e": 0.96}, {"w": "folk", "b": [288, 1402, 345, 1448], "s": 0.96, "e": 1.24}, {"w": "music", "b": [357, 1402, 441, 1448], "s": 1.24, "e": 1.64}, {"w": "was", "b": [453, 1402, 508, 1448], "s": 1.64, "e": 2.02}, {"w": "a", "b": [520, 1402, 536, 1448], "s": 2.02, "e": 2.12}, {"w": "kind", "b": [548, 1402, 610, 1448], "s": 2.12, "e": 2.32}, {"w": "of", "b": [622, 1402, 652, 1448], "s": 2.32, "e": 2.46}, {"w": "music", "b": [664, 1402, 748, 1448], "s": 2.46, "e": 2.74}, {"w": "that", "b": [760, 1402, 813, 1448], "s": 2.74, "e": 3.06}, {"w": "some", "b": [825, 1402, 899, 1448], "s": 3.06, "e": 3.38}, {"w": "people", "b": [911, 1402, 1005, 1448], "s": 3.38, "e": 3.72}, {"w": "looked", "b": [1017, 1402, 1113, 1448], "s": 3.72, "e": 4.0}, {"w": "down", "b": [1125, 1402, 1203, 1448], "s": 4.0, "e": 4.22}, {"w": "on", "b": [1215, 1402, 1250, 1448], "s": 4.22, "e": 4.46}, {"w": "at", "b": [188, 1446, 214, 1492], "s": 4.46, "e": 4.58}, {"w": "the", "b": [227, 1446, 272, 1492], "s": 4.58, "e": 4.66}, {"w": "time—it", "b": [285, 1446, 406, 1492], "s": 4.66, "e": 5.82}, {"w": "was", "b": [419, 1446, 475, 1492], "s": 5.82, "e": 5.96}, {"w": "seen", "b": [489, 1446, 553, 1492], "s": 5.96, "e": 6.26}, {"w": "as", "b": [566, 1446, 596, 1492], "s": 6.26, "e": 6.52}, {"w": "too", "b": [610, 1446, 656, 1492], "s": 6.52, "e": 6.8}, {"w": "simple", "b": [669, 1446, 766, 1492], "s": 6.8, "e": 7.36}, {"w": "and", "b": [780, 1446, 831, 1492], "s": 7.36, "e": 7.68}, {"w": "common.", "b": [845, 1446, 980, 1492], "s": 7.68, "e": 8.04}, {"w": "But", "b": [994, 1446, 1046, 1492], "s": 8.3, "e": 8.86}, {"w": "it", "b": [1059, 1446, 1079, 1492], "s": 8.86, "e": 8.96}, {"w": "became", "b": [1093, 1446, 1203, 1492], "s": 8.96, "e": 9.26}, {"w": "an", "b": [1216, 1446, 1250, 1492], "s": 9.26, "e": 9.48}, {"w": "important", "b": [188, 1491, 327, 1537], "s": 9.48, "e": 9.94}, {"w": "characteristic", "b": [339, 1491, 530, 1537], "s": 9.94, "e": 10.84}, {"w": "of", "b": [542, 1491, 571, 1537], "s": 10.84, "e": 11.42}, {"w": "Chopin’s", "b": [584, 1491, 712, 1537], "s": 11.42, "e": 11.98}, {"w": "music.", "b": [725, 1491, 819, 1537], "s": 11.98, "e": 12.42}, {"w": "His", "b": [831, 1491, 880, 1537], "s": 12.78, "e": 13.3}, {"w": "use", "b": [892, 1491, 940, 1537], "s": 13.3, "e": 13.54}, {"w": "of", "b": [952, 1491, 981, 1537], "s": 13.54, "e": 13.72}, {"w": "Polish", "b": [994, 1491, 1083, 1537], "s": 13.72, "e": 14.1}, {"w": "folk", "b": [1095, 1491, 1152, 1537], "s": 14.1, "e": 14.44}, {"w": "music", "b": [1165, 1491, 1249, 1537], "s": 14.44, "e": 14.86}, {"w": "caused", "b": [188, 1535, 283, 1581], "s": 14.86, "e": 15.4}, {"w": "people", "b": [291, 1535, 384, 1581], "s": 15.4, "e": 15.76}, {"w": "to", "b": [393, 1535, 420, 1581], "s": 15.76, "e": 15.94}, {"w": "see", "b": [428, 1535, 473, 1581], "s": 15.94, "e": 16.16}, {"w": "it", "b": [481, 1535, 501, 1581], "s": 16.16, "e": 16.34}, {"w": "as", "b": [509, 1535, 538, 1581], "s": 16.34, "e": 16.64}, {"w": "a", "b": [547, 1535, 563, 1581], "s": 16.64, "e": 16.74}, {"w": "valuable", "b": [571, 1535, 689, 1581], "s": 16.74, "e": 17.2}, {"w": "art", "b": [698, 1535, 734, 1581], "s": 17.2, "e": 17.52}, {"w": "form.", "b": [743, 1535, 819, 1581], "s": 17.52, "e": 17.82}]};          // 第 5 段：每个词在书页图上的框（1450×2048 像素）和朗读里的起止时间
const LEFT = 74, RIGHT = 75;          // 课本页（PDF 页序号）：66、67 页
const SENT = [[0, 23], [24, 32], [33, 48]];
const V3 = THREE.Vector3;

export default {
  id: 'u7grow',
  fig: 'Section B 1b',
  title: 'Chopin: A Great Inspiration（读到哪，长到哪）',
  flow: 'explore',
  ask: 'What is the power of music?',
  need: '读到哪，书里就长出哪；读完一句，定格。',
  conclusion: { crops: [{ page: 74, rect: [60, 360, 470, 570] }], quote: 'His use of Polish folk music caused people to see it as a valuable art form.', src: '课本 · Unit 7 Section B' },

  create({ aim }) {
    const root = new THREE.Group();
    const Wd = new THREE.Group(); root.add(Wd);          // 里面用世界的尺寸（书高 2）：第一帧按书的缩放换算
    let ui = null, dead = false, ready = false, S1 = 1; const ORIGIN = new THREE.Vector3();
    const now = () => performance.now() / 1000;
    const clamp01 = (x) => Math.min(1, Math.max(0, x));
    const back = (k) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * (k - 1) ** 3 + c1 * (k - 1) ** 2; };
    const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
    const M = (color, rough = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
    const solid = (m) => { m.castShadow = true; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const bk = () => globalThis.__lb?.book;
    // 课本页图上的一点（1450×2048 像素）→ Wd 里的坐标
    const pageAt = (page, x, y, lift = 0.002) => { const b = bk(); const w = b.pageToWorld(page, (x * b.PW) / 1450, (y * b.PH) / 2048, lift); const v = w.sub(ORIGIN); v.y = Math.max(v.y, 0.002); return v; };          // 相对活页摆放的原点（世界尺寸）；纸面比原点低一点的地方垫平（差不到 1 毫米）

    // ── 一个人（用简单的形体拼，比例真实、亚光）
    const SKIN = 0xe9c3a2;
    const person = ({ kind = 'man', coat = 0x2e3a5a, skirt = 0xb3262e, shirt = 0xf4efe6, hat = null, hair = 0x3b2a1e, h = 0.26, gown = false } = {}) => {
      const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
      const add = (geo, mat, x, y, z) => { const m = solid(new THREE.Mesh(geo, mat)); m.position.set(x, y, z); body.add(m); return m; };
      const legs = h * 0.46, torso = h * 0.3;
      if (kind === 'woman') {
        const sk = add(new THREE.CylinderGeometry(h * 0.07, gown ? h * 0.26 : h * 0.2, legs, 20), M(skirt), 0, legs / 2, 0);
        if (!gown) { const ap = add(new THREE.CylinderGeometry(h * 0.072, h * 0.15, legs * 0.85, 16, 1, true, -0.7, 1.4), M(0xf6f1e4), 0, legs * 0.48, 0.002); ap.material.side = THREE.DoubleSide; }
        g.userData.skirt = sk;
      } else {
        for (const s of [-1, 1]) { add(new THREE.CylinderGeometry(h * 0.04, h * 0.036, legs, 10), M(kind === 'noble' ? 0x2a2a30 : 0x3a3a46), s * h * 0.045, legs / 2, 0); add(new THREE.BoxGeometry(h * 0.075, h * 0.05, h * 0.11), M(0x2b211a), s * h * 0.045, h * 0.025, h * 0.015); }
      }
      add(new THREE.CylinderGeometry(h * 0.075, h * 0.085, torso, 16), M(coat), 0, legs + torso / 2, 0);
      if (kind !== 'noble') add(new THREE.CylinderGeometry(h * 0.05, h * 0.07, torso * 0.5, 12), M(shirt), 0, legs + torso * 0.85, 0.004);
      const arms = [];
      for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * h * 0.1, legs + torso * 0.92, 0); const sl = solid(new THREE.Mesh(new THREE.CylinderGeometry(h * 0.028, h * 0.032, torso * 0.95, 10), M(kind === 'noble' ? coat : shirt))); sl.position.y = -torso * 0.45; a.add(sl); const hd = solid(new THREE.Mesh(new THREE.SphereGeometry(h * 0.027, 10, 8), M(SKIN))); hd.position.y = -torso * 0.95; a.add(hd); a.rotation.z = s * 0.12; body.add(a); arms.push(a); }
      add(new THREE.CylinderGeometry(h * 0.025, h * 0.03, h * 0.05, 10), M(SKIN), 0, legs + torso + h * 0.02, 0);
      const head = add(new THREE.SphereGeometry(h * 0.075, 20, 16), M(SKIN), 0, legs + torso + h * 0.11, 0);
      if (hat === 'folk') { add(new THREE.CylinderGeometry(h * 0.11, h * 0.11, h * 0.012, 18), M(0x2b2520), 0, legs + torso + h * 0.17, 0); add(new THREE.CylinderGeometry(h * 0.06, h * 0.068, h * 0.05, 14), M(0x2b2520), 0, legs + torso + h * 0.2, 0); }
      else if (hat === 'top') { add(new THREE.CylinderGeometry(h * 0.09, h * 0.09, h * 0.01, 16), M(0x18181c), 0, legs + torso + h * 0.17, 0); add(new THREE.CylinderGeometry(h * 0.058, h * 0.058, h * 0.12, 14), M(0x18181c), 0, legs + torso + h * 0.23, 0); }
      else if (hat === 'wreath') { const wr = add(new THREE.TorusGeometry(h * 0.07, h * 0.018, 8, 18), M(0xd43b3b), 0, legs + torso + h * 0.16, 0); wr.rotation.x = Math.PI / 2; add(new THREE.SphereGeometry(h * 0.078, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), M(hair), 0, legs + torso + h * 0.115, -0.002); }
      else add(new THREE.SphereGeometry(h * 0.079, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), M(hair), 0, legs + torso + h * 0.118, -0.003);
      g.userData = { ...g.userData, body, arms, head, h };
      return g;
    };
    const violin = (p) => { const h = p.userData.h; const v = solid(new THREE.Mesh(new THREE.BoxGeometry(h * 0.17, h * 0.07, h * 0.38), M(0x7a3b16, 0.5))); v.position.set(-h * 0.1, h * 0.76, h * 0.16); v.rotation.set(0.3, 0.4, 0.6); p.userData.body.add(v); const bow = solid(new THREE.Mesh(new THREE.CylinderGeometry(h * 0.01, h * 0.01, h * 0.5, 4), M(0x3a2a1a))); bow.position.set(h * 0.17, h * 0.78, h * 0.25); bow.rotation.z = 1.2; p.userData.body.add(bow); p.userData.bow = bow; };
    const pipes = (p) => { const h = p.userData.h; const bag = solid(new THREE.Mesh(new THREE.SphereGeometry(h * 0.17, 14, 12), M(0xd9c7a2))); bag.position.set(h * 0.12, h * 0.68, h * 0.16); p.userData.body.add(bag); for (const [dx, l] of [[0.08, 0.42], [0.2, 0.34]]) { const pp = solid(new THREE.Mesh(new THREE.CylinderGeometry(h * 0.02, h * 0.02, h * l, 6), M(0x3a2a1a))); pp.position.set(h * dx, h * 0.8, 0); pp.rotation.z = -0.5; p.userData.body.add(pp); } p.userData.bag = bag; };

    // ── 会长出来的东西：从纸里长出来（先是墨色，再长成真的颜色），脚下一圈纸的波纹
    const INK = new THREE.Color(0x26221e);
    const GROW = [];
    const growable = (obj) => { const mats = []; obj.traverse((o) => { if (o.isMesh) { const m = o.material = o.material.clone(); mats.push({ m, c: m.color.clone() }); } }); obj.visible = false; obj.scale.set(1, 0.001, 1); return { obj, mats, t: -1, dur: 1.1, delay: 0, grey: 0, greyTo: 0, dim: 0, dimTo: 0, warm: 0, warmTo: 0 }; };
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x2a2520, transparent: true, opacity: 0, depthWrite: false });
    const ripples = [];
    const ripple = (pos, r = 0.18) => { const m = new THREE.Mesh(new THREE.RingGeometry(0.96, 1, 64), ringMat.clone()); m.rotation.x = -Math.PI / 2; m.position.copy(pos).add(new V3(0, 0.004, 0)); m.userData = { t0: now(), r }; m.raycast = () => {}; m.userData.noFrame = true; Wd.add(m); ripples.push(m); };
    const startGrow = (g, delay = 0) => { g.t = 0; g.delay = delay; g.obj.visible = true; ripple(g.obj.position.clone(), g.ring || 0.16); };
    // 印在东西脚下纸上的那几个字（和书上的印刷字一个颜色）
    const printed = (text, { size = 0.05, italic = false } = {}) => { const c = document.createElement('canvas'), x = c.getContext('2d'); const f = `${italic ? 'italic ' : ''}600 64px Georgia, "Times New Roman", serif`; x.font = f; const w = Math.ceil(x.measureText(text).width) + 24; c.width = w; c.height = 92; x.font = f; x.fillStyle = '#2a2520'; x.textBaseline = 'middle'; x.fillText(text, 12, 48); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry((size * w) / 92, size), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.raycast = () => {}; m.userData = { noFrame: true, a: 0, aTo: 0 }; Wd.add(m); return m; };
    const PRINTS = [];
    const print = (text, pos, opts) => { const m = printed(text, opts); m.position.copy(pos).add(new V3(0, 0.003, 0)); m.userData.aTo = 1; PRINTS.push(m); return m; };
    // 从书上那几个字拉到东西那里的一根细线（画出来，再慢慢退）
    const THREADS = [];
    const thread = (from, to, { color = 0xd99a2b, keep = false } = {}) => { const mid = from.clone().lerp(to, 0.5); mid.y = Math.max(from.y, to.y) + 0.28; const curve = new THREE.QuadraticBezierCurve3(from, mid, to); const geo = new THREE.TubeGeometry(curve, 60, 0.0035, 6, false); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, depthWrite: false })); m.raycast = () => {}; m.userData.noFrame = true; geo.setDrawRange(0, 0); Wd.add(m); const th = { m, t0: now(), keep, n: geo.index ? geo.index.count : geo.attributes.position.count }; THREADS.push(th); return th; };
    // 书上一串词的中心
    const wordsAt = (i0, i1) => { const ws = WORDS.words.slice(i0, i1 + 1); const x0 = Math.min(...ws.map((w) => w.b[0])), x1 = Math.max(...ws.map((w) => w.b[2])), y0 = Math.min(...ws.map((w) => w.b[1])), y1 = Math.max(...ws.map((w) => w.b[3])); return pageAt(LEFT, (x0 + x1) / 2, (y0 + y1) / 2, 0.004); };

    // ── 这一段要长出来的东西（位置第一帧按右页上的点放）
    const OBJ = {};
    const build = () => {
      const fb = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.55, 2.02), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, colorWrite: false, depthWrite: false })); fb.position.set(0, 0.29, -0.02); fb.raycast = () => {}; Wd.add(fb);          // 取景用：整个对开页（看不见）
      // 民间音乐：拉琴、吹风笛、两对跳舞的人，站在右页靠前的纸上
      const band = new THREE.Group(); band.position.copy(pageAt(RIGHT, 520, 1380)); Wd.add(band);
      const couples = [];
      for (const [x, z, r] of [[-0.14, 0.03, 0], [0.13, 0.07, 1.3]]) { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = r; const w = person({ kind: 'woman', coat: 0x7a1f26, skirt: 0xc8323a, hat: 'wreath', hair: 0x6a4428 }); w.position.set(0.045, 0, 0); w.rotation.y = -Math.PI / 2; const m = person({ kind: 'man', coat: 0x26355e, hat: 'folk' }); m.position.set(-0.045, 0, 0); m.rotation.y = Math.PI / 2; c.add(w, m); c.userData = { w, m }; band.add(c); couples.push(c); }
      const fiddler = person({ kind: 'man', coat: 0x4a3a28, hat: 'folk' }); violin(fiddler); fiddler.position.set(-0.08, 0, -0.17); band.add(fiddler);
      const piper = person({ kind: 'man', coat: 0x5a4632, shirt: 0xe9e1d0, hat: 'folk' }); pipes(piper); piper.position.set(0.09, 0, -0.16); band.add(piper);
      OBJ.band = band; OBJ.couples = couples; OBJ.fiddler = fiddler; OBJ.piper = piper;
      OBJ.gBand = [...couples, fiddler, piper].map((p) => { const g = growable(p); GROW.push(g); return g; });
      // 另一种音乐：宫廷里两个人拉琴（右页靠右）
      const court = new THREE.Group(); court.position.copy(pageAt(RIGHT, 1130, 1500)); Wd.add(court);
      const rug = solid(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.008, 0.16), M(0x6b2e3a, 0.9))); rug.position.y = 0.004; court.add(rug);
      for (const x of [-0.06, 0.06]) { const p = person({ kind: 'noble', coat: 0x2c2c38, hair: 0xd8d4cc, h: 0.22 }); violin(p); p.position.set(x, 0.008, 0); p.rotation.y = -0.4; court.add(p); }
      OBJ.court = court; OBJ.gCourt = growable(court); OBJ.gCourt.ring = 0.2; GROW.push(OBJ.gCourt);
      // 高台：一块石台从纸里长起来，上面三个人往下看
      const terr = new THREE.Group(); terr.position.copy(pageAt(RIGHT, 1080, 760)); Wd.add(terr);
      const TH = 0.34;
      const block = solid(new THREE.Mesh(new THREE.BoxGeometry(0.46, TH, 0.26), M(0xe1d6c2, 0.85))); block.position.y = TH / 2; terr.add(block);
      for (let i = 0; i <= 12; i++) { const bal = solid(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.007, 0.06, 6), M(0xf0e8d8))); bal.position.set(-0.21 + i * 0.035, TH + 0.03, 0.12); terr.add(bal); }
      const rail = solid(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.016), M(0xf0e8d8))); rail.position.set(0, TH + 0.064, 0.12); terr.add(rail);
      const nobles = [person({ kind: 'noble', coat: 0x1f2230, hat: 'top', h: 0.24 }), person({ kind: 'woman', coat: 0x6f5a8a, skirt: 0x8a72a8, gown: true, hair: 0x8a6a3a, h: 0.24 }), person({ kind: 'noble', coat: 0x2a3326, hat: 'top', h: 0.24 })];
      nobles.forEach((p, i) => { p.position.set(-0.13 + i * 0.13, TH, 0.0); p.rotation.y = -0.45; terr.add(p); });
      OBJ.terr = terr; OBJ.nobles = nobles; OBJ.gTerr = growable(terr); OBJ.gTerr.ring = 0.3; OBJ.gTerr.dur = 1.3; GROW.push(OBJ.gTerr);
      // 往下看的视线
      OBJ.gazeMat = new THREE.MeshBasicMaterial({ color: 0x3a2f24, transparent: true, opacity: 0, depthWrite: false });
      OBJ.gazes = nobles.map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), OBJ.gazeMat); m.raycast = () => {}; m.userData.noFrame = true; Wd.add(m); return m; });
      // 肖邦和钢琴（右页靠后靠左）
      const chopin = new THREE.Group(); chopin.position.copy(pageAt(RIGHT, 430, 760)); Wd.add(chopin);
      const pianoBody = (() => { const s = new THREE.Shape(); s.moveTo(-0.12, 0); s.lineTo(0.12, 0); s.lineTo(0.12, 0.2); s.bezierCurveTo(0.12, 0.34, 0.0, 0.37, -0.03, 0.29); s.bezierCurveTo(-0.07, 0.22, -0.12, 0.25, -0.12, 0.17); s.lineTo(-0.12, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 1 }); g.rotateX(-Math.PI / 2); return g; })();
      const piano = solid(new THREE.Mesh(pianoBody, M(0x141416, 0.35))); piano.position.y = 0.09; chopin.add(piano);
      for (const [x, z] of [[-0.1, -0.02], [0.1, -0.02], [0.0, -0.27]]) { const lg = solid(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.007, 0.09, 8), M(0x141416, 0.35))); lg.position.set(x, 0.045, z); chopin.add(lg); }
      const keys = solid(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.01, 0.035), M(0xf6f2e8, 0.5))); keys.position.set(0, 0.14, 0.02); chopin.add(keys);
      const lid = solid(new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.2, 0.27), M(0x141416, 0.35))); lid.position.set(-0.08, 0.23, -0.12); lid.rotation.z = 0.5; chopin.add(lid);
      const ch = person({ kind: 'noble', coat: 0x2b2420, hair: 0x5a3a22, h: 0.25 }); ch.position.set(0, 0.0, 0.13); ch.rotation.y = Math.PI; ch.userData.arms.forEach((a) => { a.rotation.x = -1.0; }); chopin.add(ch);
      const bench = solid(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.05), M(0x3a2a1e))); bench.position.set(0, 0.03, 0.14); chopin.add(bench);
      chopin.rotation.y = 0.5;
      OBJ.chopin = chopin; OBJ.gChopin = growable(chopin); OBJ.gChopin.ring = 0.22; GROW.push(OBJ.gChopin);
      // 旋律：一串音符从那一圈人飘进钢琴
      const noteTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#2a2520'; x.font = 'bold 54px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('♪', 32, 34); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
      OBJ.notes = Array.from({ length: 10 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteTex, transparent: true, opacity: 0, depthWrite: false })); s.scale.setScalar(0.06); Wd.add(s); return s; });
      // 台座：那一圈人被托起来
      const ped = new THREE.Group(); ped.position.copy(band.position); Wd.add(ped);
      const col = solid(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 1, 32), M(0xece4d4, 0.6))); col.position.y = 0.5; ped.add(col);
      const top = solid(new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.02, 48), M(0xe8dcc0, 0.6))); top.position.y = 1.0; ped.add(top);
      const rim = solid(new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.01, 8, 64), M(0xc9a24a, 0.3, { metalness: 0.7 }))); rim.rotation.x = Math.PI / 2; rim.position.y = 1.01; ped.add(rim);
      ped.scale.set(1, 0.001, 1); ped.visible = false; OBJ.ped = ped;
      OBJ.lift = 0; OBJ.liftTo = 0; OBJ.LIFT = 0.4;
      OBJ.push = -1;
      OBJ.pushRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.006, 8, 64), new THREE.MeshBasicMaterial({ color: 0xc9a24a, transparent: true, opacity: 0, depthWrite: false })); OBJ.pushRing.rotation.x = Math.PI / 2; OBJ.pushRing.position.y = 0.05; OBJ.pushRing.raycast = () => {}; OBJ.pushRing.userData.noFrame = true; Wd.add(OBJ.pushRing);
      // 书上正在读的词：荧光笔；定格时这一句亮着
      OBJ.hiMat = new THREE.MeshBasicMaterial({ color: 0xffd400, transparent: true, opacity: 0, depthWrite: false });
      OBJ.hi = new THREE.Mesh(new THREE.BufferGeometry(), OBJ.hiMat); OBJ.hi.raycast = () => {}; OBJ.hi.userData.noFrame = true; Wd.add(OBJ.hi);
      OBJ.sentMat = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0, depthWrite: false });
      OBJ.sent = new THREE.Mesh(new THREE.BufferGeometry(), OBJ.sentMat); OBJ.sent.raycast = () => {}; OBJ.sent.userData.noFrame = true; Wd.add(OBJ.sent);
    };
    const quadGeo = (boxes, pad = 4) => { const pos = []; for (const b of boxes) { const a = pageAt(LEFT, b[0] - pad, b[1] - pad, 0.0025), c = pageAt(LEFT, b[2] + pad, b[1] - pad, 0.0025), d = pageAt(LEFT, b[2] + pad, b[3] + pad, 0.0025), e = pageAt(LEFT, b[0] - pad, b[3] + pad, 0.0025); pos.push(...a.toArray(), ...c.toArray(), ...d.toArray(), ...a.toArray(), ...d.toArray(), ...e.toArray()); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); return g; };

    // ── 读到哪个词，做什么
    const BEATS = [
      { at: 0, run: () => { thread(wordsAt(0, 2), OBJ.band.position.clone().add(new V3(0, 0.42, 0))); OBJ.gBand.forEach((g, i) => startGrow(g, 0.45 + i * 0.15)); setTimeout(() => print('Polish folk music', OBJ.band.position.clone().add(new V3(-0.2, 0, 0.3))), 900); } },
      { at: 5, run: () => { thread(wordsAt(4, 7), OBJ.court.position.clone().add(new V3(0, 0.36, 0))); startGrow(OBJ.gCourt, 0.45); setTimeout(() => print('a kind of music', OBJ.court.position.clone().add(new V3(-0.13, 0, 0.16)), { size: 0.04 }), 800); } },
      { at: 9, run: () => { thread(wordsAt(8, 10), OBJ.terr.position.clone().add(new V3(0, 0.72, 0))); startGrow(OBJ.gTerr, 0.45); } },
      { at: 11, run: () => { S.gazeTo = 1; setTimeout(() => { const a = OBJ.terr.position.clone().add(new V3(-0.1, 0, 0.32)), b = OBJ.band.position.clone().add(new V3(0.05, 0, -0.32)); const m = print('that some people looked down on', a.lerp(b, 0.5), { size: 0.04, italic: true }); m.rotation.z = Math.atan2(-(b.z - a.z), b.x - a.x) * 0 + 0.55; }, 500); } },
      { at: 18, run: () => { OBJ.gBand.forEach((g) => { g.greyTo = 1; }); S.shrinkTo = 0.86; } },
      { at: 29, run: () => { thread(wordsAt(31, 32), OBJ.chopin.position.clone().add(new V3(0, 0.55, 0))); startGrow(OBJ.gChopin, 0.45); setTimeout(() => print('Chopin’s music', OBJ.chopin.position.clone().add(new V3(-0.15, 0, 0.3)), { size: 0.045 }), 900); } },
      { at: 30, run: () => { S.notesTo = 1; OBJ.gBand.forEach((g) => { g.greyTo = 0; }); S.shrinkTo = 1; } },
      { at: 39, run: () => { OBJ.push = 0; } },
      { at: 42, run: () => { OBJ.ped.visible = true; OBJ.liftTo = 1; OBJ.gBand.forEach((g) => { g.warmTo = 1; }); S.lookUp = 1; } },
      { at: 46, run: () => { print('a valuable art form', OBJ.band.position.clone().add(new V3(-0.22, 0, 0.42)), { size: 0.05 }); } },
    ];
    const SUBJ = [() => [OBJ.gBand, OBJ.gTerr], () => [OBJ.gChopin, OBJ.gBand], () => [OBJ.gBand, OBJ.gTerr, OBJ.gChopin]];

    // ── 状态
    const S = { mode: 'idle', si: 0, wi: -1, bi: 0, ts: 1, tsTo: 1, t: 0, gaze: 0, gazeTo: 0, shrink: 1, shrinkTo: 1, notes: 0, notesTo: 0, lookUp: 0 };
    const audio = new Audio(); audio.preload = 'auto'; audio.src = AUD + 'p5.m4a';
    let fake = null;
    const tNow = () => (fake ? fake.t : audio.currentTime);
    let btn = null;
    const setBtn = () => { if (!btn) return; btn.textContent = S.mode === 'idle' ? '▶ 朗读第 5 段（空格）' : S.mode === 'play' ? '❚❚ 定格（空格）' : S.si < SENT.length - 1 ? '▶ 接着读（空格）' : '↺ 从头再读'; };
    const resetAll = () => { for (const g of GROW) { g.t = -1; g.obj.visible = false; g.obj.scale.set(1, 0.001, 1); g.grey = g.greyTo = g.dim = g.dimTo = g.warm = g.warmTo = 0; } for (const m of PRINTS) Wd.remove(m); PRINTS.length = 0; for (const th of THREADS) Wd.remove(th.m); THREADS.length = 0; S.gaze = S.gazeTo = 0; S.shrink = S.shrinkTo = 1; S.notes = S.notesTo = 0; S.lookUp = 0; OBJ.lift = OBJ.liftTo = 0; OBJ.ped.visible = false; OBJ.ped.scale.set(1, 0.001, 1); OBJ.push = -1; S.bi = 0; S.wi = -1; S.si = 0; };
    const play = () => { if (S.mode === 'idle') { resetAll(); S.mode = 'play'; S.ts = S.tsTo = 1; try { audio.currentTime = 0; } catch {} audio.play().catch(() => { fake = { t: 0 }; }); } setBtn(); };
    const freeze = () => { S.mode = 'freeze'; S.tsTo = 0; audio.pause(); if (fake) fake.paused = true; const [a, b] = SENT[S.si]; OBJ.sent.geometry.dispose(); OBJ.sent.geometry = quadGeo(WORDS.words.slice(a, b + 1).map((w) => w.b), 5); const subj = SUBJ[S.si](); for (const g of GROW) g.dimTo = g.t >= 0 && !subj.includes(g) ? 1 : 0; aim?.([0.5, 0.6, 0.62]); setBtn(); };
    const resume = () => { if (S.mode !== 'freeze') return; if (S.si >= SENT.length - 1) { S.mode = 'idle'; aim?.([0, 0.74, 0.67]); play(); return; } S.mode = 'play'; S.tsTo = 1; S.si++; for (const g of GROW) g.dimTo = 0; aim?.([0, 0.74, 0.67]); if (fake) fake.paused = false; else audio.play().catch(() => { fake = { t: audio.currentTime }; }); setBtn(); };
    const toggle = () => { if (S.mode === 'idle') play(); else if (S.mode === 'play') freeze(); else resume(); };
    const onKey = (e) => { if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return; if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } };
    addEventListener('keydown', onKey);

    return {
      group: root, card: false, place: 'spread', scale: 1.15,
      size: { w: 0.5, d: 0.34, h: 0.1 },
      view: { elev: 48, azim: 0, lookY: 0.15, margin: 1.0 },
      mount(u) { ui = u; btn = document.createElement('button'); btn.className = 'btn'; btn.style.cssText = 'font-size:15px;padding:10px 16px;border-radius:12px;cursor:pointer'; btn.onclick = toggle; u.controls?.append(btn); setBtn(); u.status?.('按空格（或上面的按钮）开始朗读第 5 段：读到哪，书里就长出哪；每句读完定格。'); },
      dispose() { dead = true; removeEventListener('keydown', onKey); audio.pause(); audio.src = ''; },
      update(dtReal) {
        if (dead) return;
        if (!ready) { const b = bk(), A = globalThis.__lb?.live?.active; if (!b || !A?.to || A.inst?.group !== root) return; S1 = A.s; ORIGIN.copy(A.to); Wd.scale.setScalar(1 / S1); build(); ready = true; aim?.([0, 0.74, 0.67]); }          // 按活页最后摆好的位置和缩放算（打开时它正从书上的那一处飞过来、放大，不能用当时的世界坐标）
        S.ts += (S.tsTo - S.ts) * Math.min(1, dtReal * (S.tsTo < S.ts ? 2.2 : 4)); const dt = dtReal * S.ts; S.t += dt; const t = S.t;
        // 读到哪
        if (S.mode === 'play') {
          if (fake && !fake.paused) fake.t += dtReal;
          const tt = tNow(), ws = WORDS.words; let wi = -1; for (let i = 0; i < ws.length; i++) if (tt >= ws[i].s - 0.02) wi = i;
          if (wi !== S.wi && wi >= 0) { S.wi = wi; OBJ.hi.geometry.dispose(); OBJ.hi.geometry = quadGeo([ws[wi].b], 3); }
          while (S.bi < BEATS.length && wi >= BEATS[S.bi].at) { BEATS[S.bi].run(); S.bi++; }
          const [, endW] = SENT[S.si]; if (wi >= endW && tt >= ws[endW].e + 0.15) freeze();
        }
        OBJ.hiMat.opacity += ((S.mode === 'play' ? 0.42 : 0) - OBJ.hiMat.opacity) * Math.min(1, dtReal * 6);
        OBJ.sentMat.opacity += ((S.mode === 'freeze' ? 0.3 : 0) - OBJ.sentMat.opacity) * Math.min(1, dtReal * 3);
        // 长出来
        for (const g of GROW) {
          if (g.t >= 0 && g.t < 1) { if (g.delay > 0) g.delay -= dt; else g.t = Math.min(1, g.t + dt / g.dur); }
          const k = g.t < 0 ? 0 : g.t; if (g.t >= 0) g.obj.scale.set(1, Math.max(0.001, back(clamp01(k))), 1);
          g.grey += (g.greyTo - g.grey) * Math.min(1, dt * 2); g.dim += (g.dimTo - g.dim) * Math.min(1, dtReal * 2.5); g.warm += (g.warmTo - g.warm) * Math.min(1, dt * 1.5);
          const ink = 1 - clamp01((k - 0.25) / 0.6);          // 先是墨色，长着长着出了颜色
          for (const { m, c } of g.mats) { m.color.copy(c).lerp(INK, ink * 0.9).lerp(new THREE.Color(0.6, 0.6, 0.6), g.grey * 0.7).lerp(new THREE.Color(0.86, 0.84, 0.8), g.dim * 0.55); m.emissive.setRGB(1, 0.85, 0.55).multiplyScalar(g.warm * 0.06); }
        }
        // 纸的波纹
        for (let i = ripples.length - 1; i >= 0; i--) { const m = ripples[i], a = now() - m.userData.t0; if (a > 1.2) { Wd.remove(m); ripples.splice(i, 1); continue; } const r = m.userData.r * (0.3 + a * 1.1); m.scale.setScalar(r); m.material.opacity = 0.5 * (1 - a / 1.2); }
        // 印上去的字淡进来
        for (const m of PRINTS) { m.userData.a += (m.userData.aTo - m.userData.a) * Math.min(1, dtReal * 2.5); m.material.opacity = m.userData.a * 0.92; }
        // 细线：画出来、留一会儿、退掉
        for (let i = THREADS.length - 1; i >= 0; i--) { const th = THREADS[i], a = now() - th.t0; th.m.geometry.setDrawRange(0, Math.floor(th.n * clamp01(a / 0.45))); th.m.material.opacity = a < 1.8 ? 0.95 : Math.max(0, 0.95 - (a - 1.8) / 0.8); if (a > 2.7 && !th.keep) { Wd.remove(th.m); th.m.geometry.dispose(); THREADS.splice(i, 1); } }
        if (!OBJ.band) return;
        // 跳舞、拉琴、风笛
        OBJ.couples.forEach((c, i) => { c.rotation.y += dt * (1.7 + i * 0.3); c.userData.w.position.y = Math.abs(Math.sin(t * 5.2 + i)) * 0.018; c.userData.m.position.y = Math.abs(Math.sin(t * 5.2 + i + 0.6)) * 0.018; const sk = c.userData.w.userData.skirt; if (sk) sk.scale.set(1 + Math.sin(t * 10.4) * 0.07, 1, 1 + Math.cos(t * 10.4) * 0.07); c.userData.m.userData.arms.forEach((a, j) => { a.rotation.z = (j ? 1 : -1) * (0.5 + Math.sin(t * 5.2) * 0.3); }); c.userData.w.userData.arms.forEach((a, j) => { a.rotation.z = (j ? 1 : -1) * (0.9 + Math.sin(t * 5.2 + 1) * 0.25); }); });
        if (OBJ.fiddler.userData.bow) OBJ.fiddler.userData.bow.position.x = OBJ.fiddler.userData.h * 0.17 + Math.sin(t * 8) * 0.02;
        OBJ.fiddler.userData.body.rotation.z = Math.sin(t * 2.6) * 0.06; OBJ.piper.userData.body.rotation.z = Math.sin(t * 2.6 + 1) * 0.05; OBJ.piper.userData.bag.scale.setScalar(1 + Math.sin(t * 6) * 0.08);
        // 被看不起：矮下去
        S.shrink += (S.shrinkTo - S.shrink) * Math.min(1, dt * 2); for (const g of OBJ.gBand) if (g.t >= 1) g.obj.scale.setScalar(S.shrink);
        // 视线
        S.gaze += (S.gazeTo - S.gaze) * Math.min(1, dt * 2.5); OBJ.gazeMat.opacity = S.gaze * 0.55;
        if (S.gaze > 0.01) OBJ.nobles.forEach((p, i) => { const a = new V3(0, p.userData.h * 0.9, 0.02); p.localToWorld(a); Wd.worldToLocal(a); const b = OBJ.band.position.clone().add(new V3((i - 1) * 0.1, 0.16 + OBJ.lift * OBJ.LIFT, 0)); OBJ.gazes[i].geometry.dispose(); OBJ.gazes[i].geometry = new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 6, 0.0025, 5, false); });
        // 音符：从那一圈人飘进钢琴
        S.notes += (S.notesTo - S.notes) * Math.min(1, dt * 2);
        if (S.notes > 0.01) { const a = OBJ.band.position.clone().add(new V3(0, 0.3 + OBJ.lift * OBJ.LIFT, 0)), c = OBJ.chopin.position.clone().add(new V3(0, 0.3, 0)), m = a.clone().lerp(c, 0.5).add(new V3(0, 0.3, 0)); const cv = new THREE.QuadraticBezierCurve3(a, m, c); OBJ.notes.forEach((s, i) => { const k = (t * 0.22 + i / OBJ.notes.length) % 1; s.position.copy(cv.getPoint(k)); s.material.opacity = S.notes * Math.sin(k * Math.PI) * 0.9; }); }
        // 推：钢琴推出一圈光，到高台
        if (OBJ.push >= 0) { OBJ.push = Math.min(1, OBJ.push + dt / 1.2); const p = OBJ.chopin.position.clone().lerp(OBJ.terr.position, ease(OBJ.push)); OBJ.pushRing.position.copy(p).add(new V3(0, 0.12, 0)); OBJ.pushRing.scale.setScalar(0.6 + OBJ.push * 1.6); OBJ.pushRing.material.opacity = (1 - OBJ.push) * 0.9; if (OBJ.push >= 1) OBJ.push = -1; } else OBJ.pushRing.material.opacity = 0;
        // 托起来
        OBJ.lift += (OBJ.liftTo - OBJ.lift) * Math.min(1, dt * 1.1); OBJ.ped.scale.set(1, Math.max(0.001, OBJ.lift * OBJ.LIFT), 1); OBJ.band.position.y = OBJ.ped.position.y + OBJ.lift * (OBJ.LIFT + 0.02);
        if (S.lookUp) OBJ.nobles.forEach((p, i) => { p.userData.arms.forEach((a, j) => { a.rotation.x = -1.2 - Math.abs(Math.sin(t * 6 + i)) * 0.4; a.rotation.z = (j ? 1 : -1) * 0.25; }); });
      },
      debug: {
        get S() { return S; },
        get at() { return { mode: S.mode, si: S.si, wi: S.wi }; },
        play, freeze, resume,
        qa: [
          { name: '书上', run: () => {}, wait: 2 },
          { name: '读第 5 段第一句', run: () => play(), wait: 11 },
          { name: '接着读', run: () => resume(), wait: 6 },
          { name: '接着读最后一句', run: () => resume(), wait: 9 },
        ],
      },
    };
  },
};
