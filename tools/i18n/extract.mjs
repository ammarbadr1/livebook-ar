// 抽出化学活页里要翻的字符串：node tools/i18n/extract.mjs → tools/i18n/units.json（每条：原文、出现在哪些文件、风险标记）
// 已有的译文在 src/i18n/ar/*.json（按文件分），这里不动它们，只报还差多少。
import fs from 'fs';
import path from 'path';
import { ROOT, scopeFiles } from './scope.mjs';
import { findUnits } from './walk.mjs';
const units = {};
for (const rel of scopeFiles()) {
  const flat = (us) => us.flatMap((u) => [u, ...flat(u.inner || [])]);
  for (const u of flat(findUnits(fs.readFileSync(path.join(ROOT, rel), 'utf8')))) {
    const e = (units[u.key] ||= { kind: u.kind, files: [], risky: [] });
    if (!e.files.includes(rel)) e.files.push(rel);
    if (u.risky && !e.risky.includes(u.risky)) e.risky.push(u.risky);
  }
}
fs.writeFileSync(path.join(ROOT, 'tools/i18n/units.json'), JSON.stringify(units, null, 1));
const n = Object.keys(units).length, risky = Object.values(units).filter((u) => u.risky.length).length;
console.log(`${n} strings, ${risky} risky`);
