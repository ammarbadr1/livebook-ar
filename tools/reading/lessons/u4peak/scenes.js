    // ── Reaching New Heights（八下 Unit 4 Section B 1b）：珠穆朗玛峰。重做版，方案见 tools/reading/lessons/u4peak/方案-重做.md
    //   两个景，镜头不动，一片云海来回交接：
    //   景 A：从绒布冰川看北坡，整座山是主角（金字塔形、岩层条纹、黄带、大岩沟、旗云往左飘），前景乱石滩上站很大的人
    //   景 B：东北山脊顶段，只取动作发生的那一角：左边第二台阶的岩壁，中间第三台阶，右边峰顶雪脊；山脊从云海里升出来，云海就是底座
    //   1 北坡从书里升起，旗云拉开 → 云海涌起换到景 B：一个人踏上峰顶伸手摸天；两个人上来，一个到顶一个回头；雪暴横扫峰顶；冰镐上的温度计降到 –30；岩壁下的人喘气、落石；天说变就变
    //   2 换回景 A：旧脚印爬到第二台阶下就断了；“死亡之路”上雪雾倾泻下来；前景四个人站起来，冰镐一顿，朝山走去
    //   3 换到景 B：四人走到岩壁下；鸟飞不上去；人梯；屈银华打钢锥翻上去，贡布、王富洲顺着绳子上去，最后把刘连满拉上来；入夜，银河升起，三人摸黑上顶，国旗飘起来
    //   4 天亮，国旗沉进峰顶碎石；1975 年九人上顶立红觇标、潘多插杆量雪深；四个人扛梯子来，四节梯子扣上立到岩壁上；昼夜快速交替，一串人很快爬上梯子；2020 年八个人立新觇标，六道光汇上来
    //   5 风暴；两人到顶举臂，三人回头；一个人逆着下撤的人爬梯子；换回景 A：马洛里转身指向山，阳光从峰顶一路扫下北坡
    const LESSON_SKY = true;
    const SX = { pops: new Set(), movers: [], vz: null };
    const pkV = (x, y, z) => new V3(x, y, z);
    const pkInk = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const pkOff = (o) => { o.traverse((m) => { m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; }); return o; };
    const pkSm = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const pkN = (x, z) => Math.sin(x * 31 + z * 17) * 0.5 + Math.sin(x * 67 - z * 41 + 1.3) * 0.3 + Math.sin(x * 113 + z * 97 + 2.1) * 0.2;
    const HP = 0.15;          // 人的身高（TH 单位）：两个景用同一个

    // ═════ 景 B：东北山脊顶段 ═════
    //   山脊从左（低）往右（高）走，越往右越靠后；第二台阶的岩壁朝左前方（法线 WN），岩壁下面一块雪平台；第三台阶一小堆岩块；峰顶一道窄雪脊，远侧挂雪檐
    const XS = -0.17, ZS = -0.03, LEDGE = 0.16, TOPY = 0.48, SUMX = 0.31, SUMZ = -0.13, SUMY = 0.57;
    const WNX = -0.6, WNZ = 0.8, WTX = 0.8, WTZ = 0.6;          // 岩壁的法线（朝左前方）和沿岩壁的方向
    const wS = (x, z) => -((x - XS) * WNX + (z - ZS) * WNZ);          // > 0：岩壁后面（上段）
    const wT = (x, z) => (x - XS) * WTX + (z - ZS) * WTZ;
    const wP = (s, t, y) => pkV(XS - WNX * s + WTX * t, y, ZS - WNZ * s + WTZ * t);          // 岩壁坐标 → TH
    const wXZ = (s, t) => { const p = wP(s, t, 0); return [p.x, p.z]; };
    const WYAW = Math.atan2(-WNX, -WNZ);          // 面朝岩壁
    const RZ = (x) => (x < XS ? ZS + 0.035 * pkSm(XS, -0.56, x) : x <= SUMX ? ZS + (SUMZ - ZS) * pkSm(XS + 0.02, SUMX, x) : SUMZ + 0.04 * pkSm(SUMX, 0.58, x));          // 山脊线
    const bLo = (x) => 0.13 + (LEDGE - 0.13) * pkSm(-0.56, XS - 0.08, x);
    const bUp = (x) => (x <= 0.27 ? TOPY + 0.012 * pkSm(XS, -0.04, x) + 0.035 * Math.exp(-(((x - 0.05) / 0.035) ** 2)) + (SUMY - 0.006 - TOPY - 0.012) * Math.pow(pkSm(0.08, 0.27, x), 1.8) : x <= 0.35 ? SUMY - 0.006 + 0.006 * Math.sin(((x - 0.27) / 0.08) * Math.PI) : SUMY - 0.006 - 0.28 * Math.pow(pkSm(0.35, 0.56, x), 0.8));          // 峰顶：一道窄而短的鱼脊形雪脊，两边陡落
    const pkHash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
    const pkVN = (x, z) => { const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz), a = pkHash(i, j), b = pkHash(i + 1, j), c = pkHash(i, j + 1), d = pkHash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };          // 值噪声 0…1
    const pkFbm = (x, z, o = 4) => { let s = 0, a = 0.5, f = 1; for (let k = 0; k < o; k++) { s += a * pkVN(x * f + k * 17.3, z * f - k * 9.1); f *= 2.03; a *= 0.5; } return s / (1 - 0.5 ** o); };
    const pkRidge = (x, z, o = 4) => { let s = 0, a = 0.5, f = 1; for (let k = 0; k < o; k++) { const n = pkVN(x * f + k * 5.1, z * f + k * 3.7); s += a * (1 - Math.abs(2 * n - 1)) ** 2; f *= 2.1; a *= 0.5; } return s / (1 - 0.5 ** o); };          // 一道道尖的岩脊 0…1
    const hB = (x, z) => {          // 景 B 任意一点的地面高度
      const s = wS(x, z), t = wT(x, z), w = pkSm(-0.002, 0.006, s) * pkSm(XS - 0.09, XS - 0.05, x), c = bLo(x) + (bUp(x) - bLo(x)) * w;
      const dz = z - RZ(x), hw = 0.013 + 0.008 * Math.exp(-(((x - SUMX) / 0.05) ** 2)) + 0.006 * Math.exp(-(((x - XS) / 0.05) ** 2)), base = 0.012; let h;
      if (dz > hw) { const a = dz - hw, f = 1 - pkSm(0, 0.15, a * (1 + 0.35 * (pkRidge(x * 13 + 0.3, 1.7, 3) - 0.5))), m = f * (1 - f) * 4, fine = pkRidge(x * 30, z * 9 + x * 4, 2); h = base + (c - base) * f + 0.018 * (fine - 0.5) * m * (c / 0.4); }          // 北壁：陡的岩壁，一道道竖着的岩脊（伸出来多少不一样），往下没进云海          // 北壁：一道道顺坡的岩脊和雪槽
      else if (dz < -hw) { const a = -dz - hw, f = Math.pow(1 - pkSm(0, 0.13, a), 1.2); h = base + (c - base) * f + 0.01 * (pkFbm(x * 25, z * 25, 3) - 0.5) * f * (1 - f) * 4; }
      else h = c + 0.004 * (pkFbm(x * 60, z * 60, 2) - 0.5) * (1 - pkSm(0.2, 0.3, x));
      const lw = pkSm(-0.15, -0.115, s) * (1 - pkSm(-0.003, 0.0, s)) * (1 - pkSm(0.065, 0.09, Math.abs(t)));          // 岩壁下的雪平台
      if (lw > 0) h = Math.max(h, h + (LEDGE - h) * lw);
      h = base + (h - base) * (1 - pkSm(-0.47, -0.57, x)) * (1 - pkSm(0.47, 0.58, x));
      return Math.max(h, base);
    };
    const SNOW = new THREE.Color(0xf2f4f6), ROCK = new THREE.Color(0x8b8f95), ROCK2 = new THREE.Color(0x9a9ea3), BAND = new THREE.Color(0xb39d76), LOWR = new THREE.Color(0x5a5550), TC = new THREE.Color();
    const pkFacets = (fy, x0, x1, z0, z1, nx, nz, colorOf) => {          // 粗网格、一面一个颜色：平涂画风里每一面是一块干净的色块
      const g0 = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); g0.rotateX(-Math.PI / 2); g0.translate((x0 + x1) / 2, 0, (z0 + z1) / 2); const p0 = g0.attributes.position;
      for (let i = 0; i < p0.count; i++) { const x = p0.getX(i), z = p0.getZ(i); p0.setY(i, fy(x, z)); }
      const g = g0.toNonIndexed(); g.computeVertexNormals(); const p = g.attributes.position, uv = g.attributes.uv, col = new Float32Array(p.count * 3), A = new V3(), B = new V3(), C = new V3(), N = new V3();
      for (let f = 0; f < p.count; f += 3) { A.fromBufferAttribute(p, f); B.fromBufferAttribute(p, f + 1); C.fromBufferAttribute(p, f + 2); N.subVectors(C, B).cross(B.clone().sub(A)).normalize(); if (N.y < 0) N.negate();
        colorOf((A.x + B.x + C.x) / 3, (A.y + B.y + C.y) / 3, (A.z + B.z + C.z) / 3, N, TC); for (let k = 0; k < 3; k++) TC.toArray(col, (f + k) * 3); }
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + 0.5, p.getY(i) / 0.62);
      g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
    };
    const pkFieldB = () => pkFacets(hB, -0.56, 0.57, -0.345, 0.255, 120, 64, (x, y, z, n, out) => {          // 上部岩多（岩层上斜着的积雪条纹），中间一截黄带，下部雪多、只在陡的岩脊上露岩
      const by = y + 0.1 * x, sb = y + 0.3 * x, dz = z - RZ(x), streak = pkVN(sb * 30, x * 2.5 + 0.5) * 0.6 + 0.4 * pkVN(x * 16, z * 16), nn = pkVN(x * 50, z * 50) - 0.5; let snowy;
      if (y < 0.1) snowy = true;
      else if (x > 0.12 && by > 0.42) snowy = n.y > 0.55 + 0.15 * nn || streak > 0.58;          // 峰顶雪坡：陡处露出几道岩
      else if (dz <= 0.02) snowy = n.y > 0.62 + 0.15 * nn;
      else if (by > 0.31) snowy = n.y > 0.68 + 0.15 * nn || streak > 0.62;
      else if (by > 0.21) snowy = n.y > 0.78 || streak > 0.8;
      else snowy = !(n.y < 0.5 + 0.12 * nn && pkVN(x * 30, z * 12) > 0.42);
      if (snowy) { out.copy(SNOW); return; }
      out.copy(dz > 0.02 && by > 0.21 && by <= 0.31 ? BAND : streak > 0.4 ? ROCK2 : ROCK); });
    const pkFieldA = () => pkFacets(hA, -0.56, 0.56, -0.57, 0.03, 168, 90, (x, y, z, n, out) => {          // 照绒布冰川看过去的北坡：北壁是灰褐的岩面，岩层上一道道斜的积雪；峰顶下一道黄褐的黄带；两侧山脊、雪沟、峰顶、山脚冰川雪多
      const dx = x - SAX, dz = z - SAZ, nF = SAY - (0.1 * dx + 1.85 * dz), onN = nF <= Math.min(SAY + eG(dx) + 0.32 * dz, SAY - 1.15 * dx + 0.3 * dz) + 0.01;
      const by = y + 0.12 * dx, sb = y + 0.3 * dx, streak = pkVN(sb * 46, x * 1.6 + 2.3) * 0.75 + 0.25 * pkVN(x * 22, z * 22), gl = hAg(x, z), nn = pkVN(x * 45, z * 45) - 0.5; let snowy;
      if (y > 0.555 || y < 0.07 || gl > 0.35) snowy = true;
      else if (!onN) snowy = n.y > 0.5 + 0.15 * nn || streak > 0.5;
      else if (by >= 0.52) snowy = n.y > 0.8 || streak > 0.74;          // 黄带以上的峰顶金字塔：灰黑岩面，只有几道细的积雪
      else if (by > 0.47) snowy = n.y > 0.85 || streak > 0.86;          // 黄带
      else if (by > 0.2) snowy = n.y > 0.72 + 0.12 * nn || streak > 0.6;          // 北坳组的岩面：一道道斜的积雪台阶
      else snowy = !(n.y < 0.46 + 0.1 * nn && pkVN(x * 26, z * 10) > 0.45);          // 山脚：雪多，只露几道岩脊
      if (snowy) { out.copy(SNOW); return; }
      out.copy(onN && by > 0.47 && by < 0.52 ? SBAND : by >= 0.52 ? SROCK2 : streak > 0.4 ? SLOW : SROCK); });
    const pkStone = (w, h, d, seed, j = 0.22) => { const g = new THREE.BoxGeometry(w, h, d, 2, 2, 2), p = g.attributes.position, m = Math.min(w, h, d) * j; const key = (x, y, z) => `${x.toFixed(4)},${y.toFixed(4)},${z.toFixed(4)}`, off = new Map();          // 一块不规则的岩块（边角错开，同一个点只挪一次，表面不开缝）
      for (let i = 0; i < p.count; i++) { const k = key(p.getX(i), p.getY(i), p.getZ(i)); if (!off.has(k)) { const n = off.size + seed * 13; off.set(k, [(pkHash(n, 1) - 0.5) * m * 2, (pkHash(n, 2) - 0.5) * m * 1.4, (pkHash(n, 3) - 0.5) * m * 2]); } const o = off.get(k); p.setXYZ(i, p.getX(i) + o[0], p.getY(i) + o[1], p.getZ(i) + o[2]); }
      g.computeVertexNormals(); return g; };
    const pkWall = () => {          // 第二台阶最上面那道近乎垂直的岩壁：一层层不规则的岩层，左边一道裂缝，顶上积雪
      const g = new THREE.Group(), a = pkInk(M(0x8a8e94, 0.95, { flatShading: true })), b = pkInk(M(0x9a9ea3, 0.95, { flatShading: true })), dk = pkInk(M(0x2a2c30, 0.9)), sn = pkInk(M(0xf2f4f6, 0.9, { flatShading: true })); SX.wallMats = [a, b, dk, sn];
      g.position.set(XS, 0, ZS); g.rotation.y = Math.atan2(WNX, WNZ);
      const Hh = TOPY - LEDGE + 0.01; mesh(new THREE.BoxGeometry(0.14, Hh, 0.06), dk, g, 0, LEDGE - 0.03 + Hh / 2, -0.045);          // 里面的芯（缝里看见的暗处）
      for (let i = 0, y = LEDGE - 0.01; y < TOPY - 0.01; i++) { const hh = 0.04 + 0.022 * pkHash(i, 7), w = 0.15 + 0.045 * pkHash(i, 8), hh2 = Math.min(hh, TOPY + 0.004 - y);
        const sl = mesh(pkStone(w, hh2, 0.075, i + 3, 0.16), i % 3 === 1 ? b : a, g, 0.014 * (pkHash(i, 9) - 0.5) * 2, y + hh2 / 2, -0.03 + 0.012 * (pkHash(i, 10) - 0.3)); sl.rotation.y = 0.07 * (pkHash(i, 11) - 0.5);
        if (pkHash(i, 12) > 0.45 && y > LEDGE + 0.05) mesh(pkStone(w * 0.5, 0.008, 0.02, i + 40, 0.3), sn, g, (pkHash(i, 13) - 0.5) * 0.08, y + hh2 + 0.002, 0.004);          // 岩层突出的地方积着一点雪
        y += hh2 + 0.003; }
      mesh(new THREE.BoxGeometry(0.008, TOPY - LEDGE - 0.06, 0.02), dk, g, -0.035, (TOPY + LEDGE) / 2 - 0.01, 0.006);          // 左边的裂缝（1960 年从这里上去）
      mesh(pkStone(0.16, 0.012, 0.08, 61, 0.3), sn, g, 0, TOPY + 0.004, -0.035);          // 顶上的雪
      [[-0.1, LEDGE + 0.025, 0.012, 0.06, 0.05], [0.1, LEDGE + 0.02, 0.0, 0.055, 0.04], [-0.09, TOPY - 0.07, -0.012, 0.05, 0.06], [0.095, TOPY - 0.12, -0.01, 0.045, 0.07]].forEach(([x, y, z, w, h], i) => { const r = mesh(pkStone(w, h, 0.06, 80 + i), i % 2 ? a : b, g, x, y, z - 0.02); r.rotation.set(0.08 * i, 0.3 * (i - 1.5), 0.06); });          // 两侧的碎块
      return g;
    };
    const pkRocks = (list, mats) => { const g = new THREE.Group(); list.forEach(([x, z, w, h, d, r], i) => { const y = hB(x, z); const b = mesh(pkStone(w, h * 0.7, d, 100 + i, 0.25), mats[i % mats.length], g, x, y + h * 0.18, z); b.rotation.set(0.12 * Math.sin(i * 1.7), r, 0.15 + 0.1 * Math.cos(i * 2.1)); }); return g; };          // 山脊上一块块斜着的层状岩块
    const pkCap = () => {          // 峰顶：一道窄雪脊，远侧（康雄壁一侧）挂着几块雪檐
      const g = new THREE.Group(), m = pkInk(M(0xf6f7f8, 0.9, { flatShading: true })); SX.capMats = [m];
      const c = mesh(pkStone(0.11, 0.03, 0.05, 7, 0.3), m, g, SUMX, SUMY - 0.014, SUMZ - 0.004); c.rotation.y = 0.12;
      [[-0.07, -0.032, 0.06], [-0.02, -0.036, 0.07], [0.04, -0.034, 0.06], [0.09, -0.03, 0.05]].forEach(([dx, dz, w], i) => { const x = SUMX + dx, l = mesh(pkStone(w, 0.018, 0.03, 20 + i, 0.3), m, g, x, hB(x, SUMZ + dz + 0.02) - 0.004, SUMZ + dz); l.rotation.set(-0.35, 0.1 * i, 0); });          // 雪檐朝远处探出去
      return g;
    };
    const pkPeaks = () => { const g = new THREE.Group(); [[-0.42, -0.5, 0.13, 0.13], [0.02, -0.55, 0.1, 0.12], [0.52, -0.5, 0.16, 0.13]].forEach(([x, z, h, r], i) => {          // 远处云海里冒出来的几座雪峰（环境：淡、不描线）
        const geo = new THREE.ConeGeometry(r, h, 7, 3); const p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y < h / 2 - 1e-4) { p.setX(k, p.getX(k) * (1 + 0.18 * Math.sin(k * 1.7 + i))); p.setZ(k, p.getZ(k) * (1 + 0.18 * Math.cos(k * 2.3 + i))); } } geo.computeVertexNormals();
        const m = envM(0xbfc7d0, 0.95, { flatShading: true }); m.userData.far = true; const c = mesh(geo, m, g, x, h / 2, z); c.rotation.y = i; c.raycast = () => {}; c.userData.noOutline = true; }); return g; };
    const pkNightTex = () => canvasTex(1024, 640, (c, w, h) => {          // 夜空：一片水彩刷出来的深蓝（四边晕开），星星，银河从左下斜着升到峰顶上方（人马座刚过正南，高约 33 度）
      let sd = 7; const rnd = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
      const blob = (cx, cy, rx, ry, a) => { const g = c.createRadialGradient(cx, cy, 0, cx, cy, 1); g.addColorStop(0, `rgba(26,36,60,${a})`); g.addColorStop(0.7, `rgba(28,38,62,${a * 0.85})`); g.addColorStop(1, 'rgba(30,40,64,0)'); c.save(); c.translate(cx, cy); c.scale(rx, ry); c.translate(-cx, -cy); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 1, 0, 7); c.fill(); c.restore(); };
      for (let i = 0; i < 30; i++) blob(w * (0.3 + 0.4 * rnd()), h * (0.3 + 0.4 * rnd()), w * (0.12 + 0.08 * rnd()), h * (0.16 + 0.1 * rnd()), 0.45);          // 一块块叠出来的深蓝，边上自然晕开
      c.save(); c.translate(w * 0.66, h * 0.36); c.rotate(-0.62);          // 银河：一条细细的星尘带，中间亮、有暗带
      for (let i = 0; i < 2400; i++) { const x = (rnd() - 0.5) * w * 0.95, y = (rnd() + rnd() + rnd() - 1.5) * 34, core = Math.exp(-(((x + 30) / 200) ** 2)), fade = Math.exp(-((x / (w * 0.42)) ** 4)); c.fillStyle = `rgba(222,228,244,${(0.04 + 0.08 * core) * fade})`; c.beginPath(); c.arc(x, y, 3 + rnd() * 9 * (0.4 + core), 0, 7); c.fill(); }
      for (let i = 0; i < 900; i++) { const x = (rnd() - 0.5) * w * 0.9, y = (rnd() + rnd() - 1) * 26, fade = Math.exp(-((x / (w * 0.4)) ** 4)); c.fillStyle = `rgba(255,252,240,${0.6 * fade})`; c.fillRect(x, y, 1.4, 1.4); }
      for (let i = 0; i < 40; i++) { const x = (rnd() - 0.5) * w * 0.7, y = (rnd() - 0.5) * 10; c.fillStyle = 'rgba(22,30,50,0.35)'; c.beginPath(); c.ellipse(x, y, 20 + rnd() * 40, 2 + rnd() * 4, 0, 0, 7); c.fill(); } c.restore();
      for (let i = 0; i < 420; i++) { const x = rnd() * w, y = rnd() * h, d = Math.hypot((x - w * 0.5) / (w * 0.4), (y - h * 0.48) / (h * 0.38)); if (d > 1) continue; const r = rnd() < 0.06 ? 2.2 : 0.6 + rnd() * 1.0; c.fillStyle = `rgba(255,250,236,${(0.5 + 0.5 * rnd()) * (1 - d * d)})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    });
    const pkSetB = () => {
      const g = new THREE.Group(), fm = pkInk(M(0xffffff, 0.92, { vertexColors: true, flatShading: true })); SX.fieldBM = fm;
      SX.fieldB = mesh(pkFieldB(), fm, g); SX.wall = pkWall(); g.add(SX.wall);
      const ra = pkInk(M(0x878b91, 0.95, { flatShading: true })), rb = pkInk(M(0x969a9f, 0.95, { flatShading: true })); SX.rockMats = [ra, rb];
      SX.third = pkRocks([[0.035, RZ(0.035), 0.05, 0.05, 0.045, 0.3], [0.065, RZ(0.065) + 0.01, 0.045, 0.06, 0.04, -0.2], [0.09, RZ(0.09) - 0.008, 0.04, 0.04, 0.04, 0.5], [0.05, RZ(0.05) + 0.03, 0.035, 0.03, 0.03, 0.1], [0.075, RZ(0.075) - 0.025, 0.04, 0.045, 0.035, -0.4]], [ra, rb]); g.add(SX.third);          // 第三台阶：一小堆块状岩石
      g.add(pkRocks([[-0.46, RZ(-0.46), 0.04, 0.03, 0.03, 0.2], [-0.38, RZ(-0.38) + 0.01, 0.035, 0.035, 0.03, -0.3], [-0.31, RZ(-0.31) - 0.006, 0.03, 0.025, 0.03, 0.6], [-0.03, RZ(-0.03) + 0.006, 0.04, 0.03, 0.035, 0.2], [0.17, RZ(0.17) + 0.005, 0.035, 0.03, 0.03, -0.2]], [rb, ra]));
      SX.cap = pkCap(); g.add(SX.cap); g.add(pkPeaks());
      SX.sea = pageBase({ rx: 0.62, rz: 0.38, rise: 0.35, h: (x, z) => 0.1 + 0.01 * Math.sin(x * 23 + 1) * Math.sin(z * 19) + 0.007 * Math.sin(x * 51 - z * 37), wob: 0.12, seed: 3, color: 0xeef1f5, wash: 0xdfe5ec }); SX.sea.position.set(0, 0, 0.0); g.add(SX.sea);          // 云海：景 B 的底座
      SX.seaPuffs = Array.from({ length: 12 }, (_, i) => { const s = pkPuff(0.55); s.userData.p = pkV(-0.55 + ((i * 0.618) % 1) * 1.1, 0.11 + ((i * 0.38) % 1) * 0.04, 0.0 + ((i * 0.754) % 1) * 0.2); s.userData.r = 0.12 + ((i * 0.29) % 1) * 0.1; return s; });          // 云海边上几团软的
      const crest = (x0, x1, n, dy = 0.004) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return pkV(x, hB(x, RZ(x)) + dy, RZ(x)); });
      { const skip = [[-0.49, -0.43], [-0.41, -0.35], [-0.34, -0.28], [-0.065, 0.005], [0.0, 0.125], [0.14, 0.2], [0.21, 0.43]], runs = []; let cur = [];          // 山脊的墨线：在岩块、峰顶雪檐那几段断开（不穿过它们）
        for (let x = -0.53; x <= 0.56; x += 0.008) { const off = (x > XS - 0.13 && x < XS + 0.11) || skip.some(([a0, a1]) => x > a0 && x < a1); if (off) { if (cur.length > 2) runs.push(cur); cur = []; } else cur.push(x); } if (cur.length > 2) runs.push(cur);
        for (const r of runs) g.add(inkLine(r.map((x) => pkV(x, hB(x, RZ(x)) + 0.004, RZ(x))))); }
      const sky = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.9), new THREE.MeshBasicMaterial({ map: pkNightTex(), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false })); sky.position.set(0, 0.42, -0.5); pkOff(sky); SX.nightSky = sky; g.add(sky);
      return g;
    };

    // ═════ 景 A：从绒布冰川看北坡 ═════
    //   金字塔：几个平面取最低（北壁朝我们，左边东北山脊，右边西山脊和平缓的西肩）；北壁压出一级级岩层（平处积雪，远看是斜条纹），挖两条雪沟（大岩沟、霍恩宾岩沟）
    const SAX = 0.0, SAY = 0.58, SAZ = -0.3;
    const eG = (dx) => (dx > -0.13 ? 1.05 * dx : -0.1365 + 0.4 * (dx + 0.13) + (dx < -0.4 ? 0.7 * (dx + 0.4) : 0));          // 东北山脊：峰顶下陡一段，然后是长而缓的东北肩，最左边再落下去
    const neZ = (dx) => SAZ - (eG(dx) + 0.1 * dx) / 2.17;          // 东北山脊线（北壁和东壁相交）
    const hAp = (x, z) => { const dx = x - SAX, dz = z - SAZ; return Math.min(SAY - (0.1 * dx + 1.85 * dz), SAY + eG(dx) + 0.32 * dz, SAY - 1.15 * dx + 0.3 * dz, SAY + 1.4 * dz); };
    const pkSeg = (x, z, ax, az, bx, bz) => { const vx = bx - ax, vz = bz - az, u = clamp01(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz)); return [Math.hypot(x - ax - vx * u, z - az - vz * u), u]; };
    const hAg = (x, z) => { const [d1, u1] = pkSeg(x, z, 0.06, -0.25, 0.16, -0.03), [d2, u2] = pkSeg(x, z, 0.02, -0.27, 0.09, -0.08), w1 = 0.014 * (0.8 + 0.5 * pkVN(z * 40, 3)); return Math.exp(-((d1 / w1) ** 2)) * Math.sin(Math.min(1, u1 * 1.15) * Math.PI * 0.85 + 0.25) + 0.7 * Math.exp(-((d2 / 0.009) ** 2)) * Math.sin(Math.min(1, u2 * 1.1) * Math.PI); };          // 两条雪沟：大岩沟、霍恩宾岩沟
    const hA = (x, z) => {
      const dx = x - SAX, dz = z - SAZ, nF = SAY - (0.1 * dx + 1.85 * dz), eF = SAY + eG(dx) + 0.32 * dz, wF = SAY - 1.15 * dx + 0.3 * dz; let h = Math.min(nF, eF, wF, SAY + 1.4 * dz);
      const sh = Math.min(0.3 - 0.2 * Math.max(0, x - 0.28), 0.3 - 1.7 * (z + 0.24), 0.3 + 1.2 * (z + 0.36)) * pkSm(0.1, 0.26, x); h = Math.max(h, sh);          // 西肩
      const dd = clamp01((SAY - h) / 0.5), body = dd * (1 - dd) * 4, edge = clamp01((Math.min(eF, wF) - nF) / 0.035), onN = nF <= h + 0.002 ? 1 : 0;
      const big = pkRidge(x * 9 + z * 1.5 + 0.7, z * 3.2, 3), rib = pkRidge(x * 24 + z * 4, z * 6.5, 2), fb = pkFbm(x * 28, z * 28, 3);
      h += (0.045 * (big - 0.5) + 0.02 * (rib - 0.55) + 0.01 * (fb - 0.5)) * body * (onN ? edge : 0.6);          // 北壁上顺坡的岩脊和沟
      h -= 0.016 * hAg(x, z) * onN;
      h *= (1 - pkSm(0.46, 0.56, Math.abs(x))) * (1 - pkSm(-0.47, -0.56, z));
      return Math.max(0.006, h);
    };
    const SROCK = new THREE.Color(0x6a6e74), SROCK2 = new THREE.Color(0x5e6268), SBAND = new THREE.Color(0xb09872), SLOW = new THREE.Color(0x6e6862);
    // （景 A 的北壁见 pkFieldA，和景 B 用同一个 pkFacets）
    const pkSunTex = () => { const t = canvasTex(4, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(0.58, '#000000'); gr.addColorStop(1, '#000000'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.colorSpace = THREE.NoColorSpace; return t; };          // 阳光：一条从上往下移的亮带
    const MORX = 0.0, MORZ = 0.12;
    const pkSetA = () => {
      const g = new THREE.Group(); SX.sunTex = pkSunTex(); SX.sunTex.offset.y = -0.6;
      const fm = pkInk(M(0xffffff, 0.92, { vertexColors: true, flatShading: true, emissive: 0xffd9a8, emissiveMap: SX.sunTex, emissiveIntensity: 0 })); SX.faceAM = fm;
      SX.faceA = mesh(pkFieldA(), fm, g);
      const cm = pkInk(M(0xf7f8f9, 0.9)); SX.capA = mesh(new THREE.ConeGeometry(0.03, 0.03, 6), cm, g, SAX, SAY - 0.012, SAZ); SX.capA.rotation.y = 0.4; SX.capAM = cm;          // 峰顶那一小块雪
      const glm = envM(0xdfe3e7, 0.9); { const geo = new THREE.PlaneGeometry(0.34, 0.16, 30, 12); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 0.008 + 0.006 * Math.sin(x * 40) * Math.cos(z * 30) * (1 - Math.abs(x) / 0.17)); p.setX(i, x * (0.6 + 0.4 * (0.5 - z / 0.16))); } geo.computeVertexNormals(); const gl = mesh(geo, glm, g, 0.07, 0, 0.03); gl.raycast = () => {}; gl.userData.noOutline = true; }          // 冰川舌
      SX.mor = pageBase({ rx: 0.58, rz: 0.15, h: (x, z) => 0.012 + 0.012 * Math.sin(x * 19 + 0.4) * Math.sin(z * 23 + 1) + 0.018 * Math.exp(-(((z + 0.01) / 0.03) ** 2)) * (0.6 + 0.4 * Math.sin(x * 9)), wob: 0.16, seed: 5, color: 0x958e82, wash: 0xe2ddd5 }); SX.mor.position.set(MORX, 0, MORZ); g.add(SX.mor);          // 前景的乱石滩（冰碛）：横向宽、纵向浅，中间一道石坎
      { const n = 70, im = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), envM(0x6e675e, 0.95, { flatShading: true }), n), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
        for (let i = 0; i < n; i++) { const a = ((i * 0.618) % 1) * Math.PI * 2, r = Math.sqrt((i * 0.382) % 1), x = Math.cos(a) * r * 0.5, z = Math.sin(a) * r * 0.13, s = 0.004 + 0.009 * ((i * 0.754) % 1); E.set(i, i * 2, i * 3); Q.setFromEuler(E); M4.compose(pkV(MORX + x, SX.mor.heightAt(x, z) + s * 0.4, MORZ + z), Q, pkV(s, s * 0.7, s)); im.setMatrixAt(i, M4); }
        im.raycast = () => {}; im.userData.noOutline = true; g.add(im); }          // 散着的石块
      const ridgePts = (fx, n) => Array.from({ length: n + 1 }, (_, i) => { const [x, z] = fx(i / n); return pkV(x, hA(x, z) + 0.004, z); });
      g.add(inkLine(ridgePts((u) => { const dx = -0.04 - 0.38 * u; return [SAX + dx, neZ(dx)]; }, 46)));          // 东北山脊
      g.add(inkLine(ridgePts((u) => { const dx = 0.04 + 0.21 * u; return [SAX + dx, SAZ + 0.4884 * dx]; }, 26)));          // 西山脊
      // 黄带不另描线：靠色块和岩层上斜着的积雪条纹认
      return g;
    };
    const hAw = (x, z) => SX.mor.heightAt(x - MORX, z - MORZ);          // 景 A 前景人站的高度

    // ═════ 人（引擎的身体，穿上羽绒服、背包） ═════
    const pkPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe6c4a0, 0.62), top = mk(o.top ?? 0x34405e, 0.85), legs = mk(o.legs ?? 0x2a2c34, 0.85), shoe = mk(o.shoe ?? 0x1c1a1a, 0.6);
      const P = body(H, { thigh: legs, shin: o.puttee != null ? mk(o.puttee, 0.85) : legs, foot: shoe, torso: top, upper: top, fore: top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.08 : 0.09);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      if (o.hat != null) { const hm = mk(o.hat, 0.85); hairCap(P, hm, 1.12); if (o.brim) { const b = mesh(new THREE.CylinderGeometry(0.085 * H, 0.085 * H, 0.008 * H, 16), hm, P.head, 0, 0.045 * H, -0.004 * H); void b; } }
      else hairCap(P, mk(o.hair ?? 0x231a14, 0.9), 1);
      if (o.hood != null) { const hd = mesh(new THREE.TorusGeometry(0.05 * H, 0.016 * H, 6, 14), mk(o.hood, 0.9), P.head, 0, 0.0, -0.005 * H); hd.rotation.x = 0.1; }          // 羽绒服的帽子圈
      if (o.pack != null) { const pm = mk(o.pack, 0.85); P.packM = mesh(new THREE.BoxGeometry(0.11 * H, 0.17 * H, 0.07 * H), pm, P.spine, 0, 0.21 * H, -0.08 * H); if (o.oxy) mesh(new THREE.CylinderGeometry(0.018 * H, 0.018 * H, 0.15 * H, 8), mk(0x8a8e94, 0.4), P.spine, 0.035 * H, 0.24 * H, -0.125 * H); }
      if (o.puff) mesh(new THREE.SphereGeometry(0.085 * H, 12, 8), top, P.spine, 0, 0.21 * H, 0.008 * H).scale.set(1.05, 1.3, 0.85);          // 鼓鼓的羽绒服
      if (o.scarf != null) mesh(new THREE.TorusGeometry(0.03 * H, 0.012 * H, 6, 12), mk(o.scarf, 0.85), P.spine, 0, 0.31 * H, 0).rotation.x = Math.PI / 2;
      if (o.axe) { const am = mk(0x3a3c40, 0.5); P.axe = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.006 * H, 0.006 * H, 0.42 * H, 5), am, P.axe, 0, -0.12 * H, 0); mesh(new THREE.BoxGeometry(0.16 * H, 0.02 * H, 0.012 * H), am, P.axe, 0.02 * H, 0.08 * H, 0); P.hand[1].add(P.axe); }
      if (o.lamp) { P.lamp = glowHalo(0.016, 0xfff0c8, 0); P.lamp.position.set(0, 0.03 * H, 0.06 * H); P.head.add(P.lamp); }          // 头灯（夜里冲顶）
      for (const m of mats) m.userData.inkFg = true;
      P.pz = {}; P.pk = {}; P.lookY = 0; P.lookTo = 0; P.baseY = 0;
      P.root.visible = false; P.root.scale.setScalar(0.001); TH.add(P.root); return P;
    };
    // ── 走、爬：沿着一串点走；地面上的点贴着现在这个景的地，两头都给了高度的一段是爬上去的（人朝着岩壁）
    const pkH = (x, z) => (SX.hf ? SX.hf(x, z) : 0);
    const pkPath = (pts) => {
      const out = [];
      for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], wall = a[2] != null && b[2] != null;
        if (wall) { const v = pkV(a[0], a[2], a[1]); v.wall = true; out.push(v); continue; }
        const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.006));
        for (let k = 0; k < n; k++) { const u = k / n, x = a[0] + (b[0] - a[0]) * u, z = a[1] + (b[1] - a[1]) * u; out.push(pkV(x, k === 0 && a[2] != null ? a[2] : pkH(x, z), z)); } }
      const L = pts[pts.length - 1]; out.push(pkV(L[0], L[2] ?? pkH(L[0], L[1]), L[1])); return out;
    };
    const pkGo = (F, pts, dur, d = 0, o = {}) => {          // o: face=[x,z]（到了以后转向）、steps（一点一点地）、then
      const P = pkPath([[F.root.position.x, F.root.position.z, F.climbY ?? undefined], ...pts]), cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + P[i].distanceTo(P[i - 1]));
      F.root.visible = true; F.mv = { P, cum, L: cum[cum.length - 1] || 1e-6, t: -d / dur, dur, ...o }; F.ride = null; F.climbY = undefined; if (!SX.movers.includes(F)) SX.movers.push(F);
    };
    const pkStand = (F, x, z, face, y) => { F.root.position.set(x, 0, z); F.baseY = y ?? pkH(x, z); F.mv = null; F.walking = F.climbing = false; F.ride = null; if (face) F.root.rotation.y = Math.atan2(face[0] - x, face[1] - z); F.sxYaw = null; };
    const pkTurn = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };
    const pkIn = (F, d = 0) => { F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; SX.pops.add(F); };          // 人长出来
    const pkOut = (F, d = 0) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / 0.4, out: true }; F.mv = null; SX.pops.add(F); };          // 人退场
    const pkPut = (F, x, z, face, d = 0, y) => { pkStand(F, x, z, face, y); if (!F.root.visible || F.sxPop?.out) pkIn(F, d); };
    const CAMV = [0, 1.4];          // 朝着镜头的方向

    // ═════ 道具 ═════
    const pkTherm = () => {          // 插在雪里的冰镐，镐头上挂着温度计：红柱从 0 降到 –30，玻璃上结霜
      const g = new THREE.Group(), tx = canvasTex(96, 300, (x, w, h) => { x.fillStyle = '#f4f2ec'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2a2a'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4); x.fillStyle = '#2a2a2a'; for (let i = 0; i <= 8; i++) { const y = 46 + i * 24; x.fillRect(i % 2 ? 58 : 50, y, i % 2 ? 14 : 22, 3); } x.font = 'bold 22px Georgia, serif'; x.textAlign = 'right'; x.textBaseline = 'middle'; ['0', '–10', '–20', '–30'].forEach((s, i) => x.fillText(s, 46, 46 + i * 48)); });
      const bm = pkInk(M(0xffffff, 0.8, { map: tx })); bm.userData.inkKeepTextures = true; const st = pkInk(M(0x3a3c40, 0.5)), glass = pkInk(M(0xe8ecef, 0.3)), red = pkInk(M(0xc8281e, 0.5)), cord = pkInk(M(0x6b5040, 0.8)); SX.thermMats = [bm, red, st];
      const shaft = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.15, 6), st, g, 0, 0.065, 0); shaft.rotation.z = 0.06;          // 冰镐
      mesh(new THREE.BoxGeometry(0.07, 0.01, 0.008), st, g, 0.0045, 0.142, 0);
      mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.02, 4), cord, g, 0.026, 0.13, 0.006);
      const card = joint(g, 0.026, 0.12, 0.006); SX.thermCard = card;
      mesh(new THREE.BoxGeometry(0.036, 0.11, 0.004), bm, card, 0, -0.055, 0);
      mesh(new THREE.CylinderGeometry(0.0034, 0.0034, 0.09, 8), glass, card, 0.008, -0.055, 0.004); mesh(new THREE.SphereGeometry(0.0058, 10, 8), red, card, 0.008, -0.103, 0.004);
      SX.thermCol = joint(card, 0.008, -0.099, 0.0045); mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.1, 6), red, SX.thermCol, 0, 0.05, 0); SX.thermCol.scale.y = 0.826;          // 红柱：0 度在 0.0826（刻度 46/300），–30 度在 0.0345
      SX.frost = mesh(new THREE.PlaneGeometry(0.04, 0.115), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), card, 0, -0.055, 0.008); pkOff(SX.frost);
      return g;
    };
    const pkFlag = () => {          // 国旗：竖起来，飘
      const g = new THREE.Group(), pole = pkInk(M(0xd8d4cc, 0.5)); mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.13, 6), pole, g, 0, 0.095, 0);          // 旗杆下半截插在雪里
      const tx = canvasTex(300, 200, (x, w, h) => { x.fillStyle = '#d0281f'; x.fillRect(0, 0, w, h); const star = (cx, cy, r, rot) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.38 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fillStyle = '#ffd83a'; x.fill(); }; star(50, 50, 30, 0); star(100, 20, 10, 0.6); star(120, 40, 10, 0.3); star(120, 70, 10, 0); star(100, 90, 10, -0.3); });
      const fm = pkInk(M(0xffffff, 0.7, { map: tx, side: THREE.DoubleSide })); fm.userData.inkKeepTextures = true; SX.flagMats = [fm, pole];
      const geo = new THREE.PlaneGeometry(0.1, 0.07, 12, 5); geo.translate(0.05, 0, 0); SX.flagGeo = geo; SX.flagX0 = Float32Array.from(geo.attributes.position.array);
      const f = mesh(geo, fm, g, 0.0018, 0.122, 0); f.castShadow = false; return g;
    };
    const LADS = 4, LADL = 0.088;          // 梯子：四节铝合金，每节 1.2 米
    const pkLadder = () => {
      const g = new THREE.Group(), m = pkInk(M(0xb9bdc3, 0.35, { metalness: 0.4 })); SX.ladderMats = [m]; SX.ladSec = [];
      for (let k = 0; k < LADS; k++) { const s = new THREE.Group(); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.004, LADL, 0.004), m, s, sx * 0.016, LADL / 2, 0); for (let i = 1; i <= 4; i++) mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.032, 5), m, s, 0, (i * LADL) / 4.4, 0).rotation.z = Math.PI / 2; g.add(s); SX.ladSec.push(s); }
      g.rotation.order = 'YXZ'; return g;
    };
    const pkMarker = (modern) => {          // 红色觇标：三条腿的金属架（1975 年约 3.5 米）；2020 年的顶上多一个卫星天线
      const g = new THREE.Group(), red = pkInk(M(0xc8281e, 0.55)), wh = pkInk(M(0xf2f0ea, 0.5)), mats = [red, wh], Hm = modern ? 0.16 : 0.19;
      for (let i = 0; i < 3; i++) { const j = joint(g, 0, Hm * 0.72, 0), a = (i / 3) * Math.PI * 2; j.rotation.set(0.32 * Math.cos(a), 0, 0.32 * Math.sin(a)); mesh(new THREE.CylinderGeometry(0.0022, 0.0022, Hm * 0.76, 5), red, j, 0, -Hm * 0.38, 0); }
      mesh(new THREE.CylinderGeometry(0.0024, 0.0024, Hm * 0.32, 5), red, g, 0, Hm * 0.86, 0);
      if (modern) { SX.dome = mesh(new THREE.SphereGeometry(0.012, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), wh, g, 0, Hm + 0.006, 0); mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.004, 14), wh, g, 0, Hm + 0.004, 0); }
      else { const b = mesh(new THREE.BoxGeometry(0.03, 0.03, 0.004), red, g, 0, Hm + 0.01, 0); b.rotation.z = Math.PI / 4; mesh(new THREE.BoxGeometry(0.014, 0.014, 0.005), wh, g, 0, Hm + 0.01, 0).rotation.z = Math.PI / 4; }
      g.userData.mats = mats; return g;
    };
    const pkPole = () => { const g = new THREE.Group(), m = pkInk(M(0x9a7a52, 0.8)); mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.11, 5), m, g, 0, 0.04, 0); g.userData.mats = [m]; return g; };          // 潘多量雪深的木杆
    const pkBoots = () => { const g = new THREE.Group(), m = pkInk(M(0x2a2420, 0.7)); for (const s of [-1, 1]) { const b = mesh(new THREE.BoxGeometry(0.012, 0.014, 0.024), m, g, s * 0.009, 0.007, 0); b.rotation.y = s * 0.3; } return g; };          // 屈银华脱下的高山靴
    const pkBird = () => { const g = new THREE.Group(), m = pkInk(M(0x1e1e22, 0.7)), y = pkInk(M(0xe0b020, 0.5)); mesh(new THREE.SphereGeometry(0.008, 8, 6), m, g).scale.set(1, 0.8, 2.2); mesh(new THREE.ConeGeometry(0.003, 0.01, 5), y, g, 0, 0, 0.02).rotation.x = Math.PI / 2; SX.wings = [];          // 高山红嘴鸦：黑身子、黄嘴
      for (const s of [-1, 1]) { const w = joint(g, s * 0.005, 0.002, 0); mesh(new THREE.BoxGeometry(0.036, 0.002, 0.013), m, w, s * 0.018, 0, 0); SX.wings.push(w); } SX.birdMats = [m, y]; g.visible = false; TH.add(g); return g; };
    const pkSoft = canvasTex(128, 128, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const pkPuff = (op = 0.6, col = 0xf4f6f8) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: pkSoft, color: col, transparent: true, opacity: 0, depthWrite: false })); s.userData.op = op; pkOff(s); s.visible = false; TH.add(s); return s; };
    const pkDots = (n, r, col, op = 1) => { const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(r, 0), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, toneMapped: false }), n); im.frustumCulled = false; pkOff(im); im.visible = false; TH.add(im); return im; };
    const pkM4 = new THREE.Matrix4(), pkS1 = new V3(1, 1, 1), pkQ0 = new THREE.Quaternion();
    // 景 A 上的旧路：从山脚往左上，沿北山脊、东北山脊爬到第二台阶下就断了
    const ROUTE = (() => { const pts = [], add = (x, z) => pts.push([x, z]); add(-0.2, 0.0); add(-0.27, -0.05); add(-0.33, -0.09); for (let i = 0; i <= 10; i++) { const dx = -0.4 + 0.23 * (i / 10); add(SAX + dx, neZ(dx) + 0.006); } return pts; })();
    const pkTracks = () => { const g = new THREE.Group(), m = pkInk(M(0x3a3d44, 0.9)); SX.trackM = m; SX.dash = [];
      const P = []; for (let i = 0; i < ROUTE.length - 1; i++) { const [ax, az] = ROUTE[i], [bx, bz] = ROUTE[i + 1], n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 0.012)); for (let k = 0; k < n; k++) { const x = ax + (bx - ax) * (k / n), z = az + (bz - az) * (k / n); P.push(pkV(x, hA(x, z) + 0.003, z)); } }
      P.forEach((p, i) => { const q = P[Math.min(P.length - 1, i + 1)], d = mesh(new THREE.BoxGeometry(0.0035, 0.0025, 0.007), m, g, p.x, p.y, p.z); d.lookAt(TH.localToWorld(q.clone())); d.visible = false; SX.dash.push(d); }); SX.dashP = P; return g; };

    // ═════ 取景 ═════
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 只取一次景；五段同一个取景，镜头不自己动
    const buildMore = () => {
      frameBox('stage', 0.0, 0.33, -0.1, 1.08, 0.6, 0.5, TH); frameBox('stageC', 0.0, 0.31, -0.02, 1.08, 0.62, 0.66, TH);
      const CH = ACT.chopin.mats, BA = ACT.bal.mats, FO = ACT.folk.mats, pc = (SX.pc = {});
      SX.A = pkSetA(); SX.B = pkSetB(); for (const G of [SX.A, SX.B]) { G.position.y = -0.62; G.visible = false; TH.add(G); }
      SX.aK = SX.aTo = SX.bK = SX.bTo = 0;
      FO.push(...SX.wallMats.slice(0, 2), SX.faceAM);
      pc.anchor = piece(new THREE.Group(), 0, 0, false);          // 台上有东西的记号：换段时引擎看它决定不清空
      pc.tracks = piece(pkTracks(), 0, 0, false); FO.push(SX.trackM);
      pc.therm = piece(pkTherm(), -0.4, RZ(-0.4) + 0.02, false); pc.therm.g.position.y = hB(-0.4, RZ(-0.4) + 0.02) - 0.004; pc.therm.g.rotation.y = 0.35; CH.push(...SX.thermMats);
      pc.flag = piece(pkFlag(), SUMX + 0.025, SUMZ + 0.018, false); pc.flag.g.position.y = SUMY - 0.002; pc.flag.g.rotation.y = 0.5; CH.push(...SX.flagMats);
      pc.ladder = piece(pkLadder(), 0, 0, false); CH.push(...SX.ladderMats);
      pc.mk75 = piece(pkMarker(false), SUMX + 0.035, SUMZ - 0.004, false); pc.mk75.g.position.y = SUMY - 0.008; CH.push(...pc.mk75.g.userData.mats);
      pc.mk20 = piece(pkMarker(true), SUMX + 0.035, SUMZ - 0.002, false); pc.mk20.g.position.y = SUMY - 0.008; CH.push(...pc.mk20.g.userData.mats);
      pc.pole = piece(pkPole(), SUMX - 0.095, SUMZ + 0.006, false); pc.pole.g.position.y = hB(SUMX - 0.095, SUMZ + 0.006) - 0.012; CH.push(...pc.pole.g.userData.mats);
      pc.boots = piece(pkBoots(), ...wXZ(-0.08, -0.06), false); pc.boots.g.position.y = LEDGE; pc.boots.g.rotation.y = 0.6;
      { const m = pkInk(M(0xc8ccd2, 0.3, { metalness: 0.5 })); SX.pitons = [0.12, 0.06].map((dy) => { const p = mesh(new THREE.BoxGeometry(0.012, 0.0025, 0.004), m, TH, 0, 0, 0); const q = wP(-0.006, -0.035, TOPY - dy); p.position.copy(q); p.rotation.y = Math.atan2(WNX, WNZ); p.visible = false; return p; }); }          // 屈银华打进裂缝的钢锥
      SX.beams = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0011, 1, 5), new THREE.MeshBasicMaterial({ color: 0xffe6b0, transparent: true, opacity: 0.8, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending })); m.visible = false; pkOff(m); TH.add(m); return m; });          // 六个交会点打到觇标上的光
      SX.bird = pkBird();
      SX.plume = Array.from({ length: 9 }, () => pkPuff(0.55)); SX.wisp = pkPuff(0.8); SX.storm = Array.from({ length: 8 }, () => pkPuff(0.6)); SX.drift = pkPuff(0.7); SX.breath = pkPuff(0.6);
      SX.cover = Array.from({ length: 50 }, (_, i) => { const s = pkPuff(0.97, 0xf1f3f6); const row = i % 5, u = ((i * 0.618) % 1); s.userData.p = pkV(-0.66 + u * 1.32, 0.04 + row * 0.1, 0.06 + ((i * 0.382) % 1) * 0.24 - row * 0.05); s.userData.r = 0.22 + ((i * 0.29) % 1) * 0.12 + row * 0.03; s.userData.d = ((i * 0.754) % 1) * 0.25; return s; });          // 换景的云：从书页涌起来盖住整个景
      SX.snow = pkDots(260, 0.0019, 0xffffff, 0.92); SX.snowP = Array.from({ length: 260 }, (_, i) => pkV(((i * 0.6180339) % 1) * 1.2 - 0.6, ((i * 0.381966) % 1) * 0.7, ((i * 0.7548776) % 1) * 0.6 - 0.35));
      SX.ava = pkDots(110, 0.0026, 0xf8f8f8, 0.95); SX.rocks = pkDots(6, 0.005, 0x4a4d52, 1); SX.rocks.material.opacity = 1;
      SX.rope = new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 1, 5), pkInk(M(0xb07a3a, 0.8))); SX.rope.visible = false; SX.rope.raycast = () => {}; SX.rope.userData.noFrame = true; TH.add(SX.rope); CH.push(SX.rope.material);
      // 人：1960 年的四个人（深色，没有一处红），第 1 段的“你”和登山者，1975 年九个人，后来的登山者，2020 年八个测量队员（压暗的砖红），一个往上爬的人，马洛里
      const P = (h, o) => pkPerson(h, o), H = HP;
      SX.liu = P(H * 1.05, { top: 0x2e3a52, legs: 0x262a32, hat: 0x3a3a40, hood: 0x6a6a6a, pack: 0x5a4a3a, oxy: true, puff: true });          // 刘连满：个子最高（消防员出身）
      SX.wang = P(H, { top: 0x3d4a3a, legs: 0x262a32, hat: 0x2a2a2e, hood: 0x6a6a6a, pack: 0x5a4a3a, oxy: true, puff: true, axe: true });          // 王富洲：突击组组长，橄榄绿，拿冰镐
      SX.qu = P(H * 0.98, { top: 0x50545c, legs: 0x2a2c32, hat: 0x3a3430, hood: 0x6a6a6a, pack: 0x5a4a3a, oxy: true, puff: true });          // 屈银华：灰
      SX.gongbu = P(H, { top: 0x5a3e30, legs: 0x262a32, hat: 0x3a2a22, hood: 0x6a6a6a, pack: 0x5a4a3a, oxy: true, puff: true, skin: 0xc89a78 });          // 贡布：深褐
      SX.t60 = [SX.liu, SX.wang, SX.qu, SX.gongbu];
      SX.you = P(H, { top: 0x3b4250, legs: 0x2a2c34, hat: 0x26282e, hood: 0x8a8a8a, pack: 0x4a5464, puff: true });          // 第 1 段：站上峰顶的“你”
      SX.c1 = [P(H, { top: 0x44506a, legs: 0x2a2c34, hat: 0x2a2a2e, pack: 0x6a5a48, puff: true, axe: true }), P(H * 0.97, { top: 0x6a5e4e, legs: 0x2a2c34, hat: 0x2a2a2e, pack: 0x4a4f5a, puff: true })];
      SX.t75 = [0x2f4f6e, 0x3a4a5a, 0x4a5a3a, 0x5a4a3a, 0x5a3a4a, 0x34404e, 0x4e4a3a, 0x3e3a4e, 0x48505a].map((c, i) => P(H * (i === 4 ? 0.93 : 0.97 + (i % 3) * 0.015), { woman: i === 4, top: c, legs: 0x262a32, hat: i % 3 ? 0x2a2a2e : 0x4a3a30, pack: 0x5a4a3a, puff: true, axe: i === 0 }));          // 1975 年九个人（第 5 个是潘多），两组绳队
      SX.flow = [0x3f5f78, 0x6f5a3a, 0x46604c, 0x5a4a62, 0x707070].map((c, i) => P(H * (0.96 + (i % 3) * 0.02), { top: c, legs: 0x2a2c34, hat: i % 2 ? 0x2a2a2e : 0x6a6a6a, pack: 0x4a4f5a, puff: true, lamp: true }));          // 后来的登山者（夜里戴头灯）
      SX.t20 = Array.from({ length: 8 }, (_, i) => P(H * (0.96 + (i % 3) * 0.02), { top: i % 2 ? 0x6e3b35 : 0x6a3832, legs: 0x2a2c34, hat: 0x2a2a2e, pack: 0x4a4f5a, puff: true }));          // 2020 年八个测量队员：红衣服压暗成砖红，只让觇标鲜红
      SX.lone = P(H, { top: 0x3a5068, legs: 0x2a2c34, hat: 0x2a2a2e, pack: 0x6a5a48, puff: true, axe: true });          // 第 5 段：逆着下撤的人往上爬的那个人
      SX.mal = P(H * 1.06, { top: 0x6e5a42, legs: 0x9a8b70, puttee: 0x4e4436, hat: 0x5a4a3a, brim: true, scarf: 0xd8d0c0, skin: 0xe8c8a8 });          // 马洛里：1920 年代的粗呢外套、绑腿、围巾、毡帽
      SX.all = [...SX.t60, SX.you, ...SX.c1, ...SX.t75, ...SX.flow, ...SX.t20, SX.lone, SX.mal];
      for (const F of SX.all) { BA.push(...F.mats); setFace(F, 'focus'); }
    };
    const ensurePaper = () => {};
    // ═════ 换景（云海交接） ═════
    //   SX.hand：{ to: 'A'|'B', t }。0–0.9 秒云从书页涌起盖住；0.75 秒旧景沉下、新景升起（都在云后面）；1.45 秒以后云落回去
    const handTo = (to) => { SX.hand = { to, t: 0 }; };
    const setNow = (k) => { SX.hand = null; SX.cur = k; SX.aK = SX.aTo = k === 'A' ? 1 : 0; SX.bK = SX.bTo = k === 'B' ? 1 : 0; SX.hf = k === 'A' ? hAw : hB; };          // 直接定在某个景（拖动、从段头重建时用）
    const growTo = (k) => { SX.cur = k; SX.aTo = k === 'A' ? 1 : 0; SX.bTo = k === 'B' ? 1 : 0; SX.hf = k === 'A' ? hAw : hB; };
    const pkReset = () => {          // 这一课自己的动画状态回到起点
      Object.assign(SX, { vz: null, hand: null, plumeK: 0, plumeTo: 0, windK: 0, windTo: 0, snowK: 0, snowTo: 0, colK: 1, colTo: 1, frostK: 0, frostTo: 0, trackK: 0, trackTo: 0, roadK: 0, roadTo: 0, sunK: 0, sunTo: 0,
        skyT: -1, upT: -1, fixT: -1, birdT: -1, quOn: 0, quOnTo: 0, ropeOn: null, ropeFrom: null, ladN: 0, ladNTo: 0, ladUp: 0, ladUpTo: 0, carryLad: null, avaT: -1, beamK: 0, beamTo: 0, stormT: -1, driftT: -1, breathT: -1, rocksT: -1, weatherT: -1, nightT: -1, lapseT: -1, flowT: -1, flowN: 0, seaY: 0, seaYTo: 0, pulseT: -1, liuRise: 0, liuRiseTo: 0, shake: 0, shakeTo: 0, flagFly: 0 });
      SX.bird.visible = false; SX.rope.visible = false; SX.snow.visible = false; SX.ava.visible = false; SX.rocks.visible = false; for (const b of SX.beams) b.visible = false; for (const p of SX.pitons) p.visible = false;
      for (const s of [...SX.plume, SX.wisp, ...SX.storm, SX.drift, SX.breath, ...SX.cover]) { s.visible = false; s.material.opacity = 0; }
      SX.thermCol.scale.y = 0.826; SX.frost.material.opacity = 0; SX.trackM.color.setHex(0x3a3d44); SX.trackM.userData.base?.setHex(0x3a3d44); for (const d of SX.dash) d.visible = false;
      SX.faceAM.emissiveIntensity = 0; SX.sunTex.offset.y = -0.6; SX.nightSky.material.opacity = 0;
      SX.sec = SX.ladSec; pkLadPose(0, 0);
    };
    const sxReset = () => {          // 从头读：人、景都收起来
      for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; F.mv = null; F.sxYaw = null; F.walking = F.climbing = false; F.ride = null; F.pz = {}; F.pk = {}; F.lookY = F.lookTo = 0; F.baseY = 0; F.pointT = null; F.poseRate = null; F.climbY = undefined; setFace(F, 'focus'); }
      SX.pops.clear(); SX.movers.length = 0; pkReset();
      SX.aK = SX.aTo = SX.bK = SX.bTo = 0; SX.cur = null; SX.hf = hB; for (const G of [SX.A, SX.B]) { G.visible = false; G.position.y = -0.62; }
      MEL.sTo = 0; MEL.aTo = 0; OBJ.plTo = 0;
    };
    const KEEP = { p1: [], p2: [], p3: [], p4: ['ladder'], p5: ['ladder'] };
    const KEEPF = { p4: () => SX.t60 };          // 换段时留在台上、由下一段自己带走的人
    const sceneTo = (key) => {          // 换段：景不动（下一段第一拍自己换），用不着的道具依次沉回去，人一个个退场
      const pc = SX.pc, keep = new Set([pc.anchor, ...(KEEP[key] || []).map((k) => pc[k])]), keepF = new Set(KEEPF[key] ? KEEPF[key]() : []);
      PIECES.forEach((P, i) => { if (!keep.has(P) && P.to > 0) sink(P, (i % 5) * 0.06); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      { let n = 0; for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) pkOut(F); for (const F of SX.all) { if (keepF.has(F)) continue; if (F.root.visible) pkOut(F, Math.min(0.4, 0.06 * n++)); else pkOut(F); } }
      Object.assign(SX, { vz: null, snowTo: 0, windTo: 0, beamTo: 0, quOnTo: 0, ropeOn: null, carryLad: null, trackTo: 0, frostTo: 0, sunTo: 0, flowT: -1 }); SX.rope.visible = false; SX.bird.visible = false; SX.ava.visible = false; for (const p of SX.pitons) p.visible = false;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const pkFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = pkFol(fn); SP.angTo = o.ang ?? 0.3; SP.Ito = 1.1 * (o.I ?? 0.8); };          // 一束暖光照着这一刻的主角
    const pkTop = (F, dy = 0.03) => toTH(F.root, 0, F.H + dy, 0);
    const SUMB = () => pkV(SUMX, SUMY, SUMZ), SUMA = () => pkV(SAX, SAY, SAZ);
    const pkStart = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; rise(SX.pc.anchor, 0); };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const pkFace = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.sxYaw = null; };
    const pkInstantProp = (P) => { rise(P, 0); P.t = 1; P.g.scale.set(P.s || 1, P.s || 1, P.s || 1); };
    // 梯子：n 节拉开了几节（0…4），up 立起来多少（0 平放在平台上 → 1 靠在岩壁上，刘连满站过的地方）
    const LADBASE = () => wP(-0.045, -0.01, LEDGE), LADLIE = () => wP(-0.085, -0.03, LEDGE + 0.004);
    const pkLadPose = (n, up) => { const g = SX.pc?.ladder?.g; if (!g) return; const k = ease(clamp01(up)), base = LADBASE(), lie = LADLIE();
      g.position.lerpVectors(lie, base, k); g.position.y += Math.sin(k * Math.PI) * 0.03; g.rotation.set(Math.PI / 2 * (1 - k) - 0.11 * k, WYAW + Math.PI + 0.9 * (1 - k), 0);
      SX.ladSec.forEach((s, i) => { const f = clamp01(n - i); s.visible = f > 0.001; s.position.y = i * LADL * (0.15 + 0.85 * ease(f)); s.scale.y = Math.max(0.001, 0.3 + 0.7 * ease(f)); }); };
    const LADTOP = () => wP(-0.016, -0.01, TOPY + 0.01);
    // 岩壁下、岩壁顶的位置
    const LG = (s, t) => [...wXZ(s, t)];
    const TOP = (s, t) => { const [x, z] = wXZ(s, t); return [x, z]; };
    const RIDGE = (x, dz = 0) => [x, RZ(x) + dz];
    const pkCl = (v) => { v.y = Math.min(v.y, 0.56); return v; };          // 飘出的短语别飘出画面上沿
    const PX = {
      p1: {
        anchors: { chopin: (t) => pkCl(/30/.test(t || '') ? toTH(SX.pc.therm.g, 0.03, 0.16, 0) : pkV(0.27, 0.48, -0.2)), bal: (t) => pkCl(/sky/.test(t || '') ? pkV(SUMX - 0.2, 0.56, SUMZ) : pkV(0.08, 0.5, -0.06)), folk: () => pkCl(wP(0.02, 0.0, TOPY + 0.12)) },
        beats: [
          { at: 0, run: () => { pkStart(); pkReset(); if (SX.cur !== 'A') { if (SX.cur) setNow('A'); else growTo('A'); } mood('day'); look('chopin', () => SUMA(), { ang: 0.5, I: 0.6 }); } },          // To most people：书页上晕开冷灰，乱石滩隆起，北坡升起
          { at: 3, run: () => { SX.plumeTo = 1; look('chopin', () => SUMA(), { ang: 0.32, I: 0.8 }); } },          // Mount Qomolangma：旗云从峰顶往左拉开
          { at: 6, run: () => { SX.driftT = 0; auto2('chopin', 'one of the greatest wonders'); } },          // one of the greatest wonders：一片云从右往左滑过北坡
          { at: 14, run: () => { handTo('B'); } },          // On the highest place on earth：云海涌起，换到景 B
          { at: 20, run: () => { const F = SX.you; pkPut(F, SUMX - 0.07, SUMZ + 0.02, [SUMX, SUMZ]); pkGo(F, [[SUMX - 0.01, SUMZ + 0.012]], 0.9, 0, { face: CAMV }); setFace(F, 'focus'); look('bal', () => pkTop(F, -0.05), { ang: 0.2, I: 0.9 }); } },          // you：一个登山者最后一步踏上峰顶
          { at: 22, run: () => { poseSet(SX.you, { up: 1 }); exprTo(SX.you, 'smile'); } },          // feel like：他直起身，抬头
          { at: 28, run: () => { poseSet(SX.you, { up: 1, touch: 1 }); exprTo(SX.you, 'joy'); SX.skyT = 0; auto2('bal', 'touch the sky'); } },          // touch the sky：伸出一只手，雪雾从指间吹过
          { at: 31, run: () => { SX.c1.forEach((F, i) => { pkPut(F, 0.12 + 0.04 * i, RZ(0.12 + 0.04 * i) + 0.012, [SUMX, SUMZ], 0.1 * i); poseSet(F, {}); setFace(F, 'focus'); }); poseSet(SX.you, { up: 0.3 }); look('bal', () => pkTop(SX.c1[0], -0.05), { ang: 0.3, I: 0.8 }); } },          // But only the best climbers：峰顶雪坡上又上来两个人
          { at: 33, run: () => { auto2('bal', 'the best climbers'); pkGo(SX.c1[0], [[0.2, RZ(0.2) + 0.012], [SUMX - 0.045, SUMZ + 0.024]], 2.2, 0, { face: CAMV }); pkGo(SX.c1[1], [[0.2, RZ(0.2) + 0.016]], 1.6, 0.3); } },          // reach the top：前一个踏上峰顶
          { at: 38, run: () => { setFace(SX.c1[1], 'sad'); poseSet(SX.c1[1], { bow: 1 }); pkGo(SX.c1[1], [[0.11, RZ(0.11) + 0.014]], 1.6, 0.4); exprTo(SX.c1[0], 'joy'); } },          // 最后一个停下，低头，转身往回走
          { at: 45, run: () => { SX.stormT = 0; for (const F of [SX.you, SX.c1[0]]) { poseSet(F, { crouch: 1, brace: 1 }); exprTo(F, 'focus'); pkTurn(F, F.root.position.x + 0.4, F.root.position.z + 0.2); } poseSet(SX.c1[1], { brace: 1 }); look('bal', () => SUMB(), { ang: 0.3, I: 0.8 }); } },          // survive the terrible conditions：雪暴横扫峰顶（高光）
          { at: 50, run: () => { rise(SX.pc.therm, 0); look('chopin', () => toTH(SX.pc.therm.g, 0.02, 0.1, 0), { ang: 0.2, I: 0.95 }); } },          // On the mountain：冰镐和温度计
          { at: 53, run: () => { SX.colTo = 0; for (const F of [SX.you, SX.c1[0]]) poseSet(F, { brace: 0.6 }); } },          // temperatures can fall：红柱往下掉
          { at: 57, run: () => { SX.frostTo = 1; auto2('chopin', '–30 degrees'); } },          // –30 degrees：玻璃上结霜
          { at: 59, run: () => { pkOut(SX.c1[1], 0); SX.flow.slice(0, 2).forEach((F, i) => { pkPut(F, -0.5 + 0.05 * i, RZ(-0.5 + 0.05 * i), [1, 0], 0.08 * i); poseSet(F, {}); setFace(F, 'focus'); pkGo(F, [RIDGE(-0.3), LG(-0.07 - 0.03 * i, -0.03 + 0.05 * i)], 1.5, 0.05 * i, { face: [XS, ZS - 0.1] }); }); look('bal', () => pkTop(SX.flow[0], -0.05), { ang: 0.25, I: 0.85 }); } },          // Climbers：两个人沿山脊走到岩壁下
          { at: 64, run: () => { poseSet(SX.flow[0], { pant: 1 }); exprTo(SX.flow[0], 'sad'); SX.breathT = 0; } },          // thin air：前面那个弯腰喘
          { at: 66, run: () => { poseSet(SX.flow[0], { up: 1 }); poseSet(SX.flow[1], { up: 1 }); exprTo(SX.flow[0], 'surprise'); SX.rocksT = 0; look('folk', () => wP(0, 0, TOPY - 0.1), { ang: 0.22, I: 1 }); } },          // high cliffs：仰头看岩壁，碎石掉下来
          { at: 69, run: () => { SX.weatherT = 0; auto2('folk', 'changeable weather'); look('chopin', () => SUMB(), { ang: 0.4, I: 0.7 }); } },          // changeable weather：云影压过来，暗下去，又被风吹开
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}],
      },
      p2: {
        anchors: { folk: (t) => pkCl(/1960/.test(t || '') ? pkV(-0.3, 0.36, -0.12) : pkV(-0.22, 0.52, -0.2)), chopin: () => pkCl(pkV(0.12, 0.3, -0.06)), bal: () => pkCl(pkTop(SX.wang, 0.05)) },
        beats: [
          { at: 0, run: () => { pkStart(); pkReset(); if (SX.cur !== 'B') setNow('B'); handTo('A'); mood('day'); SX.plumeTo = 0.8; look('chopin', () => SUMA(), { ang: 0.4, I: 0.6 }); } },          // 换段：山脊沉进云海，云退下，露出北坡
          { at: 0, run: () => { auto2('folk', 'Before 1960'); } },
          { at: 2, run: () => { rise(SX.pc.tracks, 0); SX.trackTo = 1; look('folk', () => pkV(-0.3, 0.3, -0.12), { ang: 0.45, I: 0.7 }); } },          // no one：旧脚印从山脚往上爬
          { at: 7, run: () => { look('chopin', () => SUMA(), { ang: 0.25, I: 0.85 }); } },          // reach the top：脚印到第二台阶下就断了；峰顶干干净净
          { at: 13, run: () => { SX.pulseT = 0; auto2('chopin', 'the northern side'); } },          // from the northern side：朝着我们这一面亮一下
          { at: 16, run: () => { SX.roadTo = 1; } },          // Mountain climbers even called that way：断掉的脚印连成一条暗线
          { at: 23, run: () => { SX.avaT = 0; auto2('folk', 'the “Death Road”'); look('folk', () => pkV(-0.25, 0.4, -0.2), { ang: 0.5, I: 0.7 }); } },          // “Death Road”：雪雾从峰顶沿着那条线倾泻下来（高光）
          { at: 25, run: () => { const xs = [[-0.27, 0.05], [-0.14, 0.06], [0.13, 0.055], [0.26, 0.05]]; [SX.liu, SX.wang, SX.qu, SX.gongbu].forEach((F, i) => { pkPut(F, xs[i][0], xs[i][1], [xs[i][0] * 0.4, -0.3], 0.1 * i); F.poseRate = 3; poseSet(F, { crouch: 1 }); }); look('bal', () => pkTop(SX.wang, -0.06), { ang: 0.3, I: 0.85 }); } },          // but a Chinese climbing team：石坎后面四个人
          { at: 27, run: () => { for (const F of SX.t60) poseSet(F, {}); } },          // 站起来
          { at: 30, run: () => { for (const F of SX.t60) { poseSet(F, { up: 1 }); exprTo(F, 'proud'); } poseSet(SX.wang, { up: 0.6, plant: 1 }); } },          // was determined：抬头望山，王富洲把冰镐往地上一顿
          { at: 31, run: () => { auto2('bal', 'determined to make the climb'); } },
          { at: 33, run: () => { SX.t60.forEach((F, i) => { F.poseRate = null; poseSet(F, {}); const [x, z] = [[-0.27, 0.05], [-0.14, 0.06], [0.13, 0.055], [0.26, 0.05]][i]; pkGo(F, [[x * 0.6, z - 0.05]], 2.4, 0.12 * i); }); } },          // to make the climb：迈步朝山走去
        ],
        tableau: [() => {}, () => {}],
      },
      p3: {
        anchors: { folk: (t) => pkCl(/8,600/.test(t || '') ? wP(0.02, 0.06, TOPY + 0.1) : wP(0.02, 0.0, TOPY + 0.1)), bal: (t) => pkCl(/birds/.test(t || '') ? wP(-0.05, 0.1, TOPY - 0.02) : pkTop(SX.qu, 0.05)), chopin: () => pkCl(SUMB().add(pkV(-0.02, 0.2, 0))) },
        beats: [
          { at: 0, run: () => { pkStart(); pkReset(); if (SX.cur !== 'A') setNow('A'); handTo('B'); mood('day'); } },          // 换段：云海涌起，景 A 沉下，景 B 升起
          { at: 4, run: () => { [SX.liu, SX.wang, SX.qu, SX.gongbu].forEach((F, i) => { const x0 = -0.5, d = 0.15 + 0.75 * i; pkPut(F, x0, RZ(x0), [1, 0], d); const goal = [LG(-0.04, -0.01), LG(-0.06, 0.04), LG(-0.085, -0.04), LG(-0.1, 0.02)][i]; pkGo(F, [RIDGE(-0.36), goal], 4.0 - 0.55 * i, d, { face: [XS + 0.1, ZS - 0.15] }); }); look('bal', () => pkTop(SX.liu, -0.05), { ang: 0.35, I: 0.8 }); } },          // climbers Liu …：四人结着绳从左边一个接一个走进来
          { at: 15, run: () => { auto2('folk', 'the Second Step'); look('folk', () => wP(0, 0, TOPY - 0.12), { ang: 0.3, I: 0.9 }); } },          // arrived at the Second Step
          { at: 18, run: () => { for (const F of SX.t60) { poseSet(F, { up: 1 }); F.lookTo = 0; } } },          // It was 8,600 metres：都抬头看岩壁
          { at: 20, run: () => { SX.seaYTo = -0.012; SX.plumeTo = 1; auto2('folk', '8,600 metres'); } },          // 云海压低，脚下的落差变大
          { at: 25, run: () => { for (const F of SX.t60) poseSet(F, {}); } },
          { at: 29, run: () => { SX.birdT = 0; } },          // so high：一只红嘴鸦贴着岩壁往上扑
          { at: 32, run: () => { look('bal', () => SX.bird.position.clone(), { ang: 0.3, I: 0.8 }); auto2('bal', 'even birds could not reach it'); } },          // could not reach it：扑不上去，翻身滑回云海
          { at: 38, run: () => { const L = SX.liu; pkStand(L, ...LG(-0.035, -0.01)); L.root.rotation.y = WYAW; L.poseRate = 3; poseSet(L, { crouch: 1, push: 1, lean: 0.4 }); exprTo(L, 'focus'); look('bal', () => pkTop(L, -0.04), { ang: 0.22, I: 0.95 }); } },          // Liu：面朝岩壁蹲下，额头抵着石头
          { at: 39, run: () => { rise(SX.pc.boots, 0); pkGo(SX.qu, [LG(-0.075, -0.02)], 0.5, 0, { face: [XS + 0.2, ZS - 0.27] }); const [lx, lz] = LG(-0.035, -0.01); pkGo(SX.wang, [[lx - 0.06, lz - 0.01]], 0.8, 0.2, { face: [lx, lz] }); pkGo(SX.gongbu, [[lx + 0.08, lz + 0.035]], 0.8, 0.3, { face: [lx, lz] }); } },          // allowed his teammates：屈银华脱下高山靴；王富洲、贡布站到两边扶住
          { at: 42, run: () => { poseSet(SX.wang, { push: 1 }); poseSet(SX.gongbu, { push: 1 }); } },
          { at: 43, run: () => { SX.quOnTo = 1; auto2('bal', 'step on his shoulders'); } },          // step on his shoulders：屈银华踩上肩，刘连满一点点站直（高光）
          { at: 47, run: () => { SX.quOnTo = 2; look('bal', () => pkTop(SX.qu, -0.03), { ang: 0.22, I: 0.95 }); } },          // Bit by bit：打钢锥，一点一点翻上去
          { at: 50, run: () => { look('bal', () => pkTop(SX.gongbu, -0.03), { ang: 0.25, I: 0.9 }); } },          // the climbers pulled themselves up：屈银华上去以后放下绳子，贡布、王富洲顺着绳子上去（计时见 sxUpdate 的 upT）
          { at: 57, run: () => { look('bal', () => pkTop(SX.liu, -0.03), { ang: 0.25, I: 0.9 }); } },          // and they made it past：最后把刘连满拉上来
          { at: 59, run: () => { auto2('folk', 'the Second Step'); } },
          { at: 63, run: () => { SX.ropeOn = null; SX.ropeFrom = null; for (const F of [SX.qu, SX.gongbu, SX.wang]) poseSet(F, {}); SX.nightT = 0; exprTo(SX.liu, 'sad');
              pkGo(SX.liu, [RIDGE(-0.06, 0.004), RIDGE(0.0, 0.02)], 1.8, 0, { face: [SUMX, SUMZ + 0.3], then: (F) => poseSet(F, { sit: 1 }) });
              pkGo(SX.gongbu, [RIDGE(0.1, 0.006), RIDGE(0.2, 0.01), [SUMX - 0.01, SUMZ + 0.014]], 3.4, 0.2, { face: CAMV }); pkGo(SX.qu, [RIDGE(0.1, 0.012), RIDGE(0.2, 0.016), [SUMX - 0.045, SUMZ + 0.022]], 3.5, 0.45, { face: CAMV }); pkGo(SX.wang, [RIDGE(0.1, 0.0), RIDGE(0.2, 0.004), [SUMX - 0.08, SUMZ + 0.026]], 3.6, 0.7, { face: CAMV }); look('bal', () => pkTop(SX.qu, -0.04), { ang: 0.4, I: 0.7 }); } },          // At 4:20 a.m.：天黑下来，银河升起；刘连满坐下，三人摸黑上顶（贡布在前）
          { at: 69, run: () => { poseSet(SX.gongbu, { raise: 1 }); look('chopin', () => SUMB().add(pkV(0, 0.08, 0)), { ang: 0.25, I: 1.0 }); auto2('chopin', 'the Chinese national flag'); } },          // the Chinese national flag：贡布举起旗杆
          { at: 72, run: () => { rise(SX.pc.flag, 0); SX.flagFly = 1; } },          // flew：国旗在峰顶展开、飘
          { at: 74, run: () => { poseSet(SX.gongbu, {}); for (const F of [SX.gongbu, SX.qu, SX.wang]) exprTo(F, 'joy'); } },
          { at: 79, run: () => { poseSet(SX.liu, { sit: 1, up: 1 }); exprTo(SX.liu, 'smile'); } },          // for the first time：远处刘连满抬头望峰顶
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}, () => {}],
      },
      p4: {
        anchors: { chopin: (t) => pkCl(/ladder|Ladder/.test(t || '') ? wP(-0.02, 0.0, TOPY + 0.06) : SUMB().add(pkV(0, 0.28, 0))), bal: () => pkCl(pkV(0.0, 0.62, -0.08)), folk: () => pkCl(wP(0.02, 0.0, TOPY + 0.1)) },
        beats: [
          { at: 0, run: () => { pkStart(); pkReset(); if (SX.cur !== 'B') setNow('B'); mood('dawn', 0.7); sink(SX.pc.flag, 0);
              SX.t60.forEach((F, i) => { if (F.root.visible && !F.sxPop?.out) { F.pz = {}; pkGo(F, [RIDGE(XS + 0.08, 0.0)], 1.4, 0.25 * i, { then: (G2) => pkOut(G2, 0) }); } }); look('chopin', () => SUMB(), { ang: 0.4, I: 0.6 }); } },          // 天亮：国旗沉进峰顶碎石，1960 年的人往左依次离开
          { at: 1, run: () => { mood('day', 1); } },          // In 1975：天大亮
          { at: 2, run: () => { SX.t75.forEach((F, i) => { const team = i < 4 ? 0 : 1, j = team ? i - 4 : i, x0 = 0.1 + 0.035 * j - team * 0.03, z0 = RZ(x0) + (team ? -0.012 : 0.014); pkPut(F, x0, z0, [SUMX, SUMZ], 0.06 * i); poseSet(F, {}); setFace(F, 'focus');
              const gx = SUMX - 0.11 + (team ? 0.028 * j : 0.03 * j), gz = SUMZ + (team ? -0.014 : 0.024) + (team ? 0 : 0.003 * j); pkGo(F, [[gx, gz]], 2.6 + 0.08 * j, 0.15 + 0.1 * j + team * 0.25, { face: CAMV }); }); look('bal', () => pkTop(SX.t75[4], -0.05), { ang: 0.3, I: 0.85 }); } },          // another Chinese team climbed to the top：两组绳队走上峰顶
          { at: 12, run: () => { rise(SX.pc.mk75, 0); rise(SX.pc.pole, 0.3); poseSet(SX.t75[4], { plant: 1 }); exprTo(SX.t75[4], 'focus'); look('chopin', () => SUMB().add(pkV(0, 0.08, 0)), { ang: 0.2, I: 1.0 }); } },          // to do research：立起红色觇标；潘多把木杆插进雪里
          { at: 14, run: () => { sink(SX.pc.pole, 0); sink(SX.pc.mk75, 0.2); SX.t75.forEach((F, i) => pkOut(F, 0.04 * i)); SX.windTo = 0.7; SX.snowTo = 0.25; SX.fixT = 0; look('bal', () => wP(-0.06, 0, LEDGE + 0.08), { ang: 0.3, I: 0.9 }); } },          // This time, they：四个人顶着风走到平台上，一人扛着折起来的梯子
          { at: 17, run: () => { SX.carryLad = null; poseSet(SX.t75[0], { crouch: 0.6 }); SX.ladNTo = 4; auto2('chopin', 'brought a ladder'); } },          // brought a ladder：四节梯子一节一节扣上（高光）
          { at: 20, run: () => { SX.ladUpTo = 1; poseSet(SX.t75[0], { push: 1 }); poseSet(SX.t75[1], { push: 1 }); look('chopin', () => wP(-0.04, -0.01, TOPY - 0.1), { ang: 0.22, I: 1.0 }); } },          // to the Second Step：梯子转起来，立到岩壁上
          { at: 24, run: () => { SX.t75.slice(0, 4).forEach((F, i) => pkOut(F, 0.06 * i)); SX.windTo = 0.3; SX.snowTo = 0; SX.lapseT = 0; } },          // Until 2007：天空开始快速昼夜交替
          { at: 26, run: () => { SX.flowT = 0; SX.flowN = 0; look('chopin', () => wP(-0.04, -0.01, TOPY - 0.1), { ang: 0.4, I: 0.85 }); } },          // almost all climbers ... used this “Chinese Ladder”：一个接一个很快地爬上梯子
          { at: 34, run: () => { auto2('chopin', 'the “Chinese Ladder”'); } },
          { at: 41, run: () => { auto2('bal', 'much faster'); } },
          { at: 43, run: () => { SX.flowT = -1; sink(SX.pc.mk75, 0); mood('dim', 1.2); SX.plumeTo = 1.6; SX.windTo = 0.6; SX.t20.forEach((F, i) => { const team = i % 2, j = i >> 1, x0 = 0.12 + 0.03 * j, z0 = RZ(x0) + (team ? -0.01 : 0.014); pkPut(F, x0, z0, [SUMX, SUMZ], 0.05 * i); poseSet(F, {}); setFace(F, 'focus'); pkGo(F, [[SUMX - 0.105 + 0.03 * j, SUMZ + (team ? -0.014 : 0.024)]], 2.2 + 0.1 * j, 0.6 + 0.12 * j + 0.06 * team, { face: CAMV }); }); look('bal', () => SUMB(), { ang: 0.3, I: 0.85 }); } },          // In 2020, a Chinese research team：八个人站上峰顶
          { at: 52, run: () => { rise(SX.pc.mk20, 0); poseSet(SX.t20[0], { hold: 1 }); poseSet(SX.t20[1], { hold: 1 }); } },          // to measure：立起新觇标，顶上装卫星天线
          { at: 54, run: () => { SX.beamTo = 1; look('chopin', () => SUMB().add(pkV(0, 0.12, 0)), { ang: 0.22, I: 1.0 }); } },          // its height：六道细光从云海下面一道道汇到觇标顶上
          { at: 55, run: () => { SX.pulseT = 0; auto2('chopin', '8,848.86 metres'); } },          // 8,848.86 metres：觇标顶上闪一下
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}],
      },
      p5: {
        anchors: { bal: (t) => pkCl(/there/.test(t || '') ? pkTop(SX.mal, 0.06) : /many/.test(t || '') ? pkTop(SX.flow[3], 0.05) : /risk|curiosity/.test(t || '') ? pkTop(SX.lone, 0.06) : pkTop(SX.flow[0], 0.05)), chopin: () => pkCl(SUMB().add(pkV(0, 0.2, 0))) },
        beats: [
          { at: 0, run: () => { pkStart(); pkReset(); if (SX.cur !== 'B') setNow('B'); pkInstantProp(SX.pc.ladder); SX.ladN = SX.ladNTo = 4; SX.ladUp = SX.ladUpTo = 1; mood('dim', 1.2); SX.windTo = 1; SX.snowTo = 1; SX.plumeTo = 2; SX.shakeTo = 1; SX.stormT = 0; look('chopin', () => SUMB(), { ang: 0.6, I: 0.6 }); } },          // Climbing Qomolangma is dangerous：风暴横扫山脊，梯子在风里晃
          { at: 4, run: () => { SX.windTo = 0.45; SX.snowTo = 0.25; SX.shakeTo = 0.3; mood('day', 1); SX.flow.slice(0, 2).forEach((F, i) => { const x0 = 0.16 + 0.04 * i; pkPut(F, x0, RZ(x0) + 0.012, [SUMX, SUMZ], 0.06 * i); poseSet(F, {}); setFace(F, 'focus'); pkGo(F, [[SUMX - 0.02 - 0.035 * i, SUMZ + 0.016 + 0.008 * i]], 1.5, 0.15 + 0.15 * i, { face: CAMV }); });
              SX.flow.slice(2, 5).forEach((F, i) => { pkPut(F, ...LG(-0.04 - 0.03 * i, -0.04 + 0.045 * i), [XS + 0.1, ZS - 0.15], 0.06 * i); poseSet(F, { up: 0.5 }); setFace(F, 'focus'); }); look('bal', () => SUMB(), { ang: 0.3, I: 0.8 }); } },          // Some climbers reach the top：两人走上峰顶
          { at: 9, run: () => { for (const F of SX.flow.slice(0, 2)) { poseSet(F, { cheer: 1 }); exprTo(F, 'joy'); } } },          // successfully：举起双臂
          { at: 11, run: () => { SX.flow.slice(2, 5).forEach((F, i) => { exprTo(F, 'sad'); poseSet(F, { bow: 1 }); pkGo(F, [RIDGE(-0.32), RIDGE(-0.5)], 2.4, 0.25 * i, { then: (G2) => pkOut(G2, 0) }); }); look('bal', () => pkTop(SX.flow[3], -0.04), { ang: 0.35, I: 0.85 }); auto2('bal', 'many fail'); } },          // but many fail：三个人看看天，转身往左下撤
          { at: 15, run: () => { pkPut(SX.lone, -0.5, RZ(-0.5), [1, 0]); poseSet(SX.lone, {}); setFace(SX.lone, 'focus'); pkGo(SX.lone, [RIDGE(-0.34, 0.02), LG(-0.05, -0.012)], 1.6, 0, { face: [XS + 0.2, ZS - 0.27] }); look('bal', () => pkTop(SX.lone, -0.04), { ang: 0.3, I: 0.9 }); } },          // Why do people：一个人逆着下撤的人走到梯子下
          { at: 17, run: () => { SX.windTo = 1; SX.snowTo = 0.8; SX.shakeTo = 1; SX.stormT = 0; pkGo(SX.lone, [[...wXZ(-0.03, -0.01), LEDGE], [...wXZ(-0.024, -0.01), TOPY - 0.005], TOP(0.03, 0.01)], 4.2, 0.2, { steps: 7, face: [SUMX, SUMZ] }); auto2('bal', 'risk their lives'); } },          // risk their lives to climb：一阵雪雾扑来，他抓着梯子一级一级往上爬
          { at: 22, run: () => { SX.plumeTo = 1.6; look('chopin', () => SUMB(), { ang: 0.3, I: 0.8 }); } },          // the highest mountain：旗云又亮又长
          { at: 28, run: () => { SX.windTo = 0.5; SX.snowTo = 0.2; SX.shakeTo = 0.2; poseSet(SX.lone, { up: 1 }); exprTo(SX.lone, 'listen'); look('bal', () => pkTop(SX.lone, -0.04), { ang: 0.22, I: 0.9 }); } },          // It is because：他翻上岩壁顶，抬头望峰顶
          { at: 32, run: () => { auto2('bal', 'curiosity and ambition'); poseSet(SX.lone, {}); exprTo(SX.lone, 'focus'); SX.windTo = 0.3; SX.snowTo = 0; mood('day', 1); pkGo(SX.lone, [RIDGE(0.0, 0.006), RIDGE(0.1, 0.01)], 4.0, 0); } },          // curiosity and ambition：他朝峰顶迈步，风小下去
          { at: 38, run: () => { handTo('A'); SX.plumeTo = 0.6; SX.shakeTo = 0; } },          // Or, as：山脊沉进云海，整座北坡露出来
          { at: 43, run: () => { pkPut(SX.mal, -0.2, 0.045, [0.6, 1.4], 0.1); poseSet(SX.mal, {}); setFace(SX.mal, 'smile'); look('bal', () => pkTop(SX.mal, -0.04), { ang: 0.22, I: 1.0 }); } },          // George Mallory：前景乱石滩上站着马洛里
          { at: 45, run: () => { poseSet(SX.mal, { talk: 1 }); exprTo(SX.mal, 'joy'); } },          // put it：面向我们说
          { at: 48, run: () => { pkTurn(SX.mal, SAX + 0.1, SAZ); poseSet(SX.mal, {}); } },
          { at: 50, run: () => { SX.sunTo = 1; mood('gold', 0.8); SX.plumeTo = 1; SX.mal.pointT = SUMA(); poseSet(SX.mal, { point: 1, up: 0.6 }); look('chopin', () => SUMA(), { ang: 0.3, I: 1.1 }); auto2('bal', '“because it’s there”'); } },          // because it’s there：他指向山，阳光从峰顶一路扫下北坡（高光）
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      // ── 景：云海交接
      if (SX.hand) { const H0 = SX.hand; H0.t += dt; const u = H0.t;
        const cov = u < 0.9 ? ease(clamp01(u / 0.9)) : u < 1.45 ? 1 : 1 - ease(clamp01((u - 1.45) / 0.9));
        SX.coverK = cov; if (u >= 0.6 && !H0.pw) { H0.pw = true; for (const F of SX.all) if (F.root.visible) pkOut(F, 0); }
        if (u >= 0.75 && !H0.sw) { H0.sw = true; growTo(H0.to); const pc = SX.pc; for (const k of ['therm', 'flag', 'ladder', 'mk75', 'mk20', 'pole', 'boots', 'tracks']) if (pc[k].to > 0) sink(pc[k], 0); for (const p of SX.pitons) p.visible = false; SX.trackTo = 0; }
        if (u > 2.4) { SX.hand = null; SX.coverK = 0; } } else SX.coverK = 0;
      { const fast = SX.hand ? 3.2 : 1.1; SX.aK = SX.aTo > SX.aK ? Math.min(SX.aTo, SX.aK + dt / (SX.hand ? 0.55 : 1.6)) : Math.max(SX.aTo, SX.aK - dt / (SX.hand ? 0.35 : 0.8)); SX.bK = SX.bTo > SX.bK ? Math.min(SX.bTo, SX.bK + dt / (SX.hand ? 0.55 : 1.6)) : Math.max(SX.bTo, SX.bK - dt / (SX.hand ? 0.35 : 0.8)); void fast;
        for (const [G, k] of [[SX.A, SX.aK], [SX.B, SX.bK]]) { G.visible = k > 0.001; G.scale.y = 1; G.position.y = -0.62 * (1 - ease(k)); } }          // 景从书页里升起、沉回书里（整块上下移，不压扁）
      SX.cover.forEach((s, i) => { const k = clamp01(SX.coverK * 1.25 - s.userData.d); s.visible = k > 0.01; if (!s.visible) return; const p = s.userData.p; s.position.set(p.x + 0.02 * Math.sin(t * 0.5 + i), p.y * (0.2 + 0.8 * k) + 0.02 * Math.sin(t * 0.7 + i * 1.3), p.z); s.scale.setScalar(s.userData.r * (0.4 + 0.6 * k)); s.material.opacity = s.userData.op * k; });
      { const on = SX.B.visible; SX.seaY = damp(SX.seaY, SX.seaYTo, 1.2, dt); SX.sea.position.y = SX.seaY; SX.seaPuffs.forEach((s, i) => { s.visible = on; if (!on) return; const p = s.userData.p; s.position.set(p.x + 0.015 * Math.sin(t * 0.3 + i), p.y + SX.seaY + SX.B.position.y, p.z); s.scale.setScalar(s.userData.r); s.material.opacity = s.userData.op * Math.min(1, SX.bK * 1.4) * (1 - 0.5 * nightness()); }); }
      // ── 人长出来、退场
      for (const F of SX.pops) { const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; } p.t += dtR / (p.out ? 0.4 : 0.5); const k = clamp01(p.t);
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, 1 - ease(k))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k))); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } } }
      // ── 走、爬
      for (let i = SX.movers.length - 1; i >= 0; i--) { const F = SX.movers[i], w = F.mv; if (!w) { SX.movers.splice(i, 1); F.walking = F.climbing = false; continue; }
        w.t += dt / w.dur; if (w.t < 0) { if (w.hideWait) F.root.visible = false; continue; } F.root.visible = true; const k = clamp01(w.t); let u = w.steps ? (Math.floor(k * w.steps) + ease(clamp01(((k * w.steps) % 1) * 1.6))) / w.steps : k < 1 ? k * (0.85 + 0.15 * k) : 1; u = Math.min(1, u);
        const d = u * w.L; let j = 1; while (j < w.cum.length - 1 && w.cum[j] < d) j++; const a = w.P[j - 1], b = w.P[j], f = clamp01((d - w.cum[j - 1]) / Math.max(1e-6, w.cum[j] - w.cum[j - 1]));
        const x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f, z = a.z + (b.z - a.z) * f;
        F.climbing = !!a.wall && k < 1; F.walking = !a.wall && k < 1; F.root.position.x = x; F.root.position.z = z;
        if (F.climbing) { F.root.position.y = y - 0.02 * F.H; F.root.rotation.y = WYAW; F.sxYaw = null; F.pz = { climb: 1 }; F.baseY = y; F.ride = F; }
        else if (F.walking) { F.ride = null; const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 1e-8) { F.root.rotation.y = Math.atan2(dx, dz); F.sxYaw = null; } F.baseY = y; if (F.pz.climb) F.pz = {}; walkLegs(F, t * 8, 0.8); }
        if (k >= 1) { F.mv = null; F.walking = F.climbing = false; F.ride = null; F.baseY = y; SX.movers.splice(i, 1); walkLegs(F, 0, 0); if (F.pz.climb) F.pz = {}; if (w.face) pkTurn(F, w.face[0], w.face[1]); if (w.then) w.then(F); } }
      for (const F of SX.all) { if (F.sxYaw != null) { const dd = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += dd * Math.min(1, dt * 4); if (Math.abs(dd) < 0.002) F.sxYaw = null; } if (F.root.visible) poseTick(F, t, dt, F.poseRate || 6); if (F.lamp) F.lamp.material.opacity = 0.9 * nightness(); }
      // ── 第 3 段：人梯。屈银华踩上刘连满的肩（quOn 0→1），刘连满慢慢站直；再打钢锥一点点翻上岩壁（1→2）
      SX.quOn = SX.quOnTo > SX.quOn ? Math.min(SX.quOnTo, SX.quOn + dt / (SX.quOn < 1 ? 2.2 : 1.8)) : SX.quOnTo < SX.quOn ? SX.quOnTo : SX.quOn;
      if (SX.quOn > 0.001 && SX.qu.root.visible) { const L = SX.liu, Q = SX.qu; Q.ride = L; Q.mv = null; Q.walking = false;
        if (SX.quOn <= 1) { const k1 = clamp01(SX.quOn / 0.4), k2 = clamp01((SX.quOn - 0.4) / 0.6);          // 前 0.4：踩上去；后 0.6：刘连满站直
          L.poseRate = 2.2; L.pz = k2 > 0 ? { push: 1, lean: 0.25, crouch: 1 - ease(k2) } : { crouch: 1, push: 1, lean: 0.4 }; L.pk.crouch = L.pz.crouch;
          L.root.updateMatrixWorld(true); const sh = toTH(L.sh[0], 0, 0, 0).add(toTH(L.sh[1], 0, 0, 0)).multiplyScalar(0.5).add(pkV(0, 0.004, 0)); const g0 = wP(-0.075, -0.02, LEDGE);
          Q.root.position.lerpVectors(g0, sh, ease(k1)); Q.root.position.y += Math.sin(ease(k1) * Math.PI) * 0.03; Q.root.rotation.y = WYAW; Q.climbing = k1 < 1; Q.pz = k2 > 0.3 ? { reach: 1 } : { climb: 0.6 }; }
        else { const k2 = SX.quOn - 1, L2 = SX.liu; L2.root.updateMatrixWorld(true); const sh = toTH(L2.sh[0], 0, 0, 0).add(toTH(L2.sh[1], 0, 0, 0)).multiplyScalar(0.5);
          const n = 4, st = (Math.floor(Math.min(0.999, k2) * n) + ease(clamp01(((k2 * n) % 1) * 1.5))) / n, mid = wP(-0.018, -0.035, TOPY - 0.08), top = wP(0.03, -0.03, TOPY);
          const p = k2 < 0.8 ? sh.clone().lerp(mid, Math.min(1, st / 0.8)) : mid.clone().lerp(top, clamp01((k2 - 0.8) / 0.2)); Q.root.position.copy(p); Q.root.rotation.y = WYAW; Q.climbing = k2 < 0.98;
          const ph = (k2 * n) % 1; Q.pz = ph < 0.35 && k2 < 0.55 ? { hammer: 1 } : { climb: 1 }; SX.pitons[0].visible = k2 > 0.12; SX.pitons[1].visible = k2 > 0.38;
          if (!SX.ham0 && k2 > 0.05) { SX.ham0 = true; } if (!SX.ham1 && k2 > 0.3) { SX.ham1 = true; }
          if (k2 >= 0.999) { Q.ride = null; Q.climbing = false; pkStand(Q, ...TOP(0.03, -0.03)); Q.root.rotation.y = 0.2; Q.pz = { pull: 1 }; SX.quOn = SX.quOnTo = 0; SX.ham0 = SX.ham1 = false; SX.upT = 0; SX.ropeFrom = Q; poseSet(SX.liu, {}); } }
        if (Q.climbing) for (const i of [0, 1]) { const ph = Math.sin(t * 6 + i * Math.PI); Q.thigh[i].rotation.set(-0.4 - 0.3 * ph, 0, 0); Q.shin[i].rotation.set(0.5 + 0.3 * ph, 0, 0); } }
      // 屈银华上去以后：贡布、王富洲顺着绳子上去，最后三人用绳子把刘连满拉上来
      if (SX.upT >= 0) { const w0 = SX.upT; SX.upT += dt; const up = (F, at, dur, top) => { if (w0 < at && SX.upT >= at) { SX.ropeOn = F; poseSet(F, {}); pkGo(F, [LG(-0.03, -0.035), [...wXZ(-0.02, -0.035), LEDGE], [...wXZ(-0.02, -0.035), TOPY - 0.01], top], dur, 0, { face: CAMV, then: (G2) => poseSet(G2, F === SX.liu ? {} : { pull: 1 }) }); } };
        up(SX.gongbu, 0.05, 0.95, TOP(0.04, 0.025)); up(SX.wang, 1.0, 0.9, TOP(0.055, 0.06)); up(SX.liu, 1.95, 0.95, TOP(0.022, -0.065)); if (SX.upT > 3.2) SX.upT = -1; }
      // ── 绳子：从岩壁顶上那个人手里垂到正在往上爬的人
      { const R0 = SX.ropeOn, A0 = SX.ropeFrom; const on = !!(R0 && A0 && R0.root.visible && A0.root.visible && (R0.climbing || (R0.mv && R0.mv.t > -0.2 && R0.root.position.y < TOPY - 0.02))); SX.rope.visible = on;
        if (on) { A0.root.updateMatrixWorld(true); R0.root.updateMatrixWorld(true); const a = toTH(A0.hand[0], 0, 0, 0), b = toTH(R0.hand[1], 0, 0, 0), l = a.distanceTo(b); SX.rope.position.copy(a).lerp(b, 0.5); SX.rope.scale.set(1, Math.max(0.001, l), 1); SX.rope.quaternion.setFromUnitVectors(pkV(0, 1, 0), b.clone().sub(a).normalize()); } }
      // ── 天、风、雪、云
      SX.windK = damp(SX.windK, SX.windTo, 1.5, dt); SX.snowK = damp(SX.snowK, SX.snowTo, 1.5, dt); SX.plumeK = damp(SX.plumeK, SX.plumeTo, 1.2, dt);
      let storm = 0; if (SX.stormT >= 0) { SX.stormT += dt; storm = Math.max(0, Math.sin(Math.min(1, SX.stormT / 2.2) * Math.PI)); if (SX.stormT > 2.2) SX.stormT = -1; }
      { const S0 = SX.A.visible && SX.aK > 0.5 ? SUMA() : SUMB(), n = SX.plume.length, ck = SX.plumeK * Math.max(SX.aK, SX.bK) + storm * 0.8; SX.plume.forEach((s, i) => { const u = ((t * (0.05 + 0.1 * SX.windK + 0.3 * storm)) + i / n) % 1; s.visible = ck > 0.01; if (!s.visible) return; s.position.set(S0.x - 0.01 - u * (0.32 + 0.1 * storm), S0.y + 0.012 + u * 0.03 + Math.sin(i * 2.1) * 0.012 - storm * u * 0.05, S0.z - 0.02 + Math.cos(i * 1.7) * 0.03); s.scale.setScalar(0.05 + u * (0.12 + 0.08 * storm)); s.material.opacity = Math.min(0.85, s.userData.op * Math.sin(u * Math.PI) * Math.min(1.4, ck)); }); }          // 旗云：西风把峰顶的雪雾往左（东）吹
      SX.storm.forEach((s, i) => { const k = Math.max(SX.snowK * 0.8, storm); s.visible = k > 0.02 && SX.B.visible; if (!s.visible) return; const u = ((t * (0.08 + 0.12 * SX.windK + 0.3 * storm)) + i / 8) % 1; s.position.set(0.62 - u * 1.25, 0.28 + Math.sin(i * 1.3) * 0.12 + 0.1 * (i % 2), -0.1 + (i % 3) * 0.07); s.scale.setScalar(0.2 + 0.08 * (i % 2)); s.material.opacity = s.userData.op * Math.sin(u * Math.PI) * k; });          // 风雪：一团团从右（西）往左扫过山脊
      if (SX.driftT >= 0) { SX.driftT += dt; const s = SX.drift, u = clamp01(SX.driftT / 4.5); s.visible = u < 1 && SX.A.visible; s.position.set(0.45 - u * 0.9, 0.3 + 0.03 * Math.sin(u * 3), -0.08); s.scale.set(0.2, 0.08, 1); s.material.opacity = s.userData.op * Math.sin(u * Math.PI); if (u >= 1) SX.driftT = -1; }          // 一片云从右往左滑过北坡
      if (SX.skyT >= 0) { SX.skyT += dt; const s = SX.wisp, u = clamp01(SX.skyT / 2.6), hand = SX.you.root.visible ? toTH(SX.you.hand[1], 0, 0, 0) : SUMB().add(pkV(0, 0.15, 0)); s.visible = u < 1; s.position.set(hand.x + 0.14 - u * 0.28, hand.y + 0.006, hand.z + 0.01); s.scale.set(0.11, 0.05, 1); s.material.opacity = s.userData.op * Math.sin(u * Math.PI); if (u >= 1) SX.skyT = -1; }          // 摸到天：雪雾从他指间吹过去
      { const on = SX.snowK > 0.02 || storm > 0.02, sk = Math.max(SX.snowK, storm); SX.snow.visible = on; if (on) { const vx = 0.05 + 0.5 * SX.windK + 0.6 * storm; SX.snowP.forEach((p, i) => { p.x -= vx * dt * (0.7 + (i % 5) * 0.12); p.y -= dt * (0.05 + (i % 3) * 0.02); if (p.x < -0.6) p.x += 1.2; if (p.y < 0.02) p.y += 0.68; pkM4.compose(p, pkQ0, pkS1.clone().setScalar(i / 260 < sk ? 1 : 0.001)); SX.snow.setMatrixAt(i, pkM4); }); SX.snow.instanceMatrix.needsUpdate = true; } }
      // 天说变就变：云影压过来，暗一下又亮
      if (SX.weatherT >= 0) { const w0 = SX.weatherT; SX.weatherT += dt; if (w0 < 0.01) mood('dim', 4); if (w0 < 1.3 && SX.weatherT >= 1.3) mood('day', 3); if (SX.weatherT > 2.5) SX.weatherT = -1; SX.snowK = Math.max(SX.snowK, 0.4 * Math.sin(clamp01(SX.weatherT / 2.4) * Math.PI)); }
      // 第 3 段入夜：先黄昏，再夜里
      if (SX.nightT >= 0) { const w0 = SX.nightT; SX.nightT += dt; if (w0 < 0.01) mood('dusk', 1.4); if (w0 < 1.6 && SX.nightT >= 1.6) mood('night', 0.7); if (SX.nightT > 4) SX.nightT = -1; }
      // 第 4 段：昼夜快速交替四轮（每轮约 1.5 秒），最后停在白天
      if (SX.lapseT >= 0) { const w0 = SX.lapseT; SX.lapseT += dt; for (let k = 0; k < 4; k++) { const tn = k * 1.6, td = tn + 0.8; if (w0 < tn + 0.01 && SX.lapseT >= tn + 0.01) mood('night', 6); if (w0 < td && SX.lapseT >= td) mood('day', 6); } if (SX.lapseT > 6.6) SX.lapseT = -1; }
      SX.nightSky.material.opacity = Math.min(1, nightness() * 1.25) * (SX.B.visible ? SX.bK : 0);
      // 温度计、霜
      SX.colK = damp(SX.colK, SX.colTo, 1.3, dt); SX.thermCol.scale.y = 0.345 + (0.826 - 0.345) * SX.colK; SX.frostK = damp(SX.frostK, SX.frostTo, 1.5, dt); SX.frost.material.opacity = 0.55 * SX.frostK;
      if (SX.thermCard) SX.thermCard.rotation.z = 0.06 * Math.sin(t * 2.3) * (0.3 + SX.windK + storm);
      // 喘气：嘴边一团团白气
      if (SX.breathT >= 0) { SX.breathT += dt; const s = SX.breath, F = SX.flow[0], u = (SX.breathT % 0.9) / 0.9; s.visible = F.root.visible; if (s.visible) { F.root.updateMatrixWorld(true); const p = toTH(F.head, 0, -0.01 * F.H, 0.08 * F.H); s.position.copy(p).add(pkV(0.01 * u, 0.012 * u, 0.02 * u)); s.scale.setScalar(0.014 + 0.024 * u); s.material.opacity = 0.75 * (1 - u); } if (SX.breathT > 4) { SX.breathT = -1; s.visible = false; } }
      // 落石：岩壁顶上掉下几块碎石
      if (SX.rocksT >= 0) { SX.rocksT += dt; const on = SX.rocksT < 1.6; SX.rocks.visible = on; if (on) { for (let i = 0; i < 6; i++) { const u = clamp01((SX.rocksT - i * 0.12) / 1.0), p = wP(-0.01 - 0.12 * u * u, -0.06 + i * 0.022, TOPY + 0.01 - 0.4 * u * u); pkM4.compose(p, pkQ0, pkS1.clone().setScalar(u > 0 && u < 1 ? 1 : 0.001)); SX.rocks.setMatrixAt(i, pkM4); } SX.rocks.instanceMatrix.needsUpdate = true; } else SX.rocksT = -1; }
      // 景 A：旧脚印一个个出现（越往上越淡），“死亡之路”暗下去，北坡亮一下
      SX.trackK = damp(SX.trackK, SX.trackTo, 0.55, dt); { const n = Math.round(SX.trackK * SX.dash.length * 1.04); SX.dash.forEach((d, i) => { d.visible = i < n && SX.A.visible; }); }
      SX.roadK = damp(SX.roadK, SX.roadTo, 2, dt); SX.trackM.userData.base.setRGB(0.23 - 0.12 * SX.roadK, 0.24 - 0.12 * SX.roadK, 0.27 - 0.12 * SX.roadK);
      { let pe = 0; if (SX.pulseT >= 0) { SX.pulseT += dt; pe = Math.sin(clamp01(SX.pulseT / 1.2) * Math.PI); if (SX.pulseT > 1.2) SX.pulseT = -1; }
        SX.sunK = damp(SX.sunK, SX.sunTo, 0.55, dt); SX.sunTex.offset.y = -0.58 + 1.08 * SX.sunK; SX.faceAM.emissiveIntensity = (SX.sunK > 0.002 ? 0.6 : 0) + 0.22 * pe * (SX.A.visible ? 1 : 0); if (pe > 0 && SX.sunK < 0.002) SX.sunTex.offset.y = 0.6;
        if (SX.dome) SX.dome.material.emissive?.setRGB(0.9 * pe, 0.75 * pe, 0.4 * pe); }
      // 雪崩：雪雾从峰顶沿着那条线倾泻下来
      if (SX.avaT >= 0) { SX.avaT += dt; const n = 110, on = SX.avaT < 3.6 && SX.A.visible; SX.ava.visible = on; if (on) { const P = SX.dashP, L = P.length; for (let i = 0; i < n; i++) { const u = clamp01((SX.avaT - (i % 11) * 0.07) / 2.4), idx = Math.round((L - 1) * (1 - u)), q = P[Math.max(0, Math.min(L - 1, idx))], sp = 0.012 + 0.03 * u; pkM4.compose(pkV(q.x + Math.sin(i * 2.3) * sp, q.y + 0.006 + 0.02 * Math.sin(u * Math.PI) * ((i * 0.37) % 1), q.z + Math.cos(i * 1.9) * sp), pkQ0, pkS1.clone().setScalar(u > 0 && u < 1 ? 1 + 2 * u : 0.001)); SX.ava.setMatrixAt(i, pkM4); } SX.ava.instanceMatrix.needsUpdate = true; SX.ava.material.opacity = 0.95 * (1 - clamp01((SX.avaT - 2.6) / 1)); } else if (SX.avaT >= 3.6) SX.avaT = -1; }
      // 鸟：贴着岩壁往上扑，扑到一半多高扑不上去，翻身滑回云海
      if (SX.birdT >= 0) { SX.birdT += dt; const u = clamp01(SX.birdT / 3.6), b = SX.bird; b.visible = u < 1; const up = Math.min(1, u / 0.62), dn = clamp01((u - 0.62) / 0.38);
        const p = wP(-0.07 + 0.03 * dn, 0.06 - 0.02 * up + 0.12 * dn, 0.04 + (TOPY - 0.16) * Math.sin(up * Math.PI / 2) - 0.32 * dn * dn); b.position.copy(p); b.rotation.set(dn > 0 ? 0.5 : -0.5 * (1 - up), WYAW + Math.PI * (dn > 0 ? 0.5 : 0.85), 0);
        const flap = dn > 0.05 ? 0.2 : Math.sin(t * (22 + 22 * up)) * (0.7 + 0.3 * up); SX.wings[0].rotation.z = flap; SX.wings[1].rotation.z = -flap; if (u >= 1) SX.birdT = -1; }
      // 梯子：扛在肩上 → 平台上一节节拉开 → 转起来靠到岩壁上；风大时晃
      { const g = SX.pc.ladder.g; SX.ladN = SX.ladNTo > SX.ladN ? Math.min(SX.ladNTo, SX.ladN + dt / 0.32) : SX.ladNTo; SX.ladUp = SX.ladUpTo > SX.ladUp ? Math.min(SX.ladUpTo, SX.ladUp + dt / 1.1) : SX.ladUpTo;
        if (SX.ladNTo > 0) { for (let k = 1; k <= LADS; k++) { const key = 'clk' + k; if (SX.ladN >= k - 0.02 && !SX[key]) { SX[key] = true; } } } else for (let k = 1; k <= LADS; k++) SX['clk' + k] = false;
        if (SX.carryLad && SX.carryLad.root.visible) { const F = SX.carryLad; F.root.updateMatrixWorld(true); const sh = toTH(F.sh[1], 0, 0.012, 0), yaw = F.root.rotation.y; g.position.copy(sh).add(pkV(-Math.sin(yaw) * 0.04, 0, -Math.cos(yaw) * 0.04)); g.rotation.set(Math.PI / 2, yaw, 0); SX.ladSec.forEach((s, i) => { s.visible = true; s.position.y = i * LADL * 0.15; s.scale.y = 0.3; }); }
        else if (g.visible) pkLadPose(Math.max(1, SX.ladN), SX.ladUp);
        SX.shake = damp(SX.shake, SX.shakeTo, 2, dt); if (SX.ladUp >= 1 && SX.shake > 0.01) g.rotation.z = 0.025 * SX.shake * Math.sin(t * 13); }
      // 国旗飘
      if (SX.pc.flag.g.visible) { const p = SX.flagGeo.attributes.position, X0 = SX.flagX0; for (let i = 0; i < p.count; i++) { const x = X0[i * 3], y = X0[i * 3 + 1]; p.setZ(i, Math.sin(x * 110 - t * 6) * 0.006 * (x / 0.1)); p.setY(i, y - (x / 0.1) * 0.003 * (1 - Math.sin(t * 2.6) * 0.3)); } p.needsUpdate = true; SX.flagGeo.computeVertexNormals(); }
      // 第 4 段：峰顶的九个人退场以后，其中四个扛着梯子从左边走到平台上
      if (SX.fixT >= 0) { const w0 = SX.fixT; SX.fixT += dt; if (w0 < 0.6 && SX.fixT >= 0.6) { SX.t75.slice(0, 4).forEach((F, i) => { const x0 = -0.5 + 0.04 * i; F.sxPop = null; SX.pops.delete(F); F.root.visible = false; pkPut(F, x0, RZ(x0), [1, 0], 0.08 * i); poseSet(F, i === 0 ? { carry: 1 } : {}); pkGo(F, [RIDGE(-0.32), LG(-0.06 - 0.025 * (i % 2), -0.045 + 0.04 * i)], 1.4, 0.08 * i, { face: [XS + 0.1, ZS - 0.15] }); }); SX.carryLad = SX.t75[0]; pkInstantProp(SX.pc.ladder); } if (SX.fixT > 1) SX.fixT = -1; }
      // 后来的登山者：一个接一个从左边来，几步爬上梯子，走向第三台阶（第 4 段第 3 句）
      if (SX.flowT >= 0) { SX.flowT += dt; const due = Math.floor(SX.flowT / 1.05) + 1; while (SX.flowN < due && SX.flowN < 14) { const F = SX.flow[SX.flowN % 5]; if (!F.root.visible || !F.mv) { const x0 = -0.5; pkPut(F, x0, RZ(x0), [1, 0]); poseSet(F, {}); setFace(F, 'focus');
            pkGo(F, [RIDGE(-0.32), LG(-0.05, -0.012), [...wXZ(-0.03, -0.01), LEDGE], [...wXZ(-0.024, -0.01), TOPY - 0.005], TOP(0.03, 0.01), RIDGE(0.02, 0.01)], 3.0, 0, { then: (G2) => pkOut(G2, 0) }); } SX.flowN++; } }
      // 测量的光：六道从云海下面汇到觇标顶上
      SX.beamK = damp(SX.beamK, SX.beamTo, 1.6, dt); { const on = SX.beamK > 0.01 && SX.pc.mk20.g.visible; const tg = SX.pc.mk20.g.position.clone().add(pkV(0, 0.165, 0));
        SX.beams.forEach((m, i) => { m.visible = on; if (!on) return; const a = pkV(-0.55 + i * 0.22, 0.01, 0.2 + 0.05 * Math.sin(i * 1.7)), dir = tg.clone().sub(a), l = dir.length() * clamp01(SX.beamK * 1.3 - i * 0.06); m.scale.set(1, Math.max(0.001, l), 1); m.quaternion.setFromUnitVectors(pkV(0, 1, 0), dir.normalize()); m.position.copy(a).addScaledVector(dir, l / 2); m.material.opacity = 0.5 + 0.25 * Math.sin(t * 4 + i); }); }
    };
    const LESSON_VIZ = (name) => { SX.vz = name; };          // 这一课没有另做的关系效果
    const LESSON_ENTS = () => { const pc = SX.pc; return {          // 画面里能点、能亮的东西
      mtnA: [SX.faceA, SX.capA], north: [SX.faceA], sumA: [SX.capA], tracks: [pc.tracks.g], road: [pc.tracks.g],
      mtnB: [SX.fieldB, SX.cap, SX.wall, SX.third], sumB: [SX.cap], step: [SX.wall], therm: [pc.therm.g], tcol: [SX.thermCol],
      you: [SX.you.root], best: [SX.you.root, SX.c1[0].root], c1: [SX.you.root, ...SX.c1.map((F) => F.root)], c1top: [SX.you.root, SX.c1[0].root, SX.cap], duo: SX.flow.slice(0, 2).map((F) => F.root), pant: [SX.flow[0].root],
      liu: [SX.liu.root], wang: [SX.wang.root], qu: [SX.qu.root], gongbu: [SX.gongbu.root], t60: SX.t60.map((F) => F.root), mates: [SX.wang.root, SX.qu.root, SX.gongbu.root], stepon: [SX.qu.root, SX.liu.root],
      pulled: [SX.gongbu.root, SX.wang.root, SX.liu.root, SX.qu.root], bird: [SX.bird], flag: [pc.flag.g],
      t75: SX.t75.map((F) => F.root), mk75: [pc.mk75.g, pc.pole.g], carrier: SX.t75.slice(0, 4).map((F) => F.root), ladder: [pc.ladder.g], flow: SX.flow.map((F) => F.root), t20: SX.t20.map((F) => F.root), mk20: [pc.mk20.g],
      some: SX.flow.slice(0, 2).map((F) => F.root), many: SX.flow.slice(2, 5).map((F) => F.root), lone: [SX.lone.root], risk: [SX.lone.root, pc.ladder.g], mal: [SX.mal.root],
    }; };
