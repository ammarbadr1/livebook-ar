// 每样能点的东西：先点一个指它的词让画面停在它在场的时刻，清掉选择，再在画面上点它的位置，看弹出的词
import { createRequire } from 'module';
import fs from 'fs';
const ID = process.argv[2]; if (!ID) { console.error('用法：node <脚本> <课 id> [段,段]'); process.exit(1); }
const L = new URL(`../lessons/${ID}/`, import.meta.url).pathname;
const BOOK = process.env.BOOK || (() => { const d = JSON.parse(fs.readFileSync(new URL('../../../src/content/books.json', import.meta.url))); return Object.keys(d).find((k) => d[k].lessons && d[k].lessons[ID]) || 'yingyu-9s'; })();
const { chromium } = createRequire(`${process.env.HOME}/.cache/livebook-tools/package.json`)('playwright-core');
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const EM = JSON.parse(fs.readFileSync(L + 'entmap.json'));
const b = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.addInitScript(() => { window.WebSocket = class { constructor() {} addEventListener() {} removeEventListener() {} send() {} close() {} }; });
await p.goto(`http://127.0.0.1:${process.env.LB_PORT || 5223}/?book=${BOOK}#live=${ID}`);
for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!window.__lb?.live?.active?.inst && !window.__lb.live.opening)) break; await p.waitForTimeout(150); }
await p.waitForTimeout(1800);
const paras = (process.argv[3] || Object.keys(JSON.parse(fs.readFileSync(L + 'entmap.json'))).join(',')).split(',');
for (const para of paras) {
  await p.evaluate((k) => window.__lb.live.active.inst.debug.para(k), para); await p.waitForTimeout(700);
  const M = EM[para];
  for (const ent of M.pick) {
    const ws = Object.entries(M.words).filter(([, e]) => e.ent === ent).map(([i]) => +i);
    const w = ws[ws.length - 1];
    await p.evaluate((x) => { const s = [...document.querySelectorAll('span.w')].filter((e) => e.offsetParent); s[x].click(); }, w);
    await p.waitForTimeout(900);
    await p.evaluate(() => window.__lb.live.active.inst.debug.clearTap()); await p.waitForTimeout(300);
    const xy = await p.evaluate((k) => { const THREE = window.__lb.THREE || null; const cam = window.__lb.stage.camera, objs = (window.__lb.live.active.inst.debug.ents()[k] || []).filter((o) => { let q = o; while (q) { if (!q.visible) return false; q = q.parent; } return true; }); if (!objs.length) return null;
      const o = objs[0]; o.updateMatrixWorld(true); const bx = new o.position.constructor(), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; o.traverse((m) => { if (!m.isMesh && !m.isSprite) return; if (!m.geometry?.boundingBox) m.geometry?.computeBoundingBox?.(); const g = m.geometry?.boundingBox; if (!g) return; for (const cx of [g.min.x, g.max.x]) for (const cy of [g.min.y, g.max.y]) for (const cz of [g.min.z, g.max.z]) { const v = bx.clone().set(cx, cy, cz).applyMatrix4(m.matrixWorld); lo[0] = Math.min(lo[0], v.x); lo[1] = Math.min(lo[1], v.y); lo[2] = Math.min(lo[2], v.z); hi[0] = Math.max(hi[0], v.x); hi[1] = Math.max(hi[1], v.y); hi[2] = Math.max(hi[2], v.z); } });
      const c = bx.clone().set((lo[0] + hi[0]) / 2, lo[1] + (hi[1] - lo[1]) * (k === 'mtn' || k === 'north' ? 0.35 : 0.55), (lo[2] + hi[2]) / 2 + (k === 'mtn' || k === 'north' ? (hi[2] - lo[2]) * 0.3 : 0)); c.project(cam); return [Math.round((c.x + 1) / 2 * innerWidth), Math.round((1 - c.y) / 2 * innerHeight)]; }, ent);
    if (!xy) { console.log(para, ent, 'not visible at word', w); continue; }
    await p.mouse.click(xy[0], xy[1]); await p.waitForTimeout(800);
    const t = await p.evaluate(() => document.querySelector('.u7wc .wc-w')?.textContent || '(none)');
    console.log(para, ent.padEnd(8), 'word', String(w).padStart(2), '@', xy.join(','), '->', t, '| pin', M.pins[ent]);
    await p.evaluate(() => window.__lb.live.active.inst.debug.clearTap()); await p.waitForTimeout(200);
  }
  await p.mouse.click(1300, 860); await p.waitForTimeout(600);
  console.log(para, 'empty desk ->', await p.evaluate(() => document.querySelector('.u7wc .wc-w')?.textContent || '(none)'));
}
console.log('errors:', errs.join('\n') || 'none');
await b.close();
