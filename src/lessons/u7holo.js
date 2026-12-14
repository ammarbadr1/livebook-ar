// 英语 九年级上册 Unit 7 · Section B 阅读《Chopin: A Great Inspiration》·“让世界本身呈现出语言的结构”（试做：第 5、7 段）。
// 课本第 66–67 页摊在书桌上；书页上方悬着一团全息投影。按空格开始朗读（现在是本机合成的朗读，以后换课本原录音），
// 读到哪个词，书上那个词亮起来，投影里就长出它说的东西，词和东西之间一根光线（演）。
// 停下来，这一句的结构在投影里显出来（讲）：定语从句＝在一堆里挑出那一个；被动＝镜头对着承受的一方、做事的人在边上；
// look down on＝站在高处往下看的视线；caused＝一个东西推着另一个东西。第 7 段最后一句停住时按 A，被动句和主动句来回换，看镜头对着谁。
// 点书上的第 5 段或第 7 段，就换到那一段。
import * as THREE from 'three';
import { englishWorld } from './kit/englishWorld.js';
import { openBook } from './kit/openBook.js';
import { createSfx } from './kit/sfx.js';
import { assetUrl } from './kit/assetUrl.js';

const SIL = '/english/chopin/sil/';
const AUD = '/audio/yingyu-9s/u7a/local/holo/';          // 本机合成的朗读（不上线）；正式版换课本原录音
const WORDS = {"p5": {"page": 74, "words": [{"w": "Polish", "b": [188, 1402, 276, 1448], "s": 0.0, "e": 0.96}, {"w": "folk", "b": [288, 1402, 345, 1448], "s": 0.96, "e": 1.24}, {"w": "music", "b": [357, 1402, 441, 1448], "s": 1.24, "e": 1.64}, {"w": "was", "b": [453, 1402, 508, 1448], "s": 1.64, "e": 2.02}, {"w": "a", "b": [520, 1402, 536, 1448], "s": 2.02, "e": 2.12}, {"w": "kind", "b": [548, 1402, 610, 1448], "s": 2.12, "e": 2.32}, {"w": "of", "b": [622, 1402, 652, 1448], "s": 2.32, "e": 2.46}, {"w": "music", "b": [664, 1402, 748, 1448], "s": 2.46, "e": 2.74}, {"w": "that", "b": [760, 1402, 813, 1448], "s": 2.74, "e": 3.06}, {"w": "some", "b": [825, 1402, 899, 1448], "s": 3.06, "e": 3.38}, {"w": "people", "b": [911, 1402, 1005, 1448], "s": 3.38, "e": 3.72}, {"w": "looked", "b": [1017, 1402, 1113, 1448], "s": 3.72, "e": 4.0}, {"w": "down", "b": [1125, 1402, 1203, 1448], "s": 4.0, "e": 4.22}, {"w": "on", "b": [1215, 1402, 1250, 1448], "s": 4.22, "e": 4.46}, {"w": "at", "b": [188, 1446, 214, 1492], "s": 4.46, "e": 4.58}, {"w": "the", "b": [227, 1446, 272, 1492], "s": 4.58, "e": 4.66}, {"w": "time—it", "b": [285, 1446, 406, 1492], "s": 4.66, "e": 5.82}, {"w": "was", "b": [419, 1446, 475, 1492], "s": 5.82, "e": 5.96}, {"w": "seen", "b": [489, 1446, 553, 1492], "s": 5.96, "e": 6.26}, {"w": "as", "b": [566, 1446, 596, 1492], "s": 6.26, "e": 6.52}, {"w": "too", "b": [610, 1446, 656, 1492], "s": 6.52, "e": 6.8}, {"w": "simple", "b": [669, 1446, 766, 1492], "s": 6.8, "e": 7.36}, {"w": "and", "b": [780, 1446, 831, 1492], "s": 7.36, "e": 7.68}, {"w": "common.", "b": [845, 1446, 980, 1492], "s": 7.68, "e": 8.04}, {"w": "But", "b": [994, 1446, 1046, 1492], "s": 8.3, "e": 8.86}, {"w": "it", "b": [1059, 1446, 1079, 1492], "s": 8.86, "e": 8.96}, {"w": "became", "b": [1093, 1446, 1203, 1492], "s": 8.96, "e": 9.26}, {"w": "an", "b": [1216, 1446, 1250, 1492], "s": 9.26, "e": 9.48}, {"w": "important", "b": [188, 1491, 327, 1537], "s": 9.48, "e": 9.94}, {"w": "characteristic", "b": [339, 1491, 530, 1537], "s": 9.94, "e": 10.84}, {"w": "of", "b": [542, 1491, 571, 1537], "s": 10.84, "e": 11.42}, {"w": "Chopin’s", "b": [584, 1491, 712, 1537], "s": 11.42, "e": 11.98}, {"w": "music.", "b": [725, 1491, 819, 1537], "s": 11.98, "e": 12.42}, {"w": "His", "b": [831, 1491, 880, 1537], "s": 12.78, "e": 13.3}, {"w": "use", "b": [892, 1491, 940, 1537], "s": 13.3, "e": 13.54}, {"w": "of", "b": [952, 1491, 981, 1537], "s": 13.54, "e": 13.72}, {"w": "Polish", "b": [994, 1491, 1083, 1537], "s": 13.72, "e": 14.1}, {"w": "folk", "b": [1095, 1491, 1152, 1537], "s": 14.1, "e": 14.44}, {"w": "music", "b": [1165, 1491, 1249, 1537], "s": 14.44, "e": 14.86}, {"w": "caused", "b": [188, 1535, 283, 1581], "s": 14.86, "e": 15.4}, {"w": "people", "b": [291, 1535, 384, 1581], "s": 15.4, "e": 15.76}, {"w": "to", "b": [393, 1535, 420, 1581], "s": 15.76, "e": 15.94}, {"w": "see", "b": [428, 1535, 473, 1581], "s": 15.94, "e": 16.16}, {"w": "it", "b": [481, 1535, 501, 1581], "s": 16.16, "e": 16.34}, {"w": "as", "b": [509, 1535, 538, 1581], "s": 16.34, "e": 16.64}, {"w": "a", "b": [547, 1535, 563, 1581], "s": 16.64, "e": 16.74}, {"w": "valuable", "b": [571, 1535, 689, 1581], "s": 16.74, "e": 17.2}, {"w": "art", "b": [698, 1535, 734, 1581], "s": 17.2, "e": 17.52}, {"w": "form.", "b": [743, 1535, 819, 1581], "s": 17.52, "e": 17.82}]}, "p7": {"page": 75, "words": [{"w": "When", "b": [202, 128, 287, 174], "s": 0.0, "e": 0.72}, {"w": "Chopin", "b": [300, 128, 406, 174], "s": 0.72, "e": 1.14}, {"w": "died", "b": [419, 128, 481, 174], "s": 1.14, "e": 1.38}, {"w": "from", "b": [493, 128, 563, 174], "s": 1.38, "e": 1.7}, {"w": "ill", "b": [576, 128, 606, 174], "s": 1.7, "e": 1.98}, {"w": "health", "b": [619, 128, 708, 174], "s": 1.98, "e": 2.26}, {"w": "at", "b": [721, 128, 747, 174], "s": 2.26, "e": 2.44}, {"w": "39,", "b": [760, 128, 804, 174], "s": 2.44, "e": 2.94}, {"w": "thousands", "b": [817, 128, 962, 174], "s": 3.6, "e": 4.0}, {"w": "of", "b": [975, 128, 1005, 174], "s": 4.0, "e": 4.22}, {"w": "people", "b": [1017, 128, 1114, 174], "s": 4.22, "e": 4.5}, {"w": "travelled", "b": [1127, 128, 1254, 174], "s": 4.5, "e": 4.9}, {"w": "from", "b": [1267, 128, 1336, 174], "s": 4.9, "e": 5.14}, {"w": "faraway", "b": [202, 173, 318, 218], "s": 5.14, "e": 5.66}, {"w": "countries", "b": [331, 173, 464, 218], "s": 5.66, "e": 6.08}, {"w": "to", "b": [477, 173, 504, 218], "s": 6.08, "e": 6.4}, {"w": "attend", "b": [517, 173, 606, 218], "s": 6.4, "e": 6.66}, {"w": "his", "b": [618, 173, 660, 218], "s": 6.66, "e": 6.86}, {"w": "funeral.", "b": [673, 173, 785, 218], "s": 6.86, "e": 7.2}, {"w": "Today,", "b": [798, 173, 894, 218], "s": 7.74, "e": 8.3}, {"w": "people", "b": [907, 173, 1003, 218], "s": 8.76, "e": 9.02}, {"w": "around", "b": [1016, 173, 1116, 218], "s": 9.02, "e": 9.32}, {"w": "the", "b": [1129, 173, 1172, 218], "s": 9.32, "e": 9.5}, {"w": "world", "b": [1185, 173, 1269, 218], "s": 9.5, "e": 9.76}, {"w": "still", "b": [1282, 173, 1337, 218], "s": 9.76, "e": 10.12}, {"w": "listen", "b": [202, 217, 278, 263], "s": 10.12, "e": 10.44}, {"w": "to", "b": [289, 217, 316, 263], "s": 10.44, "e": 10.6}, {"w": "his", "b": [328, 217, 368, 263], "s": 10.6, "e": 10.76}, {"w": "moving", "b": [380, 217, 487, 263], "s": 10.76, "e": 11.1}, {"w": "and", "b": [498, 217, 549, 263], "s": 11.1, "e": 11.4}, {"w": "often", "b": [560, 217, 632, 263], "s": 11.4, "e": 11.74}, {"w": "sad", "b": [643, 217, 690, 263], "s": 11.74, "e": 12.1}, {"w": "music.", "b": [701, 217, 793, 263], "s": 12.1, "e": 12.48}, {"w": "It", "b": [805, 217, 826, 263], "s": 12.86, "e": 13.4}, {"w": "is", "b": [837, 217, 861, 263], "s": 13.4, "e": 13.52}, {"w": "studied", "b": [872, 217, 973, 263], "s": 13.52, "e": 13.84}, {"w": "in", "b": [984, 217, 1012, 263], "s": 13.84, "e": 14.06}, {"w": "music", "b": [1023, 217, 1107, 263], "s": 14.06, "e": 14.32}, {"w": "schools,", "b": [1118, 217, 1232, 263], "s": 14.32, "e": 14.78}, {"w": "played", "b": [1243, 217, 1337, 263], "s": 15.06, "e": 15.48}, {"w": "by", "b": [202, 262, 237, 307], "s": 15.48, "e": 15.7}, {"w": "pianists,", "b": [246, 262, 362, 307], "s": 15.7, "e": 16.38}, {"w": "heard", "b": [371, 262, 449, 307], "s": 16.72, "e": 17.04}, {"w": "in", "b": [458, 262, 485, 307], "s": 17.04, "e": 17.26}, {"w": "films", "b": [494, 262, 566, 307], "s": 17.26, "e": 17.68}, {"w": "and", "b": [575, 262, 626, 307], "s": 17.68, "e": 17.92}, {"w": "on", "b": [635, 262, 670, 307], "s": 17.92, "e": 18.14}, {"w": "TV,", "b": [678, 262, 729, 307], "s": 18.14, "e": 18.46}, {"w": "and", "b": [738, 262, 789, 307], "s": 18.78, "e": 19.2}, {"w": "loved", "b": [798, 262, 876, 307], "s": 19.2, "e": 19.6}, {"w": "by", "b": [885, 262, 920, 307], "s": 19.6, "e": 19.82}, {"w": "listeners", "b": [929, 262, 1046, 307], "s": 19.82, "e": 20.26}, {"w": "young", "b": [1055, 262, 1143, 307], "s": 20.26, "e": 20.7}, {"w": "and", "b": [1152, 262, 1202, 307], "s": 20.7, "e": 21.0}, {"w": "old.", "b": [1211, 262, 1265, 307], "s": 21.0, "e": 21.34}]}};
const SILJ = {"gent1": {"w": 185, "h": 481, "head": [0.4405, 0.0083]}, "gent2": {"w": 145, "h": 481, "head": [0.5345, 0.0083]}, "gent3": {"w": 143, "h": 487, "head": [0.4336, 0.0082]}, "gent4": {"w": 154, "h": 487, "head": [0.4968, 0.0082]}, "pianist": {"w": 632, "h": 471, "head": [0.712, 0.0085]}, "reader": {"w": 510, "h": 472, "head": [0.2637, 0.0085]}, "lesson": {"w": 637, "h": 459, "head": [0.292, 0.0087]}, "lady": {"w": 355, "h": 499, "head": [0.4949, 0.008]}, "fiddler": {"w": 292, "h": 491, "head": [0.339, 0.0081]}, "piper": {"w": 201, "h": 494, "head": [0.4086, 0.0081]}, "dancers": {"w": 581, "h": 492, "head": [0.1119, 0.0081]}, "walkers": {"w": 625, "h": 470, "head": [0.8272, 0.0085]}, "concert": {"w": 626, "h": 477, "head": [0.7324, 0.0084]}, "students": {"w": 682, "h": 377, "head": [0.2094, 0.0106]}, "listeners": {"w": 527, "h": 439, "head": [0.1831, 0.0091]}, "tv": {"w": 553, "h": 462, "head": [0.5, 0.0087]}};
const V3 = THREE.Vector3;
const HOLO = new THREE.Color(0.32, 0.82, 1.0);
const GOLD = new THREE.Color(1.0, 0.82, 0.45);

// 每段的句子（词的序号范围）和“长出来”的节拍：at 是词的序号，读到这个词时发生
const PARA = {
  p5: {
    side: 'left', origin: new V3(1.0, 0.14, -0.5), view: { tgt: [0.45, 0.78, -0.35], el: 21, d: 4.7 },
    sentences: [[0, 23], [24, 32], [33, 48]],
    beats: [
      { at: 0, act: 'folk', word: [0, 2] },
      { at: 5, act: 'kinds', word: [4, 7] },
      { at: 9, act: 'balcony', word: [9, 10] },
      { at: 11, act: 'lookdown', word: [11, 13] },
      { at: 17, act: 'seen', word: [17, 23] },
      { at: 26, act: 'chopin', word: [26, 32] },
      { at: 34, act: 'use', word: [33, 38] },
      { at: 39, act: 'caused', word: [39, 39] },
      { at: 42, act: 'valued', word: [40, 48] },
    ],
    tags: [
      [{ to: 'folk', text: 'a kind of music  [that some people looked down on]', role: '定语从句：挑出是哪一种' }, { to: 'rays', text: 'look down on', role: '从高处往下看' }, { to: 'folk2', text: 'it was seen as too simple and common', role: '被动：镜头对着它（这种音乐）' }],
      [{ to: 'chopin', text: 'an important characteristic of Chopin’s music', role: '它成了肖邦音乐的一部分' }],
      [{ to: 'push', text: 'His use of Polish folk music  CAUSED  people to see it…', role: '因果：一个推着另一个' }, { to: 'folk', text: 'a valuable art form', role: '从被往下看，到被抬起来' }],
    ],
  },
  p7: {
    side: 'right', origin: new V3(-1.0, 0.14, -0.5), view: { tgt: [-0.4, 0.8, -0.45], el: 23, d: 4.8 },
    sentences: [[0, 18], [19, 32], [33, 54]],
    beats: [
      { at: 0, act: 'died', word: [0, 7] },
      { at: 8, act: 'walkers', word: [8, 18] },
      { at: 19, act: 'today', word: [19, 32] },
      { at: 33, act: 'schools', word: [33, 38] },
      { at: 39, act: 'pianists', word: [39, 41] },
      { at: 42, act: 'tv', word: [42, 47] },
      { at: 49, act: 'listeners', word: [48, 54] },
    ],
    tags: [
      [{ to: 'timeline', text: '1810 —— 1849   died at 39', role: '' }, { to: 'center', text: 'thousands of people travelled … to attend his funeral', role: '' }],
      [{ to: 'center', text: 'his moving and often sad music', role: '今天还在听' }],
      [{ to: 'center', text: 'It  (his music)', role: '被动：主角一直是它' }, { to: 'schools', text: 'studied in music schools', role: '' }, { to: 'pianists', text: 'played by pianists', role: '' }, { to: 'tv', text: 'heard in films and on TV', role: '' }, { to: 'listeners', text: 'loved by listeners young and old', role: '' }],
    ],
  },
};
const ACTIVE = { schools: 'Music schools study it.', pianists: 'Pianists play it.', tv: 'Films and TV play it.', listeners: 'Listeners young and old love it.' };

const CSS = `
.ho-hint{position:absolute;left:50%;bottom:2.6vh;transform:translateX(-50%);z-index:5;font:500 13px/1 "PingFang SC",sans-serif;color:rgba(230,246,255,.7);letter-spacing:.06em;pointer-events:none;white-space:nowrap;text-shadow:0 1px 6px rgba(0,0,0,.6)}
.ho-root .ew-top{background:none}
`;

export default {
  id: 'u7holo',
  fig: 'Section B 1b',
  title: 'Chopin: A Great Inspiration（全息试做）',
  flow: 'explore',
  ask: 'What is the power of music?',
  need: '让世界本身呈现出语言的结构。',
  conclusion: { crops: [{ page: 74, rect: [60, 360, 470, 570] }], quote: 'Chopin’s music encouraged his people.', src: '课本 · Unit 7 Section B' },

  create() {
    const group = new THREE.Group();
    let W = null, style = null, gone = false;
    const S = {};
    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 7', title: '', unit: '', director: false, exposure: 1.0, bloom: { strength: 0.9, radius: 0.55, threshold: 0.86 }, vignette: 0.18 });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { camera, scene, root } = W; root.classList.add('ho-root');
        const now = () => performance.now();
        const clamp01 = (x) => Math.min(1, Math.max(0, x));
        const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
        scene.background = new THREE.Color(0x313a48); scene.fog = new THREE.Fog(0x313a48, 7.5, 15);
        camera.near = 0.02; camera.far = 200; camera.fov = 36; camera.updateProjectionMatrix();
        const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; root.append(e); return e; };
        const sfx = createSfx();
        const wakeAudio = () => sfx.resume(); addEventListener('pointerdown', wakeAudio, true); addEventListener('keydown', wakeAudio, true);

        // ── 课本第 66–67 页摊在书桌上
        const BK = openBook(W, { left: '/books/yingyu-9s/hi/074.jpg', right: '/books/yingyu-9s/hi/075.jpg', pageH: 2.6 });
        scene.add(BK.group);
        const desk = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), new THREE.MeshStandardMaterial({ color: 0x7d6650, roughness: 0.8 })); desk.rotation.x = -Math.PI / 2; desk.position.y = -0.04; scene.add(desk);
        scene.add(new THREE.HemisphereLight(0xeef3fb, 0x4a3e33, 1.2));
        const key = new THREE.DirectionalLight(0xfff2e0, 1.25); key.position.set(-3, 6, 4); scene.add(key);

        // ── 全息的材料：剪影的轮廓发光、内部半透明、扫描线、轻微闪烁，从下往上“扫”出来
        const loadTex = (url) => { const t = new THREE.TextureLoader().load(assetUrl(url)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
        const holoMat = (tex, w, h, { ink = false } = {}) => new THREE.ShaderMaterial({
          uniforms: { map: { value: tex }, uCol: { value: HOLO.clone() }, uA: { value: 0 }, uShow: { value: 0 }, uT: { value: 0 }, uSel: { value: 0 }, uTex: { value: new THREE.Vector2(2 / w, 2 / h) }, uInk: { value: ink ? 1 : 0 } },
          transparent: true, depthWrite: false, side: THREE.DoubleSide,
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: `uniform sampler2D map; uniform vec3 uCol; uniform float uA; uniform float uShow; uniform float uT; uniform float uSel; uniform vec2 uTex; uniform float uInk; varying vec2 vUv;
            float A(vec2 p){ vec4 c = texture2D(map, p); return uInk > 0.5 ? dot(c.rgb, vec3(0.33)) : c.a; }
            void main(){
              float a = A(vUv);
              float n = min(min(A(vUv + vec2(uTex.x, 0.0)), A(vUv - vec2(uTex.x, 0.0))), min(A(vUv + vec2(0.0, uTex.y)), A(vUv - vec2(0.0, uTex.y))));
              float edge = clamp(a - n, 0.0, 1.0);
              float scan = 0.7 + 0.3 * sin(vUv.y * 420.0 - uT * 5.0);
              float vis = 1.0 - smoothstep(uShow - 0.03, uShow, vUv.y);
              float sweep = (1.0 - smoothstep(0.0, 0.045, abs(vUv.y - uShow))) * step(uShow, 1.0);
              vec3 glow = mix(uCol, vec3(1.0, 0.8, 0.4), uSel);
              vec3 tint = mix(vec3(0.05, 0.3, 0.42), vec3(0.42, 0.28, 0.06), uSel);
              float flick = 0.93 + 0.07 * sin(uT * 31.0 + vUv.y * 9.0);
              vec3 col; float al;
              if (uInk > 0.5) { col = glow * 2.0; al = clamp(a * 1.6, 0.0, 1.0); }
              else { col = tint * (0.75 + 0.35 * scan) + glow * (edge * 2.4 + sweep * a * 1.6) * flick; al = clamp(a * 0.55 * (0.82 + 0.18 * scan) + edge * 0.9 + sweep * a, 0.0, 1.0); }
              gl_FragColor = vec4(col, al * uA * vis);
            }`,
        });
        // 一个全息的人或物：剪影图 → 竖着的一片光
        const holo = (name, hgt, { flip = false } = {}) => {
          const j = SILJ[name], w = (hgt * j.w) / j.h, m = holoMat(loadTex(`${SIL}${name}.png`), j.w, j.h);
          const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, hgt), m); mesh.geometry.translate(0, hgt / 2, 0); if (flip) mesh.scale.x = -1;
          const o = { mesh, m, a: 0, aTo: 0, show: 0, showTo: 0, sel: 0, selTo: 0, h: hgt, w, name };
          return o;
        };
        const HL = [];          // 所有全息物，每帧更新
        const track = (o) => { HL.push(o); return o; };

        // 全息投影台：书页上一圈光（光源）＋一道很淡的光锥＋投影里的地面圈
        const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(200,240,255,.45)'); r.addColorStop(1, 'rgba(200,240,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const addMat = (opts = {}) => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, ...opts });
        const stage = new THREE.Group(); stage.scale.setScalar(1.3); scene.add(stage);
        const shade = new THREE.Mesh(new THREE.CircleGeometry(1.45, 64), new THREE.MeshBasicMaterial({ map: glowTex, color: 0x0b2838, transparent: true, opacity: 0.35, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.scale.set(1, 0.62, 1); shade.position.y = -0.11; stage.add(shade);
        const plate = new THREE.Mesh(new THREE.CircleGeometry(1.35, 64), addMat({ map: glowTex, color: 0x7fdcff, opacity: 0.22 })); plate.rotation.x = -Math.PI / 2; plate.scale.set(1, 0.62, 1); stage.add(plate);
        const ringGeo = (r) => { const pts = []; for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2; pts.push(new V3(Math.cos(a) * r, 0, Math.sin(a) * r * 0.62)); } return new THREE.BufferGeometry().setFromPoints(pts); };
        const rings = [1.3, 0.95, 0.5].map((r, i) => { const l = new THREE.Line(ringGeo(r), new THREE.LineBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: [0.55, 0.25, 0.18][i], blending: THREE.AdditiveBlending, depthWrite: false })); l.position.y = 0.002; stage.add(l); return l; });
        const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.35, 1.2, 48, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uA: { value: 0.0 } },
          vertexShader: 'varying float vY; void main(){ vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'uniform float uA; varying float vY; void main(){ float k = smoothstep(0.6, -0.6, vY); gl_FragColor = vec4(vec3(0.4, 0.8, 1.0) * k * 0.045 * uA, 1.0); }' }));
        cone.scale.set(1, 1, 0.62); cone.position.y = 0.6; stage.add(cone);
        // 飘在投影里的光点
        const pn = 220, ppos = new Float32Array(pn * 3); for (let i = 0; i < pn; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 1.25; ppos.set([Math.cos(a) * r, Math.random() * 1.15, Math.sin(a) * r * 0.62], i * 3); }
        const pgeo = new THREE.BufferGeometry(); pgeo.setAttribute('position', new THREE.BufferAttribute(ppos, 3));
        const motes = new THREE.Points(pgeo, new THREE.PointsMaterial({ map: glowTex, color: 0x9fe8ff, size: 0.022, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })); motes.frustumCulled = false; stage.add(motes);

        // ── 世界里的字（全息的小标签，总是转向镜头）
        const tagTex = (text, role) => {
          const c = document.createElement('canvas'), x = c.getContext('2d'); const f1 = '600 44px Georgia, serif', f2 = '500 30px "PingFang SC", sans-serif';
          x.font = f1; const w1 = x.measureText(text).width; x.font = f2; const w2 = role ? x.measureText(role).width : 0;
          c.width = Math.ceil(Math.max(w1, w2) + 40); c.height = role ? 112 : 66;
          x.fillStyle = 'rgba(8,30,42,.72)'; x.beginPath(); x.roundRect?.(2, 2, c.width - 4, c.height - 4, 14); if (!x.roundRect) x.rect(2, 2, c.width - 4, c.height - 4); x.fill(); x.strokeStyle = 'rgba(140,225,255,.7)'; x.lineWidth = 2; x.stroke();
          x.font = f1; x.fillStyle = '#e8fbff'; x.shadowColor = 'rgba(120,220,255,.9)'; x.shadowBlur = 10; x.fillText(text, 20, 48);
          if (role) { x.font = f2; x.fillStyle = '#ffd98a'; x.shadowColor = 'rgba(255,200,120,.8)'; x.fillText(role, 20, 96); }
          const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { t, w: c.width, h: c.height };
        };
        const tag = (text, role = '') => { const { t, w, h } = tagTex(text, role); const m = new THREE.Mesh(new THREE.PlaneGeometry(w / 820, h / 820), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false, depthTest: false })); m.renderOrder = 20; stage.add(m); return { m, a: 0, aTo: 0 }; };
        const TAGS = [];

        // ── 光线：书上的词 ↔ 全息里的东西；沿线流动，画出来再慢慢退
        const threadMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uProg: { value: 0 }, uA: { value: 1 }, uT: { value: 0 }, uCol: { value: HOLO.clone() } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'uniform float uProg; uniform float uA; uniform float uT; uniform vec3 uCol; varying vec2 vUv; void main(){ if (vUv.x > uProg) discard; float f = 0.6 + 0.4 * sin(vUv.x * 60.0 - uT * 9.0); gl_FragColor = vec4(uCol * f * 2.2 * uA, 1.0); }' });
        const THREADS = [];
        const thread = (from, to, { keep = false, col = null } = {}) => {
          const mid = from.clone().lerp(to, 0.5); mid.y = Math.max(from.y, to.y) + 0.25;
          const geo = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(from, mid, to), 48, 0.0032, 6, false);
          const m = threadMat(); if (col) m.uniforms.uCol.value.copy(col);
          const mesh = new THREE.Mesh(geo, m); mesh.renderOrder = 15; scene.add(mesh);
          const t = { mesh, m, t0: now(), keep }; THREADS.push(t); return t;
        };
        const clearThreads = () => { for (const t of THREADS) { scene.remove(t.mesh); t.mesh.geometry.dispose(); } THREADS.length = 0; };
        // 书上一个词（或一串词）的位置（纸面上一点点）
        const wordAt = (pk, i0, i1 = i0) => { const P = WORDS[pk], ws = P.words.slice(i0, i1 + 1), x0 = Math.min(...ws.map((w) => w.b[0])), x1 = Math.max(...ws.map((w) => w.b[2])), y0 = Math.min(...ws.map((w) => w.b[1])), y1 = Math.max(...ws.map((w) => w.b[3])); return BK.at(PARA[pk].side, (x0 + x1) / 2, (y0 + y1) / 2, 0.006); };
        // 书上正在读的词：一块随着走的光（像手指着读）
        const hiMat = new THREE.MeshBasicMaterial({ color: 0xffd400, transparent: true, opacity: 0, depthWrite: false });
        const hiQuad = new THREE.Mesh(new THREE.BufferGeometry(), hiMat); hiQuad.renderOrder = 12; scene.add(hiQuad);
        const sentMat = new THREE.MeshBasicMaterial({ color: 0xfff3c0, transparent: true, opacity: 0, depthWrite: false });
        const sentMesh = new THREE.Mesh(new THREE.BufferGeometry(), sentMat); sentMesh.renderOrder = 11; scene.add(sentMesh);
        const quadGeo = (pk, boxes, pad = 4) => {
          const side = PARA[pk].side, pos = [];
          for (const b of boxes) { const a = BK.at(side, b[0] - pad, b[1] - pad, 0.004), c = BK.at(side, b[2] + pad, b[1] - pad, 0.004), d = BK.at(side, b[2] + pad, b[3] + pad, 0.004), e = BK.at(side, b[0] - pad, b[3] + pad, 0.004); pos.push(...a.toArray(), ...c.toArray(), ...d.toArray(), ...a.toArray(), ...d.toArray(), ...e.toArray()); }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); return g;
        };
        const showWord = (pk, i) => { hiQuad.geometry.dispose(); hiQuad.geometry = quadGeo(pk, [WORDS[pk].words[i].b], 3); };
        const showSentence = (pk, si) => { const [a, b] = PARA[pk].sentences[si]; sentMesh.geometry.dispose(); sentMesh.geometry = quadGeo(pk, WORDS[pk].words.slice(a, b + 1).map((w) => w.b), 5); sentMat.opacity = 0.28; };

        // ── 两段各自的世界
        const W5 = {}, W7 = {};
        const g5 = new THREE.Group(), g7 = new THREE.Group(); stage.add(g5, g7);
        // 第 5 段：左边地上跳舞拉琴吹笛的一群（波兰民间音乐）；后面另一种音乐（宫廷音乐会）；右边高处一个阳台，几位体面的人站在上面往下看；后面中间是钢琴前的肖邦
        W5.fiddler = track(holo('fiddler', 0.42)); W5.fiddler.mesh.position.set(-1.0, 0, 0.12);
        W5.dancers = track(holo('dancers', 0.42)); W5.dancers.mesh.position.set(-0.6, 0, 0.18);
        W5.piper = track(holo('piper', 0.42)); W5.piper.mesh.position.set(-0.22, 0, 0.1);
        W5.concert = track(holo('concert', 0.32)); W5.concert.mesh.position.set(0.0, 0, -0.42);
        const balc = new THREE.Group(); balc.position.set(0.72, 0, -0.05); g5.add(balc);
        const BH = 0.5;          // 阳台的高度
        const balcLines = (() => { const p = [], add = (a, b) => p.push(new V3(...a), new V3(...b)); const x0 = -0.42, x1 = 0.42, z0 = -0.2, z1 = 0.18;
          for (const z of [z0, z1]) add([x0, BH, z], [x1, BH, z]); add([x0, BH, z0], [x0, BH, z1]); add([x1, BH, z0], [x1, BH, z1]);
          for (const x of [x0, x1]) for (const z of [z0, z1]) add([x, 0, z], [x, BH, z]);
          for (let i = 0; i <= 8; i++) { const x = x0 + (i / 8) * (x1 - x0); add([x, BH, z1], [x, BH + 0.12, z1]); } add([x0, BH + 0.12, z1], [x1, BH + 0.12, z1]);
          const g = new THREE.BufferGeometry().setFromPoints(p); return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); })();
        balc.add(balcLines);
        W5.balc = { mesh: balcLines, a: 0, aTo: 0, line: true };
        W5.gent1 = track(holo('gent1', 0.36, { flip: true })); W5.gent1.mesh.position.set(-0.24, BH, -0.02); balc.add(W5.gent1.mesh);
        W5.lady = track(holo('lady', 0.36, { flip: true })); W5.lady.mesh.position.set(0.02, BH, -0.06); balc.add(W5.lady.mesh);
        W5.gent2 = track(holo('gent2', 0.36, { flip: true })); W5.gent2.mesh.position.set(0.26, BH, -0.02); balc.add(W5.gent2.mesh);
        W5.chopin = track(holo('pianist', 0.36)); W5.chopin.mesh.position.set(-0.25, 0, -0.62);
        for (const k of ['fiddler', 'dancers', 'piper', 'concert', 'chopin']) g5.add(W5[k].mesh);
        // 民间舞的那一群站的台子（被抬起来的时候亮起来）
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.02, 48, 1, true), addMat({ color: 0xffd27a, opacity: 0, side: THREE.DoubleSide })); ped.scale.set(1, 1, 0.5); ped.position.set(-0.6, 0, 0.14); g5.add(ped);
        const FOLK = ['fiddler', 'dancers', 'piper'];
        W5.lift = 0; W5.liftTo = 0;
        // 往下看的视线（从阳台上的人的眼睛，到地上那一群）
        const rays = [];
        const makeRays = (up) => { for (const r of rays) { g5.remove(r.mesh); r.mesh.geometry.dispose(); } rays.length = 0;
          for (const k of ['gent1', 'lady', 'gent2']) { const o = W5[k]; const from = new V3(balc.position.x + o.mesh.position.x - 0.03, BH + 0.33, balc.position.z + o.mesh.position.z); const to = new V3(-0.6 + (Math.random() - 0.5) * 0.3, (up ? 0.62 : 0) + 0.24, 0.16);
            const geo = new THREE.TubeGeometry(new THREE.LineCurve3(from, to), 24, 0.0028, 5, false); const m = threadMat(); m.uniforms.uCol.value.copy(up ? GOLD : HOLO); const mesh = new THREE.Mesh(geo, m); g5.add(mesh); rays.push({ mesh, m, prog: 0 }); } };
        W5.raysOn = 0; W5.raysTo = 0;
        // 民间音乐流进钢琴：一串音符光点沿着弧线走
        const noteTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#ffffff'; x.font = '52px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = '#9fe8ff'; x.shadowBlur = 10; x.fillText('♪', 32, 34); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
        const NN = 18, npos = new Float32Array(NN * 3), ngeo = new THREE.BufferGeometry(); ngeo.setAttribute('position', new THREE.BufferAttribute(npos, 3));
        const notes = new THREE.Points(ngeo, new THREE.PointsMaterial({ map: noteTex, color: 0xbff2ff, size: 0.09, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); notes.frustumCulled = false; g5.add(notes);
        const noteCurve = new THREE.QuadraticBezierCurve3(new V3(-0.6, 0.35, 0.15), new V3(-0.55, 0.95, -0.3), new V3(-0.2, 0.3, -0.6));
        W5.notesOn = 0; W5.notesTo = 0;
        // 推：从肖邦的钢琴推向阳台上的人的一道光波
        const pushMesh = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.008, 8, 48), addMat({ color: 0xffd27a, opacity: 0 })); g5.add(pushMesh);
        W5.push = -1;

        // 第 7 段：上方一条时间轴；中间一点光；从远处走来的人；今天，中间是他的乐谱；四周四拨人（音乐学校、钢琴家、电影电视、老老少少的听众）
        const tl = new THREE.Group(); tl.position.set(0, 1.08, -0.2); g7.add(tl);
        const tlLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V3(-0.95, 0, 0), new V3(0.35, 0, 0)]), new THREE.LineBasicMaterial({ color: 0x9fe8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); tl.add(tlLine);
        const tlToday = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V3(0.35, 0, 0), new V3(1.05, 0, 0)]), new THREE.LineDashedMaterial({ color: 0x9fe8ff, dashSize: 0.03, gapSize: 0.025, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); tlToday.computeLineDistances(); tl.add(tlToday);
        const tl1810 = tag('1810'), tl1849 = tag('1849', '39 岁'), tlNow = tag('today');
        tl1810.m.position.set(-0.95, 1.16, -0.2); tl1849.m.position.set(0.35, 1.18, -0.2); tlNow.m.position.set(1.05, 1.16, -0.2);
        for (const t of [tl1810, tl1849, tlNow]) { g7.add(t.m); }
        W7.tl = { a: 0, aTo: 0, todayA: 0, todayTo: 0 };
        const candle = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), addMat({ map: glowTex, color: 0xffe3b0, opacity: 0 })); candle.position.set(0, 0.22, 0); g7.add(candle);
        W7.candle = { a: 0, aTo: 0 };
        const walkers = [];
        for (let i = 0; i < 26; i++) { const o = holo('walkers', 0.11 + Math.random() * 0.04); const ang = -Math.PI * 0.95 + (i / 25) * Math.PI * 1.9 + (Math.random() - 0.5) * 0.1; const r0 = 1.25; o.from = new V3(Math.cos(ang) * r0, 0, Math.sin(ang) * r0 * 0.62); o.to = new V3(Math.cos(ang) * 0.32, 0, Math.sin(ang) * 0.2); o.mesh.position.copy(o.from); o.mesh.scale.x = Math.cos(ang) > 0 ? -1 : 1; o.delay = Math.random() * 0.8; g7.add(o.mesh); walkers.push(track(o)); }
        W7.walk = -1;
        // 乐谱：肖邦手稿的谱线，弯成一段弧，浮在中间
        const msTex = new THREE.TextureLoader().load(assetUrl('/english/chopin/ms/s1-lines.png')); msTex.colorSpace = THREE.SRGBColorSpace;
        const msGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.24, 64, 1, true, -Math.PI * 0.42, Math.PI * 0.84); msGeo.translate(0, 0, 0);
        const msMat = holoMat(msTex, 1660, 320, { ink: true }); msMat.side = THREE.DoubleSide;
        const ms = new THREE.Mesh(msGeo, msMat); ms.position.set(0, 0.45, -0.05); ms.rotation.y = Math.PI; g7.add(ms);
        W7.ms = { mesh: ms, m: msMat, a: 0, aTo: 0, show: 0, showTo: 0, sel: 0, selTo: 0 }; HL.push(W7.ms);
        W7.schools = track(holo('students', 0.26)); W7.schools.mesh.position.set(-0.95, 0, 0.16);
        W7.pianists = track(holo('concert', 0.3)); W7.pianists.mesh.position.set(-0.55, 0, -0.5);
        W7.tv = track(holo('tv', 0.3)); W7.tv.mesh.position.set(0.55, 0, -0.5);
        W7.listeners = track(holo('listeners', 0.3)); W7.listeners.mesh.position.set(0.92, 0, 0.16);
        W7.chopin = track(holo('pianist', 0.32)); W7.chopin.mesh.position.set(0, 0, -0.1);
        for (const k of ['schools', 'pianists', 'tv', 'listeners', 'chopin']) g7.add(W7[k].mesh);
        const beams = {};
        for (const k of ['schools', 'pianists', 'tv', 'listeners']) { const o = W7[k]; const from = o.mesh.position.clone().add(new V3(0, o.h * 0.55, 0)); const to = new V3(0, 0.45, -0.05); const geo = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(from, from.clone().lerp(to, 0.5).add(new V3(0, 0.18, 0)), to), 40, 0.0045, 6, false); const m = threadMat(); const mesh = new THREE.Mesh(geo, m); g7.add(mesh); beams[k] = { mesh, m, prog: 0, progTo: 0 }; }
        W7.activeMode = false;

        // ── 镜头
        const R = { pos: new V3(0, 3, 4), tgt: new V3(), from: null, t0: 0, dur: 1, to: null, orbit: 0, orbitTo: 0 };
        const fly = (v, dur = 1.6) => { R.from = { pos: R.pos.clone(), tgt: R.tgt.clone() }; R.to = v; R.t0 = now(); R.dur = dur * 1000; };
        const cut = (v) => { R.from = null; R.to = v; R.pos.copy(v.pos); R.tgt.copy(v.tgt); };
        const viewFor = (pk) => { const v = PARA[pk].view, t = new V3(...v.tgt), el = THREE.MathUtils.degToRad(v.el); return { tgt: t, pos: t.clone().add(new V3(0, Math.sin(el) * v.d, Math.cos(el) * v.d)) }; };
        const OVER = () => { const t = new V3(0, 0, 0.05); const el = THREE.MathUtils.degToRad(52), d = 5.6; return { tgt: t, pos: t.clone().add(new V3(0, Math.sin(el) * d, Math.cos(el) * d)) }; };

        // ── 状态
        const ST = { pk: null, playing: false, si: 0, wi: -1, bi: 0, mode: 'book' };          // mode: book / play / pause
        let SID = 0;
        const audio = new Audio(); audio.preload = 'auto';
        const bg = new Audio(assetUrl('/english/chopin/nocturne.m4a')); bg.loop = true; bg.volume = 0;
        let fake = null;
        const tNow = () => (fake ? fake.t : audio.currentTime);
        const hint = el('ho-hint');
        const setHint = (s) => { hint.textContent = s; };

        const resetWorld = (pk) => {
          for (const o of HL) { o.aTo = 0; o.a = 0; o.show = 0; o.showTo = 0; o.selTo = 0; o.sel = 0; }
          W5.balc.aTo = 0; W5.balc.a = 0; W5.raysTo = 0; W5.raysOn = 0; for (const r of rays) { g5.remove(r.mesh); } rays.length = 0; W5.notesTo = 0; W5.liftTo = 0; W5.lift = 0; W5.push = -1; ped.material.opacity = 0;
          W7.tl.aTo = 0; W7.tl.a = 0; W7.tl.todayTo = 0; W7.candle.aTo = 0; W7.walk = -1; for (const b of Object.values(beams)) { b.progTo = 0; b.prog = 0; } W7.activeMode = false;
          for (const t of TAGS) { stage.remove(t.m); } TAGS.length = 0; clearThreads();
          g5.visible = pk === 'p5'; g7.visible = pk === 'p7';
          stage.position.copy(PARA[pk].origin);
        };
        const appear = (o, sel = 0) => { o.aTo = 1; o.showTo = 1.12; o.selTo = sel; };
        const dimTo = (o, a) => { o.aTo = a; };
        // 一个节拍：长出来、连一根光线
        const ACT = {
          folk: (pk) => { for (const k of FOLK) appear(W5[k]); thr(pk, [0, 2], W5.dancers); },
          kinds: (pk) => { appear(W5.concert); thr(pk, [4, 7], W5.concert); },
          balcony: (pk) => { W5.balc.aTo = 1; for (const k of ['gent1', 'lady', 'gent2']) appear(W5[k]); thr(pk, [9, 10], W5.lady); },
          lookdown: (pk) => { makeRays(false); W5.raysTo = 1; dimTo(W5.concert, 0.25); for (const k of FOLK) W5[k].selTo = 0.0; thr(pk, [11, 13], W5.dancers); },
          seen: (pk) => { for (const k of ['gent1', 'lady', 'gent2']) dimTo(W5[k], 0.45); W5.raysTo = 0.5; R.orbitTo = -0.12; thr(pk, [17, 23], W5.dancers); },
          chopin: (pk) => { W5.concert.aTo = 0; appear(W5.chopin); W5.notesTo = 1; R.orbitTo = 0; thr(pk, [26, 32], W5.chopin); },
          use: (pk) => { W5.notesTo = 1; thr(pk, [33, 38], W5.chopin); },
          caused: (pk) => { W5.push = 0; sfx.chime?.(); thr(pk, [39, 39], W5.gent1, GOLD); },
          valued: (pk) => { W5.liftTo = 1; ped.material.opacity = 0.0; for (const k of FOLK) W5[k].selTo = 1; for (const k of ['gent1', 'lady', 'gent2']) dimTo(W5[k], 1); makeRays(true); W5.raysTo = 1; thr(pk, [45, 48], W5.dancers, GOLD); },
          died: (pk) => { W7.tl.aTo = 1; appear(W7.chopin); setTimeout(() => { W7.chopin.aTo = 0; W7.candle.aTo = 1; }, 1600); thr(pk, [0, 7], W7.chopin); },
          walkers: (pk) => { W7.walk = 0; for (const o of walkers) appear(o); thr(pk, [8, 10], walkers[13]); },
          today: (pk) => { W7.tl.todayTo = 1; W7.candle.aTo = 0.3; for (const o of walkers) o.aTo = 0; appear(W7.ms); thr(pk, [27, 32], W7.ms); },
          schools: (pk) => { appear(W7.schools); beams.schools.progTo = 1; thr(pk, [35, 38], W7.schools); },
          pianists: (pk) => { appear(W7.pianists); beams.pianists.progTo = 1; thr(pk, [39, 41], W7.pianists); },
          tv: (pk) => { appear(W7.tv); beams.tv.progTo = 1; thr(pk, [42, 47], W7.tv); },
          listeners: (pk) => { appear(W7.listeners); beams.listeners.progTo = 1; thr(pk, [49, 54], W7.listeners); },
        };
        const anchorOf = (o) => { const p = new V3(); o.mesh.getWorldPosition(p); return p.add(new V3(0, (o.h || 0.3) * 0.6, 0)); };
        const thr = (pk, [a, b], o, col) => thread(wordAt(pk, a, b), anchorOf(o), { col });

        // 停下来：这一句的结构在世界里显出来（标签挂在东西上，光线连回书上的词）
        const explain = () => {
          const pk = ST.pk, si = ST.si; for (const t of TAGS) stage.remove(t.m); TAGS.length = 0; clearThreads();
          const spec = PARA[pk].tags[si] || [];
          const place = { folk: () => new V3(-0.6, 0.66 + (W5.lift * 0.62), 0.2), folk2: () => new V3(-0.6, 0.9 + (W5.lift * 0.62), 0.2), rays: () => new V3(0.62, 1.0, -0.12), chopin: () => new V3(-0.25, 0.5, -0.55), push: () => new V3(0.25, 0.78, -0.2),
            timeline: () => new V3(-0.3, 1.3, -0.2), center: () => new V3(0, W7.activeMode ? 0.95 : 1.02, 0.05), schools: () => new V3(-0.78, 0.5, 0.18), pianists: () => new V3(-0.66, 0.6, -0.48), tv: () => new V3(0.66, 0.6, -0.48), listeners: () => new V3(0.76, 0.52, 0.18) };
          for (const s of spec) {
            let text = s.text, role = s.role;
            if (pk === 'p7' && si === 2 && W7.activeMode) { if (s.to === 'center') { text = 'it'; role = '主动：做事的人成了主角'; } else if (ACTIVE[s.to]) text = ACTIVE[s.to]; }
            const t = tag(text, role); t.m.position.copy(place[s.to]?.() || new V3()); t.aTo = 1; TAGS.push(t);
          }
          // 这一句关键的几处，光线留着
          for (const b of PARA[pk].beats.filter((x) => x.at >= PARA[pk].sentences[si][0] && x.at <= PARA[pk].sentences[si][1])) { const tgtO = { folk: W5.dancers, kinds: W5.concert, balcony: W5.lady, lookdown: W5.dancers, seen: W5.dancers, chopin: W5.chopin, use: W5.chopin, caused: W5.gent1, valued: W5.dancers, died: W7.candle.a > 0.5 ? null : W7.chopin, walkers: walkers[13], today: W7.ms, schools: W7.schools, pianists: W7.pianists, tv: W7.tv, listeners: W7.listeners }[b.act]; if (tgtO) { const t = thread(wordAt(pk, b.word[0], b.word[1]), anchorOf(tgtO), { keep: true }); t.m.uniforms.uProg.value = 1; } }
          showSentence(pk, si);
          setHint(pk === 'p7' && si === 2 ? '空格 接着读 · A 换成主动句，看镜头对着谁 · ← → 上一句 / 下一句' : '空格 接着读 · ← → 上一句 / 下一句 · 点书上另一段换一段');
        };
        const hideExplain = () => { for (const t of TAGS) t.aTo = 0; clearThreads(); sentMat.opacity = 0; };

        // ── 读
        const startPara = (pk, fromSi = 0) => {
          const my = ++SID; ST.pk = pk; ST.mode = 'play'; ST.si = fromSi; resetWorld(pk);
          const s0 = WORDS[pk].words[PARA[pk].sentences[fromSi][0]].s;
          // 跳到某一句：前面的节拍一下子都长好
          for (const b of PARA[pk].beats) if (b.at < PARA[pk].sentences[fromSi][0]) { ACT[b.act](pk); clearThreads(); }
          for (const o of HL) if (o.aTo > 0) { o.a = o.aTo; o.show = o.showTo; }
          ST.bi = PARA[pk].beats.findIndex((b) => b.at >= PARA[pk].sentences[fromSi][0]); if (ST.bi < 0) ST.bi = PARA[pk].beats.length;
          fly(viewFor(pk), 1.8);
          audio.src = assetUrl(`${AUD}${pk}.m4a`); fake = null;
          setTimeout(() => { if (my !== SID) return; try { audio.currentTime = s0; } catch {} audio.play().catch(() => { fake = { t: s0 }; }); bg.play().catch(() => {}); ST.playing = true; hideExplain(); setHint('空格 停下来看这一句的结构'); }, 900);
        };
        const pause = () => { if (!ST.playing) return; ST.playing = false; audio.pause(); fake = fake ? { ...fake, paused: true } : null; ST.mode = 'pause'; R.orbitTo = 0.1; explain(); if (ST.pk === 'p7' && ST.si === 2) { W7.activeMode = false; R.orbitTo = 0; fly(focusView(), 1.4); } };
        const resume = () => { if (ST.mode !== 'pause') return; hideExplain(); R.orbitTo = 0; W7.activeMode = false; if (ST.pk) fly(viewFor(ST.pk), 1.0); ST.mode = 'play'; ST.playing = true; if (fake) fake.paused = false; else audio.play().catch(() => { fake = { t: audio.currentTime }; }); setHint('空格 停下来看这一句的结构'); };
        const jump = (d) => { if (!ST.pk) return; const n = PARA[ST.pk].sentences.length, si = Math.max(0, Math.min(n - 1, ST.si + d)); startPara(ST.pk, si); };
        const focusView = () => { const o = PARA.p7.origin, k = stage.scale.x; if (W7.activeMode) { const t = new V3(o.x, o.y + 0.32 * k, o.z); const el = THREE.MathUtils.degToRad(30), d = 5.6; return { tgt: t, pos: t.clone().add(new V3(0, Math.sin(el) * d, Math.cos(el) * d)) }; } const t = new V3(o.x, o.y + 0.5 * k, o.z - 0.05 * k); const el = THREE.MathUtils.degToRad(17), d = 3.9; return { tgt: t, pos: t.clone().add(new V3(0, Math.sin(el) * d, Math.cos(el) * d)) }; };
        const toggleActive = () => { if (ST.mode !== 'pause' || ST.pk !== 'p7' || ST.si !== 2) return; W7.activeMode = !W7.activeMode; explain(); fly(focusView(), 1.2); sfx.chime?.(); };

        W.tick((dt, t) => {
          // 镜头
          if (R.to) { if (R.from) { const k = clamp01((now() - R.t0) / R.dur), e = ease(k); R.pos.lerpVectors(R.from.pos, R.to.pos, e); R.tgt.lerpVectors(R.from.tgt, R.to.tgt, e); if (k >= 1) R.from = null; } else { R.pos.copy(R.to.pos); R.tgt.copy(R.to.tgt); } }
          R.orbit += (R.orbitTo - R.orbit) * Math.min(1, dt * 0.8);
          const off = R.pos.clone().sub(R.tgt).applyAxisAngle(new V3(0, 1, 0), R.orbit + Math.sin(t * 0.13) * 0.015);
          camera.position.copy(R.tgt).add(off); camera.lookAt(R.tgt);
          // 读到哪
          if (fake && !fake.paused && ST.playing) fake.t += dt;
          if (ST.pk && ST.playing) {
            const tt = tNow(), P = PARA[ST.pk], ws = WORDS[ST.pk].words;
            let wi = -1; for (let i = 0; i < ws.length; i++) if (tt >= ws[i].s - 0.02) wi = i;
            if (wi !== ST.wi && wi >= 0) { ST.wi = wi; showWord(ST.pk, wi); }
            while (ST.bi < P.beats.length && wi >= P.beats[ST.bi].at) { ACT[P.beats[ST.bi].act](ST.pk); ST.bi++; }
            const si = P.sentences.findIndex(([a, b]) => wi >= a && wi <= b); if (si >= 0) ST.si = si;
            if (tt >= ws[ws.length - 1].e + 0.3 || (audio.ended && !fake)) { ST.playing = false; ST.mode = 'pause'; ST.si = P.sentences.length - 1; explain(); if (ST.pk === 'p7') { W7.activeMode = false; fly(focusView(), 1.4); setHint('读完了 · A 换成主动句，看镜头对着谁 · ← 回到上一句'); } else setHint('读完了 · ← 回到上一句 · 7 读第 7 段'); }
          }
          bg.volume += ((ST.playing ? 0.07 : ST.mode === 'pause' ? 0.04 : 0) - bg.volume) * Math.min(1, dt * 2);
          // 全息物
          for (const o of HL) {
            o.a += (o.aTo - o.a) * Math.min(1, dt * 3.5); o.show += (o.showTo - o.show) * Math.min(1, dt * 1.6); o.sel += (o.selTo - o.sel) * Math.min(1, dt * 3);
            const u = o.m.uniforms; u.uA.value = o.a; u.uShow.value = o.show; u.uT.value = t; u.uSel.value = o.sel; o.mesh.visible = o.a > 0.01;
            if (o.mesh.geometry.type === 'PlaneGeometry') { o.mesh.quaternion.copy(camera.quaternion); o.mesh.rotation.x = 0; o.mesh.rotation.z = 0; const yaw = Math.atan2(camera.position.x - stage.position.x - o.mesh.position.x, camera.position.z - stage.position.z - o.mesh.position.z); o.mesh.rotation.set(0, yaw, 0); if (o.mesh.scale.x < 0) o.mesh.rotation.y = yaw; }
          }
          W5.balc.a += (W5.balc.aTo - W5.balc.a) * Math.min(1, dt * 3); balcLines.material.opacity = W5.balc.a * 0.85;
          W5.raysOn += (W5.raysTo - W5.raysOn) * Math.min(1, dt * 3); for (const r of rays) { r.prog = Math.min(1, r.prog + dt * 1.3); r.m.uniforms.uProg.value = r.prog; r.m.uniforms.uA.value = W5.raysOn; r.m.uniforms.uT.value = t; }
          W5.notesOn += (W5.notesTo - W5.notesOn) * Math.min(1, dt * 2); notes.material.opacity = W5.notesOn * 0.95;
          if (W5.notesOn > 0.01) { const a = ngeo.attributes.position; for (let i = 0; i < NN; i++) { const k = ((t * 0.28 + i / NN) % 1); const p = noteCurve.getPoint(k); a.setXYZ(i, p.x + Math.sin(t * 3 + i) * 0.015, p.y, p.z); } a.needsUpdate = true; }
          W5.lift += (W5.liftTo - W5.lift) * Math.min(1, dt * 1.4); for (const k of FOLK) W5[k].mesh.position.y = W5.lift * 0.62; ped.position.y = W5.lift * 0.62 - 0.01; ped.material.opacity = W5.lift * 0.5;
          if (W5.push >= 0) { W5.push = Math.min(1.2, W5.push + dt * 0.9); const k = Math.min(1, W5.push); pushMesh.position.lerpVectors(new V3(-0.2, 0.3, -0.55), new V3(0.6, BH + 0.25, -0.05), ease(k)); pushMesh.lookAt(camera.position); pushMesh.scale.setScalar(0.6 + k * 1.4); pushMesh.material.opacity = (1 - k) * 0.9 + (k >= 1 ? 0 : 0); if (W5.push >= 1.2) W5.push = -1; } else pushMesh.material.opacity = 0;
          W7.tl.a += (W7.tl.aTo - W7.tl.a) * Math.min(1, dt * 2.5); W7.tl.todayA = (W7.tl.todayA || 0) + ((W7.tl.todayTo) - (W7.tl.todayA || 0)) * Math.min(1, dt * 2.5);
          tlLine.material.opacity = W7.tl.a * 0.9; tlToday.material.opacity = W7.tl.todayA * 0.8; tl1810.m.material.opacity = W7.tl.a; tl1849.m.material.opacity = W7.tl.a; tlNow.m.material.opacity = W7.tl.todayA;
          for (const tg of [tl1810, tl1849, tlNow]) tg.m.quaternion.copy(camera.quaternion);
          W7.candle.a += (W7.candle.aTo - W7.candle.a) * Math.min(1, dt * 2); candle.material.opacity = W7.candle.a * (0.85 + 0.15 * Math.sin(t * 7)); candle.quaternion.copy(camera.quaternion);
          if (W7.walk >= 0) { W7.walk = Math.min(1, W7.walk + dt * 0.22); for (const o of walkers) { const k = clamp01((W7.walk - o.delay * 0.3) / 0.7); o.mesh.position.lerpVectors(o.from, o.to, ease(k)); o.mesh.position.y = Math.abs(Math.sin(t * 6 + o.delay * 9)) * 0.008; } }
          for (const [k, b] of Object.entries(beams)) { b.prog += (b.progTo - b.prog) * Math.min(1, dt * 2.2); b.m.uniforms.uProg.value = b.prog; b.m.uniforms.uT.value = t; b.m.uniforms.uA.value = b.prog > 0.01 ? 1 : 0; b.m.uniforms.uCol.value.copy(W7.activeMode ? GOLD : HOLO); }
          if (W7.ms.a > 0.01) ms.rotation.y = Math.PI + Math.sin(t * 0.3) * 0.12;
          if (ST.pk === 'p7') { const foc = ST.si === 2 && ST.mode === 'pause', act = W7.activeMode && foc; W7.ms.selTo = foc && !act ? 1 : 0; const msS = foc ? (act ? 0.85 : 1.18) : 1; ms.scale.setScalar(ms.scale.x + (msS - ms.scale.x) * Math.min(1, dt * 3)); for (const k of ['schools', 'pianists', 'tv', 'listeners']) if (W7[k].aTo > 0) { W7[k].selTo = act ? 1 : 0; W7[k].aTo = foc && !act ? 0.55 : 1; const sc = act ? 1.25 : 1; const m = W7[k].mesh; const sx = Math.sign(m.scale.x) || 1; const cur = Math.abs(m.scale.y); const nx = cur + (sc - cur) * Math.min(1, dt * 3); m.scale.set(sx * nx, nx, nx); } if (W7.ms.aTo > 0) W7.ms.aTo = act ? 0.4 : 1; }
          // 标签、光线
          for (const tg of TAGS) { tg.a += (tg.aTo - tg.a) * Math.min(1, dt * 4); tg.m.material.opacity = tg.a; tg.m.quaternion.copy(camera.quaternion); }
          for (let i = THREADS.length - 1; i >= 0; i--) { const th = THREADS[i], age = (now() - th.t0) / 1000; th.m.uniforms.uT.value = t; if (!th.keep) { th.m.uniforms.uProg.value = Math.min(1, age * 1.6); th.m.uniforms.uA.value = age < 1.6 ? 1 : Math.max(0, 1 - (age - 1.6) / 0.8); if (age > 2.5) { scene.remove(th.mesh); th.mesh.geometry.dispose(); THREADS.splice(i, 1); } } }
          hiMat.opacity += ((ST.playing ? 0.42 : 0) - hiMat.opacity) * Math.min(1, dt * 6);
          // 投影台
          const on = ST.pk ? 1 : 0; cone.material.uniforms.uA.value += (on - cone.material.uniforms.uA.value) * Math.min(1, dt * 2); plate.material.opacity = 0.22 * (0.85 + 0.15 * Math.sin(t * 2.1)); rings.forEach((r, i) => { r.rotation.y = t * (0.05 + i * 0.03) * (i % 2 ? -1 : 1); });
          { const a = pgeo.attributes.position; for (let i = 0; i < pn; i++) { let y = a.getY(i) + dt * 0.03; if (y > 1.15) y = 0; a.setY(i, y); } a.needsUpdate = true; }
        });

        // ── 点书上的段落，换一段；点全息里的东西，书上的词亮起来
        const hitOf = (pk) => { const ws = WORDS[pk].words, b = [Math.min(...ws.map((w) => w.b[0])), Math.min(...ws.map((w) => w.b[1])), Math.max(...ws.map((w) => w.b[2])), Math.max(...ws.map((w) => w.b[3]))]; const g = quadGeo(pk, [b], 10); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })); m.userData.pk = pk; scene.add(m); return m; };
        const hits = [hitOf('p5'), hitOf('p7')];
        const ray = new THREE.Raycaster();
        const OBJ_WORD = { dancers: ['p5', 0, 2], fiddler: ['p5', 0, 2], piper: ['p5', 0, 2], concert: ['p5', 4, 7], gent1: ['p5', 9, 13], lady: ['p5', 9, 13], gent2: ['p5', 9, 13], pianist: ['p5', 29, 32], students: ['p7', 35, 38], tv: ['p7', 42, 47], listeners: ['p7', 49, 54], walkers: ['p7', 8, 18] };
        const onDown = (e) => {
          const r = W.canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
          const holoHit = ray.intersectObjects(HL.filter((o) => o.a > 0.3 && o.mesh.geometry.type === 'PlaneGeometry').map((o) => o.mesh), false)[0];
          if (holoHit && ST.pk) { const o = HL.find((x) => x.mesh === holoHit.object); const wk = OBJ_WORD[o.name]; if (wk && wk[0] === ST.pk) { const t = thread(wordAt(wk[0], wk[1], wk[2]), anchorOf(o), { col: GOLD }); hiQuad.geometry.dispose(); hiQuad.geometry = quadGeo(wk[0], WORDS[wk[0]].words.slice(wk[1], wk[2] + 1).map((w) => w.b), 4); hiMat.opacity = 0.45; sfx.chime?.(); return; } }
          const h = ray.intersectObjects(hits, false)[0]; if (h) { const pk = h.object.userData.pk; if (pk !== ST.pk || ST.mode === 'book') startPara(pk, 0); }
        };
        W.canvas.addEventListener('pointerdown', onDown);
        const onKey = (e) => {
          if (e.key === ' ' || e.key === 'Enter' || e.key === 'PageDown') { e.preventDefault(); if (ST.mode === 'book') startPara('p5', 0); else if (ST.playing) pause(); else if (ST.mode === 'pause') { const P = PARA[ST.pk]; if (ST.wi >= WORDS[ST.pk].words.length - 1) startPara(ST.pk, 0); else resume(); } }
          else if (e.key === 'ArrowRight') { e.preventDefault(); jump(1); }
          else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); jump(-1); }
          else if (e.key === 'a' || e.key === 'A') toggleActive();
          else if (e.key === '5') startPara('p5', 0);
          else if (e.key === '7') startPara('p7', 0);
          else if (e.key === 'ArrowUp' || e.key === 'Home') { e.preventDefault(); SID++; audio.pause(); fake = null; ST.playing = false; ST.mode = 'book'; ST.pk = null; for (const o of HL) o.aTo = 0; hideExplain(); fly(OVER(), 1.6); setHint('点书上第 5 段或第 7 段，开始读'); }
        };
        addEventListener('keydown', onKey);
        BK.ready.then(() => { cut(OVER()); stage.position.copy(PARA.p5.origin); g5.visible = g7.visible = false; setHint('点书上第 5 段或第 7 段开始读（空格从第 5 段开始）'); });
        S.cleanup = () => { removeEventListener('keydown', onKey); W.canvas.removeEventListener('pointerdown', onDown); removeEventListener('pointerdown', wakeAudio, true); removeEventListener('keydown', wakeAudio, true); audio.pause(); audio.src = ''; bg.pause(); bg.src = ''; };
        S.start = startPara; S.pause = pause; S.resume = resume; S.jump = jump; S.toggleActive = toggleActive; S.ST = ST;
        S.state = () => ({ mode: ST.mode, pk: ST.pk, si: ST.si, wi: ST.wi });
      },
      update() {},
      dispose() { gone = true; S.cleanup?.(); W?.dispose(); style?.remove(); },
      debug: {
        get S() { return S; },
        get at() { return S.state?.(); },
        qa: [
          { name: '书上', run: () => {}, wait: 2 },
          { name: '读第 5 段', run: () => S.start('p5', 0), wait: 8 },
          { name: '停下来看结构', run: () => S.pause(), wait: 3 },
          { name: '接着读', run: () => S.resume(), wait: 8 },
          { name: '读第 7 段最后一句', run: () => S.start('p7', 2), wait: 9 },
          { name: '停住', run: () => S.pause(), wait: 2 },
          { name: '换成主动句', run: () => S.toggleActive(), wait: 2 },
        ],
      },
    };
  },
};
