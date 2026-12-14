    // ── Birthday Celebrations（七上 Unit 7 Section B 1b）：论坛上两个孩子各说自己怎么过生日。一个想法贯穿两段：生日是给“长大”做记号
    //   1 于小明：一块村里的空地；左边一本台历翻到 13 JUNE；小方桌上一碗长寿面加两个鸡蛋，他坐着挑起一根长长的面；起身和爸妈站到村口大树下，三脚架上的相机一闪，
    //     洞里吐出一张真的照片（就是刚才那一刻），照片浮在空中，他抬头看着笑；他走到右前方，想象一棵苗在半空的冷光里长高；最后他转过来问我们
    //   2 朱迪：朱迪走到小明旁边竖起大拇指，两人之间又浮现那棵想象中的树；村里的地收走、木地板铺开，台历翻到 28 JULY；屋里一张圆桌、几只气球、两个朋友；妈妈端来巧克力蛋糕，
    //     大家唱歌、她许愿、吹灭蜡烛；切走几块分给大家；她拆开礼物；爸爸在门上给她画一道新的身高线（以前每年的几道在下面），大家看着那一排记号；最后她转过来问我们
    const LESSON_PHRASE = 0.48;
    const SX = { pops: new Set(), walks: [], hideAfter: null };
    const popIn = (F, d = 0) => { if (SX.hideAfter) SX.hideAfter = SX.hideAfter.filter((g) => g !== F.root.parent); F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; SX.pops.add(F); };          // 人长出来：从脚下弹起来
    const popOut = (F, d = 0) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / 0.4, out: true }; F.sxWalk = null; SX.pops.add(F); };          // 人退场：缩回去
    const walkTo = (F, to, dur = 1.6, d = 0, face = null, then = null) => { F.root.visible = true; F.sxWalk = { t: -d / dur, dur, from: F.root.position.clone().setY(0), to: to.clone(), face, then }; if (!SX.walks.includes(F)) SX.walks.push(F); };
    const faceTo = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.sxYaw = null; };
    const turnTo = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };          // 慢慢转过去
    const bdIDQ = new THREE.Quaternion(), bdV = (x, y, z) => new V3(x, y, z);
    const bdOff = (o) => { o.traverse((m) => { if (m.isMesh) { m.raycast = () => {}; m.userData.noFrame = true; } }); return o; };
    const bdInk = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };          // 人物和主角道具：雾灰里保留黑白红
    // ── 地面：0.98 × 0.74 的一块
    const BDF = { W: 0.98, D: 0.74 };
    const bdNoise = (x, w, h, n, col, a0, a1) => { for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${col},${a0 + ((i * 17) % 10) * (a1 - a0) / 10})`; x.fillRect((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 3), 1 + ((i >> 2) % 2)); } };
    const bdFloor = (tex, side) => { const g = new THREE.Group(); mesh(new THREE.BoxGeometry(BDF.W, 0.012, BDF.D), envM(side, 0.85), g, 0, -0.0065, 0); const pl = new THREE.Mesh(new THREE.PlaneGeometry(BDF.W, BDF.D), envM(0xffffff, 0.85, { map: tex })); pl.rotation.x = -Math.PI / 2; pl.position.y = 0.0002; pl.receiveShadow = true; pl.raycast = () => {}; pl.userData.noFrame = true; g.add(pl); return g; };
    const bdTexVillage = () => canvasTex(1024, 774, (x, w, h) => {          // 村里的空地：压实的黄土，一条走出来的小路，几丛草
      x.fillStyle = '#c9bea6'; x.fillRect(0, 0, w, h); bdNoise(x, w, h, 9000, '110,92,64', 0.03, 0.1);
      x.strokeStyle = 'rgba(176,160,130,0.8)'; x.lineWidth = 70; x.lineCap = 'round'; x.beginPath(); x.moveTo(w * 0.05, h * 0.98); x.bezierCurveTo(w * 0.35, h * 0.7, w * 0.45, h * 0.45, w * 0.62, h * 0.2); x.stroke();
      for (let i = 0; i < 60; i++) { const gx = (i * 173.3) % w, gy = (i * 91.7 + 40) % h; x.fillStyle = `rgba(${96 + (i % 5) * 6},${118 + (i % 7) * 4},${70},0.35)`; x.beginPath(); x.ellipse(gx, gy, 18 + (i % 4) * 8, 9 + (i % 3) * 4, 0, 0, 7); x.fill(); }
    });
    const bdTexWood = () => canvasTex(1024, 774, (x, w, h) => {          // 屋里的木地板
      x.fillStyle = '#b89a78'; x.fillRect(0, 0, w, h); const n = 14;
      for (let i = 0; i < n; i++) { const y0 = (i * h) / n; x.fillStyle = `rgba(${120 + (i * 37) % 30},${92 + (i * 23) % 20},${66},0.18)`; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(70,50,34,0.45)'; x.fillRect(0, y0, w, 2); const off = (i * 211) % 300; for (let s = off; s < w; s += 300) x.fillRect(s, y0, 2, h / n); }
      bdNoise(x, w, h, 6000, '80,56,36', 0.03, 0.08);
    });
    // ── 人（引擎的身体，换上今天的衣服）
    const bdPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xeac9a6, 0.62), top = mk(o.top ?? 0x34405e, 0.78), legs = mk(o.legs ?? 0x2a2c34, 0.8), shoe = mk(o.shoe ?? 0x1c1a1a, 0.5);
      const fore = o.sleeve === 'short' ? skin : top;
      const thigh = o.skirt != null ? skin : legs, shin = o.skirt != null ? skin : legs;
      const P = body(H, { thigh, shin, foot: shoe, torso: top, upper: top, fore, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.09);
      P.mats = mats; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x231a14, 0.9); const cap = hairCap(P, hair, o.hairK || 1); cap.rotation.x = -0.80; cap.position.y += 0.008 * H;
      if (o.pony) for (let i = 0; i < 4; i++) { const b = mesh(new THREE.SphereGeometry(0.02 * H * (1 - i * 0.15), 10, 8), hair, P.head, 0, 0.02 * H - i * 0.035 * H, -0.06 * H - i * 0.008 * H); b.scale.set(1, 1.3, 1); }
      if (o.longHair) { const lh = mesh(new THREE.SphereGeometry(0.05 * H, 14, 10), hair, P.head, 0, -0.03 * H, -0.035 * H); lh.scale.set(1.15, 1.45, 0.75); }
      if (o.bob) { const lh = mesh(new THREE.SphereGeometry(0.052 * H, 14, 10), hair, P.head, 0, -0.012 * H, -0.02 * H); lh.scale.set(1.2, 1.05, 1.0); }
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.05 * H, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.35), hair, P.head, 0, 0.022 * H, 0.012 * H); f.rotation.x = -0.25; f.scale.set(1.12, 1, 1.1); }
      if (o.skirt != null) { const sk = (P.skirt = joint(P.hips, 0, 0.07 * H, 0)); mesh(skirtGeo(H, 0, 0.066, 0.115, 0.2, 0.04), mk(o.skirt, 0.75, { side: THREE.DoubleSide }), sk); }
      if (o.shirt != null) mesh(new THREE.BoxGeometry(0.05 * H, 0.17 * H, 0.004 * H), mk(o.shirt, 0.8), P.spine, 0, 0.19 * H, 0.049 * H).rotation.x = -0.05;          // 敞开的外套里露出一道 T 恤
      if (o.apron != null) mesh(new THREE.BoxGeometry(0.1 * H, 0.22 * H, 0.004 * H), mk(o.apron, 0.8), P.spine, 0, 0.12 * H, 0.06 * H).rotation.x = -0.12;          // 围裙
      if (o.glasses) { const gm = mk(0x1a1a1a, 0.4); for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.012 * H, 0.0022 * H, 6, 16), gm, P.head, s * 0.02 * H, 0.004 * H, 0.056 * H); r.rotation.y = s * 0.15; } }
      for (const m of mats) m.userData.inkFg = true;
      P.pz = {}; P.pk = {}; P.lookY = 0; P.lookTo = 0; P.grow = 1; P.growTo = 1;
      P.root.visible = false; P.root.scale.setScalar(0.001); TH.add(P.root); return P;
    };
    const bdLegDrop = (P) => { const a0 = P.thigh[0].rotation.x, b0 = P.shin[0].rotation.x, a1 = P.thigh[1].rotation.x, b1 = P.shin[1].rotation.x, l = Math.max(0.235 * Math.cos(a0) + 0.232 * Math.cos(a0 + b0), 0.235 * Math.cos(a1) + 0.232 * Math.cos(a1 + b1)); return (0.467 - l) * P.H; };
    const bdPoseSet = (F, o) => { F.pz = { ...o }; };          // 这个人这一拍的姿势（几个权重，每帧慢慢过去）
    const bdQ0 = new THREE.Quaternion(), bdE0 = new THREE.Euler();
    const bdArm = (P, i, tgt, pole, w) => {          // 一只手伸到身上某处（spine 坐标），w 是用几分
      if (w <= 0.001) return; const s = i ? 1 : -1, ex0 = P.el[i].rotation.x; bdQ0.copy(P.sh[i].quaternion);
      reach(P, i, tgt, pole); P.sh[i].quaternion.copy(bdQ0.clone().slerp(P.sh[i].quaternion, Math.min(1, w))); P.el[i].rotation.x = ex0 + (P.el[i].rotation.x - ex0) * Math.min(1, w); void s;
    };
    const bdWorldTgt = (P, p) => { P.root.updateMatrixWorld(true); return P.spine.worldToLocal(TH.localToWorld(p.clone())); };
    const bdPose = (F, t, dt) => {          // 每个人每帧：坐、吃、挖、问、竖拇指、拍手、唱、许愿、吹、端、画线、想、指、量
      const K = F.pk, Z = F.pz, H = F.H; for (const q in Z) K[q] = damp(K[q] ?? 0, Z[q], 5, dt); for (const q in K) if (!(q in Z)) K[q] = damp(K[q], 0, 5, dt);
      const k = (q) => K[q] || 0;
      F.lookY = damp(F.lookY, F.lookTo, 4, dt); F.grow = damp(F.grow, F.growTo, 1.2, dt);
      if (!F.walking) { for (const i of [0, 1]) { F.thigh[i].rotation.set(-1.45 * k('sit') - 1.55 * k('open'), 0, 0); F.shin[i].rotation.set(1.45 * k('sit') + 2.45 * k('open'), 0, 0); } F.root.position.y = (F.baseY || 0) - bdLegDrop(F); }
      const sway = Math.sin(t * 3 + H * 50);
      F.spine.rotation.set(0.3 * k('lean') + k('dig') * (0.32 + 0.14 * Math.sin(t * 7)) + 0.32 * k('blow') + 0.75 * k('open') + 0.12 * k('carry'), 0.0, 0.06 * sway * k('sing'));
      F.neck.rotation.set(-0.25 + 0.25 * k('dig') + 0.3 * k('open') - 0.25 * k('up') + 0.12 * k('wish'), F.lookY, 0.08 * sway * k('sing'));
      for (const i of [0, 1]) { const s = i ? 1 : -1; F.sh[i].rotation.set(0.05, 0, s * 0.1); F.el[i].rotation.set(-0.2, 0, 0); }
      const e1 = 0.5 + 0.5 * Math.sin(t * 3.4);
      bdArm(F, 0, bdV(-0.02 * H, (0.25 + 0.12 * e1) * H, (0.13 - 0.03 * e1) * H), bdV(-1, -1, 0), k('eat'));
      bdArm(F, 1, bdV(0.07 * H, 0.2 * H, 0.15 * H), bdV(1, -1, 0), k('eat') * k('sit'));
      for (const i of [0, 1]) { const s = i ? 1 : -1;
        bdArm(F, i, bdV(s * 0.035 * H, 0.17 * H, 0.17 * H), bdV(s, -0.4, 0), k('dig'));
        bdArm(F, i, bdV(s * 0.13 * H, 0.23 * H, 0.14 * H), bdV(s, -1, 0), k('ask'));
        bdArm(F, i, bdV(s * (0.008 + 0.022 * (0.5 + 0.5 * Math.sin(t * 15))) * H, 0.28 * H, 0.14 * H), bdV(s, -1, 0), k('clap'));
        bdArm(F, i, bdV(s * 0.009 * H, 0.3 * H, 0.1 * H), bdV(s, -1, 0), k('wish'));
        bdArm(F, i, bdV(s * 0.06 * H, 0.2 * H, 0.17 * H), bdV(s, -1, 0), k('carry'));
        if (k('open') > 0.001) {
          const index = Math.min(2, Math.max(0, Math.floor((SX.giftT - 0.06) / 0.16)));
          const lid = SX.gifts[index].userData.lid;
          const edge = toTH(lid, -0.016, 0.003, s * 0.012);
          bdArm(F, i, bdWorldTgt(F, edge), bdV(s, -0.5, 0.3), k('open'));
        }
      }
      bdArm(F, 0, bdV(-0.05 * H, 0.32 * H, 0.2 * H), bdV(-1, -1, 0), k('thumb'));
      bdArm(F, 0, bdV(-0.21 * H, 0.52 * H, 0.19 * H), bdV(-1, 0, 0), k('lift')); bdArm(F, 1, bdV(0.07 * H, 0.2 * H, 0.15 * H), bdV(1, -1, 0), k('lift'));          // 挑面：右手举高，左手扶着碗
      bdArm(F, 0, bdV(-0.012 * H, 0.355 * H, 0.075 * H), bdV(-1, -1, 0), k('think')); bdArm(F, 1, bdV(0.0, 0.2 * H, 0.08 * H), bdV(1, -1, 0), k('think'));
      if (F.pointT && k('point') > 0.001) bdArm(F, F.pointI ?? 1, bdWorldTgt(F, F.pointT), bdV(F.pointI === 0 ? -1 : 1, -1, 0), k('point'));
      if (F.markT && k('mark') > 0.001) bdArm(F, 0, bdWorldTgt(F, F.markT), bdV(-1, -0.3, 0), k('mark'));
      if (F.measT && k('meas') > 0.001) bdArm(F, 1, bdWorldTgt(F, F.measT), bdV(1, -1, 0), k('meas'));
      if (F.grow !== 1 && !F.sxPop) F.root.scale.setScalar(F.grow);
    };
    // ── 台历（两段一直在左边）：一页一个日子，翻页是真的翻过去
    const CALT = {};
    const bdCalTex = (mon, day) => { const key = mon + day; if (CALT[key]) return CALT[key]; return (CALT[key] = canvasTex(320, 380, (x, w, h) => {
      x.fillStyle = '#f6f3ec'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f3540'; x.fillRect(0, 0, w, 96);
      x.fillStyle = '#ffffff'; x.font = 'bold 62px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(mon, w / 2, 52);
      if (day) { x.fillStyle = '#c3272b'; x.font = 'bold 200px Georgia, serif'; x.fillText(day, w / 2, 236); }
      x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4);
    })); };
    const bdCalendar = () => {
      const g = new THREE.Group(), wood = bdInk(M(0x6b4a34, 0.7)), ring = bdInk(M(0x9a9ea6, 0.35, { metalness: 0.4 })); SX.calMats = [wood, ring];
      const W2 = 0.13, H2 = 0.155;
      mesh(new THREE.BoxGeometry(W2 + 0.02, 0.012, 0.07), wood, g, 0, 0.006, 0);
      const back = mesh(new THREE.BoxGeometry(W2 + 0.012, H2 + 0.012, 0.006), wood, g, 0, 0.012 + H2 / 2 + 0.004, -0.016); back.rotation.x = -0.16;
      const pivot = (SX.calPivot = joint(g, 0, 0.012 + H2 + 0.012, -0.008)); pivot.rotation.x = -0.16;
      SX.dateTexture = canvasTex(320, 380, (ctx) => ctx.drawImage(bdCalTex('JUNE', '13').image, 0, 0));
      const pm = bdInk(M(0xffffff, 0.85, { map: SX.dateTexture })); pm.userData.inkKeepTextures = true; SX.calMats.push(pm);
      const page = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2), pm); page.position.set(0, -H2 / 2 - 0.004, 0.006); pivot.add(page); page.castShadow = true; page.raycast = () => {}; page.userData.noFrame = true;
      const fj = (SX.calFlipJ = joint(pivot, 0, 0, 0.0075)); const fm = (SX.calFlipM = bdInk(M(0xffffff, 0.85, { map: bdCalTex('JUNE', '13'), side: THREE.DoubleSide, transparent: true }))); fm.userData.inkKeepTextures = true; SX.calMats.push(fm);
      const fp = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2), fm); fp.position.set(0, -H2 / 2 - 0.004, 0); fj.add(fp); fp.raycast = () => {}; fp.userData.noFrame = true; fj.visible = false;
      for (const sx of [-0.04, 0, 0.04]) { const r = mesh(new THREE.TorusGeometry(0.007, 0.0016, 6, 14), ring, pivot, sx, 0.0, 0.004); r.rotation.y = Math.PI / 2; }
      SX.calPage = 'JUNE13'; return g;
    };
    // 改同一张画布的内容，点词时复用的高亮材质也能显示当前日期。
    const bdPrintDate = (mon, day) => {
      SX.dateTexture.image.getContext('2d').drawImage(bdCalTex(mon, day).image, 0, 0);
      SX.dateTexture.needsUpdate = true;
      SX.calPage = mon + day;
    };
    const bdCalTo = (mon, day) => { const key = mon + day; if (SX.calPage === key) return; bdPrintDate(mon, day); SX.calFlip = 0.0001; SX.calFlipJ.visible = true; };
    // ── 第 1 段的布景
    const bdHouse = (w, d, h) => { const g = new THREE.Group(), wall = envM(0xdedad0, 0.9), roof = envM(0x5c6168, 0.8), door = envM(0x6e5640, 0.8);
      mesh(new THREE.BoxGeometry(w, h, d), wall, g, 0, h / 2, 0); const gable = new THREE.Shape();
      gable.moveTo(-d * 0.59, 0); gable.lineTo(0, d * 0.42); gable.lineTo(d * 0.59, 0); gable.closePath();
      const roofGeo = new THREE.ExtrudeGeometry(gable, { depth: w * 1.08, bevelEnabled: false });
      roofGeo.translate(0, 0, -w * 0.54); roofGeo.rotateY(Math.PI / 2); mesh(roofGeo, roof, g, 0, h, 0);
      mesh(new THREE.BoxGeometry(w * 0.18, h * 0.62, 0.004), door, g, 0, h * 0.31, d / 2 + 0.002); for (const sx of [-0.3, 0.3]) mesh(new THREE.BoxGeometry(w * 0.16, h * 0.22, 0.004), envM(0x8d949c, 0.6), g, sx * w, h * 0.58, d / 2 + 0.002);
      return g; };
    const bdBigTree = () => { const g = new THREE.Group(), bark = M(0x5e4a3a, 0.9), leaf = M(0x6f8a58, 0.85), leaf2 = M(0x5d7a4c, 0.85); SX.treeMats = [bark, leaf, leaf2];
      mesh(new THREE.CylinderGeometry(0.016, 0.026, 0.24, 10), bark, g, 0, 0.12, 0);
      for (const [rz, ry, L] of [[0.7, 0.3, 0.11], [-0.65, -0.4, 0.12], [0.45, 2.4, 0.1]]) { const b = joint(g, 0, 0.2, 0); b.rotation.set(0, ry, rz); mesh(new THREE.CylinderGeometry(0.006, 0.011, L, 6), bark, b, 0, L / 2, 0); }
      const blobs = [[0, 0.33, 0, 0.1], [-0.09, 0.3, 0.02, 0.075], [0.09, 0.31, -0.01, 0.08], [0.02, 0.4, -0.02, 0.075], [-0.05, 0.37, -0.05, 0.07], [0.06, 0.27, 0.05, 0.065], [-0.11, 0.25, -0.03, 0.055], [0.12, 0.24, -0.04, 0.055]];
      blobs.forEach(([x, y, z, r], i) => { const m = mesh(new THREE.IcosahedronGeometry(r, 1), i % 2 ? leaf2 : leaf, g, x, y, z); m.scale.set(1.15, 0.85, 1); });
      return g; };
    const bdTable = (w, d, h, col) => { const g = new THREE.Group(), m = bdInk(M(col, 0.7)); mesh(new THREE.BoxGeometry(w, 0.01, d), m, g, 0, h - 0.005, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.008, h - 0.01, 0.008), m, g, sx * (w / 2 - 0.008), (h - 0.01) / 2, sz * (d / 2 - 0.008)); return g; };
    const bdNoodles = () => { const g = new THREE.Group(), bowl = bdInk(M(0xf2efe6, 0.4)), blue = bdInk(M(0x3d5f8f, 0.5)), nood = bdInk(M(0xead9a8, 0.7)), white = bdInk(M(0xfbfaf6, 0.5)), yolk = bdInk(M(0xf0b43a, 0.5)); SX.noodleMats = [bowl, nood]; SX.eggMats = [white, yolk];
      mesh(lathe([[0.012, 0], [0.026, 0.006], [0.034, 0.024], [0.033, 0.026], [0.024, 0.008], [0.001, 0.004]], 28), bowl, g, 0, 0, 0); const band = mesh(new THREE.TorusGeometry(0.0335, 0.0012, 6, 32), blue, g, 0, 0.021, 0); band.rotation.x = Math.PI / 2;
      const ng = (SX.noodleG = joint(g, 0, 0.019, 0)); for (let k = 0; k < 7; k++) { const pts = []; for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 3.2 + k * 0.9, r = 0.006 + (i / 24) * 0.02; pts.push(new V3(Math.cos(a) * r, 0.002 + Math.sin(i * 0.7 + k) * 0.0015, Math.sin(a) * r)); } mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0016, 5), nood, ng); }
      const eg = (SX.eggG = joint(g, 0.018, 0.024, -0.002)); for (const [ex, ez] of [[0, -0.010], [-0.002, 0.011]]) { const e = mesh(new THREE.SphereGeometry(0.0085, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), white, eg, ex, 0, ez); e.rotation.x = Math.PI; e.scale.set(1, 0.7, 1.1); const cut = mesh(new THREE.CircleGeometry(0.0085, 20), white, eg, ex, 0, ez); cut.rotation.x = -Math.PI / 2; cut.scale.y = 1.1; const y = mesh(new THREE.CircleGeometry(0.0045, 16), yolk, eg, ex, 0.0002, ez); y.rotation.x = -Math.PI / 2; y.scale.set(1, 1.2, 1); }          // 两个对半切开的鸡蛋
      return g; };
    const bdTripod = () => { const g = new THREE.Group(), leg = bdInk(M(0x2a2c30, 0.5)), body2 = bdInk(M(0x1f2024, 0.4)), lens = bdInk(M(0x3a3e46, 0.25)); SX.camMats = [body2, lens];
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2, j = joint(g, 0, 0.13, 0); j.rotation.set(0.32 * Math.cos(a), 0, 0.32 * Math.sin(a)); mesh(new THREE.CylinderGeometry(0.002, 0.0025, 0.14, 5), leg, j, 0, -0.07, 0); }
      const cb = (SX.camBody = joint(g, 0, 0.145, 0)); mesh(new THREE.BoxGeometry(0.05, 0.032, 0.026), body2, cb); const l = mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.022, 16), lens, cb, 0, 0, 0.022); l.rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(0.016, 0.008, 0.012), body2, cb, -0.012, 0.019, 0);
      SX.flashM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const f = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), SX.flashM); f.position.set(0, 0.01, 0.04); f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; cb.add(f);
      return g; };
    // 想象浮在两人视线之间。光团和树分组，反点只拾取团里的树。
    const bdTreeWish = () => {
      const root = joint(TH, B1.wish.x, B1.wish.y, B1.wish.z);
      const pearl = new THREE.ShaderMaterial({
        uniforms: { strength: { value: 0 } }, transparent: true, depthWrite: false,
        vertexShader: `varying vec3 n; varying vec3 eye;
          void main() { vec4 p = modelViewMatrix * vec4(position, 1.0);
            n = normalMatrix * normal; eye = -p.xyz; gl_Position = projectionMatrix * p; }`,
        fragmentShader: `varying vec3 n; varying vec3 eye; uniform float strength;
          void main() { float rim = pow(1.0 - clamp(dot(normalize(n), normalize(eye)), 0.0, 1.0), 1.7);
            gl_FragColor = vec4(mix(vec3(.48,.76,.87), vec3(.85,.98,1.), rim), strength * (.14 + .74 * rim));
            #include <colorspace_fragment>
          }`,
      });
      for (const [x, y, r] of [[0, 0, .092], [-.064, -.105, .018], [-.096, -.145, .012], [-.117, -.173, .007]]) {
        const mist = mesh(new THREE.SphereGeometry(r, 24, 16), pearl, root, x, y, 0);
        mist.scale.set(1.08, 1, .78);
      }
      const halo = glowHalo(.14, 0x9ce5ff, 0);
      root.add(halo);
      const tree = joint(root, 0, -.059, 0);
      const mistMat = (color, emissive) => bdInk(M(color, .88, {
        transparent: true, depthWrite: false, emissive, emissiveIntensity: .24, flatShading: true,
      }));
      const bark = mistMat(0x566a70, 0x8bb4ce);
      const leaves = [mistMat(0x397e74, 0x6aa99f), mistMat(0x609b86, 0x89b8ad)];
      mesh(new THREE.CylinderGeometry(.0024, .005, .084, 7), bark, tree, 0, .042, 0);
      for (const [x, y, angle, tint] of [[-.021, .066, .82, 0], [.023, .083, -.72, 1], [.002, .102, -.12, 0]]) {
        const twig = joint(tree, 0, y - .031, 0);
        twig.rotation.z = angle;
        mesh(new THREE.CylinderGeometry(.0016, .0026, .035, 6), bark, twig, 0, .0175, 0);
        const leaf = mesh(new THREE.IcosahedronGeometry(.022, 1), leaves[tint], tree, x, y, .002);
        leaf.scale.set(1.12, .78, .84); leaf.rotation.z = -angle * .55;
      }
      root.traverse(o => { o.castShadow = o.receiveShadow = false; o.userData.noOutline = true; });
      root.visible = false;
      return { root, tree, pearl, halo };
    };
    const bdUpdateWish = (dt) => {
      const { root, tree, pearl, halo } = SX.wish;
      SX.wishAlpha = damp(SX.wishAlpha, SX.wishTo, 3.7, dt);
      root.visible = SX.wishAlpha > .004;
      if (!root.visible) return;
      SX.planted = damp(SX.planted, SX.plantTo, 4.6, dt);
      SX.grown = damp(SX.grown, SX.growTo, 3.9, dt);
      const a = SX.wishAlpha;
      pearl.uniforms.strength.value = a;
      halo.material.opacity = .20 * a;
      root.position.y = B1.wish.y - .016 * (1 - a);
      tree.visible = SX.planted > .004;
      tree.position.y = -.033 - .025 * SX.planted;
      tree.scale.setScalar(.62 + .55 * SX.grown);
      // 点词会替换当前材质，透明度也要跟到替换后的树干和枝叶。
      tree.traverse(o => { if (o.isMesh) o.material.opacity = .85 * a * SX.planted; });
    };
    // ── 第 2 段的布景
    const bdRoom = () => { const g = new THREE.Group(), wall = envM(0xd9dde2, 0.9), base = envM(0xb8b2a6, 0.8), frame = M(0xe9e6df, 0.7), door = M(0xa88a68, 0.7), knob = M(0x8a7a50, 0.3, { metalness: 0.5 });
      const X0 = 0.0, X1 = 0.49, Hh = 0.36, zw = -0.34; mesh(new THREE.BoxGeometry(X1 - X0, Hh, 0.012), wall, g, (X0 + X1) / 2, Hh / 2, zw); mesh(new THREE.BoxGeometry(X1 - X0, 0.018, 0.016), base, g, (X0 + X1) / 2, 0.009, zw + 0.004);
      const dg = (SX.doorG = joint(g, 0.3, 0, zw + 0.008)); SX.doorMats = [door, frame]; mesh(new THREE.BoxGeometry(0.13, 0.3, 0.006), door, dg, 0, 0.15, 0); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.01, 0.31, 0.01), frame, dg, sx * 0.07, 0.155, 0.002); mesh(new THREE.BoxGeometry(0.15, 0.012, 0.01), frame, dg, 0, 0.31, 0.002);
      for (const [y, hh] of [[0.06, 0.08], [0.19, 0.16]]) mesh(new THREE.BoxGeometry(0.1, hh, 0.002), M(0x9a7c5c, 0.75), dg, 0, y + hh / 2 - 0.02, 0.0035);
      const kb = mesh(new THREE.SphereGeometry(0.006, 10, 8), knob, dg, 0.048, 0.14, 0.008); void kb;
      // 门框左边一排身高线：以前每年一道（铅笔灰），最上面那道今年才画（红）
      SX.marks = [];
      [0.15, 0.172, 0.19, 0.206, 0.22].forEach((y, i) => { const mm = bdInk(M(0x3a3a3a, 0.6)); const m = mesh(new THREE.BoxGeometry(0.03, 0.0035, 0.002), mm, dg, -0.045, y, 0.0065); SX.marks.push({ m, y, i }); });
      const nm = bdInk(M(0xc3272b, 0.5)); SX.newMark = mesh(new THREE.BoxGeometry(0.034, 0.004, 0.002), nm, dg, -0.045, 0.246, 0.0065); SX.newMark.scale.x = 0.001; SX.newMark.visible = false;
      return g; };
    const bdRoundTable = () => { const g = new THREE.Group(), top = bdInk(M(0xf1ede4, 0.8)), leg = bdInk(M(0x8a6a48, 0.7)); SX.tableMats = [top]; mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.008, 36), top, g, 0, 0.108, 0); const cl = mesh(new THREE.CylinderGeometry(0.113, 0.113, 0.02, 36, 1, true), top, g, 0, 0.1, 0); cl.material.side = THREE.DoubleSide; mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.1, 10), leg, g, 0, 0.05, 0); mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.006, 20), leg, g, 0, 0.003, 0); return g; };
    const bdSlice = (radius, height, start, angle) => {
      const profile = new THREE.Shape();
      profile.moveTo(0, 0);
      profile.lineTo(Math.sin(start) * radius, Math.cos(start) * radius);
      profile.absarc(0, 0, radius, Math.PI / 2 - start, Math.PI / 2 - start - angle, true);
      profile.closePath();
      const geo = new THREE.ExtrudeGeometry(profile, { depth: height, bevelEnabled: false, curveSegments: 16 });
      geo.rotateX(Math.PI / 2);
      geo.translate(0, height / 2, 0);
      return geo;
    };
    const bdCake = () => { const g = new THREE.Group(), cho = bdInk(M(0x4a2c1e, 0.7)), cream = bdInk(M(0xf3ead8, 0.6)), plate = bdInk(M(0xf6f4ee, 0.35)), wax = bdInk(M(0xf2efe8, 0.6)); SX.cakeMats = [cho, cream];
      mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.004, 32), plate, g, 0, 0.002, 0); SX.wedges = []; const N = 8;
      for (let i = 0; i < N; i++) { const j = joint(g, 0, 0.004, 0), a0 = (i / N) * Math.PI * 2; mesh(bdSlice(0.04, 0.03, a0, (Math.PI * 2) / N), cho, j, 0, 0.015, 0); mesh(bdSlice(0.041, 0.004, a0, (Math.PI * 2) / N), cream, j, 0, 0.031, 0); SX.wedges.push(j); }
      SX.candles = []; const fl = new THREE.MeshBasicMaterial({ color: 0xffc35a, toneMapped: false }); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3, c = joint(g, Math.cos(a) * 0.026, 0.035, Math.sin(a) * 0.026); mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.022, 6), wax, c, 0, 0.011, 0); const f = new THREE.Mesh(new THREE.ConeGeometry(0.0035, 0.011, 8), fl); f.position.y = 0.028; f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; c.add(f); f.visible = false; SX.candles.push({ j: c, f, i }); }
      SX.candleMats = [wax]; return g; };
    const bdPlate = () => { const g = new THREE.Group(), p = bdInk(M(0xf6f4ee, 0.35)), cho = bdInk(M(0x4a2c1e, 0.7)), cr = bdInk(M(0xf3ead8, 0.6)); mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.003, 18), p, g, 0, 0.0015, 0); mesh(bdSlice(0.014, 0.012, 0, Math.PI / 3), cho, g, 0, 0.009, 0); mesh(bdSlice(0.0142, 0.002, 0, Math.PI / 3), cr, g, 0, 0.016, 0); g.visible = false; g.scale.setScalar(0.001); return g; };
    const bdGift = (col, rib, w, h) => { const g = new THREE.Group(), b = bdInk(M(col, 0.7)), r = bdInk(M(rib, 0.6));
      const shell = new THREE.BoxGeometry(w, h, w);
      // 留下四面盒壁和底板，拿开盖子后才能看到盒内。
      const ix = shell.index.array;
      shell.setIndex([...ix.slice(0, 12), ...ix.slice(18)]);
      b.side = THREE.DoubleSide;
      mesh(shell, b, g, 0, h / 2, 0);
      for (const side of [-1, 1]) {
        mesh(new THREE.PlaneGeometry(0.006, h), r, g, 0, h / 2, side * (w / 2 + 0.0004)).rotation.y = side === 1 ? 0 : Math.PI;
        mesh(new THREE.PlaneGeometry(0.006, h), r, g, side * (w / 2 + 0.0004), h / 2, 0).rotation.y = side * Math.PI / 2;
      }
      const lid = joint(g, 0, h, 0); mesh(new THREE.BoxGeometry(w * 1.08, w * 0.22, w * 1.08), b, lid, 0, w * 0.11, 0); mesh(new THREE.BoxGeometry(w * 1.09, w * 0.22, 0.006), r, lid, 0, w * 0.11, 0); mesh(new THREE.BoxGeometry(0.006, w * 0.22, w * 1.09), r, lid, 0, w * 0.11, 0);
      for (const s of [-1, 1]) { const bw = mesh(new THREE.TorusGeometry(w * 0.13, w * 0.04, 6, 12), r, lid, s * w * 0.12, w * 0.3, 0); bw.scale.set(1, 0.8, 0.5); }
      g.userData.lid = lid; g.userData.h = h; g.userData.mats = [b, r]; return g; };
    const bdBalloons = () => { const g = new THREE.Group(), str = M(0xd8d4cc, 0.9); SX.balloons = [];
      [[0xd9a8a0, -0.03, 0.3], [0xa8bccf, 0.025, 0.33], [0xe6d6a0, 0.0, 0.36]].forEach(([c, x, y], i) => { const j = joint(g, x, y, 0); const m = bdInk(M(c, 0.4)); const b = mesh(new THREE.SphereGeometry(0.03, 18, 14), m, j); b.scale.set(1, 1.18, 1); mesh(new THREE.ConeGeometry(0.004, 0.006, 6), m, j, 0, -0.036, 0).rotation.x = Math.PI; const s = mesh(new THREE.CylinderGeometry(0.0006, 0.0006, y, 4), str, g, x / 2, y / 2, 0); s.rotation.z = Math.atan2(x, y) * 0.5; SX.balloons.push({ j, y, i }); });
      mesh(new THREE.BoxGeometry(0.02, 0.012, 0.02), M(0x8a8478, 0.8), g, 0, 0.006, 0); return g; };
    // ── 照片：相机一闪，把那一刻真的拍下来
    const bdPhoto = () => { const g = new THREE.Group(), fr = bdInk(M(0xf6f3ec, 0.8)); SX.photoMats = [fr]; mesh(new THREE.BoxGeometry(0.11, 0.088, 0.003), fr, g, 0, 0, 0);
      SX.rt = new THREE.WebGLRenderTarget(400, 300); const im = new THREE.Mesh(new THREE.PlaneGeometry(0.098, 0.0735), new THREE.MeshBasicMaterial({ map: SX.rt.texture, toneMapped: false })); im.position.set(0, 0.003, 0.0018); im.raycast = () => {}; im.userData.noFrame = true; im.userData.noOutline = true; g.add(im); SX.photoIm = im;
      SX.snapCam = new THREE.PerspectiveCamera(46, 4 / 3, 0.01, 100); return g; };
    const bdSnap = () => {          // 用一台看不见的相机从三脚架那里拍一张，贴到照片上
      try { const r = globalThis.__lb?.stage?.renderer; if (!r) return; let sc = TH; while (sc.parent) sc = sc.parent;
        const a = TH.localToWorld(bdV(0.055, 0.17, 0.17)), b = TH.localToWorld(bdV(0.13, 0.2, -0.08)), cam = SX.snapCam; cam.position.copy(a); cam.up.set(0, 1, 0); cam.lookAt(b); const d = a.distanceTo(b); cam.near = d * 0.05; cam.far = d * 20; cam.updateProjectionMatrix();
        const hide = [SX.pc.photo.g, SX.pc.tripod.g, ...GW.map((q) => q.s).filter(Boolean)], vis = hide.map((o) => o.visible); hide.forEach((o) => { o.visible = false; });
        const prev = r.getRenderTarget(), cc = new THREE.Color(), ca = r.getClearAlpha(); r.getClearColor(cc); r.setClearColor(0xdfe3e6, 1); r.setRenderTarget(SX.rt); r.clear(); r.render(sc, cam); r.setRenderTarget(prev); r.setClearColor(cc, ca);
        hide.forEach((o, i) => { o.visible = vis[i]; }); } catch (e) { console.warn('[u7birthday] snap', e); }
    };
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 只在第一次开始读时取一次景；两段同一个取景，镜头不自己动
    const B1 = { table: bdV(-0.169, 0, 0.12), seat: bdV(-0.12, 0, 0.045), photo: [bdV(0.05, 0, -0.07), bdV(0.13, 0, -0.04), bdV(0.21, 0, -0.07)], tripod: bdV(0.03, 0, 0.25), wish: bdV(0.351, 0.450, 0.15), thinking: bdV(0.214, 0, 0.148), cal: bdV(-0.4, 0, -0.08), tree: bdV(0.13, 0, -0.2) };
    const B2 = { table: bdV(-0.02, 0, 0.05), judy: bdV(-0.02, 0, -0.08), f1: bdV(-0.17, 0, 0.0), f2: bdV(0.15, 0, 0.083), mom: bdV(0.13, 0, -0.13), momIn: bdV(0.44, 0, -0.12), door: bdV(0.3, 0, -0.34), atDoor: bdV(0.246, 0, -0.305), dad: bdV(0.358, 0, -0.288), gifts: bdV(0.31, 0, 0.08), atGifts: bdV(0.251, 0, 0.059), look: bdV(0.12, 0, -0.22), momOut: bdV(-0.24, 0, -0.19) };
    const buildMore = () => {
      frameBox('stage', -0.02, 0.23, 0.0, 0.8, 0.41, 0.85, TH); frameBox('stageC', -0.02, 0.21, 0.09, 0.8, 0.45, 1.03, TH);          // 两段共用的取景
      const CH = ACT.chopin.mats, BA = ACT.bal.mats, FO = ACT.folk.mats;
      const pc = (SX.pc = {});
      pc.cal = piece(bdCalendar(), B1.cal.x, B1.cal.z, false); pc.cal.g.rotation.y = 0.42; FO.push(...SX.calMats); pickBox('folk', pc.cal.g, 0.16, 0.19, 0.08, 0, 0.09, 0);
      // 第 1 段
      pc.f1 = piece(bdFloor(bdTexVillage(), 0xb8ad96), 0, 0, false);
      pc.houseL = piece(bdHouse(0.17, 0.07, 0.1), -0.2, -0.31, false); pc.houseR = piece(bdHouse(0.14, 0.07, 0.09), 0.4, -0.3, false); pc.houseR.g.rotation.y = -0.2;
      pc.tree = piece(bdBigTree(), B1.tree.x, B1.tree.z, false);
      pc.table = piece(bdTable(0.13, 0.1, 0.11, 0x8a6a48), B1.table.x, B1.table.z, false);
      pc.stool = piece(bdTable(0.05, 0.04, 0.074, 0x7a5a3c), B1.seat.x, B1.seat.z - 0.01, false);
      pc.bowl = piece(bdNoodles(), B1.table.x, B1.table.z + 0.01, false); pc.bowl.g.position.y = 0.11; CH.push(...SX.noodleMats, ...SX.eggMats); pickBox('chopin', pc.bowl.g, 0.08, 0.04, 0.08, 0, 0.02, 0);
      pc.tripod = piece(bdTripod(), B1.tripod.x, B1.tripod.z, false); pc.tripod.g.rotation.y = Math.atan2(B1.photo[1].x - B1.tripod.x, B1.photo[1].z - B1.tripod.z); 
      pc.photo = piece(bdPhoto(), 0, 0, false);
      SX.wish = bdTreeWish();
      SX.shade = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0x3a4a3a, transparent: true, opacity: 0, depthWrite: false })); SX.shade.rotation.x = -Math.PI / 2; SX.shade.scale.set(0.16, 0.11, 1); SX.shade.position.set(B1.tree.x, 0.0012, B1.tree.z + 0.1); SX.shade.raycast = () => {}; SX.shade.userData.noFrame = true; SX.shade.userData.noOutline = true; SX.shade.visible = false; TH.add(SX.shade);          // under：大树的树荫正好罩住一家人
      SX.strand = new THREE.Mesh(new THREE.CylinderGeometry(0.0024, 0.0024, 1, 6), SX.noodleMats[1]); SX.strand.visible = false; SX.strand.raycast = () => {}; SX.strand.userData.noFrame = true; TH.add(SX.strand);          // 筷子挑起来的那一根长面
      const boy = (SX.boy = bdPerson(0.255, { top: 0x2c3e6b, legs: 0x2a2f3a, shirt: 0xf2f0ea, hair: 0x15110e, fringe: true, skin: 0xeccaa6 })); BA.push(...boy.mats); pickBox('bal', boy.root, 0.1, 0.27, 0.1, 0, 0.13, 0);          // 于小明：藏蓝外套、白 T 恤、黑头发（课本头像）
      SX.chop = new THREE.Group(); { const cm = bdInk(M(0x9a6a3a, 0.6)); for (const s of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.0009, 0.0012, 0.06, 5), cm, SX.chop, s * 0.002, -0.024, 0.01); c.rotation.x = 1.25; } } boy.hand[0].add(SX.chop); SX.chop.visible = false;          // 筷子
      SX.dad = bdPerson(0.31, { top: 0x55606a, legs: 0x2a2c34, hair: 0x15110e, skin: 0xe2bc98 }); SX.mom = bdPerson(0.295, { woman: true, top: 0x7a8a7a, legs: 0x3a3e46, hair: 0x1a1410, bob: true, skin: 0xeccaa6 }); 
      // 第 2 段
      pc.f2 = piece(bdFloor(bdTexWood(), 0x9a8064), 0, 0, false);
      pc.room = piece(bdRoom(), 0, 0, false); pickBox('chopin', SX.doorG, 0.15, 0.32, 0.02, 0, 0.16, 0);
      pc.rtable = piece(bdRoundTable(), B2.table.x, B2.table.z, false);
      pc.cake = piece(bdCake(), B2.table.x, B2.table.z, false); CH.push(...SX.cakeMats); pickBox('chopin', pc.cake.g, 0.1, 0.07, 0.1, 0, 0.03, 0);
      pc.balloons = piece(bdBalloons(), -0.34, -0.22, false);
      SX.plates = [bdPlate(), bdPlate(), bdPlate()]; SX.platePos = [bdV(-0.02, 0.112, -0.03), bdV(-0.1, 0.112, 0.04), bdV(0.07, 0.112, 0.04)]; SX.plates.forEach((p, i) => { p.position.copy(SX.platePos[i]); TH.add(p); });
      { const gg = new THREE.Group(); SX.gifts = [bdGift(0xc3272b, 0xf2efe8, 0.05, 0.04), bdGift(0x6f86a0, 0xe6d6a0, 0.042, 0.05), bdGift(0xe8e2d4, 0x3d5f8f, 0.038, 0.032)]; [[0, 0], [0.058, -0.03], [0.03, 0.045]].forEach(([x, z], i) => { SX.gifts[i].position.set(x, 0, z); SX.gifts[i].rotation.y = i * 0.5; gg.add(SX.gifts[i]); }); pc.gifts = piece(gg, B2.gifts.x, B2.gifts.z, false); }
      SX.judy = bdPerson(0.25, { woman: true, top: 0x2a2c34, legs: 0x3d4a66, skirt: 0x3d4a66, hair: 0xa4472e, longHair: true, fringe: true, skin: 0xf0d2bc });          // 朱迪：红棕色长发（课本头像）、深色上衣
      SX.fr1 = bdPerson(0.245, { top: 0xe6dccb, legs: 0x4a5464, hair: 0x8a6a3a, skin: 0xeccaa6 }); SX.fr2 = bdPerson(0.24, { woman: true, top: 0x7a95b0, legs: 0x2e3440, hair: 0x15110e, pony: true, skin: 0xe8c4a0 });
      SX.jmom = bdPerson(0.29, { woman: true, top: 0xb7a48a, legs: 0x4a4440, hair: 0x6a4a2e, bob: true, apron: 0xf2efe8, skin: 0xf0d2bc }); SX.jdad = bdPerson(0.31, { top: 0x5a6a7a, legs: 0x2e3440, hair: 0x7a4a2e, glasses: true, skin: 0xf0d2bc });
      SX.pencil = mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.028, 6), bdInk(M(0xd9a83a, 0.6)), SX.jdad.hand[0], 0, -0.016, 0.006); SX.pencil.rotation.x = 1.2; SX.pencil.visible = false;
      BA.push(...SX.judy.mats);          // 颜色槽只挂这一段的主角：人（小明 / 朱迪）、主角道具（面 / 蛋糕）、日子（台历）
      pickBox('bal', SX.judy.root, 0.1, 0.26, 0.1, 0, 0.13, 0);
      SX.all = [SX.boy, SX.dad, SX.mom, SX.judy, SX.fr1, SX.fr2, SX.jmom, SX.jdad];
      for (const F of SX.all) setFace(F, 'smile');
    };
    const ensurePaper = () => {};
    const bdReset1 = () => {          // 第 1 段自己的状态回到起点
      Object.assign(SX, { liftK: 0, liftTo: 0, flash: -1, snapped: false, photoK: 0, photoTo: 0, wishAlpha: 0, wishTo: 0, planted: 0, plantTo: 0, grown: 0, growTo: 0, shadeK: 0, calFlip: 0 });
      SX.chop.visible = false; SX.strand.visible = false; SX.shade.visible = false; SX.flashM.opacity = 0;
      SX.wish.root.visible = false; if (SX.calPage !== 'JUNE13') bdPrintDate('JUNE', '13'); SX.calFlipJ.visible = false; SX.calFlipJ.rotation.x = 0; SX.calFlipM.opacity = 1;
      SX.pc.bowl.g.position.set(B1.table.x, 0.11, B1.table.z + 0.01);
    };
    const bdReset2 = () => {          // 第 2 段自己的状态回到起点
      Object.assign(SX, { cakeMode: 'off', cakeT: 0, candlesOn: false, blowT: -1, eatT: -1, giftT: -1, markK: 0, markTo: 0, balK: 0, balTo: 0, vzAuto: null }); SX.pencil.visible = false;
      for (const w of SX.wedges) { w.visible = true; w.scale.setScalar(1); } for (const c of SX.candles) { c.f.visible = false; c.f.scale.setScalar(1); }
      for (const p of SX.plates) { p.visible = false; p.scale.setScalar(0.001); }
      for (const g of SX.gifts) { const l = g.userData.lid; l.position.set(0, g.userData.h, 0); l.rotation.set(0, 0, 0); }
      SX.newMark.visible = false; SX.newMark.scale.x = 0.001; for (const m of SX.marks) m.m.material.emissive?.setRGB(0, 0, 0);
      for (const c of SX.candles) c.smoked = false; SX.pc.cake.g.position.set(B2.table.x, 0, B2.table.z);
    };
    const bdReset = () => { bdReset1(); bdReset2(); SX.vz = null; SX.vzT = 0; };          // 这一课自己的动画状态全部回到起点
    const sxReset = () => {          // 从头读（第一次打开、重读这一段）：这一课的东西都收起来
      for (const P of SX.all) { P.root.visible = false; P.root.scale.setScalar(1); P.sxPop = null; P.sxWalk = null; P.sxYaw = null; P.walking = false; P.pz = {}; P.pk = {}; P.lookY = P.lookTo = 0; P.grow = P.growTo = 1; P.baseY = 0; P.pointT = P.markT = P.measT = null; setFace(P, 'smile'); }
      SX.pops.clear(); SX.walks.length = 0; SX.hideAfter = null; bdReset();
      MEL.sTo = 0; MEL.aTo = 0; OBJ.plTo = 0;
    };
    const KEEP = { p1: [], p2: ['cal', 'f1'] };          // 换到第 2 段：台历和村里的地先留着（第 2 句开头木地板铺开，铺满了村里的地再收）
    const sceneTo = (key) => {          // 换段：世界不清空——用不着的依次沉回书里、人一个个退场；第 2 段开头小明留在村里
      const pc = SX.pc, keep = new Set((KEEP[key] || []).map((k) => pc[k]));
      PIECES.forEach((P, i) => { if (!keep.has(P) && P.to > 0) sink(P, (i % 5) * 0.06); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      { let n = 0; for (const F of [...OBJ.all, OBJ.altA, OBJ.altB, ...SX.all]) if (!(key === 'p2' && F === SX.boy)) { if (F.root.visible) popOut(F, Math.min(0.3, 0.05 * n++)); else popOut(F); } }
      Object.assign(SX, { liftTo: 0, photoTo: 0, wishTo: 0, vz: null, markTo: 0, balTo: 0 }); SX.chop.visible = false; SX.pencil.visible = false;
      for (const p of SX.plates) p.visible = false;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const bdFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = bdFol(fn); SP.angTo = o.ang ?? 0.3; SP.Ito = 1.1 * (o.I ?? 0.8); };          // 一束暖光照着这一刻的主角（不把别人压暗）
    const bdTop = (F, dy = 0.05) => toTH(F.root, 0, F.H + dy, 0);
    const bdPut = (F, p, face, d = 0) => { F.root.position.set(p.x, 0, p.z); if (face) faceTo(F, face[0], face[1]); if (!F.root.visible || F.sxPop?.out) popIn(F, d); };
    const bdStart = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; };
    const bdCam = (x, z) => [x, z + 1];          // 朝着镜头
    const bdLongLife = () => {          // 字顺着面升起：Long noodles 从碗里沿着挑起的面升上来；读到 long life，Long 不动，noodles 淡成 life（同一个 long，从面说到一生）
      const b = SX.pc.bowl.g.position.clone().add(bdV(0, 0.03, 0)), P = b.clone().add(bdV(0.0, 0.215, 0.02)), up = (x) => new THREE.CatmullRomCurve3([b.clone().add(bdV(x * 0.3, 0, 0)), b.clone().add(bdV(x * 0.5, 0.11, 0.015)), P.clone().add(bdV(x, 0, 0))]);
      glowWord('Long', 0xe6a92a, { path: up(-0.05), dur: 1.0, hold: 3.0, h: 0.036 });
      glowWord('noodles', 0xe9d8a6, { path: up(0.058), delay: 0.3, dur: 1.0, hold: 0.5, h: 0.036 });
      glowWord('life', 0xe6a92a, { at: P.clone().add(bdV(0.03, 0, 0)), delay: 1.8, dur: 0.01, hold: 2.2, h: 0.036 });
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const PX = {
      p1: {
        anchors: { folk: () => bdV(B1.cal.x + 0.02, 0.30, B1.cal.z), bal: () => bdTop(SX.boy), chopin: (t) => (/noodle/.test(t || '') ? bdV(B1.table.x - 0.08, 0.45, B1.table.z) : /photo/.test(t || '') ? bdV(B1.tripod.x - 0.08, 0.35, B1.tripod.z) : /big tree/.test(t || '') ? toTH(SX.pc.tree.g, 0, 0.47, 0.05) : bdV(B1.wish.x, B1.wish.y + 0.13, B1.wish.z)) },
        beats: [
          { at: 0, run: () => { bdStart(); bdReset1(); SX.boy.grow = SX.boy.growTo = 1; rise(SX.pc.f1, 0); rise(SX.pc.houseL, 0.4); rise(SX.pc.houseR, 0.55); rise(SX.pc.tree, 0.7); mood('day'); bdPut(SX.boy, B1.seat, bdCam(B1.seat.x, B1.seat.z), 0.5); bdPoseSet(SX.boy, { sit: 1 }); rise(SX.pc.stool, 0.3); rise(SX.pc.table, 0.4); look('bal', () => bdTop(SX.boy, -0.1), { ang: 0.2, I: 0.7 }); } },          // My birthday：村里的空地铺开，小明坐在小方桌后面
          { at: 3, run: () => { rise(SX.pc.cal, 0); look('folk', () => toTH(SX.pc.cal.g, 0, 0.1, 0), { ang: 0.18, I: 0.8 }); } },          // on 13th June：台历立起来，翻在 6 月 13 日
          { at: 4, run: () => { auto2('folk', '13th June'); } },
          { at: 11, run: () => { rise(SX.pc.bowl, 0); SX.chop.visible = true; bdPoseSet(SX.boy, { sit: 1, eat: 1 }); look('chopin', () => toTH(SX.pc.bowl.g, 0, 0.02, 0), { ang: 0.2, I: 0.8 }); } },          // eat birthday noodles with eggs：一碗面、两个鸡蛋，他拿起筷子吃
          { at: 12, run: () => { auto2('chopin', 'birthday noodles'); } },
          { at: 16, run: () => { bdPoseSet(SX.boy, { sit: 1, up: 0.5, lift: 1 }); SX.liftTo = 1; setFace(SX.boy, 'joy'); } },
          { at: 16, run: () => { bdLongLife(); } },          // Long noodles … long life：两个 long 是同一个词——Long 留着，noodles 化成 life          // Long noodles：他用筷子把一根面高高挑起来，长得看不到头
          { at: 24, run: () => { SX.liftTo = 0; SX.chop.visible = false; setFace(SX.boy, 'smile'); bdPoseSet(SX.boy, {}); walkTo(SX.boy, B1.photo[1], 1.1, 0.1, bdCam(B1.photo[1].x, B1.photo[1].z)); } },          // Every year：他起身走到大树下
          { at: 26, run: () => { bdPut(SX.dad, B1.photo[0], bdCam(B1.photo[0].x, B1.photo[0].z), 0); bdPut(SX.mom, B1.photo[2], bdCam(B1.photo[2].x, B1.photo[2].z), 0.15); look('bal', () => toTH(SX.pc.tree.g, 0, 0.12, 0.14), { ang: 0.3, I: 0.8 }); } },          // my family and I：爸爸、妈妈站到他两边
          { at: 30, run: () => { rise(SX.pc.tripod, 0); for (const F of [SX.boy, SX.dad, SX.mom]) setFace(F, 'joy'); } },          // take a photo：三脚架上的相机对着他们
          { at: 31, run: () => { auto2('chopin', 'take a photo'); } },
          { at: 33, run: () => { SX.flash = 0; } },          // together：相机一闪，拍下这一刻
          { at: 34, run: () => { auto2('chopin', 'under the big tree'); look('chopin', () => toTH(SX.pc.tree.g, 0, 0.3, 0), { ang: 0.4, I: 0.8 }); } },
          { at: 41, run: () => { for (const F of [SX.boy, SX.dad, SX.mom]) setFace(F, 'smile'); SX.photoTo = 2; } },          // I like taking photos：照片从相机那儿浮起来、变大
          { at: 46, run: () => { turnTo(SX.boy, -0.1, 0.06); bdPoseSet(SX.boy, { up: 1 }); look('chopin', () => SX.pc.photo.g.position.clone(), { ang: 0.2, I: 0.8 }); } },          // they help me remember：他抬头看着照片
          { at: 50, run: () => { setFace(SX.boy, 'joy'); } },          // fun times：他看着照片笑起来
          { at: 55, run: () => { SX.photoTo = 3; SX.boy.lookTo = 0; bdPoseSet(SX.boy, {}); setFace(SX.boy, 'smile'); sink(SX.pc.tripod, 0); sink(SX.pc.table, 0.15); sink(SX.pc.stool, 0.25); sink(SX.pc.bowl, 0.1); popOut(SX.dad, 0.3); popOut(SX.mom, 0.4); walkTo(SX.boy, B1.thinking, 1.0, 0.2, [B1.wish.x, B1.wish.z]); } },          // This year：照片挂到树干上，桌子收走，他走到右前方
          { at: 58, run: () => { SX.wishTo = 1; bdPoseSet(SX.boy, { think: 1, up: .8 }); look('bal', () => bdTop(SX.boy), { I: .8 }); } },
          { at: 60, run: () => { SX.plantTo = 1; auto2('chopin', 'plant a small tree'); } },
          { at: 71, run: () => { bdPoseSet(SX.boy, { think: .55, up: 1 }); } },
          { at: 73, run: () => { SX.growTo = 1; } },
          { at: 76, run: () => { SX.wishTo = 0; bdPoseSet(SX.boy, {}); turnTo(SX.boy, B1.thinking.x - 0.1, B1.thinking.z + 1); } },          // 问读者时想象渐淡
          { at: 79, run: () => { bdPoseSet(SX.boy, { ask: 1 }); setFace(SX.boy, 'joy'); look('bal', () => bdTop(SX.boy, -0.1), { ang: 0.2, I: 0.8 }); } },
          { at: 82, run: () => { setFace(SX.boy, 'smile'); } },
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}],
      },
      p2: {
        anchors: { folk: () => bdV(B1.cal.x + 0.02, 0.30, B1.cal.z), bal: () => bdTop(SX.judy), chopin: (t) => (/party/.test(t || '') ? bdV(-0.32, 0.49, -0.22) : /wish|candles/.test(t || '') ? toTH(SX.pc.rtable.g, /wish/.test(t) ? -0.16 : 0.04, /wish/.test(t) ? 0.39 : 0.47, -0.02) : /height/.test(t || '') ? toTH(SX.doorG, -0.025, 0.42, 0) : toTH(SX.pc.cake.g, 0, 0.2, 0)) },
        beats: [
          { at: 0, run: () => { bdStart(); bdReset2(); if (SX.pc.f1.to === 0) rise(SX.pc.f1, 0); if (!SX.pc.cal.g.visible || SX.pc.cal.to === 0) rise(SX.pc.cal, 0.2);
              if (!SX.boy.root.visible || SX.boy.sxPop?.out) bdPut(SX.boy, B1.thinking, [B1.wish.x, B1.wish.z]);
              bdPoseSet(SX.boy, {}); turnTo(SX.boy, 0.45, 0.25); bdPut(SX.judy, bdV(0.4, 0, 0.17), [B1.wish.x, B1.wish.z], 0.25); look('bal', () => bdTop(SX.judy), { I: .8 }); } },
          { at: 2, run: () => { bdPoseSet(SX.judy, { thumb: 1, up: .65 }); setFace(SX.judy, 'joy'); } },
          { at: 3, run: () => { SX.wishTo = .75; SX.plantTo = 1; SX.growTo = .65; } },          // idea：再看见小明刚才想象的树
          { at: 9, run: () => { setFace(SX.boy, 'joy'); } },          // your birthday：说的是小明
          { at: 11, run: () => { bdPoseSet(SX.judy, {}); setFace(SX.judy, 'smile'); popOut(SX.boy, 0); SX.wishTo = 0; rise(SX.pc.f2, 0); sink(SX.pc.f1, 0.2); rise(SX.pc.room, 0.4); walkTo(SX.judy, B2.judy, 1.05, 0.65, bdCam(B2.judy.x, B2.judy.z)); look('bal', () => bdTop(SX.judy, -0.1), { ang: 0.2, I: 0.7 }); } },          // My birthday：换到她家，木地板铺满，墙和门立起来
          { at: 15, run: () => { bdCalTo('JULY', '28'); auto2('folk', '28th July'); look('folk', () => toTH(SX.pc.cal.g, 0, 0.1, 0), { ang: 0.18, I: 0.8 }); } },          // on 28th July：台历翻到 7 月 28 日
          { at: 19, run: () => { rise(SX.pc.rtable, 0); rise(SX.pc.balloons, 0.3); SX.balTo = 1; } },          // have a party：圆桌、气球
          { at: 20, run: () => { auto2('chopin', 'have a party'); } },
          { at: 22, run: () => { bdPut(SX.fr1, B2.f1, [B2.table.x, B2.table.z + 0.25], 0); bdPut(SX.fr2, B2.f2, [B2.table.x, B2.table.z + 0.25], 0.15); look('bal', () => toTH(SX.pc.rtable.g, 0, 0.15, -0.05), { ang: 0.4, I: 0.8 }); } },          // with my friends：两个朋友来了
          { at: 27, run: () => { SX.jmom.root.position.copy(B2.momIn); popIn(SX.jmom, 0); bdPoseSet(SX.jmom, { carry: 1 }); SX.cakeMode = 'carry'; SX.pc.cake.g.visible = true; SX.pc.cake.to = 1; SX.pc.cake.t = 1; walkTo(SX.jmom, B2.mom, 0.95, 0.1, [B2.table.x, B2.table.z]); look('bal', () => bdTop(SX.jmom, -0.1), { ang: 0.3, I: 0.8 }); } },          // My mother：妈妈端着蛋糕走进来
          { at: 31, run: () => { SX.cakeMode = 'place'; SX.cakeT = 0; SX.candlesOn = true; look('chopin', () => toTH(SX.pc.cake.g, 0, 0.04, 0), { ang: 0.2, I: 0.9 }); } },          // my favourite chocolate cake：蛋糕放到桌子中间，蜡烛点着
          { at: 34, run: () => { bdPoseSet(SX.jmom, {}); } },
          { at: 35, run: () => { for (const F of [SX.judy, SX.fr1, SX.fr2, SX.jmom]) { bdPoseSet(F, { sing: 1 }); setFace(F, 'sing'); } look('bal', () => toTH(SX.pc.cake.g, 0, 0.12, -0.05), { ang: 0.42, I: 0.8 }); } },          // Everyone sings：大家一起唱
          { at: 43, run: () => { for (const F of [SX.fr1, SX.fr2, SX.jmom]) { bdPoseSet(F, {}); setFace(F, 'listen'); } bdPoseSet(SX.judy, { wish: 1 }); setFace(SX.judy, 'focus'); look('bal', () => bdTop(SX.judy, -0.08), { ang: 0.18, I: 0.9 }); } },          // I make a wish：她合起手、闭上眼
          { at: 44, run: () => { auto2('chopin', 'make a wish'); } },
          { at: 48, run: () => { auto2('chopin', 'blow out the candles'); } },
          { at: 51, run: () => { bdPoseSet(SX.judy, { wish: 1, blow: 1 }); setFace(SX.judy, 'sing'); SX.blowT = 0; look('chopin', () => toTH(SX.pc.cake.g, 0, 0.04, 0), { ang: 0.2, I: 0.9 }); } },          // blow out the candles：她弯下身一吹，火苗一个个灭掉，冒出细烟
          { at: 52, run: () => { bdPoseSet(SX.judy, {}); for (const F of [SX.judy, SX.fr1, SX.fr2, SX.jmom]) setFace(F, 'joy'); SX.eatT = 0; walkTo(SX.jmom, B2.momOut, 1.2, 0.3, [B2.table.x, B2.table.z]); } },          // Next, we enjoy the cake：蛋糕切走三块，分到三个盘子里
          { at: 54, run: () => { for (const F of [SX.judy, SX.fr1, SX.fr2]) bdPoseSet(F, { eat: 1 }); } },
          { at: 59, run: () => { rise(SX.pc.gifts, 0); } },
          { at: 60, run: () => { for (const F of [SX.judy, SX.fr1, SX.fr2]) bdPoseSet(F, {}); setFace(SX.judy, 'smile'); walkTo(SX.judy, B2.atGifts, 0.45, 0, [B2.gifts.x, B2.gifts.z]); } },          // and I open all my gifts：她走到前面的礼物堆
          { at: 61, run: () => { bdPoseSet(SX.judy, { open: 1 }); SX.giftT = 0; look('chopin', () => toTH(SX.pc.gifts.g, 0, 0.04, 0), { ang: 0.22, I: 0.9 }); } },          // open：盖子一个个掀开
          { at: 63, run: () => { bdPoseSet(SX.judy, {}); setFace(SX.judy, 'joy'); bdPut(SX.jdad, B2.dad, [B2.atDoor.x, B2.atDoor.z], 0); walkTo(SX.judy, B2.atDoor, 1.1, 0.1, bdCam(B2.atDoor.x, B2.atDoor.z)); look('bal', () => toTH(SX.doorG, 0, 0.2, 0.05), { ang: 0.25, I: 0.9 }); } },          // My father：爸爸站在门边，她背靠着门站好
          { at: 65, run: () => { setFace(SX.judy, 'proud'); SX.pencil.visible = true; SX.jdad.markT = toTH(SX.doorG, -0.038, 0.246, 0.01); bdPoseSet(SX.jdad, { mark: 1 }); SX.markTo = 1; auto2('chopin', 'marks my height'); } },          // marks my height on the door：爸爸在她头顶上画一道红线
          { at: 71, run: () => { SX.vzAuto = 0; } },          // every year：下面每年一道的线从低到高亮一遍
          { at: 72, run: () => { bdPoseSet(SX.jdad, {}); SX.pencil.visible = false; } },
          { at: 73, run: () => { walkTo(SX.judy, B2.look, 0.9, 0, null, (F) => { turnTo(F, B2.door.x - 0.045, B2.door.z); }); } },
          { at: 76, run: () => { SX.judy.pointT = toTH(SX.doorG, -0.045, 0.2, 0.02); SX.judy.pointI = 1; bdPoseSet(SX.judy, { point: 1 }); setFace(SX.judy, 'joy'); setFace(SX.jdad, 'joy'); turnTo(SX.jdad, 0.3, -0.2); SX.vzAuto = 0; look('chopin', () => toTH(SX.doorG, -0.045, 0.19, 0.02), { ang: 0.18, I: 0.9 }); } },          // look at the marks：她指着门上那一排记号
          { at: 81, run: () => { bdPoseSet(SX.judy, {}); setFace(SX.judy, 'smile'); walkTo(SX.judy, B2.judy, 1.2, 0, bdCam(B2.judy.x, B2.judy.z)); look('bal', () => bdTop(SX.judy, -0.1), { ang: 0.2, I: 0.8 }); } },          // Next time：她走到前面
          { at: 87, run: () => { bdPoseSet(SX.judy, { think: 1 }); setFace(SX.judy, 'listen'); } },          // do something different：她托着下巴想
          { at: 90, run: () => { bdPoseSet(SX.judy, { ask: 1 }); setFace(SX.judy, 'joy'); } },          // Any good ideas?：她摊开手问我们
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}, () => {}],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      // 人长出来、退场、走路、转身
      for (const F of SX.pops) {
        const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; }
        p.t += dtR / (p.out ? 0.4 : 0.5); const k = clamp01(p.t), g = F.grow || 1;
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, g * (1 - ease(k)))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, g * back(k))); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } }
      }
      for (let i = SX.walks.length - 1; i >= 0; i--) {
        const F = SX.walks[i], w = F.sxWalk; if (!w) { SX.walks.splice(i, 1); continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), dx = w.to.x - w.from.x, dz = w.to.z - w.from.z;
        F.root.position.x = w.from.x + dx * ease(k); F.root.position.z = w.from.z + dz * ease(k); if (k < 1 && dx * dx + dz * dz > 1e-6) { F.root.rotation.y = Math.atan2(dx, dz); F.sxYaw = null; }
        F.walking = k < 1; if (F.walking) { walkLegs(F, t * 9, 1); }
        if (k >= 1) { F.sxWalk = null; F.walking = false; SX.walks.splice(i, 1); walkLegs(F, 0, 0); if (w.face) turnTo(F, w.face[0], w.face[1]); if (w.then) w.then(F); }
      }
      for (const F of SX.all) { if (F.sxYaw != null) { const d = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += d * Math.min(1, dt * 4); if (Math.abs(d) < 0.002) F.sxYaw = null; }
        if (F.root.visible) bdPose(F, t, dt); }
      // 台历翻页
      if (SX.calFlip > 0) { SX.calFlip = Math.min(1, SX.calFlip + dt / 0.7); const k = ease(SX.calFlip); SX.calFlipJ.rotation.x = -2.9 * k; SX.calFlipM.opacity = 1 - clamp01((SX.calFlip - 0.75) / 0.25); if (SX.calFlip >= 1) { SX.calFlip = 0; SX.calFlipJ.visible = false; SX.calFlipJ.rotation.x = 0; SX.calFlipM.opacity = 1; } }
      // 第 1 段：挑面、闪光、照片、树荫、小树
      SX.liftK = damp(SX.liftK, SX.liftTo, 3, dt);
      if (SX.liftK > 0.02 && SX.chop.visible && SX.boy.root.visible) { const B = SX.boy; B.root.updateMatrixWorld(true); const tip = TH.worldToLocal(SX.chop.children[0].localToWorld(bdV(0, -0.03, 0))), base = SX.pc.bowl.g.position.clone().add(bdV(0, 0.022, 0)), lift = SX.liftK;
        const delta = tip.sub(base).multiplyScalar(lift); SX.strand.visible = true; SX.strand.position.copy(base).addScaledVector(delta, 0.5); SX.strand.scale.set(1, Math.max(0.001, delta.length()), 1); SX.strand.quaternion.setFromUnitVectors(bdV(0, 1, 0), delta.normalize()); }
      else SX.strand.visible = false;
      if (SX.flash >= 0) { SX.flash += dt; const f = SX.flash; SX.flashM.opacity = f < 0.08 ? f / 0.08 : Math.max(0, 1 - (f - 0.08) / 0.35); if (!SX.snapped && f > 0.06) { SX.snapped = true; bdSnap(); if (!FF) burst(toTH(SX.camBody, 0, 0.01, 0.03), 0xffffff); } if (f > 0.5) { SX.flash = -1; SX.flashM.opacity = 0; } if (SX.photoTo < 1) SX.photoTo = 1; }
      { const ph = SX.pc.photo; SX.photoK = damp(SX.photoK, SX.photoTo, 2.2, dt);          // 照片：0 不在，1 从相机里出来，2 浮在空中变大，3 挂到树干上
        if (SX.photoTo > 0 && SX.snapped) { if (!ph.g.visible) { ph.g.visible = true; ph.to = 1; ph.t = 1; } const k = SX.photoK, A = toTH(SX.camBody, 0, 0.03, 0), Bp = bdV(-0.1, 0.3, 0.06), C = bdV(B1.tree.x - 0.004, 0.17, B1.tree.z + 0.03);
          let p, s; if (k <= 1) { p = A.clone().add(bdV(0, 0.03 * k, 0)); s = 0.35 + 0.25 * k; } else if (k <= 2) { const u = ease(k - 1); p = A.clone().add(bdV(0, 0.03, 0)).lerp(Bp, u); s = 0.6 + 1.0 * u; } else { const u = ease(clamp01(k - 2)); p = Bp.clone().lerp(C, u); s = 1.6 - 1.1 * u; }
          ph.g.position.copy(p); ph.s = s; ph.g.rotation.set(0, 0, Math.sin(t * 1.2) * 0.03 * (k < 2.9 ? 1 : 0)); }
        else if (SX.photoTo === 0 && ph.to === 0 && ph.t < 0.01) ph.g.visible = false; }
      SX.shadeK = damp(SX.shadeK, SX.vz === 'under' && SX.pc.tree.g.visible ? 1 : 0, 4, dtR); SX.shade.visible = SX.shadeK > 0.01; if (SX.shade.visible) SX.shade.material.opacity = 0.28 * SX.shadeK;
      bdUpdateWish(dt);
      // 第 2 段：气球、蛋糕、蜡烛、吹灭、分蛋糕、拆礼物、身高线
      SX.balK = damp(SX.balK, SX.balTo, 2, dt); for (const b of SX.balloons) b.j.position.y = b.y * (0.4 + 0.6 * SX.balK) + Math.sin(t * 1.3 + b.i * 2) * 0.006;
      { const cg = SX.pc.cake.g; if (SX.cakeMode === 'carry' && SX.jmom.root.visible) { SX.jmom.root.updateMatrixWorld(true); const p = toTH(SX.jmom.spine, 0, 0.15 * SX.jmom.H, 0.22 * SX.jmom.H); cg.position.copy(p); }
        else if (SX.cakeMode === 'place') { SX.cakeT = Math.min(1, SX.cakeT + dt / 0.6); const to = bdV(B2.table.x, 0.112, B2.table.z); cg.position.lerp(to, SX.cakeT >= 1 ? 1 : Math.min(1, dt * 6)); if (SX.cakeT >= 1) { cg.position.copy(to); SX.cakeMode = 'on'; } } }
      for (const c of SX.candles) { const on = SX.candlesOn && SX.pc.cake.g.visible; let s = 1; if (SX.blowT >= 0) { const k = clamp01((SX.blowT - 0.24 - c.i * 0.065) / 0.13); s = 1 - k; if (k > 0 && k < 1 && !c.smoked && !FF) { c.smoked = true; emit(TH.worldToLocal(c.f.localToWorld(bdV(0, 0.006, 0))), new THREE.Color(0xb8b8b8), 8, true, 0.02); } } c.f.visible = on && s > 0.02; c.f.scale.set(s * (1 + 0.15 * Math.sin(t * 17 + c.i)), s * (1 + 0.25 * Math.sin(t * 13 + c.i * 2)), s); }
      if (SX.blowT >= 0) SX.blowT += dt;
      for (const c of SX.candles) {
        const size = SX.eatT < 0 ? 1 : 1 - ease(clamp01(SX.eatT / 0.32));
        c.j.visible = size > 0.001;
        c.j.scale.setScalar(Math.max(0.001, size));
      }
      if (SX.eatT >= 0) { SX.eatT += dt; [7, 0, 1].forEach((wi, n) => { const k = clamp01((SX.eatT - n * 0.3) / 0.4), w = SX.wedges[wi], p = SX.plates[n]; w.visible = k < 1; w.scale.setScalar(Math.max(0.001, 1 - k)); p.visible = k > 0; p.scale.setScalar(Math.max(0.001, back(k))); }); }
      if (SX.giftT >= 0) { SX.giftT += dt; SX.gifts.forEach((g, i) => { const k = ease(clamp01((SX.giftT - 0.06 - i * 0.16) / 0.35)), l = g.userData.lid, h = g.userData.h; l.position.set(0, h * (1 - k) + 0.052 * Math.sin(k * Math.PI), (i === 0 ? -0.062 : 0.057) * k); l.rotation.z = -0.6 * Math.sin(k * Math.PI); }); }
      SX.markK = damp(SX.markK, SX.markTo, 3.8, dt); SX.newMark.visible = SX.markK > 0.02 && SX.pc.room.g.visible; if (SX.newMark.visible) SX.newMark.scale.x = Math.max(0.001, clamp01(SX.markK * 1.1));
      { const yrs = SX.vz === 'years' || SX.vzAuto != null; if (yrs) { if (SX.vzAuto != null) { SX.vzAuto += dt; if (SX.vzAuto > 2.4) SX.vzAuto = null; } const T = SX.vz === 'years' ? (SX.vzT += dtR) % 2.2 : SX.vzAuto ?? 0; SX.marks.forEach((m, i) => { const b = Math.max(0, Math.sin(clamp01((T - i * 0.25) / 0.5) * Math.PI)); m.m.material.emissive.setRGB(0.9 * b, 0.55 * b, 0.2 * b); m.m.scale.x = 1 + 0.35 * b; }); }
        else for (const m of SX.marks) { m.m.material.emissive.setRGB(0, 0, 0); m.m.scale.x = 1; } }
      // 人都退完了：把这一课挂在外面的东西收掉
      if (SX.hideAfter && ![...SX.pops].some((F) => F.sxPop?.out)) { SX.hideAfter.forEach((g) => { g.visible = false; }); SX.hideAfter = null; }
    };
    const LESSON_VIZ = (name) => { SX.vz = name; SX.vzT = 0; };          // 点词时这一课专门做的效果：under = 大树的树荫罩住一家人；years = 门上每年一道的线从低到高亮一遍
    const LESSON_ENTS = () => { const pc = SX.pc; return {          // 画面里能点、能亮的东西（词卡、点词用）
      boy: [SX.boy.root], cal: [pc.cal.g], noodles: [SX.noodleG], eggs: [SX.eggG], strand: [SX.strand], eating: [SX.boy.root, pc.bowl.g], family: [SX.dad.root, SX.mom.root], together: [SX.boy.root, SX.dad.root, SX.mom.root], shot: [pc.tripod.g, pc.photo.g], photo: [pc.photo.g],
      tree: [pc.tree.g], village: [pc.houseL.g, pc.houseR.g], wishTree: [SX.wish.tree], watching: [SX.boy.root, SX.wish.tree], lookphoto: [SX.boy.root, pc.photo.g],
      xm: [SX.boy.root], judy: [SX.judy.root], idea: [SX.wish.tree], party: [pc.rtable.g, pc.balloons.g, SX.fr1.root, SX.fr2.root], friends: [SX.fr1.root, SX.fr2.root], mom: [SX.jmom.root], cake: SX.wedges.filter((w) => w.visible), madeCake: [SX.jmom.root, ...SX.wedges], everyone: [SX.judy.root, SX.fr1.root, SX.fr2.root, SX.jmom.root],
      candles: SX.candles.map((c) => c.j), blow: [SX.judy.root, ...SX.candles.map((c) => c.j)], kids: [SX.judy.root, SX.fr1.root, SX.fr2.root], eat: [SX.judy.root, SX.fr1.root, SX.fr2.root, ...SX.plates], gifts: [SX.gifts[2], SX.gifts[0], SX.gifts[1]], opening: [SX.judy.root, pc.gifts.g],
      dad: [...SX.jdad.spine.children, ...SX.jdad.thigh], marking: [SX.jdad.root, SX.newMark], height: [SX.judy.root, SX.newMark], door: [SX.doorG], newMark: [SX.newMark], marks: [...SX.marks.map((m) => m.m), SX.newMark], lookMarks: [SX.judy.root, ...SX.marks.map((m) => m.m), SX.newMark],
    }; };
