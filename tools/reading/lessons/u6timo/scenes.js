    // ── One of Timo’s School Days（七上 Unit 6 Section B）：赫尔辛基十二月的一天。天色严格跟着课文说到的钟点走（那里十二月九点多才日出、三点多日落）。
    //   台子：从书页上隆起的一块雪地。左边是 Timo 家（剖开的房子：左边卧室、右边厨房，后墙开窗），屋后一条雪街、远处赫尔辛基白色大教堂的绿顶；右边一条雪路通到学校。
    //   第 1 段 7:40 窗外还是夜：Timo 睡着，爸妈在厨房；December 日历、Every Tuesday 日历上所有星期二一列亮起来；闹钟指针转到 7:40 响，Timo 坐起来；
    //     走进厨房坐下，收音机先播新闻、再换成音乐（news or music），一边吃早饭；碗放下（After breakfast）才起身，穿上外套出门，
    //     沿雪路走到学校，路边的钟扫过 10 分钟（a 10-minute walk）；出门时天色慢慢转成黎明前的蓝
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.62;          // 镜头离得近：飘出的短语字号小一点
    const SX = { pops: new Set(), walks: [] };
    // ── 尺寸：Timo 高 TM.H；台面坐标 x 右、z 朝镜头、y 上
    const TM = { H: 0.16, GY: 0.014, DIR: [0, 0.5, 0.866] }, TK = TM.H / 0.12;          // TK：家具跟着人的大小放大
    const tmSS = (t) => t * t * (3 - 2 * t), tmC = (t) => Math.min(1, Math.max(0, t)), tmLerp = (a, b, k) => a + (b - a) * k;
    const tmRk = (T, a, b) => tmSS(tmC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const tmWin = (T, a, b, c, d) => tmRk(T, a, b) * (1 - tmRk(T, c, d));          // a…b 进、c…d 出
    const tmV = (x, y, z) => new V3(x, y, z);
    const tmSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const tmFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const tmBox = (w, h, d, mat, g, x, y, z, shadow = true) => { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), shadow); m.position.set(x, y, z); g.add(m); return m; };
    // ── 房子：左边卧室、右边厨房；后墙、左墙、右墙（开门）围着，前面和顶上敞开给我们看
    const HS = { x0: -0.37, x1: 0.2, zB: -0.13, zF: 0.12, xP: -0.072, pz1: -0.068, WH: 0.235, WT: 0.012 };
    HS.FY = TM.GY + 0.014;          // 屋里地板面
    const BD = { x0: -0.125 - 0.15 * TK, x1: -0.125, z0: -0.125, z1: -0.125 + 0.066 * TK, mY: HS.FY + 0.03 * TK };          // 床：靠后墙，床头在右
    const NT = { x: -0.097, z: -0.105, h: 0.036 * TK };          // 床头柜（闹钟、台灯）
    const KT = { x: 0.062, z: 0.022, w: 0.1 * TK, d: 0.064 * TK, h: 0.052 * TK };          // 厨房的餐桌
    const SEAT = { timo: [0.052, -0.058], dad: [0.062 + 0.072 * TK, 0.024], mum: [0.062 - 0.072 * TK, 0.024] };
    const DOOR = { z0: -0.09, z1: -0.026 };          // 右墙上的门
    const SCH = { x0: 0.225, x1: 0.4, z0: -0.335, z1: -0.19, h: 0.14, door: 0.285 };          // 学校
    const CLK2 = { x: 0.405, z: 0.045, h: 0.13, r: 0.026 };          // 路边的钟
    const tmInHouse = (x, z) => x > HS.x0 && x < HS.x1 + 0.004 && z > HS.zB && z < HS.zF;
    const tmGY = (x, z) => (tmInHouse(x, z) ? HS.FY : TM.GY);
    // ── 材质
    const tmMats = () => {
      const T = (SX.mat = {});
      T.snow = tmFg(M(0xf4f7fa, 0.95)); T.snowBank = tmFg(M(0xfafcfd, 0.9)); T.plinth = envM(0xb9b4ab, 0.9); T.track = envM(0xd3d9df, 0.95);          // 雪算前景：夜里是亮一点的蓝白，不沉成深色
      T.wall = tmFg(M(0xece6da, 0.9)); T.wallK = tmFg(M(0xe6e9e2, 0.9)); T.cut = tmFg(M(0x8f877c, 0.9)); T.skirt = tmFg(M(0xa9a196, 0.85));          // 屋里算前景：夜里屋子被灯照着，不跟远处一起沉下去
      T.floor = tmFg(M(0xffffff, 0.85, { map: canvasTex(512, 300, (x, w, h) => { x.fillStyle = '#c9ad87'; x.fillRect(0, 0, w, h); const n = 9; for (let r = 0; r < n; r++) { const y0 = (r * h) / n, off = (r * 173) % w; x.fillStyle = r % 2 ? 'rgba(110,80,50,0.07)' : 'rgba(255,245,225,0.08)'; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(90,65,40,0.35)'; x.fillRect(0, y0, w, 2); for (let c = 0; c < 3; c++) x.fillRect((off + (c * w) / 2.6) % w, y0, 2, h / n); } }) })); T.floor.userData.inkKeepTextures = true;          // 浅色木地板
      T.frame = tmFg(M(0xf4f2ec, 0.6)); T.curtain = tmFg(M(0xc9cfd6, 0.9));
      T.glass = new THREE.MeshStandardMaterial({ color: 0x1c2848, roughness: 0.3, emissive: 0x1c2848, emissiveIntensity: 1 }); T.glass.userData.base = T.glass.color.clone();          // 窗玻璃：跟着天色（夜里深蓝、黎明前的蓝、白天浅）
      T.wood = tmFg(M(0xa47a52, 0.7)); T.woodL = tmFg(M(0xcdb08a, 0.75)); T.sheet = tmFg(M(0xe9edf2, 0.85)); T.duvet = tmFg(M(0x8fa6bf, 0.85)); T.pillow = tmFg(M(0xf4f3ef, 0.8));
      T.counter = tmFg(M(0xd9d6cf, 0.7)); T.counterTop = tmFg(M(0x9a9a96, 0.5)); T.stove = tmFg(M(0x3a3c40, 0.5)); T.plinth = tmFg(M(0xa9a49b, 0.9));
      T.chair = tmFg(M(0xb08a62, 0.7)); T.cloth = tmFg(M(0xe9e4d8, 0.85));
      T.bowl = tmFg(M(0xf2efe8, 0.45)); T.porridge = tmFg(M(0xe3cfa0, 0.8)); T.spoon = tmFg(M(0xc9ccd0, 0.3)); T.cup = tmFg(M(0x6f8aa0, 0.5));
      T.lampShade = tmFg(M(0xf1e4c4, 0.8, { emissive: 0xffd08a, emissiveIntensity: 0 })); T.lampBase = tmFg(M(0x6b6660, 0.5));
      T.candle = tmFg(M(0xf4efe4, 0.7)); T.flame = new THREE.MeshBasicMaterial({ color: 0xffc35a, toneMapped: false });
      T.paper = tmFg(M(0xffffff, 0.9, { side: THREE.DoubleSide, map: canvasTex(192, 128, (x, w, h) => { x.fillStyle = '#ece7da'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a3a3a'; x.fillRect(10, 8, w - 20, 16); x.fillStyle = 'rgba(40,40,40,0.55)'; for (let c = 0; c < 3; c++) for (let r = 0; r < 9; r++) x.fillRect(10 + c * 58, 32 + r * 10, 50 - (r % 3) * 6, 4); x.fillStyle = '#9aa0a6'; x.fillRect(w / 2 - 1, 30, 2, h - 36); }) })); T.paper.userData.inkKeepTextures = true;          // 报纸：报头、三栏字
      T.coat = tmFg(M(0x355a58, 0.8)); T.beanie = tmFg(M(0x5d6670, 0.85));
      T.post = envM(0x3e4248, 0.5); T.lampHead = envM(0x50545a, 0.5);
      T.spruce = envM(0x50705e, 0.9); T.spruceSnow = envM(0xf3f5f7, 0.9); T.trunk = envM(0x6e5a48, 0.9);
      T.roofSnow = envM(0xf5f7f9, 0.9); T.cathW = envM(0xf3f1ea, 0.8, { emissive: 0xfff4dc, emissiveIntensity: 0 }); T.dome = envM(0x6f9e8a, 0.6, { emissive: 0x9fd0b8, emissiveIntensity: 0 }); T.cathD = envM(0xd7d3c9, 0.8);
      T.floorC = tmFg(M(0xd8c4a2, 0.85)); T.wallC = tmFg(M(0xe9e6dd, 0.9)); T.desk = tmFg(M(0xd9c6a4, 0.75)); T.deskLeg = tmFg(M(0x7a7f84, 0.5)); T.book1 = tmFg(M(0x5d7a96, 0.8)); T.book2 = tmFg(M(0xb8a06a, 0.8));
      T.floorK = tmFg(M(0xffffff, 0.85, { map: canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#d9d8d2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(140,140,132,0.5)'; x.lineWidth = 2; for (let i = 0; i <= 12; i++) { x.beginPath(); x.moveTo((i * w) / 12, 0); x.lineTo((i * w) / 12, h); x.stroke(); } for (let j = 0; j <= 8; j++) { x.beginPath(); x.moveTo(0, (j * h) / 8); x.lineTo(w, (j * h) / 8); x.stroke(); } }) })); T.floorK.userData.inkKeepTextures = true;
      T.wallK2 = tmFg(M(0xe3e8e4, 0.9)); T.ovenGlass = tmFg(M(0x2b2f36, 0.3)); T.dough = tmFg(M(0xf1e2c2, 0.8)); T.bun = tmFg(M(0xecd9b0, 0.8)); T.steel = tmFg(M(0xc6cacd, 0.35)); T.foodA = tmFg(M(0xd9a35a, 0.7)); T.foodB = tmFg(M(0x7f9d5a, 0.8));
      T.apron = tmFg(M(0xeee9dd, 0.85)); T.helmet = tmFg(M(0xe9ecef, 0.4));
      T.ice = tmFg(M(0xffffff, 0.2, { map: canvasTex(256, 128, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2); gr.addColorStop(0, '#f6fbfe'); gr.addColorStop(1, '#d4e6f1'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,180,205,0.4)'; x.lineWidth = 1.5; for (let i = 0; i < 12; i++) { x.beginPath(); x.ellipse(w / 2 + Math.sin(i) * 40, h / 2 + Math.cos(i * 1.7) * 18, 30 + i * 7, 12 + i * 3, i * 0.4, 0, 5); x.stroke(); } }) })); T.ice.userData.inkKeepTextures = true;
      T.boards = tmFg(M(0xf4f4f1, 0.5)); T.boardTop = tmFg(M(0x3f6fae, 0.5)); T.iceLine = new THREE.MeshBasicMaterial({ color: 0xc23a3a, transparent: true, opacity: 0.55, depthWrite: false }); T.goal = tmFg(M(0xc8282c, 0.5)); T.net = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false });
      T.school = envM(0xe7dcc6, 0.9); T.schoolRoof = envM(0x8d8a84, 0.8); T.schoolGlass = new THREE.MeshStandardMaterial({ color: 0x2a3550, roughness: 0.3, emissive: 0xffcf86, emissiveIntensity: 0 }); T.schoolGlass.userData.base = T.schoolGlass.color.clone();
    };
    // ── 墙：一面墙按开口切成几块（窗台下、窗楣上、两窗之间）；顶上一道深色的剖面
    const tmWall = (g, axis, a0, a1, c, holes, mat) => {          // axis 'x'：沿 x 的墙（z = c）；'z'：沿 z 的墙（x = c）
      const T = SX.mat, H = HS.WH, t = HS.WT, put = (u0, u1, y0, y1) => { if (u1 - u0 < 0.0005 || y1 - y0 < 0.0005) return; const L = u1 - u0, h = y1 - y0, u = (u0 + u1) / 2, y = HS.FY + (y0 + y1) / 2; if (axis === 'x') tmBox(L, h, t, mat, g, u, y, c); else tmBox(t, h, L, mat, g, c, y, u); };
      const hs = [...holes].sort((p, q) => p.u0 - q.u0); let u = a0;
      for (const o of hs) { put(u, o.u0, 0, H); put(o.u0, o.u1, 0, o.y0); put(o.u0, o.u1, o.y1, H); u = o.u1; }
      put(u, a1, 0, H);
      const L = a1 - a0; if (axis === 'x') { tmBox(L + t, 0.004, t + 0.001, T.cut, g, (a0 + a1) / 2, HS.FY + H + 0.002, c); tmBox(L, 0.012, 0.002, T.skirt, g, (a0 + a1) / 2, HS.FY + 0.006, c + t / 2 + 0.001); } else tmBox(t + 0.001, 0.004, L + t, T.cut, g, c, HS.FY + H + 0.002, (a0 + a1) / 2);          // 剖开的墙顶一道深色；踢脚线
    };
    const tmWindow = (g, x, z, w, y0, y1) => {          // 后墙上的一扇窗：窗框、十字窗棂、玻璃、两边窗帘
      const T = SX.mat, h = y1 - y0, y = HS.FY + (y0 + y1) / 2;
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), T.glass); gl.position.set(x, y, z); gl.raycast = () => {}; gl.userData.noFrame = true; gl.userData.noOutline = true; g.add(gl);
      for (const [fw, fh, dx, dy] of [[w + 0.008, 0.006, 0, h / 2], [w + 0.008, 0.008, 0, -h / 2], [0.006, h, -w / 2, 0], [0.006, h, w / 2, 0], [0.003, h, 0, 0], [w, 0.003, 0, 0.004]]) tmBox(fw, fh, 0.008, T.frame, g, x + dx, y + dy, z + 0.003);
      for (const s of [-1, 1]) { const c = tmBox(0.016, h + 0.02, 0.004, T.curtain, g, x + s * (w / 2 + 0.006), y - 0.004, z + 0.009); c.scale.x = 1; }
      return gl;
    };
    // ── 闹钟：红色的双铃闹钟，钟面朝我们；时针分针可以转
    const tmAlarm = () => {
      const g = new THREE.Group(), red = tmFg(M(0xc8282c, 0.45)), metal = tmFg(M(0xd9dadc, 0.3)), dark = tmFg(M(0x222226, 0.5)), R = 0.017;
      const face = tmFg(M(0xffffff, 0.6, { map: canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#f7f4ec'; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill(); x.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = i % 3 ? 52 : 46; x.save(); x.translate(64 + Math.sin(a) * 56, 64 - Math.cos(a) * 56); x.rotate(a); x.fillRect(-2, 0, 4, 56 - r0 + 6); x.restore(); } x.font = 'bold 22px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; [[12, 0], [3, 1], [6, 2], [9, 3]].forEach(([n, i]) => { const a = (i / 4) * Math.PI * 2; x.fillText(String(n), 64 + Math.sin(a) * 36, 64 - Math.cos(a) * 36 + 1); }); }) })); face.userData.inkKeepTextures = true;
      const body = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.012, 28), red)); body.rotation.x = Math.PI / 2; body.position.set(0, R + 0.006, 0); g.add(body);
      const fc = new THREE.Mesh(new THREE.CircleGeometry(R * 0.86, 28), face); fc.position.set(0, R + 0.006, 0.0062); fc.raycast = () => {}; fc.userData.noFrame = true; fc.userData.noOutline = true; g.add(fc);
      for (const s of [-1, 1]) { const b = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0085, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), metal)); b.position.set(s * 0.011, 2 * R + 0.005, 0); b.rotation.z = -s * 0.5; g.add(b); const l = tmBox(0.003, 0.008, 0.003, dark, g, s * 0.011, 0.003, 0); l.rotation.z = s * 0.4; }
      tmBox(0.002, 0.006, 0.002, metal, g, 0, 2 * R + 0.008, 0);
      const hands = joint(g, 0, R + 0.006, 0.0075); SX.alarmHM = tmFg(M(0x1b1b1e, 0.4)); SX.alarmMin = joint(hands, 0, 0, 0.0004); SX.alarmHr = joint(hands, 0, 0, 0.0008);
      { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0016, R * 0.78, 0.0008), SX.alarmHM), false); m.position.y = R * 0.36; SX.alarmMin.add(m); }
      { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0022, R * 0.52, 0.0008), SX.alarmHM), false); m.position.y = R * 0.24; SX.alarmHr.add(m); }
      SX.alarmMats = [red, metal, dark, face]; g.userData.body = body; return g;
    };
    const tmSetClock = (minJ, hrJ, h, m) => { minJ.rotation.z = -(m / 60) * Math.PI * 2; hrJ.rotation.z = -(((h % 12) + m / 60) / 12) * Math.PI * 2; };
    // ── 日历：十二月（星期一开头；12 月 1 日是星期一），星期二那一列可以一格格亮起来
    const CAL = { c: document.createElement('canvas'), n: -1 }; CAL.c.width = 320; CAL.c.height = 384;
    const tmCalDraw = (n) => {
      const x = CAL.c.getContext('2d'), w = 320, h = 384; x.fillStyle = '#f7f5ef'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#41505e'; x.fillRect(0, 0, w, 74); x.fillStyle = '#f7f5ef'; x.font = 'bold 40px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DECEMBER', w / 2, 40);
      const cw = (w - 20) / 7, top = 96, rh = 54; x.font = 'bold 22px Arial'; ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => { x.fillStyle = i === 1 && n > 0 ? '#c8282c' : '#6a6a6a'; x.fillText(d, 10 + cw * (i + 0.5), top); });
      x.font = 'bold 26px Arial'; for (let d = 1; d <= 31; d++) { const c = (d - 1) % 7, r = Math.floor((d - 1) / 7), cx = 10 + cw * (c + 0.5), cy = top + 40 + r * rh, on = c === 1 && r < n;
        if (on) { x.fillStyle = '#c8282c'; x.fillRect(cx - cw / 2 + 3, cy - rh / 2 + 4, cw - 6, rh - 8); }
        x.fillStyle = on ? '#ffffff' : c >= 5 ? '#9a6a60' : '#2c2c2c'; x.fillText(String(d), cx, cy + 1); }
      x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 2; for (let r = 0; r <= 5; r++) { x.beginPath(); x.moveTo(10, top + 13 + r * rh); x.lineTo(w - 10, top + 13 + r * rh); x.stroke(); }
      if (CAL.tex) CAL.tex.needsUpdate = true;
    };
    const tmCalendar = () => {
      tmCalDraw(0); CAL.tex = new THREE.CanvasTexture(CAL.c); CAL.tex.colorSpace = THREE.SRGBColorSpace; CAL.tex.anisotropy = 8;
      const g = new THREE.Group(), m = tmFg(M(0xffffff, 0.8, { map: CAL.tex })); m.userData.inkKeepTextures = true; SX.calM = m;
      const W = 0.085, H = 0.1; tmBox(W, H, 0.003, m, g, 0, 0, 0).material = [SX.mat.frame, SX.mat.frame, SX.mat.frame, SX.mat.frame, m, SX.mat.frame];
      tmBox(0.004, 0.004, 0.004, tmFg(M(0x333333, 0.5)), g, 0, H / 2 + 0.002, 0.002);
      return g;
    };
    // ── 收音机：一台小收音机，正面一块会亮的小屏（NEWS / MUSIC），一边是喇叭网
    const RAD = { c: document.createElement('canvas'), st: '' }; RAD.c.width = 160; RAD.c.height = 56;
    const tmRadDraw = (st) => { if (st === RAD.st) return; RAD.st = st; const x = RAD.c.getContext('2d'), w = 160, h = 56; x.fillStyle = st ? '#b9e0c8' : '#33403a'; x.fillRect(0, 0, w, h); if (st) { x.fillStyle = '#16301f'; x.font = 'bold 34px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(st === 'news' ? 'NEWS' : '♪ MUSIC', w / 2, h / 2 + 2); } if (RAD.tex) RAD.tex.needsUpdate = true; };
    const tmRadio = () => {
      const g = new THREE.Group(), body = tmFg(M(0x7b8f86, 0.6)), grille = tmFg(M(0xffffff, 0.8, { map: canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#3c4440'; x.fillRect(0, 0, w, h); x.fillStyle = '#9aa29e'; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(5 + i * 9, 5 + j * 9, 2.4, 0, 7); x.fill(); } }) })), knob = tmFg(M(0xe9e6de, 0.5));
      grille.userData.inkKeepTextures = true;
      const W = 0.044, H = 0.027, D = 0.016; tmBox(W, H, D, body, g, 0, H / 2, 0);
      tmRadDraw(''); RAD.tex = new THREE.CanvasTexture(RAD.c); RAD.tex.colorSpace = THREE.SRGBColorSpace;
      SX.radScr = new THREE.MeshStandardMaterial({ map: RAD.tex, emissive: 0xffffff, emissiveMap: RAD.tex, emissiveIntensity: 0.25, roughness: 0.4 }); SX.radScr.userData.inkKeepTextures = true; SX.radScr.userData.base = new THREE.Color(1, 1, 1); SX.radScr.userData.inkFg = true;
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.0078), SX.radScr); scr.position.set(-0.008, H * 0.62, D / 2 + 0.0004); scr.raycast = () => {}; scr.userData.noFrame = true; scr.userData.noOutline = true; g.add(scr);
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(0.013, 0.013), grille); gr.position.set(0.012, H * 0.5, D / 2 + 0.0004); gr.raycast = () => {}; gr.userData.noFrame = true; gr.userData.noOutline = true; g.add(gr);
      SX.radBtn = tmBox(0.006, 0.0025, 0.005, knob, g, -0.012, H + 0.001, 0); tmBox(0.006, 0.0025, 0.005, knob, g, -0.003, H + 0.001, 0);
      { const a = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.045, 5), SX.mat.spoon)); a.position.set(0.017, H + 0.02, -0.004); a.rotation.z = -0.35; g.add(a); }          // 天线
      SX.radMats = [body, grille, knob, SX.radScr];
      SX.notes = [0, 1, 2].map((i) => { const sh = new THREE.Shape(); sh.absellipse(0, 0, 0.0035, 0.0027, 0, Math.PI * 2, false, 0.3); const ng = new THREE.ExtrudeGeometry(sh, { depth: 0.0012, bevelEnabled: false }); const nm = tmFg(M(0x2b2b30, 0.5)); const n = new THREE.Group(); n.add(tmSolid(new THREE.Mesh(ng, nm), false)); tmBox(0.0008, 0.011, 0.0012, nm, n, 0.0031, 0.0055, 0.0006, false); if (i !== 1) tmBox(0.004, 0.0012, 0.0012, nm, n, 0.005, 0.0105, 0.0006, false); n.visible = false; g.add(n); return n; });          // 音乐响起时从喇叭飘出的几个音符
      return g;
    };
    // ── 家具
    const tmChair = (T) => { const g = new THREE.Group(); g.scale.setScalar(TK); tmBox(0.032, 0.004, 0.03, T.chair, g, 0, 0.03, 0); tmBox(0.032, 0.03, 0.004, T.chair, g, 0, 0.05, -0.014); for (const sx of [-1, 1]) for (const sz of [-1, 1]) tmBox(0.003, 0.03, 0.003, T.chair, g, sx * 0.013, 0.015, sz * 0.012); const o = new THREE.Group(); o.add(g); return o; };
    const tmBed = (T) => {
      const g = new THREE.Group(), L = BD.x1 - BD.x0, W = BD.z1 - BD.z0, cx = (BD.x0 + BD.x1) / 2, cz = (BD.z0 + BD.z1) / 2;
      tmBox(L, 0.018 * TK, W, T.wood, g, cx, HS.FY + 0.012 * TK, cz); tmBox(L - 0.004, 0.009 * TK, W - 0.004, T.sheet, g, cx, BD.mY - 0.0045 * TK, cz);
      tmBox(0.008, 0.07 * TK, W + 0.004, T.wood, g, BD.x1 + 0.004, HS.FY + 0.035 * TK, cz); SX.bedFoot = tmBox(0.008, 0.045 * TK, W + 0.004, T.wood, g, BD.x0 - 0.004, HS.FY + 0.0225 * TK, cz);          // 床头、床尾
      const p = tmBox(0.034, 0.012, W - 0.016, T.pillow, g, BD.x1 - 0.024, BD.mY + 0.004, cz); p.scale.y = 1;
      SX.duvet = new THREE.Group(); SX.duvet.position.set(BD.x0 + 0.002, BD.mY, cz); g.add(SX.duvet); { const d = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(1, 0.022 * TK, W + 0.008), T.duvet)); d.geometry.translate(0.5, 0.011 * TK, 0); SX.duvet.add(d); SX.duvetM = d; }          // 厚一点，躺着时盖得住身子          // 被子：从床尾盖过来，起床时往床尾掀开
      return g;
    };
    const tmLamp = (T) => { const g = new THREE.Group(); tmBox(0.012, 0.003, 0.012, T.lampBase, g, 0, 0.0015, 0); const s = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.026, 6), T.lampBase)); s.position.y = 0.014; g.add(s); const sh = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.011, 0.014, 18, 1, true), T.lampShade)); sh.material.side = THREE.DoubleSide; sh.position.y = 0.031; g.add(sh); return g; };
    // ── 人
    const tmPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xeac7a6, 0.62), top = mk(o.top ?? 0x34506f, 0.85), legs = mk(o.legs ?? 0x4a4d55, 0.8), shoe = mk(o.shoe ?? 0x2a2a2e, 0.6);
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: top, upper: top, fore: top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; P.topM = top; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x2a1d16, 0.9); hairCap(P, hair);
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.008 * H, 0.04 * H, 0.03 * H); f.scale.set(1.9, 0.6, 1.0); f.rotation.z = -0.2; }
      if (o.bun) mesh(new THREE.SphereGeometry(0.03 * H, 12, 10), hair, P.head, 0, 0.05 * H, -0.045 * H);
      if (o.beard) { const b = mesh(new THREE.SphereGeometry(0.04 * H, 14, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), hair, P.head, 0, -0.012 * H, 0.012 * H); b.scale.set(1.05, 1.1, 1.0); }
      if (o.collar != null) { const c = mesh(new THREE.TorusGeometry(0.026 * H, 0.008 * H, 6, 18), mk(o.collar, 0.8), P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2; }
      if (o.apron != null) mesh(new THREE.BoxGeometry(0.11 * H, 0.26 * H, 0.006 * H), mk(o.apron, 0.85), P.spine, 0, 0.1 * H, 0.062 * H).rotation.x = -0.05;
      if (o.gear) { P.apron = mesh(new THREE.BoxGeometry(0.11 * H, 0.27 * H, 0.006 * H), SX.mat.apron, P.spine, 0, 0.1 * H, 0.064 * H); P.apron.rotation.x = -0.05; P.apron.visible = false; P.helmet = mesh(new THREE.SphereGeometry(0.068 * H, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), SX.mat.helmet, P.head, 0, 0.01 * H, -0.004 * H); P.helmet.scale.set(1, 1.06, 1.08); P.helmet.visible = false; }          // 家政课的围裙、冰球的头盔
      if (o.beanie) { const bm = SX.mat.beanie; P.beanie = mesh(new THREE.SphereGeometry(0.066 * H, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), bm, P.head, 0, 0.012 * H, -0.004 * H); P.beanie.scale.set(0.98, 1.0, 1.04); P.beanie.visible = false; }          // 出门戴的毛线帽
      for (const m of mats) m.userData.inkFg = true;
      P.top0 = o.top ?? 0x34506f; P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); return P;
    };
    const tmTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * F.root.scale.y + dy, 0);
    const tmHand = (F, i, d = 0.022) => { F.hand[i].updateMatrixWorld(true); return toTH(F.hand[i], 0, -d * F.H, 0); };
    const tmArmTo = (F, i, thP, w, pole) => { if (w <= 0.001) return; F.root.updateMatrixWorld(true); const loc = F.spine.worldToLocal(TH.localToWorld(thP.clone())); poseArm(F, i, loc, pole || poseV(i ? 1 : -1, -1, 0), w); };
    const tmSitFix = (F, sit) => { if (sit <= 0.001) return; for (const i of [0, 1]) F.shin[i].rotation.x += 1.45 * sit; F.root.position.y = F.baseY - poseLegDrop(F); };          // 坐在椅子上：小腿垂下来，脚踩地
    const tmFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    const tmYaw = (F, want, dt) => { const d = Math.atan2(Math.sin(want - F.root.rotation.y), Math.cos(want - F.root.rotation.y)); F.root.rotation.y = SX.ff ? want : F.root.rotation.y + d * Math.min(1, dt * 7); };
    // ── 走路：关键帧 [时间, x, z]，两帧之间匀速走
    const tmTrack = (keys, T) => {
      if (T <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], mv: false, yaw: null };
      for (let i = 0; i < keys.length - 1; i++) { const [t0, x0, z0] = keys[i], [t1, x1, z1] = keys[i + 1]; if (T < t1) { const k = (T - t0) / (t1 - t0), mv = x0 !== x1 || z0 !== z1; return { x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, mv, yaw: mv ? Math.atan2(x1 - x0, z1 - z0) : null }; } }
      const L = keys[keys.length - 1]; return { x: L[1], z: L[2], mv: false, yaw: null };
    };
    // ── 声音：闹钟一声、收音机（先是播音员说话，再是一小段音乐）；只在朗读时响，拖动、快进时不响
    const tmSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      const env = (g, t, a, d, lv) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(lv, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
      if (kind === 'alarm') {          // 双铃闹钟：小锤飞快地敲两只铃
        for (let i = 0; i < 18; i++) { const t = t0 + i * 0.045, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(); o.type = 'square'; o2.type = 'sine'; o.frequency.value = i % 2 ? 2350 : 2620; o2.frequency.value = (i % 2 ? 2350 : 2620) * 2.76; env(g, t, 0.002, 0.05, 0.025); o.connect(g); o2.connect(g); g.connect(SND.out); o.start(t); o2.start(t); o.stop(t + 0.06); o2.stop(t + 0.06); }
      } else if (kind === 'news') {          // 播音员说话：一段有起伏的人声嗡嗡
        const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.9), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const n = c.createBufferSource(); n.buffer = b;
        const f = c.createBiquadFilter(), f2 = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 3; f2.type = 'lowpass'; f2.frequency.value = 2200;
        g.gain.setValueAtTime(0.0001, t0); for (let i = 0; i < 6; i++) { const t = t0 + 0.04 + i * 0.14; g.gain.linearRampToValueAtTime(0.05 + (i % 3) * 0.015, t); g.gain.linearRampToValueAtTime(0.008, t + 0.1); f.frequency.setValueAtTime(600 + ((i * 37) % 5) * 90, t); } g.gain.linearRampToValueAtTime(0.0001, t0 + 0.9);
        n.connect(f).connect(f2).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + 0.9);
      } else if (kind === 'music') {          // 换台：一小段轻快的旋律
        [[0, 659, 0.16], [0.17, 784, 0.16], [0.34, 880, 0.16], [0.51, 784, 0.16], [0.68, 988, 0.4]].forEach(([dt, fq, len]) => { const t = t0 + dt, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = fq; env(g, t, 0.01, len, 0.05); o.connect(g).connect(SND.out); o.start(t); o.stop(t + len + 0.05); });
      } else if (kind === 'bell') {          // 学校的电铃：一阵叮叮叮
        for (let i = 0; i < 16; i++) { const t = t0 + i * 0.06, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o2.type = 'sine'; o.frequency.value = 1320; o2.frequency.value = 1320 * 2.4; env(g, t, 0.003, 0.09, 0.03); o.connect(g); o2.connect(g); g.connect(SND.out); o.start(t); o2.start(t); o.stop(t + 0.12); o2.stop(t + 0.12); }
      } else if (kind === 'puck') {          // 球杆击中冰球：清脆的一声
        const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.12), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.012)); const n = c.createBufferSource(); n.buffer = b; const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 1.2; g.gain.value = 0.35; n.connect(f).connect(g).connect(SND.out); n.start(t0);
      } else if (kind === 'click') {          // 按下收音机的键
        const o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = 1800; env(g, t0, 0.001, 0.02, 0.03); o.connect(g).connect(SND.out); o.start(t0); o.stop(t0 + 0.04);
      }
    };
    // ── 天色：这一课自己的“黎明前的蓝”（比夜亮、整片冷蓝，远处的街和大教堂浮出来）
    MOODS.tmBlue = [0.5, 0.58, 0.86]; SKYS.tmBlue = [[0.74, 0.8, 0.98], [0.47, 0.55, 0.77], 0.68];
    MOODS.tmDawn = [0.8, 0.83, 0.95]; SKYS.tmDawn = [[0.92, 0.93, 1.0], [0.78, 0.81, 0.93], 0.25];          // 9:00 天刚亮（日出前二十分钟）
    MOODS.tmMorn = [0.98, 0.95, 0.92]; SKYS.tmMorn = [[1, 0.98, 0.95], [0.95, 0.93, 0.91], 0.04];          // 上午：太阳刚升起，低低的
    MOODS.tmNoon = [1, 0.98, 0.95]; SKYS.tmNoon = [[1, 0.99, 0.96], [0.97, 0.95, 0.93], 0];          // 中午：太阳也只在低处
    MOODS.tmLate = [1.0, 0.86, 0.72]; SKYS.tmLate = [[1, 0.9, 0.8], [0.88, 0.77, 0.7], 0.18];          // 两点一刻：斜阳
    MOODS.tmDeep = [0.3, 0.35, 0.56]; SKYS.tmDeep = [[0.55, 0.6, 0.76], [0.23, 0.26, 0.37], 1];          // 晚上读书一小时：窗外的夜更深
    const SKYGLASS = [[0, 0xcfdde8, 0.55], [0.5, 0x40649e, 0.9], [1, 0x18233f, 1]];          // 夜色程度 → 窗玻璃的颜色
    const tmGlassCol = new THREE.Color(), tmGA = new THREE.Color(), tmGB = new THREE.Color();
    const tmSkyTick = () => {
      const n = nightness(); let i = 0; while (i < SKYGLASS.length - 2 && n > SKYGLASS[i + 1][0]) i++; const [a0, c0, e0] = SKYGLASS[i], [a1, c1, e1] = SKYGLASS[i + 1], k = tmC((n - a0) / (a1 - a0));
      tmGlassCol.copy(tmGA.setHex(c0)).lerp(tmGB.setHex(c1), k); const T = SX.mat; T.glass.color.copy(tmGlassCol); T.glass.emissive.copy(tmGlassCol); T.glass.emissiveIntensity = tmLerp(e0, e1, k);
      const lit = tmC((n - 0.15) / 0.5);          // 天黑时亮的：街灯、远处楼里的窗、大教堂的泛光
      for (const h of SX.streetHalos) { h.material.opacity = 0.75 * lit; h.visible = lit > 0.01; } for (const p of SX.streetPools) { p.material.opacity = 0.7 * lit; p.visible = lit > 0.01; }
      for (const m of SX.bgWinMats) m.emissiveIntensity = 0.9 * lit;
      T.cathW.emissiveIntensity = 0.035 * lit; T.dome.emissiveIntensity = 0.045 * lit; T.schoolGlass.emissiveIntensity = 0.8 * lit;
    };
    // ── 屋外：后面一条雪街（几栋赫尔辛基的楼、大教堂），右边一条雪路通到学校
    const tmBgBuilding = (x0, x1, z0, z1, h, wall, fl) => {
      const g = new THREE.Group(), T = SX.mat, w = x1 - x0, d = z1 - z0, wm = envM(wall, 0.9);
      tmBox(w, h, d, wm, g, 0, h / 2, 0); tmBox(w + 0.006, 0.008, d + 0.006, T.roofSnow, g, 0, h + 0.004, 0);          // 墙、屋顶上的雪
      const wt = canvasTex(Math.round(w * 1400), Math.round(h * 1400), (x, W, Hh) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, Hh); const nx = Math.max(2, Math.round(w / 0.022)), fh = Hh / (fl + 0.4); for (let f = 0; f < fl; f++) for (let i = 0; i < nx; i++) { if ((f * 7 + i * 3) % 5 === 0) continue; x.fillStyle = '#ffcf86'; x.fillRect((i + 0.25) * (W / nx), Hh - (f + 1) * fh + fh * 0.25, (W / nx) * 0.5, fh * 0.5); } });
      const ft = canvasTex(Math.round(w * 1400), Math.round(h * 1400), (x, W, Hh) => { const nx = Math.max(2, Math.round(w / 0.022)), fh = Hh / (fl + 0.4); x.fillStyle = '#' + new THREE.Color(wall).getHexString(); x.fillRect(0, 0, W, Hh); x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(0, Hh - fh * 0.12, W, 3); for (let f = 0; f < fl; f++) for (let i = 0; i < nx; i++) { x.fillStyle = '#56606c'; x.fillRect((i + 0.25) * (W / nx), Hh - (f + 1) * fh + fh * 0.25, (W / nx) * 0.5, fh * 0.5); x.fillStyle = 'rgba(255,255,255,0.7)'; x.fillRect((i + 0.2) * (W / nx), Hh - (f + 1) * fh + fh * 0.76, (W / nx) * 0.6, 2); } });
      const fm = envM(0xffffff, 0.9, { map: ft, emissive: 0xffffff, emissiveMap: wt, emissiveIntensity: 0 }); fm.userData.inkKeepTextures = true; SX.bgWinMats.push(fm);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); p.position.set(0, h / 2, d / 2 + 0.0006); p.raycast = () => {}; p.userData.noFrame = true; p.userData.noOutline = true; g.add(p);
      g.position.set((x0 + x1) / 2, TM.GY, (z0 + z1) / 2); return g;
    };
    const tmCathedral = () => {          // 赫尔辛基大教堂：白色的十字形主体，正面一排柱廊和三角山花，中间高高的鼓座托着绿色穹顶，四角四个小绿顶
      const g = new THREE.Group(), T = SX.mat, W = 0.15, D = 0.075, H0 = 0.07, base = 0.03;
      tmBox(W + 0.05, base * 0.5, D + 0.05, T.cathD, g, 0, base * 0.25, 0); tmBox(W + 0.03, base * 0.5, D + 0.03, T.cathD, g, 0, base * 0.75, 0);          // 台阶
      tmBox(W, H0, D, T.cathW, g, 0, base + H0 / 2, 0); tmBox(0.05, H0, D + 0.05, T.cathW, g, 0, base + H0 / 2, 0);          // 十字形主体
      for (let i = 0; i < 6; i++) { const c = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0028, H0 * 0.8, 8), T.cathW)); c.position.set(-0.025 + i * 0.01, base + H0 * 0.4, D / 2 + 0.03); g.add(c); }          // 柱廊
      { const sh = new THREE.Shape(); sh.moveTo(-0.03, 0); sh.lineTo(0.03, 0); sh.lineTo(0, 0.018); sh.closePath(); const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }); const p = tmSolid(new THREE.Mesh(pg, T.cathW)); p.position.set(0, base + H0 * 0.8, D / 2 + 0.024); g.add(p); }          // 山花
      const dr = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.045, 28), T.cathW)); dr.position.set(0, base + H0 + 0.0225, 0); g.add(dr);
      const windowMat = envM(0x39424d, 0.85, { emissive: 0xffc77b, emissiveIntensity: 0 });
      SX.bgWinMats.push(windowMat);
      for (let i = 0; i < 12; i++) {
        const angle = i * Math.PI / 6;
        const pane = tmBox(0.005,0.014,0.001,windowMat,g,0.026*Math.sin(angle),base+H0+0.022,0.026*Math.cos(angle),false);
        pane.rotation.y = angle; pane.userData.noOutline = true;
      }
      const dm = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.03, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), T.dome)); dm.scale.y = 1.15; dm.position.set(0, base + H0 + 0.045, 0); g.add(dm);
      const ln = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.014, 12), T.dome)); ln.position.set(0, base + H0 + 0.087, 0); g.add(ln); tmBox(0.0015, 0.012, 0.0015, T.cathD, g, 0, base + H0 + 0.1, 0);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const t = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.016, 16), T.cathW)); t.position.set(sx * 0.055, base + H0 + 0.008, sz * 0.024); g.add(t); const s = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.01, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.dome)); s.scale.y = 1.2; s.position.set(sx * 0.055, base + H0 + 0.016, sz * 0.024); g.add(s); }
      return g;
    };
    const tmStreetLamp = (x, z, h = 0.13) => { const g = new THREE.Group(), T = SX.mat; const p = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.002, h, 6), T.post)); p.position.y = h / 2; g.add(p); tmBox(0.012, 0.006, 0.008, T.lampHead, g, 0.004, h, 0); const lens = tmFg(M(0xffd49a,0.55,{ emissive: 0xffae59, emissiveIntensity: 0 })); SX.bgWinMats.push(lens); tmBox(0.008,0.006,0.007,lens,g,0.004,h-0.005,0,false); const halo = glowHalo(0.026, 0xffc98a, 0); halo.position.set(0.004, h - 0.006, 0); g.add(halo); SX.streetHalos.push(halo); const pool = glowPool(0.047, 0xffbe78, 0); pool.position.set(0.004, 0.0015, 0.01); g.add(pool); SX.streetPools.push(pool); g.position.set(x, TM.GY, z); return g; };
    const tmSpruce = (x, z, s = 1) => { const g = new THREE.Group(), T = SX.mat; const t = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.004, 0.02, 6), T.trunk)); t.position.y = 0.01; g.add(t); [[0.034, 0.05, 0.035], [0.027, 0.045, 0.062], [0.018, 0.038, 0.088]].forEach(([r, h, y]) => { const c = tmSolid(new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), T.spruce)); c.position.y = y; g.add(c); const sn = tmSolid(new THREE.Mesh(new THREE.ConeGeometry(r * 0.72, h * 0.42, 9), T.spruceSnow)); sn.position.y = y + h * 0.3; g.add(sn); }); g.position.set(x, TM.GY, z); g.scale.setScalar(s); return g; };
    const tmSchool = () => {          // 学校：一栋浅色的两层楼，平屋顶积着雪，大窗户；门口一块雨篷，正对着来的雪路
      const g = new THREE.Group(), T = SX.mat, w = SCH.x1 - SCH.x0, d = SCH.z1 - SCH.z0, h = SCH.h;
      tmBox(w, h, d, T.school, g, 0, h / 2, 0); tmBox(w + 0.008, 0.008, d + 0.008, T.roofSnow, g, 0, h + 0.004, 0); tmBox(w + 0.004, 0.006, d + 0.004, T.schoolRoof, g, 0, h - 0.001, 0);
      for (let f = 0; f < 2; f++) for (let i = 0; i < 5; i++) { const x = -w / 2 + 0.022 + i * ((w - 0.044) / 4); if (f === 0 && Math.abs(x - (SCH.door - (SCH.x0 + SCH.x1) / 2)) < 0.025) continue; const p = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.04), T.schoolGlass); p.position.set(x, 0.035 + f * 0.07, d / 2 + 0.0008); p.raycast = () => {}; p.userData.noFrame = true; p.userData.noOutline = true; g.add(p); tmBox(0.034, 0.003, 0.006, T.frame, g, x, 0.014 + f * 0.07, d / 2 + 0.002); }
      const dx = SCH.door - (SCH.x0 + SCH.x1) / 2; { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.05), T.schoolGlass); p.position.set(dx, 0.025, d / 2 + 0.0008); p.raycast = () => {}; p.userData.noFrame = true; p.userData.noOutline = true; g.add(p); }
      tmBox(0.05, 0.004, 0.024, T.schoolRoof, g, dx, 0.056, d / 2 + 0.012); for (const s of [-1, 1]) tmBox(0.003, 0.054, 0.003, T.post, g, dx + s * 0.022, 0.027, d / 2 + 0.022);          // 门口的雨篷
      g.position.set((SCH.x0 + SCH.x1) / 2, TM.GY, (SCH.z0 + SCH.z1) / 2); return g;
    };
    // 同一张雪面沿门前的路收进庭院，避免换景时两张地面重叠闪烁。
    const tmSnowGround = () => {
      const base = pageBase({ rx: 0.44, rz: 0.305, wob: 0.022, seed: 3, rise: 0.2, mat: SX.mat.snow, h: () => TM.GY });
      base.position.set(0.025,0,-0.04);
      const outline = [[0.319,-0.051],[0.28,-0.009],[0.221,0.005],[0.214,0.126],[-0.03,0.139],[-0.374,0.136],[-0.398,-0.02],[-0.425,-0.27],[-0.41,-0.36],[-0.15,-0.45],[0.18,-0.36],[0.222,-0.175],[0.283,-0.115]];
      const edge = new THREE.CatmullRomCurve3(outline.map(([x,z]) => tmV(x,0,z).sub(base.position)), true);
      // 上学时只有门外的边线伸长，前沿托住钟脚，后沿与校门的积雪相接。
      const walkOutline = [...outline];
      walkOutline[0] = [CLK2.x + 0.036, CLK2.z + 0.012];
      walkOutline[1] = [CLK2.x - 0.018, CLK2.z + 0.028];
      walkOutline[2] = [0.271, 0.014];
      walkOutline[11] = [0.287, -0.184];
      walkOutline[12] = [0.403, -0.078];
      const walkEdge = new THREE.CatmullRomCurve3(walkOutline.map(([x,z]) => tmV(x,0,z).sub(base.position)), true);
      const geo = base.top.geometry, points = geo.attributes.position, target = points.clone();
      const walkOffset = new Float32Array(points.array.length);
      // 同一射线上的顶点共用一个外缘，沿用原雪面的坡度和圆滑收边。
      const rays = new Map(), directions = [];
      for (let i = 0; i < points.count; i++) {
        const x = points.getX(i)/0.44, z = points.getZ(i)/0.305;
        const angle = (Math.atan2(z,x) / (2*Math.PI) + 1) % 1;
        const key = Math.round(angle*100000), radius = Math.hypot(x,z);
        if (!rays.has(key)) rays.set(key,{ rim: edge.getPoint(angle), walk: walkEdge.getPoint(angle), radius: 0 });
        const ray = rays.get(key);
        ray.radius = Math.max(ray.radius, radius);
        directions.push({ray,radius});
      }
      directions.forEach(({ray,radius}, i) => {
        const f = radius/ray.radius;
        target.setXYZ(i, tmLerp(-0.09,ray.rim.x,f), points.getY(i), tmLerp(-0.055,ray.rim.z,f));
        walkOffset[3*i] = (ray.walk.x - ray.rim.x)*f;
        walkOffset[3*i+2] = (ray.walk.z - ray.rim.z)*f;
      });
      const street = points.array.slice();
      let lastYard = -1, lastMorning = -1, lastRoad = -1;
      base.setFootprint = (k, morning, road) => {
        if (k === lastYard && morning === lastMorning && road === lastRoad) return;
        lastYard = k; lastMorning = morning; lastRoad = road;
        const compact = k + morning;
        for (let i = 0; i < street.length; i++) points.array[i] = tmLerp(street[i],target.array[i],compact) + morning*road*walkOffset[i];
        points.needsUpdate = true;
        geo.computeVertexNormals();
        base.wash.scale.set(1 - 0.64*compact,1 - 0.54*compact,1);
        base.wash.position.x = -0.11*compact;
        base.wash.visible = compact < 0.999;
        SX.mat.snow.userData.base.copy(tmGA.setHex(0xf4f7fa)).lerp(tmGB.setHex(0x64758d), k);
        SX.mat.snow.color.copy(SX.mat.snow.userData.base);
      };
      return base;
    };
    const tmStreetClock = () => {          // 路边一只钟（钟面朝我们），10 分钟扫出一块扇面
      const g = new THREE.Group(), T = SX.mat, R = CLK2.r;
      const p = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.003, CLK2.h, 8), T.post)); p.position.y = CLK2.h / 2; g.add(p);
      const rim = tmFg(M(0x2e3236, 0.45)), face = tmFg(M(0xffffff, 0.6, { map: canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#f7f4ec'; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill(); x.fillStyle = '#222'; for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, big = i % 5 === 0; x.save(); x.translate(64 + Math.sin(a) * 58, 64 - Math.cos(a) * 58); x.rotate(a); x.fillRect(big ? -2 : -0.8, 0, big ? 4 : 1.6, big ? 9 : 4); x.restore(); } }) })); face.userData.inkKeepTextures = true;
      const cy = CLK2.h + R * 0.9; const b = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(R + 0.003, R + 0.003, 0.008, 32), rim)); b.rotation.x = Math.PI / 2; b.position.set(0, cy, 0); g.add(b);
      const fc = new THREE.Mesh(new THREE.CircleGeometry(R, 32), face); fc.position.set(0, cy, 0.0042); fc.raycast = () => {}; fc.userData.noFrame = true; fc.userData.noOutline = true; g.add(fc);
      SX.wedgeM = tmFg(M(0xc8282c, 0.6, { transparent: true, opacity: 0.55, depthWrite: false })); SX.wedge = new THREE.Mesh(new THREE.CircleGeometry(R * 0.92, 32, Math.PI / 2, 0.001), SX.wedgeM); SX.wedge.position.set(0, cy, 0.0046); SX.wedge.raycast = () => {}; SX.wedge.userData.noFrame = true; SX.wedge.userData.noOutline = true; g.add(SX.wedge);          // 扇面（从分针出发的位置扫到现在的位置）
      const hands = joint(g, 0, cy, 0.005); SX.c2Min = joint(hands, 0, 0, 0.0004); SX.c2Hr = joint(hands, 0, 0, 0.0008);
      { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0018, R * 0.82, 0.0008), rim), false); m.position.y = R * 0.38; SX.c2Min.add(m); } { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0026, R * 0.55, 0.0008), rim), false); m.position.y = R * 0.25; SX.c2Hr.add(m); }
      SX.c2Mats = [rim, face]; g.position.set(CLK2.x, TM.GY, CLK2.z); return g;
    };
    const tmSetWedge = (m0, m1) => { const a0 = Math.PI / 2 - (m0 / 60) * Math.PI * 2, span = Math.max(0.001, ((m1 - m0) / 60) * Math.PI * 2); SX.wedge.geometry.dispose(); SX.wedge.geometry = new THREE.CircleGeometry(CLK2.r * 0.92, 32, a0 - span, span); SX.wedge.visible = m1 - m0 > 0.05; };
    // ── 挂钟：钟面朝我们；时针分针可以转；扫过的一段时间留下一块红色扇面（45 minutes long、for an hour）
    const tmClockTex = () => SX.clkTex || (SX.clkTex = canvasTex(160, 160, (x, w, h) => { x.fillStyle = '#f7f4ec'; x.beginPath(); x.arc(80, 80, 79, 0, 7); x.fill(); x.fillStyle = '#222'; for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, big = i % 5 === 0; x.save(); x.translate(80 + Math.sin(a) * 72, 80 - Math.cos(a) * 72); x.rotate(a); x.fillRect(big ? -2.5 : -1, 0, big ? 5 : 2, big ? 11 : 5); x.restore(); } x.font = 'bold 22px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let n = 1; n <= 12; n++) { const a = (n / 12) * Math.PI * 2; x.fillText(String(n), 80 + Math.sin(a) * 52, 80 - Math.cos(a) * 52 + 1); } }));
    const tmClock = (R, rimHex = 0x2e3236) => {
      const g = new THREE.Group(), rim = tmFg(M(rimHex, 0.45)), face = tmFg(M(0xffffff, 0.6, { map: tmClockTex() })); face.userData.inkKeepTextures = true;
      const b = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(R + 0.003, R + 0.003, 0.007, 36), rim)); b.rotation.x = Math.PI / 2; g.add(b);
      const fc = new THREE.Mesh(new THREE.CircleGeometry(R, 40), face); fc.position.z = 0.0037; fc.raycast = () => {}; fc.userData.noFrame = true; fc.userData.noOutline = true; g.add(fc);
      const wm = tmFg(M(0xc8282c, 0.6, { transparent: true, opacity: 0.6, depthWrite: false })); const wedge = new THREE.Mesh(new THREE.CircleGeometry(R * 0.92, 48, 0, 0.001), wm); wedge.position.z = 0.004; wedge.raycast = () => {}; wedge.userData.noFrame = true; wedge.userData.noOutline = true; wedge.visible = false; g.add(wedge);
      const hands = joint(g, 0, 0, 0.0045), min = joint(hands, 0, 0, 0.0004), hr = joint(hands, 0, 0, 0.0008), hm = tmFg(M(0x1b1b1e, 0.4, { emissive: 0xff4030, emissiveIntensity: 0 }));
      { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(R * 0.07, R * 0.82, 0.0008), hm), false); m.position.y = R * 0.38; min.add(m); } { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(R * 0.1, R * 0.55, 0.0008), hm), false); m.position.y = R * 0.25; hr.add(m); }
      return { g, R, min, hr, wedge, hm, mats: [rim, face, wm, hm], wk: '' };
    };
    const tmClkSet = (c, h, m) => tmSetClock(c.min, c.hr, h, m);
    const tmClkWedge = (c, m0, m1) => { const key = m1 - m0 < 0.05 ? '' : m0.toFixed(1) + '/' + m1.toFixed(1); if (key === c.wk) return; c.wk = key; c.wedge.visible = !!key; if (!key) return; const a0 = Math.PI / 2 - (m0 / 60) * Math.PI * 2, span = Math.min(Math.PI * 2, ((m1 - m0) / 60) * Math.PI * 2); c.wedge.geometry.dispose(); c.wedge.geometry = new THREE.CircleGeometry(c.R * 0.92, 48, a0 - span, span); };
    const tmClkGlow = (c, k) => { c.hm.emissiveIntensity = 1.1 * k; };          // 到点的那一下指针轻轻一亮
    // ── 把一组东西按从左到右切成几片：换景时一片片沉回书里、一片片长出来
    const tmSlice = (g, n = 4) => {
      const kids = [...g.children], box = new THREE.Box3(), cx = kids.map((c) => { box.setFromObject(c); return box.isEmpty() ? 0 : (box.min.x + box.max.x) / 2; }), lo = Math.min(...cx), hi = Math.max(...cx);
      const sl = []; for (let i = 0; i < n; i++) sl.push(joint(g));
      kids.forEach((c, i) => { const k = Math.min(n - 1, Math.floor(((cx[i] - lo) / Math.max(1e-6, hi - lo)) * n)); sl[k].add(c); });
      g.userData.slices = sl; g.userData.floors = []; g.traverse((o) => { if (o.userData.floor) { o.userData.s0 = o.scale.clone(); g.userData.floors.push(o); } }); for (const o of g.userData.floors) g.add(o); return g;          // 地面不跟着切片一起藏：只按自己的铺开、收拢走
    };
    const tmGrowG = (g, k) => { g.visible = k > 0.003; for (const o of g.userData.floors || []) { const f = Math.max(0.001, tmSS(tmC(k / 0.5))); const s0 = o.userData.s0; o.scale.x = s0.x * f; if (o.userData.floor === 'plane') o.scale.y = s0.y * f; else o.scale.z = s0.z * f; } const sl = g.userData.slices, n = sl.length; sl.forEach((s, i) => { const a = (i / Math.max(1, n - 1)) * 0.35, q = tmC((k - a) / 0.65), e = tmSS(q); s.visible = q > 0.004; s.scale.set(1, Math.max(0.001, e * (1 + 0.05 * Math.sin(q * Math.PI))), 1); }); };          // k：0 收着 … 1 立好；从左往右一片片来（稍微过头一点再落回）
    // ── 剖开的房间（教室、烹饪教室、食堂共用）：石头墙基、地板、后墙（开窗）、左墙；前面和右边敞开
    const RM = { x0: -0.37, x1: 0.34, zB: -0.2, zF: 0.16 };
    const tmRoom = (floorMat, wallMat, wins, dy = 0.0008) => {
      const g = new THREE.Group(), T = SX.mat, H = HS.WH, t = HS.WT;
      tmBox(RM.x1 - RM.x0 + 0.02, HS.FY - TM.GY, RM.zF - RM.zB + 0.02, T.plinth, g, (RM.x0 + RM.x1) / 2, (TM.GY + HS.FY) / 2, (RM.zB + RM.zF) / 2).userData.floor = 'box';
      { const f = new THREE.Mesh(new THREE.PlaneGeometry(RM.x1 - RM.x0, RM.zF - RM.zB), floorMat); f.rotation.x = -Math.PI / 2; f.position.set((RM.x0 + RM.x1) / 2, HS.FY + dy, (RM.zB + RM.zF) / 2); f.receiveShadow = true; f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; f.userData.floor = 'plane'; g.add(f); }          // 每处的地板高一点点：换景时两块叠着也不打架
      tmWall(g, 'x', RM.x0 - t, RM.x1, RM.zB - t / 2, wins.map(([x, w, y0, y1]) => ({ u0: x - w / 2, u1: x + w / 2, y0, y1 })), wallMat);
      for (const [x, w, y0, y1] of wins) tmWindow(g, x, RM.zB - 0.004, w, y0, y1);
      tmWall(g, 'z', RM.zB, RM.zF, RM.x0 - t / 2, [], wallMat);
      return g;
    };
    const tmTable = (L, D, mat) => { const g = new THREE.Group(), h = KT.h; tmBox(L, 0.005, D, mat, g, 0, h, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) tmBox(0.005, h, 0.005, SX.mat.deskLeg, g, sx * (L / 2 - 0.008), h / 2, sz * (D / 2 - 0.008)); return g; };
    // ── 教室：三张小组课桌，每张六个座位（18 个学生，三组六个，数得出来）；后墙黑板、挂钟
    const CLS = { TX: [-0.235, -0.005, 0.225], TZ: 0.03, DX: [-0.058, 0, 0.058], DZ: 0.058, timo: 7 };
    const CLS_SEATS = []; CLS.TX.forEach((tx) => [-1, 1].forEach((sd) => CLS.DX.forEach((dx) => CLS_SEATS.push({ x: tx + dx, z: CLS.TZ + sd * CLS.DZ, yaw: sd < 0 ? 0 : Math.PI, sd }))));          // sd -1：后排朝着我们；+1：前排背对我们
    const BB = { c: document.createElement('canvas'), n: -1 }; BB.c.width = 512; BB.c.height = 200;
    const BB_TXT = ['Suomi', 'Hyvää huomenta!'];          // 芬兰语课：黑板上写着“芬兰语”“早上好”
    const tmBoardDraw = (n) => { const x = BB.c.getContext('2d'), w = 512, h = 200; x.fillStyle = '#3d5446'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 40; i++) x.fillRect((i * 97) % w, (i * 53) % h, 60, 2); x.fillStyle = '#f4f1e6'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = 'bold 54px Georgia, serif'; x.fillText(BB_TXT[0].slice(0, Math.min(n, 5)), 36, 58); x.font = 'italic 46px Georgia, serif'; x.fillText(BB_TXT[1].slice(0, Math.max(0, n - 5)), 36, 140); if (BB.tex) BB.tex.needsUpdate = true; };
    const tmClassroom = () => {
      const T = SX.mat, g = tmRoom(T.floorC, T.wallC, [[-0.3, 0.08, 0.1, 0.2], [0.29, 0.065, 0.1, 0.2]]);
      tmBoardDraw(0); BB.tex = new THREE.CanvasTexture(BB.c); BB.tex.colorSpace = THREE.SRGBColorSpace; BB.tex.anisotropy = 8; SX.boardM = tmFg(M(0xffffff, 0.85, { map: BB.tex })); SX.boardM.userData.inkKeepTextures = true;
      { const b = tmBox(0.28, 0.11, 0.004, T.frame, g, -0.03, HS.FY + 0.145, RM.zB + 0.003); b.material = [T.frame, T.frame, T.frame, T.frame, SX.boardM, T.frame]; tmBox(0.28, 0.005, 0.012, T.frame, g, -0.03, HS.FY + 0.088, RM.zB + 0.008); SX.board = b; }
      SX.clkC = tmClock(0.034); SX.clkC.g.position.set(0.19, HS.FY + 0.175, RM.zB + 0.006); g.add(SX.clkC.g);
      SX.clsTables = CLS.TX.map((x) => { const t = tmTable(0.19, 0.07, T.desk); t.position.set(x, HS.FY, CLS.TZ); g.add(t); return t; });
      for (const s of CLS_SEATS) { const c = tmChair(T); c.position.set(s.x, HS.FY, s.z + (s.sd < 0 ? -0.004 : 0.004)); c.rotation.y = s.yaw; g.add(c); }
      for (const [x, i] of [[-0.25, 0], [-0.01, 1], [0.21, 2]]) { const bk = tmBox(0.022, 0.003, 0.016, i % 2 ? T.book2 : T.book1, g, x + 0.02, HS.FY + KT.h + 0.004, CLS.TZ - 0.02); bk.rotation.y = 0.2; }
      return tmSlice(g);
    };
    // ── 烹饪教室（家政课）：后墙一排灶台和烤箱，两张操作台；系着围裙做面包
    const tmCookRoom = () => {
      const T = SX.mat, g = tmRoom(T.floorK, T.wallK2, [[-0.3, 0.08, 0.1, 0.2]], 0.0013);
      tmBox(0.5, 0.06, 0.04, T.counter, g, 0.05, HS.FY + 0.03, RM.zB + 0.02); tmBox(0.502, 0.004, 0.042, T.counterTop, g, 0.05, HS.FY + 0.062, RM.zB + 0.021);
      for (const x of [-0.08, 0.1]) { tmBox(0.05, 0.04, 0.002, T.stove, g, x, HS.FY + 0.03, RM.zB + 0.041); tmBox(0.04, 0.012, 0.001, T.ovenGlass, g, x, HS.FY + 0.032, RM.zB + 0.0425); }          // 两台烤箱
      tmBox(0.2, 0.05, 0.02, T.counter, g, 0.12, HS.FY + 0.17, RM.zB + 0.012);          // 墙上的吊柜
      SX.islands = [[-0.17, 0], [0.12, 0]].map(([x, z]) => { const t = new THREE.Group(); tmBox(0.19, 0.068, 0.075, T.counter, t, 0, 0.034, 0); tmBox(0.192, 0.004, 0.077, T.counterTop, t, 0, 0.07, 0); t.position.set(x, HS.FY, z); g.add(t); return t; });
      for (const x of [-0.23, -0.17, -0.11]) { const b = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.01, 18, 1, true), T.bowl)); b.material.side = THREE.DoubleSide; b.position.set(x, HS.FY + 0.077, 0.012); g.add(b); }          // 和面的碗
      { const d = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.003, 24), T.dough)); d.position.set(0.12, HS.FY + 0.0735, -0.015); g.add(d); SX.dough = d; }
      { const tr = new THREE.Group(); tmBox(0.05, 0.003, 0.034, T.spoon, tr, 0, 0.0015, 0); SX.buns = []; for (let i = 0; i < 6; i++) { const b = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8), T.bun)); b.scale.set(1, 0.6, 1); b.position.set(-0.016 + (i % 3) * 0.016, 0.005, -0.008 + Math.floor(i / 3) * 0.016); tr.add(b); SX.buns.push(b); } tr.position.set(0.172, HS.FY + 0.072, 0.008); g.add(tr); SX.tray = tr; }          // 一盘面包
      return tmSlice(g);
    };
    // ── 食堂：后墙三扇大窗、挂钟；一张长桌，每人一盘午饭
    const tmCanteen = () => {
      const T = SX.mat, g = tmRoom(T.floorK, T.wallC, [[-0.29, 0.085, 0.09, 0.2], [0.07, 0.085, 0.09, 0.2], [0.25, 0.085, 0.09, 0.2]], 0.0018);
      SX.clkN = tmClock(0.034); SX.clkN.g.position.set(-0.11, HS.FY + 0.17, RM.zB + 0.006); g.add(SX.clkN.g);
      tmBox(0.2, 0.06, 0.04, T.counter, g, 0.21, HS.FY + 0.03, RM.zB + 0.03); tmBox(0.202, 0.004, 0.042, T.steel, g, 0.21, HS.FY + 0.062, RM.zB + 0.031);          // 打饭的台子
      { const t = tmTable(0.38, 0.075, T.desk); t.position.set(-0.07, HS.FY, 0.02); g.add(t); }
      SX.trays = []; for (const [x, z] of [[-0.21, -0.004], [-0.13, -0.004], [-0.05, -0.004], [0.03, -0.004], [-0.17, 0.044], [-0.09, 0.044], [-0.01, 0.044]]) { const tg = new THREE.Group(); tmBox(0.032, 0.003, 0.024, T.steel, tg, 0, 0.0015, 0); const p = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.002, 16), T.bowl)); p.position.set(-0.004, 0.004, 0); tg.add(p); const f = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.foodA)); f.scale.y = 0.5; f.position.set(-0.004, 0.005, 0); tg.add(f); const s = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.004, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), T.foodB)); s.position.set(0.009, 0.003, 0.004); tg.add(s); tg.position.set(x, HS.FY + KT.h + 0.003, z); g.add(tg); SX.trays.push(tg); }
      for (const [x, z, yaw] of [[-0.21, -0.042, 0], [-0.13, -0.042, 0], [-0.05, -0.042, 0], [0.03, -0.042, 0], [-0.17, 0.082, Math.PI], [-0.09, 0.082, Math.PI], [-0.01, 0.082, Math.PI]]) { const c = tmChair(T); c.position.set(x, HS.FY, z); c.rotation.y = yaw; g.add(c); }
      SX.sunPatch = [0, 1, 2].map((i) => { const p = glowPool(0.06, 0xfff0c8, 0); p.scale.set(1.3, 0.75, 1); p.position.set([-0.29, 0.07, 0.25][i], HS.FY + 0.001, -0.1); g.add(p); return p; });          // 窗里照进来的低低的阳光，在地上一块块移动
      return tmSlice(g);
    };
    // ── 冰球场：椭圆的冰面，一圈白色围板、蓝色压边，两头球门，两盏照明灯
    const RK = { a: 0.33, b: 0.15, cz: -0.02 };
    const tmRink = () => {
      const g = new THREE.Group(), T = SX.mat;
      { const ice = new THREE.Mesh(new THREE.CircleGeometry(1, 64), T.ice); ice.rotation.x = -Math.PI / 2; ice.scale.set(RK.a, RK.b, 1); ice.position.set(0, TM.GY + 0.003, RK.cz); ice.receiveShadow = true; ice.raycast = () => {}; ice.userData.noFrame = true; ice.userData.noOutline = true; ice.userData.floor = 'plane'; g.add(ice); SX.ice = ice; }
      const ring = (r0, r1, dep, mat, y) => { const sh = new THREE.Shape(); sh.absellipse(0, 0, RK.a + r1, RK.b + r1, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absellipse(0, 0, RK.a + r0, RK.b + r0, 0, Math.PI * 2, true); sh.holes.push(hole); const geo = new THREE.ExtrudeGeometry(sh, { depth: dep, bevelEnabled: false, curveSegments: 64 }); geo.rotateX(-Math.PI / 2); const m = tmSolid(new THREE.Mesh(geo, mat)); m.position.set(0, y, RK.cz); g.add(m); return m; };
      ring(0, 0.007, 0.024, T.boards, TM.GY); ring(-0.0005, 0.0075, 0.004, T.boardTop, TM.GY + 0.024);
      { const lineM = T.iceLine; for (const x of [-0.1, 0.1]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.004, RK.b * 1.9), lineM); l.rotation.x = -Math.PI / 2; l.position.set(x, TM.GY + 0.0035, RK.cz); l.raycast = () => {}; l.userData.noFrame = true; l.userData.noOutline = true; g.add(l); } }
      SX.goals = [-1, 1].map((s) => { const gg = new THREE.Group(), red = T.goal; for (const z of [-0.02, 0.02]) tmBox(0.003, 0.03, 0.003, red, gg, 0, 0.015, z); tmBox(0.003, 0.003, 0.043, red, gg, 0, 0.03, 0); const net = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.028, 0.04), T.net); net.position.set(s * 0.011, 0.015, 0); net.raycast = () => {}; net.userData.noFrame = true; gg.add(net); gg.position.set(s * (RK.a - 0.04), TM.GY + 0.003, RK.cz); g.add(gg); return gg; });
      SX.rinkLights = [[-0.39, -0.21], [0.39, -0.21]].map(([x, z]) => { const p = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.003, 0.22, 8), T.post)); p.position.set(x, TM.GY + 0.11, z); g.add(p); tmBox(0.03, 0.012, 0.01, T.lampHead, g, x, TM.GY + 0.22, z + 0.005); const h = glowHalo(0.07, 0xfff2d8, 0); h.position.set(x, TM.GY + 0.215, z + 0.012); g.add(h); return h; });
      return tmSlice(g, 3);
    };
    // ── 取景（四段同一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), TM.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), TM.DIR); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', 0.03, 0.17, -0.04, 0.9, 0.33, 0.68, TH); frameBox('stageC', 0.03, 0.17, 0.03, 0.9, 0.35, 0.84, TH);          // 取景收紧：人大到看得清动作和表情，书仍露在四周          // 取景和奥运、肖邦一样大：整台戏是主体，书在它四周
      tmMats(); const T = SX.mat; SX.streetHalos = []; SX.streetPools = []; SX.bgWinMats = [];
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      // 这课各场景都有实物地面。移除备用圆台，点介词时的灰色高亮才不会把整张圆台显出来。
      OBJ.ground.removeFromParent();
      SX.base = tmSnowGround(); place.add(SX.base);
      // 屋后的雪街：远处一栋楼、赫尔辛基大教堂、街灯
      const st = (SX.street = joint(place));
      st.add(tmBgBuilding(-0.4, -0.27, -0.335, -0.26, 0.14, 0xd9c08a, 4));
      st.add(tmBgBuilding(0.05, 0.19, -0.33, -0.255, 0.12, 0xb4c3cf, 3));
      SX.cath = tmCathedral(); SX.cath.position.set(-0.13, TM.GY, -0.345);          // 柱廊不能穿进前面教室、厨房的后墙
      SX.cath.scale.setScalar(1.45); st.add(SX.cath); SX.cathTop = new THREE.Group(); for (const ch of [...SX.cath.children]) if (ch.position.y > 0.095) SX.cathTop.add(ch); SX.cath.add(SX.cathTop);          // 露在后墙上面的那一截（鼓座、穹顶）：点画面时只认这一截
      st.add(tmStreetLamp(-0.25, -0.218, 0.118));
      SX.windowLamp = tmStreetLamp(0.104, -0.219, 0.111);
      st.add(SX.windowLamp);
      SX.porchLamp = tmStreetLamp(0.264, -0.091, 0.117);
      place.add(SX.porchLamp);
      SX.doorPath = joint(place, HS.x1, TM.GY + 0.0004, -0.058);
      const doorstep = new THREE.Shape();
      doorstep.moveTo(0,-0.02); doorstep.quadraticCurveTo(0.052,-0.017,0.096,-0.004);
      doorstep.quadraticCurveTo(0.107,0.003,0.092,0.011); doorstep.quadraticCurveTo(0.05,0.008,0,0.021);
      doorstep.closePath();
      const track = tmSolid(new THREE.Mesh(new THREE.ShapeGeometry(doorstep), tmFg(M(0x75849a,0.94))), false);
      track.rotation.x = -Math.PI/2; track.userData.noOutline = true; SX.doorPath.add(track);
      // 房子
      const hs = (SX.house = joint(place));
      tmBox(HS.x1 - HS.x0 + 0.02, HS.FY - TM.GY, HS.zF - HS.zB + 0.02, T.plinth, hs, (HS.x0 + HS.x1) / 2, (TM.GY + HS.FY) / 2, (HS.zB + HS.zF) / 2).userData.floor = 'box';          // 石头墙基
      { const f = new THREE.Mesh(new THREE.PlaneGeometry(HS.x1 - HS.x0, HS.zF - HS.zB), T.floor); f.rotation.x = -Math.PI / 2; f.position.set((HS.x0 + HS.x1) / 2, HS.FY + 0.0004, (HS.zB + HS.zF) / 2); f.receiveShadow = true; f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; f.userData.floor = 'plane'; hs.add(f); }
      const zw = HS.zB - HS.WT / 2, WIN = { bed: -0.235, kit: 0.085 };
      tmWall(hs, 'x', HS.x0 - HS.WT, HS.xP, zw, [{ u0: WIN.bed - 0.045, u1: WIN.bed + 0.045, y0: 0.095, y1: 0.19 }], T.wall);
      tmWall(hs, 'x', HS.xP, HS.x1 + HS.WT, zw, [{ u0: WIN.kit - 0.04, u1: WIN.kit + 0.04, y0: 0.105, y1: 0.19 }], T.wallK);
      const bedroomSky = tmWindow(hs, WIN.bed, HS.zB - 0.004, 0.09, 0.095, 0.19);
      SX.kwin = tmWindow(hs, WIN.kit, HS.zB - 0.004, 0.08, 0.105, 0.19);
      // 把夜空移到街灯、楼房后面。窗框留在原墙上，透过开口看真正的街景。
      for (const sky of [bedroomSky, SX.kwin]) {
        const height = sky.geometry.parameters.height;
        const top = sky.position.y - 0.137 + 0.85 * height, bottom = 0.004;
        sky.position.set(sky.position.x,(top+bottom)/2,sky.position.z-0.22);
        sky.scale.set(1.8,(top-bottom)/height,1);
      }
      tmWall(hs, 'z', HS.zB, HS.zF, HS.x0 - HS.WT / 2, [], T.wall);
      tmWall(hs, 'z', HS.zB, HS.zF, HS.x1 + HS.WT / 2, [{ u0: DOOR.z0, u1: DOOR.z1, y0: 0, y1: 0.195 }], T.wallK);
      { const pw = (SX.partW = joint(hs)); tmWall(pw, 'z', HS.zB, HS.pz1, HS.xP, [], T.wall); }          // 卧室和厨房之间一截短墙
      SX.door = joint(hs, HS.x1 + HS.WT / 2, HS.FY, DOOR.z0); tmBox(0.006, 0.193, DOOR.z1 - DOOR.z0 - 0.002, T.wood, SX.door, 0, 0.0965, (DOOR.z1 - DOOR.z0) / 2);          // 门：铰链在靠后那一边，往外开（开着的门不挡住进出的人）
      // 卧室：床靠后墙，床头柜上闹钟和台灯，墙上日历
      SX.bed = tmBed(T); hs.add(SX.bed);
      tmBox(0.03, NT.h, 0.04, T.wood, hs, NT.x, HS.FY + NT.h / 2, NT.z);
      SX.alarm = tmAlarm(); SX.alarm.position.set(NT.x - 0.005, HS.FY + NT.h, NT.z + 0.006); hs.add(SX.alarm);
      SX.lamp = tmLamp(T); SX.lamp.position.set(NT.x + 0.01, HS.FY + NT.h, NT.z - 0.012); hs.add(SX.lamp);
      SX.lampHalo = glowHalo(0.06, 0xffc98a, 0); SX.lampHalo.position.set(NT.x + 0.01, HS.FY + NT.h + 0.03, NT.z - 0.008); hs.add(SX.lampHalo);
      SX.lampPool = glowPool(0.13, 0xffb86a, 0); SX.lampPool.position.set(NT.x - 0.06, HS.FY + 0.001, NT.z + 0.07); hs.add(SX.lampPool);
      SX.cal = tmCalendar(); SX.cal.position.set(-0.124, HS.FY + 0.162, HS.zB + 0.003); hs.add(SX.cal);
      { const r = new THREE.Mesh(new THREE.CircleGeometry(1, 36), tmFg(M(0x9aa9b8, 0.95))); r.rotation.x = -Math.PI / 2; r.scale.set(0.065, 0.035, 1); r.position.set(-0.2, HS.FY + 0.0008, 0.0); r.receiveShadow = true; r.raycast = () => {}; r.userData.noFrame = true; r.userData.noOutline = true; hs.add(r); }          // 床前一块小地毯
      // 厨房：后墙一排灶台，窗；餐桌（Timo 坐在后面朝着我们，妈妈坐左头，爸爸坐右头）
      tmBox(0.255, 0.05, 0.038, T.counter, hs, 0.06, HS.FY + 0.025, HS.zB + 0.019); tmBox(0.257, 0.004, 0.04, T.counterTop, hs, 0.06, HS.FY + 0.052, HS.zB + 0.02); tmBox(0.045, 0.003, 0.03, T.stove, hs, 0.155, HS.FY + 0.0545, HS.zB + 0.019);
      SX.table = new THREE.Group(); tmBox(KT.w, 0.004, KT.d, T.woodL, SX.table, 0, KT.h, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) tmBox(0.004, KT.h, 0.004, T.woodL, SX.table, sx * (KT.w / 2 - 0.006), KT.h / 2, sz * (KT.d / 2 - 0.006)); tmBox(KT.w * 0.55, 0.0012, KT.d + 0.002, T.cloth, SX.table, 0, KT.h + 0.0026, 0); SX.table.position.set(KT.x, HS.FY, KT.z); hs.add(SX.table);
      SX.chairT = tmChair(T); SX.chairT.position.set(SEAT.timo[0], HS.FY, SEAT.timo[1] - 0.004); hs.add(SX.chairT);
      SX.chairD = tmChair(T); SX.chairD.position.set(SEAT.dad[0] + 0.004, HS.FY, SEAT.dad[1]); SX.chairD.rotation.y = -Math.PI / 2; hs.add(SX.chairD);
      SX.chairM = tmChair(T); SX.chairM.position.set(SEAT.mum[0] - 0.004, HS.FY, SEAT.mum[1]); SX.chairM.rotation.y = Math.PI / 2; hs.add(SX.chairM);
      const TY = HS.FY + KT.h + 0.002;
      SX.radio = tmRadio(); SX.radio.position.set(KT.x - 0.058, TY, KT.z - 0.008); SX.radio.rotation.y = 0.55; hs.add(SX.radio);          // 收音机放在桌子左角，不挡住坐在后面的 Timo
      SX.bowl = new THREE.Group(); { const b = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.007, 0.008, 20, 1, true), T.bowl)); b.material.side = THREE.DoubleSide; b.position.y = 0.004; SX.bowl.add(b); const bt = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0071, 0.0071, 0.0012, 16), T.bowl)); bt.position.y = 0.0006; SX.bowl.add(bt); SX.porr = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0098, 0.0098, 0.001, 20), T.porridge), false); SX.porr.position.y = 0.0068; SX.bowl.add(SX.porr); }          // 一碗燕麦粥（芬兰的早饭）
      SX.bowl.position.set(KT.x + 0.006, TY, KT.z - 0.02); hs.add(SX.bowl);
      SX.spoon = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0016, 0.0012, 0.018), T.spoon)); hs.add(SX.spoon);
      { const c = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.004, 0.008, 14), T.cup)); c.position.set(KT.x + 0.045, TY + 0.004, KT.z + 0.008); hs.add(c); const c2 = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.004, 0.008, 14), T.cup)); c2.position.set(KT.x - 0.045, TY + 0.004, KT.z + 0.012); hs.add(c2); }          // 爸妈的咖啡
      { const c = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.016, 12), T.candle)); c.position.set(KT.x + 0.014, TY + 0.008, KT.z + 0.022); hs.add(c); const f = new THREE.Mesh(new THREE.SphereGeometry(0.0018, 8, 6), T.flame); f.scale.set(1, 1.8, 1); f.position.set(KT.x + 0.014, TY + 0.019, KT.z + 0.022); f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; hs.add(f); SX.flame = f;
        SX.candleHalo = glowHalo(0.05, 0xffc070, 0.6); SX.candleHalo.position.copy(f.position); hs.add(SX.candleHalo); }          // 桌上一支蜡烛：芬兰十二月的早上
      SX.kPool = glowPool(0.17, 0xffb35c, 0.45); SX.kPool.position.set(KT.x, HS.FY + 0.001, KT.z - 0.01); hs.add(SX.kPool);
      SX.kLampHalo = glowHalo(0.07, 0xffcf96, 0.5); SX.kLampHalo.position.set(0.17, HS.FY + 0.185, HS.zB + 0.01); hs.add(SX.kLampHalo); tmBox(0.012, 0.012, 0.01, T.lampShade, hs, 0.17, HS.FY + 0.185, HS.zB + 0.006);          // 厨房墙上的一盏灯
      // 门边挂着的外套和帽子
      SX.hookCoat = new THREE.Group(); { const c = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.016, 0.06, 12), T.coat)); c.position.y = -0.03; SX.hookCoat.add(c); const b = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.008, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.beanie)); b.position.set(-0.004, 0.002, 0); SX.hookCoat.add(b); } SX.hookCoat.position.set(HS.x1 - 0.016, HS.FY + 0.175, -0.11); SX.hookCoat.scale.setScalar(TK); hs.add(SX.hookCoat);
      // 屋外：雪路通到学校、路边的钟
      SX.pathG = joint(place); SX.schoolG = joint(place);
      SX.path = (() => { const pts = [[0.21, -0.058], [0.25, -0.06], [0.285, -0.085], [SCH.door + 0.004, -0.127], [SCH.door, -0.148]].map(([x, z]) => tmV(x, TM.GY + 0.0008, z)), c = new THREE.CatmullRomCurve3(pts); SX.pathC = c; const pos = [], idx = [], N = 40, w = 0.022; for (let i = 0; i <= N; i++) { const p = c.getPointAt(i / N), tg = c.getTangentAt(i / N), nx = -tg.z, nz = tg.x, ww = w * (0.9 + 0.1 * Math.sin(i * 1.7)); pos.push(p.x + nx * ww, p.y, p.z + nz * ww, p.x - nx * ww, p.y, p.z - nz * ww); } for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, T.track); m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; return m; })(); SX.pathG.add(SX.path);          // 踩出来的一条雪路
      // 学校和校门旁的灯、树共用一小片积雪，接上来路的雪沿。
      const schoolSnow = pageBase({ rx: 0.16, rz: 0.148, wob: 0.055, rise: 0.16, mat: T.snow, wash: null, h: () => TM.GY - 0.001 });
      schoolSnow.position.set(0.33, 0, -0.24); SX.schoolG.add(schoolSnow);
      SX.school = tmSchool(); SX.schoolG.add(SX.school);
      SX.sclock = tmStreetClock(); SX.schoolG.add(SX.sclock);
      SX.schoolG.add(tmStreetLamp(0.415, -0.165, 0.12)); SX.schoolG.add(tmSpruce(0.43, -0.16, 0.9));
      for (const [x, z, s] of [[0.25, 0.0, 1], [0.33, -0.05, 0.8], [0.245, -0.14, 0.7]]) { const m = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.018 * s, 14, 8), T.snow)); m.scale.set(1.4, 0.45, 1); m.position.set(x, TM.GY, z); m.userData.noOutline = true; SX.pathG.add(m); }          // 路边堆的雪
      // 人：Timo（金发、深蓝毛衣）、爸爸、妈妈
      SX.timo = tmPerson(TM.H, { top: 0x2f4a6c, legs: 0x4a4e58, hair: 0xd9b46a, fringe: true, beanie: true, gear: true, collar: 0xe9e6de });
      SX.dad = tmPerson(TM.H * 1.18, { top: 0x7d8a96, legs: 0x3a3c44, hair: 0x8a6a48, beard: true });
      SX.mum = tmPerson(TM.H * 1.12, { woman: true, top: 0xb7a992, legs: 0x4a4650, hair: 0xc9a46a, bun: true });
      SX.paperG = new THREE.Group(); for (const s of [-1, 1]) { const pg = tmSolid(new THREE.Mesh(new THREE.PlaneGeometry(0.024, 0.032), T.paper), false); pg.position.set(s * 0.0115, 0, s * -0.003); pg.rotation.y = s * -0.28; SX.paperG.add(pg); } TH.add(SX.paperG);          // 爸爸手里摊开的报纸（两版，中间折一下）          // 爸爸手里的报纸
      // 同学（17 个，加上 Timo 一共 18 个）、老师
      const HAIR = [0x3a2a1e, 0xa8784a, 0x5a3c26, 0x2a1d16, 0x8a5a3a, 0xb59a7a, 0x4a3628], TOPS = [0x6d7f8e, 0x8a7a66, 0x55707a, 0x7c6f86, 0x5f6b58, 0x9a8c74, 0x4f5f78, 0x7a8790, 0x6a5c52];
      SX.kids = []; for (let i = 0; i < 17; i++) { const w = i % 2 === 1, o = { woman: w, top: TOPS[i % TOPS.length], legs: [0x3e4250, 0x4a4e58, 0x5a5048][i % 3], hair: HAIR[(i * 3) % HAIR.length], gear: true, fringe: !w && i % 3 === 0, bun: w && i % 4 === 1, collar: i % 4 === 2 ? 0xe9e6de : null }; SX.kids.push(tmPerson(TM.H * (w ? 0.97 : 1) * (1 + ((i * 37) % 5) * 0.012), o)); }
      SX.teacher = tmPerson(TM.H * 1.12, { woman: true, top: 0x8f7d6a, legs: 0x3e3a44, hair: 0x6a4a32, bun: true });
      // 家里的钟（厨房后墙）、书包、晚饭的盘子
      SX.clkK = tmClock(0.026); SX.clkK.g.position.set(-0.025, HS.FY + 0.18, HS.zB + 0.005); hs.add(SX.clkK.g);
      SX.bag = new THREE.Group(); { const bm = tmFg(M(0x4f6f8f, 0.8)); tmBox(0.034, 0.04, 0.016, bm, SX.bag, 0, 0.02, 0); SX.bagFlap = joint(SX.bag, 0, 0.04, -0.008); tmBox(0.035, 0.003, 0.018, bm, SX.bagFlap, 0, 0.0015, 0.009); SX.bagM = bm; } SX.bag.position.set(-0.112, HS.FY, 0.002); hs.add(SX.bag);          // Timo 的书包，放在床头柜边上
      SX.plates = [[SEAT.timo[0], KT.z - 0.02], [KT.x - 0.04, KT.z + 0.006], [KT.x + 0.042, KT.z + 0.006]].map(([x, z]) => { const p = new THREE.Group(); const d = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.009, 0.002, 18), T.bowl)); p.add(d); const f = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.foodA)); f.scale.y = 0.5; f.position.y = 0.001; p.add(f); const v = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.004, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), T.foodB)); v.position.set(0.005, 0.001, 0.003); p.add(v); p.position.set(x, HS.FY + KT.h + 0.004, z); p.visible = false; hs.add(p); return p; });          // 晚饭
      tmSlice(SX.house); tmSlice(SX.pathG, 2); tmSlice(SX.schoolG, 2);
      SX.clsG = tmClassroom(); SX.cookG = tmCookRoom(); SX.canG = tmCanteen(); SX.rinkG = tmRink(); for (const g of [SX.clsG, SX.cookG, SX.canG, SX.rinkG]) { place.add(g); tmGrowG(g, 0); }
      // 手里的东西：书（三本，打开的）、球杆、冰球
      const book = (c) => { const g = new THREE.Group(), cm = tmFg(M(c, 0.8)), pm = tmFg(M(0xf4f1e8, 0.9)); for (const s of [-1, 1]) { const h = new THREE.Group(); h.rotation.y = s * 0.35; tmBox(0.018, 0.026, 0.002, cm, h, s * 0.009, 0, 0); tmBox(0.016, 0.024, 0.002, pm, h, s * 0.009, 0, 0.0015); g.add(h); } g.visible = false; TH.add(g); return g; };
      SX.books = [book(0x5d7a96), book(0x8a5a4a), book(0x6a7f5a)];
      const stick = () => { const g = new THREE.Group(), sm = tmFg(M(0x3a3430, 0.6)), bm = tmFg(M(0x1e1e22, 0.6)); tmBox(0.0028, 0.1, 0.0028, sm, g, 0, -0.05, 0); tmBox(0.0028, 0.006, 0.02, bm, g, 0, -0.1, 0.008); g.visible = false; TH.add(g); return g; };
      SX.stick = stick(); SX.sticks = [stick(), stick(), stick()];
      SX.puck = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.0028, 14), tmFg(M(0x151518, 0.5)))); SX.puck.visible = false; TH.add(SX.puck);
      SX.bagHand = new THREE.Group(); TH.add(SX.bagHand);
      // 太阳：低低地贴着南边
      SX.sun = new THREE.Mesh(new THREE.SphereGeometry(0.022, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffd98a, emissive: 0xffc45a, emissiveIntensity: 1.3, roughness: 1 })); SX.sun.raycast = () => {}; SX.sun.userData.noFrame = true; SX.sun.userData.noOutline = true; place.add(SX.sun);
      SX.sunHalo = glowHalo(0.16, 0xffdd99, 0.5); place.add(SX.sunHalo); SX.sun.visible = SX.sunHalo.visible = false;
      SX.all = [SX.timo, SX.dad, SX.mum, ...SX.kids, SX.teacher];
      ACT.bal.mats.push(...SX.timo.mats, T.coat, T.beanie); ACT.folk.mats.push(...SX.dad.mats, ...SX.mum.mats, ...SX.kids.flatMap((F) => F.mats)); ACT.chopin.mats.push(SX.calM, ...SX.alarmMats, ...SX.c2Mats, ...SX.clkC.mats, ...SX.clkN.mats, ...SX.clkK.mats);
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const tmResetPeople = () => { for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.fade = 1; } };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); tmResetPeople(); SP.off.set(0.35, 1.75, 0.8); SX.vz = null; };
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
    const tmFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = tmFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const tmPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };
    // ── 第 1 段的时间点（秒，跟朗读对齐）
    const T1 = { cal: 8.3, ring: 10.99, sit: 11.02, swing: 11.32, stand: 11.6, atChair: 12.62, news: 12.75, or: 13.28, music: 13.85, eat0: 12.85, eat1: 14.35, down: 14.45, up0: 14.85, up1: 15.15, coat0: 15.7, coat1: 16.0, out: 16.3, school: 15.95, arrive: 18.45 };          // 收音机换成音乐比 music 这个词晚半拍：点 news 时停住的那一刻还在播新闻
    const TIMO_PATH = [[T1.up1, SEAT.timo[0], SEAT.timo[1]], [T1.up1 + 0.2, SEAT.timo[0] + 0.03, SEAT.timo[1] - 0.012], [T1.coat0, 0.166, -0.066], [T1.coat1, 0.166, -0.066], [T1.out, 0.214, -0.058]];
    // ── Timo 在床上：up 坐起来多少、sw 腿放到床边多少、st 站起来多少（都是 0…1；倒过来就是上床躺下）
    const tmBedK = (F, up, sw, st, dt, pose = {}) => {
      const hipX = BD.x1 - 0.058 * TK, zMid = (BD.z0 + BD.z1) / 2, zEdge = BD.z1 + 0.006;
      F.root.visible = true; poseSet(F, pose); F.baseY = HS.FY; poseTick(F, SX.t, dt);
      F.root.rotation.y = tmLerp(-Math.PI / 2, 0, sw);
      for (const i of [0, 1]) { F.thigh[i].rotation.set(-Math.PI / 2 * (1 - st), 0, 0); F.shin[i].rotation.set(Math.PI / 2 * sw * (1 - st), 0, 0); }
      F.spine.rotation.x = -1.42 * (1 - up) + 0.12 * sw * (1 - st);
      F.neck.rotation.x = 0.35 * (1 - up);
      const hy = BD.mY + 0.03 * F.H - 0.5 * F.H, z = tmLerp(zMid, zEdge, sw), x = tmLerp(hipX, hipX + 0.01, sw);
      F.root.position.set(x, tmLerp(hy, HS.FY, st), tmLerp(z, zEdge + 0.012, st));
    };
    const tmSleepEyes = (F, on) => { if (on) { F.faceM.map = faceTex('blink'); F.blinkNow = true; } else if (F.blinkNow && F.sleep) { F.blinkNow = false; F.faceM.map = faceTex(F.face); } F.sleep = on; };          // 睡着时闭着眼
    // ── 每段开头：哪几处在台上（0 收着 … 1 立好）
    const tmScenes = (v) => {
      const yard = v.yard ?? 0;
      const road = v.road ?? 1, schoolSnow = v.schoolSnow ?? 1;
      SX.base.setFootprint(yard, v.morning ?? 0, road);
      // 从门槛向外展开脚下的路，校门的积雪从来路末端向楼后展开。
      const track = tmLerp(0.43, 1, road);
      SX.pathG.position.set(0.21*(1-track), 0, -0.058*(1-track));
      SX.pathG.scale.set(track, 1, track);
      SX.schoolG.position.set(0.27*(1-schoolSnow), 0, -0.095*(1-schoolSnow));
      SX.schoolG.scale.setScalar(Math.max(0.001,schoolSnow));
      SX.porchLamp.visible = yard > 0.001;
      SX.porchLamp.scale.setScalar(Math.max(0.001, yard));
      SX.doorPath.visible = yard > 0.001;
      SX.doorPath.scale.x = Math.max(0.001, yard);
      tmGrowG(SX.house, v.home ?? 0); tmGrowG(SX.pathG, v.path ?? v.home ?? 0); tmGrowG(SX.schoolG, v.school ?? 0);
      tmGrowG(SX.clsG, v.cls ?? 0); tmGrowG(SX.cookG, v.cook ?? 0); tmGrowG(SX.canG, v.can ?? 0); tmGrowG(SX.rinkG, v.rink ?? 0);
    };
    const tmHideAll = () => { for (const F of SX.all) F.root.visible = false; SX.paperG.visible = false; for (const p of SX.plates) p.visible = false; for (const o of [SX.stick, SX.puck, ...SX.sticks, ...SX.books, SX.bagHand]) o.visible = false; };
    const tmOutfit = (F, o = {}) => {          // 穿什么：毛衣 / 外套和毛线帽 / 围裙 / 冰球服和头盔
      const top = o.coat ? 0x355a58 : o.jersey ? 0x3d6ea8 : F.top0; if (F.topM.userData.base.getHex() !== top) { F.topM.userData.base.setHex(top); F.topM.color.setHex(top); }
      if (F.beanie) F.beanie.visible = !!o.coat; if (F.apron) F.apron.visible = !!o.apron; if (F.helmet) F.helmet.visible = !!o.jersey;
    };
    const tmSit = (F, x, z, yaw, dt, pose = {}, sit = 1) => { F.root.visible = true; F.root.position.set(x, 0, z); F.baseY = HS.FY; F.root.rotation.y = yaw; poseSet(F, { sit: 1, ...pose }); poseTick(F, SX.t, dt); tmSitFix(F, sit); };
    const tmStandAt = (F, x, z, yaw, dt, pose = {}, gy = HS.FY) => { F.root.visible = true; F.root.position.set(x, 0, z); F.baseY = gy; tmYaw(F, yaw, dt); poseSet(F, pose); poseTick(F, SX.t, dt); };
    const tmWalk = (F, keys, T, dt, idleYaw, pose = {}, gy = null) => { const tr = tmTrack(keys, T); F.root.visible = true; F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = gy ?? tmGY(tr.x, tr.z); tmYaw(F, tr.mv ? tr.yaw : idleYaw, dt); poseSet(F, tr.mv ? { walk: 1 } : pose); poseTick(F, SX.t, dt); return tr; };
    const tmHold = (F, obj, dz = 0.2, dy = 0.24) => { F.root.updateMatrixWorld(true); obj.visible = true; obj.position.copy(toTH(F.spine, 0, dy * F.H, dz * F.H)); obj.rotation.set(-0.6, F.root.rotation.y, 0, 'YXZ'); };          // 双手捧在胸前的东西（书）
    const tmSun = (x, y, k) => { SX.sun.visible = SX.sunHalo.visible = k > 0.01; SX.sun.position.set(x, y, -0.46); SX.sunHalo.position.copy(SX.sun.position); SX.sun.scale.setScalar(Math.max(0.001, k)); SX.sunHalo.material.opacity = 0.55 * k; };          // 十二月赫尔辛基的太阳：一整天贴着南边低低地走
    const tmHomeClocks = (h, m, glow = 0) => { tmClkSet(SX.clkK, h, m); tmSetClock(SX.alarmMin, SX.alarmHr, h, m); tmClkGlow(SX.clkK, glow); };
    // ── 第 1 段的戏：全部按朗读时间算（停、拨、点词都对得上）
    const tmP1 = (T, dt) => {
      SX.radio.position.set(KT.x - 0.058, HS.FY + KT.h + 0.002, KT.z - 0.008);
      const schoolSnow = tmRk(T, T1.school - 0.55, T1.school + 0.2);
      const road = tmRk(T, T1.school - 0.65, T1.school + 0.42);
      tmScenes({ home: 1, morning: 1, road, schoolSnow, school: schoolSnow > 0 ? 1 : 0 }); tmSun(0, 0, 0); tmHideAll(); tmOutfit(SX.timo, {});
      SX.bag.position.set(-0.112, HS.FY, 0.002);
      // 日历：Every Tuesday 星期二那一列从上到下一格格亮起来
      { const n = Math.min(5, Math.max(0, Math.floor((T - T1.cal) / 0.16) + 1)); if (n !== CAL.n) { CAL.n = n; tmCalDraw(n); } }
      // 闹钟：get up at 7:40——分针从 7:30 扫到 7:40，到点的那一下响、轻轻一亮；厨房的钟跟着走（出门时 8:44）
      { const k = tmRk(T, 9.9, T1.ring), m = 30 + 10 * k + 64 * tmRk(T, 12.0, 16.2); tmHomeClocks(7, m); tmClkWedge(SX.clkK, 0, 0); const ring = T > T1.ring && T < T1.ring + 0.85; SX.alarm.rotation.z = ring ? Math.sin(SX.t * 70) * 0.06 : 0; SX.alarm.position.x = NT.x - 0.005 + (ring ? Math.sin(SX.t * 55) * 0.0008 : 0); SX.alarmHM.emissive.setHex(0xff4030); SX.alarmHM.emissiveIntensity = 1.2 * tmWin(T, T1.ring - 0.05, T1.ring + 0.05, T1.ring + 0.9, T1.ring + 1.3); }
      // 床头灯：醒来时亮
      tmBedLamp(tmRk(T, T1.ring + 0.1, T1.ring + 0.5));
      // 被子：坐起来时往床尾掀开
      tmDuvet(tmRk(T, T1.sit, T1.swing + 0.3));
      // 收音机：listen to the news（新闻）or（按一下键）music（音乐，飘出几个音符）
      { const st = ['news', 'music'].includes(SX.vz) ? SX.vz : T >= T1.music ? 'music' : T >= T1.news ? 'news' : ''; tmRadDraw(st); SX.radScr.emissiveIntensity = st ? 0.9 : 0.15; SX.radBtn.position.y = 0.028 - (tmWin(T, T1.news - 0.12, T1.news - 0.06, T1.news, T1.news + 0.05) + tmWin(T, T1.music - 0.12, T1.music - 0.06, T1.music, T1.music + 0.05)) * 0.0015;
        SX.notes.forEach((n, i) => { const u = ((T - T1.music) * 0.55 + i / 3) % 1, on = st === 'music' && T < 16.2; n.visible = on && u > 0.02; if (n.visible) { n.position.set(0.012 + Math.sin(u * 5 + i) * 0.004, 0.03 + u * 0.035, 0.005); n.scale.setScalar(Math.max(0.001, Math.sin(u * Math.PI)) * 1.1); n.rotation.z = Math.sin(u * 4 + i) * 0.3; } }); }
      // 早饭：粥一勺勺少下去；After breakfast：勺子放下，碗是空的
      { const k = tmRk(T, T1.eat0, T1.eat1); SX.porr.scale.set(1 - 0.25 * k, 1, 1 - 0.25 * k); SX.porr.position.y = 0.0068 - 0.0052 * k; SX.porr.visible = k < 0.98; SX.bowl.visible = true; }
      { const k = tmRk(T, T1.school, T1.school + 0.7), k2 = tmRk(T, T1.school + 0.35, T1.school + 0.95); SX.school.visible = k > 0.005; SX.school.scale.set(1, Math.max(0.001, k), 1); SX.sclock.visible = k2 > 0.005; SX.sclock.scale.set(1, Math.max(0.001, k2), 1); }          // 学校：说到 school 时从书页上立起来；路边的钟跟着立起来
      // 门：Timo 走到门口时打开
      SX.door.rotation.y = 1.35 * tmWin(T, T1.out - 0.45, T1.out - 0.2, T1.out + 0.35, T1.out + 0.75);
      // 路边的钟：a 10-minute walk——分针扫过 10 分钟，扫过的地方留下一块扇面
      { const k = tmRk(T, 16.6, T1.arrive), m = 45 + 10 * k; tmSetClock(SX.c2Min, SX.c2Hr, 8, m); tmSetWedge(45, m); }
      // 外套和帽子：路过门边时穿上
      { const k = tmRk(T, T1.coat0, T1.coat1); SX.hookCoat.visible = k < 0.5; SX.hookCoat.scale.setScalar(Math.max(0.001, (1 - k * 2) * TK)); tmOutfit(SX.timo, { coat: k > 0.5 }); SX.timo.beanie.scale.setScalar(Math.max(0.001, tmRk(T, T1.coat0 + 0.15, T1.coat1))); }
      // 爸爸：坐在桌子右头看报纸；妈妈：坐左头，手扶着咖啡杯
      tmDad(T, dt, { paper: true, look: tmWin(T, 4.6, 5.0, 6.4, 6.9) }); tmMum(T, dt, { cup: true, look: tmWin(T, 4.6, 5.0, 6.4, 6.9), lookTimo: tmWin(T, 12.0, 12.4, 14.4, 14.8) });
      // Timo
      const F = SX.timo; F.root.visible = true;
      if (T < T1.stand + 0.3) { tmBedK(F, tmRk(T, T1.sit, T1.sit + 0.32), tmRk(T, T1.swing, T1.swing + 0.3), tmRk(T, T1.stand, T1.stand + 0.25), dt, { cheer: 0.6 * tmWin(T, T1.sit + 0.12, T1.sit + 0.26, T1.swing, T1.swing + 0.12) }); tmFace(F, T < T1.ring ? 'neutral' : T < T1.sit + 0.5 ? 'surprise' : 'smile'); tmSleepEyes(F, T < T1.ring); }
      else if (T < T1.atChair) {          // 下床，走进厨房，坐到桌后
        tmSleepEyes(F, false); const tr = tmTrack([[T1.stand + 0.25, BD.x1 - 0.05 * TK, BD.z1 + 0.02 * TK], [T1.atChair - 0.15, SEAT.timo[0] - 0.01, SEAT.timo[1] + 0.002], [T1.atChair - 0.02, SEAT.timo[0], SEAT.timo[1]]], T);
        F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = HS.FY; tmYaw(F, tr.mv && T < T1.atChair - 0.15 ? tr.yaw : 0, dt); poseSet(F, tr.mv ? { walk: 0.55, run: 0.45 } : {}); F.lookTo = 0; poseTick(F, SX.t, dt); tmFace(F, 'smile');
      } else if (T < T1.up1) {          // 坐在桌后：听收音机、吃早饭；After breakfast 放下勺子
        tmSleepEyes(F, false); const sit = 1 - tmRk(T, T1.up0, T1.up1); F.root.position.set(SEAT.timo[0], 0, SEAT.timo[1]); F.baseY = HS.FY; tmYaw(F, 0, dt); poseSet(F, { sit: 1 }); F.lookTo = T > T1.news - 0.25 && T < T1.music + 0.3 ? -0.45 : 0; poseTick(F, SX.t, dt); tmSitFix(F, sit);
        const radioBtn = toTH(SX.radio, -0.012, 0.03, 0), bw = SX.bowl.position;
        tmArmTo(F, 0, radioBtn, Math.max(tmWin(T, T1.news - 0.3, T1.news - 0.1, T1.news + 0.05, T1.news + 0.25), tmWin(T, T1.or, T1.or + 0.3, T1.music + 0.05, T1.music + 0.25)));          // 伸手按收音机的键（or：手伸过去，换成音乐）
        const eat = T > T1.news + 0.3 && T < T1.down && !(T > T1.or - 0.1 && T < T1.music + 0.25) ? Math.max(0, Math.sin((T - T1.music) * 6)) : 0;
        tmArmTo(F, 1, tmV(bw.x + 0.006, bw.y + 0.012 + eat * 0.05, bw.z + eat * 0.022), tmWin(T, T1.atChair, T1.atChair + 0.2, T1.down + 0.1, T1.down + 0.3));          // 一只手拿着勺子，一勺勺往嘴边送
        tmFace(F, T > T1.music && T < T1.down ? 'joy' : 'smile');
      } else {          // 起身，绕过桌子，路过门边穿外套，出门沿雪路走到学校
        tmSleepEyes(F, false); const out = SX.pathC, tIn = T1.out, L = T1.arrive - tIn; let tr;
        if (T < tIn) { tr = tmTrack(TIMO_PATH, T); if (T > T1.coat0 && T < T1.coat1) tr.yaw = Math.PI / 2 + 0.6; } else { const u = 1 - Math.pow(1 - tmC((T - tIn) / L), 1.5), p = out.getPointAt(u), q = out.getPointAt(Math.min(1, u + 0.02)); tr = { x: p.x, z: p.z, mv: u < 1, yaw: u < 1 ? Math.atan2(q.x - p.x, q.z - p.z) : Math.PI }; }
        F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = tmGY(tr.x, tr.z); tmYaw(F, tr.mv ? tr.yaw : tr.yaw ?? Math.PI, dt); poseSet(F, tr.mv ? { walk: 1 } : {}); F.lookTo = 0; poseTick(F, SX.t, dt); tmFace(F, 'smile');
        if (T > T1.coat0 - 0.1 && T < T1.coat1 + 0.05) tmArmTo(F, 1, SX.hookCoat.position.clone(), tmWin(T, T1.coat0 - 0.1, T1.coat0 + 0.05, T1.coat1 - 0.1, T1.coat1 + 0.05));          // 伸手取下外套
      }
      // 勺子：在碗里，吃的时候在手里
      tmSpoon(F, T > T1.atChair + 0.2 && T < T1.down + 0.1);
    };
    const tmSpoon = (F, inHand) => { SX.spoon.visible = true; if (inHand) { const h = tmHand(F, 1, 0.01); SX.spoon.position.copy(h); SX.spoon.rotation.set(0.6, F.root.rotation.y, 0, 'YXZ'); } else { const b = SX.bowl.position; SX.spoon.position.set(b.x + 0.014, b.y + 0.002, b.z + 0.004); SX.spoon.rotation.set(0, 0.5, 0); } };
    const tmBedLamp = (k) => { SX.mat.lampShade.emissiveIntensity = 0.9 * k; SX.lampHalo.material.opacity = 0.6 * k; SX.lampPool.material.opacity = 0.35 * k; SX.lampHalo.visible = SX.lampPool.visible = k > 0.01; };
    const tmDuvet = (k) => { SX.duvetM.scale.x = tmLerp(0.112 * TK, 0.045 * TK, k); SX.duvetM.scale.y = tmLerp(1, 0.55, k); };          // k：0 盖着 … 1 掀到床尾
    const tmDad = (T, dt, o = {}) => {
      const D = SX.dad; D.root.visible = true; D.root.position.set(SEAT.dad[0], 0, SEAT.dad[1]); D.baseY = HS.FY; D.root.rotation.y = -Math.PI / 2; poseSet(D, { sit: 1, hold: o.paper || o.book ? 1 : 0 }); D.lookTo = (o.look || 0) * 0.9 + (o.lookTimo || 0) * -0.3; poseTick(D, SX.t, dt); tmSitFix(D, 1); tmFace(D, (o.look || 0) > 0.5 || o.book ? 'smile' : 'focus');
      if (o.paper) { D.root.updateMatrixWorld(true); const lk = o.look || 0; SX.paperG.position.copy(toTH(D.spine, 0, 0.25 * D.H, 0.19 * D.H)); SX.paperG.rotation.set(-0.25 + 0.15 * lk, D.root.rotation.y, 0, 'YXZ'); SX.paperG.position.y -= 0.03 * D.H * lk; SX.paperG.visible = true; }
      if (o.eat) tmArmTo(D, 0, tmV(SEAT.dad[0] - 0.04, HS.FY + KT.h + 0.012 + Math.max(0, Math.sin(SX.t * 2.3)) * 0.04, SEAT.dad[1] + 0.004), 0.85);
    };
    const tmMum = (T, dt, o = {}) => {
      const Mm = SX.mum; Mm.root.visible = true; Mm.root.position.set(SEAT.mum[0], 0, SEAT.mum[1]); Mm.baseY = HS.FY; Mm.root.rotation.y = Math.PI / 2; poseSet(Mm, { sit: 1, hold: o.book ? 1 : 0 }); Mm.lookTo = -0.9 * (o.look || 0) + 0.35 * (o.lookTimo || 0); poseTick(Mm, SX.t, dt); tmSitFix(Mm, 1);
      if (o.cup) tmArmTo(Mm, 1, tmV(KT.x - 0.045, HS.FY + KT.h + 0.012, KT.z + 0.012), 0.8);
      if (o.eat) tmArmTo(Mm, 1, tmV(SEAT.mum[0] + 0.04, HS.FY + KT.h + 0.012 + Math.max(0, Math.sin(SX.t * 2.1 + 1)) * 0.04, SEAT.mum[1]), 0.85);
      if (o.clear) tmArmTo(Mm, 0, tmV(KT.x - 0.01, HS.FY + KT.h + 0.01, KT.z), o.clear);
      tmFace(Mm, 'smile');
    };
    // ── 第 2 段：上午的课（9:00 上课、18 个学生、每节 45 分钟、课间、芬兰语课；两节家政课在烹饪教室）
    const T2 = { cls0: 0.3, cls1: 1.3, nine: 1.99, cnt: 2.98, l0: 5.25, l1: 7.35, bell1: 7.9, up0: 8.0, up1: 8.25, out1: 8.55, back0: 9.68, back1: 9.90, sit1: 10.12, fin0: 9.85, fin1: 11.0, hand0: 11.05, cook0: 12.45, cook1: 13.3 };
    const tmKidAt = (i) => (i < CLS.timo ? SX.kids[i] : i === CLS.timo ? SX.timo : SX.kids[i - 1]);          // 18 个座位：第 4 号是 Timo（中间那张桌子的后排正中，朝着我们）
    const tmP2 = (T, dt) => {
      if (CAL.n !== 0) { CAL.n = 0; tmCalDraw(0); }
      const clsK = Math.min(tmRk(T, T2.cls0, T2.cls1), 1 - tmRk(T, T2.cook0, T2.cook0 + 0.85)), cookK = tmRk(T, T2.cook0 + 0.3, T2.cook1 + 0.3);          // 换景放慢：教室一片片沉下，烹饪教室接着铺开
      const home = 1 - tmRk(T, 0, 0.75);
      tmScenes({ home, morning: home, school: 1 - tmRk(T, 0.05, 0.8), cls: clsK, cook: cookK }); tmHideAll();
      tmSun(-0.2, tmLerp(0.12, 0.3, tmRk(T, T2.l0, T2.l1 + 0.5)), tmRk(T, T2.l0, T2.l0 + 0.8));          // 第一节课上，九点二十的太阳从南边低低地升起来
      // 教室的钟：9:00 上课（指针到点、亮一下、铃响）；每节 45 分钟（扫出 45 分钟的扇面）；课间；下一节
      { const m = T < T2.l0 ? 52 + 8 * tmRk(T, 0.6, T2.nine) : T < T2.bell1 ? 60 + 45 * tmRk(T, T2.l0, T2.l1) : 105 + 15 * tmRk(T, 8.64, T2.sit1) + 20 * tmRk(T, T2.fin0, T2.cook0); tmClkSet(SX.clkC, 8, m); tmClkWedge(SX.clkC, 0, T >= T2.l0 && T < T2.sit1 ? 45 * tmRk(T, T2.l0, T2.l1) : 0); tmClkGlow(SX.clkC, tmWin(T, T2.nine - 0.05, T2.nine + 0.05, T2.nine + 0.7, T2.nine + 1.1)); }
      // 黑板：芬兰语课，老师一笔一笔写
      { const n = Math.round(20 * tmRk(T, T2.fin0, T2.fin1)); if (n !== BB.n) { BB.n = n; tmBoardDraw(n); } }
      const inCls = T < T2.cook0 + 0.8, fadeC = Math.min(clsK, 1 - tmRk(T,T2.cook0,T2.cook0+0.35));
      if (inCls) {
        CLS_SEATS.forEach((s, i) => {
          const F = tmKidAt(i); F.fade = fadeC; tmOutfit(F, {}); F.lookTo = 0;
          const up = tmWin(T, T2.up0, T2.up1, T2.back1, T2.sit1), out = tmWin(T, T2.up1, T2.out1, T2.back0, T2.back1) * (0.045 + (i % 3) * 0.006), turn = s.sd > 0 ? tmWin(T, T2.up1, T2.out1, T2.back0, T2.back1) : 0;          // 课间：起身、往外走一步伸个懒腰，前排的转过身来；铃响回座
          const cnt = tmWin(T, T2.cnt + i * 0.075, T2.cnt + i * 0.075 + 0.12, T2.cnt + i * 0.075 + 0.35, T2.cnt + i * 0.075 + 0.5);          // There are 18 students：一个接一个举手，数得出来
          const yaw = s.yaw + Math.PI * turn, z = s.z + s.sd * out, stretch = tmWin(T, T2.out1 - 0.1, T2.out1 + 0.1, T2.back0 - 0.15, T2.back0);
          if (up > 0.02) { tmStandAt(F, s.x, z, yaw, dt, i % 3 === 0 ? { cheer: stretch } : { talk: 0.8 * stretch }, HS.FY); tmSitBlend(F, 1 - up); if (i % 3) F.lookTo = (i % 2 ? 0.5 : -0.5) * stretch; }
          else tmSit(F, s.x, s.z, s.yaw, dt, { raise: cnt + (F === SX.timo ? tmWin(T, T2.hand0, T2.hand0 + 0.15, T2.cook0 - 0.2, T2.cook0) : 0) });
          F.root.visible = fadeC > 0.01; tmFace(F, T > T2.out1 && T < T2.back0 ? 'joy' : F === SX.timo && T > T2.hand0 ? 'joy' : 'smile');
          if (s.sd > 0 && up < 0.02) F.lookTo = 0;
        });
        const Te = SX.teacher; Te.fade = fadeC; const writing = tmWin(T, T2.fin0 - 0.2, T2.fin0, T2.fin1, T2.fin1 + 0.25);
        tmStandAt(Te, 0.12, RM.zB + 0.05, Math.PI * writing * 0.8, dt, { talk: T < T2.fin0 ? 0.6 : 0 }); Te.root.visible = fadeC > 0.01; tmFace(Te, 'smile');
        if (writing > 0.05) tmArmTo(Te, 1, tmV(-0.0 + 0.1 * tmRk(T, T2.fin0, T2.fin1), HS.FY + 0.16 - 0.04 * tmRk(T, T2.fin0 + 0.6, T2.fin1), RM.zB + 0.008), writing);          // 老师转身在黑板上写
      }
      // 上一段的人物留到转场开始。先从校门和餐桌退下，再让同一个 Timo 在课桌前出现。
      if (T < T2.cls0) {
        const remaining = 1 - tmRk(T,0,T2.cls0);
        tmDad(T,dt,{paper:true}); tmMum(T,dt,{cup:true});
        SX.dad.fade = SX.mum.fade = remaining;
        tmOutfit(SX.timo,{coat:true});
        const end = SX.pathC.getPoint(1);
        tmStandAt(SX.timo,end.x,end.z,Math.PI,dt,{},TM.GY); SX.timo.fade = remaining;
      }
      if (T > T2.cook0 + 0.35) tmCookKids(T, dt, cookK, 0);
    };
    const tmSitBlend = (F, sit) => { if (sit <= 0.001) return; for (const i of [0, 1]) { F.thigh[i].rotation.x = tmLerp(F.thigh[i].rotation.x, -1.5, sit); F.shin[i].rotation.x = tmLerp(F.shin[i].rotation.x, 0.15 + 1.45, sit); } F.root.position.y = F.baseY - poseLegDrop(F); };
    // 烹饪教室：五个同学和 Timo 站在两张操作台后面，系着围裙；Timo 擀面，别人搅面糊
    const COOK = [[-0.23, -0.049], [-0.17, -0.049], [-0.11, -0.049], [0.06, -0.049], [0.18, -0.049]];
    const tmCookKids = (T, dt, k, done) => {
      COOK.forEach(([x, z], i) => { const F = SX.kids[i]; F.fade = k; tmOutfit(F, { apron: true }); tmStandAt(F, x, z, 0, dt, {}); const ph = SX.t * 5 + i; tmArmTo(F, 1, tmV(x + 0.012 + Math.cos(ph) * 0.006, HS.FY + 0.084, 0.012 + Math.sin(ph) * 0.006), 0.85); tmFace(F, 'smile'); F.root.visible = k > 0.01; });
      const F = SX.timo; F.fade = k; tmOutfit(F, { apron: true }); tmStandAt(F, 0.12, -0.047, 0, dt, { lean: 1-done, crouch: 0.5*(1-done), bow: 0.4 }); F.root.visible = k > 0.01;
      const roll = Math.sin(SX.t * 4) * 0.012; for (const i of [0, 1]) tmArmTo(F, i, tmV(0.12 + (i ? 0.012 : -0.012), HS.FY + 0.079, -0.015 + roll), 0.9 * (1 - (done ?? 0)));
      tmFace(F, 'focus');
      const Te = SX.teacher; Te.fade = k; tmStandAt(Te, -0.03, RM.zB + 0.07, 0.2, dt, { talk: 0.4 }); Te.root.visible = k > 0.01; tmFace(Te, 'smile');
    };
    // ── 第 3 段：After that 面包烤好；12:00 食堂吃午饭；12:30—2:15 下午的课一带而过；冰球俱乐部；四点左右到家，天已经黑透
    const T3 = { bake0: 0.1, bake1: 0.6, cook0: 1.75, can0: 1.7, can1: 2.4, in0: 1.95, in1: 2.3, twelve: 2.37, up0: 4.55, up1: 4.8, half: 4.99, gone: 7.25, late: 6.74, canOut: 7.2, rink0: 7.45, rink1: 8.35, skate0: 7.85, shot: 9.05, goal: 9.2, rinkOut: 9.62, home0: 9.95, home1: 10.85, walk0: 10.3, door: 11.35, hook0: 11.75, hook1: 12.1, win: 12.7, four: 11.58 };
    const CAN = [[-0.21, -0.042, 0], [-0.13, -0.042, 0], [0.03, -0.042, 0], [-0.17, 0.082, Math.PI], [-0.09, 0.082, Math.PI], [-0.01, 0.082, Math.PI]];
    const tmP3 = (T, dt) => {
      if (CAL.n !== 0) { CAL.n = 0; tmCalDraw(0); }
      const cookK = 1 - tmRk(T, T3.cook0, T3.cook0 + 0.55), canK = Math.min(tmRk(T, T3.can0, T3.can1), 1 - tmRk(T, T3.canOut, T3.canOut + 0.85)), rinkK = Math.min(tmRk(T, T3.rink0, T3.rink1), 1 - tmRk(T, T3.rinkOut, T3.rinkOut + 0.75)), homeK = tmRk(T, T3.home0, T3.home1);
      tmScenes({ cook: cookK, can: canK, rink: rinkK, home: homeK, path: 0, yard: homeK }); tmHideAll();
      // 太阳：中午也只在低处；两点一刻斜阳；冰球场上落下去；四点天全黑
      { const k1 = tmRk(T, 2.0, 2.8), k2 = tmRk(T, 5.2, T3.late), k3 = tmRk(T, 8.0, 10.2); tmSun(tmLerp(tmLerp(-0.2, 0.0, k1), 0.3, k2), tmLerp(tmLerp(0.3, 0.33, k1), 0.25, k2) - 0.14 * k3, 1 - tmRk(T, 9.6, 10.4)); }
      // 面包：烤好了，鼓起来、变金黄（前一件事收尾）
      { const k = tmRk(T, T3.bake0, T3.bake1); SX.buns.forEach((b) => { b.scale.set(1 + 0.25 * k, 0.6 + 0.35 * k, 1 + 0.25 * k); }); SX.mat.bun.color.copy(SX.mat.bun.userData.base).lerp(tmGA.setHex(0xc98a3e), k); }
      if (cookK > 0.01) { tmCookKids(T, dt, Math.min(cookK,1-tmRk(T,T3.cook0,T3.in0)), tmRk(T,T3.bake0,T3.bake1)); for (const i of [0, 1, 2, 3, 4]) poseSet(SX.kids[i], { clap: tmWin(T, 0.55, 0.7, 0.95, 1.05) }); const F = SX.timo; poseSet(F, { cheer: tmWin(T, 0.5, 0.7, 0.95, 1.1) }); tmFace(F, 'joy'); }
      // 食堂：同学们和 Timo 坐着吃午饭；12:30 起身去上下午的课
      { const m = T < 2.6 ? 55 + 5 * tmRk(T, 1.6, T3.twelve) : T < 5.1 ? 60 + 30 * tmRk(T, 2.9, T3.half) : 90 + 105 * tmRk(T, 6.63, T3.late + 0.23); tmClkSet(SX.clkN, 11, m); tmClkGlow(SX.clkN, Math.max(tmWin(T, T3.twelve - 0.05, T3.twelve + 0.05, T3.twelve + 0.6, T3.twelve + 0.9), tmWin(T, T3.half - 0.05, T3.half + 0.05, T3.half + 0.5, T3.half + 0.8), tmWin(T, T3.late - 0.05, T3.late + 0.05, T3.late + 0.6, T3.late + 0.9))); }
      { const k = tmRk(T, 5.2, T3.late); SX.sunPatch.forEach((p, i) => { p.material.opacity = 0.5 * canK * (0.4 + 0.6 * k); p.visible = canK > 0.01; p.position.x = [-0.29, 0.07, 0.25][i] + 0.06 * k; p.position.z = -0.1 + 0.05 * k; p.scale.set(1.3 + 0.9 * k, 0.75, 1); }); }          // 窗里照进来的阳光越来越斜、越来越长
      if (T >= T3.in0 && T < T3.gone) {
        const inK = tmRk(T, T3.in0, T3.in1);
        const eaters = [...CAN.map((c, i) => [SX.kids[i], c]), [SX.timo, [-0.05, -0.042, 0]]];
        eaters.forEach(([F, [x, z, yaw]], i) => {
          tmOutfit(F, {}); const up = tmRk(T, T3.up0 + (i % 3) * 0.05, T3.up1 + (i % 3) * 0.05);
          if (T < T3.up1) { if (up > 0.02) { tmStandAt(F, x, z, yaw, dt, {}); tmSitBlend(F, 1 - up); } else { tmSit(F, x, z, yaw, dt, {}); const ph = SX.t * 2.4 + i; if (T < T3.up0 - 0.2) tmArmTo(F, 1, tmV(x + 0.008, HS.FY + KT.h + 0.012 + Math.max(0, Math.sin(ph)) * 0.045, z + (yaw ? -1 : 1) * (0.03 - Math.max(0, Math.sin(ph)) * 0.02)), 0.85); } }
          else { const t0 = T3.up1 + i * 0.06, mz = z < 0 ? -0.085 : 0.125, keys = [[t0, x, z], [t0 + 0.15, x, mz], [t0 + 0.15 + (0.4 - x) / 0.26, 0.4, mz + 0.004 * i]]; tmWalk(F, keys, T, dt, 0, {}, HS.FY); }          // 一个个起身，从右边走出去
          F.fade = Math.min(inK, 1 - tmC((F.root.position.x - 0.29) / 0.08)) * canK; F.root.visible = F.fade > 0.01; tmFace(F, T < T3.up0 ? 'joy' : 'smile');          // 走出食堂右边就淡去
        });
      }
      // 冰球场：Timo 和三个队友戴着头盔滑冰，Timo 带球、射门
      if (rinkK > 0.01) {
        const sk = (F, cx, cz, r, ph, sp) => { const a = (T - T3.skate0) * sp + ph, x = cx + Math.cos(a) * r * 1.6, z = cz + Math.sin(a) * r * 0.6; F.root.visible = true; F.root.position.set(x, 0, z); F.baseY = TM.GY + 0.003; F.root.rotation.y = Math.atan2(-Math.sin(a) * r * 1.6, Math.cos(a) * r * 0.6) * (sp > 0 ? 1 : -1) + (sp > 0 ? 0 : Math.PI); poseSet(F, { walk: 0.35, lean: 0.6 }); poseTick(F, SX.t, dt); };
        [6, 7, 8].forEach((ki, j) => { const F = SX.kids[ki]; tmOutfit(F, { jersey: true }); sk(F, [-0.19, 0.02, 0.195][j], [-0.078, 0.092, -0.065][j], 0.033, j * 2.1, 1.3 + j * 0.2); F.fade = rinkK; tmFace(F, 'focus'); const st = SX.sticks[j]; tmStickAt(st, F); });
        const F = SX.timo; tmOutfit(F, { jersey: true }); F.fade = Math.min(rinkK,1-tmRk(T,T3.rinkOut,T3.home0));
        const tr = tmWalk(F, [[T3.skate0, 0.3, 0.06], [T3.shot - 0.05, -0.08, 0.01]], T, dt, -Math.PI / 2, { lean: 0.5, cheer: tmWin(T, T3.goal + 0.05, T3.goal + 0.2, 9.6, 9.75) }, TM.GY + 0.003); if (tr.mv) poseSet(F, { walk: 0.4, lean: 0.6 }); tmFace(F, T > T3.goal ? 'joy' : 'focus');
        tmStickAt(SX.stick, F, tmWin(T, T3.shot - 0.25, T3.shot - 0.08, T3.shot + 0.05, T3.shot + 0.25));
        { const g = SX.goals[0].position, f = toTH(F.root, 0, 0, 0.11 * F.H), u = tmRk(T, T3.shot, T3.goal); SX.puck.visible = true; if (T < T3.shot) SX.puck.position.set(f.x - 0.012, TM.GY + 0.004, f.z + 0.004); else SX.puck.position.set(tmLerp(-0.08 - 0.03, g.x + 0.008, u), TM.GY + 0.004, tmLerp(0.014, g.z, u)); }          // 击球：冰球顺着冰面飞进球门
        for (const h of SX.rinkLights) { h.material.opacity = 0.7 * rinkK; h.visible = rinkK > 0.01; }
      }
      // 回家：四点左右，天已经黑了；厨房的钟指针停在 4 附近还轻轻晃
      if (homeK > 0.01) {
        SX.radio.position.set(-0.043, HS.FY + 0.054, HS.zB + 0.02);
        const around = tmRk(T, 10.9, T3.four), m = tmLerp(50, 59, around) + (T > T3.four ? 2.6 * Math.sin((T - T3.four) * 6) * Math.exp(-1.1 * (T - T3.four)) : 0); tmHomeClocks(3, m); tmClkWedge(SX.clkK, 0, 0); tmClkGlow(SX.clkK, tmWin(T, T3.four - 0.05, T3.four + 0.1, T3.four + 0.9, T3.four + 1.3) * 0.7);
        tmBedLamp(0); tmDuvet(1); SX.bowl.visible = false; SX.spoon.visible = false; tmRadDraw(''); SX.radScr.emissiveIntensity = 0.15; for (const n of SX.notes) n.visible = false; SX.porr.visible = false;
        SX.door.rotation.y = 1.35 * tmWin(T, T3.door - 0.45, T3.door - 0.2, T3.door + 0.35, T3.door + 0.75);
        const F = SX.timo, coatOn = T < T3.hook0 + 0.2; tmOutfit(F, { coat: coatOn }); SX.hookCoat.visible = !coatOn; SX.hookCoat.scale.setScalar(Math.max(0.001, TK * tmRk(T, T3.hook0 + 0.15, T3.hook1)));
        F.fade = homeK; tmWalk(F, [[T3.walk0, 0.292, -0.052], [T3.door - 0.25, 0.25, -0.052], [T3.door + 0.2, 0.2, -0.058], [T3.hook0, 0.166, -0.066], [T3.hook1, 0.166, -0.066], [T3.win - 0.1, 0.028, -0.08]], T, dt, T < T3.hook1 ? Math.PI / 2 + 0.6 : Math.PI - 0.55, {});          // 站到窗边往外看（不挡住窗）
        if (T > T3.hook0 - 0.1 && T < T3.hook1 + 0.05) tmArmTo(F, 1, SX.hookCoat.position.clone(), tmWin(T, T3.hook0 - 0.1, T3.hook0 + 0.05, T3.hook1 - 0.1, T3.hook1 + 0.05));          // 把外套挂回去
        F.lookTo = 0; tmFace(F, 'smile');
      }
    };
    const tmStickAt = (st, F, swing = 0) => { F.root.updateMatrixWorld(true); st.visible = true; const h = toTH(F.hand[0], 0, -0.02 * F.H, 0), y = F.root.rotation.y; st.position.copy(h); st.rotation.set(0, y, 0, 'YXZ'); st.rotateX(-(0.75 - 0.5 * swing)); };          // 球杆：握在手里，杆头贴着冰面
    // ── 第 4 段：晚上在家（6:00 晚饭、和爸妈读一个小时书、收拾书包、9:30 上床关灯）
    const T4 = { in1: 0.5, six: 2.19, clr0: 2.65, clr1: 3.2, bk0: 3.35, bk1: 3.75, hr0: 4.6, hr1: 5.4, warm0: 5.7, warm1: 6.4, up0: 8.5, up1: 8.8, walk1: 9.55, pack0: 9.65, pack1: 10.2, zip1: 10.6, nine: 12.19, sit0: 12.2, sit1: 12.45, sw1: 12.8, lie1: 13.25, off: 13.95 };
    const tmP4 = (T, dt) => {
      SX.radio.position.set(-0.043, HS.FY + 0.054, HS.zB + 0.02);
      if (CAL.n !== 0) { CAL.n = 0; tmCalDraw(0); }
      tmScenes({ home: 1, path: 0, yard: 1 }); tmHideAll(); tmSun(0, 0, 0);
      SX.bowl.visible = false; SX.spoon.visible = false; tmRadDraw(''); SX.radScr.emissiveIntensity = 0.15; for (const n of SX.notes) n.visible = false; SX.porr.visible = false; SX.door.rotation.y = 0; SX.hookCoat.visible = true; SX.hookCoat.scale.setScalar(TK);
      // 钟：6:00 晚饭；for an hour 扫满一整圈（6:30→7:30）；收拾书包时走到 9:20；9:30 上床
      { const m = T < 2.4 ? -61 + 121 * tmRk(T, 0, T4.six) : T < T4.hr0 ? 60 + 30 * tmRk(T, 2.6, 4.4) : T < 8.4 ? 90 + 60 * tmRk(T, T4.hr0, T4.hr1) : 150 + 110 * tmRk(T, 8.5, 11.3) + 10 * tmRk(T, 11.5, T4.nine); tmHomeClocks(5, m, Math.max(tmWin(T, T4.six - 0.05, T4.six + 0.05, T4.six + 0.6, T4.six + 0.9), tmWin(T, T4.nine - 0.05, T4.nine + 0.05, T4.nine + 0.6, T4.nine + 0.9))); tmClkWedge(SX.clkK, 30, T >= T4.hr0 && T < 8.4 ? 30 + 60 * tmRk(T, T4.hr0, T4.hr1) : 30); }
      // 晚饭的盘子：After that 收走
      SX.plates.forEach((p, i) => { 
        const cleared = tmRk(T, T4.clr0, T4.clr1);
        for (const food of p.children.slice(1)) food.scale.y = (food.geometry.parameters.radius === 0.006 ? 0.5 : 1) * Math.max(0.001, 1-cleared);
        const k = i === 0 ? 1 - tmRk(T,5.1,5.5) : 1 - tmRk(T, T4.clr0 + i * 0.12, T4.clr0 + i * 0.12 + 0.3); p.visible = k > 0.01; p.scale.setScalar(Math.max(0.001, k)); });
      // 读书那一刻：灯和烛光暖一点（That’s an important part of my everyday life）
      { const w = tmRk(T, T4.warm0, T4.warm1); SX.candleHalo.userData.k = 0.5 + 0.35 * w; SX.kPool.material.opacity = 0.45 + 0.25 * w; SX.kLampHalo.material.opacity = 0.5 + 0.25 * w; }
      const fin = tmRk(T, 0, T4.in1), bookK = tmRk(T, T4.bk0, T4.bk1);
      tmDad(T, dt, { eat: T < T4.clr0, book: T > T4.bk0 }); tmMum(T, dt, { eat: T < T4.clr0, book: T > T4.bk0, clear: tmWin(T, T4.clr0 - 0.1, T4.clr0 + 0.1, T4.clr1, T4.clr1 + 0.2), lookTimo: tmWin(T, T4.warm0, T4.warm1, 7.6, 8.2) }); SX.dad.fade = SX.mum.fade = fin;
      if (bookK > 0.01) { tmHold(SX.dad, SX.books[1]); tmHold(SX.mum, SX.books[2]); SX.books[1].scale.setScalar(bookK); SX.books[2].scale.setScalar(bookK); }
      const F = SX.timo; tmOutfit(F, {}); F.fade = 1; tmSleepEyes(F, false);
      if (T < T4.in1) {
        const tr = tmRk(T,0,T4.in1);
        tmStandAt(F,tmLerp(0.028,SEAT.timo[0],tr),tmLerp(-0.08,SEAT.timo[1],tr),0,dt,{});
        tmSitBlend(F,tr);
      } else if (T < T4.up0) { tmSit(F, SEAT.timo[0], SEAT.timo[1], 0, dt, { hold: bookK }); F.lookTo = tmWin(T, T4.warm0, T4.warm1, 7.6, 8.2) * -0.5; if (T < T4.clr0) { const ph = SX.t * 2.4; tmArmTo(F, 1, tmV(SEAT.timo[0] + 0.01, HS.FY + KT.h + 0.012 + Math.max(0, Math.sin(ph)) * 0.05, SEAT.timo[1] + 0.035 - Math.max(0, Math.sin(ph)) * 0.02), 0.85); } if (bookK > 0.01) { tmHold(F, SX.books[0]); SX.books[0].scale.setScalar(bookK); } tmFace(F, T > T4.warm0 ? 'joy' : 'smile'); }
      else if (T < T4.sit0) {          // 合上书、起身，走进卧室，把书装进书包、拉好，放在床头柜边上
        const up = tmRk(T, T4.up0, T4.up1);
        if (T < T4.up1) { tmStandAt(F, SEAT.timo[0], SEAT.timo[1], 0, dt, {}); tmSitBlend(F, 1 - up); }
        else tmWalk(F, [[T4.up1, SEAT.timo[0], SEAT.timo[1]], [T4.up1 + 0.25, SEAT.timo[0] - 0.05, -0.085], [T4.up1 + 0.5, -0.07, -0.045], [T4.walk1, -0.147, 0.009], [T4.zip1 + 0.15, -0.147, 0.009], [T4.zip1 + 0.6, BD.x1 - 0.05 * TK, BD.z1 + 0.02 * TK]], T, dt, T < T4.zip1 + 0.15 ? 1.62 : 0, { crouch: tmWin(T,T4.walk1-0.1,T4.pack0,T4.zip1,T4.zip1+0.18), bow: 0.6 });
        const bp = SX.bag.position.clone().add(tmV(0, 0.03, 0)), pk = tmRk(T, T4.pack0, T4.pack1);
        if (T < T4.pack1) { tmHold(F, SX.books[0]); SX.books[0].position.lerp(bp, pk); SX.books[0].scale.setScalar(1 - 0.6 * pk); }
        tmArmTo(F, 1, bp, tmWin(T, T4.pack0 - 0.1, T4.pack0 + 0.05, T4.zip1, T4.zip1 + 0.15)); tmFace(F, 'smile');
      } else {          // 9:30：坐到床边、躺下，关灯
        tmBedK(F, 1 - tmRk(T, T4.sw1, T4.lie1), 1 - tmRk(T, T4.sit1, T4.sw1), 1 - tmRk(T, T4.sit0, T4.sit1), dt, {}); tmFace(F, 'smile'); if (T > T4.off + 0.09) tmSleepEyes(F, true);
        if (T > T4.lie1 - 0.1) tmArmTo(F, 0, toTH(SX.lamp, 0, 0.03, 0), tmWin(T, T4.off - 0.35, T4.off - 0.1, T4.off + 0.05, T4.off + 0.3));          // 伸手关灯
      }
      tmDuvet(1 - tmRk(T, T4.sw1, T4.lie1 + 0.1)); tmBedLamp(1 - tmRk(T, T4.off, T4.off + 0.08));
      { const k = tmRk(T, T4.pack0, T4.zip1); SX.bagFlap.rotation.x = -1.2 * (1 - k) * tmRk(T, T4.walk1 - 0.3, T4.pack0); }          // 书包：打开、装书、合上
    };
    const PX = {
      p1: {
        anchors: {
          bal: (t) => (/walk/.test(t || '') ? tmV(0.3, 0.2, -0.1) : tmTop(SX.timo, 0.04)),
          folk: (t) => (/Helsinki/.test(t || '') ? SX.cath.position.clone().add(tmV(0, 0.3, 0)) : tmV(KT.x, HS.FY + 0.24, -0.02)),
          chopin: (t) => (/walk/.test(t || '') ? tmV(CLK2.x, CLK2.h + 0.23, CLK2.z) : /news|music/.test(t || '') ? SX.radio.position.clone().add(tmV(-0.02, 0.12, 0.0)) : tmV(-0.124, HS.FY + 0.245, HS.zB + 0.02)),
        },
        beats: [
          { at: 0, run: () => { tmPlace(); mood('night', 50); look('bal', () => tmV(BD.x1 - 0.06, HS.FY + 0.04, -0.09)); } },          // 7:40 前，窗外还是夜：Timo 睡着
          { at: 12, run: () => { look('folk', () => tmV(KT.x, HS.FY + 0.07, KT.z)); } },          // my parents：爸妈在厨房
          { at: 15, run: () => { auto2('folk', 'Helsinki, Finland'); look('folk', () => SX.cath.position.clone().add(tmV(0, 0.15, 0))); } },          // 窗外的赫尔辛基
          { at: 19, run: () => { look('chopin', () => SX.cal.position.clone()); } },          // December：墙上的日历
          { at: 20, run: () => { auto2('chopin', 'Every Tuesday'); } },          // 星期二一列亮起来
          { at: 26, run: () => { auto2('chopin', 'get up at 7:40'); look('bal', () => tmV(BD.x1 - 0.05, HS.FY + 0.06, -0.09)); } },          // 闹钟到 7:40
          { at: 27, run: () => { tmSnd('alarm'); } },
          { at: 31, run: () => { look('bal', () => tmV(SEAT.timo[0], HS.FY + 0.07, SEAT.timo[1] + 0.02)); } },
          { at: 33, run: () => { tmSnd('click'); tmSnd('news'); auto2('chopin', 'the news or music'); } },
          { at: 35, run: () => { tmSnd('click'); tmSnd('music'); } },
          { at: 39, run: () => { mood('tmBlue', 0.35); look('bal', () => tmV(0.2, 0.05, -0.05)); auto2('bal', 'walk to school'); } },          // 出门：天色慢慢转成黎明前的蓝
          { at: 44, run: () => { auto2('chopin', 'a 10-minute walk'); look('chopin', () => tmV(CLK2.x, CLK2.h, CLK2.z)); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.3; }],
      },
      p2: {
        anchors: {
          bal: (t) => (/economics/.test(t || '') ? tmV(0.025, HS.FY + 0.30, -0.055) : /Finnish/.test(t || '') ? tmV(-0.03, HS.FY + 0.26, RM.zB + 0.02) : tmTop(SX.timo, 0.04)),
          folk: () => tmV(-0.005, HS.FY + 0.24, CLS.TZ),
          chopin: (t) => (/morning/.test(t || '') ? SX.sun.position.clone().add(tmV(0.12, 0.0, 0.12)) : tmV(0.19, HS.FY + 0.26, RM.zB + 0.02)),
        },
        beats: [
          { at: 0, run: () => { tmPlace(); mood('tmBlue', FF ? 50 : 0.35); look('bal', () => tmV(-0.005, HS.FY + 0.06, CLS.TZ)); } },          // 家沉下，教室长出来（还是黎明前的蓝）
          { at: 4, run: () => { mood('tmDawn', 0.3); tmSnd('bell'); auto2('chopin', 'at 9:00'); look('chopin', () => SX.clkC.g.position.clone()); } },          // 9:00：钟到点、铃响；天刚亮
          { at: 7, run: () => { auto2('folk', '18 students'); look('folk', () => tmV(-0.005, HS.FY + 0.05, CLS.TZ)); } },          // 一个接一个举手
          { at: 15, run: () => { mood('tmMorn', 0.25); auto2('chopin', '45 minutes long'); look('chopin', () => SX.clkC.g.position.clone()); } },          // 钟面扫出 45 分钟；太阳低低地升起来
          { at: 19, run: () => { tmSnd('bell'); look('folk', () => tmV(-0.005, HS.FY + 0.05, CLS.TZ)); } },          // 下课铃
          { at: 22, run: () => { auto2('chopin', 'between lessons'); } },
          { at: 24, run: () => { tmSnd('bell'); look('bal', () => tmV(-0.03, HS.FY + 0.1, RM.zB + 0.05)); } },          // 上课铃：芬兰语课
          { at: 31, run: () => { auto2('bal', 'two home economics lessons'); look('bal', () => tmV(0.12, HS.FY + 0.06, -0.03)); } },          // 换到烹饪教室
        ],
        tableau: [() => { RIM.chopin.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
      p3: {
        anchors: {
          bal: (t) => (/home/.test(t || '') ? tmV(0.21, HS.FY + 0.26, -0.06) : tmTop(SX.timo, 0.04)),
          folk: () => tmV(0.02, TM.GY + 0.30, RK.cz),
          chopin: (t) => (/4:00/.test(t || '') ? tmV(-0.025, HS.FY + 0.26, HS.zB + 0.02) : /dark/.test(t || '') ? tmV(0.085, HS.FY + 0.26, HS.zB + 0.02) : tmV(-0.11, HS.FY + 0.26, RM.zB + 0.02)),
        },
        beats: [
          { at: 0, run: () => { tmPlace(); mood('tmMorn', FF ? 50 : 0.3); look('bal', () => tmV(0.12, HS.FY + 0.06, -0.03)); } },          // After that：面包烤好了
          { at: 3, run: () => { look('bal', () => tmV(-0.07, HS.FY + 0.06, 0.02)); } },          // 食堂
          { at: 6, run: () => { mood('tmNoon', 0.4); auto2('chopin', 'at 12:00'); } },          // 12:00：太阳也只在低处
          { at: 12, run: () => { tmSnd('bell'); look('chopin', () => SX.clkN.g.position.clone()); } },          // 12:30 上课铃，大家起身走出去
          { at: 16, run: () => { mood('tmLate', 0.4); auto2('chopin', 'at 2:15'); tmSnd('bell'); } },          // 2:15：斜阳
          { at: 22, run: () => { auto2('folk', 'my ice hockey club'); look('folk', () => tmV(0.0, TM.GY + 0.02, RK.cz)); } },          // 冰球场
          { at: 24, run: () => { tmSnd('puck'); } },          // 射门的一声
          { at: 28, run: () => { mood('dusk', 1.5); look('bal', () => tmV(0.21, HS.FY + 0.05, -0.06)); } },          // 回家
          { at: 30, run: () => { mood('night', 2.4); auto2('chopin', 'around 4:00'); } },          // 四点左右：天全黑
          { at: 32, run: () => { auto2('chopin', 'already dark'); look('bal', () => tmV(0.085, HS.FY + 0.12, HS.zB + 0.02)); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
      p4: {
        anchors: {
          bal: (t) => (/bed/.test(t || '') ? tmV(BD.x1 - 0.07, HS.FY + 0.22, BD.z0 + 0.02) : /schoolbag/.test(t || '') ? tmV(-0.13, HS.FY + 0.2, -0.04) : tmTop(SX.timo, 0.04)),
          folk: () => tmV(KT.x, HS.FY + 0.24, KT.z),
          chopin: () => tmV(-0.025, HS.FY + 0.27, HS.zB + 0.02),
        },
        beats: [
          { at: 0, run: () => { tmPlace(); mood('night', FF ? 50 : 0.5); look('folk', () => tmV(KT.x, HS.FY + 0.07, KT.z)); } },          // 一家人吃晚饭
          { at: 5, run: () => { auto2('chopin', 'at 6:00'); } },
          { at: 13, run: () => { mood('tmDeep', 0.4); auto2('chopin', 'for an hour'); look('chopin', () => SX.clkK.g.position.clone()); } },          // 钟扫满一整圈，窗外的夜更深，屋里的灯不变
          { at: 18, run: () => { look('folk', () => tmV(KT.x, HS.FY + 0.07, KT.z)); } },
          { at: 26, run: () => { auto2('bal', 'prepare my schoolbag'); look('bal', () => tmV(-0.13, HS.FY + 0.04, -0.04)); } },
          { at: 34, run: () => { auto2('chopin', 'At 9:30'); } },
          { at: 40, run: () => { auto2('bal', 'go to bed'); look('bal', () => tmV(BD.x1 - 0.06, HS.FY + 0.04, -0.09)); } },
          { at: 42, run: () => { tmSnd('click'); } },          // 关灯的“咔”
        ],
        tableau: [() => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = tNow(); SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, tmSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      for (const F of SX.all) F.fade = 1;
      SX.candleHalo.userData.k = 0.5;
      if (SX.on && SX.on === CUR) { const T = tNow(); if (CUR === 'p1') tmP1(T, dt); else if (CUR === 'p2') tmP2(T, dt); else if (CUR === 'p3') tmP3(T, dt); else tmP4(T, dt); const k = tmSS(SX.placeK); for (const F of SX.all) F.root.scale.setScalar(Math.max(0.001, k * F.fade)); SX.paperG.scale.setScalar(Math.max(0.001,k*SX.dad.fade));
        SX.stick.scale.setScalar(Math.max(0.001,k*SX.timo.fade));
        SX.sticks.forEach((stick,i) => stick.scale.setScalar(Math.max(0.001,k*SX.kids[6+i].fade)));
        SX.puck.scale.setScalar(Math.max(0.001,k*SX.kids[6].fade)); }
      tmSkyTick();
      if (SX.flame) { const f = 1 + 0.12 * Math.sin(t * 13) + 0.06 * Math.sin(t * 29); SX.flame.scale.set(1, 1.8 * f, 1); SX.candleHalo.material.opacity = SX.candleHalo.userData.k * f; }
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_VIZ = (name) => { SX.vz = name; };
    const LESSON_ENTS = () => {          // 画面里能点、能亮的东西
      const R = (L) => L.map((F) => F.root), cls = SX.clsG.visible ? R(CLS_SEATS.map((s, i) => tmKidAt(i))) : [];          // 同学们只在教室里算“18 students”（冰球场上的三个队友不算）
      const AF = (p, t, L) => (CUR === p && tNow() < t - 0.02 ? [] : L);          // 文章还没说到它之前，不出名字小标签、点了也不出
      return {
        timo: [(CUR === 'p4' && tNow() >= T4.lie1) || (CUR === 'p1' && tNow() < T1.sit) ? SX.timo.head : SX.timo.root], parents: AF('p1', 4.72, [SX.dad.root, SX.mum.root]), city: AF('p1', 5.32, [SX.cathTop]), calendar: AF('p1', 7.44, [SX.cal]), alarm: [SX.alarm], bed: AF('p4', 13.74, [SX.bedFoot, ...SX.bed.children.filter(o => o !== SX.bedFoot)]), radio: [SX.radio], bowl: AF('p1', 14.98, [SX.bowl]), school: AF('p1', 16.14, [SX.school]), sclock: [SX.sclock], path: [SX.path], house: [SX.house],
        clkC: [SX.clkC.g], students: cls, classroom: [SX.clsG], board: AF('p2', 10.74, [SX.board]), cookroom: AF('p2', 12.18, [SX.cookG]), buns: [SX.tray], sun: [SX.sun],
        clkN: [SX.clkN.g], rink: [...R(SX.kids.slice(6, 9)), SX.ice, ...SX.goals], puck: [SX.puck], clkK: [SX.clkK.g], outdoors: [SX.windowLamp,SX.porchLamp,SX.cathTop], houseDoor: [SX.door],
        family: R([SX.timo,SX.dad,SX.mum]), seats: SX.clsTables, cooking: [SX.timo.root,SX.dough],
        lunch: [SX.trays[2]],
        emptyPlate: [SX.plates[0]], dinner: [...SX.plates], reading: [...SX.books, SX.timo.root, SX.dad.root, SX.mum.root], bag: AF('p4', 9.88, [SX.bag]), bedLamp: [SX.lamp, SX.bed],
      };
    };
