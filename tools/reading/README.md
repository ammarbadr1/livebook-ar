# 英语阅读活页的工具

标准见 `docs/design/DESIGN-英语.md`。这里是做一课用到的工具、每课的源文件，以及场景代码和引擎之间的约定。

## 每课的源文件：`lessons/<id>/`

| 文件 | 内容 | 谁写 |
|---|---|---|
| `meta.json` | id、所在书、标题、书页（PDF 0 起索引）、标题框（PDF 点坐标）、朗读音频目录 | 人 |
| `spec.json` | 课本 PDF、每段在 PDF 里的文字块 `[页, 块]` 或 `[页, 块, 起行, 止行]`、数字的读法 `say`；拼音人名、地名在 `say` 里写成 `/音标/`（如 `"Zhong": "/ʤˈʊŋ/"`），同一个英语声音照拼音的音读，不要写英文拼读（`Jong` 会念成 Zhang） | 人 |
| `words.json` | 每段每个词：文字、书页上的框、朗读里的起止时间 | `words.py` |
| `paras_def.py` | 句子、意群、拆句、飘出的短语等（字段见下） | 设计这一课的模型 |
| `wordcards.json` | 每个词一条：`w pos` + 五行 `posL ipa mean ch? wb? se lk`，名字加 `grp head`；`se` 和 `lk` 的成分标签照 `tools/reading/成分标签统一记录.md` 的表 | 设计这一课的模型 |
| `cards.json` | 旧格式词卡，每个 note key 一条，引擎还要 | 设计这一课的模型 |
| `entmap.json` | 每个词 → `{ent, focus, play?, viz?}`；`pins`；`pick` | 设计这一课的模型 |
| `scenes.js` | 这一课的场景代码（约定见下） | 设计这一课的模型 |
| `exercise.json` | 读后练习：`ideas`（段意配对）、`tf`（判断）、`more`（任意两列配对、选词填空）、`no`（题号）、`notes`（每段的段意）、`ex`（抽屉上的字） | 设计这一课的模型 |
| `wordaud.json` | 单词、短语发音在音频里的位置 | `wordtts.py` |

`scenes.js` 和各个 json 就是源文件，直接改它们，再重新组装。只算正文：标题、署名、日期不进 `spec.json`，不朗读，也不能点。

## 步骤（用 bash 运行；zsh 里方括号要加引号）

```
uv run --offline --python 3.12 --with mlx-audio --with mlx-whisper --with 'misaki[en]' --with pymupdf python tools/reading/words.py tools/reading/lessons/<id> --tts --align
uv run --offline --python 3.12 --with mlx-audio --with mlx-whisper --with 'misaki[en]' --with pymupdf python tools/reading/wordtts.py tools/reading/lessons/<id>
python3 tools/reading/make_lesson.py tools/reading/lessons/<id>
node --check src/lessons/<id>.js
```

1. `words.py`：取词、合成朗读、对齐时间。要先写好 `spec.json`。
2. `wordtts.py`：单词、短语的单独发音。要先写好 `paras_def.py` 的 note。
3. `make_lesson.py`：组装 `src/lessons/<id>.js`，登记到书页。

新书要先登记：`tools/pdf_paths.py`、`tools/render_pages.py`、`src/content/{books.json,editions.js,index.js}`、`src/features.js`，可以照 yingyu-7s 抄。登记完跑 `python3 tools/render_pages.py <书 id>` 渲染书页图片，**然后重启开发服务器**。服务器开着时才放进去的图片它不认，书会一直停在“正在翻开书本…”，而且不报错。

## 检查（开发服务器在 5223，`LB_PORT` 可改；书从 books.json 自动找）

```
node tools/reading/check/clicks.mjs <id> <段> <输出目录> <词序号,…>   # 读完一段后，像学生一样点词，按时截图
node tools/reading/check/pick.mjs <id> <段> <输出目录> <x:y,…>        # 读到 RACE 秒停下，点画面坐标，打印弹出的词
LB_PORT=5223 node tools/qa.mjs <id> --flow                           # 流程测试
```

默认是连续读，`RACE` 超过这一段朗读的长度，就已经进到下一段了。

不用等朗读的检查（引擎 debug 有 `ents()` 和 `seek(t)`）：

```
node tools/reading/check/allwords.mjs <id> [段,段]   # 每个词都真点一遍：词卡对不对、它指的东西那一刻看不看得见、再演一遍该有才有
node tools/reading/check/pickall.mjs <id> [段,段]    # 每样能点的东西：先点一个指它的词，再点画面，看弹出的是不是它的名字
python3 tools/reading/check/coverage.py <id>         # 列出点了不亮任何东西的实词，自己看一眼（只是参考，不是关卡）
OUT=<目录> node tools/reading/check/cast.mjs <id>      # 录每次换段的帧
python3 tools/reading/check/flash.py <目录>/meta.json  # 按帧找闪烁
```

## 场景代码和引擎的约定

引擎是 `src/lessons/u7stage.js`。`make_lesson.py` 拿它当模板，把这一课的数据和 `scenes.js` 换进去。改引擎就改它，再把所有阅读课重新组装一遍。段数不限。

**`scenes.js` 必须定义的名字**：`SX CAM camBack camHome frKey buildMore ensurePaper sxReset KEEP sceneTo look PX sxUpdate auto2 LESSON_VIZ LESSON_ENTS`。
- 自己的函数加一个本课前缀（比如 `bd`），不要和引擎顶层的名字重复。
- `sceneTo` 要清掉的引擎状态照参考课抄。
- `PX[段].beats` 里的节拍挂在词序号上（`at` 是第几个词开始读的时候）。
- `PX[段].tableau` 的个数等于这一段的句子数。

**东西和颜色槽**
- `LESSON_ENTS()` 返回 `{ent 名: [Object3D…]}`，点词点画面都靠它。
- 颜色槽 `ACT.chopin / bal / folk` 的名字是历史遗留：点到某个槽里的词，这个槽里所有的材质都会描边。每个槽只放这一段的主角，别把大背景放进去。
- `piece(g, x, z)` 每帧会重设缩放，要改大小写 `P.s`。贴地的大块会被当成地面，换段时旧地面等新地面铺满再收。
- 画风给每个物体配的描边壳不在物体自己的组里：藏一个组时，它的描边壳不会跟着藏。
- 人物：`figure(kind, H)` 或自己用 `body()` 搭；手臂反解 `reach()`。
- 动作库：`poseSet(F, {键: 权重})` 定这一拍的姿势，`poseTick(F, t, dt)` 在 `sxUpdate` 里每帧调用，几个键可以叠。腿 `sit crouch kneel walk run climb slope`；身子和头 `lean bow up back pant brace`；手 `hold carry reach raise cheer wave point push pull hug clap think ask talk touch hammer plant`（`point` 的目标写在 `F.pointT`，TH 坐标）；`F.lookTo` 头左右转。库里没有的动作再自己写，写法照 `poseTick`。
- 表情：`setFace(P, e)` 硬换，`exprTo(P, e)` 先眨一下眼再换。表情有 `neutral listen smile joy surprise sad focus proud sing`。
- 主角（人、山、建筑、主要道具）的材质设 `userData.inkFg = true`：雾灰里保住颜色、有描线；只有真正的环境才不设。

**天色、强调色、光**
- 在 `scenes.js` 里写 `const LESSON_SKY = true;`，`mood('night' | 'dusk' | 'dawn' | 'day')` 在雾灰里才看得出：前景暗得少、背景暗得多、远处沉进夜色，发光的东西（`emissive`）不受影响。不写就是旧的行为（参考课不变）。`mood(k, 快慢)` 的第二个参数是过渡快慢（默认 1.6；几秒入夜用 0.5，快速昼夜交替用 6）。
- `glowPool(r, 颜色, 不透明度)` 地上一圈暖光，`glowHalo(r, 颜色, 不透明度)` 灯、火、窗周围的光晕；`nightness()` 是现在的夜色程度（0…1），用来调灯、星星、光圈。
- 墨线：`inkLine(点列, 半粗细, 颜色)` 画一道和雾灰描边一样颜色的线（山脊、岩带边）。
- 主角身上局部打亮（比如阳光扫过山坡）：用材质的 `emissive` / `emissiveMap`，它在画风之后叠加，雾灰里也看得见。
- 飘出的短语字号：`const LESSON_PHRASE = 0.5;`（镜头拉得近、字在画面里显得太大时调小，默认 1）。
- 字顺着意思动：`glowWord(字, 颜色, { path: 曲线（TH 坐标，比如 new THREE.CatmullRomCurve3([起点, 中间, 终点])）, at: 不动时的位置, delay, dur: 走完的秒数, hold: 停留秒数（点词时用 Infinity）, col1: 到了以后变成的颜色, sway, dust: true 落下时散成灰尘, onArrive })`。几个词可以一个接一个出发。范例：肖邦第 5 段 `PH.clause`（looked down on 顺着目光落下）、`seen`（灰字像灰尘落下）、`became`（红字飘进钢琴变金色），在 src/lessons/u7stage.js 里。
- 强调色：`const LESSON_ACCENT = 0x…;` 换掉默认的红；雾灰里只有和它同一色相、够鲜艳的颜色留着。

**底座**
- `pageBase({ rx, rz, h(x, z), wob, seed, color, wash })` 做一块从书页上隆起的不规则地形：边缘弯曲、高度在边上落回书页、下面垫一层晕开的淡色；`.heightAt(x, z)` 给人站。也可以不要底座，或按内容做成别的形状。不要默认一块方板。

**声音**
- 声音是每一课自己的内容，在 scenes.js 里自己合成（Web Audio），引擎不带声音库。引擎只给发声出口：`sndCtx()` 拿音频上下文，接到 `SND.out`；响之前先看 `S.L.snd`（声音开着）、`S.mode === 'play'`（正在朗读）、`!FF`（不在快进）。
- 只在有意义的那一刻响（一阵风、一声锤、几声鸟叫），过后就停，不一直铺着。

**`paras_def.py` 的字段**（参考 `lessons/u8games/paras_def.py`）
- `sent`：每句的词序号范围。
- `chunks`：意群，跟读高亮用。
- `refs`：颜色槽 → 提到它的词。
- `note`：key → `[原文, 音标, 词性缩写, 中文]`；`noteOf`：每个词 → note key。
- `anat`：拆句节点。`kind` 取 `trunk`（主干）、`mod`（修饰，`head` 指它挂在哪个词下）或 `next`（插入、补充的半句）；`q` 写它回答的问题，`g` 写中文，`gl` 写语法名，`ps` 写词序号。
- `marks`、`actors`。
- `routes`：朗读时飘出的短语，每段三到五个。

**词卡（`wordcards.json`）**
- 每个词都要有 `w` 和 `pos`：颜色和“再演一遍”的默认值看 `pos`。
- 五行字段：`posL ipa mean ch wb se lk`。
- `lk = [[词序号, 'english · 中文', 显示文字?, 整组成分?]]`。第 4 项写成组的词（the plants、how to cut …）整体在句子里的成分；不写就显示组里第一个词自己的成分。有 `mean` 时，句子条里每个词下面写的是那个词自己的 `se`。第三项“显示文字”要和原文去掉标点、引号后完全一样，才连成一组。

**`entmap.json`**
- `focus`：停在第几个词读完后 0.9 秒，最多停到下一句开头前。点名词时画面会往后多走约一秒。
- `ground`：介词的参照物（ent 名）。点介词时，`ent`（说的那一头）亮得足，`ground` 淡淡地亮，其余都退成浅灰，关系靠东西摆的位置读出来。例：There’s a sports field next to the teachers’ building → `ent: 操场, ground: 教师楼`。
- `play`：再演一遍从第几个词开始。动词只要有 `ent`，默认从它自己开始；没有可见过程的动词写 `play: false`。
- `viz`：本课 `LESSON_VIZ(name)` 实现的关系效果。
- `pins`：`{ent: '名字'}`，只写名字。点画面时用它找回词；暂停且没选词时，前 4 个会作为名字小标签浮在东西头上，所以前 4 个放一直在场的主角。
- `pick`：画面里能点的东西。肖邦（u7stage）也走这条：它的东西表在引擎里（ENTS0），有了 entmap 就按东西拾取。

**读后练习**（`exercise.json`）
- `ideas`：段意配对，一段一条（`[段, 大意]`）。几段合一个大意时，用 `more` 的配对来做，`ideas` 留空。
- `tf`：判断题 `[句子, 对错, 段, 订正?]`。错句写上第 4 项（订正后的正确句子），答对后显示出来（课本要求 correct the false statements 时要写）。
- `more`：`{type: 'match', no, q, zh, pairs: [[左, 右, 段?], …]}` 任意两列配对；`{type: 'cloze', no, q, zh, items: [['带 ___ 的句子', '答案', 段?], …], extra: [干扰词…]}` 选词填空。
- `no`：`{ideas: '1c', tf: '1d'}` 题号；`notes`：每段一条段意，面板上显示（不写就用 `ideas` 那条）。
- 课本的表格题按内容改成配对或填空；问答题能改成填空的改，开放讨论题不放；不编新内容。

**其他已知限制**
- 点词时只有 MeshStandardMaterial 能亮；Sprite、InstancedMesh、MeshBasic 做的东西（云、雪、光束）亮不了，不要把它们当成词指的东西。
- 点画面按包围盒算，命中的东西里，叫它名字的词还没读到的会跳过；有 `pins` 名字的东西，只会弹出叫这个名字的词，不会用沾边的词凑。
- 包围盒：又长又斜的东西（光束、长路）包围盒很大，会抢别的东西，不要放进 `pick`。一样东西如果比叫它名字的词先出现，在那个词读到之前点它什么也不出；需要的话，给它挂一个更早出现的词。
- 取景只在第一次开始读时定一次，段落卡越长，挡住的前景越多：前景的人和东西按最长那一段的段落卡留出高度。
- 人在画面里有多大，主要看取景框（`frameBox('stage')`）的高度和深度，不是宽度：把框压低、裁掉用不着的高处，人就变大。
- 带破折号的词（height—8,848.86）是一个词，`lk` 的显示文字要原样写。
- `walkLegs` 只会在平地上走；坡地、爬岩壁要自己写，可以参考 `lessons/u4peak/scenes.js` 的 `pkPath / pkGo`。

朗读音频在 `public/audio/.../local/`，不进仓库。

- 人物进出场的动画在暂停时也会走完：故事里有意义的淡出（比如人物去世后淡去），要做成跟着朗读走的节拍，不要放在暂停也会继续的动画里。
