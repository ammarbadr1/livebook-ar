// 读完一段后，像学生一样点段落卡里的词并按时截图：node tools/reading/check/clicks.mjs <id> <段> <输出目录> <词序号,…>  [RACE=秒] [SHOTS=0.5,1.5] [AGAIN=1 再点“再演一遍”]
import { createRequire } from 'module';
import fs from 'fs';
const { chromium } = createRequire(`${process.env.HOME}/.cache/livebook-tools/package.json`)('playwright-core');
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const [id, para, out, list] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: +(process.env.DSF || 1) });
const errs = [];
p.on('pageerror', (e) => errs.push(String(e)));
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
await p.addInitScript(() => { window.WebSocket = class { constructor() {} addEventListener() {} removeEventListener() {} send() {} close() {} }; });
const BOOK = process.env.BOOK || (() => { const d = JSON.parse(fs.readFileSync(new URL('../../../src/content/books.json', import.meta.url))); return Object.keys(d).find((k) => d[k].lessons && d[k].lessons[id]) || 'yingyu-9s'; })();          // 课在哪本书，从 books.json 里找
await p.goto(`http://127.0.0.1:${process.env.LB_PORT || 5223}/?book=${BOOK}#live=${id}`);          // LB_PORT、BOOK 可改
for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!window.__lb?.live?.active?.inst && !window.__lb.live.opening)) break; await p.waitForTimeout(150); }
await p.waitForTimeout(1800);
await p.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.textContent.includes('开始动手'))?.click());
await p.waitForTimeout(1000);
const D = () => window.__lb.live.active.inst.debug;
await p.evaluate((k) => window.__lb.live.active.inst.debug.para(k), para);
await p.waitForTimeout(600);
if (process.env.RACE) {
  await p.evaluate(() => window.__lb.live.active.inst.debug.play());
  const t0 = Date.now();
  for (const t of process.env.RACE.split(',').map(Number)) { const w = t * 1000 - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w); await p.screenshot({ path: `${out}/r${String(Math.round(t * 10)).padStart(3, '0')}.png` }); }
  await p.evaluate(() => window.__lb.live.active.inst.debug.pause());
}
const SH = (process.env.SHOTS || '1.3').split(',').map(Number);
for (const i of (list || '').split(',').filter(Boolean).map(Number)) {
  const txt = await p.evaluate((x) => { const ws = [...document.querySelectorAll('span.w')].filter((e) => e.offsetParent); const e = ws[x]; if (!e) return null; e.click(); return e.textContent; }, i);
  if (process.env.AGAIN) { await p.waitForTimeout(800); await p.evaluate(() => document.querySelector('.u7wc .wc-b1')?.click()); }
  const t0 = Date.now();
  for (const t of SH) { const w = t * 1000 - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w); await p.screenshot({ path: `${out}/w${String(i).padStart(2, '0')}_${t}.png` }); }
  console.log(i, txt);
}
console.log('errors:', errs.slice(0, 8).join('\n') || 'none');
await b.close();
