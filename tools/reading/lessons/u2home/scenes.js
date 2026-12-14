    // ── 回家过年（八上 Unit 2 Section B）：一个连着的冬天小世界，换段时用不着的沉回书里、人一个个退场，要的留着
    //   1 城里的家：窗边挂起红灯笼（快过年了）；文文指着地上长出来的海南小岛；爸爸笑着摇头，小岛沉下去，长出一座雪里的小屋（妈妈的老家）。
    //   2 雪地：天没亮站在站台上；火车从右边的山里开出来，一家人上车，钻进左边的山；站台的钟走过五个多小时（五格变红）；汽车从山里开出来，沿雪路开进村；
    //     路的尽头外公和小表弟在寒风里等；一家人快步走过去。
    //   3 屋里：外公拉着沉重的行李进门；妈妈张开手：又到家了（灯笼亮起来）；外婆、姨妈、舅舅在灶台后炒菜、切菜、揭蒸笼，转过来高兴地看着我们；爸爸妈妈去灶台帮忙。
    //   4 同一间屋：外婆喊外公拿零食；外公从柜子上拿来一盒糖给文文；她分给表弟；讲学校的事（地上长出一座小学校，红旗升起来）；饭好了，圆桌长出来；文文举手。
    //   5 圆桌：文文绕着桌子摆碗筷；一家人坐下，一盘盘菜长出来、冒热气；妈妈尝一口：家的味道；舅舅站起来讲笑话，大家笑成一团。
    //   6 屋外雪地：天黑天亮几回（几天以后）；要走了，外婆握着文文的手问；妈妈点头，眼里含着泪。
    const LESSON_PHRASE = 0.52;
    const SX = { pops: new Set(), walks: [], all: [], hideAfter: null };
    const popIn = (F, d = 0) => { F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; if (F.pop) F.pop.t = 1; SX.pops.add(F); };          // 人长出来：从脚下弹起来
    const popOut = (F, d = 0) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / 0.4, out: true }; F.sxWalk = null; if (F.pop) F.pop.t = -1; SX.pops.add(F); };          // 人退场：缩回去
    const walkTo = (F, to, dur = 1.6, d = 0, yaw = null, then = null, spd = 9) => { F.root.visible = true; F.sxWalk = { t: -d / dur, dur, from: F.root.position.clone().setY(0), to: to.clone().setY(0), yaw, then, spd }; if (!SX.walks.includes(F)) SX.walks.push(F); };
    const faceTo = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.sxYaw = null; };
    const turnTo = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };          // 慢慢转过去
    const yawTo = (F, x, z) => Math.atan2(x - F.root.position.x, z - F.root.position.z);
    const put = (F, x, z, yaw, d = 0, spd = 1) => {          // 到这一段的位置：在台上的走过去（坐着的先站起来），不在的就地长出来
      const to = new V3(x, 0, z);
      if (F.root.visible && !(F.sxPop && F.sxPop.out)) { const dist = F.root.position.clone().setY(0).distanceTo(to), up = F.sit > 0.05 ? 0.45 : 0; F.sitTo = 0; if (dist > 0.008) walkTo(F, to, Math.max(0.55, (dist * 4.2) / spd), d + up, yaw); else F.sxYaw = yaw; }
      else { F.sxWalk = null; F.root.position.copy(to); F.root.rotation.y = yaw; F.sxYaw = null; F.sit = F.sitTo = 0; popIn(F, d); }
    };
    const vis = (F) => F.root.visible && !(F.sxPop && F.sxPop.out);
    const head = (F, dy = 0.075) => toTH(F.head, 0, 0, 0).add(new V3(0, dy, 0));
    const mid = (a, b, dy = 0.09) => head(a, dy).lerp(head(b, dy), 0.5);
    const thPos = (obj, y = 0.2) => toTH(obj, 0, y, 0);
    const fol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));          // 追光跟着这个点
    const look = (key, fn, o) => { focus(key, o); if (fn) SP.follow = fol(fn); };          // 光照着谁：focus 管明暗，fn 给出光落在哪儿
    const gable = (W, D, H, mat) => { const sh = new THREE.Shape(); sh.moveTo(-D / 2, 0); sh.lineTo(D / 2, 0); sh.lineTo(0, H); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: W, bevelEnabled: false }); g.rotateY(Math.PI / 2); g.translate(-W / 2, 0, 0); return solid(new THREE.Mesh(g, mat)); };
    const bake = (g, skip = []) => {          // 一组不会动的小零件按材质合成一块（少画几次），会动的、要单独藏起来的跳过
      g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), by = new Map(), kill = [];
      g.traverse((o) => { if (!o.isMesh || o.isInstancedMesh || o.isSprite || o.userData.pick || !o.visible || Array.isArray(o.material) || skip.includes(o)) return; for (let q = o.parent; q && q !== g; q = q.parent) if (skip.includes(q) || !q.visible) return; const geo = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()); if (!geo.attributes.uv || !geo.attributes.normal) return; geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)); if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push({ geo, cast: o.castShadow, ro: o.renderOrder, no: o.userData.noOutline }); kill.push(o); });
      for (const o of kill) o.parent.remove(o);
      for (const [m, L] of by) { const n = L.reduce((a, x) => a + x.geo.attributes.position.count, 0), P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let k = 0; for (const { geo } of L) { P.set(geo.attributes.position.array, k * 3); N.set(geo.attributes.normal.array, k * 3); U.set(geo.attributes.uv.array, k * 2); k += geo.attributes.position.count; geo.dispose(); } const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(P, 3)); bg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); bg.setAttribute('uv', new THREE.BufferAttribute(U, 2)); const mm = mesh(bg, m, g); mm.castShadow = L.some((x) => x.cast); mm.renderOrder = Math.max(...L.map((x) => x.ro)); if (L.every((x) => x.no)) mm.userData.noOutline = true; }
      return g;
    };
    const noPick = (o) => { o.traverse((m) => { m.raycast = () => {}; m.userData.noFrame = true; }); return o; };
    // ── 贴图：雪地、灰砖、瓦、对联、福、窗花、灯笼、钟面、雪路
    const soft = canvasTex(64, 64, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const snowTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#f3f5f7'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = 214 + ((i * 37) % 36); x.fillStyle = `rgba(${v - 8},${v - 3},${v + 6},${0.18 + ((i * 13) % 10) * 0.03})`; x.beginPath(); x.ellipse((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 4), 0.8 + ((i >> 2) % 3) * 0.6, 0, 0, 7); x.fill(); } }, [3, 2]);
    const brickT = (bg, a, b, rep) => canvasTex(256, 256, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); const bh = 16, bw = 42; for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) { const ox = (r % 2) * bw / 2, k = ((r * 7 + c * 13) % 5) / 4; x.fillStyle = `rgb(${Math.round(a[0] + (b[0] - a[0]) * k)},${Math.round(a[1] + (b[1] - a[1]) * k)},${Math.round(a[2] + (b[2] - a[2]) * k)})`; x.fillRect(c * bw + ox + 1.6, r * bh + 1.6, bw - 3.2, bh - 3.2); } }, rep);
    const tileFloorTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#77736d'; x.fillRect(0, 0, w, h); const n = 8, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 150 + ((i * 5 + j * 11) % 7) * 6; x.fillStyle = `rgb(${v},${v - 3},${v - 8})`; x.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3); } }, [4, 3]);
    const tileRoofTex = canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#5b6168'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = 'rgba(30,34,40,0.55)'; x.fillRect(i * 16, 0, 3, h); x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(i * 16 + 6, 0, 4, h); } }, [6, 1]);
    const redPaper = (w, h, draw) => canvasTex(w, h, (x) => { x.fillStyle = '#c3232b'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(232,194,90,0.85)'; x.lineWidth = 3; x.strokeRect(5, 5, w - 10, h - 10); draw(x); });
    const vText = (txt) => redPaper(64, 320, (x) => { x.fillStyle = '#ecc65c'; x.font = 'bold 50px "Songti SC", "STSong", serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; [...txt].forEach((c, i) => x.fillText(c, 32, 36 + i * 62)); });
    const coupL = vText('春回大地暖'), coupR = vText('福满万家欢');
    const bannerTex = canvasTex(256, 64, (x, w, h) => { x.fillStyle = '#c3232b'; x.fillRect(0, 0, w, h); x.fillStyle = '#ecc65c'; x.font = 'bold 44px "Songti SC", "STSong", serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('辞旧迎新', w / 2, h / 2 + 2); });
    const fuTex = canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#c3232b'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(232,194,90,0.9)'; x.lineWidth = 4; x.strokeRect(8, 8, w - 16, h - 16); x.save(); x.translate(w / 2, h / 2); x.rotate(Math.PI / 4); x.fillStyle = '#1d1414'; x.font = 'bold 76px "Songti SC", "STSong", serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('福', 0, 4); x.restore(); });
    const cutTex = canvasTex(128, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#c3232b'; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; x.beginPath(); x.ellipse(64 + Math.cos(a) * 34, 64 + Math.sin(a) * 34, 12, 6, a, 0, 7); x.fill(); x.beginPath(); x.arc(64 + Math.cos(a + 0.39) * 50, 64 + Math.sin(a + 0.39) * 50, 4, 0, 7); x.fill(); } x.beginPath(); x.arc(64, 64, 14, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over'; x.fillStyle = '#c3232b'; x.beginPath(); x.arc(64, 64, 7, 0, 7); x.fill(); });          // 窗花：一张红纸剪的团花
    const lanTex = canvasTex(128, 64, (x, w, h) => { x.fillStyle = '#c8242c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(110,10,16,0.45)'; x.fillRect(i * (w / 12), 0, 2.4, h); } x.fillStyle = '#e8b84a'; x.fillRect(0, 0, w, 5); x.fillRect(0, h - 5, w, 5); });
    const clockTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#f7f5ee'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.strokeStyle = '#2a2a2e'; x.lineWidth = 10; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.stroke(); x.fillStyle = '#2a2a2e'; x.font = 'bold 30px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; x.fillText(String(i), 128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); } for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, r0 = i % 5 ? 108 : 102; x.lineWidth = i % 5 ? 2 : 4; x.beginPath(); x.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0); x.lineTo(128 + Math.cos(a) * 114, 128 + Math.sin(a) * 114); x.stroke(); } });
    const roadTex = canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#9e978c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(${70 + (i % 40)},${66 + (i % 36)},${60 + (i % 30)},0.25)`; x.fillRect((i * 37.3) % w, (i * 53.7) % h, 1.5, 3); } x.fillStyle = 'rgba(70,64,56,0.35)'; x.fillRect(16, 0, 7, h); x.fillRect(w - 23, 0, 7, h); const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(245,247,250,1)'); g.addColorStop(0.16, 'rgba(245,247,250,0)'); g.addColorStop(0.84, 'rgba(245,247,250,0)'); g.addColorStop(1, 'rgba(245,247,250,1)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }, [1, 6]);
    // ── 材质
    const lanM = new THREE.MeshStandardMaterial({ map: lanTex, roughness: 0.5, emissive: 0xff4a28, emissiveIntensity: 0.15 }); lanM.userData.base = new THREE.Color(1, 1, 1);          // 灯笼：天一暗、一到家就亮
    const goldM = envM(0xd6a840, 0.35, { metalness: 0.5 }), redM = M(0xbd232b, 0.6);
    const lantern = (parent, x, y, z, s = 1) => { const g = joint(parent, x, y, z); g.scale.setScalar(s); mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.03, 4), goldM, g, 0, 0.015, 0); const b = mesh(new THREE.SphereGeometry(0.03, 20, 14), lanM, g, 0, -0.03, 0); b.scale.set(1, 0.86, 1); mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.008, 14), goldM, g, 0, -0.004, 0); mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.008, 14), goldM, g, 0, -0.056, 0); mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.03, 6), goldM, g, 0, -0.075, 0); return g; };          // 红灯笼：金色的顶和底、一束穗子
    const PQM = new Map(), paperQuad = (parent, tex, w, h, x, y, z, ry = 0) => { if (!PQM.has(tex)) PQM.set(tex, envM(0xffffff, 0.8, { map: tex, transparent: !!tex.isCut, alphaTest: tex.isCut ? 0.4 : 0 })); const m = mesh(new THREE.PlaneGeometry(w, h), PQM.get(tex), parent, x, y, z); m.rotation.y = ry; m.castShadow = false; return m; };
    cutTex.isCut = true;
    const houseExt = (o = {}) => {          // 村里的砖瓦房：灰砖墙、瓦屋顶上一层雪、红门、两边对联、门上福字、两扇贴窗花的窗、屋檐下一对红灯笼
      const g = new THREE.Group(), W = 0.4, D = 0.2, H = 0.16, fz = D / 2;
      const wall = envM(0xe2ddd4, 0.9, { map: brickT('#8a857d', [176, 171, 163], [196, 190, 181], [3, 1.4]) }), roofM = envM(0xffffff, 0.75, { map: tileRoofTex }), snowM = envM(0xf7f9fb, 0.95), dark = envM(0x3b3431, 0.7), paper = envM(0xf3ecdc, 0.9), stone = envM(0xb8b2a8, 0.9);
      mesh(new THREE.BoxGeometry(W, H, D), wall, g, 0, H / 2, 0);
      const RH = 0.085, RD = D + 0.07, r = gable(W + 0.05, RD, RH, roofM); r.position.y = H; g.add(r);
      const sl = Math.atan2(RH, RD / 2), sLen = Math.hypot(RH, RD / 2); for (const s of [-1, 1]) { const sb = mesh(new THREE.BoxGeometry(W + 0.054, 0.009, sLen * 0.96), snowM, g, 0, H + RH / 2 + 0.006, (s * RD) / 4); sb.rotation.x = s * sl; }          // 屋顶上的雪
      mesh(new THREE.BoxGeometry(0.032, 0.06, 0.032), wall, g, 0.12, H + 0.07, -0.05); mesh(new THREE.BoxGeometry(0.038, 0.008, 0.038), snowM, g, 0.12, H + 0.102, -0.05);          // 烟囱
      const door = envM(0x9a2026, 0.55);
      mesh(new THREE.BoxGeometry(0.08, 0.118, 0.006), door, g, 0, 0.059, fz + 0.003); mesh(new THREE.BoxGeometry(0.003, 0.118, 0.007), dark, g, 0, 0.059, fz + 0.004); mesh(new THREE.BoxGeometry(0.096, 0.008, 0.012), dark, g, 0, 0.122, fz + 0.004);
      for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.0045, 8, 6), goldM, g, s * 0.01, 0.06, fz + 0.007);
      paperQuad(g, coupL, 0.019, 0.1, -0.06, 0.062, fz + 0.0035); paperQuad(g, coupR, 0.019, 0.1, 0.06, 0.062, fz + 0.0035); paperQuad(g, bannerTex, 0.08, 0.02, 0, 0.138, fz + 0.0035);          // 对联、横批
      { const fu = paperQuad(g, fuTex, 0.026, 0.026, 0, 0.078, fz + 0.0068); fu.rotation.z = Math.PI / 4; }
      for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.08, 0.066, 0.006), dark, g, s * 0.135, 0.088, fz + 0.003); mesh(new THREE.PlaneGeometry(0.068, 0.054), paper, g, s * 0.135, 0.088, fz + 0.0065).castShadow = false; for (const dx of [-0.017, 0.017]) mesh(new THREE.BoxGeometry(0.003, 0.054, 0.003), dark, g, s * 0.135 + dx, 0.088, fz + 0.007); mesh(new THREE.BoxGeometry(0.068, 0.003, 0.003), dark, g, s * 0.135, 0.088, fz + 0.007); paperQuad(g, cutTex, 0.026, 0.026, s * 0.135, 0.088, fz + 0.0085); }          // 窗：木格子、窗纸、窗花
      mesh(new THREE.BoxGeometry(0.11, 0.012, 0.03), stone, g, 0, 0.006, fz + 0.015);          // 门前的石阶
      if (o.lanterns !== false) for (const s of [-1, 1]) lantern(g, s * 0.072, H - 0.004, fz + 0.026, 0.85);
      return g;
    };
    const CFM = {}; const conifer = (s = 1) => { const g = new THREE.Group(), trunk = (CFM.t ??= envM(0x5a4636, 0.9)), leaf = (CFM.l ??= envM(0x3f5a48, 0.85)), snw = (CFM.s ??= envM(0xf6f8fa, 0.95)); g.scale.setScalar(s); mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.05, 6), trunk, g, 0, 0.025, 0); [[0.065, 0.08, 0.05], [0.05, 0.07, 0.1], [0.034, 0.06, 0.145]].forEach(([r, h, y]) => { mesh(new THREE.ConeGeometry(r, h, 9), leaf, g, 0, y + h / 2 - 0.01, 0); mesh(new THREE.ConeGeometry(r * 0.62, h * 0.45, 9), snw, g, 0, y + h - 0.012, 0); }); return g; };          // 雪里的松树：三层，每层顶上压着雪
    const mountain = () => { const g = new THREE.Group(), rock = envM(0x7f7a74, 0.95, { flatShading: true }), snw = envM(0xf5f7fa, 0.95, { flatShading: true }); const bump = (geo) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), n = 1 + 0.06 * Math.sin(a * 5 + 0.7) * Math.min(1, y * 8) + 0.03 * Math.sin(a * 11) * Math.min(1, y * 8); p.setXYZ(i, x * n, y, z * n); } geo.computeVertexNormals(); return geo; }; mesh(bump(lathe([[0.19, 0], [0.187, 0.05], [0.176, 0.13], [0.148, 0.21], [0.104, 0.29], [0.052, 0.37], [0.01, 0.425], [0, 0.428]], 13)), rock, g); mesh(bump(lathe([[0.13, 0.25], [0.108, 0.29], [0.058, 0.37], [0.013, 0.427], [0, 0.432]], 13)), snw, g); return g; };          // 山：石头的山身、雪顶（火车、汽车从山肚子里出来）
    const portal = () => { const g = new THREE.Group(), st = envM(0x9a948a, 0.9), dk = M(0x111214, 0.9); mesh(new THREE.BoxGeometry(0.02, 0.16, 0.15), st, g, 0, 0.08, 0); const sh = new THREE.Shape(); sh.moveTo(-0.055, 0); sh.lineTo(0.055, 0); sh.lineTo(0.055, 0.09); sh.absarc(0, 0.09, 0.055, 0, Math.PI, false); sh.closePath(); const a = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: false, curveSegments: 14 }), dk, g, 0.0105, 0, 0); a.rotation.y = Math.PI / 2; return g; };          // 隧道口：石头门脸、黑洞洞的拱
    const SNOWC = new V3(), TC = new V3(0.12, 0, 0.15), SEAT_R = 0.2, TABLE_R = 0.125, TABLE_H = 0.13;
    const SEATA = [-90, -64.3, -38.6, -12.9, 12.9, 38.6, 64.3, 90].map((d) => (d * Math.PI) / 180);
    const seatAt = (k, r = SEAT_R) => new V3(TC.x + Math.sin(SEATA[k]) * r, 0, TC.z - Math.cos(SEATA[k]) * r);
    const TRAIN_Z = -0.25, PORT_R = 0.215, PORT_L = -0.215, CAR = 0.2;
    const ROAD = [[-0.4, -0.2], [-0.39, -0.06], [-0.32, 0.04], [-0.21, 0.1], [-0.09, 0.15], [0.04, 0.18], [0.15, 0.14], [0.22, 0.05], [0.24, -0.03]].map(([x, z]) => new V3(x, 0, z));
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);          // 关掉拆开的句子、点开的临时镜头之后：回到读的时候的那个取景
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 第一次开始读时取一次景；之后六段都是同一个取景
    const ensurePaper = () => {};
    // 用原骨架和头部比例建模，衣料沿骨架随走路、坐下和包饺子的动作一起弯曲。
    const winterFigure = (shape, H, o) => {
      const woman = shape === WOMAN;
      const mats = [];
      const mk = (c, rough = 0.88) => {
        const m = M(c, rough); m.userData.inkFg = true; mats.push(m); return m;
      };
      const coat = mk(o.coat), pants = mk(o.pants), skin = mk(0xe6bf9c, 0.62), hair = mk(o.hair, 0.92);
      const P = body(H, { shape, torso: coat, upper: coat, fore: coat,
        thigh: pants, shin: pants, foot: mk(0x1a1614, 0.45), skin }, woman ? 0.077 : 0.09);
      P.mats = mats; P.faceM.userData.inkFg = true; mats.push(P.faceM);
      const cap = hairCap(P, hair);
      cap.rotation.x = -0.46; cap.position.y += 0.007 * H; cap.scale.multiplyScalar(1.02);
      if (woman) mesh(new THREE.SphereGeometry(0.032 * H, 12, 10), hair, P.head, 0, 0.04 * H, -0.045 * H);
      for (const side of [-1, 1]) {
        const curl = mesh(new THREE.SphereGeometry((woman ? 0.018 : 0.022) * H, 10, 8), hair, P.head,
          side * 0.05 * H, (woman ? 0 : -0.01) * H, (woman ? 0.01 : -0.012) * H);
        curl.scale.set(woman ? 0.7 : 0.6, woman ? 1.2 : 1, woman ? 0.9 : 1);
      }

      // 压线略收进棉层，两节袖子在肘部相接，袖口停在手腕。
      const hem = o.hem ?? -0.07, radius = woman ? 0.092 : 0.099;
      const rings = [[0, hem], [radius * 0.91, hem], [radius, hem + 0.014]];
      const seams = o.quilt ? [0.035, 0.13, 0.22] : [];
      for (const y of seams) {
        rings.push([radius, y - 0.017], [radius * 0.93, y], [radius, y + 0.017]);
      }
      rings.push([radius, 0.26], [radius * 0.91, 0.282], [0.043, 0.313], [0.026, 0.322], [0, 0.322]);
      const profile = rings.map(([r, y]) => [r * H, y * H]);
      mesh(lathe(profile, 28), coat, P.spine).scale.z = 0.77;
      if (seams.length) {
        const stitch = mk(coat.color.clone().multiplyScalar(0.63));
        for (const y of seams) {
          const seam = mesh(lathe([[radius * 0.951 * H, (y - 0.004) * H],
            [radius * 0.951 * H, (y + 0.004) * H]], 28), stitch, P.spine);
          seam.scale.z = 0.77; seam.userData.noOutline = true;
        }
      }
      const binding = mk(o.trim);
      const placket = mesh(lathe(profile.slice(1, -1), 4, -0.065, 0.13), o.buttons ? coat : binding, P.spine);
      placket.scale.set(1.012, 1, 0.785); placket.userData.noOutline = true;
      if (o.buttons) for (const y of [0.014, 0.101, 0.188, 0.259]) {
        const button = mesh(new THREE.SphereGeometry(0.009 * H, 10, 6), binding, P.spine, 0, y * H, radius * 0.79 * H);
        button.scale.z = 0.48; button.userData.noOutline = true;
      }
      for (const i of [0, 1]) {
        P.sh[i].children[0].scale.set(1.45, 1, 1.4);
        P.el[i].children[0].scale.set(1.55, 1, 1.5);
        mesh(new THREE.CylinderGeometry(0.023 * H, 0.02 * H, 0.028 * H, 14), binding, P.el[i], 0, -0.141 * H);
        P.thigh[i].children[0].scale.set(1.07, 1, 1.12);
        P.shin[i].children[0].scale.set(1.16, 1, 1.14);
      }
      if (o.scarf != null) { const sm = mk(o.scarf); const sc = mesh(new THREE.TorusGeometry(0.028 * H, 0.011 * H, 8, 18), sm, P.spine, 0, 0.305 * H, 0.004 * H); sc.rotation.x = Math.PI / 2; sc.scale.set(1.05, 0.9, 1); const tl = (P.scarfT = joint(P.spine, -0.018 * H, 0.3 * H, 0.03 * H)); const b = mesh(new THREE.BoxGeometry(0.02 * H, 0.09 * H, 0.008 * H), sm, tl, 0, -0.045 * H, 0); b.rotation.z = 0.08; }
      if (o.knit != null) {
        const yarn = mk(o.knit);
        const hat = mesh(lathe([[0.065, 0.014], [0.067, 0.018], [0.068, 0.036], [0.065, 0.039],
          [0.061, 0.054], [0.05, 0.068], [0.029, 0.079], [0, 0.084]].map(([r, y]) => [r * H, y * H]), 24), yarn, P.head, 0, 0, -0.009 * H);
        hat.scale.z = 1.05;
        if (o.pom) {
          mesh(new THREE.SphereGeometry(0.02 * H, 10, 8), redM, P.head, 0, 0.088 * H, -0.008 * H);
          P.mats.push(redM);
        }
      }
      if (o.tail) { const tl = joint(P.head, 0, 0.03 * H, -0.05 * H); for (let i = 0; i < 4; i++) { const b = mesh(new THREE.SphereGeometry(0.017 * H * (1 - i * 0.15), 10, 8), hair, tl, 0, -i * 0.024 * H, -0.012 * H - i * 0.004 * H); b.scale.set(1, 1.4, 0.9); } mesh(new THREE.TorusGeometry(0.012 * H, 0.004 * H, 6, 12), redM, tl, 0, 0.006 * H, -0.01 * H).rotation.x = Math.PI / 2; }          // 文文的马尾，红头绳
      if (o.apron != null) {
        const cloth = mk(o.apron);
        cloth.transparent = true; cloth.depthWrite = false; cloth.opacity = 0; cloth.side = THREE.DoubleSide;
        // 围裙绕着棉衣裁，胸兜收窄，两侧绕到腰后，肩带搭在肩头。
        const panel = (rows, angle, arc) => {
          const g = lathe(rows.map(([r, y]) => [r * H, y * H]), 24, angle, arc);
          const m = mesh(g, cloth, P.spine); m.scale.z = 0.8; m.userData.noOutline = true;
          m.castShadow = false; m.renderOrder = 2;
        };
        panel([[radius + 0.012, -0.17], [radius + 0.008, 0.028], [radius + 0.005, 0.11]], -1.28, 2.56);
        panel([[radius + 0.006, 0.099], [radius + 0.006, 0.258]], -0.65, 1.3);
        panel([[radius + 0.006, 0.082], [radius + 0.006, 0.102]], 1.28, Math.PI * 2 - 2.56);
        for (const a of [-0.64, 0.46]) {
          panel([[radius + 0.006, 0.257], [radius * 0.95, 0.286], [0.049, 0.314]], a, 0.18);
        }
        P.apron = cloth; P.apronTo = 0;
      }
      return P;
    };
    // 眼睛和嘴原本与整张脸共用一张表情贴图。按原 UV 分出已有三角面，眨眼、表情和外形都沿用原图。
    const faceParts = (P) => {
      const patch = P.head.children.find((m) => m.material === P.faceM);
      const geo = patch.geometry, ids = geo.index.array, uv = geo.attributes.uv;
      const groups = { leftEye: [], rightEye: [], mouth: [], rest: [] };
      for (let i = 0; i < ids.length; i += 3) {
        const tri = [ids[i], ids[i + 1], ids[i + 2]];
        const x = tri.reduce((v, j) => v + uv.getX(j), 0) / 3;
        const y = tri.reduce((v, j) => v + uv.getY(j), 0) / 3;
        const eye = Math.abs(Math.abs(x - 0.5) - 0.117) < 0.062 && y > 0.51 && y < 0.67;
        const mouth = Math.abs(x - 0.5) < 0.105 && y > 0.17 && y < 0.37;
        groups[eye ? (x < 0.5 ? 'leftEye' : 'rightEye') : mouth ? 'mouth' : 'rest'].push(...tri);
      }
      const parts = {};
      for (const [key, indices] of Object.entries(groups)) {
        const piece = geo.clone();
        piece.setIndex(indices);
        const m = patch.clone(false);
        m.geometry = piece.toNonIndexed();
        piece.dispose();
        m.raycast = patch.raycast;
        P.head.add(m);
        parts[key] = m;
      }
      P.head.remove(patch);
      geo.dispose();
      return parts;
    };
    const person = (shape, H, o, role) => {
      const P = winterFigure(shape, H, o);
      P.role = role; P.sit = 0; P.sitTo = 0; P.lean0 = o.lean || 0; P.lean = 0; P.act = null; P.aw = 0; P.nod = -1; P.shake = -1; P.hop = 0; P.laugh = 0; P.laughTo = 0; P.seatH = o.seatH || 0.075;
      P.root.traverse((m) => { if (!m.isMesh) return; if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); if (m.geometry.boundingSphere.radius * Math.max(m.scale.x, m.scale.y, m.scale.z) < 0.045 * H) m.castShadow = false; });          // 小零件（鼻子、手、发髻、扣子）不投影子，省一遍画
      P.root.visible = false; TH.add(P.root); ACT[role].mats.push(...P.mats); pickBox(role, P.root, 0.11 * H / 0.33, H, 0.1 * H / 0.33, 0, H / 2, 0);
      return P;
    };
    // 碗底紧贴桌面，通用拾取盒的余量比这道缝大。只在碗筷命中时按实物表面确定前后。
    const protectPlaceSettings = () => {
      const down = SELF.pointer.down;
      SELF.pointer.down = (ray, event) => {
        if (CUR === 'p5' && !EXP.on && S.L.wcard && SX.table.g.visible) {
          const hit = ray.intersectObjects([SX.bowls, SX.chops], false)[0];
          if (hit) {
            const front = [];
            for (const g of [SX.tableBody, SX.food.g, ...SX.all.map((P) => P.root)]) {
              if (!shown(g)) continue;
              g.traverseVisible((m) => {
                if (m.isMesh && !m.userData.pick && m.material?.visible !== false) {
                  THREE.Mesh.prototype.raycast.call(m, ray, front);
                }
              });
            }
            if (!front.some((v) => v.distance < hit.distance)) {
              if (OV.tap || OV.sel) clearTap();
              return true;
            }
          }
        }
        return down(ray, event);
      };
    };
    const buildMore = () => {
      OBJ.ground.layers.disableAll();          // 六段都有自己的地面，介词淡化材质时不能让模板圆台与地板共面显出来。
      frameBox('stage', -0.02, 0.23, 0.0, 0.8, 0.41, 0.85, TH); frameBox('stageC', -0.02, 0.21, 0.09, 0.8, 0.45, 1.03, TH);          // 六段共用的取景：整个小世界是主体，书在它四周
      // 一家人
      SX.wen = person(WOMAN, 0.255, { coat: 0xc13738, trim: 0xebcbbb, pants: 0x344154, quilt: true, hair: 0x1a1412, scarf: 0xf1ece2, tail: true, seatH: 0.085 }, 'chopin');
      SX.mum = person(WOMAN, 0.33, { coat: 0x8095ab, trim: 0x3d526a, pants: 0x31394a, quilt: true, hem: -0.088, hair: 0x1c1512, scarf: 0x8a3a44, apron: 0xc5adb0 }, 'bal');
      SX.dad = person(MAN, 0.355, { coat: 0x34485c, hem: -0.045, trim: 0x82929e, pants: 0x505257, quilt: true, hair: 0x18130f, scarf: 0x6b7686, apron: 0x96a9b2 }, 'bal');
      SX.gpa = person(MAN, 0.33, { coat: 0x84705a, trim: 0x483b31, pants: 0x383a3d, buttons: true, hair: 0xd8d3ca, knit: 0x565352, lean: 0.12 }, 'bal');
      SX.gma = person(WOMAN, 0.31, { coat: 0x81546d, trim: 0xdbc4b0, pants: 0x46404b, buttons: true, hem: -0.10, hair: 0xcfc9c0, apron: 0x9fabb5 }, 'bal');
      SX.aunt = person(WOMAN, 0.32, { coat: 0x518480, hem: -0.043, trim: 0x315853, pants: 0x353b44, hair: 0x2a1d15, apron: 0xe4d7bd }, 'bal');
      SX.unc = person(MAN, 0.34, { coat: 0x575f45, trim: 0xadb29c, pants: 0x45494b, hair: 0x18130f, apron: 0x8f9aa9 }, 'bal');
      SX.cou = person(MAN, 0.2, { coat: 0x406d9a, trim: 0xb6c4ce, pants: 0x343a41, quilt: true, hair: 0x18130f, knit: 0xe9e3d6, pom: true, scarf: 0xd8b84a, seatH: 0.112 }, 'bal');
      SX.mumFace = faceParts(SX.mum); SX.dadFace = faceParts(SX.dad);
      SX.all = [SX.wen, SX.mum, SX.dad, SX.gpa, SX.gma, SX.aunt, SX.unc, SX.cou]; SX.cooks = [SX.gma, SX.aunt, SX.unc];
      for (const P of SX.all) setFace(P, 'smile');
      // 第 1 段：城里的家（木地板、带大窗的后墙、一截左墙、沙发）；快过年时挂起的灯笼和福字
      { const g = new THREE.Group(), floorM = envM(0xd9bb93, 0.75, { map: loadTex('parquet', 3.2, 2.4) }), wallM = envM(0xeee9df, 0.85), trim = envM(0xf7f3ea, 0.8), sky = envM(0xc9d8e6, 0.2, { emissive: 0xdde8f4, emissiveIntensity: 0.5 }), sofa = envM(0x8b96a3, 0.95), sofaD = envM(0x6f7a87, 0.95), W = 0.98, Dp = 0.74, Hh = 0.42, bz = -Dp / 2;
        mesh(new THREE.BoxGeometry(W, 0.012, Dp), floorM, g, 0, -0.006, 0);
        mesh(new THREE.BoxGeometry(W, Hh, 0.022), wallM, g, 0, Hh / 2, bz + 0.011); mesh(new THREE.BoxGeometry(W, 0.03, 0.03), trim, g, 0, 0.015, bz + 0.026);
        mesh(new THREE.BoxGeometry(0.022, Hh, Dp), wallM, g, -W / 2 + 0.011, Hh / 2, 0); mesh(new THREE.BoxGeometry(0.03, 0.03, Dp), trim, g, -W / 2 + 0.026, 0.015, 0);
        const wx = 0.16, ww = 0.4, wh = 0.25, wy = 0.11; mesh(new THREE.BoxGeometry(ww, wh, 0.004), sky, g, wx, wy + wh / 2, bz + 0.024); for (const sx of [-1, 0, 1]) mesh(new THREE.BoxGeometry(0.01, wh + 0.01, 0.014), trim, g, wx + (sx * ww) / 2, wy + wh / 2, bz + 0.028); for (const sy of [0, 1]) mesh(new THREE.BoxGeometry(ww + 0.01, 0.012, 0.014), trim, g, wx, wy + sy * wh, bz + 0.028); mesh(new THREE.BoxGeometry(ww + 0.05, 0.014, 0.04), trim, g, wx, wy - 0.004, bz + 0.032);          // 大窗
        { const sg = joint(g, -0.25, 0, bz + 0.07); mesh(new THREE.BoxGeometry(0.3, 0.05, 0.1), sofa, sg, 0, 0.035, 0); mesh(new THREE.BoxGeometry(0.3, 0.09, 0.03), sofaD, sg, 0, 0.085, -0.04); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.03, 0.075, 0.1), sofaD, sg, s * 0.15, 0.045, 0); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.13, 0.016, 0.075), sofa, sg, s * 0.068, 0.066, 0.006); }          // 沙发
        const fest = (SX.fest = joint(g, 0, 0, 0)); fest.scale.setScalar(0.001); fest.visible = false;
        lantern(fest, wx - ww / 2 + 0.035, wy + wh + 0.012, bz + 0.06, 1.15); lantern(fest, wx + ww / 2 - 0.035, wy + wh + 0.012, bz + 0.06, 1.15); pickBox('folk', fest, 0.46, 0.14, 0.06, wx, wy + wh - 0.04, bz + 0.06);
        { const fu = paperQuad(fest, fuTex, 0.07, 0.07, -0.18, 0.29, bz + 0.0235); fu.rotation.z = Math.PI / 4; }
        SX.apt = piece(bake(g, [SX.fest]), 0, 0, false); }
      // 第 1 段：海南小岛（海、沙滩、两棵椰子树）；妈妈的老家（雪地上的小屋、两棵松）
      { const g = new THREE.Group(), sea = envM(0x7cc4d8, 0.3), sand = envM(0xe9d6a0, 0.9), trunk = envM(0x8a6a48, 0.85), leaf = envM(0x4f8a52, 0.8);
        mesh(new THREE.CylinderGeometry(0.12, 0.125, 0.014, 40), sea, g, 0, 0.007, 0); const sd = mesh(new THREE.SphereGeometry(0.085, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), sand, g, 0.0, 0.01, 0.0); sd.scale.set(1, 0.32, 0.8);
        for (const [x, z, h, lean] of [[-0.03, -0.01, 0.13, -0.25], [0.035, 0.02, 0.1, 0.3]]) { const tg = joint(g, x, 0.025, z); tg.rotation.z = lean; for (let i = 0; i < 4; i++) { const sg = mesh(new THREE.CylinderGeometry(0.0055 - i * 0.0006, 0.0065 - i * 0.0006, h / 4, 7), trunk, tg, Math.sin(i * 0.5) * 0.006, (i + 0.5) * (h / 4), 0); sg.rotation.z = -lean * 0.15 * i; } const top = joint(tg, 0.008, h, 0); for (let k = 0; k < 7; k++) { const th = (k / 7) * Math.PI * 2 + x * 9, lf = mesh(new THREE.SphereGeometry(1, 12, 6), leaf, top, Math.cos(th) * 0.03, -0.008, -Math.sin(th) * 0.03); lf.scale.set(0.036, 0.0045, 0.011); lf.rotation.set(0, th, -0.5, 'YXZ'); } }          // 椰子叶：长长的叶片往四面垂下来
        SX.island = piece(bake(g), 0.27, 0.13, false); pickBox('folk', g, 0.24, 0.16, 0.24, 0, 0.08, 0); }
      { const g = new THREE.Group(), snw = envM(0xf5f7f9, 0.95); mesh(new THREE.CylinderGeometry(0.13, 0.135, 0.014, 40), snw, g, 0, 0.007, 0); const h = houseExt(); h.scale.setScalar(0.48); h.position.set(0.0, 0.014, -0.02); g.add(h); for (const [x, z, s] of [[-0.1, -0.06, 0.5], [0.105, -0.05, 0.42]]) { const t = conifer(s); t.position.set(x, 0.014, z); g.add(t); }
        SX.homeM = piece(bake(g), -0.2, 0.15, false); pickBox('folk', g, 0.26, 0.16, 0.26, 0, 0.08, 0); }
      // 第 2、6 段：雪地（一条雪路从左边的山里出来、弯到村口）
      { const g = new THREE.Group(); mesh(new THREE.BoxGeometry(0.98, 0.012, 0.74), envM(0xffffff, 0.95, { map: snowTex }), g, 0, -0.006, 0);
        SX.roadC = new THREE.CatmullRomCurve3(ROAD); const N = 140, half = 0.042, pos = [], uv = [], idx = [];
        for (let i = 0; i <= N; i++) { const u = i / N, p = SX.roadC.getPointAt(u), tg = SX.roadC.getTangentAt(u), l = Math.hypot(tg.x, tg.z) || 1, nx = -tg.z / l, nz = tg.x / l; pos.push(p.x + nx * half, 0.0025, p.z + nz * half, p.x - nx * half, 0.0025, p.z - nz * half); uv.push(0, u * 6, 1, u * 6); }
        for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
        // 每十个截面保留一段真实路面，弯道外的雪地不会落进整条路的包围盒。
        SX.roadParts = [];
        const surface = envM(0xffffff, 0.92, { map: roadTex, side: THREE.DoubleSide });
        for (let i = 0; i < N; i += 10) {
          const rg = new THREE.BufferGeometry(), first = i * 2, last = (i + 11) * 2;
          rg.setAttribute('position', new THREE.Float32BufferAttribute(pos.slice(first * 3, last * 3), 3));
          rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv.slice(first * 2, last * 2), 2));
          rg.setIndex(idx.slice(i * 6, (i + 10) * 6).map((j) => j - first));
          rg.computeVertexNormals();
          const part = new THREE.Mesh(rg, surface);
          part.receiveShadow = true; part.userData.noFrame = true; part.userData.noOutline = true;
          g.add(part); SX.roadParts.push(part);
        }
        SX.roadN = N; SX.roadK = 0; SX.roadTo = 0;
        SX.snow = piece(g, 0, 0, false); }
      SX.mtnL = piece(mountain(), -0.4, -0.25, false); SX.mtnR = piece(mountain(), 0.4, -0.25, false); SX.mtnR.g.rotation.y = Math.PI;
      for (const m of [SX.mtnL, SX.mtnR]) { const p = portal(); p.position.set(0.181, 0, 0); m.g.add(p); } { const p = portal(); p.position.set(0.0, 0, 0.181); p.rotation.y = -Math.PI / 2; SX.mtnL.g.add(p); }          // 两座山各一个火车隧道口，左边的山朝前还有一个公路隧道口
      { const g = new THREE.Group(), rail = envM(0x5d6168, 0.4, { metalness: 0.4 }), slp = envM(0x6b5a4a, 0.9); for (const dz of [-0.026, 0.026]) mesh(new THREE.BoxGeometry(0.98, 0.008, 0.005), rail, g, 0, 0.012, dz); const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.014, 0.008, 0.082), slp, 34); const m4 = new THREE.Matrix4(); for (let i = 0; i < 34; i++) im.setMatrixAt(i, m4.makeTranslation(-0.48 + i * 0.029, 0.004, 0)); im.castShadow = im.receiveShadow = true; im.raycast = () => {}; im.userData.noFrame = true; g.add(im); SX.track = piece(g, 0, TRAIN_Z, false); }
      { const g = new THREE.Group(), con = envM(0xc9c5bd, 0.9), yel = envM(0xd9b23a, 0.7), post = envM(0x4a4e55, 0.5);
        mesh(new THREE.BoxGeometry(0.46, 0.008, 0.11), con, g, -0.03, 0.004, 0); mesh(new THREE.BoxGeometry(0.46, 0.0015, 0.008), yel, g, -0.03, 0.0088, -0.045);
        const cl = (SX.clockG = joint(g, 0.22, 0, 0.0)); mesh(new THREE.CylinderGeometry(0.005, 0.006, 0.2, 8), post, cl, 0, 0.1, 0); mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.014, 32), post, cl, 0, 0.245, 0).rotation.x = Math.PI / 2; cl.scale.setScalar(1.25); cl.position.x = 0.2;
        const face = mesh(new THREE.CircleGeometry(0.052, 40), envM(0xffffff, 0.6, { map: clockTex }), cl, 0, 0.245, 0.0075); face.castShadow = false;
        SX.sectors = []; const secM = new THREE.MeshBasicMaterial({ color: 0xd8333a, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false });
        for (let k = 0; k < 6; k++) { const len = k < 5 ? Math.PI / 6 : Math.PI / 18, st = Math.PI / 2 - (7 + k + (k < 5 ? 1 : 1 / 3)) * (Math.PI / 6); const s = new THREE.Mesh(new THREE.CircleGeometry(0.04, 12, st, len), secM.clone()); s.position.set(0, 0.245, 0.0082); s.material.opacity = 0; s.raycast = () => {}; s.userData.noFrame = true; cl.add(s); SX.sectors.push(s); }          // 走过的每一个小时染红一格：五格整的、再多一点
        const hm = envM(0x1d1d22, 0.5); SX.hourH = joint(cl, 0, 0.245, 0.0095); mesh(new THREE.BoxGeometry(0.006, 0.03, 0.002), hm, SX.hourH, 0, 0.013, 0); SX.minH = joint(cl, 0, 0.245, 0.0105); mesh(new THREE.BoxGeometry(0.004, 0.044, 0.002), hm, SX.minH, 0, 0.019, 0); mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.004, 10), hm, cl, 0, 0.245, 0.011).rotation.x = Math.PI / 2;
        SX.plat = piece(bake(g, [SX.clockG]), 0, -0.12, false); pickBox('folk', cl, 0.12, 0.3, 0.05, 0, 0.18, 0); SX.clockK = 0; SX.clockTo = 0; }
      // 火车（白车身、红腰线）、乡村汽车
      { const body = envM(0xf1f1ec, 0.45), red = envM(0xc4262e, 0.55), win = envM(0x26303c, 0.25), dk = envM(0x1c1d20, 0.6);
        const car = (nose) => { const c = new THREE.Group(), L = CAR, Hh = 0.12, Wd2 = 0.092; if (nose) { const sh = new THREE.Shape(); sh.moveTo(-L / 2, 0.02); sh.lineTo(L / 2, 0.02); sh.lineTo(L / 2, Hh); sh.lineTo(-L / 2 + 0.07, Hh); sh.quadraticCurveTo(-L / 2 + 0.01, Hh - 0.01, -L / 2, 0.045); sh.closePath(); const gg = new THREE.ExtrudeGeometry(sh, { depth: Wd2, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2, curveSegments: 10 }); gg.translate(0, 0, -Wd2 / 2); mesh(gg, body, c); const ws = mesh(new THREE.BoxGeometry(0.05, 0.004, Wd2 * 0.86), win, c, -L / 2 + 0.035, Hh - 0.024, 0); ws.rotation.z = 0.62; } else mesh(new THREE.BoxGeometry(L, Hh - 0.02, Wd2), body, c, 0, 0.02 + (Hh - 0.02) / 2, 0);
          mesh(new THREE.BoxGeometry(nose ? L - 0.07 : L - 0.01, 0.024, Wd2 + 0.016), win, c, nose ? 0.035 : 0, 0.083, 0); mesh(new THREE.BoxGeometry(nose ? L - 0.016 : L - 0.004, 0.009, Wd2 + 0.018), red, c, nose ? 0.006 : 0, 0.055, 0);
          for (const dx of [-0.065, 0.065]) mesh(new THREE.BoxGeometry(0.05, 0.016, Wd2 - 0.012), dk, c, dx, 0.016, 0); return bake(c); };
        SX.train = joint(TH, 0, 0.012, TRAIN_Z); SX.cars = [car(true), car(false)]; SX.cars.forEach((c, i) => { c.position.x = i * (CAR + 0.006); SX.train.add(c); }); SX.train.visible = false; noPick(SX.train); pickBox('folk', SX.train, 0.42, 0.14, 0.1, 0.1, 0.07, 0); SX.trainX = 1; SX.trainGo = null;
        const bus = (SX.bus = joint(TH, 0, 0, 0)), bb = envM(0xe9dfc4, 0.5), bw = envM(0x2b3440, 0.25); const bL = 0.21, bH = 0.115, bW = 0.095; const sh = new THREE.Shape(); sh.moveTo(-bL / 2, 0.018); sh.lineTo(bL / 2, 0.018); sh.lineTo(bL / 2, bH); sh.lineTo(-bL / 2 + 0.012, bH); sh.lineTo(-bL / 2, bH - 0.015); sh.closePath(); const bg = new THREE.ExtrudeGeometry(sh, { depth: bW, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 }); bg.translate(0, 0, -bW / 2); bg.rotateY(Math.PI / 2); mesh(bg, bb, bus);
        mesh(new THREE.BoxGeometry(bW + 0.016, 0.03, bL - 0.03), bw, bus, 0, 0.082, 0.006); mesh(new THREE.BoxGeometry(bW + 0.018, 0.008, bL + 0.004), red, bus, 0, 0.052, 0); mesh(new THREE.BoxGeometry(bW * 0.86, 0.034, 0.004), bw, bus, 0, 0.08, -bL / 2 - 0.004);
        for (const dz of [-0.065, 0.065]) for (const dx of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.012, 14), dk, bus, dx * (bW / 2 - 0.002), 0.017, dz); w.rotation.z = Math.PI / 2; }
        bake(bus); bus.visible = false; noPick(bus); pickBox('folk', bus, 0.1, 0.12, 0.22, 0, 0.06, 0); SX.busU = 0; SX.busGo = null; SX.busK = 1; }
      // 第 2、6 段：村子——外婆家（大）、一间小屋、几棵松
      SX.house = piece(bake(houseExt()), 0.24, -0.15, false); pickBox('folk', SX.house.g, 0.4, 0.25, 0.2, 0, 0.12, 0); SX.house.g.scale.set(0.92, 0.001, 0.92); SX.house.s = 0.92;
      SX.house2 = piece(bake(houseExt({ lanterns: false })), -0.075, -0.3, false); SX.house2.g.scale.set(0.55, 0.001, 0.55); SX.house2.s = 0.55;
      { const g = new THREE.Group(); for (const [x, z, s] of [[-0.19, -0.32, 0.85], [0.115, -0.33, 0.7], [0.45, -0.3, 0.75], [0.46, 0.0, 0.62]]) { const t = conifer(s); t.position.set(x, 0, z); g.add(t); } SX.trees = piece(bake(g), 0, 0, false); }
      // 一个大箱子（拉杆箱）
      { const g = (SX.suit = joint(TH, 0, 0, 0)), sm = envM(0x46607a, 0.55), dk = envM(0x1f2226, 0.6); mesh(new THREE.BoxGeometry(0.07, 0.095, 0.036), sm, g, 0, 0.056, 0); for (const y of [0.03, 0.08]) mesh(new THREE.BoxGeometry(0.072, 0.004, 0.038), dk, g, 0, y, 0); for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.06, 5), dk, g, s * 0.018, 0.13, -0.012); mesh(new THREE.BoxGeometry(0.04, 0.005, 0.006), dk, g, 0, 0.16, -0.012); for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.006, 8, 6), dk, g, s * 0.026, 0.006, -0.012); bake(g); g.visible = false; noPick(g); pickBox('folk', g, 0.08, 0.17, 0.05, 0, 0.085, 0); SX.suitK = 0; SX.suitTo = 0; SX.suitBy = null; }
      // 第 3–5 段：外婆家的屋里（灰砖地、白墙、左墙一道门、后墙一扇贴窗花的窗、灯笼、长凳、柜子、右边灶台）
      { const g = new THREE.Group(), floorM = envM(0xffffff, 0.9, { map: tileFloorTex }), wallM = envM(0xefeae0, 0.9, { map: loadTex('wall', 2, 1) }), trim = envM(0xb9a58a, 0.8), wood = envM(0x8a6446, 0.75), woodD = envM(0x6a4a34, 0.75), paper = envM(0xf4eedf, 0.9, { emissive: 0xfff1d0, emissiveIntensity: 0.25 }), W = 0.98, Dp = 0.74, Hh = 0.42, bz = -Dp / 2, lx = -W / 2;
        const shell = joint(g, 0, 0, 0), furnishings = joint(g, 0, 0, 0);
        mesh(new THREE.BoxGeometry(W, 0.012, Dp), floorM, shell, 0, -0.006, 0);
        mesh(new THREE.BoxGeometry(W, Hh, 0.022), wallM, shell, 0, Hh / 2, bz + 0.011); mesh(new THREE.BoxGeometry(W, 0.03, 0.028), trim, shell, 0, 0.015, bz + 0.025);
        const D0 = 0.1, D1 = 0.24; mesh(new THREE.BoxGeometry(0.022, Hh, D0 - bz), wallM, shell, lx + 0.011, Hh / 2, (bz + D0) / 2); mesh(new THREE.BoxGeometry(0.022, Hh, Dp / 2 - D1), wallM, shell, lx + 0.011, Hh / 2, (D1 + Dp / 2) / 2); mesh(new THREE.BoxGeometry(0.022, Hh - 0.2, D1 - D0), wallM, shell, lx + 0.011, 0.2 + (Hh - 0.2) / 2, (D0 + D1) / 2);          // 左墙，中间一道门
        for (const z of [D0, D1]) mesh(new THREE.BoxGeometry(0.03, 0.2, 0.012), woodD, shell, lx + 0.015, 0.1, z); mesh(new THREE.BoxGeometry(0.03, 0.014, D1 - D0 + 0.012), woodD, shell, lx + 0.015, 0.205, (D0 + D1) / 2);
        { const lt = mesh(new THREE.PlaneGeometry(D1 - D0, 0.2), new THREE.MeshBasicMaterial({ color: 0xeef3f8, toneMapped: false }), shell, lx + 0.002, 0.1, (D0 + D1) / 2); lt.rotation.y = Math.PI / 2; lt.castShadow = false; }          // 门外雪地的亮光
        { const dl = mesh(new THREE.BoxGeometry(0.07, 0.19, 0.006), envM(0x9a2026, 0.55), shell, lx + 0.045, 0.098, D1 + 0.005); dl.rotation.y = 0.0; const fu = paperQuad(furnishings, fuTex, 0.03, 0.03, lx + 0.045, 0.12, D1 + 0.0087); fu.rotation.z = Math.PI / 4; SX.doorPanel = dl; SX.inDoor = dl.material; }          // 开着的红门扇，门上一个福
        const wx = -0.27, ww = 0.22, wh = 0.15, wy = 0.15; mesh(new THREE.BoxGeometry(ww, wh, 0.004), paper, shell, wx, wy + wh / 2, bz + 0.023); for (let i = 0; i <= 4; i++) mesh(new THREE.BoxGeometry(0.006, wh, 0.01), woodD, shell, wx - ww / 2 + (i * ww) / 4, wy + wh / 2, bz + 0.027); for (let i = 0; i <= 3; i++) mesh(new THREE.BoxGeometry(ww, 0.006, 0.01), woodD, shell, wx, wy + (i * wh) / 3, bz + 0.027);
        for (const dx of [-0.055, 0.055]) paperQuad(furnishings, cutTex, 0.05, 0.05, wx + dx, wy + wh / 2, bz + 0.0325);          // 窗：木格子、窗纸、两张窗花
        { const fu = paperQuad(furnishings, fuTex, 0.06, 0.06, 0.04, 0.33, bz + 0.023); fu.rotation.z = Math.PI / 4; }
        for (const x of [-0.42, -0.12]) { mesh(new THREE.BoxGeometry(0.006, 0.006, 0.05), woodD, furnishings, x, 0.37, bz + 0.047); lantern(furnishings, x, 0.37, bz + 0.07, 1.05); }          // 后墙上挑出来的一对红灯笼
        { const cg = joint(furnishings, lx + 0.055, 0, -0.2); mesh(new THREE.BoxGeometry(0.07, 0.15, 0.16), wood, cg, 0, 0.075, 0); mesh(new THREE.BoxGeometry(0.004, 0.13, 0.07), woodD, cg, 0.036, 0.075, -0.038); mesh(new THREE.BoxGeometry(0.004, 0.13, 0.07), woodD, cg, 0.036, 0.075, 0.038); mesh(new THREE.BoxGeometry(0.076, 0.008, 0.166), woodD, cg, 0, 0.154, 0); }          // 柜子（上面放着零食盒）
        // 灶台：砖砌的底、白瓷砖台面；左边一块面板，中间一口大铁锅（底下灶膛的火），切菜板，右边一摞蒸笼
        const kc = (SX.kitchen = joint(g, 0, 0, 0)), brick = envM(0xffffff, 0.9, { map: brickT('#7c6a5c', [168, 120, 96], [186, 138, 110], [2.4, 1]) }), top = envM(0xece8e0, 0.5), iron = envM(0x26272b, 0.4, { metalness: 0.3 }), bam = envM(0xc9a874, 0.8), board = envM(0xb48a5c, 0.8), dough = envM(0xf3eee2, 0.9);
        const X0 = -0.02, X1 = 0.38, Z0 = -0.23, Z1 = -0.13, CH = 0.13; SX.CNT = { X0, X1, Z0, Z1, CH };
        SX.counterBase = mesh(new THREE.BoxGeometry(X1 - X0, CH, Z1 - Z0), brick, kc, (X0 + X1) / 2, CH / 2, (Z0 + Z1) / 2); mesh(new THREE.BoxGeometry(X1 - X0 + 0.012, 0.01, Z1 - Z0 + 0.012), top, kc, (X0 + X1) / 2, CH + 0.005, (Z0 + Z1) / 2);
        SX.supperPrep = []; SX.wok = new V3(0.08, CH + 0.01, -0.18); { const wk = lathe([[0.001, 0], [0.03, 0.004], [0.046, 0.016], [0.052, 0.028], [0.05, 0.03], [0.044, 0.018], [0.028, 0.007], [0.001, 0.003]], 22); mesh(wk, iron, kc, SX.wok.x, SX.wok.y - 0.004, SX.wok.z); SX.supperPrep.push(mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.004, 22), envM(0xb5703a, 0.7), kc, SX.wok.x, SX.wok.y + 0.016, SX.wok.z)); }          // 锅里是正在炒的菜
        SX.fire = envM(0xff9a3c, 0.9, { emissive: 0xff6a18, emissiveIntensity: 1.2 }); { const sh = new THREE.Shape(); sh.moveTo(-0.022, 0); sh.lineTo(0.022, 0); sh.lineTo(0.022, 0.026); sh.absarc(0, 0.026, 0.022, 0, Math.PI, false); sh.closePath(); mesh(new THREE.ShapeGeometry(sh, 10), SX.fire, kc, 0.08, 0.025, Z1 + 0.0015).castShadow = false; }          // 灶膛里的火
        mesh(new THREE.BoxGeometry(0.075, 0.008, 0.055), board, kc, 0.2, CH + 0.014, -0.18); [[0.188, -0.182], [0.205, -0.172], [0.214, -0.19]].forEach(([x, z], i) => { const v = mesh(new THREE.SphereGeometry(0.011, 10, 8), envM(i ? 0x6f9a5a : 0xd8e6c4, 0.8), kc, x, CH + 0.025, z); v.scale.y = 0.7; SX.supperPrep.push(v); });          // 切菜板上的菜
        SX.knife = mesh(new THREE.BoxGeometry(0.004, 0.022, 0.03), envM(0xb8bcc2, 0.3, { metalness: 0.6 }), kc, 0.228, CH + 0.03, -0.18);
        SX.stm = new V3(0.32, CH + 0.01, -0.18); for (let i = 0; i < 2; i++) mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.026, 22), bam, kc, SX.stm.x, SX.stm.y + 0.013 + i * 0.027, SX.stm.z);
        SX.lid = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.03, 0.041, 0.018, 22), bam, SX.lid, 0, 0.009, 0); mesh(new THREE.TorusGeometry(0.008, 0.002, 6, 12), woodD, SX.lid, 0, 0.02, 0).rotation.x = Math.PI / 2; SX.lid.position.set(SX.stm.x, SX.stm.y + 0.054, SX.stm.z); kc.add(SX.lid); SX.lid0 = SX.lid.position.clone();          // 蒸笼盖
        mesh(new THREE.BoxGeometry(0.05, 0.006, 0.05), board, kc, 0.015, CH + 0.013, -0.18); SX.dumps = []; for (let i = 0; i < 6; i++) { const d = mesh(new THREE.SphereGeometry(0.0085, 10, 6), dough, kc, 0.002 + (i % 3) * 0.013, CH + 0.02, -0.19 + Math.floor(i / 3) * 0.018); d.scale.set(1.25, 0.6, 0.8); d.visible = false; SX.dumps.push(d); }          // 面板上一个个包好的饺子
        mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.008, 18), envM(0xf3f1ec, 0.4), kc, 0.36, CH + 0.014, -0.18);
        mesh(new THREE.CylinderGeometry(0.013, 0.013, Hh - CH - 0.05, 10), envM(0x6f6a64, 0.7), kc, 0.32, CH + (Hh - CH - 0.05) / 2, bz + 0.04);          // 烟筒顺着后墙上去
        pickBox('folk', kc, 0.42, 0.2, 0.12, 0.18, 0.1, -0.18);
        bake(SX.kitchen, [SX.counterBase, SX.lid, ...SX.dumps, ...SX.supperPrep]);
        // 各面墙和地板单独命中，L 形墙的总包围盒会把悬在墙前的灯笼也算进屋子。
        SX.roomFurniture = bake(furnishings);
        SX.room = piece(g, 0, 0, false);
        SX.houseShell = [SX.doorPanel, ...shell.children.filter((m) => m !== SX.doorPanel)];
        SX.cookingArea = [SX.counterBase, ...kc.children.filter((m) => m !== SX.counterBase)]; }
      // 零食：一只红色的铁盒（盖子能打开）、一颗糖
      { const g = (SX.tin = new THREE.Group()), tm = M(0xc0262e, 0.45, { metalness: 0.3 }), lm = M(0xd9a83e, 0.4, { metalness: 0.5 }); mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.024, 22), tm, g, 0, 0.012, 0); SX.tinLid = joint(g, 0, 0.024, -0.03); mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.006, 22), lm, SX.tinLid, 0, 0.003, 0.03); const cand = M(0xe8a23a, 0.5); for (let i = 0; i < 5; i++) mesh(new THREE.SphereGeometry(0.006, 8, 6), i % 2 ? cand : redM, g, Math.cos(i * 1.3) * 0.015, 0.024, Math.sin(i * 1.3) * 0.015); SX.tinMats = [tm, lm]; ACT.folk.mats.push(tm, lm); bake(g, [SX.tinLid]); noPick(g); pickBox('folk', g, 0.07, 0.05, 0.07, 0, 0.02, 0);
        SX.room.g.add(g); g.position.set(-0.49 + 0.055, 0.158, -0.2); g.scale.setScalar(0.7); SX.tinHome = g.position.clone();
        SX.candy = new THREE.Group(); const cm = M(0xd2333a, 0.5); mesh(new THREE.SphereGeometry(0.007, 10, 8), cm, SX.candy); for (const s of [-1, 1]) { const tw = mesh(new THREE.ConeGeometry(0.005, 0.009, 6), cm, SX.candy, s * 0.009, 0, 0); tw.rotation.z = s * Math.PI / 2; } SX.candy.visible = false; TH.add(SX.candy); noPick(SX.candy); SX.candyT = -1; }
      { const g = new THREE.Group(), wood = envM(0x8a6446, 0.75), woodD = envM(0x6a4a34, 0.75); mesh(new THREE.BoxGeometry(0.25, 0.012, 0.05), wood, g, 0, 0.079, 0); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.012, 0.073, 0.04), woodD, g, s * 0.1, 0.0365, 0); SX.bench = piece(bake(g), -0.29, -0.005, false); }          // 第 4 段：一条长凳（两个孩子坐着分糖）
      // 第 4 段：说起学校——地上长出一座小学校，旗杆上的红旗升起来
      { const g = new THREE.Group(), wl = envM(0xece4d4, 0.85), rf = envM(0x9a5a44, 0.75), wn = envM(0x3b4656, 0.4), grass = envM(0xe8ece8, 0.95), pole = envM(0xb8bcc2, 0.4, { metalness: 0.5 });
        mesh(new THREE.CylinderGeometry(0.1, 0.104, 0.01, 36), grass, g, 0, 0.005, 0); mesh(new THREE.BoxGeometry(0.13, 0.06, 0.05), wl, g, -0.012, 0.04, -0.02); const r = gable(0.136, 0.058, 0.025, rf); r.position.set(-0.012, 0.07, -0.02); g.add(r); for (let i = 0; i < 5; i++) for (const y of [0.028, 0.052]) mesh(new THREE.BoxGeometry(0.014, 0.013, 0.003), wn, g, -0.064 + i * 0.026, y, 0.0065);
        mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.13, 6), pole, g, 0.072, 0.075, 0.03); SX.flag = mesh(new THREE.BoxGeometry(0.032, 0.021, 0.0015), envM(0xd0242c, 0.6), g, 0.089, 0.03, 0.03); SX.flagK = 0; SX.flagTo = 0;
        SX.school = piece(bake(g, [SX.flag]), -0.29, 0.2, false); pickBox('bal', g, 0.2, 0.14, 0.14, 0, 0.07, 0); }
      // 第 4–5 段：圆桌（八个凳子、八副碗筷）、一桌菜
      { const g = new THREE.Group(), wood = envM(0x8a5a3c, 0.6), woodD = envM(0x6a4430, 0.7), cloth = envM(0xb8262d, 0.75);
        const tableBody = joint(g, 0, 0, 0), seats = joint(g, 0, 0, 0);
        mesh(new THREE.CylinderGeometry(TABLE_R, TABLE_R, 0.012, 40), wood, tableBody, 0, TABLE_H - 0.006, 0); mesh(new THREE.CylinderGeometry(TABLE_R * 0.62, TABLE_R * 0.62, 0.002, 36), cloth, tableBody, 0, TABLE_H + 0.001, 0).castShadow = false; mesh(new THREE.CylinderGeometry(0.014, 0.02, TABLE_H - 0.012, 10), woodD, tableBody, 0, (TABLE_H - 0.012) / 2, 0); mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.008, 20), woodD, tableBody, 0, 0.004, 0);          // 圆桌，中间一块红桌布
        const m4 = new THREE.Matrix4(); SX.stools = []; for (let k = 0; k < 8; k++) { const p = seatAt(k).sub(TC), h = k === 1 ? 0.11 : 0.075; const st = joint(seats, p.x, 0, p.z); mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.008, 14), wood, st, 0, h - 0.004, 0); mesh(new THREE.CylinderGeometry(0.008, 0.012, h - 0.008, 8), woodD, st, 0, (h - 0.008) / 2, 0); SX.stools.push(st); }          // 八个圆凳（小表弟的高一点）
        const bowlG = lathe([[0.001, 0], [0.008, 0], [0.013, 0.004], [0.016, 0.014], [0.0145, 0.0145], [0.011, 0.006], [0.001, 0.004]], 14);
        SX.bowls = new THREE.InstancedMesh(bowlG, envM(0xf6f4ee, 0.35), 8); SX.chops = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0013, 0.0016, 0.05, 5), envM(0xb8262d, 0.5), 16);
        for (const im of [SX.bowls, SX.chops]) { im.castShadow = true; im.boundingSphere = new THREE.Sphere(new V3(0, TABLE_H, 0), TABLE_R + 0.04); im.userData.noFrame = true; im.frustumCulled = false; g.add(im); }
        SX.bowlAt = SEATA.map((a) => { const r = TABLE_R - 0.03; return new V3(Math.sin(a) * r, TABLE_H, -Math.cos(a) * r); }); SX.bowlK = new Array(8).fill(0); SX.bowlTo = new Array(8).fill(0);
        SX.tableBody = bake(tableBody);
        SX.roundSeats = bake(seats);
        SX.table = piece(g, TC.x, TC.z, false); pickBox('folk', g, 0.26, 0.14, 0.26, 0, 0.07, 0); SX.tableMats = [cloth]; }
      { const g = new THREE.Group(), plate = envM(0xf4f2ec, 0.35), fish = envM(0xa33a24, 0.5), dump = envM(0xf1ebdc, 0.85), chick = envM(0xb8783e, 0.6), veg = envM(0x5f9450, 0.7), soup = envM(0xd9873a, 0.4), pot = envM(0xe9e4d8, 0.4); SX.foodMats = [fish, dump, chick, veg, soup];
        { const p = mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.006, 24), plate, g, -0.03, 0.003, 0.03); p.scale.z = 0.62; const f = mesh(new THREE.SphereGeometry(0.03, 16, 10), fish, g, -0.033, 0.01, 0.03); f.scale.set(1.1, 0.32, 0.36); const tl = mesh(new THREE.ConeGeometry(0.012, 0.018, 4), fish, g, 0.006, 0.01, 0.03); tl.rotation.z = Math.PI / 2; tl.scale.z = 0.3; }          // 红烧鱼（年年有余）
        { mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.006, 22), plate, g, 0.045, 0.003, -0.015); for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2, d = mesh(new THREE.SphereGeometry(0.0085, 10, 6), dump, g, 0.045 + Math.cos(a) * 0.014, 0.01, -0.015 + Math.sin(a) * 0.014); d.scale.set(1.25, 0.62, 0.8); d.rotation.y = -a; } }          // 饺子
        { mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.006, 22), plate, g, -0.04, 0.003, -0.04); for (let i = 0; i < 5; i++) { const c = mesh(new THREE.SphereGeometry(0.009, 8, 6), chick, g, -0.04 + Math.cos(i * 1.7) * 0.011, 0.011, -0.04 + Math.sin(i * 1.7) * 0.011); c.scale.y = 0.75; } }          // 鸡块
        { mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.006, 22), plate, g, 0.035, 0.003, 0.05); for (let i = 0; i < 6; i++) { const v = mesh(new THREE.SphereGeometry(0.008, 8, 6), veg, g, 0.035 + Math.cos(i * 1.1) * 0.01, 0.01, 0.05 + Math.sin(i * 1.1) * 0.01); v.scale.y = 0.6; } }          // 青菜
        { const b = lathe([[0.001, 0], [0.018, 0], [0.024, 0.02], [0.026, 0.026], [0.001, 0.026]], 20); mesh(b, pot, g, 0.004, 0, 0.004); mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.002, 20), soup, g, 0.004, 0.022, 0.004); }          // 一碗汤
        SX.food = piece(bake(g), TC.x, TC.z, false); SX.servedFood = g.children.filter((m) => SX.foodMats.includes(m.material)); g.position.y = TABLE_H + 0.002; pickBox('folk', g, 0.16, 0.05, 0.14, 0, 0.02, 0); }
      // 热气、雪花、妈妈的眼泪
      SX.steam = []; const stM = () => new THREE.SpriteMaterial({ map: soft, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
      for (let i = 0; i < 18; i++) { const sp = new THREE.Sprite(stM()); sp.raycast = () => {}; sp.userData.noFrame = true; sp.renderOrder = 22; sp.visible = false; TH.add(sp); SX.steam.push({ sp, src: i % 3, ph: (i * 0.37) % 1 }); } SX.stOn = [0, 0, 0]; SX.stTo = [0, 0, 0];
      { const N = 240, pos = new Float32Array(N * 3); SX.flakes = []; for (let i = 0; i < N; i++) SX.flakes.push([-0.47 + Math.random() * 0.94, Math.random() * 0.5, -0.35 + Math.random() * 0.7, Math.random() * 6.3]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); SX.snowP = new THREE.Points(g, new THREE.PointsMaterial({ map: soft, size: 0.009, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); SX.snowP.frustumCulled = false; SX.snowP.userData.noFrame = true; SX.snowP.raycast = () => {}; SX.snowP.renderOrder = 21; SX.snowP.visible = false; TH.add(SX.snowP); SX.snowK = 0; SX.snowTo = 0; SX.wind = 0; SX.windTo = 0; SX.windX = 0; }
      // 眼角蓄泪。水珠和上缘的反光共用头部坐标，点词时仍是同一滴泪。
      {
        const H = SX.mum.H, water = M(0xa1cbd9, 0.22, { emissive: 0x7395a3, emissiveIntensity: 0.36 });
        const gleam = M(0xfffcf2, 0.3, { emissive: 0xf5faff, emissiveIntensity: 0.85 });
        water.userData.inkFg = gleam.userData.inkFg = true;
        const shape = lathe([[0, -0.016], [0.009, -0.014], [0.013, -0.007], [0.012, 0.001],
          [0.008, 0.008], [0.002, 0.015], [0, 0.016]].map(([r, y]) => [r * H, y * H]), 16);
        SX.tears = [-1, 1].map((side) => {
          const tr = mesh(shape, water, SX.mum.head, side * 0.016 * H, -0.011 * H, 0.056 * H);
          tr.rotation.set(-0.18, side * 0.28, -side * 0.12);
          const glint = mesh(new THREE.SphereGeometry(0.0048 * H, 10, 8), gleam, tr, -0.004 * H, 0, 0.011 * H);
          tr.userData.noOutline = glint.userData.noOutline = true;
          tr.castShadow = glint.castShadow = false;
          tr.visible = false;
          return tr;
        });
        SX.tearT = -1;
      }
      SX.homeGlow = 0; SX.homeGlowTo = 0; SX.lg = 0.15; SX.lgTo = 0.15; SX.festK = 0; SX.festTo = 0; SX.days = -1; SX.warm = 0; SX.warmTo = 0;
      // 灶台前壁、台上的菜要挡住厨师在它们后面的腿，避免点硬物时穿过去选中人。
      for (const m of [SX.counterBase, ...SX.supperPrep, ...SX.servedFood]) m.raycast = THREE.Mesh.prototype.raycast;
      for (const root of [SX.roomFurniture, SX.bench.g, SX.roundSeats, SX.bowls, SX.chops]) {
        root.traverse((m) => {
          if (!m.isMesh) return;
          m.userData.noFrame = false;
          m.raycast = m.isInstancedMesh ? THREE.InstancedMesh.prototype.raycast : THREE.Mesh.prototype.raycast;
        });
      }
      protectPlaceSettings();
      // 表情的底子：一家人带着笑
      setFace(SX.gpa, 'smile'); setFace(SX.cou, 'smile');
    };
    const NEED = () => ({ p1: [SX.apt], p2: [SX.snow, SX.mtnL, SX.mtnR, SX.track, SX.plat], p3: [SX.room], p4: [SX.room, SX.bench], p5: [SX.room, SX.bench, SX.table], p6: [SX.snow, SX.mtnL, SX.house, SX.house2, SX.trees] });          // 每段开头台上要有的布景（别的沉回去）
    const KEEPP = () => ({ p1: [], p2: [SX.wen, SX.mum, SX.dad], p3: [], p4: SX.all, p5: SX.all, p6: SX.all });          // 换段时留在台上、走到新位置的人
    const tinHome = () => { if (SX.tin.parent !== SX.room.g) SX.room.g.add(SX.tin); SX.tin.position.copy(SX.tinHome); SX.tin.rotation.set(0, 0, 0); SX.tinLid.rotation.x = 0; SX.tinGo = null; };
    const tinDrop = () => { if (SX.tin.parent !== SX.room.g) { const p = SX.tin.position.clone(); SX.room.g.add(SX.tin); SX.tin.position.copy(p); } SX.tinGo = null; };          // 糖盒放下：留在屋里，跟着屋子沉下去
    const propsOff = () => {          // 跟着某一段的东西：收起来
      SX.train.visible = false; SX.trainGo = null; SX.trainX = 1; SX.bus.visible = false; SX.busGo = null; SX.busU = 0; SX.busK = 1;
      SX.candy.visible = false; SX.candyT = -1; tinDrop(); SX.lidUp = 0; SX.arc = null; SX.holdT = -1; SX.tearT = -1; SX.tears.forEach((t) => { t.visible = false; }); SX.days = -1;
    };
    const sxReset = () => {          // 从头读（第一次打开、重读这一段）：这几段的东西都收起来、放回原处
      for (const P of SX.all) { if (P.apron) P.apron.opacity = P.apronTo = 0; P.root.visible = false; P.root.scale.setScalar(1); P.root.position.y = 0; P.sxPop = null; P.sxWalk = null; P.sxYaw = null; P.act = null; P.aw = 0; P.lastA = null; P.sit = P.sitTo = 0; P.nod = P.shake = -1; P.lean = 0; P.leanK = 0; P.laugh = P.laughTo = 0; P.hop = 0; P.talkT = -1; P.head.rotation.z = 0; setFace(P, 'smile'); }
      SX.pops.clear(); SX.walks.length = 0; SX.hideAfter = null;
      propsOff(); tinHome(); SX.clockK = SX.clockTo = 0; SX.sectors.forEach((s) => { s.material.opacity = 0; }); SX.lid.position.copy(SX.lid0); SX.lidUpK = 0; SX.flagK = SX.flagTo = 0; SX.dumps.forEach((d) => { d.visible = false; }); SX.dumpN = 0; SX.bowlK.fill(0); SX.bowlTo.fill(0);
      SX.suit.visible = false; SX.suitK = SX.suitTo = 0; SX.suitBy = null; SX.roadK = SX.roadTo = 0; SX.roadParts.forEach((p) => { p.visible = false; p.geometry.setDrawRange(0, 0); });
      SX.stOn = [0, 0, 0]; SX.stTo = [0, 0, 0]; SX.snowK = SX.snowTo = 0; SX.wind = SX.windTo = 0; SX.lg = SX.lgTo = 0.15; SX.festK = SX.festTo = 0; SX.fest.visible = false; SX.fest.scale.setScalar(0.001); SX.warm = SX.warmTo = 0; SX.homeGlow = SX.homeGlowTo = 0;
    };
    const sceneTo = (key) => {          // 换段：世界不清空——上一段用不着的沉回书里、人一个个退场，这一段要的留着
      const need = new Set(NEED()[key] || []), keep = new Set(KEEPP()[key] || []);
      PIECES.forEach((P, i) => { if (!need.has(P) && P.to > 0) sink(P, (i % 5) * 0.05); });
      { let n = 0; for (const F of SX.all) if (!keep.has(F)) { if (F.root.visible) popOut(F, Math.min(0.3, 0.035 * n++)); else popOut(F); } }          // 人一个接一个退场
      for (const F of SX.all) { F.act = null; F.nod = F.shake = -1; F.laughTo = 0; F.talkT = -1; F.hop = 0; F.lean = 0; F.head.rotation.z = 0; }
      propsOff(); if (!['p2', 'p6'].includes(key)) SX.roadTo = 0; SX.stTo = [0, 0, 0]; SX.windTo = 0; SX.warmTo = 0; SX.homeGlowTo = 0; if (key !== 'p1') SX.festTo = 0; SX.suitTo = 0; SX.suitBy = null;
      MEL.sTo = 0; MEL.aTo = 0; OBJ.plTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0; OBJ.chandTo = 0; G.growTo = 0; G.floorTo = 0;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const startSet = (key) => {
      for (const P of SX.all) if (P.apron) P.apronTo = +(key === 'p4' || key === 'p5' || (key === 'p3' && SX.cooks.includes(P)));
      G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; NEED()[key].forEach((P, i) => { if (P.to < 1) rise(P, i * 0.12); }); };          // 这一段的布景：已经在的留着，没有的长出来
    const carry = (P) => toTH(P.spine, 0, 0.19 * P.H, 0.2 * P.H);          // 双手捧在胸前的那一点
    const lap = (P) => toTH(P.spine, 0, 0.1 * P.H, 0.2 * P.H);          // 坐着时捧在膝上的那一点
    const act = (P, k, o = {}) => { P.act = { k, ...o }; };
    const nod = (P) => { P.nod = 0; };
    const ARC = (F, r, a0, a1, dur, d = 0) => { SX.arc = { F, r, a0, a1, dur, t: -d / dur }; };          // 沿着圆桌后面走一圈弧
    const pointAt = (P, v) => { const L = toSpine(P, v); act(P, 'w', { hand: L.x < 0 ? 0 : 1, at: () => v }); };          // 指过去：用离它近的那只手
    const toSpine = (P, v) => P.spine.worldToLocal(TH.localToWorld(v.clone()));
    const tinW = () => toTH(SX.tin, 0, 0.012, 0);
    const handW = (P, i) => toTH(P.hand[i], 0, -0.014 * P.H, 0);
    const PX = {
      p1: {
        anchors: {
          chopin: () => head(SX.wen, 0.07),
          bal: (t) => (/mum/i.test(t || '') && vis(SX.mum) ? head(SX.mum, 0.07) : head(SX.dad, 0.07)),
          folk: (t) => (/home/i.test(t || '') || (!/Festival/.test(t || '') && SX.homeM.to > 0) ? toTH(SX.homeM.g, 0, 0.2, 0) : SX.island.to > 0 && !/Festival/.test(t || '') ? toTH(SX.island.g, 0, 0.2, 0) : toTH(SX.apt.g, 0.16, 0.42, -0.3)),
        },
        beats: [
          { at: 0, run: () => { startSet('p1'); mood('day'); put(SX.dad, -0.1, -0.14, 0.45); put(SX.wen, 0.1, -0.06, -0.5, 0.15); look('chopin', () => head(SX.wen, -0.1), { ang: 0.2, I: 0.9 }); SX.lgTo = 0.15; } },          // 城里的家：爸爸和文文
          { at: 2, run: () => { SX.festTo = 1; SX.lgTo = 0.7; auto2('folk', 'the Spring Festival'); } },          // the Spring Festival：窗边挂起一对红灯笼、墙上一个福
          { at: 5, run: () => { act(SX.wen, 'talk', { hand: 1 }); setFace(SX.wen, 'joy'); SX.wen.sxYaw = -0.6; auto2('chopin', 'Can we go…?'); } },          // Can we go …?
          { at: 8, run: () => { rise(SX.island, 0); look('folk', () => toTH(SX.island.g, 0, 0.05, 0), { ang: 0.18, I: 0.8 }); } },          // to Hainan：地上长出一座有沙滩、椰子树的小岛
          { at: 9, run: () => { pointAt(SX.wen, toTH(SX.island.g, 0, 0.06, 0)); setFace(SX.wen, 'smile'); } },
          { at: 13, run: () => { look('bal', () => head(SX.dad, -0.12), { ang: 0.2, I: 0.9 }); SX.wen.sxYaw = -0.6; } },          // Dad?
          { at: 14, run: () => { SX.dad.shake = 0; setFace(SX.dad, 'smile'); act(SX.wen, 'none'); setFace(SX.wen, 'surprise'); } },          // Not this time：爸爸笑着摇头
          { at: 15, run: () => { sink(SX.island, 0.25); } },          // 小岛沉回去
          { at: 19, run: () => { setFace(SX.dad, 'joy'); auto2('bal', 'with a smile'); } },          // with a smile
          { at: 22, run: () => { act(SX.dad, 'w', { hand: 1, at: () => toTH(SX.homeM.g, 0, 0.08, 0) }); setFace(SX.dad, 'smile'); } },          // We're going to …：爸爸往那边指
          { at: 24, run: () => { rise(SX.homeM, 0); look('folk', () => toTH(SX.homeM.g, 0, 0.05, 0), { ang: 0.2, I: 0.85 }); } },          // your mum's hometown：长出一座雪里的小屋
          { at: 25, run: () => { put(SX.mum, -0.38, -0.02, 0.6); setFace(SX.mum, 'joy'); } },          // your mum's：妈妈笑着走过来
          { at: 26, run: () => { auto2('folk', 'mum’s hometown'); turnTo(SX.wen, -0.2, 0.15); setFace(SX.wen, 'joy'); } },
        ],
        tableau: [() => { RIM.folk.to = 0.4; SP.follow = fol(() => toTH(SX.apt.g, 0.16, 0.3, -0.3)); }, () => { RIM.chopin.to = 0.45; SP.follow = fol(() => head(SX.wen, -0.1)); }, () => { RIM.bal.to = 0.4; SP.follow = fol(() => head(SX.dad, -0.12)); }, () => { RIM.folk.to = 0.45; RIM.bal.to = 0.25; SP.follow = fol(() => toTH(SX.homeM.g, 0, 0.05, 0)); }],
      },
      p2: {
        anchors: {
          chopin: () => (vis(SX.wen) ? head(SX.wen, 0.07) : SX.bus.visible ? toTH(SX.bus, 0, 0.2, 0) : toTH(SX.train, 0.1, 0.22, 0)),
          bal: (t) => (/cousin/.test(t || '') ? head(SX.cou, 0.07) : /them/.test(t || '') ? mid(SX.gpa, SX.cou, 0.09) : head(SX.gpa, 0.07)),
          folk: (t) => (/trip/.test(t || '') ? mid(SX.mum, SX.dad, 0.12) : /hour/.test(t || '') ? toTH(SX.clockG, 0, 0.36, 0) : toTH(SX.house.g, 0, 0.32, 0)),
        },
        beats: [
          { at: 0, run: () => { startSet('p2'); mood('dim'); SX.snowTo = 0.5; SX.lgTo = 0.6; put(SX.mum, -0.13, -0.11, 0.15); put(SX.wen, -0.04, -0.1, 0, 0.1); put(SX.dad, 0.05, -0.11, -0.12, 0.2); SX.suitBy = null; SX.suit.position.set(0.105, 0.008, -0.095); SX.suit.rotation.set(0, 0, 0); SX.suitTo = 1; look('chopin', () => head(SX.wen, -0.1), { ang: 0.26, I: 0.9 }); } },          // 天还没亮：一家三口拖着箱子站在站台上
          { at: 5, run: () => { auto2('folk', 'family trip'); } },
          { at: 9, run: () => { act(SX.wen, 'stretch'); setFace(SX.wen, 'focus'); } },          // got up very early：文文伸个懒腰、还闭着眼
          { at: 15, run: () => { act(SX.wen, 'none'); setFace(SX.wen, 'smile'); } },
          { at: 16, run: () => { SX.train.visible = true; SX.trainGo = { x0: 0.62, x1: -0.1, t: 0, dur: 1.05 }; look('folk', () => toTH(SX.train, 0.1, 0.06, 0), { ang: 0.3, I: 0.8 }); } },          // to catch the train：火车从右边的山里开出来，停在站台边
          { at: 20, run: () => { [SX.wen, SX.mum, SX.dad].forEach((P, i) => popOut(P, 0.15 + i * 0.18)); SX.suitTo = 0; } },          // 一家人上了车
          { at: 21, run: () => { SX.trainGo = { x0: -0.1, x1: -0.66, t: -0.35, dur: 2.4 }; SX.clockTo = 1; mood('day'); look('folk', () => toTH(SX.clockG, 0, 0.24, 0), { ang: 0.2, I: 0.9 }); } },          // The train journey took …：火车钻进左边的山；钟走过五个多小时，一格一格染红
          { at: 26, run: () => { auto2('folk', 'more than five hours'); } },
          { at: 29, run: () => { sink(SX.track, 0); sink(SX.plat, 0.65); sink(SX.mtnR, 0.2); SX.bus.visible = true; SX.busK = 1; SX.busGo = { u0: 0, u1: 0.46, t: 0, dur: 3.2 }; SX.roadTo = 0.6; look('chopin', () => toTH(SX.bus, 0, 0.05, 0), { ang: 0.3, I: 0.8 }); } },          // and then we changed to a bus：一辆汽车从山里开出来，雪路一段段露出来
          { at: 35, run: () => { rise(SX.house, 0.1); rise(SX.house2, 0.3); rise(SX.trees, 0.45); SX.roadTo = 1; } },          // to get to my grandparents' village：村子长出来
          { at: 39, run: () => { auto2('folk', 'grandparents’ village'); look('folk', () => toTH(SX.house.g, 0, 0.06, 0), { ang: 0.3, I: 0.8 }); } },
          { at: 41, run: () => { mood('gold'); SX.lgTo = 0.4; } },          // in the afternoon：下午的光
          { at: 44, run: () => { const b = SX.roadC.getPointAt(0.46); [[SX.mum, -0.07], [SX.wen, 0.02], [SX.dad, 0.1]].forEach(([P, dx], i) => { P.sxWalk = null; P.root.position.set(b.x - 0.06 + dx, 0, b.z + 0.1); P.root.rotation.y = 0.4; popIn(P, 0.1 + i * 0.15); }); SX.suit.position.set(b.x + 0.1, 0, b.z + 0.13); SX.suit.rotation.set(0, 0, 0); SX.suitTo = 1; } },          // 到了村口：一家人下了车
          { at: 47, run: () => { SX.busGo = { u0: SX.busU, u1: 0.58, t: 0, dur: 1.2, sinkAt: 0.5 }; } },          // 汽车开走
          { at: 50, run: () => { turnTo(SX.wen, 0.3, 0.05); look('chopin', () => head(SX.wen, -0.1), { ang: 0.22, I: 0.8 }); } },          // I saw
          { at: 52, run: () => { put(SX.gpa, 0.2, 0.05, -1.15); setFace(SX.gpa, 'smile'); look('bal', () => head(SX.gpa, -0.12), { ang: 0.24, I: 0.9 }); setFace(SX.wen, 'surprise'); } },          // Grandpa：外公站在路的尽头
          { at: 54, run: () => { put(SX.cou, 0.29, 0.1, -1.0, 0.1); } },          // my little cousin
          { at: 55, run: () => { auto2('bal', 'my little cousin'); } },
          { at: 57, run: () => { SX.windTo = 1; SX.snowTo = 1; SX.gpa.lean = 0.1; SX.cou.lean = 0.12; } },          // standing in the cold wind：风卷着雪横着吹，两人缩着身子，围巾直飘
          { at: 62, run: () => { act(SX.gpa, 'wave', { hand: 1 }); act(SX.cou, 'wave', { hand: 1 }); setFace(SX.gpa, 'joy'); } },          // waiting for us：外公、表弟朝我们挥手
          { at: 65, run: () => { put(SX.wen, 0.1, 0.1, 1.2, 0, 2.2); put(SX.mum, 0.0, 0.07, 1.2, 0.1, 2.2); put(SX.dad, -0.09, 0.12, 1.2, 0.2, 2.2); SX.suitBy = SX.dad; act(SX.dad, 'w', { hand: 1, at: () => toTH(SX.suit, 0, 0.162, -0.012) }); setFace(SX.wen, 'joy'); look('chopin', () => head(SX.wen, -0.1), { ang: 0.3, I: 0.8 }); } },          // We walked quickly：一家人快步走过去
          { at: 68, run: () => { act(SX.gpa, 'open'); act(SX.cou, 'up', { hand: 1 }); SX.cou.hop = 1; setFace(SX.cou, 'joy'); setFace(SX.mum, 'joy'); SX.windTo = 0.4; } },          // to greet them：外公张开手，小表弟跳起来
          { at: 70, run: () => { auto2('bal', 'them'); } },
        ],
        tableau: [() => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.4; }, () => { RIM.folk.to = 0.4; }, () => { RIM.bal.to = 0.45; SP.follow = fol(() => mid(SX.gpa, SX.cou, -0.1)); }, () => { RIM.chopin.to = 0.4; RIM.bal.to = 0.3; }],
      },
      p3: {
        anchors: {
          chopin: () => head(SX.wen, 0.07),
          bal: (t) => (/Mum|parents/.test(t || '') ? (/parents/.test(t) ? mid(SX.mum, SX.dad, 0.22) : head(SX.mum, 0.07)) : /Grandma/.test(t || '') ? head(SX.gma, 0.07) : /aunt/.test(t || '') ? head(SX.aunt, 0.07) : /uncle/.test(t || '') ? head(SX.unc, 0.07) : head(SX.gpa, 0.07)),
          folk: (t) => (/kitchen/.test(t || '') ? toTH(SX.kitchen, 0.18, 0.46, -0.18) : new V3(-0.27, 0.44, -0.3)),
        },
        beats: [
          { at: 0, run: () => { startSet('p3'); mood('day'); SX.lgTo = 0.25; SX.stTo = [0.5, 0.25, 0]; const door = (F, x, z, yaw, d, dur) => { F.sxWalk = null; F.sit = F.sitTo = 0; F.root.position.set(-0.47, 0, 0.17); F.root.rotation.y = Math.PI / 2; popIn(F, d); walkTo(F, new V3(x, 0, z), dur, d + 0.15, yaw); };
            door(SX.gpa, -0.02, 0.19, 0.5, 0.3, 2.4); door(SX.dad, -0.33, 0.27, 0.4, 0.9, 1.4); door(SX.mum, -0.2, 0.15, 0.3, 1.15, 1.4); door(SX.wen, -0.3, 0.05, 0.2, 1.4, 1.3); door(SX.cou, -0.1, 0.06, 0.1, 1.65, 1.5);
            SX.suitBy = SX.gpa; SX.suit.position.set(-0.52, 0, 0.17); SX.suitTo = 1; SX.gpa.lean = 0.22; act(SX.gpa, 'w', { hand: 0, at: () => toTH(SX.suit, 0, 0.162, -0.012) }); look('bal', () => head(SX.gpa, -0.12), { ang: 0.24, I: 0.9 }); } },          // 外公拉着沉重的箱子从门口进来，一家人跟在后面
          { at: 7, run: () => { auto2('folk', 'into the house'); } },
          { at: 10, run: () => { SX.gpa.lean = 0; act(SX.gpa, 'none'); SX.suitBy = null; act(SX.mum, 'open'); setFace(SX.mum, 'joy'); SX.lgTo = 1; SX.warmTo = 1; mood('candle'); look('folk', () => head(SX.mum, -0.12), { ang: 0.3, I: 1 }); } },          // “Ah, home again!”：妈妈张开手，屋里的灯笼一下亮起来
          { at: 11, run: () => { auto2('folk', 'home again'); } },
          { at: 14, run: () => { auto2('bal', 'Mum'); } },
          { at: 17, run: () => { act(SX.mum, 'none'); setFace(SX.mum, 'smile'); } },          // with a smile on her face
          { at: 21, run: () => { put(SX.gma, 0.08, -0.295, 0); act(SX.gma, 'w', { hand: 0, at: (i, P, t) => SX.wok.clone().add(new V3(Math.cos(t * 5) * 0.018, 0.03, Math.sin(t * 5) * 0.012)) }); look('bal', () => toTH(SX.kitchen, 0.18, 0.14, -0.25), { ang: 0.32, I: 0.9 }); SX.stTo = [1, 0.4, 0]; } },          // Grandma：外婆在锅前炒菜
          { at: 23, run: () => { put(SX.aunt, 0.2, -0.295, 0, 0.05); act(SX.aunt, 'chop'); } },          // my aunt：姨妈切菜
          { at: 26, run: () => { put(SX.unc, 0.32, -0.295, 0, 0.05); } },          // my uncle：舅舅揭开蒸笼
          { at: 28, run: () => { SX.lidUp = 1; act(SX.unc, 'w', { hand: 1, at: () => toTH(SX.lid, 0, 0.012, 0.03) }); SX.stTo = [1, 1, 0]; } },          // busy cooking：蒸笼盖一揭，热气腾起来
          { at: 33, run: () => { auto2('folk', 'the kitchen'); } },
          { at: 34, run: () => { SX.cooks.forEach((P, i) => { setFace(P, 'joy'); P.sxYaw = -0.55 + i * 0.05; }); act(SX.aunt, 'wave', { hand: 1 }); SX.lidUp = 0; act(SX.unc, 'none'); SX.stTo = [1, 0.5, 0]; } },          // They were very happy to see us：三个人转过来笑，姨妈挥手
          { at: 40, run: () => { setFace(SX.wen, 'joy'); setFace(SX.cou, 'joy'); } },
          { at: 41, run: () => { act(SX.aunt, 'chop'); SX.cooks.forEach((P) => { P.sxYaw = 0; }); setFace(SX.aunt, 'smile'); setFace(SX.unc, 'smile'); } },
          { at: 44, run: () => { SX.mum.apronTo = SX.dad.apronTo = 1; walkTo(SX.mum, new V3(-0.12, 0, -0.06), 0.68, 0, null, (F) => walkTo(F, new V3(-0.085, 0, -0.18), 0.38, 0, 1.25)); walkTo(SX.dad, new V3(0.44, 0, -0.06), 1.12, 0.08, null, (F) => walkTo(F, new V3(0.445, 0, -0.12), 0.27, 0, -0.9)); look('bal', () => mid(SX.mum, SX.dad, -0.1), { ang: 0.34, I: 0.8 }); } },          // my parents went to the kitchen：爸爸妈妈走到灶台两头
          { at: 47, run: () => { auto2('bal', 'my parents'); } },
          { at: 51, run: () => { act(SX.mum, 'knead'); act(SX.dad, 'w', { hand: 0, at: (i, P, t) => new V3(0.36, 0.16 + Math.max(0, Math.sin(t * 6)) * 0.02, -0.18) }); SX.dumpN = 1; } },          // to help：妈妈包饺子，爸爸摆盘
        ],
        tableau: [() => { RIM.bal.to = 0.4; }, () => { RIM.folk.to = 0.45; RIM.bal.to = 0.2; }, () => { RIM.bal.to = 0.4; }, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.4; }],
      },
      p4: {
        anchors: {
          chopin: (t) => head(SX.wen, /help/.test(t || '') ? 0.11 : 0.07),
          bal: (t) => (/Grandma|Could/.test(t || '') ? head(SX.gma, 0.07) : /cousin/.test(t || '') ? head(SX.cou, 0.07) : head(SX.gpa, 0.07)),
          folk: () => tinW().add(new V3(0, 0.24, 0)),
        },
        beats: [
          { at: 0, run: () => { startSet('p4'); mood('candle'); SX.lgTo = 1; SX.stTo = [0.7, 0.4, 0]; SX.warmTo = 0.6; SX.dumpN = Math.max(SX.dumpN, 2);
            tinHome(); SX.flagK = SX.flagTo = 0; SX.cou.seatH = SX.wen.seatH = 0.085; put(SX.cou, -0.35, -0.005, 0); put(SX.wen, -0.245, -0.005, 0, 0.1); [SX.cou, SX.wen].forEach((P) => { const w = P.sxWalk; if (w) w.then = (F) => { F.sxYaw = 0; F.sitTo = 1; }; else P.sitTo = 1; });
            put(SX.gpa, -0.1, 0.03, -1.1, 0.05); put(SX.gma, 0.08, -0.295, 0); put(SX.aunt, 0.2, -0.295, 0); put(SX.unc, 0.32, -0.295, 0); put(SX.mum, -0.085, -0.18, 1.25); put(SX.dad, 0.445, -0.12, -0.9);
            act(SX.aunt, 'chop'); act(SX.mum, 'knead'); act(SX.dad, 'w', { hand: 0, at: (i, P, t) => new V3(0.36, 0.16 + Math.max(0, Math.sin(t * 6)) * 0.02, -0.18) }); act(SX.gma, 'talk', { hand: 1 }); SX.gma.sxYaw = -0.7; setFace(SX.gma, 'smile'); look('bal', () => head(SX.gma, -0.12), { ang: 0.26, I: 0.9 }); } },          // “Could you bring …?”：外婆转过身对外公说
          { at: 2, run: () => { walkTo(SX.gpa, new V3(-0.36, 0, -0.2), 0.9, 0.1, -Math.PI / 2, (F) => { act(F, 'w', { hand: 2, at: (i) => tinW().add(new V3(0, 0.004, i ? 0.03 : -0.03).applyAxisAngle(new V3(0, 1, 0), F.root.rotation.y)) }); SX.tinGo = { t: 0, by: F }; walkTo(F, new V3(-0.115, 0, 0.015), 0.9, 0.4, -1.35); }); } },          // bring：外公去柜子上拿零食，捧着走到文文身边
          { at: 4, run: () => { auto2('folk', 'favourite snacks'); } },
          { at: 8, run: () => { look('bal', () => head(SX.gpa, -0.12), { ang: 0.26, I: 0.9 }); } },
          { at: 10, run: () => { act(SX.gma, 'w', { hand: 0, at: (i, P, t) => SX.wok.clone().add(new V3(Math.cos(t * 5) * 0.018, 0.03, Math.sin(t * 5) * 0.012)) }); SX.gma.sxYaw = 0; } },
          { at: 10, run: () => { SX.tinGo = { t: 1, give: SX.wen }; act(SX.wen, 'w', { hand: 2, at: (i) => tinW().add(new V3(i ? 0.03 : -0.03, 0.004, 0).applyAxisAngle(new V3(0, 1, 0), SX.wen.root.rotation.y)) }); setFace(SX.wen, 'joy'); look('chopin', () => head(SX.wen, -0.08), { ang: 0.22, I: 0.9 }); } },          // 外公把糖盒递到文文手里
          { at: 11, run: () => { act(SX.gpa, 'none'); SX.tinLid.rotation.x = -1.7; } },          // shared：她打开盖子
          { at: 13, run: () => { SX.candyT = 0; act(SX.cou, 'w', { hand: 1, at: () => toTH(SX.cou.spine, 0.07 * SX.cou.H, 0.17 * SX.cou.H, 0.2 * SX.cou.H) }); setFace(SX.cou, 'surprise'); } },          // the snacks with my cousin：一颗糖从盒子里递到表弟手里
          { at: 15, run: () => { setFace(SX.cou, 'joy'); auto2('folk', 'the snacks'); } },
          { at: 19, run: () => { turnTo(SX.wen, -0.115, 0.1); act(SX.wen, 'talk', { hand: 1 }); rise(SX.school, 0.1); act(SX.cou, 'none'); look('chopin', () => toTH(SX.school.g, 0, 0.05, 0), { ang: 0.26, I: 0.9 }); } },          // told Grandpa about school：她讲起学校，地上长出一座小学校
          { at: 19, run: () => { auto2('bal', 'Grandpa'); } },
          { at: 22, run: () => { setFace(SX.gpa, 'joy'); look('bal', () => head(SX.gpa, -0.12), { ang: 0.24, I: 0.9 }); } },          // He was happy
          { at: 26, run: () => { SX.flagTo = 1; act(SX.gpa, 'thumb', { hand: 0 }); } },          // to hear I was doing well at school：学校的红旗升到顶，外公竖起大拇指
          { at: 33, run: () => { rise(SX.table, 0); SX.lidUp = 1; act(SX.unc, 'w', { hand: 1, at: () => toTH(SX.lid, 0, 0.012, 0.03) }); SX.stTo = [0.6, 1, 0]; sink(SX.school, 0.6); act(SX.wen, 'none'); act(SX.gpa, 'none'); look('folk', () => toTH(SX.table.g, 0, 0.1, 0), { ang: 0.3, I: 0.8 }); } },          // When dinner was ready：蒸笼一揭，圆桌长出来
          { at: 37, run: () => { tinDrop(); SX.tin.position.set(-0.245, 0.086, -0.005); SX.tin.rotation.set(0, 0, 0); SX.wen.sitTo = 0; act(SX.wen, 'up', { hand: 1 }); setFace(SX.wen, 'joy'); look('chopin', () => head(SX.wen, -0.1), { ang: 0.22, I: 1 }); } },          // I asked, “Can I help?”：文文把糖盒放在凳上，站起来举手
          { at: 39, run: () => { auto2('chopin', 'Can I help?'); walkTo(SX.wen, new V3(-0.16, 0, 0.09), 0.46, 0.06, 1.0); } },          // 往桌子那边走
        ],
        tableau: [() => { RIM.bal.to = 0.4; RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.4; }, () => { RIM.bal.to = 0.4; }, () => { RIM.chopin.to = 0.45; }],
      },
      p5: {
        anchors: {
          chopin: (t) => (/^(we|us)$/i.test(t || '') ? toTH(SX.table.g, 0, 0.36, 0) : head(SX.wen, 0.07)),
          bal: (t) => (/Mum/.test(t || '') ? head(SX.mum, 0.07) : /uncle/.test(t || '') ? head(SX.unc, 0.07) : head(SX.dad, 0.07)),
          folk: () => toTH(SX.table.g, 0, 0.12, 0.23),
        },
        beats: [
          { at: 0, run: () => { startSet('p5'); mood('candle'); SX.lgTo = 1; SX.warmTo = 0.6; SX.stTo = [0.4, 0.4, 0];
            put(SX.gma, 0.08, -0.295, 0); put(SX.aunt, 0.2, -0.295, 0); put(SX.unc, 0.32, -0.295, 0); put(SX.mum, -0.085, -0.18, 1.25); put(SX.dad, 0.445, -0.12, -0.9); put(SX.gpa, -0.115, 0.015, -1.35); put(SX.cou, -0.35, -0.005, 0);
            { const w = SX.cou.sxWalk; if (w) w.then = (F) => { F.sxYaw = 0; F.sitTo = 1; }; else SX.cou.sitTo = 1; } SX.cou.seatH = 0.085; SX.wen.sitTo = 0; SX.bowlTo.fill(0);
            act(SX.dad, 'w', { hand: 0, at: () => toTH(SX.table.g, 0, 0.14, 0) }); SX.dad.sxYaw = -1.0; setFace(SX.dad, 'smile'); look('bal', () => head(SX.dad, -0.12), { ang: 0.24, I: 0.9 });
            const W = SX.wen, A0r = -1.72, st = new V3(TC.x + Math.sin(A0r) * 0.245, 0, TC.z - Math.cos(A0r) * 0.245); if (vis(W)) walkTo(W, st, 0.45, 0.05, null, () => ARC(W, 0.245, A0r, SEATA[7] + 0.12, 1.75)); else { W.root.position.copy(st); W.sit = W.sitTo = 0; popIn(W); ARC(W, 0.245, A0r, SEATA[7] + 0.12, 1.75, 0.3); } } },          // “You can set the table”：爸爸指着桌子；文文沿着桌子后面走过去，走到哪个座位，哪儿就摆好一副碗筷
          { at: 5, run: () => { auto2('bal', 'Dad'); } },
          { at: 7, run: () => { for (const P of SX.all) if (P.apron) P.apronTo = 0; act(SX.dad, 'none'); const ord = [SX.gpa, SX.cou, SX.gma, SX.mum, SX.wen, SX.aunt, SX.unc, SX.dad], V = (x, z) => new V3(x, 0, z), via = new Map([[SX.gma, [V(-0.08, -0.29), V(-0.08, -0.09)]], [SX.aunt, [V(0.43, -0.29), V(0.44, -0.04)]], [SX.unc, [V(0.43, -0.29), V(0.45, -0.02)]]]); ord.forEach((P, k) => { const s = seatAt(k), yaw = Math.atan2(TC.x - s.x, TC.z - s.z), sit = (F) => { F.root.rotation.y = yaw; F.sxYaw = null; F.sitTo = 1; act(F, 'eat', { off: k * 1.3, sp: 2 + (k % 3) * 0.4 }); }; P.act = null; P.seatH = P === SX.cou ? 0.11 : 0.075; if (!vis(P)) { put(P, s.x, s.z, yaw); P.sit = P.sitTo = 1; act(P, 'eat', { off: k * 1.3, sp: 2 }); return; } const pts = [...(via.get(P) || []), s], d = P === SX.aunt ? 0.32 : P === SX.unc ? 0 : 0.05 * k, up = P.sit > 0.05 ? 0.45 : 0; P.sitTo = 0; const go = (j) => (F) => { if (j >= pts.length) return sit(F); const p = pts[j], dist = F.root.position.clone().setY(0).distanceTo(p); walkTo(F, p, Math.max(0.18, dist * (P === SX.aunt || P === SX.unc ? 2.45 : 3.6)), j ? 0 : d + up, null, go(j + 1)); }; go(0)(P); }); rise(SX.food, 0.4); SX.stTo = [0, 0, 1]; SX.arc = null; SX.bowlTo.fill(1); look('chopin', () => toTH(SX.table.g, 0, 0.1, 0), { ang: 0.32, I: 0.9 }); } },          // We then enjoyed all the delicious food：一家人围着坐下，一桌菜长出来、冒着热气
          { at: 12, run: () => { auto2('folk', 'delicious food'); } },
          { at: 14, run: () => { act(SX.mum, 'w', { hand: 0, at: () => head(SX.mum, -0.11).add(new V3(0, 0, 0.01)) }); setFace(SX.mum, 'joy'); SX.warmTo = 1; SX.homeGlowTo = 1; look('folk', () => toTH(SX.table.g, 0, 0.12, 0), { ang: 0.3, I: 1 }); } },          // “Mm, the familiar taste of home!”：妈妈尝了一口，闭上眼笑；一桌菜和灯笼一起暖起来
          { at: 17, run: () => { auto2('folk', 'taste of home'); } },
          { at: 20, run: () => { act(SX.mum, 'eat', { off: 0, sp: 2 }); SX.homeGlowTo = 0.3; } },
          { at: 21, run: () => { look('bal', () => head(SX.mum, -0.12), { ang: 0.22, I: 0.9 }); } },
          { at: 25, run: () => { SX.unc.sitTo = 0; act(SX.unc, 'talk', { hand: 2, sp: 1.6 }); SX.unc.talkT = 0; look('bal', () => head(SX.unc, -0.12), { ang: 0.24, I: 1 }); for (const P of SX.all) if (P !== SX.unc) { P.act = { k: 'eat', off: 0, sp: 0.6 }; } } },          // my uncle told us some jokes：舅舅站起来，比划着讲笑话
          { at: 26, run: () => { auto2('bal', 'my uncle'); } },
          { at: 35, run: () => { SX.unc.talkT = -1; for (const P of SX.all) { P.laughTo = 1; setFace(P, 'joy'); act(P, 'laugh'); } SX.unc.sitTo = 1; look('chopin', () => toTH(SX.table.g, 0, 0.12, 0), { ang: 0.34, I: 1 }); } },          // we had a good laugh：大家笑成一团
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.folk.to = 0.4; RIM.chopin.to = 0.3; }, () => { RIM.folk.to = 0.45; RIM.bal.to = 0.25; }, () => { RIM.chopin.to = 0.4; RIM.bal.to = 0.3; }],
      },
      p6: {
        anchors: {
          chopin: (t) => (/hand/.test(t || '') ? mid(SX.wen, SX.gma, 0.14) : head(SX.wen, 0.07)),
          bal: (t) => (/Mum|you/.test(t || '') ? head(SX.mum, 0.07) : head(SX.gma, 0.07)),
          folk: (t) => (/tear/.test(t || '') ? head(SX.mum, 0.15) : toTH(SX.house.g, 0, 0.32, 0.05)),
        },
        beats: [
          { at: 0, run: () => { startSet('p6'); SX.roadTo = 1; SX.snowTo = 0.6; SX.days = 0; SX.lgTo = 0.6;
            for (const P of SX.all) { P.act = null; P.laughTo = 0; setFace(P, 'smile'); }
            put(SX.wen, 0.0, 0.11, 0.95, 0.1); put(SX.gma, 0.08, 0.105, -0.95, 0.15); put(SX.mum, -0.11, 0.04, 0.75, 0.05); put(SX.dad, -0.21, 0.13, 0.7, 0.2); put(SX.gpa, 0.19, 0.01, -0.85, 0.25); put(SX.cou, 0.2, 0.12, -0.8, 0.3); put(SX.aunt, 0.3, 0.03, -0.6, 0.35); put(SX.unc, 0.38, 0.08, -0.6, 0.4);
            look('chopin', () => toTH(SX.house.g, -0.1, 0.08, 0.2), { ang: 0.34, I: 0.7 }); } },          // Several days later：一家人走到屋外雪地；天黑了又亮、亮了又黑（过了几天）
          { at: 3, run: () => { SX.suitBy = null; SX.suit.position.set(-0.28, 0, 0.15); SX.suit.rotation.set(0, 0.4, 0); SX.suitTo = 1; } },          // when we were leaving：箱子又拿出来了
          { at: 7, run: () => {
            SX.holdT = 0;
            const contact = (i) => mid(SX.wen, SX.gma, 0).setY(0.17 + 0.012 * ease(clamp01(SX.holdT / 1.2)))
              .add(new V3(0, 0, i ? 0.001 : 0.023));
            act(SX.gma, 'w', { hand: 2, at: (i) => contact(i).add(new V3(0.002, 0.002, 0)) });
            act(SX.wen, 'w', { hand: 2, at: (i) => contact(1 - i) });
            setFace(SX.gma, 'smile'); look('bal', () => mid(SX.wen, SX.gma, -0.12), { ang: 0.24, I: 1 });
          } },          // 外婆慢慢握拢双手，问完还牵着文文，直到妈妈含泪点头。
          { at: 10, run: () => { auto2('chopin', 'my hands'); } },
          { at: 12, run: () => { exprTo(SX.gma, 'sad'); } },          // and asked us
          { at: 14, run: () => { SX.homeGlowTo = 1; SX.lgTo = 1; look('folk', () => toTH(SX.house.g, 0, 0.12, 0.1), { ang: 0.36, I: 0.9 }); } },          // “Will you come home more often?”：屋檐下的灯笼亮起来
          { at: 16, run: () => { auto2('folk', 'come home'); } },
          { at: 20, run: () => { turnTo(SX.mum, 0.1, 0.25); exprTo(SX.mum, 'sad'); look('bal', () => head(SX.mum, -0.12), { ang: 0.2, I: 1 }); } },          // Mum nodded
          { at: 21, run: () => nod(SX.mum) },
          { at: 22, run: () => { SX.tearT = 0; } },          // with tears in her eyes：眼眶里的泪渐渐盈起
          { at: 23, run: () => { auto2('folk', 'tears in her eyes'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.4; RIM.folk.to = 0.3; SP.follow = fol(() => mid(SX.wen, SX.gma, -0.12)); }, () => { RIM.bal.to = 0.45; RIM.folk.to = 0.4; SP.follow = fol(() => head(SX.mum, -0.12)); }],
      },
    };
    // ── 每帧：人的胳膊、头、身子、坐下；道具
    const RQ = [new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.1)), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.1))], A0 = new V3();
    const armL = (P, i, v, w, pole) => { reach(P, i, v, pole || new V3(i ? 0.7 : -0.7, -1, -0.5)); if (w < 0.999) { P.sh[i].quaternion.slerp(RQ[i], 1 - w); P.el[i].rotation.x *= w; } };          // v：身子坐标
    const armH = (P, i, x, y, z, w, pole) => armL(P, i, A0.set(x * P.H, y * P.H, z * P.H), w, pole);
    const armRest = (P, i) => { P.sh[i].quaternion.copy(RQ[i]); P.el[i].rotation.set(0, 0, 0); };
    const actTick = (P, t, dt) => {
      const a = P.act && P.act.k !== 'none' ? P.act : null; P.aw = damp(P.aw, a ? 1 : 0, 5, dt); if (a) P.lastA = a;
      const L = a || P.lastA, w = P.aw; if (!L || w < 0.004) { armRest(P, 0); armRest(P, 1); return; }
      const hands = L.hand == null ? [0, 1] : L.hand === 2 ? [0, 1] : [L.hand], sp = L.sp || 1;
      for (const i of [0, 1]) {
        if (!hands.includes(i) && !['stretch', 'open', 'laugh', 'knead', 'eat', 'chop'].includes(L.k)) { armRest(P, i); continue; }
        const s = i ? 1 : -1;
        if (L.k === 'w') { const v = L.at(i, P, t); if (v) armL(P, i, toSpine(P, v), w); else armRest(P, i); }
        else if (L.k === 'wave') armH(P, i, s * (0.17 + 0.05 * Math.sin(t * 9)), 0.52, 0.07, w);
        else if (L.k === 'up') armH(P, i, s * 0.07, 0.66, 0.04, w);
        else if (L.k === 'open') armH(P, i, s * 0.3, 0.36, 0.15, w);
        else if (L.k === 'stretch') armH(P, i, s * 0.08, 0.64, -0.01, w);
        else if (L.k === 'talk') armH(P, i, s * (0.11 + 0.04 * Math.sin(t * 3 * sp + i)), 0.2 + 0.06 * Math.sin(t * 5 * sp + i * 2.2), 0.2, w);
        else if (L.k === 'laugh') armH(P, i, s * 0.06, 0.13 + 0.012 * Math.sin(t * 18 + i), 0.14, w);
        else if (L.k === 'knead') armH(P, i, s * 0.04, -0.03 + 0.02 * Math.sin(t * 7 + i * Math.PI), 0.28, w);
        else if (L.k === 'chop') { if (i === 0) armH(P, 0, -0.04, -0.01 + 0.08 * Math.max(0, Math.sin(t * 12)), 0.3, w); else armH(P, 1, 0.06, -0.02, 0.28, w); }
        else if (L.k === 'thumb') armH(P, i, s * 0.06, 0.4, 0.26, w);
        else if (L.k === 'eat') { if (i === 0) { const e = Math.max(0, Math.sin(t * sp + (L.off || 0))) ** 2; armH(P, 0, -0.05 + 0.03 * e, 0.17 + 0.2 * e, 0.24 - 0.1 * e, w); } else armH(P, 1, 0.06, 0.16, 0.22, w); }
        else armRest(P, i);
      }
    };
    const bodyTick = (P, t, dt) => {
      P.laugh = damp(P.laugh, P.laughTo, 4, dt); const lw = P.laugh;
      P.spine.rotation.x = P.lean0 + (P.leanK = damp(P.leanK || 0, P.lean, 3, dt)) - lw * (0.06 + 0.04 * Math.sin(t * 17 + P.H * 50)); P.spine.rotation.z = 0;
      let nx = 0, ny = 0; if (P.nod >= 0) {
        P.nod += dt;
        nx = 0.23 * ease(clamp01(P.nod / 0.44)) - 0.16 * ease(clamp01((P.nod - 1.65) / 0.7));
      }
      if (P.shake >= 0) { P.shake += dt; ny = 0.42 * Math.sin(P.shake * 10) * clamp01(1.3 - P.shake); if (P.shake > 1.4) P.shake = -1; }
      if (P.talkT >= 0) { P.talkT += dt; setFace(P, Math.sin(P.talkT * 4) > 0.3 ? 'surprise' : 'joy'); }
      P.neck.rotation.x = -0.2 + nx - lw * (0.14 + 0.05 * Math.sin(t * 17)); P.neck.rotation.y = ny;
      if (P.scarfT) P.scarfT.rotation.z = SX.wind * (0.9 + 0.35 * Math.sin(t * 13 + P.H * 40)) * (P.root.rotation.y > 0 ? -1 : 1) + 0.05 * Math.sin(t * 2);
    };
    const sxUpdate = (t, dt, dtR) => {
      for (const F of SX.pops) {
        const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; }
        p.t += dtR / (p.out ? 0.4 : 0.5); const k = clamp01(p.t);
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, 1 - ease(k))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k))); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } }
      }
      for (const F of SX.all) F.walking = false;
      for (let i = SX.walks.length - 1; i >= 0; i--) {
        const F = SX.walks[i], w = F.sxWalk; if (!w) { SX.walks.splice(i, 1); continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), dx = w.to.x - w.from.x, dz = w.to.z - w.from.z;
        F.root.position.lerpVectors(w.from, w.to, ease(k)); if (k < 1 && dx * dx + dz * dz > 1e-6) { F.root.rotation.y = Math.atan2(dx, dz); F.sxYaw = null; }
        walkLegs(F, t * w.spd, k < 1 ? 1 : 0); F.walking = k < 1;
        if (k >= 1) { F.sxWalk = null; SX.walks.splice(i, 1); walkLegs(F, 0, 0); if (w.yaw != null) F.sxYaw = w.yaw; if (w.then) w.then(F); }
      }
      if (SX.arc) { const A = SX.arc, F = A.F; A.t += dt / A.dur; if (A.t >= 0) { const k = clamp01(A.t), a = A.a0 + (A.a1 - A.a0) * k; F.root.position.set(TC.x + Math.sin(a) * A.r, 0, TC.z - Math.cos(a) * A.r); F.root.rotation.y = Math.atan2(Math.cos(a), Math.sin(a)); F.sxYaw = null; walkLegs(F, t * 9, k < 1 ? 1 : 0); F.walking = k < 1; act(F, 'w', { hand: 1, at: () => toTH(SX.table.g, Math.sin(a + 0.25) * 0.1, TABLE_H + 0.02, -Math.cos(a + 0.25) * 0.1) }); SEATA.forEach((sa, j) => { if (a >= sa) SX.bowlTo[j] = 1; }); if (k >= 1) { SX.arc = null; walkLegs(F, 0, 0); F.act = null; F.sxYaw = 0.4; } } }          // 摆碗筷：走到哪个座位后面，哪副碗筷就摆好
      for (const F of SX.all) if (F.sxYaw != null) { const d = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += d * Math.min(1, dt * 4); if (Math.abs(d) < 0.002) F.sxYaw = null; }
      if (SX.holdT >= 0) {
        SX.holdT += dt;
        SX.gma.head.rotation.z = 0.1 * ease(clamp01((SX.holdT - 1.5) / 0.65));
      }
      for (const P of SX.all) {
        if (!P.root.visible) continue;
        P.sit = damp(P.sit, P.sitTo, 4, dt); const s = P.sit;
        if (!P.walking) { P.thigh.forEach((q) => { q.rotation.x = -1.5 * s; }); P.shin.forEach((q) => { q.rotation.x = 1.45 * s; }); const hop = P.hop ? Math.abs(Math.sin(t * 7)) * 0.025 * P.hop : 0; P.root.position.y = (P.seatH + 0.012 - 0.5 * P.H) * s + hop; if (P.hop) { P.hop = Math.max(0, P.hop - dt * 0.5); } }
        if (P.apron) P.apron.opacity = damp(P.apron.opacity, P.apronTo, 3.6, dt);
        actTick(P, t, dt); bodyTick(P, t, dt);
      }
      // 第 1 段：灯笼、福字长出来
      SX.festK = damp(SX.festK, SX.festTo, 2.2, dt); SX.fest.visible = SX.festK > 0.01; SX.fest.scale.setScalar(Math.max(0.001, back(clamp01(SX.festK))));
      SX.lg = damp(SX.lg, SX.lgTo, 1.5, dt); SX.homeGlow = damp(SX.homeGlow, SX.homeGlowTo, 1.6, dt); lanM.emissiveIntensity = SX.lg * (0.95 + 0.05 * Math.sin(t * 7)) + SX.homeGlow * 0.5;
      // 第 2 段：火车、钟、汽车、雪路、箱子
      if (SX.trainGo) { const g = SX.trainGo; g.t += dt / g.dur; if (g.t >= 0) { const k = clamp01(g.t), e = g.x1 > g.x0 ? ease(k) : g.x0 > g.x1 && g.x0 > 0.3 ? 1 - (1 - k) ** 2 : k * k; SX.trainX = g.x0 + (g.x1 - g.x0) * e; if (k >= 1) SX.trainGo = null; } }
      if (SX.train.visible) { SX.train.position.x = SX.trainX; SX.cars.forEach((c, i) => { const f = SX.trainX + i * (CAR + 0.006) - CAR / 2, b = f + CAR; c.visible = f < PORT_R && b > PORT_L; }); if (SX.trainX < -0.6) SX.train.visible = false; }          // 车厢只在两座山之间露出来（在山肚子里时藏着）
      SX.clockK = SX.clockTo > SX.clockK ? Math.min(SX.clockTo, SX.clockK + dt / 2.05) : SX.clockTo; { const h = 7 + SX.clockK * (16 / 3); SX.hourH.rotation.z = -(h / 12) * Math.PI * 2; SX.minH.rotation.z = -(h - 7) * Math.PI * 2; SX.sectors.forEach((s, k) => { const end = 8 + k + (k < 5 ? 0 : -2 / 3); s.material.opacity = damp(s.material.opacity, h >= end - 0.02 ? 0.85 : 0, 8, dt); }); }          // 钟：7 点走到 12 点 20，走过的每个钟头染红一格
      if (SX.busGo) { const g = SX.busGo; g.t += dt / g.dur; if (g.t >= 0) { const k = clamp01(g.t); SX.busU = g.u0 + (g.u1 - g.u0) * (g.sinkAt != null ? k * k : 1 - (1 - k) ** 2); if (g.sinkAt != null && k > g.sinkAt) SX.busK = Math.max(0.001, 1 - (k - g.sinkAt) / (1 - g.sinkAt)); if (k >= 1) { SX.busGo = null; if (g.sinkAt != null) SX.bus.visible = false; } } }
      if (SX.bus.visible) { const u = Math.max(0.001, Math.min(0.999, SX.busU)), p = SX.roadC.getPointAt(u), tg = SX.roadC.getTangentAt(u); SX.bus.position.set(p.x, 0, p.z); SX.bus.rotation.y = Math.atan2(tg.x, tg.z); SX.bus.scale.set(1, SX.busK, 1); if (SX.busGo && SX.busU + 0.14 > SX.roadTo) SX.roadTo = Math.min(1, SX.busU + 0.14); }
      SX.roadK = damp(SX.roadK, SX.roadTo, 1.5, dt); const roadSteps = Math.round(SX.roadN * clamp01(SX.roadK));
      SX.roadParts.forEach((part, i) => { const n = Math.max(0, Math.min(10, roadSteps - i * 10)); part.visible = n > 0; part.geometry.setDrawRange(0, n * 6); });
      SX.suitK = damp(SX.suitK, SX.suitTo, 5, dt); SX.suit.visible = SX.suitK > 0.01; if (SX.suit.visible) { SX.suit.scale.setScalar(Math.max(0.001, SX.suitK)); const B = SX.suitBy; if (B && vis(B)) { const yaw = B.root.rotation.y, side = B === SX.gpa ? -1 : 1, bx = B.root.position.x - Math.sin(yaw) * 0.075 + Math.cos(yaw) * 0.025 * side, bz = B.root.position.z - Math.cos(yaw) * 0.075 - Math.sin(yaw) * 0.025 * side; SX.suit.position.x = damp(SX.suit.position.x, bx, 10, dt); SX.suit.position.z = damp(SX.suit.position.z, bz, 10, dt); SX.suit.rotation.set(0, yaw + Math.PI, 0); SX.suit.rotateX(B.walking ? -0.38 : -0.12); SX.suit.position.y = 0; } }          // 拉着走的时候箱子斜着跟在后面
      // 第 3–5 段：灶台的火、热气、蒸笼盖、饺子
      if (SX.room.g.visible) { SX.fire.emissiveIntensity = 0.9 + 0.35 * Math.sin(t * 11) * Math.sin(t * 7.3); SX.lidUpK = damp(SX.lidUpK || 0, SX.lidUp || 0, 4, dt); SX.lid.position.set(SX.lid0.x - 0.012 * SX.lidUpK, SX.lid0.y + 0.07 * SX.lidUpK, SX.lid0.z + 0.012 * SX.lidUpK); SX.lid.rotation.x = SX.lidUpK * 0.5;
        if (SX.dumpN > 0) { SX.dumpT = (SX.dumpT || 0) + dt; if (SX.dumpT > 1.4) { SX.dumpT = 0; SX.dumpN = Math.min(6, SX.dumpN + 1); } SX.dumps.forEach((d, i) => { d.visible = i < SX.dumpN; }); } }          // 妈妈一个接一个包好饺子
      const SRC = [SX.wok.clone().add(new V3(0, 0.03, 0)), toTH(SX.lid, 0, 0, 0).add(new V3(0, SX.lidUpK > 0.3 ? -0.03 : 0.02, 0)), TC.clone().setY(TABLE_H + 0.03)];
      for (let j = 0; j < 3; j++) SX.stOn[j] = damp(SX.stOn[j], SX.stTo[j] * (j < 2 ? (SX.room.g.visible ? clamp01(SX.room.g.scale.y) : 0) : SX.food.g.visible ? clamp01(SX.food.g.scale.y) : 0), 2, dt);
      for (const s of SX.steam) { const on = SX.stOn[s.src]; s.sp.visible = on > 0.02; if (!s.sp.visible) continue; const k = (t * 0.55 + s.ph) % 1, b = SRC[s.src]; s.sp.position.set(b.x + Math.sin(s.ph * 20 + t * 0.7) * 0.03 * k, b.y + 0.01 + k * 0.15, b.z + Math.cos(s.ph * 13) * 0.015); s.sp.scale.setScalar(0.03 + k * 0.06); s.sp.material.opacity = on * 0.32 * Math.sin(k * Math.PI) * (s.src === 1 && SX.lidUpK > 0.3 ? 1.6 : 1); }          // 热气：从锅里、蒸笼里、一桌菜上冒出来
      // 第 4 段：糖盒从柜子到外公手里、再到文文手里；一颗糖递给表弟；学校的红旗
      if (SX.tinGo) { const g = SX.tinGo; g.t += dt / 0.5; if (g.t >= 0.6 && SX.tin.parent !== TH) TH.attach(SX.tin); if (SX.tin.parent === TH) { const to = g.give ? lap(g.give) : carry(g.by); SX.tin.position.lerp(to.add(new V3(0, -0.012, 0)), Math.min(1, dt * (g.give ? 4 : 10))); SX.tin.rotation.y = damp(SX.tin.rotation.y, 0, 4, dt); } }          // 外公捧着糖盒走、递到文文膝上
      if (SX.candyT >= 0) { SX.candy.visible = true; if (SX.candyT < 1) { SX.candyT = Math.min(1, SX.candyT + dt / 0.9); const a = tinW().add(new V3(0, 0.015, 0)), b = handW(SX.cou, 1), p = a.clone().lerp(b, ease(SX.candyT)); p.y += Math.sin(SX.candyT * Math.PI) * 0.05; SX.candy.position.copy(p); SX.candy.rotation.y += dt * 8; } else SX.candy.position.copy(handW(SX.cou, 1).add(new V3(0, 0.004, 0))); }
      SX.flagK = damp(SX.flagK, SX.flagTo, 1.2, dt); SX.flag.position.y = 0.03 + SX.flagK * 0.098;
      // 第 5 段：碗筷一副副摆上；一桌菜和灯笼一起暖起来
      { const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new V3(), e3 = new THREE.Euler(); for (let j = 0; j < 8; j++) { SX.bowlK[j] = damp(SX.bowlK[j], SX.bowlTo[j], 6, dt); const k = Math.max(0.001, back(clamp01(SX.bowlK[j]))), b = SX.bowlAt[j], a = SEATA[j]; sc.setScalar(k); m4.compose(b, q.identity(), sc); SX.bowls.setMatrixAt(j, m4); for (const s of [-1, 1]) { const off = new V3(Math.cos(a) * (0.024 + s * 0.0035), 0.002, Math.sin(a) * (0.024 + s * 0.0035)); e3.set(Math.PI / 2, Math.PI - a, 0, 'YXZ'); q.setFromEuler(e3); m4.compose(b.clone().add(off), q, sc); SX.chops.setMatrixAt(j * 2 + (s > 0 ? 1 : 0), m4); } } SX.bowls.instanceMatrix.needsUpdate = SX.chops.instanceMatrix.needsUpdate = true; }          // 碗一副副摆上；筷子平放在碗边，朝着桌子中间
      SX.warm = damp(SX.warm, SX.warmTo, 1.3, dt); for (const m of SX.foodMats) m.emissive.setRGB(1, 0.55, 0.25).multiplyScalar(SX.homeGlow * 0.22);
      // 第 2、6 段：雪、风；第 6 段：天黑天亮几回、妈妈的眼泪
      SX.snowK = damp(SX.snowK, SX.snowTo * (SX.snow.g.visible ? 1 : 0), 1.2, dtR); SX.wind = damp(SX.wind, SX.windTo, 1.5, dt); SX.snowP.visible = SX.snowK > 0.01;
      if (SX.snowP.visible) { SX.snowP.material.opacity = SX.snowK * 0.9; SX.snowP.material.size = 0.008 + SX.wind * 0.003; SX.windX += dt * (0.01 + SX.wind * 0.22); const a = SX.snowP.geometry.attributes.position; SX.flakes.forEach((b, i) => { const y = 0.5 - ((0.5 - b[1] + t * (0.045 + SX.wind * 0.05)) % 0.5), x = ((b[0] + 0.47 + SX.windX + Math.sin(t * 0.8 + b[3]) * 0.012) % 0.94) - 0.47; a.setXYZ(i, x, y, b[2] + Math.cos(t * 0.6 + b[3]) * 0.01); }); a.needsUpdate = true; }          // 雪花：平时慢慢飘，起风时横着卷过去
      if (SX.days >= 0) { const prev = Math.floor(SX.days / 0.42); SX.days += dt; const cur = Math.floor(SX.days / 0.42); if (cur !== prev || SX.days < dt * 1.5) { if (cur >= 6) { mood('day'); SX.days = -1; SX.lgTo = 0.6; } else { mood(cur % 2 ? 'day' : 'dusk'); SX.lgTo = cur % 2 ? 0.3 : 1; } } }          // 几天以后：天黑、天亮、天黑……
      if (SX.tearT >= 0) {
        SX.tearT += dt;
        SX.tears.forEach((tr, i) => {
          const fill = ease(clamp01((SX.tearT - i * 0.09) / 0.62));
          tr.visible = fill > 0;
          tr.scale.set(fill, fill, fill * 0.65);
          tr.position.y = -(0.003 + fill * 0.008) * SX.mum.H;
        });
      }
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_ENTS = () => ({          // 画面里能点、能亮的东西（这一课）
      wenwen: [SX.wen.root], dad: [SX.dad.root], mum: [SX.mum.root], grandpa: [SX.gpa.root], grandma: [SX.gma.root], aunt: [SX.aunt.root], uncle: [SX.unc.root], cousin: [SX.cou.root],
      addressedMum: [SX.mum.root],          // your mum’s 的限定词随妈妈亮；人名没读到前，点妈妈不弹 your
      family: [SX.wen.root, SX.mum.root, SX.dad.root], parents: [SX.dad.root, SX.mum.root], cooks: SX.cooks.map((P) => P.root), elders: [SX.gpa.root, SX.cou.root], everyone: SX.all.map((P) => P.root),
      festival: [SX.fest], hainan: [SX.island.g], hometown: CUR === 'p1' ? [SX.homeM.g] : [SX.house.g], train: [SX.train], clock: [SX.clockG], bus: [SX.bus], village: [SX.house.g, SX.house2.g, SX.trees.g], road: [...SX.roadParts.slice(7), ...SX.roadParts.slice(0, 7)], roadEnd: SX.roadParts.slice(-2),
      scarves: [SX.gpa.scarfT, SX.cou.scarfT].filter(Boolean), listeners: SX.all.filter((P) => P !== SX.unc).map((P) => P.root),
      supperPrep: [...SX.supperPrep.slice(1), SX.supperPrep[0], ...SX.dumps], eyes: [SX.mumFace.leftEye, SX.mumFace.rightEye], face: [SX.mum.head], dadMouth: [SX.dadFace.mouth], mumMouth: [SX.mumFace.mouth],
      luggage: [SX.suit], house: CUR === 'p2' || CUR === 'p6' ? [SX.house.g] : SX.houseShell, kitchen: SX.cookingArea, snacks: [SX.tin, SX.candy], school: [SX.school.g], table: [SX.tableBody], food: SX.servedFood, tears: SX.tears, hands: SX.wen.hand,
    });
