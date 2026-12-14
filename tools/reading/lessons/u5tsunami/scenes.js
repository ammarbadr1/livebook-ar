    // ── How One Girl Saved Many Lives（八下 Unit 5 Section B）：2004 年 12 月 26 日早上，泰国普吉岛的海滩。一个地方，不换景。
    //   台子是一块从书页上立起的海岸剖面：海在左边（水边线从前面斜着伸到左后方），沙滩在中间，酒店和右后方的高地在右边。
    //   这一课的巧思：过去进行时是一直在走的背景（游泳的、躺着的、沿水边走的一家人、浪一排排涌来，都在循环），一般过去时是切进来的一下（noticed：Tilly 停步、转身看海）。
    //   had explained：书页上（台子右边）升起一小块更淡更冷的“两周前”的教室，黑板上海底地震 → 浪变高的示意动起来；读完收回，第 6 段 a single lesson 再淡淡亮出来。
    //   be going to：Tilly 指着海喊，远处的海面微微抬起，浪还没来。水墙从左边立起、往右压过来，人群往右后方的高地跑；水拍到酒店的那一刻，妈妈到了高地上。
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.30;
    const SX = { pops: new Set(), walks: [], clsTail: 0 };
    // ── 尺寸：台面坐标 x 右、z 朝镜头、y 上
    const TS = { H: 0.132, SEA: 0.03, DIR: [0, 0.56, 0.83], CZ: -0.02, RX: 0.36, RZ: 0.235 };
    const tsSS = (t) => t * t * (3 - 2 * t), tsC = (t) => Math.min(1, Math.max(0, t)), tsLerp = (a, b, k) => a + (b - a) * k;
    const tsRk = (T, a, b) => tsSS(tsC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const tsWin = (T, a, b, c, d) => tsRk(T, a, b) * (1 - tsRk(T, c, d));          // a…b 进、c…d 出
    const tsV = (x, y, z) => new V3(x, y, z);
    const tsSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const tsFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const tsBox = (w, h, d, mat, g, x, y, z, shadow = true) => { const m = tsSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), shadow); m.position.set(x, y, z); g.add(m); return m; };
    const tsNo = (m) => { m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; return m; };
    // ── 台子的轮廓：圆角的一块，边上微微起伏
    const tsEdge = (a) => { const c = Math.cos(a), s = Math.sin(a), n = 4, k = 1 + 0.012 * Math.sin(a * 3 + 0.7) + 0.008 * Math.sin(a * 5 + 2.1) + 0.005 * Math.sin(a * 9 + 0.4); return [TS.RX * Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * k, TS.CZ + TS.RZ * Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * k]; };
    const tsIn = (x, z, k = 0.97) => Math.pow(Math.abs(x / TS.RX), 4) + Math.pow(Math.abs((z - TS.CZ) / TS.RZ), 4) < Math.pow(k, 4);
    // ── 水边线：一条斜线，s 沿着水边（往右前方增大），d 是离水边往岸上的距离（海里为负）
    const TSHR = { x0: -0.1, z0: 0, ax: 0.371, az: 0.928, nx: 0.928, nz: -0.371 };
    const tsWig = (s) => 0.012 * Math.sin(s * 9 + 0.8) + 0.005 * Math.sin(s * 21 + 0.3);
    const tsS = (x, z) => (x - TSHR.x0) * TSHR.ax + (z - TSHR.z0) * TSHR.az;
    const tsD = (x, z) => (x - TSHR.x0) * TSHR.nx + (z - TSHR.z0) * TSHR.nz + tsWig(tsS(x, z));
    const tsAt = (s, d) => { const l = d - tsWig(s); return [TSHR.x0 + s * TSHR.ax + l * TSHR.nx, TSHR.z0 + s * TSHR.az + l * TSHR.nz]; };
    const YAW_ON = Math.atan2(TSHR.ax, TSHR.az), YAW_SEA = Math.atan2(-TSHR.nx, -TSHR.nz);          // 沿水边往前走的朝向、面朝大海的朝向
    // ── 地形：海床往外海落下去；沙滩从水边缓缓升高到后面的平地；右后方一块高地（安全的地方）
    const tsHill = (x, z) => 0.075 * tsSS(tsC((x - 0.13) / 0.12)) * tsSS(tsC((0.11 - z) / 0.12)) * (1 + 0.08 * Math.sin(x * 23 + z * 11))
      + 0.076 * tsRk(x, 0.14, 0.21) * (1 - tsRk(z, -0.22, -0.085));
    const tsLand = (x, z) => {
      const d = tsD(x, z); let y;
      if (d < 0) y = Math.max(0.005, TS.SEA - 0.003 + d * 0.25);
      else y = TS.SEA - 0.003 + 0.12 * Math.min(d, 0.07) + 0.035 * Math.max(0, Math.min(d, 0.3) - 0.07) + 0.004 * tsSS(tsC((d - 0.25) / 0.1));
      return y + tsHill(x, z);
    };
    // ── 酒店：右边，斜着朝向大海
    const THT = { cx: 0.08, cz: -0.155, yaw: -0.55, W: 0.22, D: 0.055, FH: 0.04, n: 3, y0: 0.05 };
    THT.c = Math.cos(THT.yaw); THT.s = Math.sin(THT.yaw);
    const tsHL = (lx, lz) => [THT.cx + lx * THT.c + lz * THT.s, THT.cz - lx * THT.s + lz * THT.c];          // 酒店本地坐标 → 台面
    const tsLH = (x, z) => { const dx = x - THT.cx, dz = z - THT.cz; return [dx * THT.c - dz * THT.s, dx * THT.s + dz * THT.c]; };
    const tsGround = (x, z) => { const [lx, lz] = tsLH(x, z); return Math.abs(lx) < THT.W / 2 + 0.015 && lz > THT.D / 2 - 0.002 && lz < THT.D / 2 + 0.034 ? THT.y0 + 0.006 : tsLand(x, z); };          // 人脚下：平台上是平台面
    // ── 海：一排排浪往岸上卷（往 +d），浪尖有一团团白沫；整片海可以抬高；水墙是一道从外海压过来的高墙
    const WV = { n: 7, sp: 0.062, d0: -0.38 };
    const TSW = { h: 0, w: 0 };
    const SEA = { ph: 0, speed: 0.022, amp: 0.0045, rise: 0, swash: 0.0013, froth: 0, foam0: 0.3, lift: 0, wall: 0, wallD: -0.3 };
    const tsCrest = (k, s) => WV.d0 + ((SEA.ph + k * WV.sp) % (WV.n * WV.sp)) + 0.009 * Math.sin(s * 8.3 + k * 1.9) + 0.005 * Math.sin(s * 19 + k * 2.7);
    const tsWater = (x, z, t) => {
      const d = tsD(x, z), s = tsS(x, z); let h = 0;
      if (d < 0.03) { const env = tsSS(tsC((0.02 - d) / 0.07)) * (0.65 + 0.35 * tsSS(tsC((d + 0.26) / 0.2))); if (env > 0.001) { for (let k = 0; k < WV.n; k++) { const u = d - tsCrest(k, s); h += Math.exp(-(u * u) / (u > 0 ? 0.00007 : 0.0009)); } h *= env; } }
      TSW.h = h; TSW.w = 0;
      let y = TS.SEA + SEA.rise + SEA.swash * Math.sin(t * 1.25) + SEA.amp * h + 0.0005 * Math.sin(x * 41 + t * 2.1) * Math.sin(z * 33 - t * 1.4);
      if (SEA.lift > 0) y += SEA.lift * tsSS(tsC((-d - 0.1) / 0.13));          // 远处的海面微微抬起
      if (SEA.wall > 0) { const u = d - SEA.wallD, e = Math.exp(-(u * u) / (u > 0 ? 0.00012 : 0.004)); y += SEA.wall * e * (1 + 0.06 * Math.sin(s * 13 + t * 2)); TSW.w = e * tsC(SEA.wall / 0.05); }          // 水墙：朝岸的一面很陡，背后拖得很长
      return y;
    };
    // ── 材质
    const WCOL = { tr: [0.13, 0.25, 0.33], cr: [0.32, 0.5, 0.58] };          // 浪谷、浪背的颜色（线性）
    const MEMC = new THREE.Color(0xcdd8e3);
    const tsMem = (hex) => new THREE.Color(hex).lerp(MEMC, 0.5).getHex();          // 回忆的颜色：更淡、更冷
    const tsMats = () => {
      const T = (SX.mat = {});
      const sand = canvasTex(640, 420, (x, w, h) => {          // 沙滩、湿沙、草地、高地的颜色按地形画出来
        const id = x.createImageData(w, h), d = id.data;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
          const X = -0.5 + i / w, Z = TS.CZ - 0.33 + (j / h) * 0.66, dd = tsD(X, Z), hill = tsHill(X, Z), n = Math.sin(i * 0.9 + j * 0.37) * Math.sin(j * 0.61 - i * 0.23);
          let c = [236, 226, 203];
          const wet = tsSS(tsC(1 - dd / 0.05)); c = c.map((v, q) => v + ([206, 192, 162][q] - v) * wet);
          const grass = tsSS(tsC((dd - 0.34 + 0.012 * Math.sin(Z * 23) + 0.008 * Math.sin(X * 51)) / 0.03)), g2 = tsSS(tsC(hill / 0.04));
          c = c.map((v, q) => v + ([186, 196, 164][q] - v) * grass); c = c.map((v, q) => v + ([160, 176, 140][q] - v) * g2);
          const k = (j * w + i) * 4; d[k] = c[0] + n * 5; d[k + 1] = c[1] + n * 5; d[k + 2] = c[2] + n * 4; d[k + 3] = 255;
        }
        x.putImageData(id, 0, 0);
      });
      sand.flipY = false;
      T.land = tsFg(M(0xffffff, 0.95, { map: sand })); T.land.userData.inkKeepTextures = true;
      T.cut = tsFg(M(0xffffff, 0.95, { map: canvasTex(512, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d9c7a2'); g.addColorStop(0.35, '#bfa57e'); g.addColorStop(1, '#8e7558'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,60,40,0.18)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { x.beginPath(); const y0 = h * (0.12 + i * 0.1); x.moveTo(0, y0); for (let u = 0; u <= w; u += 16) x.lineTo(u, y0 + 4 * Math.sin(u * 0.03 + i)); x.stroke(); } }, [6, 1]) })); T.cut.userData.inkKeepTextures = true;          // 地的切面：一层层沙土
      T.water = tsFg(M(0xffffff, 0.38, { vertexColors: true }));          // 海面：灰蓝，浪谷深、浪背浅，浪尖起白沫（按顶点上色）
      T.waterCut = tsFg(M(0x5d8396, 0.5, { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));          // 海的切面：深一层的蓝
      T.foam = tsFg(M(0xfbfbf7, 0.9));          // 白沫
      T.wall = tsFg(M(0xf1eee6, 0.85)); T.trim = tsFg(M(0xd8d0c0, 0.8)); T.glass = tsFg(M(0x46545e, 0.35)); T.wood = tsFg(M(0x6e5038, 0.7)); T.roof = tsFg(M(0x8a6658, 0.75)); T.roofD = tsFg(M(0x6f5248, 0.75));
      T.stone = tsFg(M(0xd6cfc2, 0.9)); T.dark = tsFg(M(0x2e3236, 0.6));
      T.trunk = envM(0xbcae98, 0.9); T.frond = envM(0xa2b89c, 0.85); T.frondD = envM(0x93ab8e, 0.85); T.nut = envM(0x9c8e72, 0.8); T.tree = envM(0xaabda2, 0.9); T.treeD = envM(0x9cb195, 0.9);
      T.pole = tsFg(M(0xe9e4da, 0.6)); T.lounger = tsFg(M(0xf2efe8, 0.7)); T.cushion = tsFg(M(0x9fb2b8, 0.85)); T.towel = tsFg(M(0xd9c48f, 0.9));
      T.shade = tsFg(M(0xffffff, 0.85, { side: THREE.DoubleSide, map: canvasTex(256, 32, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f3efe6' : '#7f9fa8'; x.fillRect((i * w) / 8, 0, w / 8 + 1, h); } }) })); T.shade.userData.inkKeepTextures = true;
      T.book = tsFg(M(0x9a5a48, 0.8)); T.page = tsFg(M(0xf4f0e6, 0.9));
      T.whistle = tsFg(M(0xc8282c, 0.45)); T.radio = tsFg(M(0x2a2c30, 0.5)); T.screen = tsFg(M(0x223038, 0.4, { emissive: 0x9fe0ff, emissiveIntensity: 0 }));
      T.cap = tsFg(M(0x253246, 0.7));
      // 回忆里的教室
      T.mFloor = tsFg(M(tsMem(0xc9ad87), 0.85)); T.mWall = tsFg(M(tsMem(0xece6da), 0.9)); T.mDesk = tsFg(M(tsMem(0xb48c62), 0.75)); T.mLeg = tsFg(M(tsMem(0x6e6a66), 0.5));
      TBD.tex = new THREE.CanvasTexture(TBD.c); TBD.tex.colorSpace = THREE.SRGBColorSpace; TBD.tex.anisotropy = 8;
      T.board = tsFg(M(0xffffff, 0.9, { map: TBD.tex })); T.board.userData.inkKeepTextures = true;
    };
    // ── 黑板：海底地震 → 浪变高的示意（粉笔画）
    const TBD = { c: document.createElement('canvas'), key: '' }; TBD.c.width = 512; TBD.c.height = 256;
    const tsBoard = (q, wv, word) => {
      const key = [q.toFixed(2), wv.toFixed(2), word ? 1 : 0].join('|'); if (key === TBD.key) return; TBD.key = key;
      const x = TBD.c.getContext('2d'), w = 512, h = 256; x.fillStyle = '#4c5d58'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(240,244,240,0.9)'; x.fillStyle = 'rgba(240,244,240,0.9)'; x.lineWidth = 4; x.lineCap = 'round'; x.lineJoin = 'round';
      const sea = h * 0.4, bed = h * 0.82, fx = w * 0.3, jolt = q * h * 0.07, shake = q > 0 && q < 1 ? Math.sin(q * 40) * 3 : 0;
      // 海岸：右边的沙滩斜上去
      x.beginPath(); x.moveTo(w * 0.78, bed); x.lineTo(w * 0.97, sea - h * 0.12); x.stroke();
      // 海底：断层左边一块被顶起来
      x.beginPath(); x.moveTo(w * 0.03, bed - jolt + shake); x.lineTo(fx, bed - jolt + shake); x.lineTo(fx + 8, bed); x.lineTo(w * 0.78, bed); x.stroke();
      if (q > 0.05) { x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(fx, bed - jolt * 0.5, 14 + i * 12, Math.PI * 1.15, Math.PI * 1.85); x.globalAlpha = q * (1 - i * 0.25); x.stroke(); } x.globalAlpha = 1; x.lineWidth = 4; x.beginPath(); x.moveTo(fx - 4, bed - jolt - 10); x.lineTo(fx + 4, bed - jolt + 2); x.lineTo(fx - 3, bed + 6); x.lineTo(fx + 6, bed + 16); x.stroke(); }          // 震动的弧线、裂缝
      // 海面：一道浪从断层上方出发，越靠岸越高
      const wx = fx + wv * w * 0.42, wh = wv > 0 ? h * (0.03 + 0.2 * wv * wv) : 0, ww = w * (0.07 - 0.02 * wv);
      x.beginPath(); x.moveTo(w * 0.03, sea); for (let u = w * 0.03; u <= w * 0.9; u += 4) { const k = (u - wx) / ww; x.lineTo(u, sea - wh * Math.exp(-k * k * (k > 0 ? 3 : 1))); } x.stroke();
      if (wv > 0.2) { x.beginPath(); for (let i = 0; i < 3; i++) { x.moveTo(wx - ww * 1.6 - i * 16, sea - wh * 0.3); x.lineTo(wx - ww * 1.1 - i * 16, sea - wh * 0.3); } x.stroke(); x.beginPath(); x.moveTo(wx + ww * 0.5, sea - wh * 0.8); x.lineTo(wx + ww * 1.3, sea - wh * 0.8); x.lineTo(wx + ww * 1.05, sea - wh * 0.8 - 10); x.moveTo(wx + ww * 1.3, sea - wh * 0.8); x.lineTo(wx + ww * 1.05, sea - wh * 0.8 + 10); x.stroke(); }          // 浪往岸边走的方向
      if (word) { x.font = 'italic 44px Georgia, serif'; x.textAlign = 'left'; x.fillText('tsunami', w * 0.06, h * 0.2); }
      if (TBD.tex) TBD.tex.needsUpdate = true;
    };
    // ── 台子：地形顶面 + 一圈切面；海面是另一张同样轮廓的网，比地高的地方就看得见水
    const TSNS = 260, TSNR = 56;
    const tsPolar = (inset, hf) => {
      const pos = [], idx = [], uv = [], XZ = [];
      const add = (x, z) => { const y = hf(x, z); pos.push(x, y, z); uv.push(x + 0.5, (z - (TS.CZ - 0.33)) / 0.66); XZ.push(x, z); };
      add(0, TS.CZ);
      for (let r = 1; r <= TSNR; r++) for (let i = 0; i < TSNS; i++) { const a = (i / TSNS) * Math.PI * 2, [ex, ez] = tsEdge(a), t = Math.pow(r / TSNR, 0.85) * inset; add(ex * t, TS.CZ + (ez - TS.CZ) * t); }
      for (let i = 0; i < TSNS; i++) idx.push(0, 1 + ((i + 1) % TSNS), 1 + i);
      for (let r = 1; r < TSNR; r++) for (let i = 0; i < TSNS; i++) { const a0 = 1 + (r - 1) * TSNS + i, a1 = 1 + (r - 1) * TSNS + ((i + 1) % TSNS), b0 = a0 + TSNS, b1 = a1 + TSNS; idx.push(a0, a1, b1, a0, b1, b0); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      return { geo, XZ };
    };
    const tsSkirt = (inset, topY, mat) => {          // 轮廓上一圈竖直的切面：从顶面落到书页
      const pos = [], uv = [], idx = []; let L = 0, prev = null;
      for (let i = 0; i <= TSNS; i++) { const a = (i / TSNS) * Math.PI * 2, [ex, ez] = tsEdge(a), x = ex * inset, z = TS.CZ + (ez - TS.CZ) * inset; if (prev) L += Math.hypot(x - prev[0], z - prev[1]); prev = [x, z]; const y = topY(x, z); pos.push(x, y, z, x, 0, z); uv.push(L * 3, y / 0.16, L * 3, 0); }
      for (let i = 0; i < TSNS; i++) { const a = i * 2; idx.push(a, a + 3, a + 1, a, a + 2, a + 3); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m;
    };
    const BLOB = new THREE.IcosahedronGeometry(1, 1);
    const tsBlob = (g) => { const m = tsSolid(new THREE.Mesh(BLOB, SX.mat.foam), false); m.userData.noOutline = true; m.visible = false;
      const anchor = joint(g); anchor.add(m); return m;
    };
    const tsBuildGround = (g) => {
      const T = SX.mat, L = tsPolar(1, tsLand);
      const sand = [], hill = [], indices = L.geo.index.array, points = L.geo.attributes.position;
      for (let i = 0; i < indices.length; i += 3) {
        const a = indices[i], b = indices[i + 1], c = indices[i + 2];
        const x = (points.getX(a) + points.getX(b) + points.getX(c)) / 3;
        const z = (points.getZ(a) + points.getZ(b) + points.getZ(c)) / 3;
        (tsHill(x, z) > 0.017 ? hill : sand).push(a, b, c);
      }
      const hillGeo = L.geo.clone();
      hillGeo.setIndex(hill); L.geo.setIndex(sand);
      SX.landTop = tsNo(new THREE.Mesh(L.geo, T.land));
      SX.highGround = tsNo(new THREE.Mesh(hillGeo, T.land));
      for (const m of [SX.landTop, SX.highGround]) { m.receiveShadow = true; g.add(m); }
      SX.landCut = tsSkirt(1, tsLand, T.cut); g.add(SX.landCut);
      const W = tsPolar(0.997, () => TS.SEA); SX.wXZ = W.XZ; SX.waterGeo = W.geo; W.geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(W.XZ.length / 2 * 3).fill(0.6), 3));
      SX.water = tsNo(new THREE.Mesh(W.geo, T.water)); SX.water.receiveShadow = true; g.add(SX.water);
      SX.waterCut = tsNo(tsSkirt(0.997, () => TS.SEA, T.waterCut)); g.add(SX.waterCut);
      // 浪尖上的白沫：每排浪一串一团团鼓起来的泡沫；水墙顶上一串大的；水边一道细细的白线
      SX.foamG = joint(g); SX.wallG = joint(g);
      SX.crestFoam = []; for (let k = 0; k < WV.n; k++) { const row = []; for (let j = 0; j < 30; j++) row.push({ m: tsBlob(SX.foamG), s: -0.33 + (0.56 * (j + 0.5)) / 30 + 0.006 * Math.sin(j * 7.1 + k), r: 0.7 + 0.3 * Math.sin(j * 3.7 + k * 1.3), dd: 0.003 * Math.sin(j * 5.3 + k) }); SX.crestFoam.push(row); }
      SX.wallFoam = []; for (let j = 0; j < 24; j++) SX.wallFoam.push({ m: tsBlob(SX.wallG), s: -0.34 + (0.6 * (j + 0.5)) / 24, r: 0.7 + 0.3 * Math.sin(j * 2.9) });
      SX.splash = []; for (let j = 0; j < 12; j++) SX.splash.push({ m: tsBlob(g), lx: -THT.W / 2 + (THT.W * (j + 0.5)) / 12, r: 0.7 + 0.3 * Math.sin(j * 4.1) });
      const n = 120, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3 * 3), idx = []; for (let j = 0; j < n - 1; j++) for (let r = 0; r < 2; r++) { const a = j * 3 + r, b = (j + 1) * 3 + r; idx.push(a, b, a + 1, a + 1, b, b + 1); } geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
      SX.shoreFoam = tsNo(new THREE.Mesh(geo, T.foam)); SX.shoreFoam.frustumCulled = false; g.add(SX.shoreFoam); SX.shoreN = n;
    };
    const tsNoise = (x, t) => 0.5 + 0.5 * Math.sin(x * 37 + t * 0.9) * Math.sin(x * 13 - t * 0.6 + 1.3);
    const tsSeaFar = () => {          // 只和点的位置有关，一次算好：哪些是离岸 0.12 以外的远海点（不起水墙时是平的、浪谷色），哪些点和三角形每帧要重算法线（碰到岸边那一圈的）
      if (SX.seaFar && SX.seaFar.geo === SX.waterGeo) return SX.seaFar;
      const XZ = SX.wXZ, n = XZ.length / 2, far = new Uint8Array(n), inV = new Uint8Array(n), idx = SX.waterGeo.index.array;
      for (let i = 0; i < n; i++) far[i] = tsD(XZ[2 * i], XZ[2 * i + 1]) > 0.12 ? 1 : 0;
      for (let f = 0; f < idx.length; f += 3) if (!(far[idx[f]] && far[idx[f + 1]] && far[idx[f + 2]])) inV[idx[f]] = inV[idx[f + 1]] = inV[idx[f + 2]] = 1;
      const F = [], V = []; for (let f = 0; f < idx.length; f += 3) if (inV[idx[f]] || inV[idx[f + 1]] || inV[idx[f + 2]]) F.push(f); for (let i = 0; i < n; i++) if (inV[i]) V.push(i);
      return (SX.seaFar = { geo: SX.waterGeo, far, inV, F: Uint32Array.from(F), V: Uint32Array.from(V), st: new Uint8Array(n), flat: NaN, acc: new Float32Array(n * 3), wall: true });
    };
    const tsSeaNormals = (geo, S) => {          // 只重算岸边那一圈的法线：和 three.js 的 computeVertexNormals 同样的算式、同样的顺序、同样按 float 存，结果一位不差；其余远海点的法线一直朝上，不用动
      const P = geo.attributes.position.array, N = geo.attributes.normal, NA = N.array, idx = geo.index.array, A = S.acc, inV = S.inV;
      for (const v of S.V) { A[3 * v] = 0; A[3 * v + 1] = 0; A[3 * v + 2] = 0; }
      for (const f of S.F) {
        const a = idx[f], b = idx[f + 1], c = idx[f + 2], bx = P[3 * b], by = P[3 * b + 1], bz = P[3 * b + 2];
        const cbx = P[3 * c] - bx, cby = P[3 * c + 1] - by, cbz = P[3 * c + 2] - bz, abx = P[3 * a] - bx, aby = P[3 * a + 1] - by, abz = P[3 * a + 2] - bz;
        const nx = cby * abz - cbz * aby, ny = cbz * abx - cbx * abz, nz = cbx * aby - cby * abx;
        if (inV[a]) { A[3 * a] += nx; A[3 * a + 1] += ny; A[3 * a + 2] += nz; }
        if (inV[b]) { A[3 * b] += nx; A[3 * b + 1] += ny; A[3 * b + 2] += nz; }
        if (inV[c]) { A[3 * c] += nx; A[3 * c + 1] += ny; A[3 * c + 2] += nz; }
      }
      for (const v of S.V) { const x = A[3 * v], y = A[3 * v + 1], z = A[3 * v + 2], k = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); NA[3 * v] = x * k; NA[3 * v + 1] = y * k; NA[3 * v + 2] = z * k; }
      N.needsUpdate = true;
    };
    const tsSeaTick = (t, dt) => {          // 每帧：海面高度、法线、切面顶边、白沫
      SEA.ph += dt * SEA.speed;
      const p = SX.waterGeo.attributes.position, XZ = SX.wXZ, n = p.count, flat = TS.SEA + SEA.rise;
      const col = SX.waterGeo.attributes.color, fr0 = SEA.froth, am = Math.max(0.001, SEA.amp);
      const S = tsSeaFar(), calm = SEA.wall <= 0;
      for (let i = 0; i < n; i++) {
        if (calm && S.far[i]) { if (!S.st[i] || S.flat !== flat) { p.setY(i, flat); if (!S.st[i]) col.setXYZ(i, WCOL.tr[0], WCOL.tr[1], WCOL.tr[2]); S.st[i] = 1; } continue; }          // 远海：平的、浪谷色（原来那样算出来也正好是这个），没变就不再写
        S.st[i] = 0;
        const x = XZ[2 * i], z = XZ[2 * i + 1]; let y, h = 0, w = 0; y = tsWater(x, z, t); h = TSW.h; w = TSW.w; p.setY(i, y);
        const hn = tsC(h * 0.9), fm = tsC((SEA.foam0 * 0.5 + fr0) * tsSS(tsC((hn - 0.62) / 0.3)) * (0.55 + 0.45 * tsNoise(x * 3 + z * 2, t * 0.5)) + w * tsSS(tsC((w - 0.55) / 0.35))), c0 = WCOL;
        let r = c0.tr[0] + (c0.cr[0] - c0.tr[0]) * hn, g = c0.tr[1] + (c0.cr[1] - c0.tr[1]) * hn, b = c0.tr[2] + (c0.cr[2] - c0.tr[2]) * hn; r += (0.98 - r) * fm; g += (0.98 - g) * fm; b += (0.97 - b) * fm; col.setXYZ(i, r, g, b); }
      col.needsUpdate = true;
      p.needsUpdate = true; if (!calm || S.wall) SX.waterGeo.computeVertexNormals(); else tsSeaNormals(SX.waterGeo, S);          // 起水墙时（和刚落下来那一帧）整片算
      S.flat = flat; S.wall = !calm;
      { const q = SX.waterCut.geometry.attributes.position, base = 1 + (TSNR - 1) * TSNS; for (let i = 0; i <= TSNS; i++) q.setY(i * 2, p.getY(base + (i % TSNS))); q.needsUpdate = true; }
      const fr = SEA.froth;
      SX.crestFoam.forEach((row, k) => row.forEach((B, j) => {          // 浪尖的泡沫：平常只有靠岸的浪尖有一点；起白沫时每排浪都盖上一团团厚的
        const dc = tsCrest(k, B.s) + 0.002 + B.dd, [x, z] = tsAt(B.s, dc), wy = tsWater(x, z, t), near = tsSS(tsC((dc + 0.14) / 0.14)), lump = tsNoise(B.s * 1.3 + k * 2.1, t * 0.7);
        const r = (0.001 + 0.002 * near) * SEA.foam0 * B.r + fr * (0.0016 + 0.0052 * Math.pow(lump, 1.4)) * B.r * (0.55 + 0.45 * near);
        const ok = r > 0.0012 && tsIn(x, z, 0.955) && tsLand(x, z) < wy - 0.001 && dc < 0.02; B.m.visible = ok;
        if (ok) { B.m.position.set(x, wy + r * 0.1, z); B.m.scale.set(r * 1.2, r * 0.55, r * 2.6); B.m.rotation.y = YAW_ON + B.dd * 60; }
      }));
      SX.wallFoam.forEach((B, j) => { const dc = SEA.wallD + 0.002, [x, z] = tsAt(B.s, dc), ok = SEA.wall > 0.004 && tsIn(x, z, 0.96); B.m.visible = ok; if (ok) { const wy = tsWater(x, z, t), r = (0.004 + 0.07 * SEA.wall) * B.r * (0.85 + 0.15 * Math.sin(t * 3 + j)); B.m.position.set(x, wy - r * 0.2, z); B.m.scale.set(r * 1.4, r * 0.8, r * 1.2); } });
      { const a = SX.shoreFoam.geometry.attributes.position, N = SX.shoreN;          // 水边线：从海里往岸上找水面和沙面相交的地方
        let first = -1, last = -1;
        for (let j = 0; j < N; j++) { const s = -0.34 + (0.62 * j) / (N - 1); let d = -0.06; for (let i = 0; i < 50 && d < 0.4; i++) { const [x, z] = tsAt(s, d); if (tsLand(x, z) > tsWater(x, z, t)) break; d += 0.006; } let lo = d - 0.006, hi = d; for (let i = 0; i < 5; i++) { const m = (lo + hi) / 2, [x, z] = tsAt(s, m); if (tsLand(x, z) > tsWater(x, z, t)) hi = m; else lo = m; }
          const dl = (lo + hi) / 2, w = 0.0022 + 0.003 * tsNoise(s * 1.7, t * 1.3) + fr * 0.003, [x0, z0] = tsAt(s, dl - w * 0.6), [x1, z1] = tsAt(s, dl), [x2, z2] = tsAt(s, dl + w * 0.4), inside = tsIn(x1, z1, 0.977);
          if (inside && first < 0) first = j;
          if (inside) last = j;
          a.setXYZ(j * 3, x0, tsWater(x0, z0, t) + 0.0006, z0);
          a.setXYZ(j * 3 + 1, x1, tsLand(x1, z1) + 0.0012 + fr * 0.001, z1);
          a.setXYZ(j * 3 + 2, x2, tsLand(x2, z2) + 0.0008, z2);
        }
        SX.shoreFoam.geometry.setDrawRange(Math.max(0, first) * 12, Math.max(0, last - first) * 12);
        SX.shoreFoam.visible = first >= 0 && SEA.rise < 0.012;
        a.needsUpdate = true; SX.shoreFoam.geometry.computeVertexNormals(); }
      { const k = SX.hitK || 0; SX.splash.forEach((B, j) => { const ok = k > 0.01 && k < 0.99; B.m.visible = ok; if (ok) { const u = tsC(k * 1.15 - (j % 3) * 0.05), up = Math.sin(Math.PI * u), r = 0.009 * B.r * (0.4 + up), [x, z] = tsHL(B.lx, THT.D / 2 + 0.04 - 0.02 * u); B.m.position.set(x, THT.y0 + 0.012 + 0.06 * up * B.r, z); B.m.scale.set(r * 1.3, r, r * 1.1); } }); }          // 水拍到酒店：一排浪花扑上墙
    };
    // ── 酒店：三层白楼，每层一排木栏杆的阳台，泰式的四坡屋顶；中间一座更陡的山墙门廊；前面一块石头平台
    const tsHipRoof = (w, d, h, mat) => {
      const r = (w - d) / 2, P = [[-w / 2, 0, -d / 2], [w / 2, 0, -d / 2], [w / 2, 0, d / 2], [-w / 2, 0, d / 2], [-r, h, 0], [r, h, 0]];
      const F = [[3, 2, 5], [3, 5, 4], [1, 0, 4], [1, 4, 5], [2, 1, 5], [0, 3, 4]], pos = [];
      for (const f of F) for (const i of f) pos.push(...P[i]);
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); return tsSolid(new THREE.Mesh(geo, mat));
    };
    const tsHotel = () => {
      const T = SX.mat, g = new THREE.Group(), W = THT.W, D = THT.D, y0 = THT.y0;
      { const b = tsBox(W + 0.03, y0 + 0.006, D + 0.038, T.stone, g, 0, (y0 + 0.006) / 2, 0.015); SX.terrace = b; }          // 墙基和前面的石头平台
      for (let s = 0; s < 2; s++) tsBox(0.05, y0 - 0.004 - s * 0.006, 0.01, T.stone, g, 0, (y0 - 0.004 - s * 0.006) / 2, D / 2 + 0.039 + s * 0.009);          // 台阶
      const Y = y0 + 0.006, bays = 5, bw = W / bays, x0 = -W / 2, z1 = D / 2;
      SX.hotelBody = tsBox(W, THT.FH * THT.n, D, T.wall, g, 0, Y + (THT.FH * THT.n) / 2, 0);
      for (let f = 0; f < THT.n; f++) {
        const fy = Y + f * THT.FH;
        tsBox(W + 0.006, 0.004, D + 0.006, T.trim, g, 0, fy + THT.FH, 0);
        for (let b = 0; b < bays; b++) {
          const bx = x0 + bw * (b + 0.5);
          if (f === 0 && b === 2) continue;
          const windowPane = tsBox(bw * 0.62, THT.FH * 0.62, 0.003, T.glass, g, bx, fy + THT.FH * 0.4, z1 + 0.001);
          if (f === THT.n - 1 && b === 0) SX.hotelWindow = windowPane;
          if (f > 0) { tsBox(bw * 0.86, 0.003, 0.014, T.trim, g, bx, fy + 0.002, z1 + 0.007); tsBox(bw * 0.86, 0.012, 0.0025, T.wood, g, bx, fy + 0.009, z1 + 0.0135); for (const s of [-1, 1]) tsBox(0.0025, 0.012, 0.014, T.wood, g, bx + s * bw * 0.43, fy + 0.009, z1 + 0.007); }
        }
      }
      tsBox(bw - 0.004, THT.FH * 0.85, 0.003, T.dark, g, 0, Y + THT.FH * 0.43, z1 + 0.001);          // 底层门廊：深色的厅
      for (const s of [-1, 1]) tsBox(0.006, THT.FH, 0.006, T.wall, g, s * bw * 0.5, Y + THT.FH / 2, z1 + 0.012);
      const top = Y + THT.FH * THT.n + 0.002;
      tsBox(W + 0.03, 0.005, D + 0.03, T.roofD, g, 0, top + 0.002, 0);
      const roof = tsHipRoof(W + 0.026, D + 0.026, 0.045, T.roof); roof.position.set(0, top + 0.0045, 0); g.add(roof); SX.hotelRoof = roof;
      { const sh = new THREE.Shape(); sh.moveTo(-0.042, 0); sh.lineTo(0.042, 0); sh.lineTo(0, 0.062); sh.closePath(); const geo = new THREE.ExtrudeGeometry(sh, { depth: D * 0.7, bevelEnabled: false }); geo.translate(0, 0, -D * 0.35); const gb = tsSolid(new THREE.Mesh(geo, T.roof)); gb.position.set(0, top + 0.002, D * 0.38); g.add(gb);
        const tri = new THREE.Shape(); tri.moveTo(-0.036, 0); tri.lineTo(0.036, 0); tri.lineTo(0, 0.053); tri.closePath(); const fc = tsSolid(new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.002, bevelEnabled: false }), T.wood)); fc.position.set(0, top + 0.005, D * 0.73 + 0.001); g.add(fc);
        for (const s of [-1, 1]) { const fin = tsBox(0.003, 0.016, 0.003, T.roofD, g, s * 0.04, top + 0.01, D * 0.73 + 0.003); fin.rotation.z = s * -0.5; } }
      g.position.set(THT.cx, 0, THT.cz); g.rotation.y = THT.yaw;
      return g;
    };
    // ── 椰子树、树、遮阳伞、躺椅
    const tsFrond = (len, wid, droop, mat) => {
      const geo = new THREE.BoxGeometry(len, 0.0014, wid, 12, 1, 2); geo.translate(len / 2, 0, 0);
      const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / len, z = p.getZ(i), tp = Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.95)), 0.6); p.setZ(i, z * Math.max(0.1, tp)); p.setY(i, p.getY(i) + 0.3 * len * u - droop * len * u * u - Math.abs(z) * 0.5); }
      geo.computeVertexNormals(); return tsSolid(new THREE.Mesh(geo, mat), false);
    };
    const tsPalm = (x, z, h, lean = 0.25, rot = 0) => {
      const T = SX.mat, g = new THREE.Group(), seg = 9, pts = [];
      for (let i = 0; i <= seg; i++) { const u = i / seg; pts.push(tsV(Math.sin(lean) * h * u * u * 0.9, h * u, 0)); }
      for (let i = 0; i < seg; i++) { const a = pts[i], b = pts[i + 1], L = a.distanceTo(b), r0 = 0.0042 - 0.0018 * (i / seg), c = tsSolid(new THREE.Mesh(new THREE.CylinderGeometry(r0 * 0.92, r0, L * 1.04, 8), T.trunk)); c.position.copy(a).lerp(b, 0.5); c.quaternion.setFromUnitVectors(tsV(0, 1, 0), b.clone().sub(a).normalize()); g.add(c); }
      const top = pts[seg], crown = joint(g, top.x, top.y, top.z);
      for (let i = 0; i < 8; i++) { const f = tsFrond(h * (0.33 + 0.05 * (i % 3)), h * 0.06, 1.1 + 0.25 * (i % 2), i % 2 ? T.frond : T.frondD); f.rotation.set(0, (i / 8) * Math.PI * 2 + 0.3, 0.15); crown.add(f); }
      for (let i = 0; i < 3; i++) { const n = tsSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0042, 8, 6), T.nut), false); n.position.set(Math.cos(i * 2.1) * 0.004, -0.004, Math.sin(i * 2.1) * 0.004); crown.add(n); }
      g.position.set(x, tsLand(x, z) - 0.002, z); g.rotation.y = rot; return g;
    };
    const tsTree = (x, z, r) => { const T = SX.mat, g = new THREE.Group(); tsBox(0.004, r * 1.2, 0.004, T.trunk, g, 0, r * 0.6, 0); for (const [dx, dy, dz, s, m] of [[0, 1.5, 0, 1, T.tree], [-0.55, 1.15, 0.2, 0.75, T.treeD], [0.5, 1.2, -0.15, 0.7, T.tree], [0.1, 1.95, -0.1, 0.62, T.treeD]]) { const b = tsSolid(new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), m)); b.position.set(dx * r, dy * r, dz * r); b.scale.y = 0.85; g.add(b); } g.position.set(x, tsLand(x, z) - 0.003, z); return g; };
    const tsParasol = (x, z, tilt = 0.12) => { const T = SX.mat, g = new THREE.Group(); const p = tsSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 0.115, 6), T.pole)); p.position.y = 0.0575; g.add(p); const c = tsSolid(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.018, 16, 1, true), T.shade)); c.position.y = 0.113; g.add(c); g.rotation.z = tilt; g.position.set(x, tsLand(x, z), z); return g; };
    const tsLounger = (x, z, yaw) => { const T = SX.mat, g = new THREE.Group(), y = 0.016; tsBox(0.075, 0.004, 0.026, T.lounger, g, 0.012, y, 0); tsBox(0.072, 0.004, 0.023, T.cushion, g, 0.012, y + 0.004, 0); const bk = joint(g, -0.024, y + 0.003, 0); bk.rotation.z = -0.87; tsBox(0.04, 0.004, 0.026, T.lounger, bk, -0.02, 0, 0); tsBox(0.038, 0.004, 0.023, T.cushion, bk, -0.019, 0.004, 0); for (const sx of [-0.022, 0.045]) for (const sz of [-1, 1]) tsBox(0.003, y, 0.003, T.lounger, g, sx, y / 2, sz * 0.011); g.position.set(x, tsLand(x, z), z); g.rotation.y = yaw; return g; };
    // ── 人
    const tsPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(o.mem ? tsMem(c) : c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xeac7a6, 0.62), top = mk(o.top ?? 0x34506f, 0.85), legs = o.legs != null ? mk(o.legs, 0.8) : skin, shoe = o.shoe != null ? mk(o.shoe, 0.6) : skin;
      const P = body(H, { thigh: legs, shin: o.longLegs ? legs : skin, foot: shoe, torso: top, upper: o.bare ? skin : top, fore: o.longSleeve ? top : skin, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; P.topM = top; if (P.faceM) mats.push(P.faceM);
      if (o.hair != null) { const hair = mk(o.hair, 0.9); P.hairM = hair; hairCap(P, hair, 1);
        if (o.pony) { const pg = (P.pony = joint(P.head, 0, 0.03 * H, -0.055 * H)); for (let i = 0; i < 5; i++) { const k = i / 4, b = mesh(new THREE.SphereGeometry(0.02 * H * (1 - k * 0.35), 10, 8), hair, pg, 0, -k * 0.11 * H, -0.012 * H - Math.sin(k * 2) * 0.01 * H); b.scale.set(1, 1.5, 0.9); } }          // 马尾
        if (o.bob) for (const s of [-1, 0, 1]) { const b = mesh(new THREE.SphereGeometry(0.036 * H, 12, 10), hair, P.head, s * 0.04 * H, -0.012 * H, -0.022 * H + (s ? 0 : -0.012 * H)); b.scale.set(s ? 0.7 : 1.3, 1.25, 1); }          // 齐肩短发
        if (o.long) { const b = mesh(new THREE.SphereGeometry(0.05 * H, 14, 10), hair, P.head, 0, -0.035 * H, -0.03 * H); b.scale.set(1.15, 1.5, 0.75); }
      }
      if (o.dress != null) { const sk = (P.skirt = joint(P.hips, 0, 0.1 * H, 0)), dm = mk(o.dress, 0.85); dm.side = THREE.DoubleSide; mesh(skirtGeo(H, 0, 0.06, 0.13, 0.27, 0.04), dm, sk); }
      if (o.hat != null) { const hm = mk(o.hat, 0.85); const hg = (P.hat = joint(P.head, 0, 0.045 * H, -0.004 * H)); mesh(new THREE.CylinderGeometry(0.105 * H, 0.11 * H, 0.006 * H, 24), hm, hg); mesh(new THREE.CylinderGeometry(0.05 * H, 0.058 * H, 0.04 * H, 20), hm, hg, 0, 0.02 * H, 0); }          // 草帽
      if (o.cap) { const cm = SX.mat.cap; mats.push(cm); const cg = joint(P.head, 0, 0.035 * H, 0); const c = mesh(new THREE.SphereGeometry(0.064 * H, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), cm, cg); c.scale.set(0.95, 0.8, 1.02); mesh(new THREE.BoxGeometry(0.08 * H, 0.008 * H, 0.06 * H), cm, cg, 0, 0, 0.06 * H); }          // 保安的帽子
      if (o.swimcap != null) { const c = mesh(new THREE.SphereGeometry(0.063 * H, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mk(o.swimcap, 0.5), P.head, 0, 0.006 * H, -0.004 * H); c.scale.set(0.95, 1.08, 1.02); }
      for (const m of mats) m.userData.inkFg = true;
      P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); P.fade = 1; return P;
    };
    const tsTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * Math.max(0.2, F.root.scale.y) + dy, 0);
    const tsFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    const tsYaw = (F, want, dt) => { const d = Math.atan2(Math.sin(want - F.root.rotation.y), Math.cos(want - F.root.rotation.y)); F.root.rotation.y = SX.ff ? want : F.root.rotation.y + d * Math.min(1, dt * 6); };
    const tsTrack = (keys, T) => {          // 关键帧 [时间, x, z]，两帧之间匀速走
      if (T <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], mv: false, yaw: null };
      for (let i = 0; i < keys.length - 1; i++) { const [t0, x0, z0] = keys[i], [t1, x1, z1] = keys[i + 1]; if (T < t1) { const k = (T - t0) / (t1 - t0), mv = x0 !== x1 || z0 !== z1; return { x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, mv, yaw: mv ? Math.atan2(x1 - x0, z1 - z0) : null }; } }
      const L = keys[keys.length - 1]; return { x: L[1], z: L[2], mv: false, yaw: null };
    };
    const tsUnwrap = (F) => { const w = F.root.parent; if (w && w !== TH) { w.position.set(0, 0, 0); w.rotation.set(0, 0, 0); } F.root.rotation.set(0, F.root.rotation.y, 0); };
    const tsStand = (F, x, z, yaw, dt, pose = {}) => { tsUnwrap(F); F.root.visible = true; F.root.position.x = x; F.root.position.z = z; F.baseY = tsGround(x, z); tsYaw(F, yaw, dt); poseSet(F, pose); poseTick(F, SX.t, dt); };
    const tsGo = (F, keys, T, dt, idleYaw, w = { walk: 0.5 }, pose = {}) => { tsUnwrap(F); const tr = tsTrack(keys, T); F.root.visible = true; F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = tsGround(tr.x, tr.z); tsYaw(F, tr.mv ? tr.yaw : idleYaw, dt); poseSet(F, tr.mv ? { ...w, ...pose } : pose); poseTick(F, SX.t, dt); return tr; };
    const tsYawTo = (F, x, z) => Math.atan2(x - F.root.position.x, z - F.root.position.z);
    // 游泳的人：身子斜着一半在水里，头露出来，两臂轮流划水，手入水的地方溅起一点水花；沿着水边来回游
    const tsSwimmer = (S, t, dt, approach = 0) => {
      const F = S.F, H = F.H, w = 0.3 * t * S.sp + S.ph, s = S.s0 + S.A * Math.cos(w), d = S.d0 + 0.012 * Math.sin(w), [x, z] = tsAt(tsLerp(s, S.s0, approach), tsLerp(d, 0.058, approach)), turn = w + 0.05 * Math.sign(S.sp), [x2, z2] = tsAt(tsLerp(S.s0 + S.A * Math.cos(turn), S.s0, approach), tsLerp(S.d0 + 0.012 * Math.sin(turn), 0.075, approach));
      const wr = F.root.parent; wr.position.set(x, tsWater(x, z, t), z); wr.rotation.set(0, Math.atan2(x2 - x, z2 - z), 0);
      const al = tsLerp(0.42, Math.PI / 2, approach); F.root.rotation.set(Math.PI / 2 - al, 0, 0); F.root.position.set(0, -0.3 * H, -0.3 * H);
      poseSet(F, {}); poseTick(F, t, dt);
      const stroke = 1 - approach, ph = t * 3.4 + S.ph * 3; for (const i of [0, 1]) { const a = ph + i * Math.PI; F.sh[i].rotation.set(Math.atan2(Math.sin(a), Math.cos(a)) * stroke, 0, (i ? 1 : -1) * 0.2); F.el[i].rotation.set(-0.2 - 0.6 * Math.max(0, Math.sin(a)), 0, 0); F.thigh[i].rotation.set(0.25 * Math.sin(t * 8 + i * Math.PI), 0, 0); F.shin[i].rotation.set(0.25, 0, 0); }
      F.neck.rotation.set(-0.85 * stroke, 0.3 * Math.sin(ph) * stroke, 0); F.spine.rotation.set(0, 0, 0); F.root.position.y = tsLerp(-0.3 * H, tsGround(x, z) - wr.position.y, approach); F.root.position.z *= 1 - approach;
      S.spl.forEach((B, i) => { const a = (ph + i * Math.PI) % (Math.PI * 2), u = tsC((a - 2.7) / 1.2), up = Math.sin(Math.PI * u); B.m.visible = up > 0.05 && approach < 0.75 && F.root.visible && F.fade > 0.5; if (B.m.visible) { F.hand[i].updateMatrixWorld(true); const hp = toTH(F.hand[i], 0, 0, 0), r = 0.0035 * up; B.m.position.set(hp.x, tsWater(hp.x, hp.z, t) + r * 0.6, hp.z); B.m.scale.set(r * 1.2, r * 1.5, r * 1.2); } });
    };
    const tsLie = (S, t, dt) => {          // 躺在躺椅上：一个捧着书看（隔一会儿翻一页），一个晒太阳，脚一晃一晃
      const F = S.F, H = F.H, wr = F.root.parent, L = S.L; wr.position.set(L.position.x - 0.018 * Math.cos(L.rotation.y), L.position.y + 0.028, L.position.z + 0.018 * Math.sin(L.rotation.y)); wr.rotation.set(-0.87, L.rotation.y + Math.PI / 2, 0, 'YXZ'); F.root.rotation.set(0, 0, 0);
      poseSet(F, S.read ? { hold: 1 } : {}); poseTick(F, t, dt);
      for (const i of [0, 1]) { F.thigh[i].rotation.set(-0.72, 0, (i ? 1 : -1) * 0.04); F.shin[i].rotation.set(i === 1 && !S.read ? 0.25 + 0.2 * Math.sin(t * 1.6) : 0.02, 0, 0); }
      F.spine.rotation.set(0, 0, 0); F.neck.rotation.set(S.read ? 0.45 : 0.2, S.read ? 0 : 0.35, 0); F.root.position.set(0, -0.5 * H, 0);
      if (!S.read) for (const i of [0, 1]) { F.sh[i].rotation.set(0.1, 0, (i ? 1 : -1) * 0.25); F.el[i].rotation.set(-0.2, 0, 0); }
      if (S.read && S.book) { F.root.updateMatrixWorld(true); const a = F.hand[0].getWorldPosition(tsV(0, 0, 0)), b = F.hand[1].getWorldPosition(tsV(0, 0, 0)); S.book.position.copy(TH.worldToLocal(a.add(b).multiplyScalar(0.5))); S.book.quaternion.copy(F.spine.getWorldQuaternion(new THREE.Quaternion())).premultiply(TH.getWorldQuaternion(new THREE.Quaternion()).invert()); S.book.rotateX(-1.1); const pg = S.book.userData.page, u = (t * 0.2 + S.ph) % 1; pg.rotation.z = u > 0.85 ? -Math.PI * tsSS((u - 0.85) / 0.15) : 0; }
    };
    const tsSitTowel = (S, t, dt) => { const F = S.F, wr = F.root.parent; wr.position.set(S.x, tsLand(S.x, S.z) + 0.002, S.z); wr.rotation.set(0, S.yaw, 0); F.root.rotation.set(0, 0, 0); poseSet(F, { sit: 1 }); poseTick(F, t, dt); for (const i of [0, 1]) { F.thigh[i].rotation.set(-2.0, 0, (i ? 1 : -1) * 0.12); F.shin[i].rotation.set(1.1, 0, 0); F.sh[i].rotation.set(0.55, 0, (i ? 1 : -1) * 0.35); F.el[i].rotation.set(-0.1, 0, 0); } F.spine.rotation.set(-0.35, 0, 0); F.neck.rotation.set(-0.15 + 0.06 * Math.sin(t * 0.7), 0.25 * Math.sin(t * 0.3), 0); F.root.position.set(0, -0.5 * F.H + 0.004, 0); };          // 坐在浴巾上，两手撑在身后，仰着脸晒太阳
    // ── 高地上的位置（安全的地方）：前排靠海的给一家人
    const HILL = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const x = 0.218 + c * 0.029 + (r % 2) * 0.012, z = 0.023 - r * 0.033; if (tsIn(x, z, 0.92)) HILL.push([x, z]); }
    // 高地后坡的小人按排合为网格，共用一套立体轮廓。错开肩线，前排留给一家人。
    const tsFarCrowd = (place) => {
      const ball = new THREE.SphereGeometry(1, 8, 6).toNonIndexed();
      const body = new THREE.CylinderGeometry(0.82, 1, 1, 8).toNonIndexed();
      const shirts = [0xa6adb0, 0xbdafa3, 0x87969c, 0xbab6a7, 0x96a399];
      const rows = [];
      for (let r = 0; r < 9; r++) {
        const pos = [], colors = [];
        const part = (geo, x, y, z, sx, sy, sz, hex) => {
          const attr = geo.attributes.position, color = new THREE.Color(hex);
          for (let i = 0; i < attr.count; i++) {
            pos.push(x + sx * attr.getX(i), y + sy * attr.getY(i), z + sz * attr.getZ(i));
            colors.push(color.r, color.g, color.b);
          }
        };
        for (let c = 0; c < 13; c++) {
          const x = 0.157 + c * 0.0146 + (r % 2) * 0.006;
          const z = -0.111 - r * 0.014 + 0.002 * Math.sin(c * 3 + r);
          if (!tsIn(x, z, 0.975) || Math.hypot(x - 0.30, z + 0.19) < 0.014 ||
              Math.hypot(x - 0.335, z + 0.158) < 0.016 || Math.hypot(x - 0.2, z + 0.222) < 0.018) continue;
          const y = tsLand(x, z), h = 0.067 - 0.0015 * r + 0.005 * Math.sin(c * 7 + r);
          const shirt = shirts[(c * 3 + r) % shirts.length], hair = c % 3 ? 0x665447 : 0x999083;
          for (const side of [-1, 1]) {
            part(body, x + side * 0.045 * h, y + 0.22 * h, z, 0.032 * h, 0.44 * h, 0.04 * h, 0x696c6c);
            part(body, x + side * 0.092 * h, y + 0.60 * h, z, 0.029 * h, 0.29 * h, 0.033 * h, shirt);
          }
          part(body, x, y + 0.61 * h, z, 0.089 * h, 0.36 * h, 0.072 * h, shirt);
          part(ball, x, y + 0.887 * h, z, 0.077 * h, 0.107 * h, 0.08 * h, 0xceb69e);
          part(ball, x, y + 0.929 * h, z - 0.009 * h, 0.080 * h, 0.079 * h, 0.081 * h, hair);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        geo.computeVertexNormals();
        const material = tsFg(M(0xffffff, 0.95, {vertexColors: true, transparent: true}));
        const row = tsNo(new THREE.Mesh(geo, material));
        row.visible = false; place.add(row); rows.push(row);
      }
      ball.dispose(); body.dispose();
      return rows;
    };
    // ── 取景（整篇一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), TS.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), TS.DIR); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', 0.03, 0.11, -0.02, 0.98, 0.26, 0.56, TH); frameBox('stageC', 0.03, 0.11, 0.13, 0.98, 0.26, 0.8, TH);          // 第 1 段的段落卡有六行：前面多留出它挡住的那一截；右边留出回忆的教室
      tsMats(); const T = SX.mat;
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      OBJ.ground.removeFromParent();
      tsBuildGround(place);
      SX.farCrowd = tsFarCrowd(place);
      SX.hotel = tsHotel(); place.add(SX.hotel);
      const veg = (SX.veg = joint(place));
      for (const [x, z, r] of [[0.335, -0.158, 0.02], [0.2, -0.222, 0.022], [0.03, -0.25, 0.02]]) veg.add(tsTree(x, z, r));
      for (const [x, z, h, l, r] of [[-0.06, -0.21, 0.16, 0.28, 1.2], [0.3, -0.19, 0.14, 0.2, 2.2], [-0.13, -0.235, 0.13, 0.2, 0.4]]) veg.add(tsPalm(x, z, h, l, r));
      // 沙滩上：两把遮阳伞下两张躺椅（脚朝着海），一块浴巾
      const bch = (SX.beachProps = joint(place)), yl = Math.atan2(-TSHR.nz, TSHR.nx) + Math.PI;          // 躺椅：靠背在岸上一头，脚朝海
      SX.lng = [0, 1].map((i) => { const [x, z] = tsAt(0.06 + i * 0.075, 0.2 - i * 0.015); return tsLounger(x, z, yl); }); for (const L of SX.lng) bch.add(L);
      for (const i of [0, 1]) { const [x, z] = tsAt(-0.002 + i * 0.074, 0.246 + i * 0.014); bch.add(tsParasol(x, z, i ? 0.1 : -0.08)); }
      SX.towelAt = tsAt(0.196, 0.16); { const [x, z] = SX.towelAt, tw = tsBox(0.06, 0.0015, 0.032, T.towel, bch, x, tsLand(x, z) + 0.0008, z); tw.rotation.y = YAW_ON; tw.userData.noOutline = true; SX.towel = tw; }
      // 人：Tilly（十岁，金色马尾，深蓝 T 恤、白短裤）、爸爸、妈妈、妹妹
      SX.tilly = tsPerson(TS.H, { top: 0x2c3c5c, legs: 0xeeece6, shoe: 0x8a6a4a, hair: 0xd8b46a, pony: true, woman: true });
      SX.dad = tsPerson(TS.H * 1.24, { top: 0x8ea3b4, legs: 0xb5a88e, shoe: 0x5a4a3a, hair: 0x6a5038 });
      SX.mum = tsPerson(TS.H * 1.17, { top: 0xe8e1d2, dress: 0xe8e1d2, shoe: 0x8a6a4a, hair: 0x8a5e3a, long: true, hat: 0xd6c39b, woman: true });
      SX.holly = tsPerson(TS.H * 0.8, { top: 0xd8cc9a, dress: 0xd8cc9a, shoe: 0xc9b9a0, hair: 0xdcbc78, bob: true, woman: true });
      SX.family = [SX.tilly, SX.mum, SX.holly, SX.dad];
      SX.guard = tsPerson(TS.H * 1.22, { top: 0x2f3c52, legs: 0x2f3c52, longLegs: true, shoe: 0x1e1e22, hair: 0x2a1d16, cap: true, skin: 0xc79f7e });
      SX.whistle = tsSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.008, 10), T.whistle), false); SX.whistle.rotation.z = Math.PI / 2; place.add(SX.whistle); SX.whistle.visible = false;          // 保安的哨子：这一课唯一的红
      SX.radio = new THREE.Group(); tsBox(0.007, 0.013, 0.004, T.radio, SX.radio, 0, 0, 0, false); tsBox(0.0055, 0.006, 0.001, T.screen, SX.radio, 0, 0.002, 0.0024, false); tsBox(0.001, 0.008, 0.001, T.radio, SX.radio, 0.002, 0.01, 0, false); place.add(SX.radio); SX.radio.visible = false;          // 保安的对讲机：屏幕一闪（不写字）
      // 沙滩上的人：三个在海里游，两个躺在躺椅上，一个坐在浴巾上
      const wrapP = (F) => { const w = new THREE.Group(); place.add(w); F.root.removeFromParent(); w.add(F.root); return w; };
      SX.swim = [
        { F: tsPerson(0.110, { top: 0xd2a989, skin: 0xd2a989, bare: true, legs: 0x2f4f66, hair: 0x2a1d16 }), s0: -0.020, d0: -0.156, A: 0.016, sp: 1, ph: 0 },
        { F: tsPerson(0.105, { top: 0x7a4f5c, woman: true, legs: 0x7a4f5c, swimcap: 0xe9e6de }), s0: 0.078, d0: -0.097, A: 0.012, sp: -1.1, ph: 2 },
        { F: tsPerson(0.110, { top: 0xe0b896, skin: 0xe0b896, bare: true, legs: 0x5a5a62, hair: 0x6a4a32 }), s0: -0.125, d0: -0.097, A: 0.013, sp: 0.9, ph: 4 },
      ];
      for (const S of SX.swim) { wrapP(S.F); S.spl = [tsBlob(place), tsBlob(place)].map((m) => ({ m })); }
      SX.lie = [
        { F: tsPerson(0.15, { top: 0x6f8794, legs: 0x3e4a56, hair: 0x4a3628, hat: 0xe9e4d6 }), L: SX.lng[0], read: true, ph: 0.3 },
        { F: tsPerson(0.145, { top: 0xb49a8a, woman: true, legs: 0xb49a8a, hair: 0x2a1d16, long: true }), L: SX.lng[1], read: false, ph: 0 },
        { F: tsPerson(0.145, { top: 0x8a9a7a, legs: 0x5a5048, hair: 0xa8784a, woman: true, long: true }), towel: true, x: SX.towelAt[0], z: SX.towelAt[1], yaw: YAW_SEA + 0.4, ph: 0 },
      ];
      for (const S of SX.lie) wrapP(S.F);
      { const S = SX.lie[0], bk = new THREE.Group(); tsBox(0.016, 0.0016, 0.022, T.book, bk, -0.008, 0, 0); const pg = joint(bk, 0, 0.0012, 0); tsBox(0.015, 0.0008, 0.02, T.page, pg, 0.0075, 0, 0); bk.userData.page = pg; place.add(bk); S.book = bk; }
      SX.beach = [...SX.swim.map((S) => S.F), ...SX.lie.map((S) => S.F)];
      // 酒店里跑出来的客人（第 4 段起）
      const TOPS = [0xd9cfbf, 0x9fb0bd, 0xc9b19a, 0xe3ddd0, 0x8f9f8a, 0xb7a3b0, 0xd6c6a0, 0xa9b8c4, 0xcab8a6, 0x96a3a0], HAIRS = [0x3a2a1e, 0xa8784a, 0x5a3c26, 0x2a1d16, 0x8a5a3a, 0xc9a46a];
      SX.guests = TOPS.map((c, i) => tsPerson(0.14 + ((i * 37) % 5) * 0.004, { top: c, legs: [0x5a5e66, 0x8a7f6c, 0x4a4e58][i % 3], hair: HAIRS[i % HAIRS.length], woman: i % 2 === 1, long: i % 4 === 1, dress: i % 4 === 3 ? c : undefined, shoe: 0x5a4a3a }));
      SX.crowd = [...SX.beach, ...SX.guests];
      SX.all = [...SX.family, SX.guard, ...SX.crowd];
      // 两周前的教室：台子右边的书页上，更淡、更冷；黑板、老师、三张课桌（中间是 Tilly）
      { const cg = (SX.cls = new THREE.Group()), K = 0.82; cg.position.set(0.47, 0, 0.07); cg.rotation.y = -0.35; place.add(cg); const g = joint(cg); g.scale.setScalar(K); SX.clsIn = g;
        tsBox(0.2, 0.008, 0.13, T.mFloor, g, 0, 0.004, 0); tsBox(0.2, 0.13, 0.008, T.mWall, g, 0, 0.073, -0.061);
        SX.board = tsBox(0.13, 0.072, 0.003, T.mLeg, g, 0.02, 0.083, -0.056);
        SX.boardFace = joint(g, 0.02, 0.083, -0.0544);
        // 仍是同一幅粉笔画。点左下断层和右上浪峰时，各自选中这幅图的对应部分。
        SX.diagram = [0, 1, 2, 3].map((i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const geo = new THREE.PlaneGeometry(0.062, 0.033), uv = geo.attributes.uv;
          for (let j = 0; j < uv.count; j++) uv.setXY(j, (uv.getX(j) + col) / 2, (uv.getY(j) + row) / 2);
          const tile = tsNo(new THREE.Mesh(geo, T.board));
          tile.position.set((col - 0.5) * 0.062, (row - 0.5) * 0.033, 0);
          SX.boardFace.add(tile); return tile;
        });
        SX.desks = [-0.045, 0.02, 0.085].map((x) => { const dg = new THREE.Group(); tsBox(0.04, 0.003, 0.026, T.mDesk, dg, 0, 0.034, 0); for (const sx of [-1, 1]) tsBox(0.003, 0.034, 0.022, T.mLeg, dg, sx * 0.018, 0.017, 0); dg.position.set(x, 0.008, 0.012); g.add(dg); return dg; });
        SX.teacher = tsPerson(0.15, { mem: true, top: 0x7d6a8a, legs: 0x4a4650, longLegs: true, hair: 0x5a3c26, long: true, woman: true, longSleeve: true }); SX.teacher.root.removeFromParent(); g.add(SX.teacher.root);
        SX.kidsM = [0xd8b46a, 0x3a2a1e, 0x8a5a3a].map((hair, i) => { const F = tsPerson(0.125, { mem: true, top: [0x2c3c5c, 0x6d7f8e, 0x8a7a66][i], legs: 0x3e4250, hair, pony: i === 0, woman: i !== 1 }); F.root.removeFromParent(); g.add(F.root); return F; });
        SX.memTilly = SX.kidsM[0];
        cg.visible = false; }
      MOODS.tsMorn = [1.0, 0.98, 0.95]; SKYS.tsMorn = [[1, 0.99, 0.97], [0.99, 0.98, 0.96], 0];          // 晴朗的早上（天气一直不变）
      ACT.bal.mats.push(...SX.tilly.mats); ACT.folk.mats.push(...SX.dad.mats, ...SX.mum.mats, ...SX.holly.mats, ...SX.guard.mats, ...SX.crowd.flatMap((F) => F.mats)); ACT.chopin.mats.push(T.foam, T.board, T.mWall, ...SX.teacher.mats);
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const tsResetPeople = () => { for (const F of [...SX.all, SX.teacher, ...SX.kidsM]) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.fade = 1; } };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); tsResetPeople(); SP.off.set(0.35, 1.75, 0.8); SX.vz = null; SX.on = null; };
    const KEEP = { p1: [], p2: [], p3: [], p4: [], p5: [], p6: [] };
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
    const tsFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = tsFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const tsPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };
    // ── 声音：保安的一声哨、水墙的一声低沉的浪声（只在朗读时、各响一下）
    const tsSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      if (kind === 'whistle') { const o = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 2900; lfo.frequency.value = 28; lg.gain.value = 140; lfo.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.06, t0 + 0.03); g.gain.setValueAtTime(0.06, t0 + 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.7); o.connect(g).connect(SND.out); o.start(t0); lfo.start(t0); o.stop(t0 + 0.75); lfo.stop(t0 + 0.75); }
      else if (kind === 'roar') { const L = 2.8, b = c.createBuffer(1, Math.ceil(c.sampleRate * L), c.sampleRate), d = b.getChannelData(0); let v = 0; for (let i = 0; i < d.length; i++) { v = v * 0.985 + (Math.random() * 2 - 1) * 0.15; d[i] = v; } const n = c.createBufferSource(); n.buffer = b; const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.value = 260; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t0 + L); n.connect(f).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + L); const o = c.createOscillator(), og = c.createGain(); o.type = 'sine'; o.frequency.value = 46; og.gain.setValueAtTime(0.0001, t0); og.gain.exponentialRampToValueAtTime(0.08, t0 + 0.8); og.gain.exponentialRampToValueAtTime(0.0001, t0 + L); o.connect(og).connect(SND.out); o.start(t0); o.stop(t0 + L); }
    };
    // ── 时间点（秒，跟朗读对齐）
    const T1 = { fam: 3.3, all: 9.2, notice: 19.9, froth0: 21.5, froth1: 24.4, saw: 25.7, in1: 28.4 };
    const T2 = { rem: 1.46, cls0: 3.3, cls1: 4.4, teach: 5.7, quake: 7.18, wave0: 8.64, wave1: 10.2, word: 10.3, end: 10.9 };
    const T3 = { cry: 0.0, cried: 4.18, lift0: 2.0, lift1: 4.0, doubt: 6.9, onward: 7.98, refuse: 11.18, refuse1: 13.0, mum: 15.2, rest: 17.72 };
    const T4 = { told: 2.38, shock: 6.14, radio0: 7.2, radio1: 10.0, jump: 13.06, rush: 15.2, panic: 17.34, run: 19.1, saw: 22.46, wall: 23.28 };
    const T5 = { mum0: 2.0, hit: 8.24, safe: 14.8 };
    const T6 = { lesson: 2.08, life: 3.8, know: 6.9, save: 10.42 };
    // ── 一家人的位置（沿水边的坐标 s、d 换成台面坐标）
    const FAMD = { tilly: 0.05, mum: 0.085, holly: 0.11, dad: 0.14 }, FAMS = { tilly: 0, mum: 0.03, holly: 0.05, dad: 0.07 };
    const famEnd = (k) => tsAt(FAMS[k], FAMD[k]);
    const P1K = {}; for (const k of ['tilly', 'mum', 'holly', 'dad']) { const ds = FAMS[k]; P1K[k] = [[T1.fam, ...tsAt(-0.164 + ds, FAMD[k])], ...(k === 'tilly' ? [[T1.notice, ...famEnd(k)]] : [[T1.notice, ...tsAt(FAMS[k] - 0.025, FAMD[k])], [T1.notice + 1.3, ...famEnd(k)]])]; }
    const TER = tsHL(0, THT.D / 2 + 0.02);          // 平台前沿中间
    const MUM_WALK = (T) => tsAt(0.03 + 0.14 * tsC((T - T3.mum) / 4.6), FAMD.mum);          // 第 3 段：妈妈一个人接着沿水边往前走
    const MUM4 = tsAt(0.20, 0.092);
    // 第 4 段：每个人跑上高地的路线（先跑到高地脚下，再上去）
    const HILLFOOT = [0.215, 0.123];
    const RUNNERS = () => {
      const R = []; let h = 4;
      SX.swim.forEach((S, i) => { const exit = tsAt(S.s0, 0.058);
        const pass = i === 1 ? [0.012, 0.179] : [0.02 + i * 0.013, -0.062];
        const foot = i === 1 ? HILLFOOT : [0.184, -0.038 + i * 0.009];
        R.push({ F: S.F, t0: T4.panic + 0.65 + i * 0.22, from: exit, via: i === 1 ? [pass, [0.176, 0.182], foot] : [pass, foot], to: HILL[h++], swap: true, swim: S }); });
      SX.lie.forEach((S, i) => { const p = S.towel ? [S.x, S.z] : [S.L.position.x, S.L.position.z]; R.push({ F: S.F, t0: T4.run + 0.48 + i * 0.84, from: [p[0], p[1] + (i < 2 ? 0.028 : 0)], via: i === 2 ? [[0.18, 0.157], [0.243, 0.123]] : [[p[0] + 0.068, p[1] + 0.032], [0.211, 0.088 - i * 0.012]], to: HILL[h++], swap: true }); });
      SX.guests.forEach((F, i) => { const door = tsHL((i % 3 - 1) * 0.02, THT.D / 2 + 0.012); R.push({ F, t0: T4.run - 0.8 + i * 0.3, from: door, via: [tsHL(THT.W / 2 + 0.03, THT.D / 2 + 0.04)], to: HILL[h++], door: true }); });
      return R;
    };
    const tsRunner = (R, T, dt, t) => {          // 一个人：慌了→起身→跑上高地→站住回头看海
      const keys = [[R.t0 + (R.swap ? 0.5 : 0.25), ...R.from]]; let tt = keys[0][0], prev = R.from;
      for (const p of [...R.via, R.to]) { const L = Math.hypot(p[0] - prev[0], p[1] - prev[1]); tt += L / (R.door ? 0.075 : R.swim ? 0.084 : 0.061); keys.push([tt, p[0], p[1]]); prev = p; }
      const tr = tsGo(R.F, keys, T, dt, YAW_SEA + 0.3, { run: 0.55, walk: 0.3 }, {}); R.F.lookTo = tr.mv && T > T4.saw + 0.2 ? -0.9 * tsWin(T, T4.saw + 0.2, T4.saw + 0.6, T4.saw + 2.5, T4.saw + 3.2) : 0;
      tsFace(R.F, T > T4.panic && T < tt + 1.5 ? 'surprise' : 'focus');
      return tt;
    };
    // ── 每段都要摆好的：背景的人
    const tsBeachLoop = (T, t, dt, appear) => {          // 背景：游泳的、躺着的一直在做（循环，不跟着朗读停）
      SX.swim.forEach((S, i) => { const k = appear(i); S.F.root.visible = k > 0.005; S.F.fade = k; if (S.F.root.visible) tsSwimmer(S, t, dt); else S.spl.forEach((B) => (B.m.visible = false)); });
      SX.lie.forEach((S, i) => { const k = appear(i + 3); S.F.root.visible = k > 0.005; S.F.fade = k; if (S.F.root.visible) { if (S.towel) tsSitTowel(S, t, dt); else tsLie(S, t, dt); } if (S.book) S.book.visible = S.F.root.visible; });
    };
    const tsHideExtra = () => { for (const F of SX.guests) F.root.visible = false; SX.guard.root.visible = false; SX.whistle.visible = false; SX.radio.visible = false; };
    const tsCls = (k, focus = 0) => {
      SX.cls.visible = k > 0.003;
      SX.cls.scale.setScalar(1 + 1.85 * focus);
      SX.cls.position.set(0.47 - 0.175 * focus, 0.075 * focus, 0.07 + 0.16 * focus);
      SX.cls.rotation.y = -0.35 + 0.28 * focus;
      SX.clsIn.scale.set(0.82, 0.82 * Math.max(0.001, tsSS(k)), 0.82);
      SX.clsIn.position.y = -0.01 * (1 - k);
    };
    const tsClsPeople = (T, dt, pointK) => {
      const Te = SX.teacher; Te.root.visible = true; Te.root.position.set(-0.075, 0.008, -0.03); Te.baseY = 0.008; Te.root.rotation.y = 0.5;
      Te.pointT = CUR === 'p2' ? toTH(SX.boardFace, -0.025, -0.021, 0) : toTH(SX.boardFace, 0.01, 0, 0);
      poseSet(Te, { point: pointK, talk: 1 - pointK }); poseTick(Te, SX.t, dt); tsFace(Te, 'smile');
      SX.kidsM.forEach((F, i) => { const dsk = SX.desks[i]; F.root.visible = true; F.root.position.set(dsk.position.x, 0.008, dsk.position.z + 0.022); F.baseY = 0.008; F.root.rotation.y = Math.PI; poseSet(F, { sit: 1 }); poseTick(F, SX.t, dt); for (const j of [0, 1]) F.shin[j].rotation.x += 1.45; F.root.position.y = 0.008 - poseLegDrop(F) + 0.004; });
    };
    // ── 第 1 段
    const tsP1 = (T, t, dt) => {
      SEA.froth = tsRk(T, T1.froth0, T1.froth1) * (0.55 + 0.45 * tsRk(T, T1.froth0 + 1.2, T1.saw + 1));
      const cin = tsRk(T, T1.saw, T1.in1); SEA.rise = 0.0025 * cin; SEA.swash = 0.0013 * (1 - tsRk(T, T1.saw - 0.4, T1.saw + 0.6)); SEA.speed = 0.022 + 0.014 * cin; SEA.amp = 0.0045 + 0.0015 * cin; SEA.lift = 0; SEA.wall = 0;
      tsHideExtra(); tsCls(0); SX.hitK = 0;
      tsBeachLoop(T, t, dt, (i) => tsRk(T, T1.all + i * 0.13, T1.all + 0.45 + i * 0.13));
      const fam = tsRk(T, T1.fam, T1.fam + 0.5);
      // Tilly：沿着水边走，noticed——停下、转过身来看海
      const F = SX.tilly; F.fade = fam;
      const tr = tsGo(F, P1K.tilly, T, dt, YAW_SEA, { walk: 0.32 });
      if (T >= T1.notice) F.lookTo = 0.15 * tsWin(T, T1.saw, T1.saw + 0.4, T1.saw + 1.6, T1.saw + 2.2);
      tsFace(F, T < T1.notice ? 'smile' : T < T1.froth0 - 0.3 ? 'surprise' : 'focus');
      // 家人：再走一两步才停，回头看她
      for (const k of ['mum', 'holly', 'dad']) { const Fm = SX[k]; Fm.fade = fam; tsGo(Fm, P1K[k], T, dt, tsYawTo(Fm, tr.x, tr.z), { walk: k === 'holly' ? 0.38 : k === 'dad' ? 0.27 : 0.3 }); Fm.lookTo = 0; tsFace(Fm, 'smile'); }
    };
    // 一家人在水边站着（第 2 段、第 3 段开头）
    const tsFamAtShore = (T, dt, o = {}) => {
      const [tx, tz] = famEnd('tilly');
      for (const k of ['mum', 'holly', 'dad']) { if (o.skip && o.skip.includes(k)) continue; const Fm = SX[k], [x, z] = famEnd(k); tsStand(Fm, x, z, Math.atan2(tx - x, tz - z), dt, o[k] || {}); Fm.fade = 1; }
    };
    // ── 第 2 段：remembered——Tilly 愣住；两周前的教室从书页上升起，老师在黑板前讲：海底地震 → 浪变高
    const tsP2 = (T, t, dt, dtReal) => {
      SEA.froth = 1; SEA.rise = 0.0025 + 0.0006 * tsRk(T, 0, 10.9); SEA.swash = 0; SEA.speed = 0.036; SEA.amp = 0.006; SEA.lift = 0; SEA.wall = 0; SX.hitK = 0;
      tsHideExtra(); tsBeachLoop(T, t, dt, () => 1);
      const F = SX.tilly, [x, z] = famEnd('tilly'), th = tsRk(T, T2.rem, T2.rem + 0.4); F.fade = 1;
      tsStand(F, x, z, YAW_SEA + 0.25 * th, dt, { think: th }); F.lookTo = 0; tsFace(F, T < T2.rem ? 'focus' : 'focus');
      tsFamAtShore(T, dt);
      // 逐句、逐段朗读在句末会停住音频，收回教室的余动画照常走完。
      const tail = Math.max(0, T - T2.end);
      SX.clsTail = T >= T2.end && (S.endFreeze || S.contT) ? Math.min(1, Math.max(tail, SX.clsTail + dtReal)) : tail;
      const closeT = T2.end + SX.clsTail;
      const raised = tsRk(T, T2.cls0, T2.cls1) * (1 - tsRk(closeT, T2.end + 0.25, T2.end + 0.95));
      const focus = tsRk(T, T2.cls1, T2.teach + 0.42) * (1 - tsRk(closeT, T2.end, T2.end + 0.8));
      tsCls(raised, focus);
      if (SX.cls.visible) tsClsPeople(T, dt, tsRk(T, T2.quake - 0.4, T2.quake));
      tsBoard(tsRk(T, T2.quake, T2.quake + 0.6), tsRk(T, T2.wave0, T2.wave1), T >= T2.word);
    };
    // ── 第 3 段：I know what’s going to happen!——Tilly 指着海喊，远处的海面微微抬起；家人不信；她一步也不肯走；妈妈一个人往前走，其余人回酒店
    const tsP3 = (T, t, dt) => {
      SEA.froth = 1; SEA.rise = 0.0031; SEA.swash = 0; SEA.speed = 0.04; SEA.amp = 0.0065; SEA.lift = 0.011 * tsRk(T, T3.lift0, T3.lift1); SEA.wall = 0; SX.hitK = 0;
      tsHideExtra(); tsBeachLoop(T, t, dt, () => 1);
      tsCls(0);
      const F = SX.tilly, [tx, tz] = famEnd('tilly'), [dx, dz] = famEnd('dad');
      const ret = [[T3.rest, tx, tz], [T3.rest + 1.92, TER[0] - 0.03, TER[1] + 0.005]];
      if (T < T3.rest) {
        const cry = tsWin(T, 0.1, 0.5, T3.cried + 0.3, T3.cried + 0.8), turn = tsRk(T, T3.cried + 0.4, T3.cried + 1.0);
        F.pointI = 1;
        { const [px, pz] = tsAt(0.05, -0.22); F.pointT = tsV(px, TS.SEA + 0.03, pz); }
        const shake = tsWin(T, T3.refuse, T3.refuse + 0.2, T3.refuse1, T3.refuse1 + 0.3);
        tsStand(F, tx, tz, tsLerp(YAW_SEA, Math.atan2(dx - tx, dz - tz), turn), dt, { point: cry, talk: 0.6 * tsWin(T, T3.cried + 0.6, T3.cried + 1, T3.doubt + 1, T3.doubt + 1.6) });
        F.lookTo = 0.45 * Math.sin(T * 10) * shake; tsFace(F, T < T3.cried + 1 ? 'surprise' : T < T3.refuse ? 'focus' : 'sad');
      } else { tsGo(F, ret, T, dt, YAW_SEA, { walk: 0.85 }); F.lookTo = 0; tsFace(F, 'focus'); }
      F.fade = 1;
      // 家人：didn’t believe her——摆手；wanted to continue their walk——转向前面；妈妈一个人往前走；爸爸和妹妹回酒店
      const doubt = tsWin(T, T3.doubt, T3.doubt + 0.3, T3.onward + 0.6, T3.onward + 1.0), onward = tsRk(T, T3.onward, T3.onward + 0.6);
      for (const k of ['mum', 'holly', 'dad']) {
        const Fm = SX[k], [x, z] = famEnd(k); Fm.fade = 1;
        if (k === 'mum' && T >= T3.mum) { const [mx, mz] = MUM_WALK(T); tsStand(Fm, mx, mz, YAW_ON, dt, T < T3.mum + 4.6 ? { walk: 0.4 } : {}); }
        else if (k !== 'mum' && T >= T3.rest) { const [ex, ez] = k === 'dad' ? [TER[0] + 0.01, TER[1] + 0.012] : [TER[0] - 0.008, TER[1] + 0.02]; tsGo(Fm, [[T3.rest, x, z], [T3.rest + 1.92, ex, ez]], T, dt, YAW_SEA, { walk: k === 'holly' ? 0.9 : 0.7 }); }
        else tsStand(Fm, x, z, tsLerp(Math.atan2(tx - x, tz - z), YAW_ON, onward * (T < T3.refuse ? 1 : 0.5)), dt, { ask: (k === 'dad' ? 0.9 : k === 'mum' ? 0.6 : 0) * doubt, talk: k === 'dad' ? 0.7 * tsWin(T, T3.onward, T3.onward + 0.3, T3.onward + 1.5, T3.onward + 1.9) : 0 });
        Fm.lookTo = k === 'dad' ? 0.35 * Math.sin(T * 8) * tsWin(T, T3.doubt, T3.doubt + 0.2, T3.doubt + 0.8, T3.doubt + 1) : 0; tsFace(Fm, 'smile');
      }
    };
    // ── 第 4 段：在酒店，爸爸告诉保安；保安一惊，对讲机一闪；他冲上沙滩、吹哨挥手；人群往高地跑；水墙从海上立起来
    const GUARD0 = tsHL(0.05, THT.D / 2 + 0.024), GUARD_BEACH = tsAt(0.08, 0.13);
    const tsP4 = (T, t, dt) => {
      T = Math.min(T, PARA_DATA.p4.words.at(-1).e);
      SEA.froth = 1; SEA.rise = 0.0031; SEA.swash = 0; SEA.speed = 0.04; SEA.amp = 0.0065; SEA.lift = 0.011 + 0.01 * tsRk(T, T4.saw - 2, T4.saw); SX.hitK = 0;
      SEA.wall = 0.12 * tsRk(T, T4.saw, T4.wall + 0.15); SEA.wallD = -0.22 + 0.07 * tsRk(T, T4.saw - 0.2, 25.2);
      tsCls(0); for (const F of SX.guests) F.root.visible = false;
      // 背景的人：慌之前照样游、躺；慌了以后起身往高地跑
      const RS = RUNNERS();
      for (const R of RS) {
        const ok = R.door ? T > R.t0 : true; if (!ok) { R.F.root.visible = false; continue; }
        if (R.swap && T < R.t0 + 0.25) {          // 还没起身：照样游、躺；起身时缩一下再站起来
          R.F.fade = R.swim ? 1 : 1 - tsRk(T, R.t0, R.t0 + 0.25);
          const S = SX.swim.find((q) => q.F === R.F) || SX.lie.find((q) => q.F === R.F);
          if (S.L || S.towel) { if (S.towel) tsSitTowel(S, t, dt); else tsLie(S, t, dt); if (S.book) S.book.visible = true; } else tsSwimmer(S, t, dt, tsRk(T, R.t0 - 1.8, R.t0 + 0.22));
          R.F.root.visible = true; continue;
        }
        const S = SX.swim.find((q) => q.F === R.F); if (S) S.spl.forEach((B) => (B.m.visible = false)); const L = SX.lie.find((q) => q.F === R.F); if (L && L.book) L.book.visible = false;
        R.F.fade = R.swim ? 1 : R.door ? tsRk(T, R.t0, R.t0 + 0.4) : tsRk(T, R.t0 + 0.25, R.t0 + 0.55); tsRunner(R, T, dt, t);
      }
      // 一家人：回到酒店前的平台；爸爸对保安说
      const [tx, tz] = [TER[0] - 0.03, TER[1] + 0.005], G = SX.guard, up = (k, i) => [[T4.panic + 0.2 + i * 0.15, ...k], [T4.panic + 1.6 + i * 0.15, 0.196 + i * 0.014, -0.063 + i * 0.006], [T4.panic + 2.8 + i * 0.15, ...HILL[i]]];
      const fam = { tilly: [tx, tz], dad: [TER[0] + 0.01, TER[1] + 0.012], holly: [TER[0] - 0.008, TER[1] + 0.02] };
      ['tilly', 'dad', 'holly'].forEach((k, i) => { const Fm = SX[k]; Fm.fade = 1; const yawG = Math.atan2(GUARD0[0] - fam[k][0], GUARD0[1] - fam[k][1]);
        const talk = k === 'dad' ? tsWin(T, T4.told - 0.3, T4.told, T4.shock, T4.shock + 0.4) : 0;
        if (k === 'dad' && T < T4.panic) { Fm.pointT = tsV(...(() => { const [x, z] = tsAt(0, -0.2); return [x, TS.SEA + 0.03, z]; })()); Fm.pointI = 0; }
        tsGo(Fm, up(fam[k], i), T, dt, T < T4.panic ? yawG : YAW_SEA + 0.3, { walk: 0.6, run: 0.35 }, { talk, point: k === 'dad' ? 0.8 * tsWin(T, T4.told + 0.8, T4.told + 1.1, T4.shock - 0.3, T4.shock) : 0 });
        Fm.lookTo = 0; tsFace(Fm, T > T4.saw ? 'surprise' : 'focus'); });
      // 妈妈：还在前面的水边慢慢走
      { const Fm = SX.mum, [x0, z0] = MUM_WALK(99), k = tsC(T / 6); tsStand(Fm, tsLerp(x0, MUM4[0], k), tsLerp(z0, MUM4[1], k), k < 1 ? YAW_ON : YAW_SEA + 0.5, dt, k < 1 ? { walk: 0.35 } : {}); Fm.fade = 1; tsFace(Fm, T > T4.saw + 0.3 ? 'surprise' : 'smile'); }
      // 保安
      G.root.visible = true; G.fade = tsRk(T, 0, 0.5);
      const gk = [[T4.jump, ...GUARD0], [T4.rush + 1.0, ...GUARD_BEACH], [T4.panic + 3.2, ...GUARD_BEACH], [T4.panic + 4.0, 0.047, -0.052], [T4.panic + 5.4, 0.197, -0.052], [T4.panic + 6.4, ...HILL[3]]];
      const shock = tsWin(T, T4.shock - 0.1, T4.shock + 0.15, T4.shock + 1.0, T4.shock + 1.4), radio = tsWin(T, T4.radio0, T4.radio0 + 0.3, T4.radio1, T4.radio1 + 0.3), wave = tsWin(T, T4.rush + 0.9, T4.rush + 1.2, T4.panic + 3.0, T4.panic + 3.3);
      tsGo(G, gk, T, dt, T < T4.jump ? Math.atan2(TER[0] - GUARD0[0], TER[1] - GUARD0[1]) : YAW_SEA, { run: 0.7 }, { back: shock, hold: radio * 0.0, wave, cheer: 0.0 });
      // jumped into action 写的是立即行动。保安转身迈步，脚跟着地面。
      if (radio > 0.01) { G.root.updateMatrixWorld(true); poseArm(G, 0, poseV(-0.03 * G.H, 0.48 * G.H, 0.12 * G.H), poseV(-1, -1, 0), radio); }
      tsFace(G, T < T4.shock ? 'listen' : T < T4.jump ? 'surprise' : 'focus');
      SX.radio.visible = radio > 0.01 && G.root.visible; if (SX.radio.visible) { G.hand[0].updateMatrixWorld(true); SX.radio.position.copy(toTH(G.hand[0], 0, -0.012 * G.H, 0.006)); SX.radio.rotation.set(-0.3, G.root.rotation.y, 0, 'YXZ'); SX.mat.screen.emissiveIntensity = 1.4 * Math.max(0, Math.sin((T - T4.radio0) * 9)) * radio; }
      const blow = tsWin(T, T4.rush + 0.9, T4.rush + 1.0, T4.panic + 3.0, T4.panic + 3.2); SX.whistle.visible = blow > 0.01; if (blow > 0.01) { G.head.updateMatrixWorld(true); SX.whistle.position.copy(toTH(G.head, 0, -0.03 * G.H, 0.075 * G.H)); SX.whistle.rotation.set(0, G.root.rotation.y + Math.PI / 2, Math.PI / 2, 'YXZ'); }
    };
    // ── 第 5 段：Tilly was right!——妈妈最后一个从沙滩跑上来；水漫过沙滩、拍到酒店的那一刻，她到了高地上；高地上站满了人
    const MUM5 = () => [[T5.mum0, ...MUM4], [T5.mum0 + 1.8, 0.102, 0.175], [T5.mum0 + 3.4, ...HILLFOOT], [T5.hit, HILL[0][0] - 0.03, HILL[0][1] + 0.006]];
    const tsCrowdStand = (T, dt, look = 0) => {          // 高地上的人：站着，看着海
      const RS = RUNNERS(); for (const R of RS) { if (CUR === 'p5' && T < 4) {
          R.F.fade = 1; tsRunner(R, Math.max(0, T) + PARA_DATA.p4.words.at(-1).e, dt, SX.t); continue;
        }
        const [x, z] = R.to; R.F.fade = 1; tsStand(R.F, x, z, YAW_SEA + 0.35 + 0.2 * Math.sin(x * 50), dt, {}); R.F.lookTo = 0; tsFace(R.F, 'focus'); }
      for (const S of SX.swim) S.spl.forEach((B) => (B.m.visible = false)); for (const L of SX.lie) if (L.book) L.book.visible = false;
    };
    const tsP5 = (T, t, dt) => {
      const w = tsRk(T, 0, T5.hit); SEA.froth = 1; SEA.swash = 0; SEA.speed = 0.04; SEA.amp = 0.0065 * (1 - 0.6 * tsRk(T, T5.hit, T5.hit + 2));
      SEA.wallD = -0.15 + 0.34 * w; SEA.wall = 0.12 * (1 - tsRk(T, T5.hit - 2.6, T5.hit + 0.6)); SEA.lift = 0.021 * (1 - tsRk(T, 1, 5)); SEA.rise = 0.0031 + 0.0293 * tsRk(T, 4.2, T5.hit);
      SX.hitK = tsC((T - T5.hit + 0.15) / 1.6);
      tsCls(0); tsCrowdStand(T, dt); SX.whistle.visible = false; SX.radio.visible = false;
      const G = SX.guard; G.root.visible = true; G.fade = 1; tsStand(G, ...HILL[3], YAW_SEA + 0.3, dt, {}); tsFace(G, 'focus');
      const F = SX.tilly, H0 = HILL[0], hugK = tsWin(T, T5.hit + 0.1, T5.hit + 0.5, 99, 100), [mx, mz] = [H0[0] - 0.03, H0[1] + 0.006];
      tsStand(F, H0[0], H0[1], tsLerp(YAW_SEA, Math.atan2(mx - H0[0], mz - H0[1]), tsRk(T, T5.mum0 + 2, T5.mum0 + 3)), dt, { hug: hugK }); F.fade = 1; tsFace(F, T < T5.hit ? 'focus' : 'joy');
      tsStand(SX.dad, ...HILL[1], YAW_SEA + 0.2, dt, {}); tsStand(SX.holly, ...HILL[2], YAW_SEA + 0.2, dt, {}); for (const k of ['dad', 'holly']) { SX[k].fade = 1; tsFace(SX[k], T < T5.hit ? 'surprise' : 'smile'); }
      const Mm = SX.mum; Mm.fade = 1; const tr = tsGo(Mm, MUM5(), T, dt, Math.atan2(H0[0] - mx, H0[1] - mz), { run: 0.6, walk: 0.3 }, { hug: hugK }); tsFace(Mm, T < T5.hit ? 'surprise' : 'joy');
    };
    // ── 第 6 段：a single lesson——回忆里的教室在书页上淡淡地再亮一下，挨着高地上的人群；一个女孩救了一百多人
    const tsP6 = (T, t, dt) => {
      SEA.froth = tsLerp(1, 0.6, tsRk(T, 0, 2)); SEA.swash = 0; SEA.speed = tsLerp(0.04, 0.02, tsRk(T, 0, 2)); SEA.amp = 0.0026; SEA.wall = 0; SEA.lift = 0; SEA.rise = 0.0324; SX.hitK = 0;
      tsCrowdStand(T, dt); SX.whistle.visible = false; SX.radio.visible = false;
      const G = SX.guard; G.root.visible = true; G.fade = 1; tsStand(G, ...HILL[3], YAW_SEA + 0.3, dt, {}); tsFace(G, 'smile');
      const H0 = HILL[0], know = tsWin(T, T6.know, T6.know + 0.4, T6.save - 0.5, T6.save);
      tsStand(SX.tilly, H0[0], H0[1], YAW_SEA + 0.8 * know, dt, {}); SX.tilly.fade = 1; tsFace(SX.tilly, 'smile');
      tsStand(SX.mum, H0[0] - 0.03, H0[1] + 0.006, YAW_SEA + 0.4, dt, {}); tsStand(SX.dad, ...HILL[1], YAW_SEA + 0.2, dt, {}); tsStand(SX.holly, ...HILL[2], YAW_SEA + 0.2, dt, {}); for (const k of ['mum', 'dad', 'holly']) { SX[k].fade = 1; tsFace(SX[k], 'smile'); }
      const k = 0.85 * tsRk(T, T6.lesson - 0.3, T6.lesson + 0.8); tsCls(k); if (k > 0.003) tsClsPeople(T, dt, 0.6); tsBoard(1, 1, true);
    };
    
    const CLS_TOP = () => toTH(SX.cls, 0.01, 0.186, -0.04);
    const HILL_TOP = () => tsV(0.26, 0.365, -0.096);
    const PX = {
      p1: {
        anchors: {
          bal: () => tsTop(SX.tilly, 0.168),
          folk: (t) => /swimming/.test(t) ? toTH(SX.swim[0].F.head, 0, 0, 0).add(tsV(0, 0.063, 0))
            : /relaxing/.test(t) ? toTH(SX.lie[1].F.head, 0, 0, 0).add(tsV(0, 0.064, 0)) : tsTop(SX.dad, 0.05),
          chopin: (t) => (/coming/.test(t || '') ? (() => { const [x, z] = tsAt(0.12, -0.01); return tsV(x, TS.SEA + 0.06, z); })() : (() => { const [x, z] = tsAt(0.05, -0.16); return tsV(x, TS.SEA + 0.06, z); })()),
        },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', 50); look('bal', () => tsV(0, 0.05, 0)); } },          // 普吉岛的早上：海滩、海、酒店从书页上立起来
          { at: 4, run: () => { look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 19, run: () => { look('folk', () => tsV(0, 0.05, 0)); } },          // Everyone：沙滩上的人都在
          { at: 30, run: () => { auto2('folk', 'were swimming'); } },
          { at: 37, run: () => { auto2('folk', 'were relaxing'); } },
          { at: 45, run: () => { look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 53, run: () => { auto2('bal', 'noticed something strange'); } },          // 停步、转身看海
          { at: 56, run: () => { auto2('chopin', 'Thick white froth'); look('chopin', () => tsV(-0.2, TS.SEA, 0.05)); } },
          { at: 73, run: () => { auto2('chopin', 'coming in'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.25; }, () => { RIM.folk.to = 0.25; }, () => { RIM.bal.to = 0.35; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.chopin.to = 0.35; }],
      },
      p2: {
        anchors: { bal: () => tsTop(SX.tilly, 0.105), folk: () => tsTop(SX.dad, 0.05), chopin: (text) => {
          if (/explained/.test(text)) return toTH(SX.clsIn, -0.075, 0.17, -0.03);
          if (/waves/.test(text)) return toTH(SX.boardFace, 0.02, 0.065, 0);
          return CLS_TOP();
        } },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 3, run: () => { auto2('bal', 'remembered'); } },          // 愣住
          { at: 6, run: () => { auto2('chopin', 'Two weeks before'); look('chopin', () => SX.cls.position.clone().setY(0.05)); } },          // 两周前的教室从书页上升起
          { at: 13, run: () => { auto2('chopin', 'had explained'); } },
          { at: 21, run: () => { auto2('chopin', 'dangerous waves'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.chopin.to = 0.35; }],
      },
      p3: {
        anchors: { bal: () => tsTop(SX.tilly, 0.17), folk: (t) => (/alone/.test(t || '') ? tsTop(SX.mum, 0.05) : /hotel/.test(t || '') ? tsV(THT.cx, 0.29, THT.cz) : tsTop(SX.dad, 0.05)), chopin: () => { const [x, z] = tsAt(0.02, -0.18); return tsV(x, TS.SEA + 0.07, z); } },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 7, run: () => { auto2('bal', 'There’s going to be a big wave'); } },          // 指着海喊；远处的海面微微抬起
          { at: 19, run: () => { auto2('folk', 'didn’t believe her'); look('folk', () => tsTop(SX.dad, -0.06)); } },
          { at: 29, run: () => { auto2('bal', 'refused to take a single step'); look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 41, run: () => { auto2('folk', 'continue the walk alone'); look('folk', () => tsTop(SX.mum, -0.06)); } },
          { at: 51, run: () => { auto2('folk', 'returned to the hotel'); look('folk', () => tsV(TER[0], 0.05, TER[1])); } },
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.35; RIM.chopin.to = 0.25; }, () => { RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.35; }, () => { RIM.folk.to = 0.3; }],
      },
      p4: {
        anchors: { bal: () => tsTop(SX.tilly, 0.105), folk: (t) => (/screaming/.test(t || '') ? toTH(SX.lie[1].F.head, 0, 0, 0).add(tsV(0, 0.11, 0)) : /told/.test(t || '') ? tsTop(SX.dad, 0.11) : tsTop(SX.guard, 0.104)), chopin: () => { const [x, z] = tsAt(0.045, -0.16); return tsV(x, 0.323, z); } },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('folk', () => tsV(TER[0], 0.06, TER[1])); } },          // 回到酒店前的平台，保安在那儿
          { at: 6, run: () => { auto2('folk', 'told a security guard'); } },
          { at: 17, run: () => { auto2('folk', 'was shocked'); } },
          { at: 41, run: () => { tsSnd('whistle'); auto2('folk', 'rushed to get people off the beach'); look('folk', () => tsTop(SX.guard, -0.06)); } },          // 冲上沙滩、吹哨
          { at: 54, run: () => { auto2('folk', 'were screaming and running'); look('folk', () => tsV(0.25, 0.08, -0.05)); } },
          { at: 67, run: () => { tsSnd('roar'); auto2('chopin', 'a huge wall of water'); look('chopin', () => { const [x, z] = tsAt(0, -0.22); return tsV(x, 0.06, z); }); } },          // 水墙从左边立起来
        ],
        tableau: [() => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.25; RIM.chopin.to = 0.3; }],
      },
      p5: {
        anchors: { bal: () => tsTop(SX.tilly, 0.105), folk: (t) => (/no one/.test(t || '') ? HILL_TOP() : tsTop(SX.mum, 0.05)), chopin: () => { const [x, z] = tsHL(-0.05, THT.D / 2 + 0.03); return tsV(x, 0.29, z); } },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('bal', () => tsTop(SX.tilly, -0.05)); auto2('bal', 'Tilly was right!'); } },
          { at: 9, run: () => { auto2('folk', 'one of the last people'); look('folk', () => tsTop(SX.mum, -0.06)); } },
          { at: 26, run: () => { auto2('chopin', 'just as the water hit the hotel'); } },          // 水拍到酒店的那一刻，妈妈到了高地上
          { at: 37, run: () => { auto2('folk', 'no one on the beach died'); look('folk', () => tsV(0.27, 0.08, -0.06)); } },
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }],
      },
      p6: {
        anchors: { bal: () => tsTop(SX.tilly, 0.105), folk: () => HILL_TOP(), chopin: () => CLS_TOP() },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('folk', () => tsV(0.27, 0.08, -0.06)); } },
          { at: 6, run: () => { auto2('chopin', 'a single lesson'); look('chopin', () => SX.cls.position.clone().setY(0.05)); } },          // 回忆的教室再淡淡亮一下
          { at: 12, run: () => { auto2('folk', 'between life and death'); look('folk', () => tsV(0.27, 0.08, -0.06)); } },
          { at: 19, run: () => { auto2('bal', 'knowledge and quick thinking'); look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 28, run: () => { auto2('folk', 'save over 100 lives'); look('folk', () => tsV(0.27, 0.08, -0.06)); } },
        ],
        tableau: [() => { RIM.chopin.to = 0.3; RIM.folk.to = 0.25; }, () => { RIM.bal.to = 0.35; RIM.folk.to = 0.25; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = t; SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, tsSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      if (SX.on && SX.on === CUR) {
        const T = tNow(); ({ p1: tsP1, p2: tsP2, p3: tsP3, p4: tsP4, p5: tsP5, p6: tsP6 })[CUR](T, t, dt, dtR);
        for (const [i, row] of SX.farCrowd.entries()) {
          const arrival = CUR === 'p4' ? tsRk(T, 19 + i * 0.45, 21 + i * 0.45) : Number(CUR >= 'p5');
          row.visible = arrival > 0; row.material.opacity = arrival;
        }
        const k = tsSS(SX.placeK); for (const F of SX.all) F.root.scale.setScalar(Math.max(0.001, k * tsC(F.fade ?? 1)));
      }
      if (SX.place.visible) { tsSeaTick(t, Math.min(dt, 0.05)); const fl = tsRk(SEA.rise, 0.012, 0.03); SX.beachProps.scale.y = Math.max(0.001, 1 - fl); SX.beachProps.visible = fl < 0.999; }          // 水漫上来时，沙滩上的躺椅、伞没进水里
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto');
      const word = GW[GW.length - 1];
      if (text === 'noticed something strange') word.path = line(tsTop(SX.tilly, 0.012), word.path.getPoint(1)); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_VIZ = (name) => { SX.vz = name; };
    const LESSON_ENTS = () => {          // 画面里能点、能亮的东西
      const R = (L) => L.map((F) => F.root), cur = CUR, T = tNow(), after = (p, t) => cur > p || (cur === p && T >= t);
      return {
        tilly: [SX.tilly.root], family: R([SX.mum, SX.holly, SX.dad]), mum: [SX.mum.root], dad: [SX.dad.root], rest: R([SX.tilly, SX.dad, SX.holly]),
        everyone: R([...SX.family, ...SX.beach]), swimmers: R(SX.swim.map((S) => S.F)), relaxers: [...R(SX.lie.map((S) => S.F)), ...SX.lng], beach: [SX.landTop], sea: [SX.water, SX.waterCut],
        froth: SX.foamG.children.filter((g) => g.children[0].visible), waves: [SX.water], hotel: [SX.hotelWindow, SX.hotelRoof, SX.hotelBody], terrace: [SX.terrace],
        classroom: after('p2', 3.3) && SX.cls.visible ? [SX.cls] : [], teacher: SX.cls.visible ? [SX.teacher.root] : [], seabed: SX.cls.visible ? [SX.diagram[0]] : [], diagramSea: SX.cls.visible ? SX.diagram.slice(2) : [], board: SX.cls.visible ? [SX.diagram[3]] : [], memTilly: SX.cls.visible ? [SX.memTilly.root] : [],
        guard: cur >= 'p4' ? [SX.guard.root] : [], radio: [SX.radio], whistle: [SX.whistle], people: R(SX.crowd), crowd: [...R([SX.guard, ...SX.crowd, SX.dad, SX.mum, SX.holly]), ...SX.farCrowd],
        wall: SX.wallG.children.filter((g) => g.children[0].visible), wholeFamily: R(SX.family), impact: [SX.water, ...SX.splash.filter((b) => b.m.visible).map((b) => b.m)], hill: [SX.highGround], horizon: [SX.water, SX.waterCut],
      };
    };
