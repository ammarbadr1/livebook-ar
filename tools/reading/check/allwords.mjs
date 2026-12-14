// 每个词都真点一遍：核对词头、句子成分、停住时的实体和“再演一遍”按钮
import { createRequire } from 'module';
import fs from 'fs';
const ID = process.argv[2]; if (!ID) { console.error('用法：node <脚本> <课 id> [段,段]'); process.exit(1); }
const L = new URL(`../lessons/${ID}/`, import.meta.url).pathname;
const BOOK = process.env.BOOK || (() => { const d = JSON.parse(fs.readFileSync(new URL('../../../src/content/books.json', import.meta.url))); return Object.keys(d).find((k) => d[k].lessons && d[k].lessons[ID]) || 'yingyu-9s'; })();
const { chromium } = createRequire(`${process.env.HOME}/.cache/livebook-tools/package.json`)('playwright-core');
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const EM = JSON.parse(fs.readFileSync(L + 'entmap.json')), WC = JSON.parse(fs.readFileSync(L + 'wordcards.json'));
const b = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.addInitScript(() => { window.WebSocket = class { constructor() {} addEventListener() {} removeEventListener() {} send() {} close() {} }; });
await p.goto(`http://127.0.0.1:${process.env.LB_PORT || 5223}/?book=${BOOK}#live=${ID}`);
for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!window.__lb?.live?.active?.inst && !window.__lb.live.opening)) break; await p.waitForTimeout(150); }
await p.waitForTimeout(1800);
let bad = 0, n = 0, rep = 0;
for (const para of Object.keys(EM)) {
  await p.evaluate((k) => window.__lb.live.active.inst.debug.para(k), para); await p.waitForTimeout(600);
  const words = EM[para].words;
  const spans = p.locator('.u7pc .pc-txt span.w:visible');
  const rendered = await spans.allTextContents();
  let visibleIndex = 0;
  for (const [i, wc] of Object.entries(WC[para])) {
    const e = words[i];
    // 排版可用两个 span 展示同一数据词位，例如 time—it。两边都能点。
    const parts = wc.w.split('—');
    const split = parts.length === 2 && parts[0] === rendered[visibleIndex] && parts[1] === rendered[visibleIndex + 1];
    const nextIndex = visibleIndex + (split ? 2 : 1);
    const firstIndex = visibleIndex;
    visibleIndex = nextIndex;
    if (!e) continue;
    for (let clickIndex = firstIndex; clickIndex < nextIndex; clickIndex++) {
      await spans.nth(clickIndex).evaluate((el) => el.click());
      await p.waitForTimeout(140);
      const r = await p.evaluate((k) => {
        const card = document.querySelector('.u7wc .wc-w')?.textContent || '';
        const role = document.querySelector('.u7wc .wc-tk.me i')?.textContent || '';
        const again = !!document.querySelector('.u7wc .wc-b1');
        const objs = k ? window.__lb.live.active.inst.debug.ents()[k] || [] : [];
        const vis = objs.filter((o) => {
          let q = o, scale = 1;
          while (q) {
            if (!q.visible) return false;
            scale *= Math.min(q.scale.x, q.scale.y, q.scale.z);
            q = q.parent;
          }
          return scale > 0.05;
        }).length;
        return { card, role, again, vis };
      }, e.ent);
      n++;
      const want = (wc.head || wc.w).replace(/[.,;:!?”“"]+$/g, '').replace(/^[“"]+/, '');
      const probs = [];
      if (!r.card.replace(/[“”]/g, '').includes(want.replace(/[“”]/g, ''))) probs.push(`card "${r.card}" != "${want}"`);
      // 拆开的两半共用词头，句子条没有各自的成分字段。
      if (!split && wc.se && r.role !== wc.se) probs.push(`role "${r.role}" != "${wc.se}"`);
      if (e.ent && !r.vis) probs.push(`ent ${e.ent} not visible`);
      if (r.again) rep++;
      const expectAgain = e.play === false ? false : typeof e.play === 'number' ? true : (wc.pos === 'verb' && !!e.ent);
      if (r.again !== expectAgain) probs.push(`again=${r.again} expected ${expectAgain}`);
      if (probs.length) { bad++; console.log(para, i, rendered[clickIndex], '|', probs.join('; ')); }
    }
  }
  if (visibleIndex !== rendered.length) {
    bad++;
    console.log(para, `expected ${visibleIndex} clickable words, found ${rendered.length}`);
  }
}
console.log('words', n, 'problems', bad, 'replay buttons', rep);
console.log('errors:', errs.join('\n') || 'none');
await b.close();
if (bad || errs.length) process.exitCode = 1;
