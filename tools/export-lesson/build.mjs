// 把英语 Section B 阅读（Reaching for the Stars）单独导出成一个双击就能打开的网页，给老师自己上课用。
// 里面有本机生成的课文朗读，所以导出的文件不进仓库、不上线（dist-export/ 和 assets.gen.js 都在 .gitignore 里）。
// 用法：node tools/export-lesson/build.mjs → dist-export/Unit6-SectionB-Reaching-for-the-Stars/ 和同名 .zip
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const HERE = fileURLToPath(new URL('.', import.meta.url));
const NAME = 'Unit6-SectionB-Reaching-for-the-Stars';
const HTML_NAME = 'Reaching for the Stars.html';
const ASSETS = [
  '/english/space/sky-ground.jpg', '/english/space/tower-sil.png', '/english/space/libai-sil.png', '/english/space/milkyway.jpg',
  ...['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'].map((k) => `/english/space/${k}.jpg`),
  '/english/space/saturn_ring.png', '/english/space/voyager.glb',
  '/audio/yingyu-9s/u6/hello-earth.m4a',
  '/audio/yingyu-9s/u6/local/cues.json', ...[1, 2, 3, 4].map((i) => `/audio/yingyu-9s/u6/local/p${i}.m4a`),
];
const MIME = { '.jpg': 'image/jpeg', '.png': 'image/png', '.glb': 'model/gltf-binary', '.m4a': 'audio/mp4', '.json': 'application/json' };
const README = `Reaching for the Stars（人教版英语九年级上册 Unit 6 Section B 阅读）

打开：双击“${HTML_NAME}”，用 Chrome 或 Edge 打开，不用联网。投屏时按 F11 全屏。

上课怎么用：
- 下一步：右下角“下一步 ▶”，或键盘 → / PageDown，翻页笔也可以；上一步：◀、← 或 PageUp。
- 每一段进来自动朗读，画面跟着句子走；空格暂停 / 接着读；暂停时按“下一步”就是一句一句推。
- 点下面课文里任何一句，就从那一句读。
- 右下角“字幕”三档：整段加中文 / 只留关键词 / 不显示；喇叭按钮开关音效。
- 最上面一排是章节，可以直接跳到某一段。
- 第 2 段读到 25 billion kilometres 之前会停下来：学生把旅行者 1 号拖到自己猜的位置，按“下一步”揭晓；点金色唱片能听到地球的问候。
- 结尾的台阶：点空格出答案，按“下一步”全部出来。

这份文件里有课文朗读，只供自己上课用，请不要外传。
`;

// 1. 资源变成 data: 地址，交给课文代码（kit/assetUrl.js 按原路径查）
const map = {};
for (const a of ASSETS) {
  const f = path.join(ROOT, 'public', a);
  if (!fs.existsSync(f)) throw new Error(`缺少 ${a}（朗读在本机 public/audio/yingyu-9s/u6/local，先生成）`);
  map[a] = `data:${MIME[path.extname(a)]};base64,${fs.readFileSync(f).toString('base64')}`;
}
const gen = path.join(HERE, 'assets.gen.js');
fs.writeFileSync(gen, `export default ${JSON.stringify(map)};\n`);

// 2. 打包成一个 JS，再整个塞进 HTML
try {
  execFileSync(process.execPath, [path.join(ROOT, 'node_modules/vite/bin/vite.js'), 'build', '--config', path.join(HERE, 'vite.config.mjs'), '--configLoader', 'native'], { stdio: 'inherit', env: { ...process.env, NODE_OPTIONS: '' }, cwd: ROOT });
} finally {
  fs.rmSync(gen, { force: true });          // 朗读不留在源码目录里
}
const build = path.join(ROOT, 'dist-export/build');
let html = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
const js = [];
html = html.replace(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/g, (_, f) => { js.push(f); return ''; });
if (js.length !== 1) throw new Error(`应该正好一个 JS 文件，实际 ${js.length} 个`);
const code = fs.readFileSync(path.join(build, js[0]), 'utf8').replace(/<\/(script)/gi, '<\\/$1');
html = html.replace('</body>', () => `<script type="module">${code}</script>\n</body>`);
fs.rmSync(build, { recursive: true, force: true });

// 3. 文件夹 + zip
const dir = path.join(ROOT, 'dist-export', NAME);
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, HTML_NAME), html);
fs.writeFileSync(path.join(dir, '打开说明.txt'), README);
const zip = zipFiles([{ name: `${NAME}/${HTML_NAME}`, data: Buffer.from(html, 'utf8') }, { name: `${NAME}/打开说明.txt`, data: Buffer.from(README, 'utf8') }]);
fs.writeFileSync(path.join(ROOT, 'dist-export', `${NAME}.zip`), zip);
console.log(`导出：dist-export/${NAME}/${HTML_NAME}（${(Buffer.byteLength(html) / 1048576).toFixed(1)} MB），zip ${(zip.length / 1048576).toFixed(1)} MB`);

function zipFiles(files) {
  const d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  const parts = [], dirs = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, 'utf8'), crc = zlib.crc32(f.data), body = zlib.deflateRawSync(f.data, { level: 9 });
    const h = Buffer.alloc(30);          // 本地文件头：UTF-8 文件名、deflate
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8); h.writeUInt16LE(time, 10); h.writeUInt16LE(date, 12);
    h.writeUInt32LE(crc, 14); h.writeUInt32LE(body.length, 18); h.writeUInt32LE(f.data.length, 22); h.writeUInt16LE(name.length, 26);
    parts.push(h, name, body);
    const c = Buffer.alloc(46);          // 目录项
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10); c.writeUInt16LE(time, 12); c.writeUInt16LE(date, 14);
    c.writeUInt32LE(crc, 16); c.writeUInt32LE(body.length, 20); c.writeUInt32LE(f.data.length, 24); c.writeUInt16LE(name.length, 28); c.writeUInt32LE(offset, 42);
    dirs.push(c, name);
    offset += 30 + name.length + body.length;
  }
  const cd = Buffer.concat(dirs), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}
