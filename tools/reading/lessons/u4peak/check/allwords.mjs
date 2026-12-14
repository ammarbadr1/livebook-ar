// 每个词都真点一遍：词卡是不是这个词、它指的东西在停住的那一刻看不看得见（可见、已经长出来）、“再演一遍”按钮该有才有
import { createRequire } from 'module';
import fs from 'fs';
const { chromium } = createRequire(`${process.env.HOME}/.cache/livebook-tools/package.json`)('playwright-core');
const exe = process.env.HOME + '/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const L = '/Users/scout911/dev/mp/livebook/.claude/worktrees/english/tools/reading/lessons/u4peak/';
const EM = JSON.parse(fs.readFileSync(L + 'entmap.json')), WC = JSON.parse(fs.readFileSync(L + 'wordcards.json'));
const b = await chromium.launch({ executablePath: exe, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.addInitScript(() => { window.WebSocket = class { constructor() {} addEventListener() {} removeEventListener() {} send() {} close() {} }; });
await p.goto(`http://127.0.0.1:5223/?book=yingyu-8x#live=u4peak`);
for (let i = 0; i < 80; i++) { if (await p.evaluate(() => !!window.__lb?.live?.active?.inst && !window.__lb.live.opening)) break; await p.waitForTimeout(150); }
await p.waitForTimeout(1800);
let bad = 0, n = 0, rep = 0;
for (const para of Object.keys(EM)) {
  await p.evaluate((k) => window.__lb.live.active.inst.debug.para(k), para); await p.waitForTimeout(600);
  const words = EM[para].words;
  for (const i of Object.keys(words).map(Number).sort((a, c) => a - c)) {
    const e = words[i], wc = WC[para][i];
    await p.evaluate((x) => { const s = [...document.querySelectorAll('span.w')].filter((q) => q.offsetParent); s[x].click(); }, i);
    await p.waitForTimeout(140);
    const r = await p.evaluate((k) => { const card = document.querySelector('.u7wc .wc-w')?.textContent || ''; const again = !!document.querySelector('.u7wc .wc-b1');
      if (!k) return { card, again, vis: null };
      const objs = window.__u4E()[k] || []; const vis = objs.filter((o) => { let q = o, sc = 1; while (q) { if (!q.visible) return false; sc *= Math.min(q.scale.x, q.scale.y, q.scale.z); q = q.parent; } return sc > 0.05; }).length; return { card, again, vis, tot: objs.length }; }, e.ent);
    n++;
    const want = (wc.head || wc.w).replace(/[.,;:!?”“"]+$/g, '').replace(/^[“"]+/, '');
    const probs = [];
    if (!r.card.replace(/[“”]/g, '').includes(want.replace(/[“”]/g, ''))) probs.push(`card "${r.card}" != "${want}"`);
    if (e.ent && !r.vis) probs.push(`ent ${e.ent} not visible`);
    if (r.again) rep++;
    const expectAgain = e.play === false ? false : typeof e.play === 'number' ? true : (wc.pos === 'verb' && !!e.ent);
    if (r.again !== expectAgain) probs.push(`again=${r.again} expected ${expectAgain}`);
    if (probs.length) { bad++; console.log(para, i, wc.w, '|', probs.join('; ')); }
  }
}
console.log('words', n, 'problems', bad, 'replay buttons', rep);
console.log('errors:', errs.join('\n') || 'none');
await b.close();
