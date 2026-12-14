    // ── The Inspiring Seed Scientist（九上 Unit 2 Section B 1b）：台上跟着课文换地方——种子库里面 → 校园 → 西藏高原 → 高原草甸（再回到种子库）→ 山路和一棵树。
    //   每个地方一块自己的地，从书页上长出来（四块地的轮廓一样，新地铺满了旧地才收）；人留在台上走到新位置，不清空。
    //   1 种子库里面（2017）：浅色地砖，五个架子围成一道浅弧，一格格玻璃罐都亮着；一张报纸飘下来落在长凳上（照片是他），灯暗下去、架子一颤；
    //     一个安静的身影（他）在展台边看那株植物，再走到架子前，他收的那几层一排排亮回来；粮食那三罐（稻、麦、玉米）在桌上亮起；展台上那株花枯掉，罐里的种子落回盆里，它又长回来
    //   2 时间倒回：罐子的灯从上往下一格格倒着暗回去，报纸飞走，架子沉下去，校园的石板路和草坪铺开——
    //     小学教室门口一个孩子捧着书、抬头好奇；他一边走一边长大，穿过大学的门；桌上的收音机冒出电波；窗台上一盆植物；复旦的楼升起，他成了教授，手心一把种子
    //   3 校园沉下去，高原从书页上升起来：碎石坡、雪、一条折上去的山路，后面雪山；路口一块大石上一只种子箱，许多格不同的种子，西藏那一格空着；
    //     他拿起那只空罐，背上包上路；顶着风雪一步步爬；坐倒在路边石头上，又站起来；蹲到一丛小草前，种子落进他手里的罐子，罐子亮起来
    //   4 草甸铺开、坡沉下去：开花的高原草甸，他招来当地的学生，蹲下教他们采种；学生背上包、拿着记录本成了科学家；五个人一起采——
    //     种子一股股飞起来，草甸收起，种子库在他们周围长回来，架子一层层亮满
    //   5 种子库里：他回头看了一眼，慢慢淡去；学生们还在。库沉下去，第 3 段的山路又升起来，学生们走上他走过的路；
    //     路口那只种子箱亮起来，一粒种子落在路边，几轮昼夜里长成一棵大树，树下站着后来的人
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.42;
    const LESSON_ACCENT = 0xe8a23a;
    const SX = { pops: new Set(), movers: [], all: [], motes: [], grounds: [] };
    const sdV = (x, y, z) => new V3(x, y, z);
    const sdInk = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const sdOff = (o) => { o.traverse((m) => { m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; }); return o; };
    const sdPick = (o) => { o.traverse((m) => { if (m.isMesh && !m.isInstancedMesh) m.raycast = THREE.Mesh.prototype.raycast; }); return o; };
    const sdSm = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const sdRand = (s) => { let x = s * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
    const sdMx = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(sdV(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), sdV(sx, sy, sz));
    const sdMerge = (parts) => {          // 几块静止的小零件合成一个网格画
      const gs = parts.map(([g, m]) => { const q = g.index ? g.toNonIndexed() : g.clone(); if (m) q.applyMatrix4(m); q.deleteAttribute('uv'); if (!q.attributes.normal) q.computeVertexNormals(); return q; });
      let n = 0; for (const q of gs) n += q.attributes.position.count;
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
      for (const q of gs) { pos.set(q.attributes.position.array, o * 3); nor.set(q.attributes.normal.array, o * 3); o += q.attributes.position.count; q.dispose(); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); return g;
    };
    const sdMergeCol = (parts) => {          // 同上，每块零件自己一个颜色（顶点色）
      const g = sdMerge(parts.map(([geo, m]) => [geo, m])), col = new Float32Array(g.attributes.position.count * 3); let o = 0;
      for (const [geo, , c] of parts) { const n = (geo.index ? geo.index.count : geo.attributes.position.count); for (let i = 0; i < n; i++) { col[(o + i) * 3] = c.r; col[(o + i) * 3 + 1] = c.g; col[(o + i) * 3 + 2] = c.b; } o += n; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
    };
    const HP = 0.135;          // 大人的身高（TH 单位）
    const FLR = 0.01;          // 平地（种子库、校园、草甸）地面的高度：三块地一样高，换地方时人不跳

    // ═════ 地：四块地的轮廓都一样（同一个从书页上隆起的土台），各自的地面、颜色、高低不同 ═════
    const GO = { rx: 0.56, rz: 0.34, wob: 0.07, seed: 5, rise: 0.13 };
    const sdGround = (hf, colFn, flat = false) => {
      const g = pageBase({ ...GO, h: hf, mat: envM(0xffffff, 0.95, { vertexColors: true, flatShading: flat }), wash: null });
      const geo = g.top.geometry, p = geo.attributes.position, col = [], c = new THREE.Color();
      for (let i = 0; i < p.count; i++) { colFn(c, p.getX(i), p.getY(i), p.getZ(i)); col.push(c.r, c.g, c.b); }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g;
    };
    // 人站在哪一块地上：几块地里此刻最高的那一块（地在长出来、沉下去时，人跟着它升降）
    const sdGY = (q, x, z) => {
      const o = q.P.fl || q.P.g;
      if (!o.visible) return 0;
      const h = q.surface.heightAt(x / o.scale.x, z / o.scale.z);
      return Math.max(0, h * o.scale.y + o.position.y);
    };
    const sdH = (x, z) => { let y = 0; for (const q of SX.grounds) y = Math.max(y, sdGY(q, x, z)); return y; };
    const hFlat = () => FLR;
    const hMead = (x, z) => FLR - 0.0012 * (0.5 + 0.5 * Math.sin(x * 53 + z * 31) * Math.sin(z * 47 - x * 13));          // 草甸：只往下起伏，不顶穿后来铺上的地砖
    const hPlat = (x, z) => { const u = 0.35 * x - z, s = sdSm(-0.15, 0.3, u); return 0.02 + 0.11 * s + 0.004 * Math.sin(x * 41 + z * 23) * s + 0.0025 * Math.sin(x * 97 - z * 61 + 1.3) * (0.3 + s); };          // 高原：前左低、后右高的一面坡
    const sdTex = (w, h, draw, rx, ry) => { const t = canvasTex(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
    const sdEllipse = (rx, rz, n = 64) => { const s = new THREE.Shape(); for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, b = 1 + 0.03 * Math.sin(a * 3 + 1.1); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rx * b, Math.sin(a) * rz * b); } const g = new THREE.ShapeGeometry(s, 4); g.rotateX(-Math.PI / 2); return g; };
    const sdUV = (geo) => { const p = geo.attributes.position, uv = []; for (let i = 0; i < p.count; i++) uv.push(p.getX(i), -p.getZ(i)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return geo; };

    // ═════ 1 种子库：地砖、五个架子（一格格玻璃罐）、长凳、放粮食的桌子、展台上一株花 ═════
    const BU = [-0.34, -0.17, 0, 0.17, 0.34].map((x) => { const z = -0.205 + 0.05 * (x / 0.34) ** 2; return { x, z, ry: Math.atan2(-x, 0.9 - z) }; });
    const BJ = { cols: 9, rows: 6, px: 0.0172, py: 0.031, y0: FLR + 0.021, base: 2 };
    BJ.W = BJ.cols * BJ.px; BJ.per = BJ.cols * BJ.rows; BJ.N = BU.length * BJ.per; BJ.H = BJ.rows * BJ.py + 0.008;
    const jarUnit = (i) => Math.floor(i / BJ.per), jarRow = (i) => Math.floor((i % BJ.per) / BJ.cols), jarCol = (i) => jarUnit(i) * BJ.cols + (i % BJ.cols);
    const unitMx = (u) => sdMx(BU[u].x, 0, BU[u].z, 0, BU[u].ry, 0);
    const FT = { x: -0.03, z: -0.098 }, BEN = { x: -0.25, z: 0.0 }, PS = { x: 0.268, z: -0.062 };          // 放粮食的桌子、长凳、展台
    const PSY = FLR + 0.046;          // 展台台面
    const sdTileTex = () => sdTex(256, 256, (x, w, h) => { x.fillStyle = '#e4e6e2'; x.fillRect(0, 0, w, h); const r = sdRand(9); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 222 + Math.floor(r() * 14); x.fillStyle = `rgb(${v},${v + 2},${v - 1})`; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } x.strokeStyle = 'rgba(150,156,154,0.55)'; x.lineWidth = 2.5; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }, 6.5, 6.5);
    const sdBank = () => {
      const g = new THREE.Group();
      const fl = sdGround(hFlat, (c, x, y, z) => { c.setRGB(0.84, 0.85, 0.83); if (y < 0.004) c.setRGB(0.78, 0.78, 0.75); }); g.add(fl);
      const tile = new THREE.Mesh(sdUV(sdEllipse(0.47, 0.27)), envM(0xffffff, 0.9, { map: sdTileTex() })); tile.position.y = FLR + 0.0008; tile.receiveShadow = true; sdOff(tile); g.add(tile);          // 地砖
      // 架子：五个，背板、一层层隔板、两边立柱、顶檐、底座，合成一块画
      const parts = [], box = new THREE.BoxGeometry(1, 1, 1), W = BJ.W;
      BU.forEach((_, u) => { const U = unitMx(u), add = (x, y, z, sx, sy, sz) => parts.push([box, U.clone().multiply(sdMx(x, y, z, 0, 0, 0, sx, sy, sz))]);
        add(0, BJ.y0 + BJ.H / 2 - 0.004, -0.015, W + 0.012, BJ.H + 0.012, 0.005);
        for (let r = 0; r <= BJ.rows; r++) add(0, BJ.y0 + r * BJ.py - 0.0014, -0.002, W + 0.006, 0.0026, 0.03);
        for (const s of [-1, 1]) add(s * (W / 2 + 0.006), FLR + (BJ.y0 - FLR + BJ.H) / 2, -0.002, 0.008, BJ.y0 - FLR + BJ.H + 0.008, 0.034);
        add(0, BJ.y0 + BJ.H + 0.006, -0.003, W + 0.026, 0.008, 0.038); add(0, FLR + 0.007, -0.002, W + 0.018, 0.014, 0.036); });
      const fm = (SX.frameM = sdInk(M(0x6a5848, 0.85))); const frame = new THREE.Mesh(sdMerge(parts), fm); frame.castShadow = true; frame.receiveShadow = true; frame.raycast = THREE.Mesh.prototype.raycast; g.add(frame); SX.frame = frame;
      // 罐子：玻璃、种子、盖子各一个 InstancedMesh
      const N = BJ.N, glassG = new THREE.CylinderGeometry(0.0064, 0.0064, 0.017, 10, 1, true), fillG = new THREE.CylinderGeometry(0.0056, 0.0056, 0.0145, 10), lidG = new THREE.CylinderGeometry(0.0069, 0.0069, 0.003, 10);
      glassG.translate(0, 0.0085, 0); fillG.translate(0, 0.0073, 0); lidG.translate(0, 0.0182, 0);
      const glass = new THREE.InstancedMesh(glassG, new THREE.MeshStandardMaterial({ color: 0xdfe6ea, roughness: 0.25, transparent: true, opacity: 0.5, depthWrite: false }), N);
      const fill = new THREE.InstancedMesh(fillG, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), N);
      const lid = new THREE.InstancedMesh(lidG, new THREE.MeshStandardMaterial({ color: 0x6a5a48, roughness: 0.6 }), N);
      SX.jarPos = [];
      for (let i = 0; i < N; i++) { const c = i % BJ.cols, r = jarRow(i), p = sdV(-W / 2 + (c + 0.5) * BJ.px, BJ.y0 + r * BJ.py, 0.002).applyMatrix4(unitMx(jarUnit(i))); SX.jarPos.push(p); const m4 = new THREE.Matrix4().makeTranslation(p.x, p.y, p.z); glass.setMatrixAt(i, m4); lid.setMatrixAt(i, m4); fill.setMatrixAt(i, m4); fill.setColorAt(i, new THREE.Color(0, 0, 0)); }
      for (const im of [glass, fill, lid]) { im.frustumCulled = false; sdOff(im); g.add(im); }
      SX.fill = fill; SX.glass = glass;
      const pal = [0xffc864, 0xf6ad4c, 0xffd894, 0xe9963a, 0xffbe72, 0xf2a85a, 0xfbd06e, 0xd98a34, 0xe7b98a, 0xc98a4a];
      SX.hue = []; const rr = sdRand(77); for (let i = 0; i < N; i++) SX.hue.push(new THREE.Color(pal[Math.floor(rr() * pal.length)]).multiplyScalar(0.82 + 0.25 * rr()));
      SX.jK = new Float32Array(N); SX.jT = new Float32Array(N); SX.jD = new Float32Array(N); SX.jDirty = true;
      SX.bankPool = glowPool(0.26, 0xffc070, 0); SX.bankPool.position.set(0, FLR + 0.0016, -0.1); SX.bankPool.scale.set(1.5, 0.6, 1); g.add(SX.bankPool);
      // 长凳（报纸落在上面）
      { const wd = sdInk(M(0x8a6a4c, 0.8)), b = joint(g, BEN.x, 0, BEN.z); b.rotation.y = 0.12; mesh(new THREE.BoxGeometry(0.13, 0.006, 0.05), wd, b, 0, FLR + 0.029, 0); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.006, 0.026, 0.044), wd, b, sx * 0.055, FLR + 0.013, 0); }
      // 放粮食的桌子：三只大罐（稻、麦、玉米），罐前放着稻穗、麦穗、玉米棒
      { const t = joint(g, FT.x, 0, FT.z), wd = sdInk(M(0x7d644c, 0.8)), top = FLR + 0.045; mesh(new THREE.BoxGeometry(0.14, 0.005, 0.046), wd, t, 0, top - 0.0025, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.004, 0.043, 0.004), wd, t, sx * 0.064, FLR + 0.0215, sz * 0.019);
        const gm = new THREE.MeshStandardMaterial({ color: 0xe4eaee, roughness: 0.2, transparent: true, opacity: 0.42, depthWrite: false }), lidM = sdInk(M(0x5e4c3c, 0.6)); SX.crops = []; SX.foodM = [];
        [[-0.042, 0xf2ead2], [0, 0xd9a64a], [0.042, 0xf1c02c]].forEach(([x, col], k) => { const gj = mesh(new THREE.CylinderGeometry(0.0098, 0.0098, 0.026, 14, 1, true), gm, t, x, top + 0.013, -0.006); sdOff(gj);
          const fmm = sdInk(M(col, 0.7)); fmm.emissive = new THREE.Color(col); fmm.emissiveIntensity = 0.2; SX.foodM.push(fmm); const f = mesh(new THREE.CylinderGeometry(0.0088, 0.0088, 0.022, 14), fmm, t, x, top + 0.011, -0.006); const l = mesh(new THREE.CylinderGeometry(0.0104, 0.0104, 0.004, 14), lidM, t, x, top + 0.0275, -0.006); SX.crops.push(f, l);
          const s = joint(t, x, top + 0.003, 0.013);
          if (k === 0) { const st = sdInk(M(0xb8a06a, 0.8)), gr = sdInk(M(0xdcc27e, 0.7)); const a = mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.028, 4), st, s, 0, 0, 0); a.rotation.z = Math.PI / 2; for (let n = 0; n < 7; n++) { const q = mesh(new THREE.SphereGeometry(0.0021, 6, 5), gr, s, 0.004 + n * 0.0016, -0.0005, (n % 2 ? 1 : -1) * 0.002); q.scale.set(1.6, 0.8, 0.8); } SX.crops.push(...s.children); }          // 稻穗
          else if (k === 1) { const st = sdInk(M(0xc9a25a, 0.8)), ear = sdInk(M(0xd8a648, 0.7)); const a = mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.026, 4), st, s, -0.004, 0, 0); a.rotation.z = Math.PI / 2; const e = mesh(new THREE.CylinderGeometry(0.0026, 0.0018, 0.015, 7), ear, s, 0.012, 0, 0); e.rotation.z = Math.PI / 2; SX.crops.push(a, e); }          // 麦穗
          else { const cob = sdInk(M(0xf0c03a, 0.6)), hk = sdInk(M(0x9aa86a, 0.85)); const c = mesh(new THREE.CylinderGeometry(0.0046, 0.0038, 0.024, 10), cob, s, 0, 0.002, 0); c.rotation.z = Math.PI / 2; for (const sz of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(0.004, 0.02, 4), hk, s, -0.012, 0.001, sz * 0.003); h.rotation.z = Math.PI / 2; h.scale.z = 0.4; } SX.crops.push(...s.children); }          // 玉米
        });
        for (const m of SX.crops) m.raycast = THREE.Mesh.prototype.raycast; }
      // 展台：一盆花（重要的植物，花本身另放，能枯、能长回来），旁边一只小罐存着它的种子
      { const st = sdInk(M(0xd2ccc0, 0.85)), t = joint(g, PS.x, 0, PS.z); mesh(new THREE.BoxGeometry(0.084, 0.046, 0.048), st, t, 0, FLR + 0.023, 0);
        mesh(new THREE.CylinderGeometry(0.009, 0.007, 0.013, 12), sdInk(M(0xa66a4a, 0.8)), t, -0.017, PSY + 0.0065, 0);
        const gm = new THREE.MeshStandardMaterial({ color: 0xe4eaee, roughness: 0.2, transparent: true, opacity: 0.45, depthWrite: false }); sdOff(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.016, 12, 1, true), gm, t, 0.024, PSY + 0.008, 0.004));
        SX.wjM = sdInk(M(0xc9a27a, 0.7)); SX.wjM.emissive = new THREE.Color(LESSON_ACCENT); SX.wjM.emissiveIntensity = 0; SX.wjar = mesh(new THREE.CylinderGeometry(0.0054, 0.0054, 0.013, 12), SX.wjM, t, 0.024, PSY + 0.0067, 0.004); mesh(new THREE.CylinderGeometry(0.0066, 0.0066, 0.003, 12), sdInk(M(0x5e4c3c, 0.6)), t, 0.024, PSY + 0.0165, 0.004); }
      return g;
    };
    const jarsSet = (pred, k, delayOf) => { for (let i = 0; i < BJ.N; i++) if (pred(i)) { SX.jT[i] = k; SX.jD[i] = delayOf ? delayOf(i) : 0; } SX.jDirty = true; };
    const jarsNow = (pred, k) => { for (let i = 0; i < BJ.N; i++) if (pred(i)) { SX.jT[i] = SX.jK[i] = k; SX.jD[i] = 0; } SX.jDirty = true; };
    const jarsState = (stage) => { jarsNow(() => true, 0); if (stage >= 1) jarsNow((i) => jarRow(i) < BJ.base, 1); if (stage >= 2) jarsNow((i) => jarRow(i) >= BJ.base, 1); };          // 0 空的；1 只有库里原有的两层；2 全亮
    const C1 = new THREE.Color(), M1 = new THREE.Matrix4(), Q1 = new THREE.Quaternion(), P1v = new V3(), S1v = new V3();
    const sdJars = (dt, vz) => {
      let moving = false; const K = SX.jK, T = SX.jT, D = SX.jD;
      for (let i = 0; i < BJ.N; i++) { if (D[i] > 0) { D[i] -= dt; moving = true; continue; } if (K[i] !== T[i]) { const d = T[i] - K[i], st = dt * 2.6; K[i] = Math.abs(d) <= st ? T[i] : K[i] + Math.sign(d) * st; moving = true; } }
      const shake = SX.shakeT >= 0 ? Math.sin(clamp01(SX.shakeT / 1.1) * Math.PI) : 0; if (SX.shakeT >= 0) { SX.shakeT += dt; if (SX.shakeT > 1.1) SX.shakeT = -1; moving = true; }
      const bb = (SX.bankB = damp(SX.bankB, SX.bankBTo, 2.2, dt)); if (Math.abs(bb - (SX.bankBDrawn ?? -1)) > 0.002) moving = true;
      if (vz !== SX.vzDrawn) moving = true;
      SX.frame.position.x = shake ? 0.0012 * shake * Math.sin(SX.padT * 70) : 0;
      if (!moving && !SX.jDirty) return; SX.jDirty = false; SX.bankBDrawn = bb; SX.vzDrawn = vz;
      const fill = SX.fill;
      for (let i = 0; i < BJ.N; i++) { const k = K[i], p = SX.jarPos[i], r = jarRow(i);
        let mul = bb;
        if (vz === 'food') mul *= 0.35; else if (vz === 'team') mul *= r >= BJ.base ? 1.25 : 0.35; else if (vz === 'lit') mul *= 1.25;
        const j = shake ? 0.0012 * shake * Math.sin(i * 12.9898 + SX.padT * 60) : 0;
        P1v.set(p.x + j, p.y, p.z); S1v.set(1, Math.max(0.001, k), 1); M1.compose(P1v, Q1, S1v); fill.setMatrixAt(i, M1); S1v.setScalar(k < 0.98 ? 1 : 0.001); M1.compose(P1v, Q1, S1v); SX.glass.setMatrixAt(i, M1);
        C1.copy(SX.hue[i]).multiplyScalar((0.18 + 0.82 * k) * mul); fill.setColorAt(i, C1); }
      fill.instanceMatrix.needsUpdate = true; fill.instanceColor.needsUpdate = true; SX.glass.instanceMatrix.needsUpdate = true;
      let lit = 0; for (let i = 0; i < BJ.N; i += 5) lit += K[i]; SX.bankPool.material.opacity = 0.34 * (lit / (BJ.N / 5)) * bb;
      for (const m of SX.foodM) m.emissiveIntensity = (vz === 'food' ? 0.75 : 0.2) * bb;
    };
    // ── 种子的光点：从一处飞到另一处
    const sdMoteMake = () => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.SphereGeometry(0.0034, 10, 8), new THREE.MeshBasicMaterial({ color: LESSON_ACCENT, toneMapped: false })), h = glowHalo(0.013, LESSON_ACCENT, 0.75); g.add(m, h); sdOff(g); g.visible = false; TH.add(g); return { g, t: 2, dur: 1, cv: null, on: null }; };
    const moteFly = (a, b, dur, d = 0, on = null, lift = 0.08) => { let M0 = SX.motes.find((q) => q.t >= 1 && !q.g.visible); if (!M0) { M0 = sdMoteMake(); SX.motes.push(M0); } const mid = a.clone().lerp(b, 0.5); mid.y = Math.max(a.y, b.y) + lift; M0.cv = new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone()); M0.t = -d / dur; M0.dur = dur; M0.on = on; M0.target = null; M0.g.visible = false; return M0; };
    const sdMotes = (dt) => { for (const M0 of SX.motes) { if (M0.t >= 1) { M0.g.visible = false; continue; } M0.t += dt / M0.dur; if (M0.t < 0) { M0.g.visible = false; continue; } const k = clamp01(M0.t); if (M0.target) M0.cv.v2.copy(M0.target()); M0.g.visible = k < 1; M0.cv.getPoint(ease(k), M0.g.position); if (k >= 1 && M0.on) { const f = M0.on; M0.on = null; f(); } } };
    const motesClear = () => { for (const M0 of SX.motes) { M0.t = 2; M0.on = null; M0.g.visible = false; } };
    const jarTop = (i) => SX.jarPos[i].clone().add(sdV(0, 0.012, 0.004));

    // ═════ 报纸、展台上的花 ═════
    const sdPortraitTex = () => canvasTex(160, 192, (x, w, h) => {          // 报纸上的黑白照片：短发、眼镜、深色外套
      x.fillStyle = '#d9d9d6'; x.fillRect(0, 0, w, h); x.fillStyle = '#c4c4c0'; x.fillRect(0, 0, w, h * 0.55);
      x.fillStyle = '#3a3a3a'; x.beginPath(); x.ellipse(w / 2, h * 1.02, w * 0.48, h * 0.36, 0, 0, 7); x.fill();
      x.fillStyle = '#f0f0ee'; x.beginPath(); x.moveTo(w * 0.42, h * 0.68); x.lineTo(w / 2, h * 0.8); x.lineTo(w * 0.58, h * 0.68); x.fill();
      x.fillStyle = '#a9a9a6'; x.beginPath(); x.ellipse(w / 2, h * 0.44, w * 0.22, h * 0.21, 0, 0, 7); x.fill();
      x.fillStyle = '#262626'; x.beginPath(); x.ellipse(w / 2, h * 0.3, w * 0.24, h * 0.11, 0, Math.PI, 0); x.fill(); x.fillRect(w * 0.27, h * 0.27, w * 0.05, h * 0.1); x.fillRect(w * 0.68, h * 0.27, w * 0.05, h * 0.1);
      x.strokeStyle = '#1c1c1c'; x.lineWidth = 3.5; for (const s of [-1, 1]) { x.beginPath(); x.arc(w / 2 + s * w * 0.09, h * 0.43, w * 0.065, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(w * 0.475, h * 0.43); x.lineTo(w * 0.525, h * 0.43); x.stroke();
      x.strokeStyle = '#5a5a58'; x.lineWidth = 3; x.beginPath(); x.arc(w / 2, h * 0.5, w * 0.06, 0.2 * Math.PI, 0.8 * Math.PI); x.stroke();
    });
    const sdPaperTex = () => canvasTex(512, 368, (x, w, h) => {          // 报纸：报头一条粗线、几栏灰色的字、照片的位置留出来
      x.fillStyle = '#efece4'; x.fillRect(0, 0, w, h); x.fillStyle = '#2b2b2b'; x.fillRect(24, 18, w - 48, 30); x.fillStyle = '#efece4'; x.fillRect(30, 26, 140, 14);
      x.fillStyle = '#3a3a3a'; x.fillRect(24, 56, w - 48, 3); x.fillStyle = '#2f2f2f'; for (let k = 0; k < 2; k++) x.fillRect(200, 72 + k * 22, w - 230, 14);
      x.fillStyle = 'rgba(70,70,70,0.55)'; for (let col = 0; col < 3; col++) for (let l = 0; l < 13; l++) { const x0 = col === 0 ? 24 : 200 + (col - 1) * 150, y0 = col === 0 ? 210 + l * 11 : 130 + l * 15; if (y0 > h - 20) continue; x.fillRect(x0, y0, (col === 0 ? 150 : 135) * (l % 5 === 4 ? 0.6 : 1), 5); }
    });
    const sdPaper = () => { const g = new THREE.Group(), pm = sdInk(M(0xffffff, 0.9, { map: sdPaperTex() })), em = sdInk(M(0xe6e2d8, 0.9));
      const surface = mesh(new THREE.PlaneGeometry(0.104, 0.075), pm, g, 0, 0.00085, 0); surface.rotation.x = -Math.PI / 2; surface.userData.noOutline = true; const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.104, 0.0016, 0.075), em); sheet.castShadow = true; sheet.receiveShadow = true; sheet.raycast = THREE.Mesh.prototype.raycast; g.add(sheet);
      const ph = (SX.photo = mesh(new THREE.PlaneGeometry(0.029, 0.035), sdInk(M(0xffffff, 0.85, { map: sdPortraitTex() })), g, -0.03, 0.0014, 0.007)); ph.rotation.x = -Math.PI / 2; ph.castShadow = false; ph.raycast = THREE.Mesh.prototype.raycast;
      g.scale.setScalar(0.74); g.visible = false; TH.add(g); return g; };
    const SDP = { x: BEN.x + 0.002, z: BEN.z + 0.002, y: FLR + 0.0335, ry: 0.12 };
    const sdWild = () => { const g = new THREE.Group(), st = sdInk(M(0x7f9466, 0.85)), pet = sdInk(M(0xd9a6c8, 0.7)), mid = sdInk(M(0xf1d27a, 0.6));          // 一株开花的植物（重要的植物）
      mesh(new THREE.CylinderGeometry(0.0012, 0.0018, 0.05, 5), st, g, 0, 0.025, 0); for (let k = 0; k < 5; k++) { const a = k * 1.3, l = mesh(new THREE.SphereGeometry(0.006, 8, 6), st, g, Math.cos(a) * 0.007, 0.01 + k * 0.007, Math.sin(a) * 0.007); l.scale.set(1.5, 0.35, 0.8); l.rotation.y = -a; }
      for (const [x, y, z] of [[0, 0.054, 0], [0.012, 0.044, 0.004], [-0.011, 0.04, -0.003]]) { for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2, p = mesh(new THREE.SphereGeometry(0.0034, 8, 6), pet, g, x + Math.cos(a) * 0.004, y, z + Math.sin(a) * 0.004); p.scale.set(1, 0.4, 1); } mesh(new THREE.SphereGeometry(0.002, 6, 5), mid, g, x, y + 0.001, z); if (x) mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.02, 4), st, g, x * 0.5, y - 0.009, z * 0.5).rotation.z = -Math.sign(x) * 0.7; }
      sdPick(g); g.visible = false; g.scale.setScalar(0.001); TH.add(g); return g; };
    const WILD = { x: PS.x - 0.017, z: PS.z };

    // ═════ 2 校园：石板路和草坪；小学教室的门、1964 的石碑、大学（门、楼、窗台）、收音机桌、复旦的楼和放种子罐的小桌 ═════
    const SCH = { x: -0.29, z: -0.165 }, UNI = { gx: -0.07, gz: -0.082, bx: 0.02, bz: -0.17 }, DESK = { x: 0.11, z: -0.122 }, FUD = { x: 0.33, z: -0.165 }, STB = { x: 0.232, z: -0.072 };
    const sdPaveTex = () => sdTex(256, 128, (x, w, h) => { x.fillStyle = '#c9c2b3'; x.fillRect(0, 0, w, h); const r = sdRand(4); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const v = 190 + Math.floor(r() * 26); x.fillStyle = `rgb(${v},${v - 5},${v - 16})`; x.fillRect(i * 52 + (j % 2) * 26 - 26 + 2, j * 32 + 2, 48, 28); } x.strokeStyle = 'rgba(120,112,98,0.5)'; x.lineWidth = 2; for (let j = 0; j <= 4; j++) { x.beginPath(); x.moveTo(0, j * 32); x.lineTo(w, j * 32); x.stroke(); } }, 1, 1);
    const sdStrip = (x0, z0, x1, z1, wd, tex, ppu) => { const L = Math.hypot(x1 - x0, z1 - z0), geo = new THREE.PlaneGeometry(L, wd); geo.rotateX(-Math.PI / 2); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L * ppu, uv.getY(i) * wd * ppu); const m = new THREE.Mesh(geo, envM(0xffffff, 0.92, { map: tex })); m.position.set((x0 + x1) / 2, FLR + 0.0011, (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); m.receiveShadow = true; sdOff(m); return m; };
    const sdTreeRound = (g, x, z, s, col) => { const tr = mesh(new THREE.CylinderGeometry(0.003 * s, 0.004 * s, 0.05 * s, 6), envM(0x7a6a58, 0.9), g, x, FLR + 0.025 * s, z); void tr; const c = mesh(new THREE.IcosahedronGeometry(0.03 * s, 1), envM(col, 0.95, { flatShading: true }), g, x, FLR + 0.07 * s, z); c.scale.set(1, 0.9, 1); };
    const sdCampus = () => {
      const g = new THREE.Group();
      const fl = sdGround(hFlat, (c, x, y, z) => { c.setRGB(0.47, 0.56, 0.4); c.offsetHSL(0, 0, 0.03 * Math.sin(x * 37 + z * 29) * Math.sin(z * 53)); if (y < 0.004) c.setRGB(0.74, 0.75, 0.68); }); g.add(fl);
      const pt = sdPaveTex(); g.add(sdStrip(-0.46, 0.0, 0.46, 0.0, 0.066, pt, 26));          // 一条石板路从左到右
      for (const [x, z0, z1] of [[SCH.x, -0.03, -0.13], [UNI.gx, -0.03, -0.075], [0.31, -0.03, -0.12]]) g.add(sdStrip(x, z0, x, z1, 0.046, pt, 26));          // 通到教室、大学门、复旦的小路
      sdTreeRound(g, -0.15, -0.24, 1.15, 0x8fa07e); sdTreeRound(g, 0.205, -0.26, 1.3, 0x88997a); sdTreeRound(g, -0.42, -0.06, 0.9, 0x8fa07e); sdTreeRound(g, 0.46, -0.04, 0.95, 0x88997a);
      // 小学的教室：白墙、灰瓦、一扇门、两扇窗、门口一级台阶
      { const s = joint(g, SCH.x, 0, SCH.z), wall = sdInk(M(0xe6dfcf, 0.85)), roof = sdInk(M(0x6e6a68, 0.8)), dark = sdInk(M(0x7a5a42, 0.8)), win = sdInk(M(0x9fb0bc, 0.4));
        mesh(new THREE.BoxGeometry(0.15, 0.072, 0.045), wall, s, 0, FLR + 0.036, 0);
        { const sh = new THREE.Shape(); sh.moveTo(-0.032, 0); sh.lineTo(0.032, 0); sh.lineTo(0, 0.026); sh.lineTo(-0.032, 0); const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.162, bevelEnabled: false }); eg.translate(0, 0, -0.081); eg.rotateY(Math.PI / 2); mesh(eg, roof, s, 0, FLR + 0.072, 0); }
        mesh(new THREE.BoxGeometry(0.026, 0.05, 0.003), dark, s, 0, FLR + 0.025, 0.0235); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.03, 0.022, 0.002), win, s, sx * 0.046, FLR + 0.042, 0.0235);
        mesh(new THREE.BoxGeometry(0.05, 0.005, 0.018), sdInk(M(0xbdb6a8, 0.9)), s, 0, FLR + 0.0025, 0.031); }
      return g;
    };
    const sdStone = (txt) => { const g = new THREE.Group(), t = canvasTex(256, 192, (x, w, h) => { x.fillStyle = '#b9b4aa'; x.fillRect(0, 0, w, h); x.fillStyle = '#4a4640'; x.font = 'bold 104px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 6); x.strokeStyle = 'rgba(80,74,66,0.5)'; x.lineWidth = 5; x.strokeRect(10, 10, w - 20, h - 20); });
      const sm = sdInk(M(0xb3ada2, 0.9)), fm = sdInk(M(0xffffff, 0.9, { map: t })); const s = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.028, 0.012), sm); s.position.y = 0.014; s.castShadow = true; s.raycast = THREE.Mesh.prototype.raycast; g.add(s);
      const cap = mesh(new THREE.BoxGeometry(0.038, 0.003, 0.014), sm, g, 0, 0.0295, 0); cap.raycast = THREE.Mesh.prototype.raycast;
      const face = mesh(new THREE.PlaneGeometry(0.035, 0.024), fm, g, 0, 0.014, 0.0062); face.castShadow = false; face.userData.noOutline = true; return g; };
    const sdUni = () => { const g = new THREE.Group(), wall = sdInk(M(0xd8d2c6, 0.85)), dark = sdInk(M(0x7a6a5a, 0.8)), roof = sdInk(M(0x6e6a68, 0.8)), win = sdInk(M(0x9fb0bc, 0.4));          // 大学：门（两根柱子、门楣）、后面一座两层的楼；楼右边一扇窗，窗台上一盆植物
      SX.uniParts = [];          // 桌子和人身后不开窗（点人时不会误点到窗）
      const b = joint(g, UNI.bx, 0, UNI.bz); mesh(new THREE.BoxGeometry(0.3, 0.095, 0.04), wall, b, 0, FLR + 0.0475, 0); mesh(new THREE.BoxGeometry(0.31, 0.007, 0.048), roof, b, 0, FLR + 0.098, 0);
      for (let k = 0; k < 6; k++) for (let j = 0; j < 2; j++) { const x = -0.125 + k * 0.042; if (x > 0.02) continue; mesh(new THREE.BoxGeometry(0.018, 0.022, 0.002), win, b, x, FLR + 0.028 + j * 0.038, 0.0205); }
      mesh(new THREE.BoxGeometry(0.03, 0.026, 0.002), win, b, DESK.x - UNI.bx + 0.012, FLR + 0.07, 0.0205); mesh(new THREE.BoxGeometry(0.036, 0.003, 0.012), wall, b, DESK.x - UNI.bx + 0.012, FLR + 0.0565, 0.025);          // 桌子上方的窗和窗台
      const gt = joint(g, UNI.gx, 0, UNI.gz); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.01, 0.14, 0.01), wall, gt, s * 0.04, FLR + 0.07, 0);
      mesh(new THREE.BoxGeometry(0.1, 0.012, 0.014), wall, gt, 0, FLR + 0.144, 0); mesh(new THREE.BoxGeometry(0.056, 0.008, 0.004), dark, gt, 0, FLR + 0.144, 0.0075);
      g.traverse((m) => { if (m.isMesh) { m.raycast = THREE.Mesh.prototype.raycast; SX.uniParts.push(m); } });
      const pot = (SX.pot = joint(g, DESK.x + 0.012, FLR + 0.058, UNI.bz + 0.025)); mesh(new THREE.CylinderGeometry(0.0055, 0.004, 0.009, 10), sdInk(M(0xa66a4a, 0.8)), pot, 0, 0.0045, 0); const pl = sdInk(M(0x7f9a62, 0.8));          // 窗台上一盆植物
      for (let k = 0; k < 6; k++) { const a = k * 1.05, l = mesh(new THREE.SphereGeometry(0.006, 8, 6), pl, pot, Math.cos(a) * 0.004, 0.013 + (k % 3) * 0.004, Math.sin(a) * 0.004); l.scale.set(0.5, 1.3, 0.9); l.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); }
      sdPick(pot); return g; };
    const sdRadioDesk = () => { const g = new THREE.Group(), wood = sdInk(M(0x8a6a4c, 0.8)), body = sdInk(M(0x6d5a48, 0.7)), face = sdInk(M(0xe8dcc0, 0.6)), knob = sdInk(M(0x2a2420, 0.5));          // 窗下一张桌子，桌上一台老式收音机（旋钮、刻度盘、天线）
      mesh(new THREE.BoxGeometry(0.062, 0.004, 0.026), wood, g, 0, FLR + 0.04, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.003, 0.04, 0.003), wood, g, sx * 0.027, FLR + 0.02, sz * 0.01);
      const rg = (SX.radio = joint(g, -0.012, FLR + 0.042, 0.002)); mesh(new THREE.BoxGeometry(0.03, 0.019, 0.014), body, rg, 0, 0.0095, 0); mesh(new THREE.BoxGeometry(0.016, 0.009, 0.001), face, rg, -0.004, 0.011, 0.0072);
      for (const x of [0.008, 0.0115]) { const k = mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.002, 10), knob, rg, x, 0.009, 0.0075); k.rotation.x = Math.PI / 2; }
      const an = mesh(new THREE.CylinderGeometry(0.0005, 0.0005, 0.03, 4), knob, rg, -0.01, 0.033, -0.003); an.rotation.z = 0.35;
      SX.radioParts = [...rg.children];
      SX.waves = [0, 1, 2].map(() => { const w = new THREE.Mesh(new THREE.TorusGeometry(1, 0.09, 4, 24, Math.PI * 0.5), new THREE.MeshBasicMaterial({ color: 0x3d3a36, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); w.rotation.z = Math.PI / 4; w.position.set(-0.014, 0.046, 0.0); sdOff(w); rg.add(w); return w; });
      rg.traverse((m) => { if (m.isMesh && m.material.isMeshStandardMaterial) m.raycast = THREE.Mesh.prototype.raycast; });
      return g; };
    const sdFudan = () => { const g = new THREE.Group(), wall = sdInk(M(0xe2dccf, 0.85)), col = sdInk(M(0xf0ebe0, 0.8)), roof = sdInk(M(0x5f6670, 0.75)), win = sdInk(M(0x9fb0bc, 0.4));          // 复旦：一座带柱廊、三角楣的大楼
      mesh(new THREE.BoxGeometry(0.15, 0.085, 0.05), wall, g, 0, 0.0425, -0.012); mesh(new THREE.BoxGeometry(0.16, 0.008, 0.06), col, g, 0, 0.004, -0.008);
      for (let k = 0; k < 6; k++) mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.07, 8), col, g, -0.055 + k * 0.022, 0.043, 0.018);
      mesh(new THREE.BoxGeometry(0.14, 0.008, 0.016), col, g, 0, 0.082, 0.018); { const sh = new THREE.Shape(); sh.moveTo(-0.072, 0); sh.lineTo(0.072, 0); sh.lineTo(0, 0.026); sh.lineTo(-0.072, 0); const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.016, bevelEnabled: false }); mesh(eg, col, g, 0, 0.086, 0.01); }
      mesh(new THREE.BoxGeometry(0.155, 0.006, 0.055), roof, g, 0, 0.088, -0.014);
      for (let k = 0; k < 6; k++) for (let j = 0; j < 2; j++) mesh(new THREE.BoxGeometry(0.012, 0.016, 0.002), win, g, -0.055 + k * 0.022, 0.03 + j * 0.028, 0.0135);
      sdPick(g); g.position.y = FLR; const o = new THREE.Group(); o.add(g); return o; };
    const sdSeedTable = () => { const g = new THREE.Group(), wd = sdInk(M(0x8a6a4c, 0.8)), lidM = sdInk(M(0x5e4c3c, 0.6)), gm = new THREE.MeshStandardMaterial({ color: 0xe4eaee, roughness: 0.2, transparent: true, opacity: 0.45, depthWrite: false });          // 复旦楼前一张小桌，桌上几只种子罐
      mesh(new THREE.BoxGeometry(0.056, 0.004, 0.028), wd, g, 0, FLR + 0.038, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.003, 0.038, 0.003), wd, g, sx * 0.024, FLR + 0.019, sz * 0.011);
      SX.tableJars = []; [[-0.016, 0xe9b660], [0.0, 0xc98a4a], [0.016, 0xf2d48a]].forEach(([x, c]) => { sdOff(mesh(new THREE.CylinderGeometry(0.0058, 0.0058, 0.015, 10, 1, true), gm, g, x, FLR + 0.0475, 0)); const f = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.012, 10), sdInk(M(c, 0.7)), g, x, FLR + 0.046, 0); const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.0025, 10), lidM, g, x, FLR + 0.0555, 0); f.raycast = l.raycast = THREE.Mesh.prototype.raycast; SX.tableJars.push(f, l); });
      return g; };

    // ═════ 3 高原：碎石坡和雪、一条折上去的山路、几块石头、一丛丛垫状小草；路口大石上一只种子箱 ═════
    const RD = [[-0.29, 0.07], [-0.12, 0.075], [0.08, 0.062], [0.19, 0.035], [0.16, -0.01], [-0.02, -0.04], [-0.17, -0.07], [-0.2, -0.1], [-0.1, -0.13], [0.06, -0.152], [0.18, -0.19], [0.24, -0.225]];
    const ROCK = { x: 0.06, z: -0.18 }, PLUCK = { x: 0.1, z: -0.134 }, CASE = { x: -0.075, z: 0.028 };          // 他坐下歇的石头、采种的那丛草、放种子箱的大石
    const PL3 = [[PLUCK.x, PLUCK.z], [0.0, -0.1], [0.24, -0.155], [-0.07, -0.175], [0.3, -0.1], [0.27, -0.045], [0.06, 0.01], [-0.33, -0.1], [0.3, 0.04]];
    const sdRoadCurve = () => new THREE.CatmullRomCurve3(RD.map(([x, z]) => sdV(x, 0, z)), false, 'centripetal', 0.5);
    const sdRoad = (hf) => {
      const cv = sdRoadCurve(), N = 300, w = 0.024, pos = [], idx = [], pts = cv.getSpacedPoints(N); SX.roadPts = pts.map((q) => [q.x, q.z]);
      SX.roadAt = RD.map(([x, z]) => { let b = 0, bd = 1e9; pts.forEach((q, i) => { const d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; b = i; } }); return b; });
      for (let i = 0; i <= N; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)], tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l, nz = tx / l, q = pts[i], fade = i > N - 30 ? (N - i) / 30 : 1, ww = w * (0.5 + 0.5 * fade);
        for (const s of [-1, 1]) { const x = q.x + nx * ww * 0.5 * s, z = q.z + nz * ww * 0.5 * s; pos.push(x, hf(x, z) + 0.0035, z); } }
      for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      const road = new THREE.Group(), mat = sdInk(M(0xc9b48c, 0.95));
      for (let a = 0; a < N; a += 12) { const b = Math.min(a + 12, N), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos.slice(a * 6, (b + 1) * 6), 3)); geo.setIndex(idx.slice(a * 6, b * 6).map((i) => i - a * 2)); geo.computeVertexNormals();
        const strip = new THREE.Mesh(geo, mat); strip.receiveShadow = true; strip.userData.noFrame = strip.userData.noOutline = true; road.add(strip); }
      return road;          // 路是这篇的主角之一（the road of scientific exploration）
    };
    const sdCushions = (list, hf, seed) => { const parts = [], fl = [], r = sdRand(seed), cone = new THREE.ConeGeometry(0.0024, 1, 4), dot = new THREE.IcosahedronGeometry(1, 0);          // 一丛丛高原上的垫状小草，上面几朵小花
      for (const [x, z] of list) { const y = hf(x, z); for (let k = 0; k < 11; k++) { const a = r() * 6.3, d = r() * 0.007, h = 0.009 + r() * 0.009, tl = 0.15 + r() * 0.45; parts.push([cone, sdMx(x + Math.cos(a) * d, y + h / 2, z + Math.sin(a) * d, Math.sin(a) * tl, 0, -Math.cos(a) * tl, 1, h, 1)]); }
        for (let k = 0; k < 5; k++) { const a = r() * 6.3; fl.push([dot, sdMx(x + Math.cos(a) * 0.006, y + 0.014 + r() * 0.004, z + Math.sin(a) * 0.005, 0, 0, 0, 0.0018, 0.0018, 0.0018)]); } }
      const g = new THREE.Group(), a = new THREE.Mesh(sdMerge(parts), sdInk(M(0x6f8458, 0.9))), b = new THREE.Mesh(sdMerge(fl), sdInk(M(0xc9a7d6, 0.7))); b.userData.noOutline = true; for (const m of [a, b]) { m.castShadow = true; m.raycast = THREE.Mesh.prototype.raycast; g.add(m); } return g; };
    const sdRocks = (list, hf, col, seed) => { const parts = [], r = sdRand(seed), ico = new THREE.IcosahedronGeometry(1, 0);          // 几块低多边形的石头，合成一块画
      for (const [x, z, s, hk] of list) parts.push([ico, sdMx(x, hf(x, z) + s * (hk ?? 0.45) * 0.55, z, r() * 0.5, r() * 6, r() * 0.4, s * (1 + 0.2 * r()), s * (hk ?? 0.45), s * (0.9 + 0.2 * r()))]);
      const m = new THREE.Mesh(sdMerge(parts), envM(col, 0.95, { flatShading: true })); m.castShadow = true; m.receiveShadow = true; return m; };
    const sdCase = () => { const g = new THREE.Group(), wd = sdInk(M(0x5d4a38, 0.75)), inner = sdInk(M(0x3e3128, 0.85));          // 野外用的种子箱：一格格小罐，各种颜色的种子；西藏那一格空着
      // 拾取边界跟着箱体和铰接的盖子；底板、内衬不会隔着前排罐子抢命中。
      const box = new THREE.BoxGeometry(1, 1, 1);
      const panel = (x, y, z, w, h, d) => [box, sdMx(x, y, z, 0, 0, 0, w, h, d)];
      const wood = [panel(0, 0.003, 0, 0.074, 0.006, 0.046)];
      for (const side of [-1, 1]) {
        wood.push(panel(0, 0.008, side * 0.021, 0.074, 0.016, 0.004),
          panel(side * 0.035, 0.008, 0, 0.004, 0.016, 0.046));
      }
      const tray = mesh(sdMerge(wood), wd, g);
      mesh(new THREE.BoxGeometry(0.066, 0.001, 0.038), inner, g, 0, 0.0062, 0);
      SX.lid = joint(g, 0, 0.016, -0.023);
      const cover = mesh(sdMerge([panel(0, 0.002, 0.023, 0.074, 0.004, 0.046),
        panel(0, -0.003, 0.044, 0.074, 0.01, 0.004)]), wd, SX.lid);
      box.dispose();
      const parts = [], pal = [0xe8b04a, 0x9a5a34, 0xd6c49a, 0x6e5034, 0xc7883a, 0xe2d6b6, 0x7a7a3a, 0xb24a32, 0xd9a86a, 0x4e4038, 0xc6a24a], cyl = new THREE.CylinderGeometry(0.0046, 0.0046, 0.011, 9); SX.slot = sdV(0.024, 0.0065, 0.012);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = -0.024 + i * 0.016, z = -0.012 + j * 0.012; if (i === 3 && j === 2) continue; parts.push([cyl, sdMx(x, 0.0118, z), new THREE.Color(pal[(i * 3 + j) % pal.length])]); }
      SX.kindM = sdInk(M(0xffffff, 0.7, { vertexColors: true })); SX.kindM.emissive = new THREE.Color(0x553311); SX.kindM.emissiveIntensity = 0; SX.kinds = new THREE.Mesh(sdMergeCol(parts), SX.kindM); SX.kinds.castShadow = true; SX.kinds.raycast = THREE.Mesh.prototype.raycast; g.add(SX.kinds);
      SX.slotM = M(0x3e3128, 0.6); SX.slotM.emissive = new THREE.Color(LESSON_ACCENT); SX.slotM.emissiveIntensity = 0; sdInk(SX.slotM); const ring = mesh(new THREE.TorusGeometry(0.0058, 0.0011, 6, 20), SX.slotM, g, SX.slot.x, 0.0068, SX.slot.z); ring.rotation.x = Math.PI / 2; ring.castShadow = false;          // 空着的那一格（空的时候亮强调色）
      SX.caseParts = [tray, cover]; sdPick(g);
      return g; };
    const sdXJar = () => { const g = new THREE.Group(), gm = new THREE.MeshStandardMaterial({ color: 0xf2f6f8, roughness: 0.2, transparent: true, opacity: 0.72, depthWrite: false });          // 西藏那一格的罐子：先是空的，采到的种子装进去，亮起来
      sdOff(mesh(new THREE.CylinderGeometry(0.0052, 0.0052, 0.013, 12, 1, true), gm, g, 0, 0.0065, 0));
      SX.xfM = sdInk(M(0xb88a5a, 0.7)); SX.xfM.emissive = new THREE.Color(LESSON_ACCENT); SX.xfM.emissiveIntensity = 0; SX.xfill = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.011, 12), SX.xfM, g, 0, 0.0005, 0); SX.xfill.geometry.translate(0, 0.0055, 0);
      SX.xlid = mesh(new THREE.CylinderGeometry(0.0058, 0.0058, 0.0026, 12), sdInk(M(0x5e4c3c, 0.6)), g, 0, 0.0142, 0);
      g.traverse((m) => { if (m.isMesh && m.material.isMeshStandardMaterial && !m.material.transparent) m.raycast = THREE.Mesh.prototype.raycast; }); return g; };
    const sdPlateau = () => {
      const g = new THREE.Group();
      const fl = sdGround(hPlat, (c, x, y, z) => { const u = 0.35 * x - z, s = sdSm(-0.15, 0.3, u), n = Math.sin(x * 61 + 1.7) * Math.sin(z * 47 - 0.6) + 0.4 * Math.sin(x * 140 + z * 90);
        c.setRGB(0.5, 0.46, 0.4); c.lerp(new THREE.Color(0.44, 0.44, 0.45), 0.5 + 0.5 * Math.sin(x * 37 + z * 29) * Math.sin(z * 53)); c.lerp(new THREE.Color(0.56, 0.55, 0.53), sdSm(0.3, 0.8, s) * 0.6);
        if (s > 0.6 && n > 0.45) c.lerp(new THREE.Color(0.95, 0.96, 0.97), 0.85); else if (s > 0.9 && n > 0.0) c.lerp(new THREE.Color(0.93, 0.94, 0.96), 0.5); if (y < 0.006) c.lerp(new THREE.Color(0.76, 0.74, 0.69), 0.6); }, true); g.add(fl);
      g.add((SX.road = sdRoad(hPlat)));
      g.add(sdRocks([[-0.38, -0.05, 0.03], [0.31, 0.0, 0.026], [0.35, -0.07, 0.032, 0.6], [-0.27, -0.17, 0.034], [0.07, 0.022, 0.016], [-0.06, -0.21, 0.03, 0.7], [0.2, -0.235, 0.03, 0.8], [0.42, -0.12, 0.024]], hPlat, 0x8e8f8c, 11));
      const ledge = (site, top, radius, col) => {
        const depth = top - hPlat(site.x, site.z) + 0.024;
        const stone = mesh(new THREE.CylinderGeometry(radius, radius * 1.2, depth, 8), envM(col, 0.95, { flatShading: true }),
          g, site.x, top - depth / 2, site.z);
        stone.scale.z = 0.72;
        stone.rotation.y = 0.35;
      };
      ledge(CASE, caseY(), 0.053, 0x9a958c);
      ledge(ROCK, ROCKTOP(), 0.024, 0x928d84);
      g.add((SX.cush3 = sdCushions(PL3, hPlat, 31)));
      const cs = (SX.case = sdCase()); cs.position.set(CASE.x, caseY(), CASE.z); cs.rotation.y = 0.35; g.add(cs);
      return g;
    };
    const caseY = () => hPlat(CASE.x, CASE.z) + 0.026;
    const ROCKTOP = () => hPlat(ROCK.x, ROCK.z) + 0.021 * 1.25 * 1.45;
    // 雪山：几座多面的山，平涂的一块块面；高处、朝上的面是雪
    const sdPeak = (r, h, seed) => {
      const g0 = new THREE.ConeGeometry(r, h, 11, 6, true); g0.translate(0, h / 2, 0); const g = g0.toNonIndexed(); g0.dispose();
      const p = g.attributes.position, key = (x, y, z) => Math.sin(x * 431.7 + y * 913.1 + z * 277.3 + seed * 17.1);
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = y / h, n = key(Math.round(x * 2000) / 2000, Math.round(y * 2000) / 2000, Math.round(z * 2000) / 2000);
        const sc = 1 + 0.16 * n * (1 - t) * (t < 0.98 ? 1 : 0); p.setXYZ(i, x * sc, y + 0.012 * n * (t > 0.05 ? 1 : 0) * h * 3, z * sc); }
      g.computeVertexNormals();
      const nr = g.attributes.normal, col = [], rock = new THREE.Color(0x8e97a4), rock2 = new THREE.Color(0x7d8794), snow = new THREE.Color(0xf2f4f6), c = new THREE.Color();
      for (let i = 0; i < p.count; i += 3) { const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3 / h, ny = nr.getY(i); c.copy(i % 2 ? rock : rock2); if (y > 0.58 || (y > 0.3 && ny > 0.55)) c.copy(snow); for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      const m = new THREE.Mesh(g, envM(0xffffff, 0.92, { vertexColors: true, flatShading: true })); m.castShadow = true; m.receiveShadow = true; m.raycast = THREE.Mesh.prototype.raycast; return m;
    };
    const sdMistTex = () => canvasTex(256, 128, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h * 0.6, 4, w / 2, h * 0.6, w * 0.5); gr.addColorStop(0, 'rgba(246,248,250,0.95)'); gr.addColorStop(0.6, 'rgba(246,248,250,0.45)'); gr.addColorStop(1, 'rgba(246,248,250,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const sdMist = (w, h, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: SX.mistTex ??= sdMistTex(), transparent: true, opacity: op, depthWrite: false, toneMapped: false })); sdOff(m); return m; };
    const sdPeaks = () => { const g = new THREE.Group(), list = [];
      for (const [x, z, r, h, s] of [[0.07, -0.37, 0.13, 0.29, 1], [0.3, -0.33, 0.1, 0.23, 2], [-0.17, -0.37, 0.1, 0.21, 3], [0.47, -0.24, 0.08, 0.15, 4], [-0.39, -0.3, 0.08, 0.14, 5]]) { const m = sdPeak(r, h, s); m.position.set(x, -0.012, z); g.add(m); list.push(m); }
      SX.peakList = list;
      const mi = sdMist(0.7, 0.08, 0.5); mi.position.set(0.05, 0.14, -0.3); g.add(mi);
      return g; };

    // ═════ 4 高原草甸：开花的草、一丛丛垫状小草（他和学生在这里采种） ═════
    const PL4 = [[0.03, -0.062], [-0.125, -0.078], [-0.052, 0.018], [0.118, 0.018], [0.188, -0.09], [-0.27, -0.15], [0.29, -0.17], [0.06, -0.2], [-0.33, 0.0], [0.33, -0.02], [-0.16, -0.21], [0.2, -0.24]];
    const sdMeadow = () => {
      const g = new THREE.Group();
      const fl = sdGround(hMead, (c, x, y, z) => { c.setRGB(0.3, 0.42, 0.22); c.offsetHSL(0.01 * Math.sin(x * 23), 0, 0.035 * Math.sin(x * 37 + z * 29) * Math.sin(z * 53)); if (y < 0.004) c.setRGB(0.72, 0.74, 0.66); }); g.add(fl);
      const r = sdRand(23), dot = new THREE.IcosahedronGeometry(1, 0), blade = new THREE.ConeGeometry(0.0016, 1, 3), fls = [], grs = [], cols = [0xe9c650, 0xd9a6c8, 0xb9a6e0, 0xf4ecd0];
      for (let k = 0; k < 760; k++) { const a = r() * Math.PI * 2, t = Math.sqrt(r()) * 0.9, x = Math.cos(a) * 0.5 * t, z = Math.sin(a) * 0.3 * t; if (Math.hypot(x - 0.0, (z + 0.02) * 1.6) < 0.06) continue;
        if (k % 2) fls.push([dot, sdMx(x, FLR + 0.006 + r() * 0.005, z, 0, 0, 0, 0.0036, 0.0026, 0.0036), new THREE.Color(cols[k % 4])]); else grs.push([blade, sdMx(x, FLR + 0.004, z, (r() - 0.5) * 0.5, 0, (r() - 0.5) * 0.5, 1, 0.009 + r() * 0.006, 1), new THREE.Color(0x6f8458).offsetHSL(0, 0, (r() - 0.5) * 0.08)]); }
      const a = new THREE.Mesh(sdMergeCol(fls), sdInk(M(0xffffff, 0.8, { vertexColors: true }))), b = new THREE.Mesh(sdMergeCol(grs), envM(0xffffff, 0.9, { vertexColors: true }));
      for (const m of [a, b]) { m.userData.noOutline = true; g.add(m); }          // 花用本色（不被雾灰冲淡），草跟着环境
      g.add((SX.cush4 = sdCushions(PL4, hMead, 47)));
      return g;
    };

    // ═════ 人 ═════
    const sdPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe2bc98, 0.62), top = mk(o.top ?? 0x3c4a5e, 0.85), arm = o.sleeve != null ? mk(o.sleeve, 0.85) : top, legs = mk(o.legs ?? 0x8a7a62, 0.85), shoe = mk(o.shoe ?? 0x3a3028, 0.6);
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: top, upper: arm, fore: o.fore != null ? mk(o.fore, 0.62) : arm, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.078 : 0.09);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x1e1a18, 0.9); hairCap(P, hair, o.child ? 1.04 : 1);
      if (o.short !== false) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.006 * H, 0.046 * H, 0.026 * H); f.scale.set(1.75, 0.5, 1.0); f.rotation.z = -0.12; }
      if (o.braid) for (let i = 0; i < 6; i++) { const b = mesh(new THREE.SphereGeometry(0.014 * H * (1 - i * 0.08), 10, 8), hair, P.head, 0, -0.01 * H - i * 0.026 * H, -0.058 * H - Math.sin(i * 0.5) * 0.008 * H); b.scale.set(1, 1.3, 0.9); }
      if (o.pony) for (let i = 0; i < 3; i++) { const b = mesh(new THREE.SphereGeometry(0.018 * H * (1 - i * 0.15), 10, 8), hair, P.head, 0, 0.02 * H - i * 0.028 * H, -0.064 * H); b.scale.set(1, 1.35, 1); }
      if (o.glasses) { const gm = mk(0x141414, 0.4); P.glasses = joint(P.head); for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.0128 * H, 0.0024 * H, 6, 18), gm, P.glasses, s * 0.0205 * H, 0.008 * H, 0.0585 * H); r.rotation.y = s * 0.12; } mesh(new THREE.BoxGeometry(0.012 * H, 0.0022 * H, 0.002 * H), gm, P.glasses, 0, 0.01 * H, 0.0605 * H); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.002 * H, 0.002 * H, 0.05 * H), gm, P.glasses, s * 0.034 * H, 0.009 * H, 0.034 * H); }          // 细黑框眼镜
      if (o.jacket) { const zp = mk(o.zip ?? 0x2a2e34, 0.7); mesh(new THREE.BoxGeometry(0.008 * H, 0.2 * H, 0.004 * H), zp, P.spine, 0, 0.18 * H, 0.052 * H).rotation.x = -0.05; const col = mesh(new THREE.TorusGeometry(0.028 * H, 0.011 * H, 6, 14), top, P.spine, 0, 0.315 * H, 0); col.rotation.x = Math.PI / 2; mesh(new THREE.SphereGeometry(0.084 * H, 12, 8), top, P.spine, 0, 0.2 * H, 0.004 * H).scale.set(1.04, 1.25, 0.8); }          // 户外夹克：立领、拉链，鼓一点
      if (o.shirt) { const sh = mk(o.shirt, 0.85); const c = mesh(new THREE.TorusGeometry(0.024 * H, 0.008 * H, 6, 14), sh, P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2; }
      if (o.pack != null) { const pm = mk(o.pack, 0.85); P.pack = joint(P.spine, 0, 0.2 * H, -0.075 * H); mesh(new THREE.BoxGeometry(0.11 * H, 0.16 * H, 0.06 * H), pm, P.pack); mesh(new THREE.BoxGeometry(0.1 * H, 0.05 * H, 0.03 * H), pm, P.pack, 0, -0.04 * H, -0.04 * H); const st = mk(0x4a4434, 0.8); for (const s of [-1, 1]) { const b = mesh(new THREE.BoxGeometry(0.014 * H, 0.15 * H, 0.012 * H), st, P.spine, s * 0.045 * H, 0.22 * H, 0.03 * H); b.rotation.x = -0.25; } }          // 背包和两条肩带
      if (o.note) { const nm = mk(0xf3efe4, 0.85), cv = mk(o.note, 0.8); P.note = joint(P.hand[1], 0, -0.03 * H, 0.012 * H); mesh(new THREE.BoxGeometry(0.05 * H, 0.004 * H, 0.065 * H), cv, P.note, 0, 0, 0); P.notePg = mesh(new THREE.BoxGeometry(0.046 * H, 0.004 * H, 0.06 * H), nm, P.note, 0, 0.003 * H, 0); P.note.rotation.x = 0.5; }          // 手里的野外记录本
      for (const m of mats) m.userData.inkFg = true;
      P.shoes = P.shin.map((shin) => shin.children.find((part) => part.geometry?.type === 'SphereGeometry'));
      P.size = new THREE.Group(); while (P.root.children.length) P.size.add(P.root.children[0]); P.root.add(P.size); P.sc = 1;
      P.pz = {}; P.pk = {}; P.lookY = 0; P.lookTo = 0; P.baseY = FLR; P.op = 1;
      P.root.visible = false; P.root.scale.setScalar(0.001); TH.add(P.root); P.root.traverse((m) => { if (m.isMesh && m.material.isMeshStandardMaterial && !m.userData.noOutline) m.raycast = THREE.Mesh.prototype.raycast; }); setFace(P, o.face || 'neutral'); SX.all.push(P); return P;
    };
    const sdBook = () => { const g = new THREE.Group(), cv = sdInk(M(0x6a4a3a, 0.8)), pg = sdInk(M(0xf2eee2, 0.85)); for (const s of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.011, 0.0012, 0.015), cv, g, s * 0.0058, 0, 0); c.rotation.z = -s * 0.25; const p = mesh(new THREE.BoxGeometry(0.0102, 0.0018, 0.0138), pg, g, s * 0.0056, 0.0012, 0); p.rotation.z = -s * 0.25; } sdPick(g); return g; };
    // ── 走：沿一串点走，高度每一帧贴着脚下的地（地在升降时人跟着走）；o: face=[x,z]、then
    const sdPath = (pts) => { const out = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.006)); for (let k = 0; k < n; k++) { const u = k / n; out.push(sdV(a[0] + (b[0] - a[0]) * u, 0, a[1] + (b[1] - a[1]) * u)); } } const L = pts[pts.length - 1]; out.push(sdV(L[0], 0, L[1])); return out; };
    const sdGo = (F, pts, dur, d = 0, o = {}) => { const P = sdPath([[F.root.position.x, F.root.position.z], ...pts]), cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + P[i].distanceTo(P[i - 1])); F.root.visible = true; F.mv = { P, cum, L: cum[cum.length - 1] || 1e-6, t: -d / dur, dur, ...o }; if (!SX.movers.includes(F)) SX.movers.push(F); };
    const roadPts = (a, b) => { const i0 = SX.roadAt[a], i1 = SX.roadAt[b], out = [], st = i1 >= i0 ? 3 : -3; for (let i = i0; st > 0 ? i < i1 : i > i1; i += st) out.push(SX.roadPts[i]); out.push(SX.roadPts[i1]); return out; };
    const sdStand = (F, x, z, face) => { F.root.position.set(x, 0, z); F.baseY = sdH(x, z); F.mv = null; F.walking = false; if (face) F.root.rotation.y = Math.atan2(face[0] - x, face[1] - z); F.sxYaw = null; };
    const sdTurn = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };
    const sdIn = (F, d = 0) => { F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; SX.pops.add(F); };
    const sdOut = (F, d = 0) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / 0.4, out: true }; F.mv = null; SX.pops.add(F); };
    const sdPut = (F, x, z, face, d = 0) => { sdStand(F, x, z, face); if (!F.root.visible || F.sxPop?.out) sdIn(F, d); };
    const sdOpacity = (F, k) => { F.op = k; for (const m of F.mats) { const tr = k < 0.999; if (m.transparent !== tr && m !== F.faceM) { m.transparent = tr; m.needsUpdate = true; } if (m !== F.faceM) { m.opacity = k; m.depthWrite = !tr; } } if (F.faceM) F.faceM.opacity = k; };
    const CAMV = [0, 1.4];          // 朝着镜头

    // ═════ 树（第 5 段）：一粒种子长成一棵大树，树下站着后来的人 ═════
    const sdTree = () => { const g = new THREE.Group(), bark = sdInk(M(0x7a6a58, 0.9)), leaf = sdInk(M(0x8fa07e, 0.92)), r = sdRand(19), parts = [];
      mesh(lathe([[0.016, 0], [0.012, 0.03], [0.0095, 0.09], [0.007, 0.14]], 10), bark, g);
      for (const [a, y, l, t] of [[0.4, 0.1, 0.07, 0.8], [2.4, 0.115, 0.06, 0.75], [4.2, 0.105, 0.065, 0.85], [5.5, 0.13, 0.05, 0.7]]) { const b = mesh(new THREE.CylinderGeometry(0.0035, 0.006, l, 6), bark, g, Math.cos(a) * Math.sin(t) * l * 0.5, y + Math.cos(t) * l * 0.5, Math.sin(a) * Math.sin(t) * l * 0.5); b.rotation.set(Math.sin(a) * t, 0, -Math.cos(a) * t); }
      const ico = new THREE.IcosahedronGeometry(1, 0);
      for (let k = 0; k < 22; k++) { const a = (k / 22) * Math.PI * 2 * 2.3 + r(), d = k < 6 ? 0.02 + r() * 0.02 : 0.05 + r() * 0.05, s = 0.028 + r() * 0.02; parts.push([ico, sdMx(Math.cos(a) * d * 1.1, 0.165 + (k < 6 ? 0.06 : 0.02) + r() * 0.035 - d * 0.25, Math.sin(a) * d * 0.75, r(), r(), r(), s * 1.25, s * 0.85, s)]); }
      const cr = new THREE.Mesh(sdMerge(parts), leaf); g.add(cr);
      const dk = []; for (let k = 0; k < 10; k++) { const a = r() * 6.3, d = 0.03 + r() * 0.05, s = 0.022 + r() * 0.012; dk.push([ico, sdMx(Math.cos(a) * d, 0.15 + r() * 0.02, Math.sin(a) * d * 0.7, r(), r(), r(), s * 1.3, s * 0.7, s)]); } mesh(sdMerge(dk), sdInk(M(0x6f8460, 0.92)), g);          // 树冠底下一层深一点的叶子
      g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.raycast = THREE.Mesh.prototype.raycast; } }); g.visible = false; g.scale.setScalar(0.001); TH.add(g); return g; };
    const TREE = { x: -0.265, z: -0.03 };

    // ═════ 雪、风 ═════
    const SNOWN = 240;
    const sdSnow = () => { const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.0016, 0), sdInk(M(0xffffff, 1)), SNOWN); im.frustumCulled = false; sdOff(im); im.visible = false; TH.add(im);
      const r = sdRand(5); SX.snowP = Array.from({ length: SNOWN }, () => sdV(-0.3 + r() * 0.7, 0.04 + r() * 0.3, -0.26 + r() * 0.36)); return im; };
    // ── 声音：风雪（一阵带呼啸的噪声）、种子落进罐子（几声很轻的玻璃声）
    const sdSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      if (kind === 'wind') { const len = 3.2, n = Math.floor(c.sampleRate * len), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        const s = c.createBufferSource(); s.buffer = b; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(380, t0); f.frequency.linearRampToValueAtTime(900, t0 + 1.4); f.frequency.linearRampToValueAtTime(500, t0 + len);
        const g = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.06, t0 + 0.8); g.gain.setValueAtTime(0.06, t0 + len - 1); g.gain.linearRampToValueAtTime(0.0001, t0 + len); s.connect(f).connect(g).connect(SND.out); s.start(t0); s.stop(t0 + len); }
      else if (kind === 'chime') { for (let i = 0; i < 5; i++) { const o = c.createOscillator(), g = c.createGain(), t = t0 + i * 0.16, f0 = [1568, 1760, 2093, 1976, 2349][i]; o.type = 'sine'; o.frequency.value = f0; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.012, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6); o.connect(g).connect(SND.out); o.start(t); o.stop(t + 0.65); } }
    };

    // ═════ 取景、搭台 ═════
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', -0.02, 0.16, 0.0, 0.98, 0.3, 0.62, TH); frameBox('stageC', -0.02, 0.16, 0.05, 1.06, 0.31, 0.77, TH);
      const CH = ACT.chopin.mats, BA = ACT.bal.mats, FO = ACT.folk.mats, pc = (SX.pc = {});
      // 四块地（各自一个布景片：地先铺开，上面的东西再长起来）
      pc.bank = piece(sdBank(), 0, 0, false); SX.grounds.push({ P: pc.bank, surface: pc.bank.g.children[0] });
      pc.campus = piece(sdCampus(), 0, 0, false); SX.grounds.push({ P: pc.campus, surface: pc.campus.g.children[0] });
      pc.plat = piece(sdPlateau(), 0, 0, false); SX.grounds.push({ P: pc.plat, surface: pc.plat.g.children[0] });
      pc.mead = piece(sdMeadow(), 0, 0, false); SX.grounds.push({ P: pc.mead, surface: pc.mead.g.children[0] });
      pc.peaks = piece(sdPeaks(), 0, 0, false);
      // 地下面一层晕开的淡色（一直在，跟着有没有地淡入淡出；不算布景片）
      { const wb = pageBase({ ...GO, h: () => 0, wash: 0xd9dbd6 }); SX.wash = wb.wash; wb.remove(wb.wash); wb.top.geometry.dispose(); TH.add(SX.wash); SX.wash.material.opacity = 0; }
      // 校园里后来长出来的东西
      SX.stone64 = sdStone('1964'); pc.s64 = piece(SX.stone64, -0.19, -0.075, false); SX.stone64.rotation.y = 0.2;
      SX.uni = sdUni(); pc.uni = piece(SX.uni, 0, 0, false);
      SX.desk = sdRadioDesk(); pc.desk = piece(SX.desk, DESK.x, DESK.z, false);
      SX.fudan = sdFudan(); pc.fudan = piece(SX.fudan, FUD.x, FUD.z, false);
      SX.stable = sdSeedTable(); pc.stable = piece(SX.stable, STB.x, STB.z, false);
      SX.stone01 = sdStone('2001'); pc.s01 = piece(SX.stone01, -0.215, 0.03, false); SX.stone01.rotation.y = 0.25;
      for (const key of ['s64', 's01']) { const pos = pc[key].g.position; pos.y = (key === 's01' ? hPlat : hFlat)(pos.x, pos.z) - 0.002; }
      SX.paper = sdPaper(); SX.wild = sdWild();
      SX.xjar = sdXJar(); SX.case.add(SX.xjar); SX.xjar.position.copy(SX.slot);
      SX.tree = sdTree();
      SX.snow = sdSnow();
      // 人：孩子（长成少年）、教授钟扬、第 1 段那个安静的身影（也是他）、四个当地学生、树下后来的三个人
      SX.boy = sdPerson(HP, { top: 0xeeeae0, legs: 0x3e4656, shoe: 0x3a3028, hair: 0x1a1614, child: true, skin: 0xe6c4a0 });
      SX.book = sdBook(); SX.boy.hand[1].add(SX.book); SX.book.position.set(-0.008, -0.02, 0.012); SX.book.rotation.set(-0.9, 0, 0.4); SX.book.visible = false;
      const zyLook = { top: 0x37465c, legs: 0x8b7b60, shoe: 0x3a3028, hair: 0x1c1816, glasses: true, jacket: true, zip: 0x23272e, skin: 0xe0b994 };
      SX.zy = sdPerson(HP, { ...zyLook, pack: 0x7d7454 }); SX.zy.pack.visible = false;
      SX.mem = sdPerson(HP, zyLook);
      { const pm = sdInk(M(0xffffff, 0.6)); pm.color.set(LESSON_ACCENT); pm.userData.base = pm.color.clone(); pm.emissive = new THREE.Color(LESSON_ACCENT); pm.emissiveIntensity = 0.35; SX.palm = joint(SX.zy.hand[0], 0, -0.03 * HP, 0.008); const dot = new THREE.IcosahedronGeometry(0.0016, 0); for (let k = 0; k < 7; k++) { const a = k * 0.9; const s = mesh(dot, pm, SX.palm, Math.cos(a) * 0.0028 * (k % 3 ? 1 : 0.4), 0.001 * (k % 2), Math.sin(a) * 0.0028 * (k % 3 ? 1 : 0.4)); s.scale.set(1.3, 0.8, 1); s.raycast = THREE.Mesh.prototype.raycast; } SX.palm.visible = false; SX.palm.scale.setScalar(0.001); }          // 手心里的一小把种子
      SX.hold = joint(SX.zy.hand[0], 0, -0.014 * HP, 0);          // 手里拿罐子的位置：手心（罐子怎么摆见 xjarGrip）
      const ST = [{ top: 0x8a3b3b, legs: 0x3a3e48, pack: 0x5a5e44, hair: 0x15110f, skin: 0xc99a74, note: 0x4f6a7a }, { top: 0x3f6a6a, legs: 0x4a4038, pack: 0x7a5a3a, hair: 0x15110f, skin: 0xbf8f6a, braid: true, woman: true, short: false, note: 0x8a5a3a },
        { top: 0xb48a3a, legs: 0x2e3440, pack: 0x4e5a6a, hair: 0x1a1412, skin: 0xc4946e, note: 0x5a6a4a }, { top: 0x5a4a6e, legs: 0x3e3a36, pack: 0x6a6a5a, hair: 0x15110f, skin: 0xcf9f78, pony: true, woman: true, short: false, note: 0x7a4a4a }];
      SX.team = ST.map((o) => sdPerson(HP * (o.woman ? 0.96 : 1), { ...o, jacket: true, zip: 0x2a2a2a }));
      for (const F of SX.team) { F.pack.visible = false; F.note.visible = false; }
      SX.later = [sdPerson(HP, { top: 0xd9cfbf, legs: 0x5a6070, hair: 0x2a2018, shirt: 0xf3efe6 }), sdPerson(HP * 0.62, { top: 0xc98a6a, legs: 0x4a5a6a, hair: 0x2a2018, child: true }), sdPerson(HP * 0.58, { top: 0x8fa6b8, legs: 0x6a5a4a, hair: 0x241c16, child: true, woman: true, pony: true, short: false })];
      // 颜色槽：bal = 钟扬（孩子、教授、那个身影、报纸上的照片）；folk = 学生；chopin = 种子库
      BA.push(...SX.zy.mats, ...SX.boy.mats, ...SX.mem.mats, SX.photo.material); FO.push(...SX.team.flatMap((F) => F.mats)); CH.push(SX.frameM);
      jarsState(2); SX.bankB = SX.bankBTo = 1;
      for (const o of [...PIECES.map((P) => P.g), SX.paper, SX.wild, SX.tree, SX.snow, SX.wash, ...SX.all.map((F) => F.root)]) o.traverse((m) => { m.userData.noFrame = true; });          // 取景只看两个取景框
    };
    const ensurePaper = () => {};
    const sdReset = () => {          // 这一课自己的动画状态回到起点
      Object.assign(SX, { lastRead: null, padT: 0, vz: null, shakeT: -1, bankBTo: 1, vzBeat: null, rowTo: 0, rowK: SX.rowK ?? 0, paperK: 0, paperTo: 0, paperLift: 0, wildK: SX.wildK ?? 0, wildTo: 0, wildFast: false, wjTo: 0,
        wavesOn: false, showScientistsAt: null, palmTo: 0, snowTo: 0, snowK: SX.snowK ?? 0, treeK: SX.treeK ?? 0, treeTo: 0, lapseT: -1, fadeT: -1, growT: -1, glowTeam: 0, glowTeamTo: 0,
        caseTo: SX.caseTo ?? 0, kindTo: 0, xTo: SX.xTo ?? 0, xOut: false, memTo: 0, memK: SX.memK ?? 0 });
      motesClear();
    };
    const sdJarHome = (full) => { SX.case.add(SX.xjar); SX.xjar.position.copy(SX.slot); SX.xjar.rotation.set(0, 0, 0); SX.xjar.scale.setScalar(1); SX.xjar.visible = true; SX.xTo = SX.xK = full ? 1 : 0; SX.xOut = false; };          // 罐子放回种子箱里那一格
    const sxReset = () => {          // 从头读：人都收起来，库回到 2017 年的样子
      for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; F.mv = null; F.walking = false; F.sxYaw = null; poseSet(F, {}); sdOpacity(F, 1); F.size.scale.setScalar(1); F.sc = 1; F.scTo = null; F.lookTo = 0; F.pk = {}; F.stepPh = 0; F.armUp = null; F.armK = 0; F.noteOpen = 0; F.seat = 0; F.seatK = 0; F.onTrail = false; }
      SX.pops.clear(); SX.movers.length = 0; sdReset(); SX.on = CUR; SX.prev = null; SX.fwd = false; SX.rowK = 0; SX.wildK = 0; SX.treeK = 0; SX.snowK = 0; SX.caseK = SX.caseTo = 0; SX.memK = 0;
      SX.paper.visible = false; SX.wild.visible = false; SX.tree.visible = false; SX.book.visible = false; SX.zy.pack.visible = false; SX.palm.visible = false; jarsState(2); SX.bankB = SX.bankBTo = 1; sdJarHome(false);
      MEL.sTo = 0; MEL.aTo = 0; OBJ.plTo = 0;
    };
    const KEEP = { p2: ['bank'], p3: ['campus'], p4: ['plat', 'peaks'], p5: ['bank'] };          // 顺着往下读时，上一段的地先留着，等这一段的地铺开再收
    const sceneTo = (key) => {          // 换段：用不着的布景依次沉回去；人按段退场（顺着往下读时接着演的人留着，走到新位置）
      const pc = SX.pc, prev = SX.on, fwd = !!prev && +key.slice(1) === +prev.slice(1) + 1; SX.on = key; SX.fwd = fwd; SX.prev = prev;
      const keep = new Set((fwd ? KEEP[key] || [] : []).map((k) => pc[k]));
      PIECES.forEach((P, i) => { if (!keep.has(P) && P.to > 0) sink(P, (i % 5) * 0.08); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) F.root.visible = false;
      const stay = new Set(fwd ? (key === 'p3' ? [SX.zy] : key === 'p4' ? [SX.zy] : key === 'p5' ? [SX.zy, ...SX.team] : []) : []);
      { let n = 0; for (const F of SX.all) { if (stay.has(F) || F === SX.mem) continue; if (F.root.visible) sdOut(F, Math.min(0.5, 0.08 * n++)); else sdOut(F); } }
      SX.memTo = 0; SX.vz = null; motesClear();
      if (!fwd || key !== 'p2') { SX.paperTo = 0; }
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const sdFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn().clone()));
    const look = (key, fn, o = {}) => { SP.follow = sdFol(fn); SP.angTo = o.ang ?? 0.3; SP.Ito = 0.55 * (o.I ?? 0.8); };          // 一束淡淡的暖光跟着这一刻的主角
    const sdTop = (F, dy = 0.02) => toTH(F.root, 0, F.H * (F.sc || 1) + dy, 0);
    const sdMid = (F) => toTH(F.root, 0, F.H * 0.55 * (F.sc || 1), 0);
    const sdCenter = (Fs, dy = 0) => { const v = sdV(0, 0, 0); let n = 0; for (const F of Fs) if (F.root.visible) { v.add(sdTop(F, dy)); n++; } return n ? v.multiplyScalar(1 / n) : sdV(0, 0.2, -0.05); };
    const auto2 = (ref, text) => {
      for (const g of GW) if (!g.tap) g.out = true;
      PH.phrase(ref, text, 'auto');
    };          // 读到关键短语：它从它说的那个人、那样东西上升起来
    const sdStart = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; };
    const up = (P) => P.to > 0;
    const BANKC = () => sdV(0, BJ.y0 + BJ.H + 0.04, -0.19);
    const handPos = (F) => { F.root.updateMatrixWorld(true); return toTH(F.hand[0], 0, 0, 0); };
    const caseTop = () => toTH(SX.case, 0, 0.02, 0);
    const xjarPos = () => { SX.xjar.updateMatrixWorld(true); return toTH(SX.xjar, 0, 0.01, 0); };
    // 站位
    const ZY1 = [-0.142, 0.056];          // 第 3 段开头：种子箱旁边
    const TEAM4 = [[-0.15, -0.058], [-0.08, 0.034], [0.09, 0.034], [0.16, -0.075]], TEAM4S = [[-0.37, -0.1], [-0.36, 0.05], [0.4, 0.05], [0.42, -0.1]], ZY4 = [0.0, -0.028];
    const teamPlants = [1, 2, 3, 4];
    // 在同一段上坡路上按弧长排队，两次前进都保持原来的队序。
    const sdTeamWalk = (offset, entering, dur) => {
      const base = SX.roadAt[7] + 5, stride = 17, step = 14;
      SX.team.forEach((F, i) => {
        const end = base + i * stride + offset * step;
        const pts = entering ? [SX.roadPts[end]] : SX.roadPts.slice(end - step, end + 1);
        if (entering && i === 1) pts.unshift([-0.013, 0.052], [-0.013, -0.02]);
        poseSet(F, entering ? {} : { slope: 0.4 });
        F.noteOpen = 0; F.onTrail = !entering;
        sdGo(F, pts, dur, 0, { face: SX.roadPts[end + 1], then: (student) => poseSet(student, {}) });
      });
    };
    const gather = (F, q) => { sdTurn(F, q.x, q.z); F.pointT = q; F.pointI = 0; poseSet(F, { crouch: 1, lean: 0.85, bow: 0.8, hold: 0.5, point: 1 }); setFace(F, 'focus'); };
    const plant4 = (i) => { const [x, z] = PL4[i]; return sdV(x, FLR + 0.014, z); };
    const pluck = () => sdV(PLUCK.x, hPlat(PLUCK.x, PLUCK.z) + 0.014, PLUCK.z);
    const GQ = [new THREE.Quaternion(), new THREE.Quaternion()], GV = new V3();
    const xjarGrip = () => {          // 罐子拿在手里：罐身竖着（不跟着胳膊倒），贴着手心——罐子中心在手心前面差不多一个罐子半径（原来挂在指尖外面一截，胳膊一伸直就像隔空托着）
      SX.hold.updateWorldMatrix(true, false); const q = SX.hold.getWorldQuaternion(GQ[0]).invert().multiply(SX.zy.root.getWorldQuaternion(GQ[1])), k = SX.xjar.scale.x;
      SX.xjar.quaternion.copy(q); GV.set(0, -0.0078 * k, 0).applyQuaternion(q); SX.xjar.position.set(0, 0, 0.0046 * k).add(GV);          // 罐子原点在罐底：往下挪半个罐高，中心落在握点上
    };
    const xjarTo = (where) => { if (where === 'hand') { SX.hold.add(SX.xjar); SX.xjar.scale.setScalar(1.35); xjarGrip(); } else sdJarHome(SX.xTo >= 1); };
    const PX = {
      p1: {
        anchors: { bal: () => sdV(SDP.x, 0.07, SDP.z), chopin: (t) => (/food/.test(t || '') ? sdV(FT.x, 0.1, FT.z) : /forever/.test(t || '') ? sdV(WILD.x, 0.13, WILD.z) : BANKC()) },
        beats: [
          { at: 0, run: () => { sdStart(); sdReset(); mood('day'); rise(SX.pc.bank, 0); jarsState(2); SX.bankB = SX.bankBTo = 1; SX.wild.visible = true; SX.wildK = SX.wildTo = 1; SX.wjTo = 0;
              SX.paper.visible = false; SX.paperK = 0; look('chopin', () => BANKC(), { ang: 0.5, I: 0.5 }); } },          // 2017 年：种子库的地砖从书上铺开，五个架子长起来，罐子都亮着
          { at: 4, run: () => { SX.paper.visible = true; SX.paperK = 0; SX.paperTo = 1; SX.paperLift = 0; look('bal', () => sdV(SDP.x, 0.03, SDP.z), { ang: 0.3, I: 0.9 }); } },          // the scientific world was shaken by the news：一张报纸飘下来，落在长凳上
          { at: 8, run: () => { SX.shakeT = 0; SX.bankBTo = 0.38; } },          // shaken：架子轻轻一颤，灯暗下去
          { at: 9, run: () => auto2('chopin', 'shaken by the news') },
          { at: 13, run: () => { look('bal', () => sdV(SDP.x - 0.016, 0.03, SDP.z + 0.006), { ang: 0.18, I: 1.0 }); } },          // Chinese professor Zhong Yang：报纸上的照片
          { at: 26, run: () => { const F = SX.mem; sdStand(F, PS.x - 0.075, PS.z + 0.03, [WILD.x, WILD.z]); F.root.visible = true; F.root.scale.setScalar(1); SX.memTo = 1; poseSet(F, { hold: 0.4 }); setFace(F, 'neutral'); look('bal', () => sdMid(F), { ang: 0.3, I: 0.8 }); } },          // had spent his whole life：展台边出现一个安静的身影（他）
          { at: 31, run: () => { const F = SX.mem; poseSet(F, { lean: 0.6, bow: 0.8, think: 1 }); setFace(F, 'focus'); look('bal', () => sdV(WILD.x - 0.02, 0.07, WILD.z), { ang: 0.25, I: 0.95 }); } },          // researching plants：他俯身看那株花
          { at: 38, run: () => { const F = SX.mem; poseSet(F, {}); setFace(F, 'neutral'); sdGo(F, [[0.12, -0.1], [0.1, -0.142]], 0.75, 0, { face: [0.06, -0.22], then: (Q) => { poseSet(Q, { reach: 0.8, up: 0.5 }); } });
              SX.bankBTo = 0.85; for (let i = 0; i < BJ.N; i++) if (jarRow(i) >= BJ.base) { SX.jK[i] = 0.25; SX.jT[i] = 1; SX.jD[i] = 0.8 + (jarRow(i) - BJ.base) * 0.14 + Math.abs(jarCol(i) - 24) * 0.012; } SX.jDirty = true;
              [3, 4, 5, 2, 3].forEach((r, n) => { const i = jarUnit(0) + (3 * BJ.per) + r * BJ.cols + ((n * 4) % BJ.cols); moteFly(sdV(0.1, 0.11, -0.13), jarTop(i), 0.7, 0.85 + n * 0.18, null, 0.04); });
              look('chopin', () => BANKC(), { ang: 0.55, I: 0.8 }); } },          // he collected many important seeds：他走到架子前，一层层往上放，他收的那几层重新亮起来
          { at: 40, run: () => auto2('chopin', 'collected many important seeds') },
          { at: 47, run: () => { SX.bankBTo = 1; SX.vz = null; SX.memTo = 0; } },          // These special banks protect all kinds of plant seeds：灯都亮回来，那个身影淡去
          { at: 56, run: () => { SX.vzBeat = 'food'; look('chopin', () => sdV(FT.x, 0.05, FT.z), { ang: 0.3, I: 0.95 }); } },          // including the ones we need for food：桌上的稻、麦、玉米三罐亮起来，别的罐暗下去
          { at: 58, run: () => auto2('chopin', 'the ones we need for food') },
          { at: 63, run: () => { SX.vzBeat = null; look('chopin', () => sdV(PS.x, 0.06, PS.z), { ang: 0.3, I: 0.9 }); } },
          { at: 73, run: () => { SX.wildTo = 0; SX.wildFast = true; SX.wjTo = 1; } },          // disappear：展台上的花枯掉、不见了；它的种子还在旁边那只罐里（罐子亮着）
          { at: 74, run: () => { moteFly(sdV(PS.x + 0.024, PSY + 0.018, PS.z + 0.004), sdV(WILD.x, PSY + 0.016, WILD.z), 0.3, 0.05, () => { SX.wildTo = 1; }, 0.03); } },          // from the world forever：罐里一粒种子落回盆里，花又长回来——不会永远消失
          { at: 74, run: () => auto2('chopin', 'not disappear … forever') },
        ],
        tableau: Array(4).fill(() => {}),
      },
      p2: {
        anchors: { bal: () => (SX.zy.root.visible && !SX.zy.sxPop?.out ? sdTop(SX.zy, 0.03) : sdTop(SX.boy, 0.03)) },
        beats: [
          { at: 0, run: () => { sdStart(); sdReset(); mood('day', 1.2);
              if (SX.prev === 'p1' && SX.fwd && up(SX.pc.bank)) {          // 从第 1 段接着读：时间倒回——罐子的灯从上往下、从右往左一格格暗回去，报纸飞走，架子沉下去，校园铺开
                SX.paper.visible = true; SX.paperK = 1; SX.paperTo = 0; SX.paperLift = 1; SX.wildTo = 0;
                for (let i = 0; i < BJ.N; i++) { SX.jT[i] = 0; SX.jD[i] = (BJ.rows - 1 - jarRow(i)) * 0.06 + (44 - jarCol(i)) * 0.003; } SX.jDirty = true;
                sink(SX.pc.bank, 0.65); rise(SX.pc.campus, 0.8);
              } else { rise(SX.pc.campus, 0); SX.wildTo = 0; }
              rise(SX.pc.s64, 1.5); look('chopin', () => sdV(0, 0.12, -0.12), { ang: 0.6, I: 0.5 }); } },          // 倒回 1964
          { at: 4, run: () => { const F = SX.boy; sdPut(F, SCH.x + 0.006, SCH.z + 0.07, CAMV); F.sc = 0.62; F.size.scale.setScalar(0.62); poseSet(F, {}); setFace(F, 'smile'); look('bal', () => sdMid(F), { ang: 0.22, I: 0.9 }); } },          // was born in 1964：小学教室门口出现一个小孩，旁边 1964 的石碑
          { at: 4, run: () => auto2('bal', 'born in 1964') },
          { at: 6, run: () => { const F = SX.boy; F.scTo = 0.7; SX.book.visible = true; poseSet(F, { crouch: 0.7, hold: 1 }); F.lookTo = 0; setFace(F, 'focus'); } },          // When he was young：他蹲在教室门口捧着一本书
          { at: 18, run: () => { const F = SX.boy; setFace(F, 'surprise'); F.lookTo = 0.4; poseSet(F, { crouch: 0.7, hold: 1, up: 0.5 }); } },          // a curiosity about the things he studied：抬起头、侧过脸，好奇
          { at: 19, run: () => auto2('bal', 'a curiosity') },
          { at: 24, run: () => { const F = SX.boy; SX.book.visible = false; rise(SX.pc.uni, 0.5); poseSet(F, {}); setFace(F, 'smile'); F.lookTo = 0; F.scTo = 0.9; sdGo(F, [[SCH.x + 0.02, -0.03], [-0.2, 0.0], [UNI.gx - 0.02, 0.0]], 1.65, 0.1, { face: CAMV }); look('bal', () => sdMid(F), { ang: 0.3, I: 0.9 }); } },          // He was an excellent student：他沿着石板路一边走一边长大
          { at: 29, run: () => { rise(SX.pc.desk, 0.1); sdGo(SX.boy, [[UNI.gx, -0.03], [UNI.gx, UNI.gz - 0.012]], 0.85, 0.3, { face: CAMV }); look('bal', () => sdV(UNI.gx, 0.07, UNI.gz), { ang: 0.3, I: 0.9 }); } },          // entering university：大学的门和楼升起来，他走进门
          { at: 33, run: () => auto2('bal', 'the early age of 15') },
          { at: 38, run: () => { const F = SX.boy; sdGo(F, [[UNI.gx + 0.035, UNI.gz - 0.022], [DESK.x - 0.05, DESK.z + 0.012]], 0.72, 0, { face: [DESK.x, DESK.z + 0.012] }); F.pointI = 0; F.pointT = sdV(DESK.x - 0.012, FLR + 0.054, DESK.z + 0.004); poseSet(F, { hold: 1, lean: 0.3, point: 1 }); setFace(F, 'focus'); SX.wavesOn = true; look('bal', () => sdV(DESK.x - 0.02, 0.06, DESK.z), { ang: 0.22, I: 0.95 }); } },          // There, he studied radio engineering：他在窗下的桌前摆弄收音机，电波一圈圈出来
          { at: 45, run: () => { const F = SX.boy; SX.wavesOn = false; F.lookTo = -0.3; poseSet(F, { lean: 0.2, up: 0.6, think: 1 }); setFace(F, 'smile'); look('bal', () => sdV(DESK.x + 0.012, 0.08, UNI.bz + 0.025), { ang: 0.2, I: 0.95 }); } },          // and later became interested in plants：抬头看窗台上那盆植物
          { at: 46, run: () => auto2('bal', 'interested in plants') },
          { at: 48, run: () => { rise(SX.pc.fudan, 0); rise(SX.pc.stable, 0.25); const F = SX.boy; poseSet(F, {}); F.lookTo = 0; sdGo(F, [[DESK.x - 0.03, -0.04], [0.15, -0.02], [STB.x - 0.045, STB.z + 0.04]], 1.1, 0.25, { face: CAMV, then: () => { const Z = SX.zy; sdPut(Z, STB.x - 0.045, STB.z + 0.04, CAMV, 0.05); poseSet(Z, {}); setFace(Z, 'neutral'); sdOut(F, 0); } }); look('bal', () => sdV(STB.x, 0.07, STB.z + 0.03), { ang: 0.4, I: 0.85 }); } },          // The research and study of plants … after he became a professor at Fudan University：复旦的楼升起，他走到楼前，长成戴眼镜的教授
          { at: 54, run: () => { const Z = SX.zy; SX.palmTo = 1; poseSet(Z, { bow: 0.6 }); Z.armUp = 1; setFace(Z, 'focus'); look('bal', () => toTH(Z.hand[0], 0, 0, 0), { ang: 0.16, I: 1.0 }); } },          // especially the seeds：手心里托着一小把种子，他低头看；桌上几只种子罐
          { at: 59, run: () => auto2('bal', 'the focus of his life') },
          { at: 63, run: () => { look('bal', () => sdMid(SX.zy), { ang: 0.3, I: 0.9 }); } },
        ],
        tableau: Array(5).fill(() => {}),
      },
      p3: {
        anchors: { bal: () => sdTop(SX.zy, 0.105), chopin: () => caseTop().add(sdV(0, 0.19, 0)) },
        beats: [
          { at: 0, run: () => { sdStart(); sdReset(); mood('day', 1.5); const fromCampus = SX.prev === 'p2' && SX.fwd; if (fromCampus) sink(SX.pc.campus, 0.35); rise(SX.pc.plat, fromCampus ? 0.45 : 0); rise(SX.pc.peaks, fromCampus ? 0.8 : 0.3); sdJarHome(false); SX.caseTo = 0; SX.palmTo = 0;          // 校园的房子先沉下去，高原再升起来
              const Z = SX.zy; Z.armUp = 0; poseSet(Z, {}); setFace(Z, 'neutral');
              if (Z.root.visible && !Z.sxPop?.out) sdGo(Z, [[0.1, 0.0], [0.0, 0.102], [ZY1[0], 0.102], ZY1], 2.2, 0.1, { face: [CASE.x, CASE.z] });          // 从复旦楼前走过来，校园在他脚下沉下去，高原升起来
              else sdPut(Z, ...ZY1, [CASE.x, CASE.z]);
              look('chopin', () => caseTop(), { ang: 0.4, I: 0.7 }); } },
          { at: 2, run: () => { SX.caseTo = 1; SX.kindTo = 1; } },          // It is important for seed banks to include many different kinds of seeds：种子箱打开，一格格各种颜色的种子
          { at: 9, run: () => auto2('chopin', 'many different kinds of seeds') },
          { at: 13, run: () => { SX.kindTo = 0; } },
          { at: 16, run: () => { const Z = SX.zy; SX.rowTo = 1; xjarTo('hand'); Z.armUp = 1; poseSet(Z, { bow: 0.3 }); setFace(Z, 'surprise'); look('chopin', () => xjarPos(), { ang: 0.2, I: 1.0 }); } },          // discovered that there was not enough research on the seeds from Xizang：西藏那一格是空的，他拿起那只空罐
          { at: 21, run: () => auto2('chopin', 'not enough research') },
          { at: 26, run: () => { const Z = SX.zy; poseSet(Z, { up: 0.6 }); Z.lookTo = 0.25; setFace(Z, 'focus'); } },          // from Xizang：他抬头望向远处的雪山
          { at: 28, run: () => { const Z = SX.zy; Z.lookTo = 0; poseSet(Z, {}); Z.armUp = 0.4; Z.pack.visible = true; Z.packK = 0; SX.caseTo = 0; Z.onTrail = true; sdGo(Z, [[RD[1][0] + 0.005, RD[1][1]]], 0.6, 0.3, { face: [RD[2][0], RD[2][1]] }); look('bal', () => sdMid(Z), { ang: 0.24, I: 1.0 }); } },          // he went there to collect seeds himself：他背上包，拿着空罐走到路口
          { at: 34, run: () => auto2('bal', 'himself') },
          { at: 36, run: () => { rise(SX.pc.s01, 0); look('bal', () => sdV(-0.215, 0.06, 0.03), { ang: 0.25, I: 0.9 }); } },          // In 2001：路口的 2001 石碑立起来
          { at: 38, run: () => { const Z = SX.zy; poseSet(Z, { slope: 0.6 }); sdGo(Z, [...roadPts(1, 9), [ROCK.x, ROCK.z + 0.032]], Math.max(1, startOf(59) - startOf(38) - 0.15), 0.05, { face: CAMV }); look('bal', () => sdMid(Z), { ang: 0.35, I: 0.9 }); } },          // he began his travels across Xizang：沿着折上去的山路往高处走
          { at: 43, run: () => { const Z = SX.zy; SX.snowTo = 1; mood('dusk', 1.0); poseSet(Z, { slope: 1, brace: 1 }); setFace(Z, 'focus'); } },          // It was very difficult：风雪起来，天色压下来，他弓着身子顶着风
          { at: 50, run: () => { SX.snowTo = 1.4; sdSnd('wind'); } },          // brave the cold weather and great heights
          { at: 51, run: () => auto2('bal', 'brave the cold weather and great heights') },
          { at: 59, run: () => { const Z = SX.zy; Z.mv = null; Z.walking = false; Z.onTrail = false; walkLegs(Z, 0, 0); sdStand(Z, Z.root.position.x, Z.root.position.z, null); sdTurn(Z, ...CAMV); sdGo(Z, [[ROCK.x, ROCK.z + 0.009]], 0.35, 0, { face: CAMV, back: true }); Z.seat = 1; poseSet(Z, { pant: 1 }); setFace(Z, 'sad'); look('bal', () => sdMid(Z), { ang: 0.22, I: 1.0 }); } },          // He sometimes fell sick：他坐倒在路边的石头上喘气
          { at: 61, run: () => { SX.snowTo = 0.8; } },          // but：风雪稍歇，到 continued 时再起身
          { at: 64, run: () => { const Z = SX.zy; Z.seat = 0; poseSet(Z, {}); setFace(Z, 'focus'); sdGo(Z, [[PLUCK.x, PLUCK.z - 0.024]], 0.3, 0.1, { face: [PLUCK.x, PLUCK.z], then: (F) => gather(F, pluck()) }); } },          // he always continued with his work：站起来，蹲到一丛小草前采种子
          { at: 65, run: () => {
              for (let n = 0; n < 6; n++) {
                const flight = moteFly(pluck(), xjarPos(), 0.22, n * 0.045,
                  () => { SX.xK = SX.xTo = (n + 1) / 6; }, 0.018);
                flight.target = xjarPos;
              }
              sdSnd('chime'); mood('day', 1.0);
            } },
          { at: 65, run: () => { auto2('bal', 'always continued'); look('chopin', () => xjarPos(), { ang: 0.25, I: 0.95 }); } },
        ],
        tableau: Array(5).fill(() => {}),
      },
      p4: {
        anchors: { bal: () => sdTop(SX.zy, 0.105), folk: () => sdCenter(SX.team, 0.10), chopin: () => BANKC() },
        beats: [
          { at: 0, run: () => { sdStart(); sdReset(); mood('day', 1.5); rise(SX.pc.mead, 0); rise(SX.pc.peaks, 0); if (up(SX.pc.plat)) sink(SX.pc.plat, 0.6); SX.rowTo = 0;          // 草甸先铺开，坡再沉下去
              const Z = SX.zy; Z.pack.visible = true; Z.packK = 1; Z.seat = 0; setFace(Z, 'focus'); Z.lookTo = 0; Z.armUp = 0; if (SX.xjar.parent === SX.hold) SX.xOut = true;
              if (Z.root.visible && !Z.sxPop?.out) { poseSet(Z, {}); sdGo(Z, [ZY4], 1.6, 0.2, { face: CAMV, then: (F) => poseSet(F, { think: 1 }) }); } else { sdPut(Z, ...ZY4, CAMV); poseSet(Z, { think: 1 }); }
              look('bal', () => sdMid(Z), { ang: 0.3, I: 0.85 }); } },          // Zhong Yang knew：他站在开花的草甸上想
          { at: 6, run: () => { const Z = SX.zy; poseSet(Z, { wave: 1 }); setFace(Z, 'smile'); SX.team.forEach((F, i) => { sdPut(F, ...TEAM4S[i], [ZY4[0], ZY4[1]], 0.1 + i * 0.12); poseSet(F, {}); setFace(F, 'neutral'); }); look('folk', () => sdCenter([Z, ...SX.team]), { ang: 0.6, I: 0.75 }); } },          // it was better to include more people：他招手，草甸边上来了几个当地的年轻人
          { at: 8, run: () => auto2('folk', 'include more people') },
          { at: 19, run: () => { const Z = SX.zy; poseSet(Z, {}); SX.team.forEach((F, i) => { sdGo(F, [TEAM4[i]], 1.3, i * 0.1, { face: [ZY4[0], ZY4[1]] }); }); } },          // to find：学生们走到他身边
          { at: 21, run: () => { const Z = SX.zy; gather(Z, plant4(0)); look('bal', () => sdMid(Z), { ang: 0.3, I: 0.95 }); } },          // and train：他蹲下示范怎么采种子
          { at: 22, run: () => auto2('folk', 'find and train local students') },
          { at: 24, run: () => { SX.team.forEach((F, i) => gather(F, plant4(teamPlants[i]))); look('folk', () => sdCenter(SX.team), { ang: 0.5, I: 0.85 }); } },          // in field research：学生们跟着蹲到小草前
          { at: 28, run: () => { SX.showScientistsAt = startOf(29) + 0.26; } },          // to become scientists：站起来，背上包、拿着记录本，成了科学家
          { at: 30, run: () => { const Z = SX.zy; gather(Z, plant4(0)); SX.team.forEach((F, i) => gather(F, plant4(teamPlants[i]))); look('folk', () => sdCenter([Z, ...SX.team]), { ang: 0.6, I: 0.85 }); } },          // Together, he and his team：五个人一起蹲下采
          { at: 31, run: () => auto2('folk', 'Together') },
          { at: 35, run: () => { const who = [SX.zy, ...SX.team]; for (let k = 0; k < 30; k++) { const F = who[k % 5], r = BJ.base + Math.floor((k / 30) * (BJ.rows - BJ.base)), u = k % BU.length, i = u * BJ.per + r * BJ.cols + ((k * 7) % BJ.cols); moteFly(handPos(F), jarTop(i), 1.15, 0.15 + k * 0.06, null, 0.13); }          // collected more than 40 million seeds from over 1,000 types of plants：
              sink(SX.pc.mead, 0); sink(SX.pc.peaks, 0.1); rise(SX.pc.bank, 0.05); jarsState(1); SX.bankB = SX.bankBTo = 1; SX.wild.visible = true; SX.wildK = SX.wildTo = 1; SX.wjTo = 0;          //   种子一股股飞起来，草甸收起，种子库在他们周围长回来，架子一层层亮满
              for (let i = 0; i < BJ.N; i++) if (jarRow(i) >= BJ.base) { SX.jT[i] = 1; SX.jD[i] = 1.2 + (jarRow(i) - BJ.base) * 0.42 + Math.abs(jarCol(i) - 22) * 0.006; } SX.jDirty = true;
              [SX.zy, ...SX.team].forEach((F, i) => { poseSet(F, { up: 0.6 }); setFace(F, 'smile'); F.lookTo = 0; sdTurn(F, F.root.position.x * 0.6, -0.2); void i; }); look('chopin', () => BANKC(), { ang: 0.65, I: 0.9 }); } },
          { at: 38, run: () => { sdSnd('chime'); auto2('chopin', 'more than 40 million seeds'); } },
          { at: 44, run: () => auto2('chopin', 'over 1,000 types of plants') },
          { at: 47, run: () => { [SX.zy, ...SX.team].forEach((F) => { poseSet(F, F === SX.zy ? {} : { hold: 1 }); setFace(F, 'smile'); sdTurn(F, ...CAMV); }); SX.team.forEach((F) => { F.noteOpen = 1; }); look('folk', () => sdCenter(SX.team), { ang: 0.55, I: 0.85 }); } },          // Their hard work provided the world with lots of new information：学生们转过来，翻开记录本
        ],
        tableau: Array(4).fill(() => {}),
      },
      p5: {
        anchors: { folk: (t) => (/road/.test(t || '') ? sdV(0.0, 0.33, -0.16) : sdCenter(SX.team, 0.15)), chopin: (t) => (/hundreds/.test(t || '') ? sdV(TREE.x, 0.33, TREE.z) : /seeds we/.test(t || '') ? caseTop().add(sdV(0, 0.04, 0)) : BANKC()) },
        beats: [
          { at: 0, run: () => { sdStart(); sdReset(); mood('day', 1.5); if (!up(SX.pc.bank)) rise(SX.pc.bank, 0); jarsState(2); SX.bankB = SX.bankBTo = 1; SX.wild.visible = true; SX.wildK = SX.wildTo = 1; sdJarHome(true); SX.caseTo = SX.caseK = 0;          // 种子库里，架子都亮着
              const Z = SX.zy; if (!Z.root.visible || Z.sxPop?.out) sdPut(Z, ...ZY4, CAMV); Z.pack.visible = true; Z.packK = 1; poseSet(Z, {}); setFace(Z, 'neutral'); sdOpacity(Z, 1);
              SX.team.forEach((F, i) => { if (!F.root.visible || F.sxPop?.out) sdPut(F, ...TEAM4[i], CAMV, 0.1 * i); poseSet(F, { hold: 0.6 }); F.pack.visible = true; F.packK = 1; F.note.visible = true; F.noteOpen = 0; setFace(F, 'neutral'); });
              look('bal', () => sdMid(Z), { ang: 0.3, I: 0.85 }); } },
          { at: 2, run: () => { const Z = SX.zy; sdTurn(Z, 0.0, -0.25); SX.fadeT = 0; } },          // left behind：他回头望了一眼架子，慢慢淡去
          { at: 4, run: () => { SX.glowTeamTo = 1; look('folk', () => sdCenter(SX.team), { ang: 0.55, I: 0.85 }); } },          // more than just：学生们还在（暖光照着他们）
          { at: 8, run: () => { look('chopin', () => BANKC(), { ang: 0.6, I: 0.85 }); SX.vzBeat = 'lit'; } },          // a huge collection of seeds：满架的罐子
          { at: 9, run: () => auto2('chopin', 'a huge collection of seeds') },
          { at: 12, run: () => { SX.vzBeat = null; sink(SX.pc.bank, 0); rise(SX.pc.plat, 0.6); rise(SX.pc.peaks, 0.9);          // His love for his job and research：库沉下去，第 3 段他走过的那条山路又升起来
              sdTeamWalk(0, true, 1.5);
              look('folk', () => sdCenter(SX.team), { ang: 0.55, I: 0.9 }); } },
          { at: 19, run: () => sdTeamWalk(1, false, 1.25) },
          { at: 20, run: () => auto2('folk', 'lives on in his students') },
          { at: 30, run: () => sdTeamWalk(2, false, 1.6) },
          { at: 34, run: () => auto2('folk', 'the road of scientific exploration') },
          { at: 38, run: () => { SX.caseTo = 1; SX.kindTo = 1; moteFly(caseTop(), sdV(TREE.x, hPlat(TREE.x, TREE.z) + 0.003, TREE.z), 0.8, 0.45, () => { SX.tree.visible = true; }, 0.1); look('chopin', () => caseTop(), { ang: 0.35, I: 0.9 }); } },          // the seeds we have collected：路口那只种子箱亮起来，一粒种子跳出来，落在路边
          { at: 44, run: () => { SX.growT = 0; SX.lapseT = 0; SX.kindTo = 0; look('chopin', () => sdV(TREE.x, 0.12, TREE.z), { ang: 0.45, I: 0.9 }); } },          // may grow hundreds of years from now：几轮昼夜里，它长成一棵大树
          { at: 46, run: () => auto2('chopin', 'hundreds of years from now') },
          { at: 47, run: () => { SX.later.forEach((F, i) => { sdPut(F, ...[[TREE.x - 0.05, TREE.z + 0.045], [TREE.x + 0.05, TREE.z + 0.05], [TREE.x + 0.002, TREE.z + 0.075]][i], CAMV, 0.05 * i); poseSet(F, i === 1 ? { point: 1, up: 0.5 } : { up: 0.55 }); F.pointT = sdV(TREE.x, 0.22, TREE.z); setFace(F, 'smile'); }); look('chopin', () => sdV(TREE.x, 0.12, TREE.z), { ang: 0.6, I: 0.8 }); } },          // 树下站着后来的人
        ],
        tableau: Array(3).fill(() => {}),
      },
    };
    const soleMatrix = new THREE.Matrix4(), solePoint = new V3();
    const sdFeet = (F) => {
      // 鞋是椭球。用变换矩阵求椭球最低点，再按该点在坡面的位置贴地。
      let lift = -Infinity;
      for (const shoe of F.shoes) {
        shoe.updateWorldMatrix(true, false);
        soleMatrix.multiplyMatrices(SX.thInverse, shoe.matrixWorld);
        const m = soleMatrix.elements, len = Math.hypot(m[1], m[5], m[9]);
        const r = shoe.geometry.parameters.radius / len;
        solePoint.set(-r * m[1], -r * m[5], -r * m[9]).applyMatrix4(soleMatrix);
        lift = Math.max(lift, sdH(solePoint.x, solePoint.z) - solePoint.y);
      }
      // 在路面上行走：路带高出土面，坐在石头上时由座面承重。
      if (F.onTrail && SX.pc.plat.g.visible) lift += 0.0035 * SX.pc.plat.g.scale.y;
      F.root.position.y += lift * (1 - (F.seatK || 0));
    };
    const sdTickPerson = (F, t, dt, dtR) => {
      if (F.sxYaw != null) { const dd = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += dd * Math.min(1, dt * 4); if (Math.abs(dd) < 0.002) F.sxYaw = null; }
      if (F.scTo != null) { F.sc = damp(F.sc, F.scTo, 1.1, dt); F.size.scale.setScalar(F.sc); }
      if (!F.walking) F.baseY = sdH(F.root.position.x, F.root.position.z);          // 站着的人贴着脚下的地（地在升降时跟着）
      poseTick(F, t, dt, 5); if (!F.walking) F.root.position.y = F.baseY + (F.root.position.y - F.baseY) * F.sc;
      { const k = (F.seatK = damp(F.seatK ?? 0, F.seat ?? 0, 4, dt)); if (k > 0.002) {          // 坐在石头上：大腿放平、小腿垂下，屁股落在石头顶上
          for (const i of [0, 1]) { F.thigh[i].rotation.x += (-1.45 - F.thigh[i].rotation.x) * k; F.shin[i].rotation.x += (1.4 + (i ? 0.1 : 0) - F.shin[i].rotation.x) * k; }
          const seatY = ROCKTOP() * (SX.pc.plat.g.scale.y) - 0.45 * F.H; F.root.position.y += (seatY - F.root.position.y) * k; } }
      if (F.pack && F.packK != null && F.pack.visible) { F.packK = Math.min(1, F.packK + dtR / 0.5); F.pack.scale.setScalar(Math.max(0.001, back(F.packK))); }
      if (F.note) { const k = (F.noteK = damp(F.noteK ?? 0, F.noteOpen ?? 0, 3, dt)); F.note.rotation.x = 0.5 + 0.8 * k; F.notePg.position.y = 0.003 * F.H + 0.004 * F.H * k; }
      if (F === SX.zy && F.armUp != null) { const k = (F.armK = damp(F.armK ?? 0, F.armUp, 4, dt)); if (k > 0.01) { const P0 = F.sh[0].quaternion.clone(); reach(F, 0, sdV(-0.2 * F.H, 0.36 * F.H, 0.27 * F.H), sdV(-1, -1, 0)); F.sh[0].quaternion.copy(P0.slerp(F.sh[0].quaternion, k)); } }
    };
    const sxUpdate = (t, dt, dtR) => {
      // 通用停点在词尾后 0.9 秒；collected 要在 grow 的昼夜变化前停住。
      // 从点中的词取停点，让显示和收起词卡两种读法一致。
      if (CUR === 'p5' && S.mode === 'freeze' && OV.tap?.length === 1 && OV.tap[0] === 42 &&
          Math.abs(S.readPos - endOf(42)) > 0.01) {
        seekTo(endOf(42), 'stop');
        const quiet = QUIET;
        try { QUIET = true; tapPiece(42); } finally { QUIET = quiet; }
        return;
      }
      // 拆句镜头给左侧控制卡留出空间。每次打开只取一次景，拖动拆句时保持稳定。
      if (EXP.on && SX.expToken !== EXP.tok) {
        SX.expToken = EXP.tok;
        // 第一段在侧视时容易读成 worldwas，分开主语和谓语。
        if (CUR === 'p1' && EXP.si === 0) expBy('w').T.x -= 0.07;
        const f = frames.exp, occupied = Math.min(0.3, (TB.el?.getBoundingClientRect().right || 0) / innerWidth);
        f.position.x -= f.scale.x * occupied * 0.68;
        f.scale.x *= 1 + occupied * 0.6;
        setFrame('exp', CAMDIR);
      }
      // 跟随朗读的时间差，低帧率或倍速时，过程也在同一个词结束。
      if (S.mode === 'play' || S.mode === 'freeze') {
        const pos = S.mode === 'play' ? tNow() : S.readPos;
        dt = Math.max(0, pos - (SX.lastRead ?? pos)); SX.lastRead = pos;
        if (SX.showScientistsAt != null && pos >= SX.showScientistsAt) {
          SX.showScientistsAt = null;
          SX.team.forEach((F) => { poseSet(F, { hold: 0.6 }); F.pack.visible = true; F.packK = 0; F.note.visible = true; setFace(F, 'smile'); sdTurn(F, ...CAMV); }); const Z = SX.zy; poseSet(Z, {}); setFace(Z, 'smile'); sdTurn(Z, ...CAMV);
        }
      }
      SX.padT += dt;
      const peaks = SX.pc.peaks.g;
      if (peaks.visible) peaks.position.y = -0.04 * (1 - clamp01(peaks.scale.y));
      // 地下面那层淡色：有地的时候在
      { let k = 0; for (const q of SX.grounds) k = Math.max(k, q.P.t); SX.wash.material.opacity = 0.55 * clamp01(k * 1.5); SX.wash.visible = k > 0.002; }
      // 人长出来、退场
      for (const F of SX.pops) { const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; } p.t += dtR / (p.out ? 0.4 : 0.5); const k = clamp01(p.t);
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, 1 - ease(k))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k))); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } } }
      // 走
      for (let i = SX.movers.length - 1; i >= 0; i--) { const F = SX.movers[i], w = F.mv; if (!w) { SX.movers.splice(i, 1); F.walking = false; continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), u = k < 1 ? k * (0.85 + 0.15 * k) : 1, d = u * w.L; let j = 1; while (j < w.cum.length - 1 && w.cum[j] < d) j++;
        const a = w.P[j - 1], b = w.P[j], f = clamp01((d - w.cum[j - 1]) / Math.max(1e-6, w.cum[j] - w.cum[j - 1])), x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f;
        F.walking = k < 1 && !w.back; F.root.position.x = x; F.root.position.z = z; F.baseY = sdH(x, z);
        if (F.walking) { const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 1e-8) { F.root.rotation.y = Math.atan2(dx, dz); F.sxYaw = null; } walkLegs(F, t * (F.pk.slope ? 6 : 8), 0.8); F.root.position.y = F.baseY + (F.root.position.y - F.baseY) * F.sc; }
        if (k >= 1) { F.mv = null; F.walking = false; SX.movers.splice(i, 1); if (!w.back) walkLegs(F, 0, 0); if (w.face) sdTurn(F, w.face[0], w.face[1]); if (w.then) w.then(F); } }
      TH.updateWorldMatrix(true, false); (SX.thInverse ??= new THREE.Matrix4()).copy(TH.matrixWorld).invert();
      for (const F of SX.all) if (F.root.visible) { sdTickPerson(F, t, dt, dtR); sdFeet(F); }
      // 第 1 段那个安静的身影：淡淡地出现、淡去（跟着朗读走）
      { const k = (SX.memK = damp(SX.memK ?? 0, SX.memTo ?? 0, 2.2, dt)); const F = SX.mem; if (k > 0.01) { F.root.visible = true; F.root.scale.setScalar(1); sdOpacity(F, 0.55 * k); } else if (F.root.visible && !SX.memTo) { F.root.visible = false; } }
      // 报纸：飘下来落在长凳上（倒回时飞起来走）
      { const tgt = SX.paperTo; SX.paperK = tgt > SX.paperK ? Math.min(tgt, SX.paperK + dt / 1.2) : Math.max(tgt, SX.paperK - dt / 0.8); const P0 = SX.paper; if (P0.visible) { const k = SX.paperK, e = ease(k), fall = 1 - e;
          P0.position.set(SDP.x + 0.05 * Math.sin(fall * 5) * fall + (SX.paperLift ? 0.2 * fall : 0), SDP.y * Math.max(0.2, SX.pc.bank.g.scale.y) + 0.26 * fall, SDP.z - 0.03 * fall); P0.rotation.set(0.6 * Math.sin(fall * 6) * fall, SDP.ry + fall * 1.2, 0.4 * Math.sin(fall * 4.3) * fall); if (k <= 0.001 && tgt === 0) P0.visible = false; } }
      // 展台上的花：枯掉、长回来（跟着展台升降）；它那只种子罐亮着
      { SX.wildK = SX.wildTo > SX.wildK ? Math.min(1, SX.wildK + dt / (SX.wildFast ? 0.42 : 0.9)) : Math.max(0, SX.wildK - dt / (SX.wildFast ? 0.3 : 1.2)); const bs = SX.pc.bank.g.visible ? SX.pc.bank.g.scale.y : 0, k = SX.wildK * Math.min(1, bs);
        SX.wild.visible = k > 0.002; SX.wild.position.set(WILD.x, (PSY + 0.012) * Math.min(1.2, bs), WILD.z); SX.wild.scale.set(Math.max(0.001, k), Math.max(0.001, SX.wildTo ? back(SX.wildK) * Math.min(1, bs) : k), Math.max(0.001, k));
        SX.wjK = damp(SX.wjK ?? 0, SX.wjTo, 3, dt); SX.wjM.emissiveIntensity = 0.8 * SX.wjK; }
      // 种子箱：打开、各种种子亮一下；空着的那一格亮强调色；西藏那只罐子装满、亮起来
      { const k = (SX.caseK = damp(SX.caseK ?? 0, SX.caseTo, 3, dt)); SX.lid.rotation.x = -1.9 * ease(clamp01(k)); SX.kindK = damp(SX.kindK ?? 0, SX.kindTo, 3, dt); SX.kindM.emissiveIntensity = 0.55 * SX.kindK;
        SX.rowK = damp(SX.rowK, SX.rowTo, 3, dt); SX.slotM.emissiveIntensity = 0.9 * SX.rowK * (SX.xjar.parent === SX.case ? 0 : 1) * (1 - (SX.xK ?? 0));
        SX.xK = damp(SX.xK ?? 0, SX.xTo, 2.5, dt); SX.xfill.scale.y = Math.max(0.02, SX.xK); SX.xfill.visible = SX.xK > 0.03; SX.xfM.emissiveIntensity = 0.7 * SX.xK;
        if (SX.xjar.parent === SX.hold) xjarGrip();
        if (SX.xOut && SX.xjar.parent === SX.hold) { const s = Math.max(0.001, SX.xjar.scale.x - dtR * 2.6); SX.xjar.scale.setScalar(s); if (s <= 0.002) sdJarHome(true); } }
      // 收音机的电波
      SX.waves.forEach((w, i) => { const u = ((t * 0.9 + i / 3) % 1); w.scale.setScalar(0.006 + 0.022 * u); w.material.opacity = SX.wavesOn && SX.pc.desk.g.visible ? 0.6 * (1 - u) : 0; });
      // 手心的种子
      { const k = (SX.palmK = damp(SX.palmK ?? 0, SX.palmTo, 3, dt)); SX.palm.visible = k > 0.01; SX.palm.scale.setScalar(Math.max(0.001, k)); }
      // 架子上的罐子
      if (SX.pc.bank.g.visible) sdJars(dt, SX.vz || SX.vzBeat || null);
      sdMotes(dt);
      // 雪、风
      SX.snowK = damp(SX.snowK, CUR === 'p3' ? SX.snowTo : 0, 1.2, dt); { const on = SX.snowK > 0.02; SX.snow.visible = on; if (on && dt > 0) { const vx = 0.12 + 0.18 * SX.snowK, M4 = M1, Q0 = Q1, sc = S1v; SX.snowP.forEach((p, i) => { p.x -= vx * dt * (0.7 + (i % 5) * 0.12); p.y -= dt * (0.05 + (i % 3) * 0.02); if (p.x < -0.3) p.x += 0.7; if (p.y < 0.04) p.y += 0.3; sc.setScalar(i / SNOWN < SX.snowK * 0.75 ? 1 : 0.001); M4.compose(p, Q0, sc); SX.snow.setMatrixAt(i, M4); }); SX.snow.instanceMatrix.needsUpdate = true; } }
      // 第 5 段：他慢慢淡去（跟着朗读走）
      if (SX.fadeT >= 0) { SX.fadeT += dt; const k = clamp01(SX.fadeT / 1.8); sdOpacity(SX.zy, 1 - ease(k)); if (k >= 1) { SX.zy.root.visible = false; SX.fadeT = -1; } }
      SX.glowTeam = damp(SX.glowTeam, SX.glowTeamTo, 2, dt); for (const F of SX.team) for (const m of F.mats) if (m !== F.faceM) { m.emissive?.setRGB(0.55, 0.38, 0.12); m.emissiveIntensity = 0.28 * SX.glowTeam; }
      // 树：长出来（几轮昼夜里），跟着山坡升降
      if (SX.growT >= 0) { SX.growT += dt; } const gk = SX.growT >= 0 ? clamp01(SX.growT / 1.35) : 0; SX.treeOut = damp(SX.treeOut ?? 1, CUR === 'p5' ? 1 : 0, 3, dtR); if (SX.tree.visible) { const s = Math.max(0.001, (0.04 + 0.96 * ease(gk)) * SX.treeOut); SX.tree.scale.setScalar(s); SX.tree.position.set(TREE.x, sdH(TREE.x, TREE.z) - 0.002, TREE.z); if (CUR !== 'p5' && SX.treeOut < 0.01) SX.tree.visible = false; }
      if (SX.lapseT >= 0) { const w0 = SX.lapseT; SX.lapseT += dt; for (let k = 0; k < 3; k++) { const tn = k * 0.6, td = tn + 0.3; if (w0 < tn + 0.01 && SX.lapseT >= tn + 0.01) mood('night', 7); if (w0 < td && SX.lapseT >= td) mood('day', 7); } if (SX.lapseT > 2.0) SX.lapseT = -1; }
    };
    const LESSON_VIZ = (name) => { SX.vz = name || null; SX.jDirty = true; };
    const LESSON_ENTS = () => {
      if (SX.entities) return SX.entities;
      const entities = {          // 画面里能点、能亮的东西
        photo: [SX.photo, SX.mem.root], paper: [SX.paper], bank: [SX.frame], crops: SX.crops, wild: [SX.wild], zyMem: [SX.mem.root],
        boy: [SX.boy.root], book: [SX.book], s64: [SX.stone64], uni: SX.uniParts, radio: SX.radioParts, pot: [SX.pot], fudan: [SX.fudan], zy: [SX.zy.root], palm: [SX.palm, ...SX.tableJars],
        kinds: [SX.kinds], case: SX.caseParts, row: [SX.xjar], snow: [SX.snow], xizang: SX.peakList, s01: [SX.stone01], road: SX.road.children,
        team: SX.team.map((F) => F.root), zyTeam: [SX.zy.root, ...SX.team.map((F) => F.root)], notes: SX.team.map((F) => F.note),
        tree: [SX.tree], later: SX.later.map((F) => F.root),
      };
      // 同一实物也可解释动作与关系；从名字标签点回时只取正文里叫这个名字的词。
      for (const key of ['photo', 'bank', 'crops', 'zy', 'row', 'team']) entities[key + 'Context'] = entities[key];
      SX.entities = entities;
      return entities;
    };
