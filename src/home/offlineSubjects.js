export const OFFLINE_SUBJECTS = [
  { slug: 'physics', label: '物理', htmlMB: 15, zipMB: 8 },
  { slug: 'chemistry', label: '化学', htmlMB: 15, zipMB: 8 },
  { slug: 'geography', label: '地理', htmlMB: 21, zipMB: 13 },
  { slug: 'math', label: '数学', htmlMB: 13, zipMB: 7 },
  { slug: 'english-7-1', bookId: 'yingyu-7s', label: '英语七上', htmlMB: 19, zipMB: 11 },
  { slug: 'english-7-2', bookId: 'yingyu-7x', label: '英语七下', htmlMB: 21, zipMB: 13 },
  { slug: 'english-8-1', bookId: 'yingyu-8s', label: '英语八上', htmlMB: 24, zipMB: 15 },
  { slug: 'english-8-2', bookId: 'yingyu-8x', label: '英语八下', htmlMB: 26, zipMB: 16 },
  { slug: 'english-9-1', bookId: 'yingyu-9s', label: '英语九上', htmlMB: 32, zipMB: 20 },
];

export function includesBook(pack, book) {
  return pack.bookId ? pack.bookId === book.id : pack.label === book.title.split(' ')[0];
}

export const offlinePath = (subject, extension) => `/offline-${subject.slug}.${extension}`;
export const offlineFolder = (subject) => `活页课本-${subject.label}`;
export const offlineHtmlName = (subject) => `${offlineFolder(subject)}.html`;
export const offlineZipName = (...subjects) => `活页课本（${subjects.map(({ label }) => label).join('、')}离线版）.zip`;
