// 阿拉伯语版的首页（LB_LOCALE=ar）：不用 3D 书桌，直接列出已经译好的各科、各册和活页，点一张就打开。
// Ammar 不懂中文：首页上只放译好的内容（书目在 tools/i18n/vite-plugin.mjs 的 arCatalog 里筛过、译过）。
import { getBook, bookList, bookHref } from '../content/index.js';
import { stamps } from '../ui/Panel.js';
import { PHYSICS, CHEMISTRY } from './syria.js';

// 物理、化学按叙利亚课程（年级 → 单元 → 实验）排；数学、地理还按书排
const SYRIA = { wuli: PHYSICS, huaxue: CHEMISTRY };
const GRADE = { 7: 'الصف السابع', 8: 'الصف الثامن', 9: 'الصف التاسع', 10: 'الصف العاشر', 11: 'الصف الحادي عشر', 12: 'الصف الثاني عشر (البكالوريا)', 13: 'تجارب إضافية' };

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
    if (SYRIA[s.key]) {
      const where = {};
      for (const b of books) for (const id of Object.keys(getBook(b.id).lessons)) where[id] ??= b.id;
      const list = SYRIA[s.key], cur = list.filter((x) => x.g <= 12), ok = cur.filter((x) => x.id && where[x.id]).length, extra = list.filter((x) => x.g > 12 && x.id && where[x.id]).length;          // g 13 = تجارب إضافية
      const grades = [...new Set(list.map((x) => x.g))];
      return el('section', { class: 'arh-subject', id: s.key, style: `--c:${s.color}` },
        el('h2', {}, el('span', { class: 'arh-icon' }, s.icon), s.name + ' · المنهاج السوري', el('small', {}, `${ok} تجربة متاحة من ${cur.length}` + (extra ? ` · و${extra} تجربة إضافية` : ''))),
        el('nav', { class: 'arh-grades' }, grades.map((g) => el('a', { href: `#${s.key}-${g}`, onclick: (e) => { e.preventDefault(); document.getElementById(`${s.key}-${g}`).scrollIntoView({ behavior: 'smooth' }); } }, GRADE[g].replace(' (البكالوريا)', '')))),
        grades.map((g) => {
          const items = list.filter((x) => x.g === g), units = [...new Set(items.map((x) => x.unit))];
          return el('div', { class: 'arh-book', id: `${s.key}-${g}` },
            el('h3', {}, GRADE[g]),
            units.flatMap((u) => [el('h4', { class: 'arh-unit' }, u), el('ul', {}, items.filter((x) => x.unit === u).map((x) => {
              const bid = x.id && where[x.id];
              const body = [el('b', {}, `${x.n}. ${x.title}`), x.blurb ? el('span', {}, x.blurb) : null, x.note ? el('em', {}, /^(تجربة إضافية|التجربة من)/.test(x.note) ? x.note : `نموذج مقارب: ${x.note}`) : null];
              return el('li', {}, bid ? el('a', { href: `${bookHref(bid)}#live=${x.id}`, class: done.has(x.id) ? 'done' : '' }, body)
                : el('div', { class: 'arh-none' }, el('b', {}, `${x.n}. ${x.title}`), el('span', {}, 'لا توجد محاكاة لهذه التجربة بعد')));
            }))]));
        }));
    }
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
  const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}
