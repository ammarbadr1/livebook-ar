import fs from 'node:fs';
import { lessonsOf } from './release-books.mjs';

const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));

export function addEnglishMedia(files, book) {
  const add = (url, mime) => {
    const data = fs.readFileSync('public' + url);
    if (!data.length) throw new Error('离线资源为空：' + url);
    files[url] = `data:${mime};base64,${data.toString('base64')}`;
  };
  for (const name of ['cobble', 'parquet', 'thatch', 'wall']) add('/english/u7c/stage/' + name + '.webp', 'image/webp');
  for (const lesson of lessonsOf(book)) {
    // 肖邦是阅读引擎的原型，后续阅读课的段落和词音清单由生成器维护。
    const source = 'tools/reading/lessons/' + lesson;
    const chopin = lesson === 'u7stage';
    const audio = chopin ? '/audio/yingyu-9s/u7a/local/holo/' : readJson(source + '/meta.json').audio;
    const paragraphs = chopin ? ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'] : Object.keys(readJson(source + '/words.json'));
    const wordTracks = chopin ? paragraphs : Object.keys(readJson(source + '/wordaud.json'));
    for (const key of paragraphs) add(audio + key + '.m4a', 'audio/mp4');
    for (const key of wordTracks) add(audio + 'words_' + key + '.m4a', 'audio/mp4');
    if (fs.existsSync('public' + audio + 'sfx_applause2.m4a')) add(audio + 'sfx_applause2.m4a', 'audio/mp4');
  }
}
