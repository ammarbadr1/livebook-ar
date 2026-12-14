    // ── A Day to Remember（七下 Unit 7 Section B）：全课一个地方——从书页上隆起的一小块农场，镜头不动，三段都在这里演。
    //   后面两座大棚（左边番茄、右边黄瓜，前面一面卷起来敞着，看得见里面）；前面两垄草莓，右头一排竹篮；一条小路从两座棚中间通到右前沿的小餐桌。
    //   一般过去时 + 先后词 = 一天在台上真的过去：太阳从左边走到右边；做完的事留下痕迹（装满的篮子、剪下的枝叶、浇深的土）。
    //   第 2 段：放下包、撸袖子 → 蹲在两垄中间摘草莓 → 一把抓烂、再慢慢拧下一颗完整的 → 三只篮子一只只满 → 下午太阳移到右边，农场主示范剪枝、Sam 学着剪 →
    //     剪过的两棵番茄果子长大变红、多出几颗（没剪的不变）→ 提水壶顺着草莓垄浇，土一路变深 → 直起身看整片地 → 擦汗、笑、看自己沾泥的手
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.65;          // 镜头近：飘出的短语字号小一点
    const SX = { pops: new Set(), walks: [] };
    const popIn = (F) => { F.root.visible = true; };
    const popOut = (F) => { F.root.visible = false; };
    const walkTo = () => {};
    const faceTo = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); };
    const turnTo = faceTo;
    // ── 尺寸：孩子高 TP.H；台面坐标 x 右、z 朝镜头、y 上
    const TP = { H: 0.21, DIR: [0, 0.42, 0.908], GY: 0.012, PS: 1.4 };          // PS：道具（篮子、水壶、木箱、桌子）放大多少
    const tpSS = (t) => t * t * (3 - 2 * t), tpC = (t) => Math.min(1, Math.max(0, t)), tpLerp = (a, b, k) => a + (b - a) * k;
    const tpRk = (T, a, b) => tpSS(tpC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const tpWin = (T, a, b, c, d) => tpRk(T, a, b) * (1 - tpRk(T, c, d));          // a…b 进、c…d 出
    const tpHash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
    const tpV = (x, y, z) => new V3(x, y, z);
    const tpGY = (x, z) => (SX.base ? SX.base.heightAt(x - 0.025, z + 0.03) : TP.GY);
    const tpM4 = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz));
    const tpMerge = (parts) => {          // 很多小块合成一个网格（叶子、草莓、垄）：[几何体, 矩阵]
      const pos = [], nor = [], idx = []; let off = 0;
      for (const [g0, m] of parts) { const g = g0.clone(); g.applyMatrix4(m); const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); } if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + off); else for (let i = 0; i < p.count; i++) idx.push(i + off); off += p.count; g.dispose(); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setIndex(idx); return geo;
    };
    const tpSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const tpFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const tpTint = (m, hex0, hex1, k) => { m.userData.base.setHex(hex0).lerp(new THREE.Color(hex1), k); m.color.copy(m.userData.base); };          // 慢慢变色（每帧引擎会从 base 重设颜色，所以改 base）
    // ── 地方的布局
    const TPL = {
      tentA: { x: -0.12, z: -0.2, len: 0.39, D: 0.12, hs: 0.17, ha: 0.08 },          // 番茄棚：前沿 z = -0.08，前面那面卷起来敞着
      tentB: { x: 0.27, z: -0.255, len: 0.2, D: 0.095, hs: 0.14, ha: 0.07 },          // 黄瓜棚（小一点、靠后）
      ridges: [0.06, 0.18], rx0: -0.32, rx1: -0.07, rW: 0.055, rH: 0.022,          // 两垄草莓（顺着 x），中间那条沟里蹲得下人
      tomX: [-0.25, -0.16, -0.07, 0.015], tomZ: -0.13, tomBZ: -0.245,          // 番茄：前一排（人站在这一排里）、后一排
      bask: [[-0.035, 0.19], [0.04, 0.195], [0.115, 0.2]],          // 三只竹篮排在草莓地右头
      crate: [0.02, -0.055],
      path: [[0.12, -0.37], [0.12, -0.15], [0.16, -0.03], [0.23, 0.04]],
      table: [0.295, 0.06],
    };
    const TPS = { s0: [-0.025, -0.095], g0: [0.115, -0.085], b0: [0.075, 0.015], pk: [-0.095, 0.12], to: [-0.025, -0.13], w0: [-0.05, 0.12], w1: [-0.2, 0.12], ft: [-0.205, -0.13],
      canS: [-0.115, -0.068], canG: [0.035, -0.1], canB: [0.17, -0.095], veg0: [-0.2, 0.012, -0.185], veg1: [0.17, 0.012, 0.08], shelf: [-0.115, -0.03] };          // 第 1 段结束 = 第 2 段开头站的地方；Sam 第 2 段站的几处；水壶、菜篮、货架的位置          // Sam 在第 2 段站的几处、农场主示范的位置
    // ── 家（第 3 段晚饭时从书页上长出来）：饭桌在中间，桌后一张椅子是 Sam 的，左边一张空椅子；后面一面带窗的墙，左后一盏落地灯；那篮菜放在饭桌左前
    const TPH = { floor: [0.08, -0.015, 0.4, 0.33], c: [0.07, -0.01], chairS: [0.07, -0.092], chair2: [-0.025, 0.0], mum: [0.165, -0.03], mumYaw: -1.4, wallZ: -0.18, lamp: [-0.03, -0.14], basket: [-0.03, 0.012, 0.085] };
    // ── 材质
    const tpMats = () => {
      const T = (SX.mat = {});
      T.soil = envM(0x7a6450, 0.95); T.soilD = envM(0x4c3a2c, 0.95); T.straw = envM(0xc9b68a, 0.95); T.leaf = envM(0x58793f, 0.85, { side: THREE.DoubleSide }); T.leafD = envM(0x4b6a39, 0.85, { side: THREE.DoubleSide }); T.leafS = envM(0x5f8848, 0.85, { side: THREE.DoubleSide }); T.suck = tpFg(M(0x6aa443, 0.8, { side: THREE.DoubleSide }));          // 剪下来的侧枝：描边、保住绿色，落在土上看得见
      T.stem = envM(0x55703c, 0.85); T.bamboo = envM(0xb9a67a, 0.8); T.frame = envM(0xd6dad9, 0.5); T.film = envM(0xf0f4f5, 0.35, { transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false }); T.roll = envM(0xdfe3e2, 0.6);
      T.path = envM(0xd5c9ad, 0.95); T.wood = envM(0x9a7652, 0.8); T.cloth = envM(0xeeeae0, 0.9); T.cuke = envM(0x4f7a3a, 0.7); T.crate = envM(0xa98758, 0.85);
      T.berry = tpFg(M(0xd8262c, 0.5)); T.calyx = tpFg(M(0x4f7d33, 0.7)); T.tomR = tpFg(M(0xd0302a, 0.45)); T.tomG = tpFg(M(0x8fae4a, 0.55));
      T.basket = tpFg(M(0xffffff, 0.85, { map: tpWicker(), side: THREE.DoubleSide })); T.basket.userData.inkKeepTextures = true; T.rim = tpFg(M(0xa8854e, 0.8));
      T.wet = envM(0x3e2f24, 0.9); T.water = new THREE.MeshBasicMaterial({ color: 0xd6ecf6, transparent: true, opacity: 0.75, toneMapped: false, depthWrite: false });
      T.can = tpFg(M(0x7f9a93, 0.45)); T.steel = tpFg(M(0xb9bec2, 0.35)); T.grip = tpFg(M(0x2c2a2a, 0.6));
    };
    // ── 叶子：一片尖卵形、边上微微翘、叶尖往下弯；tpLeafM 让叶子顺着方向 d 长出去、叶面朝上
    const tpLeafGeo = (w) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(w * 0.95, 0.18, w * 0.75, 0.78, 0, 1); sh.bezierCurveTo(-w * 0.75, 0.78, -w * 0.95, 0.18, 0, 0); const g = new THREE.ShapeGeometry(sh, 5), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i); q.setZ(i, -0.22 * y * y + 0.4 * x * x); } g.computeVertexNormals(); return g; };
    const tpLeafM = (p, d, len, roll = 0) => { const y = d.clone().normalize(), x = new V3().crossVectors(y, tpV(0, 1, 0)); if (x.lengthSq() < 1e-6) x.set(1, 0, 0); x.normalize(); const z = new V3().crossVectors(x, y).normalize(); if (roll) { x.applyAxisAngle(y, roll); z.applyAxisAngle(y, roll); } const m = new THREE.Matrix4().makeBasis(x.multiplyScalar(len), y.multiplyScalar(len), z.multiplyScalar(len)); m.setPosition(p); return m; };
    const tpCompound = (out, geo, base, a, droop, L, n = 2, lf = 0.42) => {          // 番茄那样的复叶：一根叶轴，两边成对的小叶，顶上一片
      const d = tpV(Math.cos(a), -droop, Math.sin(a)).normalize();
      for (let k = 1; k <= n; k++) { const t = k / (n + 0.6), b = base.clone().addScaledVector(d, L * t); for (const sd of [-1, 1]) { const dd = d.clone().applyAxisAngle(tpV(0, 1, 0), sd * 1.0); dd.y -= 0.15; out.push([geo, tpLeafM(b, dd, L * lf * (1 - 0.15 * k), sd * 0.3)]); } }
      out.push([geo, tpLeafM(base.clone().addScaledVector(d, L * 0.95), d, L * lf * 1.1)]);
    };
    const tpWicker = () => canvasTex(256, 64, (x, w, h) => { x.fillStyle = '#c4a368'; x.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = 0; i < 32; i++) { x.fillStyle = (i + j) % 2 ? 'rgba(120,86,40,0.45)' : 'rgba(255,240,200,0.25)'; x.fillRect(i * 8, j * 8 + 1, 7, 6); } x.fillStyle = 'rgba(90,60,25,0.5)'; for (let i = 0; i < 32; i++) x.fillRect(i * 8 + 7, 0, 1, h); });
    // ── 大棚：侧墙竖直、顶上一道拱；后墙和顶盖着薄膜，前面那面卷到侧墙顶上敞开（看得见里面）
    const tpTent = (o) => {
      const g = new THREE.Group(), { len, D, hs, ha } = o, T = SX.mat;
      const outline = (fr) => { const pts = [tpV(0, 0, -D), tpV(0, hs, -D)]; for (let i = 1; i < 16; i++) { const th = Math.PI - (Math.PI * i) / 16; pts.push(tpV(0, hs + ha * Math.sin(th), D * Math.cos(th))); } pts.push(tpV(0, hs, D)); if (fr) pts.push(tpV(0, 0, D)); return pts; };
      const hoop = outline(true), parts = [], NH = Math.round(len / 0.1);
      for (let k = 0; k <= NH; k++) { const x = -len / 2 + (len * k) / NH, path = new THREE.CurvePath(); for (let i = 0; i < hoop.length - 1; i++) path.add(new THREE.LineCurve3(hoop[i].clone().setX(x), hoop[i + 1].clone().setX(x))); parts.push([new THREE.TubeGeometry(path, 40, 0.0017, 4, false), new THREE.Matrix4()]); }
      for (const p of [hoop[1], hoop[9], hoop[hoop.length - 2], tpV(0, hs + ha * Math.sin(Math.PI * 0.75), D * Math.cos(Math.PI * 0.75)), tpV(0, hs + ha * Math.sin(Math.PI * 0.25), D * Math.cos(Math.PI * 0.25))]) { const c = new THREE.CylinderGeometry(0.0013, 0.0013, len, 4); parts.push([c, tpM4(0, p.y, p.z, 0, 0, Math.PI / 2)]); }          // 顺着棚的几根横杆
      g.add(tpSolid(new THREE.Mesh(tpMerge(parts), T.frame), false));
      const thR = 0.8, filmSec = () => { const pts = [tpV(0, 0, -D), tpV(0, hs, -D)]; for (let i = 1; i <= 14; i++) { const th = Math.PI - ((Math.PI - thR) * i) / 14; pts.push(tpV(0, hs + ha * Math.sin(th), D * Math.cos(th))); } return pts; };          // 膜卷到拱上，前面敞到人头顶以上（人脸不隔着膜）
      { const sec = filmSec(), pos = [], idx = [], NX = 8; for (let j = 0; j < sec.length; j++) for (let i = 0; i <= NX; i++) pos.push(-len / 2 + (len * i) / NX, sec[j].y, sec[j].z); for (let j = 0; j < sec.length - 1; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
        const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setIndex(idx); fg.computeVertexNormals(); const f = new THREE.Mesh(fg, T.film); f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; f.renderOrder = 4; g.add(f); }          // 薄膜（半透明）
      { const sec = outline(false), sh = new THREE.Shape(); sh.moveTo(-D, 0); for (const q of sec) sh.lineTo(q.z, q.y); sh.lineTo(D, 0); for (const sd of [-1, 1]) { const eg = new THREE.ShapeGeometry(sh); eg.rotateY(-Math.PI / 2); const e = new THREE.Mesh(eg, T.film); e.position.x = (sd * len) / 2; e.raycast = () => {}; e.userData.noFrame = true; e.userData.noOutline = true; e.renderOrder = 4; g.add(e); } }          // 两头的膜
      { const r = tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, len, 10), T.roll), false); r.rotation.z = Math.PI / 2; r.position.set(0, hs + ha * Math.sin(thR) + 0.003, D * Math.cos(thR) + 0.002); g.add(r); }          // 卷起来的那卷膜
      { const s = tpSolid(new THREE.Mesh(new THREE.BoxGeometry(len, 0.004, D * 2 - 0.01), T.soilD), false); s.position.set(0, 0.0, 0); g.add(s); }          // 棚里的土
      return g;
    };
    // ── 番茄：竹竿、茎、一簇簇叶子、一串串果子；剪枝的两棵在朝人的那边多一根侧枝（剪下来会掉到地上）
    const tpTomato = (x, z, seed, o = {}) => {
      const g = new THREE.Group(), T = SX.mat, leaves = [];
      g.position.set(x, TP.GY, z); g.scale.setScalar(1.2);
      g.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 0.165, 5), T.bamboo)).translateY(0.082).translateX(-0.004));
      g.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0022, 0.15, 5), T.stem)).translateY(0.075));
      const lg = SX.leafGeo || (SX.leafGeo = tpLeafGeo(0.42));
      for (let k = 0; k < 8; k++) { const y = 0.028 + k * 0.0165, a = k * 2.4 + seed; tpCompound(leaves, lg, tpV(0, y, 0), a, 0.35 + 0.2 * tpHash(k, seed), 0.034 + 0.006 * Math.sin(k * 0.8)); }
      for (let k = 0; k < 3; k++) tpCompound(leaves, lg, tpV(0, 0.15, 0), seed + k * 2.1, -0.4, 0.018, 1);          // 顶上新长的几片
      g.add(tpSolid(new THREE.Mesh(tpMerge(leaves), o.dark ? T.leafD : T.leaf)));
      g.userData.toms = [];
      const tom = (lx, ly, lz, r, ripe, extra) => { const em = extra ? tpFg(M(ripe ? 0xd0302a : 0x8fae4a, 0.45)) : null; const m = tpSolid(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), em || (ripe ? T.tomR : T.tomG))); m.userData.noOutline = true; m.scale.set(1, 0.88, 1); m.position.set(lx, ly, lz); g.add(m); const t = { m, r, ripe, lx, ly, lz }; g.userData.toms.push(t); return t; };
      if (o.grow) {          // 剪了枝的这棵：先是几个小的青果，剪完以后长大、变红，再多出几颗
        const s = o.side;
        g.userData.grow = [tom(s * 0.012, 0.1, 0.012, 0.0062, false, true), tom(s * 0.004, 0.094, 0.017, 0.0056, false, true), tom(-s * 0.006, 0.072, 0.014, 0.0058, false, true)];
        g.userData.more = [tom(s * 0.016, 0.081, 0.01, 0.0085, true, true), tom(s * 0.007, 0.124, 0.012, 0.008, true, true), tom(-s * 0.012, 0.115, 0.012, 0.0078, true, true), tom(s * 0.002, 0.058, 0.016, 0.0082, true, true)];
        for (const t of g.userData.more) t.m.scale.setScalar(0.0001);
        g.userData.suck = [];          // 侧枝：一根细枝、两三片叶，长在朝人的那一侧
        for (const [y, n] of [[0.038, 3], [0.062, 2]]) { const sg = new THREE.Group(), lv = []; lv.push([new THREE.CylinderGeometry(0.0011, 0.0014, 0.042, 4), tpM4(0, 0.021, 0, 0, 0, 0)]); tpCompound(lv, SX.leafGeo, tpV(0, 0.038, 0), Math.PI / 2, -0.8, 0.042, 2, 0.55); const m = tpSolid(new THREE.Mesh(tpMerge(lv), T.suck)); sg.add(m); sg.position.set(s * 0.003, y, 0.004); sg.rotation.set(0.2, 0, -s * 0.95); g.add(sg); sg.userData.p0 = sg.position.clone(); sg.userData.r0 = sg.rotation.clone(); g.userData.suck.push(sg); }
      } else {
        tom(0.011, 0.085 + 0.01 * tpHash(seed, 1), 0.01, 0.007, tpHash(seed, 2) > 0.45); tom(-0.008, 0.11, 0.012, 0.0062, tpHash(seed, 3) > 0.6); if (!o.dark) tom(0.004, 0.06, 0.014, 0.0058, false);
      }
      return g;
    };
    // ── 黄瓜：一根根吊绳，藤顺着往上爬，黄瓜垂下来
    const tpCukes = (len) => {
      const g = new THREE.Group(), T = SX.mat, wide = SX.wideGeo || (SX.wideGeo = tpLeafGeo(0.9)), lv = [], ck = [], st = [];
      for (let k = 0; k < 6; k++) { const x = -len / 2 + 0.03 + ((len - 0.06) * k) / 5; for (const z of [-0.03, 0.035]) { st.push([new THREE.CylinderGeometry(0.0006, 0.0006, 0.15, 3), tpM4(x, 0.075, z)]); for (let i = 0; i < 7; i++) { const a = i * 2.1 + k; lv.push([wide, tpLeafM(tpV(x, 0.02 + i * 0.019, z), tpV(Math.cos(a), -0.5, Math.sin(a)), 0.02 + 0.004 * tpHash(i, k))]); } for (let i = 0; i < 2; i++) ck.push([new THREE.CapsuleGeometry(0.0034, 0.022, 3, 6), tpM4(x + (i ? 0.006 : -0.005), 0.05 + i * 0.04 + 0.01 * tpHash(k, z * 10), z + 0.006, 0, 0, i ? 0.08 : -0.06)]); } }
      g.add(tpSolid(new THREE.Mesh(tpMerge(st), T.bamboo), false)); g.add(tpSolid(new THREE.Mesh(tpMerge(lv), T.leafD))); g.add(tpSolid(new THREE.Mesh(tpMerge(ck), T.cuke)));
      return g;
    };
    // ── 草莓：一颗颗心形的果子（顶上一小圈萼片）
    const tpBerryGeo = () => { if (SX.bGeo) return SX.bGeo; const k = 1.25, pts = [[0, -0.0075], [0.0026, -0.0062], [0.0048, -0.003], [0.006, 0.0008], [0.0058, 0.0036], [0.0038, 0.0058], [0, 0.0064]].map(([r, y]) => new THREE.Vector2(r * k, y * k)); SX.bGeo = new THREE.LatheGeometry(pts, 10); SX.cGeo = new THREE.ConeGeometry(0.0046 * k, 0.0026 * k, 6); SX.cGeo.translate(0, 0.0072 * k, 0); return SX.bGeo; };
    const tpBerry = (parent) => { const g = new THREE.Group(), T = SX.mat; g.add(tpSolid(new THREE.Mesh(tpBerryGeo(), T.berry))); g.add(tpSolid(new THREE.Mesh(SX.cGeo, T.calyx))); g.traverse((o) => { if (o.isMesh) o.userData.noOutline = true; }); parent.add(g); return g; };
    const tpBed = () => {          // 两垄草莓：土垄上铺着稻草，一棵棵草莓苗，果子挂在垄两边
      const g = new THREE.Group(), T = SX.mat, { ridges, rx0, rx1, rW, rH } = TPL, soil = [], straw = [], lv = [], fr = [], cx = [], rnd = SX.rndGeo || (SX.rndGeo = tpLeafGeo(0.75));
      tpBerryGeo(); SX.bedSpots = []; SX.wetRidges = [];
      for (const [ri, z] of ridges.entries()) {
        const len = rx1 - rx0, cxm = (rx0 + rx1) / 2;
        soil.push([new THREE.CapsuleGeometry(rW / 2, len - rW, 3, 10), tpM4(cxm, TP.GY - rW / 2 + rH, z, 0, 0, Math.PI / 2, 1, 1, 1)]);
        straw.push([new THREE.BoxGeometry(len - 0.01, 0.002, rW * 0.86), tpM4(cxm, TP.GY + rH + 0.0005, z)]);
        const n = 9; for (let i = 0; i < n; i++) { const x = rx0 + 0.025 + ((len - 0.05) * i) / (n - 1) + (tpHash(ri, i) - 0.5) * 0.008, y = TP.GY + rH + 0.002;
          for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + i * 1.3, q = tpV(x + Math.cos(a) * 0.007, y + 0.012, z + Math.sin(a) * 0.006); lv.push([new THREE.CylinderGeometry(0.0006, 0.0006, 0.013, 3), tpM4(x + Math.cos(a) * 0.0035, y + 0.006, z + Math.sin(a) * 0.003, Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5)]); for (const da of [-0.75, 0, 0.75]) lv.push([rnd, tpLeafM(q, tpV(Math.cos(a + da), 0.15, Math.sin(a + da)), 0.0105)]); }          // 一棵三片复叶，每片三个小叶
          for (const sd of [-1, 1]) { if (tpHash(i * 3 + sd, ri) < 0.25) continue; const bx = x + (tpHash(i, ri * 7 + sd) - 0.5) * 0.01, bz = z + sd * (rW / 2 - 0.002), by = TP.GY + rH - 0.002; const m = tpM4(bx, by, bz, sd * 1.1, tpHash(i, sd) * 2, 0); fr.push([SX.bGeo, m]); cx.push([SX.cGeo, m]); SX.bedSpots.push([bx, by, bz]); }
        }
      }
      g.add(tpSolid(new THREE.Mesh(tpMerge(soil), T.soil))); g.add(tpSolid(new THREE.Mesh(tpMerge(straw), T.straw), false)); SX.bedLeaves = tpSolid(new THREE.Mesh(tpMerge(lv), T.leafS)); g.add(SX.bedLeaves);
      for (const z of ridges) { const len = rx1 - rx0 + 0.006, h = rH + 0.0032, wg = new THREE.BoxGeometry(len, h, rW - 0.009); wg.translate(-len / 2, h / 2, 0); const w = tpSolid(new THREE.Mesh(wg, SX.mat.wet), false); w.position.set(rx1 + 0.003, TP.GY - 0.0004, z); w.scale.x = 0.0001; w.visible = false; g.add(w); SX.wetRidges.push(w); }          // 浇湿的土：从垄的右头往左长
      SX.bedBerries = tpSolid(new THREE.Mesh(tpMerge(fr), T.berry)); SX.bedBerries.userData.noOutline = true; g.add(SX.bedBerries); const cm = tpSolid(new THREE.Mesh(tpMerge(cx), T.calyx)); cm.userData.noOutline = true; g.add(cm);
      return g;
    };
    // ── 竹篮：编织的篮身、一圈篮沿、提梁；里面一堆草莓（装多少由 heap 的缩放定）
    const tpBasket = () => {
      const g = new THREE.Group(), T = SX.mat, pts = [[0.0, 0.0], [0.016, 0.0], [0.019, 0.004], [0.023, 0.024], [0.0235, 0.026]].map(([r, y]) => new THREE.Vector2(r, y));
      g.add(tpSolid(new THREE.Mesh(new THREE.LatheGeometry(pts, 20), T.basket)));
      const rim = tpSolid(new THREE.Mesh(new THREE.TorusGeometry(0.0235, 0.0016, 5, 24), T.rim)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.026; g.add(rim);
      const hd = tpSolid(new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0013, 4, 16, Math.PI), T.rim)); hd.position.y = 0.026; g.add(hd);
      const heap = new THREE.Group(), fr = [], cx = []; tpBerryGeo();
      for (let i = 0; i < 16; i++) { const ring = i < 9 ? 0 : i < 14 ? 1 : 2, a = (i / (ring === 0 ? 9 : ring === 1 ? 5 : 2)) * Math.PI * 2 + ring, r = [0.015, 0.008, 0.002][ring], y = [0.0, 0.006, 0.011][ring], m = tpM4(Math.cos(a) * r, y, Math.sin(a) * r, 1.3 + 0.4 * tpHash(i, 1), a, 0.3, 0.75); fr.push([SX.bGeo, m]); cx.push([SX.cGeo, m]); }
      heap.add(tpSolid(new THREE.Mesh(tpMerge(fr), T.berry))); heap.add(tpSolid(new THREE.Mesh(tpMerge(cx), T.calyx))); heap.traverse((o) => { if (o.isMesh) o.userData.noOutline = true; }); heap.position.y = 0.017; heap.scale.set(0.6, 0.001, 0.6); heap.visible = false; g.add(heap); g.userData.heap = heap;
      return g;
    };
    // ── 小路：从两座棚中间一直通到右前沿的餐桌
    const tpPath = () => { const c = new THREE.CatmullRomCurve3(TPL.path.map(([x, z]) => tpV(x, 0, z))), N = 60, pos = [], idx = []; for (let i = 0; i <= N; i++) { const t = i / N, p = c.getPointAt(t), d = c.getTangentAt(t), w = 0.024 + 0.004 * Math.sin(i * 1.7); const nx = -d.z, nz = d.x; for (const s of [-1, 1]) pos.push(p.x + nx * w * s, tpGY(p.x, p.z) + 0.0008, p.z + nz * w * s); } for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, SX.mat.path); m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; return m; };
    // ── 小餐桌（第 3 段才亮灯）：桌布、两把椅子、一盏灯
    const tpChair = (T) => { const c = new THREE.Group(); c.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.003, 0.032), T.wood)).translateY(0.042)); c.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.04, 0.003), T.wood)).translateY(0.062).translateZ(-0.016)); for (const [x, z] of [[-0.015, -0.014], [0.015, -0.014], [-0.015, 0.014], [0.015, 0.014]]) c.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.042, 4), T.wood)).translateX(x).translateZ(z).translateY(0.021)); return c; };
    const tpTable = () => {          // 第 1 段番茄滚上去的那张桌子（演完就退下）：桌面只有一层桌布，不和木板叠在同一高度
      const g = new THREE.Group(), T = SX.mat;
      g.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.012, 0.079), T.cloth)).translateY(0.072));
      for (const [x, z] of [[-0.048, -0.031], [0.048, -0.031], [-0.048, 0.031], [0.048, 0.031]]) g.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.066, 5), T.wood)).translateX(x).translateZ(z).translateY(0.033));
      for (const sd of [-1, 1]) { const c = tpChair(T); c.position.set(sd * 0.075, 0, 0); c.rotation.y = -sd * Math.PI / 2; g.add(c); }
      return g;
    };
    const tpHome = () => {
      const g = new THREE.Group(), T = SX.mat, parts = (SX.homeParts = []);
      const wallM = envM(0xe2dbd0, 0.9), frameM = envM(0xf3efe8, 0.6), pane = envM(0x2c3b58, 0.4, { emissive: 0x1d2a44, emissiveIntensity: 0.5 }), curtain = envM(0x96a2b0, 0.9), cloth = envM(0xf1ece2, 0.9), rugM = envM(0x8d98a4, 0.95), shadeM = envM(0xf1e3c4, 0.8, { side: THREE.DoubleSide });
      const floor = (SX.homeFloor = new THREE.Group()), FW = TPH.floor[2], FD = TPH.floor[3], planks = canvasTex(512, 416, (x, w, h) => { x.fillStyle = '#b8956c'; x.fillRect(0, 0, w, h); const n = 9; for (let r = 0; r < n; r++) { const y0 = (r * h) / n, off = (r * 173) % w; x.fillStyle = r % 2 ? 'rgba(90,60,30,0.08)' : 'rgba(255,240,210,0.06)'; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(70,45,25,0.55)'; x.fillRect(0, y0, w, 2); for (let c = 0; c < 3; c++) x.fillRect((off + (c * w) / 2.6) % w, y0, 2, h / n); } });          // 方正的木地板：一条条木板，接缝错开
      { const m = new THREE.Mesh(new THREE.BoxGeometry(FW, 0.006, FD), envM(0xffffff, 0.85, { map: planks })); m.position.y = -0.001; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; floor.add(m); }
      floor.position.set(TPH.floor[0], TP.GY, TPH.floor[1]); g.add(floor);
      const part = (o, at, x, z, ry = 0, s0 = 1) => { o.position.set(x, TP.GY, z); o.rotation.y = ry; o.userData.growAt = at; o.userData.s0 = s0; o.scale.setScalar(s0); g.add(o); parts.push(o); return o; };
      { const r = new THREE.Group(), m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), rugM); m.rotation.x = -Math.PI / 2; m.scale.set(0.13, 0.11, 1); m.position.y = 0.0032; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; r.add(m); part(r, 10.9, TPH.c[0], TPH.c[1]); }          // 饭桌下一块地毯
      { const w = new THREE.Group(), x0 = TPH.floor[0] - FW / 2, x1 = TPH.floor[0] + FW / 2, zB = TPH.floor[1] - FD / 2, cx = (x0 + x1) / 2;          // 两面墙围成房间的一角：后墙上开着窗，左边一面短墙
        w.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(FW, 0.24, 0.01), wallM)).translateX(cx).translateY(0.12).translateZ(zB + 0.005));
        w.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.24, 0.2), wallM)).translateX(x0 + 0.005).translateY(0.12).translateZ(zB + 0.1));
        const wx = TPH.c[0], wz = zB + 0.01; w.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.004), frameM)).translateX(wx).translateY(0.15).translateZ(wz + 0.001)); w.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.004), pane)).translateX(wx).translateY(0.15).translateZ(wz + 0.003));
        w.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.09, 0.004), frameM)).translateX(wx).translateY(0.15).translateZ(wz + 0.005)); w.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.004, 0.004), frameM)).translateX(wx).translateY(0.15).translateZ(wz + 0.005));
        for (const sd of [-1, 1]) w.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.13, 0.006), curtain)).translateX(wx + sd * 0.082).translateY(0.145).translateZ(wz + 0.007));
        part(w, 11.0, 0, 0); }
      { const t = new THREE.Group(); t.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.06, 0.012, 32), cloth)).translateY(0.094)); t.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.088, 8), T.wood)).translateY(0.044)); t.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.005, 16), T.wood)).translateY(0.0025)); part(t, 11.15, TPH.c[0], TPH.c[1]); SX.homeTable = t; }          // 圆饭桌，铺着桌布
      part(tpChair(T), 11.3, TPH.chairS[0], TPH.chairS[1], 0, 1.3); part(tpChair(T), 11.35, TPH.chair2[0], TPH.chair2[1], Math.PI / 2, 1.3);
      { const L = new THREE.Group(); L.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.004, 14), T.wood)).translateY(0.002)); L.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.19, 6), T.wood)).translateY(0.095)); SX.lampShade = tpSolid(new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.024, 16, 1, true), shadeM)); SX.lampShade.position.y = 0.2; L.add(SX.lampShade); part(L, 11.4, TPH.lamp[0], TPH.lamp[1]); }          // 落地灯
      g.visible = false; return g;
    };
    // ── 木箱（工具放在上面）、水壶、剪刀
    const tpCrate = () => { const g = new THREE.Group(), T = SX.mat, p = []; for (const y of [0.004, 0.013, 0.022]) for (const z of [-0.015, 0.015]) p.push([new THREE.BoxGeometry(0.044, 0.007, 0.002), tpM4(0, y, z)]); for (const y of [0.004, 0.013, 0.022]) for (const x of [-0.021, 0.021]) p.push([new THREE.BoxGeometry(0.002, 0.007, 0.03), tpM4(x, y, 0)]); p.push([new THREE.BoxGeometry(0.044, 0.002, 0.032), tpM4(0, 0.026, 0)]); g.add(tpSolid(new THREE.Mesh(tpMerge(p), T.crate))); return g; };
    const tpCan = () => {
      const g = new THREE.Group(), T = SX.mat;
      g.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.012, 0.024, 16), T.can)).translateY(0.012));
      g.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0105, 0.003, 16), T.can)).translateY(0.0255));
      { const a = tpV(0.009, 0.006, 0), b = tpV(0.03, 0.028, 0), m = tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.002, a.distanceTo(b), 6), T.can)); m.position.copy(a).add(b).multiplyScalar(0.5); m.rotation.z = -Math.atan2(b.x - a.x, b.y - a.y); g.add(m); const r = tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0034, 0.0016, 0.004, 8), T.steel)); r.position.copy(b); r.rotation.z = m.rotation.z; g.add(r); }          // 壶嘴、喷头
      const h = tpSolid(new THREE.Mesh(new THREE.TorusGeometry(0.0085, 0.0013, 5, 14, Math.PI), T.can)); h.position.set(-0.002, 0.025, 0); g.add(h);
      g.userData.tip = tpV(0.0315, 0.0295, 0); g.userData.grip = tpV(-0.002, 0.0335, 0);
      return g;
    };
    const tpShears = (parent, H) => { const g = new THREE.Group(), T = SX.mat; g.userData.bl = []; for (const s of [-1, 1]) { const b = new THREE.Group(); b.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0016, 0.013, 0.0007), T.steel)).translateY(-0.008)); b.add(tpSolid(new THREE.Mesh(new THREE.TorusGeometry(0.0028, 0.0011, 4, 8), T.grip)).translateY(0.004).translateX(s * 0.002)); g.add(b); g.userData.bl.push(b); } g.position.set(0, -0.022 * H, 0.004 * H); g.rotation.x = 0.4; g.scale.setScalar(TP.PS); parent.add(g); return g; };
    // ── 人：今天的孩子（同一身校服：深蓝外套、白拉链、深色裤子、白球鞋）、农场主（草帽、围裙、胶鞋）
    const tpPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe6c19c, 0.62), top = mk(o.top ?? 0x2c3a5c, 0.78), legs = mk(o.legs ?? 0x272a33, 0.8), shoe = mk(o.shoe ?? 0xeeece6, 0.6);
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: top, upper: top, fore: skin, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      P.handM = mk(o.skin ?? 0xe6c19c, 0.62); for (const hj of P.hand) { const hm = hj.children[0]; hm.material = P.handM; hm.scale.multiplyScalar(1.45); }          // 手单独一种材质：沾泥、点 hands 时只亮手
      P.sleeves = P.el.map((ej) => mesh(limb(0.0205 * H, 0.0168 * H, 0.152 * H, 0.002 * H), top, ej));          // 袖子套在小臂外面，撸起来就缩短
      const hair = mk(o.hair ?? 0x1f1712, 0.9);
      hairCap(P, hair);
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.01 * H, 0.04 * H, 0.03 * H); f.scale.set(1.8, 0.6, 1.0); f.rotation.z = -0.25; }
      if (o.pony) { for (let i = 0; i < 4; i++) { const b = mesh(new THREE.SphereGeometry(0.02 * H * (1 - i * 0.14), 10, 8), hair, P.head, 0, 0.025 * H - i * 0.03 * H, -0.062 * H - i * 0.006 * H); b.scale.set(1, 1.3, 1); } }
      if (o.cap != null) { const cm = mk(o.cap, 0.7), c = mesh(new THREE.SphereGeometry(0.064 * H, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), cm, P.head, 0, 0.018 * H, -0.004 * H); c.scale.set(0.96, 1.05, 1.04); mesh(new THREE.BoxGeometry(0.075 * H, 0.005 * H, 0.05 * H), cm, P.head, 0, 0.034 * H, 0.062 * H).rotation.x = 0.12; }
      if (o.uniform) { const wz = mk(0xf1efe9, 0.7); mesh(new THREE.BoxGeometry(0.012 * H, 0.2 * H, 0.004 * H), wz, P.spine, 0, 0.19 * H, 0.05 * H).rotation.x = -0.06; const c = mesh(new THREE.TorusGeometry(0.026 * H, 0.007 * H, 6, 18), wz, P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2; for (const sl of P.sleeves) { const st = mesh(new THREE.BoxGeometry(0.044 * H, 0.012 * H, 0.044 * H), wz, sl, 0, -0.142 * H, 0); st.userData.cuff = true; } }          // 白拉链、白领、袖口一道白
      if (o.pack != null) { const pm = mk(o.pack, 0.75), g = (P.pack = new THREE.Group()); mesh(new THREE.BoxGeometry(0.12 * H, 0.15 * H, 0.06 * H), pm, g, 0, 0, 0); mesh(new THREE.BoxGeometry(0.1 * H, 0.06 * H, 0.02 * H), pm, g, 0, -0.035 * H, 0.038 * H); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.014 * H, 0.16 * H, 0.008 * H), pm, g, s * 0.035 * H, 0.03 * H, 0.04 * H); g.position.set(0, 0.2 * H, -0.08 * H); P.spine.add(g); P.packM = pm; }
      if (o.apron != null) { const ap = mk(o.apron, 0.85); mesh(new THREE.BoxGeometry(0.1 * H, 0.17 * H, 0.006 * H), ap, P.spine, 0, 0.15 * H, 0.055 * H).rotation.x = -0.1; mesh(new THREE.BoxGeometry(0.12 * H, 0.22 * H, 0.006 * H), ap, P.hips, 0, -0.11 * H, 0.06 * H).rotation.x = 0.05; }          // 妈妈的围裙
      if (o.bun) mesh(new THREE.SphereGeometry(0.03 * H, 12, 10), hair, P.head, 0, 0.035 * H, -0.05 * H);          // 脑后挽个发髻
      if (o.farmer) {
        const ap = mk(0x3f4a3c, 0.8), str = mk(0xd9c38f, 0.85), boot = mk(0x2e3a30, 0.5);
        mesh(new THREE.BoxGeometry(0.11 * H, 0.2 * H, 0.006 * H), ap, P.spine, 0, 0.16 * H, 0.06 * H).rotation.x = -0.08;          // 围裙（胸前一大块）
        const sk = mesh(new THREE.BoxGeometry(0.12 * H, 0.2 * H, 0.006 * H), ap, P.hips, 0, -0.1 * H, 0.062 * H); sk.rotation.x = 0.05;
        for (const i of [0, 1]) mesh(limb(0.03 * H, 0.03 * H, 0.1 * H), boot, P.shin[i], 0, -0.12 * H, 0);          // 胶鞋
        const hat = (P.hat = joint(P.head, 0, 0.05 * H, -0.004 * H)); hat.rotation.x = -0.12;
        mesh(new THREE.CylinderGeometry(0.13 * H, 0.135 * H, 0.008 * H, 28), str, hat); mesh(new THREE.CylinderGeometry(0.058 * H, 0.064 * H, 0.05 * H, 20), str, hat, 0, 0.026 * H, 0);
        mesh(new THREE.CylinderGeometry(0.0645 * H, 0.0645 * H, 0.012 * H, 20), mk(0x5a4630, 0.8), hat, 0, 0.008 * H, 0);          // 草帽、一道深色帽带
        for (const sl of P.sleeves) sl.scale.y = 0.45;          // 袖子本来就挽着
      }
      for (const m of mats) m.userData.inkFg = true;
      P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); return P;
    };
    const tpTableAt = (x, y, z) => { const r = SX.table.rotation.y, k = SX.table.scale.x, q = SX.table.position; return tpV(q.x + k * (x * Math.cos(r) + z * Math.sin(r)), q.y + SX.table.scale.y * y, q.z + k * (-x * Math.sin(r) + z * Math.cos(r))); };          // 桌子本地坐标 → 台面坐标
    const tpGlow = (mats, k) => { for (const m of mats) { m.emissive.copy(m.userData.base || m.color); m.emissiveIntensity = 0.55 * k; } };          // 让一样东西用它自己的颜色亮一下
    // ── 超市货架（第 1 段 because 那句浮现）：两层白铁架，塑料盒里装着番茄
    const tpShelf = () => {
      const g = new THREE.Group(), ms = [], mk = (c, r, op = 1, e = {}) => { const m = tpFg(M(c, r, { transparent: true, opacity: op, ...e })); m.userData.op = op; ms.push(m); return m; };
      const metal = mk(0xe8ebed, 0.5), back = mk(0xcfd5d9, 0.7), box = mk(0xf4fafd, 0.15, 0.42, { depthWrite: false }), red = mk(0xd0302a, 0.45), tag = mk(0xffffff, 0.6);
      for (const x of [-0.042, 0.042]) g.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.09, 0.034), metal)).translateX(x).translateY(0.045));
      g.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.09, 0.002), back)).translateY(0.045).translateZ(-0.017));
      for (const y of [0.012, 0.052]) { g.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.003, 0.034), metal)).translateY(y)); for (const x of [-0.02, 0.02]) { const b = new THREE.Group(); b.position.set(x, y + 0.0095, 0.002); g.add(b); const c = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.016, 0.024), box); c.userData.noOutline = true; c.raycast = () => {}; c.userData.noFrame = true; b.add(c); for (let i = 0; i < 3; i++) { const t = tpSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0055, 12, 8), red)); t.position.set(-0.0095 + i * 0.0095, -0.002, 0.0); t.userData.noOutline = true; b.add(t); } g.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.006, 0.001), tag)).translateX(x).translateY(y - 0.004).translateZ(0.0175)); } }
      g.userData.mats = ms; return g;
    };
    // ── 一篮菜（第 3 段农场主递给 Sam）：番茄、黄瓜、两片菜叶
    const tpVegBasket = () => {
      const g = tpBasket(), red = tpFg(M(0xd0302a, 0.45)), T = SX.mat;
      for (const [x, z] of [[-0.008, -0.006], [0.008, -0.004], [0.0, 0.009], [-0.011, 0.008]]) { const t = tpSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0072, 14, 10), red)); t.position.set(x, 0.027, z); t.userData.noOutline = true; g.add(t); }
      for (const [x, rz] of [[0.006, 1.4], [-0.004, 1.7]]) { const c = tpSolid(new THREE.Mesh(new THREE.CapsuleGeometry(0.0034, 0.026, 3, 6), T.cuke)); c.position.set(x, 0.03, 0.002); c.rotation.set(0.3, 0, rz); g.add(c); }
      for (const a of [0.4, 2.6]) { const l = tpSolid(new THREE.Mesh(SX.wideGeo, T.leafS)); l.position.y = 0.026; l.rotation.set(-0.9, a, 0, 'YXZ'); l.scale.setScalar(0.024); g.add(l); }
      g.scale.setScalar(1.2); return g;
    };
    // ── 晚饭：一盘菜（盘子上番茄、青菜）、日记本、笔
    const tpPlate = () => { const g = new THREE.Group(), red = tpFg(M(0xd0302a, 0.45)), white = tpFg(M(0xf3f1ec, 0.4)), green = tpFg(M(0x5f8848, 0.7)); g.add(tpSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.013, 0.003, 24), white)).translateY(0.0015)); for (let i = 0; i < 5; i++) { const a = i * 1.3, t = tpSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0045, 10, 8), i % 2 ? green : red)); t.position.set(Math.cos(a) * 0.007, 0.0045, Math.sin(a) * 0.006); t.scale.y = 0.7; t.userData.noOutline = true; g.add(t); } return g; };
    const tpNote = () => { const g = new THREE.Group(), page = tpFg(M(0xf6f3ea, 0.8)), cover = tpFg(M(0x3a4a66, 0.7)); for (const s of [-1, 1]) { const p = tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.0012, 0.021), page)); p.position.set(s * 0.0077, 0.0012, 0); p.rotation.z = -s * 0.06; g.add(p); } g.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.0008, 0.023), cover))); const lineM = tpFg(M(0x9aa3ad, 0.8)); for (let i = 0; i < 4; i++) g.add(tpSolid(new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.0003, 0.0006), lineM)).translateX(0.0077).translateY(0.002).translateZ(-0.006 + i * 0.004)); return g; };
    const tpTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * F.root.scale.y + dy, 0);
    const tpHand = (F, i, d = 0.022) => { F.hand[i].updateMatrixWorld(true); return toTH(F.hand[i], 0, -d * F.H, 0); };
    const tpArm = (F, i, thP, w, pole) => { if (w <= 0.001) return; F.root.updateMatrixWorld(true); const loc = F.spine.worldToLocal(TH.localToWorld(thP.clone())); poseArm(F, i, loc, pole || poseV(i ? 1 : -1, -1, 0), w); };          // 一只手够到台面上的一点（权重 w）
    const tpArmL = (F, i, loc, w, pole) => { if (w <= 0.001) return; poseArm(F, i, loc, pole || poseV(i ? 1 : -1, -1, 0), w); };          // 身子坐标里的一点
    // ── 太阳：一个暖色的小日轮挂在农场后面，s = 0 清晨在左边低处，0.5 正午最高，1 傍晚落到右边
    const tpSunAt = (s) => tpV(-0.5 + 1.05 * s, 0.27 + 0.08 * Math.sin(Math.PI * s), -0.46);
    // ── 声音：只在有意义的那一下自己合成（早上几声鸟叫、番茄跳上桌、浇水的水声、傍晚几声虫鸣）；只在朗读时响，拖动、快进时不响
    const tpSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      const env = (g, t, a, d, lv) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(lv, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
      const noise = (secs) => { const b = c.createBuffer(1, Math.ceil(c.sampleRate * secs), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; return s; };
      if (kind === 'birds') for (let i = 0; i < 5; i++) { const t = t0 + i * 0.32 + (i > 2 ? 0.5 : 0), o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(2600 + (i % 2) * 500, t); o.frequency.exponentialRampToValueAtTime(4200, t + 0.06); o.frequency.exponentialRampToValueAtTime(3000, t + 0.13); env(g, t, 0.01, 0.13, 0.05); o.connect(g).connect(SND.out); o.start(t); o.stop(t + 0.2); }
      else if (kind === 'thud') { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(150, t0); o.frequency.exponentialRampToValueAtTime(60, t0 + 0.18); env(g, t0, 0.005, 0.2, 0.12); o.connect(g).connect(SND.out); o.start(t0); o.stop(t0 + 0.3); }
      else if (kind === 'water') { const s = noise(2.6), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.7; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.25); g.gain.setValueAtTime(0.05, t0 + 1.9); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.5); s.connect(f).connect(g).connect(SND.out); s.start(t0); s.stop(t0 + 2.6); }
      else if (kind === 'crickets') for (let i = 0; i < 6; i++) { const t = t0 + i * 0.45, o = c.createOscillator(), am = c.createOscillator(), ag = c.createGain(), g = c.createGain(); o.frequency.value = 4400; am.frequency.value = 28; ag.gain.value = 0.5; am.connect(ag).connect(g.gain); env(g, t, 0.02, 0.22, 0.02); o.connect(g).connect(SND.out); o.start(t); am.start(t); o.stop(t + 0.3); am.stop(t + 0.3); }
    };
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), TP.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), TP.DIR); };          // 只在第一次开始读时取一次景；三段同一个取景，镜头不自己动
    const buildMore = () => {
      frameBox('stage', 0.025, 0.13, -0.02, 0.95, 0.26, 0.42, TH); frameBox('stageC', 0.025, 0.13, 0.07, 0.95, 0.28, 0.6, TH);          // 三段共用的取景
      tpMats(); const T = SX.mat;
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      SX.base = pageBase({ rx: 0.44, rz: 0.33, wob: 0.06, seed: 7, rise: 0.16, color: 0xb9bda6, wash: 0xd6d8cb, washOp: 0.6, h: () => TP.GY }); SX.base.position.set(0.025, 0, -0.03);
      place.add(SX.base);
      SX.pathMesh = tpPath(); place.add(SX.pathMesh);
      { const g = tpTent(TPL.tentA); g.position.set(TPL.tentA.x, TP.GY, TPL.tentA.z); place.add(g); SX.tentA = g; }
      { const g = tpTent(TPL.tentB); g.position.set(TPL.tentB.x, TP.GY, TPL.tentB.z); place.add(g); SX.tentB = g; const c = tpCukes(TPL.tentB.len - 0.04); c.position.set(TPL.tentB.x, TP.GY, TPL.tentB.z); place.add(c); SX.cukes = c; }
      SX.toms = []; SX.tomB = [];
      TPL.tomX.forEach((x, i) => { const grow = i === 1 || i === 2, g = tpTomato(x, TPL.tomZ, i * 3.1 + 1, grow ? { grow: true, side: i === 1 ? -1 : 1 } : {}); place.add(g); SX.toms.push(g); });          // 第 2 棵农场主剪（侧枝朝左，朝着他），第 3 棵 Sam 剪（侧枝朝右）
      TPL.tomX.forEach((x, i) => { const g = tpTomato(x + 0.02, TPL.tomBZ, i * 5.7 + 2, { dark: true }); place.add(g); SX.tomB.push(g); });
      SX.tomF = SX.toms[1]; SX.tomS = SX.toms[2];          // 农场主剪的那棵、Sam 剪的那棵
      SX.bed = tpBed(); place.add(SX.bed);
      SX.baskets = TPL.bask.map(([x, z], i) => { const b = tpBasket(); b.position.set(x, TP.GY, z); b.rotation.y = i * 0.7; b.scale.setScalar(1.2); place.add(b); return b; });
      SX.table = tpTable(); SX.table.position.set(TPL.table[0], TP.GY, TPL.table[1]); SX.table.rotation.y = -0.5; SX.table.scale.setScalar(1.3); SX.table.visible = false; place.add(SX.table);
      SX.crate = tpCrate(); SX.crate.position.set(TPL.crate[0], TP.GY, TPL.crate[1]); SX.crate.rotation.y = 0.2; SX.crate.scale.setScalar(TP.PS); place.add(SX.crate);
      // 太阳
      SX.sun = new THREE.Mesh(new THREE.SphereGeometry(0.024, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffd98a, emissive: 0xffc45a, emissiveIntensity: 1.3, roughness: 1 })); SX.sun.raycast = () => {}; SX.sun.userData.noFrame = true; SX.sun.userData.noOutline = true; place.add(SX.sun);
      SX.sunHalo = glowHalo(0.17, 0xffdd99, 0.55); place.add(SX.sunHalo); SX.sunS = 0.38;
      // 人：Sam（前景，芥黄书包）、同学（扎马尾的女生、戴帽子的男生）、农场主
      SX.sam = tpPerson(TP.H, { uniform: true, pack: 0xc49a3a, fringe: true });
      SX.girl = tpPerson(TP.H * 0.97, { uniform: true, woman: true, pack: 0x6d7a86, pony: true, hair: 0x2a1c14 });
      SX.boy = tpPerson(TP.H * 0.99, { uniform: true, pack: 0x5e6655, cap: 0x2c3a5c });
      SX.farmer = tpPerson(TP.H * 1.1, { farmer: true, top: 0x8ea0b2, legs: 0x3a3a3e, skin: 0xcf9f78, hair: 0x2a2420 });
      SX.kids = [SX.sam, SX.girl, SX.boy]; SX.all = [...SX.kids, SX.farmer];
      ACT.bal.mats.push(...SX.sam.mats); ACT.folk.mats.push(...SX.farmer.mats);
      ACT.chopin.mats.push(T.berry);
      // 地上放下的书包
      SX.packs = SX.kids.map((F) => { const g = new THREE.Group(); mesh(new THREE.BoxGeometry(0.12 * F.H, 0.15 * F.H, 0.06 * F.H), F.packM, g, 0, 0.075 * F.H, 0); mesh(new THREE.BoxGeometry(0.1 * F.H, 0.06 * F.H, 0.02 * F.H), F.packM, g, 0, 0.04 * F.H, 0.038 * F.H); g.visible = false; place.add(g); return g; });
      // 手里的东西：草莓（Sam 摘的两颗、捏烂的一颗、装篮子时手里那颗）、扯下来的叶子、剪刀、水壶
      tpBerryGeo(); SX.sb1 = tpBerry(place); SX.sbC = tpBerry(place); SX.sbCm = tpFg(M(0xd8262c, 0.5)); SX.sbC.children[0].material = SX.sbCm;          // 捏烂的那颗单独一种颜色：捏烂了发暗
      SX.sb2 = tpBerry(place); SX.sbH = tpBerry(place); SX.sbG = tpBerry(place); SX.sbB = tpBerry(place);
      SX.leafC = tpSolid(new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), T.leaf)); SX.leafC.scale.set(0.008, 0.003, 0.006); place.add(SX.leafC);
      SX.shS = tpShears(SX.sam.hand[1], SX.sam.H); SX.shF = tpShears(SX.farmer.hand[0], SX.farmer.H);
      SX.shCrate = new THREE.Group(); { const s = tpShears(SX.shCrate, 0); s.position.set(0, 0, 0); s.rotation.set(Math.PI / 2, 0, 0.6); } SX.shCrate.position.set(TPL.crate[0], TP.GY + 0.038, TPL.crate[1]); place.add(SX.shCrate);
      SX.canS = tpCan(); SX.canG = tpCan(); SX.canB = tpCan(); for (const c of [SX.canS, SX.canG, SX.canB]) { c.scale.setScalar(TP.PS); place.add(c); }
      SX.stream = new THREE.Group(); SX.streams = [0, 1, 2].map(() => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.CylinderGeometry(0.0011, 0.0016, 1, 6), T.water); m.geometry.translate(0, -0.5, 0); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; g.add(m); g.userData.col = m; g.userData.drops = [0, 1, 2, 3, 4].map(() => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.0012, 6, 4), T.water); d.raycast = () => {}; d.userData.noFrame = true; d.userData.noOutline = true; g.add(d); return d; }); g.visible = false; place.add(g); return g; });
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
      SX.pathC = new THREE.CatmullRomCurve3(TPL.path.map(([x, z]) => tpV(x, TP.GY, z)));
      SX.tomRoll = tpSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0075, 16, 12), tpFg(M(0xd0302a, 0.45)))); SX.tomRoll.userData.noOutline = true; place.add(SX.tomRoll);          // 第 1 段从田里滚到餐桌上的那颗番茄
      SX.shelf = tpShelf(); SX.shelf.position.set(TPS.shelf[0], TP.GY, TPS.shelf[1]); SX.shelf.rotation.y = 0.35; SX.shelf.visible = false; place.add(SX.shelf); SX.shelfK = 0;
      SX.vegB = tpVegBasket(); place.add(SX.vegB);
      SX.mum = tpPerson(TP.H * 1.06, { woman: true, top: 0x8a95a3, legs: 0x3b3a40, shoe: 0x3a3232, apron: 0xe2dccf, bun: true, hair: 0x2a1c14, skin: 0xe2bc98 });
      SX.plate = tpPlate(); place.add(SX.plate); SX.note = tpNote(); place.add(SX.note);
      SX.pen = mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.016, 5), tpFg(M(0x2a2a2e, 0.5)), SX.sam.hand[1], 0, -0.004 * TP.H, 0.004 * TP.H); SX.pen.rotation.x = 1.1;
      SX.steam = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; place.add(m); return m; });
      SX.home = tpHome(); place.add(SX.home);
      SX.lampHalo = glowHalo(0.08, 0xffc070, 0); SX.lampPool = glowPool(0.11, 0xffb35c, 0); SX.home.add(SX.lampHalo, SX.lampPool); SX.lampHalo.position.set(TPH.lamp[0], TP.GY + 0.2, TPH.lamp[1]); SX.lampPool.position.set(TPH.c[0] - 0.01, TP.GY + 0.1015, TPH.c[1] - 0.01);
      SX.tomGlow = [T.tomR, T.tomG, ...[SX.toms[1], SX.toms[2]].flatMap((g) => g.userData.toms.map((t) => t.m.material))]; SX.cutGlow = [T.suck, ...[SX.toms[1], SX.toms[2]].flatMap((g) => g.userData.toms.map((t) => t.m.material))];
      SX.glowMats = [...new Set([...SX.tomGlow, ...SX.cutGlow, T.cuke, T.berry, T.calyx, T.basket, T.rim, T.wet])];
      SX.wetDisc = tpSolid(new THREE.Mesh(new THREE.CircleGeometry(0.03, 20), T.wet), false); SX.wetDisc.rotation.x = -Math.PI / 2; SX.wetDisc.position.set(TPL.tomX[3], TP.GY + 0.0035, TPL.tomZ); SX.wetDisc2 = tpSolid(new THREE.Mesh(new THREE.CircleGeometry(0.03, 20), T.wet), false); SX.wetDisc2.rotation.x = -Math.PI / 2; SX.wetDisc2.position.set(0.2, TP.GY + 0.0035, -0.185); SX.wetDisc2.scale.setScalar(0.0001); place.add(SX.wetDisc2);
      SX.sk = {}; for (const k of ['tentB', 'tentA', 'bed', 'props', 'base']) SX.sk[k] = joint(place);          // 农场分几组：第 3 段换到家里时依次沉回书里
      const mv = (k, ...os) => { for (const o of os) if (o) SX.sk[k].add(o); };
      mv('tentB', SX.tentB, SX.cukes); mv('tentA', SX.tentA, ...SX.toms, ...SX.tomB); mv('bed', SX.bed); mv('props', ...SX.baskets, SX.crate, SX.shCrate, SX.canS, SX.canG, SX.canB, ...SX.packs, SX.wetDisc, SX.wetDisc2, SX.sb1, SX.sbC, SX.sb2, SX.sbH, SX.sbG, SX.sbB, SX.leafC, ...SX.streams); mv('base', SX.base, SX.pathMesh); SX.wetDisc.scale.setScalar(0.0001); place.add(SX.wetDisc);
    };
    const ensurePaper = () => {};
    const tpResetPeople = () => {
      for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.ride = false; F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; }
      for (const g of SX.packs) g.visible = false; for (const F of SX.kids) { F.pack.visible = true; for (const s of F.sleeves) s.scale.y = 1; tpTint(F.handM, 0xe6c19c, 0xe6c19c, 0); }
      for (const b of [SX.sb1, SX.sbC, SX.sb2, SX.sbH, SX.sbG, SX.sbB]) b.visible = false; SX.leafC.visible = false;
      SX.shS.visible = false; SX.shF.visible = false; SX.shCrate.visible = true;
      for (const c of [SX.canS, SX.canG, SX.canB]) c.visible = false; for (const s of SX.streams) s.visible = false;
      for (const b of SX.baskets) { b.userData.heap.visible = false; b.userData.heap.scale.set(0.6, 0.001, 0.6); }
      for (const w of SX.wetRidges) { w.visible = false; w.scale.x = 0.0001; w.userData.k = 0; } SX.wetDisc.scale.setScalar(0.0001); SX.wetDisc2.scale.setScalar(0.0001);
      for (const g of [SX.tomF, SX.tomS]) { for (const s of g.userData.suck) { s.position.copy(s.userData.p0); s.rotation.copy(s.userData.r0); s.parent !== g && g.add(s); } for (const t of g.userData.grow) { t.m.scale.set(1, 0.88, 1); } for (const t of g.userData.more) t.m.scale.setScalar(0.0001); }
      SX.mum.root.visible = false; SX.shelfK = 0; SX.shelf.visible = false; SX.on = null;
    };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); tpResetPeople(); SP.off.set(0.35, 1.75, 0.8); SX.lampK = 0; };
    const KEEP = { p1: [], p2: [], p3: [] };
    const sceneTo = (key) => {          // 换段：地方一直在；这一段用不着的人退场
      PIECES.forEach((P, i) => { if (P.to > 0) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) { F.root.visible = false; }
      SX.keepP.to = 1; SX.on = key;          // 人和东西都留在台上：新的一段从上一段停下的样子接着演
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const tpFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = tpFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const tpPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };          // 第 2、3 段点词跳过去时农场直接在（不重新长一遍）          // 每一段开头：农场在
    // ── 走路：关键帧 [时间, x, z]，两帧之间匀速走；走的时候朝着走的方向
    const tpTrack = (keys, T) => {
      if (T <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], mv: false, yaw: null };
      for (let i = 0; i < keys.length - 1; i++) { const [t0, x0, z0] = keys[i], [t1, x1, z1] = keys[i + 1]; if (T < t1) { const k = (T - t0) / (t1 - t0), mv = x0 !== x1 || z0 !== z1; return { x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, mv, yaw: mv ? Math.atan2(x1 - x0, z1 - z0) : null }; } }
      const L = keys[keys.length - 1]; return { x: L[1], z: L[2], mv: false, yaw: null };
    };
    const tpStep = (keys, T, d = 0) => { let v = d; for (const [t, x] of keys) if (T >= t) v = x; return v; };          // 到了某个时刻换成某个值（朝向、表情）
    const tpApply = (F, tr, yaw, pose, dt) => {
      F.root.visible = true; F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = tpGY(tr.x, tr.z);
      const want = tr.mv ? tr.yaw : yaw, d = Math.atan2(Math.sin(want - F.root.rotation.y), Math.cos(want - F.root.rotation.y)); F.root.rotation.y += d * Math.min(1, dt * 8);
      poseSet(F, tr.mv ? { walk: 1, ...(pose.hold ? { hold: pose.hold } : {}) } : pose);
    };
    const tpFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    const tpCanAt = (c, F, i, tilt, yawOff = -Math.PI) => {          // 水壶挂在手上：提手在手心，往前倒就绕提手转
      const h = tpHand(F, i, 0.012), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, F.root.rotation.y + yawOff, -tilt));
      c.quaternion.copy(q); c.position.copy(h).sub(c.userData.grip.clone().multiplyScalar(c.scale.x).applyQuaternion(q)); c.visible = true;
    };
    const tpPour = (sg, c, on, T) => {          // 水从壶嘴流到地上，几滴水往下掉
      sg.visible = on > 0.02; if (!sg.visible) return;
      c.updateMatrixWorld(true); const tip = toTH(c, c.userData.tip.x, c.userData.tip.y, c.userData.tip.z), gy = TP.GY + 0.004, L = Math.max(0.002, tip.y - gy);
      const col = sg.userData.col; col.position.copy(tip); col.scale.set(on, L, on); col.rotation.set(0, 0, 0);
      sg.userData.drops.forEach((d, i) => { const u = ((T * 2.6 + i / 5) % 1); d.position.set(tip.x + Math.sin(i * 2.1) * 0.003, tip.y - u * L, tip.z + Math.cos(i * 1.7) * 0.003); d.visible = on > 0.5; });
      return tpV(tip.x, gy, tip.z);
    };
    // ── 第 2 段的戏：全部按朗读时间算（停、拨、点词都对得上）。ppl = false 时只摆“这一天做到哪儿了”的痕迹（第 1 段用 T < 0 的样子，第 3 段用做完的样子）
    const tpP2 = (T, dt, ppl = true) => {
      const Sm = SX.sam, Gl = SX.girl, By = SX.boy, Fm = SX.farmer, pk = TPS.pk, H = Sm.H;
      // 太阳：In the afternoon 那几秒从左上移到右边，光跟着暖一点
      SX.sunS = tpLerp(0.38, 0.74, tpRk(T, 9.7, 11.5));
      const pourS = tpWin(T, 18.35, 18.5, 19.2, 19.45), pourB = tpWin(T, 18.15, 18.3, 19.3, 19.5), pourG = tpWin(T, 17.95, 18.15, 19.3, 19.5);
      if (ppl) {
        // —— Sam：放下包（搁在木箱上）→ 蹲在两垄中间摘草莓 → 去木箱拿剪刀、到番茄前 → 拿水壶回到垄沟里，顺着前一垄浇
        const sTr = tpTrack([[0, ...TPS.s0], [1.3, ...TPS.s0], [1.7, -0.04, 0.0], [2.15, ...pk], [9.75, ...pk], [10.15, -0.04, 0.05], [10.5, -0.02, -0.022], [10.85, -0.02, -0.022], [11.2, ...TPS.to], [17.25, ...TPS.to], [17.5, -0.085, -0.045], [17.75, -0.085, -0.045], [18.35, ...TPS.w0], [19.3, ...TPS.w1]], T);
        if (T > 18.35) sTr.mv = false;          // 边浇边慢慢往左挪：身子朝着垄，不算走路
        const sYaw = tpStep([[0, -1.3], [0.4, 0.7], [2.15, 0.35], [4.1, 0.85], [4.45, 0.35], [7.55, 0.85], [7.98, 0.5], [10.5, 2.2], [11.2, -1.3], [14.9, -1.05], [17.4, -1.6], [18.35, -Math.PI / 2], [19.4, 0.3]], T);
        const sPose = { crouch: tpWin(T, 2.15, 2.45, 9.6, 9.95) + 0.55 * tpWin(T, 17.45, 17.6, 17.75, 17.95) + 0.3 * tpWin(T, 10.5, 10.65, 10.75, 10.9), carry: tpWin(T, 0.2, 0.45, 0.8, 1.0),
          back: 0.6 * tpWin(T, 19.4, 19.75, 20.6, 20.95), pant: 0.8 * tpWin(T, 21.4, 21.6, 22.85, 23.05), bow: 0.7 * tpRk(T, 23.05, 23.4) };
        tpApply(Sm, sTr, sYaw, sPose, dt);
        Sm.lookTo = tpStep([[0, 0], [11.2, 0.25], [12.65, 0], [19.6, 0.75], [20.2, -0.85], [21.0, 0]], T);
        tpFace(Sm, tpStep([[0, 'smile'], [2.3, 'focus'], [3.25, 'joy'], [4.5, 'focus'], [5.0, 'surprise'], [6.3, 'focus'], [7.1, 'proud'], [7.9, 'focus'], [11.2, 'listen'], [12.65, 'focus'], [15.6, 'surprise'], [16.5, 'joy'], [17.3, 'focus'], [19.45, 'smile'], [21.45, 'sad'], [23.0, 'joy']], T));
        // —— 女生：蹲在后一垄后面摘；捧着草莓走到第二只篮子倒进去；下午站在番茄棚右头看；给右头那棵番茄浇水
        const gTr = tpTrack([[0, ...TPS.g0], [1.15, ...TPS.g0], [1.45, 0.07, 0.0], [2.2, -0.12, -0.02], [7.4, -0.12, -0.02], [7.8, -0.01, 0.03], [8.25, 0.04, 0.145], [9.9, 0.04, 0.145], [10.35, 0.085, 0.0], [10.8, 0.06, -0.125]], T);
        tpApply(Gl, gTr, tpStep([[0, -1.6], [2.2, 0.05], [8.25, 0.0], [10.8, -1.45], [17.25, -0.45], [17.75, -1.3]], T), { crouch: tpWin(T, 2.25, 2.55, 7.25, 7.45) + 0.5 * tpWin(T, 17.3, 17.45, 17.6, 17.75), hold: tpWin(T, 7.35, 7.5, 8.55, 8.7) }, dt);
        Gl.lookTo = tpStep([[0, 0], [2.3, 0], [10.8, 0.2], [19.5, 0.4], [21, 0.2]], T);
        // —— 男生：蹲在后一垄后面摘；捧着走到第三只篮子；下午站在路上看；浇黄瓜
        const bTr = tpTrack([[0, 0.075, 0.015], [1.8, 0.075, 0.015], [3.1, -0.22, -0.03], [7.5, -0.22, -0.03], [8.1, -0.03, 0.0], [8.8, 0.115, 0.15], [9.95, 0.115, 0.15], [10.85, 0.135, -0.1], [17.75, 0.135, -0.1], [18.1, 0.19, -0.125]], T);
        tpApply(By, bTr, tpStep([[0, -0.6], [3.1, 0.05], [8.8, 0.0], [10.85, -1.6], [17.3, 1.9], [18.1, Math.PI - 0.35], [19.6, 0.6]], T), { crouch: tpWin(T, 3.1, 3.35, 7.35, 7.55) + 0.5 * tpWin(T, 17.4, 17.55, 17.7, 17.85), hold: tpWin(T, 7.45, 7.6, 8.95, 9.1) }, dt);
        By.lookTo = tpStep([[0, -0.3], [3.1, 0], [10.9, 0.1], [19.5, -0.3], [21, 0]], T);
        // —— 农场主：先在棚口抱着胳膊看；下午走到番茄前，边讲边示范剪
        const fTr = tpTrack([[0, -0.29, -0.04], [9.8, -0.29, -0.04], [10.4, ...TPS.ft]], T);
        tpApply(Fm, fTr, tpStep([[0, 0.6], [10.4, 1.3], [12.7, 1.0], [14.8, 0.85]], T), { hug: tpWin(T, -1, -0.5, 9.7, 9.95) + tpRk(T, 17.3, 17.7), talk: tpWin(T, 10.45, 10.7, 11.25, 11.45) + tpWin(T, 12.7, 12.95, 14.6, 14.9) * 0.6 }, dt);
        Fm.lookTo = tpStep([[0, 0.2], [10.4, 0], [11.45, -0.15], [12.65, 0.45], [14.8, 0.2]], T);
        tpFace(Fm, tpStep([[0, 'smile'], [10.4, 'listen'], [11.4, 'focus'], [12.65, 'smile']], T));
        for (const F of SX.all) poseTick(F, SX.t, dt);
      }
      // ——— 手上的动作（在动作库的姿势之上再叠）、跟着手走的东西
      // 放下书包（Sam 的搁在木箱上，同学的靠在木箱边）、撸袖子
      const packAt = [[TPL.crate[0] + 0.006, TP.GY + 0.038, TPL.crate[1]], [0.022, TP.GY, -0.088], [0.048, TP.GY, 0.024]];
      for (const [j, F] of SX.kids.entries()) {
        const t0 = 0.75 + j * 0.12, k = tpRk(T, t0, t0 + 0.3), g = SX.packs[j]; F.pack.visible = T < t0; g.visible = T >= t0;
        if (g.visible) { const b = tpV(...packAt[j]); if (k < 1) { F.root.updateMatrixWorld(true); g.position.copy(toTH(F.spine, 0, 0.13 * F.H, -0.08 * F.H).lerp(b, k)); } else g.position.copy(b); g.rotation.set(0, j * 0.8 + 0.3, (1 - k) * 0.4); }
        const r0 = tpRk(T, 1.05 + j * 0.1, 1.3 + j * 0.1), r1 = tpRk(T, 1.3 + j * 0.1, 1.55 + j * 0.1); F.sleeves[0].scale.y = 1 - 0.58 * r0; F.sleeves[1].scale.y = 1 - 0.58 * r1;
        if (ppl) { tpArmL(F, 1, poseV(-0.03 * F.H, 0.22 * F.H, 0.13 * F.H), tpWin(T, 0.98 + j * 0.1, 1.08 + j * 0.1, 1.28 + j * 0.1, 1.36 + j * 0.1), poseV(1, -1, 0.5)); tpArmL(F, 0, poseV(0.03 * F.H, 0.22 * F.H, 0.13 * F.H), tpWin(T, 1.25 + j * 0.1, 1.35 + j * 0.1, 1.52 + j * 0.1, 1.62 + j * 0.1), poseV(-1, -1, 0.5)); }
      }
      // 摘草莓（左手）：sb1 摘下来举着看 → 放进篮子；sbC 一把抓烂；sb2 慢慢捏住一拧，完整的一颗
      const zb = TPL.ridges[1] - TPL.rW / 2 + 0.002, spot = (dx, dz = zb) => tpV(pk[0] + dx, TP.GY + TPL.rH - 0.001, dz);
      const P1 = spot(0.0), PC = spot(-0.03), P2 = spot(0.018), B1 = SX.baskets[0].position.clone().setY(TP.GY + 0.034);
      let loopB = 0;
      if (ppl) {
        const chest = poseV(0.035 * H, 0.27 * H, 0.17 * H), chestHi = poseV(0.03 * H, 0.33 * H, 0.15 * H);
        tpArm(Sm, 1, P1.clone().add(tpV(0, 0.004, 0)), tpWin(T, 2.5, 2.8, 2.95, 3.15)); tpArmL(Sm, 1, chestHi, tpWin(T, 2.95, 3.2, 4.08, 4.18)); tpArm(Sm, 1, B1, tpWin(T, 4.1, 4.24, 4.32, 4.45));
        tpArm(Sm, 1, PC.clone().add(tpV(0, 0.002, 0)), tpWin(T, 4.72, 4.86, 4.98, 5.12)); tpArmL(Sm, 1, chest, tpWin(T, 5.0, 5.2, 6.2, 6.35));
        tpArm(Sm, 1, P2.clone().add(tpV(0, 0.003, 0)), tpWin(T, 6.3, 6.8, 7.0, 7.12)); tpArmL(Sm, 1, chestHi, tpWin(T, 7.0, 7.2, 7.6, 7.72)); tpArm(Sm, 1, B1, tpWin(T, 7.62, 7.78, 7.86, 7.98));
        if (T > 6.8 && T < 7.02) Sm.hand[1].rotation.y = Math.sin((T - 6.8) * 28) * 0.9;          // 捏住一拧
        if (T > 8.0 && T < 9.55) { const u = ((T - 8.0) / 0.5) % 1; loopB = u; const side = u < 0.5; tpArm(Sm, 1, side ? spot(-0.01 + 0.012 * Math.sin(T * 3)) : B1, Math.sin(Math.min(1, (side ? u : u - 0.5) * 2) * Math.PI) * 0.95); }          // 接着摘、往篮子里放
        Sm.root.updateMatrixWorld(true);
      }
      const atHand = (b, F, i) => { b.position.copy(tpHand(F, i, 0.03)); b.rotation.set(0, 0, Math.PI); b.scale.setScalar(1.3); b.visible = true; };
      const sb1 = SX.sb1; if (T < 2.95) { sb1.position.copy(P1); sb1.rotation.set(-1.1, 0.4, 0); sb1.scale.setScalar(1); sb1.visible = true; } else if (T < 4.32) atHand(sb1, Sm, 1); else sb1.visible = false;
      const sbC = SX.sbC; tpTint(SX.sbCm, 0xd8262c, 0x7e1820, tpRk(T, 4.95, 5.1));
      if (T < 4.95) { sbC.position.copy(PC); sbC.rotation.set(-1.1, 1.2, 0); sbC.scale.setScalar(1); sbC.visible = true; }
      else if (T < 6.25) { atHand(sbC, Sm, 1); const sq = tpRk(T, 4.95, 5.08); sbC.scale.set(1.3 * (1 + 0.5 * sq), 1.3 * (1 - 0.55 * sq), 1.3 * (1 + 0.5 * sq)); }
      else { const k = tpRk(T, 6.25, 6.5), b = tpV(pk[0] + 0.022, TP.GY + 0.002, pk[1] + 0.012); if (k < 1) sbC.position.copy(tpHand(Sm, 1, 0.024).lerp(b, k)); else sbC.position.copy(b); sbC.rotation.set(Math.PI / 2, 0.4, 0); sbC.scale.set(1.5, 0.45, 1.5); sbC.visible = true; }          // 捏烂的那颗掉在脚边
      const lf = SX.leafC; lf.visible = T > 4.95; if (lf.visible) { const b = tpV(pk[0] + 0.032, TP.GY + 0.002, pk[1] + 0.004); if (T < 6.25) { lf.position.copy(tpHand(Sm, 1, 0.03)).add(tpV(0.005, 0.005, 0)); lf.rotation.set(0.5, 0, 0.8); } else { const k = tpRk(T, 6.25, 6.55); if (k < 1) lf.position.lerp(b, k); else lf.position.copy(b); lf.rotation.set(0, 0.5, 0); } }          // 连带扯下来的叶子
      const sb2 = SX.sb2; if (T < 7.02) { sb2.position.copy(P2); sb2.rotation.set(-1.1, 2.0, 0); sb2.scale.setScalar(1); sb2.visible = true; } else if (T < 7.86) atHand(sb2, Sm, 1); else sb2.visible = false;
      if (loopB >= 0.25 && loopB < 0.95) atHand(SX.sbH, Sm, 1); else SX.sbH.visible = false;
      // 同学：摘、捧着走到篮子边倒进去
      for (const [F, b, hold, tip, pTime] of [[Gl, SX.sbG, tpWin(T, 7.35, 7.5, 8.55, 8.7), tpWin(T, 8.5, 8.65, 8.8, 8.95), 2.35], [By, SX.sbB, tpWin(T, 7.45, 7.6, 8.95, 9.1), tpWin(T, 8.9, 9.05, 9.2, 9.35), 3.2]]) {
        if (ppl && T > pTime + 0.3 && T < 7.25) { const u = ((T - pTime) / 0.7) % 1, tgt = tpV(F.root.position.x + Math.sin(F.root.rotation.y) * 0.05 + (u - 0.5) * 0.02, TP.GY + TPL.rH, F.root.position.z + Math.cos(F.root.rotation.y) * 0.05); tpArm(F, 0, tgt, Math.sin(u * Math.PI) * 0.9); }
        if (ppl && hold > 0.05) { F.root.updateMatrixWorld(true); b.visible = true; b.position.copy(tpHand(F, 0, 0.02)).lerp(tpHand(F, 1, 0.02), 0.5).add(tpV(0, 0.008, 0)); b.scale.setScalar(1.4); } else b.visible = false;
        if (ppl && tip > 0.01) { tpArmL(F, 0, poseV(-0.02 * F.H, 0.2 * F.H, 0.24 * F.H), tip); tpArmL(F, 1, poseV(0.02 * F.H, 0.2 * F.H, 0.24 * F.H), tip); }
      }
      // 篮子一只只满起来（左、中、右）
      const fills = [0.1 * tpRk(T, 4.3, 4.45) + 0.08 * tpRk(T, 7.84, 7.95) + 0.82 * tpRk(T, 7.95, 8.55), tpRk(T, 8.6, 9.0), tpRk(T, 9.0, 9.4)];
      SX.baskets.forEach((b, i) => { const h = b.userData.heap, f = fills[i], bump = Math.sin(tpC((f - 0.85) / 0.15) * Math.PI) * 0.12; h.visible = f > 0.01; h.scale.set(0.62 + 0.38 * f + bump * 0.5, Math.max(0.001, f) * (1 + bump), 0.62 + 0.38 * f + bump * 0.5); h.position.y = 0.006 + 0.016 * f; });
      // 剪枝：农场主先剪（12.15 剪下），Sam 学着剪两下（13.1 枝、13.75 叶）
      const suckAt = (g, k) => { const sg = g.userData.suck[k]; g.updateMatrixWorld(true); return toTH(sg, 0, 0.004, 0); };
      if (ppl) {
        tpArm(Fm, 0, suckAt(SX.tomF, 0).add(tpV(-0.005, 0.0, 0.006)), tpWin(T, 11.4, 11.75, 12.55, 12.8), poseV(-1, -1, 0));
        tpArm(Sm, 1, suckAt(SX.tomS, 0).add(tpV(0.005, 0.002, 0.008)), tpWin(T, 12.6, 12.85, 13.2, 13.35), poseV(1, -1, 0)); tpArm(Sm, 1, suckAt(SX.tomS, 1).add(tpV(0.005, 0.002, 0.008)), tpWin(T, 13.35, 13.55, 13.85, 14.05), poseV(1, -1, 0));
      }
      SX.shF.visible = T > 9.75; SX.shS.visible = T > 10.75 && T < 17.6; SX.shCrate.visible = !SX.shS.visible;
      SX.shCrate.position.set(TPL.crate[0] - 0.012, TP.GY + 0.038, TPL.crate[1] + 0.008);
      const snip = (sh, t0) => { const k = T > t0 - 0.2 && T < t0 + 0.15 ? Math.max(0, 1 - Math.abs(T - t0) / 0.15) : 0, open = 0.35 * (1 - k); sh.userData.bl[0].rotation.z = open; sh.userData.bl[1].rotation.z = -open; };
      snip(SX.shF, 12.15); if (T < 13.4) snip(SX.shS, 13.1); else snip(SX.shS, 13.75);
      const fall = (g, k, t0, dx) => { const sg = g.userData.suck[k], f = tpRk(T, t0, t0 + 0.4); if (f <= 0) { sg.position.copy(sg.userData.p0); sg.rotation.copy(sg.userData.r0); return; } const p1 = tpV(dx, 0.003, 0.016 + k * 0.01); sg.position.copy(sg.userData.p0).lerp(p1, f); sg.position.y += Math.sin(f * Math.PI) * 0.008; sg.rotation.set(tpLerp(sg.userData.r0.x, Math.PI / 2 - 0.15, f), tpLerp(sg.userData.r0.y, 0.5 + k * 0.8, f), tpLerp(sg.userData.r0.z, -0.2, f)); };          // 剪下来的侧枝落到棚口的土上，平躺着，朝外
      fall(SX.tomF, 0, 12.15, -0.018); fall(SX.tomF, 1, 99, 0); fall(SX.tomS, 0, 13.1, -0.006); fall(SX.tomS, 1, 13.75, 0.012);
      // 剪过的两棵：果子长大、变红，多出几颗（15.45–16.9）；没剪的不变
      for (const [gi, g] of [SX.tomF, SX.tomS].entries()) {
        g.userData.grow.forEach((t, i) => { const k = tpRk(T, 15.45 + i * 0.15 + gi * 0.1, 16.3 + i * 0.15 + gi * 0.1), r = 1 + 0.6 * k; t.m.scale.set(r, r * 0.88, r); tpTint(t.m.material, 0x8fae4a, 0xd0302a, k); });
        g.userData.more.forEach((t, i) => { const k = tpRk(T, 15.8 + i * 0.18 + gi * 0.08, 16.4 + i * 0.18 + gi * 0.08), r = Math.max(0.0001, k) * (1 + 0.15 * Math.sin(tpC(k) * Math.PI)); t.m.scale.set(r, r * 0.88, r); });
      }
      // 浇水：三把水壶（Sam 顺着前一垄浇、男生浇黄瓜、女生浇番茄根）
      for (const [c, [x, z], tUp] of [[SX.canS, TPS.canS, 17.6], [SX.canG, TPS.canG, 17.45], [SX.canB, TPS.canB, 17.55]]) if (T < tUp) { c.position.set(x, TP.GY, z); c.rotation.set(0, 0.4, 0); c.visible = true; }
      const canEnd = tpV(TPS.w1[0] + 0.03, TP.GY + 0.006, TPS.w1[1] + 0.036);          // 浇完放在前一垄边上（不挡垄沟）
      if (T >= 17.6) {
        if (!ppl) { if (T > 21.25) { SX.canS.position.copy(canEnd); SX.canS.rotation.set(0, -0.6, 0); } }
        else if (T <= 20.95) { tpArmL(Sm, 1, poseV(0.1 * H, (0.2 + 0.05 * pourS) * H, 0.07 * H), tpRk(T, 17.6, 17.8), poseV(1, -1, 0)); Sm.root.updateMatrixWorld(true); tpCanAt(SX.canS, Sm, 1, 0.75 * pourS, 0); }
        else { const k = tpRk(T, 20.95, 21.25); tpArmL(Sm, 1, poseV(0.1 * H, (0.2 - 0.12 * k) * H, 0.07 * H), 1 - k * 0.6, poseV(1, -1, 0)); Sm.root.updateMatrixWorld(true); tpCanAt(SX.canS, Sm, 1, 0, 0); SX.canS.position.lerp(canEnd, k); if (k >= 1) SX.canS.rotation.set(0, -0.6, 0); }
      }
      const gw = tpPour(SX.streams[0], SX.canS, ppl && T >= 17.6 ? pourS : 0, T);
      if (ppl && T >= 17.45) { tpArmL(Gl, 1, poseV(0.09 * Gl.H, (0.22 + 0.05 * pourG) * Gl.H, 0.1 * Gl.H), tpRk(T, 17.45, 17.65)); Gl.root.updateMatrixWorld(true); tpCanAt(SX.canG, Gl, 1, 0.8 * pourG, -Math.PI / 2); }
      tpPour(SX.streams[1], SX.canG, ppl && T >= 17.45 ? pourG : 0, T);
      if (ppl && T >= 17.55) { tpArmL(By, 0, poseV(-0.1 * By.H, (0.2 + 0.05 * pourB) * By.H, 0.09 * By.H), tpRk(T, 17.55, 17.75)); By.root.updateMatrixWorld(true); tpCanAt(SX.canB, By, 0, 0.75 * pourB, -Math.PI / 2); }
      const bw = tpPour(SX.streams[2], SX.canB, ppl && T >= 17.55 ? pourB : 0, T);
      // 浇过的土发深：从垄的右头一直长到水落到的地方，之后留着
      const wk = (x) => tpC((TPL.rx1 + 0.003 - x) / (TPL.rx1 - TPL.rx0 + 0.006)), wR = SX.wetRidges[1];
      if (T < 18.3) wR.userData.k = 0; else if (!ppl) wR.userData.k = wk(TPS.w1[0] - 0.008); else if (pourS > 0.4 && gw) wR.userData.k = Math.max(wR.userData.k || 0, wk(gw.x - 0.008));
      wR.visible = wR.userData.k > 0.002; wR.scale.x = Math.max(0.0001, wR.userData.k); SX.wetRidges[0].visible = false;
      if (bw) SX.wetDisc2.position.set(bw.x, TP.GY + 0.0035, bw.z);
      SX.wetDisc2.scale.setScalar(Math.max(0.0001, tpRk(T, 18.3, 19.3))); SX.wetDisc.scale.setScalar(Math.max(0.0001, tpRk(T, 18.1, 19.2)));
      // 手：摘草莓、剪枝、浇水，一点点沾上泥
      tpTint(Sm.handM, 0xe6c19c, 0x7a5a40, 0.35 * tpRk(T, 2.6, 9.5) + 0.25 * tpRk(T, 12.5, 14) + 0.25 * tpRk(T, 17.5, 19.3));
      if (ppl) {
        // 擦汗（左手从额头抹过去）、看自己的手（两手摊在胸前）
        const sw = tpC((T - 22.05) / 0.75); tpArmL(Sm, 1, poseV((0.05 - 0.09 * sw) * H, 0.43 * H, 0.085 * H), tpWin(T, 21.75, 22.0, 22.75, 22.98), poseV(1, 0.3, 0));
        const k = tpRk(T, 23.0, 23.35); tpArmL(Sm, 0, poseV(-0.045 * H, 0.29 * H, 0.15 * H), k, poseV(-1, -1, 0)); tpArmL(Sm, 1, poseV(0.045 * H, 0.29 * H, 0.15 * H), k, poseV(1, -1, 0)); if (k > 0) for (const i of [0, 1]) Sm.hand[i].rotation.x = -1.3 * k;
      }
      // 别的段的东西：番茄停在桌上（第 1 段滚过去的）、货架收着、晚饭的东西收着、果子不发亮
      SX.table.visible = false; SX.tomRoll.visible = false; SX.home.visible = false; for (const k in SX.sk) { SX.sk[k].visible = true; SX.sk[k].scale.set(1, 1, 1); SX.sk[k].position.y = 0; }
      SX.shelfTo = 0; tpGlow(SX.glowMats, 0); tpGlow([SX.mat.frame], 0);
      SX.vegB.position.set(...TPS.veg0); SX.vegB.rotation.set(0, 0.4, 0); SX.vegB.visible = true;
      for (const o of [SX.plate, SX.note, SX.pen]) o.visible = false; SX.mum.root.visible = false; for (const s of SX.steam) s.visible = false; SX.lampK = 0;
      SX.sun.scale.setScalar(1); SX.sunHalo.material.opacity = 0.55;
    };
    // ── 第 1 段：上午到农场。走进来 → 擦汗、咧嘴笑 → 太阳升起来，在棚子之间东看西看 → 番茄、黄瓜、一棚的果菜一样样亮 → 农场主讲，一颗番茄从田里顺着小路滚到餐桌上 → Sam 凑近番茄藤，身边浮出一格超市货架
    const tpP1 = (T, dt) => {
      tpP2(-1, dt, false);
      const Sm = SX.sam, Gl = SX.girl, By = SX.boy, Fm = SX.farmer, H = Sm.H;
      SX.sunS = tpLerp(0.14, 0.36, tpRk(T, 5.0, 7.4));
      // 番茄从田里滚到餐桌上（15.85 掉下来，16.05–16.55 滚到小路，16.55–17.5 顺着小路，17.5–17.9 跳上桌）
      { const k = tpRk(T, 15.4, 16.0) * (1 - tpRk(T, 18.45, 19.1)); SX.table.visible = k > 0.005; SX.table.scale.set(1.3, 1.3 * Math.max(0.001, k), 1.3); SX.tomRoll.visible = T < 19.1; }          // 桌子：讲到“到餐桌上”之前从书页里长出来，演完沉回去
      const tr = SX.tomRoll, top = tpTableAt(-0.012, 0.078 + 0.0075 / 1.3, 0.014), p0 = tpV(TPL.tomX[3] + 0.014, TP.GY + 0.115, TPL.tomZ + 0.014), p1 = tpV(TPL.tomX[3] + 0.022, TP.GY + 0.0075, TPL.tomZ + 0.026), p2 = SX.pathC.getPointAt(0.56).setY(TP.GY + 0.0075), p3 = SX.pathC.getPointAt(1).setY(TP.GY + 0.0075);
      if (T < 15.85) tr.position.copy(p0);
      else if (T < 16.05) { const k = tpC((T - 15.85) / 0.2); tr.position.copy(p0).lerp(p1, k); tr.position.y = tpLerp(p0.y, p1.y, k * k); }
      else if (T < 16.55) { const k = tpSS(tpC((T - 16.05) / 0.5)); tr.position.copy(p1).lerp(p2, k); tr.position.y = p1.y + Math.abs(Math.sin(k * Math.PI * 2)) * 0.006 * (1 - k); }
      else if (T < 17.5) { const k = tpC((T - 16.55) / 0.95); tr.position.copy(SX.pathC.getPointAt(0.56 + 0.44 * k)).setY(TP.GY + 0.0075); }
      else { const k = tpSS(tpC((T - 17.5) / 0.4)); tr.position.copy(p3).lerp(top, k); tr.position.y = tpLerp(p3.y, top.y, k) + Math.sin(k * Math.PI) * 0.05; }
      tr.rotation.set(0, 0, -tpC((T - 16.05) / 1.85) * 26);
      // 棚子、番茄、黄瓜、所有果菜一样样亮一下
      const pulse = (a, b) => Math.sin(tpC((T - a) / (b - a)) * Math.PI);
      tpGlow([SX.mat.frame], pulse(8.2, 9.5) * 0.6); tpGlow(SX.tomGlow, Math.max(pulse(9.2, 10.6), pulse(11.6, 13.0))); tpGlow([SX.mat.cuke], Math.max(pulse(10.0, 11.4), pulse(11.6, 13.0))); tpGlow([SX.mat.berry, SX.mat.calyx], pulse(11.6, 13.0));
      // 超市货架：because 一出来浮现在 Sam 身边；到换段才淡掉
      SX.shelfTo = T > 20.2 ? 1 : 0;
      // —— Sam
      const sTr = tpTrack([[0, 0.12, -0.34], [0.9, 0.12, -0.13], [2.1, 0.085, 0.03], [5.2, 0.085, 0.03], [5.9, 0.0, -0.02], [6.5, -0.03, -0.07], [18.4, -0.03, -0.07], [18.8, ...TPS.s0]], T);
      tpApply(Sm, sTr, tpStep([[0, 0], [2.1, -0.25], [6.5, -1.9], [10.1, 2.0], [11.7, 0.4], [13.1, -1.16], [15.9, 1.0], [18.8, -1.3], [20.3, -0.9], [21.5, -1.3]], T), { pant: 0.7 * tpWin(T, 3.3, 3.5, 4.6, 4.75), back: 0.45 * tpWin(T, 4.7, 4.9, 5.1, 5.3), point: tpWin(T, 9.25, 9.45, 10.0, 10.2), ask: 0.7 * tpWin(T, 11.7, 11.95, 12.6, 12.9), lean: 0.6 * (tpWin(T, 18.9, 19.3, 20.2, 20.4) + tpRk(T, 21.5, 21.8)) }, dt);
      Sm.pointT = SX.toms[3].position.clone().add(tpV(0.012, 0.11, 0.012));
      Sm.root.visible = true;
      Sm.lookTo = tpStep([[0, 0], [5.9, 0.5], [6.2, -0.5], [6.5, 0], [16.6, -0.4], [17.3, 0], [21.5, 0]], T);
      tpFace(Sm, tpStep([[0, 'smile'], [3.3, 'focus'], [4.7, 'joy'], [5.3, 'smile'], [9.25, 'surprise'], [10.3, 'smile'], [13.6, 'listen'], [17.5, 'surprise'], [18.4, 'smile'], [19.2, 'surprise'], [20.5, 'listen'], [21.6, 'smile']], T));
      // —— 女生、男生
      const gTr = tpTrack([[0.3, 0.12, -0.34], [1.2, 0.12, -0.14], [2.4, 0.02, 0.02], [5.4, 0.02, 0.02], [6.0, 0.1, -0.02], [6.6, ...TPS.g0]], T);
      tpApply(Gl, gTr, tpStep([[0, 0], [2.4, 0.3], [6.6, -2.0], [10.1, 2.0], [13.1, -1.35], [15.9, 0.9], [18.5, -1.6]], T), { point: tpWin(T, 9.6, 9.8, 10.3, 10.5) }, dt);
      Gl.pointT = SX.toms[3].position.clone().add(tpV(0.0, 0.09, 0.012)); Gl.root.visible = T > 0.3;
      Gl.lookTo = tpStep([[0, 0], [2.4, 0.3], [6.6, 0], [16.6, -0.3], [18.5, 0]], T);
      tpFace(Gl, tpStep([[0, 'smile'], [3.3, 'focus'], [4.7, 'joy'], [5.3, 'smile'], [13.6, 'listen'], [17.5, 'surprise'], [18.4, 'smile']], T));
      const bTr = tpTrack([[0.6, 0.12, -0.34], [1.5, 0.12, -0.15], [2.6, 0.165, -0.01], [5.5, 0.165, -0.01], [6.3, 0.15, -0.115], [11.5, 0.15, -0.115], [11.9, 0.17, -0.03], [12.3, ...TPS.b0]], T);
      tpApply(By, bTr, tpStep([[0, 0], [2.6, -0.3], [6.3, 2.4], [12.3, -1.83], [15.9, 1.0], [18.5, -0.6]], T), { point: tpWin(T, 10.2, 10.4, 10.9, 11.1) }, dt);
      By.pointT = SX.cukes.position.clone().add(tpV(-0.04, 0.09, 0.03)); By.root.visible = T > 0.6;
      By.lookTo = tpStep([[0, 0], [2.6, -0.2], [6.3, 0], [16.6, 0.3], [18.5, 0]], T);
      tpFace(By, tpStep([[0, 'smile'], [3.3, 'focus'], [4.7, 'joy'], [5.3, 'smile'], [13.6, 'listen'], [17.5, 'surprise'], [18.4, 'smile']], T));
      // —— 农场主：走到大家前面讲，边讲边指着那颗滚的番茄；讲完回到棚口
      const fTr = tpTrack([[0, -0.29, -0.04], [12.9, -0.29, -0.04], [13.6, -0.11, -0.035], [19.0, -0.11, -0.035], [19.8, -0.29, -0.04]], T);
      tpApply(Fm, fTr, tpStep([[0, 0.6], [13.6, 1.3], [16.0, 1.7], [19.8, 0.6]], T), { hug: tpWin(T, -1, -0.5, 12.8, 13.0) + tpRk(T, 19.8, 20.2), talk: tpWin(T, 13.7, 13.9, 15.6, 15.85), point: tpWin(T, 15.8, 16.0, 17.9, 18.2) }, dt);
      Fm.pointT = tr.position.clone(); Fm.lookTo = tpStep([[0, 0.2], [13.6, 0], [16.6, -0.3], [19.8, 0.2]], T);
      tpFace(Fm, tpStep([[0, 'smile'], [13.7, 'listen'], [16.0, 'smile']], T));
      for (const F of SX.all) poseTick(F, SX.t, dt);
      // 擦汗（左手抹额头）
      { const sw = tpC((T - 3.6) / 0.9); tpArmL(Sm, 1, poseV((0.05 - 0.09 * sw) * H, 0.43 * H, 0.085 * H), tpWin(T, 3.4, 3.6, 4.5, 4.7), poseV(1, 0.3, 0)); }
    };
    // ── 第 3 段：傍晚。Sam 坐在垄沟里想 → 一天做过的事依次亮一下 → 农场主从棚里提起一篮菜递给他，他放稳在脚边 →
    //    My mum cooked … 时农场依次沉回书里，家的地板先铺满，墙和窗、饭桌、椅子、落地灯一样样长出来，那篮菜留在饭桌边；农场的地面最后才收 → 妈妈端菜上桌，他尝一口 → 指着那篮菜满足地笑 → 灯下写日记
    const tpP3 = (T, dt) => {
      tpP2(99, dt, false);
      const Sm = SX.sam, Gl = SX.girl, By = SX.boy, Fm = SX.farmer, Mm = SX.mum, H = Sm.H;
      SX.sunS = tpLerp(0.74, 0.97, tpRk(T, 10.3, 12.6)); { const k = 1 - tpRk(T, 11.4, 12.9); SX.sun.scale.setScalar(Math.max(0.001, k)); SX.sunHalo.material.opacity = 0.55 * k; }          // 太阳落到右边，慢慢没了
      // 一天做过的事依次亮一下：装满的篮子、剪过的番茄、浇过的地（到这一句完还微微亮着）
      const pulse = (a, b, rest) => { const u = tpC((T - a) / (b - a)); return u < 0.5 ? Math.sin(u * Math.PI) : Math.max(rest, Math.sin(u * Math.PI)); }, hold = T < 7.6 ? 0.35 : 0.35 * (1 - tpRk(T, 7.6, 8.2));
      tpGlow([SX.mat.basket, SX.mat.rim], T > 5.3 ? pulse(5.3, 6.1, hold) : 0); tpGlow(SX.cutGlow, T > 5.9 ? pulse(5.9, 6.7, hold) : 0); tpGlow([SX.mat.wet], T > 6.5 ? pulse(6.5, 7.3, hold) : 0);
      // 换景：农场从后往前依次沉回书里；家的地板先铺开，墙、桌、椅、灯一样样长出来；地板铺满了，农场的地面才收
      for (const [k, a] of [['tentB', 10.3], ['tentA', 10.45], ['bed', 10.6], ['props', 10.75]]) { const g = SX.sk[k], s = 1 - tpRk(T, a, a + 0.5); g.scale.set(1, Math.max(0.001, s), 1); g.position.y = -0.004 * (1 - s); g.visible = s > 0.01; }
      { const g = SX.sk.base, s = 1 - tpRk(T, 11.3, 11.85); g.scale.set(Math.max(0.001, s), 1, Math.max(0.001, s)); g.visible = s > 0.01; }
      SX.home.visible = T > 10.45; { const f = tpSS(tpRk(T, 10.45, 11.15)); SX.homeFloor.scale.set(Math.max(0.001, f), 1, Math.max(0.001, f)); for (const o of SX.homeParts) { const k = tpRk(T, o.userData.growAt, o.userData.growAt + 0.4), s0 = o.userData.s0, b = 1 + 0.08 * Math.sin(tpC(k) * Math.PI); o.visible = k > 0.005; o.scale.set(s0, s0 * Math.max(0.001, k) * b, s0); } }
      SX.lampK = tpRk(T, 11.7, 12.4);          // 家里的落地灯亮起来，照饭桌一圈
      // —— Sam：坐下想 → 站起来接篮子 → 走两步把篮子放稳在脚边 → 看着农场沉下去、家长出来 → 走到饭桌后坐下 → 尝一口 → 指着那篮菜笑 → 写日记
      const sTr = tpTrack([[0, ...TPS.w1], [7.75, ...TPS.w1], [8.25, -0.09, 0.12], [9.5, -0.09, 0.12], [9.75, -0.06, 0.1], [11.45, -0.06, 0.1], [11.75, -0.07, -0.06], [12.05, TPH.chairS[0], -0.072], [12.35, ...TPH.chairS]], T);
      if (T > 12.05) sTr.mv = false;
      const sit1 = tpWin(T, 0.3, 0.8, 7.4, 7.75), sit2 = tpRk(T, 12.05, 12.35);
      tpApply(Sm, sTr, tpStep([[0, 0.3], [0.3, Math.PI / 2], [8.25, Math.PI / 2], [9.75, 0.9], [10.25, 0.3], [12.05, 0.0]], T), { sit: Math.max(sit1, sit2), think: tpWin(T, 1.0, 1.4, 3.5, 3.7), hold: tpWin(T, 8.95, 9.1, 9.75, 9.9), crouch: 0.55 * tpWin(T, 9.8, 9.95, 10.05, 10.2), back: 0.3 * tpWin(T, 14.3, 14.6, 15.1, 15.4), point: tpWin(T, 15.35, 15.55, 16.3, 16.5), bow: 0.4 * tpRk(T, 17.3, 17.6) }, dt);
      Sm.pointT = SX.vegB.position.clone().add(tpV(0, 0.03, 0)); Sm.baseY = tpGY(Sm.root.position.x, Sm.root.position.z) - 0.014 * sit1;
      Sm.lookTo = tpStep([[0, 0], [1.6, 0.35], [2.4, -0.3], [3.2, 0], [5.3, 0], [5.9, 0.75], [6.5, -0.45], [7.4, 0], [10.3, 0.7], [10.9, -0.5], [11.45, 0]], T);
      tpFace(Sm, tpStep([[0, 'smile'], [1.0, 'focus'], [3.7, 'smile'], [5.3, 'listen'], [8.95, 'joy'], [9.4, 'smile'], [10.3, 'surprise'], [11.4, 'smile'], [11.9, 'listen'], [13.4, 'joy'], [14.6, 'proud'], [17.2, 'focus']], T));
      // —— 女生、男生：把水壶放回木箱边；挥挥手，顺着小路回去，退到台子后沿淡掉
      const gTr = tpTrack([[0, 0.06, -0.125], [0.4, 0.055, -0.11], [10.0, 0.055, -0.11], [10.3, 0.1, -0.15], [10.9, 0.115, -0.3]], T);
      tpApply(Gl, gTr, tpStep([[0, -1.3], [0.4, -0.45], [1.0, 0.4], [9.55, 0.9]], T), { crouch: 0.5 * tpWin(T, 0.45, 0.6, 0.75, 0.9), wave: tpWin(T, 9.55, 9.7, 9.9, 10.0) }, dt);
      const bTr = tpTrack([[0, 0.19, -0.125], [0.4, 0.18, -0.11], [10.05, 0.18, -0.11], [10.35, 0.135, -0.17], [10.95, 0.125, -0.3]], T);
      tpApply(By, bTr, tpStep([[0, Math.PI - 0.35], [0.4, 0.4], [1.0, 0.0], [9.6, -0.7]], T), { crouch: 0.5 * tpWin(T, 0.45, 0.6, 0.75, 0.9), wave: tpWin(T, 9.6, 9.75, 9.95, 10.05) }, dt);
      // —— 农场主：第三句开始转身蹲下、提起棚里那篮菜，走过来递给 Sam，摊开手；挥手告别，跟着农场一起淡掉
      const fTr = tpTrack([[0, ...TPS.ft], [8.15, ...TPS.ft], [8.35, -0.18, -0.05], [8.75, -0.03, 0.0], [9.0, -0.035, 0.12], [9.8, -0.035, 0.12], [10.15, -0.005, 0.05]], T);
      tpApply(Fm, fTr, tpStep([[0, 1.0], [7.55, Math.PI], [8.1, 1.3], [9.0, -Math.PI / 2], [10.15, 0.3]], T), { crouch: 0.6 * tpWin(T, 7.65, 7.85, 7.95, 8.1), hold: tpWin(T, 7.85, 8.0, 9.05, 9.2), ask: 0.6 * tpWin(T, 9.15, 9.3, 9.8, 9.95), wave: tpWin(T, 10.2, 10.35, 10.8, 10.95) }, dt);
      tpFace(Fm, tpStep([[0, 'smile'], [9.0, 'joy'], [9.6, 'smile']], T)); SX.shF.visible = T < 0.8;
      for (const [F, a, b] of [[Gl, 10.45, 10.85], [By, 10.5, 10.9], [Fm, 10.5, 10.95]]) { const k = 1 - tpRk(T, a, b); F.root.visible = k > 0.01; F.fade = k; }
      // —— 妈妈：端着一盘菜从右边进家门，放到饭桌上
      const mTr = tpTrack([[11.2, 0.42, -0.06], [11.85, ...TPH.mum]], T);
      tpApply(Mm, mTr, TPH.mumYaw, { hold: tpWin(T, 11.1, 11.2, 11.9, 12.15), talk: 0.5 * tpWin(T, 14.2, 14.5, 15.2, 15.5) }, dt); Mm.root.visible = T > 11.2; Mm.fade = tpRk(T, 11.2, 11.45);
      Mm.lookTo = tpStep([[0, 0], [15.4, -0.4], [16.6, 0]], T); tpFace(Mm, 'smile');
      for (const F of SX.all) poseTick(F, SX.t, dt); poseTick(Mm, SX.t, dt);
      if (sit2 > 0.01) { for (const i of [0, 1]) Sm.shin[i].rotation.x += 1.45 * sit2; Sm.root.position.y = Sm.baseY - poseLegDrop(Sm); }          // 坐在椅子上：小腿垂下来，脚踩地
      // 手上：放水壶、提篮子、递篮子、放下篮子、端盘子、尝一口、写字
      const handsMid = (F) => { F.root.updateMatrixWorld(true); return tpHand(F, 0, 0.02).lerp(tpHand(F, 1, 0.02), 0.5); };
      for (const [F, c, rest, i] of [[Gl, SX.canG, TPS.canG, 1], [By, SX.canB, TPS.canB, 0]]) { const k = tpRk(T, 0.6, 0.85); if (k < 1) { F.root.updateMatrixWorld(true); tpCanAt(c, F, i, 0, -Math.PI / 2); c.position.lerp(tpV(rest[0], TP.GY, rest[1]), k); } else { c.position.set(rest[0], TP.GY, rest[1]); c.rotation.set(0, 0.4, 0); } }
      const vb = SX.vegB, vOff = tpV(0, -0.032, 0), rest = tpV(...TPS.veg0), down = tpV(...TPH.basket);
      if (T < 7.85) vb.position.copy(rest);
      else if (T < 8.05) vb.position.copy(rest).lerp(handsMid(Fm).add(vOff), tpRk(T, 7.85, 8.05));          // 农场主伸手把篮子从地上提起来
      else if (T < 9.0) vb.position.copy(handsMid(Fm)).add(vOff);
      else if (T < 9.15) vb.position.copy(handsMid(Fm)).lerp(handsMid(Sm), tpRk(T, 9.0, 9.15)).add(vOff);          // 递到 Sam 手里
      else if (T < 9.85) vb.position.copy(handsMid(Sm)).add(vOff);
      else if (T < 10.1) vb.position.copy(handsMid(Sm)).add(vOff).lerp(down, tpRk(T, 9.85, 10.1));          // 放稳在脚边
      else vb.position.copy(down);
      vb.rotation.set(0, T < 7.85 ? 0.4 : T < 9.0 ? Fm.root.rotation.y : T < 10.1 ? Sm.root.rotation.y : 0.6, 0);
      const plateOn = tpV(TPH.c[0], TP.GY + 0.1, TPH.c[1] + 0.006);
      SX.plate.visible = T > 11.2; if (SX.plate.visible) { const k = tpRk(T, 11.85, 12.15); SX.plate.position.copy(handsMid(Mm).add(tpV(0, 0.006, 0))).lerp(plateOn, k); }
      SX.steam.forEach((s, i) => { s.visible = T > 12.1 && SX.plate.visible; if (s.visible) { const u = (SX.t * 0.45 + i / 3) % 1; s.position.copy(plateOn).add(tpV(Math.sin(u * 6 + i) * 0.006, 0.01 + u * 0.05, 0)); s.material.opacity = 0.55 * Math.sin(u * Math.PI); s.scale.setScalar(0.006 + u * 0.01); } });
      tpArmL(Sm, 1, poseV(0.02 * H, 0.41 * H, 0.09 * H), tpWin(T, 13.0, 13.25, 13.55, 13.8), poseV(1, -1, 0));          // 尝一口
      const noteAt = tpV(TPH.c[0], TP.GY + 0.1, TPH.c[1] - 0.035);
      SX.note.visible = T > 17.1; if (SX.note.visible) { SX.note.position.copy(noteAt); SX.note.rotation.set(0, 0.1, 0); SX.note.scale.setScalar(Math.max(0.001, tpRk(T, 17.1, 17.4))); }
      SX.pen.visible = T > 17.3; if (T > 17.3) { const w = tpRk(T, 17.3, 17.6), d = Math.sin(T * 9) * 0.006; tpArm(Sm, 1, noteAt.clone().add(tpV(0.006 + d, 0.008, Math.sin(T * 4) * 0.004)), w, poseV(1, -1, 0)); }          // 灯下在本子上写日记
    };
    const PX = {
      p1: {
        anchors: {
          bal: () => tpTop(SX.sam, 0.07).add(tpV(0.05, 0, 0)),
          chopin: (t) => (/tables/.test(t || '') ? tpTableAt(0, 0.2, 0) : SX.toms[3].position.clone().add(tpV(0, 0.26, 0))),
          folk: (t) => (/supermarket/.test(t || '') ? SX.shelf.position.clone().add(tpV(-0.04, 0.27, 0)) : /tents/.test(t || '') ? tpV(TPL.tentA.x, 0.33, TPL.tentA.z) : tpTop(SX.farmer, 0.06)),
        },
        beats: [
          { at: 0, run: () => { tpPlace(); mood('dawn'); look('bal', () => tpTop(SX.sam, -0.06)); tpSnd('birds'); } },          // 早上几声鸟叫          // Today we went on a school trip to a farm：农场长出来，大家背着包走进来
          { at: 5, run: () => { auto2('bal', 'a school trip'); } },
          { at: 16, run: () => { mood('day', 0.3); } },          // In the morning：太阳从左边低处升起来
          { at: 25, run: () => { auto2('folk', 'large tents'); look('folk', () => tpV(TPL.tentA.x, 0.1, TPL.tentA.z)); } },
          { at: 36, run: () => { look('folk', () => tpTop(SX.farmer, -0.06)); } },
          { at: 47, run: () => { auto2('chopin', 'from the fields to our tables'); look('chopin', () => SX.tomRoll.position.clone()); } },
          { at: 51, run: () => { tpSnd('thud'); } },          // 番茄跳上桌
          { at: 53, run: () => { look('bal', () => tpTop(SX.sam, -0.06)); } },
          { at: 63, run: () => { auto2('folk', 'in the supermarket'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.folk.to = 0.35; }, () => { RIM.bal.to = 0.35; }],
      },
      p2: {
        anchors: {
          bal: (t) => (/watered/.test(t || '') ? tpV(TPS.w1[0] + 0.1, 0.37, 0.12) : tpTop(SX.sam, 0.07).add(tpV(0.05, 0, 0))),
          chopin: (t) => (/basket/.test(t || '') ? SX.baskets[1].position.clone().add(tpV(0, 0.13, 0)) : /fruit/.test(t || '') ? SX.tomS.position.clone().add(tpV(0.0, 0.26, 0)) : tpV(TPS.pk[0] + 0.11, 0.24, TPS.pk[1])),
          folk: (t) => (/farmer/.test(t || '') ? tpTop(SX.farmer, 0.06) : /plants/.test(t || '') && !/tomato/.test(t || '') ? tpV(-0.2, 0.09, TPL.ridges[1]) : SX.tomS.position.clone().add(tpV(0.06, 0.3, 0))),
        },
        beats: [
          { at: 0, run: () => { tpPlace(); mood('day'); look('bal', () => tpTop(SX.sam, -0.06)); } },          // Then we got straight to work：放下包、撸袖子
          { at: 8, run: () => { auto2('chopin', 'picked some strawberries'); } },
          { at: 25, run: () => { auto2('chopin', 'filled many baskets'); } },
          { at: 28, run: () => { mood('gold', 0.3); look('folk', () => tpTop(SX.farmer, -0.06)); } },          // In the afternoon：太阳移到右边，光暖一点
          { at: 37, run: () => { auto2('folk', 'cut branches and leaves'); } },
          { at: 44, run: () => { look('chopin', () => SX.tomS.position.clone().add(tpV(-0.04, 0.09, 0))); } },
          { at: 48, run: () => { auto2('chopin', 'grow more fruit'); } },
          { at: 51, run: () => { look('bal', () => tpTop(SX.sam, -0.06)); } },
          { at: 53, run: () => { auto2('bal', 'watered the plants'); tpSnd('water'); } },          // 浇水的水声
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.folk.to = 0.35; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.bal.to = 0.35; }],
      },
      p3: {
        anchors: {
          bal: () => tpTop(SX.sam, 0.07).add(tpV(0.05, 0, 0)),
          chopin: (t) => (/fresh/.test(t || '') ? tpV(TPH.c[0] - 0.05, 0.28, TPH.c[1]) : tpV(0.0, 0.34, 0.04)),
          folk: (t) => (/grain/.test(t || '') ? tpV(-0.1, 0.3, 0.05) : tpTop(SX.farmer, 0.06)),
        },
        beats: [
          { at: 0, run: () => { tpPlace(); mood('gold'); look('bal', () => tpTop(SX.sam, -0.08)); } },          // One thing I learnt today：Sam 坐在垄沟里歇着
          { at: 5, run: () => { auto2('bal', 'Farming isn’t easy'); } },
          { at: 15, run: () => { auto2('folk', '“Every grain comes from hard work.”'); } },
          { at: 21, run: () => { look('folk', () => tpTop(SX.farmer, -0.06)); } },
          { at: 25, run: () => { auto2('chopin', 'take some vegetables home'); look('bal', () => tpTop(SX.sam, -0.06)); } },
          { at: 29, run: () => { mood('dusk', 0.25); look('bal', () => tpV(TPH.c[0], 0.05, TPH.c[1])); tpSnd('crickets'); } },          // 傍晚几声虫鸣          // My mum cooked some for dinner：天慢慢暗，桌上的灯亮起来
          { at: 38, run: () => { auto2('chopin', 'fresh and delicious'); } },
          { at: 50, run: () => { auto2('bal', 'a day to remember'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.3; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = t; SX.ff = FF;
      // 地方：从书页里长出来，以后一直在
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, tpSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      // 这一段的戏（全部按朗读时间算）
      const ppl = [...SX.all, SX.mum]; for (const F of ppl) F.fade = 1;
      if (SX.on && SX.on === CUR) { const T = tNow(); if (CUR === 'p1') tpP1(T, dt); else if (CUR === 'p2') tpP2(T, dt); else if (CUR === 'p3') tpP3(T, dt); const k = tpSS(SX.placeK); for (const F of ppl) F.root.scale.setScalar(Math.max(0.001, k * F.fade)); }
      // 太阳和光
      { const q = tpSunAt(SX.sunS ?? 0.38); SX.sun.position.copy(q); SX.sunHalo.position.copy(q); SP.off.set(q.x * 2.2, 1.75, 0.55); }
      // 货架：浮现、淡掉
      SX.shelfK += ((SX.shelfTo || 0) - SX.shelfK) * Math.min(1, dt * 3); { const k = SX.shelfK; SX.shelf.visible = k > 0.01; SX.shelf.scale.set(1, Math.max(0.001, tpSS(Math.min(1, k * 1.4))), 1); for (const m of SX.shelf.userData.mats) m.opacity = m.userData.op * k; }
      // 桌上的灯
      { const k = SX.lampK || 0, m = SX.lampShade.material; m.emissive.setHex(0xffc070); m.emissiveIntensity = 1.4 * k; SX.lampHalo.material.opacity = 0.7 * k; SX.lampPool.material.opacity = 0.5 * k; SX.lampHalo.visible = SX.lampPool.visible = k > 0.01; }
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_VIZ = (name) => { SX.vz = name; SX.vzT = 0; };
    const LESSON_ENTS = () => ({          // 画面里能点、能亮的东西
      sam: [SX.sam.root], we: SX.kids.map((F) => F.root), farmer: [SX.farmer.root], hands: SX.sam.hand.map((h) => h.children[0]),
      strawberries: [SX.bedBerries, SX.sb1, SX.sb2], berry1: [SX.sb1], berryC: [SX.sbC], berry2: [SX.sb2], baskets: SX.baskets,
      sun: [SX.sun], tomato: [...SX.toms, ...SX.tomB], cut: [...SX.tomF.userData.suck, ...SX.tomS.userData.suck], fruit: [SX.tomF, SX.tomS].flatMap((g) => g.userData.toms.map((t) => t.m)),
      tents: [SX.tentA, SX.tentB], tomatoes: [...SX.toms, ...SX.tomB], cukes: [SX.cukes], fruitveg: [...SX.toms, ...SX.tomB, SX.cukes, SX.bed], farm: [SX.bed, SX.tentA, SX.tentB, ...SX.toms, SX.cukes], fields: [SX.bed], table: [SX.table], tomRoll: [SX.tomRoll], shelf: [SX.shelf],
      veg: [SX.vegB], mum: [SX.mum.root], dinner: [SX.plate], note: [SX.note], home: [SX.homeTable], day: [...SX.baskets, SX.tomF, SX.tomS, ...SX.wetRidges, SX.vegB],
      plants: [SX.bedLeaves, SX.toms[3], SX.cukes], field: [SX.bed, ...SX.toms, SX.cukes], cans: [SX.canS, SX.canG, SX.canB], wet: SX.wetRidges,
    });
