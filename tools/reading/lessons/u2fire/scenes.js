    // ── A Cooking Accident（八下 Unit 2 Section B 1b）：一个巧思——剖开的两居室。左边厨房，右边客厅，中间一道门；整课同一个取景，屋子一直在台上。
    //   James 去客厅以后，锅里的油还在热、在冒烟，台上一直看得见：读者比两个人先看到危险；烟从厨房顶上飘过隔墙，Allen 停下、抬头。
    //   火是全篇唯一的强调色（橙）：只在锅里的火苗、跳到衬衫上的那一朵；扑灭以后颜色退回去。蓝色的是燃气灶的小火，红色的是灭火器（颜色本身带意思）。
    //   1 屋子从书页上长出来，窗外是城市；James 在厨房岛台边看菜谱，Allen 在客厅晾衣服（他们自己学着做事）
    //   2 James 倒油、开火，走到砧板前处理鸡肉，锅里的油在一边热（while：两件事同时在台上）；前门开了，Allen 唱着歌进来
    //   3 Allen 在隔门口高兴地喊 We won!；他往客厅走，James 跟在后面（followed）；两人说球赛，电视关着；烟漫过隔墙，Allen 停下抬头
    //   4 两人冲回厨房，锅着火了，火苗往上蹿；James 从岛台左头伸手关火，离锅太近，一朵火苗跳上衬衫（so … that）；他扑倒、打滚把火压灭（by rolling），锅还在烧
    //   5 James 坐起来喊拿水；Allen 的手伸到水龙头上猛地停住，看着锅（他想到水会让油火更糟——只是想到，不演泼水）；手离开水龙头，去拿灭火器（instead），几秒钟把火喷灭
    //   6 Allen 问他没事吧；James 站起来，衬衫只烧糊一块，手臂发红；他在水龙头下冲凉水，说出去吃；Allen 应下；James 看着砧板上的鸡，难过地说“除了炸鸡都行”
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.42;
    const LESSON_ACCENT = 0xff7a1e;
    const SX = { pops: new Set(), movers: [], all: [] };
    const cfV = (x, y, z) => new V3(x, y, z);
    const cfL = (a, b, k) => a + (b - a) * k;
    const cfRand = (s) => { let x = s * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
    const cfOff = (o) => { o.traverse((m) => { m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; }); return o; };
    const cfMx = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(cfV(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), cfV(sx, sy, sz));
    // ── 尺寸（TH 单位）：人高 0.16；地板面 FL；墙高 WH；后墙内面 BZ；中间隔墙 XM；岛台 IX0…IX1 × IZ0…IZ1，台面 ITOP
    const FL = 0.016, WH = 0.28, WT = 0.012, BZ = -0.19, FZE = 0.18, XL = -0.355, XR = 0.335, XM = -0.02;
    const IX0 = -0.285, IX1 = -0.08, IZ0 = -0.055, IZ1 = 0.015, ITOP = FL + 0.086;
    const HOB = cfV(-0.245, ITOP, -0.02), KNOB = cfV(-0.277, ITOP + 0.004, -0.043), BOOKX = -0.2, BOARD = cfV(-0.172, ITOP, -0.02), SINKX = -0.11;
    const SPOUT = cfV(SINKX, ITOP + 0.035, -0.030), EXT0 = cfV(-0.046, FL, 0.138), DOOR = { x0: 0.22, x1: 0.3, h: 0.17 };
    const PH_ = 0.16, STAND_Y = FL - 0.0195 * PH_;          // 人的身高
    // ── 静止的布景按材质合并成一块画（保留贴图坐标）
    const cfMerge = (parts) => {
      const gs = parts.map(([g, m]) => { const q = g.index ? g.toNonIndexed() : g.clone(); if (m) q.applyMatrix4(m); if (!q.attributes.normal) q.computeVertexNormals(); return q; });
      const boxes = gs.map((q) => { q.computeBoundingBox(); const b = q.boundingBox; return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z]; });          // 每一块自己的包围盒：合成一块以后，整体的包围盒罩住大半间屋子，穿模检查要按块算
      const uv = gs.every((q) => q.attributes.uv); let n = 0; for (const q of gs) n += q.attributes.position.count;
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uvs = uv ? new Float32Array(n * 2) : null; let o = 0;
      for (const q of gs) { pos.set(q.attributes.position.array, o * 3); nor.set(q.attributes.normal.array, o * 3); if (uv) uvs.set(q.attributes.uv.array, o * 2); o += q.attributes.position.count; q.dispose(); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); if (uv) g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2)); g.userData.partBoxes = boxes; return g;
    };
    const cfBatch = () => { const B = new Map(); return { add(mat, geo, mx) { if (!B.has(mat)) B.set(mat, []); B.get(mat).push([geo, mx]); }, into(g, shadow = true) { for (const [mat, parts] of B) { const m = new THREE.Mesh(cfMerge(parts), mat); m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; g.add(m); } } }; };
    const BOX = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 18), SPH = new THREE.SphereGeometry(1, 16, 12);
    const boxAt = (b, mat, x0, x1, y0, y1, z0, z1) => b.add(mat, BOX, cfMx((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, x1 - x0, y1 - y0, z1 - z0));
    const cfInk = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    // ── 贴图
    const cfTileTex = () => canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#d9dcdc'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? 'rgba(120,128,132,0.13)' : 'rgba(255,255,255,0.08)'; x.fillRect(i * 32, j * 32, 32, 32); } x.strokeStyle = 'rgba(110,116,120,0.35)'; x.lineWidth = 2; for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h); x.stroke(); } for (let j = 0; j <= 8; j++) { x.beginPath(); x.moveTo(0, j * 32); x.lineTo(w, j * 32); x.stroke(); } });          // 厨房地砖
    const cfWoodTex = () => canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#b7a690'; x.fillRect(0, 0, w, h); const r = cfRand(5); for (let j = 0; j < 12; j++) { const y = j * (h / 12); x.fillStyle = `rgba(${r() < 0.5 ? '90,70,50' : '255,245,230'},${0.06 + r() * 0.08})`; x.fillRect(0, y, w, h / 12); x.fillStyle = 'rgba(80,62,44,0.35)'; x.fillRect(0, y, w, 1.5); for (let k = 0; k < 3; k++) { const xx = r() * w; x.fillRect(xx, y, 1.5, h / 12); } } });          // 客厅木地板
    const cfCityTex = () => canvasTex(128, 256, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(130,144,158,0.28)'; for (let j = 0; j < 22; j++) for (let i = 0; i < 6; i++) x.fillRect(10 + i * 19, 10 + j * 11, 10, 6); });          // 远处楼房的窗格
    const cfRecipeTex = () => canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#f4efe2'; x.fillRect(0, 0, w, h); x.fillStyle = '#d9cfb8'; x.fillRect(w / 2 - 2, 0, 4, h); x.fillStyle = '#c9a064'; x.beginPath(); x.ellipse(w * 0.27, h * 0.38, 38, 26, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(60,50,40,0.55)'; for (let i = 0; i < 4; i++) x.fillRect(22, h * 0.68 + i * 10, 90, 3); for (let i = 0; i < 11; i++) x.fillRect(w / 2 + 14, 18 + i * 12, 100 - (i % 3) * 18, 3); });          // 菜谱：左页一盘炸鸡，右页做法
    // ── 屋子：地板、墙、窗、门洞；厨房（岛台、灶、砧板、水槽、后面的柜子和冰箱）；客厅（电视、沙发、地毯、晾衣架）
    const cfWall = (x, z0, z1, hole) => {          // 侧墙和隔墙：后高前低的斜剖面（剖开的屋子），hole = [z0, z1, y1] 门洞
      const s = new THREE.Shape(); s.moveTo(z0, 0); s.lineTo(z1, 0); s.lineTo(z1, 0.085); s.lineTo(z0, WH - FL); s.lineTo(z0, 0);
      if (hole) { const p = new THREE.Path(); p.moveTo(hole[0], 0.0005); p.lineTo(hole[1], 0.0005); p.lineTo(hole[1], hole[2]); p.lineTo(hole[0], hole[2]); p.lineTo(hole[0], 0.0005); s.holes.push(p); }
      const g = new THREE.ExtrudeGeometry(s, { depth: WT, bevelEnabled: false }); g.translate(0, 0, -WT / 2); g.rotateY(-Math.PI / 2); g.translate(x, FL, 0); return g;
    };
    const cfApt = () => {
      const g = new THREE.Group(), B = cfBatch();
      const wallM = envM(0xdfe5e7, 0.95), wallM2 = envM(0xe9e3d8, 0.95), trimM = envM(0xc9c4ba, 0.9), slabM = envM(0xbfb8ab, 0.95), hallM = envM(0x8f9399, 0.95);
      // 地板：厨房地砖、客厅木地板，各一块（点 kitchen / living room / floor 时亮）
      boxAt(B, slabM, XL, XR, 0, FL - 0.002, BZ - WT, FZE);
      const tile = cfTileTex(); tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(1.6, 1.4);
      SX.kFloor = new THREE.Mesh(new THREE.BoxGeometry(XM - XL, 0.002, FZE - BZ), envM(0xffffff, 0.8, { map: tile })); SX.kFloor.position.set((XL + XM) / 2, FL - 0.001, (BZ + FZE) / 2); SX.kFloor.receiveShadow = true; SX.kFloor.raycast = () => {}; SX.kFloor.userData.noFrame = true; g.add(SX.kFloor);
      const wood = cfWoodTex(); wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(1.4, 1.2);
      SX.lFloor = new THREE.Mesh(new THREE.BoxGeometry(XR - XM, 0.002, FZE - BZ), envM(0xffffff, 0.85, { map: wood })); SX.lFloor.position.set((XM + XR) / 2, FL - 0.001, (BZ + FZE) / 2); SX.lFloor.receiveShadow = true; SX.lFloor.raycast = () => {}; SX.lFloor.userData.noFrame = true; g.add(SX.lFloor);
      // 后墙：开厨房窗、客厅窗、前门三个洞
      const bz0 = BZ - WT, bz1 = BZ, W1 = [-0.31, -0.19, FL + 0.13, FL + 0.215], W2 = [0.02, 0.18, FL + 0.15, FL + 0.232];
      boxAt(B, wallM, XL, W1[0], FL, WH, bz0, bz1); boxAt(B, wallM, W1[0], W1[1], FL, W1[2], bz0, bz1); boxAt(B, wallM, W1[0], W1[1], W1[3], WH, bz0, bz1);
      boxAt(B, wallM, W1[1], W2[0], FL, WH, bz0, bz1); boxAt(B, wallM, W2[0], W2[1], FL, W2[2], bz0, bz1); boxAt(B, wallM, W2[0], W2[1], W2[3], WH, bz0, bz1);
      boxAt(B, wallM, W2[1], DOOR.x0, FL, WH, bz0, bz1); boxAt(B, wallM, DOOR.x0, DOOR.x1, FL + DOOR.h, WH, bz0, bz1); boxAt(B, wallM, DOOR.x1, XR, FL, WH, bz0, bz1);
      for (const [a, b2, y0, y1] of [W1, W2]) { boxAt(B, trimM, a - 0.004, b2 + 0.004, y0 - 0.006, y0, bz0 - 0.002, bz1 + 0.008); boxAt(B, trimM, a, b2, (y0 + y1) / 2 - 0.0015, (y0 + y1) / 2 + 0.0015, bz0 + 0.004, bz0 + 0.007); boxAt(B, trimM, (a + b2) / 2 - 0.0015, (a + b2) / 2 + 0.0015, y0, y1, bz0 + 0.004, bz0 + 0.007); }          // 窗台、窗格
      boxAt(B, trimM, DOOR.x0 - 0.006, DOOR.x0, FL, FL + DOOR.h + 0.006, bz0 - 0.001, bz1 + 0.004); boxAt(B, trimM, DOOR.x1, DOOR.x1 + 0.006, FL, FL + DOOR.h + 0.006, bz0 - 0.001, bz1 + 0.004); boxAt(B, trimM, DOOR.x0 - 0.006, DOOR.x1 + 0.006, FL + DOOR.h, FL + DOOR.h + 0.006, bz0 - 0.001, bz1 + 0.004);          // 门框
      boxAt(B, hallM, DOOR.x0 - 0.01, DOOR.x1 + 0.01, FL, FL + DOOR.h + 0.01, bz0 - 0.03, bz0 - 0.028);          // 门外的楼道（暗一点）
      B.add(wallM, cfWall(XL + WT / 2, BZ - WT, FZE), null); B.add(wallM, cfWall(XR - WT / 2, BZ - WT, FZE), null);
      B.add(wallM2, cfWall(XM, BZ, FZE, [-0.005, 0.105, 0.18]), null);          // 中间的隔墙，前半截开一个门洞
      // 厨房：后面一排柜子和台面、冰箱、吊柜；岛台（柜体合并；台面上的灶、砧板、水槽单独做）
      const cabM = envM(0xa9b6bd, 0.85), topM = envM(0xe2dfd8, 0.6), darkM = envM(0x6f767b, 0.7), fridgeM = envM(0xd7dadb, 0.55);
      boxAt(B, cabM, XL + WT, -0.17, FL, ITOP - 0.006, BZ, BZ + 0.058); boxAt(B, topM, XL + WT, -0.17, ITOP - 0.006, ITOP, BZ, BZ + 0.062);
      boxAt(B, fridgeM, -0.158, -0.082, FL, FL + 0.2, BZ, BZ + 0.062); boxAt(B, darkM, -0.153, -0.149, FL + 0.105, FL + 0.165, BZ + 0.062, BZ + 0.065); boxAt(B, darkM, -0.158, -0.082, FL + 0.123, FL + 0.125, BZ + 0.062, BZ + 0.063);
      for (const [x, h, r] of [[-0.33, 0.03, 0.009], [-0.312, 0.024, 0.008], [-0.18, 0.03, 0.01]]) B.add(darkM, CYL, cfMx(x, ITOP + h / 2, BZ + 0.03, 0, 0, 0, r, h, r));          // 台面上的几个罐子
      boxAt(B, cabM, IX0, IX1, FL, ITOP - 0.006, IZ0 + 0.003, IZ1 - 0.003);
      SX.islandTop = new THREE.Mesh(new THREE.BoxGeometry(IX1 - IX0 + 0.008, 0.006, IZ1 - IZ0 + 0.008), topM); SX.islandTop.position.set((IX0 + IX1) / 2, ITOP - 0.003, (IZ0 + IZ1) / 2); SX.islandTop.castShadow = true; SX.islandTop.receiveShadow = true; SX.islandTop.raycast = () => {}; SX.islandTop.userData.noFrame = true; g.add(SX.islandTop);
      for (let k = 0; k < 3; k++) boxAt(B, darkM, IX0 + 0.025 + k * 0.068, IX0 + 0.048 + k * 0.068, FL + 0.06, FL + 0.063, IZ1 - 0.003, IZ1 - 0.001);          // 岛台前面的柜门拉手
      // 客厅：电视柜、沙发、地毯
      const sofaM = envM(0x8d98a6, 0.95), sofaD = envM(0x76818f, 0.95), rugM = envM(0xcfc6b6, 0.95), tvcM = envM(0x9a8f80, 0.8);
      boxAt(B, tvcM, 0.03, 0.17, FL, FL + 0.045, BZ, BZ + 0.04);
      boxAt(B, sofaM, 0.262, XR - WT / 2 - 0.002, FL, FL + 0.034, -0.07, 0.07); boxAt(B, sofaD, 0.303, XR - WT / 2 - 0.002, FL + 0.034, FL + 0.078, -0.07, 0.07);
      boxAt(B, sofaD, 0.262, XR - WT / 2 - 0.002, FL + 0.034, FL + 0.052, -0.085, -0.07); boxAt(B, sofaD, 0.262, XR - WT / 2 - 0.002, FL + 0.034, FL + 0.052, 0.07, 0.085);
      boxAt(B, rugM, 0.02, 0.2, FL, FL + 0.0015, -0.055, 0.075);
      B.into(g); SX.rug = g.children.find(m => m.material === rugM);
      // 前门（会开）
      const doorM = cfInk(M(0x7b6a58, 0.7)); SX.doorJ = new THREE.Group(); SX.doorJ.position.set(DOOR.x0, FL, BZ - WT / 2); g.add(SX.doorJ);
      SX.door = mesh(new THREE.BoxGeometry(DOOR.x1 - DOOR.x0 - 0.002, DOOR.h - 0.002, 0.008), doorM, SX.doorJ, (DOOR.x1 - DOOR.x0) / 2, DOOR.h / 2, 0);
      mesh(new THREE.SphereGeometry(0.004, 8, 6), cfInk(M(0xc8b06a, 0.4)), SX.door, (DOOR.x1 - DOOR.x0) / 2 - 0.012, -0.005, 0.006);
      // 客厅里关着的电视
      const tvM = cfInk(M(0x222428, 0.5)); SX.tv = new THREE.Group(); SX.tv.position.set(0.1, FL + 0.045, BZ + 0.02); g.add(SX.tv);
      mesh(new THREE.BoxGeometry(0.03, 0.006, 0.02), tvM, SX.tv, 0, 0.003, 0); mesh(new THREE.BoxGeometry(0.006, 0.014, 0.006), tvM, SX.tv, 0, 0.01, 0); mesh(new THREE.BoxGeometry(0.122, 0.074, 0.006), tvM, SX.tv, 0, 0.052, 0);
      { const sm = cfInk(M(0x1c1e22, 0.25));          // 电视关着（作者没要求球赛画面；开着放球赛会让人以为两人在家看了这场球）
         SX.tvScreen = mesh(new THREE.PlaneGeometry(0.112, 0.064), sm, SX.tv, 0, 0.052, 0.0032); SX.tvScreen.castShadow = false; SX.tvScreen.userData.noOutline = true; }
      // 岛台上的东西：灶（黑玻璃面 + 旋钮）、平底锅和锅里的油、菜谱、砧板和鸡肉、水槽和水龙头
      const glassM = cfInk(M(0x2b2d31, 0.35)), steelM = cfInk(M(0xb9bec2, 0.35)), panM = cfInk(M(0x34363a, 0.45)), handleM = cfInk(M(0x1e1f22, 0.6));
      SX.hob = new THREE.Group(); SX.hob.position.copy(HOB); g.add(SX.hob);
      mesh(new THREE.BoxGeometry(0.075, 0.003, 0.058), glassM, SX.hob, 0, 0.0015, 0);
      const ring = mesh(new THREE.TorusGeometry(0.014, 0.0018, 6, 24), steelM, SX.hob, 0, 0.004, 0); ring.rotation.x = Math.PI / 2;
      SX.knob = mesh(new THREE.CylinderGeometry(0.0055, 0.006, 0.006, 14), steelM, g, KNOB.x, KNOB.y, KNOB.z); mesh(new THREE.BoxGeometry(0.0015, 0.0025, 0.009), handleM, SX.knob, 0, 0.004, 0);
      SX.pan = new THREE.Group(); SX.pan.position.set(HOB.x, HOB.y + 0.005, HOB.z); g.add(SX.pan);
      { const pg = lathe([[0.0005, 0], [0.022, 0], [0.025, 0.003], [0.027, 0.011], [0.0285, 0.0115], [0.027, 0.012], [0.0255, 0.004], [0.022, 0.0015], [0.0005, 0.0015]], 32); const pm = mesh(pg, panM, SX.pan); pm.material.side = THREE.DoubleSide;
        const base = cfV(0.022, 0.008, 0.012), tip = cfV(0.067, 0.015, 0.034);
        const handle = mesh(new THREE.CylinderGeometry(0.0032, 0.0028, base.distanceTo(tip), 8), handleM, SX.pan);
        handle.position.lerpVectors(base, tip, 0.5);
        handle.quaternion.setFromUnitVectors(cfV(0, 1, 0), tip.sub(base).normalize()); }
      SX.oilM = cfInk(M(0xd6ae4a, 0.25, { emissive: 0x000000 })); SX.oil = mesh(new THREE.CircleGeometry(0.0235, 28), SX.oilM, SX.pan, 0, 0.005, 0); SX.oil.rotation.x = -Math.PI / 2; SX.oil.scale.setScalar(0.001); SX.oil.castShadow = false;
      SX.book = new THREE.Group(); SX.book.position.set(-0.24, ITOP, BZ + 0.03); g.add(SX.book);          // 菜谱：第 1 段在 James 手里，后来放在后面的台面上
      { const rt = cfRecipeTex(), bm = cfInk(M(0xffffff, 0.85, { map: rt })), cv = cfInk(M(0x8a3f34, 0.7)); bm.userData.inkKeepTextures = true; for (const sd of [-1, 1]) { const h = joint(SX.book, 0, 0.002, 0); h.rotation.z = -sd * 0.32; mesh(new THREE.BoxGeometry(0.025, 0.003, 0.034), bm, h, sd * 0.0125, 0.0018, 0); mesh(new THREE.BoxGeometry(0.026, 0.0022, 0.036), cv, h, sd * 0.013, 0, 0); } SX.book.rotation.y = 0.12; }          // 摊开的书：两半成一个浅浅的 V
      SX.board = mesh(new THREE.BoxGeometry(0.052, 0.005, 0.036), cfInk(M(0xc7a476, 0.75)), g, BOARD.x, BOARD.y + 0.0025, BOARD.z);
      SX.chicken = new THREE.Group(); SX.chicken.position.set(BOARD.x, BOARD.y + 0.005, BOARD.z); g.add(SX.chicken);
      { const cm = cfInk(M(0xe8b9a4, 0.6)), bone = cfInk(M(0xf2ead8, 0.5)); for (const [x, z, a] of [[-0.012, -0.006, 0.4], [0.004, 0.006, -0.3], [0.014, -0.008, 1.2]]) { const leg = new THREE.Group(); leg.position.set(x, 0.004, z); leg.rotation.y = a; SX.chicken.add(leg); const m = mesh(new THREE.SphereGeometry(0.0075, 12, 8), cm, leg, 0, 0, 0); m.scale.set(1.3, 0.62, 0.9); const b = mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.012, 6), bone, leg, 0.011, 0, 0); b.rotation.z = Math.PI / 2; } }
      SX.sink = new THREE.Group(); SX.sink.position.set(SINKX, ITOP, -0.018); g.add(SX.sink);
      mesh(new THREE.BoxGeometry(0.046, 0.0015, 0.04), steelM, SX.sink, 0, 0.0008, 0); mesh(new THREE.BoxGeometry(0.038, 0.0015, 0.032), cfInk(M(0x8a9095, 0.4)), SX.sink, 0, 0.0016, 0);
      SX.tap = new THREE.Group(); SX.tap.position.set(SINKX, ITOP, -0.047); g.add(SX.tap);
      { mesh(new THREE.CylinderGeometry(0.0035, 0.004, 0.004, 10), steelM, SX.tap, 0, 0.002, 0); const c = new THREE.CatmullRomCurve3([cfV(0, 0.0038, 0), cfV(0, 0.03, 0), cfV(0, 0.04, 0.008), cfV(0, 0.035, 0.017)]); mesh(new THREE.TubeGeometry(c, 14, 0.0022, 8, false), steelM, SX.tap); mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.007, 10), steelM, SX.tap, 0.003, 0.026, 0).rotation.z = Math.PI / 2; mesh(new THREE.BoxGeometry(0.003, 0.003, 0.012), steelM, SX.tap, 0.006, 0.026, -0.002).rotation.x = -0.4; }
      // 晾衣架和衣服（第 1 段 Allen 自己晾衣服）
      SX.rack = new THREE.Group(); SX.rack.position.set(0.2, FL, 0.128); g.add(SX.rack);
      { const rm = cfInk(M(0xd8d8d4, 0.4)); for (const sx of [-0.058, 0.058]) for (const sz of [-1, 1]) { const l = mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 0.105, 5), rm, SX.rack, sx, 0.05, sz * 0.012); l.rotation.x = -sz * 0.24; } for (const sz of [-1, 1]) { const b = mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 0.118, 5), rm, SX.rack, 0, 0.1, sz * 0.002); b.rotation.z = Math.PI / 2; }
        const cl1 = cfInk(M(0x8fa7bf, 0.9)), cl2 = cfInk(M(0xefe9dc, 0.9)); SX.laundry = new THREE.Group(); SX.rack.add(SX.laundry);
        for (const [x, m, w, h] of [[-0.03, cl1, 0.034, 0.04], [0.012, cl2, 0.03, 0.05], [0.042, cl1, 0.02, 0.03]]) for (const sz of [-1, 1]) { const p = mesh(new THREE.BoxGeometry(w, h, 0.0015), m, SX.laundry, x, 0.1 - h / 2, sz * 0.0035); p.rotation.x = sz * 0.05; } }
      return g;
    };
    // 窗外的城市：一排淡淡的楼（远处更淡），合成一块
    const cfCity = () => {
      const g = new THREE.Group(), B = cfBatch(), r = cfRand(9), tex = cfCityTex(), m1 = envM(0xc4ccd4, 0.95, { map: tex }), m2 = envM(0xbac3cc, 0.95, { map: tex }), m3 = envM(0xccd3da, 0.95);
      let x = -0.5; while (x < 0.5) { const w = 0.045 + r() * 0.05, h = 0.12 + r() * 0.08, z = -0.26 - r() * 0.04; B.add(r() < 0.5 ? m1 : m2, BOX, cfMx(x + w / 2, h / 2, z, 0, 0, 0, w, h, 0.04)); x += w + 0.008 + r() * 0.02; }
      x = -0.54; while (x < 0.54) { const w = 0.06 + r() * 0.06, h = 0.16 + r() * 0.06, z = -0.34 - r() * 0.03; B.add(m3, BOX, cfMx(x + w / 2, h / 2, z, 0, 0, 0, w, h, 0.04)); x += w + 0.012; }
      B.into(g, false); SX.cityM = [m1, m2, m3]; return g;
    };
    // ── 火：一丛火苗（外层橙、里层黄），几片往上蹿、脱开的火舌；燃气灶的一圈蓝火；跳上衬衫的那一朵
    const FLAMEG = lathe([[0.0005, 0], [0.42, 0.04], [0.55, 0.16], [0.5, 0.36], [0.33, 0.6], [0.14, 0.84], [0.0005, 1]], 12);
    const cfFlameMat = (c, e, op) => { const m = new THREE.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: 1.1, roughness: 1, transparent: true, opacity: op, depthWrite: false }); m.userData.base = m.color.clone(); m.userData.inkFg = true; return m; };
    const cfFlame = (m) => { const f = new THREE.Mesh(FLAMEG, m); f.scale.setScalar(0.001); f.raycast = () => {}; f.userData.noOutline = true; f.userData.noFrame = true; f.castShadow = false; return f; };
    const cfFire = () => {
      const g = new THREE.Group(); g.position.set(HOB.x, HOB.y + 0.012, HOB.z); TH.add(g); g.visible = false;
      SX.fOut = cfFlameMat(0xff8a2a, 0xff5a12, 0.9); SX.fIn = cfFlameMat(0xffd76a, 0xffb43a, 0.95);
      const r = cfRand(21); SX.tongues = [];
      for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + r() * 0.5, rr = i === 0 ? 0 : 0.008 + r() * 0.011, f = cfFlame(SX.fOut); g.add(f); SX.tongues.push({ f, x: Math.cos(a) * rr, z: Math.sin(a) * rr, h: 0.095 + r() * 0.05 - rr * 2.2, w: 0.015 + r() * 0.007, ph: r() * 6.3, core: false }); }
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2, rr = i === 0 ? 0 : 0.007, f = cfFlame(SX.fIn); g.add(f); SX.tongues.push({ f, x: Math.cos(a) * rr, z: Math.sin(a) * rr, h: 0.06 + r() * 0.03, w: 0.0105, ph: r() * 6.3, core: true }); }
      SX.licks = []; for (let i = 0; i < 6; i++) { const f = cfFlame(SX.fOut.clone()); f.material.userData.base = f.material.color.clone(); g.add(f); SX.licks.push({ f, ph: i / 6, x: (r() - 0.5) * 0.02, z: (r() - 0.5) * 0.016 }); }
      SX.halo = glowHalo(0.07, 0xffa040, 0); g.add(SX.halo); SX.halo.position.y = 0.055;
      SX.fireLight = new THREE.PointLight(0xff9a4a, 0, 0.6, 2); SX.fireLight.position.set(0, 0.05, 0.02); g.add(SX.fireLight);
      SX.fire = g;
      // 燃气灶的一圈小蓝火（开着的时候）
      const bm = new THREE.MeshStandardMaterial({ color: 0x5b8cff, emissive: 0x3d74ff, emissiveIntensity: 1.2, roughness: 1, transparent: true, opacity: 0.85, depthWrite: false }); bm.userData.base = bm.color.clone(); bm.userData.inkFg = true;
      SX.burner = new THREE.Group(); SX.burner.position.set(HOB.x, HOB.y + 0.004, HOB.z); TH.add(SX.burner); SX.burner.visible = false; SX.bTongues = [];
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, f = cfFlame(bm); f.position.set(Math.cos(a) * 0.024, 0, Math.sin(a) * 0.024); f.scale.set(0.0035, 0.008, 0.0035); f.rotation.z = -Math.cos(a) * 0.9; f.rotation.x = Math.sin(a) * 0.9; SX.burner.add(f); SX.bTongues.push(f); }
      // 跳到衬衫上的那一朵：先从锅里蹿出去，落到他胸前，变成衬衫上的一小丛火
      SX.jumpF = cfFlame(SX.fOut); SX.jumpF.visible = false; TH.add(SX.jumpF);
    };
    // ── 烟：一串烟团沿着一条路飘（从锅里升起来，贴着屋顶的高度飘过隔墙，进到客厅两个人头顶上）；够不够远由 reach 定
    const SMOKE_PATH = new THREE.CatmullRomCurve3([cfV(-0.245, 0.12, -0.02), cfV(-0.24, 0.19, -0.035), cfV(-0.19, 0.235, -0.045), cfV(-0.08, 0.24, -0.035), cfV(0.0, 0.232, -0.02), cfV(0.09, 0.222, 0.0), cfV(0.2, 0.215, 0.02)]);
    const cfSmoke = () => {
      const g = new THREE.Group(); TH.add(g); SX.puffs = []; const geo = new THREE.IcosahedronGeometry(1, 2), r = cfRand(33);
      const ptex = canvasTex(128, 128, (x, w, h) => { const rr = cfRand(5); for (let k = 0; k < 7; k++) { const cx = w / 2 + (rr() - 0.5) * 40, cy = h / 2 + (rr() - 0.5) * 34, rad = 26 + rr() * 22, gr = x.createRadialGradient(cx, cy, 2, cx, cy, rad); gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); } });          // 一团软边的烟（几团叠起来，边是虚的）
      for (let i = 0; i < 26; i++) { const m = new THREE.SpriteMaterial({ map: ptex, color: 0x80848b, transparent: true, opacity: 0, depthWrite: false, rotation: r() * 6.3 }); const p = new THREE.Sprite(m); p.raycast = () => {}; p.userData.noOutline = true; p.userData.noFrame = true; p.visible = false; g.add(p); SX.puffs.push({ p, ph: i / 26, ox: (r() - 0.5) * 2, oz: (r() - 0.5) * 2, oy: r(), sp: 0.8 + r() * 0.4 }); }
      SX.smoke = g;
      // 灭火器喷出的白粉：一道锥形的喷流，加几团白雾
      const sm = new THREE.MeshStandardMaterial({ color: 0xf4f5f6, emissive: 0x9a9da0, emissiveIntensity: 0.4, roughness: 1, transparent: true, opacity: 0, depthWrite: false }); sm.userData.base = sm.color.clone();
      const cg = new THREE.ConeGeometry(1, 1, 16, 1, true); cg.translate(0, -0.5, 0); cg.rotateX(-Math.PI / 2);          // 尖在原点，往 +z 张开
      SX.spray = new THREE.Mesh(cg, sm); cfOff(SX.spray); SX.spray.visible = false; TH.add(SX.spray);
      SX.sprayPuffs = []; for (let i = 0; i < 12; i++) { const m = new THREE.SpriteMaterial({ map: ptex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, rotation: r() * 6.3 }); const p = new THREE.Sprite(m); p.raycast = () => {}; p.userData.noFrame = true; p.visible = false; TH.add(p); SX.sprayPuffs.push({ p, ph: i / 12, ox: (r() - 0.5), oz: (r() - 0.5) }); }          // 白粉雾
      // 水龙头流出来的凉水（第 6 段）
      const wm = new THREE.MeshStandardMaterial({ color: 0xcfe4f2, emissive: 0x6f8ea6, emissiveIntensity: 0.25, roughness: 0.2, transparent: true, opacity: 0.75, depthWrite: false }); wm.userData.base = wm.color.clone(); wm.userData.inkFg = true;
      SX.water = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0028, SPOUT.y - ITOP - 0.002, 8), wm); SX.water.raycast = () => {}; SX.water.userData.noOutline = true; SX.water.userData.noFrame = true; SX.water.visible = false; TH.add(SX.water);
    };
    // ── 灭火器：红色瓶身、黑色喷管；平时立在隔墙边，Allen 拿起来以后跟着他的手
    const cfExt = () => {
      const g = new THREE.Group(), red = cfInk(M(0xc0322c, 0.5)), blk = cfInk(M(0x1d1d20, 0.6)), mtl = cfInk(M(0xb8bcc0, 0.35)), lab = cfInk(M(0xeeeae0, 0.8));
      mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.046, 18), red, g, 0, 0.023, 0); mesh(new THREE.SphereGeometry(0.0095, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), red, g, 0, 0.046, 0);
      mesh(new THREE.CylinderGeometry(0.0096, 0.0096, 0.014, 18), lab, g, 0, 0.026, 0);
      mesh(new THREE.CylinderGeometry(0.003, 0.0035, 0.007, 10), mtl, g, 0, 0.057, 0); mesh(new THREE.BoxGeometry(0.004, 0.003, 0.02), blk, g, 0, 0.062, 0.004).rotation.x = -0.15;
      SX.hosePort = cfV(0.003, 0.058, 0.001);
      mesh(new THREE.CylinderGeometry(0.0021, 0.0021, 0.005, 10), mtl, g, 0.0025, 0.058, 0.001).rotation.z = Math.PI / 2;
      const hose = new THREE.CatmullRomCurve3([SX.hosePort, cfV(0.008, 0.052, 0.012), cfV(0.012, 0.03, 0.012), cfV(0.012, 0.012, 0.01)]); SX.restHose = new THREE.TubeGeometry(hose, 12, 0.0016, 6, false); SX.hose = mesh(SX.restHose, blk, g);
      SX.nozzle = joint(g, 0.012, 0.012, 0.01);
      g.visible = false; TH.add(g); SX.ext = g; return g;
    };
    // ── 人（引擎的身体，换上今天的衣服）：James 金发、白 T 恤配深蓝袖子；Allen 棕发、绿 T 恤
    const cfPerson = (o) => {
      const H = PH_, mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(0xeec6a6, 0.62), arm = mk(0xeec6a6, 0.62), top = mk(o.top, 0.85), sleeve = mk(o.sleeve ?? o.top, 0.85), legs = mk(o.legs, 0.85), shoe = mk(o.shoe ?? 0x24242a, 0.5);
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: top, upper: sleeve, fore: arm, skin, shape: MAN }, 0.088);
      P.mats = mats; if (P.faceM) mats.push(P.faceM); P.armM = arm; P.topM = top;
      const hair = mk(o.hair, 0.9); hairCap(P, hair, 1.03);
      if (o.blond) { const q = mesh(new THREE.SphereGeometry(0.03 * H, 12, 10), hair, P.head, 0.01 * H, 0.05 * H, 0.022 * H); q.scale.set(1.9, 0.75, 1.3); q.rotation.z = -0.2; }          // 额前一绺往上翘
      else { const q = mesh(new THREE.SphereGeometry(0.03 * H, 12, 10), hair, P.head, -0.01 * H, 0.048 * H, 0.02 * H); q.scale.set(1.8, 0.7, 1.2); q.rotation.z = 0.25; }
      for (const s of [0, 1]) { const sl = mesh(new THREE.CylinderGeometry(0.026 * H, 0.025 * H, 0.07 * H, 12), sleeve, P.sh[s], 0, -0.045 * H, 0); sl.userData.sleeve = true; }          // 短袖的袖口
      P.torso = P.spine.children.find((m) => m.isMesh && m.material === top); P.sleeves = []; for (const s of [0, 1]) P.sh[s].traverse((m) => { if (m.isMesh && m.material === sleeve) P.sleeves.push(m); }); P.fores = P.el[0].children.filter((m) => m.isMesh && m.material === arm);
      for (const m of P.el[1].children) if (m.material === arm) m.material = skin;
      // 地板只与人体接触。这份表在加衣火、刀和描边之前保存。
      P.contact = []; P.root.traverse(m => { if (m.isMesh) P.contact.push(m); });
      // 打滚：把身子挂在一个能绕身体长轴转的关节上
      P.rollG = new THREE.Group(); P.root.add(P.rollG); P.rollG.add(P.hips); P.root.rotation.order = 'YXZ';
      for (const m of mats) m.userData.inkFg = true;
      P.pz = {}; P.pk = {}; P.lookY = 0; P.lookTo = 0; P.baseY = FL; P.root.visible = false; P.root.scale.setScalar(0.001); TH.add(P.root); SX.all.push(P);
      return P;
    };
    // ── 人物进出、走、跑、转身
    const cfIn = (F, d = 0) => { F.root.visible = true; F.root.scale.setScalar(0.001); F.pop = { t: -d / 0.5, out: false }; SX.pops.add(F); };
    const cfOut = (F, d = 0) => { if (!F.root.visible) { F.pop = null; return; } F.pop = { t: -d / 0.45, out: true }; F.mv = null; SX.pops.add(F); };
    const cfFace = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.yaw = null; };
    const cfTurn = (F, x, z) => { F.yaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };
    const cfPut = (F, x, z, face, d = 0) => { F.root.position.x = x; F.root.position.z = z; F.mv = null; F.walking = false; if (face) (F.root.visible && !F.pop?.out ? cfTurn : cfFace)(F, face[0], face[1]); if (!F.root.visible || F.pop?.out) cfIn(F, d); };
    const cfGo = (F, pts, dur, d = 0, o = {}) => {
      const P = [cfV(F.root.position.x, 0, F.root.position.z), ...pts.map(([x, z]) => cfV(x, 0, z))], cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + P[i].distanceTo(P[i - 1]));
      F.root.visible = true; F.mv = { P, cum, L: cum[cum.length - 1] || 1e-6, t: -d / dur, dur, ...o }; if (!SX.movers.includes(F)) SX.movers.push(F);
    };
    const cfPose = (F, o = {}) => { F.pz = { ...o }; };
    const cfAt = (F, x, z, face) => { if (F.root.visible && !F.pop?.out) { const d = Math.hypot(F.root.position.x - x, F.root.position.z - z); if (d > 0.004) cfGo(F, [[x, z]], Math.max(0.5, d * 7), 0, { face }); else if (face) cfTurn(F, face[0], face[1]); } else cfPut(F, x, z, face); };          // 换段时：人在台上就走过去，不在就长出来
    // ── 声音：油下锅的嗞啦、开门、Allen 的歌、火呼地蹿起、灭火器的嘶嘶、水龙头的水
    const cfSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      const noise = (len, type, f, q, vol, a = 0.05, hold = 0.6) => { const n = Math.floor(c.sampleRate * len), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + a); g.gain.setValueAtTime(vol, t0 + len * hold); g.gain.linearRampToValueAtTime(0.0001, t0 + len); s.connect(fl).connect(g).connect(SND.out); s.start(t0); s.stop(t0 + len); return fl; };
      if (kind === 'whoosh') { const fl = noise(1.2, 'lowpass', 300, 0.8, 0.09, 0.15, 0.3); fl.frequency.setValueAtTime(250, t0); fl.frequency.exponentialRampToValueAtTime(1400, t0 + 0.35); fl.frequency.exponentialRampToValueAtTime(500, t0 + 1.2); }
      else if (kind === 'hiss') noise(2.4, 'bandpass', 2600, 0.6, 0.05, 0.06, 0.8);
      else if (kind === 'water') noise(2.6, 'bandpass', 1100, 0.5, 0.03, 0.2, 0.8);
      else if (kind === 'door') { const o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.setValueAtTime(180, t0); o.frequency.exponentialRampToValueAtTime(90, t0 + 0.06); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.02, t0 + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09); o.connect(g).connect(SND.out); o.start(t0); o.stop(t0 + 0.1); }
      else if (kind === 'sing') { [392, 440, 494, 523, 494, 440, 523, 587].forEach((f, i) => { const t = t0 + i * 0.22, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.016, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.21); o.connect(g).connect(SND.out); o.start(t); o.stop(t + 0.22); }); }
    };
    // ── 取景（整课一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', -0.035, 0.14, -0.005, 0.79, 0.26, 0.38, TH); frameBox('stageC', -0.035, 0.14, 0.06, 0.79, 0.28, 0.5, TH);
      const pc = (SX.pc = {});
      pc.city = piece(cfCity(), 0, 0, false);
      pc.apt = piece(cfApt(), 0, 0, false);
      cfFire(); cfSmoke(); cfExt();
      SX.J = cfPerson({ top: 0xf1efe9, sleeve: 0x2f3d5c, legs: 0x4a5670, hair: 0xd2ad62, blond: true });
      SX.A = cfPerson({ top: 0x7d9a6c, legs: 0x8a8272, hair: 0x4a3324, shoe: 0xe6e4de });
      { const J = SX.J; SX.shirtFire = new THREE.Group(); SX.shirtFire.position.set(-0.049 * PH_, 0.20 * PH_, 0.048 * PH_); J.spine.add(SX.shirtFire); SX.sTongues = []; const r = cfRand(41);
        for (let i = 0; i < 5; i++) { const f = cfFlame(i < 3 ? SX.fOut : SX.fIn); f.position.set((r() - 0.5) * 0.014, (r() - 0.5) * 0.01, 0); SX.shirtFire.add(f); SX.sTongues.push({ f, h: (i < 3 ? 0.03 : 0.018) + r() * 0.012, w: i < 3 ? 0.008 : 0.005, ph: r() * 6.3 }); } SX.shirtFire.visible = false;
        SX.scorch = mesh(new THREE.SphereGeometry(1, 12, 8), cfInk(M(0x3a3430, 0.95)), J.spine, -0.045 * PH_, 0.20 * PH_, 0.045 * PH_); SX.scorch.scale.set(0.014, 0.011, 0.002); SX.scorch.castShadow = false; SX.scorch.visible = false;
        SX.knife = joint(J.hand[0], 0, -0.02 * PH_, 0.004); mesh(new THREE.BoxGeometry(0.0016, 0.004, 0.022), cfInk(M(0xd8dcdf, 0.3)), SX.knife, 0, 0, 0.012); mesh(new THREE.BoxGeometry(0.0022, 0.0035, 0.01), cfInk(M(0x2a2420, 0.6)), SX.knife, 0, 0, -0.004); SX.knife.visible = false; }
      SX.bottle = new THREE.Group(); { const bm = cfInk(M(0xe8c45a, 0.25, { transparent: true, opacity: 0.92 })), cap = cfInk(M(0x2e6b3a, 0.5)); mesh(lathe([[0.0005, 0], [0.0075, 0], [0.0078, 0.004], [0.0075, 0.03], [0.004, 0.038], [0.0028, 0.044], [0.0005, 0.044]], 14), bm, SX.bottle); SX.cap = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.005, 10), cap, SX.bottle, 0, 0.046, 0); } SX.bottle.visible = false; TH.add(SX.bottle);
      { const om = new THREE.MeshStandardMaterial({ color: 0xe0b44c, roughness: 0.3, transparent: true, opacity: 0.85 }); om.userData.base = om.color.clone(); om.userData.inkFg = true; SX.pourS = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0016, 1, 6), om); SX.pourS.raycast = () => {}; SX.pourS.userData.noOutline = true; SX.pourS.userData.noFrame = true; SX.pourS.visible = false; TH.add(SX.pourS); }
      for (const F of SX.all) F.root.traverse((m) => { if (m.isMesh) m.raycast = THREE.Mesh.prototype.raycast; });
      // 颜色槽：bal = James；chopin = Allen；folk = 锅里的油和火
      ACT.bal.mats.push(...SX.J.mats); ACT.chopin.mats.push(...SX.A.mats); ACT.folk.mats.push(SX.oilM, SX.fOut, SX.fIn);
      cfInstallSurfacePick(pc);
    };
    const ensurePaper = () => {};
    const ST0 = { oilK: 0, burnK: 0, heatK: 0, smokeK: 0, reachK: 0, darkK: 0, fireK: 0, shirtK: 0, scorchK: 0, sprayK: 0, waterK: 0, armK: 0, doorK: 0 };
    const cfSnap = (o, soft) => { for (const k in o) { if (!soft) SX[k] = o[k]; SX[k.replace(/K$/, 'To')] = o[k]; } };          // soft：往下接着读时只改目标，屋里的烟、火、油慢慢过去，不跳          // 一段从头开始时把屋里的状态一下子摆好（往下接着读时这些值本来就一样）
    const cfReset = () => {
      cfSnap(ST0, SX.fwd); Object.assign(SX, { jumpT: -1, pour: null, rise: null, handA: null, extHeld: false, extPos: EXT0.clone(), extRot: 0, lie: null, roll: null, sit: 0, sitTo: 0, chop: false, armUp: 0, groundedY: null, vz: null });
      SX.bookHeld = false; SX.bottle.visible = false; SX.knife.visible = false; SX.scorch.visible = false;
      for (const F of SX.all) { F.root.rotation.set(0, F.root.rotation.y, 0); F.rollG.rotation.set(0, 0, 0); F.ride = false; F.baseY = STAND_Y; F.pointT = null; F.lookTo = 0; }
    };
    const sxReset = () => {          // 从头读：人收起来，屋里回到第一次打开的样子
      for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pop = null; F.mv = null; F.yaw = null; F.walking = false; F.pz = {}; F.pk = {}; setFace(F, 'neutral'); }
      SX.pops.clear(); SX.movers.length = 0; SX.smT = 0; SX.fwd = false; cfReset(); SX.ext.position.copy(EXT0); SX.ext.rotation.set(0, 0, 0); SX.ext.visible = false; SX.on = CUR; SX.book.position.copy(BOOK0); SX.book.rotation.set(0, 0.12, 0);          // 灭火器、菜谱只在从头读时摆回原处（换段时从手里放下去，不跳）          // 烟团的节拍只在从头读时归零（换段时接着飘，不跳）
      MEL.sTo = 0; MEL.aTo = 0; OBJ.plTo = 0;
    };
    const KEEP = { p1: ['city', 'apt'], p2: ['city', 'apt'], p3: ['city', 'apt'], p4: ['city', 'apt'], p5: ['city', 'apt'], p6: ['city', 'apt'] };
    const sceneTo = (key) => {          // 换段：屋子一直在；人留在台上接着演
      const pc = SX.pc, keep = new Set((KEEP[key] || []).map((k) => pc[k]));
      PIECES.forEach((P, i) => { if (!keep.has(P) && P.to > 0) sink(P, (i % 5) * 0.08); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) F.root.visible = false;
      const prev = SX.on, fwd = !!prev && +key.slice(1) === +prev.slice(1) + 1; SX.on = key; SX.fwd = fwd;
      if (!fwd) { for (const F of SX.all) cfOut(F); }          // 跳着读、往回读：人先退场，下一段开头重新出来
      SX.vz = null;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const cfFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = cfFol(fn); SP.angTo = o.ang ?? 0.3; SP.Ito = 0.55 * (o.I ?? 0.8); };          // 一束淡淡的暖光跟着这一刻的主角
    const cfTop = (F, dy = 0.03) => toTH(F.root, 0, F.H + dy, 0);
    const cfTopR = (F, dy = 0.04) => { const v = cfTop(F, dy); v.x = Math.max(v.x, -0.13); return v; };          // 左边是控制卡：飘出的短语不要挤到卡下面
    const cfMid = (F) => toTH(F.root, 0, F.H * 0.55, 0);
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的人或东西旁边升起来
    const cfStart = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; };
    const PANTOP = () => cfV(-0.16, HOB.y + 0.14, HOB.z);          // 锅上方偏右一点（左边是控制卡）
    // 每段开头的屋子状态和人的位置（一段从头开始时摆好；往下接着读时人走过去）
    const CFP = { jBook: [BOOKX, -0.1], jPour: [-0.253, -0.075], jBoard: [BOARD.x, -0.073], aRack: [0.2, 0.085], aDoor: [0.26, -0.17], aGuess: [0.035, 0.03], aLiv: [0.19, 0.0], jLiv: [0.085, 0.035],
      jLeft: [-0.318, -0.02], aKit: [-0.05, 0.058], aTap: [-0.071, -0.032], aExt: [-0.05, 0.1], aSpray: [-0.122, 0.075], jSit: [-0.24, 0.13], jSink: [-0.071, -0.022], aEnd: [0.01, 0.05] };
    const cfStage = (pk) => {
      cfStart(); cfReset(); mood('day'); rise(SX.pc.city, 0); rise(SX.pc.apt, 0.15); SX.ext.visible = true; if (SX.ext.scale.x < 0.5) SX.ext.scale.setScalar(1);
      const n = +pk.slice(1);
      cfSnap({ oilK: n >= 2 ? (n === 2 ? 0 : 1) : 0, burnK: n === 3 || n === 4 ? 1 : 0, heatK: n === 3 ? 0.45 : n === 4 ? 1 : n === 5 ? 1 : 0, smokeK: n === 3 ? 0.3 : n === 4 ? 0.85 : n === 5 ? 0.85 : n === 6 ? 0.15 : 0, reachK: n === 3 ? 0.32 : n >= 4 ? 1 : 0,
        darkK: n === 5 ? 1 : n === 6 ? 0.3 : 0, fireK: n === 5 ? 1 : 0, scorchK: n >= 5 ? 1 : 0, doorK: n >= 3 ? 1 : 0, armK: 0 }, SX.fwd);
      if (n === 6) { SX.smokeTo = 0; SX.heatTo = 0; }
    };
    const J = () => SX.J, A = () => SX.A;
    const BOOK0 = cfV(-0.24, ITOP, BZ + 0.03);
    const PX = {
      p1: {
        anchors: { bal: () => cfTopR(SX.J, 0.04), chopin: () => cfTop(SX.A, 0.04), folk: PANTOP },
        beats: [
          { at: 0, run: () => { cfStage('p1'); look('bal', () => cfV(0, 0.1, 0), { ang: 0.6, I: 0.5 }); } },          // 屋子从书页上长出来，窗外是城市
          { at: 0, run: () => { cfPut(J(), ...CFP.jBook, [BOOKX, 0.2], 0.5); cfPose(J(), { bow: 0.55, hold: 1 }); setFace(J(), 'focus'); SX.bookHeld = true; } },          // James 捧着菜谱在看
          { at: 2, run: () => auto2('bal', 'lived in the city') },
          { at: 7, run: () => { cfPut(A(), ...CFP.aRack, [0.29, 0.4], 0.1); cfPose(A(), { point: 1, lean: 0.3 }); A().pointI = 1; A().pointT = cfV(0.216, FL + 0.1, 0.125); setFace(A(), 'smile'); look('chopin', () => cfMid(A()), { ang: 0.35, I: 0.7 }); } },          // with his friend Allen：Allen 在客厅晾衣服
          { at: 14, run: () => auto2('chopin', 'living away from their families') },
          { at: 21, run: () => { look('bal', () => cfV(0.0, 0.1, 0.0), { ang: 0.6, I: 0.6 }); } },
          { at: 24, run: () => auto2('bal', 'do many things themselves') },
        ],
        tableau: Array(2).fill(() => {}),
      },
      p2: {
        anchors: { bal: () => cfTopR(SX.J, 0.04), chopin: () => cfTop(SX.A, 0.04), folk: PANTOP },
        beats: [
          { at: 0, run: () => { cfStage('p2'); if (A().root.visible) cfOut(A()); cfAt(J(), ...CFP.jBook, [BOOKX, 0.2]); cfPose(J(), { bow: 0.3 }); setFace(J(), 'neutral'); look('bal', () => cfMid(J()), { ang: 0.3, I: 0.8 }); } },          // One Saturday：Allen 不在家
          { at: 0, run: () => { SX.bookHeld = true; cfPose(J(), { bow: 0.4, hold: 1 }); } },          // 菜谱还在手里
          { at: 3, run: () => { cfTurn(J(), -0.24, -0.3); setFace(J(), 'smile'); } },          // decided to make fried chicken：他转身把菜谱放到身后的台面上
          { at: 4, run: () => { SX.bookHeld = false; cfPose(J(), { reach: 0.25 }); } },
          { at: 5, run: () => { cfTurn(J(), CFP.jBook[0], 0.3); cfPose(J(), { bow: 0.5 }); J().lookTo = 0.35; } },
          { at: 6, run: () => auto2('bal', 'make fried chicken') },
          { at: 8, run: () => { cfAt(J(), ...CFP.jPour, [CFP.jPour[0], 0.2]); cfPose(J(), {}); J().lookTo = 0; setFace(J(), 'focus'); look('folk', () => cfV(HOB.x, HOB.y + 0.03, HOB.z), { ang: 0.3, I: 0.9 }); } },          // First：走到灶前
          { at: 9, run: () => { SX.pour = { t: 0 }; } },          // he poured oil into a pan：拿起油瓶，倒进锅里
          { at: 12, run: () => auto2('folk', 'poured oil into a pan') },
          { at: 15, run: () => { cfPose(J(), { point: 1, bow: 0.4 }); J().pointT = KNOB.clone().add(cfV(0, 0.006, 0)); J().pointI = 0; } },          // Then he turned on the stove：伸手拧旋钮
          { at: 18, run: () => { SX.burnTo = 1; } },

          { at: 22, run: () => { cfPose(J(), {}); J().pointT = null; cfAt(J(), ...CFP.jBoard, [BOARD.x, 0.2]); SX.heatTo = 0.45; look('folk', () => cfV(HOB.x, HOB.y + 0.03, HOB.z), { ang: 0.4, I: 0.85 }); } },          // and left the oil to heat：他走开，锅里的油自己在热
          { at: 23, run: () => auto2('folk', 'left the oil to heat') },
          { at: 27, run: () => { SX.chop = true; SX.knife.visible = true; cfPose(J(), { point: 1, bow: 0.6 }); J().pointI = 0; setFace(J(), 'focus'); look('bal', () => cfV(-0.25, 0.1, -0.05), { ang: 0.5, I: 0.8 }); } },          // while he prepared the chicken：他在砧板上切鸡肉，旁边的油在热（两件事同时在台上）
          { at: 32, run: () => { SX.smokeTo = 0.3; SX.reachTo = 0.32; } },          // Just then：锅里开始冒一丝丝烟
          { at: 35, run: () => { SX.chop = false; SX.knife.visible = false; cfPose(J(), {}); J().pointT = null; J().lookTo = 1.1; setFace(J(), 'listen'); } },          // he heard：他扭头听
          { at: 37, run: () => { SX.doorTo = 1; cfSnd('door'); look('chopin', () => cfV(0.35, 0.09, -0.19), { ang: 0.3, I: 0.9 }); } },          // the front door open
          { at: 40, run: () => { const F = A(); cfPut(F, ...CFP.aDoor, [0.23, 0.2]); cfPose(F, {}); setFace(F, 'sing'); cfGo(F, [[0.225, -0.085], [0.12, -0.005], CFP.aGuess], 2.6, 0.4, { face: [-0.3, 0.0] }); } },          // followed by the sound of Allen singing：Allen 唱着歌进门
          { at: 43, run: () => { cfSnd('sing'); auto2('chopin', 'the sound of Allen singing'); look('chopin', () => cfMid(A()), { ang: 0.3, I: 0.9 }); } },
        ],
        tableau: Array(4).fill(() => {}),
      },
      p3: {
        anchors: { bal: () => cfTopR(SX.J, 0.04), chopin: () => cfTop(SX.A, 0.04), folk: PANTOP },
        beats: [
          { at: 0, run: () => { cfStage('p3'); cfAt(J(), ...CFP.jBoard, [BOARD.x, 0.2]); J().lookTo = 0.9; cfPose(J(), {}); cfAt(A(), ...CFP.aGuess, [-0.3, 0.0]); cfPose(A(), { talk: 1 }); setFace(A(), 'joy'); look('chopin', () => cfMid(A()), { ang: 0.3, I: 0.9 }); } },          // “Guess what,” Allen called out happily
          { at: 3, run: () => auto2('chopin', 'called out happily') },
          { at: 6, run: () => { cfPose(A(), { cheer: 1 }); } },          // “We won!”
          { at: 8, run: () => { cfPose(A(), {}); setFace(J(), 'surprise'); cfPose(J(), { ask: 0.8 }); J().lookTo = 0.9; look('bal', () => cfMid(J()), { ang: 0.3, I: 0.9 }); } },          // “No way!”
          { at: 10, run: () => { const F = A(), G = J(); setFace(G, 'smile'); cfPose(G, {}); G.lookTo = 0; cfGo(F, [[0.11, 0.025], CFP.aLiv], 1.5, 0, { face: [0.06, 0.12] }); cfGo(G, [[-0.06, -0.1], [-0.052, 0.045], [0.0, 0.045], CFP.jLiv], 1.65, 0.25, { face: [0.2, 0.04], fast: true }); SX.smokeTo = 0.45; SX.reachTo = 0.65; SX.heatTo = 0.8; look('bal', () => cfV(0.12, 0.1, 0.03), { ang: 0.5, I: 0.8 }); } },          // James followed him into the living room：Allen 在前，James 在后
          { at: 12, run: () => auto2('bal', 'followed him into the living room') },
          { at: 17, run: () => { cfPose(A(), { talk: 1 }); setFace(A(), 'joy'); cfPose(J(), { lean: 0.35 }); setFace(J(), 'listen'); SX.smokeTo = 0.75; SX.reachTo = 1; look('chopin', () => cfV(0.18, 0.11, 0.02), { ang: 0.45, I: 0.8 }); } },          // He wanted to hear all about the football game：Allen 正在讲球赛
          { at: 26, run: () => { SX.smokeTo = 0.85; SX.heatTo = 1; } },          // Suddenly：烟漫过隔墙，到了两个人头顶
          { at: 28, run: () => { cfPose(A(), {}); setFace(A(), 'listen'); } },          // Allen stopped talking
          { at: 29, run: () => auto2('chopin', 'stopped talking and looked up') },
          { at: 31, run: () => { cfPose(A(), { up: 1, back: 0.35 }); setFace(A(), 'surprise'); look('chopin', () => cfV(0.15, 0.24, -0.01), { ang: 0.5, I: 0.85 }); } },          // and looked up：他抬头看见烟
        ],
        tableau: Array(6).fill(() => {}),
      },
      p4: {
        anchors: { bal: () => cfTopR(SX.J, 0.04), chopin: () => cfTop(SX.A, 0.04), folk: PANTOP },
        beats: [
          { at: 0, run: () => { cfStage('p4'); cfAt(J(), ...CFP.jLiv, [0.25, 0.0]); cfAt(A(), ...CFP.aLiv, [0.1, 0.06]); cfPose(A(), { ask: 0.8 }); setFace(A(), 'surprise'); cfPose(J(), {}); setFace(J(), 'listen'); look('folk', () => cfV(HOB.x, HOB.y + 0.08, HOB.z), { ang: 0.5, I: 0.8 }); } },          // “Hey, do you smell something burning?”
          { at: 3, run: () => auto2('folk', 'smell something burning') },
          { at: 6, run: () => { setFace(J(), 'surprise'); cfPose(J(), { back: 0.4 }); cfPose(A(), {}); } },          // “Oh no!”
          { at: 8, run: () => { const F = J(), G = A(); cfPose(F, {}); cfPose(G, {}); cfGo(F, [[0.0, 0.045], [-0.09, 0.07], [-0.26, 0.07], [-0.33, 0.04], CFP.jLeft], 1.4, 0, { face: [0, -0.02], run: true }); cfGo(G, [[0.03, 0.045], CFP.aKit], 1.3, 0.25, { face: [HOB.x, HOB.z], run: true }); look('folk', () => cfV(-0.2, 0.1, 0.0), { ang: 0.55, I: 0.8 }); } },          // They both rushed back into the kitchen
          { at: 15, run: () => { SX.fireTo = 0.55; SX.darkTo = 1; cfSnd('whoosh'); setFace(J(), 'surprise'); setFace(A(), 'surprise'); look('folk', () => cfV(HOB.x, HOB.y + 0.05, HOB.z), { ang: 0.3, I: 1 }); } },          // The pan was on fire!
          { at: 18, run: () => auto2('folk', 'on fire') },
          { at: 20, run: () => { SX.fireTo = 1; } },          // Large flames were jumping into the air
          { at: 23, run: () => auto2('folk', 'jumping into the air') },
          { at: 27, run: () => { cfPose(J(), { back: 0.25 }); } },          // In a panic
          { at: 30, run: () => { const F = J(); cfPose(F, { point: 1, lean: 0.3 }); F.pointT = KNOB.clone().add(cfV(0, 0.006, 0)); F.pointI = 0; look('bal', () => cfMid(J()), { ang: 0.3, I: 0.9 }); } },          // James turned off the stove at once
          { at: 32, run: () => { SX.burnTo = 0; } },
          { at: 37, run: () => { const F = J(); cfPose(F, { point: 1, lean: 0.75 }); cfGo(F, [[CFP.jLeft[0] + 0.012, CFP.jLeft[1]]], 0.5, 0, { face: [0.2, -0.02] }); } },          // But he was so close to the pan：他探身太近
          { at: 40, run: () => auto2('bal', 'so close to the pan') },
          { at: 48, run: () => { SX.jumpT = 0; } },          // that a flame jumped onto his shirt：一朵火苗从锅里蹿到他胸前
          { at: 52, run: () => { const F = J(); F.pointT = null; cfPose(F, { cheer: 0.7, back: 0.6 }); setFace(F, 'surprise'); cfGo(F, [[CFP.jLeft[0] + 0.004, 0.0]], 0.45, 0, {}); look('bal', () => cfMid(J()), { ang: 0.3, I: 1 }); } },          // James cried out
          { at: 56, run: () => { const F = J(); cfPose(F, {}); SX.lie = { t: 0, x0: F.root.position.x, z0: F.root.position.z, x1: -0.322, z1: 0.058 }; } },          // and threw himself to the floor
          { at: 57, run: () => auto2('bal', 'threw himself to the floor') },
          { at: 66, run: () => { SX.roll = { t: 0, z0: 0.058, z1: 0.13 }; } },          // He put out the fire by rolling on the ground
          { at: 67, run: () => auto2('bal', 'by rolling on the ground') },
          { at: 72, run: () => { look('folk', () => cfV(HOB.x, HOB.y + 0.06, HOB.z), { ang: 0.3, I: 1 }); } },          // but the pan was still burning!
          { at: 75, run: () => auto2('folk', 'still burning') },
        ],
        tableau: Array(9).fill(() => {}),
      },
      p5: {
        anchors: { bal: () => cfTopR(SX.J, 0.04), chopin: (t) => (/fire extinguisher/.test(t || '') ? cfV(-0.05, 0.2, 0.12) : cfTop(SX.A, 0.04)), folk: PANTOP },
        beats: [
          { at: 0, run: () => { cfStage('p5'); const F = J(); if (!F.root.visible || F.pop?.out) cfPut(F, -0.322, 0.13, null); F.root.position.set(-0.322, FL + 0.046 * PH_, 0.13); F.yaw = null; F.root.rotation.set(-Math.PI / 2, -Math.PI / 2, 0); F.rollG.rotation.y = 0; F.ride = true;
              SX.rise = { t: -0.15 }; cfPose(F, {}); F.lookTo = 0; setFace(F, 'surprise'); cfAt(A(), ...CFP.aKit, [HOB.x, HOB.z]); cfPose(A(), {}); setFace(A(), 'surprise'); look('bal', () => cfMid(J()), { ang: 0.4, I: 0.9 }); } },          // “Get water, quick!” he shouted：James 坐起来喊
          { at: 5, run: () => { const F = A(); cfGo(F, [CFP.aTap], 0.8, 0, { face: [-1, CFP.aTap[1]] }); look('chopin', () => cfV(SINKX, ITOP + 0.02, -0.03), { ang: 0.3, I: 0.95 }); } },          // Allen was about to do so：走到水龙头前
          { at: 8, run: () => { const F = A(); cfPose(F, { point: 1 }); F.pointT = SX.tap.position.clone().add(cfV(0.004, 0.03, 0.01)); F.pointI = 0; } },          // 手伸到水龙头上
          { at: 13, run: () => { const F = A(); F.pointT = SX.tap.position.clone().add(cfV(0.02, 0.05, 0.016)); cfPose(F, { point: 1, back: 0.35 }); F.lookTo = -0.5; setFace(F, 'focus'); } },          // when he stopped short：手停在半空，人往回一顿，转头看锅
          { at: 14, run: () => auto2('chopin', 'stopped short') },
          { at: 23, run: () => { setFace(A(), 'listen'); look('folk', () => cfV(HOB.x, HOB.y + 0.06, HOB.z), { ang: 0.4, I: 0.9 }); } },          // he knew that water could make oil fires much worse!（只是想到，不演泼水）
          { at: 30, run: () => auto2('chopin', 'water could make oil fires much worse') },
          { at: 37, run: () => { const F = A(); F.lookTo = 0; cfPose(F, { point: 1 }); cfTurn(F, EXT0.x, EXT0.z); SX.handA = { t: 0, dur: 0.7, a: (F.pointT || SX.tap.position.clone().add(cfV(0.02, 0.05, 0.016))).clone(), b: EXT0.clone().add(cfV(0, 0.07, -0.004)) }; setFace(F, 'focus'); look('chopin', () => cfV(EXT0.x, FL + 0.04, EXT0.z), { ang: 0.3, I: 1 }); } },          // Instead：手还搭在水龙头边，人先转向灭火器
          { at: 39, run: () => { const F = A(); SX.handA = null; F.pointT = null; cfPose(F, {}); cfGo(F, [CFP.aExt], 0.6, 0, { face: [EXT0.x, EXT0.z], run: true }); } },          // rushed：手离开水龙头，冲过去（Instead 那一下先留够一秒：手从水龙头指向灭火器、人转过去）
          { at: 42, run: () => auto2('chopin', 'get the fire extinguisher') },
          { at: 43, run: () => { cfPose(A(), { crouch: 0.85, point: 1 }); A().pointI = 1; A().pointT = EXT0.clone().add(cfV(0, 0.062, 0.004)); } },
          { at: 44, run: () => { SX.extHeld = true; A().pointT = null; cfPose(A(), { hold: 1 }); } },
          { at: 45, run: () => { const F = A(); cfGo(F, [CFP.aSpray], 0.7, 0, { face: [HOB.x, HOB.z] }); look('folk', () => cfV(HOB.x, HOB.y + 0.04, HOB.z), { ang: 0.4, I: 1 }); } },          // In seconds
          { at: 47, run: () => { SX.sprayTo = 1; SX.fireTo = 0.44; cfPose(A(), { hold: 1, point: 1 }); A().pointI = 0; A().pointT = HOB.clone(); cfSnd('hiss'); } },          // the fire in the burning pan was put out：白粉喷上去，火几秒钟就灭了
          { at: 53, run: () => { SX.fireTo = 0; auto2('folk', 'was put out'); } },
          { at: 55, run: () => { SX.sprayTo = 0; SX.smokeTo = 0.15; SX.darkTo = 0.3; } },
        ],
        tableau: Array(5).fill(() => {}),
      },
      p6: {
        anchors: { bal: () => cfTopR(SX.J, 0.04), chopin: () => cfTop(SX.A, 0.04), folk: PANTOP },
        beats: [
          { at: 0, run: () => { cfStage('p6'); const F = J(); if (!F.root.visible || F.pop?.out) { cfPut(F, ...CFP.jSit, [-1, CFP.jSit[1]]); } F.ride = false; F.root.rotation.x = 0; F.rollG.rotation.y = 0; SX.sit = SX.sitTo = 1; cfPose(F, { sit: 1 }); F.lookTo = -1.4; setFace(F, 'sad');
              const G = A(); if (!G.root.visible || G.pop?.out) cfPut(G, ...CFP.aSpray, [HOB.x, HOB.z]); SX.extHeld = false; SX.extPos = cfV(-0.1, FL, 0.125); cfPose(G, {}); cfGo(G, [[-0.165, 0.12]], 0.9, 0.2, { face: [CFP.jSit[0], CFP.jSit[1]], then: (P) => cfPose(P, { bow: 0.6, ask: 0.7 }) }); setFace(G, 'listen'); look('chopin', () => cfMid(A()), { ang: 0.35, I: 0.9 }); } },          // “Are you OK?” Allen asked his friend
          { at: 1, run: () => auto2('chopin', 'Are you OK?') },
          { at: 7, run: () => { const F = J(); SX.sitTo = 0; cfPose(F, {}); F.lookTo = 0; F.yaw = Math.atan2(A().root.position.x - F.root.position.x, A().root.position.z - F.root.position.z); setFace(F, 'smile'); cfPose(A(), {}); setFace(A(), 'smile'); look('bal', () => cfMid(J()), { ang: 0.3, I: 0.9 }); } },          // “I think so,” James said：他站起来
          { at: 12, run: () => { cfPose(J(), { bow: 0.8 }); setFace(J(), 'neutral'); look('bal', () => toTH(J().spine, 0, 0.23 * PH_, 0.05 * PH_), { ang: 0.25, I: 1 }); } },          // It was lucky that his shirt wasn’t too thin!：低头看衬衫，只烧糊了一块
          { at: 18, run: () => auto2('bal', 'wasn’t too thin') },
          { at: 21, run: () => { SX.armTo = 1; SX.armUp = 1; cfPose(J(), { bow: 0.5 }); setFace(J(), 'sad'); } },          // His arm was red, but it didn’t hurt very much
          { at: 31, run: () => { const F = J(); SX.armUp = 0; cfPose(F, {}); setFace(F, 'neutral'); cfGo(F, [[-0.15, 0.085], [-0.06, 0.06], CFP.jSink], 1.6, 0, { face: [-1, CFP.jSink[1]] }); cfGo(A(), [[-0.06, 0.08], CFP.aEnd], 1.6, 0.3, { face: [-0.06, -0.014] }); look('bal', () => cfV(SINKX, ITOP + 0.03, -0.02), { ang: 0.35, I: 0.9 }); } },          // “Maybe we should eat out tonight,” James said
          { at: 33, run: () => auto2('bal', 'we should eat out') },
          { at: 39, run: () => { const F = J(); cfPose(F, { point: 1, bow: 0.3 }); F.pointT = cfV(SPOUT.x - 0.009, SPOUT.y - 0.019, SPOUT.z); F.pointI = 0; SX.waterTo = 1; cfSnd('water'); } },          // as he ran cool water over his arm
          { at: 42, run: () => auto2('bal', 'ran cool water over his arm') },
          { at: 47, run: () => { cfPose(A(), { talk: 1 }); setFace(A(), 'smile'); look('chopin', () => cfMid(A()), { ang: 0.3, I: 0.9 }); } },          // “Sure, we could do that.”
          { at: 49, run: () => auto2('chopin', 'we could do that') },
          { at: 52, run: () => { cfPose(A(), { ask: 0.8 }); } },          // What do you want?
          { at: 56, run: () => { const F = J(); F.lookTo = 0; cfPose(F, { point: 1, bow: 0.75 }); setFace(F, 'sad'); look('bal', () => cfV(BOARD.x, ITOP + 0.01, BOARD.z), { ang: 0.3, I: 0.9 }); } },          // “Anything but fried chicken,” he said sadly：他扭头看砧板上的鸡
          { at: 57, run: () => auto2('bal', 'Anything but fried chicken') },
        ],
        tableau: Array(8).fill(() => {}),
      },
    };
    // ── 每帧
    const _v = new V3(), _w = new V3(), _q = new THREE.Quaternion(), _up = new V3(0, 1, 0);
    const cfFlames = (t, k) => {          // 锅里的一丛火苗：火大小 k
      SX.fire.visible = k > 0.005; if (!SX.fire.visible) return;
      for (const T of SX.tongues) { const n = 0.75 + 0.2 * Math.sin(t * 7 + T.ph) + 0.12 * Math.sin(t * 13.3 + T.ph * 2), h = T.h * (0.35 + 0.65 * k) * n * (T.core ? 1 : Math.min(1, k * 1.6)), w = T.w * (0.55 + 0.45 * k) * (1 + 0.1 * Math.sin(t * 9 + T.ph));
        T.f.visible = h > 0.003; T.f.position.set(T.x, 0, T.z); T.f.scale.set(w, Math.max(0.001, h), w); T.f.rotation.set(0.14 * Math.sin(t * 4.1 + T.ph), t * 0.6 + T.ph, 0.16 * Math.sin(t * 5.2 + T.ph * 1.3)); }
      for (const Lk of SX.licks) { const u = (t * 1.25 + Lk.ph) % 1, on = k > 0.6; Lk.f.visible = on; if (!on) continue; const s = (1 - u) * (k - 0.55) * 2.2; Lk.f.position.set(Lk.x * (1 + u), 0.08 * k + u * 0.09 * k, Lk.z); Lk.f.scale.set(0.011 * s, Math.max(0.001, 0.04 * s), 0.011 * s); Lk.f.material.opacity = 0.85 * (1 - u); }
      SX.halo.material.opacity = 0.42 * k; SX.halo.scale.setScalar(0.1 + 0.09 * k); SX.fireLight.intensity = 0.9 * k * (0.9 + 0.1 * Math.sin(t * 17));
    };
    const cfSmokeTick = (t, dt) => {          // 烟团：沿着路一团团飘；越到后面越大、越淡
      const k = SX.smokeK, on = k > 0.01; if (!on) { for (const P of SX.puffs) P.p.visible = false; return; }
      SX.smT += dt * (0.09 + 0.07 * SX.darkK);
      const c0 = 0x80848b, cDark = 0x4a4d53, col = new THREE.Color(c0).lerp(new THREE.Color(cDark), SX.darkK);
      for (const P of SX.puffs) { const u = (SX.smT * P.sp + P.ph) % 1, s = u * SX.reachK; SMOKE_PATH.getPointAt(Math.min(1, s), _v); if (s < 0.25) _v.y += 0.07 * SX.fireK * (1 - s / 0.25);          // 着火时烟从火苗尖上冒出来
        const spread = 0.008 + 0.03 * u; _v.x += P.ox * spread; _v.z += P.oz * spread * 0.8; _v.y += (P.oy - 0.5) * spread * 0.5 + 0.004 * Math.sin(t * 1.3 + P.ph * 9);
        const sz = (0.012 + 0.036 * u) * (0.55 + 0.45 * k) * (1 + 0.35 * SX.darkK);
        const fade = Math.min(1, u * 8) * Math.pow(1 - u, 0.8) * (SX.reachK < 0.6 ? (1 - u) : 1);
        P.p.visible = true; P.p.position.copy(_v); P.p.scale.set(sz * 3.0, sz * 2.5, 1); P.p.material.opacity = Math.min(1, 1.25 * k * fade); P.p.material.color.copy(col); }
    };
    // 一手提瓶，一手扶喷嘴。喷流从喷嘴末端沿软管的末段方向指向锅。
    const cfHoseTick = (active) => {
      const h = SX.hose, E = SX.ext;
      if (!active) {
        if (h.geometry !== SX.restHose) { h.geometry.dispose(); h.geometry = SX.restHose; }
        SX.nozzle.position.set(0.012, 0.012, 0.01); SX.hoseDir = null;
        return;
      }
      const palm = E.worldToLocal(wpos(A().hand[0], 0, -0.014 * PH_, 0));
      const target = E.worldToLocal(TH.localToWorld(cfV(HOB.x, HOB.y + 0.03, HOB.z)));
      const dir = target.sub(palm).normalize(), tip = palm.clone().addScaledVector(dir, 0.007);
      if (SX.hoseDir && tip.distanceToSquared(SX.nozzle.position) < 1e-7 && SX.hoseDir.dot(dir) > 0.999) return;
      const bend = SX.hosePort.clone().lerp(palm, 0.48); bend.y -= 0.022;
      const path = new THREE.CatmullRomCurve3([SX.hosePort, bend, palm.clone().addScaledVector(dir, -0.009), palm, tip]);
      if (h.geometry !== SX.restHose) h.geometry.dispose();
      h.geometry = new THREE.TubeGeometry(path, 16, 0.0016, 6, false);
      SX.nozzle.position.copy(tip); SX.hoseDir = dir;
    };
    const cfExtTick = (t, dt) => {          // 灭火器在哪：拿在 Allen 手里（瓶口朝锅），或者放在地上
      const E = SX.ext, F = A();
      if (SX.extHeld && F.root.visible) { E.rotation.set(0, F.root.rotation.y, 0); E.rotateX(0.9 * Math.min(1, SX.sprayK + 0.3));
        const grip = toTH(F.hand[1], 0, -0.014 * PH_, 0);
        grip.sub(_v.set(0, 0.062, 0.004).applyQuaternion(E.quaternion)); E.position.lerp(grip, Math.min(1, dt * 18)); }
      else { E.position.lerp(SX.extPos, Math.min(1, dt * 10)); E.rotation.x *= 1 - Math.min(1, dt * 8); E.rotation.z = 0; }
      { const ap = SX.pc.apt; E.visible = ap.g.visible; E.scale.setScalar(Math.max(0.001, Math.min(1, ap.g.scale.y))); }          // 跟着屋子一起长出来
      // 喷：从喷嘴到锅里一道白色的锥
      const k = SX.sprayK; cfHoseTick(SX.extHeld && k > 0.01); SX.spray.visible = k > 0.01; for (const P of SX.sprayPuffs) P.p.visible = k > 0.01;
      if (k > 0.01) { E.updateMatrixWorld(true); SX.nozzle.getWorldPosition(_v); TH.worldToLocal(_v); _w.set(HOB.x, HOB.y + 0.03, HOB.z); const d = _w.distanceTo(_v);
        SX.spray.position.copy(_v); SX.spray.lookAt(TH.localToWorld(_w.clone())); SX.spray.scale.set(0.03 * k, 0.03 * k, d); SX.spray.material.opacity = 0.62 * k;
        for (const P of SX.sprayPuffs) { const u = (t * 2.2 + P.ph) % 1; P.p.position.lerpVectors(_v, _w, u); P.p.position.x += P.ox * 0.02 * u; P.p.position.z += P.oz * 0.02 * u; P.p.position.y += 0.012 * u; const z = 0.012 + 0.06 * u; P.p.scale.set(z, z * 0.85, 1); P.p.material.opacity = Math.min(1, 1.3 * k * (1 - u * 0.5)); } }
    };
    const cfPourTick = (dt) => {          // 倒油：拿起油瓶 → 举到锅上方倾斜 → 放回去
      const P = SX.pour, B = SX.bottle, rest = cfV(-0.215, ITOP, -0.047); SX.cap.visible = !P; if (!P) { B.visible = SX.pc.apt.g.visible; B.scale.setScalar(Math.max(0.001, Math.min(1, SX.pc.apt.g.scale.y))); B.position.copy(rest); B.rotation.set(0, 0, 0); SX.pourS.visible = false; return; }
      P.t += dt; const u = P.t, F = J(); B.visible = true;
      const up = clamp01(u / 0.28), tilt = clamp01((u - 0.28) / 0.23) * (1 - clamp01((u - 1.05) / 0.25)), back = clamp01((u - 1.3) / 0.39);
      const above = cfV(HOB.x + 0.031, ITOP + 0.052, HOB.z - 0.014); B.position.lerpVectors(rest, above, ease(up)).lerp(rest, ease(back)); B.rotation.set(0, 0, 2.1 * ease(tilt));
      F.pointT = toTH(B, 0.005, 0.017, 0); F.pointI = 1; F.pz = { point: 1, lean: 0.4 };
      SX.pourS.visible = tilt > 0.6; if (SX.pourS.visible) { const mouth = B.localToWorld(cfV(0, 0.044, 0)); TH.worldToLocal(mouth); const bot = cfV(mouth.x, HOB.y + 0.012, mouth.z), len = Math.max(0.001, mouth.y - bot.y); SX.pourS.position.set(mouth.x, (mouth.y + bot.y) / 2, mouth.z); SX.pourS.scale.set(1, len, 1); SX.oilTo = 1; }
      if (u > 1.70) { SX.pour = null; F.pointT = null; F.pz = {}; }
    };
    const cfLieTick = (dt) => {          // 扑倒、打滚、坐起来
      const F = J(), H = PH_;
      if (SX.lie) { const L = SX.lie; L.t += dt; const a = clamp01(L.t / 0.3), b = clamp01((L.t - 0.25) / 0.4);
        F.ride = true; F.root.position.x = cfL(L.x0, L.x1, ease(a)); F.root.position.z = cfL(L.z0, L.z1, ease(a)); F.yaw = null; F.root.rotation.y = cfL(F.root.rotation.y, -Math.PI / 2, Math.min(1, dt * 14));
        F.root.rotation.x = -Math.PI / 2 * ease(b); F.root.position.y = FL + 0.046 * H * ease(b); F.pz = b < 1 ? { crouch: 0.4 * (1 - b) } : {};
        if (SX.roll) { const R = SX.roll; R.t += dt; const k = clamp01(R.t / 1.5), ang = ease(k) * Math.PI * 4; F.rollG.rotation.y = ang; F.root.position.z = cfL(R.z0, R.z1, ease(k)); if (k > 0.55) { SX.shirtTo = 0; SX.scorchTo = 1; } }
        if (b >= 1) { for (const i of [0, 1]) { F.sh[i].rotation.set(0.1, 0, (i ? 1 : -1) * 0.25); F.el[i].rotation.set(-0.2, 0, 0); } } }
      if (SX.rise) { const R = SX.rise; R.t += dt; const k = ease(clamp01(R.t / 0.55)), l = 0.235 * Math.cos(-1.5) + 0.232 * Math.cos(-1.42), sitY = FL - 0.045 * H - (0.467 - l) * H;          // 从躺着坐起来：上身抬起，腿伸在前面
        F.ride = true; F.root.rotation.x = -Math.PI / 2 * (1 - k); F.root.position.x = cfL(-0.322, CFP.jSit[0], k); F.root.position.y = cfL(FL + 0.046 * H, sitY, k); F.pz = {};
        for (const i of [0, 1]) { F.thigh[i].rotation.x = -1.5 * k; F.shin[i].rotation.x = 0.08 * k; }
        if (R.t >= 0.55) { SX.rise = null; SX.sit = SX.sitTo = 1; F.ride = false; F.root.rotation.x = 0; cfPose(F, { sit: 1, raise: 0.6 }); F.lookTo = -1.5; } }
      // 坐在地上：腿伸直，身子落到地板上
      SX.sit = damp(SX.sit, SX.sitTo, 3.5, dt); if (!SX.rise && !SX.lie) F.baseY = SX.sit > 0.01 ? FL - 0.045 * H * SX.sit : STAND_Y;

    };
    // 躺下、滚动和坐地时，最低点会在头、肩、手、鞋之间移动。
    const cfFloorMatrix = new THREE.Matrix4(), cfMeshMatrix = new THREE.Matrix4();
    const cfGroundBody = (F) => {
      F.root.updateWorldMatrix(true, true);
      cfFloorMatrix.copy(TH.matrixWorld).invert();
      let lowest = Infinity;
      for (const m of F.contact) {
        const e = cfMeshMatrix.multiplyMatrices(cfFloorMatrix, m.matrixWorld).elements;
        const geo = m.geometry;
        if (!geo.boundingBox) geo.computeBoundingBox();
        const { min, max } = geo.boundingBox;
        const bound = e[13] + e[1] * (e[1] > 0 ? min.x : max.x)
          + e[5] * (e[5] > 0 ? min.y : max.y) + e[9] * (e[9] > 0 ? min.z : max.z);
        if (bound >= lowest) continue;
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          lowest = Math.min(lowest, e[13] + e[1] * pos.getX(i) + e[5] * pos.getY(i) + e[9] * pos.getZ(i));
        }
      }
      F.root.position.y += FL - lowest;
    };
    const sxUpdate = (t, dt, dtR) => {
      // 进出场
      for (const F of SX.pops) { const p = F.pop; if (!p) { SX.pops.delete(F); continue; } p.t += dtR / (p.out ? 0.45 : 0.5); const k = clamp01(p.t);
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, 1 - ease(k))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.pop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k))); if (k >= 1) { F.pop = null; SX.pops.delete(F); } } }
      // 走、跑
      for (let i = SX.movers.length - 1; i >= 0; i--) { const F = SX.movers[i], w = F.mv; if (!w) { SX.movers.splice(i, 1); F.walking = false; continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), u = ease(k) * 0.3 + k * 0.7, d = u * w.L; let j = 1; while (j < w.cum.length - 1 && w.cum[j] < d) j++;
        const a = w.P[j - 1], b = w.P[j], f = clamp01((d - w.cum[j - 1]) / Math.max(1e-6, w.cum[j] - w.cum[j - 1]));
        F.root.position.x = a.x + (b.x - a.x) * f; F.root.position.z = a.z + (b.z - a.z) * f; F.walking = k < 1 && w.L > 0.02;
        if (F.walking) { const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 1e-8) { const tgt = Math.atan2(dx, dz), dd = Math.atan2(Math.sin(tgt - F.root.rotation.y), Math.cos(tgt - F.root.rotation.y)); F.root.rotation.y += dd * Math.min(1, dt * 12); F.yaw = null; } }
        if (k >= 1) { F.mv = null; F.walking = false; SX.movers.splice(i, 1); if (w.face) cfTurn(F, w.face[0], w.face[1]); if (w.then) w.then(F); } }
      // 人：转身、姿势、走路的腿
      for (const F of SX.all) {
        if (F.yaw != null) { const dd = Math.atan2(Math.sin(F.yaw - F.root.rotation.y), Math.cos(F.yaw - F.root.rotation.y)); F.root.rotation.y += dd * Math.min(1, dt * 6); if (Math.abs(dd) < 0.002) F.yaw = null; }
        if (!F.root.visible) continue;
        const run = F.walking && F.mv?.run, fast = F.walking && F.mv?.fast;
        if (F === SX.J && (SX.lie || SX.rise)) { poseTick(F, t, dt); continue; }
        poseTick(F, t, dt);
        if (F.walking) { walkLegs(F, t * (run ? 17 : fast ? 12 : 9), run ? 1.5 : fast ? 1.1 : 0.9); if (run) F.spine.rotation.x = 0.28; }
        if (F === SX.J && SX.sit > 0.01 && !SX.lie && !SX.rise) { const s = SX.sit; for (const i of [0, 1]) { F.thigh[i].rotation.x = cfL(F.thigh[i].rotation.x, -1.5, s); F.shin[i].rotation.x = cfL(F.shin[i].rotation.x, 0.08, s); } F.root.position.y = F.baseY - (0.467 - (0.235 * Math.cos(-1.5) + 0.232 * Math.cos(-1.42))) * F.H * s; }
      }
      // 切鸡肉：拿刀的手一下下往下切
      if (SX.chop) { const F = J(); F.pointT = cfV(BOARD.x + 0.004, ITOP + 0.012 + 0.012 * Math.max(0, Math.sin(t * 9)), BOARD.z + 0.004); F.pointI = 0; }
      // 看自己发红的手臂：小臂抬到胸前
      if (SX.armUp > 0 && !SX.lie) { const F = J(); F.pointT = toTH(F.root, -0.012 * 0 - 0.02 * PH_, 0.6 * PH_, 0.16 * PH_); F.pointI = 0; F.pz.point = 1; }
      { const B = SX.book, F = J(); if (SX.bookHeld && F.root.visible) { F.root.updateMatrixWorld(true); _v.set(0, 0.7 * PH_, 0.17 * PH_); F.root.localToWorld(_v); TH.worldToLocal(_v); B.position.lerp(_v, Math.min(1, dt * 12)); B.rotation.order = 'YXZ'; B.rotation.set(-0.9, F.root.rotation.y, 0); B.scale.setScalar(Math.max(0.001, F.root.scale.x)); }
        else { B.position.lerp(BOOK0, Math.min(1, dt * 5)); B.rotation.x *= 1 - Math.min(1, dt * 6); B.rotation.y += (0.12 - B.rotation.y) * Math.min(1, dt * 6); B.scale.setScalar(Math.max(0.001, Math.min(1, SX.pc.apt.g.scale.y))); } }          // 菜谱：拿在手里，或者放在后面的台面上
      if (SX.handA) { const h = SX.handA; h.t += dt; const F = A(); F.pointT = h.a.clone().lerp(h.b, ease(clamp01(h.t / h.dur))); F.pointI = 0; }          // Allen 的手从水龙头移向灭火器
      cfPourTick(dt); cfLieTick(dt);
      if (SX.lie || SX.rise || SX.sit > 0.01) {
        if (dt || SX.groundedY == null) { cfGroundBody(J()); SX.groundedY = J().root.position.y; }
        else J().root.position.y = SX.groundedY;
      } else SX.groundedY = null;
      // 门、油、灶火、烟、火、衬衫、灭火器、水、手臂
      SX.doorK = damp(SX.doorK, SX.doorTo, 3, dt); SX.doorJ.rotation.y = -1.35 * ease(clamp01(SX.doorK));
      SX.oilK = damp(SX.oilK, SX.oilTo, 2.2, dt); SX.oil.scale.setScalar(Math.max(0.001, SX.oilK)); SX.oil.visible = SX.oilK > 0.01;
      SX.heatK = damp(SX.heatK, SX.heatTo, 0.35, dt); SX.oilM.color.setRGB(0.84 - 0.18 * SX.heatK, 0.68 - 0.24 * SX.heatK, 0.29 - 0.12 * SX.heatK); SX.oilM.userData.base.copy(SX.oilM.color); SX.oil.rotation.z = t * 0.4 * SX.heatK;
      SX.burnK = damp(SX.burnK, SX.burnTo, 5, dt); SX.knob.rotation.y = -1.2 * SX.burnK; SX.burner.visible = SX.burnK > 0.02; if (SX.burner.visible) for (const [i, f] of SX.bTongues.entries()) f.scale.set(0.0035 * SX.burnK, (0.006 + 0.002 * Math.sin(t * 23 + i)) * SX.burnK, 0.0035 * SX.burnK);
      SX.smokeK = damp(SX.smokeK, SX.smokeTo, 0.6, dt); SX.reachK = damp(SX.reachK, SX.reachTo, 0.5, dt); SX.darkK = damp(SX.darkK, SX.darkTo, 1.2, dt); cfSmokeTick(t, dt);
      SX.fireK = SX.fireTo > SX.fireK ? damp(SX.fireK, SX.fireTo, 4, dt) : Math.max(SX.fireTo, SX.fireK - dt * (SX.fireTo === 0 && SX.sprayK > 0.2 ? 1.1 : 0.5)); cfFlames(t, SX.fireK);
      if (SX.jumpT >= 0) { SX.jumpT += dt; const k = clamp01(SX.jumpT / 0.45), F = J(); F.root.updateMatrixWorld(true); const a = cfV(HOB.x + 0.01, HOB.y + 0.07, HOB.z), b = toTH(SX.shirtFire, 0, 0, 0); _v.lerpVectors(a, b, k); _v.y += Math.sin(k * Math.PI) * 0.035;
        SX.jumpF.visible = k < 1; SX.jumpF.position.copy(_v); SX.jumpF.scale.set(0.009, 0.03, 0.009); SX.jumpF.rotation.set(0, 0, -1.2 * Math.sin(k * Math.PI)); if (k >= 1) { SX.jumpT = -1; SX.shirtTo = 1; } }
      else SX.jumpF.visible = false;
      SX.shirtK = damp(SX.shirtK, SX.shirtTo, SX.shirtTo > SX.shirtK ? 8 : 3, dt); SX.shirtFire.visible = SX.shirtK > 0.02;
      if (SX.shirtFire.visible) for (const T of SX.sTongues) { const n = 0.8 + 0.2 * Math.sin(t * 11 + T.ph); T.f.scale.set(T.w * SX.shirtK, Math.max(0.001, T.h * SX.shirtK * n), T.w * SX.shirtK); T.f.rotation.set(0.2 * Math.sin(t * 6 + T.ph), 0, 0.25 * Math.sin(t * 7 + T.ph)); }
      SX.scorchK = damp(SX.scorchK, SX.scorchTo, 2, dt); SX.scorch.visible = SX.scorchK > 0.05;
      SX.sprayK = damp(SX.sprayK, SX.sprayTo, 5, dt); cfExtTick(t, dt);
      SX.waterK = damp(SX.waterK, SX.waterTo, 4, dt); SX.water.visible = SX.waterK > 0.02; if (SX.water.visible) { const len = SPOUT.y - (ITOP + 0.002); SX.water.position.set(SPOUT.x, SPOUT.y - len / 2, SPOUT.z); SX.water.scale.set(SX.waterK, 1, SX.waterK); }
      SX.armK = damp(SX.armK, SX.armTo, 1.5, dt); { const m = J().armM; m.color.setRGB(0.933 - 0.04 * SX.armK, 0.776 - 0.25 * SX.armK, 0.651 - 0.25 * SX.armK); m.userData.base.copy(m.color); }
    };
    // 这几处一个动作紧接另一个，通用的词尾停留时间已经会演到下一拍。
    // 用相同的朗读时间线定格；继续读也从这张词卡所见的时刻开始。
    const LESSON_VIZ = (name) => {
      if (name !== 'beforeBeat' || SX.fromSurface || S.mode !== 'freeze') return;
      const card = WC.live, i = card?.p, next = entOf(i)?.before;
      if (!Number.isInteger(next)) return;
      const stop = startOf(next) - 0.08;
      if (Math.abs(S.readPos - stop) > 0.025) {
        const quiet = QUIET;
        try { QUIET = true; seekTo(stop, 'stop'); tapPiece(i); }
        finally { QUIET = quiet; }
        return;
      }
      // 共用按钮负责从动作开头重播，这里只收紧本次重播的终点。
      card.el.querySelector('.wc-b1')?.addEventListener('click', () => {
        if (S.stopT > 0) S.stopT = Math.min(S.stopT, stop);
      });
    };
    const LESSON_ENTS = () => ({          // 画面里能点、能亮的东西
      james: [SX.J.root], allen: [SX.A.root], jamesRef: [SX.J.root], allenRef: [SX.A.root], both: [SX.J.root, SX.A.root],
      city: SX.pc.city.g.children.slice(), selves: [SX.J.root, SX.A.root, SX.book, SX.laundry], things: [SX.book, SX.laundry],
      oil: [SX.oil], pan: [SX.pan], panOil: [SX.pan, SX.oil], oilPan: [SX.pan, SX.oil], whileCooking: [SX.J.root, SX.chicken, SX.board, SX.oil, SX.pan], leavingOil: [SX.J.root, SX.pan, SX.oil], oilPour: [SX.J.root, SX.bottle, SX.oil],
      stove: [SX.hob, SX.knob], burner: [SX.burner], jStove: [SX.J.root, SX.knob, SX.hob], chicken: [SX.chicken], jChicken: [SX.J.root, SX.chicken, SX.board],
      door: [SX.door], tv: [SX.tvScreen], living: [SX.lFloor, SX.rug], kitchen: [SX.kFloor, SX.islandTop], floor: [SX.kFloor],
      smoke: SX.puffs.map((P) => P.p), flames: [SX.fire], shirtFire: [SX.shirtFire], jShirtFire: [SX.J.root, SX.shirtFire], jPan: [SX.J.root, SX.pan], shirt: [SX.J.torso, ...SX.J.sleeves],
      tap: [SX.tap], aTap: [SX.A.root, SX.tap], ext: [SX.ext], aExt: [SX.A.root, SX.ext], water: [SX.water], jWater: [SX.J.root, SX.water], arm: SX.J.fores.slice(),
    });

    // 锅沿围住油，水流穿过前臂，衣服贴着人。按看得见的表面拾取，
    // 同一表面的名字仍由当前段落已读到的原词决定。
    function cfInstallSurfacePick(pc) {
      const surfaces = [];
      for (const root of [pc.apt.g, pc.city.g, SX.J.root, SX.A.root, SX.ext, SX.bottle,
                          SX.fire, SX.burner, SX.jumpF, SX.pourS, SX.water]) {
        root.traverse(m => { if (m.isMesh && !m.userData.lbwHull) surfaces.push(m); });
      }
      const entities = LESSON_ENTS();
      const owners = new Map();
      for (const [key, para] of Object.entries(ENTMAP)) {
        const roots = new Map();
        for (const name of para.pick) for (const obj of entities[name]) {
          if (!roots.has(obj)) roots.set(obj, []);
          roots.get(obj).push(name);
        }
        owners.set(key, roots);
      }
      const sharedDown = SELF.pointer.down;
      SELF.pointer.down = (ray) => {
        if (!ready || EXP.on || !S.L.wcard) return sharedDown(ray);
        const hits = [];
        for (const m of surfaces) {
          if (!shown(m) || !m.material.visible || m.material.opacity < 0.08) continue;
          THREE.Mesh.prototype.raycast.call(m, ray, hits);
        }
        if (!hits.length) return sharedDown(ray);
        const hit = hits.reduce((near, h) => h.distance < near.distance ? h : near);
        const roots = owners.get(CUR);
        for (let obj = hit.object; obj; obj = obj.parent) {
          const i = roots?.get(obj)?.map(name => entWord(name)).find(index => index != null);
          if (i == null) continue;
          LASTCAM = ray.camera || LASTCAM;
          if (S.mode === 'play') pause();
          SX.fromSurface = true;
          try { tapPiece(i); } finally { SX.fromSurface = false; }
          return true;
        }
        if (OV.tap || OV.sel) clearTap();
        return true;
      };
    }
