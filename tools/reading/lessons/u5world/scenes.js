    // ── What is happening around the world right now?（七下 Unit 5 Section B）：同一个时刻，世界上三个地方。
    //   书页上从左到右三块小台子：重庆、内罗毕、纽约（朗读的顺序，也是由东向西）。各城的月光、日光留在自己的台上。
    //   每块台子自己的光就是那里此刻的天色：重庆是夜，灯火是主要的光，头顶一轮月亮；内罗毕是下午的大太阳；纽约是清晨低低的金色斜光，太阳贴着台子的边。
    //   每块台子后角立一根站台钟的柱子，三只钟一样高、一样大，指着 8:00、3:00、8:00，三根红秒针一起跳。
    //   读到哪座城，那座放大、往前，另两座缩小、往后退，但照样在动；城市长出来以后一直在动（读到纽约时，重庆的船还在江上走）。
    //   读完第 3 段：三座回到一样大，一起亮一下，三根秒针一起走过同一格（right now）；之后三个地方继续同时活着。
    //   第 1 段 重庆晚上 8 点：江上的游船、洪崖洞层层的灯、急着下班回家的人、沿江慢慢逛自拍的一对、九宫格火锅和一碗小面
    //   第 2 段 内罗毕下午 3 点：办公室里埋头干活的人、集市上挑画和包的人、公园小路上看大象长颈鹿的人；城市天际线前面长颈鹿和大象（side by side）
    //   第 3 段 纽约早上 8 点：早高峰的街、黄色出租车停下上客下客、赶进地铁口的人、中央公园里跑步散步骑车的人、咖啡店门口喝咖啡吃早饭的人
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.31;
    const SX = { pops: new Set(), walks: [], post: 0 };
    // ── 尺寸：台面坐标 x 右、z 朝镜头、y 上；每块台子有自己的坐标（原点在台子中间）
    const WD = { DIR: [0, 0.52, 0.854], H: 0.14, BY: 0.014, W: 0.31, CLK: 0.272, BIG: 1.3, SMALL: 0.84 };          // H 人高；BY 底座顶面；W 台子宽；CLK 三只钟在台面上的高度；主角放大、另两座缩小
    const WDZ = { front: 0.135, end: -0.04, zc: 0.0142, r: 0.1642, a0: 0.336, a1: Math.PI - 0.336 };          // 前沿；后面一道弧（两头 z = end，正中 z = -0.15）
    const wdBackZ = (x) => WDZ.zc - Math.sqrt(Math.max(0, WDZ.r * WDZ.r - x * x));          // 台子后沿在 x 处的 z
    const CITY = { cq: { z: 0.02, yaw: 0.15, h: 20 }, nb: { z: -0.02, yaw: 0, h: 15 }, ny: { z: 0.02, yaw: -0.15, h: 8 } };          // h：钟点
    const POLE = { x: -0.138, z: -0.062 };          // 站钟的柱子：每块台子的左后角
    const CQ = { GY: 0.028, WY: 0.02, rz: 0.05 };          // 重庆：江边步道顶面、江面；江在前面（z 从 rz 到前沿）
    const NB = { GY: 0.02, OFY: 0.12 }, NY = { GY: 0.022, SY: 0.018, s0: -0.03, s1: 0.045 };          // 内罗毕地面；纽约人行道、马路面、马路的两边
    const wdSS = (t) => t * t * (3 - 2 * t), wdC = (t) => Math.min(1, Math.max(0, t)), wdLerp = (a, b, k) => a + (b - a) * k;
    const wdRk = (T, a, b) => wdSS(wdC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const wdWin = (T, a, b, c, d) => wdRk(T, a, b) * (1 - wdRk(T, c, d));          // a…b 进、c…d 出
    const wdV = (x, y, z) => new V3(x, y, z);
    const wdMod = (a, n) => ((a % n) + n) % n;
    const wdAng = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    const wdSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const wdFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const wdM = (c, r = 0.8, e = {}) => wdFg(M(c, r, e));
    const wdBox = (w, h, d, mat, g, x, y, z, shadow = true) => { const m = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), shadow); m.position.set(x, y, z); g.add(m); return m; };
    const wdCyl = (r0, r1, h, mat, g, x, y, z, seg = 16, shadow = true) => { const m = wdSolid(new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat), shadow); m.position.set(x, y, z); g.add(m); return m; };
    const wdBall = (r, mat, g, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = wdSolid(new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); g.add(m); return m; };
    const wdFlat = (m) => { m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; return m; };
    // ── 台子的轮廓：前沿一条直线，后面一道弧（形状坐标：x，y = -z）；zb 给了就是前后两条直线之间的一条
    const wdDShape = (zf = WDZ.front, zb = null) => {
      const s = new THREE.Shape(), w2 = WD.W / 2;
      if (zb == null) { s.moveTo(-w2, -zf); s.lineTo(w2, -zf); s.lineTo(w2, -WDZ.end); s.absarc(0, -WDZ.zc, WDZ.r, WDZ.a0, WDZ.a1, false); s.lineTo(-w2, -zf); }
      else { s.moveTo(-w2, -zf); s.lineTo(w2, -zf); s.lineTo(w2, -zb); s.lineTo(-w2, -zb); s.lineTo(-w2, -zf); }
      return s;
    };
    const wdSlab = (shape, y0, y1, top, side) => {          // 一块有厚度的地：形状从 y0 拉到 y1，顶面一种材质、侧面一种
      const geo = new THREE.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false, curveSegments: 40 }); geo.rotateX(-Math.PI / 2); geo.translate(0, y0, 0);
      const m = new THREE.Mesh(geo, [side, side]); m.receiveShadow = true; m.castShadow = false; m.raycast = () => {}; m.userData.noFrame = true;
      const cg = new THREE.ShapeGeometry(shape, 40); cg.rotateX(-Math.PI / 2); const cap = wdFlat(new THREE.Mesh(cg, top)); cap.position.y = y1 + 0.0003; cap.receiveShadow = true; m.add(cap); m.userData.cap = cap;          // 顶面单独一层（不画三角形的折线）
      return m;
    };
    const wdFlatShape = (shape, mat, y) => { const g = new THREE.ShapeGeometry(shape, 32); g.rotateX(-Math.PI / 2); const m = wdFlat(new THREE.Mesh(g, mat)); m.position.y = y; m.receiveShadow = true; return m; };          // 地面上一块平的（草地、小路、人行横道）
    // ── 材质
    const wdTile = (base, line, n = 24) => canvasTex(256, 256, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); x.strokeStyle = line; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(0, (i * h) / 4); x.lineTo(w, (i * h) / 4); x.stroke(); for (let j = 0; j < 3; j++) { const xx = ((j + (i % 2) * 0.5) * w) / 3; x.beginPath(); x.moveTo(xx, (i * h) / 4); x.lineTo(xx, ((i + 1) * h) / 4); x.stroke(); } } }, [n, n]);
    const wdTexM = (tex, e = {}) => { const m = wdM(0xffffff, 0.9, { map: tex, ...e }); m.userData.inkKeepTextures = true; m.userData.base = new THREE.Color(0xffffff); return m; };
    const wdNYM = (c, r = 0.8, e = {}) => wdM(c, r, { emissive: 0xffa860, emissiveIntensity: 0.07, ...e });          // 纽约：清晨的金光，所有东西都带一点暖
    const wdMats = () => {
      const T = (SX.mat = {});
      T.base = wdM(0xe4ded2, 0.9); T.post = wdM(0x2c2f35, 0.5);
      // 重庆（夜）
      T.walk = wdTexM(wdTile('#555d70', 'rgba(28,32,44,0.55)', 26)); T.walkSide = wdM(0x3a4050, 0.9);
      T.water = wdM(0x1a2846, 0.25, { emissive: 0x13234a, emissiveIntensity: 0.7 });
      T.rock = wdM(0x353a46, 0.95); T.rock2 = wdM(0x2d313c, 0.95); T.quay = wdM(0x4a4f5c, 0.9);
      T.wood = wdM(0x4b3b31, 0.8); T.roof = wdM(0x262a31, 0.6); T.stilt = wdM(0x3a2f28, 0.8);
      T.tower = wdM(0x2b3349, 0.6); T.tower2 = wdM(0x343d55, 0.6);
      T.eave = wdM(0xffd28a, 0.5, { emissive: 0xffb54a, emissiveIntensity: 0.8 });          // 屋檐上一串串暖黄的灯
      T.lantern = wdM(0xffc06a, 0.5, { emissive: 0xff9a3a, emissiveIntensity: 0.9 });
      T.lampHead = wdM(0xfff0d0, 0.5, { emissive: 0xffd9a0, emissiveIntensity: 1.0 });
      T.table = wdM(0x6b5544, 0.7); T.stool = wdM(0x8a6a4e, 0.7); T.pot = wdM(0x8f8a82, 0.35);
      T.broth = wdTexM(canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#c8282c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { x.fillStyle = i % 3 ? 'rgba(120,10,10,0.5)' : 'rgba(255,170,90,0.6)'; x.beginPath(); x.arc((i * 37.7) % w, (i * 53.3) % h, 2 + (i % 4), 0, 7); x.fill(); } x.strokeStyle = '#d9b46a'; x.lineWidth = 7; for (const p of [w / 3, (2 * w) / 3]) { x.beginPath(); x.moveTo(p, 0); x.lineTo(p, h); x.stroke(); x.beginPath(); x.moveTo(0, p); x.lineTo(w, p); x.stroke(); } }), { emissive: 0x9a1810, emissiveIntensity: 0.35 });          // 九宫格红汤
      T.bowl = wdM(0xf2efe8, 0.4); T.noodle = wdM(0xf3e3b0, 0.6); T.stick = wdM(0xd9c49a, 0.6); T.phone = wdM(0x1c1d22, 0.3, { emissive: 0x8fb8ff, emissiveIntensity: 0.0 });
      T.case = wdM(0x2a2420, 0.6); T.purse = wdM(0x7a4a3a, 0.7);
      // 内罗毕（下午的大太阳）
      T.grass = wdTexM(canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#d2bf7c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { x.fillStyle = `rgba(${150 + (i % 5) * 18},${125 + (i % 7) * 12},${60 + (i % 3) * 14},0.45)`; x.fillRect((i * 37.1) % w, (i * 71.3) % h, 1.4, 3 + (i % 4)); } }, [6, 6]));
      T.nbSide = wdM(0xa48d5e, 0.95); T.path = wdM(0xe6d4a4, 0.95); T.dust = wdM(0xd9b98a, 0.95);
      T.office = wdM(0xece4d4, 0.85); T.officeFloor = wdM(0xc9bda6, 0.85); T.desk = wdM(0xf2efe8, 0.6); T.laptop = wdM(0x3a3d44, 0.4); T.screen = wdM(0x9fc4e8, 0.3, { emissive: 0xbfe0ff, emissiveIntensity: 0.5 });
      T.glassNB = wdM(0x9fc3dd, 0.3, { emissive: 0xc8e2f4, emissiveIntensity: 0.3 });
      T.bldg = wdM(0xe8dcc4, 0.8); T.bldg2 = wdM(0xd8ccb4, 0.8); T.kicc = wdTexM(canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#c38d66'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(80,45,30,0.35)'; for (let i = 0; i < 16; i++) x.fillRect(i * 8, 0, 3, h); x.fillStyle = 'rgba(255,240,220,0.25)'; for (let j = 0; j < 14; j++) x.fillRect(0, j * 9, w, 2); }, [3, 1]));
      T.kiccTop = wdM(0xb57a52, 0.7);
      T.acacia = wdM(0x6d7a42, 0.9); T.bark = wdM(0x5a4636, 0.9);
      T.giraffe = wdTexM(canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#f0dcae'; x.fillRect(0, 0, w, h); x.fillStyle = '#b8702e'; for (let i = 0; i < 26; i++) { const cx = (i * 29.3) % w, cy = (i * 47.7) % h; x.beginPath(); x.moveTo(cx - 9, cy - 6); x.lineTo(cx + 8, cy - 8); x.lineTo(cx + 10, cy + 6); x.lineTo(cx - 6, cy + 9); x.closePath(); x.fill(); } }, [2, 2]));
      T.giraffeDark = wdM(0x6a4424, 0.8); T.eleph = wdM(0x9a948e, 0.85); T.elephDark = wdM(0x7e7872, 0.85); T.tusk = wdM(0xf4eedd, 0.5);
      T.cloth = [0xc8282c, 0x3a6fb0, 0xe0b040, 0x4a8a5a].map((c) => wdM(c, 0.8));          // 集市上编织包的颜色
      T.canvas = [['#e9a24a', '#c4552e', '#2f2a26'], ['#7fb2d6', '#e8d27a', '#3b6b3e'], ['#d65a3a', '#f2c94c', '#6b3a2a']].map(([a, b, c]) => wdTexM(canvasTex(96, 72, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = c; x.beginPath(); x.ellipse(w * 0.32, h * 0.8, 14, 4, 0, 0, 7); x.fill(); x.fillRect(w * 0.3, h * 0.45, 3, h * 0.35); x.beginPath(); x.ellipse(w * 0.32, h * 0.42, 16, 6, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(w * 0.72, h * 0.72, 10, 7, 0, 0, 7); x.fill(); x.fillRect(w * 0.78, h * 0.5, 2, h * 0.25); })));          // 几幅画：落日、草原上的树和长颈鹿
      T.frame = wdM(0x5a4030, 0.7); T.tableNB = wdM(0x8a6a48, 0.8);
      // 纽约（清晨）
      T.sidewalk = wdTexM(wdTile('#cfc9bf', 'rgba(120,112,100,0.45)', 22), { emissive: 0xffa860, emissiveIntensity: 0.06 }); T.nySide = wdNYM(0x9a958c, 0.9);
      T.asphalt = wdNYM(0x6c7079, 0.9); T.lane = wdNYM(0xf2efe6, 0.6); T.parkG = wdNYM(0x93ad6e, 0.95); T.parkPath = wdNYM(0xe2d9c4, 0.9);
      T.tree = wdNYM(0x6f9158, 0.9); T.trunk = wdNYM(0x6a5444, 0.9);
      T.nyB = wdNYM(0xd2c7b8, 0.8); T.nyB2 = wdNYM(0xb9b6b4, 0.8); T.nyGlass = wdNYM(0x9fb6c8, 0.3, { emissive: 0xffc890, emissiveIntensity: 0.25 });
      T.cafe = wdNYM(0x7a4a36, 0.8); T.cafeWin = wdM(0x5a3a2a, 0.4, { emissive: 0xffc77a, emissiveIntensity: 0.8 }); T.awn = wdTexM(canvasTex(64, 32, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f2efe6' : '#2f6a4a'; x.fillRect((i * w) / 8, 0, w / 8, h); } }));
      T.taxi = wdM(0xf2c22e, 0.5); T.carGrey = wdNYM(0x8a9098, 0.5); T.carGlass = wdM(0x2b3540, 0.3); T.tyre = wdM(0x1c1c1f, 0.7); T.taxiSign = wdM(0xfff2c0, 0.4, { emissive: 0xffe08a, emissiveIntensity: 0.6 });
      T.rail = wdNYM(0x2f5a3c, 0.5); T.globe = wdM(0x8fe0a0, 0.3, { emissive: 0x6fd890, emissiveIntensity: 0.9 }); T.hole = wdM(0x1b1d22, 0.9);
      T.cup = wdM(0xf4f1ea, 0.4); T.bagel = wdM(0xc89a5a, 0.7); T.bike = wdM(0x2f4f7a, 0.4);
    };
    // ── 站钟：三只一模一样（白钟面、黑指针、红秒针头上一个红圆片），都正对着我们
    const wdClockTex = () => SX.clkTex || (SX.clkTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#f7f5ef'; x.beginPath(); x.arc(128, 128, 127, 0, 7); x.fill(); x.fillStyle = '#1d1d20'; for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, big = i % 5 === 0; x.save(); x.translate(128 + Math.sin(a) * 118, 128 - Math.cos(a) * 118); x.rotate(a); x.fillRect(big ? -5 : -1.6, 0, big ? 10 : 3.2, big ? 30 : 8); x.restore(); } }));
    const wdClock = (R = 0.04) => {
      const g = new THREE.Group(), rim = wdM(0x2a2c31, 0.45), face = wdTexM(wdClockTex());
      const b = wdSolid(new THREE.Mesh(new THREE.CylinderGeometry(R + 0.004, R + 0.004, 0.009, 48), rim), false); b.rotation.x = Math.PI / 2; g.add(b);
      const fc = wdFlat(new THREE.Mesh(new THREE.CircleGeometry(R, 48), face)); fc.position.z = 0.0047; g.add(fc);
      const hm = wdM(0x18181b, 0.4), sm = wdM(0xc8282c, 0.5, { emissive: 0xff2a1a, emissiveIntensity: 0 });
      const hands = joint(g, 0, 0, 0.0075), hr = joint(hands, 0, 0, 0.0008), mn = joint(hands, 0, 0, 0.0022), sc = joint(hands, 0, 0, 0.0036);
      { const m = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(R * 0.15, R * 0.62, 0.0012), hm), false); m.position.y = R * 0.22; hr.add(m); }
      { const m = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(R * 0.1, R * 0.92, 0.0012), hm), false); m.position.y = R * 0.34; mn.add(m); }
      { const m = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(R * 0.045, R * 0.9, 0.0012), sm), false); m.position.y = R * 0.28; sc.add(m); const d = wdSolid(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.14, R * 0.14, 0.0012, 20), sm), false); d.rotation.x = Math.PI / 2; d.position.y = R * 0.62; sc.add(d); }          // 红秒针，头上一个红圆片（站台钟那样）
      hands.add(wdFlat(new THREE.Mesh(new THREE.CircleGeometry(R * 0.06, 12), sm))).position.z = 0.0045;
      wdBox(0.008, 0.012, 0.008, rim, g, 0, -R - 0.009, 0, false);          // 钟和柱子的接头
      return { g, R, hr, mn, sc, sm, mats: [rim, face, hm, sm] };
    };
    const wdClockSet = (c, h, secs) => {          // 钟点 h 点整，过了 secs 秒：秒针一秒一跳（跳的那一下很快）
      const s = Math.max(0, secs), whole = Math.floor(s), tick = whole + wdSS(wdC((s - whole) / 0.14));
      c.sc.rotation.z = -(tick / 60) * Math.PI * 2; c.mn.rotation.z = 0; c.hr.rotation.z = -((h % 12) / 12) * Math.PI * 2;
    };
    // ── 人
    const wdPerson = (H, o = {}, parent = TH) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe6c3a2, 0.62), top = mk(o.top ?? 0x34506f, 0.85), legs = mk(o.legs ?? 0x3a3d45, 0.8), shoe = mk(o.shoe ?? 0x222226, 0.6);
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: top, upper: top, fore: top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x1e1712, 0.9); hairCap(P, hair);
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.008 * H, 0.042 * H, 0.03 * H); f.scale.set(1.9, 0.6, 1.0); f.rotation.z = -0.2; }
      if (o.bob) { const b = mesh(new THREE.SphereGeometry(0.063 * H, 18, 12), hair, P.head, 0, -0.012 * H, -0.012 * H); b.scale.set(1.06, 0.92, 1.0); }
      if (o.pony) { const p = mesh(new THREE.SphereGeometry(0.026 * H, 12, 10), hair, P.head, 0, 0.0, -0.07 * H); p.scale.set(0.8, 1.6, 0.8); }
      if (o.curly) { for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; mesh(new THREE.SphereGeometry(0.024 * H, 10, 8), hair, P.head, Math.sin(a) * 0.045 * H, 0.03 * H + Math.cos(a * 2) * 0.006 * H, Math.cos(a) * 0.04 * H - 0.01 * H); } }          // 短卷发
      if (o.collar != null) { const c = mesh(new THREE.TorusGeometry(0.026 * H, 0.008 * H, 6, 18), mk(o.collar, 0.8), P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2; }
      if (o.coat != null) { const cm = mk(o.coat, 0.85); const c = mesh(new THREE.CylinderGeometry(0.075 * H, 0.1 * H, 0.2 * H, 16, 1, true), cm, P.spine, 0, 0.0, 0); c.material.side = THREE.DoubleSide; }          // 外套的下摆
      if (o.cap != null) { const cm = mk(o.cap, 0.7); const c = mesh(new THREE.SphereGeometry(0.064 * H, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), cm, P.head, 0, 0.016 * H, -0.004 * H); c.scale.set(1, 0.9, 1.05); mesh(new THREE.BoxGeometry(0.06 * H, 0.006 * H, 0.05 * H), cm, P.head, 0, 0.02 * H, 0.06 * H); }          // 运动帽
      if (o.bag === 'case') { P.bagM = mesh(new THREE.BoxGeometry(0.1 * H, 0.075 * H, 0.025 * H), SX.mat.case, P.hand[1], 0, -0.06 * H, 0); }          // 公文包
      if (o.bag === 'purse') { const b = mesh(new THREE.BoxGeometry(0.06 * H, 0.06 * H, 0.03 * H), SX.mat.purse, P.spine, 0.1 * H, 0.08 * H, 0.0); b.rotation.z = 0.1; }          // 挎包
      if (o.bag === 'pack') { mesh(new THREE.BoxGeometry(0.11 * H, 0.15 * H, 0.05 * H), mk(o.packC ?? 0x3a4a5a, 0.8), P.spine, 0, 0.18 * H, -0.07 * H); }          // 双肩包
      for (const m of mats) m.userData.inkFg = true;
      P.root.visible = false; parent.add(P.root); setFace(P, o.face || 'smile'); return P;
    };
    const wdFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    const wdSitFix = (F, sit) => { if (sit <= 0.001) return; for (const i of [0, 1]) F.shin[i].rotation.x += 1.45 * sit; F.root.position.y = F.baseY - poseLegDrop(F); };          // 坐着：小腿垂下来，脚踩地
    const wdArmTo = (F, i, wp, w, pole) => { if (w <= 0.001) return; F.root.updateMatrixWorld(true); const loc = F.spine.worldToLocal(wp.clone()); poseArm(F, i, loc, pole || poseV(i ? 1 : -1, -1, 0), w); };          // 一只手够到一个点（世界坐标）
    const wdBW = (g, x, y, z) => { g.updateMatrixWorld(true); return g.localToWorld(wdV(x, y, z)); };          // 台子坐标 → 世界坐标
    const wdTH = (g, x, y, z) => TH.worldToLocal(wdBW(g, x, y, z));          // 台子坐标 → 台面坐标（飘字、光跟着）
    const wdSpineW = (F, x, y, z) => { F.root.updateMatrixWorld(true); return F.spine.localToWorld(wdV(x * F.H, y * F.H, z * F.H)); };          // 身子坐标（以人高为单位）→ 世界坐标
    const wdTurn = (F, want, dt) => { const d = wdAng(want - F.root.rotation.y); F.root.rotation.y = SX.ff ? want : F.root.rotation.y + d * Math.min(1, dt * 6); };
    const wdStand = (F, x, z, gy, yaw, pose, dt, k) => { F.root.visible = k > 0.01; F.root.position.set(x, 0, z); F.baseY = gy; wdTurn(F, yaw, dt); poseSet(F, pose); poseTick(F, SX.t, dt); F.root.scale.setScalar(Math.max(0.001, wdSS(k))); };
    const wdGrowParts = (list, k) => { for (const o of list) { const q = wdSS(wdC((k - (o.userData.a || 0)) / 0.4)); o.visible = q > 0.004; o.scale.set(o.userData.sx ?? 1, Math.max(0.001, q) * (o.userData.sy ?? 1), o.userData.sz ?? 1); } };          // 一件件从台子里立起来
    const wdPool = (g, r, col = 0xffc27a) => { const p = glowPool(r, col, 0.0); g.add(p); return p; };
    // ── 一块台子：底座 + 站钟（柱子在左后角，钟面正对我们）
    const wdBoard = (k) => {
      const C = CITY[k], T = SX.mat, g = new THREE.Group(); g.rotation.y = C.yaw;
      const topM = wdM(0xece8df, 0.9); topM.userData.base = topM.color.clone();
      const base = wdSlab(wdDShape(), 0, WD.BY, topM, T.base); g.add(base);
      const pole = wdCyl(0.0028, 0.0034, 1, T.post, g, POLE.x, 0, POLE.z, 8); wdCyl(0.008, 0.009, 0.004, T.post, g, POLE.x, WD.BY + 0.002, POLE.z, 12);          // 站钟的柱子，脚下一块圆座
      const clk = wdClock(); g.add(clk.g); clk.g.rotation.y = -C.yaw;
      const content = joint(g), sky = joint(g);
      const flash = wdPool(g, 0.26, 0xfff0c8); flash.position.set(0, WD.BY + 0.03, -0.01);          // 读完第 3 段一起亮的那一下
      return { k, g, C, clk, pole, topM, base, content, sky, flash, act: 0, s: 1, x: 0, z: C.z };
    };
    // ── 天上：月亮、太阳（发光的圆，周围一圈光）
    const wdOrb = (B, x, y, z, r, col, halo, hr, op) => { const s = wdFlat(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: col, emissiveIntensity: 1.15, roughness: 1 }))); s.position.set(x, y, z); B.sky.add(s); const h = glowHalo(hr, halo, op); h.position.copy(s.position); B.sky.add(h); return { s, h, op }; };
    // ── 重庆：江在前面，江边步道，后面洪崖洞层层的吊脚楼和高楼
    const wdWinTex = (cols, rows, warm, seed = 1) => canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const q = (r * 7 + c * 13 + seed * 5) % 9; if (q === 0 || q === 4) continue; x.fillStyle = warm ? (q % 3 ? '#ffc874' : '#ffe2a8') : (q % 3 ? '#cfe0ff' : '#ffe0a0'); x.fillRect(((c + 0.2) * w) / cols, ((r + 0.25) * h) / rows, (w / cols) * 0.6, (h / rows) * 0.5); } });
    const wdRoof = (w, d, h, mat) => {          // 坡屋顶：前后两坡，四角往上翘一点
      const g = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-d / 2, 0); sh.lineTo(d / 2, 0); sh.lineTo(0, h); sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false }); geo.translate(0, 0, -w / 2); geo.rotateY(Math.PI / 2); g.add(wdSolid(new THREE.Mesh(geo, mat)));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const c = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.0022, 0.004), mat)); c.position.set(sx * (w / 2 - 0.003), 0.002, sz * (d / 2 - 0.001)); c.rotation.z = sx * 0.45; g.add(c); }
      return g;
    };
    const wdHongya = (g) => {          // 洪崖洞：一层层吊脚楼贴着崖壁往上叠，屋檐一串串暖光、檐下灯笼；最上面一座小楼阁
      const T = SX.mat, cx = -0.034, parts = [], eaves = [], wins = [], halos = [], tiers = 4; let yTop = 0;
      for (let i = 0; i < tiers; i++) {
        const w = 0.17 - i * 0.022, d = 0.025, zF = -0.058 - i * 0.012, y0 = 0.044 + i * 0.023, x = cx + (i % 2 ? 0.004 : -0.004), tg = new THREE.Group();
        if (i > 0) { const rk = wdBox(w + 0.004, y0 - CQ.GY, 0.014, i % 2 ? T.rock : T.rock2, tg, x, (CQ.GY + y0) / 2, zF - d + 0.006); rk.castShadow = false; }          // 崖壁
        const wm = wdM(0x4b3b31, 0.8, { emissive: 0xffffff, emissiveMap: wdWinTex(Math.round(w / 0.013), 2, true, i + 1), emissiveIntensity: 0.6 }); wm.userData.inkKeepTextures = true; wins.push(wm);
        const bd = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(w, 0.017, d), [T.wood, T.wood, T.wood, T.wood, wm, T.wood])); bd.position.set(x, y0 + 0.0085, zF - d / 2); tg.add(bd);
        const rf = wdRoof(w + 0.014, d + 0.012, 0.008, T.roof); rf.position.set(x, y0 + 0.017, zF - d / 2); tg.add(rf);
        eaves.push(wdBox(w + 0.012, 0.0018, 0.002, T.eave, tg, x, y0 + 0.0175, zF + 0.0055, false));          // 前檐一串灯
        for (const sx of [-1, -0.33, 0.33, 1]) { const lx = x + sx * (w / 2 - 0.012); const l = wdSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0028, 10, 8), T.lantern), false); l.position.set(lx, y0 + 0.012, zF + 0.004); tg.add(l); const h = glowHalo(0.016, 0xffb860, 0); h.position.set(lx, y0 + 0.014, zF + 0.008); tg.add(h); halos.push({ h, x: lx }); }          // 檐下的灯笼和它的光晕
        if (i === 0) for (let sx = -w / 2 + 0.006; sx <= w / 2 - 0.004; sx += 0.016) wdBox(0.0024, y0 - CQ.GY, 0.0024, T.stilt, tg, x + sx, (CQ.GY + y0) / 2, zF - 0.003);          // 吊脚：一根根木柱撑在江边
        g.add(tg); parts.push(tg); yTop = y0 + 0.025;
      }
      { const tg = new THREE.Group(), zF = -0.058 - tiers * 0.012 + 0.004;          // 顶上的小楼阁：两重檐
        wdBox(0.052, yTop - CQ.GY, 0.014, T.rock2, tg, cx, (CQ.GY + yTop) / 2, zF - 0.02).castShadow = false;
        const wm = wdM(0x4b3b31, 0.8, { emissive: 0xffffff, emissiveMap: wdWinTex(3, 1, true, 9), emissiveIntensity: 0.6 }); wm.userData.inkKeepTextures = true; wins.push(wm);
        const bd = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.015, 0.02), [T.wood, T.wood, T.wood, T.wood, wm, T.wood])); bd.position.set(cx, yTop + 0.0075, zF - 0.01); tg.add(bd);
        const r1 = wdRoof(0.058, 0.03, 0.008, T.roof); r1.position.set(cx, yTop + 0.015, zF - 0.01); tg.add(r1);
        wdBox(0.026, 0.01, 0.014, T.wood, tg, cx, yTop + 0.028, zF - 0.01); const r2 = wdRoof(0.038, 0.024, 0.009, T.roof); r2.position.set(cx, yTop + 0.033, zF - 0.01); tg.add(r2);
        eaves.push(wdBox(0.056, 0.0018, 0.002, T.eave, tg, cx, yTop + 0.0155, zF + 0.0055, false), wdBox(0.036, 0.0018, 0.002, T.eave, tg, cx, yTop + 0.0335, zF + 0.002, false));
        g.add(tg); parts.push(tg); }
      return { parts, eaves, wins, halos };
    };
    const wdTowers = (g) => {          // 洪崖洞后面的高楼：深蓝灰的楼身，窗格亮着
      const T = SX.mat, list = [];
      for (const [x, z, w, d, h, s] of [[-0.012, -0.128, 0.028, 0.02, 0.128, 2], [0.04, -0.118, 0.026, 0.02, 0.112, 3], [0.098, -0.082, 0.03, 0.026, 0.138, 4], [0.134, -0.046, 0.024, 0.02, 0.098, 5]]) {
        const wm = wdM(0x2b3349, 0.6, { emissive: 0xffffff, emissiveMap: wdWinTex(4, Math.round(h / 0.012), false, s), emissiveIntensity: 0.4 }); wm.userData.inkKeepTextures = true;
        const m = new THREE.Group(); m.position.set(x, CQ.GY, z); g.add(m);
        const b = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [s % 2 ? T.tower : T.tower2, s % 2 ? T.tower : T.tower2, T.tower, T.tower, wm, T.tower])); b.position.y = h / 2; m.add(b);
        wdBox(w * 0.5, 0.008, d * 0.5, T.tower2, m, 0, h + 0.004, 0);          // 楼顶的小方块
        list.push({ m, wm, x });
      }
      return list;
    };
    const wdBoat = (cols) => {          // 江上的游船：深色船身、两层船舱，轮廓一圈圈彩色的灯，船舱窗里暖光
      const g = new THREE.Group(), L = 0.1, Wb = 0.027;
      const hullM = wdM(0x22262e, 0.6), cabM = wdM(0xe6e1d6, 0.7), cabM2 = wdM(0xd8d2c6, 0.7);
      { const sh = new THREE.Shape(); sh.moveTo(-L / 2, -Wb / 2); sh.lineTo(L / 2 - 0.016, -Wb / 2); sh.quadraticCurveTo(L / 2 + 0.005, 0, L / 2 - 0.016, Wb / 2); sh.lineTo(-L / 2, Wb / 2); sh.closePath(); const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.01, bevelEnabled: false }); geo.rotateX(-Math.PI / 2); g.add(wdSolid(new THREE.Mesh(geo, hullM))); }
      wdBox(L * 0.66, 0.012, Wb * 0.82, cabM, g, -0.008, 0.016, 0); wdBox(L * 0.42, 0.011, Wb * 0.7, cabM2, g, -0.013, 0.0275, 0); wdBox(L * 0.16, 0.008, Wb * 0.5, cabM, g, -0.016, 0.037, 0);
      const lm = cols.map((c) => wdM(c, 0.5, { emissive: c, emissiveIntensity: 1.0 }));
      [[0.0105, L * 0.88, Wb + 0.0012], [0.0222, L * 0.66, Wb * 0.82 + 0.0012], [0.0332, L * 0.42, Wb * 0.7 + 0.0012], [0.0412, L * 0.16, Wb * 0.5 + 0.0012]].forEach(([y, l, w], i) => wdBox(l, 0.0018, w, lm[i % lm.length], g, i ? (i === 1 ? -0.008 : i === 2 ? -0.013 : -0.016) : -0.006, y, 0, false));
      const winM = wdM(0x2b2f38, 0.5, { emissive: 0xffd9a0, emissiveIntensity: 0.8 }); for (let i = 0; i < 7; i++) wdBox(0.006, 0.005, 0.0008, winM, g, -0.038 + i * 0.009, 0.017, Wb * 0.41 + 0.0005, false); for (let i = 0; i < 4; i++) wdBox(0.006, 0.005, 0.0008, winM, g, -0.03 + i * 0.009, 0.0285, Wb * 0.35 + 0.0005, false);          // 船舱的窗
      const halo = glowHalo(0.05, cols[0], 0.0); halo.position.set(0, 0.025, 0); g.add(halo);
      return { g, lm, halo, mats: [hullM, cabM, cabM2, winM, ...lm] };
    };
    const wdStreakTex = () => SX.streak || (SX.streak = canvasTex(32, 128, (x, w, h) => { for (let y = 0; y < h; y++) { const a = Math.pow(1 - y / h, 1.2) * (0.55 + 0.45 * Math.sin(y * 0.9)); x.fillStyle = `rgba(255,255,255,${Math.max(0, a)})`; x.fillRect(w * 0.25 + Math.sin(y * 0.5) * 3, y, w * 0.5, 1); } }));
    const wdStreak = (w, l, col, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), new THREE.MeshBasicMaterial({ map: wdStreakTex(), color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; wdFlat(m); m.renderOrder = 3; m.userData.op = op; return m; };          // 灯在江面上的倒影：一道道竖着的碎光
    const wdChongqing = (B) => {
      const T = SX.mat, g = B.content, Q = (SX.cq = { B, grow: [] });
      const add = (o, a) => { o.userData.a = a; g.add(o); Q.grow.push(o); return o; };
      const land = new THREE.Group(); land.add(wdSlab(wdDShape(CQ.rz), WD.BY, CQ.GY, T.walk, T.walkSide));          // 江边的步道一直铺到洪崖洞脚下
      Q.water = wdSlab(wdDShape(WDZ.front, CQ.rz), WD.BY, CQ.WY, T.water, T.water); land.add(Q.water);          // 前面是江（台子前沿切开看得到水）
      add(land, 0);
      { const rl = new THREE.Group(); wdBox(WD.W - 0.002, 0.004, 0.005, T.quay, rl, 0, CQ.GY + 0.002, CQ.rz - 0.0025); add(rl, 0.25); }          // 步道临江一道矮矮的石沿
      const hy = wdHongya(g); Q.hy = hy; hy.parts.forEach((p, i) => { p.userData.a = 0.18 + i * 0.07; Q.grow.push(p); });
      Q.towers = wdTowers(g); Q.towers.forEach((t, i) => { t.m.userData.a = 0.32 + i * 0.04; Q.grow.push(t.m); });
      Q.streaks = []; for (let i = 0; i < 13; i++) { const s = wdStreak(0.009, 0.075, i % 3 ? 0xffc070 : 0xffe0a8, 0.75); s.position.set(-0.132 + i * 0.022, CQ.WY + 0.0006, 0.09); g.add(s); Q.streaks.push(s); }          // 江面上洪崖洞和高楼的倒影
      Q.boats = [wdBoat([0xff5fb4, 0x5fd8ff, 0xffd060]), wdBoat([0x6fe0ff, 0xffc04a, 0xff6a9a])];
      Q.boats.forEach((b, i) => { b.lane = i ? 0.112 : 0.077; b.off = i * 0.2 - 0.075; g.add(b.g); b.refl = [0, 1, 2].map((j) => { const s = wdStreak(0.012, 0.06, [0xff8ad0, 0x8ae6ff, 0xffd27a][j], 0); g.add(s); return s; }); });          // 两条游船，船下面三道彩色倒影
      Q.lamps = [-0.142, 0.142].map((x) => { const l = new THREE.Group(); wdCyl(0.0014, 0.0018, 0.085, T.post, l, 0, 0.0425, 0, 6); wdBox(0.009, 0.006, 0.009, T.lampHead, l, 0, 0.087, 0, false); const h = glowHalo(0.032, 0xffd49a, 0.7); h.position.y = 0.087; l.add(h); l.position.set(x, CQ.GY, CQ.rz - 0.008); add(l, 0.4); return h; });
      Q.pools = {}; for (const [k, r] of [['hot', 0.085], ['folk', 0.07], ['bal', 0.06]]) { const p = wdPool(g, r); p.position.y = CQ.GY + 0.0012; Q.pools[k] = p; }
      // 火锅：一张圆桌，九宫格红汤冒着热气；左右两个人在锅里涮，对着我们的她捧着一碗小面
      Q.hot = { x: -0.072, z: -0.014 }; const TY = 0.053; Q.TY = TY; const ht = new THREE.Group(); ht.position.set(Q.hot.x, CQ.GY, Q.hot.z);
      { wdCyl(0.028, 0.028, 0.003, T.table, ht, 0, TY, 0, 28); wdCyl(0.003, 0.0045, TY, T.table, ht, 0, TY / 2, 0, 8);
        Q.potM = wdCyl(0.0125, 0.0112, 0.009, T.pot, ht, 0.003, TY + 0.006, 0.008, 24);
        const br = wdFlat(new THREE.Mesh(new THREE.CircleGeometry(0.0113, 24), T.broth)); br.rotation.x = -Math.PI / 2; br.position.set(0.003, TY + 0.0108, 0.008); ht.add(br); Q.broth = br;
        { const chili = wdM(0xb81e1e, 0.5, { emissive: 0x801010, emissiveIntensity: 0.3 }); for (const [x, z, a] of [[-0.004, 0.0, 0.4], [0.006, 0.007, 1.9], [0.004, -0.002, 3.0], [0.0, 0.009, 2.3]]) { const m = wdSolid(new THREE.Mesh(new THREE.CapsuleGeometry(0.0007, 0.0022, 3, 6), chili), false); m.rotation.set(Math.PI / 2, 0, a); m.position.set(0.003 + x, TY + 0.0112, 0.008 + z); ht.add(m); } }          // 红汤上漂着的干辣椒
        Q.potParts = ht.children.slice(2);
        for (const [a, c] of [[0.6, 0xe7e2d4], [2.5, 0x9bb07a], [0.0, 0xd9a6a0]]) wdCyl(0.0045, 0.004, 0.002, wdM(c, 0.7), ht, Math.cos(a) * 0.021, TY + 0.0025, Math.sin(a) * 0.021, 12, false); }          // 桌上几碟菜
      add(ht, 0.55); Q.hotG = ht;
      Q.steam = []; for (let i = 0; i < 6; i++) { const s = glowHalo(0.01, 0xf4f1ea, 0.0); s.material.blending = THREE.NormalBlending; g.add(s); Q.steam.push(s); }
      const seat = (x, z) => { const s = wdCyl(0.0075, 0.007, 0.034, T.stool, g, x, CQ.GY + 0.017, z, 12); s.userData.a = 0.55; Q.grow.push(s); };
      Q.diners = [
        { F: wdPerson(WD.H, { top: 0x6d7f8e, legs: 0x3a3d45, hair: 0x1c1612, fringe: true }, g), x: Q.hot.x - 0.039, z: Q.hot.z, yaw: Math.PI / 2, ph: 0 },
        { F: wdPerson(WD.H * 0.95, { woman: true, top: 0xb58a6a, legs: 0x3a3a44, hair: 0x2a1c14, bob: true }, g), x: Q.hot.x, z: Q.hot.z - 0.034, yaw: 0, ph: 0.4, noodle: true },
        { F: wdPerson(WD.H, { top: 0x8a8f7a, legs: 0x2e3038, hair: 0x231a14 }, g), x: Q.hot.x + 0.039, z: Q.hot.z + 0.002, yaw: -Math.PI / 2, ph: 0.55 },
      ];
      const sticks = (d) => { d.stick = new THREE.Group(); for (const s of [-1, 1]) { const st = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0008, 0.0008, 0.024), T.stick), false); st.position.set(s * 0.0008, 0, 0.009); d.stick.add(st); } d.F.hand[1].add(d.stick); d.stick.position.y = -0.016 * WD.H; };
      for (const d of Q.diners) { seat(d.x, d.z); sticks(d); }
      { const d = Q.diners[1]; d.bowl = new THREE.Group(); const bw = wdSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.005, 0.0075, 18, 1, true), T.bowl)); bw.material.side = THREE.DoubleSide; d.bowl.add(bw); wdCyl(0.005, 0.005, 0.001, T.bowl, d.bowl, 0, -0.0035, 0, 12, false); const soup = wdFlat(new THREE.Mesh(new THREE.CircleGeometry(0.0078, 18), T.broth)); soup.rotation.x = -Math.PI / 2; soup.position.y = 0.002; d.bowl.add(soup); { const gm = wdM(0x6a9a4a, 0.7); for (const [x, z] of [[-0.002, 0.001], [0.002, -0.002], [0.0, 0.003], [0.003, 0.002]]) wdBall(0.0008, gm, d.bowl, x, 0.0024, z); const nm = SX.mat.noodle; for (const [x, z, a] of [[-0.001, -0.001, 0.3], [0.001, 0.001, 1.6]]) { const n = wdSolid(new THREE.Mesh(new THREE.TorusGeometry(0.0028, 0.0005, 4, 10), nm), false); n.rotation.set(Math.PI / 2, 0, a); n.position.set(x, 0.0022, z); d.bowl.add(n); } } g.add(d.bowl); Q.bowl = d.bowl;          // 一碗红油小面：面、葱花
        d.strands = new THREE.Group(); for (let i = 0; i < 4; i++) { const n = wdSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.00045, 0.00045, 0.016, 4), T.noodle), false); n.position.set((i - 1.5) * 0.001, -0.008, 0.02); d.strands.add(n); } d.stick.add(d.strands); }
      // 急着下班回家的两个人；不着急、沿江逛着自拍的一对
      Q.rush = [
        { F: wdPerson(WD.H * 1.04, { top: 0x2d3446, legs: 0x23262e, hair: 0x15110e, collar: 0xe9e6de, bag: 'case', face: 'focus' }, g), off: 0, z: 0.019 },
        { F: wdPerson(WD.H * 0.97, { woman: true, top: 0x7c6f62, coat: 0x7c6f62, legs: 0x2e2c34, hair: 0x241912, pony: true, bag: 'purse', face: 'focus' }, g), off: 1.3, z: 0.022 },
      ];
      Q.pair = [
        { F: wdPerson(WD.H * 0.96, { woman: true, top: 0xa9b6c8, legs: 0x3d4250, hair: 0x2a1c14, bob: true, face: 'joy' }, g), dz: 0, dx: 0 },
        { F: wdPerson(WD.H * 1.03, { top: 0x5d6b62, legs: 0x34363e, hair: 0x1a1410, fringe: true, face: 'joy' }, g), dz: 0.009, dx: 0.025 },
      ];
      Q.phone = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0055, 0.0095, 0.0012), T.phone), false); Q.pair[0].F.hand[1].add(Q.phone); Q.phone.position.set(0, -0.02 * WD.H, 0.004);
      Q.people = [...Q.diners.map((d) => d.F), ...Q.rush.map((r) => r.F), ...Q.pair.map((r) => r.F)];
      // 天上：一轮月亮
      SX.moon = wdOrb(B, 0.105, 0.215, -0.09, 0.012, 0xf3ecd6, 0xd8e2ff, 0.034, 0.45);
      for (const o of Q.grow) { o.visible = false; o.scale.set(1, 0.001, 1); }
      return Q;
    };
    // ── 内罗毕：后面一排天际线（肯雅塔国际会议中心：圆柱楼、顶上一圈平台、旁边的圆锥会堂）；左边办公室、左前集市、右边草地上的长颈鹿和大象、前面小路
    const wdAcacia = (g, x, z, s = 1) => { const t = new THREE.Group(); t.position.set(x, NB.GY, z); t.scale.setScalar(s); const T = SX.mat; wdCyl(0.003, 0.004, 0.1, T.bark, t, 0, 0.05, 0, 6); for (const [a, l] of [[0.5, 0.05], [-0.6, 0.045]]) { const b = wdCyl(0.0018, 0.0024, l, T.bark, t, Math.sin(a) * l * 0.4, 0.1 + l * 0.35, 0, 5); b.rotation.z = -a; } for (const [dx, dy, r] of [[-0.024, 0.138, 0.032], [0.022, 0.142, 0.03], [0, 0.15, 0.026]]) wdBall(r, T.acacia, t, dx, dy, 0, 1, 0.32, 0.8); g.add(t); return t; };          // 金合欢树：平平的树冠
    const wdGiraffe = () => {          // 长颈鹿：身子、四条长腿、长脖子（能低头够树叶）、头上两只小角、尾巴
      const T = SX.mat, g = new THREE.Group(), mats = [T.giraffe, T.giraffeDark];
      wdBall(0.024, T.giraffe, g, 0, 0.1, 0, 1.45, 0.9, 0.8);
      for (const [x, z] of [[-0.024, -0.009], [-0.024, 0.009], [0.022, -0.009], [0.022, 0.009]]) { wdCyl(0.0034, 0.0026, 0.092, T.giraffe, g, x, 0.046, z, 8); wdCyl(0.0034, 0.0034, 0.004, T.giraffeDark, g, x, 0.002, z, 8); }
      const neck = joint(g, 0.026, 0.11, 0); const nm = wdCyl(0.0062, 0.0105, 0.085, T.giraffe, neck, 0, 0.04, 0, 10); nm.rotation.z = -0.32; nm.position.x = 0.013;
      const head = joint(neck, 0.028, 0.082, 0); wdBall(0.008, T.giraffe, head, 0.006, 0, 0, 1.7, 0.9, 0.9); for (const s of [-1, 1]) { wdCyl(0.0008, 0.0008, 0.008, T.giraffeDark, head, -0.002, 0.008, s * 0.003, 5); wdBall(0.003, T.giraffe, head, -0.004, 0.002, s * 0.007, 1.6, 0.6, 0.6); }
      const tail = joint(g, -0.034, 0.105, 0); wdCyl(0.0008, 0.0008, 0.04, T.giraffeDark, tail, 0, -0.02, 0, 4);
      return { g, neck, head, tail, mats };
    };
    const wdElephant = () => {          // 大象：大身子、四条粗腿、大耳朵（扇动）、长鼻子（甩动）、一对小象牙
      const T = SX.mat, g = new THREE.Group();
      wdBall(0.032, T.eleph, g, 0, 0.058, 0, 1.4, 1.0, 1.0);
      for (const [x, z] of [[-0.026, -0.014], [-0.026, 0.014], [0.024, -0.014], [0.024, 0.014]]) wdCyl(0.0085, 0.0085, 0.04, T.eleph, g, x, 0.02, z, 10);
      const head = joint(g, 0.044, 0.07, 0); wdBall(0.02, T.eleph, head, 0.006, 0, 0, 1, 1.05, 1);
      const ears = [-1, 1].map((s) => { const e = joint(head, -0.004, 0.004, s * 0.016); const m = wdSolid(new THREE.Mesh(new THREE.CircleGeometry(0.02, 18), T.elephDark)); m.material.side = THREE.DoubleSide; m.position.set(-0.004, -0.004, s * 0.001); m.rotation.y = s * 0.2; e.add(m); return e; });
      const trunk = []; let p = head; for (let i = 0; i < 5; i++) { const j = joint(p, i ? 0 : 0.022, i ? -0.011 : -0.004, 0); wdCyl(0.0058 - i * 0.0007, 0.0052 - i * 0.0007, 0.012, T.eleph, j, 0, -0.0055, 0, 8); trunk.push(j); p = j; }
      for (const s of [-1, 1]) { const t = wdCyl(0.0015, 0.0008, 0.016, T.tusk, head, 0.024, -0.014, s * 0.008, 6); t.rotation.z = 0.9; }
      return { g, head, ears, trunk, mats: [T.eleph, T.elephDark, T.tusk] };
    };
    const wdNairobi = (B) => {
      const T = SX.mat, g = B.content, Q = (SX.nb = { B, grow: [] });
      const add = (o, a, sy) => { o.userData.a = a; if (sy) o.userData.sy = sy; g.add(o); Q.grow.push(o); return o; };
      const land = new THREE.Group(); land.add(wdSlab(wdDShape(), WD.BY, NB.GY, T.grass, T.nbSide));
      { const s = new THREE.Shape(); s.moveTo(-0.005, -0.12); s.quadraticCurveTo(0.08, -0.13, 0.155, -0.112); s.lineTo(0.155, -0.088); s.quadraticCurveTo(0.08, -0.105, -0.005, -0.094); s.closePath(); Q.pathM = wdFlatShape(s, T.path, NB.GY + 0.0005); land.add(Q.pathM); }          // 公园里的小路
      { const s = new THREE.Shape(); s.moveTo(-0.15, -0.135); s.lineTo(-0.02, -0.135); s.lineTo(-0.02, -0.03); s.lineTo(-0.15, -0.03); s.closePath(); land.add(wdFlatShape(s, T.dust, NB.GY + 0.0004)); }          // 集市那一块红土地
      add(land, 0);
      // 天际线
      const sky = new THREE.Group(); Q.skyline = sky;
      { const k = new THREE.Group(); k.position.set(0.012, NB.GY, -0.118); wdCyl(0.017, 0.017, 0.17, T.kicc, k, 0, 0.085, 0, 24); wdCyl(0.027, 0.023, 0.008, T.kiccTop, k, 0, 0.172, 0, 24); wdCyl(0.016, 0.016, 0.006, T.kiccTop, k, 0, 0.179, 0, 24); wdCyl(0.002, 0.002, 0.02, T.kiccTop, k, 0, 0.19, 0, 6); const cone = wdSolid(new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.04, 20), T.kiccTop)); cone.position.set(0.042, 0.02, 0.008); k.add(cone); sky.add(k); Q.kicc = k; }          // 肯雅塔国际会议中心
      for (const [x, z, w, d, h, m] of [[-0.05, -0.112, 0.026, 0.02, 0.16, T.bldg], [0.078, -0.105, 0.028, 0.02, 0.125, T.bldg2], [0.118, -0.082, 0.022, 0.018, 0.1, T.bldg]]) { const b = new THREE.Group(); b.position.set(x, NB.GY, z); wdBox(w, h, d, m, b, 0, h / 2, 0); for (let r = 0; r < Math.floor(h / 0.016); r++) wdBox(w * 0.86, 0.006, 0.0008, T.glassNB, b, 0, 0.012 + r * 0.016, d / 2 + 0.0004, false); sky.add(b); }
      add(sky, 0.15);
      // 办公室：一间敞开的屋子（后墙、左墙、地板），两个人在桌前对着笔记本电脑干活
      const off = new THREE.Group(); Q.office = off;          // 办公室在一栋楼的二层：楼下是实心的一层，二层敞开给我们看（集市上的人站在前面也挡不住）
      { const x0 = -0.1, x1 = -0.024, z0 = -0.085, z1 = -0.032, FY = NB.OFY, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2;
        wdBox(x1 - x0, FY - NB.GY, z1 - z0, T.bldg2, off, xm, (NB.GY + FY) / 2, zm); wdBox(0.016, 0.04, 0.001, T.glassNB, off, xm, NB.GY + 0.02, z1 + 0.0006, false); for (let k = 0; k < 3; k++) wdBox(0.016, 0.022, 0.001, T.glassNB, off, x0 + 0.014 + k * 0.024, NB.GY + 0.07, z1 + 0.0006, false);          // 一层：门和窗
        Q.officeShell = [wdBox(x1 - x0 + 0.006, 0.006, z1 - z0 + 0.006, T.officeFloor, off, xm, FY - 0.003, zm), wdBox(x1 - x0 + 0.004, 0.11, 0.004, T.office, off, xm, FY + 0.055, z0), wdBox(x1 - x0 - 0.014, 0.045, 0.0008, T.glassNB, off, xm, FY + 0.07, z0 + 0.0025, false), wdBox(0.004, 0.11, z1 - z0, T.office, off, x0, FY + 0.055, zm), wdBox(0.004, 0.11, z1 - z0, T.office, off, x1, FY + 0.055, zm)];          // 二层的屋子（点画面时认它）
        Q.desks = [[-0.08, -0.05], [-0.044, -0.053]].map(([x, z]) => { const d = new THREE.Group(); d.position.set(x, FY, z); wdBox(0.026, 0.002, 0.016, T.desk, d, 0, 0.045, 0); for (const sx of [-1, 1]) wdBox(0.002, 0.045, 0.014, T.desk, d, sx * 0.012, 0.0225, 0); wdBox(0.013, 0.001, 0.009, T.laptop, d, 0, 0.0465, 0.002); const sc = wdBox(0.013, 0.009, 0.001, T.laptop, d, 0, 0.051, -0.003); sc.rotation.x = -0.25; wdBox(0.011, 0.0075, 0.0004, T.screen, d, 0, 0.051, -0.0024, false).rotation.x = -0.25; off.add(d); return d; });
        for (const [x, z] of [[-0.08, -0.07], [-0.044, -0.073]]) wdCyl(0.0065, 0.006, 0.034, T.laptop, off, x, FY + 0.017, z, 10); }
      add(off, 0.2);
      // 集市：一张摆着编织包的桌子，一个画架上几幅画；摊主、两个挑东西的人
      const mk = new THREE.Group(); Q.market = mk;
      { const tb = new THREE.Group(); tb.position.set(-0.086, NB.GY, 0.062); Q.stall = [wdBox(0.072, 0.010, 0.056, T.tableNB, tb, 0, 0.039, 0.016), ...[-1, 1].map((sx) => wdBox(0.003, 0.042, 0.02, T.tableNB, tb, sx * 0.028, 0.021, 0))]; mk.add(tb);          // 摊位的桌子（点画面时认它）
        Q.bags = []; [[-0.024, -0.003], [-0.012, -0.005], [0.012, -0.005], [0.024, -0.003]].forEach(([x, z], i) => { const b = new THREE.Group(); b.position.set(x, 0.044, z); wdCyl(0.0058, 0.005, 0.011, T.cloth[i], b, 0, 0.0055, 0, 14); wdCyl(0.0059, 0.0059, 0.002, T.cloth[(i + 2) % 4], b, 0, 0.007, 0, 14, false); const h = wdSolid(new THREE.Mesh(new THREE.TorusGeometry(0.004, 0.0006, 4, 12, Math.PI), T.cloth[(i + 1) % 4]), false); h.position.y = 0.011; b.add(h); tb.add(b); Q.bags.push(b); });          // 编织包
        const ea = new THREE.Group(); ea.position.set(-0.138, NB.GY, 0.124); ea.rotation.y = 0.55; for (const sx of [-1, 1]) { const l = wdBox(0.0022, 0.08, 0.0022, T.frame, ea, sx * 0.016, 0.04, 0); l.rotation.x = -0.12; } wdBox(0.036, 0.002, 0.006, T.frame, ea, 0, 0.022, 0.003);
        Q.paintings = [[0, 0.038, 0], [0, 0.066, -0.002]].map(([x, y, z], i) => { const p = new THREE.Group(); p.position.set(x, y, z + 0.004); wdBox(0.032, 0.024, 0.002, T.frame, p, 0, 0, 0); const c = wdFlat(new THREE.Mesh(new THREE.PlaneGeometry(0.028, 0.02), T.canvas[i])); c.position.z = 0.0012; p.add(c); p.rotation.x = -0.12; ea.add(p); return p; }); mk.add(ea);
        Q.held = new THREE.Group(); wdBox(0.03, 0.022, 0.002, T.frame, Q.held, 0, 0, 0); { const c = wdFlat(new THREE.Mesh(new THREE.PlaneGeometry(0.026, 0.018), T.canvas[2])); c.position.z = 0.0012; Q.held.add(c); const c2 = wdFlat(new THREE.Mesh(new THREE.PlaneGeometry(0.026, 0.018), T.canvas[2])); c2.position.z = -0.0012; c2.rotation.y = Math.PI; Q.held.add(c2); } g.add(Q.held);          // 她拿起来看的那幅画
        Q.heldBag = new THREE.Group(); wdCyl(0.0062, 0.0053, 0.012, T.cloth[1], Q.heldBag, 0, 0, 0, 14); wdCyl(0.0063, 0.0063, 0.002, T.cloth[2], Q.heldBag, 0, 0.0015, 0, 14, false); g.add(Q.heldBag); }          // 他拿起来看的那只包
      add(mk, 0.3);
      // 草地上：金合欢树、长颈鹿（低头够树叶）、大象
      Q.acacia = add(wdAcacia(g, 0.019, -0.091, 1.05), 0.35);
      Q.gir = wdGiraffe(); Q.gir.g.position.set(0.093, NB.GY, -0.061); Q.gir.g.rotation.y = Math.PI - 0.25; Q.gir.g.scale.setScalar(1.05); add(Q.gir.g, 0.45);
      Q.ele = wdElephant(); Q.ele.g.position.set(0.068, NB.GY, -0.015); Q.ele.g.rotation.y = -0.75; Q.ele.g.scale.setScalar(1.1); add(Q.ele.g, 0.5);          // 大象朝右前方，朝着小路上看它的人
      // 人
      Q.workers = [{ F: wdPerson(WD.H, { top: 0xf2efe8, legs: 0x3a3d48, skin: 0x7a4f34, hair: 0x15100c, curly: true, collar: 0x3a5a8a }, g), x: -0.08, z: -0.07 }, { F: wdPerson(WD.H * 0.95, { woman: true, top: 0x6a4a7a, legs: 0x2e2c34, skin: 0x86583c, hair: 0x15100c, bob: true }, g), x: -0.044, z: -0.073 }];
      Q.vendor = wdPerson(WD.H, { woman: true, top: 0xc8582e, legs: 0x5a3a2e, skin: 0x7a4f34, hair: 0x15100c, curly: true }, g);
      Q.shoppers = [{ F: wdPerson(WD.H * 0.96, { woman: true, top: 0xd9c7a0, legs: 0x4a5a6a, hair: 0x6a4a2a, pony: true }, g), x: -0.122, z: 0.046 }, { F: wdPerson(WD.H, { top: 0x4a7a8a, legs: 0x3a3d45, hair: 0x2a1c14, bag: 'pack', packC: 0x8a6a3a }, g), x: -0.04, z: 0.07 }];
      Q.visitors = [{ F: wdPerson(WD.H, { top: 0x9aa86a, legs: 0x8a7a5a, hair: 0x2a1c14, cap: 0xe8e0c8, bag: 'pack', packC: 0x5a6a4a }, g), dx: 0 }, { F: wdPerson(WD.H * 0.94, { woman: true, top: 0xe8e0d0, legs: 0x5a6a7a, hair: 0x4a2f1c, pony: true, cap: 0xd27a4a }, g), dx: 0.026 }];
      Q.people = [...Q.workers.map((w) => w.F), Q.vendor, ...Q.shoppers.map((s) => s.F), ...Q.visitors.map((v) => v.F)];
      Q.pools = {}; for (const [k, r] of [['work', 0.07], ['shop', 0.08], ['walk', 0.075]]) { const p = wdPool(g, r, 0xfff0c0); p.position.y = NB.GY + 0.0012; Q.pools[k] = p; }
      SX.nbSun = wdOrb(B, 0.1, 0.25, -0.09, 0.017, 0xfff3d2, 0xffe8b0, 0.065, 0.7);
      for (const o of Q.grow) { o.visible = false; o.scale.set(1, 0.001, 1); }
      return Q;
    };
    // ── 纽约：中间一条马路（出租车、汽车），前面人行道上地铁口，后面左边中央公园、右边咖啡店，再后面帝国大厦
    const wdCar = (body, sign) => {          // 小汽车：车身、车顶舱、四个轮子；出租车顶上一块亮着的牌子
      const T = SX.mat, g = new THREE.Group(), L = 0.092, W = 0.036;
      wdBox(L, 0.022, W, body, g, 0, 0.017, 0); wdBox(L * 0.52, 0.017, W * 0.92, body, g, -0.004, 0.0365, 0);
      for (const s of [-1, 1]) wdBox(L * 0.46, 0.012, 0.0008, T.carGlass, g, -0.004, 0.037, s * W * 0.462, false); for (const s of [-1, 1]) wdBox(0.0008, 0.012, W * 0.8, T.carGlass, g, -0.004 + s * L * 0.26, 0.037, 0, false);
      const wheels = []; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const w = wdCyl(0.0085, 0.0085, 0.006, T.tyre, g, sx * L * 0.32, 0.0085, sz * W * 0.5, 12); w.rotation.x = Math.PI / 2; wheels.push(w); }
      if (sign) wdBox(0.014, 0.006, 0.008, T.taxiSign, g, -0.004, 0.048, 0, false);
      return { g, wheels };
    };
    const wdBike = () => {
      const T = SX.mat, g = new THREE.Group(), wheels = [];
      for (const x of [0.019, -0.019]) {
        const wheel = new THREE.Group();
        wheel.position.set(x, 0.012, 0); g.add(wheel); wheels.push(wheel);
        wheel.add(wdSolid(new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0012, 6, 20), T.tyre), false));
        for (const angle of [0, Math.PI / 3, 2 * Math.PI / 3])
          wdBox(0.023, 0.00065, 0.00065, T.bike, wheel, 0, 0, 0, false).rotation.z = angle;
      }
      wdBox(0.032, 0.0018, 0.0018, T.bike, g, 0, 0.026, 0).rotation.z = 0.15;
      wdBox(0.0018, 0.022, 0.0018, T.bike, g, -0.004, 0.02, 0).rotation.z = 0.3;
      wdBox(0.0018, 0.037, 0.0018, T.bike, g, 0.016, 0.028, 0).rotation.z = -0.3;
      wdBox(0.008, 0.002, 0.004, T.tyre, g, -0.008, 0.034, 0);
      wdBox(0.002, 0.002, 0.016, T.bike, g, 0.021, 0.045, 0);
      return { g, wheels };
    };
    const wdTree = (g, x, z, h = 0.12, s = 1) => { const t = new THREE.Group(), T = SX.mat; t.position.set(x, NY.GY, z); wdCyl(0.0028, 0.0036, h * 0.55, T.trunk, t, 0, h * 0.27, 0, 6); wdBall(0.026 * s, T.tree, t, 0, h * 0.72, 0, 1, 1.05, 1); wdBall(0.018 * s, T.tree, t, 0.012 * s, h * 0.86, 0.004, 1, 1, 1); g.add(t); return t; };
    const wdShadow = (g, x, z, len, w, y) => { const m = wdFlat(new THREE.Mesh(new THREE.PlaneGeometry(len, w), new THREE.MeshBasicMaterial({ color: 0x2a2630, transparent: true, opacity: 0.16, depthWrite: false }))); m.rotation.x = -Math.PI / 2; m.position.set(x - len / 2, y, z); m.renderOrder = 1; g.add(m); return m; };          // 清晨的太阳很低：楼和树的影子长长地拖向左边
    const wdNewYork = (B) => {
      const T = SX.mat, g = B.content, Q = (SX.ny = { B, grow: [] });
      const add = (o, a) => { o.userData.a = a; g.add(o); Q.grow.push(o); return o; };
      const land = new THREE.Group();
      land.add(wdSlab(wdDShape(NY.s0), WD.BY, NY.GY, T.sidewalk, T.nySide)); land.add(wdSlab(wdDShape(NY.s1, NY.s0), WD.BY, NY.SY, T.asphalt, T.nySide)); land.add(wdSlab(wdDShape(WDZ.front, NY.s1), WD.BY, NY.GY, T.sidewalk, T.nySide));
      for (let x = -0.14; x < 0.15; x += 0.03) wdBox(0.016, 0.0006, 0.0018, T.lane, land, x, NY.SY + 0.0003, 0.0075, false);          // 马路中间的虚线
      { const s = new THREE.Shape(); s.absellipse(-0.053, 0.071, 0.093, 0.039, 0, Math.PI * 2, false); Q.parkM = wdFlatShape(s, T.parkG, NY.GY + 0.0006); land.add(Q.parkM); const p = new THREE.Shape(); p.absellipse(-0.053, 0.071, 0.087, 0.032, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absellipse(-0.053, 0.071, 0.072, 0.016, 0, Math.PI * 2, true); p.holes.push(hole); land.add(wdFlatShape(p, T.parkPath, NY.GY + 0.0009)); }          // 中央公园：一块草地，中间一圈小路
      add(land, 0);
      // 帝国大厦（一层层收进去，顶上细尖）和旁边的楼；楼上的窗映着朝阳
      const sky = new THREE.Group(); Q.skyline = sky;
      { const e = new THREE.Group(); e.position.set(0.045, NY.GY, -0.122); let y = 0; for (const [w, h] of [[0.036, 0.07], [0.03, 0.06], [0.024, 0.05], [0.017, 0.03], [0.011, 0.018]]) { wdBox(w, h, w * 0.75, T.nyB, e, 0, y + h / 2, 0); for (let r = 0; r < Math.floor(h / 0.012); r++) wdBox(w * 0.8, 0.005, 0.0008, T.nyGlass, e, 0, y + 0.008 + r * 0.012, w * 0.375 + 0.0004, false); y += h; } wdCyl(0.0012, 0.0024, 0.04, T.nyB2, e, 0, y + 0.02, 0, 6); sky.add(e); Q.empire = e; }
      for (const [x, z, w, d, h] of [[-0.012, -0.135, 0.024, 0.018, 0.17], [0.108, -0.092, 0.024, 0.02, 0.13]]) { const b = new THREE.Group(); b.position.set(x, NY.GY, z); wdBox(w, h, d, T.nyB2, b, 0, h / 2, 0); for (let r = 0; r < Math.floor(h / 0.012); r++) wdBox(w * 0.8, 0.005, 0.0008, T.nyGlass, b, 0, 0.008 + r * 0.012, d / 2 + 0.0004, false); sky.add(b); }
      add(sky, 0.15);
      // 中央公园的树
      Q.trees = [wdTree(g, -0.085, -0.107, 0.155, 0.72), wdTree(g, -0.036, -0.116, 0.095, 0.56)]; Q.trees.forEach((t, i) => { t.userData.a = 0.3 + i * 0.05; Q.grow.push(t); });
      // 咖啡店：一间小店（门脸一扇暖光的大窗、绿白条纹的雨篷），门口一张小圆桌
      const cf = new THREE.Group(); Q.cafe = cf;
      { Q.cafeShell = [wdBox(0.094, 0.13, 0.028, T.cafe, cf, 0.083, NY.GY + 0.065, -0.066), wdBox(0.07, 0.05, 0.0008, T.cafeWin, cf, 0.072, NY.GY + 0.045, -0.0516, false), wdBox(0.012, 0.06, 0.0008, T.hole, cf, 0.118, NY.GY + 0.03, -0.0516, false)];
        const aw = wdSolid(new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.002, 0.026), [T.cafe, T.cafe, T.awn, T.awn, T.awn, T.awn])); aw.position.set(0.083, NY.GY + 0.118, -0.04); aw.rotation.x = 0.35; cf.add(aw); Q.cafeShell.unshift(aw);          // 店面本身（点画面时认它）
        wdCyl(0.011, 0.011, 0.002, T.desk, cf, 0.083, NY.GY + 0.044, -0.04, 18); wdCyl(0.0015, 0.0025, 0.044, T.post, cf, 0.083, NY.GY + 0.022, -0.04, 6);
        for (const x of [0.058, 0.108]) wdCyl(0.0065, 0.006, 0.032, T.post, cf, x, NY.GY + 0.016, -0.04, 10); }
      add(cf, 0.25);
      // 地铁口：一个往下走的口子，三面绿色的栏杆，入口两边两盏绿色的球灯
      const sw = new THREE.Group(); Q.subway = sw;
      { const x0 = -0.135, x1 = -0.058, z0 = 0.07, z1 = 0.102; const h = wdFlat(new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), T.hole)); h.rotation.x = -Math.PI / 2; h.position.set((x0 + x1) / 2, NY.GY + 0.0008, (z0 + z1) / 2); sw.add(h); Q.hole = h;
        for (let i = 0; i < 6; i++) wdBox(0.006, 0.0008, z1 - z0 - 0.004, T.nyB2, sw, x1 - 0.008 - i * 0.012, NY.GY + 0.001, (z0 + z1) / 2, false);          // 往下的台阶
        for (const z of [z0, z1]) { wdBox(x1 - x0, 0.0022, 0.0022, T.rail, sw, (x0 + x1) / 2, NY.GY + 0.034, z); for (let x = x0; x <= x1 + 0.001; x += 0.0128) wdBox(0.0016, 0.034, 0.0016, T.rail, sw, x, NY.GY + 0.017, z); }
        wdBox(0.0022, 0.0022, z1 - z0, T.rail, sw, x0, NY.GY + 0.034, (z0 + z1) / 2); for (let z = z0; z <= z1; z += 0.008) wdBox(0.0016, 0.034, 0.0016, T.rail, sw, x0, NY.GY + 0.017, z);
        Q.globes = [z0, z1].map((z) => { wdCyl(0.0016, 0.0018, 0.06, T.rail, sw, x1 + 0.002, NY.GY + 0.03, z, 6); const b = wdBall(0.0055, T.globe, sw, x1 + 0.002, NY.GY + 0.064, z); const hh = glowHalo(0.016, 0x8fffb0, 0.5); hh.position.set(x1 + 0.002, NY.GY + 0.064, z); sw.add(hh); return b; }); }
      add(sw, 0.3);
      // 长长的影子（太阳在右边很低）
      Q.shadows = [wdShadow(g, 0.045, -0.12, 0.13, 0.026, NY.GY + 0.0011), wdShadow(g, -0.012, -0.134, 0.1, 0.018, NY.GY + 0.0011), wdShadow(g, 0.04, -0.066, 0.1, 0.03, NY.GY + 0.0012), wdShadow(g, -0.088, -0.108, 0.06, 0.03, NY.GY + 0.0013)];
      Q.shadows.forEach((m) => { m.userData.a = 0.3; Q.grow.push(m); });
      // 车：一辆停下上客下客的出租车、一辆开过去的出租车、一辆灰色小车
      Q.taxi = wdCar(T.taxi, true); Q.taxi2 = wdCar(T.taxi, true); Q.car = wdCar(T.carGrey, false); for (const c of [Q.taxi, Q.taxi2, Q.car]) { g.add(c.g); c.g.visible = false; }
      // 人：赶地铁的人、下车和上车的两个人、公园里跑步散步骑车的三个人、咖啡店门口的两个人
      Q.commuters = [{ F: wdPerson(WD.H * 0.86, { top: 0x3a4a6a, legs: 0x2a2c34, hair: 0x2a1c14, bag: 'case', face: 'focus' }, g), z: 0.086 }];
      Q.dropper = wdPerson(WD.H, { top: 0x8a5a4a, legs: 0x3a3d45, hair: 0x6a4a2a, bag: 'case' }, g); Q.picker = wdPerson(WD.H * 0.95, { woman: true, top: 0x4a6a8a, coat: 0x4a6a8a, legs: 0x2e3038, hair: 0x2a1c14, bob: true, bag: 'purse' }, g);
      Q.jogger = wdPerson(WD.H * 0.81, { top: 0xd04a3a, legs: 0x2a2c34, hair: 0x2a1c14, cap: 0xf2efe8, face: 'focus' }, g); Q.walker = wdPerson(WD.H * 0.78, { woman: true, top: 0x9ab0c8, legs: 0x4a4e58, hair: 0x9a9a98, bob: true }, g); Q.cyclist = wdPerson(WD.H * 0.77, { top: 0xe0c040, legs: 0x2a2c34, hair: 0x15100c, face: 'joy' }, g);
      Q.bike = wdBike(); g.add(Q.bike.g);
      Q.cafers = [{ F: wdPerson(WD.H, { top: 0x6a7a8a, legs: 0x3a3d45, hair: 0x2a1c14, fringe: true }, g), x: 0.059, yaw: Math.PI / 2 }, { F: wdPerson(WD.H * 0.95, { woman: true, top: 0xc89a8a, legs: 0x3a3a44, skin: 0x86583c, hair: 0x15100c, curly: true }, g), x: 0.107, yaw: -Math.PI / 2 }];
      Q.cups = Q.cafers.map((c) => { const u = new THREE.Group(); wdCyl(0.0034, 0.0028, 0.0075, T.cup, u, 0, 0, 0, 12); c.F.hand[1].add(u); u.position.set(0, -0.016 * WD.H, 0.002); return u; });
      Q.bagel = new THREE.Group(); { const b = wdSolid(new THREE.Mesh(new THREE.TorusGeometry(0.0034, 0.0018, 8, 14), T.bagel)); b.rotation.x = Math.PI / 2; Q.bagel.add(b); } Q.cafers[1].F.hand[0].add(Q.bagel); Q.bagel.position.set(0, -0.016 * WD.H, 0.002);
      Q.people = [...Q.commuters.map((c) => c.F), Q.dropper, Q.picker, Q.jogger, Q.walker, Q.cyclist, ...Q.cafers.map((c) => c.F)];
      Q.pools = {}; for (const [k, r] of [['sub', 0.08], ['taxi', 0.08], ['park', 0.085], ['cafe', 0.07]]) { const p = wdPool(g, r, 0xffd8a0); p.position.y = NY.GY + 0.0014; Q.pools[k] = p; }
      SX.nySun = wdOrb(B, 0.188, 0.055, -0.04, 0.018, 0xffd9a0, 0xffc080, 0.13, 0.85);
      Q.sunPool = wdPool(g, 0.16, 0xffc890); Q.sunPool.position.set(0.11, NY.GY + 0.0016, -0.02); Q.sunPool.scale.set(1.2, 0.8, 1);          // 朝阳照在台子右半边的一片暖光
      for (const o of Q.grow) { o.visible = false; o.scale.set(1, 0.001, 1); }
      return Q;
    };
    // ── 声音：江上一声汽笛；纽约一声出租车喇叭
    const wdSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      if (kind === 'horn') {
        for (const [f, lv] of [[146, 0.05], [185, 0.035], [292, 0.012]]) { const o = c.createOscillator(), o2 = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 1.004; fl.type = 'lowpass'; fl.frequency.value = 700; g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(lv, t0 + 0.35); g.gain.setValueAtTime(lv, t0 + 1.3); g.gain.linearRampToValueAtTime(0.0001, t0 + 2.1); o.connect(fl); o2.connect(fl); fl.connect(g).connect(SND.out); o.start(t0); o2.start(t0); o.stop(t0 + 2.2); o2.stop(t0 + 2.2); }
      } else if (kind === 'beep') {          // 出租车喇叭：短促两声
        for (const dt of [0, 0.22]) for (const f of [420, 528]) { const o = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain(), t = t0 + dt; o.type = 'square'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = 1800; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.022, t + 0.015); g.gain.setValueAtTime(0.022, t + 0.13); g.gain.linearRampToValueAtTime(0.0001, t + 0.16); o.connect(fl).connect(g).connect(SND.out); o.start(t); o.stop(t + 0.18); }
      }
    };
    // ── 取景（三段同一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), WD.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), WD.DIR); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', -0.06, 0.155, -0.01, 1.45, 0.31, 0.36, TH); frameBox('stageC', -0.06, 0.155, 0.05, 1.45, 0.33, 0.48, TH);          // 三块台子连同钟一起完整落在画面里，书露在四周
      wdMats();
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      OBJ.ground.removeFromParent();          // 三块台子都有自己的底座，不要引擎的圆台
      SX.B = {}; for (const k of ['cq', 'nb', 'ny']) { const B = wdBoard(k); place.add(B.g); SX.B[k] = B; }
      wdChongqing(SX.B.cq); wdNairobi(SX.B.nb); wdNewYork(SX.B.ny);
      SX.orbs = [SX.moon, SX.nbSun, SX.nySun];
      SX.clocks = [SX.B.cq.clk, SX.B.nb.clk, SX.B.ny.clk];
      SX.all = [...SX.cq.people, ...SX.nb.people, ...SX.ny.people];
      // 颜色槽：三只钟；Some / Many people 那一拨；others 那一拨
      ACT.chopin.mats.push(...SX.clocks.flatMap((c) => c.mats));
      ACT.bal.mats.push(...SX.cq.rush.flatMap((r) => r.F.mats), ...SX.nb.workers.flatMap((w) => w.F.mats), ...SX.ny.commuters.flatMap((c) => c.F.mats));
      ACT.folk.mats.push(...SX.cq.pair.flatMap((r) => r.F.mats), ...SX.nb.visitors.flatMap((v) => v.F.mats), ...SX.ny.cafers.flatMap((c) => c.F.mats));
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const wdResetPeople = () => { for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; } };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); wdResetPeople(); SP.off.set(0.0, 1.75, 0.8); SX.vz = null; SX.on = null; SX.post = 0; };
    const KEEP = { p1: [], p2: [], p3: [] };
    const sceneTo = (key) => {          // 换段：三块台子一直在，新的一段从上一段停下的样子接着演
      PIECES.forEach((P, i) => { if (P.to > 0) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) { F.root.visible = false; }
      SX.keepP.to = 1; SX.on = key; SX.post = 0; SX.fin = false;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const wdFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = wdFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.3 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const wdPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };
    // ── 时间：三段连成一条“世界时间”（停下时一起停）；读完第 3 段以后世界时间接着走（三个地方继续同时活着）
    const wdDuration = (key) => PARA_DATA[key].words.at(-1).e;
    const WOFF = { p1: 0, p2: wdDuration('p1'), p3: wdDuration('p1') + wdDuration('p2') };
    const wdG = () => WOFF[CUR] + Math.max(0, Math.min(wdDuration(CUR), tNow())) + (CUR === 'p3' ? SX.post : 0);
    const T1 = { clk0: 0.25, clk1: 0.9, zones: 1.42, rightNow: 3.08, places: 4.96, cq: 6.1, rush: 8.94, others: 11.48, enjoy: 13.26, lights: 15.68, across: 17.2, boats: 18.81, moving: 19.6, eat: 21.46, hotpot: 24.06, end: 25.68 };
    const T2 = { nb: 0.74, its: 2.32, work: 3.9, shop: 6.54, paint: 9.24, bags: 10.02, walk: 11.66, look: 14.06, side: 16.06, sbs: 17.92, end: 20.24 };
    const nyWords = PARA_DATA.p3.words;
    const T3 = {
      ny: nyWords[2].s, subway: nyWords[13].s, taxis: nyWords[25].s,
      park: nyWords[35].s, others: nyWords[46].s, end: wdDuration('p3'),
    };
    // ── 每块台子此刻的样子：天光亮了没有、地面成了那个地方没有、城市长了多少、谁是主角
    const wdState = (T) => {
      const p = CUR, s = { band: 1, place: 1, clk: 1, grow: { cq: 1, nb: 0, ny: 0 }, act: null, fin: 0 };
      if (p === 'p1') { s.band = wdRk(T, T1.zones, T1.zones + 1.4); s.place = wdRk(T, T1.places, T1.places + 0.7); s.clk = wdRk(T, T1.clk0, T1.clk1); s.grow.cq = wdRk(T, T1.cq, T1.cq + 1.8); s.act = T >= T1.cq ? 'cq' : null; }
      else if (p === 'p2') { s.act = 'nb'; s.grow.nb = wdRk(T, T2.nb, T2.nb + 1.8); }
      else { s.act = 'ny'; s.grow.nb = 1; s.grow.ny = wdRk(T, T3.ny, T3.ny + 1.8); s.fin = wdRk(SX.post, 0.15, 1.4); }
      return s;
    };
    const wdBoardsTick = (T, G, dt) => {
      const s = wdState(T), ks = ['cq', 'nb', 'ny'];
      ks.forEach((k) => { const B = SX.B[k], tgt = s.act ? wdLerp(s.act === k ? WD.BIG : WD.SMALL, 1, s.fin) : 1, at = s.act === k ? 1 - s.fin : 0; B.s = SX.ff ? tgt : damp(B.s, tgt, 2.4, dt); B.act = SX.ff ? at : damp(B.act, at, 2.4, dt); });
      const gap = 0.03, ws = ks.map((k) => WD.W * SX.B[k].s * 0.985), tot = ws.reduce((a, b) => a + b, 0) + 2 * gap; let x = -tot / 2;          // 一个放大，另两个往两边让开
      ks.forEach((k, i) => {
        const B = SX.B[k], C = B.C, cx = x + ws[i] / 2; x += ws[i] + gap;
        const big = B.s > 1.01 ? (B.s - 1) / (WD.BIG - 1) : 0, small = B.s < 0.99 ? (1 - B.s) / (1 - WD.SMALL) : 0;
        B.g.position.set(cx, 0, C.z + 0.055 * big - 0.035 * small); B.g.scale.setScalar(B.s);          // 主角往前，另两座往后退
        const c = B.clk, ly = WD.CLK / B.s; c.g.position.set(POLE.x, ly, POLE.z); c.g.scale.setScalar(Math.max(0.001, s.clk) / B.s); c.g.visible = s.clk > 0.005;          // 三只钟在画面上一样高、一样大
        const pl = ly - (c.R + 0.012) / B.s - WD.BY; B.pole.scale.y = Math.max(0.001, pl * s.clk); B.pole.position.y = WD.BY + (pl * s.clk) / 2;
        wdClockSet(c, C.h, G - T1.clk1);
        const pc = [0x2e3650, 0xd2bf7c, 0xcfc9bf][i]; B.topM.color.copy(B.topM.userData.base).lerp(new THREE.Color(pc), s.place);          // different places：三块地各成那里的颜色
        B.flash.material.opacity = 0.75 * wdWin(SX.post, 1.1, 1.35, 1.7, 2.6) * (CUR === 'p3' ? 1 : 0);
      });
      SX.orbs.forEach((o, i) => { const k = i === 0 ? s.band : i === 1 ? wdC(s.band * 1.5 - 0.25) : wdC(s.band * 1.6 - 0.6); o.s.visible = k > 0.01; o.s.scale.setScalar(Math.max(0.001, k)); o.h.material.opacity = o.op * k; });          // 天光：月亮、午后的太阳、清晨的太阳依次亮
      { const g1 = CUR === 'p1' ? wdWin(T, T1.rightNow - 0.1, T1.rightNow + 0.15, T1.rightNow + 0.9, T1.rightNow + 1.6) : 0, g2 = CUR === 'p3' ? wdWin(SX.post, 1.1, 1.3, 1.9, 2.6) : 0; for (const c of SX.clocks) c.sm.emissiveIntensity = 1.3 * Math.max(g1, g2); }          // right now：三根秒针一起亮一下（开头一次，读完第 3 段一次）
      return s;
    };
    // ── 重庆这一刻：城市长了多少 k；所有动作都按世界时间 G 循环（一直在进行），读到哪句，哪一拨人脚下的光亮起来
    const wdCQTick = (T, G, dt, k) => {
      const Q = SX.cq, g = Q.B.content, p1 = CUR === 'p1';
      wdGrowParts(Q.grow, k);
      const hl = (a, b) => (p1 ? 0.25 + 0.75 * wdWin(T, a, a + 0.5, b, b + 1.2) : 0.25);          // 读到这一句：这一拨人脚下的光亮起来；读过以后留一点
      // 灯：城市长出来时就亮着但不亮堂（八点钟）；读到 Lights are shining brightly across the city，一道光从左一路亮到右，之后一直很亮
      const wf = (x) => T1.lights + 0.35 + (x + 0.16) * 6.5, wave = (x) => (p1 ? wdRk(T, wf(x), wf(x) + 0.45) : 1), crest = (x) => (p1 ? wdWin(T, wf(x) - 0.1, wf(x) + 0.25, wf(x) + 0.5, wf(x) + 1.3) : 0);
      const tw = (i) => 0.9 + 0.1 * Math.sin(G * 3.1 + i * 2.3) * Math.sin(G * 1.7 + i);
      Q.hy.eaves.forEach((e, i) => { const x = -0.12 + (i % 5) * 0.045; e.material.emissiveIntensity = (0.3 + 1.3 * wave(x) + 1.2 * crest(x)) * k; });
      Q.hy.wins.forEach((m, i) => { const x = -0.12 + i * 0.045; m.emissiveIntensity = (0.22 + 0.95 * wave(x) + 0.8 * crest(x)) * tw(i) * k; });
      Q.hy.halos.forEach((h, i) => { h.h.material.opacity = (0.15 + 0.6 * wave(h.x) + 0.5 * crest(h.x)) * tw(i) * k; h.h.visible = k > 0.3; });
      Q.towers.forEach((t, i) => { t.wm.emissiveIntensity = (0.15 + 0.6 * wave(t.x) + 0.6 * crest(t.x)) * tw(i + 3) * k; });
      SX.mat.lantern.emissiveIntensity = (0.4 + 0.9 * wave(0)) * k;
      Q.streaks.forEach((s, i) => { const x = s.position.x; s.material.opacity = s.userData.op * (0.25 + 0.75 * wave(x) + 0.5 * crest(x)) * (0.75 + 0.25 * Math.sin(G * 4 + i * 1.9)) * k; s.visible = k > 0.3; });
      for (const h of Q.lamps) h.material.opacity = 0.7 * k;
      // 游船：一直在江上慢慢顺流走；到台子两头慢慢沉进去、从另一头浮出来
      const bl = p1 ? 0.65 + 0.5 * wdWin(T, T1.boats - 0.2, T1.boats + 0.4, T1.eat, T1.eat + 1) : 0.65;
      Q.boats.forEach((b, i) => {
        const span = 0.42, x = -0.21 + wdMod(G * 0.0085 + b.off, span), e = wdC((0.15 - Math.abs(x)) / 0.04), sc = wdSS(e) * wdC((k - 0.5) / 0.4);
        b.g.visible = sc > 0.01; b.g.position.set(x, CQ.WY - 0.003 + 0.0007 * Math.sin(G * 2 + i), b.lane); b.g.scale.setScalar(Math.max(0.001, sc)); b.g.rotation.z = 0.02 * Math.sin(G * 1.3 + i);
        b.lm.forEach((m, j) => { m.emissiveIntensity = (0.6 + 0.8 * bl) * (0.85 + 0.15 * Math.sin(G * 5 + j * 2.1)); }); b.halo.material.opacity = 0.35 * bl * sc;
        b.refl.forEach((r, j) => { r.visible = b.g.visible; r.position.set(x - 0.03 + j * 0.026, CQ.WY + 0.0007, b.lane + 0.03); r.material.opacity = 0.7 * sc * bl * (0.8 + 0.2 * Math.sin(G * 6 + j)); });
      });
      // 火锅：红汤冒热气；左右两人涮、她吃小面
      const kp = wdC((k - 0.6) / 0.4);
      Q.steam.forEach((s, i) => { const u = wdMod(SX.t * 0.35 + i / Q.steam.length, 1), p = wdBW(g, Q.hot.x + Math.sin(u * 6 + i) * 0.004, CQ.GY + Q.TY + 0.012 + u * 0.055, Q.hot.z + Math.cos(i * 2.1) * 0.004); s.position.copy(g.worldToLocal(p)); s.scale.setScalar(0.013 + u * 0.024); s.material.opacity = 0.32 * Math.sin(u * Math.PI) * kp; s.visible = kp > 0.01; });
      SX.mat.broth.emissiveIntensity = 0.3 + 0.1 * Math.sin(SX.t * 6) + (p1 ? 0.35 * wdWin(T, T1.hotpot - 0.2, T1.hotpot + 0.3, T1.end, T1.end + 1.5) : 0);
      Q.diners.forEach((d) => {
        const F = d.F; F.root.visible = kp > 0.01; F.root.position.set(d.x, 0, d.z); F.baseY = CQ.GY; F.root.rotation.y = d.yaw; F.lookTo = 0;
        const u = wdMod(G / (d.noodle ? 3.1 : 2.6) + d.ph, 1), mo = wdSpineW(F, 0.03, 0.37, 0.1);
        if (d.noodle) {          // 小面：碗放在她面前的桌上，左手扶着碗，右手用筷子挑起面送到嘴边
          const lift = wdWin(u, 0.1, 0.35, 0.62, 0.8), bl = wdV(Q.hot.x - 0.002, CQ.GY + Q.TY + 0.0055, Q.hot.z - 0.019);
          poseSet(F, { sit: 1, bow: 0.35 * (1 - lift), lean: 0.3 * (1 - lift) }); poseTick(F, SX.t, dt); wdSitFix(F, 1);
          d.bowl.position.copy(bl); d.bowl.visible = F.root.visible; d.bowl.scale.setScalar(Math.max(0.001, wdSS(kp)));
          const bw = wdBW(g, bl.x, bl.y + 0.006, bl.z); wdArmTo(F, 0, wdBW(g, bl.x - 0.011, bl.y + 0.002, bl.z), 1); wdArmTo(F, 1, bw, 1); wdArmTo(F, 1, mo, lift);
          d.strands.visible = lift > 0.15; d.strands.scale.y = Math.max(0.001, lift); wdFace(F, lift > 0.6 ? 'joy' : 'smile');
        } else {          // 火锅：筷子伸进锅里涮一下，再送到嘴边
          const dip = wdWin(u, 0.05, 0.22, 0.42, 0.6), mouth = wdWin(u, 0.48, 0.62, 0.82, 0.96);
          poseSet(F, { sit: 1, lean: 0.25 * dip }); poseTick(F, SX.t, dt); wdSitFix(F, 1);
          const pot = wdBW(g, Q.hot.x + 0.003, CQ.GY + Q.TY + 0.012, Q.hot.z + 0.008);
          wdArmTo(F, 1, wdSpineW(F, 0.07, 0.2, 0.2), 1); wdArmTo(F, 1, pot, dip); wdArmTo(F, 1, mo, mouth); wdArmTo(F, 0, wdSpineW(F, -0.07, 0.18, 0.18), 1);
          wdFace(F, mouth > 0.5 ? 'joy' : 'smile');
        }
        F.root.scale.setScalar(Math.max(0.001, wdSS(kp)));
      });
      // 急着下班回家的人：从右边快步走进来、往左走出去；第 1 段读到 rushing 时正走过台子中间，读到吃火锅时街上空着（下一拨在第 2 段开头才来），之后每 16 秒一拨
      Q.rush.forEach((r, i) => {
        const F = r.F, g0 = G - r.off, ph = g0 < 28.5 ? g0 - 6.0 : wdMod(g0 - 28.5, 16), x = 0.18 - ph * 0.046, e = wdC((0.15 - Math.abs(x)) / 0.03), sc = wdSS(e) * kp * (ph > 0 ? 1 : 0);
        F.root.visible = sc > 0.01; F.root.position.set(x, 0, r.z); F.baseY = CQ.GY; F.root.rotation.y = -Math.PI / 2; F.stepPh = (F.stepPh ?? 0) + dt * 4;
        poseSet(F, { walk: 1, lean: 0.3 }); poseTick(F, SX.t, dt); F.lookTo = 0; F.root.scale.setScalar(Math.max(0.001, sc));
        if (i === 0) wdArmTo(F, 1, wdSpineW(F, 0.1, 0.02, 0.02), 1);
      });
      // 不着急的一对：沿着江边慢慢逛，走一阵停下来，她举起手机，两个人背对着亮灯的洪崖洞自拍（读到 They are enjoying 时正好停下自拍）
      { const per = 30, u = wdMod(G - 2.5, per), walkA = u < 10, stopA = u >= 10 && u < 15, walkB = u >= 15 && u < 25;
        const xA = 0.1, xB = 0.04, x = walkA ? wdLerp(xA, xB, u / 10) : stopA ? xB : walkB ? wdLerp(xB, xA, (u - 15) / 10) : xA, dir = walkA ? -1 : walkB ? 1 : 0;
        const stop = dir === 0, sel = stop ? wdWin(u, stopA ? 10.2 : 25.2, stopA ? 11 : 26, stopA ? 14 : 29, stopA ? 14.8 : 29.8) : 0;
        Q.pair.forEach((r, i) => {
          const F = r.F; F.root.visible = kp > 0.01; F.root.position.set(x + r.dx, 0, 0.035 + r.dz * 0.2); F.baseY = CQ.GY;
          wdTurn(F, stop ? (i === 0 ? 0.25 : -0.2) : dir * Math.PI / 2, dt * 0.85);
          poseSet(F, stop ? {} : { walk: 0.75 }); F.stepPh = (F.stepPh ?? 0) - dt * 2; poseTick(F, SX.t, dt);
          if (i === 0) wdArmTo(F, 1, wdSpineW(F, 0.12, 0.5, 0.28), sel, poseV(1, -0.4, 0));          // 举着手机自拍
          if (i === 1) { F.lookTo = stop ? 0.35 * sel : (dir < 0 ? 0.5 : -0.5) * 0.6; wdArmTo(F, 0, wdSpineW(F, -0.16, 0.25, 0.04), sel * 0.9); }          // 他靠过来、搭着她的肩
          else F.lookTo = stop ? 0 : (dir < 0 ? -0.6 : 0.6) * 0.5;          // 边走边转头看对岸
          wdFace(F, sel > 0.4 ? 'joy' : 'smile'); F.root.scale.setScalar(Math.max(0.001, wdSS(kp)));
        });
        Q.phone.visible = sel > 0.2; SX.mat.phone.emissiveIntensity = 0.8 * sel; Q.pairX = x; }
      const P = Q.pools;
      P.bal.position.set(Q.rush[0].F.root.position.x, CQ.GY + 0.0012, 0.021); P.bal.material.opacity = 0.55 * hl(T1.rush, T1.others) * kp * Q.rush[0].F.root.scale.x;
      P.folk.position.set(Q.pairX - 0.008, CQ.GY + 0.0013, 0.036); P.folk.material.opacity = 0.6 * hl(T1.others, T1.lights) * kp;
      P.hot.position.set(Q.hot.x, CQ.GY + 0.0014, Q.hot.z); P.hot.material.opacity = 0.65 * hl(T1.eat, T1.end + 2) * kp;
    };
    // ── 内罗毕这一刻
    const wdNBTick = (T, G, dt, k) => {
      const Q = SX.nb, g = Q.B.content, p2 = CUR === 'p2';
      wdGrowParts(Q.grow, k);
      const kp = wdC((k - 0.55) / 0.4), hl = (a, b) => (p2 ? 0.2 + 0.8 * wdWin(T, a, a + 0.5, b, b + 1.2) : 0.2);
      // 办公室：两个人埋头敲键盘，偶尔看一眼屏幕
      Q.workers.forEach((w, i) => { const F = w.F; wdStand(F, w.x, w.z, NB.OFY, 0, { sit: 1, lean: 0.2, bow: 0.15 }, dt, kp); wdSitFix(F, 1);
        const kb = wdBW(g, w.x, NB.OFY + 0.048, w.z + 0.022), ty = Math.sin(G * 14 + i * 2) * 0.003, ty2 = Math.sin(G * 15.5 + i) * 0.003;
        wdArmTo(F, 0, kb.clone().add(wdV(-0.005, ty, 0)), 1); wdArmTo(F, 1, kb.clone().add(wdV(0.005, ty2, 0)), 1); wdFace(F, 'focus'); });
      // 集市：摊主比划着介绍；她把一幅画举起来看、转一转；他拿起一只包看看又放下
      { const F = Q.vendor; wdStand(F, -0.086, 0.04, NB.GY, 0, { talk: 0.8 }, dt, kp); F.lookTo = 0.4 * Math.sin(G * 0.5); wdFace(F, 'smile'); }
      { const s = Q.shoppers[0], F = s.F, u = wdMod(G / 7 + 0.2, 1), lift = wdWin(u, 0.05, 0.2, 0.75, 0.9); wdStand(F, s.x, s.z, NB.GY, 1.05, {}, dt, kp); F.lookTo = -0.3;
        const hp = wdSpineW(F, 0, 0.34, 0.24 + 0.04 * lift); wdArmTo(F, 0, hp.clone().add(wdV(-0.012, 0, 0)), 1); wdArmTo(F, 1, hp.clone().add(wdV(0.012, 0, 0)), 1);
        Q.held.position.copy(g.worldToLocal(hp.clone().add(wdV(0, 0.008, 0)))); Q.held.rotation.set(-0.15, F.root.rotation.y + Math.PI + 0.35 * Math.sin(G * 0.9) * lift, 0, 'YXZ'); Q.held.visible = kp > 0.01; Q.held.scale.setScalar(Math.max(0.001, wdSS(kp))); wdFace(F, lift > 0.5 ? 'joy' : 'smile'); }
      { const s = Q.shoppers[1], F = s.F, u = wdMod(G / 6.3, 1), up = wdWin(u, 0.2, 0.35, 0.7, 0.85); wdStand(F, s.x, s.z, NB.GY, -1.35, { lean: 0.2 * (1 - up) }, dt, kp);
        const tbl = wdBW(g, -0.062, NB.GY + 0.05, 0.063), hp = wdSpineW(F, 0.05, 0.3, 0.22), p = tbl.clone().lerp(hp, up); wdArmTo(F, 1, p, 1); wdArmTo(F, 0, wdSpineW(F, -0.04, 0.28, 0.2), up);
        Q.heldBag.position.copy(g.worldToLocal(p.clone().add(wdV(0, -0.004, 0)))); Q.heldBag.visible = kp > 0.01; Q.heldBag.scale.setScalar(Math.max(0.001, wdSS(kp))); wdFace(F, up > 0.5 ? 'joy' : 'smile'); }
      // 动物：长颈鹿伸着脖子够金合欢的叶子、嚼一嚼；大象甩鼻子、扇耳朵
      { const G2 = Q.gir, u = Math.sin(G * 0.6); G2.neck.rotation.z = -0.1 + 0.12 * u; G2.head.rotation.z = 0.15 * Math.sin(G * 2.3); G2.tail.rotation.x = 0.4 * Math.sin(G * 2.1); }
      { const E = Q.ele; E.trunk.forEach((j, i) => { j.rotation.z = (i ? 0.18 : 0.1) + 0.22 * Math.sin(G * 1.4 - i * 0.6); j.rotation.x = 0.1 * Math.sin(G * 0.9 - i * 0.5); }); E.ears.forEach((e, i) => { e.rotation.y = (i ? 1 : -1) * (0.2 + 0.35 * Math.max(0, Math.sin(G * 2.2))); }); E.head.rotation.z = 0.05 * Math.sin(G * 0.7); }
      // 公园小路上的两个人：慢慢走，停下来指着长颈鹿和大象看
      { const per = 32, u = wdMod(G - WOFF.p2 - 1.1, per), xA = 0.036, xB = -0.004, walkA = u < 12, stopA = u >= 12 && u < 16, walkB = u >= 16 && u < 28, x = walkA ? wdLerp(xA, xB, u / 12) : stopA ? xB : walkB ? wdLerp(xB, xA, (u - 16) / 12) : xA, dir = walkA ? -1 : walkB ? 1 : 0, stop = dir === 0;
        const pt = stop ? wdWin(u, stopA ? 12.2 : 28.2, stopA ? 12.8 : 28.8, stopA ? 15.3 : 31.3, stopA ? 15.9 : 31.9) : 0;
        Q.visitors.forEach((v, i) => { const F = v.F; wdStand(F, x + v.dx, 0.105 + i * 0.006, NB.GY, stop ? 2.4 : dir * Math.PI / 2, stop ? {} : { walk: 0.7 }, dt, kp); F.stepPh = (F.stepPh ?? 0) - dt * 2.2;
          F.lookTo = stop ? 0 : (dir < 0 ? -1 : 1) * 0.9;          // 边走边转头看动物
          if (i === 0) wdArmTo(F, 1, wdBW(g, 0.044, NB.GY + 0.2, -0.062), pt, poseV(1, -0.2, 0));          // 指着长颈鹿
          wdFace(F, pt > 0.4 ? 'surprise' : 'smile'); });
        Q.visX = x; }
      // live side by side：城市的楼和动物整片一起亮（不加动作）
      { const sb = p2 ? wdWin(T, T2.side, T2.side + 0.8, T2.end + 0.6, T2.end + 2) : 0; Q.sbs = sb; for (const m of [SX.mat.kicc, SX.mat.kiccTop, SX.mat.bldg, SX.mat.bldg2, SX.mat.giraffe, SX.mat.eleph, SX.mat.elephDark]) { m.emissive.setHex(0xffd890); m.emissiveIntensity = 0.32 * sb; } }
      const P = Q.pools; P.work.position.set(-0.062, NB.OFY + 0.001, -0.058); P.work.material.opacity = 0.6 * hl(T2.work, T2.shop) * kp; P.shop.position.set(-0.085, NB.GY + 0.0012, 0.075); P.shop.material.opacity = 0.6 * hl(T2.shop, T2.walk) * kp; P.walk.position.set(Q.visX + 0.01, NB.GY + 0.0013, 0.108); P.walk.material.opacity = 0.6 * hl(T2.walk, T2.side) * kp;
    };
    // ── 纽约这一刻
    const wdNYTick = (T, G, dt, k) => {
      const Q = SX.ny, g = Q.B.content, p3 = CUR === 'p3';
      wdGrowParts(Q.grow, k);
      const kp = wdC((k - 0.55) / 0.4), hl = (a, b) => (p3 && SX.post < 0.1 ? 0.2 + 0.8 * wdWin(T, a, a + 0.5, b, b + 1.2) : 0.2);
      Q.sunPool.material.opacity = 0.3 * k;
      // 车：出租车从右边开来、靠边停下，一个人下车、一个人上车，再开走；第 3 段读到 picking up and dropping off 时正停在路边
      const car = (C, x, z, yaw, vis) => { C.g.visible = vis > 0.01 && kp > 0.01; C.g.position.set(x, NY.SY, z); C.g.rotation.y = yaw; C.g.scale.setScalar(Math.max(0.001, wdSS(Math.min(vis, kp)))); };
      const edge = (x) => wdC((0.16 - Math.abs(x)) / 0.03);
      const tu = wdMod(G - WOFF.p3 - 7.1, 19), stopX = 0.002, tx = tu < 3.2 ? wdLerp(0.2, stopX, 1 - (1 - tu / 3.2) ** 2) : tu < 5.55 ? stopX : tu < 7.35 ? stopX - 0.27 * ((tu - 5.55) / 1.8) ** 1.6 : 0.4;
      car(Q.taxi, tx, 0.026, Math.PI, edge(tx) * (tu < 7.35 ? 1 : 0)); for (const w of Q.taxi.wheels) w.rotation.y = 0;
      for (const [i, C] of [Q.taxi2, Q.car].entries()) {
        const x = -0.19 + wdMod((G - WOFF.p3 - 3.5 - i * 3.3) * 0.075, 1.65);
        car(C, x, -0.011, 0, edge(x));
      }
      // 11 秒左右上客，12 秒左右下客。靠路缘的两扇门分开使用。
      const board = wdRk(tu, 3.0, 4.45), aboard = wdRk(tu, 4.95, 5.55);
      const waiting = wdRk(tu, 0, 2.0) * (1 - aboard);
      wdStand(Q.picker, stopX - 0.020 - 0.055 * (1 - board), 0.054 + 0.019 * (1 - board), NY.GY, 1.85, { walk: 4 * board * (1 - board) }, dt, kp * waiting);
      const out = wdRk(tu, 4.6, 5.15), leave = wdRk(tu, 5.15, 7.5);
      wdStand(Q.dropper, stopX + 0.025 + 0.1 * leave, 0.056, NY.GY, 1.35, { walk: out }, dt, kp * out * (1 - wdRk(tu, 6.9, 7.5)));
      // 赶地铁的人：沿着人行道快步走到地铁口，顺着台阶走下去
      Q.commuters.forEach((c) => { const F = c.F, u = wdMod(G - WOFF.p3 - 3.5, 22);          // 读到赶地铁时到达入口，随后沿台阶退到地下
        let x, d = 0; if (u < 4.8) x = 0.18 - u * 0.05; else { x = -0.06 - (u - 4.8) * 0.04; d = Math.min(0.11, (u - 4.8) * 0.06); }
        const vis = wdC((0.17 - x) / 0.03) * (1 - wdRk(u, 6.3, 6.9)) * (u < 6.9 ? 1 : 0) * (u > 0.02 ? 1 : 0); F.root.visible = vis > 0.01 && kp > 0.01; F.root.position.set(x, 0, c.z); F.baseY = NY.GY - d; F.root.rotation.y = -Math.PI / 2; F.stepPh = (F.stepPh ?? 0) + dt * 4; poseSet(F, { walk: 1, lean: 0.3 }); poseTick(F, SX.t, dt); F.root.scale.setScalar(Math.max(0.001, wdSS(Math.min(vis, kp)))); });
      // 中央公园：一个跑步、一个散步、一个骑车，沿着那一圈小路
      // 三人沿同一条椭圆小路前进。读到这句话时，一个在左弯道、一个在后段、一个在右弯道。
      const parkTime = G - WOFF.p3 - 15.6;
      const trail = (phase, speed) => {
        const a = phase + parkTime * speed;
        return [-0.047 + 0.070 * Math.cos(a), -0.071 + 0.024 * Math.sin(a), Math.atan2(-0.070 * Math.sin(a), 0.024 * Math.cos(a))];
      };
      const [jx, jz, ja] = trail(2.76, 0.22);
      wdStand(Q.jogger, jx, jz, NY.GY, ja, { run: 0.9, lean: 0.14 }, dt, kp);
      const [wx, wz, wa] = trail(4.45, 0.09);
      wdStand(Q.walker, wx, wz, NY.GY, wa, { walk: 0.85 }, dt, kp);
      { const [x, z, yaw] = trail(0.58, 0.17), F = Q.cyclist, B = Q.bike;
        const growth = Math.max(0.001, wdSS(kp)), size = 1.16;
        B.g.visible = kp > 0.01; B.g.position.set(x, NY.GY, z); B.g.rotation.y = yaw - Math.PI / 2;
        B.g.scale.setScalar(size * growth);
        for (const wheel of B.wheels) wheel.rotation.z = -G * 9;
        F.root.visible = B.g.visible; F.root.rotation.y = yaw; F.root.scale.setScalar(growth);
        const seat = g.worldToLocal(wdBW(B.g, -0.008, 0.035, 0));
        F.root.position.copy(seat); F.baseY = seat.y - 0.50 * F.H * growth;
        poseSet(F, { sit: 1, lean: 0.75 }); poseTick(F, SX.t, dt); F.root.position.y = F.baseY;
        // 以车座为髋部支点，脚踝随脚踏一高一低，膝盖始终朝车头弯。
        const thigh = 0.235 * F.H, shin = 0.232 * F.H;
        for (const i of [0, 1]) {
          const phase = G * 6 + i * Math.PI;
          const forward = size * (0.009 + 0.006 * Math.cos(phase)), down = size * (0.016 + 0.006 * Math.sin(phase));
          const reach = Math.hypot(forward, down);
          F.thigh[i].rotation.x = -Math.atan2(forward, down) - Math.acos((thigh ** 2 + reach ** 2 - shin ** 2) / (2 * thigh * reach));
          F.shin[i].rotation.x = Math.PI - Math.acos((thigh ** 2 + shin ** 2 - reach ** 2) / (2 * thigh * shin));
          wdArmTo(F, i, wdBW(B.g, 0.021, 0.045, (i ? -1 : 1) * 0.008), 1);
        }
      }
      // 咖啡店门口：两个人坐着，一口咖啡，一口早饭（她手里一个百吉饼）
      Q.cafers.forEach((c, i) => { const F = c.F; wdStand(F, c.x, -0.04, NY.GY, c.yaw, { sit: 1 }, dt, kp); wdSitFix(F, 1); const u = wdMod(G / 4.2 + i * 0.7, 1), sip = wdWin(u, 0.1, 0.25, 0.45, 0.6), bite = i ? wdWin(u, 0.62, 0.74, 0.86, 0.96) : 0;
        const mo = wdSpineW(F, 0.02, 0.37, 0.1), rest = wdBW(g, 0.083 + (i ? 0.004 : -0.004), NY.GY + 0.05, -0.04); wdArmTo(F, 1, rest, 1); wdArmTo(F, 1, mo, sip); wdArmTo(F, 0, wdSpineW(F, -0.05, 0.22, 0.18), 1); wdArmTo(F, 0, wdSpineW(F, -0.01, 0.37, 0.1), bite); F.lookTo = 0.3 * Math.sin(G * 0.4 + i); wdFace(F, sip > 0.5 ? 'smile' : 'joy'); });
      const P = Q.pools; P.sub.position.set(-0.07, NY.GY + 0.0014, 0.086); P.sub.material.opacity = 0.6 * hl(T3.subway, T3.taxis) * kp; P.taxi.position.set(stopX + 0.01, NY.GY + 0.0014, 0.045); P.taxi.material.opacity = 0.55 * hl(T3.taxis, T3.park) * kp; P.park.position.set(-0.075, NY.GY + 0.0015, -0.06); P.park.material.opacity = 0.55 * hl(T3.park, T3.others) * kp; P.cafe.position.set(0.083, NY.GY + 0.0016, -0.04); P.cafe.material.opacity = 0.6 * hl(T3.others, T3.end + 3) * kp;
    };
    const wdParkAnchor = (t) => {
      const person = t === 'jogging' ? SX.ny.jogger : t === 'walking' ? SX.ny.walker : SX.ny.cyclist;
      return wdTH(person.root, 0, person.H + 0.046, 0);
    };
    const PX = {
      p1: {
        anchors: {
          chopin: (t) => (/shining/.test(t || '') ? wdTH(SX.B.cq.g, -0.045, 0.228, -0.065) : /moving/.test(t || '') ? wdTH(SX.B.cq.g, Math.max(-0.095, Math.min(0.095, SX.cq.boats.reduce((a, b) => a.g.scale.x >= b.g.scale.x ? a : b).g.position.x)), 0.112, 0.09) : wdTH(SX.B.nb.g, 0, WD.CLK / SX.B.nb.s + 0.09, POLE.z)),
          bal: () => wdTH(SX.B.cq.g, Math.min(0.07, Math.max(-0.07, SX.cq.rush[0].F.root.position.x)), CQ.GY + WD.H + 0.05, 0.021),
          folk: (t) => /hot pot/.test(t) ? wdTH(SX.B.cq.g, SX.cq.hot.x, CQ.GY + WD.H + 0.023, SX.cq.hot.z) : wdTH(SX.B.cq.g, SX.cq.pairX ?? 0.06, CQ.GY + WD.H + 0.05, 0.036),
        },
        beats: [
          { at: 0, run: () => { wdPlace(); mood('day', 50); look('chopin', () => wdTH(SX.B.nb.g, 0, 0.1, -0.05)); } },          // 三块台子从书页上立起来，钟站上去，秒针一起开始走
          { at: 10, run: () => { auto2('chopin', 'right now'); } },
          { at: 19, run: () => { look('chopin', () => wdTH(SX.B.cq.g, 0, 0.06, -0.02)); } },          // 8 p.m.：重庆长出来、放大
          { at: 25, run: () => { auto2('bal', 'rushing to get home'); look('bal', () => wdTH(SX.B.cq.g, 0, CQ.GY, 0.021)); } },
          { at: 35, run: () => { auto2('folk', 'not in a hurry'); look('folk', () => wdTH(SX.B.cq.g, SX.cq.pairX ?? 0.06, CQ.GY, 0.036)); } },
          { at: 47, run: () => { auto2('chopin', 'shining brightly'); look('chopin', () => wdTH(SX.B.cq.g, -0.03, 0.08, -0.07)); } },
          { at: 55, run: () => { wdSnd('horn'); } },          // 江上一声汽笛
          { at: 57, run: () => { auto2('chopin', 'moving slowly'); look('chopin', () => wdTH(SX.B.cq.g, 0, CQ.WY, 0.09)); } },
          { at: 62, run: () => { look('chopin', () => wdTH(SX.B.cq.g, SX.cq.hot.x, CQ.GY + 0.05, SX.cq.hot.z)); } },
          { at: 69, run: () => { auto2('folk', 'hot pot and noodles'); } },
        ],
        tableau: [() => { RIM.chopin.to = 0.3; }, () => {}, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => {}, () => {}],
      },
      p2: {
        anchors: {
          chopin: (t) => (/side/.test(t || '') ? wdTH(SX.B.nb.g, 0.05, 0.27, -0.05) : wdTH(SX.B.nb.g, -0.073, 0.202, 0.062)),
          bal: () => wdTH(SX.B.nb.g, -0.062, NB.OFY + 0.135, -0.06),
          folk: () => wdTH(SX.B.nb.g, SX.nb.visX ?? 0.02, NB.GY + WD.H + 0.055, 0.105),
        },
        beats: [
          { at: 0, run: () => { wdPlace(); mood('day', FF ? 50 : 0.5); look('chopin', () => wdTH(SX.B.nb.g, 0, 0.06, -0.02)); } },          // 内罗毕放大、长出来；重庆缩小退后，照样在动
          { at: 8, run: () => { auto2('bal', 'working hard'); look('bal', () => wdTH(SX.B.nb.g, -0.062, NB.OFY, -0.058)); } },
          { at: 16, run: () => { auto2('chopin', 'shopping for gifts'); look('chopin', () => wdTH(SX.B.nb.g, -0.085, NB.GY, 0.07)); } },
          { at: 35, run: () => { auto2('folk', 'looking at'); look('folk', () => wdTH(SX.B.nb.g, SX.nb.visX ?? 0.06, NB.GY, 0.105)); } },
          { at: 45, run: () => { auto2('chopin', 'side by side'); look('chopin', () => wdTH(SX.B.nb.g, 0.04, 0.08, -0.06)); } },
        ],
        tableau: [() => {}, () => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.folk.to = 0.3; }, () => {}],
      },
      p3: {
        anchors: {
          chopin: (t) => /^(jogging|walking|riding bikes)$/.test(t) ? wdParkAnchor(t) : (/rush hour/.test(t || '') ? wdTH(SX.B.ny.g, 0.0, 0.195, 0.008) : /picking/.test(t || '') ? wdTH(SX.B.ny.g, 0.002, 0.205, 0.045) : /right now/.test(t || '') ? wdTH(SX.B.nb.g, 0, WD.CLK / SX.B.nb.s + 0.09, POLE.z) : wdTH(SX.B.ny.g, 0, 0.205, 0)),
          bal: () => wdTH(SX.ny.commuters[0].F.root, 0, SX.ny.commuters[0].F.H + 0.054, 0),
          folk: () => wdTH(SX.B.ny.g, 0.083, 0.20, -0.04),
        },
        beats: [
          { at: 0, run: () => { wdPlace(); mood('day', FF ? 50 : 0.5); look('chopin', () => wdTH(SX.B.ny.g, 0, 0.06, -0.02)); } },          // 纽约放大、长出来
          { at: 6, run: () => { auto2('chopin', 'rush hour'); } },
          { at: 16, run: () => { auto2('bal', 'rushing to the subway'); look('bal', () => wdTH(SX.B.ny.g, -0.07, NY.GY, 0.086)); } },
          { at: 27, run: () => { wdSnd('beep'); } },          // 出租车一声喇叭
          { at: 29, run: () => { auto2('chopin', 'picking up and dropping off'); look('chopin', () => wdTH(SX.B.ny.g, 0.01, NY.GY, 0.04)); } },
          { at: 38, run: () => { auto2('chopin', 'jogging'); look('chopin', () => wdTH(SX.B.ny.g, -0.075, NY.GY, -0.06)); } },
          { at: 39, run: () => auto2('chopin', 'walking') },
          { at: 41, run: () => auto2('chopin', 'riding bikes') },
          { at: 48, run: () => { auto2('folk', 'drinking coffee'); look('folk', () => wdTH(SX.B.ny.g, 0.083, NY.GY, -0.04)); } },
        ],
        tableau: [() => {}, () => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => {}, () => {}, () => { RIM.folk.to = 0.3; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = t; SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, wdSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      if (SX.on && SX.on === CUR) {
        const T = tNow();
        if (CUR === 'p3' && S.endFreeze && S.si === SENT.length - 1 && !OV.tap) { SX.post += dtR; if (!SX.fin && SX.post > 1.15) { SX.fin = true; auto2('chopin', 'right now'); } } else { SX.post = 0; SX.fin = false; }          // 读完第 3 段：三座回到一样大、一起亮一下，世界接着走
        const Gt = wdG(), worldDt = SX.post > 0 ? dtR : dt;
        const s = wdBoardsTick(T, Gt, worldDt);
        wdCQTick(T, Gt, worldDt, s.grow.cq); wdNBTick(T, Gt, worldDt, s.grow.nb); wdNYTick(T, Gt, worldDt, s.grow.ny);
      }
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_VIZ = (name) => { SX.vz = name; };
    const LESSON_ENTS = () => {          // 画面里能点、能亮的东西
      const C = SX.cq, N = SX.nb, Y = SX.ny, R = (L) => L.map((F) => F.root);
      return {
        clocks: SX.clocks.map((c) => c.g), clkCQ: [SX.B.cq.clk.g], clkNB: [SX.B.nb.clk.g], clkNY: [SX.B.ny.clk.g], zones: [...SX.clocks.map((c) => c.g), ...SX.orbs.map((o) => o.s)],
        world: [SX.B.cq.base, SX.B.nb.base, SX.B.ny.base], places: [SX.B.cq.base, SX.B.nb.base, SX.B.ny.base], moon: [SX.moon.s],
        // 重庆
        cq: [C.B.content], river: [C.water], hongya: C.hy.parts, lights: [...C.hy.eaves, ...C.hy.parts.flatMap((part) => part.children.filter((m) => m.material === SX.mat.lantern))], boats: C.boats.map((b) => b.g),
        rush: R(C.rush.map((r) => r.F)), pair: R(C.pair.map((r) => r.F)), diners: R(C.diners.map((d) => d.F)), hotpot: C.potParts, noodles: [C.bowl], food: [...C.potParts, C.bowl], eaters: [...R(C.diners.map((d) => d.F)), ...C.potParts, C.bowl], cqPeople: R(C.people),
        // 内罗毕
        nb: [N.B.content], nbCity: [...N.kicc.children.slice(1), N.kicc.children[0], ...N.skyline.children.filter((b) => b !== N.kicc)], offices: N.officeShell, workers: R(N.workers.map((w) => w.F)), market: N.stall, gifts: [...N.paintings, ...N.bags, N.held, N.heldBag], paintings: [...N.paintings, N.held], bags: [...N.bags, N.heldBag],
        shoppers: R(N.shoppers.map((s) => s.F)), visitors: R(N.visitors.map((v) => v.F)), parks: [N.acacia, N.pathM], nbPeople: R(N.people), elephants: [N.ele.g], giraffes: N.gir.g.children, animals: [N.ele.g, N.gir.g], sbs: [...R(N.people), N.ele.g, N.gir.g, N.skyline],
        // 纽约
        ny: [Y.B.content], nyCity: [Y.skyline], street: [Y.taxi.g, Y.taxi2.g, Y.car.g], rushhour: [Y.taxi.g, Y.taxi2.g, Y.car.g, ...R(Y.commuters.map((c) => c.F))], pickup: [Y.taxi.g, Y.picker.root], dropoff: [Y.taxi.g, Y.dropper.root], commuters: R(Y.commuters.map((c) => c.F)), subway: [Y.hole, ...Y.globes], taxis: [Y.taxi.g, Y.taxi2.g], taxi: [Y.taxi.g], passengers: [Y.dropper.root, Y.picker.root],
        park: [...Y.trees[0].children.slice(1), Y.trees[0].children[0], ...Y.trees.slice(1), Y.parkM], jogger: [Y.jogger.root], walker: [Y.walker.root], cyclist: [Y.cyclist.root, Y.bike.g], bikes: Y.bike.g.children, parkPeople: [Y.jogger.root, Y.walker.root, Y.cyclist.root], cafers: R(Y.cafers.map((c) => c.F)), coffee: Y.cups, breakfast: [Y.bagel], eater: [Y.cafers[1].F.root, Y.bagel], cafe: Y.cafeShell,
      };
    };
