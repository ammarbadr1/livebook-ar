// 把网站里的一个活页（连同它那本书的书桌场景）单独导出成一个双击就能打开的 HTML，给老师自己上课用。
// 做法：离线版的打包（vite --mode offline，只带这一本书），把这一课用到的朗读变成 data: 地址塞进去，打开时直接翻到这一课。
// 里面有本机生成的朗读，所以导出的文件不进仓库、不上线（放在 dist-export/）。
// 用法：node tools/export-lesson/live.mjs <书 id> <课 id> <这一课用到的文件夹（public 下，逗号分隔）> <输出文件名>
// 例：node tools/export-lesson/live.mjs yingyu-9s u7stage /audio/yingyu-9s/u7a/local/holo/,/english/u7c/stage/ "Chopin 肖邦"
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const [BOOK, LESSON, DIRS, NAME] = process.argv.slice(2);
if (!BOOK || !LESSON || !DIRS || !NAME) { console.error('用法：node tools/export-lesson/live.mjs <书 id> <课 id> <文件夹,文件夹> <输出文件名>'); process.exit(1); }
const OUT = path.join(ROOT, 'dist-export', `live-${LESSON}`);
const MIME = { '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.glb': 'model/gltf-binary' };

// 1. 只带这一本书的离线版
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build', '--configLoader', 'native', '--mode', 'offline', '--outDir', OUT, '--logLevel', 'warn'], {
  cwd: ROOT, stdio: 'inherit', env: { ...process.env, NODE_OPTIONS: '', LB_OFFLINE_BOOKS: BOOK },
});

// 2. 朗读、贴图变成 data: 地址
const map = {};
for (const d of DIRS.split(',')) {
  const dir = path.join(ROOT, 'public', d);
  for (const f of fs.readdirSync(dir)) {
    const m = MIME[path.extname(f)]; if (!m) continue;
    map[path.posix.join(d, f)] = `data:${m};base64,${fs.readFileSync(path.join(dir, f)).toString('base64')}`;
  }
}
if (!Object.keys(map).length) throw new Error(`${DIRS} 里没有可用的文件`);

// 3. 打开前先装好：音频和 fetch 按原路径换成 data: 地址；地址栏改成直接翻到这一课
const prelude = `(() => {
  const M = ${JSON.stringify(map)};
  const K = Object.keys(M);
  const fix = (u) => { if (typeof u !== 'string' || u.startsWith('data:')) return u; if (M[u]) return M[u]; const k = K.find((k) => u.endsWith(k)); return k ? M[k] : u; };
  for (const C of [HTMLMediaElement, HTMLImageElement]) { const d = Object.getOwnPropertyDescriptor(C.prototype, 'src'); Object.defineProperty(C.prototype, 'src', { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, fix(v)); } }); }
  const sa = Element.prototype.setAttribute; Element.prototype.setAttribute = function (k, v) { return sa.call(this, k, k === 'src' && (this instanceof HTMLMediaElement || this instanceof HTMLImageElement) ? fix(v) : v); };
  const OA = window.Audio; window.Audio = function (u) { const a = new OA(); if (u !== undefined) a.src = u; return a; }; window.Audio.prototype = OA.prototype;
  const of = window.fetch; window.fetch = (u, o) => of(typeof u === 'string' ? fix(u) : u, o);
  if (!location.hash.includes('live=')) history.replaceState(null, '', location.pathname + '?book=${BOOK}#live=${LESSON}');
})();`;

// 4. 合成一个 HTML
let html = fs.readFileSync(path.join(OUT, 'index.html'), 'utf8');
const js = [], css = [];
html = html.replace(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/g, (_, f) => { js.push(f); return ''; });
html = html.replace(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/g, (_, f) => { css.push(f); return ''; });
if (js.length !== 1) throw new Error(`应该正好一个 JS 文件，实际 ${js.length} 个`);
const code = fs.readFileSync(path.join(OUT, js[0]), 'utf8').replace(/<\/(script)/gi, '<\\/$1');
html = html.replace('<head>', () => `<head>\n<script>${prelude.replace(/<\/(script)/gi, '<\\/$1')}</script>`);
html = html.replace('</head>', () => `${css.map((f) => `<style>${fs.readFileSync(path.join(OUT, f), 'utf8')}</style>`).join('')}\n</head>`);
html = html.replace('</body>', () => `<script type="module">${code}</script>\n</body>`);
fs.rmSync(path.join(OUT, 'assets'), { recursive: true, force: true });
fs.rmSync(path.join(OUT, 'index.html'));
const file = path.join(OUT, `${NAME}.html`);
fs.writeFileSync(file, html);
console.log(`${file}（${(Buffer.byteLength(html) / 1024 / 1024).toFixed(1)} MB）`);
