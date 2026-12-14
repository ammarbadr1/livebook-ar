    // ── How far can we go into space?（九上 Unit 6 Section B）：宇宙是摊在书页上的一台太阳系仪。书页就是“太空的地面”（台子下面暗下来一点），
    //   太阳、地球、比邻星立在书页上，轨道是贴着书页的细圈，行星浮在书页上方一点；星星是稀疏的立体光点，散在台子上方。
    //   这一课的巧思：书画不出“远”。每读到一个更远的距离，整台太阳系仪往太阳（地球）那一点收一次，让下一个距离放得下；镜头不动，变的是尺度。
    //   距离按真实比例（线长 ∝ 千米数），星球和航天器是放大了的记号。距离是刻在书页上的一把尺，千米数印在线旁的书页上。
    //   第 1 段：三个古人（中国、希腊、埃及）站在一小块地上看星星；猎户座连成一个人；望远镜立起来，一颗星放大成像太阳一样的火球；
    //     像我们的太阳；远得想不到：世界缩小、那颗星退到书页远处；Can we visit…：世界回来，地球亮一下。
    //   第 2 段：旅行者 1 号在线的最前头 → 退回 1977 年从卡纳维拉尔角发射（大力神-半人马座：助推器分离、整流罩打开）→ 金唱片放大出来 →
    //     By 2025：一边飞一边缩小，它停在 250 亿千米处 → 这一段放倒在通往比邻星的尺上当第一格 → 再缩小，刻度一格格变密，约 1600 格连成实线，比邻星从书页远处进来。
    //     旅行者 1 号并不朝比邻星飞，所以它的路和那把尺从地球出发、方向不同。
    //   第 3 段：放大回地月：阿波罗飞船绕到月球背面（人去过最远的地方，约 40 万千米）→ 缩小到火星：飞船沿转移轨道飞六到九个月，
    //     剖开的飞船里食物和水一天天少、健康和安全亮起来 → 再缩小回比邻星：飞船沿尺爬，年份飞快地跳。
    //   第 4 段：太阳系仪退到后面；科学家们来了；冬眠舱和冬眠的熊；画在纸上的更快的飞船，几个人一起把它搭出来；
    //     三样已经做到的事（星系照片、月球上的脚印、火星上的车）一起亮着；最后那把尺从地球亮到比邻星。
    const LESSON_PHRASE = 0.65;          // 镜头离得近：飘出的短语字号小一点
    const SX = { pops: new Set(), walks: [], all: [] };
    // ── 小工具
    const spSS = (t) => t * t * (3 - 2 * t), spC = (t) => Math.min(1, Math.max(0, t)), spL = (a, b, k) => a + (b - a) * k;
    const spRk = (T, a, b) => spSS(spC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1（a > b 时反过来）
    const spWin = (T, a, b, c, d) => spRk(T, a, b) * (1 - spRk(T, c, d));          // a…b 进、c…d 出
    const spV = (x, y, z) => new V3(x, y, z), SPUP = new V3(0, 1, 0);
    const spFg = (m) => { m.userData.inkFg = true; return m; };
    const spOff = (o) => { o.traverse((m) => { if (m.isMesh) { m.raycast = () => {}; m.userData.noFrame = true; } }); return o; };
    const spFlat = (m) => { m.userData.noOutline = true; m.raycast = () => {}; m.userData.noFrame = true; m.castShadow = false; return m; };
    const spBasic = (hex, op = 1, add = false) => new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: op, depthWrite: false, toneMapped: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
    const spGlowM = (c, e, ei = 1.2) => { const m = new THREE.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: ei, roughness: 1 }); m.userData.base = m.color.clone(); m.userData.inkFg = true; return m; };
    const spSeen = (o, show, s = 1) => { o.visible = show && s > 0.003; if (o.visible) o.scale.setScalar(s); return o.visible; };
    // ── 尺寸、方向、尺度（台面坐标：x 右、z 朝镜头、y 上；书页 y = 0）
    const SPC = { A: spV(-0.25, 0, 0.0), A4: spV(-0.3, 0, -0.245), ER: 0.072, DIR: [0, 0.5, 0.866], AU: 1.496e8, LV: 0.4, LP: 0.655, HP: 0.08 };
    SPC.VD = spV(0.94, 0, -0.34).normalize();          // 旅行者走的路（贴着书页往右后方）
    SPC.PD = spV(1, 0, -0.02).normalize();          // 通往比邻星的尺（贴着书页往右）
    SPC.SUN2 = spV(-0.8, 0, -0.6).normalize();          // 第 2 段：太阳在地球左后方
    SPC.SUN3 = spV(1, 0, 0).normalize();          // 第 3 段火星那一段：太阳在地球右边（火星在更右边，转移轨道从前面绕过去）
    SPC.MD = spV(1, 0, -0.2).normalize();          // 月球在地球右后方
    SPC.RD = spV(0.115, 0.135, 0.1); SPC.B1 = spV(0.05, 0, -0.04); SPC.B1R = 0.16;          // 第 1 段底座：地球和我们的太阳都放得下          // 金唱片放大后停的地方
    SPC.LK = { M: Math.log10(0.45 / 384400), E: Math.log10((0.55 * SPC.LV) / 2e6), MARS: Math.log10(0.12 / SPC.AU), S: Math.log10(SPC.LV / 25e9), P: Math.log10(SPC.LP / 40e12) };
    const SPCAM = spV(...SPC.DIR).normalize(), SPTILT = -Math.atan2(SPC.DIR[1], SPC.DIR[2]);
    const spRE = (lk) => { const t1 = spC((-7.0 - lk) / (-7.0 - SPC.LK.S)), t2 = spC((SPC.LK.S - lk) / (SPC.LK.S - SPC.LK.P)); return SPC.ER * Math.pow(0.011 / SPC.ER, t1) * Math.pow(0.008 / 0.011, t2); };
    const spRS = (lk) => { const t1 = spC((-9 - lk) / (-9 - SPC.LK.S)), t2 = spC((SPC.LK.S - lk) / (SPC.LK.S - SPC.LK.P)); return spL(spL(0.032, 0.022, t1), 0.018, t2); };
    // ── 第 1 段、第 2 段、第 3 段、第 4 段的时间点（秒，跟朗读对齐）
    const T1 = { up: 2.94, wonder: 4.24, points: 7.9, gods: 9.0, worlds: 10.2, however: 11.66, sci: 12.8, dev: 14.04, truth: 15.1, real: 17.48, sun: 18.3, far0: 19.96, far1: 21.32, q0: 22.47, q1: 23.6, visit: 24.3 };
    const T2 = { appear: 0.95, draw0: 1.85, draw1: 2.95, far: 2.3, v1: 3.42, back0: 4.25, back1: 5.4, rk0: 4.45, rk1: 5.15, launch: 5.86, close0: 6.42, close1: 6.6, srb: 6.62, shroud: 7.0, sep: 7.4, y1977: 7.13,
      rec0: 11.0, rec1: 11.85, open: 12.18, pics: 12.78, earth2: 13.4, board: 13.86, who: 15.56, where: 16.8, recB0: 18.25, recB1: 18.9,
      z1a: 18.2, z1b: 22.35, km25: 21.02, earth3: 22.98, lay0: 23.9, lay1: 24.6, longway: 24.5, earth4: 25.42, sun: 26.27, z2a: 26.0, z2b: 27.9, thatstar: 28.6, ly: 30.66, pulse0: 31.0, pulse1: 32.15, km40: 32.58 };
    const T3 = { z0: 0.3, z1: 3.1, crew: 3.5, fly0: 5.2, fly1: 10.4, line0: 8.1, km: 9.26, behind: 11.0, out: 12.1, m0: 12.9, m1: 14.6, mars: 16.44, go0: 15.9, go1: 24.6, months: 17.86, cut0: 19.2, cut1: 19.95, eat0: 20.36, eat1: 22.1, health: 23.64, safety: 24.08, cutB0: 25.0, cutB1: 25.6, p0: 25.5, p1: 27.8, star: 27.44, ship0: 29.3, years: 30.98 };
    const T4 = { back0: 0.1, back1: 1.6, sci: 0.2, believe: 1.8, dream: 3.4, pod0: 5.6, pod1: 6.5, sleep: 7.34, bear0: 8.74, bear1: 9.6, out0: 10.85, out1: 11.6, plan0: 11.86, plan1: 12.6, faster: 12.44, coop0: 16.3, coop1: 19.0, dev0: 19.74, dev1: 22.3, photo: 24.26, foot: 26.16, rover0: 28.7, rover1: 29.9, reach0: 32.56, reach1: 33.9 };
    // ── 书页上的字：平躺在书页上的一块透明纸，墨色的字（印在书页上，不是立着的牌子）
    const spInk = (w, h) => {
      const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round((1024 * h) / w); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const m = spFg(M(0xffffff, 0.9, { map: tex, transparent: true, depthWrite: false })); m.userData.inkKeepTextures = true;
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); spFlat(p); p.rotation.x = -Math.PI / 2; p.renderOrder = 2.7; p.receiveShadow = false;
      p.userData.ink = { c, tex, sig: '' }; p.visible = false; return p;
    };
    const spInkDraw = (P, s, col = '#2a2420', bold = true, align = 'center') => {
      const I = P.userData.ink; const sig = s + col + align; if (I.sig === sig) return; I.sig = sig; const x = I.c.getContext('2d'), w = I.c.width, h = I.c.height;
      x.clearRect(0, 0, w, h); let fs = Math.round(h * 0.78); const ft = () => `${bold ? 'bold ' : ''}italic ${fs}px Georgia, "Times New Roman", serif`; x.font = ft(); while (fs > 10 && x.measureText(s).width > w * 0.96) { fs -= 2; x.font = ft(); }
      x.textBaseline = 'middle'; x.textAlign = align; x.fillStyle = col; x.fillText(s, align === 'left' ? w * 0.02 : w / 2, h * 0.54); I.tex.needsUpdate = true;
    };
    const spInkAt = (P, p, rotY = 0, s = 1, y = 0.0018) => { P.position.set(p.x, y, p.z); P.rotation.set(-Math.PI / 2, 0, rotY); P.scale.setScalar(s); P.visible = s > 0.01; };
    // ── 贴着书页的一道（尺、路）：薄薄一条，从 a 拉到 b（都在书页上）
    const spStrip = (hex, wid, emi = 0.25) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.0018, wid), spFg(M(hex, 0.7, { emissive: hex, emissiveIntensity: emi }))); spFlat(m); m.userData.wid = wid; m.visible = false; return m; };
    const spStripSet = (m, a, b, wid = 1) => { const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz); if (L < 1e-4) { m.visible = false; return; } m.visible = true; m.position.set((a.x + b.x) / 2, 0.0012, (a.z + b.z) / 2); m.rotation.set(0, -Math.atan2(dz, dx), 0); m.scale.set(L, 1, wid); };
    // ── 实物：太阳系仪的底座高 YB；尺是一根平放的深色长条（厚 RT、宽 RW），刻度和字刻在尺面上；旅行者的路是一根窄一点的黄铜条
    const SPB = { YB: 0.014, RT: 0.008, RW: 0.088, VT: 0.006, VW: 0.046 };
    const spBar = (hex, w, h, emi = 0, rough = 0.55, metal = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, h, w), spFg(M(hex, rough, { emissive: hex, emissiveIntensity: emi, metalness: metal }))); m.castShadow = true; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; m.userData.h = h; m.visible = false; return m; };
    const spBarSet = (m, a, b, y0) => { const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz); if (L < 1e-4) { m.visible = false; return 0; } m.visible = true; m.position.set((a.x + b.x) / 2, y0 + m.userData.h / 2, (a.z + b.z) / 2); m.rotation.set(0, -Math.atan2(dz, dx), 0); m.scale.set(L, 1, 1); return L; };
    const spOnBar = (P, a, dir, along, side, yTop, s) => spInkAt(P, spV(a.x + dir.x * along - dir.z * side, 0, a.z + dir.z * along + dir.x * side), Math.atan2(-dir.z, dir.x), s, yTop + 0.0008);          // 刻在长条面上的字（顺着长条）
    const spEngrave = (ink, origin, along, y, scale) => {
      spOnBar(ink, origin, SPC.PD, along, SPB.RW * 0.31, y, scale);
      const tilt = 0.35;
      ink.rotation.x += tilt;
      ink.position.y += ink.geometry.parameters.height * scale * Math.sin(tilt) / 2;
    };
    // 尺前沿的圆点对准第一格中心。引线向书页前方伸出，避开表示距离的尺轴。
    const spMarkFirstCell = (m, scale) => {
      const cell = spAlong(m.earthG, m.gap / 2, SPC.PD);
      SX.firstCell.position.copy(cell).addScaledVector(spPerp(SPC.PD), SPB.RW / 2);
      SX.firstCell.position.y = m.yTop + 0.001;
      spSeen(SX.firstCell, true, scale);
      SX.ink.km25b.visible = true;
    };
    const spPed = (r, mats) => { const g = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(r, r * 1.04, SPB.YB, 40), mats.rim, g, 0, SPB.YB / 2, 0); b.castShadow = true; mesh(new THREE.CylinderGeometry(r * 0.94, r * 0.94, 0.0012, 40), mats.top, g, 0, SPB.YB + 0.0004, 0).castShadow = false; g.visible = false; return spOff(g); };          // 小圆台：黄铜边、深色台面
    const spSlab = (rx, rz, seed, top, side, h = SPB.YB) => { const sh = new THREE.Shape(), N = 48; for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, w = 1 + 0.07 * Math.sin(a * 3 + seed) + 0.04 * Math.sin(a * 5 + seed * 2), x = Math.cos(a) * rx * w, z = Math.sin(a) * rz * w; if (i) sh.lineTo(x, z); else sh.moveTo(x, z); } const geo = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.002, bevelSegments: 2, curveSegments: 24 }); geo.rotateX(Math.PI / 2); geo.translate(0, h, 0); const g = new THREE.Group(); const m = new THREE.Mesh(geo, [top, side]); m.castShadow = true; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; g.add(m); g.userData.top = top; g.visible = false; return g; };          // 一块有厚度的不规则台面（立在书页上）
    // ── 尺上的刻度：最多 1600 格（每格 250 亿千米），格子密到看不清时连成一整条
    const SPN = 1600;
    const spTicks = () => { const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xeedba0, toneMapped: false }), SPN); im.frustumCulled = false; im.raycast = () => {}; im.userData.noFrame = true; im.userData.noOutline = true; im.castShadow = false; im.visible = false; return im; };
    const SPM4 = new THREE.Matrix4(), SPQ = new THREE.Quaternion(), SPS = new V3(), SPP = new V3();
    const spTicksSet = (im, a, dir, gap, L, y = 0.0016, off = 0, len = 0.016) => {
      const n = Math.min(SPN, Math.floor(L / gap + 1e-6)), fuse = spRk(gap, 0.004, 0.0012), wAlong = Math.max(0.0009, gap * spL(0.22, 1.08, fuse)), ang = -Math.atan2(dir.z, dir.x); SPQ.setFromAxisAngle(SPUP, ang);
      for (let i = 0; i < SPN; i++) { if (i < n) { const d = (i + 1) * gap; SPP.set(a.x + dir.x * d - dir.z * off, y, a.z + dir.z * d + dir.x * off); SPS.set(wAlong, 0.0012, len * spL(1, 0.85, fuse)); } else { SPP.set(0, -1, 0); SPS.set(1e-5, 1e-5, 1e-5); } SPM4.compose(SPP, SPQ, SPS); im.setMatrixAt(i, SPM4); }
      im.instanceMatrix.needsUpdate = true; im.visible = n > 0; return n;
    };
    // ── 轨道：贴着书页的一圈细线，出了台子淡掉
    const spOrbit = () => { const N = 160, pos = new Float32Array((N + 1) * 2 * 3), col = new Float32Array((N + 1) * 2 * 4), idx = []; for (let i = 0; i < N; i++) { const a = i * 2, b = a + 2; idx.push(a, b, a + 1, a + 1, b, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 4)); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); spFlat(m); m.renderOrder = 2.6; m.frustumCulled = false; m.visible = false; return m; };
    const spEdgeA = (x, z) => (1 - spSS(spC((Math.abs(x - 0.05) - 0.4) / 0.07))) * (1 - spSS(spC((z - 0.22) / 0.07))) * (1 - spSS(spC((-z - 0.3) / 0.07)));
    const spOrbitSet = (m, c, R, a, bc, br, rgb = [0.9, 0.83, 0.62]) => { if (a < 0.01 || R < 0.002) { m.visible = false; return; } m.visible = true; const N = 160, P = m.geometry.attributes.position, C = m.geometry.attributes.color, w = 0.0011; for (let i = 0; i <= N; i++) { const t = (i / N) * Math.PI * 2, cx = Math.cos(t), cz = Math.sin(t); for (const [j, rr] of [[0, R - w], [1, R + w]]) { const x = c.x + cx * rr, z = c.z + cz * rr, k = i * 2 + j; P.setXYZ(k, x, SPB.YB + 0.0009, z); C.setXYZW(k, rgb[0], rgb[1], rgb[2], a * (1 - spSS(spC((Math.hypot(x - bc.x, z - bc.z) - (br - 0.016)) / 0.01)))); } } P.needsUpdate = true; C.needsUpdate = true; };
    // ── 贴图
    const SP_LAND = [
      [[-165, 65], [-140, 70], [-110, 72], [-80, 72], [-62, 58], [-56, 50], [-66, 44], [-76, 38], [-81, 31], [-80, 25], [-90, 29], [-97, 26], [-97, 20], [-90, 16], [-83, 9], [-77, 8], [-80, 7], [-86, 12], [-92, 15], [-105, 20], [-110, 24], [-117, 32], [-124, 40], [-125, 48], [-135, 57], [-150, 60], [-165, 60]],
      [[-77, 8], [-72, 12], [-62, 10], [-52, 4], [-45, -2], [-35, -6], [-39, -15], [-41, -23], [-48, -27], [-58, -35], [-63, -40], [-66, -46], [-68, -55], [-72, -50], [-74, -40], [-71, -28], [-70, -18], [-76, -12], [-81, -5], [-80, 1]],
      [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [0, 50], [5, 53], [9, 57], [5, 62], [15, 69], [28, 71], [40, 67], [60, 70], [80, 73], [100, 77], [130, 72], [160, 70], [180, 66], [178, 62], [160, 59], [150, 59], [142, 53], [140, 47], [132, 43], [128, 38], [126, 35], [121, 31], [121, 25], [110, 20], [108, 12], [104, 10], [100, 14], [98, 8], [100, 3], [98, 16], [94, 17], [92, 22], [88, 22], [80, 15], [77, 8], [73, 17], [72, 21], [67, 25], [61, 25], [57, 26], [56, 23], [59, 22], [52, 16], [44, 12], [43, 15], [39, 22], [35, 28], [34, 31], [36, 36], [30, 36], [27, 37], [26, 40], [23, 38], [20, 40], [16, 38], [12, 44], [10, 44], [3, 43], [-2, 37], [-5, 36]],
      [[-17, 21], [-16, 28], [-10, 30], [-6, 36], [10, 37], [11, 33], [20, 31], [30, 31], [32, 30], [35, 24], [38, 18], [43, 12], [51, 12], [47, 5], [40, -3], [40, -11], [35, -20], [35, -25], [30, -31], [20, -35], [18, -30], [12, -18], [13, -8], [9, -1], [9, 4], [4, 6], [-8, 4], [-13, 8], [-17, 14]],
      [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38], [131, -31], [116, -35]],
      [[-50, 82], [-25, 83], [-20, 72], [-42, 60], [-52, 65], [-57, 76]],
      [[-5, 50], [2, 51], [-2, 58], [-6, 57]], [[130, 31], [141, 36], [142, 44], [139, 40]], [[95, 5], [105, -6], [115, -8], [120, -9], [118, -3], [109, 2], [100, 2]], [[44, -25], [50, -15], [49, -12], [44, -17]],
    ];
    const spEarthTex = () => canvasTex(1024, 512, (x, w, h) => {
      const P = ([lo, la]) => [((lo + 180) / 360) * w, ((90 - la) / 180) * h];
      const oc = x.createLinearGradient(0, 0, 0, h); oc.addColorStop(0, '#3f6fa6'); oc.addColorStop(0.5, '#4c86bd'); oc.addColorStop(1, '#3f6fa6'); x.fillStyle = oc; x.fillRect(0, 0, w, h);
      x.save(); x.beginPath(); for (const poly of SP_LAND) { poly.forEach((p, i) => { const [a, b] = P(p); if (i) x.lineTo(a, b); else x.moveTo(a, b); }); x.closePath(); } x.fillStyle = '#86a565'; x.fill(); x.clip();
      for (const [lo, la, rx, ry, c] of [[15, 23, 26, 9, '#d4bd85'], [45, 24, 12, 7, '#d6c08a'], [133, -25, 12, 6, '#cfae78'], [90, 42, 22, 6, '#c2b287'], [-112, 36, 8, 6, '#bba77c'], [-68, -24, 4, 9, '#c4ad80'], [100, 62, 50, 9, '#6f9160'], [-100, 58, 26, 8, '#6f9160']]) { const [a, b] = P([lo, la]); x.fillStyle = c; x.beginPath(); x.ellipse(a, b, (rx / 360) * w, (ry / 180) * h, 0, 0, 7); x.fill(); }
      x.restore(); x.strokeStyle = 'rgba(40,60,40,0.35)'; x.lineWidth = 1.5; x.beginPath(); for (const poly of SP_LAND) { poly.forEach((p, i) => { const [a, b] = P(p); if (i) x.lineTo(a, b); else x.moveTo(a, b); }); x.closePath(); } x.stroke();
      x.fillStyle = '#f2f5f8'; x.fillRect(0, h * 0.905, w, h * 0.095); x.fillRect(0, 0, w, h * 0.03);
      x.fillStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 26; i++) { const cx = ((i * 211.7) % w), cy = h * (0.18 + ((i * 0.37) % 0.64)), L = 40 + (i % 5) * 26; x.beginPath(); x.ellipse(cx, cy, L, 3 + (i % 3) * 2, ((i % 7) - 3) * 0.05, 0, 7); x.fill(); }
    });
    const spDirLL = (lo, la) => { const ph = ((lo + 180) / 360) * Math.PI * 2, c = Math.cos((la * Math.PI) / 180); return spV(-Math.cos(ph) * c, Math.sin((la * Math.PI) / 180), Math.sin(ph) * c); };
    const spCraterTex = (base, dark, seed) => canvasTex(512, 256, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const cx = ((i * 97.3 + seed * 31) % w), cy = ((i * 53.7 + seed * 17) % h), r = 4 + ((i * 7) % 13); x.fillStyle = dark; x.globalAlpha = 0.18 + ((i % 5) * 0.06); x.beginPath(); x.arc(cx, cy, r * (i % 9 === 0 ? 3 : 1), 0, 7); x.fill(); } x.globalAlpha = 1; });
    const spSunTex = () => canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#ffd36a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { x.fillStyle = i % 2 ? 'rgba(255,170,40,0.35)' : 'rgba(255,240,170,0.35)'; x.beginPath(); x.arc((i * 37.1) % w, (i * 19.7) % h, 2 + (i % 4), 0, 7); x.fill(); } });
    // ── 人：古人、宇航员、科学家（引擎的身体 + 衣服、头发）
    const spPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe6c19c, 0.62), top = mk(o.top ?? 0x445566, 0.85), legs = o.bareLegs ? skin : mk(o.legs ?? 0x3a3c44, 0.8), shoe = mk(o.shoe ?? 0x3a2a20, 0.6), arm = o.bareArms ? skin : top;
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: o.bareTorso ? skin : top, upper: arm, fore: arm, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x2a1d16, 0.9);
      if (o.helmet) { P.helmet = mesh(new THREE.SphereGeometry(0.085 * H, 20, 14), mk(0xf2f2f0, 0.4), P.head, 0, 0.004 * H, -0.004 * H); const v = mesh(new THREE.SphereGeometry(0.0865 * H, 20, 12, -0.9, 1.8, 0.85, 0.95), mk(0xc9a24a, 0.25, { metalness: 0.5 }), P.head, 0, 0.004 * H, -0.004 * H); v.userData.noOutline = true; }
      else if (o.nemes) { const nm = mk(0xffffff, 0.8, { map: canvasTex(64, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#2c4f8a' : '#d6b25a'; x.fillRect(0, (i * h) / 8, w, h / 8); } }) }); nm.userData.inkKeepTextures = true; const c = mesh(new THREE.SphereGeometry(0.066 * H, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), nm, P.head, 0, 0.008 * H, -0.004 * H); c.scale.set(1.0, 1.05, 1.06); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.03 * H, 0.1 * H, 0.03 * H), nm, P.head, s * 0.058 * H, -0.05 * H, 0.004 * H); }          // 埃及的条纹头巾
      else { hairCap(P, hair); if (o.topknot) { mesh(new THREE.SphereGeometry(0.026 * H, 12, 10), hair, P.head, 0, 0.068 * H, -0.006 * H); mesh(new THREE.CylinderGeometry(0.003 * H, 0.003 * H, 0.07 * H, 6), mk(0xc9a24a, 0.4), P.head, 0, 0.072 * H, -0.004 * H).rotation.z = Math.PI / 2; } if (o.bun) mesh(new THREE.SphereGeometry(0.03 * H, 12, 10), hair, P.head, 0, 0.05 * H, -0.045 * H); if (o.longHair) { const lh = mesh(new THREE.SphereGeometry(0.05 * H, 14, 10), hair, P.head, 0, -0.03 * H, -0.035 * H); lh.scale.set(1.05, 1.4, 0.7); } }
      if (o.beard) { const b = mesh(new THREE.SphereGeometry(0.04 * H, 14, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), mk(o.beardC ?? o.hair ?? 0x2a1d16, 0.9), P.head, 0, -0.012 * H, 0.012 * H); b.scale.set(1.05, 1.15, 1.0); }
      if (o.skirt != null) { const sk = (P.skirt = joint(P.hips, 0, 0.07 * H, 0)); mesh(skirtGeo(H, 0, 0.066, o.flare ?? 0.13, o.skirtLen ?? 0.2, 0.05), mk(o.skirt, 0.8, { side: THREE.DoubleSide }), sk); }          // 袍子、短裙、白大褂的下摆
      if (o.collar != null) { const c = mesh(new THREE.TorusGeometry(0.027 * H, 0.007 * H, 6, 18), mk(o.collar, 0.8), P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2; }
      if (o.sash != null) { const s = mesh(new THREE.BoxGeometry(0.14 * H, 0.018 * H, 0.1 * H), mk(o.sash, 0.7), P.spine, 0, 0.12 * H, 0); s.scale.set(1, 1, 1); }
      if (o.pack) mesh(new THREE.BoxGeometry(0.1 * H, 0.14 * H, 0.05 * H), mk(0xe6e6e2, 0.6), P.spine, 0, 0.2 * H, -0.075 * H);          // 宇航服背包
      for (const m of mats) m.userData.inkFg = true;
      P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'neutral'); P.pz = {}; P.pk = {}; SX.all.push(P); return P;
    };
    const spPose = (F, at, yaw, pose, dt, s = 1, show = true) => { if (!spSeen(F.root, show, s)) return false; F.root.position.copy(at); F.baseY = at.y; F.root.rotation.y = yaw; poseSet(F, pose); poseTick(F, SX.t, SX.ff ? 1 : dt); return true; };
    const spFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    // ── 旅行者 1 号
    const spProbe = () => {
      const g = new THREE.Group(), mats = (SX.probeMats = []), mk = (c, r, e) => { const m = spFg(M(c, r, e)); mats.push(m); return m; }, D = 0.066;
      const white = mk(0xf1efe8, 0.55), dark = mk(0x3c3d44, 0.6), grey = mk(0x9a9ca2, 0.5), gold = mk(0xd8b25a, 0.35, { metalness: 0.4 });
      const dish = mesh(lathe(Array.from({ length: 9 }, (_, i) => { const r = (D / 2) * (i / 8); return [r, (r * r) / (D * 0.62)]; }).concat([[D / 2, (D * D) / 4 / (D * 0.62) + 0.0012]]), 36), white, g); dish.rotation.x = Math.PI / 2; dish.material.side = THREE.DoubleSide;
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2, s = mesh(new THREE.CylinderGeometry(0.0005, 0.0005, 0.028, 4), grey, g, Math.cos(a) * 0.011, Math.sin(a) * 0.011, 0.014); s.rotation.x = Math.PI / 2; } mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.0018, 12), white, g, 0, 0, 0.028).rotation.x = Math.PI / 2;
      mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 10), dark, g, 0, 0, -0.007).rotation.x = Math.PI / 2;
      mesh(new THREE.CylinderGeometry(0.0065, 0.0077, 0.011, 14), grey, g, 0, 0, -0.017).rotation.x = Math.PI / 2;
      { const rb = mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.048, 5), grey, g, -0.039, -0.005, -0.007); rb.rotation.z = Math.PI / 2 - 0.12; for (let i = 0; i < 3; i++) { const c = mesh(new THREE.CylinderGeometry(0.0033, 0.0033, 0.009, 10), dark, g, -0.04 - i * 0.0097, -0.0053 - i * 0.0012, -0.007); c.rotation.z = Math.PI / 2 - 0.12; } }          // 电源杆：一串三节圆筒
      { const sb = mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.043, 5), grey, g, 0.036, -0.007, -0.007); sb.rotation.z = Math.PI / 2 + 0.18; mesh(new THREE.BoxGeometry(0.0095, 0.007, 0.007), white, g, 0.059, -0.0116, -0.007); mesh(new THREE.CylinderGeometry(0.0021, 0.0021, 0.008, 10), dark, g, 0.064, -0.007, -0.002).rotation.x = Math.PI / 2; }          // 科学仪器杆、扫描平台
      { const mb = mesh(new THREE.CylinderGeometry(0.0005, 0.0005, 0.125, 4), grey, g, 0.014, -0.06, -0.016); mb.rotation.z = -0.25; mb.rotation.x = 0.2; }          // 磁强计杆（缩短了一些）
      const rec = (SX.recSmall = joint(g, 0.0113, -0.009, -0.008)); { const r = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.001, 20), gold, rec); r.rotation.x = 0; } rec.rotation.set(Math.PI / 2, 0, 0); SX.recSmallM = gold;          // 金唱片
      return spOff(g);
    };
    // ── 大力神 3E – 半人马座：细长的芯级、两根带黑白环的固体助推器、顶上长长的整流罩（旅行者在里面）
    const spRocket = () => {
      const g = new THREE.Group(), mats = (SX.rocketMats = []), mk = (c, r) => { const m = spFg(M(c, r)); mats.push(m); return m; }, wh = mk(0xf2f1ec, 0.6), sv = mk(0xa9adb4, 0.45), bk = mk(0x26272c, 0.6), dk = mk(0x4a4d55, 0.5);
      mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.072, 16), sv, g, 0, 0.036, 0); mesh(new THREE.CylinderGeometry(0.0043, 0.0043, 0.002, 16), dk, g, 0, 0.046, 0);          // 大力神芯级（一、二级）
      mesh(new THREE.CylinderGeometry(0.0046, 0.0042, 0.016, 16), wh, g, 0, 0.08, 0);          // 半人马座上面级
      const srbs = (SX.srbs = []); for (const s of [-1, 1]) { const j = joint(g, s * 0.0092, 0, 0); mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.052, 14), wh, j, 0, 0.026, 0); mesh(new THREE.ConeGeometry(0.0042, 0.009, 14), wh, j, 0, 0.0565, 0); for (const y of [0.04, 0.045, 0.05]) mesh(new THREE.CylinderGeometry(0.0043, 0.0043, 0.0018, 14), bk, j, 0, y, 0); mesh(new THREE.ConeGeometry(0.0036, 0.006, 12, 1, true), dk, j, 0, -0.002, 0).rotation.x = Math.PI; srbs.push(j); }          // 两根固体助推器（头上黑白环）
      const sh = (SX.shroud = []); for (const s of [-1, 1]) { const h = joint(g, 0, 0.088, 0), seg = s > 0 ? 0 : Math.PI; const m = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.03, 16, 1, true, seg, Math.PI), wh, h, 0, 0.015, 0); m.material.side = THREE.DoubleSide; mesh(new THREE.CylinderGeometry(0.0022, 0.0062, 0.014, 16, 1, true, seg, Math.PI), wh, h, 0, 0.037, 0); mesh(new THREE.SphereGeometry(0.0022, 10, 6, seg, Math.PI, 0, Math.PI / 2), wh, h, 0, 0.044, 0); sh.push(h); }          // 长长的整流罩，两半
      const fl = (SX.flame = joint(g)); for (const x of [-0.0092, 0, 0.0092]) [[0xffe2a0, 0.0034, 0.026, 0.9], [0xff9a3c, 0.005, 0.017, 0.7]].forEach(([c, r, hh, op]) => { const m = spFlat(new THREE.Mesh(new THREE.ConeGeometry(r, hh, 12), spBasic(c, op, true))); m.rotation.x = Math.PI; m.position.set(x, -hh / 2, 0); m.userData.side = x !== 0; fl.add(m); }); fl.visible = false;
      return spOff(g);
    };
    // ── 金唱片放大：封套（唱法图、脉冲星地图、氢原子）+ 金色唱片；两张图（人形图、地球）
    const spCoverTex = () => canvasTex(512, 512, (x, w, h) => {
      const gr = x.createRadialGradient(w * 0.4, h * 0.35, 20, w / 2, h / 2, w * 0.55); gr.addColorStop(0, '#f0d58e'); gr.addColorStop(1, '#b98d3c'); x.fillStyle = gr; x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, 7); x.fill();
      x.strokeStyle = 'rgba(70,45,10,0.85)'; x.fillStyle = 'rgba(70,45,10,0.85)'; x.lineWidth = 3;
      x.beginPath(); x.arc(w * 0.3, h * 0.3, w * 0.12, 0, 7); x.stroke(); x.beginPath(); x.arc(w * 0.3, h * 0.3, w * 0.02, 0, 7); x.fill(); x.beginPath(); x.moveTo(w * 0.42, h * 0.16); x.lineTo(w * 0.33, h * 0.27); x.stroke();
      x.beginPath(); x.arc(w * 0.72, h * 0.3, w * 0.12, 0, 7); x.stroke(); x.beginPath(); x.moveTo(w * 0.6, h * 0.3); x.lineTo(w * 0.84, h * 0.3); x.stroke();
      const cx = w * 0.3, cy = h * 0.7; [[0.2, 0.16], [0.6, 0.12], [1.1, 0.2], [1.7, 0.15], [2.2, 0.18], [2.6, 0.1], [3.0, 0.17], [3.5, 0.14], [3.9, 0.19], [4.4, 0.11], [4.8, 0.16], [5.3, 0.13], [5.7, 0.18], [6.1, 0.09]].forEach(([a, L]) => { x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * w * L, cy + Math.sin(a) * w * L); x.stroke(); for (let k = 1; k < 5; k++) { const t = (k / 5) * L * w; x.beginPath(); x.moveTo(cx + Math.cos(a) * t - Math.sin(a) * 5, cy + Math.sin(a) * t + Math.cos(a) * 5); x.lineTo(cx + Math.cos(a) * t, cy + Math.sin(a) * t); x.stroke(); } });          // 脉冲星地图（中心是太阳的位置）
      x.beginPath(); x.moveTo(cx + w * 0.02, cy); x.lineTo(cx + w * 0.26, cy); x.stroke(); x.beginPath(); x.arc(cx, cy, 6, 0, 7); x.fill();
      for (const dx of [0, 0.1]) { x.beginPath(); x.arc(w * (0.66 + dx), h * 0.72, w * 0.035, 0, 7); x.stroke(); x.beginPath(); x.arc(w * (0.66 + dx), h * 0.72, 4, 0, 7); x.fill(); } x.beginPath(); x.moveTo(w * 0.695, h * 0.72); x.lineTo(w * 0.725, h * 0.72); x.stroke();
      x.strokeStyle = 'rgba(90,60,15,0.6)'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 4, 0, 7); x.stroke();
    });
    const spDiscTex = () => canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#c99a3c'; x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, 7); x.fill(); for (let r = 70; r < w / 2 - 4; r += 3) { x.strokeStyle = r % 2 ? 'rgba(120,80,20,0.35)' : 'rgba(255,230,160,0.25)'; x.lineWidth = 1.4; x.beginPath(); x.arc(w / 2, h / 2, r, 0, 7); x.stroke(); } x.fillStyle = 'rgba(255,240,200,0.35)'; x.beginPath(); x.moveTo(w / 2, h / 2); x.arc(w / 2, h / 2, w / 2 - 6, -0.9, -0.5); x.fill(); x.fillStyle = '#e9d7a4'; x.beginPath(); x.arc(w / 2, h / 2, 60, 0, 7); x.fill(); x.fillStyle = '#5a4520'; x.font = 'bold 15px Georgia'; x.textAlign = 'center'; x.fillText('THE SOUNDS OF EARTH', w / 2, h / 2 - 14); x.font = '12px Georgia'; x.fillText('UNITED STATES OF AMERICA', w / 2, h / 2 + 22); x.beginPath(); x.arc(w / 2, h / 2, 5, 0, 7); x.fill(); });
    const spPicTex = (kind) => canvasTex(256, 192, (x, w, h) => {
      x.fillStyle = '#f4efe2'; x.fillRect(0, 0, w, h); x.fillStyle = kind === 'people' ? '#dfe3e6' : '#0d1220'; x.fillRect(12, 12, w - 24, h - 24);
      if (kind === 'earth') { const gr = x.createRadialGradient(w * 0.44, h * 0.42, 6, w / 2, h / 2, 64); gr.addColorStop(0, '#6ea6d8'); gr.addColorStop(1, '#2b5a92'); x.fillStyle = gr; x.beginPath(); x.arc(w / 2, h / 2, 60, 0, 7); x.fill(); x.fillStyle = '#8fae6a'; x.beginPath(); x.ellipse(w * 0.43, h * 0.45, 22, 30, 0.4, 0, 7); x.fill(); x.beginPath(); x.ellipse(w * 0.58, h * 0.6, 14, 18, -0.3, 0, 7); x.fill(); x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = 5; for (const [a, b, r] of [[0.2, 1.4, 44], [3.4, 4.6, 36], [2.0, 2.9, 52]]) { x.beginPath(); x.arc(w / 2, h / 2, r, a, b); x.stroke(); } }
      else if (kind === 'galaxy') { x.save(); x.translate(w / 2, h / 2); x.rotate(-0.4); x.scale(1, 0.55); for (let i = 0; i < 1400; i++) { const t = (i / 1400) * 9, arm = i % 2 ? 0 : Math.PI, r = 6 + t * 9 + ((i * 7) % 5), a = t + arm + ((i * 13) % 7) * 0.05; x.fillStyle = `rgba(${200 + (i % 50)},${190 + (i % 40)},255,${0.7 - t * 0.06})`; x.fillRect(Math.cos(a) * r, Math.sin(a) * r, 1.6, 1.6); } const gg = x.createRadialGradient(0, 0, 0, 0, 0, 22); gg.addColorStop(0, 'rgba(255,240,210,1)'); gg.addColorStop(1, 'rgba(255,240,210,0)'); x.fillStyle = gg; x.beginPath(); x.arc(0, 0, 22, 0, 7); x.fill(); x.restore(); for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,255,255,0.7)'; x.fillRect(14 + ((i * 53) % (w - 28)), 14 + ((i * 31) % (h - 28)), 1.5, 1.5); } }          // 一个旋涡星系的照片
      else { const fig = (cx, H, woman) => { x.fillStyle = '#2b2b30'; x.beginPath(); x.arc(cx, h * 0.3, H * 0.09, 0, 7); x.fill(); x.beginPath(); if (woman) { x.moveTo(cx - H * 0.06, h * 0.38); x.lineTo(cx + H * 0.06, h * 0.38); x.lineTo(cx + H * 0.12, h * 0.68); x.lineTo(cx - H * 0.12, h * 0.68); } else { x.moveTo(cx - H * 0.09, h * 0.38); x.lineTo(cx + H * 0.09, h * 0.38); x.lineTo(cx + H * 0.07, h * 0.66); x.lineTo(cx - H * 0.07, h * 0.66); } x.fill(); x.fillRect(cx - H * 0.055, h * 0.66, H * 0.04, H * 0.22); x.fillRect(cx + H * 0.015, h * 0.66, H * 0.04, H * 0.22); x.fillRect(cx - H * 0.13, h * 0.39, H * 0.035, H * 0.22); x.fillRect(cx + H * 0.095, h * 0.39, H * 0.035, H * 0.22); }; fig(w * 0.4, 150, false); fig(w * 0.6, 140, true); }
    });
    const spRecordBig = () => {
      const g = new THREE.Group(), mats = (SX.recMats = []), R0 = 0.046, gold = spFg(M(0xffffff, 0.4, { map: spDiscTex(), metalness: 0.2 })), cov = spFg(M(0xffffff, 0.45, { map: spCoverTex(), metalness: 0.2 }));
      gold.userData.inkKeepTextures = cov.userData.inkKeepTextures = true; mats.push(gold, cov); cov.emissive = new THREE.Color(0xfff0c0); cov.emissiveMap = cov.map; cov.emissiveIntensity = 0; SX.recCovM = cov;
      const disc = (SX.recDisc = joint(g)); { const m = mesh(new THREE.CylinderGeometry(R0, R0, 0.0016, 48), gold, disc); m.rotation.x = Math.PI / 2; m.castShadow = false; }
      const hinge = (SX.recHinge = joint(g, 0, 0, 0.003)); { const m = mesh(new THREE.CylinderGeometry(R0 * 1.02, R0 * 1.02, 0.0024, 48), cov, hinge); m.rotation.x = Math.PI / 2; m.rotation.y = Math.PI / 2; m.castShadow = false; }
      g.rotation.x = SPTILT; g.visible = false; return spOff(g);
    };
    const spPicture = (kind, w = 0.072) => { const g = new THREE.Group(), face = spFg(M(0xffffff, 0.8, { map: spPicTex(kind) })), edge = spFg(M(0xcdbf9e, 0.7)); face.userData.inkKeepTextures = true; mesh(new THREE.BoxGeometry(w, w * 0.75, 0.004), edge, g, 0, 0, -0.0021).castShadow = false; const f = mesh(new THREE.PlaneGeometry(w, w * 0.75), face, g, 0, 0, 0.0002); f.userData.noOutline = true; f.castShadow = false; g.rotation.x = SPTILT; g.visible = false; g.userData.mats = [face, edge]; g.userData.face = face; return spOff(g); };
    // ── 第 1 段的道具：一小块地、望远镜、猎户座、放大的那颗星
    const SPORI = [[-0.045, 0.085], [0.04, 0.075], [-0.012, 0.0], [0.0, 0.004], [0.012, 0.008], [-0.04, -0.075], [0.05, -0.085], [-0.004, 0.115]];          // 猎户座八颗星（参宿四、参宿五、腰带三颗、参宿六、参宿七、头）在天上的位置
    const SPORL = [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 7], [1, 7]];          // 连成一个人：两肩、腰带、两腿、头
    const SPORC = spV(0.18, 0.15, -0.09), SPSTAR = spV(0.35, 0.16, -0.11);          // 猎户座挂在古人头顶右上方；放大的那颗星在更右边
    const spTelescope = () => { const g = new THREE.Group(), wood = spFg(M(0x8a5c3c, 0.6)), brass = spFg(M(0xc9a24a, 0.35, { metalness: 0.5 })); for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.3, l = mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.07, 6), wood, g, Math.cos(a) * 0.012, 0.033, Math.sin(a) * 0.012); l.rotation.set(Math.sin(a) * 0.32, 0, -Math.cos(a) * 0.32); } const tb = (SX.tube = joint(g, 0, 0.068, 0)); const t = mesh(new THREE.CylinderGeometry(0.004, 0.0055, 0.075, 14), brass, tb, 0, 0.01, 0); t.rotation.z = 0; SX.telMats = [wood, brass]; return spOff(g); };
    // ── 第 3 段：阿波罗飞船（指令舱 + 服务舱 + 登月舱）、去火星的飞船、剖开的大飞船
    const spApollo = () => { const g = new THREE.Group(), wh = spFg(M(0xe9e7e2, 0.4, { metalness: 0.3 })), sv = spFg(M(0xbfc3c9, 0.4, { metalness: 0.4 })), gd = spFg(M(0xc9a24a, 0.45)), dk = spFg(M(0x3a3c44, 0.5)); SX.apolloMats = [wh, sv, gd, dk];
      mesh(new THREE.ConeGeometry(0.009, 0.011, 18), wh, g, 0, 0.0255, 0); mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.02, 18), sv, g, 0, 0.01, 0); mesh(new THREE.ConeGeometry(0.0055, 0.008, 14, 1, true), dk, g, 0, -0.004, 0);
      const lm = joint(g, 0, 0.049, 0); lm.rotation.z = Math.PI; mesh(new THREE.BoxGeometry(0.012, 0.01, 0.012), gd, lm, 0, 0.007, 0); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const l = mesh(new THREE.CylinderGeometry(0.0006, 0.0006, 0.012, 4), dk, lm, x * 0.007, 0.004, z * 0.007); l.rotation.set(z * 0.5, 0, -x * 0.5); } mesh(new THREE.BoxGeometry(0.009, 0.007, 0.009), sv, lm, 0, 0.0145, 0);          // 登月舱（阿波罗 13 号带着它）
      return spOff(g); };
    const spMarsShip = (s = 1) => { const g = new THREE.Group(), wh = spFg(M(0xeceae4, 0.5)), sv = spFg(M(0xb5b9bf, 0.45)), pn = spFg(M(0x2e4a7a, 0.5)), dk = spFg(M(0x3a3c44, 0.5)); SX.mshipMats = (SX.mshipMats || []).concat([wh, sv, pn, dk]);
      const b = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.04, 16), wh, g); b.rotation.z = Math.PI / 2; const n = mesh(new THREE.SphereGeometry(0.009, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), wh, g, 0.02, 0, 0); n.rotation.z = -Math.PI / 2; const e = mesh(new THREE.ConeGeometry(0.007, 0.01, 14, 1, true), dk, g, -0.025, 0, 0); e.rotation.z = Math.PI / 2;
      for (const s2 of [-1, 1]) { mesh(new THREE.BoxGeometry(0.014, 0.0008, 0.03), pn, g, -0.008, 0, s2 * 0.026); mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.012, 4), sv, g, -0.008, 0, s2 * 0.011).rotation.x = Math.PI / 2; }
      g.scale.setScalar(s); return spOff(g); };
    const spCutaway = () => {          // 剖开的飞船舱：前面敞开，里面两个宇航员、一排排食物、一罐水、心率屏、警示灯
      const g = new THREE.Group(), R0 = 0.085, L = 0.27, hull = spFg(M(0xe4e2dc, 0.6)), inner = spFg(M(0xd7dbe0, 0.8)), cut = spFg(M(0x9aa0a8, 0.6)), shelf = spFg(M(0x8a9098, 0.6)); SX.cutMats = [hull, inner];
      const shell = mesh(new THREE.CylinderGeometry(R0, R0, L, 32, 1, true, Math.PI / 2, Math.PI), hull, g); shell.rotation.z = Math.PI / 2; shell.material.side = THREE.DoubleSide;          // 后半个舱壁
      for (const s of [-1, 1]) { const cap = mesh(new THREE.CircleGeometry(R0, 32, 0, Math.PI), cut, g, s * L / 2, 0, 0); cap.rotation.y = -s * Math.PI / 2; cap.rotation.z = s > 0 ? Math.PI : 0; cap.material.side = THREE.DoubleSide; cap.rotation.set(0, s * Math.PI / 2, Math.PI / 2); }
      mesh(new THREE.BoxGeometry(L, 0.004, R0 * 1.6), inner, g, 0, -R0 * 0.62, 0);          // 地板
      const food = (SX.food = []), fc = [0xd9673a, 0xe0b23a, 0x6aa05a, 0xc94a4a]; for (let r = 0; r < 3; r++) { mesh(new THREE.BoxGeometry(0.12, 0.003, 0.03), shelf, g, -0.06, -0.01 + r * 0.033, -R0 * 0.72); for (let i = 0; i < 6; i++) { const m = mesh(new THREE.BoxGeometry(0.014, 0.018, 0.016), spFg(M(fc[(r + i) % 4], 0.7)), g, -0.11 + i * 0.02, 0.0005 + r * 0.033, -R0 * 0.7); food.push(m); } }          // 后墙上的三排食物
      { const tank = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.08, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x76a7bc, transparent: true, depthWrite: false, opacity: 0.38, roughness: 0.2, side: THREE.DoubleSide }), g, 0.095, -0.010, -0.03); tank.castShadow = false; tank.userData.noOutline = true; SX.tank = tank; const wm = spFg(M(0x3c86c8, 0.3, { emissive: 0x1a4a7a, emissiveIntensity: 0.3 })); SX.water = mesh(new THREE.CylinderGeometry(0.0185, 0.0185, 1, 20), wm, g, 0.095, -0.05, -0.03); SX.waterM = wm; for (const y of [-0.05, 0.03]) mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.004, 20), shelf, g, 0.095, y, -0.03); }          // 一罐水
      { const scr = canvasTex(128, 64, (x, w, h) => { x.fillStyle = '#10261c'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5cff9a'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, h / 2); for (let i = 0; i < w; i++) { const k = i % 42; x.lineTo(i, h / 2 - (k === 18 ? 24 : k === 20 ? -14 : 0)); } x.stroke(); x.fillStyle = '#ff6a6a'; x.font = 'bold 18px Arial'; x.fillText('♥', w - 22, 20); }); const sm = M(0xffffff, 0.6, { map: scr, emissive: 0xffffff, emissiveMap: scr, emissiveIntensity: 0.4 }); sm.userData.inkKeepTextures = true; sm.userData.inkFg = true; SX.healthM = sm; SX.health = mesh(new THREE.BoxGeometry(0.05, 0.026, 0.003), sm, g, 0.094, 0.045, -R0 * 0.78); }          // 心率屏
      { SX.lampM = spGlowM(0xd03a2a, 0xff2a10, 0); SX.lamp = mesh(new THREE.SphereGeometry(0.008, 14, 10), SX.lampM, g, 0.092, R0 * 0.82, -0.02); SX.lampHalo = glowHalo(0.04, 0xff4a2a, 0); SX.lampHalo.position.set(0.092, R0 * 0.82, -0.01); g.add(SX.lampHalo); }          // 警示灯
      g.visible = false; return spOff(g);
    };
    // ── 第 4 段：冬眠舱、冬眠的熊、画在纸上的快飞船、搭起来的快飞船、三样成就
    const spPod = () => { const g = new THREE.Group(), base = spFg(M(0xd9dde2, 0.5)), trim = spFg(M(0x5f87b8, 0.5)); SX.podMats = [base, trim];
      const cap = mesh(new THREE.CapsuleGeometry(0.03, 0.11, 8, 20), base, g, 0, 0.018, 0); cap.rotation.z = Math.PI / 2; cap.scale.set(0.32, 1, 0.82);
      mesh(new THREE.BoxGeometry(0.15, 0.012, 0.05), trim, g, 0, 0.006, 0);
      SX.lidM = new THREE.MeshStandardMaterial({ color: 0xdff0ff, transparent: true, opacity: 0.35, roughness: 0.15, emissive: 0x8fc8ff, depthWrite: false, emissiveIntensity: 0.08 }); SX.lidM.userData.base = SX.lidM.color.clone();
      const lid = (SX.lid = joint(g, 0, 0.034, -0.022)); const lm = mesh(new THREE.CapsuleGeometry(0.031, 0.11, 8, 20, ), SX.lidM, lid, 0, 0.0, 0.022); lm.rotation.z = Math.PI / 2; lm.scale.set(1, 1, 0.84); lm.castShadow = false; lm.userData.noOutline = true;
      SX.podGlow = glowPool(0.09, 0x8fc8ff, 0); SX.podGlow.position.y = 0.003; g.add(SX.podGlow); g.visible = false; return spOff(g); };
    const spBear = () => { const g = new THREE.Group(), fur = spFg(M(0x6b4a32, 0.9)), dk = spFg(M(0x3a2618, 0.8)); SX.bearMats = [fur, dk];
      const b = mesh(new THREE.SphereGeometry(0.04, 20, 14), fur, g, 0, 0.028, 0); b.scale.set(1.25, 0.72, 0.95);          // 蜷着的身子
      const h = mesh(new THREE.SphereGeometry(0.02, 16, 12), fur, g, 0.042, 0.016, 0.02); mesh(new THREE.SphereGeometry(0.009, 10, 8), fur, g, 0.058, 0.012, 0.03).scale.set(1.2, 0.8, 0.9); mesh(new THREE.SphereGeometry(0.0035, 8, 6), dk, g, 0.068, 0.013, 0.033); void h;
      for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.0065, 8, 6), fur, g, 0.038 + s * 0.004, 0.032, 0.02 + s * 0.012);
      for (const [x, z] of [[0.03, 0.035], [0.005, 0.04], [-0.035, 0.03]]) mesh(new THREE.SphereGeometry(0.011, 10, 8), fur, g, x, 0.008, z).scale.set(1.2, 0.7, 1);
      g.visible = false; return spOff(g); };
    const spFastShip = () => { const g = new THREE.Group(), wh = spFg(M(0xf2f1ec, 0.4, { metalness: 0.2 })), sv = spFg(M(0xa9b0ba, 0.35, { metalness: 0.5 })), bl = spFg(M(0x3a66a8, 0.4)); SX.fastMats = [wh, sv, bl];
      const parts = (SX.fastParts = []);
      const add = (o) => { g.add(o); parts.push(o); return o; };
      { const p = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.11, 18), wh, p); b.rotation.z = Math.PI / 2; add(p); }          // 长长的船身
      { const p = new THREE.Group(); const n = mesh(new THREE.ConeGeometry(0.008, 0.045, 18), wh, p, 0.0775, 0, 0); n.rotation.z = -Math.PI / 2; add(p); }          // 尖头
      { const p = new THREE.Group(); for (const s of [-1, 1]) { const f = mesh(new THREE.BoxGeometry(0.04, 0.002, 0.026), bl, p, -0.035, 0, s * 0.021); f.rotation.y = s * 0.3; } add(p); }          // 两片翼
      { const p = new THREE.Group(); const r = mesh(new THREE.TorusGeometry(0.02, 0.0028, 8, 28), sv, p, -0.048, 0, 0); r.rotation.y = Math.PI / 2; add(p); }          // 尾部的环
      { const p = new THREE.Group(); const e = mesh(new THREE.ConeGeometry(0.011, 0.02, 16, 1, true), sv, p, -0.064, 0, 0); e.rotation.z = Math.PI / 2; add(p); }          // 发动机喷口
      g.visible = false; return spOff(g); };
    const spBlueprint = () => { const t = canvasTex(512, 300, (x, w, h) => { x.fillStyle = '#2f5a92'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,0.18)'; x.lineWidth = 1; for (let i = 0; i < w; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j < h; j += 16) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); } x.strokeStyle = '#eaf2ff'; x.lineWidth = 3; x.beginPath(); x.moveTo(90, 150); x.lineTo(330, 132); x.lineTo(420, 150); x.lineTo(330, 168); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(150, 146); x.lineTo(120, 90); x.lineTo(200, 140); x.moveTo(150, 154); x.lineTo(120, 210); x.lineTo(200, 160); x.stroke(); x.beginPath(); x.ellipse(110, 150, 8, 40, 0, 0, 7); x.stroke(); x.setLineDash([8, 6]); x.beginPath(); x.moveTo(60, 240); x.lineTo(450, 240); x.stroke(); });
      const m = spFg(M(0xffffff, 0.8, { map: t })); m.userData.inkKeepTextures = true; const p = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.002, 0.12), m); p.castShadow = false; p.raycast = () => {}; p.userData.noFrame = true; p.visible = false; SX.bpM = m; return p; };
    const spMoonX = () => { const g = new THREE.Group(), m = spFg(M(0xffffff, 0.9, { map: spCraterTex('#b8b8b4', '#6a6a66', 3) })); m.userData.inkKeepTextures = true; mesh(new THREE.SphereGeometry(0.045, 32, 20), m, g, 0, 0.047, 0); const fm = spFg(M(0x55554f, 0.9)); SX.foot = []; for (let i = 0; i < 4; i++) { const x = -0.016 + i * 0.009, z = i % 2 ? 0.025 : 0.018;
        const y = Math.sqrt(0.045 ** 2 - x * x - z * z);
        const f = mesh(new THREE.BoxGeometry(0.006, 0.0012, 0.011), fm, g, x, 0.047 + y, z);
        f.quaternion.setFromUnitVectors(SPUP, spV(x, y, z).normalize()); SX.foot.push(f); } const pole = mesh(new THREE.CylinderGeometry(0.0006, 0.0006, 0.03, 4), spFg(M(0xdddddd, 0.4)), g, 0.018, 0.103, -0.006); void pole; const ft = canvasTex(64, 40, (x, w, h) => { for (let i = 0; i < 7; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#b22234'; x.fillRect(0, (i * h) / 7, w, h / 7); } x.fillStyle = '#3c3b6e'; x.fillRect(0, 0, w * 0.42, h * 0.57); }), flm = spFg(M(0xffffff, 0.8, { map: ft, side: THREE.DoubleSide })); flm.userData.inkKeepTextures = true; mesh(new THREE.PlaneGeometry(0.016, 0.01), flm, g, 0.026, 0.113, -0.006); SX.moonXMats = [m, fm]; g.visible = false; return spOff(g); };          // 月球：顶上一串脚印、一面小旗
    const spMarsX = () => { const g = new THREE.Group(), m = spFg(M(0xffffff, 0.9, { map: spCraterTex('#c46a3c', '#7a3a1c', 7) })); m.userData.inkKeepTextures = true; mesh(new THREE.SphereGeometry(0.042, 32, 20), m, g, 0, 0.044, 0); const rv = (SX.rover = joint(g, 0, 0.086, 0)), bd = spFg(M(0xe8e4dc, 0.5)), wl = spFg(M(0x2a2a2e, 0.6)); mesh(new THREE.BoxGeometry(0.018, 0.006, 0.012), bd, rv, 0, 0.007, 0); for (const x of [-0.008, 0, 0.008]) for (const z of [-0.007, 0.007]) { const w = mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.0025, 10), wl, rv, x, 0.0028, z); w.rotation.x = Math.PI / 2; } mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.014, 4), bd, rv, 0.006, 0.017, 0); mesh(new THREE.BoxGeometry(0.005, 0.003, 0.004), bd, rv, 0.006, 0.025, 0); SX.marsXMats = [m, bd]; SX.roverMats = [bd, wl]; g.visible = false; return spOff(g); };          // 火星：顶上停着一辆火星车
    const spPhotoX = () => { const g = new THREE.Group(), pic = spPicture('galaxy', 0.1); pic.visible = true; pic.position.set(0, 0.052, 0); pic.rotation.x = -0.25; g.add(pic); const st = spFg(M(0x6a4a32, 0.6)); mesh(new THREE.BoxGeometry(0.004, 0.05, 0.004), st, g, 0, 0.022, -0.012).rotation.x = 0.35; mesh(new THREE.BoxGeometry(0.06, 0.004, 0.012), st, g, 0, 0.004, 0.008); SX.photoMats = pic.userData.mats; SX.photoFace = pic.userData.face; SX.photoFace.emissive.setHex(0xffffff); SX.photoFace.emissiveMap = SX.photoFace.map; SX.photoFace.emissiveIntensity = 0; g.visible = false; return spOff(g); };          // 星系照片立在一个小支架上
    // ── 取景（四段同一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), SPC.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), SPC.DIR); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', 0.05, 0.19, 0.03, 0.82, 0.34, 0.46, TH); frameBox('stageC', -0.026, 0.145, 0.145, 0.87, 0.37, 0.66, TH);          // 取景和奥运、肖邦一样大：整台戏是主体，书在它四周
      OBJ.ground.removeFromParent();
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      // 书页暗下来一点：台子下面一片很淡的影子（太空的地面）
      { const tx = canvasTex(512, 320, (x, w, h) => { const id = x.createImageData(w, h), d = id.data; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i / w) * 2 - 1, v = (j / h) * 2 - 1, a = Math.atan2(v, u), r = Math.hypot(u, v * 1.05) / (1 + 0.05 * Math.sin(a * 3 + 1) + 0.03 * Math.sin(a * 7)), q = 1 - spSS(spC((r - 0.55) / 0.43)), k = (j * w + i) * 4; d[k] = 34; d[k + 1] = 40; d[k + 2] = 66; d[k + 3] = 255 * q; } x.putImageData(id, 0, 0); });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.7), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0.12, depthWrite: false, toneMapped: false })); spFlat(m); m.rotation.x = -Math.PI / 2; m.position.set(0.05, 0.0004, -0.03); m.renderOrder = 2.5; place.add(m); SX.wash = m; }
      // 稀疏的星星：散在台子上方空间里的小光点
      { SX.stars = []; const sg = new THREE.SphereGeometry(0.0026, 10, 8); for (let i = 0; i < 40; i++) { const u = (i * 0.618034 + 0.13) % 1, v = (i * 0.7548777 + 0.29) % 1, w2 = (i * 0.5698403 + 0.61) % 1, p = spV(-0.36 + 0.76 * u, 0.05 + 0.1 * v, -0.11 + 0.15 * w2); if (Math.abs(p.x - SPORC.x) < 0.07 && Math.abs(p.y - SPORC.y) < 0.1) continue; const b = 0.35 + 0.65 * (((i * 7) % 5) / 4), mt = spGlowM(0xfff4cc, 0xffe7a0, 0.4 + 0.9 * b); mt.userData.b = b; const m = new THREE.Mesh(sg, mt); m.position.copy(p); m.scale.setScalar(0.55 + 0.75 * b); m.castShadow = false; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; place.add(m); SX.stars.push({ m, mt, ph: i * 1.7, s0: m.scale.x }); } }          // 稀疏的星星：很小的发光圆点，大小、亮度不一，只在台子上方
      // 地球、太阳、月球、火星、行星、比邻星
      SX.earthM = spFg(M(0xffffff, 0.75, { map: spEarthTex(), emissive: 0x6fa8ff, emissiveIntensity: 0 })); SX.earthM.userData.inkKeepTextures = true;
      SX.earth = mesh(new THREE.SphereGeometry(SPC.ER, 48, 32), SX.earthM, place); SX.earthQ = new THREE.Quaternion().setFromUnitVectors(spDirLL(-80.6, 28.5), spV(0.55 * SPC.VD.x, 0.83, 0.55 * SPC.VD.z).normalize());          // 卡纳维拉尔角朝着火箭起飞的方向
      SX.earthHalo = glowHalo(0.2, 0x8fc0ff, 0); place.add(SX.earthHalo);
      SX.sunM = spGlowM(0xffffff, 0xffa020, 1.1); SX.sunM.map = spSunTex(); SX.sunM.emissiveMap = SX.sunM.map; SX.sunM.userData.inkKeepTextures = true; SX.sun = mesh(new THREE.SphereGeometry(0.03, 32, 20), SX.sunM, place); SX.sun.userData.noOutline = true; SX.sun.castShadow = false;
      SX.sunHalo = glowHalo(0.12, 0xffc060, 0); place.add(SX.sunHalo);
      SX.moonM = spFg(M(0xffffff, 0.9, { map: spCraterTex('#bdbdb8', '#77776f', 1), emissive: 0xffffff, emissiveIntensity: 0 })); SX.moonM.userData.inkKeepTextures = true; SX.moon = mesh(new THREE.SphereGeometry(0.032, 32, 20), SX.moonM, place);
      SX.marsM = spFg(M(0xffffff, 0.85, { map: spCraterTex('#c8703f', '#80401e', 5), emissive: 0xff5a20, emissiveIntensity: 0 })); SX.marsM.userData.inkKeepTextures = true; SX.mars = mesh(new THREE.SphereGeometry(0.02, 28, 18), SX.marsM, place);
      SX.orbits = [0.39, 0.72, 1, 1.52, 5.2, 9.58, 19.2, 30.1].map((au) => { const m = spOrbit(); place.add(m); return { m, au }; });
      SX.planets = [[5.2, 0xd8b98a, 0.0075, 2.3], [9.58, 0xe6d3a0, 0.0065, 3.9], [19.2, 0xa9d4dc, 0.005, 1.0], [30.1, 0x6f8fd8, 0.005, 5.0]].map(([au, c, r, a]) => { const m = mesh(new THREE.SphereGeometry(r, 16, 12), spFg(M(c, 0.7)), place); m.castShadow = false; return { m, au, a, r }; });
      SX.proxM = spGlowM(0xff8a70, 0xe0321e, 1.0); SX.prox = mesh(new THREE.SphereGeometry(0.012, 28, 18), SX.proxM, place); SX.prox.castShadow = false; SX.prox.userData.noOutline = true; SX.proxHalo = glowHalo(0.1, 0xff6a4a, 0); place.add(SX.proxHalo);
      // 尺、路、刻度、字
      SPB.rimM = spFg(M(0xb8924a, 0.35, { metalness: 0.5 })); SPB.topM = spFg(M(0x222a3c, 0.7)); SPB.barM = 0x2b3244;
      SX.baseG = new THREE.Group(); { const r = mesh(new THREE.CylinderGeometry(1, 1.02, SPB.YB, 72), SPB.rimM, SX.baseG, 0, SPB.YB / 2, 0); r.castShadow = true; const t = mesh(new THREE.CylinderGeometry(0.965, 0.965, 0.0012, 72), SPB.topM, SX.baseG, 0, SPB.YB + 0.0004, 0); t.castShadow = false; } spOff(SX.baseG); place.add(SX.baseG);          // 太阳系仪的底座：深色圆盘、黄铜边，立在书页上
      SX.moonPed = spPed(0.042, { rim: SPB.rimM, top: SPB.topM }); SX.proxPed = spPed(0.03, { rim: SPB.rimM, top: SPB.topM }); place.add(SX.moonPed, SX.proxPed);          // 月球、比邻星脚下的小圆台
      SX.vLine = spBar(0xc9a04a, SPB.VW, SPB.VT, 0.15, 0.35, 0.4); SX.gold = spBar(0xd8ac50, SPB.VW, SPB.VT * 0.7, 0.25, 0.35, 0.4); place.add(SX.gold); SX.rule = spBar(SPB.barM, SPB.RW, SPB.RT, 0, 0.5); SX.moonLine = spBar(SPB.barM, 0.05, 0.006, 0, 0.5); SX.glowRule = spBar(0xffd36a, SPB.RW * 0.86, 0.0016, 1.2); place.add(SX.vLine, SX.rule, SX.moonLine, SX.glowRule);          // 旅行者的路（黄铜条）、通往比邻星的尺（深色长条）、地月之间的一条尺
      SX.ticks = spTicks(); place.add(SX.ticks);
      SX.arc = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xeedba0, toneMapped: false })); spFlat(SX.arc); SX.arc.visible = false; place.add(SX.arc);          // 去火星的转移轨道（书页上的一道虚线）
      SX.notches = []; for (let i = 0; i < 9; i++) { const n = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 10, 6), spFg(M(0xeedba0, 0.6))); n.scale.y = 0.3; n.castShadow = false; n.visible = false; place.add(n); SX.notches.push(n); }          // 每个月一个点
      SX.ink = {}; for (const [k, w, h] of [['year', 0.07, 0.026], ['km25', 0.2, 0.026], ['km25b', 0.205, 0.033], ['ly', 0.2, 0.03], ['km40', 0.24, 0.03], ['km400', 0.17, 0.026], ['months', 0.17, 0.026], ['years3', 0.32, 0.028]]) { SX.ink[k] = spInk(w, h); place.add(SX.ink[k]); }
      SX.firstCell = new THREE.Group();
      const brass = new THREE.MeshBasicMaterial({ color: 0xffc452 });
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.0042, 16, 12), brass);
      const labelEdge = spV(-0.016, -0.002, 0.047);
      const leader = new THREE.Mesh(new THREE.CylinderGeometry(0.0009, 0.0009, labelEdge.length(), 8), brass);
      leader.position.copy(labelEdge).multiplyScalar(0.5);
      leader.quaternion.setFromUnitVectors(SPUP, labelEdge.clone().normalize());
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.211, 0.003, 0.038), SPB.topM);
      plate.rotation.x = 0.35;
      plate.position.copy(spV(0, -0.0015, 0.019).applyQuaternion(plate.quaternion)).add(labelEdge);
      SX.firstCell.add(spFlat(pin), spFlat(leader), spFlat(plate));
      place.add(SX.firstCell);
      spInkDraw(SX.ink.km25b, 'over 25 billion km', '#ffdb84');
      plate.add(SX.ink.km25b);
      spInkAt(SX.ink.km25b, spV(0, 0, 0), 0, 1, 0.002);

      SX.headHalo = glowHalo(0.05, 0xff5a40, 0); place.add(SX.headHalo);
      SX.pulseM = spGlowM(0xffffff, 0xfff3c8, 1.6); SX.pulse = mesh(new THREE.SphereGeometry(0.005, 14, 10), SX.pulseM, place); SX.pulse.castShadow = false; SX.pulse.userData.noOutline = true; SX.pulseHalo = glowHalo(0.06, 0xfff0c0, 0); place.add(SX.pulseHalo);
      // 旅行者 1 号、火箭、唱片、图
      SX.probe = spProbe(); SX.probeG = joint(place); SX.probeG.add(SX.probe);
      SX.rocket = spRocket(); SX.rocketG = joint(place); SX.rocketG.add(SX.rocket);
      SX.recBig = spRecordBig(); place.add(SX.recBig); SX.picA = spPicture('people'); SX.picB = spPicture('earth'); place.add(SX.picA, SX.picB);
      // 第 1 段
      SX.patch = spSlab(0.16, 0.08, 4, spFg(M(0x8d7c5c, 0.9)), spFg(M(0x5e5040, 0.9)), 0.016); SX.patch.visible = true; SX.patchG = joint(place, 0.22, 0, 0.12); SX.patchG.add(SX.patch);          // 古人站的一小块地：有厚度的一块土台
      SX.cn = spPerson(0.15, { top: 0x2f5a6a, skirt: 0x2f5a6a, skirtLen: 0.46, flare: 0.16, collar: 0xeae4d4, hair: 0x15100c, topknot: true, shoe: 0x1a1a1a });          // 中国的天文学家：长袍、发髻
      SX.gr = spPerson(0.155, { top: 0xf0ece2, skirt: 0xf0ece2, skirtLen: 0.28, bareArms: true, bareLegs: true, hair: 0x6a5a48, beard: true, beardC: 0x7a6a58, shoe: 0x8a6a4a, sash: 0xb08a4a });          // 希腊人：白色长衫、胡子、凉鞋
      SX.eg = spPerson(0.15, { bareTorso: true, bareArms: true, bareLegs: true, skirt: 0xf4f0e4, skirtLen: 0.22, nemes: true, skin: 0xb8865a, collar: 0x2f8a8a, shoe: 0x8a6a4a });          // 埃及人：白短裙、条纹头巾、彩色领圈
      SX.ancient = [SX.cn, SX.gr, SX.eg];
      SX.tel = spTelescope(); SX.telG = joint(place, 0.266, 0.018, 0.098); SX.telG.add(SX.tel);
      { SX.ori = new THREE.Group(); place.add(SX.ori); SX.ori.position.copy(SPORC); SX.ori.rotation.x = SPTILT; SX.ori.scale.setScalar(0.85); SX.oriStars = SPORI.map(([x, y], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(i === 0 ? 0.0048 : 0.0038, 12, 8), spGlowM(i === 0 ? 0xffc8a0 : 0xe8f0ff, i === 0 ? 0xff9a60 : 0xd0e0ff, 0.9)); m.position.set(x, y, 0); m.castShadow = false; SX.ori.add(m); return m; }); SX.oriLines = SPORL.map(([a, b]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 1, 6), spGlowM(0xf0e0b0, 0xd8b860, 0.6)); m.castShadow = false; m.userData.noOutline = true; const pa = spV(...SPORI[a], 0), pb = spV(...SPORI[b], 0), d = pb.clone().sub(pa); m.position.copy(pa).add(pb).multiplyScalar(0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(SPUP, d.normalize()); SX.ori.add(m); return m; }); SX.oriMats = [...SX.oriStars, ...SX.oriLines].map((m) => m.material); spOff(SX.ori); }
      SX.bigStarM = spGlowM(0xffffff, 0xffa020, 1.1); SX.bigStarM.map = spSunTex(); SX.bigStarM.emissiveMap = SX.bigStarM.map; SX.bigStarM.userData.inkKeepTextures = true; SX.bigStar = mesh(new THREE.SphereGeometry(0.04, 32, 20), SX.bigStarM, place); SX.bigStar.castShadow = false; SX.bigStar.userData.noOutline = true; SX.bigStarHalo = glowHalo(0.1, 0xffc060, 0); place.add(SX.bigStarHalo);
      // 第 3 段
      SX.apollo = spApollo(); SX.apolloG = joint(place); SX.apolloG.add(SX.apollo);
      SX.mship = spMarsShip(); SX.mshipG = joint(place); SX.mshipG.add(SX.mship);
      SX.cut = spCutaway(); place.add(SX.cut);
      SX.ast1 = spPerson(0.1, { top: 0x2f4f8a, legs: 0x2f4f8a, hair: 0x2a1d16, collar: 0xe8e4dc, shoe: 0x2a2a2e }); SX.ast2 = spPerson(0.095, { woman: true, top: 0x2f4f8a, legs: 0x2f4f8a, hair: 0x5a3a22, bun: true, collar: 0xe8e4dc, shoe: 0x2a2a2e, skin: 0xc89a72 });
      for (const F of [SX.ast1, SX.ast2]) { SX.cut.add(F.root); }
      SX.ast1.root.position.set(-0.02, -0.0505, 0.02); SX.ast2.root.position.set(0.045, -0.0505, 0.03);
      // 第 4 段
      SX.sci = [spPerson(0.15, { top: 0xf4f4f2, skirt: 0xf4f4f2, skirtLen: 0.27, legs: 0x3a3c44, hair: 0x15100c, collar: 0x3a6aa8 }), spPerson(0.145, { woman: true, top: 0xf4f4f2, skirt: 0xf4f4f2, skirtLen: 0.27, legs: 0x5a4a3a, hair: 0xc9a46a, bun: true, skin: 0xf0d2bc, collar: 0xb84a4a }), spPerson(0.152, { top: 0xf4f4f2, skirt: 0xf4f4f2, skirtLen: 0.27, legs: 0x2e3440, hair: 0x141010, skin: 0x7a4e34, collar: 0x3a8a5a })];          // 三位科学家：白大褂，各国的样子不同
      SX.pod = spPod(); SX.podG = joint(place); SX.podG.add(SX.pod); SX.sleeper = spPerson(0.085, { top: 0x647c91, legs: 0x516578, hair: 0x2a1d16, shoe: 0xdddddd }); SX.pod.add(SX.sleeper.root); SX.sleeper.root.position.set(0.042, 0.034, 0.0); SX.sleeper.root.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
      SX.snow = spSlab(0.095, 0.055, 8, spFg(M(0xf4f7fa, 0.9)), spFg(M(0xcfd8e2, 0.9)), 0.01); SX.snow.visible = true; SX.snowG = joint(place); SX.snowG.add(SX.snow); SX.bear = spBear(); SX.snowG.add(SX.bear); SX.bear.position.y = 0.012;          // 一小块雪地台子，熊蜷在上面
      SX.flakes = []; { const fm = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }); for (let i = 0; i < 24; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.0016, 6, 4), fm); f.raycast = () => {}; f.userData.noFrame = true; f.castShadow = false; SX.snowG.add(f); SX.flakes.push({ f, x: -0.07 + 0.14 * ((i * 0.618) % 1), z: -0.04 + 0.08 * ((i * 0.754) % 1), ph: (i * 0.37) % 1 }); } }
      SX.bp = spBlueprint(); place.add(SX.bp); SX.fast = spFastShip(); SX.fastG = joint(place); SX.fastG.add(SX.fast); SX.pod.visible = SX.bear.visible = SX.fast.visible = true;
      SX.photoX = spPhotoX(); SX.moonX = spMoonX(); SX.marsX = spMarsX(); place.add(SX.photoX, SX.moonX, SX.marsX);
      for (const [g, r] of [[SX.photoX, 0.05], [SX.moonX, 0.05], [SX.marsX, 0.048]]) { for (const c of g.children) c.position.y += SPB.YB; const pd = spPed(r, { rim: SPB.rimM, top: SPB.topM }); pd.visible = true; g.add(pd); }          // 三样展品各自立在一个小圆台上
      SX.floor4 = spSlab(0.195, 0.085, 2, spFg(M(0xa4a9b0, 0.8)), spFg(M(0x737a84, 0.8)), 0.012); place.add(SX.floor4);          // 科学家们站的一块工作台面
      SX.hideList = [SX.firstCell, SX.baseG, SX.moonPed, SX.proxPed, SX.floor4, SX.earth, SX.sun, SX.moon, SX.mars, SX.prox, SX.probeG, SX.rocketG, SX.recBig, SX.picA, SX.picB, SX.vLine, SX.gold, SX.rule, SX.moonLine, SX.glowRule, SX.ticks, SX.arc, SX.pulse, SX.patchG, SX.telG, SX.ori, SX.bigStar, SX.apolloG, SX.mshipG, SX.cut, SX.podG, SX.snowG, SX.bp, SX.fastG, SX.photoX, SX.moonX, SX.marsX, ...SX.notches, ...Object.values(SX.ink), ...SX.planets.map((p) => p.m)];
      SX.halos = [SX.earthHalo, SX.sunHalo, SX.proxHalo, SX.headHalo, SX.pulseHalo, SX.bigStarHalo];
      ACT.chopin.mats.push(...SX.probeMats, ...SX.rocketMats, ...SX.apolloMats, ...SX.mshipMats, ...SX.fastMats);
      ACT.bal.mats.push(...SX.recMats, SX.recSmallM, ...SX.picA.userData.mats, ...SX.picB.userData.mats, ...SX.ancient.flatMap((F) => F.mats), ...SX.sci.flatMap((F) => F.mats), ...SX.ast1.mats, ...SX.ast2.mats, ...SX.sleeper.mats);
      ACT.folk.mats.push(SX.proxM, SX.sunM, SX.bigStarM, ...SX.oriMats);
      for (const F of SX.ancient) setFace(F, 'listen'); for (const F of SX.sci) setFace(F, 'smile'); setFace(SX.ast1, 'focus'); setFace(SX.ast2, 'focus');
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {
      // PDF 的 astronauts 跨两行，两半各保留命中框。重排的正文连写，点击任一半打开同一张词卡。
      for (const panel of [PC, PNL]) {
        const first = panel.words.get(59), last = panel.words.get(60);
        if (first?.textContent !== 'astro-' || last?.textContent !== 'nauts') continue;
        const word = document.createElement('span');
        word.style.whiteSpace = 'nowrap';
        first.before(word);
        first.nextSibling.remove(); // 引擎在两个 PDF 词框之间补的空格
        first.textContent = 'astro';
        word.append(first, last);
      }
    };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); SP.off.set(0.35, 1.75, 0.8); SX.vz = null; };
    const KEEP = { p1: [], p2: [], p3: [], p4: [] };
    const sceneTo = (key) => {          // 换段：台上的东西一直在，新的一段从上一段停下的样子接着演
      PIECES.forEach((P, i) => { if (P.to > 0) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) { F.root.visible = false; }
      SX.keepP.to = 1; SX.on = key;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const spFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = spFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.2 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const spPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };
    // ── 声音：发射时一声低沉的轰鸣；唱片上一小段琴音。只在朗读时响，拖动、快进时不响
    const spSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      if (kind === 'launch') { const len = 2.6, b = c.createBuffer(1, Math.ceil(c.sampleRate * len), c.sampleRate), d = b.getChannelData(0); let br = 0; for (let i = 0; i < d.length; i++) { br = (br + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = br * 3.5; } const n = c.createBufferSource(); n.buffer = b; const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(140, t0); f.frequency.linearRampToValueAtTime(320, t0 + 0.5); f.frequency.linearRampToValueAtTime(110, t0 + len); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t0 + len); n.connect(f).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + len); }
      else if (kind === 'record') { [[0, 523], [0.16, 659], [0.32, 784], [0.48, 1047], [0.64, 784], [0.8, 659], [0.96, 784]].forEach(([dt, fq]) => { const t = t0 + dt, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = fq; o2.frequency.value = fq * 2; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.045, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); o.connect(g); o2.connect(g); g.connect(SND.out); o.start(t); o2.start(t); o.stop(t + 0.55); o2.stop(t + 0.55); }); }
    };
    // ── 太阳系仪：给定尺度（对数）、锚点、太阳的方向，摆好地球、太阳、轨道、行星、月球、火星、尺、比邻星
    //   o: { lk, A 锚点（书页上），sunDir 地球→太阳，rule 尺显不显（0…1），draw 尺伸出去多少（0…1），marsBig 火星放大，moonA 月球显不显 }
    const spMap = (o) => {
      const YB = SPB.YB, k = Math.pow(10, o.lk), dES = SPC.AU * k, rE = o.rE ?? spRE(o.lk), rS = spRS(o.lk), wF = spRk(dES, 0.12, 0.015), sep = rS + rE + 0.012, sd = o.sunDir;
      const earthG = o.A.clone().addScaledVector(sd, -Math.max(dES, sep) * wF), sunG = o.A.clone().addScaledVector(sd, dES * (1 - wF));
      const bc = o.baseC || earthG.clone().lerp(sunG, Math.max(wF, o.baseW ?? 0)), br = o.baseR ?? 0.11, inB = (x, z, m = 0.012) => 1 - spSS(spC((Math.hypot(x - bc.x, z - bc.z) - (br - m)) / 0.012));
      if (spSeen(SX.baseG, (o.baseA ?? 1) > 0.01, 1)) { SX.baseG.position.set(bc.x, 0, bc.z); SX.baseG.scale.set(br, Math.max(0.001, o.baseA ?? 1), br); }          // 底座：圆心、半径跟着这一刻要放的东西
      const lift = 0.008 * (1 - rE / SPC.ER), earthC = spV(earthG.x, YB + rE + lift, earthG.z);
      SX.earth.visible = (o.earthA ?? 1) > 0.01; SX.earth.position.copy(earthC); SX.earth.scale.setScalar((rE / SPC.ER) * Math.max(0.001, o.earthA ?? 1)); SX.earth.quaternion.copy(SX.earthQ).multiply(new THREE.Quaternion().setFromAxisAngle(SPUP, o.spin ?? 0));
      const glow = o.glow ?? 0; SX.earthM.emissiveIntensity = 0.55 * glow; SX.earthHalo.position.copy(earthC); SX.earthHalo.material.opacity = 0.55 * glow; SX.earthHalo.scale.setScalar(Math.max(0.05, rE * 3.2));
      const sunA = spRk(dES, 0.9, 0.5) * inB(sunG.x, sunG.z, rS + 0.01) * (o.sunA ?? 1); SX.sun.visible = sunA > 0.01; SX.sun.position.set(sunG.x, YB + rS, sunG.z); SX.sun.scale.setScalar((rS / 0.03) * Math.max(0.001, sunA)); SX.sunHalo.position.copy(SX.sun.position); SX.sunHalo.material.opacity = sunA * (0.75 + 0.25 * (o.sunFlash ?? 0)); SX.sunHalo.scale.setScalar(rS * 7 * (1 + 0.8 * (o.sunFlash ?? 0)));
      const orbA = spRk(dES, 0.9, 0.5) * (o.sunA ?? 1);
      for (const ob of SX.orbits) { const R = ob.au * dES; let a = orbA * spRk(R, 0.6, 0.4) * (1 - spRk(R, 0.045, 0.028)) * (o.orbitA ?? 1); if (ob.au === 1 && dES < sep * 1.3) a = 0; spOrbitSet(ob.m, sunG, R, a * 0.85, bc, br); }
      for (const p of SX.planets) { const R = p.au * dES, ang = Math.atan2(sd.z, sd.x) + p.a, x = sunG.x + Math.cos(ang) * R, z = sunG.z + Math.sin(ang) * R, a = orbA * spRk(R, 0.6, 0.4) * (1 - spRk(R, 0.06, 0.04)) * (o.orbitA ?? 1) * inB(x, z); p.m.visible = a > 0.02; if (p.m.visible) { p.m.position.set(x, YB + p.r + 0.006, z); p.m.scale.setScalar(a); } }
      { const R = 1.52 * dES, x = sunG.x + sd.x * R, z = sunG.z + sd.z * R, a = orbA * spRk(R, 0.7, 0.45) * (1 - spRk(R, 0.06, 0.04)) * (o.orbitA ?? 1) * inB(x, z), rM = o.marsBig ? 0.02 : 0.0065; SX.mars.visible = a > 0.02; if (SX.mars.visible) { SX.mars.position.set(x, YB + rM + 0.006, z); SX.mars.scale.setScalar((rM / 0.02) * a); } SX.marsM.emissiveIntensity = 0.5 * (o.marsGlow ?? 0); }
      const dM = 384400 * k, moonG = earthG.clone().addScaledVector(SPC.MD, dM);
      { const a = spRk(dM, rE + 0.05, rE + 0.1) * (1 - spRk(dM, 0.7, 0.85)) * (o.moonA ?? 1), rM = 0.032; SX.moon.visible = a > 0.02; if (SX.moon.visible) { SX.moon.position.set(moonG.x, YB + rM, moonG.z); SX.moon.scale.setScalar((rM / 0.032) * a); } if (spSeen(SX.moonPed, a > 0.02, 1)) { SX.moonPed.position.set(moonG.x, 0, moonG.z); SX.moonPed.scale.set(Math.max(0.001, a), 1, Math.max(0.001, a)); } SX.moonM.emissiveIntensity = 0.4 * (o.moonGlow ?? 0); }
      // 尺：从地球出发，一根深色长条平放在底座上、往右伸出去；每格 250 亿千米，比邻星在第 1600 格，站在自己的小圆台上
      const gap = 25e9 * k, dP = 40e12 * k, edge = (0.44 - earthG.x) / SPC.PD.x, ruleA = o.rule ?? 0, L = Math.min(dP, edge) * (o.draw ?? 1), yTop = YB + SPB.RT;
      if (ruleA > 0.02 && L > rE + 0.003) { spBarSet(SX.rule, earthG, earthG.clone().addScaledVector(SPC.PD, L), YB); SX.rule.scale.z = Math.max(0.001, ruleA); SX.rule.scale.y = Math.max(0.001, ruleA); SX.rule.position.y = YB + SPB.RT * ruleA / 2; spTicksSet(SX.ticks, earthG, SPC.PD, gap, L, yTop + 0.0006, -SPB.RW * 0.24 * ruleA, SPB.RW * 0.4 * ruleA); } else { SX.rule.visible = false; SX.ticks.visible = false; }
      const proxA = spRk(dP, edge + 0.03, edge - 0.05) * ruleA, pp = earthG.clone().addScaledVector(SPC.PD, dP), rP = 0.012;
      SX.prox.visible = proxA > 0.01; SX.prox.position.set(pp.x, YB + rP, pp.z); SX.prox.scale.setScalar((rP / 0.012) * Math.max(0.001, proxA)); SX.proxHalo.position.copy(SX.prox.position); SX.proxHalo.material.opacity = proxA * (0.7 + 0.3 * (o.proxFlash ?? 0)); SX.proxHalo.scale.setScalar(0.1 * (1 + 0.5 * (o.proxFlash ?? 0)));
      if (spSeen(SX.proxPed, proxA > 0.01, 1)) { SX.proxPed.position.set(pp.x, 0, pp.z); SX.proxPed.scale.set(Math.max(0.001, proxA), 1, Math.max(0.001, proxA)); }
      return { k, dES, rE, rS, earthG, earthC, sunG, gap, dP, edge, L, pp, moonG, yTop, bc, br };
    };
    const spHideAll = () => { for (const o of SX.hideList) o.visible = false; for (const h of SX.halos) h.material.opacity = 0; for (const ob of SX.orbits) ob.m.visible = false; for (const F of SX.all) F.root.visible = false; };
    const spAlong = (g, d, dir = SPC.VD, y = 0) => spV(g.x + dir.x * d, y, g.z + dir.z * d);
    const spProbeAt = (p, s, show = true) => { if (!spSeen(SX.probeG, show, s)) return; SX.probeG.position.copy(p); const z = SPC.A.clone().sub(p).normalize().multiplyScalar(0.8).addScaledVector(SPCAM, 0.45).normalize(), x = new V3().crossVectors(SPCAM, z).normalize(), y = new V3().crossVectors(z, x); SX.probeG.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };          // 碟子的凹面朝着地球（往镜头偏一点，认得出）
    const spPerp = (d) => spV(-d.z, 0, d.x);          // 书页上和 d 垂直、朝镜头的方向
    // ── 第 1 段的古人、望远镜、猎户座（第 2 段开头沉回书里）
    const spAncient = (T, dt, k, o = {}) => {
      if (!spSeen(SX.patchG, k > 0.01, 1)) return; { const w = spSS(spC(k * 2.2)); SX.patchG.scale.set(Math.max(0.001, w), Math.max(0.001, k), Math.max(0.001, w)); }          // 收的时候整块缩回书里，不留一张扁片
      const up = o.up ?? 0, think = o.think ?? 0, lean = o.lean ?? 0, look = o.look ?? 0;
      const spots = [[0.13, 0.1, 0.35], [0.22, 0.135, -0.1], [0.31, 0.105, -0.45]];
      SX.ancient.forEach((F, i) => { const [x, z, yaw] = spots[i], q = spC(k * 1.3 - i * 0.15); spPose(F, spV(x, 0.018, z), yaw, { up: up * (i === 1 ? 1 - lean : 1), think: i === 1 ? think : 0, point: i === 0 ? (o.point ?? 0) : 0, lean: i === 2 ? lean : 0 }, dt, q, q > 0.01); F.lookTo = look * (i === 0 ? 0.6 : i === 1 ? 0.3 : -0.2); });
      SX.cn.pointT = SPORC.clone();
      if (SX.telG.visible = (o.tel ?? 0) > 0.01) { SX.telG.scale.set(1, Math.max(0.001, o.tel), 1); SX.tube.lookAt(TH.localToWorld(SPSTAR.clone())); SX.tube.rotateX(Math.PI / 2); }
    };
    const spOrion = (lit, lines) => { SX.ori.visible = lit > 0.01 || lines > 0.01; SX.oriStars.forEach((m) => { m.material.emissiveIntensity = 0.5 + 1.0 * lit; m.scale.setScalar(1 + 0.6 * lit); }); SX.oriLines.forEach((m, i) => { const q = spC(lines * 1.6 - i * 0.07); m.visible = q > 0.01; m.scale.x = m.scale.z = q; }); };
    // ── 第 1 段
    const spP1 = (T, dt) => {
      const shrink = spWin(T, T1.far0, T1.far1, T1.q0, T1.q1), sunK = spWin(T, T1.sun, T1.sun + 0.7, T1.q0, T1.q1), swell = spRk(T, T1.truth, T1.truth + 1.2), away = spRk(T, T1.far0, T1.far1);
      const sc = spL(1, 0.4, shrink), A = SPC.A.clone().lerp(spV(-0.33, 0, 0.0), shrink);
      const m = spMap({ lk: SPC.LK.E, A, sunDir: SPC.SUN2, rE: SPC.ER * sc, spin: Math.min(T, T1.visit) * 0.05, glow: Math.max(spWin(T, T1.visit, T1.visit + 0.3, 27.0, 27.8), 0), baseC: A.clone().add(SPC.B1.clone().multiplyScalar(sc)), baseR: SPC.B1R * sc });
      // 我们的太阳：说到 our own sun 时立在地球左后方（这一段不按比例），远得想不到时跟着世界缩小，提出问题时沉回书里
      const rS1 = 0.045 * sc, sp = A.clone().add(spV(0.11, 0, -0.09).multiplyScalar(sc)); SX.sun.visible = sunK > 0.01; SX.sun.position.set(sp.x, SPB.YB + rS1, sp.z); SX.sun.scale.setScalar((rS1 / 0.03) * Math.max(0.001, sunK)); SX.sunHalo.position.copy(SX.sun.position); SX.sunHalo.material.opacity = 0.8 * sunK; SX.sunHalo.scale.setScalar(rS1 * 7);
      void m;
      spAncient(T, dt, 1, { up: spRk(T, T1.up - 0.2, T1.up + 0.4), think: spWin(T, T1.wonder - 0.1, T1.wonder + 0.4, T1.points, T1.points + 0.5), point: spWin(T, T1.points, T1.points + 0.4, T1.however, T1.however + 0.5), tel: spRk(T, T1.sci, T1.sci + 1.0), lean: spWin(T, T1.dev, T1.dev + 0.5, T1.real, T1.real + 0.6), look: spRk(T, T1.visit - 0.4, T1.visit + 0.4) });
      for (const s of SX.stars) s.mt.emissiveIntensity = (0.4 + 0.9 * s.mt.userData.b) * (0.6 + 0.4 * spRk(T, T1.up, T1.up + 0.8) + 0.2 * Math.sin(SX.t * 2 + s.ph));
      spOrion(spWin(T, T1.points - 0.1, T1.points + 0.5, T1.however, T1.however + 0.8), spWin(T, T1.gods - 0.1, T1.gods + 0.8, T1.however, T1.however + 0.8));
      // 那颗星：望远镜对着它，放大成一个像太阳一样的火球；远得想不到时缩回一个点、退到书页远处
      const far = spV(0.42, 0.13, -0.15), bigP = SPSTAR.clone().lerp(far, away), br = spL(spL(0.004, 0.04, swell), 0.005, away), bv = T > T1.sci - 0.5;
      SX.bigStar.visible = bv; SX.bigStar.position.copy(bigP); SX.bigStar.scale.setScalar(br / 0.04); SX.bigStar.rotation.y = SX.t * 0.2; SX.bigStarHalo.position.copy(bigP); SX.bigStarHalo.material.opacity = bv ? 0.5 + 0.3 * swell : 0; SX.bigStarHalo.scale.setScalar(Math.max(0.03, br * 6));
    };
    // ── 第 2 段：每一帧都只看朗读的时间 T（拖动、重读、再演一遍都对得上）
    const spP2 = (T, dt) => {
      const z1 = spSS(spC((T - T2.z1a) / (T2.z1b - T2.z1a))), z2 = spSS(spC((T - T2.z2a) / (T2.z2b - T2.z2a))), lk = SPC.LK.E + (SPC.LK.S - SPC.LK.E) * z1 + (SPC.LK.P - SPC.LK.S) * z2;
      const glowE = Math.max(spWin(T, T2.earth2 - 0.1, T2.earth2 + 0.25, T2.earth2 + 0.6, T2.earth2 + 1.1) * 0.8, spWin(T, T2.where, T2.where + 0.3, T2.recB0, T2.recB1), spWin(T, T2.earth3 - 0.1, T2.earth3 + 0.2, T2.earth3 + 0.6, T2.earth3 + 1.1), spWin(T, T2.earth4 - 0.1, T2.earth4 + 0.2, T2.earth4 + 0.6, T2.earth4 + 1.1));
      const layK = spRk(T, T2.lay0, T2.lay1), ruleA = spRk(T, T2.lay1 - 0.1, T2.lay1 + 0.2);
      const b0 = spRk(T, 0, 1.0), m = spMap({ lk, A: SPC.A, sunDir: SPC.SUN2, spin: T1.visit * 0.05 * (1 - b0), baseC: T < 1.05 ? SPC.A.clone().add(SPC.B1.clone().multiplyScalar(1 - b0)) : null, baseR: spL(spL(SPC.B1R, 0.11, b0), 0.085, z2), glow: Math.max(glowE, 1 - b0), rule: ruleA, draw: spRk(T, T2.longway, T2.longway + 0.9), sunFlash: spWin(T, T2.sun - 0.1, T2.sun + 0.25, T2.sun + 0.7, T2.sun + 1.3), proxFlash: spWin(T, T2.thatstar - 0.1, T2.thatstar + 0.3, T2.ly - 0.3, T2.ly) });
      spAncient(T, dt, 1 - spRk(T, 0, 1.2), { up: 1, tel: 1 - spRk(T, 0.2, 1.2) });          // 第 1 段的古人、望远镜沉回书里
      { const q = 1 - spRk(T, 0, 1.0); if (spSeen(SX.bigStar, q > 0.01, 0.125 * q)) { SX.bigStar.position.set(0.42, 0.13, -0.15); SX.bigStarHalo.position.copy(SX.bigStar.position); SX.bigStarHalo.material.opacity = 0.5 * q; SX.bigStarHalo.scale.setScalar(0.03); } }
      for (const s of SX.stars) s.mt.emissiveIntensity = (0.4 + 0.9 * s.mt.userData.b) * (0.85 + 0.2 * Math.sin(SX.t * 2 + s.ph));
      const e1 = spRk(T, T2.z1a, T2.z1a + 2.6), rE = m.rE, eg = m.earthG, nL = spV(0.55 * SPC.VD.x, 0.83, 0.55 * SPC.VD.z).normalize(), RKS = 1.35;
      const S0 = m.earthC.clone().addScaledVector(nL, SPC.ER), rockTop = 0.1 * RKS, dCruise = 0.55 * SPC.LV, hP = spL(SPC.HP, 0.065, e1);
      // 旅行者：位置 = 地球沿路方向的距离 d（台面长度）+ 悬在书页上方 hP
      let d, inRocket = false, emerge = 0;
      if (T < T2.back0) d = SPC.LV; else if (T < T2.back1) d = spL(SPC.LV, 0.16, spRk(T, T2.back0, T2.back1)); else if (T < T2.close1) { d = 0.16; } else if (T < T2.shroud + 0.15) { d = 0.16; inRocket = true; } else if (T < T2.z1a) d = spL(0.16, dCruise, 1 - Math.pow(1 - spC((T - T2.sep) / (T2.z1a - T2.sep)), 1.6)); else if (T < T2.z1b) d = Math.pow(10, Math.log10(dCruise) + (Math.log10(SPC.LV) - Math.log10(dCruise)) * z1); else d = 25e9 * m.k;
      const fly = T < T2.launch ? 0 : 0.11 * Math.pow(spC((T - T2.launch) / (T2.sep - T2.launch + 0.6)), 1.4), rocketTopP = S0.clone().addScaledVector(nL, rockTop + fly);
      const cruiseP = spAlong(eg, d, SPC.VD, hP), backP = T < T2.back1 ? spAlong(eg, SPC.LV, SPC.VD, SPC.HP).lerp(rocketTopP, spRk(T, T2.back0, T2.back1)) : null;
      if (T >= T2.shroud + 0.15) emerge = T < T2.z1a ? spRk(T, T2.shroud + 0.15, T2.sep + 1.8) : 1;
      const pP = T < T2.back0 ? cruiseP : T < T2.back1 ? backP : T < T2.shroud + 0.15 ? rocketTopP : emerge < 1 ? rocketTopP.clone().lerp(cruiseP, emerge) : cruiseP;
      const sP = spL(1, 0.8, e1) * spL(1, 0.0, spRk(T, T2.z2a, T2.z2b - 0.8)), appear = spRk(T, T2.appear - 0.2, T2.appear + 0.45), backFade = 1 - spRk(T, T2.back1 - 0.3, T2.back1);
      spProbeAt(pP, sP * (T < T2.back0 ? appear : T < T2.close1 ? spL(1, 0.55, spRk(T, T2.back0, T2.back1)) : T < T2.sep + 1.5 ? spL(0.55, 1, emerge) : 1), !inRocket && (T < T2.back0 ? appear > 0.01 : true));          // 退回 1977 年：缩小一点落到火箭顶上，整流罩合上、起飞，打开后它飞出来
      const gP = spV(pP.x, 0, pP.z);
      // 走过的路：一根黄铜条平放在底座上，从地球脚下伸到它的正下方
      const lineFrom = spAlong(eg, rE * 0.6), drawK = T < T2.back0 ? spRk(T, T2.draw0, T2.draw1) : 1, showLine = !inRocket && (T < T2.back0 ? T > T2.draw0 : T < T2.back1 || T > T2.sep + 0.02);
      let vL = 0; if (showLine) { const to = T < T2.back0 ? lineFrom.clone().lerp(spAlong(eg, SPC.LV), drawK) : T < T2.back1 ? spAlong(eg, spL(SPC.LV, rE * 0.6 + 0.001, spRk(T, T2.back0, T2.back1))) : lineFrom.clone().lerp(spAlong(eg, Math.max(rE, Math.hypot(gP.x - eg.x, gP.z - eg.z))), spRk(T, T2.sep + 0.02, T2.sep + 0.35)); vL = spBarSet(SX.vLine, lineFrom, to, SPB.YB); }          // 退回时路收回地球；发射后再从地球一路铺出去
      SX.vLine.material.emissiveIntensity = 0.15 + 0.5 * spWin(T, T2.km25 - 0.2, T2.km25 + 0.3, T2.km25 + 1.6, T2.km25 + 2.4);
      const headA = (T < T2.back0 ? spRk(T, T2.draw1 - 0.3, T2.draw1) : T > T2.sep ? spRk(T, T2.sep, T2.sep + 0.4) : 0) * (1 - spRk(T, T2.z2a, T2.z2a + 0.8)) * (SX.probeG.visible ? 1 : 0);
      SX.headHalo.position.copy(pP); SX.headHalo.scale.setScalar(0.11 * spL(1, 0.8, e1)); SX.headHalo.material.opacity = headA * (0.3 + 0.6 * Math.max(spWin(T, T2.far - 0.1, T2.far + 0.3, T2.v1 + 0.6, T2.back0), spWin(T, T2.km25 - 0.3, T2.km25 + 0.3, T2.longway - 0.6, T2.longway)));
      // 火箭：退回 1977 年时从卡纳维拉尔角长出来；起飞，助推器先分离，整流罩掰开，半人马座末级再分离、落回去淡掉
      const rkA = spRk(T, T2.rk0, T2.rk1) * (1 - spRk(T, T2.sep + 0.1, T2.sep + 0.8));
      if (spSeen(SX.rocketG, rkA > 0.01 && T < T2.z1a, Math.max(0.001, rkA) * RKS)) {
        const fall = T > T2.sep ? 0.03 * Math.pow(spC((T - T2.sep) / 0.7), 2) : 0; SX.rocketG.position.copy(S0.clone().addScaledVector(nL, fly - fall)); SX.rocketG.quaternion.setFromUnitVectors(SPUP, nL);
        const srb = spRk(T, T2.srb, T2.srb + 0.5); SX.srbs.forEach((j, i) => { j.position.set((i ? 1 : -1) * (0.0092 + 0.02 * srb), -0.03 * srb, 0); j.rotation.z = (i ? -1 : 1) * 0.6 * srb; j.visible = srb < 0.98; });
        const op = T < T2.close1 ? 1 - spRk(T, T2.close0, T2.close1) : spRk(T, T2.shroud, T2.shroud + 0.35), gone = T > T2.shroud + 0.3; SX.shroud.forEach((h, i) => { h.rotation.z = (i ? -1 : 1) * (T < T2.close1 ? 0.9 : 1.3) * op; h.position.x = (i ? 1 : -1) * 0.01 * op; h.visible = !gone; });
        SX.flame.visible = T > T2.launch && T < T2.sep + 0.05; if (SX.flame.visible) { const f = 0.8 + 0.25 * Math.sin(T * 47) + 0.4 * spC((T - T2.launch) / 0.3); SX.flame.children.forEach((c) => { c.visible = !c.userData.side || srb < 0.5; }); SX.flame.scale.set(1, f, 1); }
      }
      // 年份：刻在黄铜条靠近它的那一头；By 2025 时从 1977 数到 2025
      const yA = spRk(T, T2.y1977 - 0.15, T2.y1977 + 0.2) * (1 - spRk(T, T2.lay0 - 0.4, T2.lay0));
      if (yA > 0.01 && vL > 0.015) { const yr = T < T2.z1a ? 1977 : Math.min(2025, 1977 + Math.floor(48 * spC((T - T2.z1a) / 3.4))); spInkDraw(SX.ink.year, String(yr), yr === 2025 ? '#8a1408' : '#3a2608'); spOnBar(SX.ink.year, lineFrom, SPC.VD, vL - 0.045, 0, SPB.YB + SPB.VT, yA * Math.max(0.55, Math.min(1, (vL - 0.02) / 0.08))); }
      // 金唱片：从它身上放大出来，打开、转、两张图；说完缩回去
      const rIn = spRk(T, T2.rec0, T2.rec1), rOut = spRk(T, T2.recB0, T2.recB1), rK = rIn * (1 - rOut);
      if (spSeen(SX.recBig, rK > 0.01 && T < T2.recB1, Math.max(0.001, spL(0.11, 1, rK)))) { const fromTH = TH.worldToLocal(SX.recSmall.getWorldPosition(new V3())); SX.recBig.position.copy(fromTH.lerp(SPC.RD, rK)).add(spV(0, Math.sin(Math.PI * rK) * 0.03, 0)); const op = spRk(T, T2.open, T2.open + 0.5) * (1 - rOut); SX.recHinge.position.set(-0.1 * op, 0, 0.003 - 0.008 * op); SX.recCovM.emissiveIntensity = 0.45 * spWin(T, T2.where - 0.1, T2.where + 0.3, T2.recB0 - 0.2, T2.recB0); SX.recDisc.rotation.z = -(T > T2.open ? (T - T2.open) * 2.2 : 0); }
      const pk = spRk(T, T2.pics, T2.pics + 0.5) * (1 - rOut);
      [[SX.picA, spV(0.206, 0.19, 0.19), T2.who], [SX.picB, spV(0.312, 0.165, 0.16), T2.where]].forEach(([g, at, tw], i) => { const q = spC(pk * 1.25 - i * 0.25), lift = spWin(T, tw - 0.1, tw + 0.3, T2.recB0 - 0.2, T2.recB0); if (!spSeen(g, q > 0.01 && T < T2.recB1, Math.max(0.001, spSS(q)) * (1 + 0.18 * lift))) return; g.position.copy(SPC.RD.clone().lerp(at, spSS(q))).addScaledVector(SPCAM, 0.02 * lift); });
      // 250 亿千米：刻在黄铜条上，跟着它一起缩短；缩到放不下时，改由尺外的引线标出第一格
      const kA = spRk(T, T2.km25 - 0.1, T2.km25 + 0.35) * (T > T2.z1a ? 1 : 0), onB = spRk(vL, 0.16, 0.24);
      if (kA * onB > 0.01) { spInkDraw(SX.ink.km25, 'over 25 billion km', '#3a2608'); spOnBar(SX.ink.km25, lineFrom, SPC.VD, vL * 0.4, 0, SPB.YB + SPB.VT, kA * onB * Math.min(1, (vL - 0.03) / 0.21)); }
      if (kA * (1 - onB) > 0.01 && m.L > 0.2) spMarkFirstCell(m, kA * (1 - onB));
      // 这一段（一根一样的黄铜条）放倒在通往比邻星的尺上，当金色的第一格；然后尺往远处伸、出了台子
      if (layK > 0.001) { const ang0 = Math.atan2(SPC.VD.z, SPC.VD.x), ang1 = Math.atan2(SPC.PD.z, SPC.PD.x), an = spL(ang0, ang1, layK), dir = spV(Math.cos(an), 0, Math.sin(an)); const origin = eg.clone().addScaledVector(spPerp(dir), -SPB.RW * 0.24 * layK); spBarSet(SX.gold, origin, spAlong(origin, m.gap, dir), SPB.YB + (SPB.RT + 0.0006) * layK); }
      // 比邻星：4.2 光年、约 40 万亿千米，刻在尺面上；一束光沿尺走过去
      const lyA = spRk(T, T2.ly - 0.1, T2.ly + 0.35), Lr = Math.min(m.dP, m.edge);
      if (lyA > 0.01) { spInkDraw(SX.ink.ly, '4.2 light years', '#f3e6c0'); spEngrave(SX.ink.ly, eg, 0.47 * Lr, m.yTop, lyA); }
      const k4 = spRk(T, T2.km40 - 0.1, T2.km40 + 0.35); if (k4 > 0.01) { spInkDraw(SX.ink.km40, 'about 40 trillion km', '#ffb08f'); spEngrave(SX.ink.km40, eg, 0.8 * Lr, m.yTop, k4); }
      const pq = spC((T - T2.pulse0) / (T2.pulse1 - T2.pulse0)), pa = T > T2.pulse0 && T < T2.pulse1 + 0.3 ? Math.min(1, pq * 6) * (1 - spC((T - T2.pulse1) / 0.3)) : 0;
      if (spSeen(SX.pulse, pa > 0.02, 1)) { SX.pulse.position.copy(spAlong(eg, spL(rE, m.dP, pq), SPC.PD, m.yTop + 0.006)); } SX.pulseHalo.position.copy(SX.pulse.position); SX.pulseHalo.material.opacity = 0.8 * pa;
    };
    // ── 第 3 段：放大回地月 → 缩小到火星 → 再缩小回比邻星
    const spHohmann = (sunG, sd, r1, r2, t) => { const a = (r1 + r2) / 2, e = (r2 - r1) / (r2 + r1), th = Math.PI * t, r = (a * (1 - e * e)) / (1 + e * Math.cos(th)), base = Math.atan2(-sd.z, -sd.x), ang = base - th; return spV(sunG.x + Math.cos(ang) * r, 0, sunG.z + Math.sin(ang) * r); };          // 从地球（近日点）绕到火星（远日点），从前面那一侧绕过去
    const spArcSet = (pts, wid) => { const pos = [], idx = []; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[Math.min(pts.length - 1, i + 1)], o = pts[Math.max(0, i - 1)], dx = q.x - o.x, dz = q.z - o.z, L = Math.hypot(dx, dz) || 1, nx = -dz / L * wid, nz = dx / L * wid; pos.push(p.x + nx, SPB.YB + 0.0013, p.z + nz, p.x - nx, SPB.YB + 0.0013, p.z - nz); } for (let i = 0; i < pts.length - 1; i++) { if (i % 3 === 2) continue; const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const g = SX.arc.geometry; g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeBoundingSphere(); };
    const spP3 = (T, dt) => {
      const zin = spSS(spC((T - T3.z0) / (T3.z1 - T3.z0))), zm = spSS(spC((T - T3.m0) / (T3.m1 - T3.m0))), zp = spSS(spC((T - T3.p0) / (T3.p1 - T3.p0)));
      const lk = SPC.LK.P + (SPC.LK.M - SPC.LK.P) * zin + (SPC.LK.MARS - SPC.LK.M) * zm + (SPC.LK.P - SPC.LK.MARS) * zp;
      const marsK = zm * (1 - zp), A = SPC.A.clone().lerp(spV(-0.22, 0, -0.06), marsK), sd = SPC.SUN2.clone().lerp(SPC.SUN3, spRk(T, T3.m0, T3.m1)).lerp(SPC.SUN2, spRk(T, T3.p0, T3.p1)).normalize();
      const ruleA = (1 - spRk(T, T3.z0, T3.z0 + 1.2)) + spRk(T, T3.p0 + 0.8, T3.p1);
      const m = spMap({ lk, A, sunDir: sd, rule: ruleA, spin: 0, marsBig: true, baseW: marsK * spRk(SPC.AU * Math.pow(10, lk), 0.36, 0.13), baseR: spL(spL(0.085, 0.11, zin), 0.215, marsK * spRk(SPC.AU * Math.pow(10, lk), 0.36, 0.13)) * (1 - zp) + 0.085 * zp, marsGlow: spWin(T, T3.mars - 0.1, T3.mars + 0.3, T3.mars + 0.8, T3.mars + 1.4), moonGlow: spWin(T, 11.2, 11.6, 12.0, 12.6), orbitA: 1 });          // 太阳近到放得下时，底座才挪到太阳那里、变大
      if (T < 1.0) { const origin = m.earthG.clone().addScaledVector(spPerp(SPC.PD), -SPB.RW * 0.24); spBarSet(SX.gold, origin, spAlong(origin, m.gap, SPC.PD), m.yTop + 0.0006); SX.gold.scale.z = Math.max(0.06, 1 - T); }
      for (const s of SX.stars) s.mt.emissiveIntensity = (0.4 + 0.9 * s.mt.userData.b) * (0.85 + 0.2 * Math.sin(SX.t * 2 + s.ph));
      if (T < 0.9 && m.L > 0.2) { const q = 1 - spRk(T, 0, 0.8), Lr = Math.min(m.dP, m.edge); spInkDraw(SX.ink.ly, '4.2 light years', '#f3e6c0'); spEngrave(SX.ink.ly, m.earthG, 0.47 * Lr, m.yTop, q); spInkDraw(SX.ink.km40, 'about 40 trillion km', '#ffb08f'); spEngrave(SX.ink.km40, m.earthG, 0.8 * Lr, m.yTop, q); spMarkFirstCell(m, q); }          // 第 2 段刻在尺面上的字慢慢淡掉
      // 阿波罗飞船：从地球飞向月球，绕到月球背面（离地球最远的地方），再从另一边出来
      const eg = m.earthG, moonG = spAlong(eg, 384400 * m.k, SPC.MD), apA = spRk(T, T3.crew - 0.1, T3.crew + 0.5) * (1 - spRk(T, T3.m0, T3.m0 + 0.4));
      if (spSeen(SX.apolloG, apA > 0.01, apA * 1.2)) {
        let p, dirV;
        if (T < T3.fly0) { p = spAlong(eg, m.rE + 0.02, SPC.MD, 0.065); dirV = SPC.MD; }
        else if (T < T3.fly1) { const q = spSS(spC((T - T3.fly0) / (T3.fly1 - T3.fly0))); p = spAlong(eg, spL(m.rE + 0.02, 384400 * m.k - 0.05, q), SPC.MD, 0.065); dirV = SPC.MD; }
        else { const q = spC((T - T3.fly1) / (T3.out + 0.5 - T3.fly1)), a0 = Math.atan2(-SPC.MD.z, -SPC.MD.x), ang = a0 + Math.PI * 1.15 * q, r = 0.05 + 0.012 * Math.sin(Math.PI * q); p = spV(moonG.x + Math.cos(ang) * r, 0.065, moonG.z + Math.sin(ang) * r); dirV = SPC.MD.clone().lerp(spV(-Math.sin(ang), 0, Math.cos(ang)), spRk(q, 0, 0.2)).normalize(); }
        SX.apolloG.position.copy(p); SX.apolloG.quaternion.setFromUnitVectors(SPUP, dirV);
      }
      const mlA = spRk(T, T3.line0, T3.km) * (1 - spRk(T, T3.m0, T3.m0 + 0.6)); if (mlA > 0.01) { const dm = 384400 * m.k; spBarSet(SX.moonLine, spAlong(eg, m.rE * 0.6, SPC.MD), spAlong(eg, spL(m.rE * 0.6 + 0.001, dm - 0.03, mlA), SPC.MD), SPB.YB); spInkDraw(SX.ink.km400, 'about 400,000 km', '#f3e6c0'); spOnBar(SX.ink.km400, eg, SPC.MD, (m.rE + dm - 0.03) * 0.5, 0, SPB.YB + 0.006, spRk(T, T3.km - 0.1, T3.km + 0.3) * (1 - spRk(T, T3.m0, T3.m0 + 0.6))); }          // 地月之间一根深色的尺，40 万千米刻在尺面上
      // 去火星：书页上一道转移轨道（虚线），每个月一个点；飞船沿着它走六到九个月
      const sunG = m.sunG, r1 = Math.hypot(eg.x - sunG.x, eg.z - sunG.z), r2 = 1.52 * m.dES, arcA = marsK * spRk(T, T3.go0 - 0.6, T3.go0) * (1 - spRk(T, T3.p0, T3.p0 + 0.8));
      const goQ = spC((T - T3.go0) / (T3.go1 - T3.go0));
      if (arcA > 0.01 && r2 > 0.05) { const pts = []; for (let i = 0; i <= 60; i++) pts.push(spHohmann(sunG, sd, r1, r2, i / 60)); spArcSet(pts, 0.0016 * arcA); SX.arc.visible = true; SX.notches.forEach((n, i) => { const t = (i + 1) / 9, p = spHohmann(sunG, sd, r1, r2, t); n.position.set(p.x, SPB.YB + 0.0016, p.z); n.visible = goQ >= t - 0.01; n.material.color.setHex(i >= 5 ? 0xff7a5a : 0xeedba0); }); }
      const shipA = spRk(T, T3.go0 - 0.5, T3.go0) * (1 - spRk(T, T3.p0, T3.p0 + 0.4)) + spRk(T, T3.ship0 - 0.4, T3.ship0) * (T > T3.p1 ? 1 : 0);
      if (spSeen(SX.mshipG, shipA > 0.01 && (T < T3.p0 + 0.4 || T > T3.ship0 - 0.4), 0.9 * Math.min(1, shipA))) {
        if (T < T3.p0 + 0.5) {
          // 星体是放大的标记。船从地球旁出发、停在火星旁，轨道仍连到两颗行星的真实位置。
          const t = spL(0.14, 0.87, goQ);
          const p = spHohmann(sunG, sd, r1, r2, t), ahead = spHohmann(sunG, sd, r1, r2, t + 0.01);
          SX.mshipG.position.set(p.x, SPB.YB + 0.035, p.z);
          SX.mshipG.rotation.set(0, -Math.atan2(ahead.z - p.z, ahead.x - p.x), 0);
        }
        else { const q = spRk(T, T3.ship0, T3.years + 0.65); SX.mshipG.position.copy(spAlong(eg, m.rE + 0.03 + 0.11 * q, SPC.PD, m.yTop + 0.035)); SX.mshipG.rotation.set(0, -Math.atan2(SPC.PD.z, SPC.PD.x), 0); }
      }
      if (marsK > 0.5) { const mo = spRk(T, T3.months - 0.1, T3.months + 0.3) * (1 - spRk(T, T3.p0, T3.p0 + 0.6)); if (mo > 0.01) { spInkDraw(SX.ink.months, 'six to nine months', '#ffb08f'); spInkAt(SX.ink.months, sunG.clone().add(spV(0.0, 0, 0.178)), 0, mo, SPB.YB + 0.002); } }          // 六到九个月刻在底座盘面上，转移轨道里面
      // 剖开的飞船：食物和水一天天少下去；健康、安全
      const cK = spRk(T, T3.cut0, T3.cut1) * (1 - spRk(T, T3.cutB0, T3.cutB1));
      if (spSeen(SX.cut, cK > 0.01, Math.max(0.001, spL(0.12, 1, cK)))) {
        const from = SX.mshipG.position.clone(), at = spV(0.255, 0.1, 0.05); SX.cut.position.copy(from.lerp(at, cK)); SX.cut.rotation.set(SPTILT * 0.5, 0, 0);
        const eat = spC((T - T3.eat0) / (T3.eat1 - T3.eat0)); SX.food.forEach((f, i) => { f.visible = i >= Math.floor(eat * SX.food.length * 0.8) ; }); const lvl = spL(0.078, 0.02, eat); SX.water.scale.y = lvl; SX.water.position.y = -0.05 + lvl / 2;
        SX.healthM.emissiveIntensity = 0.3 + 0.9 * spWin(T, T3.health - 0.1, T3.health + 0.3, T3.cutB0 - 0.2, T3.cutB0); const blink = T > T3.safety - 0.05 ? 0.5 + 0.5 * Math.sin((T - T3.safety) * 14) : 0; SX.lampM.emissiveIntensity = 1.6 * blink; SX.lampHalo.material.opacity = 0.7 * blink;
        for (const [F, yaw, pose] of [[SX.ast1, 0.5, { reach: spWin(T, T3.eat0, T3.eat0 + 0.4, T3.eat1, T3.eat1 + 0.4) }], [SX.ast2, -0.4, { hold: spWin(T, 21.0, 21.4, 22.4, 22.8) }]]) { F.root.visible = true; F.root.rotation.y = yaw; F.baseY = -0.0505; poseSet(F, pose); poseTick(F, SX.t, SX.ff ? 1 : dt); spFace(F, T > T3.health - 0.2 ? 'sad' : 'focus'); }
      }
      // 去另一颗星：飞船沿尺爬，年份飞快地跳
      const yA = spRk(T, T3.ship0, T3.ship0 + 0.3); if (yA > 0.01) { const yv = Math.floor(Math.pow(spC((T - T3.ship0) / (T3.years - T3.ship0)), 2.2) * 240000 / 1000) * 1000, s = T > T3.years ? 'hundreds of thousands of years' : `${yv.toLocaleString('en-US')} years`; spInkDraw(SX.ink.years3, s, T > T3.years ? '#ffb08f' : '#f3e6c0'); spOnBar(SX.ink.years3, m.earthG, SPC.PD, 0.36, SPB.RW * 0.2, m.yTop, yA); }          // 年份刻在尺面上
    };
    // ── 第 4 段：太阳系仪退到后面；科学家、冬眠、快飞船、三样成就、最后亮到比邻星
    const spP4 = (T, dt) => {
      const bk = spRk(T, T4.back0, T4.back1), A = SPC.A.clone().lerp(SPC.A4, bk), reach = spC((T - T4.reach0) / (T4.reach1 - T4.reach0));
      const m = spMap({ lk: SPC.LK.P, A, sunDir: SPC.SUN2, rule: 1, baseR: 0.085, proxFlash: spRk(T, T4.reach1 - 0.4, T4.reach1) });
      for (const s of SX.stars) s.mt.emissiveIntensity = (0.4 + 0.9 * s.mt.userData.b) * (0.85 + 0.2 * Math.sin(SX.t * 2 + s.ph));
      if (T < 0.9) { spInkDraw(SX.ink.years3, 'hundreds of thousands of years', '#ffb08f'); spOnBar(SX.ink.years3, m.earthG, SPC.PD, 0.36, SPB.RW * 0.2, m.yTop, 1 - spRk(T, 0, 0.8)); }          // 第 3 段印的年份慢慢淡掉
      if (T < 1.2) { const q = 1 - spRk(T, 0, 0.8); if (spSeen(SX.mshipG, q > 0.01, 0.9 * q)) SX.mshipG.position.copy(spAlong(m.earthG, m.rE + 0.14, SPC.PD, m.yTop + 0.035)); }          // 第 3 段爬在尺上的飞船淡掉
      if (reach > 0) { spBarSet(SX.glowRule, spAlong(m.earthG, m.rE * 0.6, SPC.PD), spAlong(m.earthG, spL(m.rE * 0.6 + 0.001, m.dP, spSS(reach)), SPC.PD), m.yTop + 0.0008); }          // 最后那把尺从地球亮到比邻星
      SX.prox.scale.multiplyScalar(1 + 0.4 * spRk(T, T4.reach1 - 0.4, T4.reach1));
      // 科学家：先站在左前方看远处的星；后来围着图纸一起搭飞船
      const sciK = spRk(T, T4.sci, T4.sci + 1.0), coop = spRk(T, T4.coop0, T4.coop0 + 1.2), build = spWin(T, T4.coop0 + 0.8, T4.coop0 + 1.3, T4.dev1, T4.dev1 + 0.5), BPC = spV(-0.12, 0, 0.0);
      const FY = 0.014, home = [spV(-0.33, FY, -0.03), spV(-0.25, FY, 0.02), spV(-0.35, FY, 0.031)], around = [spV(-0.26, FY, -0.035), spV(-0.085, FY, -0.043), spV(-0.225, FY, 0.068)];
      if (spSeen(SX.floor4, sciK > 0.01, 1)) { SX.floor4.position.set(-0.21, 0, 0.01); SX.floor4.scale.set(1, Math.max(0.001, sciK), 1); }          // 科学家们站的工作台面
      SX.sci.forEach((F, i) => { const q = spC(sciK * 1.3 - i * 0.15), p = home[i].clone().lerp(around[i], coop), lookP = m.pp.clone().lerp(BPC, coop); const yaw = Math.atan2(lookP.x - p.x, lookP.z - p.z); F.pointT = m.pp.clone().setY(0.05); spPose(F, p, yaw, { think: i === 1 ? spWin(T, T4.believe, T4.believe + 0.4, T4.dream, T4.dream + 0.4) : 0, point: i === 0 ? spWin(T, T4.dream - 0.2, T4.dream + 0.3, T4.pod0, T4.pod0 + 0.4) : 0, walk: coop > 0.02 && coop < 0.98 ? 1 : 0, crouch: i === 2 ? build : 0, hammer: i === 0 ? build : 0, reach: i === 1 ? build : 0 }, dt, q, q > 0.01); spFace(F, build > 0.2 ? 'focus' : 'smile'); });
      // 冬眠舱、熊（一个想法：让宇航员像一些动物在冬天那样睡）
      const podK = spRk(T, T4.pod0, T4.pod1) * (1 - spRk(T, T4.out0, T4.out1)), bearK = spRk(T, T4.bear0, T4.bear1) * (1 - spRk(T, T4.out0 + 0.15, T4.out1 + 0.15));
      if (spSeen(SX.podG, podK > 0.01, 1)) { SX.podG.position.set(0.091, 0, 0.027); SX.podG.scale.set(1.12, Math.max(0.001, podK) * 1.12, 1.12); SX.podG.rotation.y = 0.15; const sl = spRk(T, T4.sleep, T4.sleep + 0.8); SX.lid.rotation.x = -1.1 * (1 - sl); SX.lidM.opacity = 0.10 + 0.07 * sl; SX.lidM.emissiveIntensity = 0.08; SX.podGlow.material.opacity = 0.5 * sl; SX.sleeper.root.visible = true; poseSet(SX.sleeper, {}); poseTick(SX.sleeper, SX.t, SX.ff ? 1 : dt); SX.sleeper.root.position.set(0.042, 0.034, 0); setFace(SX.sleeper, 'blink'); }
      if (spSeen(SX.snowG, bearK > 0.01, 1)) { SX.snowG.position.set(0.31, 0, -0.006); SX.snowG.scale.set(1.2, Math.max(0.001, bearK) * 1.2, 1.2); SX.bear.rotation.y = -0.5; const fall = spRk(T, T4.bear1, T4.bear1 + 0.4); SX.flakes.forEach((f) => { const y = 0.12 * (1 - ((SX.t * 0.25 + f.ph) % 1)); f.f.visible = fall > 0.05; f.f.position.set(f.x, y, f.z); }); }
      // 快得多的飞船：先是图纸（现在还做不到），各国科学家一起把它一块块搭出来（will be developed）
      const exhibit = 1 - spRk(T, T4.photo - 0.85, T4.photo + 0.15);
      const bpK = spRk(T, T4.plan0, T4.plan1) * exhibit; if (spSeen(SX.bp, bpK > 0.01, 1)) { SX.bp.position.set(BPC.x, 0.0135, BPC.z); SX.bp.scale.set(Math.max(0.001, bpK), 1, 1); SX.bp.rotation.y = 0.1; }
      const devQ = spC((T - T4.dev0) / (T4.dev1 - T4.dev0)); if (spSeen(SX.fastG, devQ > 0.001, 1.6 * exhibit)) { SX.fastG.position.set(BPC.x, 0.052, BPC.z); SX.fastG.rotation.set(0, 0.1, 0); SX.fastParts.forEach((p, i) => { const q = spC(devQ * SX.fastParts.length - i), s = spSS(q); p.visible = q > 0.01; p.position.y = 0.04 * (1 - s); p.scale.setScalar(Math.max(0.001, s)); }); for (const mt of SX.fastMats) { mt.emissive.setHex(0xffe0a0); mt.emissiveIntensity = 0.25 * spWin(T, T4.dev1 - 0.2, T4.dev1 + 0.2, T4.dev1 + 1.0, T4.dev1 + 1.8); } }
      // 三样已经做到的事：星系照片、月球上的脚印、火星上的车（做到了，到现在还在：亮起来以后一直留着）
      const ph = spRk(T, T4.photo - 0.1, T4.photo + 0.5), mo = spRk(T, T4.foot - 0.3, T4.foot + 0.3), ma = spRk(T, T4.rover0 - 0.3, T4.rover0 + 0.3);
      if (spSeen(SX.photoX, ph > 0.01, 1)) { SX.photoX.position.set(0.1, 0, -0.02); SX.photoX.scale.set(1, Math.max(0.001, ph), 1); SX.photoX.rotation.y = -0.1; SX.photoFace.emissiveIntensity = 0.3 * ph; }
      if (spSeen(SX.moonX, mo > 0.01, 1)) { SX.moonX.position.set(0.22, 0, 0.02); SX.moonX.scale.set(1, Math.max(0.001, mo), 1); SX.foot.forEach((f, i) => { const stamp = spRk(T, T4.foot + i * 0.18, T4.foot + i * 0.18 + 0.16); spSeen(f, stamp > 0, stamp); }); }
      if (spSeen(SX.marsX, ma > 0.01, 1)) { SX.marsX.position.set(0.34, 0, -0.01); SX.marsX.scale.set(1, Math.max(0.001, ma), 1); const rq = spSS(spC((T - T4.rover0) / (T4.rover1 - T4.rover0))); SX.rover.scale.setScalar(1.35); SX.rover.rotation.z = spL(0.9, 0, rq); SX.rover.position.set(Math.sin(0.9 * (1 - rq)) * -0.044, SPB.YB + 0.044 + Math.cos(0.9 * (1 - rq)) * 0.042, 0); }
    };
    // ── 节拍挂在词上
    const PX = {
      p1: {
        anchors: { bal: () => spV(0.21, 0.285, 0.10), folk: (t) => (/light|gods|worlds/.test(t || '') ? SPORC.clone().add(spV(0, 0.15, 0)) : /farther|truth/.test(t || '') ? SPSTAR.clone().add(spV(-0.145, 0.13, 0)) : spV(0.0, 0.34, -0.1)), chopin: () => spV(0, 0.3, 0) },
        beats: [
          { at: 0, run: () => { spPlace(); look('bal', () => spV(0.22, 0.08, 0.12)); } },          // 古人看星星
          { at: 24, run: () => { look('folk', () => SPORC.clone()); } },          // 猎户座
          { at: 37, run: () => { look('bal', () => spV(0.3, 0.06, 0.11)); } },          // 望远镜
          { at: 42, run: () => { look('folk', () => SPSTAR.clone()); } },          // 一颗星放大成火球
          { at: 58, run: () => { look('bal', () => SPC.A.clone()); } },          // 远得想不到
          { at: 67, run: () => { look('bal', () => SPC.A.clone().setY(0.07)); } },          // 地球
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
      p2: {
        anchors: {
          chopin: (text) => (text === 'was launched' ? spV(0.105, 0.37, -0.04) : SX.probeG.visible ? SX.probeG.position.clone().add(spV(0.02, 0.13, 0)) : SX.rocketG.visible ? SX.rocketG.position.clone().add(spV(0.06, 0.12, 0)) : SPC.A.clone().add(spV(0.08, 0.16, 0))),
          bal: (text) => (text === 'who we are' ? spV(0.21, 0.31, 0.15) : SPC.RD.clone().add(spV(0.04, 0.15, 0))),
          folk: () => spV(0.22, 0.12, 0.0),
        },
        beats: [
          { at: 0, run: () => { spPlace(); look('chopin', () => spAlong(SPC.A, SPC.LV, SPC.VD, SPC.HP)); } },          // 旅行者 1 号在线的最前头
          { at: 12, run: () => { look('chopin', () => SPC.A.clone().add(spV(0.06, 0.1, 0))); } },          // This spacecraft：退回 1977 年
          { at: 15, run: () => { spSnd('launch'); } },
          { at: 27, run: () => { look('bal', () => SPC.RD.clone()); } },          // 金唱片放大出来
          { at: 31, run: () => { spSnd('record'); } },
          { at: 50, run: () => { look('chopin', () => spAlong(SPC.A, SPC.LV, SPC.VD, 0.06)); } },          // By 2025：一边飞一边缩小
          { at: 62, run: () => { look('folk', () => SPC.A.clone()); } },
          { at: 72, run: () => { look('folk', () => spAlong(SPC.A, SPC.LP, SPC.PD)); } },          // 比邻星进来
        ],
        tableau: [() => { RIM.chopin.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }],
      },
      p3: {
        anchors: {
          chopin: () => (SX.apolloG.visible ? SX.apolloG.position.clone().add(spV(0.09, 0.15, 0)) : SX.mshipG.visible ? SX.mshipG.position.clone().add(spV(0, 0.07, 0)) : spV(0, 0.25, 0)),
          bal: () => (SX.cut.visible ? spV(0.255, 0.27, 0.05) : spV(0, 0.25, 0)),
          folk: (t) => (/400|kilometres/.test(t || '') ? SX.moon.position.clone().add(spV(-0.1, 0.08, 0)) : /months/.test(t || '') ? spV(0.0, 0.12, 0.06) : spV(0.12, 0.22, 0.08)),
        },
        beats: [
          { at: 0, run: () => { spPlace(); look('bal', () => SPC.A.clone()); } },          // 放大回地球和月球
          { at: 10, run: () => { look('chopin', () => SPC.A.clone().add(spV(0.12, 0.05, -0.06))); } },          // 载人飞船
          { at: 28, run: () => { look('chopin', () => SX.moon.position.clone()); } },          // 月球背面
          { at: 35, run: () => { look('folk', () => spV(-0.05, 0.02, -0.08)); } },          // 缩小到火星
          { at: 56, run: () => { look('bal', () => spV(0.255, 0.1, 0.05)); } },          // 剖开的飞船
          { at: 74, run: () => { look('folk', () => spAlong(SPC.A, SPC.LP, SPC.PD)); } },          // 再缩小回比邻星
          { at: 84, run: () => { look('chopin', () => spAlong(SPC.A, 0.12, SPC.PD)); } },
        ],
        tableau: [() => { RIM.chopin.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => {}, () => { RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }],
      },
      p4: {
        anchors: {
          bal: (t) => (/sleep|journey|astronauts/.test(t || '') ? spV(0.07, 0.13, 0.0) : /Humans|galaxies|moon|rovers|Mars/.test(t || '') ? spV(0.22, 0.16, 0.0) : spV(-0.18, 0.265, 0.0)),
          chopin: () => spV(-0.12, 0.16, 0.0),
          folk: () => spAlong(SPC.A4, SPC.LP * 0.7, SPC.PD, 0.1),
        },
        beats: [
          { at: 0, run: () => { spPlace(); look('bal', () => spV(-0.3, 0.06, 0.0)); } },          // 科学家们
          { at: 13, run: () => { look('bal', () => spV(0.07, 0.04, 0.0)); } },          // 冬眠舱
          { at: 24, run: () => { look('bal', () => spV(0.28, 0.03, 0.0)); } },          // 熊
          { at: 30, run: () => { look('chopin', () => spV(-0.12, 0.03, 0.0)); } },          // 快飞船的图纸
          { at: 62, run: () => { look('bal', () => spV(0.22, 0.05, 0.0)); } },          // 三样成就
          { at: 79, run: () => { look('folk', () => spAlong(SPC.A4, SPC.LP, SPC.PD)); } },          // 亮到比邻星
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }],
      },
    };
    // routes 也供点词用；连续朗读时，只在每个短语的起点演一次。
    for (const [para, staging] of Object.entries(PX)) {
      for (const [ref, words] of Object.entries(PARA_DATA[para].routes)) {
        for (const [key, phrase] of Object.entries(words)) {
          const at = Number(key);
          if (words[at - 1] === phrase) continue;
          staging.beats.push({ at, run: () => { if (!FF && S.L.words) auto2(ref, phrase); } });
        }
      }
      staging.beats.sort((a, b) => a.at - b.at);
    }
    const sxUpdate = (t, dt, dtR) => {
      SX.t = tNow(); SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, spSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      if (SX.on && SX.on === CUR) { const T = tNow(); spHideAll(); if (CUR === 'p1') spP1(T, dt); else if (CUR === 'p2') spP2(T, dt); else if (CUR === 'p3') spP3(T, dt); else spP4(T, dt); }
      for (const s of SX.stars) { const tw = 1 + 0.25 * Math.sin(t * (1.3 + (s.ph % 1)) + s.ph); s.m.scale.setScalar(s.s0 * tw); }
    };
    const auto2 = (ref, text) => {
      for (const g of GW) if (!g.tap) g.out = true;
      PH.phrase(ref, text, 'auto');
      const label = GW[GW.length - 1].s;
      label.scale.multiplyScalar(Math.min(1, 0.48 / label.scale.x));
    };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_VIZ = (name) => { SX.vz = name; };
    const LESSON_ENTS = () => ({          // 画面里能点、能亮的东西
      earth: [SX.earth], sun: [SX.sun], moon: [SX.moon], mars: [SX.mars], prox: [SX.prox], stars: SX.stars.map((s) => s.m), people: SX.ancient.map((F) => F.root),
      points: [...SX.oriStars], orion: [SX.ori], tel: [SX.tel], bigStar: [SX.bigStar],
      probe: [SX.probe], line: [SX.vLine], launch: [SX.probe, SX.rocket], year: [SX.ink.year], record: [SX.recBig, SX.recSmall], pics: [SX.picA, SX.picB], picA: [SX.picA], picB: [SX.picB], onboard: [SX.probe, SX.recSmall],
      km25: [SX.ink.km25, SX.ink.km25b, SX.vLine], gold: [SX.gold], rule: [SX.rule], ly: [SX.ink.ly], km40: [SX.ink.km40],
      apollo: [SX.apollo], km400: [SX.ink.km400, SX.moonLine], trip: [SX.mship], months: [SX.ink.months], astro: [SX.ast1.root, SX.ast2.root], food: SX.food, water: [SX.water, SX.tank], health: [SX.health], safety: [SX.lamp], mship: [SX.mship], years3: [SX.ink.years3],
      sci: SX.sci.map((F) => F.root), pod: [SX.pod], sleeper: [SX.sleeper.root], bear: [SX.bear], winter: [SX.snow], bp: [SX.bp], fast: [SX.fast], photo: [SX.photoX], foot: [...SX.foot], moonX: [SX.moonX], rover: [SX.rover], marsX: [SX.marsX], glowRule: [SX.glowRule],
    });
