// 阿拉伯语版的首页（LB_LOCALE=ar）：不用 3D 书桌，直接列出已经译好的各科、各册和活页，点一张就打开。
// Ammar 不懂中文：首页上只放译好的内容（书目在 tools/i18n/vite-plugin.mjs 的 arCatalog 里筛过、译过）。
import { getBook, bookList, bookHref } from '../content/index.js';
import { stamps } from '../ui/Panel.js';

const SUBJECTS = [
  { key: 'wuli', name: 'الفيزياء', color: '#2f7bb5', icon: '⚛' },
  { key: 'huaxue', name: 'الكيمياء', color: '#6a58b0', icon: '⚗' },
  { key: 'shuxue', name: 'الرياضيات', color: '#1f93b8', icon: '∑' },
  { key: 'dili', name: 'الجغرافيا', color: '#2f8f7a', icon: '◍' },
];

const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  for (const c of kids.flat()) if (c != null) e.append(c);
  return e;
};

export async function bootHomeAr() {
  // 旧链接 /#live=front：找到那张活页所在的书，直接打开
  const q = new URLSearchParams(location.hash.slice(1));
  if (q.has('live')) {
    const b = bookList().find((x) => getBook(x.id).lessons[q.get('live')]);
    if (b) { location.replace(`${bookHref(b.id)}${location.hash}`); return; }
  }
  document.title = 'التجارب التفاعلية';
  document.body.classList.add('ar-home'); document.documentElement.classList.add('ar-home-html');          // 手机上 html.phone 把 body 固定住，首页要能正常滚动
  document.querySelector('#loader')?.remove();

  const done = { has: (id) => stamps.has(id) };
  const books = bookList();
  const sections = SUBJECTS.map((s) => {
    const bs = books.filter((b) => b.id.startsWith(s.key + '-'));
    if (!bs.length) return null;
    const total = bs.reduce((n, b) => n + Object.keys(getBook(b.id).lessons).length, 0);
    return el('section', { class: 'arh-subject', id: s.key, style: `--c:${s.color}` },
      el('h2', {}, el('span', { class: 'arh-icon' }, s.icon), s.name, el('small', {}, `${total} تجربة`)),
      bs.map((b) => {
        const c = getBook(b.id), ls = Object.entries(c.lessons);
        return el('div', { class: 'arh-book' },
          el('h3', {}, b.title.replace(/^[^·]+·\s*/, '')),
          el('ul', {}, ls.map(([id, m]) => el('li', {},
            el('a', { href: `${bookHref(b.id)}#live=${id}`, class: done.has(id) ? 'done' : '' },
              el('b', {}, m.title),
              el('span', {}, [m.sec, m.fig].filter(Boolean).join(' · ')))))));
      }));
  }).filter(Boolean);

  const nav = el('nav', { class: 'arh-nav' }, SUBJECTS.filter((s) => books.some((b) => b.id.startsWith(s.key + '-')))
    .map((s) => el('a', { href: `#${s.key}`, style: `--c:${s.color}`, onclick: (e) => { e.preventDefault(); document.getElementById(s.key).scrollIntoView({ behavior: 'smooth' }); } }, s.icon + ' ' + s.name)));

  const page = el('main', { class: 'arh', dir: 'rtl', lang: 'ar' },
    el('header', {},
      el('a', { class: 'arh-back', href: location.pathname }, '‹ المكتب'),
      el('h1', {}, 'التجارب التفاعلية'),
      el('p', {}, 'تجارب ثلاثية الأبعاد مأخوذة من كتب الفيزياء والكيمياء والرياضيات والجغرافيا. اختر تجربة لتفتحها: توقّع أولًا، ثم جرّب بنفسك، ثم قارن بخلاصة الكتاب.'),
      nav),
    sections,
    el('footer', {}, 'مبني على مشروع ', el('a', { href: 'https://github.com/derekfuture/livebook', target: '_blank', rel: 'noopener' }, 'livebook'),
      ' · الترخيص CC BY-NC-SA 4.0 · الترجمة العربية: نسخة تعليمية غير تجارية'));
  document.body.append(page);
  const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}
