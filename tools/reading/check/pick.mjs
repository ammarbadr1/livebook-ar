// 读到某一秒停下，用鼠标点画面上的坐标，打印弹出的词：node tools/reading/check/pick.mjs <id> <段> <输出目录> <x:y,…>  [RACE=秒]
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
const PTS = (list || '').split(',').filter(Boolean).map((x) => x.split(':').map(Number));
for (const [x, y] of PTS) {
  await p.evaluate(() => window.__lb.live.active.inst.debug.clearTap());
  await p.waitForTimeout(300);
  await p.mouse.click(x, y);
  await p.waitForTimeout(900);
  const w = await p.evaluate(() => document.querySelector('.u7wc .wc-w')?.textContent || '(none)');
  console.log(x, y, '->', w);
  await p.screenshot({ path: `${out}/c${x}_${y}.png` });
}
console.log('errors:', errs.slice(0, 8).join('\n') || 'none');
await b.close();
