# 试跑任务（第三课）：八下 Unit 7 Section B 1b “The Secret Garden”

你是独立做这一课的人。这一课同时是对一套写好的做法的测试：照着做法做，做不下去或要靠猜的地方都要记下来。

## 按顺序读

1. `.claude/skills/english-reading/SKILL.md`：通用做法，照它做。
2. `DESIGN-英语.md`：这个系列自己的标准，比如课本摊在桌上、界面、读后练习、做一课的顺序。
3. `tools/reading/README.md`：工具，以及每课有哪些源文件。
4. 参考课（看数据格式和场景怎么写）：`tools/reading/lessons/u8games/`。
   - `paras_def.py`：句子、意群、拆句 anat、飘出的短语 routes、note/noteOf。
   - `wordcards.json` 的 p3：五行词卡的字段。
   - `entmap.json` 的 p3：ent、focus、play、viz、pins、pick。
   - `scenes.js`：场景怎么写，重点看第 3 段相关部分，包括 SX 状态、piece、rise/sink、PX 里节拍挂在词序号上、sxUpdate、LESSON_ENTS、LESSON_VIZ、换段 sceneTo/KEEP。
   - 引擎 `src/lessons/u7stage.js` 只在需要时查。
   - 参考课只用来学格式和接口，画面不要照搬。

## 这一课

- 课本：人教版八年级下册（书 id `yingyu-8x`），PDF 第 75 页（0 起的索引 74，印刷页码 66）。《秘密花园》的故事梗概，共五段：
  - p1：Mary 来到姑父家，很孤单，夜里听到哭声；
  - p2：钥匙、半藏着的门、锁了十年的花园；
  - p3：和 Dickon 一起修花园，夜里找到表弟 Colin；
  - p4：Colin 在花园里一天天变强，第一次站起来；
  - p5：姑父回家，看见 Colin 在跑，花园又活了。
- 课本问题 1c（故事山填空）、1d（因果配对）、1e（讨论）在索引 75 那一页。
- 故事要和原书、梗概一致：人物关系、谁先发现什么、顺序不能乱。
- 已经准备好的：`tools/reading/lessons/u7garden/` 里的 meta.json、spec.json、words.json，朗读音频已经生成。
- 前两课的试跑经验已经补进 README 和 SKILL，先读。新的检查脚本 `allwords.mjs`、`pickall.mjs`、`cast.mjs` 见 README，不用自己再写。
- **这一课重点检验画面的分寸**：前两课结构和交互都过了，弱在人物太小、主体不够大，比如整座山上几个小点人。SKILL 第 2 节第 1、3 条刚补了量化的判断和“只取动作发生的那一角”，请照做，并在试跑记录里说明你是怎么做到的、有没有做到。

## 要做的

按 SKILL 的工作流第 1 到 10 步做。
- 第 5 步的确认点：把词表和每段情景写进本目录的 `方案.md`，然后直接往下做。作者不在，这一课是试跑。
- 写这些文件：
  - `paras_def.py`：每段每句都要有意群；每段一句拆句 anat；每段三到五个 routes。
  - `wordcards.json`：每个词都写五行字段；名字用 grp/head。
  - `cards.json`：旧格式，每个 note key 一条，引擎需要。
  - `entmap.json`。
  - `scenes.js`。
  - `exercise.json`。
- 然后依次：
  - 跑 `wordtts.py`（命令见 README）；
  - 跑 `make_lesson.py`，再 `node --check`；
  - 用 `tools/reading/check/clicks.mjs`、`pick.mjs` 真点检查，最后跑 `LB_PORT=5223 node tools/qa.mjs u7garden --flow`。

## 限制

- 只写 `tools/reading/lessons/u7garden/` 里的文件，以及 make_lesson 生成的 `src/lessons/u7garden.js` 和它写进 `src/content/books.json` 的那一条。
- 不改引擎、别的课、DESIGN 和 SKILL。
- 不提交 git。
- 开发服务器已经开在 5223，不要再开新的。
- 画风用默认的雾灰（引擎预设）。人物和主角道具的材质标 `userData.inkFg = true`。
- 省着用额度：
  - 第一次完整组装之后，最多再改两轮，严格守住；
  - 截图总数不超过 20 张；
  - 只在关键处看大图。

## 交付

在本目录写 `试跑记录.md`：
1. SKILL、DESIGN、README 里说不清、缺了、写错了、或者你只能靠猜的地方，逐条写下你当时怎么决定的。这是这次测试最重要的产出。前两课已经报过、README 和 SKILL 里已经补上的，不用再报。
2. 没做成的。
3. 交付前检查清单逐条的结果。

最后回复一段简短的总结，加上文件路径。
