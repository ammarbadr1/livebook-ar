    // ── Reaching New Heights（八下 Unit 4 Section B）：全课一个地方——珠峰北坡最上面那一段山脊，镜头不动，五段都在这里演。
    //   峰顶金字塔在右后方（主角，黄带、斜着积雪的岩层、往左拖的雪旗）；第二台阶在左前方，长在东北山脊上，山脊从它顶上一路通到峰顶；
    //   山脊下面是云海，几座更矮、更淡的雪峰露在云上。人站在第二台阶的雪台上，大到看得清在做什么。
    //   第 3 段（1960）：四人走上雪台；鸟往上飞够不到；人梯（刘连满蹲下、屈银华脱靴踩肩、刘连满站直、打钢锥翻上去、贡布王富洲顺绳上去、最后把刘连满拉上来）；
    //   At 4:20 a.m. 天慢慢黑、星星出来，刘连满留在台阶上方，三人走向峰顶，国旗在峰顶展开。
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.8;          // 飘出的短语字号
    const SX = { pops: new Set(), walks: [] };
    const popIn = (F) => { F.root.visible = true; };
    const popOut = (F) => { F.root.visible = false; };
    const walkTo = () => {};
    const faceTo = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); };
    const turnTo = faceTo;
    // ── 尺寸：人高 EV.H；第二台阶的岩壁约两个半人高；台面坐标 x 右、z 朝镜头、y 上
    const EV = { H: 0.105, ly: 0.15, ty: 0.4125, O: [-0.17, 0.17], u: [0.8, -0.6], v: [0.6, 0.8], A: [0.14, 0.62, -0.28], DIR: [0, 0.29, 0.957], L0: [-0.55, 0.46], L1: [-0.48, 0.405], U1: [-0.02, 0.0], U2: [0.06, -0.14] };
    EV.yawWall = Math.atan2(EV.u[0], EV.u[1]); EV.yawOut = Math.atan2(-EV.u[0], -EV.u[1]);          // 面朝岩壁 / 背对岩壁（朝雪台）
    const evS = (a, b, y = 0) => new V3(EV.O[0] + a * EV.u[0] + b * EV.v[0], y, EV.O[1] + a * EV.u[1] + b * EV.v[1]);          // 第二台阶的本地坐标（a 顺着山脊往上，b 横过山脊）→ 台面坐标
    const evSS = (t) => t * t * (3 - 2 * t), evC = (t) => Math.min(1, Math.max(0, t)), evLerp = (a, b, k) => a + (b - a) * k;
    const evHash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
    const evNoise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), a = evHash(i, j), b = evHash(i + 1, j), c = evHash(i, j + 1), d = evHash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
    const evFbm = (x, y) => evNoise(x, y) * 0.55 + evNoise(x * 2.1 + 5.2, y * 2.1 + 1.3) * 0.3 + evNoise(x * 4.3 + 9.1, y * 4.3 + 7.7) * 0.15;
    // ── 山的高度：峰顶金字塔（几块平面取最低 = 硬朗的面和棱）、东北山脊（下段、上段）、第二台阶（雪台、岩壁、台阶顶）取最高
    const EVP = [[0, 1, 1.0], [-0.95, 0.31, 1.25], [1, 0.25, 1.35], [0, -1, 1.5]].map(([dx, dz, s]) => { const l = Math.hypot(dx, dz); return [dx / l, dz / l, s]; });
    const evPyr = (x, z) => { let h = 9; for (const [dx, dz, s] of EVP) h = Math.min(h, EV.A[1] - s * ((x - EV.A[0]) * dx + (z - EV.A[2]) * dz)); return h; };
    EV.S0 = evS(-0.30, 0); EV.T1 = evS(0.10, 0); EV.bird = [new V3(-0.1, 0.035, 0.44), new V3(-0.135, EV.ty - 0.05, 0.31), new V3(-0.06, 0.02, 0.5)];
    const EVLOW = [[EV.L0[0], EV.L0[1], -0.05, 0.012], [EV.L1[0], EV.L1[1], 0.05, 0.014], [EV.S0.x, EV.S0.z, EV.ly, 0.03]];          // 下段山脊：从左前方的云里一路上到雪台
    const EVUP = [[EV.T1.x, EV.T1.z, EV.ty + 0.01, 0.03], [EV.U1[0], EV.U1[1], 0.45, 0.016], [EV.U2[0], EV.U2[1], 0.53, 0.012], [EV.A[0], EV.A[2], EV.A[1], 0.006]];          // 上段山脊：从台阶顶一路通到峰顶
    const evSeg = (x, z, R) => { let h = -1; for (let i = 0; i < R.length - 1; i++) { const [x0, z0, y0, w0] = R[i], [x1, z1, y1, w1] = R[i + 1], ex = x1 - x0, ez = z1 - z0, L2 = ex * ex + ez * ez, t = ((x - x0) * ex + (z - z0) * ez) / L2; if (t < -0.12 || t > 1.12) continue; const tc = Math.min(1, Math.max(0, t)), d = Math.hypot(x - x0 - ex * tc, z - z0 - ez * tc), y = y0 + (y1 - y0) * tc, w = w0 + (w1 - w0) * tc; h = Math.max(h, y - 1.5 * Math.max(0, d - w)); } return h; };
    const evStepAB = (x, z) => { const dx = x - EV.O[0], dz = z - EV.O[1]; return [dx * EV.u[0] + dz * EV.u[1], dx * EV.v[0] + dz * EV.v[1]]; };
    const evStepH = (x, z) => {          // 第二台阶：雪台（平的，站得下四五个人）、近乎垂直的岩壁、台阶顶
      const [a, b] = evStepAB(x, z); if (a < -0.31 || a > 0.1) return -1;
      let y, w; if (a < -0.0125) { y = EV.ly; w = 0.03 + 0.045 * evSS(evC((a + 0.31) / 0.07)); } else if (a < 0.0125) { y = EV.ly + (EV.ty - EV.ly) * evSS((a + 0.0125) / 0.025); w = 0.08; } else { y = EV.ty + 0.1 * (a - 0.0125); w = 0.075 - 0.045 * evC((a - 0.0125) / 0.0875); }
      return y - 1.6 * Math.max(0, Math.abs(b) - w);
    };
    const evH0 = (x, z) => { const p = evPyr(x, z), s = evStepH(x, z), r = Math.max(evSeg(x, z, EVLOW), evSeg(x, z, EVUP)); return { p, s, r, h: Math.max(p, s, r) }; };
    const evGround = (x, z) => Math.max(evStepH(x, z), evSeg(x, z, EVLOW), evSeg(x, z, EVUP), evPyr(x, z) - 0.01);          // 人站的地方：雪台、台阶顶、山脊（细网格，和画出来的一样）
    const evH = evGround;
    const evYB = (x) => 0.475 - 0.06 * (x - EV.A[0]);          // 黄带的高度（往右微微下倾）
    const EVC = { rockA: new THREE.Color(0x3d3834), rockB: new THREE.Color(0x5a534c), snowA: new THREE.Color(0xf3f6f8), snowB: new THREE.Color(0xd5dde6), yel: new THREE.Color(0xae8b58), yelB: new THREE.Color(0x8c6d45) };
    // ── 山（一）：峰顶金字塔和山体，大块的硬朗岩面（一面一个颜色：缓的积雪、陡的露岩、黄带）
    const evCoarse = (o = {}) => {
      const X0 = -0.66, X1 = 0.62, Z0 = -0.52, Z1 = 0.46, st = 0.022, nx = Math.round((X1 - X0) / st), nz = Math.round((Z1 - Z0) / st), V = [];
      const lowC = [EVLOW[0], EVLOW[1], [evS(-0.38, 0).x, evS(-0.38, 0).z, EV.ly - 0.02, 0.02]], upC = EVUP.map(([x, z, y, w]) => [x, z, y - 0.018, w]), ybf = o.yb || evYB, Ay = o.Ay ?? EV.A[1], snLo = o.snowLo ?? 0.52, snHi = o.snowHi ?? 0.76;
      const hf = o.hf || ((x, z, i, j) => { const p = evPyr(x, z), r = Math.max(evSeg(x, z, lowC), evSeg(x, z, upC)), pd = p >= r, near = Math.hypot(x - EV.A[0], z - EV.A[2]) < 0.03; return Math.max(p, r) + (pd && !near ? (evFbm(x * 9 + 2, z * 9 + 5) - 0.5) * 0.03 + (evHash(i * 7, j * 11) - 0.5) * 0.008 : 0); });
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const edge = i === 0 || j === 0 || i === nx || j === nz, x = X0 + i * st + (edge ? 0 : (evHash(i, j * 3 + 1) - 0.5) * 0.5 * st), z = Z0 + j * st + (edge ? 0 : (evHash(i * 5 + 2, j) - 0.5) * 0.5 * st);
        V.push(new V3(x, Math.max(-0.03, hf(x, z, i, j)), z));
      }
      const vn = V.map(() => new V3()), e1 = new V3(), e2 = new V3(), n = new V3(), Tq = [];
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; for (const t of ((i + j) % 2 ? [[a, c, b], [b, c, d]] : [[a, c, d], [a, d, b]])) { Tq.push(t); e1.subVectors(V[t[1]], V[t[0]]); e2.subVectors(V[t[2]], V[t[0]]); n.crossVectors(e1, e2); if (n.y < 0) n.negate(); for (const k of t) vn[k].add(n); } }
      const snowV = V.map((q, k) => { const ny = vn[k].normalize().y, h = evC(evFbm(q.x * 11 + 4, q.z * 11 + 1) * 1.2 - 0.1), yb = ybf(q.x); if (Math.abs(q.y - yb) < 0.026) return ny > 0.93; if (q.y > yb) return q.y > Ay - 0.035 ? ny > 0.35 : ny > snHi + (h - 0.5) * 0.3; return ny > snLo + (h - 0.5) * 0.34; });          // 每个顶点：缓的积雪、陡的露岩（深浅一片片的）
      const pos = [], col = [], C = new THREE.Color();
      Tq.forEach((t, fi) => {
        const [a, b, c] = t.map((k) => V[k]); if (Math.max(a.y, b.y, c.y) < 0.02) return; e1.subVectors(b, a); e2.subVectors(c, a); n.crossVectors(e1, e2).normalize(); if (n.y < 0) n.negate();
        const cx = (a.x + b.x + c.x) / 3, cy = (a.y + b.y + c.y) / 3, cz = (a.z + b.z + c.z) / 3, h = evC(evFbm(cx * 11 + 4, cz * 11 + 1) * 1.2 - 0.1), yb = ybf(cx), band = Math.abs(cy - yb) < 0.026, snow = t.filter((k) => snowV[k]).length >= 2 && !(band && n.y < 0.93);
        C.copy(EVC.rockA).lerp(EVC.rockB, h); if (band) C.copy(EVC.yel).lerp(EVC.yelB, h);          // 黄带：峰顶下一道黄褐色的岩带
        if (snow) C.copy(EVC.snowA).lerp(EVC.snowB, evC((0.95 - n.y) * 2.2) * 0.8 + h * 0.12);
        for (const q of [a, b, c]) { pos.push(q.x, q.y, q.z); col.push(C.r, C.g, C.b); }
      });
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
      const m = M(0xffffff, 0.95, { vertexColors: true, flatShading: true }); m.userData.inkFg = true; const me = new THREE.Mesh(geo, m); me.castShadow = true; me.receiveShadow = true; me.raycast = () => {}; me.userData.noFrame = true; return me;
    };
    // ── 整座珠峰（第 1 段、第 5 段最后一句）：从北边看过去的金字塔，东北山脊往左一路下来、西北山脊往右；黄带、斜着积雪的岩层；前景一块雪坡和乱石，人站在上面
    const EVW = { A: [0.04, 0.66, -0.26] };
    const EVWP = [[0, 1, 1.25], [-0.95, 0.31, 0.95], [1, 0.25, 1.35], [0, -1, 1.5]].map(([dx, dz, s]) => { const l = Math.hypot(dx, dz); return [dx / l, dz / l, s]; });
    const evPyrW = (x, z) => { let h = 9; for (const [dx, dz, s] of EVWP) h = Math.min(h, EVW.A[1] - s * ((x - EVW.A[0]) * dx + (z - EVW.A[2]) * dz)); return h; };
    const EVWNE = [[EVW.A[0], EVW.A[2], EVW.A[1], 0.014], [-0.12, -0.13, 0.5, 0.022], [-0.3, -0.04, 0.36, 0.024], [-0.55, 0.07, 0.04, 0.02]];          // 东北山脊（第二台阶就在这条山脊上）
    const EVWNW = [[EVW.A[0], EVW.A[2], EVW.A[1], 0.014], [0.22, -0.24, 0.42, 0.02], [0.4, -0.2, 0.2, 0.022], [0.56, -0.15, -0.02, 0.02]];          // 西北山脊
    const evMoundW = (x, z) => 0.13 - 1.6 * Math.max(0, Math.hypot((x + 0.2) / 1.5, z - 0.26) - 0.075);          // 前景的雪坡（人和温度计站在上面）
    const evGroundW = (x, z) => Math.max(evPyrW(x, z) - 0.008, evSeg(x, z, EVWNE), evSeg(x, z, EVWNW), evMoundW(x, z));
    const evYBW = (x) => EVW.A[1] - 0.18 - 0.06 * (x - EVW.A[0]);
    const evWhole = () => {
      const g = new THREE.Group();
      const hf = (x, z, i, j) => { const p = evPyrW(x, z), r = Math.max(evSeg(x, z, EVWNE), evSeg(x, z, EVWNW)), m = evMoundW(x, z), pd = p >= r && p >= m, near = Math.hypot(x - EVW.A[0], z - EVW.A[2]) < 0.03; return Math.max(p, r, m) + (pd && !near ? (evFbm(x * 9 + 7, z * 9 + 3) - 0.5) * 0.03 + (evHash(i * 5, j * 13) - 0.5) * 0.008 : 0); };
      SX.massifW = evCoarse({ hf, yb: evYBW, Ay: EVW.A[1], snowLo: 0.6, snowHi: 0.82 }); g.add(SX.massifW);          // 北壁陡：露出更多深色岩石，雪斜着积在缓的岩层上
      { const cm = M(0xf2f5f8, 0.9, { flatShading: true }); cm.userData.inkFg = true; SX.capWM = cm; const cg = new THREE.ConeGeometry(0.046, 0.05, 7, 2); SX.capW = new THREE.Mesh(cg, cm); SX.capW.position.set(EVW.A[0], EVW.A[1] - 0.021, EVW.A[2]); SX.capW.castShadow = true; SX.capW.raycast = () => {}; SX.capW.userData.noFrame = true; g.add(SX.capW); }          // 峰顶一顶雪
      { const pts = []; for (let i = 0; i <= 30; i++) { const r = evAlong(EVWNE.map(([x, z]) => new V3(x, 0, z)), (i / 30) * 0.62); pts.push(new V3(r.p.x, evGroundW(r.p.x, r.p.z) + 0.002, r.p.z)); } g.add(inkLine(pts, 0.0011)); }          // 东北山脊的棱
      { const rm = M(0x4f4842, 0.92, { flatShading: true }); rm.userData.inkFg = true; [[-0.33, 0.21, 0.026], [-0.31, 0.33, 0.02], [-0.07, 0.2, 0.024], [-0.1, 0.33, 0.018], [-0.36, 0.27, 0.016]].forEach(([x, z, r], i) => { const b = evRock(r * 1.5, r, r * 1.2, 50 + i * 3, rm); b.position.set(x, evGroundW(x, z) + r * 0.3, z); b.rotation.y = i; b.castShadow = true; b.raycast = () => {}; b.userData.noFrame = true; g.add(b); }); }          // 雪坡边上的乱石
      return g;
    };
    // ── 山（二）：第二台阶一带和通到峰顶的山脊，细网格（人站得准；山脊顶上一线雪檐）
    const evFineMesh = (P, N, M2, hf, mat) => {          // P(i, j) → [x, z, 边缘收进去的程度]；hf(x, z) → 高度
      const pos = new Float32Array((N + 1) * (M2 + 1) * 3), idx = [];
      for (let j = 0; j <= M2; j++) for (let i = 0; i <= N; i++) { const [x, z, e] = P(i, j), k = j * (N + 1) + i; pos[k * 3] = x; pos[k * 3 + 1] = Math.max(-0.03, hf(x, z) - 0.035 * e); pos[k * 3 + 2] = z; }
      for (let j = 0; j < M2; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      const nr = geo.attributes.normal, col = new Float32Array(pos.length), C = new THREE.Color();
      for (let k = 0; k < pos.length / 3; k++) { const ny = nr.getY(k), x = pos[k * 3], z = pos[k * 3 + 2], h = evNoise(x * 70, z * 70), snow = evSS(evC((ny - 0.5) / 0.14)); C.copy(EVC.rockA).lerp(EVC.rockB, 0.3 + 0.5 * h).lerp(new THREE.Color().copy(EVC.snowA).lerp(EVC.snowB, evC((0.95 - ny) * 2) * 0.7), snow * 0.95); col[k * 3] = C.r; col[k * 3 + 1] = C.g; col[k * 3 + 2] = C.b; }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const me = new THREE.Mesh(geo, mat); me.castShadow = true; me.receiveShadow = true; me.raycast = () => {}; me.userData.noFrame = true; return me;
    };
    const evMassif = () => {
      const g = new THREE.Group(), fm = M(0xffffff, 0.95, { vertexColors: true, flatShading: true }); fm.userData.inkFg = true; SX.massifMats = [fm];
      const c = evCoarse(); g.add(c); SX.massifMats.push(c.material);
      const eg = (t, k = 0.12) => evSS(evC((Math.abs(t) - (1 - k)) / k));
      g.add(evFineMesh((i, j) => { const a = -0.37 + (0.52 * i) / 86, b = -0.2 + (0.4 * j) / 66, p = evS(a, b); return [p.x, p.z, Math.max(eg((a + 0.37) / 0.26 - 1, 0.1), eg(b / 0.2, 0.15))]; }, 86, 66, (x, z) => Math.max(evStepH(x, z), evSeg(x, z, EVLOW), evSeg(x, z, EVUP)), fm));          // 第二台阶一带
      { const R = [EV.T1.clone(), new V3(EV.U1[0], 0, EV.U1[1]), new V3(EV.U2[0], 0, EV.U2[1]), new V3(EV.A[0], 0, EV.A[2])], Lr = evPlen(R), N = 90, M2 = 22;
        g.add(evFineMesh((i, j) => { const s = (Lr * i) / N, r = evAlong(R, s), d = r.dir.clone().normalize(), b = -0.07 + (0.14 * j) / M2; return [r.p.x - d.z * b, r.p.z + d.x * b, eg(b / 0.07, 0.25)]; }, N, M2, (x, z) => Math.max(evSeg(x, z, EVUP), evPyr(x, z) - 0.03), fm)); }          // 通到峰顶的山脊
      return g;
    };
    // ── 第二台阶的岩壁：一块块不规则的岩块、缝、台阶边上积的雪（本地坐标：x 横过山脊，z 朝雪台，y 从雪台往上）
    const evRock = (w, h, d, seed, mat) => { const g = new THREE.BoxGeometry(w, h, d, 3, 3, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), j = 0.18 * Math.min(w, h, d); p.setXYZ(i, x + (evHash(x * 91 + seed, y * 53) - 0.5) * j, y + (evHash(y * 77 + seed, z * 41) - 0.5) * j, z + (evHash(z * 63 + seed, x * 29) - 0.5) * j); } g.computeVertexNormals(); return new THREE.Mesh(g, mat); };
    const evWall = () => {
      const g = new THREE.Group(), rock = M(0x5a524b, 0.92, { flatShading: true }), rock2 = M(0x4d4640, 0.92, { flatShading: true }), snow = M(0xf1f4f6, 0.9, { flatShading: true }); for (const m of [rock, rock2, snow]) m.userData.inkFg = true; SX.wallMats = [rock, rock2, snow];
      const WH = EV.ty - EV.ly, rows = [[0, 0.082, [[-0.082, -0.03], [-0.026, 0.034], [0.038, 0.084]]], [0.082, 0.074, [[-0.08, 0.006], [0.01, 0.082]]], [0.156, WH - 0.156, [[-0.078, -0.022], [-0.018, 0.04], [0.044, 0.078]]]];
      let n = 0; SX.wallFront = [];
      for (const [y0, h, cols] of rows) for (const [x0, x1] of cols) {
        n++; const w = x1 - x0, fz = 0.0125 + (evHash(n * 3.1, 7) - 0.5) * 0.012, d = 0.07, b = evRock(w - 0.003, h - 0.003, d, n * 13.7, n % 2 ? rock : rock2); b.position.set((x0 + x1) / 2, y0 + h / 2, fz - d / 2); b.castShadow = true; b.receiveShadow = true; b.raycast = () => {}; b.userData.noFrame = true; g.add(b); SX.wallFront.push(fz);
        if (false) { const s = evRock(w * 0.5, 0.005, 0.012, n * 5.3, snow); s.position.set((x0 + x1) / 2 + (evHash(n, 2) - 0.5) * 0.01, y0 + 0.002, fz + 0.002); s.raycast = () => {}; s.userData.noFrame = true; g.add(s); }          // 岩块的台坎上积着一条雪
      }
      const lump = new THREE.SphereGeometry(1, 10, 6); for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(lump, snow); s.scale.set(0.014 + evHash(i, 4) * 0.01, 0.006, 0.012); s.position.set(-0.07 + i * 0.028, 0.0, 0.03 + evHash(i, 8) * 0.012); s.raycast = () => {}; s.userData.noFrame = true; g.add(s); }          // 岩壁脚下堆着的雪
      for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(lump, snow); s.scale.set(0.02 + evHash(i, 5) * 0.01, 0.006, 0.016); s.position.set(-0.064 + i * 0.032, WH + 0.001, -0.008 - evHash(i, 3) * 0.01); s.raycast = () => {}; s.userData.noFrame = true; g.add(s); }          // 台阶顶边上的雪檐
      g.position.set(EV.O[0], EV.ly, EV.O[1]); g.rotation.y = Math.atan2(-EV.u[0], -EV.u[1]); return g;
    };
    // ── 云海和露在云上的矮峰
    const evPeak = (r, h, seed) => { const g = new THREE.ConeGeometry(r, h, 7, 5), p = g.attributes.position, col = new Float32Array(p.count * 3), C = new THREE.Color(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), top = y > h / 2 - 1e-4, j = top ? 0 : 0.22 * r; p.setXYZ(i, x + (evHash(x * 50 + seed, z * 40) - 0.5) * j, y + h / 2 + (top ? 0 : (evHash(z * 30, x * 70 + seed) - 0.5) * 0.08 * h), z + (evHash(z * 45 + seed, x * 33) - 0.5) * j); } g.computeVertexNormals(); const n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / h, s = evC((y - 0.35) / 0.25) * (n.getY(i) > 0.35 ? 1 : 0.55); C.setHex(0xa9b0b8).lerp(new THREE.Color(0xe6ebf0), s); col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b; } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); const m = envM(0xffffff, 0.95, { vertexColors: true, flatShading: true }); m.userData.far = true; const me = new THREE.Mesh(g, m); me.raycast = () => {}; me.userData.noFrame = true; me.userData.noOutline = true; me.receiveShadow = true; return me; };
    const evClouds = () => {
      const g = new THREE.Group();
      const base = pageBase({ rx: 0.76, rz: 0.56, wob: 0.08, seed: 4, rise: 0.28, color: 0xeef1f4, wash: 0xe3e8ed, washOp: 0.6, h: (x, z) => 0.045 + 0.018 * Math.sin(x * 13 + 1.2) * Math.sin(z * 11 + 0.4) + 0.01 * Math.sin(x * 29 + z * 21) });
      base.position.set(-0.07, 0, 0.05); g.add(base); SX.cloudBase = base;
      const pm = envM(0xf5f7f9, 1.0), geo = new THREE.SphereGeometry(1, 16, 10); SX.puffs = [];
      for (const [x, z, r] of [[-0.46, 0.4, 0.05], [-0.4, 0.44, 0.045], [-0.52, 0.36, 0.045], [-0.36, 0.4, 0.04]]) { const m = new THREE.Mesh(geo, pm); m.scale.set(r * 1.5, r * 0.55, r); m.position.set(x, 0.05, z); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.receiveShadow = true; g.add(m); SX.puffs.push({ m, x, z, ph: x * 50 }); }          // 下段山脊没进云里的那一截
      let n = 0; for (let j = 0; j < 70 && n < 46; j++) { const x = -0.6 + evHash(j, 1) * 1.15, z = -0.45 + evHash(j, 2) * 0.9, h = evGround(x, z); if (h < 0.0 || h > 0.12) continue; if (Math.hypot((x + 0.07) / 0.76, (z - 0.05) / 0.56) > 0.8) continue; const r = 0.03 + evHash(j, 3) * 0.035, m = new THREE.Mesh(geo, pm); m.scale.set(r * 1.5, r * 0.5, r); m.position.set(x, 0.05 + r * 0.12, z); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.receiveShadow = true; g.add(m); SX.puffs.push({ m, x, z, ph: j }); n++; }          // 一团团云贴在山脚边
      for (let j = 0; j < 26; j++) { const a = (j / 26) * Math.PI * 2, rr = 0.55 + evHash(j, 7) * 0.22, x = -0.07 + Math.cos(a) * 0.72 * rr, z = 0.05 + Math.sin(a) * 0.52 * rr, r = 0.03 + evHash(j, 8) * 0.03, m = new THREE.Mesh(geo, pm); m.scale.set(r * 1.6, r * 0.45, r); m.position.set(x, 0.045, z); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; g.add(m); SX.puffs.push({ m, x, z, ph: j + 100 }); }          // 云海上起伏的云头
      SX.peaks = [[-0.52, -0.34, 0.07, 0.11, 1], [-0.26, -0.46, 0.06, 0.11, 2], [0.5, -0.4, 0.08, 0.13, 3], [0.6, 0.2, 0.05, 0.09, 4], [-0.66, 0.02, 0.05, 0.09, 5], [0.32, -0.5, 0.05, 0.09, 6]].map(([x, z, r, h, s]) => { const m = evPeak(r, h, s); m.position.set(x, 0, z); g.add(m); return m; });
      return g;
    };
    // ── 1960 年的登山队员：厚棉衣、棉帽带护耳、背包、手套
    const EVPUFF = { hip: 0.074, waist: 0.071, chest: 0.084, sho: 0.088, neck: 0.026, depth: 0.82 };
    const evClimber = (o) => {
      const H = EV.H, mats = [], mk = (c, r = 0.85) => { const m = M(c, r); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xd6a982, 0.6), suit = mk(o.suit), pants = mk(o.pants ?? 0x34363c), boot = mk(0x2a2420, 0.6), cap = mk(o.cap ?? o.suit), fur = mk(o.fur ?? 0xd8ccb6, 0.95), pack = mk(o.pack ?? 0x6a6450), mitt = mk(0x2e2a26, 0.8);
      const P = body(H, { thigh: pants, shin: pants, foot: boot, torso: suit, upper: suit, fore: suit, skin, shape: EVPUFF }, 0.096);
      for (const i of [0, 1]) {
        mesh(limb(0.032 * H, 0.028 * H, 0.15 * H, 0.004 * H), suit, P.sh[i]); mesh(limb(0.027 * H, 0.022 * H, 0.13 * H, 0.003 * H), suit, P.el[i]);          // 棉袄的袖子鼓鼓的
        const mt = mesh(new THREE.SphereGeometry(0.022 * H, 10, 8), mitt, P.hand[i], 0, -0.016 * H, 0); mt.scale.set(0.9, 1.25, 0.8);          // 手套
        mesh(limb(0.046 * H, 0.037 * H, 0.22 * H, 0.004 * H), pants, P.thigh[i]);          // 棉裤
      }
      P.boots = []; for (const i of [0, 1]) P.boots.push(mesh(limb(0.034 * H, 0.032 * H, 0.08 * H), boot, P.shin[i], 0, -0.145 * H, 0));          // 高帮登山靴
      P.feet = P.shin.map((s) => s.children.find((c) => c.geometry && c.geometry.type === 'SphereGeometry'));
      { const c = mesh(new THREE.SphereGeometry(0.064 * H, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), cap, P.head, 0, 0.006 * H, -0.004 * H); c.scale.set(0.98, 1.08, 1.04);          // 棉帽
        const br = mesh(new THREE.TorusGeometry(0.056 * H, 0.012 * H, 6, 20, Math.PI * 1.25), fur, P.head, 0, 0.022 * H, 0.004 * H); br.rotation.set(Math.PI / 2 - 0.18, 0, -0.125 * Math.PI);          // 帽檐一圈毛边
        for (const s of [-1, 1]) { const f = mesh(new THREE.BoxGeometry(0.018 * H, 0.06 * H, 0.05 * H), fur, P.head, s * 0.058 * H, -0.018 * H, -0.004 * H); f.rotation.z = s * 0.12; } }          // 护耳
      { const b = mesh(new THREE.BoxGeometry(0.12 * H, 0.17 * H, 0.07 * H), pack, P.spine, 0, 0.19 * H, -0.085 * H); b.rotation.x = 0.05; mesh(new THREE.CylinderGeometry(0.026 * H, 0.026 * H, 0.13 * H, 10), pack, P.spine, 0, 0.3 * H, -0.09 * H).rotation.z = Math.PI / 2; }          // 背包、上面捆着的睡袋卷
      P.suitM = suit; P.capM = cap; P.pantsM = pants; P.packM = pack; P.mats = mats; if (P.faceM) mats.push(P.faceM); for (const m of mats) m.userData.inkFg = true; P.sock = M(0x8c8780, 0.9); P.sock.userData.inkFg = true; P.bootM = boot;
      P.root.visible = false; TH.add(P.root); setFace(P, 'focus'); return P;
    };
    const evBirdMake = () => { const g = new THREE.Group(), bm = M(0x222226, 0.6), bk = M(0xe2b23a, 0.5); bm.userData.inkFg = bk.userData.inkFg = true; mesh(new THREE.SphereGeometry(0.006, 10, 8), bm, g).scale.set(0.8, 0.8, 2.0); mesh(new THREE.SphereGeometry(0.0045, 8, 6), bm, g, 0, 0.003, 0.011); mesh(new THREE.ConeGeometry(0.0013, 0.005, 5), bk, g, 0, 0.002, 0.016).rotation.x = Math.PI / 2; const wl = joint(g, -0.004, 0.002, 0), wr = joint(g, 0.004, 0.002, 0); mesh(new THREE.BoxGeometry(0.022, 0.0012, 0.01), bm, wl, -0.011, 0, 0); mesh(new THREE.BoxGeometry(0.022, 0.0012, 0.01), bm, wr, 0.011, 0, 0); mesh(new THREE.BoxGeometry(0.008, 0.0012, 0.01), bm, g, 0, 0, -0.012); g.userData.w = [wl, wr]; g.visible = false; TH.add(g); SX.birdMats = [bm, bk]; return g; };          // 一只黑色的鸟（黄嘴）：扇着翅膀
    const evFlagTex = () => canvasTex(192, 128, (x, w, h) => { x.fillStyle = '#d42a24'; x.fillRect(0, 0, w, h); const star = (cx, cy, r, rot) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.38 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fillStyle = '#ffde00'; x.fill(); }; const u = w / 30; star(5 * u, 5 * u, 3 * u, 0); [[10, 2], [12, 4], [12, 7], [10, 9]].forEach(([a, b]) => star(a * u, b * u, u, Math.atan2(5 - b, 5 - a) + Math.PI / 2)); });
    const evFlag = () => { const g = new THREE.Group(), pole = M(0xd8d4cc, 0.5), cl = M(0xffffff, 0.8, { map: evFlagTex(), side: THREE.DoubleSide }); cl.userData.inkKeepTextures = true; pole.userData.inkFg = cl.userData.inkFg = true; SX.flagMats = [pole, cl]; mesh(new THREE.CylinderGeometry(0.0014, 0.0017, 0.13, 6), pole, g, 0, 0.065, 0); const cg = new THREE.PlaneGeometry(0.072, 0.048, 14, 6); cg.translate(-0.036, 0, 0); SX.flagGeo = cg; SX.flagX0 = Float32Array.from(cg.attributes.position.array); const c = mesh(cg, cl, g, 0, 0.104, 0); c.castShadow = false; SX.flagCloth = c; const hb = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.12, 0.012), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); hb.position.set(-0.034, 0.07, 0); hb.userData.noOutline = true; hb.userData.noFrame = true; hb.raycast = () => {}; g.add(hb); return g; };          // 看不见的一块：点旗面、旗杆之间都算点到国旗          // 国旗：旗杆、旗面往左（东）飘
    // ── 后来的登山者：一组能换衣服的人（第 1、4、5 段的不同年代、不同的人；换衣服只在看不见的时候换）
    const evDress = (F, o) => { F.dress = o; const set = (m, c) => { if (m && c != null) { m.userData.base.setHex(c); m.color.setHex(c); } }; set(F.suitM, o.suit); set(F.capM, o.cap ?? o.suit); set(F.pantsM, o.pants ?? 0x34363c); set(F.packM, o.pack ?? 0x6a6450); };
    const DR = {
      you: { suit: 0x9aabbb, cap: 0x7a8c9e, pants: 0x3a3f48, pack: 0x55606e },          // 代表“你”的人：浅灰蓝
      teal: { suit: 0x2f6b6a, cap: 0x24504f }, ochre: { suit: 0xa07b3c, cap: 0x7a5d2c }, navy: { suit: 0x34405e, cap: 0x2a3449 }, sage: { suit: 0x5f6f5a, cap: 0x4a5846 }, slate: { suit: 0x55606e, cap: 0x434c58 }, mustard: { suit: 0xa8853c, cap: 0x86692e }, plum: { suit: 0x5e4a5c, cap: 0x4a3a48 },
      y75a: { suit: 0x34405a, cap: 0x2a3449 }, y75b: { suit: 0x5f6448, cap: 0x4c503a }, y75c: { suit: 0x6a6f78, cap: 0x555a62 },          // 1975：厚棉衣
      red20: { suit: 0x9a3a30, cap: 0x7e2e27, pants: 0x3a2f2e, pack: 0x5a4a44 },          // 2020：红衣压暗成砖红
    };
    const evMallory = () => {          // 马洛里：1920 年代的粗呢外套、马裤、绑腿、毡帽、围巾
      const H = EV.H, mats = [], mk = (c, r = 0.85) => { const m = M(c, r); mats.push(m); return m; };
      const skin = mk(0xe2b896, 0.6), tweed = mk(0x7a6248, 0.92), breech = mk(0x6b5a44, 0.9), puttee = mk(0xa89a7a, 0.92), boot = mk(0x3a2a1e, 0.6), hat = mk(0x5a4a3a, 0.85), scarf = mk(0xd8d0bc, 0.9);
      const P = body(H, { thigh: breech, shin: puttee, foot: boot, torso: tweed, upper: tweed, fore: tweed, skin, shape: MAN }, 0.09);
      mesh(new THREE.CylinderGeometry(0.048 * H, 0.056 * H, 0.05 * H, 16), hat, P.head, 0, 0.06 * H, -0.004 * H); mesh(new THREE.CylinderGeometry(0.095 * H, 0.095 * H, 0.006 * H, 22), hat, P.head, 0, 0.036 * H, 0);          // 毡帽
      const sc = mesh(new THREE.TorusGeometry(0.03 * H, 0.012 * H, 6, 16), scarf, P.spine, 0, 0.318 * H, 0.004 * H); sc.rotation.x = Math.PI / 2;          // 围巾
      { const c = mesh(lathe([[0.078 * H, 0], [0.082 * H, -0.06 * H], [0.086 * H, -0.13 * H]], 20), tweed, P.spine, 0, 0.035 * H, 0); c.scale.z = 0.7; c.material.side = THREE.DoubleSide; }          // 外套的下摆
      for (const i of [0, 1]) mesh(limb(0.024 * H, 0.022 * H, 0.1 * H), puttee, P.shin[i], 0, -0.07 * H, 0);          // 绑腿
      P.mats = mats; if (P.faceM) mats.push(P.faceM); for (const m of mats) m.userData.inkFg = true; P.root.visible = false; TH.add(P.root); setFace(P, 'neutral'); return P;
    };
    const evThermoTex = () => canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#ece6d6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2a2a2e'; x.fillStyle = '#2a2a2e'; x.lineWidth = 2; for (let i = 0; i <= 8; i++) { const y = 40 + i * 21; x.beginPath(); x.moveTo(40, y); x.lineTo(i % 2 ? 50 : 56, y); x.stroke(); } x.font = 'bold 20px Arial'; x.textAlign = 'left'; x.fillText('0', 6, 47); x.font = 'bold 15px Arial'; x.fillText('–30', 2, 177); });          // 温度计的刻度：0 在上，–30 在下
    const EVTH = { y0: 0.054, y30: 0.022 };          // 刻度 0 和 –30 在温度计上的高度
    const evThermo = () => { const g = new THREE.Group(), bd = M(0xffffff, 0.8, { map: evThermoTex() }), gl = M(0xf2f4f6, 0.3), red = M(0xc8282a, 0.5), st = M(0x5a4a3a, 0.8); bd.userData.inkKeepTextures = true; for (const m of [bd, gl, red, st]) m.userData.inkFg = true; SX.thermoMats = [bd, gl, red, st];
      mesh(new THREE.BoxGeometry(0.02, 0.068, 0.003), bd, g, 0, 0.042, 0); mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.056, 8), gl, g, 0.004, 0.044, 0.003); mesh(new THREE.SphereGeometry(0.0034, 10, 8), red, g, 0.004, 0.014, 0.003); mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.03, 5), st, g, 0, -0.006, 0);
      const col = (SX.thermoCol = mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 1, 6), red, g, 0.004, 0.016, 0.0034)); col.geometry.translate(0, 0.5, 0); return g; };          // 插在雪里的温度计：一块刻度板、玻璃管、红柱
    const evLadder = () => { const g = new THREE.Group(), al = M(0xb9bdc2, 0.45, { metalness: 0.3 }); al.userData.inkFg = true; SX.ladderMats = [al]; const L = (SX.ladderL = 0.27); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.0028, L, 0.0028), al, g, s * 0.014, L / 2, 0); for (let y = 0.02; y < L; y += 0.026) mesh(new THREE.CylinderGeometry(0.0011, 0.0011, 0.028, 5), al, g, 0, y, 0).rotation.z = Math.PI / 2; g.rotation.order = 'YXZ'; return g; };          // 中国梯：两根梯帮、一级级横档（原点在梯脚）
    const evBeacon = () => { const g = new THREE.Group(), red = M(0xc4382e, 0.6), wh = M(0xeeeae2, 0.6), ant = M(0xf2f2f0, 0.5); for (const m of [red, wh, ant]) m.userData.inkFg = true; SX.beaconMats = [red, wh, ant]; const top = new V3(0, 0.15, 0);
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.4, f = new V3(Math.cos(a) * 0.034, 0, Math.sin(a) * 0.034); for (const [k0, k1, m] of [[0, 0.5, red], [0.5, 0.75, wh], [0.75, 1, red]]) { const p0 = f.clone().lerp(top, k0), p1 = f.clone().lerp(top, k1), d = p1.clone().sub(p0), L = d.length(), c = mesh(new THREE.CylinderGeometry(0.0019, 0.0019, L, 6), m, g); c.position.copy(p0).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); } }
      for (const y of [0.05, 0.1]) { const r = 0.034 * (1 - y / 0.15), ring = mesh(new THREE.TorusGeometry(r, 0.0013, 5, 3), red, g, 0, y, 0); ring.rotation.x = Math.PI / 2; ring.rotation.z = 0.4; }
      mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.008, 8), red, g, 0, 0.154, 0);
      const an = (SX.antenna = joint(g, 0, 0.158, 0)); mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.022, 5), ant, an, 0, 0.011, 0); mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.003, 18), ant, an, 0, 0.024, 0); an.scale.setScalar(0.001); an.visible = false;          // 2020 年装上的测量天线（一个白色的圆盘）
      return g; };          // 红色觇标：三条腿的铁架子，中间一道白
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), EV.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), EV.DIR); };          // 只在第一次开始读时取一次景；五段同一个取景，镜头不自己动
    const evPropMk = (k, apply) => { SX.props[k] = { k: 0, set: false, st: {}, apply }; };
    const evProp = (k, want, st = {}) => { const P = SX.props[k]; P.k = want; P.set = true; P.st = st; };
    const buildMore = () => {
      frameBox('stage', 0.0, 0.38, 0.04, 1.16, 0.7, 0.56, TH); frameBox('stageC', 0.0, 0.345, 0.255, 1.16, 0.77, 0.99, TH);          // 段落卡开着：框往镜头这边伸长一些（不伸到桌面下面），前景留给段落卡          // 五段共用的取景
      SX.props = {};
      SX.anchorP = piece(new THREE.Group(), 0, 0, false);          // 一块看不见的“布景”：台上有它，引擎换段时就不清空（这个地方一直在）
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      SX.clouds = evClouds(); place.add(SX.clouds);
      const mtn = (SX.mtn = joint(place, 0, 0, 0));
      SX.whole = evWhole(); place.add(SX.whole); SX.whole.visible = false; SX.whole.scale.set(1, 0.001, 1);          // 整座珠峰（和第二台阶这一角轮流在台上）          // 山（第 1 段从云里升起来；别的段一直在）
      SX.massif = evMassif(); mtn.add(SX.massif);
      { const cm = M(0xf2f5f8, 0.9, { flatShading: true }); cm.userData.inkFg = true; SX.capM = cm; const g = new THREE.ConeGeometry(0.044, 0.05, 7, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0.024) p.setXYZ(i, p.getX(i) * (0.9 + evHash(i, 2) * 0.25), p.getY(i), p.getZ(i) * (0.9 + evHash(i, 5) * 0.25)); g.computeVertexNormals(); SX.cap = new THREE.Mesh(g, cm); SX.cap.position.set(EV.A[0], EV.A[1] - 0.021, EV.A[2]); SX.cap.castShadow = true; SX.cap.raycast = () => {}; SX.cap.userData.noFrame = true; mtn.add(SX.cap); }          // 峰顶那一顶雪（“最高的地方”）
      SX.wall = evWall(); mtn.add(SX.wall); ACT.folk.mats.push(...SX.wallMats);
      { const rm = M(0x4f4842, 0.92, { flatShading: true }); rm.userData.inkFg = true; const r = evAlong(EVUPP(), 0.13), d = r.dir.clone().normalize(), p = r.p.clone().add(new V3(d.z, 0, -d.x).multiplyScalar(-0.022)); SX.shelter = new THREE.Group(); [[0, 0, 0.024, 0.02, 0.02], [0.016, -0.004, 0.016, 0.014, 0.015]].forEach(([dx, dz, w, h, dd], i) => { const b = evRock(w, h, dd, 30 + i * 7, rm); b.position.set(dx, h / 2 - 0.004, dz); b.castShadow = true; b.raycast = () => {}; b.userData.noFrame = true; SX.shelter.add(b); }); SX.shelter.position.set(p.x, evGround(p.x, p.z), p.z); SX.shelter.rotation.y = Math.atan2(d.x, d.z); mtn.add(SX.shelter); SX.liuRest = r.p.clone().add(new V3(d.z, 0, -d.x).multiplyScalar(-0.004)).add(d.clone().multiplyScalar(-0.02)); }          // 上段山脊上一块避风的石头（刘连满留守的地方，约 8,700 米）
      { const R = [EV.T1.clone(), new V3(EV.U1[0], 0, EV.U1[1]), new V3(EV.U2[0], 0, EV.U2[1]), new V3(EV.A[0], 0, EV.A[2])], Lr = evPlen(R), pts = []; for (let i = 0; i <= 40; i++) { const r = evAlong(R, (i / 40) * Lr); pts.push(new V3(r.p.x, evH(r.p.x, r.p.z) + 0.002, r.p.z)); } SX.ridgeInk = inkLine(pts, 0.0011); mtn.add(SX.ridgeInk); }          // 东北山脊：从台阶顶一路通到峰顶的那道棱，描一道墨线
      // 雪旗：峰顶往左（东）拖出去的一道雪
      { const N = 36, pos = new Float32Array(N * 3), soft = canvasTex(32, 32, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }); SX.soft = soft;
        const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); SX.plume = new THREE.Points(gg, new THREE.PointsMaterial({ map: soft, size: 0.03, color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false })); SX.plume.frustumCulled = false; SX.plume.userData.noFrame = true; SX.plume.raycast = () => {}; SX.plume.renderOrder = 20; SX.plumeJ = Array.from({ length: N }, (_, i) => [evHash(i, 11), evHash(i, 12) - 0.5, evHash(i, 13) - 0.5]); mtn.add(SX.plume); SX.plumeK = 1; SX.plumeTo = 1;
        const wisp = canvasTex(512, 128, (x, w, h) => { x.clearRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const cx = evHash(i, 31) * w, cy = h * (0.5 + (evHash(i, 32) - 0.5) * 0.7), L = 60 + evHash(i, 33) * 200, th = 4 + evHash(i, 34) * 12, g = x.createLinearGradient(cx - L / 2, 0, cx + L / 2, 0), a = 0.25 + evHash(i, 35) * 0.35; g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; for (const dx of [-w, 0, w]) x.fillRect(cx - L / 2 + dx, cy - th / 2, L, th); } }, [1, 1]);          // 一缕缕被风拉长的雪（左右接得上，可以一直往左流）
        const fade = canvasTex(256, 64, (x, w, h) => { const id = x.createImageData(w, h), d = id.data; for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) { const u = xx / w, v = (yy / h - 0.5) * 2, spread = 0.25 + 0.75 * (1 - u), a = Math.pow(u, 0.7) * Math.exp(-(v * v) / (2 * (0.42 * spread) ** 2)) * Math.min(1, (1 - u) * 14 + 0.2), k = (yy * w + xx) * 4; d[k] = d[k + 1] = d[k + 2] = Math.max(0, Math.min(255, a * 255)); d[k + 3] = 255; } x.putImageData(id, 0, 0); });          // 贴着峰顶最浓，往左越来越散、越淡
        const mkPl = (A, parent) => [[0.4, 0.1, 1.0, 0.05, 0], [0.3, 0.07, 0.9, 0.08, 0.012], [0.48, 0.14, 0.7, 0.035, -0.012]].map(([L, Hh, op, sp, dy], i) => { const tx = wisp.clone(); tx.needsUpdate = true; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1.4, 1); const m = new THREE.Mesh(new THREE.PlaneGeometry(L, Hh).translate(-L / 2, 0, 0), new THREE.MeshBasicMaterial({ map: tx, alphaMap: fade, transparent: true, opacity: op, depthWrite: false, toneMapped: false, color: 0xf6f9fc, side: THREE.DoubleSide })); m.position.set(A[0] + 0.004, A[1] - 0.012 + dy, A[2] + 0.004 * i); m.rotation.set(-0.25, 0, 0.07 + 0.03 * i); m.renderOrder = 21; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.userData.sp = sp; m.userData.op0 = op; m.userData.rz = m.rotation.z; parent.add(m); return m; });
        SX.plumes = [...mkPl(EV.A, mtn), ...mkPl(EVW.A, SX.whole)]; }
      // 风雪（第 1 段 survive、第 5 段 dangerous）：峰顶一阵横着吹的雪
      { const N = 150, pos = new Float32Array(N * 3), gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); SX.storm = new THREE.Points(gg, new THREE.PointsMaterial({ map: SX.soft, size: 0.035, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); SX.storm.frustumCulled = false; SX.storm.userData.noFrame = true; SX.storm.raycast = () => {}; SX.storm.renderOrder = 22; SX.storm.visible = false; SX.stormA = EV.A; SX.stormJ = Array.from({ length: N }, (_, i) => [evHash(i, 41), evHash(i, 42), evHash(i, 43), evHash(i, 44)]); place.add(SX.storm);
        evPropMk('storm', (k, st) => { SX.storm.visible = k > 0.01; SX.stormK = k; SX.stormW = st.wide ?? 0; }); }
      // 星星（夜里出来）
      { const N = 46, pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const x = -0.62 + evHash(i, 21) * 1.24, y = 0.22 + evHash(i, 22) * 0.58, z = -0.42 - evHash(i, 23) * 0.2; let hid = false; for (let k = 0; k < 40 && !hid; k++) { const d = k * 0.03, py = y + d * EV.DIR[1], pz = z + d * EV.DIR[2]; if (Math.max(evPyr(x, pz), evSeg(x, pz, EVUP)) > py - 0.03) hid = true; } if (hid) { pos[i * 3 + 1] = -9; continue; } pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; } const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const starT = canvasTex(64, 64, (x, w, h) => { x.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 - Math.PI / 2, r = i % 2 ? 7 : 26; x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } x.closePath(); x.fillStyle = '#fff6d6'; x.fill(); x.lineWidth = 3.5; x.strokeStyle = 'rgba(24,23,28,0.85)'; x.stroke(); });          // 一颗星：四个尖、一圈细墨线（和画风一样）
        SX.stars = new THREE.Points(gg, new THREE.PointsMaterial({ map: starT, size: 0.13, alphaTest: 0.3, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); SX.stars.frustumCulled = false; SX.stars.userData.noFrame = true; SX.stars.raycast = () => {}; SX.stars.visible = false; TH.add(SX.stars); }
      // 人：1960 年的四个人（刘连满藏青、屈银华土黄、王富洲灰蓝、贡布绛红）；后来的登山者八个（换衣服用）；马洛里
      SX.liu = evClimber({ suit: 0x2f3b55, cap: 0x2a3449 }); SX.qu = evClimber({ suit: 0x8a7a50, cap: 0x6e6240 }); SX.wang = evClimber({ suit: 0x5d6b7a, cap: 0x4a5664 }); SX.gongbu = evClimber({ suit: 0x7a3a34, cap: 0x5e2e2a, skin: 0xb98a66 });
      SX.team = [SX.liu, SX.qu, SX.wang, SX.gongbu];
      SX.pool = Array.from({ length: 8 }, () => evClimber({ suit: 0x55606e }));
      SX.mallory = evMallory();
      SX.all = SX.figs = [...SX.team, ...SX.pool, SX.mallory]; for (const F of SX.figs) ACT.bal.mats.push(...F.mats);
      { const h = (SX.hammer = joint(SX.qu.hand[1], 0, -0.02 * EV.H, 0)), hm = M(0x3a3632, 0.5), wd = M(0x8a6a48, 0.8); hm.userData.inkFg = wd.userData.inkFg = true; mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 0.016, 5), wd, h, 0, 0, 0.004).rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(0.008, 0.003, 0.003), hm, h, 0, 0, 0.012); h.visible = false; }          // 屈银华手里的锤子
      { const a = (SX.axe = joint(SX.gongbu.hand[1], 0, -0.02 * EV.H, 0)); a.userData.k = 1.5; const wd = M(0x7a5a3a, 0.8), mt = M(0x6e7278, 0.4); wd.userData.inkFg = mt.userData.inkFg = true; mesh(new THREE.CylinderGeometry(0.001, 0.001, 0.07, 5), wd, a, 0, -0.025, 0.004); const hd = mesh(new THREE.BoxGeometry(0.003, 0.003, 0.024), mt, a, 0, 0.009, 0.004); hd.rotation.x = 0.15; }          // 贡布手里的冰镐
      SX.boots = new THREE.Group(); for (const s of [-1, 1]) { const b = mesh(limb(0.034 * EV.H, 0.032 * EV.H, 0.08 * EV.H), SX.qu.bootM, SX.boots, s * 0.006, 0.008, 0); b.rotation.x = Math.PI / 2 - 0.3; } SX.boots.visible = false; mtn.add(SX.boots);          // 他脱下来放在雪上的靴子
      { const pm = M(0x8d8f94, 0.4); pm.userData.inkFg = true; SX.piton = mesh(new THREE.CylinderGeometry(0.0012, 0.0005, 0.012, 5), pm, SX.wall, 0.0, 0.2, 0.022); SX.piton.rotation.x = Math.PI / 2; SX.piton.visible = false; }          // 打进岩缝的钢锥
      { const rm = M(0xc6a06a, 0.8); rm.userData.inkFg = true; SX.rope = mesh(new THREE.CylinderGeometry(0.0011, 0.0011, 1, 5), rm, SX.wall, -0.012, 0, 0.024); SX.rope.geometry.translate(0, -0.5, 0); SX.rope.visible = false; }          // 从台阶顶垂下来的绳子
      SX.bird = evBirdMake();
      SX.flag = evFlag(); SX.flag.position.set(EV.A[0], evGround(EV.A[0], EV.A[2]) - 0.004, EV.A[2]); SX.flag.visible = false; mtn.add(SX.flag); ACT.chopin.mats.push(...SX.flagMats);
      SX.thermo = evThermo(); SX.thermo.position.set(-0.29, evGroundW(-0.29, 0.3), 0.3); SX.thermo.visible = false; SX.whole.add(SX.thermo); ACT.chopin.mats.push(...SX.thermoMats);
      SX.ladder = evLadder(); SX.ladder.visible = false; mtn.add(SX.ladder); ACT.chopin.mats.push(...SX.ladderMats);
      SX.beacon = evBeacon(); SX.beacon.position.set(EV.A[0] - 0.012, evGround(EV.A[0] - 0.012, EV.A[2] - 0.01) - 0.006, EV.A[2] - 0.01); SX.beacon.visible = false; mtn.add(SX.beacon); ACT.chopin.mats.push(...SX.beaconMats);
      // 第 2 段：1960 年以前的旧脚印（到第二台阶脚下就断了）、那条“死亡之路”
      { const fm = M(0x8592a2, 0.9); fm.userData.inkFg = true; SX.printM = fm; const g = (SX.prints = new THREE.Group()), geo = new THREE.CircleGeometry(1, 10), path = [evLowPath(0.26), evLowPath(0.13), EV.S0.clone(), evS(-0.15, 0.02), evS(-0.06, 0)], L = evPlen(path); SX.printN = 26;
        for (let i = 0; i < SX.printN; i++) { const r = evAlong(path, (i / (SX.printN - 1)) * L), d = r.dir.clone().normalize(), s = i % 2 ? 1 : -1, p = r.p.clone().add(new V3(-d.z, 0, d.x).multiplyScalar(0.006 * s)), m = new THREE.Mesh(geo, fm); m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(d.x, d.z); m.scale.set(0.0045, 0.008, 1); m.position.set(p.x, evGround(p.x, p.z) + 0.0015, p.z); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; g.add(m); }
        g.visible = false; mtn.add(g); }
      { const rm = M(0x8a201c, 0.7, { transparent: true, opacity: 0 }); rm.userData.inkFg = true; SX.roadM = rm; ACT.folk.mats.push(rm); const pts = [], add = (q, dy = 0.003) => pts.push(new V3(q.x, evGround(q.x, q.z) + dy, q.z));
        for (const b of [0.26, 0.2, 0.13, 0.06, 0]) add(evLowPath(b)); for (let a = -0.26; a < -0.04; a += 0.04) add(evS(a, 0)); add(evS(-0.03, 0)); pts.push(evS(-0.03, 0, EV.ty + 0.003)); const R = [EV.T1.clone(), new V3(EV.U1[0], 0, EV.U1[1]), new V3(EV.U2[0], 0, EV.U2[1]), new V3(EV.A[0], 0, EV.A[2])], Lr = evPlen(R); add(evS(0.03, 0)); for (let i = 0; i <= 14; i++) { const r = evAlong(R, (i / 14) * Lr); add(r.p); }
        const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.2); SX.road = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.0046, 5, false), rm); SX.road.raycast = () => {}; SX.road.userData.noFrame = true; SX.road.userData.noOutline = true; SX.road.visible = false; mtn.add(SX.road);
        const gm = M(0x4a4f58, 0.8, { transparent: true, opacity: 0 }); gm.userData.inkFg = true; SX.roadGM = gm; SX.roadG = new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.0038, 5, false), gm); SX.roadG.raycast = () => {}; SX.roadG.userData.noFrame = true; SX.roadG.userData.noOutline = true; SX.roadG.visible = false; mtn.add(SX.roadG); }          // 死亡之路：顺着山脊一路到峰顶，读到时暗下来、发红
      // 第 5 段：罩住峰顶又散开的云
      { const pm = envM(0xf3f5f8, 1.0), geo = new THREE.SphereGeometry(1, 16, 10);
        const g2 = (SX.capCloud = new THREE.Group()); SX.capP = []; for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2 * 1.6, r = 0.022 + evHash(i, 61) * 0.02, m = new THREE.Mesh(geo, pm); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; g2.add(m); SX.capP.push({ m, a, d: 0.035 + evHash(i, 62) * 0.04, y: EVW.A[1] - 0.07 + evHash(i, 63) * 0.08, r }); } g2.visible = false; SX.whole.add(g2); }
      // 出场、退场慢慢来的道具（不是一帧出现、一帧消失）
      const sc = (o, k) => { o.visible = k > 0.002; o.scale.setScalar(Math.max(0.001, k)); };
      evPropMk('flag', (k, st) => { const f = SX.flag; f.visible = k > 0.002; if (!f.visible) return; f.scale.set(Math.max(0.001, k), Math.max(0.001, k * (st.pole ?? 1)), Math.max(0.001, k)); const c = st.cloth ?? 1; SX.flagCloth.scale.set(Math.max(0.001, c), Math.max(0.001, 0.25 + 0.75 * c), 1); });
      evPropMk('boots', (k) => sc(SX.boots, k)); evPropMk('piton', (k) => sc(SX.piton, k)); evPropMk('hammer', (k) => sc(SX.hammer, k)); evPropMk('axe', (k) => sc(SX.axe, k * 1.5));
      evPropMk('rope', (k, st) => { SX.rope.visible = k > 0.002; SX.rope.position.y = EV.ty - EV.ly; SX.rope.scale.set(Math.max(0.001, k), Math.max(0.001, (EV.ty - EV.ly) * (st.len ?? 1) * k), Math.max(0.001, k)); });
      evPropMk('bird', (k) => { if (k <= 0.002) SX.bird.visible = false; });
      evPropMk('thermo', (k, st) => { sc(SX.thermo, k); SX.thermoCol.scale.y = Math.max(0.001, (st.col ?? EVTH.y0) - 0.016); });
      evPropMk('prints', (k, st) => { const g = SX.prints; g.visible = k > 0.002; const T = st.t ?? 99, n = SX.printN; g.children.forEach((m, i) => { const ti = 0.3 + i * 0.115, q = evC((T - ti) / 0.14), last = i === n - 1 ? 1 + 0.5 * Math.sin(evC((T - ti - 0.25) / 0.5) * Math.PI) : 1, sc = (q < 1 ? 1.25 * evSS(q) : 1) * last * k; m.visible = sc > 0.01; m.scale.set(0.0045 * sc, 0.008 * sc, 1); }); });          // 一步一个脚印往上出现，到台阶下最后一个印子顿一下
      evPropMk('road', (k, st) => { const gr = (st.grey ?? 1) * k, rd = (st.red ?? 1); SX.roadG.visible = gr > 0.002; SX.roadGM.opacity = 0.85 * gr; SX.road.visible = k > 0.002 && rd > 0.002; const ic = SX.road.geometry.index.count; SX.road.geometry.setDrawRange(0, Math.floor((ic * rd) / 6) * 6); SX.roadM.opacity = 0.95 * k; });          // 死亡之路：先整条暗下来，再从下往上一路变红
      evPropMk('capCloud', (k, st) => { const g = SX.capCloud; g.visible = k > 0.002; const part = st.part ?? 0; for (const q of SX.capP) { const d = q.d + part * 0.14, s = q.r * Math.max(0.001, k) * Math.max(0.001, 1 - part); q.m.position.set(EVW.A[0] + Math.cos(q.a) * d, q.y + part * 0.03, EVW.A[2] + Math.sin(q.a) * d * 0.8); q.m.scale.set(s * 1.3, s * 0.95, s * 1.1); q.m.visible = s > 0.002; } });
      evPropMk('ladder', (k, st) => { const g = SX.ladder; g.visible = k > 0.002; if (!g.visible) return; const L = evLean(); g.position.copy(st.foot ?? L.foot); const y = (st.dir ?? L.dir).clone().normalize(), x = new V3().crossVectors(y, new V3(0, 1, 0)); if (x.lengthSq() < 1e-4) x.set(EV.v[0], 0, EV.v[1]); x.normalize(); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, new V3().crossVectors(x, y))); g.scale.setScalar(Math.max(0.001, k)); });
      evPropMk('beacon', (k, st) => { const g = SX.beacon; g.visible = k > 0.002; g.scale.set(Math.max(0.001, k), Math.max(0.001, k * (st.rise ?? 1)), Math.max(0.001, k)); const a = st.ant ?? 0; SX.antenna.visible = a > 0.002; SX.antenna.scale.setScalar(Math.max(0.001, a)); for (const m of SX.beaconMats) { m.emissive.setRGB(1, 0.85, 0.5); m.emissiveIntensity = (st.glow ?? 0) * 0.55; } });
      evPropMk('sun', (k) => { for (const m of [SX.capM, SX.capWM]) { m.emissive.setRGB(1, 0.78, 0.45); m.emissiveIntensity = 0.45 * k; } });
      evPropMk('stars', () => {});
    };
    const ensurePaper = () => {};
    const evResetFig = (F) => { F.root.visible = false; F.root.scale.setScalar(1); F.ride = false; F.yawInit = false; F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.wasVis = false; F.used = -1; F.pointT = null; if (F === SX.mallory) setFace(F, 'neutral'); if (F.boots) { for (const b of F.boots) b.visible = true; for (const f of F.feet) if (f) f.material = F.bootM; } };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); SX.mtnK = 0; SX.mtnTo = 0; SX.wholeK = 0; SX.wholeTo = 0; if (SX.whole) { SX.whole.visible = false; SX.whole.scale.set(1, 0.001, 1); } SX.cloudK = 0; SX.cloudTo = 0; SX.plumeK = 0; SX.plumeTo = 0; for (const F of SX.figs) evResetFig(F); for (const k in SX.props) { SX.props[k].k = 0; SX.props[k].set = false; SX.props[k].apply(0, {}); } SX.bird.visible = false; SX.stars.visible = false; SX.on = null; SX.prevT = -1; SX.gust = 0; SX.wxT = null; };
    const KEEP = { p1: [], p2: [], p3: [], p4: [], p5: [] };
    const sceneTo = (key) => {          // 换段：地方一直在；1960 年的四个人从第 2 段接着演到第 3 段，别的人、东西慢慢退场
      PIECES.forEach((P, i) => { if (P.to > 0 && P !== SX.anchorP) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) { F.root.visible = false; }
      for (const F of SX.figs) { F.wasVis = key === 'p3' && SX.team.includes(F) && F.root.visible && F.root.scale.x > 0.9; F.used = -1; }
      SX.on = null; SX.prevT = -1; SX.wxT = null;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const evFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = evFol(fn); SP.angTo = o.ang ?? 0.35; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const evTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * F.root.scale.y + dy, 0);
    const evPlace = (key) => { rise(SX.anchorP, 0); G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.cloudTo = 1; if (key !== 'p1') { SX.mtnTo = 1; SX.wholeTo = 0; SX.plumeTo = 1; } else SX.mtnTo = 0; SX.on = key; };          // 每一段开头：这个地方在（第 1 段山和雪旗跟着读出来）
    const evWallTop = () => toTH(SX.wall, 0, EV.ty - EV.ly + 0.03, 0);
    // 飘出的短语：从它说的那个人、那样东西上方升起来（偏一点，避开脸和正在做的动作）
    const EVPH = [
      [/wonders/, () => new V3(EVW.A[0] + 0.17, EVW.A[1] + 0.03, EVW.A[2] + 0.05)], [/touch the sky/, () => evTop(SX.pool[0], 0.04).add(new V3(0.11, 0, 0))], [/best climbers/, () => new V3(EVW.A[0] - 0.2, EVW.A[1] - 0.12, EVW.A[2] + 0.1)],
      [/30 degrees/, () => toTH(SX.thermo, -0.07, 0.14, 0)], [/changeable/, () => new V3(EVW.A[0] - 0.17, EVW.A[1] + 0.01, EVW.A[2] + 0.06)],
      [/Before 1960/, () => evS(-0.2, -0.07, EV.ly + 0.13)], [/northern side/, () => new V3(0.3, 0.43, 0.05)], [/Death Road/, () => evUpAt(0.12).setY(0.54).add(new V3(-0.1, 0, 0))], [/determined/, () => evTop(SX.gongbu, 0.06).add(new V3(-0.05, 0, 0))],
      [/Second Step|8,600/, () => evWallTop().add(new V3(-0.11, 0.05, 0.02))], [/birds/, () => EV.bird[1].clone().add(new V3(0.11, 0.05, 0))], [/shoulders/, () => evTop(SX.qu, 0.03).add(new V3(-0.11, 0, 0.02))], [/national flag/, () => toTH(SX.flag, 0.08, 0.17, 0)],
      [/brought a ladder/, () => evS(-0.2, -0.02, EV.ly + 0.19)], [/Chinese Ladder/, () => evS(-0.13, -0.04, EV.ty + 0.05)], [/much faster/, () => evS(-0.26, -0.1, EV.ty + 0.03)], [/8,848/, () => new V3(EV.A[0] + 0.23, EV.A[1] + 0.03, EV.A[2] + 0.05)],
      [/many fail/, () => evS(-0.21, 0.02, EV.ly + 0.15)], [/risk their lives|curiosity/, () => evTop(SX.pool[5], 0.04).add(new V3(-0.11, 0, 0))], [/there/, () => evTop(SX.mallory, 0.05).add(new V3(0.09, 0, 0))],
    ];
    const evAnchor = (t) => { for (const [re, f] of EVPH) if (re.test(t || '')) return f(); return evWallTop(); };
    const EVANCH = { folk: evAnchor, bal: evAnchor, chopin: evAnchor };
    // ── 位置
    const EVSPOT = { liu: [-0.06, -0.012], wang: [-0.12, 0.03], qu: [-0.18, -0.03], gongbu: [-0.235, 0.02] };          // 1960 年四个人在雪台上的位置（a, b）
    const EVTOP = { liu: [0.04, 0.0], qu: [0.03, -0.035], wang: [0.06, 0.035], gongbu: [0.075, -0.01] };          // 翻上台阶顶以后站的位置
    const EVS3 = [[0.03, 0.006], [0.088, 0.03], [0.045, 0.075]];          // 峰顶三个站位：都在旗（觇标）右边（旗往左飘），彼此站开
    const evSumP = (i) => new V3(EV.A[0] + EVS3[i][0], 0, EV.A[2] + EVS3[i][1]);
    const EVSUM = { qu: [EV.A[0] + EVS3[0][0], EV.A[2] + EVS3[0][1]], wang: [EV.A[0] + EVS3[1][0], EV.A[2] + EVS3[1][1]], gongbu: [EV.A[0] + EVS3[2][0], EV.A[2] + EVS3[2][1]] };
    const EVWAIT = { liu: -0.1, wang: -0.065, qu: -0.03, gongbu: 0.005 };          // 第 2 段走上来、第 3 段读到名字前，四个人在雪台口排着（离雪台口多远；负的是已经在雪台上）
    const evLowPath = (back) => { const P = [new V3(EV.L0[0], 0, EV.L0[1]), new V3(EV.L1[0], 0, EV.L1[1]), EV.S0.clone()]; let d = back; for (let i = P.length - 1; i > 0; i--) { const L = P[i].distanceTo(P[i - 1]); if (d <= L) return P[i].clone().lerp(P[i - 1], d / L); d -= L; } return P[0].clone(); };          // 下段山脊上离雪台口 back 远的一点
    const evRidgeAt = (back) => (back >= 0 ? evLowPath(back) : evS(-0.3 - back, 0));
    const evAlong = (pts, d) => { for (let i = 0; i < pts.length - 1; i++) { const L = pts[i].distanceTo(pts[i + 1]); if (d <= L || i === pts.length - 2) { const k = evC(d / L); return { p: pts[i].clone().lerp(pts[i + 1], k), dir: pts[i + 1].clone().sub(pts[i]), done: d >= L && i === pts.length - 2 }; } d -= L; } return { p: pts[0].clone(), dir: new V3(0, 0, 1), done: true }; };
    const evPlen = (pts) => { let s = 0; for (let i = 0; i < pts.length - 1; i++) s += pts[i].distanceTo(pts[i + 1]); return s; };
    const evAB = (ab) => evS(ab[0], ab[1]);
    const EVUPP = () => [EV.T1.clone(), new V3(EV.U1[0], 0, EV.U1[1]), new V3(EV.U2[0], 0, EV.U2[1])];
    const evLean = () => { if (!SX.lean) { const foot = evS(-0.075, 0, EV.ly), top = evS(-0.016, 0, EV.ty); SX.lean = { foot, dir: top.clone().sub(foot).normalize() }; } return SX.lean; };          // 梯子立好：梯脚在刘连满站过的地方，梯顶靠在岩壁顶沿
    const evStepUp = (k, n = 4) => { const q = evC(k) * n, i = Math.min(n - 1, Math.floor(q)); return (i + evSS(evC(q - i))) / n; };          // Bit by bit：一下一下往上，每下之间停一停
    const evIn = (T, t0, d = 0.5) => evSS(evC((T - t0) / d));
    const evWalk = (pts, T, t0, sp) => { const r = evAlong(pts, Math.max(0, T - t0) * sp); return { p: r.p, yaw: Math.atan2(r.dir.x, r.dir.z), moving: T > t0 && !r.done, done: r.done, tEnd: t0 + evPlen(pts) / sp }; };
    // ── 声音：只在有意义的那一刻响一下（打钢锥、梯子扣上、冰镐一顿、风雪扫过），自己用 Web Audio 合成；声音开着、正在朗读、不在快进时才响
    const evNoiseBuf = (c) => { if (SX.nbuf && SX.nbuf.sampleRate === c.sampleRate) return SX.nbuf; const n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return (SX.nbuf = b); };
    const evSnd = (kind, lv = 0.5, dur = 2.5) => {
      if (FF || !S.L.snd || S.mode !== 'play') return; const c = sndCtx(); if (!c || !SND.out) return; const t = c.currentTime + 0.01, out = c.createGain(); out.gain.value = lv; out.connect(SND.out);
      const tone = (f, t0, d, type = 'sine', a = 0.4, f1 = null) => { const o = c.createOscillator(), e = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t0 + d); e.gain.setValueAtTime(0.0001, t0); e.gain.linearRampToValueAtTime(a, t0 + 0.004); e.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(e).connect(out); o.start(t0); o.stop(t0 + d + 0.05); };
      const noise = (t0, d, type, f, q, a, att = 0.004) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), e = c.createGain(); s.buffer = evNoiseBuf(c); s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; e.gain.setValueAtTime(0.0001, t0); e.gain.linearRampToValueAtTime(a, t0 + att); e.gain.exponentialRampToValueAtTime(0.0001, t0 + d); s.connect(fl).connect(e).connect(out); s.start(t0); s.stop(t0 + d + 0.05); return fl; };
      if (kind === 'hammer') { tone(2300, t, 0.14, 'triangle', 0.35); tone(3450, t, 0.08, 'sine', 0.18); noise(t, 0.05, 'highpass', 3000, 0.7, 0.3); }          // 锤子敲在钢锥上：清脆的一声“叮”
      else if (kind === 'clank') { tone(780, t, 0.35, 'triangle', 0.3); tone(1240, t + 0.012, 0.28, 'sine', 0.2); noise(t, 0.06, 'bandpass', 1800, 1.2, 0.25); }          // 金属梯子靠上岩壁：“当”的一声
      else if (kind === 'thud') { tone(110, t, 0.3, 'sine', 0.5, 55); noise(t, 0.18, 'lowpass', 900, 0.8, 0.35); }          // 冰镐扎进雪里：一声闷响
      else if (kind === 'gust') { const fl = noise(t, dur, 'bandpass', 500, 0.8, 0.45, Math.min(0.8, dur * 0.3)); fl.frequency.setValueAtTime(380, t); fl.frequency.linearRampToValueAtTime(900, t + dur * 0.4); fl.frequency.linearRampToValueAtTime(420, t + dur); }          // 一阵风雪：呼——地起来又落下去
    };
    const evCross = (x) => SX.prevT >= 0 && SX.prevT < x && SX.T >= x;          // 朗读刚走过这一刻（音效用）
    // 应用一个人这一刻的样子：位置、朝向、姿势、出场（sc）、衣服
    const evApply = (F, s) => {
      const sc = s.sc ?? 1; if (sc <= 0.001) return;
      if (s.dress && F.dress !== s.dress) { if (F.root.visible && F.root.scale.x > 0.03) return; evDress(F, s.dress); F.yawInit = false; }
      F.used = SX.fid; F.root.visible = true; F.root.scale.setScalar(Math.max(0.001, sc)); F.ride = !!s.ride; F.root.position.x = s.p.x; F.root.position.z = s.p.z;
      if (s.ride) F.root.position.y = s.p.y; else F.baseY = s.w ? evGroundW(s.p.x, s.p.z) * (SX.wholeE ?? 1) : evGround(s.p.x, s.p.z);
      const d = Math.atan2(Math.sin(s.yaw - F.root.rotation.y), Math.cos(s.yaw - F.root.rotation.y)); F.root.rotation.y += F.yawInit ? d * Math.min(1, SX.dt3 * 7) : d; F.yawInit = true;
      F.lookTo = s.lookTo || 0; F.pointT = s.pointT || null; poseSet(F, s.pose || {}); poseTick(F, SX.t3, SX.dt3); F.ticked = true;
    };
    const evClimbWall = (T, t0, t1, b, topAB, y0 = EV.ly, wallA = -0.034) => {          // 顺着岩壁一下一下往上爬，翻上台阶顶
      const k = evC((T - t0) / (t1 - t0)), k2 = evSS(evC((T - t1) / 0.35));
      if (k2 <= 0) return { p: evS(wallA, b, evLerp(y0, EV.ty, evStepUp(k))), ride: true, yaw: EV.yawWall, pose: { climb: 1 } };
      const p0 = evS(wallA, b, EV.ty), p1 = evAB(topAB); p1.y = evGround(p1.x, p1.z); return { p: p0.clone().lerp(p1, k2), ride: k2 < 1, yaw: k2 < 1 ? EV.yawWall : EV.yawOut, pose: k2 < 1 ? { walk: 1 } : {} };
    };
    const evClimbLadder = (T, t0, t1, topAB, n = 4) => {          // 踩着梯子上去
      const k = evC((T - t0) / (t1 - t0)), k2 = evSS(evC((T - t1) / 0.3)), e = evStepUp(k, n);
      if (k2 <= 0) return { p: evS(evLerp(-0.1, -0.043, e), 0, evLerp(EV.ly, EV.ty - 0.01, e)), ride: true, yaw: EV.yawWall, pose: { climb: 1 } };
      const p0 = evS(-0.043, 0, EV.ty), p1 = evAB(topAB); p1.y = evGround(p1.x, p1.z); return { p: p0.clone().lerp(p1, k2), ride: k2 < 1, yaw: EV.yawWall, pose: { walk: 1 } };
    };
    const evSumW = (i) => new V3(EVW.A[0] + EVS3[i][0], 0, EVW.A[2] + EVS3[i][1]);
    const evToSummitW = (from, i, T, t0, sp, face = -0.25) => { const w = evWalk([from, evSumW(i)], T, t0, sp); return { p: w.p, yaw: w.done ? evLerp(w.yaw, face, evIn(T, w.tEnd, 0.8)) : w.yaw, pose: w.moving ? { slope: 1 } : {}, done: w.done, w: true }; };          // 整座山上：顺着东北山脊走上峰顶
    const evToSummit = (from, i, T, t0, sp, face = -0.25) => { const pts = [from, new V3(EV.U2[0], 0, EV.U2[1]), evSumP(i)], w = evWalk(pts, T, t0, sp); return { p: w.p, yaw: w.done ? evLerp(w.yaw, face, evIn(T, w.tEnd, 0.8)) : w.yaw, pose: w.moving ? { slope: 1 } : {}, done: w.done, tEnd: w.tEnd }; };
    const evUpAt = (s) => evAlong(EVUPP(), s).p;          // 上段山脊上，从台阶顶往上 s 远的一点
    const evOffUp = (from, T, t0, sp = 0.11) => { const pts = [from, EV.T1.clone(), new V3(EV.U1[0], 0, EV.U1[1]), new V3(EV.U2[0], 0, EV.U2[1])], w = evWalk(pts, T, t0, sp); return { p: w.p, yaw: w.yaw, pose: w.moving ? { slope: 1 } : {}, tEnd: w.tEnd }; };          // 翻上台阶以后顺着山脊往上走
    // ── 第 1 段：珠峰的险
    const evP1 = (T) => {
      const [M0, M1, M2, M3, M4] = SX.pool;
      SX.mtnTo = 0; if (T > 1.6) SX.wholeTo = 1; if (T > 3.4) SX.plumeTo = 1; SX.stormA = EVW.A;          // Mount Qomolangma：整座珠峰从云海里升起；wonders：雪旗拖出来
      // you … touch the sky：峰顶一个代表“你”的人，伸手，雪旗从指间吹过；But 时他慢慢淡去
      { const sc = evIn(T, 6.8, 0.5) * (1 - evIn(T, 9.3, 0.6)), p = new V3(EVW.A[0] + 0.004, 0, EVW.A[2] + 0.012); evApply(M0, { sc, w: true, dress: DR.you, p, yaw: -0.5, pose: T > 8.15 ? { touch: 1, up: 0.5 } : {}, lookTo: T > 8.15 ? -0.3 : 0 }); }
      // only the best climbers reach the top：两个人从山脊上走上峰顶；survive the terrible conditions：风雪大起来，他们蹲下撑住
      const storm = evC((T - 13.3) / 0.4) * (1 - evC((T - 15.0) / 0.6)); if (SX.wxT == null) evProp('storm', storm); SX.gust = Math.max(SX.gust, storm);
      [M1, M2].forEach((F, i) => { const t0 = 10.2 + i * 0.2, s = evToSummitW(new V3(-0.14 - i * 0.03, 0, -0.12 + i * 0.015), i, T, t0, 0.12), crouch = storm > 0.05 || (T > 13.3 && T < 15.3); evApply(F, { sc: evIn(T, t0, 0.5), w: true, dress: i ? DR.ochre : DR.teal, p: s.p, yaw: s.yaw, pose: crouch && s.done ? { crouch: 0.7, brace: 1 } : s.pose }); });
      // temperatures can fall to –30 degrees：前景雪坡上一支温度计，红柱往下掉
      { const k = evIn(T, 16.9, 0.5), f = evSS(evC((T - 17.7) / 1.2)); evProp('thermo', k, { col: evLerp(EVTH.y0, EVTH.y30, f) }); }
      // Climbers must also deal with …：前景雪坡上两个人；thin air 一个弯腰喘；high cliffs 两人转过去仰头看山；changeable weather 天色压暗、风雪扫过
      const cl = evIn(T, 22.6, 0.6);
      [[M3, [-0.22, 0.28], DR.navy], [M4, [-0.13, 0.235], DR.sage]].forEach(([F, xz, dr], i) => { const thin = i === 0 && T > 21.8 && T < 23.4; evApply(F, { sc: evIn(T, 20.0 + i * 0.15, 0.5), w: true, dress: dr, p: new V3(xz[0], 0, xz[1]), yaw: evLerp(-0.35 + i * 0.3, 3.0 - i * 0.25, cl), pose: thin ? { pant: 1, lean: 0.6 } : { up: 0.8 * cl }, lookTo: thin ? 0 : 0.6 * cl }); });
      if (SX.wxT != null) { const w = evC(SX.wxT / 0.6) * (1 - evC((SX.wxT - 2.2) / 2.3)); evProp('storm', Math.max(storm, w), { wide: w }); SX.gust = Math.max(SX.gust, w * 1.2); }          // changeable weather：天色压暗、风雪顺着山脊扫过、雪旗变粗，几秒后慢慢恢复
      if (evCross(13.3)) evSnd('gust', 0.55, 2.0);
    };
    // ── 第 2 段：死亡之路
    const evP2 = (T) => {
      // Before 1960 … no one was able to reach the top：旧脚印一步一步往上出现，到第二台阶下面一下断了；峰顶干干净净（亮一点）
      evProp('prints', 1, { t: T }); evProp('sun', 0.55 * evIn(T, 3.4, 0.6) * (1 - evIn(T, 6.0, 0.8)));
      // that way … the “Death Road”：整条路先暗下来，再从下往上一路变红
      { const g = evIn(T, 7.7, 0.6), r = evSS(evC((T - 8.6) / 1.6)); if (T > 7.7) evProp('road', 1, { grey: g, red: r }); }
      // a Chinese climbing team：四个人从左下的山脊一路走上来；determined：贡布举起冰镐、往雪里狠狠一顿；make the climb：走上雪台排好
      SX.team.forEach((F, i) => { const nm = ['liu', 'qu', 'wang', 'gongbu'][i], b1 = EVWAIT[nm], b0 = b1 + 0.17, bm = b1 + 0.05, t0 = 10.0 + i * 0.15, gb = F === SX.gongbu, tw = gb ? 12.5 : 12.7, dw = gb ? 0.6 : 0.7; let back, moving;
        if (T < tw) { const k = evC((T - t0) / 1.6); back = evLerp(b0, bm, k); moving = k > 0 && k < 1; } else { const k = evC((T - tw) / dw); back = evLerp(bm, b1, k); moving = k < 1; }
        const p = evRidgeAt(back), q = evRidgeAt(back - 0.01), yaw = Math.atan2(q.x - p.x, q.z - p.z), lift = gb && T > 11.45 && T < 11.95, slam = gb && T >= 11.95 && T < 12.5;
        evApply(F, { sc: evIn(T, t0, 0.5), p, yaw: moving ? yaw : evLerp(yaw, -0.3, 0.5), pose: lift ? { raise: 1, back: 0.3 } : slam ? { plant: 1, crouch: 0.45, lean: 0.4 } : moving ? { slope: 1 } : {} }); });
      evProp('axe', SX.gongbu.root.visible ? 1 : 0);
      if (evCross(11.97)) { evSnd('thud', 0.7); if (!FF) { const h = SX.gongbu.hand[1].localToWorld(new V3(0, -0.08, 0.02)); burst(TH.worldToLocal(h), 0xffffff); } }
    };
    // ── 第 3 段：1960（读到谁的名字，谁走上雪台；人梯；入夜，峰顶插旗）
    const evP3 = (T) => {
      const H = EV.H, L = SX.liu, Q = SX.qu, W = SX.wang, Gb = SX.gongbu, wallA = -0.034;
      const ledge = (F, nm, t0, i, pose0) => {
        const pts = [evRidgeAt(EVWAIT[nm]), ...(EVWAIT[nm] >= 0 ? [EV.S0.clone()] : []), evAB(EVSPOT[nm])], w = evWalk(pts, T, t0, 0.1), up = evSS(evC((T - 12.4 - i * 0.12) / 0.8)), wy = Math.atan2(EV.u[0], EV.u[1]);
        return { sc: F.wasVis ? 1 : evIn(T, 0, 0.5), p: w.p, yaw: w.moving ? w.yaw : T < t0 ? evLerp(wy, -0.3, 0.5) : evLerp(-0.3 + i * 0.14, 1.15, up), pose: w.moving ? { slope: 1 } : { ...(T > 7.6 && T < 12.5 ? pose0 : {}), up }, lookTo: 0.55 * up };
      };
      const S0 = { liu: ledge(L, 'liu', 3.1, 0, { hug: 1 }), wang: ledge(W, 'wang', 4.2, 1, { hug: 1 }), qu: ledge(Q, 'qu', 5.3, 2, { pant: 1 }), gongbu: ledge(Gb, 'gongbu', 6.1, 3, { brace: 1 }) };
      let sL = S0.liu, sQ = S0.qu, sW = S0.wang, sG = S0.gongbu;
      // 人梯：allowed 时刘连满走到岩壁脚下、面朝岩壁蹲下；屈银华脱靴、step on 时踩上他的肩；刘连满站直（18.7 前站直）
      const foot = evS(wallA - 0.012, 0), behind = evS(wallA - 0.05, 0);
      if (T > 15.8) { const k = evSS(evC((T - 15.8) / 0.4)), c = T < 17.8 ? evSS(evC((T - 16.0) / 0.5)) : 1 - evSS(evC((T - 17.8) / 0.9)); sL = { p: S0.liu.p.clone().lerp(foot, k), yaw: evLerp(S0.liu.yaw, EV.yawWall, k), pose: k < 1 ? { walk: 1 } : { crouch: c, push: 1 } }; }
      if (T > 16.0) { const k = evSS(evC((T - 16.0) / 0.6)); sQ = { p: S0.qu.p.clone().lerp(behind, k), yaw: evLerp(S0.qu.yaw, EV.yawWall, k), pose: k < 1 ? { walk: 1 } : {}, onL: evSS(evC((T - 17.2) / 0.6)) }; }
      if (T > 15.8) { sW = { ...S0.wang, yaw: 1.4, pose: { up: 0.7 }, lookTo: 0.6 }; sG = { ...S0.gongbu, yaw: 1.3, pose: { up: 0.7 }, lookTo: 0.6 }; }          // 王富洲、贡布在后面看着
      // Bit by bit：屈银华在肩上打钢锥（18.8–19.6）、一下一下爬上去（19.6–20.6），翻上台阶顶；在上面拉绳
      let qTop = false;
      if (T > 19.6) { qTop = true; sQ = evClimbWall(T, 19.6, 20.6, 0, EVTOP.qu, SX.qShY ?? EV.ly + 0.78 * H); if (T > 20.95 && T < 23.8) sQ.pose = { pull: 1 }; }
      // pulled themselves up：贡布、王富洲顺着绳子上去；最后把刘连满拉上来（made it past 时四人都在台阶上方）
      if (T > 20.5) { const k = evSS(evC((T - 20.5) / 0.5)); sG = T < 21.0 ? { p: S0.gongbu.p.clone().lerp(evS(wallA - 0.004, 0.042), k), yaw: evLerp(1.3, EV.yawWall, k), pose: { walk: 1 } } : evClimbWall(T, 21.0, 21.9, 0.042, EVTOP.gongbu); if (T > 22.3 && T < 23.8) sG.pose = { pull: 1 }; }
      if (T > 21.1) { const k = evSS(evC((T - 21.1) / 0.5)); sW = T < 21.6 ? { p: S0.wang.p.clone().lerp(evS(wallA - 0.004, -0.045), k), yaw: evLerp(1.4, EV.yawWall, k), pose: { walk: 1 } } : evClimbWall(T, 21.6, 22.5, -0.045, EVTOP.wang); }
      if (T > 22.5) sL = evClimbWall(T, 22.5, 23.4, 0, EVTOP.liu);
      // At 4:20 a.m.：刘连满留在台阶上方坐下；三人走向峰顶；国旗在峰顶立起、flew 时展开飘动
      if (T > 24.2) { const w = evWalk([evAB(EVTOP.liu), EV.T1.clone(), SX.liuRest], T, 24.2, 0.1), k = evIn(T, w.tEnd, 0.7); sL = w.done ? { p: w.p, yaw: evLerp(w.yaw, 0.7, k), pose: { sit: k, up: 0.4 * k }, lookTo: 0.8 * k } : { p: w.p, yaw: w.yaw, pose: { slope: 1 } }; }          // 刘连满跟着往上走到避风的石头旁，留在那里
      const toSummit = (s, nm, i, t0) => { if (T < t0) return s; const pts = [evAB(EVTOP[nm]), ...EVUPP(), evSumP(i)], sp = evPlen([evAB(EVTOP.qu), ...EVUPP(), evSumP(0)]) / 3.0, w = evWalk(pts, T, t0, sp); return { p: w.p, yaw: w.done ? evLerp(w.yaw, -0.25, evIn(T, w.tEnd, 0.8)) : w.yaw, pose: w.done ? {} : { slope: 1 } }; };
      sQ = toSummit(sQ, 'qu', 0, 24.3); sW = toSummit(sW, 'wang', 1, 24.5); sG = toSummit(sG, 'gongbu', 2, 24.7);
      evApply(L, { ...sL, sc: S0.liu.sc }); evApply(W, { ...sW, sc: S0.wang.sc }); evApply(Gb, { ...sG, sc: S0.gongbu.sc });
      if (sQ.onL > 0 && !qTop) {          // 站在刘连满肩上：脚跟着他的肩膀走（他站直，屈银华也跟着升高）
        L.root.updateMatrixWorld(true); const sh = toTH(L.spine, 0, 0.3 * H, -0.01 * H); SX.qShY = sh.y; const k = sQ.onL, p = sQ.p.clone(); p.y = evGround(p.x, p.z);
        const q = p.clone().lerp(sh, k); q.y += Math.sin(k * Math.PI) * 0.025; sQ = { p: q, ride: true, yaw: EV.yawWall, pose: k < 1 ? { climb: 1 } : (T > 18.8 && T < 19.6 ? { reach: 1, hammer: 1 } : { reach: 1 }) };
      }
      evApply(Q, { ...sQ, sc: S0.qu.sc });
      evProp('axe', S0.gongbu.sc);
      // 道具：靴子、锤子、钢锥、绳子
      const bootsOff = T > 16.6 && T < 24.3; for (const b of Q.boots) b.visible = !bootsOff; for (const f of Q.feet) if (f) f.material = bootsOff ? Q.sock : Q.bootM;
      evProp('boots', bootsOff ? 1 : 0); { const p = evS(-0.09, 0.05); SX.boots.position.set(p.x, evGround(p.x, p.z), p.z); SX.boots.rotation.y = 0.4; }
      evProp('hammer', T > 18.7 && T < 19.7 ? 1 : 0); evProp('piton', T > 18.95 ? 1 : 0); evProp('rope', T > 20.9 ? 1 : 0, { len: evSS(evC((T - 20.9) / 0.45)) });
      if (evCross(19.0) || evCross(19.3) || evCross(19.55)) evSnd('hammer', 0.4);
      // 鸟：从云里顺着岩壁飞上来，够不到岩壁顶（reach），往下落回云里
      { const B = SX.bird, k = T - 13.4, on = k > 0 && k < 3.0; evProp('bird', on ? 1 : 0); B.visible = on; if (on) { const p0 = EV.bird[0], p1 = EV.bird[1], p2 = EV.bird[2]; let p, fl; if (k < 1.2) { p = p0.clone().lerp(p1, evSS(k / 1.2)); fl = 18; } else if (k < 1.7) { p = p1.clone(); p.y += Math.sin((k - 1.2) * 10) * 0.005 - (k - 1.2) * 0.012; fl = 28; } else { p = p1.clone().lerp(p2, evSS((k - 1.7) / 1.3)); p.y -= 0.006; fl = 3; } B.position.copy(p); B.rotation.set(k < 1.7 ? -0.55 : 0.3, k < 1.7 ? Math.PI * 0.1 : -0.6, 0); const a = Math.sin(SX.t3 * fl) * (fl > 5 ? 0.8 : 0.15) + (fl > 5 ? 0 : 0.15); B.userData.w[0].rotation.z = a; B.userData.w[1].rotation.z = -a; B.scale.setScalar(evC(k / 0.3) * (k > 2.7 ? Math.max(0.001, (3.0 - k) / 0.3) : 1) || 0.001); } }
      // 国旗：屈银华上到峰顶时立起旗杆（27.4），flew 时旗面展开、飘
      if (T > 27.4) evProp('flag', 1, { pole: evSS(evC((T - 27.4) / 0.5)), cloth: evSS(evC((T - 29.1) / 0.8)) });
    };
    // ── 第 4 段：1975 年和 2020 年
    const evP4 = (T) => {
      const [M0, M1, M2, M3, M4, M5, M6, M7] = SX.pool;
      // In 1975, another Chinese team climbed to the top … to do research：天慢慢亮；三个人上到峰顶，立起红色觇标；Until 2007 时他们慢慢淡去（年头过去）
      const t75 = [M0, M1, M2], d75 = [DR.y75a, DR.y75b, DR.y75c], t20 = [DR.red20, DR.red20, DR.red20];
      t75.forEach((F, i) => { const t0 = 2.0 + i * 0.2, s = evToSummit(evUpAt(0.14 - i * 0.025), i, T, t0, 0.1), out = 1 - evIn(T, 9.8 + i * 0.15, 0.6); if (T < 17) evApply(F, { sc: evIn(T, t0, 0.5) * out, dress: d75[i], p: s.p, yaw: s.yaw, pose: s.pose }); });
      { if (T > 5.0 && T < 17.3) evProp('beacon', 1 - evIn(T, 16.8, 0.5), { rise: evSS(evC((T - 5.0) / 0.8)), ant: 0, glow: 0 });          // 1975 年的觇标（Until 2007 那句读完就退场）
        if (T > 21.3) evProp('beacon', 1, { rise: evSS(evC((T - 21.3) / 0.6)), ant: evSS(evC((T - 21.9) / 0.4)), glow: Math.max(0, Math.sin(evC((T - 22.3) / 1.2) * Math.PI)) }); }          // 2020 年的队伍立起自己的觇标、装上天线，measure 时亮一下
      // This time, they brought a ladder to the Second Step：两个人扛着梯子走过雪台，立在刘连满站过的地方
      const H = EV.H, Lad = SX.ladderL, LN = evLean();
      { const kc = evC((T - 6.2) / 2.1), kr = evSS(evC((T - 8.3) / 1.1)), fb = evLerp(-0.02, -0.21, kc), rb = fb + Lad - 0.012, dirAt = (b) => { const a = evRidgeAt(b), c = evRidgeAt(b - 0.01); return Math.atan2(c.x - a.x, c.z - a.z); };
        // 两个人一前一后扛着梯子，梯子两头落在他们肩上，一起从山脊走上雪台；到岩壁下，前面的人把梯脚放到地上，后面的人往前推着立起来
        const front = { sc: evIn(T, 6.2, 0.4), dress: DR.y75a, p: evRidgeAt(fb), yaw: T < 8.3 ? dirAt(fb) : EV.yawWall, pose: T < 8.3 ? (kc < 1 ? { walk: 1, carry: 1 } : { carry: 1 }) : { push: 1 } };
        const rear = { sc: evIn(T, 6.2, 0.4), dress: DR.y75b, p: T < 8.3 ? evRidgeAt(rb) : evRidgeAt(evLerp(rb, -0.14, kr)), yaw: T < 8.3 ? dirAt(rb) : EV.yawWall, pose: T < 8.3 ? (kc < 1 ? { walk: 1, carry: 1 } : { carry: 1 }) : kr < 1 ? { walk: 1, reach: 1 } : {} };
        let sF = front, sR = rear;
        if (T > 9.8) { const c = evClimbLadder(T, 9.8, 10.5, [0.04, 0.0]); sF = { ...c, sc: 1 - evIn(T, 11.8, 0.4), dress: DR.y75a }; if (T > 10.8) { const o = evOffUp(evAB([0.04, 0]), T, 10.8); sF = { ...sF, ...o }; } }
        if (T > 10.6) { const c = evClimbLadder(T, 10.6, 11.3, [0.04, 0.0]); sR = { ...c, sc: 1 - evIn(T, 12.6, 0.4), dress: DR.y75b }; if (T > 11.6) { const o = evOffUp(evAB([0.04, 0]), T, 11.6); sR = { ...sR, ...o }; } }
        if (T < 13.0) { evApply(M3, sF); evApply(M4, sR); }
        if (T > 6.2) { const shF = () => { M3.root.updateMatrixWorld(true); return toTH(M3.spine, 0.07 * H, 0.31 * H, 0); }, shR = () => { M4.root.updateMatrixWorld(true); return toTH(M4.spine, 0.07 * H, 0.31 * H, 0); };
          if (T < 8.3) { const a = shF(), b = shR(); evProp('ladder', evIn(T, 6.2, 0.4), { foot: a, dir: b.sub(a) }); }
          else { const a = shF(), b = shR(), carry = b.clone().sub(a).normalize(), f = a.clone().lerp(LN.foot, evC(kr * 3)), d = carry.clone().lerp(LN.dir, kr).normalize(); evProp('ladder', 1, { foot: f, dir: d }); } }
      }
      if (evCross(9.35)) evSnd('clank', 0.45);
      // Until 2007, almost all climbers … used this “Chinese Ladder” … much faster：一个接一个的人走来，踩着同一架梯子一两步就上去
      [[M5, 10.8, DR.teal], [M6, 12.1, DR.mustard], [M7, 13.4, DR.plum], [M3, 14.4, DR.slate]].forEach(([F, t0, dr]) => {
        if (T < t0 || T > t0 + 4.4) return; const w = evWalk([evRidgeAt(0.0), evS(-0.1, 0)], T, t0, 0.12); let s = { p: w.p, yaw: w.yaw, pose: w.moving ? { walk: 1 } : {} };
        if (w.done) { const c = evClimbLadder(T, w.tEnd, w.tEnd + 0.6, [0.04, 0.0], 2); s = c; if (T > w.tEnd + 0.9) s = evOffUp(evAB([0.04, 0]), T, w.tEnd + 0.9, 0.13); }
        evApply(F, { ...s, sc: evIn(T, t0, 0.4) * (1 - evIn(T, t0 + 3.9, 0.4)), dress: dr });
      });
      // In 2020, a Chinese research team … to measure its height：红衣的队伍上到峰顶，装上测量天线，觇标亮一下
      if (T > 17) t75.forEach((F, i) => { const t0 = 19.2 + i * 0.2, s = evToSummit(evUpAt(0.15 - i * 0.025), i, T, t0, 0.14); evApply(F, { sc: evIn(T, t0, 0.5), dress: t20[i], p: s.p, yaw: s.yaw, pose: s.done && T > 21.3 && T < 22.3 && i === 0 ? { reach: 1 } : s.pose }); });
    };
    // ── 第 5 段：为什么还要登山
    const evP5 = (T) => {
      const [M0, M1, M2, M3, M4, M5] = SX.pool;
      // Climbing Qomolangma is dangerous：一阵风，雪旗卷下来
      const g = evC((T - 0.4) / 1.6) * (1 - evC((T - 3.0) / 1.2)); SX.gust = Math.max(SX.gust, g); evProp('storm', g * 0.8); if (evCross(0.5)) evSnd('gust', 0.55, 2.6);
      if (T < 15.0) evProp('ladder', 1);          // 后世的梯子：马洛里出场前退场
      if (T >= 15.6) { SX.mtnTo = 0; SX.wholeTo = 1; SX.stormA = EVW.A; } else { SX.mtnTo = 1; SX.wholeTo = 0; SX.stormA = EV.A; }          // Or, as … George Mallory：台阶这一角沉下去，整座珠峰从云里升起来
      // Some climbers reach the top successfully：峰顶两个人举起双臂（后来进了云里，慢慢淡去）
      [M0, M1].forEach((F, i) => { const t0 = 0.6 + i * 0.2, s = evToSummit(evUpAt(0.13 - i * 0.03), i, T, t0, 0.1), cheer = s.done && T > 4.5; evApply(F, { sc: evIn(T, t0, 0.5) * (1 - evIn(T, 13.4, 0.6)), dress: i ? DR.slate : DR.teal, p: s.p, yaw: s.yaw, pose: cheer ? { cheer: 1, back: 0.3 } : s.pose }); });
      // but many fail：雪台上三个人低头，一个接一个转身往回走
      [[M2, [-0.07, 0.04], DR.navy], [M3, [-0.1, -0.035], DR.mustard], [M4, [-0.15, 0.01], DR.sage]].forEach(([F, ab, dr], i) => {
        const tb = 6.0 + i * 0.35, home = evAB(ab), back = [home, EV.S0.clone(), evLowPath(0.07)], w = evWalk(back, T, tb + 0.3, 0.05), bow = evIn(T, 5.9, 0.4);
        evApply(F, { sc: evIn(T, 0, 0.5) * (1 - evIn(T, w.tEnd - 0.4, 0.4)), dress: dr, p: w.p, yaw: T < tb ? EV.yawWall : w.moving ? w.yaw : EV.yawOut, pose: T < tb ? { up: 0.7 * (1 - bow), bow } : w.moving ? { walk: 0.7, bow: 0.8 } : { bow: 1 }, lookTo: 0 }); });
      // Why do people still risk their lives to climb：一个人逆着他们走到岩壁下，在风里攀上去，站在台阶顶上望峰顶（curiosity and ambition）
      { const t0 = 7.3, w = evWalk([evRidgeAt(0.0), evS(-0.2, 0.06), evS(-0.1, 0)], T, t0, 0.1); let s = { p: w.p, yaw: w.yaw, pose: w.moving ? { walk: 1, brace: 0.5 } : { up: 0.6 } };
        if (T > 8.8) { s = evClimbLadder(T, 8.8, 9.9, [0.045, 0.0]); if (T > 10.3) { const k = evIn(T, 10.3, 0.8); s = { ...s, yaw: evLerp(EV.yawWall, 2.45, k), pose: { up: 0.6 * k }, lookTo: 0 }; } }
        evApply(M5, { ...s, sc: evIn(T, t0, 0.5) * (1 - evIn(T, 15.2, 0.5)), dress: DR.ochre }); }
      // George Mallory … put it：马洛里出现在前面，转过来说话；“because it’s there”：他指向峰顶，云散开，阳光照亮峰顶
      { const k = evIn(T, 16.9, 0.6), p = new V3(-0.2, 0, 0.27), tk = evIn(T, 18.5, 0.6), pt = evIn(T, 19.8, 0.5);
        evApply(SX.mallory, { sc: k, w: true, p, yaw: evLerp(evLerp(2.3, -0.25, tk), 0.55, pt), pose: T > 18.5 && T < 19.9 ? { talk: 1 } : T >= 19.9 ? { point: 1 } : {}, pointT: new V3(EVW.A[0], EVW.A[1] + 0.02, EVW.A[2]), lookTo: pt * 0.4 });
        if (T > 18.5) exprTo(SX.mallory, 'smile'); }
      evProp('capCloud', evIn(T, 15.6, 1.0), { part: evSS(evC((T - 19.8) / 1.2)) });
      evProp('sun', evSS(evC((T - 19.9) / 1.0)));
    };
    const EVPF = { p1: evP1, p2: evP2, p3: evP3, p4: evP4, p5: evP5 };
    const PX = {
      p1: {
        anchors: EVANCH,
        beats: [
          { at: 0, run: () => { evPlace('p1'); mood('day'); look('chopin', () => new V3(EVW.A[0], EVW.A[1] - 0.1, EVW.A[2])); } },          // 书页上云海铺开，矮峰露出来
          { at: 6, run: () => { auto2('chopin', 'one of the greatest wonders'); } },
          { at: 28, run: () => { auto2('bal', 'touch the sky'); } },
          { at: 33, run: () => { auto2('bal', 'the best climbers'); } },
          { at: 57, run: () => { auto2('chopin', '–30 degrees'); look('chopin', () => toTH(SX.thermo, 0, 0.05, 0)); } },
          { at: 66, run: () => { rimOn('folk', 0.8, true); } },
          { at: 69, run: () => { auto2('folk', 'changeable weather'); SX.wxT = 0; mood('dim', 0.9); evSnd('gust', 0.5, 3.2); } },          // 天说变就变
        ],
        tableau: [() => {}, () => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.folk.to = 0.3; }],
      },
      p2: {
        anchors: EVANCH,
        beats: [
          { at: 0, run: () => { evPlace('p2'); mood('day'); auto2('folk', 'Before 1960'); look('bal', () => evS(-0.2, 0, EV.ly + 0.05)); } },
          { at: 13, run: () => { auto2('chopin', 'the northern side'); } },
          { at: 22, run: () => { auto2('folk', 'the “Death Road”'); } },
          { at: 30, run: () => { auto2('bal', 'determined to make the climb'); } },
        ],
        tableau: [() => {}, () => { RIM.folk.to = 0.3; }],
      },
      p3: {
        anchors: EVANCH,
        beats: [
          { at: 0, run: () => { evPlace('p3'); mood('day'); look('bal', () => evS(-0.15, 0, EV.ly + 0.05)); } },          // On 24 May 1960
          { at: 13, run: () => { rimOn('bal', 0.6, true); } },          // arrived at：走到雪台上
          { at: 15, run: () => { rimOn('folk', 0.8, true); auto2('folk', 'the Second Step'); look('folk', () => evWallTop()); } },          // the Second Step：岩壁
          { at: 20, run: () => { auto2('folk', '8,600 metres'); } },
          { at: 32, run: () => { auto2('bal', 'even birds could not reach it'); } },          // even birds：鸟飞不上来
          { at: 38, run: () => { look('bal', () => evS(-0.05, 0, EV.ly + 0.08)); } },          // Liu allowed …：人梯
          { at: 43, run: () => { auto2('bal', 'step on his shoulders'); } },
          { at: 63, run: () => { mood('night', 0.7); } },          // At 4:20 a.m.：天慢慢黑下来，星星出来
          { at: 69, run: () => { auto2('chopin', 'the Chinese national flag'); look('chopin', () => toTH(SX.flag, 0, 0.06, 0)); } },          // the Chinese national flag：峰顶的国旗
        ],
        tableau: [() => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.35; }, () => { RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.35; }, () => { RIM.chopin.to = 0.4; }],
      },
      p4: {
        anchors: EVANCH,
        beats: [
          { at: 0, run: () => { evPlace('p4'); if (nightness() < 0.5) mood('dawn', 0.6); look('chopin', () => new V3(EV.A[0], EV.A[1], EV.A[2])); } },          // 从夜里开始
          { at: 1, run: () => { mood('dawn', 0.6); } },          // In 1975：天慢慢亮
          { at: 5, run: () => { mood('day', 0.4); } },
          { at: 17, run: () => { auto2('chopin', 'brought a ladder'); look('chopin', () => evS(-0.06, 0, EV.ly + 0.12)); } },
          { at: 34, run: () => { auto2('chopin', 'the “Chinese Ladder”'); } },
          { at: 41, run: () => { auto2('bal', 'much faster'); } },
          { at: 53, run: () => { look('chopin', () => toTH(SX.beacon, 0, 0.12, 0)); } },
          { at: 55, run: () => { auto2('chopin', '8,848.86 metres'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.bal.to = 0.3; }],
      },
      p5: {
        anchors: EVANCH,
        beats: [
          { at: 0, run: () => { evPlace('p5'); mood('day'); look('bal', () => evS(-0.1, 0, EV.ly + 0.06)); } },
          { at: 11, run: () => { auto2('bal', 'many fail'); } },
          { at: 17, run: () => { auto2('bal', 'risk their lives'); } },
          { at: 32, run: () => { auto2('bal', 'curiosity and ambition'); } },
          { at: 50, run: () => { auto2('bal', '“because it’s there”'); mood('gold', 0.8); look('chopin', () => new V3(EVW.A[0], EVW.A[1], EVW.A[2]), { I: 2.2, ang: 0.25 }); } },          // 云散开，阳光照亮峰顶
        ],
        tableau: [() => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.bal.to = 0.35; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      // 地方：从书页里长出来；第 1 段山跟着读出来（云海先铺开，山再升起来）
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.2) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      { const up = (k, to, other) => (to > k ? (other < 0.45 ? Math.min(to, k + dt / 1.6) : k) : Math.max(to, k - dt / 1.3)); const a = up(SX.mtnK, SX.mtnTo, SX.wholeK || 0), b = up(SX.wholeK || 0, SX.wholeTo || 0, SX.mtnK); SX.mtnK = a; SX.wholeK = b; }          // 换景：旧的沉进云海，沉下去大半以后新的从云里升起来
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, evSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      SX.mtn.visible = SX.mtnK > 0.002; SX.mtn.scale.set(1, Math.max(0.001, evSS(SX.mtnK)), 1); SX.mtnE = evSS(SX.mtnK);
      SX.whole.visible = (SX.wholeK || 0) > 0.002; SX.whole.scale.set(1, Math.max(0.001, evSS(SX.wholeK || 0)), 1); SX.wholeE = evSS(SX.wholeK || 0);
      for (const pk of SX.peaks) pk.scale.set(1, Math.max(0.001, evSS(evC(SX.placeK * 1.4 - 0.4))), 1);
      // 云慢慢飘
      for (const q of SX.puffs) { q.m.position.x = q.x + Math.sin(t * 0.12 + q.ph) * 0.006; q.m.position.z = q.z + Math.cos(t * 0.1 + q.ph * 1.3) * 0.004; }
      // 第几段的戏：全部按朗读时间算（停、拨、点词都对得上）
      SX.t3 = t; SX.dt3 = dt; SX.fid = (SX.fid || 0) + 1; SX.gust = 0; for (const k in SX.props) SX.props[k].set = false;
      if (SX.wxT != null) { const w0 = SX.wxT; SX.wxT += dtR; if (w0 < 2.4 && SX.wxT >= 2.4) mood('day', 0.35); }
      const fn = EVPF[CUR]; if (fn && SX.on === CUR) { const T = tNow(); SX.T = T; fn(T); SX.prevT = T; }
      for (const F of SX.figs) if (F.used !== SX.fid && F.root.visible) { const s = F.root.scale.x - dtR * 2.2; if (s <= 0.02) { F.root.visible = false; F.root.scale.setScalar(1); } else { F.root.scale.setScalar(s); poseTick(F, t, dt); } }          // 这一刻用不着的人：慢慢缩回去
      for (const k in SX.props) { const P = SX.props[k]; if (!P.set) P.k = Math.max(0, P.k - dtR * 1.4); P.apply(P.k, P.st || {}); }
      // 雪旗（风大的时候卷下来、更浓）
      SX.plumeK += ((SX.plumeTo ?? 1) - SX.plumeK) * Math.min(1, dt * 1.5);
      if (SX.plume.visible) { const a = SX.plume.geometry.attributes.position, A = new V3(EV.A[0], EV.A[1] + 0.005, EV.A[2]); SX.plumeJ.forEach(([ph, j1, j2], i) => { const u = (ph + t * 0.12) % 1, L = 0.34 * u; a.setXYZ(i, A.x - L - 0.01, A.y - 0.05 * u * u + j1 * 0.07 * u + Math.sin(t * 2 + i) * 0.004, A.z + j2 * 0.08 * u + 0.03 * u); }); a.needsUpdate = true; SX.plume.material.opacity = 0.3 * SX.plumeK; SX.plume.material.size = 0.022; }
      SX.gustK = (SX.gustK || 0) + (SX.gust - (SX.gustK || 0)) * Math.min(1, dtR * 4);
      for (const m of SX.plumes) { m.material.map.offset.x = (t * m.userData.sp * (1 + 2 * SX.gustK)) % 1; m.material.opacity = m.userData.op0 * evC(SX.plumeK) * (0.85 + 0.15 * Math.sin(t * 0.7 + m.userData.sp * 40)); m.rotation.z = m.userData.rz + 0.32 * SX.gustK; m.scale.set(evC(SX.plumeK) * (1 + 0.25 * SX.gustK) || 0.001, 1 + 0.8 * SX.gustK, 1); }
      // 风雪
      if (SX.storm.visible) { const a = SX.storm.geometry.attributes.position, A = SX.stormA; const W = SX.stormW || 0; SX.stormJ.forEach(([p, q, r, s], i) => { const u = (p + t * (0.9 + s)) % 1, x = A[0] + 0.12 - u * (0.36 + 0.42 * W), yb = evLerp(A[1] - 0.09 - u * 0.03, evLerp(A[1] - 0.06, EV.ly + 0.06, evC((A[0] + 0.12 - x) / 0.62)), W); a.setXYZ(i, x, yb + q * (0.16 + 0.06 * W), A[2] - 0.06 + r * 0.16 + W * u * 0.25); }); a.needsUpdate = true; SX.storm.material.opacity = 0.75 * SX.stormK; }
      // 星星：夜里才有
      { const n = nightness(); SX.stars.visible = n > 0.02 && SX.place.visible; if (SX.stars.visible) SX.stars.material.opacity = n * 0.95; }
      { const fp = SX.flagGeo.attributes.position, x0 = SX.flagX0; if (SX.flag.visible) { for (let i = 0; i < fp.count; i++) { const x = x0[i * 3], u = -x / 0.072; fp.setZ(i, Math.sin(x * 100 + t * 9) * 0.005 * u + Math.sin(x * 50 + t * 5) * 0.0025 * u); } fp.needsUpdate = true; SX.flagCloth.geometry.computeVertexNormals(); } }
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它在空着的天上浮起来
    const LESSON_VIZ = (name) => { SX.vz = name; SX.vzT = 0; };
    const LESSON_ENTS = () => { const P = SX.pool, R = (F) => F.root, T4 = CUR === 'p4' ? (SX.T ?? 0) : 0, W = CUR === 'p1' || (CUR === 'p5' && (SX.T ?? 0) >= 15.6); return {          // 画面里能点、能亮的东西
      mountain: W ? [SX.massifW, SX.capW] : [SX.massif, SX.cap], wonder: [SX.massifW, SX.capW, ...SX.peaks], summit: W ? [SX.capW] : [SX.cap], you: [R(P[0])], best: [R(P[1]), R(P[2])], thermo: [SX.thermo], ledge2: [R(P[3]), R(P[4])], thin: [R(P[3])],
      prints: [SX.prints], road: [SX.road, SX.roadG], team: SX.team.map(R), axeman: [R(SX.gongbu)],
      climbers: SX.team.map(R), liu: [R(SX.liu)], qu: [R(SX.qu)], wang: [R(SX.wang)], gongbu: [R(SX.gongbu)], mates: [R(SX.qu), R(SX.wang), R(SX.gongbu)], step: [SX.wall], birds: [SX.bird], flag: [SX.flag], shoulders: [R(SX.liu)], summit3: [R(SX.qu), R(SX.wang), R(SX.gongbu)],
      t75: T4 < 17 ? [R(P[0]), R(P[1]), R(P[2])] : [], beacon: [SX.beacon], carriers: T4 < 13 ? [R(P[3]), R(P[4])] : [], ladder: [SX.ladder], users: [R(P[5]), R(P[6]), R(P[7]), ...(T4 > 13 ? [R(P[3])] : [])], fast: [SX.ladder, R(P[5]), R(P[6]), R(P[7]), ...(T4 > 13 ? [R(P[3])] : [])], t20: T4 > 17 ? [R(P[0]), R(P[1]), R(P[2])] : [],
      top2: [R(P[0]), R(P[1])], fail3: [R(P[2]), R(P[3]), R(P[4])], risker: [R(P[5])], mallory: [R(SX.mallory)],
    }; };
