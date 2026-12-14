    // ── The Ugly Duckling（七下 Unit 8 Section B 1b）：一个巧思——“像不像”，开头和结尾都由水面照出来。
    //   书上一汪水一直在（整课的地面），岸、河岸、农家、湖从水里长出来、沉回去。水面是真的倒影（一台看不见的镜像相机只拍鸟和芦苇），
    //   全文三次 look like：开头水里照出五个小黄影、一个大灰影（不像）；结尾天鹅叫他看水里，倒影先变成一只白天鹅，他抬起头，自己也慢慢变白（像）。
    //   颜色：小鸭的黄是强调色；天鹅的白是全画面最亮的东西；书上的颜色：丑小鸭蓝、说他不像的红（小鸭们、别的鸟、猫和母鸡）、说他是“我们”的金（鸭妈妈、天鹅）。
    //   1 岸边的窝（窝里只剩蛋壳）；鸭妈妈在水边，六只小鸭在她身后排成一排，最后那只又大又灰；五只回头看他、笑他；鸭妈妈转身制止，游回去护在他身边
    //   2 河：一家在河里游，划水的节拍完全一样（just like）；五只回头笑他、把他挤出队伍；他难过地掉头，顺着前面的水道往下游去；苍鹭、灰雁、骨顶鸡依次转身背对他（all of them）；灰雁伸长脖子赶他
    //   3 农家：岸上长出一角屋子（地板、墙、炉子、窝箱），他是唯一走上干地的水鸟；猫和母鸡摇头；猫眯眼打呼噜，母鸡下了一个蛋，他两样都不会
    //   4 湖：天色一暗一亮（几天以后），他长大了一些、还是灰的；三只长脖子白天鹅；“看看水里”——天鹅低头点一下水面，水静下来；他低头，倒影先白；他抬头，自己也慢慢变白；停在这一刻
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.42;
    const LESSON_ACCENT = 0xf2c12e;
    const SX = { pops: new Set(), movers: [], all: [], padT: 0 };
    const dkV = (x, y, z) => new V3(x, y, z);
    const dkInk = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const dkOff = (o) => { o.traverse((m) => { m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; }); return o; };
    const dkBasic = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, toneMapped: false });
    const dkL = (a, b, k) => a + (b - a) * k;
    const WY = 0.045, RL = 3;          // 水面高度（土台从书页隆起这么高，水面在土台里）；倒影相机只看这一层
    // ── 几何：把几块小零件合成一块（静止的布景按材质合并成一个网格画）
    const dkMerge = (parts) => {
      const gs = parts.map(([g, m]) => { const q = g.index ? g.toNonIndexed() : g.clone(); if (m) q.applyMatrix4(m); q.deleteAttribute('uv'); if (!q.attributes.normal) q.computeVertexNormals(); return q; });
      let n = 0; for (const q of gs) n += q.attributes.position.count;
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
      for (const q of gs) { pos.set(q.attributes.position.array, o * 3); nor.set(q.attributes.normal.array, o * 3); o += q.attributes.position.count; q.dispose(); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); return g;
    };
    const dkMx = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().compose(dkV(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), dkV(sx, sy, sz));
    const dkRand = (s) => { let x = s * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
    // ── 一汪水：整课的地面。底下是一块从书页里隆起来的土台（有厚度，四周土坡落回书页），水面在土台里；倒影在水面自己的着色里采（不另放一层，不会和水面打架）
    const POND = { rx: 0.44, rz: 0.29 };
    const dkB = (a) => 1 + 0.05 * Math.sin(3 * a + 1.1) + 0.035 * Math.sin(5 * a + 2.3) + 0.02 * Math.sin(9 * a + 0.4);
    const dkPolar = (NR, NS, f) => {          // 极坐标网格：f(t, a) → [x, y, z]；t 从中心 0 到边 1
      const pos = [], idx = []; pos.push(...f(0, 0));
      for (let r = 1; r <= NR; r++) for (let i = 0; i < NS; i++) pos.push(...f(r / NR, (i / NS) * Math.PI * 2));
      for (let i = 0; i < NS; i++) idx.push(0, 1 + ((i + 1) % NS), 1 + i);
      for (let r = 1; r < NR; r++) for (let i = 0; i < NS; i++) { const a0 = 1 + (r - 1) * NS + i, a1 = 1 + (r - 1) * NS + ((i + 1) % NS), b0 = a0 + NS, b1 = a1 + NS; idx.push(a0, a1, b1, a0, b1, b0); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
    };
    const dkWaterTex = () => { const t = canvasTex(1024, 1024, (x, w, h) => { x.fillStyle = '#86a0b1'; x.fillRect(0, 0, w, h); const r = dkRand(3);
        for (let i = 0; i < 140; i++) { const px = r() * w, py = r() * h, l = 30 + r() * 120; x.strokeStyle = `rgba(${r() < 0.6 ? '236,243,247' : '120,142,156'},${0.18 + r() * 0.22})`; x.lineWidth = 2 + r() * 3; x.beginPath(); x.moveTo(px, py); x.bezierCurveTo(px + l * 0.3, py - 4, px + l * 0.6, py + 4, px + l, py); x.stroke();
          for (const dx of [-w, w]) { x.beginPath(); x.moveTo(px + dx, py); x.bezierCurveTo(px + dx + l * 0.3, py - 4, px + dx + l * 0.6, py + 4, px + dx + l, py); x.stroke(); } } }, [1, 1]);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    const dkPond = () => {
      const g = new THREE.Group();
      const geo = dkPolar(10, 128, (t, a) => { const b = dkB(a); return [Math.cos(a) * POND.rx * b * t, WY, Math.sin(a) * POND.rz * b * t]; });
      { const p = geo.attributes.position, uv = [], col = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z / POND.rz, x / POND.rx), t = Math.hypot(x / POND.rx, z / POND.rz) / dkB(a); uv.push(x * 1.3 + 0.5, z * 1.3 + 0.5); const s = 0.9 + 0.2 * THREE.MathUtils.smoothstep(t, 0.55, 1); col.push(s, s, s); }
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); }
      SX.waterTex = dkWaterTex();
      const wm = envM(0xffffff, 0.55, { map: SX.waterTex, vertexColors: true });
      const t0 = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); t0.needsUpdate = true;
      SX.reflU = { tRefl: { value: t0 }, uTexM: { value: new THREE.Matrix4() }, uRefOn: { value: 0 }, uRip: { value: 1 }, uTime: { value: 0 }, uDeep: { value: 0 }, uDeepC: { value: new THREE.Vector3() }, uBright: { value: 1 }, uShift: { value: 0 } };
      wm.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, SX.reflU);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uTexM;\nvarying vec4 vRefUv;\nvarying vec3 vWp;\nvarying vec2 vLp;')
          .replace('#include <project_vertex>', '#include <project_vertex>\nvRefUv = uTexM * vec4(transformed, 1.0);\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvLp = transformed.xz;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tRefl;\nuniform float uRefOn, uRip, uTime, uDeep, uBright, uShift;\nuniform vec3 uDeepC;\nvarying vec4 vRefUv;\nvarying vec3 vWp;\nvarying vec2 vLp;')
          .replace('#include <map_fragment>', ['#include <map_fragment>',
            'diffuseColor.rgb *= uBright;',
            'diffuseColor.rgb *= 1.0 - 0.38 * uDeep * (1.0 - smoothstep(0.08, 0.26, distance(vLp, uDeepC.xz)));',
            'if (uRefOn > 0.001) {',
            '  vec2 ruv = vRefUv.xy / vRefUv.w;',
            '  ruv.x += uRip * (sin(vWp.z * 150.0 + uTime * 2.3) * 0.6 + sin(vWp.x * 80.0 - uTime * 1.4) * 0.4) * 0.0035;',
            '  ruv.y += uRip * sin(vWp.x * 120.0 + uTime * 1.7) * 0.0015;',
            '  ruv.y += uShift * (1.0 - smoothstep(0.1, 0.24, distance(vLp, uDeepC.xz)));',          // 他面前那片静水里，倒影整只往前挪出来，不被他自己的身子挡住
            '  vec4 rc = texture2D(tRefl, ruv);',
            '  diffuseColor.rgb = mix(diffuseColor.rgb, rc.rgb * vec3(0.88, 0.92, 0.96), clamp(rc.a, 0.0, 1.0) * uRefOn * 0.85);',
            '}'].join('\n'));
      };
      wm.customProgramCacheKey = () => 'dkWaterRefl1'; const obc = wm.onBeforeCompile;
      wm.clone = function () { const c = THREE.MeshStandardMaterial.prototype.clone.call(this); c.onBeforeCompile = obc; c.customProgramCacheKey = () => 'dkWaterRefl1'; return c; };          // 点词时水面换成高亮的拷贝：拷贝也带着倒影
      // 前水面和后水面共用着色器与倒影坐标。两片都有自己的实际顶点范围，
      // 引擎可以在鸟群前面拾取一片开阔水面。
      const soup = geo.toNonIndexed(), indices = [[], []], pos = soup.attributes.position;
      for (let i = 0; i < pos.count; i += 3) {
        const z = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
        indices[z > 0.1 ? 0 : 1].push(i, i + 1, i + 2);
      }
      SX.waters = indices.map((ids) => {
        const patch = new THREE.BufferGeometry();
        for (const [key, attr] of Object.entries(soup.attributes)) {
          const data = new Float32Array(ids.length * attr.itemSize);
          ids.forEach((id, i) => data.set(attr.array.subarray(id * attr.itemSize, (id + 1) * attr.itemSize), i * attr.itemSize));
          patch.setAttribute(key, new THREE.BufferAttribute(data, attr.itemSize));
        }
        const water = new THREE.Mesh(patch, wm);
        water.receiveShadow = true; water.userData.noOutline = true; water.userData.noFrame = true;
        water.raycast = function (ray, hits) {
          if (CUR === 'p2' || CUR === 'p4') THREE.Mesh.prototype.raycast.call(this, ray, hits);
        };
        g.add(water); return water;
      });
      SX.water = SX.waters[0];
      soup.dispose(); geo.dispose();
      // 土台：水边一圈泥滩、岸顶一圈草，往外是土坡一直落回书页（看得出厚度，是从书里长出来的一块地）
      const C = { mud: new THREE.Color(0x8e8672), grass: new THREE.Color(0xa6ae95), soil: new THREE.Color(0xa38d6c), deep: new THREE.Color(0x7d6b54) }, cc = new THREE.Color();
      const rim = dkPolar(16, 160, (t, a) => { const b = dkB(a), rr = 0.965 + 0.33 * t, nz = 0.003 * Math.sin(a * 13 + 1) + 0.002 * Math.sin(a * 29); let y;
        if (t < 0.14) y = dkL(WY - 0.006, WY + 0.005, THREE.MathUtils.smoothstep(t, 0, 0.14)); else if (t < 0.48) y = WY + 0.005 + 0.007 * THREE.MathUtils.smoothstep(t, 0.14, 0.4) + nz; else y = (WY + 0.012 + nz) * (0.5 + 0.5 * Math.cos(Math.PI * THREE.MathUtils.smoothstep(t, 0.48, 1)));
        return [Math.cos(a) * POND.rx * b * rr, Math.max(0, y), Math.sin(a) * POND.rz * b * rr]; });
      { const ix = rim.index.array, keep = []; for (let i = 0; i < ix.length; i += 3) { if (ix[i] === 0 || ix[i + 1] === 0 || ix[i + 2] === 0) continue; keep.push(ix[i], ix[i + 1], ix[i + 2]); } rim.setIndex(keep);
        const p = rim.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i), z = p.getZ(i), a = Math.atan2(z / POND.rz, x / POND.rx), rr = Math.hypot(x / POND.rx, z / POND.rz) / dkB(a);
          if (rr < 1.01) cc.copy(C.mud); else if (y > WY + 0.004 && rr < 1.15) cc.copy(C.grass).lerp(C.mud, 0.15 * Math.sin(x * 70) * Math.sin(z * 90) + 0.1); else cc.copy(C.soil).lerp(C.deep, 1 - y / (WY + 0.012)); col.push(cc.r, cc.g, cc.b); }
        rim.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); rim.computeVertexNormals(); }
      const rm = new THREE.Mesh(rim, envM(0xffffff, 0.95, { vertexColors: true })); rm.receiveShadow = true; rm.castShadow = true; rm.raycast = () => {}; rm.userData.noFrame = true; g.add(rm);
      const wt = canvasTex(256, 256, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(120,108,88,0.55)'); gr.addColorStop(1, 'rgba(120,108,88,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
      const wash = new THREE.Mesh(new THREE.PlaneGeometry(POND.rx * 3.0, POND.rz * 3.0), new THREE.MeshBasicMaterial({ map: wt, transparent: true, depthWrite: false, toneMapped: false })); wash.rotation.x = -Math.PI / 2; wash.position.y = 0.0006; dkOff(wash); g.add(wash);          // 土台落在书页上的一圈淡影
      return g;
    };
    // 一块从水里隆起的土（岸、河岸、远岸）：边缘没进水里，中间鼓起来
    const dkMound = (cx, cz, rx, rz, h, seed, color, mud = 0x8e8672) => {          // 一块从水里隆起的土（岸、河岸、远岸）：边缘没进水里成一圈泥滩，顶上是草
      const r = (a) => 1 + 0.12 * Math.sin(a * 3 + seed) + 0.07 * Math.sin(a * 5 + seed * 2.1) + 0.04 * Math.sin(a * 11 + seed * 0.7);
      const hy = (u, x, z) => {
        const angle = Math.atan2(z / POND.rz, x / POND.rx);
        const radius = Math.hypot(x / POND.rx, z / POND.rz) / dkB(angle);
        const edge = (WY - 0.008) * (1 - THREE.MathUtils.smoothstep(radius, 1, 1.2));
        const relief = 0.003 * Math.sin(x * 60 + seed) * Math.sin(z * 50);
        return dkL(h + relief, edge, THREE.MathUtils.smoothstep(u, 0.5, 1));
      };
      const geo = dkPolar(10, 80, (t, a) => { const b = r(a), x = cx + Math.cos(a) * rx * b * t, z = cz + Math.sin(a) * rz * b * t; return [x, hy(t, x, z), z]; });
      const p = geo.attributes.position, col = [], top = new THREE.Color(color), md = new THREE.Color(mud), cc = new THREE.Color(); for (let i = 0; i < p.count; i++) { const y = p.getY(i); cc.copy(md).lerp(top, THREE.MathUtils.smoothstep(y, WY + 0.002, WY + 0.012)); col.push(cc.r, cc.g, cc.b); } geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      const m = new THREE.Mesh(geo, envM(0xffffff, 0.95, { vertexColors: true })); m.receiveShadow = true; m.castShadow = true; m.raycast = () => {}; m.userData.noFrame = true;
      m.userData.hAt = (x, z) => { const a = Math.atan2((z - cz) / rz, (x - cx) / rx), t = Math.hypot((x - cx) / rx, (z - cz) / rz) / r(a); return t >= 1 ? -1 : hy(t, x, z); };
      return m;
    };
    // 芦苇：一丛里的茎、叶合成一块，香蒲棒合成一块
    const dkReeds = (n, hgt, seed) => {
      const g = new THREE.Group(), r = dkRand(seed), stems = [], heads = [], cyl = new THREE.CylinderGeometry(0.0012, 0.0018, 1, 5), leaf = new THREE.ConeGeometry(0.0035, 1, 3), cat = new THREE.CylinderGeometry(0.0034, 0.0034, 1, 7);
      for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 0.06, z = (r() - 0.5) * 0.04, h = hgt * (0.65 + r() * 0.45), lx = (r() - 0.5) * 0.18, lz = (r() - 0.5) * 0.18;
        stems.push([cyl, dkMx(x + Math.sin(lz) * h * 0.5, h / 2, z - Math.sin(lx) * h * 0.5, lx, 0, lz, 1, h, 1)]);
        if (r() < 0.55) heads.push([cat, dkMx(x + Math.sin(lz) * h * 0.92, h * 0.86, z - Math.sin(lx) * h * 0.92, lx, 0, lz, 1, h * 0.16, 1)]);
        const la = r() * Math.PI * 2, lh = h * (0.5 + r() * 0.35), tilt = 0.25 + r() * 0.35; stems.push([leaf, dkMx(x + Math.cos(la) * Math.sin(tilt) * lh * 0.5, lh / 2, z + Math.sin(la) * Math.sin(tilt) * lh * 0.5, Math.sin(la) * tilt, 0, -Math.cos(la) * tilt, 1, lh, 0.35)]); }
      const sm = mesh(dkMerge(stems), envM(0x8d9a78, 0.9), g); sm.castShadow = true; sm.layers.enable(RL);
      if (heads.length) mesh(dkMerge(heads), envM(0x6e5a44, 0.85), g).layers.enable(RL);
      return g;
    };
    const dkTufts = (pts, seed, col = 0x8f9a7a) => { const r = dkRand(seed), parts = [], cone = new THREE.ConeGeometry(0.004, 1, 3); for (const [x, y, z] of pts) for (let k = 0; k < 6; k++) { const h = 0.012 + r() * 0.014, a = r() * 6.3, tl = 0.2 + r() * 0.4; parts.push([cone, dkMx(x + Math.cos(a) * 0.006, y + h / 2, z + Math.sin(a) * 0.006, Math.sin(a) * tl, 0, -Math.cos(a) * tl, 1, h, 1)]); } const m = new THREE.Mesh(dkMerge(parts), envM(col, 0.9)); m.raycast = () => {}; m.userData.noFrame = true; return m; };          // 岸上一簇簇草
    const dkTree = (h, seed, leaf = 0x93a084, bark = 0x7a6a58) => { const g = new THREE.Group(), r = dkRand(seed), cs = []; mesh(new THREE.CylinderGeometry(0.004, 0.007, h * 0.55, 6), envM(bark, 0.9), g, 0, h * 0.275, 0);
      for (let k = 0; k < 5; k++) { const s2 = h * (0.2 + r() * 0.1); cs.push([new THREE.IcosahedronGeometry(1, 1), dkMx((r() - 0.5) * h * 0.35, h * (0.55 + r() * 0.3), (r() - 0.5) * h * 0.2, 0, 0, 0, s2, s2 * 0.85, s2)]); } const c = mesh(dkMerge(cs), envM(leaf, 0.95), g); c.castShadow = true; return g; };          // 一棵树（树冠几团合成一块）
    const dkMistTex = () => canvasTex(256, 128, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h * 0.62, 4, w / 2, h * 0.62, w * 0.5); gr.addColorStop(0, 'rgba(248,250,251,0.95)'); gr.addColorStop(0.6, 'rgba(248,250,251,0.45)'); gr.addColorStop(1, 'rgba(248,250,251,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const dkMist = (w, h, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: SX.mistTex ??= dkMistTex(), transparent: true, opacity: op, depthWrite: false, toneMapped: false })); dkOff(m); m.userData.mist = op; return m; };          // 远处一片薄雾：远处更淡、更灰
    // ── 鸟：同一套骨架（身子、两翼、三节脖子、头、上下喙、两条腿），鸭子、小鸭、天鹅、苍鹭、灰雁、骨顶鸡只是比例和颜色不同
    const NECK = {
      duck: { rest: [0.32, -0.28, 0.06], up: [0.02, -0.02, 0], down: [0.95, 0.55, 0.35], sad: [0.95, 0.4, 0.15], fwd: [0.95, -0.25, -0.1], bow: [0.7, 0.1, 0.1], dip: [1.1, 0.6, 0.4], back: [0.1, -0.4, 0] },
      swan: { rest: [0.42, -0.9, 0.3], up: [0.1, -0.22, 0.06], down: [1.05, 0.55, 0.5], sad: [0.95, 0.25, 0.1], fwd: [0.9, -0.4, 0], bow: [0.8, -0.25, 0.25], dip: [1.2, 0.6, 0.5], back: [0.15, -0.5, 0.1] },
      heron: { rest: [0.55, -1.35, 0.75], up: [0.12, -0.25, 0.1], fwd: [0.9, -0.6, 0.2], back: [0.3, -1.1, 0.6] },
    };
    const PITCH = { down: 0.95, sad: 0.55, dip: 1.15, bow: 0.25, fwd: 0.15 };
    const dkBird = (o) => {
      const L = o.L, F = { kind: o.kind, L, st: { neck: 'rest', wing: 0, open: 0, laugh: 0, shake: 0, sad: 0, look: 0, arch: 0 }, cur: { n: [0, 0, 0], hp: 0, wing: 0, open: 0, laugh: 0, shake: 0, sad: 0, look: 0, arch: 0 }, ph: o.ph ?? 0, mats: [] };
      const mk = (c, r = 0.75, e = {}) => { const m = dkInk(M(c, r, e)); F.mats.push(m); return m; };
      const fe = (F.fe = mk(o.feather, 0.85, o.featherMap ? { map: o.featherMap } : {})), wi = o.wing != null ? mk(o.wing, 0.85) : fe, bi = (F.bi = mk(o.bill, 0.55)), ey = mk(0x18161a, 0.3), lg = mk(o.leg ?? 0x3c3a38, 0.6);
      F.root = new THREE.Group(); F.size = joint(F.root); F.bob = joint(F.size);
      const [bx, by, bz] = o.body, cy = 0.08 * L;
      const bg = new THREE.SphereGeometry(1, 26, 18); { const p = bg.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (z < 0) { y += z * z * (o.lift ?? 0.35); x *= 1 + z * 0.25; } if (z > 0.2) y += (z - 0.2) * 0.12; p.setXYZ(i, x * bx * L, y * by * L, z * bz * L); } bg.computeVertexNormals(); }
      F.body = mesh(bg, fe, F.bob, 0, cy, 0);
      if (o.tail !== false) { const t = mesh(new THREE.ConeGeometry(0.1 * L, 0.22 * L, 8), wi, F.bob, 0, cy + (0.2 + (o.lift ?? 0.35) * 0.7) * by * L, -0.9 * bz * L); t.rotation.x = -Math.PI / 2 - 0.55; t.scale.set(1.3, 1, 0.55); }
      F.wing = [-1, 1].map((s) => { const j = joint(F.bob, s * 0.82 * bx * L, cy + 0.16 * L, 0.06 * L); const w = mesh(new THREE.SphereGeometry(1, 16, 10), wi, j, 0, 0, -0.14 * L); w.scale.set(0.07 * L, 0.15 * L, 0.36 * L * (o.wingLen ?? 1)); w.rotation.x = 0.12; j.userData.s = s; return j; });
      // 脖子：三节，每节一根圆柱 + 关节处一个球；长度可以变（丑小鸭长成天鹅）
      F.nkBase = dkV(0, cy + 0.6 * by * L, 0.62 * bz * L); F.nkR = o.neckR * L; F.seg = o.neckSeg * L;
      const cg = new THREE.CylinderGeometry(1, 1.12, 1, 12); cg.translate(0, 0.5, 0); const sg = new THREE.SphereGeometry(1, 12, 10);
      F.neckParts = []; F.nk = []; F.nkM = []; let par = F.bob;
      for (let i = 0; i < 3; i++) { const j = joint(par, i ? 0 : F.nkBase.x, i ? F.seg : F.nkBase.y, i ? 0 : F.nkBase.z); const segment = joint(j); F.neckParts.push(segment); const m = mesh(cg, fe, segment); m.scale.set(F.nkR * (1 - i * 0.08), F.seg, F.nkR * (1 - i * 0.08)); const b = mesh(sg, fe, segment); b.scale.setScalar(F.nkR * (1 - i * 0.08)); F.nk.push(j); F.nkM.push(m); par = j; }
      const hr = (F.hr = o.headR * L); F.head = joint(par, 0, F.seg, 0); F.headM = mesh(new THREE.SphereGeometry(hr, 18, 14), fe, F.head, 0, hr * 0.35, hr * 0.15); F.headM.scale.set(0.92, 0.95, 1.12);
      for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(hr * 0.15, 8, 6), ey, F.headM, s * hr * 0.88, hr * 0.24, hr * 0.4); e.scale.set(0.6, 1, 1); }
      const bl = o.billLen * L, bw = o.billW ?? 0.42;
      F.billJ = joint(F.headM, 0, -0.1 * hr, 0.75 * hr); const up = mesh(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), bi, F.billJ, 0, 0, bl * 0.48); up.scale.set(bl * bw * 0.5, bl * (o.billH ?? 0.16), bl * 0.55); up.rotation.x = 0.06;
      F.jaw = joint(F.billJ, 0, -0.002 * L, 0); const lo = mesh(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), bi, F.jaw, 0, 0, bl * 0.46); lo.scale.set(bl * bw * 0.46, bl * (o.billH ?? 0.16) * 0.7, bl * 0.5);
      if (o.knob) { F.knob = mesh(new THREE.SphereGeometry(1, 10, 8), ey, F.billJ, 0, bl * 0.1, bl * 0.06); F.knob.scale.set(bl * 0.16, bl * 0.18, bl * 0.2); const mask = mesh(new THREE.SphereGeometry(1, 10, 8), ey, F.headM, 0, hr * 0.02, hr * 0.62); mask.scale.set(hr * 0.42, hr * 0.32, hr * 0.42); F.mask = mask; }
      if (o.shield) { const s = mesh(new THREE.SphereGeometry(1, 10, 8), bi, F.headM, 0, hr * 0.45, hr * 0.7); s.scale.set(hr * 0.28, hr * 0.42, hr * 0.25); }
      if (o.crest) { const c = mesh(new THREE.ConeGeometry(hr * 0.18, hr * 2.2, 5), ey, F.headM, 0, hr * 0.55, -hr * 1.1); c.rotation.x = -1.9; }
      if (o.tuft) { const tf = mesh(new THREE.ConeGeometry(hr * 0.16, hr * 0.5, 5), fe, F.headM, 0, hr * 1.02, -hr * 0.05); tf.rotation.x = -0.3; }
      const legLen = (F.legLen = (o.legLen ?? 0.26) * L), shank = new THREE.CylinderGeometry(0.018 * L, 0.014 * L, 1, 6); shank.translate(0, -0.5, 0);
      F.legs = [-1, 1].map((s) => { const j = joint(F.bob, s * 0.38 * bx * L, cy - 0.45 * by * L, 0.04 * L); const sm = mesh(shank, lg, j); sm.scale.y = legLen; const ft = mesh(new THREE.ConeGeometry(0.11 * L, 0.2 * L, 3), lg, j, 0, -legLen + 0.006 * L, 0.06 * L); ft.rotation.x = Math.PI / 2; ft.scale.set(1, 1, 0.12); return j; });
      F.footY = cy - 0.45 * by * L - legLen;          // 脚底到根的距离（负的）：走上岸时根要抬多高
      F.H = (o.H ?? 0.5) * L; F.root.visible = false; F.root.scale.setScalar(0.001); TH.add(F.root); SX.all.push(F);
      F.root.traverse((m) => { if (m.isMesh) { m.layers.enable(RL); m.raycast = THREE.Mesh.prototype.raycast; } });
      // 一圈水波：在水面上一下下推开（同一个节拍的鸟同时推开）
      F.ring = new THREE.Mesh(new THREE.RingGeometry(0.88, 1, 40), dkBasic(0xf2f6f8, 0)); F.ring.rotation.x = -Math.PI / 2; dkOff(F.ring); TH.add(F.ring); F.ring.visible = false;
      return F;
    };
    const dkFluffTex = (base, dark) => canvasTex(256, 256, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); const r = dkRand(7); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${dark},${0.08 + r() * 0.14})`; const px = r() * w, py = r() * h; x.beginPath(); x.ellipse(px, py, 2 + r() * 3, 1 + r() * 1.5, r() * 3, 0, 7); x.fill(); } });
    const dkMallardTex = () => canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#9a7a58'; x.fillRect(0, 0, w, h); const r = dkRand(11); for (let i = 0; i < 1100; i++) { const px = r() * w, py = r() * h, s = 5 + r() * 7; x.fillStyle = `rgba(62,44,30,${0.35 + r() * 0.35})`; x.beginPath(); x.ellipse(px, py, s, s * 0.55, 0, 0, Math.PI); x.fill(); x.fillStyle = 'rgba(214,190,150,0.5)'; x.beginPath(); x.ellipse(px, py - s * 0.15, s * 0.7, s * 0.2, 0, Math.PI, Math.PI * 2); x.fill(); } });
    // 猫：坐着的橘猫，眼睛能眯起来，打呼噜时身子轻轻颤
    const dkCat = () => {
      const F = { kind: 'cat', L: 0.1, st: { look: 0, shake: 0, eye: 1, purr: 0 }, cur: { look: 0, shake: 0, eye: 1, purr: 0 }, mats: [] };
      const mk = (c, r = 0.8, e = {}) => { const m = dkInk(M(c, r, e)); F.mats.push(m); return m; };
      const stripe = canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#d99a52'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(150,84,36,0.75)'; for (let i = 0; i < 9; i++) { const y = 10 + i * 13; x.beginPath(); x.moveTo(0, y); for (let k = 0; k <= 16; k++) x.lineTo((k / 16) * w, y + Math.sin(k * 1.3 + i) * 3); x.lineTo(w, y + 5); for (let k = 16; k >= 0; k--) x.lineTo((k / 16) * w, y + 5 + Math.sin(k * 1.1 + i) * 2); x.fill(); } });
      const fur = mk(0xffffff, 0.85, { map: stripe }), plain = mk(0xd99a52, 0.85), pale = mk(0xf1dcc0, 0.85), dk = mk(0x1c1714, 0.4), nose = mk(0xb4685e, 0.6);
      F.root = new THREE.Group(); F.size = joint(F.root); F.bob = joint(F.size);
      const body = mesh(lathe([[0.001, 0], [0.034, 0.003], [0.041, 0.018], [0.038, 0.04], [0.03, 0.06], [0.021, 0.072], [0.001, 0.078]], 22), fur, F.bob); body.scale.set(0.82, 1, 0.95); F.body = body;
      mesh(new THREE.SphereGeometry(0.017, 12, 10), pale, F.bob, 0, 0.05, 0.026).scale.set(1, 1.3, 0.6);
      for (const s of [-1, 1]) { const l = mesh(new THREE.CylinderGeometry(0.0065, 0.006, 0.05, 8), plain, F.bob, s * 0.012, 0.025, 0.03); l.rotation.x = 0.08; mesh(new THREE.SphereGeometry(0.0075, 8, 6), pale, F.bob, s * 0.012, 0.003, 0.034).scale.set(1, 0.6, 1.3); }
      F.tail = joint(F.bob, 0, 0.006, -0.036); { const c = new THREE.CatmullRomCurve3([dkV(0, 0, 0), dkV(0.03, 0.002, -0.006), dkV(0.048, 0.003, 0.02), dkV(0.04, 0.004, 0.046)]); mesh(new THREE.TubeGeometry(c, 16, 0.006, 7, false), plain, F.tail); }
      F.head = joint(F.bob, 0, 0.084, 0.008); const hm = (F.headM = mesh(new THREE.SphereGeometry(0.029, 18, 14), plain, F.head)); hm.scale.set(1.12, 0.95, 1);
      for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(0.0095, 0.02, 4), plain, F.head, s * 0.016, 0.022, -0.002); e.rotation.z = -s * 0.32; e.rotation.y = Math.PI / 4; const ei = mesh(new THREE.ConeGeometry(0.0055, 0.012, 4), nose, F.head, s * 0.0158, 0.0205, 0.002); ei.rotation.z = -s * 0.32; ei.rotation.y = Math.PI / 4; }
      mesh(new THREE.SphereGeometry(0.012, 10, 8), pale, F.head, 0, -0.008, 0.019).scale.set(1.3, 0.8, 0.8);
      mesh(new THREE.SphereGeometry(0.0032, 6, 5), nose, F.head, 0, -0.002, 0.027);
      F.eyes = [-1, 1].map((s) => { const e = mesh(new THREE.SphereGeometry(0.0055, 10, 8), dk, F.head, s * 0.012, 0.005, 0.0268); e.scale.set(1.15, 1, 0.5); return e; });
      F.H = 0.11; F.ring = { visible: false }; F.root.visible = false; F.root.scale.setScalar(0.001); TH.add(F.root); SX.all.push(F); return F;
    };
    // 母鸡：坐在窝箱里，下蛋时站起来一点
    const dkHen = () => {
      const F = { kind: 'hen', L: 0.1, st: { look: 0, shake: 0, lay: 0 }, cur: { look: 0, shake: 0, lay: 0 }, mats: [] };
      const mk = (c, r = 0.8, e = {}) => { const m = dkInk(M(c, r, e)); F.mats.push(m); return m; };
      const brown = mk(0xffffff, 0.85, { map: dkFluffTex('#a8643a', '70,36,18') }), dark = mk(0x5a3420, 0.85), red = mk(0xc23a2e, 0.6), beak = mk(0xe0a33a, 0.5), ey = mk(0x18161a, 0.3), lg = mk(0xd9a43a, 0.6);
      F.root = new THREE.Group(); F.size = joint(F.root); F.bob = joint(F.size);
      const b = mesh(new THREE.SphereGeometry(1, 22, 16), brown, F.bob, 0, 0.034, 0); b.scale.set(0.034, 0.03, 0.042); F.body = b;
      for (let i = 0; i < 4; i++) { const t = mesh(new THREE.SphereGeometry(1, 10, 8), dark, F.bob, (i - 1.5) * 0.006, 0.058 + i * 0.002, -0.038); t.scale.set(0.006, 0.026 - i * 0.002, 0.011); t.rotation.x = -0.5 - i * 0.08; }
      for (const s of [-1, 1]) { const w = mesh(new THREE.SphereGeometry(1, 12, 8), brown, F.bob, s * 0.028, 0.036, -0.004); w.scale.set(0.008, 0.019, 0.03); }
      F.head = joint(F.bob, 0, 0.05, 0.03); const hm = (F.headM = mesh(new THREE.SphereGeometry(0.014, 14, 12), brown, F.head, 0, 0.016, 0.006)); hm.scale.set(0.9, 1.05, 1.05);
      for (let i = 0; i < 3; i++) mesh(new THREE.SphereGeometry(0.0045 - i * 0.0006, 8, 6), red, F.head, 0, 0.031 + (i === 1 ? 0.002 : 0), 0.0 + i * 0.006);
      mesh(new THREE.SphereGeometry(0.0035, 8, 6), red, F.head, 0, 0.004, 0.017).scale.set(0.8, 1.4, 0.8);
      const bk = mesh(new THREE.ConeGeometry(0.004, 0.011, 6), beak, F.head, 0, 0.013, 0.023); bk.rotation.x = Math.PI / 2 + 0.25;
      for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.0022, 6, 5), ey, F.head, s * 0.0115, 0.02, 0.012);
      F.shanks = [-1, 1].map((s) => mesh(new THREE.CylinderGeometry(0.0025, 0.0022, 0.022, 6), lg, F.bob, s * 0.012, 0.003, 0.004));
      F.H = 0.085; F.ring = { visible: false }; F.root.visible = false; F.root.scale.setScalar(0.001); TH.add(F.root); SX.all.push(F); return F;
    };
    // ── 布景
    const dkNest = () => { const g = new THREE.Group(), st = envM(0x9c8762, 0.95), sh = M(0xece3cf, 0.6); const n = mesh(new THREE.TorusGeometry(0.036, 0.014, 8, 26), st, g, 0, 0.01, 0); n.rotation.x = Math.PI / 2; n.scale.z = 0.7; mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.008, 20), envM(0x7d6a4c, 0.95), g, 0, 0.005, 0);
      for (const [x, z, ry] of [[0.008, -0.006, 0.4], [-0.012, 0.01, 2.2], [0.046, 0.03, 1.1]]) { const e = mesh(new THREE.SphereGeometry(0.009, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), sh, g, x, 0.012, z); e.rotation.set(Math.PI * 0.9, ry, 0.3); e.scale.set(1, 1.3, 1); }
      return g; };          // 岸上的窝：小鸭已经出壳，窝里只剩蛋壳
    // 第 1 段：岸边的窝——左后方一道高出水面的草岸，泥滩没进水里；窝在岸上，一棵树、几丛芦苇；小鸭在岸边的水里
    const dkBank1 = () => { const g = new THREE.Group(); const m = dkMound(-0.24, -0.2, 0.28, 0.125, WY + 0.036, 1.3, 0xa2ad8c); g.add(m); SX.bank1 = m; const H = (x, z) => Math.max(WY, m.userData.hAt(x, z));
      const nest = (SX.nest = dkNest()); nest.position.set(-0.22, H(-0.22, -0.2) - 0.003, -0.2); nest.scale.setScalar(1.3); g.add(nest);
      g.add(dkTufts([[-0.36, 0, -0.17], [-0.12, 0, -0.22], [-0.3, 0, -0.27], [-0.05, 0, -0.17], [-0.42, 0, -0.12], [-0.17, 0, -0.13]].map(([x, , z]) => [x, H(x, z), z]), 3));
      const tr = dkTree(0.17, 7); tr.position.set(-0.35, H(-0.35, -0.27), -0.27); g.add(tr);
      for (const [x, z, n, h, s2] of [[-0.47, -0.12, 9, 0.16, 2], [-0.3, -0.31, 8, 0.15, 5], [-0.1, -0.29, 7, 0.13, 9], [0.03, -0.19, 6, 0.11, 13], [0.37, -0.2, 6, 0.12, 21]]) { const r = dkReeds(n, h, s2); r.position.set(x, x > 0.2 ? WY : H(x, z), z); g.add(r); }
      const st = []; const rr = dkRand(8); for (let i = 0; i < 7; i++) { const x = -0.42 + i * 0.07 + rr() * 0.02, z = -0.075 - rr() * 0.02; st.push([new THREE.DodecahedronGeometry(0.007 + rr() * 0.006, 0), dkMx(x, WY + 0.002, z, rr(), rr(), rr(), 1.3, 0.6, 1)]); } mesh(dkMerge(st), envM(0x9a978e, 0.9), g);          // 泥滩上几块石头
      const mi = dkMist(0.7, 0.1, 0.35); mi.position.set(0.12, WY + 0.04, -0.3); g.add(mi);          // 清晨水面上远处一层薄雾
      return g; };
    // 第 2 段：一条河——前后两道长岸夹着水道，后岸上一排树（远一点、淡一点），水和水面上的几道流纹一起往右流（往下游）
    const dkBank2 = () => { const g = new THREE.Group(); const b = dkMound(0.0, -0.33, 0.62, 0.14, WY + 0.032, 4.1, 0xa6ae92), f = dkMound(0.0, 0.335, 0.62, 0.1, WY + 0.024, 2.7, 0xa8af95); g.add(b, f);
      const Hb = (x, z) => Math.max(WY, b.userData.hAt(x, z)), Hf = (x, z) => Math.max(WY, f.userData.hAt(x, z));
      for (const [x, h, s2] of [[-0.36, 0.11, 31], [-0.14, 0.13, 33], [0.1, 0.105, 35], [0.32, 0.125, 37]]) { const t = dkTree(h, s2, 0xa7b29c, 0x8c7e6c); t.position.set(x, Hb(x, -0.29), -0.29); g.add(t); }
      g.add(dkTufts([[-0.4, 0, -0.22], [-0.2, 0, -0.23], [0.02, 0, -0.22], [0.22, 0, -0.23], [-0.3, 0, 0.27], [0.0, 0, 0.27], [0.28, 0, 0.27]].map(([x, , z]) => [x, z < 0 ? Hb(x, z) : Hf(x, z), z]), 11));
      for (const [x, z, n, h, s2] of [[-0.44, -0.18, 8, 0.15, 41], [0.44, -0.16, 6, 0.13, 43], [-0.38, 0.23, 5, 0.08, 45], [0.36, 0.24, 5, 0.08, 47]]) { const r = dkReeds(n, h, s2); r.position.set(x, z < 0 ? Hb(x, z) : Hf(x, z), z); g.add(r); }
      SX.streaks = []; const sm = new THREE.MeshBasicMaterial({ color: 0xf4f8fa, transparent: true, opacity: 0.4, depthWrite: false, toneMapped: false });
      for (let i = 0; i < 9; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(0.07 + (i % 3) * 0.03, 0.0035), sm); st.rotation.x = -Math.PI / 2; st.position.set(-0.4 + ((i * 0.37) % 0.8), WY + 0.0012, -0.13 + ((i * 0.53) % 1) * 0.27); st.userData.v = 0.035 + (i % 4) * 0.008; dkOff(st); g.add(st); SX.streaks.push(st); }          // 水面上几道往右流的纹
      const mi = dkMist(0.95, 0.09, 0.4); mi.position.set(0, WY + 0.06, -0.37); g.add(mi);
      return g; };
    // 第 3 段：离开水的一角农家——地板、后墙和小窗、砖炉（火是唯一的暖光）、炉前小毯、窝箱；右前方一道木板坡从地板下到水里
    const FARM = { x0: -0.44, x1: 0.12, z0: -0.28, z1: 0.1, y: WY + 0.022, rx1: 0.205 };
    const dkFarm = () => {
      const g = new THREE.Group();
      const sh = new THREE.Shape(), r = 0.03, { x0, x1, z0, z1 } = FARM; sh.moveTo(x0 + r, z0); sh.lineTo(x1 - r, z0); sh.quadraticCurveTo(x1, z0, x1, z0 + r); sh.lineTo(x1, z1 - r); sh.quadraticCurveTo(x1, z1, x1 - r, z1); sh.lineTo(x0 + r, z1); sh.quadraticCurveTo(x0, z1, x0, z1 - r); sh.lineTo(x0, z0 + r); sh.quadraticCurveTo(x0, z0, x0 + r, z0);
      const eg = new THREE.ExtrudeGeometry(sh, { depth: FARM.y, bevelEnabled: false, curveSegments: 6 }); eg.rotateX(Math.PI / 2); eg.translate(0, FARM.y, 0);
      const plank = canvasTex(1024, 768, (x, w, h) => { x.fillStyle = '#b89a74'; x.fillRect(0, 0, w, h); const rr = dkRand(17); for (let i = 0; i < 14; i++) { const y = (i * h) / 14; x.fillStyle = `rgba(${120 + rr() * 30},${92 + rr() * 20},${62 + rr() * 16},0.35)`; x.fillRect(0, y, w, h / 14); x.fillStyle = 'rgba(70,50,32,0.55)'; x.fillRect(0, y, w, 3); for (let k = 0; k < 3; k++) x.fillRect(rr() * w, y, 3, h / 14); } });
      const fl = new THREE.Mesh(eg, [envM(0xffffff, 0.9, { map: plank }), envM(0x8a7258, 0.9)]); fl.receiveShadow = true; fl.castShadow = true; fl.raycast = () => {}; fl.userData.noFrame = true; g.add(fl);
      { const p = eg.attributes.position, uv = eg.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - x0) / (x1 - x0), (p.getZ(i) - z0) / (z1 - z0)); }
      const ramp = mesh(new THREE.BoxGeometry(0.1, 0.006, 0.07), envM(0x9c8264, 0.9), g, (x1 + FARM.rx1) / 2 - 0.004, (FARM.y + WY) / 2 - 0.004, 0.045); ramp.rotation.z = -Math.atan2(FARM.y - WY + 0.008, FARM.rx1 - x1);
      const wallT = canvasTex(1024, 320, (x, w, h) => { x.fillStyle = '#e4ddd0'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a5440'; for (const px of [0, 0.3, 0.62, 1]) x.fillRect(px * (w - 24), 0, 24, h); x.fillRect(0, 0, w, 20); x.fillRect(0, h - 22, w, 22); x.save(); x.translate(w * 0.3, h); x.rotate(-0.62); x.fillRect(0, -9, h * 1.35, 18); x.restore(); });
      const wall = mesh(new THREE.BoxGeometry(0.56, 0.17, 0.018), [envM(0xd8d0c2, 0.9), envM(0xd8d0c2, 0.9), envM(0xd8d0c2, 0.9), envM(0xd8d0c2, 0.9), envM(0xffffff, 0.9, { map: wallT }), envM(0xd8d0c2, 0.9)], g, (x0 + x1) / 2, FARM.y + 0.085, z0 - 0.002);
      void wall;
      const win = joint(g, 0.0, FARM.y + 0.1, z0 + 0.012); mesh(new THREE.BoxGeometry(0.07, 0.06, 0.004), envM(0x9fb4c4, 0.3), win); for (const [w, h, x, y] of [[0.078, 0.008, 0, 0.034], [0.078, 0.008, 0, -0.034], [0.008, 0.07, 0.035, 0], [0.008, 0.07, -0.035, 0], [0.004, 0.06, 0, 0], [0.07, 0.004, 0, 0]]) mesh(new THREE.BoxGeometry(w, h, 0.008), envM(0x5e4a38, 0.8), win, x, y, 0.002);
      // 砖炉
      const brick = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#9a5f48'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(232,220,204,0.7)'; x.lineWidth = 4; for (let i = 0; i <= 12; i++) { const y = (i * h) / 12; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); for (let k = 0; k <= 6; k++) { const px = ((k + (i % 2) * 0.5) * w) / 6; x.beginPath(); x.moveTo(px, y); x.lineTo(px, y + h / 12); x.stroke(); } } });
      const hx = -0.36, hz = -0.225, bm = envM(0xffffff, 0.9, { map: brick });
      mesh(new THREE.BoxGeometry(0.13, 0.12, 0.08), bm, g, hx, FARM.y + 0.06, hz);
      mesh(new THREE.BoxGeometry(0.15, 0.012, 0.09), envM(0x6a5444, 0.85), g, hx, FARM.y + 0.126, hz);
      mesh(new THREE.BoxGeometry(0.04, 0.12, 0.04), bm, g, hx + 0.03, FARM.y + 0.19, hz - 0.01);
      mesh(new THREE.BoxGeometry(0.07, 0.055, 0.003), envM(0x2a201b, 0.95), g, hx, FARM.y + 0.034, hz + 0.0415);
      SX.fire = []; for (const [x, s] of [[-0.016, 0.8], [0, 1.1], [0.016, 0.75]]) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.009 * s, 0.03 * s, 7), new THREE.MeshBasicMaterial({ color: 0xffa03a, toneMapped: false })); f.position.set(hx + x, FARM.y + 0.012 + 0.015 * s, hz + 0.047); dkOff(f); g.add(f); SX.fire.push(f); }
      SX.firePool = glowPool(0.07, 0xffb35c, 0.45); SX.firePool.position.set(hx, FARM.y + 0.001, hz + 0.09); g.add(SX.firePool);
      SX.fireHalo = glowHalo(0.05, 0xffb060, 0.55); SX.fireHalo.position.set(hx, FARM.y + 0.04, hz + 0.05); g.add(SX.fireHalo);
      const rug = mesh(new THREE.CylinderGeometry(1, 1, 0.003, 36), envM(0x9b6f62, 0.95), g, -0.25, FARM.y + 0.0015, -0.075); rug.scale.set(0.095, 1, 0.065);
      // 窝箱
      const nb = joint(g, -0.06, FARM.y, -0.2), wood = envM(0x8c6a4a, 0.85); mesh(new THREE.BoxGeometry(0.09, 0.008, 0.075), wood, nb, 0, 0.004, 0); for (const [w, d, x, z] of [[0.09, 0.008, 0, -0.034], [0.09, 0.008, 0, 0.034], [0.008, 0.075, -0.041, 0], [0.008, 0.075, 0.041, 0]]) {
        const height = z > 0 ? 0.018 : 0.032;
        mesh(new THREE.BoxGeometry(w, height, d), wood, nb, x, height / 2, z);
      }
      const straw = mesh(new THREE.TorusGeometry(0.026, 0.01, 6, 20), envM(0xcdb07a, 0.95), nb, 0, 0.022, 0); straw.rotation.x = Math.PI / 2;
      nb.scale.setScalar(1.6); SX.nestBox = nb;
      return g;
    };
    const dkFarmH = (x, z) => {          // 农家地面的高度（地板、木板坡）；不在上面返回 -1
      const P = SX.pc?.farm; if (!P || !P.g.visible) return -1; const k = P.g.scale.y, sp = Math.max(1e-3, P.g.scale.x), up = (h) => WY + (h - WY) * k; x /= sp; z /= sp;
      if (x >= FARM.x0 && x <= FARM.x1 && z >= FARM.z0 && z <= FARM.z1) return up(FARM.y);
      if (x > FARM.x1 && x < FARM.rx1 && z > 0.01 && z < 0.08) return up(dkL(FARM.y, WY, (x - FARM.x1) / (FARM.rx1 - FARM.x1)));
      return -1;
    };
    // 第 4 段：开阔的湖——前后的岸都退下去，水面一直铺到远处；远岸是一道淡淡的低岸和一排很淡的树，前面一层薄雾；只在两角留几丛芦苇、几片睡莲；水面更亮
    const dkLake = () => { const g = new THREE.Group(); const far = dkMound(0.0, -0.37, 0.56, 0.075, WY + 0.016, 6.3, 0xb9c0b2, 0xa9ad9e); g.add(far);
      const cs = []; const rr = dkRand(23); for (let i = 0; i < 16; i++) { const x = -0.46 + i * 0.062 + rr() * 0.02, s2 = 0.018 + rr() * 0.016, z = -0.375 - rr() * 0.02, ground = Math.max(0, far.userData.hAt(x, z)); cs.push([new THREE.IcosahedronGeometry(1, 1), dkMx(x, ground + s2 * 0.74, z, 0, 0, 0, s2 * 1.5, s2, s2)]); } mesh(dkMerge(cs), envM(0xc6cdc3, 0.95), g);          // 远岸一排很淡的树
      const mi = dkMist(1.0, 0.1, 0.5); mi.position.set(0, WY + 0.035, -0.32); g.add(mi);
      for (const [x, z, n, h, s2] of [[-0.44, -0.12, 8, 0.15, 51], [-0.38, -0.2, 6, 0.12, 53], [0.43, -0.14, 7, 0.14, 55]]) { const r = dkReeds(n, h, s2); r.position.set(x, WY, z); g.add(r); }
      const pads = []; for (const [x, z, s2, ry] of [[-0.31, 0.1, 1, 0.3], [-0.37, 0.17, 0.8, 1.7], [0.33, 0.16, 0.9, 2.6], [0.39, 0.09, 0.7, 4.1], [-0.24, 0.2, 0.65, 5.2]]) pads.push([new THREE.CylinderGeometry(0.022, 0.022, 0.002, 18, 1, false, 0.35, Math.PI * 2 - 0.35), dkMx(x, WY + 0.002, z, 0, ry, 0, s2, 1, s2)]);
      mesh(dkMerge(pads), envM(0x7e9470, 0.85), g);
      return g; };
    // ── 倒影：一台看不见的相机在水面下照着镜像拍（只拍鸟和芦苇这一层），水面着色时按屏幕位置采回来；东西不动、镜头不动就不重拍
    const RF = { rt: null, cam: new THREE.PerspectiveCamera(), lit: false, sig: '', t: 0, n: 0, pl: new THREE.Plane(), v: new V3(), w: new V3(), nrm: new V3(0, 1, 0), m: new THREE.Matrix4(), q: new THREE.Vector4(), cp: new THREE.Vector4(), sz: new THREE.Vector2(), c0: new THREE.Color() };
    const dkReflect = (dt, dtR) => {
      const U = SX.reflU, st = globalThis.__lb?.stage, r = st?.renderer, cam = st?.camera, W = SX.water; if (FF) { SX.refDirty = true; return; } RF.n++;
      if (!r || !cam || !W || !shown(W) || RF.n < 20) { U.uRefOn.value = 0; return; }
      U.uTime.value += dtR; RF.t += dtR;
      cam.updateMatrixWorld(); const sig = cam.matrixWorld.elements.map((v) => v.toFixed(4)).join(',') + cam.projectionMatrix.elements[0].toFixed(4);
      const moving = dt > 0 || sig !== RF.sig || SX.refDirty || RF.t > 0.5 || (U.uRip.value > 0.01 && dtR > 0); if (!moving) return;
      RF.sig = sig; SX.refDirty = false; RF.t = 0;
      r.getDrawingBufferSize(RF.sz); const w = Math.max(64, Math.round(RF.sz.x * 0.5)), h = Math.max(64, Math.round(RF.sz.y * 0.5));
      if (!RF.rt) { RF.rt = new THREE.WebGLRenderTarget(w, h); U.tRefl.value = RF.rt.texture; } else if (RF.rt.width !== w || RF.rt.height !== h) RF.rt.setSize(w, h);
      let sc = TH; while (sc.parent) sc = sc.parent;
      if (!RF.lit) { RF.lit = []; sc.traverse((o) => { if (o.isLight) { o.layers.enable(RL); RF.lit.push(o); } }); }
      if (RF.lit.some((o) => o.castShadow && o.visible && !o.shadow?.map)) return;          // 某盏灯的影子图还没画出来：这一帧先不拍（不然显卡报采样器不匹配）
      // 镜像相机（和 three 的 Reflector 一样的算法）：镜头位置、朝向对水面翻过去，近裁面斜切到水面上
      W.updateMatrixWorld(); const P0 = W.localToWorld(dkV(0, WY, 0)), PM = P0, N = RF.nrm.set(0, 1, 0);
      const cp = RF.v.setFromMatrixPosition(cam.matrixWorld); if (cp.clone().sub(P0).dot(N) < 0) { U.uRefOn.value = 0; return; }
      const view = PM.clone().sub(cp).reflect(N).negate().add(PM);
      const rot = new THREE.Matrix4().extractRotation(cam.matrixWorld), look = dkV(0, 0, -1).applyMatrix4(rot).add(cp), tgt = PM.clone().sub(look).reflect(N).negate().add(PM);
      const vc = RF.cam; vc.position.copy(view); vc.up.set(0, 1, 0).applyMatrix4(rot).reflect(N); vc.lookAt(tgt); vc.far = cam.far; vc.near = cam.near; vc.updateMatrixWorld(); vc.projectionMatrix.copy(cam.projectionMatrix); vc.layers.set(RL);
      U.uTexM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse).multiply(W.matrixWorld);
      RF.pl.setFromNormalAndCoplanarPoint(N, W.localToWorld(dkV(0, WY - 0.035, 0))).applyMatrix4(vc.matrixWorldInverse); const cpl = RF.cp.set(RF.pl.normal.x, RF.pl.normal.y, RF.pl.normal.z, RF.pl.constant), pm = vc.projectionMatrix, q = RF.q;
      q.x = (Math.sign(cpl.x) + pm.elements[8]) / pm.elements[0]; q.y = (Math.sign(cpl.y) + pm.elements[9]) / pm.elements[5]; q.z = -1; q.w = (1 + pm.elements[10]) / pm.elements[14];
      cpl.multiplyScalar(2 / cpl.dot(q)); pm.elements[2] = cpl.x; pm.elements[6] = cpl.y; pm.elements[10] = cpl.z + 1 - 0.0005; pm.elements[14] = cpl.w;
      // 丑小鸭在水里的样子可以先走一步（倒影先变成天鹅）
      const ug = SX.ug, swap = ug && ug.root.visible && Math.abs(SX.ugRK - SX.ugK) > 0.002, keepR = swap ? [...ug.nk.map((j) => j.rotation.x), ug.head.rotation.x, ug.bob.rotation.x] : null;
      if (swap) { dkUgShape(SX.ugRK, true); const A = NECK.swan.rest, k = SX.ugRK; ug.nk.forEach((j, i) => { j.rotation.x = dkL(j.rotation.x, A[i], k); }); ug.head.rotation.x = -(ug.nk[0].rotation.x + ug.nk[1].rotation.x + ug.nk[2].rotation.x); ug.bob.rotation.x *= 1 - k; ug.root.updateMatrixWorld(true); }          // 水里那只是一整只昂着头的白天鹅
      const prevRT = r.getRenderTarget(), au = r.shadowMap.autoUpdate, nu = r.shadowMap.needsUpdate, bg = sc.background, ca = r.getClearAlpha(); r.getClearColor(RF.c0);
      try { sc.background = null; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; r.setRenderTarget(RF.rt); r.setClearColor(0x000000, 0); r.clear(); const onLand = ug.land && ug.root.visible;
        if (onLand) ug.root.visible = false;
        try { r.render(sc, vc); } finally { if (onLand) ug.root.visible = true; } }
      finally { r.setRenderTarget(prevRT); r.setClearColor(RF.c0, ca); r.shadowMap.autoUpdate = au; r.shadowMap.needsUpdate = nu; sc.background = bg; if (swap) { dkUgShape(SX.ugK, false); ug.nk.forEach((j, i) => { j.rotation.x = keepR[i]; }); ug.head.rotation.x = keepR[3]; ug.bob.rotation.x = keepR[4]; } }
      U.uRefOn.value = 1;
    };
    // ── 丑小鸭：灰色的小天鹅 → 白天鹅（k 0…1）：羽毛灰变白、脖子变长、头变小、喙变橙、喙基长出黑色的瘤
    const UGC = { g0: new THREE.Color(0x8b9097), g1: new THREE.Color(0xfbfaf6), b0: new THREE.Color(0x4a4a4e), b1: new THREE.Color(0xe8812e), tmp: new THREE.Color() };
    const dkUgShape = (k, forRefl) => {
      const F = SX.ug; if (!F) return; const L = F.L, seg = dkL(0.075, 0.165, k) * L, hs = dkL(1.75, 1, k);
      for (let i = 0; i < 3; i++) { F.nkM[i].scale.y = seg; if (i) F.nk[i].position.y = seg; } F.head.position.y = seg; F.headM.scale.set(0.92 * hs, 0.95 * hs, 1.12 * hs); F.knob.scale.setScalar(Math.max(0.001, k)).multiply(dkV(0.16, 0.18, 0.2)).multiplyScalar(F.billLen); F.mask.visible = k > 0.4;
      const fc = UGC.tmp.copy(UGC.g0).lerp(UGC.g1, k); F.fe.color.copy(fc); if (!forRefl) F.fe.userData.base.copy(fc);
      const bc = UGC.tmp.copy(UGC.b0).lerp(UGC.b1, k); F.bi.color.copy(bc); if (!forRefl) F.bi.userData.base.copy(bc);
      F.fe.emissive.setRGB(1, 1, 1); F.fe.emissiveIntensity = forRefl ? 0 : 0.16 * SX.glowK;
    };
    // ── 人物进出、走、游
    const dkIn = (F, d = 0) => { F.root.visible = true; F.root.scale.setScalar(0.001); F.pop = { t: -d / 0.5, out: false }; SX.pops.add(F); };
    const dkOut = (F, d = 0) => { if (!F.root.visible) { F.pop = null; return; } F.pop = { t: -d / 0.45, out: true }; F.mv = null; SX.pops.add(F); };
    const dkFace = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.yaw = null; };
    const dkTurn = (F, x, z) => { F.yaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };
    const dkYaw = (F, a) => { F.yaw = a; };
    const dkPut = (F, x, z, face, d = 0) => { F.root.position.x = x; F.root.position.z = z; F.mv = null; if (face) (F.root.visible && !F.pop?.out ? dkTurn : dkFace)(F, face[0], face[1]); if (!F.root.visible || F.pop?.out) dkIn(F, d); };
    const dkGo = (F, pts, dur, d = 0, o = {}) => {          // 沿一串点游（或走）过去，到了以后转向
      const P = [dkV(F.root.position.x, 0, F.root.position.z), ...pts.map(([x, z]) => dkV(x, 0, z))], cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + P[i].distanceTo(P[i - 1]));
      F.root.visible = true; F.mv = { P, cum, L: cum[cum.length - 1] || 1e-6, t: -d / dur, dur, ...o }; if (!SX.movers.includes(F)) SX.movers.push(F);
    };
    const dkPose = (F, o) => { Object.assign(F.st, { neck: 'rest', wing: 0, open: 0, laugh: 0, shake: 0, sad: 0, look: 0, arch: 0, tilt: 0, hope: 0 }, o); };
    const dkSet = (F, o) => { Object.assign(F.st, o); };
    // ── 声音：小鸭的笑（几声尖细的啾啾）、猫打呼噜（低低的颤音）、灰雁嘶嘶
    const dkSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      if (kind === 'peep') { for (let i = 0; i < 6; i++) { const o = c.createOscillator(), g = c.createGain(), t = t0 + i * 0.13 + (i % 2) * 0.04, f = 2500 + (i * 397) % 700; o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.08); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.018, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); o.connect(g).connect(SND.out); o.start(t); o.stop(t + 0.1); } }
      else if (kind === 'purr' || kind === 'hiss') {
        const len = kind === 'purr' ? 1.8 : 0.7, n = Math.floor(c.sampleRate * len), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let last = 0; for (let i = 0; i < n; i++) { const wn = Math.random() * 2 - 1; last = kind === 'purr' ? (last + 0.04 * wn) / 1.04 : wn; d[i] = last * (kind === 'purr' ? 3.2 : 0.4); }
        const s = c.createBufferSource(); s.buffer = b; const fl = c.createBiquadFilter(); fl.type = kind === 'purr' ? 'lowpass' : 'bandpass'; fl.frequency.value = kind === 'purr' ? 420 : 3200; const g = c.createGain(), am = c.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(kind === 'purr' ? 0.07 : 0.025, t0 + 0.15); g.gain.setValueAtTime(kind === 'purr' ? 0.07 : 0.025, t0 + len - 0.3); g.gain.linearRampToValueAtTime(0.0001, t0 + len);
        if (kind === 'purr') { const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 24; lg.gain.value = 0.5; am.gain.value = 0.5; lfo.connect(lg).connect(am.gain); lfo.start(t0); lfo.stop(t0 + len); }
        s.connect(fl).connect(am).connect(g).connect(SND.out); s.start(t0); s.stop(t0 + len);
      }
    };
    // ── 取景（四段同一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', -0.05, 0.12, 0.0, 0.96, 0.24, 0.6, TH); frameBox('stageC', -0.05, 0.12, 0.08, 0.96, 0.26, 0.76, TH);          // 左边让出控制卡的位置
      const CH = ACT.chopin.mats, BA = ACT.bal.mats, FO = ACT.folk.mats, pc = (SX.pc = {});
      pc.pond = piece(dkPond(), 0, 0, false);
      pc.bank1 = piece(dkBank1(), 0, 0, false);
      pc.bank2 = piece(dkBank2(), 0, 0, false);
      pc.farm = piece(dkFarm(), 0, 0, false);
      pc.lake = piece(dkLake(), 0, 0, false);
      for (const P of [pc.farm, pc.lake]) { P.g.position.y = WY; for (const c of P.g.children) c.position.y -= WY; P.spread = true; }          // 农家、湖从水面往上长、从中间往外铺开（不然平的地板会一下子从水里冒出来）
      // 鸟
      const yel = dkFluffTex('#f2c12e', '196,140,20');
      SX.mother = dkBird({ kind: 'duck', L: 0.15, feather: 0xffffff, featherMap: dkMallardTex(), wing: 0x8a6a4a, bill: 0xd9893a, leg: 0xd9893a, body: [0.3, 0.27, 0.47], neckR: 0.1, neckSeg: 0.085, headR: 0.15, billLen: 0.24, H: 0.62 });
      SX.five = [0, 1, 2, 3, 4].map(() => dkBird({ kind: 'duck', L: 0.07, feather: 0xffffff, featherMap: yel, bill: 0xd9893a, leg: 0xd9893a, body: [0.36, 0.34, 0.44], neckR: 0.15, neckSeg: 0.055, headR: 0.24, billLen: 0.2, billW: 0.5, tuft: true, lift: 0.2, H: 0.75 }));
      SX.ug = dkBird({ kind: 'swan', L: 0.13, feather: 0x8b9097, bill: 0x4a4a4e, leg: 0x4a4a4e, body: [0.3, 0.28, 0.47], neckR: 0.1, neckSeg: 0.075, headR: 0.12, billLen: 0.2, billW: 0.46, knob: true, tuft: true, lift: 0.28, H: 0.7 });
      SX.ug.billLen = 0.2 * 0.13;
      SX.swans = [0, 1, 2].map((i) => dkBird({ kind: 'swan', L: 0.18, feather: 0xfbfaf6, bill: 0xe8812e, leg: 0x3a3a3c, body: [0.26, 0.25, 0.47], neckR: 0.06, neckSeg: 0.165, headR: 0.1, billLen: 0.2, billW: 0.42, knob: true, lift: 0.5, wingLen: 1.0, H: 0.9, ph: i * 1.7 }));
      for (const F of SX.swans) { F.fe.emissive.setRGB(1, 1, 1); F.fe.emissiveIntensity = 0; }
      SX.heron = dkBird({ kind: 'heron', L: 0.16, feather: 0x9aa0a6, wing: 0x6f767e, bill: 0xd8b04a, leg: 0x8a7a5a, body: [0.26, 0.24, 0.48], neckR: 0.045, neckSeg: 0.17, headR: 0.085, billLen: 0.42, billW: 0.3, billH: 0.12, crest: true, legLen: 1.0, lift: 0.1, H: 1.4 });
      SX.goose = dkBird({ kind: 'duck', L: 0.16, feather: 0x8e8478, wing: 0x6c6258, bill: 0xe08a42, leg: 0xe08a42, body: [0.31, 0.28, 0.48], neckR: 0.075, neckSeg: 0.12, headR: 0.12, billLen: 0.24, H: 0.75 });
      SX.coot = dkBird({ kind: 'duck', L: 0.09, feather: 0x26262a, bill: 0xf0eee6, leg: 0x6a8a5a, body: [0.34, 0.32, 0.46], neckR: 0.11, neckSeg: 0.06, headR: 0.17, billLen: 0.16, shield: true, H: 0.6 });
      SX.birds = [SX.heron, SX.goose, SX.coot];
      SX.cat = dkCat(); SX.hen = dkHen(); SX.cat.size.scale.setScalar(1.6); SX.cat.H *= 1.6; SX.hen.size.scale.setScalar(1.45); SX.hen.H *= 1.45;
      SX.egg = new THREE.Group(); SX.eggM = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), dkInk(M(0xf2dfc1, 0.5))); SX.eggM.scale.set(0.0125, 0.016, 0.0125); SX.eggM.castShadow = true; SX.egg.add(SX.eggM); SX.egg.visible = false; SX.nestBox.add(SX.egg); SX.egg.position.set(0.008, 0.034, 0.014);
      for (const F of SX.all) F.root.traverse((m) => { if (m.isMesh) m.raycast = THREE.Mesh.prototype.raycast; });
      // 颜色槽：bal = 丑小鸭；folk = 说他不像、不要他的；chopin = 说他是“我们”的
      BA.push(...SX.ug.mats); FO.push(...SX.five.flatMap((F) => F.mats), ...SX.birds.flatMap((F) => F.mats), ...SX.cat.mats, ...SX.hen.mats, SX.eggM.material); CH.push(...SX.mother.mats, ...SX.swans.flatMap((F) => F.mats));
      SX.family = [SX.mother, ...SX.five, SX.ug]; SX.mother.ph0 = 0.9; SX.five.forEach((D, i) => { D.ph0 = 0.4 + i * 1.3; }); SX.ug.ph0 = 2.3;
      SX.dipRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 48), dkBasic(0xf4f8fa, 0)); SX.dipRing.rotation.x = -Math.PI / 2; dkOff(SX.dipRing); SX.dipRing.visible = false; TH.add(SX.dipRing);
      dkUgShape(0, false);
    };
    const ensurePaper = () => {};
    const dkReset = () => {
      Object.assign(SX, { swanNamed: false, waterNamed: false, fiveNamed: false, syncK: 0, syncTo: 0, mirK: 0, mirTo: 0, brightTo: 1, deepTo: 0, ugK: 0, ugTo: 0, ugRK: 0, ugRTo: 0, ugS: 1, ugSTo: 1, glowK: 0, glowTo: 0, flow: 0, flowTo: 0, ripTo: 1, eggK: 0, eggTo: 0, padT: 0, refDirty: true, vz: null, dipT: -1, dipAt: null, purrOn: false });
      SX.reflU.uRip.value = 1; SX.reflU.uDeep.value = 0; SX.reflU.uBright.value = 1; SX.reflU.uShift.value = 0; SX.egg.visible = false; SX.ug.size.scale.setScalar(1); dkUgShape(0, false);
    };
    const sxReset = () => {          // 从头读：鸟和猫、母鸡都收起来
      for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pop = null; F.mv = null; F.yaw = null; F.land = false; dkPose(F, {}); F.st.eye = 1; F.st.purr = 0; F.st.lay = 0; F.swim = false; F.wade = false; F.hop = null; F.turnAt = null; F.shakeAt = null; F.walking = false; F.ring.visible = false; }
      SX.pops.clear(); SX.movers.length = 0; dkReset(); SX.on = CUR;
      MEL.sTo = 0; MEL.aTo = 0; OBJ.plTo = 0;
    };
    const KEEP = { p1: ['pond'], p2: ['pond'], p3: ['pond'], p4: ['pond'] };
    const sceneTo = (key) => {          // 换段：水一直在；用不着的岸、屋子依次沉回去；用不着的动物一个个退场，丑小鸭留着接着演
      const pc = SX.pc, keep = new Set((KEEP[key] || []).map((k) => pc[k]));
      PIECES.forEach((P, i) => { if (!keep.has(P) && P.to > 0) sink(P, (i % 5) * 0.08); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) F.root.visible = false;
      const prev = SX.on, fwd = !!prev && +key.slice(1) === +prev.slice(1) + 1; SX.on = key;          // 顺着往下读：丑小鸭留着接着演；跳着读、往回读：他也先退场，下一段开头重新出来
      const stay = new Set(fwd ? [SX.ug, ...(key === 'p2' ? SX.family : [])] : []);
      { let n = 0; for (const F of SX.all) { if (stay.has(F)) continue; if (F.root.visible) dkOut(F, Math.min(0.5, 0.08 * n++)); else dkOut(F); } }
      Object.assign(SX, { vz: null, flowTo: 0 });
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const dkFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = dkFol(fn); SP.angTo = o.ang ?? 0.3; SP.Ito = 0.55 * (o.I ?? 0.8); };          // 一束淡淡的暖光跟着这一刻的主角
    const dkTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * (F.size?.scale.x ?? 1) + dy, 0);
    const dkMid = (F) => toTH(F.root, 0, F.H * 0.5 * (F.size?.scale.x ?? 1), 0);
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那只鸟身上升起来
    const dkStart = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; };
    const dkCenter = (Fs) => { const v = dkV(0, 0, 0); let n = 0; for (const F of Fs) if (F.root.visible) { v.add(dkTop(F, 0)); n++; } return n ? v.multiplyScalar(1 / n) : dkV(0, 0.1, 0); };
    // 第 1 段：一排（鸭妈妈领头，五只黄的，最后那只大灰的）
    const ROW1P = [[0.29, 0.03], [0.17, 0.06], [0.085, 0.035], [-0.005, 0.07], [-0.09, 0.045], [-0.175, 0.08], [-0.3, 0.075]], ROW1 = { z: 0.06, x: ROW1P.map((q) => q[0]) };          // 跟着鸭妈妈的一串：间距、前后、朝向都有一点变化，大灰鸭在最后
    const ROW2 = { z: -0.1, x: [0.12, 0.0, -0.085, -0.17, -0.255, -0.34] }, UG2 = [-0.25, 0.0];
    const BIRD2 = { heron: [0.39, -0.09], goose: [0.33, 0.02], coot: [0.32, 0.12] };
    const SW4 = [[-0.125, -0.07], [-0.29, 0.01], [-0.15, -0.215]], UG4 = [0.19, 0.025];
    const PX = {
      p1: {
        anchors: { bal: () => dkTop(SX.ug, 0.05), folk: () => dkCenter(SX.five).add(dkV(0, 0.095, 0)), chopin: () => dkTop(SX.mother, 0.05) },
        beats: [
          { at: 0, run: () => { dkStart(); dkReset(); mood('day'); rise(SX.pc.pond, 0); rise(SX.pc.bank1, 0.25); look('chopin', () => dkV(-0.26, 0.04, -0.16), { ang: 0.5, I: 0.5 }); } },          // Once upon a time：一汪水从书上铺开，岸、芦苇、窝长出来（窝里只剩蛋壳）
          { at: 6, run: () => { const F = SX.mother; dkPut(F, ROW1P[0][0], ROW1P[0][1], [-1, 0.33]); dkPose(F, {}); F.swim = true; look('chopin', () => dkMid(F), { ang: 0.22, I: 0.9 }); } },          // a mother duck：鸭妈妈在水边，回头看着岸上的窝
          { at: 7, run: () => auto2('chopin', 'a mother duck') },
          { at: 11, run: () => { const F = SX.mother; dkTurn(F, 1, 0.0); SX.five.forEach((D, i) => { const [x, z] = ROW1P[i + 1], [fx, fz] = ROW1P[i]; dkPut(D, x, z, [fx, fz], 0.08 + i * 0.11); dkPose(D, { look: [0, 0.3, 0, -0.25, 0.12][i] }); D.swim = true; }); dkPut(SX.ug, ROW1P[6][0], ROW1P[6][1], [ROW1P[5][0], ROW1P[5][1]], 0.66); dkPose(SX.ug, {}); SX.ug.swim = true; look('bal', () => dkV(-0.02, 0.05, ROW1.z), { ang: 0.55, I: 0.7 }); } },          // six little ducklings：六只小鸭一只接一只出现在她身后，排成一排
          { at: 14, run: () => { SX.five.forEach((D, i) => { D.hop = 0.18 * i; }); look('folk', () => dkCenter(SX.five), { ang: 0.4, I: 0.8 }); } },          // Five of the ducklings：五只黄的一只接一只抖一下（数出五只）
          { at: 19, run: () => auto2('folk', 'small and yellow') },
          { at: 22, run: () => { look('bal', () => dkMid(SX.ug), { ang: 0.2, I: 0.95 }); } },          // but the last duckling：队尾那只又大又灰
          { at: 24, run: () => { SX.ug.hop = 0; } },
          { at: 27, run: () => auto2('bal', 'big and grey') },
          { at: 30, run: () => { SX.ripTo = 0; SX.five.forEach((D, i) => { dkSet(D, { look: 0, neck: 'rest' }); dkTurn(D, ROW1P[6][0], ROW1P[6][1]); }); look('folk', () => dkCenter(SX.five), { ang: 0.45, I: 0.8 }); } },          // He doesn’t look like us：水静下来，五只回头看他；水里五个小黄影、一个大灰影
          { at: 32, run: () => auto2('folk', 'doesn’t look like us') },
          { at: 35, run: () => { SX.five.forEach((D) => dkSet(D, { open: 1 })); dkSnd('peep'); dkSet(SX.ug, { neck: 'sad', sad: 1 }); } },          // What an ugly duckling!：五只开口评价，他低下头
          { at: 41, run: () => { SX.fiveNamed = true; look('folk', () => dkCenter(SX.five), { ang: 0.45, I: 0.85 }); } },
          { at: 43, run: () => { SX.ripTo = 1; SX.five.forEach((D) => dkSet(D, { laugh: 0, open: 0 })); const F = SX.mother; dkTurn(F, ROW1P[3][0], ROW1P[3][1]); dkSet(F, { neck: 'fwd', wing: 0.6, open: 1 }); look('chopin', () => dkMid(F), { ang: 0.25, I: 0.95 }); } },          // That’s not nice!：鸭妈妈转过身，张开翅膀制止它们
          { at: 46, run: () => { SX.five.forEach((D) => { dkSet(D, { neck: 'sad' }); }); } },          // said Mother Duck：五只缩回脖子
          { at: 49, run: () => { const F = SX.mother; dkSet(F, { wing: 0, open: 0, neck: 'rest' }); dkGo(F, [[0.27, -0.03], [-0.1, -0.03], [ROW1P[6][0] + 0.02, -0.025]], 1.5, 0, { face: [ROW1P[6][0] + 0.3, ROW1P[6][1]], then: (G2) => dkSet(G2, { wing: 0.35, neck: 'bow' }) }); SX.five.forEach((D) => dkSet(D, { neck: 'rest' })); look('chopin', () => dkMid(SX.ug), { ang: 0.3, I: 0.9 }); } },          // He’s still a duck like us!：她游回队尾，贴在他身边，翅膀护着他
          { at: 52, run: () => { auto2('chopin', 'still a duck like us'); dkSet(SX.ug, { neck: 'rest', sad: 0 }); } },
        ],
        tableau: Array(7).fill(() => {}),
      },
      p2: {
        anchors: { bal: (text) => text?.startsWith('search') ? dkV(0.14, 0.10, 0.22) : dkTop(SX.ug, 0.05), folk: (t) => (/ugly too/.test(t || '') ? dkCenter(SX.birds).add(dkV(-0.095, 0.102, 0)) : dkCenter(SX.five).add(dkV(0, 0.06, 0))) },
        beats: [
          { at: 0, run: () => { dkStart(); dkReset(); mood('day'); rise(SX.pc.pond, 0); rise(SX.pc.bank2, 0.15); SX.flowTo = 1; SX.ripTo = 1;
              SX.family.forEach((D, i) => { const [x, z] = D === SX.ug ? UG2 : [ROW2.x[i], ROW2.z]; D.swim = true; D.land = false; dkPose(D, {}); if (D.root.visible && !D.pop?.out) { if (D === SX.mother) dkGo(D, [[D.root.position.x + 0.08, -0.18], [0.04, -0.175], [x, z]], 1.7, 0, { face: [1, z] }); else dkGo(D, [[x, z]], 1.3, D === SX.ug ? 0.75 : 0.35 + 0.05 * i, { face: [1, z] }); } else dkPut(D, x, z, [1, z], 0.06 * i); });          // 鸭妈妈从后面绕到前头，小鸭跟上，谁也不穿过谁          // 他游在队尾旁边，和大家一样划
              look('bal', () => dkCenter(SX.family), { ang: 0.6, I: 0.6 }); } },          // At the river：岸沉下去，两道河岸长出来，水流起来；一家在河里排好队
          { at: 6, run: () => { look('bal', () => dkMid(SX.ug), { ang: 0.22, I: 0.9 }); } },          // swam well：他和大家一起划水
          { at: 7, run: () => auto2('bal', 'swam well') },
          { at: 8, run: () => { SX.syncTo = 1; look('folk', () => dkCenter(SX.family), { ang: 0.6, I: 0.75 }); } },          // just like all the other ducklings：一样的节拍、一样的水波
          { at: 14, run: () => { SX.five.forEach((D) => dkTurn(D, SX.ug.root.position.x, SX.ug.root.position.z)); look('folk', () => dkCenter(SX.five), { ang: 0.45, I: 0.85 }); } },          // But the other ducklings：五只转过来对着他
          { at: 19, run: () => { SX.five.forEach((D) => dkSet(D, { laugh: 1, open: 1 })); dkSnd('peep'); } },          // laughed at him
          { at: 20, run: () => auto2('folk', 'laughed at him') },
          { at: 23, run: () => { const D = SX.five[4], U = SX.ug; dkSet(D, { laugh: 0, open: 1, neck: 'fwd' }); dkGo(D, [[UG2[0] - 0.005, UG2[1] - 0.045]], 0.6, 0, { face: [UG2[0], UG2[1] + 0.2] }); dkGo(U, [[UG2[0] - 0.05, UG2[1] + 0.09]], 0.9, 0.25, { face: [-0.2, 0.4] }); SX.five.slice(0, 4).forEach((D2) => dkSet(D2, { laugh: 0, open: 0, neck: 'fwd' })); look('bal', () => dkMid(U), { ang: 0.3, I: 0.9 }); } },          // told him to go away：最后一只黄的冲过来，把他挤出队伍
          { at: 26, run: () => auto2('folk', 'to go away') },
          { at: 28, run: () => { const U = SX.ug; dkSet(U, { neck: 'sad', sad: 1 }); SX.five.forEach((D) => dkSet(D, { open: 0, neck: 'rest' })); dkGo(SX.five[4], [[ROW2.x[5], ROW2.z]], 0.9, 0.3, { face: [1, ROW2.z] }); look('bal', () => dkMid(U), { ang: 0.2, I: 1.0 }); } },          // It made the poor duckling very sad：他垂下头
          { at: 35, run: () => { const U = SX.ug; dkTurn(U, 1, 0.12); dkGo(U, [[-0.22, 0.12], [-0.05, 0.13], [0.03, 0.13]], 3.6, 0.35, { face: [1, 0.13] }); } },          // so he decided to search for a new home：难过推着他掉头，沿着前面的水道往下游去
          { at: 39, run: () => auto2('bal', 'search for a new home') },
          { at: 45, run: () => { const [h, g, c] = SX.birds; dkPut(h, ...BIRD2.heron, [0.1, 0.1]); dkPose(h, {}); h.wade = true; dkPut(g, ...BIRD2.goose, [0.1, 0.15], 0.25); dkPose(g, {}); g.swim = true; dkPut(c, ...BIRD2.coot, [0.1, 0.15], 0.5); dkPose(c, {}); c.swim = true; look('folk', () => dkCenter(SX.birds), { ang: 0.5, I: 0.8 }); } },          // He met many other birds：苍鹭、灰雁、骨顶鸡一只接一只出现在他前面
          { at: 50, run: () => { SX.birds.forEach((B, i) => { B.turnAt = 0.45 * i; }); } },          // but all of them：一只接一只转身，背对着他
          { at: 57, run: () => auto2('folk', 'ugly too') },
          { at: 59, run: () => { const g = SX.goose, U = SX.ug; dkTurn(g, U.root.position.x, U.root.position.z); dkSet(g, { neck: 'fwd', open: 1, wing: 0.5 }); dkGo(g, [[0.22, 0.07]], 0.7, 0.15, { face: [0.0, 0.13] }); dkSnd('hiss'); dkSet(SX.heron, { wing: 0.5 }); dkGo(U, [[-0.03, 0.15]], 1.2, 0.4, { face: [0.4, 0.3] }); look('bal', () => dkMid(U), { ang: 0.3, I: 0.85 }); } },          // They did not want him to live with them：灰雁伸着脖子赶他，他退开
          { at: 64, run: () => { dkSet(SX.ug, { neck: 'sad', sad: 1 }); } },
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}, () => {}],
      },
      p3: {
        anchors: { bal: () => dkTop(SX.ug, 0.05), folk: (t) => (/purr/.test(t || '') ? dkV(-0.12, 0.3, -0.24) : dkV(-0.15, 0.29, -0.24)) },
        beats: [
          { at: 0, run: () => { dkStart(); dkReset(); mood('day'); rise(SX.pc.pond, 0); rise(SX.pc.farm, 0.2); SX.ripTo = 1; const U = SX.ug; U.swim = true; U.land = false; dkPose(U, { neck: 'sad', sad: 0.6 }); if (!U.root.visible || U.pop?.out) dkPut(U, -0.03, 0.15, [0.4, 0.3]); look('bal', () => dkMid(U), { ang: 0.3, I: 0.8 }); } },          // One day：岸上长出一角农家
          { at: 2, run: () => { const U = SX.ug; dkPose(U, {}); dkGo(U, [[0.15, 0.16], [0.26, 0.08], [0.215, 0.045], [0.06, 0.045], [0.03, 0.0]], 2.3, 0.1, { face: [-0.3, -0.1] }); } },          // the duckling met：他从水里走上木板坡，走到地板上
          { at: 5, run: () => { const F = SX.cat; dkPut(F, -0.26, -0.07, [0.02, 0.5]); F.st.eye = 1; look('folk', () => dkMid(F), { ang: 0.2, I: 0.9 }); } },          // a cat：炉前小毯上坐着一只猫
          { at: 8, run: () => { const F = SX.hen; dkPut(F, -0.06, -0.2, [0.25, 0.55]); look('folk', () => dkMid(F), { ang: 0.2, I: 0.9 }); } },          // and a hen：窝箱里坐着一只母鸡
          { at: 9, run: () => auto2('folk', 'a cat and a hen') },
          { at: 10, run: () => { const U = SX.ug; dkGo(U, [[0.06, -0.04]], 0.6, 0, { face: [-0.3, 0.0] }); dkSet(U, { neck: 'up', open: 1, hope: 1, wing: 0.15 }); look('bal', () => dkMid(U), { ang: 0.2, I: 0.95 }); } },          // May I stay with you?：他往前挪一步，伸长脖子问
          { at: 12, run: () => auto2('bal', 'stay with you') },
          { at: 15, run: () => { dkSet(SX.ug, { open: 0, look: 0.15, tilt: 0.32 }); } },          // he asked hopefully：挺着胸、歪着头，眼巴巴地等
          { at: 18, run: () => { SX.cat.st.shake = 1; SX.hen.st.shake = 1; SX.hen.shakeAt = 0.25; look('folk', () => dkV(-0.15, 0.06, -0.14), { ang: 0.45, I: 0.85 }); } },          // But the two animals said no：猫和母鸡一个接一个摇头
          { at: 24, run: () => { SX.cat.st.shake = 0; SX.hen.st.shake = 0; SX.cat.st.look = -0.55; SX.hen.st.look = 0.6; dkSet(SX.ug, { look: 0, neck: 'rest', hope: 0, tilt: 0, wing: 0 }); } },          // They did not like him：两只都把头扭开
          { at: 29, run: () => { SX.cat.st.look = 0; look('folk', () => dkMid(SX.cat), { ang: 0.2, I: 0.95 }); dkTurn(SX.ug, SX.cat.root.position.x, SX.cat.root.position.z); } },          // because：他看向猫
          { at: 33, run: () => { SX.cat.st.eye = 0; SX.cat.st.purr = 1; dkSnd('purr'); } },          // purr：猫眯起眼睛，打起呼噜
          { at: 34, run: () => auto2('folk', 'purr or lay eggs') },
          { at: 35, run: () => { SX.hen.st.look = 0; SX.hen.st.lay = 1; SX.eggTo = 1; look('folk', () => dkMid(SX.hen), { ang: 0.2, I: 0.95 }); dkTurn(SX.ug, SX.hen.root.position.x, SX.hen.root.position.z); } },          // lay eggs：母鸡站起来，窝里多了一个蛋
          { at: 36, run: () => { dkSet(SX.ug, { neck: 'sad', sad: 0.8 }); } },          // 他两样都不会：低下头
        ],
        tableau: [() => {}, () => {}, () => {}, () => {}],
      },
      p4: {
        anchors: { bal: () => dkTop(SX.ug, 0.085), chopin: (t) => (/look like/.test(t || '') ? dkTop(SX.swans[0], 0.07) : dkCenter(SX.swans).add(dkV(0.045, 0.105, 0.0))) },
        beats: [
          { at: 0, run: () => { dkStart(); dkReset(); mood('dusk', 2.2); rise(SX.pc.pond, 0); rise(SX.pc.lake, 0.35); SX.brightTo = 1.1; SX.ripTo = 1; const U = SX.ug; dkPose(U, {}); U.land = false; U.swim = true; SX.ugSTo = 1.27;
              if (!U.root.visible || U.pop?.out) { dkPut(U, 0.36, 0.12, [-1, 0]); } dkGo(U, [[0.3, 0.14], [UG4[0] + 0.05, UG4[1] + 0.04], UG4], 2.6, 0.5, { face: [-1, -0.08] }); look('bal', () => dkMid(U), { ang: 0.4, I: 0.7 }); } },          // Some days later：天暗了一下又亮（几天过去），他长大了一些，还是灰的，游到湖上
          { at: 3, run: () => { mood('day', 1.2); } },
          { at: 9, run: () => auto2('bal', 'a lake') },
          { at: 12, run: () => { SX.swans.forEach((F, i) => { const [x, z] = SW4[i]; dkPut(F, x - 0.12, z - 0.06, [x, z], i * 0.2); dkPose(F, {}); F.swim = true; dkGo(F, [[x, z]], 1.4, 0.1 + i * 0.2, { face: [UG4[0], UG4[1]] }); }); dkTurn(SX.ug, -0.2, -0.05); look('chopin', () => dkCenter(SX.swans), { ang: 0.5, I: 0.8 }); } },          // he saw three beautiful swans：三只天鹅从芦苇后面游出来
          { at: 16, run: () => { SX.swans.forEach((F) => dkSet(F, { neck: 'up' })); } },          // with long necks：脖子一下挺得高高的
          { at: 18, run: () => auto2('chopin', 'long necks and white feathers') },
          { at: 19, run: () => { SX.swans.forEach((F) => dkSet(F, { arch: 1 })); } },          // and white feathers：翅膀拱起来，白羽毛张开
          { at: 22, run: () => { dkSet(SX.ug, { neck: 'up' }); look('bal', () => dkMid(SX.ug), { ang: 0.22, I: 0.95 }); } },          // I wish I looked like you!：他伸长脖子望着它们
          { at: 25, run: () => auto2('bal', 'looked like you') },
          { at: 28, run: () => { dkSet(SX.ug, { neck: 'up', open: 1 }); } },          // he cried
          { at: 30, run: () => { const F = SX.swans[0]; dkSet(SX.ug, { open: 0, neck: 'rest' }); SX.swans.forEach((S2) => dkSet(S2, { neck: 'rest', arch: 0.4 })); dkTurn(F, UG4[0], UG4[1]); dkSet(F, { neck: 'bow', arch: 0.4, open: 1 }); look('chopin', () => dkMid(F), { ang: 0.22, I: 0.95 }); } },          // My friend, you do look like us!：离他最近的那只转过来，朝他低头
          { at: 34, run: () => auto2('chopin', 'do look like us') },
          { at: 37, run: () => { const F = SX.swans[0]; dkSet(F, { neck: 'dip' }); SX.dipT = 0; SX.ripTo = 0; SX.deepTo = 1; SX.mirTo = 1; look('bal', () => dkV(UG4[0] - 0.03, WY, UG4[1] + 0.07), { ang: 0.3, I: 0.8 }); } },          // Look in the water!：她低头用喙点一下他面前的水，水静下来
          { at: 40, run: () => { SX.waterNamed = true; } },
          { at: 45, run: () => { dkSet(SX.swans[0], { neck: 'rest', open: 0 }); } },
          { at: 48, run: () => { dkSet(SX.ug, { neck: 'down' }); look('bal', () => dkV(UG4[0], 0.02, UG4[1] + 0.06), { ang: 0.28, I: 0.9 }); } },          // The duckling looked down：他低头看水
          { at: 49, run: () => { SX.ugRTo = 1; SX.refDirty = true; } },          // 水里的倒影先变成一只白天鹅
          { at: 51, run: () => { dkSet(SX.ug, { neck: 'down', wing: 0.25 }); } },          // to his surprise：他一愣
          { at: 54, run: () => { dkSet(SX.ug, { neck: 'rest', wing: 0 }); SX.ugTo = 1; SX.ugSTo = 1.385; SX.glowTo = 1; look('bal', () => dkMid(SX.ug), { ang: 0.24, I: 1.0 }); } },          // he saw that he was：他抬起头，自己也慢慢变白
          { at: 60, run: () => { dkSet(SX.ug, { arch: 1 }); SX.swans.forEach((F) => dkSet(F, { arch: 0.7, neck: 'rest' })); auto2('bal', 'a beautiful white swan'); } },
          { at: 62, run: () => { SX.swanNamed = true; } },          // a beautiful white swan too!：白羽毛拱起来，和三只天鹅一样
        ],
        tableau: Array(6).fill(() => {}),
      },
    };
    const dkQ = new THREE.Quaternion();
    const dkTick = (F, t, dt) => {          // 鸟每一帧：姿势往目标慢慢走，划水上下起伏、笑、摇头、翅膀、脖子
      const st = F.st, c = F.cur, r = Math.min(1, dt * 7);
      if (F.kind === 'cat' || F.kind === 'hen') return dkTickPet(F, t, dt);
      const ph = F.ph0 != null ? F.ph0 * (1 - SX.syncK) : F.ph, kk = F === SX.ug ? SX.ugK : F.kind === 'swan' ? 1 : 0, base = F.kind === 'heron' ? NECK.heron : null, pose = st.neck;
      const A = base ? (base[pose] || base.rest) : (() => { const a = NECK.duck[pose] || NECK.duck.rest, b = NECK.swan[pose] || NECK.swan.rest; return [0, 1, 2].map((i) => dkL(a[i], b[i], kk)); })();
      for (let i = 0; i < 3; i++) { c.n[i] += (A[i] - c.n[i]) * r; F.nk[i].rotation.x = c.n[i]; }
      c.look += (st.look - c.look) * r; F.nk[0].rotation.y = c.look;
      c.hp += ((PITCH[pose] ?? 0) - c.hp) * r; F.head.rotation.x = -(c.n[0] + c.n[1] + c.n[2]) + c.hp;
      c.laugh += (st.laugh - c.laugh) * r; c.open += (st.open - c.open) * r; c.shake += (st.shake - c.shake) * r; c.sad += (st.sad - c.sad) * Math.min(1, dt * 3);
      F.jaw.rotation.x = 0.45 * c.open * (st.laugh > 0.5 ? 0.5 + 0.5 * Math.abs(Math.sin(t * 15 + F.ph)) : 1);
      F.head.rotation.y = c.shake * 0.5 * Math.sin(t * 9);
      c.wing += (st.wing - c.wing) * r; c.arch += (st.arch - c.arch) * Math.min(1, dt * 4); c.tilt = (c.tilt ?? 0) + ((st.tilt ?? 0) - (c.tilt ?? 0)) * r; c.hope = (c.hope ?? 0) + ((st.hope ?? 0) - (c.hope ?? 0)) * r; F.head.rotation.z = c.tilt;
      for (const j of F.legs) j.visible = F.land || !!F.wade;
      for (const j of F.wing) { j.rotation.z = j.userData.s * (c.wing * 0.95 * (0.85 + 0.15 * Math.sin(t * 10)) + c.arch * 0.3); j.rotation.x = -c.arch * 0.22; j.position.y = F.body.position.y + 0.16 * F.L + c.arch * 0.05 * F.L; }
      // 起伏：在水上一起按同一个节拍划；笑的时候抖；数到它时跳一下
      let by = 0, rz = 0, rx = 0;
      if (F.swim && !F.land) by += Math.sin(SX.padT * 6.2 + ph) * 0.035 * F.L;
      if (c.laugh > 0.05) { by += Math.abs(Math.sin(t * 14 + F.ph)) * 0.05 * F.L * c.laugh; rz += Math.sin(t * 13 + F.ph) * 0.08 * c.laugh; }
      if (F.hop != null) { F.hop -= dt; const k = -F.hop / 0.35; if (k >= 0 && k <= 1) by += Math.sin(k * Math.PI) * 0.25 * F.L; if (k > 1) F.hop = null; }
      rx += c.sad * 0.1 - c.hope * 0.14; by += c.hope * 0.06 * F.L * (1 + 0.15 * Math.sin(t * 5));
      if (F.land && F.walking) { rz += Math.sin(t * 16) * 0.12; for (const [i, j] of F.legs.entries()) j.rotation.x = Math.sin(t * 16 + i * Math.PI) * 0.6; } else for (const j of F.legs) j.rotation.x *= 1 - r;
      F.bob.position.y = by - c.sad * 0.03 * F.L; F.bob.rotation.z = rz; F.bob.rotation.x = rx;
      // 水波
      const on = (F.swim || F.wade) && F.root.visible && !F.land && F.root.scale.x > 0.5;
      F.ring.visible = on; if (on) { const pr = ((SX.padT * 6.2 + ph) / (Math.PI * 2) + 0.25) % 1, s = F.size.scale.x; F.ring.position.set(F.root.position.x, WY + 0.0015, F.root.position.z); F.ring.scale.setScalar(F.L * s * (0.42 + pr * 0.75)); F.ring.material.opacity = 0.42 * (1 - pr) * Math.min(1, pr * 6); }
    };
    const dkTickPet = (F, t, dt) => {          // 猫：扭头、摇头、眯眼、打呼噜；母鸡：扭头、摇头、站起来下蛋
      const st = F.st, c = F.cur, r = Math.min(1, dt * 6);
      c.look += (st.look - c.look) * r; c.shake += ((st.shake && (F.shakeAt == null || F.shakeAt <= 0) ? 1 : 0) - c.shake) * r; if (F.shakeAt > 0 && st.shake) F.shakeAt -= dt;
      F.head.rotation.y = c.look * 0.9 + c.shake * 0.55 * Math.sin(t * 10);
      if (F.kind === 'cat') { c.eye += (st.eye - c.eye) * r; for (const e of F.eyes) e.scale.y = Math.max(0.12, c.eye); c.purr += (st.purr - c.purr) * r; F.bob.scale.set(1 + 0.012 * c.purr * Math.sin(t * 50), 1 + 0.01 * c.purr * Math.sin(t * 50 + 1), 1); F.tail.rotation.y = Math.sin(t * 1.6) * 0.15; F.head.rotation.x = -0.22 - c.purr * 0.15; }
      else { c.lay += (st.lay - c.lay) * Math.min(1, dt * 4); F.bob.position.y = c.lay * 0.02; F.bob.position.z = -c.lay * 0.008; F.bob.rotation.x = -c.lay * 0.12;
        for (const leg of F.shanks) { leg.scale.y = 1 + c.lay * 0.02 / 0.022; leg.position.y = 0.003 - c.lay * 0.01; } }
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.padT += dt;
      // 进出场
      for (const F of SX.pops) { const p = F.pop; if (!p) { SX.pops.delete(F); continue; } p.t += dtR / (p.out ? 0.45 : 0.5); const k = clamp01(p.t);
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, 1 - ease(k))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.pop = null; F.ring.visible = false; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k))); if (k >= 1) { F.pop = null; SX.pops.delete(F); } } }
      // 游、走
      for (let i = SX.movers.length - 1; i >= 0; i--) { const F = SX.movers[i], w = F.mv; if (!w) { SX.movers.splice(i, 1); F.walking = false; continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), u = ease(k) * 0.4 + k * 0.6, d = u * w.L; let j = 1; while (j < w.cum.length - 1 && w.cum[j] < d) j++;
        const a = w.P[j - 1], b = w.P[j], f = clamp01((d - w.cum[j - 1]) / Math.max(1e-6, w.cum[j] - w.cum[j - 1]));
        F.root.position.x = a.x + (b.x - a.x) * f; F.root.position.z = a.z + (b.z - a.z) * f; F.walking = k < 1;
        if (F.walking) { const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 1e-8) { F.yaw = Math.atan2(dx, dz); } }
        if (k >= 1) { F.mv = null; F.walking = false; SX.movers.splice(i, 1); if (w.face) dkTurn(F, w.face[0], w.face[1]); if (w.then) w.then(F); } }
      // 转身（第 2 段别的鸟一只接一只背过身去）
      for (const B of SX.birds || []) if (B.turnAt != null) { B.turnAt -= dt; if (B.turnAt <= 0) { const U = SX.ug; B.yaw = Math.atan2(B.root.position.x - U.root.position.x, B.root.position.z - U.root.position.z); dkSet(B, { neck: B.kind === 'heron' ? 'rest' : 'up' }); B.turnAt = null; } }
      for (const P of [SX.pc.farm, SX.pc.lake]) if (P.g.visible) { const sp = Math.max(0.001, ease(clamp01(P.t))); P.g.scale.x = P.g.scale.z = sp; }
      // 高度：水上漂、上岸站在地板上、苍鹭站在浅水里
      for (const F of SX.all) {
        if (F.yaw != null) { const dd = Math.atan2(Math.sin(F.yaw - F.root.rotation.y), Math.cos(F.yaw - F.root.rotation.y)); F.root.rotation.y += dd * Math.min(1, dt * 5); if (Math.abs(dd) < 0.002) F.yaw = null; }
        if (F.kind === 'cat' || F.kind === 'hen') { if (F.kind === 'cat') F.root.position.y = dkFarmH(F.root.position.x, F.root.position.z) > 0 ? dkFarmH(F.root.position.x, F.root.position.z) + 0.0015 : FARM.y; if (F.kind === 'hen') F.root.position.y = WY + SX.pc.farm.g.scale.y * (FARM.y + 0.02 - WY); }
        else if (F.wade) F.root.position.y = WY + 0.62 * F.L;
        else if (F.root.visible) { const gh = dkFarmH(F.root.position.x, F.root.position.z), sz = F.size.scale.x, stand = gh - F.footY * sz; F.land = gh > WY + 0.002 && stand > WY; F.root.position.y = F.land ? stand : WY; }
        if (F.root.visible) dkTick(F, t, dt);
      }
      // 丑小鸭：倒影先变、他后变；长大
      SX.ugRK = damp(SX.ugRK, Math.max(SX.ugRTo, SX.ugTo), 1.5, dt); SX.ugK = damp(SX.ugK, SX.ugTo, 0.9, dt); SX.glowK = damp(SX.glowK, SX.glowTo, 0.8, dt);
      SX.ugS = damp(SX.ugS, SX.ugSTo, 1.1, dt); SX.ug.size.scale.setScalar(SX.ugS); dkUgShape(SX.ugK, false);
      for (const F of SX.swans) F.fe.emissiveIntensity = 0.1 * SX.glowK;
      // 天鹅点水：一圈水波从喙尖推开
      if (SX.dipT >= 0) { SX.dipT += dt; const R0 = SX.dipRing; if (SX.dipT >= 0.5 && !SX.dipAt) { const b = toTH(SX.swans[0].billJ, 0, 0, 0.02); SX.dipAt = dkV(b.x, WY + 0.002, b.z); } const k = (SX.dipT - 0.5) / 1.6; R0.visible = k > 0 && k < 1 && !!SX.dipAt; if (R0.visible) { R0.position.copy(SX.dipAt); R0.scale.setScalar(0.01 + 0.09 * ease(k)); R0.material.opacity = 0.6 * (1 - k); } if (k >= 1) SX.dipT = -1; } else SX.dipRing.visible = false;
      // 水：流动、涟漪、倒影
      SX.flow = damp(SX.flow, SX.flowTo, 1.2, dt); if (SX.waterTex) SX.waterTex.offset.x -= dt * 0.018 * SX.flow;
      if (SX.streaks && SX.pc.bank2.g.visible) for (const st of SX.streaks) { st.position.x += dt * st.userData.v * SX.flow; if (st.position.x > 0.42) st.position.x -= 0.84; }
      SX.syncK = damp(SX.syncK, SX.syncTo, 1.4, dt); SX.mirK = damp(SX.mirK, SX.mirTo, 1.1, dt); SX.reflU.uShift.value = 0.045 * SX.mirK * (1 - SX.ugK); SX.reflU.uBright.value = damp(SX.reflU.uBright.value, SX.brightTo, 1.2, dt);
      SX.reflU.uRip.value = damp(SX.reflU.uRip.value, SX.ripTo, 1.6, dt); SX.reflU.uDeep.value = damp(SX.reflU.uDeep.value, SX.deepTo, 1.2, dt); if (SX.reflU.uDeep.value > 0.001) { SX.ug.root.updateMatrixWorld(); SX.water.updateMatrixWorld(); SX.ug.root.updateMatrixWorld(); SX.reflU.uDeepC.value.copy(SX.water.worldToLocal(TH.localToWorld(dkV(SX.ug.root.position.x, WY, SX.ug.root.position.z + 0.1)))); }
      SX.eggK = damp(SX.eggK, SX.eggTo, 3, dt); SX.egg.visible = SX.eggK > 0.02; SX.egg.scale.setScalar(Math.max(0.001, back(clamp01(SX.eggK))));
      if (SX.fire) { const on = SX.pc.farm.g.visible; for (const [i, f] of SX.fire.entries()) if (on) { f.scale.set(1, 0.8 + 0.25 * Math.sin(t * (9 + i * 2.3) + i), 1); } }
      dkReflect(dt, dtR);
    };
    const LESSON_VIZ = (name) => { SX.vz = name; };          // 这一课没有另做的关系效果
    const LESSON_ENTS = () => ({          // 画面里能点、能亮的东西
      duckling: CUR === 'p4' && !SX.swanNamed ? [SX.ug.root] : [], swan: SX.swanNamed ? [SX.ug.root] : [],
      namedFive: SX.fiveNamed ? SX.five.map((F) => F.root) : [],
      ugly: [SX.ug.root], brood: CUR === 'p1' && !SX.fiveNamed ? [...SX.five.map((F) => F.root), SX.ug.root] : [], mother: [SX.mother.root], motherFive: [SX.mother.root, ...SX.five.map((F) => F.root)], five: SX.five.map((F) => F.root), six: [...SX.five.map((F) => F.root), SX.ug.root], family: SX.family.map((F) => F.root),
      lake: CUR === 'p4' && !SX.waterNamed ? SX.waters : [], lakeWater: SX.waterNamed ? SX.waters : [], water: SX.waters, birds: SX.birds.map((F) => F.root), heron: [SX.heron.root], goose: [SX.goose.root], cat: [SX.cat.root], hen: [SX.hen.root], two: [SX.cat.root, SX.hen.root], egg: [SX.egg], hen_egg: [SX.hen.root, SX.egg],
      swans: SX.swans.map((F) => F.root), swan1: [SX.swans[0].root], necks: SX.swans.flatMap((F) => F.neckParts), feathers: SX.swans.flatMap((F) => [F.body, ...F.wing]), with4: SX.swans.flatMap((F) => [...F.neckParts, F.body, ...F.wing]),
      nest: [SX.nest], farm: [SX.pc.farm.g], ugMother: [SX.ug.root, SX.mother.root], ugFive: [SX.ug.root, ...SX.five.map((F) => F.root)], ugCatHen: [SX.ug.root, SX.cat.root, SX.hen.root],
      ugSwans: [SX.ug.root, ...SX.swans.map((F) => F.root)], ugFeathers: [SX.ug.body, ...SX.ug.wing],
    });
