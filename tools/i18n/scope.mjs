// 阿拉伯语版要翻译的文件：化学各册的活页 + 它们（在 src/lessons、src/ui/Panel.js 里）直接或间接导入的模块
import fs from 'fs';
import path from 'path';
export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
export function scopeLessons() {
  const books = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/books.json'), 'utf8'));
  const phys = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/i18n/physics-lessons.json'), 'utf8')));          // 物理：Ammar 另外译好的那些（patch 直接改了源码），其余物理活页不放
  return Object.values(books).filter((b) => /^(化学|数学|地理|物理) /.test(b.title)).flatMap((b) => Object.keys(b.lessons).filter((l) => !b.title.startsWith('物理') || phys.has(l))).filter((l) => !SKIP_LESSONS.includes(l));
}
// 地理：Ammar 要求跳过专讲中国地理环境的活页（三级阶梯、束水攻沙、二十四节气、黄河调沙）
const SKIP_LESSONS = ['jieti', 'shushui', 'jieqi', 'basin', 'shuitu'];          // shuitu：黄土高原（中国区域地理）
const SHELL = ['src/live/LiveLayer.js', 'src/ui/tips.js', 'src/live/World.js'];          // 活页外面那一圈（main.js 直接导入的）
const EXTRA = ['src/ui/Panel.js', 'src/live/LiveLayer.js', 'src/live/ink.js', 'src/live/paper.js', 'src/ui/tips.js', 'src/ui/landscapeHint.js', 'src/live/World.js', 'src/live/WorldNotebook.js'];
const inScope = (rel) => /\.m?js$/.test(rel) && rel.startsWith('src/lessons/') || EXTRA.includes(rel);
export function scopeFiles() {
  const seen = new Set(), todo = [...scopeLessons().map((l) => `src/lessons/${l}.js`), ...SHELL];
  while (todo.length) {
    const rel = todo.pop(); if (seen.has(rel)) continue;
    const abs = path.join(ROOT, rel); if (!fs.existsSync(abs)) continue;
    seen.add(rel);
    const src = fs.readFileSync(abs, 'utf8');
    for (const m of src.matchAll(/(?:import|export)\s[^'"]*?from\s*['"](\.[^'"]+)['"]|import\(\s*['"](\.[^'"]+)['"]\s*\)/g)) {
      const dep = path.relative(ROOT, path.resolve(path.dirname(abs), m[1] || m[2]));
      if (inScope(dep)) todo.push(dep);
    }
  }
  return [...seen].sort();
}
if (process.argv[1] === new URL(import.meta.url).pathname) console.log(scopeFiles().join('\n'));
