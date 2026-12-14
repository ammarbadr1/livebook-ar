# 开工说明：九上 Unit 2 The Inspiring Seed Scientist 阅读活页

## 你要做的
把人教版英语九年级上册 Unit 2 Section B 1b 的阅读 The Inspiring Seed Scientist 做成英语阅读活页。
- 课 id：`u2seeds`
- 书：`yingyu-9s`
- 课文在 PDF 第 24 页（0 起算；印刷页 16），五段。课文用我们自己排的字，登记到书页上时只框文章标题。
- 做法和前面 16 篇完全一样：同一个引擎、同一套组装工具、同样的界面和交互。

## 先读这些（按顺序）
1. `QUALITY.md`（所有活页通用的原则，准确第一）
2. `DESIGN-英语.md`（本系列的要求，它引用 skill）
3. `.claude/skills/english-reading/SKILL.md`（阅读小剧场的通用做法，全部照它）
4. `tools/reading/README.md`（每课的源文件、步骤、检查脚本）
5. **方案（照它做）**：`tools/reading/lessons/u2seeds/方案.md`。这次作者不看方案，由我定；拿不准的列出来交回给我。
6. 参照：
   - 奥运第 3 段的场景代码：`tools/reading/lessons/u8games/scenes.js`，学怎么搭；
   - 秘密花园的取景：`tools/reading/lessons/u7garden/`，学怎么取景；
   - 最近做完的丑小鸭：`tools/reading/lessons/u8duck/`，看一整课的源文件怎么齐；
   - 引擎就是 `src/lessons/u7stage.js`。
   - 只学做法，不搬它们的道具和资产。

## 这一课重点要做好的
1. **四层对应都做到**：
   - 句子推进场景；
   - 词对应东西和动作；
   - 关系词对应场景里的关系：
     - including：包括我们吃的作物的种子；
     - when he was young、after he became a professor：时间先后；
     - but：病倒了，但总是接着干；
     - together：他和团队一起；
     - more than：不只是一大堆种子；
   - 长难句拆开（方案里那三句）。
2. **真实人物**：
   - 钟扬教授，样子要认得出（眼镜、户外装、背包），庄重，不脸谱化；
   - 车祸只用“消息”交代，不演事故本身；
   - 第 1 段（2017）到第 2 段（1964）是时间倒回，要有设计的过渡。
3. **种子库和通到高原的路**：
   - 一边是一格格存着种子的瓶子排成的墙，一边是从平地升到高原的路；
   - 西藏那一排先是空的，他采回的种子一格格填上；
   - more than 40 million seeds from over 1,000 types of plants，数量要真的显出来，不靠堆小人。
4. **单元语法：it 作形式主语**：
   - 课文三句，见方案；
   - to do 那件事就是台上正在发生的；
   - 词卡写清 it 指后面的 to do，形容词说人用 of、说这件事用 for。
   - 过去完成时不在课标里：had died、had spent 只在词卡用大白话说时间先后；
   - the news that… 词卡说 that 后面讲的是什么消息，不用“同位语从句”这个词；
   - 句子成分照 `tools/reading/成分标签统一记录.md`。
5. **看上下文猜词（课本的策略框）**：
   - brave 是动词，场景就是它的上下文：他顶着风雪、一步步往高处走；
   - lives on：他不在了，学生们还在那条路上走。
   - 这两处就是 1e 的两句，要演得最清楚。
6. **升华在场景里，不加文字**：最后一句时，库里的一粒种子长成大树，树下是后来的人，“前人栽树，后人乘凉”不用写出来。树长成就停住。
7. **读后练习**：
   - 1c 五段配段意：原题，P1-B、P2-D、P3-E、P4-A、P5-C。
   - 1d 时间线：A 到 F 六件事排进时间线，空改成选词，答案照课文。
   - 1e、1f 开放题不放。

## 这段时间新定的要求（前面几篇之后加的）
- **只演课文写到的，但可以有自己的设计**：
  - 不改文章和语言的意思，不造成误解，最好还能帮着演出某个词；
  - 不抢下一句的戏，不在最后一句之后加动作。
- **在别人的电脑上也要流畅**：
  - 活页是给老师和学生在各种电脑上用的，效果不打折，但不做白花的消耗；
  - 看不见的东西不跟着算，不变的东西不每帧重算，静止的零件可以合起来画；
  - 一面墙的种子瓶用 InstancedMesh 一类的办法合起来画。不定具体数字。
- **每次改完都截图看画面，并数 WebGL 报错**：
  - 引擎打开时本来就有十来条 “Mismatch between texture format and sampler type”，数量不能比这个多；
  - 不要改阴影的开关，以前因为这个整屏发灰过。
- **规范**：活页名用课文标题 The Inspiring Seed Scientist；英语术语用规范说法，比如形式主语、被动语态、定语从句；中文人名写拼音 Zhong Yang。

## 边界
- 只动这些：
  - `tools/reading/lessons/u2seeds/` 里的源文件；
  - 组装出来的 `src/lessons/u2seeds.js`；
  - make_lesson.py 自动登记进 `src/content/books.json` 的这一课。
- 不改引擎 `src/lessons/u7stage.js`，不改 `src/lessons/kit/`，不碰别的课。
- 不要对别的课跑 make_lesson.py：它会把那一课重新登记进书里，草稿课会冒出来。
- 同时还有一个做课的子代理在做另一课，各管各的目录。make_lesson.py 会改 books.json，每次跑完都检查自己这一课登记上了，也别动别人那一课的登记。
- 开发服务器已经在 5223 跑着，不要重启。测试页面里把 WebSocket 换成空壳，不连热更新。
- 所有命令都先 `cd /Users/scout911/dev/mp/livebook/.claude/worktrees/english`，shell 的当前目录会悄悄回到主仓库。
- 不提交、不推送 git，做完我来提交。

## 交回来的东西
1. 能打开、从头走到尾的活页。
2. 截图，路径写清楚：
   - 每段段末一张；
   - 时间倒回、顶着风雪往上走、种子库亮满、种子长成树，这四刻各一张。
3. 词卡、点画面、再演一遍、拆句、练习各自试过的结果。
4. WebGL 报错条数。
5. 没做好或拿不准的，列出来。
