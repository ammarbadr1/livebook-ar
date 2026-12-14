// 段内换景录帧：拨到某一秒，接着读，录下这一段时间的每一帧（照 check/cast.mjs 的做法）。node scenecast.mjs <输出目录> 段:秒:时长,…
import { createRequire } from 'module';
import fs from 'fs';
const [OUT, LIST] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const { chromium } = createRequire(`${process.env.HOME}/.cache/livebook-tools/package.json`)('playwright-core');
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const b = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.addInitScript(() => { window.WebSocket = class { constructor() {} addEventListener() {} removeEventListener() {} send() {} close() {} }; });
await p.goto('http://127.0.0.1:5223/?book=yingyu-8s#live=u7future');
for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!window.__lb?.live?.active?.inst && !window.__lb.live.opening)) break; await p.waitForTimeout(150); }
await p.waitForTimeout(1800);
const cdp = await p.context().newCDPSession(p); const meta = [];
for (const item of LIST.split(',')) {
  const [para, t0s, durs] = item.split(':'), key = `${para}_${t0s}`;
  await p.evaluate((k) => window.__lb.live.active.inst.debug.para(k), para); await p.waitForTimeout(700);
  await p.evaluate((t) => window.__lb.live.active.inst.debug.seek(t), +t0s); await p.waitForTimeout(1200);
  let n = 0, z = null; const frames = [];
  const on = async (f) => { const t = f.metadata.timestamp; if (z == null) z = t; frames.push({ t: t - z, data: f.data }); try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch {} };
  cdp.on('Page.screencastFrame', on);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 60, maxWidth: 720, maxHeight: 450, everyNthFrame: 1 });
  await p.evaluate(() => window.__lb.live.active.inst.debug.resume());
  await p.waitForTimeout(+durs * 1000);
  await cdp.send('Page.stopScreencast'); cdp.off('Page.screencastFrame', on);
  for (const f of frames) { const fn = `${OUT}/${key}-${String(n++).padStart(4, '0')}.jpg`; fs.writeFileSync(fn, Buffer.from(f.data, 'base64')); meta.push({ para: key, fn, t: f.t }); }
  console.log(key, frames.length, 'frames');
}
fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta));
console.log('errors:', errs.join('\n') || 'none');
await b.close();
