# 照方案做一课：七下 Unit 7 “A Day to Remember”，课 id `u7trip`

方案已经定好：`u7trip/方案.md`（读要求、语言结构怎么让世界呈现、台上的地方、逐句怎么演和词落在哪、读后练习）。你照它做，不改方向；拿不准的在交回时写出来。

## 先读

1. `DESIGN-英语.md`，它开头引用 `.claude/skills/english-reading/SKILL.md`，两份都读。
2. `tools/reading/README.md`：每课的源文件和字段、引擎接口、scenes.js 必须定义的名字、动作库、天色、底座、组装和检查命令。
3. 数据格式参考 `tools/reading/lessons/u8games/` 的 `paras_def.py`、`wordcards.json`、`entmap.json`、`exercise.json`（第 3 段），只看格式。
4. **标杆**（作者认可的两课），学分寸和手艺，不搬东西：
   - 成品截图：`u7trip/参照/`。
   - 奥运第 3 段场景代码：`tools/reading/lessons/u8games/scenes.js` 里第 3 段相关部分。
   - 肖邦第 5 段场景代码：`/Users/scout911/.claude/jobs/20d8f2f2/tmp/rt/stage/scenes7.js` 里第 5 段相关部分。
   - 引擎 `src/lessons/u7stage.js` 只按需查函数，不通读。

## 已备好

`u7trip/`：meta、spec、words（三段，词的框和朗读时间都有，朗读已合成）。书 id `yingyu-7x`（七下，刚登记，书页图已渲染）。

## 你要写

`paras_def.py`（句子、意群、每段一句拆句、飘出的短语、note/noteOf、refs）、`wordcards.json`（每个词五行，逐词写）、`cards.json`、`exercise.json`（照方案第六节）、`scenes.js`、`entmap.json`。写好 paras_def 后跑 `wordtts.py`（命令见 README）。

## 顺序

1. **先做台上的地方和第 2 段**：农场（大棚、草莓地、篮子、通到餐桌的小路）、人物、第 2 段逐句的动作和太阳从上午到下午。组装（`python3 tools/reading/make_lesson.py tools/reading/lessons/u7trip`），截几张图（`MOODS=none node /Users/scout911/.claude/jobs/20d8f2f2/tmp/night/shot.mjs u7trip yingyu-7x p2 <秒> <输出目录>`），和标杆截图比，看了再改大的（是不是一个地方、人看不看得清在做什么、语言结构是不是由世界呈现出来）。然后停下，回复截图路径，等我看。
2. 我回复后做完第 1、3 段和全部数据，跑 allwords、pickall、`LB_PORT=5223 node tools/qa.mjs u7trip --flow`、换段录帧（cast.mjs + flash.py），每段交一张截图。

## 限制

- 只写 `tools/reading/lessons/u7trip/` 和 make_lesson 生成的 `src/lessons/u7trip.js`、books.json 里它那一条。
- 不改引擎、DESIGN、skill、README、别的课；不提交 git；开发服务器在 5223，不要再开。
