// An Invention That Changed the World（造纸术） · 用通用阅读引擎生成（tools/reading/make_lesson.py），场景和数据在 tools/reading/lessons/u5paper/
// 不切换场景：就在打开的这本课本上（第 66–67 页）。书中间稍微浮起一座小剧场，从空书页开始，跟着朗读一步步长出来：
//   第一句：Polish folk music → 地面从书中间一圈圈铺开（石板广场、四周是草地），村舍和一棵椴树长起来，拉琴的人走进来，
//           跳舞的一对转着进来；a kind of music → 两边浮起别的音乐（宫廷提琴手、沙龙歌手，淡淡的）；that some people
//           looked down on → 后面升起一座庄园，三个人走上二楼阳台、扶着栏杆往下看；too simple and common → 黄昏，乐手灰下去。
//   第二句：But it became … Chopin’s music → 村舍和树沉回地里，地面换成沙龙的拼花地板，吊灯和烛光；钢琴和肖邦升起来。
//   第三句：His use of … caused people to see it as a valuable art form → 钢琴推出一圈暖光的波，圆台把乐手托到阳台之上。
// 英语在世界里分三层，面板上各有开关（作者：先都留着试，跑多了看实际效果再调）：
//   结构光：每一类语言有一种固定的表达——词（指一样东西）：那样东西自己亮起同色的轮廓光、轻轻浮起；动作：慢放一遍、留下残影；
//           关系：目光是一束光，从看的人落到被看的人；从句：它说的那一组清楚，别的退远；被动：镜头对着承受的一方；
//           变化：红字飘进钢琴变成金色；因果：原因推出一道波，波到了结果才发生；对比：同一组人从灰暗到被托高。
//   光圈：说到谁，谁脚下的纸上亮一圈同色的光。
//   英文：点书上的短语或戏里的人，这个短语变成发光的字顺着意思动（looked down on 顺着目光飘下来……），下面浮出音标和中文，
//         同时读一遍；读的时候读到关键短语，它也自己出来一下。
// 书和戏之间不拉线：书上荧光笔扫过正在读的词，说到谁就留下他的颜色（民间音乐红、那些人蓝、肖邦金）。每句读完停下来，书上画铅笔记号。
import { fileUrl } from '../content/index.js';
import * as THREE from 'three';
import { createWorldStyle } from './kit/worldStyle.js';
import { stamps } from '../ui/Panel.js';

const AUD = '/audio/yingyu-9s/u5paper/local/';
const audioUrl = (name) => fileUrl(AUD + name);
const LESSON = {"id": "u5paper", "short": "Papermaking", "sub": "An Invention That Changed the World · Unit 5 Section B", "ex": "课本 1b–1e · 读后练习"};          // <<LESSON>>
let WORDS = {"page": 74, "words": [{"w": "Polish", "b": [188, 1402, 276, 1448], "s": 0.0, "e": 0.96}, {"w": "folk", "b": [288, 1402, 345, 1448], "s": 0.96, "e": 1.24}, {"w": "music", "b": [357, 1402, 441, 1448], "s": 1.24, "e": 1.64}, {"w": "was", "b": [453, 1402, 508, 1448], "s": 1.64, "e": 2.02}, {"w": "a", "b": [520, 1402, 536, 1448], "s": 2.02, "e": 2.12}, {"w": "kind", "b": [548, 1402, 610, 1448], "s": 2.12, "e": 2.32}, {"w": "of", "b": [622, 1402, 652, 1448], "s": 2.32, "e": 2.46}, {"w": "music", "b": [664, 1402, 748, 1448], "s": 2.46, "e": 2.74}, {"w": "that", "b": [760, 1402, 813, 1448], "s": 2.74, "e": 3.06}, {"w": "some", "b": [825, 1402, 899, 1448], "s": 3.06, "e": 3.38}, {"w": "people", "b": [911, 1402, 1005, 1448], "s": 3.38, "e": 3.72}, {"w": "looked", "b": [1017, 1402, 1113, 1448], "s": 3.72, "e": 4.0}, {"w": "down", "b": [1125, 1402, 1203, 1448], "s": 4.0, "e": 4.22}, {"w": "on", "b": [1215, 1402, 1250, 1448], "s": 4.22, "e": 4.46}, {"w": "at", "b": [188, 1446, 214, 1492], "s": 4.46, "e": 4.58}, {"w": "the", "b": [227, 1446, 272, 1492], "s": 4.58, "e": 4.66}, {"w": "time—it", "b": [285, 1446, 406, 1492], "s": 4.66, "e": 5.82}, {"w": "was", "b": [419, 1446, 475, 1492], "s": 5.82, "e": 5.96}, {"w": "seen", "b": [489, 1446, 553, 1492], "s": 5.96, "e": 6.26}, {"w": "as", "b": [566, 1446, 596, 1492], "s": 6.26, "e": 6.52}, {"w": "too", "b": [610, 1446, 656, 1492], "s": 6.52, "e": 6.8}, {"w": "simple", "b": [669, 1446, 766, 1492], "s": 6.8, "e": 7.36}, {"w": "and", "b": [780, 1446, 831, 1492], "s": 7.36, "e": 7.68}, {"w": "common.", "b": [845, 1446, 980, 1492], "s": 7.68, "e": 8.04}, {"w": "But", "b": [994, 1446, 1046, 1492], "s": 8.3, "e": 8.86}, {"w": "it", "b": [1059, 1446, 1079, 1492], "s": 8.86, "e": 8.96}, {"w": "became", "b": [1093, 1446, 1203, 1492], "s": 8.96, "e": 9.26}, {"w": "an", "b": [1216, 1446, 1250, 1492], "s": 9.26, "e": 9.48}, {"w": "important", "b": [188, 1491, 327, 1537], "s": 9.48, "e": 9.94}, {"w": "characteristic", "b": [339, 1491, 530, 1537], "s": 9.94, "e": 10.84}, {"w": "of", "b": [542, 1491, 571, 1537], "s": 10.84, "e": 11.42}, {"w": "Chopin’s", "b": [584, 1491, 712, 1537], "s": 11.42, "e": 11.98}, {"w": "music.", "b": [725, 1491, 819, 1537], "s": 11.98, "e": 12.42}, {"w": "His", "b": [831, 1491, 880, 1537], "s": 12.78, "e": 13.3}, {"w": "use", "b": [892, 1491, 940, 1537], "s": 13.3, "e": 13.54}, {"w": "of", "b": [952, 1491, 981, 1537], "s": 13.54, "e": 13.72}, {"w": "Polish", "b": [994, 1491, 1083, 1537], "s": 13.72, "e": 14.1}, {"w": "folk", "b": [1095, 1491, 1152, 1537], "s": 14.1, "e": 14.44}, {"w": "music", "b": [1165, 1491, 1249, 1537], "s": 14.44, "e": 14.86}, {"w": "caused", "b": [188, 1535, 283, 1581], "s": 14.86, "e": 15.4}, {"w": "people", "b": [291, 1535, 384, 1581], "s": 15.4, "e": 15.76}, {"w": "to", "b": [393, 1535, 420, 1581], "s": 15.76, "e": 15.94}, {"w": "see", "b": [428, 1535, 473, 1581], "s": 15.94, "e": 16.16}, {"w": "it", "b": [481, 1535, 501, 1581], "s": 16.16, "e": 16.34}, {"w": "as", "b": [509, 1535, 538, 1581], "s": 16.34, "e": 16.64}, {"w": "a", "b": [547, 1535, 563, 1581], "s": 16.64, "e": 16.74}, {"w": "valuable", "b": [571, 1535, 689, 1581], "s": 16.74, "e": 17.2}, {"w": "art", "b": [698, 1535, 734, 1581], "s": 17.2, "e": 17.52}, {"w": "form.", "b": [743, 1535, 819, 1581], "s": 17.52, "e": 17.82}]};          // 第 5 段：每个词在书页图上的框（1450×2048 像素）和朗读里的起止时间
const LEFT = 54;          // 这一课所在对开页的左页：小剧场放在书脊正中
let SENT = [[0, 23], [24, 32], [33, 48]];
const V3 = THREE.Vector3;
const RAISE = 0.5;          // 最后乐手升起来这么高（高过阳台）
const DIR = { open: [0, 0.74, 0.67], play: [0, 0.6, 0.8], f0: [0.12, 0.58, 0.81], f1: [-0.12, 0.58, 0.81], f2: [0, 0.5, 0.87], passive: [-0.45, 0.45, 0.77] };
let PIECE = { a16: { b: [285, 1446, 352, 1492], s: 4.66, e: 5.05 }, b16: { b: [382, 1446, 407, 1492], s: 5.5, e: 5.82 } };          // 书上 time—it 是一个框：拆成 time 和 it（分属两组意思）
let CHUNKS = [[0, 1, 2], [3, 4, 5, 6, 7], [8, 9, 10, 11, 12, 13], [14, 15, 'a16'], ['b16', 17, 18, 19], [20, 21, 22, 23], [24, 25, 26], [27, 28, 29], [30, 31, 32], [33, 34, 35, 36, 37, 38], [39, 40], [41, 42, 43], [44, 45, 46, 47, 48]];          // 意群：荧光笔一组一组地扫
let REFS = {          // 书上说到谁：民间音乐（红）、那些人（蓝）、肖邦（金）
  folk: { color: '#e05a4e', hex: 0xe05a4e, spans: [[0, 1, 2], [4, 5, 6, 7], ['b16'], [25], [36, 37, 38], [43]] },
  bal: { color: '#4d7fd8', hex: 0x4d7fd8, spans: [[9, 10], [40]] },
  chopin: { color: '#e0a21c', hex: 0xe0a21c, spans: [[31, 32], [33]] },
};
let NOTE = {          // 词卡：词（短语按整个短语）、读音、词性、在这句里的意思
  polish: ['Polish', '/ˈpəʊlɪʃ/', 'adj.', '波兰的'],
  folkmusic: ['folk music', '/fəʊk ˈmjuːzɪk/', 'n.', '民间音乐'],
  was: ['was', '/wɒz/', 'v.', '是（be 的过去式）'],
  kind: ['a kind of', '/kaɪnd/', '', '一种……'],
  music: ['music', '/ˈmjuːzɪk/', 'n.', '音乐'],
  that: ['that', '/ðæt/', 'pron.', '指前面的 music，引出后面半句，说明是哪一种音乐'],
  some: ['some', '/sʌm/', 'det.', '一些'],
  people: ['people', '/ˈpiːpl/', 'n.', '人们'],
  lookdownon: ['look down on', '/lʊk daʊn ɒn/', 'v.', '看不起（字面：从高处往下看）'],
  atthetime: ['at the time', '/ət ðə taɪm/', '', '当时'],
  it: ['it', '/ɪt/', 'pron.', '它，指 Polish folk music'],
  seenas: ['be seen as', '/siːn əz/', '', '被看作（see … as … 的被动）'],
  too: ['too', '/tuː/', 'adv.', '太'],
  simple: ['simple', '/ˈsɪmpl/', 'adj.', '简单的'],
  and: ['and', '/ənd/', 'conj.', '和；又'],
  common: ['common', '/ˈkɒmən/', 'adj.', '普通的；平常的'],
  but: ['but', '/bʌt/', 'conj.', '但是（意思转过来）'],
  became: ['became', '/bɪˈkeɪm/', 'v.', '成为（become 的过去式）'],
  an: ['an', '/ən/', 'art.', '一个（用在元音开头的词前）'],
  important: ['important', '/ɪmˈpɔːtnt/', 'adj.', '重要的'],
  characteristic: ['characteristic', '/ˌkærəktəˈrɪstɪk/', 'n.', '特点；特征'],
  of: ['of', '/əv/', 'prep.', '……的'],
  chopins: ['Chopin’s', '/ˈʃɒpænz/', '', '肖邦的'],
  his: ['his', '/hɪz/', 'det.', '他的，指肖邦'],
  use: ['use', '/juːs/', 'n.', '使用；运用（名词读 /juːs/）'],
  caused: ['cause sb to do', '/kɔːz/', 'v.', '使某人做某事；导致'],
  see: ['see … as …', '/siː/', 'v.', '把……看作……'],
  a: ['a', '/ə/', 'art.', '一个'],
  valuable: ['valuable', '/ˈvæljuəbl/', 'adj.', '有价值的；宝贵的'],
  artform: ['art form', '/ˈɑːt fɔːm/', 'n.', '艺术形式'],
};
const WORLD_OF = { polish: ['folk'], folkmusic: ['folk'], kind: ['folk'], that: ['folk'], lookdownon: ['bal', ['bal', 'folk']], atthetime: ['bal', ['bal', 'folk']], seenas: ['folk'], too: ['folk'], simple: ['folk'], common: ['folk'], but: ['chopin'], became: ['both'], important: ['both'], characteristic: ['both'], use: ['chopin', ['chopin', 'folk']], caused: ['chopin', ['chopin', 'folk']], see: ['bal', ['bal', 'folk']], valuable: ['folk'], artform: ['folk'] };          // 点了不是指人指物的词，戏里亮哪一组（look down on：往下看的人亮，被看的那一圈也框着）
let NOTE_OF = { 0: 'polish', 1: 'folkmusic', 2: 'folkmusic', 3: 'was', 4: 'kind', 5: 'kind', 6: 'kind', 7: 'music', 8: 'that', 9: 'some', 10: 'people', 11: 'lookdownon', 12: 'lookdownon', 13: 'lookdownon', 14: 'atthetime', 15: 'atthetime', a16: 'atthetime', b16: 'it', 17: 'seenas', 18: 'seenas', 19: 'seenas', 20: 'too', 21: 'simple', 22: 'and', 23: 'common', 24: 'but', 25: 'it', 26: 'became', 27: 'an', 28: 'important', 29: 'characteristic', 30: 'of', 31: 'chopins', 32: 'music', 33: 'his', 34: 'use', 35: 'of', 36: 'polish', 37: 'folkmusic', 38: 'folkmusic', 39: 'caused', 40: 'people', 41: 'caused', 42: 'see', 43: 'it', 44: 'see', 45: 'a', 46: 'valuable', 47: 'artform', 48: 'artform' };
// <<PARA
const PARA_DATA = {
  p1: {"no": 1, "sent": [[0, 9], [10, 17], [18, 36]], "chunks": [[0, 1, 2], [3, 4, 5], [6, 7], [8, 9], [10, 11, 12, 13], [14, 15], [16, 17], [18, 19, 20, 21, 22, 23], [24, 25, 26], [27, 28, 29, 30, 31], [32, 33, 34, 35, 36]], "refs": {"chopin": [[17], [18]], "folk": [[6], [7], [9], [31]], "bal": [[34, 35, 36]]}, "note": {"can": ["Can you imagine", "/kæn juː ɪˈmædʒɪn/", "phr.", "你能想象吗"], "world": ["a world without", "/ə wɜːld wɪˈðaʊt/", "phr.", "一个没有……的世界"], "media": ["books, newspapers, or magazines", "/bʊks ˈnjuːzpeɪpəz ɔː ˌmæɡəˈziːnz/", "n.", "书、报纸或杂志"], "allthese": ["All of these things", "/ɔːl əv ðiːz θɪŋz/", "n.", "所有这些东西"], "depend": ["depend on", "/dɪˈpend ɒn/", "phr.", "依靠；取决于"], "invention": ["one invention—papermaking", "/wʌn ɪnˈvenʃn ˈpeɪpəmeɪkɪŋ/", "n.", "一项发明——造纸术"], "it": ["It", "/ɪt/", "pron.", "它（指造纸术）"], "morethan": ["more than any other invention", "/mɔː ðən ˈeni ˈʌðər ɪnˈvenʃn/", "phr.", "比任何其他发明都更"], "responsible": ["was responsible for", "/wɒz rɪˈspɒnsəbl fɔː/", "phr.", "应对……负责；是……的原因"], "spread": ["the rapid spread of", "/ðə ˈræpɪd spred əv/", "n.", "……的迅速传播"], "information": ["information", "/ˌɪnfəˈmeɪʃn/", "n.", "信息"], "that": ["that", "/ðæt/", "pron.", "（引导定语从句）指 information"], "shaped": ["shaped", "/ʃeɪpt/", "v.", "塑造（shape 的过去式）"], "modern": ["our modern world", "/ˈaʊə ˈmɒdn wɜːld/", "n.", "我们的现代世界"]}, "noteOf": {"0": "can", "1": "can", "2": "can", "3": "world", "4": "world", "5": "world", "6": "media", "7": "media", "8": "media", "9": "media", "10": "allthese", "11": "allthese", "12": "allthese", "13": "allthese", "14": "depend", "15": "depend", "16": "invention", "17": "invention", "18": "it", "19": "morethan", "20": "morethan", "21": "morethan", "22": "morethan", "23": "morethan", "24": "responsible", "25": "responsible", "26": "responsible", "27": "spread", "28": "spread", "29": "spread", "30": "spread", "31": "information", "32": "that", "33": "shaped", "34": "modern", "35": "modern", "36": "modern"}, "anat": {"2": [{"id": "it", "parts": [["It,", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "它（造纸术）", "gl": "主语 · It 指代 papermaking", "ps": [18]}, {"id": "morethan", "parts": [["more than any other invention,", "ink"]], "kind": "mod", "head": "it", "q": "Compared with what? 和什么比？", "g": "比任何其他发明都更", "gl": "比较（插入语）", "ps": [19, 20, 21, 22, 23]}, {"id": "was", "parts": [["was responsible for", "ink"]], "kind": "trunk", "g": "应对……负责", "gl": "系动词 + 表语", "ps": [24, 25, 26]}, {"id": "spread", "parts": [["the rapid spread of ", "ink"], ["information", "folk"]], "kind": "trunk", "ref": "folk", "g": "信息的迅速传播", "gl": "介词 for 的宾语", "ps": [27, 28, 29, 30, 31]}, {"id": "that", "parts": [["that shaped our modern world.", "bal"]], "kind": "mod", "head": "spread", "ref": "bal", "q": "Which information? 什么样的信息？", "g": "塑造了我们的现代世界", "gl": "定语从句（修饰 information）", "ps": [32, 33, 34, 35, 36]}]}, "marks": [[], [["box", [14, 15]]], [["under", [19, 20, 21, 22, 23]], ["under", [32, 33, 34, 35, 36]]]], "actors": {"chopin": ["invention", [17], "papermaking"], "folk": ["media", [6, 7, 9], "books · newspapers · magazines"], "bal": ["modern", [34, 35, 36], "our modern world"]}, "routes": {"chopin": {"17": "papermaking", "18": "It"}, "folk": {"6": "books", "7": "newspapers", "9": "magazines", "31": "information"}, "bal": {"34": "our modern world", "35": "our modern world", "36": "our modern world"}}, "key": "p1", "words": [{"w": "Can", "b": [189, 731, 246, 775], "pg": 54, "s": 0.0, "e": 0.68}, {"w": "you", "b": [257, 731, 309, 775], "pg": 54, "s": 0.68, "e": 0.8}, {"w": "imagine", "b": [319, 731, 430, 775], "pg": 54, "s": 0.8, "e": 1.24}, {"w": "a", "b": [441, 731, 456, 775], "pg": 54, "s": 1.24, "e": 1.4}, {"w": "world", "b": [466, 731, 547, 775], "pg": 54, "s": 1.4, "e": 1.7}, {"w": "without", "b": [558, 731, 669, 775], "pg": 54, "s": 1.7, "e": 1.98}, {"w": "books,", "b": [679, 731, 772, 775], "pg": 54, "s": 1.98, "e": 2.54}, {"w": "newspapers,", "b": [782, 731, 954, 775], "pg": 54, "s": 2.72, "e": 3.4}, {"w": "or", "b": [965, 731, 995, 775], "pg": 54, "s": 3.72, "e": 3.8}, {"w": "magazines?", "b": [1005, 731, 1163, 775], "pg": 54, "s": 3.8, "e": 4.32}, {"w": "All", "b": [1173, 731, 1214, 775], "pg": 54, "s": 4.82, "e": 5.46}, {"w": "of", "b": [1225, 731, 1253, 775], "pg": 54, "s": 5.46, "e": 5.58}, {"w": "these", "b": [189, 775, 260, 819], "pg": 54, "s": 5.58, "e": 5.8}, {"w": "things", "b": [269, 775, 353, 819], "pg": 54, "s": 5.8, "e": 6.1}, {"w": "depend", "b": [362, 775, 463, 819], "pg": 54, "s": 6.1, "e": 6.4}, {"w": "on", "b": [472, 775, 508, 819], "pg": 54, "s": 6.4, "e": 6.7}, {"w": "one", "b": [517, 775, 568, 819], "pg": 54, "s": 6.7, "e": 6.96}, {"w": "invention—papermaking.", "b": [577, 775, 924, 819], "pg": 54, "s": 6.96, "e": 8.68}, {"w": "It,", "b": [933, 775, 963, 819], "pg": 54, "s": 9.1, "e": 9.7}, {"w": "more", "b": [973, 775, 1044, 819], "pg": 54, "s": 9.7, "e": 10.06}, {"w": "than", "b": [1053, 775, 1114, 819], "pg": 54, "s": 10.06, "e": 10.18}, {"w": "any", "b": [1123, 775, 1171, 819], "pg": 54, "s": 10.18, "e": 10.48}, {"w": "other", "b": [1180, 775, 1253, 819], "pg": 54, "s": 10.48, "e": 10.68}, {"w": "invention,", "b": [189, 820, 326, 864], "pg": 54, "s": 10.68, "e": 11.22}, {"w": "was", "b": [335, 820, 385, 864], "pg": 54, "s": 11.64, "e": 11.84}, {"w": "responsible", "b": [394, 820, 547, 864], "pg": 54, "s": 11.84, "e": 12.42}, {"w": "for", "b": [556, 820, 595, 864], "pg": 54, "s": 12.42, "e": 12.74}, {"w": "the", "b": [604, 820, 648, 864], "pg": 54, "s": 12.74, "e": 12.86}, {"w": "rapid", "b": [657, 820, 727, 864], "pg": 54, "s": 12.86, "e": 13.22}, {"w": "spread", "b": [736, 820, 825, 864], "pg": 54, "s": 13.22, "e": 13.56}, {"w": "of", "b": [834, 820, 861, 864], "pg": 54, "s": 13.56, "e": 13.72}, {"w": "information", "b": [870, 820, 1031, 864], "pg": 54, "s": 13.72, "e": 14.26}, {"w": "that", "b": [1040, 820, 1094, 864], "pg": 54, "s": 14.26, "e": 14.92}, {"w": "shaped", "b": [1103, 820, 1197, 864], "pg": 54, "s": 14.92, "e": 15.32}, {"w": "our", "b": [1206, 820, 1253, 864], "pg": 54, "s": 15.32, "e": 15.48}, {"w": "modern", "b": [189, 864, 295, 908], "pg": 54, "s": 15.48, "e": 15.8}, {"w": "world.", "b": [301, 864, 387, 908], "pg": 54, "s": 15.8, "e": 16.22}], "page": 54, "file": "p1.m4a"},
  p2: {"no": 2, "sent": [[0, 22], [23, 44], [45, 59]], "chunks": [[0, 1, 2], [3, 4, 5], [6, 7], [8, 9, 10], [11, 12, 13, 14], [15, 16, 17], [18, 19], [20, 21, 22], [23, 24, 25, 26, 27], [28, 29, 30], [31, 32, 33, 34], [35, 36], [37, 38, 39], [40, 41, 42, 43, 44], [45, 46, 47, 48, 49], [50, 51, 52], [53, 54, 55, 56], [57, 58, 59]], "refs": {"folk": [[5], [13, 14], [15, 16], [17], [18], [19], [22], [46, 47, 48, 49]], "chopin": [[34, 35, 36], [39, 40]]}, "note": {"inancient": ["In ancient China", "/ɪn ˈeɪnʃənt ˈtʃaɪnə/", "phr.", "在古代中国"], "materials": ["many different materials", "/ˈmeni ˈdɪfrənt məˈtɪəriəlz/", "n.", "许多不同的材料"], "wereused": ["were used to write on", "/wɜː juːzd tə raɪt ɒn/", "v.", "被用来书写（被动）"], "suchas": ["such as", "/sʌtʃ æz/", "phr.", "例如"], "bones": ["animal bones", "/ˈænɪml bəʊnz/", "n.", "动物骨头"], "bronze": ["bronze ware", "/brɒnz weə/", "n.", "青铜器"], "stones": ["stones", "/stəʊnz/", "n.", "石头"], "wood": ["wood", "/wʊd/", "n.", "木头"], "bamboo": ["bamboo", "/bæmˈbuː/", "n.", "竹子"], "silk": ["and even silk", "/ənd ˈiːvn sɪlk/", "n.", "甚至丝绸"], "westernhan": ["In the Western Han Dynasty", "/ɪn ðə ˈwestən hɑːn ˈdaɪnəsti/", "phr.", "在西汉"], "therewas": ["there was also", "/ðeə wɒz ˈɔːlsəʊ/", "phr.", "还有"], "form": ["a very early form of paper", "/ə ˈveri ˈɜːli fɔːm əv ˈpeɪpə/", "n.", "一种很早期的纸"], "made": ["made from jute", "/meɪd frəm dʒuːt/", "v.", "用黄麻制成"], "fibre": ["fibre", "/ˈfaɪbə/", "n.", "纤维"], "that": ["that", "/ðæt/", "pron.", "（引导定语从句）指 fibre"], "comes": ["comes from plants", "/kʌmz frəm plɑːnts/", "v.", "来自植物"], "however": ["However", "/haʊˈevə/", "adv.", "然而"], "allthese": ["all of these materials", "/ɔːl əv ðiːz məˈtɪəriəlz/", "n.", "所有这些材料"], "either": ["were either", "/wɜː ˈaɪðə/", "phr.", "要么是"], "difficult": ["difficult to use and store", "/ˈdɪfɪkəlt tə juːz ənd stɔː/", "adj.", "难使用也难保存"], "expensive": ["or very expensive", "/ɔː ˈveri ɪkˈspensɪv/", "adj.", "或者非常昂贵"]}, "noteOf": {"0": "inancient", "1": "inancient", "2": "inancient", "3": "materials", "4": "materials", "5": "materials", "6": "wereused", "7": "wereused", "8": "wereused", "9": "wereused", "10": "wereused", "11": "suchas", "12": "suchas", "13": "bones", "14": "bones", "15": "bronze", "16": "bronze", "17": "stones", "18": "wood", "19": "bamboo", "20": "silk", "21": "silk", "22": "silk", "23": "westernhan", "24": "westernhan", "25": "westernhan", "26": "westernhan", "27": "westernhan", "28": "therewas", "29": "therewas", "30": "therewas", "31": "form", "32": "form", "33": "form", "34": "form", "35": "form", "36": "form", "37": "made", "38": "made", "39": "made", "40": "fibre", "41": "that", "42": "comes", "43": "comes", "44": "comes", "45": "however", "46": "allthese", "47": "allthese", "48": "allthese", "49": "allthese", "50": "either", "51": "either", "52": "difficult", "53": "difficult", "54": "difficult", "55": "difficult", "56": "difficult", "57": "expensive", "58": "expensive", "59": "expensive"}, "anat": {"0": [{"id": "inancient", "parts": [["In ancient China,", "ink"]], "kind": "next", "g": "在古代中国", "gl": "地点状语", "q": "Where? 在哪里？", "ps": [0, 1, 2]}, {"id": "materials", "parts": [["many different materials", "folk"]], "kind": "trunk", "ref": "folk", "g": "许多不同的材料", "gl": "主语", "ps": [3, 4, 5]}, {"id": "used", "parts": [["were used", "ink"]], "kind": "trunk", "g": "被使用", "gl": "被动语态（were + 过去分词）", "ps": [6, 7]}, {"id": "purpose", "parts": [["to write on,", "ink"]], "kind": "mod", "head": "used", "q": "What for? 用来做什么？", "g": "用来写字", "gl": "不定式作目的状语", "ps": [8, 9, 10]}, {"id": "suchas", "parts": [["such as animal bones, bronze ware, stones, wood, bamboo, and even silk.", "folk"]], "kind": "mod", "head": "materials", "ref": "folk", "q": "Such as what? 比如什么？", "g": "比如动物骨头、青铜器、石头、木头、竹子，甚至丝绸", "gl": "举例", "ps": [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]}], "2": [{"id": "however", "parts": [["However,", "ink"]], "kind": "next", "g": "然而", "gl": "转折", "ps": [45]}, {"id": "allthese", "parts": [["all of these materials", "folk"]], "kind": "trunk", "ref": "folk", "g": "所有这些材料", "gl": "主语", "ps": [46, 47, 48, 49]}, {"id": "were", "parts": [["were", "ink"]], "kind": "trunk", "g": "是", "gl": "系动词（一般过去时）", "ps": [50]}, {"id": "either", "parts": [["either difficult to use and store,", "ink"]], "kind": "mod", "head": "were", "stack": true, "q": "Either what? 要么怎样？", "g": "要么难用、难保存", "gl": "either …（二选一的第一项）", "ps": [51, 52, 53, 54, 55, 56]}, {"id": "or", "parts": [["or very expensive.", "ink"]], "kind": "mod", "head": "were", "stack": true, "q": "Or what? 要么怎样？", "g": "要么非常昂贵", "gl": "… or …（二选一的第二项）", "ps": [57, 58, 59]}]}, "marks": [[["box", [6, 7], true], ["under", [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]]], [["under", [37, 38, 39]]], [["box", [51]], ["box", [57]]]], "actors": {"folk": ["materials", [3, 4, 5], "many materials"], "chopin": ["form", [34, 35, 36], "early paper"]}, "routes": {"folk": {"13": "animal bones", "14": "animal bones", "15": "bronze ware", "16": "bronze ware", "17": "stones", "18": "wood", "19": "bamboo", "22": "silk"}, "chopin": {"34": "early paper", "35": "early paper", "36": "early paper", "39": "jute"}}, "key": "p2", "words": [{"w": "In", "b": [189, 924, 219, 969], "pg": 54, "s": 0.0, "e": 0.72}, {"w": "ancient", "b": [230, 924, 335, 969], "pg": 54, "s": 0.72, "e": 1.04}, {"w": "China,", "b": [346, 924, 441, 969], "pg": 54, "s": 1.04, "e": 1.42}, {"w": "many", "b": [452, 924, 529, 969], "pg": 54, "s": 1.88, "e": 2.0}, {"w": "different", "b": [540, 924, 663, 969], "pg": 54, "s": 2.0, "e": 2.26}, {"w": "materials", "b": [673, 924, 803, 969], "pg": 54, "s": 2.26, "e": 2.76}, {"w": "were", "b": [814, 924, 881, 969], "pg": 54, "s": 2.76, "e": 3.0}, {"w": "used", "b": [892, 924, 957, 969], "pg": 54, "s": 3.0, "e": 3.22}, {"w": "to", "b": [968, 924, 997, 969], "pg": 54, "s": 3.22, "e": 3.36}, {"w": "write", "b": [1008, 924, 1082, 969], "pg": 54, "s": 3.36, "e": 3.56}, {"w": "on,", "b": [1092, 924, 1138, 969], "pg": 54, "s": 3.56, "e": 3.9}, {"w": "such", "b": [1149, 924, 1214, 969], "pg": 54, "s": 4.16, "e": 4.5}, {"w": "as", "b": [1225, 924, 1253, 969], "pg": 54, "s": 4.5, "e": 4.66}, {"w": "animal", "b": [189, 969, 286, 1013], "pg": 54, "s": 4.66, "e": 5.04}, {"w": "bones,", "b": [297, 969, 392, 1013], "pg": 54, "s": 5.04, "e": 5.56}, {"w": "bronze", "b": [404, 969, 503, 1013], "pg": 54, "s": 5.86, "e": 6.34}, {"w": "ware,", "b": [514, 969, 590, 1013], "pg": 54, "s": 6.34, "e": 6.6}, {"w": "stones,", "b": [602, 969, 703, 1013], "pg": 54, "s": 6.88, "e": 7.28}, {"w": "wood,", "b": [714, 969, 803, 1013], "pg": 54, "s": 7.64, "e": 7.94}, {"w": "bamboo,", "b": [814, 969, 939, 1013], "pg": 54, "s": 8.16, "e": 8.54}, {"w": "and", "b": [951, 969, 1003, 1013], "pg": 54, "s": 8.82, "e": 8.88}, {"w": "even", "b": [1015, 969, 1082, 1013], "pg": 54, "s": 8.88, "e": 9.14}, {"w": "silk.", "b": [1093, 969, 1153, 1013], "pg": 54, "s": 9.14, "e": 9.52}, {"w": "In", "b": [1165, 969, 1195, 1013], "pg": 54, "s": 10.2, "e": 10.5}, {"w": "the", "b": [1207, 969, 1253, 1013], "pg": 54, "s": 10.5, "e": 10.58}, {"w": "Western", "b": [189, 1013, 303, 1057], "pg": 54, "s": 10.58, "e": 10.9}, {"w": "Han", "b": [313, 1013, 373, 1057], "pg": 54, "s": 10.9, "e": 11.18}, {"w": "Dynasty,", "b": [383, 1013, 505, 1057], "pg": 54, "s": 11.18, "e": 11.66}, {"w": "there", "b": [515, 1013, 587, 1057], "pg": 54, "s": 11.98, "e": 12.3}, {"w": "was", "b": [597, 1013, 649, 1057], "pg": 54, "s": 12.3, "e": 12.42}, {"w": "also", "b": [659, 1013, 713, 1057], "pg": 54, "s": 12.42, "e": 12.72}, {"w": "a", "b": [723, 1013, 738, 1057], "pg": 54, "s": 12.72, "e": 12.88}, {"w": "very", "b": [749, 1013, 809, 1057], "pg": 54, "s": 12.88, "e": 13.12}, {"w": "early", "b": [819, 1013, 886, 1057], "pg": 54, "s": 13.12, "e": 13.52}, {"w": "form", "b": [896, 1013, 963, 1057], "pg": 54, "s": 13.52, "e": 13.82}, {"w": "of", "b": [974, 1013, 1002, 1057], "pg": 54, "s": 13.82, "e": 13.96}, {"w": "paper", "b": [1012, 1013, 1090, 1057], "pg": 54, "s": 13.96, "e": 14.26}, {"w": "made", "b": [1100, 1013, 1175, 1057], "pg": 54, "s": 14.26, "e": 14.54}, {"w": "from", "b": [1185, 1013, 1253, 1057], "pg": 54, "s": 14.54, "e": 14.76}, {"w": "jute—a", "b": [189, 1058, 294, 1102], "pg": 54, "s": 14.76, "e": 15.74}, {"w": "fibre", "b": [305, 1058, 371, 1102], "pg": 54, "s": 15.91, "e": 16.08}, {"w": "that", "b": [382, 1058, 438, 1102], "pg": 54, "s": 16.08, "e": 16.28}, {"w": "comes", "b": [448, 1058, 538, 1102], "pg": 54, "s": 16.28, "e": 16.56}, {"w": "from", "b": [549, 1058, 617, 1102], "pg": 54, "s": 16.56, "e": 16.74}, {"w": "plants.", "b": [628, 1058, 722, 1102], "pg": 54, "s": 16.74, "e": 17.14}, {"w": "However,", "b": [732, 1058, 867, 1102], "pg": 54, "s": 17.64, "e": 18.24}, {"w": "all", "b": [878, 1058, 912, 1102], "pg": 54, "s": 18.6, "e": 18.76}, {"w": "of", "b": [922, 1058, 951, 1102], "pg": 54, "s": 18.76, "e": 18.88}, {"w": "these", "b": [961, 1058, 1036, 1102], "pg": 54, "s": 18.88, "e": 19.06}, {"w": "materials", "b": [1046, 1058, 1175, 1102], "pg": 54, "s": 19.06, "e": 19.56}, {"w": "were", "b": [1186, 1058, 1253, 1102], "pg": 54, "s": 19.56, "e": 19.82}, {"w": "either", "b": [189, 1102, 271, 1146], "pg": 54, "s": 19.82, "e": 20.04}, {"w": "difficult", "b": [278, 1102, 389, 1146], "pg": 54, "s": 20.04, "e": 20.44}, {"w": "to", "b": [396, 1102, 425, 1146], "pg": 54, "s": 20.44, "e": 20.68}, {"w": "use", "b": [433, 1102, 479, 1146], "pg": 54, "s": 20.68, "e": 21.0}, {"w": "and", "b": [486, 1102, 538, 1146], "pg": 54, "s": 21.0, "e": 21.28}, {"w": "store,", "b": [545, 1102, 622, 1146], "pg": 54, "s": 21.28, "e": 21.74}, {"w": "or", "b": [629, 1102, 660, 1146], "pg": 54, "s": 21.94, "e": 22.28}, {"w": "very", "b": [667, 1102, 727, 1146], "pg": 54, "s": 22.28, "e": 22.6}, {"w": "expensive.", "b": [735, 1102, 878, 1146], "pg": 54, "s": 22.6, "e": 23.18}], "page": 54, "file": "p2.m4a"},
  p3: {"no": 3, "sent": [[0, 25], [26, 39], [40, 54], [55, 81]], "chunks": [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10], [11, 12, 13, 14, 15], [16, 17, 18], [19, 20, 21], [22, 23, 24, 25], [26, 27, 28, 29], [30, 31, 32, 33], [34, 35], [36, 37, 38, 39], [40, 41, 42], [43, 44, 45, 46], [47, 48, 49, 50], [51, 52, 53, 54], [55, 56, 57], [58, 59, 60], [61, 62, 63], [64, 65, 66], [67, 68, 69], [70, 71, 72], [73, 74, 75, 76, 77], [78, 79, 80, 81]], "refs": {"bal": [[9, 10], [16, 17], [58, 59]], "folk": [[43, 44, 45, 46], [64], [65, 66], [68, 69]], "chopin": [[30, 31, 32, 33], [75, 76, 77, 78, 79, 80, 81]]}, "note": {"officer": ["As the head officer of the palace workshop", "/æz ðə hed ˈɒfɪsə əv ðə ˈpælɪs ˈwɜːkʃɒp/", "phr.", "作为皇宫作坊的负责官员"], "emperor": ["for the emperor", "/fə ði ˈempərə/", "phr.", "为皇帝（效力）"], "dynasty": ["in the Eastern Han Dynasty", "/ɪn ði ˈiːstən hɑːn ˈdaɪnəsti/", "phr.", "在东汉"], "cailun": ["Cai Lun", "/tsaɪ lʊn/", "n.", "蔡伦"], "became": ["became interested in", "/bɪˈkeɪm ˈɪntrəstɪd ɪn/", "v.", "对……产生兴趣"], "solve": ["trying to solve the problem", "/ˈtraɪɪŋ tə sɒlv ðə ˈprɒbləm/", "phr.", "尝试解决这个问题"], "methods": ["Different methods for creating something to write on", "/ˈdɪfrənt ˈmeθədz fə kriˈeɪtɪŋ ˈsʌmθɪŋ tə raɪt ɒn/", "n.", "各种制造书写材料的方法"], "tried": ["were tried", "/wɜː traɪd/", "v.", "被尝试了（被动）"], "but": ["but", "/bʌt/", "conj.", "但是"], "none": ["none were ideal", "/nʌn wɜː aɪˈdɪəl/", "phr.", "没有一个是理想的"], "intime": ["In his time", "/ɪn hɪz taɪm/", "phr.", "在他那个时代"], "bark": ["some kinds of bark", "/sʌm kaɪndz əv bɑːk/", "n.", "某些种类的树皮"], "outer": ["the outer part of trees", "/ði ˈaʊtə pɑːt əv triːz/", "n.", "树的外层部分"], "madeclothes": ["used to make clothes", "/juːzd tə meɪk kləʊðz/", "v.", "被用来做衣服（被动）"], "experiences": ["From past experiences", "/frəm pɑːst ɪkˈspɪəriənsɪz/", "phr.", "根据过去的经验"], "cailun2": ["Cai Lun", "/tsaɪ lʊn/", "n.", "蔡伦"], "idea": ["got the idea that", "/ɡɒt ði aɪˈdɪə ðæt/", "phr.", "想到了……这个主意"], "bark2": ["bark", "/bɑːk/", "n.", "树皮"], "plants": ["certain plants", "/ˈsɜːtn plɑːnts/", "n.", "某些植物"], "clothes": ["and old clothes", "/ənd əʊld kləʊðz/", "n.", "还有旧衣服"], "couldbe": ["could be used", "/kʊd bi juːzd/", "v.", "能够被使用（被动）"], "material": ["to make a special material", "/tə meɪk ə ˈspeʃl məˈtɪəriəl/", "phr.", "来制造一种特殊的材料"], "suitable": ["suitable to write on", "/ˈsuːtəbl tə raɪt ɒn/", "adj.", "适合书写的"]}, "noteOf": {"0": "officer", "1": "officer", "2": "officer", "3": "officer", "4": "officer", "5": "officer", "6": "officer", "7": "officer", "8": "emperor", "9": "emperor", "10": "emperor", "11": "dynasty", "12": "dynasty", "13": "dynasty", "14": "dynasty", "15": "dynasty", "16": "cailun", "17": "cailun", "18": "became", "19": "became", "20": "became", "21": "solve", "22": "solve", "23": "solve", "24": "solve", "25": "solve", "26": "methods", "27": "methods", "28": "methods", "29": "methods", "30": "methods", "31": "methods", "32": "methods", "33": "methods", "34": "tried", "35": "tried", "36": "but", "37": "none", "38": "none", "39": "none", "40": "intime", "41": "intime", "42": "intime", "43": "bark", "44": "bark", "45": "bark", "46": "bark", "47": "outer", "48": "outer", "49": "outer", "50": "outer", "51": "madeclothes", "52": "madeclothes", "53": "madeclothes", "54": "madeclothes", "55": "experiences", "56": "experiences", "57": "experiences", "58": "cailun2", "59": "cailun2", "60": "idea", "61": "idea", "62": "idea", "63": "idea", "64": "bark2", "65": "plants", "66": "plants", "67": "clothes", "68": "clothes", "69": "clothes", "70": "couldbe", "71": "couldbe", "72": "couldbe", "73": "material", "74": "material", "75": "material", "76": "material", "77": "material", "78": "suitable", "79": "suitable", "80": "suitable", "81": "suitable"}, "anat": {"1": [{"id": "methods", "parts": [["Different methods for creating something to write on", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "各种制造书写材料的方法", "gl": "主语", "ps": [26, 27, 28, 29, 30, 31, 32, 33]}, {"id": "tried", "parts": [["were tried,", "ink"]], "kind": "trunk", "g": "被尝试了", "gl": "被动语态（were + 过去分词）", "ps": [34, 35]}, {"id": "but", "parts": [["but none were ideal.", "ink"]], "kind": "trunk", "g": "但没有一个是理想的", "gl": "并列分句（but 表转折）", "ps": [36, 37, 38, 39]}], "3": [{"id": "from", "parts": [["From past experiences,", "ink"]], "kind": "next", "q": "Based on what? 依据什么？", "g": "根据过去的经验", "gl": "状语", "ps": [55, 56, 57]}, {"id": "cailun", "parts": [["Cai Lun", "bal"]], "kind": "trunk", "ref": "bal", "g": "蔡伦", "gl": "主语", "ps": [58, 59]}, {"id": "got", "parts": [["got the idea", "ink"]], "kind": "trunk", "g": "想到了这个主意", "gl": "谓语 + 宾语", "ps": [60, 61, 62]}, {"id": "that", "parts": [["that ", "ink"], ["bark, certain plants, and old clothes", "folk"], [" could be used to make a special material", "chopin"]], "kind": "mod", "head": "got", "ref": "folk", "q": "What idea? 什么主意？", "g": "树皮、某些植物和旧衣服能被用来制造一种特殊的材料", "gl": "同位语从句（说明 idea 的内容）· 含被动", "ps": [63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77]}, {"id": "suitable", "parts": [["suitable to write on.", "chopin"]], "kind": "mod", "head": "that", "ref": "chopin", "q": "What kind of material? 什么样的材料？", "g": "适合写字的", "gl": "形容词短语作后置定语（修饰 material）", "ps": [78, 79, 80, 81]}]}, "marks": [[["under", [18, 19, 20]]], [["box", [34, 35], true], ["under", [37, 38, 39]]], [["box", [50, 51], true]], [["box", [70, 71, 72], true], ["under", [78, 79, 80, 81]]]], "actors": {"bal": ["cailun", [16, 17], "Cai Lun"], "folk": ["bark", [43, 44, 45, 46], "bark"], "chopin": ["material", [75, 76, 77], "a special material"]}, "routes": {"bal": {"9": "the emperor", "10": "the emperor", "16": "Cai Lun", "17": "Cai Lun", "58": "Cai Lun", "59": "Cai Lun"}, "folk": {"46": "bark", "64": "bark", "65": "certain plants", "66": "certain plants", "68": "old clothes", "69": "old clothes"}, "chopin": {"75": "a special material", "76": "a special material", "77": "a special material"}}, "key": "p3", "words": [{"w": "As", "b": [189, 1163, 225, 1207], "pg": 54, "s": 0.0, "e": 0.72}, {"w": "the", "b": [234, 1163, 277, 1207], "pg": 54, "s": 0.72, "e": 0.84}, {"w": "head", "b": [286, 1163, 350, 1207], "pg": 54, "s": 0.84, "e": 1.0}, {"w": "officer", "b": [359, 1163, 445, 1207], "pg": 54, "s": 1.0, "e": 1.36}, {"w": "of", "b": [453, 1163, 481, 1207], "pg": 54, "s": 1.36, "e": 1.54}, {"w": "the", "b": [489, 1163, 533, 1207], "pg": 54, "s": 1.54, "e": 1.64}, {"w": "palace", "b": [542, 1163, 625, 1207], "pg": 54, "s": 1.64, "e": 1.94}, {"w": "workshop", "b": [633, 1163, 766, 1207], "pg": 54, "s": 1.94, "e": 2.32}, {"w": "for", "b": [775, 1163, 813, 1207], "pg": 54, "s": 2.32, "e": 2.62}, {"w": "the", "b": [822, 1163, 866, 1207], "pg": 54, "s": 2.62, "e": 2.72}, {"w": "emperor", "b": [874, 1163, 988, 1207], "pg": 54, "s": 2.72, "e": 3.06}, {"w": "in", "b": [996, 1163, 1023, 1207], "pg": 54, "s": 3.06, "e": 3.28}, {"w": "the", "b": [1032, 1163, 1075, 1207], "pg": 54, "s": 3.28, "e": 3.36}, {"w": "Eastern", "b": [1084, 1163, 1186, 1207], "pg": 54, "s": 3.36, "e": 3.72}, {"w": "Han", "b": [1194, 1163, 1253, 1207], "pg": 54, "s": 3.72, "e": 4.0}, {"w": "Dynasty,", "b": [189, 1207, 309, 1251], "pg": 54, "s": 4.0, "e": 4.52}, {"w": "Cai", "b": [318, 1207, 365, 1251], "pg": 54, "s": 5.16, "e": 5.38}, {"w": "Lun", "b": [374, 1207, 430, 1251], "pg": 54, "s": 5.38, "e": 5.58}, {"w": "became", "b": [439, 1207, 543, 1251], "pg": 54, "s": 5.58, "e": 5.92}, {"w": "interested", "b": [552, 1207, 687, 1251], "pg": 54, "s": 5.92, "e": 6.42}, {"w": "in", "b": [696, 1207, 723, 1251], "pg": 54, "s": 6.42, "e": 6.66}, {"w": "trying", "b": [732, 1207, 815, 1251], "pg": 54, "s": 6.66, "e": 6.88}, {"w": "to", "b": [825, 1207, 853, 1251], "pg": 54, "s": 6.88, "e": 7.06}, {"w": "solve", "b": [862, 1207, 931, 1251], "pg": 54, "s": 7.06, "e": 7.32}, {"w": "the", "b": [940, 1207, 984, 1251], "pg": 54, "s": 7.32, "e": 7.48}, {"w": "problem.", "b": [994, 1207, 1116, 1251], "pg": 54, "s": 7.48, "e": 7.82}, {"w": "Different", "b": [1126, 1207, 1253, 1251], "pg": 54, "s": 8.34, "e": 8.86}, {"w": "methods", "b": [189, 1251, 310, 1296], "pg": 54, "s": 8.86, "e": 9.22}, {"w": "for", "b": [320, 1251, 360, 1296], "pg": 54, "s": 9.22, "e": 9.44}, {"w": "creating", "b": [369, 1251, 480, 1296], "pg": 54, "s": 9.44, "e": 9.78}, {"w": "something", "b": [489, 1251, 635, 1296], "pg": 54, "s": 9.78, "e": 10.08}, {"w": "to", "b": [644, 1251, 673, 1296], "pg": 54, "s": 10.08, "e": 10.28}, {"w": "write", "b": [682, 1251, 754, 1296], "pg": 54, "s": 10.28, "e": 10.48}, {"w": "on", "b": [763, 1251, 800, 1296], "pg": 54, "s": 10.48, "e": 10.72}, {"w": "were", "b": [809, 1251, 875, 1296], "pg": 54, "s": 10.72, "e": 10.9}, {"w": "tried,", "b": [884, 1251, 958, 1296], "pg": 54, "s": 10.9, "e": 11.32}, {"w": "but", "b": [968, 1251, 1014, 1296], "pg": 54, "s": 11.6, "e": 11.78}, {"w": "none", "b": [1024, 1251, 1094, 1296], "pg": 54, "s": 11.78, "e": 11.98}, {"w": "were", "b": [1103, 1251, 1169, 1296], "pg": 54, "s": 11.98, "e": 12.16}, {"w": "ideal.", "b": [1178, 1251, 1253, 1296], "pg": 54, "s": 12.16, "e": 12.52}, {"w": "In", "b": [189, 1296, 220, 1340], "pg": 54, "s": 12.98, "e": 13.5}, {"w": "his", "b": [232, 1296, 274, 1340], "pg": 54, "s": 13.5, "e": 13.66}, {"w": "time,", "b": [286, 1296, 361, 1340], "pg": 54, "s": 13.66, "e": 13.96}, {"w": "some", "b": [373, 1296, 450, 1340], "pg": 54, "s": 14.2, "e": 14.54}, {"w": "kinds", "b": [462, 1296, 541, 1340], "pg": 54, "s": 14.54, "e": 14.8}, {"w": "of", "b": [553, 1296, 582, 1340], "pg": 54, "s": 14.8, "e": 14.96}, {"w": "bark—the", "b": [594, 1296, 741, 1340], "pg": 54, "s": 14.96, "e": 15.66}, {"w": "outer", "b": [753, 1296, 831, 1340], "pg": 54, "s": 15.66, "e": 15.92}, {"w": "part", "b": [843, 1296, 903, 1340], "pg": 54, "s": 15.92, "e": 16.16}, {"w": "of", "b": [915, 1296, 944, 1340], "pg": 54, "s": 16.16, "e": 16.26}, {"w": "trees—were", "b": [956, 1296, 1132, 1340], "pg": 54, "s": 16.26, "e": 17.18}, {"w": "used", "b": [1144, 1296, 1211, 1340], "pg": 54, "s": 17.18, "e": 17.4}, {"w": "to", "b": [1223, 1296, 1253, 1340], "pg": 54, "s": 17.4, "e": 17.52}, {"w": "make", "b": [189, 1340, 263, 1384], "pg": 54, "s": 17.52, "e": 17.66}, {"w": "clothes.", "b": [272, 1340, 380, 1384], "pg": 54, "s": 17.66, "e": 18.06}, {"w": "From", "b": [388, 1340, 464, 1384], "pg": 54, "s": 18.66, "e": 19.1}, {"w": "past", "b": [473, 1340, 530, 1384], "pg": 54, "s": 19.1, "e": 19.42}, {"w": "experiences,", "b": [538, 1340, 710, 1384], "pg": 54, "s": 19.42, "e": 20.12}, {"w": "Cai", "b": [718, 1340, 766, 1384], "pg": 54, "s": 20.78, "e": 20.98}, {"w": "Lun", "b": [775, 1340, 831, 1384], "pg": 54, "s": 20.98, "e": 21.2}, {"w": "got", "b": [840, 1340, 885, 1384], "pg": 54, "s": 21.2, "e": 21.42}, {"w": "the", "b": [894, 1340, 939, 1384], "pg": 54, "s": 21.42, "e": 21.56}, {"w": "idea", "b": [947, 1340, 1005, 1384], "pg": 54, "s": 21.56, "e": 21.92}, {"w": "that", "b": [1014, 1340, 1069, 1384], "pg": 54, "s": 21.92, "e": 22.18}, {"w": "bark,", "b": [1077, 1340, 1148, 1384], "pg": 54, "s": 22.18, "e": 22.6}, {"w": "certain", "b": [1157, 1340, 1253, 1384], "pg": 54, "s": 22.82, "e": 23.22}, {"w": "plants,", "b": [189, 1385, 282, 1429], "pg": 54, "s": 23.22, "e": 23.7}, {"w": "and", "b": [292, 1385, 344, 1429], "pg": 54, "s": 23.82, "e": 24.1}, {"w": "old", "b": [354, 1385, 400, 1429], "pg": 54, "s": 24.1, "e": 24.34}, {"w": "clothes", "b": [410, 1385, 510, 1429], "pg": 54, "s": 24.34, "e": 24.8}, {"w": "could", "b": [520, 1385, 598, 1429], "pg": 54, "s": 24.8, "e": 24.98}, {"w": "be", "b": [608, 1385, 642, 1429], "pg": 54, "s": 24.98, "e": 25.1}, {"w": "used", "b": [652, 1385, 717, 1429], "pg": 54, "s": 25.1, "e": 25.36}, {"w": "to", "b": [727, 1385, 756, 1429], "pg": 54, "s": 25.36, "e": 25.48}, {"w": "make", "b": [766, 1385, 841, 1429], "pg": 54, "s": 25.48, "e": 25.64}, {"w": "a", "b": [851, 1385, 866, 1429], "pg": 54, "s": 25.64, "e": 25.76}, {"w": "special", "b": [876, 1385, 971, 1429], "pg": 54, "s": 25.76, "e": 26.14}, {"w": "material", "b": [981, 1385, 1095, 1429], "pg": 54, "s": 26.14, "e": 26.64}, {"w": "suitable", "b": [1105, 1385, 1214, 1429], "pg": 54, "s": 26.64, "e": 27.04}, {"w": "to", "b": [1224, 1385, 1253, 1429], "pg": 54, "s": 27.04, "e": 27.34}, {"w": "write", "b": [189, 1429, 261, 1473], "pg": 54, "s": 27.34, "e": 27.54}, {"w": "on.", "b": [269, 1429, 313, 1473], "pg": 54, "s": 27.54, "e": 27.8}], "page": 54, "file": "p3.m4a"},
  p4: {"no": 4, "sent": [[0, 16], [17, 28], [29, 41], [42, 51], [52, 68], [69, 79], [80, 92]], "chunks": [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10], [11, 12, 13, 14], [15, 16], [17, 18, 19], [20, 21, 22, 23], [24, 25, 26, 27, 28], [29, 30, 31], [32, 33, 34], [35, 36, 37], [38, 39, 40, 41], [42, 43, 44], [45, 46, 47, 48], [49, 50, 51], [52, 53, 54], [55, 56, 57], [58, 59], [60, 61, 62, 63, 64], [65, 66, 67, 68], [69, 70, 71], [72, 73, 74], [75, 76, 77, 78, 79], [80, 81, 82, 83, 84], [85, 86, 87, 88], [89, 90, 91, 92]], "refs": {"bal": [[5, 6], [53], [72, 73], [78, 79], [80, 81], [87, 88]], "folk": [[10], [16], [18, 19], [27], [30, 31], [40, 41], [43, 44]], "chopin": [[51], [55, 56], [76]]}, "note": {"firststep": ["In the first step of Cai Lun’s experiment", "/ɪn ðə fɜːst step əv tsaɪ lʊnz ɪkˈsperɪmənt/", "phr.", "在蔡伦实验的第一步"], "ingredients": ["all the ingredients", "/ɔːl ði ɪnˈɡriːdiənts/", "n.", "所有的原料"], "mixedboiled": ["were mixed and boiled", "/wɜː mɪkst ənd bɔɪld/", "v.", "被混合并煮（被动）"], "inwater": ["in water", "/ɪn ˈwɔːtə/", "phr.", "在水里"], "then": ["Then", "/ðen/", "adv.", "然后"], "thismaterial": ["this material", "/ðɪs məˈtɪəriəl/", "n.", "这种材料（指煮好的混合物）"], "beaten": ["was beaten, cut up", "/wɒz ˈbiːtn kʌt ʌp/", "v.", "被捣碎、被切碎（被动）"], "mixedagain": ["and mixed with water again", "/ənd mɪkst wɪð ˈwɔːtə əˈɡen/", "v.", "再次与水混合（被动）"], "next": ["Next", "/nekst/", "adv.", "接着"], "liquid": ["the liquid", "/ðə ˈlɪkwɪd/", "n.", "这种液体"], "poured": ["was poured over", "/wɒz pɔːd ˈəʊvə/", "v.", "被倒在……上（被动）"], "screen": ["a bamboo screen", "/ə bæmˈbuː skriːn/", "n.", "一张竹帘"], "leaving": ["leaving just the fibre", "/ˈliːvɪŋ dʒʌst ðə ˈfaɪbə/", "phr.", "只留下纤维"], "finally": ["Finally", "/ˈfaɪnəli/", "adv.", "最后"], "fibre": ["this fibre", "/ðɪs ˈfaɪbə/", "n.", "这些纤维"], "dried": ["was dried and pressed", "/wɒz draɪd ənd prest/", "v.", "被晾干并压平（被动）"], "toform": ["to form paper", "/tə fɔːm ˈpeɪpə/", "phr.", "形成纸"], "surprise": ["To everyone’s surprise", "/tuː ˈevriwʌnz səˈpraɪz/", "phr.", "令所有人惊讶的是"], "thispaper": ["this paper", "/ðɪs ˈpeɪpə/", "n.", "这种纸"], "soft": ["was soft, light", "/wɒz sɒft laɪt/", "adj.", "柔软、轻薄"], "easy": ["easy to make and use", "/ˈiːzi tə meɪk ənd juːz/", "adj.", "做起来、用起来都容易"], "cheap": ["and most importantly, cheap", "/ənd məʊst ɪmˈpɔːtntli tʃiːp/", "adj.", "最重要的是便宜"], "in105": ["In 105 CE", "/ɪn wʌn ˈhʌndrəd ənd faɪv ˌsiː ˈiː/", "phr.", "在公元 105 年"], "cailun": ["Cai Lun", "/tsaɪ lʊn/", "n.", "蔡伦"], "showed": ["showed", "/ʃəʊd/", "v.", "展示给……看（show 的过去式）"], "creation": ["his creation", "/hɪz kriˈeɪʃn/", "n.", "他的发明（新造出的纸）"], "toemperor": ["to the emperor", "/tə ði ˈempərə/", "phr.", "给皇帝"], "theemperor": ["The emperor", "/ði ˈempərə/", "n.", "皇帝"], "pleased": ["was very pleased", "/wɒz ˈveri pliːzd/", "adj.", "非常高兴"], "praised": ["and praised", "/ənd preɪzd/", "v.", "并称赞"], "cailun2": ["Cai Lun", "/tsaɪ lʊn/", "n.", "蔡伦"], "work": ["for his great work", "/fə hɪz ɡreɪt wɜːk/", "phr.", "称赞他的杰出成就"]}, "noteOf": {"0": "firststep", "1": "firststep", "2": "firststep", "3": "firststep", "4": "firststep", "5": "firststep", "6": "firststep", "7": "firststep", "8": "ingredients", "9": "ingredients", "10": "ingredients", "11": "mixedboiled", "12": "mixedboiled", "13": "mixedboiled", "14": "mixedboiled", "15": "inwater", "16": "inwater", "17": "then", "18": "thismaterial", "19": "thismaterial", "20": "beaten", "21": "beaten", "22": "beaten", "23": "beaten", "24": "mixedagain", "25": "mixedagain", "26": "mixedagain", "27": "mixedagain", "28": "mixedagain", "29": "next", "30": "liquid", "31": "liquid", "32": "poured", "33": "poured", "34": "poured", "35": "screen", "36": "screen", "37": "screen", "38": "leaving", "39": "leaving", "40": "leaving", "41": "leaving", "42": "finally", "43": "fibre", "44": "fibre", "45": "dried", "46": "dried", "47": "dried", "48": "dried", "49": "toform", "50": "toform", "51": "toform", "52": "surprise", "53": "surprise", "54": "surprise", "55": "thispaper", "56": "thispaper", "57": "soft", "58": "soft", "59": "soft", "60": "easy", "61": "easy", "62": "easy", "63": "easy", "64": "easy", "65": "cheap", "66": "cheap", "67": "cheap", "68": "cheap", "69": "in105", "70": "in105", "71": "in105", "72": "cailun", "73": "cailun", "74": "showed", "75": "creation", "76": "creation", "77": "toemperor", "78": "toemperor", "79": "toemperor", "80": "theemperor", "81": "theemperor", "82": "pleased", "83": "pleased", "84": "pleased", "85": "praised", "86": "praised", "87": "cailun2", "88": "cailun2", "89": "work", "90": "work", "91": "work", "92": "work"}, "anat": {"1": [{"id": "then", "parts": [["Then,", "ink"]], "kind": "next", "g": "然后", "gl": "顺序词", "ps": [17]}, {"id": "thismaterial", "parts": [["this material", "folk"]], "kind": "trunk", "ref": "folk", "g": "这种材料（指煮好的混合物）", "gl": "主语", "ps": [18, 19]}, {"id": "was", "parts": [["was", "ink"]], "kind": "trunk", "g": "被（三个动作共用）", "gl": "be 动词（被动语态）", "ps": [20]}, {"id": "beaten", "parts": [["beaten,", "ink"]], "kind": "mod", "head": "was", "stack": true, "q": "First? 先怎样？", "g": "被捣碎", "gl": "被动 ①", "ps": [21]}, {"id": "cut", "parts": [["cut up,", "ink"]], "kind": "mod", "head": "was", "stack": true, "q": "Then? 再怎样？", "g": "被切碎", "gl": "被动 ②", "ps": [22, 23]}, {"id": "mixed", "parts": [["and mixed with ", "ink"], ["water", "folk"], [" again.", "ink"]], "kind": "mod", "head": "was", "stack": true, "ref": "folk", "q": "And? 又怎样？", "g": "再次与水混合", "gl": "被动 ③", "ps": [24, 25, 26, 27, 28]}], "4": [{"id": "surprise", "parts": [["To everyone’s surprise,", "ink"]], "kind": "next", "g": "令所有人惊讶的是", "gl": "to one’s surprise", "ps": [52, 53, 54]}, {"id": "thispaper", "parts": [["this paper", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "这种纸", "gl": "主语 · this 指刚做出来的纸", "ps": [55, 56]}, {"id": "was", "parts": [["was", "ink"]], "kind": "trunk", "g": "是", "gl": "系动词（共用）", "ps": [57]}, {"id": "soft", "parts": [["soft, light,", "ink"]], "kind": "mod", "head": "was", "stack": true, "q": "What was it like? 怎么样？", "g": "柔软、轻薄", "gl": "表语 ①②", "ps": [58, 59]}, {"id": "easy", "parts": [["easy to make and use,", "ink"]], "kind": "mod", "head": "was", "stack": true, "q": "And? 还有？", "g": "做起来、用起来都容易", "gl": "表语 ③", "ps": [60, 61, 62, 63, 64]}, {"id": "cheap", "parts": [["and most importantly, cheap.", "ink"]], "kind": "mod", "head": "was", "stack": true, "q": "Most important? 最重要的是？", "g": "最重要的是便宜", "gl": "表语 ④", "ps": [65, 66, 67, 68]}]}, "marks": [[["box", [11, 12, 13, 14], true]], [["box", [20, 21, 22, 23, 24, 25], true]], [["box", [32, 33], true], ["under", [38, 39, 40, 41]]], [["box", [45, 46, 47, 48], true]], [["under", [60, 61, 62, 63, 64]]], [], []], "actors": {"bal": ["firststep", [5, 6], "Cai Lun"], "folk": ["ingredients", [10], "the ingredients"], "chopin": ["toform", [51], "paper"]}, "routes": {"bal": {"5": "Cai Lun", "6": "Cai Lun", "72": "Cai Lun", "73": "Cai Lun", "78": "the emperor", "79": "the emperor", "80": "the emperor", "81": "the emperor", "87": "Cai Lun", "88": "Cai Lun"}, "folk": {"10": "the ingredients", "16": "water", "27": "water", "31": "the liquid", "36": "a bamboo screen", "37": "a bamboo screen", "41": "the fibre", "44": "this fibre"}, "chopin": {"51": "paper", "56": "this paper", "76": "his creation"}}, "key": "p4", "words": [{"w": "In", "b": [189, 1490, 220, 1534], "pg": 54, "s": 0.0, "e": 0.68}, {"w": "the", "b": [231, 1490, 278, 1534], "pg": 54, "s": 0.68, "e": 0.78}, {"w": "first", "b": [289, 1490, 348, 1534], "pg": 54, "s": 0.78, "e": 1.02}, {"w": "step", "b": [360, 1490, 419, 1534], "pg": 54, "s": 1.02, "e": 1.26}, {"w": "of", "b": [431, 1490, 459, 1534], "pg": 54, "s": 1.26, "e": 1.38}, {"w": "Cai", "b": [471, 1490, 520, 1534], "pg": 54, "s": 1.38, "e": 1.62}, {"w": "Lun’s", "b": [532, 1490, 607, 1534], "pg": 54, "s": 1.62, "e": 1.96}, {"w": "experiment,", "b": [619, 1490, 794, 1534], "pg": 54, "s": 1.96, "e": 2.42}, {"w": "all", "b": [805, 1490, 840, 1534], "pg": 54, "s": 2.86, "e": 2.98}, {"w": "the", "b": [851, 1490, 898, 1534], "pg": 54, "s": 2.98, "e": 3.12}, {"w": "ingredients", "b": [910, 1490, 1073, 1534], "pg": 54, "s": 3.12, "e": 3.62}, {"w": "were", "b": [1084, 1490, 1153, 1534], "pg": 54, "s": 3.62, "e": 3.84}, {"w": "mixed", "b": [1164, 1490, 1253, 1534], "pg": 54, "s": 3.84, "e": 4.16}, {"w": "and", "b": [189, 1534, 241, 1578], "pg": 54, "s": 4.16, "e": 4.36}, {"w": "boiled", "b": [250, 1534, 338, 1578], "pg": 54, "s": 4.36, "e": 4.62}, {"w": "in", "b": [348, 1534, 375, 1578], "pg": 54, "s": 4.62, "e": 4.8}, {"w": "water.", "b": [385, 1534, 468, 1578], "pg": 54, "s": 4.8, "e": 5.1}, {"w": "Then,", "b": [478, 1534, 562, 1578], "pg": 54, "s": 5.54, "e": 6.04}, {"w": "this", "b": [572, 1534, 623, 1578], "pg": 54, "s": 6.24, "e": 6.38}, {"w": "material", "b": [633, 1534, 746, 1578], "pg": 54, "s": 6.38, "e": 6.78}, {"w": "was", "b": [756, 1534, 807, 1578], "pg": 54, "s": 6.78, "e": 7.02}, {"w": "beaten,", "b": [817, 1534, 918, 1578], "pg": 54, "s": 7.02, "e": 7.36}, {"w": "cut", "b": [927, 1534, 971, 1578], "pg": 54, "s": 7.68, "e": 7.88}, {"w": "up,", "b": [981, 1534, 1024, 1578], "pg": 54, "s": 7.88, "e": 8.08}, {"w": "and", "b": [1034, 1534, 1085, 1578], "pg": 54, "s": 8.14, "e": 8.3}, {"w": "mixed", "b": [1095, 1534, 1180, 1578], "pg": 54, "s": 8.3, "e": 8.58}, {"w": "with", "b": [1190, 1534, 1253, 1578], "pg": 54, "s": 8.58, "e": 8.74}, {"w": "water", "b": [189, 1578, 268, 1622], "pg": 54, "s": 8.74, "e": 9.06}, {"w": "again.", "b": [279, 1578, 363, 1622], "pg": 54, "s": 9.06, "e": 9.36}, {"w": "Next,", "b": [375, 1578, 453, 1622], "pg": 54, "s": 9.88, "e": 10.4}, {"w": "the", "b": [465, 1578, 511, 1622], "pg": 54, "s": 10.52, "e": 10.6}, {"w": "liquid", "b": [522, 1578, 606, 1622], "pg": 54, "s": 10.6, "e": 10.82}, {"w": "was", "b": [618, 1578, 670, 1622], "pg": 54, "s": 10.82, "e": 11.04}, {"w": "poured", "b": [682, 1578, 784, 1622], "pg": 54, "s": 11.04, "e": 11.34}, {"w": "over", "b": [795, 1578, 857, 1622], "pg": 54, "s": 11.34, "e": 11.54}, {"w": "a", "b": [869, 1578, 884, 1622], "pg": 54, "s": 11.54, "e": 11.66}, {"w": "bamboo", "b": [896, 1578, 1017, 1622], "pg": 54, "s": 11.66, "e": 12.04}, {"w": "screen,", "b": [1029, 1578, 1134, 1622], "pg": 54, "s": 12.04, "e": 12.48}, {"w": "leaving", "b": [1147, 1578, 1253, 1622], "pg": 54, "s": 12.66, "e": 12.86}, {"w": "just", "b": [189, 1623, 245, 1667], "pg": 54, "s": 12.86, "e": 13.14}, {"w": "the", "b": [259, 1623, 307, 1667], "pg": 54, "s": 13.14, "e": 13.28}, {"w": "fibre.", "b": [321, 1623, 402, 1667], "pg": 54, "s": 13.71, "e": 14.14}, {"w": "Finally,", "b": [415, 1623, 519, 1667], "pg": 54, "s": 14.14, "e": 14.66}, {"w": "this", "b": [530, 1623, 583, 1667], "pg": 54, "s": 14.84, "e": 15.0}, {"w": "fibre", "b": [593, 1623, 660, 1667], "pg": 54, "s": 15.15, "e": 15.3}, {"w": "was", "b": [671, 1623, 722, 1667], "pg": 54, "s": 15.3, "e": 15.54}, {"w": "dried", "b": [733, 1623, 808, 1667], "pg": 54, "s": 15.54, "e": 15.86}, {"w": "and", "b": [819, 1623, 871, 1667], "pg": 54, "s": 15.86, "e": 16.08}, {"w": "pressed", "b": [882, 1623, 988, 1667], "pg": 54, "s": 16.08, "e": 16.36}, {"w": "to", "b": [998, 1623, 1028, 1667], "pg": 54, "s": 16.36, "e": 16.5}, {"w": "form", "b": [1038, 1623, 1107, 1667], "pg": 54, "s": 16.5, "e": 16.7}, {"w": "paper.", "b": [1118, 1623, 1204, 1667], "pg": 54, "s": 16.7, "e": 17.1}, {"w": "To", "b": [1215, 1623, 1253, 1667], "pg": 54, "s": 17.54, "e": 17.82}, {"w": "everyone’s", "b": [189, 1667, 327, 1711], "pg": 54, "s": 17.82, "e": 18.38}, {"w": "surprise,", "b": [335, 1667, 448, 1711], "pg": 54, "s": 18.38, "e": 18.76}, {"w": "this", "b": [456, 1667, 508, 1711], "pg": 54, "s": 19.0, "e": 19.14}, {"w": "paper", "b": [516, 1667, 594, 1711], "pg": 54, "s": 19.14, "e": 19.44}, {"w": "was", "b": [603, 1667, 654, 1711], "pg": 54, "s": 19.44, "e": 19.7}, {"w": "soft,", "b": [663, 1667, 723, 1711], "pg": 54, "s": 19.7, "e": 20.16}, {"w": "light,", "b": [732, 1667, 804, 1711], "pg": 54, "s": 20.34, "e": 20.68}, {"w": "easy", "b": [813, 1667, 872, 1711], "pg": 54, "s": 20.88, "e": 21.24}, {"w": "to", "b": [881, 1667, 909, 1711], "pg": 54, "s": 21.24, "e": 21.38}, {"w": "make", "b": [918, 1667, 992, 1711], "pg": 54, "s": 21.38, "e": 21.62}, {"w": "and", "b": [1001, 1667, 1052, 1711], "pg": 54, "s": 21.7, "e": 21.78}, {"w": "use,", "b": [1061, 1667, 1115, 1711], "pg": 54, "s": 21.78, "e": 22.18}, {"w": "and", "b": [1124, 1667, 1175, 1711], "pg": 54, "s": 22.32, "e": 22.66}, {"w": "most", "b": [1184, 1667, 1253, 1711], "pg": 54, "s": 22.66, "e": 22.86}, {"w": "importantly,", "b": [189, 1712, 361, 1756], "pg": 54, "s": 22.86, "e": 23.44}, {"w": "cheap.", "b": [370, 1712, 458, 1756], "pg": 54, "s": 23.62, "e": 23.92}, {"w": "In", "b": [467, 1712, 497, 1756], "pg": 54, "s": 24.42, "e": 24.8}, {"w": "105", "b": [506, 1712, 558, 1756], "pg": 54, "s": 24.8, "e": 25.36}, {"w": "CE,", "b": [567, 1712, 620, 1756], "pg": 54, "s": 25.36, "e": 25.82}, {"w": "Cai", "b": [629, 1712, 677, 1756], "pg": 54, "s": 26.16, "e": 26.4}, {"w": "Lun", "b": [686, 1712, 742, 1756], "pg": 54, "s": 26.4, "e": 26.64}, {"w": "showed", "b": [751, 1712, 856, 1756], "pg": 54, "s": 26.64, "e": 27.0}, {"w": "his", "b": [865, 1712, 906, 1756], "pg": 54, "s": 27.0, "e": 27.18}, {"w": "creation", "b": [915, 1712, 1028, 1756], "pg": 54, "s": 27.18, "e": 27.62}, {"w": "to", "b": [1037, 1712, 1066, 1756], "pg": 54, "s": 27.62, "e": 27.86}, {"w": "the", "b": [1075, 1712, 1120, 1756], "pg": 54, "s": 27.86, "e": 27.96}, {"w": "emperor.", "b": [1128, 1712, 1253, 1756], "pg": 54, "s": 27.96, "e": 28.26}, {"w": "The", "b": [189, 1756, 246, 1800], "pg": 54, "s": 28.26, "e": 29.4}, {"w": "emperor", "b": [254, 1756, 372, 1800], "pg": 54, "s": 29.4, "e": 29.74}, {"w": "was", "b": [379, 1756, 430, 1800], "pg": 54, "s": 29.74, "e": 30.0}, {"w": "very", "b": [438, 1756, 498, 1800], "pg": 54, "s": 30.0, "e": 30.24}, {"w": "pleased", "b": [506, 1756, 609, 1800], "pg": 54, "s": 30.24, "e": 30.74}, {"w": "and", "b": [616, 1756, 668, 1800], "pg": 54, "s": 30.74, "e": 31.26}, {"w": "praised", "b": [675, 1756, 776, 1800], "pg": 54, "s": 31.26, "e": 31.58}, {"w": "Cai", "b": [783, 1756, 831, 1800], "pg": 54, "s": 31.58, "e": 31.94}, {"w": "Lun", "b": [839, 1756, 895, 1800], "pg": 54, "s": 31.94, "e": 32.12}, {"w": "for", "b": [903, 1756, 943, 1800], "pg": 54, "s": 32.12, "e": 32.4}, {"w": "his", "b": [951, 1756, 991, 1800], "pg": 54, "s": 32.4, "e": 32.56}, {"w": "great", "b": [998, 1756, 1067, 1800], "pg": 54, "s": 32.56, "e": 32.76}, {"w": "work.", "b": [1075, 1756, 1154, 1800], "pg": 54, "s": 32.76, "e": 33.14}], "page": 54, "file": "p4.m4a"},
  p5: {"no": 5, "sent": [[0, 20], [21, 38], [39, 61], [62, 75]], "chunks": [[0, 1], [2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12, 13], [14, 15, 16], [17, 18, 19, 20], [21, 22, 23], [24, 25, 26, 27], [28, 29, 30, 31], [32, 33, 34], [35, 36, 37, 38], [39, 40, 41, 42, 43], [44, 45, 46, 47], [48, 49, 50], [51, 52, 53], [54, 55, 56], [57, 58, 59, 60, 61], [62, 63, 64], [65, 66, 67, 68, 69], [70, 71, 72], [73, 74, 75]], "refs": {"chopin": [[2, 3, 4], [21], [43]], "bal": [[17], [25, 26, 27], [31], [33, 34]], "folk": [[45], [61], [62], [69]]}, "note": {"lateron": ["Later on", "/ˈleɪtər ɒn/", "adv.", "后来"], "technique": ["the papermaking technique", "/ðə ˈpeɪpəmeɪkɪŋ tekˈniːk/", "n.", "造纸技术"], "notonly": ["not only speeded up", "/nɒt ˈəʊnli ˈspiːdɪd ʌp/", "v.", "不仅加快了"], "development": ["the development of Chinese culture", "/ðə dɪˈveləpmənt əv ˌtʃaɪˈniːz ˈkʌltʃə/", "n.", "中国文化的发展"], "butalso": ["but also changed", "/bʌt ˈɔːlsəʊ tʃeɪndʒd/", "v.", "而且改变了"], "civ": ["civilizations around the world", "/ˌsɪvəlaɪˈzeɪʃnz əˈraʊnd ðə wɜːld/", "n.", "世界各地的文明"], "it": ["It", "/ɪt/", "pron.", "它（指造纸术）"], "spread": ["first spread to", "/fɜːst spred tuː/", "v.", "最先传到"], "neighbours": ["China’s neighbouring countries", "/ˈtʃaɪnəz ˈneɪbərɪŋ ˈkʌntriz/", "n.", "中国的邻国"], "reached": ["and finally reached", "/ənd ˈfaɪnəli riːtʃt/", "v.", "最后到达"], "europe": ["Europe", "/ˈjʊərəp/", "n.", "欧洲"], "arab": ["through Arab countries", "/θruː ˈærəb ˈkʌntriz/", "phr.", "经由阿拉伯国家"], "century": ["in the 12th century", "/ɪn ðə twelfθ ˈsentʃəri/", "phr.", "在 12 世纪"], "when": ["When", "/wen/", "conj.", "当……的时候"], "use": ["the use of paper and printing", "/ðə juːs əv ˈpeɪpə ənd ˈprɪntɪŋ/", "n.", "纸和印刷术的使用"], "cametogether": ["came together", "/keɪm təˈɡeðə/", "v.", "结合在一起"], "later": ["in later centuries", "/ɪn ˈleɪtə ˈsentʃəriz/", "phr.", "在后来的几个世纪里"], "it2": ["it", "/ɪt/", "pron.", "它（指纸和印刷术的结合）"], "ledto": ["led to", "/led tuː/", "v.", "导致"], "increase": ["a rapid increase", "/ə ˈræpɪd ˈɪnkriːs/", "n.", "迅速增加"], "number": ["in the number of books", "/ɪn ðə ˈnʌmbər əv bʊks/", "phr.", "书籍数量上"], "this": ["This", "/ðɪs/", "pron.", "这（指书籍数量的迅速增加）"], "resulted": ["resulted in", "/rɪˈzʌltɪd ɪn/", "v.", "导致；结果是"], "birth": ["a new birth of knowledge", "/ə njuː bɜːθ əv ˈnɒlɪdʒ/", "n.", "知识的新生"], "creating": ["creating", "/kriˈeɪtɪŋ/", "v.", "创造出（现在分词）"], "world": ["the world we have today", "/ðə wɜːld wiː hæv təˈdeɪ/", "n.", "我们今天拥有的世界"]}, "noteOf": {"0": "lateron", "1": "lateron", "2": "technique", "3": "technique", "4": "technique", "5": "notonly", "6": "notonly", "7": "notonly", "8": "notonly", "9": "development", "10": "development", "11": "development", "12": "development", "13": "development", "14": "butalso", "15": "butalso", "16": "butalso", "17": "civ", "18": "civ", "19": "civ", "20": "civ", "21": "it", "22": "spread", "23": "spread", "24": "spread", "25": "neighbours", "26": "neighbours", "27": "neighbours", "28": "reached", "29": "reached", "30": "reached", "31": "europe", "32": "arab", "33": "arab", "34": "arab", "35": "century", "36": "century", "37": "century", "38": "century", "39": "when", "40": "use", "41": "use", "42": "use", "43": "use", "44": "use", "45": "use", "46": "cametogether", "47": "cametogether", "48": "later", "49": "later", "50": "later", "51": "it2", "52": "ledto", "53": "ledto", "54": "increase", "55": "increase", "56": "increase", "57": "number", "58": "number", "59": "number", "60": "number", "61": "number", "62": "this", "63": "resulted", "64": "resulted", "65": "birth", "66": "birth", "67": "birth", "68": "birth", "69": "birth", "70": "creating", "71": "world", "72": "world", "73": "world", "74": "world", "75": "world"}, "anat": {"0": [{"id": "lateron", "parts": [["Later on,", "ink"]], "kind": "next", "g": "后来", "gl": "时间状语", "ps": [0, 1]}, {"id": "technique", "parts": [["the papermaking technique", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "造纸技术", "gl": "主语", "ps": [2, 3, 4]}, {"id": "notonly", "parts": [["not only speeded up ", "ink"], ["the development of Chinese culture,", "bal"]], "kind": "trunk", "ref": "bal", "g": "不仅加快了中国文化的发展", "gl": "not only …（第一层）", "ps": [5, 6, 7, 8, 9, 10, 11, 12, 13]}, {"id": "butalso", "parts": [["but also changed ", "ink"], ["civilizations around the world.", "bal"]], "kind": "mod", "head": "notonly", "ref": "bal", "q": "And what else? 还有呢？", "g": "而且改变了世界各地的文明", "gl": "but also …（第二层，更进一步）", "ps": [14, 15, 16, 17, 18, 19, 20]}], "3": [{"id": "this", "parts": [["This", "folk"]], "kind": "trunk", "ref": "folk", "g": "这（指书籍数量的迅速增加）", "gl": "主语 · 指上一句", "ps": [62]}, {"id": "resulted", "parts": [["resulted in", "ink"]], "kind": "trunk", "g": "导致", "gl": "谓语 · 一般过去时", "ps": [63, 64]}, {"id": "birth", "parts": [["a new birth of ", "ink"], ["knowledge,", "folk"]], "kind": "trunk", "ref": "folk", "g": "知识的新生", "gl": "宾语", "ps": [65, 66, 67, 68, 69]}, {"id": "creating", "parts": [["creating the world we have today.", "bal"]], "kind": "mod", "head": "birth", "ref": "bal", "q": "What did it create? 带来了什么？", "g": "创造出我们今天拥有的世界", "gl": "现在分词短语作结果状语", "ps": [70, 71, 72, 73, 74, 75]}]}, "marks": [[["box", [5, 6]], ["box", [14, 15]]], [["box", [21]]], [["box", [51]]], [["box", [62]], ["under", [70, 71, 72]]]], "actors": {"chopin": ["technique", [3, 4], "papermaking"], "bal": ["neighbours", [25, 26, 27], "neighbouring countries"], "folk": ["use", [45], "printing"]}, "routes": {"chopin": {"3": "papermaking", "4": "papermaking", "21": "It", "43": "paper"}, "bal": {"12": "Chinese culture", "13": "Chinese culture", "17": "civilizations", "25": "China’s neighbours", "26": "China’s neighbours", "27": "China’s neighbours", "31": "Europe", "33": "Arab countries", "34": "Arab countries"}, "folk": {"45": "printing", "61": "books", "62": "This", "69": "knowledge"}}, "key": "p5", "words": [{"w": "Later", "b": [189, 1817, 263, 1861], "pg": 54, "s": 0.0, "e": 0.88}, {"w": "on,", "b": [273, 1817, 317, 1861], "pg": 54, "s": 0.88, "e": 1.2}, {"w": "the", "b": [327, 1817, 372, 1861], "pg": 54, "s": 1.46, "e": 1.58}, {"w": "papermaking", "b": [382, 1817, 562, 1861], "pg": 54, "s": 1.86, "e": 2.14}, {"w": "technique", "b": [572, 1817, 710, 1861], "pg": 54, "s": 2.14, "e": 2.64}, {"w": "not", "b": [720, 1817, 768, 1861], "pg": 54, "s": 2.64, "e": 3.1}, {"w": "only", "b": [777, 1817, 839, 1861], "pg": 54, "s": 3.1, "e": 3.4}, {"w": "speeded", "b": [848, 1817, 961, 1861], "pg": 54, "s": 3.4, "e": 3.84}, {"w": "up", "b": [971, 1817, 1007, 1861], "pg": 54, "s": 3.84, "e": 3.96}, {"w": "the", "b": [1017, 1817, 1062, 1861], "pg": 54, "s": 3.96, "e": 4.1}, {"w": "development", "b": [1072, 1817, 1253, 1861], "pg": 54, "s": 4.1, "e": 4.52}, {"w": "of", "b": [197, 111, 225, 155], "pg": 55, "s": 4.52, "e": 4.76}, {"w": "Chinese", "b": [234, 111, 347, 155], "pg": 55, "s": 4.76, "e": 5.08}, {"w": "culture,", "b": [355, 111, 461, 155], "pg": 55, "s": 5.08, "e": 5.64}, {"w": "but", "b": [470, 111, 517, 155], "pg": 55, "s": 5.94, "e": 6.36}, {"w": "also", "b": [525, 111, 580, 155], "pg": 55, "s": 6.36, "e": 6.64}, {"w": "changed", "b": [588, 111, 703, 155], "pg": 55, "s": 6.64, "e": 7.12}, {"w": "civilizations", "b": [712, 111, 879, 155], "pg": 55, "s": 7.12, "e": 7.66}, {"w": "around", "b": [887, 111, 986, 155], "pg": 55, "s": 7.66, "e": 8.3}, {"w": "the", "b": [995, 111, 1040, 155], "pg": 55, "s": 8.3, "e": 8.46}, {"w": "world.", "b": [1048, 111, 1137, 155], "pg": 55, "s": 8.46, "e": 8.74}, {"w": "It", "b": [1145, 111, 1168, 155], "pg": 55, "s": 9.08, "e": 9.62}, {"w": "first", "b": [1177, 111, 1233, 155], "pg": 55, "s": 9.62, "e": 9.88}, {"w": "spread", "b": [1241, 111, 1332, 155], "pg": 55, "s": 9.88, "e": 10.14}, {"w": "to", "b": [197, 156, 227, 200], "pg": 55, "s": 10.14, "e": 10.3}, {"w": "China’s", "b": [239, 156, 346, 200], "pg": 55, "s": 10.3, "e": 10.84}, {"w": "neighbouring", "b": [358, 156, 556, 200], "pg": 55, "s": 11.02, "e": 11.2}, {"w": "countries", "b": [568, 156, 705, 200], "pg": 55, "s": 11.2, "e": 11.8}, {"w": "and", "b": [717, 156, 771, 200], "pg": 55, "s": 11.8, "e": 12.38}, {"w": "finally", "b": [783, 156, 875, 200], "pg": 55, "s": 12.38, "e": 12.86}, {"w": "reached", "b": [887, 156, 1002, 200], "pg": 55, "s": 12.86, "e": 13.26}, {"w": "Europe", "b": [1014, 156, 1120, 200], "pg": 55, "s": 13.26, "e": 13.62}, {"w": "through", "b": [1132, 156, 1249, 200], "pg": 55, "s": 13.62, "e": 13.92}, {"w": "Arab", "b": [1261, 156, 1332, 200], "pg": 55, "s": 13.92, "e": 14.24}, {"w": "countries", "b": [197, 200, 327, 244], "pg": 55, "s": 14.24, "e": 14.74}, {"w": "in", "b": [336, 200, 363, 244], "pg": 55, "s": 14.74, "e": 15.0}, {"w": "the", "b": [372, 200, 417, 244], "pg": 55, "s": 15.0, "e": 15.08}, {"w": "12th", "b": [427, 200, 491, 244], "pg": 55, "s": 15.25, "e": 15.42}, {"w": "century.", "b": [500, 200, 613, 244], "pg": 55, "s": 15.42, "e": 15.8}, {"w": "When", "b": [622, 200, 707, 244], "pg": 55, "s": 16.24, "e": 16.74}, {"w": "the", "b": [716, 200, 761, 244], "pg": 55, "s": 16.74, "e": 16.84}, {"w": "use", "b": [771, 200, 817, 244], "pg": 55, "s": 16.84, "e": 17.04}, {"w": "of", "b": [826, 200, 854, 244], "pg": 55, "s": 17.04, "e": 17.2}, {"w": "paper", "b": [863, 200, 941, 244], "pg": 55, "s": 17.2, "e": 17.56}, {"w": "and", "b": [951, 200, 1002, 244], "pg": 55, "s": 17.56, "e": 17.76}, {"w": "printing", "b": [1011, 200, 1124, 244], "pg": 55, "s": 17.76, "e": 18.08}, {"w": "came", "b": [1133, 200, 1206, 244], "pg": 55, "s": 18.08, "e": 18.42}, {"w": "together", "b": [1215, 200, 1332, 244], "pg": 55, "s": 18.42, "e": 18.76}, {"w": "in", "b": [197, 245, 224, 289], "pg": 55, "s": 18.76, "e": 19.0}, {"w": "later", "b": [234, 245, 296, 289], "pg": 55, "s": 19.0, "e": 19.24}, {"w": "centuries,", "b": [305, 245, 441, 289], "pg": 55, "s": 19.24, "e": 19.78}, {"w": "it", "b": [450, 245, 471, 289], "pg": 55, "s": 20.2, "e": 20.52}, {"w": "led", "b": [481, 245, 523, 289], "pg": 55, "s": 20.52, "e": 20.66}, {"w": "to", "b": [532, 245, 561, 289], "pg": 55, "s": 20.66, "e": 20.84}, {"w": "a", "b": [571, 245, 586, 289], "pg": 55, "s": 20.84, "e": 20.96}, {"w": "rapid", "b": [595, 245, 668, 289], "pg": 55, "s": 20.96, "e": 21.3}, {"w": "increase", "b": [677, 245, 790, 289], "pg": 55, "s": 21.3, "e": 21.78}, {"w": "in", "b": [800, 245, 827, 289], "pg": 55, "s": 21.78, "e": 22.1}, {"w": "the", "b": [837, 245, 882, 289], "pg": 55, "s": 22.1, "e": 22.18}, {"w": "number", "b": [891, 245, 1000, 289], "pg": 55, "s": 22.18, "e": 22.36}, {"w": "of", "b": [1009, 245, 1037, 289], "pg": 55, "s": 22.36, "e": 22.5}, {"w": "books.", "b": [1047, 245, 1138, 289], "pg": 55, "s": 22.5, "e": 22.82}, {"w": "This", "b": [1148, 245, 1212, 289], "pg": 55, "s": 23.18, "e": 23.78}, {"w": "resulted", "b": [1221, 245, 1332, 289], "pg": 55, "s": 23.78, "e": 24.24}, {"w": "in", "b": [197, 289, 224, 333], "pg": 55, "s": 24.24, "e": 24.46}, {"w": "a", "b": [232, 289, 247, 333], "pg": 55, "s": 24.46, "e": 24.58}, {"w": "new", "b": [255, 289, 312, 333], "pg": 55, "s": 24.58, "e": 24.76}, {"w": "birth", "b": [319, 289, 389, 333], "pg": 55, "s": 24.76, "e": 24.98}, {"w": "of", "b": [396, 289, 424, 333], "pg": 55, "s": 24.98, "e": 25.18}, {"w": "knowledge,", "b": [432, 289, 590, 333], "pg": 55, "s": 25.18, "e": 25.66}, {"w": "creating", "b": [597, 289, 708, 333], "pg": 55, "s": 25.84, "e": 26.4}, {"w": "the", "b": [716, 289, 761, 333], "pg": 55, "s": 26.4, "e": 26.6}, {"w": "world", "b": [768, 289, 849, 333], "pg": 55, "s": 26.6, "e": 26.84}, {"w": "we", "b": [856, 289, 895, 333], "pg": 55, "s": 26.84, "e": 27.06}, {"w": "have", "b": [903, 289, 966, 333], "pg": 55, "s": 27.06, "e": 27.28}, {"w": "today.", "b": [974, 289, 1057, 333], "pg": 55, "s": 27.28, "e": 27.58}], "page": 55, "file": "p5.m4a"},
};
// PARA>>
const IS5 = (k) => k === 'p5' && !PARA_DATA.p5 && !!PARA_DATA.p6;          // 肖邦第 5 段走自己的老路；别的课全部走通用的段落数据
const PKEYS = (PARA_DATA.p6 && !PARA_DATA.p5 ? [...Object.keys(PARA_DATA), 'p5'] : Object.keys(PARA_DATA)).sort((a, b) => +a.slice(1) - +b.slice(1)), NP = PKEYS.length;
const START = (() => { try { const q = new URLSearchParams(location.search).get('para'); return q && /^[1-9]$/.test(q) ? 'p' + q : 'p1'; } catch { return 'p1'; } })();          // 打开时从第几段开始（默认第 1 段；?para=5 直接到第 5 段）

export default {
  id: 'u5paper',
  fig: 'Section B 1b',
  title: "An Invention That Changed the World（造纸术）",
  flow: 'explore',
  ask: "How do we turn ideas into reality?",
  need: '跟着朗读，书中间长出一座小剧场；每句读完停下来，点书上的词、点戏里的人。',
  conclusion: { crops: [{ page: 54, rect: [60, 260, 460, 650] }], quote: "Finally, this fibre was dried and pressed to form paper.", src: "课本 · Unit 5 Section B" },

  create({ aim, prewarm }) {
    const root = new THREE.Group();
    const Wd = new THREE.Group(); root.add(Wd);          // 里面用世界的尺寸（书高 2）：第一帧按书的缩放换算
    { const full = THREE.Object3D.prototype.updateMatrixWorld;          // 每帧算两遍位置：引擎开头那遍整棵算（Wd.updateAll，照旧）；渲染器画之前那遍只算看得见的——藏着的不画，开头那遍已经算过
      const vis = (o, force) => {
        if (o !== Wd && o.updateMatrixWorld !== full) { o.updateMatrixWorld(force); return; }          // 相机这类自己改写过的，照它自己的来
        if (o.matrixAutoUpdate) o.updateMatrix();
        if (o.matrixWorldNeedsUpdate || force) { if (o.matrixWorldAutoUpdate === true) o.matrixWorld.multiplyMatrices(o.parent.matrixWorld, o.matrix); o.matrixWorldNeedsUpdate = false; force = true; }
        const ch = o.children; for (let i = 0, l = ch.length; i < l; i++) if (ch[i].visible) vis(ch[i], force);
      };
      Wd.updateMatrixWorld = (force) => vis(Wd, force); Wd.updateAll = () => full.call(Wd, true); }
    let dead = false, ready = false, S1 = 1; const ORIGIN = new V3();
    const now = () => performance.now() / 1000;
    const clamp01 = (x) => Math.min(1, Math.max(0, x));
    const back = (k) => { const c1 = 1.3, c3 = c1 + 1; return 1 + c3 * (k - 1) ** 3 + c1 * (k - 1) ** 2; };
    const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
    const damp = (a, b, r, dt) => a + (b - a) * Math.min(1, dt * r);
    const bk = () => globalThis.__lb?.book;
    const pageAt = (page, x, y, lift = 0.002) => { const b = bk(); const w = b.pageToWorld(page, (x * b.PW) / 1450, (y * b.PH) / 2048, lift); const v = w.sub(ORIGIN); v.y = Math.max(v.y, 0.002); return v; };          // 课本页图上的一点（1450×2048 像素）→ Wd 里的坐标（相对活页摆放的原点）

    // ── 材质：每个人、每样东西各用各的；主角亮、配角退到暗处、被看低时灰，都从它本来的颜色算
    const M = (color, rough = 0.8, extra = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra }); m.userData.base = m.color.clone(); return m; };
    const solid = (m) => { m.castShadow = true; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const mesh = (geo, mat, parent, x = 0, y = 0, z = 0) => { const m = solid(new THREE.Mesh(geo, mat)); m.position.set(x, y, z); parent.add(m); return m; };
    const joint = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
    const lathe = (pts, seg = 18, p0 = 0, pl = Math.PI * 2) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg, p0, pl);
    const limb = (r0, r1, len, bulge = 0) => {          // 一节胳膊/腿：从关节往下垂，上粗下细，两头圆
      const p = [];
      for (let i = 0; i <= 4; i++) { const a = (Math.PI / 2) * (1 - i / 4); p.push([r1 * Math.cos(a), -len - 0.8 * r1 * Math.sin(a)]); }
      for (let i = 1; i <= 9; i++) { const t = 1 - i / 10; p.push([r0 + (r1 - r0) * t + bulge * Math.sin(Math.PI * t), -len * t]); }
      for (let i = 0; i <= 4; i++) { const a = (Math.PI / 2) * (i / 4); p.push([r0 * Math.cos(a), 0.8 * r0 * Math.sin(a)]); }
      return lathe(p, 14);
    };
    const canvasTex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
    const roseTex = canvasTex(1024, 256, (x, w, h) => {          // 民间舞裙：深色裙面，裙边一圈红玫瑰、绿叶
      x.fillStyle = '#1f1c27'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#b8262d'; x.fillRect(0, h - 16, w, 9);
      const rose = (cx, cy, r) => { x.fillStyle = '#3f6a3c'; for (const a of [-0.8, 0.8, 2.5]) { x.beginPath(); x.ellipse(cx + Math.cos(a) * r * 1.3, cy + Math.sin(a) * r * 0.9, r * 0.8, r * 0.4, a, 0, Math.PI * 2); x.fill(); } x.fillStyle = '#c8323a'; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#7e161d'; x.lineWidth = r * 0.17; for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(cx, cy, r * (0.72 - k * 0.22), k, k + 4.3); x.stroke(); } };
      for (let i = 0; i < 9; i++) { rose(((i + 0.5) * w) / 9, h - 62, 25); rose(((i + 1) * w) / 9, h - 118, 13); }
    });
    const stripeTex = canvasTex(64, 8, (x, w, h) => { x.fillStyle = '#efe8da'; x.fillRect(0, 0, w, h); x.fillStyle = '#b52a2f'; for (let i = 0; i < 4; i++) x.fillRect(i * 16, 0, 8, h); }, [3, 1]);          // 民间男子的红白条纹裤
    const floorTex = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#1e2843'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)'; x.fillRect(0, i * 32, w, 32); x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(0, i * 32, w, 1.5); } });          // 舞台地板：深蓝的木条
    const keysTex = canvasTex(512, 64, (x, w, h) => { x.fillStyle = '#f4efe2'; x.fillRect(0, 0, w, h); const n = 52, kw = w / n; x.fillStyle = '#2a2622'; for (let i = 1; i < n; i++) x.fillRect(i * kw - 0.6, 0, 1.2, h); const pat = [1, 1, 0, 1, 1, 1, 0]; for (let i = 0; i < n - 1; i++) if (pat[(i + 5) % 7]) x.fillRect((i + 1) * kw - kw * 0.3, 0, kw * 0.6, h * 0.62); });

    // ── 人：八个头高，关节一节一节能转；衣服、帽子、头发、手里的东西是关键处，做细
    const torso = (H, s) => { const p = [[0, -0.035], [s.hip * 0.85, -0.03], [s.hip, -0.004], [s.hip * 0.97, 0.035], [s.waist, 0.11], [s.chest * 0.96, 0.19], [s.chest, 0.228], [s.sho, 0.268], [s.sho * 0.8, 0.3], [s.neck * 1.5, 0.322], [s.neck, 0.333], [0, 0.336]]; const g = lathe(p.map(([r, y]) => [r * H, y * H]), 22); g.scale(1, 1, s.depth); return g; };
    const MAN = { hip: 0.066, waist: 0.058, chest: 0.074, sho: 0.08, neck: 0.022, depth: 0.66 }, WOMAN = { hip: 0.07, waist: 0.045, chest: 0.064, sho: 0.064, neck: 0.019, depth: 0.7 };
    const FACES = [];          // 画上去的脸：眼睛、眉毛、嘴、腮红，换表情、会眨眼
    const FACE_TEX = {};
    const faceTex = (e) => {
      if (FACE_TEX[e]) return FACE_TEX[e];
      const t = canvasTex(256, 216, (x, w, h) => {
        x.clearRect(0, 0, w, h); x.lineCap = 'round'; x.lineJoin = 'round';
        const ink = '#2b1d18', lip = '#8e3b30', EX = 30, EY = 88;
        const blush = (a) => { for (const sx of [-1, 1]) { const g = x.createRadialGradient(128 + sx * 44, 122, 1, 128 + sx * 44, 122, 17); g.addColorStop(0, `rgba(226,120,110,${a})`); g.addColorStop(1, 'rgba(226,120,110,0)'); x.fillStyle = g; x.fillRect(128 + sx * 44 - 18, 104, 36, 36); } };
        const dot = (rx, ry, dy = 0) => { for (const sx of [-1, 1]) { x.fillStyle = ink; x.beginPath(); x.ellipse(128 + sx * EX, EY + dy, rx, ry, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.arc(128 + sx * EX + 2, EY + dy - ry * 0.4, Math.max(1.4, rx * 0.32), 0, 7); x.fill(); } };
        const shut = (up) => { x.strokeStyle = ink; x.lineWidth = 5; for (const sx of [-1, 1]) { x.beginPath(); if (up) x.arc(128 + sx * EX, EY + 5, 9, Math.PI * 1.15, Math.PI * 1.85); else x.arc(128 + sx * EX, EY - 5, 9, Math.PI * 0.15, Math.PI * 0.85); x.stroke(); } };
        const brows = (lift = 0, tilt = 0) => { x.strokeStyle = ink; x.lineWidth = 5; for (const sx of [-1, 1]) { x.beginPath(); x.moveTo(128 + sx * (EX - 11), 58 - lift + tilt * 6); x.lineTo(128 + sx * (EX + 11), 58 - lift - tilt * 2); x.stroke(); } };
        const mouth = (kind) => {
          x.strokeStyle = lip; x.fillStyle = lip; x.lineWidth = 5;
          if (kind === 'line') { x.beginPath(); x.moveTo(116, 158); x.lineTo(140, 158); x.stroke(); }
          else if (kind === 'smile') { x.beginPath(); x.arc(128, 146, 15, Math.PI * 0.2, Math.PI * 0.8); x.stroke(); }
          else if (kind === 'open') { x.beginPath(); x.moveTo(110, 150); x.quadraticCurveTo(128, 182, 146, 150); x.closePath(); x.fill(); x.fillStyle = '#d97f74'; x.beginPath(); x.ellipse(128, 164, 8, 4, 0, 0, 7); x.fill(); }
          else if (kind === 'o') { x.beginPath(); x.ellipse(128, 160, 7, 9, 0, 0, 7); x.fill(); }
          else if (kind === 'down') { x.beginPath(); x.arc(128, 174, 14, Math.PI * 1.22, Math.PI * 1.78); x.stroke(); }
          else if (kind === 'soft') { x.beginPath(); x.arc(128, 150, 11, Math.PI * 0.28, Math.PI * 0.72); x.stroke(); }
        };
        const E = {
          neutral: () => { dot(6.5, 8.5); brows(); mouth('soft'); },
          blink: () => { shut(false); brows(); mouth('soft'); },
          listen: () => { dot(6.5, 8.5); brows(4, 0.6); mouth('line'); },
          smile: () => { dot(6.5, 8); brows(2); mouth('smile'); blush(0.45); },
          joy: () => { shut(true); brows(5); mouth('open'); blush(0.6); },
          surprise: () => { dot(8, 10.5); brows(10); mouth('o'); },
          sad: () => { dot(5.5, 7, 2); brows(2, -1.6); mouth('down'); },
          focus: () => { shut(false); brows(0); mouth('soft'); },
          proud: () => { dot(6.5, 5, 2); x.strokeStyle = ink; x.lineWidth = 5; for (const sx of [-1, 1]) { x.beginPath(); x.moveTo(128 + sx * (EX - 9), EY - 3); x.lineTo(128 + sx * (EX + 9), EY - 3); x.stroke(); } brows(-2, 0.4); mouth('line'); },
          sing: () => { shut(false); brows(4); mouth('o'); blush(0.35); },
        };
        (E[e] || E.neutral)();
      });
      return (FACE_TEX[e] = t);
    };
    const setFace = (P, e) => { if (!P || !P.faceM) return; P.face = e; if (!P.blinkNow) P.faceM.map = faceTex(e); };
    const exprTo = (P, e) => { if (!P || !P.faceM || P.face === e) return; P.faceM.map = faceTex('blink'); P.blinkNow = false; clearTimeout(P.faceT); P.faceT = setTimeout(() => { P.face = e; P.faceM.map = faceTex(e); }, 110); };          // 换表情：先眨一下眼（不是一帧硬切）
    const faceTick = (dt) => { for (const P of FACES) { if (!P.root.visible) continue; P.blinkT = (P.blinkT ?? 1 + Math.random() * 3) - dt; const can = !['joy', 'focus', 'sing'].includes(P.face); if (P.blinkNow) { if (P.blinkT < 0) { P.blinkNow = false; P.faceM.map = faceTex(P.face); P.blinkT = 2 + Math.random() * 3.5; } } else if (P.blinkT < 0 && can) { P.blinkNow = true; P.faceM.map = faceTex('blink'); P.blinkT = 0.13; } else if (P.blinkT < 0) P.blinkT = 1.5; } };
    const body = (H, L, shX) => {
      const P = { H, root: new THREE.Group(), upperLen: 0.165 * H, foreLen: 0.15 * H };
      const hips = (P.hips = joint(P.root, 0, 0.5 * H, 0));
      P.thigh = []; P.shin = []; P.sh = []; P.el = []; P.hand = [];
      for (const s of [-1, 1]) {
        const th = joint(hips, s * 0.04 * H, 0, 0); mesh(limb(0.037 * H, 0.028 * H, 0.235 * H, 0.004 * H), L.thigh, th);
        const sn = joint(th, 0, -0.235 * H, 0); mesh(limb(0.028 * H, 0.02 * H, 0.215 * H, 0.004 * H), L.shin, sn);
        const ft = mesh(new THREE.SphereGeometry(0.027 * H, 12, 8), L.foot, sn, 0, -0.232 * H, 0.02 * H); ft.scale.set(0.8, 0.5, 1.8);
        P.thigh.push(th); P.shin.push(sn);
      }
      const spine = (P.spine = joint(hips, 0, 0, 0));
      mesh(torso(H, L.shape), L.torso, spine);
      const neck = (P.neck = joint(spine, 0, 0.315 * H, 0)); neck.rotation.order = 'YXZ';
      mesh(limb(0.02 * H, 0.022 * H, 0.05 * H), L.skin, neck, 0, 0.05 * H, 0);
      const head = (P.head = joint(neck, 0, 0.085 * H, 0));
      const sk = mesh(new THREE.SphereGeometry(0.058 * H, 22, 16), L.skin, head); sk.scale.set(0.9, 1.12, 0.98);
      const nose = mesh(new THREE.ConeGeometry(0.009 * H, 0.024 * H, 6), L.skin, head, 0, -0.006 * H, 0.056 * H); nose.rotation.x = Math.PI / 2;
      { const fm = new THREE.MeshStandardMaterial({ map: faceTex('neutral'), transparent: true, alphaTest: 0.35, roughness: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }); fm.userData.inkKeepTextures = true; fm.userData.base = new THREE.Color(1, 1, 1); const fc = mesh(new THREE.SphereGeometry(0.0592 * H, 28, 20, Math.PI / 2 - 0.9, 1.8, Math.PI / 2 - 0.75, 1.5), fm, head); fc.scale.set(0.9, 1.12, 0.98); fc.userData.noOutline = true; fc.userData.noFrame = true; fc.raycast = () => {}; fc.renderOrder = 2; P.faceM = fm; P.face = 'neutral'; FACES.push(P); head.scale.setScalar(1.22); }          // 画上去的脸（会换表情、会眨眼）；头稍大一点，投屏也看得清表情          // 眼睛、眉毛：脸是关键处，不能是一张白板
      for (const s of [-1, 1]) {
        const sj = joint(spine, s * shX * H, 0.285 * H, 0); mesh(limb(0.024 * H, 0.019 * H, 0.165 * H, 0.002 * H), L.upper, sj);
        const ej = joint(sj, 0, -0.165 * H, 0); mesh(limb(0.018 * H, 0.014 * H, 0.15 * H, 0.002 * H), L.fore, ej);
        const hj = joint(ej, 0, -0.15 * H, 0); const hd = mesh(new THREE.SphereGeometry(0.017 * H, 10, 8), L.skin, hj, 0, -0.014 * H, 0); hd.scale.set(0.75, 1.4, 0.55);
        P.sh.push(sj); P.el.push(ej); P.hand.push(hj);
      }
      return P;
    };
    const hairCap = (P, mat, k = 1) => { const c = mesh(new THREE.SphereGeometry(0.061 * P.H * k, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), mat, P.head, 0, 0.004 * P.H, -0.005 * P.H); c.scale.set(0.94, 1.12, 1.0); c.rotation.x = -0.38; return c; };
    const pleat = (geo, H, len, k = 0.07, n = 11) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = clamp01(-y / len), a = Math.atan2(x, z), f = 1 + k * t * Math.sin(n * a); p.setX(i, x * f); p.setZ(i, z * f); } geo.computeVertexNormals(); return geo; };
    const skirtGeo = (H, top, r0, r1, len, wave) => { const prof = []; for (let i = 0; i <= 14; i++) { const t = i / 14; prof.push([(r0 + (r1 - r0) * Math.pow(t, 0.8)) * H, -t * len * H]); } prof.reverse(); return pleat(lathe(prof, 48), H, len * H, wave); };

    const figure = (kind, H, o = {}) => {
      const mats = [];
      const mk = (c, r = 0.82, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const woman = kind === 'folkWoman' || kind === 'nobleWoman', folk = kind === 'folkMan' || kind === 'folkWoman', gent = kind === 'nobleMan' || kind === 'chopin';
      const skin = mk(0xe6bf9c, 0.62), shirt = mk(0xefe9dd, 0.9), boot = mk(0x1a1614, 0.45);
      const coat = gent ? mk(o.coat ?? 0x1e2740, 0.72) : kind === 'nobleWoman' ? mk(o.gown ?? 0x26365c, 0.6) : null;
      const pants = kind === 'folkMan' ? mk(0xffffff, 0.88, { map: stripeTex }) : kind === 'folkWoman' ? mk(0xece6da, 0.9) : mk(kind === 'chopin' ? 0x4a4a52 : 0x353740, 0.8);
      const L = { thigh: pants, shin: folk ? boot : pants, foot: boot, torso: coat || shirt, upper: coat || shirt, fore: kind === 'nobleWoman' ? mk(0xf3efe6, 0.85) : coat || shirt, skin, eye: mk(0x2a1d16, 0.5), shape: woman ? WOMAN : MAN };
      const P = body(H, L, woman ? 0.077 : 0.09);
      P.mats = mats; P.kind = kind; if (P.faceM) mats.push(P.faceM); for (const m of mats) m.userData.inkFg = true;
      const hair = mk(o.hair ?? 0x3a2518, 0.92);
      const red = mk(0xbd272d, 0.68);
      if (kind === 'folkMan') {
        const vest = mk(0x1c1a21, 0.72); vest.side = THREE.DoubleSide;
        mesh(lathe([[0.071, 0.0], [0.064, 0.08], [0.077, 0.18], [0.08, 0.232], [0.073, 0.272]].map(([r, y]) => [r * H, y * H]), 22, 0.5, Math.PI * 2 - 1.0), vest, P.spine).scale.z = 0.72;          // 黑背心，前面敞开露出白衬衫
        for (const s of [-1, 1]) { const pf = mesh(new THREE.SphereGeometry(0.034 * H, 14, 10), shirt, P.sh[s < 0 ? 0 : 1], 0, -0.05 * H, 0); pf.scale.set(1, 1.5, 1); const cu = mesh(new THREE.SphereGeometry(0.024 * H, 12, 8), shirt, P.el[s < 0 ? 0 : 1], 0, -0.12 * H, 0); cu.scale.set(1, 1.2, 1); }          // 宽袖子
        const sash = mesh(new THREE.TorusGeometry(0.064 * H, 0.012 * H, 8, 28), red, P.spine, 0, 0.03 * H, 0); sash.rotation.x = Math.PI / 2; sash.scale.set(1, 0.74, 1.7);          // 红腰带
        const tail = (P.sash = joint(P.spine, 0.05 * H, 0.03 * H, 0.025 * H)); for (const dx of [0, 0.014]) { const b = mesh(new THREE.BoxGeometry(0.018 * H, 0.13 * H, 0.004 * H), red, tail, dx * H, -0.065 * H, 0); b.rotation.z = dx ? 0.12 : -0.05; }
        hairCap(P, hair);
        const hatM = mk(0x161419, 0.55), hat = (P.hat = joint(P.head, 0, 0.048 * H, -0.004 * H)); hat.rotation.x = -0.1;
        mesh(new THREE.CylinderGeometry(0.09 * H, 0.092 * H, 0.007 * H, 30), hatM, hat);
        mesh(new THREE.CylinderGeometry(0.05 * H, 0.056 * H, 0.052 * H, 24), hatM, hat, 0, 0.028 * H, 0);
        mesh(new THREE.CylinderGeometry(0.0568 * H, 0.0578 * H, 0.013 * H, 24), red, hat, 0, 0.011 * H, 0);
        if (o.feather) { const fw = mk(0xf3eee4, 0.9); for (const [m, x, rz, len] of [[fw, -0.035, 0.55, 0.15], [red, -0.045, 0.85, 0.12]]) { const f = mesh(new THREE.ConeGeometry(0.012 * H, len * H, 6), m, hat, x * H, 0.05 * H, -0.02 * H); f.scale.z = 0.3; f.rotation.set(-0.45, 0, rz); } }
      } else if (kind === 'folkWoman') {
        const bod = mk(0x1b1920, 0.65);
        mesh(lathe([[0, 0.02], [0.073, 0.022], [0.05, 0.1], [0.05, 0.125], [0.066, 0.19], [0.068, 0.214], [0, 0.216]].map(([r, y]) => [r * H, y * H]), 22), bod, P.spine).scale.z = 0.74;          // 黑色紧身背心，胸口以上是白衬衫
        const trim = mesh(new THREE.TorusGeometry(0.068 * H, 0.004 * H, 6, 28), red, P.spine, 0, 0.212 * H, 0); trim.rotation.x = Math.PI / 2; trim.scale.y = 0.75;
        for (const s of [0, 1]) { const pf = mesh(new THREE.SphereGeometry(0.036 * H, 14, 10), shirt, P.sh[s], 0, -0.035 * H, 0); pf.scale.set(1, 1.25, 1); }          // 泡泡袖
        const skirt = (P.skirt = joint(P.hips, 0, 0.1 * H, 0));
        const skm = mk(0xffffff, 0.86, { map: roseTex }); skm.side = THREE.DoubleSide;
        const pet = mk(0xf4f0e7, 0.92); pet.side = THREE.DoubleSide;
        mesh(skirtGeo(H, 0, 0.056, 0.205, 0.37, 0.05), pet, skirt, 0, -0.012 * H, 0);          // 白衬裙，裙边露一点
        mesh(skirtGeo(H, 0, 0.055, 0.2, 0.36, 0.07), skm, skirt);
        hairCap(P, hair);
        const br = (P.braid = joint(P.head, 0, -0.012 * H, -0.05 * H));
        for (let i = 0; i < 8; i++) { const k = i / 7, bb = mesh(new THREE.SphereGeometry(0.0135 * H * (1 - k * 0.3), 10, 8), hair, br, 0, -k * 0.21 * H, -Math.sin(k * Math.PI) * 0.018 * H); bb.scale.set(1, 1.35, 0.9); }          // 一根长辫子（一节一节编起来的）
        for (const s of [-1, 1]) { const rb = mesh(new THREE.BoxGeometry(0.013 * H, 0.08 * H, 0.003 * H), red, br, s * 0.008 * H, -0.25 * H, -0.01 * H); rb.rotation.z = s * 0.28; }          // 辫梢的红丝带
        const fl = mk(0xe6b23a, 0.7);
        for (let i = 0; i < 7; i++) { const a = -1.05 + i * 0.35; mesh(new THREE.SphereGeometry((i % 2 ? 0.012 : 0.014) * H, 10, 8), i % 2 ? fl : red, P.head, Math.sin(a) * 0.054 * H, 0.046 * H, Math.cos(a) * 0.036 * H - 0.006 * H); }          // 头上一圈小花
      } else if (kind === 'nobleMan' || kind === 'chopin') {
        for (const s of [-1, 1]) { const t = mesh(new THREE.BoxGeometry(0.056 * H, 0.32 * H, 0.008 * H), coat, P.hips, s * 0.03 * H, -0.14 * H, -0.047 * H); t.rotation.set(0.1, 0, s * 0.07); }          // 燕尾服的后摆（长一点，黑的一大块）
        const front = mesh(new THREE.BoxGeometry(0.066 * H, 0.1 * H, 0.004 * H), shirt, P.spine, 0, 0.262 * H, 0.046 * H); front.rotation.x = -0.12;          // 白衬衫的前胸（大一块白，和黑衣服分得开）
        const col = mesh(new THREE.TorusGeometry(0.024 * H, 0.007 * H, 6, 18), shirt, P.spine, 0, 0.318 * H, 0.003 * H); col.rotation.x = Math.PI / 2;          // 立领
        if (kind === 'chopin') {
          const tie = mk(0x121014, 0.5);
          for (const s of [-1, 1]) { const w = mesh(new THREE.SphereGeometry(0.016 * H, 10, 8), tie, P.spine, s * 0.016 * H, 0.3 * H, 0.046 * H); w.scale.set(1.2, 0.7, 0.5); }          // 黑领结
          mesh(new THREE.SphereGeometry(0.008 * H, 8, 6), tie, P.spine, 0, 0.3 * H, 0.05 * H);
          hairCap(P, hair, 1.04);
          for (const s of [-1, 1]) { const v = mesh(new THREE.SphereGeometry(0.03 * H, 12, 10), hair, P.head, s * 0.045 * H, 0.0, -0.01 * H); v.scale.set(0.7, 1.15, 1.1); }          // 往两边蓬的头发
          const q = mesh(new THREE.SphereGeometry(0.03 * H, 12, 10), hair, P.head, 0.012 * H, 0.052 * H, 0.02 * H); q.scale.set(1.9, 0.8, 1.35);
          const fl = mesh(new THREE.SphereGeometry(0.026 * H, 12, 10), hair, P.head, 0.022 * H, 0.04 * H, 0.046 * H); fl.scale.set(1.7, 0.55, 0.7); fl.rotation.set(0.3, 0, -0.45);          // 头发是一整团：顶上蓬起来，额前一绺斜着扫下来
          const bk = mesh(new THREE.SphereGeometry(0.034 * H, 12, 10), hair, P.head, 0, 0.01 * H, -0.04 * H); bk.scale.set(1.5, 1.2, 0.9);
        } else {
          const cr = mesh(new THREE.ConeGeometry(0.019 * H, 0.05 * H, 8), shirt, P.spine, 0, 0.29 * H, 0.043 * H); cr.rotation.x = Math.PI;          // 白领巾
          hairCap(P, hair);
          for (const s of [-1, 1]) { const v = mesh(new THREE.SphereGeometry(0.022 * H, 10, 8), hair, P.head, s * 0.05 * H, -0.01 * H, -0.012 * H); v.scale.set(0.6, 1.0, 1.0); }
        }
      } else if (kind === 'nobleWoman') {
        const skirt = (P.skirt = joint(P.hips, 0, 0.13 * H, 0));
        coat.side = THREE.DoubleSide;
        mesh(skirtGeo(H, 0, 0.052, 0.25, 0.63, 0.035), coat, skirt);          // 长裙到地
        for (const s of [0, 1]) { const pf = mesh(new THREE.SphereGeometry(0.046 * H, 14, 10), coat, P.sh[s], 0, -0.05 * H, 0); pf.scale.set(1, 1.45, 1); }          // 羊腿袖
        const neckline = mesh(new THREE.SphereGeometry(0.05 * H, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.3), skin, P.spine, 0, 0.24 * H, 0); neckline.scale.set(1.2, 1, 0.75);          // 领口露出的肩颈
        hairCap(P, hair);
        mesh(new THREE.SphereGeometry(0.032 * H, 12, 10), hair, P.head, 0, 0.04 * H, -0.045 * H);          // 盘起来的发髻
        for (const s of [-1, 1]) { const c = mesh(new THREE.SphereGeometry(0.018 * H, 10, 8), hair, P.head, s * 0.05 * H, 0.0, 0.01 * H); c.scale.set(0.7, 1.2, 0.9); }          // 两边的卷发
      }
      P.pop = { t: -1, delay: 0 };
      P.root.scale.setScalar(0.001); P.root.visible = false;
      return P;
    };

    // ── 两节胳膊够到一个点（身子坐标里），肘往 pole 那边弯
    const _a = new V3(), _b = new V3(), _m = new THREE.Matrix4();
    const reach = (P, i, target, pole) => {
      const sj = P.sh[i], ej = P.el[i], A = P.upperLen, B = P.foreLen + 0.016 * P.H;
      const d = _a.copy(target).sub(sj.position); const D = THREE.MathUtils.clamp(d.length(), Math.abs(A - B) + 1e-4, (A + B) * 0.998); d.normalize();
      const elbow = Math.PI - Math.acos(THREE.MathUtils.clamp((A * A + B * B - D * D) / (2 * A * B), -1, 1));
      const sAng = Math.acos(THREE.MathUtils.clamp((A * A + D * D - B * B) / (2 * A * D), -1, 1));
      const pn = _b.copy(pole).addScaledVector(d, -pole.dot(d)); if (pn.lengthSq() < 1e-8) pn.set(0, 0, 1); pn.normalize();
      const up = d.clone().multiplyScalar(Math.cos(sAng)).addScaledVector(pn, Math.sin(sAng)).normalize();          // 肩 → 肘
      const yAx = up.clone().negate(), zAx = d.clone().addScaledVector(up, -d.dot(up)).normalize(), xAx = new V3().crossVectors(yAx, zAx).normalize();
      _m.makeBasis(xAx, yAx, zAx); sj.quaternion.setFromRotationMatrix(_m); ej.rotation.set(-elbow, 0, 0);
    };
    const toLocal = (obj, w) => obj.worldToLocal(w.clone());
    const wpos = (obj, x = 0, y = 0, z = 0) => obj.localToWorld(new V3(x, y, z));

    // ── 共用动作库：每个键一个姿势，权重 0…1，可以叠（比如 { walk: 1, hold: 1 }、{ sit: 1, think: 1 }）
    //    腿：sit 坐、crouch 蹲、kneel 跪、walk 走、run 跑、climb 爬、slope 上坡（身子前倾、步子小）
    //    身子、头：lean 前倾、bow 低头、up 抬头、back 后仰（大笑、惊讶）、pant 喘、brace 顶风
    //    手：hold 双手端在胸前、carry 扛在肩上、reach 双手向上够、raise 一只手举高、cheer 双臂举成 V、wave 挥手、point 指（F.pointT 目标，TH 坐标）、
    //        push 双手向前推、pull 双手往回拉、hug 双臂环抱、clap 拍手、think 托腮、ask 摊手、talk 说话时一只手比划、touch 一只手往上伸
    //    F.lookTo：头左右转多少（弧度）
    const poseV = (x, y, z) => new V3(x, y, z), poseQ = new THREE.Quaternion();
    const poseArm = (P, i, tgt, pole, w) => { if (w <= 0.001) return; const ex0 = P.el[i].rotation.x; poseQ.copy(P.sh[i].quaternion); reach(P, i, tgt, pole); P.sh[i].quaternion.copy(poseQ.clone().slerp(P.sh[i].quaternion, Math.min(1, w))); P.el[i].rotation.x = ex0 + (P.el[i].rotation.x - ex0) * Math.min(1, w); };
    const poseLegDrop = (P) => { let l = 0; for (const i of [0, 1]) { const a = P.thigh[i].rotation.x, b = P.shin[i].rotation.x; l = Math.max(l, 0.235 * Math.cos(a) + 0.232 * Math.cos(a + b)); } return (0.467 - l) * P.H; };
    const poseSet = (F, o = {}) => { F.pz = { ...o }; F.pk ??= {}; };
    const poseTick = (F, t, dt, rate = 6) => {
      if (!F || !F.spine) return; F.pk ??= {}; F.pz ??= {}; F.lookY ??= 0; F.lookTo ??= 0;
      const K = F.pk, Z = F.pz, H = F.H; for (const q in Z) K[q] = damp(K[q] ?? 0, Z[q], rate, dt); for (const q in K) if (!(q in Z)) K[q] = damp(K[q], 0, rate, dt);
      const k = (q) => K[q] || 0;
      F.lookY = damp(F.lookY, F.lookTo, 4, dt);
      F.stepPh = (F.stepPh ?? 0) + dt * (7 * k('walk') + 12 * k('run') + 5 * k('slope') + 7 * k('climb'));
      const ph = F.stepPh, wk = Math.max(k('walk'), k('slope')), rn = k('run'), cl = k('climb');
      if (!F.walking) {
        const cr = k('crouch'), si = k('sit'), kn = k('kneel');
        for (const i of [0, 1]) { const sw = Math.sin(ph + i * Math.PI), sw2 = Math.max(0, -Math.sin(ph + i * Math.PI));
          F.thigh[i].rotation.set(-1.15 * cr - 1.5 * si - (i ? 0.2 : 1.45) * kn + sw * (0.45 * wk + 0.8 * rn) - (0.5 + 0.35 * sw) * cl - 0.25 * k('slope'), 0, 0);
          F.shin[i].rotation.set(1.95 * cr + 0.15 * si + (i ? 1.65 : 1.45) * kn + sw2 * (0.7 * wk + 1.3 * rn) + (0.7 + 0.35 * sw) * cl + 0.15 * k('slope'), 0, 0); }
        if (!F.ride) F.root.position.y = (F.baseY || 0) - poseLegDrop(F) + Math.abs(Math.cos(ph)) * (0.006 * wk + 0.02 * rn) * H;
      }
      const wob = Math.sin(t * 2.2 + H * 40), sway = Math.sin(t * 3 + H * 50);
      F.spine.rotation.set(0.62 * k('crouch') + 0.3 * k('lean') + 0.38 * k('brace') + 0.42 * k('pant') + 0.15 * cl + 0.3 * k('slope') + 0.25 * rn - 0.22 * k('pull') + 0.12 * k('kneel') + 0.05 * k('carry') + 0.2 * k('push') - 0.25 * k('back'), 0, 0.04 * wob * k('brace') + 0.04 * sway * k('talk'));
      F.neck.rotation.set(-0.45 * k('up') + 0.4 * k('bow') - 0.3 * k('reach') - 0.15 * k('crouch') - 0.2 * k('cheer') - 0.15 * k('slope') - 0.25 * k('back') + 0.12 * k('think'), F.lookY, 0);
      for (const i of [0, 1]) { const s = i ? 1 : -1; F.sh[i].rotation.set(0.05 - Math.sin(ph + i * Math.PI) * (0.4 * wk + 0.9 * rn), 0, s * 0.12); F.el[i].rotation.set(-0.25 - 0.9 * rn, 0, 0); }
      for (const i of [0, 1]) { const s = i ? 1 : -1, cph = Math.sin(t * 7 + i * Math.PI);
        poseArm(F, i, poseV(s * 0.07 * H, 0.34 * H, 0.2 * H), poseV(s, -1, 0), k('crouch'));
        poseArm(F, i, poseV(s * 0.06 * H, 0.2 * H, 0.17 * H), poseV(s, -1, 0), k('hold'));
        poseArm(F, i, poseV(s * 0.055 * H, 0.6 * H, 0.1 * H), poseV(s, -1, 0), k('reach'));
        poseArm(F, i, poseV(s * 0.06 * H, (0.52 + 0.07 * cph) * H, 0.13 * H), poseV(s, -1, 0), cl);
        poseArm(F, i, poseV(s * 0.03 * H, (0.24 + 0.05 * cph) * H, 0.2 * H), poseV(s, -1, 0), k('pull'));
        poseArm(F, i, poseV(s * 0.05 * H, 0.27 * H, 0.27 * H), poseV(s, -0.3, 0), k('push'));
        poseArm(F, i, poseV(s * 0.02 * H, 0.22 * H, 0.13 * H), poseV(s, 0.2, 0.6), k('hug'));
        poseArm(F, i, poseV(s * 0.17 * H, 0.62 * H, 0.05 * H), poseV(s, -1, 0), k('cheer'));
        poseArm(F, i, poseV(s * 0.04 * H, 0.12 * H, 0.2 * H), poseV(s, -1, 0), k('kneel'));
        poseArm(F, i, poseV(s * 0.065 * H, 0.04 * H, 0.13 * H), poseV(s, -1, 0), k('pant'));
        poseArm(F, i, poseV(s * (0.008 + 0.022 * (0.5 + 0.5 * Math.sin(t * 15))) * H, 0.28 * H, 0.14 * H), poseV(s, -1, 0), k('clap'));
        poseArm(F, i, poseV(s * 0.13 * H, 0.23 * H, 0.14 * H), poseV(s, -1, 0), k('ask'));
      }
      poseArm(F, 1, poseV(0.1 * H, 0.64 * H, 0.06 * H), poseV(1, 0, 0), k('raise'));          // 一只手举高
      { const hp = Math.max(0, Math.sin(t * 9)); poseArm(F, 1, poseV(0.08 * H, (0.36 + 0.16 * hp) * H, (0.2 - 0.06 * hp) * H), poseV(1, -0.5, 0), k('hammer')); }          // 挥锤：一只手一下下往前砸
      for (const i of [0, 1]) { const s2 = i ? 1 : -1; poseArm(F, i, poseV(s2 * 0.025 * H, (0.3 - 0.06 * k('plant')) * H, 0.16 * H), poseV(s2, -1, 0), k('plant')); }          // 插杆：双手握着往下插
      poseArm(F, 1, poseV((0.14 + 0.05 * Math.sin(t * 9)) * H, 0.58 * H, 0.05 * H), poseV(1, -0.3, 0), k('wave'));          // 挥手
      poseArm(F, 0, poseV(-0.02 * H, 0.45 * H, 0.13 * H), poseV(-1, -1, 0), k('brace')); poseArm(F, 1, poseV(0.07 * H, 0.16 * H, 0.1 * H), poseV(1, -1, 0), k('brace'));          // 顶风：一只手挡在脸前
      poseArm(F, 1, poseV(0.08 * H, 0.42 * H, 0.02 * H), poseV(1, -1, 0), k('carry'));          // 扛：一只手扶在肩上
      poseArm(F, 0, poseV(-0.11 * H, (0.27 + 0.02 * Math.sin(t * 5)) * H, 0.15 * H), poseV(-1, -1, 0), k('talk'));
      poseArm(F, 1, poseV(0.08 * H, 0.62 * H, 0.04 * H), poseV(1, -1, 0), k('touch'));
      poseArm(F, 0, poseV(-0.012 * H, 0.355 * H, 0.075 * H), poseV(-1, -1, 0), k('think')); poseArm(F, 1, poseV(0.0, 0.2 * H, 0.08 * H), poseV(1, -1, 0), k('think'));          // 托腮
      if (F.pointT && k('point') > 0.001) { F.root.updateMatrixWorld(true); poseArm(F, F.pointI ?? 1, F.spine.worldToLocal(TH.localToWorld(F.pointT.clone())), poseV(F.pointI === 0 ? -1 : 1, -1, 0), k('point')); }
    };

    // ── 道具
    const violin = (H, mats) => {
      const g = new THREE.Group(), wood = M(0x8f4518, 0.34), dark = M(0x1a1210, 0.45); mats.push(wood, dark);
      const L = 0.17 * H, w = 0.05 * H, s = new THREE.Shape();
      s.moveTo(0, -L / 2); s.bezierCurveTo(w * 1.1, -L / 2, w * 1.15, -L * 0.18, w * 0.62, -L * 0.06); s.bezierCurveTo(w * 0.5, 0, w * 0.5, L * 0.06, w * 0.62, L * 0.1); s.bezierCurveTo(w * 1.0, L * 0.22, w * 0.9, L / 2, 0, L / 2);
      s.bezierCurveTo(-w * 0.9, L / 2, -w * 1.0, L * 0.22, -w * 0.62, L * 0.1); s.bezierCurveTo(-w * 0.5, L * 0.06, -w * 0.5, 0, -w * 0.62, -L * 0.06); s.bezierCurveTo(-w * 1.15, -L * 0.18, -w * 1.1, -L / 2, 0, -L / 2);
      const bg = new THREE.ExtrudeGeometry(s, { depth: 0.014 * H, bevelEnabled: true, bevelSize: 0.003 * H, bevelThickness: 0.003 * H, bevelSegments: 2, curveSegments: 10 }); bg.translate(0, 0, -0.007 * H);
      mesh(bg, wood, g);
      mesh(new THREE.BoxGeometry(0.011 * H, 0.15 * H, 0.006 * H), dark, g, 0, L * 0.32, 0.012 * H);          // 指板
      mesh(new THREE.BoxGeometry(0.009 * H, 0.07 * H, 0.011 * H), wood, g, 0, L / 2 + 0.035 * H, 0.004 * H);
      const sc = mesh(new THREE.TorusGeometry(0.008 * H, 0.0038 * H, 6, 14), wood, g, 0, L / 2 + 0.078 * H, 0.004 * H); sc.rotation.y = Math.PI / 2;
      g.userData.len = L;
      return g;
    };
    const bowStick = (H, mats) => { const g = new THREE.Group(), m = M(0x3a2618, 0.5), hairM = M(0xf0ebe0, 0.9); mats.push(m, hairM); mesh(new THREE.CylinderGeometry(0.0024 * H, 0.0032 * H, 0.3 * H, 6), m, g, 0, 0.15 * H, 0); mesh(new THREE.CylinderGeometry(0.0012 * H, 0.0012 * H, 0.28 * H, 4), hairM, g, 0.006 * H, 0.15 * H, 0); return g; };
    const pianoShape = (Wp, Lp) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(Wp, 0); s.lineTo(Wp, Lp * 0.3); s.bezierCurveTo(Wp, Lp * 0.55, Wp * 0.45, Lp * 0.5, Wp * 0.4, Lp * 0.78); s.bezierCurveTo(Wp * 0.36, Lp * 0.96, Wp * 0.2, Lp, 0, Lp); s.lineTo(0, 0); return s; };


    // ── 小剧场：书中间稍微浮起来；地面从中间一圈圈铺开（边缘不规则，像长出来的），上面的景一样一样长起来
    const FLOAT = 0.05, R = 0.5;
    const TH = new THREE.Group(); Wd.add(TH);
    const ENV = [];          // 景的材质：跟着天色变
    const envM = (color, rough = 0.85, extra = {}) => { const m = M(color, rough, extra); ENV.push(m); return m; };
    // ── 从书页上长出来的底座：o = { rx, rz 半径；h(x, z) 高度（本地坐标，边上自动落回 0）；wob 边缘弯曲多少；seed；color；wash 晕开的颜色（null 不要）；rise 边上多宽开始抬起 }
    //    返回 Group：.top 地形本身（环境材质，跟着天色）、.wash 下面那层晕开的颜色。形状由内容决定，也可以不用底座。
    const WASH = [];          // 晕开那层的材质：夜里跟着背景一起暗
    const inkLine = (pts, w = 0.0012, color = 0x18171c) => { const curve = new THREE.CatmullRomCurve3(pts.map((q) => (q.isVector3 ? q : new V3(...q))), false, 'centripetal', 0.2); const m = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, pts.length * 6), w, 5, false), new THREE.MeshBasicMaterial({ color, toneMapped: false })); m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; return m; };          // 一道墨线（山脊、岩带边），颜色和雾灰描边一样；w 是半粗细（TH 单位）
    const pageBase = (o = {}) => {
      const rx = o.rx ?? 0.42, rz = o.rz ?? 0.32, wob = o.wob ?? 0.14, seed = o.seed ?? 1, rise = o.rise ?? 0.32, hf = o.h || (() => 0.012), NS = 120, NR = 36;
      const nz = (a) => { let v = 0; for (let k = 1; k <= 4; k++) v += Math.sin(a * (k * 2 + 1) + seed * (k * 1.7 + 0.3)) / (k * 1.6); return v; };          // 边缘：几层正弦叠成的弯曲轮廓（同一个 seed 每次一样）
      const bnd = (a) => 1 + wob * nz(a);
      const pos = [], idx = [];
      pos.push(0, hf(0, 0), 0);
      for (let r = 1; r <= NR; r++) for (let i = 0; i < NS; i++) { const a = (i / NS) * Math.PI * 2, t = r / NR, b = bnd(a), x = Math.cos(a) * rx * b * t, z = Math.sin(a) * rz * b * t, edge = (1 - THREE.MathUtils.smoothstep(t, 1 - rise, 1)); pos.push(x, Math.max(0, hf(x, z)) * edge + 0.0006 * (1 - t), z); }
      for (let i = 0; i < NS; i++) idx.push(0, 1 + ((i + 1) % NS), 1 + i);
      for (let r = 1; r < NR; r++) for (let i = 0; i < NS; i++) { const a0 = 1 + (r - 1) * NS + i, a1 = 1 + (r - 1) * NS + ((i + 1) % NS), b0 = a0 + NS, b1 = a1 + NS; idx.push(a0, a1, b1, a0, b1, b0); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
      const g = new THREE.Group(), top = new THREE.Mesh(geo, o.mat || envM(o.color ?? 0xc8cdd2, 0.95)); top.receiveShadow = true; top.castShadow = false; top.raycast = () => {}; top.userData.noFrame = true; top.userData.noOutline = true; g.add(top); g.top = top;
      if (o.wash !== null) {
        const wc = new THREE.Color(o.wash ?? 0xdde1e4).convertLinearToSRGB(), tex = canvasTex(512, 512, (c, w, h) => { const id = c.createImageData(w, h), d = id.data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x / w) * 2 - 1, v = (y / h) * 2 - 1, a = Math.atan2(v, u), r = Math.hypot(u, v) / 0.82, b = bnd(a) + 0.05 * Math.sin(a * 23 + seed), q = (1 - THREE.MathUtils.smoothstep(r, b * 0.86, b * 1.12)) * (0.85 + 0.15 * Math.sin(x * 0.13 + y * 0.07 + seed) * Math.sin(y * 0.11 - x * 0.05)), k = (y * w + x) * 4; d[k] = wc.r * 255; d[k + 1] = wc.g * 255; d[k + 2] = wc.b * 255; d[k + 3] = Math.max(0, Math.min(1, q)) * 255; } c.putImageData(id, 0, 0); });
        const wash = new THREE.Mesh(new THREE.PlaneGeometry(rx * 2 / 0.82, rz * 2 / 0.82), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: o.washOp ?? 0.55, depthWrite: false, toneMapped: false })); WASH.push(wash.material);
        wash.rotation.x = -Math.PI / 2; wash.position.y = 0.0004; wash.renderOrder = 0; wash.raycast = () => {}; wash.userData.noFrame = true; wash.userData.noOutline = true; g.add(wash); g.wash = wash;
      }
      g.heightAt = (x, z) => { const a = Math.atan2(z / rz, x / rx), t = Math.hypot(x / rx, z / rz) / bnd(a); return t >= 1 ? 0 : Math.max(0, hf(x, z)) * (1 - THREE.MathUtils.smoothstep(t, 1 - rise, 1)); };          // 人站在地形上用
      return g;
    };
    const loader = new THREE.TextureLoader();
    const loadTex = (name, rx = 1, ry = 1) => { const t = loader.load(`/english/u7c/stage/${name}.webp`); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.repeat.set(rx, ry); return t; };
    const grassTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#6c8c43'; x.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { const g = 95 + Math.random() * 70; x.fillStyle = `rgba(${45 + Math.random() * 45},${g},${30 + Math.random() * 28},${0.35 + Math.random() * 0.4})`; x.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 1.6, 2 + Math.random() * 4); } for (let i = 0; i < 70; i++) { x.fillStyle = ['#f4ecd0', '#e9c650', '#e08a9a', '#ffffff'][i % 4]; x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 1.3, 0, 7); x.fill(); } }, [1, 1]);
    const GU = { uGrow: { value: 0 }, uFloor: { value: 0 }, uR: { value: R }, tGrass: { value: grassTex }, tCob: { value: loadTex('cobble') }, tPar: { value: loadTex('parquet') } };
    const groundMat = envM(0xffffff, 0.9);
    groundMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, GU);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vGP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGP = position.xy;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vGP;\nuniform float uGrow, uFloor, uR;\nuniform sampler2D tGrass, tCob, tPar;\nfloat lbH(float n) { return fract(sin(n) * 43758.5453); }\nfloat lbN(float x) { float i = floor(x), f = fract(x); return mix(lbH(i), lbH(i + 1.0), f * f * (3.0 - 2.0 * f)); }')
        .replace('#include <map_fragment>', [
          'float gr = length(vGP), ga = atan(vGP.y, vGP.x) + 3.1416;',
          'float edge = uGrow * (0.86 + 0.14 * (lbN(ga * 2.6 + 1.7) * 0.6 + lbN(ga * 8.0) * 0.4));',
          'if (gr > edge) discard;',
          'vec2 guv = vGP * 3.0;',
          'vec3 gcol = mix(texture2D(tGrass, guv * 1.3).rgb, texture2D(tCob, guv).rgb, smoothstep(uR * 0.66, uR * 0.5, gr + 0.035 * lbN(ga * 6.0)));',
          'gcol = mix(gcol, texture2D(tPar, guv * 0.8).rgb, smoothstep(uFloor + 0.015, uFloor - 0.015, gr));',
          'gcol *= mix(0.62, 1.0, smoothstep(edge, edge - min(0.035, edge * 0.25), gr));',
          'diffuseColor.rgb *= gcol;',
        ].join('\n'));
    };
    const blobTex = canvasTex(128, 128, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(48,36,24,0.5)'); g.addColorStop(0.6, 'rgba(48,36,24,0.25)'); g.addColorStop(1, 'rgba(48,36,24,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const G = { grow: 0, growTo: 0, floor: 0, floorTo: 0 };
    // 立起来、沉下去的景（布景片）：从地面里长出来（竖着拉长、稍微过头再回来），沉回去时反过来
    const PIECES = [];
    const piece = (g, x, z, face = true) => { g.position.set(x, 0, z); if (face) g.rotation.y = Math.atan2(-x, -z); g.scale.set(1, 0.001, 1); g.visible = false; TH.add(g); const P = { g, t: 0, to: 0, delay: 0 }; PIECES.push(P); return P; };
    const rise = (P, delay = 0) => { if (P.to < 1) P.lay = 0; P.to = 1; P.delay = delay; P.g.visible = true; };
    const sink = (P, delay = 0) => { if (P.to > 0) { P.hold = !!P.fl && (P.fr || 0) > 0.99; P.holdT = 0; P.lay = -0.0015; } P.to = 0; P.delay = delay; };          // 旧地面先留着（压低一点点，新地面盖在它上面不闪），等新地面铺满再收
    const floorsUp = (P) => (PIECES.some((Q) => Q !== P && Q.fl && Q.to > 0 && Q.fr >= 1 && Q.area >= (P && P.area ? P.area * 0.9 : 0.6)) ? 1 : G.growTo > 0 && G.grow > G.growTo * 0.7 ? 2 : 0);          // 下一段的地面：1 = 同样大的地板铺满了（旧的直接收），2 = 圆草地长起来了（旧的缩回去）
    const splitFlats = (P) => {          // 布景里贴地的大块（地板、地毯、舞台面、广场）单独放一组：它们先从中间铺开，墙和东西再长起来
      P.fl = null; if (P === OBJ.piano || P === OBJ.salon) return;
      const g = P.g, s0 = P.s || 1, sy = g.scale.y; g.scale.set(s0, s0, s0); g.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), M = new THREE.Matrix4(), L = [];
      g.traverse((m) => { if (!m.isMesh || !m.geometry) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox.clone().applyMatrix4(M.multiplyMatrices(inv, m.matrixWorld)), w = (b.max.x - b.min.x) * s0, h = (b.max.y - b.min.y) * s0, d = (b.max.z - b.min.z) * s0; if (b.max.y * s0 < 0.02 && (w * d > 0.04 || Math.max(w, d) > 0.25)) L.push(m); });
      P.area = Math.max(0, ...L.map((m) => { const b = m.geometry.boundingBox.clone().applyMatrix4(M.multiplyMatrices(inv, m.matrixWorld)); return (b.max.x - b.min.x) * (b.max.z - b.min.z) * s0 * s0; })); if (P.area < 0.3) L.length = 0;          // 只有带整块地面的布景（屋子、舞台、广场）才这样铺；小房子、电视照旧长出来
      if (L.length) { const fl = new THREE.Group(); TH.add(fl); fl.position.copy(g.position); fl.quaternion.copy(g.quaternion); fl.scale.set(s0, s0, s0); fl.updateMatrixWorld(true); for (const m of L) fl.attach(m); fl.visible = false; P.fl = fl; }
      g.scale.y = sy; P.fr = P.fr || 0;
    };
    const OBJ = { fiddle: 0, fiddleTo: 0, spin: 0, spinTo: 0, lean: 0, leanTo: 0, clap: 0, clapTo: 0, pl: 0, plTo: 0, glow: 0, glowTo: 0, ang: 0, dais: 0, daisTo: 0, chand: 0, chandTo: 0, wins: [], flames: [] };
    const cottage = () => {          // 村舍的门面：白灰墙、黑木梁、绿百叶窗、茅草屋顶
      const g = new THREE.Group(), W = 0.34, H = 0.25, D = 0.1;
      const wall = envM(0xffffff, 0.92, { map: loadTex('wall', 1.2, 1) }), timber = envM(0x4a3526, 0.8), thatch = envM(0xffffff, 0.95, { map: loadTex('thatch', 2.4, 1.2) });
      const winM = envM(0x2b3140, 0.35, { emissive: 0xffb860, emissiveIntensity: 0 }); OBJ.wins.push(winM);
      mesh(new THREE.BoxGeometry(W, H, D), wall, g, 0, H / 2, 0);
      for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.016, H, 0.016), timber, g, sx * (W / 2 - 0.006), H / 2, D / 2 + 0.002);
      mesh(new THREE.BoxGeometry(W + 0.01, 0.016, 0.018), timber, g, 0, H - 0.008, D / 2 + 0.003);
      mesh(new THREE.BoxGeometry(0.09, 0.19, 0.012), envM(0x6b4a2e, 0.7), g, -0.075, 0.095, D / 2 + 0.004);
      mesh(new THREE.BoxGeometry(0.075, 0.07, 0.008), winM, g, 0.085, 0.15, D / 2 + 0.004);
      const shut = envM(0x5f7f5a, 0.7); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.03, 0.078, 0.006), shut, g, 0.085 + sx * 0.056, 0.15, D / 2 + 0.007);
      const rs = new THREE.Shape(); rs.moveTo(-(D + 0.1) / 2, 0); rs.lineTo((D + 0.1) / 2, 0); rs.lineTo(0, 0.16); rs.closePath();
      const rg = new THREE.ExtrudeGeometry(rs, { depth: W + 0.07, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2 }); rg.rotateY(Math.PI / 2); rg.translate(-(W + 0.07) / 2, 0, 0);
      mesh(rg, thatch, g, 0, H - 0.004, 0);
      mesh(new THREE.BoxGeometry(0.04, 0.09, 0.04), envM(0x9a6b4a, 0.85), g, 0.09, H + 0.11, -0.01);          // 烟囱
      return g;
    };
    const tree = () => {          // 一棵椴树
      const g = new THREE.Group(), bark = envM(0x5b4330, 0.9), lf = [envM(0x5c8a3c, 0.85), envM(0x77a04a, 0.85), envM(0x4f7a35, 0.85)];
      mesh(lathe([[0.032, 0], [0.026, 0.08], [0.02, 0.2], [0.013, 0.3], [0, 0.31]], 10), bark, g);
      [[0, 0.34, 0, 0.13], [-0.085, 0.29, 0.03, 0.09], [0.085, 0.3, -0.02, 0.1], [0.02, 0.43, 0.02, 0.1], [-0.04, 0.37, -0.075, 0.09], [0.06, 0.38, 0.065, 0.085]].forEach(([x, y, z, r], i) => {
        const geo = new THREE.SphereGeometry(r, 16, 12), p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const f = 1 + 0.12 * Math.sin(p.getX(k) * 61 + i) * Math.sin(p.getY(k) * 53) * Math.sin(p.getZ(k) * 47 + i); p.setXYZ(k, p.getX(k) * f, p.getY(k) * f * 0.88, p.getZ(k) * f); } geo.computeVertexNormals();
        mesh(geo, lf[i % 3], g, x, y, z);
      });
      return g;
    };
    const manor = () => {          // 庄园的门面：两层石墙，二楼一座阳台
      const g = new THREE.Group(), W = 0.42, H = 0.5, D = 0.1;
      const stone = envM(0xefe5d2, 0.85, { map: loadTex('wall', 1.4, 1.6) }), trim = envM(0xdcd0b8, 0.8), slate = envM(0x5d6670, 0.7);
      const winM = envM(0x2b3140, 0.3, { emissive: 0xffc070, emissiveIntensity: 0 }); OBJ.wins.push(winM);
      mesh(new THREE.BoxGeometry(W, H, D), stone, g, 0, H / 2, 0);
      mesh(new THREE.BoxGeometry(W + 0.024, 0.018, D + 0.024), trim, g, 0, H, 0);
      const rs = new THREE.Shape(); rs.moveTo(-(D + 0.04) / 2, 0); rs.lineTo((D + 0.04) / 2, 0); rs.lineTo(0, 0.09); rs.closePath();
      const rg = new THREE.ExtrudeGeometry(rs, { depth: W + 0.02, bevelEnabled: false }); rg.rotateY(Math.PI / 2); rg.translate(-(W + 0.02) / 2, 0, 0); const roof = mesh(rg, slate, g, 0, H + 0.009, 0);          // 屋顶（变成沙龙时收掉：阳台成了沙龙里的楼座）
      mesh(new THREE.BoxGeometry(0.085, 0.18, 0.01), envM(0x5a4030, 0.6), g, 0, 0.09, D / 2 + 0.004);
      for (const x of [-0.14, 0.14]) { mesh(new THREE.BoxGeometry(0.06, 0.1, 0.008), winM, g, x, 0.12, D / 2 + 0.004); mesh(new THREE.BoxGeometry(0.06, 0.12, 0.008), winM, g, x, 0.37, D / 2 + 0.004); }
      mesh(new THREE.BoxGeometry(0.1, 0.16, 0.008), winM, g, 0, 0.35, D / 2 + 0.004);
      const BY = 0.26, BD = 0.15, BW = 0.38, front = D / 2 + BD;
      mesh(new THREE.BoxGeometry(BW, 0.018, BD), trim, g, 0, BY, D / 2 + BD / 2);
      const belly = mesh(new THREE.SphereGeometry(1, 24, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), trim, g, 0, BY - 0.009, D / 2 + BD / 2); belly.scale.set(BW * 0.48, 0.045, BD * 0.46);
      const balG = lathe([[0, 0], [0.34, 0], [0.34, 0.07], [0.22, 0.11], [0.2, 0.2], [0.38, 0.44], [0.2, 0.7], [0.16, 0.78], [0.27, 0.84], [0.27, 0.92], [0.32, 0.94], [0.32, 1], [0, 1]].map(([r, y]) => [r * 0.02, y * 0.13]), 10);
      for (let i = 0; i < 11; i++) mesh(balG, trim, g, -BW / 2 + 0.012 + (i * (BW - 0.024)) / 10, BY + 0.009, front - 0.01);
      for (const s of [-1, 1]) for (let i = 1; i < 4; i++) mesh(balG, trim, g, s * (BW / 2 - 0.012), BY + 0.009, front - 0.01 - (i * (BD - 0.02)) / 3);
      mesh(new THREE.BoxGeometry(BW, 0.012, 0.02), trim, g, 0, BY + 0.145, front - 0.01);
      for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.02, 0.012, BD), trim, g, s * (BW / 2 - 0.012), BY + 0.145, D / 2 + BD / 2);
      return { g, BY, front, rail: BY + 0.151, roof };
    };
    const salon = () => {          // 沙龙的后墙：一段弧墙，奶油色墙板、金色线脚、两扇高窗
      const g = new THREE.Group(), panel = envM(0xf3e8d6, 0.7), gold = envM(0xc9a24a, 0.32, { metalness: 0.6 }), glass = envM(0xa8bccc, 0.15, { emissive: 0xffe6b8, emissiveIntensity: 0.25 });
      const RW = 0.43, a0 = Math.PI * 0.92, a1 = Math.PI * 1.58, H = 0.46, n = 5;
      for (let i = 0; i < n; i++) {
        const a = a0 + ((a1 - a0) * (i + 0.5)) / n, segW = ((a1 - a0) / n) * RW * 1.04, seg = new THREE.Group();
        seg.position.set(Math.cos(a) * RW, 0, Math.sin(a) * RW); seg.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); g.add(seg);
        mesh(new THREE.BoxGeometry(segW, H, 0.022), panel, seg, 0, H / 2, 0);
        mesh(new THREE.BoxGeometry(segW, 0.02, 0.03), gold, seg, 0, H, 0.004); mesh(new THREE.BoxGeometry(segW, 0.04, 0.026), panel, seg, 0, 0.02, 0.004);
        if (i % 2) { const ws = new THREE.Shape(), ww = segW * 0.32; ws.moveTo(-ww, 0); ws.lineTo(ww, 0); ws.lineTo(ww, 0.24); ws.absarc(0, 0.24, ww, 0, Math.PI, false); ws.closePath(); const wg = new THREE.ExtrudeGeometry(ws, { depth: 0.004, bevelEnabled: false, curveSegments: 16 }); mesh(wg, glass, seg, 0, 0.08, 0.012); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.008, 0.26, 0.012), gold, seg, sx * ww, 0.2, 0.014); }
        else for (const [w2, h2, y2] of [[segW * 0.62, 0.2, 0.26], [segW * 0.62, 0.1, 0.1]]) { for (const sy of [-1, 1]) mesh(new THREE.BoxGeometry(w2, 0.006, 0.006), gold, seg, 0, y2 + (sy * h2) / 2, 0.013); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.006, h2, 0.006), gold, seg, (sx * w2) / 2, y2, 0.013); }
      }
      return g;
    };
    const chandelier = () => {          // 吊灯：一圈金环、八支蜡烛，烛光是真的光
      const g = new THREE.Group(), gold = envM(0xd4af55, 0.3, { metalness: 0.7 }), wax = envM(0xfff6e0, 0.5);
      const ring = mesh(new THREE.TorusGeometry(0.075, 0.005, 8, 48), gold, g); ring.rotation.x = Math.PI / 2;
      mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.3, 6), gold, g, 0, 0.15, 0); mesh(new THREE.SphereGeometry(0.014, 12, 10), gold, g, 0, -0.01, 0);
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.022, 6), wax, g, Math.cos(a) * 0.075, 0.013, Math.sin(a) * 0.075); const f = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffcf80, transparent: true, opacity: 0, toneMapped: false })); f.position.set(Math.cos(a) * 0.075, 0.03, Math.sin(a) * 0.075); f.raycast = () => {}; f.userData.noFrame = true; g.add(f); OBJ.flames.push(f); }
      return g;
    };

    // ── 光圈：戏里和书上那几个字同一种颜色的光——字和东西靠颜色对上，不拉线
    const ringTex = canvasTex(256, 256, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,0.08)'); g.addColorStop(0.62, 'rgba(255,255,255,0.14)'); g.addColorStop(0.82, 'rgba(255,255,255,0.95)'); g.addColorStop(0.9, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const RINGS = {};
    const ringOn = (key, parent, x, y, z, r) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ringTex, color: REFS[key].hex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.scale.setScalar(r * 2); m.raycast = () => {}; m.userData.noFrame = true; parent.add(m); RINGS[key] = { m, r, hold: 0, holdTo: 0, pulse: -1 }; };
    const pulseRing = (key) => { if (RINGS[key]) RINGS[key].pulse = 0; };
    const WAVE = { m: null, t: -1, hit: false };          // caused：从钢琴推出去的一圈暖光的波

    // ── 书上：一张贴在第 5 段上的透明纸（荧光笔、各人的颜色、停下来时的铅笔记号、点到的词）
    const boxOf = (p) => (PIECE[p] ? PIECE[p].b : WORDS.words[p]?.b ?? [0, 0, 0, 0]);
    const startOf = (p) => (PIECE[p] ? PIECE[p].s : WORDS.words[p]?.s ?? 1e9);
    const endOf = (p) => (PIECE[p] ? PIECE[p].e : WORDS.words[p]?.e ?? 1e9);
    const sentOf = (p) => { const i = typeof p === 'string' ? 16 : p, k = SENT.findIndex(([a, b]) => i >= a && i <= b); return k < 0 ? 0 : k; };
    let ORDER = CHUNKS.flat();          // 朗读的先后
    const refOf = (p) => { for (const k in REFS) for (const sp of REFS[k].spans) if (sp.includes(p)) return k; return null; };
    let X0 = 150, Y0 = 1384, X1 = 1300, Y1 = 1604, OVPAGE = LEFT; const CS = 2;          // 透明纸盖住第 5 段（页图像素），画布 2 倍
    const ov = document.createElement('canvas'); ov.width = (X1 - X0) * CS; ov.height = (Y1 - Y0) * CS; const og = ov.getContext('2d');
    let ovTex = new THREE.CanvasTexture(ov); ovTex.colorSpace = THREE.SRGBColorSpace; ovTex.anisotropy = 8;
    let overlay = null;
    const OV = { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null, sig: '' };
    const lines = (pieces) => { const out = []; for (const p of pieces) { const b = boxOf(p), L = out.find((l) => Math.abs(l.y0 - b[1]) < 10); if (L) { L.x0 = Math.min(L.x0, b[0]); L.x1 = Math.max(L.x1, b[2]); } else out.push({ x0: b[0], x1: b[2], y0: b[1], y1: b[3] }); } return out; };
    const P2 = (x, y) => [(x - X0) * CS, (y - Y0) * CS];
    const rrect = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); };
    const mark = (pieces, color, alpha) => { og.globalAlpha = alpha; og.fillStyle = color; for (const l of lines(pieces)) { const [x, y] = P2(l.x0 - 4, l.y0 + 5), [x2, y2] = P2(l.x1 + 4, l.y1 - 3); rrect(og, x, y, x2 - x, y2 - y, 7 * CS); og.fill(); } og.globalAlpha = 1; };
    const pencil = (pts, { dash = null, w = 2.2 } = {}) => { og.save(); og.strokeStyle = '#46567a'; og.globalAlpha = 0.85; og.lineWidth = w * CS; og.lineCap = 'round'; og.lineJoin = 'round'; if (dash) og.setLineDash(dash.map((d) => d * CS)); og.beginPath(); pts.forEach(([x, y], i) => { const [px, py] = P2(x, y); if (i) og.lineTo(px, py); else og.moveTo(px, py); }); og.stroke(); og.restore(); };
    const under = (pieces, dy = 0, opt) => { for (const l of lines(pieces)) { const y = l.y1 - 6 + dy, pts = []; for (let x = l.x0; x < l.x1; x += 12) pts.push([x, y + Math.sin(x * 0.07) * 0.8]); pts.push([l.x1, y]); pencil(pts, opt); } };
    const boxAround = (pieces, opt) => { for (const l of lines(pieces)) pencil([[l.x0 - 5, l.y0 + 6], [l.x1 + 5, l.y0 + 6], [l.x1 + 5, l.y1 - 4], [l.x0 - 5, l.y1 - 4], [l.x0 - 5, l.y0 + 6]], opt); };
    const hook = (fromP, toP) => { const a = boxOf(fromP), b = boxOf(toP), x0 = a[0] + 6, x1 = (b[0] + b[2]) / 2, y = Math.min(a[1], b[1]) + 5, pts = []; for (let k = 0; k <= 16; k++) { const u = k / 16; pts.push([x0 + (x1 - x0) * u, y - Math.sin(u * Math.PI) * 21]); } pencil(pts); pencil([[x1 - 6, y - 6], [x1, y + 1], [x1 + 6, y - 6]]); };          // 从 that 勾回它说明的那个词
    const nReadRefs = () => { let n = 0; for (const k in REFS) for (const sp of REFS[k].spans) if (startOf(sp[0]) <= OV.readT + 0.01) n++; return n; };
    const drawOverlay = () => {
      og.clearRect(0, 0, ov.width, ov.height);
      for (const k in REFS) for (const sp of REFS[k].spans) if (startOf(sp[0]) <= OV.readT + 0.01) mark(sp, REFS[k].color, OV.sel === k ? 0.55 : OV.sel ? 0.14 : 0.3);          // 说到谁，谁的颜色（读到了才有）
      if (OV.chunk >= 0 && OV.upto != null) { const C = CHUNKS[OV.chunk]; mark(C.slice(0, C.indexOf(OV.upto) + 1), '#ffc93a', 0.42); }          // 荧光笔：正在读的这一组
      if (OV.marks >= 0 && !IS5(CUR)) for (const m of (PARA_DATA[CUR].marks[OV.marks] || [])) { if (m[0] === 'under') under(m[1]); else if (m[0] === 'hook') hook(m[1], m[2]); else if (m[0] === 'box') boxAround(m[1], m[2] ? { dash: [5, 4] } : undefined); }          // 别的段：每句读完的铅笔记号
      if (IS5(CUR) && OV.marks === 0) { under([8, 9, 10, 11, 12, 13]); hook(8, 5); boxAround([17, 18, 19], { dash: [5, 4] }); }          // 第一句：定语从句勾回 a kind of music；被动 was seen as
      if (IS5(CUR) && OV.marks === 1) { boxAround([24]); boxAround([26]); }          // 第二句：But 转过来；became
      if (IS5(CUR) && OV.marks === 2) { under([33, 34, 35, 36, 37, 38]); boxAround([39]); under([40, 41, 42, 43, 44, 45, 46, 47, 48]); under([19, 20, 21, 22, 23]); under([19, 20, 21, 22, 23], 4, { w: 1.6 }); under([44, 45, 46, 47, 48], 4, { w: 1.6 }); }          // 第三句：原因 caused 结果；两处 as 对上
      for (const [si, last] of SENT.map((x, i) => [i, x[1]])) if (ANAT5[si] && endOf(last) <= OV.readT + 0.05) { const b = boxOf(last), [x, y] = P2(b[2] + 2, b[1] + 4); og.save(); og.font = `${24 * CS}px serif`; og.textBaseline = 'top'; og.shadowColor = 'rgba(255,196,80,0.95)'; og.shadowBlur = 9 * CS; og.fillStyle = '#d18f12'; og.fillText('✦', x, y); og.restore(); }          // 句末的 ✦：点它把这一句拆开
      if (OV.tap) for (const l of lines(OV.tap)) { const [x, y] = P2(l.x0 - 6, l.y0 + 3), [x2, y2] = P2(l.x1 + 6, l.y1 - 1); og.save(); og.strokeStyle = '#b23a2e'; og.globalAlpha = 0.9; og.lineWidth = 2.4 * CS; rrect(og, x, y, x2 - x, y2 - y, 8 * CS); og.stroke(); og.restore(); }
      ovTex.needsUpdate = true;
    };
    const syncOverlay = () => { const sig = [CUR, nReadRefs(), SENT.map((x) => x[1]).filter((l) => endOf(l) <= OV.readT + 0.05).length, OV.chunk, OV.upto, OV.marks, OV.tap ? OV.tap.join(',') : '', OV.sel].join('|'); if (sig !== OV.sig) { OV.sig = sig; drawOverlay(); panelSync(); } };
    const gridGeo = (x0, y0, x1, y1, nx, ny, lift) => { const pos = [], uv = [], idx = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny; pos.push(...pageAt(OVPAGE, x0 + (x1 - x0) * u, y0 + (y1 - y0) * v, lift).toArray()); uv.push(u, 1 - v); } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeBoundingBox(); g.computeBoundingSphere(); return g; };
    const pieceAt = (px, py) => { for (const p of ORDER) { const b = boxOf(p); if (px >= b[0] - 3 && px <= b[2] + 3 && py >= b[1] && py <= b[3]) return p; } return null; };

    // ── 光：一束暖光跟着这一刻的主角走；天色（下午、黄昏、烛光）把整座小剧场的颜色一起带过去
    const spot = new THREE.SpotLight(0xffc27a, 0, 0, 0.3, 0.85, 0);
    spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0006; spot.shadow.normalBias = 0.006; spot.shadow.camera.near = 0.5; spot.shadow.camera.far = 4.5;
    Wd.add(spot, spot.target);
    const candle = new THREE.PointLight(0xffc27a, 0, 1.3, 2); Wd.add(candle);          // 吊灯的烛光（先放好、不亮，免得中途加灯卡一下）
    const SP = { at: new V3(), follow: null, I: 0, Ito: 0, ang: 0.3, angTo: 0.3, off: new V3(0.35, 1.75, 0.8) };
    const MOODS = { day: [1, 1, 1], dusk: [0.6, 0.64, 0.82], candle: [1.0, 0.86, 0.72], gold: [1.0, 0.9, 0.78], dim: [0.52, 0.46, 0.42], night: [0.34, 0.4, 0.62], dawn: [0.86, 0.8, 0.9] };
    const SKYS = { day: [[1, 1, 1], [1, 1, 1], 0], dusk: [[1.0, 0.88, 0.8], [0.8, 0.68, 0.66], 0.35], dawn: [[0.97, 0.94, 1.0], [0.84, 0.84, 0.97], 0.15], night: [[0.6, 0.65, 0.8], [0.29, 0.33, 0.45], 1], candle: [[1, 0.92, 0.82], [0.8, 0.72, 0.64], 0.3], gold: [[1, 0.95, 0.85], [0.95, 0.88, 0.76], 0], dim: [[0.78, 0.74, 0.72], [0.56, 0.52, 0.5], 0.3] };          // 雾灰里的天色：[前景, 背景, 远处沉进夜色的程度]。夜里前景暗得少、背景暗得多，发光的不变
    const SKY = { on: false, f: new THREE.Color(1, 1, 1), b: new THREE.Color(1, 1, 1), far: 0, fT: new THREE.Color(1, 1, 1), bT: new THREE.Color(1, 1, 1) }, ONE3 = new THREE.Color(1, 1, 1), FARN = new THREE.Color(0x232c40), FARX = new THREE.Color();
    const MOOD = new THREE.Color(1, 1, 1), MOOD_TO = new THREE.Color(1, 1, 1);
    let moodKey = 'day';
    const mood = (k, rate) => { if (!MOODS[k]) { console.warn('[u7stage] mood?', k); k = 'day'; } moodKey = k; MOOD_TO.setRGB(...MOODS[k]); SKY.rate = rate ?? 0.45; };          // rate：天色过渡快慢（默认 0.45，几秒里慢慢变；越大越快）
    const GREY = new THREE.Color(0x6e6a66), TMP = new THREE.Color();
    const ACT = {};
    const MAIN = ['folk', 'bal', 'chopin'];
    const focus = (name, { ang = 0.3, I = 1 } = {}) => { SP.follow = name; SP.angTo = ang; SP.Ito = 1.1 * I; for (const k of MAIN) if (ACT[k]) ACT[k].dimTo = k === name ? 0 : 0.7; };

    // ── 搭景
    const frames = {};
    const frameBox = (key, cx, cy, cz, sx, sy, sz, parent = Wd) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, colorWrite: false, depthWrite: false })); m.position.set(cx, cy, cz); m.raycast = () => {}; m.userData.noFrame = true; parent.add(m); frames[key] = m; };
    const setFrame = (key, dir) => { for (const k in frames) frames[k].userData.noFrame = k !== key; aim?.(dir); };
    const PICK = [];          // 戏里能点的三组人（看不见的范围盒）
    const pickBox = (key, parent, w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ visible: false })); m.position.set(x, y, z); m.userData = { pick: true, noFrame: true, key }; parent.add(m); PICK.push(m); };
    let blob = null;
    const toTH = (obj, x, y, z) => TH.worldToLocal(obj.localToWorld(new V3(x, y, z)));
    // 结构光（一）：说到的那样东西自己亮——同色的轮廓光，轻轻浮起一点再落下
    const RIM = {}, BUMP = { folk: -1, bal: -1, chopin: -1 }, BY = { folk: 0, bal: 0, chopin: 0 };
    const addRim = (key, hex) => {
      const U = { uRimC: { value: new THREE.Color(hex) }, uRimK: { value: 0 } }; RIM[key] = { U, k: 0, to: 0, pulse: -1, peak: 1 };
      for (const m of ACT[key].mats) {
        m.onBeforeCompile = (sh) => { sh.uniforms.uRimC = U.uRimC; sh.uniforms.uRimK = U.uRimK; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uRimC;\nuniform float uRimK;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float lbRim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.2); totalEmissiveRadiance += uRimC * (uRimK * lbRim); }'); };
        m.customProgramCacheKey = () => 'lbRim';
      }
    };
    const rimOn = (k, v = 1, pulse = false) => { const r = RIM[k]; if (!r) return; if (pulse) { r.pulse = 0; r.peak = v; } else r.to = v; };
    const bump = (k) => {};          // 说到谁不再跳一下（作者：钢琴和人一直跳，很奇怪），只亮
    // 结构光（二）：两样东西之间的关系——目光是一束淡淡的光，从看的人落到被看的人（光带顺着看的方向流）
    const gazeMat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uA: { value: 0 }, uC: { value: new THREE.Color(0x8fb2ff) } },
      vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform float uT; uniform float uA; uniform vec3 uC; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main() { float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.4); float ends = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y); float flow = 0.7 + 0.3 * sin(vUv.y * 22.0 + uT * 5.0); gl_FragColor = vec4(uC, uA * f * ends * flow * 0.5); }',
      transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    });
    let gaze = null; const GZ = { a: 0, to: 0, mode: 'down', until: 0 };
    const gazeOn = (mode = 'down', v = 1) => { GZ.mode = mode; GZ.to = v * 0.8; GZ.until = v ? now() + 1.8 : 0; };          // 目光只闪一下（一束光落下去再淡掉），不一直挂在画面上
    // 动作：慢放一遍，身上留下淡淡的残影（像长曝光）
    const GHOSTS = [];
    const snapGhost = (P, a) => { const g = P.root.clone(true), mat = new THREE.MeshBasicMaterial({ color: 0xa9c4ff, transparent: true, opacity: a, depthWrite: false }); g.traverse((o) => { if (o.isMesh) { o.material = mat; o.castShadow = o.receiveShadow = false; o.raycast = () => {}; o.userData.noFrame = true; } }); P.root.parent.add(g); GHOSTS.push({ g, mat, a, age: 0, out: false }); };
    const ghostsOut = () => { for (const g of GHOSTS) g.out = true; };
    const build = () => {
      const C = pageAt(LEFT, 1450, 1024, 0); C.x += 0.04; C.z -= 0.2;          // 书脊正中（稍靠右、往后一点，不压第 5 段）
      TH.position.set(C.x, FLOAT, C.z); TH.scale.setScalar(1.2);          // 比上一版整体大一点（照作者给的参考图的比例）
      frameBox('all', 0, 0.29, -0.02, 2.86, 0.55, 2.02);          // 取景用（看不见）：整个对开页
      frameBox('play', -0.25, 0.6, -0.1, 2.05, 1.16, 1.36);          // 读的时候：第 5 段和书中间的小剧场
      frameBox('folkCam', 0, 0.36, 0.07, 0.82, 0.72, 0.7, TH);          // 被动：镜头对着被看的一方
      frameBox('exp', 0, 0.6, 0, 1, 1, 1); frames.exp.scale.setScalar(0.01);          // 句子拆开时：拆开的句子和小剧场一起进画面（打开时按位置摆）
      blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: 0, depthWrite: false })); blob.rotation.x = -Math.PI / 2; blob.position.set(C.x + 0.03, 0.004, C.z + 0.03); blob.scale.setScalar(R * 2.3 * 1.2); blob.raycast = () => {}; blob.userData.noFrame = true; Wd.add(blob);
      const ground = new THREE.Mesh(new THREE.CircleGeometry(R, 120), groundMat); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.raycast = () => {}; ground.userData.noFrame = true; TH.add(ground); OBJ.ground = ground;
      OBJ.cot = piece(cottage(), -0.29, -0.27); OBJ.tree = piece(tree(), -0.03, -0.39, false); OBJ.tree2 = piece(tree(), 0.42, 0.02, false); OBJ.tree2.g.scale.set(0.8, 0.001, 0.8); OBJ.tree2.s = 0.8;
      const mn = manor(); OBJ.man0 = mn; OBJ.manor = piece(mn.g, 0.27, -0.31);
      OBJ.salon = piece(salon(), -0.08, -0.05, false);
      const ch = chandelier(); ch.position.set(-0.04, 0.95, -0.06); ch.visible = false; TH.add(ch); OBJ.chand0 = ch;
      // 民间乐手：一整组（最后站在升起来的圆台上）
      const FG = (OBJ.FG = joint(TH, 0, 0, 0.07));
      const daisM = envM(0x6e2330, 0.4), daisGold = envM(0xc9a24a, 0.3, { metalness: 0.6 });
      const dcol = (OBJ.dcol = mesh(lathe([[0, 0], [0.215, 0], [0.215, 0.05], [0.198, 0.09], [0.185, 0.12], [0.185, 0.86], [0.198, 0.9], [0.21, 0.95], [0.21, 1], [0, 1]], 64), daisM, TH, 0, 0, 0.07)); dcol.scale.y = 0.001; dcol.visible = false;          // 托起乐手的圆台：上下有线脚，中间收一点
      const drim = (OBJ.drim = mesh(new THREE.TorusGeometry(0.21, 0.006, 8, 72), daisGold, TH, 0, 0, 0.07)); drim.rotation.x = Math.PI / 2; drim.visible = false;
      OBJ.dband = mesh(new THREE.TorusGeometry(0.216, 0.005, 8, 72), daisGold, dcol, 0, 0.05, 0); OBJ.dband.rotation.x = Math.PI / 2;
      const fid = (OBJ.fiddler = figure('folkMan', 0.37, { feather: true, hair: 0x2e2016 }));
      fid.home = new V3(-0.13, 0, -0.07); fid.root.position.set(-0.5, 0, 0.05); fid.root.rotation.y = 0.6; FG.add(fid.root);
      fid.violin = violin(0.37, fid.mats); fid.spine.add(fid.violin); fid.bow = bowStick(0.37, fid.mats); fid.spine.add(fid.bow);
      const cp = (OBJ.couple = joint(FG, 0.46, 0, 0.1)); OBJ.cpHome = new V3(0.08, 0, 0.08);
      const man = (OBJ.man = figure('folkMan', 0.38, { hair: 0x241912 })); man.root.position.set(-0.08, 0, 0); man.root.rotation.y = Math.PI / 2; cp.add(man.root);
      const wom = (OBJ.woman = figure('folkWoman', 0.355, { hair: 0x4a2c18 })); wom.root.position.set(0.08, 0, 0); wom.root.rotation.y = -Math.PI / 2; cp.add(wom.root);
      ACT.folk = { mats: [...fid.mats, ...man.mats, ...wom.mats], dim: 0, dimTo: 0, grey: 0, greyTo: 0 };
      ringOn('folk', FG, 0, 0.004, 0, 0.27); pickBox('folk', FG, 0.5, 0.46, 0.4, -0.05, 0.23, 0);
      // 别的两种音乐（a kind of music：这只是其中一种）：宫廷提琴手、沙龙歌手，一直是淡的
      const gA = new THREE.Group(), altA = (OBJ.altA = figure('nobleMan', 0.34, { coat: 0x2a2f45, hair: 0x6b5a48 })); altA.violin = violin(0.34, altA.mats); altA.spine.add(altA.violin); altA.bow = bowStick(0.34, altA.mats); altA.spine.add(altA.bow); gA.add(altA.root);
      OBJ.altPA = piece(gA, 0.34, 0.34, false); gA.rotation.y = -0.55;
      const gB = new THREE.Group(), altB = (OBJ.altB = figure('nobleWoman', 0.32, { gown: 0x6a4a6a, hair: 0x4a3020 })); const sheetM = M(0xf6f2e8, 0.9); altB.mats.push(sheetM); const sheet = mesh(new THREE.BoxGeometry(0.05, 0.002, 0.062), sheetM, altB.spine, 0, 0.2 * 0.32, 0.15 * 0.32); sheet.rotation.x = -1.1; gB.add(altB.root);
      OBJ.altPB = piece(gB, -0.4, 0.14, false); gB.rotation.y = 0.55;
      ACT.alt = { mats: [...altA.mats, ...altB.mats], dim: 0.55, dimTo: 0.55, grey: 0, greyTo: 0 };
      // 阳台上的三个人：从落地窗里走出来，扶着栏杆
      const nb = (OBJ.nobles = [figure('nobleWoman', 0.32, { gown: 0x2c4170, hair: 0x5a3b22 }), figure('nobleMan', 0.34, { coat: 0x1b2238, hair: 0x9a948c }), figure('nobleWoman', 0.32, { gown: 0x3a2f55, hair: 0x7a5a32 })]);
      nb.forEach((P, i) => { P.baseY = mn.BY + 0.009; P.root.position.set(-0.1 + i * 0.1, P.baseY, 0.06); mn.g.add(P.root); P.rail = new V3(P.root.position.x, mn.rail, mn.front - 0.01); P.stepT = -1; });
      ACT.bal = { mats: nb.flatMap((P) => P.mats), dim: 0, dimTo: 0, grey: 0, greyTo: 0 };
      ringOn('bal', mn.g, 0, mn.BY + 0.011, 0.11, 0.17); pickBox('bal', mn.g, 0.34, 0.36, 0.16, 0, mn.BY + 0.17, 0.1);
      // 钢琴和肖邦（第二句从地板里升起来）
      const pg0 = new THREE.Group(), pg = joint(pg0, 0, 0, 0); pg.rotation.y = -1.77;
      const blk = M(0x121215, 0.28), keys = M(0xffffff, 0.5, { map: keysTex }), brass = M(0xc9a24a, 0.35, { metalness: 0.7 });
      const CH = 0.36, Wp = 0.6 * CH, Lp = 0.8 * CH, LEG = 0.32 * CH, CASE = 0.13 * CH;
      const cg = new THREE.ExtrudeGeometry(pianoShape(Wp, Lp), { depth: CASE, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2, curveSegments: 20 }); cg.rotateX(-Math.PI / 2); cg.translate(-Wp / 2, LEG, 0); mesh(cg, blk, pg);
      const lid = joint(pg, -Wp / 2, LEG + CASE + 0.004, 0); lid.rotation.z = 0.62; OBJ.pLid = lid;
      const lg = new THREE.ExtrudeGeometry(pianoShape(Wp, Lp), { depth: 0.004, bevelEnabled: false, curveSegments: 20 }); lg.rotateX(-Math.PI / 2); mesh(lg, blk, lid);
      const prop = mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.13, 5), brass, pg, Wp * 0.3, LEG + CASE + 0.05, -Lp * 0.45); prop.rotation.z = 0.2; OBJ.pProp = prop;
      for (const [x, z] of [[-Wp * 0.4, -0.04], [Wp * 0.4, -0.04], [-Wp * 0.18, -Lp * 0.86]]) { mesh(new THREE.CylinderGeometry(0.009, 0.007, LEG, 10), blk, pg, x, LEG / 2 + 0.006, z); mesh(new THREE.SphereGeometry(0.007, 8, 6), brass, pg, x, 0.006, z); }
      mesh(new THREE.BoxGeometry(Wp * 0.92, 0.012, 0.05), keys, pg, 0, LEG + 0.022, 0.027);
      mesh(new THREE.BoxGeometry(Wp + 0.006, 0.03, 0.012), blk, pg, 0, LEG + 0.012, 0.055);
      const stand = mesh(new THREE.BoxGeometry(Wp * 0.5, 0.06, 0.004), blk, pg, 0, LEG + CASE + 0.03, -0.035); stand.rotation.x = -0.3;
      const SEAT = 0.25 * CH, BZ = 0.36 * CH;
      const bench = joint(pg, 0, 0, BZ); mesh(new THREE.BoxGeometry(0.12, 0.016, 0.06), blk, bench, 0, SEAT - 0.008, 0); for (const [x, z] of [[-0.05, -0.022], [0.05, -0.022], [-0.05, 0.022], [0.05, 0.022]]) mesh(new THREE.CylinderGeometry(0.005, 0.004, SEAT - 0.016, 6), blk, bench, x, (SEAT - 0.016) / 2, z);
      const chp = (OBJ.chopin = figure('chopin', CH, { hair: 0x6a4428 }));
      chp.root.position.set(0, SEAT + 0.012 - 0.5 * CH, BZ); chp.root.rotation.y = Math.PI; pg.add(chp.root);
      chp.thigh.forEach((t) => { t.rotation.x = -1.5; }); chp.shin.forEach((s) => { s.rotation.x = 1.45; });
      OBJ.keyLocal = [new V3(-0.05, LEG + 0.03, 0.03), new V3(0.05, LEG + 0.03, 0.03)]; OBJ.pg = pg;
      OBJ.piano = piece(pg0, -0.27, -0.16, false);
      ACT.chopin = { mats: [blk, keys, brass, ...chp.mats], dim: 0, dimTo: 0, grey: 0, greyTo: 0 };
      ringOn('chopin', pg0, 0, 0.005, 0, 0.22); pickBox('chopin', pg0, 0.36, 0.34, 0.36, 0, 0.17, 0);
      WAVE.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ringTex, color: 0xffc46a, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); WAVE.m.rotation.x = -Math.PI / 2; WAVE.m.position.set(-0.27, 0.006, -0.16); WAVE.m.raycast = () => {}; WAVE.m.userData.noFrame = true; TH.add(WAVE.m);
      buildMore(); SX.play0 = { p: frames.play.position.clone(), s: frames.play.scale.clone() };
      addRim('folk', 0xff6a55); addRim('bal', 0x7aa8ff); addRim('chopin', 0xffc040);
      gaze = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 48, 1, true), gazeMat); gaze.raycast = () => {}; gaze.userData.noFrame = true; gaze.visible = false; gaze.renderOrder = 5; TH.add(gaze);
      TH.add(parts); melBuild();
      // 书页上那张透明纸
      overlay = new THREE.Mesh(gridGeo(X0, Y0, X1, Y1, 16, 3, 0.0026), new THREE.MeshBasicMaterial({ map: ovTex, transparent: true, depthWrite: false, side: THREE.DoubleSide })); overlay.userData.noFrame = true; Wd.add(overlay);
      drawOverlay();
      OBJ.all = [fid, man, wom, ...nb, chp];
    };
    const placeGaze = () => { const a = toTH(OBJ.man0.g, 0, OBJ.man0.BY + 0.27, OBJ.man0.front - 0.02), b = GZ.mode === 'up' ? toTH(OBJ.FG, 0, 0.32, 0) : toTH(OBJ.FG, 0, 0.1, 0), d = a.clone().sub(b), L = d.length(); gaze.position.copy(b).addScaledVector(d, 0.5); gaze.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); gaze.scale.set(0.2, L, 0.2); };

    // ── 英文：发光的字，顺着意思动；下面一行音标和中文（同样的光）
    const GTEX = new Map(), GW = [];
    const glowTex = (text, size = 110) => {
      if (GTEX.has(text)) return GTEX.get(text);
      const font = `italic 600 ${size}px Georgia, "Times New Roman", serif`, mc = document.createElement('canvas').getContext('2d'); mc.font = font;
      const pad = size * 0.55, w = Math.ceil(mc.measureText(text).width + pad * 2), h = Math.ceil(size * 1.75);
      const t = canvasTex(w, h, (c) => { c.font = font; c.textBaseline = 'middle'; c.textAlign = 'center'; const x = w / 2, y = h * 0.54; c.save(); c.shadowColor = 'rgba(255,255,255,1)'; c.shadowBlur = size * 0.2; c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillText(text, x, y); c.restore(); c.lineJoin = 'round'; c.lineWidth = size * 0.13; c.strokeStyle = 'rgba(16,14,22,0.92)'; c.strokeText(text, x, y); c.fillStyle = '#ffffff'; c.fillText(text, x, y); });          // 深色描边加粗、光晕收小：浅色背景上也读得清
      const out = { t, aspect: w / h }; GTEX.set(text, out); return out;
    };
    let TAPPING = false;          // 正在处理一次点击：这时候长出来的字不管“飘出的英文”开没开都显示
    const glowWord = (text, color, { h = 0.065, path = null, at = null, delay = 0, dur = 1.2, hold = Infinity, col1 = null, sway = 0, dust = false, onArrive = null } = {}) => {
      const { t, aspect } = glowTex(text), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }));
      s.scale.set(h * 1.3 * aspect, h * 1.3, 1); s.renderOrder = 30; s.raycast = () => {}; s.visible = false; TH.add(s);          // 投屏后排也要看得清：字放大
      const it = { s, path, at, t: -delay, dur, hold, col0: new THREE.Color(color), col1: col1 != null ? new THREE.Color(col1) : null, a: 0, out: false, sway, dust, onArrive, ph: Math.random() * 6, tap: TAPPING }; GW.push(it); return it;
    };
    const line = (a, b) => new THREE.LineCurve3(a, b);
    const wordsOut = () => { for (const g of GW) g.out = true; INFO.out = true; };
    // 字飞过时留下的光点；落下的灰字散成灰尘
    const PN = 700, pPos = new Float32Array(PN * 3), pA = new Float32Array(PN), pS = new Float32Array(PN), pC = new Float32Array(PN * 3), pV = new Float32Array(PN * 3), pLife = new Float32Array(PN).fill(1), pAge = new Float32Array(PN).fill(9); let pI = 0;
    const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('aA', new THREE.BufferAttribute(pA, 1)); pGeo.setAttribute('aS', new THREE.BufferAttribute(pS, 1)); pGeo.setAttribute('aC', new THREE.BufferAttribute(pC, 3));
    const pMat = new THREE.ShaderMaterial({ uniforms: { uScale: { value: 1500 } }, vertexShader: 'attribute float aA; attribute float aS; attribute vec3 aC; uniform float uScale; varying float vA; varying vec3 vC; void main() { vA = aA; vC = aC; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aS * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }', fragmentShader: 'varying float vA; varying vec3 vC; void main() { float r = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, r); gl_FragColor = vec4(vC, a * vA); }', transparent: true, depthWrite: false, depthTest: false, toneMapped: false });
    const parts = new THREE.Points(pGeo, pMat); parts.frustumCulled = false; parts.renderOrder = 29; parts.raycast = () => {}; parts.userData.noFrame = true;
    const emit = (p, col, n = 1, dust = false, burstV = 0) => { for (let j = 0; j < n; j++) { const i = pI; pI = (pI + 1) % PN; const r = () => Math.random() - 0.5; pPos[i * 3] = p.x + r() * 0.03; pPos[i * 3 + 1] = p.y + r() * 0.02; pPos[i * 3 + 2] = p.z + r() * 0.02; pV[i * 3] = r() * (0.03 + burstV); pV[i * 3 + 1] = dust ? -0.025 - Math.random() * 0.02 : 0.01 + r() * 0.02 + burstV * 0.5; pV[i * 3 + 2] = r() * (0.03 + burstV); pLife[i] = dust ? 1.6 : 0.9 + Math.random() * 0.4; pAge[i] = 0; pS[i] = (dust ? 0.007 : 0.01) * (0.6 + Math.random() * 0.8); pC[i * 3] = col.r; pC[i * 3 + 1] = col.g; pC[i * 3 + 2] = col.b; } };
    const burst = (p, hex) => emit(p, new THREE.Color(hex), 46, false, 0.18);
    // 音标和中文：跟在发光的字下面
    const INFO = { s: null, a: 0, out: false, span: null };
    const infoTex = (key) => {
      const [w, ipa, pos, zh] = NOTE[key], f1 = 'italic 600 86px Georgia, "Times New Roman", serif', f2 = '70px "Times New Roman", "Lucida Grande", serif', f3 = 'italic 62px Georgia, serif', f4 = '64px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
      const mc = document.createElement('canvas').getContext('2d'); mc.font = f1; const w1 = mc.measureText(w).width; mc.font = f2; const w2 = mc.measureText(ipa).width; mc.font = f3; const w3 = pos ? mc.measureText(pos).width + 22 : 0; mc.font = f4; const w4 = mc.measureText(zh).width;
      const W = Math.ceil(Math.max(w1 + 28 + w2, w3 + w4) + 90), Hh = 240;
      const t = canvasTex(W, Hh, (c) => {
        const lit = (fn) => { c.save(); c.shadowColor = 'rgba(12,12,22,0.9)'; c.shadowBlur = 18; fn(); fn(); c.restore(); fn(); };
        c.textBaseline = 'alphabetic'; const x1 = (W - (w1 + 28 + w2)) / 2, x2 = (W - (w3 + w4)) / 2;
        lit(() => { c.font = f1; c.fillStyle = '#ffffff'; c.fillText(w, x1, 96); c.font = f2; c.fillStyle = '#e9e4da'; c.fillText(ipa, x1 + w1 + 28, 94); });
        lit(() => { if (pos) { c.font = f3; c.fillStyle = '#c4d7ff'; c.fillText(pos, x2, 192); } c.font = f4; c.fillStyle = '#ffffff'; c.fillText(zh, x2 + w3, 192); });
      });
      return { t, aspect: W / Hh };
    };
    const showInfo = (key, span, at) => {
      if (INFO.s) { TH.remove(INFO.s); INFO.s.material.dispose(); INFO.s.material.map.dispose(); }
      const { t, aspect } = infoTex(key), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }));
      s.scale.set(0.115 * aspect, 0.115, 1); s.position.copy(at); s.renderOrder = 31; TH.add(s); Object.assign(INFO, { s, a: 0, out: false, span, delay: 0.6 });
    };

    // ── 每一类语言，在世界里用一种固定的表达（换一篇课文也照样用）
    const C_RED = 0xe0503f, C_REDL = 0xf08070, C_BLUE = 0x5b8ff0, C_GOLD = 0xe6a92a, C_GREY = 0xd9d3c9;
    const REFC = { folk: C_RED, bal: C_BLUE, chopin: C_GOLD };
    const ring = (a, r = 0.33, y = 0.05) => toTH(OBJ.FG, Math.cos(a) * r, y, Math.sin(a) * r);          // 乐手脚下那一圈上的一点：a = π 左边，π/2 正前，0 右边
    const eyes = () => toTH(OBJ.man0.g, 0, OBJ.man0.BY + 0.27, OBJ.man0.front - 0.02);
    const heads = () => toTH(OBJ.man0.g, 0, OBJ.man0.BY + 0.47, OBJ.man0.front + 0.03);
    const folkHead = () => toTH(OBJ.FG, 0, 0.47, 0.02);
    const pianoTop = () => toTH(OBJ.piano.g, 0, 0.44, 0);
    const PAPER = new THREE.Color(0xeee6d6);
    const TMP_ST = {};          // 点词时临时改的样子（再点空白处还原）
    const REPLAY = { kind: null, t: 0 };
    const replayLean = (from, to) => { if (OBJ.clap > 0.05) { TMP_ST.clap = OBJ.clap; OBJ.clap = OBJ.clapTo = 0; } if (TMP_ST.lean == null) TMP_ST.lean = OBJ.lean; Object.assign(REPLAY, { kind: 'lean', t: 0, from, to, snaps: [0.3, 0.55, 0.8] }); };
    const replayCause = () => { if (TMP_ST.dais == null) TMP_ST.dais = OBJ.daisTo; OBJ.daisTo = 0; Object.assign(REPLAY, { kind: 'cause', t: 0, fired: false }); };
    const tempGrey = () => { if (TMP_ST.grey == null) { TMP_ST.grey = ACT.folk.greyTo; ACT.folk.greyTo = 1; } TMP_ST.shrink = true; };
    const camTo = () => { TMP_ST.cam = true; setFrame('folkCam', DIR.passive); };
    const PH = {
      phrase(ref, text, mode) {          // 别的段：说到谁、什么，那个人那样东西亮起来，英文从它身上升起来
        if (S.L.light && RIM[ref]) { rimOn(ref, 1, mode !== 'tap'); bump(ref); }
        const A = PX[CUR]?.anchors?.[ref], at = A ? A(text) : folkHead();
        const PK = typeof LESSON_PHRASE !== 'undefined' ? LESSON_PHRASE : 1;          // 这一课飘出的短语字号（镜头近的课调小）
        glowWord(text, REFC[ref] || C_GOLD, { path: line(at.clone().add(new V3(0, -0.1 * PK, 0)), at), dur: 0.9, hold: mode === 'tap' ? Infinity : 2.2, h: 0.08 * PK });
        return at.clone().add(new V3(0, -0.075, 0.04));
      },
      noun(k, label, mode) {          // 词（指一样东西）：那样东西自己亮、轻轻浮起；它的英文从它身上升起来
        if (S.L.light) { rimOn(k, 1, mode !== 'tap'); bump(k); }
        const at = k === 'bal' ? heads() : k === 'chopin' ? pianoTop() : folkHead();
        glowWord(label, REFC[k], { path: line(at.clone().add(new V3(0, -0.1, 0)), at), dur: 0.9, hold: mode === 'tap' ? Infinity : 1.6, h: 0.072 });
        return at.clone().add(new V3(0, -0.075, 0.04));
      },
      kind(mode) {          // a kind of music：红字沿着跳舞的人脚下那一圈绕半圈；别的音乐退远（从句挑出是哪一种）
        if (S.L.light) { rimOn('folk', 1, mode !== 'tap'); if (OBJ.altA.root.visible) ACT.alt.dimTo = 0.92; }
        if (S.L.ring) RINGS.folk.holdTo = 1;
        const slots = [0.82, 0.66, 0.5, 0.3]; const H = mode === 'tap' ? Infinity : 2.2;
        ['a', 'kind', 'of', 'music'].forEach((t, i) => { const pts = []; for (let j = 0; j <= 8; j++) { const a = Math.PI * (0.99 + (slots[i] - 0.99) * (j / 8)); pts.push(ring(a, 0.34, 0.05 + 0.03 * Math.sin((j / 8) * Math.PI))); } glowWord(t, C_RED, { path: new THREE.CatmullRomCurve3(pts), delay: i * 0.18, dur: 1.15, hold: H, h: 0.062 }); });
        return ring(Math.PI * 0.56, 0.34, -0.03);
      },
      clause(mode, verb) {          // that some people looked down on：目光一束光从阳台落到乐手身上；looked down on 顺着目光飘下来，on 落在那一圈上
        const H = mode === 'tap' ? Infinity : 2.4;
        if (S.L.light) { gazeOn('down'); rimOn('bal', 1, mode !== 'tap'); rimOn('folk', 0.7, mode !== 'tap'); if (OBJ.altA.root.visible) ACT.alt.dimTo = 0.92; if (verb && mode === 'tap') replayLean(0.1, 1); }
        if (S.L.ring) RINGS.folk.holdTo = 1;
        glowWord('that', C_REDL, { at: ring(Math.PI * 0.14, 0.34, 0.06), dur: 0.5, hold: H, h: 0.056 });
        glowWord('some people', C_BLUE, { path: line(heads().add(new V3(0, -0.1, 0)), heads()), delay: 0.25, dur: 0.8, hold: H, h: 0.064 });
        const e = eyes(), f = ring(Math.PI * 0.5, 0.31, 0.07), curve = new THREE.CatmullRomCurve3([e, e.clone().lerp(f, 0.5).add(new V3(0, 0.05, 0.07)), f]);
        [0.42, 0.67, 0.96].forEach((end, i) => { const pts = []; for (let j = 0; j <= 10; j++) pts.push(curve.getPointAt((end * j) / 10)); glowWord(['looked', 'down', 'on'][i], C_BLUE, { path: new THREE.CatmullRomCurve3(pts), delay: 0.7 + i * 0.28, dur: 1.4, hold: H, h: 0.066 }); });
        return f.clone().add(new V3(0, -0.085, 0.05));
      },
      seen(mode) {          // it was seen as too simple and common：镜头对着被看的一方；seen as 顺着目光下来，灰字像灰尘落在他们身上
        const H = mode === 'tap' ? Infinity : 2.4;
        if (S.L.light) { gazeOn('down'); rimOn('folk', 0.8, mode !== 'tap'); if (mode === 'tap') { camTo(); ACT.bal.dimTo = 0.8; tempGrey(); } }
        glowWord('it', C_RED, { path: line(folkHead().add(new V3(-0.16, -0.08, 0.05)), folkHead().add(new V3(-0.16, 0, 0.05))), dur: 0.6, hold: H, h: 0.056 });
        const e = eyes(), f = folkHead().add(new V3(0.03, 0.07, 0.04));
        glowWord('seen as', C_BLUE, { path: new THREE.CatmullRomCurve3([e, e.clone().lerp(f, 0.5).add(new V3(0, 0.04, 0.06)), f]), delay: 0.3, dur: 1.3, hold: H, h: 0.064 });
        const xs = [-0.18, -0.05, 0.07, 0.19];
        ['too', 'simple', 'and', 'common'].forEach((t, i) => { glowWord(t, C_GREY, { path: line(toTH(OBJ.FG, xs[i], 0.66, 0.05 + (i % 2) * 0.04), toTH(OBJ.FG, xs[i] * 1.1, 0.1 + (i % 2) * 0.04, 0.2)), delay: 1.0 + i * 0.22, dur: 2.1, hold: H, h: 0.056, sway: 0.03, dust: true }); });
        return toTH(OBJ.FG, 0, 0.0, 0.3);
      },
      became(mode) {          // But it became … Chopin’s music：那一圈里的红字升起来飘进钢琴，进去时变成金色
        const H = mode === 'tap' ? Infinity : 2.2;
        if (S.L.light) rimOn('folk', 0.9, true);
        const a = folkHead(), b = pianoTop();
        glowWord('Polish folk music', C_RED, { path: new THREE.CatmullRomCurve3([a, a.clone().lerp(b, 0.5).add(new V3(0, 0.24, 0.05)), b]), dur: 2.0, hold: 0, h: 0.062, col1: C_GOLD, onArrive: () => { burst(b, C_GOLD); if (S.L.light) { rimOn('chopin', 1, mode !== 'tap'); bump('chopin'); } glowWord('Chopin’s music', C_GOLD, { path: line(b.clone().add(new V3(0, -0.05, 0)), b.clone().add(new V3(0, 0.05, 0))), dur: 0.7, hold: H, h: 0.07 }); } });
        return b.clone().add(new V3(0, -0.04, 0.06));
      },
      caused(mode) {          // caused：钢琴推出一道金色的波，caused 骑在波上走；波到了，圆台才把他们托起来
        if (S.L.light) rimOn('chopin', 1, mode !== 'tap');
        if (mode === 'tap') replayCause();
        const a = toTH(OBJ.piano.g, 0, 0.12, 0), b = toTH(OBJ.FG, 0, 0.12, 0); b.y = a.y;
        glowWord('caused', C_GOLD, { path: line(a, b), delay: mode === 'tap' ? 0.55 : 0, dur: 1.0, hold: mode === 'tap' ? Infinity : 1.2, h: 0.068 });
        return b.clone().add(new V3(0, -0.07, 0.12));
      },
      see(mode) {          // see it as：目光从往下看变成往上看，see it as 顺着往上看的目光升上去
        const H = mode === 'tap' ? Infinity : 2.4;
        if (S.L.light) { gazeOn('up'); rimOn('bal', 1, mode !== 'tap'); rimOn('folk', 0.6, mode !== 'tap'); if (mode === 'tap') replayLean(1, 0); }
        const e = eyes(), f = toTH(OBJ.FG, 0, 0.5, 0.04);
        glowWord('see it as', C_BLUE, { path: new THREE.CatmullRomCurve3([e, e.clone().lerp(f, 0.5).add(new V3(0, 0.02, 0.07)), f]), delay: 0.2, dur: 1.4, hold: H, h: 0.066 });
        return f.clone().add(new V3(0, -0.08, 0.04));
      },
      valuable(mode) {          // a valuable art form：金字落在托起来的他们头顶
        const H = mode === 'tap' ? Infinity : 2.4;
        if (S.L.light) rimOn('folk', 1, mode !== 'tap');
        const xs = [-0.21, -0.07, 0.08, 0.19];
        ['a', 'valuable', 'art', 'form'].forEach((t, i) => { const end = toTH(OBJ.FG, xs[i], 0.52 + Math.sin(((i + 0.5) / 4) * Math.PI) * 0.05, 0.03); glowWord(t, C_GOLD, { path: line(end.clone().add(new V3(0, 0.16, 0)), end), delay: i * 0.15, dur: 1.2, hold: H, h: 0.062 }); });
        return toTH(OBJ.FG, 0, 0.42, 0.1);
      },
    };
    const routeOf = (p) => { if (IS5(CUR)) return routeOf5(p); const RT = PARA_DATA[CUR].routes; for (const ref in RT) if (RT[ref][p] != null) return ['phrase', ref, RT[ref][p]]; return null; };
    const routeOf5 = (p) => {
      if ([0, 1, 2, 36, 37, 38].includes(p)) return ['noun', 'folk', 'Polish folk music'];
      if (p === 'b16' || p === 25 || p === 43) return ['noun', 'folk', 'it'];
      if ([9, 10].includes(p)) return ['noun', 'bal', 'some people'];
      if (p === 40) return ['noun', 'bal', 'people'];
      if ([31, 32].includes(p)) return ['noun', 'chopin', 'Chopin’s music'];
      if ([4, 5, 6, 7].includes(p)) return ['kind'];
      if (p === 8) return ['clause', false];
      if ([11, 12, 13].includes(p)) return ['clause', true];
      if ([17, 18, 19, 20, 21, 22, 23].includes(p)) return ['seen'];
      if ([24, 26, 27, 28, 29, 30].includes(p)) return ['became'];
      if ([33, 34, 35, 39, 41].includes(p)) return ['caused'];
      if ([42, 44].includes(p)) return ['see'];
      if ([45, 46, 47, 48].includes(p)) return ['valuable'];
      return null;
    };
    const runRoute = (r, mode) => { if (!r) return null; const [kind, a1, a2] = r; return kind === 'phrase' ? PH.phrase(a1, a2, mode) : kind === 'noun' ? PH.noun(a1, a2, mode) : PH[kind](mode, a1); };

    // ── 读到哪个词，戏里长出什么、演什么（演）；英文开着时，读到关键短语它也自己出来一下
    const walkIn = (P, delay = 0) => { P.walk = { t: -delay, from: P.root.position.clone() }; P.root.visible = true; P.pop.t = 1; P.root.scale.setScalar(1); };
    const lift = () => { MEL.sTo = 2; OBJ.daisTo = 0.3; OBJ.dcol.visible = OBJ.drim.visible = true; ACT.folk.greyTo = 0; OBJ.spinTo = 1.3; OBJ.fiddleTo = 1; OBJ.leanTo = 0; focus('folk', { ang: 0.22, I: 0.85 }); ACT.bal.dimTo = 0.35; ACT.chopin.dimTo = 0.4; };          // 波到了：圆台把乐手托起来，重新有了颜色；阳台上的人直起身
    const auto = (kind) => { for (const g of GW) if (!g.tap) g.out = true; runRoute([kind], 'auto'); };          // 读到关键短语：画面照样亮（关了“飘出的英文”也亮，只是不飘字）；飘出来的字只留这一句短语的，上一句的先淡掉，画面不挤
    const showAlt = (on) => { for (const [P, F] of [[OBJ.altPA, OBJ.altA], [OBJ.altPB, OBJ.altB]]) { if (on) { rise(P, 0.2); F.root.visible = true; F.root.scale.setScalar(1); F.pop.t = 1; } else sink(P); } };
    const BEATS5 = [
      { at: 0, run: () => { G.growTo = R; blob.userData.to = 0.6; focus('folk', { ang: 0.2, I: 0.8 }); } },          // Polish folk music：地面从书中间铺开
      { at: 1, run: () => { rise(OBJ.cot, 0); rise(OBJ.tree, 0.3); rise(OBJ.tree2, 0.5); } },          // 村舍、椴树长起来
      { at: 2, run: () => { walkIn(OBJ.fiddler); } },          // 拉琴的人走进来
      { at: 4, run: () => { OBJ.cpIn = 0; OBJ.man.root.visible = OBJ.woman.root.visible = true; OBJ.man.pop.t = OBJ.woman.pop.t = 1; OBJ.man.root.scale.setScalar(1); OBJ.woman.root.scale.setScalar(1); OBJ.spinTo = 1; MEL.aTo = 1; } },          // 跳舞的一对转着进来
      { at: 5, run: () => { showAlt(true); ACT.alt.dimTo = 0.55; auto('kind'); } },          // a kind of music：旁边还有别的音乐，这只是其中一种
      { at: 9, run: () => { rise(OBJ.manor, 0); OBJ.nobles.forEach((P, i) => { P.stepT = -(0.9 + i * 0.18); P.root.visible = true; P.pop.t = 1; P.root.scale.setScalar(1); }); OBJ.leanTo = 0.3; } },          // some people：庄园升起来，三个人走上阳台
      { at: 11, run: () => { OBJ.leanTo = 1; focus('bal', { ang: 0.16 }); if (S.L.light) { gazeOn('down'); ACT.alt.dimTo = 0.92; } auto('clause'); } },          // looked down on：扶着栏杆往下看，目光落到乐手身上
      { at: 17, run: () => { focus('folk', { ang: 0.13, I: 0.6 }); } },          // it was seen as …：光对着被看的一方
      { at: 18, run: () => { mood('dusk'); ACT.folk.greyTo = 1; OBJ.spinTo = 0; OBJ.fiddleTo = 0; auto('seen'); } },          // too simple and common：天色暗下去，他们灰下去、停住
      { at: 24, run: () => { mood('candle'); OBJ.roofTo = 0; sink(OBJ.cot); sink(OBJ.tree, 0.15); sink(OBJ.tree2, 0.25); showAlt(false); G.floorTo = R; rise(OBJ.salon, 0.3); OBJ.chandTo = 1; SP.Ito = 0.4; gazeOn('down', 0); } },          // But：世界变过去——村子沉回地里，长出沙龙
      { at: 26, run: () => { rise(OBJ.piano, 0); OBJ.chopin.root.visible = true; OBJ.chopin.pop.t = 1; OBJ.chopin.root.scale.setScalar(1); OBJ.plTo = 1; focus('chopin', { ang: 0.15 }); MEL.sTo = 1; MEL.delay = 0.9; auto('became'); } },          // became：钢琴和肖邦升起来，他弹起来
      { at: 28, run: () => { OBJ.spinTo = 0.5; ACT.folk.greyTo = 0.65; SP.follow = 'both'; SP.angTo = 0.26; ACT.folk.dimTo = 0.25; } },          // an important characteristic：跳舞的人在他的光里跟着琴声跳
      { at: 33, run: () => { OBJ.plTo = 1.6; } },
      { at: 39, run: () => { WAVE.t = 0; WAVE.hit = false; auto('caused'); } },          // caused：钢琴推出一圈波
      { at: 42, run: () => { OBJ.clapTo = 1; if (S.L.light) gazeOn('up'); auto('see'); } },          // see it as：目光变成往上看
      { at: 46, run: () => { OBJ.glowTo = 1; mood('gold'); auto('valuable'); } },
    ];
    const TABLEAU5 = [          // 每句读完停下来时摆着的样子（讲）
      () => { ACT.folk.dimTo = 0; ACT.bal.dimTo = 0.3; RIM.folk.to = 0.45; RIM.bal.to = 0; RIM.chopin.to = 0; if (S.L.ring) RINGS.folk.holdTo = 1; SP.follow = 'folk'; },
      () => { ACT.chopin.dimTo = 0; ACT.folk.dimTo = 0.2; ACT.bal.dimTo = 0.6; RIM.chopin.to = 0.45; RIM.folk.to = 0.25; RIM.bal.to = 0; if (S.L.ring) { RINGS.chopin.holdTo = 0.85; RINGS.folk.holdTo = 0.6; } gazeOn('down', 0); SP.follow = 'both'; },
      () => { ACT.folk.dimTo = 0; ACT.bal.dimTo = 0.25; ACT.chopin.dimTo = 0.35; RIM.folk.to = 0.45; RIM.bal.to = 0; RIM.chopin.to = 0; if (S.L.ring) RINGS.folk.holdTo = 0.85; SP.follow = 'folk'; },
    ];

    let BEATS = BEATS5, TABLEAU = TABLEAU5;
    // <<SCENES
    // ── 造纸术（九上 Unit 5 Section B）：一张纸从书里长出来，又走遍世界。
    //   1 今天的读书角：书架、报架、杂志架和一个读书的孩子；“没有它们的世界”——三样东西一样样没了；papermaking 一卷纸在它们脚下铺开，它们又从纸上长回来；
    //     information 一页页纸从大纸上飞出去，飞进后面立起来的城市（our modern world），城里的窗一扇扇亮起来。
    //   2 古代的屋子：六张矮案上一字排开甲骨、青铜鼎、石碑、木牍、竹简、帛书（were used to write on 字一起写上去）；西汉的麻纸和一丛麻（纤维从麻里飘到纸上）；
    //     difficult to use and store 一个书吏抱着一大捆竹简走得东倒西歪，身后的竹简堆成小山；very expensive 帛书旁边一串串铜钱垒起来。
    //   3 宫里的作坊：后面一座汉代宫殿，左边皇帝坐在屏风前；蔡伦先向皇帝行礼，再走到工作台后面；三张试做的纸一张张摆上来又一张张揉烂（none were ideal）；
    //     树皮从树上剥下来（outer part of trees），旁边挂出一件树皮衣（make clothes）；树皮、麻、旧布三筐摆上台，空中亮起一张还没做出来的纸（a special material）。
    //   4 实验：被动语态每一个动词都是看得见的一下——三筐料飞进锅（mixed）、火旺起来水翻滚（boiled）；料块跳到石砧上，木杵砸三下（beaten）、刀切开（cut up）、落进水缸（mixed with water again）；
    //     瓢舀起浆水浇在竹帘上（poured over a bamboo screen），水漏下去只剩一层纤维（leaving just the fibre）；纤维贴上晾板、由灰变白（dried），重石压下（pressed）——一叠纸（form paper）；
    //     软、轻（纸从手上飘起来）、好写（字写上去）、便宜（一枚铜钱）；105 CE 蔡伦双手把纸献给皇帝，皇帝高兴、伸手称赞。
    //   5 地上铺开一条旧地图（东边中国、西边欧洲）：中国的楼阁旁书卷一下子堆高；纸先飞到邻国，再沿着红线经过阿拉伯到欧洲；印版压到纸上，书一本本叠成几摞；
    //     a new birth of knowledge 书堆亮起来；the world we have today 第 1 段的城市又立起来，那个读书的孩子站在书前。
    const LESSON_PHRASE = 0.57;
    const SX = { pops: new Set(), walks: [], all: [] };
    const T = {}, V = {}, VT = {}, VR = {};          // T：动作计时（秒，负数 = 还在等）；V/VT：慢慢变过去的量（当前/目标），VR：变的快慢
    const go = (k, d = 0) => { T[k] = -d; };
    const tk = (k) => (T[k] == null ? -1 : T[k]);
    const set = (k, v, r = 2) => { VT[k] = v; VR[k] = r; if (V[k] == null) V[k] = 0; };
    const vv = (k) => V[k] || 0;
    const popIn = (F, d = 0) => { F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; SX.pops.add(F); };          // 人长出来：从脚下弹起来
    const popOut = (F, d = 0) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / 0.4, out: true }; F.sxWalk = null; SX.pops.add(F); };          // 人退场：缩回去
    const walkTo = (F, to, dur = 1.6, d = 0, face = null, then = null) => { F.root.visible = true; F.sxWalk = { t: -d / dur, dur, from: F.root.position.clone(), to: to.clone(), face, then }; if (!SX.walks.includes(F)) SX.walks.push(F); };
    const faceTo = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.sxYaw = null; };
    const turnTo = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };          // 慢慢转过去
    const yawTo = (F, a) => { F.sxYaw = a; };
    const place = (F, x, z, yaw = 0) => { F.root.position.set(x, F.baseY || 0, z); F.root.rotation.y = yaw; F.sxYaw = null; };
    const enter = (F, x, z, yaw, d = 0) => { if (F.root.visible && !(F.sxPop && F.sxPop.out)) { walkTo(F, new V3(x, F.baseY || 0, z), 1.1, d); F.sxWalk.yaw = yaw; } else { place(F, x, z, yaw); popIn(F, d); } };          // 已经在台上就走过去，不在就长出来
    // ── 材质和小工具
    const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
    const cyl = (rt, rb, h, s = 12, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
    const fgM = (c, r = 0.8, e = {}) => { const m = envM(c, r, e); m.userData.inkFg = true; return m; };          // 前景的道具：保留本色
    const roleM = (role, c, r = 0.8, e = {}) => { const m = M(c, r, e); m.userData.inkFg = true; ACT[role].mats.push(m); return m; };          // 说到就亮的东西（金 = 纸，蓝 = 人和国家，红 = 材料）
    const keep = (m) => { m.userData.inkKeepTextures = true; return m; };
    const IDQ5 = new THREE.Quaternion(), QA = new THREE.Quaternion(), QB = new THREE.Quaternion();
    const nof = (o) => { o.traverse((c) => { c.raycast = () => {}; c.userData.noFrame = true; }); return o; };
    const HANZI = '天地玄黄宇宙洪荒日月盈昃辰宿列张寒来暑往秋收冬藏云腾致雨露结为霜金生丽水玉出昆冈剑号巨阙珠称夜光果珍李柰菜重芥姜海咸河淡鳞潜羽翔龙师火帝鸟官人皇始制文字乃服衣裳';
    const hanTex = (w, h, cols, rows, o = {}) => canvasTex(w, h, (x, W, H) => {          // 竖排的字，从右往左
      x.clearRect(0, 0, W, H); if (o.bg) { x.fillStyle = o.bg; x.fillRect(0, 0, W, H); } if (o.before) o.before(x, W, H);
      const cw = W / cols, ch = H / rows, fs = Math.min(cw, ch) * (o.k || 0.8); x.fillStyle = o.ink || 'rgba(36,24,18,0.95)'; x.font = `${o.weight || 600} ${fs}px "Songti SC","STSong","SimSun","Noto Serif CJK SC",serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      let k = o.seed || 0; for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { k++; if (o.gap && (k * 7) % o.gap === 0) continue; x.fillText(HANZI[(k * 5 + c * 3) % HANZI.length], W - (c + 0.5) * cw, (r + 0.5) * ch); }
      if (o.after) o.after(x, W, H);
    });
    const kidPageTex = (s) => canvasTex(512, 692, (x, W, H) => {          // 孩子手里那本书摊开的一页（s：-1 左页，1 右页）：印好的一行行字，左页上面有标题和一幅小插图；靠书脊那边稍暗
      x.fillStyle = '#f7f1e3'; x.fillRect(0, 0, W, H);
      const sp = s < 0 ? W : 0, g = x.createLinearGradient(sp, 0, s < 0 ? W - 70 : 70, 0); g.addColorStop(0, 'rgba(110,86,52,0.30)'); g.addColorStop(1, 'rgba(110,86,52,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const L = 58, R = W - 58; let y = 72;
      if (s < 0) {
        x.fillStyle = '#3a2f26'; x.fillRect(L, y, 210, 20); y += 52;
        x.fillStyle = '#dfe8ee'; x.fillRect(L, y, R - L, 190);
        x.fillStyle = '#9db7a2'; x.beginPath(); x.moveTo(L, y + 190); x.lineTo(L + 120, y + 90); x.lineTo(L + 250, y + 190); x.fill();
        x.fillStyle = '#6f9278'; x.beginPath(); x.moveTo(L + 150, y + 190); x.lineTo(L + 290, y + 70); x.lineTo(R, y + 160); x.lineTo(R, y + 190); x.fill();
        x.fillStyle = '#e8b04a'; x.beginPath(); x.arc(R - 70, y + 50, 22, 0, Math.PI * 2); x.fill();
        y += 226;
      }
      x.fillStyle = 'rgba(52,42,34,0.62)';
      for (let i = 0; y < H - 64; i++, y += 31) { const end = i % 7 === 6 ? 0.5 : 0.9 + 0.1 * Math.abs(Math.sin(i * 2.3 + s)); x.fillRect(L, y, (R - L) * Math.min(1, end), 10); }
    });
    const decalM = (tex) => { const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, opacity: 0, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, side: THREE.DoubleSide }); m.userData.base = new THREE.Color(1, 1, 1); m.userData.inkKeepTextures = true; return m; };
    const decal = (parent, geo, tex, list) => { const m = new THREE.Mesh(geo, decalM(tex)); m.userData.noOutline = true; m.userData.noFrame = true; m.raycast = () => {}; m.renderOrder = 3; parent.add(m); if (list) list.push(m.material); return m; };
    // 薄纸侧对镜头时，整张纸的世界包围盒会穿过手指。局部命中面随纸转动，仅供点选。
    const sheetHits = (parent, width, height, cols, rows) => {
      const group = new THREE.Group();
      parent.add(group);
      const geometry = box(width / cols, height / rows, 0.0005);
      const material = new THREE.MeshBasicMaterial();
      for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) {
        const patch = new THREE.Mesh(geometry, material);
        patch.position.set(((x + 0.5) / cols - 0.5) * width, ((y + 0.5) / rows - 0.5) * height, 0);
        patch.layers.disableAll();
        patch.userData.noFrame = true;
        patch.userData.noOutline = true;
        group.add(patch);
      }
      return group;
    };
    const soft = canvasTex(64, 64, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
    const glowSp = (col, op = 0.8) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.userData.noFrame = true; s.raycast = () => {}; s.renderOrder = 22; s.userData.op = op; return s; };
    const floorSlab = (g, mat) => mesh(box(0.98, 0.012, 0.74), mat, g, 0, -0.006, 0);
    const brickTex = (c0, c1, n = 8) => canvasTex(512, 512, (x, w, h) => { x.fillStyle = c1; x.fillRect(0, 0, w, h); const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = ((i * 13 + j * 7) % 5) * 4; x.fillStyle = c0; x.globalAlpha = 0.86 + ((i * 3 + j * 5) % 4) * 0.035; x.fillRect(i * s + 3, j * s + 3, s - 6, s - 6); x.globalAlpha = 0.08; x.fillStyle = v > 8 ? '#fff' : '#000'; x.fillRect(i * s + 3, j * s + 3, s - 6, (s - 6) / 2); } x.globalAlpha = 1; });
    // ── 人：汉代的长袍（交领、宽袖、腰带、袍子到地）
    const stripTails = (P) => { P.hips.children.filter((c) => c.isMesh && c.geometry.type === 'BoxGeometry').forEach((c) => P.hips.remove(c)); P.spine.children.filter((c) => c.isMesh && (c.geometry.type === 'BoxGeometry' || c.geometry.type === 'ConeGeometry')).forEach((c) => P.spine.remove(c)); };          // 去掉燕尾服的后摆、白前胸、领巾
    const hanFig = (H, o = {}) => {
      const P = figure('nobleMan', H, { coat: o.robe, hair: o.hair ?? 0x1e1814 }); stripTails(P);
      const robe = P.spine.children[0].material; robe.side = THREE.DoubleSide;
      const mk = (c, r = 0.8) => { const m = M(c, r); m.userData.inkFg = true; P.mats.push(m); return m; };
      const trim = mk(o.trim ?? 0xefe9dd, 0.85), belt = mk(o.belt ?? 0xa8282e, 0.7), dark = mk(0x16141a, 0.55);
      for (const [x, y, len, rz, z] of [[-0.016, 0.255, 0.11, 0.5, 0.05], [0.02, 0.262, 0.095, -0.5, 0.0495]]) { const b = mesh(box(0.016 * H, len * H, 0.01 * H), trim, P.spine, x * H, y * H, z * H); b.rotation.set(-0.14, 0, rz); }          // 交领：右襟压左襟
      const bt = mesh(new THREE.TorusGeometry(0.06 * H, 0.011 * H, 8, 28), belt, P.spine, 0, 0.115 * H, 0); bt.rotation.x = Math.PI / 2; bt.scale.set(1, 0.72, 1.3);
      if (o.seated) { P.thigh.forEach((th) => P.hips.remove(th)); const lap = o.lapM || robe; const g = lathe([[0.0, 0.13], [0.07, 0.12], [0.14, 0.04], [0.19, -0.08], [0.2, -0.16], [0.19, -0.2], [0, -0.2]].map(([r, y]) => [r * H, y * H]), 28); g.scale(1, 1, 1); const m = mesh(g, lap, P.hips, 0, 0, 0.03 * H); m.scale.set(0.85, 1, 1.1); P.baseY = 0; }          // 坐着：袍子铺在身下（跪坐），不露腿
      else { const sk = joint(P.hips, 0, 0.12 * H, 0); const m = mesh(skirtGeo(H, 0, 0.064, o.hem ?? 0.15, 0.62, 0.03), o.lapM || robe, sk); m.scale.z = 0.82; P.skirt = sk; }          // 袍子到地
      for (const k of [0, 1]) { const s = mesh(cyl(0.026 * H, 0.05 * H, 0.12 * H, 14), robe, P.el[k], 0, -0.07 * H, 0); s.scale.z = 0.85; }          // 宽袖子
      if (o.cap === 'official') { mesh(new THREE.SphereGeometry(0.026 * H, 10, 8), P.mats.find((m) => m.userData.base.getHex() === new THREE.Color(o.hair ?? 0x1e1814).getHex()) || dark, P.head, 0, 0.062 * H, -0.006 * H); const c = mesh(box(0.07 * H, 0.06 * H, 0.012 * H), dark, P.head, 0, 0.082 * H, 0.004 * H); c.rotation.x = -0.42; const band = mesh(cyl(0.056 * H, 0.058 * H, 0.016 * H, 20, true), dark, P.head, 0, 0.042 * H, -0.004 * H); band.rotation.x = -0.25; }          // 进贤冠：一道黑冠梁斜着立在头顶
      else if (o.cap === 'crown') { const c = mesh(cyl(0.04 * H, 0.044 * H, 0.05 * H, 16), dark, P.head, 0, 0.07 * H, 0); c.rotation.x = -0.1; const bd = mesh(box(0.15 * H, 0.009 * H, 0.1 * H), dark, P.head, 0, 0.1 * H, 0.004 * H); bd.rotation.x = -0.08; const red = mk(0xb3262c, 0.6), bead = new THREE.SphereGeometry(0.0055 * H, 6, 5); for (const z of [-1, 1]) for (let i = 0; i < 7; i++) { const x = (-0.06 + i * 0.02) * H; mesh(cyl(0.0012 * H, 0.0012 * H, 0.045 * H, 4), dark, P.head, x, 0.075 * H, z * 0.05 * H + 0.004 * H); for (let j = 0; j < 3; j++) mesh(bead, j % 2 ? trim : red, P.head, x, (0.09 - j * 0.016) * H, z * 0.052 * H + 0.004 * H); } }          // 冕：头顶一块平板，前后垂下一串串珠子
      else if (o.cap === 'scarf') { const c = mesh(new THREE.SphereGeometry(0.063 * H, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.36), dark, P.head, 0, 0.012 * H, -0.012 * H); c.scale.set(0.97, 1.08, 1.0); c.rotation.x = -0.95; mesh(new THREE.SphereGeometry(0.024 * H, 10, 8), dark, P.head, 0, 0.06 * H, -0.03 * H); }          // 头巾
      P.root.visible = false; TH.add(P.root); return P;
    };
    const modernKid = () => { const P = figure('nobleMan', 0.25, { coat: 0x3f6390, hair: 0x2a1e16 }); stripTails(P); const sh = M(0xefe9dd, 0.9); sh.userData.inkFg = true; P.mats.push(sh); const f = mesh(box(0.06 * 0.25, 0.08 * 0.25, 0.004 * 0.25), sh, P.spine, 0, 0.27 * 0.25, 0.049 * 0.25); f.rotation.x = -0.12; P.root.visible = false; TH.add(P.root); return P; };          // 今天的孩子：蓝外套、白 T 恤
    const armTo = (P, k, tgt, pole, r) => { const sj = P.sh[k], ej = P.el[k]; QA.copy(sj.quaternion); const e0 = ej.rotation.x; if (tgt) reach(P, k, tgt, pole); else { sj.quaternion.identity(); ej.rotation.set(0, 0, 0); } QB.copy(sj.quaternion); const e1 = ej.rotation.x; sj.quaternion.copy(QA).slerp(QB, r); ej.rotation.set(e0 + (e1 - e0) * r, 0, 0); };          // 胳膊慢慢换到下一个姿势
    const ARMS = {          // 几种姿势：两只手各到身子坐标里的哪一点（H 的倍数）
      idle: (s) => [new V3(s * 0.115, 0.0, 0.035), new V3(0, 0, -1)],
      bow: (s) => [new V3(s * 0.012, 0.25, 0.14), new V3(s, -0.6, 0)],
      think: (s) => (s < 0 ? [new V3(-0.012, 0.35, 0.085), new V3(-1, -1, 0)] : [new V3(0.0, 0.2, 0.1), new V3(1, -1, 0)]),
      hold: (s) => [new V3(s * 0.05, 0.27, 0.15), new V3(s, -1, 0)],
      sheet: (s) => [new V3(s * 0.045, 0.2, 0.15), new V3(s, -1, 0)],
      present: (s) => [new V3(s * 0.035, 0.29, 0.21), new V3(s, -1, 0)],
      gest: (s) => (s < 0 ? [new V3(-0.15, 0.3, 0.16), new V3(-1, -0.5, 0)] : [new V3(0.115, 0.0, 0.035), new V3(0, 0, -1)]),
      carry: (s) => [new V3(s * 0.07, 0.15, 0.11), new V3(s, -1, 0)],
      up: (s) => [new V3(s * 0.12, 0.42, 0.08), new V3(s, 0, -1)],
      wide: (s) => [new V3(s * 0.17, 0.12, 0.07), new V3(s, 0, -1)],
      lap: (s) => [new V3(s * 0.06, 0.03, 0.13), new V3(s, 0, -1)],
      praise: (s) => (s < 0 ? [new V3(-0.06, 0.33, 0.24), new V3(-1, -0.4, 0)] : [new V3(0.06, 0.03, 0.13), new V3(1, 0, -1)]),
    };
    const poseArms = (P, dt) => { const k0 = P.arms || 'idle', f = ARMS[k0] || ARMS.idle, r = Math.min(1, dt * 6); for (const k of [0, 1]) { const [a, b] = f(k ? 1 : -1); armTo(P, k, a.clone().multiplyScalar(P.H), b, r); } };
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);          // 关掉拆开的句子、点开的临时镜头之后：回到读的时候的那个取景
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 第一次开始读时取一次景；之后五段都是同一个取景，不再动镜头
    const ensurePaper = () => {};
    const farM = (m) => { m.userData.far = true; return m; };          // 远处的墙：颜色淡一点
    // ════ 第 1 段：今天的读书角
    const buildP1 = () => {
      SX.room1 = piece((() => { const g = new THREE.Group(); floorSlab(g, envM(0xeadcc4, 0.75, { map: loadTex('parquet', 3.2, 2.4) })); const rug = canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#8b9aa6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#e9e2d2'; x.lineWidth = 5; x.strokeRect(10, 10, w - 20, h - 20); }); mesh(box(0.3, 0.003, 0.18), envM(0xffffff, 0.95, { map: rug }), g, 0.12, 0.0015, 0.2); return g; })(), 0, 0, false);
      const wood = envM(0x8a6040, 0.7), metal = envM(0x3c3f46, 0.45);
      // 书架：三层，30 本可单独命中的书
      SX.shelf = piece((() => { const g = new THREE.Group(), W = 0.27, H = 0.31, D = 0.075; for (const sx of [-1, 1]) mesh(box(0.012, H, D), wood, g, sx * (W / 2 - 0.006), H / 2, 0); mesh(box(W, 0.012, D), wood, g, 0, H - 0.006, 0); mesh(box(W, H, 0.006), wood, g, 0, H / 2, -D / 2 + 0.003); for (const y of [0.006, 0.105, 0.205]) mesh(box(W - 0.02, 0.01, D - 0.004), wood, g, 0, y, 0.002);
        SX.books = { items: [], list: [] };
        const pal = [0xa8322f, 0x2f4f6f, 0xd9c79a, 0x3e5e46, 0x7a4a3a, 0xf0e6cf, 0x4a4a62, 0xb7862e]; let i = 0; for (const yb of [0.011, 0.11, 0.21]) { let x = -0.118; for (let j = 0; j < 10; j++, i++) { const w = 0.016 + ((i * 7) % 4) * 0.003, h = 0.062 + ((i * 5) % 4) * 0.007; SX.books.list.push({ p: new V3(x + w / 2, yb + h / 2, 0.004), s: new V3(w, h, 0.054), d: (j + (i / 10 | 0) * 3) * 0.05 }); const book = mesh(box(w, h, 0.054), roleM('folk', pal[(i * 3) % pal.length], 0.75), g); book.userData.noFrame = true; SX.books.items.push(book); x += w + 0.0015; } } pickBox('folk', g, W, H, D, 0, H / 2, 0); return g; })(), -0.27, -0.15, false);
      // 报架：斜着的两层，六份报纸
      const newsTex = canvasTex(256, 320, (x, w, h) => { x.fillStyle = '#f2efe6'; x.fillRect(0, 0, w, h); x.fillStyle = '#1e1e22'; x.font = 'bold 44px Georgia, serif'; x.textAlign = 'center'; x.fillText('THE DAILY', w / 2, 52); x.fillRect(16, 64, w - 32, 4); x.fillStyle = '#9aa0a6'; x.fillRect(16, 80, 120, 90); x.fillStyle = '#56585e'; for (let c = 0; c < 2; c++) for (let l = 0; l < 22; l++) { const xx = c ? 146 : 16, yy = c || l > 9 ? 84 + l * 10 : 180 + l * 10; if (yy > h - 14) continue; x.fillRect(xx + (c ? 0 : 0), yy, c ? 94 : 120, 4); } x.fillStyle = '#a8322f'; x.fillRect(16, 72, 50, 3); });
      SX.news = piece((() => { const g = new THREE.Group(); for (const sx of [-1, 1]) { mesh(box(0.008, 0.2, 0.008), metal, g, sx * 0.125, 0.1, -0.03); mesh(box(0.008, 0.11, 0.008), metal, g, sx * 0.125, 0.055, 0.03); } const pm = keep(roleM('folk', 0xffffff, 0.9, { map: newsTex })); SX.newsP = []; for (const [y, z] of [[0.065, 0.035], [0.15, -0.012]]) { const lip = mesh(box(0.26, 0.008, 0.012), metal, g, 0, y - 0.035, z + 0.03); for (const x of [-0.085, 0, 0.085]) { const p = joint(g, x, y, z); const m = mesh(box(0.074, 0.093, 0.004), pm, p, 0, 0, 0); p.rotation.x = -0.32; SX.newsP.push(p); } lip.rotation.x = 0; } pickBox('folk', g, 0.27, 0.2, 0.08, 0, 0.1, 0); return g; })(), 0.04, -0.19, false);
      // 杂志架：两层，六本彩色封面
      const covers = [['#b8322f', '#f3d36b'], ['#2f5f8a', '#f2efe6'], ['#2f6a4a', '#f2c94c'], ['#e0a23a', '#1e1e22'], ['#6a3f7a', '#f2efe6'], ['#c9563a', '#2f4f6f']].map(([a, b], i) => keep(roleM('folk', 0xffffff, 0.6, { map: canvasTex(128, 168, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; x.font = 'bold 30px Georgia, serif'; x.textAlign = 'center'; x.fillText(['LIFE', 'TIME', 'NATURE', 'SPORT', 'ART', 'TRAVEL'][i], w / 2, 34); x.globalAlpha = 0.85; x.beginPath(); x.arc(w / 2, 100, 30 + (i % 3) * 4, 0, 7); x.fill(); x.globalAlpha = 1; x.fillRect(14, 146, w - 28, 6); }) })));
      SX.mags = piece((() => { const g = new THREE.Group(); mesh(box(0.2, 0.24, 0.01), wood, g, 0, 0.12, -0.03); SX.magP = []; [[0.06, 0.012], [0.155, -0.004]].forEach(([y, z], r) => { mesh(box(0.2, 0.01, 0.04), wood, g, 0, y - 0.045, z + 0.01); for (let c = 0; c < 3; c++) { const p = joint(g, -0.062 + c * 0.062, y, z); const m = mesh(box(0.056, 0.074, 0.004), covers[r * 3 + c], p, 0, 0, 0); p.rotation.x = -0.2; SX.magP.push(p); } }); pickBox('folk', g, 0.2, 0.24, 0.06, 0, 0.12, 0); return g; })(), 0.32, -0.08, false); SX.mags.g.rotation.y = -0.45;
      // 孩子（you）和他手里的书
      SX.kid = modernKid(); ACT.bal.mats.push(...SX.kid.mats); pickBox('bal', SX.kid.root, 0.1, 0.26, 0.1, 0, 0.13, 0); SX.all.push(SX.kid);
      SX.kidBook = joint(SX.kid.spine, 0, 0.255 * 0.25, 0.16 * 0.25); { const cv = roleM('folk', 0xa8322f, 0.7); for (const s of [-1, 1]) { const p = joint(SX.kidBook, 0, 0, 0); p.rotation.z = s * 0.28; mesh(box(0.034, 0.002, 0.046), keep(roleM('folk', 0xffffff, 0.8, { map: kidPageTex(s) })), p, s * 0.017, 0.002, 0); mesh(box(0.035, 0.002, 0.047), cv, p, s * 0.017, 0, 0); } SX.kidBook.rotation.x = 0.75; }
      // 一卷纸（papermaking）：从左往右在三样东西脚下铺开
      SX.bigG = joint(TH, -0.42, 0.0035, -0.15); SX.bigG.visible = false;
      { const geo = new THREE.PlaneGeometry(0.84, 0.3, 1, 1); geo.rotateX(-Math.PI / 2); geo.translate(0.42, 0, 0); const pm = roleM('chopin', 0xf7f0de, 0.92, { side: THREE.DoubleSide }); SX.bigSheet = new THREE.Mesh(geo, pm); SX.bigSheet.receiveShadow = true; SX.bigSheet.raycast = () => {}; SX.bigSheet.userData.noFrame = true; SX.bigG.add(SX.bigSheet); SX.roll = mesh(cyl(0.02, 0.02, 0.305, 20), roleM('chopin', 0xefe5cc, 0.9), SX.bigG, 0, 0.02, 0); SX.roll.rotation.x = Math.PI / 2; pickBox('chopin', SX.bigG, 0.84, 0.02, 0.3, 0.42, 0.01, 0); }
      // 一页页纸（information）飞出去
      { const tex = canvasTex(64, 80, (x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a6460'; for (let l = 0; l < 7; l++) x.fillRect(8, 10 + l * 9, l === 0 ? 30 : 48, 3); }), N = 34, im = new THREE.InstancedMesh(box(0.032, 0.0012, 0.04), roleM('folk', 0xffffff, 0.9, { map: tex }), N); im.raycast = () => {}; im.userData.noFrame = true; im.frustumCulled = false; im.visible = false; TH.add(im); SX.info = { im, N, a: [], b: [] };
        for (let i = 0; i < N; i++) { SX.info.a.push(new V3(-0.38 + ((i * 37) % 76) / 100, 0.01, -0.28 + ((i * 53) % 26) / 100)); SX.info.b.push(new V3(-0.42 + ((i * 29) % 84) / 100, 0.12 + ((i * 41) % 28) / 100, -0.31)); } }
      // 后面立起来的城市（our modern world）：楼和一格格的窗（窗一个 InstancedMesh，会亮）
      SX.sky = piece((() => { const g = new THREE.Group(), bm = roleM('bal', 0xd6dbe2, 0.8), B = [[-0.4, 0.11, 0.2], [-0.27, 0.12, 0.34], [-0.13, 0.1, 0.24], [0.0, 0.13, 0.4], [0.14, 0.1, 0.27], [0.27, 0.12, 0.33], [0.4, 0.11, 0.21]]; const wins = []; B.forEach(([x, w, h]) => { mesh(box(w, h, 0.07), bm, g, x, h / 2, 0); mesh(box(w + 0.008, 0.01, 0.078), bm, g, x, h, 0); for (let r = 0; r < Math.floor((h - 0.03) / 0.034); r++) for (let c = 0; c < Math.floor(w / 0.028); c++) wins.push([x - w / 2 + 0.014 + c * (w / Math.floor(w / 0.028)) + (w / Math.floor(w / 0.028) - 0.028) / 2, 0.03 + r * 0.034, 0.036]); }); mesh(cyl(0.002, 0.002, 0.07, 5), bm, g, 0, 0.435, 0);
        const wm = new THREE.MeshStandardMaterial({ color: 0x5f6b7a, roughness: 0.4, emissive: 0xffd28a, emissiveIntensity: 0 }); wm.userData.base = wm.color.clone(); const im = new THREE.InstancedMesh(box(0.016, 0.02, 0.002), wm, wins.length); const m4 = new THREE.Matrix4(); wins.forEach((p, i) => { m4.makeTranslation(p[0], p[1], p[2]); im.setMatrixAt(i, m4); }); im.raycast = () => {}; im.userData.noFrame = true; im.userData.noOutline = true; g.add(im); SX.winM = wm; pickBox('bal', g, 0.92, 0.4, 0.08, 0, 0.2, 0); return g; })(), 0, -0.335, false);
    };
    // ════ 第 2 段：古代的六种书写材料
    const buildP2 = () => {
      const ink = 'rgba(40,26,18,0.95)';
      SX.room2 = piece((() => { const g = new THREE.Group(), plaster = farM(envM(0xebe4d4, 0.85, { map: loadTex('wall', 2, 1) })), post = envM(0x5a2e24, 0.6); floorSlab(g, envM(0xffffff, 0.9, { map: brickTex('#b9b4a8', '#8f8a80', 6) }));
        mesh(box(0.98, 0.24, 0.02), plaster, g, 0, 0.12, -0.36); for (const x of [-0.48, -0.16, 0.16, 0.48]) mesh(box(0.026, 0.24, 0.03), post, g, x, 0.12, -0.345); mesh(box(0.98, 0.026, 0.036), post, g, 0, 0.24, -0.345); mesh(box(0.98, 0.02, 0.03), post, g, 0, 0.01, -0.345);
        const lat = canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#efe6cf'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5a2e24'; x.lineWidth = 7; x.strokeRect(4, 4, w - 8, h - 8); x.lineWidth = 4; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo((i * w) / 8, 0); x.lineTo((i * w) / 8, h); x.stroke(); } for (let j = 1; j < 5; j++) { x.beginPath(); x.moveTo(0, (j * h) / 5); x.lineTo(w, (j * h) / 5); x.stroke(); } });
        mesh(box(0.22, 0.11, 0.008), envM(0xffffff, 0.8, { map: lat }), g, 0, 0.14, -0.346); return g; })(), 0, 0, false);
      const stand = () => { const g = new THREE.Group(), wd = envM(0x4a2e22, 0.6); mesh(box(0.13, 0.012, 0.09), wd, g, 0, 0.034, 0); for (const [x, z] of [[-0.055, -0.035], [0.055, -0.035], [-0.055, 0.035], [0.055, 0.035]]) mesh(box(0.012, 0.028, 0.012), wd, g, x, 0.014, z); return g; };
      SX.dec2 = []; const D = SX.dec2;
      const objs = {
        bone: () => { const g = new THREE.Group(), s = new THREE.Shape(); [[-0.012, 0], [0.012, 0], [0.018, 0.018], [0.048, 0.062], [0.057, 0.098], [0.043, 0.113], [0.0, 0.118], [-0.035, 0.113], [-0.053, 0.09], [-0.031, 0.04], [-0.018, 0.018]].forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath();
          const b = joint(g, 0, 0.006, 0); b.rotation.x = -0.32; mesh(new THREE.ExtrudeGeometry(s, { depth: 0.007, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2 }), roleM('folk', 0xeadcb8, 0.65), b, 0, 0, -0.0035);
          const dm = decal(b, new THREE.PlaneGeometry(0.066, 0.07), hanTex(132, 140, 4, 4, { ink, k: 0.7, gap: 3, after: (x) => { x.strokeStyle = 'rgba(60,40,26,.8)'; x.lineWidth = 2.5; for (const [a, c] of [[20, 30], [70, 96], [104, 50]]) { x.beginPath(); x.moveTo(a, c); x.lineTo(a + 14, c + 2); x.moveTo(a + 7, c); x.lineTo(a + 6, c - 14); x.stroke(); } } }), D); dm.position.set(0, 0.07, 0.0071);          // 甲骨上刻的字和占卜烧出来的“卜”形裂纹
          const pr = mesh(cyl(0.004, 0.004, 0.05, 6), envM(0x4a2e22, 0.6), g, 0, 0.022, -0.026); pr.rotation.x = 0.9; mesh(box(0.06, 0.008, 0.02), envM(0x4a2e22, 0.6), g, 0, 0.004, 0.0); return g; },          // 斜靠着一根小支架
        bronze: () => { const g = new THREE.Group(), bm = roleM('folk', 0x7f7a4c, 0.42, { metalness: 0.35 });
          mesh(lathe([[0.001, 0.05], [0.03, 0.051], [0.046, 0.06], [0.052, 0.08], [0.052, 0.104], [0.057, 0.108], [0.057, 0.113], [0.047, 0.113], [0.045, 0.106], [0.001, 0.106]], 28), bm, g);
          for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + Math.PI / 3; const l = mesh(cyl(0.0055, 0.008, 0.056, 8), bm, g, Math.sin(a) * 0.032, 0.028, Math.cos(a) * 0.032); l.rotation.set(Math.cos(a) * 0.12, 0, -Math.sin(a) * 0.12); }          // 三条柱子腿
          for (const sx of [-1, 1]) { const e = joint(g, sx * 0.04, 0.113, 0); for (const dx of [-0.011, 0.011]) mesh(box(0.0045, 0.028, 0.0045), bm, e, dx, 0.014, 0); mesh(box(0.027, 0.0045, 0.0045), bm, e, 0, 0.028, 0); }          // 两只立耳
          const dm = decal(g, new THREE.CylinderGeometry(0.053, 0.053, 0.03, 16, 1, true, -0.65, 1.3), hanTex(200, 70, 6, 2, { ink: 'rgba(30,26,14,0.95)', k: 0.7 }), D); dm.position.y = 0.088; return g; },          // 青铜鼎：三条腿、两只耳，腹上铸着铭文
        stone: () => { const g = new THREE.Group(), sm = roleM('folk', 0xa8a39a, 0.92), s = new THREE.Shape(); s.moveTo(-0.036, 0); s.lineTo(0.036, 0); s.lineTo(0.036, 0.11); s.absarc(0, 0.11, 0.036, 0, Math.PI, false); s.closePath();
          mesh(box(0.09, 0.02, 0.042), sm, g, 0, 0.01, 0); const geo = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 1, curveSegments: 16 }); geo.translate(0, 0, -0.011); mesh(geo, sm, g, 0, 0.02, 0);
          const dm = decal(g, new THREE.PlaneGeometry(0.056, 0.1), hanTex(112, 200, 4, 7, { ink: 'rgba(40,36,32,0.9)', k: 0.74 }), D); dm.position.set(0, 0.085, 0.0135); return g; },          // 石碑：圆头、底座，刻满了字
        wood: () => { const g = new THREE.Group(), wm = roleM('folk', 0xc49a60, 0.75); mesh(box(0.13, 0.016, 0.032), envM(0x4a2e22, 0.6), g, 0, 0.008, 0);
          [-0.043, 0, 0.043].forEach((x, i) => { const b = joint(g, x, 0.012, 0); b.rotation.set(-0.1, (i - 1) * -0.18, (i - 1) * -0.06); mesh(box(0.038, 0.11, 0.005), wm, b, 0, 0.055, 0); const dm = decal(b, new THREE.PlaneGeometry(0.028, 0.094), hanTex(56, 188, 2, 8, { ink, k: 0.78, seed: i * 9 }), D); dm.position.set(0, 0.056, 0.0028); }); return g; },          // 三块木牍
        bamboo: () => { const g = new THREE.Group(), N = 22, tex = canvasTex(352, 176, (x, w, h) => { for (let i = 0; i < N; i++) { x.fillStyle = i % 3 ? '#cdb877' : '#c2ad6a'; x.fillRect((i * w) / N, 0, w / N - 2, h); x.fillStyle = 'rgba(80,60,30,.5)'; x.fillRect(((i + 1) * w) / N - 2, 0, 2, h); } x.fillStyle = '#6a4a2a'; x.fillRect(0, h * 0.2, w, 4); x.fillRect(0, h * 0.78, w, 4); });
          const geo = new THREE.PlaneGeometry(0.13, 0.115, 26, 1), pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), th = x / 0.1; pa.setX(i, Math.sin(th) * 0.1); pa.setZ(i, (1 - Math.cos(th)) * -0.1 + Math.sin(x * 160) * 0.0012); } geo.computeVertexNormals(); geo.translate(0, 0.0575, 0);
          const sm = roleM('folk', 0xffffff, 0.8, { map: tex, side: THREE.DoubleSide }); keep(sm); mesh(geo, sm, g, 0.01, 0.002, 0.02); const rl = mesh(cyl(0.015, 0.015, 0.115, 16), roleM('folk', 0xbfa865, 0.8), g, 0.01 - Math.sin(0.65) * 0.1 - 0.012, 0.0595, 0.02 - (1 - Math.cos(0.65)) * 0.1);
          const dm = decal(g, geo.clone(), hanTex(352, 176, N, 6, { ink, k: 0.86 }), D); dm.position.set(0.01, 0.002, 0.0205); return g; },          // 一卷竹简：一根根竹片用两道绳子编起来，展开一半
        silk: () => { const g = new THREE.Group(), wd = envM(0x4a2e22, 0.6), tex = canvasTex(220, 210, (x, w, h) => { x.fillStyle = '#f3ecdb'; x.fillRect(0, 0, w, h); x.strokeStyle = '#b3262c'; x.lineWidth = 3; x.strokeRect(8, 8, w - 16, h - 16); x.lineWidth = 1.5; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(8 + (i * (w - 16)) / 8, 8); x.lineTo(8 + (i * (w - 16)) / 8, h - 8); x.stroke(); } });          // 帛：米白的绢，朱红的界栏
          for (const sx of [-1, 1]) mesh(cyl(0.0035, 0.0045, 0.165, 6), wd, g, sx * 0.064, 0.0825, -0.01); mesh(box(0.15, 0.008, 0.03), wd, g, 0, 0.004, -0.01); const bar = mesh(cyl(0.004, 0.004, 0.14, 8), wd, g, 0, 0.162, -0.01); bar.rotation.z = Math.PI / 2;
          const geo = new THREE.PlaneGeometry(0.11, 0.104, 8, 6), pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 60) * 0.0025 + (0.052 - pa.getY(i)) * 0.06); geo.computeVertexNormals(); geo.translate(0, 0.106, -0.006);
          mesh(geo, keep(roleM('folk', 0xffffff, 0.7, { map: tex, side: THREE.DoubleSide })), g); const rod = mesh(cyl(0.0045, 0.0045, 0.12, 8), roleM('folk', 0xe8dfc8, 0.7), g, 0, 0.053, 0.0); rod.rotation.z = Math.PI / 2;
          const dm = decal(g, geo.clone(), hanTex(220, 210, 8, 7, { ink: 'rgba(30,22,18,0.95)', k: 0.62 }), D); dm.position.z = 0.0008; return g; },          // 帛书：挂在小架子上
      };
      const row = [['bone', -0.39, -0.03], ['bronze', -0.235, -0.11], ['stone', -0.078, -0.145], ['wood', 0.078, -0.145], ['bamboo', 0.235, -0.11], ['silk', 0.39, -0.03]];
      SX.mat2 = {}; row.forEach(([k, x, z], i) => { const g = new THREE.Group(); g.add(stand()); const o = objs[k](); o.position.y = 0.04; g.add(o); g.scale.setScalar(1.22); pickBox('folk', g, 0.13, 0.17, 0.1, 0, 0.09, 0); const P = piece(g, x, z, false); P.s = 1.22; g.rotation.y = -x * 0.7; SX.mat2[k] = { P, o, x, z }; });
      // 西汉的麻纸，和一丛麻（jute）
      SX.jute = piece((() => { const g = new THREE.Group(), st = roleM('chopin', 0x8a8a52, 0.8), lf = roleM('chopin', 0x6c9a48, 0.8), fl = roleM('chopin', 0xe8c23a, 0.6); mesh(new THREE.SphereGeometry(0.045, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), envM(0x6a5038, 0.95), g).scale.set(1, 0.25, 1);
        for (let i = 0; i < 6; i++) { const a = i * 1.05, r = 0.012 + (i % 2) * 0.012, h = 0.17 + ((i * 7) % 5) * 0.012, s = joint(g, Math.cos(a) * r, 0, Math.sin(a) * r); s.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); mesh(cyl(0.0022, 0.0034, h, 6), st, s, 0, h / 2, 0); for (let k = 0; k < 5; k++) { const lj = joint(s, 0, h - 0.012 - k * 0.03, 0); lj.rotation.set(0.75, a + k * 2.4, 0); const l = mesh(new THREE.SphereGeometry(0.012, 8, 6), lf, lj, 0, 0, 0.02); l.scale.set(0.8, 0.18, 1.8); } for (let k = 0; k < 3; k++) mesh(new THREE.SphereGeometry(0.0045, 6, 5), fl, s, Math.sin(k * 2.1) * 0.007, h + 0.004, Math.cos(k * 2.1) * 0.007); }          // 叶子长在秆上，顶上开小黄花（黄麻）
        pickBox('chopin', g, 0.1, 0.22, 0.1, 0, 0.11, 0); return g; })(), -0.07, 0.17, false);
      SX.early = piece((() => { const g = new THREE.Group(), tex = canvasTex(160, 200, (x, w, h) => { x.clearRect(0, 0, w, h); x.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, rx = w * 0.46 + Math.sin(i * 2.7) * 4, ry = h * 0.46 + Math.cos(i * 3.1) * 4; const c = Math.cos(a), sn = Math.sin(a), q = 1 / Math.max(Math.abs(c), Math.abs(sn)), px = w / 2 + c * q * rx, py = h / 2 + sn * q * ry; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.fillStyle = '#d9c9a2'; x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(120,96,60,.45)'; x.lineWidth = 1.4; for (let i = 0; i < 160; i++) { const px = (i * 61) % w, py = (i * 37) % h, a = i * 0.7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * 14, py + Math.sin(a) * 14); x.stroke(); } x.fillStyle = 'rgba(110,84,50,.25)'; for (let i = 0; i < 18; i++) { x.beginPath(); x.arc((i * 47) % w, (i * 71) % h, 5 + (i % 3) * 3, 0, 7); x.fill(); } x.restore(); });          // 粗糙的麻纸：毛边、一缕缕纤维、深浅不匀
        mesh(box(0.11, 0.03, 0.08), envM(0x4a2e22, 0.6), g, 0, 0.015, 0); const p = joint(g, 0, 0.03, -0.02); p.rotation.x = -0.75; const m = mesh(new THREE.PlaneGeometry(0.11, 0.135), roleM('chopin', 0xffffff, 0.95, { map: tex, alphaTest: 0.5, side: THREE.DoubleSide }), p, 0, 0.066, 0.0); keep(m.material); SX.earlyM = m; const pr = mesh(box(0.1, 0.004, 0.004), envM(0x4a2e22, 0.6), g, 0, 0.034, 0.032); pickBox('chopin', g, 0.11, 0.1, 0.1, 0, 0.05, 0); return g; })(), 0.08, 0.16, false);
      SX.fib = new THREE.Group(); TH.add(SX.fib); SX.fib.visible = false;
      const strandGeo = box(0.028, 0.0013, 0.0013), strandMat = roleM('chopin', 0xe8d9a8, 0.8);
      for (let i = 0; i < 22; i++) mesh(strandGeo, strandMat, SX.fib);
      // 书吏和他抱着的一大捆竹简；堆成小山的竹简；一串串铜钱
      SX.scribe = hanFig(0.31, { robe: 0x6b5a46, trim: 0xe9e1cf, belt: 0x3a2e24, cap: 'scarf' }); SX.all.push(SX.scribe); pickBox('bal', SX.scribe.root, 0.12, 0.31, 0.12, 0, 0.15, 0);
      const bunM = roleM('folk', 0xc9b36e, 0.8); SX.carry = joint(SX.scribe.spine, 0, 0.15 * 0.31, 0.12 * 0.31); for (const [x, y] of [[-0.035, 0], [0, 0], [0.035, 0], [-0.017, 0.028], [0.017, 0.028]]) { const c = mesh(cyl(0.017, 0.017, 0.1, 12), bunM, SX.carry, x, y, 0); c.rotation.x = Math.PI / 2; }
      { const N = 14, im = new THREE.InstancedMesh(cyl(0.018, 0.018, 0.1, 12), bunM, N); im.castShadow = true; im.raycast = () => {}; im.userData.noFrame = true; const g = joint(TH, -0.37, 0, 0.11); g.add(im); g.visible = false; pickBox('folk', g, 0.18, 0.13, 0.1, 0, 0.06, 0); SX.heap = { g, im, list: [] }; let i = 0; [5, 4, 3, 2].forEach((n, r) => { for (let c = 0; c < n; c++, i++) SX.heap.list.push(new V3((c - (n - 1) / 2) * 0.037, 0.018 + r * 0.032, 0)); }); }
      { const N = 20, cm = roleM('folk', 0x9a7a3e, 0.4, { metalness: 0.5 }), im = new THREE.InstancedMesh(cyl(0.012, 0.012, 0.0045, 16), cm, N); im.castShadow = true; im.raycast = () => {}; im.userData.noFrame = true; const g = joint(TH, 0.36, 0, 0.11); g.scale.setScalar(1.35); g.add(im); g.visible = false; SX.coins = { g, im, list: [] }; const red = M(0xb3262c, 0.7); red.userData.inkFg = true; ENV.push(red); [[-0.03, 0.0, 6], [0.0, 0.025, 8], [0.032, -0.006, 6]].forEach(([x, z, n]) => { for (let k = 0; k < n; k++) SX.coins.list.push(new V3(x, 0.0025 + k * 0.0048, z)); mesh(cyl(0.0014, 0.0014, n * 0.0048 + 0.02, 5), red, g, x, (n * 0.0048 + 0.02) / 2, z); mesh(new THREE.SphereGeometry(0.004, 8, 6), red, g, x, n * 0.0048 + 0.021, z); }); pickBox('folk', g, 0.1, 0.06, 0.06, 0, 0.03, 0); }          // 汉代的五铢钱，用红绳穿成一串串
    };
    // ════ 第 3、4 段：宫里的作坊
    const latTex = canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#efe4c8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6e2622'; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((i * w) / 4, 0); x.lineTo((i * w) / 4, h); x.stroke(); } x.lineWidth = 2.5; for (let i = 0; i < 4; i++) { for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo((i * w) / 4 + (k * w) / 16, 8); x.lineTo((i * w) / 4 + (k * w) / 16, h * 0.62); x.stroke(); } for (let k = 1; k < 6; k++) { x.beginPath(); x.moveTo((i * w) / 4, (k * h * 0.62) / 6); x.lineTo(((i + 1) * w) / 4, (k * h * 0.62) / 6); x.stroke(); } } x.lineWidth = 5; x.beginPath(); x.moveTo(0, h * 0.64); x.lineTo(w, h * 0.64); x.stroke(); });          // 宫殿的格扇门
    const buildP3 = () => {
      SX.yard = piece((() => { const g = new THREE.Group(); floorSlab(g, envM(0xffffff, 0.9, { map: brickTex('#c6bfb2', '#9a948a', 7) })); return g; })(), 0, 0, false);
      SX.hall = piece((() => { const g = new THREE.Group(), stone = envM(0xd9d3c6, 0.85, { map: loadTex('wall', 1.4, 0.4) }), red = envM(0xa3282b, 0.6), beam = envM(0x6e2622, 0.6), roofM = envM(0x4f535b, 0.7), W = 0.54, D = 0.15, B = 0.035, Hc = 0.18, Y = B + Hc;
        mesh(box(W, B, D), stone, g, 0, B / 2, 0); for (let i = 0; i < 2; i++) mesh(box(0.14, 0.0175, 0.022), stone, g, 0, 0.0088 + i * 0.0175, D / 2 + 0.022 - i * 0.022);
        mesh(box(W - 0.05, Hc, 0.012), envM(0xffffff, 0.8, { map: latTex }), g, 0, B + Hc / 2, -0.012); for (let i = 0; i < 5; i++) mesh(cyl(0.0095, 0.0105, Hc, 10), red, g, -0.22 + i * 0.11, B + Hc / 2, 0.045);
        mesh(box(W - 0.01, 0.03, 0.12), beam, g, 0, Y + 0.015, 0.0); const rg = new THREE.CylinderGeometry(0.55, 1, 1, 4, 1); rg.rotateY(Math.PI / 4); const rf = mesh(rg, roofM, g, 0, Y + 0.03 + 0.045, 0); rf.scale.set(0.31 * 1.414, 0.09, 0.135 * 1.414);
        mesh(box(0.35, 0.018, 0.022), roofM, g, 0, Y + 0.03 + 0.098, 0); for (const sx of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(0.01, 0.04, 6), roofM, g, sx * 0.178, Y + 0.03 + 0.112, 0); h.rotation.z = -sx * 0.5; for (const sz of [-1, 1]) { const c = mesh(new THREE.ConeGeometry(0.009, 0.05, 6), roofM, g, sx * 0.305, Y + 0.036, sz * 0.13); c.rotation.set(sz * 0.9, 0, -sx * 0.9); } }          // 庑殿顶：四面坡、正脊两头的鸱尾、四个翘起来的檐角
        pickBox('bal', g, W, 0.36, D, 0, 0.18, 0); return g; })(), -0.16, -0.285, false);
      SX.throne = piece((() => { const g = new THREE.Group(), lac = envM(0x241a18, 0.45), red = envM(0xa8282e, 0.6); mesh(box(0.15, 0.03, 0.15), lac, g, 0, 0.015, 0); mesh(box(0.155, 0.006, 0.155), red, g, 0, 0.031, 0); mesh(box(0.012, 0.19, 0.18), lac, g, -0.082, 0.095, 0); mesh(box(0.014, 0.16, 0.15), red, g, -0.081, 0.1, 0); mesh(box(0.016, 0.14, 0.13), lac, g, -0.08, 0.1, 0); return g; })(), -0.36, 0.02, false);          // 皇帝的座：黑漆的榻，后面一面朱红镶边的屏风
      SX.emp = hanFig(0.32, { robe: 0x1d1b22, trim: 0xb3262c, belt: 0xc9a24a, cap: 'crown', seated: true, lapM: (() => { const m = M(0xa3282b, 0.75); m.userData.inkFg = true; m.side = THREE.DoubleSide; return m; })() }); SX.emp.mats.push(SX.emp.hips.children.at(-1).material); ACT.bal.mats.push(...SX.emp.mats); SX.all.push(SX.emp); pickBox('bal', SX.emp.root, 0.14, 0.28, 0.14, 0, 0.18, 0);          // 皇帝：玄衣纁裳（黑上衣、红下裳），头戴冕
      SX.emp.baseY = 0.034 - 0.3 * 0.32; SX.emp.arms = 'lap';
      SX.cai = hanFig(0.33, { robe: 0x283044, trim: 0xefe9dd, belt: 0xa8282e, cap: 'official' }); ACT.bal.mats.push(...SX.cai.mats); SX.all.push(SX.cai); pickBox('bal', SX.cai.root, 0.12, 0.33, 0.12, 0, 0.16, 0);          // 蔡伦：深蓝的官袍、黑冠（宦官，不留胡子）
      SX.caiSheet = joint(SX.cai.spine, 0, 0.28 * 0.33, 0.16 * 0.33); SX.caiSheet.visible = false; { const m = roleM('chopin', 0xfbf6e8, 0.9, { side: THREE.DoubleSide }), geo = new THREE.PlaneGeometry(0.075, 0.095, 8, 8); SX.caiSheetGeo = geo; SX.caiSheetP0 = Float32Array.from(geo.attributes.position.array); const sheet = mesh(geo, m, SX.caiSheet); sheet.rotation.x = -0.25; sheet.raycast = THREE.Mesh.prototype.raycast;
        const hits = sheetHits(SX.caiSheet, 0.075, 0.095, 6, 8);
        hits.rotation.copy(sheet.rotation); decal(SX.caiSheet, geo, hanTex(150, 190, 4, 5, { ink: 'rgba(30,22,18,0.95)', k: 0.7 }), (SX.dec4 = [])).rotation.x = -0.25; }          // 蔡伦手上的那张纸（会弯、会飘起来、字写得上去）
      // 工作台（蔡伦站在后面）、三张试做的纸、一小堆竹简
      SX.bench = piece((() => { const g = new THREE.Group(), wd = envM(0x7a5236, 0.7); mesh(box(0.28, 0.014, 0.1), wd, g, 0, 0.092, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(box(0.014, 0.086, 0.014), wd, g, sx * 0.125, 0.043, sz * 0.038); mesh(box(0.27, 0.01, 0.01), wd, g, 0, 0.03, 0.038);
        const bm = envM(0xc9b36e, 0.8); for (const [x, y] of [[0.1, 0], [0.12, 0], [0.11, 0.022]]) { const c = mesh(cyl(0.011, 0.011, 0.07, 10), bm, g, x, 0.11 + y, -0.01); c.rotation.x = Math.PI / 2; }
        const t1 = canvasTex(64, 80, (x, w, h) => { x.fillStyle = '#8f8576'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(60,50,40,.5)'; for (let i = 0; i < 40; i++) { x.beginPath(); x.arc((i * 23) % w, (i * 31) % h, 2 + (i % 4), 0, 7); x.fill(); } }), t2 = canvasTex(64, 80, (x, w, h) => { x.fillStyle = '#cbbf9e'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a2e22'; x.lineWidth = 2; x.beginPath(); x.moveTo(10, 0); x.lineTo(30, 30); x.lineTo(22, 50); x.lineTo(44, 80); x.moveTo(30, 30); x.lineTo(60, 38); x.stroke(); });
        SX.trials = [[0x9a9080, t1], [0xffffff, t2], [0x5e4a36, null]].map(([c, tx], i) => { const p = joint(g, -0.09 + i * 0.075, 0.099, 0.012); const m = M(c, 0.9, tx ? { map: tx } : {}); m.userData.inkFg = true; ENV.push(m); const geo = new THREE.BoxGeometry(0.062, i === 2 ? 0.012 : 0.003, 0.074, 4, 1, 4); if (i === 0) { const pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) if (pa.getY(k) > 0) pa.setY(k, pa.getY(k) + Math.abs(Math.sin(pa.getX(k) * 90) * Math.cos(pa.getZ(k) * 70)) * 0.006); geo.computeVertexNormals(); } const s = mesh(geo, m, p, 0, 0.02, 0); s.rotation.x = 1.1; p.scale.setScalar(0.001); p.visible = false; return { p, s, m, c0: m.userData.base.clone() }; });          // 坑坑洼洼的、一碰就裂的、又厚又黑的
        pickBox('folk', g, 0.28, 0.12, 0.1, 0, 0.06, 0); return g; })(), 0.24, 0.16, false);
      // 树（树皮剥下来）和树皮做的衣服
      const barkTex = canvasTex(128, 256, (x, w, h) => { x.fillStyle = '#7a5a3e'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(40,28,18,.7)'; x.lineWidth = 3; for (let i = 0; i < 16; i++) { x.beginPath(); let px = (i * 37) % w; x.moveTo(px, 0); for (let y = 0; y < h; y += 16) { px += Math.sin(i + y * 0.1) * 4; x.lineTo(px, y); } x.stroke(); } });
      SX.barkM = roleM('folk', 0xffffff, 0.95, { map: barkTex });
      SX.tree = piece((() => { const g = new THREE.Group(), lf = [fgM(0x5f8a44, 0.85), fgM(0x76a052, 0.85), fgM(0x4e7a38, 0.85)]; mesh(lathe([[0.032, 0], [0.026, 0.08], [0.021, 0.2], [0.015, 0.3], [0, 0.31]], 12), SX.barkM, g);
        [[0, 0.36, 0, 0.11], [-0.075, 0.31, 0.02, 0.08], [0.075, 0.32, -0.02, 0.085], [0.02, 0.44, 0.0, 0.085]].forEach(([x, y, z, r], i) => { const geo = new THREE.SphereGeometry(r, 16, 12), p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const f = 1 + 0.12 * Math.sin(p.getX(k) * 61 + i) * Math.sin(p.getY(k) * 53); p.setXYZ(k, p.getX(k) * f, p.getY(k) * f * 0.85, p.getZ(k) * f); } geo.computeVertexNormals(); mesh(geo, lf[i % 3], g, x, y, z); });
        SX.peel = joint(g, 0, 0.21, 0.004); const st = mesh(new THREE.CylinderGeometry(0.0255, 0.029, 0.13, 10, 1, true, -0.8, 1.6), SX.barkM, SX.peel, 0, -0.065, 0); SX.barkM.side = THREE.DoubleSide; const inner = mesh(new THREE.CylinderGeometry(0.0235, 0.0265, 0.13, 10, 1, true, -0.8, 1.6), fgM(0xf0dfb8, 0.9), g, 0, 0.145, 0);          // 剥开的那一块树皮，底下露出浅色的木头
        pickBox('folk', g, 0.08, 0.3, 0.08, 0, 0.15, 0); return g; })(), 0.4, -0.2, false);
      SX.robe = piece((() => { const g = new THREE.Group(), wd = envM(0x5a3a26, 0.7), cm = roleM('folk', 0x8a6a48, 0.95, { map: barkTex, side: THREE.DoubleSide }); for (const sx of [-1, 1]) mesh(cyl(0.004, 0.005, 0.22, 6), wd, g, sx * 0.07, 0.11, 0); const bar = mesh(cyl(0.004, 0.004, 0.17, 6), wd, g, 0, 0.215, 0); bar.rotation.z = Math.PI / 2; mesh(box(0.06, 0.012, 0.03), wd, g, -0.07, 0.006, 0); mesh(box(0.06, 0.012, 0.03), wd, g, 0.07, 0.006, 0);
        const body = mesh(lathe([[0.02, 0.2], [0.032, 0.17], [0.036, 0.1], [0.05, 0.04], [0.054, 0.03]], 14), cm, g, 0, 0.0, 0); SX.garment = body; body.scale.z = 0.35; const sl = mesh(box(0.15, 0.03, 0.012), cm, g, 0, 0.195, 0); SX.sleeves = sl; sl.rotation.z = 0; pickBox('folk', g, 0.16, 0.22, 0.04, 0, 0.11, 0); return g; })(), 0.4, 0.0, false); SX.robe.g.rotation.y = -0.7;          // 架子上挂着一件树皮布的衣服
      // 三筐料：树皮、麻、旧布
      SX.baskets = piece((() => { const g = new THREE.Group(), weave = canvasTex(128, 32, (x, w, h) => { x.fillStyle = '#b48a52'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,46,24,.7)'; x.lineWidth = 2; for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * 8, 0); x.lineTo(i * 8 + 4, h); x.stroke(); } for (let j = 0; j < 4; j++) { x.beginPath(); x.moveTo(0, j * 8 + 4); x.lineTo(w, j * 8 + 4); x.stroke(); } }, [3, 1]), bm = envM(0xffffff, 0.9, { map: weave, side: THREE.DoubleSide }), bgeo = lathe([[0.022, 0], [0.032, 0.008], [0.036, 0.04], [0.034, 0.042], [0.03, 0.01], [0.02, 0.004]], 18);
        SX.fill3 = []; const plant = roleM('folk', 0x7c9a4e, 0.8), rag = [roleM('folk', 0x6f86a0, 0.95), roleM('folk', 0xd8cfbd, 0.95), roleM('folk', 0x9a5a48, 0.95)];
        [-0.085, 0, 0.085].forEach((x, i) => { const b = joint(g, x, 0.099, 0.0); mesh(bgeo, bm, b); const f = joint(b, 0, 0.03, 0); SX.fill3.push(f);
          if (i === 0) for (let k = 0; k < 4; k++) { const s = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 8, 1, true, k, 1.2), SX.barkM, f, Math.sin(k * 2) * 0.008, 0.012 + k * 0.004, Math.cos(k * 2) * 0.008); s.rotation.set(1.3, k, 0.4); }          // 一卷卷树皮
          else if (i === 1) for (let k = 0; k < 9; k++) { const s = mesh(cyl(0.0018, 0.0022, 0.07, 5), plant, f, Math.sin(k * 1.7) * 0.012, 0.03, Math.cos(k * 1.7) * 0.01); s.rotation.set(Math.cos(k) * 0.3, 0, Math.sin(k * 1.7) * 0.35); }          // 一把麻秆
          else for (let k = 0; k < 4; k++) { const s = mesh(new THREE.SphereGeometry(0.02, 10, 8), rag[k % 3], f, Math.sin(k * 2.3) * 0.012, 0.008 + k * 0.005, Math.cos(k * 2.3) * 0.01); s.scale.set(1.1, 0.45, 0.9); s.rotation.y = k; } });          // 几块旧布
        pickBox('folk', g, 0.26, 0.06, 0.08, 0, 0.12, 0); return g; })(), 0.24, 0.16, false);
      SX.idea = joint(TH, 0.04, 0.29, 0.12); SX.idea.visible = false; { const m = new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffd27a, emissiveIntensity: 0.6, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }); m.userData.base = m.color.clone(); SX.ideaM = m; const tile = new THREE.PlaneGeometry(0.025, 0.03125);
        for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
          const face = mesh(tile, m, SX.idea, (x - 1.5) * 0.025, (y - 1.5) * 0.03125, 0);
          face.userData.noOutline = true; face.renderOrder = 24;
        } const fr = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(0.1, 0.125)), new THREE.LineBasicMaterial({ color: 0xc9902a, transparent: true, opacity: 0, toneMapped: false })); fr.raycast = () => {}; fr.renderOrder = 25; SX.idea.add(fr); SX.ideaF = fr; SX.ideaText = decal(SX.idea, new THREE.PlaneGeometry(0.084, 0.11), hanTex(168, 220, 4, 5, { ink: 'rgba(120,80,20,0.9)', k: 0.7 }), (SX.decIdea = [])); SX.ideaText.position.z = 0.001; SX.ideaGlow = glowSp(0xffd27a); SX.ideaGlow.scale.setScalar(0.22); SX.idea.add(SX.ideaGlow); pickBox('chopin', SX.idea, 0.1, 0.125, 0.02, 0, 0, 0); }          // 还没做出来的那张纸：一张亮着的、虚线框的纸
    };
    const ST4 = { pot: [-0.33, -0.21, 1.3, 0], block: [-0.11, -0.23, 1.35, 0], vat: [0.1, -0.22, 1.3, 0], screen: [0.3, -0.2, 1.3, -0.3], dryer: [-0.37, 0.07, 1.05, 0.55], press: [0.02, 0.09, 1.3, 0] };          // 第 4 段各站的位置、放大多少、朝向：后排灶 → 石砧 → 水缸 → 竹帘，前排晾板、压石
    const at4 = (k, x = 0, y = 0, z = 0) => toTH(SX[k].g, x, y, z);
    const st4 = (k, g) => { const [x, z, sc, ry] = ST4[k]; const P = piece(g, x, z, false); P.s = sc; g.rotation.y = ry; return P; };
    const buildP4 = () => {
      const iron = fgM(0x2f2c29, 0.5), stoneM = envM(0x8e8a84, 0.9), wd = fgM(0x7a5236, 0.7), darkW = fgM(0x4a3020, 0.7);
      // 灶：一圈石头、柴、火苗、一口大锅（水、气泡、蒸汽）、一根搅的长棍
      SX.pot = st4('pot', (() => { const g = new THREE.Group(); for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; const s = mesh(new THREE.DodecahedronGeometry(0.022, 0), stoneM, g, Math.cos(a) * 0.07, 0.016, Math.sin(a) * 0.07); s.scale.set(1, 0.75, 1); s.rotation.set(i, i * 2, 0); }
        for (let i = 0; i < 3; i++) { const l = mesh(cyl(0.007, 0.007, 0.1, 7), darkW, g, 0, 0.012, 0); l.rotation.set(Math.PI / 2, 0, 0); l.rotation.y = (i * Math.PI) / 3; l.rotation.order = 'YXZ'; }
        SX.flames = []; const fm = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.92, toneMapped: false }), fm2 = new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.95, toneMapped: false }); for (let i = 0; i < 7; i++) { const a = i * 0.9, r = i ? 0.03 : 0; const f = new THREE.Mesh(new THREE.ConeGeometry(i % 2 ? 0.012 : 0.017, 0.05, 8), i % 2 ? fm2 : fm); f.position.set(Math.cos(a) * r, 0.03, Math.sin(a) * r); f.userData.noOutline = true; f.userData.noFrame = true; f.raycast = () => {}; g.add(f); SX.flames.push(f); }
        const pg = joint(g, 0, 0.04, 0); mesh(lathe([[0.001, 0], [0.04, 0.004], [0.068, 0.025], [0.078, 0.06], [0.076, 0.085], [0.082, 0.09], [0.08, 0.094], [0.07, 0.088], [0.072, 0.06], [0.062, 0.03], [0.035, 0.012], [0.001, 0.01]], 28), iron, pg);
        SX.water = mesh(new THREE.CircleGeometry(0.069, 28), roleM('folk', 0x8aa3b4, 0.25), pg, 0, 0.07, 0); SX.water.rotation.x = -Math.PI / 2;
        SX.paddle = joint(pg, 0, 0.07, 0); const pd = mesh(cyl(0.004, 0.004, 0.16, 6), darkW, SX.paddle, 0.022, 0.055, 0); pd.rotation.z = -0.36;
        SX.bub = []; const bm = M(0xdfe8ee, 0.3); bm.userData.inkFg = true; for (let i = 0; i < 10; i++) { const b = mesh(new THREE.SphereGeometry(0.007, 8, 6), bm, pg, Math.cos(i * 2.4) * 0.04 * ((i % 3) / 2 + 0.3), 0.072, Math.sin(i * 2.4) * 0.04 * ((i % 3) / 2 + 0.3)); b.visible = false; SX.bub.push(b); }
        SX.steam = []; for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xf2f4f6, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); s.userData.noFrame = true; s.raycast = () => {}; s.renderOrder = 22; pg.add(s); SX.steam.push(s); }
        pickBox('folk', g, 0.18, 0.14, 0.18, 0, 0.07, 0); return g; })());
      // 石砧、木杵、刀
      SX.block = st4('block', (() => { const g = new THREE.Group(); mesh(box(0.13, 0.075, 0.09), fgM(0x8e8a84, 0.9), g, 0, 0.0375, 0); mesh(cyl(0.05, 0.055, 0.006, 20), fgM(0xa8a39a, 0.9), g, 0, 0.078, 0);
        SX.pestle = joint(g, -0.048, 0.078, 0); mesh(cyl(0.007, 0.007, 0.11, 8), wd, SX.pestle, 0, 0.09, 0); mesh(cyl(0.017, 0.015, 0.04, 12), wd, SX.pestle, 0, 0.02, 0);          // 木杵
        SX.knife = joint(g, 0.03, 0.08, 0); const bl = M(0xc8ccd2, 0.25, { metalness: 0.7 }); bl.userData.inkFg = true; ENV.push(bl); mesh(box(0.06, 0.04, 0.0025), bl, SX.knife, 0, 0.02, 0); mesh(box(0.035, 0.009, 0.007), darkW, SX.knife, 0.045, 0.034, 0); SX.knife.visible = false;          // 刀
        pickBox('folk', g, 0.14, 0.08, 0.1, 0, 0.04, 0); return g; })());
      // 料块（this material）：从锅里跳到砧上，砸扁、切碎、落进水缸
      SX.lump = joint(TH, 0, 0, 0); SX.lump.visible = false; { const geo = new THREE.SphereGeometry(0.031, 14, 10), pa = geo.attributes.position; for (let k = 0; k < pa.count; k++) { const f = 1 + 0.15 * Math.sin(pa.getX(k) * 180) * Math.sin(pa.getY(k) * 140 + 1); pa.setXYZ(k, pa.getX(k) * f, pa.getY(k) * f, pa.getZ(k) * f); } geo.computeVertexNormals(); SX.pulpM = roleM('folk', 0xb6a37e, 0.9); SX.lumpM = mesh(geo, SX.pulpM, SX.lump); SX.bits = []; for (let i = 0; i < 6; i++) { const b = mesh(box(0.02, 0.013, 0.02), SX.pulpM, TH, 0, 0, 0); b.visible = false; SX.bits.push(b); } pickBox('folk', SX.lump, 0.05, 0.04, 0.05, 0, 0, 0); }
      SX.fly = []; for (let i = 0; i < 3; i++) { const f = joint(TH, 0, 0, 0); f.visible = false; SX.fly.push(f); }          // 三筐料飞进锅里时的替身
      // 水缸、瓢
      SX.vat = st4('vat', (() => { const g = new THREE.Group(); mesh(lathe([[0.001, 0], [0.07, 0], [0.078, 0.05], [0.082, 0.095], [0.074, 0.095], [0.07, 0.05], [0.064, 0.008], [0.001, 0.008]], 28), wd, g); for (const y of [0.02, 0.075]) mesh(new THREE.TorusGeometry(0.076 + y * 0.08, 0.003, 6, 32), darkW, g, 0, y, 0).rotation.x = Math.PI / 2;
        SX.vatW = mesh(new THREE.CircleGeometry(0.072, 28), roleM('folk', 0x8aa3b4, 0.25), g, 0, 0.06, 0); SX.vatW.rotation.x = -Math.PI / 2; SX.vatWM = SX.vatW.material;
        SX.ladle = joint(g, 0, 0.12, 0); mesh(new THREE.SphereGeometry(0.022, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), darkW, SX.ladle, 0, 0, 0).material.side = THREE.DoubleSide; const h = mesh(cyl(0.003, 0.003, 0.1, 6), darkW, SX.ladle, -0.05, 0.022, 0); h.rotation.z = 1.2;          // 瓢：半个葫芦，一根长柄
        pickBox('folk', g, 0.17, 0.1, 0.17, 0, 0.05, 0); return g; })());
      // 竹帘：木框、一根根竹条，架在接水的木槽上；帘上留下的一层纤维
      SX.screen = st4('screen', (() => { const g = new THREE.Group(); mesh(box(0.15, 0.05, 0.11), darkW, g, 0, 0.025, 0); mesh(box(0.13, 0.004, 0.09), roleM('folk', 0x8aa3b4, 0.3), g, 0, 0.046, 0);
        const fr = joint(g, 0, 0.062, 0); SX.frame = fr; const bam = roleM('folk', 0xc9b36e, 0.7); for (const sz of [-1, 1]) mesh(box(0.15, 0.008, 0.01), wd, fr, 0, 0, sz * 0.05); for (const sx of [-1, 1]) mesh(box(0.01, 0.008, 0.11), wd, fr, sx * 0.07, 0, 0); const im = new THREE.InstancedMesh(cyl(0.0018, 0.0018, 0.13, 5), bam, 18); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)); for (let i = 0; i < 18; i++) { m4.compose(new V3(0, 0, -0.045 + i * 0.0053), q, new V3(1, 1, 1)); im.setMatrixAt(i, m4); } im.raycast = () => {}; im.userData.noFrame = true; fr.add(im);
        SX.screenParts = [...fr.children]; SX.fibre = mesh(box(0.128, 0.004, 0.092), roleM('folk', 0xf0ebdf, 0.95), fr, 0, 0.004, 0); SX.fibre.scale.set(1, 0.001, 1); SX.fibre.visible = false; SX.fibreM = SX.fibre.material; SX.fibre.raycast = THREE.Mesh.prototype.raycast;
        pickBox('folk', g, 0.16, 0.08, 0.12, 0, 0.04, 0); return g; })());
      SX.stream = new THREE.Mesh(cyl(0.004, 0.006, 1, 8, true), fgM(0xdfe9ef, 0.35, { transparent: true, opacity: 0.82 })); SX.stream.userData.noOutline = true; SX.stream.userData.noFrame = true; SX.stream.raycast = () => {}; SX.stream.visible = false; TH.add(SX.stream);
      SX.drips = []; for (let i = 0; i < 8; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.003, 6, 4), SX.stream.material); d.userData.noOutline = true; d.raycast = () => {}; d.visible = false; TH.add(d); SX.drips.push(d); }
      // 晾板、压石；成形的一叠纸
      SX.dryer = st4('dryer', (() => { const g = new THREE.Group(); mesh(box(0.17, 0.15, 0.012), envM(0xd9cdb4, 0.85), g, 0, 0.1, 0); for (const sx of [-1, 1]) { mesh(box(0.012, 0.18, 0.016), wd, g, sx * 0.09, 0.09, 0); mesh(box(0.012, 0.01, 0.07), wd, g, sx * 0.09, 0.005, 0); } mesh(box(0.19, 0.012, 0.018), wd, g, 0, 0.18, 0);
        SX.wet = []; for (let i = 0; i < 2; i++) { const m = roleM('folk', 0x9aa2a8, 0.6, { transparent: true, opacity: 0.85 }); const s = mesh(box(0.07, 0.09, 0.002), m, g, -0.038 + i * 0.076, 0.1, 0.008); s.visible = false; SX.wet.push(s); }
        SX.wisps = []; for (let i = 0; i < 4; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); s.userData.noFrame = true; s.raycast = () => {}; s.renderOrder = 22; g.add(s); SX.wisps.push(s); }
        pickBox('folk', g, 0.19, 0.19, 0.03, 0, 0.09, 0); return g; })());
      SX.press = st4('press', (() => { const g = new THREE.Group(); mesh(box(0.11, 0.02, 0.085), wd, g, 0, 0.01, 0); SX.stack = joint(g, 0, 0.02, 0); SX.stackM = roleM('chopin', 0xf6efdd, 0.9); SX.stackMesh = mesh(box(0.08, 0.03, 0.065), SX.stackM, SX.stack, 0, 0.015, 0);
        SX.pboard = joint(g, 0, 0.11, 0); mesh(box(0.1, 0.012, 0.08), wd, SX.pboard, 0, 0, 0); const st = mesh(new THREE.DodecahedronGeometry(0.035, 1), stoneM, SX.pboard, 0, 0.034, 0); st.scale.set(1.2, 0.75, 1);          // 压板上一块大石头
        pickBox('chopin', g, 0.11, 0.06, 0.09, 0, 0.03, 0); return g; })());
      SX.C1 = new V3(0.125, 0, 0.12); SX.coin1 = joint(TH, SX.C1.x, 0, SX.C1.z); SX.coin1.scale.setScalar(1.3); SX.coin1.visible = false; { const cm = roleM('folk', 0x9a7a3e, 0.4, { metalness: 0.5 }), c = mesh(cyl(0.013, 0.013, 0.005, 20), cm, SX.coin1, 0, 0.0025, 0); const sq = mesh(box(0.007, 0.0055, 0.007), M(0x2a2420, 0.8), SX.coin1, 0, 0.0028, 0); }          // 一枚铜钱（cheap）
      SX.flyF = mesh(box(0.1, 0.004, 0.075), M(0xc9d0d4, 0.8), TH, 0, 0, 0); SX.flyF.material.userData.inkFg = true; SX.flyF.visible = false;          // 揭下来飞向晾板的那层纤维
      // 两个作坊里的人（everyone’s surprise）
      SX.workers = [hanFig(0.3, { robe: 0x6e604e, trim: 0xe6dccb, belt: 0x3a2e24, cap: 'scarf' }), hanFig(0.29, { robe: 0x55606a, trim: 0xe6dccb, belt: 0x3a2e24, cap: 'scarf' })]; SX.workers.forEach((P) => { ACT.bal.mats.push(...P.mats); SX.all.push(P); pickBox('bal', P.root, 0.12, 0.3, 0.12, 0, 0.15, 0); });
    };
    // ════ 第 5 段：地图
    const LON = (lon) => -0.45 + ((lon + 10) / 150) * 0.9, LAT = (lat) => 0.3 - ((lat - 10) / 50) * 0.6;
    const mapTex = () => canvasTex(1024, 776, (x, w, h) => {          // 旧纸地图：欧亚大陆和北非（北在后、西在左），淡淡的水彩海
      const P = (lon, lat) => [((LON(lon) + 0.49) / 0.98) * w, ((LAT(lat) + 0.37) / 0.74) * h];
      const gr = x.createRadialGradient(w / 2, h / 2, w * 0.1, w / 2, h / 2, w * 0.6); gr.addColorStop(0, '#b4cad8'); gr.addColorStop(1, '#93aec0'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.strokeStyle = 'rgba(80,110,130,.18)'; x.lineWidth = 1.5; for (let y = 0; y < h; y += 10) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
      const land = [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [5, 58], [10, 59], [12, 56], [20, 55], [22, 59], [30, 60], [60, 66], [100, 66], [140, 66], [142, 58], [138, 55], [135, 48], [132, 43], [129, 41], [129, 35], [126, 35], [126, 39], [122, 40], [121, 37], [119, 35], [122, 31], [121, 28], [117, 24], [111, 21], [108, 21], [106, 18], [109, 12], [106, 9], [101, 13], [100, 8], [104, 1], [99, 7], [98, 16], [94, 17], [92, 22], [87, 21], [80, 15], [77, 8], [73, 17], [72, 22], [67, 24], [57, 25], [56, 27], [51, 25], [50, 29], [48, 30], [57, 23], [59, 22], [55, 17], [45, 13], [43, 13], [38, 21], [34, 28], [33, 27], [37, 18], [43, 11], [51, 11], [50, 9], [45, 5], [42, 2], [40, -4], [-10, -4]];
      const shape = (pts) => { x.beginPath(); pts.forEach(([a, b], i) => { const [px, py] = P(a, b); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.closePath(); };
      shape(land); x.fillStyle = '#eedcae'; x.fill(); x.save(); x.clip(); for (let i = 0; i < 7000; i++) { x.fillStyle = `rgba(${120 + ((i * 37) % 50)},${90 + ((i * 53) % 40)},50,${0.03 + ((i * 17) % 10) * 0.005})`; x.fillRect((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 3), 1 + ((i >> 2) % 2)); } x.restore();
      x.fillStyle = '#a9c2d2'; shape([[-6, 36], [0, 38], [3, 43], [9, 44], [12, 44], [16, 38], [15, 41], [18, 40], [20, 39], [23, 37], [26, 40], [28, 41], [36, 36], [35, 32], [30, 31], [20, 32], [10, 37], [-6, 35]]); x.fill(); shape([[27, 41], [41, 41], [40, 45], [34, 46], [30, 46]]); x.fill(); shape([[47, 37], [54, 37], [53, 42], [51, 46], [47, 45]]); x.fill();          // 地中海、黑海、里海
      x.fillStyle = '#ead9b0'; shape([[130, 31], [134, 34], [140, 35], [142, 40], [141, 43], [139, 38], [135, 35], [131, 34]]); x.fill(); shape([[-6, 50], [-5, 53], [-3, 58], [0, 53], [1, 51]]); x.fill();          // 日本、大不列颠
      x.strokeStyle = 'rgba(64,46,30,.75)'; x.lineWidth = 2.6; x.lineJoin = 'round'; shape(land); x.stroke();
      x.strokeStyle = 'rgba(84,62,40,0.35)'; x.lineWidth = 1.5; for (const [a, b] of [[80, 32], [85, 30], [90, 29], [75, 36], [70, 37], [95, 31]]) { const [px, py] = P(a, b); x.beginPath(); x.moveTo(px - 10, py + 6); x.lineTo(px, py - 8); x.lineTo(px + 10, py + 6); x.stroke(); }          // 喜马拉雅、帕米尔的小山记号
      x.fillStyle = 'rgba(70,50,32,.72)'; x.font = 'italic 600 26px Georgia, serif'; x.textAlign = 'center'; for (const [t, a, b] of [['CHINA', 106, 26], ['EUROPE', 18, 49], ['ARAB LANDS', 42, 24], ['KOREA', 127, 43.5], ['JAPAN', 138, 31], ['VIETNAM', 104, 15]]) { const [px, py] = P(a, b); x.fillText(t, px, py); }
      x.strokeStyle = 'rgba(120,86,44,.6)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
    });
    const buildP5 = () => {
      SX.map5 = piece((() => { const g = new THREE.Group(); floorSlab(g, keep(fgM(0xffffff, 0.92, { map: mapTex() }))); return g; })(), 0, 0, false);
      const red = envM(0xa3282b, 0.6), roofM = envM(0x4f535b, 0.7), white = envM(0xe9e4d8, 0.85), stone = envM(0xd9d0bc, 0.85);
      const pav = (s) => { const g = new THREE.Group(), b = roleM('bal', 0xd9d0bc, 0.85), r = roleM('bal', 0xa3282b, 0.6), rf = roleM('bal', 0x4f535b, 0.7); mesh(box(0.1, 0.014, 0.07), b, g, 0, 0.007, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(cyl(0.004, 0.004, 0.05, 6), r, g, sx * 0.035, 0.039, sz * 0.022); mesh(box(0.07, 0.044, 0.042), r, g, 0, 0.036, 0); const rg = new THREE.CylinderGeometry(0.5, 1, 1, 4, 1); rg.rotateY(Math.PI / 4); const a = mesh(rg, rf, g, 0, 0.078, 0); a.scale.set(0.068 * 1.414, 0.03, 0.05 * 1.414); mesh(box(0.06, 0.03, 0.035), r, g, 0, 0.105, 0); const c = mesh(rg, rf, g, 0, 0.13, 0); c.scale.set(0.052 * 1.414, 0.028, 0.038 * 1.414); g.scale.setScalar(s); return g; };          // 两层檐的楼阁
      const hut = (s) => { const g = new THREE.Group(), b = roleM('bal', 0xe2d8c2, 0.85), rf = roleM('bal', 0x5c4a3a, 0.8); mesh(box(0.05, 0.03, 0.035), b, g, 0, 0.015, 0); const rg = new THREE.CylinderGeometry(0.4, 1, 1, 4, 1); rg.rotateY(Math.PI / 4); const r = mesh(rg, rf, g, 0, 0.042, 0); r.scale.set(0.038 * 1.414, 0.024, 0.03 * 1.414); g.scale.setScalar(s); return g; };
      const dome = (s) => { const g = new THREE.Group(), b = roleM('bal', 0xe6dcc4, 0.85), d = roleM('bal', 0x4f7f8a, 0.5); mesh(box(0.07, 0.04, 0.06), b, g, 0, 0.02, 0); mesh(cyl(0.022, 0.024, 0.012, 16), b, g, 0, 0.046, 0); const dm = mesh(new THREE.SphereGeometry(0.024, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), d, g, 0, 0.052, 0); dm.scale.y = 1.25; mesh(new THREE.ConeGeometry(0.003, 0.02, 6), d, g, 0, 0.09, 0); mesh(cyl(0.006, 0.007, 0.1, 10), b, g, 0.05, 0.05, -0.01); mesh(new THREE.ConeGeometry(0.008, 0.02, 10), d, g, 0.05, 0.11, -0.01); g.scale.setScalar(s); return g; };          // 圆顶和一座宣礼塔
      const church = (s) => { const g = new THREE.Group(), b = roleM('bal', 0xd8d2c4, 0.85), rf = roleM('bal', 0x5d6670, 0.7); mesh(box(0.06, 0.04, 0.08), b, g, 0.01, 0.02, -0.01); const rg = new THREE.CylinderGeometry(0.5, 0.5, 1, 3, 1); rg.rotateX(Math.PI / 2); rg.rotateY(Math.PI / 2); const r = mesh(rg, rf, g, 0.01, 0.05, -0.01); r.scale.set(0.07, 0.04, 0.06); mesh(box(0.032, 0.09, 0.032), b, g, -0.025, 0.045, 0.02); mesh(new THREE.ConeGeometry(0.024, 0.06, 4), rf, g, -0.025, 0.12, 0.02).rotation.y = Math.PI / 4; g.scale.setScalar(s); return g; };          // 尖塔的教堂
      SX.lm = {}; for (const [k, fn, lon, lat, s] of [['china', pav, 110, 33, 0.85], ['korea', hut, 127, 39, 0.85], ['japan', hut, 137, 35, 0.85], ['arab', dome, 44, 33, 1.0], ['europe', church, 0, 41, 1.0]]) { const g = fn(s); pickBox('bal', g, 0.1, 0.12, 0.08, 0, 0.06, 0); SX.lm[k] = piece(g, LON(lon), LAT(lat), false); g.rotation.y = 0.1; }
      // 书卷一下子堆高（Chinese culture）
      { const N = 16, im = new THREE.InstancedMesh(cyl(0.007, 0.007, 0.05, 8), roleM('bal', 0xd9c79a, 0.8), N); im.castShadow = true; im.raycast = () => {}; im.userData.noFrame = true; const g = joint(TH, LON(112) + 0.085, 0, LAT(34) + 0.05); g.add(im); g.visible = false; SX.scr = { g, im, list: [] }; let i = 0; [5, 4, 4, 3].forEach((n, r) => { for (let c = 0; c < n; c++, i++) SX.scr.list.push(new V3((c - (n - 1) / 2) * 0.0145, 0.007 + r * 0.0125, 0)); }); }
      // 红线：纸走过的路（中国 → 撒马尔罕 → 巴格达 → 北非 → 西班牙），和去邻国的三条短线
      const mk = (pts) => new THREE.CatmullRomCurve3(pts.map(([lon, lat]) => new V3(LON(lon), 0, LAT(lat))));
      SX.route = mk([[112, 34], [100, 37], [85, 40], [67, 40], [55, 37], [44, 33], [32, 31], [18, 33], [5, 36], [0, 39]]); SX.nbR = [mk([[112, 34], [118, 38], [124, 40], [127, 39]]), mk([[112, 34], [122, 32], [130, 33], [137, 35]])];
      const ribbon = (cv, N, half) => { const pos = [], uv = [], idx = []; for (let i = 0; i <= N; i++) { const u = i / N, p = cv.getPointAt(u), tg = cv.getTangentAt(u), l = Math.hypot(tg.x, tg.z) || 1, nx = -tg.z / l, nz = tg.x / l; pos.push(p.x + nx * half, 0.0035, p.z + nz * half, p.x - nx * half, 0.0035, p.z - nz * half); uv.push(u * cv.getLength() * 60, 0, u * cv.getLength() * 60, 1); } for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
      const dash = canvasTex(64, 16, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#b3262c'; x.fillRect(0, 2, w * 0.6, h - 4); }, [1, 1]); const rm = new THREE.MeshBasicMaterial({ map: dash, transparent: true, toneMapped: false, depthWrite: false }); rm.userData.inkKeepTextures = true;
      SX.rib = [SX.route, ...SX.nbR].map((cv, i) => { const m = new THREE.Mesh(ribbon(cv, i ? 40 : 140, i ? 0.0035 : 0.005), rm); m.userData.noOutline = true; m.userData.noFrame = true; m.raycast = () => {}; m.renderOrder = 4; m.visible = false; TH.add(m); return { m, n: i ? 40 : 140 }; });
      { const tex = canvasTex(64, 80, (x, w, h) => { x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.fillStyle = '#6a6460'; for (let l = 0; l < 6; l++) x.fillRect(10, 12 + l * 10, 44, 3); }), N = 12, im = new THREE.InstancedMesh(box(0.034, 0.0015, 0.042), roleM('chopin', 0xffffff, 0.9, { map: tex }), N); im.castShadow = true; im.raycast = () => {}; im.userData.noFrame = true; im.frustumCulled = false; im.visible = false; TH.add(im); im.userData.noOutline = true; SX.trav = { im, N }; pickBox('chopin', SX.lm.china.g, 0.08, 0.04, 0.06, 0, 0.16, 0); }          // 一页页纸沿着路飞
      // 印版、一张印好的纸、一摞摞书、亮起来的光
      SX.printG = piece((() => { const g = new THREE.Group(); mesh(box(0.13, 0.04, 0.09), fgM(0x6a4630, 0.7), g, 0, 0.02, 0); SX.prSheet = mesh(box(0.07, 0.002, 0.09), roleM('chopin', 0xfbf6e8, 0.9), g, 0.0, 0.041, 0); SX.prInk = decal(g, new THREE.PlaneGeometry(0.06, 0.08), hanTex(120, 160, 4, 5, { ink: 'rgba(28,20,16,0.95)', k: 0.7 }), (SX.dec5 = [])); SX.prInk.rotation.x = -Math.PI / 2; SX.prInk.position.set(0, 0.0425, 0);
        SX.blockP = joint(g, 0, 0.14, 0); mesh(box(0.065, 0.025, 0.085), roleM('folk', 0x8a5a3a, 0.75), SX.blockP, 0, 0, 0); mesh(box(0.06, 0.004, 0.08), roleM('folk', 0xa8282e, 0.6), SX.blockP, 0, -0.0145, 0); mesh(cyl(0.008, 0.008, 0.03, 10), roleM('folk', 0x5a3a26, 0.7), SX.blockP, 0, 0.026, 0);          // 雕版：底面刷了红墨
        pickBox('folk', g, 0.13, 0.17, 0.09, 0, 0.08, 0); return g; })(), -0.3, 0.17, false);
      { const N = 72; const g = joint(TH, 0.025, 0, 0.12); g.visible = false; const pal = [0xa8322f, 0x2f4f6f, 0xd9c79a, 0x3e5e46, 0x7a4a3a, 0xf0e6cf, 0x4a4a62, 0xb7862e]; SX.bk = { g, items: [], list: [] }; for (let i = 0; i < N; i++) { const st = i % 6, lv = Math.floor(i / 6), w = 0.056 + ((i * 7) % 3) * 0.005, d = 0.042 + ((i * 3) % 3) * 0.004; SX.bk.list.push({ p: new V3([-0.13, -0.075, -0.02, 0.035, 0.09, 0.145][st] + Math.sin(i * 1.3) * 0.003, 0.005 + lv * 0.0102, [0.01, -0.025, 0.02, -0.015, 0.012, -0.02][st]), ry: Math.sin(i * 2.1) * 0.15 }); const book = mesh(box(w, 0.0095, d), roleM('folk', pal[(i * 5) % pal.length], 0.75), g); book.userData.noFrame = true; SX.bk.items.push(book); } pickBox('folk', g, 0.34, 0.13, 0.1, 0.0, 0.065, 0); SX.know = glowSp(0xffd890, 0.9); SX.know.position.set(0.0, 0.12, 0); SX.know.scale.setScalar(0.5); g.add(SX.know); }          // 六摞书，一本本落在地图上
    };
    const buildMore = () => {
      frameBox('stage', -0.02, 0.23, 0.0, 0.8, 0.41, 0.85, TH); frameBox('stageC', -0.02, 0.21, 0.09, 0.8, 0.45, 1.03, TH);          // 五段共用的取景
      // 五段已有木地板、砖地或地图。点介词变灰后，通用圆台不能和它们共面重绘。
      OBJ.ground.layers.disableAll();
      buildP1(); buildP2(); buildP3(); buildP4(); buildP5();
      SX.garment.raycast = SX.sleeves.raycast = SX.peel.children[0].raycast = THREE.Mesh.prototype.raycast;
      const treeMeshes = SX.tree.g.children.filter(o => o !== SX.peel && o.isMesh && !o.userData.pick);
      SX.treeParts = [...treeMeshes.filter(o => o.geometry.type === 'SphereGeometry'), ...treeMeshes.filter(o => o.geometry.type !== 'SphereGeometry')];
      SX.water.raycast = THREE.Mesh.prototype.raycast;
      SX.dec2Meshes = [];
      for (const { o } of Object.values(SX.mat2)) o.traverse(m => {
        if (SX.dec2.includes(m.material)) SX.dec2Meshes.push(m);
      });
      setFace(SX.kid, 'smile'); setFace(SX.cai, 'neutral'); setFace(SX.emp, 'neutral'); setFace(SX.scribe, 'sad');
      for (const P of SX.all) { P.arms = P.arms || 'idle'; P.root.position.y = P.baseY || 0; }
    };
    const PIECE_LIST = () => PIECES;
    const sxReset = () => {          // 从头读：这一课的东西都收起来
      for (const P of SX.all) { P.root.visible = false; P.root.scale.setScalar(1); P.sxPop = null; P.sxWalk = null; P.sxYaw = null; P.arms = P === SX.emp ? 'lap' : 'idle'; P.spine.rotation.set(0, 0, 0); P.neck.rotation.set(0, 0, 0); P.head.rotation.set(0, 0, 0); }
      SX.wordPose = null; SX.pops.clear(); SX.walks.length = 0; for (const k in T) delete T[k]; for (const k in V) { delete V[k]; delete VT[k]; delete VR[k]; }
      SX.bigG.visible = false; SX.info.im.visible = false; SX.fib.visible = false; SX.heap.g.visible = false; SX.coins.g.visible = false; SX.idea.visible = false; SX.lump.visible = false; SX.bits.forEach((b) => { b.visible = false; }); SX.fly.forEach((f) => { f.visible = false; f.clear(); }); SX.stream.visible = false; SX.drips.forEach((d) => { d.visible = false; }); SX.coin1.visible = false;
      SX.rib.forEach((r) => { r.m.visible = false; }); SX.trav.im.visible = false; SX.scr.g.visible = false; SX.bk.g.visible = false; SX.caiSheet.visible = false; SX.kidBook.visible = true; SX.carry.visible = true; SX.kid.lookUp = 0;
      SX.trials.forEach((t) => { t.s.rotation.set(1.1, 0, 0); t.s.scale.set(1, 1, 1); t.p.position.y = 0.099; t.p.visible = false; t.p.scale.setScalar(0.001); t.m.userData.base.copy(t.c0); }); SX.fill3.forEach((f) => { f.scale.setScalar(1); }); SX.fibre.visible = false; SX.wet.forEach((s) => { s.visible = false; }); SX.knife.visible = false;
      for (const m of [...SX.dec2, ...SX.dec4, ...SX.decIdea, ...SX.dec5]) m.opacity = 0;
      setFace(SX.kid, 'smile'); setFace(SX.cai, 'neutral'); setFace(SX.emp, 'neutral'); setFace(SX.scribe, 'sad'); SX.workers.forEach((P) => setFace(P, 'neutral'));
    };
    const KEEP = { p1: [], p2: [], p3: [], p4: ['yard', 'cai', 'bench', 'baskets'], p5: [] };
    const sceneTo = (key) => {          // 换段：世界不清空——上一段用不着的沉回书里、人一个个淡出去，这一段要的留着
      const kp = new Set(KEEP[key] || []), pk = new Set([...(kp.has('yard') ? [SX.yard] : []), ...(kp.has('bench') ? [SX.bench, SX.baskets] : [])]);
      PIECES.forEach((P, i) => { if (!pk.has(P) && P.to > 0) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      { let n = 0; for (const F of SX.all) if (!(kp.has('cai') && F === SX.cai)) { if (F.root.visible) popOut(F, Math.min(0.3, 0.035 * n++)); else popOut(F); } }          // 人一个接一个退场
      for (const k in T) delete T[k]; for (const k in VT) { VT[k] = 0; VR[k] = 3; }          // 上一段的动作都收掉（换段再读一遍时从头来）
      SX.info.im.visible = false; SX.fib.visible = false; SX.trav.im.visible = false; SX.rib.forEach((r) => { r.m.visible = false; }); SX.caiSheet.visible = false;
      SX.lump.visible = false; SX.bits.forEach((b) => { b.visible = false; }); SX.stream.visible = false; SX.flyF.visible = false; SX.drips.forEach((d) => { d.visible = false; }); SX.coin1.visible = false; SX.fly.forEach((f) => { f.visible = false; });
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const fol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));          // 聚光灯跟着这个点
    const look = (key, fn, o) => { focus(key, o); SP.follow = fol(fn || (() => new V3(0, 0.15, 0))); };          // 光照着谁：focus 管明暗，fn 给出光落在哪儿
    const head = (P, up = 0.06) => toTH(P.head, 0, up, 0);
    const onStage = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; };
    const allDim0 = () => { for (const k of MAIN) ACT[k].dimTo = 0; };
    const PX = {
      p1: {
        anchors: {
          chopin: () => (vv('big') > 0.3 ? new V3(-0.05, 0.2, -0.07) : new V3(0, 0.3, -0.15)),
          folk: (t) => (/news/.test(t || '') ? new V3(0.04, 0.3, -0.19) : /maga/.test(t || '') ? new V3(0.3, 0.33, -0.08) : /info/.test(t || '') ? new V3(0, 0.36, -0.12) : new V3(-0.27, 0.38, -0.15)),
          bal: (t) => (/world/.test(t || '') ? new V3(0.0, 0.5, -0.33) : head(SX.kid, 0.1)),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.room1, 0); rise(SX.shelf, 0.25); rise(SX.news, 0.4); rise(SX.mags, 0.55); for (const k of ['books', 'news', 'mag']) { V[k] = 1; set(k, 1, 3); } SX.kidBook.visible = true; SX.kid.lookUp = 0; place(SX.kid, 0.12, 0.19, -0.25); popIn(SX.kid, 0.6); SX.kid.arms = 'hold'; setFace(SX.kid, 'smile'); look('bal', () => head(SX.kid, -0.1), { ang: 0.2, I: 0.5 }); allDim0(); } },          // 今天的读书角：书架、报架、杂志架，一个捧着书的孩子
          { at: 2, run: () => { SX.kid.neck.rotation.y = 0; setFace(SX.kid, 'listen'); } },          // imagine：他抬起头想
          { at: 6, run: () => { look('folk', () => new V3(-0.27, 0.15, -0.2), { ang: 0.22, I: 0.6 }); } },
          { at: 7, run: () => { SP.follow = fol(() => new V3(0.04, 0.1, -0.24)); } },
          { at: 9, run: () => { SP.follow = fol(() => new V3(0.31, 0.12, -0.12)); } },
          { at: 9, run: () => { set('books', 0, 7); go('emptyN', 0.4); go('emptyM', 0.22); go('kidBook', 0.3); } },          // a world without …：书一本本缩回去、报纸和杂志一份份没了，孩子手里的书也没了
          { at: 10, run: () => { setFace(SX.kid, 'surprise'); SX.kid.arms = 'wide'; allDim0(); SP.Ito = 0.3; } },
          { at: 14, run: () => { SX.bigG.visible = true; V.big = 0; set('big', 1, 1.1); look('chopin', () => new V3(0, 0.02, -0.2), { ang: 0.3, I: 0.7 }); } },          // depend on one invention—papermaking：一卷纸在三样东西脚下铺开
          { at: 17, run: () => { set('books', 1, 1.2); go('backN', 0.4); go('backM', 0.6); go('kidBack', 1.0); auto2('chopin', 'papermaking'); setFace(SX.kid, 'joy'); } },          // 它们又从纸上长回来
          { at: 18, run: () => { SX.kid.arms = 'hold'; setFace(SX.kid, 'smile'); allDim0(); } },
          { at: 27, run: () => { rise(SX.sky, 0); SX.info.im.visible = true; go('info', 0.3); look('folk', () => new V3(0, 0.2, -0.25), { ang: 0.4, I: 0.5 }); } },          // the rapid spread of information：一页页纸从大纸上飞出去
          { at: 31, run: () => { auto2('folk', 'information'); } },
          { at: 33, run: () => { set('win', 1, 0.9); look('bal', () => new V3(0, 0.25, -0.33), { ang: 0.4, I: 0.5 }); } },          // shaped our modern world：纸飞进城里，窗一扇扇亮起来
          { at: 35, run: () => { auto2('bal', 'our modern world'); setFace(SX.kid, 'joy'); SX.kid.lookUp = 1; } },
        ],
        tableau: [() => { RIM.folk.to = 0.4; }, () => { RIM.chopin.to = 0.45; }, () => { RIM.bal.to = 0.35; RIM.folk.to = 0.3; }],
      },
      p2: {
        anchors: {
          folk: (t) => { const k = /bone/.test(t || '') ? 'bone' : /bronze/.test(t || '') ? 'bronze' : /stone/.test(t || '') ? 'stone' : /wood/.test(t || '') ? 'wood' : /bamboo/.test(t || '') ? 'bamboo' : /silk/.test(t || '') ? 'silk' : null; if (k) { const o = SX.mat2[k]; return new V3(o.x, 0.3, o.z); } return new V3(0, 0.36, -0.12); },
          chopin: (t) => (/jute/.test(t || '') ? new V3(-0.07, 0.32, 0.17) : new V3(0.08, 0.24, 0.16)),
          bal: () => head(SX.scribe, 0.1),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.room2, 0); allDim0(); look('folk', () => new V3(0, 0.08, -0.08), { ang: 0.45, I: 0.4 }); } },          // 古代的屋子
          { at: 3, run: () => { ['bone', 'bronze', 'stone', 'wood', 'bamboo', 'silk'].forEach((k, i) => rise(SX.mat2[k].P, i * 0.09)); } },          // many different materials：六张矮案一字排开
          { at: 6, run: () => { set('write', 1, 1.1); } },          // were used to write on：字一起写上去
          { at: 13, run: () => { go('hop_bone'); } }, { at: 15, run: () => { go('hop_bronze'); } }, { at: 17, run: () => { go('hop_stone'); } }, { at: 18, run: () => { go('hop_wood'); } }, { at: 19, run: () => { go('hop_bamboo'); } }, { at: 22, run: () => { go('hop_silk'); } },          // 说到哪一样，哪一样跳一下、亮一下
          { at: 23, run: () => { rise(SX.jute, 0); look('chopin', () => new V3(0, 0.08, 0.16), { ang: 0.3, I: 0.6 }); } },          // In the Western Han Dynasty：一丛麻长出来
          { at: 33, run: () => { rise(SX.early, 0); } },          // a very early form of paper：一张粗糙的麻纸
          { at: 36, run: () => { auto2('chopin', 'early paper'); } },
          { at: 39, run: () => { SX.fib.visible = true; go('fib'); } },          // jute—a fibre that comes from plants：纤维一缕缕从麻里飘到纸上
          { at: 42, run: () => { auto2('chopin', 'fibre from plants'); } },
          { at: 45, run: () => { look('folk', () => new V3(0, 0.08, -0.08), { ang: 0.45, I: 0.4 }); } },
          { at: 51, run: () => { place(SX.scribe, -0.44, 0.21, Math.PI / 2); popIn(SX.scribe); SX.scribe.arms = 'carry'; SX.carry.visible = true; walkTo(SX.scribe, new V3(-0.18, 0, 0.21), 2.2, 0, null); SX.scribe.sxWalk.slow = true; SX.scribe.sxWalk.yaw = 0.7; setFace(SX.scribe, 'sad'); } },          // difficult to use：书吏抱着一大捆竹简，走得东倒西歪
          { at: 55, run: () => { SX.heap.g.visible = true; set('heap', 1, 1.4); } },          // and store：身后的竹简堆成小山
          { at: 57, run: () => { SX.coins.g.visible = true; set('coin', 1, 1.2); look('folk', () => new V3(0.36, 0.06, 0.06), { ang: 0.3, I: 0.6 }); } },          // very expensive：帛书旁边一串串铜钱垒起来
          { at: 59, run: () => { auto2('folk', 'very expensive'); go('hop_silk'); } },
        ],
        tableau: [() => { RIM.folk.to = 0.45; }, () => { RIM.chopin.to = 0.45; }, () => { RIM.folk.to = 0.4; }],
      },
      p3: {
        anchors: {
          bal: (t) => (/emperor/.test(t || '') ? head(SX.emp, 0.14) : head(SX.cai, 0.12)),
          folk: (t) => (/plant/.test(t || '') ? new V3(0.24, 0.24, 0.16) : /cloth/.test(t || '') ? (SX.baskets.to > 0 ? new V3(0.33, 0.24, 0.16) : new V3(0.4, 0.33, 0.0)) : SX.baskets.to > 0 ? new V3(0.15, 0.24, 0.16) : new V3(0.4, 0.42, -0.2)),
          chopin: () => new V3(0.04, 0.42, 0.12),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.yard, 0); rise(SX.hall, 0.2); rise(SX.throne, 0.35); allDim0(); place(SX.emp, -0.355, 0.02, 1.2); popIn(SX.emp, 0.8); SX.emp.arms = 'lap'; setFace(SX.emp, 'neutral'); place(SX.cai, 0.0, 0.1, -1.25); popIn(SX.cai, 1.0); SX.cai.arms = 'idle'; set('bow', 0, 3); look('bal', () => new V3(-0.15, 0.15, 0.06), { ang: 0.35, I: 0.5 }); } },          // 汉代的宫殿；皇帝坐在屏风前；蔡伦站在他面前
          { at: 3, run: () => { SX.cai.arms = 'bow'; set('bow', 1, 2.5); } },          // head officer … for the emperor：蔡伦向皇帝拱手行礼
          { at: 10, run: () => { auto2('bal', 'the emperor'); } },
          { at: 16, run: () => { set('bow', 0, 2.5); SX.cai.arms = 'idle'; rise(SX.bench, 0); walkTo(SX.cai, new V3(0.24, 0, -0.0), 1.4, 0.15, null); SX.cai.sxWalk.yaw = 0.0; look('bal', () => head(SX.cai, -0.12), { ang: 0.25, I: 0.6 }); } },          // Cai Lun became interested：他走到工作台后面
          { at: 17, run: () => { auto2('bal', 'Cai Lun'); } },
          { at: 21, run: () => { SX.cai.arms = 'think'; setFace(SX.cai, 'focus'); } },          // trying to solve the problem：一手托着下巴想
          { at: 27, run: () => { go('tr0'); SX.cai.arms = 'gest'; setFace(SX.cai, 'listen'); } }, { at: 30, run: () => { go('tr1'); } }, { at: 34, run: () => { go('tr2'); } },          // different methods … were tried：三张试做的纸一张张摆上来
          { at: 37, run: () => { go('fail'); setFace(SX.cai, 'sad'); SX.cai.arms = 'idle'; go('shake'); } },          // but none were ideal：一张张揉烂，他摇头
          { at: 43, run: () => { rise(SX.tree, 0); yawTo(SX.cai, 0.9); setFace(SX.cai, 'neutral'); look('folk', () => new V3(0.4, 0.2, -0.2), { ang: 0.28, I: 0.6 }); } },          // some kinds of bark：一棵树长出来
          { at: 46, run: () => { auto2('folk', 'bark'); } },
          { at: 47, run: () => { set('peel', 1, 3.2); } },          // the outer part of trees：一块树皮从树干上剥下来
          { at: 51, run: () => { rise(SX.robe, 0); } },          // were used to make clothes：架子上挂出一件树皮衣
          { at: 55, run: () => { yawTo(SX.cai, 0); setFace(SX.cai, 'focus'); SX.cai.arms = 'think'; look('bal', () => head(SX.cai, -0.12), { ang: 0.25, I: 0.6 }); } },          // From past experiences：他又想
          { at: 60, run: () => { go('spark'); setFace(SX.cai, 'surprise'); SX.cai.arms = 'idle'; } },          // got the idea：头顶一亮
          { at: 64, run: () => { sink(SX.robe, 0); rise(SX.baskets, 0); go('fill0'); look('folk', () => new V3(0.24, 0.12, 0.16), { ang: 0.28, I: 0.6 }); setFace(SX.cai, 'smile'); SX.cai.arms = 'gest'; } }, { at: 65, run: () => { go('fill1'); } }, { at: 68, run: () => { go('fill2'); } },          // bark, certain plants, and old clothes：三筐料摆上台
          { at: 75, run: () => { SX.idea.visible = true; set('idea', 1, 1.2); look('chopin', () => new V3(0.04, 0.29, 0.12), { ang: 0.25, I: 0.6 }); SX.cai.arms = 'idle'; setFace(SX.cai, 'joy'); } },          // a special material：空中亮起一张还没做出来的纸
          { at: 77, run: () => { auto2('chopin', 'a special material'); } },
          { at: 79, run: () => { set('ideaW', 1, 1.2); } },          // suitable to write on：纸上浮出字
        ],
        tableau: [() => { RIM.bal.to = 0.4; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.45; }, () => { RIM.chopin.to = 0.45; RIM.folk.to = 0.3; }],
      },
      p4: {
        anchors: {
          bal: (t) => (/emperor/.test(t || '') ? head(SX.emp, 0.14) : head(SX.cai, 0.12)),
          folk: (t) => { const P = (k, y) => new V3(ST4[k][0], y, ST4[k][1]); return /water/.test(t || '') ? (vv('vatK') > 0.5 ? P('vat', 0.24) : P('pot', 0.28)) : /liquid/.test(t || '') ? P('vat', 0.24) : /screen/.test(t || '') ? P('screen', 0.22) : /fibre/.test(t || '') ? (tk('toDry') > 0 ? P('dryer', 0.3) : P('screen', 0.22)) : /cheap/.test(t || '') ? SX.C1.clone().setY(0.14) : /material/.test(t || '') ? P('block', 0.2) : P('pot', 0.28); },
          chopin: (t) => (SX.caiSheet.visible ? head(SX.cai, 0.1) : new V3(ST4.press[0], 0.2, ST4.press[1])),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.yard, 0); rise(SX.bench, 0); rise(SX.baskets, 0); SX.fill3.forEach((f) => { f.scale.setScalar(1); }); set('idea', 0, 3); rise(SX.pot, 0.3); rise(SX.block, 0.45); rise(SX.vat, 0.6); rise(SX.screen, 0.75); SX.caiSheet.visible = false; enter(SX.cai, 0.42, 0.04, -1.0, 0.2); SX.cai.arms = 'idle'; setFace(SX.cai, 'focus'); allDim0(); look('bal', () => head(SX.cai, -0.12), { ang: 0.4, I: 0.4 }); } },          // 实验：后排一字排开灶、石砧、水缸、竹帘
          { at: 7, run: () => { look('folk', () => at4('pot', 0, 0.06, 0), { ang: 0.28, I: 0.7 }); } },
          { at: 8, run: () => { go('toPot'); SX.cai.arms = 'gest'; } },          // all the ingredients：三筐料飞进锅里
          { at: 12, run: () => { go('stir'); } },          // mixed：长棍在锅里搅
          { at: 14, run: () => { set('fire', 1, 2.5); go('boil'); sink(SX.baskets, 0.5); sink(SX.bench, 0.5); } },          // boiled：火旺起来，水翻滚冒气
          { at: 16, run: () => { auto2('folk', 'in water'); SX.cai.arms = 'idle'; } },
          { at: 17, run: () => { rise(SX.dryer, 0.3); rise(SX.press, 0.45); look('folk', () => at4('block', 0, 0.05, 0), { ang: 0.26, I: 0.7 }); } },
          { at: 18, run: () => { go('lumpJump'); } },          // this material：料块从锅里跳到石砧上
          { at: 21, run: () => { go('beat'); } },          // beaten：木杵砸三下
          { at: 22, run: () => { go('cut', 0.7); } },          // cut up：刀切成碎块
          { at: 25, run: () => { go('toVat', 0.62); set('vatK', 1, 2); look('folk', () => at4('vat', 0, 0.06, 0), { ang: 0.28, I: 0.7 }); } },          // mixed with water again：碎块落进水缸，水变成浆
          { at: 31, run: () => { look('folk', () => new V3(0.2, 0.08, -0.21), { ang: 0.32, I: 0.7 }); } },
          { at: 32, run: () => { go('pour'); } },          // poured over a bamboo screen：瓢舀起浆水浇在竹帘上
          { at: 38, run: () => { auto2('folk', 'just the fibre'); } },          // leaving just the fibre：水漏下去，帘上只剩一层纤维
          { at: 42, run: () => { go('toDry'); look('folk', () => at4('dryer', 0, 0.1, 0), { ang: 0.28, I: 0.7 }); } },          // this fibre：纤维从帘上揭下来，贴到晾板上
          { at: 46, run: () => { go('dry'); } },          // dried：由灰变白，冒着热气
          { at: 48, run: () => { go('press'); look('chopin', () => at4('press', 0, 0.04, 0), { ang: 0.26, I: 0.7 }); } },          // pressed：压石落下来
          { at: 50, run: () => { go('form'); } },          // to form paper：一叠纸亮起来
          { at: 51, run: () => { auto2('chopin', 'paper'); } },
          { at: 52, run: () => { enter(SX.workers[0], -0.18, 0.19, 0.6, 0); enter(SX.workers[1], 0.21, 0.19, -0.6, 0.15); SX.workers.forEach((P) => { P.arms = 'idle'; setFace(P, 'neutral'); }); allDim0(); } },          // To everyone's surprise：两个作坊里的人走上来
          { at: 54, run: () => { SX.workers.forEach((P) => { P.arms = 'up'; setFace(P, 'surprise'); }); setFace(SX.cai, 'joy'); } },
          { at: 55, run: () => { go('take'); SX.cai.arms = 'sheet'; yawTo(SX.cai, -0.35); look('chopin', () => head(SX.cai, -0.14), { ang: 0.3, I: 0.6 }); } },          // this paper：一张纸从那叠纸上飞到蔡伦手上
          { at: 58, run: () => { go('soft'); } },          // soft：纸软软地弯下去
          { at: 59, run: () => { go('light'); } },          // light：纸从手上飘起来
          { at: 60, run: () => { set('write4', 1, 1.6); } },          // easy to make and use：字写上去
          { at: 66, run: () => { SX.coin1.visible = true; go('coin'); } },          // most importantly, cheap：一枚铜钱落在那叠纸旁边
          { at: 68, run: () => { auto2('folk', 'cheap'); SX.workers.forEach((P) => { P.arms = 'idle'; setFace(P, 'joy'); }); } },
          { at: 71, run: () => { for (const P of [SX.pot, SX.block, SX.vat, SX.screen, SX.dryer, SX.press]) sink(P, 0); SX.coin1.visible = false; SX.workers.forEach((P, i) => popOut(P, i * 0.1)); rise(SX.hall, 0.3); rise(SX.throne, 0.5); place(SX.emp, -0.355, 0.02, 1.2); popIn(SX.emp, 0.9); SX.emp.arms = 'lap'; setFace(SX.emp, 'neutral'); look('bal', () => new V3(-0.2, 0.15, 0.05), { ang: 0.35, I: 0.5 }); } },          // In 105 CE：作坊收起来，宫殿和皇帝回来
          { at: 71, run: () => { auto2('chopin', '105 CE'); } },
          { at: 72, run: () => { walkTo(SX.cai, new V3(-0.15, 0, 0.1), 0.9, 0, null); SX.cai.sxWalk.yaw = -1.35; } },          // Cai Lun showed：他捧着纸转向皇帝
          { at: 74, run: () => { SX.cai.arms = 'present'; set('bow', 0.45, 2); } },          // showed his creation：双手把纸献上
          { at: 79, run: () => { auto2('bal', 'the emperor'); } },
          { at: 84, run: () => { setFace(SX.emp, 'joy'); go('nod'); } },          // very pleased
          { at: 86, run: () => { SX.emp.arms = 'praise'; set('bow', 0, 2); SX.cai.arms = 'sheet'; setFace(SX.cai, 'joy'); mood('gold'); rimOn('bal', 0.8, true); } },          // praised Cai Lun：皇帝伸手称赞
          { at: 91, run: () => { auto2('chopin', 'his great work'); } },
        ],
        tableau: [() => { RIM.folk.to = 0.4; }, () => { RIM.folk.to = 0.4; }, () => { RIM.folk.to = 0.4; }, () => { RIM.chopin.to = 0.45; }, () => { RIM.chopin.to = 0.45; }, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.4; }],
      },
      p5: {
        anchors: {
          chopin: (t) => (/paper$/.test(t || '') ? new V3(-0.3, 0.2, 0.17) : new V3(LON(112), 0.24, LAT(34))),
          bal: (t) => (/12th/.test(t || '') ? new V3(-0.2, 0.3, -0.05) : /Chinese/.test(t || '') ? new V3(LON(112), 0.26, LAT(34)) : /neighbour/.test(t || '') ? new V3(0.27, 0.2, -0.06) : /Europe/.test(t || '') ? new V3(-0.28, 0.24, -0.07) : /Arab/.test(t || '') ? new V3(LON(44), 0.2, LAT(33)) : /^we$/.test(t || '') ? head(SX.kid, 0.1) : new V3(0, 0.26, 0.0)),
          folk: (t) => (/print/.test(t || '') ? new V3(-0.3, 0.26, 0.17) : SX.bk.g.position.clone().add(new V3(0, 0.32, 0))),
        },
        beats: [
          { at: 0, run: () => { onStage(); mood('day'); rise(SX.map5, 0); allDim0(); look('chopin', () => new V3(LON(112), 0.05, LAT(34)), { ang: 0.4, I: 0.4 }); } },          // 地上铺开一条旧地图
          { at: 2, run: () => { rise(SX.lm.china, 0); SX.trav.im.visible = true; } },          // the papermaking technique：中国的楼阁，旁边一叠纸          // the papermaking technique：中国的楼阁
          { at: 7, run: () => { SX.scr.g.visible = true; set('scr', 1, 1.6); } },          // speeded up the development of Chinese culture：书卷一下子堆高
          { at: 12, run: () => { auto2('bal', 'Chinese culture'); } },
          { at: 16, run: () => { ['arab', 'europe', 'korea', 'japan'].forEach((k, i) => rise(SX.lm[k], i * 0.12)); look('bal', () => new V3(0, 0.05, 0.0), { ang: 0.5, I: 0.4 }); } },          // changed civilizations around the world：远处的城一座座立起来
          { at: 22, run: () => { go('nb'); SX.rib.slice(1).forEach((r) => { r.m.visible = true; }); } },          // first spread to China’s neighbouring countries：纸先飞到邻国
          { at: 26, run: () => { auto2('bal', 'neighbouring countries'); } },
          { at: 29, run: () => { go('route'); SX.rib[0].m.visible = true; look('bal', () => new V3(-0.15, 0.05, 0.0), { ang: 0.5, I: 0.4 }); } },          // finally reached Europe through Arab countries：纸沿着红线一路往西
          { at: 31, run: () => { auto2('bal', 'Europe'); } },
          { at: 33, run: () => { auto2('bal', 'Arab countries'); } },
          { at: 37, run: () => { PH.phrase('bal', '12th century', 'auto'); } },
          { at: 41, run: () => { rise(SX.printG, 0); look('folk', () => new V3(-0.3, 0.05, 0.17), { ang: 0.3, I: 0.6 }); } },          // the use of paper and printing：一张纸、一块印版
          { at: 45, run: () => { go('stamp'); } },          // came together：印版压到纸上
          { at: 52, run: () => { SX.bk.g.visible = true; set('bk', 1, 0.75); look('folk', () => SX.bk.g.position.clone().add(new V3(0.04, 0.1, 0)), { ang: 0.32, I: 0.6 }); } },          // led to a rapid increase in the number of books：书一本本落下来，堆成几摞
          { at: 61, run: () => { auto2('folk', 'books'); } },
          { at: 66, run: () => { set('know', 1, 1.2); mood('gold'); } },          // a new birth of knowledge：书堆亮起来
          { at: 69, run: () => { auto2('folk', 'knowledge'); } },
          { at: 70, run: () => { rise(SX.sky, 0); set('win', 1, 0.9); place(SX.kid, 0.3, 0.2, -0.35); popIn(SX.kid, 0.5); SX.kid.arms = 'hold'; SX.kidBook.visible = true; setFace(SX.kid, 'smile'); allDim0(); } },          // creating the world we have today：今天的城市立起来，那个读书的孩子站在书前
          { at: 73, run: () => { auto2('bal', 'we'); mood('day'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.4; }, () => { RIM.folk.to = 0.45; }, () => { RIM.folk.to = 0.4; RIM.bal.to = 0.3; }],
      },
    };
    const lerpV = (a, b, k) => a.clone().lerp(b, k);
    const arc = (a, b, k, h) => { const p = a.clone().lerp(b, k); p.y += Math.sin(k * Math.PI) * h; return p; };
    const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), E4 = new THREE.Euler(), S4 = new V3(), P4 = new V3();
    const sxUpdate = (t, dt, dtR) => {          // 这一课的人和道具每帧怎么动
      if (S.mode !== 'freeze') SX.wordPose = null;
      for (const k in T) if (T[k] != null) T[k] += dt;
      for (const k in VT) V[k] = damp(V[k] ?? 0, VT[k], VR[k] || 2, dt);
      // 人：长出来、退场、走路、转身、胳膊
      for (const F of SX.pops) {
        const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; }
        p.t += dtR / (p.out ? 0.4 : 0.5); const k = clamp01(p.t);
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, 1 - ease(k))); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k))); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } }
      }
      for (let i = SX.walks.length - 1; i >= 0; i--) {
        const F = SX.walks[i], w = F.sxWalk; if (!w) { SX.walks.splice(i, 1); continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), dx = w.to.x - w.from.x, dz = w.to.z - w.from.z;
        F.root.position.lerpVectors(w.from, w.to, w.slow ? k : ease(k)); if (k < 1 && dx * dx + dz * dz > 1e-6) F.root.rotation.y = Math.atan2(dx, dz);
        walkLegs(F, t * (w.slow ? 6 : 9), k < 1 ? 1 : 0);
        if (k >= 1) { F.sxWalk = null; SX.walks.splice(i, 1); walkLegs(F, 0, 0); F.root.position.y = F.baseY || 0; if (w.face) turnTo(F, w.face[0], w.face[1]); if (w.yaw != null) F.sxYaw = w.yaw; if (w.then) w.then(F); }
      }
      for (const F of SX.all) { if (!F.root.visible) continue; if (F.sxYaw != null) { const d = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += d * Math.min(1, dt * 4); if (Math.abs(d) < 0.002) F.sxYaw = null; } poseArms(F, dtR); }
      // ── 第 1 段
      if (SX.shelf.g.visible) { const K = vv('books'); SX.books.list.forEach((b, i) => { const k = clamp01(K * 1.8 - b.d * 0.9 * (VT.books > 0.5 ? 1 : 1.0)), s = Math.max(0.001, ease(k)); P4.set(b.p.x, b.p.y - (b.s.y * (1 - s)) / 2, b.p.z); const book = SX.books.items[i]; book.position.copy(P4); book.scale.set(1, s, 1); book.visible = s > 0.02; }); }
      const out = (a, b) => (tk(b) >= 0 ? clamp01(tk(b) / 0.5) : tk(a) >= 0 ? 1 - clamp01(tk(a) / 0.5) : 1);          // a 开始收、b 开始回来
      { const kN = out('emptyN', 'backN'), kM = SX.wordPose === 'magazines' ? 1 : out('emptyM', 'backM'); SX.newsP.forEach((p, i) => { const k = clamp01(kN * 1.6 - i * 0.12); p.visible = k > 0.025; p.scale.setScalar(Math.max(0.001, ease(k))); }); SX.magP.forEach((p, i) => { const k = clamp01(kM * 1.6 - i * 0.12); p.visible = k > 0.025; p.scale.setScalar(Math.max(0.001, ease(k))); }); const kb = out('kidBook', 'kidBack'); SX.kidBook.scale.setScalar(Math.max(0.001, ease(kb))); if (tk('kidBook') >= 0 && kb < 0.5 && SX.kid.arms === 'hold') SX.kid.arms = 'wide'; }
      if (SX.bigG.visible) { const k = Math.max(0.001, ease(clamp01(vv('big')))); SX.bigSheet.scale.x = k; SX.roll.position.x = 0.84 * k; const r = 0.02 * (1 - k * 0.7) + 0.004; SX.roll.scale.set(r / 0.02, 1, r / 0.02); SX.roll.position.y = r; SX.roll.visible = VT.big > 0; if (VT.big === 0 && vv('big') < 0.01) SX.bigG.visible = false; }
      if (SX.info.im.visible) { const T0 = tk('info'), im = SX.info.im; for (let i = 0; i < SX.info.N; i++) { const k = clamp01((T0 - i * 0.045) / 1.5), a = SX.info.a[i], b = SX.info.b[i]; const p = arc(a, b, ease(k), 0.12); const s = k <= 0 || k >= 1 ? 0.001 : 1; E4.set(Math.sin(t * 7 + i) * 0.6 + k * 1.2, i + k * 3, Math.cos(t * 5 + i) * 0.4); Q4.setFromEuler(E4); S4.setScalar(s); M4.compose(p, Q4, S4); im.setMatrixAt(i, M4); } im.instanceMatrix.needsUpdate = true; if (T0 > 4) im.visible = false; }
      if (SX.kid.root.visible) SX.kid.neck.rotation.x = damp(SX.kid.neck.rotation.x, -0.3 * (SX.kid.lookUp || 0), 3, dt);          // 抬头看城市
      SX.winM.emissiveIntensity = vv('win') * 0.85; SX.winM.color.setHex(0x5f6b7a).lerp(TMP.setHex(0xfff0c8), vv('win') * 0.6);
      // ── 第 2 段
      for (const m of SX.dec2) m.opacity = vv('write');
      for (const k in SX.mat2) { const o = SX.mat2[k], h = tk('hop_' + k); o.o.position.y = 0.04 + (h >= 0 && h < 0.6 ? Math.sin((h / 0.6) * Math.PI) * 0.03 : 0); o.o.rotation.y = h >= 0 && h < 0.6 ? Math.sin((h / 0.6) * Math.PI) * 0.4 : 0; }
      if (SX.fib.visible) {
        const elapsed = tk('fib');
        SX.fib.children.forEach((strand, i) => {
          const k = clamp01((elapsed - i * 0.07) / 1.1);
          const start = new V3(-0.07 + Math.sin(i * 2.1) * 0.03, 0.14 + Math.cos(i * 1.7) * 0.04, 0.17 + Math.sin(i * 3.3) * 0.03);
          const end = toTH(SX.earlyM, Math.cos(i * 2.4) * 0.039, Math.sin(i * 2.4) * 0.051, 0.0018);
          strand.visible = k > 0;
          strand.position.copy(arc(start, end, ease(k), 0.06));
          strand.rotation.set(-0.75 * k, (1 - k) * i, Math.sin(i * 3) * 0.7);
          if (k > 0 && k < 1 && i % 4 === 0) emit(strand.position, new THREE.Color(0xf0d890), 1);
        });
      }
      if (SX.scribe.root.visible && SX.scribe.arms === 'carry') { const P = SX.scribe; P.spine.rotation.x = 0.2 + Math.sin(t * 3.2) * 0.05; P.spine.rotation.z = Math.sin(t * 1.7) * 0.09; P.head.rotation.z = -Math.sin(t * 1.7) * 0.06; }
      if (SX.heap.g.visible) { const K = vv('heap'); SX.heap.list.forEach((p, i) => { const k = clamp01(K * 1.6 - i * 0.045), s = Math.max(0.001, back(k)); E4.set(Math.PI / 2, 0, 0); Q4.setFromEuler(E4); S4.setScalar(s); P4.copy(p); P4.y += (1 - clamp01(k * 1.4)) * 0.06; M4.compose(P4, Q4, S4); SX.heap.im.setMatrixAt(i, M4); }); SX.heap.im.instanceMatrix.needsUpdate = true; if (VT.heap === 0 && K < 0.01) SX.heap.g.visible = false; }
      if (SX.coins.g.visible) { const K = vv('coin'); SX.coins.list.forEach((p, i) => { const k = clamp01(K * 1.5 - i * 0.025); P4.copy(p); P4.y += (1 - k) * 0.08; S4.setScalar(k > 0.02 ? 1 : 0.001); M4.compose(P4, IDQ5, S4); SX.coins.im.setMatrixAt(i, M4); }); SX.coins.im.instanceMatrix.needsUpdate = true; SX.coins.g.children.forEach((c) => { if (!c.isInstancedMesh && !c.userData.pick) c.scale.set(1, Math.max(0.001, clamp01(K * 1.3 - 0.3)), 1); }); if (VT.coin === 0 && K < 0.01) SX.coins.g.visible = false; }
      // ── 第 3 段
      if (SX.cai.root.visible) { const P = SX.cai, b = vv('bow'); P.spine.rotation.x = 0.32 * b; P.head.rotation.x = 0.15 * b; const sh = tk('shake'); P.neck.rotation.y = sh >= 0 && sh < 1.2 ? Math.sin(sh * 14) * 0.25 * (1 - sh / 1.2) : 0; }
      SX.trials.forEach((tr, i) => { const a = tk('tr' + i), f = tk('fail'); if (a < 0 && f < 0) { tr.p.visible = false; return; } tr.p.visible = true; let s = a >= 0 ? back(clamp01(a / 0.45)) : 0; if (f >= 0) { const k = clamp01((f - i * 0.25) / 0.6); s *= 1 - ease(k) * 0.65; tr.s.rotation.x = 1.1 * (1 - k) + k * 0.2; tr.s.rotation.z = k * (i - 1) * 1.2; tr.p.position.y = 0.099 - k * 0.006; tr.m.userData.base.copy(tr.c0).lerp(TMP.setHex(0x6e6a66), k * 0.7); tr.s.scale.set(1 - k * 0.3, 1 + k * 4, 1 - k * 0.45); } tr.p.scale.setScalar(Math.max(0.001, s)); });
      SX.peel.rotation.x = -vv('peel') * 0.9; SX.peel.position.z = vv('peel') * 0.012;
      { const sp = tk('spark'); SX.sparkOn = sp >= 0 && sp < 1.4; if (SX.sparkOn) { const p = head(SX.cai, 0.11); emit(p, new THREE.Color(0xffd27a), 2, false, 0.05); } }
      SX.fill3.forEach((f, i) => { const a = tk('fill' + i), pt = tk('toPot'); let s = SX.baskets.to > 0 && CUR === 'p3' ? (a >= 0 ? back(clamp01(a / 0.45)) : 0.001) : 1; if (pt >= 0) s = Math.max(0.001, 1 - clamp01((pt - i * 0.15) / 0.3)); f.scale.setScalar(Math.max(0.001, s)); });
      if (SX.idea.visible) { const k = vv('idea'); SX.ideaM.opacity = k * 0.8; SX.ideaF.material.opacity = k * 0.9; SX.ideaGlow.material.opacity = k * 0.35; for (const m of SX.decIdea) m.opacity = vv('ideaW') * k; SX.idea.position.y = 0.29 + Math.sin(t * 1.4) * 0.008; SX.idea.rotation.y = Math.sin(t * 0.7) * 0.25; if (VT.idea === 0 && k < 0.01) SX.idea.visible = false; }
      // ── 第 4 段
      if (SX.pot.g.visible) {
        const fire = 0.55 + vv('fire') * 0.6; SX.flames.forEach((f, i) => { f.scale.set(fire, fire * (0.8 + Math.sin(t * 13 + i * 1.7) * 0.25), fire); });
        const st = tk('stir'); SX.paddle.rotation.y = st >= 0 ? st * 7 : 0;
        const bo = tk('boil'), bk = bo >= 0 ? clamp01(bo / 0.6) : 0; SX.bub.forEach((b, i) => { const ph = (t * 2.2 + i * 0.37) % 1; b.visible = bk > 0.1; b.position.y = 0.072 + ph * 0.008; b.scale.setScalar(Math.max(0.001, Math.sin(ph * Math.PI) * bk)); }); SX.steam.forEach((s, i) => { const ph = (t * 0.45 + i / 6) % 1; s.position.set(Math.sin(i * 2.3) * 0.03, 0.1 + ph * 0.22, Math.cos(i * 2.3) * 0.02); s.scale.setScalar(0.05 + ph * 0.09); s.material.opacity = bk * Math.sin(ph * Math.PI) * 0.55; });
        SX.water.material.userData.base.setHex(0x8aa3b4).lerp(TMP.setHex(0xc9bfa2), clamp01(tk('toPot') / 1.2) * (tk('toPot') >= 0 ? 1 : 0));
      }
      { const pt = tk('toPot'); SX.fly.forEach((f, i) => { const k = clamp01((pt - i * 0.15) / 0.7); if (pt < 0 || tk('lumpJump') >= 0 || k <= 0) { f.visible = false; return; } if (!f.children.length) { const src = SX.fill3[i].children[0]; if (src) { const c = src.clone(); c.position.set(0, 0, 0); f.add(c); } } f.visible = true; const a = toTH(SX.baskets.g, -0.085 + i * 0.085, 0.13, 0), b = at4('pot', -0.043 + i * 0.003, 0.111, (i - 1) * 0.031); f.position.copy(arc(a, b, ease(k), 0.12)); f.rotation.set(k * 5, k * 3, 0); f.scale.setScalar(1.2 - 0.5 * k); }); }
      {          // 料块：锅 → 砧 → 砸扁 → 切碎 → 水缸
        const j = tk('lumpJump'), bt = tk('beat'), ct = tk('cut'), tv = tk('toVat'), pot = at4('pot', 0, 0.11, 0), blk = at4('block', 0, 0.096, 0);
        if (j >= 0 && ct < 0.25) { SX.lump.visible = true; SX.lump.position.copy(arc(pot, blk, ease(clamp01(j / 0.7)), 0.1)); let sq = 1; if (bt >= 0) { const n = Math.min(3, Math.floor(bt / 0.32)); sq = 1 - n * 0.2 - (bt < 0.96 ? Math.max(0, 1 - ((bt % 0.32) / 0.32) * 4) * 0.12 : 0); } SX.lumpM.scale.set(1 + (1 - sq) * 0.8, sq, 1 + (1 - sq) * 0.8); SX.lump.position.y = blk.y - (1 - sq) * 0.016 + (j < 0.7 ? SX.lump.position.y - blk.y : 0); } else SX.lump.visible = false;
        const pe = SX.pestle, on = bt >= 0 && bt < 1.0; pe.position.y = on ? 0.088 + Math.abs(Math.cos((bt / 0.32) * Math.PI)) * 0.07 : 0.078; pe.position.x = on ? 0 : -0.05; pe.position.z = on ? 0 : -0.028;          // 木杵：平时靠在砧边，砸的时候举起来、落到料块上
        SX.knife.visible = ct >= 0 && ct < 1.0; if (SX.knife.visible) { const n = Math.floor(ct / 0.25); SX.knife.position.set(0.012 - n * 0.012 + 0.02, 0.08 + Math.abs(Math.sin((ct / 0.25) * Math.PI)) * 0.035, 0); }
        SX.bits.forEach((b, i) => { if (ct < 0.25) { b.visible = false; return; } b.visible = true; const a = blk.clone().add(new V3((i - 2.5) * 0.015, -0.022, Math.sin(i * 2) * 0.015)), v = at4('vat', Math.sin(i * 1.9) * 0.025, 0.07, Math.cos(i * 2.3) * 0.025); const k = tv >= 0 ? clamp01((tv - i * 0.06) / 0.6) : 0; b.position.copy(arc(a, v, ease(k), 0.1)); b.rotation.set(i + k * 6, i * 2, 0); b.visible = tv < 1.15; });
        const vk = clamp01(vv('vatK')); SX.vatW.position.y = 0.06 + vk * 0.018; SX.vatWM.userData.base.setHex(0x8aa3b4).lerp(TMP.setHex(0xe6dfcc), vk); SX.vatW.rotation.z = tv >= 0 ? tv * 3 : 0;
      }
      {          // 瓢舀起浆水浇到竹帘上；水漏下去，只剩一层纤维
        const p = tk('pour'), lad = SX.ladle; let k = 0; if (p >= 0) k = clamp01(p / 0.5); const scr = toTH(SX.frame, 0, 0.13, 0), vat = toTH(SX.vat.g, 0, 0.1, 0);
        if (SX.vat.g.visible) { const pos = p >= 0 ? (p < 2.2 ? arc(vat, scr.clone().add(new V3(-0.04, 0.04, 0)), ease(k), 0.06) : arc(scr.clone().add(new V3(-0.04, 0.04, 0)), vat, ease(clamp01((p - 2.2) / 0.5)), 0.04)) : vat.clone().add(new V3(-0.03, 0.03, 0)); lad.position.copy(SX.vat.g.worldToLocal(TH.localToWorld(pos))); lad.rotation.z = p >= 0.5 && p < 2.2 ? -1.6 * clamp01((p - 0.5) / 0.25) : 0; }
        const on = p >= 0.7 && p < 2.2; SX.stream.visible = on; if (on) { const a = toTH(lad, 0.02, 0, 0), b = toTH(SX.frame, 0, 0.004, 0); SX.stream.position.copy(a).lerp(b, 0.5); SX.stream.scale.set(1, Math.max(0.001, a.distanceTo(b)), 1); SX.stream.quaternion.setFromUnitVectors(new V3(0, 1, 0), a.clone().sub(b).normalize()); }
        SX.drips.forEach((d, i) => { const ph = (t * 1.6 + i / 8) % 1; d.visible = p >= 0.8 && p < 3.2; if (d.visible) { const b = toTH(SX.frame, -0.05 + (i % 4) * 0.033, -0.004, -0.03 + ((i * 3) % 4) * 0.02); d.position.copy(b); d.position.y -= ph * 0.016; } });
        const fk = p >= 0.8 ? clamp01((p - 0.8) / 1.6) : 0, td = tk('toDry'); SX.fibre.visible = fk > 0 && td < 0.05; SX.fibre.scale.y = Math.max(0.001, fk); SX.fibreM.userData.base.setHex(0x8aa3b4).lerp(TMP.setHex(0xf0ebdf), fk);
      }
      {          // 纤维揭下来贴上晾板 → 变白 → 压 → 一叠纸
        const td = tk('toDry'), dr = tk('dry'), pr = tk('press'), fm = tk('form');
        { const k = clamp01(td / 0.6); SX.flyF.visible = td >= 0 && k < 1; if (SX.flyF.visible) { SX.flyF.position.copy(arc(toTH(SX.frame, 0, 0.01, 0), at4('dryer', 0, 0.1, 0.02), ease(k), 0.12)); SX.flyF.rotation.set(-k * 1.4, ST4.dryer[3] * k, 0); } }
        SX.wet.forEach((s, i) => { s.visible = td >= 0.55 + i * 0.25 && (i === 0 || pr < 0.3 + i * 0.1); const k = clamp01((td - 0.5 - i * 0.25) / 0.3); s.scale.setScalar(Math.max(0.001, k)); const dk = dr >= 0 ? clamp01((dr - i * 0.2) / 1.0) : 0; s.material.userData.base.setHex(0x9aa2a8).lerp(TMP.setHex(0xf7f1e2), dk); s.material.opacity = 0.85 + dk * 0.15; });
        SX.wisps.forEach((w, i) => { const ph = (t * 0.5 + i / 4) % 1, on = dr >= 0 && dr < 2.5 ? 1 : 0; w.position.set(-0.05 + i * 0.033, 0.14 + ph * 0.12, 0.03); w.scale.setScalar(0.03 + ph * 0.05); w.material.opacity = on * Math.sin(ph * Math.PI) * 0.5; });
        // 压板平放在底座旁。压到纸面时板底贴纸，揭开后放回地上。
        const down = ease(clamp01(pr / 0.44)), away = ease(clamp01(fm / 0.48));
        const contact = SX.wordPose === 'pressed' ? 1 : down * (1 - away);
        SX.stackMesh.scale.y = 1 - 0.4 * down;
        SX.stackMesh.position.y = 0.015 * SX.stackMesh.scale.y;
        SX.pboard.position.set(-0.112 * (1 - contact),
          0.006 + contact * (0.02 + 0.03 * SX.stackMesh.scale.y) + 0.08 * Math.sin(Math.PI * contact), 0);
      }
      if (SX.caiSheet.parent) {          // 蔡伦手上的那张纸
        const tkk = tk('take'); if (tkk >= 0 && !SX.caiSheet.visible) SX.caiSheet.visible = true; if (SX.caiSheet.visible) { const g = tk('take') >= 0 ? back(clamp01(tkk / 0.5)) : 1; SX.caiSheet.scale.setScalar(Math.max(0.001, g)); }
        const pres = SX.cai.arms === 'present' ? 1 : 0; SX.caiPres = damp(SX.caiPres || 0, pres, 4, dt); const lt = tk('light'), lift = SX.wordPose === 'soft' ? 0 : SX.wordPose === 'light' ? 0.05 : lt >= 0 && lt < 1.6 ? Math.sin((lt / 1.6) * Math.PI) * 0.05 : 0; SX.caiSheet.position.set(Math.sin(t * 2) * lift * 0.2, (0.205 + SX.caiPres * 0.1) * 0.33 + lift, (0.165 + SX.caiPres * 0.06) * 0.33); SX.caiSheet.rotation.z = lift * 2 * Math.sin(t * 3);
        const so = tk('soft'), bend = SX.wordPose === 'soft' ? 1 : so >= 0 && so < 1.4 ? Math.sin((so / 1.4) * Math.PI) : 0; const pa = SX.caiSheetGeo.attributes.position, p0 = SX.caiSheetP0; for (let i = 0; i < pa.count; i++) { const y = p0[i * 3 + 1]; pa.setZ(i, (bend * 0.8 + lift * 1.2) * (y > 0 ? (y / 0.0475) ** 2 * 0.03 : 0) - lift * Math.sin(p0[i * 3] * 60 + t * 6) * 0.004); } pa.needsUpdate = true;
        for (const m of SX.dec4) m.opacity = vv('write4');
      }
      { const c = tk('coin'); if (SX.coin1.visible) { const k = clamp01(c / 0.5); SX.coin1.position.set(SX.C1.x, 0.12 * (1 - ease(k)), SX.C1.z); SX.coin1.rotation.set(k < 1 ? (1 - k) * 6 : 0, 0, 0); } }
      if (SX.emp.root.visible) { const n = tk('nod'); SX.emp.neck.rotation.x = n >= 0 && n < 1.2 ? Math.sin((n / 1.2) * Math.PI * 2) * 0.12 : 0; }
      // ── 第 5 段
      if (SX.scr.g.visible) { const K = vv('scr'); SX.scr.list.forEach((p, i) => { const k = clamp01(K * 1.5 - i * 0.03); E4.set(0, 0, Math.PI / 2); Q4.setFromEuler(E4); P4.copy(p); P4.y += (1 - k) * 0.05; S4.setScalar(k > 0.02 ? 1 : 0.001); M4.compose(P4, Q4, S4); SX.scr.im.setMatrixAt(i, M4); }); SX.scr.im.instanceMatrix.needsUpdate = true; if (VT.scr === 0 && K < 0.01) SX.scr.g.visible = false; }
      { const nb = tk('nb'), rt = tk('route'); SX.rib[0].m.geometry.setDrawRange(0, Math.floor(SX.rib[0].n * clamp01(rt / 2.3)) * 6); SX.rib.slice(1).forEach((r) => { r.m.geometry.setDrawRange(0, Math.floor(r.n * clamp01(nb / 1.2)) * 6); });
        if (SX.trav.im.visible) { for (let i = 0; i < SX.trav.N; i++) { let p, s = 1; if (i < 3) { const k = clamp01(nb / 1.2); p = SX.nbR[i % 2].getPointAt(Math.min(0.999, ease(k))); p.y = 0.03 + Math.sin(k * Math.PI) * 0.05; if (i === 2) { p = SX.route.getPointAt(0.001); p.y = 0.012; } if (nb < 0) { p = SX.route.getPointAt(0.001); p.x += 0.05; p.z += 0.05; p.y = 0.004 + i * 0.002; } } else { const j = i - 3, k = clamp01((rt - j * 0.12) / 2.3); p = SX.route.getPointAt(Math.min(0.999, ease(k))); p.y = 0.03 + Math.abs(Math.sin(k * Math.PI * 4)) * 0.035; if (rt < j * 0.12) { p = SX.route.getPointAt(0.001); p.x += 0.05; p.z += 0.05; p.y = 0.004 + i * 0.002; } } const rest = p.y < 0.03; E4.set(rest ? 0 : Math.sin(t * 5 + i) * 0.3, rest ? i * 0.25 : t * 0.5 + i, 0); Q4.setFromEuler(E4); S4.setScalar(s); M4.compose(p, Q4, S4); SX.trav.im.setMatrixAt(i, M4); } SX.trav.im.instanceMatrix.needsUpdate = true; } }
      if (SX.printG.g.visible) {
        // 印版从纸旁提起盖印，再落回图面；底面的墨层刚好接触纸面。
        const sp = tk('stamp'), contact = ease(clamp01(sp / 0.4)) * (1 - ease(clamp01((sp - 0.7) / 0.45)));
        SX.blockP.position.set(-0.104 * (1 - contact),
          0.0165 + contact * 0.042 + 0.07 * Math.sin(Math.PI * contact), 0);
        for (const m of SX.dec5) m.opacity = sp >= 0.4 ? 1 : 0;
      }
      if (SX.bk.g.visible) {
        const K = vv('bk');
        SX.bk.list.forEach((b, i) => {
          const fall = ease(clamp01((K * 1.35 - i / SX.bk.list.length) * 6));
          const book = SX.bk.items[i];
          book.position.copy(b.p);
          book.position.y += (1 - fall) * 0.055;
          book.rotation.y = b.ry;
          book.scale.setScalar(fall);
          book.visible = fall > 0;
        });
        SX.know.material.opacity = vv('know') * 0.55 * (0.9 + Math.sin(t * 2) * 0.1);
        if (vv('know') > 0.3 && Math.random() < 0.3) {
          const spark = SX.bk.g.position.clone().add(new V3((Math.random() - 0.5) * 0.3, 0.08 + Math.random() * 0.1, 0));
          emit(spark, new THREE.Color(0xffe2a0), 1);
        }
        if (VT.bk === 0 && K < 0.01) SX.bk.g.visible = false;
      }
    };
    // 同一短句中名词和动作共享最晚停点。暂停时保住选词的姿态，播放或跳转重新跟随时间线。
    const LESSON_VIZ = (name) => {
      if (name || S.mode !== 'freeze' || SX.wordPose !== 'magazines' || WC.live?.p !== 9) SX.wordPose = name;
      if (name === 'magazines') {
        for (const cover of SX.magP) { cover.visible = true; cover.scale.setScalar(1); }
        hlEnt('magazines', WC.col, 'noun');
      }
    };
    const LESSON_ENTS = () => {
      if (!SX.mat2) return {};
      const materials = Object.fromEntries(Object.entries(SX.mat2).map(([name, obj]) => [name, [obj.o]]));
      const media = [...SX.books.items, ...SX.newsP, ...SX.magP];
      return {
        ...materials, materials: Object.values(materials).flat(), ink: SX.dec2Meshes,
        room: [CUR === 'p1' ? SX.room1.g : SX.room2.g], emptyRacks: [SX.shelf.g, SX.news.g, SX.mags.g],
        media, books: SX.books.items, newspapers: SX.newsP, magazines: SX.magP,
        pressing: [SX.pboard, SX.stackMesh], workArea: [SX.bench.g, SX.yard.g], paper: CUR === 'p1' ? [SX.bigSheet, SX.roll] : [SX.trav.im], info: [SX.info.im], city: [SX.sky.g],
        jute: [SX.jute.g], early: [SX.earlyM], fibres2: SX.fib.children, scribe: [SX.scribe.root], heap: [SX.heap.g], coins: [SX.coins.g],
        emperor: [SX.emp.root], cailun: [SX.cai.root], palace: [SX.hall.g], trials: SX.trials.map(t => t.p),
        tree: SX.treeParts, peel: [SX.peel], clothes: [SX.garment, SX.sleeves],
        bark: [SX.fill3[0]], plants: [SX.fill3[1]], rags: [SX.fill3[2]], idea: [SX.idea], writing3: [SX.ideaText],
        ingredients: [...SX.fly, ...SX.fill3], water: [SX.water], boil: SX.bub,
        lump: [SX.lump], bits: SX.bits, vatMix: [SX.vatW], pulp: [SX.vatW], vatWater: tk('pour') >= 0 ? [] : [SX.vatW],
        poured: [SX.stream, ...SX.drips], slats: [SX.screenParts[4]], screen: SX.screenParts.slice(0, SX.fibre.visible ? 4 : 5), fibre: [SX.fibre], wet: SX.wet, stack: [SX.stackMesh],
        workers: SX.workers.map(p => p.root), sheet: [SX.caiSheet], coin: [SX.coin1],
        map: [SX.map5.g], china: [SX.lm.china.g], scrolls: [SX.scr.g], civs: [SX.lm.arab.g, SX.lm.europe.g, SX.lm.korea.g, SX.lm.japan.g],
        neighbours: [SX.lm.japan.g, SX.lm.korea.g], arab: [SX.lm.arab.g], europe: [SX.lm.europe.g],
        route: [SX.trav.im], printPair: [SX.blockP, SX.prSheet], printed: [SX.prSheet], printing: [SX.blockP], stacks: SX.bk.items.slice().reverse(),
      };
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    // SCENES>>
    // ── 临时对比：小剧场的画面风格（现在 / 手绘 / 手绘＋MR）。只换小剧场里的东西，书和桌面保持真实。
    //   手绘：同样的构图和底座，只把画法换成墨线、平涂色块、钢笔排线（kit/worldStyle.js）。
    //   手绘＋MR：画法一样，呈现也换——不要那块厚草坪底座，地面是直接画在书页上的一片淡墨地，人和房子像从书页里长出来。
    const STY = { mode: 'real', ws: null, deco: null };
    const mrGroundTex = canvasTex(1024, 1024, (c, w, h) => {
      const cx = w / 2, cy = h / 2, rnd = (() => { let s = 11; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();
      const blobPath = (r, wob, n = 64) => { c.beginPath(); for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, rr = r * (1 + Math.sin(a * 3 + 0.7) * wob * 0.5 + Math.sin(a * 7 + 1.9) * wob * 0.35 + (rnd() - 0.5) * wob * 0.25); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.96; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.closePath(); };
      blobPath(w * 0.43, 0.05); c.fillStyle = 'rgba(222,204,166,0.32)'; c.fill();          // 一片淡淡的纸色水洗，边是手画的、不糊
      c.lineWidth = 2.2; c.strokeStyle = 'rgba(92,70,48,0.55)'; c.stroke();
      blobPath(w * 0.24, 0.04); c.fillStyle = 'rgba(206,188,152,0.30)'; c.fill();          // 中间的石板广场
      c.strokeStyle = 'rgba(80,60,42,0.62)'; c.lineWidth = 2;
      for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * w * 0.22, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, s = 10 + rnd() * 9; c.beginPath(); for (let k = 0; k <= 6; k++) { const b = (k / 6) * Math.PI * 2 + rnd() * 0.3, q = s * (0.75 + rnd() * 0.4); const px = x + Math.cos(b) * q, py = y + Math.sin(b) * q * 0.8; if (k) c.lineTo(px, py); else c.moveTo(px, py); } c.closePath(); c.stroke(); }          // 墨线勾的几块石板
      c.strokeStyle = 'rgba(78,96,52,0.65)'; c.lineWidth = 2;
      for (let i = 0; i < 140; i++) { const a = rnd() * Math.PI * 2, r = w * (0.27 + rnd() * 0.14), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.96; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x + k * 4, y); c.quadraticCurveTo(x + k * 4 + 2, y - 7, x + k * 4 + (k - 1) * 3, y - 13 - rnd() * 5); c.stroke(); } }          // 四周几笔草
      c.strokeStyle = 'rgba(70,54,40,0.38)'; c.lineWidth = 1.6;
      for (let i = 0; i < 90; i++) { const a = 0.15 + rnd() * 1.1, r = w * (0.3 + rnd() * 0.12), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 14, y - 14); c.stroke(); }          // 阴影那一边几道排线
    });
    const styleInit = () => {
      if (STY.ws !== null) return;
      for (const r of [OBJ.piano.g, ...FACES.map((P) => P.root)]) r.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.userData.inkFg = true; }); });          // 人物（连帽子、乐器）和琴是前景：黑是黑、白是白、红是红
      try { STY.ws = createWorldStyle(THREE, { ink: 0x3a2a20 }); STY.ws.apply(TH); SKY.on = typeof LESSON_SKY !== 'undefined' && !!LESSON_SKY; if (typeof LESSON_ACCENT !== 'undefined' && LESSON_ACCENT != null) { const c = new THREE.Color(LESSON_ACCENT).convertLinearToSRGB(); STY.ws.uniforms.lbwAcc.value.set(c.r, c.g, c.b, 1); } } catch (e) { console.warn('[u7stage] worldStyle', e); STY.ws = false; }
      STY.deco = new THREE.Mesh(new THREE.PlaneGeometry(2 * R * 1.08, 2 * R * 1.08), new THREE.MeshBasicMaterial({ map: mrGroundTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
      STY.deco.rotation.x = -Math.PI / 2; STY.deco.position.y = 0.0015; STY.deco.renderOrder = 1; STY.deco.raycast = () => {}; STY.deco.userData.noFrame = true; STY.deco.userData.noOutline = true; TH.add(STY.deco);
    };
    const MISTTINT = new THREE.Color(0.93, 0.96, 1.02), FARC = new THREE.Color(0xeeeae2);
    const GLOWTEX = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const glowMat = (color, op) => new THREE.MeshBasicMaterial({ map: GLOWTEX, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
    const glowPool = (r, color = 0xffb35c, op = 0.55) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r), glowMat(color, op)); m.rotation.x = -Math.PI / 2; m.renderOrder = 3; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.userData.glow = op; return m; };          // 灯照在地上的一圈暖光（加在地面上方一点）；夜里用，白天把 opacity 调低
    const glowHalo = (r, color = 0xffc070, op = 0.7) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOWTEX, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); m.scale.set(2 * r, 2 * r, 1); m.renderOrder = 3; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; m.userData.glow = op; return m; };          // 灯、火、窗周围的光晕
    const nightness = () => SKY.far;          // 0 白天 … 1 夜里：场景按它调灯、星星、光圈
    const MIST = { ink: 0x18171c, paper: 0xdde3e8, sat: 0.22, lift: 0.4, mid: 0.9, deep: 0.74, lit: 0.22, dark: 0.04, hatchInk: 0, grain: 0.035, line: 1.2, lineVar: 0.15, lineLight: 0, crease: 0.5, redKeep: 1, fgKeep: 1, bgLine: 0, brush: 0.07, rimMix: 0.6 };          // 雾灰：一套冷灰、一种细而匀的线、平涂、不排线、没有纸纹；只有红色留着
    const setStyle = (m) => { styleInit(); STY.mode = m; if (STY.ws) { STY.ws.set(m === 'real' ? 'real' : 'ink'); STY.ws.tune?.(m === 'mist' ? MIST : STY.ws.defaults); } setBtn(); };
    const styleUpdate = () => {
      if (STY.ws === null && ready) { if (!STY.t0) STY.t0 = now(); else if (now() - STY.t0 > 4) styleInit(); }          // 打开 4 秒后在后台装上、把手绘的程序先编好（开场不多花力气，第一次切换也不卡）
      if (STY.ws) STY.ws.update(globalThis.__lb?.stage?.renderer, globalThis.__lb?.stage?.camera);
      if (!STY.deco) return;
      const mr = STY.mode === 'mr', g = clamp01(G.grow / R);
      STY.deco.material.opacity = mr ? g : 0; STY.deco.visible = mr && g > 0.01; STY.deco.scale.setScalar(Math.max(0.001, g));
      if (OBJ.ground) OBJ.ground.visible = !mr; if (blob) blob.visible = !mr;
    };

    // ── 状态
    const S = { mode: 'idle', si: 0, wi: -1, bi: 0, ts: 1, tsTo: 1, t: 0, endFreeze: false, readPos: 0, sayEnd: 0, hover: false, pulsed: new Set(), rate: 1, flow: 'cont', contT: 0, L: { light: true, ring: false, words: true, terms: true, pcard: true, wcard: true, snd: true }, stopSi: -1 };
    const audio = new Audio(); audio.preload = 'none'; audio.src = audioUrl('p5.m4a');
    const WAUD = {"p1": {"Can": [0.1, 0.672], "you": [0.872, 1.377], "imagine": [1.577, 2.34], "a": [2.54, 2.891], "world": [3.091, 3.761], "without": [3.961, 4.652], "books": [4.852, 5.435], "newspapers": [5.635, 6.57], "or": [6.77, 7.211], "magazines": [7.411, 8.314], "All": [8.514, 9.037], "of": [9.237, 9.7], "these": [9.9, 10.588], "things": [10.788, 11.46], "depend": [11.66, 12.388], "on": [12.588, 13.133], "one": [13.333, 13.917], "invention": [14.117, 14.972], "papermaking": [15.172, 16.066], "It": [16.266, 16.76], "more": [16.96, 17.493], "than": [17.693, 18.249], "any": [18.449, 19.035], "other": [19.235, 19.648], "was": [19.848, 20.439], "responsible": [20.639, 21.611], "for": [21.811, 22.327], "the": [22.527, 22.955], "rapid": [23.155, 23.858], "spread": [24.058, 24.731], "information": [24.931, 25.842], "that": [26.042, 26.564], "shaped": [26.764, 27.386], "our": [27.586, 28.092], "modern": [28.292, 28.947], "Can you imagine": [29.147, 30.174], "a world without": [30.374, 31.429], "books, newspapers, or magazines": [31.629, 33.704], "All of these things": [33.904, 35.015], "depend on": [35.215, 36.049], "one invention—papermaking": [36.249, 38.15], "more than any other invention": [38.35, 39.988], "was responsible for": [40.188, 41.522], "the rapid spread of": [41.722, 42.888], "our modern world": [43.088, 44.215]}, "p2": {"In": [0.1, 0.597], "ancient": [0.796, 1.569], "China": [1.769, 2.385], "many": [2.585, 3.231], "different": [3.431, 4.196], "materials": [4.396, 5.257], "were": [5.457, 5.954], "used": [6.154, 6.852], "to": [7.052, 7.557], "write": [7.757, 8.35], "on": [8.55, 9.095], "such": [9.295, 9.905], "as": [10.105, 10.416], "animal": [10.616, 11.247], "bones": [11.447, 12.131], "bronze": [12.331, 13.055], "ware": [13.255, 13.799], "stones": [13.999, 14.753], "wood": [14.953, 15.522], "bamboo": [15.722, 16.458], "and": [16.658, 17.152], "even": [17.352, 17.8], "silk": [18.0, 18.636], "the": [18.836, 19.264], "Western": [19.464, 20.195], "Han": [20.395, 20.963], "Dynasty": [21.163, 21.97], "there": [22.17, 22.683], "was": [22.883, 23.475], "also": [23.675, 24.363], "a": [24.563, 24.915], "very": [25.115, 25.754], "early": [25.954, 26.597], "form": [26.797, 27.413], "of": [27.613, 28.077], "paper": [28.277, 28.932], "made": [29.132, 29.717], "from": [29.917, 30.478], "jute": [30.678, 31.286], "fibre": [31.486, 32.162], "that": [32.362, 32.884], "comes": [33.084, 33.731], "plants": [33.931, 34.566], "However": [34.766, 35.432], "all": [35.632, 36.155], "these": [36.355, 37.043], "either": [37.243, 37.85], "difficult": [38.05, 38.855], "use": [39.055, 39.672], "store": [39.872, 40.493], "or": [40.693, 41.133], "expensive": [41.333, 42.248], "In ancient China": [42.448, 43.547], "many different materials": [43.747, 45.208], "were used to write on": [45.408, 46.601], "such as": [46.801, 47.523], "animal bones": [47.723, 48.795], "bronze ware": [48.995, 49.85], "and even silk": [50.05, 51.09], "In the Western Han Dynasty": [51.29, 52.936], "there was also": [53.136, 54.083], "a very early form of paper": [54.283, 55.955], "made from jute": [56.155, 57.191], "comes from plants": [57.391, 58.485], "all of these materials": [58.685, 59.999], "were either": [60.199, 60.935], "difficult to use and store": [61.135, 62.664], "or very expensive": [62.864, 64.202]}, "p3": {"As": [0.1, 0.639], "the": [0.839, 1.268], "head": [1.468, 1.992], "officer": [2.192, 2.872], "of": [3.072, 3.535], "palace": [3.735, 4.376], "workshop": [4.576, 5.407], "for": [5.607, 6.123], "emperor": [6.323, 7.02], "in": [7.22, 7.716], "Eastern": [7.916, 8.656], "Han": [8.856, 9.425], "Dynasty": [9.625, 10.431], "Cai": [10.631, 11.164], "Lun": [11.364, 11.986], "became": [12.186, 12.944], "interested": [13.144, 13.984], "trying": [14.184, 14.849], "to": [15.049, 15.554], "solve": [15.754, 16.34], "problem": [16.54, 17.242], "Different": [17.442, 18.207], "methods": [18.407, 19.141], "creating": [19.341, 20.078], "something": [20.278, 21.014], "write": [21.214, 21.807], "on": [22.007, 22.552], "were": [22.752, 23.255], "tried": [23.455, 24.096], "but": [24.296, 24.828], "none": [25.028, 25.628], "ideal": [25.828, 26.471], "In": [26.671, 27.167], "his": [27.367, 27.94], "time": [28.14, 28.736], "some": [28.936, 29.465], "kinds": [29.665, 30.34], "bark": [30.54, 31.13], "outer": [31.33, 31.904], "part": [32.104, 32.692], "trees": [32.892, 33.595], "used": [33.795, 34.493], "make": [34.693, 35.242], "clothes": [35.442, 36.174], "From": [36.374, 36.966], "past": [37.166, 37.835], "experiences": [38.035, 39.131], "got": [39.331, 39.957], "idea": [40.157, 40.742], "that": [40.942, 41.466], "certain": [41.666, 42.359], "plants": [42.559, 43.194], "and": [43.394, 43.888], "old": [44.088, 44.694], "could": [44.894, 45.458], "be": [45.658, 46.204], "a": [46.404, 46.754], "special": [46.954, 47.673], "material": [47.873, 48.65], "suitable": [48.85, 49.919], "As the head officer of the palace workshop": [50.119, 52.408], "for the emperor": [52.608, 53.557], "in the Eastern Han Dynasty": [53.757, 55.459], "Cai Lun": [55.659, 56.395], "became interested in": [56.595, 57.876], "trying to solve the problem": [58.076, 59.542], "Different methods for creating something to write on": [59.742, 62.385], "were tried": [62.585, 63.34], "none were ideal": [63.54, 64.494], "In his time": [64.694, 65.579], "some kinds of bark": [65.779, 66.992], "the outer part of trees": [67.192, 68.564], "used to make clothes": [68.764, 70.045], "From past experiences": [70.245, 71.772], "got the idea that": [71.972, 73.08], "certain plants": [73.28, 74.226], "and old clothes": [74.426, 75.517], "could be used": [75.717, 76.664], "to make a special material": [76.864, 78.327], "suitable to write on": [78.527, 79.834]}, "p4": {"In": [0.1, 0.597], "the": [0.796, 1.224], "first": [1.424, 2.093], "step": [2.293, 2.884], "of": [3.084, 3.548], "Cai": [3.748, 4.281], "Lun’s": [4.481, 5.172], "experiment": [5.372, 6.253], "all": [6.453, 6.982], "ingredients": [7.182, 8.104], "were": [8.304, 8.807], "mixed": [9.007, 9.648], "and": [9.848, 10.337], "boiled": [10.537, 11.179], "in": [11.379, 11.874], "water": [12.074, 12.715], "Then": [12.915, 13.506], "this": [13.706, 14.256], "material": [14.456, 15.233], "was": [15.433, 16.028], "beaten": [16.228, 16.905], "cut": [17.105, 17.665], "up": [17.865, 18.359], "with": [18.559, 19.129], "again": [19.329, 19.951], "Next": [20.151, 20.79], "liquid": [20.99, 21.69], "poured": [21.89, 22.445], "over": [22.645, 23.214], "a": [23.414, 23.763], "bamboo": [23.963, 24.688], "screen": [24.888, 25.595], "leaving": [25.795, 26.459], "just": [26.659, 27.275], "fibre": [27.475, 28.152], "Finally": [28.352, 29.043], "dried": [29.243, 29.861], "pressed": [30.061, 30.7], "to": [30.9, 31.404], "form": [31.604, 32.221], "paper": [32.421, 33.077], "To": [33.277, 33.781], "everyone’s": [33.981, 34.787], "surprise": [34.987, 35.874], "soft": [36.074, 36.753], "light": [36.953, 37.558], "easy": [37.758, 38.374], "make": [38.574, 39.12], "use": [39.32, 39.936], "most": [40.136, 40.803], "importantly": [41.003, 41.952], "cheap": [42.152, 42.751], "105": [42.951, 44.128], "CE": [44.328, 44.94], "Lun": [45.14, 45.762], "showed": [45.962, 46.58], "his": [46.78, 47.353], "creation": [47.553, 48.338], "emperor": [48.538, 49.224], "The": [49.424, 49.852], "very": [50.052, 50.695], "pleased": [50.895, 51.583], "praised": [51.783, 52.484], "for": [52.684, 53.2], "great": [53.4, 54.044], "work": [54.244, 54.871], "In the first step of Cai Lun’s experiment": [55.071, 57.41], "all the ingredients": [57.61, 58.834], "were mixed and boiled": [59.034, 60.244], "in water": [60.444, 61.21], "this material": [61.41, 62.352], "was beaten, cut up": [62.552, 63.77], "and mixed with water again": [63.97, 65.437], "the liquid": [65.637, 66.407], "was poured over": [66.607, 67.554], "a bamboo screen": [67.754, 68.875], "leaving just the fibre": [69.075, 70.429], "this fibre": [70.629, 71.466], "was dried and pressed": [71.666, 72.955], "to form paper": [73.155, 74.188], "To everyone’s surprise": [74.388, 75.777], "this paper": [75.977, 76.804], "was soft, light": [77.004, 78.158], "easy to make and use": [78.358, 79.694], "and most importantly, cheap": [79.894, 81.551], "In 105 CE": [81.751, 83.264], "Cai Lun": [83.464, 84.2], "his creation": [84.4, 85.36], "to the emperor": [85.56, 86.497], "The emperor": [86.697, 87.512], "was very pleased": [87.712, 88.84], "and praised": [89.04, 89.881], "for his great work": [90.081, 91.228]}, "p5": {"Later": [0.1, 0.716], "on": [0.916, 1.461], "the": [1.661, 2.089], "papermaking": [2.289, 3.183], "technique": [3.383, 4.115], "not": [4.315, 4.907], "only": [5.107, 5.747], "speeded": [5.947, 6.671], "up": [6.871, 7.365], "development": [7.565, 8.425], "of": [8.625, 9.088], "Chinese": [9.288, 10.05], "culture": [10.25, 10.926], "but": [11.126, 11.658], "also": [11.858, 12.546], "changed": [12.746, 13.497], "civilizations": [13.697, 14.805], "around": [15.005, 15.7], "world": [15.9, 16.57], "It": [16.77, 17.26], "first": [17.46, 18.129], "spread": [18.329, 19.001], "to": [19.201, 19.706], "China’s": [19.906, 20.625], "neighbouring": [20.825, 21.592], "countries": [21.792, 22.593], "and": [22.793, 23.28], "finally": [23.48, 24.171], "reached": [24.371, 25.015], "Europe": [25.215, 25.826], "through": [26.026, 26.631], "Arab": [26.831, 27.257], "in": [27.457, 27.959], "12th": [28.159, 28.826], "century": [29.026, 29.791], "When": [29.991, 30.526], "use": [30.726, 31.342], "paper": [31.542, 32.198], "printing": [32.398, 33.172], "came": [33.372, 33.951], "together": [34.151, 34.818], "later": [35.018, 35.634], "centuries": [35.834, 36.673], "it": [36.873, 37.302], "led": [37.502, 38.036], "a": [38.236, 38.589], "rapid": [38.789, 39.492], "increase": [39.692, 40.485], "number": [40.685, 41.317], "books": [41.517, 42.1], "This": [42.3, 42.85], "resulted": [43.05, 43.91], "new": [44.11, 44.626], "birth": [44.826, 45.455], "knowledge": [45.655, 46.315], "creating": [46.515, 47.252], "we": [47.452, 47.932], "have": [48.132, 48.74], "today": [48.941, 49.582], "Later on": [49.782, 50.594], "the papermaking technique": [50.794, 52.225], "not only speeded up": [52.425, 53.697], "the development of Chinese culture": [53.897, 55.864], "but also changed": [56.064, 57.168], "civilizations around the world": [57.368, 59.31], "first spread to": [59.51, 60.708], "China’s neighbouring countries": [60.908, 62.475], "and finally reached": [62.675, 63.855], "through Arab countries": [64.055, 65.309], "in the 12th century": [65.509, 66.744], "the use of paper and printing": [66.944, 68.504], "came together": [68.704, 69.566], "in later centuries": [69.766, 71.035], "led to": [71.235, 72.02], "a rapid increase": [72.22, 73.356], "in the number of books": [73.556, 74.776], "resulted in": [74.976, 75.871], "a new birth of knowledge": [76.071, 77.348], "the world we have today": [77.548, 78.843]}}, WCARD = {"p1": {"0": {"w": "Can", "pos": "aux", "posL": "Modal verb · 情态动词", "ipa": "/kən/", "mean": "能（询问读者能否想象）", "se": "情态动词", "lk": [[1, "subject · 主语"], [2, "predicate · 谓语"]], "ch": "Can you imagine …? 你能想象……吗？"}, "1": {"w": "you", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/juː/", "mean": "你（读者）", "se": "主语", "lk": [[0, "modal verb · 情态动词"], [2, "predicate · 谓语"]], "ch": "Can you imagine …? 你能想象……吗？"}, "2": {"w": "imagine", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ɪˈmædʒɪn/", "mean": "想象", "se": "谓语", "lk": [[1, "subject · 主语"], [4, "object · 宾语", "a world", "宾语"]], "ch": "Can you imagine …? 你能想象……吗？"}, "3": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[4, "object · 宾语"]], "ch": "a world without … 一个没有……的世界"}, "4": {"w": "world", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːld/", "mean": "世界", "se": "宾语", "lk": [[2, "predicate · 谓语"], [5, "preposition · 介词"]], "ch": "a world without … 一个没有……的世界"}, "5": {"w": "without", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪˈðaʊt/", "mean": "没有", "se": "介词", "lk": [[4, "object · 宾语"], [6, "object of a preposition · 介词宾语"], [7, "object of a preposition · 介词宾语"], [9, "object of a preposition · 介词宾语"]], "ch": "a world without … 一个没有……的世界"}, "6": {"w": "books,", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/bʊks/", "mean": "书籍", "se": "介词宾语", "lk": [[5, "preposition · 介词"], [7, "object of a preposition · 介词宾语"], [9, "object of a preposition · 介词宾语"]]}, "7": {"w": "newspapers,", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ˈnjuːzpeɪpəz/", "mean": "报纸", "se": "介词宾语", "lk": [[5, "preposition · 介词"], [6, "object of a preposition · 介词宾语"], [9, "object of a preposition · 介词宾语"]], "wb": "news + paper → newspaper 报纸"}, "8": {"w": "or", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ɔː/", "mean": "或（列举最后一种）", "se": "连词", "lk": [[7, "object of a preposition · 介词宾语"], [9, "object of a preposition · 介词宾语"]]}, "9": {"w": "magazines?", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ˌmæɡəˈziːnz/", "mean": "杂志", "se": "介词宾语", "lk": [[5, "preposition · 介词"], [6, "object of a preposition · 介词宾语"], [7, "object of a preposition · 介词宾语"]]}, "10": {"w": "All", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɔːl/", "mean": "全部（三种读物）", "se": "主语", "lk": [[13, "object of a preposition · 介词宾语"], [14, "predicate · 谓语"]], "ch": "all of these things 所有这些事物"}, "11": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "在……之中（指出 all 的范围）", "se": "介词", "lk": [[10, "subject · 主语"], [13, "object of a preposition · 介词宾语"]], "ch": "all of these things 所有这些事物"}, "12": {"w": "these", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ðiːz/", "mean": "这些（刚列举的）", "se": "限定词", "lk": [[13, "object of a preposition · 介词宾语"]], "ch": "all of these things 所有这些事物"}, "13": {"w": "things", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/θɪŋz/", "mean": "事物（书、报纸和杂志）", "se": "介词宾语", "lk": [[10, "subject · 主语"], [11, "preposition · 介词"], [12, "determiner · 限定词"]], "ch": "all of these things 所有这些事物"}, "14": {"w": "depend", "pos": "verb", "posL": "Verb · 动词", "ipa": "/dɪˈpend/", "mean": "依赖", "se": "谓语", "lk": [[10, "subject · 主语", "All of these things", "主语"], [15, "preposition · 介词"], [17, "object of a preposition · 介词宾语", "one invention—papermaking", "介词宾语"]], "ch": "depend on … 依赖……"}, "15": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "引出所依赖的事物", "se": "介词", "lk": [[14, "predicate · 谓语"], [17, "object of a preposition + appositive · 介词宾语＋同位语"]], "ch": "depend on … 依赖……"}, "16": {"w": "one", "pos": "num", "posL": "Numeral · 数词", "ipa": "/wʌn/", "mean": "一项", "se": "定语", "lk": [[17, "object of a preposition + appositive · 介词宾语＋同位语"]]}, "17": {"w": "invention—papermaking.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ɪnˈvenʃən ˈpeɪpəˌmeɪkɪŋ/", "mean": "发明——造纸术", "se": "介词宾语＋同位语", "lk": [[15, "preposition · 介词"], [16, "attribute · 定语"]], "wb": "invent → invention 发明；paper + making → papermaking 造纸"}, "18": {"w": "It,", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɪt/", "mean": "它（上句的造纸术）", "se": "主语", "lk": [[17, "referent · 指代对象", "one invention—papermaking", "指代对象"], [24, "linking verb · 系动词"], [25, "predicative · 表语"]]}, "19": {"w": "more", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/mɔː/", "mean": "更大程度上", "se": "状语", "lk": [[20, "preposition · 介词"], [25, "predicative · 表语"], [18, "subject · 主语"]], "ch": "more than any other invention 比其他任何一项发明都更……"}, "20": {"w": "than", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ðən/", "mean": "比", "se": "介词", "lk": [[19, "adverbial · 状语"], [23, "object of a preposition · 介词宾语"], [18, "subject · 主语"]], "ch": "more than any other invention 比其他任何一项发明都更……"}, "21": {"w": "any", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ˈeni/", "mean": "任何一种", "se": "限定词", "lk": [[22, "attribute · 定语"], [23, "object of a preposition · 介词宾语"]], "ch": "more than any other invention 比其他任何一项发明都更……"}, "22": {"w": "other", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈʌðə/", "mean": "别的", "se": "定语", "lk": [[21, "determiner · 限定词"], [23, "object of a preposition · 介词宾语"]], "ch": "more than any other invention 比其他任何一项发明都更……"}, "23": {"w": "invention,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ɪnˈvenʃən/", "mean": "发明", "se": "介词宾语", "lk": [[20, "preposition · 介词"], [21, "determiner · 限定词"], [22, "attribute · 定语"]], "ch": "more than any other invention 比其他任何一项发明都更……"}, "24": {"w": "was", "pos": "verb", "posL": "Linking verb · 系动词", "ipa": "/wəz/", "mean": "是（说明造纸术起的作用）", "se": "系动词", "lk": [[18, "subject · 主语"], [25, "predicative · 表语"]], "ch": "be responsible for … 是促成……的原因"}, "25": {"w": "responsible", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/rɪˈspɒnsəbl/", "mean": "促成……的", "se": "表语", "lk": [[18, "subject · 主语"], [24, "linking verb · 系动词"], [26, "preposition · 介词"]], "ch": "be responsible for … 是促成……的原因"}, "26": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "引出造纸术所促成的结果", "se": "介词", "lk": [[25, "predicative · 表语"], [29, "object of a preposition · 介词宾语"]], "ch": "be responsible for … 是促成……的原因"}, "27": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指下文所说的这次传播", "se": "冠词", "lk": [[29, "object of a preposition · 介词宾语"]]}, "28": {"w": "rapid", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈræpɪd/", "mean": "迅速的", "se": "定语", "lk": [[29, "object of a preposition · 介词宾语"]], "ch": "the rapid spread of information 信息的迅速传播"}, "29": {"w": "spread", "pos": "noun", "posL": "Noun · 名词", "ipa": "/spred/", "mean": "传播", "se": "介词宾语", "lk": [[26, "preposition · 介词"], [28, "attribute · 定语"], [31, "object of a preposition · 介词宾语"]], "ch": "the rapid spread of information 信息的迅速传播"}, "30": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "引出所传播的内容", "se": "介词", "lk": [[29, "object of a preposition · 介词宾语"], [31, "object of a preposition · 介词宾语"]], "ch": "the rapid spread of information 信息的迅速传播"}, "31": {"w": "information", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˌɪnfəˈmeɪʃən/", "mean": "信息", "se": "介词宾语", "lk": [[30, "preposition · 介词"], [32, "subject · 主语"]], "ch": "the rapid spread of information 信息的迅速传播"}, "32": {"w": "that", "pos": "pron", "posL": "Relative pronoun · 关系代词", "ipa": "/ðæt/", "mean": "指前面的信息", "se": "主语", "lk": [[31, "object of a preposition · 介词宾语"], [33, "predicate · 谓语"]]}, "33": {"w": "shaped", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/ʃeɪpt/", "mean": "塑造了", "se": "谓语", "lk": [[32, "subject · 主语"], [36, "object · 宾语", "our modern world", "宾语"]], "wb": "shape + -d → shaped"}, "34": {"w": "our", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/ˈaʊə/", "mean": "我们的", "se": "限定词", "lk": [[36, "object · 宾语"]]}, "35": {"w": "modern", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈmɒdən/", "mean": "现代的", "se": "定语", "lk": [[36, "object · 宾语"]]}, "36": {"w": "world.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːld/", "mean": "世界", "se": "宾语", "lk": [[33, "predicate · 谓语"], [34, "determiner · 限定词"], [35, "attribute · 定语"]]}}, "p2": {"0": {"w": "In", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在（古代中国）", "se": "介词", "lk": [[1, "attribute · 定语"], [2, "object of a preposition · 介词宾语"]]}, "1": {"w": "ancient", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈeɪnʃənt/", "mean": "古代的", "se": "定语", "lk": [[2, "object of a preposition · 介词宾语"]]}, "2": {"w": "China,", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈtʃaɪnə/", "mean": "中国", "se": "介词宾语", "lk": [[0, "preposition · 介词"], [1, "attribute · 定语"]]}, "3": {"w": "many", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ˈmeni/", "mean": "许多", "se": "限定词", "lk": [[5, "subject · 主语"]]}, "4": {"w": "different", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈdɪfrənt/", "mean": "不同的", "se": "定语", "lk": [[5, "subject · 主语"]]}, "5": {"w": "materials", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/məˈtɪəriəlz/", "mean": "书写材料", "se": "主语", "lk": [[4, "attribute · 定语"], [6, "auxiliary verb · 助动词"], [7, "predicate · 谓语"]]}, "6": {"w": "were", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wə/", "mean": "与 used 构成过去时的被动语态", "se": "助动词", "lk": [[5, "subject · 主语"], [7, "predicate · 谓语"]], "ch": "be used to do sth. 被用来做某事"}, "7": {"w": "used", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/juːzd/", "mean": "被使用", "se": "谓语", "lk": [[5, "subject · 主语", "many different materials", "主语"], [6, "auxiliary verb · 助动词"], [9, "purpose adverbial · 目的状语", "to write on", "目的状语"]], "ch": "be used to do sth. 被用来做某事"}, "8": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出用途", "se": "不定式", "lk": [[7, "predicate · 谓语"], [9, "purpose adverbial · 目的状语"]], "ch": "be used to do sth. 被用来做某事"}, "9": {"w": "write", "pos": "verb", "posL": "Verb · 动词", "ipa": "/raɪt/", "mean": "书写", "se": "目的状语", "lk": [[7, "predicate · 谓语"], [8, "infinitive · 不定式"], [10, "preposition · 介词"]], "ch": "be used to do sth. 被用来做某事"}, "10": {"w": "on,", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在……表面（指这些材料）", "se": "介词", "lk": [[9, "purpose adverbial · 目的状语"], [5, "referent · 指代对象"]], "ch": "be used to do sth. 被用来做某事"}, "11": {"w": "such", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/sʌtʃ/", "mean": "与 as 连用，表示举例", "se": "介词短语", "lk": [[12, "prepositional phrase · 介词短语"], [14, "object of a preposition · 介词宾语"]], "ch": "such as 例如"}, "12": {"w": "as", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/æz/", "mean": "例如", "se": "介词短语", "lk": [[11, "prepositional phrase · 介词短语"], [14, "object of a preposition · 介词宾语"], [16, "object of a preposition · 介词宾语"]], "ch": "such as 例如"}, "13": {"w": "animal", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈænɪməl/", "mean": "动物的", "se": "定语", "lk": [[14, "object of a preposition · 介词宾语"]], "ch": "animal bones 动物骨头"}, "14": {"w": "bones,", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/bəʊnz/", "mean": "骨头", "se": "介词宾语", "lk": [[12, "prepositional phrase · 介词短语"], [13, "attribute · 定语"], [5, "subject · 主语"]], "ch": "animal bones 动物骨头", "wb": "bone + -s → bones"}, "15": {"w": "bronze", "pos": "noun", "posL": "Noun · 名词", "ipa": "/brɒnz/", "mean": "青铜", "se": "定语", "lk": [[16, "object of a preposition · 介词宾语"]], "ch": "bronze ware 青铜器"}, "16": {"w": "ware,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/weə/", "mean": "器皿（bronze ware 指青铜器）", "se": "介词宾语", "lk": [[12, "prepositional phrase · 介词短语"], [15, "attribute · 定语"], [5, "subject · 主语"]], "ch": "bronze ware 青铜器"}, "17": {"w": "stones,", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/stəʊnz/", "mean": "石头", "se": "介词宾语", "lk": [[5, "subject · 主语"], [18, "object of a preposition · 介词宾语"], [12, "prepositional phrase · 介词短语"]]}, "18": {"w": "wood,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wʊd/", "mean": "木材", "se": "介词宾语", "lk": [[5, "subject · 主语"], [19, "object of a preposition · 介词宾语"], [12, "prepositional phrase · 介词短语"]]}, "19": {"w": "bamboo,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/bæmˈbuː/", "mean": "竹子", "se": "介词宾语", "lk": [[5, "subject · 主语"], [22, "object of a preposition · 介词宾语"], [12, "prepositional phrase · 介词短语"]]}, "20": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "和", "se": "连词", "lk": [[19, "object of a preposition · 介词宾语"], [22, "object of a preposition · 介词宾语"]]}, "21": {"w": "even", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈiːvən/", "mean": "甚至", "se": "状语", "lk": [[22, "object of a preposition · 介词宾语"]]}, "22": {"w": "silk.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/sɪlk/", "mean": "丝绸", "se": "介词宾语", "lk": [[5, "subject · 主语"], [21, "adverbial · 状语"], [12, "prepositional phrase · 介词短语"]]}, "23": {"w": "In", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……时期", "se": "介词", "lk": [[27, "object of a preposition · 介词宾语", "Western Han Dynasty", "介词宾语"], [29, "predicate · 谓语"]]}, "24": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指西汉这个朝代", "se": "冠词", "lk": [[25, "object of a preposition · 介词宾语", "Western Han Dynasty", "介词宾语"]]}, "25": {"w": "Western", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˌwestən hɑːn ˈdɪnəsti/", "mean": "西汉（西汉王朝）", "se": "介词宾语", "lk": [[23, "preposition · 介词"], [29, "predicate · 谓语"]], "head": "Western Han Dynasty", "grp": [25, 26, 27], "wb": "west + -ern → western"}, "26": {"w": "Han", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˌwestən hɑːn ˈdɪnəsti/", "mean": "西汉（西汉王朝）", "se": "介词宾语", "lk": [[23, "preposition · 介词"], [29, "predicate · 谓语"]], "head": "Western Han Dynasty", "grp": [25, 26, 27]}, "27": {"w": "Dynasty,", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˌwestən hɑːn ˈdɪnəsti/", "mean": "西汉（西汉王朝）", "se": "介词宾语", "lk": [[23, "preposition · 介词"], [29, "predicate · 谓语"]], "head": "Western Han Dynasty", "grp": [25, 26, 27]}, "28": {"w": "there", "pos": "pron", "posL": "Existential there · 存在句形式主语", "ipa": "/ðeə/", "mean": "引出早期纸的存在；本身不表示地点", "se": "引导词", "lk": [[29, "predicate · 谓语"], [34, "subject · 主语", "a very early form of paper", "主语"]], "ch": "there was … 当时有……"}, "29": {"w": "was", "pos": "verb", "posL": "Verb · 动词", "ipa": "/wəz/", "mean": "有", "se": "谓语", "lk": [[28, "introductory word · 引导词"], [34, "subject · 主语", "a very early form of paper", "主语"]], "ch": "there was … 当时有……"}, "30": {"w": "also", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɔːlsəʊ/", "mean": "也", "se": "状语", "lk": [[29, "predicate · 谓语"]]}, "31": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一种", "se": "冠词", "lk": [[34, "subject · 主语"]]}, "32": {"w": "very", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈveri/", "mean": "很", "se": "状语", "lk": [[33, "attribute · 定语"]]}, "33": {"w": "early", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈɜːli/", "mean": "早期的", "se": "定语", "lk": [[32, "adverbial · 状语"], [34, "subject · 主语"]]}, "34": {"w": "form", "pos": "noun", "posL": "Noun · 名词", "ipa": "/fɔːm/", "mean": "形式、种类", "se": "主语", "lk": [[28, "introductory word · 引导词"], [29, "predicate · 谓语"], [36, "object of a preposition · 介词宾语"]], "ch": "a form of paper 一种纸"}, "35": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "引出这种材料所属的类别", "se": "介词", "lk": [[34, "subject · 主语"], [36, "object of a preposition · 介词宾语"]], "ch": "a form of paper 一种纸"}, "36": {"w": "paper", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpeɪpə/", "mean": "纸", "se": "介词宾语", "lk": [[35, "preposition · 介词"], [37, "attribute · 定语"]], "ch": "a form of paper 一种纸"}, "37": {"w": "made", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/meɪd/", "mean": "制成的", "se": "定语", "lk": [[36, "object of a preposition · 介词宾语", "paper", "介词宾语"], [38, "preposition · 介词"], [39, "object of a preposition + article · 介词宾语＋冠词"]], "ch": "made from jute 用黄麻制成的", "wb": "make → made（过去分词）"}, "38": {"w": "from", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/frəm/", "mean": "以……为原料", "se": "介词", "lk": [[37, "attribute · 定语"], [39, "object of a preposition + article · 介词宾语＋冠词"]], "ch": "made from jute 用黄麻制成的"}, "39": {"w": "jute—a", "pos": "noun", "posL": "Noun · 名词", "ipa": "/dʒuːt/", "mean": "黄麻；破折号后的 a 引出同位语 a fibre", "se": "介词宾语＋冠词", "lk": [[38, "preposition · 介词"], [40, "appositive · 同位语"]], "ch": "made from jute 用黄麻制成的", "head": "jute"}, "40": {"w": "fibre", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈfaɪbə/", "mean": "纤维", "se": "同位语", "lk": [[39, "object of a preposition + article · 介词宾语＋冠词"], [41, "subject · 主语"]]}, "41": {"w": "that", "pos": "pron", "posL": "Relative pronoun · 关系代词", "ipa": "/ðæt/", "mean": "指这种纤维", "se": "主语", "lk": [[40, "appositive · 同位语"], [42, "predicate · 谓语"]], "ch": "come from plants 来自植物"}, "42": {"w": "comes", "pos": "verb", "posL": "Verb · 动词", "ipa": "/kʌmz/", "mean": "来自", "se": "谓语", "lk": [[41, "subject · 主语"], [43, "preposition · 介词"], [44, "object of a preposition · 介词宾语"]], "ch": "come from plants 来自植物", "wb": "come + -s → comes"}, "43": {"w": "from", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/frəm/", "mean": "从……而来", "se": "介词", "lk": [[42, "predicate · 谓语"], [44, "object of a preposition · 介词宾语"]], "ch": "come from plants 来自植物"}, "44": {"w": "plants.", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/plɑːnts/", "mean": "植物", "se": "介词宾语", "lk": [[42, "predicate · 谓语"], [43, "preposition · 介词"]], "ch": "come from plants 来自植物"}, "45": {"w": "However,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/haʊˈevə/", "mean": "然而", "se": "状语", "lk": [[49, "object of a preposition · 介词宾语"], [52, "predicative · 表语"], [59, "predicative · 表语"]]}, "46": {"w": "all", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɔːl/", "mean": "全部", "se": "主语", "lk": [[49, "object of a preposition · 介词宾语"], [50, "linking verb · 系动词"]]}, "47": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "在……之中（限定范围）", "se": "介词", "lk": [[46, "subject · 主语"], [49, "object of a preposition · 介词宾语"]]}, "48": {"w": "these", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ðiːz/", "mean": "这些（上文列举的）", "se": "限定词", "lk": [[49, "object of a preposition · 介词宾语"]]}, "49": {"w": "materials", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/məˈtɪəriəlz/", "mean": "书写材料", "se": "介词宾语", "lk": [[46, "subject · 主语"], [47, "preposition · 介词"]]}, "50": {"w": "were", "pos": "verb", "posL": "Linking verb · 系动词", "ipa": "/wə/", "mean": "是（说明材料的缺点）", "se": "系动词", "lk": [[46, "subject · 主语", "all of these materials", "主语"], [52, "predicative · 表语"], [59, "predicative · 表语"]]}, "51": {"w": "either", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ˈaɪðə/", "mean": "要么", "se": "连词", "lk": [[52, "predicative · 表语"], [57, "conjunction · 连词"], [59, "predicative · 表语"]], "ch": "either … or … 要么……要么……"}, "52": {"w": "difficult", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈdɪfɪkəlt/", "mean": "难以使用和存放的", "se": "表语", "lk": [[50, "linking verb · 系动词"], [56, "adverbial · 状语", "to use and store", "状语"]], "ch": "difficult to use and store 难以使用和存放"}, "53": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出难做的事", "se": "不定式", "lk": [[52, "predicative · 表语"], [54, "adverbial · 状语"]], "ch": "difficult to use and store 难以使用和存放"}, "54": {"w": "use", "pos": "verb", "posL": "Verb · 动词", "ipa": "/juːz/", "mean": "使用", "se": "状语", "lk": [[52, "predicative · 表语"], [53, "infinitive · 不定式"], [56, "adverbial · 状语"], [49, "referent · 指代对象"]], "ch": "difficult to use and store 难以使用和存放"}, "55": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "和", "se": "连词", "lk": [[54, "adverbial · 状语"], [56, "adverbial · 状语"]], "ch": "difficult to use and store 难以使用和存放"}, "56": {"w": "store,", "pos": "verb", "posL": "Verb · 动词", "ipa": "/stɔː/", "mean": "存放", "se": "状语", "lk": [[52, "predicative · 表语"], [54, "adverbial · 状语"], [49, "referent · 指代对象"]], "ch": "difficult to use and store 难以使用和存放"}, "57": {"w": "or", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ɔː/", "mean": "要么（另一种缺点）", "se": "连词", "lk": [[51, "conjunction · 连词"], [59, "predicative · 表语"]], "ch": "either … or … 要么……要么……"}, "58": {"w": "very", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈveri/", "mean": "很", "se": "状语", "lk": [[59, "predicative · 表语"]]}, "59": {"w": "expensive.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɪkˈspensɪv/", "mean": "昂贵的", "se": "表语", "lk": [[50, "linking verb · 系动词"], [57, "conjunction · 连词"], [58, "adverbial · 状语"]]}}, "p3": {"0": {"w": "As", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/æz/", "mean": "作为（说明蔡伦的身份）", "se": "介词", "lk": [[3, "object of a preposition · 介词宾语"], [16, "subject · 主语", "Cai Lun", "主语"]]}, "1": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指作坊的那位主管", "se": "冠词", "lk": [[3, "object of a preposition · 介词宾语"]], "ch": "the head officer 主管官员"}, "2": {"w": "head", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/hed/", "mean": "最高级别的，主管的", "se": "定语", "lk": [[3, "object of a preposition · 介词宾语"]], "ch": "the head officer 主管官员"}, "3": {"w": "officer", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈɒfɪsə/", "mean": "官员", "se": "介词宾语", "lk": [[0, "preposition · 介词"], [2, "attribute · 定语"], [7, "object of a preposition · 介词宾语"]], "ch": "the head officer 主管官员"}, "4": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……的（说明主管哪个作坊）", "se": "介词", "lk": [[3, "object of a preposition · 介词宾语"], [7, "object of a preposition · 介词宾语"]]}, "5": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指宫里的作坊", "se": "冠词", "lk": [[7, "object of a preposition · 介词宾语"]]}, "6": {"w": "palace", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpæləs/", "mean": "宫廷", "se": "定语", "lk": [[7, "object of a preposition · 介词宾语"]], "ch": "the palace workshop 宫廷作坊"}, "7": {"w": "workshop", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈwɜːkʃɒp/", "mean": "作坊", "se": "介词宾语", "lk": [[4, "preposition · 介词"], [6, "attribute · 定语"], [8, "preposition · 介词"]], "ch": "the palace workshop 宫廷作坊", "wb": "work + shop → workshop"}, "8": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "为……服务", "se": "介词", "lk": [[7, "object of a preposition · 介词宾语", "the palace workshop", "介词宾语"], [10, "object of a preposition · 介词宾语", "the emperor", "介词宾语"]]}, "9": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ði/", "mean": "指当时的皇帝", "se": "冠词", "lk": [[10, "object of a preposition · 介词宾语"]]}, "10": {"w": "emperor", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈempərə/", "mean": "皇帝", "se": "介词宾语", "lk": [[8, "preposition · 介词"], [9, "article · 冠词"]]}, "11": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……时期", "se": "介词", "lk": [[15, "object of a preposition · 介词宾语", "Eastern Han Dynasty", "介词宾语"]]}, "12": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ði/", "mean": "指东汉这个朝代", "se": "冠词", "lk": [[13, "object of a preposition · 介词宾语", "Eastern Han Dynasty", "介词宾语"]]}, "13": {"w": "Eastern", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˌiːstən hɑːn ˈdɪnəsti/", "mean": "东汉", "se": "介词宾语", "lk": [[11, "preposition · 介词"], [18, "linking verb · 系动词"]], "head": "Eastern Han Dynasty", "grp": [13, 14, 15], "wb": "east + -ern → eastern"}, "14": {"w": "Han", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˌiːstən hɑːn ˈdɪnəsti/", "mean": "东汉", "se": "介词宾语", "lk": [[11, "preposition · 介词"], [18, "linking verb · 系动词"]], "head": "Eastern Han Dynasty", "grp": [13, 14, 15]}, "15": {"w": "Dynasty,", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˌiːstən hɑːn ˈdɪnəsti/", "mean": "东汉", "se": "介词宾语", "lk": [[11, "preposition · 介词"], [18, "linking verb · 系动词"]], "head": "Eastern Han Dynasty", "grp": [13, 14, 15]}, "16": {"w": "Cai", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún", "mean": "蔡伦", "se": "主语", "lk": [[0, "preposition · 介词"], [18, "linking verb · 系动词"]], "head": "Cai Lun", "grp": [16, 17]}, "17": {"w": "Lun", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún", "mean": "蔡伦", "se": "主语", "lk": [[0, "preposition · 介词"], [18, "linking verb · 系动词"]], "head": "Cai Lun", "grp": [16, 17]}, "18": {"w": "became", "pos": "verb", "posL": "Linking verb · 系动词", "ipa": "/bɪˈkeɪm/", "mean": "变得（开始感兴趣）", "se": "系动词", "lk": [[16, "subject · 主语", "Cai Lun", "主语"], [19, "predicative · 表语"]], "ch": "become interested in doing sth. 开始对做某事感兴趣", "wb": "become → became（过去式）"}, "19": {"w": "interested", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈɪntrəstɪd/", "mean": "感兴趣的", "se": "表语", "lk": [[18, "linking verb · 系动词"], [20, "preposition · 介词"], [21, "object of a preposition · 介词宾语", "trying to solve the problem", "介词宾语"]], "ch": "become interested in doing sth. 开始对做某事感兴趣"}, "20": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "对……（引出感兴趣的事）", "se": "介词", "lk": [[19, "predicative · 表语"], [21, "object of a preposition · 介词宾语", "trying to solve the problem", "介词宾语"]], "ch": "become interested in doing sth. 开始对做某事感兴趣"}, "21": {"w": "trying", "pos": "verb", "posL": "-ing form · 动词 -ing 形式", "ipa": "/ˈtraɪɪŋ/", "mean": "尝试", "se": "介词宾语", "lk": [[20, "preposition · 介词"], [23, "object · 宾语", "to solve the problem", "宾语"]], "ch": "try to solve … 尝试解决……", "wb": "try + -ing → trying"}, "22": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出尝试做的事", "se": "不定式", "lk": [[21, "object of a preposition · 介词宾语"], [23, "object · 宾语"]], "ch": "try to solve … 尝试解决……"}, "23": {"w": "solve", "pos": "verb", "posL": "Verb · 动词", "ipa": "/sɒlv/", "mean": "解决", "se": "宾语", "lk": [[21, "object of a preposition · 介词宾语"], [22, "infinitive · 不定式"], [25, "object · 宾语", "the problem", "宾语"]], "ch": "solve the problem 解决这个问题"}, "24": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指上文提到的那个问题", "se": "冠词", "lk": [[25, "object · 宾语"]], "ch": "solve the problem 解决这个问题"}, "25": {"w": "problem.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈprɒbləm/", "mean": "问题（旧材料难用、难存放或昂贵）", "se": "宾语", "lk": [[23, "object · 宾语"], [24, "article · 冠词"]], "ch": "solve the problem 解决这个问题"}, "26": {"w": "Different", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈdɪfrənt/", "mean": "不同的", "se": "定语", "lk": [[27, "subject · 主语"]]}, "27": {"w": "methods", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ˈmeθədz/", "mean": "方法", "se": "主语", "lk": [[26, "attribute · 定语"], [34, "auxiliary verb · 助动词"], [35, "predicate · 谓语"]]}, "28": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "用于（说明方法的用途）", "se": "介词", "lk": [[27, "subject · 主语"], [29, "object of a preposition · 介词宾语"]]}, "29": {"w": "creating", "pos": "verb", "posL": "-ing form · 动词 -ing 形式", "ipa": "/kriˈeɪtɪŋ/", "mean": "制出", "se": "介词宾语", "lk": [[28, "preposition · 介词"], [30, "object · 宾语"]], "ch": "something to write on 可以在上面写字的东西"}, "30": {"w": "something", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ˈsʌmθɪŋ/", "mean": "某种东西（供书写的材料）", "se": "宾语", "lk": [[29, "object of a preposition · 介词宾语"], [32, "attribute · 定语", "to write on", "定语"]], "ch": "something to write on 可以在上面写字的东西"}, "31": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出这种东西的用途", "se": "不定式", "lk": [[30, "object · 宾语"], [32, "attribute · 定语"]], "ch": "something to write on 可以在上面写字的东西"}, "32": {"w": "write", "pos": "verb", "posL": "Verb · 动词", "ipa": "/raɪt/", "mean": "书写", "se": "定语", "lk": [[30, "object · 宾语"], [31, "infinitive · 不定式"], [33, "preposition · 介词"]], "ch": "something to write on 可以在上面写字的东西"}, "33": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在……上（指这种材料）", "se": "介词", "lk": [[30, "referent · 指代对象"], [32, "attribute · 定语"]], "ch": "something to write on 可以在上面写字的东西"}, "34": {"w": "were", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wə/", "mean": "与 tried 构成过去时的被动语态", "se": "助动词", "lk": [[27, "subject · 主语"], [35, "predicate · 谓语"]]}, "35": {"w": "tried,", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/traɪd/", "mean": "被试过", "se": "谓语", "lk": [[27, "subject · 主语"], [34, "auxiliary verb · 助动词"]], "wb": "try → tried（过去分词）"}, "36": {"w": "but", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/bʌt/", "mean": "但是", "se": "连词", "lk": [[35, "predicate · 谓语"], [39, "predicative · 表语"]]}, "37": {"w": "none", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/nʌn/", "mean": "没有一种（指试过的方法）", "se": "主语", "lk": [[27, "subject · 主语"], [38, "linking verb · 系动词"], [39, "predicative · 表语"]]}, "38": {"w": "were", "pos": "verb", "posL": "Linking verb · 系动词", "ipa": "/wə/", "mean": "是（说明试过的方法怎么样）", "se": "系动词", "lk": [[37, "subject · 主语"], [39, "predicative · 表语"]]}, "39": {"w": "ideal.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/aɪˈdɪəl/", "mean": "理想的", "se": "表语", "lk": [[37, "subject · 主语"], [38, "linking verb · 系动词"]]}, "40": {"w": "In", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……时期", "se": "介词", "lk": [[41, "determiner · 限定词"], [42, "object of a preposition · 介词宾语"]], "ch": "in his time 在他所处的时代"}, "41": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（蔡伦的）", "se": "限定词", "lk": [[42, "object of a preposition · 介词宾语"], [16, "referent · 指代对象", "Cai Lun", "指代对象"]], "ch": "in his time 在他所处的时代"}, "42": {"w": "time,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/taɪm/", "mean": "时代", "se": "介词宾语", "lk": [[40, "preposition · 介词"], [41, "determiner · 限定词"]], "ch": "in his time 在他所处的时代"}, "43": {"w": "some", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/sʌm/", "mean": "有些", "se": "限定词", "lk": [[44, "subject · 主语"]], "ch": "some kinds of … 几种……"}, "44": {"w": "kinds", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/kaɪndz/", "mean": "种类", "se": "主语", "lk": [[43, "determiner · 限定词"], [45, "preposition · 介词"], [51, "predicate · 谓语"]], "ch": "some kinds of … 几种……"}, "45": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "引出所分的类别", "se": "介词", "lk": [[44, "subject · 主语"], [46, "object of a preposition + article · 介词宾语＋冠词"]], "ch": "some kinds of … 几种……"}, "46": {"w": "bark—the", "pos": "noun", "posL": "Noun · 名词", "ipa": "/bɑːk/", "mean": "树皮；破折号后的 the 引出解释树皮的同位语", "se": "介词宾语＋冠词", "lk": [[45, "preposition · 介词"], [48, "appositive · 同位语"]], "head": "bark"}, "47": {"w": "outer", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈaʊtə/", "mean": "外面的", "se": "定语", "lk": [[48, "appositive · 同位语"]], "ch": "the outer part of trees 树的外层"}, "48": {"w": "part", "pos": "noun", "posL": "Noun · 名词", "ipa": "/pɑːt/", "mean": "部分（这里指外层）", "se": "同位语", "lk": [[46, "object of a preposition + article · 介词宾语＋冠词"], [47, "attribute · 定语"], [50, "object of a preposition + auxiliary verb · 介词宾语＋助动词"]], "ch": "the outer part of trees 树的外层"}, "49": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……的（表示部分与整体）", "se": "介词", "lk": [[48, "appositive · 同位语"], [50, "object of a preposition + auxiliary verb · 介词宾语＋助动词"]], "ch": "the outer part of trees 树的外层"}, "50": {"w": "trees—were", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/triːz/", "mean": "树木；破折号后的 were 与 used 构成主句的过去时被动语态", "se": "介词宾语＋助动词", "lk": [[49, "preposition · 介词"], [44, "subject · 主语"], [51, "predicate · 谓语"]], "ch": "the outer part of trees 树的外层", "head": "trees"}, "51": {"w": "used", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/juːzd/", "mean": "被用来", "se": "谓语", "lk": [[44, "subject · 主语"], [50, "object of a preposition + auxiliary verb · 介词宾语＋助动词"], [53, "purpose adverbial · 目的状语", "to make clothes", "目的状语"]], "ch": "be used to make clothes 被用来做衣服"}, "52": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出树皮的用途", "se": "不定式", "lk": [[51, "predicate · 谓语"], [53, "purpose adverbial · 目的状语"]], "ch": "be used to make clothes 被用来做衣服"}, "53": {"w": "make", "pos": "verb", "posL": "Verb · 动词", "ipa": "/meɪk/", "mean": "制作", "se": "目的状语", "lk": [[51, "predicate · 谓语"], [52, "infinitive · 不定式"], [54, "object · 宾语"]], "ch": "be used to make clothes 被用来做衣服"}, "54": {"w": "clothes.", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/kləʊðz/", "mean": "衣服", "se": "宾语", "lk": [[53, "purpose adverbial · 目的状语"]], "ch": "be used to make clothes 被用来做衣服"}, "55": {"w": "From", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/frəm/", "mean": "根据，从……中", "se": "介词", "lk": [[57, "object of a preposition · 介词宾语"], [60, "predicate · 谓语"]], "ch": "from past experiences 从以往经历中"}, "56": {"w": "past", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/pɑːst/", "mean": "过去的", "se": "定语", "lk": [[57, "object of a preposition · 介词宾语"]], "ch": "from past experiences 从以往经历中"}, "57": {"w": "experiences,", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ɪkˈspɪəriənsɪz/", "mean": "过去的经历（蔡伦据此想出了办法）", "se": "介词宾语", "lk": [[55, "preposition · 介词"], [56, "attribute · 定语"]], "ch": "from past experiences 从以往经历中", "wb": "experience + -s 指一件件经历"}, "58": {"w": "Cai", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún", "mean": "蔡伦", "se": "主语", "lk": [[60, "predicate · 谓语"]], "head": "Cai Lun", "grp": [58, 59]}, "59": {"w": "Lun", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún", "mean": "蔡伦", "se": "主语", "lk": [[60, "predicate · 谓语"]], "head": "Cai Lun", "grp": [58, 59]}, "60": {"w": "got", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/ɡɒt/", "mean": "想到了", "se": "谓语", "lk": [[58, "subject · 主语", "Cai Lun", "主语"], [62, "object · 宾语"], [57, "adverbial · 状语", "From past experiences", "状语"]], "ch": "get the idea that … 想到……", "wb": "get → got（过去式）"}, "61": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ði/", "mean": "指下文具体说明的想法", "se": "冠词", "lk": [[62, "object · 宾语"]], "ch": "get the idea that … 想到……"}, "62": {"w": "idea", "pos": "noun", "posL": "Noun · 名词", "ipa": "/aɪˈdɪə/", "mean": "想法", "se": "宾语", "lk": [[60, "predicate · 谓语"], [63, "conjunction · 连词"]], "ch": "get the idea that … 想到……"}, "63": {"w": "that", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ðæt/", "mean": "引出想法的具体内容", "se": "连词", "lk": [[62, "object · 宾语"], [64, "subject · 主语"], [72, "predicate · 谓语"]], "ch": "get the idea that … 想到……"}, "64": {"w": "bark,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/bɑːk/", "mean": "树皮", "se": "主语", "lk": [[66, "subject · 主语"], [69, "subject · 主语"], [72, "predicate · 谓语"]]}, "65": {"w": "certain", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈsɜːtən/", "mean": "某些特定的", "se": "定语", "lk": [[66, "subject · 主语"]]}, "66": {"w": "plants,", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/plɑːnts/", "mean": "植物", "se": "主语", "lk": [[64, "subject · 主语"], [65, "attribute · 定语"], [69, "subject · 主语"]]}, "67": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "和", "se": "连词", "lk": [[66, "subject · 主语"], [69, "subject · 主语"]]}, "68": {"w": "old", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/əʊld/", "mean": "旧的", "se": "定语", "lk": [[69, "subject · 主语"]]}, "69": {"w": "clothes", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/kləʊðz/", "mean": "衣服", "se": "主语", "lk": [[64, "subject · 主语"], [66, "subject · 主语"], [68, "attribute · 定语"]]}, "70": {"w": "could", "pos": "aux", "posL": "Modal verb · 情态动词", "ipa": "/kʊd/", "mean": "可以（设想中的可能性）", "se": "情态动词", "lk": [[71, "auxiliary verb · 助动词"], [72, "predicate · 谓语"]], "ch": "could be used to make … 可以被用来制作……"}, "71": {"w": "be", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/biː/", "mean": "与 used 构成被动语态", "se": "助动词", "lk": [[70, "modal verb · 情态动词"], [72, "predicate · 谓语"]], "ch": "could be used to make … 可以被用来制作……"}, "72": {"w": "used", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/juːzd/", "mean": "被使用", "se": "谓语", "lk": [[70, "modal verb · 情态动词"], [71, "auxiliary verb · 助动词"], [74, "purpose adverbial · 目的状语", "to make a special material", "目的状语"]], "ch": "could be used to make … 可以被用来制作……"}, "73": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出这些原料的用途", "se": "不定式", "lk": [[72, "predicate · 谓语"], [74, "purpose adverbial · 目的状语"]], "ch": "could be used to make … 可以被用来制作……"}, "74": {"w": "make", "pos": "verb", "posL": "Verb · 动词", "ipa": "/meɪk/", "mean": "制成", "se": "目的状语", "lk": [[72, "predicate · 谓语"], [73, "infinitive · 不定式"], [77, "object · 宾语", "a special material", "宾语"]], "ch": "could be used to make … 可以被用来制作……"}, "75": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一种", "se": "冠词", "lk": [[77, "object · 宾语"]]}, "76": {"w": "special", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈspeʃəl/", "mean": "特殊的", "se": "定语", "lk": [[77, "object · 宾语"]]}, "77": {"w": "material", "pos": "noun", "posL": "Noun · 名词", "ipa": "/məˈtɪəriəl/", "mean": "材料", "se": "宾语", "lk": [[74, "purpose adverbial · 目的状语"], [76, "attribute · 定语"], [78, "attribute · 定语"]]}, "78": {"w": "suitable", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈsuːtəbl/", "mean": "适合的", "se": "定语", "lk": [[77, "object · 宾语"], [80, "attribute · 定语", "to write on", "定语"]], "ch": "suitable to write on 适合在上面书写的"}, "79": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出适合做的事", "se": "不定式", "lk": [[78, "attribute · 定语"], [80, "adverbial · 状语"]], "ch": "suitable to write on 适合在上面书写的"}, "80": {"w": "write", "pos": "verb", "posL": "Verb · 动词", "ipa": "/raɪt/", "mean": "书写", "se": "状语", "lk": [[78, "attribute · 定语"], [79, "infinitive · 不定式"], [81, "preposition · 介词"]], "ch": "suitable to write on 适合在上面书写的"}, "81": {"w": "on.", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在……表面（指这种材料）", "se": "介词", "lk": [[77, "referent · 指代对象"], [80, "adverbial · 状语"]], "ch": "suitable to write on 适合在上面书写的"}}, "p4": {"0": {"w": "In", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……步骤中", "se": "介词", "lk": [[2, "attribute · 定语"], [3, "object of a preposition · 介词宾语"]], "ch": "in the first step of … 在……的第一步"}, "1": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指实验的第一步", "se": "冠词", "lk": [[3, "object of a preposition · 介词宾语"]], "ch": "in the first step of … 在……的第一步"}, "2": {"w": "first", "pos": "num", "posL": "Numeral · 数词", "ipa": "/fɜːst/", "mean": "第一", "se": "定语", "lk": [[3, "object of a preposition · 介词宾语"]], "ch": "in the first step of … 在……的第一步"}, "3": {"w": "step", "pos": "noun", "posL": "Noun · 名词", "ipa": "/step/", "mean": "步骤", "se": "介词宾语", "lk": [[0, "preposition · 介词"], [2, "attribute · 定语"], [7, "object of a preposition · 介词宾语"]], "ch": "in the first step of … 在……的第一步"}, "4": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……的（说明是哪个实验的步骤）", "se": "介词", "lk": [[3, "object of a preposition · 介词宾语"], [7, "object of a preposition · 介词宾语"]], "ch": "in the first step of … 在……的第一步"}, "5": {"w": "Cai", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún + /z/", "mean": "蔡伦的", "se": "定语", "lk": [[7, "object of a preposition · 介词宾语"]], "head": "Cai Lun’s", "grp": [5, 6]}, "6": {"w": "Lun’s", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún + /z/", "mean": "蔡伦的", "se": "定语", "lk": [[7, "object of a preposition · 介词宾语"]], "head": "Cai Lun’s", "grp": [5, 6], "wb": "人名 + ’s 表示所属"}, "7": {"w": "experiment,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ɪkˈsperɪmənt/", "mean": "实验", "se": "介词宾语", "lk": [[4, "preposition · 介词"], [5, "attribute · 定语", "Cai Lun’s", "定语"]]}, "8": {"w": "all", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ɔːl/", "mean": "全部", "se": "限定词", "lk": [[9, "article · 冠词"], [10, "subject · 主语"]]}, "9": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ði/", "mean": "指前段列出的原料", "se": "冠词", "lk": [[10, "subject · 主语"]]}, "10": {"w": "ingredients", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ɪnˈɡriːdiənts/", "mean": "原料（树皮、植物和旧衣服）", "se": "主语", "lk": [[8, "determiner · 限定词"], [12, "predicate · 谓语"], [14, "predicate · 谓语"]]}, "11": {"w": "were", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wə/", "mean": "与 mixed 和 boiled 构成被动语态", "se": "助动词", "lk": [[10, "subject · 主语"], [12, "predicate · 谓语"], [14, "predicate · 谓语"]]}, "12": {"w": "mixed", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/mɪkst/", "mean": "被混合在一起", "se": "谓语", "lk": [[10, "subject · 主语", "all the ingredients", "主语"], [11, "auxiliary verb · 助动词"], [14, "predicate · 谓语"]], "ch": "mixed and boiled in water 在水中混合、煮沸"}, "13": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[12, "predicate · 谓语"], [14, "predicate · 谓语"]]}, "14": {"w": "boiled", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/bɔɪld/", "mean": "被煮（在水中煮沸原料）", "se": "谓语", "lk": [[11, "auxiliary verb · 助动词"], [12, "predicate · 谓语"], [16, "object of a preposition · 介词宾语"]], "ch": "mixed and boiled in water 在水中混合、煮沸"}, "15": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……里面", "se": "介词", "lk": [[14, "predicate · 谓语"], [16, "object of a preposition · 介词宾语"]], "ch": "mixed and boiled in water 在水中混合、煮沸"}, "16": {"w": "water.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈwɔːtə/", "mean": "水", "se": "介词宾语", "lk": [[14, "predicate · 谓语"], [15, "preposition · 介词"]], "ch": "mixed and boiled in water 在水中混合、煮沸"}, "17": {"w": "Then,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ðen/", "mean": "然后", "se": "状语", "lk": [[19, "subject · 主语"], [21, "predicate · 谓语"]]}, "18": {"w": "this", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ðɪs/", "mean": "这批（刚煮过的）", "se": "限定词", "lk": [[19, "subject · 主语"]]}, "19": {"w": "material", "pos": "noun", "posL": "Noun · 名词", "ipa": "/məˈtɪəriəl/", "mean": "原料", "se": "主语", "lk": [[18, "determiner · 限定词"], [21, "predicate · 谓语"], [22, "predicate · 谓语"], [25, "predicate · 谓语"]]}, "20": {"w": "was", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wəz/", "mean": "构成被动语态，管到下列三个动作", "se": "助动词", "lk": [[21, "predicate · 谓语"], [22, "predicate · 谓语"], [25, "predicate · 谓语"]]}, "21": {"w": "beaten,", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/ˈbiːtən/", "mean": "被捶打", "se": "谓语", "lk": [[19, "subject · 主语", "this material", "主语"], [20, "auxiliary verb · 助动词"]], "wb": "beat → beat → beaten"}, "22": {"w": "cut", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/kʌt/", "mean": "被切碎（和 up 连用）", "se": "谓语", "lk": [[19, "subject · 主语"], [20, "auxiliary verb · 助动词"], [23, "particle · 小品词"]], "ch": "cut up 切碎", "wb": "cut 的原形、过去式和过去分词同形"}, "23": {"w": "up,", "pos": "part", "posL": "Particle · 小品词", "ipa": "/ʌp/", "mean": "成碎块", "se": "小品词", "lk": [[22, "predicate · 谓语"]], "ch": "cut up 切碎"}, "24": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[22, "predicate · 谓语", "cut up", "谓语"], [25, "predicate · 谓语"]]}, "25": {"w": "mixed", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/mɪkst/", "mean": "被混合（这里指再次与水混合）", "se": "谓语", "lk": [[19, "subject · 主语"], [26, "preposition · 介词"], [27, "object of a preposition · 介词宾语"]], "ch": "mix … with water 把……和水混合"}, "26": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "与……一起", "se": "介词", "lk": [[25, "predicate · 谓语"], [27, "object of a preposition · 介词宾语"]], "ch": "mix … with water 把……和水混合"}, "27": {"w": "water", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈwɔːtə/", "mean": "水", "se": "介词宾语", "lk": [[25, "predicate · 谓语"], [26, "preposition · 介词"]], "ch": "mix … with water 把……和水混合"}, "28": {"w": "again.", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/əˈɡen/", "mean": "再次", "se": "状语", "lk": [[25, "predicate · 谓语", "mixed with water", "谓语"]], "ch": "mix … with water 把……和水混合"}, "29": {"w": "Next,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/nekst/", "mean": "接下来", "se": "状语", "lk": [[33, "predicate · 谓语"]]}, "30": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指上一步制成的浆液", "se": "冠词", "lk": [[31, "subject · 主语"]]}, "31": {"w": "liquid", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈlɪkwɪd/", "mean": "浆液", "se": "主语", "lk": [[30, "article · 冠词"], [32, "auxiliary verb · 助动词"], [33, "predicate · 谓语"]]}, "32": {"w": "was", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wəz/", "mean": "与 poured 构成被动语态", "se": "助动词", "lk": [[31, "subject · 主语"], [33, "predicate · 谓语"]]}, "33": {"w": "poured", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/pɔːd/", "mean": "被倾倒", "se": "谓语", "lk": [[31, "subject · 主语", "the liquid", "主语"], [32, "auxiliary verb · 助动词"], [34, "preposition · 介词"], [38, "adverbial · 状语", "leaving just the fibre", "状语"]], "ch": "pour … over … 把……浇在……上"}, "34": {"w": "over", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ˈəʊvə/", "mean": "浇到……表面上", "se": "介词", "lk": [[33, "predicate · 谓语"], [37, "object of a preposition · 介词宾语", "a bamboo screen", "介词宾语"]], "ch": "pour … over … 把……浇在……上"}, "35": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一张", "se": "冠词", "lk": [[37, "object of a preposition · 介词宾语"]], "ch": "a bamboo screen 一张竹帘"}, "36": {"w": "bamboo", "pos": "noun", "posL": "Noun · 名词", "ipa": "/bæmˈbuː/", "mean": "竹子（说明帘的材质）", "se": "定语", "lk": [[37, "object of a preposition · 介词宾语"]], "ch": "a bamboo screen 一张竹帘"}, "37": {"w": "screen,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/skriːn/", "mean": "滤帘", "se": "介词宾语", "lk": [[34, "preposition · 介词"], [36, "attribute · 定语"]], "ch": "a bamboo screen 一张竹帘"}, "38": {"w": "leaving", "pos": "verb", "posL": "-ing form · 动词 -ing 形式", "ipa": "/ˈliːvɪŋ/", "mean": "结果留下", "se": "状语", "lk": [[33, "predicate · 谓语"], [41, "object · 宾语"]], "ch": "leaving just the fibre 结果只留下纤维"}, "39": {"w": "just", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/dʒʌst/", "mean": "只", "se": "状语", "lk": [[38, "adverbial · 状语"], [41, "object · 宾语"]], "ch": "leaving just the fibre 结果只留下纤维"}, "40": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指浆液里的纤维", "se": "冠词", "lk": [[41, "object · 宾语"]], "ch": "leaving just the fibre 结果只留下纤维"}, "41": {"w": "fibre.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈfaɪbə/", "mean": "纤维", "se": "宾语", "lk": [[38, "adverbial · 状语"], [39, "adverbial · 状语"]], "ch": "leaving just the fibre 结果只留下纤维"}, "42": {"w": "Finally,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈfaɪnəli/", "mean": "最后", "se": "状语", "lk": [[46, "predicate · 谓语"], [48, "predicate · 谓语"]]}, "43": {"w": "this", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ðɪs/", "mean": "这些（帘上留下的）", "se": "限定词", "lk": [[44, "subject · 主语"]]}, "44": {"w": "fibre", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈfaɪbə/", "mean": "纤维", "se": "主语", "lk": [[43, "determiner · 限定词"], [46, "predicate · 谓语"], [48, "predicate · 谓语"]]}, "45": {"w": "was", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wəz/", "mean": "与 dried 和 pressed 构成被动语态", "se": "助动词", "lk": [[44, "subject · 主语"], [46, "predicate · 谓语"], [48, "predicate · 谓语"]]}, "46": {"w": "dried", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/draɪd/", "mean": "被晾干", "se": "谓语", "lk": [[44, "subject · 主语"], [45, "auxiliary verb · 助动词"], [48, "predicate · 谓语"]], "ch": "dried and pressed 晾干后压实", "wb": "dry → dried（过去分词）"}, "47": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[46, "predicate · 谓语"], [48, "predicate · 谓语"]]}, "48": {"w": "pressed", "pos": "verb", "posL": "Past participle · 过去分词", "ipa": "/prest/", "mean": "被压实", "se": "谓语", "lk": [[44, "subject · 主语"], [45, "auxiliary verb · 助动词"], [50, "purpose adverbial · 目的状语", "to form paper", "目的状语"]], "ch": "dried and pressed 晾干后压实"}, "49": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出晾干和压实的目的", "se": "不定式", "lk": [[48, "predicate · 谓语"], [50, "purpose adverbial · 目的状语"]], "ch": "to form paper 以制成纸张"}, "50": {"w": "form", "pos": "verb", "posL": "Verb · 动词", "ipa": "/fɔːm/", "mean": "形成、制成", "se": "目的状语", "lk": [[48, "predicate · 谓语"], [49, "infinitive · 不定式"], [51, "object · 宾语"]], "ch": "to form paper 以制成纸张"}, "51": {"w": "paper.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpeɪpə/", "mean": "纸", "se": "宾语", "lk": [[50, "purpose adverbial · 目的状语"]], "ch": "to form paper 以制成纸张"}, "52": {"w": "To", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "令……感到", "se": "介词", "lk": [[53, "determiner · 限定词"], [54, "object of a preposition · 介词宾语"]], "ch": "to everyone’s surprise 令大家惊讶的是"}, "53": {"w": "everyone’s", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ˈevriwʌnz/", "mean": "每个人的", "se": "限定词", "lk": [[54, "object of a preposition · 介词宾语"]], "ch": "to everyone’s surprise 令大家惊讶的是", "wb": "everyone + ’s 表示所属"}, "54": {"w": "surprise,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/səˈpraɪz/", "mean": "惊讶", "se": "介词宾语", "lk": [[52, "preposition · 介词"], [53, "determiner · 限定词"]], "ch": "to everyone’s surprise 令大家惊讶的是"}, "55": {"w": "this", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ðɪs/", "mean": "这种（蔡伦制成的）", "se": "限定词", "lk": [[56, "subject · 主语"]]}, "56": {"w": "paper", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpeɪpə/", "mean": "纸", "se": "主语", "lk": [[55, "determiner · 限定词"], [57, "linking verb · 系动词"], [58, "predicative · 表语"]]}, "57": {"w": "was", "pos": "verb", "posL": "Linking verb · 系动词", "ipa": "/wəz/", "mean": "是（引出这种纸的特点）", "se": "系动词", "lk": [[56, "subject · 主语"], [58, "predicative · 表语"], [59, "predicative · 表语"], [60, "predicative · 表语"], [68, "predicative · 表语"], [54, "adverbial · 状语", "To everyone’s surprise", "状语"]]}, "58": {"w": "soft,", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/sɒft/", "mean": "柔软的", "se": "表语", "lk": [[56, "subject · 主语"], [57, "linking verb · 系动词"], [59, "predicative · 表语"]]}, "59": {"w": "light,", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/laɪt/", "mean": "重量轻的", "se": "表语", "lk": [[56, "subject · 主语"], [57, "linking verb · 系动词"], [58, "predicative · 表语"]]}, "60": {"w": "easy", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈiːzi/", "mean": "容易制作和使用的", "se": "表语", "lk": [[57, "linking verb · 系动词"], [64, "adverbial · 状语", "to make and use", "状语"]], "ch": "easy to make and use 容易制作和使用"}, "61": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式符号", "ipa": "/tə/", "mean": "引出容易做的事", "se": "不定式", "lk": [[60, "predicative · 表语"], [62, "adverbial · 状语"]], "ch": "easy to make and use 容易制作和使用"}, "62": {"w": "make", "pos": "verb", "posL": "Verb · 动词", "ipa": "/meɪk/", "mean": "制作", "se": "状语", "lk": [[60, "predicative · 表语"], [61, "infinitive · 不定式"], [64, "adverbial · 状语"], [56, "referent · 指代对象"]], "ch": "easy to make and use 容易制作和使用"}, "63": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "和", "se": "连词", "lk": [[62, "adverbial · 状语"], [64, "adverbial · 状语"]], "ch": "easy to make and use 容易制作和使用"}, "64": {"w": "use,", "pos": "verb", "posL": "Verb · 动词", "ipa": "/juːz/", "mean": "使用", "se": "状语", "lk": [[60, "predicative · 表语"], [62, "adverbial · 状语"], [56, "referent · 指代对象"]], "ch": "easy to make and use 容易制作和使用"}, "65": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "而且（引出最后一个特点）", "se": "连词", "lk": [[60, "predicative · 表语"], [68, "predicative · 表语"]]}, "66": {"w": "most", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/məʊst/", "mean": "最", "se": "状语", "lk": [[67, "adverbial · 状语"]], "ch": "most importantly 最重要的是"}, "67": {"w": "importantly,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ɪmˈpɔːtəntli/", "mean": "重要的是", "se": "状语", "lk": [[66, "adverbial · 状语"], [68, "predicative · 表语"]], "ch": "most importantly 最重要的是", "wb": "important + -ly → importantly"}, "68": {"w": "cheap.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/tʃiːp/", "mean": "便宜的", "se": "表语", "lk": [[56, "subject · 主语"], [57, "linking verb · 系动词"], [67, "adverbial · 状语"]]}, "69": {"w": "In", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……年", "se": "介词", "lk": [[70, "object of a preposition · 介词宾语", "105 CE", "介词宾语"], [71, "attribute · 定语"]], "ch": "in 105 CE 在公元 105 年"}, "70": {"w": "105", "pos": "num", "posL": "Numeral · 数词", "ipa": "one hundred and five · /wʌn ˈhʌndrəd ən faɪv/", "mean": "公元 105 年（与 CE 连用）", "se": "介词宾语", "lk": [[69, "preposition · 介词"], [71, "attribute · 定语"]], "ch": "in 105 CE 在公元 105 年"}, "71": {"w": "CE,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˌsiː ˈiː/", "mean": "公元", "se": "定语", "lk": [[69, "preposition · 介词"], [70, "object of a preposition · 介词宾语"]], "ch": "in 105 CE 在公元 105 年", "wb": "CE 是 Common Era 的缩写"}, "72": {"w": "Cai", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún", "mean": "蔡伦", "se": "主语", "lk": [[74, "predicate · 谓语"], [76, "object · 宾语"]], "head": "Cai Lun", "grp": [72, 73]}, "73": {"w": "Lun", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún", "mean": "蔡伦", "se": "主语", "lk": [[74, "predicate · 谓语"], [76, "object · 宾语"]], "head": "Cai Lun", "grp": [72, 73]}, "74": {"w": "showed", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/ʃəʊd/", "mean": "展示了", "se": "谓语", "lk": [[72, "subject · 主语", "Cai Lun", "主语"], [76, "object · 宾语", "his creation", "宾语"], [79, "object of a preposition · 介词宾语"]], "ch": "show sth. to sb. 把某物展示给某人看"}, "75": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（蔡伦的）", "se": "限定词", "lk": [[72, "subject · 主语", "Cai Lun", "主语"], [76, "object · 宾语"]]}, "76": {"w": "creation", "pos": "noun", "posL": "Noun · 名词", "ipa": "/kriˈeɪʃən/", "mean": "发明成果（造出的纸）", "se": "宾语", "lk": [[74, "predicate · 谓语"], [75, "determiner · 限定词"], [77, "preposition · 介词"]], "ch": "show sth. to sb. 把某物展示给某人看", "wb": "create → creation 创造物"}, "77": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "给（引出展示的对象）", "se": "介词", "lk": [[74, "predicate · 谓语"], [76, "object · 宾语"], [79, "object of a preposition · 介词宾语", "the emperor", "介词宾语"]], "ch": "show sth. to sb. 把某物展示给某人看"}, "78": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ði/", "mean": "指蔡伦所侍奉的皇帝", "se": "冠词", "lk": [[79, "object of a preposition · 介词宾语"]]}, "79": {"w": "emperor.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈempərə/", "mean": "皇帝", "se": "介词宾语", "lk": [[74, "predicate · 谓语"], [77, "preposition · 介词"]]}, "80": {"w": "The", "pos": "det", "posL": "Article · 冠词", "ipa": "/ði/", "mean": "指上句的皇帝", "se": "冠词", "lk": [[81, "subject · 主语"]]}, "81": {"w": "emperor", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈempərə/", "mean": "皇帝", "se": "主语", "lk": [[82, "linking verb · 系动词"], [86, "predicate · 谓语"]]}, "82": {"w": "was", "pos": "verb", "posL": "Linking verb · 系动词", "ipa": "/wəz/", "mean": "感到（引出皇帝的心情）", "se": "系动词", "lk": [[81, "subject · 主语"], [84, "predicative · 表语"]]}, "83": {"w": "very", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈveri/", "mean": "很", "se": "状语", "lk": [[84, "predicative · 表语"]]}, "84": {"w": "pleased", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/pliːzd/", "mean": "高兴的、满意的", "se": "表语", "lk": [[81, "subject · 主语"], [82, "linking verb · 系动词"], [83, "adverbial · 状语"]]}, "85": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[86, "predicate · 谓语"], [84, "predicate · 谓语", "was very pleased", "谓语"]]}, "86": {"w": "praised", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/preɪzd/", "mean": "称赞了", "se": "谓语", "lk": [[81, "subject · 主语"], [87, "object · 宾语", "Cai Lun", "宾语"], [89, "preposition · 介词"]], "ch": "praise sb. for sth. 因某事称赞某人"}, "87": {"w": "Cai", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún", "mean": "蔡伦", "se": "宾语", "lk": [[86, "predicate · 谓语"], [89, "preposition · 介词"]], "head": "Cai Lun", "grp": [87, 88]}, "88": {"w": "Lun", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "Cài Lún", "mean": "蔡伦", "se": "宾语", "lk": [[86, "predicate · 谓语"], [89, "preposition · 介词"]], "head": "Cai Lun", "grp": [87, 88]}, "89": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "因为（引出称赞的原因）", "se": "介词", "lk": [[86, "predicate · 谓语"], [92, "object of a preposition · 介词宾语"]], "ch": "praise sb. for sth. 因某事称赞某人"}, "90": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（蔡伦的）", "se": "限定词", "lk": [[87, "object · 宾语", "Cai Lun", "宾语"], [92, "object of a preposition · 介词宾语"]]}, "91": {"w": "great", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɡreɪt/", "mean": "杰出的", "se": "定语", "lk": [[92, "object of a preposition · 介词宾语"]]}, "92": {"w": "work.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːk/", "mean": "工作成果（造纸的成就）", "se": "介词宾语", "lk": [[89, "preposition · 介词"], [90, "determiner · 限定词"], [91, "attribute · 定语"]]}}, "p5": {"0": {"w": "Later", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈleɪtə/", "mean": "后来", "se": "时间状语", "lk": [[1, "time adverbial · 时间状语"], [7, "predicate · 谓语"]], "ch": "later on 后来"}, "1": {"w": "on,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ɒn/", "mean": "与 later 连用，指后来", "se": "时间状语", "lk": [[0, "time adverbial · 时间状语"]], "ch": "later on 后来"}, "2": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指前文介绍的技术", "se": "冠词", "lk": [[4, "subject · 主语"]]}, "3": {"w": "papermaking", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpeɪpəˌmeɪkɪŋ/", "mean": "造纸", "se": "定语", "lk": [[4, "subject · 主语"]], "wb": "paper + making → papermaking"}, "4": {"w": "technique", "pos": "noun", "posL": "Noun · 名词", "ipa": "/tekˈniːk/", "mean": "技术", "se": "主语", "lk": [[3, "attribute · 定语"], [7, "predicate · 谓语"], [16, "predicate · 谓语"]]}, "5": {"w": "not", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/nɒt/", "mean": "与 only 连用，表示不只如此", "se": "状语", "lk": [[6, "adverbial · 状语"], [14, "conjunction · 连词"], [15, "adverbial · 状语"]], "ch": "not only … but also … 不但……而且……"}, "6": {"w": "only", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈəʊnli/", "mean": "仅仅", "se": "状语", "lk": [[5, "adverbial · 状语"], [7, "predicate · 谓语"], [15, "adverbial · 状语"]], "ch": "not only … but also … 不但……而且……"}, "7": {"w": "speeded", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/ˈspiːdɪd/", "mean": "加快了", "se": "谓语", "lk": [[4, "subject · 主语"], [8, "particle · 小品词"], [10, "object · 宾语"]], "ch": "speed up 加快", "wb": "speed → speeded（过去式，也作 sped）"}, "8": {"w": "up", "pos": "part", "posL": "Particle · 小品词", "ipa": "/ʌp/", "mean": "与 speeded 构成加快之意", "se": "小品词", "lk": [[7, "predicate · 谓语"], [10, "object · 宾语"]], "ch": "speed up 加快"}, "9": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指中国文化的发展", "se": "冠词", "lk": [[10, "object · 宾语"]]}, "10": {"w": "development", "pos": "noun", "posL": "Noun · 名词", "ipa": "/dɪˈveləpmənt/", "mean": "发展", "se": "宾语", "lk": [[7, "predicate · 谓语"], [11, "preposition · 介词"], [13, "object of a preposition · 介词宾语"]], "wb": "develop + -ment → development"}, "11": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……的（说明什么得到发展）", "se": "介词", "lk": [[10, "object · 宾语"], [13, "object of a preposition · 介词宾语"]]}, "12": {"w": "Chinese", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˌtʃaɪˈniːz/", "mean": "中国的", "se": "定语", "lk": [[13, "object of a preposition · 介词宾语"]]}, "13": {"w": "culture,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈkʌltʃə/", "mean": "文化", "se": "介词宾语", "lk": [[11, "preposition · 介词"], [12, "attribute · 定语"]]}, "14": {"w": "but", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/bət/", "mean": "而且", "se": "连词", "lk": [[5, "adverbial · 状语"], [15, "adverbial · 状语"], [16, "predicate · 谓语"]], "ch": "not only … but also … 不但……而且……"}, "15": {"w": "also", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɔːlsəʊ/", "mean": "也", "se": "状语", "lk": [[14, "conjunction · 连词"], [16, "predicate · 谓语"]], "ch": "not only … but also … 不但……而且……"}, "16": {"w": "changed", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/tʃeɪndʒd/", "mean": "改变了", "se": "谓语", "lk": [[4, "subject · 主语"], [7, "predicate · 谓语"], [17, "object · 宾语"]]}, "17": {"w": "civilizations", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ˌsɪvəlaɪˈzeɪʃənz/", "mean": "各地的文明", "se": "宾语", "lk": [[16, "predicate · 谓语"], [18, "preposition · 介词"]]}, "18": {"w": "around", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əˈraʊnd/", "mean": "遍及", "se": "介词", "lk": [[17, "object · 宾语"], [20, "object of a preposition · 介词宾语"]], "ch": "around the world 世界各地"}, "19": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指整个世界", "se": "冠词", "lk": [[20, "object of a preposition · 介词宾语"]], "ch": "around the world 世界各地"}, "20": {"w": "world.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːld/", "mean": "世界", "se": "介词宾语", "lk": [[18, "preposition · 介词"], [19, "article · 冠词"]], "ch": "around the world 世界各地"}, "21": {"w": "It", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɪt/", "mean": "它（上一句的造纸技术）", "se": "主语", "lk": [[4, "referent · 指代对象", "the papermaking technique", "指代对象"], [23, "predicate · 谓语"], [30, "predicate · 谓语"]]}, "22": {"w": "first", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/fɜːst/", "mean": "首先", "se": "状语", "lk": [[23, "predicate · 谓语"], [29, "adverbial · 状语"]]}, "23": {"w": "spread", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/spred/", "mean": "传播开来", "se": "谓语", "lk": [[21, "subject · 主语"], [24, "preposition · 介词"], [27, "object of a preposition · 介词宾语"]], "ch": "spread to … 传播到……", "wb": "spread 的原形、过去式和过去分词同形"}, "24": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "到（传播的目的地）", "se": "介词", "lk": [[23, "predicate · 谓语"], [27, "object of a preposition · 介词宾语", "China’s neighbouring countries", "介词宾语"]], "ch": "spread to … 传播到……"}, "25": {"w": "China’s", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈtʃaɪnəz/", "mean": "中国的", "se": "定语", "lk": [[26, "attribute · 定语"], [27, "object of a preposition · 介词宾语"]], "ch": "China’s neighbouring countries 中国的邻国", "wb": "China + ’s 表示所属"}, "26": {"w": "neighbouring", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈneɪbərɪŋ/", "mean": "邻近的", "se": "定语", "lk": [[25, "attribute · 定语"], [27, "object of a preposition · 介词宾语"]], "ch": "China’s neighbouring countries 中国的邻国", "wb": "neighbour + -ing → neighbouring"}, "27": {"w": "countries", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ˈkʌntriz/", "mean": "国家", "se": "介词宾语", "lk": [[24, "preposition · 介词"], [25, "attribute · 定语"], [26, "attribute · 定语"]], "ch": "China’s neighbouring countries 中国的邻国"}, "28": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[23, "predicate · 谓语"], [30, "predicate · 谓语"]]}, "29": {"w": "finally", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈfaɪnəli/", "mean": "最终", "se": "状语", "lk": [[22, "adverbial · 状语"], [30, "predicate · 谓语"]]}, "30": {"w": "reached", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/riːtʃt/", "mean": "传到了", "se": "谓语", "lk": [[21, "subject · 主语"], [31, "object · 宾语"], [32, "preposition · 介词"]]}, "31": {"w": "Europe", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈjʊərəp/", "mean": "欧洲", "se": "宾语", "lk": [[30, "predicate · 谓语"], [32, "preposition · 介词"]]}, "32": {"w": "through", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/θruː/", "mean": "经过（传播的途经地）", "se": "介词", "lk": [[30, "predicate · 谓语"], [34, "object of a preposition · 介词宾语", "Arab countries", "介词宾语"]], "ch": "through Arab countries 经由阿拉伯国家"}, "33": {"w": "Arab", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈærəb/", "mean": "阿拉伯的", "se": "定语", "lk": [[34, "object of a preposition · 介词宾语"]], "ch": "through Arab countries 经由阿拉伯国家"}, "34": {"w": "countries", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ˈkʌntriz/", "mean": "国家", "se": "介词宾语", "lk": [[32, "preposition · 介词"], [33, "attribute · 定语"]], "ch": "through Arab countries 经由阿拉伯国家"}, "35": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……时期", "se": "介词", "lk": [[37, "attribute · 定语"], [38, "object of a preposition · 介词宾语"]], "ch": "in the 12th century 在十二世纪"}, "36": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指第十二世纪", "se": "冠词", "lk": [[38, "object of a preposition · 介词宾语"]], "ch": "in the 12th century 在十二世纪"}, "37": {"w": "12th", "pos": "num", "posL": "Numeral · 数词", "ipa": "twelfth · /twelfθ/", "mean": "第十二", "se": "定语", "lk": [[36, "article · 冠词"], [38, "object of a preposition · 介词宾语"]], "ch": "in the 12th century 在十二世纪", "wb": "twelve → twelfth → 12th"}, "38": {"w": "century.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈsentʃəri/", "mean": "世纪", "se": "介词宾语", "lk": [[35, "preposition · 介词"], [37, "attribute · 定语"]], "ch": "in the 12th century 在十二世纪"}, "39": {"w": "When", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/wen/", "mean": "当……时", "se": "连词", "lk": [[41, "subject · 主语"], [46, "predicate · 谓语", "came together", "谓语"], [52, "predicate · 谓语"]]}, "40": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指用纸这件事", "se": "冠词", "lk": [[41, "subject · 主语"]]}, "41": {"w": "use", "pos": "noun", "posL": "Noun · 名词", "ipa": "/juːs/", "mean": "使用", "se": "主语", "lk": [[42, "preposition · 介词"], [43, "object of a preposition · 介词宾语"], [46, "predicate · 谓语", "came together", "谓语"]], "wb": "名词 use 末尾读 /s/，动词 use 末尾读 /z/"}, "42": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "引出所使用的材料", "se": "介词", "lk": [[41, "subject · 主语"], [43, "object of a preposition · 介词宾语"]]}, "43": {"w": "paper", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpeɪpə/", "mean": "纸", "se": "介词宾语", "lk": [[41, "subject · 主语"], [42, "preposition · 介词"]]}, "44": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "和", "se": "连词", "lk": [[41, "subject · 主语"], [45, "subject · 主语"]]}, "45": {"w": "printing", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈprɪntɪŋ/", "mean": "印刷", "se": "主语", "lk": [[41, "subject · 主语"], [44, "conjunction · 连词"], [46, "predicate · 谓语", "came together", "谓语"]]}, "46": {"w": "came", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/keɪm/", "mean": "结合到一起了（与 together 连用）", "se": "谓语", "lk": [[41, "subject · 主语"], [45, "subject · 主语"], [47, "adverbial · 状语"]], "ch": "come together 结合起来", "wb": "come → came（过去式）"}, "47": {"w": "together", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/təˈɡeðə/", "mean": "在一起", "se": "状语", "lk": [[45, "subject · 主语"], [46, "predicate · 谓语"]], "ch": "come together 结合起来"}, "48": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……期间", "se": "介词", "lk": [[49, "attribute · 定语"], [50, "object of a preposition · 介词宾语"]]}, "49": {"w": "later", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈleɪtə/", "mean": "后来的", "se": "定语", "lk": [[50, "object of a preposition · 介词宾语"]]}, "50": {"w": "centuries,", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/ˈsentʃəriz/", "mean": "若干世纪", "se": "介词宾语", "lk": [[48, "preposition · 介词"], [49, "attribute · 定语"]], "wb": "century → centuries（复数）"}, "51": {"w": "it", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɪt/", "mean": "这件事（纸与印刷结合）", "se": "主语", "lk": [[52, "predicate · 谓语"], [43, "referent · 指代对象", "the use of paper and printing came together", "指代对象"]], "ch": "come together 结合起来"}, "52": {"w": "led", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/led/", "mean": "导致了", "se": "谓语", "lk": [[51, "subject · 主语"], [53, "preposition · 介词"], [56, "object of a preposition · 介词宾语", "a rapid increase", "介词宾语"]], "ch": "lead to … 导致……", "wb": "lead → led（过去式）"}, "53": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "引出所导致的结果", "se": "介词", "lk": [[52, "predicate · 谓语"], [56, "object of a preposition · 介词宾语"]], "ch": "lead to … 导致……"}, "54": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一次", "se": "冠词", "lk": [[56, "object of a preposition · 介词宾语"]]}, "55": {"w": "rapid", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈræpɪd/", "mean": "迅速的", "se": "定语", "lk": [[56, "object of a preposition · 介词宾语"]], "ch": "a rapid increase in … ……的快速增长"}, "56": {"w": "increase", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈɪŋkriːs/", "mean": "增长", "se": "介词宾语", "lk": [[53, "preposition · 介词"], [55, "attribute · 定语"], [57, "preposition · 介词"]], "ch": "a rapid increase in … ……的快速增长", "wb": "名词 increase 重音在第一音节"}, "57": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……方面（指出增长的是哪一项）", "se": "介词", "lk": [[56, "object of a preposition · 介词宾语"], [59, "object of a preposition · 介词宾语"]], "ch": "a rapid increase in … ……的快速增长"}, "58": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指书籍的数量", "se": "冠词", "lk": [[59, "object of a preposition · 介词宾语"]], "ch": "the number of books 书籍的数量"}, "59": {"w": "number", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈnʌmbə/", "mean": "数量", "se": "介词宾语", "lk": [[57, "preposition · 介词"], [60, "preposition · 介词"], [61, "object of a preposition · 介词宾语"]], "ch": "the number of books 书籍的数量"}, "60": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "引出所计数的事物", "se": "介词", "lk": [[59, "object of a preposition · 介词宾语"], [61, "object of a preposition · 介词宾语"]], "ch": "the number of books 书籍的数量"}, "61": {"w": "books.", "pos": "noun", "posL": "Plural noun · 复数名词", "ipa": "/bʊks/", "mean": "书籍", "se": "介词宾语", "lk": [[59, "object of a preposition · 介词宾语"], [60, "preposition · 介词"]], "ch": "the number of books 书籍的数量"}, "62": {"w": "This", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ðɪs/", "mean": "这（上句所说的书籍数量迅速增长）", "se": "主语", "lk": [[56, "referent · 指代对象", "a rapid increase in the number of books", "指代对象"], [63, "predicate · 谓语"]]}, "63": {"w": "resulted", "pos": "verb", "posL": "Past tense · 动词过去式", "ipa": "/rɪˈzʌltɪd/", "mean": "导致了", "se": "谓语", "lk": [[62, "subject · 主语"], [64, "preposition · 介词"], [67, "object of a preposition · 介词宾语"], [70, "adverbial · 状语", "creating the world we have today", "状语"]], "ch": "result in … 导致……"}, "64": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "引出产生的结果", "se": "介词", "lk": [[63, "predicate · 谓语"], [67, "object of a preposition · 介词宾语"]], "ch": "result in … 导致……"}, "65": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一次", "se": "冠词", "lk": [[67, "object of a preposition · 介词宾语"]]}, "66": {"w": "new", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/njuː/", "mean": "新的", "se": "定语", "lk": [[67, "object of a preposition · 介词宾语"]], "ch": "a new birth of knowledge 知识的新生"}, "67": {"w": "birth", "pos": "noun", "posL": "Noun · 名词", "ipa": "/bɜːθ/", "mean": "新生（指知识重新蓬勃发展）", "se": "介词宾语", "lk": [[64, "preposition · 介词"], [66, "attribute · 定语"], [69, "object of a preposition · 介词宾语"]], "ch": "a new birth of knowledge 知识的新生"}, "68": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "引出获得新生的事物", "se": "介词", "lk": [[67, "object of a preposition · 介词宾语"], [69, "object of a preposition · 介词宾语"]], "ch": "a new birth of knowledge 知识的新生"}, "69": {"w": "knowledge,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈnɒlɪdʒ/", "mean": "知识", "se": "介词宾语", "lk": [[67, "object of a preposition · 介词宾语"], [68, "preposition · 介词"]], "ch": "a new birth of knowledge 知识的新生"}, "70": {"w": "creating", "pos": "verb", "posL": "-ing form · 动词 -ing 形式", "ipa": "/kriˈeɪtɪŋ/", "mean": "从而创造出", "se": "状语", "lk": [[63, "predicate · 谓语"], [72, "object · 宾语"]]}, "71": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "指我们今天生活的这个世界", "se": "冠词", "lk": [[72, "object · 宾语"]]}, "72": {"w": "world", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːld/", "mean": "世界", "se": "宾语", "lk": [[70, "adverbial · 状语"], [74, "relative clause · 定语从句", "we have today", "定语从句"]]}, "73": {"w": "we", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/wiː/", "mean": "我们（今天的人们）", "se": "主语", "lk": [[72, "antecedent · 先行词"], [74, "predicate · 谓语"]]}, "74": {"w": "have", "pos": "verb", "posL": "Verb · 动词", "ipa": "/hæv/", "mean": "拥有", "se": "谓语", "lk": [[72, "referent · 指代对象"], [73, "subject · 主语"], [75, "adverbial · 状语"]]}, "75": {"w": "today.", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/təˈdeɪ/", "mean": "如今", "se": "状语", "lk": [[74, "predicate · 谓语"]]}}};
    const wa = new Audio(); wa.preload = 'none'; let waEnd = 0, waKey = '';
    // 朗读文件整个取进内存（blob）再放：线上的静态托管不认分段请求，直接给网址时 Chrome 跳不到中间——暂停后接着读会从这一段开头重来，点词会从这一段第一个词一个一个读过去
    const BLOBS = new Map(), BLOB_OK = new Map(), BLOB_NO = new Set();          // BLOB_NO：取不到的（离线、404），只好直接用网址
    const blobGet = (url) => { if (url && !BLOBS.has(url)) BLOBS.set(url, fetch(url).then((r) => (r.ok ? r.blob() : null)).then((b) => { if (b && !dead) BLOB_OK.set(url, URL.createObjectURL(b)); else BLOB_NO.add(url); }).catch(() => { BLOB_NO.add(url); })); return BLOBS.get(url); };
    const blobReady = (url) => BLOB_OK.has(url) || BLOB_NO.has(url);
    const srcOf = (url) => BLOB_OK.get(url) || url;
    let AURL = '';
    const audUse = () => { const u = BLOB_OK.get(AURL); if (u && audio.src !== u) { audio.src = u; audio.playbackRate = S.rate; } };          // 整段朗读要跳、要放之前：取进内存的那份到了就换上（换完马上定位）
    const audAt = (t) => {          // 整段朗读从第 t 秒接着放。刚翻到这一段、网又慢，内存里那份还没到：画面先按不出声的时钟走，到了再从那一刻接上声音（直接给网址的话 Chrome 跳不到第 t 秒，会从开头读）
      if (t < 0.05 || blobReady(AURL)) { audUse(); try { audio.currentTime = t; } catch {} audio.play().catch(() => { fake = { t }; }); return; }
      const key = AURL; fake = { t, bridge: true };
      blobGet(key).then(() => { if (dead || AURL !== key || !fake?.bridge) return; if (fake.paused) { fake = null; return; } const tt = fake.t; fake = null; audAt(tt); });          // 中途暂停了：等按继续时再从停的地方放
    };
    const cleanW = (t) => String(t || '').replace(/^[“"(‘']+|[”"),.!?;:’'—]+$/g, '').replace(/[“”]/g, '').trim();
    let WAT = 0;
    const sayItem = (text) => {          // 读一个词或短语：单独合成的那一段，不从整句里切
      const idx = WAUD[CUR] || {}, k = cleanW(text), r = idx[k] || idx[k.toLowerCase()] || idx[k.charAt(0).toUpperCase() + k.slice(1)]; if (!r) return false;
      const url = audioUrl(`words_${CUR}.m4a`), key = CUR, my = ++WAT; audio.pause();
      if (!blobReady(url)) {          // 这一段的单词录音还没取进内存：等它到了再读这个词（直接给网址的话 Chrome 跳不到这个词，会从这一段第一个词读起）
        wa.muted = true; wa.play().catch(() => {}); wa.pause();          // 先在这次点击里让它放一下（不出声），Safari 才允许等一会儿再放
        blobGet(url).then(() => { if (!dead && my === WAT && CUR === key && S.mode !== 'play') sayItem(text); });          // 只读最后点的那个；这期间又接着读课文了就不读了
        return true;
      }
      const src = srcOf(url); if (waKey !== src) { wa.src = src; waKey = src; }
      wa.muted = false; try { wa.currentTime = r[0]; } catch {} waEnd = r[1] + 0.03; wa.play().catch(() => {}); return true;
    };
    wa.addEventListener('timeupdate', () => { if (waEnd && wa.currentTime >= waEnd) { wa.pause(); waEnd = 0; } });
    const ENTMAP = {"p1": {"words": {"0": {"ent": "", "focus": 2, "play": false}, "1": {"ent": "", "focus": 2}, "2": {"ent": "", "focus": 2, "play": false}, "3": {"ent": "room", "focus": 4}, "4": {"ent": "room", "focus": 4}, "5": {"ent": "emptyRacks", "focus": 9, "play": 5, "ground": "", "viz": "without"}, "6": {"ent": "books", "focus": 6}, "7": {"ent": "newspapers", "focus": 7}, "8": {"ent": "", "focus": 9}, "9": {"ent": "magazines", "focus": 9, "viz": "magazines"}, "10": {"ent": "media", "focus": 17}, "11": {"ent": "media", "focus": 17, "play": false, "ground": ""}, "12": {"ent": "media", "focus": 17}, "13": {"ent": "media", "focus": 17}, "14": {"ent": "media", "focus": 17, "play": 14}, "15": {"ent": "media", "focus": 17, "play": 14, "ground": "paper"}, "16": {"ent": "paper", "focus": 17}, "17": {"ent": "paper", "focus": 17}, "18": {"ent": "paper", "focus": 18}, "19": {"ent": "", "focus": 19}, "20": {"ent": "", "focus": 20, "play": false, "ground": ""}, "21": {"ent": "", "focus": 21}, "22": {"ent": "", "focus": 22}, "23": {"ent": "", "focus": 23}, "24": {"ent": "", "focus": 24, "play": false}, "25": {"ent": "", "focus": 25}, "26": {"ent": "", "focus": 26, "play": false, "ground": ""}, "27": {"ent": "info", "focus": 31}, "28": {"ent": "info", "focus": 31}, "29": {"ent": "info", "focus": 31}, "30": {"ent": "info", "focus": 31, "play": false, "ground": ""}, "31": {"ent": "info", "focus": 31}, "32": {"ent": "info", "focus": 32}, "33": {"ent": "city", "focus": 36, "play": 33}, "34": {"ent": "city", "focus": 36}, "35": {"ent": "city", "focus": 36}, "36": {"ent": "city", "focus": 36}}, "pins": {"books": "books", "newspapers": "newspapers", "magazines": "magazines"}, "pick": ["books", "newspapers", "magazines"]}, "p2": {"words": {"0": {"ent": "materials", "focus": 5, "play": false, "ground": ""}, "1": {"ent": "", "focus": 2}, "2": {"ent": "", "focus": 2}, "3": {"ent": "materials", "focus": 6}, "4": {"ent": "materials", "focus": 6}, "5": {"ent": "materials", "focus": 6}, "6": {"ent": "", "focus": 10, "play": false}, "7": {"ent": "materials", "focus": 10, "play": 6}, "8": {"ent": "", "focus": 10}, "9": {"ent": "ink", "focus": 10, "play": 6}, "10": {"ent": "ink", "focus": 10, "play": 6, "ground": "materials"}, "11": {"ent": "", "focus": 14}, "12": {"ent": "", "focus": 14, "play": false, "ground": ""}, "13": {"ent": "bone", "focus": 14}, "14": {"ent": "bone", "focus": 14}, "15": {"ent": "bronze", "focus": 16}, "16": {"ent": "bronze", "focus": 16}, "17": {"ent": "stone", "focus": 17}, "18": {"ent": "wood", "focus": 18}, "19": {"ent": "bamboo", "focus": 19}, "20": {"ent": "", "focus": 22}, "21": {"ent": "", "focus": 22}, "22": {"ent": "silk", "focus": 22}, "23": {"ent": "", "focus": 27, "play": false, "ground": ""}, "24": {"ent": "", "focus": 27}, "25": {"ent": "", "focus": 27}, "26": {"ent": "", "focus": 27}, "27": {"ent": "", "focus": 27}, "28": {"ent": "", "focus": 27}, "29": {"ent": "early", "focus": 36, "play": false}, "30": {"ent": "", "focus": 36}, "31": {"ent": "early", "focus": 36}, "32": {"ent": "early", "focus": 36}, "33": {"ent": "early", "focus": 36}, "34": {"ent": "early", "focus": 36}, "35": {"ent": "early", "focus": 36, "play": false, "ground": ""}, "36": {"ent": "early", "focus": 36}, "37": {"ent": "early", "focus": 44, "play": 39}, "38": {"ent": "early", "focus": 44, "play": 39, "ground": "jute"}, "39": {"ent": "jute", "focus": 40}, "40": {"ent": "fibres2", "focus": 41}, "41": {"ent": "fibres2", "focus": 41}, "42": {"ent": "fibres2", "focus": 44, "play": 39}, "43": {"ent": "fibres2", "focus": 44, "play": 39, "ground": "jute"}, "44": {"ent": "jute", "focus": 44}, "45": {"ent": "", "focus": 45}, "46": {"ent": "materials", "focus": 49}, "47": {"ent": "materials", "focus": 49, "play": false, "ground": ""}, "48": {"ent": "materials", "focus": 49}, "49": {"ent": "materials", "focus": 49}, "50": {"ent": "", "focus": 52, "play": false}, "51": {"ent": "", "focus": 52}, "52": {"ent": "scribe", "focus": 54}, "53": {"ent": "", "focus": 56}, "54": {"ent": "", "focus": 56, "play": false}, "55": {"ent": "", "focus": 56}, "56": {"ent": "heap", "focus": 56, "play": 55}, "57": {"ent": "", "focus": 59}, "58": {"ent": "coins", "focus": 59}, "59": {"ent": "coins", "focus": 59}}, "pins": {"bone": "animal bones", "bronze": "bronze ware", "stone": "stones", "wood": "wood", "bamboo": "bamboo", "silk": "silk", "early": "paper", "jute": "jute", "fibres2": "fibre"}, "pick": ["bone", "bronze", "stone", "wood", "bamboo", "silk", "early", "jute", "fibres2"]}, "p3": {"words": {"0": {"ent": "cailun", "focus": 4, "play": false, "ground": ""}, "1": {"ent": "cailun", "focus": 4}, "2": {"ent": "cailun", "focus": 4}, "3": {"ent": "cailun", "focus": 4}, "4": {"ent": "cailun", "focus": 7, "play": false, "ground": "workArea"}, "5": {"ent": "workArea", "focus": 18}, "6": {"ent": "palace", "focus": 7}, "7": {"ent": "workArea", "focus": 18}, "8": {"ent": "workArea", "focus": 10, "play": false, "ground": "emperor"}, "9": {"ent": "emperor", "focus": 10}, "10": {"ent": "emperor", "focus": 10}, "11": {"ent": "", "focus": 15, "play": false, "ground": ""}, "12": {"ent": "", "focus": 15}, "13": {"ent": "", "focus": 15}, "14": {"ent": "", "focus": 15}, "15": {"ent": "", "focus": 15}, "16": {"ent": "cailun", "focus": 18}, "17": {"ent": "cailun", "focus": 18}, "18": {"ent": "cailun", "focus": 21, "play": 16}, "19": {"ent": "cailun", "focus": 21}, "20": {"ent": "", "focus": 25, "play": false, "ground": ""}, "21": {"ent": "", "focus": 25, "play": false}, "22": {"ent": "", "focus": 25}, "23": {"ent": "", "focus": 25, "play": false}, "24": {"ent": "", "focus": 25}, "25": {"ent": "", "focus": 25}, "26": {"ent": "trials", "focus": 35}, "27": {"ent": "trials", "focus": 35}, "28": {"ent": "", "focus": 35, "play": false, "ground": ""}, "29": {"ent": "", "focus": 35, "play": false}, "30": {"ent": "trials", "focus": 35}, "31": {"ent": "", "focus": 35}, "32": {"ent": "", "focus": 35, "play": false}, "33": {"ent": "", "focus": 35, "play": false, "ground": ""}, "34": {"ent": "", "focus": 35, "play": false}, "35": {"ent": "trials", "focus": 35, "play": 27}, "36": {"ent": "", "focus": 39}, "37": {"ent": "trials", "focus": 39}, "38": {"ent": "", "focus": 39, "play": false}, "39": {"ent": "trials", "focus": 39}, "40": {"ent": "", "focus": 40, "play": false, "ground": ""}, "41": {"ent": "", "focus": 41}, "42": {"ent": "", "focus": 42}, "43": {"ent": "", "focus": 43}, "44": {"ent": "", "focus": 44}, "45": {"ent": "", "focus": 45, "play": false, "ground": ""}, "46": {"ent": "peel", "focus": 48}, "47": {"ent": "peel", "focus": 48}, "48": {"ent": "peel", "focus": 48}, "49": {"ent": "peel", "focus": 49, "play": false, "ground": "tree"}, "50": {"ent": "tree", "focus": 50}, "51": {"ent": "clothes", "focus": 54, "play": false}, "52": {"ent": "", "focus": 54}, "53": {"ent": "clothes", "focus": 54, "play": false}, "54": {"ent": "clothes", "focus": 54}, "55": {"ent": "", "focus": 57, "play": false, "ground": ""}, "56": {"ent": "", "focus": 57}, "57": {"ent": "", "focus": 57}, "58": {"ent": "cailun", "focus": 59}, "59": {"ent": "cailun", "focus": 59}, "60": {"ent": "cailun", "focus": 60, "play": 58}, "61": {"ent": "idea", "focus": 77}, "62": {"ent": "idea", "focus": 77}, "63": {"ent": "", "focus": 64}, "64": {"ent": "bark", "focus": 64}, "65": {"ent": "plants", "focus": 66}, "66": {"ent": "plants", "focus": 66}, "67": {"ent": "", "focus": 69}, "68": {"ent": "rags", "focus": 69}, "69": {"ent": "rags", "focus": 69}, "70": {"ent": "", "focus": 74, "play": false}, "71": {"ent": "", "focus": 74, "play": false}, "72": {"ent": "", "focus": 74, "play": false}, "73": {"ent": "", "focus": 74}, "74": {"ent": "idea", "focus": 77, "play": 75}, "75": {"ent": "idea", "focus": 80}, "76": {"ent": "idea", "focus": 80}, "77": {"ent": "idea", "focus": 80}, "78": {"ent": "idea", "focus": 80}, "79": {"ent": "", "focus": 80}, "80": {"ent": "writing3", "focus": 81, "play": 79}, "81": {"ent": "writing3", "focus": 81, "play": 79, "ground": "idea"}}, "pins": {"cailun": "Cai Lun", "emperor": "emperor", "palace": "palace", "clothes": "clothes", "bark": "bark", "plants": "plants", "rags": "clothes", "idea": "material", "tree": "trees", "peel": "bark"}, "pick": ["cailun", "emperor", "palace", "clothes", "bark", "plants", "rags", "idea", "tree", "peel"]}, "p4": {"words": {"0": {"ent": "", "focus": 7, "play": false, "ground": ""}, "1": {"ent": "", "focus": 7}, "2": {"ent": "", "focus": 7}, "3": {"ent": "", "focus": 7}, "4": {"ent": "", "focus": 7, "play": false, "ground": ""}, "5": {"ent": "cailun", "focus": 7}, "6": {"ent": "cailun", "focus": 7}, "7": {"ent": "", "focus": 7}, "8": {"ent": "ingredients", "focus": 10}, "9": {"ent": "ingredients", "focus": 10}, "10": {"ent": "ingredients", "focus": 10}, "11": {"ent": "", "focus": 12, "play": false}, "12": {"ent": "water", "focus": 12, "play": 12}, "13": {"ent": "", "focus": 14}, "14": {"ent": "water", "focus": 16, "play": 14}, "15": {"ent": "ingredients", "focus": 16, "play": false, "ground": "water"}, "16": {"ent": "water", "focus": 16}, "17": {"ent": "", "focus": 19}, "18": {"ent": "lump", "focus": 19}, "19": {"ent": "lump", "focus": 19}, "20": {"ent": "", "focus": 21, "play": false}, "21": {"ent": "lump", "focus": 21, "play": 21}, "22": {"ent": "bits", "focus": 23, "play": 22}, "23": {"ent": "bits", "focus": 23, "play": 22}, "24": {"ent": "", "focus": 25}, "25": {"ent": "vatMix", "focus": 28, "play": 25}, "26": {"ent": "bits", "focus": 26, "play": 25, "ground": "vatWater"}, "27": {"ent": "vatWater", "focus": 28}, "28": {"ent": "vatMix", "focus": 28}, "29": {"ent": "", "focus": 31}, "30": {"ent": "pulp", "focus": 31}, "31": {"ent": "pulp", "focus": 31}, "32": {"ent": "", "focus": 33, "play": false}, "33": {"ent": "poured", "focus": 36, "play": 32}, "34": {"ent": "poured", "focus": 36, "play": 32, "ground": "screen"}, "35": {"ent": "screen", "focus": 37}, "36": {"ent": "slats", "focus": 37}, "37": {"ent": "screen", "focus": 37}, "38": {"ent": "fibre", "focus": 41, "play": 33}, "39": {"ent": "fibre", "focus": 41}, "40": {"ent": "fibre", "focus": 41}, "41": {"ent": "fibre", "focus": 41}, "42": {"ent": "", "focus": 44}, "43": {"ent": "wet", "focus": 44}, "44": {"ent": "wet", "focus": 44}, "45": {"ent": "", "focus": 46, "play": false}, "46": {"ent": "wet", "focus": 46, "play": 46}, "47": {"ent": "", "focus": 48}, "48": {"ent": "pressing", "focus": 48, "play": 48, "viz": "pressed"}, "49": {"ent": "", "focus": 51}, "50": {"ent": "stack", "focus": 51, "play": 48}, "51": {"ent": "stack", "focus": 51}, "52": {"ent": "", "focus": 54, "play": false, "ground": ""}, "53": {"ent": "workers", "focus": 54}, "54": {"ent": "workers", "focus": 54}, "55": {"ent": "sheet", "focus": 56}, "56": {"ent": "sheet", "focus": 56}, "57": {"ent": "", "focus": 58, "play": false}, "58": {"ent": "sheet", "focus": 58, "viz": "soft"}, "59": {"ent": "sheet", "focus": 59, "viz": "light"}, "60": {"ent": "sheet", "focus": 64}, "61": {"ent": "", "focus": 64}, "62": {"ent": "", "focus": 64, "play": false}, "63": {"ent": "", "focus": 64}, "64": {"ent": "sheet", "focus": 64, "play": 60}, "65": {"ent": "", "focus": 68}, "66": {"ent": "", "focus": 68}, "67": {"ent": "", "focus": 68}, "68": {"ent": "coin", "focus": 68}, "69": {"ent": "", "focus": 71, "play": false, "ground": ""}, "70": {"ent": "", "focus": 71}, "71": {"ent": "", "focus": 71}, "72": {"ent": "cailun", "focus": 74}, "73": {"ent": "cailun", "focus": 74}, "74": {"ent": "sheet", "focus": 79, "play": 72}, "75": {"ent": "sheet", "focus": 79}, "76": {"ent": "sheet", "focus": 79}, "77": {"ent": "sheet", "focus": 79, "play": 72, "ground": "emperor"}, "78": {"ent": "emperor", "focus": 79}, "79": {"ent": "emperor", "focus": 79}, "80": {"ent": "emperor", "focus": 81}, "81": {"ent": "emperor", "focus": 81}, "82": {"ent": "", "focus": 84, "play": false}, "83": {"ent": "emperor", "focus": 84}, "84": {"ent": "emperor", "focus": 84}, "85": {"ent": "", "focus": 86}, "86": {"ent": "emperor", "focus": 88, "play": 86}, "87": {"ent": "cailun", "focus": 88}, "88": {"ent": "cailun", "focus": 88}, "89": {"ent": "sheet", "focus": 92, "play": false, "ground": ""}, "90": {"ent": "sheet", "focus": 92}, "91": {"ent": "sheet", "focus": 92}, "92": {"ent": "sheet", "focus": 92}}, "pins": {"cailun": "Cai Lun", "emperor": "emperor", "sheet": "paper", "screen": "screen", "ingredients": "ingredients", "water": "water", "lump": "material", "vatWater": "water", "pulp": "liquid", "fibre": "fibre", "wet": "fibre", "stack": "paper"}, "pick": ["cailun", "emperor", "sheet", "screen", "ingredients", "water", "lump", "vatWater", "pulp", "fibre", "wet", "stack"]}, "p5": {"words": {"0": {"ent": "", "focus": 1}, "1": {"ent": "", "focus": 1}, "2": {"ent": "paper", "focus": 4}, "3": {"ent": "paper", "focus": 4}, "4": {"ent": "paper", "focus": 4}, "5": {"ent": "", "focus": 7}, "6": {"ent": "", "focus": 7}, "7": {"ent": "scrolls", "focus": 13, "play": 7}, "8": {"ent": "scrolls", "focus": 13, "play": 7}, "9": {"ent": "scrolls", "focus": 13}, "10": {"ent": "scrolls", "focus": 13}, "11": {"ent": "scrolls", "focus": 13, "play": false, "ground": ""}, "12": {"ent": "china", "focus": 13}, "13": {"ent": "scrolls", "focus": 13}, "14": {"ent": "", "focus": 16}, "15": {"ent": "", "focus": 16}, "16": {"ent": "civs", "focus": 20, "play": 16}, "17": {"ent": "civs", "focus": 20}, "18": {"ent": "civs", "focus": 20, "play": false, "ground": "map"}, "19": {"ent": "map", "focus": 20}, "20": {"ent": "map", "focus": 20}, "21": {"ent": "paper", "focus": 21}, "22": {"ent": "route", "focus": 27}, "23": {"ent": "route", "focus": 27, "play": 22}, "24": {"ent": "route", "focus": 27, "play": 22, "ground": "neighbours"}, "25": {"ent": "china", "focus": 27}, "26": {"ent": "neighbours", "focus": 27}, "27": {"ent": "neighbours", "focus": 27}, "28": {"ent": "", "focus": 30}, "29": {"ent": "route", "focus": 38}, "30": {"ent": "route", "focus": 38, "play": 29}, "31": {"ent": "europe", "focus": 38}, "32": {"ent": "route", "focus": 38, "play": 29, "ground": "arab"}, "33": {"ent": "arab", "focus": 34}, "34": {"ent": "arab", "focus": 34}, "35": {"ent": "", "focus": 35, "play": false, "ground": ""}, "36": {"ent": "", "focus": 36}, "37": {"ent": "", "focus": 37}, "38": {"ent": "", "focus": 38}, "39": {"ent": "", "focus": 39}, "40": {"ent": "", "focus": 40}, "41": {"ent": "printed", "focus": 47}, "42": {"ent": "printed", "focus": 44, "play": false, "ground": ""}, "43": {"ent": "printed", "focus": 44}, "44": {"ent": "", "focus": 45}, "45": {"ent": "printing", "focus": 47}, "46": {"ent": "printPair", "focus": 47, "play": 45}, "47": {"ent": "printPair", "focus": 47, "play": 45}, "48": {"ent": "", "focus": 50, "play": false, "ground": ""}, "49": {"ent": "", "focus": 50}, "50": {"ent": "", "focus": 50}, "51": {"ent": "printPair", "focus": 51}, "52": {"ent": "stacks", "focus": 61, "play": 52}, "53": {"ent": "stacks", "focus": 61, "play": 52, "ground": ""}, "54": {"ent": "stacks", "focus": 61}, "55": {"ent": "stacks", "focus": 61}, "56": {"ent": "stacks", "focus": 61}, "57": {"ent": "stacks", "focus": 61, "play": false, "ground": ""}, "58": {"ent": "stacks", "focus": 61}, "59": {"ent": "stacks", "focus": 61}, "60": {"ent": "stacks", "focus": 61, "play": false, "ground": ""}, "61": {"ent": "stacks", "focus": 61}, "62": {"ent": "stacks", "focus": 62}, "63": {"ent": "", "focus": 69, "play": false}, "64": {"ent": "", "focus": 69, "play": false, "ground": ""}, "65": {"ent": "", "focus": 69}, "66": {"ent": "", "focus": 69}, "67": {"ent": "", "focus": 69}, "68": {"ent": "", "focus": 69, "play": false, "ground": ""}, "69": {"ent": "", "focus": 69}, "70": {"ent": "city", "focus": 75, "play": 70}, "71": {"ent": "city", "focus": 75}, "72": {"ent": "city", "focus": 75}, "73": {"ent": "", "focus": 75}, "74": {"ent": "", "focus": 75, "play": false}, "75": {"ent": "city", "focus": 75}}, "pins": {"europe": "Europe", "arab": "Arab countries", "neighbours": "neighbouring countries", "printed": "paper", "stacks": "books"}, "pick": ["europe", "arab", "neighbours", "printed", "stacks"]}};
    const ENTS = () => (typeof LESSON_ENTS === 'function' ? LESSON_ENTS() : ENTS0());
    const ENTS0 = () => ({          // 画面里能点、能亮的东西（肖邦这课；别的课在自己的 scenes 里写 LESSON_ENTS）
      chopin: CUR === 'p3' ? [SX.kid.root] : CUR === 'p4' && SX.chopinUp.root.visible ? [SX.chopinUp.root] : [OBJ.chopin.root], piano: [OBJ.piano.g],
      schumann: [SX.gents[0].root], gents: [SX.gentG], audience: [SX.gentG], hats: SX.gents.map((P) => P.topHat).filter(Boolean), room: [CUR === 'p4' ? SX.room4.g : SX.room.g],
      stage: [SX.stage2.g], candles: [SX.candleG], tower: [SX.spiG],
      kid: [SX.kid.root], map: [CUR === 'p6' || IS5(CUR) ? SX.mapG : SX.parch].filter(Boolean), village: IS5(CUR) ? [OBJ.cot.g, OBJ.tree.g, OBJ.tree2.g] : [SX.townV?.g].filter(Boolean), road: [SX.road], school: [CUR === 'p7' ? SX.school7.g : SX.school?.g].filter(Boolean), teacher: [SX.teacher.root], vienna: [SX.vienna?.g].filter(Boolean), paris: [SX.paris?.g].filter(Boolean),
      student: [SX.student.root], pianist: [SX.student.root], musicians: [SX.todayG],
      folk: [OBJ.fiddler.root, OBJ.couple], nobles: [OBJ.man0?.g ? OBJ.nobles.map((P) => P.root) : []].flat(), manor: [OBJ.manor.g], other: [OBJ.altA.root, OBJ.altB.root, OBJ.altPA?.g, OBJ.altPB?.g].filter(Boolean), salon: [OBJ.salon.g], dais: [OBJ.dcol],
      pieces: [SX.mapG], church: [SX.church.g], mourners: [SX.crowdG], listeners: [SX.crowdG], queue: [SX.qBody, SX.qHead], tv: [SX.tv.g], young: [SX.child.root], old: [SX.elder.root],
    });
    const entOf = (p) => ((ENTMAP[CUR] || {}).words || {})[String(p === 'a16' || p === 'b16' ? 16 : p)] || null;
    const shown = (o) => { if (!o || !o.visible) return false; let q = o.parent; while (q) { if (!q.visible) return false; q = q.parent; } return true; };
    const HL = { k: null, swaps: [], col: '', clones: new Map() };          // 亮起来的那样东西：材质换成同样的、带一点词性颜色的自发光
    const hlClear = () => { if (HL.ring) { HL.ring.parent?.remove(HL.ring); HL.ring.geometry.dispose(); HL.ring.material.dispose(); HL.ring = null; } for (const [m, orig] of HL.swaps) m.material = orig; HL.swaps = []; if (HL.k) for (const k in ACT) ACT[k].dimTo = HL.dim0?.[k] ?? ACT[k].dimTo; HL.k = null; HL.selTo = 0; };
    const hlEnt = (k, col, pos, ground) => {
      hlClear(); if (!k || !S.L.light) return; const roots = (ENTS()[k] || []).filter(shown); if (!roots.length) return; HL.k = k;
      const c = new THREE.Color(col), touched = [];
      for (const r of roots) r.traverse((o) => { if (!o.isMesh || o.userData.lbwHull || !o.material || Array.isArray(o.material) || !o.material.isMeshStandardMaterial) return; const orig = o.material; let cl = HL.clones.get(orig); if (!cl) { cl = orig.clone(); cl.userData = { ...orig.userData }; HL.clones.set(orig, cl); touched.push(o); } cl.color.copy(orig.userData.base || orig.color).lerp(c, 0.62); cl.userData.inkFg = true; cl.emissive = c.clone(); cl.emissiveIntensity = 0.32; o.material = cl; HL.swaps.push([o, orig]); });          // 整块染成词性颜色（雾灰里当前景保住颜色）
      if (pos === 'prep') {          // 介词：参照的那一头淡淡地亮，其余全部退成浅灰（只剩一主一次，关系靠位置读出来）
        const groots = ground ? (ENTS()[ground] || []).filter(shown) : [], keep = new Set();
        for (const r of roots) r.traverse((o) => keep.add(o));
        for (const r of groots) r.traverse((o) => { if (keep.has(o) || !o.isMesh || o.userData.lbwHull || !o.material || Array.isArray(o.material) || !o.material.isMeshStandardMaterial) return; keep.add(o); const orig = o.material; let cl = HL.clones.get('g:' + orig.uuid); if (!cl) { cl = orig.clone(); cl.userData = { ...orig.userData }; HL.clones.set('g:' + orig.uuid, cl); touched.push(o); } cl.color.copy(orig.userData.base || orig.color).lerp(c, 0.28); cl.userData.inkFg = true; cl.emissive = c.clone(); cl.emissiveIntensity = 0.1; o.material = cl; HL.swaps.push([o, orig]); });
        const grey = new THREE.Color(0xdfe2e6);
        TH.traverse((o) => { if (keep.has(o) || !o.isMesh || o.userData.lbwHull || !o.material || Array.isArray(o.material) || !o.material.isMeshStandardMaterial || !o.visible) return; const orig = o.material; let cl = HL.clones.get('m:' + orig.uuid); if (!cl) { cl = orig.clone(); cl.userData = { ...orig.userData, inkFg: false }; HL.clones.set('m:' + orig.uuid, cl); touched.push(o); } cl.color.copy(orig.userData.base || orig.color).lerp(grey, 0.72); cl.emissive.setRGB(0, 0, 0); o.material = cl; HL.swaps.push([o, orig]); });
      }
      if (touched.length && STY.ws) STY.ws.apply(TH);          // 新做的高亮材质也跟着画风
      HL.dim0 = Object.fromEntries(Object.keys(ACT).map((q) => [q, ACT[q].dimTo])); for (const q in ACT) ACT[q].dimTo = 0.62; HL.selTo = 1;          // 别的都暗下去
      if (pos === 'prep') { const bx = new THREE.Box3().expandByObject(roots[0]); const ts = TH.getWorldScale(new V3()).x || 1, foot = Math.max(bx.max.x - bx.min.x, bx.max.z - bx.min.z) / ts; if (!bx.isEmpty() && foot < 0.14) { const r = Math.max(0.025, 0.65 * foot); const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.82, r, 64), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; const ctr = TH.worldToLocal(new V3((bx.min.x + bx.max.x) / 2, bx.min.y, (bx.min.z + bx.max.z) / 2)); ring.position.copy(ctr).add(new V3(0, 0.004, 0)); ring.raycast = () => {}; ring.userData.noFrame = true; ring.userData.noOutline = true; ring.renderOrder = 4; TH.add(ring); HL.ring = ring; } }          // 介词：说的那一头脚下一圈光（只给人、物这类小东西；跑道、操场这种大片的不加圈）
    };
    const entTop = (k) => { const roots = (ENTS()[k] || []).filter(shown); if (!roots.length) return null; const bx = new THREE.Box3(); for (const r of roots) bx.expandByObject(r); if (bx.isEmpty()) return null; return new V3((bx.min.x + bx.max.x) / 2, bx.max.y, (bx.min.z + bx.max.z) / 2); };
    const wordsOfEnt = (k) => WORDS.words.map((_, i) => i).filter((i) => entOf(i)?.ent === k);
    const focusT = (p) => { const e = entOf(p), f = e && Number.isInteger(e.focus) ? Math.max(e.focus, typeof p === 'number' ? p : 16) : p; const t = Math.min(TOTAL - 0.05, Math.max(endOf(p) + 0.05, endOf(f) + 0.9)), si = typeof p === 'number' ? sentOf(p) : -1, ns = si >= 0 ? SENT[si + 1] : null; if (!ns) return t; const cap = startOf(ns[0]) - 0.02; return Math.min(t, cap, Math.max(endOf(p) + 0.02, cap - 0.03)); };          // 这个词意思演完整的那一刻（不跨进下一句）
    const wordOf = (p) => { const D = WCARD[CUR] || {}; return D[String(p === 'a16' || p === 'b16' ? 16 : p)] || null; };
    let fake = null;
    const tNow = () => (fake ? fake.t : audio.currentTime);
    const CARDS = {"p1": {"can": {"pos": "phr", "role": "主句谓语，提出问题", "scene": "", "links": [["world", "宾语"]]}, "world": {"pos": "phr", "role": "宾语：被想象的世界", "scene": "", "links": [["can", "宾语"], ["media", "without 的宾语"]]}, "media": {"pos": "noun", "role": "without 的宾语，三样都是纸做的东西", "scene": "", "links": [["world", "修饰"]]}, "allthese": {"pos": "noun", "role": "主语，指上面说的书、报纸和杂志", "scene": "", "links": [["media", "指代"], ["depend", "主语"]]}, "depend": {"pos": "phr", "role": "谓语 · 一般现在时", "scene": "", "links": [["allthese", "主语"], ["invention", "宾语"]]}, "invention": {"pos": "noun", "role": "depend on 的宾语；破折号后点明这项发明是造纸术", "scene": "", "links": [["depend", "宾语"], ["it", "被指代"]]}, "it": {"pos": "pron", "role": "主语，代指造纸术", "scene": "", "links": [["invention", "指代"], ["responsible", "主语"]]}, "morethan": {"pos": "phr", "role": "插入语，作比较", "scene": "", "links": [["it", "修饰"]]}, "responsible": {"pos": "phr", "role": "谓语（系动词 + 表语）· 一般过去时", "scene": "", "links": [["it", "主语"], ["spread", "宾语"]]}, "spread": {"pos": "noun", "role": "for 的宾语", "scene": "", "links": [["responsible", "宾语"], ["information", "of 的宾语"]]}, "information": {"pos": "noun", "role": "先行词，被 that 从句修饰", "scene": "", "links": [["spread", "修饰"], ["that", "被修饰"]]}, "that": {"pos": "pron", "role": "关系代词，代指 information，作从句主语", "scene": "", "links": [["information", "指代"], ["shaped", "主语"]]}, "shaped": {"pos": "verb", "role": "从句谓语 · 一般过去时", "scene": "", "links": [["that", "主语"], ["modern", "宾语"]]}, "modern": {"pos": "noun", "role": "shaped 的宾语", "scene": "", "links": [["shaped", "宾语"]]}}, "p2": {"inancient": {"pos": "phr", "role": "地点状语", "scene": "", "links": [["wereused", "修饰"]]}, "materials": {"pos": "noun", "role": "主语", "scene": "", "links": [["wereused", "主语"], ["suchas", "被修饰"]]}, "wereused": {"pos": "verb", "role": "被动谓语，后接目的状语", "scene": "", "links": [["materials", "主语"], ["inancient", "被修饰"]]}, "suchas": {"pos": "phr", "role": "举例，引出具体材料", "scene": "", "links": [["materials", "修饰"], ["bones", "举例"]]}, "bones": {"pos": "noun", "role": "列举项 ①", "scene": "", "links": [["suchas", "举例"], ["bronze", "并列"]]}, "bronze": {"pos": "noun", "role": "列举项 ②", "scene": "", "links": [["bones", "并列"], ["stones", "并列"]]}, "stones": {"pos": "noun", "role": "列举项 ③", "scene": "", "links": [["bronze", "并列"], ["wood", "并列"]]}, "wood": {"pos": "noun", "role": "列举项 ④", "scene": "", "links": [["stones", "并列"], ["bamboo", "并列"]]}, "bamboo": {"pos": "noun", "role": "列举项 ⑤", "scene": "", "links": [["wood", "并列"], ["silk", "并列"]]}, "silk": {"pos": "noun", "role": "最后一项，even 加强语气", "scene": "", "links": [["bamboo", "并列"]]}, "westernhan": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["therewas", "修饰"]]}, "therewas": {"pos": "phr", "role": "there be 句型，引出新事物", "scene": "", "links": [["westernhan", "被修饰"], ["form", "逻辑主语"]]}, "form": {"pos": "noun", "role": "there be 句型的主语", "scene": "", "links": [["therewas", "被引出"], ["made", "被修饰"]]}, "made": {"pos": "verb", "role": "过去分词短语作后置定语", "scene": "", "links": [["form", "修饰"], ["fibre", "同位"]]}, "fibre": {"pos": "noun", "role": "同位语，解释 jute 是什么", "scene": "", "links": [["made", "说明"], ["that", "被修饰"]]}, "that": {"pos": "pron", "role": "关系代词，代指 fibre，作从句主语", "scene": "", "links": [["fibre", "指代"], ["comes", "主语"]]}, "comes": {"pos": "verb", "role": "从句谓语 · 一般现在时", "scene": "", "links": [["that", "主语"]]}, "however": {"pos": "adv", "role": "转折", "scene": "", "links": [["either", "转折"]]}, "allthese": {"pos": "noun", "role": "主语，指前面列出的所有材料", "scene": "", "links": [["materials", "指代"], ["either", "主语"]]}, "either": {"pos": "phr", "role": "系动词 + either … or … 的前半", "scene": "", "links": [["allthese", "主语"], ["difficult", "并列"], ["expensive", "并列"]]}, "difficult": {"pos": "adj", "role": "表语 ①", "scene": "", "links": [["either", "表语"], ["expensive", "并列"]]}, "expensive": {"pos": "adj", "role": "表语 ②", "scene": "", "links": [["either", "表语"], ["difficult", "并列"]]}}, "p3": {"officer": {"pos": "phr", "role": "as 引出的身份状语", "scene": "", "links": [["cailun", "修饰"], ["emperor", "被修饰"]]}, "emperor": {"pos": "phr", "role": "说明作坊为谁服务", "scene": "", "links": [["officer", "修饰"]]}, "dynasty": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["cailun", "修饰"]]}, "cailun": {"pos": "noun", "role": "主语", "scene": "", "links": [["became", "主语"], ["officer", "被修饰"], ["cailun2", "同指"]]}, "became": {"pos": "verb", "role": "谓语", "scene": "", "links": [["cailun", "主语"], ["solve", "宾语"]]}, "solve": {"pos": "phr", "role": "in 的宾语", "scene": "", "links": [["became", "宾语"]]}, "methods": {"pos": "noun", "role": "主语", "scene": "", "links": [["tried", "主语"], ["none", "被指代"]]}, "tried": {"pos": "verb", "role": "被动谓语", "scene": "", "links": [["methods", "主语"]]}, "but": {"pos": "conj", "role": "转折连词", "scene": "", "links": [["tried", "连接"], ["none", "连接"]]}, "none": {"pos": "phr", "role": "主语，代指各种方法", "scene": "", "links": [["methods", "指代"], ["but", "被连接"]]}, "intime": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["madeclothes", "修饰"]]}, "bark": {"pos": "noun", "role": "主语的核心", "scene": "", "links": [["outer", "被说明"], ["madeclothes", "主语"]]}, "outer": {"pos": "noun", "role": "说明 bark 是树的什么部分", "scene": "", "links": [["bark", "说明"], ["madeclothes", "主语"]]}, "madeclothes": {"pos": "verb", "role": "被动谓语", "scene": "", "links": [["bark", "主语"], ["intime", "被修饰"]]}, "experiences": {"pos": "phr", "role": "依据状语", "scene": "", "links": [["idea", "修饰"]]}, "cailun2": {"pos": "noun", "role": "主语", "scene": "", "links": [["idea", "主语"], ["cailun", "同指"]]}, "idea": {"pos": "phr", "role": "谓语 + 宾语，后接内容从句", "scene": "", "links": [["cailun2", "主语"], ["couldbe", "被说明"]]}, "bark2": {"pos": "noun", "role": "从句主语之一", "scene": "", "links": [["plants", "并列"], ["couldbe", "主语"]]}, "plants": {"pos": "noun", "role": "从句主语之二", "scene": "", "links": [["bark2", "并列"], ["clothes", "并列"]]}, "clothes": {"pos": "noun", "role": "从句主语之三", "scene": "", "links": [["plants", "并列"], ["couldbe", "主语"]]}, "couldbe": {"pos": "verb", "role": "被动谓语（could be + 过去分词）", "scene": "", "links": [["bark2", "主语"], ["plants", "主语"], ["clothes", "主语"], ["material", "宾语"]]}, "material": {"pos": "phr", "role": "目的：要造出的东西", "scene": "", "links": [["couldbe", "目的"], ["suitable", "被修饰"]]}, "suitable": {"pos": "adj", "role": "后置定语", "scene": "", "links": [["material", "修饰"]]}}, "p4": {"firststep": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["mixedboiled", "修饰"]]}, "ingredients": {"pos": "noun", "role": "主语", "scene": "", "links": [["mixedboiled", "主语"], ["thismaterial", "被指代"]]}, "mixedboiled": {"pos": "verb", "role": "被动谓语（were + 两个过去分词）", "scene": "", "links": [["ingredients", "主语"], ["inwater", "被修饰"]]}, "inwater": {"pos": "phr", "role": "方式/地点状语", "scene": "", "links": [["mixedboiled", "修饰"]]}, "then": {"pos": "adv", "role": "顺序词", "scene": "", "links": [["beaten", "修饰"]]}, "thismaterial": {"pos": "noun", "role": "主语，指煮好的原料", "scene": "", "links": [["ingredients", "指代"], ["beaten", "主语"]]}, "beaten": {"pos": "verb", "role": "被动谓语", "scene": "", "links": [["thismaterial", "主语"], ["mixedagain", "并列"]]}, "mixedagain": {"pos": "verb", "role": "被动谓语", "scene": "", "links": [["thismaterial", "主语"], ["beaten", "并列"]]}, "next": {"pos": "adv", "role": "顺序词", "scene": "", "links": [["poured", "修饰"]]}, "liquid": {"pos": "noun", "role": "主语，指前面得到的混合物", "scene": "", "links": [["poured", "主语"], ["thismaterial", "同指"]]}, "poured": {"pos": "verb", "role": "被动谓语", "scene": "", "links": [["liquid", "主语"], ["screen", "介词宾语"], ["leaving", "被修饰"]]}, "screen": {"pos": "noun", "role": "over 的宾语", "scene": "", "links": [["poured", "介词宾语"]]}, "leaving": {"pos": "phr", "role": "现在分词短语作结果状语", "scene": "", "links": [["poured", "修饰"], ["fibre", "宾语"]]}, "finally": {"pos": "adv", "role": "顺序词", "scene": "", "links": [["dried", "修饰"]]}, "fibre": {"pos": "noun", "role": "主语，指上一步留下的纤维", "scene": "", "links": [["leaving", "指代"], ["dried", "主语"]]}, "dried": {"pos": "verb", "role": "被动谓语", "scene": "", "links": [["fibre", "主语"], ["toform", "被修饰"]]}, "toform": {"pos": "phr", "role": "目的状语", "scene": "", "links": [["dried", "修饰"]]}, "surprise": {"pos": "phr", "role": "插入状语，表示出乎意料", "scene": "", "links": [["thispaper", "修饰"]]}, "thispaper": {"pos": "noun", "role": "主语，指刚做出来的纸", "scene": "", "links": [["toform", "指代"], ["soft", "主语"]]}, "soft": {"pos": "adj", "role": "表语 ①", "scene": "", "links": [["thispaper", "主语"], ["easy", "并列"]]}, "easy": {"pos": "adj", "role": "表语 ②", "scene": "", "links": [["soft", "并列"], ["cheap", "并列"]]}, "cheap": {"pos": "adj", "role": "表语 ③，最重要的一条", "scene": "", "links": [["easy", "并列"], ["thispaper", "主语"]]}, "in105": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["showed", "修饰"]]}, "cailun": {"pos": "noun", "role": "主语", "scene": "", "links": [["showed", "主语"], ["firststep", "同指"]]}, "showed": {"pos": "verb", "role": "谓语 · 一般过去时", "scene": "", "links": [["cailun", "主语"], ["creation", "宾语"], ["toemperor", "间接宾语"]]}, "creation": {"pos": "noun", "role": "宾语，his creation 指他做出的纸", "scene": "", "links": [["thispaper", "指代"], ["showed", "宾语"]]}, "toemperor": {"pos": "phr", "role": "间接宾语", "scene": "", "links": [["showed", "修饰"], ["theemperor", "被指代"]]}, "theemperor": {"pos": "noun", "role": "主语，指上一句的皇帝", "scene": "", "links": [["toemperor", "同指"], ["pleased", "主语"]]}, "pleased": {"pos": "adj", "role": "系表结构", "scene": "", "links": [["theemperor", "主语"], ["praised", "并列"]]}, "praised": {"pos": "verb", "role": "谓语 · 一般过去时", "scene": "", "links": [["theemperor", "主语"], ["cailun2", "宾语"], ["work", "原因"]]}, "cailun2": {"pos": "noun", "role": "宾语", "scene": "", "links": [["praised", "宾语"], ["cailun", "同指"]]}, "work": {"pos": "phr", "role": "称赞的原因", "scene": "", "links": [["praised", "修饰"]]}}, "p5": {"lateron": {"pos": "adv", "role": "时间状语", "scene": "", "links": [["notonly", "修饰"]]}, "technique": {"pos": "noun", "role": "主语", "scene": "", "links": [["notonly", "主语"], ["butalso", "主语"], ["it", "被指代"]]}, "notonly": {"pos": "verb", "role": "谓语 ①（not only）", "scene": "", "links": [["technique", "主语"], ["development", "宾语"], ["butalso", "并列"]]}, "development": {"pos": "noun", "role": "宾语", "scene": "", "links": [["notonly", "宾语"]]}, "butalso": {"pos": "verb", "role": "谓语 ②（but also）", "scene": "", "links": [["technique", "主语"], ["civ", "宾语"], ["notonly", "并列"]]}, "civ": {"pos": "noun", "role": "宾语", "scene": "", "links": [["butalso", "宾语"]]}, "it": {"pos": "pron", "role": "主语，代指造纸技术", "scene": "", "links": [["technique", "指代"], ["spread", "主语"]]}, "spread": {"pos": "verb", "role": "谓语 ①", "scene": "", "links": [["it", "主语"], ["neighbours", "介词宾语"], ["reached", "并列"]]}, "neighbours": {"pos": "noun", "role": "to 的宾语", "scene": "", "links": [["spread", "介词宾语"]]}, "reached": {"pos": "verb", "role": "谓语 ②", "scene": "", "links": [["it", "主语"], ["europe", "宾语"], ["spread", "并列"]]}, "europe": {"pos": "noun", "role": "宾语", "scene": "", "links": [["reached", "宾语"], ["arab", "途径"]]}, "arab": {"pos": "phr", "role": "传播的途径", "scene": "", "links": [["reached", "修饰"], ["europe", "修饰"]]}, "century": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["reached", "修饰"]]}, "when": {"pos": "conj", "role": "引导时间状语从句", "scene": "", "links": [["cametogether", "被引导"]]}, "use": {"pos": "noun", "role": "从句主语", "scene": "", "links": [["cametogether", "主语"]]}, "cametogether": {"pos": "verb", "role": "从句谓语", "scene": "", "links": [["use", "主语"], ["when", "引导"], ["later", "被修饰"]]}, "later": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["cametogether", "修饰"]]}, "it2": {"pos": "pron", "role": "主语，代指从句里说的“纸和印刷术结合”这件事", "scene": "", "links": [["cametogether", "指代"], ["ledto", "主语"]]}, "ledto": {"pos": "verb", "role": "谓语 · 一般过去时", "scene": "", "links": [["it2", "主语"], ["increase", "宾语"]]}, "increase": {"pos": "noun", "role": "宾语", "scene": "", "links": [["ledto", "宾语"], ["number", "被修饰"], ["this", "被指代"]]}, "number": {"pos": "phr", "role": "说明什么在增加", "scene": "", "links": [["increase", "修饰"]]}, "this": {"pos": "pron", "role": "主语，代指上一句“书的数量迅速增加”", "scene": "", "links": [["increase", "指代"], ["resulted", "主语"]]}, "resulted": {"pos": "verb", "role": "谓语 · 一般过去时", "scene": "", "links": [["this", "主语"], ["birth", "宾语"]]}, "birth": {"pos": "noun", "role": "宾语", "scene": "", "links": [["resulted", "宾语"], ["creating", "被修饰"]]}, "creating": {"pos": "verb", "role": "现在分词短语，表示结果", "scene": "", "links": [["birth", "修饰"], ["world", "宾语"]]}, "world": {"pos": "noun", "role": "creating 的宾语，后带定语从句 we have today", "scene": "", "links": [["creating", "宾语"]]}}};          // 词卡（这一课）
    const POS = { noun: ['名词', '#3f7fcf'], verb: ['动词', '#d6463e'], adj: ['形容词', '#2c9a74'], adv: ['副词', '#7a5fc8'], prep: ['介词', '#d2902a'], pron: ['代词', '#ad5cc2'], conj: ['连词', '#1597a8'], det: ['限定词', '#8c6239'], num: ['数词', '#c0398a'], phr: ['短语', '#cf6a2c'] };
    const POS_OF = { 'n.': 'noun', 'v.': 'verb', 'adj.': 'adj', 'adv.': 'adv', 'prep.': 'prep', 'pron.': 'pron', 'conj.': 'conj', 'phr.': 'phr', 'det.': 'det', 'num.': 'num' };
    let SELF = null, FF = false, LASTCAM = null;
    const warmAll = () => {          // 七段要用的东西一次交给显卡在后台编好（看不见的也算），第一次进某一段时不再停下来编
      const st = globalThis.__lb?.stage, R = st?.renderer; if (!R?.compileAsync) return;
      try { ensurePaper(); if (STY.ws) STY.ws.apply(TH); } catch {}
      const flip = []; root.traverse((o) => { if (!o.visible) { o.visible = true; flip.push(o); } });
      let pr; try { pr = R.compileAsync(st.scene, st.camera); } catch {} finally { for (const o of flip) o.visible = false; }
      const real = () => requestAnimationFrame(() => {          // 再把看不见的东西在 1 个像素里真画一次（连影子一起）：影子用的深度程序、贴图上传也在这时做掉
        if (dead) return; const fl2 = []; root.traverse((o) => { if (!o.visible) { o.visible = true; fl2.push(o); } });
        try { R.shadowMap.needsUpdate = true; R.setScissorTest(true); R.setScissor(0, 0, 1, 1); R.render(st.scene, st.camera); } catch {} finally { R.setScissorTest(false); for (const o of fl2) o.visible = false; }
      });
      (pr && pr.then ? pr : Promise.resolve()).then(real, real);
    };
    const PERF = { R: null, pr0: 1, auto0: true, ema: 1 / 60, t: 0, n: 0, lvl: 0, quiet: 0 };          // 性能：影子隔帧画；画不过来就降一点分辨率
    const perfTick = (dt) => {
      const R = (PERF.R ??= globalThis.__lb?.stage?.renderer || null); if (!R) return;
      if (!PERF.init) { PERF.init = true; PERF.pr0 = R.getPixelRatio(); PERF.auto0 = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; }
      // 影子隔两帧画一次；但暖光的影子贴图还没生成时（活页刚露出来那几帧），这一帧必须画：不然每次画东西显卡都报
      // “texture format 和 sampler type 对不上”（发布冒烟要求零报错）
      if ((++PERF.n) % 3 === 0 || PERF.n <= 3 || !spot.shadow.map) R.shadowMap.needsUpdate = true;
      PERF.t += dt; if (PERF.t < 2) return; PERF.ema += (Math.min(dt, 0.2) - PERF.ema) * 0.05;
      if (PERF.quiet > 0) { PERF.quiet -= dt; return; }
      if (PERF.ema > 1 / 40) { const steps = [2, 1.5, 1, 0.8], cur = R.getPixelRatio(), nx = steps.find((v) => v < cur - 0.01); if (nx) { R.setPixelRatio(nx); const c = R.domElement, w = c.clientWidth, h = c.clientHeight; R.setSize(w, h, false); PERF.lvl++; } PERF.quiet = 2.5; }
    };
    const perfRestore = () => { const R = PERF.R; if (!R || !PERF.init) return; R.shadowMap.autoUpdate = PERF.auto0; if (PERF.lvl) { R.setPixelRatio(PERF.pr0); R.setSize(R.domElement.clientWidth, R.domElement.clientHeight, false); } };
    const AGY = (() => {          // 声音由 Gemini（agy）写的程序当场合成：小厅里一个个人的掌声带房间混响、远处的教堂钟、石板上的细雨
// Procedural Web Audio API sound effects for a 1830s Chopin 3D picture-book scene.

const _noiseCache = new WeakMap();
const _irCache = new WeakMap();
const _clapCache = new WeakMap();

function getClapBuffers(ctx) {
  let list = _clapCache.get(ctx);
  if (list) return list;
  const sr = ctx.sampleRate;
  list = [];
  for (let n = 0; n < 8; n++) {
    const dur = 0.02 + (n / 7) * 0.038; // 20–58 ms
    const len = Math.ceil(sr * dur);
    const atk = Math.max(1, Math.round(sr * (0.001 + Math.random() * 0.002))); // 1–3 ms
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = i < atk ? i / atk : Math.exp(-5.8 * (i - atk) / Math.max(1, len - atk));
      data[i] = (Math.random() * 2 - 1) * env;
    }
    list.push(buf);
  }
  _clapCache.set(ctx, list);
  return list;
}

function getNoiseBuffer(ctx, duration = 2) {
  let buf = _noiseCache.get(ctx);
  if (buf && buf.duration >= duration) return buf;
  const length = Math.ceil(ctx.sampleRate * duration);
  buf = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  _noiseCache.set(ctx, buf);
  return buf;
}

function getRoomIR(ctx, duration = 1.6, decay = 2.6, dampHz = 3600) {
  const key = `${duration}_${decay}_${dampHz}`;
  let map = _irCache.get(ctx);
  if (!map) _irCache.set(ctx, (map = new Map()));
  if (map.has(key)) return map.get(key);

  const sr = ctx.sampleRate;
  const len = Math.ceil(sr * duration);
  const ir = ctx.createBuffer(2, len, sr);
  const alpha = Math.exp((-2 * Math.PI * dampHz) / sr);

  for (let ch = 0; ch < 2; ch++) {
    const out = ir.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = Math.pow(1 - t, decay);
      const white = (Math.random() * 2 - 1) * env;
      lp = lp * alpha + white * (1 - alpha);
      out[i] = lp;
    }
  }
  map.set(key, ir);
  return ir;
}

function applause(ctx, dest, { seconds = 4, people = 25 } = {}) {
  const now = ctx.currentTime;
  const count = Math.max(4, Math.round(people));
  const claps = getClapBuffers(ctx);

  const bus = ctx.createGain();
  bus.gain.value = 1.8;

  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -12;
  comp.knee.value = 10;
  comp.ratio.value = 4;
  comp.attack.value = 0.003;
  comp.release.value = 0.14;

  const out = ctx.createGain();
  out.gain.value = 0.65; // target peak ~ -6 dBFS
  comp.connect(out).connect(dest);

  const dry = ctx.createGain();
  dry.gain.value = 0.7;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;

  const conv = ctx.createConvolver();
  conv.buffer = getRoomIR(ctx, 1.8, 2.4, 3400);

  bus.connect(dry).connect(comp);
  bus.connect(conv).connect(wet).connect(comp);

  // Early reflections (15–60 ms) into wet hall bus
  for (const [delayS, panVal, gainVal] of [
    [0.017, -0.65, 0.32],
    [0.029, 0.55, 0.25],
    [0.043, -0.4, 0.18],
    [0.056, 0.7, 0.13],
  ]) {
    const d = ctx.createDelay(0.1);
    d.delayTime.value = delayS;
    const p = ctx.createStereoPanner();
    p.pan.value = panVal;
    const g = ctx.createGain();
    g.gain.value = gainVal;
    bus.connect(d).connect(p).connect(g).connect(wet);
  }

  const dropoutWindow = Math.min(1.2, seconds * 0.45);

  for (let p = 0; p < count; p++) {
    const rate = 3.5 + Math.random() * 2.5; // 3.5–6 claps/s
    const isLate = p >= Math.floor(count * 0.85);
    const startOffset = isLate
      ? 0.55 + Math.random() * Math.min(0.65, seconds * 0.2)
      : Math.random() * Math.min(0.6, seconds * 0.25);
    const dropFrac = ((p * 7) % count + Math.random()) / count;
    const endOffset = Math.max(startOffset + 0.35, seconds - dropoutWindow * dropFrac);
    const personGain = (0.7 + Math.random() * 0.6) / Math.sqrt(count / 24);

    // Per-person reusable filter chain: palm cavity + skin slap + tiny low thump
    const personIn = ctx.createGain();
    const panner = ctx.createStereoPanner();
    panner.pan.value = -0.9 + (p / Math.max(1, count - 1)) * 1.8 + (Math.random() - 0.5) * 0.15;
    panner.pan.value = Math.max(-0.9, Math.min(0.9, panner.pan.value));
    panner.connect(bus);

    const bp1 = ctx.createBiquadFilter();
    bp1.type = 'bandpass';
    bp1.frequency.value = 900 + Math.random() * 500; // 900–1400 Hz palm cavity
    bp1.Q.value = 1.8 + Math.random() * 1.4;
    const g1 = ctx.createGain();
    g1.gain.value = 1.4;
    personIn.connect(bp1).connect(g1).connect(panner);

    const bp2 = ctx.createBiquadFilter();
    bp2.type = 'bandpass';
    bp2.frequency.value = 2000 + Math.random() * 2000; // 2–4 kHz skin slap
    bp2.Q.value = 1.6 + Math.random() * 1.4;
    const g2 = ctx.createGain();
    g2.gain.value = 1.1;
    personIn.connect(bp2).connect(g2).connect(panner);

    const bpLow = ctx.createBiquadFilter();
    bpLow.type = 'bandpass';
    bpLow.frequency.value = 180 + Math.random() * 45; // ~200 Hz thump
    bpLow.Q.value = 2.5;
    const gLow = ctx.createGain();
    gLow.gain.value = 0.45;
    personIn.connect(bpLow).connect(gLow).connect(panner);

    let t = startOffset;
    while (t < endOffset) {
      const rise = Math.min(1, t / 0.4);
      const amp = personGain * (0.3 + 0.7 * rise) * (0.75 + Math.random() * 0.5);

      const src = ctx.createBufferSource();
      src.buffer = claps[(Math.random() * claps.length) | 0];
      const g = ctx.createGain();
      g.gain.setValueAtTime(amp, now + t);

      src.connect(g).connect(personIn);
      src.start(now + t);

      t += (1 / rate) * (0.85 + Math.random() * 0.3); // ±15% jitter
    }
  }
}

function bell(ctx, dest, { strikes = 1, distance = 0.6 } = {}) {
  const now = ctx.currentTime;
  const dist = Math.max(0, Math.min(1, distance));
  const fundamental = 220; // A3, warm church bell
  const partials = [
    { ratio: 0.5, amp: 0.45, decay: 6.8 },
    { ratio: 1.0, amp: 0.85, decay: 6.2 },
    { ratio: 1.2, amp: 0.55, decay: 5.8 },
    { ratio: 1.5, amp: 0.42, decay: 5.5 },
    { ratio: 2.0, amp: 0.5, decay: 5.2 },
    { ratio: 2.5, amp: 0.28, decay: 4.8 },
    { ratio: 3.0, amp: 0.22, decay: 4.5 },
  ];

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 3800 - dist * 2900; // larger distance = more low-pass
  lp.Q.value = 0.7;

  const dry = ctx.createGain();
  dry.gain.value = (1 - dist * 0.55) * 0.35;
  const wet = ctx.createGain();
  wet.gain.value = (0.25 + dist * 0.65) * 0.35;

  const conv = ctx.createConvolver();
  conv.buffer = getRoomIR(ctx, 2.8, 2.0, 2200);

  lp.connect(dry).connect(dest);
  lp.connect(conv).connect(wet).connect(dest);

  for (let s = 0; s < strikes; s++) {
    const strikeTime = now + s * 2.4;
    for (const p of partials) {
      const freq = fundamental * p.ratio;
      // Slight beating via detuned pair on main lower partials
      const voices = p.ratio <= 1.5 ? [-0.6, 0.7] : [0];
      for (const detuneHz of voices) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq + detuneHz, strikeTime);

        const g = ctx.createGain();
        const peak = (p.amp / voices.length) * (1 - dist * 0.35);
        g.gain.setValueAtTime(0.0001, strikeTime);
        g.gain.linearRampToValueAtTime(peak, strikeTime + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, strikeTime + p.decay);

        osc.connect(g).connect(lp);
        osc.start(strikeTime);
        osc.stop(strikeTime + p.decay + 0.05);
      }
    }
  }
}

function rain(ctx, dest, { level = 0.4 } = {}) {
  const now = ctx.currentTime;
  const noiseBuf = getNoiseBuffer(ctx, 2);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(Math.max(0.01, level), now + 1.0);
  master.connect(dest);

  // Soft drizzle bed on stone
  const bedSrc = ctx.createBufferSource();
  bedSrc.buffer = noiseBuf;
  bedSrc.loop = true;

  const bedHp = ctx.createBiquadFilter();
  bedHp.type = 'highpass';
  bedHp.frequency.value = 500;

  const bedLp = ctx.createBiquadFilter();
  bedLp.type = 'lowpass';
  bedLp.frequency.value = 2600;

  const bedGain = ctx.createGain();
  bedGain.gain.value = 0.22;

  bedSrc.connect(bedHp).connect(bedLp).connect(bedGain).connect(master);
  bedSrc.start(now);

  // Sparse random droplet ticks
  let stopped = false;
  let timerId = null;

  function scheduleDrop() {
    if (stopped) return;
    const t = ctx.currentTime + 0.02 + Math.random() * 0.08;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const f = 900 + Math.random() * 2200;
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * 0.65, t + 0.025);

    const g = ctx.createGain();
    const amp = 0.04 + Math.random() * 0.08;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);

    osc.connect(g).connect(master);
    osc.start(t);
    osc.stop(t + 0.035);

    timerId = setTimeout(scheduleDrop, 70 + Math.random() * 220);
  }
  scheduleDrop();

  return {
    stop() {
      if (stopped) return;
      stopped = true;
      if (timerId) clearTimeout(timerId);
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), t);
      master.gain.linearRampToValueAtTime(0.0001, t + 1.5);
      setTimeout(() => {
        try { bedSrc.stop(); } catch {}
        master.disconnect();
      }, 1600);
    },
  };
}

      return { applause, bell, rain };
    })();
    const SND = { ctx: null, out: null, rain: null };
    const sndCtx = () => { if (!SND.ctx) { try { SND.ctx = new (window.AudioContext || window.webkitAudioContext)(); SND.out = SND.ctx.createGain(); SND.out.gain.value = 1.0; SND.out.connect(SND.ctx.destination); } catch { return null; } } if (SND.ctx.state === 'suspended') SND.ctx.resume?.(); return SND.ctx; };
    const sfx = (kind) => {
      if (FF || !S.L.snd) return; const c = sndCtx(); if (!c) return;
      if (kind === 'applause') { const el = (SND.clap ??= Object.assign(new Audio(audioUrl('sfx_applause2.m4a')), { preload: 'auto' })); el.volume = 0.55; try { el.currentTime = 0; } catch {} el.play().catch(() => {}); } else if (kind === 'bell') AGY.bell(c, SND.out, { strikes: 2, distance: 0.7 });
    };
    const rainSync = () => { const want = !FF && S.L.snd && S.mode === 'play' && SX.rain && SX.rain.visible; if (want && !SND.rain) { const c = sndCtx(); if (c) SND.rain = AGY.rain(c, SND.out, { level: 0.25 }); } else if (!want && SND.rain) { SND.rain.stop(); SND.rain = null; } };
    let btn = null, expBtn = null;
    let FZ = null;          // 停下来那一刻的样子（点完词再点空白处，回到这个样子）
    const snap = () => { FZ = { dims: Object.fromEntries(['folk', 'bal', 'chopin', 'alt'].map((k) => [k, ACT[k].dimTo])), rings: Object.fromEntries(MAIN.map((k) => [k, RINGS[k].holdTo])), rims: Object.fromEntries(MAIN.map((k) => [k, RIM[k].to])), gaze: { to: GZ.to, mode: GZ.mode }, follow: SP.follow }; };
    const setBtn = () => { panelSync(); };          // 面板上的按钮、开关、高亮跟着走
    const say = (span) => { if (fake || !span) return; if (!blobReady(AURL)) { const key = AURL; blobGet(key).then(() => { if (!dead && AURL === key && S.mode !== 'play') say(span); }); return; } const s = Math.min(...span.map(startOf)), e = Math.max(...span.map(endOf)); audUse(); try { audio.currentTime = Math.max(0, s - 0.03); } catch {} S.sayEnd = e + 0.05; audio.play().catch(() => {}); };          // 内存里那份还没到就等它（理由同 audAt）
    const restoreTemp = () => {
      if (TMP_ST.grey != null) ACT.folk.greyTo = TMP_ST.grey;
      if (TMP_ST.clap != null) { OBJ.clap = OBJ.clapTo = TMP_ST.clap; }
      if (TMP_ST.lean != null) { OBJ.lean = OBJ.leanTo = TMP_ST.lean; }
      if (TMP_ST.dais != null) { OBJ.daisTo = TMP_ST.dais; }
      if (TMP_ST.cam) camBack();
      for (const k in TMP_ST) delete TMP_ST[k];
      REPLAY.kind = null; ghostsOut();
    };
    const clearFX = () => {
      wordsOut(); restoreTemp(); relClear();
      if (FZ) { for (const k in FZ.dims) ACT[k].dimTo = FZ.dims[k]; for (const k of MAIN) { RINGS[k].holdTo = FZ.rings[k]; RIM[k].to = FZ.rims[k]; } GZ.to = 0; GZ.until = 0; SP.follow = FZ.follow; }
    };
    const tapSpan = (p) => { const key = NOTE_OF[p], s = sentOf(p); return ORDER.filter((q) => NOTE_OF[q] === key && sentOf(q) === s); };
    const tapPiece = (p, rect) => {
      clearFX();
      const span = tapSpan(p), wd = wordOf(p); OV.tap = S.L.wcard && wd ? (wd.grp || [p]) : span; OV.sel = refOf(p); syncOverlay(); if (!QUIET && !(wd && sayItem(wd.head || wd.w)) && !sayItem(NOTE[NOTE_OF[p]]?.[0])) say(span);
      let at = null; if (S.L.wcard && wordOf(p)) wordsOut(); else { TAPPING = true; at = runRoute(routeOf(p), 'tap'); TAPPING = false; }          // 词卡开着：点词只出词卡和那样东西，不再飘短语          // 点到的词：不管“飘出的英文”开没开，都把它的英文、音标和中文写出来
      if (S.L.wcard) { if (wordOf(p)) wcWord(p, NOTE_OF[p], span); else wcOpen(NOTE_OF[p], span, p, rect, at); } else showInfo(NOTE_OF[p], span, at || folkHead().add(new V3(0, -0.08, 0.05)));
    };
    const tapActor = (k) => {
      clearFX();
      const main = IS5(CUR) ? { folk: ['folkmusic', [1, 2], 'Polish folk music'], bal: ['people', [9, 10], 'some people'], chopin: ['chopins', [31, 32], 'Chopin’s music'] }[k] : PARA_DATA[CUR].actors[k];
      if (!main) return;
      OV.tap = main[1]; OV.sel = k; syncOverlay(); if (!sayItem(main[2])) say(main[1]);
      TAPPING = true; const at = IS5(CUR) ? PH.noun(k, main[2], 'tap') : PH.phrase(k, main[2], 'tap'); TAPPING = false;          // 点到的人：同上，总是写出它的英文
      if (S.L.wcard) wcOpen(main[0], main[1], main[1][0], null, at); else showInfo(main[0], main[1], at);
    };
    const vizSet = (name) => { if (typeof LESSON_VIZ === 'function') LESSON_VIZ(name || null); };          // 这一课给某个词做的专门效果（比如把 100 米一段扫出来）
    const clearTap = () => { vizSet(null); clearFX(); OV.tap = null; OV.sel = null; syncOverlay(); wcClose(false); hlClear(); WC.rel = null; };
    const REL = { g: null, t: 0, n: 0 };
    const RIMC = {};
    const relClear = () => { for (const k in RIMC) { RIM[k]?.U.uRimC.value.copy(RIMC[k]); delete RIMC[k]; } if (REL.ring) { TH.remove(REL.ring); REL.ring.geometry.dispose(); REL.ring.material.dispose(); REL.ring = null; } if (REL.g) { TH.remove(REL.g); REL.g.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); REL.g = null; } };
    const relTick = (dt) => { if (REL.ring) { REL.rt += dt; const k = 1 + 0.08 * Math.sin(REL.rt * 4); REL.ring.scale.set(k, k, 1); REL.ring.material.opacity = Math.min(0.85, REL.rt * 2.5); } if (!REL.g) return; REL.t = Math.min(1, REL.t + dt / 0.55); const k = ease(REL.t); REL.tube.geometry.setDrawRange(0, Math.floor(REL.n * k / 3) * 3); REL.head.visible = k > 0.96; };
    const entAt = (k) => { const A = !IS5(CUR) && PX[CUR]?.anchors; if (A && A[k]) { try { return A[k]('').clone(); } catch { return null; } } return null; };
    const entOfKey = (key) => { for (let i = 0; i < WORDS.words.length; i++) if (NOTE_OF[i] === key) { const r = refOf(i); if (r) return r; } return null; };
    const relShow = (pos, links, self) => {          // 点到的词：它说的那个人亮成词性颜色；代词：它指的那个人亮起来（不画箭头、不画圈）
      relClear(); if (!S.L.light) return;
      const glowE = (e, col) => { if (!e || !RIM[e]) return; RIMC[e] ??= RIM[e].U.uRimC.value.clone(); RIM[e].U.uRimC.value.set(col); rimOn(e, 1); };          // 点到的词说的是谁：他亮成这个词的词性颜色
      glowE(self, (POS[pos] || POS.phr)[1]);
      const subj = links.find((l) => l[1] === '主语'), obj = links.find((l) => /宾语/.test(l[1])), ante = links.find((l) => l[1] === '指代');
      if (ante) { const e = entOfKey(ante[0]); if (e) { OV.sel = e; glowE(e, POS.pron[1]); } }
    };
    const stageHit = (ray) => { const cand = []; TH.traverse((o) => { if (!o.isMesh || o.userData.lbwHull || o.userData.noFrame) return; let q = o; while (q) { if (!q.visible) return; q = q.parent; } cand.push(o); }); return ray.intersectObjects(cand, false).length > 0; };          // 这一点有没有落在小剧场的实物上
    const isReading = () => typeof LESSON_ENTS === 'function' || Object.keys(ENTMAP).length > 0;          // 用通用引擎生成的读课文的课：画面里点的是“哪样东西”
    const entPick = (ray) => {          // 画面里点到的东西：只认这一段能点的东西；每个零件一个略放大的包围盒（细胳膊细腿也点得到），挡在前面的才算，点中的里面取最小、最具体的
      const E = ENTS(), M = (ENTMAP[CUR] || {}).words || {}, used = new Set((ENTMAP[CUR] || {}).pick || Object.values(M).map((e) => e.ent).filter(Boolean)), bx = new THREE.Box3(), hit = new V3(), sz = new V3(), cands = [];
      for (const k of used) { const objs = E[k]; if (!objs) continue; let tot = 0, best = null;
        for (const o of objs) { if (!o || !shown(o)) continue;
          o.traverse((m) => { if (!m.isMesh || m.material?.visible === false || m.material?.colorWrite === false) return; let v = m; while (v && v !== o) { if (!v.visible) return; v = v.parent; } if (!m.visible) return;
            bx.setFromObject(m); if (bx.isEmpty()) return; bx.getSize(sz); if (m.material?.type === 'MeshBasicMaterial' && sz.y < 0.004) return; bx.expandByScalar(0.006); bx.getSize(sz); const vol = sz.x * sz.y * sz.z; tot += vol;
            if (ray.ray.intersectBox(bx, hit)) { const d = hit.distanceTo(ray.ray.origin); if (!best || vol < best.vol) best = { vol, d }; } }); }
        if (best && entWord(k) != null) cands.push({ k, vol: best.vol, d: best.d, tot }); }          // 叫它名字的词还没读到的东西不算，退到下一个
      if (!cands.length) return null;
      const flat = (m) => { if (m.material?.type !== 'MeshBasicMaterial') return false; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); return (g.boundingBox.max.y - g.boundingBox.min.y) * m.getWorldScale(sz).y < 0.004; }, first = ray.intersectObject(TH, true).find((h) => { const m = h.object; return m.isMesh && m.material?.visible !== false && m.material?.colorWrite !== false && !m.material?.transparent && !flat(m) && shown(m); }), d0 = first ? first.distance : Infinity;          // 视线碰到的第一个真东西：在它后面的不算（点名次牌不会穿过去点到射击场）
      return cands.filter((c) => c.d < d0 + 0.004).reduce((b, c) => (!b || c.vol < b.vol * 0.95 || (c.vol <= b.vol * 1.05 && c.tot < b.tot) ? c : b), null);
    };
    const entWord = (k) => { const ws = wordsOfEnt(k).filter((i) => startOf(i) <= Math.max(OV.readT, 0) + 0.02); const nm = String(((ENTMAP[CUR] || {}).pins || {})[k] || '').split('·')[0].trim().toLowerCase(), cl = (q) => (wordOf(q)?.w || '').replace(/[.,;:!?”“"’']+/g, '').toLowerCase(), byName = nm ? ws.filter((q) => cl(q) && nm.split(/\s+/).includes(cl(q))) : []; if (byName.length) return byName[byName.length - 1]; if (nm) return null; return ws.find((q) => ['noun', 'pron'].includes(wordOf(q)?.pos)) ?? ws[0] ?? null; };          // 有名字却还没读到叫它的词：不拿别的沾边词凑          // 指这样东西的那个词：先找它的名字（标签上写的名字，取最近读到的那次），再退到第一个名词或代词
    const hitTest = (ray) => {
      if (!overlay) return null;
      if (EXP.on) { for (const h of ray.intersectObjects(EXP.nodes.map((n) => n.s), false)) return { exp: h.object.userData.expNode }; return null; }          // 拆开的时候只能点拆开的那几块
      const objs = isReading() ? [overlay] : [overlay, ...PICK.filter((m) => { let o = m.parent; while (o && o !== Wd) { if (!o.visible) return false; o = o.parent; } return true; })];
      if (INFO.s && INFO.a > 0.5 && ray.camera) objs.unshift(INFO.s);
      for (const h of ray.intersectObjects(objs, false)) {
        if (h.object === INFO.s) return { info: true };
        if (h.object !== overlay) return { actor: h.object.userData.key };
        const px = X0 + h.uv.x * (X1 - X0), py = Y0 + (1 - h.uv.y) * (Y1 - Y0);
        for (const [si, last] of SENT.map((x, i) => [i, x[1]])) { if (!ANAT5[si]) continue; const b = boxOf(last); if (endOf(last) <= OV.readT + 0.05 && px >= b[2] - 2 && px <= b[2] + 30 && py >= b[1] - 6 && py <= b[1] + 30) return { star: si }; }          // 句末的 ✦：拆开这一句
        const p = pieceAt(px, py); if (p != null && startOf(p) <= OV.readT + 0.01) return { piece: p };          // 读到了的词才能点
      }
      return null;
    };
    const layerSync = () => {          // 面板上的开关变了：关掉的那一层收起来
      if (!S.L.words) wordsOut();
      if (!S.L.wcard) { wcClose(false); wcClose(true); relClear(); }
      if (!S.L.light) { ghostsOut(); REPLAY.kind = null; }
      if (S.L.light && S.mode === 'freeze' && FZ && S.endFreeze) { TABLEAU[S.si](); for (const k of MAIN) RIM[k].to = RIM[k].to; }
      if (!S.L.ring) for (const k of MAIN) RINGS[k].holdTo = 0;
    };
    const resetAll = () => {
      expClose(true); MEL.a = MEL.aTo = 0; MEL.s = MEL.sTo = 0; MEL.delay = 0;
      G.grow = G.growTo = 0; G.floor = G.floorTo = 0; GU.uGrow.value = 0; GU.uFloor.value = 0; if (blob) { blob.material.opacity = 0; blob.userData.to = 0; }
      for (const P of PIECES) { P.t = P.to = 0; P.delay = 0; P.g.visible = false; P.fr = 0; P.hold = false; P.lay = 0; if (P.fl) P.fl.visible = false; P.g.scale.set(P.s || 1, 0.001, P.s || 1); }
      OBJ.chand0.visible = false; OBJ.dcol.visible = OBJ.drim.visible = false; OBJ.dcol.scale.y = 0.001;
      for (const P of OBJ.all) { P.pop.t = -1; P.pop.out = false; P.root.visible = false; P.root.scale.setScalar(0.001); P.walk = null; }
      for (const F of [OBJ.altA, OBJ.altB]) { F.root.visible = false; F.root.scale.setScalar(0.001); }
      OBJ.fiddler.root.position.set(-0.5, 0, 0.05); OBJ.couple.position.set(0.46, 0, 0.1); OBJ.cpIn = -1; OBJ.nobles.forEach((P) => { P.stepT = -1; P.root.position.set(P.root.position.x, P.baseY, 0.06); });
      for (const k in ACT) { ACT[k].dim = ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].grey = ACT[k].greyTo = 0; }
      for (const k in RINGS) { RINGS[k].hold = RINGS[k].holdTo = 0; RINGS[k].pulse = -1; }
      for (const k in RIM) { RIM[k].k = RIM[k].to = 0; RIM[k].pulse = -1; RIM[k].U.uRimK.value = 0; }
      for (const k in BUMP) { BUMP[k] = -1; BY[k] = 0; }
      GZ.a = GZ.to = 0; GZ.mode = 'down'; gaze.visible = false;
      for (const g of GW) { TH.remove(g.s); g.s.material.dispose(); } GW.length = 0;
      if (INFO.s) { TH.remove(INFO.s); INFO.s.material.dispose(); INFO.s = null; }
      for (const g of GHOSTS) { g.g.parent?.remove(g.g); g.mat.dispose(); } GHOSTS.length = 0;
      pAge.fill(9); pA.fill(0);
      for (const k in TMP_ST) delete TMP_ST[k]; REPLAY.kind = null;
      WAVE.t = -1; WAVE.hit = false; WAVE.m.material.opacity = 0;
      Object.assign(OBJ, { fiddle: 0, fiddleTo: 0, spin: 0, spinTo: 0, lean: 0, leanTo: 0, clap: 0, clapTo: 0, pl: 0, plTo: 0, glow: 0, glowTo: 0, dais: 0, daisTo: 0, chand: 0, chandTo: 0, roof: 1, roofTo: 1 });
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
      mood('day'); MOOD.setRGB(1, 1, 1); SKY.f.setRGB(1, 1, 1); SKY.b.setRGB(1, 1, 1); SKY.far = 0;
      SP.follow = null; SP.Ito = 0; S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null;
      if (SX.all) { sxReset(); OBJ.piano.g.position.set(-0.27, 0, -0.16); OBJ.FG.position.set(0, OBJ.FG.position.y, 0.07); WAVE.m.position.set(-0.27, 0.006, -0.16); }
      syncOverlay();
    };
    // ── 换段：书上的透明纸挪到这一段、朗读换成这一段、面板换原文；世界收起来，读的时候按这一段长出来
    const NEXTP = Object.fromEntries(PKEYS.slice(0, -1).map((k, i) => [k, PKEYS[i + 1]]));
    const P5 = { W: WORDS, sent: SENT, piece: PIECE, chunks: CHUNKS, refs: REFS, note: NOTE, noteOf: NOTE_OF };
    let CUR = PKEYS.includes('p5') ? 'p5' : PKEYS[PKEYS.length - 1];
    const setOverlayRect = (page, x0, y0, x1, y1) => { OVPAGE = page; X0 = x0; Y0 = y0; X1 = x1; Y1 = y1; ov.width = Math.round((X1 - X0) * CS); ov.height = Math.round((Y1 - Y0) * CS); ovTex.dispose(); if (overlay) { overlay.geometry.dispose(); overlay.geometry = gridGeo(X0, Y0, X1, Y1, 16, 3, 0.0026); } OV.sig = ''; };
    const placePlayFrame = () => {          // 读的时候的取景：这一段在书上的位置加上中间的小剧场
      frames.play.position.copy(SX.play0.p); frames.play.scale.copy(SX.play0.s); return;          // 七段都用同一个取景
      const lo = new V3(1e9, 1e9, 1e9), hi = new V3(-1e9, -1e9, -1e9); for (const [x, y] of [[X0, Y0], [X1, Y0], [X0, Y1], [X1, Y1]]) { const p = pageAt(OVPAGE, x, y, 0.02); lo.min(p); hi.max(p); }
      const th = TH.position; lo.min(new V3(th.x - 0.62, 0.02, th.z - 0.62)); hi.max(new V3(th.x + 0.62, 1.18, th.z + 0.62)); frames.play.position.copy(lo).add(hi).multiplyScalar(0.5); frames.play.scale.set((hi.x - lo.x) / 2.05, (hi.y - lo.y) / 1.16, (hi.z - lo.z) / 1.36);          // 这个框本身是 2.05 × 1.16 × 1.36
    };
    const paraURL = (k) => (IS5(k) ? audioUrl('p5.m4a') : PARA_DATA[k] ? audioUrl(PARA_DATA[k].file) : null);
    const setPara = (key, frame = true) => {
      S.contT = 0;
      if (!IS5(key) && !PARA_DATA[key]) return;
      expClose(true); if (overlay) clearTap(); audio.pause(); fake = null; S.mode = 'idle'; S.endFreeze = false; S.sayEnd = 0; S.tsTo = 1;
      CUR = key;
      if (IS5(key)) { WORDS = P5.W; SENT = P5.sent; PIECE = P5.piece; CHUNKS = P5.chunks; REFS = P5.refs; NOTE = P5.note; NOTE_OF = P5.noteOf; BEATS = BEATS5; TABLEAU = TABLEAU5; ANAT5 = ANAT5_P5; MARKS = MARKS5; }
      else { const Dd = PARA_DATA[key], Xx = PX[key]; WORDS = { page: Dd.page, words: Dd.words }; SENT = Dd.sent; PIECE = {}; CHUNKS = Dd.chunks; REFS = Object.fromEntries(Object.entries(Dd.refs).map(([k, spans]) => [k, { color: P5.refs[k].color, hex: P5.refs[k].hex, spans }])); NOTE = Dd.note; NOTE_OF = Dd.noteOf; BEATS = Xx.beats; TABLEAU = Xx.tableau; ANAT5 = Dd.anat; MARKS = Dd.marks.map((L) => ({ un: L.filter((m) => m[0] === 'under').flatMap((m) => m[1]), bx: L.filter((m) => m[0] === 'box').flatMap((m) => m[1]) })); }
      ORDER = CHUNKS.flat(); TOTAL = WORDS.words[WORDS.words.length - 1].e; buildText();
      if (IS5(key)) setOverlayRect(LEFT, 150, 1384, 1300, 1604); else { const bs = WORDS.words.filter((w) => w.pg == null || w.pg === WORDS.page).map((w) => w.b); setOverlayRect(WORDS.page, Math.min(...bs.map((b) => b[0])) - 38, Math.min(...bs.map((b) => b[1])) - 18, Math.max(...bs.map((b) => b[2])) + 46, Math.max(...bs.map((b) => b[3])) + 18); }
      AURL = paraURL(key); audio.src = srcOf(AURL); audio.playbackRate = S.rate; waKey = ''; wa.pause(); waEnd = 0; blobGet(AURL); if (WAUD[key]) blobGet(audioUrl(`words_${key}.m4a`));
      if (key === 'p3' || key === 'p7') ensurePaper();
      if (G.grow > 0.02 || PIECES.some((P) => P.to > 0)) { sceneTo(key); S.keep = true; } else { resetAll(); S.keep = false; }          // 台上已经有东西：不清空，换过去
      placePlayFrame(); if (frame) camHome(); OV.sig = ''; syncOverlay(); setBtn();
    };
    const play = () => { if (S.mode === 'idle') { const lead = S.keep; if (S.keep) S.keep = false; else resetAll(); S.mode = 'play'; S.ts = S.tsTo = 1; if (lead) fake = { t: -0.5, lead: true }; else { audUse(); try { audio.currentTime = 0; } catch {} audio.play().catch(() => { fake = { t: 0 }; }); } camHome(); if (NEXTP[CUR]) blobGet(paraURL(NEXTP[CUR])); } setBtn(); };          // 换段：先让上一段的布景落下去，半秒后再开始读
    const stopAt = (end) => { S.mode = 'freeze'; S.endFreeze = end; S.tsTo = 0; S.readPos = tNow(); audio.pause(); if (fake) fake.paused = true; OV.chunk = -1; OV.upto = null; };
    const freeze = () => { stopAt(true); OV.marks = S.si; if (S.L.light) TABLEAU[S.si](); snap(); syncOverlay(); setBtn(); };          // 一句读完：讲
    const pause = () => { stopAt(false); snap(); syncOverlay(); setBtn(); };          // 读到一半按了空格：也能点词
    const resume = () => {
      if (S.mode !== 'freeze') return;
      expClose(true); clearTap(); OV.marks = -1; S.sayEnd = 0;
      if (S.endFreeze && S.si >= SENT.length - 1) { const nx = NEXTP[CUR]; if (nx) { setPara(nx); play(); } else { S.mode = 'idle'; play(); } return; }          // 一段读完：接着读下一段
      if (S.endFreeze) { S.si++; }
      for (const k of MAIN) { RINGS[k].holdTo = 0; RIM[k].to = 0; }
      if (FZ) { for (const k in FZ.dims) ACT[k].dimTo = FZ.dims[k]; SP.follow = FZ.follow; }
      S.mode = 'play'; S.tsTo = 1; syncOverlay();
      if (fake) { fake.t = S.readPos; fake.paused = false; } else audAt(S.readPos);
      setBtn();
    };
    const seekTo = (t, then) => {          // 把场景放到朗读的第 t 秒：这一段从头重建，在看不见的地方快进过去
      if (!ready || !SELF) return;
      expClose(true); clearTap(); audio.pause(); fake = null; S.contT = 0; S.stopSi = -1;
      S.mode = 'idle'; S.keep = false; hlClear(); resetAll();
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; S.endFreeze = false; FZ = null; Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
      S.mode = 'play'; S.ts = S.tsTo = 1; fake = { t: 0 }; const r = S.rate; S.rate = 1; FF = true;
      try { for (let i = 0; i < 4000 && fake.t < t - 1e-4; i++) SELF.update(Math.min(1 / 12, t - fake.t)); } finally { FF = false; S.rate = r; }
      const tt = fake.t; fake = null;
      if (then === 'play') audAt(tt);
      else { audUse(); try { audio.currentTime = tt; } catch {} S.mode = 'freeze'; S.endFreeze = false; S.tsTo = 0; S.ts = 0; S.readPos = tt; OV.chunk = -1; OV.upto = null; }
      OV.sig = ''; syncOverlay(); setBtn();
    };
    const playOf = (p) => { const e = entOf(p), W = wordOf(p); if (!e || e.play === false) return null; if (e.play != null) return { from: e.play, lead: 0.25 }; return W && W.pos === 'verb' && e.ent ? { from: p, lead: 0.9 } : null; };          // 这个词点下去要不要把那一下重新演一遍、从哪儿演起
    const playEnd = (p, b) => { const ns = SENT[sentOf(p) + 1]; return Math.min(TOTAL, b, ns ? startOf(ns[0]) - 0.05 : TOTAL); };          // 重新演到这一句结束为止，不演进下一句
    let QUIET = false;
    const wordClick = (p, rect) => {          // 点段落卡或词卡里的词：场景直接停在这个词演完整的那一刻（不放朗读、不往下演），再弹出它的词卡；要看动作过程点词卡里的“再演一遍”
      if (!ready) return;
      const tw = focusT(p);
      if (S.mode !== 'freeze' || Math.abs((S.readPos ?? 0) - tw) > 0.25) seekTo(tw, 'stop');
      tapPiece(p, rect);
    };
    const replaySent = (si) => { S.stopSi = si; seekTo(Math.max(0, startOf(SENT[si][0]) - 0.35), 'play'); S.stopSi = si; };          // 再演一遍：这一句从头演，演完停住
    const toggle = () => { if (!ready) return; if (EXP.on) { expClose(); return; } if (S.mode === 'idle') play(); else if (S.mode === 'play') pause(); else resume(); };
    const onKey = (e) => { if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return; if (EXP.on) { if ([' ', 'Enter', 'Escape'].includes(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); expClose(); } return; } if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } };          // 看句子结构时：空格 / Esc 收回
    addEventListener('keydown', onKey, true);          // 捕获阶段：拆句时 Esc 只落回原句，不关整张活页

    // ── 句子的结构：点句末的 ✦（书上或左边原文里），这一句从书上它印着的地方升起来，在小剧场前上方按原句排好，然后自己拆开——
    //   主干一行在最前面；修饰它的那块退后一层，挂在它说明的词正下方，一个小挂钩连着；破折号后面那半句在最下面一行、退得最后。
    //   左边面板上一条“原句 —— 拆开”：拖到哪就拆开多少，点两头直接到原句或全拆开。字是课本那种清楚的深色衬线字，正对着看；
    //   拆开以后整块轻轻地左右转一点点，前后几层看得出来。原句、拆开、拖到中间，都写词性、都有挂钩（词性标注可以关）。
    //   点一块：它和世界里它说的那部分一起亮、读一遍，旁边出中文（挂着的那块上面出它回答的问题）。再点 ✦ 或按空格、Esc：落回书上。
    //   新的样子（面板上有临时的“对比：现在 / 新”）：拆开时整块侧过来一点点，每个字转回来正对着看的人，前后几层错开看得出；每一块下面一道同色的线，表示它是一个成分。
    const XC = { folk: '#a8261c', bal: '#1d47a6', chopin: '#8f5a00', grey: '#5f584f', ink: '#2a211b' };
    const ANAT5_P5 = [
      [
        { id: 'pfm', parts: [['Polish folk music', 'folk']], kind: 'trunk', ref: 'folk', g: '波兰民间音乐', gl: '主语', ps: [0, 1, 2] },
        { id: 'was', parts: [['was', 'ink']], kind: 'trunk', g: '是', gl: '系动词', ps: [3] },
        { id: 'kind', parts: [['a kind of music', 'folk']], kind: 'trunk', ref: 'folk', g: '一种音乐', gl: '表语', ps: [4, 5, 6, 7] },
        { id: 'that', parts: [['that some people looked down on at the time', 'bal']], kind: 'mod', head: 'kind', ref: 'bal', q: 'What kind of music?  什么样的音乐？', g: '当时有些人看不起的', gl: '定语从句（修饰 a kind of music）', ps: [8, 9, 10, 11, 12, 13, 14, 15, 'a16'] },
        { id: 'seen', parts: [['— ', 'grey'], ['it', 'folk'], [' was seen as too simple and common', 'grey']], kind: 'next', ref: 'folk', g: '——它被看作太简单、太普通', gl: '补充说明 · 被动', ps: ['b16', 17, 18, 19, 20, 21, 22, 23] },
      ],
      [
        { id: 'but', parts: [['But', 'ink']], kind: 'trunk', g: '但是', gl: '转折', ps: [24] },
        { id: 'it', parts: [['it', 'folk']], kind: 'trunk', ref: 'folk', g: '它（民间音乐）', gl: '主语', ps: [25] },
        { id: 'became', parts: [['became', 'ink']], kind: 'trunk', g: '成了', gl: '系动词', ps: [26] },
        { id: 'char', parts: [['an important characteristic', 'ink']], kind: 'trunk', g: '一个重要特点', gl: '表语', ps: [27, 28, 29] },
        { id: 'of', parts: [['of Chopin’s music', 'chopin']], kind: 'mod', head: 'char', ref: 'chopin', q: 'Whose characteristic?  谁的特点？', g: '肖邦音乐的', gl: '介词短语（修饰 characteristic）', ps: [30, 31, 32] },
      ],
      [
        { id: 'use', parts: [['His', 'chopin'], [' use', 'ink']], kind: 'trunk', ref: 'chopin', g: '他的运用', gl: '主语', ps: [33, 34] },
        { id: 'caused', parts: [['caused', 'ink']], kind: 'trunk', g: '使得', gl: '谓语', ps: [39] },
        { id: 'people', parts: [['people', 'bal']], kind: 'trunk', ref: 'bal', g: '人们', gl: '宾语', ps: [40] },
        { id: 'ofp', parts: [['of Polish folk music', 'folk']], kind: 'mod', head: 'use', ref: 'folk', q: 'Use of what?  运用什么？', g: '对波兰民间音乐的', gl: '介词短语（修饰 use）', ps: [35, 36, 37, 38] },
        { id: 'see', parts: [['to see ', 'bal'], ['it', 'folk'], [' as a valuable art form', 'folk']], kind: 'mod', head: 'people', ref: 'bal', hook: 'ink', q: 'Caused people to do what?  使人们怎样？', g: '把它看作一种有价值的艺术形式', gl: '宾语补足语（cause sb to do）', ps: [41, 42, 43, 44, 45, 46, 47, 48] },
      ],
    ];
    let ANAT5 = ANAT5_P5;          // 当前这一段每句的结构（别的段从 PARA_DATA 里换）
    const XTEX = new Map();
    const inkTex = (parts, { size = 104, weight = 600, italic = false, cjk = false } = {}) => {          // 深色的印刷体字，外面一圈纸色的晕（在木纹和小剧场前面都看得清）
      const key = parts.map((p) => p.join('|')).join('/') + `|${size}|${weight}|${italic}|${cjk}`; if (XTEX.has(key)) return XTEX.get(key);
      const font = `${italic ? 'italic ' : ''}${weight} ${size}px Georgia, "Times New Roman"${cjk ? ', "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei"' : ''}, serif`;
      const mc = document.createElement('canvas').getContext('2d'); mc.font = font;
      const ws = parts.map(([t]) => mc.measureText(t).width), pad = size * 0.42, w = Math.ceil(ws.reduce((a, b) => a + b, 0) + pad * 2), h = Math.ceil(size * 1.55), y = h * 0.54;
      const each = (fn) => { let x = pad; parts.forEach(([t, c], i) => { fn(t, c, x); x += ws[i]; }); };
      const t = canvasTex(w, h, (c) => {
        c.font = font; c.textBaseline = 'middle'; c.lineJoin = 'round';
        c.save(); c.shadowColor = 'rgba(255,247,230,1)'; c.shadowBlur = size * 0.28; c.fillStyle = 'rgba(255,247,230,0.92)'; each((tx, _, x) => c.fillText(tx, x, y)); each((tx, _, x) => c.fillText(tx, x, y)); c.restore();
        c.lineWidth = size * 0.11; c.strokeStyle = 'rgba(255,248,236,0.97)'; each((tx, _, x) => c.strokeText(tx, x, y));
        each((tx, col, x) => { c.fillStyle = XC[col] || col; c.fillText(tx, x, y); });
      });
      const out = { t, aspect: w / h, inner: (w - pad * 2) / w }; XTEX.set(key, out); return out;
    };
    const ST = new THREE.Group(); ST.visible = false; Wd.add(ST);          // 整块句子：一个立体的东西，面朝 GDIR（就是镜头看过来的方向）；拆开时几层往后错开，轻轻地左右转一点点，看得出前后
    const GDIR = new V3(-0.17, 0.44, 0.88).normalize(), CAMDIR = [-0.17, 0.44, 0.88], STQ = new THREE.Quaternion();
    const EXP = { on: false, si: 0, nodes: [], hooks: [], sel: null, phase: 'off', pt: 0, tok: 0, A: new V3(), tq: new THREE.Quaternion(), d: 0, dTo: 0, drag: false, pro: 1, pk: 1 };          // pro：临时对比，1 是新的样子（侧着看出几层、字正对你、每层一片淡玻璃），0 是现在的样子          // d：拆开了多少（0 是原句，1 是全拆开），面板上可以拖
    const expBy = (id) => EXP.nodes.find((n) => n.id === id);
    const pageSpot = (ps) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of ps) { const b = boxOf(p); x0 = Math.min(x0, b[0]); x1 = Math.max(x1, b[2]); y0 = Math.min(y0, b[1]); y1 = Math.max(y1, b[3]); } return pageAt(OVPAGE, (x0 + x1) / 2, (y0 + y1) / 2, 0.01); };
    const toST = (pWd) => ST.worldToLocal(Wd.localToWorld(pWd.clone()));
    const faceCam = () => { const cam = globalThis.__lb?.stage?.camera; if (!cam) return false; const keep = ST.quaternion.clone(); ST.lookAt(ST.getWorldPosition(new V3()).sub(cam.getWorldDirection(new V3()))); EXP.tq.copy(ST.quaternion); ST.quaternion.copy(keep); return true; };          // 正对着镜头看的方向（升起、收回时镜头在动，字跟着保持是平的）
    const HT = 0.1, HM = 0.094, DY = 0.19, DZ = 0.28, GAP = 0.06, SWAY = 0.045, TURN = 0.2, IDQ = new THREE.Quaternion();          // TURN：新的样子拆开时整块侧过来多少（字自己转回来正对着看的人）
    const orderOf = (n) => { const p = n.ps[0]; return p === 'a16' ? 16 : p === 'b16' ? 16.5 : p; };
    const plane = (tex, h, ro) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(h * tex.aspect, h), new THREE.MeshBasicMaterial({ map: tex.t, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false })); m.renderOrder = ro; m.userData.noFrame = true; ST.add(m); return m; };
    const layLine = () => {          // 原句：按英语原来的顺序排，太长就折行；每一行和拆开时同一个高度（拆开只是左右挪、往后退，谁也不穿过谁）
      const list = [...EXP.nodes].sort((a, b) => orderOf(a) - orderOf(b)), maxW = 1.7, gap = 0.045, rows = []; let cur = [], cw = 0;
      for (const n of list) { if (cur.length && cw + gap + n.w > maxW) { rows.push(cur); cur = []; cw = 0; } cw += (cur.length ? gap : 0) + n.w; cur.push(n); }
      if (cur.length) rows.push(cur);
      rows.forEach((row, r) => { const tot = row.reduce((a, n) => a + n.w, 0) + gap * (row.length - 1); let x = -tot / 2; for (const n of row) { n.L.set(x + n.w / 2, -r * DY, 0); x += n.w + gap; } });
    };
    const layTree = () => {          // 拆开：主干一行在最前面；修饰的那块退后一层，挂在它说明的词正下方（修饰的修饰再往下、往后一层）；同一个词下几块并列的一块一行排下去；整句的补充在最下面一行、退得最后
      const N = EXP.nodes, trunk = N.filter((n) => n.kind === 'trunk'), tot = trunk.reduce((a, n) => a + n.w, 0) + GAP * (trunk.length - 1); let x = -tot / 2, maxRow = 0; const rightOf = {};
      for (const n of trunk) { n.T.set(x + n.w / 2, 0, 0); n.row = 0; n.dep = 0; x += n.w + GAP; }
      const place = (h) => {
        const ks = N.filter((n) => n.kind === 'mod' && n.head === h.id).sort((a, b) => orderOf(a) - orderOf(b)); if (!ks.length) return;
        if (ks.some((k) => k.stack)) { ks.forEach((n, i) => { n.row = h.row + 1 + i; n.dep = h.dep + 1; n.T.set(h.T.x - h.w / 2 + 0.07 + n.w / 2, -n.row * DY, -n.dep * DZ); maxRow = Math.max(maxRow, n.row); place(n); }); return; }
        for (const n of ks) { n.row = h.row + 1; n.dep = h.dep + 1; const r = rightOf[n.row] ?? -1e9, x0 = Math.max(h.T.x - n.w / 2, r + 0.08); n.T.set(x0 + n.w / 2, -n.row * DY, -n.dep * DZ); rightOf[n.row] = x0 + n.w; maxRow = Math.max(maxRow, n.row); place(n); }
      };
      for (const n of trunk) place(n);
      for (const n of N.filter((m) => m.kind === 'next')) { n.row = maxRow + 1; n.dep = 1.6; n.T.set(-tot / 2 + n.w / 2, -n.row * DY, -DZ * 1.6); maxRow = n.row; place(n); }
      { let x0 = 1e9, x1 = -1e9; for (const n of N) { x0 = Math.min(x0, n.T.x - n.w / 2); x1 = Math.max(x1, n.T.x + n.w / 2); } const c = (x0 + x1) / 2; for (const n of N) n.T.x -= c; }          // 整块左右居中
    };
    const expFrame = () => { const lo = new V3(1e9, 1e9, 1e9), hi = new V3(-1e9, -1e9, -1e9), pt = new V3(); for (const key of ['L', 'T']) { ST.quaternion.copy(STQ); if (key === 'T') ST.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), TURN * EXP.pro)); ST.updateMatrixWorld(true); for (const n of EXP.nodes) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const P = n[key]; pt.set(P.x + (sx * n.w) / 2, P.y + sy * n.h * 1.3, P.z); Wd.worldToLocal(ST.localToWorld(pt)); lo.min(pt); hi.max(pt); } } ST.quaternion.copy(STQ); ST.updateMatrixWorld(true); const th = TH.position; lo.min(new V3(th.x - 0.62, 0.05, th.z - 0.5)); hi.max(new V3(th.x + 0.62, 0.8, th.z + 0.55)); frames.exp.position.copy(lo).add(hi).multiplyScalar(0.5); frames.exp.scale.set(hi.x - lo.x, hi.y - lo.y, hi.z - lo.z); };
    const expLight = () => {          // 每一块说的那部分都淡淡亮着；点了一块就只亮它说的那部分
      if (!S.L.light) return;
      for (const k of MAIN) RIM[k].to = 0;
      const refs = new Set((EXP.sel ? [EXP.sel] : EXP.nodes).map((n) => n.ref).filter(Boolean));
      for (const r of refs) if (RIM[r]) RIM[r].to = EXP.sel ? 1 : 0.5;
      if (refs.has('bal')) gazeOn(EXP.si === 2 ? 'up' : 'down', EXP.sel ? 1 : 0.6); else GZ.to = 0;
      if (EXP.sel?.ref && RIM[EXP.sel.ref]) bump(EXP.sel.ref);
    };
    const expKill = () => { for (const n of EXP.nodes) for (const m of [n.s, n.l3, n.q3, n.g3, n.u3]) if (m) { ST.remove(m); m.geometry.dispose(); m.material.dispose(); } for (const hk of EXP.hooks) { ST.remove(hk.g); hk.g.traverse((o) => o.geometry?.dispose()); hk.mat.dispose(); } EXP.nodes = []; EXP.hooks = []; EXP.on = false; EXP.phase = 'off'; EXP.sel = null; EXP.drag = false; ST.visible = false; setBtn(); };
    const expClose = (instant = false) => {
      if (!EXP.on) return;
      if (instant) { expKill(); return; }
      if (EXP.phase === 'fold' || EXP.phase === 'sink') return;
      EXP.phase = 'fold'; EXP.pt = 0; EXP.sel = null; EXP.drag = false;
      if (FZ) { for (const k of MAIN) { RIM[k].to = FZ.rims[k]; RINGS[k].holdTo = FZ.rings[k]; } GZ.to = FZ.gaze.to; GZ.mode = FZ.gaze.mode; }
      camBack(); setBtn();
    };
    const expOpen = (si) => {
      if (EXP.on) expKill();
      EXP.tok++; if (S.mode === 'play') pause(); clearTap();
      EXP.A.set(TH.position.x - 0.03, 1.24, TH.position.z + 0.42);          // 小剧场前上方，贴着它
      ST.position.copy(EXP.A); ST.quaternion.identity(); ST.updateMatrixWorld(true); ST.lookAt(Wd.localToWorld(EXP.A.clone().add(GDIR))); STQ.copy(ST.quaternion); ST.visible = true;
      if (!faceCam()) EXP.tq.copy(STQ); ST.quaternion.copy(EXP.tq); ST.updateMatrixWorld(true);          // 起飞时正对着现在的镜头：每个词从书上它印着的地方飞起来
      Object.assign(EXP, { on: true, si, sel: null, phase: 'rise', pt: 0, d: 0, dTo: 0, drag: false, pk: EXP.pro });
      const LBL = { trunk: '#7a6c56', mod: '#2f4f8f', next: '#6b6258' };
      EXP.nodes = ANAT5[si].map((d, i) => {
        const h = d.kind === 'trunk' ? HT : HM, tx = inkTex(d.parts), ro = d.kind === 'trunk' ? 64 : 60, s = plane(tx, h, ro);
        const n = { ...d, s, h, w: h * tx.aspect * tx.inner, pos: toST(pageSpot(d.ps)), L: new V3(), T: new V3(), a: 0, i, qa: 0, ga: 0, la: 0, sc: 0.55 };
        n.u3 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(XC[d.ref] || XC.ink), transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false })); n.u3.renderOrder = ro - 1; n.u3.raycast = () => {}; n.u3.userData.noFrame = true; ST.add(n.u3);          // 这一块下面一道同色的线：它是一个成分（像课本上让学生划出定语从句）
        if (d.gl) n.l3 = plane(inkTex([[d.gl, LBL[d.kind]]], { size: 56, weight: 500, cjk: true }), 0.052, ro + 1);
        if (d.q) n.q3 = plane(inkTex([[d.q, '#3a2f26']], { size: 58, weight: 500, italic: true, cjk: true }), 0.05, ro + 1);
        n.g3 = plane(inkTex([[d.g, '#2a211b']], { size: 62, weight: 500, cjk: true }), 0.056, ro + 1);
        s.position.copy(n.pos); s.userData.expNode = n; return n;
      });
      layTree(); layLine();
      EXP.hooks = EXP.nodes.filter((n) => n.kind === 'mod').map((n) => {          // 挂钩：从它说明的那个词底下连到这一块
        const h = expBy(n.head), mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(XC[n.hook || n.parts[0][1]]), transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false });
        const g = new THREE.Group(), rod = new THREE.Mesh(new THREE.BufferGeometry(), mat), ring = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0036, 8, 24), mat), dot = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 10, 8), mat);
        for (const o of [rod, ring, dot]) { o.renderOrder = 62; o.raycast = () => {}; o.userData.noFrame = true; g.add(o); }
        g.visible = false; ST.add(g); return { g, rod, ring, dot, mat, n, h, ax: 0, bx: 0 };
      });
      expFrame(); ST.quaternion.copy(EXP.tq); ST.updateMatrixWorld(true); setFrame('exp', CAMDIR);
      for (const k of MAIN) RINGS[k].holdTo = 0;          // 看结构时画面干净一点：地上的光圈先收起来
      say(ANAT5[si].flatMap((d) => d.ps)); setBtn();
    };
    const expStep = (d) => { if (d > 0) expClose(); };
    const expSet = (v, drag = false) => { if (!EXP.on || EXP.phase === 'fold' || EXP.phase === 'sink') return; if (EXP.phase === 'rise') { EXP.phase = 'open'; EXP.pt = 0; expLight(); } EXP.dTo = Math.min(1, Math.max(0, v)); EXP.drag = drag; setBtn(); };          // 面板上的“原句 —— 拆开”：拖到哪就拆开多少
    const expTap = (n) => { if (!n || !EXP.on || EXP.phase === 'fold' || EXP.phase === 'sink') return; EXP.sel = EXP.sel === n ? null : n; expLight(); if (EXP.sel) say(n.ps); setBtn(); };
    const expUpdate = (dtR) => {
      if (!EXP.on) return;
      EXP.pt += dtR;
      if (EXP.phase === 'rise' && EXP.pt > 1.15) { EXP.phase = 'open'; EXP.pt = 0; EXP.dTo = 1; expLight(); setBtn(); }          // 排成原句以后自己拆开（自动长出来）
      if (EXP.phase === 'fold' && EXP.pt > 0.45) { EXP.phase = 'sink'; EXP.pt = 0; }
      if (EXP.phase === 'sink' && EXP.pt > 0.6) { expKill(); return; }
      const ph = EXP.phase, open = ph === 'open', tg = new V3();
      EXP.d = damp(EXP.d, open ? EXP.dTo : 0, EXP.drag ? 16 : 4, dtR); EXP.pk = damp(EXP.pk, EXP.pro, 4, dtR);
      if (PNL.xr) PNL.xr.style.setProperty('--d', `${(EXP.d * 100).toFixed(1)}%`);
      if (open || !faceCam()) EXP.tq.copy(STQ).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), (TURN * EXP.pk + Math.sin(now() * 0.9) * SWAY) * EXP.d));          // 拆开以后轻轻地左右转一点点；新的样子拆开时整块再侧过来一些，前后几层错开得看得出来
      ST.quaternion.slerp(EXP.tq, 1 - Math.exp(-12 * dtR));
      const cam = globalThis.__lb?.stage?.camera, qb = new THREE.Quaternion(); if (cam) { ST.updateMatrixWorld(true); qb.copy(ST.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(cam.getWorldQuaternion(new THREE.Quaternion()))); }          // 新的样子：每个字都转过来正对着看的人（整块侧过去、拖着转都一样），字本身不斜
      const face = (m) => { if (m) m.quaternion.copy(IDQ).slerp(qb, cam ? EXP.pk : 0); };
      for (const n of EXP.nodes) {
        if (ph === 'sink') tg.copy(toST(pageSpot(n.ps))); else if (open) tg.copy(n.L).lerp(n.T, EXP.d); else tg.copy(n.L);
        const go = ph !== 'rise' || EXP.pt > n.i * 0.06;
        if (go) { n.pos.lerp(tg, Math.min(1, dtR * (ph === 'sink' ? 7 : open ? 12 : 5.5))); n.sc = damp(n.sc, ph === 'sink' ? 0.5 : 1, 5, dtR); }
        n.a = damp(n.a, ph === 'sink' ? 0 : go ? 1 : 0, ph === 'sink' ? 7 : 4, dtR);
        const dim = EXP.sel && EXP.sel !== n ? 0.3 : 1, k = n.sc * (EXP.sel === n ? 1.06 : 1);
        n.s.position.copy(n.pos); n.s.scale.setScalar(k); n.s.material.opacity = n.a * dim; face(n.s); face(n.l3); face(n.q3); face(n.g3); face(n.u3);
        n.u3.position.set(n.pos.x, n.pos.y - n.h * 0.37, n.pos.z + 0.0004); n.u3.scale.set(Math.max(0.001, n.w * k * 0.98), 0.0056, 1); n.u3.material.opacity = n.a * dim * 0.8 * EXP.pk * (ph === 'sink' ? 0 : 1);          // 划线跟着字走，转到哪都在字底下
        const on = EXP.sel === n && open, shown = open || (ph === 'rise' && EXP.pt > 0.8);          // 原句、拆开、拖到中间，都写词性、都有挂钩
        n.la = damp(n.la, S.L.terms && shown ? 1 : 0, 5, dtR);
        const side = n.kind === 'trunk' ? 1 : -1;          // 词性：主干写在词上面，别的块写在下面
        if (n.l3) { n.l3.position.set(n.pos.x, n.pos.y + side * n.h * 0.72, n.pos.z + 0.001); n.l3.material.opacity = n.la * n.a * dim; }
        const hkN = EXP.hooks.find((hk) => hk.n === n), hkH = EXP.hooks.find((hk) => hk.h === n);
        n.qa = damp(n.qa, on ? 1 : 0, 6, dtR); if (n.q3) {          // 问题写在挂钩落下的地方右边，不让挂钩穿过字
          const qw = n.q3.geometry.parameters.width, x0 = hkN ? Math.max(n.pos.x - n.w / 2, hkN.bx + 0.03) : n.pos.x - n.w / 2; n.q3.position.set(x0 + qw / 2, n.pos.y + n.h * (n.kind === 'trunk' ? 1.05 : 0.7), n.pos.z + 0.001); n.q3.material.opacity = n.qa * n.a; }
        n.ga = damp(n.ga, on ? 1 : 0, 6, dtR);
        const gw = n.g3.geometry.parameters.width * 0.8, gy = n.kind === 'trunk' ? n.pos.y - n.h * 0.8 : n.pos.y + side * n.h * (n.la > 0.5 && n.l3 ? 1.32 : 0.7), gx = hkH ? Math.max(n.pos.x, hkH.ax + 0.035 + gw / 2) : n.pos.x;          // 主干的中文写在词下面（上面是词性），给挂钩让开；别的块中文在词性外面一层
        n.g3.position.set(gx, gy, n.pos.z + 0.001); n.g3.material.opacity = n.ga * n.a;
      }
      for (const hk of EXP.hooks) {          // 挂钩跟着两块走，每一帧重画
        const shown = open || (ph === 'rise' && EXP.pt > 0.8), lit = !EXP.sel || EXP.sel === hk.n || EXP.sel === hk.h;
        hk.mat.opacity = damp(hk.mat.opacity, (shown ? 1 : 0) * (lit ? 0.95 : 0.3), 6, dtR); hk.g.visible = hk.mat.opacity > 0.01; if (!hk.g.visible) continue;
        const h = hk.h, n = hk.n, hb = h.pos.y - h.h * 0.47, t = Math.min(1, Math.max(0, (Math.abs(n.pos.y - h.pos.y) - 0.03) / 0.07)), fw = n.pos.x >= h.pos.x;          // t：0 是两块在同一行挨着，1 是挂在下一行
        const a0 = new V3(h.pos.x + (fw ? h.w / 2 - 0.05 : 0.05 - h.w / 2), hb, h.pos.z + 0.002), b0 = new V3(n.pos.x + (fw ? 0.05 - n.w / 2 : n.w / 2 - 0.05), n.pos.y - n.h * 0.47, n.pos.z + 0.002);          // 同一行：从那个词的尾巴底下弯一个小弧，到这一块开头底下
        const a1 = new V3(h.pos.x, hb, h.pos.z + 0.002), b1 = new V3(Math.min(Math.max(a1.x, n.pos.x - n.w / 2 + 0.07), n.pos.x + n.w / 2 - 0.07), n.pos.y + n.h * 0.45, n.pos.z + 0.002);          // 不在一行：从那个词正中间底下落下去，落在它正下方
        if (n.stack) { const ea = new V3(h.pos.x - h.w / 2 + 0.035, hb, h.pos.z + 0.002), eb = new V3(n.pos.x - n.w / 2 - 0.004, n.pos.y, n.pos.z + 0.002), ec = new V3(ea.x, eb.y, (ea.z + eb.z) / 2), rc2 = ea.clone().add(new V3(0, 0.006, 0)), s2 = rc2.clone().add(new V3(0, -0.0152, 0)), e2 = eb.clone().add(new V3(-0.0082, 0, 0));          // 并列的几块：一根竖线从那个词底下下来，再拐进每一块
          const cv = new THREE.CubicBezierCurve3(s2, ec.clone().add(new V3(0, 0.03, 0)), ec.clone().add(new V3(0.012, 0, 0)), e2); hk.rod.geometry.dispose(); hk.rod.geometry = new THREE.TubeGeometry(cv, 20, 0.0042, 8, false); hk.ring.position.copy(rc2); hk.dot.position.copy(eb); hk.ax = ea.x; hk.bx = eb.x + 0.02; continue; }
        const a = a0.lerp(a1, t), b = b0.lerp(b1, t), rc = a.clone().add(new V3(0, 0.006, 0)), k2 = 0.085 * t - 0.035;
        const s0 = rc.clone().add(new V3(0, -0.0152, 0)), e0 = b.clone().add(new V3(0, Math.max(-1, Math.min(1, k2 / 0.035)) * 0.0082, 0));          // 管子从小圆环底边接出来、接到小圆点边上，不穿过它们
        const curve = new THREE.CubicBezierCurve3(s0, s0.clone().add(new V3(0, -0.03 - 0.015 * t, 0)), e0.clone().add(new V3(0, k2, 0)), e0);
        hk.rod.geometry.dispose(); hk.rod.geometry = new THREE.TubeGeometry(curve, 20, 0.0042, 8, false); hk.ring.position.copy(rc); hk.dot.position.copy(b); hk.ax = a.x; hk.bx = b.x;
      }
    };

    // ── 音乐本身：几个音符，从琴上飘起来（第二句从钢琴上飘起来、变成金色；最后从被托起来的他们身上飘起来）。说到 music / it，亮的是它们。
    const MEL = { a: 0, aTo: 0, s: 0, sTo: 0, delay: 0, t: 0, center: new V3(), notes: [] };
    const noteGlyph = (ch) => canvasTex(64, 64, (c) => { c.font = 'bold 50px "Times New Roman", serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = 'rgba(255,255,255,0.9)'; c.shadowBlur = 8; c.fillStyle = '#ffffff'; c.fillText(ch, 32, 34); });
    const NOTE1 = noteGlyph('♪'), NOTE2 = noteGlyph('♫');
    const melBuild = () => { for (let i = 0; i < 5; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: i % 2 ? NOTE2 : NOTE1, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); s.scale.setScalar(0.05); s.raycast = () => {}; s.visible = false; TH.add(s); MEL.notes.push(s); } };
    const melSource = () => { const V = toTH(OBJ.fiddler.violin, 0, 0.02, 0), P = toTH(OBJ.piano.g, 0, 0.34, 0), Dd = toTH(OBJ.FG, 0, 0.42, 0); return MEL.s <= 1 ? V.lerp(P, ease(clamp01(MEL.s))) : P.lerp(Dd, ease(clamp01(MEL.s - 1))); };
    const C_MEL0 = new THREE.Color(0xff6a4a), C_MEL1 = new THREE.Color(0xffc040), C_MELG = new THREE.Color(0x9a948c), melCol = new THREE.Color();
    const melUpdate = (dtR, dt) => {
      MEL.a = damp(MEL.a, MEL.aTo, 1.5, dt);
      if (MEL.delay > 0) MEL.delay -= dt; else MEL.s = damp(MEL.s, MEL.sTo, 0.9, dt);
      const vis = MEL.a > 0.01; for (const s of MEL.notes) s.visible = vis;
      if (!vis) return;
      const src = melSource(), grey = ACT.folk.grey, pulse = RIM.folk.pulse >= 0 ? Math.sin(clamp01(RIM.folk.pulse) * Math.PI) : 0, hi = clamp01(Math.max(RIM.folk.k, pulse));
      melCol.copy(C_MEL0).lerp(C_MEL1, clamp01(MEL.s)).lerp(C_MELG, grey * 0.85);
      MEL.t += (S.mode === 'freeze' ? dtR * (0.2 + hi * 0.6) : dt) * (1 - grey * 0.6);          // 停下来时说到它就慢慢飘起来
      MEL.center.copy(src).add(new V3(0, 0.14, 0));
      MEL.notes.forEach((s, j) => { const u = (MEL.t * 0.32 + j / MEL.notes.length) % 1; s.position.set(src.x + Math.sin(u * 5 + j * 2.1) * 0.05 + (j - 2) * 0.012, src.y + u * 0.3, src.z + Math.cos(u * 4 + j) * 0.03); s.material.color.copy(melCol); s.material.opacity = MEL.a * Math.sin(u * Math.PI) * (0.65 + hi * 0.35) * (1 - grey * 0.4); s.scale.setScalar((0.05 + 0.025 * hi) * (0.8 + 0.4 * Math.sin(u * Math.PI))); });
    };

    // ── 左边纸面板：像一本好的英文读物。上面一块控制钉在面板顶上（往下翻原文时也一直在）：圆的朗读键（外圈是读到哪了）、
    //   语速小标签（点一下换 0.75× / 1× / 1.25×）、三颗显示开关（名字直接说管什么）；看句子结构时多一条“原句 —— 拆开”，拖到哪就拆开多少。
    //   下面是第 5 段原文（高亮和书上同步：正在读的像荧光笔划过，说到谁留下谁的颜色），句末金色 ✦。没导入课本也照样能用。
    const PCSS = `
.u7pc{position:fixed;bottom:18px;transform:translateX(-50%);z-index:40;width:max-content;min-width:420px;padding:14px 22px 10px;border-radius:18px;background:rgba(26,28,34,.52);backdrop-filter:blur(12px) saturate(1.1);-webkit-backdrop-filter:blur(12px) saturate(1.15);box-shadow:0 12px 34px rgba(0,0,0,.22);color:#f3efe6;transition:opacity .25s,transform .25s;user-select:none}
.u7pc.off{opacity:0;pointer-events:none;transform:translateX(-50%) translateY(12px)}
.u7pc .pc-txt{font:400 19px/1.6 "Iowan Old Style","Palatino Linotype",Georgia,serif;letter-spacing:.005em;text-align:left;max-height:30vh;overflow:auto}
.u7pc.min .pc-txt{display:none}
.u7pc .w{cursor:pointer;border-radius:5px;padding:0 1px;transition:color .2s,background .2s,opacity .2s}
.u7pc .w:hover{background:rgba(255,255,255,.1)}
.u7pc .w.unread{opacity:.5}
.u7pc .w.ch{color:#ffd88a}.u7pc .w.ba{color:#a9cbff}.u7pc .w.fo{color:#ffaaa0}
.u7pc .w.now{color:#fff;background:rgba(255,214,120,.22)}
.u7pc .w.tap,.u7pc .w.pk{background:rgba(255,255,255,.18);box-shadow:inset 0 -2px 0 rgba(255,255,255,.75)}
.u7pc .star{cursor:pointer;color:#ffd88a;margin-left:2px;font-size:16px}.u7pc .star.off{opacity:0;pointer-events:none}
.u7pc .pc-bar{display:flex;align-items:center;gap:12px;margin-top:8px}
.u7pc .pc-play{flex:0 0 auto;width:34px;height:34px;border-radius:50%;border:0;background:#f3efe6;color:#1d1f25;display:grid;place-items:center;cursor:pointer}
.u7pc .pc-play .ic svg{width:15px;height:15px;display:block}
.u7pc .pc-sents{flex:1 1 auto;display:flex;gap:4px;min-width:180px}
.u7pc .pc-sents .sg{cursor:pointer;display:flex;flex-direction:column;gap:3px;min-width:22px}
.u7pc .pc-sents .sg i{display:block;height:4px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden}
.u7pc .pc-sents .sg b{display:block;height:100%;width:0;background:#ffd27a;transition:width .2s}
.u7pc .pc-sents .sg span{font:500 10.5px/1 system-ui,-apple-system,"PingFang SC",sans-serif;color:rgba(243,239,230,.55)}
.u7pc .pc-sents .sg.on span{color:#ffd27a}
.u7pc .pc-sents .sg:hover i{background:rgba(255,255,255,.32)}
.u7pc .pc-spd{flex:0 0 auto;display:flex;align-items:center;gap:7px}
.u7pc .pc-spd .rule{position:relative;width:96px;height:18px;cursor:pointer}
.u7pc .pc-spd .ln{position:absolute;left:0;right:0;top:9px;height:1px;background:rgba(255,255,255,.35)}
.u7pc .pc-spd .tk{position:absolute;top:6px;width:1px;height:6px;background:rgba(255,255,255,.28)}.u7pc .pc-spd .tk.big{top:4px;height:10px;background:rgba(255,255,255,.5)}
.u7pc .pc-spd .kn{position:absolute;top:3px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#f3efe6}
.u7pc .pc-spd .val{font:600 12px/1 system-ui,-apple-system,sans-serif;color:rgba(243,239,230,.8);min-width:34px}
.u7pc .pc-fold{flex:0 0 auto;width:26px;height:26px;border:0;background:transparent;color:rgba(243,239,230,.6);cursor:pointer;padding:3px}
.u7pc.min .pc-fold{transform:rotate(180deg)}
.u7pc .pc-fold svg{width:100%;height:100%}
.u7tb{position:fixed;left:18px;top:68px;z-index:44;width:276px;border-radius:18px;background:linear-gradient(180deg,rgba(253,251,246,.94),rgba(248,245,238,.92));backdrop-filter:blur(14px) saturate(1.1);-webkit-backdrop-filter:blur(14px) saturate(1.1);box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 0 0 1px rgba(120,100,60,.08),0 14px 34px rgba(40,30,15,.14),0 2px 4px rgba(40,30,15,.06);font:13px/1.35 system-ui,-apple-system,"PingFang SC",sans-serif;color:#2c2a26;overflow:hidden}
.u7tb button{font:inherit;border:0;background:none;cursor:pointer;color:inherit;padding:0}
.u7tb .tb-hd{display:flex;align-items:center;justify-content:space-between;padding:8px 8px 0 10px}
.u7tb .tb-back{display:inline-flex;align-items:center;gap:4px;padding:5px 8px 5px 4px;border-radius:8px;color:#7a6f5c;font-size:12.5px}
.u7tb .tb-back svg,.u7tb .tb-fold svg{width:14px;height:14px}
.u7tb .tb-back:hover,.u7tb .tb-fold:hover{background:rgba(120,100,60,.08);color:#2c2a26}
.u7tb .tb-fold{width:28px;height:28px;border-radius:8px;color:#9a8f7a;display:grid;place-items:center;transition:transform .25s}
.u7tb.min .tb-body{display:none}.u7tb.min .tb-fold{transform:rotate(180deg)}
.u7tb{overflow-y:auto;overscroll-behavior:contain}.u7tb.min.tight .tb-top{display:none}
.phone-scaled :is(.u7tb,.u7pc,.u7ex,.u7wcs){zoom:var(--ui-scale)}.phone-scaled .u7ex{max-height:calc(var(--phone-height) / var(--ui-scale) - 92px)}
.u7tb .tb-top{padding:2px 16px 12px;border-bottom:1px solid rgba(120,100,60,.1)}
.u7tb .tb-ttl{position:relative;padding:6px 0 12px}
.u7tb .tb-staff{position:absolute;left:0;right:0;top:4px;width:100%;height:22px;stroke:rgba(150,120,60,.13);stroke-width:1}
.u7tb .tb-ttl b{position:relative;display:block;font:italic 600 24px/1 "Iowan Old Style","Palatino Linotype",Georgia,serif;color:#1d1b17;letter-spacing:.01em}
.u7tb .tb-ttl span{position:relative;display:block;margin-top:6px;font:11.5px/1.2 Georgia,serif;color:#9a8f7a;letter-spacing:.03em}
.u7tb .tb-paras{display:flex;justify-content:space-between}
.u7tb .tb-paras button{position:relative;width:32px;height:32px;display:grid;place-items:center;border-radius:50%;transition:transform .15s}
.u7tb .tb-paras button:hover{transform:translateY(-1px)}
.u7tb .tb-paras svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.u7tb .tb-paras .tr{fill:rgba(255,255,255,.7);stroke:rgba(120,100,60,.16);stroke-width:2}
.u7tb .tb-paras .pr{fill:none;stroke:#c8962e;stroke-width:2.6;stroke-linecap:round;transition:stroke-dashoffset .4s}
.u7tb .tb-paras span{position:relative;font:600 13px/1 Georgia,serif;color:#8f846f}
.u7tb .tb-paras button.read span{color:#5b4a26}
.u7tb .tb-paras button.on .tr{fill:#24221e;stroke:#24221e}
.u7tb .tb-paras button.on span{color:#fff}
.u7tb .tb-pnote{margin-top:9px;font:12.5px/1.35 Georgia,"Songti SC",serif;color:#6b6252;min-height:17px}
.u7tb .tb-body{padding:6px 16px 14px}
.u7tb .tb-sec{padding:8px 0 4px}
.u7tb .tb-l{font-size:11px;letter-spacing:.1em;color:#a89d88;margin-bottom:7px}
.u7tb .tb-tiles{display:grid;gap:6px}.u7tb .tb-tiles.three{grid-template-columns:repeat(3,1fr)}
.u7tb .tb-tile{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 2px 7px;border-radius:11px;background:rgba(120,100,60,.05);color:#a39985;transition:background .2s,color .2s,box-shadow .2s}
.u7tb .tb-tile svg{width:22px;height:22px}
.u7tb .tb-tile span{font-size:11.5px;line-height:1.1}
.u7tb .tb-tile:hover{background:rgba(120,100,60,.1);color:#5a5244}
.u7tb .tb-tile.on{background:#fff;color:#24221e;box-shadow:0 1px 3px rgba(40,30,15,.12),inset 0 -2px 0 #c8962e}
.u7tb .tb-tile .x{display:none}.u7tb .tb-tile:not(.on) .x{display:inline}.u7tb .tb-tile:not(.on) .w{display:none}
.u7tb .tb-tiles.sty .sw{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
.u7tb .tb-xr{display:none}.u7tb .tb-xr.on{display:block}
.u7tb .tb-exb{display:none;width:100%;margin-top:10px;padding:10px 12px;border-radius:11px;background:linear-gradient(180deg,#fbf3e2,#f4e6c6);box-shadow:inset 0 0 0 1px rgba(190,150,70,.35);justify-content:space-between;align-items:center;color:#6b4f17}
.u7tb .tb-exb.show{display:flex}.u7tb .tb-exb.lit{box-shadow:inset 0 0 0 1.5px #c99a3a}
.u7tb .tb-exb b{font-weight:600}.u7tb .tb-exb span{font-size:12px;color:#9a7a3c}
.u7tb .xr{display:none;align-items:center;gap:8px;margin-top:12px}
.u7tb .xr.on{display:flex}
.u7tb .xr .lbl{flex:0 0 auto;font:13px/1 "Songti SC","STSong",serif;color:#6b5f48;margin-right:2px}
.u7tb .xr .end{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;padding:5px 2px;font:13px/1 "Songti SC","STSong",serif;color:#8a7d64;cursor:pointer;transition:color .2s}
.u7tb .xr .end svg{width:18px;height:11px;fill:currentColor}
.u7tb .xr .end.on{color:#2a2520}
.u7tb .xr .tr{position:relative;flex:1 1 auto;min-width:70px;height:26px;cursor:pointer;touch-action:none}
.u7tb .xr .tr::before{content:'';position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;border-radius:2px;background:rgba(120,100,60,.2)}
.u7tb .xr .fill{position:absolute;left:0;top:50%;height:2px;margin-top:-1px;border-radius:2px;background:#c8902a;width:var(--d,0%)}
.u7tb .xr .kn{position:absolute;top:50%;left:var(--d,0%);width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#fffaf0;border:1.5px solid #c8902a;box-shadow:0 2px 6px rgba(90,70,40,.25);transition:transform .15s}
.u7tb .xr .tr:hover .kn,.u7tb .xr .tr.dn .kn{transform:scale(1.15)}
.u7ex{position:fixed;left:306px;top:68px;z-index:45;width:360px;max-height:calc(100vh - 92px);overflow:auto;display:none;padding:14px 16px 18px;border-radius:16px;background:rgba(255,255,255,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 12px 36px rgba(20,24,32,.16),0 1px 3px rgba(20,24,32,.08);font:13px/1.45 system-ui,-apple-system,"PingFang SC",sans-serif;color:#23262d}
.u7ex.on{display:block;animation:u7exIn .22s ease-out}
@keyframes u7exIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
.u7ex .ex-hd{display:flex;justify-content:space-between;align-items:flex-start}
.u7ex .ex-ht b{display:block;font-size:16px;font-weight:650;letter-spacing:.02em}
.u7ex .ex-ht span{font-size:11.5px;color:#9097a2}
.u7ex .ex-x{width:28px;height:28px;border:0;border-radius:8px;background:none;color:#a0a6b0;cursor:pointer;padding:6px}
.u7ex .ex-x:hover{background:#f1f2f4;color:#30343c}
.u7ex .ex-bar{display:flex;align-items:center;gap:10px;margin:10px 0 2px}
.u7ex .ex-track{flex:1;height:6px;border-radius:3px;background:#eef0f3;overflow:hidden}
.u7ex .ex-track i{display:block;height:100%;width:0;border-radius:3px;background:linear-gradient(90deg,#f0a63a,#e2622f);transition:width .35s cubic-bezier(.3,1.4,.5,1)}
.u7ex .ex-bar span{font:600 12px/1 system-ui;color:#6b717c;font-variant-numeric:tabular-nums}
.u7ex .ex-sec{margin-top:16px}
.u7ex .ex-q{display:flex;gap:9px;align-items:flex-start;margin-bottom:9px}
.u7ex .ex-q i{flex:0 0 auto;font:700 11.5px/1 system-ui;font-style:normal;color:#fff;background:#7c3a62;border-radius:7px;padding:5px 6px}
.u7ex .ex-q span{font-size:13.5px;font-weight:600;line-height:1.35}
.u7ex .ex-q em{display:block;font-style:normal;font-weight:400;font-size:11.5px;color:#9097a2}
.u7ex .ex-slots{display:grid;gap:5px}
.u7ex .ex-slot{display:flex;align-items:center;gap:9px;min-height:36px;padding:5px 10px 5px 6px;border-radius:10px;background:#f6f7f9;box-shadow:inset 0 0 0 1.5px #e6e8ec;cursor:pointer;transition:background .2s,box-shadow .2s,transform .2s}
.u7ex .ex-slot i{flex:0 0 24px;height:24px;border-radius:7px;display:grid;place-items:center;font:700 12px/1 system-ui;font-style:normal;color:#8a909a;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.u7ex .ex-first{font-size:12px;color:#a2a8b1}
.u7ex .ex-slot:hover{background:#f0f2f5}
.u7ex .ex-slot.over{background:#fff4e5;box-shadow:inset 0 0 0 2px #f0a63a;transform:scale(1.02)}
.u7ex .ex-slot.ok{background:#fff;box-shadow:inset 0 0 0 1.5px #f3c98b,0 1px 3px rgba(240,166,58,.18);cursor:default}
.u7ex .ex-slot.ok i{background:#f0a63a;color:#fff}
.u7ex .ex-slot.ok .ex-first{display:none}
.u7ex .ex-idea{font-size:12.8px;font-weight:600;color:#2b2e35;animation:u7pop .3s ease-out}
.u7ex .ex-slot.no{box-shadow:inset 0 0 0 2px #e05a4b;animation:u7no .45s}
@keyframes u7pop{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.u7ex .ex-tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.u7ex .ex-tag{transform:rotate(var(--r));padding:7px 11px;border-radius:9px;background:#fff;box-shadow:0 2px 6px rgba(20,24,32,.12),0 0 0 1px #eceef1;font-size:12.5px;line-height:1.3;color:#2b2e35;cursor:grab;user-select:none;touch-action:none;transition:transform .15s,box-shadow .15s,opacity .2s}
.u7ex .ex-tag:hover{transform:rotate(0) translateY(-2px);box-shadow:0 6px 14px rgba(20,24,32,.16),0 0 0 1px #e2e5e9}
.u7ex .ex-tag.pick{transform:rotate(0) translateY(-2px);box-shadow:0 0 0 2px #f0a63a,0 6px 14px rgba(20,24,32,.16)}
.u7ex .ex-tag.lift{opacity:.25}.u7ex .ex-tag.gone{display:none}.u7ex .ex-tag.no{animation:u7no .45s}
.ex-tag.drag{position:fixed;z-index:60;transform:rotate(-2deg) scale(1.05);padding:7px 11px;border-radius:9px;background:#fff;box-shadow:0 14px 28px rgba(20,24,32,.22),0 0 0 2px #f0a63a;font:12.5px/1.3 system-ui,-apple-system,"PingFang SC",sans-serif;color:#2b2e35;pointer-events:none}
@keyframes u7no{0%,100%{transform:none}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.u7ex .ex-tfs{display:grid;gap:7px}
.u7ex .ex-fix{grid-column:2/4;margin:2px 0 0;font-size:12.3px;line-height:1.4;color:#3d7a4a;animation:u7pop .3s ease-out}
.u7ex .ex-left{font-size:12.8px;color:#2b2e35;flex:0 1 46%}.u7ex .ex-slot.ok .ex-left{color:#7b818b}
.u7ex .ex-bank{margin:0 0 10px}.u7ex .ex-bank .ex-tag{cursor:pointer}
.u7ex .ex-cz{grid-template-columns:24px 1fr}.u7ex .ex-cz .ex-tip{grid-column:2/3}
.u7ex .ex-gap{display:inline-block;min-width:64px;margin:0 3px;padding:1px 8px;border:0;border-bottom:2px solid #c9ced6;border-radius:4px 4px 0 0;background:#eef0f3;font:600 12.8px/1.4 inherit;color:#c4561f;cursor:pointer;vertical-align:baseline}
.u7ex .ex-gap:hover{background:#fff4e5}.u7ex .ex-gap.ok{background:none;border-bottom-color:#f0a63a;cursor:default}.u7ex .ex-gap.no{background:#fde8e5;animation:u7no .45s}
.u7ex .ex-tf{display:grid;grid-template-columns:24px 1fr auto;align-items:center;gap:9px;padding:9px 10px 9px 7px;border-radius:12px;background:#f6f7f9}
.u7ex .ex-num{width:24px;height:24px;border-radius:7px;display:grid;place-items:center;font:700 12px/1 system-ui;font-style:normal;color:#8a909a;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.u7ex .ex-tf.ok{background:#fff;box-shadow:inset 0 0 0 1.5px #f3c98b}.u7ex .ex-tf.ok .ex-num{background:#f0a63a;color:#fff}
.u7ex .ex-s{margin:0;font-size:12.8px;line-height:1.4;color:#2b2e35}.u7ex .ex-tf.ok .ex-s{color:#7b818b}
.u7ex .ex-tog{position:relative;display:flex;padding:3px;border-radius:9px;background:#e9ebef}
.u7ex .ex-tog button{position:relative;z-index:1;border:0;background:none;padding:6px 9px;border-radius:7px;font:600 11.5px/1 system-ui;color:#6b717c;cursor:pointer;transition:color .2s,background .2s,transform .1s}
.u7ex .ex-tog button:hover{color:#23262d}.u7ex .ex-tog button:active{transform:scale(.94)}
.u7ex .ex-tog button.ok{background:#fff;color:#c4561f;box-shadow:0 1px 3px rgba(0,0,0,.14)}
.u7ex .ex-tog button.no{background:#fde8e5;color:#c0392b;animation:u7no .45s}
.u7ex .ex-tf.ok .ex-tog button:not(.ok){opacity:.35;pointer-events:none}
.u7ex .ex-tip{grid-column:2/4;justify-self:start;border:0;background:none;padding:0;font-size:11.5px;color:#d26a1e;cursor:pointer;text-decoration:underline;text-underline-offset:2px}.u7ex .ex-tip:empty{display:none}
.u7ex .ex-seal{margin:18px auto 2px;width:88px;height:88px;border-radius:50%;border:3px solid #c0392b;color:#c0392b;display:grid;place-items:center;font:700 22px/1 "Songti SC",serif;transform:rotate(-12deg) scale(1.6);opacity:0;transition:opacity .3s,transform .35s cubic-bezier(.2,1.6,.4,1)}
.u7ex .ex-seal.on{opacity:.9;transform:rotate(-12deg) scale(1)}
.u7pc .w.rel{box-shadow:inset 0 -2px 0 var(--sel);color:#fff}
.u7pc .w.tap,.u7pc .w.pk{background:var(--sel)!important;color:#fff!important;box-shadow:none!important}
.u7pc .pc-sents{cursor:pointer;touch-action:none}
.u7wc .wc-link:has(.wc-prole){flex-wrap:wrap;text-align:left}.u7wc .wc-prole{flex-basis:100%;color:#9097a2;font-size:11px;line-height:1.35}
.u7pins{position:fixed;inset:0;pointer-events:none;z-index:40;display:none}.u7pins.on{display:block}
.u7pin{position:absolute;transform:translate(-50%,-100%);pointer-events:auto;display:inline-flex;gap:5px;align-items:baseline;white-space:nowrap;padding:4px 9px 5px;border:0;border-radius:999px;background:rgba(255,255,255,.9);box-shadow:0 3px 10px rgba(20,24,32,.18);font:12px/1.2 system-ui,-apple-system,"PingFang SC",sans-serif;color:#2b2e35;cursor:pointer;transition:transform .15s,box-shadow .15s}
.u7pin b{font:600 12.5px/1.2 Georgia,serif}.u7pin span{font:italic 12px/1.2 Georgia,serif;color:#c4561f}
.u7pin:hover,.u7pin.sel{transform:translate(-50%,-106%);box-shadow:0 0 0 2px #f0a63a,0 6px 16px rgba(20,24,32,.22)}
.u7wc.v2{width:auto;padding:14px 16px 12px}
.u7wc.v2 .wc-hd{align-items:center;gap:6px}
.u7wc.v2 .wc-w{flex:0 1 auto;font:600 24px/1.2 "Iowan Old Style","Palatino Linotype",Georgia,serif}
.u7wc.v2 .wc-say{flex:0 0 auto;width:28px;height:28px;border:0;border-radius:50%;background:rgba(30,34,44,.06);color:#4a4f59;cursor:pointer;padding:5px;margin-right:auto}
.u7wc.v2 .wc-say:hover{background:var(--pc);color:#fff}
.u7wc.v2 .wc-say svg{width:100%;height:100%;display:block}
.u7wc.v2 .wc-chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 8px}
.u7wc.v2 .wc-c1{padding:3px 9px;border-radius:999px;background:var(--pc);color:#fff;font-size:12px;font-weight:600}
.u7wc.v2 .wc-c2{padding:3px 9px;border-radius:999px;background:rgba(30,34,44,.07);color:#3a3f48;font-size:12px}
.u7wc.v2 .wc-zh{font-size:17px;font-weight:600;color:#1e2128;margin:0}
.u7wc.v2 .wc-ex{margin:5px 0 0;font-size:12.5px;line-height:1.5;color:#6b717b}
.u7wc.v2 .wc-sec{margin-top:10px;padding-top:8px;border-top:1px solid rgba(30,34,44,.07)}
.u7wc.v2 .wc-sl{font-size:11px;letter-spacing:.08em;color:#9aa0a9;margin-bottom:4px}
.u7wc.v2 .wc-row{display:flex;align-items:baseline;gap:8px;width:100%;border:0;background:none;padding:5px 6px;margin:0 -6px;border-radius:8px;cursor:pointer;text-align:left;font:13px/1.35 system-ui,-apple-system,"PingFang SC",sans-serif;color:#2a2d34}
.u7wc.v2 .wc-row:hover{background:rgba(30,34,44,.05)}
.u7wc.v2 .wc-row i{flex:0 0 6px;height:6px;border-radius:50%;background:var(--pc);align-self:center}
.u7wc.v2 .wc-row .wc-rel{flex:0 0 auto;min-width:44px;color:#8a909a;font-size:12px}
.u7wc.v2 .wc-row b{font:500 14px/1.3 Georgia,serif;color:#1e2128}
.u7wc.v2 .wc-row.ph{flex-direction:column;gap:2px}.u7wc.v2 .wc-pr{color:#6b717b;font-size:12.5px}
.u7wc.v2 .wc-act2{display:flex;gap:8px;margin-top:12px}
.u7wc.v2 .wc-b1{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:9px;padding:8px 0;background:#24262c;color:#fff;font:600 12.5px/1 system-ui,-apple-system,"PingFang SC",sans-serif;cursor:pointer}
.u7wc.v2 .wc-b1 svg{width:11px;height:11px}
.u7wc.v2 .wc-en{margin:0 0 5px;font:14.5px/1.45 "Iowan Old Style",Georgia,serif;color:#23262d}
.u7wc.v2 .wc-zh2{margin:0;font-size:13px;line-height:1.6;color:#4a4f59}
.u7wc.v2 .wc-lks{display:flex;flex-wrap:wrap;gap:6px}
.u7wc.v2 .wc-lk{display:inline-flex;align-items:baseline;gap:6px;border:1px solid rgba(30,34,44,.12);background:rgba(255,255,255,.55);white-space:nowrap;max-width:100%;border-radius:8px;padding:4px 9px;cursor:pointer;font:12px/1.3 system-ui,-apple-system,"PingFang SC",sans-serif;color:#8a909a}
.u7wc.v2 .wc-lk b{font:600 13.5px/1.3 Georgia,serif;color:#1e2128}
.u7wc.v2 .wc-lk:hover{border-color:var(--pc)}
.u7wc.v2 .wc-strip{display:flex;flex-wrap:wrap;align-items:flex-start;gap:4px 6px;margin:2px 0 2px}
.u7wc.v2 .wc-tk{display:inline-flex;flex-direction:column;align-items:center;border:0;background:none;padding:0;font:inherit}
.u7wc.v2 .wc-tk>b{font:500 14px/1.35 "Iowan Old Style",Georgia,serif;color:#1e2128;white-space:nowrap}
.u7wc.v2 .wc-tk>i{font:normal 11px/1.2 system-ui,-apple-system,"PingFang SC",sans-serif;margin-top:3px;white-space:nowrap;min-height:13px}
.u7wc.v2 .wc-tk.me>b{background:var(--pc);color:#fff;border-radius:6px;padding:0 6px}
.u7wc.v2 .wc-tk.rel{cursor:pointer}
.u7wc.v2 .wc-tk.rel>b{border-bottom:2px solid var(--c);padding:0 1px}
.u7wc.v2 .wc-tk.rel>i{color:var(--c);font-weight:600}
.u7wc.v2 .wc-tk.rel:hover>b{background:color-mix(in srgb,var(--c) 12%,transparent)}
.u7wc.v2 .wc-tk.dim>b{color:#a9aeb5;font-size:12.5px}
.u7wc.v2 .wc-gap{color:#a9aeb5;font:13px/1.6 Georgia,serif}
.u7wc.v2 .wc-strip-wrap .wc-lks{margin-top:6px}
.u7wc.v2 .wc-mean{margin:2px 0 0;font-size:17px;line-height:1.5;font-weight:600;color:#1e2128}
.u7wc.v2 .wc-tk.me>i{color:var(--pc);font-weight:600}
.u7wc.v2 .wc-ipa2{font:13px/1.2 "Lucida Sans Unicode","Arial Unicode MS",system-ui,sans-serif;color:#7a808a;align-self:center;margin-right:2px;white-space:nowrap}
.u7wc.v2 .wc-kv{display:flex;gap:8px;align-items:baseline;margin-top:6px;font-size:13px;line-height:1.45;color:#2a2d34}
.u7wc.v2 .wc-k{flex:0 0 auto;font-size:11px;color:#9aa0a9;padding:1px 6px;border-radius:5px;background:rgba(30,34,44,.06)}
.u7wc.v2 .wc-v{flex:1}
.u7wc.v2 .wc-b2{flex:0 0 auto;border:0;border-radius:9px;padding:8px 14px;background:rgba(30,34,44,.07);color:#30343d;font:600 12.5px/1 system-ui,-apple-system,"PingFang SC",sans-serif;cursor:pointer}
.u7wcs{position:fixed;right:20px;top:72px;z-index:45;display:flex;flex-direction:column;gap:10px;width:272px;pointer-events:none}
.u7wc{pointer-events:auto;padding:12px 14px 10px;border-radius:12px;background:rgba(255,255,255,.9);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(20,24,32,.12);color:#2a2d34;font:13.5px/1.5 system-ui,-apple-system,"PingFang SC",sans-serif;animation:u7wcIn .16s ease-out}
.u7wc.pinned{background:rgba(255,255,255,.78)}
@keyframes u7wcIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.u7wc .wc-hd{display:flex;align-items:flex-start;gap:8px}
.u7wc .wc-w{flex:1 1 auto;font:600 19px/1.3 "Iowan Old Style","Palatino Linotype",Georgia,serif;color:#1e2128}
.u7wc .wc-tools{display:flex;gap:2px;margin:-2px -4px 0 0}
.u7wc .wc-tools button{width:24px;height:24px;border:0;background:transparent;border-radius:6px;color:#a3a8b1;cursor:pointer;padding:5px}
.u7wc .wc-tools button:hover{background:rgba(30,34,44,.06);color:#4a4f59}
.u7wc .wc-tools svg{width:100%;height:100%;display:block}
.u7wc.pinned .wc-pin{color:var(--pc)}
.u7wc .wc-tags{display:flex;align-items:center;gap:6px;margin:3px 0 6px;color:#7d838d;font-size:12px;flex-wrap:wrap}
.u7wc .wc-dot{width:7px;height:7px;border-radius:50%;background:var(--pc);display:inline-block}
.u7wc .wc-pos{color:var(--pc);font-weight:600}
.u7wc .wc-role::before,.u7wc .wc-ipa::before{content:"·";margin-right:6px;color:#c3c7cd}
.u7wc .wc-zh{margin:0;font-size:15px;color:#24272e}
.u7wc .wc-scene{margin:4px 0 0;font-size:12.5px;color:#868c96}
.u7wc .wc-links{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:7px}
.u7wc .wc-link{border:0;background:none;padding:0;cursor:pointer;font-size:12.5px;display:inline-flex;gap:5px;align-items:baseline;color:#8a9099}
.u7wc .wc-link b{font:500 13px/1.3 Georgia,serif;color:#2a2d34;border-bottom:1px solid rgba(42,45,52,.18)}
.u7wc .wc-link:hover b{border-bottom-color:var(--pc)}
.u7wc .wc-act{display:flex;gap:14px;margin-top:8px;padding-top:7px;border-top:1px solid rgba(30,34,44,.06)}
.u7wc .wc-act button{border:0;background:none;padding:0;cursor:pointer;font-size:12.5px;color:#6b717b}
.u7wc .wc-act button:hover{color:#1e2128}
.u7r .u7seg.sty{display:flex;align-items:center;gap:4px;margin-top:8px;flex-wrap:wrap}
.u7r .u7seg.sty .lbl{font-size:12px;color:#8a7f70;margin-right:6px}
.u7r .u7seg.sty button{border:0;background:none;padding:3px 8px;border-radius:6px;font-size:12.5px;color:#6b6257;cursor:pointer}
.u7r .u7seg.sty button.on{background:#2c2a28;color:#f5efe4}
.u7r .tg .mk-snd{font:600 13px/1 Georgia,serif;color:#2a2d35}
.u7r .tg .mk-pcard{font:600 14px/1 Georgia,serif;color:#2a2d35}.u7r .tg .mk-wcard{font:600 12px/1 system-ui,sans-serif;color:#d6463e}

.u7r{margin-top:4px;font-family:Georgia,"Times New Roman",serif;color:#2a2520}
.u7r .ctl{position:sticky;top:-10px;z-index:3;background:#f8f2e3;margin:0 -4px;padding:8px 4px 12px;box-shadow:0 12px 12px -14px rgba(90,70,40,.45)}
.u7r .bar{display:flex;align-items:center;gap:14px}
.u7r .play{position:relative;flex:0 0 auto;width:50px;height:50px;border-radius:50%;border:0;background:#2b2622;color:#fbf6ec;display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 14px rgba(43,38,34,.28);transition:transform .15s}
.u7r .play:hover{transform:scale(1.05)}
.u7r .play:active{transform:scale(.97)}
.u7r .play svg{width:18px;height:18px;display:block}
.u7r .play .ring{position:absolute;inset:-5px;border-radius:50%;background:conic-gradient(#c8902a var(--p,0%),rgba(120,100,60,.16) 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px));pointer-events:none}
.u7r .meta{flex:1 1 auto;min-width:0}
.u7r .meta b{display:block;font:600 16px/1.25 Georgia,"Times New Roman",serif;letter-spacing:.01em}
.u7r .meta span{display:block;margin-top:3px;font:12.5px/1.3 var(--song);color:#8a7d64}
.u7r .rate{flex:0 0 auto;border:1px solid rgba(120,100,60,.28);background:#fffaf0;border-radius:999px;padding:6px 12px;font:600 13px/1 Georgia,serif;color:#5a4e3c;cursor:pointer;transition:background .2s,box-shadow .2s}
.u7r .rate:hover{background:#fff;box-shadow:0 2px 8px rgba(90,70,40,.14)}
.u7r .tgs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.u7r .tg{display:inline-flex;align-items:center;gap:7px;padding:7px 12px 7px 10px;border-radius:999px;border:1px solid rgba(120,100,60,.24);background:transparent;font:13px/1 var(--song);color:#8a7d64;cursor:pointer;transition:background .2s,box-shadow .2s,color .2s,border-color .2s}
.u7r .tg.on{background:#fffaf0;border-color:rgba(120,100,60,.12);color:#2a2520;box-shadow:0 2px 8px rgba(90,70,40,.13)}
.u7r .tg i{display:inline-block;flex:0 0 auto;font-style:normal;opacity:.35;transition:opacity .2s}
.u7r .tg.on i{opacity:1}
.u7r .tg .mk-light{width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fff4d0,#e3a63a 60%,#c76b3a);box-shadow:0 0 6px rgba(227,166,58,.8)}
.u7r .tg .mk-words{font:italic 600 13px/1 Georgia,serif;color:#3d6fd0}
.u7r .tg .mk-terms{font:11px/1 var(--song);color:#fffaf0;background:#6b5f48;border-radius:3px;padding:2px 3px}
.u7r .xr{display:none;align-items:center;gap:8px;margin-top:12px}
.u7r .xr.on{display:flex}
.u7r .xr .lbl{flex:0 0 auto;font:13px/1 var(--song);color:#6b5f48;margin-right:2px}
.u7r .xr .end{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;padding:5px 2px;font:13px/1 var(--song);color:#8a7d64;cursor:pointer;transition:color .2s}
.u7r .xr .end svg{width:18px;height:11px;fill:currentColor}
.u7r .xr .end.on{color:#2a2520}
.u7r .xr .tr{position:relative;flex:1 1 auto;min-width:70px;height:26px;cursor:pointer;touch-action:none}
.u7r .xr .tr::before{content:'';position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;border-radius:2px;background:rgba(120,100,60,.2)}
.u7r .xr .fill{position:absolute;left:0;top:50%;height:2px;margin-top:-1px;border-radius:2px;background:#c8902a;width:var(--d,0%)}
.u7r .xr .kn{position:absolute;top:50%;left:var(--d,0%);width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#fffaf0;border:1.5px solid #c8902a;box-shadow:0 2px 6px rgba(90,70,40,.25);transition:transform .15s}
.u7r .xr .tr:hover .kn,.u7r .xr .tr.dn .kn{transform:scale(1.15)}
.u7r .cmp{display:none;align-items:center;gap:6px;margin-top:9px;font:12px/1 var(--song);color:#9a8c70}
.u7r .cmp.on{display:flex}
.u7r .cmp button{border:1px solid rgba(120,100,60,.25);background:transparent;border-radius:999px;padding:5px 11px;font:12px/1 var(--song);color:#8a7d64;cursor:pointer}
.u7r .cmp button.on{background:#2b2622;border-color:#2b2622;color:#fbf6ec}
.u7r .bar .modes{margin-left:auto;align-self:flex-start;margin-top:4px;display:flex;gap:13px;flex:0 0 auto;white-space:nowrap}.u7r .modes button{white-space:nowrap;border:0;background:none;padding:3px 0 6px;font:13.5px/1 var(--song);color:#a2957a;cursor:pointer;border-bottom:2px solid transparent;transition:color .2s,border-color .2s}.u7r .modes button:hover{color:#5a4e3c}.u7r .modes button.on{color:#2b2622;border-bottom-color:#2b2622}.u7r .tl{display:flex;gap:4px;margin:16px 1px 0}.u7r .tl .sg{position:relative;flex:1 1 0;height:26px;cursor:pointer}.u7r .tl .sg i{position:absolute;left:0;right:0;top:3px;height:6px;border-radius:3px;background:rgba(120,100,60,.15);overflow:hidden;transition:background .2s}.u7r .tl .sg i b{display:block;height:100%;width:0;background:#c99a3e;transition:width .25s linear}.u7r .tl .sg:hover i{background:rgba(120,100,60,.26)}.u7r .tl .sg.on i{background:rgba(43,38,34,.2)}.u7r .tl .sg span{position:absolute;left:0;right:0;top:14px;text-align:center;font:600 11px/1 Georgia,serif;color:#ab9f86}.u7r .tl .sg.on span{color:#2b2622}.u7r .spd{display:flex;align-items:center;gap:11px;margin-top:6px}.u7r .spd .lbl{font:13px/1 var(--song);color:#6b5f48}.u7r .spd .rule{position:relative;flex:1;height:26px;cursor:ew-resize;touch-action:none;outline:none}.u7r .spd .rule .ln{position:absolute;left:0;right:0;top:15px;height:1px;background:rgba(90,78,60,.32)}.u7r .spd .rule .tk{position:absolute;top:11px;width:1px;height:4px;background:rgba(90,78,60,.3)}.u7r .spd .rule .tk.big{top:8px;height:7px;background:rgba(90,78,60,.55)}.u7r .spd .rule .kn{position:absolute;top:9px;width:13px;height:13px;margin-left:-6.5px;border-radius:50%;background:#2b2622;box-shadow:0 1px 4px rgba(0,0,0,.28);transition:left .08s}.u7r .spd .rule:focus-visible .kn{box-shadow:0 0 0 3px rgba(201,154,62,.45)}.u7r .spd .val{min-width:42px;text-align:right;font:600 13.5px/1 Georgia,serif;color:#2b2622;font-variant-numeric:tabular-nums}.u7r .pstrip{display:flex;align-items:center;gap:5px;margin-top:11px}
.u7r .pstrip .lbl{font:13px/1 var(--song);color:#6b5f48;margin-right:3px}
.u7r .pstrip button{width:27px;height:27px;border-radius:50%;border:1px solid rgba(120,100,60,.24);background:transparent;font:600 12.5px/1 Georgia,serif;color:#8a7d64;cursor:pointer;transition:background .2s,color .2s}
.u7r .pstrip button:hover{background:#fffaf0}
.u7r .pstrip button.on{background:#2b2622;border-color:#2b2622;color:#fbf6ec}
.u7r .txt{font:18px/2 Georgia,"Times New Roman",serif;margin:12px 0 6px;padding:10px 2px 10px;border-bottom:1px solid rgba(120,100,60,.22);hyphens:none}
.u7r .w{cursor:pointer;padding:0 .5px;border-radius:2px;transition:background .3s,color .3s,box-shadow .2s;background-repeat:no-repeat}
.u7r .w.unread{cursor:default;color:#5c544b}
.u7r .w.fo{background-image:linear-gradient(transparent 60%,rgba(224,90,78,.3) 60%,rgba(224,90,78,.3) 94%,transparent 94%)}
.u7r .w.ba{background-image:linear-gradient(transparent 60%,rgba(77,127,216,.3) 60%,rgba(77,127,216,.3) 94%,transparent 94%)}
.u7r .w.ch{background-image:linear-gradient(transparent 60%,rgba(224,162,28,.34) 60%,rgba(224,162,28,.34) 94%,transparent 94%)}
.u7r .w.sel.fo{background-image:linear-gradient(transparent 22%,rgba(224,90,78,.36) 22%,rgba(224,90,78,.36) 94%,transparent 94%)}
.u7r .w.sel.ba{background-image:linear-gradient(transparent 22%,rgba(77,127,216,.36) 22%,rgba(77,127,216,.36) 94%,transparent 94%)}
.u7r .w.sel.ch{background-image:linear-gradient(transparent 22%,rgba(224,162,28,.4) 22%,rgba(224,162,28,.4) 94%,transparent 94%)}
.u7r .w.now{background-image:linear-gradient(transparent 18%,rgba(255,196,48,.62) 18%,rgba(255,196,48,.62) 94%,transparent 94%)}
.u7r .w.tap{box-shadow:inset 0 -2px 0 #b23a2e}
.u7r .w.un{text-decoration:underline;text-decoration-color:rgba(70,86,122,.8);text-decoration-thickness:1.5px;text-underline-offset:5px}
.u7r .w.bx{text-decoration:underline dashed;text-decoration-color:rgba(70,86,122,.8);text-decoration-thickness:1.5px;text-underline-offset:5px}
.u7r .star{display:inline-block;margin:0 5px 0 3px;color:#c8902a;cursor:pointer;font-size:14px;line-height:1;vertical-align:1px;transition:opacity .3s,transform .2s,text-shadow .2s}
.u7r .star:hover{transform:scale(1.3);text-shadow:0 0 8px rgba(200,144,42,.6)}
.u7r .star.off{opacity:.18;pointer-events:none}
.u7r .star.lit{text-shadow:0 0 10px rgba(200,144,42,.75)}
.u7r .hint{min-height:18px;margin:2px 0 0;font:italic 13px/1.4 Georgia,var(--song);color:#8a7d64}
`;
    const PNL = { el: null, words: new Map(), stars: [], play: null, ring: null, icon: null, sub: null, rateBtn: null, hint: null, tog: {}, xr: null, swB: [], cmp: null, cmpB: [], style: null, paraB: [], txt: null, metaB: null, styB: [], flowB: [], tl: [], spd: null };
    let TOTAL = WORDS.words[WORDS.words.length - 1].e;
    const MARKS5 = [{ un: [8, 9, 10, 11, 12, 13, 14, 15, 'a16'], bx: [17, 18, 19] }, { un: [], bx: [24, 26] }, { un: [33, 34, 35, 36, 37, 38, 40, 41, 42, 43, 44, 45, 46, 47, 48], bx: [39] }];
    let MARKS = MARKS5;
    const ICON = { play: '<svg viewBox="0 0 20 20"><path d="M6 3.5v13l10.5-6.5z" fill="currentColor"/></svg>', pause: '<svg viewBox="0 0 20 20"><rect x="4.5" y="3.5" width="4" height="13" rx="1" fill="currentColor"/><rect x="11.5" y="3.5" width="4" height="13" rx="1" fill="currentColor"/></svg>', back: '<svg viewBox="0 0 20 20"><path d="M10 4a6 6 0 1 1-5.6 3.9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3.2 3.6l1.3 4.6 4.5-1.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', fold: '<svg viewBox="0 0 20 20"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
    const SWI = { line: '<svg viewBox="0 0 20 12"><rect x="1" y="5" width="18" height="2.2" rx="1.1"/></svg>', layers: '<svg viewBox="0 0 20 12"><rect x="1" y="0.8" width="11" height="2.2" rx="1.1"/><rect x="5" y="4.9" width="12" height="2.2" rx="1.1" opacity=".72"/><rect x="8" y="9" width="11" height="2.2" rx="1.1" opacity=".45"/></svg>' };
    const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    const PC = { el: null, txt: null, words: new Map(), stars: [], segs: [], play: null, icon: null, spd: null, min: false };
    const WC = { live: null, pinned: null, box: null };
    const wcBox = () => { if (!WC.box) { WC.box = mk('div', 'u7wcs'); document.body.appendChild(WC.box); } return WC.box; };
    const mkRuler = (onSet) => {          // 语速刻度尺（面板和段落卡共用）
      const rule = mk('div', 'rule'), kn = mk('i', 'kn'); rule.append(mk('i', 'ln')); for (let v = 50; v <= 150; v += 5) { const tk = mk('i', v % 25 ? 'tk' : 'tk big'); tk.style.left = `${v - 50}%`; rule.append(tk); } rule.append(kn); rule.tabIndex = 0; rule.title = '拖动或点刻度调语速；双击回到 1×；也可以用左右方向键';
      const at = (e) => { const r = rule.getBoundingClientRect(); return 0.5 + clamp01((e.clientX - r.left) / Math.max(1, r.width)); };
      rule.onpointerdown = (e) => { e.stopPropagation(); rule.setPointerCapture(e.pointerId); onSet(at(e)); rule.onpointermove = (ev) => onSet(at(ev)); }; rule.onpointerup = (e) => { rule.onpointermove = null; rule.releasePointerCapture?.(e.pointerId); }; rule.ondblclick = () => onSet(1); rule.onkeydown = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); onSet(S.rate + (e.key === 'ArrowRight' ? 0.05 : -0.05)); } };
      return { rule, kn };
    };
    const uiK = () => (document.documentElement.classList.contains('phone-scaled') ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui-scale')) || 1 : 1);          // 手机横屏：纸卡按这个比例缩小（站上统一的做法），脚本算的位置要除以它
    const tbFit = (k = uiK()) => {          // 左边面板装不下（矮屏幕、手机横屏）：只到段落卡上沿为止，多的在面板里滚动；收起时只留最上面一行
      if (!TB.el) return; const r = PC.el && PC.el.offsetParent ? PC.el.getBoundingClientRect() : null, bottom = r && r.height ? r.top / k - 10 : innerHeight / k - 12;
      const room = Math.max(120, Math.round(bottom - 68)); TB.el.style.maxHeight = `${room}px`; TB.el.classList.toggle('tight', room < 420);          // 68：面板的 top
    };
    const pcPlace = () => {          // 段落卡放在书下方：面板右边那块画面的正中
      if (!PC.el) return; const k = uiK(), pr = PNL.el?.closest('aside,section,div[class*=panel]')?.getBoundingClientRect?.() || PNL.el?.getBoundingClientRect(); const L = pr && pr.right < innerWidth * 0.6 ? pr.right : 0, W = innerWidth - L;
      PC.el.style.left = `${Math.round((L + W / 2) / k)}px`; PC.el.style.maxWidth = `${Math.round(Math.min(860, W / k - 64))}px`;
      tbFit(k);
    };
    const buildCard = () => {          // 段落卡：深色半透明，只放这一段的英文、分句进度、播放和语速
      const el = (PC.el = mk('div', 'u7pc')), txt = (PC.txt = mk('div', 'pc-txt')), bar = mk('div', 'pc-bar');
      PC.play = mk('button', 'pc-play'); PC.play.title = '播放 / 暂停（空格）'; PC.icon = mk('span', 'ic'); PC.play.append(PC.icon); PC.play.onclick = (e) => { e.stopPropagation(); toggle(); };
      PC.sents = mk('div', 'pc-sents');
      const sp = mk('div', 'pc-spd'), val = mk('span', 'val'), rl = mkRuler((v) => { S.rate = Math.round(clamp01(v - 0.5) * 20) / 20 + 0.5; audio.playbackRate = S.rate; panelSync(); }); sp.append(rl.rule, val); PC.spd = { kn: rl.kn, val };
      const fold = mk('button', 'pc-fold'); fold.title = '收起 / 展开文字'; fold.innerHTML = ICON.fold; fold.onclick = (e) => { e.stopPropagation(); PC.min = !PC.min; panelSync(); };
      bar.append(PC.play, PC.sents, sp, fold); el.append(txt, bar); el.addEventListener('pointerdown', (e) => e.stopPropagation()); el.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
      document.body.appendChild(el); addEventListener('resize', pcPlace); pcPlace();
    };
    const buildCardText = () => {
      if (!PC.txt) return; PC.txt.textContent = ''; PC.words.clear(); PC.stars = []; PC.sents.textContent = ''; PC.segs = [];
      const ws = WORDS.words, ends = SENT.map((x) => x[1]);
      const addWord = (p, text) => { const sp = mk('span', 'w', text); sp.onclick = (e) => { e.stopPropagation(); if (EXP.on) expClose(true); wordClick(p, sp.getBoundingClientRect()); }; PC.txt.append(sp); PC.words.set(p, sp); };
      for (let i = 0; i < ws.length; i++) {
        if (IS5(CUR) && i === 16) { addWord('a16', 'time'); PC.txt.append('—'); addWord('b16', 'it'); } else addWord(i, ws[i].w ?? ws[i].t);
        const si = ends.indexOf(i);
        if (si >= 0 && ANAT5[si]) { const st = mk('span', 'star', '✦'); st.title = '看这一句怎么搭起来'; st.onclick = (e) => { e.stopPropagation(); if (EXP.on && EXP.si === si) expClose(); else expOpen(si); }; PC.txt.append(st); PC.stars.push({ el: st, last: i, si }); }
        if (i < ws.length - 1) PC.txt.append(' ');
      }
      PC.sents.onpointerdown = (e) => {          // 进度条可以拖：拖到哪，画面到哪（松开停在那里）；只点一下：从那一句读
        e.stopPropagation(); const x0 = e.clientX; let moved = false, lastT = 0; PC.sents.setPointerCapture(e.pointerId);
        const tAt = (x) => { for (const g of PC.segs) { const r = g.sg.getBoundingClientRect(); if (x <= r.right + 2) { const a = startOf(g.a), b = endOf(g.b); return a + (b - a) * clamp01((x - r.left) / Math.max(1, r.width)); } } return TOTAL - 0.05; };
        PC.sents.onpointermove = (ev) => { if (!moved && Math.abs(ev.clientX - x0) < 4) return; moved = true; const n = performance.now(); if (n - lastT > 90) { lastT = n; seekTo(tAt(ev.clientX), 'stop'); } };
        PC.sents.onpointerup = (ev) => { PC.sents.onpointermove = null; PC.sents.releasePointerCapture?.(ev.pointerId); if (moved) seekTo(tAt(ev.clientX), 'stop'); else { const g = PC.segs.find((q) => { const r = q.sg.getBoundingClientRect(); return ev.clientX >= r.left && ev.clientX <= r.right + 2; }); if (g) seekTo(Math.max(0, startOf(g.a) - 0.05), 'play'); } };
      };
      SENT.forEach(([a, b], i) => { const sg = mk('div', 'sg'), tr = mk('i'), fl = mk('b'); tr.append(fl); sg.append(tr, mk('span', '', String(i + 1))); sg.title = `第 ${i + 1} 句：从这里读`; sg.style.flexGrow = Math.max(0.5, endOf(b) - startOf(a)).toFixed(2); PC.sents.append(sg); PC.segs.push({ sg, fl, a, b }); });
    };
    const wcClose = (pinned) => { const c = pinned ? WC.pinned : WC.live; if (c) { c.el.remove(); if (pinned) WC.pinned = null; else WC.live = null; } };
    const wcWord = (p, key, span) => {          // 词卡：词、词性和作用、意思、一句讲清它在这句里干什么、关系、所在短语
      const W = wordOf(p); if (!W) return; wcClose(false);
      const posKey = W.pos === 'aux' ? 'verb' : W.pos, [pzh, pcol] = POS[posKey] || POS.phr, posZh = { aux: '助动词', part: '不定式符号', interj: '感叹词' }[W.pos] || pzh;
      const C0 = (CARDS[CUR] || {})[key] || {}, E0 = entOf(p), N = NOTE[key], multi = span.length > 1 && N;
      if (W.posL) { wcAgy(p, W, pcol, E0); return; }
      const el = mk('div', 'u7wc v2'); el.style.setProperty('--pc', pcol);
      const hd = mk('div', 'wc-hd'), sp = mk('button', 'wc-say'), tools = mk('span', 'wc-tools'); sp.title = '读这个词'; sp.innerHTML = '<svg viewBox="0 0 20 20"><path d="M3 8v4h3l4 3V5L6 8z" fill="currentColor"/><path d="M13 7.5c1 .9 1 4.1 0 5M15.3 5.5c2 1.8 2 7.2 0 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'; sp.onclick = (e) => { e.stopPropagation(); sayItem(W.w); };
      hd.append(mk('b', 'wc-w', W.w), sp, tools);
      const chips = mk('div', 'wc-chips'); chips.append(mk('span', 'wc-c1', posZh + (W.form && W.form.length <= 12 ? ' · ' + W.form : ''))); const role = span.length === 1 ? C0.role : ''; if (role) chips.append(mk('span', 'wc-c2', role.split(/[（(]/)[0]));
      el.append(hd, chips, mk('p', 'wc-zh', W.zh));
      // 一句话：它在这句里干什么（由词形、作用、关系拼出来，不描述画面）
      const links = (C0.links || []).filter((l) => NOTE[l[0]]), relTxt = links.slice(0, 2).map(([k2, rel]) => `${rel} ${NOTE[k2][0]}`).join('，');
      const lem = W.form && W.form.includes(W.lemma || '#') ? W.form : W.lemma && W.lemma.toLowerCase() !== W.w.toLowerCase() ? `${W.lemma} 的变化形式${W.form ? '（' + W.form + '）' : ''}` : W.form || '';
      const ex = [lem, multi ? `和 ${N[0].replace(W.w, '').trim() || '前后的词'} 一起组成短语` : (role ? `在句中作${role.split(/[（(·]/)[0].trim()}` : '')].filter(Boolean).join('；'); if (ex) el.append(mk('p', 'wc-ex', ex + '。'));
      const sec = (t) => { const d = mk('div', 'wc-sec'); d.append(mk('div', 'wc-sl', t)); el.append(d); return d; };
      if (multi) { const d = sec('所在短语'), b = mk('button', 'wc-row'); b.classList.add('ph'); b.append(mk('b', '', N[0]), mk('span', 'wc-pr', N[3] || '')); b.onclick = (e) => { e.stopPropagation(); OV.tap = span; syncOverlay(); if (!sayItem(N[0])) say(span); }; d.append(b); }
      if (links.length) { const d = sec('关系'); for (const [k2, rel] of links) { const b = mk('button', 'wc-row'); b.append(mk('i'), mk('span', 'wc-rel', rel.split(/[（(]/)[0]), mk('b', '', NOTE[k2][0])); b.onclick = (ev) => { ev.stopPropagation(); const si = sentOf(p), all = [...WORDS.words.keys()].filter((q) => NOTE_OF[q] === k2), q = all.find((x) => sentOf(x) === si) ?? all[0]; if (q != null) wordClick(q, null); }; d.append(b); } }
      const act = mk('div', 'wc-act2'), again = mk('button', 'wc-b1'), say1 = mk('button', 'wc-b2', '读一遍'); again.innerHTML = '<svg viewBox="0 0 16 16"><path d="M4 3l9 5-9 5z" fill="currentColor"/></svg>再演一遍'; again.title = '把这个词那一下的画面再演一遍';
      say1.onclick = (e) => { e.stopPropagation(); sayItem(W.w); }; again.onclick = (e) => { e.stopPropagation(); replayWord(p); }; act.append(again, say1); el.append(act);
      const pin = mk('button', 'wc-pin'), x = mk('button', 'wc-x');
      pin.innerHTML = '<svg viewBox="0 0 16 16"><path d="M10.5 1.5l4 4-2.2 1-2.6 2.6.3 3.4-1.3 1.3-3-3-3.6 3.6-.7-.7 3.6-3.6-3-3 1.3-1.3 3.4.3 2.6-2.6z" fill="currentColor"/></svg>'; x.innerHTML = '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      const card = { el, key, p };
      pin.onclick = (e) => { e.stopPropagation(); if (WC.pinned === card) { wcClose(true); return; } wcClose(true); WC.pinned = card; if (WC.live === card) WC.live = null; el.classList.add('pinned'); wcBox().prepend(el); };
      x.onclick = (e) => { e.stopPropagation(); if (WC.pinned === card) wcClose(true); else { wcClose(false); clearTap(); } };
      tools.append(pin, x); el.addEventListener('pointerdown', (e) => e.stopPropagation());
      wcBox().append(el); WC.live = card;
      relShow(posKey, (C0.pos === W.pos ? links : []), refOf(p));
      WC.col = pcol; hlEnt(E0 && E0.ent, pcol, W && W.pos, E0 && E0.ground); vizSet(E0 && E0.viz);
      const rel = new Set(); for (const [k2] of links) for (const q of WORDS.words.keys()) if (NOTE_OF[q] === k2) rel.add(q); if (E0 && E0.ent) for (const q of wordsOfEnt(E0.ent)) rel.add(q); rel.delete(p); WC.rel = rel; panelSync();
    };
    const wcStrip = (p, W, lk) => {          // 语法关系画在句子里：点到的词填色，相关的词（短语）各自下划线、下面写关系，别的词灰小，长的一段折成 …
      const clean = (q) => (wordOf(q)?.w || '').replace(/^[.,;:!?”“"()]+|[.,;:!?”“"()]+$/g, '');
      const span = (q, txt) => { if (!txt) return [q, q]; const want = txt.toLowerCase().replace(/[’']/g, "'"); for (let a = q; a >= Math.max(0, q - 5); a--) for (let b = q; b <= q + 5; b++) { const t = []; for (let i = a; i <= b; i++) t.push(clean(i)); if (t.join(' ').toLowerCase().replace(/[’']/g, "'") === want) return [a, b]; } return [q, q]; };
      const si = sentOf(p), [sa, sb] = SENT[si] || [p, p], inS = (q) => q >= sa && q <= sb;
      const G = W.grp || [p], p0 = G[0], p1 = G[G.length - 1], groups = [], out = []; for (const [q, rel, txt, grole] of lk) { if (!inS(q)) { out.push([q, rel, txt]); continue; } const [a, b] = span(q, txt); if ((a <= p && p <= b) || G.includes(q)) { if (!G.includes(q)) out.push([q, rel, txt]); continue; } groups.push({ a, b, q, rel, grole }); }
      // 这一行里有“介词宾语”，它自己的介词却没露出来（books 的卡里 number 是前面 in 的宾语，in 不在这一行），就把那个介词也摆进来，
      // 不然看着像 of 前后两个词都是它的宾语（作者 2026-12-08 指出 number of books）
      { const isPO = (s) => /介词宾语/.test(s || ''), shown = (q) => (q >= p0 && q <= p1) || groups.some((g) => q >= g.a && q <= g.b);
        const labelOf = (g) => { const wd = wordOf(g.q); return g.grole || (W.mean && wd?.se ? wd.se : String(g.rel).split(' · ')[1]); };
        for (const g of [...groups]) { if (!isPO(labelOf(g))) continue; for (let q = g.a - 1; q >= sa; q--) { if (wordOf(q)?.pos === 'prep') { if (!shown(q)) groups.push({ a: q, b: q, q, rel: 'preposition · 介词', grole: '介词' }); break; } } } }
      const box = mk('div', 'wc-strip-wrap'), row = mk('div', 'wc-strip');
      if (groups.length) {
        // 整句都摆上来（作者 2026-12-08：截一段会把成分依靠的词截掉，标注看着就错了）：点到的词填色，有关系的词下划线写成分，其余的词淡一点、不写
        const lo = Math.min(sa, p0, ...groups.map((g) => g.a)), hi = Math.max(sb, p1, ...groups.map((g) => g.b)); let dimRun = [];
        const flush = () => { if (!dimRun.length) return; for (const i of dimRun) { const t = mk('span', 'wc-tk dim'); t.append(mk('b', '', clean(i))); row.append(t); } dimRun = []; };
        for (let i = lo; i <= hi; i++) {
          const g = groups.find((x) => x.a === i);
          if (i === p0) { flush(); const t = mk('span', 'wc-tk me'); t.append(mk('b', '', W.head || clean(i)), mk('i', '', W.se || ' ')); row.append(t); i = p1; continue; }
          if (g) { flush(); const wd = wordOf(g.q), col = (POS[wd?.pos === 'aux' ? 'verb' : wd?.pos] || POS.phr)[1], t = mk('button', 'wc-tk rel'); t.style.setProperty('--c', col); const words = []; for (let k = g.a; k <= g.b; k++) words.push(clean(k)); const [en, zh0] = String(g.rel).split(' · '), zh = g.grole || (W.mean && wd?.se ? wd.se : zh0); t.title = en || ''; t.append(mk('b', '', words.join(' ')), mk('i', '', zh || en)); t.onclick = (ev) => { ev.stopPropagation(); wordClick(g.q, null); }; row.append(t); i = g.b; continue; }
          if (groups.some((x) => i > x.a && i <= x.b)) continue;
          dimRun.push(i);
        }
        flush(); box.append(row);
      } else if (W.se) { const t = mk('span', 'wc-tk me'); t.append(mk('b', '', W.head || clean(p)), mk('i', '', W.se)); row.append(t); box.append(row); }
      if (out.length) { const r2 = mk('div', 'wc-lks'); for (const [q, rel, txt] of out) { const b = mk('button', 'wc-lk'); b.append(mk('b', '', txt || clean(q)), mk('span', '', rel)); b.onclick = (ev) => { ev.stopPropagation(); wordClick(q, null); }; r2.append(b); } box.append(r2); }
      return box;
    };
    const wcAgy = (p, W, pcol, E0) => {          // 词卡（三层，照 agy）：词和两个标签（词性、在故事里的角色）；意思和画面；语法关系
      const el = mk('div', 'u7wc v2 agy'); el.style.setProperty('--pc', pcol);
      const hd = mk('div', 'wc-hd'), sp = mk('button', 'wc-say'), tools = mk('span', 'wc-tools'); sp.title = '读这个词'; sp.innerHTML = '<svg viewBox="0 0 20 20"><path d="M3 8v4h3l4 3V5L6 8z" fill="currentColor"/><path d="M13 7.5c1 .9 1 4.1 0 5M15.3 5.5c2 1.8 2 7.2 0 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'; sp.onclick = (e) => { e.stopPropagation(); sayItem(W.head || W.w); };
      hd.append(mk('b', 'wc-w', (W.head || W.w).replace(/[.,;:!?”“"]+$/g, '')), sp, tools);
      const chips = mk('div', 'wc-chips'); if (W.ipa) chips.append(mk('span', 'wc-ipa2', W.ipa)); chips.append(mk('span', 'wc-c1', W.posL)); if (W.roleL && !W.mean) chips.append(mk('span', 'wc-c2', W.roleL)); el.append(hd, chips); if (W.mean) el.append(mk('p', 'wc-mean', W.mean)); const kv = (k, v) => { const r = mk('div', 'wc-kv'); r.append(mk('span', 'wc-k', k), mk('span', 'wc-v', v)); el.append(r); }; if (W.ch) kv('词块', W.ch); if (W.wb) kv('构词', W.wb);
      const sec = (t) => { const d = mk('div', 'wc-sec'); d.append(mk('div', 'wc-sl', t)); el.append(d); return d; };
      if (!W.mean) { const d = sec('意思和画面 · MEANING & SCENE'); if (W.en) d.append(mk('p', 'wc-en', W.en)); d.append(mk('p', 'wc-zh2', W.zh2 || W.zh || '')); }
      const lk = (W.lk || []).filter((l) => wordOf(l[0]));
      if (lk.length || W.se) { const d = sec(W.mean ? '在句子里 · IN THE SENTENCE' : '语法关系 · GRAMMAR LINKS'); d.append(wcStrip(p, W, lk)); }
      const act = mk('div', 'wc-act2'), again = mk('button', 'wc-b1'), say1 = mk('button', 'wc-b2', '读一遍'); again.innerHTML = '<svg viewBox="0 0 16 16"><path d="M4 3l9 5-9 5z" fill="currentColor"/></svg>再演一遍'; again.title = '把这个词那一下的画面再演一遍';
      say1.onclick = (e) => { e.stopPropagation(); sayItem(W.head || W.w); }; again.onclick = (e) => { e.stopPropagation(); replayWord(p); }; if (playOf(p)) act.append(again); act.append(say1); el.append(act);
      const pin = mk('button', 'wc-pin'), x = mk('button', 'wc-x');
      pin.innerHTML = '<svg viewBox="0 0 16 16"><path d="M10.5 1.5l4 4-2.2 1-2.6 2.6.3 3.4-1.3 1.3-3-3-3.6 3.6-.7-.7 3.6-3.6-3-3 1.3-1.3 3.4.3 2.6-2.6z" fill="currentColor"/></svg>'; x.innerHTML = '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      const card = { el, key: NOTE_OF[p], p };
      pin.onclick = (e) => { e.stopPropagation(); if (WC.pinned === card) { wcClose(true); return; } wcClose(true); WC.pinned = card; if (WC.live === card) WC.live = null; el.classList.add('pinned'); wcBox().prepend(el); };
      x.onclick = (e) => { e.stopPropagation(); if (WC.pinned === card) wcClose(true); else { wcClose(false); clearTap(); } };
      tools.append(pin, x); el.addEventListener('pointerdown', (e) => e.stopPropagation()); el.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
      wcBox().append(el); WC.live = card;
      relShow(W.pos === 'aux' ? 'verb' : W.pos, [], refOf(p));
      WC.col = pcol; hlEnt(E0 && E0.ent, pcol, W && W.pos, E0 && E0.ground); vizSet(E0 && E0.viz);
      const rel = new Set(lk.map((l) => l[0])); for (const q of W.grp || []) rel.add(q); if (E0 && E0.ent) for (const q of wordsOfEnt(E0.ent)) if (sentOf(q) === sentOf(p)) rel.add(q); rel.delete(p); WC.rel = rel; panelSync();
    };
    const sentStart = (p) => { const r = typeof p === 'number' ? SENT[sentOf(p)] : null; return r ? Math.max(0, startOf(r[0]) - 0.05) : 0; };          // 这个词所在那一句开始的时刻
    const replayWord = (p) => { const e = entOf(p), f = e && Number.isInteger(e.focus) ? e.focus : p, pl = playOf(p), a = pl ? Math.max(0, startOf(pl.from) - pl.lead) : Math.max(0, Math.min(startOf(p), startOf(f)) - 1.2), b = playEnd(p, focusT(p) + 0.4); vizSet(null); S.stopT = b; seekTo(Math.max(a, sentStart(p)), 'play'); S.stopT = b; };          // 再演一遍：只演这个词的那一下
    const wcOpen = (key, span, p, rect, at) => {          // 词卡：浅色半透明，浮在点到的词或东西旁边
      const N = NOTE[key]; if (!N) return; wcClose(false);
      const C = (CARDS[CUR] || {})[key] || {}, pos = C.pos || POS_OF[N[2]] || 'phr', [pzh, pcol] = POS[pos] || POS.phr, links = (C.links || []).filter((l) => NOTE[l[0]]);
      const el = mk('div', 'u7wc'); el.style.setProperty('--pc', pcol);
      const hd = mk('div', 'wc-hd'), w = mk('b', 'wc-w', N[0]), tools = mk('span', 'wc-tools'); hd.append(w, tools);
      const tags = mk('div', 'wc-tags'); tags.append(mk('i', 'wc-dot'), mk('span', 'wc-pos', pzh)); if (C.role) tags.append(mk('span', 'wc-role', C.role)); tags.append(mk('span', 'wc-ipa', N[1]));
      const zh = mk('p', 'wc-zh', N[3]); el.append(hd, tags, zh);
      if (C.scene) el.append(mk('p', 'wc-scene', C.scene));
      if (links.length) { const lk = mk('div', 'wc-links'); for (const [k2, rel] of links) { const b = mk('button', 'wc-link'); b.append(mk('span', '', rel), mk('b', '', NOTE[k2][0])); b.onclick = (e) => { e.stopPropagation(); const si = sentOf(p), all = [...WORDS.words.keys(), 'a16', 'b16'].filter((q) => NOTE_OF[q] === k2), q = all.find((x) => sentOf(x) === si) ?? all[0]; if (q != null) wordClick(q, null); }; lk.append(b); } el.append(lk); }
      const act = mk('div', 'wc-act'), say1 = mk('button', '', '读一遍'), again = mk('button', '', '再演一遍'), pin = mk('button', 'wc-pin'), x = mk('button', 'wc-x');
      pin.innerHTML = '<svg viewBox="0 0 16 16"><path d="M10.5 1.5l4 4-2.2 1-2.6 2.6.3 3.4-1.3 1.3-3-3-3.6 3.6-.7-.7 3.6-3.6-3-3 1.3-1.3 3.4.3 2.6-2.6z" fill="currentColor"/></svg>'; x.innerHTML = '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      say1.onclick = (e) => { e.stopPropagation(); if (!sayItem(N[0])) say(span); }; again.onclick = (e) => { e.stopPropagation(); replaySent(sentOf(p)); };
      pin.title = '钉住：再点别的词，这张也留着'; x.title = '关掉';
      const card = { el, key, p };
      pin.onclick = (e) => { e.stopPropagation(); if (WC.pinned === card) { wcClose(true); return; } wcClose(true); WC.pinned = card; if (WC.live === card) WC.live = null; el.classList.add('pinned'); wcBox().prepend(el); };
      x.onclick = (e) => { e.stopPropagation(); if (WC.pinned === card) wcClose(true); else { wcClose(false); clearTap(); } };
      act.append(say1, again); tools.append(pin, x); el.append(act); el.addEventListener('pointerdown', (e) => e.stopPropagation()); el.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
      wcBox().append(el); WC.live = card;          // 词卡固定在右上角，不挡句子；钉住的那张排在上面
      relShow(pos, links, refOf(p));
    };
    // ── 左上角的工具条（代替左侧面板）+ 读完以后才出现的练习（1c、1d），做完盖章
    const TB = { el: null, paras: [], ex: null, pop: null, exBtn: null, read: new Set(JSON.parse(localStorage.getItem('livebook.' + LESSON.id + '.read') || '[]')), done: {} };
    const IDEAS = [["p1", "Introduction to the topic"], ["p2", "Early materials to write on"], ["p3", "Cai Lun’s creative idea"], ["p4", "Cai Lun’s experiment"], ["p5", "How paper changed the world"]];          // <<IDEAS>>
    const TF = [];          // <<TF>>
    const EXMORE = [{"type": "match", "no": "1c", "q": "Match each pronoun with the words it refers back to in its paragraph.", "zh": "在各自段落中，找出代词所指的原文", "pairs": [["It, more than any other invention … (¶1)", "one invention—papermaking (¶1)", "p1"], ["It first spread … (¶5)", "the papermaking technique (¶5)", "p5"], ["it led to … (¶5)", "the use of paper and printing came together (¶5)", "p5"], ["This resulted in … (¶5)", "a rapid increase in the number of books (¶5)", "p5"]]}, {"type": "match", "no": "1d", "q": "Compare the earlier writing materials with Cai Lun’s paper.", "zh": "给课本表格的四个格子找到各自的答案", "pairs": [["Before Cai Lun · What was it like?", "Difficult to use and store, or very expensive.", "p2"], ["Before Cai Lun · What was used to make it?", "Animal bones, bronze ware, stones, wood, bamboo and silk. Early paper was made from jute.", "p2"], ["Cai Lun’s paper · What was it like?", "Soft, light, easy to make and use, and cheap.", "p4"], ["Cai Lun’s paper · What was used to make it?", "Bark, certain plants, and old clothes.", "p3"]]}, {"type": "match", "no": "1e", "q": "Put the sentences in order.", "zh": "把 A–D 四个步骤放到正确的位置，再用自己的话复述", "pairs": [["First", "B. All the ingredients were mixed and boiled in water.", "p4"], ["Then", "A. The material was beaten, cut up, and mixed with water.", "p4"], ["Next", "D. The liquid was poured over a bamboo screen, leaving just the fibre.", "p4"], ["Finally", "C. The fibre was dried and pressed to form paper.", "p4"]]}];          // <<EXMORE>>
    const EXNO = {"ideas": "1b"};          // <<EXNO>>
    const PNOTE = (i) => (EXNO.notes || [])[i] || (IDEAS[i] || [])[1] || '';          // 每段的段意：notes 里写了用它，否则用段意配对那一条
    const markRead = (k) => { if (TB.read.has(k)) return; TB.read.add(k); localStorage.setItem('livebook.' + LESSON.id + '.read', JSON.stringify([...TB.read])); tbSync(); };
    const goPara = (k) => { if (!ready) return; const was = S.mode === 'play'; setPara(k); if (was) play(); };
    const ICO = {          // 小图标（线描，和课本的墨线一个味道）
      cont: '<path d="M3 12h13M12 8l4 4-4 4" /><path d="M19 7v10" opacity=".35"/>',
      para: '<path d="M5 6h10M5 10h10M5 14h6"/><rect x="16" y="13" width="2.2" height="6" rx=".6" fill="currentColor" stroke="none"/><rect x="19.6" y="13" width="2.2" height="6" rx=".6" fill="currentColor" stroke="none"/>',
      sent: '<path d="M4 10h11"/><circle cx="17.5" cy="10" r="1.3" fill="currentColor" stroke="none"/><rect x="15" y="14" width="2.2" height="6" rx=".6" fill="currentColor" stroke="none"/><rect x="18.6" y="14" width="2.2" height="6" rx=".6" fill="currentColor" stroke="none"/>',
      pcard: '<rect x="3" y="11" width="18" height="9" rx="2.5"/><path d="M6 14.5h9M6 17h6"/><path d="M8 4l4 3 4-3" opacity=".45"/>',
      wcard: '<rect x="8" y="3" width="13" height="10" rx="2"/><path d="M11 6.5h5M11 9.5h7"/><path d="M3 18h7" stroke-width="2.4"/><path d="M5 18v-3" opacity=".5"/>',
      light: '<path d="M12 3v3M5.6 5.6l2.1 2.1M18.4 5.6l-2.1 2.1"/><path d="M8 20l4-11 4 11"/><path d="M7 20h10"/>',
      words: '<text x="2.5" y="16.5" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="13" fill="currentColor" stroke="none">Aa</text><path d="M16 7c2 1 3 3 3 5s-1 4-3 5" opacity=".5"/>',
      terms: '<path d="M3 17h8" stroke-width="2.2"/><path d="M13 17h8" stroke-width="2.2" stroke-dasharray="2 2"/><text x="3.5" y="13" font-size="8.5" fill="currentColor" stroke="none" font-family="PingFang SC,sans-serif">主</text><text x="13.5" y="13" font-size="8.5" fill="currentColor" stroke="none" font-family="PingFang SC,sans-serif">谓</text>',
      snd: '<path d="M4 10v4h3.5l4.5 3.5v-11L7.5 10z" fill="currentColor" stroke="none"/><path class="w" d="M15 9.5c1 .8 1 4.2 0 5M17.6 7.5c2 1.8 2 7.2 0 9"/><path class="x" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>',
    };
    const ico = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;
    const buildBar = (u) => {
      try { u.fold?.(true); if (u.el) u.el.style.display = 'none'; } catch {}          // 英语这页不要左侧面板
      const el = (TB.el = mk('div', 'u7tb')); el.addEventListener('pointerdown', (e) => e.stopPropagation()); el.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
      const thd = mk('div', 'tb-hd'), back = mk('button', 'tb-back'); back.innerHTML = '<svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>回到书页'; back.onclick = () => globalThis.__lb?.live?.close?.();
      const fold = mk('button', 'tb-fold'); fold.title = '收起 / 展开'; fold.innerHTML = '<svg viewBox="0 0 16 16"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'; fold.onclick = () => { el.classList.toggle('min'); };
      thd.append(back, fold);
      const ttl = mk('div', 'tb-ttl'); ttl.innerHTML = '<svg class="tb-staff" viewBox="0 0 240 22" preserveAspectRatio="none"><path d="M0 3h240M0 7.5h240M0 12h240M0 16.5h240M0 21h240"/></svg>'; ttl.append(mk('b', '', LESSON.short), mk('span', '', LESSON.sub));
      // 段落：七个带进度圈的圆点（读过的一圈满，正在读的一点点画满）；收起时也留着
      const ps = mk('div', 'tb-paras'); TB.rings = [];
      for (let i = 1; i <= NP; i++) { const b = mk('button'); b.title = `第 ${i} 段` + (PNOTE(i - 1) ? `：${PNOTE(i - 1)}` : ''); b.innerHTML = `<svg viewBox="0 0 36 36"><circle class="tr" cx="18" cy="18" r="15.5"/><circle class="pr" cx="18" cy="18" r="15.5" stroke-dasharray="97.4" stroke-dashoffset="97.4"/></svg><span>${i}</span>`; b.onclick = () => goPara('p' + i); ps.append(b); TB.paras.push(b); TB.rings.push(b.querySelector('.pr')); }
      TB.pnote = mk('div', 'tb-pnote', '');
      const sec = (label, body, cls = '') => { const r = mk('div', 'tb-sec ' + cls); r.append(mk('div', 'tb-l', label), body); return r; };
      const tiles = (items, onClick, cls) => { const g = mk('div', 'tb-tiles ' + cls); return [g, items.map(([v, n, tip, ic]) => { const b = mk('button', 'tb-tile'); b.title = tip; b.innerHTML = (ic || '') + `<span>${n}</span>`; b.dataset.v = v; b.onclick = () => onClick(v); g.append(b); return b; })]; };
      const [fl, flB] = tiles([['cont', '连续读', '各段一直读下去', ico('cont')], ['para', '逐段停', '每段读完停一下', ico('para')], ['sent', '逐句停', '每句读完停一下，方便讲', ico('sent')]], (v) => { S.flow = v; panelSync(); }, 'three'); TB.flowB = flB;
      const [sw, swB] = tiles([['pcard', '段落卡', '书下方的整段英文和朗读控制', ico('pcard')], ['wcard', '词卡', '点词时右上角的解释卡', ico('wcard')], ['light', '画面高亮', '说到谁，谁亮起来', ico('light')], ['words', '飘出的英文', '画面里浮出的英文短语', ico('words')], ['terms', '词性标注', '拆开句子时标出主语、谓语', ico('terms')], ['snd', '声音', '掌声、钟声、雨声', ico('snd')]], (k) => { S.L[k] = !S.L[k]; layerSync(); panelSync(); if (k === 'pcard' && CAM.framed) camBack(); }, 'three'); TB.togB = swB; swB.forEach((b) => { b.dataset.k = b.dataset.v; });
      const sty = (c1, c2, c3) => `<i class="sw" style="background:conic-gradient(${c1} 0 50%,${c2} 0 80%,${c3} 0)"></i>`;
      const [st, stB] = tiles([['mist', '雾灰', '冷灰的水彩背景，黑白红的人物', sty('#c9cfd6', '#222', '#c0392b')], ['ink', '手绘', '暖色纸面、墨线排线', sty('#efe3cc', '#5a4632', '#c9a24a')], ['real', '写实', '原来的立体质感', sty('#b98a5a', '#6f7a86', '#e9e2d4')]], (v) => { if (ready) setStyle(v); }, 'three sty'); TB.styB = stB;
      const body = mk('div', 'tb-body'); body.append(sec('读法', fl), sec('显示', sw), sec('画风', st));
      if (PNL.xr) { TB.xrSec = sec('句子结构', PNL.xr, 'tb-xr'); body.append(TB.xrSec); }          // 点句末 ✦ 拆开句子时：拖动在原句和拆开之间调
      const exb = (TB.exBtn = mk('button', 'tb-exb')); exb.append(mk('b', '', '读完以后'), TB.exProg = mk('span', '', [IDEAS.length ? EXNO.ideas || '1c' : '', TF.length ? EXNO.tf || '1d' : '', ...EXMORE.map((m) => m.no || '')].filter(Boolean).sort((x, y) => exKey(x) - exKey(y)).join(' · '))); exb.title = '课本上的小练习，做完盖章'; exb.onclick = () => { TB.ex.classList.toggle('on'); };
      body.append(exb);
      const top = mk('div', 'tb-top'); top.append(ttl, ps, TB.pnote);
      el.append(thd, top, body);
      TB.pop = mk('div');
      // ── 练习抽屉（通用：别的课换成自己的题目数据）：标题、进度条、一种题型一种控件；答错可以回原文，回去时抽屉收起
      const TOT = IDEAS.length + TF.length + EXMORE.reduce((n, m) => n + (m.pairs || m.items || []).length, 0); let done = 0;
      const blip = (ok) => { const c = sndCtx(); if (!c || !S.L.snd) return; const t0 = c.currentTime + 0.01, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(ok ? 880 : 220, t0); if (ok) o.frequency.exponentialRampToValueAtTime(1320, t0 + 0.08); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(ok ? 0.08 : 0.06, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + (ok ? 0.25 : 0.18)); o.connect(g).connect(SND.out); o.start(t0); o.stop(t0 + 0.3); };
      const ex = (TB.ex = mk('div', 'u7ex')); ex.addEventListener('pointerdown', (e) => e.stopPropagation()); ex.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
      const hd = mk('div', 'ex-hd'), ht = mk('div', 'ex-ht'); ht.append(mk('b', '', '课后练习'), mk('span', '', LESSON.ex)); const x = mk('button', 'ex-x'); x.innerHTML = '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'; x.onclick = () => ex.classList.remove('on'); hd.append(ht, x);
      const bar = mk('div', 'ex-bar'), barF = mk('i'), barN = mk('span', '', `0 / ${TOT}`); bar.append(mk('div', 'ex-track'), barN); bar.firstChild.append(barF);
      ex.append(hd, bar);
      const step = (ok) => { blip(ok); if (!ok) return; done++; barF.style.width = `${(done / TOT) * 100}%`; barN.textContent = `${done} / ${TOT}`; };
      const backTo = (k) => { ex.classList.remove('on'); goPara(k); };
      const SECS = (TB.secs = []);          // 每道题：做完了没有
      const secHead = (no, en, zh) => { const c = mk('div', 'ex-sec'), q = mk('div', 'ex-q'); q.innerHTML = `<i>${no}</i><span>${en}<em>${zh}</em></span>`; c.append(q); return c; };
      // 配对：左边一列格子，右边的纸条拖进（或先点纸条再点格子）对应的格子。段意配对、任意两列配对共用
      const pairSec = (no, en, zh, slotDefs, labels, onEmpty) => {
        const sec = { done: false, no }; SECS.push(sec); const c = secHead(no, en, zh);
        const slotsEl = mk('div', 'ex-slots'), tagsEl = mk('div', 'ex-tags'), slots = [], pick = { j: null };
        slotDefs.forEach((def, i) => { const sl = mk('div', 'ex-slot'); sl.append(...def.els); if (def.title) sl.title = def.title; sl.onclick = () => { if (pick.j != null) tryPut(pick.j, i); else if (!slots[i].ok && onEmpty) onEmpty(i); }; slotsEl.append(sl); slots.push({ el: sl, ok: false }); });
        const order = [...labels.keys()].sort((p1, p2) => ((p1 * 5 + 3) % 7) - ((p2 * 5 + 3) % 7) || p1 - p2);
        const tags = order.map((j, n) => { const t = mk('div', 'ex-tag', labels[j]); t.style.setProperty('--r', `${((n * 37) % 5) - 2}deg`); t.dataset.j = j; tagsEl.append(t); return t; });
        const tryPut = (j, i) => { const t = tags.find((q) => +q.dataset.j === j), sl = slots[i]; pick.j = null; tags.forEach((q) => q.classList.remove('pick')); if (!t || sl.ok) return; if (j === i) { sl.ok = true; sl.el.classList.add('ok'); sl.el.append(mk('span', 'ex-idea', labels[j])); t.classList.add('gone'); step(true); if (slots.every((q) => q.ok)) { sec.done = true; check(); } } else { t.classList.add('no'); sl.el.classList.add('no'); step(false); setTimeout(() => { t.classList.remove('no'); sl.el.classList.remove('no'); }, 550); } tbSync(); };
        for (const t of tags) {
          t.addEventListener('pointerdown', (e) => {
            e.preventDefault(); const j = +t.dataset.j, r0 = t.getBoundingClientRect(), dx = e.clientX - r0.left, dy = e.clientY - r0.top; let moved = false;
            const ghost = t.cloneNode(true); ghost.classList.add('drag'); ghost.style.width = `${r0.width}px`;
            const mv = (ev) => { if (!moved && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 5) return; if (!moved) { moved = true; document.body.append(ghost); t.classList.add('lift'); } ghost.style.left = `${ev.clientX - dx}px`; ghost.style.top = `${ev.clientY - dy}px`; slots.forEach((q) => { const rr = q.el.getBoundingClientRect(); q.el.classList.toggle('over', !q.ok && ev.clientX > rr.left && ev.clientX < rr.right && ev.clientY > rr.top && ev.clientY < rr.bottom); }); };
            const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); t.classList.remove('lift'); ghost.remove(); const tgt = slots.findIndex((q) => q.el.classList.contains('over')); slots.forEach((q) => q.el.classList.remove('over')); if (moved) { if (tgt >= 0) tryPut(j, tgt); } else { const was = pick.j === j; tags.forEach((q) => q.classList.remove('pick')); pick.j = was ? null : j; if (!was) t.classList.add('pick'); } };
            addEventListener('pointermove', mv); addEventListener('pointerup', up);
          });
        }
        c.append(slotsEl, tagsEl); ex.append(c);
      };
      if (IDEAS.length) pairSec(EXNO.ideas || '1c', 'Match each paragraph with its main idea.', '把纸条拖到对应的段落',
        IDEAS.map(([k], i) => ({ els: [mk('i', '', String(i + 1)), mk('span', 'ex-first', (IS5(k) ? P5.W.words : PARA_DATA[k].words).slice(0, 4).map((w) => w.w).join(' ') + '…')], title: '空着时点一下：回到这一段' })),
        IDEAS.map((q) => q[1]), (i) => backTo(IDEAS[i][0]));
      // 判断：每句一张卡，右边 TRUE / FALSE 拨动开关
      if (TF.length) { const sec = { done: false, no: EXNO.tf || '1d' }; SECS.push(sec); const d = secHead(EXNO.tf || '1d', 'True or false?', '判断对错'); const okD = new Set();
        const tfs = mk('div', 'ex-tfs');
        TF.forEach(([q, ans, k], i) => { const r = mk('div', 'ex-tf'), t = mk('p', 'ex-s', q), sw = mk('div', 'ex-tog'), bt = mk('button', '', 'True'), bf = mk('button', '', 'False'), tip = mk('button', 'ex-tip', '');
          for (const [btn, v] of [[bt, true], [bf, false]]) btn.onclick = () => { if (okD.has(i)) return; if (v === ans) { okD.add(i); btn.classList.add('ok'); sw.classList.add(v ? 'l' : 'r'); r.classList.add('ok'); tip.textContent = ''; if (!ans && TF[i][3]) { const fx = mk('p', 'ex-fix', '✓ ' + TF[i][3]); r.append(fx); } step(true); if (okD.size === TF.length) { sec.done = true; check(); } } else { btn.classList.add('no'); step(false); setTimeout(() => btn.classList.remove('no'), 550); if (k) { tip.textContent = `回到第 ${k.slice(1)} 段找一找`; tip.onclick = () => backTo(k); } } tbSync(); };
          sw.append(bt, bf); r.append(mk('i', 'ex-num', String(i + 1)), t, sw, tip); tfs.append(r); });
        d.append(tfs); ex.append(d); }
      for (const m of EXMORE) {
        if (m.type === 'match') pairSec(m.no || '', m.q || 'Match.', m.zh || '配对', m.pairs.map(([l], i) => ({ els: [mk('i', '', String(i + 1)), mk('span', 'ex-left', l)] })), m.pairs.map((q) => q[1]), null);
        else if (m.type === 'cloze') {          // 选词填空：先点上面的词，再点句子里的空（也可以把词拖进空里）
          const sec = { done: false, no: m.no || '' }; SECS.push(sec); const c = secHead(m.no || '', m.q || 'Fill in the blanks.', m.zh || '选词填空'), pick = { w: null };
          const words = [...new Set([...m.items.map((q) => q[1]), ...(m.extra || [])])].sort((a, b) => ((a.length * 7 + a.charCodeAt(0)) % 11) - ((b.length * 7 + b.charCodeAt(0)) % 11) || a.localeCompare(b));
          const bank = mk('div', 'ex-tags ex-bank'), chips = words.map((w) => { const t = mk('div', 'ex-tag', w); t.onclick = () => { const was = pick.w === w; chips.forEach((q) => q.classList.remove('pick')); pick.w = was ? null : w; if (!was) t.classList.add('pick'); }; bank.append(t); return t; });
          const list = mk('div', 'ex-tfs'), okC = new Set();
          m.items.forEach(([sent, ans, k], i) => { const r = mk('div', 'ex-tf ex-cz'), t = mk('p', 'ex-s'), tip = mk('button', 'ex-tip', ''); const [a0, a1 = ''] = sent.split(/_{2,}/); const gap = mk('button', 'ex-gap', ''); t.append(a0, gap, a1);
            gap.onclick = () => { if (okC.has(i) || !pick.w) return; const w = pick.w; if (w.toLowerCase() === ans.toLowerCase()) { okC.add(i); gap.textContent = ans; gap.classList.add('ok'); r.classList.add('ok'); tip.textContent = ''; step(true); chips.forEach((q) => q.classList.remove('pick')); pick.w = null; if (!m.extra?.includes(ans) && m.items.filter((q, j) => q[1] === ans && !okC.has(j)).length === 0) chips.find((q) => q.textContent === ans)?.classList.add('gone'); if (okC.size === m.items.length) { sec.done = true; check(); } } else { gap.classList.add('no'); step(false); setTimeout(() => gap.classList.remove('no'), 550); if (k) { tip.textContent = `回到第 ${k.slice(1)} 段找一找`; tip.onclick = () => backTo(k); } } tbSync(); };
            r.append(mk('i', 'ex-num', String(i + 1)), t, tip); list.append(r); });
          c.append(bank, list); ex.append(c);
        }
      }
      [...ex.querySelectorAll(':scope > .ex-sec')].map((c) => [exKey(c.querySelector('.ex-q i')?.textContent), c]).sort((x, y) => x[0] - y[0]).forEach(([, c]) => ex.append(c)); SECS.sort((x, y) => exKey(x.no) - exKey(y.no));          // 按课本题号排
      const seal = (TB.seal = mk('div', 'ex-seal', '读完')); ex.append(seal);
      const check = () => { if (SECS.every((q) => q.done)) { seal.classList.add('on'); stamps.give(LESSON.id); } };
      if (stamps.has?.(LESSON.id)) seal.classList.add('on');
      document.body.append(el, ex); tbSync();
    };
    const exKey = (n) => { const m = String(n || '').match(/(\d+)\s*([a-z]?)/i); return m ? +m[1] * 100 + (m[2] ? m[2].toLowerCase().charCodeAt(0) : 0) : 9999; };          // 题号 1c、1d…排序用
    const PINS = { el: null, items: [] };
    const pinsSync = () => {          // 暂停时：人和东西头上的小标签（名字 · 做了什么），点了选中那个词
      const on = ready && S.mode === 'freeze' && !EXP.on && S.L.words && S.L.wcard; if (!PINS.el) { PINS.el = mk('div', 'u7pins'); document.body.append(PINS.el); }
      PINS.el.classList.toggle('on', on); if (!on) return;
      const P = (ENTMAP[CUR] || {}).pins || {}, cam = globalThis.__lb?.stage?.camera; if (!cam) return;
      if (PINS.cur !== CUR) { PINS.cur = CUR; PINS.el.textContent = ''; PINS.items = Object.entries(P).filter(([k]) => !['room', 'hats', 'stage', 'road', 'dais', 'manor', 'salon', 'piano', 'pieces', 'other', 'queue'].includes(k)).slice(0, 4).map(([k, t]) => { const b = mk('button', 'u7pin'); const [nm, vb] = t.split('·').map((x) => x.trim()); b.append(mk('b', '', nm || t)); if (vb) b.append(mk('span', '', vb)); b.onclick = (e) => { e.stopPropagation(); const ws = wordsOfEnt(k).filter((i) => startOf(i) <= OV.readT + 0.02); const i = ws.find((q) => ['noun', 'pron'].includes(wordOf(q)?.pos)) ?? ws[0]; if (i != null) tapPiece(i); }; PINS.el.append(b); return { k, b }; }); }
      for (const it of PINS.items) { const top = entTop(it.k); if (!top) { it.b.style.display = 'none'; continue; } const v = top.clone().project(cam); if (v.z > 1) { it.b.style.display = 'none'; continue; } it.b.style.display = ''; it.b.style.left = `${((v.x + 1) / 2) * innerWidth}px`; it.b.style.top = `${((1 - v.y) / 2) * innerHeight - 8}px`; it.b.classList.toggle('sel', HL.k === it.k); if (HL.k) it.b.style.display = 'none'; it.sx = ((v.x + 1) / 2) * innerWidth; it.sy = ((1 - v.y) / 2) * innerHeight; }
      { const shown = []; for (const it of PINS.items) { if (it.b.style.display === 'none') continue; if (shown.some((o) => Math.abs(o.sx - it.sx) < 90 && Math.abs(o.sy - it.sy) < 26) || shown.some((o) => Math.abs(o.sx - it.sx) < 40 && it.sy > o.sy && it.sy - o.sy < 120)) { it.b.style.display = 'none'; continue; } shown.push(it); } }          // 标签不叠在一起、不压在前面那个人身上（人梯、几个人挤在一起时只留前面的）
    };
    const tbSync = () => {
      if (!TB.el) return;
      TB.paras.forEach((b, i) => { const k = 'p' + (i + 1), on = CUR === k, fr = TB.read.has(k) ? 1 : on && TOTAL ? clamp01(OV.readT / TOTAL) : 0; b.classList.toggle('on', on); b.classList.toggle('read', TB.read.has(k)); TB.rings[i].style.strokeDashoffset = (97.4 * (1 - fr)).toFixed(1); }); { const nt = PNOTE(+CUR.slice(1) - 1); TB.pnote.textContent = `第 ${CUR.slice(1)} 段` + (nt ? ` · ${nt}` : ''); } if (TB.xrSec) TB.xrSec.classList.toggle('on', !!(PNL.xr && PNL.xr.classList.contains('on'))); TB.exProg.textContent = (TB.secs || []).map((q) => q.no + (q.done ? ' ✓' : '')).join(' · ');
      const all = TB.read.size >= NP || stamps.has?.(LESSON.id); TB.exBtn.classList.toggle('show', all); TB.exBtn.classList.toggle('lit', !!TB.ex?.classList.contains('on')); if (!all) TB.ex.classList.remove('on');
      TB.flowB.forEach((b) => b.classList.toggle('on', S.flow === b.dataset.v)); TB.togB.forEach((b) => b.classList.toggle('on', !!S.L[b.dataset.k])); TB.styB.forEach((b) => b.classList.toggle('on', STY.mode === b.dataset.v));
    };
    const buildPanel = (u) => {
      PNL.style = document.createElement('style'); PNL.style.textContent = PCSS; document.head.appendChild(PNL.style);
      const box = (PNL.el = mk('div', 'u7r')), ctl = mk('div', 'ctl');
      const bar = mk('div', 'bar');
      PNL.play = mk('button', 'play'); PNL.play.title = '空格'; PNL.play.onclick = () => toggle(); PNL.ring = mk('span', 'ring'); PNL.icon = mk('span', 'ic'); PNL.play.append(PNL.ring, PNL.icon);
      const meta = mk('div', 'meta'); PNL.sub = mk('span', '', ''); PNL.metaB = mk('b', '', 'Paragraph 5'); meta.append(PNL.metaB, PNL.sub);
      const pModes = mk('div', 'modes'); for (const [v, name, tip] of [['cont', '连续', '一直读下去，各段接着读'], ['para', '逐段', '每段读完停一下'], ['sent', '逐句', '每句读完停一下，方便讲']]) { const b = mk('button', '', name); b.title = tip; b.onclick = () => { S.flow = v; panelSync(); }; pModes.append(b); PNL.flowB.push([v, b]); }          // 读到哪停：和面板上的页签一个样子
      const pTl = mk('div', 'tl'); for (let i = 1; i <= NP; i++) { const sg = mk('div', 'sg'), tr = mk('i'), fl = mk('b'); tr.append(fl); sg.append(tr, mk('span', '', String(i))); sg.title = `第 ${i} 段`; sg.onclick = () => { if (!ready) return; const was = S.mode === 'play'; setPara('p' + i); if (was) play(); }; pTl.append(sg); PNL.tl.push({ sg, fl, k: 'p' + i }); }          // 七段的时间线：每段按朗读长短占位，正在读的那段一点点填满；点哪段跳到哪段（读着就接着读）
      const pSpd = mk('div', 'spd'), pRule = mk('div', 'rule'), pKn = mk('i', 'kn'), pVal = mk('span', 'val'); pRule.append(mk('i', 'ln')); for (let v = 50; v <= 150; v += 5) { const tk = mk('i', v % 25 ? 'tk' : 'tk big'); tk.style.left = `${v - 50}%`; pRule.append(tk); } pRule.append(pKn); pRule.tabIndex = 0; pRule.title = '拖动或点刻度调语速；双击回到 1×；也可以用左右方向键';
      const pSetRate = (v) => { S.rate = Math.round(clamp01(v - 0.5) * 20) / 20 + 0.5; audio.playbackRate = S.rate; panelSync(); }, pAt = (e) => { const r = pRule.getBoundingClientRect(); return 0.5 + clamp01((e.clientX - r.left) / Math.max(1, r.width)); };
      pRule.onpointerdown = (e) => { pRule.setPointerCapture(e.pointerId); pSetRate(pAt(e)); pRule.onpointermove = (ev) => pSetRate(pAt(ev)); }; pRule.onpointerup = (e) => { pRule.onpointermove = null; pRule.releasePointerCapture?.(e.pointerId); }; pRule.ondblclick = () => pSetRate(1); pRule.onkeydown = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); pSetRate(S.rate + (e.key === 'ArrowRight' ? 0.05 : -0.05)); } };
      pSpd.append(mk('span', 'lbl', '语速'), pRule, pVal); PNL.spd = { kn: pKn, val: pVal };          // 语速：一把细刻度尺，0.5× 到 1.5×，每格 0.05，旁边写着确切的数
      bar.append(PNL.play, meta, pModes); ctl.append(bar, pTl, pSpd);
      const tgs = mk('div', 'tgs');
      for (const [key, name] of [['pcard', '段落卡'], ['wcard', '词卡'], ['light', '画面高亮'], ['words', '飘出的英文'], ['terms', '词性标注'], ['snd', '声音']]) {
        const b = mk('button', 'tg'), i = mk('i', `mk-${key}`, key === 'words' ? 'Aa' : key === 'terms' ? '主' : key === 'pcard' ? '¶' : key === 'wcard' ? '词' : key === 'snd' ? '♪' : ''); b.append(i, document.createTextNode(name));
        b.onclick = () => { S.L[key] = !S.L[key]; layerSync(); panelSync(); if (key === 'pcard' && CAM.framed) camBack(); }; tgs.append(b); PNL.tog[key] = b;
      }
      ctl.append(tgs);
      const sty = mk('div', 'u7seg sty'); sty.append(mk('span', 'lbl', '画风'));          // 画风单独一行：雾灰、手绘、写实
      for (const [v, name] of [['mist', '雾灰'], ['ink', '手绘'], ['real', '写实'], ['mr', '手绘＋MR']]) { const b = mk('button', '', name); b.onclick = () => { if (ready) setStyle(v); }; sty.append(b); PNL.styB.push([v, b]); }
      ctl.append(sty);
      const xr = (PNL.xr = mk('div', 'xr')), tr = mk('div', 'tr');          // 句子结构：原句 —— 拆开，拖到哪就拆开多少；点两头直接到原句或全拆开
      tr.append(mk('span', 'fill'), mk('span', 'kn'));
      const ends = [[0, '原句', SWI.line], [1, '拆开', SWI.layers]].map(([v, name, ic]) => { const b = mk('button', 'end'); b.innerHTML = ic; b.append(document.createTextNode(name)); b.onclick = () => expSet(v); PNL.swB.push(b); return b; });
      const at = (e) => { const r = tr.getBoundingClientRect(); return (e.clientX - r.left) / Math.max(1, r.width); };
      tr.onpointerdown = (e) => { e.preventDefault(); e.stopPropagation(); tr.setPointerCapture(e.pointerId); tr.classList.add('dn'); expSet(at(e), true); };
      tr.onpointermove = (e) => { if (tr.hasPointerCapture(e.pointerId)) expSet(at(e), true); };
      tr.onpointerup = tr.onpointercancel = (e) => { if (tr.hasPointerCapture(e.pointerId)) tr.releasePointerCapture(e.pointerId); tr.classList.remove('dn'); EXP.drag = false; };
      xr.append(mk('span', 'lbl', '句子结构'), ends[0], tr, ends[1]); ctl.append(xr);
      const cmp = (PNL.cmp = mk('div', 'cmp')); cmp.append(mk('span', '', '对比（临时）'));          // 临时：现在的样子和新的样子来回切，给作者对比用，定了就去掉
      for (const [v, name] of [[0, '现在'], [1, '新']]) { const b = mk('button', '', name); b.onclick = () => { EXP.pro = v; if (EXP.on) { expFrame(); setFrame('exp', CAMDIR); } panelSync(); }; cmp.append(b); PNL.cmpB.push(b); }
      ctl.append(cmp);
      box.append(ctl);
      PNL.txt = mk('div', 'txt'); box.append(PNL.txt); buildCard(); buildText();
      PNL.hint = mk('p', 'hint', ''); box.append(PNL.hint);
      u.controls?.append(box);
      u.status?.('点圆键朗读；每句读完会停：点原文里的词看它是谁，点句末的 ✦ 看这一句怎么搭起来。');
      panelSync();
    };
    const buildText = () => {          // 面板里这一段的原文（句末有结构的句子才有 ✦）
      if (!PNL.txt) return; PNL.txt.textContent = ''; PNL.words.clear(); PNL.stars = [];
      const ws = WORDS.words, ends = SENT.map((x) => x[1]);
      const addWord = (p, text) => { const sp = mk('span', 'w', text); sp.onclick = () => { if (!ready || startOf(p) > OV.readT + 0.01) return; if (EXP.on) expClose(true); if (S.mode === 'play') pause(); if (S.mode === 'freeze') tapPiece(p); }; PNL.txt.append(sp); PNL.words.set(p, sp); };
      for (let i = 0; i < ws.length; i++) {
        if (IS5(CUR) && i === 16) { addWord('a16', 'time'); PNL.txt.append('—'); addWord('b16', 'it'); } else addWord(i, ws[i].w ?? ws[i].t);
        const si = ends.indexOf(i);
        if (si >= 0 && ANAT5[si]) { const st = mk('span', 'star', '✦'); st.onclick = () => { if (EXP.on && EXP.si === si) expClose(); else expOpen(si); }; PNL.txt.append(st); PNL.stars.push({ el: st, last: i, si }); }
        if (i < ws.length - 1) PNL.txt.append(' ');
      }
      buildCardText();
    };
    const panelSync = () => {
      if (!PNL.el) return;
      const playing = S.mode === 'play';
      PNL.icon.innerHTML = EXP.on ? ICON.fold : playing ? ICON.pause : S.mode === 'freeze' && S.endFreeze && S.si >= SENT.length - 1 && !NEXTP[CUR] ? ICON.back : ICON.play;
      PNL.styB.forEach(([v, b]) => b.classList.toggle('on', STY.mode === v)); const pno = CUR.slice(1); PNL.metaB.textContent = `Paragraph ${pno}`; PNL.paraB.forEach((b, i) => b.classList.toggle('on', String(i + 1) === pno));
      PNL.ring.style.setProperty('--p', `${Math.round(clamp01(OV.readT / TOTAL) * 100)}%`);
      PNL.sub.textContent = EXP.on ? `第 ${EXP.si + 1} 句 · 句子结构` : S.mode === 'idle' ? `第 ${CUR.slice(1)} 段 · 点圆键开始朗读` : playing ? '朗读中…' : S.endFreeze ? (S.si >= SENT.length - 1 && NEXTP[CUR] ? `读完第 ${CUR.slice(1)} 段 · 点圆键读下一段` : `读完第 ${S.si + 1} 句 · 点词${ANAT5[S.si] ? '，或点 ✦ 看结构' : ''}`) : '停在这里 · 点词看它是谁';
      PNL.flowB.forEach(([v, b]) => b.classList.toggle('on', S.flow === v)); if (PNL.spd) { PNL.spd.kn.style.left = `${(S.rate - 0.5) * 100}%`; PNL.spd.val.textContent = `${S.rate.toFixed(2).replace(/0$/, '')}×`; }
      if (!PNL.tlW) { PNL.tlW = PNL.tl.map(({ k }) => (IS5(k) ? P5.W.words : PARA_DATA[k].words).slice(-1)[0].e); PNL.tl.forEach(({ sg }, i) => { sg.style.flexGrow = PNL.tlW[i].toFixed(2); }); }
      PNL.tl.forEach(({ sg, fl, k }) => { const on = k === CUR; sg.classList.toggle('on', on); fl.style.width = on ? `${Math.round(clamp01(OV.readT / TOTAL) * 100)}%` : '0%'; });
      PNL.hint.textContent = EXP.on ? '点一块，看它说的是谁、怎么读、什么意思；再点 ✦ 或空格，句子合回书上。' : '';
      const chunk = OV.chunk >= 0 && OV.upto != null ? CHUNKS[OV.chunk].slice(0, CHUNKS[OV.chunk].indexOf(OV.upto) + 1) : [], M = OV.marks >= 0 ? MARKS[OV.marks] : null, cls = { folk: 'fo', bal: 'ba', chopin: 'ch' };
      for (const [p, sp] of PNL.words) {
        const read = startOf(p) <= OV.readT + 0.01, ref = refOf(p);
        sp.className = ['w', read ? '' : 'unread', read && ref ? cls[ref] : '', ref && OV.sel === ref ? 'sel' : '', chunk.includes(p) ? 'now' : '', OV.tap && OV.tap.includes(p) ? 'tap' : '', M && M.un.includes(p) ? 'un' : '', M && M.bx.includes(p) ? 'bx' : ''].filter(Boolean).join(' ');
      }
      tbSync();
      if (PC.el) {          // 段落卡跟着走
        PC.el.classList.toggle('off', !S.L.pcard); PC.el.classList.toggle('min', PC.min); PNL.txt.style.display = S.L.pcard ? 'none' : '';
        PC.icon.innerHTML = playing ? ICON.pause : S.mode === 'freeze' && S.endFreeze && S.si >= SENT.length - 1 && !NEXTP[CUR] ? ICON.back : ICON.play;
        if (PC.spd) { PC.spd.kn.style.left = `${(S.rate - 0.5) * 100}%`; PC.spd.val.textContent = `${S.rate.toFixed(2).replace(/0$/, '')}×`; }
        for (const g of PC.segs) { const a = startOf(g.a), b = endOf(g.b), k = clamp01((OV.readT - a) / Math.max(0.01, b - a)); g.fl.style.width = `${Math.round(k * 100)}%`; g.sg.classList.toggle('on', S.mode !== 'idle' && sentOf(g.a) === S.si); }
        const pk = WC.live?.p, pk2 = WC.pinned?.p;
        for (const [p, sp] of PC.words) { const read = startOf(p) <= OV.readT + 0.01, ref = refOf(p); sp.className = ['w', read ? '' : 'unread', chunk.includes(p) ? 'now' : '', OV.tap && OV.tap.includes(p) ? 'tap' : '', p === pk || p === pk2 ? 'pk' : '', WC.rel && WC.rel.has(p) ? 'rel' : ''].filter(Boolean).join(' '); } PC.el.style.setProperty('--sel', WC.col || '#ffd27a');
        for (const st of PC.stars) st.el.classList.toggle('off', !(endOf(st.last) <= OV.readT + 0.05) || S.mode === 'idle');
      }
      for (const st of PNL.stars) { st.el.classList.toggle('off', !(endOf(st.last) <= OV.readT + 0.05) || S.mode === 'idle'); st.el.classList.toggle('lit', EXP.on && EXP.si === st.si); }
      for (const k in PNL.tog) PNL.tog[k].classList.toggle('on', !!S.L[k]);
      const ex = EXP.on && EXP.dTo >= 0.5; PNL.xr.classList.toggle('on', EXP.on && EXP.phase !== 'fold' && EXP.phase !== 'sink'); PNL.swB[0].classList.toggle('on', EXP.on && !ex); PNL.swB[1].classList.toggle('on', ex); PNL.cmp.classList.toggle('on', EXP.on && EXP.phase !== 'fold' && EXP.phase !== 'sink'); PNL.cmpB[0].classList.toggle('on', EXP.pro < 0.5); PNL.cmpB[1].classList.toggle('on', EXP.pro >= 0.5);
    };

    // ── 每一帧摆姿势
    const fiddlePose = (F, t, fp) => {          // 拉琴：琴架在左肩、下巴压着；左手握琴颈，右手运弓
      const H = F.H, vdir = new V3(0.5, 0.18, 0.85).normalize(), vup = new V3(-0.45, 0.88, -0.15);
      vup.addScaledVector(vdir, -vup.dot(vdir)).normalize(); const vx = new V3().crossVectors(vdir, vup).normalize();
      _m.makeBasis(vx, vdir, vup); F.violin.quaternion.setFromRotationMatrix(_m);
      const chin = new V3(0.035 * H, 0.3 * H, 0.05 * H); F.violin.position.copy(chin).addScaledVector(vdir, F.violin.userData.len * 0.5);
      F.neck.rotation.set(0.15, 0.35, -0.3); F.spine.rotation.set(0.04 + Math.sin(t * 2.2) * 0.03 * fp, 0, Math.sin(t * 2.2) * 0.04 * fp);
      reach(F, 1, chin.clone().addScaledVector(vdir, F.violin.userData.len + 0.05 * H), new V3(0.2, -1, 0.1));
      const bridge = chin.clone().addScaledVector(vdir, F.violin.userData.len * 0.25).addScaledVector(vup, 0.02 * H), bowDir = new V3().crossVectors(vup, vdir).normalize().negate();
      const frog = bridge.clone().addScaledVector(bowDir, 0.11 * H + Math.sin(t * 6.5) * 0.06 * H * fp);
      reach(F, 0, frog, new V3(-1, -0.4, -0.2));
      F.bow.position.copy(frog); F.bow.quaternion.setFromUnitVectors(new V3(0, 1, 0), bowDir.clone().negate());
    };
    const walkLegs = (P, ph, a) => { P.thigh[0].rotation.x = Math.sin(ph) * 0.45 * a; P.thigh[1].rotation.x = -Math.sin(ph) * 0.45 * a; P.shin[0].rotation.x = Math.max(0, -Math.sin(ph)) * 0.7 * a; P.shin[1].rotation.x = Math.max(0, Math.sin(ph)) * 0.7 * a; P.root.position.y = (P.baseY || 0) + Math.abs(Math.cos(ph)) * 0.006 * a; };          // 走路时一上一下（在自己站的高度上）
    const pose = (t, dt) => {
      const F = OBJ.fiddler, Cp = OBJ.couple, Mn = OBJ.man, Wm = OBJ.woman, Ch = OBJ.chopin;
      OBJ.fiddle = damp(OBJ.fiddle, OBJ.fiddleTo, 2, dt); OBJ.spin = damp(OBJ.spin, OBJ.spinTo, 1.4, dt); OBJ.lean = damp(OBJ.lean, OBJ.leanTo, 2, dt); OBJ.clap = damp(OBJ.clap, OBJ.clapTo, 2.5, dt); OBJ.pl = damp(OBJ.pl, OBJ.plTo, 2, dt); OBJ.glow = damp(OBJ.glow, OBJ.glowTo, 1.5, dt);
      // 拉琴的人：先走进来，到了位置转身、架起琴拉
      if (F.walk) { F.walk.t += dt / 1.4; const k = clamp01(F.walk.t), e = ease(k); F.root.position.lerpVectors(F.walk.from, F.home, e); const dir = F.home.clone().sub(F.walk.from); F.root.rotation.y = k < 1 ? Math.atan2(dir.x, dir.z) : F.root.rotation.y + (0.6 - F.root.rotation.y) * Math.min(1, dt * 4); walkLegs(F, t * 9, k < 1 ? 1 : 0); if (k >= 1 && !F.walk.done) { F.walk.done = true; OBJ.fiddleTo = S.si === 0 && S.bi < 9 ? 1 : OBJ.fiddleTo; } }
      fiddlePose(F, t, OBJ.fiddle);
      if (F.walk && F.walk.t < 1) { reach(F, 0, new V3(-0.09 * F.H, 0.06 * F.H, 0.03 * F.H + Math.sin(t * 9) * 0.04 * F.H), new V3(-1, 0, 0)); }
      else { F.root.position.y = Math.abs(Math.sin(t * 3.25)) * 0.003 * OBJ.fiddle; F.thigh[0].rotation.x = -Math.max(0, Math.sin(t * 3.25)) * 0.12 * OBJ.fiddle; F.shin[0].rotation.x = Math.max(0, Math.sin(t * 3.25)) * 0.2 * OBJ.fiddle; }
      // 一对跳舞的人：从右边转着进来；近的两只手在头顶握着，绕着转；裙子转得越快张得越开
      if (OBJ.cpIn >= 0 && OBJ.cpIn < 1) { OBJ.cpIn = Math.min(1, OBJ.cpIn + dt / 1.8); Cp.position.lerpVectors(new V3(0.46, 0, 0.1), OBJ.cpHome, ease(OBJ.cpIn)); }
      const sp = OBJ.spin; OBJ.ang += dt * 2.5 * sp; Cp.rotation.y = OBJ.ang;
      const ph = t * 6.4;
      for (const [P, o] of [[Mn, 0], [Wm, 0.5]]) {
        P.root.position.y = Math.abs(Math.sin(ph + o)) * 0.014 * sp;
        P.thigh[0].rotation.x = Math.sin(ph + o) * 0.4 * sp; P.thigh[1].rotation.x = -Math.sin(ph + o) * 0.4 * sp;
        P.shin[0].rotation.x = Math.max(0, -Math.sin(ph + o)) * 0.6 * sp; P.shin[1].rotation.x = Math.max(0, Math.sin(ph + o)) * 0.6 * sp;
        P.spine.rotation.set(-0.05 * sp, 0, Math.sin(ph * 0.5 + o) * 0.05 * sp); P.neck.rotation.set(-0.1 * sp, 0, 0);
      }
      Cp.updateMatrixWorld(true);
      const meet = Cp.localToWorld(new V3(0.01, 0.4 + Math.sin(ph) * 0.004, -0.045 * (1 + 0.2 * sp)));
      reach(Mn, 1, toLocal(Mn.spine, meet), new V3(0.8, -0.6, 0)); reach(Wm, 0, toLocal(Wm.spine, meet), new V3(-0.8, -0.6, 0));
      reach(Mn, 0, new V3(-0.075 * Mn.H, 0.03 * Mn.H, 0.0), new V3(-1, 0, -0.4));
      reach(Wm, 1, new V3(0.26 * Wm.H, 0.2 * Wm.H + Math.sin(ph * 0.5) * 0.02 * Wm.H, 0.05 * Wm.H), new V3(0.2, -1, -0.5));
      Wm.skirt.scale.set(1 + 0.22 * sp, 1 - 0.1 * sp, 1 + 0.22 * sp); Wm.skirt.rotation.y = -sp * 0.25;
      Wm.braid.rotation.x = 0.15 + 0.75 * sp; Mn.sash.rotation.x = 0.1 + 0.9 * sp;
      // 别的两种音乐：宫廷提琴手慢慢拉，沙龙歌手双手捧着谱
      if (OBJ.altA.root.visible) { fiddlePose(OBJ.altA, t * 0.8 + 1.3, 0.7); const B = OBJ.altB; B.spine.rotation.set(-0.04, 0, Math.sin(t * 1.4) * 0.03); B.neck.rotation.set(-0.15, 0, 0); for (const k of [0, 1]) reach(B, k, new V3((k ? 1 : -1) * 0.03 * B.H, 0.2 * B.H, 0.13 * B.H), new V3(k ? 1 : -1, -1, 0)); }
      // 阳台上的人：从落地窗里走出来，扶着栏杆往跳舞的人那里看（乐手升起来以后抬头看）；最后直起身鼓掌
      const stageHead = OBJ.FG.localToWorld(new V3(0, 0.34, 0));
      for (const [i, P] of OBJ.nobles.entries()) {
        if (P.stepT < 1 && P.root.visible) { P.stepT = Math.min(1, P.stepT + dt / 0.8); const k = clamp01(P.stepT); P.root.position.z = 0.07 + (OBJ.man0.front - 0.12) * ease(k); walkLegs(P, t * 8, k > 0 && k < 1 ? 0.8 : 0); }
        else P.root.position.y = P.baseY + BY.bal;
        const ln = OBJ.lean * (1 - OBJ.clap);
        P.spine.rotation.set(0.32 * ln, 0, 0);
        P.root.updateMatrixWorld(true);
        const eye = wpos(P.head), d = stageHead.clone().sub(eye), pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
        const loc = toLocal(P.root, stageHead), yaw = Math.atan2(loc.x, loc.z);
        P.neck.rotation.set(THREE.MathUtils.clamp(-pitch - 0.32 * ln, -0.7, 0.9) * Math.min(1, OBJ.lean + OBJ.clap + 0.3), yaw * 0.6, 0);
        if (OBJ.clap > 0.02) { const c = Math.sin(t * 9 + i) * 0.5 + 0.5; for (const k of [0, 1]) reach(P, k, new V3((k ? 1 : -1) * (0.012 + c * 0.03) * P.H, 0.25 * P.H, 0.16 * P.H), new V3(k ? 1 : -1, -1, 0)); }
        else for (const k of [0, 1]) { const r = toLocal(P.spine, OBJ.man0.g.localToWorld(new V3(P.rail.x + (k ? 0.03 : -0.03), P.rail.y, P.rail.z))); reach(P, k, r.lerp(new V3((k ? 1 : -1) * 0.07 * P.H, 0.05 * P.H, 0.02 * P.H), 1 - ln * clamp01(P.stepT)), new V3(k ? 1 : -1, -1, -0.3)); }
      }
      // 肖邦：坐着弹，身子跟着乐句前后起伏
      const pl = OBJ.pl;
      Ch.spine.rotation.set(0.14 + Math.sin(t * 1.7) * 0.06 * pl, 0, Math.sin(t * 0.9) * 0.03 * pl); Ch.neck.rotation.set(0.25 + Math.sin(t * 1.7 + 0.7) * 0.08 * pl, 0, 0);
      OBJ.pg.updateMatrixWorld(true);
      for (const k of [0, 1]) { const kp = OBJ.keyLocal[1 - k].clone(); kp.x += Math.sin(t * 2.1 + k * 2) * 0.02 * pl; kp.y += Math.max(0, Math.sin(t * 11 + k * 1.3)) * 0.006 * pl; reach(Ch, k, toLocal(Ch.spine, OBJ.pg.localToWorld(kp)), new V3(k ? 1 : -1, -0.6, -0.3)); }
    };

    return {
      group: root, card: false, place: 'spread', scale: 1.15,
      size: { w: 0.5, d: 0.34, h: 0.1 },
      view: { elev: 48, azim: 0, lookY: 0.15, margin: 1.0, frameMargin: 1.0 },          // 取景留边小一点：整个画面大一点
      mount(u) { buildPanel(u); buildBar(u); },
      pointer: {
        down(ray) { LASTCAM = ray.camera || LASTCAM; if (!ready) return false;
          if (!EXP.on && S.L.wcard && isReading()) { const e = entPick(ray), i = e ? entWord(e.k) : null; if (i != null) { if (S.mode === 'play') pause(); tapPiece(i); return true; } }
          if (!EXP.on && isReading() && stageHit(ray)) { if (OV.tap || OV.sel) clearTap(); return true; }          // 点在小剧场的东西上：不再穿过去点到背后书页上的字
          else if (!EXP.on && S.L.wcard) { const E = ENTS(), cand = []; for (const k in E) for (const r of E[k]) if (shown(r)) r.traverse((o) => { if (o.isMesh && !o.userData.lbwHull && o.visible) cand.push([o, k]); }); const hits = ray.intersectObjects(cand.map((c) => c[0]), false); if (hits.length) { const k = cand.find((c) => c[0] === hits[0].object)[1], ws = wordsOfEnt(k).filter((i) => startOf(i) <= Math.max(OV.readT, 0) + 0.02); const i = ws.find((q) => ['noun', 'pron'].includes(wordOf(q)?.pos)) ?? ws[0]; if (i != null) { if (S.mode === 'play') pause(); tapPiece(i); return true; } } }          // 点画面里的东西：选中说它的那个词
          if (S.mode !== 'freeze') return false; const h = hitTest(ray); if (EXP.on) { if (h?.exp) { expTap(h.exp); return true; } if (EXP.sel) expTap(EXP.sel); return false; } if (!h) { if (OV.tap || OV.sel) clearTap(); return false; } if (h.star != null) expOpen(h.star); else if (h.info) say(INFO.span); else if (h.piece != null) tapPiece(h.piece); else tapActor(h.actor); return true; },
        move(ray) {
          const c = document.getElementById('c'); if (!c) return false;
          const h = ready && S.mode === 'freeze' ? hitTest(ray) : null, on = !!h || (ready && isReading() && S.L.wcard && (() => { const now = performance.now(); if (now - (S.pkT || 0) > 120) { S.pkT = now; const e = entPick(ray); S.pkOn = !!(e && entWord(e.k) != null); } return S.pkOn; })());
          if (on !== S.hover) { c.style.cursor = on ? 'help' : ''; S.hover = on; }          // 能点的地方只换个光标，不浮提示纸条（作者：鼠标移入的提示最 low）
          return false;
        },
      },
      dispose() { perfRestore(); PINS.el?.remove(); hlClear(); if (SND.rain) SND.rain.stop(); SND.ctx?.close?.(); if (TB.popClose) removeEventListener('pointerdown', TB.popClose); PNL.style?.remove(); TB.el?.remove(); TB.ex?.remove(); TB.pop?.remove(); PC.el?.remove(); WC.box?.remove(); wcClose(false); wcClose(true); removeEventListener('resize', pcPlace); dead = true; if (STY.ws) STY.ws.dispose(); removeEventListener('keydown', onKey, true); audio.pause(); audio.src = ''; wa.pause(); for (const u of BLOB_OK.values()) URL.revokeObjectURL(u); spot.dispose?.(); candle.dispose?.(); const c = document.getElementById('c'); if (c && S.hover) c.style.cursor = ''; },
      update(dtReal) {
        if (dead) return; SELF = this;
        if (!ready) { const b = bk(), A = globalThis.__lb?.live?.active; if (!b || !A?.to || A.inst?.group !== root) return; S1 = A.s; ORIGIN.copy(A.to); Wd.scale.setScalar(1 / S1); build(); ready = true; setPara(START, false); setStyle('mist'); warmAll(); setFrame('all', DIR.open); prewarm?.(); }          // 按活页最后摆好的位置和缩放算（打开时它正从书上的那一处飞过来、放大，不能用当时的世界坐标）
        S.ts = damp(S.ts, S.tsTo, S.tsTo < S.ts ? 2.4 : 4, dtReal); const dt = dtReal * S.ts; S.t += dt; const t = S.t;
        const dtW = S.mode === 'freeze' ? dtReal : dt; faceTick(dtReal); relTick(dtReal); rainSync(); if (!FF) perfTick(dtReal); if (!FF && PC.el && (PC.n = (PC.n || 0) + 1) % 20 === 0) pcPlace(); if (!FF && S.mode === 'play' && PC.n % 6 === 0) tbSync(); if (!FF && PC.n % 3 === 0) pinsSync();          // 停下来以后点出来的变化（变灰、圆台、波）照常走
        // 读到哪
        if (S.mode === 'play') {
          if (fake && !fake.paused) fake.t += dtReal * S.rate;
          if (fake && fake.lead && fake.t >= 0) { fake = null; audUse(); try { audio.currentTime = 0; } catch {} audio.play().catch(() => { fake = { t: 0 }; }); }
          const tt = tNow(), ws = WORDS.words; let wi = -1; for (let i = 0; i < ws.length; i++) if (tt >= ws[i].s - 0.02) wi = i;
          S.wi = wi; OV.readT = Math.max(OV.readT, tt);
          let cur = null; for (const p of ORDER) if (startOf(p) <= tt + 0.02) cur = p;
          if (cur != null) { OV.upto = cur; OV.chunk = CHUNKS.findIndex((Cc) => Cc.includes(cur)); }
          for (const k in REFS) REFS[k].spans.forEach((sp, j) => { const id = k + j; if (!S.pulsed.has(id) && startOf(sp[0]) <= tt + 0.02) { S.pulsed.add(id); if (S.L.ring) pulseRing(k); if (S.L.light) rimOn(k, 0.9, true); } });          // 说到谁：他自己亮一下（结构光），脚下的光圈亮一下（光圈）
          while (S.bi < BEATS.length && wi >= BEATS[S.bi].at) { BEATS[S.bi].run(); S.bi++; }
          const [, endW] = SENT[S.si]; if (wi >= endW && tt >= ws[endW].e + 0.15) { const last = S.si >= SENT.length - 1; if (last && !FF) markRead(CUR); if (FF) { if (!last) S.si++; } else if (S.stopSi === S.si) { S.stopSi = -1; freeze(); } else if (S.flow === 'sent' || (last && (S.flow === 'para' || !NEXTP[CUR]))) freeze(); else if (!last) S.si++; else if (!S.contT) S.contT = now() + 0.9; }          // 逐句 / 逐段 / 连续：连续时一段读完，停一口气接着读下一段
          if (!FF && S.stopT && tt >= S.stopT) { S.stopT = 0; stopAt(false); S.endFreeze = false; snap(); syncOverlay(); setBtn(); }
          if (!FF && S.contT && now() >= S.contT) { S.contT = 0; const nx = NEXTP[CUR]; if (nx) { setPara(nx); play(); } }
        } else if (S.sayEnd && !fake && audio.currentTime >= S.sayEnd) { audio.pause(); S.sayEnd = 0; }
        if (!FF) syncOverlay();
        // 地面铺开、换成地板；影子
        if (G.growTo === 0 && G.grow > 0.01) { G.holdT = (G.holdT || 0) + dt; OBJ.ground.position.y = -0.002; if (floorsUp(null) === 1) G.grow = 0; else if (G.holdT > 0.9) G.grow = damp(G.grow, 0, 1.6, dt); } else { G.holdT = 0; OBJ.ground.position.y = 0; G.grow = damp(G.grow, G.growTo, 1.6, dt); } G.floor = damp(G.floor, G.floorTo, 1.1, dt); GU.uGrow.value = G.grow; GU.uFloor.value = G.floor;
        TH.position.y = FLOAT;          // 小剧场不再上下浮动
        if (blob) blob.material.opacity = damp(blob.material.opacity, (blob.userData.to || 0) * clamp01(G.grow / R), 2, dt);
        // 布景片：从地里长出来、沉回去
        for (const P of PIECES) {
          if (P.fl === undefined && P.g.visible) splitFlats(P);
          if (P.delay > 0) P.delay -= dt; else P.t = P.to > P.t ? Math.min(P.to, P.t + dt / 1.1) : Math.max(P.to, P.t - dt / 0.7);
          const s = P.s || 1, kw = P.fl ? clamp01((P.t - 0.3) / 0.7) : clamp01(P.t), k = P.to > 0.5 ? back(kw) : ease(kw); P.g.scale.set(s, Math.max(0.001, k * s), s); if (P.to === 0 && P.t <= 0) P.g.visible = false;
          if (!P.fl) continue;
          if (P.to > 0) { P.hold = false; if (P.delay <= 0) P.fr = Math.max(P.fr, clamp01(P.t / 0.5)); }
          else if (P.hold) { P.holdT += dt; const c = floorsUp(P); if (c === 1) { P.hold = false; P.fr = 0; } else if (c === 2) P.hold = false; else if (P.holdT > 1.3 && !PIECES.some((Q) => Q !== P && Q !== OBJ.piano && Q.fl !== null && Q.to > 0)) P.hold = false; }          // 新地面铺满了：旧的在底下直接收掉；一直没有新地面：自己缩回去
          else P.fr = Math.max(0, P.fr - dt / 0.45);
          const f = Math.max(0.001, P.to > 0 ? 1 - (1 - P.fr) ** 3 : ease(P.fr)); P.fl.visible = P.fr > 0.001; P.fl.position.set(P.g.position.x, P.g.position.y + (P.lay || 0), P.g.position.z); P.fl.quaternion.copy(P.g.quaternion); P.fl.scale.set(s * f, P.to > 0 ? s : s * Math.max(0.001, f), s * f);
        }
        OBJ.roof = damp(OBJ.roof ?? 1, OBJ.roofTo ?? 1, 2, dt); OBJ.man0.roof.scale.y = Math.max(0.001, OBJ.roof); OBJ.man0.roof.visible = OBJ.roof > 0.01;
        OBJ.chand = damp(OBJ.chand, OBJ.chandTo, 1.4, dt); OBJ.chand0.visible = OBJ.chand > 0.01; OBJ.chand0.position.y = 0.95 - OBJ.chand * 0.36;
        // 点出来的动作慢放（残影）、原因的重放
        if (REPLAY.kind === 'lean') { REPLAY.t += dtReal / 1.8; const k = clamp01(REPLAY.t); OBJ.lean = OBJ.leanTo = REPLAY.from + (REPLAY.to - REPLAY.from) * ease(k); while (REPLAY.snaps.length && k >= REPLAY.snaps[0]) { const a = 0.14 + (0.8 - REPLAY.snaps[0]) * 0.0 + 0.1 * (3 - REPLAY.snaps.length); REPLAY.snaps.shift(); if (S.L.light) for (const P of OBJ.nobles) snapGhost(P, a); } if (k >= 1) REPLAY.kind = null; }
        if (REPLAY.kind === 'cause') { REPLAY.t += dtReal; if (!REPLAY.fired && REPLAY.t > 0.55) { REPLAY.fired = true; WAVE.t = 0; WAVE.hit = false; } if (REPLAY.t > 3) REPLAY.kind = null; }
        OBJ.dais = damp(OBJ.dais, OBJ.daisTo, REPLAY.kind === 'cause' && !REPLAY.fired ? 6 : 1.2, dtW); OBJ.dcol.scale.y = Math.max(0.001, OBJ.dais); OBJ.dcol.position.y = 0; OBJ.drim.position.y = OBJ.dais + 0.002;
        for (const k in BUMP) { if (BUMP[k] >= 0) { BUMP[k] += dtReal / 0.7; BY[k] = Math.sin(clamp01(BUMP[k]) * Math.PI) * 0.03; if (BUMP[k] >= 1) { BUMP[k] = -1; BY[k] = 0; } } }
        OBJ.FG.position.y = OBJ.dais + BY.folk; OBJ.piano.g.position.y = BY.chopin;
        if (TMP_ST.shrink) OBJ.FG.scale.setScalar(damp(OBJ.FG.scale.x, 0.9, 3, dtReal)); else OBJ.FG.scale.setScalar(damp(OBJ.FG.scale.x, 1, 3, dtReal));
        Wd.updateAll();
        pose(t, dt); sxUpdate(t, dt, dtReal); styleUpdate();
        // 天色：整座小剧场的颜色一起带过去；主角本色，配角退暗；被看低的灰下去
        MOOD.lerp(MOOD_TO, Math.min(1, dt * 1.6));
        HL.sel = damp(HL.sel ?? 0, HL.selTo ?? 0, 5, dtReal); { const mist = STY.mode === 'mist', dk = 1 - 0.42 * HL.sel, skyOn = mist && SKY.on, MX = skyOn ? ONE3 : MOOD; { const T = SKYS[moodKey] || SKYS.day; SKY.fT.setRGB(...T[0]); SKY.bT.setRGB(...T[1]); const a = Math.min(1, (FF ? 1e3 : dtReal) * (SKY.rate || 0.45)); SKY.f.lerp(SKY.fT, a); SKY.b.lerp(SKY.bT, a); SKY.far += (T[2] - SKY.far) * a; const U = STY.ws && STY.ws.uniforms; if (U && U.lbwSkyF) { { const F = skyOn ? SKY.f : ONE3, B = skyOn ? SKY.b : ONE3; U.lbwSkyF.value.set(F.r, F.g, F.b); U.lbwSkyB.value.set(B.r, B.g, B.b); } } FARX.copy(FARC).lerp(FARN, skyOn ? SKY.far : 0); for (const m of WASH) m.color.copy(skyOn ? SKY.b : ONE3); } for (const m of ENV) { m.color.copy(m.userData.base).multiply(MX); if (mist) m.color.multiply(MISTTINT); if (m.userData.far) m.color.lerp(FARX, mist ? 0.42 + 0.3 * (skyOn ? SKY.far : 0) : 0.25); if (dk < 0.999) m.color.multiplyScalar(dk); } }
        for (const k in ACT) { const A = ACT[k]; A.dim = damp(A.dim, A.dimTo, 2.5, dtReal); A.grey = damp(A.grey, A.greyTo, 1.4, dtW); for (const m of A.mats) { m.color.copy(m.userData.base); if (A.grey > 0.002) { const l = m.color.r * 0.3 + m.color.g * 0.59 + m.color.b * 0.11; m.color.lerp(TMP.setRGB(l, l, l), A.grey * 0.85).lerp(GREY, A.grey * 0.15); } if (A.dim > 0.002) { const l = m.color.r * 0.3 + m.color.g * 0.59 + m.color.b * 0.11; m.color.lerp(TMP.setRGB(l, l, l), A.dim * 0.55); if (k === 'alt') m.color.lerp(PAPER, A.dim * 0.6); else m.color.multiplyScalar(1 - A.dim * 0.3); } m.color.multiply(STY.mode === 'mist' && SKY.on ? ONE3 : MOOD); } }          // 别的音乐退远：淡进纸色里（不是变暗）
        for (const m of ACT.folk.mats) m.emissive.setRGB(1, 0.78, 0.42).multiplyScalar(OBJ.glow * 0.08);
        const night = moodKey === 'dusk' ? 1 : moodKey === 'day' ? 0 : 0.6; for (const m of OBJ.wins) m.emissiveIntensity = damp(m.emissiveIntensity, night * 0.9, 1.5, dt);
        const cand = OBJ.chand; for (const f of OBJ.flames) f.material.opacity = cand; OBJ.chand0.updateMatrixWorld(true); candle.position.copy(Wd.worldToLocal(OBJ.chand0.localToWorld(new V3(0, 0.02, 0)))); candle.intensity = cand * 0.9 * (0.95 + Math.sin(t * 13) * 0.05);
        // 结构光：轮廓光
        for (const k in RIM) { const r = RIM[k]; r.k = damp(r.k, S.L.light ? r.to : 0, 3, dtReal); let p = 0; if (r.pulse >= 0) { r.pulse += dtReal / 1.3; p = r.pulse < 1 ? Math.sin(r.pulse * Math.PI) * r.peak : 0; if (r.pulse >= 1) r.pulse = -1; } r.U.uRimK.value = Math.max(r.k, S.L.light ? p : 0) * (k === 'folk' ? 0.45 : 1.5); }          // 说到音乐：亮的主要是那股旋律，乐手只淡淡一圈
        // 结构光：目光
        if (GZ.until && now() > GZ.until) { GZ.to = 0; GZ.until = 0; }
        GZ.a = damp(GZ.a, S.L.light ? GZ.to : 0, 2.5, dtReal); gaze.visible = GZ.a > 0.01 && OBJ.man0.g.visible; if (gaze.visible) { placeGaze(); gazeMat.uniforms.uA.value = GZ.a; gazeMat.uniforms.uT.value += dtReal; }
        // 残影：慢放完停一会儿，慢慢淡掉
        for (let i = GHOSTS.length - 1; i >= 0; i--) { const g = GHOSTS[i]; g.age += dtReal; if (g.age > 2.4) g.out = true; if (g.out) { g.a -= dtReal * 0.5; g.mat.opacity = Math.max(0, g.a); if (g.a <= 0) { g.g.parent?.remove(g.g); g.mat.dispose(); GHOSTS.splice(i, 1); } } }
        // 光圈
        for (const k in RINGS) { const Rg = RINGS[k]; Rg.hold = damp(Rg.hold, S.L.ring ? Rg.holdTo : 0, 3, dtReal); let p = 0; if (Rg.pulse >= 0) { Rg.pulse += dtReal / 1.4; p = Rg.pulse < 1 ? Math.sin(Rg.pulse * Math.PI) : 0; if (Rg.pulse >= 1) Rg.pulse = -1; } Rg.m.material.opacity = Math.max(Rg.hold * 0.8, S.L.ring ? p * 0.9 : 0); Rg.m.scale.setScalar(Rg.r * 2 * (1 + p * 0.08)); }
        // caused：钢琴推出去的一圈波，碰到乐手就把他们托起来
        if (WAVE.t >= 0) { WAVE.t = Math.min(1, WAVE.t + dtW / 1.1); const r = 0.1 + WAVE.t * 0.9; WAVE.m.scale.setScalar(r * 2); WAVE.m.material.opacity = (1 - WAVE.t) * 0.85; if (!WAVE.hit && r >= Math.hypot(OBJ.piano.g.position.x - OBJ.FG.position.x, OBJ.piano.g.position.z - OBJ.FG.position.z) - 0.05) { WAVE.hit = true; lift(); if (S.L.light) { rimOn('folk', 1, true); bump('folk'); } } if (WAVE.t >= 1) { WAVE.t = -1; WAVE.m.material.opacity = 0; } }
        // 追光
        const tgt = typeof SP.follow === 'function' ? SP.follow() : SP.follow === 'folk' ? Wd.worldToLocal(OBJ.FG.localToWorld(new V3(0, 0.2, 0))) : SP.follow === 'bal' ? Wd.worldToLocal(OBJ.man0.g.localToWorld(new V3(0, OBJ.man0.BY + 0.2, 0.1))) : SP.follow === 'chopin' ? Wd.worldToLocal(OBJ.piano.g.localToWorld(new V3(0, 0.18, 0))) : SP.follow === 'both' ? Wd.worldToLocal(OBJ.piano.g.localToWorld(new V3(0, 0.15, 0))).lerp(Wd.worldToLocal(OBJ.FG.localToWorld(new V3(0, 0.15, 0))), 0.5) : null;
        if (tgt) { if (SP.at.lengthSq() === 0) SP.at.copy(tgt); SP.at.lerp(tgt, Math.min(1, dtReal * 2.4)); }
        SP.I = damp(SP.I, SP.Ito, 2.2, dtReal); SP.ang = damp(SP.ang, SP.angTo, 2.2, dtReal);
        spot.target.position.copy(SP.at); spot.position.copy(SP.at).add(SP.off); spot.intensity = SP.I; spot.angle = SP.ang;
        // 英文：发光的字顺着意思走，飞过时留下光点；到了就停在那里（点出来的）或者过一会儿淡掉（读的时候自己出来的）
        for (let i = GW.length - 1; i >= 0; i--) {
          const g = GW[i]; g.t += dtReal;
          if (g.t < 0) { g.s.visible = false; continue; }
          const k = clamp01(g.t / g.dur), e = 1 - Math.pow(1 - k, 3);
          g.s.position.copy(g.path ? g.path.getPointAt(e) : g.at); if (g.sway) g.s.position.x += Math.sin(g.t * 2.6 + g.ph) * g.sway * (1 - k);
          if (g.col1) g.s.material.color.copy(g.col0).lerp(g.col1, clamp01((k - 0.35) / 0.65));
          if (k >= 1 && g.onArrive) { const f = g.onArrive; g.onArrive = null; TAPPING = g.tap; f(); TAPPING = false; }
          if (!g.out && g.t > g.dur + g.hold) g.out = true;
          g.a = g.out ? g.a - dtReal * 1.8 : Math.min(1, g.a + dtReal * 3.5);
          g.s.material.opacity = Math.max(0, g.a); g.s.visible = g.a > 0.005 && (S.L.words || g.tap);
          if (g.s.visible && k < 1) emit(g.s.position, g.s.material.color, g.dust ? 2 : 1, g.dust);
          if (g.dust && g.s.visible && k >= 1 && Math.random() < 0.3) emit(g.s.position, g.s.material.color, 1, true);
          if (g.out && g.a <= 0) { TH.remove(g.s); g.s.material.dispose(); GW.splice(i, 1); }
        }
        if (INFO.s) { if (INFO.delay > 0) INFO.delay -= dtReal; else { INFO.a = INFO.out ? INFO.a - dtReal * 2 : Math.min(1, INFO.a + dtReal * 2.5); } INFO.s.material.opacity = Math.max(0, INFO.a); INFO.s.visible = INFO.a > 0.005; if (INFO.out && INFO.a <= 0) { TH.remove(INFO.s); INFO.s.material.dispose(); INFO.s = null; } }
        { const cam = globalThis.__lb?.stage?.camera; if (cam) pMat.uniforms.uScale.value = (innerHeight * Math.min(2, devicePixelRatio || 1) * 0.5) / Math.tan((cam.fov * Math.PI) / 360); }
        let live = 0;
        for (let i = 0; i < PN; i++) { if (pAge[i] >= pLife[i]) { pA[i] = 0; continue; } live++; pAge[i] += dtReal; const a = 1 - pAge[i] / pLife[i]; pA[i] = a * a * 0.9; pPos[i * 3] += pV[i * 3] * dtReal; pPos[i * 3 + 1] += pV[i * 3 + 1] * dtReal; pPos[i * 3 + 2] += pV[i * 3 + 2] * dtReal; pV[i * 3] *= 0.97; pV[i * 3 + 2] *= 0.97; }
        expUpdate(dtReal); melUpdate(dtReal, dt);
        if (live || parts.userData.live) { pGeo.attributes.position.needsUpdate = true; pGeo.attributes.aA.needsUpdate = true; pGeo.attributes.aS.needsUpdate = true; pGeo.attributes.aC.needsUpdate = true; } parts.userData.live = live;
      },
      debug: {
        get S() { return S; },
        get at() { return { mode: S.mode, si: S.si, wi: S.wi }; },
        play, freeze, resume, pause, flow: (v) => { S.flow = v; panelSync(); },
        tap: (p) => tapPiece(p), tapActor: (k) => tapActor(k), clearTap, readAll: () => { for (let i = 1; i <= NP; i++) markRead('p' + i); },
        get MEL() { return MEL; }, get perf() { return { lvl: PERF.lvl, pr: PERF.R?.getPixelRatio(), ema: +(PERF.ema * 1000).toFixed(1) }; },
        get G() { return { grow: G.grow, growTo: G.growTo, y: OBJ.ground.position.y, vis: OBJ.ground.visible, up: PIECES.filter((P) => P.to > 0).length, fl: PIECES.map((P, i) => P.fl ? i + ':' + P.area.toFixed(2) + ':' + P.to : '').filter(Boolean).join(' '), par: OBJ.ground.parent === TH, inTH: OBJ.ground.parent?.type, ru: GU.uGrow.value, fls: PIECES.filter((P) => P.fl).length, sc: OBJ.ground.scale.x, mat: OBJ.ground.material === groundMat }; },
        para: (k) => setPara(k),
        ents: () => ENTS(), seek: (t) => seekTo(t, 'stop'), mood: (k) => mood(k), fx: { inkLine, pageBase, sky: (v) => { SKY.on = !!v; }, restyle: () => { if (STY.ws) STY.ws.apply(TH); }, glowPool, glowHalo, figure, poseSet, poseTick, exprTo, get PX() { return PX; }, get TH() { return TH; } }, get total() { return TOTAL; },          // 检查脚本用：这一课的东西、拨到第几秒
        style: (m) => setStyle(m),
        exp: { open: (si) => expOpen(si), step: (d) => expStep(d), close: () => expClose(), tap: (id) => expTap(expBy(id)), set: (v) => expSet(v) },
        layer: (key, on) => { S.L[key] = on; layerSync(); },
        qa: [
          { name: '打开', run: () => { S.flow = 'para'; }, wait: 2 },
          { name: '读第 1 段', run: () => { setPara('p1'); play(); }, wait: 6 },
          { name: '暂停、点第一个词', run: () => { pause(); tapPiece(0); }, wait: 2 },
          { name: '读最后一段', run: () => { clearTap(); setPara(PKEYS[PKEYS.length - 1]); play(); }, wait: 6 },
        ],
      },
    };
  },
};

// clipfix1
