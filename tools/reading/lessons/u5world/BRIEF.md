# 照方案做一课：七下 Unit 5 “What is happening around the world right now?”，课 id `u5world`

方案已经定好：`u5world/方案.md`。这一课重点检验**现在进行时**怎么由世界本身呈现：同一时刻三座城市都在进行中（三只钟秒针同步、三种天光并排、城市长出来后都留在台上一直在动），以及 live side by side 这种一般现在时和进行时的对照。照方案做，不改方向；拿不准的在交回时写出来。

## 先读

1. `DESIGN-英语.md`，它开头引用 `.claude/skills/english-reading/SKILL.md`，两份都读。
2. `tools/reading/README.md`：源文件和字段、引擎接口、scenes.js 必须定义的名字、组装和检查命令、声音由本课自己合成。
3. 数据格式参考 `tools/reading/lessons/u8games/`（第 3 段）。
4. 标杆（作者认可的），学分寸和手艺，不搬东西：
   - 成品截图 `u5world/参照/`。
   - 奥运第 3 段场景代码 `tools/reading/lessons/u8games/scenes.js`；肖邦第 5 段场景代码 `/Users/scout911/.claude/jobs/20d8f2f2/tmp/rt/stage/scenes7.js`。
   - 最近做好的几课可以参考写法：`u6timo`（天色跟着时间走、钟）、`u7future`（现在和将来两块地、东西从书页长出来）、`u8talk`（人物表情和动作）、`u7trip`（换景的交接）。
   - 天色用 README 里的 `LESSON_SKY` 和 `mood(k, 快慢)`；需要更细的天色，在本课里自己调，不改引擎。
5. 引擎 `src/lessons/u7stage.js` 只按需查函数，不通读。

## 已备好

`u5world/`：meta、spec、words（3 段，朗读已合成）。书 id `yingyu-7x`。课文里重庆、内罗毕、纽约三处时间是留空的，朗读已经把 8 p.m.、3 p.m.、8 a.m. 读进去（words.json 里那三个 It’s / it’s 词位带 say 字段）；画面上用钟表示时间，词卡照原文。

## 你要写

- `paras_def.py`、`wordcards.json`（逐词五行）、`cards.json`、`exercise.json`（照方案第五节）、`scenes.js`、`entmap.json`（介词写 ground，每段写 pins 和 pick）。
- 写好 paras_def 后跑 `wordtts.py`。
- 飘出的短语：每段三到五个，从说到的东西正上方升起，避开手和脸，不出台子范围；`LESSON_PHRASE` 在 0.65–0.8 里调。
- 声音只在有意义的那一刻、在 scenes.js 里自己合成。

## 顺序

1. **先做第 1 步**：三只同步的钟、重庆和第 1 段（江、吊脚楼的灯火、游船、火锅、赶路回家的人和慢慢逛的人），内罗毕和纽约的位置先留好。组装，截图（`MOODS=none node /Users/scout911/.claude/jobs/20d8f2f2/tmp/night/shot.mjs u5world yingyu-7x <段> <秒> <输出目录>`），和标杆比，看了改大的。停下，回复截图路径、你的做法、你自己定的地方，等我看。
2. 我回复后做完其余各段和全部数据，跑 allwords、pickall、`LB_PORT=5223 node tools/qa.mjs u5world --flow`、换段和段内换景录帧（cast.mjs + flash.py），每段交一张截图。

## 前几课被退回过的地方（先避开）

- 书一直在画面里：台子立在摊开的课本上，四周看得到书，取景大小跟标杆截图一样，不让场景铺满屏幕。
- 整台戏完整落在画面里，不出屏幕边。
- 主角大到看得清动作和表情。
- 所有东西同一种立体风格、有厚度，不用平板剪影。
- 底座跟着内容走：室内是和墙对齐的地板，户外是自然的地面，不要一大块不规则的饼，也不留大片用不上的空地。
- 内容和课文严格一致：课文说“想做”的事不演成已经做了，地点放在课文说的地方。

## 限制

- 只写 `tools/reading/lessons/u5world/` 和 make_lesson 生成的 `src/lessons/u5world.js`、books.json 里它那一条。
- 不改引擎、DESIGN、skill、README、别的课；不提交 git；开发服务器在 5223，不要再开。
- 回复用中文。
