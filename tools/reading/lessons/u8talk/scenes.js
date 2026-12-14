    // ── How to Make a Better Conversation（八上 Unit 8 Section B）：学校活动室的一角，一次课后的新生见面会。小林（有点害羞）和新同学 Amy 第一次见面，每一条建议都由他们俩在这里真的做一遍。
    //   活动室：一块方圆的木地板从书页上隆起；后墙左边一扇门，中间一张铺白布的长桌摆着饮料和纸杯，右边一扇大窗（下午的阳光斜照进来）；左边一截墙。后面两对同学在聊（远、淡）。
    //   第 2 段 Amy 抱着她的画板在说；Listen carefully：小林身子前倾、点头；show interest：他眼睛亮起来；
    //     If you are a good listener（条件）：他认真听、点头 → you will find some good points（结果）：Amy 把画板转过来，小林看着画上那只红色的小鸟，托着下巴想问什么；
    //     if someone tells you their hobby and you can ask questions about it（两个条件）：Amy 指着画说她的画，小林指着那只鸟问 → they will surely be happy（结果）：Amy 笑出声，更起劲地接着说。
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.50;
    const SX = { pops: new Set(), walks: [] };
    // ── 尺寸：两个主角高 TK.H；台面坐标 x 右、z 朝镜头、y 上
    const TK = { H: 0.31, DIR: [0, 0.52, 0.854], FY: 0.02, BW: 0.34, BH: 0.25 };
    const tkSS = (t) => t * t * (3 - 2 * t), tkC = (t) => Math.min(1, Math.max(0, t)), tkL = (a, b, k) => a + (b - a) * k;
    const tkRk = (T, a, b) => tkSS(tkC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const tkWin = (T, a, b, c, d) => tkRk(T, a, b) * (1 - tkRk(T, c, d));          // a…b 进、c…d 出
    const tkV = (x, y, z) => new V3(x, y, z);
    const tkSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const tkFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const TKP = { lin: [-0.14, 0.13], amy: [0.14, 0.11], wallZ: -0.29, wallX: -0.385, wallH: 0.33, door: -0.3, win: [0.2, 0.27, 0.13, 0.1], table: [-0.11, -0.235] };          // 两个主角站的位置；后墙、左墙；门、窗（中心 x、宽、高、窗台高）；长桌
    // ── 脸：照引擎的画法（同样的眼睛、眉毛、嘴的位置），这一课画大一号，另加几种：眼睛一亮、说话时张开的嘴
    const tkFaceTex = (e) => canvasTex(256, 216, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.lineCap = 'round'; x.lineJoin = 'round';
      const ink = '#24170f', lip = '#8a3428', EX = 33, EY = 90;          // 这一课表情是重点：眼睛、眉毛、嘴都比引擎默认的大一号、粗一号，投屏也读得出
      const blush = (a) => { for (const sx of [-1, 1]) { const g = x.createRadialGradient(128 + sx * 47, 124, 1, 128 + sx * 47, 124, 19); g.addColorStop(0, `rgba(226,116,104,${a})`); g.addColorStop(1, 'rgba(226,116,104,0)'); x.fillStyle = g; x.fillRect(128 + sx * 47 - 20, 104, 40, 40); } };
      const eye = (rx, ry, dy = 0, big = false) => { for (const sx of [-1, 1]) { x.fillStyle = ink; x.beginPath(); x.ellipse(128 + sx * EX, EY + dy, rx, ry, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.96)'; x.beginPath(); x.arc(128 + sx * EX + rx * 0.3, EY + dy - ry * 0.36, Math.max(1.8, rx * (big ? 0.46 : 0.34)), 0, 7); x.fill(); if (big) { x.beginPath(); x.arc(128 + sx * EX - rx * 0.32, EY + dy + ry * 0.34, rx * 0.2, 0, 7); x.fill(); } } };
      const shut = (up) => { x.strokeStyle = ink; x.lineWidth = 6.5; for (const sx of [-1, 1]) { x.beginPath(); if (up) x.arc(128 + sx * EX, EY + 6, 11, Math.PI * 1.12, Math.PI * 1.88); else x.arc(128 + sx * EX, EY - 6, 11, Math.PI * 0.12, Math.PI * 0.88); x.stroke(); } };
      const brows = (lift = 0, tilt = 0) => { x.strokeStyle = ink; x.lineWidth = 7; for (const sx of [-1, 1]) { x.beginPath(); x.moveTo(128 + sx * (EX - 13), 62 - lift + tilt * 6); x.quadraticCurveTo(128 + sx * EX, 57 - lift - 2, 128 + sx * (EX + 13), 62 - lift - tilt * 2); x.stroke(); } };          // tilt > 0：眉头压低（专注、生气）；< 0：眉头抬起（关切、发愁）
      const mouth = (kind) => {
        x.strokeStyle = lip; x.fillStyle = lip; x.lineWidth = 6;
        if (kind === 'soft') { x.beginPath(); x.arc(128, 150, 13, Math.PI * 0.28, Math.PI * 0.72); x.stroke(); }
        else if (kind === 'smile') { x.beginPath(); x.arc(128, 144, 19, Math.PI * 0.18, Math.PI * 0.82); x.stroke(); }
        else if (kind === 'open') { x.beginPath(); x.moveTo(106, 148); x.quadraticCurveTo(128, 190, 150, 148); x.closePath(); x.fill(); x.fillStyle = '#d87c70'; x.beginPath(); x.ellipse(128, 166, 10, 5, 0, 0, 7); x.fill(); }
        else if (kind === 'talk') { x.beginPath(); x.moveTo(112, 150); x.quadraticCurveTo(128, 176, 144, 150); x.closePath(); x.fill(); }          // 说话时张开的嘴（比大笑小）
        else if (kind === 'talkS') { x.beginPath(); x.ellipse(128, 157, 10, 7, 0, 0, 7); x.fill(); }
        else if (kind === 'o') { x.beginPath(); x.ellipse(128, 160, 8, 11, 0, 0, 7); x.fill(); }
        else if (kind === 'line') { x.beginPath(); x.moveTo(114, 158); x.lineTo(142, 158); x.stroke(); }
        else if (kind === 'down') { x.beginPath(); x.arc(128, 176, 16, Math.PI * 1.22, Math.PI * 1.78); x.stroke(); }
        else if (kind === 'wavy') { x.beginPath(); x.moveTo(112, 158); x.quadraticCurveTo(118, 151, 124, 158); x.quadraticCurveTo(130, 165, 136, 158); x.quadraticCurveTo(140, 153, 144, 157); x.stroke(); }          // 紧张时抿着的、歪歪扭扭的嘴
        else if (kind === 'grit') { x.beginPath(); x.moveTo(110, 160); x.quadraticCurveTo(128, 154, 146, 162); x.stroke(); }          // 尴尬：嘴角往两边扯、一边低
        else if (kind === 'grin') { x.beginPath(); x.moveTo(98, 142); x.quadraticCurveTo(128, 196, 158, 142); x.closePath(); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(102, 145); x.quadraticCurveTo(128, 160, 154, 145); x.lineTo(150, 151); x.quadraticCurveTo(128, 163, 106, 151); x.closePath(); x.fill(); }          // 假笑：咧得很大、一排牙
        else if (kind === 'side') { x.beginPath(); x.moveTo(118, 160); x.quadraticCurveTo(132, 154, 142, 152); x.stroke(); }          // 嘴撇向一边（想不明白）
      };
      const lids = (dy = 0) => { for (const sx of [-1, 1]) { x.fillStyle = ink; x.beginPath(); x.ellipse(128 + sx * EX, EY + 3 + dy, 7.5, 5.5, 0, 0, Math.PI); x.fill(); x.strokeStyle = ink; x.lineWidth = 6; x.beginPath(); x.moveTo(128 + sx * EX - 11, EY + 2 + dy); x.lineTo(128 + sx * EX + 11, EY + 2 + dy); x.stroke(); } };          // 半垂的眼皮：冷下来、不想再说
      const browsLR = (l, r) => { x.strokeStyle = ink; x.lineWidth = 7; [[-1, l], [1, r]].forEach(([sx, [lift, tilt]]) => { x.beginPath(); x.moveTo(128 + sx * (EX - 13), 62 - lift + tilt * 6); x.quadraticCurveTo(128 + sx * EX, 57 - lift - 2, 128 + sx * (EX + 13), 62 - lift - tilt * 2); x.stroke(); }); };
      const E = {
        neutral: () => { eye(7.5, 10); brows(); mouth('soft'); },
        blink: () => { shut(false); brows(); mouth('soft'); },
        listen: () => { eye(8, 10.5); brows(5, -0.25); mouth('soft'); },          // 认真听：眼睛睁着看对方，眉毛微微抬
        smile: () => { eye(7.5, 9.5); brows(3); mouth('smile'); blush(0.45); },
        joy: () => { shut(true); brows(6); mouth('open'); blush(0.6); },
        surprise: () => { eye(9.5, 12.5); brows(12); mouth('o'); },
        sad: () => { eye(6.5, 8.5, 2); brows(2, -1.6); mouth('down'); },
        focus: () => { shut(false); brows(0); mouth('soft'); },
        tkBright: () => { eye(10, 13, -1, true); brows(11, -0.3); mouth('smile'); blush(0.35); },          // 眼睛亮起来：眼睛睁大、两颗高光，眉毛扬起
        tkBrightO: () => { eye(10, 13, -1, true); brows(11, -0.3); mouth('talk'); blush(0.35); },
        tkSmileO: () => { eye(7.5, 9.5); brows(3); mouth('talk'); blush(0.45); },
        tkListenO: () => { eye(8, 10.5); brows(5, -0.25); mouth('talkS'); },
        tkNervous: () => { eye(6.5, 8.5, 3); brows(5, -1.4); mouth('wavy'); },          // 紧张：眼睛往下躲、眉头往上皱、嘴抿成一道弯弯
        tkNervousO: () => { eye(6.5, 8.5, 3); brows(5, -1.4); mouth('talkS'); },
        tkAwk: () => { eye(6.5, 8.5); brows(4, -1.6); mouth('grit'); },          // 尴尬、被冒犯：眉头皱起、嘴角扯开
        tkCross: () => { eye(7, 8, 1); brows(-1, 1.5); mouth('down'); },          // 不同意、要争起来：眉头压下、嘴角往下
        tkCrossO: () => { eye(7, 8, 1); brows(-1, 1.5); mouth('talk'); },
        tkPuzzled: () => { eye(7.5, 10); browsLR([1, 0.8], [12, -0.4]); mouth('side'); },          // 不懂：一边眉毛挑高、嘴撇向一边
        tkFake: () => { eye(6, 6); brows(12); mouth('grin'); },          // 假装客气：咧着大嘴、眼睛却没笑
        tkCool: () => { lids(); brows(-1, 0.3); mouth('line'); },          // 看出来了：眼皮半垂、嘴抿成一条线
        tkSincere: () => { eye(8, 10.5, 0, true); brows(6, -0.5); mouth('smile'); blush(0.35); },          // 真诚：眼睛看着对方、亮着，嘴角自然地笑
        tkSincereO: () => { eye(8, 10.5, 0, true); brows(6, -0.5); mouth('talk'); blush(0.35); },
      };
      (E[e] || E.neutral)();
    });
    for (const k of ['neutral', 'blink', 'listen', 'smile', 'joy', 'surprise', 'sad', 'focus', 'tkBright', 'tkBrightO', 'tkSmileO', 'tkListenO', 'tkNervous', 'tkNervousO', 'tkAwk', 'tkCross', 'tkCrossO', 'tkPuzzled', 'tkFake', 'tkCool', 'tkSincere', 'tkSincereO']) FACE_TEX[k] = tkFaceTex(k);          // 换掉引擎缓存里的脸贴图（只在这一课里）：引擎换表情、眨眼时用的都是这一套
    const TALKO = { smile: 'tkSmileO', tkBright: 'tkBrightO', listen: 'tkListenO', tkNervous: 'tkNervousO', tkCross: 'tkCrossO', tkSincere: 'tkSincereO' };
    const tkFace = (F, base, talk = 0, T = 0) => {          // 表情先眨一下眼再换；说话时嘴一张一合（按朗读时间算，停下来嘴也停）
      if (F.tkBase !== base) { F.tkBase = base; F.tkHold = SX.t + 0.13; if (SX.ff) setFace(F, base); else exprTo(F, base); return; }
      if (!SX.ff && SX.t < F.tkHold) return;
      const open = talk > 0.5 && TALKO[base] && Math.sin(T * 19 + F.H * 7) + 0.7 * Math.sin(T * 11.3) > 0.15, key = open ? TALKO[base] : base;
      if (F.face !== key) { F.face = key; if (!F.blinkNow) F.faceM.map = faceTex(key); }
    };
    // ── 人
    const tkPerson = (H, o = {}) => {
      const env = !!o.env, mats = [], mk = (c, r = 0.8, e = {}) => { const m = env ? envM(c, r, e) : M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe8c4a0, 0.62), top = mk(o.top ?? 0x34405e, 0.78), legs = mk(o.legs ?? 0x2a2c34, 0.8), shin = o.shin != null ? mk(o.shin, 0.8) : legs, shoe = mk(o.shoe ?? 0x1c1a1a, 0.5);
      const P = body(H, { thigh: legs, shin, foot: shoe, torso: top, upper: top, fore: top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; if (P.faceM && !env) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x1f1712, 0.9); hairCap(P, hair).rotation.x = o.hairTilt ?? -0.38;          // 主角的发际线往后收一点：脸大，眼睛眉毛都要露出来
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.008 * H, 0.054 * H, 0.03 * H); f.scale.set(1.9, 0.55, 1.0); f.rotation.z = -0.22; f.rotation.x = -0.25; }          // 刘海偏上：眼睛露出来
      if (o.tuft) { const f = mesh(new THREE.ConeGeometry(0.012 * H, 0.034 * H, 6), hair, P.head, -0.01 * H, 0.07 * H, -0.01 * H); f.rotation.z = 0.5; }
      if (o.longHair) { const lh = mesh(new THREE.SphereGeometry(0.056 * H, 16, 12), hair, P.head, 0, -0.035 * H, -0.03 * H); lh.scale.set(1.08, 1.55, 0.72); for (const sx of [-1, 1]) { const s = mesh(new THREE.SphereGeometry(0.022 * H, 10, 8), hair, P.head, sx * 0.048 * H, -0.04 * H, -0.004 * H); s.scale.set(0.7, 2.0, 0.9); } }          // 披肩的长发、两边垂下来的两缕
      if (o.pony) for (let i = 0; i < 4; i++) { const b = mesh(new THREE.SphereGeometry(0.02 * H * (1 - i * 0.14), 10, 8), hair, P.head, 0, 0.025 * H - i * 0.03 * H, -0.062 * H - i * 0.006 * H); b.scale.set(1, 1.3, 1); }
      if (o.skirt != null) { const sk = (P.skirt = joint(P.hips, 0, 0.055 * H, 0)); mesh(skirtGeo(H, 0, 0.07, 0.115, 0.2, 0.08), mk(o.skirt, 0.75, { side: THREE.DoubleSide }), sk); }          // 过膝的褶裙
      if (o.zip != null) { const wz = mk(o.zip, 0.7); mesh(new THREE.BoxGeometry(0.012 * H, 0.2 * H, 0.004 * H), wz, P.spine, 0, 0.19 * H, 0.05 * H).rotation.x = -0.06; const c = mesh(new THREE.TorusGeometry(0.026 * H, 0.007 * H, 6, 18), wz, P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2; for (const sj of P.sh) mesh(new THREE.BoxGeometry(0.008 * H, 0.15 * H, 0.03 * H), wz, sj, 0, -0.08 * H, 0); }          // 校服：白拉链、白领、袖子外侧一道白
      if (o.collar != null) { const cm = mk(o.collar, 0.7); for (const sx of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.04 * H, 0.004 * H, 0.03 * H), cm, P.spine, sx * 0.022 * H, 0.305 * H, 0.03 * H); c.rotation.set(0.5, 0, sx * 0.35); } }          // 毛衣里露出的白衬衫领子
      if (o.cup) { const cm = mk(0xf2efe8, 0.6), cup = mesh(new THREE.CylinderGeometry(0.018 * H, 0.014 * H, 0.04 * H, 12), cm, P.hand[1], 0, -0.02 * H, 0.012 * H); cup.rotation.x = 0.1; }          // 手里一个纸杯
      if (!env) { for (const m of mats) m.userData.inkFg = true; P.head.scale.setScalar(1.4); }          // 主角头再大一点（雾灰的人物本来就头略大）：表情是这一课的重点
      else P.root.traverse((o) => { if (o.isMesh) o.userData.noOutline = true; });          // 背景的人不描线：退到后面去
      P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); P.tkBase = o.face || 'smile'; return P;
    };
    const tkTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * F.root.scale.y + dy, 0);
    const tkFaceYaw = (me, other, ang = 0.68) => Math.sign(other[0] - me[0]) * ang;          // 两个人面对面，又都朝镜头转过来不少（舞台上的四分之三侧脸：表情看得清）
    const tkStand = (F, x, z, yaw, dt) => { F.root.visible = true; F.root.position.x = x; F.root.position.z = z; F.baseY = (TK.FY + 0.0003 - 0.0195 * F.H) * tkSS(SX.placeK); const d = Math.atan2(Math.sin(yaw - F.root.rotation.y), Math.cos(yaw - F.root.rotation.y)); F.root.rotation.y = SX.ff ? yaw : F.root.rotation.y + d * Math.min(1, dt * 6); };
    // ── 声音：只在有意义的那一下自己合成（Amy 笑出声）；只在朗读时响，拖动、快进时不响
    const tkSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      if (kind === 'laugh') {          // 一串轻快的“哈哈哈”：带共振峰的人声，音高一声比一声低，夹一点气声
        [[0, 560, 0.1], [0.16, 530, 0.1], [0.31, 500, 0.11], [0.47, 450, 0.16]].forEach(([dt, f, len]) => {
          const t = t0 + dt, o = c.createOscillator(), f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(), g = c.createGain(), g2 = c.createGain();
          o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.06, t); o.frequency.exponentialRampToValueAtTime(f * 0.92, t + len);
          f1.type = 'bandpass'; f1.frequency.value = 950; f1.Q.value = 5; f2.type = 'bandpass'; f2.frequency.value = 1700; f2.Q.value = 7;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.11, t + 0.018); g.gain.exponentialRampToValueAtTime(0.0001, t + len); g2.gain.value = 0.6;
          o.connect(f1).connect(g); o.connect(f2).connect(g2).connect(g); g.connect(SND.out); o.start(t); o.stop(t + len + 0.03);
          const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.08), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
          const n = c.createBufferSource(), nf = c.createBiquadFilter(), ng = c.createGain(); n.buffer = b; nf.type = 'highpass'; nf.frequency.value = 1800; ng.gain.value = 0.025; n.connect(nf).connect(ng).connect(SND.out); n.start(t); n.stop(t + 0.08);
        });
      }
    };
    // ── 材质、贴图
    const tkMats = () => {
      const T = (SX.mat = {});
      T.floorTex = canvasTex(1024, 744, (x, w, h) => { x.fillStyle = '#c99d6c'; x.fillRect(0, 0, w, h); const n = 18; for (let r = 0; r < n; r++) { const y0 = (r * h) / n, off = (r * 173) % w; x.fillStyle = r % 2 ? 'rgba(110,80,50,0.07)' : 'rgba(255,245,225,0.09)'; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(96,70,44,0.32)'; x.fillRect(0, y0, w, 2); for (let c = 0; c < 3; c++) x.fillRect((off + (c * w) / 2.7) % w, y0, 2, h / n); for (let k = 0; k < 14; k++) { x.fillStyle = 'rgba(120,88,58,0.06)'; x.fillRect((off * 3 + k * 71) % w, y0 + ((k * 13) % Math.max(1, Math.round(h / n - 4))) + 2, 40 + (k % 5) * 18, 1.5); } } });          // 浅色木地板：一条条长木板，接缝错开，淡淡的木纹
      T.floor = M(0xffffff, 0.85, { map: T.floorTex }); T.floor.userData.inkKeepTextures = true; T.floor.userData.inkFg = true; T.floorSide = tkFg(M(0x8a6444, 0.85));          // 暖色的木地板（保住颜色，和雾灰的墙拉开）；地板的侧面深一点
      T.wall = envM(0xe6e3da, 0.92); T.wall2 = envM(0xdedbd2, 0.92); T.trim = envM(0xf3f1ea, 0.8); T.skirting = envM(0xa8aaa6, 0.8); T.doorM = envM(0xb9a68c, 0.7); T.knob = envM(0x8a8f94, 0.4);
      T.sky = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, map: canvasTex(512, 320, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#a9c7de'); g.addColorStop(1, '#e3edf3'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (const [cx, cy, s] of [[120, 90, 1], [330, 60, 0.8], [430, 150, 0.6]]) { x.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(cx + (i - 2.5) * 22 * s, cy + Math.sin(i * 1.7) * 6 * s, 30 * s, 18 * s, 0, 0, 7); x.fill(); } } x.fillStyle = 'rgba(140,160,150,0.55)'; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 24; i++) x.lineTo((i * w) / 24, h - 50 - Math.sin(i * 1.3) * 14 - Math.sin(i * 0.55) * 18); x.lineTo(w, h); x.fill(); }), emissive: 0xffffff, emissiveIntensity: 0.55 });          // 窗外：淡蓝的天、几朵白云、远处一排树
      T.sky.emissiveMap = T.sky.map; T.sky.userData.inkKeepTextures = true; T.sky.userData.base = new THREE.Color(1, 1, 1);
      T.cloth = envM(0xf1efea, 0.9); T.tableLeg = envM(0x8d9196, 0.5); T.cupM = envM(0xf4f1ea, 0.6); T.juice = envM(0xe0a85a, 0.5); T.juice2 = envM(0xc7d58c, 0.5); T.glass = envM(0xdfe7ea, 0.15, { transparent: true, opacity: 0.55 }); T.plate = envM(0xf6f4ef, 0.5); T.cookie = envM(0xc89a62, 0.85);
      // 画板：深灰的板背，正面夹着一张水彩画（远山、一棵树、一根伸出来的树枝；那只红色的小鸟另做成立体的一片贴在枝上）
      T.boardBack = tkFg(M(0x55606a, 0.6)); T.boardEdge = tkFg(M(0xcdb08a, 0.6)); T.clip = tkFg(M(0x9aa1a8, 0.35));
      T.paint = M(0xffffff, 0.85, { map: canvasTex(512, 376, (x, w, h) => {
        x.fillStyle = '#f5f1e6'; x.fillRect(0, 0, w, h);
        const sky = x.createLinearGradient(0, 0, 0, h * 0.6); sky.addColorStop(0, 'rgba(150,186,212,0.55)'); sky.addColorStop(1, 'rgba(190,212,226,0.15)'); x.fillStyle = sky; x.fillRect(18, 18, w - 36, h * 0.62);
        x.fillStyle = 'rgba(150,170,176,0.55)'; x.beginPath(); x.moveTo(18, h * 0.62); for (let i = 0; i <= 20; i++) x.lineTo(18 + (i * (w - 36)) / 20, h * 0.5 - Math.sin(i * 0.7) * 26 - Math.sin(i * 1.9) * 8); x.lineTo(w - 18, h * 0.62); x.fill();          // 远山
        x.fillStyle = 'rgba(140,168,112,0.6)'; x.beginPath(); x.moveTo(18, h - 18); x.lineTo(18, h * 0.66); for (let i = 0; i <= 20; i++) x.lineTo(18 + (i * (w - 36)) / 20, h * 0.66 - Math.sin(i * 0.4 + 1) * 16); x.lineTo(w - 18, h - 18); x.fill();          // 草坡
        x.strokeStyle = 'rgba(80,64,50,0.9)'; x.lineCap = 'round'; x.lineWidth = 10; x.beginPath(); x.moveTo(w * 0.28, h - 30); x.quadraticCurveTo(w * 0.3, h * 0.55, w * 0.26, h * 0.3); x.stroke();
        x.lineWidth = 5; x.beginPath(); x.moveTo(w * 0.285, h * 0.46); x.quadraticCurveTo(w * 0.5, h * 0.37, w * 0.8, h * 0.4); x.stroke(); x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.27, h * 0.36); x.lineTo(w * 0.17, h * 0.26); x.stroke();          // 树干、伸向右边的一根枝
        for (const [cx, cy, r] of [[0.26, 0.24, 62], [0.17, 0.3, 46], [0.35, 0.3, 48], [0.22, 0.14, 40]]) { x.fillStyle = 'rgba(112,142,98,0.55)'; x.beginPath(); x.arc(w * cx, h * cy, r, 0, 7); x.fill(); }
        x.strokeStyle = 'rgba(60,60,60,0.25)'; x.lineWidth = 1.5; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(w * (0.66 + i * 0.06), h * 0.2 + i * 6); x.quadraticCurveTo(w * (0.68 + i * 0.06), h * 0.18, w * (0.7 + i * 0.06), h * 0.2 + i * 6); x.stroke(); }          // 远处几只飞鸟的笔触
        x.strokeStyle = 'rgba(70,60,52,0.5)'; x.lineWidth = 2; x.strokeRect(18, 18, w - 36, h - 36);
      }) });
      T.paint.userData.inkKeepTextures = true; T.paint.userData.inkFg = true; T.paint.userData.base = new THREE.Color(1, 1, 1);
      T.bird = tkFg(M(0xd23a30, 0.55, { emissive: 0xff5a40, emissiveIntensity: 0 })); T.birdDk = tkFg(M(0x3a3230, 0.6));
    };
    // ── 底座：一块方圆的木地板从书页上隆起（四角饱满，墙放得下），边缘落回书页
    const tkBase = (o) => {
      const rx = o.rx, rz = o.rz, n = o.n ?? 3.4, wob = o.wob ?? 0.03, seed = o.seed ?? 2, rise = o.rise ?? 0.1, hh = o.h, NS = 180, NR = 30;
      const nz = (a) => { let v = 0; for (let k = 1; k <= 4; k++) v += Math.sin(a * (k * 2 + 1) + seed * (k * 1.7 + 0.3)) / (k * 1.6); return v; };
      const sq = (a) => 1 / Math.pow(Math.pow(Math.abs(Math.cos(a)), n) + Math.pow(Math.abs(Math.sin(a)), n), 1 / n), bnd = (a) => sq(a) * (1 + wob * nz(a));
      const pos = [0, hh, 0], uv = [0.5, 0.5], idx = [];
      for (let r = 1; r <= NR; r++) for (let i = 0; i < NS; i++) { const a = (i / NS) * Math.PI * 2, t = r / NR, b = bnd(a), e = 1 - THREE.MathUtils.smoothstep(t, 1 - rise, 1), x = Math.cos(a) * rx * b * t, z = Math.sin(a) * rz * b * t; pos.push(x, hh * e + 0.0006 * (1 - t), z); uv.push(0.5 + x / (2.3 * rx), 0.5 - z / (2.3 * rz)); }
      for (let i = 0; i < NS; i++) idx.push(0, 1 + ((i + 1) % NS), 1 + i);
      for (let r = 1; r < NR; r++) for (let i = 0; i < NS; i++) { const a0 = 1 + (r - 1) * NS + i, a1 = 1 + (r - 1) * NS + ((i + 1) % NS), b0 = a0 + NS, b1 = a1 + NS; idx.push(a0, a1, b1, a0, b1, b0); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      const g = new THREE.Group(), top = new THREE.Mesh(geo, o.mat); top.receiveShadow = true; top.raycast = () => {}; top.userData.noFrame = true; top.userData.noOutline = true; g.add(top);
      const tex = canvasTex(256, 256, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(214,210,200,0.9)'); gr.addColorStop(1, 'rgba(214,210,200,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
      const wash = new THREE.Mesh(new THREE.PlaneGeometry(rx * 2.5, rz * 2.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false })); wash.rotation.x = -Math.PI / 2; wash.position.y = 0.0004; wash.raycast = () => {}; wash.userData.noFrame = true; wash.userData.noOutline = true; g.add(wash);
      return g;
    };
    // ── 地板：一间屋子的剖面——左边、后边和两面墙的外皮对齐（墙立在地板边上），右边和前沿收成直边；一块有厚度的木地板，从书页上立起来
    const TKF = { x0: -0.394, x1: 0.39, z0: -0.299, z1: 0.27 };
    const tkFloor = () => {
      const T = SX.mat, g = new THREE.Group(), w = TKF.x1 - TKF.x0, d = TKF.z1 - TKF.z0, cx = (TKF.x0 + TKF.x1) / 2, cz = (TKF.z0 + TKF.z1) / 2;
      const slab = tkSolid(new THREE.Mesh(new THREE.BoxGeometry(w, TK.FY, d), T.floorSide)); slab.position.set(cx, TK.FY / 2, cz); g.add(slab);
      const top = new THREE.Mesh(new THREE.PlaneGeometry(w, d), T.floor); top.rotation.x = -Math.PI / 2; top.position.set(cx, TK.FY + 0.0003, cz); top.receiveShadow = true; top.raycast = () => {}; top.userData.noFrame = true; top.userData.noOutline = true; g.add(top);
      return g;
    };
    // ── 活动室：后墙（门、长桌、窗）、左边一截墙
    const tkPart = (o, a, g) => { o.userData.a = a; g.add(o); return o; };
    const tkRoom = () => {
      const T = SX.mat, g = new THREE.Group(), parts = [], add = (o, a) => { parts.push(tkPart(o, a, g)); return o; }, W = TKP, bz = W.wallZ, L = W.wallX, R0 = 0.39, H = W.wallH;
      // 后墙：开一扇门、一扇窗（墙用几块拼出洞来）
      const wx = W.win[0], ww = W.win[1], wh = W.win[2], wy = W.win[3], dx = W.door, dw = 0.085, dh = 0.215;
      const wallSeg = (x0, x1, y0, y1) => { if (x1 - x0 < 1e-4 || y1 - y0 < 1e-4) return; const m = tkSolid(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.018), T.wall)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, bz); return m; };
      const back = new THREE.Group(); [wallSeg(L, dx - dw / 2, 0, H), wallSeg(dx - dw / 2, dx + dw / 2, dh, H), wallSeg(dx + dw / 2, wx - ww / 2, 0, H), wallSeg(wx - ww / 2, wx + ww / 2, 0, wy), wallSeg(wx - ww / 2, wx + ww / 2, wy + wh, H), wallSeg(wx + ww / 2, R0, 0, H)].forEach((m) => m && back.add(m));
      back.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(R0 - L, 0.014, 0.024), T.skirting)).translateX((L + R0) / 2).translateY(0.007).translateZ(bz + 0.006));          // 踢脚线
      back.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(R0 - L + 0.006, 0.012, 0.028), T.trim)).translateX((L + R0) / 2).translateY(H).translateZ(bz));
      add(back, 0);
      // 门：半开着的一扇木门，门框
      const door = new THREE.Group(); for (const sx of [-1, 1]) door.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.008, dh + 0.008, 0.026), T.trim)).translateX(dx + (sx * (dw + 0.008)) / 2).translateY(dh / 2).translateZ(bz)); door.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(dw + 0.016, 0.008, 0.026), T.trim)).translateX(dx).translateY(dh + 0.004).translateZ(bz));
      const leaf = new THREE.Group(); leaf.position.set(dx - dw / 2, 0, bz + 0.004); leaf.rotation.y = -1.15; leaf.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(dw - 0.004, dh - 0.004, 0.007), T.doorM)).translateX(dw / 2).translateY(dh / 2)); leaf.add(tkSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0045, 8, 6), T.knob)).translateX(dw - 0.012).translateY(0.1).translateZ(0.006)); door.add(leaf); SX.doorLeaf = leaf;
      { const out = tkSolid(new THREE.Mesh(new THREE.PlaneGeometry(dw, dh), envM(0xcfd2d0, 0.9))); out.position.set(dx, dh / 2, bz - 0.012); door.add(out); }          // 门外的走廊（淡灰）
      add(door, 0.15);
      // 窗：窗外的天、窗框、窗台
      const win = new THREE.Group(); { const s = tkSolid(new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), T.sky), false); s.position.set(wx, wy + wh / 2, bz - 0.006); s.userData.noOutline = true; win.add(s); }
      for (const sx of [-1, 0, 1]) win.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.008, wh + 0.008, 0.022), T.trim)).translateX(wx + (sx * ww) / 2).translateY(wy + wh / 2).translateZ(bz));
      for (const sy of [0, 0.55, 1]) win.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(ww + 0.008, 0.008, 0.022), T.trim)).translateX(wx).translateY(wy + sy * wh).translateZ(bz));
      win.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(ww + 0.03, 0.008, 0.034), T.trim)).translateX(wx).translateY(wy - 0.002).translateZ(bz + 0.012));
      add(win, 0.2); SX.win = win;
      // 左边一截墙
      const lw = new THREE.Group(), lz0 = bz - 0.009, lz1 = -0.02; lw.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.018, H, lz1 - lz0), T.wall2)).translateX(L).translateY(H / 2).translateZ((lz0 + lz1) / 2)); lw.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.014, lz1 - lz0), T.skirting)).translateX(L + 0.004).translateY(0.007).translateZ((lz0 + lz1) / 2)); lw.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.012, lz1 - lz0 + 0.006), T.trim)).translateX(L).translateY(H).translateZ((lz0 + lz1) / 2)); add(lw, 0.05);
      // 长桌：白桌布，两壶果汁、一排纸杯、一盘饼干
      const tb = new THREE.Group(), [tx, tz] = W.table, tw = 0.21, td = 0.06, th = 0.11; tb.position.set(tx, 0, tz);
      tb.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(tw, 0.004, td), T.cloth)).translateY(th)); tb.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(tw, 0.03, 0.002), T.cloth)).translateY(th - 0.015).translateZ(td / 2));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, th - 0.002, 6), T.tableLeg)).translateX(sx * (tw / 2 - 0.01)).translateY((th - 0.002) / 2).translateZ(sz * (td / 2 - 0.008)));
      for (const [jx, jm] of [[-0.075, T.juice], [0.06, T.juice2]]) { tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0095, 0.03, 14), T.glass)).translateX(jx).translateY(th + 0.017)); tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0078, 0.0088, 0.021, 14), jm)).translateX(jx).translateY(th + 0.0125)); }
      for (let i = 0; i < 6; i++) tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0035, 0.011, 10), T.cupM)).translateX(-0.045 + (i % 3) * 0.012).translateY(th + 0.0075).translateZ(i < 3 ? -0.008 : 0.008));
      tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.013, 0.003, 18), T.plate)).translateX(0.01).translateY(th + 0.003)); for (let i = 0; i < 5; i++) tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.0018, 10), T.cookie)).translateX(0.01 + Math.cos(i * 1.3) * 0.007).translateY(th + 0.0055 + (i % 2) * 0.0015).translateZ(Math.sin(i * 1.3) * 0.007));
      add(tb, 0.3);
      return { g, parts };
    };
    // ── 画板（Amy 的爱好）：板背、木边、夹子、正面的画，那只红色的小鸟另做成一片贴在画上的枝头
    const tkBoard = () => {
      const T = SX.mat, H = TK.H, w = TK.BW * H, h = TK.BH * H, g = new THREE.Group();
      mesh(new THREE.BoxGeometry(w, h, 0.003), T.boardBack, g, 0, 0, -0.0005); for (const [sx, sy, bw, bh] of [[0, 1, w + 0.003, 0.003], [0, -1, w + 0.003, 0.003], [1, 0, 0.003, h], [-1, 0, 0.003, h]]) mesh(new THREE.BoxGeometry(bw, bh, 0.0042), T.boardEdge, g, (sx * w) / 2, (sy * h) / 2, 0);
      const pp = mesh(new THREE.PlaneGeometry(w * 0.92, h * 0.9), T.paint, g, 0, -h * 0.02, 0.0012); pp.userData.noOutline = true;
      mesh(new THREE.BoxGeometry(w * 0.22, 0.006, 0.004), T.clip, g, 0, h / 2 - 0.004, 0.002);
      const bs = new THREE.Shape(), s = 0.0105; bs.moveTo(-1.0 * s, 0.05 * s); bs.quadraticCurveTo(-0.6 * s, 0.75 * s, 0.15 * s, 0.6 * s); bs.quadraticCurveTo(0.55 * s, 0.95 * s, 0.85 * s, 0.6 * s); bs.lineTo(1.25 * s, 0.45 * s); bs.lineTo(0.85 * s, 0.32 * s); bs.quadraticCurveTo(0.7 * s, -0.45 * s, -0.1 * s, -0.4 * s); bs.lineTo(-0.55 * s, -0.2 * s); bs.lineTo(-1.45 * s, -0.55 * s); bs.lineTo(-1.1 * s, -0.05 * s); bs.closePath();          // 一只停在枝头的小鸟：圆身子、小头、尖嘴、翘起的尾巴
      const bird = new THREE.Group(); mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.0012, bevelEnabled: false, curveSegments: 8 }), T.bird, bird); mesh(new THREE.SphereGeometry(0.0011, 6, 5), T.birdDk, bird, 0.62 * s, 0.62 * s, 0.0014);
      bird.position.set(w * 0.25, h * 0.07 + 0.008, 0.0016); g.add(bird); SX.bird = bird;          // 停在画上那根伸向右边的枝上
      g.visible = false; TH.add(g); return g;
    };
    // ── 第 3 段的话题：天气、运动、音乐、电影、食物、旅行，各是一样小东西，在两人之间一样样浮起来；第 4 段 Amy 说起的那样小林不懂的东西：一枚国际象棋的马
    const tkTopics = () => {
      const mk = (c, r = 0.7, e = {}) => tkFg(M(c, r, e)), O = {}, grp = () => { const g = new THREE.Group(); g.visible = false; TH.add(g); return g; };
      { const g = (O.cloud = grp()), sun = mk(0xf0c25a, 0.6, { emissive: 0xffc04a, emissiveIntensity: 0.45 }), cl = mk(0xf5f5f2, 0.9); mesh(new THREE.SphereGeometry(0.011, 16, 12), sun, g, 0.008, 0.008, -0.004); [[-0.012, -0.002, 0.009], [-0.002, 0.003, 0.012], [0.01, -0.001, 0.0095], [0.0, -0.006, 0.009]].forEach(([x, y, r]) => mesh(new THREE.SphereGeometry(r, 14, 10), cl, g, x, y, 0.004)); }          // 天气：一朵白云、后面露出半个太阳
      { const g = (O.ball = grp()), tex = canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#f4f3ef'; x.fillRect(0, 0, w, h); x.fillStyle = '#26262a'; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const cx = (i + (j % 2) * 0.5) * (w / 6), cy = (j + 0.5) * (h / 3); x.beginPath(); for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 - Math.PI / 2; x.lineTo(cx + Math.cos(a) * 12, cy + Math.sin(a) * 12 * (j === 1 ? 1 : 0.7)); } x.fill(); } }), m = mk(0xffffff, 0.6, { map: tex }); m.userData.inkKeepTextures = true; mesh(new THREE.SphereGeometry(0.016, 24, 16), m, g); }          // 运动：一只足球
      { const g = (O.phones = grp()), dk = mk(0x3d4148, 0.5), pad = mk(0x26282c, 0.8); const band = mesh(new THREE.TorusGeometry(0.016, 0.0022, 8, 28, Math.PI), dk, g, 0, 0.002, 0); band.rotation.z = 0; for (const sx of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.006, 18), pad, g, sx * 0.016, -0.002, 0); c.rotation.z = Math.PI / 2; } }          // 音乐：一副耳机
      { const g = (O.film = grp()), tex = canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#9ba1a7'; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill(); x.fillStyle = '#3a3d42'; for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; x.beginPath(); x.arc(64 + Math.cos(a) * 34, 64 + Math.sin(a) * 34, 14, 0, 7); x.fill(); } x.beginPath(); x.arc(64, 64, 8, 0, 7); x.fill(); }), face = mk(0xffffff, 0.5, { map: tex }), rim = mk(0x8a9096, 0.45), strip = mk(0x2c2c30, 0.6); face.userData.inkKeepTextures = true;
        const d = mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.004, 32), rim, g); d.rotation.x = Math.PI / 2; for (const sz of [1, -1]) { const f = mesh(new THREE.CircleGeometry(0.0168, 32), face, g, 0, 0, sz * 0.00205); if (sz < 0) f.rotation.y = Math.PI; } const st = mesh(new THREE.BoxGeometry(0.02, 0.008, 0.001), strip, g, 0.016, -0.015, 0.001); st.rotation.z = -0.25; }          // 电影：一盘胶片，拖出一截片子
      { const g = (O.bowl = grp()), wh = mk(0xf3f1ec, 0.4), nd = mk(0xe6cf98, 0.8), wood = mk(0x8a6440, 0.6); const b = mesh(new THREE.SphereGeometry(0.015, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), wh, g, 0, 0.004, 0); b.material.side = THREE.DoubleSide; mesh(new THREE.CylinderGeometry(0.0135, 0.0135, 0.002, 20), nd, g, 0, 0.002, 0); for (const sx of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.034, 6), wood, g, 0.004 + sx * 0.002, 0.012, 0); c.rotation.z = -0.6; } }          // 食物：一碗面、一双筷子
      { const g = (O.case = grp()), body = mk(0x6f8f96, 0.6), dk = mk(0x3e4a50, 0.6), lt = mk(0xd9d2c0, 0.7); mesh(new THREE.BoxGeometry(0.026, 0.02, 0.01), body, g); const hd = mesh(new THREE.TorusGeometry(0.004, 0.0012, 6, 14, Math.PI), dk, g, 0, 0.01, 0); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.0025, 0.0205, 0.0105), lt, g, sx * 0.007, 0, 0); }          // 旅行：一只小行李箱
      O.list = [O.cloud, O.ball, O.phones, O.film, O.bowl, O.case]; O.mats = []; for (const g of O.list) g.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => O.mats.push(q)); });
      return O;
    };
    const tkKnight = () => {
      const g = new THREE.Group(), m = tkFg(M(0x3a3430, 0.45)), s = new THREE.Shape(), k = 1.35, P = [[-0.011, 0], [0.011, 0], [0.011, 0.014], [0.007, 0.022], [0.012, 0.032], [0.009, 0.042], [0.006, 0.038], [0.003, 0.044], [0.0, 0.039], [-0.008, 0.033], [-0.015, 0.026], [-0.014, 0.021], [-0.006, 0.022], [-0.009, 0.012]];
      P.forEach(([x, y], i) => (i ? s.lineTo(x * k, y * k + 0.008) : s.moveTo(x * k, y * k + 0.008))); s.closePath();
      const hg = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelSize: 0.0015, bevelThickness: 0.0015, bevelSegments: 2 }); hg.translate(0, 0, -0.006); mesh(hg, m, g);
      mesh(new THREE.CylinderGeometry(0.017, 0.019, 0.006, 24), m, g, 0, 0.003, 0); mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.004, 24), m, g, 0, 0.008, 0);          // 一枚国际象棋的马：圆底座、马头的侧影
      g.userData.mats = [m]; g.visible = false; TH.add(g); return g;
    };
    const tkShow = (o, k, x, y, z, s = 1, ry = 0, T = 0) => { o.visible = k > 0.005; if (!o.visible) return; const b = 0.004 * Math.sin(T * 2.2 + x * 40); o.position.set(x, y - 0.035 * (1 - k) + b * k, z); o.scale.setScalar(Math.max(0.001, s * tkSS(tkC(k)))); o.rotation.set(0, ry + 0.25 * Math.sin(T * 0.9 + x * 30), 0); };          // 浮起来：从下面升上来、慢慢晃
    const TOP = [[-0.165, 0.375], [-0.1, 0.41], [-0.038, 0.428], [0.033, 0.428], [0.11, 0.397], [0.18, 0.37]], TOPZ = 0.12;          // 六个话题在两人头顶上方排成一道弧
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), TK.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), TK.DIR); };          // 只在第一次开始读时取一次景；五段同一个取景，镜头不自己动
    // 举画时手、衣服和画纸在同一条视线上。用本场已有的可见三角面判定最前面是谁。
    const tkInstallArtPick = (pointer) => {
      const surfaces = new Map();
      for (const [key, group] of [['amy', SX.amy.root], ['board', SX.board], ['', SX.lin.root],
        ['', SX.knight], ...SX.topics.list.map((o) => ['', o])]) {
        group.traverse((m) => { if (m.isMesh) surfaces.set(m, key); });
      }
      const ordinaryDown = pointer.down;
      pointer.down = (ray, event) => {
        if (!EXP.on && S.L.wcard && ['p2', 'p3', 'p4'].includes(CUR)) {
          const hits = [];
          for (const m of surfaces.keys()) {
            if (shown(m) && m.material.visible && !m.material.transparent) THREE.Mesh.prototype.raycast.call(m, ray, hits);
          }
          const first = hits.sort((a, b) => a.distance - b.distance)[0];
          const key = first && surfaces.get(first.object);
          if (key) {
            const part = CUR === 'p2' && first.object.parent === SX.bird ? 'bird' : key;
            const names = ENTMAP[CUR].artNames[part] || [];
            const i = names.findLast((word) => startOf(word) <= OV.readT + 0.02);
            if (i != null) { if (S.mode === 'play') pause(); tapPiece(i); }
            else if (OV.tap || OV.sel) clearTap();
            return true;
          }
        }
        return ordinaryDown(ray, event);
      };
    };
    const buildMore = () => {
      frameBox('stage', -0.02, 0.17, 0.0, 0.72, 0.32, 0.62, TH); frameBox('stageC', -0.02, 0.16, 0.07, 0.72, 0.35, 0.78, TH);          // 五段共用的取景：整个活动室是一块立在书页上的台子，书在它四周
      tkMats(); const T = SX.mat;
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      SX.base = tkFloor(); place.add(SX.base);
      const room = tkRoom(); room.g.position.y = TK.FY; place.add(room.g); SX.roomParts = room.parts;          // 墙、门、窗、长桌都立在地板上
      SX.sun = glowPool(0.09, 0xffd59a, 0.32); SX.sun.scale.set(1.9, 1, 1); SX.sun.position.set(0.19, TK.FY + 0.001, -0.17); SX.sun.rotation.z = -0.25; place.add(SX.sun);          // 窗里斜照进来的一片下午的阳光
      SX.board = tkBoard(); SX.topics = tkTopics(); SX.knight = tkKnight();
      // 人：小林（深蓝校服、短发）、Amy（米白毛衣、过膝褶裙、披肩长发）；后面长桌边一对同学（环境色，淡）
      SX.lin = tkPerson(TK.H, { top: 0x2f3c5a, legs: 0x262a36, zip: 0xf1efe9, fringe: true, tuft: true, hair: 0x1c1512, hairTilt: -0.62, face: 'neutral' });
      SX.amy = tkPerson(TK.H * 0.95, { woman: true, top: 0xe9e1cf, legs: 0x3d4250, shin: 0x3d4250, skirt: 0x4f5768, collar: 0xfbfaf6, longHair: true, fringe: true, hair: 0x2b1d16, hairTilt: -0.6, face: 'smile' });
      SX.bg = [
        tkPerson(TK.H * 0.82, { env: true, top: 0x8b95a3, legs: 0x5c6270, hair: 0x8c847c, fringe: true, cup: true, face: 'smile' }),
        tkPerson(TK.H * 0.78, { env: true, woman: true, top: 0xb7b0a4, legs: 0x6d7280, skirt: 0x7a8090, pony: true, hair: 0x8c847c, cup: true, face: 'smile' }),
      ];
      SX.bgSpot = [[0.265, -0.21, 0.9], [0.35, -0.185, -2.1]];          // 窗下一对同学（拿着纸杯）在聊：不和门边的小林、两人中间的东西挤在一起
      SX.all = [SX.lin, SX.amy, ...SX.bg];
      tkInstallArtPick(SELF.pointer);
      ACT.bal.mats.push(...SX.lin.mats); ACT.chopin.mats.push(...SX.amy.mats); ACT.folk.mats.push(T.boardBack, T.boardEdge, T.paint, T.bird, ...SX.topics.mats, ...SX.knight.userData.mats);
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const tkResetPeople = () => { for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.fade = 1; } SX.board.visible = false; tkTopicsHide(); };
    const sxReset = () => { SX.on = null; SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); tkResetPeople(); SP.off.set(0.35, 1.75, 0.8); SX.vz = null; };
    const KEEP = { p1: [], p2: [], p3: [], p4: [], p5: [] };
    const sceneTo = (key) => {          // 换段：活动室一直在，新的一段从上一段停下的样子接着演
      PIECES.forEach((P, i) => { if (P.to > 0) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) { F.root.visible = false; }
      SX.keepP.to = 1; SX.on = null;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const tkFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = tkFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const tkPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };          // 每一段开头：活动室在（第 2 段起跳过去时直接在，不重新长一遍）
    const tkRoomSet = (k) => { for (const o of SX.roomParts) { const q = tkSS(tkC((k - o.userData.a) / 0.55)); o.visible = q > 0.005; o.scale.set(1, Math.max(0.001, q), 1); } };          // 后墙、门、窗、左墙、长桌依次立起来
    // ── 背景的一对同学：一个说、一个听，轮流；偶尔一起笑一下（动作小，不抢前面）
    const tkBgTick = (T, dt, laugh = 0) => {
      SX.bg.forEach((F, i) => {
        const [x, z, yaw] = SX.bgSpot[i], pair = i >> 1, me = i & 1, ph = T + pair * 1.7, turn = Math.floor(ph / 3.1) % 2 === me;
        tkStand(F, x, z, yaw, dt); poseSet(F, laugh > 0.3 ? { back: 0.4 * laugh } : turn ? { talk: 1 } : { lean: 0.15 });
        F.lookTo = 0; poseTick(F, SX.t, dt);
        if (!turn) F.neck.rotation.x += 0.06 * Math.max(0, Math.sin(ph * 4.2 + i));          // 听的那个偶尔点点头
        if (F.cup !== false && (i === 0 || i === 1)) poseArm(F, 1, tkV(0.05 * F.H, 0.2 * F.H, 0.14 * F.H), tkV(1, -1, 0), 1);          // 一只手端着纸杯
        tkFace(F, laugh > 0.3 ? 'joy' : turn ? 'smile' : 'listen', turn ? 1 : 0, T + i);
      });
    };
    // ── 画板拿在 Amy 手里的几种样子（Amy 身子里的坐标，单位是身高）：右手提着垂在身侧（画朝里）→ 提起来转过来、双手举到前面（画朝外）→ 笑的时候收回一点 → 右手一只手举着
    //    hr / hl：右手、左手握在画板的哪一点（画板自己的坐标，单位是画板宽、高）
    const BRD = { side: { c: [-0.18, -0.125, 0.055], yaw: -Math.PI / 2, pitch: 0.0, hr: [0, 0.48], hl: [0, 0.48] }, show: { c: [-0.23, 0.205, 0.16], yaw: 0.61, pitch: -0.25, hr: [-0.12, 0.45], hl: [0.48, -0.10] }, laugh: { c: [-0.24, 0.17, 0.15], yaw: 0.58, pitch: -0.15, hr: [-0.12, 0.45], hl: [0.48, -0.1] }, one: { c: [-0.245, 0.19, 0.155], yaw: 0.5, pitch: -0.23, hr: [-0.12, 0.45], hl: [0.48, 0.0] } };
    const tkBrdMix = (a, b, k) => ({ c: a.c.map((v, i) => tkL(v, b.c[i], k)), yaw: tkL(a.yaw, b.yaw, k), pitch: tkL(a.pitch, b.pitch, k), hr: a.hr.map((v, i) => tkL(v, b.hr[i], k)), hl: a.hl.map((v, i) => tkL(v, b.hl[i], k)) });
    const tkBrdAt = (T, p) => {          // 第 2 段：画板在什么样子（按朗读时间）
      if (p !== 'p2') return { st: BRD.side, both: 0 };
      let st = tkBrdMix(BRD.side, BRD.show, tkRk(T, 10.38, 11.08)); st = tkBrdMix(st, BRD.laugh, tkWin(T, 18.7, 19.0, 19.7, 20.0)); st = tkBrdMix(st, BRD.one, tkRk(T, 19.75, 20.15));
      const both = tkRk(T, 10.55, 10.95) * (1 - tkWin(T, 14.55, 14.8, 15.9, 16.15)) * (1 - tkRk(T, 19.75, 20.0));          // 左手也扶着画板的时候；说她的画（tells their hobby）、后面接着说时左手腾出来比划
      return { st, both };
    };
    const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _e1 = new THREE.Euler();
    const tkAmyArms = (F, st, both, T, eager, gest = 1) => {
      const H = F.H, c = tkV(st.c[0] * H, st.c[1] * H, st.c[2] * H), q = _q1.setFromEuler(_e1.set(st.pitch, st.yaw, 0, 'YXZ')), w = TK.BW * TK.H, h = TK.BH * TK.H;
      const hp = (u) => tkV(u[0] * w, u[1] * h, 0.004).applyQuaternion(q).add(c);
      poseArm(F, 0, hp(st.hr), tkV(-1, -1, 0.2), 1);          // 右手一直拿着画板
      poseArm(F, 1, hp(st.hl), tkV(1, -1, 0.2), both);
      const g = (1 - both) * gest; if (g > 0.001) { const sp = eager ? 9 : 5.5, a = eager ? 0.05 : 0.03; poseArm(F, 1, tkV((0.12 + 0.6 * a * Math.sin(T * sp * 0.7)) * H, (0.21 + a * Math.sin(T * sp)) * H, (0.19 + 0.02 * Math.sin(T * sp * 0.5)) * H), tkV(0.6, -1, -0.3), g); }          // 左手说话时比划：肘垂着、小臂往前伸（接着说的时候比划得更起劲）
      return { c, q };
    };
    const tkPlaceBoard = (F, c, q) => {          // 画板放到 Amy 手里：她身子里的坐标 → 台面坐标
      F.root.updateMatrixWorld(true); const B = SX.board; B.visible = F.root.visible; B.position.copy(toTH(F.spine, c.x, c.y, c.z));
      F.spine.getWorldQuaternion(_q2); TH.getWorldQuaternion(B.quaternion); B.quaternion.invert().multiply(_q2).multiply(q); B.scale.setScalar(Math.max(0.001, F.root.scale.x));
    };
    // ── 第 2 段的戏：全部按朗读时间算（停、拨、点词都对得上）
    const tkP2 = (T, dt) => {
      tkTopicsHide(); tkRoomSet(1.5); const Ln = SX.lin, Am = SX.amy, [lx, lz] = TKP.lin, [ax, az] = TKP.amy;
      // Amy：抱着画板在说 → 把画板转过来给他看，接着说她的画 → 听他问 → 笑出声 → 更起劲地接着说
      const laugh = tkWin(T, 18.75, 19.0, 20.28, 20.59), turnLook = tkWin(T, 10.38, 10.55, 11.0, 11.25), listenQ = tkWin(T, 16.15, 16.4, 18.4, 18.75);
      tkStand(Am, ax, az, tkFaceYaw(TKP.amy, TKP.lin), dt);
      poseSet(Am, { back: 0.55 * laugh, bow: 0.35 * turnLook + 0.12 * listenQ, lean: 0.12 * tkRk(T, 19.9, 20.3) });
      Am.lookTo = tkL(-0.12, 0.05, turnLook); poseTick(Am, SX.t, dt);
      Am.spine.rotation.z += 0.035 * Math.sin(T * 26) * laugh; Am.neck.rotation.x += 0.05 * Math.sin(T * 26 + 1) * laugh;          // 笑得肩膀一抖一抖
      const { st, both } = tkBrdAt(T, 'p2'), eager = T > 19.8, { c, q } = tkAmyArms(Am, st, both, T, eager);
      const talkA = T < 9.75 || (T > 10.7 && T < 16.0) || T > 19.85 ? 1 : 0;
      tkFace(Am, laugh > 0.3 ? 'joy' : listenQ > 0.5 ? 'listen' : 'smile', talkA, T);
      tkPlaceBoard(Am, c, q);
      SX.mat.bird.emissiveIntensity = 0.55 * tkWin(T, 10.9, 11.3, 12.8, 13.6) + 0.35 * tkWin(T, 16.3, 16.6, 17.8, 18.4);          // 小林看到它、指着它的时候，那只红鸟微微亮一点
      // 小林：认真听（前倾、点头）→ 眼睛一亮 → 听 → 盯着那只鸟、托着下巴想 → 指着鸟问 → 看她笑，自己也笑
      const nodA = tkWin(T, 0.95, 1.1, 2.0, 2.2), nodB = tkWin(T, 5.9, 6.0, 7.25, 7.52), nodC = tkWin(T, 8.5, 8.7, 9.9, 10.1), think = tkWin(T, 11.0, 11.4, 12.9, 13.3), point = tkWin(T, 16.2, 16.55, 17.85, 18.3);
      const lean = 0.25 + 0.4 * tkRk(T, 0.9, 1.4) + 0.25 * tkWin(T, 2.1, 2.5, 7.6, 8.2) + 0.15 * tkWin(T, 10.7, 11.2, 13.2, 13.8) + 0.2 * point - 0.3 * tkRk(T, 18.6, 19.2);
      tkStand(Ln, lx, lz, tkFaceYaw(TKP.lin, TKP.amy), dt);
      Ln.pointT = TH.worldToLocal(SX.bird.getWorldPosition(new V3())); Ln.pointI = 1;
      poseSet(Ln, { lean, bow: 0.25 * tkWin(T, 10.5, 10.9, 13.2, 13.7) + 0.15 * point, back: 0.15 * tkWin(T, 18.8, 19.1, 20.0, 20.5), up: 0.1 * tkWin(T, 2.1, 2.4, 3.6, 4.2) });
      Ln.lookTo = 0.1 + 0.15 * tkWin(T, 10.5, 10.9, 13.2, 13.7); poseTick(Ln, SX.t, dt);
      const nod = (a, t0) => a * 0.16 * Math.max(0, Math.sin((T - t0) * 9));
      Ln.neck.rotation.x += nod(nodA, 1.0) + nod(nodB, 6.0) + nod(nodC, 8.6) - 0.22 * lean + 0.2 * tkWin(T, 10.6, 11.0, 13.1, 13.6);          // 低头看画上那只鸟          // 身子前倾、头不跟着低：脸一直朝着她（也朝着我们）
      if (point > 0.001) { Ln.root.updateMatrixWorld(true); const sh = Ln.sh[1].position, b = Ln.spine.worldToLocal(SX.bird.getWorldPosition(new V3())), d = b.clone().sub(sh).normalize(); poseArm(Ln, 1, sh.clone().addScaledVector(d, 0.27 * Ln.H), tkV(1, -1, 0), point); }          // 指着那只鸟问：胳膊抬起来、肘微弯，不是直直地戳过去
      if (think > 0.001) { poseArm(Ln, 1, tkV(0.012 * Ln.H, 0.352 * Ln.H, 0.078 * Ln.H), tkV(1, -1, 0), think); poseArm(Ln, 0, tkV(0.03 * Ln.H, 0.2 * Ln.H, 0.1 * Ln.H), tkV(-1, -1, 0), think); }          // 托着下巴想：用离镜头远的那只手，不挡脸
      const lf = T < 2.15 ? 'listen' : T < 8.4 ? 'tkBright' : T < 10.8 ? 'listen' : T < 18.6 ? 'tkBright' : 'smile';
      tkFace(Ln, lf, point > 0.5 ? 1 : 0, T);
      tkBgTick(T, dt);
    };
    // ── 共用的小动作
    const tkSlump = (F, k) => { if (k <= 0.001) return; F.spine.rotation.x += 0.2 * k; F.neck.rotation.x += 0.22 * k; };          // 驼背、低头（紧张、没底气）
    const tkFidget = (F, k, T) => { if (k <= 0.001) return; const H = F.H; poseArm(F, 0, tkV(-0.012 * H, (0.13 + 0.012 * Math.sin(T * 7.5)) * H, 0.115 * H), tkV(-1, -1, 0), k); poseArm(F, 1, tkV(0.014 * H, (0.13 + 0.012 * Math.sin(T * 7.5 + 2.2)) * H, 0.115 * H), tkV(1, -1, 0), k); };          // 两只手在身前搓来搓去，手足无措
    const tkHeadScratch = (F, k, T) => { if (k <= 0.001) return; const H = F.H; poseArm(F, 1, tkV((0.05 + 0.006 * Math.sin(T * 14)) * H, 0.425 * H, -0.02 * H), tkV(1, 0.6, 0.2), k); };          // 远侧的手挠后脑勺
    const tkPointAt = (F, obj, k, reach = 0.27) => { if (k <= 0.001) return; F.root.updateMatrixWorld(true); const sh = F.sh[1].position, b = F.spine.worldToLocal(obj.getWorldPosition(new V3())), d = b.clone().sub(sh).normalize(); poseArm(F, 1, sh.clone().addScaledVector(d, reach * F.H), tkV(1, -1, 0), k); };          // 远侧的手指向一样东西（肘微弯）
    const tkTopicsHide = (but = []) => { for (const o of SX.topics.list) if (!but.includes(o)) o.visible = false; if (!but.includes(SX.knight)) SX.knight.visible = false; };
    const tkPair = (T, dt) => { const Ln = SX.lin, Am = SX.amy; tkStand(Ln, TKP.lin[0], TKP.lin[1], tkFaceYaw(TKP.lin, TKP.amy), dt); return { Ln, Am }; };
    // ── 第 1 段：小林一个人站在门边，紧张、不敢上前，看着别人聊；Amy 一个人站在窗前（a stranger）；读到 learn some more conversation skills 他深吸一口气，Here are some tips 走过去，和 Amy 面对面
    const TKD = [-0.3, -0.075];          // 门边
    const tkP1 = (T, dt) => {
      tkRoomSet(tkC(T / 1.2) * 1.5); tkTopicsHide(); const Ln = SX.lin, Am = SX.amy;
      const wk = tkC((T - 11.5) / 1.6), mv = T > 11.5 && T < 13.1, e = tkSS(wk), x = tkL(TKD[0], TKP.lin[0], e), z = tkL(TKD[1], TKP.lin[1], e);
      tkStand(Ln, x, z, tkFaceYaw(TKP.lin, TKP.amy), dt);
      const slump = 0.9 * (1 - tkRk(T, 8.9, 10.3)) + 0.25 * tkWin(T, 10.3, 10.8, 12.6, 13.3), breath = tkWin(T, 8.9, 9.4, 10.0, 10.6), fid = slump * (mv ? 0 : 1);
      poseSet(Ln, mv ? { walk: 1 } : { up: 0.35 * breath, back: 0.2 * breath });
      Ln.lookTo = T < 1.5 ? 0 : T < 2.9 ? -0.7 : T < 5.1 ? -0.2 : T < 6.3 ? 0.5 : T < 11.0 ? 0.15 : 0.25; poseTick(Ln, SX.t, dt);
      tkSlump(Ln, slump + 0.25 * tkWin(T, 6.3, 6.8, 8.4, 8.9)); tkFidget(Ln, fid, T);          // 看了她一眼又低下头（worries）
      tkFace(Ln, T < 8.9 ? 'tkNervous' : T < 12.9 ? 'listen' : 'smile');
      // Amy：一个人站着，抱着画板四处看；他走到跟前时转过来，笑
      const turn = tkRk(T, 12.3, 13.2);
      tkStand(Am, TKP.amy[0], TKP.amy[1], tkL(-0.3, tkFaceYaw(TKP.amy, TKP.lin), turn), dt); poseSet(Am, {});
      Am.lookTo = tkL(-0.05 + 0.3 * Math.sin(T * 0.45), -0.12, turn); poseTick(Am, SX.t, dt);
      const { c, q } = tkAmyArms(Am, BRD.side, 0, T, false, 0); tkFace(Am, turn > 0.6 ? 'smile' : 'neutral'); tkPlaceBoard(Am, c, q);
      tkBgTick(T, dt);
    };
    // ── 第 3 段：话题一样样浮起来 → 问了年龄体重，Amy 往后一缩 → 为一部电影差点争起来，小林停下 → 换一个话题（足球），两人又笑了
    const tkP3 = (T, dt) => {
      tkRoomSet(1.5); const { Ln, Am } = tkPair(T, dt), O = SX.topics, [ax, az] = TKP.amy;
      // 话题
      const out = 1 - tkRk(T, 8.6, 9.3);
      [4.45, 4.95, 5.75, 6.45, 7.05, 7.65].forEach((t0, i) => { const o = O.list[i], k = tkRk(T, t0, t0 + 0.5) * out; if (o === O.film && T > 13) return; if (o === O.ball && T > 13) return; tkShow(o, k, TOP[i][0], TOP[i][1], TOPZ, 1.6, 0, T); });
      const filmK = tkRk(T, 14.2, 14.8) * (1 - tkRk(T, 17.4, 18.0)), ballK = tkRk(T, 17.8, 18.4);
      if (T > 13) { tkShow(O.film, filmK, 0.0, 0.25, TOPZ, 2.0, 0, T); tkShow(O.ball, ballK, 0.0, 0.255, TOPZ, 2.0, 0, T); }
      tkTopicsHide([...O.list.filter((o) => o.visible)]);
      // 小林
      const think = tkWin(T, 1.0, 1.4, 2.4, 2.8), ask = tkWin(T, 9.9, 10.2, 11.3, 11.7), sheep = tkWin(T, 12.0, 12.4, 13.6, 14.0), likeIt = tkWin(T, 14.9, 15.2, 16.1, 16.35), argue = tkWin(T, 15.9, 16.15, 16.52, 16.97), calm = tkWin(T, 16.48, 16.85, 17.65, 18.05), pointBall = tkWin(T, 17.9, 18.3, 19.0, 19.4);
      poseSet(Ln, { lean: 0.35 * ask + 0.2 * argue + 0.15 * likeIt, ask: 0.6 * ask + 0.7 * argue, bow: 0.15 * sheep });
      Ln.lookTo = 0.1 + 0.15 * (likeIt + pointBall); poseTick(Ln, SX.t, dt);
      if (think > 0.001) { poseArm(Ln, 1, tkV(0.012 * Ln.H, 0.352 * Ln.H, 0.078 * Ln.H), tkV(1, -1, 0), think); poseArm(Ln, 0, tkV(0.03 * Ln.H, 0.2 * Ln.H, 0.1 * Ln.H), tkV(-1, -1, 0), think); Ln.neck.rotation.x -= 0.15 * think; }          // Choose：托着下巴挑一个话题
      tkHeadScratch(Ln, sheep, T); tkPointAt(Ln, O.film, likeIt); tkPointAt(Ln, O.ball, pointBall);
      if (calm > 0.001) { poseArm(Ln, 0, tkV(-0.08 * Ln.H, 0.32 * Ln.H, 0.17 * Ln.H), tkV(-1, -1, 0), calm); poseArm(Ln, 1, tkV(0.08 * Ln.H, 0.32 * Ln.H, 0.17 * Ln.H), tkV(1, -1, 0), calm); }          // don’t argue：两只手掌一摊，停下来
      Ln.neck.rotation.x += 0.12 * likeIt * Math.max(0, Math.sin(T * 9));          // 他喜欢那部电影：点头
      const lf = T < 1.0 ? 'smile' : T < 2.7 ? 'listen' : T < 8.6 ? 'smile' : T < 12.0 ? 'tkBright' : T < 14.0 ? 'tkAwk' : T < 15.9 ? 'tkBright' : T < 16.65 ? 'tkCross' : T < 17.9 ? 'listen' : 'smile';
      tkFace(Ln, lf, (T > 2.7 && T < 5.4) || ask > 0.5 || argue > 0.5 || pointBall > 0.5 ? 1 : 0, T);
      // Amy
      const recoil = tkWin(T, 10.85, 11.15, 13.5, 14.1), shake = tkWin(T, 14.9, 15.1, 16.4, 16.6), argA = tkWin(T, 15.9, 16.15, 16.52, 16.97), happy = tkWin(T, 18.5, 18.8, 19.6, 20.5);
      tkStand(Am, ax + 0.025 * recoil, az - 0.012 * recoil, tkFaceYaw(TKP.amy, TKP.lin), dt);
      poseSet(Am, { back: 0.5 * recoil + 0.25 * happy, lean: 0.2 * argA });
      Am.lookTo = -0.12 + 0.45 * recoil; poseTick(Am, SX.t, dt);
      Am.neck.rotation.y += 0.32 * shake * Math.sin(T * 13);          // 摇头：不同意
      const st = tkBrdMix(BRD.one, BRD.side, tkRk(T, 0.05, 0.75)), talkA = (T > 5.6 && T < 8.4) || argA > 0.5 || (T > 18.9);
      const { c, q } = tkAmyArms(Am, st, 0, T, argA > 0.5, talkA ? 1 : 0); tkPlaceBoard(Am, c, q);
      if (recoil > 0.001) poseArm(Am, 1, tkV(0.0, 0.25 * Am.H, 0.085 * Am.H), tkV(1, -1, 0), recoil);          // 一只手护在胸前
      tkFace(Am, recoil > 0.4 ? 'tkAwk' : (T > 14.9 && T < 16.92) ? 'tkCross' : happy > 0.4 ? 'joy' : 'smile', talkA ? 1 : 0, T);
      tkBgTick(T, dt);
    };
    // ── 第 4 段：手放在胸口（honest and sincere）→ Amy 说起国际象棋，小林不懂，挠头 → 摆摆手笑着说不太懂 → 夸她画上那只鸟，她很开心 → 假笑、竖大拇指却看着别处 → 她看出来了，脸冷下来，把画放下
    const tkP4 = (T, dt) => {
      tkRoomSet(1.5); const { Ln, Am } = tkPair(T, dt), O = SX.topics, [ax, az] = TKP.amy;
      tkShow(O.ball, 1 - tkRk(T, 0.0, 0.7), 0.0, 0.255, TOPZ, 2.0, 0, T); tkShow(SX.knight, tkRk(T, 3.3, 4.0) * (1 - tkRk(T, 6.9, 7.6)), 0.05, 0.215, TOPZ, 1.5, 0.1, T); tkTopicsHide([O.ball, SX.knight]);
      const heart = tkWin(T, 0.95, 1.3, 3.0, 3.4), puzz = tkWin(T, 3.6, 3.9, 4.9, 5.2), wave = tkWin(T, 5.0, 5.25, 6.9, 7.1), lookP = tkWin(T, 7.8, 8.2, 11.65, 12.02), point = tkWin(T, 9.5, 9.8, 11.9, 12.15), fake = tkWin(T, 12.1, 12.35, 15.6, 16.2);
      poseSet(Ln, { back: 0.15 * fake, bow: 0.2 * lookP });
      Ln.lookTo = 0.1 + 0.15 * lookP - 0.55 * fake; poseTick(Ln, SX.t, dt);
      if (heart > 0.001) poseArm(Ln, 0, tkV(-0.03 * Ln.H, 0.25 * Ln.H, 0.075 * Ln.H), tkV(-1, -1, 0), heart);          // 手放在胸口：真诚
      tkHeadScratch(Ln, puzz, T); Ln.neck.rotation.z += 0.16 * puzz;          // 不懂：歪着头挠后脑勺
      if (wave > 0.001) poseArm(Ln, 0, tkV((-0.04 + 0.035 * Math.sin(T * 11)) * Ln.H, 0.29 * Ln.H, 0.17 * Ln.H), tkV(-1, -1, 0), wave);          // 在胸前轻轻摆手：不太懂
      tkPointAt(Ln, SX.bird, point);
      if (fake > 0.001) for (const i of [0, 1]) poseArm(Ln, i, tkV((i ? 0.07 : -0.07) * Ln.H, 0.29 * Ln.H, 0.2 * Ln.H), tkV(i ? 1 : -1, -1, 0), fake);          // 假装客气：两只手竖起大拇指，脸却朝着别处
      const lf = T < 0.9 ? 'smile' : T < 3.5 ? 'tkSincere' : T < 5.0 ? 'tkPuzzled' : T < 6.8 ? 'tkSincere' : T < 12.1 ? 'tkBright' : T < 16.0 ? 'tkFake' : 'tkAwk';
      tkFace(Ln, lf, wave > 0.5 || point > 0.5 ? 1 : 0, T);
      SX.mat.bird.emissiveIntensity = 0.5 * tkWin(T, 9.8, 10.2, 11.9, 12.3);
      // Amy
      const raise = tkRk(T, 7.0, 7.9) * (1 - tkRk(T, 15.3, 16.1)), joy = tkWin(T, 10.6, 10.9, 12.02, 12.3), cool = tkRk(T, 15.0, 15.4);
      tkStand(Am, ax, az, tkFaceYaw(TKP.amy, TKP.lin), dt);
      poseSet(Am, { back: 0.2 * joy + 0.1 * cool });
      Am.lookTo = -0.12 + 0.3 * cool; poseTick(Am, SX.t, dt);
      Am.neck.rotation.x += 0.1 * wave * Math.max(0, Math.sin(T * 8));          // 他说不太懂：她点点头，没关系
      const st = tkBrdMix(BRD.side, BRD.show, raise), talkA = T > 2.7 && T < 4.5;
      const { c, q } = tkAmyArms(Am, st, tkRk(T, 7.4, 7.9) * (1 - tkRk(T, 15.3, 15.6)), T, false, talkA ? 1 : 0); tkPlaceBoard(Am, c, q);
      tkFace(Am, cool > 0.5 ? 'tkCool' : joy > 0.4 ? 'joy' : fake > 0.5 ? 'listen' : 'smile', talkA ? 1 : 0, T);
      tkBgTick(T, dt);
    };
    // ── 第 5 段：又缩成一团、手足无措（body language）→ 深吸一口气 → 站直 → 笑 → 放松（be yourself），摊开手说 → 两人轮流说，一起笑；后面的同学也在笑
    const tkP5 = (T, dt) => {
      tkRoomSet(1.5); tkTopicsHide(); const { Ln, Am } = tkPair(T, dt), [ax, az] = TKP.amy;
      const slump = tkRk(T, 0.3, 1.2) * (1 - tkRk(T, 7.9, 8.7)), fid = slump * (1 - tkRk(T, 6.5, 7.1)), breath = tkWin(T, 6.4, 6.8, 7.3, 7.8), self = tkRk(T, 10.1, 10.8), offer = tkWin(T, 11.3, 11.6, 12.6, 12.9), laugh = tkWin(T, 14.8, 15.1, 16.0, 16.4);
      const practice = tkWin(T, 12.6, 12.98, 14.05, 14.35);
      poseSet(Ln, { lean: 0.58 * practice, up: 0.3 * breath + 0.08 * tkWin(T, 8.0, 8.4, 9.2, 9.8), back: 0.15 * breath + 0.3 * laugh, ask: 0.6 * offer });
      Ln.lookTo = 0.1; poseTick(Ln, SX.t, dt);
      tkSlump(Ln, slump); tkFidget(Ln, fid, T); Ln.neck.rotation.x += 0.14 * practice * Math.max(0, Math.sin((T - 12.6) * 7)); Ln.spine.rotation.z += 0.02 * self * Math.sin(T * 1.6);          // 放松了，身子自在地晃一点
      const lf = T < 0.6 ? 'tkAwk' : T < 6.4 ? 'tkNervous' : T < 9.3 ? 'listen' : laugh > 0.4 ? 'joy' : 'smile';
      tkFace(Ln, lf, (T > 3.1 && T < 6.4) || offer > 0.5 || (T > 14.12 && T < 14.85) || (T > 16.2) ? 1 : 0, T);
      const warm = tkRk(T, 9.6, 10.4), happy = tkWin(T, 14.85, 15.15, 16.0, 16.5);
      tkStand(Am, ax, az, tkFaceYaw(TKP.amy, TKP.lin), dt); poseSet(Am, { back: 0.3 * happy });
      Am.lookTo = tkL(0.18, -0.12, tkRk(T, 1.4, 2.4)); poseTick(Am, SX.t, dt);
      const talkA = T > 12.65 && T < 14.08;
      const { c, q } = tkAmyArms(Am, BRD.side, 0, T, false, talkA ? 1 : 0); tkPlaceBoard(Am, c, q);
      tkFace(Am, T < 2.0 ? 'tkCool' : happy > 0.4 ? 'joy' : warm > 0.5 ? 'smile' : 'listen', talkA ? 1 : 0, T);
      tkBgTick(T, dt, tkWin(T, 14.9, 15.2, 16.1, 16.5));
    };
    const tkSndChat = () => {          // 第 5 段最后：屋里一阵轻松的说笑声（几个人含混的说话声，夹两声笑），响一下就停
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      const b = c.createBuffer(1, Math.ceil(c.sampleRate * 1.8), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); n.buffer = b; f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.9; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.025, t0 + 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.75); n.connect(f).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + 1.8);
      [[0.2, 220, 0.18], [0.45, 300, 0.14], [0.7, 260, 0.2], [0.95, 340, 0.12], [1.15, 240, 0.16]].forEach(([dt, fr, len]) => { const t = t0 + dt, o = c.createOscillator(), bp = c.createBiquadFilter(), gg = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(fr, t); o.frequency.linearRampToValueAtTime(fr * (0.9 + Math.random() * 0.25), t + len); bp.type = 'bandpass'; bp.frequency.value = 900 + Math.random() * 500; bp.Q.value = 4; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(0.03, t + 0.03); gg.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(bp).connect(gg).connect(SND.out); o.start(t); o.stop(t + len + 0.02); });
      [[0.55, 520], [1.0, 600]].forEach(([dt, fr]) => { for (let k = 0; k < 3; k++) { const t = t0 + dt + k * 0.11, o = c.createOscillator(), bp = c.createBiquadFilter(), gg = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(fr * (1 - k * 0.05), t); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 5; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(0.04, t + 0.015); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); o.connect(bp).connect(gg).connect(SND.out); o.start(t); o.stop(t + 0.1); } });
    };
    const PX = {
      p1: {
        anchors: { bal: () => { const p = tkTop(SX.lin, 0.11); p.y = Math.max(p.y, TK.H + TK.FY + 0.085); p.x = Math.max(p.x + 0.02, -0.17); return p; }, chopin: () => tkTop(SX.amy, 0.07), folk: () => tkTop(SX.amy, 0.07) },          // 小林在门边时短语往右挪，不钻到控制卡下面
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // 小林一个人站在门边，紧张
          { at: 3, run: () => { auto2('bal', 'nervous'); } },
          { at: 6, run: () => { look('chopin', () => tkTop(SX.amy, -0.05)); } },          // talk to someone：后面两人在聊；a stranger：窗前的 Amy
          { at: 20, run: () => { auto2('chopin', 'a stranger'); } },
          { at: 25, run: () => { auto2('bal', 'such worries'); look('bal', () => tkTop(SX.lin, -0.05)); } },
          { at: 35, run: () => { auto2('bal', 'conversation skills'); } },          // 深吸一口气
          { at: 40, run: () => { auto2('bal', 'some tips'); } },          // Here are some tips：他走过去
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.25; RIM.chopin.to = 0.25; }],
      },
      p2: {
        anchors: {
          bal: () => tkTop(SX.lin, 0.07).add(tkV(0.03, 0, 0)),          // 小林头顶上方
          chopin: () => tkTop(SX.amy, 0.07).add(tkV(0.0, 0, 0)),          // Amy 头顶上方
          folk: () => tkV(SX.board.position.x - 0.07, tkTop(SX.amy, 0.075).y, SX.board.position.z),          // 画板上方、比两人的头高一点（不压在脸上）
        },
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // Listen carefully：Amy 在说，小林前倾、点头
          { at: 1, run: () => { auto2('bal', 'Listen carefully'); } },
          { at: 4, run: () => { auto2('bal', 'show interest'); } },          // show interest：眼睛一亮
          { at: 26, run: () => { auto2('bal', 'a good listener'); } },          // If you are a good listener：条件——认真听、点头
          { at: 31, run: () => { look('folk', () => SX.board.position.clone()); } },          // you will find：结果——画板转过来，他盯着那只红鸟
          { at: 33, run: () => { auto2('folk', 'some good points'); } },
          { at: 45, run: () => { auto2('folk', 'their hobby'); } },          // tells you their hobby：她指着画说
          { at: 57, run: () => { tkSnd('laugh'); look('chopin', () => tkTop(SX.amy, -0.05)); } },          // they will surely be happy：她笑出声
          { at: 58, run: () => { auto2('chopin', 'happy to continue'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.25; RIM.chopin.to = 0.25; }, () => { RIM.folk.to = 0.3; RIM.bal.to = 0.2; }, () => { RIM.chopin.to = 0.35; }],
      },
      p3: {
        anchors: { bal: () => tkTop(SX.lin, 0.07).add(tkV(0.03, 0, 0)), chopin: () => tkTop(SX.amy, 0.07), folk: (t) => (/another/.test(t || '') ? tkV(0, 0.335, TOPZ) : tkV(0, 0.49, TOPZ)) },
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // Amy 把画板放下；Choose：小林托着下巴挑话题
          { at: 2, run: () => { auto2('folk', 'the right topic'); } },
          { at: 9, run: () => { auto2('folk', 'the best topics'); look('folk', () => tkV(0, 0.28, TOPZ)); } },          // 天气、运动、音乐、电影、食物、旅行，一样样浮起来
          { at: 23, run: () => { auto2('bal', 'impolite'); look('chopin', () => tkTop(SX.amy, -0.05)); } },          // 问了年龄、体重：她往后一缩
          { at: 34, run: () => { look('folk', () => tkV(0, 0.25, TOPZ)); } },          // 一部电影：他喜欢，她摇头
          { at: 40, run: () => { auto2('bal', 'don’t argue'); } },
          { at: 45, run: () => { auto2('folk', 'another topic'); } },          // move on to another topic：电影沉下去，足球浮上来
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.bal.to = 0.25; RIM.chopin.to = 0.25; }, () => { RIM.folk.to = 0.3; }],
      },
      p4: {
        anchors: { bal: () => tkTop(SX.lin, 0.07).add(tkV(0.1, 0.055, 0)), chopin: () => tkTop(SX.amy, 0.12).add(tkV(-0.055, 0, 0)), folk: () => tkV(SX.board.position.x - 0.07, tkTop(SX.amy, 0.075).y, SX.board.position.z) },
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // Be honest and sincere：手放在胸口
          { at: 2, run: () => { auto2('bal', 'honest and sincere'); } },
          { at: 14, run: () => { auto2('bal', '“I don’t know much about it.”'); } },          // 不懂那枚棋子：摆摆手，笑着说不太懂
          { at: 30, run: () => { look('folk', () => SX.board.position.clone()); } },
          { at: 34, run: () => { auto2('folk', 'strong points'); } },          // 夸她的画
          { at: 39, run: () => { auto2('bal', 'pretend to be nice'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // 假笑、竖大拇指，眼睛看着别处
          { at: 46, run: () => { auto2('chopin', 'find out'); look('chopin', () => tkTop(SX.amy, -0.05)); } },          // 她看出来了
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; RIM.chopin.to = 0.2; }, () => { RIM.chopin.to = 0.3; RIM.bal.to = 0.2; }],
      },
      p5: {
        anchors: { bal: () => tkTop(SX.lin, 0.07).add(tkV(0.03, 0, 0)), chopin: () => tkTop(SX.amy, 0.12).add(tkV(-0.09, 0, 0)), folk: () => tkTop(SX.amy, 0.07) },
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // 又缩成一团、手足无措
          { at: 5, run: () => { auto2('bal', 'body language'); } },
          { at: 16, run: () => { auto2('bal', 'Don’t be nervous'); } },          // 深吸一口气
          { at: 19, run: () => { auto2('bal', 'Stand up straight'); } },          // 站直、笑、放松
          { at: 24, run: () => { auto2('bal', 'be yourself'); } },
          { at: 40, run: () => { tkSndChat(); look('chopin', () => tkV(0, 0.2, 0)); } },          // 两人一起笑，后面的同学也在笑：一阵说笑声
          { at: 42, run: () => { auto2('chopin', 'much easier'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.25; RIM.chopin.to = 0.25; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = t; SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, tkSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      for (const F of SX.all) { F.fade = 1; F.root.scale.setScalar(Math.max(0.001, tkSS(SX.placeK))); }
      if (SX.on && SX.on === CUR) {
        const T = tNow(); SX.mat.bird.emissiveIntensity = 0; ({ p1: tkP1, p2: tkP2, p3: tkP3, p4: tkP4, p5: tkP5 })[CUR](T, dt);
      }
    };
    const auto2 = (ref, text) => {
      let fadeTime = 0;
      for (const phrase of GW) {
        if (phrase.tap) continue;
        phrase.out = true;
        fadeTime = Math.max(fadeTime, phrase.a / 1.8);
      }
      PH.phrase(ref, text, 'auto');
      GW[GW.length - 1].t = -fadeTime;          // 旧短语淡完再起新字，条件和结果不会叠成一行
    };
    const LESSON_VIZ = (name) => { SX.vz = name; };          // 这一课没有专门的关系效果
    const LESSON_ENTS = () => { const O = SX.topics; return {          // 画面里能点、能亮的东西
      lin: [SX.lin.root], speaker: [SX.lin.root], linhead: [SX.lin.head], posture: [SX.lin.root], amy: [SX.amy.root], owner: [SX.amy.root], board: [SX.board], bird: [SX.bird], talk: [SX.lin.root, SX.amy.root], pair: SX.bg.map((F) => F.root), bgSpeaker: [SX.bg[0].root], bgListener: [SX.bg[1].root],
      cloud: [O.cloud], ball: [O.ball], phones: [O.phones], film: [O.film], bowl: [O.bowl], case: [O.case], topics: O.list, knight: [SX.knight],
    }; };
