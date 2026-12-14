# 照方案做一课：八上 Unit 8 “How to Make a Better Conversation”，课 id `u8talk`

方案已经定好：`u8talk/方案.md`。这一课重点检验 **if 条件句（先有条件、再有结果）和祈使句**怎么由人的动作和表情呈现；两个主角的表情是重点。照方案做，不改方向；拿不准的在交回时写出来。

## 先读

1. `DESIGN-英语.md`，它开头引用 `.claude/skills/english-reading/SKILL.md`，两份都读。
2. `tools/reading/README.md`：源文件和字段、引擎接口、scenes.js 必须定义的名字、组装和检查命令、声音由本课自己合成。
3. 数据格式参考 `tools/reading/lessons/u8games/`（第 3 段）。
4. 标杆（作者认可的），学分寸和手艺，不搬东西：成品截图 `u8talk/参照/`；奥运第 3 段场景代码 `tools/reading/lessons/u8games/scenes.js`；肖邦第 5 段场景代码 `/Users/scout911/.claude/jobs/20d8f2f2/tmp/rt/stage/scenes7.js`。另外 `tools/reading/lessons/u7trip/scenes.js` 里第 3 段“农场依次沉下、家里长出来”的换景、`tools/reading/lessons/u3school/scenes.js` 的人物和场景可以参考写法。介词写 entmap 的 ground（参照物），见 README。
5. 引擎 `src/lessons/u7stage.js` 只按需查函数，不通读。

## 已备好

`u8talk/`：meta、spec、words（五段，朗读已合成）。书 id `yingyu-8s`。

## 你要写

`paras_def.py`、`wordcards.json`（逐词五行）、`cards.json`、`exercise.json`（照方案第五节）、`scenes.js`、`entmap.json`；写好 paras_def 后跑 `wordtts.py`。飘出的短语：每段三到五个，从说到的东西上方升起，避开手和脸，`LESSON_PHRASE` 按画面调（0.65–0.8）。声音只在有意义的那一刻、在 scenes.js 里自己合成。

## 顺序

1. **先做活动室和第 2 段**（认真听、问爱好、对方开心地接着说），组装，截图（`MOODS=none node /Users/scout911/.claude/jobs/20d8f2f2/tmp/night/shot.mjs u8talk yingyu-8s p2 <秒> <输出目录>`），和标杆比，看了改大的。停下，回复截图路径，等我看。
2. 我回复后做完其余三段和全部数据，跑 allwords、pickall、`LB_PORT=5223 node tools/qa.mjs u8talk --flow`、换段和换景录帧（cast.mjs + flash.py），每段交一张截图。

## 限制

- 只写 `tools/reading/lessons/u8talk/` 和 make_lesson 生成的 `src/lessons/u8talk.js`、books.json 里它那一条。
- 不改引擎、DESIGN、skill、README、别的课；不提交 git；开发服务器在 5223，不要再开。
