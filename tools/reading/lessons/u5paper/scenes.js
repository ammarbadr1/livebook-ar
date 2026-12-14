    // ── 造纸术（九上 Unit 5 Section B）：一张纸从书里长出来，又走遍世界。
    //   1 今天的读书角：书架、报架、杂志架和一个读书的孩子；“没有它们的世界”——三样东西一样样没了；papermaking 一卷纸在它们脚下铺开，它们又从纸上长回来；
    //     information 一页页纸从大纸上飞出去，飞进后面立起来的城市（our modern world），城里的窗一扇扇亮起来。
    //   2 古代的屋子：六张矮案上一字排开甲骨、青铜鼎、石碑、木牍、竹简、帛书（were used to write on 字一起写上去）；西汉的麻纸和一丛麻（纤维从麻里飘到纸上）；
    //     difficult to use and store 一个书吏抱着一大捆竹简走得东倒西歪，身后的竹简堆成小山；very expensive 帛书旁边一串串铜钱垒起来。
    //   3 宫里的作坊：后面一座汉代宫殿，左边皇帝坐在屏风前；蔡伦先向皇帝行礼，再走到工作台后面；三张试做的纸一张张摆上来又一张张揉烂（none were ideal）；
    //     树皮从树上剥下来（outer part of trees），旁边挂出一件树皮衣（make clothes）；树皮、麻、旧布三筐摆上台，空中亮起一张还没做出来的纸（a special material）。
    //   4 实验：被动语态每一个动词都是看得见的一下——三筐料飞进锅（mixed）、火旺起来水翻滚（boiled）；料块跳到石砧上，木杵砸三下（beaten）、刀切开（cut up）、落进水缸（mixed with water again）；
    //     瓢舀起浆水浇在竹帘上（poured over a bamboo screen），水漏下去只剩一层纤维（leaving just the fibre）；纤维贴上晾板、由灰变白（dried），重石压下（pressed）——一叠纸（form paper）；
    //     软、轻（纸从手上飘起来）、好写（字写上去）、便宜（一枚铜钱）；105 CE 蔡伦双手把纸献给皇帝，皇帝高兴、伸手称赞。
    //   5 地上铺开一条旧地图（东边中国、西边欧洲）：中国的楼阁旁书卷一下子堆高；纸先飞到邻国，再沿着红线经过阿拉伯到欧洲；印版压到纸上，书一本本叠成几摞；
    //     a new birth of knowledge 书堆亮起来；the world we have today 第 1 段的城市又立起来，那个读书的孩子站在书前。
    const LESSON_PHRASE = 0.57;
    const SX = { pops: new Set(), walks: [], all: [] };
    const T = {}, V = {}, VT = {}, VR = {};          // T：动作计时（秒，负数 = 还在等）；V/VT：慢慢变过去的量（当前/目标），VR：变的快慢
    const go = (k, d = 0) => { T[k] = -d; };
    const tk = (k) => (T[k] == null ? -1 : T[k]);
    const set = (k, v, r = 2) => { VT[k] = v; VR[k] = r; if (V[k] == null) V[k] = 0; };
    const vv = (k) => V[k] || 0;
    const popIn = (F, d = 0) => { F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; SX.pops.add(F); };          // 人长出来：从脚下弹起来
    const popOut = (F, d = 0) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / 0.4, out: true }; F.sxWalk = null; SX.pops.add(F); };          // 人退场：缩回去
    const walkTo = (F, to, dur = 1.6, d = 0, face = null, then = null) => { F.root.visible = true; F.sxWalk = { t: -d / dur, dur, from: F.root.position.clone(), to: to.clone(), face, then }; if (!SX.walks.includes(F)) SX.walks.push(F); };
    const faceTo = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.sxYaw = null; };
    const turnTo = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };          // 慢慢转过去
    const yawTo = (F, a) => { F.sxYaw = a; };
    const place = (F, x, z, yaw = 0) => { F.root.position.set(x, F.baseY || 0, z); F.root.rotation.y = yaw; F.sxYaw = null; };
    const enter = (F, x, z, yaw, d = 0) => { if (F.root.visible && !(F.sxPop && F.sxPop.out)) { walkTo(F, new V3(x, F.baseY || 0, z), 1.1, d); F.sxWalk.yaw = yaw; } else { place(F, x, z, yaw); popIn(F, d); } };          // 已经在台上就走过去，不在就长出来
    // ── 材质和小工具
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
    const cyl = (rt, rb, h, s = 12, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
    const fgM = (c, r = 0.8, e = {}) => { const m = envM(c, r, e); m.userData.inkFg = true; return m; };          // 前景的道具：保留本色
    const roleM = (role, c, r = 0.8, e = {}) => { const m = M(c, r, e); m.userData.inkFg = true; ACT[role].mats.push(m); return m; };          // 说到就亮的东西（金 = 纸，蓝 = 人和国家，红 = 材料）
    const keep = (m) => { m.userData.inkKeepTextures = true; return m; };
    const IDQ5 = new THREE.Quaternion(), QA = new THREE.Quaternion(), QB = new THREE.Quaternion();
    const nof = (o) => { o.traverse((c) => { c.raycast = () => {}; c.userData.noFrame = true; }); return o; };
    const HANZI = '天地玄黄宇宙洪荒日月盈昃辰宿列张寒来暑往秋收冬藏云腾致雨露结为霜金生丽水玉出昆冈剑号巨阙珠称夜光果珍李柰菜重芥姜海咸河淡鳞潜羽翔龙师火帝鸟官人皇始制文字乃服衣裳';
    const hanTex = (w, h, cols, rows, o = {}) => canvasTex(w, h, (x, W, H) => {          // 竖排的字，从右往左
      x.clearRect(0, 0, W, H); if (o.bg) { x.fillStyle = o.bg; x.fillRect(0, 0, W, H); } if (o.before) o.before(x, W, H);
      const cw = W / cols, ch = H / rows, fs = Math.min(cw, ch) * (o.k || 0.8); x.fillStyle = o.ink || 'rgba(36,24,18,0.95)'; x.font = `${o.weight || 600} ${fs}px "Songti SC","STSong","SimSun","Noto Serif CJK SC",serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      let k = o.seed || 0; for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { k++; if (o.gap && (k * 7) % o.gap === 0) continue; x.fillText(HANZI[(k * 5 + c * 3) % HANZI.length], W - (c + 0.5) * cw, (r + 0.5) * ch); }
      if (o.after) o.after(x, W, H);
    });
    const kidPageTex = (s) => canvasTex(512, 692, (x, W, H) => {          // 孩子手里那本书摊开的一页（s：-1 左页，1 右页）：印好的一行行字，左页上面有标题和一幅小插图；靠书脊那边稍暗
      x.fillStyle = '#f7f1e3'; x.fillRect(0, 0, W, H);
      const sp = s < 0 ? W : 0, g = x.createLinearGradient(sp, 0, s < 0 ? W - 70 : 70, 0); g.addColorStop(0, 'rgba(110,86,52,0.30)'); g.addColorStop(1, 'rgba(110,86,52,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const L = 58, R = W - 58; let y = 72;
      if (s < 0) {
        x.fillStyle = '#3a2f26'; x.fillRect(L, y, 210, 20); y += 52;
        x.fillStyle = '#dfe8ee'; x.fillRect(L, y, R - L, 190);
        x.fillStyle = '#9db7a2'; x.beginPath(); x.moveTo(L, y + 190); x.lineTo(L + 120, y + 90); x.lineTo(L + 250, y + 190); x.fill();
        x.fillStyle = '#6f9278'; x.beginPath(); x.moveTo(L + 150, y + 190); x.lineTo(L + 290, y + 70); x.lineTo(R, y + 160); x.lineTo(R, y + 190); x.fill();
        x.fillStyle = '#e8b04a'; x.beginPath(); x.arc(R - 70, y + 50, 22, 0, Math.PI * 2); x.fill();
        y += 226;
      }
      x.fillStyle = 'rgba(52,42,34,0.62)';
      for (let i = 0; y < H - 64; i++, y += 31) { const end = i % 7 === 6 ? 0.5 : 0.9 + 0.1 * Math.abs(Math.sin(i * 2.3 + s)); x.fillRect(L, y, (R - L) * Math.min(1, end), 10); }
    });
    const decalM = (tex) => { const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, opacity: 0, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, side: THREE.DoubleSide }); m.userData.base = new THREE.Color(1, 1, 1); m.userData.inkKeepTextures = true; return m; };
    const decal = (parent, geo, tex, list) => { const m = new THREE.Mesh(geo, decalM(tex)); m.userData.noOutline = true; m.userData.noFrame = true; m.raycast = () => {}; m.renderOrder = 3; parent.add(m); if (list) list.push(m.material); return m; };
    // 薄纸侧对镜头时，整张纸的世界包围盒会穿过手指。局部命中面随纸转动，仅供点选。
    const sheetHits = (parent, width, height, cols, rows) => {
      const group = new THREE.Group();
      parent.add(group);
      const geometry = box(width / cols, height / rows, 0.0005);
      const material = new THREE.MeshBasicMaterial();
      for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) {
        const patch = new THREE.Mesh(geometry, material);
        patch.position.set(((x + 0.5) / cols - 0.5) * width, ((y + 0.5) / rows - 0.5) * height, 0);
        patch.layers.disableAll();
        patch.userData.noFrame = true;
        patch.userData.noOutline = true;
        group.add(patch);
      }
      return group;
    };
    const soft = canvasTex(64, 64, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const glowSp = (col, op = 0.8) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.userData.noFrame = true; s.raycast = () => {}; s.renderOrder = 22; s.userData.op = op; return s; };
    const floorSlab = (g, mat) => mesh(box(0.98, 0.012, 0.74), mat, g, 0, -0.006, 0);
    const brickTex = (c0, c1, n = 8) => canvasTex(512, 512, (x, w, h) => { x.fillStyle = c1; x.fillRect(0, 0, w, h); const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = ((i * 13 + j * 7) % 5) * 4; x.fillStyle = c0; x.globalAlpha = 0.86 + ((i * 3 + j * 5) % 4) * 0.035; x.fillRect(i * s + 3, j * s + 3, s - 6, s - 6); x.globalAlpha = 0.08; x.fillStyle = v > 8 ? '#fff' : '#000'; x.fillRect(i * s + 3, j * s + 3, s - 6, (s - 6) / 2); } x.globalAlpha = 1; });
    // ── 人：汉代的长袍（交领、宽袖、腰带、袍子到地）
    const stripTails = (P) => { P.hips.children.filter((c) => c.isMesh && c.geometry.type === 'BoxGeometry').forEach((c) => P.hips.remove(c)); P.spine.children.filter((c) => c.isMesh && (c.geometry.type === 'BoxGeometry' || c.geometry.type === 'ConeGeometry')).forEach((c) => P.spine.remove(c)); };          // 去掉燕尾服的后摆、白前胸、领巾
    const hanFig = (H, o = {}) => {
      const P = figure('nobleMan', H, { coat: o.robe, hair: o.hair ?? 0x1e1814 }); stripTails(P);
      const robe = P.spine.children[0].material; robe.side = THREE.DoubleSide;
      const mk = (c, r = 0.8) => { const m = M(c, r); m.userData.inkFg = true; P.mats.push(m); return m; };
      const trim = mk(o.trim ?? 0xefe9dd, 0.85), belt = mk(o.belt ?? 0xa8282e, 0.7), dark = mk(0x16141a, 0.55);
      for (const [x, y, len, rz, z] of [[-0.016, 0.255, 0.11, 0.5, 0.05], [0.02, 0.262, 0.095, -0.5, 0.0495]]) { const b = mesh(box(0.016 * H, len * H, 0.01 * H), trim, P.spine, x * H, y * H, z * H); b.rotation.set(-0.14, 0, rz); }          // 交领：右襟压左襟
      const bt = mesh(new THREE.TorusGeometry(0.06 * H, 0.011 * H, 8, 28), belt, P.spine, 0, 0.115 * H, 0); bt.rotation.x = Math.PI / 2; bt.scale.set(1, 0.72, 1.3);
      if (o.seated) { P.thigh.forEach((th) => P.hips.remove(th)); const lap = o.lapM || robe; const g = lathe([[0.0, 0.13], [0.07, 0.12], [0.14, 0.04], [0.19, -0.08], [0.2, -0.16], [0.19, -0.2], [0, -0.2]].map(([r, y]) => [r * H, y * H]), 28); g.scale(1, 1, 1); const m = mesh(g, lap, P.hips, 0, 0, 0.03 * H); m.scale.set(0.85, 1, 1.1); P.baseY = 0; }          // 坐着：袍子铺在身下（跪坐），不露腿
      else { const sk = joint(P.hips, 0, 0.12 * H, 0); const m = mesh(skirtGeo(H, 0, 0.064, o.hem ?? 0.15, 0.62, 0.03), o.lapM || robe, sk); m.scale.z = 0.82; P.skirt = sk; }          // 袍子到地
      for (const k of [0, 1]) { const s = mesh(cyl(0.026 * H, 0.05 * H, 0.12 * H, 14), robe, P.el[k], 0, -0.07 * H, 0); s.scale.z = 0.85; }          // 宽袖子
      if (o.cap === 'official') { mesh(new THREE.SphereGeometry(0.026 * H, 10, 8), P.mats.find((m) => m.userData.base.getHex() === new THREE.Color(o.hair ?? 0x1e1814).getHex()) || dark, P.head, 0, 0.062 * H, -0.006 * H); const c = mesh(box(0.07 * H, 0.06 * H, 0.012 * H), dark, P.head, 0, 0.082 * H, 0.004 * H); c.rotation.x = -0.42; const band = mesh(cyl(0.056 * H, 0.058 * H, 0.016 * H, 20, true), dark, P.head, 0, 0.042 * H, -0.004 * H); band.rotation.x = -0.25; }          // 进贤冠：一道黑冠梁斜着立在头顶
      else if (o.cap === 'crown') { const c = mesh(cyl(0.04 * H, 0.044 * H, 0.05 * H, 16), dark, P.head, 0, 0.07 * H, 0); c.rotation.x = -0.1; const bd = mesh(box(0.15 * H, 0.009 * H, 0.1 * H), dark, P.head, 0, 0.1 * H, 0.004 * H); bd.rotation.x = -0.08; const red = mk(0xb3262c, 0.6), bead = new THREE.SphereGeometry(0.0055 * H, 6, 5); for (const z of [-1, 1]) for (let i = 0; i < 7; i++) { const x = (-0.06 + i * 0.02) * H; mesh(cyl(0.0012 * H, 0.0012 * H, 0.045 * H, 4), dark, P.head, x, 0.075 * H, z * 0.05 * H + 0.004 * H); for (let j = 0; j < 3; j++) mesh(bead, j % 2 ? trim : red, P.head, x, (0.09 - j * 0.016) * H, z * 0.052 * H + 0.004 * H); } }          // 冕：头顶一块平板，前后垂下一串串珠子
      else if (o.cap === 'scarf') { const c = mesh(new THREE.SphereGeometry(0.063 * H, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.36), dark, P.head, 0, 0.012 * H, -0.012 * H); c.scale.set(0.97, 1.08, 1.0); c.rotation.x = -0.95; mesh(new THREE.SphereGeometry(0.024 * H, 10, 8), dark, P.head, 0, 0.06 * H, -0.03 * H); }          // 头巾
      P.root.visible = false; TH.add(P.root); return P;
    };
    const modernKid = () => { const P = figure('nobleMan', 0.25, { coat: 0x3f6390, hair: 0x2a1e16 }); stripTails(P); const sh = M(0xefe9dd, 0.9); sh.userData.inkFg = true; P.mats.push(sh); const f = mesh(box(0.06 * 0.25, 0.08 * 0.25, 0.004 * 0.25), sh, P.spine, 0, 0.27 * 0.25, 0.049 * 0.25); f.rotation.x = -0.12; P.root.visible = false; TH.add(P.root); return P; };          // 今天的孩子：蓝外套、白 T 恤
    const armTo = (P, k, tgt, pole, r) => { const sj = P.sh[k], ej = P.el[k]; QA.copy(sj.quaternion); const e0 = ej.rotation.x; if (tgt) reach(P, k, tgt, pole); else { sj.quaternion.identity(); ej.rotation.set(0, 0, 0); } QB.copy(sj.quaternion); const e1 = ej.rotation.x; sj.quaternion.copy(QA).slerp(QB, r); ej.rotation.set(e0 + (e1 - e0) * r, 0, 0); };          // 胳膊慢慢换到下一个姿势
    const ARMS = {          // 几种姿势：两只手各到身子坐标里的哪一点（H 的倍数）
      idle: (s) => [new V3(s * 0.115, 0.0, 0.035), new V3(0, 0, -1)],
      bow: (s) => [new V3(s * 0.012, 0.25, 0.14), new V3(s, -0.6, 0)],
      think: (s) => (s < 0 ? [new V3(-0.012, 0.35, 0.085), new V3(-1, -1, 0)] : [new V3(0.0, 0.2, 0.1), new V3(1, -1, 0)]),
      hold: (s) => [new V3(s * 0.05, 0.27, 0.15), new V3(s, -1, 0)],
      sheet: (s) => [new V3(s * 0.045, 0.2, 0.15), new V3(s, -1, 0)],
      present: (s) => [new V3(s * 0.035, 0.29, 0.21), new V3(s, -1, 0)],
      gest: (s) => (s < 0 ? [new V3(-0.15, 0.3, 0.16), new V3(-1, -0.5, 0)] : [new V3(0.115, 0.0, 0.035), new V3(0, 0, -1)]),
      carry: (s) => [new V3(s * 0.07, 0.15, 0.11), new V3(s, -1, 0)],
      up: (s) => [new V3(s * 0.12, 0.42, 0.08), new V3(s, 0, -1)],
      wide: (s) => [new V3(s * 0.17, 0.12, 0.07), new V3(s, 0, -1)],
      lap: (s) => [new V3(s * 0.06, 0.03, 0.13), new V3(s, 0, -1)],
      praise: (s) => (s < 0 ? [new V3(-0.06, 0.33, 0.24), new V3(-1, -0.4, 0)] : [new V3(0.06, 0.03, 0.13), new V3(1, 0, -1)]),
    };
    const poseArms = (P, dt) => { const k0 = P.arms || 'idle', f = ARMS[k0] || ARMS.idle, r = Math.min(1, dt * 6); for (const k of [0, 1]) { const [a, b] = f(k ? 1 : -1); armTo(P, k, a.clone().multiplyScalar(P.H), b, r); } };
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);          // 关掉拆开的句子、点开的临时镜头之后：回到读的时候的那个取景
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 第一次开始读时取一次景；之后五段都是同一个取景，不再动镜头
    const ensurePaper = () => {};
    const farM = (m) => { m.userData.far = true; return m; };          // 远处的墙：颜色淡一点
    // ════ 第 1 段：今天的读书角
    const buildP1 = () => {
      SX.room1 = piece((() => { const g = new THREE.Group(); floorSlab(g, envM(0xeadcc4, 0.75, { map: loadTex('parquet', 3.2, 2.4) })); const rug = canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#8b9aa6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#e9e2d2'; x.lineWidth = 5; x.strokeRect(10, 10, w - 20, h - 20); }); mesh(box(0.3, 0.003, 0.18), envM(0xffffff, 0.95, { map: rug }), g, 0.12, 0.0015, 0.2); return g; })(), 0, 0, false);
      const wood = envM(0x8a6040, 0.7), metal = envM(0x3c3f46, 0.45);
      // 书架：三层，30 本可单独命中的书
      SX.shelf = piece((() => { const g = new THREE.Group(), W = 0.27, H = 0.31, D = 0.075; for (const sx of [-1, 1]) mesh(box(0.012, H, D), wood, g, sx * (W / 2 - 0.006), H / 2, 0); mesh(box(W, 0.012, D), wood, g, 0, H - 0.006, 0); mesh(box(W, H, 0.006), wood, g, 0, H / 2, -D / 2 + 0.003); for (const y of [0.006, 0.105, 0.205]) mesh(box(W - 0.02, 0.01, D - 0.004), wood, g, 0, y, 0.002);
        SX.books = { items: [], list: [] };
        const pal = [0xa8322f, 0x2f4f6f, 0xd9c79a, 0x3e5e46, 0x7a4a3a, 0xf0e6cf, 0x4a4a62, 0xb7862e]; let i = 0; for (const yb of [0.011, 0.11, 0.21]) { let x = -0.118; for (let j = 0; j < 10; j++, i++) { const w = 0.016 + ((i * 7) % 4) * 0.003, h = 0.062 + ((i * 5) % 4) * 0.007; SX.books.list.push({ p: new V3(x + w / 2, yb + h / 2, 0.004), s: new V3(w, h, 0.054), d: (j + (i / 10 | 0) * 3) * 0.05 }); const book = mesh(box(w, h, 0.054), roleM('folk', pal[(i * 3) % pal.length], 0.75), g); book.userData.noFrame = true; SX.books.items.push(book); x += w + 0.0015; } } pickBox('folk', g, W, H, D, 0, H / 2, 0); return g; })(), -0.27, -0.15, false);
      // 报架：斜着的两层，六份报纸
      const newsTex = canvasTex(256, 320, (x, w, h) => { x.fillStyle = '#f2efe6'; x.fillRect(0, 0, w, h); x.fillStyle = '#1e1e22'; x.font = 'bold 44px Georgia, serif'; x.textAlign = 'center'; x.fillText('THE DAILY', w / 2, 52); x.fillRect(16, 64, w - 32, 4); x.fillStyle = '#9aa0a6'; x.fillRect(16, 80, 120, 90); x.fillStyle = '#56585e'; for (let c = 0; c < 2; c++) for (let l = 0; l < 22; l++) { const xx = c ? 146 : 16, yy = c || l > 9 ? 84 + l * 10 : 180 + l * 10; if (yy > h - 14) continue; x.fillRect(xx + (c ? 0 : 0), yy, c ? 94 : 120, 4); } x.fillStyle = '#a8322f'; x.fillRect(16, 72, 50, 3); });
      SX.news = piece((() => { const g = new THREE.Group(); for (const sx of [-1, 1]) { mesh(box(0.008, 0.2, 0.008), metal, g, sx * 0.125, 0.1, -0.03); mesh(box(0.008, 0.11, 0.008), metal, g, sx * 0.125, 0.055, 0.03); } const pm = keep(roleM('folk', 0xffffff, 0.9, { map: newsTex })); SX.newsP = []; for (const [y, z] of [[0.065, 0.035], [0.15, -0.012]]) { const lip = mesh(box(0.26, 0.008, 0.012), metal, g, 0, y - 0.035, z + 0.03); for (const x of [-0.085, 0, 0.085]) { const p = joint(g, x, y, z); const m = mesh(box(0.074, 0.093, 0.004), pm, p, 0, 0, 0); p.rotation.x = -0.32; SX.newsP.push(p); } lip.rotation.x = 0; } pickBox('folk', g, 0.27, 0.2, 0.08, 0, 0.1, 0); return g; })(), 0.04, -0.19, false);
      // 杂志架：两层，六本彩色封面
      const covers = [['#b8322f', '#f3d36b'], ['#2f5f8a', '#f2efe6'], ['#2f6a4a', '#f2c94c'], ['#e0a23a', '#1e1e22'], ['#6a3f7a', '#f2efe6'], ['#c9563a', '#2f4f6f']].map(([a, b], i) => keep(roleM('folk', 0xffffff, 0.6, { map: canvasTex(128, 168, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; x.font = 'bold 30px Georgia, serif'; x.textAlign = 'center'; x.fillText(['LIFE', 'TIME', 'NATURE', 'SPORT', 'ART', 'TRAVEL'][i], w / 2, 34); x.globalAlpha = 0.85; x.beginPath(); x.arc(w / 2, 100, 30 + (i % 3) * 4, 0, 7); x.fill(); x.globalAlpha = 1; x.fillRect(14, 146, w - 28, 6); }) })));
      SX.mags = piece((() => { const g = new THREE.Group(); mesh(box(0.2, 0.24, 0.01), wood, g, 0, 0.12, -0.03); SX.magP = []; [[0.06, 0.012], [0.155, -0.004]].forEach(([y, z], r) => { mesh(box(0.2, 0.01, 0.04), wood, g, 0, y - 0.045, z + 0.01); for (let c = 0; c < 3; c++) { const p = joint(g, -0.062 + c * 0.062, y, z); const m = mesh(box(0.056, 0.074, 0.004), covers[r * 3 + c], p, 0, 0, 0); p.rotation.x = -0.2; SX.magP.push(p); } }); pickBox('folk', g, 0.2, 0.24, 0.06, 0, 0.12, 0); return g; })(), 0.32, -0.08, false); SX.mags.g.rotation.y = -0.45;
      // 孩子（you）和他手里的书
      SX.kid = modernKid(); ACT.bal.mats.push(...SX.kid.mats); pickBox('bal', SX.kid.root, 0.1, 0.26, 0.1, 0, 0.13, 0); SX.all.push(SX.kid);
      SX.kidBook = joint(SX.kid.spine, 0, 0.255 * 0.25, 0.16 * 0.25); { const cv = roleM('folk', 0xa8322f, 0.7); for (const s of [-1, 1]) { const p = joint(SX.kidBook, 0, 0, 0); p.rotation.z = s * 0.28; mesh(box(0.034, 0.002, 0.046), keep(roleM('folk', 0xffffff, 0.8, { map: kidPageTex(s) })), p, s * 0.017, 0.002, 0); mesh(box(0.035, 0.002, 0.047), cv, p, s * 0.017, 0, 0); } SX.kidBook.rotation.x = 0.75; }
      // 一卷纸（papermaking）：从左往右在三样东西脚下铺开
      SX.bigG = joint(TH, -0.42, 0.0035, -0.15); SX.bigG.visible = false;
      { const geo = new THREE.PlaneGeometry(0.84, 0.3, 1, 1); geo.rotateX(-Math.PI / 2); geo.translate(0.42, 0, 0); const pm = roleM('chopin', 0xf7f0de, 0.92, { side: THREE.DoubleSide }); SX.bigSheet = new THREE.Mesh(geo, pm); SX.bigSheet.receiveShadow = true; SX.bigSheet.raycast = () => {}; SX.bigSheet.userData.noFrame = true; SX.bigG.add(SX.bigSheet); SX.roll = mesh(cyl(0.02, 0.02, 0.305, 20), roleM('chopin', 0xefe5cc, 0.9), SX.bigG, 0, 0.02, 0); SX.roll.rotation.x = Math.PI / 2; pickBox('chopin', SX.bigG, 0.84, 0.02, 0.3, 0.42, 0.01, 0); }
      // 一页页纸（information）飞出去
      { const tex = canvasTex(64, 80, (x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a6460'; for (let l = 0; l < 7; l++) x.fillRect(8, 10 + l * 9, l === 0 ? 30 : 48, 3); }), N = 34, im = new THREE.InstancedMesh(box(0.032, 0.0012, 0.04), roleM('folk', 0xffffff, 0.9, { map: tex }), N); im.raycast = () => {}; im.userData.noFrame = true; im.frustumCulled = false; im.visible = false; TH.add(im); SX.info = { im, N, a: [], b: [] };
        for (let i = 0; i < N; i++) { SX.info.a.push(new V3(-0.38 + ((i * 37) % 76) / 100, 0.01, -0.28 + ((i * 53) % 26) / 100)); SX.info.b.push(new V3(-0.42 + ((i * 29) % 84) / 100, 0.12 + ((i * 41) % 28) / 100, -0.31)); } }
      // 后面立起来的城市（our modern world）：楼和一格格的窗（窗一个 InstancedMesh，会亮）
      SX.sky = piece((() => { const g = new THREE.Group(), bm = roleM('bal', 0xd6dbe2, 0.8), B = [[-0.4, 0.11, 0.2], [-0.27, 0.12, 0.34], [-0.13, 0.1, 0.24], [0.0, 0.13, 0.4], [0.14, 0.1, 0.27], [0.27, 0.12, 0.33], [0.4, 0.11, 0.21]]; const wins = []; B.forEach(([x, w, h]) => { mesh(box(w, h, 0.07), bm, g, x, h / 2, 0); mesh(box(w + 0.008, 0.01, 0.078), bm, g, x, h, 0); for (let r = 0; r < Math.floor((h - 0.03) / 0.034); r++) for (let c = 0; c < Math.floor(w / 0.028); c++) wins.push([x - w / 2 + 0.014 + c * (w / Math.floor(w / 0.028)) + (w / Math.floor(w / 0.028) - 0.028) / 2, 0.03 + r * 0.034, 0.036]); }); mesh(cyl(0.002, 0.002, 0.07, 5), bm, g, 0, 0.435, 0);
        const wm = new THREE.MeshStandardMaterial({ color: 0x5f6b7a, roughness: 0.4, emissive: 0xffd28a, emissiveIntensity: 0 }); wm.userData.base = wm.color.clone(); const im = new THREE.InstancedMesh(box(0.016, 0.02, 0.002), wm, wins.length); const m4 = new THREE.Matrix4(); wins.forEach((p, i) => { m4.makeTranslation(p[0], p[1], p[2]); im.setMatrixAt(i, m4); }); im.raycast = () => {}; im.userData.noFrame = true; im.userData.noOutline = true; g.add(im); SX.winM = wm; pickBox('bal', g, 0.92, 0.4, 0.08, 0, 0.2, 0); return g; })(), 0, -0.335, false);
    };
    // ════ 第 2 段：古代的六种书写材料
    const buildP2 = () => {
      const ink = 'rgba(40,26,18,0.95)';
      SX.room2 = piece((() => { const g = new THREE.Group(), plaster = farM(envM(0xebe4d4, 0.85, { map: loadTex('wall', 2, 1) })), post = envM(0x5a2e24, 0.6); floorSlab(g, envM(0xffffff, 0.9, { map: brickTex('#b9b4a8', '#8f8a80', 6) }));
        mesh(box(0.98, 0.24, 0.02), plaster, g, 0, 0.12, -0.36); for (const x of [-0.48, -0.16, 0.16, 0.48]) mesh(box(0.026, 0.24, 0.03), post, g, x, 0.12, -0.345); mesh(box(0.98, 0.026, 0.036), post, g, 0, 0.24, -0.345); mesh(box(0.98, 0.02, 0.03), post, g, 0, 0.01, -0.345);
        const lat = canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#efe6cf'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5a2e24'; x.lineWidth = 7; x.strokeRect(4, 4, w - 8, h - 8); x.lineWidth = 4; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo((i * w) / 8, 0); x.lineTo((i * w) / 8, h); x.stroke(); } for (let j = 1; j < 5; j++) { x.beginPath(); x.moveTo(0, (j * h) / 5); x.lineTo(w, (j * h) / 5); x.stroke(); } });
        mesh(box(0.22, 0.11, 0.008), envM(0xffffff, 0.8, { map: lat }), g, 0, 0.14, -0.346); return g; })(), 0, 0, false);
      const stand = () => { const g = new THREE.Group(), wd = envM(0x4a2e22, 0.6); mesh(box(0.13, 0.012, 0.09), wd, g, 0, 0.034, 0); for (const [x, z] of [[-0.055, -0.035], [0.055, -0.035], [-0.055, 0.035], [0.055, 0.035]]) mesh(box(0.012, 0.028, 0.012), wd, g, x, 0.014, z); return g; };
      SX.dec2 = []; const D = SX.dec2;
      const objs = {
        bone: () => { const g = new THREE.Group(), s = new THREE.Shape(); [[-0.012, 0], [0.012, 0], [0.018, 0.018], [0.048, 0.062], [0.057, 0.098], [0.043, 0.113], [0.0, 0.118], [-0.035, 0.113], [-0.053, 0.09], [-0.031, 0.04], [-0.018, 0.018]].forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath();
          const b = joint(g, 0, 0.006, 0); b.rotation.x = -0.32; mesh(new THREE.ExtrudeGeometry(s, { depth: 0.007, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2 }), roleM('folk', 0xeadcb8, 0.65), b, 0, 0, -0.0035);
          const dm = decal(b, new THREE.PlaneGeometry(0.066, 0.07), hanTex(132, 140, 4, 4, { ink, k: 0.7, gap: 3, after: (x) => { x.strokeStyle = 'rgba(60,40,26,.8)'; x.lineWidth = 2.5; for (const [a, c] of [[20, 30], [70, 96], [104, 50]]) { x.beginPath(); x.moveTo(a, c); x.lineTo(a + 14, c + 2); x.moveTo(a + 7, c); x.lineTo(a + 6, c - 14); x.stroke(); } } }), D); dm.position.set(0, 0.07, 0.0071);          // 甲骨上刻的字和占卜烧出来的“卜”形裂纹
          const pr = mesh(cyl(0.004, 0.004, 0.05, 6), envM(0x4a2e22, 0.6), g, 0, 0.022, -0.026); pr.rotation.x = 0.9; mesh(box(0.06, 0.008, 0.02), envM(0x4a2e22, 0.6), g, 0, 0.004, 0.0); return g; },          // 斜靠着一根小支架
        bronze: () => { const g = new THREE.Group(), bm = roleM('folk', 0x7f7a4c, 0.42, { metalness: 0.35 });
          mesh(lathe([[0.001, 0.05], [0.03, 0.051], [0.046, 0.06], [0.052, 0.08], [0.052, 0.104], [0.057, 0.108], [0.057, 0.113], [0.047, 0.113], [0.045, 0.106], [0.001, 0.106]], 28), bm, g);
          for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + Math.PI / 3; const l = mesh(cyl(0.0055, 0.008, 0.056, 8), bm, g, Math.sin(a) * 0.032, 0.028, Math.cos(a) * 0.032); l.rotation.set(Math.cos(a) * 0.12, 0, -Math.sin(a) * 0.12); }          // 三条柱子腿
          for (const sx of [-1, 1]) { const e = joint(g, sx * 0.04, 0.113, 0); for (const dx of [-0.011, 0.011]) mesh(box(0.0045, 0.028, 0.0045), bm, e, dx, 0.014, 0); mesh(box(0.027, 0.0045, 0.0045), bm, e, 0, 0.028, 0); }          // 两只立耳
          const dm = decal(g, new THREE.CylinderGeometry(0.053, 0.053, 0.03, 16, 1, true, -0.65, 1.3), hanTex(200, 70, 6, 2, { ink: 'rgba(30,26,14,0.95)', k: 0.7 }), D); dm.position.y = 0.088; return g; },          // 青铜鼎：三条腿、两只耳，腹上铸着铭文
        stone: () => { const g = new THREE.Group(), sm = roleM('folk', 0xa8a39a, 0.92), s = new THREE.Shape(); s.moveTo(-0.036, 0); s.lineTo(0.036, 0); s.lineTo(0.036, 0.11); s.absarc(0, 0.11, 0.036, 0, Math.PI, false); s.closePath();
          mesh(box(0.09, 0.02, 0.042), sm, g, 0, 0.01, 0); const geo = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 1, curveSegments: 16 }); geo.translate(0, 0, -0.011); mesh(geo, sm, g, 0, 0.02, 0);
          const dm = decal(g, new THREE.PlaneGeometry(0.056, 0.1), hanTex(112, 200, 4, 7, { ink: 'rgba(40,36,32,0.9)', k: 0.74 }), D); dm.position.set(0, 0.085, 0.0135); return g; },          // 石碑：圆头、底座，刻满了字
        wood: () => { const g = new THREE.Group(), wm = roleM('folk', 0xc49a60, 0.75); mesh(box(0.13, 0.016, 0.032), envM(0x4a2e22, 0.6), g, 0, 0.008, 0);
          [-0.043, 0, 0.043].forEach((x, i) => { const b = joint(g, x, 0.012, 0); b.rotation.set(-0.1, (i - 1) * -0.18, (i - 1) * -0.06); mesh(box(0.038, 0.11, 0.005), wm, b, 0, 0.055, 0); const dm = decal(b, new THREE.PlaneGeometry(0.028, 0.094), hanTex(56, 188, 2, 8, { ink, k: 0.78, seed: i * 9 }), D); dm.position.set(0, 0.056, 0.0028); }); return g; },          // 三块木牍
        bamboo: () => { const g = new THREE.Group(), N = 22, tex = canvasTex(352, 176, (x, w, h) => { for (let i = 0; i < N; i++) { x.fillStyle = i % 3 ? '#cdb877' : '#c2ad6a'; x.fillRect((i * w) / N, 0, w / N - 2, h); x.fillStyle = 'rgba(80,60,30,.5)'; x.fillRect(((i + 1) * w) / N - 2, 0, 2, h); } x.fillStyle = '#6a4a2a'; x.fillRect(0, h * 0.2, w, 4); x.fillRect(0, h * 0.78, w, 4); });
          const geo = new THREE.PlaneGeometry(0.13, 0.115, 26, 1), pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), th = x / 0.1; pa.setX(i, Math.sin(th) * 0.1); pa.setZ(i, (1 - Math.cos(th)) * -0.1 + Math.sin(x * 160) * 0.0012); } geo.computeVertexNormals(); geo.translate(0, 0.0575, 0);
          const sm = roleM('folk', 0xffffff, 0.8, { map: tex, side: THREE.DoubleSide }); keep(sm); mesh(geo, sm, g, 0.01, 0.002, 0.02); const rl = mesh(cyl(0.015, 0.015, 0.115, 16), roleM('folk', 0xbfa865, 0.8), g, 0.01 - Math.sin(0.65) * 0.1 - 0.012, 0.0595, 0.02 - (1 - Math.cos(0.65)) * 0.1);
          const dm = decal(g, geo.clone(), hanTex(352, 176, N, 6, { ink, k: 0.86 }), D); dm.position.set(0.01, 0.002, 0.0205); return g; },          // 一卷竹简：一根根竹片用两道绳子编起来，展开一半
        silk: () => { const g = new THREE.Group(), wd = envM(0x4a2e22, 0.6), tex = canvasTex(220, 210, (x, w, h) => { x.fillStyle = '#f3ecdb'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b3262c'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16); x.lineWidth = 1.5; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(8 + (i * (w - 16)) / 8, 8); x.lineTo(8 + (i * (w - 16)) / 8, h - 8); x.stroke(); } });          // 帛：米白的绢，朱红的界栏
          for (const sx of [-1, 1]) mesh(cyl(0.0035, 0.0045, 0.165, 6), wd, g, sx * 0.064, 0.0825, -0.01); mesh(box(0.15, 0.008, 0.03), wd, g, 0, 0.004, -0.01); const bar = mesh(cyl(0.004, 0.004, 0.14, 8), wd, g, 0, 0.162, -0.01); bar.rotation.z = Math.PI / 2;
          const geo = new THREE.PlaneGeometry(0.11, 0.104, 8, 6), pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 60) * 0.0025 + (0.052 - pa.getY(i)) * 0.06); geo.computeVertexNormals(); geo.translate(0, 0.106, -0.006);
          mesh(geo, keep(roleM('folk', 0xffffff, 0.7, { map: tex, side: THREE.DoubleSide })), g); const rod = mesh(cyl(0.0045, 0.0045, 0.12, 8), roleM('folk', 0xe8dfc8, 0.7), g, 0, 0.053, 0.0); rod.rotation.z = Math.PI / 2;
          const dm = decal(g, geo.clone(), hanTex(220, 210, 8, 7, { ink: 'rgba(30,22,18,0.95)', k: 0.62 }), D); dm.position.z = 0.0008; return g; },          // 帛书：挂在小架子上
      };
      const row = [['bone', -0.39, -0.03], ['bronze', -0.235, -0.11], ['stone', -0.078, -0.145], ['wood', 0.078, -0.145], ['bamboo', 0.235, -0.11], ['silk', 0.39, -0.03]];
      SX.mat2 = {}; row.forEach(([k, x, z], i) => { const g = new THREE.Group(); g.add(stand()); const o = objs[k](); o.position.y = 0.04; g.add(o); g.scale.setScalar(1.22); pickBox('folk', g, 0.13, 0.17, 0.1, 0, 0.09, 0); const P = piece(g, x, z, false); P.s = 1.22; g.rotation.y = -x * 0.7; SX.mat2[k] = { P, o, x, z }; });
      // 西汉的麻纸，和一丛麻（jute）
      SX.jute = piece((() => { const g = new THREE.Group(), st = roleM('chopin', 0x8a8a52, 0.8), lf = roleM('chopin', 0x6c9a48, 0.8), fl = roleM('chopin', 0xe8c23a, 0.6); mesh(new THREE.SphereGeometry(0.045, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), envM(0x6a5038, 0.95), g).scale.set(1, 0.25, 1);
        for (let i = 0; i < 6; i++) { const a = i * 1.05, r = 0.012 + (i % 2) * 0.012, h = 0.17 + ((i * 7) % 5) * 0.012, s = joint(g, Math.cos(a) * r, 0, Math.sin(a) * r); s.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); mesh(cyl(0.0022, 0.0034, h, 6), st, s, 0, h / 2, 0); for (let k = 0; k < 5; k++) { const lj = joint(s, 0, h - 0.012 - k * 0.03, 0); lj.rotation.set(0.75, a + k * 2.4, 0); const l = mesh(new THREE.SphereGeometry(0.012, 8, 6), lf, lj, 0, 0, 0.02); l.scale.set(0.8, 0.18, 1.8); } for (let k = 0; k < 3; k++) mesh(new THREE.SphereGeometry(0.0045, 6, 5), fl, s, Math.sin(k * 2.1) * 0.007, h + 0.004, Math.cos(k * 2.1) * 0.007); }          // 叶子长在秆上，顶上开小黄花（黄麻）
        pickBox('chopin', g, 0.1, 0.22, 0.1, 0, 0.11, 0); return g; })(), -0.07, 0.17, false);
      SX.early = piece((() => { const g = new THREE.Group(), tex = canvasTex(160, 200, (x, w, h) => { x.clearRect(0, 0, w, h); x.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, rx = w * 0.46 + Math.sin(i * 2.7) * 4, ry = h * 0.46 + Math.cos(i * 3.1) * 4; const c = Math.cos(a), sn = Math.sin(a), q = 1 / Math.max(Math.abs(c), Math.abs(sn)), px = w / 2 + c * q * rx, py = h / 2 + sn * q * ry; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.fillStyle = '#d9c9a2'; x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(120,96,60,.45)'; x.lineWidth = 1.4; for (let i = 0; i < 160; i++) { const px = (i * 61) % w, py = (i * 37) % h, a = i * 0.7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * 14, py + Math.sin(a) * 14); x.stroke(); } x.fillStyle = 'rgba(110,84,50,.25)'; for (let i = 0; i < 18; i++) { x.beginPath(); x.arc((i * 47) % w, (i * 71) % h, 5 + (i % 3) * 3, 0, 7); x.fill(); } x.restore(); });          // 粗糙的麻纸：毛边、一缕缕纤维、深浅不匀
        mesh(box(0.11, 0.03, 0.08), envM(0x4a2e22, 0.6), g, 0, 0.015, 0); const p = joint(g, 0, 0.03, -0.02); p.rotation.x = -0.75; const m = mesh(new THREE.PlaneGeometry(0.11, 0.135), roleM('chopin', 0xffffff, 0.95, { map: tex, alphaTest: 0.5, side: THREE.DoubleSide }), p, 0, 0.066, 0.0); keep(m.material); SX.earlyM = m; const pr = mesh(box(0.1, 0.004, 0.004), envM(0x4a2e22, 0.6), g, 0, 0.034, 0.032); pickBox('chopin', g, 0.11, 0.1, 0.1, 0, 0.05, 0); return g; })(), 0.08, 0.16, false);
      SX.fib = new THREE.Group(); TH.add(SX.fib); SX.fib.visible = false;
      const strandGeo = box(0.028, 0.0013, 0.0013), strandMat = roleM('chopin', 0xe8d9a8, 0.8);
      for (let i = 0; i < 22; i++) mesh(strandGeo, strandMat, SX.fib);
      // 书吏和他抱着的一大捆竹简；堆成小山的竹简；一串串铜钱
      SX.scribe = hanFig(0.31, { robe: 0x6b5a46, trim: 0xe9e1cf, belt: 0x3a2e24, cap: 'scarf' }); SX.all.push(SX.scribe); pickBox('bal', SX.scribe.root, 0.12, 0.31, 0.12, 0, 0.15, 0);
      const bunM = roleM('folk', 0xc9b36e, 0.8); SX.carry = joint(SX.scribe.spine, 0, 0.15 * 0.31, 0.12 * 0.31); for (const [x, y] of [[-0.035, 0], [0, 0], [0.035, 0], [-0.017, 0.028], [0.017, 0.028]]) { const c = mesh(cyl(0.017, 0.017, 0.1, 12), bunM, SX.carry, x, y, 0); c.rotation.x = Math.PI / 2; }
      { const N = 14, im = new THREE.InstancedMesh(cyl(0.018, 0.018, 0.1, 12), bunM, N); im.castShadow = true; im.raycast = () => {}; im.userData.noFrame = true; const g = joint(TH, -0.37, 0, 0.11); g.add(im); g.visible = false; pickBox('folk', g, 0.18, 0.13, 0.1, 0, 0.06, 0); SX.heap = { g, im, list: [] }; let i = 0; [5, 4, 3, 2].forEach((n, r) => { for (let c = 0; c < n; c++, i++) SX.heap.list.push(new V3((c - (n - 1) / 2) * 0.037, 0.018 + r * 0.032, 0)); }); }
      { const N = 20, cm = roleM('folk', 0x9a7a3e, 0.4, { metalness: 0.5 }), im = new THREE.InstancedMesh(cyl(0.012, 0.012, 0.0045, 16), cm, N); im.castShadow = true; im.raycast = () => {}; im.userData.noFrame = true; const g = joint(TH, 0.36, 0, 0.11); g.scale.setScalar(1.35); g.add(im); g.visible = false; SX.coins = { g, im, list: [] }; const red = M(0xb3262c, 0.7); red.userData.inkFg = true; ENV.push(red); [[-0.03, 0.0, 6], [0.0, 0.025, 8], [0.032, -0.006, 6]].forEach(([x, z, n]) => { for (let k = 0; k < n; k++) SX.coins.list.push(new V3(x, 0.0025 + k * 0.0048, z)); mesh(cyl(0.0014, 0.0014, n * 0.0048 + 0.02, 5), red, g, x, (n * 0.0048 + 0.02) / 2, z); mesh(new THREE.SphereGeometry(0.004, 8, 6), red, g, x, n * 0.0048 + 0.021, z); }); pickBox('folk', g, 0.1, 0.06, 0.06, 0, 0.03, 0); }          // 汉代的五铢钱，用红绳穿成一串串
    };
    // ════ 第 3、4 段：宫里的作坊
    const latTex = canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#efe4c8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6e2622'; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((i * w) / 4, 0); x.lineTo((i * w) / 4, h); x.stroke(); } x.lineWidth = 2.5; for (let i = 0; i < 4; i++) { for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo((i * w) / 4 + (k * w) / 16, 8); x.lineTo((i * w) / 4 + (k * w) / 16, h * 0.62); x.stroke(); } for (let k = 1; k < 6; k++) { x.beginPath(); x.moveTo((i * w) / 4, (k * h * 0.62) / 6); x.lineTo(((i + 1) * w) / 4, (k * h * 0.62) / 6); x.stroke(); } } x.lineWidth = 5; x.beginPath(); x.moveTo(0, h * 0.64); x.lineTo(w, h * 0.64); x.stroke(); });          // 宫殿的格扇门
    const buildP3 = () => {
      SX.yard = piece((() => { const g = new THREE.Group(); floorSlab(g, envM(0xffffff, 0.9, { map: brickTex('#c6bfb2', '#9a948a', 7) })); return g; })(), 0, 0, false);
      SX.hall = piece((() => { const g = new THREE.Group(), stone = envM(0xd9d3c6, 0.85, { map: loadTex('wall', 1.4, 0.4) }), red = envM(0xa3282b, 0.6), beam = envM(0x6e2622, 0.6), roofM = envM(0x4f535b, 0.7), W = 0.54, D = 0.15, B = 0.035, Hc = 0.18, Y = B + Hc;
        mesh(box(W, B, D), stone, g, 0, B / 2, 0); for (let i = 0; i < 2; i++) mesh(box(0.14, 0.0175, 0.022), stone, g, 0, 0.0088 + i * 0.0175, D / 2 + 0.022 - i * 0.022);
        mesh(box(W - 0.05, Hc, 0.012), envM(0xffffff, 0.8, { map: latTex }), g, 0, B + Hc / 2, -0.012); for (let i = 0; i < 5; i++) mesh(cyl(0.0095, 0.0105, Hc, 10), red, g, -0.22 + i * 0.11, B + Hc / 2, 0.045);
        mesh(box(W - 0.01, 0.03, 0.12), beam, g, 0, Y + 0.015, 0.0); const rg = new THREE.CylinderGeometry(0.55, 1, 1, 4, 1); rg.rotateY(Math.PI / 4); const rf = mesh(rg, roofM, g, 0, Y + 0.03 + 0.045, 0); rf.scale.set(0.31 * 1.414, 0.09, 0.135 * 1.414);
        mesh(box(0.35, 0.018, 0.022), roofM, g, 0, Y + 0.03 + 0.098, 0); for (const sx of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(0.01, 0.04, 6), roofM, g, sx * 0.178, Y + 0.03 + 0.112, 0); h.rotation.z = -sx * 0.5; for (const sz of [-1, 1]) { const c = mesh(new THREE.ConeGeometry(0.009, 0.05, 6), roofM, g, sx * 0.305, Y + 0.036, sz * 0.13); c.rotation.set(sz * 0.9, 0, -sx * 0.9); } }          // 庑殿顶：四面坡、正脊两头的鸱尾、四个翘起来的檐角
        pickBox('bal', g, W, 0.36, D, 0, 0.18, 0); return g; })(), -0.16, -0.285, false);
      SX.throne = piece((() => { const g = new THREE.Group(), lac = envM(0x241a18, 0.45), red = envM(0xa8282e, 0.6); mesh(box(0.15, 0.03, 0.15), lac, g, 0, 0.015, 0); mesh(box(0.155, 0.006, 0.155), red, g, 0, 0.031, 0); mesh(box(0.012, 0.19, 0.18), lac, g, -0.082, 0.095, 0); mesh(box(0.014, 0.16, 0.15), red, g, -0.081, 0.1, 0); mesh(box(0.016, 0.14, 0.13), lac, g, -0.08, 0.1, 0); return g; })(), -0.36, 0.02, false);          // 皇帝的座：黑漆的榻，后面一面朱红镶边的屏风
      SX.emp = hanFig(0.32, { robe: 0x1d1b22, trim: 0xb3262c, belt: 0xc9a24a, cap: 'crown', seated: true, lapM: (() => { const m = M(0xa3282b, 0.75); m.userData.inkFg = true; m.side = THREE.DoubleSide; return m; })() }); SX.emp.mats.push(SX.emp.hips.children.at(-1).material); ACT.bal.mats.push(...SX.emp.mats); SX.all.push(SX.emp); pickBox('bal', SX.emp.root, 0.14, 0.28, 0.14, 0, 0.18, 0);          // 皇帝：玄衣纁裳（黑上衣、红下裳），头戴冕
      SX.emp.baseY = 0.034 - 0.3 * 0.32; SX.emp.arms = 'lap';
      SX.cai = hanFig(0.33, { robe: 0x283044, trim: 0xefe9dd, belt: 0xa8282e, cap: 'official' }); ACT.bal.mats.push(...SX.cai.mats); SX.all.push(SX.cai); pickBox('bal', SX.cai.root, 0.12, 0.33, 0.12, 0, 0.16, 0);          // 蔡伦：深蓝的官袍、黑冠（宦官，不留胡子）
      SX.caiSheet = joint(SX.cai.spine, 0, 0.28 * 0.33, 0.16 * 0.33); SX.caiSheet.visible = false; { const m = roleM('chopin', 0xfbf6e8, 0.9, { side: THREE.DoubleSide }), geo = new THREE.PlaneGeometry(0.075, 0.095, 8, 8); SX.caiSheetGeo = geo; SX.caiSheetP0 = Float32Array.from(geo.attributes.position.array); const sheet = mesh(geo, m, SX.caiSheet); sheet.rotation.x = -0.25; sheet.raycast = THREE.Mesh.prototype.raycast;
        const hits = sheetHits(SX.caiSheet, 0.075, 0.095, 6, 8);
        hits.rotation.copy(sheet.rotation); decal(SX.caiSheet, geo, hanTex(150, 190, 4, 5, { ink: 'rgba(30,22,18,0.95)', k: 0.7 }), (SX.dec4 = [])).rotation.x = -0.25; }          // 蔡伦手上的那张纸（会弯、会飘起来、字写得上去）
      // 工作台（蔡伦站在后面）、三张试做的纸、一小堆竹简
      SX.bench = piece((() => { const g = new THREE.Group(), wd = envM(0x7a5236, 0.7); mesh(box(0.28, 0.014, 0.1), wd, g, 0, 0.092, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(box(0.014, 0.086, 0.014), wd, g, sx * 0.125, 0.043, sz * 0.038); mesh(box(0.27, 0.01, 0.01), wd, g, 0, 0.03, 0.038);
        const bm = envM(0xc9b36e, 0.8); for (const [x, y] of [[0.1, 0], [0.12, 0], [0.11, 0.022]]) { const c = mesh(cyl(0.011, 0.011, 0.07, 10), bm, g, x, 0.11 + y, -0.01); c.rotation.x = Math.PI / 2; }
        const t1 = canvasTex(64, 80, (x, w, h) => { x.fillStyle = '#8f8576'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(60,50,40,.5)'; for (let i = 0; i < 40; i++) { x.beginPath(); x.arc((i * 23) % w, (i * 31) % h, 2 + (i % 4), 0, 7); x.fill(); } }), t2 = canvasTex(64, 80, (x, w, h) => { x.fillStyle = '#cbbf9e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2e22'; x.lineWidth = 2; x.beginPath(); x.moveTo(10, 0); x.lineTo(30, 30); x.lineTo(22, 50); x.lineTo(44, 80); x.moveTo(30, 30); x.lineTo(60, 38); x.stroke(); });
        SX.trials = [[0x9a9080, t1], [0xffffff, t2], [0x5e4a36, null]].map(([c, tx], i) => { const p = joint(g, -0.09 + i * 0.075, 0.099, 0.012); const m = M(c, 0.9, tx ? { map: tx } : {}); m.userData.inkFg = true; ENV.push(m); const geo = new THREE.BoxGeometry(0.062, i === 2 ? 0.012 : 0.003, 0.074, 4, 1, 4); if (i === 0) { const pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) if (pa.getY(k) > 0) pa.setY(k, pa.getY(k) + Math.abs(Math.sin(pa.getX(k) * 90) * Math.cos(pa.getZ(k) * 70)) * 0.006); geo.computeVertexNormals(); } const s = mesh(geo, m, p, 0, 0.02, 0); s.rotation.x = 1.1; p.scale.setScalar(0.001); p.visible = false; return { p, s, m, c0: m.userData.base.clone() }; });          // 坑坑洼洼的、一碰就裂的、又厚又黑的
        pickBox('folk', g, 0.28, 0.12, 0.1, 0, 0.06, 0); return g; })(), 0.24, 0.16, false);
      // 树（树皮剥下来）和树皮做的衣服
      const barkTex = canvasTex(128, 256, (x, w, h) => { x.fillStyle = '#7a5a3e'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(40,28,18,.7)'; x.lineWidth = 3; for (let i = 0; i < 16; i++) { x.beginPath(); let px = (i * 37) % w; x.moveTo(px, 0); for (let y = 0; y < h; y += 16) { px += Math.sin(i + y * 0.1) * 4; x.lineTo(px, y); } x.stroke(); } });
      SX.barkM = roleM('folk', 0xffffff, 0.95, { map: barkTex });
      SX.tree = piece((() => { const g = new THREE.Group(), lf = [fgM(0x5f8a44, 0.85), fgM(0x76a052, 0.85), fgM(0x4e7a38, 0.85)]; mesh(lathe([[0.032, 0], [0.026, 0.08], [0.021, 0.2], [0.015, 0.3], [0, 0.31]], 12), SX.barkM, g);
        [[0, 0.36, 0, 0.11], [-0.075, 0.31, 0.02, 0.08], [0.075, 0.32, -0.02, 0.085], [0.02, 0.44, 0.0, 0.085]].forEach(([x, y, z, r], i) => { const geo = new THREE.SphereGeometry(r, 16, 12), p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const f = 1 + 0.12 * Math.sin(p.getX(k) * 61 + i) * Math.sin(p.getY(k) * 53); p.setXYZ(k, p.getX(k) * f, p.getY(k) * f * 0.85, p.getZ(k) * f); } geo.computeVertexNormals(); mesh(geo, lf[i % 3], g, x, y, z); });
        SX.peel = joint(g, 0, 0.21, 0.004); const st = mesh(new THREE.CylinderGeometry(0.0255, 0.029, 0.13, 10, 1, true, -0.8, 1.6), SX.barkM, SX.peel, 0, -0.065, 0); SX.barkM.side = THREE.DoubleSide; const inner = mesh(new THREE.CylinderGeometry(0.0235, 0.0265, 0.13, 10, 1, true, -0.8, 1.6), fgM(0xf0dfb8, 0.9), g, 0, 0.145, 0);          // 剥开的那一块树皮，底下露出浅色的木头
        pickBox('folk', g, 0.08, 0.3, 0.08, 0, 0.15, 0); return g; })(), 0.4, -0.2, false);
      SX.robe = piece((() => { const g = new THREE.Group(), wd = envM(0x5a3a26, 0.7), cm = roleM('folk', 0x8a6a48, 0.95, { map: barkTex, side: THREE.DoubleSide }); for (const sx of [-1, 1]) mesh(cyl(0.004, 0.005, 0.22, 6), wd, g, sx * 0.07, 0.11, 0); const bar = mesh(cyl(0.004, 0.004, 0.17, 6), wd, g, 0, 0.215, 0); bar.rotation.z = Math.PI / 2; mesh(box(0.06, 0.012, 0.03), wd, g, -0.07, 0.006, 0); mesh(box(0.06, 0.012, 0.03), wd, g, 0.07, 0.006, 0);
        const body = mesh(lathe([[0.02, 0.2], [0.032, 0.17], [0.036, 0.1], [0.05, 0.04], [0.054, 0.03]], 14), cm, g, 0, 0.0, 0); SX.garment = body; body.scale.z = 0.35; const sl = mesh(box(0.15, 0.03, 0.012), cm, g, 0, 0.195, 0); SX.sleeves = sl; sl.rotation.z = 0; pickBox('folk', g, 0.16, 0.22, 0.04, 0, 0.11, 0); return g; })(), 0.4, 0.0, false); SX.robe.g.rotation.y = -0.7;          // 架子上挂着一件树皮布的衣服
      // 三筐料：树皮、麻、旧布
      SX.baskets = piece((() => { const g = new THREE.Group(), weave = canvasTex(128, 32, (x, w, h) => { x.fillStyle = '#b48a52'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,46,24,.7)'; x.lineWidth = 2; for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * 8, 0); x.lineTo(i * 8 + 4, h); x.stroke(); } for (let j = 0; j < 4; j++) { x.beginPath(); x.moveTo(0, j * 8 + 4); x.lineTo(w, j * 8 + 4); x.stroke(); } }, [3, 1]), bm = envM(0xffffff, 0.9, { map: weave, side: THREE.DoubleSide }), bgeo = lathe([[0.022, 0], [0.032, 0.008], [0.036, 0.04], [0.034, 0.042], [0.03, 0.01], [0.02, 0.004]], 18);
        SX.fill3 = []; const plant = roleM('folk', 0x7c9a4e, 0.8), rag = [roleM('folk', 0x6f86a0, 0.95), roleM('folk', 0xd8cfbd, 0.95), roleM('folk', 0x9a5a48, 0.95)];
        [-0.085, 0, 0.085].forEach((x, i) => { const b = joint(g, x, 0.099, 0.0); mesh(bgeo, bm, b); const f = joint(b, 0, 0.03, 0); SX.fill3.push(f);
          if (i === 0) for (let k = 0; k < 4; k++) { const s = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 8, 1, true, k, 1.2), SX.barkM, f, Math.sin(k * 2) * 0.008, 0.012 + k * 0.004, Math.cos(k * 2) * 0.008); s.rotation.set(1.3, k, 0.4); }          // 一卷卷树皮
          else if (i === 1) for (let k = 0; k < 9; k++) { const s = mesh(cyl(0.0018, 0.0022, 0.07, 5), plant, f, Math.sin(k * 1.7) * 0.012, 0.03, Math.cos(k * 1.7) * 0.01); s.rotation.set(Math.cos(k) * 0.3, 0, Math.sin(k * 1.7) * 0.35); }          // 一把麻秆
          else for (let k = 0; k < 4; k++) { const s = mesh(new THREE.SphereGeometry(0.02, 10, 8), rag[k % 3], f, Math.sin(k * 2.3) * 0.012, 0.008 + k * 0.005, Math.cos(k * 2.3) * 0.01); s.scale.set(1.1, 0.45, 0.9); s.rotation.y = k; } });          // 几块旧布
        pickBox('folk', g, 0.26, 0.06, 0.08, 0, 0.12, 0); return g; })(), 0.24, 0.16, false);
      SX.idea = joint(TH, 0.04, 0.29, 0.12); SX.idea.visible = false; { const m = new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffd27a, emissiveIntensity: 0.6, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }); m.userData.base = m.color.clone(); SX.ideaM = m; const tile = new THREE.PlaneGeometry(0.025, 0.03125);
        for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
          const face = mesh(tile, m, SX.idea, (x - 1.5) * 0.025, (y - 1.5) * 0.03125, 0);
          face.userData.noOutline = true; face.renderOrder = 24;
        } const fr = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(0.1, 0.125)), new THREE.LineBasicMaterial({ color: 0xc9902a, transparent: true, opacity: 0, toneMapped: false })); fr.raycast = () => {}; fr.renderOrder = 25; SX.idea.add(fr); SX.ideaF = fr; SX.ideaText = decal(SX.idea, new THREE.PlaneGeometry(0.084, 0.11), hanTex(168, 220, 4, 5, { ink: 'rgba(120,80,20,0.9)', k: 0.7 }), (SX.decIdea = [])); SX.ideaText.position.z = 0.001; SX.ideaGlow = glowSp(0xffd27a); SX.ideaGlow.scale.setScalar(0.22); SX.idea.add(SX.ideaGlow); pickBox('chopin', SX.idea, 0.1, 0.125, 0.02, 0, 0, 0); }          // 还没做出来的那张纸：一张亮着的、虚线框的纸
    };
    const ST4 = { pot: [-0.33, -0.21, 1.3, 0], block: [-0.11, -0.23, 1.35, 0], vat: [0.1, -0.22, 1.3, 0], screen: [0.3, -0.2, 1.3, -0.3], dryer: [-0.37, 0.07, 1.05, 0.55], press: [0.02, 0.09, 1.3, 0] };          // 第 4 段各站的位置、放大多少、朝向：后排灶 → 石砧 → 水缸 → 竹帘，前排晾板、压石
    const at4 = (k, x = 0, y = 0, z = 0) => toTH(SX[k].g, x, y, z);
    const st4 = (k, g) => { const [x, z, sc, ry] = ST4[k]; const P = piece(g, x, z, false); P.s = sc; g.rotation.y = ry; return P; };
    const buildP4 = () => {
      const iron = fgM(0x2f2c29, 0.5), stoneM = envM(0x8e8a84, 0.9), wd = fgM(0x7a5236, 0.7), darkW = fgM(0x4a3020, 0.7);
      // 灶：一圈石头、柴、火苗、一口大锅（水、气泡、蒸汽）、一根搅的长棍
      SX.pot = st4('pot', (() => { const g = new THREE.Group(); for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; const s = mesh(new THREE.DodecahedronGeometry(0.022, 0), stoneM, g, Math.cos(a) * 0.07, 0.016, Math.sin(a) * 0.07); s.scale.set(1, 0.75, 1); s.rotation.set(i, i * 2, 0); }
        for (let i = 0; i < 3; i++) { const l = mesh(cyl(0.007, 0.007, 0.1, 7), darkW, g, 0, 0.012, 0); l.rotation.set(Math.PI / 2, 0, 0); l.rotation.y = (i * Math.PI) / 3; l.rotation.order = 'YXZ'; }
        SX.flames = []; const fm = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.92, toneMapped: false }), fm2 = new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.95, toneMapped: false }); for (let i = 0; i < 7; i++) { const a = i * 0.9, r = i ? 0.03 : 0; const f = new THREE.Mesh(new THREE.ConeGeometry(i % 2 ? 0.012 : 0.017, 0.05, 8), i % 2 ? fm2 : fm); f.position.set(Math.cos(a) * r, 0.03, Math.sin(a) * r); f.userData.noOutline = true; f.userData.noFrame = true; f.raycast = () => {}; g.add(f); SX.flames.push(f); }
        const pg = joint(g, 0, 0.04, 0); mesh(lathe([[0.001, 0], [0.04, 0.004], [0.068, 0.025], [0.078, 0.06], [0.076, 0.085], [0.082, 0.09], [0.08, 0.094], [0.07, 0.088], [0.072, 0.06], [0.062, 0.03], [0.035, 0.012], [0.001, 0.01]], 28), iron, pg);
        SX.water = mesh(new THREE.CircleGeometry(0.069, 28), roleM('folk', 0x8aa3b4, 0.25), pg, 0, 0.07, 0); SX.water.rotation.x = -Math.PI / 2;
        SX.paddle = joint(pg, 0, 0.07, 0); const pd = mesh(cyl(0.004, 0.004, 0.16, 6), darkW, SX.paddle, 0.022, 0.055, 0); pd.rotation.z = -0.36;
        SX.bub = []; const bm = M(0xdfe8ee, 0.3); bm.userData.inkFg = true; for (let i = 0; i < 10; i++) { const b = mesh(new THREE.SphereGeometry(0.007, 8, 6), bm, pg, Math.cos(i * 2.4) * 0.04 * ((i % 3) / 2 + 0.3), 0.072, Math.sin(i * 2.4) * 0.04 * ((i % 3) / 2 + 0.3)); b.visible = false; SX.bub.push(b); }
        SX.steam = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xf2f4f6, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); s.userData.noFrame = true; s.raycast = () => {}; s.renderOrder = 22; pg.add(s); SX.steam.push(s); }
        pickBox('folk', g, 0.18, 0.14, 0.18, 0, 0.07, 0); return g; })());
      // 石砧、木杵、刀
      SX.block = st4('block', (() => { const g = new THREE.Group(); mesh(box(0.13, 0.075, 0.09), fgM(0x8e8a84, 0.9), g, 0, 0.0375, 0); mesh(cyl(0.05, 0.055, 0.006, 20), fgM(0xa8a39a, 0.9), g, 0, 0.078, 0);
        SX.pestle = joint(g, -0.048, 0.078, 0); mesh(cyl(0.007, 0.007, 0.11, 8), wd, SX.pestle, 0, 0.09, 0); mesh(cyl(0.017, 0.015, 0.04, 12), wd, SX.pestle, 0, 0.02, 0);          // 木杵
        SX.knife = joint(g, 0.03, 0.08, 0); const bl = M(0xc8ccd2, 0.25, { metalness: 0.7 }); bl.userData.inkFg = true; ENV.push(bl); mesh(box(0.06, 0.04, 0.0025), bl, SX.knife, 0, 0.02, 0); mesh(box(0.035, 0.009, 0.007), darkW, SX.knife, 0.045, 0.034, 0); SX.knife.visible = false;          // 刀
        pickBox('folk', g, 0.14, 0.08, 0.1, 0, 0.04, 0); return g; })());
      // 料块（this material）：从锅里跳到砧上，砸扁、切碎、落进水缸
      SX.lump = joint(TH, 0, 0, 0); SX.lump.visible = false; { const geo = new THREE.SphereGeometry(0.031, 14, 10), pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) { const f = 1 + 0.15 * Math.sin(pa.getX(k) * 180) * Math.sin(pa.getY(k) * 140 + 1); pa.setXYZ(k, pa.getX(k) * f, pa.getY(k) * f, pa.getZ(k) * f); } geo.computeVertexNormals(); SX.pulpM = roleM('folk', 0xb6a37e, 0.9); SX.lumpM = mesh(geo, SX.pulpM, SX.lump); SX.bits = []; for (let i = 0; i < 6; i++) { const b = mesh(box(0.02, 0.013, 0.02), SX.pulpM, TH, 0, 0, 0); b.visible = false; SX.bits.push(b); } pickBox('folk', SX.lump, 0.05, 0.04, 0.05, 0, 0, 0); }
      SX.fly = []; for (let i = 0; i < 3; i++) { const f = joint(TH, 0, 0, 0); f.visible = false; SX.fly.push(f); }          // 三筐料飞进锅里时的替身
      // 水缸、瓢
      SX.vat = st4('vat', (() => { const g = new THREE.Group(); mesh(lathe([[0.001, 0], [0.07, 0], [0.078, 0.05], [0.082, 0.095], [0.074, 0.095], [0.07, 0.05], [0.064, 0.008], [0.001, 0.008]], 28), wd, g); for (const y of [0.02, 0.075]) mesh(new THREE.TorusGeometry(0.076 + y * 0.08, 0.003, 6, 32), darkW, g, 0, y, 0).rotation.x = Math.PI / 2;
        SX.vatW = mesh(new THREE.CircleGeometry(0.072, 28), roleM('folk', 0x8aa3b4, 0.25), g, 0, 0.06, 0); SX.vatW.rotation.x = -Math.PI / 2; SX.vatWM = SX.vatW.material;
        SX.ladle = joint(g, 0, 0.12, 0); mesh(new THREE.SphereGeometry(0.022, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), darkW, SX.ladle, 0, 0, 0).material.side = THREE.DoubleSide; const h = mesh(cyl(0.003, 0.003, 0.1, 6), darkW, SX.ladle, -0.05, 0.022, 0); h.rotation.z = 1.2;          // 瓢：半个葫芦，一根长柄
        pickBox('folk', g, 0.17, 0.1, 0.17, 0, 0.05, 0); return g; })());
      // 竹帘：木框、一根根竹条，架在接水的木槽上；帘上留下的一层纤维
      SX.screen = st4('screen', (() => { const g = new THREE.Group(); mesh(box(0.15, 0.05, 0.11), darkW, g, 0, 0.025, 0); mesh(box(0.13, 0.004, 0.09), roleM('folk', 0x8aa3b4, 0.3), g, 0, 0.046, 0);
        const fr = joint(g, 0, 0.062, 0); SX.frame = fr; const bam = roleM('folk', 0xc9b36e, 0.7); for (const sz of [-1, 1]) mesh(box(0.15, 0.008, 0.01), wd, fr, 0, 0, sz * 0.05); for (const sx of [-1, 1]) mesh(box(0.01, 0.008, 0.11), wd, fr, sx * 0.07, 0, 0); const im = new THREE.InstancedMesh(cyl(0.0018, 0.0018, 0.13, 5), bam, 18); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)); for (let i = 0; i < 18; i++) { m4.compose(new V3(0, 0, -0.045 + i * 0.0053), q, new V3(1, 1, 1)); im.setMatrixAt(i, m4); } im.raycast = () => {}; im.userData.noFrame = true; fr.add(im);
        SX.screenParts = [...fr.children]; SX.fibre = mesh(box(0.128, 0.004, 0.092), roleM('folk', 0xf0ebdf, 0.95), fr, 0, 0.004, 0); SX.fibre.scale.set(1, 0.001, 1); SX.fibre.visible = false; SX.fibreM = SX.fibre.material; SX.fibre.raycast = THREE.Mesh.prototype.raycast;
        pickBox('folk', g, 0.16, 0.08, 0.12, 0, 0.04, 0); return g; })());
      SX.stream = new THREE.Mesh(cyl(0.004, 0.006, 1, 8, true), fgM(0xdfe9ef, 0.35, { transparent: true, opacity: 0.82 })); SX.stream.userData.noOutline = true; SX.stream.userData.noFrame = true; SX.stream.raycast = () => {}; SX.stream.visible = false; TH.add(SX.stream);
      SX.drips = []; for (let i = 0; i < 8; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.003, 6, 4), SX.stream.material); d.userData.noOutline = true; d.raycast = () => {}; d.visible = false; TH.add(d); SX.drips.push(d); }
      // 晾板、压石；成形的一叠纸
      SX.dryer = st4('dryer', (() => { const g = new THREE.Group(); mesh(box(0.17, 0.15, 0.012), envM(0xd9cdb4, 0.85), g, 0, 0.1, 0); for (const sx of [-1, 1]) { mesh(box(0.012, 0.18, 0.016), wd, g, sx * 0.09, 0.09, 0); mesh(box(0.012, 0.01, 0.07), wd, g, sx * 0.09, 0.005, 0); } mesh(box(0.19, 0.012, 0.018), wd, g, 0, 0.18, 0);
        SX.wet = []; for (let i = 0; i < 2; i++) { const m = roleM('folk', 0x9aa2a8, 0.6, { transparent: true, opacity: 0.85 }); const s = mesh(box(0.07, 0.09, 0.002), m, g, -0.038 + i * 0.076, 0.1, 0.008); s.visible = false; SX.wet.push(s); }
        SX.wisps = []; for (let i = 0; i < 4; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); s.userData.noFrame = true; s.raycast = () => {}; s.renderOrder = 22; g.add(s); SX.wisps.push(s); }
        pickBox('folk', g, 0.19, 0.19, 0.03, 0, 0.09, 0); return g; })());
      SX.press = st4('press', (() => { const g = new THREE.Group(); mesh(box(0.11, 0.02, 0.085), wd, g, 0, 0.01, 0); SX.stack = joint(g, 0, 0.02, 0); SX.stackM = roleM('chopin', 0xf6efdd, 0.9); SX.stackMesh = mesh(box(0.08, 0.03, 0.065), SX.stackM, SX.stack, 0, 0.015, 0);
        SX.pboard = joint(g, 0, 0.11, 0); mesh(box(0.1, 0.012, 0.08), wd, SX.pboard, 0, 0, 0); const st = mesh(new THREE.DodecahedronGeometry(0.035, 1), stoneM, SX.pboard, 0, 0.034, 0); st.scale.set(1.2, 0.75, 1);          // 压板上一块大石头
        pickBox('chopin', g, 0.11, 0.06, 0.09, 0, 0.03, 0); return g; })());
      SX.C1 = new V3(0.125, 0, 0.12); SX.coin1 = joint(TH, SX.C1.x, 0, SX.C1.z); SX.coin1.scale.setScalar(1.3); SX.coin1.visible = false; { const cm = roleM('folk', 0x9a7a3e, 0.4, { metalness: 0.5 }), c = mesh(cyl(0.013, 0.013, 0.005, 20), cm, SX.coin1, 0, 0.0025, 0); const sq = mesh(box(0.007, 0.0055, 0.007), M(0x2a2420, 0.8), SX.coin1, 0, 0.0028, 0); }          // 一枚铜钱（cheap）
      SX.flyF = mesh(box(0.1, 0.004, 0.075), M(0xc9d0d4, 0.8), TH, 0, 0, 0); SX.flyF.material.userData.inkFg = true; SX.flyF.visible = false;          // 揭下来飞向晾板的那层纤维
      // 两个作坊里的人（everyone’s surprise）
      SX.workers = [hanFig(0.3, { robe: 0x6e604e, trim: 0xe6dccb, belt: 0x3a2e24, cap: 'scarf' }), hanFig(0.29, { robe: 0x55606a, trim: 0xe6dccb, belt: 0x3a2e24, cap: 'scarf' })]; SX.workers.forEach((P) => { ACT.bal.mats.push(...P.mats); SX.all.push(P); pickBox('bal', P.root, 0.12, 0.3, 0.12, 0, 0.15, 0); });
    };
    // ════ 第 5 段：地图
    const LON = (lon) => -0.45 + ((lon + 10) / 150) * 0.9, LAT = (lat) => 0.3 - ((lat - 10) / 50) * 0.6;
    const mapTex = () => canvasTex(1024, 776, (x, w, h) => {          // 旧纸地图：欧亚大陆和北非（北在后、西在左），淡淡的水彩海
      const P = (lon, lat) => [((LON(lon) + 0.49) / 0.98) * w, ((LAT(lat) + 0.37) / 0.74) * h];
      const gr = x.createRadialGradient(w / 2, h / 2, w * 0.1, w / 2, h / 2, w * 0.6); gr.addColorStop(0, '#b4cad8'); gr.addColorStop(1, '#93aec0'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.strokeStyle = 'rgba(80,110,130,.18)'; x.lineWidth = 1.5; for (let y = 0; y < h; y += 10) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
      const land = [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [5, 58], [10, 59], [12, 56], [20, 55], [22, 59], [30, 60], [60, 66], [100, 66], [140, 66], [142, 58], [138, 55], [135, 48], [132, 43], [129, 41], [129, 35], [126, 35], [126, 39], [122, 40], [121, 37], [119, 35], [122, 31], [121, 28], [117, 24], [111, 21], [108, 21], [106, 18], [109, 12], [106, 9], [101, 13], [100, 8], [104, 1], [99, 7], [98, 16], [94, 17], [92, 22], [87, 21], [80, 15], [77, 8], [73, 17], [72, 22], [67, 24], [57, 25], [56, 27], [51, 25], [50, 29], [48, 30], [57, 23], [59, 22], [55, 17], [45, 13], [43, 13], [38, 21], [34, 28], [33, 27], [37, 18], [43, 11], [51, 11], [50, 9], [45, 5], [42, 2], [40, -4], [-10, -4]];
      const shape = (pts) => { x.beginPath(); pts.forEach(([a, b], i) => { const [px, py] = P(a, b); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.closePath(); };
      shape(land); x.fillStyle = '#eedcae'; x.fill(); x.save(); x.clip(); for (let i = 0; i < 7000; i++) { x.fillStyle = `rgba(${120 + ((i * 37) % 50)},${90 + ((i * 53) % 40)},50,${0.03 + ((i * 17) % 10) * 0.005})`; x.fillRect((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 3), 1 + ((i >> 2) % 2)); } x.restore();
      x.fillStyle = '#a9c2d2'; shape([[-6, 36], [0, 38], [3, 43], [9, 44], [12, 44], [16, 38], [15, 41], [18, 40], [20, 39], [23, 37], [26, 40], [28, 41], [36, 36], [35, 32], [30, 31], [20, 32], [10, 37], [-6, 35]]); x.fill(); shape([[27, 41], [41, 41], [40, 45], [34, 46], [30, 46]]); x.fill(); shape([[47, 37], [54, 37], [53, 42], [51, 46], [47, 45]]); x.fill();          // 地中海、黑海、里海
      x.fillStyle = '#ead9b0'; shape([[130, 31], [134, 34], [140, 35], [142, 40], [141, 43], [139, 38], [135, 35], [131, 34]]); x.fill(); shape([[-6, 50], [-5, 53], [-3, 58], [0, 53], [1, 51]]); x.fill();          // 日本、大不列颠
      x.strokeStyle = 'rgba(64,46,30,.75)'; x.lineWidth = 2.6; x.lineJoin = 'round'; shape(land); x.stroke();
      x.strokeStyle = 'rgba(84,62,40,0.35)'; x.lineWidth = 1.5; for (const [a, b] of [[80, 32], [85, 30], [90, 29], [75, 36], [70, 37], [95, 31]]) { const [px, py] = P(a, b); x.beginPath(); x.moveTo(px - 10, py + 6); x.lineTo(px, py - 8); x.lineTo(px + 10, py + 6); x.stroke(); }          // 喜马拉雅、帕米尔的小山记号
      x.fillStyle = 'rgba(70,50,32,.72)'; x.font = 'italic 600 26px Georgia, serif'; x.textAlign = 'center'; for (const [t, a, b] of [['CHINA', 106, 26], ['EUROPE', 18, 49], ['ARAB LANDS', 42, 24], ['KOREA', 127, 43.5], ['JAPAN', 138, 31], ['VIETNAM', 104, 15]]) { const [px, py] = P(a, b); x.fillText(t, px, py); }
      x.strokeStyle = 'rgba(120,86,44,.6)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
    });
    const buildP5 = () => {
      SX.map5 = piece((() => { const g = new THREE.Group(); floorSlab(g, keep(fgM(0xffffff, 0.92, { map: mapTex() }))); return g; })(), 0, 0, false);
      const red = envM(0xa3282b, 0.6), roofM = envM(0x4f535b, 0.7), white = envM(0xe9e4d8, 0.85), stone = envM(0xd9d0bc, 0.85);
      const pav = (s) => { const g = new THREE.Group(), b = roleM('bal', 0xd9d0bc, 0.85), r = roleM('bal', 0xa3282b, 0.6), rf = roleM('bal', 0x4f535b, 0.7); mesh(box(0.1, 0.014, 0.07), b, g, 0, 0.007, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(cyl(0.004, 0.004, 0.05, 6), r, g, sx * 0.035, 0.039, sz * 0.022); mesh(box(0.07, 0.044, 0.042), r, g, 0, 0.036, 0); const rg = new THREE.CylinderGeometry(0.5, 1, 1, 4, 1); rg.rotateY(Math.PI / 4); const a = mesh(rg, rf, g, 0, 0.078, 0); a.scale.set(0.068 * 1.414, 0.03, 0.05 * 1.414); mesh(box(0.06, 0.03, 0.035), r, g, 0, 0.105, 0); const c = mesh(rg, rf, g, 0, 0.13, 0); c.scale.set(0.052 * 1.414, 0.028, 0.038 * 1.414); g.scale.setScalar(s); return g; };          // 两层檐的楼阁
      const hut = (s) => { const g = new THREE.Group(), b = roleM('bal', 0xe2d8c2, 0.85), rf = roleM('bal', 0x5c4a3a, 0.8); mesh(box(0.05, 0.03, 0.035), b, g, 0, 0.015, 0); const rg = new THREE.CylinderGeometry(0.4, 1, 1, 4, 1); rg.rotateY(Math.PI / 4); const r = mesh(rg, rf, g, 0, 0.042, 0); r.scale.set(0.038 * 1.414, 0.024, 0.03 * 1.414); g.scale.setScalar(s); return g; };
      const dome = (s) => { const g = new THREE.Group(), b = roleM('bal', 0xe6dcc4, 0.85), d = roleM('bal', 0x4f7f8a, 0.5); mesh(box(0.07, 0.04, 0.06), b, g, 0, 0.02, 0); mesh(cyl(0.022, 0.024, 0.012, 16), b, g, 0, 0.046, 0); const dm = mesh(new THREE.SphereGeometry(0.024, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), d, g, 0, 0.052, 0); dm.scale.y = 1.25; mesh(new THREE.ConeGeometry(0.003, 0.02, 6), d, g, 0, 0.09, 0); mesh(cyl(0.006, 0.007, 0.1, 10), b, g, 0.05, 0.05, -0.01); mesh(new THREE.ConeGeometry(0.008, 0.02, 10), d, g, 0.05, 0.11, -0.01); g.scale.setScalar(s); return g; };          // 圆顶和一座宣礼塔
      const church = (s) => { const g = new THREE.Group(), b = roleM('bal', 0xd8d2c4, 0.85), rf = roleM('bal', 0x5d6670, 0.7); mesh(box(0.06, 0.04, 0.08), b, g, 0.01, 0.02, -0.01); const rg = new THREE.CylinderGeometry(0.5, 0.5, 1, 3, 1); rg.rotateX(Math.PI / 2); rg.rotateY(Math.PI / 2); const r = mesh(rg, rf, g, 0.01, 0.05, -0.01); r.scale.set(0.07, 0.04, 0.06); mesh(box(0.032, 0.09, 0.032), b, g, -0.025, 0.045, 0.02); mesh(new THREE.ConeGeometry(0.024, 0.06, 4), rf, g, -0.025, 0.12, 0.02).rotation.y = Math.PI / 4; g.scale.setScalar(s); return g; };          // 尖塔的教堂
      SX.lm = {}; for (const [k, fn, lon, lat, s] of [['china', pav, 110, 33, 0.85], ['korea', hut, 127, 39, 0.85], ['japan', hut, 137, 35, 0.85], ['arab', dome, 44, 33, 1.0], ['europe', church, 0, 41, 1.0]]) { const g = fn(s); pickBox('bal', g, 0.1, 0.12, 0.08, 0, 0.06, 0); SX.lm[k] = piece(g, LON(lon), LAT(lat), false); g.rotation.y = 0.1; }
      // 书卷一下子堆高（Chinese culture）
      { const N = 16, im = new THREE.InstancedMesh(cyl(0.007, 0.007, 0.05, 8), roleM('bal', 0xd9c79a, 0.8), N); im.castShadow = true; im.raycast = () => {}; im.userData.noFrame = true; const g = joint(TH, LON(112) + 0.085, 0, LAT(34) + 0.05); g.add(im); g.visible = false; SX.scr = { g, im, list: [] }; let i = 0; [5, 4, 4, 3].forEach((n, r) => { for (let c = 0; c < n; c++, i++) SX.scr.list.push(new V3((c - (n - 1) / 2) * 0.0145, 0.007 + r * 0.0125, 0)); }); }
      // 红线：纸走过的路（中国 → 撒马尔罕 → 巴格达 → 北非 → 西班牙），和去邻国的三条短线
      const mk = (pts) => new THREE.CatmullRomCurve3(pts.map(([lon, lat]) => new V3(LON(lon), 0, LAT(lat))));
      SX.route = mk([[112, 34], [100, 37], [85, 40], [67, 40], [55, 37], [44, 33], [32, 31], [18, 33], [5, 36], [0, 39]]); SX.nbR = [mk([[112, 34], [118, 38], [124, 40], [127, 39]]), mk([[112, 34], [122, 32], [130, 33], [137, 35]])];
      const ribbon = (cv, N, half) => { const pos = [], uv = [], idx = []; for (let i = 0; i <= N; i++) { const u = i / N, p = cv.getPointAt(u), tg = cv.getTangentAt(u), l = Math.hypot(tg.x, tg.z) || 1, nx = -tg.z / l, nz = tg.x / l; pos.push(p.x + nx * half, 0.0035, p.z + nz * half, p.x - nx * half, 0.0035, p.z - nz * half); uv.push(u * cv.getLength() * 60, 0, u * cv.getLength() * 60, 1); } for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
      const dash = canvasTex(64, 16, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#b3262c'; x.fillRect(0, 2, w * 0.6, h - 4); }, [1, 1]); const rm = new THREE.MeshBasicMaterial({ map: dash, transparent: true, toneMapped: false, depthWrite: false }); rm.userData.inkKeepTextures = true;
      SX.rib = [SX.route, ...SX.nbR].map((cv, i) => { const m = new THREE.Mesh(ribbon(cv, i ? 40 : 140, i ? 0.0035 : 0.005), rm); m.userData.noOutline = true; m.userData.noFrame = true; m.raycast = () => {}; m.renderOrder = 4; m.visible = false; TH.add(m); return { m, n: i ? 40 : 140 }; });
      { const tex = canvasTex(64, 80, (x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a6460'; for (let l = 0; l < 6; l++) x.fillRect(10, 12 + l * 10, 44, 3); }), N = 12, im = new THREE.InstancedMesh(box(0.034, 0.0015, 0.042), roleM('chopin', 0xffffff, 0.9, { map: tex }), N); im.castShadow = true; im.raycast = () => {}; im.userData.noFrame = true; im.frustumCulled = false; im.visible = false; TH.add(im); im.userData.noOutline = true; SX.trav = { im, N }; pickBox('chopin', SX.lm.china.g, 0.08, 0.04, 0.06, 0, 0.16, 0); }          // 一页页纸沿着路飞
      // 印版、一张印好的纸、一摞摞书、亮起来的光
      SX.printG = piece((() => { const g = new THREE.Group(); mesh(box(0.13, 0.04, 0.09), fgM(0x6a4630, 0.7), g, 0, 0.02, 0); SX.prSheet = mesh(box(0.07, 0.002, 0.09), roleM('chopin', 0xfbf6e8, 0.9), g, 0.0, 0.041, 0); SX.prInk = decal(g, new THREE.PlaneGeometry(0.06, 0.08), hanTex(120, 160, 4, 5, { ink: 'rgba(28,20,16,0.95)', k: 0.7 }), (SX.dec5 = [])); SX.prInk.rotation.x = -Math.PI / 2; SX.prInk.position.set(0, 0.0425, 0);
        SX.blockP = joint(g, 0, 0.14, 0); mesh(box(0.065, 0.025, 0.085), roleM('folk', 0x8a5a3a, 0.75), SX.blockP, 0, 0, 0); mesh(box(0.06, 0.004, 0.08), roleM('folk', 0xa8282e, 0.6), SX.blockP, 0, -0.0145, 0); mesh(cyl(0.008, 0.008, 0.03, 10), roleM('folk', 0x5a3a26, 0.7), SX.blockP, 0, 0.026, 0);          // 雕版：底面刷了红墨
        pickBox('folk', g, 0.13, 0.17, 0.09, 0, 0.08, 0); return g; })(), -0.3, 0.17, false);
      { const N = 72; const g = joint(TH, 0.025, 0, 0.12); g.visible = false; const pal = [0xa8322f, 0x2f4f6f, 0xd9c79a, 0x3e5e46, 0x7a4a3a, 0xf0e6cf, 0x4a4a62, 0xb7862e]; SX.bk = { g, items: [], list: [] }; for (let i = 0; i < N; i++) { const st = i % 6, lv = Math.floor(i / 6), w = 0.056 + ((i * 7) % 3) * 0.005, d = 0.042 + ((i * 3) % 3) * 0.004; SX.bk.list.push({ p: new V3([-0.13, -0.075, -0.02, 0.035, 0.09, 0.145][st] + Math.sin(i * 1.3) * 0.003, 0.005 + lv * 0.0102, [0.01, -0.025, 0.02, -0.015, 0.012, -0.02][st]), ry: Math.sin(i * 2.1) * 0.15 }); const book = mesh(box(w, 0.0095, d), roleM('folk', pal[(i * 5) % pal.length], 0.75), g); book.userData.noFrame = true; SX.bk.items.push(book); } pickBox('folk', g, 0.34, 0.13, 0.1, 0.0, 0.065, 0); SX.know = glowSp(0xffd890, 0.9); SX.know.position.set(0.0, 0.12, 0); SX.know.scale.setScalar(0.5); g.add(SX.know); }          // 六摞书，一本本落在地图上
    };
    const buildMore = () => {
      frameBox('stage', -0.02, 0.23, 0.0, 0.8, 0.41, 0.85, TH); frameBox('stageC', -0.02, 0.21, 0.09, 0.8, 0.45, 1.03, TH);          // 五段共用的取景
      // 五段已有木地板、砖地或地图。点介词变灰后，通用圆台不能和它们共面重绘。
      OBJ.ground.layers.disableAll();
      buildP1(); buildP2(); buildP3(); buildP4(); buildP5();
      SX.garment.raycast = SX.sleeves.raycast = SX.peel.children[0].raycast = THREE.Mesh.prototype.raycast;
      const treeMeshes = SX.tree.g.children.filter(o => o !== SX.peel && o.isMesh && !o.userData.pick);
      SX.treeParts = [...treeMeshes.filter(o => o.geometry.type === 'SphereGeometry'), ...treeMeshes.filter(o => o.geometry.type !== 'SphereGeometry')];
      SX.water.raycast = THREE.Mesh.prototype.raycast;
      SX.dec2Meshes = [];
      for (const { o } of Object.values(SX.mat2)) o.traverse(m => {
        if (SX.dec2.includes(m.material)) SX.dec2Meshes.push(m);
      });
      setFace(SX.kid, 'smile'); setFace(SX.cai, 'neutral'); setFace(SX.emp, 'neutral'); setFace(SX.scribe, 'sad');
      for (const P of SX.all) { P.arms = P.arms || 'idle'; P.root.position.y = P.baseY || 0; }
    };
    const PIECE_LIST = () => PIECES;
    const sxReset = () => {          // 从头读：这一课的东西都收起来
      for (const P of SX.all) { P.root.visible = false; P.root.scale.setScalar(1); P.sxPop = null; P.sxWalk = null; P.sxYaw = null; P.arms = P === SX.emp ? 'lap' : 'idle'; P.spine.rotation.set(0, 0, 0); P.neck.rotation.set(0, 0, 0); P.head.rotation.set(0, 0, 0); }
      SX.wordPose = null; SX.pops.clear(); SX.walks.length = 0; for (const k in T) delete T[k]; for (const k in V) { delete V[k]; delete VT[k]; delete VR[k]; }
      SX.bigG.visible = false; SX.info.im.visible = false; SX.fib.visible = false; SX.heap.g.visible = false; SX.coins.g.visible = false; SX.idea.visible = false; SX.lump.visible = false; SX.bits.forEach((b) => { b.visible = false; }); SX.fly.forEach((f) => { f.visible = false; f.clear(); }); SX.stream.visible = false; SX.drips.forEach((d) => { d.visible = false; }); SX.coin1.visible = false;
      SX.rib.forEach((r) => { r.m.visible = false; }); SX.trav.im.visible = false; SX.scr.g.visible = false; SX.bk.g.visible = false; SX.caiSheet.visible = false; SX.kidBook.visible = true; SX.carry.visible = true; SX.kid.lookUp = 0;
      SX.trials.forEach((t) => { t.s.rotation.set(1.1, 0, 0); t.s.scale.set(1, 1, 1); t.p.position.y = 0.099; t.p.visible = false; t.p.scale.setScalar(0.001); t.m.userData.base.copy(t.c0); }); SX.fill3.forEach((f) => { f.scale.setScalar(1); }); SX.fibre.visible = false; SX.wet.forEach((s) => { s.visible = false; }); SX.knife.visible = false;
      for (const m of [...SX.dec2, ...SX.dec4, ...SX.decIdea, ...SX.dec5]) m.opacity = 0;
      setFace(SX.kid, 'smile'); setFace(SX.cai, 'neutral'); setFace(SX.emp, 'neutral'); setFace(SX.scribe, 'sad'); SX.workers.forEach((P) => setFace(P, 'neutral'));
    };
    const KEEP = { p1: [], p2: [], p3: [], p4: ['yard', 'cai', 'bench', 'baskets'], p5: [] };
    const sceneTo = (key) => {          // 换段：世界不清空——上一段用不着的沉回书里、人一个个淡出去，这一段要的留着
      const kp = new Set(KEEP[key] || []), pk = new Set([...(kp.has('yard') ? [SX.yard] : []), ...(kp.has('bench') ? [SX.bench, SX.baskets] : [])]);
      PIECES.forEach((P, i) => { if (!pk.has(P) && P.to > 0) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      { let n = 0; for (const F of SX.all) if (!(kp.has('cai') && F === SX.cai)) { if (F.root.visible) popOut(F, Math.min(0.3, 0.035 * n++)); else popOut(F); } }          // 人一个接一个退场
      for (const k in T) delete T[k]; for (const k in VT) { VT[k] = 0; VR[k] = 3; }          // 上一段的动作都收掉（换段再读一遍时从头来）
      SX.info.im.visible = false; SX.fib.visible = false; SX.trav.im.visible = false; SX.rib.forEach((r) => { r.m.visible = false; }); SX.caiSheet.visible = false;
      SX.lump.visible = false; SX.bits.forEach((b) => { b.visible = false; }); SX.stream.visible = false; SX.flyF.visible = false; SX.drips.forEach((d) => { d.visible = false; }); SX.coin1.visible = false; SX.fly.forEach((f) => { f.visible = false; });
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const fol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));          // 聚光灯跟着这个点
    const look = (key, fn, o) => { focus(key, o); SP.follow = fol(fn || (() => new V3(0, 0.15, 0))); };          // 光照着谁：focus 管明暗，fn 给出光落在哪儿
    const head = (P, up = 0.06) => toTH(P.head, 0, up, 0);
    const onStage = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; };
    const allDim0 = () => { for (const k of MAIN) ACT[k].dimTo = 0; };
    const PX = {
      p1: {
        anchors: {
          chopin: () => (vv('big') > 0.3 ? new V3(-0.05, 0.2, -0.07) : new V3(0, 0.3, -0.15)),
          folk: (t) => (/news/.test(t || '') ? new V3(0.04, 0.3, -0.19) : /maga/.test(t || '') ? new V3(0.3, 0.33, -0.08) : /info/.test(t || '') ? new V3(0, 0.36, -0.12) : new V3(-0.27, 0.38, -0.15)),
          bal: (t) => (/world/.test(t || '') ? new V3(0.0, 0.5, -0.33) : head(SX.kid, 0.1)),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.room1, 0); rise(SX.shelf, 0.25); rise(SX.news, 0.4); rise(SX.mags, 0.55); for (const k of ['books', 'news', 'mag']) { V[k] = 1; set(k, 1, 3); } SX.kidBook.visible = true; SX.kid.lookUp = 0; place(SX.kid, 0.12, 0.19, -0.25); popIn(SX.kid, 0.6); SX.kid.arms = 'hold'; setFace(SX.kid, 'smile'); look('bal', () => head(SX.kid, -0.1), { ang: 0.2, I: 0.5 }); allDim0(); } },          // 今天的读书角：书架、报架、杂志架，一个捧着书的孩子
          { at: 2, run: () => { SX.kid.neck.rotation.y = 0; setFace(SX.kid, 'listen'); } },          // imagine：他抬起头想
          { at: 6, run: () => { look('folk', () => new V3(-0.27, 0.15, -0.2), { ang: 0.22, I: 0.6 }); } },
          { at: 7, run: () => { SP.follow = fol(() => new V3(0.04, 0.1, -0.24)); } },
          { at: 9, run: () => { SP.follow = fol(() => new V3(0.31, 0.12, -0.12)); } },
          { at: 9, run: () => { set('books', 0, 7); go('emptyN', 0.4); go('emptyM', 0.22); go('kidBook', 0.3); } },          // a world without …：书一本本缩回去、报纸和杂志一份份没了，孩子手里的书也没了
          { at: 10, run: () => { setFace(SX.kid, 'surprise'); SX.kid.arms = 'wide'; allDim0(); SP.Ito = 0.3; } },
          { at: 14, run: () => { SX.bigG.visible = true; V.big = 0; set('big', 1, 1.1); look('chopin', () => new V3(0, 0.02, -0.2), { ang: 0.3, I: 0.7 }); } },          // depend on one invention—papermaking：一卷纸在三样东西脚下铺开
          { at: 17, run: () => { set('books', 1, 1.2); go('backN', 0.4); go('backM', 0.6); go('kidBack', 1.0); auto2('chopin', 'papermaking'); setFace(SX.kid, 'joy'); } },          // 它们又从纸上长回来
          { at: 18, run: () => { SX.kid.arms = 'hold'; setFace(SX.kid, 'smile'); allDim0(); } },
          { at: 27, run: () => { rise(SX.sky, 0); SX.info.im.visible = true; go('info', 0.3); look('folk', () => new V3(0, 0.2, -0.25), { ang: 0.4, I: 0.5 }); } },          // the rapid spread of information：一页页纸从大纸上飞出去
          { at: 31, run: () => { auto2('folk', 'information'); } },
          { at: 33, run: () => { set('win', 1, 0.9); look('bal', () => new V3(0, 0.25, -0.33), { ang: 0.4, I: 0.5 }); } },          // shaped our modern world：纸飞进城里，窗一扇扇亮起来
          { at: 35, run: () => { auto2('bal', 'our modern world'); setFace(SX.kid, 'joy'); SX.kid.lookUp = 1; } },
        ],
        tableau: [() => { RIM.folk.to = 0.4; }, () => { RIM.chopin.to = 0.45; }, () => { RIM.bal.to = 0.35; RIM.folk.to = 0.3; }],
      },
      p2: {
        anchors: {
          folk: (t) => { const k = /bone/.test(t || '') ? 'bone' : /bronze/.test(t || '') ? 'bronze' : /stone/.test(t || '') ? 'stone' : /wood/.test(t || '') ? 'wood' : /bamboo/.test(t || '') ? 'bamboo' : /silk/.test(t || '') ? 'silk' : null; if (k) { const o = SX.mat2[k]; return new V3(o.x, 0.3, o.z); } return new V3(0, 0.36, -0.12); },
          chopin: (t) => (/jute/.test(t || '') ? new V3(-0.07, 0.32, 0.17) : new V3(0.08, 0.24, 0.16)),
          bal: () => head(SX.scribe, 0.1),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.room2, 0); allDim0(); look('folk', () => new V3(0, 0.08, -0.08), { ang: 0.45, I: 0.4 }); } },          // 古代的屋子
          { at: 3, run: () => { ['bone', 'bronze', 'stone', 'wood', 'bamboo', 'silk'].forEach((k, i) => rise(SX.mat2[k].P, i * 0.09)); } },          // many different materials：六张矮案一字排开
          { at: 6, run: () => { set('write', 1, 1.1); } },          // were used to write on：字一起写上去
          { at: 13, run: () => { go('hop_bone'); } }, { at: 15, run: () => { go('hop_bronze'); } }, { at: 17, run: () => { go('hop_stone'); } }, { at: 18, run: () => { go('hop_wood'); } }, { at: 19, run: () => { go('hop_bamboo'); } }, { at: 22, run: () => { go('hop_silk'); } },          // 说到哪一样，哪一样跳一下、亮一下
          { at: 23, run: () => { rise(SX.jute, 0); look('chopin', () => new V3(0, 0.08, 0.16), { ang: 0.3, I: 0.6 }); } },          // In the Western Han Dynasty：一丛麻长出来
          { at: 33, run: () => { rise(SX.early, 0); } },          // a very early form of paper：一张粗糙的麻纸
          { at: 36, run: () => { auto2('chopin', 'early paper'); } },
          { at: 39, run: () => { SX.fib.visible = true; go('fib'); } },          // jute—a fibre that comes from plants：纤维一缕缕从麻里飘到纸上
          { at: 42, run: () => { auto2('chopin', 'fibre from plants'); } },
          { at: 45, run: () => { look('folk', () => new V3(0, 0.08, -0.08), { ang: 0.45, I: 0.4 }); } },
          { at: 51, run: () => { place(SX.scribe, -0.44, 0.21, Math.PI / 2); popIn(SX.scribe); SX.scribe.arms = 'carry'; SX.carry.visible = true; walkTo(SX.scribe, new V3(-0.18, 0, 0.21), 2.2, 0, null); SX.scribe.sxWalk.slow = true; SX.scribe.sxWalk.yaw = 0.7; setFace(SX.scribe, 'sad'); } },          // difficult to use：书吏抱着一大捆竹简，走得东倒西歪
          { at: 55, run: () => { SX.heap.g.visible = true; set('heap', 1, 1.4); } },          // and store：身后的竹简堆成小山
          { at: 57, run: () => { SX.coins.g.visible = true; set('coin', 1, 1.2); look('folk', () => new V3(0.36, 0.06, 0.06), { ang: 0.3, I: 0.6 }); } },          // very expensive：帛书旁边一串串铜钱垒起来
          { at: 59, run: () => { auto2('folk', 'very expensive'); go('hop_silk'); } },
        ],
        tableau: [() => { RIM.folk.to = 0.45; }, () => { RIM.chopin.to = 0.45; }, () => { RIM.folk.to = 0.4; }],
      },
      p3: {
        anchors: {
          bal: (t) => (/emperor/.test(t || '') ? head(SX.emp, 0.14) : head(SX.cai, 0.12)),
          folk: (t) => (/plant/.test(t || '') ? new V3(0.24, 0.24, 0.16) : /cloth/.test(t || '') ? (SX.baskets.to > 0 ? new V3(0.33, 0.24, 0.16) : new V3(0.4, 0.33, 0.0)) : SX.baskets.to > 0 ? new V3(0.15, 0.24, 0.16) : new V3(0.4, 0.42, -0.2)),
          chopin: () => new V3(0.04, 0.42, 0.12),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.yard, 0); rise(SX.hall, 0.2); rise(SX.throne, 0.35); allDim0(); place(SX.emp, -0.355, 0.02, 1.2); popIn(SX.emp, 0.8); SX.emp.arms = 'lap'; setFace(SX.emp, 'neutral'); place(SX.cai, 0.0, 0.1, -1.25); popIn(SX.cai, 1.0); SX.cai.arms = 'idle'; set('bow', 0, 3); look('bal', () => new V3(-0.15, 0.15, 0.06), { ang: 0.35, I: 0.5 }); } },          // 汉代的宫殿；皇帝坐在屏风前；蔡伦站在他面前
          { at: 3, run: () => { SX.cai.arms = 'bow'; set('bow', 1, 2.5); } },          // head officer … for the emperor：蔡伦向皇帝拱手行礼
          { at: 10, run: () => { auto2('bal', 'the emperor'); } },
          { at: 16, run: () => { set('bow', 0, 2.5); SX.cai.arms = 'idle'; rise(SX.bench, 0); walkTo(SX.cai, new V3(0.24, 0, -0.0), 1.4, 0.15, null); SX.cai.sxWalk.yaw = 0.0; look('bal', () => head(SX.cai, -0.12), { ang: 0.25, I: 0.6 }); } },          // Cai Lun became interested：他走到工作台后面
          { at: 17, run: () => { auto2('bal', 'Cai Lun'); } },
          { at: 21, run: () => { SX.cai.arms = 'think'; setFace(SX.cai, 'focus'); } },          // trying to solve the problem：一手托着下巴想
          { at: 27, run: () => { go('tr0'); SX.cai.arms = 'gest'; setFace(SX.cai, 'listen'); } }, { at: 30, run: () => { go('tr1'); } }, { at: 34, run: () => { go('tr2'); } },          // different methods … were tried：三张试做的纸一张张摆上来
          { at: 37, run: () => { go('fail'); setFace(SX.cai, 'sad'); SX.cai.arms = 'idle'; go('shake'); } },          // but none were ideal：一张张揉烂，他摇头
          { at: 43, run: () => { rise(SX.tree, 0); yawTo(SX.cai, 0.9); setFace(SX.cai, 'neutral'); look('folk', () => new V3(0.4, 0.2, -0.2), { ang: 0.28, I: 0.6 }); } },          // some kinds of bark：一棵树长出来
          { at: 46, run: () => { auto2('folk', 'bark'); } },
          { at: 47, run: () => { set('peel', 1, 3.2); } },          // the outer part of trees：一块树皮从树干上剥下来
          { at: 51, run: () => { rise(SX.robe, 0); } },          // were used to make clothes：架子上挂出一件树皮衣
          { at: 55, run: () => { yawTo(SX.cai, 0); setFace(SX.cai, 'focus'); SX.cai.arms = 'think'; look('bal', () => head(SX.cai, -0.12), { ang: 0.25, I: 0.6 }); } },          // From past experiences：他又想
          { at: 60, run: () => { go('spark'); setFace(SX.cai, 'surprise'); SX.cai.arms = 'idle'; } },          // got the idea：头顶一亮
          { at: 64, run: () => { sink(SX.robe, 0); rise(SX.baskets, 0); go('fill0'); look('folk', () => new V3(0.24, 0.12, 0.16), { ang: 0.28, I: 0.6 }); setFace(SX.cai, 'smile'); SX.cai.arms = 'gest'; } }, { at: 65, run: () => { go('fill1'); } }, { at: 68, run: () => { go('fill2'); } },          // bark, certain plants, and old clothes：三筐料摆上台
          { at: 75, run: () => { SX.idea.visible = true; set('idea', 1, 1.2); look('chopin', () => new V3(0.04, 0.29, 0.12), { ang: 0.25, I: 0.6 }); SX.cai.arms = 'idle'; setFace(SX.cai, 'joy'); } },          // a special material：空中亮起一张还没做出来的纸
          { at: 77, run: () => { auto2('chopin', 'a special material'); } },
          { at: 79, run: () => { set('ideaW', 1, 1.2); } },          // suitable to write on：纸上浮出字
        ],
        tableau: [() => { RIM.bal.to = 0.4; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.45; }, () => { RIM.chopin.to = 0.45; RIM.folk.to = 0.3; }],
      },
      p4: {
        anchors: {
          bal: (t) => (/emperor/.test(t || '') ? head(SX.emp, 0.14) : head(SX.cai, 0.12)),
          folk: (t) => { const P = (k, y) => new V3(ST4[k][0], y, ST4[k][1]); return /water/.test(t || '') ? (vv('vatK') > 0.5 ? P('vat', 0.24) : P('pot', 0.28)) : /liquid/.test(t || '') ? P('vat', 0.24) : /screen/.test(t || '') ? P('screen', 0.22) : /fibre/.test(t || '') ? (tk('toDry') > 0 ? P('dryer', 0.3) : P('screen', 0.22)) : /cheap/.test(t || '') ? SX.C1.clone().setY(0.14) : /material/.test(t || '') ? P('block', 0.2) : P('pot', 0.28); },
          chopin: (t) => (SX.caiSheet.visible ? head(SX.cai, 0.1) : new V3(ST4.press[0], 0.2, ST4.press[1])),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.yard, 0); rise(SX.bench, 0); rise(SX.baskets, 0); SX.fill3.forEach((f) => { f.scale.setScalar(1); }); set('idea', 0, 3); rise(SX.pot, 0.3); rise(SX.block, 0.45); rise(SX.vat, 0.6); rise(SX.screen, 0.75); SX.caiSheet.visible = false; enter(SX.cai, 0.42, 0.04, -1.0, 0.2); SX.cai.arms = 'idle'; setFace(SX.cai, 'focus'); allDim0(); look('bal', () => head(SX.cai, -0.12), { ang: 0.4, I: 0.4 }); } },          // 实验：后排一字排开灶、石砧、水缸、竹帘
          { at: 7, run: () => { look('folk', () => at4('pot', 0, 0.06, 0), { ang: 0.28, I: 0.7 }); } },
          { at: 8, run: () => { go('toPot'); SX.cai.arms = 'gest'; } },          // all the ingredients：三筐料飞进锅里
          { at: 12, run: () => { go('stir'); } },          // mixed：长棍在锅里搅
          { at: 14, run: () => { set('fire', 1, 2.5); go('boil'); sink(SX.baskets, 0.5); sink(SX.bench, 0.5); } },          // boiled：火旺起来，水翻滚冒气
          { at: 16, run: () => { auto2('folk', 'in water'); SX.cai.arms = 'idle'; } },
          { at: 17, run: () => { rise(SX.dryer, 0.3); rise(SX.press, 0.45); look('folk', () => at4('block', 0, 0.05, 0), { ang: 0.26, I: 0.7 }); } },
          { at: 18, run: () => { go('lumpJump'); } },          // this material：料块从锅里跳到石砧上
          { at: 21, run: () => { go('beat'); } },          // beaten：木杵砸三下
          { at: 22, run: () => { go('cut', 0.7); } },          // cut up：刀切成碎块
          { at: 25, run: () => { go('toVat', 0.62); set('vatK', 1, 2); look('folk', () => at4('vat', 0, 0.06, 0), { ang: 0.28, I: 0.7 }); } },          // mixed with water again：碎块落进水缸，水变成浆
          { at: 31, run: () => { look('folk', () => new V3(0.2, 0.08, -0.21), { ang: 0.32, I: 0.7 }); } },
          { at: 32, run: () => { go('pour'); } },          // poured over a bamboo screen：瓢舀起浆水浇在竹帘上
          { at: 38, run: () => { auto2('folk', 'just the fibre'); } },          // leaving just the fibre：水漏下去，帘上只剩一层纤维
          { at: 42, run: () => { go('toDry'); look('folk', () => at4('dryer', 0, 0.1, 0), { ang: 0.28, I: 0.7 }); } },          // this fibre：纤维从帘上揭下来，贴到晾板上
          { at: 46, run: () => { go('dry'); } },          // dried：由灰变白，冒着热气
          { at: 48, run: () => { go('press'); look('chopin', () => at4('press', 0, 0.04, 0), { ang: 0.26, I: 0.7 }); } },          // pressed：压石落下来
          { at: 50, run: () => { go('form'); } },          // to form paper：一叠纸亮起来
          { at: 51, run: () => { auto2('chopin', 'paper'); } },
          { at: 52, run: () => { enter(SX.workers[0], -0.18, 0.19, 0.6, 0); enter(SX.workers[1], 0.21, 0.19, -0.6, 0.15); SX.workers.forEach((P) => { P.arms = 'idle'; setFace(P, 'neutral'); }); allDim0(); } },          // To everyone's surprise：两个作坊里的人走上来
          { at: 54, run: () => { SX.workers.forEach((P) => { P.arms = 'up'; setFace(P, 'surprise'); }); setFace(SX.cai, 'joy'); } },
          { at: 55, run: () => { go('take'); SX.cai.arms = 'sheet'; yawTo(SX.cai, -0.35); look('chopin', () => head(SX.cai, -0.14), { ang: 0.3, I: 0.6 }); } },          // this paper：一张纸从那叠纸上飞到蔡伦手上
          { at: 58, run: () => { go('soft'); } },          // soft：纸软软地弯下去
          { at: 59, run: () => { go('light'); } },          // light：纸从手上飘起来
          { at: 60, run: () => { set('write4', 1, 1.6); } },          // easy to make and use：字写上去
          { at: 66, run: () => { SX.coin1.visible = true; go('coin'); } },          // most importantly, cheap：一枚铜钱落在那叠纸旁边
          { at: 68, run: () => { auto2('folk', 'cheap'); SX.workers.forEach((P) => { P.arms = 'idle'; setFace(P, 'joy'); }); } },
          { at: 71, run: () => { for (const P of [SX.pot, SX.block, SX.vat, SX.screen, SX.dryer, SX.press]) sink(P, 0); SX.coin1.visible = false; SX.workers.forEach((P, i) => popOut(P, i * 0.1)); rise(SX.hall, 0.3); rise(SX.throne, 0.5); place(SX.emp, -0.355, 0.02, 1.2); popIn(SX.emp, 0.9); SX.emp.arms = 'lap'; setFace(SX.emp, 'neutral'); look('bal', () => new V3(-0.2, 0.15, 0.05), { ang: 0.35, I: 0.5 }); } },          // In 105 CE：作坊收起来，宫殿和皇帝回来
          { at: 71, run: () => { auto2('chopin', '105 CE'); } },
          { at: 72, run: () => { walkTo(SX.cai, new V3(-0.15, 0, 0.1), 0.9, 0, null); SX.cai.sxWalk.yaw = -1.35; } },          // Cai Lun showed：他捧着纸转向皇帝
          { at: 74, run: () => { SX.cai.arms = 'present'; set('bow', 0.45, 2); } },          // showed his creation：双手把纸献上
          { at: 79, run: () => { auto2('bal', 'the emperor'); } },
          { at: 84, run: () => { setFace(SX.emp, 'joy'); go('nod'); } },          // very pleased
          { at: 86, run: () => { SX.emp.arms = 'praise'; set('bow', 0, 2); SX.cai.arms = 'sheet'; setFace(SX.cai, 'joy'); mood('gold'); rimOn('bal', 0.8, true); } },          // praised Cai Lun：皇帝伸手称赞
          { at: 91, run: () => { auto2('chopin', 'his great work'); } },
        ],
        tableau: [() => { RIM.folk.to = 0.4; }, () => { RIM.folk.to = 0.4; }, () => { RIM.folk.to = 0.4; }, () => { RIM.chopin.to = 0.45; }, () => { RIM.chopin.to = 0.45; }, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.4; }],
      },
      p5: {
        anchors: {
          chopin: (t) => (/paper$/.test(t || '') ? new V3(-0.3, 0.2, 0.17) : new V3(LON(112), 0.24, LAT(34))),
          bal: (t) => (/12th/.test(t || '') ? new V3(-0.2, 0.3, -0.05) : /Chinese/.test(t || '') ? new V3(LON(112), 0.26, LAT(34)) : /neighbour/.test(t || '') ? new V3(0.27, 0.2, -0.06) : /Europe/.test(t || '') ? new V3(-0.28, 0.24, -0.07) : /Arab/.test(t || '') ? new V3(LON(44), 0.2, LAT(33)) : /^we$/.test(t || '') ? head(SX.kid, 0.1) : new V3(0, 0.26, 0.0)),
          folk: (t) => (/print/.test(t || '') ? new V3(-0.3, 0.26, 0.17) : SX.bk.g.position.clone().add(new V3(0, 0.32, 0))),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.map5, 0); allDim0(); look('chopin', () => new V3(LON(112), 0.05, LAT(34)), { ang: 0.4, I: 0.4 }); } },          // 地上铺开一条旧地图
          { at: 2, run: () => { rise(SX.lm.china, 0); SX.trav.im.visible = true; } },          // the papermaking technique：中国的楼阁，旁边一叠纸          // the papermaking technique：中国的楼阁
          { at: 7, run: () => { SX.scr.g.visible = true; set('scr', 1, 1.6); } },          // speeded up the development of Chinese culture：书卷一下子堆高
          { at: 12, run: () => { auto2('bal', 'Chinese culture'); } },
          { at: 16, run: () => { ['arab', 'europe', 'korea', 'japan'].forEach((k, i) => rise(SX.lm[k], i * 0.12)); look('bal', () => new V3(0, 0.05, 0.0), { ang: 0.5, I: 0.4 }); } },          // changed civilizations around the world：远处的城一座座立起来
          { at: 22, run: () => { go('nb'); SX.rib.slice(1).forEach((r) => { r.m.visible = true; }); } },          // first spread to China’s neighbouring countries：纸先飞到邻国
          { at: 26, run: () => { auto2('bal', 'neighbouring countries'); } },
          { at: 29, run: () => { go('route'); SX.rib[0].m.visible = true; look('bal', () => new V3(-0.15, 0.05, 0.0), { ang: 0.5, I: 0.4 }); } },          // finally reached Europe through Arab countries：纸沿着红线一路往西
          { at: 31, run: () => { auto2('bal', 'Europe'); } },
          { at: 33, run: () => { auto2('bal', 'Arab countries'); } },
          { at: 37, run: () => { PH.phrase('bal', '12th century', 'auto'); } },
          { at: 41, run: () => { rise(SX.printG, 0); look('folk', () => new V3(-0.3, 0.05, 0.17), { ang: 0.3, I: 0.6 }); } },          // the use of paper and printing：一张纸、一块印版
          { at: 45, run: () => { go('stamp'); } },          // came together：印版压到纸上
          { at: 52, run: () => { SX.bk.g.visible = true; set('bk', 1, 0.75); look('folk', () => SX.bk.g.position.clone().add(new V3(0.04, 0.1, 0)), { ang: 0.32, I: 0.6 }); } },          // led to a rapid increase in the number of books：书一本本落下来，堆成几摞
          { at: 61, run: () => { auto2('folk', 'books'); } },
          { at: 66, run: () => { set('know', 1, 1.2); mood('gold'); } },          // a new birth of knowledge：书堆亮起来
          { at: 69, run: () => { auto2('folk', 'knowledge'); } },
          { at: 70, run: () => { rise(SX.sky, 0); set('win', 1, 0.9); place(SX.kid, 0.3, 0.2, -0.35); popIn(SX.kid, 0.5); SX.kid.arms = 'hold'; SX.kidBook.visible = true; setFace(SX.kid, 'smile'); allDim0(); } },          // creating the world we have today：今天的城市立起来，那个读书的孩子站在书前
          { at: 73, run: () => { auto2('bal', 'we'); mood('day'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.4; }, () => { RIM.folk.to = 0.45; }, () => { RIM.folk.to = 0.4; RIM.bal.to = 0.3; }],
      },
    };
    const lerpV = (a, b, k) => a.clone().lerp(b, k);
    const arc = (a, b, k, h) => { const p = a.clone().lerp(b, k); p.y += Math.sin(k * Math.PI) * h; return p; };
    const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), E4 = new THREE.Euler(), S4 = new V3(), P4 = new V3();
    const sxUpdate = (t, dt, dtR) => {          // 这一课的人和道具每帧怎么动
      if (S.mode !== 'freeze') SX.wordPose = null;
      for (const k in T) if (T[k] != null) T[k] += dt;
      for (const k in VT) V[k] = damp(V[k] ?? 0, VT[k], VR[k] || 2, dt);
      // 人：长出来、退场、走路、转身、胳膊
      for (const F of SX.pops) {
        const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; }
        p.t += dtR / (p.out ? 0.4 : 0.5); const k = clamp01(p.t);
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, 1 - ease(k))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k))); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } }
      }
      for (let i = SX.walks.length - 1; i >= 0; i--) {
        const F = SX.walks[i], w = F.sxWalk; if (!w) { SX.walks.splice(i, 1); continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), dx = w.to.x - w.from.x, dz = w.to.z - w.from.z;
        F.root.position.lerpVectors(w.from, w.to, w.slow ? k : ease(k)); if (k < 1 && dx * dx + dz * dz > 1e-6) F.root.rotation.y = Math.atan2(dx, dz);
        walkLegs(F, t * (w.slow ? 6 : 9), k < 1 ? 1 : 0);
        if (k >= 1) { F.sxWalk = null; SX.walks.splice(i, 1); walkLegs(F, 0, 0); F.root.position.y = F.baseY || 0; if (w.face) turnTo(F, w.face[0], w.face[1]); if (w.yaw != null) F.sxYaw = w.yaw; if (w.then) w.then(F); }
      }
      for (const F of SX.all) { if (!F.root.visible) continue; if (F.sxYaw != null) { const d = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += d * Math.min(1, dt * 4); if (Math.abs(d) < 0.002) F.sxYaw = null; } poseArms(F, dtR); }
      // ── 第 1 段
      if (SX.shelf.g.visible) { const K = vv('books'); SX.books.list.forEach((b, i) => { const k = clamp01(K * 1.8 - b.d * 0.9 * (VT.books > 0.5 ? 1 : 1.0)), s = Math.max(0.001, ease(k)); P4.set(b.p.x, b.p.y - (b.s.y * (1 - s)) / 2, b.p.z); const book = SX.books.items[i]; book.position.copy(P4); book.scale.set(1, s, 1); book.visible = s > 0.02; }); }
      const out = (a, b) => (tk(b) >= 0 ? clamp01(tk(b) / 0.5) : tk(a) >= 0 ? 1 - clamp01(tk(a) / 0.5) : 1);          // a 开始收、b 开始回来
      { const kN = out('emptyN', 'backN'), kM = SX.wordPose === 'magazines' ? 1 : out('emptyM', 'backM'); SX.newsP.forEach((p, i) => { const k = clamp01(kN * 1.6 - i * 0.12); p.visible = k > 0.025; p.scale.setScalar(Math.max(0.001, ease(k))); }); SX.magP.forEach((p, i) => { const k = clamp01(kM * 1.6 - i * 0.12); p.visible = k > 0.025; p.scale.setScalar(Math.max(0.001, ease(k))); }); const kb = out('kidBook', 'kidBack'); SX.kidBook.scale.setScalar(Math.max(0.001, ease(kb))); if (tk('kidBook') >= 0 && kb < 0.5 && SX.kid.arms === 'hold') SX.kid.arms = 'wide'; }
      if (SX.bigG.visible) { const k = Math.max(0.001, ease(clamp01(vv('big')))); SX.bigSheet.scale.x = k; SX.roll.position.x = 0.84 * k; const r = 0.02 * (1 - k * 0.7) + 0.004; SX.roll.scale.set(r / 0.02, 1, r / 0.02); SX.roll.position.y = r; SX.roll.visible = VT.big > 0; if (VT.big === 0 && vv('big') < 0.01) SX.bigG.visible = false; }
      if (SX.info.im.visible) { const T0 = tk('info'), im = SX.info.im; for (let i = 0; i < SX.info.N; i++) { const k = clamp01((T0 - i * 0.045) / 1.5), a = SX.info.a[i], b = SX.info.b[i]; const p = arc(a, b, ease(k), 0.12); const s = k <= 0 || k >= 1 ? 0.001 : 1; E4.set(Math.sin(t * 7 + i) * 0.6 + k * 1.2, i + k * 3, Math.cos(t * 5 + i) * 0.4); Q4.setFromEuler(E4); S4.setScalar(s); M4.compose(p, Q4, S4); im.setMatrixAt(i, M4); } im.instanceMatrix.needsUpdate = true; if (T0 > 4) im.visible = false; }
      if (SX.kid.root.visible) SX.kid.neck.rotation.x = damp(SX.kid.neck.rotation.x, -0.3 * (SX.kid.lookUp || 0), 3, dt);          // 抬头看城市
      SX.winM.emissiveIntensity = vv('win') * 0.85; SX.winM.color.setHex(0x5f6b7a).lerp(TMP.setHex(0xfff0c8), vv('win') * 0.6);
      // ── 第 2 段
      for (const m of SX.dec2) m.opacity = vv('write');
      for (const k in SX.mat2) { const o = SX.mat2[k], h = tk('hop_' + k); o.o.position.y = 0.04 + (h >= 0 && h < 0.6 ? Math.sin((h / 0.6) * Math.PI) * 0.03 : 0); o.o.rotation.y = h >= 0 && h < 0.6 ? Math.sin((h / 0.6) * Math.PI) * 0.4 : 0; }
      if (SX.fib.visible) {
        const elapsed = tk('fib');
        SX.fib.children.forEach((strand, i) => {
          const k = clamp01((elapsed - i * 0.07) / 1.1);
          const start = new V3(-0.07 + Math.sin(i * 2.1) * 0.03, 0.14 + Math.cos(i * 1.7) * 0.04, 0.17 + Math.sin(i * 3.3) * 0.03);
          const end = toTH(SX.earlyM, Math.cos(i * 2.4) * 0.039, Math.sin(i * 2.4) * 0.051, 0.0018);
          strand.visible = k > 0;
          strand.position.copy(arc(start, end, ease(k), 0.06));
          strand.rotation.set(-0.75 * k, (1 - k) * i, Math.sin(i * 3) * 0.7);
          if (k > 0 && k < 1 && i % 4 === 0) emit(strand.position, new THREE.Color(0xf0d890), 1);
        });
      }
      if (SX.scribe.root.visible && SX.scribe.arms === 'carry') { const P = SX.scribe; P.spine.rotation.x = 0.2 + Math.sin(t * 3.2) * 0.05; P.spine.rotation.z = Math.sin(t * 1.7) * 0.09; P.head.rotation.z = -Math.sin(t * 1.7) * 0.06; }
      if (SX.heap.g.visible) { const K = vv('heap'); SX.heap.list.forEach((p, i) => { const k = clamp01(K * 1.6 - i * 0.045), s = Math.max(0.001, back(k)); E4.set(Math.PI / 2, 0, 0); Q4.setFromEuler(E4); S4.setScalar(s); P4.copy(p); P4.y += (1 - clamp01(k * 1.4)) * 0.06; M4.compose(P4, Q4, S4); SX.heap.im.setMatrixAt(i, M4); }); SX.heap.im.instanceMatrix.needsUpdate = true; if (VT.heap === 0 && K < 0.01) SX.heap.g.visible = false; }
      if (SX.coins.g.visible) { const K = vv('coin'); SX.coins.list.forEach((p, i) => { const k = clamp01(K * 1.5 - i * 0.025); P4.copy(p); P4.y += (1 - k) * 0.08; S4.setScalar(k > 0.02 ? 1 : 0.001); M4.compose(P4, IDQ5, S4); SX.coins.im.setMatrixAt(i, M4); }); SX.coins.im.instanceMatrix.needsUpdate = true; SX.coins.g.children.forEach((c) => { if (!c.isInstancedMesh && !c.userData.pick) c.scale.set(1, Math.max(0.001, clamp01(K * 1.3 - 0.3)), 1); }); if (VT.coin === 0 && K < 0.01) SX.coins.g.visible = false; }
      // ── 第 3 段
      if (SX.cai.root.visible) { const P = SX.cai, b = vv('bow'); P.spine.rotation.x = 0.32 * b; P.head.rotation.x = 0.15 * b; const sh = tk('shake'); P.neck.rotation.y = sh >= 0 && sh < 1.2 ? Math.sin(sh * 14) * 0.25 * (1 - sh / 1.2) : 0; }
      SX.trials.forEach((tr, i) => { const a = tk('tr' + i), f = tk('fail'); if (a < 0 && f < 0) { tr.p.visible = false; return; } tr.p.visible = true; let s = a >= 0 ? back(clamp01(a / 0.45)) : 0; if (f >= 0) { const k = clamp01((f - i * 0.25) / 0.6); s *= 1 - ease(k) * 0.65; tr.s.rotation.x = 1.1 * (1 - k) + k * 0.2; tr.s.rotation.z = k * (i - 1) * 1.2; tr.p.position.y = 0.099 - k * 0.006; tr.m.userData.base.copy(tr.c0).lerp(TMP.setHex(0x6e6a66), k * 0.7); tr.s.scale.set(1 - k * 0.3, 1 + k * 4, 1 - k * 0.45); } tr.p.scale.setScalar(Math.max(0.001, s)); });
      SX.peel.rotation.x = -vv('peel') * 0.9; SX.peel.position.z = vv('peel') * 0.012;
      { const sp = tk('spark'); SX.sparkOn = sp >= 0 && sp < 1.4; if (SX.sparkOn) { const p = head(SX.cai, 0.11); emit(p, new THREE.Color(0xffd27a), 2, false, 0.05); } }
      SX.fill3.forEach((f, i) => { const a = tk('fill' + i), pt = tk('toPot'); let s = SX.baskets.to > 0 && CUR === 'p3' ? (a >= 0 ? back(clamp01(a / 0.45)) : 0.001) : 1; if (pt >= 0) s = Math.max(0.001, 1 - clamp01((pt - i * 0.15) / 0.3)); f.scale.setScalar(Math.max(0.001, s)); });
      if (SX.idea.visible) { const k = vv('idea'); SX.ideaM.opacity = k * 0.8; SX.ideaF.material.opacity = k * 0.9; SX.ideaGlow.material.opacity = k * 0.35; for (const m of SX.decIdea) m.opacity = vv('ideaW') * k; SX.idea.position.y = 0.29 + Math.sin(t * 1.4) * 0.008; SX.idea.rotation.y = Math.sin(t * 0.7) * 0.25; if (VT.idea === 0 && k < 0.01) SX.idea.visible = false; }
      // ── 第 4 段
      if (SX.pot.g.visible) {
        const fire = 0.55 + vv('fire') * 0.6; SX.flames.forEach((f, i) => { f.scale.set(fire, fire * (0.8 + Math.sin(t * 13 + i * 1.7) * 0.25), fire); });
        const st = tk('stir'); SX.paddle.rotation.y = st >= 0 ? st * 7 : 0;
        const bo = tk('boil'), bk = bo >= 0 ? clamp01(bo / 0.6) : 0; SX.bub.forEach((b, i) => { const ph = (t * 2.2 + i * 0.37) % 1; b.visible = bk > 0.1; b.position.y = 0.072 + ph * 0.008; b.scale.setScalar(Math.max(0.001, Math.sin(ph * Math.PI) * bk)); }); SX.steam.forEach((s, i) => { const ph = (t * 0.45 + i / 6) % 1; s.position.set(Math.sin(i * 2.3) * 0.03, 0.1 + ph * 0.22, Math.cos(i * 2.3) * 0.02); s.scale.setScalar(0.05 + ph * 0.09); s.material.opacity = bk * Math.sin(ph * Math.PI) * 0.55; });
        SX.water.material.userData.base.setHex(0x8aa3b4).lerp(TMP.setHex(0xc9bfa2), clamp01(tk('toPot') / 1.2) * (tk('toPot') >= 0 ? 1 : 0));
      }
      { const pt = tk('toPot'); SX.fly.forEach((f, i) => { const k = clamp01((pt - i * 0.15) / 0.7); if (pt < 0 || tk('lumpJump') >= 0 || k <= 0) { f.visible = false; return; } if (!f.children.length) { const src = SX.fill3[i].children[0]; if (src) { const c = src.clone(); c.position.set(0, 0, 0); f.add(c); } } f.visible = true; const a = toTH(SX.baskets.g, -0.085 + i * 0.085, 0.13, 0), b = at4('pot', -0.043 + i * 0.003, 0.111, (i - 1) * 0.031); f.position.copy(arc(a, b, ease(k), 0.12)); f.rotation.set(k * 5, k * 3, 0); f.scale.setScalar(1.2 - 0.5 * k); }); }
      {          // 料块：锅 → 砧 → 砸扁 → 切碎 → 水缸
        const j = tk('lumpJump'), bt = tk('beat'), ct = tk('cut'), tv = tk('toVat'), pot = at4('pot', 0, 0.11, 0), blk = at4('block', 0, 0.096, 0);
        if (j >= 0 && ct < 0.25) { SX.lump.visible = true; SX.lump.position.copy(arc(pot, blk, ease(clamp01(j / 0.7)), 0.1)); let sq = 1; if (bt >= 0) { const n = Math.min(3, Math.floor(bt / 0.32)); sq = 1 - n * 0.2 - (bt < 0.96 ? Math.max(0, 1 - ((bt % 0.32) / 0.32) * 4) * 0.12 : 0); } SX.lumpM.scale.set(1 + (1 - sq) * 0.8, sq, 1 + (1 - sq) * 0.8); SX.lump.position.y = blk.y - (1 - sq) * 0.016 + (j < 0.7 ? SX.lump.position.y - blk.y : 0); } else SX.lump.visible = false;
        const pe = SX.pestle, on = bt >= 0 && bt < 1.0; pe.position.y = on ? 0.088 + Math.abs(Math.cos((bt / 0.32) * Math.PI)) * 0.07 : 0.078; pe.position.x = on ? 0 : -0.05; pe.position.z = on ? 0 : -0.028;          // 木杵：平时靠在砧边，砸的时候举起来、落到料块上
        SX.knife.visible = ct >= 0 && ct < 1.0; if (SX.knife.visible) { const n = Math.floor(ct / 0.25); SX.knife.position.set(0.012 - n * 0.012 + 0.02, 0.08 + Math.abs(Math.sin((ct / 0.25) * Math.PI)) * 0.035, 0); }
        SX.bits.forEach((b, i) => { if (ct < 0.25) { b.visible = false; return; } b.visible = true; const a = blk.clone().add(new V3((i - 2.5) * 0.015, -0.022, Math.sin(i * 2) * 0.015)), v = at4('vat', Math.sin(i * 1.9) * 0.025, 0.07, Math.cos(i * 2.3) * 0.025); const k = tv >= 0 ? clamp01((tv - i * 0.06) / 0.6) : 0; b.position.copy(arc(a, v, ease(k), 0.1)); b.rotation.set(i + k * 6, i * 2, 0); b.visible = tv < 1.15; });
        const vk = clamp01(vv('vatK')); SX.vatW.position.y = 0.06 + vk * 0.018; SX.vatWM.userData.base.setHex(0x8aa3b4).lerp(TMP.setHex(0xe6dfcc), vk); SX.vatW.rotation.z = tv >= 0 ? tv * 3 : 0;
      }
      {          // 瓢舀起浆水浇到竹帘上；水漏下去，只剩一层纤维
        const p = tk('pour'), lad = SX.ladle; let k = 0; if (p >= 0) k = clamp01(p / 0.5); const scr = toTH(SX.frame, 0, 0.13, 0), vat = toTH(SX.vat.g, 0, 0.1, 0);
        if (SX.vat.g.visible) { const pos = p >= 0 ? (p < 2.2 ? arc(vat, scr.clone().add(new V3(-0.04, 0.04, 0)), ease(k), 0.06) : arc(scr.clone().add(new V3(-0.04, 0.04, 0)), vat, ease(clamp01((p - 2.2) / 0.5)), 0.04)) : vat.clone().add(new V3(-0.03, 0.03, 0)); lad.position.copy(SX.vat.g.worldToLocal(TH.localToWorld(pos))); lad.rotation.z = p >= 0.5 && p < 2.2 ? -1.6 * clamp01((p - 0.5) / 0.25) : 0; }
        const on = p >= 0.7 && p < 2.2; SX.stream.visible = on; if (on) { const a = toTH(lad, 0.02, 0, 0), b = toTH(SX.frame, 0, 0.004, 0); SX.stream.position.copy(a).lerp(b, 0.5); SX.stream.scale.set(1, Math.max(0.001, a.distanceTo(b)), 1); SX.stream.quaternion.setFromUnitVectors(new V3(0, 1, 0), a.clone().sub(b).normalize()); }
        SX.drips.forEach((d, i) => { const ph = (t * 1.6 + i / 8) % 1; d.visible = p >= 0.8 && p < 3.2; if (d.visible) { const b = toTH(SX.frame, -0.05 + (i % 4) * 0.033, -0.004, -0.03 + ((i * 3) % 4) * 0.02); d.position.copy(b); d.position.y -= ph * 0.016; } });
        const fk = p >= 0.8 ? clamp01((p - 0.8) / 1.6) : 0, td = tk('toDry'); SX.fibre.visible = fk > 0 && td < 0.05; SX.fibre.scale.y = Math.max(0.001, fk); SX.fibreM.userData.base.setHex(0x8aa3b4).lerp(TMP.setHex(0xf0ebdf), fk);
      }
      {          // 纤维揭下来贴上晾板 → 变白 → 压 → 一叠纸
        const td = tk('toDry'), dr = tk('dry'), pr = tk('press'), fm = tk('form');
        { const k = clamp01(td / 0.6); SX.flyF.visible = td >= 0 && k < 1; if (SX.flyF.visible) { SX.flyF.position.copy(arc(toTH(SX.frame, 0, 0.01, 0), at4('dryer', 0, 0.1, 0.02), ease(k), 0.12)); SX.flyF.rotation.set(-k * 1.4, ST4.dryer[3] * k, 0); } }
        SX.wet.forEach((s, i) => { s.visible = td >= 0.55 + i * 0.25 && (i === 0 || pr < 0.3 + i * 0.1); const k = clamp01((td - 0.5 - i * 0.25) / 0.3); s.scale.setScalar(Math.max(0.001, k)); const dk = dr >= 0 ? clamp01((dr - i * 0.2) / 1.0) : 0; s.material.userData.base.setHex(0x9aa2a8).lerp(TMP.setHex(0xf7f1e2), dk); s.material.opacity = 0.85 + dk * 0.15; });
        SX.wisps.forEach((w, i) => { const ph = (t * 0.5 + i / 4) % 1, on = dr >= 0 && dr < 2.5 ? 1 : 0; w.position.set(-0.05 + i * 0.033, 0.14 + ph * 0.12, 0.03); w.scale.setScalar(0.03 + ph * 0.05); w.material.opacity = on * Math.sin(ph * Math.PI) * 0.5; });
        // 压板平放在底座旁。压到纸面时板底贴纸，揭开后放回地上。
        const down = ease(clamp01(pr / 0.44)), away = ease(clamp01(fm / 0.48));
        const contact = SX.wordPose === 'pressed' ? 1 : down * (1 - away);
        SX.stackMesh.scale.y = 1 - 0.4 * down;
        SX.stackMesh.position.y = 0.015 * SX.stackMesh.scale.y;
        SX.pboard.position.set(-0.112 * (1 - contact),
          0.006 + contact * (0.02 + 0.03 * SX.stackMesh.scale.y) + 0.08 * Math.sin(Math.PI * contact), 0);
      }
      if (SX.caiSheet.parent) {          // 蔡伦手上的那张纸
        const tkk = tk('take'); if (tkk >= 0 && !SX.caiSheet.visible) SX.caiSheet.visible = true; if (SX.caiSheet.visible) { const g = tk('take') >= 0 ? back(clamp01(tkk / 0.5)) : 1; SX.caiSheet.scale.setScalar(Math.max(0.001, g)); }
        const pres = SX.cai.arms === 'present' ? 1 : 0; SX.caiPres = damp(SX.caiPres || 0, pres, 4, dt); const lt = tk('light'), lift = SX.wordPose === 'soft' ? 0 : SX.wordPose === 'light' ? 0.05 : lt >= 0 && lt < 1.6 ? Math.sin((lt / 1.6) * Math.PI) * 0.05 : 0; SX.caiSheet.position.set(Math.sin(t * 2) * lift * 0.2, (0.205 + SX.caiPres * 0.1) * 0.33 + lift, (0.165 + SX.caiPres * 0.06) * 0.33); SX.caiSheet.rotation.z = lift * 2 * Math.sin(t * 3);
        const so = tk('soft'), bend = SX.wordPose === 'soft' ? 1 : so >= 0 && so < 1.4 ? Math.sin((so / 1.4) * Math.PI) : 0; const pa = SX.caiSheetGeo.attributes.position, p0 = SX.caiSheetP0; for (let i = 0; i < pa.count; i++) { const y = p0[i * 3 + 1]; pa.setZ(i, (bend * 0.8 + lift * 1.2) * (y > 0 ? (y / 0.0475) ** 2 * 0.03 : 0) - lift * Math.sin(p0[i * 3] * 60 + t * 6) * 0.004); } pa.needsUpdate = true;
        for (const m of SX.dec4) m.opacity = vv('write4');
      }
      { const c = tk('coin'); if (SX.coin1.visible) { const k = clamp01(c / 0.5); SX.coin1.position.set(SX.C1.x, 0.12 * (1 - ease(k)), SX.C1.z); SX.coin1.rotation.set(k < 1 ? (1 - k) * 6 : 0, 0, 0); } }
      if (SX.emp.root.visible) { const n = tk('nod'); SX.emp.neck.rotation.x = n >= 0 && n < 1.2 ? Math.sin((n / 1.2) * Math.PI * 2) * 0.12 : 0; }
      // ── 第 5 段
      if (SX.scr.g.visible) { const K = vv('scr'); SX.scr.list.forEach((p, i) => { const k = clamp01(K * 1.5 - i * 0.03); E4.set(0, 0, Math.PI / 2); Q4.setFromEuler(E4); P4.copy(p); P4.y += (1 - k) * 0.05; S4.setScalar(k > 0.02 ? 1 : 0.001); M4.compose(P4, Q4, S4); SX.scr.im.setMatrixAt(i, M4); }); SX.scr.im.instanceMatrix.needsUpdate = true; if (VT.scr === 0 && K < 0.01) SX.scr.g.visible = false; }
      { const nb = tk('nb'), rt = tk('route'); SX.rib[0].m.geometry.setDrawRange(0, Math.floor(SX.rib[0].n * clamp01(rt / 2.3)) * 6); SX.rib.slice(1).forEach((r) => { r.m.geometry.setDrawRange(0, Math.floor(r.n * clamp01(nb / 1.2)) * 6); });
        if (SX.trav.im.visible) { for (let i = 0; i < SX.trav.N; i++) { let p, s = 1; if (i < 3) { const k = clamp01(nb / 1.2); p = SX.nbR[i % 2].getPointAt(Math.min(0.999, ease(k))); p.y = 0.03 + Math.sin(k * Math.PI) * 0.05; if (i === 2) { p = SX.route.getPointAt(0.001); p.y = 0.012; } if (nb < 0) { p = SX.route.getPointAt(0.001); p.x += 0.05; p.z += 0.05; p.y = 0.004 + i * 0.002; } } else { const j = i - 3, k = clamp01((rt - j * 0.12) / 2.3); p = SX.route.getPointAt(Math.min(0.999, ease(k))); p.y = 0.03 + Math.abs(Math.sin(k * Math.PI * 4)) * 0.035; if (rt < j * 0.12) { p = SX.route.getPointAt(0.001); p.x += 0.05; p.z += 0.05; p.y = 0.004 + i * 0.002; } } const rest = p.y < 0.03; E4.set(rest ? 0 : Math.sin(t * 5 + i) * 0.3, rest ? i * 0.25 : t * 0.5 + i, 0); Q4.setFromEuler(E4); S4.setScalar(s); M4.compose(p, Q4, S4); SX.trav.im.setMatrixAt(i, M4); } SX.trav.im.instanceMatrix.needsUpdate = true; } }
      if (SX.printG.g.visible) {
        // 印版从纸旁提起盖印，再落回图面；底面的墨层刚好接触纸面。
        const sp = tk('stamp'), contact = ease(clamp01(sp / 0.4)) * (1 - ease(clamp01((sp - 0.7) / 0.45)));
        SX.blockP.position.set(-0.104 * (1 - contact),
          0.0165 + contact * 0.042 + 0.07 * Math.sin(Math.PI * contact), 0);
        for (const m of SX.dec5) m.opacity = sp >= 0.4 ? 1 : 0;
      }
      if (SX.bk.g.visible) {
        const K = vv('bk');
        SX.bk.list.forEach((b, i) => {
          const fall = ease(clamp01((K * 1.35 - i / SX.bk.list.length) * 6));
          const book = SX.bk.items[i];
          book.position.copy(b.p);
          book.position.y += (1 - fall) * 0.055;
          book.rotation.y = b.ry;
          book.scale.setScalar(fall);
          book.visible = fall > 0;
        });
        SX.know.material.opacity = vv('know') * 0.55 * (0.9 + Math.sin(t * 2) * 0.1);
        if (vv('know') > 0.3 && Math.random() < 0.3) {
          const spark = SX.bk.g.position.clone().add(new V3((Math.random() - 0.5) * 0.3, 0.08 + Math.random() * 0.1, 0));
          emit(spark, new THREE.Color(0xffe2a0), 1);
        }
        if (VT.bk === 0 && K < 0.01) SX.bk.g.visible = false;
      }
    };
    // 同一短句中名词和动作共享最晚停点。暂停时保住选词的姿态，播放或跳转重新跟随时间线。
    const LESSON_VIZ = (name) => {
      if (name || S.mode !== 'freeze' || SX.wordPose !== 'magazines' || WC.live?.p !== 9) SX.wordPose = name;
      if (name === 'magazines') {
        for (const cover of SX.magP) { cover.visible = true; cover.scale.setScalar(1); }
        hlEnt('magazines', WC.col, 'noun');
      }
    };
    const LESSON_ENTS = () => {
      if (!SX.mat2) return {};
      const materials = Object.fromEntries(Object.entries(SX.mat2).map(([name, obj]) => [name, [obj.o]]));
      const media = [...SX.books.items, ...SX.newsP, ...SX.magP];
      return {
        ...materials, materials: Object.values(materials).flat(), ink: SX.dec2Meshes,
        room: [CUR === 'p1' ? SX.room1.g : SX.room2.g], emptyRacks: [SX.shelf.g, SX.news.g, SX.mags.g],
        media, books: SX.books.items, newspapers: SX.newsP, magazines: SX.magP,
        pressing: [SX.pboard, SX.stackMesh], workArea: [SX.bench.g, SX.yard.g], paper: CUR === 'p1' ? [SX.bigSheet, SX.roll] : [SX.trav.im], info: [SX.info.im], city: [SX.sky.g],
        jute: [SX.jute.g], early: [SX.earlyM], fibres2: SX.fib.children, scribe: [SX.scribe.root], heap: [SX.heap.g], coins: [SX.coins.g],
        emperor: [SX.emp.root], cailun: [SX.cai.root], palace: [SX.hall.g], trials: SX.trials.map(t => t.p),
        tree: SX.treeParts, peel: [SX.peel], clothes: [SX.garment, SX.sleeves],
        bark: [SX.fill3[0]], plants: [SX.fill3[1]], rags: [SX.fill3[2]], idea: [SX.idea], writing3: [SX.ideaText],
        ingredients: [...SX.fly, ...SX.fill3], water: [SX.water], boil: SX.bub,
        lump: [SX.lump], bits: SX.bits, vatMix: [SX.vatW], pulp: [SX.vatW], vatWater: tk('pour') >= 0 ? [] : [SX.vatW],
        poured: [SX.stream, ...SX.drips], slats: [SX.screenParts[4]], screen: SX.screenParts.slice(0, SX.fibre.visible ? 4 : 5), fibre: [SX.fibre], wet: SX.wet, stack: [SX.stackMesh],
        workers: SX.workers.map(p => p.root), sheet: [SX.caiSheet], coin: [SX.coin1],
        map: [SX.map5.g], china: [SX.lm.china.g], scrolls: [SX.scr.g], civs: [SX.lm.arab.g, SX.lm.europe.g, SX.lm.korea.g, SX.lm.japan.g],
        neighbours: [SX.lm.japan.g, SX.lm.korea.g], arab: [SX.lm.arab.g], europe: [SX.lm.europe.g],
        route: [SX.trav.im], printPair: [SX.blockP, SX.prSheet], printed: [SX.prSheet], printing: [SX.blockP], stacks: SX.bk.items.slice().reverse(),
      };
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
