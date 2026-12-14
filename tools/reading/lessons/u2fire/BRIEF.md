# 开工说明：八下 Unit 2 A Cooking Accident 阅读活页

## 你要做的
把人教版英语八年级下册 Unit 2 Section B 1b 的阅读 A Cooking Accident 做成英语阅读活页。
- 课 id：`u2fire`
- 书：`yingyu-8x`
- 课文从 PDF 第 24 页开始（0 起算；印刷页 16）。结尾 “Are you OK?” 到 “Anything but fried chicken” 印在 PDF 第 25 页的题目下面，也是课文，一起读、一起演。课文用我们自己排的字，登记到书页上时只框第 24 页的文章标题。
- 做法和前面 16 篇完全一样：同一个引擎、同一套组装工具、同样的界面和交互。

## 先读这些（按顺序）
1. `QUALITY.md`（所有活页通用的原则，准确第一）
2. `DESIGN-英语.md`（本系列的要求，它引用 skill）
3. `.claude/skills/english-reading/SKILL.md`（阅读小剧场的通用做法，全部照它）
4. `tools/reading/README.md`（每课的源文件、步骤、检查脚本）
5. **方案（照它做）**：`tools/reading/lessons/u2fire/方案.md`。这次作者不看方案，由我定；拿不准的列出来交回给我。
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
     - while：两件事同时在台上；
     - followed：Allen 在前、James 在后；
     - so … that：离太近，火苗才跳上身；
     - instead：手从水龙头移到灭火器；
     - by rolling：靠打滚灭火；
   - 长难句拆开（方案里那三句）。
2. **剖开的两居室**：左边厨房、右边客厅，中间一道门。James 去客厅以后，锅里的油还在热、在冒烟，台上一直看得见，读者比两个人先看到危险。烟飘进客厅时 Allen 停下、抬头。
3. **火要像火**：
   - 烟、火苗有体积和动势，雾灰里也读得出是火；
   - 火是全篇的强调色，只在锅里、火苗上和衬衫着火那一下，扑灭以后颜色退回去；
   - 衣服着火是扑倒、打滚灭的；
   - 油火不能用水，Allen 只是想到这一点，不演水泼上去。
4. **单元语法**：
   - 反身代词，课文里两种用法各一处：
     - 点 themselves，亮两个人自己在做的事；
     - 点 himself，亮扑倒在地的 James 本人；
     - 词卡写清这两种用法的区别。
   - 结尾的 should / could：James 用 should 提建议，Allen 用 could 应下来，词卡写清。
   - 句子成分照 `tools/reading/成分标签统一记录.md`。
5. **升华在场景里，不加文字**：书页上印着 1a 的问题 Do you know what to do if oil catches fire?。Allen 停手、改拿灭火器的那一刻就是答案，这一刻要演得最清楚。
6. **读后练习**：
   - 1c 六件事排顺序：原题六句一字不改，答案对照课文核实。引擎没有排序题，用现有的配对做，每件事配到它的顺序号。
   - 1d 摘要填空：改成选词或选短语填空，答案照课文、和 1c 对得上。
   - 1e 开放题不放。

## 这段时间新定的要求（前面几篇之后加的）
- **只演课文写到的，但可以有自己的设计**：
  - 不改文章和语言的意思，不造成误解，最好还能帮着演出某个词；
  - 不抢下一句的戏，不在最后一句之后加动作。
- **在别人的电脑上也要流畅**：
  - 活页是给老师和学生在各种电脑上用的，效果不打折，但不做白花的消耗；
  - 看不见的东西不跟着算，不变的东西不每帧重算，静止的零件可以合起来画；
  - 火和烟的粒子数量要克制。不定具体数字。
- **每次改完都截图看画面，并数 WebGL 报错**：
  - 引擎打开时本来就有十来条 “Mismatch between texture format and sampler type”，数量不能比这个多；
  - 不要改阴影的开关，以前因为这个整屏发灰过。
- **规范**：活页名用课文标题 A Cooking Accident；英语术语用规范说法，比如反身代词、宾语从句、定语从句。

## 边界
- 只动这些：
  - `tools/reading/lessons/u2fire/` 里的源文件；
  - 组装出来的 `src/lessons/u2fire.js`；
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
   - 油在冒烟而两个人在客厅、锅着火、Allen 改拿灭火器，这三刻各一张。
3. 词卡、点画面、再演一遍、拆句、练习各自试过的结果。
4. WebGL 报错条数。
5. 没做好或拿不准的，列出来。
