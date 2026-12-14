// 英语 九年级上册 Unit 6 Beyond Earth · 单元首页（课本第 51 页，PDF 第 59 页）。
// 单元首页 = 一个场景的基底 + 目录，不设流程：
//   基底是课本封面那片发射场（实时 3D，黄昏）。老师对着它做 Look and share，怎么聊由老师定。
//   抬头的天空就是这个单元的目录：每一课挂在天上一个位置——月亮（三条新闻）、慢慢划过的天宫（天宫课堂，
//   傍晚真能用肉眼看到）、指挥中心（访谈杨博士）、发射台上的火箭（Grammar Focus：将要被发射）、
//   更远的一颗亮星（Reaching for the Stars）、火星（写作 My Space Dream）。点哪一处，镜头朝它推过去，直接进那一课。
//   BIG Question 写在天上；四条单元目标在左下角，指到哪一课，它服务的那条目标亮起来。
import * as THREE from 'three';
import { englishWorld, tween } from './kit/englishWorld.js';
import { buildLaunchSite } from './kit/launchSite.js';
import moonUrl from './data/moon.jpg';

const LESSONS = [
  { key: 'news', at: 'moon', side: '', en: 'Space News', zh: '新闻', sec: 'Section A 1a–1d', page: 52, goal: 1 },
  { key: 'live', at: 'tiangong', side: '', en: 'A Live Class in Space', zh: '天宫课堂', sec: 'Section A 2a–2e', page: 53, goal: 1 },
  { key: 'interview', at: 'centre', side: '', en: 'Why Do We Explore Space?', zh: '访谈', sec: 'Section A 3a–3c', page: 54, goal: 4 },
  { key: 'grammar', at: 'rocket', side: 'left', en: 'Grammar Focus', zh: '被动语态', sec: 'Section A 4a–4c', page: 55, goal: 2 },
  { key: 'reading', at: 'star', side: '', id: 'starreach', en: 'Reaching for the Stars', zh: '阅读', sec: 'Section B 1a–1e', page: 56, goal: 4 },
  { key: 'writing', at: 'mars', side: 'left', en: 'My Space Dream', zh: '写作', sec: 'Section B 3a–3c', page: 59, goal: 3 },
];
const GOALS = ['talk about space achievements.', 'make predictions about space exploration using the passive voice.', 'describe your space dream.', 'explore the meaning of and reasons for space exploration.'];

const CSS = `
.u6-big{position:absolute;left:24px;top:74px;z-index:4;pointer-events:none;max-width:56vw}
.u6-big .u{font:600 13px/1.4 "PingFang SC",sans-serif;letter-spacing:.16em;color:rgba(255,214,160,.85);text-transform:uppercase}
.u6-big .q{font:600 clamp(28px,3.1vw,54px)/1.18 Georgia,"Times New Roman",serif;color:#fff;margin-top:6px;text-shadow:0 2px 24px rgba(0,0,0,.45)}
.u6-goals{position:absolute;left:24px;bottom:22px;z-index:4;pointer-events:none;max-width:min(560px,46vw);color:rgba(255,255,255,.72);text-shadow:0 1px 8px rgba(0,0,0,.6)}
.u6-goals .h{font:600 12px/1.4 "PingFang SC",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,214,160,.8);margin-bottom:6px}
.u6-goals div[data-g]{font:15px/1.5 Georgia,serif;padding:1px 0;transition:color .25s}
.u6-goals div[data-g] b{display:inline-block;width:20px;color:rgba(255,214,160,.85)}
.u6-goals div[data-g].on{color:#fff}
.u6t{transform:translate(18px,-50%);padding:6px 12px 7px;border-radius:10px;background:rgba(6,9,18,.55);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(6px);transition:background .2s,border-color .2s,opacity .2s}
.u6t .en{font:600 clamp(15px,1.25vw,21px)/1.25 Georgia,serif;color:#fff}
.u6t .zh{font:500 12px/1.4 "PingFang SC",sans-serif;color:rgba(255,236,210,.78);margin-top:2px}
.u6t.todo{opacity:.62}
.u6t.dim{opacity:.12}
.u6t.left{transform:translate(calc(-100% - 18px),-50%)}
.u6t.up{transform:translate(-50%,calc(-100% - 16px))}
.u6t.on{background:rgba(224,145,58,.32);border-color:rgba(255,200,130,.75);opacity:1}
.u6t .note{font:500 12px "PingFang SC",sans-serif;color:#ffd59a;margin-top:3px;display:none}
.u6t.say .note{display:block}
`;

function glowTexture(spikes = false) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.12, 'rgba(255,255,255,.85)'); r.addColorStop(0.35, 'rgba(255,255,255,.18)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  if (spikes) { g.globalCompositeOperation = 'lighter'; for (const [w, hh] of [[128, 3], [3, 128]]) { const l = g.createLinearGradient(64 - w / 2, 64 - hh / 2, 64 + w / 2, 64 + hh / 2); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(0.5, 'rgba(255,255,255,.7)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(64 - w / 2, 64 - hh / 2, w, hh); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// 天上的方向：az 往右为正，el 是仰角（度）
const dirOf = (az, el, d) => { const a = THREE.MathUtils.degToRad(az), e = THREE.MathUtils.degToRad(el); return new THREE.Vector3(Math.sin(a) * Math.cos(e) * d, Math.sin(e) * d, -Math.cos(a) * Math.cos(e) * d); };

export default {
  id: 'u6open',
  fig: 'Unit 6',
  title: 'Beyond Earth · 单元首页',
  flow: 'explore',
  ask: 'What does it take to explore space?',
  need: '单元的世界和目录：点天上的一处，进那一课。',
  conclusion: { page: 59, rect: [40, 40, 480, 640], quote: 'BIG Question: What does it take to explore space?', src: '课本 · Unit 6 单元首页' },

  create() {
    const group = new THREE.Group();
    let W = null, site = null, style = null, dead = false;
    const items = [];

    return {
      group, card: false, place: 'spread', size: { w: 0.1, d: 0.1, h: 0.05 },
      mount(u) {
        W = englishWorld(u, { crumb: '人教版 英语 九年级上册 · Unit 6', title: 'Beyond Earth', unit: null, director: false, exposure: 1.05, bloom: { strength: 0.55, radius: 0.55, threshold: 0.86 } });
        style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
        const { scene, camera } = W;
        site = buildLaunchSite({ night: 0 });
        scene.add(site.group);
        scene.fog = null;

        // 文字：BIG Question 和单元目标
        const big = document.createElement('div'); big.className = 'u6-big';
        big.innerHTML = '<div class="u">Unit 6 · Beyond Earth · BIG Question</div><div class="q">What does it take<br>to explore space?</div>';
        const goals = document.createElement('div'); goals.className = 'u6-goals';
        goals.innerHTML = `<div class="h">In this unit, you will</div>${GOALS.map((g, i) => `<div data-g="${i + 1}"><b>${i + 1}</b>${g}</div>`).join('')}`;
        W.root.append(big, goals);

        // 天上的东西
        const D = 5200;
        const glow = glowTexture(false), spark = glowTexture(true);
        const sprite = (tex, color, size) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.setScalar(size); s.renderOrder = 2; scene.add(s); return s; };
        // 月亮：细细的一弯，亮面朝着落下去的太阳
        const moonTex = new THREE.TextureLoader().load(moonUrl); moonTex.colorSpace = THREE.SRGBColorSpace;
        const moonPos = dirOf(-25, 14, D);
        const moon = new THREE.Mesh(new THREE.SphereGeometry(105, 48, 32), new THREE.ShaderMaterial({
          uniforms: { map: { value: moonTex }, uSun: { value: new THREE.Vector3(-0.75, -0.25, -0.62).normalize() } },
          vertexShader: 'varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'uniform sampler2D map; uniform vec3 uSun; varying vec2 vUv; varying vec3 vN; void main(){ vec3 t = texture2D(map, vUv).rgb; float l = smoothstep(-0.05, 0.25, dot(normalize(vN), uSun)); vec3 c = pow(t, vec3(2.2)) * (l * 2.2 + 0.035); gl_FragColor = vec4(c, 1.0); }',
        }));
        moon.material.blending = THREE.AdditiveBlending; moon.material.transparent = true; moon.material.depthWrite = false;
        moon.position.copy(moonPos); scene.add(moon);
        const moonGlow = sprite(glow, 0xffd9b0, 520); moonGlow.material.opacity = 0.35; moonGlow.position.copy(moonPos);
        const marsPos = dirOf(32, 22, D); const mars = sprite(glow, 0xff7a4a, 120); mars.position.copy(marsPos);
        const starPos = dirOf(22, 30, D); const star = sprite(spark, 0xcfe0ff, 230); star.position.copy(starPos);
        const tg = sprite(glow, 0xffffff, 95);
        const tgTrail = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 2 }, () => new THREE.Vector3())), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 }));
        scene.add(tgTrail);
        const PASS = 80, GAP = 6;
        const tgK = (t) => Math.min(1, (t % (PASS + GAP)) / PASS);
        const tgAt = (t) => { const k = tgK(t); return dirOf(-33 + 30 * k, 18 + 10 * Math.sin(k * Math.PI * 0.62), D); };
        const rocketHalo = sprite(glow, 0xffd59a, 26); rocketHalo.position.copy(site.anchors.rocketTip);
        const centreHalo = sprite(glow, 0xffd59a, 34); centreHalo.position.copy(site.anchors.centre);
        const objs = { moon: { pos: moonPos, sp: moonGlow, base: 520 }, mars: { pos: marsPos, sp: mars, base: 120 }, star: { pos: starPos, sp: star, base: 230 }, tiangong: { pos: tgAt(0), sp: tg, base: 95 }, rocket: { pos: site.anchors.rocketTip, sp: rocketHalo, base: 26 }, centre: { pos: site.anchors.centre, sp: centreHalo, base: 34 } };

        // 目录：每一课一个标签
        for (const L of LESSONS) {
          const o = objs[L.at];
          const ready = !!L.id;
          const t = W.tag(`<div class="u6t${ready ? '' : ' todo'} ${L.side}"><div class="en">${L.en}</div><div class="zh">${L.sec} · ${L.zh} · 第 ${L.page} 页</div><div class="note">这一课还在做</div></div>`, () => o.pos, { click: () => open(L) });
          items.push({ L, o, t, card: t.el.firstChild });
        }
        const layout = () => {
          const W0 = innerWidth, boxes = [];
          for (const it of items) {
            const sc = it.t.screen;
            if (!sc || it.t.el.style.display === 'none') { it.want = 0; continue; }
            const r = it.card.getBoundingClientRect(), w = r.width, hh = r.height;
            let side = it.side ?? it.L.side;
            if (side === '' && sc.x + 18 + w > W0 - 8) side = 'left';
            else if (side === 'left' && sc.x - 18 - w < 8) side = '';
            if (side !== it.side) { it.card.classList.toggle('left', side === 'left'); it.side = side; }
            const x0 = side === 'left' ? sc.x - 18 - w : sc.x + 18;
            boxes.push({ it, x0, y0: sc.y - hh / 2, w, h: hh });
          }
          boxes.sort((a, b) => (a.it.L.at === 'tiangong') - (b.it.L.at === 'tiangong'));
          const placed = [big, goals, W.root.querySelector('.ew-top')].map((e) => { const r = e.getBoundingClientRect(); return { x0: r.left, y0: r.top, w: r.width, h: r.height }; });          // 大问题、单元目标、顶栏也不能挡
          const hits = (b, dy) => placed.filter((q) => b.x0 < q.x0 + q.w && b.x0 + b.w > q.x0 && b.y0 + dy < q.y0 + q.h + 6 && b.y0 + dy + b.h + 6 > q.y0);
          for (const b of boxes) {
            let dy = 0;
            if (b.it.L.at === 'tiangong') {          // 动着的天宫：先试原位，再试挪到上面、下面，选不挡别人的
              const tries = [0, -(b.h + 10), b.h + 10, -2 * (b.h + 10), 2 * (b.h + 10)];
              const free = tries.find((d) => !hits(b, d).length);
              dy = free ?? 0; b.it.card.classList.toggle('dim', free == null);          // 实在没地方：先淡下去，划过去再亮
            } else {
              for (let k = 0; k < 6; k++) { const hit = hits(b, dy)[0]; if (!hit) break; dy = hit.y0 + hit.h + 8 - b.y0; }
            }
            placed.push({ ...b, y0: b.y0 + dy }); b.it.want = dy;
          }
          for (const it of items) { it.dy = (it.dy || 0) + ((it.want || 0) - (it.dy || 0)) * 0.18; it.t.dy = it.dy; }
        };
        let hover = null;
        const setHover = (it) => {
          if (hover === it) return; hover = it;
          for (const x of items) x.card.classList.toggle('on', x === it);
          goals.querySelectorAll('[data-g]').forEach((e) => e.classList.toggle('on', !!it && +e.dataset.g === it.L.goal));
          W.canvas.style.cursor = it ? 'pointer' : '';
        };
        for (const it of items) { it.t.el.addEventListener('pointerenter', () => setHover(it)); it.t.el.addEventListener('pointerleave', () => setHover(null)); }

        // 镜头：站在停机坪上，略微仰着看天；鼠标带一点视差，很慢地呼吸
        const look = new THREE.Vector3(), base = { az: 1.5, el: 15 };
        const aim = { az: base.az, el: base.el, fov: 0 };
        camera.position.set(0, 1.7, 0); camera.near = 0.5; camera.far = 20000;
        const fit = () => { aim.fov = Math.max(50, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(37)) / camera.aspect))); };
        fit(); W.onResize.add(() => { fit(); camera.fov = aim.fov; camera.updateProjectionMatrix(); });
        camera.fov = aim.fov; camera.updateProjectionMatrix();
        let pushing = false;
        const pt = { x: 0, y: 0 };
        W.tick((dt, t) => {
          site.update(dt, t, camera);
          layout();
          // 天宫在天上慢慢划过
          objs.tiangong.pos.copy(tgAt(t)); tg.position.copy(objs.tiangong.pos);
          const kk = tgK(t), fade = Math.min(1, kk / 0.04) * (1 - THREE.MathUtils.smoothstep(kk, 0.93, 1)); tg.material.opacity = fade; tgTrail.material.opacity = 0.25 * fade;      // 走到地球的影子里就看不见了
          const tail = tgAt(t - 6); tgTrail.geometry.setFromPoints([tail, objs.tiangong.pos]);
          // 呼吸和视差
          if (!pushing) {
            pt.x += (W.pointer.x - pt.x) * Math.min(1, dt * 2); pt.y += (W.pointer.y - pt.y) * Math.min(1, dt * 2);
            const az = base.az + pt.x * 1.6 + Math.sin(t * 0.07) * 0.5, el = base.el - pt.y * 1.0 + Math.sin(t * 0.05) * 0.25;
            camera.lookAt(look.copy(camera.position).add(dirOf(az, el, 100)));
          }
          // 灯的闪烁和悬停
          for (const it of items) {
            const on = hover === it, sp = it.o.sp, target = it.o.base * (on ? 1.45 : 1) * (1 + 0.05 * Math.sin(t * 2 + it.o.base));
            sp.scale.setScalar(sp.scale.x + (target - sp.scale.x) * Math.min(1, dt * 8));
          }
          // 鼠标靠近哪一处就是哪一处（不用正好点在那个小亮点上）
          if (!pushing) {
            let best = null, bd = 60;
            for (const it of items) { const s = it.t.screen; if (!s) continue; const d = Math.hypot(s.x - W.pointerPx.x, s.y - W.pointerPx.y); if (d < bd) { bd = d; best = it; } }
            if (!items.some((x) => x.t.el.matches(':hover'))) setHover(best);
          }
        });
        W.canvas.addEventListener('click', () => { if (hover) open(hover.L); });

        // 进一课：镜头朝那一处推过去（没做的课说一声）
        const open = (L) => {
          const it = items.find((x) => x.L === L);
          if (!L.id) { it.card.classList.add('say'); setTimeout(() => it.card.classList.remove('say'), 1600); return; }
          if (pushing) return; pushing = true;
          const from = new THREE.Vector3(); camera.getWorldDirection(from);
          const to = it.o.pos.clone().sub(camera.position).normalize();
          const f0 = camera.fov;
          tween(W, 1.1, (e) => {
            const d = from.clone().lerp(to, e).normalize();
            camera.lookAt(look.copy(camera.position).add(d.multiplyScalar(100)));
            camera.fov = f0 + (16 - f0) * e * e; camera.updateProjectionMatrix();
          });
          setTimeout(() => { if (!dead) W.go(L.id); }, 620);
        };
      },
      dispose() { dead = true; W?.dispose(); style?.remove(); },
      update() {},
      debug: { qa: [{ name: '看天', run: () => {}, wait: 1.2 }] },
    };
  },
};
