    // ── My School（七上 Unit 3 Section B）：Peter 给 Flora 的回信。全课以操场为中心——信里每个位置都相对操场说，读到哪句，那栋楼就在它说的位置长出来；读完，台上就是一张照着信摆出来的学校平面。
    //   校园：从书页上隆起的一块方圆的地；教师楼在左，后面两角两栋现代的楼，一条路从右边穿过；树、花坛。
    //   第 1 段 Peter 站在路边读 Flora 的邮件（手里一块平板）；读到 my new school 校园从书页上长出来：地、路、树，花坛（beautiful），三栋现代的楼一栋栋立起来（many modern buildings）
    //   第 2 段 操场像一卷地毯从教师楼的墙脚滚开，边贴着边（next to）；学生们从各处走来站成几排、一起做操；清早的低太阳升起；全场一起把手举过头顶（amazing）；周一升旗，大家转向旗杆立正、抬头
    //   第 3 段 教学楼在操场后面长出来（behind），学生们转身看着它，上课了就走进去；校园依次沉下，教室从书页上铺开（课桌、窗、宽敞干净）；每周换座位：大家起身往右挪一个，最右边的绕到最左边——Peter 就这样坐到了 Han Lin 旁边
    //   第 4 段 教室沉下，校园又长回来，食堂在路对面长出来、门朝着操场（across from）；读到 favourite place 校园沉下、食堂里面长出来：柜台上一样样菜摆出来，师傅端出一笼饺子，Peter 夹起一个，转过来问我们
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.7;          // 镜头离得近：飘出的短语字号小一点
    const SX = { pops: new Set(), walks: [] };
    // ── 尺寸：学生高 US.H；台面坐标 x 右、z 朝镜头、y 上
    const US = { H: 0.1, DIR: [0, 0.5, 0.866], GY: 0.012 };
    const usSS = (t) => t * t * (3 - 2 * t), usC = (t) => Math.min(1, Math.max(0, t)), usLerp = (a, b, k) => a + (b - a) * k;
    const usRk = (T, a, b) => usSS(usC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const usWin = (T, a, b, c, d) => usRk(T, a, b) * (1 - usRk(T, c, d));          // a…b 进、c…d 出
    const usV = (x, y, z) => new V3(x, y, z);
    const usSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const usFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    // ── 校园的布局（操场在中间；教师楼贴着操场左边；路在操场右边；后面两角两栋楼）
    const UL = {
      fx0: -0.2, fw: 0.42, fz: 0.005, fd: 0.31, tz: -0.012, ta: 0.195, tb: 0.125, tw: 0.036,          // 操场：左边 x = fx0 贴着教师楼；跑道（体育场形）中心比操场中心靠后一点，前面留出放旗台的一条
      tch: { x0: -0.37, x1: -0.2, z0: -0.13, z1: 0.1, h: 0.17, fl: 4 },          // 教师楼：右墙就是操场的左边
      lib: { x0: -0.43, x1: -0.25, z0: -0.37, z1: -0.215, h: 0.2, fl: 5 },          // 左后：一栋高一点的楼
      lab: { x0: 0.3, x1: 0.44, z0: -0.38, z1: -0.24, h: 0.17, fl: 4 },          // 右后
      road: { x0: 0.228, x1: 0.278 },          // 右边一条路，从后到前
      cbl: { x0: -0.17, x1: 0.2, z0: -0.36, z1: -0.215, h: 0.15, fl: 4 },          // 教学楼（第 3 段）：操场正后面
      dh: { x0: 0.295, x1: 0.435, z0: -0.15, z1: 0.1, h: 0.09, fl: 2 },          // 食堂（第 4 段）：路对面，门朝着操场
      room: { cx: 0.0, cz: -0.025, w: 0.64, d: 0.44 },          // 教室、食堂里面：同一块地方
      pole: [-0.115, 0.139],          // 旗台在操场前沿、偏左
    };
    UL.fcx = UL.fx0 + UL.fw / 2; UL.tcz = UL.fz + UL.tz;          // 操场中心 x；跑道中心 z
    const usOnField = (x, z) => x > UL.fx0 && x < UL.fx0 + UL.fw && Math.abs(z - UL.fz) < UL.fd / 2;
    const usGY = (x, z) => (SX.base ? SX.base.heightAt(x - SX.base.position.x, z - SX.base.position.z) : US.GY) + (usOnField(x, z) && (SX.fieldK ?? 1) > 0.99 ? 0.006 : 0);
    // ── 底座：一块方圆的地从书页上隆起（四角饱满，楼放得下），边缘落回书页，下面晕开一层淡色
    const usBase = (o) => {
      const rx = o.rx, rz = o.rz, n = o.n ?? 3.4, wob = o.wob ?? 0.03, seed = o.seed ?? 2, rise = o.rise ?? 0.1, hh = o.h, NS = 180, NR = 30;
      const nz = (a) => { let v = 0; for (let k = 1; k <= 4; k++) v += Math.sin(a * (k * 2 + 1) + seed * (k * 1.7 + 0.3)) / (k * 1.6); return v; };
      const sq = (a) => 1 / Math.pow(Math.pow(Math.abs(Math.cos(a)), n) + Math.pow(Math.abs(Math.sin(a)), n), 1 / n);
      const bnd = (a) => sq(a) * (1 + wob * nz(a));
      const pos = [0, hh, 0], idx = [];
      for (let r = 1; r <= NR; r++) for (let i = 0; i < NS; i++) { const a = (i / NS) * Math.PI * 2, t = r / NR, b = bnd(a), e = 1 - THREE.MathUtils.smoothstep(t, 1 - rise, 1); pos.push(Math.cos(a) * rx * b * t, hh * e + 0.0006 * (1 - t), Math.sin(a) * rz * b * t); }
      for (let i = 0; i < NS; i++) idx.push(0, 1 + ((i + 1) % NS), 1 + i);
      for (let r = 1; r < NR; r++) for (let i = 0; i < NS; i++) { const a0 = 1 + (r - 1) * NS + i, a1 = 1 + (r - 1) * NS + ((i + 1) % NS), b0 = a0 + NS, b1 = a1 + NS; idx.push(a0, a1, b1, a0, b1, b0); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      const g = new THREE.Group(), top = new THREE.Mesh(geo, envM(o.color, 0.95)); top.receiveShadow = true; top.raycast = () => {}; top.userData.noFrame = true; top.userData.noOutline = true; g.add(top);
      const tex = canvasTex(256, 256, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(214,216,203,0.9)'); gr.addColorStop(1, 'rgba(214,216,203,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
      const wash = new THREE.Mesh(new THREE.PlaneGeometry(rx * 2.5, rz * 2.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false })); wash.rotation.x = -Math.PI / 2; wash.position.y = 0.0004; wash.raycast = () => {}; wash.userData.noFrame = true; wash.userData.noOutline = true; g.add(wash);
      g.heightAt = (x, z) => { const a = Math.atan2(z / rz, x / rx), t = Math.hypot(x / rx, z / rz) / bnd(a); return t >= 1 ? 0 : hh * (1 - THREE.MathUtils.smoothstep(t, 1 - rise, 1)); };
      return g;
    };
    // ── 楼：一块墙体，三面贴着画好的立面（一层一道横向的玻璃带、竖的窗棂），平屋顶压一圈女儿墙，顶上一个楼梯间
    const usFacadeTex = (w, h, fl, pal, door) => canvasTex(Math.max(64, Math.round(w * 1800)), Math.max(64, Math.round(h * 1800)), (x, W, Hh) => {
      x.fillStyle = pal.wall; x.fillRect(0, 0, W, Hh);
      const par = Hh * 0.06, fh = (Hh - par) / fl, n = Math.max(3, Math.round(w / 0.019));
      for (let f = 0; f < fl; f++) {
        const y0 = par + f * fh, gy0 = y0 + fh * 0.2, gh = fh * 0.52, ground = f === fl - 1;
        if (ground && door) { x.fillStyle = pal.glass; const dw = W * 0.26; x.fillRect(W / 2 - dw / 2, y0 + fh * 0.12, dw, fh * 0.88); x.fillStyle = pal.mull; for (let i = 0; i <= 4; i++) x.fillRect(W / 2 - dw / 2 + (i * dw) / 4 - 1.5, y0 + fh * 0.12, 3, fh * 0.88); for (const sd of [-1, 1]) { const x0 = sd < 0 ? W * 0.05 : W / 2 + dw / 2 + W * 0.04, x1 = sd < 0 ? W / 2 - dw / 2 - W * 0.04 : W * 0.95; x.fillStyle = pal.glass; x.fillRect(x0, gy0, x1 - x0, gh); } continue; }
        x.fillStyle = pal.glass; x.fillRect(W * 0.05, gy0, W * 0.9, gh);
        x.fillStyle = 'rgba(255,255,255,0.13)'; x.beginPath(); x.moveTo(W * 0.05, gy0 + gh); x.lineTo(W * 0.05 + gh * 0.9, gy0); x.lineTo(W * 0.05 + gh * 1.5, gy0); x.lineTo(W * 0.05 + gh * 0.6, gy0 + gh); x.fill();          // 玻璃上一道斜的反光
        x.fillStyle = pal.mull; for (let i = 0; i <= n; i++) x.fillRect(W * 0.05 + (i * W * 0.9) / n - 1.5, gy0, 3, gh);
        x.fillStyle = pal.sill; x.fillRect(0, gy0 + gh + 2, W, 4);
      }
      x.fillStyle = pal.sill; x.fillRect(0, par - 4, W, 4);
    });
    const usBuilding = (b, pal, fg, faces = ['f', 'r', 'l'], door = 'f') => {
      const g = new THREE.Group(), w = b.x1 - b.x0, d = b.z1 - b.z0, h = b.h, mk = fg ? (c, r, e) => usFg(M(c, r, e)) : (c, r, e) => envM(c, r, e), mats = [];
      const wall = mk(pal.wallHex, 0.85), roof = mk(pal.roofHex, 0.9); mats.push(wall, roof);
      g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wall)).translateY(h / 2));
      const face = (k) => { const fw = k === 'f' || k === 'b' ? w : d, tx = usFacadeTex(fw, h, b.fl, pal, door === k), m = mk(0xffffff, 0.75, { map: tx }); m.userData.inkKeepTextures = true; mats.push(m); const p = new THREE.Mesh(new THREE.PlaneGeometry(fw, h), m); p.position.y = h / 2; p.raycast = () => {}; p.userData.noFrame = true; p.userData.noOutline = true; p.receiveShadow = true;
        if (k === 'f') p.position.z = d / 2 + 0.0006; else if (k === 'b') { p.position.z = -d / 2 - 0.0006; p.rotation.y = Math.PI; } else if (k === 'r') { p.position.x = w / 2 + 0.0006; p.rotation.y = Math.PI / 2; } else { p.position.x = -w / 2 - 0.0006; p.rotation.y = -Math.PI / 2; } g.add(p); };
      faces.forEach(face);
      g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(w + 0.004, 0.006, d + 0.004), roof)).translateY(h + 0.003));          // 女儿墙压顶
      g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(w * 0.22, 0.022, d * 0.3), wall)).translateX(-w * 0.2).translateY(h + 0.011).translateZ(-d * 0.1));          // 屋顶上的楼梯间
      if (door) { const c = usSolid(new THREE.Mesh(new THREE.BoxGeometry(w * 0.34, 0.004, 0.024), roof)); if (door === 'f') c.position.set(0, h / b.fl * 0.95, d / 2 + 0.012); else if (door === 'r') { c.rotation.y = Math.PI / 2; c.position.set(w / 2 + 0.012, h / b.fl * 0.95, 0); } else if (door === 'l') { c.rotation.y = Math.PI / 2; c.position.set(-w / 2 - 0.012, h / b.fl * 0.95, 0); } g.add(c); }          // 门口一块雨篷
      g.position.set((b.x0 + b.x1) / 2, US.GY, (b.z0 + b.z1) / 2); g.userData.mats = mats; return g;
    };
    const usTree = (x, z, s = 1, hue = 0) => {
      const g = new THREE.Group(), trunk = SX.mat.trunk, leaf = hue ? SX.mat.leaf2 : SX.mat.leaf;
      g.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.004, 0.04, 6), trunk)).translateY(0.02));
      for (const [dx, dy, dz, r] of [[0, 0.055, 0, 0.026], [0.012, 0.045, 0.008, 0.019], [-0.011, 0.047, -0.006, 0.02], [0.002, 0.07, -0.003, 0.017]]) { const c = usSolid(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), leaf)); c.position.set(dx, dy, dz); g.add(c); }
      g.position.set(x, US.GY, z); g.scale.setScalar(s); g.userData.s0 = s; return g;
    };
    const usBed = (x, z, w, d) => {          // 花坛：一圈矮石沿，里面一丛丛花
      const g = new THREE.Group(), T = SX.mat;
      g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(w, 0.008, d), T.curb)).translateY(0.004));
      g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(w - 0.006, 0.002, d - 0.006), T.soil)).translateY(0.0085));
      const n = Math.round((w * d) / 0.00028); for (let i = 0; i < n; i++) { const u = ((i * 0.6180339) % 1), v = ((i * 0.7548776) % 1), m = i % 3 === 0 ? T.flowerA : i % 3 === 1 ? T.flowerB : T.bush; const f = usSolid(new THREE.Mesh(new THREE.IcosahedronGeometry(0.0055 + (i % 4) * 0.0008, 0), m), false); f.position.set((u - 0.5) * (w - 0.014), 0.012, (v - 0.5) * (d - 0.014)); g.add(f); }
      g.position.set(x, US.GY, z); return g;
    };
    // ── 操场：一块方的场地，画着体育场形的四道跑道、绿茵场和足球场的线；铺开时像一卷地毯从左边（教师楼墙脚）往右滚开
    const usStadium = (x, cx, cz, a, b) => { const L = a - b; x.beginPath(); x.moveTo(cx - L, cz - b); x.lineTo(cx + L, cz - b); x.arc(cx + L, cz, b, -Math.PI / 2, Math.PI / 2); x.lineTo(cx - L, cz + b); x.arc(cx - L, cz, b, Math.PI / 2, Math.PI * 1.5); x.closePath(); };
    const usFieldTex = () => canvasTex(1260, Math.round(1260 * UL.fd / UL.fw), (x, W, Hh) => {
      const S = W / UL.fw, cx = W / 2, cz = Hh / 2 + UL.tz * S;
      x.fillStyle = '#d6d2c9'; x.fillRect(0, 0, W, Hh); for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(120,110,95,${0.03 + (i % 7) * 0.008})`; x.fillRect((i * 97.31) % W, (i * 61.73) % Hh, 2, 2); }
      usStadium(x, cx, cz, UL.ta * S, UL.tb * S); x.fillStyle = '#a9705f'; x.fill();
      for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(80,30,20,${0.04 + (i % 5) * 0.01})`; x.fillRect((i * 53.7) % W, (i * 89.1) % Hh, 2, 2); }
      usStadium(x, cx, cz, (UL.ta - UL.tw) * S, (UL.tb - UL.tw) * S); x.save(); x.clip(); x.fillStyle = '#869a68'; x.fillRect(0, 0, W, Hh); for (let i = 0; i < 12; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'; x.fillRect((i * W) / 12, 0, W / 12, Hh); } x.restore();
      x.strokeStyle = 'rgba(248,245,236,0.95)'; x.lineWidth = 3; for (let k = 0; k <= 4; k++) { const o = (UL.tw * k) / 4; usStadium(x, cx, cz, (UL.ta - o) * S, (UL.tb - o) * S); x.stroke(); }          // 四道跑道的线
      x.lineWidth = 6; x.beginPath(); x.moveTo(cx + 0.04 * S, cz + (UL.tb - UL.tw) * S); x.lineTo(cx + 0.04 * S, cz + UL.tb * S); x.stroke();          // 前面直道上的终点线
      x.lineWidth = 3; x.strokeStyle = 'rgba(248,245,236,0.8)'; const pw = 0.12 * S, ph = 0.066 * S; x.strokeRect(cx - pw, cz - ph, pw * 2, ph * 2); x.beginPath(); x.moveTo(cx, cz - ph); x.lineTo(cx, cz + ph); x.stroke(); x.beginPath(); x.arc(cx, cz, 0.022 * S, 0, 7); x.stroke();
      for (const sd of [-1, 1]) x.strokeRect(sd < 0 ? cx - pw : cx + pw - 0.03 * S, cz - 0.028 * S, 0.03 * S, 0.056 * S);          // 足球场的边线、中线、中圈、两个禁区
    });
    const usField = () => {
      const T = SX.mat, g = new THREE.Group(), inner = new THREE.Group(); g.add(inner); inner.position.x = UL.fw / 2;
      SX.fieldTex = usFieldTex(); T.fieldTop = usFg(M(0xffffff, 0.85, { map: SX.fieldTex })); T.fieldTop.userData.inkKeepTextures = true;
      T.apron = usFg(M(0xcfcac0, 0.9));
      inner.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(UL.fw, 0.006, UL.fd), T.apron), false)).position.y = 0.003;
      const top = new THREE.Mesh(new THREE.PlaneGeometry(UL.fw, UL.fd), T.fieldTop); top.rotation.x = -Math.PI / 2; top.position.y = 0.0062; top.receiveShadow = true; top.userData.noFrame = true; top.userData.noOutline = true; inner.add(top); SX.fieldTop = top;          // 视线能碰到草坪：点草坪空处不会穿过去点到别人的包围盒
      g.position.set(UL.fx0, US.GY, UL.fz);
      SX.roll = usSolid(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, UL.fd, 28), T.rollM)); SX.roll.rotation.x = Math.PI / 2; SX.roll.userData.noOutline = true; g.add(SX.roll);          // 还没铺开的那一卷
      return g;
    };
    const usFlagTex = () => canvasTex(300, 200, (x, w, h) => {          // 五星红旗：一颗大星、四颗小星各有一个角对着大星中心
      x.fillStyle = '#de2910'; x.fillRect(0, 0, w, h); const u = w / 30;
      const star = (cx, cy, r, rot) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + (i * Math.PI) / 5, rr = i % 2 ? r * 0.382 : r; x.lineTo(cx + Math.sin(a) * rr, cy - Math.cos(a) * rr); } x.closePath(); x.fill(); };
      x.fillStyle = '#ffde00'; star(5 * u, 5 * u, 3 * u, 0); for (const [sx, sy] of [[10, 2], [12, 4], [12, 7], [10, 9]]) star(sx * u, sy * u, u, Math.atan2(5 - sx, -(5 - sy)));
    });
    const usFlagPole = () => {
      const T = SX.mat, g = new THREE.Group();
      g.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.032, 0.007, 28), T.stone)).translateY(0.0035));
      g.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.007, 24), T.stone)).translateY(0.0105));
      const poleH = 0.27; g.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0018, poleH, 8), T.pole)).translateY(0.014 + poleH / 2));
      g.add(usSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0034, 10, 8), T.pole)).translateY(0.014 + poleH + 0.002));
      g.position.set(UL.pole[0], US.GY + 0.006, UL.pole[1]); g.userData.top = 0.014 + poleH - 0.004; g.userData.low = 0.03;
      const fg = new THREE.PlaneGeometry(0.066, 0.044, 14, 6); fg.translate(0.033, -0.022, 0); SX.flagP0 = Float32Array.from(fg.attributes.position.array);
      T.flag = usFg(M(0xffffff, 0.75, { map: usFlagTex(), side: THREE.DoubleSide })); T.flag.userData.inkKeepTextures = true;
      SX.flag = new THREE.Mesh(fg, T.flag); SX.flag.castShadow = true; SX.flag.raycast = () => {}; SX.flag.userData.noOutline = true; SX.flag.position.set(0.0016, 0.03, 0); g.add(SX.flag);
      return g;
    };
    // ── 人：校服（蓝上衣、白拉链白领、深色长裤、白鞋）
    const usPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe6c19c, 0.62), top = mk(o.top ?? 0x35507c, 0.78), legs = mk(o.legs ?? 0x262c3e, 0.8), shoe = mk(0xeeece6, 0.6);
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: top, upper: top, fore: top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x1f1712, 0.9); hairCap(P, hair);
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.01 * H, 0.04 * H, 0.03 * H); f.scale.set(1.8, 0.6, 1.0); f.rotation.z = -0.25; }
      if (o.tuft) { const f = mesh(new THREE.ConeGeometry(0.014 * H, 0.04 * H, 6), hair, P.head, -0.012 * H, 0.072 * H, 0.0); f.rotation.z = 0.5; }          // Peter 头顶翘起的一撮
      if (o.pony) for (let i = 0; i < 4; i++) { const b = mesh(new THREE.SphereGeometry(0.02 * H * (1 - i * 0.14), 10, 8), hair, P.head, 0, 0.025 * H - i * 0.03 * H, -0.062 * H - i * 0.006 * H); b.scale.set(1, 1.3, 1); }
      if (o.cap != null) { const cm = mk(o.cap, 0.7), c = mesh(new THREE.SphereGeometry(0.064 * H, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), cm, P.head, 0, 0.016 * H, -0.004 * H); c.scale.set(0.98, 1.05, 1.05); const b = mesh(new THREE.BoxGeometry(0.07 * H, 0.006 * H, 0.055 * H), cm, P.head, 0, 0.03 * H, 0.066 * H); b.rotation.x = 0.15; P.capM = cm; }          // Peter 的浅黄色鸭舌帽（全课一直戴着）
      if (o.chef) { const wm = mk(0xf6f4ee, 0.8); mesh(new THREE.CylinderGeometry(0.05 * H, 0.046 * H, 0.07 * H, 18), wm, P.head, 0, 0.075 * H, -0.004 * H); const pf = mesh(new THREE.SphereGeometry(0.058 * H, 16, 10), wm, P.head, 0, 0.115 * H, -0.004 * H); pf.scale.set(1, 0.55, 1); mesh(new THREE.BoxGeometry(0.11 * H, 0.2 * H, 0.006 * H), wm, P.hips, 0, -0.08 * H, 0.06 * H); }          // 食堂师傅：白帽子、白围裙
      if (o.bob) { const b = mesh(new THREE.SphereGeometry(0.062 * H, 16, 10), hair, P.head, 0, -0.012 * H, -0.012 * H); b.scale.set(1.04, 0.9, 1.0); }
      if (o.chef) { for (const m of mats) m.userData.inkFg = true; P.root.visible = false; TH.add(P.root); setFace(P, 'smile'); return P; }
      const wz = mk(0xf1efe9, 0.7); mesh(new THREE.BoxGeometry(0.012 * H, 0.2 * H, 0.004 * H), wz, P.spine, 0, 0.19 * H, 0.05 * H).rotation.x = -0.06; const c = mesh(new THREE.TorusGeometry(0.026 * H, 0.007 * H, 6, 18), wz, P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2;          // 白拉链、白领
      for (const sj of P.sh) mesh(new THREE.BoxGeometry(0.008 * H, 0.15 * H, 0.03 * H), wz, sj, 0, -0.08 * H, 0).position.x = 0;          // 袖子外侧一道白
      for (const m of mats) m.userData.inkFg = true;
      P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); return P;
    };
    const usTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * F.root.scale.y + dy, 0);
    // ── 走路、朝向：关键帧 [时间, x, z]，两帧之间匀速走
    const usTrack = (keys, T) => {
      if (T <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], mv: false, yaw: null };
      for (let i = 0; i < keys.length - 1; i++) { const [t0, x0, z0] = keys[i], [t1, x1, z1] = keys[i + 1]; if (T < t1) { const k = (T - t0) / (t1 - t0), mv = x0 !== x1 || z0 !== z1; return { x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, mv, yaw: mv ? Math.atan2(x1 - x0, z1 - z0) : null }; } }
      const L = keys[keys.length - 1]; return { x: L[1], z: L[2], mv: false, yaw: null };
    };
    const usStep = (keys, T, d = 0) => { let v = d; for (const [t, x] of keys) if (T >= t) v = x; return v; };
    const usApply = (F, tr, yaw, pose, dt) => {
      F.root.visible = true; F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = usGY(tr.x, tr.z);
      const want = tr.mv ? tr.yaw : yaw, d = Math.atan2(Math.sin(want - F.root.rotation.y), Math.cos(want - F.root.rotation.y)); F.root.rotation.y = SX.ff ? want : F.root.rotation.y + d * Math.min(1, dt * 7);
      poseSet(F, tr.mv ? { walk: 1 } : pose);
    };
    const usFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    // ── 声音：只在有意义的那一下自己合成（做操的哨声和口令节拍、升旗的一段号声）；只在朗读时响，拖动、快进时不响
    const usSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      const env = (g, t, a, d, lv) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(lv, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
      if (kind === 'drill') {          // 哨子两声短的，接着四拍口令节拍
        for (const [dt, len] of [[0, 0.12], [0.2, 0.22]]) { const t = t0 + dt, o = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 2650; lfo.frequency.value = 38; lg.gain.value = 90; lfo.connect(lg).connect(o.frequency); env(g, t, 0.01, len, 0.05); o.connect(g).connect(SND.out); o.start(t); lfo.start(t); o.stop(t + len + 0.05); lfo.stop(t + len + 0.05); }
        for (let i = 0; i < 4; i++) { const t = t0 + 0.6 + i * 0.4, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(i === 0 ? 523 : 392, t); env(g, t, 0.005, 0.16, 0.07); o.connect(g).connect(SND.out); o.start(t); o.stop(t + 0.22); }
      } else if (kind === 'bell') {          // 上课铃：一串快的叮叮声
        for (let i = 0; i < 10; i++) { const t = t0 + i * 0.085, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 1760 + (i % 2) * 40; env(g, t, 0.004, 0.12, 0.035); o.connect(g).connect(SND.out); o.start(t); o.stop(t + 0.16); }
      } else if (kind === 'bustle') {          // 食堂里一阵热闹：嗡嗡的说话声，几声碗筷相碰
        const b = c.createBuffer(1, Math.ceil(c.sampleRate * 1.6), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const n = c.createBufferSource(); n.buffer = b; const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 600; f.Q.value = 0.8; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.03, t0 + 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.55); n.connect(f).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + 1.6);
        for (const dt of [0.25, 0.6, 0.72, 1.05]) { const t = t0 + dt, o = c.createOscillator(), gg = c.createGain(); o.type = 'triangle'; o.frequency.value = 2400 + dt * 900; env(gg, t, 0.002, 0.08, 0.025); o.connect(gg).connect(SND.out); o.start(t); o.stop(t + 0.12); }
      } else if (kind === 'steam') {          // 揭开笼屉：一声嘶的热气
        const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.9), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const n = c.createBufferSource(); n.buffer = b; const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'highpass'; f.frequency.value = 3000; env(g, t0, 0.05, 0.8, 0.03); n.connect(f).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + 0.9);
      } else if (kind === 'flag') {          // 号声：五个音往上走，落在长音上
        const notes = [[0, 392, 0.22], [0.24, 523, 0.22], [0.48, 659, 0.22], [0.72, 784, 0.5], [1.26, 659, 0.22], [1.5, 784, 0.9]];
        for (const [dt, f, len] of notes) { const t = t0 + dt, o = c.createOscillator(), o2 = c.createOscillator(), fl = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = f; o2.frequency.value = f * 1.003; fl.type = 'lowpass'; fl.frequency.setValueAtTime(900, t); fl.frequency.linearRampToValueAtTime(2200, t + 0.06); fl.Q.value = 1.2; env(g, t, 0.03, len, 0.035); o.connect(fl); o2.connect(fl); fl.connect(g).connect(SND.out); o.start(t); o2.start(t); o.stop(t + len + 0.08); o2.stop(t + len + 0.08); }
      }
    };
    // ── 材质
    MOODS.usMorn = [1.0, 0.965, 0.915];          // 清早：只比白天暖一点点（作者：in the morning 不要整个画面发黄）
    const usMats = () => {
      const T = (SX.mat = {});
      T.trunk = envM(0x7a6650, 0.9); T.leaf = envM(0x8aa274, 0.9); T.leaf2 = envM(0x9cad78, 0.9); T.curb = envM(0xcfcbc2, 0.9); T.soil = envM(0x6d5a48, 0.95); T.flowerA = envM(0xd59aa0, 0.8); T.flowerB = envM(0xe8d8a4, 0.8); T.bush = envM(0x7e9a66, 0.9);
      T.road = envM(0xffffff, 0.95, { map: canvasTex(64, 512, (x, w, h) => { x.fillStyle = '#9fa1a3'; x.fillRect(0, 0, w, h); x.fillStyle = '#e9e6dc'; for (let y = 0; y < h; y += 48) x.fillRect(w / 2 - 2, y, 4, 26); x.fillStyle = '#cfccc4'; x.fillRect(0, 0, 4, h); x.fillRect(w - 4, 0, 4, h); }) });
      T.stone = usFg(M(0xd9d5cc, 0.85)); T.pole = usFg(M(0xe6e8ea, 0.35)); T.rollM = usFg(M(0xa9705f, 0.85));
      T.wood = canvasTex(512, 352, (x, w, h) => { x.fillStyle = '#cdb594'; x.fillRect(0, 0, w, h); const n = 11; for (let r = 0; r < n; r++) { const y0 = (r * h) / n, off = (r * 173) % w; x.fillStyle = r % 2 ? 'rgba(110,80,50,0.07)' : 'rgba(255,245,225,0.08)'; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(90,65,40,0.35)'; x.fillRect(0, y0, w, 2); for (let c = 0; c < 3; c++) x.fillRect((off + (c * w) / 2.6) % w, y0, 2, h / n); } });          // 教室的浅色木地板
      T.tiles = canvasTex(512, 352, (x, w, h) => { x.fillStyle = '#dcdad4'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,146,138,0.5)'; x.lineWidth = 2; for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo((i * w) / 16, 0); x.lineTo((i * w) / 16, h); x.stroke(); } for (let j = 0; j <= 11; j++) { x.beginPath(); x.moveTo(0, (j * h) / 11); x.lineTo(w, (j * h) / 11); x.stroke(); } });          // 食堂的地砖
      T.wallIn = envM(0xeeebe4, 0.9); T.wallIn2 = envM(0xe9e4da, 0.9); T.skirt = envM(0x9aa6a9, 0.8); T.winF = envM(0xf4f2ec, 0.6); T.glassIn = envM(0xc9d9e2, 0.3, { emissive: 0xdfeaf0, emissiveIntensity: 0.35 });
      T.desk = usFg(M(0xd8c4a2, 0.75)); T.deskLeg = usFg(M(0x6f7478, 0.5)); T.chair = usFg(M(0x7d8f9c, 0.7));
      T.paperA = envM(0xd9c79a, 0.9); T.paperB = envM(0xa9bfcf, 0.9); T.paperC = envM(0xd8a9a0, 0.9); T.cork = envM(0xb89a74, 0.9);
      T.steel = usFg(M(0xc9cdd0, 0.35)); T.counter = usFg(M(0x9fa9ad, 0.6)); T.bamboo = usFg(M(0xc9a66b, 0.75)); T.dough = usFg(M(0xf6f0e2, 0.6)); T.bowl = usFg(M(0xf4f2ec, 0.4));
      T.foods = [0x6f9a4c, 0xe0823c, 0x8a4f2e, 0xf1e7c8, 0xe2c36a, 0xf6f3ea].map((c) => usFg(M(c, 0.7)));          // 青菜、番茄炒蛋、红烧肉、豆腐、面条、米饭
      T.tablet = usFg(M(0x2b2f36, 0.4)); T.screen = usFg(M(0xd8e6ef, 0.4, { emissive: 0xbcd4e4, emissiveIntensity: 0.4 }));
    };
    // ── 点介词：整块染色和脚下的光圈引擎已经做了，这一课不另加效果
    const usVizTick = () => {};
    // ── 教室、食堂里面：同一块地方从书页上铺开一块地板，再一样样长出墙、窗和家具
    const USR = { sx: [-0.17, -0.09, 0.09, 0.17], rz: [-0.14, -0.025, 0.09], FT: US.GY + 0.008 };          // 四个座位（两张双人桌）、三排；地板面的高度。课桌放在椅子前面，中间留一条站得下人的过道
    const usPart = (o, a, g) => { o.userData.a = a; o.userData.s0 = o.userData.s0 ?? 1; g.add(o); return o; };
    const usParts = (list, k) => { for (const o of list) { const q = usC((k - o.userData.a) / 0.35), s = usSS(q), s0 = o.userData.s0, b = 1 + 0.06 * Math.sin(q * Math.PI); o.visible = q > 0.005; o.scale.set(s0, s0 * Math.max(0.001, s) * b, s0); } };          // k 从 0 到 1：每样东西在自己的时刻长出来（稍微过头一点再落回）
    const usFloor = (tex, g) => { const R = UL.room, f = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(R.w, 0.008, R.d), envM(0xffffff, 0.85, { map: tex })); m.position.y = 0.004; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; f.add(m); f.position.set(R.cx, US.GY, R.cz); g.add(f); return f; };
    const usWalls = (g, parts, wallM, a0) => {          // 后墙和左墙（开着三扇窗），前面和右边敞开给我们看
      const R = UL.room, T = SX.mat, H = 0.17, zB = R.cz - R.d / 2, xL = R.cx - R.w / 2;
      const back = new THREE.Group(); back.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(R.w, H, 0.008), wallM)).translateY(H / 2)); back.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(R.w, 0.014, 0.01), T.skirt)).translateY(0.007)); back.position.set(R.cx, US.GY + 0.008, zB + 0.004); usPart(back, a0, g); parts.push(back);
      const left = new THREE.Group(); left.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.008, H, R.d), wallM)).translateY(H / 2)); left.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.014, R.d), T.skirt)).translateY(0.007));
      for (const z of [-0.13, 0.0, 0.13]) { left.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.085, 0.095), T.winF)).translateX(0.004).translateY(0.1).translateZ(z)); left.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.075, 0.085), T.glassIn)).translateX(0.004).translateY(0.1).translateZ(z)); left.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.003, 0.085), T.winF)).translateX(0.004).translateY(0.1).translateZ(z)); }
      left.position.set(xL + 0.004, US.GY + 0.008, R.cz); usPart(left, a0 + 0.05, g); parts.push(left);
      return { zB, xL };
    };
    const usDesk = () => { const g = new THREE.Group(), T = SX.mat; g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.003, 0.03), T.desk)).translateY(0.04)); g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.164, 0.002, 0.026), T.deskLeg)).translateY(0.032)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.039, 0.003), T.deskLeg)).translateX(sx * 0.08).translateY(0.0195).translateZ(sz * 0.012)); return g; };          // 双人课桌：矮一点、前面不挡板，人从胸口以上都看得见
    const usChair = () => { const g = new THREE.Group(), T = SX.mat; g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.003, 0.028), T.chair)).translateY(0.026)); g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.024, 0.003), T.chair)).translateY(0.048).translateZ(-0.014)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0025, 0.026, 0.0025), T.deskLeg)).translateX(sx * 0.013).translateY(0.013).translateZ(sz * 0.012)); return g; };
    const usClassroom = () => {
      const g = new THREE.Group(), T = SX.mat, parts = []; g.visible = false;
      SX.cFloor = usFloor(T.wood, g);
      const { zB } = usWalls(g, parts, T.wallIn, 0);
      { const b = new THREE.Group(); b.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.075, 0.004), T.cork))); [[-0.055, 0.012, T.paperA], [-0.01, -0.012, T.paperB], [0.035, 0.014, T.paperC], [0.06, -0.016, T.paperA], [-0.06, -0.02, T.paperB]].forEach(([x, y, m]) => b.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.026, 0.003), m)).translateX(x).translateY(y).translateZ(0.003))); b.position.set(0.06, US.GY + 0.11, zB + 0.011); usPart(b, 0.15, g); parts.push(b); }          // 后墙上的板报
      { const c = new THREE.Group(); const f = usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.004, 24), T.winF)); f.rotation.x = Math.PI / 2; c.add(f); for (const [a, l] of [[0.4, 0.009], [2.0, 0.006]]) { const h = usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0015, l, 0.001), T.deskLeg)); h.position.set(Math.sin(a) * l / 2, Math.cos(a) * l / 2, 0.003); h.rotation.z = -a; c.add(h); } c.position.set(-0.16, US.GY + 0.13, zB + 0.011); usPart(c, 0.18, g); parts.push(c); }          // 钟
      SX.desks = []; SX.chairs = [];
      USR.rz.forEach((rz, r) => { for (const px of [-0.13, 0.13]) { const d = usDesk(); d.position.set(UL.room.cx + px, USR.FT, rz + 0.047); usPart(d, 0.3 + r * 0.08 + (px > 0 ? 0.04 : 0), g); parts.push(d); SX.desks.push(d); } USR.sx.forEach((x, s) => { const c = usChair(); c.position.set(UL.room.cx + x, USR.FT, rz - 0.003); usPart(c, 0.32 + r * 0.08 + s * 0.02, g); parts.push(c); SX.chairs.push(c); }); });
      SX.sunPatch = [-0.13, 0.0, 0.13].map((z) => { const p = glowPool(0.05, 0xfff0c8, 0); p.scale.set(1.4, 0.8, 1); p.position.set(UL.room.cx - UL.room.w / 2 + 0.07, USR.FT + 0.0008, z); g.add(p); return p; });          // 窗里照进来的一块块阳光（big and clean）
      SX.cParts = parts; return g;
    };
    const usHallIn = () => {
      const g = new THREE.Group(), T = SX.mat, parts = []; g.visible = false;
      SX.hFloor = usFloor(T.tiles, g);
      const { zB } = usWalls(g, parts, T.wallIn2, 0);
      { const b = new THREE.Group(); [0x8aa274, 0xd99a5c, 0xb58060, 0xd8c690].forEach((c, i) => { const pn = usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.003), envM(0xf2efe8, 0.8))); pn.position.x = -0.1 + i * 0.066; b.add(pn); const d = usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.002, 16), envM(c, 0.8))); d.rotation.x = Math.PI / 2; d.position.set(-0.1 + i * 0.066, 0.003, 0.002); b.add(d); }); b.position.set(-0.01, US.GY + 0.13, zB + 0.011); usPart(b, 0.12, g); parts.push(b); }          // 后墙上一排菜牌（画着菜，不写字）
      { const c = new THREE.Group(); c.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.048, 0.055), T.counter)).translateY(0.024)); c.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.004, 0.062), T.steel)).translateY(0.05)); c.position.set(-0.02, USR.FT, -0.15); usPart(c, 0.2, g); parts.push(c); SX.counter = c; }          // 打饭的柜台
      SX.trays = [0, 1, 2, 3, 4, 5].map((i) => { const tg = new THREE.Group(); tg.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.007, 0.038), T.steel)).translateY(0.0035)); const f = usSolid(new THREE.Mesh(i === 4 ? new THREE.CylinderGeometry(0.016, 0.018, 0.008, 14) : new THREE.SphereGeometry(0.018, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.foods[i])); f.scale.set(1.15, 0.45, 0.95); f.position.y = 0.006; tg.add(f); tg.position.set(-0.18 + i * 0.055, USR.FT + 0.052, -0.15); tg.visible = false; g.add(tg); return tg; });          // 柜台上的六盘菜（because 那句一盘盘摆出来）
      { const sh = new THREE.Group(); sh.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.004, 0.03), T.steel)).translateY(0.045)); for (const sx of [-1, 1]) sh.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.045, 0.026), T.counter)).translateX(sx * 0.027).translateY(0.0225)); sh.position.set(0.15, USR.FT, -0.222); usPart(sh, 0.26, g); parts.push(sh); }          // 师傅身后放蒸笼的架子
      { const s = new THREE.Group(); s.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.011, 20, 1, true), T.bamboo)).translateY(0.0055)); s.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.002, 20), T.bamboo)).translateY(0.002));
        SX.jz = []; for (let i = 0; i < 5; i++) { const a = i * 1.26, j = usSolid(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8), T.dough)); j.scale.set(1.25, 0.65, 0.75); j.position.set(Math.cos(a) * 0.008, 0.006, Math.sin(a) * 0.008); j.rotation.y = a; s.add(j); SX.jz.push(j); }
        const lid = new THREE.Group(); const dm = usSolid(new THREE.Mesh(new THREE.SphereGeometry(0.018, 20, 8, 0, Math.PI * 2, 0, Math.PI * 0.38), T.bamboo)); dm.scale.y = 0.5; lid.add(dm); lid.position.y = 0.011; s.add(lid); SX.lid = lid; SX.steamer = s; s.visible = false; g.add(s); }          // 一笼饺子：竹蒸笼、盖子
      SX.jzP = usSolid(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8), T.dough)); SX.jzP.scale.set(1.25, 0.65, 0.75); SX.jzP.visible = false; g.add(SX.jzP);          // Peter 夹起的那一个
      SX.steam = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.visible = false; g.add(m); return m; });
      SX.tables = [[-0.19, 0.06], [-0.05, 0.1]].map(([x, z], i) => { const t = new THREE.Group(); t.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.004, 24), T.desk)).translateY(0.047)); t.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.046, 8), T.deskLeg)).translateY(0.023)); t.add(usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.003, 16), T.deskLeg)).translateY(0.0015)); for (const dx of [-0.015, 0.015]) { const b = usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.006, 14), T.bowl)); b.position.set(dx, 0.052, -0.012); t.add(b); } t.position.set(x, USR.FT, z); usPart(t, 0.4 + i * 0.08, g); parts.push(t); return t; });          // 两张圆桌，桌上摆着碗
      SX.stools = [[-0.215, 0.02], [-0.165, 0.02], [-0.075, 0.06], [-0.025, 0.06]].map(([x, z], i) => { const s = usSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.026, 14), T.chair)); s.geometry.translate(0, 0.013, 0); s.position.set(x, USR.FT, z); usPart(s, 0.42 + i * 0.04, g); parts.push(s); return s; });
      SX.hParts = parts; return g;
    };
    // ── 取景（四段同一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), US.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), US.DIR); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', -0.06, 0.12, -0.06, 0.9, 0.24, 0.44, TH); frameBox('stageC', -0.06, 0.13, 0.03, 0.9, 0.26, 0.62, TH);          // 取景框往左挪一点：校园在画面上往右，让开左上角的控制卡
      usMats(); const T = SX.mat;
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      SX.base = usBase({ rx: 0.475, rz: 0.37, n: 3.2, wob: 0.025, seed: 5, rise: 0.08, color: 0xb4bca4, h: US.GY }); SX.base.position.set(0.005, 0, -0.04); place.add(SX.base);
      { const r = UL.road, m = new THREE.Mesh(new THREE.PlaneGeometry(r.x1 - r.x0, 0.66), T.road); m.rotation.x = -Math.PI / 2; m.position.set((r.x0 + r.x1) / 2, US.GY + 0.0008, -0.06); m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; place.add(m); SX.road = m; }
      const palT = { wall: '#efede7', glass: '#55687c', mull: '#d9dde0', sill: '#c9c6bf', wallHex: 0xefede7, roofHex: 0xb9b6ae };
      SX.tch = usBuilding(UL.tch, palT, true, ['f', 'r', 'l'], 'f'); place.add(SX.tch);
      SX.lib = usBuilding(UL.lib, { wall: '#e3e1dc', glass: '#7d8c9a', mull: '#d4d7d9', sill: '#c9c6bf', wallHex: 0xe3e1dc, roofHex: 0xbdbab3 }, false, ['f', 'r']); place.add(SX.lib);
      SX.lab = usBuilding(UL.lab, { wall: '#e6e3dc', glass: '#7f8e9b', mull: '#d4d7d9', sill: '#c9c6bf', wallHex: 0xe6e3dc, roofHex: 0xbdbab3 }, false, ['f', 'l']); place.add(SX.lab);
      SX.cbl = usBuilding(UL.cbl, { wall: '#f0ece2', glass: '#5b6f7f', mull: '#dcdfe1', sill: '#c9c4b8', wallHex: 0xf0ece2, roofHex: 0xbab5aa }, true, ['f', 'r', 'l'], 'f'); place.add(SX.cbl);          // 教学楼（第 3 段）
      SX.dh = usBuilding(UL.dh, { wall: '#ece4d6', glass: '#5f7383', mull: '#dedad2', sill: '#cbc2b2', wallHex: 0xece4d6, roofHex: 0xb8afa0 }, true, ['f', 'l'], 'l'); place.add(SX.dh);          // 食堂（第 4 段）：门开在朝操场的那一面
      SX.trees = [[-0.22, -0.18, 1.0], [-0.205, -0.19, 0.0001], [0.255, -0.4, 0.9], [0.31, -0.19, 0.9, 1], [0.38, -0.18, 0.75], [-0.43, -0.16, 0.9, 1], [-0.41, 0.13, 1.05], [-0.33, 0.17, 0.85, 1], [0.31, 0.15, 1.0], [0.4, 0.19, 0.9, 1], [0.235, -0.44, 0.8, 1]].filter((t) => t[2] > 0.01).map(([x, z, s, h]) => { const t = usTree(x, z, s, h); place.add(t); return t; });
      SX.beds = [usBed(-0.285, 0.135, 0.11, 0.032)]; for (const b of SX.beds) place.add(b);
      SX.fieldG = usField(); place.add(SX.fieldG); SX.fieldK = 0;
      SX.poleG = usFlagPole(); place.add(SX.poleG);
      // 太阳：清早低低地挂在左后方
      SX.sun = new THREE.Mesh(new THREE.SphereGeometry(0.022, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffd98a, emissive: 0xffc45a, emissiveIntensity: 1.3, roughness: 1 })); SX.sun.raycast = () => {}; SX.sun.userData.noFrame = true; SX.sun.userData.noOutline = true; place.add(SX.sun);
      SX.sunHaloS = 0.2; SX.sunHalo = glowHalo(SX.sunHaloS, 0xffdd99, 0.6); place.add(SX.sunHalo);
      SX.room = usClassroom(); place.add(SX.room); SX.hall = usHallIn(); place.add(SX.hall);
      // Peter 手里的平板（第 1 段读 Flora 的邮件）
      SX.tablet = new THREE.Group(); SX.tablet.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.0016, 0.017), T.tablet))); SX.tablet.add(usSolid(new THREE.Mesh(new THREE.BoxGeometry(0.021, 0.0004, 0.0145), T.screen)).translateY(0.001)); SX.tablet.visible = false; place.add(SX.tablet);
      // 人：Peter（浅黄色鸭舌帽，前排）、Han Lin（Peter 左手边那个男生）、同学们（三排，前后错开）、食堂师傅
      SX.kids = []; const rows = [[-0.06, [-0.12, -0.04, 0.04, 0.12]], [0.0, [-0.16, -0.08, 0, 0.08, 0.16]], [0.06, [-0.12, -0.04, 0.04, 0.12]]];
      const looks = [{ pony: true, woman: true }, { fringe: true }, { bob: true, woman: true }, {}, { pony: true, woman: true, hair: 0x2a1c14 }, { fringe: true, hair: 0x2a1c14 }, { bob: true, woman: true }, {}, { fringe: true }, { pony: true, woman: true }, { bob: true, woman: true }, {}, { pony: true, woman: true }];
      let n = 0; rows.forEach(([z, xs], r) => xs.forEach((dx, c) => { const peter = r === 2 && c === 2, han = r === 2 && c === 1, o = peter ? { cap: 0xe3c76a, fringe: true } : han ? { fringe: true, hair: 0x2a1c14 } : looks[n % looks.length], F = usPerson(US.H * (peter ? 1.04 : o.woman ? 0.97 : 1) * (1 + ((n * 37) % 5) * 0.01), o); F.spot = [UL.fcx + dx, UL.tcz + z]; F.row = r; F.col = c; F.ncol = xs.length; F.idx = n++; if (peter) SX.peter = F; if (han) SX.han = F; SX.kids.push(F); }));
      SX.cook = usPerson(US.H * 1.1, { chef: true, top: 0xf2f0ea, legs: 0x3a3a40, skin: 0xd9ad86 });
      SX.all = [...SX.kids, SX.cook];
      // 教室里的座位：前排换座前是 [Han Lin, ·, ·, Peter]，大家往右挪一个、最右边的绕到最左边 → Peter 坐到 Han Lin 旁边
      SX.extra = SX.kids[8]; const k9 = SX.kids[9], k12 = SX.kids[12], rest = SX.kids.filter((F) => F.row < 2 && F !== SX.extra);
      [SX.han, k9, k12, SX.peter].forEach((F, s) => { F.seat = { r: 2, s }; }); rest.forEach((F, i) => { F.seat = { r: i < 4 ? 0 : 1, s: i % 4 }; });
      SX.class = SX.kids.filter((F) => F !== SX.extra);
      SX.diners = [[SX.han, -0.215, 0.02], [SX.kids[0], -0.165, 0.02], [SX.kids[4], -0.075, 0.06], [SX.kids[9], -0.025, 0.06]];
      ACT.bal.mats.push(...SX.kids.flatMap((F) => F.mats));
      ACT.chopin.mats.push(T.fieldTop, T.apron, T.rollM);
      ACT.folk.mats.push(...SX.tch.userData.mats, T.flag);
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const usResetPeople = () => { for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.fade = 1; } };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); usResetPeople(); SP.off.set(0.35, 1.75, 0.8); SX.vz = null; };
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
    const usFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = usFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const usPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };          // 每一段开头：台子在（第 2 段起点词跳过去时直接在，不重新长一遍）
    // ── 校园各部分到哪儿了：每个值 0（收着）…1（立好）；树按顺序一棵棵来
    const usGrow = (o, k, s0 = o.userData.s0 ?? 1) => { o.visible = k > 0.005; o.scale.set(s0, s0 * Math.max(0.001, k), s0); o.position.y = US.GY - 0.003 * (1 - k); };
    const usCampusSet = (v) => {
      { const k = v.base ?? 1; SX.base.visible = k > 0.005; SX.base.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k)); }
      { const k = v.road ?? 1; SX.road.visible = k > 0.005; SX.road.scale.set(1, Math.max(0.001, k), 1); }
      const tk = v.trees ?? 1; SX.trees.forEach((t, i) => usGrow(t, usSS(usC(tk * 1.5 - (i % 6) * 0.1))));
      for (const b of SX.beds) usGrow(b, v.beds ?? 1);
      for (const [o, k] of [[SX.tch, v.tch], [SX.lib, v.lib], [SX.lab, v.lab], [SX.cbl, v.cbl ?? 0], [SX.dh, v.dh ?? 0]]) usGrow(o, k ?? 1);
      usFieldAt(v.field ?? 1);
      { const k = v.pole ?? 0; SX.poleG.visible = k > 0.005; SX.poleG.scale.set(1, Math.max(0.001, k), 1); }
      if (v.sun != null) { const k = v.sun, p = usV(-0.24, usLerp(0.1, 0.2, Math.min(1, k * 1.5)), -0.46); SX.sun.position.copy(p); SX.sunHalo.position.copy(p); SX.sun.scale.setScalar(Math.max(0.001, k)); SX.sunHalo.material.opacity = 0.6 * k; SX.sunHalo.scale.setScalar(SX.sunHaloS); SX.sun.visible = SX.sunHalo.visible = k > 0.005; }
      if (v.flagTop) { SX.flag.visible = true; SX.flag.scale.setScalar(1); SX.flag.position.y = SX.poleG.userData.top; usFlagWave(1); }
    };
    const usFlagWave = (up) => { const p = SX.flag.geometry.attributes.position, amp = 0.002 + 0.005 * up; for (let i = 0; i < p.count; i++) { const x = SX.flagP0[i * 3]; p.setZ(i, Math.sin(x * 110 - SX.t * 6) * amp * (x / 0.066)); } p.needsUpdate = true; SX.flag.geometry.computeVertexNormals(); };
    const usRoomSet = (room, floor, parts, fk, pk) => { room.visible = fk > 0.005 || pk > 0.005; floor.visible = fk > 0.005; floor.scale.set(Math.max(0.001, fk), 1, Math.max(0.001, fk)); usParts(parts, pk); };          // fk：地板铺开多少；pk：墙和家具长到哪儿
    // ── 操场铺开：k = 0 卷着贴在教师楼墙脚，k = 1 铺满
    const usFieldAt = (k) => {
      SX.fieldK = k; const g = SX.fieldG, inner = g.children[0]; g.visible = k > 0.002;
      inner.scale.x = Math.max(0.001, k); inner.position.x = (UL.fw / 2) * k; SX.fieldTex.repeat.x = Math.max(0.001, k); SX.fieldTex.offset.x = 0;          // 铺开的那一截照原样露出来，不压扁
      const r = 0.014 * Math.sqrt(1 - k) + 0.0001; SX.roll.visible = k > 0.002 && k < 0.998; SX.roll.scale.set(r, 1, r); SX.roll.position.set(UL.fw * k + r * 0.6, r, 0); SX.roll.rotation.set(Math.PI / 2, -k * 30, 0);          // 绕自己的轴滚
    };
    // ── 人的小工具
    const usHand = (F, i, d = 0.022) => { F.hand[i].updateMatrixWorld(true); return toTH(F.hand[i], 0, -d * F.H, 0); };
    const usArmTo = (F, i, thP, w, pole) => { if (w <= 0.001) return; F.root.updateMatrixWorld(true); const loc = F.spine.worldToLocal(TH.localToWorld(thP.clone())); poseArm(F, i, loc, pole || poseV(i ? 1 : -1, -1, 0), w); };          // 一只手够到台面上的一点
    const usSitFix = (F, sit) => { if (sit <= 0.001) return; for (const i of [0, 1]) F.shin[i].rotation.x += 1.45 * sit; F.root.position.y = F.baseY - poseLegDrop(F); };          // 坐在椅子上：小腿垂下来，脚踩地
    const usYaw = (F, want, dt) => { const d = Math.atan2(Math.sin(want - F.root.rotation.y), Math.cos(want - F.root.rotation.y)); F.root.rotation.y = SX.ff ? want : F.root.rotation.y + d * Math.min(1, dt * 7); };
    // ── 做操：四拍一组（举过头顶 → 斜平举 → 前平举下蹲 → 斜平举），全场同一拍
    const USEX = [{ s: 2.85, f: 0, b: 0 }, { s: 1.15, f: 0, b: 0 }, { s: 0.12, f: -1.45, b: 0.55 }, { s: 1.15, f: 0, b: 0 }];
    const usExPose = (T) => { const t0 = 5.6, u = Math.min((T - t0) / 0.4, 8), ci = Math.floor(u), f = usSS(usC((u - ci) / 0.55)), A = USEX[((ci % 4) + 4) % 4], B = USEX[(((ci + 1) % 4) + 4) % 4]; return { s: usLerp(A.s, B.s, f), f: usLerp(A.f, B.f, f), b: usLerp(A.b, B.b, f) }; };          // amazing 时停在举过头顶
    const usArms = (F, side, fwd, w) => { if (w <= 0.001) return; const q = new THREE.Quaternion(), e = new THREE.Euler(); for (const i of [0, 1]) { const s = i ? 1 : -1; e.set(fwd, 0, s * side, 'XYZ'); q.setFromEuler(e); F.sh[i].quaternion.slerp(q, w); F.el[i].rotation.x *= 1 - w; } };
    const usBend = (F, b) => { if (b <= 0.001) return; for (const i of [0, 1]) { F.thigh[i].rotation.x = -0.75 * b; F.shin[i].rotation.x = 1.4 * b; } F.spine.rotation.x += 0.25 * b; F.root.position.y = F.baseY - poseLegDrop(F); };
    // ── 操场上的学生（第 2 段，第 3 段开头）：第 2 段的样子；第 3 段从升完旗的样子接着
    const usFieldKid = (F, T, dt, p3) => {
      const [sx, sz] = F.spot;
      if (p3) {          // 第 3 段：转身看着教学楼长出来；上课了，走到教学楼门口进去
        const door = [UL.cbl.x0 + (UL.cbl.x1 - UL.cbl.x0) / 2 + ((F.idx % 5) - 2) * 0.022, UL.cbl.z1 + 0.012 + (F.idx % 3) * 0.008], t0 = 3.3 + (F.row === 0 ? 0 : F.row === 1 ? 0.12 : 0.24) + (F.col % 2) * 0.05;
        const tr = usTrack([[t0, sx, sz], [t0 + 1.0, door[0], door[1]]], T), k = 1 - usRk(T, 4.05 + (F.idx % 4) * 0.05, 4.4 + (F.idx % 4) * 0.05);
        const yawF = Math.atan2(UL.pole[0] - sx, UL.pole[1] - sz); usApply(F, tr, T < 0.6 ? yawF : Math.PI, {}, dt); F.root.visible = k > 0.01; F.fade = k;
        F.lookTo = 0; poseTick(F, SX.t, dt); usFace(F, T > 1.0 && T < 3.0 ? 'surprise' : 'smile'); return;
      }
      if (F === SX.peter) SX.peterIn = T > 3.9;          // Peter 走进队伍以后才算在 students 里
      let keys;
      if (F === SX.peter) keys = [[0, 0.252, 0.085], [3.9, 0.252, 0.085], [4.35, 0.2, sz], [5.05, sx, sz]];          // Peter 一直站在路边看操场铺开，然后走进前排
      else if (F.row === 0) { const t0 = 3.78 + F.col * 0.09; keys = [[t0, sx, -0.29], [t0 + 0.75, sx, sz]]; }          // 后排从后面走来
      else { const t0 = 3.75 + F.col * 0.16 + (F.row === 2 ? 0.08 : 0), x0 = 0.33; keys = [[t0, x0, sz], [t0 + (x0 - sx) / 0.34, sx, sz]]; }          // 中排、前排从右边走来，最左边的先走
      const tr = usTrack(keys, T), enter = F === SX.peter ? 1 : usRk(T, keys[0][0] - 0.05, keys[0][0] + 0.3), ex = usWin(T, 5.95, 6.15, 9.15, 9.45), P = usExPose(T), lookUp = usRk(T, 10.55, 10.9);
      const yawFlag = Math.atan2(UL.pole[0] - sx, UL.pole[1] - sz), yaw = F === SX.peter && T < 3.9 ? -1.35 : T > 9.5 ? yawFlag : 0;
      usApply(F, tr, yaw, { up: 0.55 * lookUp }, dt); F.fade = enter; F.root.visible = enter > 0.01;
      F.lookTo = F === SX.peter ? usStep([[0, -0.2], [1.2, 0.25], [2.4, 0.0]], T) : 0;
      poseTick(F, SX.t, dt); usArms(F, P.s, P.f, ex); usBend(F, P.b * ex);
      usFace(F, T > 8.5 && T < 9.6 ? 'joy' : T > 10.4 ? 'focus' : 'smile');
    };
    // ── 教室里的学生：坐好；Every week, we change seats：起身，往右挪一个座位，最右边的从课桌前面绕到最左边，坐下
    const usClassKid = (F, T, dt, after) => {
      const r = F.seat.r, s0 = F.seat.s, s1 = (s0 + 1) % 4, wrap = s0 === 3, zr = USR.rz[r], x0 = UL.room.cx + USR.sx[s0], x1 = UL.room.cx + USR.sx[s1];
      let keys, sit, run = false;
      if (after) { keys = [[0, x1, zr]]; sit = 1; }
      else if (!wrap) { const zs = zr + 0.022; keys = [[0, x0, zr], [8.12, x0, zr], [8.34, x0, zs], [9.03, x1, zs], [9.25, x1, zr]]; sit = 1 - usWin(T, 8.12, 8.34, 9.03, 9.25); }          // 起身时往前迈进椅子和课桌之间的过道，沿过道走到新座位，再坐回去
      else { const zs = zr + 0.022, zf = zr + 0.08, xe = UL.room.cx + 0.245; keys = [[0, x0, zr], [7.85, x0, zr], [8.05, x0, zs], [8.2, xe, zs], [8.34, xe, zf], [8.96, -xe, zf], [9.1, -xe, zs], [9.24, x1, zs], [9.42, x1, zr]]; sit = 1 - usWin(T, 7.85, 8.05, 9.24, 9.42); run = T > 8.34 && T < 8.96; }          // 最右边的：迈进过道，绕过课桌头，从课桌前面跑到最左边，再进过道坐下
      const tr = usTrack(keys, T), side = tr.mv && Math.abs(Math.sin(tr.yaw)) < 0.5; F.root.visible = true; F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = USR.FT;
      usYaw(F, tr.mv && !side ? tr.yaw : 0, dt); poseSet(F, tr.mv && !side ? (run ? { run: 0.7 } : { walk: 1 }) : { sit });          // 进出过道那一步：身子还朝前，一边起身/坐下一边挪
      const pair = T > 10.2 && T < 12.6 && (F === SX.peter || F === SX.han);
      F.lookTo = pair ? (F === SX.peter ? 0.75 : -0.75) : 0;
      poseTick(F, SX.t, dt); usSitFix(F, tr.mv && !side ? 0 : sit);
      if (!tr.mv && sit > 0.9) for (const i of [0, 1]) usArmTo(F, i, usV(tr.x + (i ? 0.012 : -0.012), USR.FT + 0.043, zr + 0.036), 0.8);          // 手放在桌上
      usFace(F, pair ? 'joy' : 'smile');
    };
    // ── 第 1 段：Peter 读 Flora 的邮件；校园从书页上长出来
    const usP1 = (T, dt) => {
      usCampusSet({ base: usRk(T, 0, 0.9), road: usRk(T, 0.5, 1.3), trees: usC((T - 3.3) / 1.2), beds: usRk(T, 4.7, 5.3), tch: usRk(T, 6.2, 6.7), lib: usRk(T, 6.45, 6.95), lab: usRk(T, 6.7, 7.2), field: 0, pole: 0, sun: 0 });
      SX.flag.visible = false; usRoomSet(SX.room, SX.cFloor, SX.cParts, 0, 0); usRoomSet(SX.hall, SX.hFloor, SX.hParts, 0, 0);
      for (const F of SX.all) if (F !== SX.peter) F.root.visible = false;
      const Pt = SX.peter, x = 0.252, z = 0.085, rd = usWin(T, -1, 0, 3.0, 3.35);
      usApply(Pt, { x, z, mv: false }, usStep([[0, 0.15], [3.3, -0.35], [5.0, -0.2], [6.1, -1.0], [7.0, -1.35]], T), { hold: rd, bow: 0.4 * usWin(T, -1, 0, 1.75, 2.1), point: usWin(T, 3.35, 3.6, 4.6, 4.9) }, dt);
      Pt.pointT = usV(-0.05, 0.08, -0.05); Pt.fade = usRk(T, 0.3, 0.7); Pt.root.visible = Pt.fade > 0.01;
      Pt.lookTo = usStep([[0, 0], [2.1, 0.1], [5.2, -0.3]], T); poseTick(Pt, SX.t, dt);
      usFace(Pt, T < 2.0 ? 'focus' : T < 3.3 ? 'smile' : T < 5.6 ? 'joy' : 'proud');
      const tb = SX.tablet, tk = usC(1 - usRk(T, 3.05, 3.4)) * Pt.fade; tb.visible = tk > 0.01;          // 读完、抬起头，平板收起来
      if (tb.visible) { const m = usHand(Pt, 0, 0.012).lerp(usHand(Pt, 1, 0.012), 0.5); tb.position.copy(m).add(usV(0, 0.004, 0)); tb.rotation.set(-0.75, Pt.root.rotation.y, 0, 'YXZ'); tb.scale.setScalar(Math.max(0.001, tk)); }
    };
    // ── 第 2 段的戏：全部按朗读时间算（停、拨、点词都对得上）
    const usP2 = (T, dt) => {
      usCampusSet({ field: usRk(T, 0.75, 2.4), pole: usRk(T, 9.45, 10.0), sun: usRk(T, 6.85, 7.7) });          // 操场从教师楼墙脚滚开；Every Monday 旗台立起来；in the morning 太阳升起来
      if (T > 6.85) SP.off.set(-1.0, 1.2, 0.9);
      usRoomSet(SX.room, SX.cFloor, SX.cParts, 0, 0); usRoomSet(SX.hall, SX.hFloor, SX.hParts, 0, 0); SX.tablet.visible = false; SX.cook.root.visible = false;
      const fl = SX.flag, pg = SX.poleG.userData, up = usRk(T, 10.62, 11.5);          // 国旗：挂到旗杆下端，raise 时一路升到顶
      fl.visible = T > 9.85; fl.scale.setScalar(Math.max(0.001, usRk(T, 9.85, 10.25))); fl.position.y = usLerp(pg.low + 0.044, pg.top, up); usFlagWave(up);
      for (const F of SX.kids) usFieldKid(F, T, dt, false);
    };
    // ── 第 3 段：教学楼在操场后面长出来；进教室；换座位
    const usP3 = (T, dt) => {
      const s = (a) => 1 - usRk(T, a, a + 0.4);          // 校园依次沉下
      usCampusSet({ trees: 1 - usRk(T, 4.2, 4.75), beds: s(4.2), lib: s(4.25), lab: s(4.3), tch: s(4.4), cbl: Math.min(usRk(T, 0.5, 1.6), s(4.55)), pole: s(4.1), field: 1 - usRk(T, 4.5, 4.95), road: T < 5.1 ? 1 : 0, base: 1 - usRk(T, 5.05, 5.5), sun: 1 - usRk(T, 4.2, 4.7), flagTop: true });
      SX.flag.visible = SX.poleG.visible;
      usRoomSet(SX.room, SX.cFloor, SX.cParts, usRk(T, 4.5, 5.1), usC((T - 4.85) / 0.75));          // 教室：地板铺开盖住操场，墙、板报、课桌椅一样样长出来
      usRoomSet(SX.hall, SX.hFloor, SX.hParts, 0, 0); SX.tablet.visible = false; SX.cook.root.visible = false;
      { const k = usRk(T, 6.2, 6.7); for (const p of SX.sunPatch) { p.material.opacity = 0.55 * k; p.visible = k > 0.01; } }          // big and clean：窗里照进来的阳光落在地板上
      for (const F of SX.kids) {
        if (T < 4.6) { usFieldKid(F, T, dt, true); continue; }
        if (F === SX.extra) { F.root.visible = false; continue; }
        const k = usRk(T, 5.05, 5.45); usClassKid(F, T, dt, false); F.fade = k; F.root.visible = k > 0.01;
      }
    };
    // ── 第 4 段：回到校园，食堂在路对面长出来；进食堂里面
    const usP4 = (T, dt) => {
      const g = (a, b) => usRk(T, a, b), s = (a) => 1 - usRk(T, a, a + 0.4), both = (a, b, c) => Math.min(g(a, b), s(c));
      usCampusSet({ base: Math.min(g(0.25, 0.85), 1 - usRk(T, 4.0, 4.4)), road: T < 4.1 ? g(0.6, 1.1) : 0, trees: Math.min(g(0.6, 1.2), 1 - usRk(T, 3.2, 3.7)), beds: both(0.7, 1.1, 3.2), tch: both(0.7, 1.05, 3.35), lib: both(0.75, 1.1, 3.25), lab: both(0.8, 1.15, 3.3), cbl: both(0.85, 1.2, 3.4), pole: both(1.5, 1.8, 2.95), dh: both(0.75, 1.75, 3.55), field: T < 3.2 ? g(1.05, 1.5) : 1 - usRk(T, 3.3, 3.75), sun: 0, flagTop: true });          // 操场照第 2 段的样子从教师楼墙脚滚开；进食堂前卷回去（雾灰里前景的东西不会被地板盖住，所以要自己收）          // 教室沉下，校园长回来；The dining hall 时食堂在路对面立起来；favourite place 时校园再依次沉下
      SX.flag.visible = SX.poleG.visible;
      usRoomSet(SX.room, SX.cFloor, SX.cParts, 1 - usRk(T, 0.75, 1.1), 1 - usC(T / 0.55));
      for (const p of SX.sunPatch) { const k = 1 - usRk(T, 0, 0.3); p.material.opacity = 0.55 * k; p.visible = k > 0.01; }
      usRoomSet(SX.hall, SX.hFloor, SX.hParts, usRk(T, 3.5, 4.05), usC((T - 3.8) / 0.75));          // 卷轴退到教师楼墙脚时，食堂的地砖接着铺开          // 食堂里面：地砖铺开，墙、柜台、桌子长出来
      SX.trays.forEach((tg, i) => { const q = usC((T - (4.95 + i * 0.2)) / 0.3); tg.visible = q > 0.005; tg.scale.setScalar(Math.max(0.001, usSS(q) * (1 + 0.15 * Math.sin(q * Math.PI)))); });          // many kinds of food：一盘盘菜摆出来
      SX.tablet.visible = false;
      // 学生：教室里的跟着课桌沉下；食堂里四个同学坐在桌边，Peter 站在柜台前
      const inK = usRk(T, 3.95, 4.35);
      for (const F of SX.kids) {
        const d = SX.diners.find((q) => q[0] === F);
        if (T < 0.6 && F !== SX.extra) { usClassKid(F, T, dt, true); const k = 1 - usC(T / 0.45); F.fade = k; F.root.visible = k > 0.01; continue; }
        if (F === SX.peter) continue;
        if (!d || T < 3.9) { F.root.visible = false; continue; }
        F.root.visible = true; F.root.position.set(d[1], 0, d[2]); F.baseY = USR.FT; usYaw(F, 0, dt); poseSet(F, { sit: 1 }); F.lookTo = Math.sin(SX.t * 0.7 + F.idx) * 0.25; poseTick(F, SX.t, dt); usSitFix(F, 1);
        const tb = SX.tables[d[2] > 0.04 ? 1 : 0].position; for (const i of [0, 1]) usArmTo(F, i, usV(d[1] + (i ? 0.01 : -0.01), USR.FT + 0.052, tb.z - 0.02), 0.85);
        if (i0(F)) usArmTo(F, 1, usV(d[1] + 0.006, USR.FT + 0.085, d[2] + 0.012), Math.max(0, Math.sin(SX.t * 2.2 + F.idx)) * 0.9);          // 偶尔往嘴边送一口
        F.fade = inK; usFace(F, 'joy');
      }
      // Peter：站在柜台前看一盘盘菜 → I love：转过来笑 → 转向蒸笼夹起一个饺子 → 举着饺子转过来问我们
      const Pt = SX.peter, sm = SX.steamer, CK = { x: 0.15, z: -0.19 }, shelfP = usV(CK.x, USR.FT + 0.047, -0.222), onC = usV(0.165, USR.FT + 0.052, -0.15);          // 蒸笼放在柜台右头，Peter 站在柜台旁边，不挡师傅和蒸笼
      if (T > 3.9) {
        const yaw = usStep([[0, -2.0], [6.55, -0.55], [10.2, -2.13], [10.75, -0.25]], T);
        usApply(Pt, { x: 0.205, z: -0.125, mv: false }, yaw, { lean: 0.35 * usWin(T, 10.5, 10.6, 10.7, 10.8), ask: 0.7 * usWin(T, 11.1, 11.35, 12.2, 12.5) }, dt); Pt.baseY = USR.FT; Pt.fade = inK; Pt.root.visible = inK > 0.01;
        Pt.lookTo = T < 6.4 ? usLerp(-0.5, 0.45, usRk(T, 4.9, 6.2)) : 0; poseTick(Pt, SX.t, dt);
      } else if (T >= 0.6) Pt.root.visible = false;
      // 食堂师傅：站在柜台后面；They make：转身从身后架子上双手端起蒸笼，捧着转回来放到柜台上，手扶着（make 停在这一刻），再揭开盖子
      const Ck = SX.cook;
      if (T > 3.9) {
        const cyaw = T < 8.85 ? 0 : T < 9.05 ? Math.PI * usSS(usC((T - 8.85) / 0.2)) : T < 9.12 ? Math.PI : T < 9.5 ? Math.PI * (1 - usSS(usC((T - 9.12) / 0.38))) : 0;
        Ck.root.visible = true; Ck.root.position.set(CK.x, 0, CK.z); Ck.baseY = USR.FT; Ck.root.rotation.y = cyaw; poseSet(Ck, { ask: 0.4 * usWin(T, 4.5, 4.8, 6.0, 6.3) }); Ck.fade = inK; Ck.root.visible = inK > 0.01; poseTick(Ck, SX.t, dt); usFace(Ck, 'smile');
      } else Ck.root.visible = false;
      sm.visible = T > 3.95; sm.scale.setScalar(Math.max(0.001, usRk(T, 3.95, 4.35)));
      { Ck.root.updateMatrixWorld(true); const carry = toTH(Ck.root, 0, 0.5 * Ck.H, 0.25 * Ck.H);          // 捧在胸前的位置：跟着他转身
        if (T < 9.0) sm.position.copy(shelfP); else if (T < 9.12) sm.position.copy(shelfP).lerp(carry, usSS(usC((T - 9.0) / 0.12))); else if (T < 9.5) sm.position.copy(carry); else if (T < 9.65) sm.position.copy(carry).lerp(onC, usSS(usC((T - 9.5) / 0.15))); else sm.position.copy(onC);
        const yw = Ck.root.rotation.y, rx = Math.cos(yw), rz = -Math.sin(yw), hw = usWin(T, 8.92, 9.0, 10.38, 10.48);
        for (const i of [0, 1]) usArmTo(Ck, i, sm.position.clone().add(usV((i ? 1 : -1) * 0.018 * rx, 0.007, (i ? 1 : -1) * 0.018 * rz)), hw);          // 两只手捧着蒸笼的两边：手和笼一起动
        const k = usRk(T, 10.42, 10.64); SX.lid.position.set(0.026 * k, 0.011 + 0.022 * Math.sin(k * Math.PI), 0); SX.lid.rotation.z = -0.5 * k;          // delicious：揭开盖子，冒热气
        sm.updateMatrixWorld(true); usArmTo(Ck, 1, toTH(SX.lid, 0, 0.008, 0), usWin(T, 10.36, 10.44, 10.64, 10.78)); }          // 揭盖的那只手捏着盖子一起走
      SX.steam.forEach((m, i) => { const on = T > 10.5 && sm.visible; m.visible = on; if (on) { const u = (SX.t * 0.5 + i / 4) % 1; m.position.copy(sm.position).add(usV(Math.sin(u * 6 + i) * 0.006, 0.015 + u * 0.05, 0)); m.material.opacity = 0.5 * Math.sin(u * Math.PI) * usRk(T, 10.5, 10.75); m.scale.setScalar(0.006 + u * 0.011); } });
      if (T > 3.9) {
        usArmTo(Pt, 1, sm.position.clone().add(usV(0, 0.014, 0)), usWin(T, 10.5, 10.66, 10.7, 10.82));
        if (T > 10.7) usArmTo(Pt, 1, Pt.root.localToWorld(usV(0.02, 0.7 * Pt.H, 0.14 * Pt.H)).applyMatrix4(new THREE.Matrix4().copy(TH.matrixWorld).invert()), usRk(T, 10.7, 10.86));          // 夹起来就举到胸前给我们看（jiaozi 停在这一刻，还没进 How）          // 举到胸前给我们看
        usFace(Pt, T < 6.5 ? 'focus' : T < 10.2 ? 'joy' : T < 10.8 ? 'smile' : 'joy');
      }
      SX.jz[0].visible = T < 10.7; SX.jzP.visible = T >= 10.7 && T > 3.9;          // Peter 夹走的那一个
      if (SX.jzP.visible) { SX.jzP.position.copy(usHand(Pt, 1, 0.02)); SX.jzP.rotation.y = Pt.root.rotation.y; }
    };
    const i0 = (F) => F.idx % 2 === 0;
    const PX = {
      p1: {
        anchors: {
          bal: () => usV(0.1, 0.21, 0.0),          // 开场的短语放在 Peter 左上方的空地上，不挡他和平板
          chopin: () => usV(UL.fcx, 0.2, UL.fz - 0.05),
          folk: (t) => (/beautiful/.test(t || '') ? usV(-0.3, 0.12, 0.13) : SX.tch.position.clone().add(usV(0.03, UL.tch.h + 0.05, 0))),
        },
        beats: [
          { at: 0, run: () => { usPlace(); mood('day'); look('bal', () => usTop(SX.peter, -0.05)); } },          // Thanks for your email：Peter 站在路边读平板
          { at: 1, run: () => { auto2('bal', 'Thanks for your email'); } },
          { at: 8, run: () => { auto2('chopin', 'my new school'); look('chopin', () => usV(-0.05, 0.03, -0.05)); } },          // my new school：校园长出来
          { at: 14, run: () => { auto2('folk', 'very beautiful'); } },
          { at: 18, run: () => { auto2('folk', 'many modern buildings'); look('folk', () => SX.tch.position.clone().add(usV(0, 0.08, 0))); } },          // 三栋楼一栋栋立起来
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => {}, () => {}, () => { RIM.folk.to = 0.3; }],
      },
      p2: {
        anchors: {
          bal: () => usV(UL.fcx, 0.17, UL.tcz - 0.02),
          chopin: (t) => (/morning/.test(t || '') ? SX.sun.position.clone().add(usV(0.1, 0.03, 0.06)) : usV(UL.fcx + 0.06, 0.07, UL.fz + 0.02)),
          folk: (t) => (/flag/.test(t || '') ? usV(UL.pole[0] + 0.09, SX.poleG.userData.top + US.GY + 0.04, UL.pole[1]) : SX.tch.position.clone().add(usV(0.02, UL.tch.h + 0.05, 0))),
        },
        beats: [
          { at: 0, run: () => { usPlace(); mood('day'); look('chopin', () => usV(UL.fx0 + 0.05, 0.02, UL.fz)); } },          // There’s a large sports field：操场从教师楼墙脚滚开
          { at: 2, run: () => { auto2('chopin', 'a large sports field'); } },
          { at: 7, run: () => { auto2('folk', 'next to the teachers’ building'); look('folk', () => usV(UL.fx0, 0.06, UL.fz)); } },          // next to：两者边贴着边
          { at: 10, run: () => { look('bal', () => usV(UL.fcx, 0.04, UL.tcz)); } },          // All the students go there：学生们从各处走来
          { at: 16, run: () => { auto2('bal', 'do exercises together'); usSnd('drill'); } },          // 哨声、口令
          { at: 19, run: () => { mood('usMorn', 0.6); auto2('chopin', 'in the morning'); } },          // in the morning：低低的太阳升起来，光暖一点点
          { at: 24, run: () => { look('folk', () => usV(UL.pole[0], 0.12, UL.pole[1])); } },          // Every Monday：大家转向旗杆
          { at: 27, run: () => { auto2('folk', 'raise the flag'); usSnd('flag'); } },          // raise the flag：国旗升起来，号声
        ],
        tableau: [() => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.35; }, () => { RIM.folk.to = 0.35; }, () => { RIM.folk.to = 0.3; }],
      },
      p3: {
        anchors: {
          bal: (t) => (/friend/.test(t || '') ? usV(UL.room.cx - 0.13, 0.17, USR.rz[2]) : usV(UL.room.cx, 0.2, USR.rz[1])),
          chopin: () => usV(UL.room.cx + 0.05, 0.25, UL.room.cz - UL.room.d / 2 + 0.03),
          folk: () => SX.cbl.position.clone().add(usV(0.05, UL.cbl.h + 0.05, 0)),
        },
        beats: [
          { at: 0, run: () => { usPlace(); mood('day', 0.8); look('folk', () => SX.cbl.position.clone().add(usV(0, 0.06, 0))); } },          // The classroom building：教学楼在操场后面长出来，大家转身看
          { at: 4, run: () => { auto2('folk', 'behind the sports field'); } },
          { at: 8, run: () => { usSnd('bell'); look('bal', () => usV(UL.cbl.x0 + 0.18, 0.04, UL.cbl.z1)); } },          // We spend most of the time…：上课铃，大家走进教学楼；校园沉下，教室铺开
          { at: 14, run: () => { auto2('chopin', 'in our classroom'); look('chopin', () => usV(UL.room.cx, 0.04, UL.room.cz)); } },
          { at: 18, run: () => { auto2('chopin', 'big and clean'); } },
          { at: 23, run: () => { auto2('bal', 'change seats'); look('bal', () => usV(UL.room.cx, 0.04, USR.rz[2])); } },          // change seats：起身往右挪一个
          { at: 30, run: () => { auto2('bal', 'next to my best friend'); look('bal', () => usV(UL.room.cx - 0.13, 0.04, USR.rz[2])); } },          // next to my best friend：Peter 和 Han Lin 挨着坐，互相看一眼笑
        ],
        tableau: [() => {}, () => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.35; }],
      },
      p4: {
        anchors: {
          bal: () => usTop(SX.peter, 0.05),
          chopin: (t) => (/food/.test(t || '') ? usV(-0.06, 0.13, -0.15) : usV(UL.room.cx, 0.25, UL.room.cz - UL.room.d / 2 + 0.03)),
          folk: (t) => (/jiaozi/.test(t || '') ? SX.steamer.position.clone().add(usV(0.0, 0.1, 0)) : usV(0.16, 0.09, 0.13)),          // across from：放在操场和路之间的空处，整句不出屏
        },
        beats: [
          { at: 0, run: () => { usPlace(); mood('day'); look('folk', () => SX.dh.position.clone().add(usV(0, 0.05, 0))); } },          // 教室沉下，校园长回来；The dining hall：食堂在路对面立起来
          { at: 4, run: () => { auto2('folk', 'across from the sports field'); } },
          { at: 9, run: () => { usSnd('bustle'); look('chopin', () => usV(0, 0.05, -0.1)); } },          // It’s my favourite place：进到食堂里面，一阵热闹
          { at: 10, run: () => { auto2('chopin', 'my favourite place'); } },
          { at: 16, run: () => { auto2('chopin', 'many kinds of food'); } },
          { at: 26, run: () => { look('folk', () => usV(0.13, 0.06, -0.16)); } },          // They make delicious jiaozi：师傅端出一笼饺子
          { at: 28, run: () => { auto2('folk', 'delicious jiaozi'); } },
          { at: 29, run: () => { usSnd('steam'); } },          // 揭开盖子的热气声
          { at: 30, run: () => { auto2('bal', 'How about your school?'); look('bal', () => usTop(SX.peter, -0.05)); } },          // How about your school? Peter 转过来问我们
        ],
        tableau: [() => {}, () => {}, () => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.bal.to = 0.35; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = t; SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, usSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      for (const F of SX.all) F.fade = 1;
      if (SX.on && SX.on === CUR) { const T = tNow(); if (CUR === 'p1') usP1(T, dt); else if (CUR === 'p2') usP2(T, dt); else if (CUR === 'p3') usP3(T, dt); else usP4(T, dt); const k = usSS(SX.placeK); for (const F of SX.all) F.root.scale.setScalar(Math.max(0.001, k * F.fade)); }
      usVizTick();
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_VIZ = (name) => { SX.vz = name; };          // 这一课没有专门的关系效果
    const LESSON_ENTS = () => {          // 画面里能点、能亮的东西
      const roots = (L) => L.map((F) => F.root), cls = roots(SX.class);
      return {
        peter: [SX.peter.root], tablet: [SX.tablet], campus: [SX.base, SX.tch, SX.lib, SX.lab, ...SX.trees, ...SX.beds], buildings: [SX.tch, SX.lib, SX.lab], pretty: [...SX.trees, ...SX.beds],
        stage: [SX.fieldG], tch: [SX.tch], nextto: [SX.fieldG, SX.tch], students: SX.kids.filter((F) => F !== SX.peter || SX.peterIn).map((F) => F.root),          // stage = 操场（引擎不给 stage 出名字标签：操场平铺着，标签会压在操场上的人身上）
        flag: [SX.flag], monday: [SX.poleG, ...roots(SX.kids)], morning: [SX.sun, ...roots(SX.kids)], sun: [SX.sun],
        cbl: [SX.cbl], behind: [SX.cbl, SX.fieldG], kids3: cls, room: [SX.cFloor, ...SX.cParts.filter((o) => !SX.desks.includes(o) && !SX.chairs.includes(o))], seats: [...SX.desks, ...SX.chairs], everyweek: cls,
        han: [SX.han.root], nextto3: [SX.peter.root, SX.han.root], thisweek: [SX.peter.root, SX.han.root],
        dh: [SX.dh], across: [SX.dh, SX.fieldG, SX.road], road: [SX.road], hallIn: [SX.hFloor, ...SX.hParts.filter((o) => !SX.tables.includes(o) && !SX.stools.includes(o))], trays: SX.trays, cook: [SX.cook.root],
        jiaozi: [SX.steamer, SX.jzP], make: [SX.cook.root, SX.steamer], diners: roots(SX.diners.map((d) => d[0])), love: [SX.peter.root, ...SX.trays],
      };
    };
