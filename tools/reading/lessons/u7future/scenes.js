    // ── Ready for Tomorrow?（八上 Unit 7 Section B）：一档电视访谈。台子左前方是演播室（现在）：一块圆台、两把椅子、一张小桌、一盏柔光灯，
    //   陆博士（左）和主持人（右）坐着，谁说话谁在动。陆博士说的“将来”在台子右后方从书页上长出来：一块更亮、更冷的地，
    //   他说到哪样，那样就从无到有长出来（will）；说完下一件，前一件退下、新的铺满再收。演播室一直在。
    //   第 2 段：in 50 years 将来那块地亮起来 → 满街机器人在干活（扫街、送货、擦楼、飞着送包裹）→ 工厂里机器臂一排排多起来（growing fast）
    //     → 家里：她坐在沙发上看书，扫地机器人在转（make our life easier）；两个服务机器人洗碗、叠衣服 → 灾难先来（废墟、起火），救援机器人再来，搬开挡门的板，人走出来
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.46;          // 镜头离得近：飘出的短语字号小一点
    const SX = { pops: new Set(), walks: [] };
    // ── 尺寸：台面坐标 x 右、z 朝镜头、y 上
    const UF = { DIR: [0, 0.42, 0.908], H: 0.215 };
    const ufSS = (t) => t * t * (3 - 2 * t), ufC = (t) => Math.min(1, Math.max(0, t)), ufLerp = (a, b, k) => a + (b - a) * k;
    const ufRk = (T, a, b) => ufSS(ufC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const ufWin = (T, a, b, c, d) => ufRk(T, a, b) * (1 - ufRk(T, c, d));          // a…b 进、c…d 出
    const ufV = (x, y, z) => new V3(x, y, z);
    const ufSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const ufFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const ufStep = (keys, T, d = 0) => { let v = d; for (const [t, x] of keys) if (T >= t) v = x; return v; };
    const ufTrack = (keys, T) => {          // 关键帧 [时间, x, z]，两帧之间匀速走
      if (T <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], mv: false, yaw: null };
      for (let i = 0; i < keys.length - 1; i++) { const [t0, x0, z0] = keys[i], [t1, x1, z1] = keys[i + 1]; if (T < t1) { const k = (T - t0) / (t1 - t0), mv = x0 !== x1 || z0 !== z1; return { x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, mv, yaw: mv ? Math.atan2(x1 - x0, z1 - z0) : null }; } }
      const L = keys[keys.length - 1]; return { x: L[1], z: L[2], mv: false, yaw: null };
    };
    const ufWrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    // ── 布局：演播室在左前方，将来在右后方
    const STU = { x: -0.235, z: 0.045, r: 0.155, h: 0.014 };
    const LUC = { x: -0.32, z: 0.04, yaw: 0.5 }, HOSTC = { x: -0.148, z: 0.028, yaw: -0.5 };          // 两人都朝镜头敞开一点，脸看得清          // 陆博士坐左边、朝右（将来那一侧就在他看得见的前方）；主持人坐右边、朝他
    const FUT = { x: 0.195, z: -0.1, rx: 0.29, rz: 0.215, h: 0.008 };
    // ── 材质
    const ufMats = () => {
      const T = (SX.mat = {});
      T.riser = envM(0x5f5c5a, 0.8); T.riserTop = envM(0x8b8681, 0.85); T.riserEdge = ufFg(M(0x2e3036, 0.5));
      T.chair = ufFg(M(0x3c4a60, 0.75)); T.chairBase = ufFg(M(0x24262b, 0.4)); T.table = ufFg(M(0xf1efe9, 0.5)); T.cup = ufFg(M(0xf6f4ef, 0.4)); T.tea = ufFg(M(0x9a6a3a, 0.4));
      T.lampBody = ufFg(M(0x2a2c31, 0.5)); T.lampFace = M(0xfff4e2, 0.6, { emissive: 0xffe8c4, emissiveIntensity: 0.55 }); ufFg(T.lampFace);
      T.sign = ufFg(M(0x2b2e35, 0.5));
      T.fut = envM(0xdfe8ee, 0.9, { emissive: 0xd8e9f6, emissiveIntensity: 0.0 });
      T.road = envM(0xffffff, 0.9, { map: canvasTex(512, 96, (x, w, h) => { x.fillStyle = '#b7bec4'; x.fillRect(0, 0, w, h); x.fillStyle = '#e9eef1'; for (let i = 0; i < w; i += 46) x.fillRect(i, h / 2 - 2, 26, 4); x.fillStyle = '#d6dbdf'; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); }) });
      T.bldg = envM(0xeef2f4, 0.8); T.bldg2 = envM(0xe2e7eb, 0.8); T.glass = envM(0xa9c2d2, 0.3, { emissive: 0xc7e2f2, emissiveIntensity: 0.45 }); T.leaf = envM(0xb3c8bb, 0.9); T.trunk = envM(0x9a8f84, 0.9);
      T.botS = ufFg(M(0xf2f4f6, 0.38)); T.botJ = ufFg(M(0x5b6570, 0.45)); T.botV = ufFg(M(0x1b212a, 0.25)); T.eye = ufFg(M(0xe8fbff, 0.3, { emissive: 0x8fdcff, emissiveIntensity: 1.25 }));
      T.parcel = ufFg(M(0xcfb48c, 0.8)); T.broom = ufFg(M(0x8a7a66, 0.8));
      T.floorF = envM(0xffffff, 0.9, { map: canvasTex(512, 320, (x, w, h) => { x.fillStyle = '#cfd5da'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(140,150,160,0.45)'; x.lineWidth = 2; for (let i = 0; i <= w; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j <= h; j += 40) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); } x.fillStyle = 'rgba(240,200,80,0.55)'; x.fillRect(0, h * 0.5 - 3, w, 6); }) });
      T.belt = envM(0xffffff, 0.6, { map: canvasTex(256, 32, (x, w, h) => { x.fillStyle = '#3b4047'; x.fillRect(0, 0, w, h); x.fillStyle = '#4d535b'; for (let i = 0; i < w; i += 16) x.fillRect(i, 0, 6, h); }, [6, 1]) }); T.beltFrame = envM(0x8d959d, 0.5);
      T.wood = envM(0xffffff, 0.85, { map: canvasTex(512, 336, (x, w, h) => { x.fillStyle = '#d9c7a8'; x.fillRect(0, 0, w, h); const n = 12; for (let r = 0; r < n; r++) { const y0 = (r * h) / n; x.fillStyle = r % 2 ? 'rgba(120,90,60,0.06)' : 'rgba(255,248,230,0.08)'; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(110,80,55,0.3)'; x.fillRect(0, y0, w, 2); for (let c = 0; c < 3; c++) x.fillRect(((r * 173) % w + (c * w) / 2.7) % w, y0, 2, h / n); } }) });
      T.wall = envM(0xf0ede6, 0.9); T.wall2 = envM(0xe7e3db, 0.9); T.winG = envM(0xc9dde8, 0.3, { emissive: 0xdcecf5, emissiveIntensity: 0.5 }); T.winF = envM(0xf7f6f2, 0.6);
      T.counter = ufFg(M(0xdfe3e6, 0.5)); T.sinkM = ufFg(M(0x9aa3ab, 0.3)); T.plate = ufFg(M(0xfbfbf8, 0.35)); T.sofa = ufFg(M(0x7f93a3, 0.85)); T.sofaLeg = ufFg(M(0x3b3530, 0.6));
      T.tableH = ufFg(M(0xc9b08a, 0.7)); T.cloth = [0x8fb0c8, 0xe0c27a, 0xc99a9a, 0xa9c49a].map((c) => ufFg(M(c, 0.9))); T.book = ufFg(M(0x3d5a7a, 0.7));
      T.rubble = envM(0xffffff, 0.95, { map: canvasTex(512, 384, (x, w, h) => { x.fillStyle = '#b9b4ac'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${90 + (i % 5) * 12},${86 + (i % 5) * 11},${80 + (i % 5) * 10},${0.15 + (i % 4) * 0.06})`; const r = 2 + (i % 6); x.beginPath(); x.arc((i * 97.3) % w, (i * 57.1) % h, r, 0, 7); x.fill(); } x.strokeStyle = 'rgba(60,56,50,0.5)'; x.lineWidth = 2; for (let k = 0; k < 7; k++) { x.beginPath(); let px = (k * 131) % w, py = (k * 71) % h; x.moveTo(px, py); for (let s = 0; s < 6; s++) { px += 20 + ((k * s * 13) % 30); py += ((k + s) % 3 - 1) * 18; x.lineTo(px, py); } x.stroke(); } }) });
      T.conc = ufFg(M(0xc4beb4, 0.9)); T.conc2 = ufFg(M(0xa9a39a, 0.9)); T.slab = ufFg(M(0xb3ada3, 0.85));
      T.fire = M(0xffb347, 0.6, { emissive: 0xff8a2a, emissiveIntensity: 1.6 }); T.fire2 = M(0xffe08a, 0.6, { emissive: 0xffd060, emissiveIntensity: 1.8 }); ufFg(T.fire, T.fire2);
      T.beacon = ufFg(M(0xd42a2e, 0.4, { emissive: 0xff2020, emissiveIntensity: 0.0 }));
    };
    // ── 人：主持人、陆博士、家里的她、废墟里的人
    const ufPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe8c3a0, 0.62), top = mk(o.top ?? 0x35507c, 0.78), legs = mk(o.legs ?? 0x262a33, 0.8), shoe = mk(o.shoe ?? 0x1e1c1c, 0.5);
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: top, upper: top, fore: top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x1c1612, 0.9); hairCap(P, hair);
      if (o.bob) { const b = mesh(new THREE.SphereGeometry(0.063 * H, 18, 12), hair, P.head, 0, -0.012 * H, -0.012 * H); b.scale.set(1.06, 0.92, 1.0); const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, -0.012 * H, 0.042 * H, 0.03 * H); f.scale.set(1.9, 0.55, 1.0); f.rotation.z = 0.3; }          // 齐耳短发、斜刘海
      if (o.short) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.008 * H, 0.046 * H, 0.026 * H); f.scale.set(1.8, 0.55, 1.0); f.rotation.z = -0.2; }
      if (o.temples != null) { const tm = mk(o.temples, 0.9); for (const s of [-1, 1]) { const t = mesh(new THREE.SphereGeometry(0.018 * H, 10, 8), tm, P.head, s * 0.05 * H, 0.0, -0.012 * H); t.scale.set(0.6, 1.1, 1.1); } }          // 两鬓一点灰
      if (o.glasses) { const gm = mk(0x1a1a1e, 0.4); for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.0125 * H, 0.0022 * H, 6, 16), gm, P.head, s * 0.0205 * H, 0.008 * H, 0.0585 * H); r.rotation.y = s * 0.12; } mesh(new THREE.BoxGeometry(0.012 * H, 0.002 * H, 0.002 * H), gm, P.head, 0, 0.01 * H, 0.0605 * H); }          // 细黑框眼镜
      if (o.shirt != null) { const sm = mk(o.shirt, 0.8); const fr = mesh(new THREE.BoxGeometry(0.04 * H, 0.09 * H, 0.004 * H), sm, P.spine, 0, 0.27 * H, 0.047 * H); fr.rotation.x = -0.12; const c = mesh(new THREE.TorusGeometry(0.024 * H, 0.006 * H, 6, 18), sm, P.spine, 0, 0.318 * H, 0.003 * H); c.rotation.x = Math.PI / 2; }          // 西装里露出的衬衫
      if (o.tie != null) { const tm = mk(o.tie, 0.6); const t = mesh(new THREE.BoxGeometry(0.012 * H, 0.085 * H, 0.004 * H), tm, P.spine, 0, 0.262 * H, 0.0505 * H); t.rotation.x = -0.12; }
      if (o.lapel != null) { const lm = mk(o.lapel, 0.75); for (const s of [-1, 1]) { const l = mesh(new THREE.BoxGeometry(0.016 * H, 0.08 * H, 0.004 * H), lm, P.spine, s * 0.026 * H, 0.27 * H, 0.046 * H); l.rotation.set(-0.12, 0, s * 0.32); } }
      for (const m of mats) m.userData.inkFg = true;
      P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); return P;
    };
    // ── 机器人：同一家族——白色外壳、深灰关节、深色面罩上两点冷蓝的眼睛；人形的用引擎的身子（能用动作库）
    const ufBot = (H, o = {}) => {
      const T = SX.mat, shell = o.shell ? ufFg(M(o.shell, 0.4)) : T.botS;
      const P = body(H, { thigh: shell, shin: shell, foot: T.botJ, torso: shell, upper: shell, fore: shell, skin: shell, shape: MAN }, 0.09);
      P.head.children.forEach((m) => { if (m.isMesh && (m.material === P.faceM || m.geometry.type === 'ConeGeometry')) m.visible = false; });          // 不要画上去的脸和鼻子
      const v = mesh(new THREE.SphereGeometry(0.0602 * H, 24, 12, Math.PI / 2 - 0.95, 1.9, Math.PI / 2 - 0.6, 0.95), T.botV, P.head, 0, 0.004 * H, 0.0); v.scale.set(0.92, 1.12, 1.0); v.userData.noOutline = true;          // 深色面罩
      for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(0.0085 * H, 10, 8), T.eye, P.head, s * 0.02 * H, 0.012 * H, 0.0585 * H).scale.set(1, 0.8, 0.5); const ear = mesh(new THREE.CylinderGeometry(0.016 * H, 0.016 * H, 0.012 * H, 14), T.botJ, P.head, s * 0.054 * H, 0.004 * H, -0.004 * H); ear.rotation.z = Math.PI / 2; }
      for (const sj of P.sh) mesh(new THREE.SphereGeometry(0.03 * H, 14, 10), T.botJ, sj, 0, -0.004 * H, 0);
      for (const ej of P.el) mesh(new THREE.SphereGeometry(0.02 * H, 10, 8), T.botJ, ej);
      for (const sn of P.shin) mesh(new THREE.SphereGeometry(0.026 * H, 10, 8), T.botJ, sn);
      mesh(new THREE.CircleGeometry(0.016 * H, 18), T.eye, P.spine, 0, 0.235 * H, 0.0505 * H).rotation.x = -0.1;          // 胸口一点冷光
      mesh(new THREE.BoxGeometry(0.03 * H, 0.012 * H, 0.002 * H), T.botJ, P.spine, 0, 0.13 * H, 0.0505 * H);
      P.mats = [shell, T.botJ, T.botV, T.eye];
      if (o.beacon) { const b = (P.beacon = mesh(new THREE.CylinderGeometry(0.012 * H, 0.014 * H, 0.016 * H, 14), T.beacon, P.head, 0, 0.074 * H, -0.004 * H)); P.mats.push(T.beacon); }          // 救援机器人：头顶一盏红色警灯
      P.root.visible = false; TH.add(P.root); P.bot = true; return P;
    };
    // ── 演播室
    const ufChair = () => {
      const T = SX.mat, g = new THREE.Group(), H = UF.H, sy = 0.245 * H;
      { const m = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.005, 24), T.chairBase)); m.position.y = 0.0025; g.add(m); }
      { const m = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, sy - 0.016, 10), T.chairBase)); m.position.set(0, (sy - 0.016) / 2 + 0.004, 0); g.add(m); }
      const seat = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.014, 0.07), T.chair)); seat.position.set(0, sy - 0.007, 0.012); g.add(seat);
      const backR = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.075, 0.014), T.chair)); backR.position.set(0, sy + 0.035, -0.027); backR.rotation.x = -0.12; g.add(backR);
      for (const s of [-1, 1]) { const a = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.026, 0.062), T.chair)); a.position.set(s * 0.044, sy + 0.011, 0.006); g.add(a); }
      return g;
    };
    const ufSignTex = () => canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#2b2e35'; x.fillRect(0, 0, w, h); const cx = w / 2, cy = h * 0.78; x.strokeStyle = 'rgba(250,236,210,0.95)'; x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, 26, Math.PI, 0); x.stroke(); for (let i = 0; i < 7; i++) { const a = Math.PI + (i + 0.5) * (Math.PI / 7); x.beginPath(); x.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34); x.lineTo(cx + Math.cos(a) * 46, cy + Math.sin(a) * 46); x.stroke(); } x.beginPath(); x.moveTo(cx - 70, cy); x.lineTo(cx + 70, cy); x.stroke(); });          // 节目牌：一轮升起的太阳（明天），不写字
    const ufStudio = () => {
      const T = SX.mat, g = new THREE.Group();
      const r = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(STU.r, STU.r + 0.004, STU.h, 64), T.riser)); r.position.y = STU.h / 2; g.add(r);
      const top = ufSolid(new THREE.Mesh(new THREE.CircleGeometry(STU.r - 0.008, 64), T.riserTop), false); top.rotation.x = -Math.PI / 2; top.position.y = STU.h + 0.0004; g.add(top);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(STU.r - 0.004, 0.0022, 6, 80), T.riserEdge); ring.rotation.x = Math.PI / 2; ring.position.y = STU.h + 0.0005; ufSolid(ring, false); g.add(ring);
      const pg = new THREE.Group(); pg.position.set(0, STU.h, 0); g.add(pg);
      SX.chairLu = ufChair(); SX.chairLu.position.set(LUC.x - STU.x, 0, LUC.z - STU.z); SX.chairLu.rotation.y = LUC.yaw; pg.add(SX.chairLu);
      SX.chairHost = ufChair(); SX.chairHost.position.set(HOSTC.x - STU.x, 0, HOSTC.z - STU.z); SX.chairHost.rotation.y = HOSTC.yaw; pg.add(SX.chairHost);
      { const tb = new THREE.Group(); tb.position.set(-0.002, 0, 0.115); pg.add(tb);          // 两人中间前面一张小圆桌，两只杯子
        { const m = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.004, 28), T.table)); m.position.y = 0.046; tb.add(m); }
        const st = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.044, 8), T.chairBase)); st.position.y = 0.022; tb.add(st);
        const ft = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.003, 20), T.chairBase)); ft.position.y = 0.0015; tb.add(ft);
        for (const [x, z] of [[-0.012, -0.004], [0.013, 0.006]]) { const c = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0045, 0.011, 14), T.cup)); c.position.set(x, 0.0535, z); tb.add(c); const t = ufSolid(new THREE.Mesh(new THREE.CircleGeometry(0.0048, 14), T.tea), false); t.rotation.x = -Math.PI / 2; t.position.set(x, 0.0587, z); tb.add(t); }
        SX.table = tb; }
      { const lp = new THREE.Group(); lp.position.set(-0.14, 0, -0.115); lp.rotation.y = 1.25; pg.add(lp);          // 柔光灯：三脚架上一块暖光的方灯，照着两个人
        for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2, l = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.1, 6), T.lampBody)); l.position.set(Math.cos(a) * 0.016, 0.048, Math.sin(a) * 0.016); l.rotation.set(Math.sin(a) * 0.32, 0, -Math.cos(a) * 0.32); lp.add(l); }
        const pole = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.11, 6), T.lampBody)); pole.position.y = 0.15; lp.add(pole);
        const hd = new THREE.Group(); hd.position.y = 0.21; hd.rotation.x = 0.35; lp.add(hd);
        hd.add(ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.038, 0.018), T.lampBody)));
        const face = ufSolid(new THREE.Mesh(new THREE.PlaneGeometry(0.041, 0.033), T.lampFace), false); face.position.z = 0.0095; hd.add(face);
        SX.lampHalo = glowHalo(0.05, 0xffe2b8, 0.5); SX.lampHalo.position.set(0, 0, 0.02); hd.add(SX.lampHalo); }
      { const sg = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.026, 0.004), [T.sign, T.sign, T.sign, T.sign, ufFg(M(0xffffff, 0.6, { map: ufSignTex() })), T.sign]); ufSolid(sg); sg.position.set(Math.sin(-0.62) * (STU.r - 0.004), 0.013, Math.cos(-0.62) * (STU.r - 0.004)); sg.rotation.y = -0.62; g.add(sg); SX.sign = sg; }          // 圆台前沿的节目牌
      SX.studioPool = glowPool(0.17, 0xffe0b0, 0.42); SX.studioPool.position.set(-0.01, STU.h + 0.001, 0.0); SX.studioPool.scale.set(1, 0.8, 1); g.add(SX.studioPool);          // 灯照在两个人脚下的一圈暖光
      g.position.set(STU.x, 0, STU.z); return g;
    };
    // ── 将来那块地：从书页上隆起，更亮、更冷；边上一圈淡淡的冷光
    const ufFuture = () => {
      const g = new THREE.Group();
      const b = (SX.futBase = pageBase({ rx: FUT.rx, rz: FUT.rz, wob: 0.05, seed: 3, rise: 0.22, mat: SX.mat.fut, wash: 0xdbe8f1, washOp: 0.6, h: () => FUT.h })); g.add(b);
      const pts = []; for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2; let r0 = 0.6; for (let r = 0.6; r < 1.4; r += 0.005) { if (b.heightAt(Math.cos(a) * FUT.rx * r, Math.sin(a) * FUT.rz * r) < FUT.h * 0.08) { r0 = r; break; } } pts.push(ufV(Math.cos(a) * FUT.rx * r0, 0.0012, Math.sin(a) * FUT.rz * r0)); }
      const rim = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 192, 0.0016, 5, true), new THREE.MeshBasicMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.0, toneMapped: false })); rim.raycast = () => {}; rim.userData.noFrame = true; rim.userData.noOutline = true; g.add(rim); SX.futRim = rim;
      SX.futPool = glowPool(0.36, 0xd2ecff, 0.0); SX.futPool.scale.set(1.15, 0.85, 1); SX.futPool.position.y = 0.0006; g.add(SX.futPool);
      g.position.set(FUT.x, 0, FUT.z); return g;
    };
    // ── 第 2 段的几处地方（都长在将来那块地上，坐标是台面坐标）
    const ufPart = (o, a, g) => { o.userData.a = a; g.add(o); return o; };          // a：这一件比整组晚多少（0…0.6）
    const ufGrowParts = (g, k) => { g.visible = k > 0.003; if (!g.visible) return; for (const o of g.children) { if (o.userData.flat) continue; const q = ufSS(ufC((k - (o.userData.a || 0)) / 0.4)); o.visible = q > 0.004; o.scale.set(1, Math.max(0.001, q), 1); } };          // 一件件从地里立起来
    const ufFlat = (w, d, mat, y, x, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.004, d), mat); m.position.set(x, y, z); m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.userData.flat = true; return m; };
    const ufSpread = (m, k) => { m.visible = k > 0.003; m.scale.set(Math.max(0.001, ufSS(k)), 1, Math.max(0.001, ufSS(k))); };          // 地面从中间铺开
    const ufTree = (s = 1) => { const T = SX.mat, g = new THREE.Group(); const tr = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.003 * s, 0.004 * s, 0.04 * s, 6), T.trunk)); tr.position.y = 0.02 * s; g.add(tr); for (const [x, y, z, r] of [[0, 0.06, 0, 0.026], [0.012, 0.05, 0.006, 0.018], [-0.011, 0.052, -0.004, 0.019]]) { const c = ufSolid(new THREE.Mesh(new THREE.SphereGeometry(r * s, 12, 10), T.leaf)); c.position.set(x * s, y * s, z * s); g.add(c); } return g; };
    const ufStreet = () => {
      const T = SX.mat, g = new THREE.Group(), y0 = FUT.h;
      const road = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.075), T.road); road.rotation.x = -Math.PI / 2; road.position.set(FUT.x - 0.01, y0 + 0.0008, -0.105); road.receiveShadow = true; road.raycast = () => {}; road.userData.noFrame = true; road.userData.noOutline = true; road.userData.flat = true; g.add(road); SX.streetRoad = road;
      const bl = (x, z, w, d, h, mat) => { const b = new THREE.Group(); b.position.set(x, y0, z); const m = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.y = h / 2; b.add(m); for (let y = 0.025; y < h - 0.01; y += 0.028) { const gl = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(w * 1.01, 0.012, d * 1.01), T.glass), false); gl.position.y = y; b.add(gl); } return b; };
      SX.b1 = ufPart(bl(0.0, -0.245, 0.095, 0.055, 0.125, T.bldg), 0.0, g);
      { const b = new THREE.Group(); b.position.set(0.175, y0, -0.255); const c = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.048, 0.175, 32), T.bldg2)); c.position.y = 0.0875; b.add(c); for (let y = 0.03; y < 0.16; y += 0.03) { const gl = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0462, 0.0462, 0.013, 32), T.glass), false); gl.position.y = y; b.add(gl); } const cap = ufSolid(new THREE.Mesh(new THREE.SphereGeometry(0.045, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), T.bldg)); cap.position.y = 0.175; cap.scale.y = 0.35; b.add(cap); SX.b2 = ufPart(b, 0.12, g); }          // 中间一座圆塔
      SX.b3 = ufPart(bl(0.33, -0.24, 0.1, 0.055, 0.105, T.bldg), 0.22, g);
      SX.trees = [[-0.045, -0.17, 0.95], [0.255, -0.2, 0.8], [0.405, -0.17, 0.85]].map(([x, z, s], i) => { const t = ufTree(s); t.position.set(x, y0, z); return ufPart(t, 0.15 + i * 0.1, g); });
      return g;
    };
    const ufCart = () => { const T = SX.mat, g = new THREE.Group(); const b = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.03, 0.044), T.botS)); b.position.y = 0.024; g.add(b); const lid = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.004, 0.046), T.botJ)); lid.position.y = 0.041; g.add(lid); const v = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.008, 0.002), T.botV)); v.position.set(0, 0.03, 0.0225); g.add(v); for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(0.0028, 8, 6), T.eye, g, s * 0.006, 0.03, 0.0236); } for (const [x, z] of [[-0.019, -0.014], [0.019, -0.014], [-0.019, 0.014], [0.019, 0.014]]) { const w = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.005, 14), T.botJ, g, x, 0.008, z); w.rotation.z = Math.PI / 2; } g.visible = false; TH.add(g); return g; };          // 送货小车：一个装货的白箱子，四个轮子
    const ufDrone = () => { const T = SX.mat, g = new THREE.Group(); mesh(new THREE.BoxGeometry(0.026, 0.008, 0.026), T.botS, g); const rot = []; for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const a = mesh(new THREE.BoxGeometry(0.022, 0.003, 0.003), T.botJ, g, x * 0.011, 0.002, z * 0.011); a.rotation.y = Math.atan2(z, -x) ; const r = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.0012, 18), T.botJ, g, x * 0.019, 0.006, z * 0.019); rot.push(r); } mesh(new THREE.SphereGeometry(0.003, 8, 6), T.eye, g, 0, 0, 0.0135); const str = mesh(new THREE.CylinderGeometry(0.0006, 0.0006, 0.018, 4), T.botJ, g, 0, -0.013, 0); const pc = mesh(new THREE.BoxGeometry(0.018, 0.014, 0.018), T.parcel, g, 0, -0.028, 0); g.userData.rot = rot; g.visible = false; TH.add(g); return g; };          // 送包裹的小飞行器
    const ufCleaner = () => { const T = SX.mat, g = new THREE.Group(); mesh(new THREE.BoxGeometry(0.022, 0.018, 0.008), T.botS, g); mesh(new THREE.BoxGeometry(0.016, 0.005, 0.002), T.botV, g, 0, 0.003, 0.0045); for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.0018, 6, 6), T.eye, g, s * 0.004, 0.003, 0.0056); const br = mesh(new THREE.BoxGeometry(0.028, 0.004, 0.006), T.botJ, g, 0, -0.012, 0.002); g.userData.br = br; g.visible = false; TH.add(g); return g; };          // 贴在楼面上擦玻璃的小机器人
    // 工厂：一块地、两条传送带、两排机器臂
    const ufArmBot = () => {
      const T = SX.mat, g = new THREE.Group();
      mesh(new THREE.CylinderGeometry(0.017, 0.02, 0.01, 18), T.botJ, g, 0, 0.005, 0);
      const tur = joint(g, 0, 0.01, 0); mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.016, 16), T.botS, tur, 0, 0.008, 0);
      const sh = joint(tur, 0, 0.02, 0); mesh(new THREE.SphereGeometry(0.0095, 12, 10), T.botJ, sh); mesh(new THREE.BoxGeometry(0.011, 0.05, 0.011), T.botS, sh, 0, 0.025, 0);
      const el = joint(sh, 0, 0.05, 0); mesh(new THREE.SphereGeometry(0.008, 12, 8), T.botJ, el); mesh(new THREE.BoxGeometry(0.008, 0.042, 0.008), T.botS, el, 0, 0.021, 0);
      const wr = joint(el, 0, 0.042, 0); mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.007, 10), T.botJ, wr, 0, 0.0035, 0); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.0025, 0.011, 0.005), T.botJ, wr, s * 0.0035, 0.012, 0);
      mesh(new THREE.SphereGeometry(0.0022, 6, 6), T.eye, tur, 0, 0.012, 0.0125);
      g.userData = { tur, sh, el, wr }; return g;
    };
    const FAC = { zA: -0.175, zB: -0.035, x0: -0.03, x1: 0.42 };
    const ufFactory = () => {
      const T = SX.mat, g = new THREE.Group(), y0 = FUT.h;
      SX.facFloor = ufFlat(0.5, 0.31, T.floorF, y0 + 0.002, FUT.x, FUT.z); g.add(SX.facFloor);
      SX.belts = []; for (const z of [FAC.zA, FAC.zB]) { const b = new THREE.Group(); b.position.set((FAC.x0 + FAC.x1) / 2, y0, z); const L = FAC.x1 - FAC.x0; const fr = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(L, 0.014, 0.036), T.beltFrame)); fr.position.y = 0.022; b.add(fr); const top = ufSolid(new THREE.Mesh(new THREE.PlaneGeometry(L, 0.03), T.belt), false); top.rotation.x = -Math.PI / 2; top.position.y = 0.0292; b.add(top); for (let x = -L / 2 + 0.02; x < L / 2; x += 0.09) for (const s of [-1, 1]) { const l = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.016, 0.004), T.beltFrame)); l.position.set(x, 0.008, s * 0.014); b.add(l); } SX.belts.push(ufPart(b, 0.05, g)); }
      SX.boxes = []; for (let i = 0; i < 12; i++) { const m = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.014, 0.016), T.parcel)); m.userData.flat = true; m.userData.lane = i % 2; m.userData.off = (i >> 1) / 6; g.add(m); SX.boxes.push(m); }
      SX.arms = []; const place = (x, z, yaw, i) => { const a = ufArmBot(); a.position.set(x, y0, z); a.rotation.y = yaw; a.userData.flat = true; a.userData.ph = i * 1.7; g.add(a); SX.arms.push(a); };
      [0.05, 0.155, 0.26, 0.365, -0.0].forEach((x, i) => place(x + 0.0, FAC.zA - 0.045, 0, i));          // 后排（站在传送带后面，朝前）
      [0.1, 0.205, 0.31, 0.0, 0.405].forEach((x, i) => place(x, FAC.zB + 0.045, Math.PI, i + 5));          // 前排（站在前面那条传送带前面，朝后）
      SX.armT = [17.55, 17.85, 18.95, 19.15, 19.32, 19.46, 19.57, 19.66, 19.74, 19.81];          // 一台台出现：先两台，读到 growing fast 越来越快
      return g;
    };
    // 家里：一块木地板、后墙和一扇窗、操作台和水池、沙发、一张叠衣服的小桌
    const HOME = { cx: FUT.x, cz: -0.1, w: 0.46, d: 0.3, back: -0.248 };
    const ufHome = () => {
      const T = SX.mat, g = new THREE.Group(), y0 = FUT.h + 0.006;
      SX.homeFloor = ufFlat(HOME.w, HOME.d, T.wood, FUT.h + 0.003, HOME.cx, HOME.cz); g.add(SX.homeFloor);
      { const w = new THREE.Group(); w.position.set(HOME.cx, y0, HOME.back); const wl = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(HOME.w, 0.125, 0.008), T.wall)); wl.position.y = 0.0625; w.add(wl); const wf = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, 0.003), T.winF)); wf.position.set(0.1, 0.07, 0.005); w.add(wf); const wg = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.108, 0.058, 0.002), T.winG), false); wg.position.set(0.1, 0.07, 0.007); w.add(wg); const mu = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.058, 0.002), T.winF), false); mu.position.set(0.1, 0.07, 0.0085); w.add(mu); SX.homeWall = ufPart(w, 0.0, g); }
      { const w = new THREE.Group(); w.position.set(HOME.cx - HOME.w / 2 + 0.004, y0, -0.17); const wl = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.125, 0.15), T.wall2)); wl.position.y = 0.0625; w.add(wl); ufPart(w, 0.05, g); }
      { const c = new THREE.Group(); c.position.set(0.04, y0, -0.222); const b = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.044), T.counter)); b.position.y = 0.025; c.add(b); const sk = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.004, 0.03), T.sinkM), false); sk.position.set(-0.025, 0.0505, 0.002); c.add(sk); const fa = ufSolid(new THREE.Mesh(new THREE.TorusGeometry(0.01, 0.0016, 6, 12, Math.PI), T.sinkM)); fa.position.set(-0.025, 0.06, -0.014); fa.rotation.y = Math.PI / 2; c.add(fa);
        const rk = new THREE.Group(); rk.position.set(0.045, 0.05, 0); c.add(rk); for (let i = 0; i < 5; i++) { const p = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0016, 0.012, 0.026), T.sinkM)); p.position.set(-0.012 + i * 0.006, 0.006, 0); rk.add(p); }
        SX.counter = ufPart(c, 0.1, g); SX.sinkAt = ufV(0.015, y0 + 0.058, -0.22); SX.rackAt = ufV(0.085, y0 + 0.062, -0.222); }
      { const s = new THREE.Group(); s.position.set(0.345, y0, -0.19); const sy = 0.245 * 0.19; const st = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.12, sy - 0.008, 0.052), T.sofa)); st.position.y = (sy - 0.008) / 2 + 0.006; s.add(st); const bk = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.016), T.sofa)); bk.position.set(0, sy + 0.02, -0.022); s.add(bk); for (const x of [-1, 1]) { const a = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.03, 0.054), T.sofa)); a.position.set(x * 0.066, sy + 0.004, 0); s.add(a); } for (const [x, z] of [[-0.052, -0.02], [0.052, -0.02], [-0.052, 0.02], [0.052, 0.02]]) { const l = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.006, 6), T.sofaLeg)); l.position.set(x, 0.003, z); s.add(l); } SX.sofa = ufPart(s, 0.18, g); SX.sofaSeatY = y0 + sy; }
      { const t = new THREE.Group(); t.position.set(0.2, y0, -0.1); const tp = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.004, 0.05), T.tableH)); tp.position.y = 0.05; t.add(tp); for (const [x, z] of [[-0.033, -0.021], [0.033, -0.021], [-0.033, 0.021], [0.033, 0.021]]) { const l = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.05, 0.003), T.tableH)); l.position.set(x, 0.025, z); t.add(l); }
        SX.stack = []; for (let i = 0; i < 4; i++) { const c = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.004, 0.02), T.cloth[i % 4])); c.position.set(0.02, 0.054 + i * 0.0042, 0.002); c.visible = false; t.add(c); SX.stack.push(c); }          // 叠好的衣服一件件摞起来
        SX.pile = []; for (let i = 0; i < 4; i++) { const c = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.006, 0.024), T.cloth[(i + 2) % 4])); c.position.set(-0.024 + (i % 2) * 0.004, 0.055 + i * 0.005, -0.004 + (i % 2) * 0.004); c.rotation.y = i * 0.5; t.add(c); SX.pile.push(c); }          // 没叠的一堆
        SX.shirt = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.002, 0.03), T.cloth[1])); SX.shirt.position.set(0, 0.0535, 0.008); t.add(SX.shirt);
        SX.ftable = ufPart(t, 0.14, g); }
      SX.plates = []; for (let i = 0; i < 4; i++) { const p = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.009, 0.002, 18), T.plate)); p.visible = false; TH.add(p); SX.plates.push(p); }
      SX.vac = new THREE.Group(); { const b = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.006, 24), T.botS)); b.position.y = 0.004; SX.vac.add(b); const r = ufSolid(new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0012, 6, 24), T.botJ)); r.rotation.x = Math.PI / 2; r.position.y = 0.0072; SX.vac.add(r); mesh(new THREE.SphereGeometry(0.0022, 8, 6), T.eye, SX.vac, 0, 0.007, 0.012); } SX.vac.visible = false; TH.add(SX.vac);          // 扫地机器人：一只白色的圆盘
      SX.homeY = y0; return g;
    };
    // 废墟：碎石地、断墙、一块挡住门口的板、火
    const RU = { door: [0.2, -0.105], slab0: null };
    const ufRuin = () => {
      const T = SX.mat, g = new THREE.Group(), y0 = FUT.h;
      SX.ruFloor = new THREE.Mesh(new THREE.CircleGeometry(1, 48), T.rubble); SX.ruFloor.rotation.x = -Math.PI / 2; SX.ruFloor.scale.set(0.27, 0.2, 1); SX.ruFloor.position.set(FUT.x - 0.005, y0 + 0.004, FUT.z); SX.ruFloor.receiveShadow = true; SX.ruFloor.raycast = () => {}; SX.ruFloor.userData.noFrame = true; SX.ruFloor.userData.noOutline = true; SX.ruFloor.userData.flat = true; SX.ruFloor.userData.sx = 0.27; SX.ruFloor.userData.sz = 0.2; SX.ruFloor.userData.floor = true; g.add(SX.ruFloor);
      const wall = (x, z, L, d, hs, mat, a, alongZ = false) => {          // 断墙：一整块墙，顶上是砸断的锯齿茬
        const sh = new THREE.Shape(), n = hs.length; sh.moveTo(0, 0); sh.lineTo(L, 0);
        for (let i = n - 1; i >= 0; i--) { const x1 = (L * (i + 1)) / n, x0 = (L * i) / n, h = hs[i]; sh.lineTo(x1, h * (0.9 + ((i * 7) % 3) * 0.05)); sh.lineTo(x0 + (x1 - x0) * 0.55, h + 0.012 * (((i * 5) % 3) - 1)); sh.lineTo(x0, h * 0.94); }
        sh.lineTo(0, 0); const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.0025, bevelThickness: 0.0025, bevelSegments: 1 }); geo.translate(-L / 2, 0, -d / 2);
        const b = new THREE.Group(); b.position.set(x, y0, z); if (alongZ) b.rotation.y = Math.PI / 2; b.add(ufSolid(new THREE.Mesh(geo, mat))); return ufPart(b, a, g); };
      SX.ruBack = wall(0.16, -0.232, 0.27, 0.024, [0.115, 0.125, 0.09, 0.055, 0.1, 0.08, 0.045, 0.085], T.conc, 0.0);
      SX.ruLeft = wall(0.032, -0.165, 0.13, 0.024, [0.1, 0.075, 0.045], T.conc2, 0.05, true);
      SX.ruFront = [wall(0.105, -0.105, 0.125, 0.022, [0.05, 0.062, 0.04, 0.026], T.conc, 0.1), wall(0.272, -0.105, 0.075, 0.022, [0.028, 0.048, 0.034], T.conc, 0.15)];          // 前墙两段，中间是门口
      { const rf = new THREE.Group(); rf.position.set(0.09, y0, -0.185); const sl = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.006, 0.085), T.conc2)); sl.position.set(0, 0.045, 0); sl.rotation.set(0.82, 0.12, 0.06); rf.add(sl); const bm = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.007, 0.007), T.trunk)); bm.position.set(0.05, 0.03, 0.035); bm.rotation.set(0, 0.6, 0.45); rf.add(bm); SX.roof = ufPart(rf, 0.2, g); }          // 塌下来的屋顶：一块从后墙顶斜搭到地上，一根梁斜着
      SX.chunk = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 0.012), T.conc)); SX.chunk.userData.flat = true; g.add(SX.chunk);          // 地震时从后墙顶上掉下来的一块
      SX.blocks = []; for (let i = 0; i < 16; i++) { const sz = 0.007 + (i % 4) * 0.004, m = ufSolid(new THREE.Mesh(new THREE.DodecahedronGeometry(sz, 0), i % 3 ? T.conc : T.conc2)); m.scale.set(1.3, 0.7, 1.0); const bx = [0.06, 0.1, 0.24, 0.3, 0.13, 0.27, 0.05, 0.31, 0.18, 0.22, 0.08, 0.29, 0.15, 0.34, 0.04, 0.2][i], bz = [-0.08, -0.07, -0.085, -0.075, -0.13, -0.14, -0.12, -0.16, -0.06, -0.19, -0.2, -0.22, -0.17, -0.11, -0.09, -0.155][i]; m.position.set(bx, y0 + sz * 0.5, bz); m.rotation.set(i * 0.7, i * 1.3, i * 0.4); m.userData.a = 0.2 + (i % 4) * 0.08; g.add(m); SX.blocks.push(m); }          // 地上的碎块：大大小小、不规则
      for (const [x, y, z, ry, rz, L] of [[0.21, 0.09, -0.228, 0.15, -0.35, 0.09], [0.035, 0.07, -0.13, 1.4, 0.4, 0.07], [0.29, 0.03, -0.17, 0.9, 0.15, 0.08]]) { const bm = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(L, 0.009, 0.009), T.trunk)); bm.position.set(x, y0 + y, z); bm.rotation.set(0, ry, rz); bm.userData.a = 0.25; g.add(bm); }          // 断梁：从墙里斜着戳出来
      SX.slab = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.085, 0.008), T.slab)); SX.slab.userData.flat = true; g.add(SX.slab);          // 挡住门口的那块板
      SX.flames = []; for (const [x, z, s] of [[0.165, -0.2, 1.15], [0.2, -0.215, 0.85], [0.272, -0.198, 1.0], [0.14, -0.185, 0.7]]) { const f = new THREE.Group(); f.position.set(x, y0, z); f.userData.c = []; for (let j = 0; j < 7; j++) { const core = j < 2, a = j * 2.4, r = core ? 0.002 : 0.007 * s, h = (core ? 0.034 : 0.026 + (j % 3) * 0.01) * s, c = new THREE.Mesh(new THREE.ConeGeometry((core ? 0.006 : 0.008) * s, h, 9, 1), core ? T.fire2 : T.fire); ufSolid(c, false); c.geometry.translate(0, h / 2, 0); c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); c.userData = { ph: j * 1.9 + x * 30, fq: 9 + (j % 4) * 3, x0: c.position.x, z0: c.position.z }; f.add(c); f.userData.c.push(c); } f.userData.flat = true; f.userData.s = s; g.add(f); SX.flames.push(f); }          // 火：几层大小不一的火舌错开围成一簇，里面一两根亮黄的芯，各自跳
      SX.fireHalo = glowHalo(0.07, 0xffa050, 0.0); SX.fireHalo.position.set(0.17, y0 + 0.04, -0.2); SX.fireHalo.userData.flat = true; g.add(SX.fireHalo); SX.fireHalo2 = glowHalo(0.055, 0xffa050, 0.0); SX.fireHalo2.position.set(0.275, y0 + 0.035, -0.2); SX.fireHalo2.userData.flat = true; g.add(SX.fireHalo2);
      SX.smoke = []; for (let i = 0; i < 12; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOWTEX, color: 0x77726c, transparent: true, opacity: 0, depthWrite: false })); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.userData.flat = true; g.add(m); SX.smoke.push(m); }          // 烟：一团团软的灰，往上飘、散开
      SX.dust = []; { for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xcfc8bc, transparent: true, opacity: 0, depthWrite: false })); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.userData.flat = true; g.add(m); SX.dust.push(m); } }
      return g;
    };
    // ── 声音：只在那一刻；机器人们开始干活时一声伺服电机的“嗞——嗒”
    const ufSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      const env = (g, t, a, d, lv) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(lv, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
      if (kind === 'applause') {          // 演播室里一小段掌声：一阵碎的拍手，一秒多就收
        for (let i = 0; i < 46; i++) { const t = t0 + Math.random() * 1.5, n = Math.ceil(c.sampleRate * 0.03), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let j = 0; j < n; j++) d[j] = (Math.random() * 2 - 1) * Math.exp(-j / (n * 0.18)); const src = c.createBufferSource(); src.buffer = b; const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 1200 + Math.random() * 1400; f.Q.value = 1.1; const lv = 0.05 * (1 - Math.max(0, (t - t0) - 0.9) / 0.7); g.gain.value = Math.max(0.004, lv); src.connect(f).connect(g).connect(SND.out); src.start(t); }
      } else if (kind === 'whir') {
        const o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'square'; o.frequency.setValueAtTime(220, t0); o.frequency.exponentialRampToValueAtTime(520, t0 + 0.35); o.frequency.exponentialRampToValueAtTime(380, t0 + 0.55); o2.frequency.setValueAtTime(111, t0); o2.frequency.exponentialRampToValueAtTime(262, t0 + 0.35);
        f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 2.5; env(g, t0, 0.06, 0.55, 0.018); o.connect(f); o2.connect(f); f.connect(g).connect(SND.out); o.start(t0); o2.start(t0); o.stop(t0 + 0.7); o2.stop(t0 + 0.7);
        for (const dt of [0.62, 0.72]) { const t = t0 + dt, k = c.createOscillator(), kg = c.createGain(); k.type = 'triangle'; k.frequency.value = 1800; env(kg, t, 0.002, 0.04, 0.02); k.connect(kg).connect(SND.out); k.start(t); k.stop(t + 0.06); }
      }
    };
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), UF.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), UF.DIR); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', -0.035, 0.11, -0.05, 1.0, 0.22, 0.46, TH); frameBox('stageC', -0.035, 0.12, 0.02, 1.0, 0.24, 0.58, TH);          // 取景框往左挪：整台戏在画面上往右，让开左上角的控制卡
      ufMats(); const T = SX.mat;
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      SX.studio = ufStudio(); place.add(SX.studio);
      SX.fut = ufFuture(); TH.add(SX.fut); SX.fut.visible = false;
      SX.street = ufStreet(); TH.add(SX.street); SX.factory = ufFactory(); TH.add(SX.factory); SX.home = ufHome(); TH.add(SX.home); SX.ruin = ufRuin(); TH.add(SX.ruin);
      for (const g of [SX.street, SX.factory, SX.home, SX.ruin]) g.visible = false;
      // 人
      SX.lu = ufPerson(UF.H * 1.03, { top: 0x5d636d, legs: 0x4a4f58, shirt: 0xf3f1ec, tie: 0x2f4468, lapel: 0x535963, hair: 0x1d1a18, temples: 0x9a9a98, glasses: true, short: true, skin: 0xe2bc98 });          // 陆博士：灰西装、深蓝领带、眼镜、两鬓微白
      SX.host = ufPerson(UF.H * 0.97, { woman: true, top: 0x2f5c63, legs: 0x262a33, shirt: 0xf4f1ea, lapel: 0x295057, hair: 0x18120e, bob: true, skin: 0xeccba8 });          // 主持人：墨绿西装、白衬衫、齐耳短发
      SX.res = ufPerson(0.185, { woman: true, top: 0xd9cfc0, legs: 0x5b6b80, hair: 0x2a1c14, bob: true, shoe: 0xeeeae2 });          // 家里的她：米色毛衣
      SX.vic = ufPerson(0.185, { top: 0x6f8a9e, legs: 0x3d4250, hair: 0x1c1612, short: true, face: 'sad' });          // 废墟里的人
      SX.book = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, 0.004), T.book)); SX.book.visible = false; TH.add(SX.book);
      // 机器人
      SX.sweeper = ufBot(0.165); SX.carrier = ufBot(0.17); SX.botA = ufBot(0.17); SX.botB = ufBot(0.17); SX.rescue = ufBot(0.2, { beacon: true });
      SX.broom = new THREE.Group(); { const st = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.07, 5), T.broom)); st.position.y = 0.035; SX.broom.add(st); const hd = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.008, 0.007), T.broom)); SX.broom.add(hd); } SX.broom.visible = false; TH.add(SX.broom);
      SX.box = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.022, 0.022), T.parcel)); SX.box.visible = false; TH.add(SX.box);
      SX.cart = ufCart(); SX.drone = ufDrone(); SX.cleaner = ufCleaner();
      SX.people = [SX.lu, SX.host, SX.res, SX.vic]; SX.bots = [SX.sweeper, SX.carrier, SX.botA, SX.botB, SX.rescue];
      SX.jobs = ufJobs(); TH.add(SX.jobs); SX.care = ufCare(); TH.add(SX.care); SX.smart = ufSmart(); TH.add(SX.smart); SX.road = ufRoad(); TH.add(SX.road); for (const g of [SX.jobs, SX.care, SX.smart, SX.road]) g.visible = false;
      SX.cashier = ufPerson(0.18, { woman: true, top: 0x5f8a72, legs: 0x2e3440, shirt: 0xf2efe8, hair: 0x2a1c14, bob: true });          // 收银员：绿色工作服
      SX.pilot = ufPerson(0.135, { top: 0xa9bfd6, legs: 0xa9bfd6, shoe: 0x4a525a, hair: 0x1c1612, short: true, face: 'focus' });          // 太空飞行员：白色飞行服
      { const hm = ufMk(0xf4f6f8, 0.35), vm = ufMk(0x9fc8e0, 0.2, { transparent: true, opacity: 0.45 }); const h = ufSolid(new THREE.Mesh(new THREE.SphereGeometry(0.072 * SX.pilot.H, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), hm)); h.position.set(0, 0.012 * SX.pilot.H, -0.012 * SX.pilot.H); h.rotation.x = -0.75; SX.pilot.head.add(h); SX.pilot.mats.push(hm); }          // 头盔、透明面罩
      SX.expert = ufPerson(0.185, { top: 0x3e4f6a, legs: 0x2a2d35, shirt: 0xf2efe8, hair: 0x1c1612, glasses: true, short: true });          // AI 专家
      SX.painter = ufPerson(0.18, { top: 0xc9a14a, legs: 0x3d4a5c, hair: 0x2a1c14, short: true });          // 画画的人：芥末黄的外套
      SX.friendA = ufPerson(0.18, { woman: true, top: 0x8a7aa8, legs: 0x3a3f4a, hair: 0x1c1612, bob: true, face: 'sad' });          // 难过的人
      SX.friendB = ufPerson(0.18, { woman: true, top: 0xd98a6a, legs: 0x3a3f4a, hair: 0x3a2518 });          // 来安慰她的朋友
      SX.bot4 = ufBot(0.17);
      SX.brush = new THREE.Group(); { const st = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0009, 0.0009, 0.026, 5), ufMk(0x7a5a3a))); st.rotation.x = Math.PI / 2; st.position.z = 0.013; SX.brush.add(st); const tip = ufSolid(new THREE.Mesh(new THREE.ConeGeometry(0.0018, 0.006, 6), ufMk(0xd65a4a))); tip.rotation.x = Math.PI / 2; tip.position.z = 0.028; SX.brush.add(tip); } SX.brush.visible = false; TH.add(SX.brush);          // 画笔，笔尖蘸着红
      SX.mini = [ufPerson(0.12, { top: 0x5a6f8a, legs: 0x2e3440, hair: 0x1c1612, short: true }), ufPerson(0.12, { woman: true, top: 0x35507c, legs: 0x262c3e, hair: 0x2a1c14, bob: true }), ufPerson(0.12, { top: 0xb88a6a, legs: 0x4a4f58, hair: 0x9a9a98, short: true })];          // 三个小台子上的人：上班的、学生、在家的老人
      SX.cook5 = ufPerson(0.18, { top: 0xd9cfc0, legs: 0x5b6b80, hair: 0x2a1c14, short: true });          // 厨房里的“你”
      SX.drone5 = ufDrone();
      SX.student = ufPerson(0.175, { top: 0x35507c, legs: 0x262c3e, shirt: 0xf1efe9, hair: 0x1c1612, short: true });          // 路口的学生：校服
      SX.book6 = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, 0.004), ufMk(0x7a3a3a, 0.7))); SX.book6.visible = false; TH.add(SX.book6);
      { const E = (SX.echo = new THREE.Group()); TH.add(E); E.visible = false; SX.echoParts = [];
        const add = (o, x, z, s, yaw) => { const g = new THREE.Group(); g.position.set(x, FUT.h, z); g.rotation.y = yaw; g.add(o); o.scale.multiplyScalar(s); E.add(g); SX.echoParts.push(g); return g; };
        const pod = SX.pod.clone(true); pod.position.set(0, 0.012, 0); pod.traverse((m) => { if (m.isSprite) { m.material = m.material.clone(); m.material.opacity = 0.35; } }); add(pod, 0.165, -0.178, 0.59, 0.35);          // 太空舱（第 3 段）
        const ea = SX.easel.clone(true); ea.position.set(0, 0, 0); ea.rotation.y = 0.4; add(ea, 0.235, -0.087, 0.75, 0);          // 画架（第 4 段）
        const fr = SX.fridge.clone(true); fr.position.set(0, 0, 0); const glowM = SX.slotGlow.map((q) => q.material); fr.traverse((m) => { if (m.isMesh && glowM.includes(m.material)) m.visible = false; }); add(fr, 0.335, -0.033, 0.62, -0.5);          // 智能冰箱（第 5 段）
        SX.echoDrone = ufDrone(); TH.remove(SX.echoDrone); SX.echoDrone.visible = true; SX.echoDrone.position.set(0, 0.16, 0.02); SX.echoParts[2].add(SX.echoDrone);          // 送货的小飞行器停在冰箱上方
        SX.echoBot = ufBot(0.125); SX.echoPainter = ufPerson(0.13, { top: 0xc9a14a, legs: 0x3d4a5c, hair: 0x2a1c14, short: true });          // 街上搬箱子的机器人（第 2 段）、画画的人
        SX.echoBox = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.019, 0.016, 0.016), SX.mat.parcel)); SX.echoBox.visible = false; TH.add(SX.echoBox); }
      SX.futFigs = [SX.echoBot, SX.echoPainter, SX.res, SX.vic, ...SX.bots, SX.cashier, SX.pilot, SX.expert, SX.painter, SX.friendA, SX.friendB, SX.bot4, ...SX.mini, SX.cook5, SX.student];
      SX.all = [SX.lu, SX.host, ...SX.futFigs];
      // 颜色槽：陆博士；机器人；将来被帮到的人
      ACT.bal.mats.push(...SX.lu.mats);
      ACT.chopin.mats.push(T.botS, T.botJ, T.botV, T.eye);
      ACT.folk.mats.push(...SX.res.mats, ...SX.vic.mats, ...SX.cashier.mats, ...SX.painter.mats, ...SX.friendA.mats, ...SX.friendB.mats, ...SX.student.mats, ...SX.cook5.mats);
      ACT.chopin.mats.push(...SX.pilot.mats, ...SX.expert.mats);
      SX.sparks = []; for (let i = 0; i < 24; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOWTEX, color: 0xc4e8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.visible = false; m.renderOrder = 4; TH.add(m); SX.sparks.push(m); }          // 将来的东西长出来那一下：脚下一团冷光
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const ufResetPeople = () => { for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.fade = 1; } for (const o of [SX.book, SX.broom, SX.box, SX.cart, SX.drone, SX.cleaner, SX.vac, ...SX.plates, SX.brush, SX.drone5, SX.parcel5, SX.book6]) o.visible = false; };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); ufResetPeople(); for (const m of SX.sparks) m.visible = false; for (const k in ufHide) ufHide[k](); SX.fut.visible = false; for (const m of [SX.pathM, SX.pathB, SX.pathLit]) m.visible = false; SX.on = null; SP.off.set(-0.6, 1.75, 0.8); SX.vz = null; };
    const KEEP = { p1: [], p2: [], p3: [], p4: [], p5: [], p6: [] };
    const sceneTo = (key) => {          // 换段：演播室和将来那块地一直在，新的一段从上一段停下的样子接着演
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
    const ufFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = ufFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const ufPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };          // 每一段开头：演播室在（第 2 段起点词跳过去时直接在，不重新长一遍）
    const ufTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * F.root.scale.y + dy, 0);
    const ufHand = (F, i, d = 0.022) => { F.hand[i].updateMatrixWorld(true); return toTH(F.hand[i], 0, -d * F.H, 0); };
    const ufArmTo = (F, i, thP, w, pole) => { if (w <= 0.001) return; F.root.updateMatrixWorld(true); const loc = F.spine.worldToLocal(TH.localToWorld(thP.clone())); poseArm(F, i, loc, pole || poseV(i ? 1 : -1, -1, 0), w); };          // 一只手够到台面上的一点
    const ufSitFix = (F, sit) => { if (sit <= 0.001) return; for (const i of [0, 1]) F.shin[i].rotation.x += 1.45 * sit; F.root.position.y = F.baseY - poseLegDrop(F); };          // 坐着：小腿垂下来，脚踩地
    const ufYaw = (F, want, dt) => { const d = ufWrap(want - F.root.rotation.y); F.root.rotation.y = SX.ff ? want : F.root.rotation.y + d * Math.min(1, dt * 6); };
    const ufFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    const ufLookAt = (F, p) => ufWrap(Math.atan2(p.x - F.root.position.x, p.z - F.root.position.z) - F.root.rotation.y);
    // ── 谁在说话：按原文里的说话人标签（Host: / Lu:）分出轮次
    const ufTurns = (key) => {
      if (SX.turns?.[key]) return SX.turns[key]; const ws = PARA_DATA[key].words, out = []; let cur = null;
      ws.forEach((w, i) => { const lab = w.w === 'Host:' ? 'host' : w.w === 'Lu:' ? 'lu' : null; if (lab) { if (cur) out.push(cur); cur = { who: lab, a: null, b: null }; return; } if (w.w === 'Dr' && ws[i + 1]?.w === 'Lu:') return; if (cur && w.e > w.s) { if (cur.a == null) cur.a = w.s; cur.b = w.e; } });
      if (cur) out.push(cur); (SX.turns ||= {})[key] = out; return out;
    };
    const ufSpeaking = (who, T) => ufTurns(CUR).some((q) => q.who === who && q.a != null && T >= q.a - 0.1 && T <= q.b + 0.15);
    // ── 两个人坐着：说话的比划、转向对方；听的手放在腿上、看着说话的人、偶尔点头。g = 这一段的动作 [{who, a, b, pose, look, yaw, nod}]
    const ufSeat = (F, C, other, T, dt, g) => {
      const me = F === SX.lu ? 'lu' : 'host', talk = ufSpeaking(me, T), act = g.filter((q) => q.who === me && T >= q.a && T < q.b);
      F.root.visible = true; F.root.position.x = C.x; F.root.position.z = C.z; F.baseY = STU.h;
      let yaw = C.yaw, pose = { sit: 1, talk: talk ? 0.75 : 0 }, lookP = other.root.position, nod = 0, shake = 0, hand = 0, face = 'smile';
      for (const q of act) { if (q.pose) Object.assign(pose, q.pose); if (q.yaw != null) yaw = C.yaw + q.yaw; if (q.look === 'point') lookP = q.point; if (q.look === 'future') lookP = ufV(FUT.x, 0.05, FUT.z); if (q.look === 'cam') lookP = ufV(F.root.position.x + Math.sin(F.root.rotation.y) * 0.3, 0, 0.6); if (q.point) { F.pointT = q.point; F.pointI = 1; } if (q.nod) nod = Math.max(0, Math.sin((T - q.a) * 7)) * ufWin(T, q.a, q.a + 0.2, q.b - 0.2, q.b); if (q.shake) shake = Math.sin((T - q.a) * 13) * ufWin(T, q.a, q.a + 0.2, q.b - 0.2, q.b); if (q.hand) hand = ufWin(T, q.a, q.a + 0.6, q.b - 0.65, q.b); if (q.face) face = q.face; if (q.look === 'student') lookP = SX.student.root.position; }
      if (hand > 0) { pose.lean = 0.75 * hand; F.root.position.x += (other === SX.host ? 1 : -1) * 0.014 * hand; }
      ufYaw(F, yaw, dt); poseSet(F, pose); F.lookTo = THREE.MathUtils.clamp(ufLookAt(F, lookP) * (lookP === other.root.position ? 0.6 : 0.85), -1.0, 1.0);          // 看对方时头只转一半，脸留给我们
      poseTick(F, SX.t, dt); ufSitFix(F, 1);
      F.neck.rotation.x += 0.16 * nod; F.neck.rotation.y += 0.32 * shake;
      const K = F.pk || {}, H = F.H; F.root.updateMatrixWorld(true);
      const lap = (i) => TH.worldToLocal(F.root.localToWorld(ufV((i ? 1 : -1) * 0.05 * H, 0.53 * H, 0.15 * H)));
      ufArmTo(F, 0, lap(0), 1 - Math.min(1, 1.6 * Math.max(K.talk || 0, K.ask || 0, F.pointI === 0 ? K.point || 0 : 0)), poseV(-1, -0.3, 0));
      ufArmTo(F, 1, lap(1), 1 - Math.min(1, 1.6 * Math.max(K.ask || 0, F.pointI !== 0 ? K.point || 0 : 0, K.raise || 0)), poseV(1, -0.3, 0));
      if (hand > 0.001) { const mid = ufV((LUC.x + HOSTC.x) / 2, STU.h + 0.5 * UF.H + 0.004 * Math.sin(T * 9) * hand, (LUC.z + HOSTC.z) / 2 + 0.02), loc = F.root.worldToLocal(TH.localToWorld(mid.clone())); ufArmTo(F, loc.x > 0 ? 1 : 0, mid, hand, poseV(loc.x > 0 ? 1 : -1, -0.6, 0)); }          // 握手：两只手在两把椅子中间碰到
      ufFace(F, face);
    };
    const ufStudioTick = (T, dt, g) => { ufSeat(SX.lu, LUC, SX.host, T, dt, g); ufSeat(SX.host, HOSTC, SX.lu, T, dt, g); };
    // ── 机器人站着干活
    const ufBotAt = (F, x, z, yaw, pose, dt, k, baseY = FUT.h) => { F.root.visible = k > 0.004; F.root.position.x = x; F.root.position.z = z; F.baseY = baseY; ufYaw(F, yaw, dt); poseSet(F, pose); F.fade = k; };
    const ufGrowK = (T, a, b, c, d) => (c == null ? ufRk(T, a, b) : ufWin(T, a, b, c, d));
    // ── 第 2 段（全部按朗读时间算：停、拨、点词都对得上）
    const G2 = [
      { who: 'host', a: 0.6, b: 2.7, pose: { talk: 0.85 } },          // Dr Lu, thank you for joining us：她朝他伸手致谢
      { who: 'lu', a: 1.7, b: 2.8, nod: true },          // 他点头回礼
      { who: 'host', a: 4.8, b: 7.7, pose: { ask: 0.9, lean: 0.22, talk: 0 } },          // can you tell us…?：摊开双手问
      { who: 'lu', a: 8.6, b: 11.6, yaw: 0.35, look: 'future', point: ufV(FUT.x - 0.04, 0.09, FUT.z), pose: { point: 0.85, talk: 0 } },          // robots working everywhere：他转向将来那一侧，手伸过去
      { who: 'host', a: 12.0, b: 14.0, pose: { ask: 0.9, lean: 0.25, talk: 0 } },          // Can you give us some examples?：她身子前倾，追问
      { who: 'lu', a: 16.8, b: 19.9, yaw: 0.3, look: 'future', point: ufV(FUT.x, 0.06, FUT.z - 0.04), pose: { point: 0.75, talk: 0 } },          // China’s robotics industry
      { who: 'lu', a: 23.3, b: 25.0, yaw: 0.3, look: 'future', point: ufV(FUT.x + 0.02, 0.07, FUT.z - 0.04), pose: { point: 0.7, talk: 0 } },          // service robots
      { who: 'lu', a: 28.4, b: 30.6, yaw: 0.3, look: 'future', point: ufV(FUT.x + 0.03, 0.07, FUT.z), pose: { point: 0.75, talk: 0 } },          // help save lives
      { who: 'host', a: 25.5, b: 27.2, nod: true },
    ];
    // ── 第 1 段：开场——她转过来向我们问好，介绍嘉宾；他点头回礼
    const G1 = [
      { who: 'host', a: 0.2, b: 2.0, yaw: 0.75, look: 'cam', pose: { talk: 0, ask: 0.55 } },          // Good evening, everyone!：转过来向我们张开手
      { who: 'host', a: 4.4, b: 8.0, point: ufV(LUC.x, 0.1, LUC.z), pose: { point: 0.7, talk: 0 } },          // Our guest today is Dr Lu Xingyuan：手掌朝向他
      { who: 'lu', a: 4.5, b: 5.4, nod: true },
      { who: 'host', a: 8.3, b: 10.4, pose: { ask: 0.75, talk: 0, lean: 0.15 } },          // welcome to our show：张开双手欢迎
      { who: 'lu', a: 11.3, b: 12.4, nod: true, face: 'joy' },          // Good evening：点头回礼
      { who: 'lu', a: 12.4, b: 16, face: 'joy' },
    ];
    const ufP1 = (T, dt) => {
      ufStudioTick(T, dt, G1); ufFutureAt(0);
      for (const g of [SX.street, SX.factory, SX.home, SX.ruin]) g.visible = false;
      for (const F of [SX.res, SX.vic, ...SX.bots]) F.root.visible = false;
      for (const o of [SX.book, SX.broom, SX.box, SX.cart, SX.drone, SX.cleaner, SX.vac, ...SX.plates]) o.visible = false;
      ufSparks(T, []);
    };
    const ufSparks = (T, ev) => { SX.sparks.forEach((m, i) => { const e = ev[i]; if (!e) { m.visible = false; return; } const [t, x, y, z, r] = e, k = ufWin(T, t - 0.05, t + 0.12, t + 0.3, t + 0.8); m.visible = k > 0.01; if (!m.visible) return; m.position.set(x, y, z); m.scale.setScalar(r * (0.55 + 0.7 * ufRk(T, t - 0.05, t + 0.8))); m.material.opacity = 0.75 * k; }); };          // 将来的东西从无到有：长出来那一下脚下一团冷光，随即散掉
    const ufFutureAt = (k) => {          // 将来那块地：从书页上铺开，亮起来
      SX.fut.visible = k > 0.003; if (!SX.fut.visible) return; const e = ufSS(k);
      SX.futBase.scale.set(Math.max(0.001, e), Math.max(0.001, ufC(k * 1.6)), Math.max(0.001, e));
      SX.mat.fut.emissiveIntensity = 0.22 * e; SX.futRim.material.opacity = 0.55 * ufRk(k, 0.6, 1); SX.futRim.scale.set(Math.max(0.001, e), 1, Math.max(0.001, e)); SX.futPool.material.opacity = 0.32 * e;
    };
    const ufP2 = (T, dt, own = true) => {
      if (own) ufStudioTick(T, dt, G2);
      for (const F of [SX.res, SX.vic]) F.root.visible = false;
      ufFutureAt(ufRk(T, 5.6, 7.4));          // how life will be different in 50 years：将来那块地从书页上铺开、亮起来
      // 街上：robots working everywhere
      const kS = Math.min(ufRk(T, 9.1, 10.1), 1 - ufRk(T, 16.4, 17.3));
      ufGrowParts(SX.street, kS); SX.streetRoad.visible = kS > 0.003; SX.streetRoad.scale.set(Math.max(0.001, kS), 1, 1);
      const sw = ufGrowK(T, 9.65, 10.05, 16.3, 16.7), ca = ufGrowK(T, 9.85, 10.25, 16.35, 16.75);
      ufBotAt(SX.sweeper, 0.095, -0.03, 0.55, { lean: 0.28 }, dt, sw);
      { const tr = ufTrack([[10.2, 0.16, -0.098], [16.4, 0.37, -0.115]], T); ufBotAt(SX.carrier, tr.x, tr.z, tr.mv ? tr.yaw : 1.4, tr.mv ? { walk: 1, hold: 1 } : { hold: 1 }, dt, ca); }
      { const k = ufGrowK(T, 10.55, 10.9, 16.3, 16.7), x = ufLerp(0.39, 0.2, ufC((T - 10.6) / 6.5)); SX.cart.visible = k > 0.004; SX.cart.position.set(x, FUT.h, -0.125); SX.cart.rotation.y = -Math.PI / 2; SX.cart.scale.set(1, Math.max(0.001, k), 1); }          // 送货小车沿路开过来
      { const k = ufGrowK(T, 10.7, 11.05, 16.2, 16.6), u = ufC((T - 10.7) / 7), x = ufLerp(0.36, 0.0, u), y = 0.19 + 0.01 * Math.sin(SX.t * 2.2); SX.drone.visible = k > 0.004; SX.drone.position.set(x, y, ufLerp(-0.06, -0.16, u)); SX.drone.rotation.y = -Math.PI / 2 + 0.2; SX.drone.scale.setScalar(Math.max(0.001, k)); for (const r of SX.drone.userData.rot) r.rotation.y = SX.t * 40; }          // 天上送包裹的小飞行器
      { const k = ufGrowK(T, 10.8, 11.15, 16.2, 16.5); SX.cleaner.visible = k > 0.004 && SX.b1.visible; SX.cleaner.position.set(0.0 + 0.025 * Math.sin(SX.t * 1.3), FUT.h + 0.06 + 0.035 * Math.sin(SX.t * 0.7), -0.245 + 0.0285 + 0.004); SX.cleaner.scale.setScalar(Math.max(0.001, k)); SX.cleaner.userData.br.rotation.z = 0.3 * Math.sin(SX.t * 9); }          // 楼面上擦玻璃的
      // 工厂：China’s robotics industry is growing fast
      const kF = Math.min(ufRk(T, 16.7, 17.5), 1 - ufRk(T, 20.6, 21.3));
      SX.factory.visible = kF > 0.003; if (SX.factory.visible) {
        ufSpread(SX.facFloor, kF); for (const b of SX.belts) { const q = Math.min(ufRk(T, 17.0, 17.4), 1 - ufRk(T, 20.6, 21.0)); b.visible = q > 0.004; b.scale.set(Math.max(0.001, q), Math.max(0.001, q), 1); }
        SX.mat.belt.map.offset.x = -SX.t * 0.6;
        SX.arms.forEach((a, i) => { const t0 = SX.armT[i], q = Math.min(ufC((T - t0) / 0.28), 1 - ufRk(T, 20.6 + (i % 5) * 0.06, 21.0 + (i % 5) * 0.06)); a.visible = q > 0.004; a.scale.setScalar(1.35 * Math.max(0.001, i < 2 || q < 1 ? ufSS(q) * (1 + 0.18 * Math.sin(ufC(q) * Math.PI)) : 1)); const u = a.userData, p = SX.t * 2.4 + u.ph; u.tur.rotation.y = 0.55 * Math.sin(p); u.sh.rotation.x = 0.75 + 0.18 * Math.sin(2 * p); u.el.rotation.x = 1.35 + 0.25 * Math.sin(2 * p + 1); u.wr.rotation.x = 0.4; });
        SX.boxes.forEach((m) => { const u = m.userData, f = (SX.t * 0.05 + u.off) % 1, x = FAC.x0 + 0.02 + f * (FAC.x1 - FAC.x0 - 0.04); m.position.set(x, FUT.h + 0.037, u.lane ? FAC.zB : FAC.zA); const q = Math.min(ufRk(T, 17.4, 17.8), 1 - ufRk(T, 20.5, 20.8)); m.visible = q > 0.01; m.scale.setScalar(Math.max(0.001, q)); });
      }
      // 家里：make our life easier；service robots；housework
      const kH = Math.min(ufRk(T, 20.7, 21.5), 1 - ufRk(T, 27.35, 28.05));
      SX.home.visible = kH > 0.003; if (SX.home.visible) {
        ufGrowParts(SX.home, kH); ufSpread(SX.homeFloor, kH);
        const rk = Math.min(ufRk(T, 21.25, 21.6), 1 - ufRk(T, 27.3, 27.6));          // 她坐在沙发上看书；make our life easier：放下书，伸个懒腰，笑
        const R = SX.res; R.root.visible = rk > 0.004; R.root.position.set(0.345, 0, -0.178); R.baseY = SX.homeY + 0.002; ufYaw(R, -0.15, dt); const relax = ufWin(T, 21.9, 22.3, 23.2, 23.6);
        poseSet(R, { sit: 1, hold: 0.9 * (1 - relax), cheer: 0.75 * relax, back: 0.4 * relax }); R.lookTo = relax > 0.5 ? 0 : -0.25; poseTick(R, SX.t, dt); ufSitFix(R, 1); R.fade = rk; ufFace(R, relax > 0.3 ? 'joy' : 'smile');
        SX.book.visible = R.root.visible && relax < 0.5; if (SX.book.visible) { const m = ufHand(R, 0, 0.012).lerp(ufHand(R, 1, 0.012), 0.5); SX.book.position.copy(m).add(ufV(0, 0.006, 0)); SX.book.rotation.set(-0.7, R.root.rotation.y, 0, 'YXZ'); SX.book.scale.setScalar(Math.max(0.001, rk)); }
        { const k = Math.min(ufRk(T, 21.2, 21.6), 1 - ufRk(T, 27.3, 27.6)), a = SX.t * 0.9; SX.vac.visible = k > 0.004; SX.vac.position.set(0.17 + 0.13 * Math.cos(a), SX.homeY + 0.001, -0.01 + 0.035 * Math.sin(a)); SX.vac.rotation.y = -a; SX.vac.scale.setScalar(Math.max(0.001, k)); }          // 扫地机器人在地上转圈
        const bk = Math.min(ufRk(T, 23.45, 23.85), 1 - ufRk(T, 27.3, 27.6)), bk2 = Math.min(ufRk(T, 23.75, 24.15), 1 - ufRk(T, 27.35, 27.65)), work = T > 25.45;
        ufBotAt(SX.botA, 0.02, -0.168, Math.PI - 0.35, { hold: work ? 0 : 0.4 }, dt, bk, SX.homeY);          // 洗碗：站在水池前
        ufBotAt(SX.botB, 0.2, -0.152, 0.0, { hold: work ? 0 : 0.4 }, dt, bk2, SX.homeY);          // 叠衣服：站在小桌后面
        // 盘子：洗好一只放进碗架，再拿下一只
        const nW = work ? Math.min(4, Math.floor((T - 25.45) / 0.55)) : 0;
        SX.plates.forEach((p, i) => { p.visible = SX.counter.visible && bk > 0.5; if (!p.visible) return; if (i < nW) { p.position.copy(SX.rackAt).add(ufV(-0.012 + i * 0.006, 0.004, 0)); p.rotation.set(0, 0, Math.PI / 2); } else if (i === nW && work) { const u = ((T - 25.45) % 0.55) / 0.55, at = SX.sinkAt.clone().add(ufV(0.004 * Math.cos(SX.t * 10), 0.006, 0.004 * Math.sin(SX.t * 10))), to = SX.rackAt.clone().add(ufV(-0.012 + i * 0.006, 0.004, 0)); p.position.copy(u < 0.65 ? at : at.lerp(to, ufSS((u - 0.65) / 0.35))); p.rotation.set(0, 0, u < 0.65 ? 0.4 : ufLerp(0.4, Math.PI / 2, ufSS((u - 0.65) / 0.35))); } else { p.position.copy(SX.sinkAt).add(ufV(0.01, -0.006 + i * 0.002, 0.004)); p.rotation.set(0, 0, 0); } });
        // 衣服：拿起一件，对折、再对折，摞到一边
        const nF = work ? Math.min(4, Math.floor((T - 25.45) / 0.5)) : 0, uF = work ? ((T - 25.45) % 0.5) / 0.5 : 0;
        SX.stack.forEach((c, i) => { c.visible = i < nF; }); SX.pile.forEach((c, i) => { c.visible = i >= nF; });
        SX.shirt.visible = work && nF < 4; if (SX.shirt.visible) { const f = ufSS(ufC(uF / 0.7)); SX.shirt.scale.set(1 - 0.5 * f, 1 + f, 1 - 0.3 * f); SX.shirt.material = SX.mat.cloth[(nF + 2) % 4]; }
        const B = SX.botB; if (B.root.visible) { poseTick(B, SX.t, dt); if (work) for (const i of [0, 1]) ufArmTo(B, i, SX.ftable.position.clone().add(ufV((i ? 1 : -1) * (0.022 - 0.01 * ufSS(ufC(uF / 0.7))), 0.058 + 0.01 * Math.sin(uF * Math.PI), 0.008)), 1); }
        const A = SX.botA; if (A.root.visible) { poseTick(A, SX.t, dt); if (work) { ufArmTo(A, 0, SX.sinkAt.clone().add(ufV(0.002, 0.004, 0.006)), 1); ufArmTo(A, 1, SX.sinkAt.clone().add(ufV(0.012 + 0.004 * Math.cos(SX.t * 10), 0.008, 0.006 + 0.004 * Math.sin(SX.t * 10))), 1); } }
      } else { SX.res.root.visible = false; SX.botA.root.visible = SX.botB.root.visible = false; SX.vac.visible = false; SX.book.visible = false; for (const p of SX.plates) p.visible = false; }
      // 灾难：先有灾难（废墟、地震、起火），救援机器人再来（when disasters and emergencies happen）
      const kR = ufRk(T, 27.6, 28.3);
      SX.ruin.visible = kR > 0.003; if (SX.ruin.visible) {
        ufGrowParts(SX.ruin, kR); { const q = ufRk(T, 27.5, 28.1); SX.ruFloor.visible = q > 0.003; SX.ruFloor.scale.set(Math.max(0.001, 0.27 * ufSS(q)), Math.max(0.001, 0.2 * ufSS(q)), 1); }
        for (const b of SX.blocks) { const q = Math.max(0.001, ufSS(ufC((kR - b.userData.a) / 0.4))); b.visible = q > 0.004; b.scale.set(1.3 * q, 0.7 * q, q); }
        const shake = ufWin(T, 28.25, 28.35, 28.55, 28.8); SX.ruin.position.x = shake * 0.0025 * Math.sin(SX.t * 55);          // 地震：整块地抖一下
        { const f = ufRk(T, 28.3, 28.7), c = SX.chunk; c.visible = kR > 0.5; c.position.set(ufLerp(0.17, 0.19, f), ufLerp(FUT.h + 0.13, FUT.h + 0.006, f * f), ufLerp(-0.235, -0.175, f)); c.rotation.set(f * 1.3, 0.3, f * 0.9); }          // 后墙顶上一块砸下来
        SX.dust.forEach((m, i) => { const u = ufC((T - 28.6 - i * 0.03) / 1.1); m.visible = u > 0 && u < 1; if (!m.visible) return; const a = i * 0.8; m.position.set(0.19 + Math.cos(a) * 0.05 * u, FUT.h + 0.01 + 0.02 * u, -0.175 + Math.sin(a) * 0.03 * u); m.scale.setScalar(0.008 + 0.018 * u); m.material.opacity = 0.55 * (1 - u); });
        const fk = ufRk(T, 28.4, 29.0); SX.flames.forEach((f, i) => { f.visible = fk > 0.01; f.scale.setScalar(Math.max(0.001, fk)); for (const c of f.userData.c) { const u = c.userData, w = Math.sin(SX.t * u.fq + u.ph); c.scale.set(1 - 0.12 * w, 0.8 + 0.35 * (0.5 + 0.5 * Math.sin(SX.t * u.fq * 1.3 + u.ph * 2)), 1 - 0.12 * w); c.rotation.set(0.18 * Math.sin(SX.t * 5 + u.ph), 0, 0.22 * Math.sin(SX.t * 6.3 + u.ph)); } });
        SX.fireHalo.material.opacity = 0.45 * fk * (0.85 + 0.15 * Math.sin(SX.t * 11)); SX.fireHalo2.material.opacity = 0.35 * fk * (0.85 + 0.15 * Math.sin(SX.t * 9));
        SX.smoke.forEach((m, i) => { const u = ((SX.t * 0.25 + i / SX.smoke.length) % 1); const src = i % 2 ? [0.275, -0.205] : [0.17, -0.205]; m.visible = fk > 0.05; m.position.set(src[0] + 0.02 * Math.sin(u * 5 + i), FUT.h + 0.06 + u * 0.08, src[1] - u * 0.03); m.scale.setScalar(0.03 + u * 0.05); m.material.opacity = 0.5 * fk * Math.sin(u * Math.PI); });
        // 挡门的板：靠在门口 → 救援机器人抬起来 → 放到右边地上
        // 挡门的板：靠在门口 → 救援机器人抓住，往自己那边掀开一道缝、托住 → 人从缝里走出来、到了安全处 → 机器人把板放倒在右边地上
        const open = ufRk(T, 29.45, 29.95), put = ufRk(T, 31.1, 31.6), sl = SX.slab, p0 = ufV(RU.door[0], FUT.h + 0.04, RU.door[1] + 0.022), p1 = ufV(0.243, FUT.h + 0.052, -0.072), p2 = ufV(0.33, FUT.h + 0.006, -0.02);
        sl.visible = kR > 0.4; sl.position.copy(p0).lerp(p1, open).lerp(p2, put); sl.rotation.set(ufLerp(ufLerp(-0.28, -0.08, open), -Math.PI / 2, put), ufLerp(0, -0.6, open) * (1 - put), 0);
        // 废墙后面的人：蹲着挥手呼救；缝一开，猫着腰从左边钻出来，走到前面安全的地方，再回头看
        const V = SX.vic, vk = ufRk(T, 27.9, 28.3); V.root.visible = vk > 0.004; V.fade = vk;
        { const tr = ufTrack([[0, 0.19, -0.15], [29.95, 0.19, -0.15], [30.25, 0.178, -0.1], [30.95, 0.11, 0.03]], T); V.root.position.set(tr.x, 0, tr.z); V.baseY = FUT.h;
          ufYaw(V, tr.mv ? tr.yaw : T > 30.95 ? 1.75 : 0.2, dt); const duck = ufWin(T, 29.95, 30.0, 30.25, 30.4);
          poseSet(V, tr.mv ? { walk: 1, lean: 0.5 * duck, crouch: 0.25 * duck } : T < 29.95 ? { crouch: 0.85, raise: 0.85 + 0.15 * Math.sin(SX.t * 8), up: 0.25 } : { }); poseTick(V, SX.t, dt);
          ufFace(V, T < 30.2 ? 'sad' : T < 30.95 ? 'surprise' : 'smile'); }
        // 救援机器人：读到 help 从右边快步进来（头顶红灯闪）→ 两手抓住板、掀开托住 → 人出来以后把板放倒 → 转向那个人
        const Rb = SX.rescue, rk2 = ufRk(T, 28.45, 28.75); Rb.root.visible = rk2 > 0.004; Rb.fade = rk2;
        { const tr = ufTrack([[28.5, 0.43, -0.02], [29.2, 0.29, -0.045]], T); Rb.root.position.set(tr.x, 0, tr.z); Rb.baseY = FUT.h; ufYaw(Rb, tr.mv ? tr.yaw : T < 31.65 ? -1.9 : -2.5, dt); poseSet(Rb, tr.mv ? { walk: 1.2 } : { lean: 0.2 * open * (1 - put), crouch: 0.3 * put * (1 - ufRk(T, 31.6, 31.9)) }); poseTick(Rb, SX.t, dt);
          const grip = T >= 29.2 && T < 31.8 ? ufWin(T, 29.2, 29.45, 31.55, 31.75) : 0; if (grip > 0.001 && sl.visible) { sl.updateMatrixWorld(true); for (const i of [0, 1]) ufArmTo(Rb, i, toTH(sl, 0.024, (i ? 1 : -1) * 0.022, 0.0), grip, poseV(i ? 1 : -1, -0.6, 0)); } }
        SX.mat.beacon.emissiveIntensity = T > 28.5 ? 1.6 * (0.5 + 0.5 * Math.sign(Math.sin(SX.t * 9))) : 0;          // 红色警灯一闪一闪
      } else { SX.vic.root.visible = false; SX.rescue.root.visible = false; SX.mat.beacon.emissiveIntensity = 0; }
      // 街上的人形机器人：扫地、搬箱子
      { const F = SX.sweeper; if (F.root.visible) { poseTick(F, SX.t, dt); const H = F.H, sw2 = Math.sin(SX.t * 5), yw = F.root.rotation.y, fw = ufV(Math.sin(yw), 0, Math.cos(yw)), sd = ufV(Math.cos(yw), 0, -Math.sin(yw));          // 扫地：两手一上一下握着扫帚，扫帚头在身前左右扫
          const base = F.root.position.clone(), head = base.clone().addScaledVector(fw, 0.06).addScaledVector(sd, 0.03 * sw2).setY(FUT.h + 0.004), top = base.clone().addScaledVector(fw, 0.012).addScaledVector(sd, -0.01).setY(FUT.h + 0.5 * H + 0.2 * H), dir = top.clone().sub(head), L = dir.length(); dir.normalize();
          ufArmTo(F, 1, top.clone(), 1); ufArmTo(F, 0, head.clone().lerp(top, 0.62), 1);
          const br = SX.broom, k = F.fade; br.visible = k > 0.05; br.position.copy(head); br.quaternion.setFromUnitVectors(ufV(0, 1, 0), dir); br.children[0].scale.set(1, L / 0.07, 1); br.children[0].position.y = L / 2; br.scale.setScalar(Math.max(0.001, k)); } else SX.broom.visible = false; }
      { const F = SX.carrier; if (F.root.visible) { poseTick(F, SX.t, dt); const b = SX.box; b.visible = F.fade > 0.05; b.position.copy(ufHand(F, 0, 0.01).lerp(ufHand(F, 1, 0.01), 0.5)).add(ufV(0, 0.008, 0)); b.rotation.y = F.root.rotation.y; b.scale.setScalar(Math.max(0.001, F.fade)); } else SX.box.visible = false; }
      for (const F of [SX.sweeper, SX.carrier, SX.botA, SX.botB, SX.rescue, SX.res, SX.vic]) if (!F.root.visible) F.fade = 0;
      if (!SX.ev2) { const A = SX.arms.map((a, i) => [SX.armT[i], a.position.x, 0.05, a.position.z, 0.07]); SX.ev2 = [[6.0, FUT.x, 0.03, FUT.z, 0.42], [9.65, 0.095, 0.06, -0.03, 0.11], [9.85, 0.16, 0.06, -0.098, 0.11], [10.55, 0.39, 0.03, -0.125, 0.08], [10.7, 0.36, 0.19, -0.06, 0.08], [10.8, 0.0, 0.07, -0.21, 0.06], ...A, [21.2, 0.3, 0.012, -0.01, 0.07], [23.45, 0.02, 0.07, -0.168, 0.11], [23.75, 0.2, 0.07, -0.152, 0.11]]; }
      if (own) ufSparks(T, SX.ev2);
    };
    // ════ 第 3–6 段的东西（都长在将来那块地上，坐标是台面坐标）════
    const ufMk = (c, r = 0.7, e = {}) => ufFg(M(c, r, e));
    const ufBox = (w, h, d, mat, g, x, y, z) => { const m = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); g.add(m); return m; };
    const ufCyl = (r0, r1, h, mat, g, x, y, z, n = 16) => { const m = ufSolid(new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), mat)); m.position.set(x, y, z); g.add(m); return m; };
    const ufScrTex = (kind) => canvasTex(256, 176, (x, w, h) => {          // 屏幕上的画：网络（AI）、曲线、几行字块
      x.fillStyle = '#16233a'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,220,255,0.85)'; x.fillStyle = 'rgba(170,230,255,0.95)'; x.lineWidth = 3;
      if (kind === 'net') { const P = [[40, 40], [40, 88], [40, 136], [128, 30], [128, 70], [128, 108], [128, 148], [216, 64], [216, 116]]; for (const a of [0, 1, 2]) for (const b of [3, 4, 5, 6]) { x.beginPath(); x.moveTo(...P[a]); x.lineTo(...P[b]); x.stroke(); } for (const a of [3, 4, 5, 6]) for (const b of [7, 8]) { x.beginPath(); x.moveTo(...P[a]); x.lineTo(...P[b]); x.stroke(); } for (const p of P) { x.beginPath(); x.arc(p[0], p[1], 9, 0, 7); x.fill(); } }
      else if (kind === 'chart') { x.beginPath(); for (let i = 0; i <= 12; i++) { const px = 20 + i * 18, py = 140 - i * 7 - 18 * Math.sin(i * 1.3); if (i) x.lineTo(px, py); else x.moveTo(px, py); } x.stroke(); for (let i = 0; i < 6; i++) x.fillRect(24 + i * 36, 160 - (20 + i * 12), 18, 20 + i * 12); }
      else { for (let i = 0; i < 7; i++) x.fillRect(22, 22 + i * 20, 60 + ((i * 53) % 150), 8); }
    });
    // 第 3 段：今天的收银台（会消失）；太空飞船的驾驶舱、AI 专家的工作台（将来更有挑战的工作）
    const CHECKOUT = { x: -0.049, y: -0.018, z: 0.154 };          // 收银员站在演播室圆台右前方的书页上
    const ufCheckoutAt = (x, y, z) => ufV(CHECKOUT.x + x, CHECKOUT.y + y, CHECKOUT.z + z);
    const ufJobs = () => {
      const g = new THREE.Group(), y0 = FUT.h, cM = ufMk(0xd5dadd, 0.5), dark = ufMk(0x3a3f46, 0.5), wood = ufMk(0xc6ab84, 0.75);
      const shop = (SX.shop = new THREE.Group()); shop.position.copy(ufCheckoutAt(0, 0, 0)); g.add(shop);
      ufBox(0.12, 0.045, 0.036, cM, shop, 0, 0.0225, 0.04);
      ufBox(0.08, 0.003, 0.026, dark, shop, -0.015, 0.0465, 0.04);
      ufBox(0.022, 0.016, 0.02, dark, shop, 0.045, 0.053, 0.038);
      ufBox(0.003, 0.02, 0.003, dark, shop, 0.045, 0.07, 0.033);
      ufBox(0.024, 0.016, 0.003, ufMk(0x9fd8f0, 0.4, { emissive: 0x7fc8f0, emissiveIntensity: 0.4 }), shop, 0.045, 0.084, 0.033);
      [[-0.05, 0xd8a24a], [-0.032, 0xb0c46a], [-0.014, 0xe2e0d8], [0.002, 0x8fb0c8]].forEach(([x, col], i) => {
        if (i % 2) ufCyl(0.006, 0.006, 0.014, ufMk(col), shop, x, 0.055, 0.04, 10);
        else ufBox(0.012, 0.012, 0.012, ufMk(col), shop, x, 0.054, 0.04);
      });
      ufBox(0.15, 0.1, 0.026, wood, shop, 0.014, 0.05, -0.045);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) ufBox(0.013, 0.016, 0.012, ufMk([0xc98a6a, 0xd8c27a, 0x8aa6c0, 0x9fbf8a, 0xe0d6c8, 0xb08ab0][(i + r) % 6]), shop, -0.046 + i * 0.024, 0.02 + r * 0.03, -0.028);
      SX.pod = new THREE.Group(); SX.pod.position.set(0.085, y0, -0.15); g.add(SX.pod);
      { const p = (SX.podIn = new THREE.Group()); SX.pod.add(p); const shell = ufMk(0xeef1f3, 0.4, { side: THREE.DoubleSide });
        const d = ufSolid(new THREE.Mesh(new THREE.SphereGeometry(0.072, 28, 14, Math.PI, Math.PI, 0, Math.PI / 2), shell)); d.position.y = 0.012; d.scale.set(1, 1.85, 1); p.add(d);          // 驾驶舱：后半个罩子，前面敞开看得见里面
        const rim = ufSolid(new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.004, 8, 40, Math.PI), dark)); rim.position.y = 0.012; rim.scale.set(1, 1.85, 1); p.add(rim);
        ufCyl(0.074, 0.07, 0.014, shell, p, 0, 0.006, 0, 32);
        const seat = new THREE.Group(); seat.position.set(0, 0.014, -0.012); p.add(seat); ufBox(0.034, 0.006, 0.03, dark, seat, 0, 0.026, 0); ufBox(0.034, 0.04, 0.006, dark, seat, 0, 0.046, -0.016).rotation.x = -0.25;
        const con = new THREE.Group(); con.position.set(0, 0.05, 0.05); con.rotation.x = -0.6; p.add(con); ufBox(0.06, 0.004, 0.022, dark, con, 0, 0, 0); for (let i = 0; i < 5; i++) ufBox(0.006, 0.002, 0.005, ufMk([0x8fdcff, 0xffd27a, 0x8fdcff, 0xa8f0c0, 0x8fdcff][i], 0.4, { emissive: [0x6fc8ff, 0xffb84a, 0x6fc8ff, 0x7fe0a0, 0x6fc8ff][i], emissiveIntensity: 0.9 }), con, -0.022 + i * 0.011, 0.003, 0.002);
        const noz = ufCyl(0.018, 0.024, 0.02, dark, p, 0, 0.05, -0.088, 18); noz.rotation.x = Math.PI / 2;
        SX.podGlow = glowHalo(0.06, 0xbfe6ff, 0.0); SX.podGlow.position.set(0, -0.005, 0); SX.pod.add(SX.podGlow); SX.seatAt = seat; SX.conAt = con; }
      SX.lab = new THREE.Group(); SX.lab.position.set(0.335, y0, -0.13); SX.lab.rotation.y = -0.35; g.add(SX.lab);
      { const L = SX.lab, frame = dark; ufBox(0.12, 0.004, 0.045, wood, L, 0, 0.05, 0.012); for (const [x, z] of [[-0.055, -0.006], [0.055, -0.006], [-0.055, 0.03], [0.055, 0.03]]) ufBox(0.003, 0.05, 0.003, frame, L, x, 0.025, z); ufBox(0.04, 0.002, 0.013, dark, L, 0, 0.053, 0.022);
        SX.scrM = []; [['chart', -0.056, 0.45], ['net', 0, 0], ['code', 0.056, -0.45]].forEach(([k, x, ry]) => { const s = new THREE.Group(); s.position.set(x, 0.09, -0.004 + Math.abs(x) * 0.25); s.rotation.y = ry; L.add(s); ufBox(0.054, 0.038, 0.003, frame, s, 0, 0, 0); const m = ufMk(0xffffff, 0.5, { map: ufScrTex(k), emissive: 0xffffff, emissiveMap: ufScrTex(k), emissiveIntensity: 0.15 }); SX.scrM.push(m); const f = ufSolid(new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.034), m), false); f.position.z = 0.0017; s.add(f); ufBox(0.003, 0.04, 0.003, frame, s, 0, -0.02, -0.003); }); }          // 三块大屏：曲线、神经网络、代码
      return g;
    };
    // 第 4 段：画画的人、长椅上一个难过的人和来安慰他的朋友、走过来的机器人
    const ufCare = () => {
      const g = new THREE.Group(), y0 = FUT.h, wood = ufMk(0x9a7a58, 0.7);
      const ea = (SX.easel = new THREE.Group()); ea.position.set(0.05, y0, -0.15); ea.rotation.y = 0.75; g.add(ea);
      for (const [x, z, rz, rx] of [[-0.018, 0.006, 0.12, -0.12], [0.018, 0.006, -0.12, -0.12], [0, -0.02, 0, 0.32]]) { const l = ufBox(0.004, 0.11, 0.004, wood, ea, x, 0.053, z); l.rotation.set(rx, 0, rz); }
      const cv = (SX.canvas = new THREE.Group()); cv.position.set(0, 0.075, 0.012); cv.rotation.x = -0.14; ea.add(cv); ufBox(0.064, 0.05, 0.004, ufMk(0xf6f3ea, 0.8), cv, 0, 0, 0); ufBox(0.068, 0.004, 0.012, wood, cv, 0, -0.027, 0.004);
      { const tx = canvasTex(256, 200, (x, w, h) => { const sky = x.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#8ec5e8'); sky.addColorStop(1, '#f2d9a8'); x.fillStyle = sky; x.fillRect(0, 0, w, h); x.fillStyle = '#f2b13a'; x.beginPath(); x.arc(178, 62, 26, 0, 7); x.fill(); x.fillStyle = '#6f9e5a'; x.beginPath(); x.moveTo(0, 150); x.quadraticCurveTo(70, 90, 140, 140); x.quadraticCurveTo(200, 170, 256, 120); x.lineTo(256, 200); x.lineTo(0, 200); x.fill(); x.fillStyle = '#d65a4a'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(20 + i * 26, 178 - (i % 3) * 6, 6, 0, 7); x.fill(); } });
        const geo = new THREE.PlaneGeometry(0.06, 0.046); geo.translate(0.03, 0, 0); const pm = ufMk(0xffffff, 0.8, { map: tx }); SX.paint = ufSolid(new THREE.Mesh(geo, pm), false); SX.paint.position.set(-0.03, 0, 0.0022); cv.add(SX.paint); }          // 画上去的：天、太阳、山坡、一排小花（从左往右一笔笔画出来）
      const bench = (SX.bench = new THREE.Group()); bench.position.set(0.31, y0, -0.15); bench.rotation.y = -0.25; g.add(bench); const sy = 0.245 * 0.18; ufBox(0.1, 0.006, 0.03, wood, bench, 0, sy - 0.003, 0); ufBox(0.1, 0.022, 0.004, wood, bench, 0, sy + 0.016, -0.014); for (const x of [-0.044, 0.044]) for (const z of [-0.01, 0.01]) ufBox(0.004, sy - 0.006, 0.004, wood, bench, x, (sy - 0.006) / 2, z);
      SX.benchY = y0 + sy;
      return g;
    };
    // 第 5 段：工作、学习、生活三个小台子（各有一团 AI 的小光）；厨房里的智能冰箱、送货的小飞行器
    const ufSmart = () => {
      const g = new THREE.Group(), y0 = FUT.h, light = ufMk(0xe6eaed, 0.6), dark = ufMk(0x3a3f46, 0.5), wood = ufMk(0xc6ab84, 0.75), orbM = ufMk(0xe8fbff, 0.3, { emissive: 0x8fdcff, emissiveIntensity: 1.3 });
      SX.vig = [0.05, 0.195, 0.34].map((x, i) => { const v = new THREE.Group(); v.position.set(x, y0, -0.17); g.add(v); ufCyl(0.058, 0.062, 0.01, light, v, 0, 0.005, 0, 32);
        if (i === 0) { ufBox(0.05, 0.003, 0.028, wood, v, 0.0, 0.04, -0.005); for (const s of [-1, 1]) ufBox(0.003, 0.03, 0.024, wood, v, s * 0.022, 0.025, -0.005); ufBox(0.024, 0.002, 0.016, dark, v, 0.004, 0.042, -0.002); const sc = ufBox(0.024, 0.016, 0.002, ufMk(0xb8e4f6, 0.4, { emissive: 0x8fd0f0, emissiveIntensity: 0.6 }), v, 0.004, 0.051, -0.011); sc.rotation.x = -0.2; }          // 工作：书桌、笔记本电脑
        if (i === 1) { ufBox(0.05, 0.003, 0.028, wood, v, 0.0, 0.04, -0.005); for (const s of [-1, 1]) ufBox(0.003, 0.03, 0.024, wood, v, s * 0.022, 0.025, -0.005); ufBox(0.018, 0.004, 0.013, ufMk(0xc23a3a, 0.7), v, -0.012, 0.043, 0.0); const tb = ufBox(0.016, 0.001, 0.012, ufMk(0xb8e4f6, 0.4, { emissive: 0x8fd0f0, emissiveIntensity: 0.6 }), v, 0.012, 0.0425, 0.0); tb.rotation.x = -0.1; }          // 学习：书、平板
        if (i === 2) { ufBox(0.05, 0.016, 0.022, ufMk(0x8a9aa8, 0.85), v, 0.0, 0.018, -0.012); ufBox(0.05, 0.02, 0.006, ufMk(0x8a9aa8, 0.85), v, 0.0, 0.034, -0.022); ufCyl(0.0015, 0.0015, 0.05, dark, v, 0.034, 0.03, -0.018, 6); ufCyl(0.008, 0.011, 0.01, ufMk(0xfff0d8, 0.5, { emissive: 0xffe0b0, emissiveIntensity: 0.6 }), v, 0.034, 0.058, -0.018, 12); }          // 生活：小沙发、一盏灯
        const orb = ufSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0065, 14, 10), orbM), false); orb.position.set(-0.03, 0.075, 0.006); v.add(orb); const h = glowHalo(0.03, 0xbfe6ff, 0.0); h.userData.flat = true; orb.add(h); v.userData = { orb, halo: h }; return v; });
      const kit = (SX.kitchen = new THREE.Group()); g.add(kit);
      SX.kitFloor = ufFlat(0.32, 0.2, envM(0xffffff, 0.9, { map: canvasTex(320, 200, (x, w, h) => { x.fillStyle = '#dcdcd6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,150,140,0.5)'; x.lineWidth = 2; for (let i = 0; i <= w; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j <= h; j += 32) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); } }) }), y0 + 0.003, 0.19, -0.14); SX.kitFloor.userData.floor = true; kit.add(SX.kitFloor);
      { const c = new THREE.Group(); ufBox(0.12, 0.05, 0.04, light, c, 0.1, y0 + 0.028, -0.212); ufBox(0.124, 0.004, 0.044, ufMk(0x9aa3ab, 0.4), c, 0.1, y0 + 0.055, -0.212); ufPart(c, 0.05, kit); }          // 操作台
      const fr = (SX.fridge = new THREE.Group()); fr.position.set(0.245, y0 + 0.003, -0.205); kit.add(fr); fr.userData.a = 0.0;
      { const body = ufMk(0xeef1f3, 0.4), inner = ufMk(0xdfe6ea, 0.6), W = 0.08, Hh = 0.16, D = 0.06;
        ufBox(W, Hh, 0.004, body, fr, 0, Hh / 2, -D / 2); for (const s of [-1, 1]) ufBox(0.004, Hh, D, body, fr, s * (W / 2 - 0.002), Hh / 2, 0); ufBox(W, 0.004, D, body, fr, 0, 0.002, 0); ufBox(W, 0.004, D, body, fr, 0, Hh - 0.002, 0);
        SX.shelfY = [0.035, 0.075, 0.115]; for (const y of SX.shelfY) ufBox(W - 0.008, 0.003, D - 0.006, inner, fr, 0, y - 0.003, 0.001);          // 冰箱打开着：三层隔板
        const door = (SX.fDoor = new THREE.Group()); door.position.set(W / 2, 0, D / 2); fr.add(door); ufBox(W, Hh, 0.006, body, door, -W / 2, Hh / 2, 0.003); door.rotation.y = 1.75; ufBox(0.004, 0.06, 0.006, ufMk(0x9aa3ab, 0.4), door, -W + 0.008, Hh / 2, 0.009);
        SX.orderRed = new THREE.Color(0xd42a2e); SX.panelM = ufMk(0x2a3442, 0.4, { emissive: 0x7fc8f0, emissiveIntensity: 0.35 }); SX.orderScreen = ufBox(0.05, 0.016, 0.003, SX.panelM, fr, 0, Hh + 0.012, -D / 2 + 0.01); ufBox(0.004, 0.012, 0.004, body, fr, 0, Hh + 0.002, -D / 2 + 0.01);          // 冰箱顶上的小屏（下单时一闪）
        SX.items = []; [[0, 0, 0xe8e4da, 'bottle'], [0, 1, 0xd8423a, 'apple'], [0, 2, 0xf2e6c4, 'egg'], [1, 0, 0x9fbf6a, 'veg'], [1, 1, 0xf0d070, 'cheese'], [1, 2, 0xe0a060, 'box'], [2, 0, 0xd8423a, 'apple'], [2, 1, 0xe8e4da, 'bottle']].forEach(([r, c2, col, k]) => { const x = -0.022 + c2 * 0.022, y = SX.shelfY[r], m = k === 'bottle' ? ufCyl(0.0055, 0.0055, 0.026, ufMk(col, 0.4), fr, x, y + 0.013, 0.004, 10) : k === 'apple' ? ufSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0075, 12, 10), ufMk(col, 0.5))) : ufBox(0.016, 0.012, 0.014, ufMk(col, 0.7), fr, x, y + 0.006, 0.004); if (k === 'apple') { m.position.set(x, y + 0.0075, 0.004); fr.add(m); } SX.items.push(m); });
        SX.gone = [1, 4, 5]; SX.slotGlow = SX.gone.map((i) => { const it = SX.items[i], q = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.018), M(0x9fdcff, 0.4, { emissive: 0x5fc0ff, emissiveIntensity: 1.2, transparent: true, opacity: 0, depthWrite: false })); q.position.set(it.position.x, it.position.y, 0.026); q.raycast = () => {}; q.userData.noFrame = true; q.userData.noOutline = true; fr.add(q); return q; }); }          // 快用完的那几格：空了以后亮一圈冷光
      SX.parcel5 = ufSolid(new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.014, 0.018), SX.mat.parcel)); SX.parcel5.visible = false; g.add(SX.parcel5);
      return g;
    };
    // 第 6 段：从演播室那一侧一直通到将来那块地的路，路口岔出另一条；学生
    const ufRibbon = (pts, w, mat, y = 0.0022) => {
      const curve = new THREE.CatmullRomCurve3(pts), N = 60, pos = [], idx = [], uv = [];
      for (let i = 0; i <= N; i++) { const t = i / N, p = curve.getPoint(t), tg = curve.getTangent(t), sx = tg.z, sz = -tg.x, L = Math.hypot(sx, sz) || 1, hw = (w / 2) * (1 - 0.35 * t * t); const hy = SX.futBase ? SX.futBase.heightAt(p.x - FUT.x, p.z - FUT.z) : 0; for (const s of [-1, 1]) { pos.push(p.x + (s * hw * sx) / L, y + hy, p.z + (s * hw * sz) / L); uv.push(s < 0 ? 0 : 1, t * 14); } if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.userData.N = N; m.userData.curve = curve; m.userData.flat = true; return m;
    };
    const ufDraw = (m, k) => { m.visible = k > 0.003; m.geometry.setDrawRange(0, Math.round(m.userData.N * ufC(k)) * 6); };
    const FORK = ufV(-0.035, 0, 0.13);
    const ufRoad = () => {
      const g = new THREE.Group(), stone = canvasTex(64, 128, (x, w, h) => { x.fillStyle = '#c9c2b4'; x.fillRect(0, 0, w, h); x.fillStyle = '#8f877a'; x.fillRect(0, 0, 6, h); x.fillRect(w - 6, 0, 6, h); x.strokeStyle = 'rgba(110,100,88,0.55)'; x.lineWidth = 2; for (let y = 0; y < h; y += 32) { x.beginPath(); x.moveTo(6, y); x.lineTo(w - 6, y); x.stroke(); x.beginPath(); x.moveTo(w / 2 + ((y / 32) % 2 ? 10 : -10), y); x.lineTo(w / 2 + ((y / 32) % 2 ? 10 : -10), y + 32); x.stroke(); } }); stone.wrapS = stone.wrapT = THREE.RepeatWrapping;          // 石板路：两边一道深色的边
      SX.pathM = ufRibbon([ufV(-0.105, 0, 0.13), FORK, ufV(0.035, 0, 0.1), ufV(0.1, 0, 0.03), ufV(0.15, 0, -0.04), ufV(0.19, 0, -0.1)], 0.04, ufFg(M(0xffffff, 0.9, { map: stone }))); g.add(SX.pathM);          // 主路：从今天（演播室这一侧）通到将来
      SX.pathB = ufRibbon([FORK, ufV(0.03, 0, 0.165), ufV(0.1, 0, 0.19), ufV(0.15, 0, 0.2)], 0.034, envM(0xffffff, 0.9, { map: stone })); g.add(SX.pathB);          // 路口岔出的另一条：往前面去，越走越淡
      SX.pathLit = ufRibbon([FORK, ufV(0.035, 0, 0.1), ufV(0.1, 0, 0.03), ufV(0.15, 0, -0.04), ufV(0.19, 0, -0.1)], 0.026, M(0x9fdcff, 0.4, { emissive: 0x6fcaff, emissiveIntensity: 1.6 }), 0.0036); g.add(SX.pathLit);          // 他迈出一步，路从脚下一路亮到将来那一侧
      return g;
    };
    // ── 小飞行器的嗡嗡声：只在它飞来那一下
    const ufBuzz = () => { if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02, o = c.createOscillator(), o2 = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'sawtooth'; o.frequency.value = 180; o2.frequency.value = 183; lfo.frequency.value = 24; lg.gain.value = 12; lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.2; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.016, t0 + 0.4); g.gain.setValueAtTime(0.016, t0 + 1.0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.6); o.connect(f); o2.connect(f); f.connect(g).connect(SND.out); for (const q of [o, o2, lfo]) { q.start(t0); q.stop(t0 + 1.7); } };
    // ── 换段：上一段停下的样子留着，等这一段要开始用将来那块地时，依次沉回书里
    const ufHide = {
      p2: () => { for (const g of [SX.street, SX.factory, SX.home, SX.ruin]) g.visible = false; for (const F of [SX.res, SX.vic, ...SX.bots]) F.root.visible = false; for (const o of [SX.book, SX.broom, SX.box, SX.cart, SX.drone, SX.cleaner, SX.vac, ...SX.plates]) o.visible = false; },
      p3: () => { SX.jobs.visible = false; for (const F of [SX.cashier, SX.pilot, SX.expert]) F.root.visible = false; },
      p4: () => { SX.care.visible = false; for (const F of [SX.painter, SX.friendA, SX.friendB, SX.bot4]) F.root.visible = false; SX.brush.visible = false; },
      p5: () => { SX.smart.visible = false; for (const F of [SX.cook5, ...SX.mini]) F.root.visible = false; SX.drone5.visible = false; SX.parcel5.visible = false; },
      p6: () => { SX.road.visible = false; SX.student.root.visible = false; SX.book6.visible = false; SX.echo.visible = false; SX.echoBot.root.visible = false; SX.echoPainter.root.visible = false; SX.echoBox.visible = false; },
    };
    const ufGroups = { p2: () => [SX.street, SX.factory, SX.home, SX.ruin], p3: () => [SX.jobs], p4: () => [SX.care], p5: () => [SX.smart], p6: () => [SX.road] };
    const ufFigs = { p2: () => [SX.res, SX.vic, ...SX.bots], p3: () => [SX.cashier, SX.pilot, SX.expert], p4: () => [SX.painter, SX.friendA, SX.friendB, SX.bot4], p5: () => [SX.cook5, ...SX.mini], p6: () => [SX.student, SX.echoBot, SX.echoPainter] };
    const ufProps = { p2: () => [SX.book, SX.broom, SX.box, SX.cart, SX.drone, SX.cleaner, SX.vac, ...SX.plates], p3: () => [], p4: () => [SX.brush], p5: () => [SX.drone5], p6: () => [SX.book6] };
    const UFEND = { p2: 33.0, p3: 16.2, p4: 14.6, p5: 16.4, p6: 18 };
    const ufCarry = (prev, T, dt, a, b) => {
      const k = 1 - ufRk(T, a, b); if (k <= 0.002) { ufHide[prev](); return; }
      ufRun(prev, UFEND[prev], dt, false); for (const gr of ufGroups[prev]()) if (gr.visible) { gr.scale.set(1, Math.max(0.001, k), 1); gr.traverse((m) => { if (!m.userData.floor || !m.visible) return; m.userData.y0 ??= m.position.y; m.userData.s0 ??= m.scale.clone(); m.position.y = m.userData.y0 / Math.max(0.05, k); const q = ufSS(ufC(k * 1.6)); m.scale.copy(m.userData.s0).multiplyScalar(Math.max(0.001, q)); if (m.rotation.x === 0) m.scale.y = m.userData.s0.y; }); }          // 地面不压扁到将来那块地下面，而是从边上往中间收
      for (const F of ufFigs[prev]()) if (F.root.visible) F.fade = (F.fade ?? 1) * k; for (const o of ufProps[prev]()) if (o.visible) o.scale.multiplyScalar(Math.max(0.001, k));
    };
    // 第 3 段
    const G3 = [
      { who: 'host', a: 0.9, b: 3.4, pose: { ask: 0.9, lean: 0.2, talk: 0 } },          // what jobs will humans still do?
      { who: 'lu', a: 4.0, b: 5.3, nod: true, face: 'joy' },          // Good question!
      { who: 'lu', a: 5.5, b: 8.8, yaw: 0.3, look: 'point', point: ufCheckoutAt(0, 0.07, 0), pose: { point: 0.75, talk: 0 } },
      { who: 'lu', a: 10.3, b: 15.6, yaw: 0.3, look: 'future', point: ufV(0.2, 0.07, -0.14), pose: { point: 0.7, talk: 0 } },
    ];
    const ufP3 = (T, dt, own = true) => {
      if (own) { ufStudioTick(T, dt, G3); ufFutureAt(1); ufCarry('p2', T, dt, 4.4, 5.4); }
      SX.jobs.visible = true;
      // Some jobs today：收银台和收银员长出来；will disappear：慢慢沉回书里
      const rise = ufRk(T, 5.52, 6.42);
      const sink = ufRk(T, 6.7, 8.75);
      const kS = rise * (1 - sink * sink);
      const C = SX.cashier;
      SX.shop.visible = C.root.visible = kS > 0;
      SX.shop.position.y = CHECKOUT.y - (1 - kS) * 0.065;
      SX.shop.scale.setScalar(Math.max(0.001, ufSS(kS)));
      C.fade = kS;
      C.baseY = SX.shop.position.y;
      C.root.position.set(CHECKOUT.x, C.baseY, CHECKOUT.z);
      ufYaw(C, 0.15, dt); poseSet(C, {}); poseTick(C, SX.t, dt);
      if (C.root.visible) {
        const scan = 0.5 + 0.5 * Math.sin(SX.t * 4);
        ufArmTo(C, 1, toTH(SX.shop, -0.02 + 0.03 * scan, 0.058, 0.04), 0.9);
      }
      ufFace(C, T > 7.0 ? 'sad' : 'smile');
      // more challenging jobs：驾驶舱和工作台立起来；space pilots / AI experts：人到位
      const kP = ufRk(T, 10.3, 11.1), kL = ufRk(T, 10.6, 11.4);
      const podWidth = ufRk(T, 10.3, 10.7), labWidth = ufRk(T, 10.6, 11.0);
      SX.pod.visible = kP > 0; if (SX.pod.visible) SX.podIn.scale.set(podWidth, kP, podWidth); SX.pod.position.y = FUT.h + 0.018 * kP + 0.005 * Math.sin(SX.t * 1.6) * kP; SX.podGlow.material.opacity = 0.5 * kP;          // 驾驶舱浮在半空，像在太空里
      SX.lab.visible = kL > 0; if (SX.lab.visible) SX.lab.scale.set(labWidth, kL, labWidth); for (const m of SX.scrM) m.emissiveIntensity = 0.15 + 0.75 * ufRk(T, 14.45, 14.9);
      { const P = SX.pilot, k = ufRk(T, 13.35, 13.75); P.root.visible = k > 0.004 && SX.pod.visible; P.fade = k; SX.pod.updateMatrixWorld(true); const sp = toTH(SX.seatAt, 0, 0, 0.004); P.root.position.set(sp.x, 0, sp.z); P.baseY = sp.y + 0.03 - 0.245 * P.H + 0.002; ufYaw(P, 0, dt); poseSet(P, { sit: 1 }); poseTick(P, SX.t, dt); ufSitFix(P, 1); if (P.root.visible) for (const i of [0, 1]) ufArmTo(P, i, toTH(SX.conAt, (i ? 1 : -1) * 0.012, 0.006, 0), 0.9); ufFace(P, 'focus'); }
      { const E = SX.expert, k = ufRk(T, 14.45, 14.85); E.root.visible = k > 0.004 && SX.lab.visible; E.fade = k; E.root.position.set(0.405, 0, -0.085); E.baseY = FUT.h; ufYaw(E, -0.55, dt); E.pointT = toTH(SX.lab, 0, 0.09, 0); E.pointI = 1; poseSet(E, { point: 0.8 }); poseTick(E, SX.t, dt); ufFace(E, 'smile'); }
      if (own) ufSparks(T, [[10.35, 0.085, 0.05, -0.15, 0.13], [10.65, 0.335, 0.06, -0.13, 0.12], [13.4, 0.085, 0.08, -0.15, 0.08], [14.5, 0.405, 0.07, -0.085, 0.09]]);
    };
    // 第 4 段
    const BOT4 = { home: [0.4, -0.05], near: [0.2, -0.13], edge: [0.155, -0.105] };
    const PAINT4 = { spot: [0.1, -0.1], aside: [0.21, 0.02] };          // 画画的人在画架前那一格；被让开时站到右前方，回头看着画架
    const G4 = [
      { who: 'host', a: 0.4, b: 3.3, pose: { ask: 0.85, lean: 0.2, talk: 0 } },          // Do you think robots will replace humans one day?
      { who: 'lu', a: 4.0, b: 5.6, shake: true },          // No, I don’t.：摇头
      { who: 'lu', a: 6.0, b: 9.9, yaw: 0.3, look: 'future', point: ufV(0.2, 0.06, -0.13), pose: { point: 0.7, talk: 0 } },
    ];
    const ufP4 = (T, dt, own = true) => {
      if (own) { ufStudioTick(T, dt, G4); ufFutureAt(1); ufCarry('p3', T, dt, 0.15, 1.0); }
      SX.care.visible = true; const kC = ufRk(T, 0.6, 1.4); ufGrowParts(SX.care, kC);
      SX.paint.scale.x = Math.max(0.001, 0.22 + 0.78 * ufRk(T, 6.1, 7.6)); SX.paint.visible = kC > 0.3;          // creativity：画一笔笔从左往右画满
      // 画画的人：一直在画，手跟着笔在画布上动
      // replace = 换到她的位置上：问 will replace 时她被让到一边、机器人站进画架前她那一格；No, I don’t 机器人退出来、她回到原位接着画
      const PT = ufTrack([[0, ...PAINT4.spot], [1.85, ...PAINT4.spot], [2.35, ...PAINT4.aside], [4.35, ...PAINT4.aside], [4.95, ...PAINT4.spot]], T), atEasel = PT.x === PAINT4.spot[0] && PT.z === PAINT4.spot[1];
      { const P = SX.painter, k = ufRk(T, 0.8, 1.2); P.root.visible = k > 0.004; P.fade = k; P.root.position.set(PT.x, 0, PT.z); P.baseY = FUT.h; ufYaw(P, PT.mv ? PT.yaw : atEasel ? -2.35 : -2.55, dt); poseSet(P, PT.mv ? { walk: 0.8 } : atEasel ? { lean: 0.1 } : {}); poseTick(P, SX.t, dt);
        if (P.root.visible) { SX.canvas.updateMatrixWorld(true); const u = SX.t * 1.6, tip = toTH(SX.canvas, -0.02 + 0.04 * (0.5 + 0.5 * Math.sin(u)), 0.01 * Math.sin(u * 2.3), 0.012); ufArmTo(P, 0, tip, atEasel ? 1 : 0, poseV(-1, -0.6, 0)); const h = ufHand(P, 0, 0.0); SX.brush.visible = true; SX.brush.position.copy(h); SX.brush.lookAt(TH.localToWorld(tip.clone())); SX.brush.scale.setScalar(Math.max(0.001, k)); } else SX.brush.visible = false; ufFace(P, T > 6.2 ? 'joy' : atEasel ? 'focus' : 'surprise'); }
      // 长椅上：一个人难过地坐着；emotional intelligence：朋友坐过来搂住他；relationships：两个人靠在一起笑
      const hug = ufRk(T, 7.5, 8.0), glad = ufRk(T, 9.5, 10.0);
      { const A = SX.friendA, k = ufRk(T, 0.9, 1.3); A.root.visible = k > 0.004; A.fade = k; A.root.position.set(0.285, 0, -0.14); A.baseY = FUT.h; ufYaw(A, -0.25, dt); poseSet(A, { sit: 1, bow: 0.55 * (1 - glad), think: 0.3 * (1 - hug) }); A.lookTo = 0.35 * hug; poseTick(A, SX.t, dt); ufSitFix(A, 1); ufFace(A, glad > 0.5 ? 'smile' : 'sad'); }
      { const B = SX.friendB, k = ufRk(T, 1.0, 1.4); B.root.visible = k > 0.004; B.fade = k; const tr = ufTrack([[0, 0.39, -0.09], [7.0, 0.39, -0.09], [7.45, 0.34, -0.155]], T); B.root.position.set(tr.x, 0, tr.z); B.baseY = FUT.h;
        ufYaw(B, tr.mv ? tr.yaw : T < 7 ? -1.3 : -0.25, dt); poseSet(B, tr.mv ? { walk: 1 } : T < 7 ? { lean: 0.15 } : { sit: 1 }); B.lookTo = T > 7.4 ? -0.6 : 0; poseTick(B, SX.t, dt); if (!tr.mv && T >= 7.45) { ufSitFix(B, 1); SX.friendA.root.updateMatrixWorld(true); ufArmTo(B, 1, toTH(SX.friendA.root, -0.045 * SX.friendA.H, 0.56 * SX.friendA.H, -0.01 * SX.friendA.H), hug, poseV(1, 0.3, -0.5)); } ufFace(B, glad > 0.5 ? 'joy' : 'smile'); }
      // 机器人：读到 robots 出现；replace 走到画画的人身边伸手要拿笔；No, I don’t 停住、手放下；AI will not replace humans 退回去
      { const R = SX.bot4, k = ufRk(T, 1.05, 1.4); R.root.visible = k > 0.004; R.fade = k; const tr = ufTrack([[0, ...BOT4.home], [2.0, ...BOT4.home], [3.0, ...PAINT4.spot], [4.05, ...PAINT4.spot], [4.6, ...BOT4.near], [11.6, ...BOT4.near], [12.15, ...BOT4.edge], [12.5, ...BOT4.edge], [13.9, BOT4.home[0], BOT4.home[1] + 0.01]], T); R.root.position.set(tr.x, 0, tr.z); R.baseY = FUT.h;
        const backing = (T > 4.05 && T < 4.6) || (T > 12.5 && T < 13.9), inSpot = T >= 3.0 && T <= 4.05; ufYaw(R, tr.mv ? (backing ? tr.yaw + Math.PI : tr.yaw) : T < 2 ? -1.6 : inSpot ? -2.35 : T < 13.9 ? -2.0 : -1.9, dt); poseSet(R, tr.mv ? { walk: 0.9 } : {}); poseTick(R, SX.t, dt);
        const want = ufWin(T, 3.0, 3.3, 3.8, 4.1); if (want > 0.001) { SX.canvas.updateMatrixWorld(true); ufArmTo(R, 1, toTH(SX.canvas, 0.0, 0.0, 0.03), want); }          // 站在她那一格，手伸向画布：它想替她画
        const halt = ufWin(T, 12.05, 12.2, 12.4, 12.55); if (halt > 0.001) ufArmTo(R, 1, toTH(SX.painter.root, 0, 0.55 * SX.painter.H, 0.06), halt * 0.6); }          // will not replace：又想站进去，到她身边就停住
      if (own) ufSparks(T, [[1.1, BOT4.home[0], 0.06, BOT4.home[1], 0.12]]);
    };
    // 第 5 段
    const VIGT = [6.82, 7.4, 8.34];
    const G5 = [
      { who: 'host', a: 1.7, b: 3.7, pose: { ask: 0.85, lean: 0.2, talk: 0 } },          // How will AI change our world?
      { who: 'lu', a: 6.4, b: 9.0, yaw: 0.3, look: 'future', point: ufV(0.19, 0.06, -0.17), pose: { point: 0.7, talk: 0 } },
      { who: 'lu', a: 10.3, b: 12.6, yaw: 0.3, look: 'future', point: ufV(0.24, 0.08, -0.2), pose: { point: 0.7, talk: 0 } },
    ];
    const ufP5 = (T, dt, own = true) => {
      if (own) { ufStudioTick(T, dt, G5); ufFutureAt(1); ufCarry('p4', T, dt, 4.4, 5.3); }
      SX.smart.visible = true;
      // work, study, and live：三个小台子一个个长出来，各亮一下（台上一团 AI 的小光）；For example 一起沉下
      SX.vig.forEach((v, i) => { const t0 = VIGT[i], k = Math.min(ufRk(T, t0 - 0.1, t0 + 0.35), 1 - ufRk(T, 9.4 + i * 0.08, 10.1 + i * 0.08)); v.visible = k > 0.003; v.scale.set(1, Math.max(0.001, k), 1); const u = v.userData; u.orb.position.y = 0.075 + 0.004 * Math.sin(SX.t * 2 + i); u.halo.material.opacity = 0.25 + 0.65 * ufWin(T, t0, t0 + 0.2, t0 + 0.9, t0 + 1.4); u.halo.scale.setScalar(0.06 * (1 + 0.6 * ufWin(T, t0, t0 + 0.2, t0 + 0.9, t0 + 1.4))); });
      SX.mini.forEach((F, i) => { const v = SX.vig[i], k = v.visible ? v.scale.y : 0; F.root.visible = k > 0.05; F.fade = k; const seated = i === 2;
        F.root.position.set(v.position.x + (seated ? -0.006 : -0.004), 0, v.position.z + (seated ? -0.004 : -0.032)); F.baseY = FUT.h + (seated ? 0.026 - 0.245 * F.H : 0.01);
        ufYaw(F, seated ? 0.2 : 0.22, dt); poseSet(F, seated ? { sit: 1 } : { lean: 0.45, bow: 0.35 }); poseTick(F, SX.t, dt); if (seated) ufSitFix(F, 1);
        if (F.root.visible && !seated) for (const j of [0, 1]) ufArmTo(F, j, ufV(v.position.x + (j ? 0.008 : -0.008) + 0.002, FUT.h + 0.046, v.position.z - 0.008), 0.95); ufFace(F, 'smile'); });
      // a smart refrigerator：厨房和冰箱立起来
      const kK = ufRk(T, 10.0, 10.9); ufGrowParts(SX.kitchen, kK); ufSpread(SX.kitFloor, ufRk(T, 9.9, 10.6));
      // 东西一样样用掉（空格子出现在下单之前）→ know what you need：空格子亮 → order：顶上的小屏红光一闪 → 小飞行器把一箱吃的送来，包裹留在台面，架上仍能看到缺货
      SX.items.forEach((m, i) => { const gi = SX.gone.indexOf(i); const k = gi < 0 ? 1 : 1 - ufRk(T, 11.7 + gi * 0.22, 11.95 + gi * 0.22); m.visible = k > 0.02; const s0 = m.userData.s0 ?? (m.userData.s0 = m.scale.clone()); m.scale.copy(s0).multiplyScalar(Math.max(0.001, k)); });
      SX.slotGlow.forEach((q, gi) => { q.visible = T >= 12.0 + gi * 0.1; q.material.opacity = 0.9 * ufRk(T, 12.0 + gi * 0.1, 12.4 + gi * 0.1) * (0.75 + 0.25 * Math.sin(SX.t * 5)); });
      { const order = ufWin(T, 13.25, 13.45, 14.72, 15.0); SX.panelM.emissive.setHex(0x7fc8f0).lerp(SX.orderRed, order); SX.panelM.color.setHex(0x2a3442).lerp(SX.orderRed, order); SX.panelM.userData.base?.copy(SX.panelM.color); SX.panelM.emissiveIntensity = 0.35 + order; }
      { const D = SX.drone5, a = ufV(0.46, 0.24, -0.04), b = ufV(0.13, FUT.h + 0.11, -0.205), up = ufV(0.4, 0.26, -0.24), fly = ufRk(T, 13.7, 14.7), land = ufRk(T, 14.7, 15.0), go = ufRk(T, 15.15, 15.8); D.visible = T > 13.65 && go < 0.99 && SX.smart.visible; D.position.copy(a).lerp(b, fly).add(ufV(0, 0.09 * Math.sin(Math.PI * fly) - 0.018 * land, 0)).lerp(up, go); D.rotation.y = -Math.PI / 2 + 0.3; for (const r of D.userData.rot) r.rotation.y = SX.t * 40; D.scale.setScalar(Math.max(0.001, Math.min(ufRk(T, 13.65, 13.85), 1 - go)));
        const pc = D.children[D.children.length - 1]; pc.visible = land < 0.99; const P = SX.parcel5; P.visible = land >= 0.99 && SX.smart.visible && kK > 0.5; P.position.set(b.x, FUT.h + 0.064, b.z); P.rotation.y = D.rotation.y; }          // 小飞行器：飞来、把箱子放在操作台上、飞走
      { const C = SX.cook5, k = ufRk(T, 10.4, 10.8); C.root.visible = k > 0.004; C.fade = k; C.root.position.set(0.075, 0, -0.15); C.baseY = FUT.h + 0.003; ufYaw(C, T > 14.9 ? 1.1 : 0.45, dt); C.lookTo = T > 11.7 && T < 14.9 ? 0.8 : 0; poseSet(C, T > 15.2 ? { hold: 0.6 } : {}); poseTick(C, SX.t, dt); ufFace(C, T > 14.9 ? 'joy' : T > 11.7 ? 'surprise' : 'smile'); }          // 你：站在操作台边
      if (own) ufSparks(T, [[VIGT[0], 0.05, 0.05, -0.17, 0.1], [VIGT[1], 0.195, 0.05, -0.17, 0.1], [VIGT[2], 0.34, 0.05, -0.17, 0.1], [10.1, 0.245, 0.08, -0.205, 0.14]]);
    };
    // 第 6 段
    const G6 = [
      { who: 'host', a: 0.6, b: 2.6, pose: { back: 0.3, clap: 0.6, talk: 0 }, face: 'joy' },          // Wow, that’ll save us a lot of time!：她笑着拍手
      { who: 'host', a: 3.4, b: 6.1, pose: { ask: 0.85, lean: 0.2, talk: 0 } },          // How can we prepare for the future?
      { who: 'lu', a: 8.0, b: 11.4, yaw: 0.2, look: 'student', pose: { talk: 0.6 } },
      { who: 'lu', a: 11.6, b: 14.5, yaw: 0.25, look: 'student', point: ufV(0.12, 0.05, 0.0), pose: { point: 0.7, talk: 0 } },          // Today’s choices will influence your future
      { who: 'host', a: 15.0, b: 17.2, hand: true, face: 'joy' }, { who: 'lu', a: 15.0, b: 17.2, hand: true, face: 'joy' },          // Thank you for your time：两人起身探过去握手
    ];
    const ufP6 = (T, dt, own = true) => {
      if (own) { ufStudioTick(T, dt, G6); ufCarry('p5', T, dt, 2.6, 3.5); }
      SX.road.visible = true;
      ufDraw(SX.pathM, ufRk(T, 7.9, 8.9)); ufDraw(SX.pathB, ufRk(T, 8.2, 9.0)); ufDraw(SX.pathLit, ufRk(T, 12.95, 13.95));          // 路口：两条路；will influence：亮光从他脚下一路跑到将来那一侧
      const glow = ufRk(T, 13.32, 14.14); if (own) { ufFutureAt(1); SX.mat.fut.emissiveIntensity = 0.22 + 0.25 * glow; SX.futRim.material.opacity = 0.55 + 0.45 * glow; SX.futPool.material.opacity = 0.32 + 0.45 * glow; }          // your future：将来那一侧亮起来
      { const P = SX.student, k = ufRk(T, 7.9, 8.3); P.root.visible = k > 0.004; P.fade = k; const tr = ufTrack([[0, FORK.x, FORK.z], [12.95, FORK.x, FORK.z], [13.75, 0.03, 0.098]], T); P.root.position.set(tr.x, 0, tr.z); P.baseY = 0.002;
        const yaw = tr.mv ? tr.yaw : ufStep([[0, -1.95], [8.3, 2.3], [9.5, 0.55], [11.6, 1.75], [13.75, 2.48]], T);
        ufYaw(P, yaw, dt); const read = ufWin(T, 9.45, 9.72, 11.36, 11.6); poseSet(P, tr.mv ? { walk: 1 } : { hold: 0.9 * read, bow: 0.35 * read, raise: 0.45 * ufWin(T, 11.45, 11.7, 12.0, 12.24), up: 0.3 * glow });
        P.lookTo = T > 11.7 && T < 12.95 ? 0.55 * Math.sin((T - 11.7) * 3.2) : 0; poseTick(P, SX.t, dt); ufFace(P, T > 13.4 ? 'joy' : T > 10.6 ? 'proud' : 'smile');
        const bk = SX.book6; bk.visible = P.root.visible && read > 0.05; if (bk.visible) { const m = ufHand(P, 0, 0.012).lerp(ufHand(P, 1, 0.012), 0.5); bk.position.copy(m).add(ufV(0, 0.006, 0)); bk.rotation.set(-0.7, P.root.rotation.y, 0, 'YXZ'); bk.scale.setScalar(Math.max(0.001, read)); } }
      // your future：光跑到路的终点时，前面说过的将来一样样淡淡地长回来，围在路的终点；学生站在路口望过去
      const ET = [13.06, 13.24, 13.44, 13.44, 13.66], ek = (i) => ufRk(T, ET[i], ET[i] + 0.45); SX.echo.visible = T > ET[0] - 0.05;
      SX.echoParts.forEach((g, i) => { const k = ek([1, 3, 4][i]); g.visible = k > 0.004; g.scale.set(1, Math.max(0.001, k), 1); });
      if (SX.echoDrone.visible) { SX.echoDrone.position.y = 0.185 + 0.006 * Math.sin(SX.t * 2.4); for (const r of SX.echoDrone.userData.rot) r.rotation.y = SX.t * 40; }
      { const B = SX.echoBot, k = ek(0); B.root.visible = k > 0.004; B.fade = k; const tr = ufTrack([[ET[0], 0.06, -0.075], [14.12, 0.083, -0.059]], T); B.root.position.set(tr.x, 0, tr.z); B.baseY = FUT.h; ufYaw(B, 1.05, dt); poseSet(B, { walk: tr.mv ? 0.8 : 0, hold: 1 }); poseTick(B, SX.t, dt); const bx = SX.echoBox; bx.visible = B.root.visible; if (bx.visible) { bx.position.copy(ufHand(B, 0, 0.01).lerp(ufHand(B, 1, 0.01), 0.5)).add(ufV(0, 0.006, 0)); bx.rotation.y = B.root.rotation.y; bx.scale.setScalar(Math.max(0.001, k)); } }
      { const P = SX.echoPainter, k = ek(2); P.root.visible = k > 0.004; P.fade = k; P.root.position.set(0.263, 0, -0.063); P.baseY = FUT.h; ufYaw(P, -2.1, dt); poseSet(P, { lean: 0.1 }); poseTick(P, SX.t, dt); if (P.root.visible) { const ea = SX.echoParts[1]; ea.updateMatrixWorld(true); ufArmTo(P, 0, toTH(ea, 0.0, 0.06 + 0.006 * Math.sin(SX.t * 1.6), 0.012), 0.9, poseV(-1, -0.6, 0)); } ufFace(P, 'joy'); }
      if (own) ufSparks(T, [[13.9, 0.19, 0.03, -0.1, 0.3], [ET[0], 0.06, 0.05, -0.075, 0.08], [ET[1], 0.165, 0.06, -0.178, 0.09], [ET[2], 0.263, 0.05, -0.063, 0.08], [ET[3], 0.235, 0.05, -0.087, 0.07], [ET[4], 0.335, 0.07, -0.033, 0.09]]);
    };
    const ufRun = (key, T, dt, own) => { for (const g of ufGroups[key]?.() || []) { g.scale.set(1, 1, 1); g.traverse((m) => { if (m.userData.floor && m.userData.y0 != null) m.position.y = m.userData.y0; }); } if (key === 'p2') ufP2(T, dt, own); else if (key === 'p3') ufP3(T, dt, own); else if (key === 'p4') ufP4(T, dt, own); else if (key === 'p5') ufP5(T, dt, own); else if (key === 'p6') ufP6(T, dt, own); };
    const PX = {
      p1: {
        anchors: { bal: (t) => ufTop(SX.lu, /chief/.test(t || '') ? 0.1 : 0.06).add(ufV(0.07, 0, 0)), chopin: () => ufTop(SX.host, 0.04), folk: () => ufTop(SX.host, 0.04) },
        beats: [
          { at: 0, run: () => { ufPlace(); mood('day'); ufSnd('applause'); look('bal', () => ufTop(SX.host, -0.06)); } },          // 开场一小段掌声
          { at: 8, run: () => { auto2('bal', 'Dr Lu Xingyuan'); look('bal', () => ufTop(SX.lu, -0.06)); } },
          { at: 11, run: () => { auto2('bal', 'chief researcher'); } },
        ],
        tableau: [() => {}, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
      p2: {
        anchors: {
          bal: () => ufTop(SX.lu, 0.04),
          chopin: (t) => (/growing/.test(t || '') ? ufV(FUT.x, 0.205, FUT.z - 0.04) : /service/.test(t || '') ? ufV(0.11, 0.2, -0.16) : ufV(FUT.x, 0.29, FUT.z + 0.03)),          // 都在说到的东西正上方，不出将来那块地
          folk: (t) => (/save/.test(t || '') ? ufV(0.22, 0.25, -0.12) : ufV(FUT.x, 0.1, FUT.z)),
        },
        beats: [
          { at: 0, run: () => { ufPlace(); mood('day'); look('bal', () => ufTop(SX.host, -0.06)); } },          // Dr Lu, thank you for joining us
          { at: 17, run: () => { look('folk', () => ufV(FUT.x, 0.03, FUT.z)); } },          // how life will be different：将来那块地铺开
          { at: 21, run: () => { auto2('folk', 'in 50 years'); } },
          { at: 26, run: () => { look('bal', () => ufTop(SX.lu, -0.06)); } },
          { at: 29, run: () => { auto2('chopin', 'robots working everywhere'); look('chopin', () => ufV(FUT.x, 0.06, FUT.z)); } },          // 满街机器人
          { at: 30, run: () => { ufSnd('whir'); } },
          { at: 46, run: () => { look('chopin', () => ufV(FUT.x, 0.05, FUT.z)); } },          // 工厂
          { at: 50, run: () => { auto2('chopin', 'growing fast'); } },
          { at: 52, run: () => { look('folk', () => ufV(0.3, 0.05, -0.17)); } },          // 家里
          { at: 60, run: () => { auto2('chopin', 'service robots'); look('chopin', () => ufV(0.12, 0.05, -0.17)); } },
          { at: 69, run: () => { look('chopin', () => ufV(0.22, 0.06, -0.1)); } },          // 废墟、救援
          { at: 73, run: () => { auto2('folk', 'save lives'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => {}, () => { RIM.chopin.to = 0.35; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.chopin.to = 0.35; RIM.folk.to = 0.3; }],
      },
      p3: {
        anchors: {
          folk: (t) => ufCheckoutAt(0, /disappear/.test(t || '') ? 0.20 : 0.25, 0),
          chopin: (t) => (/pilot/.test(t || '') ? ufV(0.085, 0.235, -0.15) : /expert/.test(t || '') ? ufV(0.33, 0.25, -0.12) : ufV(0.21, 0.25, -0.15)),
          bal: () => ufTop(SX.lu, 0.04),
        },
        beats: [
          { at: 0, run: () => { ufPlace(); mood('day'); look('folk', () => ufTop(SX.host, -0.06)); } },          // what jobs will humans still do?
          { at: 15, run: () => { look('folk', () => ufCheckoutAt(0, 0.06, 0)); } },
          { at: 16, run: () => { auto2('folk', 'Some jobs today'); } },          // 收银台长出来
          { at: 19, run: () => { auto2('folk', 'disappear'); } },          // 慢慢沉下去
          { at: 28, run: () => { auto2('chopin', 'more challenging jobs'); look('chopin', () => ufV(0.21, 0.05, -0.14)); } },
          { at: 36, run: () => { auto2('chopin', 'space pilots'); } },
          { at: 39, run: () => { auto2('chopin', 'AI experts'); } },
        ],
        tableau: [() => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.35; }],
      },
      p4: {
        anchors: {
          chopin: (t) => (/not/.test(t || '') ? ufV(0.36, 0.25, -0.05) : ufV(0.14, 0.25, -0.09)),
          folk: (t) => (/creativity/.test(t || '') ? ufV(0.06, 0.2, -0.15) : ufV(0.32, 0.245, -0.15)),
          bal: () => ufTop(SX.lu, 0.04),
        },
        beats: [
          { at: 0, run: () => { ufPlace(); mood('day'); look('folk', () => ufTop(SX.host, -0.06)); } },
          { at: 4, run: () => { look('chopin', () => ufV(0.2, 0.05, -0.08)); } },          // 机器人走向画画的人
          { at: 6, run: () => { auto2('chopin', 'replace humans'); } },
          { at: 12, run: () => { look('bal', () => ufTop(SX.lu, -0.06)); } },          // No, I don’t：摇头
          { at: 16, run: () => { auto2('folk', 'creativity'); look('folk', () => ufV(0.07, 0.05, -0.13)); } },
          { at: 18, run: () => { auto2('folk', 'emotional intelligence'); look('folk', () => ufV(0.31, 0.05, -0.14)); } },
          { at: 23, run: () => { auto2('folk', 'relationships'); } },
          { at: 25, run: () => { auto2('chopin', 'will not replace'); look('chopin', () => ufV(0.3, 0.05, -0.05)); } },          // 机器人退开，人还在
        ],
        tableau: [() => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.35; }, () => { RIM.folk.to = 0.3; RIM.chopin.to = 0.25; }],
      },
      p5: {
        anchors: {
          folk: (t) => (/running/.test(t || '') ? ufV(0.245, 0.24, -0.2) : ufV(0.195, 0.16, -0.17)),
          chopin: (t) => (/order/.test(t || '') ? ufV(0.3, 0.26, -0.15) : ufV(0.245, 0.23, -0.2)),
          bal: () => ufTop(SX.lu, 0.04),
        },
        beats: [
          { at: 0, run: () => { ufPlace(); mood('day'); look('chopin', () => ufTop(SX.host, -0.06)); } },
          { at: 19, run: () => { auto2('folk', 'work, study, and live'); look('folk', () => ufV(0.19, 0.04, -0.17)); } },          // 三个小台子一个个亮
          { at: 25, run: () => { auto2('chopin', 'a smart refrigerator'); look('chopin', () => ufV(0.24, 0.08, -0.2)); } },
          { at: 29, run: () => { auto2('chopin', 'know what you need'); } },          // 空格子亮
          { at: 34, run: () => { auto2('chopin', 'order food'); ufBuzz(); } },          // 下单：小屏红光一闪；小飞行器嗡嗡地飞来
          { at: 40, run: () => { auto2('folk', 'running low'); } },
        ],
        tableau: [() => {}, () => {}, () => { RIM.chopin.to = 0.3; }, () => { RIM.chopin.to = 0.35; }],
      },
      p6: {
        anchors: {
          folk: () => ufV(0.06, 0.24, 0.07),
          chopin: (t) => (/future/.test(t || '') ? ufV(0.2, 0.245, -0.12) : ufV(0.07, 0.22, 0.06)),
          bal: () => ufTop(SX.host, 0.06),
        },
        beats: [
          { at: 0, run: () => { ufPlace(); mood('day'); look('bal', () => ufTop(SX.host, -0.06)); } },          // Wow, that’ll save us a lot of time!
          { at: 3, run: () => { auto2('bal', 'save us a lot of time'); } },
          { at: 25, run: () => { auto2('folk', 'accept change'); look('folk', () => ufV(FORK.x, 0.05, FORK.z)); } },          // 学生转过身，面向将来
          { at: 27, run: () => { auto2('folk', 'Keep learning'); } },
          { at: 32, run: () => { auto2('chopin', 'Today’s choices'); } },          // 路口：两条路
          { at: 36, run: () => { auto2('chopin', 'your future'); look('chopin', () => ufV(0.17, 0.04, -0.08)); } },          // 他迈出一步，路一直亮到将来那一侧
          { at: 39, run: () => { look('bal', () => ufV((LUC.x + HOSTC.x) / 2, 0.08, LUC.z)); } },          // 握手
        ],
        tableau: [() => {}, () => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.35; RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = t; SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, ufSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      for (const F of SX.all) F.fade = F.fade ?? 1;
      if (SX.on && SX.on === CUR) {
        const T = tNow(), prev = { p3: 'p2', p4: 'p3', p5: 'p4', p6: 'p5' }[CUR]; for (const k in ufHide) if (k !== CUR && k !== prev) ufHide[k]();
        for (const F of SX.futFigs) F.fade = 1;
        if (CUR === 'p1') ufP1(T, dt); else ufRun(CUR, T, dt, true);
        const k = ufSS(SX.placeK); for (const F of [SX.lu, SX.host]) F.root.scale.setScalar(Math.max(0.001, k));
        for (const F of SX.futFigs) if (F.root.visible) F.root.scale.setScalar(Math.max(0.001, ufSS(ufC(F.fade))));
      }
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    // when 是连词。把先出现的条件染成较淡的同色，主动作保留词卡的强调色。
    const LESSON_VIZ = (condition) => {
      if (!condition || !S.L.light) return;
      const tint = new THREE.Color(POS.conj[1]);
      for (const root of LESSON_ENTS()[condition]) root.traverse((mesh) => {
        const material = mesh.material;
        if (!shown(mesh) || !material?.isMeshStandardMaterial || mesh.userData.lbwHull) return;
        const key = 'when:' + material.uuid;
        let accent = HL.clones.get(key);
        if (!accent) {
          accent = material.clone();
          accent.userData.inkFg = true;
          accent.color.lerp(tint, 0.28);
          accent.emissive.copy(tint);
          accent.emissiveIntensity = 0.13;
          HL.clones.set(key, accent);
        }
        HL.swaps.push([mesh, material]);
        mesh.material = accent;
      });
    };
    const LESSON_ENTS = () => ({          // 画面里能点、能亮的东西
      host: [SX.host.root], lu: [SX.lu.root], we: [SX.host.root, SX.lu.root], studio: [SX.studio],
      future: [SX.futBase, ...SX.echoParts, SX.echoBot.root, SX.echoPainter.root],
      robots1: [SX.sweeper.root, SX.carrier.root, SX.cart, SX.drone, SX.cleaner], street: [SX.street],
      factory: [SX.facFloor, ...SX.belts, ...SX.arms], arms: SX.arms,
      home: [SX.homeFloor, SX.homeWall, SX.counter, SX.sofa, SX.ftable], resident: [SX.res.root], vac: [SX.vac], service: [SX.botA.root, SX.botB.root, SX.vac], housework: [...SX.plates, SX.shirt, ...SX.stack, SX.vac],
      shop: [SX.shop], cashier: [SX.cashier.root], todayjob: [SX.shop, SX.cashier.root], pod: [SX.pod], pilot: [SX.pilot.root], lab: [SX.lab], expert: [SX.expert.root], newjobs: [SX.pod, SX.pilot.root, SX.lab, SX.expert.root],
      painter: [SX.painter.root], canvas: [SX.canvas, SX.painter.root], humanSkills: [SX.canvas, SX.painter.root, SX.friendA.root, SX.friendB.root], friendA: [SX.friendA.root], friendB: [SX.friendB.root], pair: [SX.friendA.root, SX.friendB.root], humans4: [SX.painter.root, SX.friendA.root, SX.friendB.root], bot4: [SX.bot4.root],
      vigs: [...SX.vig, ...SX.mini.map((F) => F.root)], orderfx: [SX.orderScreen], vwork: [SX.vig[0], SX.mini[0].root], vstudy: [SX.vig[1], SX.mini[1].root], vlive: [SX.vig[2], SX.mini[2].root], orbs: SX.vig.map((v) => v.userData.orb), fridge: [SX.fridge], slots: SX.slotGlow, food: [SX.parcel5, ...SX.items], drone5: [SX.drone5], cook5: [SX.cook5.root], panel: [SX.fridge],
      student: [SX.student.root], book6: [SX.book6], roads: [SX.pathM, SX.pathB], pathlit: [SX.pathLit, SX.pathM], handshake: [SX.lu.root, SX.host.root],
      rescue: [SX.rescue.root], victim: [SX.vic.root], ruins: [SX.ruBack, SX.ruLeft, ...SX.ruFront, SX.roof, SX.chunk, ...SX.blocks, SX.slab], fire: SX.flames, disaster: [SX.ruBack, SX.ruLeft, ...SX.ruFront, SX.roof, SX.chunk, ...SX.blocks, ...SX.flames],
    });
