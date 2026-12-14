// 阿拉伯语版：LB_LOCALE=ar npm run dev / build 时，把化学活页里的中文字符串换成 tools/i18n/ar/*.json 里的译文。
// 源码不动（上游更新后重新抽取、补译即可）。没译的字符串保持中文。
import fs from 'fs';
import path from 'path';
import { ROOT, scopeFiles } from './scope.mjs';
import { applyDict } from './walk.mjs';

export function loadDict(locale) {
  const dir = path.join(ROOT, 'tools/i18n', locale), dict = {};
  if (!fs.existsSync(dir)) return dict;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) Object.assign(dict, JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  return dict;
}

export function i18nPlugin(locale) {
  if (!locale) return null;
  let dict = loadDict(locale), scope = new Set(scopeFiles().map((r) => path.join(ROOT, r)));
  return {
    name: 'livebook-i18n',
    enforce: 'pre',
    configureServer(server) {
      server.watcher.add(path.join(ROOT, 'tools/i18n', locale));
      server.watcher.on('change', (f) => { if (f.includes(`/tools/i18n/${locale}/`)) { dict = loadDict(locale); server.moduleGraph.invalidateAll(); server.ws.send({ type: 'full-reload' }); } });
    },
    transform(code, id) {
      const file = id.split('?')[0];
      if (!scope.has(file)) return null;
      return { code: applyDict(code, dict).code, map: null };
    },
    transformIndexHtml: { order: 'pre', handler(html) {
      return html.replace('</head>', `  <link rel="stylesheet" href="/src/i18n-${locale}.css" />\n  <script>document.documentElement.dataset.locale = '${locale}';</script>\n</head>`);
    } },
  };
}
