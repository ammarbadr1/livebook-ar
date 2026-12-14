# 照方案做一课：珠峰 `u4peak5`

方案已经定好：`u4peak5/方案.md`。你照它把画面做出来，不改方向；拿不准的地方在交回时写出来。

## 先读

1. `DESIGN-英语.md`，它开头引用 `.claude/skills/english-reading/SKILL.md`，两份都读。
2. `tools/reading/README.md`：引擎接口、scenes.js 必须定义的名字、数据格式、动作库、天色、底座、组装和检查命令。
3. **标杆**（作者认可的两课），学分寸和手艺，不搬东西：
   - 成品截图：`u4peak5/参照/`。
   - 奥运第 3 段场景代码：`tools/reading/lessons/u8games/scenes.js` 里第 3 段相关部分。
   - 肖邦第 5 段场景代码：`/Users/scout911/.claude/jobs/20d8f2f2/tmp/rt/stage/scenes7.js` 里第 5 段相关部分。
   - 引擎 `src/lessons/u7stage.js` 只按需查函数，不通读。

**不要打开任何以前做过的珠峰**：`tools/reading/lessons/u4peak/`、`src/lessons/u4peak.js`、桌面上的废弃文件夹。画面从零做，山、岩壁、云海、人物造型都自己建。

## 已备好

`u4peak5/` 里：meta、spec、words（朗读已合成）、wordaud、paras_def、wordcards、cards、exercise，直接用。你写 `scenes.js` 和 `entmap.json`。书 id `yingyu-8x`。

## 顺序

1. **先做台上的地方和第 3 段**：云海、矮峰、珠峰峰顶金字塔、第二台阶和连到峰顶的山脊、第 3 段的人和人梯、入夜。组装（`python3 tools/reading/make_lesson.py tools/reading/lessons/u4peak5`），截几张图（`MOODS=none node /Users/scout911/.claude/jobs/20d8f2f2/tmp/night/shot.mjs u4peak5 yingyu-8x p3 <秒> <输出目录>`，`MOODS=none` 表示用课里自己的天色），和标杆截图比，看了再改大的（是不是一个地方、珠峰有没有分量、人看不看得清）。然后停下，回复我截图路径，等我看。
2. 我回复后，做完其余四段和数据，跑 allwords、pickall、`LB_PORT=5223 node tools/qa.mjs u4peak5 --flow`、换段录帧（cast.mjs + flash.py），每段交一张截图。

## 限制

- 只写 `tools/reading/lessons/u4peak5/` 和 make_lesson 生成的 `src/lessons/u4peak5.js`、books.json 里它那一条。
- 不改引擎、DESIGN、skill、README、别的课；不提交 git；开发服务器已开在 5223，不要再开。
