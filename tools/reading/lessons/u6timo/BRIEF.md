# 照方案做一课：七上 Unit 6 “One of Timo’s School Days”，课 id `u6timo`

方案已经定好：`u6timo/方案.md`。这一课重点检验**时间的说法**怎么由世界本身呈现（at + 钟点是一点、45 minutes long / for an hour 是一段、around 是大约、between lessons、after / then 的先后、Every Tuesday），天色严格跟着课文说到的钟点走（赫尔辛基的十二月）。照方案做，不改方向；拿不准的在交回时写出来。

## 先读

1. `DESIGN-英语.md`，它开头引用 `.claude/skills/english-reading/SKILL.md`，两份都读。
2. `tools/reading/README.md`：源文件和字段、引擎接口、scenes.js 必须定义的名字、组装和检查命令、声音由本课自己合成。
3. 数据格式参考 `tools/reading/lessons/u8games/`（第 3 段）。
4. 标杆（作者认可的），学分寸和手艺，不搬东西：成品截图 `u6timo/参照/`；奥运第 3 段场景代码 `tools/reading/lessons/u8games/scenes.js`；肖邦第 5 段场景代码 `/Users/scout911/.claude/jobs/20d8f2f2/tmp/rt/stage/scenes7.js`。另外 `tools/reading/lessons/u7trip/scenes.js` 里第 3 段“农场依次沉下、家里长出来”的换景、`tools/reading/lessons/u3school/scenes.js` 的人物和时间说法可以参考写法。天色用 README 里的 `LESSON_SKY` 和 `mood(k, 快慢)`；需要比这四档更细的天色（比如黎明前的蓝），在本课里自己调灯光和天空颜色，不改引擎。
5. 引擎 `src/lessons/u7stage.js` 只按需查函数，不通读。

## 已备好

`u6timo/`：meta、spec、words（四段，朗读已合成）。书 id `yingyu-7s`。

## 你要写

`paras_def.py`、`wordcards.json`（逐词五行）、`cards.json`、`exercise.json`（照方案第五节）、`scenes.js`、`entmap.json`；写好 paras_def 后跑 `wordtts.py`。飘出的短语：每段三到五个，从说到的东西上方升起，避开手和脸，`LESSON_PHRASE` 按画面调（0.65–0.8）。声音只在有意义的那一刻、在 scenes.js 里自己合成。

## 顺序

1. **先做 Timo 家和第 1 段**（剖开的房子、窗外 7:40 的夜色、日历上所有星期二亮、闹钟、收音机、出门走雪路到学校时天色转成黎明前的蓝），组装，截图（`MOODS=none node /Users/scout911/.claude/jobs/20d8f2f2/tmp/night/shot.mjs u6timo yingyu-7s p1 <秒> <输出目录>`），和标杆比，看了改大的。停下，回复截图路径，等我看。
2. 我回复后做完其余三段和全部数据，跑 allwords、pickall、`LB_PORT=5223 node tools/qa.mjs u6timo --flow`、换段和换景录帧（cast.mjs + flash.py），每段交一张截图。

## 限制

- 只写 `tools/reading/lessons/u6timo/` 和 make_lesson 生成的 `src/lessons/u6timo.js`、books.json 里它那一条。
- 不改引擎、DESIGN、skill、README、别的课；不提交 git；开发服务器在 5223，不要再开。
