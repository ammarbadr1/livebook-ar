// 换段录屏：点这一段最后一个词（停在快读完的地方），接着读，录下读完、换到下一段的每一帧
import { createRequire } from 'module';
import fs from 'fs';
const ID = process.argv[2]; if (!ID) { console.error('用法：node <脚本> <课 id> [段,段]'); process.exit(1); }
const L = new URL(`../lessons/${ID}/`, import.meta.url).pathname;
const BOOK = process.env.BOOK || (() => { const d = JSON.parse(fs.readFileSync(new URL('../../../src/content/books.json', import.meta.url))); return Object.keys(d).find((k) => d[k].lessons && d[k].lessons[ID]) || 'yingyu-9s'; })();
const { chromium } = createRequire(`${process.env.HOME}/.cache/livebook-tools/package.json`)('playwright-core');
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const out = process.env.OUT || '/tmp/lbcast/' + ID; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.addInitScript(() => { window.WebSocket = class { constructor() {} addEventListener() {} removeEventListener() {} send() {} close() {} }; });
await p.goto(`http://127.0.0.1:${process.env.LB_PORT || 5223}/?book=${BOOK}#live=${ID}`);
for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!window.__lb?.live?.active?.inst && !window.__lb.live.opening)) break; await p.waitForTimeout(150); }
await p.waitForTimeout(1800);
const cdp = await p.context().newCDPSession(p);
const LAST = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(L + 'words.json'))).map(([k, v]) => [k, v.words.length - 1]));          // 每段最后一个词的序号
const meta = [];
for (const para of (process.argv[3] || Object.keys(JSON.parse(fs.readFileSync(L + 'entmap.json'))).slice(0, -1).join(',')).split(',')) {
  await p.evaluate((k) => window.__lb.live.active.inst.debug.para(k), para); await p.waitForTimeout(700);
  await p.evaluate((x) => { const s = [...document.querySelectorAll('span.w')].filter((e) => e.offsetParent); s[x].click(); }, LAST[para]);
  await p.waitForTimeout(900);
  await p.evaluate(() => { const d = window.__lb.live.active.inst.debug; d.clearTap(); });
  let n = 0, t0 = null; const frames = [];
  const on = async (f) => { const t = f.metadata.timestamp; if (t0 == null) t0 = t; frames.push({ t: t - t0, data: f.data }); try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch {} };
  cdp.on('Page.screencastFrame', on);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 60, maxWidth: 720, maxHeight: 450, everyNthFrame: 1 });
  await p.evaluate(() => window.__lb.live.active.inst.debug.resume());
  await p.waitForTimeout(+(process.env.DUR || 5000));
  await cdp.send('Page.stopScreencast'); cdp.off('Page.screencastFrame', on);
  for (const f of frames) { const fn = `${out}/${para}-${String(n++).padStart(4, '0')}.jpg`; fs.writeFileSync(fn, Buffer.from(f.data, 'base64')); meta.push({ para, fn, t: f.t }); }
  console.log(para, frames.length, 'frames', await p.evaluate(() => JSON.stringify(window.__lb.live.active.inst.debug.at)));
}
fs.writeFileSync(`${out}/meta.json`, JSON.stringify(meta));
console.log('errors:', errs.join('\n') || 'none');
await b.close();
