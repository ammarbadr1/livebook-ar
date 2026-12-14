# 开工说明：七下 Unit 1 Animal Friends（Malee 写大象）阅读活页

## 你要做的
把人教版英语七年级下册 Unit 1 Section B 1b 的阅读（Malee 写大象的帖子）做成英语阅读活页。
- 课 id：`u1elephant`
- 书：`yingyu-7x`
- 课文在 PDF 第 14 页（0 起算；印刷页 6），开头一句加四段。
- 课文用我们自己排的字。这篇在书上没有单独的标题，1b 题干给了三个备选标题，正确的是 B. My Favourite Animal: The Elephant。
  - 活页名就用这个标题；
  - 登记到书页上时框帖子开头 Hi, I’m Malee and I live in Thailand! 那一行。
- 做法和前面 16 篇完全一样：同一个引擎、同一套组装工具、同样的界面和交互。

## 先读这些（按顺序）
1. `QUALITY.md`（所有活页通用的原则，准确第一）
2. `DESIGN-英语.md`（本系列的要求，它引用 skill）
3. `.claude/skills/english-reading/SKILL.md`（阅读小剧场的通用做法，全部照它）
4. `tools/reading/README.md`（每课的源文件、步骤、检查脚本）
5. **方案（照它做）**：`tools/reading/lessons/u1elephant/方案.md`。这次作者不看方案，由我定；拿不准的列出来交回给我。
6. 参照：
   - 奥运第 3 段的场景代码：`tools/reading/lessons/u8games/scenes.js`，学怎么搭；
   - 秘密花园的取景：`tools/reading/lessons/u7garden/`，学怎么取景；
   - 最近做完的丑小鸭：`tools/reading/lessons/u8duck/`，看一整课的源文件怎么齐，七年级的词卡和拆句写到什么深浅；
   - 引擎就是 `src/lessons/u7stage.js`。
   - 只学做法，不搬它们的道具和资产。

## 这一课重点要做好的
1. **四层对应都做到**：
   - 句子推进场景；
   - 词对应东西和动作；
   - 关系词对应场景里的关系：
     - because：理由和喜欢的人一起亮；
     - different from：和别的动物比；
     - with their trunks：用鼻子；
     - like us：玩水、记得朋友、照顾别人；
     - when they don’t feel well；
     - however：转到危险；
   - 长难句拆开（方案里那三句，七年级拆浅一点）。
2. **形容词就是看得见的样子**：
   - strong、clever、huge、large、long、heavy、playful、great、kind，每个点下去都是看得见的样子，不加标签；
   - huge 靠和 Malee 比；
   - heavy 靠木头压得鼻子吃劲。
3. **单元语法**：
   - because 引出原因，词卡写清它回答 Why；
   - 名词复数：点 elephants、ears、trunks，亮的是一群或一对，词卡写清复数；
   - the baby ones 的 ones 指小象；
   - 句子成分照 `tools/reading/成分标签统一记录.md`。
4. **大象和泰国照事实演**：
   - 亚洲象，耳朵比非洲象小，扇起来时看得出大；
   - 游泳时鼻子伸出水面；
   - 象群照顾病弱的大象和小象；
   - 泰国大象日 3 月 13 日，拿不准的风俗不演；
   - 事实在词表里查证、记出处。
5. **第 4 段的分寸（七年级）**：
   - cut down：林边的树倒下、只剩树桩；
   - kill elephants for their ivory：不演杀戮、不出武器，用一头大象暗下去、淡掉交代；ivory 用摆着的象牙制品交代；
   - Let’s save the forests and not buy things made of ivory：树长回来，象牙制品退掉；
   - Every elephant counts：大象一头一头亮起来。
6. **升华在场景里，不加文字**：开头 Malee 和大象一家一起生活，结尾树长回来、大象一头头亮起来，Malee 还在它们旁边，回答 How are animals part of our lives?
7. **读后练习**：
   - 1c 五个问答：用现有题型改成选择或判断，原题问句不改，答案照课文。
   - 1d 思维导图：改成选词填空，答案照课文。
   - 2a、2b 不放。

## 这段时间新定的要求（前面几篇之后加的）
- **只演课文写到的，但可以有自己的设计**：
  - 不改文章和语言的意思，不造成误解，最好还能帮着演出某个词；
  - 不抢下一句的戏，不在最后一句之后加动作。
- **在别人的电脑上也要流畅**：
  - 活页是给老师和学生在各种电脑上用的，效果不打折，但不做白花的消耗；
  - 看不见的东西不跟着算，不变的东西不每帧重算，静止的零件可以合起来画；
  - 林子里成片的树用 InstancedMesh 一类的办法合起来画。不定具体数字。
- **每次改完都截图看画面，并数 WebGL 报错**：
  - 引擎打开时本来就有十来条 “Mismatch between texture format and sampler type”，数量不能比这个多；
  - 不要改阴影的开关，以前因为这个整屏发灰过。
- **规范**：英语术语用规范说法，比如名词复数、原因状语从句。

## 边界
- 只动这些：
  - `tools/reading/lessons/u1elephant/` 里的源文件；
  - 组装出来的 `src/lessons/u1elephant.js`；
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
   - huge 和 Malee 对比、鼻子搬木头、重逢缠鼻子、Every elephant counts，这四刻各一张。
3. 词卡、点画面、再演一遍、拆句、练习各自试过的结果。
4. WebGL 报错条数。
5. 没做好或拿不准的，列出来。
