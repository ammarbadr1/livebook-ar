// 英语 九年级上册 Unit 7 · Section A 1a–1d 听说 · 版本 D “先听见，再看见”（试做，给作者比较用）。
// 整套用版本 C，只换一件事：1b、1c 听的时候人不出现，屏幕上也没有字，只有他（她）的声音——站在那里的一团暖光尘，
// 跟着音节一胀一缩；说到关键处光尘停在那束冷光里，这时才出现带空的句子；老师按下揭晓，光尘聚成这个人，人在他的音乐世界里出现。
import C from './u7talkc.js';

export default {
  ...C,
  id: 'u7talkd',
  title: 'Feel the Rhythm：先听见，再看见（版本 D）',
  need: '先只听声音，听懂了，人才出现。',
  create() { return C.create({ blind: true }); },
};
