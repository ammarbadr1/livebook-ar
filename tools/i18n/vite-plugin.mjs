// 阿拉伯语版：LB_LOCALE=ar npm run dev / build 时，把化学活页里的中文字符串换成 tools/i18n/ar/*.json 里的译文。
// 源码不动（上游更新后重新抽取、补译即可）。没译的字符串保持中文。
import fs from 'fs';
import path from 'path';
import { ROOT, scopeFiles, scopeLessons } from './scope.mjs';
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
    // 阿拉伯语版只放已经译好的书和活页（Ammar：首页上没译的都删掉）
    config: () => ({ define: { __LB_AR__: 'true' } }),
    transform(code, id) {
      const file = id.split('?')[0];
      if (file === path.join(ROOT, 'src/content/books.json')) return { code: arCatalog(JSON.parse(code), dict), map: null };
      if (!scope.has(file)) return null;
      return { code: applyDict(code, dict).code, map: null };
    },
    transformIndexHtml: { order: 'pre', handler(html) {
      for (const [zh, ar] of HTML_AR) html = html.split(zh).join(ar);
      return html.replace('</head>', `  <link rel="stylesheet" href="/src/i18n-${locale}.css" />\n  <script>document.documentElement.dataset.locale = '${locale}';</script>\n</head>`);
    } },
  };
}

// 书目：只留范围内的书和活页，书名、章节、图号换成阿拉伯语
const FIG = [[/^图(.+)$/, 'الشكل $1'], [/^实验活动(\d+)$/, 'النشاط التجريبي $1'], [/^实验(.+)$/, 'التجربة $1'], [/^实验$/, 'تجربة'], [/^探究$/, 'استقصاء'], [/^思考$/, 'فكّر'], [/^问题$/, 'مسألة']];
const fig = (f) => { for (const [re, to] of FIG) if (re.test(f)) return f.replace(re, to); return f; };
export function arCatalog(books, dict) {
  const keep = new Set(scopeLessons()), tr = (s) => dict[s] ?? s, out = {};
  for (const [id, b] of Object.entries(books)) {
    const lessons = Object.fromEntries(Object.entries(b.lessons).filter(([l]) => keep.has(l)).map(([l, m]) => [l, { ...m, title: tr(m.title), sec: tr(m.sec), fig: fig(m.fig), ...(m.cap && { cap: tr(m.cap) }) }]));
    if (!Object.keys(lessons).length) continue;
    out[id] = { ...b, title: tr(b.title), lessons, spots: b.spots.filter((s) => keep.has(s.lesson)).map((s) => ({ ...s, label: s.label.replace(/^(.+?) · 翻开活页$/, (_, f) => `${fig(f)} · افتح التجربة`) })) };
  }
  return JSON.stringify(out);
}

// index.html 里看得见的中文（加载页、顶栏、打不开时的说明卡）
const HTML_AR = [
  ['<html lang="zh-CN">', '<html lang="ar">'],
  ['<title>活页课本</title>', '<title>التجارب التفاعلية</title>'],
  ['aria-label="3D 课本"', 'aria-label="مشهد ثلاثي الأبعاد"'],
  ['<p class="loader-title">活页课本</p>', '<p class="loader-title">التجارب التفاعلية</p>'],
  ['正在翻开书本…', 'جارٍ التحميل…'],
  ['<b>活页课本</b>', '<b>التجارب التفاعلية</b>'],
  ['title="回到书桌，换一本书">‹ 书桌', 'title="العودة إلى قائمة التجارب">‹ الرئيسية'],
  ["'这个浏览器打不开活页课本的 3D 画面。'", "'هذا المتصفح لا يستطيع عرض المشهد ثلاثي الأبعاد.'"],
  ["'这个浏览器版本太旧，打不开活页课本。'", "'إصدار هذا المتصفح قديم جدًا.'"],
  ["'有些文件没下载下来，可能是网络不太好。'", "'لم يكتمل تنزيل بعض الملفات، ربما بسبب ضعف الاتصال.'"],
  ["'加载得有点久，可能是网络不太好，还在继续。'", "'التحميل يستغرق وقتًا، ربما بسبب ضعف الاتصال، وما زال مستمرًا.'"],
  ["'活页课本没能打开。'", "'تعذّر فتح الصفحة.'"],
  ["'还在打开…'", "'ما زال يُفتح…'"],
  ["'没能打开'", "'تعذّر الفتح'"],
  ["'有些内容没能打开'", "'تعذّر فتح بعض المحتوى'"],
  ['刷新再试', 'أعد التحميل'],
  ['>告诉我</a>', ' hidden>告诉我</a>'],
  ['请将文件下载到电脑，用新版 Chrome 或 Edge 打开。聊天软件的文件预览无法运行实验。', 'افتح الصفحة بإصدار حديث من Chrome أو Edge.'],
  ["'把压缩包<b>解压到电脑上</b>，用新版的 Chrome 或 Edge 打开里面的“活页课本.html”，不要在聊天软件里直接预览。'", "'افتح الملف على الحاسوب بإصدار حديث من Chrome أو Edge.'"],
  ["'看看网络通不通，再点<b>“刷新再试”</b>。还是不行的话：'", "'تحقّق من الاتصال بالإنترنت ثم اضغط <b>«أعد التحميل»</b>. وإن لم ينجح:'"],
  ["'在微信里：点右上角“···”，选<b>“在浏览器打开”</b>。'", "'افتح الرابط في متصفح خارجي.'"],
  ["'<b>电脑上使用更佳</b>：用新版的 Chrome 或 Edge 打开 livebook.derekfuture.club。'", "'<b>الأفضل على الحاسوب</b>: استخدم إصدارًا حديثًا من Chrome أو Edge.'"],
  ["'iPhone、iPad：系统升级到 iOS 15 以上，用 Safari 或 Chrome。'", "'iPhone وiPad: حدّث النظام إلى iOS 15 أو أحدث، واستخدم Safari أو Chrome.'"],
  ["'安卓手机：用 Chrome 或手机自带的浏览器。'", "'هواتف أندرويد: استخدم Chrome أو متصفح الهاتف.'"],
];
