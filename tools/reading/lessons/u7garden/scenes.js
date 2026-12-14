    // ── The Secret Garden（八下 Unit 7 Section B 1b）：一个想法——“一道墙、一扇门，颜色回到花园里”。
    //   台面只取故事发生的那一角：前景一道带门的花园墙，墙里是那座花园，远处是克雷文先生那座大房子。全课一个取景，人做得够大（孩子高 0.2，约占画面高度的四分之一）。
    //   雾灰里只有花园的玫瑰和玛丽的红帽子是红的：花园死了，玫瑰是灰枝；孩子们修它，叶子回来；科林站起来，第一批玫瑰开；姑父回来，满园都开了——和第 2 段开头“它从前的样子”一样。
    //   1 草地铺开，大房子立起来；玛丽（黑衣、红帽子、抱着胳膊）站在前面；她提着箱子走到台阶前，台阶上站着驼背的姑父；说到 huge 房子两翼往两边展开；姑父提包走掉；
    //     玛丽一个人坐在前面的石凳上，托着下巴；天黑，窗子亮了几扇，她拿着蜡烛站在门口，侧着头听，左右找
    //   2 玛丽听人说起花园：花园在她面前长出来，玫瑰满开，姑妈坐在树下的石凳上；姑妈淡去、玫瑰谢成灰枝；姑父站在花园门口捂着脸；墙和门立起来，门关上，他锁门、把钥匙埋在门前，走了；
    //     常春藤爬满门和墙，荆棘长满花园（十年）；一天早上玛丽走来，一只知更鸟在刨开的土上跳，她蹲下捡起钥匙；风把常春藤吹开，门露出来，钥匙一转门开了；
    //     前面的墙降下去，玛丽走进花园，转过身来又惊又喜；荆棘、灰枝：没人照料，荒得厉害
    //   3 门外来了迪肯，玛丽走出去跟他说悄悄话，领他进来；迪肯跪在玫瑰前一摸，枝上冒出绿芽；两人跪着拔草，荆棘退下去，叶子回来；
    //     天黑，玛丽拿着蜡烛听；宅子右侧的窗亮起，窗边展开科林的卧室，挂毯掀开，她走进去，床上坐着瘦弱的科林，墙上是他母亲（就是第 2 段的姑妈）的画像；床边一把轮椅没人坐；
    //     迪肯也来了，两人给他讲花园，他笑了；天亮，科林坐上轮椅，迪肯推着他从门里进花园，玛丽竖起手指：嘘
    //   4 科林坐在轮椅上，叶子更多了；风吹过，花瓣飘，他张开手吸气，玫瑰开了几朵；他撑着扶手站起来——第一次；两个朋友欢呼；三个人在花园里一起；天黑天亮两回，玫瑰一天比一天多
    //   5 姑父提着包回来，走向花园门；科林从门里走出来、跑起来，扑到他面前；姑父大吃一惊；满园的玫瑰一下子都开了，和第 2 段开头一样
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.47;
    const SX = { pops: new Set(), movers: [] };
    const sgV = (x, y, z) => new V3(x, y, z);
    const sgInk = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const sgOff = (o) => { o.traverse((m) => { m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; }); return o; };
    const sgBasic = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, toneMapped: false });
    // ── 位置（台面 0.88 × 0.68）
    const GZ0 = -0.245, GZ1 = 0.06, GX = 0.42;          // 花园：后墙、前墙、两侧
    const HZ = -0.3;          // 大房子的正面
    const ROSE = [[-0.19, -0.07], [0.2, -0.155], [0.31, -0.15]];          // 三丛玫瑰
    const BEN2 = sgV(-0.04, 0, -0.185), BEN1 = sgV(0.17, 0, 0.15);          // 花园深处的石凳（前面没有东西挡着）；第 1 段房前的石凳
    const chairStop = sgV(0.18, 0, -0.045);
    const chairYaw = 0.18;
    const DOOR = sgV(0, 0, GZ1), KEYP = sgV(-0.035, 0, 0.165);          // 花园门；钥匙埋的地方
    // 卧室背靠宅邸右翼，窗的坐标对应右翼第二列楼上的窗。前壁剖开，能看见床和门槛。
    const roomWindow = sgV(0.32375, 0.175, HZ + 0.0105);
    const ROOM = { x0: 0.004, x1: 0.474, z0: -0.287, z1: -0.025, tap: 0.421,
      bed: sgV(0.094, 0, -0.142), chair: sgV(0.206, 0, -0.092) };
    // ── 地面：一块草地，前面一条碎石路
    const sgLawn = () => {
      const tex = canvasTex(1024, 792, (x, w, h) => {
        x.fillStyle = '#b4baa6'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${70 + (i % 7) * 6},${88 + (i % 5) * 7},${60},${0.05 + (i % 9) * 0.012})`; x.fillRect((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 3), 2 + (i % 4)); }
        const y0 = h * 0.62, y1 = h * 0.86; x.fillStyle = '#cbc6b8'; x.fillRect(0, y0, w, y1 - y0);
        for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${110 + (i % 5) * 10},${104 + (i % 5) * 9},${92},0.35)`; x.beginPath(); x.arc((i * 131.7) % w, y0 + ((i * 53.3) % (y1 - y0)), 1 + (i % 3) * 0.7, 0, 7); x.fill(); }
      });
      const g = new THREE.Group(); mesh(new THREE.BoxGeometry(0.88, 0.012, 0.68), envM(0x9fa595, 0.9), g, 0, -0.0065, -0.02);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.68), envM(0xffffff, 0.9, { map: tex })); pl.rotation.x = -Math.PI / 2; pl.position.set(0, 0.0002, -0.02); pl.receiveShadow = true; pl.raycast = () => {}; pl.userData.noFrame = true; g.add(pl);
      return g;
    };
    // ── 大房子：正中一栋，两翼藏在后面，说到 huge 往两边展开
    const sgHouse = () => {
      const g = new THREE.Group(), st = envM(0xbab6ad, 0.92), rf = envM(0x5b5e64, 0.85), win = envM(0x4b5058, 0.6), trim = envM(0xd8d4ca, 0.85);
      const block = (par, w, h, d, x, z, nCol, rows) => {
        mesh(new THREE.BoxGeometry(w, h, d), st, par, x, h / 2, z);
        const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 0.006, 0); sh.lineTo(w / 2 + 0.006, 0); sh.lineTo(w / 2 - 0.03, 0.06); sh.lineTo(-w / 2 + 0.03, 0.06); sh.closePath();
        const rg = new THREE.ExtrudeGeometry(sh, { depth: d + 0.012, bevelEnabled: false }); rg.translate(0, 0, -(d + 0.012) / 2); mesh(rg, rf, par, x, h, z);
        mesh(new THREE.BoxGeometry(w + 0.008, 0.008, d + 0.008), trim, par, x, h, z);
        for (let r = 0; r < rows.length; r++) for (let c = 0; c < nCol; c++) { const wx = x - w / 2 + (c + 0.5) * (w / nCol); if (rows[r] < 0.12 && Math.abs(wx) < 0.05 && par === g) continue; mesh(new THREE.BoxGeometry(0.03, 0.056, 0.004), win, par, wx, rows[r], z + d / 2 + 0.002); mesh(new THREE.BoxGeometry(0.036, 0.006, 0.008), trim, par, wx, rows[r] - 0.031, z + d / 2 + 0.003); }
        for (const cx of [-w * 0.3, w * 0.3]) mesh(new THREE.BoxGeometry(0.022, 0.05, 0.022), st, par, x + cx, h + 0.065, z - d * 0.1);
      };
      block(g, 0.46, 0.3, 0.07, 0, HZ, 7, [0.1, 0.2]);
      SX.wings = [];
      for (const s of [-1, 1]) { const j = joint(g, s * 0.1, 0, 0); block(j, 0.25, 0.25, 0.07, s * 0.125, HZ - 0.03, 4, [0.085, 0.175]); SX.wings.push({ j, s }); }
      mesh(new THREE.BoxGeometry(0.1, 0.13, 0.012), trim, g, 0, 0.065 + 0.051, HZ + 0.036);          // 门框
      SX.hDoor = []; const dm = envM(0x4a3a2e, 0.7);
      for (const s of [-1, 1]) { const hj = joint(g, s * 0.04, 0.051, HZ + 0.048); mesh(new THREE.BoxGeometry(0.04, 0.095, 0.006), dm, hj, -s * 0.02, 0.0475, 0); SX.hDoor.push({ hj, s }); }
      SX.hLight = new THREE.Mesh(new THREE.PlaneGeometry(0.078, 0.094), sgBasic(0xffc979, 0)); SX.hLight.position.set(0, 0.051 + 0.047, HZ + 0.0428); sgOff(SX.hLight); g.add(SX.hLight);          // 门里的烛光
      SX.glows = [];          // 夜里亮起来的几扇窗
      for (const [x, y, z] of [[-0.131, 0.2, HZ], [0.197, 0.1, HZ], [0.066, 0.2, HZ], [-0.386, 0.175, HZ - 0.03], [0.324, 0.085, HZ - 0.03]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.056), sgBasic(0xffcf86, 0)); m.position.set(x, y, z + 0.0405 + (z < HZ ? 0 : 0)); sgOff(m); m.userData.wing = z < HZ ? (x < 0 ? 0 : 1) : -1; m.userData.x0 = x; SX.glows.push(m); TH.add(m); }
      return g;
    };
    const sgSteps = () => { const g = new THREE.Group(), m = envM(0xc8c3b8, 0.9); for (let i = 0; i < 3; i++) mesh(new THREE.BoxGeometry(0.15 + 0.03 * i, 0.017 * (3 - i), 0.032), m, g, 0, 0.0085 * (3 - i), HZ + 0.05 + 0.03 * i); return g; };
    const sgBench = (h) => { const g = new THREE.Group(), m = envM(0xa9a59c, 0.9); mesh(new THREE.BoxGeometry(0.11, 0.012, 0.036), m, g, 0, h - 0.006, 0); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.014, h - 0.012, 0.03), m, g, s * 0.04, (h - 0.012) / 2, 0); return g; };
    // ── 花园：草、墙、老树、树下的石凳、荆棘、三丛玫瑰、后墙上的爬藤玫瑰
    const sgRoseBush = (x, z, k) => {          // 一丛玫瑰：枝（灰 → 绿褐）、叶、花（每朵各有一个开的先后）
      const g = new THREE.Group(), stem = sgInk(M(0x77716a, 0.85)), leaf = sgInk(M(0x4e7a3e, 0.75)), rose = sgInk(M(0xc42435, 0.55)), dark = sgInk(M(0x8e1a28, 0.6));
      g.position.set(x, 0, z); const R = { g, stem, leaves: [], flowers: [], mats: [stem, leaf, rose, dark] };
      for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + k, j = joint(g, 0, 0, 0); j.rotation.set(0.35 * Math.cos(a), 0, 0.35 * Math.sin(a)); const L = 0.075 + 0.02 * ((i * 3) % 4); mesh(new THREE.CylinderGeometry(0.0016, 0.0026, L, 5), stem, j, 0, L / 2, 0);
        for (let q = 0; q < 3; q++) { const lf = mesh(new THREE.IcosahedronGeometry(0.0085, 0), leaf, j, 0.004 * Math.sin(q * 2 + i), L * (0.45 + 0.22 * q), 0.004 * Math.cos(q * 2 + i)); lf.scale.set(1, 0.55, 1.3); lf.userData.th = ((i * 5 + q * 3) % 10) / 12; R.leaves.push(lf); }
        const fg = joint(j, 0, L + 0.004, 0); mesh(new THREE.SphereGeometry(0.0105, 10, 8), rose, fg).scale.set(1, 0.8, 1); const rr = mesh(new THREE.TorusGeometry(0.0085, 0.003, 6, 12), dark, fg, 0, 0.003, 0); rr.rotation.x = Math.PI / 2; fg.userData.th = ((i * 3) % 7) / 8; R.flowers.push(fg); }
      return R;
    };
    const sgGarden = () => {
      const g = new THREE.Group(), wall = envM(0x8f8b83, 0.92), cap = envM(0xa7a399, 0.9), ivy = envM(0x5a6b52, 0.85);
      const tex = canvasTex(1024, 366, (x, w, h) => {          // 墙里的草地：两块花床、从门口进来的一条小路
        x.fillStyle = '#a9b19a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(${70 + (i % 5) * 8},${92 + (i % 7) * 5},62,${0.06 + (i % 8) * 0.012})`; x.fillRect((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 2), 2 + (i % 3)); }
        x.fillStyle = '#8a8274'; for (const [cx, cy, rx, ry] of [[0.27, 0.55, 0.12, 0.2], [0.68, 0.48, 0.2, 0.2]]) { x.beginPath(); x.ellipse(cx * w, cy * h, rx * w, ry * h, 0, 0, 7); x.fill(); }
        x.fillStyle = '#c4bfb1'; x.beginPath(); x.moveTo(w * 0.47, h); x.lineTo(w * 0.53, h); x.lineTo(w * 0.52, h * 0.35); x.lineTo(w * 0.48, h * 0.35); x.fill();
      });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(2 * GX, GZ1 - GZ0), envM(0xffffff, 0.9, { map: tex })); pl.rotation.x = -Math.PI / 2; pl.position.set(0, 0.0022, (GZ0 + GZ1) / 2); pl.receiveShadow = true; pl.raycast = () => {}; pl.userData.noFrame = true; g.add(pl);
      mesh(new THREE.BoxGeometry(2 * GX + 0.03, 0.16, 0.026), wall, g, 0, 0.08, GZ0); mesh(new THREE.BoxGeometry(2 * GX + 0.04, 0.008, 0.034), cap, g, 0, 0.164, GZ0);
      for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.026, 0.16, GZ1 - GZ0), wall, g, s * GX, 0.08, (GZ0 + GZ1) / 2); mesh(new THREE.BoxGeometry(0.034, 0.008, GZ1 - GZ0 + 0.01), cap, g, s * GX, 0.164, (GZ0 + GZ1) / 2); }
      for (let i = 0; i < 46; i++) { const u = (i * 0.618) % 1, side = i % 5 === 0 ? (i % 2 ? 1 : -1) : 0, b = mesh(new THREE.IcosahedronGeometry(0.016 + (i % 3) * 0.006, 0), ivy, g);          // 墙上一片片常春藤
        if (side) b.position.set(side * (GX - 0.016), 0.03 + ((i * 0.37) % 1) * 0.12, GZ0 + 0.02 + u * (GZ1 - GZ0 - 0.04)); else b.position.set(-GX + 0.02 + u * (2 * GX - 0.04), 0.03 + ((i * 0.37) % 1) * 0.13, GZ0 + 0.016); b.scale.set(1.3, 1, 0.4); }
      // 老树：光秃的枝，叶子按季节长回来
      const bark = envM(0x5f5348, 0.9), lm = envM(0x6f8a5a, 0.85); SX.tree = joint(g, -0.31, 0, -0.18);
      mesh(new THREE.CylinderGeometry(0.016, 0.028, 0.26, 9), bark, SX.tree, 0, 0.13, 0);
      for (const [rz, ry, L, y] of [[0.75, 0.3, 0.13, 0.2], [-0.7, -0.5, 0.14, 0.22], [0.5, 2.4, 0.12, 0.24], [-0.3, 1.6, 0.1, 0.26], [0.2, -2.2, 0.11, 0.25]]) { const b = joint(SX.tree, 0, y, 0); b.rotation.set(0, ry, rz); mesh(new THREE.CylinderGeometry(0.004, 0.009, L, 6), bark, b, 0, L / 2, 0); }
      SX.leafG = joint(SX.tree, 0, 0, 0); [[0, 0.33, 0, 0.085], [-0.08, 0.3, 0.02, 0.065], [0.08, 0.31, -0.01, 0.07], [0.02, 0.39, -0.02, 0.065], [-0.05, 0.36, -0.04, 0.06], [0.07, 0.26, 0.04, 0.055], [-0.1, 0.25, -0.02, 0.05]].forEach(([x, y, z, r], i) => { const m = mesh(new THREE.IcosahedronGeometry(r, 1), i % 2 ? lm : envM(0x60794e, 0.85), SX.leafG, x, y, z); m.scale.set(1.15, 0.85, 1); });
      SX.ben2 = sgBench(0.06); SX.ben2.position.copy(BEN2); g.add(SX.ben2);
      SX.bram = joint(g, 0, 0, 0); const bm = envM(0x5c544c, 0.9);          // 荆棘、枯草：一团团缠在一起
      [[-0.05, -0.05], [-0.28, -0.04], [0.07, -0.17], [0.26, -0.03], [-0.36, -0.12], [0.36, -0.08], [-0.12, -0.21], [0.2, -0.2], [0.05, 0.0], [-0.24, 0.02]].forEach(([x, z], i) => { const t = mesh(new THREE.TorusKnotGeometry(0.018, 0.0025, 40, 4, 2 + (i % 3), 3), bm, SX.bram, x, 0.016, z); t.rotation.set(1.2 + i, i * 0.7, 0.3 * i); t.scale.set(1.2, 0.7, 1.1); });
      SX.roses = ROSE.map(([x, z], i) => { const R = sgRoseBush(x, z, i * 1.3); g.add(R.g); return R; });
      { const R = { g: joint(g, 0, 0, GZ0 + 0.018), leaves: [], flowers: [], mats: [] }, stem = sgInk(M(0x77716a, 0.85)), leaf = sgInk(M(0x4e7a3e, 0.75)), rose = sgInk(M(0xc42435, 0.55)); R.stem = stem; R.mats.push(stem, leaf, rose);          // 后墙上的爬藤玫瑰
        for (let i = 0; i < 9; i++) { const x = -0.05 + i * 0.04, y = 0.05 + ((i * 0.53) % 1) * 0.09, s = mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.1, 4), stem, R.g, x, y, 0); s.rotation.z = 0.5 * Math.sin(i * 1.7);
          for (let q = 0; q < 2; q++) { const lf = mesh(new THREE.IcosahedronGeometry(0.008, 0), leaf, R.g, x + (q ? 0.012 : -0.012), y + (q ? 0.02 : -0.015), 0.004); lf.scale.set(1, 0.6, 0.5); lf.userData.th = ((i + q * 4) % 9) / 11; R.leaves.push(lf); }
          const fg = joint(R.g, x + 0.006, y + 0.03, 0.006); mesh(new THREE.SphereGeometry(0.0095, 10, 8), rose, fg); fg.userData.th = 0.3 + ((i * 4) % 9) / 14; R.flowers.push(fg); }
        SX.roses.push(R); }
      // 花园的标签随花床和围墙定位；老树另外随花园整组升降。
      SX.gardenPlot = g;
      const garden = new THREE.Group();
      garden.add(g, SX.tree);
      return garden;
    };
    // ── 前墙和门：左右两段墙（揭开花园时降下去），中间的门洞一直立着；门上一帘常春藤
    const sgFront = () => {
      const g = new THREE.Group(), wall = envM(0x8f8b83, 0.92), cap = envM(0xa7a399, 0.9), ivyE = envM(0x5a6b52, 0.85);
      SX.low = joint(g, 0, 0, 0);
      for (const s of [-1, 1]) { const cx = s * (0.06 + (GX - 0.06) / 2); mesh(new THREE.BoxGeometry(GX - 0.06 + 0.013, 0.17, 0.028), wall, SX.low, cx, 0.085, GZ1); mesh(new THREE.BoxGeometry(GX - 0.06 + 0.02, 0.008, 0.036), cap, SX.low, cx, 0.174, GZ1); }
      SX.wallIvy = joint(SX.low, 0, 0, 0); for (let i = 0; i < 30; i++) { const s = i % 2 ? 1 : -1, u = (i * 0.618) % 1, b = mesh(new THREE.IcosahedronGeometry(0.016 + (i % 3) * 0.005, 0), ivyE, SX.wallIvy, s * (0.08 + u * (GX - 0.1)), 0.02 + ((i * 0.41) % 1) * 0.14, GZ1 + 0.016); b.scale.set(1.3, 1, 0.4); }
      for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.032, 0.245, 0.044), wall, g, s * 0.062, 0.1225, GZ1); mesh(new THREE.BoxGeometry(0.04, 0.01, 0.05), cap, g, s * 0.062, 0.25, GZ1); }
      mesh(new THREE.BoxGeometry(0.16, 0.03, 0.044), wall, g, 0, 0.235, GZ1);
      const wood = sgInk(M(0x6a4a32, 0.7)), iron = sgInk(M(0x2a2826, 0.4)); SX.doorMats = [wood, iron];
      SX.doorJ = joint(g, -0.046, 0, GZ1 + 0.004); mesh(new THREE.BoxGeometry(0.092, 0.22, 0.008), wood, SX.doorJ, 0.046, 0.11, 0); for (const y of [0.04, 0.13]) mesh(new THREE.BoxGeometry(0.094, 0.006, 0.01), iron, SX.doorJ, 0.046, y, 0);
      mesh(new THREE.SphereGeometry(0.005, 8, 6), iron, SX.doorJ, 0.08, 0.085, 0.006); mesh(new THREE.BoxGeometry(0.003, 0.008, 0.002), sgInk(M(0x111111, 0.5)), SX.doorJ, 0.08, 0.07, 0.006);          // 门把手、锁眼
      SX.doorIvy = []; const ivy = sgInk(M(0x3f5a3a, 0.8)); SX.ivyMats = [ivy];          // 门上那一帘常春藤（半掩着门）
      for (let i = 0; i < 46; i++) { const u = ((i * 0.618) % 1) - 0.5, v = (i * 0.414214) % 1, m = mesh(new THREE.CircleGeometry(0.011 + (i % 3) * 0.003, 5), ivy, SX.doorJ, 0.046 + u * 0.085, 0.211 - v * 0.18, 0.008 + (i % 4) * 0.0015); m.rotation.z = i; m.userData.u = u; m.userData.v = v; SX.doorIvy.push(m); }
      return g;
    };
    const sgKey = () => { const g = new THREE.Group(), m = sgInk(M(0xb38a2e, 0.35, { metalness: 0.5 })); SX.keyMats = [m];
      const r = mesh(new THREE.TorusGeometry(0.008, 0.0024, 6, 14), m, g, 0, 0, 0.018); void r; mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.03, 6), m, g, 0, 0, 0).rotation.x = Math.PI / 2;
      mesh(new THREE.BoxGeometry(0.002, 0.007, 0.004), m, g, 0, -0.004, -0.013); mesh(new THREE.BoxGeometry(0.002, 0.005, 0.003), m, g, 0, -0.003, -0.007); g.visible = false; TH.add(g); return g; };
    const sgRobin = () => { const g = new THREE.Group(), b = sgInk(M(0x6b5644, 0.8)), red = sgInk(M(0xd0612e, 0.7)), dk = sgInk(M(0x2a2420, 0.6));
      mesh(new THREE.SphereGeometry(0.0085, 10, 8), b, g, 0, 0.011, 0).scale.set(1, 0.9, 1.3); mesh(new THREE.SphereGeometry(0.006, 10, 8), red, g, 0, 0.011, 0.006); mesh(new THREE.SphereGeometry(0.0055, 10, 8), b, g, 0, 0.02, 0.006);
      const bk = mesh(new THREE.ConeGeometry(0.0014, 0.005, 5), dk, g, 0, 0.02, 0.012); bk.rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(0.008, 0.002, 0.009), b, g, 0, 0.014, -0.012).rotation.x = -0.4; g.visible = false; TH.add(g); return g; };
    // ── 科林的房间：地毯、墙、挂毯（藏着的门）、他母亲的画像、床、床头的蜡烛
    const sgLady = canvasTex(160, 210, (x, w, h) => { x.fillStyle = '#8c8a90'; x.fillRect(0, 0, w, h); x.fillStyle = '#e9dcc2'; x.beginPath(); x.ellipse(w / 2, h * 0.86, w * 0.36, h * 0.3, 0, 0, 7); x.fill(); x.fillStyle = '#f0d6be'; x.beginPath(); x.arc(w / 2, h * 0.36, w * 0.15, 0, 7); x.fill(); x.fillStyle = '#c9a26a'; x.beginPath(); x.arc(w / 2, h * 0.31, w * 0.17, Math.PI, 0); x.fill(); x.fillRect(w * 0.33, h * 0.3, w * 0.06, h * 0.16); x.fillRect(w * 0.61, h * 0.3, w * 0.06, h * 0.16); x.fillStyle = '#c42435'; x.beginPath(); x.arc(w * 0.42, h * 0.62, 6, 0, 7); x.fill(); });
    const sgRoom = () => {
      const g = new THREE.Group(), cx = (ROOM.x0 + ROOM.x1) / 2, W = ROOM.x1 - ROOM.x0;
      const plaster = envM(0xb9afa3, 0.94, { emissive: 0x77614e, emissiveIntensity: 0.52 });
      const wood = envM(0x6e5848, 0.88, { emissive: 0x554637, emissiveIntensity: 0.38 });
      const trim = envM(0xc9ba9f, 0.9, { emissive: 0x846f53, emissiveIntensity: 0.45 });
      const box = (w, h, d, mat, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), mat, g, x, y, z);
      const depth = ROOM.z1 - ROOM.z0, midZ = ROOM.z0 + depth / 2, backZ = ROOM.z0 + 0.02;
      box(W, 0.008, depth, wood, cx, 0.004, midZ);
      for (let i = 0; i < 10; i++) {
        box(W / 10 - 0.0012, 0.002, depth - 0.004, trim, ROOM.x0 + (i + 0.5) * W / 10, 0.008, midZ);
      }
      box(0.279, 0.002, 0.178, sgInk(M(0x84766c, 0.95)), 0.167, 0.010, -0.133);
      for (const [left, right] of [[ROOM.x0, ROOM.tap - 0.035], [ROOM.tap + 0.035, ROOM.x1]]) {
        const middle = (left + right) / 2;
        box(right - left, 0.239, 0.04, plaster, middle, 0.1195, backZ);
        box(right - left, 0.048, 0.044, wood, middle, 0.024, backZ);
        box(right - left, 0.005, 0.048, trim, middle, 0.05, backZ);
      }
      box(W, 0.01, 0.048, trim, cx, 0.24, backZ);
      for (const x of [ROOM.x0, ROOM.x1]) {
        box(0.01, 0.237, 0.105, plaster, x, 0.1185, ROOM.z0 + 0.075);
        box(0.014, 0.009, 0.106, trim, x, 0.24, ROOM.z0 + 0.075);
        box(0.01, 0.048, depth - 0.125, wood, x, 0.024, ROOM.z0 + (depth + 0.125) / 2);
      }
      // 原来发光的那一扇窗在剖开后成为室内的窗，十字窗棂和窗台保留它的位置。
      const pane = M(0xceb484, 0.8, { emissive: 0xffcd86, emissiveIntensity: 0.62 });
      const wx = roomWindow.x, wy = roomWindow.y, wz = ROOM.z0 + 0.043;
      box(0.074, 0.093, 0.008, wood, wx, wy, wz);
      box(0.061, 0.08, 0.004, pane, wx, wy, wz + 0.006);
      box(0.004, 0.082, 0.005, wood, wx, wy, wz + 0.009);
      box(0.063, 0.004, 0.005, wood, wx, wy, wz + 0.009);
      box(0.083, 0.006, 0.019, trim, wx, wy - 0.047, wz + 0.004);
      const tap = sgInk(M(0x7a5a52, 0.85)), tapB = sgInk(M(0xb89a5a, 0.8)); SX.tapJ = joint(g, ROOM.tap, 0.19, ROOM.z0 + 0.043); mesh(new THREE.BoxGeometry(0.065, 0.18, 0.004), tap, SX.tapJ, 0, -0.09, 0); mesh(new THREE.BoxGeometry(0.067, 0.006, 0.005), tapB, SX.tapJ, 0, -0.176, 0); mesh(new THREE.BoxGeometry(0.05, 0.12, 0.002), tapB, SX.tapJ, 0, -0.09, 0.0025).scale.set(1, 1, 1);          // 挂毯
      SX.tapMats = [tap, tapB];
      const fr = sgInk(M(0xb08a4a, 0.5)), pm = sgInk(M(0xffffff, 0.8, { map: sgLady })); pm.userData.inkKeepTextures = true; SX.portrait = joint(g, 0.182, 0.155, ROOM.z0 + 0.042);          // 画像：就是第 2 段坐在花园里的那位姑妈
      mesh(new THREE.BoxGeometry(0.058, 0.072, 0.004), fr, SX.portrait); mesh(new THREE.PlaneGeometry(0.048, 0.062), pm, SX.portrait, 0, 0, 0.0025); SX.portraitMats = [fr, pm];
      mesh(new THREE.BoxGeometry(0.014, 0.08, 0.004), sgInk(M(0xc98a8a, 0.8)), SX.portrait, 0.034, 0, 0.003);          // 拉到一边的玫瑰色帘子
      const bedW = sgInk(M(0x8a6a4e, 0.7)), sheet = sgInk(M(0xeeebe4, 0.85)), blanket = sgInk(M(0x8d98aa, 0.85)); SX.bedMats = [bedW, sheet, blanket];
      const B = ROOM.bed; mesh(new THREE.BoxGeometry(0.11, 0.03, 0.17), bedW, g, B.x, 0.015, B.z); mesh(new THREE.BoxGeometry(0.104, 0.014, 0.164), sheet, g, B.x, 0.037, B.z); mesh(new THREE.BoxGeometry(0.114, 0.085, 0.01), bedW, g, B.x, 0.0425, B.z - 0.088); mesh(new THREE.BoxGeometry(0.07, 0.016, 0.03), sheet, g, B.x, 0.05, B.z - 0.065);
      SX.blanket = mesh(new THREE.BoxGeometry(0.108, 0.016, 0.1), blanket, g, B.x, 0.052, B.z + 0.03);
      mesh(new THREE.BoxGeometry(0.03, 0.05, 0.03), wood, g, 0.169, 0.025, ROOM.z0 + 0.06); mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.014, 6), sgInk(M(0xf2efe6, 0.6)), g, 0.169, 0.057, ROOM.z0 + 0.06);
      SX.roomFlame = new THREE.Mesh(new THREE.ConeGeometry(0.003, 0.009, 6), sgBasic(0xffc35a)); SX.roomFlame.position.set(0.169, 0.069, ROOM.z0 + 0.06); sgOff(SX.roomFlame); g.add(SX.roomFlame);
      return g;
    };
    const sgChair = () => { const g = new THREE.Group(), w = sgInk(M(0x7a5a3c, 0.7)), dk = sgInk(M(0x2c2a28, 0.5)), cu = sgInk(M(0x8d98aa, 0.85)); SX.chairMats = [w, dk, cu];          // 木头的轮椅
      mesh(new THREE.BoxGeometry(0.058, 0.008, 0.052), w, g, 0, 0.052, 0); mesh(new THREE.BoxGeometry(0.054, 0.006, 0.048), cu, g, 0, 0.058, 0); mesh(new THREE.BoxGeometry(0.058, 0.075, 0.006), w, g, 0, 0.093, -0.027);
      for (const s of [-1, 1]) { const wh = mesh(new THREE.TorusGeometry(0.034, 0.0032, 6, 24), dk, g, s * 0.035, 0.035, -0.006); wh.rotation.y = Math.PI / 2; mesh(new THREE.BoxGeometry(0.004, 0.004, 0.05), w, g, s * 0.03, 0.075, 0); mesh(new THREE.SphereGeometry(0.008, 8, 6), dk, g, s * 0.022, 0.008, 0.026); mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.03, 5), dk, g, s * 0.022, 0.13, -0.032).rotation.x = 0.8; }
      return g; };
    // ── 人（引擎的身体，换上故事里的衣服）
    const sgPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xeccaa8, 0.62), top = mk(o.top ?? 0x34405e, 0.82), legs = mk(o.legs ?? 0x2a2c34, 0.82), shoe = mk(o.shoe ?? 0x1c1a1a, 0.5);
      const thigh = o.skirt != null ? mk(o.stock ?? 0x2a2a2e, 0.8) : legs;
      const P = body(H, { thigh, shin: thigh, foot: shoe, torso: top, upper: top, fore: o.sleeve != null ? mk(o.sleeve, 0.8) : top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x231a14, 0.9); hairCap(P, hair, o.hairK || 1);
      if (o.bob) { const b = mesh(new THREE.SphereGeometry(0.054 * H, 14, 10), hair, P.head, 0, -0.012 * H, -0.018 * H); b.scale.set(1.18, 1.0, 1.0); }
      if (o.long) { const b = mesh(new THREE.SphereGeometry(0.05 * H, 14, 10), hair, P.head, 0, -0.035 * H, -0.03 * H); b.scale.set(1.15, 1.45, 0.75); }
      if (o.bun) mesh(new THREE.SphereGeometry(0.026 * H, 10, 8), hair, P.head, 0, 0.04 * H, -0.055 * H);
      if (o.curly) for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; mesh(new THREE.SphereGeometry(0.022 * H, 8, 6), hair, P.head, Math.cos(a) * 0.045 * H, 0.04 * H + Math.sin(i * 1.7) * 0.01 * H, Math.sin(a) * 0.04 * H - 0.008 * H); }
      if (o.grey) { const gm = mk(0x8a8a8a, 0.9); for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.016 * H, 8, 6), gm, P.head, s * 0.05 * H, 0.012 * H, -0.01 * H); }          // 鬓角的白发
      if (o.hat != null) { const hm = mk(o.hat, 0.7); mesh(new THREE.CylinderGeometry(0.078 * H, 0.078 * H, 0.007 * H, 22), hm, P.head, 0, 0.05 * H, -0.012 * H).rotation.x = -0.38; mesh(new THREE.CylinderGeometry(0.05 * H, 0.057 * H, 0.045 * H, 18), hm, P.head, 0, 0.072 * H, -0.02 * H).rotation.x = -0.38; }          // 宽檐帽
      if (o.skirt != null) { const sk = (P.skirt = joint(P.hips, 0, 0.07 * H, 0)); mesh(skirtGeo(H, 0, 0.068, o.longSkirt ? 0.14 : 0.115, o.longSkirt ? 0.56 : 0.26, 0.035), mk(o.skirt, 0.75, { side: THREE.DoubleSide }), sk); }
      if (o.collar != null) mesh(new THREE.TorusGeometry(0.026 * H, 0.008 * H, 6, 14), mk(o.collar, 0.8), P.spine, 0, 0.312 * H, 0.004 * H).rotation.x = Math.PI / 2;
      if (o.coat != null) { const c = mesh(new THREE.CylinderGeometry(0.075 * H, 0.1 * H, 0.26 * H, 14, 1, true), mk(o.coat, 0.82, { side: THREE.DoubleSide }), P.spine, 0, 0.02 * H, 0); c.scale.set(1, 1, 0.72); }          // 长外套的下摆
      if (o.patch != null) mesh(new THREE.BoxGeometry(0.03 * H, 0.03 * H, 0.004 * H), mk(o.patch, 0.85), P.spine, 0.03 * H, 0.17 * H, 0.05 * H);          // 衣服上的补丁
      for (const m of mats) m.userData.inkFg = true;
      P.pz = {}; P.pk = {}; P.lookY = 0; P.lookTo = 0; P.baseY = 0; P.hunch = o.hunch || 0;
      P.root.visible = false; P.root.scale.setScalar(0.001); TH.add(P.root); return P;
    };
    const sgLegDrop = (P) => { let l = 0; for (const i of [0, 1]) { const a = P.thigh[i].rotation.x, b = P.shin[i].rotation.x; l = Math.max(l, 0.235 * Math.cos(a) + 0.232 * Math.cos(a + b)); } return (0.467 - l) * P.H; };
    const sgWT = (P, p) => { P.root.updateMatrixWorld(true); return P.spine.worldToLocal(TH.localToWorld(p.clone())); };
    const sgQ = new THREE.Quaternion();
    const sgArm = (P, i, tgt, pole, w) => { if (w <= 0.001) return; const ex0 = P.el[i].rotation.x; sgQ.copy(P.sh[i].quaternion); reach(P, i, tgt, pole); P.sh[i].quaternion.copy(sgQ.clone().slerp(P.sh[i].quaternion, Math.min(1, w))); P.el[i].rotation.x = ex0 + (P.el[i].rotation.x - ex0) * Math.min(1, w); };
    const sgPoseSet = (F, o) => { F.pz = { ...o }; };
    const sgKeep = (F) => { const o = {}; for (const q of ['bag', 'candle', 'push']) if (F.pz[q]) o[q] = F.pz[q]; return o; };          // 走路时手里拿的东西照样拿着
    const sgPose = (F, t, dt) => {          // 姿势：抱胳膊、坐、托下巴、拿蜡烛、听、捂脸、蹲、跪、拔草、伸手开门、说话、悄悄话、嘘、抬头、惊讶、欢呼、推车、吸气、提包、靠床坐
      const K = F.pk, Z = F.pz, H = F.H; for (const q in Z) K[q] = damp(K[q] ?? 0, Z[q], 6, dt); for (const q in K) if (!(q in Z)) K[q] = damp(K[q], 0, 6, dt);
      const k = (q) => K[q] || 0;
      if (F.skirt) {
        const seated = Math.max(k('sit'), k('chin'));
        F.skirt.rotation.x = -0.62 * seated;
        F.skirt.scale.y = 1 - 0.27 * seated;
      }
      F.lookY = damp(F.lookY, F.lookTo, 4, dt);
      if (!F.walking) {
        const si = Math.max(k('sit'), k('chin')), cr = k('crouch'), kn = Math.max(k('kneel'), k('dig')), sl = k('sitL');
        for (const i of [0, 1]) { F.thigh[i].rotation.set(-1.45 * si - 1.15 * cr - (i ? 0.2 : 1.45) * kn - 1.5 * sl, 0, 0); F.shin[i].rotation.set(1.45 * si + 1.95 * cr + (i ? 1.65 : 1.45) * kn, 0, 0); }
        if (!F.ride) F.root.position.y = (F.baseY || 0) - sgLegDrop(F);
      }
      const wob = Math.sin(t * 2.4 + H * 40), dg = Math.sin(t * 7 + H * 30);
      F.spine.rotation.set(0.25 * F.hunch + 0.35 * k('chin') + 0.6 * k('crouch') + 0.15 * k('kneel') + k('dig') * (0.35 + 0.12 * dg) + 0.2 * k('whisper') + 0.2 * k('grief') + 0.15 * k('push') - 0.08 * k('breathe') - 0.12 * k('sitL') + 0.18 * k('weak') + 0.1 * k('reach'), 0, 0.05 * wob * k('talk'));
      F.neck.rotation.set(-0.15 * F.hunch - 0.42 * k('up') + 0.35 * k('down') + 0.3 * k('grief') + 0.2 * k('dig') - 0.15 * k('chin') - 0.25 * k('breathe') + 0.3 * k('weak') - 0.1 * k('surprise') - 0.2 * k('cheer'), F.lookY, 0.28 * k('listen'));
      for (const i of [0, 1]) { const s = i ? 1 : -1; F.sh[i].rotation.set(0.05, 0, s * (0.1 + 0.12 * F.hunch)); F.el[i].rotation.set(-0.2, 0, 0); }
      for (const i of [0, 1]) { const s = i ? 1 : -1;
        sgArm(F, i, sgV(-s * 0.045 * H, 0.21 * H, 0.075 * H), sgV(s, -1, 0.3), k('cross'));
        sgArm(F, i, sgV(s * 0.016 * H, 0.37 * H, 0.1 * H), sgV(s, -1, 0), k('chin'));
        sgArm(F, i, sgV(s * 0.06 * H, 0.08 * H, 0.2 * H), sgV(s, -1, 0), k('crouch'));
        sgArm(F, i, sgV(s * 0.04 * H, (0.06 + 0.04 * Math.sin(t * 8 + i * 3) * k('dig')) * H, 0.21 * H), sgV(s, -1, 0), Math.max(k('kneel'), k('dig')));
        sgArm(F, i, sgV(s * 0.025 * H, 0.27 * H, 0.21 * H), sgV(s, -1, 0), k('reach'));
        sgArm(F, i, sgV(s * 0.12 * H, 0.43 * H, 0.1 * H), sgV(s, -1, 0), k('surprise'));
        sgArm(F, i, sgV(s * 0.17 * H, 0.62 * H, 0.05 * H), sgV(s, -1, 0), k('cheer'));
        sgArm(F, i, sgV(s * 0.075 * H, 0.2 * H, 0.2 * H), sgV(s, -1, 0), k('push'));
        sgArm(F, i, sgV(s * 0.17 * H, 0.2 * H, 0.08 * H), sgV(s, -1, 0), k('breathe'));
        sgArm(F, i, sgV(s * 0.06 * H, 0.06 * H, 0.04 * H), sgV(s, -1, 0), k('sitL'));
        sgArm(F, i, sgV(s * 0.075 * H, 0.03 * H, 0.06 * H), sgV(s, -1, 0), k('weak'));
        sgArm(F, i, sgV(s * 0.09 * H, 0.08 * H, 0.06 * H), sgV(s, -1, 0), k('sit') * (1 - k('chin')));
      }
      sgArm(F, 1, sgV(0.05 * H, 0.22 * H, 0.16 * H), sgV(1, -1, 0), k('candle'));          // 拿着蜡烛
      sgArm(F, 0, sgV(-0.065 * H, 0.41 * H, 0.02 * H), sgV(-1, -0.3, 0), k('listen'));          // 手放在耳边
      sgArm(F, 1, sgV(0.012 * H, 0.39 * H, 0.085 * H), sgV(1, -1, 0), k('grief'));          // 捂着脸
      sgArm(F, 1, sgV(0.035 * H, 0.4 * H, 0.08 * H), sgV(1, -1, 0), k('whisper'));          // 手挡在嘴边
      sgArm(F, 1, sgV(0.0, 0.385 * H, 0.078 * H), sgV(1, -1, 0), k('hush'));          // 手指竖在嘴前
      sgArm(F, 0, sgV(-0.12 * H, 0.27 * H + 0.012 * H * wob, 0.15 * H), sgV(-1, -1, 0), k('talk')); sgArm(F, 1, sgV(0.1 * H, 0.24 * H - 0.01 * H * wob, 0.15 * H), sgV(1, -1, 0), k('talk'));
      sgArm(F, 1, sgV(0.07 * H, 0.38 * H, 0.17 * H), sgV(1, -1, 0), k('show'));          // 举起钥匙
      sgArm(F, 1, sgV(0.075 * H, 0.04 * H, 0.03 * H), sgV(1, -1, 0), k('bag'));          // 提着箱子
      sgArm(F, 0, sgV(-0.05 * H, 0.18 * H, 0.2 * H), sgV(-1, -1, 0), k('touch'));          // 摸摸身边的人
      if (k('reach') && (SX.keyMode === 'lock' || SX.keyMode === 'turn')) {
        const lock = toTH(SX.doorJ, 0.08, 0.07, 0.016);
        for (const i of [0, 1]) sgArm(F, i, sgWT(F, lock), sgV(i ? 1 : -1, -1, 0), k('reach'));
      }
      if (F.pointT && k('point') > 0.001) sgArm(F, 1, sgWT(F, F.pointT), sgV(1, -1, 0), k('point'));
    };
    // ── 走：沿一串点走（平地），到了以后转向；run 跑起来
    const sgGo = (F, pts, dur, d = 0, o = {}) => {
      const P = [F.root.position.clone().setY(0), ...pts.map(([x, z]) => sgV(x, 0, z))], cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + P[i].distanceTo(P[i - 1]));
      F.root.visible = true; F.mv = { P, cum, L: cum[cum.length - 1] || 1e-6, t: -d / dur, dur, ...o }; F.ride = null; if (!SX.movers.includes(F)) SX.movers.push(F);
    };
    const sgTurn = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };
    const sgFace = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.sxYaw = null; };
    const sgIn = (F, d = 0) => { F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; SX.pops.add(F); };
    const sgOut = (F, d = 0, dur = 0.4) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / dur, out: true, dur }; F.mv = null; SX.pops.add(F); };
    const sgPut = (F, x, z, face, d = 0, baseY = 0) => { F.root.position.set(x, 0, z); F.baseY = baseY; F.mv = null; F.walking = false; F.ride = null; if (face) (F.root.visible && !F.sxPop?.out ? sgTurn : sgFace)(F, face[0], face[1]); if (!F.root.visible || F.sxPop?.out) sgIn(F, d); };
    const CAMV = (F) => [F.root.position.x * 0.6, 1.4];          // 朝着镜头
    const sgSeat = (F, y) => { F.baseY = y - 0.26 * F.H; };
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 只取一次景；五段同一个取景，镜头不自己动
    const buildMore = () => {
      frameBox('stage', 0.0, 0.15, -0.04, 0.86, 0.3, 0.66, TH); frameBox('stageC', 0.0, 0.15, 0.1, 0.86, 0.3, 0.92, TH);
      const CH = ACT.chopin.mats, BA = ACT.bal.mats, FO = ACT.folk.mats, pc = (SX.pc = {});
      pc.lawn = piece(sgLawn(), 0, 0, false);
      pc.house = piece(sgHouse(), 0, 0, false); pc.steps = piece(sgSteps(), 0, 0, false); pc.bench1 = piece(sgBench(0.052), BEN1.x, BEN1.z, false);
      pc.garden = piece(sgGarden(), 0, 0, false); for (const R of SX.roses) FO.push(...R.mats);
      pc.front = piece(sgFront(), 0, 0, false); CH.push(...SX.doorMats);
      SX.gardenStage = joint(TH, 0, 0, 0);
      SX.gardenStage.add(pc.garden.g, pc.front.g);
      const wing = SX.wings[1].j;
      SX.roomPivot = joint(wing, roomWindow.x - 0.23, roomWindow.y, roomWindow.z);
      SX.room = sgRoom();
      SX.room.position.copy(roomWindow).multiplyScalar(-1);
      SX.roomPivot.add(SX.room);
      SX.roomPivot.visible = false;
      SX.windowLight = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.056), sgBasic(0xffca79, 0));
      SX.windowLight.position.copy(SX.roomPivot.position);
      sgOff(SX.windowLight);
      wing.add(SX.windowLight);
      pc.chair = piece(sgChair(), ROOM.chair.x, ROOM.chair.z, false); CH.push(...SX.chairMats);
      SX.key = sgKey(); CH.push(...SX.keyMats); SX.robin = sgRobin();
      SX.case = new THREE.Group(); { const cm = sgInk(M(0x5a4232, 0.7)); mesh(new THREE.BoxGeometry(0.036, 0.026, 0.012), cm, SX.case, 0, -0.016, 0); mesh(new THREE.TorusGeometry(0.005, 0.0012, 5, 10, Math.PI), cm, SX.case, 0, -0.002, 0); } SX.case.visible = false;          // 箱子 / 提包
      SX.bag = SX.case.clone(); SX.bag.visible = false;
      SX.candle = new THREE.Group(); { mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.003, 10), sgInk(M(0xb38a2e, 0.4)), SX.candle, 0, -0.02, 0.006); mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.014, 6), sgInk(M(0xf2efe6, 0.6)), SX.candle, 0, -0.012, 0.006); const f = new THREE.Mesh(new THREE.ConeGeometry(0.0026, 0.008, 6), sgBasic(0xffc35a)); f.position.set(0, -0.001, 0.006); sgOff(f); SX.candle.add(f); } SX.candle.visible = false;
      SX.glowTex = canvasTex(64, 64, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,214,140,0.9)'); gr.addColorStop(1, 'rgba(255,214,140,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
      SX.cGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: SX.glowTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); SX.cGlow.scale.setScalar(0.07); sgOff(SX.cGlow); TH.add(SX.cGlow);
      { const st = canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#fff6dc'; x.beginPath(); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, r = k % 2 ? 5 : 30; x.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } x.closePath(); x.fill(); });          // 夜里：房顶上面几颗星
        SX.stars = new THREE.Group(); SX.stars.visible = false; TH.add(SX.stars);
        for (let i = 0; i < 22; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); sp.position.set(((i * 0.618) % 1) * 0.86 - 0.43, 0.43 + ((i * 0.3819) % 1) * 0.12, -0.36 - ((i * 0.7548) % 1) * 0.04); sp.scale.setScalar(0.008 + (i % 3) * 0.004); sp.userData.tw = i * 1.7; sgOff(sp); SX.stars.add(sp); } }
      SX.petals = new THREE.InstancedMesh(new THREE.CircleGeometry(0.004, 5), new THREE.MeshBasicMaterial({ color: 0xe0606e, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), 60); SX.petals.frustumCulled = false; sgOff(SX.petals); SX.petals.visible = false; TH.add(SX.petals);          // 飘的花瓣
      SX.petP = Array.from({ length: 60 }, (_, i) => sgV(((i * 0.618) % 1) * 0.84 - 0.42, ((i * 0.3819) % 1) * 0.3, ((i * 0.7548) % 1) * 0.3 - 0.24));
      const P = (H, o) => sgPerson(H, o);
      SX.mary = P(0.2, { woman: true, top: 0x26252b, skirt: 0x26252b, stock: 0x2a2a2e, hair: 0xd9c08a, long: true, hat: 0xc42435, collar: 0xe8e4da, skin: 0xf0d8c4 });          // 玛丽：黑衣服（服丧）、浅色头发、红帽子（课本插图）
      SX.uncle = P(0.27, { top: 0x2e2f36, legs: 0x26272c, hair: 0x1c1816, grey: true, coat: 0x2e2f36, hunch: 1, skin: 0xe2c4a6 });          // 克雷文先生：驼背、黑头发里有白发、黑色长外套
      SX.wife = P(0.26, { woman: true, top: 0xe6dcc6, skirt: 0xe6dcc6, longSkirt: true, hair: 0xc9a26a, bun: true, skin: 0xf0d8c4 });          // 克雷文太太（姑妈）：浅色长裙
      SX.dickon = P(0.21, { top: 0x6a5a3e, legs: 0x3e3a34, hair: 0xa5502e, curly: true, patch: 0x8a7a5a, skin: 0xe8c2a0 });          // 迪肯：十二岁，锈红色卷发，带补丁的旧外套
      SX.colin = P(0.2, { top: 0xf0eee8, legs: 0x8f949c, hair: 0x1a1614, bob: true, skin: 0xf2e6da });          // 科林：苍白、浓黑的头发、白睡衣
      SX.all = [SX.mary, SX.uncle, SX.wife, SX.dickon, SX.colin];
      // 让拾取射线先碰到人物表面，挡住身后细小的枝叶。
      for (const F of SX.all) {
        F.root.traverse((part) => {
          if (part.isMesh && !part.material.transparent) part.raycast = THREE.Mesh.prototype.raycast;
        });
        BA.push(...F.mats);
        setFace(F, 'neutral');
      }
      SX.mary.hand[1].add(SX.case); SX.uncle.hand[1].add(SX.bag); SX.mary.hand[1].add(SX.candle);
    };
    const ensurePaper = () => {};
    const sgReset = () => {
      const keepHouse = !FF && SX.pc.house.t > 0;
      const oldNight = SX.nightK, oldDoor = SX.hDoorK;
      const keepGarden = !FF && SX.pc.garden.t > 0;
      const gardenState = keepGarden && { lf: [...SX.lf], bramK: SX.bramK, bloomK: SX.bloomK, treeK: SX.treeK };          // 这一课自己的动画状态回到起点
      Object.assign(SX, { wingK: 0, wingTo: 0, nightK: 0, nightTo: 0, hDoorK: 0, hDoorTo: 0, wallK: 1, wallTo: 1, doorK: 1, doorTo: 1, ivyK: 0, ivyTo: 0, partK: 0, partTo: 0, bramK: 0, bramTo: 0, treeK: 1, treeTo: 1,
        bloomK: 0, bloomTo: 0, lf: [0, 0, 0, 0], lfTo: [0, 0, 0, 0], keyMode: 'off', keyT: 0, robinT: -1, petalK: 0, petalTo: 0, tapK: 0, tapTo: 0, cart: null, standT: -1, dayT: -1, flameOn: false, vz: null });
      if (keepHouse) { SX.nightK = oldNight; SX.hDoorK = oldDoor; }
      SX.carryGarden = gardenState;
      SX.key.visible = false; SX.robin.visible = false; SX.case.visible = false; SX.bag.visible = false; SX.candle.visible = false; SX.petals.visible = false; SX.stars.visible = false; SX.cGlow.material.opacity = 0;
      SX.pc.chair.g.position.set(ROOM.chair.x, 0, ROOM.chair.z); SX.pc.chair.g.rotation.y = 0;
    };
    const sxReset = () => {          // 从头读：人都收起来
      for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; F.mv = null; F.sxYaw = null; F.walking = false; F.ride = null; F.pz = {}; F.pk = {}; F.lookY = F.lookTo = 0; F.baseY = 0; F.pointT = null; setFace(F, 'neutral'); }
      SX.pops.clear(); SX.movers.length = 0; sgReset();
      MEL.sTo = 0; MEL.aTo = 0; OBJ.plTo = 0;
    };
    const KEEP = { p1: [], p2: ['lawn', 'house'], p3: ['lawn', 'house', 'garden', 'front'], p4: ['lawn', 'house', 'garden', 'front'], p5: ['lawn', 'house', 'garden', 'front'] };          // 草地和大房子一直在；第 2 段起花园和门一直在
    const sceneTo = (key) => {          // 换段：草地、房子、花园不动，用不着的依次沉回去，人一个个退场
      const pc = SX.pc, keep = new Set((KEEP[key] || []).map((k) => pc[k]));
      const sameChair = key === 'p4' && SX.cart && SX.pc.chair.g.position.distanceTo(chairStop) < 0.005;
      const sameFriends = key === 'p5' && SX.pc.garden.g.visible && !SX.colin.ride && SX.colin.root.position.distanceTo(sgV(0.205, 0, 0.018)) < 0.02;
      if (sameChair) keep.add(pc.chair);
      PIECES.forEach((P, i) => { if (!keep.has(P) && P.to > 0) sink(P, (i % 5) * 0.06); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      { let n = 0; for (const F of [...OBJ.all, OBJ.altA, OBJ.altB, ...SX.all]) { if ((sameChair || sameFriends) && [SX.mary, SX.colin, SX.dickon].includes(F)) continue; if (F.root.visible) sgOut(F, Math.min(0.4, 0.07 * n++)); else sgOut(F); } }
      Object.assign(SX, { vz: null, nightTo: 0, petalTo: 0, cart: null, keyMode: 'off', robinT: -1 }); SX.key.visible = false; SX.robin.visible = false;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const sgFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = sgFol(fn); SP.angTo = o.ang ?? 0.3; SP.Ito = 1.1 * (o.I ?? 0.8); };          // 一束暖光照着这一刻的主角
    const sgTop = (F, dy = 0.03) => toTH(F.root, 0, F.H + dy, 0);
    const sgMid = (F) => toTH(F.root, 0, F.H * 0.6, 0);
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const sgStart = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; };
    const sgSet = (o) => { for (const k in o) { const to = k.endsWith('K') ? k.slice(0, -1) + 'To' : k + 'To'; if (Array.isArray(o[k])) { SX[k] = [...o[k]]; SX[to] = [...o[k]]; } else { SX[k] = o[k]; SX[to] = o[k]; } } };          // 这一段开头的状态（读到这里直接是这样）
    const sgGarden0 = (o) => { rise(SX.pc.lawn, 0); rise(SX.pc.house, 0); SX.wingK = SX.wingTo = 1; rise(SX.pc.garden, 0); rise(SX.pc.front, 0.1); sgSet({ wallK: 0, doorK: 1, ivyK: 1, partK: 1, ...o });
      if (SX.carryGarden) { Object.assign(SX, SX.carryGarden); SX.carryGarden = null; }
    };
    const GC = () => sgV(0.02, 0.06, -0.1);          // 花园正中
    const ROSEP = (i, dy = 0.05) => sgV(ROSE[i][0], dy, ROSE[i][1]);
    const PX = {
      p1: {
        anchors: { bal: (t) => (/seldom/.test(t || '') ? sgTop(SX.uncle, 0.05) : sgTop(SX.mary, 0.06)), chopin: () => sgV(0.0, 0.33, HZ), folk: () => sgV(-0.14, 0.33, HZ + 0.05) },
        beats: [
          { at: 0, run: () => { sgStart(); sgReset(); mood('day'); rise(SX.pc.lawn, 0); rise(SX.pc.house, 0.35); look('chopin', () => sgV(0, 0.15, HZ), { ang: 0.5, I: 0.6 }); } },          // In this story：草地铺开，大房子立起来（两翼还藏在后面）
          { at: 3, run: () => { const F = SX.mary; sgPut(F, -0.2, 0.13, [-0.05, 1.4]); SX.case.visible = true; sgPoseSet(F, { bag: 1 }); setFace(F, 'neutral'); look('bal', () => sgMid(F), { ang: 0.18, I: 0.9 }); } },          // Mary Lennox：玛丽站在前面，提着箱子
          { at: 6, run: () => { sgPoseSet(SX.mary, { cross: 1 }); SX.case.visible = false; setFace(SX.mary, 'proud'); } },          // spoiled and selfish：抱起胳膊，下巴一抬
          { at: 8, run: () => { SX.mary.lookTo = 0.55; } },          // selfish：把头扭到一边
          { at: 11, run: () => { const F = SX.mary; F.lookTo = 0; SX.case.visible = true; sgPoseSet(F, { bag: 1 }); setFace(F, 'neutral'); rise(SX.pc.steps, 0); sgGo(F, [[-0.06, -0.12]], 1.4, 0, { face: [0, -1] }); } },          // goes to live：她提着箱子走到台阶前
          { at: 15, run: () => { const F = SX.uncle; sgPut(F, 0.05, HZ + 0.06, [-0.1, 0.5], 0, 0.051); sgPoseSet(F, {}); setFace(F, 'neutral'); look('bal', () => sgMid(F), { ang: 0.2, I: 0.9 }); } },          // her uncle, Mr Craven：台阶上站着驼背的姑父
          { at: 20, run: () => { const F = SX.mary; sgTurn(F, -0.2, 1); sgPoseSet(F, { bag: 1, down: 1 }); setFace(F, 'sad'); look('bal', () => sgMid(F), { ang: 0.18, I: 0.9 }); } },          // after her parents pass away：她转过来，低着头（一身黑衣）
          { at: 24, run: () => { look('bal', () => sgMid(SX.uncle), { ang: 0.2, I: 0.8 }); } },
          { at: 26, run: () => { look('chopin', () => sgV(0, 0.2, HZ), { ang: 0.6, I: 0.7 }); } },          // has a huge house
          { at: 28, run: () => { SX.wingTo = 1; } },          // huge：两翼往两边展开，房子一下子大了
          { at: 29, run: () => { auto2('chopin', 'a huge house'); } },
          { at: 30, run: () => { const F = SX.uncle; SX.bag.visible = true; sgPoseSet(F, { bag: 1 }); sgGo(F, [[0.05, -0.166], [0.28, -0.06], [0.43, 0.0]], 1.55, 0, { then: (G2) => sgOut(G2, 0) }); look('bal', () => sgMid(F), { ang: 0.3, I: 0.8 }); } },          // but he is seldom there：他提着包走了
          { at: 35, run: () => { const F = SX.mary; rise(SX.pc.bench1, 0); SX.case.visible = false; sgPoseSet(F, {}); setFace(F, 'neutral'); sgGo(F, [[0.05, 0.05], [BEN1.x, BEN1.z + 0.012]], 1.1, 0, { face: [0.1, 1.4], then: (G2) => { sgSeat(G2, 0.052); sgPoseSet(G2, { sit: 1 }); } }); look('bal', () => sgMid(F), { ang: 0.2, I: 0.9 }); } },          // Mary spends a lot of time：她走到前面的石凳坐下
          { at: 40, run: () => { auto2('bal', 'alone'); setFace(SX.mary, 'sad'); } },          // alone：只有她一个人
          { at: 43, run: () => { sgSeat(SX.mary, 0.052); sgPoseSet(SX.mary, { chin: 1 }); setFace(SX.mary, 'focus'); } },          // gets bored：托着下巴
          { at: 45, run: () => { const F = SX.mary; SX.nightTo = 1; mood('night', 1.2); SX.hDoorTo = 1; F.baseY = 0; sgPoseSet(F, {}); setFace(F, 'neutral'); SX.candle.visible = true; sgGo(F, [[0.04, 0.0], [0.0, HZ + 0.06]], 1.2, 0, { face: [0, 1], then: (G2) => { G2.baseY = 0.051; sgPoseSet(G2, { candle: 1, listen: 1 }); } }); look('bal', () => sgMid(F), { ang: 0.3, I: 0.8 }); } },          // At night：天黑，窗子亮了几扇；她拿着蜡烛站到门口
          { at: 49, run: () => { sgPoseSet(SX.mary, { candle: 1, listen: 1 }); setFace(SX.mary, 'listen'); } },          // hears：侧着头听
          { at: 50, run: () => { auto2('folk', 'crying coming from somewhere'); SX.mary.lookTo = -0.6; } },          // crying：往左找
          { at: 52, run: () => { SX.mary.lookTo = 0.6; } },          // from somewhere：又往右找
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}],
      },
      p2: {
        anchors: { folk: (t) => (/bad/.test(t || '') ? sgV(0.0, 0.31, -0.05) : GC().add(sgV(0.19, 0.29, 0))), chopin: (t) => (/door/.test(t || '') ? sgV(0, 0.3, GZ1) : (SX.key.visible ? toTH(SX.key, 0, 0, 0).add(sgV(0.095, 0.075, 0)) : sgV(-0.03, 0.2, 0.16))), bal: () => sgTop(SX.uncle, 0.05) },
        beats: [
          { at: 0, run: () => { sgStart(); sgReset(); mood('day'); rise(SX.pc.lawn, 0); rise(SX.pc.house, 0); SX.wingK = SX.wingTo = 1; const F = SX.mary; sgPut(F, -0.26, 0.17, [0.1, 1.4]); sgPoseSet(F, {}); setFace(F, 'neutral'); look('bal', () => sgMid(F), { ang: 0.2, I: 0.8 }); } },          // One day：玛丽在前面
          { at: 3, run: () => { sgPoseSet(SX.mary, { listen: 1 }); setFace(SX.mary, 'listen'); } },          // hears about：她侧着头听人说
          { at: 5, run: () => { rise(SX.pc.garden, 0); sgSet({ bloomK: 1, lf: [1, 1, 1, 1], treeK: 1, bramK: 0 }); look('folk', () => GC(), { ang: 0.55, I: 0.7 }); } },          // a beautiful garden：花园在她面前长出来，玫瑰满开
          { at: 6, run: () => { auto2('folk', 'a beautiful garden'); } },
          { at: 8, run: () => { sgOut(SX.mary, 0); const F = SX.wife; F.root.position.set(BEN2.x, 0, BEN2.z + 0.012); sgFace(F, 0.75, 0.4); sgSeat(F, 0.06); sgPoseSet(F, { sit: 1 }); setFace(F, 'smile'); sgIn(F, 0.1); look('bal', () => sgMid(F), { ang: 0.2, I: 0.9 }); } },          // It belonged to her uncle’s wife：姑妈坐在花园深处的石凳上
          { at: 16, run: () => { sgOut(SX.wife, 0.5, 1.4); SX.bloomTo = 0; SX.lfTo = [0.1, 0.1, 0.1, 0.1]; SX.treeTo = 0.15; SX.petalTo = 1; look('folk', () => GC(), { ang: 0.5, I: 0.6 }); } },          // After she died：她淡去，玫瑰谢了，花瓣落下
          { at: 17, run: () => { SX.petalTo = 0; const F = SX.uncle; sgPut(F, 0.075, 0.115, [0, -1]); sgPoseSet(F, {}); setFace(F, 'sad'); look('bal', () => sgMid(F), { ang: 0.2, I: 0.9 }); } },          // the garden became：姑父站在花园门口，背对着我们望着花园
          { at: 20, run: () => { sgTurn(SX.uncle, -0.15, 1.4); sgPoseSet(SX.uncle, { grief: 1 }); } },          // a painful memory for him：他转过身，捂着脸
          { at: 25, run: () => { rise(SX.pc.front, 0); sgSet({ wallK: 1, doorK: 1, ivyK: 0, partK: 0 }); SX.doorTo = 0; sgPoseSet(SX.uncle, {}); sgTurn(SX.uncle, 0.03, GZ1); } },          // so：墙和门立起来，门关上
          { at: 27, run: () => { const F = SX.uncle; sgPoseSet(F, { reach: 1 }); SX.keyMode = 'lock'; SX.keyT = 0; look('chopin', () => sgV(0, 0.1, GZ1), { ang: 0.2, I: 0.9 }); } },          // locked it up：他把门锁上
          { at: 30, run: () => { const F = SX.uncle; sgGo(F, [[KEYP.x - 0.01, KEYP.z + 0.035]], 0.4, 0, { face: [KEYP.x, KEYP.z], then: (G2) => { sgPoseSet(G2, { crouch: 1 }); SX.keyMode = 'bury'; SX.keyT = 0; } }); } },          // No one：把钥匙埋在门前的土里
          { at: 32, run: () => { SX.ivyTo = 1; SX.bramTo = 1; SX.treeTo = 0; SX.lfTo = [0, 0, 0, 0]; } },          // has seen it for ten years：常春藤爬满门和墙，荆棘长满花园
          { at: 33, run: () => { const F = SX.uncle; sgPoseSet(F, {}); sgGo(F, [[-0.3, 0.2], [-0.46, 0.22]], 1.4, 0.2, { then: (G2) => sgOut(G2, 0) }); look('chopin', () => sgV(0, 0.12, GZ1), { ang: 0.45, I: 0.7 }); } },          // 他走了
          { at: 38, run: () => { const F = SX.mary; sgPut(F, -0.34, 0.2, [0.5, 0.2]); sgPoseSet(F, {}); setFace(F, 'neutral'); sgGo(F, [[KEYP.x - 0.07, KEYP.z + 0.01]], 1.0, 0.1, { face: [KEYP.x, KEYP.z] }); SX.robinT = 0; look('bal', () => sgMid(F), { ang: 0.25, I: 0.85 }); } },          // One morning, Mary：玛丽走来，知更鸟在门前刨开的土上跳
          { at: 41, run: () => { sgPoseSet(SX.mary, { crouch: 1 }); SX.keyMode = 'dig'; SX.keyT = 0; } },          // finds：她蹲下，从土里捡起钥匙
          { at: 43, run: () => { sgPoseSet(SX.mary, { show: 1 }); setFace(SX.mary, 'surprise'); look('chopin', () => toTH(SX.key, 0, 0, 0), { ang: 0.18, I: 1 }); } },          // an old key：她站起来举着钥匙
          { at: 44, run: () => { auto2('chopin', 'an old key'); } },
          { at: 45, run: () => { const F = SX.mary; SX.partTo = 1; sgPoseSet(F, {}); setFace(F, 'focus'); sgGo(F, [[0.086, 0.105]], 0.46, 0, { face: [0.01, GZ1] }); look('chopin', () => sgV(0, 0.1, GZ1), { ang: 0.22, I: 0.9 }); } },          // When it unlocks：风把常春藤吹开，她走到门前
          { at: 47, run: () => { sgPoseSet(SX.mary, { reach: 1, crouch: 0.6 }); SX.keyMode = 'turn'; SX.keyT = 0; } },          // unlocks：两只手转动钥匙
          { at: 50, run: () => { SX.doorTo = 1; SX.keyMode = 'hand'; auto2('chopin', 'a half-hidden door'); } },          // a half-hidden door：门开了
          { at: 51, run: () => { const F = SX.mary; SX.keyMode = 'hand'; sgPoseSet(F, {}); SX.wallTo = 0; sgGo(F, [[0.0, 0.105], [0.0, -0.015], [0.12, -0.036]], 1.25, 0.1, { face: [0, 1.4], then: (G2) => { sgPoseSet(G2, { surprise: 1, bag: 1 }); setFace(G2, 'surprise'); } }); look('folk', () => GC(), { ang: 0.5, I: 0.8 }); } },          // she discovers：前面的墙降下去，她走进花园
          { at: 53, run: () => { auto2('folk', 'the secret garden'); } },
          { at: 57, run: () => { const F = SX.mary; SX.keyMode = 'off'; sgPoseSet(F, { down: 1 }); setFace(F, 'sad'); } },          // Unfortunately：她的脸沉下来
          { at: 58, run: () => { const F = SX.mary; sgGo(F, [[0, -0.025], [ROSE[0][0] + 0.075, ROSE[0][1] + 0.04]], 1.0, 0, { face: [ROSE[0][0], ROSE[0][1]], then: (G2) => { G2.pointT = ROSEP(0, 0.06); sgPoseSet(G2, { point: 1, down: 0.5 }); } }); SX.robinT = 100; look('folk', () => ROSEP(0), { ang: 0.3, I: 0.9 }); } },          // nobody has taken care of the plants：她走到灰枝前，知更鸟跳上枝头
          { at: 66, run: () => { look('folk', () => GC(), { ang: 0.55, I: 0.75 }); } },          // therefore, much of it is in a bad state：满园的荆棘、灰枝
          { at: 71, run: () => { auto2('folk', 'in a bad state'); } },
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}],
      },
      p3: {
        anchors: { bal: (t) => (/secretly/.test(t || '') ? sgV(0.295, 0.30, 0.015) : /Dickon/.test(t || '') ? sgTop(SX.dickon, 0.12) : /Colin/.test(t || '') ? sgV(ROOM.bed.x + 0.045, 0.29, ROOM.bed.z - 0.04) : sgTop(SX.mary, 0.06)), folk: () => GC().add(sgV(0, 0.26, 0)), chopin: () => sgV(0.267, 0.29, ROOM.z0 + 0.05) },
        beats: [
          { at: 0, run: () => { sgStart(); sgReset(); mood('day'); sgGarden0({ bramK: 1, lf: [0, 0, 0, 0], treeK: 0, bloomK: 0 }); const F = SX.mary; sgPut(F, 0.0, -0.03, [0, 1.4]); sgPoseSet(F, {}); setFace(F, 'neutral'); look('bal', () => sgMid(F), { ang: 0.2, I: 0.8 }); } },          // Later, Mary：玛丽在花园里
          { at: 1, run: () => { const F = SX.dickon; sgPut(F, 0.25, 0.19, [0.1, 0.15], 0.1); sgPoseSet(F, {}); setFace(F, 'smile'); const M2 = SX.mary; sgGo(M2, [[0.0, 0.12], [0.15, 0.17]], 1.2, 0.1, { face: [0.25, 0.19] }); } },          // 门外来了迪肯，玛丽走出去
          { at: 4, run: () => { sgPoseSet(SX.mary, { whisper: 1 }); setFace(SX.mary, 'smile'); sgPoseSet(SX.dickon, { listen: 1 }); setFace(SX.dickon, 'listen'); look('bal', () => sgMid(SX.mary).lerp(sgMid(SX.dickon), 0.5), { ang: 0.25, I: 0.9 }); } },          // tells her secret：她凑过去说悄悄话
          { at: 7, run: () => { auto2('bal', 'a new friend, Dickon'); sgPoseSet(SX.dickon, {}); setFace(SX.dickon, 'joy'); } },          // a new friend, Dickon
          { at: 10, run: () => { const F = SX.dickon; sgPoseSet(SX.mary, {}); sgGo(F, [[0.02, 0.12], [0.0, 0.03], [ROSE[0][0] + 0.07, ROSE[0][1] + 0.02]], 1.4, 0, { face: [ROSE[0][0], ROSE[0][1]], then: (G2) => sgPoseSet(G2, { kneel: 1 }) }); look('bal', () => sgMid(F), { ang: 0.25, I: 0.9 }); } },          // The young boy：迪肯走进去，跪在灰枝前
          { at: 15, run: () => { SX.lfTo[0] = 0.35; look('folk', () => ROSEP(0), { ang: 0.2, I: 1 }); } },          // knows a lot about gardening：他一摸，枝上冒出绿芽
          { at: 18, run: () => { const F = SX.mary; sgGo(F, [[0.04, 0.12], [0.03, 0.03], [ROSE[1][0] - 0.06, ROSE[1][1] + 0.05]], 1.0, 0, { face: [ROSE[1][0], ROSE[1][1]], then: (G2) => sgPoseSet(G2, { dig: 1 }) }); sgPoseSet(SX.dickon, { dig: 1 }); setFace(SX.dickon, 'focus'); } },          // and they work together：玛丽也过来，两人跪着拔草
          { at: 22, run: () => { SX.bramTo = 0; SX.lfTo = [0.55, 0.5, 0.45, 0.35]; look('folk', () => GC(), { ang: 0.5, I: 0.8 }); auto2('folk', 'make the garden beautiful again'); } },          // to make the garden beautiful again：荆棘退下去，叶子回来
          { at: 28, run: () => { SX.nightTo = 1; mood('night', 1.2); sgOut(SX.dickon, 0); const F = SX.mary; sgPoseSet(F, {}); setFace(F, 'neutral'); SX.candle.visible = true; sgGo(F, [[0.22, -0.035], [0.34, 0.017]], 0.9, 0.1, { face: [roomWindow.x, roomWindow.z], then: (G2) => sgPoseSet(G2, { candle: 1 }) }); look('bal', () => sgMid(F), { ang: 0.3, I: 0.85 }); } },          // One night：天黑，她拿着蜡烛
          { at: 31, run: () => { sgPoseSet(SX.mary, { candle: 1, listen: 1 }); setFace(SX.mary, 'listen'); SX.mary.lookTo = -0.5; } },          // hears someone crying again：侧着头听
          { at: 35, run: () => { const C = SX.colin; C.root.position.set(ROOM.bed.x, 0, ROOM.bed.z - 0.045); sgFace(C, ROOM.bed.x, 1); C.baseY = 0.04; C.pk = { sitL: 1, weak: 1 }; sgPoseSet(C, C.pk); setFace(C, 'sad'); sgIn(C, 0.3); } },          // 窗边的剖面已经展开，床上坐着一个男孩
          { at: 36, run: () => { const F = SX.mary; SX.tapTo = 1; F.lookTo = 0; sgPoseSet(F, { candle: 1 }); sgGo(F, [[0.322, ROOM.z1], [0.311, -0.107]], 0.9, 0, { face: [ROOM.bed.x, ROOM.bed.z] }); } },          // discovers：挂毯掀开，她走进去
          { at: 37, run: () => { look('bal', () => sgMid(SX.colin), { ang: 0.18, I: 1 }); auto2('bal', 'Colin, her cousin'); } },          // Colin, her cousin
          { at: 39, run: () => { SX.tapTo = 0; setFace(SX.mary, 'surprise'); } },
          { at: 42, run: () => { setFace(SX.colin, 'sad'); } },          // unhappy and weak：他垂着头，瘦，没力气
          { at: 50, run: () => { look('chopin', () => sgV(0.215, 0.12, -0.15), { ang: 0.5, I: 0.8 }); auto2('chopin', 'a hidden room'); } },          // in a hidden room：这间藏起来的屋子（挂毯后面的门）
          { at: 55, run: () => { look('chopin', () => toTH(SX.portrait, 0, 0, 0), { ang: 0.18, I: 1 }); } },          // his mother’s death：墙上是他母亲的画像
          { at: 58, run: () => { rise(SX.pc.chair, 0); look('bal', () => sgMid(SX.colin), { ang: 0.3, I: 0.9 }); } },          // He has not walked for years：腿盖在毯子下，床边一把空轮椅
          { at: 66, run: () => { setFace(SX.colin, 'sad'); SX.colin.lookTo = 0.4; } },          // thinks he has an illness
          { at: 71, run: () => { const D = SX.dickon; sgPut(D, ROOM.tap, ROOM.z0 + 0.08, [ROOM.bed.x, ROOM.bed.z], 0); sgPoseSet(D, {}); setFace(D, 'smile'); sgGo(D, [[0.406, -0.156]], 0.5, 0.1, { face: [ROOM.bed.x, ROOM.bed.z] }); setFace(SX.mary, 'smile'); SX.candle.visible = false; sgPoseSet(SX.mary, {}); } },          // Mary and Dickon：迪肯也来了
          { at: 74, run: () => { sgPoseSet(SX.mary, { talk: 1 }); sgPoseSet(SX.dickon, { talk: 1 }); look('bal', () => sgMid(SX.colin), { ang: 0.4, I: 0.85 }); } },          // tell him stories：两个人比画着讲
          { at: 77, run: () => { sgPoseSet(SX.colin, { sitL: 1 }); setFace(SX.colin, 'smile'); SX.colin.lookTo = 0; } },          // about the garden：他坐直，笑了
          { at: 79, run: () => { SX.nightTo = 0; mood('day', 1.5); SX.cart = { bed: SX.colin.root.position.clone(), start: SX.pc.chair.g.position.clone(), pusher: SX.dickon.root.position.clone() }; sgPoseSet(SX.mary, {}); sgPoseSet(SX.dickon, {}); } },          // take him：天亮，科林坐上轮椅，迪肯推着他往花园去
          { at: 80, run: () => { const F = SX.mary; look('folk', () => GC(), { ang: 0.5, I: 0.8 }); sgGo(F, [[0.326, 0.144], [0.0, 0.156], [0.0, -0.015], [0.296, 0.015]], 1.65, 0.17, { face: [-0.1, 1.2], then: (G2) => { sgPoseSet(G2, { hush: 1 }); setFace(G2, 'smile'); G2.lookTo = 0.5; } }); } },          // secretly：玛丽竖起手指，嘘
          { at: 85, run: () => auto2('bal', 'secretly') },
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}, () => {}],
      },
      p4: {
        anchors: { bal: (t) => (/three|happier/.test(t || '') ? sgTop(SX.colin, 0.1) : /feet/.test(t || '') ? sgTop(SX.colin, 0.14) : sgTop(SX.colin, 0.12)), folk: () => GC().add(sgV(0, 0.32, 0.05)) },
        beats: [
          { at: 0, run: () => { sgStart(); sgReset(); mood('day'); sgGarden0({ bramK: 0, lf: [0.6, 0.55, 0.5, 0.4], treeK: 0.5, bloomK: 0 }); const pc = SX.pc; rise(pc.chair, 0); pc.chair.g.position.copy(chairStop); pc.chair.g.rotation.y = chairYaw;
              const C = SX.colin; C.ride = 'chair'; C.root.position.copy(chairStop); C.root.rotation.y = chairYaw; C.sxYaw = null; sgSeat(C, 0.06); if (!C.root.visible || C.sxPop?.out) sgIn(C, 0.1); sgPoseSet(C, { sit: 1, weak: 0.5 }); setFace(C, 'neutral');
              sgPut(SX.dickon, chairStop.x - Math.sin(chairYaw) * 0.068 - 0.018, chairStop.z - Math.cos(chairYaw) * 0.068, [chairStop.x, chairStop.z], 0.15); sgPoseSet(SX.dickon, { push: 1 }); setFace(SX.dickon, 'smile'); sgPut(SX.mary, 0.296, 0.015, [0.0, 0.3], 0.2); sgPoseSet(SX.mary, {}); setFace(SX.mary, 'smile'); look('bal', () => sgMid(C), { ang: 0.25, I: 0.85 }); } },          // Over time：科林坐在轮椅上
          { at: 2, run: () => { sgPoseSet(SX.colin, { sit: 1 }); setFace(SX.colin, 'smile'); SX.lfTo = [0.85, 0.8, 0.75, 0.6]; SX.treeTo = 0.85; } },          // Colin grows stronger：他坐直了，叶子更密
          { at: 3, run: () => { auto2('bal', 'grows stronger'); } },
          { at: 5, run: () => { SX.petalTo = 1; sgPoseSet(SX.colin, { sit: 1, breathe: 1 }); setFace(SX.colin, 'focus'); sgPoseSet(SX.dickon, {}); } },          // The fresh air：风吹过，他张开手深吸一口气
          { at: 6, run: () => { auto2('folk', 'the fresh air'); } },
          { at: 9, run: () => { SX.bloomTo = 0.25; look('folk', () => GC(), { ang: 0.5, I: 0.8 }); } },          // and beautiful garden：玫瑰开了几朵
          { at: 12, run: () => { setFace(SX.colin, 'smile'); sgPoseSet(SX.colin, { sit: 1 }); look('bal', () => sgMid(SX.colin), { ang: 0.22, I: 0.95 }); } },          // are good for him
          { at: 23, run: () => { sgPoseSet(SX.colin, { sit: 1, push: 0.6 }); setFace(SX.colin, 'focus'); } },          // when：他撑住扶手
          { at: 25, run: () => { SX.standT = 0; setFace(SX.colin, 'proud'); auto2('bal', 'gets to his feet'); } },          // gets to his feet：他站起来了
          { at: 29, run: () => { sink(SX.pc.chair, 0.6); SX.bloomTo = 0.42; for (const F of [SX.mary, SX.dickon]) { sgPoseSet(F, { cheer: 1 }); setFace(F, 'joy'); } setFace(SX.colin, 'joy'); } },          // for the first time in years：两个朋友欢呼，又开了几朵
          { at: 35, run: () => { for (const F of [SX.mary, SX.dickon]) sgPoseSet(F, {}); sgGo(SX.colin, [[0.205, 0.018]], 1.3, 0, { face: [0, 1.4] }); sgGo(SX.mary, [[0.295, 0.008]], 1.0, 0.1, { face: [0, 0.07] }); sgGo(SX.dickon, [[0.112, -0.036]], 1.2, 0.2, { face: [0, 0.07] }); look('bal', () => sgMid(SX.colin), { ang: 0.4, I: 0.85 }); } },          // The three friends：三个人走到一起
          { at: 39, run: () => { for (const F of [SX.mary, SX.dickon, SX.colin]) { sgTurn(F, F.root.position.x * 0.5, 1.4); setFace(F, 'smile'); } sgPoseSet(SX.mary, { touch: 1 }); } },          // spend time together in the garden
          { at: 45, run: () => { SX.dayT = 0; for (const F of [SX.mary, SX.dickon, SX.colin]) setFace(F, 'joy'); look('folk', () => GC(), { ang: 0.55, I: 0.8 }); } },          // grow happier day by day：天黑天亮两回，玫瑰一天比一天多
          { at: 46, run: () => { auto2('bal', 'happier day by day'); } },
        ],
        tableau: [() => {}, () => {}, () => {}],
      },
      p5: {
        anchors: { bal: (t) => (/walking|running/.test(t || '') ? sgTop(SX.colin, 0.05) : sgV(-0.15, 0.36, 0.15)), folk: () => GC().add(sgV(0, 0.26, 0)) },
        beats: [
          { at: 0, run: () => { sgStart(); sgReset(); mood('day'); sgGarden0({ bramK: 0, lf: [0.95, 0.9, 0.9, 0.8], treeK: 1, bloomK: 0.62 }); sgPut(SX.colin, 0.205, 0.018, [0.1, -0.06]); sgPut(SX.mary, 0.295, 0.008, [0, -0.04], 0.1); sgPut(SX.dickon, 0.112, -0.036, [0.1, -0.04], 0.2);
              for (const F of [SX.mary, SX.dickon, SX.colin]) { sgPoseSet(F, {}); setFace(F, 'joy'); } look('folk', () => GC(), { ang: 0.5, I: 0.7 }); } },          // In the end：花园里三个孩子在玩
          { at: 3, run: () => { const F = SX.uncle; sgPut(F, -0.4, 0.21, [0.5, 0.2]); SX.bag.visible = true; sgPoseSet(F, { bag: 1 }); setFace(F, 'sad'); sgGo(F, [[-0.13, 0.19]], 1.4, 0.04, { face: [0, 0.1] }); look('bal', () => sgMid(F), { ang: 0.22, I: 0.9 }); } },          // Mary’s uncle returns home：姑父提着包走回来
          { at: 5, run: () => { auto2('bal', 'returns home'); } },
          { at: 7, run: () => { sgGo(SX.colin, [[0.12, -0.018], [0, -0.024], [0, 0.126]], 4.05, 0, {}); } },          // To his great surprise：科林往门口走
          { at: 9, run: () => { const F = SX.uncle; SX.bag.visible = false; sgPoseSet(F, { surprise: 1 }); setFace(F, 'surprise'); look('bal', () => sgMid(F), { ang: 0.2, I: 1 }); } },          // great surprise：姑父大吃一惊
          { at: 13, run: () => { look('bal', () => sgMid(SX.colin), { ang: 0.25, I: 1 }); } },          // he sees Colin
          { at: 14, run: () => { auto2('bal', 'walking'); } },
          { at: 17, run: () => { auto2('bal', 'running'); sgGo(SX.colin, [[0, 0.182], [-0.073, 0.207]], 0.48, 0.32, { run: true, face: [-0.13, 0.19] }); } },          // walking and running：从门里跑出来，跑到他面前
          { at: 18, run: () => { const F = SX.uncle; sgPoseSet(F, { touch: 1 }); setFace(F, 'joy'); setFace(SX.colin, 'joy'); } },          // and he：他扶住科林
          { at: 19, run: () => { const F = SX.uncle; sgTurn(F, 0.1, -0.2); SX.bloomTo = 1; SX.petalTo = 1; for (const G2 of [SX.mary, SX.dickon]) sgPoseSet(G2, { cheer: 1 }); look('folk', () => GC(), { ang: 0.6, I: 0.9 }); } },          // discovers that the secret garden：满园的玫瑰一下子都开了
          { at: 26, run: () => { auto2('folk', 'as alive and beautiful as it ever was'); sgPoseSet(SX.uncle, { touch: 1, up: 0.3 }); } },          // as alive and beautiful as it ever was
        ],
        tableau: [() => {}, () => {}],
      },
    };
    const SGQ = new THREE.Quaternion(), SGM = new THREE.Matrix4(), SGS = new V3(1, 1, 1);
    const sxUpdate = (t, dt, dtR) => {
      // 人长出来、退场（故事里的淡去——姑妈去世——跟着朗读走，暂停时停住；一般的进出场照常走完）
      for (const F of SX.pops) { const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; } p.t += (p.out && p.dur > 0.6 ? dt : dtR) / (p.out ? p.dur || 0.4 : 0.5); const k = clamp01(p.t);
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, 1 - ease(k))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k))); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } } }
      // 走、跑
      for (let i = SX.movers.length - 1; i >= 0; i--) { const F = SX.movers[i], w = F.mv; if (!w) { SX.movers.splice(i, 1); F.walking = false; continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), u = ease(k) * 0.3 + k * 0.7, d = u * w.L; let j = 1; while (j < w.cum.length - 1 && w.cum[j] < d) j++;
        const a = w.P[j - 1], b = w.P[j], f = clamp01((d - w.cum[j - 1]) / Math.max(1e-6, w.cum[j] - w.cum[j - 1]));
        F.root.position.x = a.x + (b.x - a.x) * f; F.root.position.z = a.z + (b.z - a.z) * f; F.walking = k < 1;
        if (F.walking) { const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 1e-8) { F.root.rotation.y = Math.atan2(dx, dz); F.sxYaw = null; } F.baseY = CUR === 'p1' && Math.abs(F.root.position.x) < 0.08
            ? 0.051 * clamp01((HZ + 0.13 - F.root.position.z) / 0.07) : 0;
          F.pz = sgKeep(F); walkLegs(F, t * (w.run ? 15 : 9), w.run ? 1.5 : 0.9); if (w.run) F.spine.rotation.x = 0.25; }
        if (k >= 1) { F.mv = null; F.walking = false; SX.movers.splice(i, 1); walkLegs(F, 0, 0); F.pz = sgKeep(F); if (w.face) sgTurn(F, w.face[0], w.face[1]); if (w.then) w.then(F); } }
      for (const F of SX.all) { if (F.sxYaw != null) { const dd = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += dd * Math.min(1, dt * 5); if (Math.abs(dd) < 0.002) F.sxYaw = null; } if (F.root.visible) sgPose(F, t, dt); }
      // 房子：两翼展开；夜里窗子和门里亮起来
      SX.wingK = damp(SX.wingK, SX.wingTo, 2.2, dt); for (const w of SX.wings) w.j.position.x = w.s * (0.1 + 0.13 * ease(clamp01(SX.wingK)));
      SX.nightK = damp(SX.nightK, SX.nightTo, 1.6, dt);
      let night = SX.nightK; if (SX.dayT >= 0) { SX.dayT += dt; const u = SX.dayT; night = Math.max(night, Math.max(0, Math.sin(clamp01(u / 0.9) * Math.PI)), Math.max(0, Math.sin(clamp01((u - 1.2) / 0.9) * Math.PI))); if (u > 0.5 && SX.bloomTo < 0.55) SX.bloomTo = 0.55; if (u > 1.7 && SX.bloomTo < 0.72) SX.bloomTo = 0.72; if (u > 1.7) SX.lfTo = [1, 1, 0.95, 0.9]; const phase = u < 0.38 || (u > 0.72 && u < 1.08) ? 'dusk' : 'day';
        if (moodKey !== phase) mood(phase, 4);
        if (u > 2.4) SX.dayT = -1; }
      const hv = SX.pc.house.g.visible; SX.stars.visible = night > 0.02 && hv; if (SX.stars.visible) for (const sp of SX.stars.children) sp.material.opacity = night * (0.65 + 0.35 * Math.sin(t * 2.3 + sp.userData.tw));
      // 用朗读时钟驱动窗、剖面和花园；暂停、点词和重播都停在同一幅构图。
      const roomTime = CUR === 'p3' ? tNow() : 0;
      const phase = (from, to) => {
        const u = clamp01((roomTime - from) / (to - from));
        return u * u * (3 - 2 * u);
      };
      // 推车越过地板边缘，卧室先向窗内收回；两景沿深度错开后，园门再展开。
      const retractAt = startOf(83) - 0.07;
      const cutaway = CUR === 'p3' ? phase(startOf(33), startOf(35)) * (1 - phase(retractAt, retractAt + 0.33))
        : damp(SX.roomPivot.visible ? SX.roomPivot.scale.x : 0, 0, 7, dtR);
      const gardenRetreat = CUR === 'p3' ? phase(startOf(28), startOf(33)) * (1 - phase(retractAt + 0.10, retractAt + 0.40))
        : damp((1 - SX.gardenStage.scale.x) / 0.53, 0, 7, dtR);
      SX.roomPivot.visible = cutaway > 0.0001;
      SX.roomPivot.scale.setScalar(Math.max(0.0001, cutaway));
      SX.windowLight.material.opacity = CUR === 'p3' ? phase(startOf(31), startOf(33)) * (1 - cutaway) * (1 - phase(startOf(79), startOf(81))) : 0;
      SX.windowLight.visible = SX.windowLight.material.opacity > 0;
      // 花园连墙、门向左侧收小，仍是同一座园子；车辆离开屋子后再展开。
      const gardenScale = 1 - 0.53 * gardenRetreat;
      // 园门先回到小路的中线和通行高度，让领路的玛丽从两根门柱之间走过。
      const gateRetreat = CUR === 'p3' ? gardenRetreat * (1 - phase(startOf(83), startOf(83) + 0.17))
        : damp(-SX.gardenStage.position.x / (GX * 0.53), 0, 7, dtR);
      SX.gardenStage.scale.set(gardenScale, 1 - 0.53 * gateRetreat, gardenScale);
      SX.gardenStage.position.set(-GX * 0.53 * gateRetreat, 0, GZ1 * (1 - gardenScale));
      for (const m of SX.glows) { m.material.opacity = hv && CUR !== 'p3' ? night * 0.9 : 0; m.visible = m.material.opacity > 0.01; if (m.userData.wing >= 0) m.position.x = m.userData.x0 + (m.userData.wing ? 1 : -1) * 0.13 * (1 - ease(clamp01(SX.wingK))); m.scale.y = Math.max(0.001, SX.pc.house.g.scale.y); }
      SX.hDoorK = damp(SX.hDoorK, SX.hDoorTo, 2, dt); for (const d of SX.hDoor) d.hj.rotation.y = d.s * 1.2 * SX.hDoorK; SX.hLight.material.opacity = Math.min(SX.hDoorK, night) * 0.95;
      // 蜡烛的光
      { const on = SX.candle.visible && SX.mary.root.visible; const tgt = on ? 0.75 * Math.max(0.3, night) : 0; SX.cGlow.material.opacity = damp(SX.cGlow.material.opacity, tgt, 6, dtR); SX.cGlow.visible = SX.cGlow.material.opacity > 0.01; if (on) { SX.mary.root.updateMatrixWorld(true); SX.cGlow.position.copy(toTH(SX.candle, 0, 0, 0.006)); SX.cGlow.scale.setScalar(0.07 + 0.006 * Math.sin(t * 13)); } }
      // 花园：前墙升降、门、常春藤、荆棘、树叶、玫瑰
      SX.wallK = damp(SX.wallK, SX.wallTo, 2.4, dt); SX.low.scale.y = Math.max(0.001, 0.012 + 0.988 * SX.wallK); SX.wallIvy.visible = SX.low.scale.y > 0.02;
      SX.doorK = damp(SX.doorK, SX.doorTo, 2.5, dt); SX.doorJ.rotation.y = -1.6 * ease(clamp01(SX.doorK));
      SX.ivyK = damp(SX.ivyK, SX.ivyTo, 1.4, dt); SX.partK = damp(SX.partK, SX.partTo, 2.2, dt);
      for (const m of SX.doorIvy) { const u = m.userData.u, v = m.userData.v, s = clamp01(SX.ivyK * 1.4 - v * 0.5) * (1 - 0.35 * SX.partK); m.scale.setScalar(Math.max(0.001, s)); m.position.x = (0.046 + u * 0.085) * (1 - 0.65 * SX.partK); }
      SX.bramK = damp(SX.bramK, SX.bramTo, 1.3, dt); for (const b of SX.bram.children) b.scale.set(1.2 * SX.bramK + 0.001, 0.7 * SX.bramK + 0.001, 1.1 * SX.bramK + 0.001); SX.bram.visible = SX.bramK > 0.01;
      SX.treeK = damp(SX.treeK, SX.treeTo, 1.2, dt); SX.leafG.scale.setScalar(Math.max(0.001, SX.treeK)); SX.leafG.visible = SX.treeK > 0.01;
      SX.bloomK = damp(SX.bloomK, SX.bloomTo, 1.6, dt);
            SX.roses.forEach((R, i) => { SX.lf[i] = damp(SX.lf[i], SX.lfTo[i], 1.5, dt); const lf = SX.lf[i]; R.stem.color.setHex(0x77716a).lerp(new THREE.Color(0x55603c), clamp01(lf * 1.5));
        for (const l of R.leaves) l.scale.set(Math.max(0.001, clamp01((lf - l.userData.th) / 0.2)), Math.max(0.001, 0.55 * clamp01((lf - l.userData.th) / 0.2)), Math.max(0.001, 1.3 * clamp01((lf - l.userData.th) / 0.2)));
        for (const f of R.flowers) { const s = clamp01((SX.bloomK - f.userData.th * 0.9) / 0.14); f.scale.setScalar(Math.max(0.001, back(s) * (1 + 0.04 * Math.sin(t * 2 + i)))); f.visible = s > 0.005; } });
      // 花瓣：落下（谢了）或者在风里飘（花园活了）
      SX.petalK = damp(SX.petalK, SX.petalTo, 1.5, dt); { const on = SX.petalK > 0.02 && SX.pc.garden.g.visible; SX.petals.visible = on; if (on) { SX.petP.forEach((p, i) => { p.x += dt * (0.05 + (i % 4) * 0.012); p.y -= dt * (0.025 + (i % 3) * 0.01); if (p.x > 0.42) p.x -= 0.84; if (p.y < 0.005) p.y += 0.28; SGM.compose(p, SGQ.setFromAxisAngle(sgV(0.3, 1, 0.2).normalize(), t * 2 + i), SGS.clone().setScalar(i / 60 < SX.petalK ? 1 : 0.001)); SX.petals.setMatrixAt(i, SGM); }); SX.petals.instanceMatrix.needsUpdate = true; } }
      // 钥匙：锁门 → 埋进土里 → 被挖出来 → 举在手里 → 插进锁眼转一下
      { const K = SX.key; SX.keyT += dt; const kt = SX.keyT;
        if (SX.keyMode === 'off') K.visible = false;
        else if (SX.keyMode === 'lock' || SX.keyMode === 'turn') { K.visible = true; const F = SX.keyMode === 'lock' ? SX.uncle : SX.mary; K.position.copy(toTH(SX.doorJ, 0.08, 0.07, 0.023)); K.rotation.set(0, 0, kt > 0.25 ? Math.min(1, (kt - 0.25) / 0.4) * (Math.PI / 2) * (SX.keyMode === 'lock' ? -1 : 1) : 0); K.scale.setScalar(1); void F; }
        else if (SX.keyMode === 'bury') { const F = SX.uncle, k = clamp01(kt / 0.6); K.visible = k < 1; if (K.visible) { F.root.updateMatrixWorld(true); const h = toTH(F.hand[1], 0, -0.01, 0); K.position.lerpVectors(h, sgV(KEYP.x, 0.0, KEYP.z), k); K.rotation.set(Math.PI / 2, 0, 0.4); } }
        else if (SX.keyMode === 'dig') { const F = SX.mary, k = clamp01(kt / 0.7); K.visible = true; K.rotation.set(Math.PI / 2 * (1 - k), 0, 0.4 * (1 - k)); if (k < 0.5) { K.position.set(KEYP.x, -0.006 + 0.012 * k * 2, KEYP.z); } else { F.root.updateMatrixWorld(true); K.position.lerpVectors(sgV(KEYP.x, 0.006, KEYP.z), toTH(F.hand[1], 0, -0.012, 0.004), (k - 0.5) * 2); } if (k >= 1) SX.keyMode = 'hand'; }
        else if (SX.keyMode === 'hand') { const F = SX.mary; K.visible = F.root.visible; if (K.visible) { F.root.updateMatrixWorld(true); K.position.copy(toTH(F.hand[1], 0, -0.012, 0.004)); K.rotation.set(-0.5, F.root.rotation.y, 0.6); } } }
      // 知更鸟：在门前刨开的土上跳；后来跳上玫瑰枝
      if (SX.robinT >= 0) { const r = SX.robin; r.visible = SX.pc.garden.g.visible || SX.pc.front.g.visible; if (SX.robinT < 50) { SX.robinT += dt; const u = SX.robinT, hop = Math.abs(Math.sin(u * 7)) * 0.012; r.position.set(KEYP.x + 0.04 + 0.02 * Math.sin(u * 1.3), hop, KEYP.z - 0.005); r.rotation.y = u < 2 ? -1.2 : -2.2; if (u > 3.2) r.rotation.y = -1.8; }
        else { SX.robinT += dt; const k = clamp01((SX.robinT - 100) / 0.8); r.position.lerpVectors(sgV(KEYP.x + 0.04, 0, KEYP.z), ROSEP(0, 0.09), ease(k)); r.position.y += Math.sin(k * Math.PI) * 0.06; r.rotation.y = 0.8; } }
      // 挂毯掀起来
      SX.tapK = damp(SX.tapK, SX.tapTo, 4, dt); SX.tapJ.scale.y = 1 - 0.96 * SX.tapK;
      // 科林：坐上轮椅、被推进花园；在花园里站起来
      if (SX.cart) {
        const c = SX.cart, C = SX.colin, D = SX.dickon, ch = SX.pc.chair.g;
        const elapsed = Math.max(0, tNow() - startOf(79));
        const board = ease(clamp01(elapsed / (startOf(81) - startOf(79))));
        if (!c.path) {
          c.path = new THREE.CatmullRomCurve3([c.start, sgV(0.22, 0, 0.105), sgV(0.153, 0, 0.158), sgV(0.0, 0, 0.138),
            sgV(0, 0, 0.035), sgV(0.03, 0, -0.047), chairStop]);
          c.path.curveType = 'centripetal';
        }
        const progress = clamp01((tNow() - startOf(81)) / (startOf(86) - startOf(81)));
        const travel = progress * progress * (3 - 2 * progress);
        const p = c.path.getPointAt(travel), dir = c.path.getTangentAt(travel);
        const turn = ease(clamp01((travel - 0.74) / 0.26));
        const heading = Math.atan2(dir.x, dir.z);
        const yaw = heading + turn * Math.atan2(Math.sin(chairYaw - heading), Math.cos(chairYaw - heading));
        ch.position.copy(p); ch.rotation.y = yaw * board;
        C.ride = 'chair'; sgPoseSet(C, { sit: 1 }); C.root.rotation.y = ch.rotation.y;
        C.root.position.lerpVectors(c.bed, sgV(p.x + Math.sin(yaw) * 0.004,
          0.06 - 0.26 * C.H - sgLegDrop(C), p.z + Math.cos(yaw) * 0.004), board);
        C.root.position.y += Math.sin(board * Math.PI) * 0.015;
        D.root.position.lerpVectors(c.pusher, sgV(p.x - Math.sin(yaw) * 0.068 - 0.018 * turn, 0,
          p.z - Math.cos(yaw) * 0.068), board);
        D.root.rotation.y = yaw; D.sxYaw = null; sgPoseSet(D, { push: 1 });
        walkLegs(D, t * 10, travel > 0 && travel < 1 ? 0.8 : 0);
      }
      if (SX.colin.ride === 'chair' && !SX.cart && SX.standT < 0) { const C = SX.colin, ch = SX.pc.chair.g; C.root.position.set(ch.position.x + Math.sin(ch.rotation.y) * 0.004, 0.06 - 0.26 * C.H - sgLegDrop(C), ch.position.z + Math.cos(ch.rotation.y) * 0.004); }
      if (SX.standT >= 0) { const C = SX.colin; SX.standT += dt; const k = clamp01(SX.standT / 1.1); if (C.ride) { C.ride = null; } C.pz = { sit: 1 - ease(k), push: 0.6 * (1 - k) }; C.pk.sit = 1 - ease(k); const step = 0.004 + 0.065 * ease(k);
        C.root.position.x = chairStop.x + Math.sin(chairYaw) * step;
        C.root.position.z = chairStop.z + Math.cos(chairYaw) * step; C.baseY = (0.06 - 0.26 * C.H) * (1 - ease(k)); if (k >= 1) { SX.standT = -1; C.pz = {}; C.baseY = 0; } }
    };
    const LESSON_VIZ = (name) => { SX.vz = name; };          // 这一课没有另做的关系效果
    const LESSON_ENTS = () => { const pc = SX.pc, roses = SX.roses.map((R) => R.g); return {          // 画面里能点、能亮的东西
      mary: [SX.mary.root], uncle: [SX.uncle.root], wife: [SX.wife.root], dickon: [SX.dickon.root], friend: [SX.dickon.root], colin: [SX.colin.root],
      house: [pc.house.g], garden: [SX.gardenPlot], gardenSecret: [SX.gardenPlot], roses, rose0: [roses[0]], plants: [...roses, SX.bram], state: [SX.bram, ...roses], tree: [SX.tree],
      door: [SX.doorJ], key: S.wi >= 44 ? [SX.key] : [], keyMary: [SX.key, SX.mary.root], lockDoor: [SX.uncle.root, SX.doorJ], frontWall: [SX.low],
      md: [SX.mary.root, SX.dickon.root], three: [SX.mary.root, SX.dickon.root, SX.colin.root], room: [SX.room], portrait: [SX.portrait], chair: [pc.chair.g], colinChair: [SX.colin.root, pc.chair.g],
      whisper: [SX.mary.root, SX.dickon.root], dig: [SX.mary.root, SX.dickon.root, ...roses],
      maryUncle: [SX.mary.root, SX.uncle.root], uncleGrief: [SX.uncle.root], gardenWife: [pc.garden.g, SX.wife.root], keyDoor: [SX.key, SX.doorJ], maryGarden: [SX.mary.root, pc.garden.g], maryColin: [SX.mary.root, SX.colin.root], uncleColin: [SX.uncle.root, SX.colin.root], uncleGarden: [SX.uncle.root, pc.garden.g],
    }; };
