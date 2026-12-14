// 一次开浏览器，按几个时刻截图：node shots.mjs <段> <秒,秒,…> <输出目录>   （照 shot.mjs 的做法，雾灰、不换天色）
import { createRequire } from 'module';
const [PARA, TS, OUT] = process.argv.slice(2);
const { chromium } = createRequire(`${process.env.HOME}/.cache/livebook-tools/package.json`)('playwright-core');
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const b = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.addInitScript(() => { window.WebSocket = class { constructor() {} addEventListener() {} removeEventListener() {} send() {} close() {} }; });
await p.goto(`http://127.0.0.1:5223/?book=yingyu-8s#live=u7future`);
for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!window.__lb?.live?.active?.inst && !window.__lb.live.opening)) break; await p.waitForTimeout(150); }
await p.waitForTimeout(2500);
await p.evaluate((k) => window.__lb.live.active.inst.debug.para(k), PARA); await p.waitForTimeout(900);
for (const t of TS.split(',')) {
  await p.evaluate((t) => window.__lb.live.active.inst.debug.seek(t), +t); await p.waitForTimeout(1800);
  await p.screenshot({ path: `${OUT}/${PARA}-${t}.png` });
}
console.log('errors:', errs.join('\n') || 'none');
await b.close();
