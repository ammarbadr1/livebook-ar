// 英语 九年级上册 Unit 7 · Section B 阅读《Chopin: A Great Inspiration》第 5 段 · 沙盘试做。
// 课本第 66–67 页摊在书桌上，右页上立着一块真的 3D 沙盘（底座侧面是土层的断面）。
// 按空格开始朗读（本机合成的朗读，以后换课本原录音）：读到哪，沙盘就建到哪——
//   Polish folk music：地面铺开、村舍升起、乐手和跳舞的人落下来，开始跳；
//   that some people looked down on：庄园升起，阳台上三个人，视线从高处落到乐手身上；
//   But it became … Chopin’s music：肖邦和钢琴升起来，民间的旋律一串串飘进钢琴；
//   caused people to see it as a valuable art form：乐手站的那块地被抬起来，高过阳台，阳台上的人改成抬头看。
// 每句读完，时间慢下来定格：人停在半个动作里，镜头慢慢绕着沙盘转，书上这一句亮着；空格接着读。
import * as THREE from 'three';
import { englishWorld } from './kit/englishWorld.js';
import { openBook } from './kit/openBook.js';
import { createSfx } from './kit/sfx.js';
import { assetUrl } from './kit/assetUrl.js';
import { rockMat, worldUV } from './kit/strata.js';

const AUD = '/audio/yingyu-9s/u7a/local/holo/';
const WORDS = {"p5": {"page": 74, "words": [{"w": "Polish", "b": [188, 1402, 276, 1448], "s": 0.0, "e": 0.96}, {"w": "folk", "b": [288, 1402, 345, 1448], "s": 0.96, "e": 1.24}, {"w": "music", "b": [357, 1402, 441, 1448], "s": 1.24, "e": 1.64}, {"w": "was", "b": [453, 1402, 508, 1448], "s": 1.64, "e": 2.02}, {"w": "a", "b": [520, 1402, 536, 1448], "s": 2.02, "e": 2.12}, {"w": "kind", "b": [548, 1402, 610, 1448], "s": 2.12, "e": 2.32}, {"w": "of", "b": [622, 1402, 652, 1448], "s": 2.32, "e": 2.46}, {"w": "music", "b": [664, 1402, 748, 1448], "s": 2.46, "e": 2.74}, {"w": "that", "b": [760, 1402, 813, 1448], "s": 2.74, "e": 3.06}, {"w": "some", "b": [825, 1402, 899, 1448], "s": 3.06, "e": 3.38}, {"w": "people", "b": [911, 1402, 1005, 1448], "s": 3.38, "e": 3.72}, {"w": "looked", "b": [1017, 1402, 1113, 1448], "s": 3.72, "e": 4.0}, {"w": "down", "b": [1125, 1402, 1203, 1448], "s": 4.0, "e": 4.22}, {"w": "on", "b": [1215, 1402, 1250, 1448], "s": 4.22, "e": 4.46}, {"w": "at", "b": [188, 1446, 214, 1492], "s": 4.46, "e": 4.58}, {"w": "the", "b": [227, 1446, 272, 1492], "s": 4.58, "e": 4.66}, {"w": "time—it", "b": [285, 1446, 406, 1492], "s": 4.66, "e": 5.82}, {"w": "was", "b": [419, 1446, 475, 1492], "s": 5.82, "e": 5.96}, {"w": "seen", "b": [489, 1446, 553, 1492], "s": 5.96, "e": 6.26}, {"w": "as", "b": [566, 1446, 596, 1492], "s": 6.26, "e": 6.52}, {"w": "too", "b": [610, 1446, 656, 1492], "s": 6.52, "e": 6.8}, {"w": "simple", "b": [669, 1446, 766, 1492], "s": 6.8, "e": 7.36}, {"w": "and", "b": [780, 1446, 831, 1492], "s": 7.36, "e": 7.68}, {"w": "common.", "b": [845, 1446, 980, 1492], "s": 7.68, "e": 8.04}, {"w": "But", "b": [994, 1446, 1046, 1492], "s": 8.3, "e": 8.86}, {"w": "it", "b": [1059, 1446, 1079, 1492], "s": 8.86, "e": 8.96}, {"w": "became", "b": [1093, 1446, 1203, 1492], "s": 8.96, "e": 9.26}, {"w": "an", "b": [1216, 1446, 1250, 1492], "s": 9.26, "e": 9.48}, {"w": "important", "b": [188, 1491, 327, 1537], "s": 9.48, "e": 9.94}, {"w": "characteristic", "b": [339, 1491, 530, 1537], "s": 9.94, "e": 10.84}, {"w": "of", "b": [542, 1491, 571, 1537], "s": 10.84, "e": 11.42}, {"w": "Chopin’s", "b": [584, 1491, 712, 1537], "s": 11.42, "e": 11.98}, {"w": "music.", "b": [725, 1491, 819, 1537], "s": 11.98, "e": 12.42}, {"w": "His", "b": [831, 1491, 880, 1537], "s": 12.78, "e": 13.3}, {"w": "use", "b": [892, 1491, 940, 1537], "s": 13.3, "e": 13.54}, {"w": "of", "b": [952, 1491, 981, 1537], "s": 13.54, "e": 13.72}, {"w": "Polish", "b": [994, 1491, 1083, 1537], "s": 13.72, "e": 14.1}, {"w": "folk", "b": [1095, 1491, 1152, 1537], "s": 14.1, "e": 14.44}, {"w": "music", "b": [1165, 1491, 1249, 1537], "s": 14.44, "e": 14.86}, {"w": "caused", "b": [188, 1535, 283, 1581], "s": 14.86, "e": 15.4}, {"w": "people", "b": [291, 1535, 384, 1581], "s": 15.4, "e": 15.76}, {"w": "to", "b": [393, 1535, 420, 1581], "s": 15.76, "e": 15.94}, {"w": "see", "b": [428, 1535, 473, 1581], "s": 15.94, "e": 16.16}, {"w": "it", "b": [481, 1535, 501, 1581], "s": 16.16, "e": 16.34}, {"w": "as", "b": [509, 1535, 538, 1581], "s": 16.34, "e": 16.64}, {"w": "a", "b": [547, 1535, 563, 1581], "s": 16.64, "e": 16.74}, {"w": "valuable", "b": [571, 1535, 689, 1581], "s": 16.74, "e": 17.2}, {"w": "art", "b": [698, 1535, 734, 1581], "s": 17.2, "e": 17.52}, {"w": "form.", "b": [743, 1535, 819, 1581], "s": 17.52, "e": 17.82}]}};          // 第 5 段每个词在书页上的框（页图像素）和在朗读里的起止时间
const V3 = THREE.Vector3;
// 句子（词的序号范围）
const SENT = [[0, 23], [24, 32], [33, 48]];
// 建造的节拍：读到第 at 个词时开始
const BEATS = [
  { at: 0, act: 'ground' }, { at: 1, act: 'houses' }, { at: 2, act: 'band' },
  { at: 4, act: 'court' },
  { at: 9, act: 'manor' }, { at: 10, act: 'nobles' }, { at: 11, act: 'gaze' },
  { at: 18, act: 'plain' },
  { at: 26, act: 'chopin' }, { at: 30, act: 'notes' },
  { at: 39, act: 'lift' }, { at: 42, act: 'lookup' },
];

const CSS = `
.sd-hint{position:absolute;left:50%;bottom:2.6vh;transform:translateX(-50%);z-index:5;font:500 13px/1 "PingFang SC",sans-serif;color:rgba(255,248,236,.78);letter-spacing:.06em;pointer-events:none;white-space:nowrap;text-shadow:0 1px 6px rgba(0,0,0,.55)}
.sd-root .ew-top{background:none}
`;

export default {
  id: 'u7sand',
  fig: 'Section B 1b',
  title: 'Chopin: A Great Inspiration（沙盘试做）',
  flow: 'explore',
  ask: 'What is the power of music?',
  need: '读到哪，沙盘建到哪；读完一句，定格。',
  conclusion: { crops: [{ page: 74, rect: [60, 360, 470, 570] }], quote: 'His use of Polish folk music caused people to see it as a valuable art form.', src: '课本 · Unit 7 Section B' },

  create() {
    const group = new THREE.Group();
    let W = null, style = null, gone = false;
    const S = {};
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7', title: '', unit: '', director: false, exposure: 1.05, bloom: { strength: 0.18, radius: 0.4, threshold: 0.92 }, vignette: 0.22 });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, scene, root, renderer } = W; root.classList.add('sd-root');
        renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        const now = () => performance.now();
        const clamp01 = (x) => Math.min(1, Math.max(0, x));
        const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
        const back = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (k - 1) ** 3 + c1 * (k - 1) ** 2; };          // 冲过头一点再回来
        scene.background = new THREE.Color(0x8a7258); scene.fog = new THREE.Fog(0x8a7258, 9, 18);
        camera.near = 0.02; camera.far = 120; camera.fov = 32; camera.updateProjectionMatrix();
        const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; root.append(e); return e; };
        const sfx = createSfx();
        const wakeAudio = () => sfx.resume(); addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);
        const M = (color, rough = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });

        // ── 书桌和课本
        const BK = openBook(W, { left: '/books/yingyu-9s/hi/074.jpg', right: '/books/yingyu-9s/hi/075.jpg', pageH: 2.6 });
        scene.add(BK.group);
        BK.group.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
        const desk = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), M(0x9a7a58, 0.75)); desk.rotation.x = -Math.PI / 2; desk.position.y = -0.04; desk.receiveShadow = true; scene.add(desk);
        scene.add(new THREE.HemisphereLight(0xfff4e6, 0x6b5844, 1.15));
        const lamp = new THREE.DirectionalLight(0xffe9cf, 2.1); lamp.position.set(-2.2, 4.2, 1.6); lamp.target.position.set(0.9, 0, -0.35); scene.add(lamp, lamp.target);
        lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0004; lamp.shadow.normalBias = 0.01; lamp.shadow.radius = 3;
        Object.assign(lamp.shadow.camera, { left: -1.6, right: 1.6, top: 1.4, bottom: -1.4, near: 0.5, far: 9 }); lamp.shadow.camera.updateProjectionMatrix();

        // ── 沙盘：右页上一块圆角的底座，侧面是土层，顶上是草地和石板广场
        const T = new THREE.Group(); scene.add(T);
        const PAGE = BK.at('right', 760, 820, 0.0); T.position.set(PAGE.x, 0.06, PAGE.z);
        const TW = 1.5, TD = 1.12, TH = 0.11;
        const rr = (w, d, r) => { const s = new THREE.Shape(), x = -w / 2, y = -d / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
        const slabGeo = new THREE.ExtrudeGeometry(rr(TW, TD, 0.08), { depth: TH, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2, curveSegments: 10 }); slabGeo.rotateX(-Math.PI / 2); worldUV(slabGeo, 0.09);
        const soil = rockMat('soil'); const grassTop = M(0x7f9a52, 0.95);
        const slab = new THREE.Mesh(slabGeo, [grassTop, soil]); slab.castShadow = true; slab.receiveShadow = true;
        const BASE = new THREE.Group(); BASE.add(slab); T.add(BASE);
        // 石板广场（程序画的石子纹）
        const cobbleTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#9a8d7a'; x.fillRect(0, 0, 512, 512); let s = 3; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let j = 0; j < 22; j++) for (let i = 0; i < 22; i++) { const cx = (i + (j % 2) * 0.5) * 24 + r() * 4, cy = j * 24 + r() * 4, w = 9 + r() * 4, h = 8 + r() * 3, g = 150 + r() * 50; x.fillStyle = `rgb(${g + 10},${g},${g - 18})`; x.beginPath(); x.ellipse(cx, cy, w, h, r() * 3, 0, 7); x.fill(); x.strokeStyle = 'rgba(60,50,40,.35)'; x.lineWidth = 1.5; x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.2, 1.6); t.anisotropy = 8; return t; })();
        const square = new THREE.Mesh(new THREE.CircleGeometry(0.42, 48), M(0xffffff, 0.92, { map: cobbleTex })); square.rotation.x = -Math.PI / 2; square.scale.set(1.25, 0.95, 1); square.position.set(-0.12, TH + 0.009, 0.1); square.receiveShadow = true; BASE.add(square);
        // 树
        const tree = (x, z, h = 0.2) => { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, h * 0.5, 8), M(0x6b4a2e)); tr.position.y = h * 0.25; tr.castShadow = true; g.add(tr); const fm = M(0x5f8a45, 0.9); for (const [dx, dy, dz, r] of [[0, 0.62, 0, 0.5], [0.22, 0.52, 0.1, 0.36], [-0.2, 0.5, -0.06, 0.38], [0.04, 0.82, 0.02, 0.34]]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(h * r * 0.4, 2), fm); b.position.set(dx * h * 0.5, dy * h, dz * h * 0.5); b.castShadow = true; b.receiveShadow = true; g.add(b); } g.position.set(x, TH, z); return g; };
        // 村舍：白墙、草顶、小窗、门
        const cottage = (x, z, rot = 0, w = 0.2, d = 0.15, h = 0.11) => {
          const g = new THREE.Group(); const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(0xf1e9da, 0.9)); wall.position.y = h / 2; wall.castShadow = wall.receiveShadow = true; g.add(wall);
          const roofS = new THREE.Shape(); roofS.moveTo(-d / 2 - 0.018, 0); roofS.lineTo(0, h * 0.85); roofS.lineTo(d / 2 + 0.018, 0); roofS.lineTo(-d / 2 - 0.018, 0);
          const roofG = new THREE.ExtrudeGeometry(roofS, { depth: w + 0.03, bevelEnabled: false }); roofG.translate(0, 0, -(w + 0.03) / 2); roofG.rotateY(Math.PI / 2);
          const roof = new THREE.Mesh(roofG, M(0xb08a4a, 0.98)); roof.position.y = h; roof.castShadow = roof.receiveShadow = true; g.add(roof);
          const dark = M(0x3d3329, 0.8);
          for (const sx of [-0.25, 0.25]) { const win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.16, h * 0.26, 0.004), dark); win.position.set(sx * w, h * 0.55, d / 2 + 0.002); g.add(win); }
          const door = new THREE.Mesh(new THREE.BoxGeometry(w * 0.16, h * 0.5, 0.004), M(0x6b4a2e)); door.position.set(0, h * 0.25, d / 2 + 0.002); g.add(door);
          g.position.set(x, TH, z); g.rotation.y = rot; return g;
        };
        // 一个人：裙子或裤子、上衣、袖子、头、头发或帽子（像沙盘上的小人，比例真实，亚光）
        const SKIN = 0xe9c3a2;
        const person = ({ kind = 'man', coat = 0x2e3a5a, skirt = 0xb3262e, shirt = 0xf4efe6, hat = null, hair = 0x3b2a1e, h = 0.17, gown = false } = {}) => {
          const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
          const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; body.add(m); return m; };
          const legs = h * 0.46, torso = h * 0.3;
          if (kind === 'woman') {
            const sk = add(new THREE.CylinderGeometry(h * 0.07, gown ? h * 0.26 : h * 0.2, legs, 16), M(skirt), 0, legs / 2, 0);
            if (!gown) { const ap = add(new THREE.CylinderGeometry(h * 0.072, h * 0.15, legs * 0.85, 16, 1, true, -0.7, 1.4), M(0xf6f1e4), 0, legs * 0.48, 0.002); ap.material.side = THREE.DoubleSide; }
            g.userData.skirt = sk;
          } else {
            for (const s of [-1, 1]) { add(new THREE.CylinderGeometry(h * 0.04, h * 0.036, legs, 10), M(kind === 'noble' ? 0x2a2a30 : 0x3a3a46), s * h * 0.045, legs / 2, 0); add(new THREE.BoxGeometry(h * 0.075, h * 0.05, h * 0.11), M(0x2b211a), s * h * 0.045, h * 0.025, h * 0.015); }
          }
          add(new THREE.CylinderGeometry(h * 0.075, h * 0.085, torso, 14), M(kind === 'woman' ? coat : coat), 0, legs + torso / 2, 0);
          if (kind !== 'noble') add(new THREE.CylinderGeometry(h * 0.05, h * 0.07, torso * 0.5, 12), M(shirt), 0, legs + torso * 0.85, 0.004);
          const arms = [];
          for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * h * 0.1, legs + torso * 0.92, 0); const sl = new THREE.Mesh(new THREE.CylinderGeometry(h * 0.028, h * 0.032, torso * 0.95, 10), M(kind === 'noble' ? coat : shirt)); sl.position.y = -torso * 0.45; sl.castShadow = true; a.add(sl); const hd = new THREE.Mesh(new THREE.SphereGeometry(h * 0.027, 10, 8), M(SKIN)); hd.position.y = -torso * 0.95; a.add(hd); a.rotation.z = s * 0.12; body.add(a); arms.push(a); }
          add(new THREE.CylinderGeometry(h * 0.025, h * 0.03, h * 0.05, 10), M(SKIN), 0, legs + torso + h * 0.02, 0);
          const head = add(new THREE.SphereGeometry(h * 0.075, 18, 14), M(SKIN), 0, legs + torso + h * 0.11, 0);
          if (hat === 'folk') { add(new THREE.CylinderGeometry(h * 0.11, h * 0.11, h * 0.012, 16), M(0x2b2520), 0, legs + torso + h * 0.17, 0); add(new THREE.CylinderGeometry(h * 0.06, h * 0.068, h * 0.05, 14), M(0x2b2520), 0, legs + torso + h * 0.2, 0); }
          else if (hat === 'top') { add(new THREE.CylinderGeometry(h * 0.09, h * 0.09, h * 0.01, 16), M(0x18181c), 0, legs + torso + h * 0.17, 0); add(new THREE.CylinderGeometry(h * 0.058, h * 0.058, h * 0.12, 14), M(0x18181c), 0, legs + torso + h * 0.23, 0); }
          else if (hat === 'wreath') { const wr = add(new THREE.TorusGeometry(h * 0.07, h * 0.018, 8, 18), M(0xd43b3b), 0, legs + torso + h * 0.16, 0); wr.rotation.x = Math.PI / 2; add(new THREE.SphereGeometry(h * 0.078, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), M(hair), 0, legs + torso + h * 0.115, -0.002); }
          else add(new THREE.SphereGeometry(h * 0.079, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), M(hair), 0, legs + torso + h * 0.118, -0.003);
          g.userData = { ...g.userData, body, arms, head, h };
          return g;
        };
        // 小提琴、风笛
        const violin = (p) => { const v = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.008, 0.045), M(0x7a3b16, 0.5)); v.position.set(-0.012, p.userData.h * 0.76, 0.02); v.rotation.set(0.3, 0.4, 0.6); p.userData.body.add(v); const bow = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.06, 4), M(0x3a2a1a)); bow.position.set(0.02, p.userData.h * 0.78, 0.03); bow.rotation.z = 1.2; p.userData.body.add(bow); p.userData.bow = bow; };
        const pipes = (p) => { const bag = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), M(0xd9c7a2)); bag.position.set(0.015, p.userData.h * 0.68, 0.02); p.userData.body.add(bag); for (const [dx, l] of [[0.01, 0.05], [0.025, 0.04]]) { const pp = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, l, 6), M(0x3a2a1a)); pp.position.set(dx, p.userData.h * 0.8, 0.0); pp.rotation.z = -0.5; p.userData.body.add(pp); } p.userData.bag = bag; };

        // ── 沙盘上的东西，按建造的顺序
        const B = {};          // 每样东西：{ obj, kind: rise|drop|pop, t: -1 未开始 / 0..1, dur }
        const item = (key, obj, kind = 'rise', dur = 0.9, delay = 0) => { obj.visible = false; T.add(obj); B[key] = B[key] || []; B[key].push({ obj, kind, dur, delay, t: -1, home: obj.position.clone() }); return obj; };
        // 村舍和树（folk music 的世界）
        const HOUSES = [cottage(-0.56, -0.34, 0.25, 0.25, 0.18, 0.15), cottage(-0.22, -0.43, -0.05, 0.27, 0.19, 0.16), cottage(0.12, -0.42, -0.2, 0.22, 0.17, 0.14), cottage(-0.63, 0.24, 1.4, 0.22, 0.17, 0.14)];
        HOUSES.forEach((h, i) => item('houses', h, 'rise', 0.9, i * 0.18));
        [tree(-0.68, -0.05, 0.24), tree(0.3, -0.44, 0.2), tree(-0.38, 0.42, 0.18), tree(0.02, 0.44, 0.17)].forEach((t, i) => item('houses', t, 'pop', 0.7, 0.3 + i * 0.12));
        // 乐手和跳舞的人
        const band = new THREE.Group(); band.position.set(-0.14, TH + 0.009, 0.08); T.add(band);
        const bandBase = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.32, 0.014, 40), M(0xffffff, 0.92, { map: cobbleTex })); bandBase.position.y = -0.006; bandBase.receiveShadow = true; bandBase.castShadow = true; band.add(bandBase); bandBase.visible = false;
        const couples = [];
        for (const [x, z, r] of [[-0.14, 0.04, 0], [0.13, 0.07, 1.3]]) { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = r; const w = person({ kind: 'woman', coat: 0x7a1f26, skirt: 0xc8323a, hat: 'wreath', hair: 0x6a4428 }); w.position.set(0.045, 0, 0); w.rotation.y = -Math.PI / 2; const m = person({ kind: 'man', coat: 0x26355e, hat: 'folk' }); m.position.set(-0.045, 0, 0); m.rotation.y = Math.PI / 2; c.add(w, m); c.userData = { w, m }; band.add(c); couples.push(c); }
        const fiddler = person({ kind: 'man', coat: 0x4a3a28, hat: 'folk' }); violin(fiddler); fiddler.position.set(-0.07, 0, -0.2); band.add(fiddler);
        const piper = person({ kind: 'man', coat: 0x5a4632, shirt: 0xe9e1d0, hat: 'folk' }); pipes(piper); piper.position.set(0.08, 0, -0.19); band.add(piper);
        const BANDP = [...couples, fiddler, piper];
        const bandMats = []; band.traverse((o) => { if (o.isMesh && o !== bandBase) { const m = o.material = o.material.clone(); bandMats.push({ m, c: m.color.clone() }); } });
        const GREY = new THREE.Color(0.62, 0.62, 0.62), WARM = new THREE.Color(1.0, 0.86, 0.6);
        BANDP.forEach((p, i) => { p.visible = false; B.band = B.band || []; B.band.push({ obj: p, kind: 'drop', dur: 0.7, delay: i * 0.15, t: -1, home: p.position.clone() }); });
        // 另一种音乐：庄园前的露台上一支宫廷小乐队（对比：那一种 = 被看不起的那一种）
        const COURTP = []; const court = new THREE.Group(); court.position.set(0.5, TH, 0.33);
        const terrace = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.18), M(0xd9d2c4, 0.8)); terrace.position.y = 0.01; terrace.castShadow = terrace.receiveShadow = true; court.add(terrace);
        for (const [x, z] of [[-0.07, 0], [0.07, 0.02]]) { const p = person({ kind: 'noble', coat: 0x2c2c38, hat: null, hair: 0xd8d4cc, h: 0.14 }); violin(p); p.position.set(x, 0.02, z); p.rotation.y = 0.35; court.add(p); COURTP.push(p); }
        item('court', court, 'rise', 0.8);
        // 庄园：石墙、窗、阳台（高处）
        const manor = new THREE.Group(); manor.position.set(0.46, TH, -0.24);
        const mw = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.22), M(0xe3d6bf, 0.85)); mw.position.y = 0.25; mw.castShadow = mw.receiveShadow = true; manor.add(mw);
        const mroof = new THREE.Mesh(new THREE.ConeGeometry(0.31, 0.14, 4, 1), M(0x6e5a4a, 0.9)); mroof.position.y = 0.57; mroof.rotation.y = Math.PI / 4; mroof.scale.set(1, 1, 0.62); mroof.castShadow = true; manor.add(mroof);
        const glass = M(0x4a5a66, 0.3);
        for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const wn = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.075, 0.004), glass); wn.position.set(-0.15 + c * 0.1, 0.12 + r * 0.24, 0.112); manor.add(wn); }
        const BAL_Y = 0.3;          // 阳台高度
        const balc = new THREE.Group(); balc.position.set(0, BAL_Y, 0.16);
        const bfloor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.016, 0.12), M(0xd8cbb2, 0.8)); bfloor.castShadow = bfloor.receiveShadow = true; balc.add(bfloor);
        for (let i = 0; i <= 14; i++) { const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.006, 0.055, 6), M(0xeee6d6)); bal.position.set(-0.17 + i * 0.0243, 0.035, 0.055); bal.castShadow = true; balc.add(bal); }
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.01, 0.014), M(0xeee6d6)); rail.position.set(0, 0.065, 0.055); balc.add(rail);
        manor.add(balc);
        item('manor', manor, 'rise', 1.0);
        const nobles = [person({ kind: 'noble', coat: 0x1f2230, hat: 'top', h: 0.15 }), person({ kind: 'woman', coat: 0x6f5a8a, skirt: 0x8a72a8, gown: true, hair: 0x8a6a3a, h: 0.15 }), person({ kind: 'noble', coat: 0x2a3326, hat: 'top', h: 0.15 })];
        nobles.forEach((p, i) => { p.position.set(-0.1 + i * 0.1, 0.007, -0.005); p.rotation.y = 0.35; balc.add(p); p.visible = false; B.nobles = B.nobles || []; B.nobles.push({ obj: p, kind: 'drop', dur: 0.6, delay: i * 0.2, t: -1, home: p.position.clone() }); });
        // 往下看的视线：从阳台上的人的眼睛，落到乐手身上（细的、半透明的金线，读到 looked down on 才出来）
        const gazeMat = new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0, depthWrite: false });
        const gazes = nobles.map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), gazeMat); T.add(m); return m; });
        const eyeOf = (p) => { const v = new V3(0, p.userData.h * 0.88, 0.02); p.localToWorld(v); T.worldToLocal(v); return v; };
        const bandTop = () => new V3(band.position.x, band.position.y + 0.1, band.position.z);
        const setGaze = () => { nobles.forEach((p, i) => { const a = eyeOf(p), b = bandTop().add(new V3((i - 1) * 0.08, 0, 0)); const g = new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 8, 0.0012, 5, false); gazes[i].geometry.dispose(); gazes[i].geometry = g; }); };
        const GZ = { a: 0, aTo: 0 };
        // 肖邦和钢琴（前面，靠近书页的这一边）
        const chopin = new THREE.Group(); chopin.position.set(0.32, TH, 0.02);
        const pianoBody = (() => { const s = new THREE.Shape(); s.moveTo(-0.07, 0); s.lineTo(0.07, 0); s.lineTo(0.07, 0.12); s.bezierCurveTo(0.07, 0.2, 0.0, 0.22, -0.02, 0.17); s.bezierCurveTo(-0.04, 0.13, -0.07, 0.15, -0.07, 0.1); s.lineTo(-0.07, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 1 }); g.rotateX(-Math.PI / 2); return g; })();
        const piano = new THREE.Mesh(pianoBody, M(0x141416, 0.35)); piano.position.y = 0.055; piano.castShadow = true; chopin.add(piano);
        for (const [x, z] of [[-0.06, -0.01], [0.06, -0.01], [0.0, -0.16]]) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.055, 6), M(0x141416, 0.35)); lg.position.set(x, 0.027, z); chopin.add(lg); }
        const keys = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.006, 0.02), M(0xf6f2e8, 0.5)); keys.position.set(0, 0.083, 0.012); chopin.add(keys);
        const lid = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.12, 0.16), M(0x141416, 0.35)); lid.position.set(-0.05, 0.14, -0.07); lid.rotation.z = 0.5; chopin.add(lid);
        const ch = person({ kind: 'noble', coat: 0x2b2420, hair: 0x5a3a22, h: 0.105 }); ch.position.set(0, 0.0, 0.07); ch.rotation.y = Math.PI; ch.userData.arms.forEach((a) => { a.rotation.x = -1.0; }); chopin.add(ch);
        const bench = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.03), M(0x3a2a1e)); bench.position.set(0, 0.018, 0.08); chopin.add(bench); ch.position.y = 0.0;
        chopin.rotation.y = -0.5;
        item('chopin', chopin, 'rise', 1.0);
        // 民间的旋律飘进钢琴：一串音符
        const noteTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#3a2a1a'; x.font = 'bold 54px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('♪', 32, 34); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const notes = Array.from({ length: 9 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteTex, transparent: true, opacity: 0, depthWrite: false })); s.scale.setScalar(0.05); T.add(s); return s; });
        const NT = { on: 0, onTo: 0 };
        const noteCurve = () => new THREE.QuadraticBezierCurve3(new V3(band.position.x, 0.28 + bandLift.y, band.position.z), new V3(0.12, 0.5, 0.15), new V3(chopin.position.x, TH + 0.16, chopin.position.z));
        // 抬起来：乐手站的那块地往上升（高过阳台），下面长出一根石柱托着
        const bandLift = { y: 0, yTo: 0 };
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 1, 24), M(0xece4d4, 0.7)); pillar.castShadow = true; pillar.receiveShadow = true; pillar.position.set(band.position.x, TH, band.position.z); pillar.scale.y = 0.001; pillar.visible = false; T.add(pillar);

        // 抬起来以后，这块地成了一个圆形的台子：一圈金边
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.008, 8, 64), M(0xc9a24a, 0.35, { metalness: 0.6 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.002; rim.visible = false; band.add(rim);
        // ── 地面：读到第一个词时，草地和广场从书页上长出来
        BASE.scale.y = 0.001; BASE.visible = false;
        const GROUND = { t: -1 };

        // ── 书上正在读的词：荧光笔；定格时这一整句亮着
        const quadGeo = (boxes, pad = 4, up = 0.003) => { const pos = []; for (const b of boxes) { const a = BK.at('left', b[0] - pad, b[1] - pad, up), c = BK.at('left', b[2] + pad, b[1] - pad, up), d = BK.at('left', b[2] + pad, b[3] + pad, up), e = BK.at('left', b[0] - pad, b[3] + pad, up); pos.push(...a.toArray(), ...c.toArray(), ...d.toArray(), ...a.toArray(), ...d.toArray(), ...e.toArray()); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); return g; };
        const hiMat = new THREE.MeshBasicMaterial({ color: 0xffd400, transparent: true, opacity: 0, depthWrite: false });
        const hi = new THREE.Mesh(new THREE.BufferGeometry(), hiMat); hi.renderOrder = 5; scene.add(hi);
        const sentMat = new THREE.MeshBasicMaterial({ color: 0xffe680, transparent: true, opacity: 0, depthWrite: false });
        const sent = new THREE.Mesh(new THREE.BufferGeometry(), sentMat); sent.renderOrder = 4; scene.add(sent);
        const WS = WORDS.p5.words;

        // ── 镜头
        const R = { pos: new V3(0, 5, 5), tgt: new V3(), from: null, t0: 0, dur: 1, to: null, orbit: 0, orbitV: 0 };
        const fly = (v, dur = 1.6) => { R.from = { pos: R.pos.clone(), tgt: R.tgt.clone() }; R.to = v; R.t0 = now(); R.dur = dur * 1000; };
        const cut = (v) => { R.from = null; R.to = v; R.pos.copy(v.pos); R.tgt.copy(v.tgt); };
        const view = (tgt, el, d, az = 0) => { const e = THREE.MathUtils.degToRad(el), a = THREE.MathUtils.degToRad(az); return { tgt, pos: tgt.clone().add(new V3(Math.sin(a) * Math.cos(e) * d, Math.sin(e) * d, Math.cos(a) * Math.cos(e) * d)) }; };
        const OVER = () => view(new V3(0, 0, 0.1), 56, 6.2);
        const spot = new THREE.SpotLight(0xfff2dc, 0, 3.5, 0.32, 0.6, 1.2); spot.position.set(T.position.x - 0.4, 1.9, T.position.z + 0.6); spot.castShadow = false; scene.add(spot, spot.target);
        const SUBJ = [() => new V3(band.position.x, band.position.y + 0.08, band.position.z), () => new V3(chopin.position.x, TH + 0.08, chopin.position.z), () => new V3(band.position.x, band.position.y + 0.08, band.position.z)];
        const DIM = { v: 0, to: 0 };
        const READ = () => view(new V3(0.12, 0.2, 0.1), 38, 4.1, -14);          // 沙盘在右上，左页下面读的这一段在左下，都在画面里
        const CLOSE = () => { const sj = SUBJ[ST.si](); const t = new V3(T.position.x + sj.x * 0.6, 0.3, T.position.z + sj.z * 0.6); return view(t, 24, 2.7, -10); };

        // ── 状态：读、慢下来、定格
        const ST = { mode: 'book', si: 0, wi: -1, bi: 0, ts: 1, tsTo: 1, frozen: false };
        let SID = 0, fake = null;
        const audio = new Audio(); audio.preload = 'auto'; audio.src = assetUrl(`${AUD}p5.m4a`);
        const tNow = () => (fake ? fake.t : audio.currentTime);
        const hint = el('sd-hint'); const setHint = (s) => { hint.textContent = s; };
        const start = (si = 0) => {
          const my = ++SID; ST.mode = 'play'; ST.si = si; ST.frozen = false; ST.ts = ST.tsTo = 1;
          // 从某一句开始：前面的都建好
          const w0 = SENT[si][0];
          ST.bi = 0; while (ST.bi < BEATS.length && BEATS[ST.bi].at < w0) { act(BEATS[ST.bi].act, true); ST.bi++; }
          fly(READ(), 1.8); setHint('');
          setTimeout(() => { if (my !== SID) return; try { audio.currentTime = WS[w0].s; } catch {} audio.play().catch(() => { fake = { t: WS[w0].s }; }); }, 1000);
        };
        // 一句读完：时间慢下来，停住（定格）
        const freeze = () => { ST.mode = 'freeze'; ST.tsTo = 0; DIM.to = 1; audio.pause(); if (fake) fake.paused = true; const [a, b] = SENT[ST.si]; sent.geometry.dispose(); sent.geometry = quadGeo(WS.slice(a, b + 1).map((w) => w.b), 5, 0.002); sentMat.opacity = 0; fly(CLOSE(), 2.2); R.orbitV = 0.06; setHint(ST.si < SENT.length - 1 ? '定格 · 空格 接着读 · ← → 上一句 / 下一句' : '定格 · 读完了 · ← 回到上一句'); };
        const resume = () => { if (ST.mode !== 'freeze') return; if (ST.si >= SENT.length - 1) return; ST.mode = 'play'; ST.tsTo = 1; DIM.to = 0; ST.si++; R.orbitV = 0; fly(READ(), 1.4); sentMat.opacity = 0; if (fake) fake.paused = false; else audio.play().catch(() => { fake = { t: audio.currentTime }; }); setHint(''); };
        const reset = () => { DIM.v = DIM.to = 0; for (const list of Object.values(B)) for (const it of list) { it.t = -1; it.obj.visible = false; } GROUND.t = -1; BASE.visible = false; BASE.scale.y = 0.001; bandBase.visible = false; bandLift.y = bandLift.yTo = 0; pillar.visible = false; pillar.scale.y = 0.001; rim.visible = false; GZ.a = GZ.aTo = 0; NT.on = NT.onTo = 0; LOOKUP.t = -1; PLAIN.to = 0; PLAIN.v = 0; for (const p of nobles) p.rotation.x = 0; };
        // 建造的动作
        const PLAIN = { v: 0, to: 0 };          // seen as too simple and common：乐手那一圈灰一点
        const LOOKUP = { t: -1 };
        const act = (name, instant = false) => {
          const startList = (k) => { for (const it of B[k] || []) { it.t = instant ? 1 : 0; it.obj.visible = true; if (instant) place(it, 1); } };
          if (name === 'ground') { GROUND.t = instant ? 1 : 0; BASE.visible = true; if (instant) BASE.scale.y = 1; sfx.whoosh?.(0.8, 0.25); }
          else if (name === 'houses') { startList('houses'); }
          else if (name === 'band') { startList('band'); bandBase.visible = true; }
          else if (name === 'court') { startList('court'); }
          else if (name === 'manor') { startList('manor'); }
          else if (name === 'nobles') { startList('nobles'); }
          else if (name === 'gaze') { GZ.aTo = 1; }
          else if (name === 'plain') { PLAIN.to = 1; }
          else if (name === 'chopin') { startList('chopin'); PLAIN.to = 0; }
          else if (name === 'notes') { NT.onTo = 1; }
          else if (name === 'lift') { pillar.visible = true; rim.visible = true; bandLift.yTo = BAL_Y + 0.06; sfx.swell?.(0.8, 0.3); }
          else if (name === 'lookup') { LOOKUP.t = instant ? 1 : 0; }
        };
        const place = (it, k) => {
          const o = it.obj;
          if (it.kind === 'rise') { o.scale.set(1, Math.max(0.001, back(k)), 1); o.position.copy(it.home); }
          else if (it.kind === 'pop') { const s = Math.max(0.001, back(k)); o.scale.setScalar(s); o.position.copy(it.home); }
          else if (it.kind === 'drop') { const e = k < 1 ? 1 - Math.abs(Math.cos(k * Math.PI * 1.5)) * (1 - k) : 1; o.position.copy(it.home); o.position.y = it.home.y + (1 - k) * 0.35 * (1 - e * 0.2) * (k < 0.66 ? 1 : 0.3); o.scale.setScalar(1); }
        };

        W.tick((dtReal, tReal) => {
          // 时间：读的时候正常走，定格时慢下来到 0
          ST.ts += (ST.tsTo - ST.ts) * Math.min(1, dtReal * (ST.tsTo < ST.ts ? 2.2 : 4)); const dt = dtReal * ST.ts;
          S.t = (S.t || 0) + dt; const t = S.t;
          // 镜头
          if (R.to) { if (R.from) { const k = clamp01((now() - R.t0) / R.dur), e = ease(k); R.pos.lerpVectors(R.from.pos, R.to.pos, e); R.tgt.lerpVectors(R.from.tgt, R.to.tgt, e); if (k >= 1) R.from = null; } else { R.pos.copy(R.to.pos); R.tgt.copy(R.to.tgt); } }
          R.orbit += R.orbitV * dtReal * (ST.mode === 'freeze' ? 1 : 0); if (ST.mode !== 'freeze') R.orbit *= Math.exp(-dtReal * 2);
          const off = R.pos.clone().sub(R.tgt).applyAxisAngle(new V3(0, 1, 0), R.orbit);
          camera.position.copy(R.tgt).add(off); camera.lookAt(R.tgt);
          // 读到哪
          if (ST.mode === 'play') {
            if (fake && !fake.paused) fake.t += dtReal;
            const tt = tNow(); let wi = -1; for (let i = 0; i < WS.length; i++) if (tt >= WS[i].s - 0.02) wi = i;
            if (wi !== ST.wi && wi >= 0) { ST.wi = wi; hi.geometry.dispose(); hi.geometry = quadGeo([WS[wi].b], 3); }
            while (ST.bi < BEATS.length && wi >= BEATS[ST.bi].at) { act(BEATS[ST.bi].act); ST.bi++; }
            const [, endW] = SENT[ST.si]; if (wi >= endW && tt >= WS[endW].e + 0.15) freeze();
          }
          hiMat.opacity += ((ST.mode === 'play' ? 0.45 : 0) - hiMat.opacity) * Math.min(1, dtReal * 6);
          sentMat.opacity += ((ST.mode === 'freeze' ? 0.32 : 0) - sentMat.opacity) * Math.min(1, dtReal * 3);
          DIM.v += (DIM.to - DIM.v) * Math.min(1, dtReal * 2.5);
          { const sj = SUBJ[Math.min(ST.si, 2)](); const wp = T.localToWorld(sj.clone()); spot.target.position.copy(wp); spot.intensity = DIM.v * 6; lamp.intensity = 2.1 - DIM.v * 0.9; }
          // 地面长出来
          if (GROUND.t >= 0 && GROUND.t < 1) { GROUND.t = Math.min(1, GROUND.t + dt / 0.9); BASE.scale.y = Math.max(0.001, back(GROUND.t)); }
          // 各样东西按自己的节奏长出来
          for (const list of Object.values(B)) for (const it of list) { if (it.t < 0 || it.t >= 1) continue; it.delay > 0 ? (it.delay -= dt) : (it.t = Math.min(1, it.t + dt / it.dur)); if (it.delay <= 0) place(it, it.t); }
          // 跳舞：一对对转圈、起伏；拉琴、风笛
          couples.forEach((c, i) => { c.rotation.y += dt * (1.8 + i * 0.3); const b = Math.abs(Math.sin(t * 5.2 + i)) * 0.012; c.userData.w.position.y = b; c.userData.m.position.y = Math.abs(Math.sin(t * 5.2 + i + 0.6)) * 0.012; const sk = c.userData.w.userData.skirt; if (sk) sk.scale.set(1 + Math.sin(t * 10.4) * 0.06, 1, 1 + Math.cos(t * 10.4) * 0.06); c.userData.m.userData.arms.forEach((a, j) => { a.rotation.z = (j ? 1 : -1) * (0.5 + Math.sin(t * 5.2) * 0.3); }); c.userData.w.userData.arms.forEach((a, j) => { a.rotation.z = (j ? 1 : -1) * (0.9 + Math.sin(t * 5.2 + 1) * 0.25); }); });
          if (fiddler.userData.bow) fiddler.userData.bow.position.x = 0.02 + Math.sin(t * 8) * 0.012;
          fiddler.userData.body.rotation.z = Math.sin(t * 2.6) * 0.06; piper.userData.body.rotation.z = Math.sin(t * 2.6 + 1) * 0.05; if (piper.userData.bag) piper.userData.bag.scale.setScalar(1 + Math.sin(t * 6) * 0.08);
          // 乐手那一圈：被看不起时灰一点；被抬起来时金一点
          PLAIN.v += (PLAIN.to - PLAIN.v) * Math.min(1, dt * 2);
          { const warm = clamp01(bandLift.y / (BAL_Y + 0.12)); for (const { m, c } of bandMats) { m.color.copy(c).lerp(GREY, PLAIN.v * 0.75); m.emissive.copy(WARM).multiplyScalar(warm * 0.05); } }
          // 抬起来
          bandLift.y += (bandLift.yTo - bandLift.y) * Math.min(1, dt * 1.2);
          band.position.y = TH + 0.009 + bandLift.y; pillar.scale.y = Math.max(0.001, bandLift.y + 0.01); pillar.position.y = TH + bandLift.y / 2; 
          // 视线
          GZ.a += (GZ.aTo - GZ.a) * Math.min(1, dt * 2.5); gazeMat.opacity = GZ.a * 0.7; if (GZ.a > 0.01) setGaze();
          // 阳台上的人：抬头
          if (LOOKUP.t >= 0 && LOOKUP.t < 1) LOOKUP.t = Math.min(1, LOOKUP.t + dt / 1.2);
          if (LOOKUP.t > 0) for (const p of nobles) { p.userData.head.position.z = 0.004 * LOOKUP.t; p.rotation.x = -0.12 * LOOKUP.t; }
          // 音符
          NT.on += (NT.onTo - NT.on) * Math.min(1, dt * 2); if (NT.on > 0.01) { const cv = noteCurve(); notes.forEach((s, i) => { const k = (t * 0.22 + i / notes.length) % 1; s.position.copy(cv.getPoint(k)); s.material.opacity = NT.on * Math.sin(k * Math.PI) * 0.95; }); } else notes.forEach((s) => { s.material.opacity = 0; });
        });

        // ── 键和点
        const onKey = (e) => {
          if (e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') { e.preventDefault(); if (ST.mode === 'book') { reset(); start(0); } else if (ST.mode === 'freeze') resume(); else freeze(); }
          else if (e.key === 'ArrowRight') { e.preventDefault(); if (ST.mode === 'freeze') resume(); }
          else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); const si = Math.max(0, ST.si - (ST.mode === 'freeze' ? 0 : 1)); SID++; audio.pause(); fake = null; reset(); start(si); }
          else if (e.key === 'ArrowUp' || e.key === 'Home') { e.preventDefault(); SID++; audio.pause(); fake = null; ST.mode = 'book'; reset(); fly(OVER(), 1.6); setHint('空格 开始读第 5 段'); }
        };
        addEventListener('keydown', onKey);
        BK.ready.then(() => { cut(OVER()); setHint('空格 开始读第 5 段'); });
        S.cleanup = () => { removeEventListener('keydown', onKey); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); audio.pause(); audio.src = ''; };
        S.start = (si = 0) => { SID++; audio.pause(); fake = null; reset(); start(si); }; S.freeze = freeze; S.resume = resume; S.ST = ST;
        S.state = () => ({ mode: ST.mode, si: ST.si, wi: ST.wi });
      },
      update() {},
      dispose() { gone = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      debug: {
        get S() { return S; },
        get at() { return S.state?.(); },
        qa: [
          { name: '书上', run: () => {}, wait: 2 },
          { name: '读第 5 段第一句', run: () => S.start(0), wait: 12 },
          { name: '接着读', run: () => S.resume(), wait: 6 },
          { name: '接着读最后一句', run: () => S.resume(), wait: 9 },
        ],
      },
    };
  },
};
