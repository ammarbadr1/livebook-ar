// How to Make a Better Conversation（怎样聊得更好） · 用通用阅读引擎生成（tools/reading/make_lesson.py），场景和数据在 tools/reading/lessons/u8talk/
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

const AUD = '/audio/yingyu-8s/u8talk/local/';
const audioUrl = (name) => fileUrl(AUD + name);
const LESSON = {"id": "u8talk", "short": "How to Make a Better Conversation", "sub": "Tips for better conversations · Unit 8 Section B", "ex": "课本 1c、1d · 读后练习"};          // <<LESSON>>
let WORDS = {"page": 74, "words": [{"w": "Polish", "b": [188, 1402, 276, 1448], "s": 0.0, "e": 0.96}, {"w": "folk", "b": [288, 1402, 345, 1448], "s": 0.96, "e": 1.24}, {"w": "music", "b": [357, 1402, 441, 1448], "s": 1.24, "e": 1.64}, {"w": "was", "b": [453, 1402, 508, 1448], "s": 1.64, "e": 2.02}, {"w": "a", "b": [520, 1402, 536, 1448], "s": 2.02, "e": 2.12}, {"w": "kind", "b": [548, 1402, 610, 1448], "s": 2.12, "e": 2.32}, {"w": "of", "b": [622, 1402, 652, 1448], "s": 2.32, "e": 2.46}, {"w": "music", "b": [664, 1402, 748, 1448], "s": 2.46, "e": 2.74}, {"w": "that", "b": [760, 1402, 813, 1448], "s": 2.74, "e": 3.06}, {"w": "some", "b": [825, 1402, 899, 1448], "s": 3.06, "e": 3.38}, {"w": "people", "b": [911, 1402, 1005, 1448], "s": 3.38, "e": 3.72}, {"w": "looked", "b": [1017, 1402, 1113, 1448], "s": 3.72, "e": 4.0}, {"w": "down", "b": [1125, 1402, 1203, 1448], "s": 4.0, "e": 4.22}, {"w": "on", "b": [1215, 1402, 1250, 1448], "s": 4.22, "e": 4.46}, {"w": "at", "b": [188, 1446, 214, 1492], "s": 4.46, "e": 4.58}, {"w": "the", "b": [227, 1446, 272, 1492], "s": 4.58, "e": 4.66}, {"w": "time—it", "b": [285, 1446, 406, 1492], "s": 4.66, "e": 5.82}, {"w": "was", "b": [419, 1446, 475, 1492], "s": 5.82, "e": 5.96}, {"w": "seen", "b": [489, 1446, 553, 1492], "s": 5.96, "e": 6.26}, {"w": "as", "b": [566, 1446, 596, 1492], "s": 6.26, "e": 6.52}, {"w": "too", "b": [610, 1446, 656, 1492], "s": 6.52, "e": 6.8}, {"w": "simple", "b": [669, 1446, 766, 1492], "s": 6.8, "e": 7.36}, {"w": "and", "b": [780, 1446, 831, 1492], "s": 7.36, "e": 7.68}, {"w": "common.", "b": [845, 1446, 980, 1492], "s": 7.68, "e": 8.04}, {"w": "But", "b": [994, 1446, 1046, 1492], "s": 8.3, "e": 8.86}, {"w": "it", "b": [1059, 1446, 1079, 1492], "s": 8.86, "e": 8.96}, {"w": "became", "b": [1093, 1446, 1203, 1492], "s": 8.96, "e": 9.26}, {"w": "an", "b": [1216, 1446, 1250, 1492], "s": 9.26, "e": 9.48}, {"w": "important", "b": [188, 1491, 327, 1537], "s": 9.48, "e": 9.94}, {"w": "characteristic", "b": [339, 1491, 530, 1537], "s": 9.94, "e": 10.84}, {"w": "of", "b": [542, 1491, 571, 1537], "s": 10.84, "e": 11.42}, {"w": "Chopin’s", "b": [584, 1491, 712, 1537], "s": 11.42, "e": 11.98}, {"w": "music.", "b": [725, 1491, 819, 1537], "s": 11.98, "e": 12.42}, {"w": "His", "b": [831, 1491, 880, 1537], "s": 12.78, "e": 13.3}, {"w": "use", "b": [892, 1491, 940, 1537], "s": 13.3, "e": 13.54}, {"w": "of", "b": [952, 1491, 981, 1537], "s": 13.54, "e": 13.72}, {"w": "Polish", "b": [994, 1491, 1083, 1537], "s": 13.72, "e": 14.1}, {"w": "folk", "b": [1095, 1491, 1152, 1537], "s": 14.1, "e": 14.44}, {"w": "music", "b": [1165, 1491, 1249, 1537], "s": 14.44, "e": 14.86}, {"w": "caused", "b": [188, 1535, 283, 1581], "s": 14.86, "e": 15.4}, {"w": "people", "b": [291, 1535, 384, 1581], "s": 15.4, "e": 15.76}, {"w": "to", "b": [393, 1535, 420, 1581], "s": 15.76, "e": 15.94}, {"w": "see", "b": [428, 1535, 473, 1581], "s": 15.94, "e": 16.16}, {"w": "it", "b": [481, 1535, 501, 1581], "s": 16.16, "e": 16.34}, {"w": "as", "b": [509, 1535, 538, 1581], "s": 16.34, "e": 16.64}, {"w": "a", "b": [547, 1535, 563, 1581], "s": 16.64, "e": 16.74}, {"w": "valuable", "b": [571, 1535, 689, 1581], "s": 16.74, "e": 17.2}, {"w": "art", "b": [698, 1535, 734, 1581], "s": 17.2, "e": 17.52}, {"w": "form.", "b": [743, 1535, 819, 1581], "s": 17.52, "e": 17.82}]};          // 第 5 段：每个词在书页图上的框（1450×2048 像素）和朗读里的起止时间
const LEFT = 84;          // 这一课所在对开页的左页：小剧场放在书脊正中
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
  p1: {"no": 1, "sent": [[0, 8], [9, 20], [21, 36], [37, 44]], "chunks": [[0, 1, 2, 3], [4, 5, 6, 7, 8], [9, 10, 11, 12, 13], [14, 15, 16, 17], [18, 19, 20], [21, 22, 23, 24, 25], [26, 27, 28], [29, 30], [31, 32, 33, 34, 35, 36], [37, 38, 39, 40], [41, 42, 43, 44]], "refs": {"bal": [[1], [5], [10], [22], [30]], "chopin": [[19, 20]]}, "note": {"do1": ["Do", "/duː/", "aux.", "（助动词，构成一般疑问句）"], "you1": ["you", "/juː/", "pron.", "你（泛指）"], "getn": ["get nervous", "/ɡet ˈnɜːvəs/", "phr.", "变得紧张"], "when": ["when", "/wen/", "conj.", "当……的时候"], "you2": ["you", "/juː/", "pron.", "你（泛指）"], "talkto": ["talk to", "/tɔːk tə/", "v.", "和……说话"], "someone": ["someone", "/ˈsʌmwʌn/", "pron.", "某人"], "do2": ["Do", "/duː/", "aux.", "（助动词，构成一般疑问句）"], "you3": ["you", "/juː/", "pron.", "你（泛指）"], "find": ["find", "/faɪnd/", "v.", "觉得"], "it1": ["it", "/ɪt/", "pron.", "（形式宾语）"], "hard": ["hard", "/hɑːd/", "adj.", "困难的"], "tohave": ["to have a conversation", "/tə hæv ə ˌkɒnvəˈseɪʃn/", "phr.", "进行一次谈话"], "stranger": ["with a stranger", "/wɪð ə ˈstreɪndʒə/", "phr.", "和一个陌生人"], "if": ["If", "/ɪf/", "conj.", "如果"], "you4": ["you", "/juː/", "pron.", "你（泛指）"], "have": ["have", "/hæv/", "v.", "有"], "worries": ["such worries", "/sʌtʃ ˈwʌriz/", "n.", "这样的担忧"], "itis": ["it is time", "/ɪt ɪz taɪm/", "phr.", "是……的时候了"], "foryou": ["for you", "/fə juː/", "phr.", "（该）你"], "tolearn": ["to learn", "/tə lɜːn/", "v.", "去学习"], "skills": ["some more conversation skills", "/səm mɔː ˌkɒnvəˈseɪʃn skɪlz/", "n.", "更多的谈话技巧"], "here": ["Here are", "/hɪər ɑː/", "phr.", "这里有"], "tips": ["some tips", "/səm tɪps/", "n.", "一些建议"], "formaking": ["for making", "/fə ˈmeɪkɪŋ/", "phr.", "为了进行"], "better": ["better conversations", "/ˈbetə ˌkɒnvəˈseɪʃnz/", "n.", "更好的谈话"]}, "noteOf": {"0": "do1", "1": "you1", "2": "getn", "3": "getn", "4": "when", "5": "you2", "6": "talkto", "7": "talkto", "8": "someone", "9": "do2", "10": "you3", "11": "find", "12": "it1", "13": "hard", "14": "tohave", "15": "tohave", "16": "tohave", "17": "tohave", "18": "stranger", "19": "stranger", "20": "stranger", "21": "if", "22": "you4", "23": "have", "24": "worries", "25": "worries", "26": "itis", "27": "itis", "28": "itis", "29": "foryou", "30": "foryou", "31": "tolearn", "32": "tolearn", "33": "skills", "34": "skills", "35": "skills", "36": "skills", "37": "here", "38": "here", "39": "tips", "40": "tips", "41": "formaking", "42": "formaking", "43": "better", "44": "better"}, "anat": {"1": [{"id": "find", "parts": [["Do you find it hard", "bal"]], "kind": "trunk", "ref": "bal", "g": "你觉得……很难吗", "gl": "一般疑问句；it 是形式宾语，hard 是宾语补足语", "ps": [9, 10, 11, 12, 13]}, {"id": "tohave", "parts": [["to have a conversation with a stranger?", "chopin"]], "kind": "mod", "head": "find", "ref": "chopin", "q": "What is hard? 什么难？", "g": "和陌生人谈话", "gl": "不定式短语，真正的宾语（it 指它）", "ps": [14, 15, 16, 17, 18, 19, 20]}], "2": [{"id": "if", "parts": [["If you have such worries,", "bal"]], "kind": "next", "ref": "bal", "q": "On what condition? 在什么条件下？", "g": "如果你有这样的担忧", "gl": "条件状语从句（if）", "ps": [21, 22, 23, 24, 25]}, {"id": "time", "parts": [["it is time", "ink"]], "kind": "trunk", "g": "是时候了", "gl": "It is time for sb. to do sth. 该某人做某事了", "ps": [26, 27, 28]}, {"id": "learn", "parts": [["for you to learn some more conversation skills.", "bal"]], "kind": "mod", "head": "time", "ref": "bal", "q": "Time for what? 该做什么了？", "g": "该你去学更多的谈话技巧了", "gl": "for + 人 + 不定式，说明谁该做什么", "ps": [29, 30, 31, 32, 33, 34, 35, 36]}]}, "marks": [[["under", [2, 3]]], [["box", [12]]], [["box", [21]]], [["box", [37, 38]]]], "actors": {"bal": ["you1", [1], "you"], "chopin": ["stranger", [19, 20], "a stranger"]}, "routes": {"bal": {"2": "nervous", "3": "nervous", "24": "such worries", "25": "such worries", "33": "conversation skills", "34": "conversation skills", "35": "conversation skills", "36": "conversation skills"}, "chopin": {"19": "a stranger", "20": "a stranger"}}, "key": "p1", "words": [{"w": "Do", "b": [154, 525, 195, 566], "pg": 84, "s": 0.0, "e": 0.66}, {"w": "you", "b": [205, 525, 258, 566], "pg": 84, "s": 0.66, "e": 0.78}, {"w": "get", "b": [268, 525, 315, 566], "pg": 84, "s": 0.78, "e": 0.92}, {"w": "nervous", "b": [325, 525, 440, 566], "pg": 84, "s": 0.92, "e": 1.3}, {"w": "when", "b": [450, 525, 529, 566], "pg": 84, "s": 1.3, "e": 1.6}, {"w": "you", "b": [540, 525, 592, 566], "pg": 84, "s": 1.6, "e": 1.72}, {"w": "talk", "b": [603, 525, 654, 566], "pg": 84, "s": 1.72, "e": 2.04}, {"w": "to", "b": [664, 525, 694, 566], "pg": 84, "s": 2.04, "e": 2.2}, {"w": "someone?", "b": [704, 525, 850, 566], "pg": 84, "s": 2.2, "e": 2.56}, {"w": "Do", "b": [860, 525, 901, 566], "pg": 84, "s": 2.86, "e": 3.28}, {"w": "you", "b": [911, 525, 964, 566], "pg": 84, "s": 3.28, "e": 3.38}, {"w": "find", "b": [974, 525, 1030, 566], "pg": 84, "s": 3.38, "e": 3.64}, {"w": "it", "b": [1040, 525, 1059, 566], "pg": 84, "s": 3.64, "e": 3.8}, {"w": "hard", "b": [1070, 525, 1135, 566], "pg": 84, "s": 3.8, "e": 3.98}, {"w": "to", "b": [1145, 525, 1174, 566], "pg": 84, "s": 3.98, "e": 4.14}, {"w": "have", "b": [1185, 525, 1252, 566], "pg": 84, "s": 4.14, "e": 4.3}, {"w": "a", "b": [154, 570, 170, 610], "pg": 84, "s": 4.3, "e": 4.42}, {"w": "conversation", "b": [180, 570, 362, 610], "pg": 84, "s": 4.42, "e": 5.02}, {"w": "with", "b": [372, 570, 435, 610], "pg": 84, "s": 5.02, "e": 5.3}, {"w": "a", "b": [445, 570, 461, 610], "pg": 84, "s": 5.3, "e": 5.42}, {"w": "stranger?", "b": [471, 570, 602, 610], "pg": 84, "s": 5.42, "e": 5.8}, {"w": "If", "b": [612, 570, 630, 610], "pg": 84, "s": 6.12, "e": 6.56}, {"w": "you", "b": [640, 570, 693, 610], "pg": 84, "s": 6.56, "e": 6.66}, {"w": "have", "b": [703, 570, 770, 610], "pg": 84, "s": 6.66, "e": 6.86}, {"w": "such", "b": [780, 570, 846, 610], "pg": 84, "s": 6.86, "e": 7.08}, {"w": "worries,", "b": [856, 570, 967, 610], "pg": 84, "s": 7.08, "e": 7.5}, {"w": "it", "b": [977, 570, 996, 610], "pg": 84, "s": 7.86, "e": 8.1}, {"w": "is", "b": [1006, 570, 1027, 610], "pg": 84, "s": 8.1, "e": 8.26}, {"w": "time", "b": [1037, 570, 1101, 610], "pg": 84, "s": 8.26, "e": 8.54}, {"w": "for", "b": [1111, 570, 1150, 610], "pg": 84, "s": 8.54, "e": 8.76}, {"w": "you", "b": [1160, 570, 1213, 610], "pg": 84, "s": 8.76, "e": 8.88}, {"w": "to", "b": [1223, 570, 1252, 610], "pg": 84, "s": 8.88, "e": 9.02}, {"w": "learn", "b": [154, 614, 227, 654], "pg": 84, "s": 9.02, "e": 9.26}, {"w": "some", "b": [238, 614, 317, 654], "pg": 84, "s": 9.26, "e": 9.52}, {"w": "more", "b": [328, 614, 404, 654], "pg": 84, "s": 9.52, "e": 9.78}, {"w": "conversation", "b": [415, 614, 603, 654], "pg": 84, "s": 9.78, "e": 10.42}, {"w": "skills.", "b": [614, 614, 692, 654], "pg": 84, "s": 10.42, "e": 10.88}, {"w": "Here", "b": [703, 614, 771, 654], "pg": 84, "s": 11.3, "e": 11.82}, {"w": "are", "b": [782, 614, 827, 654], "pg": 84, "s": 11.82, "e": 11.94}, {"w": "some", "b": [838, 614, 917, 654], "pg": 84, "s": 11.94, "e": 12.08}, {"w": "tips", "b": [928, 614, 982, 654], "pg": 84, "s": 12.08, "e": 12.42}, {"w": "for", "b": [993, 614, 1033, 654], "pg": 84, "s": 12.42, "e": 12.68}, {"w": "making", "b": [1044, 614, 1153, 654], "pg": 84, "s": 12.68, "e": 12.92}, {"w": "better", "b": [1164, 614, 1254, 654], "pg": 84, "s": 12.92, "e": 13.26}, {"w": "conversations.", "b": [154, 659, 353, 699], "pg": 84, "s": 13.26, "e": 14.0}], "page": 84, "file": "p1.m4a"},
  p2: {"no": 2, "sent": [[0, 7], [8, 22], [23, 38], [39, 62]], "chunks": [[0], [1, 2], [3, 4, 5], [6, 7], [8, 9, 10, 11, 12, 13], [14, 15, 16], [17, 18, 19, 20, 21, 22], [23, 24, 25, 26, 27, 28], [29, 30, 31], [32, 33, 34], [35, 36, 37, 38], [39, 40], [41, 42, 43, 44, 45, 46], [47, 48, 49, 50, 51, 52, 53], [54, 55, 56, 57, 58], [59, 60, 61, 62]], "refs": {"bal": [[20], [24], [26, 27, 28], [29], [44], [48]], "chopin": [[7], [18, 19], [42], [54]], "folk": [[32, 33, 34], [45, 46], [53]]}, "note": {"no1": ["1.", "/wʌn/", "num.", "第一条"], "listen": ["Listen", "/ˈlɪsn/", "v.", "听"], "carefully": ["carefully", "/ˈkeəfəli/", "adv.", "仔细地、认真地"], "and1": ["and", "/ænd/", "conj.", "并且"], "show": ["show interest in", "/ʃəʊ ˈɪntrəst ɪn/", "phr.", "对……表现出兴趣"], "others": ["others", "/ˈʌðəz/", "pron.", "别人"], "one": ["One of the most important things", "/wʌn əv ðə məʊst ɪmˈpɔːtnt θɪŋz/", "n.", "最重要的事情之一"], "is": ["is", "/ɪz/", "v.", "是"], "tolisten": ["to listen to", "/tə ˈlɪsn tuː/", "v.", "听（不定式作表语）"], "person": ["the person", "/ðə ˈpɜːsn/", "n.", "那个人"], "you1": ["you", "/juː/", "pron.", "你（泛指）"], "speak": ["speak to", "/spiːk tuː/", "v.", "和……说话"], "if1": ["If", "/ɪf/", "conj.", "如果"], "you2": ["you", "/juː/", "pron.", "你（泛指）"], "are": ["are", "/ɑː/", "v.", "是"], "listener": ["a good listener", "/ə ɡʊd ˈlɪsənə/", "n.", "一个好的倾听者"], "you3": ["you", "/juː/", "pron.", "你（泛指）"], "willfind": ["will find", "/wɪl faɪnd/", "v.", "会发现（将来时）"], "points": ["some good points", "/sʌm ɡʊd pɔɪnts/", "n.", "一些值得接着问的要点"], "toask": ["to ask questions about", "/tə ɑːsk ˈkwestʃənz əˈbaʊt/", "phr.", "可以拿来问问题的"], "forex": ["For example", "/fər ɪɡˈzɑːmpl/", "phr.", "例如"], "if2": ["if", "/ɪf/", "conj.", "如果"], "someone": ["someone", "/ˈsʌmwʌn/", "pron.", "某人"], "tells": ["tells", "/telz/", "v.", "告诉"], "you4": ["you", "/juː/", "pron.", "你（泛指）"], "hobby": ["their hobby", "/ðeə ˈhɒbi/", "n.", "那个人的爱好"], "and2": ["and", "/ænd/", "conj.", "并且"], "you5": ["you", "/juː/", "pron.", "你（泛指）"], "can": ["can", "/kæn/", "v.", "能够"], "ask": ["ask questions about", "/ɑːsk ˈkwestʃənz əˈbaʊt/", "phr.", "就……提问"], "it": ["it", "/ɪt/", "pron.", "它（那个爱好）"], "they": ["they", "/ðeɪ/", "pron.", "那个人"], "will": ["will", "/wɪl/", "v.", "会、将"], "surely": ["surely", "/ˈʃʊəli/", "adv.", "一定"], "behappy": ["be happy to", "/bi ˈhæpi tuː/", "phr.", "乐意（做某事）"], "continue": ["continue the conversation", "/kənˈtɪnjuː ðə ˌkɒnvəˈseɪʃn/", "v.", "继续谈话"]}, "noteOf": {"0": "no1", "1": "listen", "2": "carefully", "3": "and1", "4": "show", "5": "show", "6": "show", "7": "others", "8": "one", "9": "one", "10": "one", "11": "one", "12": "one", "13": "one", "14": "is", "15": "tolisten", "16": "tolisten", "17": "tolisten", "18": "person", "19": "person", "20": "you1", "21": "speak", "22": "speak", "23": "if1", "24": "you2", "25": "are", "26": "listener", "27": "listener", "28": "listener", "29": "you3", "30": "willfind", "31": "willfind", "32": "points", "33": "points", "34": "points", "35": "toask", "36": "toask", "37": "toask", "38": "toask", "39": "forex", "40": "forex", "41": "if2", "42": "someone", "43": "tells", "44": "you4", "45": "hobby", "46": "hobby", "47": "and2", "48": "you5", "49": "can", "50": "ask", "51": "ask", "52": "ask", "53": "it", "54": "they", "55": "will", "56": "surely", "57": "behappy", "58": "behappy", "59": "behappy", "60": "continue", "61": "continue", "62": "continue"}, "anat": {"2": [{"id": "if", "parts": [["If you are a good listener,", "bal"]], "kind": "next", "ref": "bal", "q": "On what condition? 在什么条件下？", "g": "如果你是一个好的倾听者", "gl": "条件状语从句（if + 一般现在时）", "ps": [23, 24, 25, 26, 27, 28]}, {"id": "find", "parts": [["you will find", "ink"]], "kind": "trunk", "g": "你会发现", "gl": "主语 + 谓语（will + 动词原形，主句用将来时）", "ps": [29, 30, 31]}, {"id": "pts", "parts": [["some good points", "folk"]], "kind": "trunk", "ref": "folk", "g": "一些值得接着问的要点", "gl": "宾语", "ps": [32, 33, 34]}, {"id": "ask", "parts": [["to ask questions about.", "folk"]], "kind": "mod", "head": "pts", "ref": "folk", "q": "What points? 什么样的点？", "g": "可以拿来提问的", "gl": "不定式短语作定语（修饰 points）", "ps": [35, 36, 37, 38]}], "3": [{"id": "forex", "parts": [["For example,", "ink"]], "kind": "next", "q": "Why say this? 为什么说这句？", "g": "例如", "gl": "插入语，举例说明上一句", "ps": [39, 40]}, {"id": "if2", "parts": [["if someone tells you ", "chopin"], ["their hobby", "folk"], [" and you can ask questions about it,", "bal"]], "kind": "next", "ref": "chopin", "q": "On what condition? 在什么条件下？", "g": "如果有人告诉你他的爱好、而你能就它提问", "gl": "条件状语从句（if，and 连接两个条件）", "ps": [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53]}, {"id": "happy", "parts": [["they will surely be happy", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "那个人一定会很开心", "gl": "主语 + 谓语 + 表语（主句用将来时 will）", "ps": [54, 55, 56, 57, 58]}, {"id": "cont", "parts": [["to continue the conversation.", "chopin"]], "kind": "mod", "head": "happy", "ref": "chopin", "q": "Happy to do what? 乐意做什么？", "g": "乐意把谈话接着进行下去", "gl": "不定式短语（be happy to do）", "ps": [59, 60, 61, 62]}]}, "marks": [[["box", [1]], ["box", [4]]], [], [["box", [23]], ["box", [30]]], [["box", [41]], ["box", [55]]]], "actors": {"bal": ["listener", [26, 27, 28], "a good listener"], "chopin": ["someone", [42], "someone"], "folk": ["hobby", [45, 46], "their hobby"]}, "routes": {"bal": {"1": "Listen carefully", "2": "Listen carefully", "4": "show interest", "5": "show interest", "6": "show interest", "26": "a good listener", "27": "a good listener", "28": "a good listener", "50": "ask questions", "51": "ask questions", "52": "ask questions"}, "folk": {"32": "some good points", "33": "some good points", "34": "some good points", "45": "their hobby", "46": "their hobby", "53": "it"}, "chopin": {"42": "someone", "57": "happy to continue", "58": "happy to continue", "59": "happy to continue", "60": "happy to continue"}}, "key": "p2", "words": [{"w": "1. ", "b": [154, 720, 181, 760], "pg": 84, "s": 0.46, "e": 0.92}, {"w": "Listen", "b": [188, 720, 271, 760], "pg": 84, "s": 0.92, "e": 1.14}, {"w": "carefully", "b": [277, 720, 395, 760], "pg": 84, "s": 1.14, "e": 1.62}, {"w": "and", "b": [402, 720, 455, 760], "pg": 84, "s": 1.62, "e": 2.06}, {"w": "show", "b": [462, 720, 536, 760], "pg": 84, "s": 2.06, "e": 2.34}, {"w": "interest", "b": [542, 720, 648, 760], "pg": 84, "s": 2.34, "e": 2.76}, {"w": "in", "b": [654, 720, 680, 760], "pg": 84, "s": 2.76, "e": 3.02}, {"w": "others.", "b": [687, 720, 782, 760], "pg": 84, "s": 3.02, "e": 3.32}, {"w": "One", "b": [789, 720, 847, 760], "pg": 84, "s": 3.72, "e": 4.2}, {"w": "of", "b": [853, 720, 881, 760], "pg": 84, "s": 4.2, "e": 4.3}, {"w": "the", "b": [888, 720, 934, 760], "pg": 84, "s": 4.3, "e": 4.38}, {"w": "most", "b": [941, 720, 1011, 760], "pg": 84, "s": 4.38, "e": 4.56}, {"w": "important", "b": [1018, 720, 1159, 760], "pg": 84, "s": 4.56, "e": 5.06}, {"w": "things", "b": [1165, 720, 1253, 760], "pg": 84, "s": 5.06, "e": 5.5}, {"w": "is", "b": [187, 764, 208, 804], "pg": 84, "s": 5.5, "e": 5.82}, {"w": "to", "b": [216, 764, 245, 804], "pg": 84, "s": 5.82, "e": 5.98}, {"w": "listen", "b": [253, 764, 328, 804], "pg": 84, "s": 5.98, "e": 6.26}, {"w": "to", "b": [336, 764, 365, 804], "pg": 84, "s": 6.26, "e": 6.46}, {"w": "the", "b": [373, 764, 419, 804], "pg": 84, "s": 6.46, "e": 6.56}, {"w": "person", "b": [427, 764, 524, 804], "pg": 84, "s": 6.56, "e": 6.88}, {"w": "you", "b": [532, 764, 584, 804], "pg": 84, "s": 6.88, "e": 7.12}, {"w": "speak", "b": [592, 764, 672, 804], "pg": 84, "s": 7.12, "e": 7.46}, {"w": "to.", "b": [680, 764, 715, 804], "pg": 84, "s": 7.46, "e": 7.68}, {"w": "If", "b": [723, 764, 741, 804], "pg": 84, "s": 8.4, "e": 8.68}, {"w": "you", "b": [749, 764, 801, 804], "pg": 84, "s": 8.68, "e": 8.82}, {"w": "are", "b": [809, 764, 853, 804], "pg": 84, "s": 8.82, "e": 9.02}, {"w": "a", "b": [861, 764, 877, 804], "pg": 84, "s": 9.02, "e": 9.16}, {"w": "good", "b": [885, 764, 959, 804], "pg": 84, "s": 9.16, "e": 9.36}, {"w": "listener,", "b": [967, 764, 1074, 804], "pg": 84, "s": 9.36, "e": 9.76}, {"w": "you", "b": [1082, 764, 1134, 804], "pg": 84, "s": 10.06, "e": 10.38}, {"w": "will", "b": [1142, 764, 1190, 804], "pg": 84, "s": 10.38, "e": 10.54}, {"w": "find", "b": [1198, 764, 1253, 804], "pg": 84, "s": 10.54, "e": 10.82}, {"w": "some", "b": [187, 809, 263, 849], "pg": 84, "s": 10.82, "e": 11.02}, {"w": "good", "b": [272, 809, 346, 849], "pg": 84, "s": 11.02, "e": 11.26}, {"w": "points", "b": [354, 809, 442, 849], "pg": 84, "s": 11.26, "e": 11.68}, {"w": "to", "b": [450, 809, 480, 849], "pg": 84, "s": 11.68, "e": 11.84}, {"w": "ask", "b": [488, 809, 533, 849], "pg": 84, "s": 11.84, "e": 12.12}, {"w": "questions", "b": [542, 809, 678, 849], "pg": 84, "s": 12.12, "e": 12.58}, {"w": "about.", "b": [686, 809, 776, 849], "pg": 84, "s": 12.58, "e": 12.94}, {"w": "For", "b": [784, 809, 829, 849], "pg": 84, "s": 13.34, "e": 13.78}, {"w": "example,", "b": [837, 809, 963, 849], "pg": 84, "s": 13.78, "e": 14.18}, {"w": "if", "b": [972, 809, 989, 849], "pg": 84, "s": 14.62, "e": 14.84}, {"w": "someone", "b": [998, 809, 1127, 849], "pg": 84, "s": 14.84, "e": 15.14}, {"w": "tells", "b": [1136, 809, 1192, 849], "pg": 84, "s": 15.14, "e": 15.42}, {"w": "you", "b": [1201, 809, 1253, 849], "pg": 84, "s": 15.42, "e": 15.58}, {"w": "their", "b": [187, 853, 252, 893], "pg": 84, "s": 15.58, "e": 15.76}, {"w": "hobby", "b": [261, 853, 351, 893], "pg": 84, "s": 15.76, "e": 16.1}, {"w": "and", "b": [360, 853, 413, 893], "pg": 84, "s": 16.1, "e": 16.38}, {"w": "you", "b": [422, 853, 474, 893], "pg": 84, "s": 16.38, "e": 16.48}, {"w": "can", "b": [482, 853, 532, 893], "pg": 84, "s": 16.48, "e": 16.62}, {"w": "ask", "b": [541, 853, 585, 893], "pg": 84, "s": 16.62, "e": 16.86}, {"w": "questions", "b": [594, 853, 730, 893], "pg": 84, "s": 16.86, "e": 17.3}, {"w": "about", "b": [739, 853, 822, 893], "pg": 84, "s": 17.3, "e": 17.56}, {"w": "it,", "b": [830, 853, 856, 893], "pg": 84, "s": 17.56, "e": 17.78}, {"w": "they", "b": [864, 853, 926, 893], "pg": 84, "s": 18.02, "e": 18.3}, {"w": "will", "b": [935, 853, 983, 893], "pg": 84, "s": 18.3, "e": 18.46}, {"w": "surely", "b": [992, 853, 1074, 893], "pg": 84, "s": 18.46, "e": 18.84}, {"w": "be", "b": [1083, 853, 1119, 893], "pg": 84, "s": 18.84, "e": 19.06}, {"w": "happy", "b": [1127, 853, 1215, 893], "pg": 84, "s": 19.06, "e": 19.4}, {"w": "to", "b": [1224, 853, 1253, 893], "pg": 84, "s": 19.4, "e": 19.62}, {"w": "continue", "b": [187, 898, 311, 938], "pg": 84, "s": 19.62, "e": 20.04}, {"w": "the", "b": [318, 898, 364, 938], "pg": 84, "s": 20.04, "e": 20.24}, {"w": "conversation.", "b": [371, 898, 558, 938], "pg": 84, "s": 20.24, "e": 20.86}], "page": 84, "file": "p2.m4a"},
  p3: {"no": 3, "sent": [[0, 4], [5, 19], [20, 32], [33, 43], [44, 49]], "chunks": [[0], [1], [2, 3, 4], [5, 6, 7, 8, 9], [10, 11], [12, 13], [14], [15], [16], [17], [18, 19], [20], [21, 22, 23], [24, 25], [26, 27, 28], [29, 30, 31, 32], [33], [34, 35, 36, 37, 38, 39], [40, 41], [42, 43], [44], [45, 46], [47, 48, 49]], "refs": {"bal": [[35]], "chopin": [[26], [39], [43]], "folk": [[2, 3, 4], [5, 6, 7, 8, 9], [12, 13], [14], [15], [16], [17], [19], [48, 49]]}, "note": {"no2": ["2.", "/tuː/", "num.", "第二条"], "choose": ["Choose", "/tʃuːz/", "v.", "选择"], "topic1": ["the right topic", "/ðə raɪt ˈtɒpɪk/", "n.", "合适的话题"], "someof": ["Some of the best topics", "/sʌm əv ðə best ˈtɒpɪks/", "n.", "最好的话题中的一些"], "mightbe": ["might be", "/maɪt bi/", "v.", "可能是"], "weather": ["the weather", "/ðə ˈweðə/", "n.", "天气"], "sports": ["sports", "/spɔːts/", "n.", "体育运动"], "music": ["music", "/ˈmjuːzɪk/", "n.", "音乐"], "films": ["films", "/fɪlmz/", "n.", "电影"], "food": ["food", "/fuːd/", "n.", "食物"], "or1": ["or", "/ɔː/", "conj.", "或者"], "travel": ["travel", "/ˈtrævl/", "n.", "旅行"], "however": ["However", "/haʊˈevə/", "adv.", "然而"], "itis": ["it is", "/ɪt ɪz/", "phr.", "（it 是形式主语）"], "impolite": ["impolite", "/ˌɪmpəˈlaɪt/", "adj.", "不礼貌的"], "toask": ["to ask", "/tə ɑːsk/", "v.", "去问"], "age": ["someone’s age", "/ˈsʌmwʌnz eɪdʒ/", "n.", "别人的年龄"], "weight": ["weight", "/weɪt/", "n.", "体重"], "or2": ["or", "/ɔː/", "conj.", "或者"], "info": ["other personal information", "/ˈʌðə ˈpɜːsənl ˌɪnfəˈmeɪʃn/", "n.", "其他个人信息"], "also": ["Also", "/ˈɔːlsəʊ/", "adv.", "另外"], "if": ["if", "/ɪf/", "conj.", "如果"], "you": ["you", "/juː/", "pron.", "你（泛指）"], "dontagree": ["don’t agree with", "/dəʊnt əˈɡriː wɪð/", "phr.", "不同意"], "others": ["others", "/ˈʌðəz/", "pron.", "别人"], "dontargue": ["don’t argue with", "/dəʊnt ˈɑːɡjuː wɪð/", "phr.", "不要和……争论"], "them": ["them", "/ðəm/", "pron.", "他们（指 others）"], "just": ["Just", "/dʒʌst/", "adv.", "只要、就"], "moveon": ["move on to", "/muːv ɒn tə/", "phr.", "转到（另一个）"], "another": ["another topic", "/əˈnʌðə ˈtɒpɪk/", "n.", "另一个话题"]}, "noteOf": {"0": "no2", "1": "choose", "2": "topic1", "3": "topic1", "4": "topic1", "5": "someof", "6": "someof", "7": "someof", "8": "someof", "9": "someof", "10": "mightbe", "11": "mightbe", "12": "weather", "13": "weather", "14": "sports", "15": "music", "16": "films", "17": "food", "18": "or1", "19": "travel", "20": "however", "21": "itis", "22": "itis", "23": "impolite", "24": "toask", "25": "toask", "26": "age", "27": "age", "28": "weight", "29": "or2", "30": "info", "31": "info", "32": "info", "33": "also", "34": "if", "35": "you", "36": "dontagree", "37": "dontagree", "38": "dontagree", "39": "others", "40": "dontargue", "41": "dontargue", "42": "dontargue", "43": "them", "44": "just", "45": "moveon", "46": "moveon", "47": "moveon", "48": "another", "49": "another"}, "anat": {"2": [{"id": "how", "parts": [["However,", "ink"]], "kind": "next", "q": "How does it connect? 和上一句什么关系？", "g": "然而（转折：上面说能聊的，这里说不能问的）", "gl": "表转折的副词", "ps": [20]}, {"id": "imp", "parts": [["it is impolite", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "（这）是不礼貌的", "gl": "it 是形式主语，impolite 是表语", "ps": [21, 22, 23]}, {"id": "ask", "parts": [["to ask someone’s age, weight, or other personal information.", "chopin"]], "kind": "mod", "head": "imp", "ref": "chopin", "q": "What is impolite? 什么不礼貌？", "g": "问别人的年龄、体重或其他个人信息", "gl": "不定式短语，真正的主语", "ps": [24, 25, 26, 27, 28, 29, 30, 31, 32]}], "3": [{"id": "also", "parts": [["Also,", "ink"]], "kind": "next", "q": "How does it connect? 和上一句什么关系？", "g": "另外（再补充一条）", "gl": "表递进的副词", "ps": [33]}, {"id": "if", "parts": [["if you don’t agree with others,", "chopin"]], "kind": "next", "ref": "chopin", "q": "On what condition? 在什么条件下？", "g": "如果你不同意别人（的看法）", "gl": "条件状语从句（if）", "ps": [34, 35, 36, 37, 38, 39]}, {"id": "dont", "parts": [["don’t argue with them.", "bal"]], "kind": "trunk", "ref": "bal", "g": "不要和他们争论", "gl": "否定祈使句：Don’t + 动词原形", "ps": [40, 41, 42, 43]}]}, "marks": [[["box", [1]]], [], [["box", [20]]], [["box", [34]], ["box", [40]]], [["box", [45, 46, 47]]]], "actors": {"folk": ["topic1", [2, 3, 4], "the right topic"], "chopin": ["others", [39], "others"], "bal": ["you", [35], "you"]}, "routes": {"folk": {"2": "the right topic", "3": "the right topic", "4": "the right topic", "5": "the best topics", "6": "the best topics", "7": "the best topics", "8": "the best topics", "9": "the best topics", "12": "the weather", "13": "the weather", "14": "sports", "15": "music", "16": "films", "17": "food", "19": "travel", "48": "another topic", "49": "another topic"}, "chopin": {"23": "impolite", "26": "someone’s age", "27": "someone’s age", "39": "others", "43": "them"}, "bal": {"40": "don’t argue", "41": "don’t argue", "42": "don’t argue"}}, "key": "p3", "words": [{"w": "2. ", "b": [154, 958, 181, 998], "pg": 84, "s": 0.57, "e": 1.14}, {"w": "Choose", "b": [188, 958, 292, 998], "pg": 84, "s": 1.14, "e": 1.54}, {"w": "the", "b": [307, 958, 354, 998], "pg": 84, "s": 1.54, "e": 1.7}, {"w": "right", "b": [369, 958, 436, 998], "pg": 84, "s": 1.7, "e": 1.9}, {"w": "topic.", "b": [451, 958, 528, 998], "pg": 84, "s": 1.9, "e": 2.3}, {"w": "Some", "b": [543, 958, 622, 998], "pg": 84, "s": 2.68, "e": 3.16}, {"w": "of", "b": [636, 958, 664, 998], "pg": 84, "s": 3.16, "e": 3.24}, {"w": "the", "b": [678, 958, 724, 998], "pg": 84, "s": 3.24, "e": 3.32}, {"w": "best", "b": [738, 958, 797, 998], "pg": 84, "s": 3.32, "e": 3.52}, {"w": "topics", "b": [811, 958, 894, 998], "pg": 84, "s": 3.52, "e": 3.94}, {"w": "might", "b": [187, 1002, 269, 1042], "pg": 84, "s": 3.94, "e": 4.18}, {"w": "be", "b": [279, 1002, 315, 1042], "pg": 84, "s": 4.18, "e": 4.38}, {"w": "the", "b": [324, 1002, 370, 1042], "pg": 84, "s": 4.38, "e": 4.52}, {"w": "weather,", "b": [380, 1002, 497, 1042], "pg": 84, "s": 4.52, "e": 4.84}, {"w": "sports,", "b": [506, 1002, 597, 1042], "pg": 84, "s": 5.02, "e": 5.58}, {"w": "music,", "b": [607, 1002, 694, 1042], "pg": 84, "s": 5.8, "e": 6.24}, {"w": "films,", "b": [704, 1002, 775, 1042], "pg": 84, "s": 6.46, "e": 6.86}, {"w": "food,", "b": [785, 1002, 855, 1042], "pg": 84, "s": 7.1, "e": 7.42}, {"w": "or", "b": [865, 1002, 894, 1042], "pg": 84, "s": 7.56, "e": 7.66}, {"w": "travel.", "b": [187, 1047, 270, 1087], "pg": 84, "s": 7.66, "e": 8.06}, {"w": "However,", "b": [278, 1047, 405, 1087], "pg": 84, "s": 8.58, "e": 9.06}, {"w": "it", "b": [414, 1047, 433, 1087], "pg": 84, "s": 9.32, "e": 9.4}, {"w": "is", "b": [441, 1047, 462, 1087], "pg": 84, "s": 9.4, "e": 9.52}, {"w": "impolite", "b": [471, 1047, 585, 1087], "pg": 84, "s": 9.52, "e": 10.04}, {"w": "to", "b": [593, 1047, 622, 1087], "pg": 84, "s": 10.04, "e": 10.18}, {"w": "ask", "b": [631, 1047, 675, 1087], "pg": 84, "s": 10.18, "e": 10.44}, {"w": "someone’s", "b": [684, 1047, 828, 1087], "pg": 84, "s": 10.44, "e": 10.9}, {"w": "age,", "b": [837, 1047, 894, 1087], "pg": 84, "s": 10.9, "e": 11.34}, {"w": "weight,", "b": [187, 1091, 289, 1131], "pg": 84, "s": 11.5, "e": 11.84}, {"w": "or", "b": [301, 1091, 329, 1131], "pg": 84, "s": 12.02, "e": 12.14}, {"w": "other", "b": [341, 1091, 415, 1131], "pg": 84, "s": 12.14, "e": 12.42}, {"w": "personal", "b": [427, 1091, 546, 1131], "pg": 84, "s": 12.42, "e": 12.94}, {"w": "information.", "b": [557, 1091, 725, 1131], "pg": 84, "s": 12.94, "e": 13.54}, {"w": "Also,", "b": [737, 1091, 802, 1131], "pg": 84, "s": 14.26, "e": 14.74}, {"w": "if", "b": [813, 1091, 831, 1131], "pg": 84, "s": 14.98, "e": 15.12}, {"w": "you", "b": [842, 1091, 894, 1131], "pg": 84, "s": 15.12, "e": 15.2}, {"w": "don’t", "b": [187, 1136, 258, 1176], "pg": 84, "s": 15.2, "e": 15.34}, {"w": "agree", "b": [265, 1136, 343, 1176], "pg": 84, "s": 15.34, "e": 15.54}, {"w": "with", "b": [350, 1136, 411, 1176], "pg": 84, "s": 15.54, "e": 15.74}, {"w": "others,", "b": [419, 1136, 512, 1176], "pg": 84, "s": 15.74, "e": 16.02}, {"w": "don’t", "b": [519, 1136, 590, 1176], "pg": 84, "s": 16.24, "e": 16.46}, {"w": "argue", "b": [598, 1136, 677, 1176], "pg": 84, "s": 16.46, "e": 16.76}, {"w": "with", "b": [684, 1136, 745, 1176], "pg": 84, "s": 16.76, "e": 16.94}, {"w": "them.", "b": [753, 1136, 832, 1176], "pg": 84, "s": 16.94, "e": 17.16}, {"w": "Just", "b": [840, 1136, 894, 1176], "pg": 84, "s": 17.4, "e": 17.88}, {"w": "move", "b": [187, 1180, 264, 1220], "pg": 84, "s": 17.88, "e": 18.16}, {"w": "on", "b": [271, 1180, 307, 1220], "pg": 84, "s": 18.16, "e": 18.4}, {"w": "to", "b": [314, 1180, 342, 1220], "pg": 84, "s": 18.4, "e": 18.6}, {"w": "another", "b": [349, 1180, 457, 1220], "pg": 84, "s": 18.6, "e": 18.88}, {"w": "topic.", "b": [463, 1180, 539, 1220], "pg": 84, "s": 18.88, "e": 19.3}], "page": 84, "file": "p3.m4a"},
  p4: {"no": 4, "sent": [[0, 4], [5, 20], [21, 35], [36, 53]], "chunks": [[0], [1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12], [13, 14], [15, 16, 17, 18, 19, 20], [21, 22, 23], [24, 25, 26, 27, 28, 29], [30, 31, 32, 33, 34, 35], [36, 37, 38, 39], [40, 41, 42], [43], [44, 45, 46, 47], [48, 49, 50, 51, 52, 53]], "refs": {"bal": [[6], [22], [48]], "chopin": [[26, 27, 28], [44]], "folk": [[11, 12], [20], [31, 32, 33, 34, 35]]}, "note": {"no3": ["3.", "/θriː/", "num.", "第三条"], "be": ["Be", "/bi/", "v.", "要（做到）"], "honest": ["honest", "/ˈɒnɪst/", "adj.", "诚实的"], "and1": ["and", "/ənd/", "conj.", "并且"], "sincere": ["sincere", "/sɪnˈsɪə/", "adj.", "真诚的"], "if1": ["If", "/ɪf/", "conj.", "如果"], "you1": ["you", "/juː/", "pron.", "你（泛指）"], "noidea": ["have no idea", "/hæv nəʊ aɪˈdɪə/", "phr.", "一点不了解"], "subject": ["of a subject", "/əv ə ˈsʌbdʒɪkt/", "phr.", "关于一个话题"], "justsay": ["just say", "/dʒʌst seɪ/", "v.", "就说"], "quote": ["“I don’t know much about it.”", "/aɪ dəʊnt nəʊ mʌtʃ əˈbaʊt ɪt/", "sent.", "“我对它不太了解。”"], "if2": ["If", "/ɪf/", "conj.", "如果"], "you2": ["you", "/juː/", "pron.", "你（泛指）"], "want": ["want", "/wɒnt/", "v.", "想要"], "make": ["to make", "/tə meɪk/", "v.", "让、使"], "person": ["the other person", "/ði ˈʌðə ˈpɜːsn/", "n.", "对方"], "happy": ["happy", "/ˈhæpi/", "adj.", "开心的"], "mention": ["mention", "/ˈmenʃn/", "v.", "提到"], "strong": ["his or her strong points", "/hɪz ɔː hɜː strɒŋ pɔɪnts/", "n.", "他或她的长处"], "but": ["But", "/bət/", "conj.", "但是"], "dontjust": ["don’t just", "/dəʊnt dʒʌst/", "phr.", "不要只是"], "pretend": ["pretend", "/prɪˈtend/", "v.", "假装"], "nice": ["to be nice", "/tə bi naɪs/", "phr.", "很友好、客气"], "because": ["because", "/bɪˈkɒz/", "conj.", "因为"], "people": ["people", "/ˈpiːpl/", "n.", "人们"], "findout": ["can find out", "/kən faɪnd aʊt/", "v.", "能看出来、发现"], "you3": ["you", "/juː/", "pron.", "你（泛指）"], "arenot": ["are not", "/ɑː nɒt/", "aux.", "不是（正在）"], "truth": ["telling the truth", "/ˈtelɪŋ ðə truːθ/", "phr.", "说实话"]}, "noteOf": {"0": "no3", "1": "be", "2": "honest", "3": "and1", "4": "sincere", "5": "if1", "6": "you1", "7": "noidea", "8": "noidea", "9": "noidea", "10": "subject", "11": "subject", "12": "subject", "13": "justsay", "14": "justsay", "15": "quote", "16": "quote", "17": "quote", "18": "quote", "19": "quote", "20": "quote", "21": "if2", "22": "you2", "23": "want", "24": "make", "25": "make", "26": "person", "27": "person", "28": "person", "29": "happy", "30": "mention", "31": "strong", "32": "strong", "33": "strong", "34": "strong", "35": "strong", "36": "but", "37": "dontjust", "38": "dontjust", "39": "pretend", "40": "nice", "41": "nice", "42": "nice", "43": "because", "44": "people", "45": "findout", "46": "findout", "47": "findout", "48": "you3", "49": "arenot", "50": "arenot", "51": "truth", "52": "truth", "53": "truth"}, "anat": {"1": [{"id": "if", "parts": [["If you have no idea of a subject,", "folk"]], "kind": "next", "ref": "folk", "q": "On what condition? 在什么条件下？", "g": "如果你对一个话题一点不了解", "gl": "条件状语从句（if）", "ps": [5, 6, 7, 8, 9, 10, 11, 12]}, {"id": "say", "parts": [["just say", "bal"]], "kind": "trunk", "ref": "bal", "g": "就说", "gl": "祈使句（省略了主语 you）", "ps": [13, 14]}, {"id": "quote", "parts": [["“I don’t know much about it.”", "bal"]], "kind": "mod", "head": "say", "ref": "bal", "q": "Say what? 说什么？", "g": "“我对它不太了解。”", "gl": "直接引语，作 say 的宾语", "ps": [15, 16, 17, 18, 19, 20]}], "3": [{"id": "dont", "parts": [["But don’t just pretend to be nice,", "bal"]], "kind": "trunk", "ref": "bal", "g": "但不要只是假装客气", "gl": "否定祈使句：Don’t + 动词原形", "ps": [36, 37, 38, 39, 40, 41, 42]}, {"id": "bec", "parts": [["because people can find out", "chopin"]], "kind": "mod", "head": "dont", "ref": "chopin", "q": "Why? 为什么？", "g": "因为别人能看出来", "gl": "原因状语从句（because）", "ps": [43, 44, 45, 46, 47]}, {"id": "truth", "parts": [["you are not telling the truth.", "bal"]], "kind": "mod", "head": "bec", "ref": "bal", "q": "Find out what? 看出什么？", "g": "你没说真话", "gl": "宾语从句（前面省略了 that），现在进行时", "ps": [48, 49, 50, 51, 52, 53]}]}, "marks": [[["box", [1]]], [["box", [5]]], [["box", [21]]], [["box", [37]], ["box", [43]]]], "actors": {"bal": ["you1", [6], "you"], "chopin": ["person", [26, 27, 28], "the other person"], "folk": ["strong", [31, 32, 33, 34, 35], "strong points"]}, "routes": {"bal": {"1": "honest and sincere", "2": "honest and sincere", "3": "honest and sincere", "4": "honest and sincere", "15": "“I don’t know much about it.”", "16": "“I don’t know much about it.”", "17": "“I don’t know much about it.”", "18": "“I don’t know much about it.”", "19": "“I don’t know much about it.”", "20": "“I don’t know much about it.”", "39": "pretend to be nice", "40": "pretend to be nice", "41": "pretend to be nice", "42": "pretend to be nice"}, "folk": {"11": "a subject", "12": "a subject", "34": "strong points", "35": "strong points"}, "chopin": {"26": "the other person", "27": "the other person", "28": "the other person", "46": "find out", "47": "find out"}}, "key": "p4", "words": [{"w": "3. ", "b": [154, 1240, 181, 1280], "pg": 84, "s": 0.0, "e": 0.78}, {"w": "Be", "b": [188, 1240, 223, 1280], "pg": 84, "s": 0.98, "e": 1.06}, {"w": "honest", "b": [236, 1240, 333, 1280], "pg": 84, "s": 1.06, "e": 1.52}, {"w": "and", "b": [346, 1240, 400, 1280], "pg": 84, "s": 1.52, "e": 1.82}, {"w": "sincere.", "b": [413, 1240, 518, 1280], "pg": 84, "s": 1.82, "e": 2.36}, {"w": "If", "b": [535, 1240, 553, 1280], "pg": 84, "s": 2.68, "e": 3.16}, {"w": "you", "b": [566, 1240, 618, 1280], "pg": 84, "s": 3.16, "e": 3.26}, {"w": "have", "b": [632, 1240, 699, 1280], "pg": 84, "s": 3.26, "e": 3.44}, {"w": "no", "b": [712, 1240, 749, 1280], "pg": 84, "s": 3.44, "e": 3.6}, {"w": "idea", "b": [763, 1240, 822, 1280], "pg": 84, "s": 3.6, "e": 3.96}, {"w": "of", "b": [836, 1240, 864, 1280], "pg": 84, "s": 3.96, "e": 4.2}, {"w": "a", "b": [878, 1240, 894, 1280], "pg": 84, "s": 4.2, "e": 4.28}, {"w": "subject,", "b": [187, 1285, 296, 1325], "pg": 84, "s": 4.28, "e": 4.64}, {"w": "just", "b": [302, 1285, 353, 1325], "pg": 84, "s": 5.04, "e": 5.3}, {"w": "say", "b": [360, 1285, 404, 1325], "pg": 84, "s": 5.3, "e": 5.56}, {"w": "“I", "b": [408, 1285, 428, 1325], "pg": 84, "s": 5.58, "e": 5.72}, {"w": "don’t", "b": [435, 1285, 507, 1325], "pg": 84, "s": 5.72, "e": 5.9}, {"w": "know", "b": [513, 1285, 591, 1325], "pg": 84, "s": 5.9, "e": 6.0}, {"w": "much", "b": [597, 1285, 677, 1325], "pg": 84, "s": 6.0, "e": 6.24}, {"w": "about", "b": [684, 1285, 766, 1325], "pg": 84, "s": 6.24, "e": 6.44}, {"w": "it.”", "b": [773, 1285, 807, 1325], "pg": 84, "s": 6.44, "e": 6.68}, {"w": "If", "b": [817, 1285, 835, 1325], "pg": 84, "s": 6.92, "e": 7.4}, {"w": "you", "b": [842, 1285, 894, 1325], "pg": 84, "s": 7.4, "e": 7.5}, {"w": "want", "b": [187, 1329, 257, 1369], "pg": 84, "s": 7.5, "e": 7.64}, {"w": "to", "b": [271, 1329, 301, 1369], "pg": 84, "s": 7.64, "e": 7.76}, {"w": "make", "b": [315, 1329, 391, 1369], "pg": 84, "s": 7.76, "e": 7.94}, {"w": "the", "b": [406, 1329, 452, 1369], "pg": 84, "s": 7.94, "e": 8.1}, {"w": "other", "b": [466, 1329, 542, 1369], "pg": 84, "s": 8.1, "e": 8.32}, {"w": "person", "b": [556, 1329, 653, 1369], "pg": 84, "s": 8.32, "e": 8.74}, {"w": "happy,", "b": [667, 1329, 761, 1369], "pg": 84, "s": 8.74, "e": 9.12}, {"w": "mention", "b": [775, 1329, 894, 1369], "pg": 84, "s": 9.46, "e": 9.86}, {"w": "his", "b": [187, 1374, 227, 1414], "pg": 84, "s": 9.86, "e": 10.3}, {"w": "or", "b": [237, 1374, 267, 1414], "pg": 84, "s": 10.3, "e": 10.62}, {"w": "her", "b": [277, 1374, 323, 1414], "pg": 84, "s": 10.62, "e": 10.8}, {"w": "strong", "b": [334, 1374, 424, 1414], "pg": 84, "s": 10.8, "e": 11.12}, {"w": "points.", "b": [435, 1374, 529, 1414], "pg": 84, "s": 11.12, "e": 11.64}, {"w": "But", "b": [540, 1374, 588, 1414], "pg": 84, "s": 12.02, "e": 12.5}, {"w": "don’t", "b": [598, 1374, 671, 1414], "pg": 84, "s": 12.5, "e": 12.72}, {"w": "just", "b": [681, 1374, 732, 1414], "pg": 84, "s": 12.72, "e": 12.88}, {"w": "pretend", "b": [743, 1374, 854, 1414], "pg": 84, "s": 12.88, "e": 13.24}, {"w": "to", "b": [865, 1374, 894, 1414], "pg": 84, "s": 13.24, "e": 13.42}, {"w": "be", "b": [187, 1418, 223, 1458], "pg": 84, "s": 13.42, "e": 13.52}, {"w": "nice,", "b": [234, 1418, 298, 1458], "pg": 84, "s": 13.52, "e": 13.94}, {"w": "because", "b": [309, 1418, 424, 1458], "pg": 84, "s": 13.94, "e": 14.56}, {"w": "people", "b": [435, 1418, 533, 1458], "pg": 84, "s": 14.56, "e": 14.9}, {"w": "can", "b": [544, 1418, 593, 1458], "pg": 84, "s": 14.9, "e": 15.1}, {"w": "find", "b": [604, 1418, 659, 1458], "pg": 84, "s": 15.1, "e": 15.36}, {"w": "out", "b": [670, 1418, 718, 1458], "pg": 84, "s": 15.36, "e": 15.56}, {"w": "you", "b": [729, 1418, 781, 1458], "pg": 84, "s": 15.56, "e": 15.78}, {"w": "are", "b": [792, 1418, 835, 1458], "pg": 84, "s": 15.78, "e": 16.0}, {"w": "not", "b": [846, 1418, 894, 1458], "pg": 84, "s": 16.0, "e": 16.22}, {"w": "telling", "b": [187, 1463, 275, 1503], "pg": 84, "s": 16.22, "e": 16.52}, {"w": "the", "b": [282, 1463, 329, 1503], "pg": 84, "s": 16.52, "e": 16.7}, {"w": "truth.", "b": [336, 1463, 413, 1503], "pg": 84, "s": 16.7, "e": 16.94}], "page": 84, "file": "p4.m4a"},
  p5: {"no": 5, "sent": [[0, 6], [7, 15], [16, 18], [19, 30], [31, 43]], "chunks": [[0], [1, 2, 3], [4, 5, 6], [7], [8, 9], [10, 11, 12], [13, 14, 15], [16, 17, 18], [19, 20, 21], [22], [23, 24, 25], [26, 27, 28], [29, 30], [31, 32, 33, 34, 35, 36], [37, 38, 39], [40, 41], [42, 43]], "refs": {"bal": [[4, 5, 6], [8], [14, 15], [25], [32], [37]]}, "note": {"no4": ["4.", "/fɔː/", "num.", "第四条"], "pay": ["Pay attention to", "/peɪ əˈtenʃn tə/", "phr.", "注意"], "body": ["your body language", "/jɔː ˈbɒdi ˈlæŋɡwɪdʒ/", "n.", "你的肢体语言"], "sometimes": ["Sometimes", "/ˈsʌmtaɪmz/", "adv.", "有时"], "itis": ["it is", "/ɪt ɪz/", "phr.", "它是（指肢体语言）"], "asas": ["just as important as", "/dʒʌst əz ɪmˈpɔːtnt əz/", "phr.", "和……一样重要"], "words": ["your words", "/jɔː wɜːdz/", "n.", "你说的话"], "dont": ["Don’t be nervous", "/dəʊnt bi ˈnɜːvəs/", "phr.", "不要紧张"], "stand": ["Stand up straight", "/stænd ʌp streɪt/", "phr.", "站直"], "smile": ["smile", "/smaɪl/", "v.", "微笑"], "and": ["and", "/ənd/", "conj.", "并且"], "beyou": ["be yourself", "/bi jɔːˈself/", "phr.", "做你自己"], "have": ["you have a lot", "/juː hæv ə lɒt/", "phr.", "你有很多"], "offer": ["to offer", "/tu ˈɒfə/", "v.", "可以拿出来、贡献的"], "if": ["If", "/ɪf/", "conj.", "如果"], "you1": ["you", "/juː/", "pron.", "你（泛指）"], "really": ["really", "/ˈriːəli/", "adv.", "真正地"], "workat": ["work at it", "/wɜːk ət ɪt/", "phr.", "在改善交谈这件事上下功夫"], "you2": ["you", "/juː/", "pron.", "你（泛指）"], "willfind": ["will find", "/wɪl faɪnd/", "v.", "会发现"], "having": ["having conversations", "/ˈhævɪŋ ˌkɒnvəˈseɪʃnz/", "n.", "和人谈话"], "easier": ["much easier", "/mʌtʃ ˈiːziə/", "adj.", "容易得多"]}, "noteOf": {"0": "no4", "1": "pay", "2": "pay", "3": "pay", "4": "body", "5": "body", "6": "body", "7": "sometimes", "8": "itis", "9": "itis", "10": "asas", "11": "asas", "12": "asas", "13": "asas", "14": "words", "15": "words", "16": "dont", "17": "dont", "18": "dont", "19": "stand", "20": "stand", "21": "stand", "22": "smile", "23": "and", "24": "beyou", "25": "beyou", "26": "have", "27": "have", "28": "have", "29": "offer", "30": "offer", "31": "if", "32": "you1", "33": "really", "34": "workat", "35": "workat", "36": "workat", "37": "you2", "38": "willfind", "39": "willfind", "40": "having", "41": "having", "42": "easier", "43": "easier"}, "anat": {"1": [{"id": "some", "parts": [["Sometimes", "ink"]], "kind": "next", "q": "How often? 多久一次？", "g": "有时", "gl": "频度状语", "ps": [7]}, {"id": "imp", "parts": [["it is just as important", "bal"]], "kind": "trunk", "ref": "bal", "g": "它（肢体语言）同样重要", "gl": "主语 + 系动词 + 表语；it 指 body language", "ps": [8, 9, 10, 11, 12]}, {"id": "as", "parts": [["as your words.", "bal"]], "kind": "mod", "head": "imp", "ref": "bal", "q": "As important as what? 和什么一样重要？", "g": "和你说的话一样", "gl": "as + 形容词原级 + as：同级比较", "ps": [13, 14, 15]}], "4": [{"id": "if", "parts": [["If you really work at it,", "bal"]], "kind": "next", "ref": "bal", "q": "On what condition? 在什么条件下？", "g": "如果你真的在改善交谈这件事上下功夫", "gl": "条件状语从句（if + 一般现在时）", "ps": [31, 32, 33, 34, 35, 36]}, {"id": "find", "parts": [["you will find having conversations", "ink"]], "kind": "trunk", "g": "你会发现和人谈话", "gl": "主语 + 谓语（will + 动词原形）+ 宾语（动名词短语）", "ps": [37, 38, 39, 40, 41]}, {"id": "easy", "parts": [["much easier.", "ink"]], "kind": "mod", "head": "find", "q": "Find it how? 觉得它怎么样？", "g": "容易得多", "gl": "宾语补足语（much + 比较级）", "ps": [42, 43]}]}, "marks": [[["box", [1, 2, 3]]], [["box", [11]], ["box", [13]]], [["box", [16]]], [["under", [19, 20, 21]], ["under", [22]], ["under", [24, 25]]], [["box", [31]], ["box", [38]]]], "actors": {"bal": ["body", [4, 5, 6], "your body language"]}, "routes": {"bal": {"4": "body language", "5": "body language", "6": "body language", "16": "Don’t be nervous", "17": "Don’t be nervous", "18": "Don’t be nervous", "19": "Stand up straight", "20": "Stand up straight", "21": "Stand up straight", "22": "smile", "24": "be yourself", "25": "be yourself"}}, "key": "p5", "words": [{"w": "4. ", "b": [154, 1523, 181, 1563], "pg": 84, "s": 0.0, "e": 0.8}, {"w": "Pay", "b": [188, 1523, 236, 1563], "pg": 84, "s": 0.96, "e": 1.14}, {"w": "attention", "b": [244, 1523, 373, 1563], "pg": 84, "s": 1.14, "e": 1.58}, {"w": "to", "b": [380, 1523, 409, 1563], "pg": 84, "s": 1.58, "e": 1.84}, {"w": "your", "b": [417, 1523, 480, 1563], "pg": 84, "s": 1.84, "e": 1.94}, {"w": "body", "b": [488, 1523, 559, 1563], "pg": 84, "s": 1.94, "e": 2.2}, {"w": "language.", "b": [567, 1523, 705, 1563], "pg": 84, "s": 2.2, "e": 2.74}, {"w": "Sometimes", "b": [711, 1523, 867, 1563], "pg": 84, "s": 3.06, "e": 3.62}, {"w": "it", "b": [875, 1523, 894, 1563], "pg": 84, "s": 3.62, "e": 4.02}, {"w": "is", "b": [187, 1567, 208, 1607], "pg": 84, "s": 4.02, "e": 4.16}, {"w": "just", "b": [214, 1567, 264, 1607], "pg": 84, "s": 4.16, "e": 4.38}, {"w": "as", "b": [270, 1567, 299, 1607], "pg": 84, "s": 4.38, "e": 4.6}, {"w": "important", "b": [305, 1567, 446, 1607], "pg": 84, "s": 4.6, "e": 5.06}, {"w": "as", "b": [452, 1567, 481, 1607], "pg": 84, "s": 5.06, "e": 5.42}, {"w": "your", "b": [486, 1567, 549, 1607], "pg": 84, "s": 5.42, "e": 5.56}, {"w": "words.", "b": [555, 1567, 647, 1607], "pg": 84, "s": 5.56, "e": 6.02}, {"w": "Don’t", "b": [652, 1567, 728, 1607], "pg": 84, "s": 6.36, "e": 6.9}, {"w": "be", "b": [733, 1567, 769, 1607], "pg": 84, "s": 6.9, "e": 7.02}, {"w": "nervous.", "b": [775, 1567, 894, 1607], "pg": 84, "s": 7.02, "e": 7.38}, {"w": "Stand", "b": [187, 1612, 268, 1652], "pg": 84, "s": 7.9, "e": 8.46}, {"w": "up", "b": [274, 1612, 311, 1652], "pg": 84, "s": 8.46, "e": 8.66}, {"w": "straight,", "b": [318, 1612, 431, 1652], "pg": 84, "s": 8.66, "e": 9.04}, {"w": "smile,", "b": [438, 1612, 517, 1652], "pg": 84, "s": 9.32, "e": 9.88}, {"w": "and", "b": [524, 1612, 577, 1652], "pg": 84, "s": 10.08, "e": 10.16}, {"w": "be", "b": [583, 1612, 619, 1652], "pg": 84, "s": 10.16, "e": 10.3}, {"w": "yourself—you", "b": [625, 1612, 821, 1652], "pg": 84, "s": 10.3, "e": 11.34}, {"w": "have", "b": [827, 1612, 894, 1652], "pg": 84, "s": 11.34, "e": 11.54}, {"w": "a", "b": [187, 1656, 203, 1696], "pg": 84, "s": 11.54, "e": 11.68}, {"w": "lot", "b": [210, 1656, 247, 1696], "pg": 84, "s": 11.68, "e": 11.84}, {"w": "to", "b": [254, 1656, 284, 1696], "pg": 84, "s": 11.84, "e": 12.0}, {"w": "offer.", "b": [291, 1656, 361, 1696], "pg": 84, "s": 12.0, "e": 12.32}, {"w": "If", "b": [154, 1717, 172, 1757], "pg": 84, "s": 12.6, "e": 13.02}, {"w": "you", "b": [179, 1717, 231, 1757], "pg": 84, "s": 13.02, "e": 13.14}, {"w": "really", "b": [238, 1717, 313, 1757], "pg": 84, "s": 13.14, "e": 13.4}, {"w": "work", "b": [320, 1717, 389, 1757], "pg": 84, "s": 13.4, "e": 13.7}, {"w": "at", "b": [396, 1717, 423, 1757], "pg": 84, "s": 13.7, "e": 13.86}, {"w": "it,", "b": [430, 1717, 456, 1757], "pg": 84, "s": 13.86, "e": 14.02}, {"w": "you", "b": [463, 1717, 515, 1757], "pg": 84, "s": 14.12, "e": 14.3}, {"w": "will", "b": [522, 1717, 570, 1757], "pg": 84, "s": 14.3, "e": 14.44}, {"w": "find", "b": [577, 1717, 632, 1757], "pg": 84, "s": 14.44, "e": 14.72}, {"w": "having", "b": [639, 1717, 735, 1757], "pg": 84, "s": 14.72, "e": 15.06}, {"w": "conversations", "b": [742, 1717, 934, 1757], "pg": 84, "s": 15.06, "e": 15.8}, {"w": "much", "b": [941, 1717, 1021, 1757], "pg": 84, "s": 15.8, "e": 16.2}, {"w": "easier.", "b": [1028, 1717, 1115, 1757], "pg": 84, "s": 16.2, "e": 16.64}], "page": 84, "file": "p5.m4a"},
};
// PARA>>
const IS5 = (k) => k === 'p5' && !PARA_DATA.p5 && !!PARA_DATA.p6;          // 肖邦第 5 段走自己的老路；别的课全部走通用的段落数据
const PKEYS = (PARA_DATA.p6 && !PARA_DATA.p5 ? [...Object.keys(PARA_DATA), 'p5'] : Object.keys(PARA_DATA)).sort((a, b) => +a.slice(1) - +b.slice(1)), NP = PKEYS.length;
const START = (() => { try { const q = new URLSearchParams(location.search).get('para'); return q && /^[1-9]$/.test(q) ? 'p' + q : 'p1'; } catch { return 'p1'; } })();          // 打开时从第几段开始（默认第 1 段；?para=5 直接到第 5 段）

export default {
  id: 'u8talk',
  fig: 'Section B 1b',
  title: "How to Make a Better Conversation（怎样聊得更好）",
  flow: 'explore',
  ask: "How can we communicate better?",
  need: '跟着朗读，书中间长出一座小剧场；每句读完停下来，点书上的词、点戏里的人。',
  conclusion: { crops: [{ page: 84, rect: [50, 184, 458, 636] }], quote: "Stand up straight, smile, and be yourself—you have a lot to offer.", src: "课本 · Unit 8 Section B" },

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
    // ── How to Make a Better Conversation（八上 Unit 8 Section B）：学校活动室的一角，一次课后的新生见面会。小林（有点害羞）和新同学 Amy 第一次见面，每一条建议都由他们俩在这里真的做一遍。
    //   活动室：一块方圆的木地板从书页上隆起；后墙左边一扇门，中间一张铺白布的长桌摆着饮料和纸杯，右边一扇大窗（下午的阳光斜照进来）；左边一截墙。后面两对同学在聊（远、淡）。
    //   第 2 段 Amy 抱着她的画板在说；Listen carefully：小林身子前倾、点头；show interest：他眼睛亮起来；
    //     If you are a good listener（条件）：他认真听、点头 → you will find some good points（结果）：Amy 把画板转过来，小林看着画上那只红色的小鸟，托着下巴想问什么；
    //     if someone tells you their hobby and you can ask questions about it（两个条件）：Amy 指着画说她的画，小林指着那只鸟问 → they will surely be happy（结果）：Amy 笑出声，更起劲地接着说。
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.50;
    const SX = { pops: new Set(), walks: [] };
    // ── 尺寸：两个主角高 TK.H；台面坐标 x 右、z 朝镜头、y 上
    const TK = { H: 0.31, DIR: [0, 0.52, 0.854], FY: 0.02, BW: 0.34, BH: 0.25 };
    const tkSS = (t) => t * t * (3 - 2 * t), tkC = (t) => Math.min(1, Math.max(0, t)), tkL = (a, b, k) => a + (b - a) * k;
    const tkRk = (T, a, b) => tkSS(tkC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const tkWin = (T, a, b, c, d) => tkRk(T, a, b) * (1 - tkRk(T, c, d));          // a…b 进、c…d 出
    const tkV = (x, y, z) => new V3(x, y, z);
    const tkSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const tkFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const TKP = { lin: [-0.14, 0.13], amy: [0.14, 0.11], wallZ: -0.29, wallX: -0.385, wallH: 0.33, door: -0.3, win: [0.2, 0.27, 0.13, 0.1], table: [-0.11, -0.235] };          // 两个主角站的位置；后墙、左墙；门、窗（中心 x、宽、高、窗台高）；长桌
    // ── 脸：照引擎的画法（同样的眼睛、眉毛、嘴的位置），这一课画大一号，另加几种：眼睛一亮、说话时张开的嘴
    const tkFaceTex = (e) => canvasTex(256, 216, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.lineCap = 'round'; x.lineJoin = 'round';
      const ink = '#24170f', lip = '#8a3428', EX = 33, EY = 90;          // 这一课表情是重点：眼睛、眉毛、嘴都比引擎默认的大一号、粗一号，投屏也读得出
      const blush = (a) => { for (const sx of [-1, 1]) { const g = x.createRadialGradient(128 + sx * 47, 124, 1, 128 + sx * 47, 124, 19); g.addColorStop(0, `rgba(226,116,104,${a})`); g.addColorStop(1, 'rgba(226,116,104,0)'); x.fillStyle = g; x.fillRect(128 + sx * 47 - 20, 104, 40, 40); } };
      const eye = (rx, ry, dy = 0, big = false) => { for (const sx of [-1, 1]) { x.fillStyle = ink; x.beginPath(); x.ellipse(128 + sx * EX, EY + dy, rx, ry, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.96)'; x.beginPath(); x.arc(128 + sx * EX + rx * 0.3, EY + dy - ry * 0.36, Math.max(1.8, rx * (big ? 0.46 : 0.34)), 0, 7); x.fill(); if (big) { x.beginPath(); x.arc(128 + sx * EX - rx * 0.32, EY + dy + ry * 0.34, rx * 0.2, 0, 7); x.fill(); } } };
      const shut = (up) => { x.strokeStyle = ink; x.lineWidth = 6.5; for (const sx of [-1, 1]) { x.beginPath(); if (up) x.arc(128 + sx * EX, EY + 6, 11, Math.PI * 1.12, Math.PI * 1.88); else x.arc(128 + sx * EX, EY - 6, 11, Math.PI * 0.12, Math.PI * 0.88); x.stroke(); } };
      const brows = (lift = 0, tilt = 0) => { x.strokeStyle = ink; x.lineWidth = 7; for (const sx of [-1, 1]) { x.beginPath(); x.moveTo(128 + sx * (EX - 13), 62 - lift + tilt * 6); x.quadraticCurveTo(128 + sx * EX, 57 - lift - 2, 128 + sx * (EX + 13), 62 - lift - tilt * 2); x.stroke(); } };          // tilt > 0：眉头压低（专注、生气）；< 0：眉头抬起（关切、发愁）
      const mouth = (kind) => {
        x.strokeStyle = lip; x.fillStyle = lip; x.lineWidth = 6;
        if (kind === 'soft') { x.beginPath(); x.arc(128, 150, 13, Math.PI * 0.28, Math.PI * 0.72); x.stroke(); }
        else if (kind === 'smile') { x.beginPath(); x.arc(128, 144, 19, Math.PI * 0.18, Math.PI * 0.82); x.stroke(); }
        else if (kind === 'open') { x.beginPath(); x.moveTo(106, 148); x.quadraticCurveTo(128, 190, 150, 148); x.closePath(); x.fill(); x.fillStyle = '#d87c70'; x.beginPath(); x.ellipse(128, 166, 10, 5, 0, 0, 7); x.fill(); }
        else if (kind === 'talk') { x.beginPath(); x.moveTo(112, 150); x.quadraticCurveTo(128, 176, 144, 150); x.closePath(); x.fill(); }          // 说话时张开的嘴（比大笑小）
        else if (kind === 'talkS') { x.beginPath(); x.ellipse(128, 157, 10, 7, 0, 0, 7); x.fill(); }
        else if (kind === 'o') { x.beginPath(); x.ellipse(128, 160, 8, 11, 0, 0, 7); x.fill(); }
        else if (kind === 'line') { x.beginPath(); x.moveTo(114, 158); x.lineTo(142, 158); x.stroke(); }
        else if (kind === 'down') { x.beginPath(); x.arc(128, 176, 16, Math.PI * 1.22, Math.PI * 1.78); x.stroke(); }
        else if (kind === 'wavy') { x.beginPath(); x.moveTo(112, 158); x.quadraticCurveTo(118, 151, 124, 158); x.quadraticCurveTo(130, 165, 136, 158); x.quadraticCurveTo(140, 153, 144, 157); x.stroke(); }          // 紧张时抿着的、歪歪扭扭的嘴
        else if (kind === 'grit') { x.beginPath(); x.moveTo(110, 160); x.quadraticCurveTo(128, 154, 146, 162); x.stroke(); }          // 尴尬：嘴角往两边扯、一边低
        else if (kind === 'grin') { x.beginPath(); x.moveTo(98, 142); x.quadraticCurveTo(128, 196, 158, 142); x.closePath(); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(102, 145); x.quadraticCurveTo(128, 160, 154, 145); x.lineTo(150, 151); x.quadraticCurveTo(128, 163, 106, 151); x.closePath(); x.fill(); }          // 假笑：咧得很大、一排牙
        else if (kind === 'side') { x.beginPath(); x.moveTo(118, 160); x.quadraticCurveTo(132, 154, 142, 152); x.stroke(); }          // 嘴撇向一边（想不明白）
      };
      const lids = (dy = 0) => { for (const sx of [-1, 1]) { x.fillStyle = ink; x.beginPath(); x.ellipse(128 + sx * EX, EY + 3 + dy, 7.5, 5.5, 0, 0, Math.PI); x.fill(); x.strokeStyle = ink; x.lineWidth = 6; x.beginPath(); x.moveTo(128 + sx * EX - 11, EY + 2 + dy); x.lineTo(128 + sx * EX + 11, EY + 2 + dy); x.stroke(); } };          // 半垂的眼皮：冷下来、不想再说
      const browsLR = (l, r) => { x.strokeStyle = ink; x.lineWidth = 7; [[-1, l], [1, r]].forEach(([sx, [lift, tilt]]) => { x.beginPath(); x.moveTo(128 + sx * (EX - 13), 62 - lift + tilt * 6); x.quadraticCurveTo(128 + sx * EX, 57 - lift - 2, 128 + sx * (EX + 13), 62 - lift - tilt * 2); x.stroke(); }); };
      const E = {
        neutral: () => { eye(7.5, 10); brows(); mouth('soft'); },
        blink: () => { shut(false); brows(); mouth('soft'); },
        listen: () => { eye(8, 10.5); brows(5, -0.25); mouth('soft'); },          // 认真听：眼睛睁着看对方，眉毛微微抬
        smile: () => { eye(7.5, 9.5); brows(3); mouth('smile'); blush(0.45); },
        joy: () => { shut(true); brows(6); mouth('open'); blush(0.6); },
        surprise: () => { eye(9.5, 12.5); brows(12); mouth('o'); },
        sad: () => { eye(6.5, 8.5, 2); brows(2, -1.6); mouth('down'); },
        focus: () => { shut(false); brows(0); mouth('soft'); },
        tkBright: () => { eye(10, 13, -1, true); brows(11, -0.3); mouth('smile'); blush(0.35); },          // 眼睛亮起来：眼睛睁大、两颗高光，眉毛扬起
        tkBrightO: () => { eye(10, 13, -1, true); brows(11, -0.3); mouth('talk'); blush(0.35); },
        tkSmileO: () => { eye(7.5, 9.5); brows(3); mouth('talk'); blush(0.45); },
        tkListenO: () => { eye(8, 10.5); brows(5, -0.25); mouth('talkS'); },
        tkNervous: () => { eye(6.5, 8.5, 3); brows(5, -1.4); mouth('wavy'); },          // 紧张：眼睛往下躲、眉头往上皱、嘴抿成一道弯弯
        tkNervousO: () => { eye(6.5, 8.5, 3); brows(5, -1.4); mouth('talkS'); },
        tkAwk: () => { eye(6.5, 8.5); brows(4, -1.6); mouth('grit'); },          // 尴尬、被冒犯：眉头皱起、嘴角扯开
        tkCross: () => { eye(7, 8, 1); brows(-1, 1.5); mouth('down'); },          // 不同意、要争起来：眉头压下、嘴角往下
        tkCrossO: () => { eye(7, 8, 1); brows(-1, 1.5); mouth('talk'); },
        tkPuzzled: () => { eye(7.5, 10); browsLR([1, 0.8], [12, -0.4]); mouth('side'); },          // 不懂：一边眉毛挑高、嘴撇向一边
        tkFake: () => { eye(6, 6); brows(12); mouth('grin'); },          // 假装客气：咧着大嘴、眼睛却没笑
        tkCool: () => { lids(); brows(-1, 0.3); mouth('line'); },          // 看出来了：眼皮半垂、嘴抿成一条线
        tkSincere: () => { eye(8, 10.5, 0, true); brows(6, -0.5); mouth('smile'); blush(0.35); },          // 真诚：眼睛看着对方、亮着，嘴角自然地笑
        tkSincereO: () => { eye(8, 10.5, 0, true); brows(6, -0.5); mouth('talk'); blush(0.35); },
      };
      (E[e] || E.neutral)();
    });
    for (const k of ['neutral', 'blink', 'listen', 'smile', 'joy', 'surprise', 'sad', 'focus', 'tkBright', 'tkBrightO', 'tkSmileO', 'tkListenO', 'tkNervous', 'tkNervousO', 'tkAwk', 'tkCross', 'tkCrossO', 'tkPuzzled', 'tkFake', 'tkCool', 'tkSincere', 'tkSincereO']) FACE_TEX[k] = tkFaceTex(k);          // 换掉引擎缓存里的脸贴图（只在这一课里）：引擎换表情、眨眼时用的都是这一套
    const TALKO = { smile: 'tkSmileO', tkBright: 'tkBrightO', listen: 'tkListenO', tkNervous: 'tkNervousO', tkCross: 'tkCrossO', tkSincere: 'tkSincereO' };
    const tkFace = (F, base, talk = 0, T = 0) => {          // 表情先眨一下眼再换；说话时嘴一张一合（按朗读时间算，停下来嘴也停）
      if (F.tkBase !== base) { F.tkBase = base; F.tkHold = SX.t + 0.13; if (SX.ff) setFace(F, base); else exprTo(F, base); return; }
      if (!SX.ff && SX.t < F.tkHold) return;
      const open = talk > 0.5 && TALKO[base] && Math.sin(T * 19 + F.H * 7) + 0.7 * Math.sin(T * 11.3) > 0.15, key = open ? TALKO[base] : base;
      if (F.face !== key) { F.face = key; if (!F.blinkNow) F.faceM.map = faceTex(key); }
    };
    // ── 人
    const tkPerson = (H, o = {}) => {
      const env = !!o.env, mats = [], mk = (c, r = 0.8, e = {}) => { const m = env ? envM(c, r, e) : M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xe8c4a0, 0.62), top = mk(o.top ?? 0x34405e, 0.78), legs = mk(o.legs ?? 0x2a2c34, 0.8), shin = o.shin != null ? mk(o.shin, 0.8) : legs, shoe = mk(o.shoe ?? 0x1c1a1a, 0.5);
      const P = body(H, { thigh: legs, shin, foot: shoe, torso: top, upper: top, fore: top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; if (P.faceM && !env) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x1f1712, 0.9); hairCap(P, hair).rotation.x = o.hairTilt ?? -0.38;          // 主角的发际线往后收一点：脸大，眼睛眉毛都要露出来
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.008 * H, 0.054 * H, 0.03 * H); f.scale.set(1.9, 0.55, 1.0); f.rotation.z = -0.22; f.rotation.x = -0.25; }          // 刘海偏上：眼睛露出来
      if (o.tuft) { const f = mesh(new THREE.ConeGeometry(0.012 * H, 0.034 * H, 6), hair, P.head, -0.01 * H, 0.07 * H, -0.01 * H); f.rotation.z = 0.5; }
      if (o.longHair) { const lh = mesh(new THREE.SphereGeometry(0.056 * H, 16, 12), hair, P.head, 0, -0.035 * H, -0.03 * H); lh.scale.set(1.08, 1.55, 0.72); for (const sx of [-1, 1]) { const s = mesh(new THREE.SphereGeometry(0.022 * H, 10, 8), hair, P.head, sx * 0.048 * H, -0.04 * H, -0.004 * H); s.scale.set(0.7, 2.0, 0.9); } }          // 披肩的长发、两边垂下来的两缕
      if (o.pony) for (let i = 0; i < 4; i++) { const b = mesh(new THREE.SphereGeometry(0.02 * H * (1 - i * 0.14), 10, 8), hair, P.head, 0, 0.025 * H - i * 0.03 * H, -0.062 * H - i * 0.006 * H); b.scale.set(1, 1.3, 1); }
      if (o.skirt != null) { const sk = (P.skirt = joint(P.hips, 0, 0.055 * H, 0)); mesh(skirtGeo(H, 0, 0.07, 0.115, 0.2, 0.08), mk(o.skirt, 0.75, { side: THREE.DoubleSide }), sk); }          // 过膝的褶裙
      if (o.zip != null) { const wz = mk(o.zip, 0.7); mesh(new THREE.BoxGeometry(0.012 * H, 0.2 * H, 0.004 * H), wz, P.spine, 0, 0.19 * H, 0.05 * H).rotation.x = -0.06; const c = mesh(new THREE.TorusGeometry(0.026 * H, 0.007 * H, 6, 18), wz, P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2; for (const sj of P.sh) mesh(new THREE.BoxGeometry(0.008 * H, 0.15 * H, 0.03 * H), wz, sj, 0, -0.08 * H, 0); }          // 校服：白拉链、白领、袖子外侧一道白
      if (o.collar != null) { const cm = mk(o.collar, 0.7); for (const sx of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.04 * H, 0.004 * H, 0.03 * H), cm, P.spine, sx * 0.022 * H, 0.305 * H, 0.03 * H); c.rotation.set(0.5, 0, sx * 0.35); } }          // 毛衣里露出的白衬衫领子
      if (o.cup) { const cm = mk(0xf2efe8, 0.6), cup = mesh(new THREE.CylinderGeometry(0.018 * H, 0.014 * H, 0.04 * H, 12), cm, P.hand[1], 0, -0.02 * H, 0.012 * H); cup.rotation.x = 0.1; }          // 手里一个纸杯
      if (!env) { for (const m of mats) m.userData.inkFg = true; P.head.scale.setScalar(1.4); }          // 主角头再大一点（雾灰的人物本来就头略大）：表情是这一课的重点
      else P.root.traverse((o) => { if (o.isMesh) o.userData.noOutline = true; });          // 背景的人不描线：退到后面去
      P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); P.tkBase = o.face || 'smile'; return P;
    };
    const tkTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * F.root.scale.y + dy, 0);
    const tkFaceYaw = (me, other, ang = 0.68) => Math.sign(other[0] - me[0]) * ang;          // 两个人面对面，又都朝镜头转过来不少（舞台上的四分之三侧脸：表情看得清）
    const tkStand = (F, x, z, yaw, dt) => { F.root.visible = true; F.root.position.x = x; F.root.position.z = z; F.baseY = (TK.FY + 0.0003 - 0.0195 * F.H) * tkSS(SX.placeK); const d = Math.atan2(Math.sin(yaw - F.root.rotation.y), Math.cos(yaw - F.root.rotation.y)); F.root.rotation.y = SX.ff ? yaw : F.root.rotation.y + d * Math.min(1, dt * 6); };
    // ── 声音：只在有意义的那一下自己合成（Amy 笑出声）；只在朗读时响，拖动、快进时不响
    const tkSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      if (kind === 'laugh') {          // 一串轻快的“哈哈哈”：带共振峰的人声，音高一声比一声低，夹一点气声
        [[0, 560, 0.1], [0.16, 530, 0.1], [0.31, 500, 0.11], [0.47, 450, 0.16]].forEach(([dt, f, len]) => {
          const t = t0 + dt, o = c.createOscillator(), f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter(), g = c.createGain(), g2 = c.createGain();
          o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.06, t); o.frequency.exponentialRampToValueAtTime(f * 0.92, t + len);
          f1.type = 'bandpass'; f1.frequency.value = 950; f1.Q.value = 5; f2.type = 'bandpass'; f2.frequency.value = 1700; f2.Q.value = 7;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.11, t + 0.018); g.gain.exponentialRampToValueAtTime(0.0001, t + len); g2.gain.value = 0.6;
          o.connect(f1).connect(g); o.connect(f2).connect(g2).connect(g); g.connect(SND.out); o.start(t); o.stop(t + len + 0.03);
          const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.08), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
          const n = c.createBufferSource(), nf = c.createBiquadFilter(), ng = c.createGain(); n.buffer = b; nf.type = 'highpass'; nf.frequency.value = 1800; ng.gain.value = 0.025; n.connect(nf).connect(ng).connect(SND.out); n.start(t); n.stop(t + 0.08);
        });
      }
    };
    // ── 材质、贴图
    const tkMats = () => {
      const T = (SX.mat = {});
      T.floorTex = canvasTex(1024, 744, (x, w, h) => { x.fillStyle = '#c99d6c'; x.fillRect(0, 0, w, h); const n = 18; for (let r = 0; r < n; r++) { const y0 = (r * h) / n, off = (r * 173) % w; x.fillStyle = r % 2 ? 'rgba(110,80,50,0.07)' : 'rgba(255,245,225,0.09)'; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(96,70,44,0.32)'; x.fillRect(0, y0, w, 2); for (let c = 0; c < 3; c++) x.fillRect((off + (c * w) / 2.7) % w, y0, 2, h / n); for (let k = 0; k < 14; k++) { x.fillStyle = 'rgba(120,88,58,0.06)'; x.fillRect((off * 3 + k * 71) % w, y0 + ((k * 13) % Math.max(1, Math.round(h / n - 4))) + 2, 40 + (k % 5) * 18, 1.5); } } });          // 浅色木地板：一条条长木板，接缝错开，淡淡的木纹
      T.floor = M(0xffffff, 0.85, { map: T.floorTex }); T.floor.userData.inkKeepTextures = true; T.floor.userData.inkFg = true; T.floorSide = tkFg(M(0x8a6444, 0.85));          // 暖色的木地板（保住颜色，和雾灰的墙拉开）；地板的侧面深一点
      T.wall = envM(0xe6e3da, 0.92); T.wall2 = envM(0xdedbd2, 0.92); T.trim = envM(0xf3f1ea, 0.8); T.skirting = envM(0xa8aaa6, 0.8); T.doorM = envM(0xb9a68c, 0.7); T.knob = envM(0x8a8f94, 0.4);
      T.sky = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, map: canvasTex(512, 320, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#a9c7de'); g.addColorStop(1, '#e3edf3'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (const [cx, cy, s] of [[120, 90, 1], [330, 60, 0.8], [430, 150, 0.6]]) { x.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(cx + (i - 2.5) * 22 * s, cy + Math.sin(i * 1.7) * 6 * s, 30 * s, 18 * s, 0, 0, 7); x.fill(); } } x.fillStyle = 'rgba(140,160,150,0.55)'; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 24; i++) x.lineTo((i * w) / 24, h - 50 - Math.sin(i * 1.3) * 14 - Math.sin(i * 0.55) * 18); x.lineTo(w, h); x.fill(); }), emissive: 0xffffff, emissiveIntensity: 0.55 });          // 窗外：淡蓝的天、几朵白云、远处一排树
      T.sky.emissiveMap = T.sky.map; T.sky.userData.inkKeepTextures = true; T.sky.userData.base = new THREE.Color(1, 1, 1);
      T.cloth = envM(0xf1efea, 0.9); T.tableLeg = envM(0x8d9196, 0.5); T.cupM = envM(0xf4f1ea, 0.6); T.juice = envM(0xe0a85a, 0.5); T.juice2 = envM(0xc7d58c, 0.5); T.glass = envM(0xdfe7ea, 0.15, { transparent: true, opacity: 0.55 }); T.plate = envM(0xf6f4ef, 0.5); T.cookie = envM(0xc89a62, 0.85);
      // 画板：深灰的板背，正面夹着一张水彩画（远山、一棵树、一根伸出来的树枝；那只红色的小鸟另做成立体的一片贴在枝上）
      T.boardBack = tkFg(M(0x55606a, 0.6)); T.boardEdge = tkFg(M(0xcdb08a, 0.6)); T.clip = tkFg(M(0x9aa1a8, 0.35));
      T.paint = M(0xffffff, 0.85, { map: canvasTex(512, 376, (x, w, h) => {
        x.fillStyle = '#f5f1e6'; x.fillRect(0, 0, w, h);
        const sky = x.createLinearGradient(0, 0, 0, h * 0.6); sky.addColorStop(0, 'rgba(150,186,212,0.55)'); sky.addColorStop(1, 'rgba(190,212,226,0.15)'); x.fillStyle = sky; x.fillRect(18, 18, w - 36, h * 0.62);
        x.fillStyle = 'rgba(150,170,176,0.55)'; x.beginPath(); x.moveTo(18, h * 0.62); for (let i = 0; i <= 20; i++) x.lineTo(18 + (i * (w - 36)) / 20, h * 0.5 - Math.sin(i * 0.7) * 26 - Math.sin(i * 1.9) * 8); x.lineTo(w - 18, h * 0.62); x.fill();          // 远山
        x.fillStyle = 'rgba(140,168,112,0.6)'; x.beginPath(); x.moveTo(18, h - 18); x.lineTo(18, h * 0.66); for (let i = 0; i <= 20; i++) x.lineTo(18 + (i * (w - 36)) / 20, h * 0.66 - Math.sin(i * 0.4 + 1) * 16); x.lineTo(w - 18, h - 18); x.fill();          // 草坡
        x.strokeStyle = 'rgba(80,64,50,0.9)'; x.lineCap = 'round'; x.lineWidth = 10; x.beginPath(); x.moveTo(w * 0.28, h - 30); x.quadraticCurveTo(w * 0.3, h * 0.55, w * 0.26, h * 0.3); x.stroke();
        x.lineWidth = 5; x.beginPath(); x.moveTo(w * 0.285, h * 0.46); x.quadraticCurveTo(w * 0.5, h * 0.37, w * 0.8, h * 0.4); x.stroke(); x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.27, h * 0.36); x.lineTo(w * 0.17, h * 0.26); x.stroke();          // 树干、伸向右边的一根枝
        for (const [cx, cy, r] of [[0.26, 0.24, 62], [0.17, 0.3, 46], [0.35, 0.3, 48], [0.22, 0.14, 40]]) { x.fillStyle = 'rgba(112,142,98,0.55)'; x.beginPath(); x.arc(w * cx, h * cy, r, 0, 7); x.fill(); }
        x.strokeStyle = 'rgba(60,60,60,0.25)'; x.lineWidth = 1.5; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(w * (0.66 + i * 0.06), h * 0.2 + i * 6); x.quadraticCurveTo(w * (0.68 + i * 0.06), h * 0.18, w * (0.7 + i * 0.06), h * 0.2 + i * 6); x.stroke(); }          // 远处几只飞鸟的笔触
        x.strokeStyle = 'rgba(70,60,52,0.5)'; x.lineWidth = 2; x.strokeRect(18, 18, w - 36, h - 36);
      }) });
      T.paint.userData.inkKeepTextures = true; T.paint.userData.inkFg = true; T.paint.userData.base = new THREE.Color(1, 1, 1);
      T.bird = tkFg(M(0xd23a30, 0.55, { emissive: 0xff5a40, emissiveIntensity: 0 })); T.birdDk = tkFg(M(0x3a3230, 0.6));
    };
    // ── 底座：一块方圆的木地板从书页上隆起（四角饱满，墙放得下），边缘落回书页
    const tkBase = (o) => {
      const rx = o.rx, rz = o.rz, n = o.n ?? 3.4, wob = o.wob ?? 0.03, seed = o.seed ?? 2, rise = o.rise ?? 0.1, hh = o.h, NS = 180, NR = 30;
      const nz = (a) => { let v = 0; for (let k = 1; k <= 4; k++) v += Math.sin(a * (k * 2 + 1) + seed * (k * 1.7 + 0.3)) / (k * 1.6); return v; };
      const sq = (a) => 1 / Math.pow(Math.pow(Math.abs(Math.cos(a)), n) + Math.pow(Math.abs(Math.sin(a)), n), 1 / n), bnd = (a) => sq(a) * (1 + wob * nz(a));
      const pos = [0, hh, 0], uv = [0.5, 0.5], idx = [];
      for (let r = 1; r <= NR; r++) for (let i = 0; i < NS; i++) { const a = (i / NS) * Math.PI * 2, t = r / NR, b = bnd(a), e = 1 - THREE.MathUtils.smoothstep(t, 1 - rise, 1), x = Math.cos(a) * rx * b * t, z = Math.sin(a) * rz * b * t; pos.push(x, hh * e + 0.0006 * (1 - t), z); uv.push(0.5 + x / (2.3 * rx), 0.5 - z / (2.3 * rz)); }
      for (let i = 0; i < NS; i++) idx.push(0, 1 + ((i + 1) % NS), 1 + i);
      for (let r = 1; r < NR; r++) for (let i = 0; i < NS; i++) { const a0 = 1 + (r - 1) * NS + i, a1 = 1 + (r - 1) * NS + ((i + 1) % NS), b0 = a0 + NS, b1 = a1 + NS; idx.push(a0, a1, b1, a0, b1, b0); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      const g = new THREE.Group(), top = new THREE.Mesh(geo, o.mat); top.receiveShadow = true; top.raycast = () => {}; top.userData.noFrame = true; top.userData.noOutline = true; g.add(top);
      const tex = canvasTex(256, 256, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(214,210,200,0.9)'); gr.addColorStop(1, 'rgba(214,210,200,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
      const wash = new THREE.Mesh(new THREE.PlaneGeometry(rx * 2.5, rz * 2.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false })); wash.rotation.x = -Math.PI / 2; wash.position.y = 0.0004; wash.raycast = () => {}; wash.userData.noFrame = true; wash.userData.noOutline = true; g.add(wash);
      return g;
    };
    // ── 地板：一间屋子的剖面——左边、后边和两面墙的外皮对齐（墙立在地板边上），右边和前沿收成直边；一块有厚度的木地板，从书页上立起来
    const TKF = { x0: -0.394, x1: 0.39, z0: -0.299, z1: 0.27 };
    const tkFloor = () => {
      const T = SX.mat, g = new THREE.Group(), w = TKF.x1 - TKF.x0, d = TKF.z1 - TKF.z0, cx = (TKF.x0 + TKF.x1) / 2, cz = (TKF.z0 + TKF.z1) / 2;
      const slab = tkSolid(new THREE.Mesh(new THREE.BoxGeometry(w, TK.FY, d), T.floorSide)); slab.position.set(cx, TK.FY / 2, cz); g.add(slab);
      const top = new THREE.Mesh(new THREE.PlaneGeometry(w, d), T.floor); top.rotation.x = -Math.PI / 2; top.position.set(cx, TK.FY + 0.0003, cz); top.receiveShadow = true; top.raycast = () => {}; top.userData.noFrame = true; top.userData.noOutline = true; g.add(top);
      return g;
    };
    // ── 活动室：后墙（门、长桌、窗）、左边一截墙
    const tkPart = (o, a, g) => { o.userData.a = a; g.add(o); return o; };
    const tkRoom = () => {
      const T = SX.mat, g = new THREE.Group(), parts = [], add = (o, a) => { parts.push(tkPart(o, a, g)); return o; }, W = TKP, bz = W.wallZ, L = W.wallX, R0 = 0.39, H = W.wallH;
      // 后墙：开一扇门、一扇窗（墙用几块拼出洞来）
      const wx = W.win[0], ww = W.win[1], wh = W.win[2], wy = W.win[3], dx = W.door, dw = 0.085, dh = 0.215;
      const wallSeg = (x0, x1, y0, y1) => { if (x1 - x0 < 1e-4 || y1 - y0 < 1e-4) return; const m = tkSolid(new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.018), T.wall)); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, bz); return m; };
      const back = new THREE.Group(); [wallSeg(L, dx - dw / 2, 0, H), wallSeg(dx - dw / 2, dx + dw / 2, dh, H), wallSeg(dx + dw / 2, wx - ww / 2, 0, H), wallSeg(wx - ww / 2, wx + ww / 2, 0, wy), wallSeg(wx - ww / 2, wx + ww / 2, wy + wh, H), wallSeg(wx + ww / 2, R0, 0, H)].forEach((m) => m && back.add(m));
      back.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(R0 - L, 0.014, 0.024), T.skirting)).translateX((L + R0) / 2).translateY(0.007).translateZ(bz + 0.006));          // 踢脚线
      back.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(R0 - L + 0.006, 0.012, 0.028), T.trim)).translateX((L + R0) / 2).translateY(H).translateZ(bz));
      add(back, 0);
      // 门：半开着的一扇木门，门框
      const door = new THREE.Group(); for (const sx of [-1, 1]) door.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.008, dh + 0.008, 0.026), T.trim)).translateX(dx + (sx * (dw + 0.008)) / 2).translateY(dh / 2).translateZ(bz)); door.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(dw + 0.016, 0.008, 0.026), T.trim)).translateX(dx).translateY(dh + 0.004).translateZ(bz));
      const leaf = new THREE.Group(); leaf.position.set(dx - dw / 2, 0, bz + 0.004); leaf.rotation.y = -1.15; leaf.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(dw - 0.004, dh - 0.004, 0.007), T.doorM)).translateX(dw / 2).translateY(dh / 2)); leaf.add(tkSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0045, 8, 6), T.knob)).translateX(dw - 0.012).translateY(0.1).translateZ(0.006)); door.add(leaf); SX.doorLeaf = leaf;
      { const out = tkSolid(new THREE.Mesh(new THREE.PlaneGeometry(dw, dh), envM(0xcfd2d0, 0.9))); out.position.set(dx, dh / 2, bz - 0.012); door.add(out); }          // 门外的走廊（淡灰）
      add(door, 0.15);
      // 窗：窗外的天、窗框、窗台
      const win = new THREE.Group(); { const s = tkSolid(new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), T.sky), false); s.position.set(wx, wy + wh / 2, bz - 0.006); s.userData.noOutline = true; win.add(s); }
      for (const sx of [-1, 0, 1]) win.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.008, wh + 0.008, 0.022), T.trim)).translateX(wx + (sx * ww) / 2).translateY(wy + wh / 2).translateZ(bz));
      for (const sy of [0, 0.55, 1]) win.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(ww + 0.008, 0.008, 0.022), T.trim)).translateX(wx).translateY(wy + sy * wh).translateZ(bz));
      win.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(ww + 0.03, 0.008, 0.034), T.trim)).translateX(wx).translateY(wy - 0.002).translateZ(bz + 0.012));
      add(win, 0.2); SX.win = win;
      // 左边一截墙
      const lw = new THREE.Group(), lz0 = bz - 0.009, lz1 = -0.02; lw.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.018, H, lz1 - lz0), T.wall2)).translateX(L).translateY(H / 2).translateZ((lz0 + lz1) / 2)); lw.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.014, lz1 - lz0), T.skirting)).translateX(L + 0.004).translateY(0.007).translateZ((lz0 + lz1) / 2)); lw.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.012, lz1 - lz0 + 0.006), T.trim)).translateX(L).translateY(H).translateZ((lz0 + lz1) / 2)); add(lw, 0.05);
      // 长桌：白桌布，两壶果汁、一排纸杯、一盘饼干
      const tb = new THREE.Group(), [tx, tz] = W.table, tw = 0.21, td = 0.06, th = 0.11; tb.position.set(tx, 0, tz);
      tb.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(tw, 0.004, td), T.cloth)).translateY(th)); tb.add(tkSolid(new THREE.Mesh(new THREE.BoxGeometry(tw, 0.03, 0.002), T.cloth)).translateY(th - 0.015).translateZ(td / 2));
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, th - 0.002, 6), T.tableLeg)).translateX(sx * (tw / 2 - 0.01)).translateY((th - 0.002) / 2).translateZ(sz * (td / 2 - 0.008)));
      for (const [jx, jm] of [[-0.075, T.juice], [0.06, T.juice2]]) { tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0095, 0.03, 14), T.glass)).translateX(jx).translateY(th + 0.017)); tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0078, 0.0088, 0.021, 14), jm)).translateX(jx).translateY(th + 0.0125)); }
      for (let i = 0; i < 6; i++) tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0035, 0.011, 10), T.cupM)).translateX(-0.045 + (i % 3) * 0.012).translateY(th + 0.0075).translateZ(i < 3 ? -0.008 : 0.008));
      tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.013, 0.003, 18), T.plate)).translateX(0.01).translateY(th + 0.003)); for (let i = 0; i < 5; i++) tb.add(tkSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.0018, 10), T.cookie)).translateX(0.01 + Math.cos(i * 1.3) * 0.007).translateY(th + 0.0055 + (i % 2) * 0.0015).translateZ(Math.sin(i * 1.3) * 0.007));
      add(tb, 0.3);
      return { g, parts };
    };
    // ── 画板（Amy 的爱好）：板背、木边、夹子、正面的画，那只红色的小鸟另做成一片贴在画上的枝头
    const tkBoard = () => {
      const T = SX.mat, H = TK.H, w = TK.BW * H, h = TK.BH * H, g = new THREE.Group();
      mesh(new THREE.BoxGeometry(w, h, 0.003), T.boardBack, g, 0, 0, -0.0005); for (const [sx, sy, bw, bh] of [[0, 1, w + 0.003, 0.003], [0, -1, w + 0.003, 0.003], [1, 0, 0.003, h], [-1, 0, 0.003, h]]) mesh(new THREE.BoxGeometry(bw, bh, 0.0042), T.boardEdge, g, (sx * w) / 2, (sy * h) / 2, 0);
      const pp = mesh(new THREE.PlaneGeometry(w * 0.92, h * 0.9), T.paint, g, 0, -h * 0.02, 0.0012); pp.userData.noOutline = true;
      mesh(new THREE.BoxGeometry(w * 0.22, 0.006, 0.004), T.clip, g, 0, h / 2 - 0.004, 0.002);
      const bs = new THREE.Shape(), s = 0.0105; bs.moveTo(-1.0 * s, 0.05 * s); bs.quadraticCurveTo(-0.6 * s, 0.75 * s, 0.15 * s, 0.6 * s); bs.quadraticCurveTo(0.55 * s, 0.95 * s, 0.85 * s, 0.6 * s); bs.lineTo(1.25 * s, 0.45 * s); bs.lineTo(0.85 * s, 0.32 * s); bs.quadraticCurveTo(0.7 * s, -0.45 * s, -0.1 * s, -0.4 * s); bs.lineTo(-0.55 * s, -0.2 * s); bs.lineTo(-1.45 * s, -0.55 * s); bs.lineTo(-1.1 * s, -0.05 * s); bs.closePath();          // 一只停在枝头的小鸟：圆身子、小头、尖嘴、翘起的尾巴
      const bird = new THREE.Group(); mesh(new THREE.ExtrudeGeometry(bs, { depth: 0.0012, bevelEnabled: false, curveSegments: 8 }), T.bird, bird); mesh(new THREE.SphereGeometry(0.0011, 6, 5), T.birdDk, bird, 0.62 * s, 0.62 * s, 0.0014);
      bird.position.set(w * 0.25, h * 0.07 + 0.008, 0.0016); g.add(bird); SX.bird = bird;          // 停在画上那根伸向右边的枝上
      g.visible = false; TH.add(g); return g;
    };
    // ── 第 3 段的话题：天气、运动、音乐、电影、食物、旅行，各是一样小东西，在两人之间一样样浮起来；第 4 段 Amy 说起的那样小林不懂的东西：一枚国际象棋的马
    const tkTopics = () => {
      const mk = (c, r = 0.7, e = {}) => tkFg(M(c, r, e)), O = {}, grp = () => { const g = new THREE.Group(); g.visible = false; TH.add(g); return g; };
      { const g = (O.cloud = grp()), sun = mk(0xf0c25a, 0.6, { emissive: 0xffc04a, emissiveIntensity: 0.45 }), cl = mk(0xf5f5f2, 0.9); mesh(new THREE.SphereGeometry(0.011, 16, 12), sun, g, 0.008, 0.008, -0.004); [[-0.012, -0.002, 0.009], [-0.002, 0.003, 0.012], [0.01, -0.001, 0.0095], [0.0, -0.006, 0.009]].forEach(([x, y, r]) => mesh(new THREE.SphereGeometry(r, 14, 10), cl, g, x, y, 0.004)); }          // 天气：一朵白云、后面露出半个太阳
      { const g = (O.ball = grp()), tex = canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#f4f3ef'; x.fillRect(0, 0, w, h); x.fillStyle = '#26262a'; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const cx = (i + (j % 2) * 0.5) * (w / 6), cy = (j + 0.5) * (h / 3); x.beginPath(); for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 - Math.PI / 2; x.lineTo(cx + Math.cos(a) * 12, cy + Math.sin(a) * 12 * (j === 1 ? 1 : 0.7)); } x.fill(); } }), m = mk(0xffffff, 0.6, { map: tex }); m.userData.inkKeepTextures = true; mesh(new THREE.SphereGeometry(0.016, 24, 16), m, g); }          // 运动：一只足球
      { const g = (O.phones = grp()), dk = mk(0x3d4148, 0.5), pad = mk(0x26282c, 0.8); const band = mesh(new THREE.TorusGeometry(0.016, 0.0022, 8, 28, Math.PI), dk, g, 0, 0.002, 0); band.rotation.z = 0; for (const sx of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.006, 18), pad, g, sx * 0.016, -0.002, 0); c.rotation.z = Math.PI / 2; } }          // 音乐：一副耳机
      { const g = (O.film = grp()), tex = canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#9ba1a7'; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill(); x.fillStyle = '#3a3d42'; for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; x.beginPath(); x.arc(64 + Math.cos(a) * 34, 64 + Math.sin(a) * 34, 14, 0, 7); x.fill(); } x.beginPath(); x.arc(64, 64, 8, 0, 7); x.fill(); }), face = mk(0xffffff, 0.5, { map: tex }), rim = mk(0x8a9096, 0.45), strip = mk(0x2c2c30, 0.6); face.userData.inkKeepTextures = true;
        const d = mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.004, 32), rim, g); d.rotation.x = Math.PI / 2; for (const sz of [1, -1]) { const f = mesh(new THREE.CircleGeometry(0.0168, 32), face, g, 0, 0, sz * 0.00205); if (sz < 0) f.rotation.y = Math.PI; } const st = mesh(new THREE.BoxGeometry(0.02, 0.008, 0.001), strip, g, 0.016, -0.015, 0.001); st.rotation.z = -0.25; }          // 电影：一盘胶片，拖出一截片子
      { const g = (O.bowl = grp()), wh = mk(0xf3f1ec, 0.4), nd = mk(0xe6cf98, 0.8), wood = mk(0x8a6440, 0.6); const b = mesh(new THREE.SphereGeometry(0.015, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), wh, g, 0, 0.004, 0); b.material.side = THREE.DoubleSide; mesh(new THREE.CylinderGeometry(0.0135, 0.0135, 0.002, 20), nd, g, 0, 0.002, 0); for (const sx of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.034, 6), wood, g, 0.004 + sx * 0.002, 0.012, 0); c.rotation.z = -0.6; } }          // 食物：一碗面、一双筷子
      { const g = (O.case = grp()), body = mk(0x6f8f96, 0.6), dk = mk(0x3e4a50, 0.6), lt = mk(0xd9d2c0, 0.7); mesh(new THREE.BoxGeometry(0.026, 0.02, 0.01), body, g); const hd = mesh(new THREE.TorusGeometry(0.004, 0.0012, 6, 14, Math.PI), dk, g, 0, 0.01, 0); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.0025, 0.0205, 0.0105), lt, g, sx * 0.007, 0, 0); }          // 旅行：一只小行李箱
      O.list = [O.cloud, O.ball, O.phones, O.film, O.bowl, O.case]; O.mats = []; for (const g of O.list) g.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => O.mats.push(q)); });
      return O;
    };
    const tkKnight = () => {
      const g = new THREE.Group(), m = tkFg(M(0x3a3430, 0.45)), s = new THREE.Shape(), k = 1.35, P = [[-0.011, 0], [0.011, 0], [0.011, 0.014], [0.007, 0.022], [0.012, 0.032], [0.009, 0.042], [0.006, 0.038], [0.003, 0.044], [0.0, 0.039], [-0.008, 0.033], [-0.015, 0.026], [-0.014, 0.021], [-0.006, 0.022], [-0.009, 0.012]];
      P.forEach(([x, y], i) => (i ? s.lineTo(x * k, y * k + 0.008) : s.moveTo(x * k, y * k + 0.008))); s.closePath();
      const hg = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelSize: 0.0015, bevelThickness: 0.0015, bevelSegments: 2 }); hg.translate(0, 0, -0.006); mesh(hg, m, g);
      mesh(new THREE.CylinderGeometry(0.017, 0.019, 0.006, 24), m, g, 0, 0.003, 0); mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.004, 24), m, g, 0, 0.008, 0);          // 一枚国际象棋的马：圆底座、马头的侧影
      g.userData.mats = [m]; g.visible = false; TH.add(g); return g;
    };
    const tkShow = (o, k, x, y, z, s = 1, ry = 0, T = 0) => { o.visible = k > 0.005; if (!o.visible) return; const b = 0.004 * Math.sin(T * 2.2 + x * 40); o.position.set(x, y - 0.035 * (1 - k) + b * k, z); o.scale.setScalar(Math.max(0.001, s * tkSS(tkC(k)))); o.rotation.set(0, ry + 0.25 * Math.sin(T * 0.9 + x * 30), 0); };          // 浮起来：从下面升上来、慢慢晃
    const TOP = [[-0.165, 0.375], [-0.1, 0.41], [-0.038, 0.428], [0.033, 0.428], [0.11, 0.397], [0.18, 0.37]], TOPZ = 0.12;          // 六个话题在两人头顶上方排成一道弧
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), TK.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), TK.DIR); };          // 只在第一次开始读时取一次景；五段同一个取景，镜头不自己动
    // 举画时手、衣服和画纸在同一条视线上。用本场已有的可见三角面判定最前面是谁。
    const tkInstallArtPick = (pointer) => {
      const surfaces = new Map();
      for (const [key, group] of [['amy', SX.amy.root], ['board', SX.board], ['', SX.lin.root],
        ['', SX.knight], ...SX.topics.list.map((o) => ['', o])]) {
        group.traverse((m) => { if (m.isMesh) surfaces.set(m, key); });
      }
      const ordinaryDown = pointer.down;
      pointer.down = (ray, event) => {
        if (!EXP.on && S.L.wcard && ['p2', 'p3', 'p4'].includes(CUR)) {
          const hits = [];
          for (const m of surfaces.keys()) {
            if (shown(m) && m.material.visible && !m.material.transparent) THREE.Mesh.prototype.raycast.call(m, ray, hits);
          }
          const first = hits.sort((a, b) => a.distance - b.distance)[0];
          const key = first && surfaces.get(first.object);
          if (key) {
            const part = CUR === 'p2' && first.object.parent === SX.bird ? 'bird' : key;
            const names = ENTMAP[CUR].artNames[part] || [];
            const i = names.findLast((word) => startOf(word) <= OV.readT + 0.02);
            if (i != null) { if (S.mode === 'play') pause(); tapPiece(i); }
            else if (OV.tap || OV.sel) clearTap();
            return true;
          }
        }
        return ordinaryDown(ray, event);
      };
    };
    const buildMore = () => {
      frameBox('stage', -0.02, 0.17, 0.0, 0.72, 0.32, 0.62, TH); frameBox('stageC', -0.02, 0.16, 0.07, 0.72, 0.35, 0.78, TH);          // 五段共用的取景：整个活动室是一块立在书页上的台子，书在它四周
      tkMats(); const T = SX.mat;
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      SX.base = tkFloor(); place.add(SX.base);
      const room = tkRoom(); room.g.position.y = TK.FY; place.add(room.g); SX.roomParts = room.parts;          // 墙、门、窗、长桌都立在地板上
      SX.sun = glowPool(0.09, 0xffd59a, 0.32); SX.sun.scale.set(1.9, 1, 1); SX.sun.position.set(0.19, TK.FY + 0.001, -0.17); SX.sun.rotation.z = -0.25; place.add(SX.sun);          // 窗里斜照进来的一片下午的阳光
      SX.board = tkBoard(); SX.topics = tkTopics(); SX.knight = tkKnight();
      // 人：小林（深蓝校服、短发）、Amy（米白毛衣、过膝褶裙、披肩长发）；后面长桌边一对同学（环境色，淡）
      SX.lin = tkPerson(TK.H, { top: 0x2f3c5a, legs: 0x262a36, zip: 0xf1efe9, fringe: true, tuft: true, hair: 0x1c1512, hairTilt: -0.62, face: 'neutral' });
      SX.amy = tkPerson(TK.H * 0.95, { woman: true, top: 0xe9e1cf, legs: 0x3d4250, shin: 0x3d4250, skirt: 0x4f5768, collar: 0xfbfaf6, longHair: true, fringe: true, hair: 0x2b1d16, hairTilt: -0.6, face: 'smile' });
      SX.bg = [
        tkPerson(TK.H * 0.82, { env: true, top: 0x8b95a3, legs: 0x5c6270, hair: 0x8c847c, fringe: true, cup: true, face: 'smile' }),
        tkPerson(TK.H * 0.78, { env: true, woman: true, top: 0xb7b0a4, legs: 0x6d7280, skirt: 0x7a8090, pony: true, hair: 0x8c847c, cup: true, face: 'smile' }),
      ];
      SX.bgSpot = [[0.265, -0.21, 0.9], [0.35, -0.185, -2.1]];          // 窗下一对同学（拿着纸杯）在聊：不和门边的小林、两人中间的东西挤在一起
      SX.all = [SX.lin, SX.amy, ...SX.bg];
      tkInstallArtPick(SELF.pointer);
      ACT.bal.mats.push(...SX.lin.mats); ACT.chopin.mats.push(...SX.amy.mats); ACT.folk.mats.push(T.boardBack, T.boardEdge, T.paint, T.bird, ...SX.topics.mats, ...SX.knight.userData.mats);
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const tkResetPeople = () => { for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.fade = 1; } SX.board.visible = false; tkTopicsHide(); };
    const sxReset = () => { SX.on = null; SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); tkResetPeople(); SP.off.set(0.35, 1.75, 0.8); SX.vz = null; };
    const KEEP = { p1: [], p2: [], p3: [], p4: [], p5: [] };
    const sceneTo = (key) => {          // 换段：活动室一直在，新的一段从上一段停下的样子接着演
      PIECES.forEach((P, i) => { if (P.to > 0) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) { F.root.visible = false; }
      SX.keepP.to = 1; SX.on = null;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const tkFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = tkFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const tkPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };          // 每一段开头：活动室在（第 2 段起跳过去时直接在，不重新长一遍）
    const tkRoomSet = (k) => { for (const o of SX.roomParts) { const q = tkSS(tkC((k - o.userData.a) / 0.55)); o.visible = q > 0.005; o.scale.set(1, Math.max(0.001, q), 1); } };          // 后墙、门、窗、左墙、长桌依次立起来
    // ── 背景的一对同学：一个说、一个听，轮流；偶尔一起笑一下（动作小，不抢前面）
    const tkBgTick = (T, dt, laugh = 0) => {
      SX.bg.forEach((F, i) => {
        const [x, z, yaw] = SX.bgSpot[i], pair = i >> 1, me = i & 1, ph = T + pair * 1.7, turn = Math.floor(ph / 3.1) % 2 === me;
        tkStand(F, x, z, yaw, dt); poseSet(F, laugh > 0.3 ? { back: 0.4 * laugh } : turn ? { talk: 1 } : { lean: 0.15 });
        F.lookTo = 0; poseTick(F, SX.t, dt);
        if (!turn) F.neck.rotation.x += 0.06 * Math.max(0, Math.sin(ph * 4.2 + i));          // 听的那个偶尔点点头
        if (F.cup !== false && (i === 0 || i === 1)) poseArm(F, 1, tkV(0.05 * F.H, 0.2 * F.H, 0.14 * F.H), tkV(1, -1, 0), 1);          // 一只手端着纸杯
        tkFace(F, laugh > 0.3 ? 'joy' : turn ? 'smile' : 'listen', turn ? 1 : 0, T + i);
      });
    };
    // ── 画板拿在 Amy 手里的几种样子（Amy 身子里的坐标，单位是身高）：右手提着垂在身侧（画朝里）→ 提起来转过来、双手举到前面（画朝外）→ 笑的时候收回一点 → 右手一只手举着
    //    hr / hl：右手、左手握在画板的哪一点（画板自己的坐标，单位是画板宽、高）
    const BRD = { side: { c: [-0.18, -0.125, 0.055], yaw: -Math.PI / 2, pitch: 0.0, hr: [0, 0.48], hl: [0, 0.48] }, show: { c: [-0.23, 0.205, 0.16], yaw: 0.61, pitch: -0.25, hr: [-0.12, 0.45], hl: [0.48, -0.10] }, laugh: { c: [-0.24, 0.17, 0.15], yaw: 0.58, pitch: -0.15, hr: [-0.12, 0.45], hl: [0.48, -0.1] }, one: { c: [-0.245, 0.19, 0.155], yaw: 0.5, pitch: -0.23, hr: [-0.12, 0.45], hl: [0.48, 0.0] } };
    const tkBrdMix = (a, b, k) => ({ c: a.c.map((v, i) => tkL(v, b.c[i], k)), yaw: tkL(a.yaw, b.yaw, k), pitch: tkL(a.pitch, b.pitch, k), hr: a.hr.map((v, i) => tkL(v, b.hr[i], k)), hl: a.hl.map((v, i) => tkL(v, b.hl[i], k)) });
    const tkBrdAt = (T, p) => {          // 第 2 段：画板在什么样子（按朗读时间）
      if (p !== 'p2') return { st: BRD.side, both: 0 };
      let st = tkBrdMix(BRD.side, BRD.show, tkRk(T, 10.38, 11.08)); st = tkBrdMix(st, BRD.laugh, tkWin(T, 18.7, 19.0, 19.7, 20.0)); st = tkBrdMix(st, BRD.one, tkRk(T, 19.75, 20.15));
      const both = tkRk(T, 10.55, 10.95) * (1 - tkWin(T, 14.55, 14.8, 15.9, 16.15)) * (1 - tkRk(T, 19.75, 20.0));          // 左手也扶着画板的时候；说她的画（tells their hobby）、后面接着说时左手腾出来比划
      return { st, both };
    };
    const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _e1 = new THREE.Euler();
    const tkAmyArms = (F, st, both, T, eager, gest = 1) => {
      const H = F.H, c = tkV(st.c[0] * H, st.c[1] * H, st.c[2] * H), q = _q1.setFromEuler(_e1.set(st.pitch, st.yaw, 0, 'YXZ')), w = TK.BW * TK.H, h = TK.BH * TK.H;
      const hp = (u) => tkV(u[0] * w, u[1] * h, 0.004).applyQuaternion(q).add(c);
      poseArm(F, 0, hp(st.hr), tkV(-1, -1, 0.2), 1);          // 右手一直拿着画板
      poseArm(F, 1, hp(st.hl), tkV(1, -1, 0.2), both);
      const g = (1 - both) * gest; if (g > 0.001) { const sp = eager ? 9 : 5.5, a = eager ? 0.05 : 0.03; poseArm(F, 1, tkV((0.12 + 0.6 * a * Math.sin(T * sp * 0.7)) * H, (0.21 + a * Math.sin(T * sp)) * H, (0.19 + 0.02 * Math.sin(T * sp * 0.5)) * H), tkV(0.6, -1, -0.3), g); }          // 左手说话时比划：肘垂着、小臂往前伸（接着说的时候比划得更起劲）
      return { c, q };
    };
    const tkPlaceBoard = (F, c, q) => {          // 画板放到 Amy 手里：她身子里的坐标 → 台面坐标
      F.root.updateMatrixWorld(true); const B = SX.board; B.visible = F.root.visible; B.position.copy(toTH(F.spine, c.x, c.y, c.z));
      F.spine.getWorldQuaternion(_q2); TH.getWorldQuaternion(B.quaternion); B.quaternion.invert().multiply(_q2).multiply(q); B.scale.setScalar(Math.max(0.001, F.root.scale.x));
    };
    // ── 第 2 段的戏：全部按朗读时间算（停、拨、点词都对得上）
    const tkP2 = (T, dt) => {
      tkTopicsHide(); tkRoomSet(1.5); const Ln = SX.lin, Am = SX.amy, [lx, lz] = TKP.lin, [ax, az] = TKP.amy;
      // Amy：抱着画板在说 → 把画板转过来给他看，接着说她的画 → 听他问 → 笑出声 → 更起劲地接着说
      const laugh = tkWin(T, 18.75, 19.0, 20.28, 20.59), turnLook = tkWin(T, 10.38, 10.55, 11.0, 11.25), listenQ = tkWin(T, 16.15, 16.4, 18.4, 18.75);
      tkStand(Am, ax, az, tkFaceYaw(TKP.amy, TKP.lin), dt);
      poseSet(Am, { back: 0.55 * laugh, bow: 0.35 * turnLook + 0.12 * listenQ, lean: 0.12 * tkRk(T, 19.9, 20.3) });
      Am.lookTo = tkL(-0.12, 0.05, turnLook); poseTick(Am, SX.t, dt);
      Am.spine.rotation.z += 0.035 * Math.sin(T * 26) * laugh; Am.neck.rotation.x += 0.05 * Math.sin(T * 26 + 1) * laugh;          // 笑得肩膀一抖一抖
      const { st, both } = tkBrdAt(T, 'p2'), eager = T > 19.8, { c, q } = tkAmyArms(Am, st, both, T, eager);
      const talkA = T < 9.75 || (T > 10.7 && T < 16.0) || T > 19.85 ? 1 : 0;
      tkFace(Am, laugh > 0.3 ? 'joy' : listenQ > 0.5 ? 'listen' : 'smile', talkA, T);
      tkPlaceBoard(Am, c, q);
      SX.mat.bird.emissiveIntensity = 0.55 * tkWin(T, 10.9, 11.3, 12.8, 13.6) + 0.35 * tkWin(T, 16.3, 16.6, 17.8, 18.4);          // 小林看到它、指着它的时候，那只红鸟微微亮一点
      // 小林：认真听（前倾、点头）→ 眼睛一亮 → 听 → 盯着那只鸟、托着下巴想 → 指着鸟问 → 看她笑，自己也笑
      const nodA = tkWin(T, 0.95, 1.1, 2.0, 2.2), nodB = tkWin(T, 5.9, 6.0, 7.25, 7.52), nodC = tkWin(T, 8.5, 8.7, 9.9, 10.1), think = tkWin(T, 11.0, 11.4, 12.9, 13.3), point = tkWin(T, 16.2, 16.55, 17.85, 18.3);
      const lean = 0.25 + 0.4 * tkRk(T, 0.9, 1.4) + 0.25 * tkWin(T, 2.1, 2.5, 7.6, 8.2) + 0.15 * tkWin(T, 10.7, 11.2, 13.2, 13.8) + 0.2 * point - 0.3 * tkRk(T, 18.6, 19.2);
      tkStand(Ln, lx, lz, tkFaceYaw(TKP.lin, TKP.amy), dt);
      Ln.pointT = TH.worldToLocal(SX.bird.getWorldPosition(new V3())); Ln.pointI = 1;
      poseSet(Ln, { lean, bow: 0.25 * tkWin(T, 10.5, 10.9, 13.2, 13.7) + 0.15 * point, back: 0.15 * tkWin(T, 18.8, 19.1, 20.0, 20.5), up: 0.1 * tkWin(T, 2.1, 2.4, 3.6, 4.2) });
      Ln.lookTo = 0.1 + 0.15 * tkWin(T, 10.5, 10.9, 13.2, 13.7); poseTick(Ln, SX.t, dt);
      const nod = (a, t0) => a * 0.16 * Math.max(0, Math.sin((T - t0) * 9));
      Ln.neck.rotation.x += nod(nodA, 1.0) + nod(nodB, 6.0) + nod(nodC, 8.6) - 0.22 * lean + 0.2 * tkWin(T, 10.6, 11.0, 13.1, 13.6);          // 低头看画上那只鸟          // 身子前倾、头不跟着低：脸一直朝着她（也朝着我们）
      if (point > 0.001) { Ln.root.updateMatrixWorld(true); const sh = Ln.sh[1].position, b = Ln.spine.worldToLocal(SX.bird.getWorldPosition(new V3())), d = b.clone().sub(sh).normalize(); poseArm(Ln, 1, sh.clone().addScaledVector(d, 0.27 * Ln.H), tkV(1, -1, 0), point); }          // 指着那只鸟问：胳膊抬起来、肘微弯，不是直直地戳过去
      if (think > 0.001) { poseArm(Ln, 1, tkV(0.012 * Ln.H, 0.352 * Ln.H, 0.078 * Ln.H), tkV(1, -1, 0), think); poseArm(Ln, 0, tkV(0.03 * Ln.H, 0.2 * Ln.H, 0.1 * Ln.H), tkV(-1, -1, 0), think); }          // 托着下巴想：用离镜头远的那只手，不挡脸
      const lf = T < 2.15 ? 'listen' : T < 8.4 ? 'tkBright' : T < 10.8 ? 'listen' : T < 18.6 ? 'tkBright' : 'smile';
      tkFace(Ln, lf, point > 0.5 ? 1 : 0, T);
      tkBgTick(T, dt);
    };
    // ── 共用的小动作
    const tkSlump = (F, k) => { if (k <= 0.001) return; F.spine.rotation.x += 0.2 * k; F.neck.rotation.x += 0.22 * k; };          // 驼背、低头（紧张、没底气）
    const tkFidget = (F, k, T) => { if (k <= 0.001) return; const H = F.H; poseArm(F, 0, tkV(-0.012 * H, (0.13 + 0.012 * Math.sin(T * 7.5)) * H, 0.115 * H), tkV(-1, -1, 0), k); poseArm(F, 1, tkV(0.014 * H, (0.13 + 0.012 * Math.sin(T * 7.5 + 2.2)) * H, 0.115 * H), tkV(1, -1, 0), k); };          // 两只手在身前搓来搓去，手足无措
    const tkHeadScratch = (F, k, T) => { if (k <= 0.001) return; const H = F.H; poseArm(F, 1, tkV((0.05 + 0.006 * Math.sin(T * 14)) * H, 0.425 * H, -0.02 * H), tkV(1, 0.6, 0.2), k); };          // 远侧的手挠后脑勺
    const tkPointAt = (F, obj, k, reach = 0.27) => { if (k <= 0.001) return; F.root.updateMatrixWorld(true); const sh = F.sh[1].position, b = F.spine.worldToLocal(obj.getWorldPosition(new V3())), d = b.clone().sub(sh).normalize(); poseArm(F, 1, sh.clone().addScaledVector(d, reach * F.H), tkV(1, -1, 0), k); };          // 远侧的手指向一样东西（肘微弯）
    const tkTopicsHide = (but = []) => { for (const o of SX.topics.list) if (!but.includes(o)) o.visible = false; if (!but.includes(SX.knight)) SX.knight.visible = false; };
    const tkPair = (T, dt) => { const Ln = SX.lin, Am = SX.amy; tkStand(Ln, TKP.lin[0], TKP.lin[1], tkFaceYaw(TKP.lin, TKP.amy), dt); return { Ln, Am }; };
    // ── 第 1 段：小林一个人站在门边，紧张、不敢上前，看着别人聊；Amy 一个人站在窗前（a stranger）；读到 learn some more conversation skills 他深吸一口气，Here are some tips 走过去，和 Amy 面对面
    const TKD = [-0.3, -0.075];          // 门边
    const tkP1 = (T, dt) => {
      tkRoomSet(tkC(T / 1.2) * 1.5); tkTopicsHide(); const Ln = SX.lin, Am = SX.amy;
      const wk = tkC((T - 11.5) / 1.6), mv = T > 11.5 && T < 13.1, e = tkSS(wk), x = tkL(TKD[0], TKP.lin[0], e), z = tkL(TKD[1], TKP.lin[1], e);
      tkStand(Ln, x, z, tkFaceYaw(TKP.lin, TKP.amy), dt);
      const slump = 0.9 * (1 - tkRk(T, 8.9, 10.3)) + 0.25 * tkWin(T, 10.3, 10.8, 12.6, 13.3), breath = tkWin(T, 8.9, 9.4, 10.0, 10.6), fid = slump * (mv ? 0 : 1);
      poseSet(Ln, mv ? { walk: 1 } : { up: 0.35 * breath, back: 0.2 * breath });
      Ln.lookTo = T < 1.5 ? 0 : T < 2.9 ? -0.7 : T < 5.1 ? -0.2 : T < 6.3 ? 0.5 : T < 11.0 ? 0.15 : 0.25; poseTick(Ln, SX.t, dt);
      tkSlump(Ln, slump + 0.25 * tkWin(T, 6.3, 6.8, 8.4, 8.9)); tkFidget(Ln, fid, T);          // 看了她一眼又低下头（worries）
      tkFace(Ln, T < 8.9 ? 'tkNervous' : T < 12.9 ? 'listen' : 'smile');
      // Amy：一个人站着，抱着画板四处看；他走到跟前时转过来，笑
      const turn = tkRk(T, 12.3, 13.2);
      tkStand(Am, TKP.amy[0], TKP.amy[1], tkL(-0.3, tkFaceYaw(TKP.amy, TKP.lin), turn), dt); poseSet(Am, {});
      Am.lookTo = tkL(-0.05 + 0.3 * Math.sin(T * 0.45), -0.12, turn); poseTick(Am, SX.t, dt);
      const { c, q } = tkAmyArms(Am, BRD.side, 0, T, false, 0); tkFace(Am, turn > 0.6 ? 'smile' : 'neutral'); tkPlaceBoard(Am, c, q);
      tkBgTick(T, dt);
    };
    // ── 第 3 段：话题一样样浮起来 → 问了年龄体重，Amy 往后一缩 → 为一部电影差点争起来，小林停下 → 换一个话题（足球），两人又笑了
    const tkP3 = (T, dt) => {
      tkRoomSet(1.5); const { Ln, Am } = tkPair(T, dt), O = SX.topics, [ax, az] = TKP.amy;
      // 话题
      const out = 1 - tkRk(T, 8.6, 9.3);
      [4.45, 4.95, 5.75, 6.45, 7.05, 7.65].forEach((t0, i) => { const o = O.list[i], k = tkRk(T, t0, t0 + 0.5) * out; if (o === O.film && T > 13) return; if (o === O.ball && T > 13) return; tkShow(o, k, TOP[i][0], TOP[i][1], TOPZ, 1.6, 0, T); });
      const filmK = tkRk(T, 14.2, 14.8) * (1 - tkRk(T, 17.4, 18.0)), ballK = tkRk(T, 17.8, 18.4);
      if (T > 13) { tkShow(O.film, filmK, 0.0, 0.25, TOPZ, 2.0, 0, T); tkShow(O.ball, ballK, 0.0, 0.255, TOPZ, 2.0, 0, T); }
      tkTopicsHide([...O.list.filter((o) => o.visible)]);
      // 小林
      const think = tkWin(T, 1.0, 1.4, 2.4, 2.8), ask = tkWin(T, 9.9, 10.2, 11.3, 11.7), sheep = tkWin(T, 12.0, 12.4, 13.6, 14.0), likeIt = tkWin(T, 14.9, 15.2, 16.1, 16.35), argue = tkWin(T, 15.9, 16.15, 16.52, 16.97), calm = tkWin(T, 16.48, 16.85, 17.65, 18.05), pointBall = tkWin(T, 17.9, 18.3, 19.0, 19.4);
      poseSet(Ln, { lean: 0.35 * ask + 0.2 * argue + 0.15 * likeIt, ask: 0.6 * ask + 0.7 * argue, bow: 0.15 * sheep });
      Ln.lookTo = 0.1 + 0.15 * (likeIt + pointBall); poseTick(Ln, SX.t, dt);
      if (think > 0.001) { poseArm(Ln, 1, tkV(0.012 * Ln.H, 0.352 * Ln.H, 0.078 * Ln.H), tkV(1, -1, 0), think); poseArm(Ln, 0, tkV(0.03 * Ln.H, 0.2 * Ln.H, 0.1 * Ln.H), tkV(-1, -1, 0), think); Ln.neck.rotation.x -= 0.15 * think; }          // Choose：托着下巴挑一个话题
      tkHeadScratch(Ln, sheep, T); tkPointAt(Ln, O.film, likeIt); tkPointAt(Ln, O.ball, pointBall);
      if (calm > 0.001) { poseArm(Ln, 0, tkV(-0.08 * Ln.H, 0.32 * Ln.H, 0.17 * Ln.H), tkV(-1, -1, 0), calm); poseArm(Ln, 1, tkV(0.08 * Ln.H, 0.32 * Ln.H, 0.17 * Ln.H), tkV(1, -1, 0), calm); }          // don’t argue：两只手掌一摊，停下来
      Ln.neck.rotation.x += 0.12 * likeIt * Math.max(0, Math.sin(T * 9));          // 他喜欢那部电影：点头
      const lf = T < 1.0 ? 'smile' : T < 2.7 ? 'listen' : T < 8.6 ? 'smile' : T < 12.0 ? 'tkBright' : T < 14.0 ? 'tkAwk' : T < 15.9 ? 'tkBright' : T < 16.65 ? 'tkCross' : T < 17.9 ? 'listen' : 'smile';
      tkFace(Ln, lf, (T > 2.7 && T < 5.4) || ask > 0.5 || argue > 0.5 || pointBall > 0.5 ? 1 : 0, T);
      // Amy
      const recoil = tkWin(T, 10.85, 11.15, 13.5, 14.1), shake = tkWin(T, 14.9, 15.1, 16.4, 16.6), argA = tkWin(T, 15.9, 16.15, 16.52, 16.97), happy = tkWin(T, 18.5, 18.8, 19.6, 20.5);
      tkStand(Am, ax + 0.025 * recoil, az - 0.012 * recoil, tkFaceYaw(TKP.amy, TKP.lin), dt);
      poseSet(Am, { back: 0.5 * recoil + 0.25 * happy, lean: 0.2 * argA });
      Am.lookTo = -0.12 + 0.45 * recoil; poseTick(Am, SX.t, dt);
      Am.neck.rotation.y += 0.32 * shake * Math.sin(T * 13);          // 摇头：不同意
      const st = tkBrdMix(BRD.one, BRD.side, tkRk(T, 0.05, 0.75)), talkA = (T > 5.6 && T < 8.4) || argA > 0.5 || (T > 18.9);
      const { c, q } = tkAmyArms(Am, st, 0, T, argA > 0.5, talkA ? 1 : 0); tkPlaceBoard(Am, c, q);
      if (recoil > 0.001) poseArm(Am, 1, tkV(0.0, 0.25 * Am.H, 0.085 * Am.H), tkV(1, -1, 0), recoil);          // 一只手护在胸前
      tkFace(Am, recoil > 0.4 ? 'tkAwk' : (T > 14.9 && T < 16.92) ? 'tkCross' : happy > 0.4 ? 'joy' : 'smile', talkA ? 1 : 0, T);
      tkBgTick(T, dt);
    };
    // ── 第 4 段：手放在胸口（honest and sincere）→ Amy 说起国际象棋，小林不懂，挠头 → 摆摆手笑着说不太懂 → 夸她画上那只鸟，她很开心 → 假笑、竖大拇指却看着别处 → 她看出来了，脸冷下来，把画放下
    const tkP4 = (T, dt) => {
      tkRoomSet(1.5); const { Ln, Am } = tkPair(T, dt), O = SX.topics, [ax, az] = TKP.amy;
      tkShow(O.ball, 1 - tkRk(T, 0.0, 0.7), 0.0, 0.255, TOPZ, 2.0, 0, T); tkShow(SX.knight, tkRk(T, 3.3, 4.0) * (1 - tkRk(T, 6.9, 7.6)), 0.05, 0.215, TOPZ, 1.5, 0.1, T); tkTopicsHide([O.ball, SX.knight]);
      const heart = tkWin(T, 0.95, 1.3, 3.0, 3.4), puzz = tkWin(T, 3.6, 3.9, 4.9, 5.2), wave = tkWin(T, 5.0, 5.25, 6.9, 7.1), lookP = tkWin(T, 7.8, 8.2, 11.65, 12.02), point = tkWin(T, 9.5, 9.8, 11.9, 12.15), fake = tkWin(T, 12.1, 12.35, 15.6, 16.2);
      poseSet(Ln, { back: 0.15 * fake, bow: 0.2 * lookP });
      Ln.lookTo = 0.1 + 0.15 * lookP - 0.55 * fake; poseTick(Ln, SX.t, dt);
      if (heart > 0.001) poseArm(Ln, 0, tkV(-0.03 * Ln.H, 0.25 * Ln.H, 0.075 * Ln.H), tkV(-1, -1, 0), heart);          // 手放在胸口：真诚
      tkHeadScratch(Ln, puzz, T); Ln.neck.rotation.z += 0.16 * puzz;          // 不懂：歪着头挠后脑勺
      if (wave > 0.001) poseArm(Ln, 0, tkV((-0.04 + 0.035 * Math.sin(T * 11)) * Ln.H, 0.29 * Ln.H, 0.17 * Ln.H), tkV(-1, -1, 0), wave);          // 在胸前轻轻摆手：不太懂
      tkPointAt(Ln, SX.bird, point);
      if (fake > 0.001) for (const i of [0, 1]) poseArm(Ln, i, tkV((i ? 0.07 : -0.07) * Ln.H, 0.29 * Ln.H, 0.2 * Ln.H), tkV(i ? 1 : -1, -1, 0), fake);          // 假装客气：两只手竖起大拇指，脸却朝着别处
      const lf = T < 0.9 ? 'smile' : T < 3.5 ? 'tkSincere' : T < 5.0 ? 'tkPuzzled' : T < 6.8 ? 'tkSincere' : T < 12.1 ? 'tkBright' : T < 16.0 ? 'tkFake' : 'tkAwk';
      tkFace(Ln, lf, wave > 0.5 || point > 0.5 ? 1 : 0, T);
      SX.mat.bird.emissiveIntensity = 0.5 * tkWin(T, 9.8, 10.2, 11.9, 12.3);
      // Amy
      const raise = tkRk(T, 7.0, 7.9) * (1 - tkRk(T, 15.3, 16.1)), joy = tkWin(T, 10.6, 10.9, 12.02, 12.3), cool = tkRk(T, 15.0, 15.4);
      tkStand(Am, ax, az, tkFaceYaw(TKP.amy, TKP.lin), dt);
      poseSet(Am, { back: 0.2 * joy + 0.1 * cool });
      Am.lookTo = -0.12 + 0.3 * cool; poseTick(Am, SX.t, dt);
      Am.neck.rotation.x += 0.1 * wave * Math.max(0, Math.sin(T * 8));          // 他说不太懂：她点点头，没关系
      const st = tkBrdMix(BRD.side, BRD.show, raise), talkA = T > 2.7 && T < 4.5;
      const { c, q } = tkAmyArms(Am, st, tkRk(T, 7.4, 7.9) * (1 - tkRk(T, 15.3, 15.6)), T, false, talkA ? 1 : 0); tkPlaceBoard(Am, c, q);
      tkFace(Am, cool > 0.5 ? 'tkCool' : joy > 0.4 ? 'joy' : fake > 0.5 ? 'listen' : 'smile', talkA ? 1 : 0, T);
      tkBgTick(T, dt);
    };
    // ── 第 5 段：又缩成一团、手足无措（body language）→ 深吸一口气 → 站直 → 笑 → 放松（be yourself），摊开手说 → 两人轮流说，一起笑；后面的同学也在笑
    const tkP5 = (T, dt) => {
      tkRoomSet(1.5); tkTopicsHide(); const { Ln, Am } = tkPair(T, dt), [ax, az] = TKP.amy;
      const slump = tkRk(T, 0.3, 1.2) * (1 - tkRk(T, 7.9, 8.7)), fid = slump * (1 - tkRk(T, 6.5, 7.1)), breath = tkWin(T, 6.4, 6.8, 7.3, 7.8), self = tkRk(T, 10.1, 10.8), offer = tkWin(T, 11.3, 11.6, 12.6, 12.9), laugh = tkWin(T, 14.8, 15.1, 16.0, 16.4);
      const practice = tkWin(T, 12.6, 12.98, 14.05, 14.35);
      poseSet(Ln, { lean: 0.58 * practice, up: 0.3 * breath + 0.08 * tkWin(T, 8.0, 8.4, 9.2, 9.8), back: 0.15 * breath + 0.3 * laugh, ask: 0.6 * offer });
      Ln.lookTo = 0.1; poseTick(Ln, SX.t, dt);
      tkSlump(Ln, slump); tkFidget(Ln, fid, T); Ln.neck.rotation.x += 0.14 * practice * Math.max(0, Math.sin((T - 12.6) * 7)); Ln.spine.rotation.z += 0.02 * self * Math.sin(T * 1.6);          // 放松了，身子自在地晃一点
      const lf = T < 0.6 ? 'tkAwk' : T < 6.4 ? 'tkNervous' : T < 9.3 ? 'listen' : laugh > 0.4 ? 'joy' : 'smile';
      tkFace(Ln, lf, (T > 3.1 && T < 6.4) || offer > 0.5 || (T > 14.12 && T < 14.85) || (T > 16.2) ? 1 : 0, T);
      const warm = tkRk(T, 9.6, 10.4), happy = tkWin(T, 14.85, 15.15, 16.0, 16.5);
      tkStand(Am, ax, az, tkFaceYaw(TKP.amy, TKP.lin), dt); poseSet(Am, { back: 0.3 * happy });
      Am.lookTo = tkL(0.18, -0.12, tkRk(T, 1.4, 2.4)); poseTick(Am, SX.t, dt);
      const talkA = T > 12.65 && T < 14.08;
      const { c, q } = tkAmyArms(Am, BRD.side, 0, T, false, talkA ? 1 : 0); tkPlaceBoard(Am, c, q);
      tkFace(Am, T < 2.0 ? 'tkCool' : happy > 0.4 ? 'joy' : warm > 0.5 ? 'smile' : 'listen', talkA ? 1 : 0, T);
      tkBgTick(T, dt, tkWin(T, 14.9, 15.2, 16.1, 16.5));
    };
    const tkSndChat = () => {          // 第 5 段最后：屋里一阵轻松的说笑声（几个人含混的说话声，夹两声笑），响一下就停
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      const b = c.createBuffer(1, Math.ceil(c.sampleRate * 1.8), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); n.buffer = b; f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.9; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.025, t0 + 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.75); n.connect(f).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + 1.8);
      [[0.2, 220, 0.18], [0.45, 300, 0.14], [0.7, 260, 0.2], [0.95, 340, 0.12], [1.15, 240, 0.16]].forEach(([dt, fr, len]) => { const t = t0 + dt, o = c.createOscillator(), bp = c.createBiquadFilter(), gg = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(fr, t); o.frequency.linearRampToValueAtTime(fr * (0.9 + Math.random() * 0.25), t + len); bp.type = 'bandpass'; bp.frequency.value = 900 + Math.random() * 500; bp.Q.value = 4; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(0.03, t + 0.03); gg.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(bp).connect(gg).connect(SND.out); o.start(t); o.stop(t + len + 0.02); });
      [[0.55, 520], [1.0, 600]].forEach(([dt, fr]) => { for (let k = 0; k < 3; k++) { const t = t0 + dt + k * 0.11, o = c.createOscillator(), bp = c.createBiquadFilter(), gg = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(fr * (1 - k * 0.05), t); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 5; gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(0.04, t + 0.015); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); o.connect(bp).connect(gg).connect(SND.out); o.start(t); o.stop(t + 0.1); } });
    };
    const PX = {
      p1: {
        anchors: { bal: () => { const p = tkTop(SX.lin, 0.11); p.y = Math.max(p.y, TK.H + TK.FY + 0.085); p.x = Math.max(p.x + 0.02, -0.17); return p; }, chopin: () => tkTop(SX.amy, 0.07), folk: () => tkTop(SX.amy, 0.07) },          // 小林在门边时短语往右挪，不钻到控制卡下面
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // 小林一个人站在门边，紧张
          { at: 3, run: () => { auto2('bal', 'nervous'); } },
          { at: 6, run: () => { look('chopin', () => tkTop(SX.amy, -0.05)); } },          // talk to someone：后面两人在聊；a stranger：窗前的 Amy
          { at: 20, run: () => { auto2('chopin', 'a stranger'); } },
          { at: 25, run: () => { auto2('bal', 'such worries'); look('bal', () => tkTop(SX.lin, -0.05)); } },
          { at: 35, run: () => { auto2('bal', 'conversation skills'); } },          // 深吸一口气
          { at: 40, run: () => { auto2('bal', 'some tips'); } },          // Here are some tips：他走过去
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.25; RIM.chopin.to = 0.25; }],
      },
      p2: {
        anchors: {
          bal: () => tkTop(SX.lin, 0.07).add(tkV(0.03, 0, 0)),          // 小林头顶上方
          chopin: () => tkTop(SX.amy, 0.07).add(tkV(0.0, 0, 0)),          // Amy 头顶上方
          folk: () => tkV(SX.board.position.x - 0.07, tkTop(SX.amy, 0.075).y, SX.board.position.z),          // 画板上方、比两人的头高一点（不压在脸上）
        },
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // Listen carefully：Amy 在说，小林前倾、点头
          { at: 1, run: () => { auto2('bal', 'Listen carefully'); } },
          { at: 4, run: () => { auto2('bal', 'show interest'); } },          // show interest：眼睛一亮
          { at: 26, run: () => { auto2('bal', 'a good listener'); } },          // If you are a good listener：条件——认真听、点头
          { at: 31, run: () => { look('folk', () => SX.board.position.clone()); } },          // you will find：结果——画板转过来，他盯着那只红鸟
          { at: 33, run: () => { auto2('folk', 'some good points'); } },
          { at: 45, run: () => { auto2('folk', 'their hobby'); } },          // tells you their hobby：她指着画说
          { at: 57, run: () => { tkSnd('laugh'); look('chopin', () => tkTop(SX.amy, -0.05)); } },          // they will surely be happy：她笑出声
          { at: 58, run: () => { auto2('chopin', 'happy to continue'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.25; RIM.chopin.to = 0.25; }, () => { RIM.folk.to = 0.3; RIM.bal.to = 0.2; }, () => { RIM.chopin.to = 0.35; }],
      },
      p3: {
        anchors: { bal: () => tkTop(SX.lin, 0.07).add(tkV(0.03, 0, 0)), chopin: () => tkTop(SX.amy, 0.07), folk: (t) => (/another/.test(t || '') ? tkV(0, 0.335, TOPZ) : tkV(0, 0.49, TOPZ)) },
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // Amy 把画板放下；Choose：小林托着下巴挑话题
          { at: 2, run: () => { auto2('folk', 'the right topic'); } },
          { at: 9, run: () => { auto2('folk', 'the best topics'); look('folk', () => tkV(0, 0.28, TOPZ)); } },          // 天气、运动、音乐、电影、食物、旅行，一样样浮起来
          { at: 23, run: () => { auto2('bal', 'impolite'); look('chopin', () => tkTop(SX.amy, -0.05)); } },          // 问了年龄、体重：她往后一缩
          { at: 34, run: () => { look('folk', () => tkV(0, 0.25, TOPZ)); } },          // 一部电影：他喜欢，她摇头
          { at: 40, run: () => { auto2('bal', 'don’t argue'); } },
          { at: 45, run: () => { auto2('folk', 'another topic'); } },          // move on to another topic：电影沉下去，足球浮上来
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.bal.to = 0.25; RIM.chopin.to = 0.25; }, () => { RIM.folk.to = 0.3; }],
      },
      p4: {
        anchors: { bal: () => tkTop(SX.lin, 0.07).add(tkV(0.1, 0.055, 0)), chopin: () => tkTop(SX.amy, 0.12).add(tkV(-0.055, 0, 0)), folk: () => tkV(SX.board.position.x - 0.07, tkTop(SX.amy, 0.075).y, SX.board.position.z) },
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // Be honest and sincere：手放在胸口
          { at: 2, run: () => { auto2('bal', 'honest and sincere'); } },
          { at: 14, run: () => { auto2('bal', '“I don’t know much about it.”'); } },          // 不懂那枚棋子：摆摆手，笑着说不太懂
          { at: 30, run: () => { look('folk', () => SX.board.position.clone()); } },
          { at: 34, run: () => { auto2('folk', 'strong points'); } },          // 夸她的画
          { at: 39, run: () => { auto2('bal', 'pretend to be nice'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // 假笑、竖大拇指，眼睛看着别处
          { at: 46, run: () => { auto2('chopin', 'find out'); look('chopin', () => tkTop(SX.amy, -0.05)); } },          // 她看出来了
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; RIM.chopin.to = 0.2; }, () => { RIM.chopin.to = 0.3; RIM.bal.to = 0.2; }],
      },
      p5: {
        anchors: { bal: () => tkTop(SX.lin, 0.07).add(tkV(0.03, 0, 0)), chopin: () => tkTop(SX.amy, 0.12).add(tkV(-0.09, 0, 0)), folk: () => tkTop(SX.amy, 0.07) },
        beats: [
          { at: 0, run: () => { tkPlace(); mood('day'); look('bal', () => tkTop(SX.lin, -0.05)); } },          // 又缩成一团、手足无措
          { at: 5, run: () => { auto2('bal', 'body language'); } },
          { at: 16, run: () => { auto2('bal', 'Don’t be nervous'); } },          // 深吸一口气
          { at: 19, run: () => { auto2('bal', 'Stand up straight'); } },          // 站直、笑、放松
          { at: 24, run: () => { auto2('bal', 'be yourself'); } },
          { at: 40, run: () => { tkSndChat(); look('chopin', () => tkV(0, 0.2, 0)); } },          // 两人一起笑，后面的同学也在笑：一阵说笑声
          { at: 42, run: () => { auto2('chopin', 'much easier'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => {}, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.25; RIM.chopin.to = 0.25; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = t; SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, tkSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      for (const F of SX.all) { F.fade = 1; F.root.scale.setScalar(Math.max(0.001, tkSS(SX.placeK))); }
      if (SX.on && SX.on === CUR) {
        const T = tNow(); SX.mat.bird.emissiveIntensity = 0; ({ p1: tkP1, p2: tkP2, p3: tkP3, p4: tkP4, p5: tkP5 })[CUR](T, dt);
      }
    };
    const auto2 = (ref, text) => {
      let fadeTime = 0;
      for (const phrase of GW) {
        if (phrase.tap) continue;
        phrase.out = true;
        fadeTime = Math.max(fadeTime, phrase.a / 1.8);
      }
      PH.phrase(ref, text, 'auto');
      GW[GW.length - 1].t = -fadeTime;          // 旧短语淡完再起新字，条件和结果不会叠成一行
    };
    const LESSON_VIZ = (name) => { SX.vz = name; };          // 这一课没有专门的关系效果
    const LESSON_ENTS = () => { const O = SX.topics; return {          // 画面里能点、能亮的东西
      lin: [SX.lin.root], speaker: [SX.lin.root], linhead: [SX.lin.head], posture: [SX.lin.root], amy: [SX.amy.root], owner: [SX.amy.root], board: [SX.board], bird: [SX.bird], talk: [SX.lin.root, SX.amy.root], pair: SX.bg.map((F) => F.root), bgSpeaker: [SX.bg[0].root], bgListener: [SX.bg[1].root],
      cloud: [O.cloud], ball: [O.ball], phones: [O.phones], film: [O.film], bowl: [O.bowl], case: [O.case], topics: O.list, knight: [SX.knight],
    }; };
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
    const WAUD = {"p1": {"Do": [0.1, 0.633], "you": [0.833, 1.338], "get": [1.538, 2.104], "nervous": [2.304, 3.04], "when": [3.24, 3.775], "talk": [3.975, 4.562], "to": [4.762, 5.268], "someone": [5.468, 6.137], "find": [6.337, 6.986], "it": [7.186, 7.624], "hard": [7.824, 8.384], "have": [8.584, 9.193], "a": [9.393, 9.745], "conversation": [9.945, 10.906], "with": [11.106, 11.676], "stranger": [11.876, 12.633], "If": [12.833, 13.339], "such": [13.539, 14.144], "worries": [14.344, 15.047], "is": [15.247, 15.765], "time": [15.965, 16.563], "for": [16.763, 17.279], "learn": [17.479, 18.084], "some": [18.284, 18.812], "more": [19.012, 19.556], "skills": [19.756, 20.517], "Here": [20.717, 21.254], "are": [21.454, 21.896], "tips": [22.096, 22.705], "making": [22.905, 23.642], "better": [23.842, 24.436], "conversations": [24.636, 25.725], "get nervous": [25.925, 26.81], "talk to": [27.01, 27.796], "to have a conversation": [27.996, 29.346], "with a stranger": [29.546, 30.521], "such worries": [30.721, 31.658], "it is time": [31.858, 32.757], "for you": [32.957, 33.63], "to learn": [33.83, 34.512], "some more conversation skills": [34.712, 36.42], "Here are": [36.62, 37.284], "some tips": [37.484, 38.338], "for making": [38.538, 39.323], "better conversations": [39.523, 40.96]}, "p2": {"1": [0.1, 0.674], "Listen": [0.874, 1.555], "carefully": [1.755, 2.475], "and": [2.675, 3.168], "show": [3.368, 3.927], "interest": [4.127, 4.867], "in": [5.067, 5.564], "others": [5.764, 6.42], "One": [6.62, 7.204], "of": [7.404, 7.867], "the": [8.067, 8.495], "most": [8.695, 9.362], "important": [9.562, 10.13], "things": [10.33, 11.002], "is": [11.202, 11.718], "to": [11.918, 12.422], "listen": [12.622, 13.303], "person": [13.503, 14.204], "you": [14.404, 14.909], "speak": [15.109, 15.781], "If": [15.981, 16.488], "are": [16.688, 17.13], "a": [17.33, 17.68], "good": [17.88, 18.421], "listener": [18.621, 19.358], "will": [19.558, 20.105], "find": [20.305, 20.954], "some": [21.154, 21.675], "points": [21.875, 22.544], "ask": [22.744, 23.324], "questions": [23.524, 24.341], "about": [24.541, 25.218], "For": [25.418, 25.984], "example": [26.184, 26.997], "if": [27.197, 27.582], "someone": [27.782, 28.451], "tells": [28.651, 29.288], "their": [29.488, 30.007], "hobby": [30.207, 30.804], "can": [31.004, 31.576], "it": [31.776, 32.205], "they": [32.405, 32.644], "surely": [32.844, 33.507], "be": [33.707, 34.243], "happy": [34.443, 35.102], "continue": [35.302, 36.074], "conversation": [36.274, 37.235], "show interest in": [37.435, 38.545], "One of the most important things": [38.745, 40.467], "to listen to": [40.667, 41.646], "the person": [41.846, 42.647], "speak to": [42.847, 43.705], "a good listener": [43.905, 44.896], "will find": [45.096, 45.936], "some good points": [46.136, 47.204], "to ask questions about": [47.404, 48.923], "For example": [49.123, 50.038], "their hobby": [50.238, 50.995], "ask questions about": [51.195, 52.567], "be happy to": [52.767, 53.729], "continue the conversation": [53.929, 55.504]}, "p3": {"2": [0.1, 0.65], "Choose": [0.85, 1.492], "the": [1.692, 2.121], "right": [2.321, 2.914], "topic": [3.114, 3.812], "Some": [4.012, 4.54], "of": [4.74, 5.204], "best": [5.404, 6.019], "topics": [6.219, 6.967], "might": [7.167, 7.744], "be": [7.944, 8.49], "weather": [8.69, 9.281], "sports": [9.481, 10.235], "music": [10.435, 11.137], "films": [11.337, 12.06], "food": [12.26, 12.878], "or": [13.078, 13.519], "travel": [13.719, 14.348], "However": [14.548, 15.214], "it": [15.414, 15.843], "is": [16.043, 16.562], "impolite": [16.762, 17.586], "to": [17.786, 18.292], "ask": [18.492, 19.072], "someone’s": [19.272, 20.034], "age": [20.234, 20.642], "weight": [20.842, 21.442], "other": [21.642, 22.058], "personal": [22.258, 22.973], "information": [23.173, 24.085], "Also": [24.285, 24.973], "if": [25.173, 25.551], "you": [25.751, 26.256], "don’t": [26.456, 27.088], "agree": [27.288, 27.934], "with": [28.134, 28.704], "others": [28.904, 29.56], "argue": [29.76, 30.418], "them": [30.618, 31.152], "Just": [31.352, 31.968], "move": [32.168, 32.791], "on": [32.991, 33.536], "another": [33.736, 34.232], "the right topic": [34.432, 35.441], "Some of the best topics": [35.641, 36.954], "might be": [37.154, 37.908], "the weather": [38.108, 38.782], "it is": [38.982, 39.682], "to ask": [39.882, 40.634], "someone’s age": [40.834, 41.794], "other personal information": [41.994, 43.566], "don’t agree with": [43.766, 44.727], "don’t argue with": [44.927, 45.934], "move on to": [46.134, 47.092], "another topic": [47.292, 48.285]}, "p4": {"3": [0.1, 0.688], "Be": [0.888, 1.408], "honest": [1.608, 2.242], "and": [2.442, 2.936], "sincere": [3.136, 3.9], "If": [4.1, 4.607], "you": [4.807, 5.311], "have": [5.511, 6.12], "no": [6.32, 6.798], "idea": [6.998, 7.584], "of": [7.784, 8.247], "a": [8.447, 8.797], "subject": [8.997, 9.732], "just": [9.932, 10.548], "say": [10.748, 11.295], "I": [11.495, 11.833], "don’t": [12.033, 12.666], "know": [12.866, 13.342], "much": [13.542, 14.112], "about": [14.312, 14.99], "it": [15.19, 15.619], "want": [15.819, 16.436], "to": [16.636, 17.142], "make": [17.342, 17.892], "the": [18.092, 18.521], "other": [18.721, 19.136], "person": [19.336, 20.038], "happy": [20.238, 20.898], "mention": [21.098, 21.862], "his": [22.062, 22.635], "or": [22.835, 23.276], "her": [23.476, 23.98], "strong": [24.18, 24.86], "points": [25.06, 25.728], "But": [25.928, 26.46], "pretend": [26.66, 27.407], "be": [27.607, 28.143], "nice": [28.343, 28.959], "because": [29.159, 29.913], "people": [30.113, 30.737], "can": [30.937, 31.51], "find": [31.71, 32.354], "out": [32.554, 33.117], "are": [33.317, 33.758], "not": [33.958, 34.55], "telling": [34.75, 35.356], "truth": [35.556, 36.208], "have no idea": [36.408, 37.358], "of a subject": [37.558, 38.508], "just say": [38.708, 39.531], "I don’t know much about it": [39.731, 41.023], "to make": [41.223, 41.887], "the other person": [42.087, 43.148], "his or her strong points": [43.348, 44.847], "don’t just": [45.047, 45.97], "to be nice": [46.17, 47.036], "can find out": [47.236, 48.192], "are not": [48.392, 49.102], "telling the truth": [49.302, 50.329]}, "p5": {"4": [0.1, 0.67], "Pay": [0.87, 1.412], "attention": [1.612, 2.464], "to": [2.664, 3.168], "your": [3.368, 3.875], "body": [4.075, 4.706], "language": [4.906, 5.623], "Sometimes": [5.823, 6.678], "it": [6.878, 7.307], "is": [7.507, 8.023], "just": [8.223, 8.839], "as": [9.039, 9.351], "important": [9.551, 10.119], "words": [10.319, 11.009], "Don’t": [11.209, 11.842], "be": [12.042, 12.588], "nervous": [12.788, 13.525], "Stand": [13.725, 14.394], "up": [14.594, 15.088], "straight": [15.288, 15.992], "smile": [16.192, 16.866], "and": [17.066, 17.56], "yourself": [17.76, 18.528], "you": [18.728, 19.232], "have": [19.432, 20.041], "a": [20.241, 20.593], "lot": [20.793, 21.397], "offer": [21.597, 22.236], "If": [22.436, 22.943], "really": [23.143, 23.766], "work": [23.966, 24.593], "at": [24.793, 25.231], "will": [25.431, 25.978], "find": [26.178, 26.826], "having": [27.026, 27.652], "conversations": [27.852, 28.941], "much": [29.141, 29.713], "easier": [29.913, 30.585], "Pay attention to": [30.785, 31.92], "your body language": [32.12, 33.379], "it is": [33.579, 34.279], "just as important as": [34.479, 35.989], "your words": [36.189, 37.058], "Don’t be nervous": [37.258, 38.37], "Stand up straight": [38.57, 39.639], "be yourself": [39.839, 40.736], "you have a lot": [40.936, 41.885], "to offer": [42.085, 42.847], "work at it": [43.047, 43.874], "will find": [44.074, 44.914], "having conversations": [45.114, 46.516], "much easier": [46.716, 47.619], "yourself—you": [17.76, 19.232]}}, WCARD = {"p1": {"0": {"w": "Do", "pos": "aux", "posL": "Auxiliary Verb · 助动词（一般疑问句）", "ipa": "/duː/", "mean": "（构成一般疑问句，不译）", "se": "助动词", "lk": [[2, "predicate · 谓语", "get nervous", "谓语"]], "ch": "Do + 主语 + 动词原形 …？"}, "1": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指任何人）", "se": "主语", "lk": [[2, "linking verb · 系动词"]]}, "2": {"w": "get", "pos": "verb", "posL": "Linking Verb · 系动词", "ipa": "/ɡet/", "mean": "变得", "se": "系动词", "lk": [[1, "subject · 主语"], [3, "predicative · 表语"]], "ch": "get nervous 变得紧张"}, "3": {"w": "nervous", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈnɜːvəs/", "mean": "紧张的", "se": "表语", "lk": [[2, "linking verb · 系动词"]], "ch": "get nervous 变得紧张"}, "4": {"w": "when", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/wen/", "mean": "当……的时候", "se": "连词", "lk": [[6, "predicate · 谓语", "talk to someone", "谓语"], [2, "predicate · 谓语", "get nervous", "谓语"]], "ch": "when 引出时间状语从句"}, "5": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[6, "predicate · 谓语"]]}, "6": {"w": "talk", "pos": "verb", "posL": "Verb · 动词", "ipa": "/tɔːk/", "mean": "说话、交谈", "se": "谓语", "lk": [[5, "subject · 主语"], [8, "object of a preposition · 介词宾语", "someone", "介词宾语"]], "ch": "talk to sb. 和某人说话"}, "7": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "对、和（某人）", "se": "介词", "lk": [[6, "predicate · 谓语"], [8, "object of a preposition · 介词宾语"]], "ch": "talk to sb. 和某人说话"}, "8": {"w": "someone?", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈsʌmwʌn/", "mean": "某人", "se": "介词宾语", "lk": [[7, "preposition · 介词"]]}, "9": {"w": "Do", "pos": "aux", "posL": "Auxiliary Verb · 助动词（一般疑问句）", "ipa": "/duː/", "mean": "（构成一般疑问句，不译）", "se": "助动词", "lk": [[11, "predicate · 谓语"]]}, "10": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[11, "predicate · 谓语"]]}, "11": {"w": "find", "pos": "verb", "posL": "Verb · 动词", "ipa": "/faɪnd/", "mean": "觉得", "se": "谓语", "lk": [[10, "subject · 主语"], [12, "formal object · 形式宾语"], [13, "object complement · 宾语补足语"]], "ch": "find it + 形容词 + to do 觉得做某事……"}, "12": {"w": "it", "pos": "pron", "posL": "Pronoun · 代词（形式宾语）", "ipa": "/ɪt/", "mean": "（形式宾语，代替后面的不定式短语）", "se": "形式宾语", "lk": [[11, "predicate · 谓语"], [17, "real object · 真正的宾语", "to have a conversation", "真正的宾语"]], "ch": "真正的宾语太长，先用 it 占位，放到后面"}, "13": {"w": "hard", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/hɑːd/", "mean": "困难的", "se": "宾语补足语", "lk": [[12, "formal object · 形式宾语"]]}, "14": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号）", "se": "不定式", "lk": [[15, "real object · 真正的宾语"]]}, "15": {"w": "have", "pos": "verb", "posL": "Verb · 不定式（真正的宾语）", "ipa": "/hæv/", "mean": "进行（谈话）", "se": "真正的宾语", "lk": [[17, "object · 宾语", "a conversation", "宾语"], [12, "formal object · 形式宾语", "it"]], "ch": "have a conversation with sb. 和某人谈话"}, "16": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一次", "se": "冠词", "lk": [[17, "object · 宾语"]]}, "17": {"w": "conversation", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˌkɒnvəˈseɪʃn/", "mean": "谈话、交谈", "se": "宾语", "lk": [[15, "real object · 真正的宾语"]], "ch": "have a conversation 进行谈话"}, "18": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和……（一起）", "se": "介词", "lk": [[20, "object of a preposition · 介词宾语", "a stranger", "介词宾语"]], "ch": "have a conversation with sb. 和某人谈话"}, "19": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[20, "object of a preposition · 介词宾语"]]}, "20": {"w": "stranger?", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈstreɪndʒə/", "mean": "陌生人", "se": "介词宾语", "lk": [[18, "preposition · 介词"]], "wb": "strange（陌生的）+ -er → stranger"}, "21": {"w": "If", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/ɪf/", "mean": "如果", "se": "连词", "lk": [[23, "predicate · 谓语"], [27, "main clause · 主句", "it is time", "主句"]], "ch": "if 引出条件状语从句"}, "22": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[23, "predicate · 谓语"]]}, "23": {"w": "have", "pos": "verb", "posL": "Verb · 动词", "ipa": "/hæv/", "mean": "有", "se": "谓语", "lk": [[22, "subject · 主语"], [25, "object · 宾语", "such worries", "宾语"]]}, "24": {"w": "such", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/sʌtʃ/", "mean": "这样的", "se": "限定词", "lk": [[25, "object · 宾语"]], "ch": "such worries 指上面两个问句说的担心"}, "25": {"w": "worries,", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈwʌriz/", "mean": "担忧、烦恼", "se": "宾语", "lk": [[23, "predicate · 谓语"]], "wb": "worry → worries（y 变 i 加 -es）"}, "26": {"w": "it", "pos": "pron", "posL": "Pronoun · 代词（指时间）", "ipa": "/ɪt/", "mean": "（指时间，不译）", "se": "主语", "lk": [[27, "linking verb · 系动词"]], "ch": "It is time for sb. to do sth. 该某人做某事了"}, "27": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[26, "subject · 主语"], [28, "predicative · 表语"]]}, "28": {"w": "time", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/taɪm/", "mean": "……的时候", "se": "表语", "lk": [[27, "linking verb · 系动词"], [32, "attribute · 定语", "for you to learn", "定语"]], "ch": "It is time for sb. to do sth. 该某人做某事了"}, "29": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "（引出做事的人）", "se": "介词", "lk": [[30, "object of a preposition · 介词宾语"], [32, "attribute · 定语"]], "ch": "for you 说明是谁去 learn"}, "30": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "介词宾语", "lk": [[29, "preposition · 介词"]]}, "31": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号）", "se": "不定式", "lk": [[32, "attribute · 定语"]]}, "32": {"w": "learn", "pos": "verb", "posL": "Verb · 不定式（作定语）", "ipa": "/lɜːn/", "mean": "学习", "se": "定语", "lk": [[28, "predicative · 表语", "time"], [36, "object · 宾语", "some more conversation skills", "宾语"]]}, "33": {"w": "some", "pos": "det", "posL": "Quantifier · 数量限定词", "ipa": "/səm/", "mean": "一些", "se": "限定词", "lk": [[36, "object · 宾语"]]}, "34": {"w": "more", "pos": "det", "posL": "Quantifier · 数量限定词", "ipa": "/mɔː/", "mean": "更多的", "se": "限定词", "lk": [[36, "object · 宾语"]]}, "35": {"w": "conversation", "pos": "noun", "posL": "Noun as Modifier · 名词作定语", "ipa": "/ˌkɒnvəˈseɪʃn/", "mean": "谈话（的）", "se": "定语", "lk": [[36, "object · 宾语"]], "ch": "conversation skills 谈话技巧"}, "36": {"w": "skills.", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/skɪlz/", "mean": "技巧、技能", "se": "宾语", "lk": [[32, "attribute · 定语"]], "ch": "conversation skills 谈话技巧"}, "37": {"w": "Here", "pos": "adv", "posL": "Adverb · 副词（放句首，主语在后）", "ipa": "/hɪə/", "mean": "这里", "se": "状语", "lk": [[38, "predicate · 谓语"], [40, "subject · 主语", "some tips", "主语"]], "ch": "Here are … 这里有…… · 主语 some tips 放到了 are 后面"}, "38": {"w": "are", "pos": "verb", "posL": "Verb · be 动词（复数）", "ipa": "/ɑː/", "mean": "有、是", "se": "谓语", "lk": [[40, "subject · 主语", "some tips", "主语"]], "ch": "Here are … 这里有…… · 主语 tips 是复数，所以用 are"}, "39": {"w": "some", "pos": "det", "posL": "Quantifier · 数量限定词", "ipa": "/səm/", "mean": "一些", "se": "限定词", "lk": [[40, "subject · 主语"]]}, "40": {"w": "tips", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/tɪps/", "mean": "建议、窍门", "se": "主语", "lk": [[38, "predicate · 谓语"], [44, "attribute · 定语", "for making better conversations", "定语"]], "ch": "tips for … 关于……的建议"}, "41": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "为了", "se": "介词", "lk": [[42, "object of a preposition · 介词宾语", "making better conversations", "介词宾语"]], "ch": "for 后面跟动名词 making"}, "42": {"w": "making", "pos": "verb", "posL": "Verb (-ing) · 动名词", "ipa": "/ˈmeɪkɪŋ/", "mean": "进行（谈话）", "se": "介词宾语", "lk": [[41, "preposition · 介词"], [44, "object · 宾语", "better conversations", "宾语"]], "ch": "making better conversations 把谈话聊得更好"}, "43": {"w": "better", "pos": "adj", "posL": "Adjective (Comparative) · 形容词比较级", "ipa": "/ˈbetə/", "mean": "更好的", "se": "定语", "lk": [[44, "object · 宾语"]], "wb": "good → better → best"}, "44": {"w": "conversations.", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˌkɒnvəˈseɪʃnz/", "mean": "谈话", "se": "宾语", "lk": [[42, "object of a preposition · 介词宾语"]]}}, "p2": {"0": {"w": "1.", "pos": "num", "posL": "Number · 序号", "ipa": "/wʌn/", "mean": "第一条", "se": "序号", "lk": []}, "1": {"w": "Listen", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/ˈlɪsn/", "mean": "听", "se": "谓语", "lk": [[2, "manner adverbial · 方式状语"]], "ch": "listen carefully 认真听 · 祈使句：省略主语 you，动词原形开头"}, "2": {"w": "carefully", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈkeəfəli/", "mean": "仔细地、认真地", "se": "方式状语", "lk": [[1, "predicate · 谓语"]], "wb": "careful + -ly → carefully"}, "3": {"w": "and", "pos": "conj", "posL": "Coordinating Conjunction · 并列连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[1, "predicate · 谓语"], [4, "predicate · 谓语"]]}, "4": {"w": "show", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/ʃəʊ/", "mean": "表现出", "se": "谓语", "lk": [[5, "object · 宾语"], [7, "object of a preposition · 介词宾语"]], "ch": "show interest in … 对……表现出兴趣"}, "5": {"w": "interest", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/ˈɪntrəst/", "mean": "兴趣", "se": "宾语", "lk": [[4, "predicate · 谓语"], [6, "preposition · 介词"]], "ch": "interest in … 对……的兴趣"}, "6": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "对……（方面）", "se": "介词", "lk": [[5, "object · 宾语"], [7, "object of a preposition · 介词宾语"]], "ch": "show interest in … 对……表现出兴趣"}, "7": {"w": "others.", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈʌðəz/", "mean": "别人", "se": "介词宾语", "lk": [[6, "preposition · 介词"]]}, "8": {"w": "One", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/wʌn/", "mean": "……之一", "se": "主语", "lk": [[13, "attribute · 定语", "of the most important things", "定语"], [14, "linking verb · 系动词"]], "ch": "one of + 复数名词 ……之一"}, "9": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……中的", "se": "介词", "lk": [[8, "subject · 主语"], [13, "object of a preposition · 介词宾语", "the most important things", "介词宾语"]]}, "10": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "（最高级前用 the）", "se": "冠词", "lk": [[13, "object of a preposition · 介词宾语"]]}, "11": {"w": "most", "pos": "adv", "posL": "Adverb · 副词（构成最高级）", "ipa": "/məʊst/", "mean": "最", "se": "状语", "lk": [[12, "attribute · 定语"]], "ch": "the most important 最重要的"}, "12": {"w": "important", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɪmˈpɔːtnt/", "mean": "重要的", "se": "定语", "lk": [[13, "object of a preposition · 介词宾语"]]}, "13": {"w": "things", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/θɪŋz/", "mean": "事情", "se": "介词宾语", "lk": [[9, "preposition · 介词"]], "ch": "one of 后面的名词用复数"}, "14": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[8, "subject · 主语", "One", "主语"], [16, "predicative · 表语", "to listen to the person", "表语"]], "ch": "主语是 One，所以用 is"}, "15": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号）", "se": "不定式", "lk": [[16, "predicative · 表语"]]}, "16": {"w": "listen", "pos": "verb", "posL": "Verb · 不定式（作表语）", "ipa": "/ˈlɪsn/", "mean": "听", "se": "表语", "lk": [[14, "linking verb · 系动词"], [19, "object of a preposition · 介词宾语", "the person", "介词宾语"]], "ch": "listen to sb. 听某人说话"}, "17": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "（听）……", "se": "介词", "lk": [[16, "predicative · 表语"], [19, "object of a preposition · 介词宾语"]], "ch": "listen to sb. 听某人说话"}, "18": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "那个", "se": "冠词", "lk": [[19, "object of a preposition · 介词宾语"]]}, "19": {"w": "person", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈpɜːsn/", "mean": "人", "se": "介词宾语", "lk": [[17, "preposition · 介词"], [22, "relative clause · 定语从句", "you speak to", "定语从句"]], "ch": "后面的 you speak to 修饰 the person（省略了 who / that）"}, "20": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[21, "predicate · 谓语"]], "ch": "定语从句 you speak to 的主语"}, "21": {"w": "speak", "pos": "verb", "posL": "Verb · 动词", "ipa": "/spiːk/", "mean": "说话", "se": "谓语", "lk": [[20, "subject · 主语"], [19, "antecedent · 先行词", "the person"]], "ch": "speak to sb. 和某人说话"}, "22": {"w": "to.", "pos": "prep", "posL": "Preposition · 介词（留在句末）", "ipa": "/tuː/", "mean": "和、对（某人）", "se": "介词", "lk": [[21, "predicate · 谓语"], [19, "object of a preposition · 介词宾语", "the person", "介词宾语"]], "ch": "speak to sb. 和某人说话 · to 的宾语就是前面的 the person，所以 to 留在句末"}, "23": {"w": "If", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/ɪf/", "mean": "如果", "se": "连词", "lk": [[25, "linking verb · 系动词"], [31, "predicate · 谓语", "will find", "谓语"]], "ch": "if 从句用一般现在时，主句用 will + 动词原形"}, "24": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[25, "linking verb · 系动词"]]}, "25": {"w": "are", "pos": "verb", "posL": "Linking Verb · 系动词", "ipa": "/ɑː/", "mean": "是", "se": "系动词", "lk": [[24, "subject · 主语"], [28, "predicative · 表语", "a good listener", "表语"]]}, "26": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[28, "predicative · 表语"]]}, "27": {"w": "good", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɡʊd/", "mean": "好的", "se": "定语", "lk": [[28, "predicative · 表语"]]}, "28": {"w": "listener,", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈlɪsənə/", "mean": "倾听者", "se": "表语", "lk": [[25, "linking verb · 系动词"]], "wb": "listen + -er → listener（听的人）"}, "29": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[31, "predicate · 谓语", "will find", "谓语"]]}, "30": {"w": "will", "pos": "aux", "posL": "Modal Verb · 情态动词（表将来）", "ipa": "/wɪl/", "mean": "会、将", "se": "情态动词", "lk": [[31, "predicate · 谓语"]], "ch": "主句用将来时：条件成立，结果就会发生"}, "31": {"w": "find", "pos": "verb", "posL": "Verb · 动词原形", "ipa": "/faɪnd/", "mean": "发现", "se": "谓语", "lk": [[29, "subject · 主语"], [34, "object · 宾语", "some good points", "宾语"]]}, "32": {"w": "some", "pos": "det", "posL": "Quantifier · 数量限定词", "ipa": "/səm/", "mean": "一些", "se": "限定词", "lk": [[34, "object · 宾语"]]}, "33": {"w": "good", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɡʊd/", "mean": "好的", "se": "定语", "lk": [[34, "object · 宾语"]]}, "34": {"w": "points", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/pɔɪnts/", "mean": "可以接着问的要点", "se": "宾语", "lk": [[31, "predicate · 谓语"], [38, "attribute · 定语", "to ask questions about", "定语"]]}, "35": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号）", "se": "不定式", "lk": [[36, "attribute · 定语"]]}, "36": {"w": "ask", "pos": "verb", "posL": "Verb · 不定式（作定语）", "ipa": "/ɑːsk/", "mean": "问", "se": "定语", "lk": [[37, "object · 宾语"], [34, "object · 宾语", "some good points"]], "ch": "ask questions about … 就……提问"}, "37": {"w": "questions", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈkwestʃənz/", "mean": "问题", "se": "宾语", "lk": [[36, "attribute · 定语"]]}, "38": {"w": "about.", "pos": "prep", "posL": "Preposition · 介词（留在句末）", "ipa": "/əˈbaʊt/", "mean": "关于", "se": "介词", "lk": [[34, "object of a preposition · 介词宾语", "some good points", "介词宾语"]], "ch": "ask questions about … 就……提问 · about 的宾语就是前面的 points，所以留在句末"}, "39": {"w": "For", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fər/", "mean": "（for example 例如）", "se": "介词", "lk": [[40, "object of a preposition · 介词宾语"]], "ch": "for example 例如"}, "40": {"w": "example,", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ɪɡˈzɑːmpl/", "mean": "例子", "se": "介词宾语", "lk": [[39, "preposition · 介词"]], "ch": "for example 例如 · For example 整个是插入语，用来举例"}, "41": {"w": "if", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/ɪf/", "mean": "如果", "se": "连词", "lk": [[43, "predicate · 谓语"], [57, "predicate · 谓语", "will surely be happy", "谓语"]]}, "42": {"w": "someone", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈsʌmwʌn/", "mean": "某人", "se": "主语", "lk": [[43, "predicate · 谓语"]], "ch": "不说明是男是女时，后面常用 their / they 指代 someone"}, "43": {"w": "tells", "pos": "verb", "posL": "Verb · 动词三单", "ipa": "/telz/", "mean": "告诉", "se": "谓语", "lk": [[42, "subject · 主语"], [44, "indirect object · 间接宾语"], [46, "direct object · 直接宾语", "their hobby", "直接宾语"]], "ch": "tell sb. sth. 告诉某人某事"}, "44": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "间接宾语", "lk": [[43, "predicate · 谓语"]]}, "45": {"w": "their", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/ðeə/", "mean": "那个人的（指前面的 someone）", "se": "限定词", "lk": [[46, "direct object · 直接宾语"], [42, "referent · 指代对象", "someone"]]}, "46": {"w": "hobby", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈhɒbi/", "mean": "爱好", "se": "直接宾语", "lk": [[43, "predicate · 谓语"]]}, "47": {"w": "and", "pos": "conj", "posL": "Coordinating Conjunction · 并列连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[43, "predicate · 谓语"], [50, "predicate · 谓语", "can ask", "谓语"]], "ch": "and 连接两个条件：他告诉你爱好，你又能就它提问"}, "48": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[50, "predicate · 谓语", "can ask", "谓语"]]}, "49": {"w": "can", "pos": "aux", "posL": "Modal Verb · 情态动词", "ipa": "/kæn/", "mean": "能够", "se": "情态动词", "lk": [[50, "predicate · 谓语"]]}, "50": {"w": "ask", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ɑːsk/", "mean": "问", "se": "谓语", "lk": [[48, "subject · 主语"], [51, "object · 宾语"], [52, "prepositional phrase · 介词短语", "about it", "介词短语"]], "ch": "ask questions about … 就……提问"}, "51": {"w": "questions", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈkwestʃənz/", "mean": "问题", "se": "宾语", "lk": [[50, "predicate · 谓语"]]}, "52": {"w": "about", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əˈbaʊt/", "mean": "关于", "se": "介词", "lk": [[53, "object of a preposition · 介词宾语"]]}, "53": {"w": "it,", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/ɪt/", "mean": "它（指那个爱好）", "se": "介词宾语", "lk": [[52, "preposition · 介词"], [46, "referent · 指代对象", "their hobby"]]}, "54": {"w": "they", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/ðeɪ/", "mean": "那个人（指前面的 someone）", "se": "主语", "lk": [[57, "predicate · 谓语", "will surely be", "谓语"], [42, "referent · 指代对象", "someone"]]}, "55": {"w": "will", "pos": "aux", "posL": "Modal Verb · 情态动词（表将来）", "ipa": "/wɪl/", "mean": "会、将", "se": "情态动词", "lk": [[57, "linking verb · 系动词"]], "ch": "if 从句用一般现在时，主句用 will + 动词原形"}, "56": {"w": "surely", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈʃʊəli/", "mean": "一定", "se": "状语", "lk": [[57, "linking verb · 系动词"]], "wb": "sure + -ly → surely"}, "57": {"w": "be", "pos": "verb", "posL": "Linking Verb · 系动词原形", "ipa": "/bi/", "mean": "是、会（开心）", "se": "系动词", "lk": [[54, "subject · 主语"], [58, "predicative · 表语"]]}, "58": {"w": "happy", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈhæpi/", "mean": "乐意的、开心的", "se": "表语", "lk": [[57, "linking verb · 系动词"], [60, "adverbial · 状语", "to continue the conversation", "状语"]], "ch": "be happy to do 乐意做某事"}, "59": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号）", "se": "不定式", "lk": [[60, "adverbial · 状语"]]}, "60": {"w": "continue", "pos": "verb", "posL": "Verb · 不定式", "ipa": "/kənˈtɪnjuː/", "mean": "继续", "se": "状语", "lk": [[58, "predicative · 表语"], [62, "object · 宾语", "the conversation", "宾语"]], "ch": "continue the conversation 把谈话接着进行下去"}, "61": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "这场", "se": "冠词", "lk": [[62, "object · 宾语"]]}, "62": {"w": "conversation.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˌkɒnvəˈseɪʃn/", "mean": "谈话", "se": "宾语", "lk": [[60, "adverbial · 状语"]]}}, "p3": {"0": {"w": "2.", "pos": "num", "posL": "Number · 序号", "ipa": "/tuː/", "mean": "第二条", "se": "序号", "lk": []}, "1": {"w": "Choose", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/tʃuːz/", "mean": "选择", "se": "谓语", "lk": [[4, "object · 宾语", "the right topic", "宾语"]], "ch": "祈使句：省略主语 you"}, "2": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "（那个）", "se": "冠词", "lk": [[4, "object · 宾语"]]}, "3": {"w": "right", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/raɪt/", "mean": "合适的、恰当的", "se": "定语", "lk": [[4, "object · 宾语"]], "ch": "the right topic 合适的话题"}, "4": {"w": "topic.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈtɒpɪk/", "mean": "话题", "se": "宾语", "lk": [[1, "predicate · 谓语"]]}, "5": {"w": "Some", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/sʌm/", "mean": "一些", "se": "主语", "lk": [[9, "attribute · 定语", "of the best topics", "定语"], [11, "predicate · 谓语", "might be", "谓语"]], "ch": "some of … ……中的一些"}, "6": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……中的", "se": "介词", "lk": [[9, "object of a preposition · 介词宾语", "the best topics", "介词宾语"]]}, "7": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "（最高级前用 the）", "se": "冠词", "lk": [[9, "object of a preposition · 介词宾语"]]}, "8": {"w": "best", "pos": "adj", "posL": "Adjective (Superlative) · 形容词最高级", "ipa": "/best/", "mean": "最好的", "se": "定语", "lk": [[9, "object of a preposition · 介词宾语"]], "wb": "good → better → best"}, "9": {"w": "topics", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈtɒpɪks/", "mean": "话题", "se": "介词宾语", "lk": [[6, "preposition · 介词"]]}, "10": {"w": "might", "pos": "aux", "posL": "Modal Verb · 情态动词", "ipa": "/maɪt/", "mean": "可能", "se": "情态动词", "lk": [[11, "linking verb · 系动词"]], "ch": "语气委婉，不说得太肯定"}, "11": {"w": "be", "pos": "verb", "posL": "Linking Verb · 系动词原形", "ipa": "/bi/", "mean": "是", "se": "系动词", "lk": [[5, "subject · 主语", "Some", "主语"], [13, "predicative · 表语", "the weather", "表语"]]}, "12": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "（天气前用 the）", "se": "冠词", "lk": [[13, "predicative · 表语"]]}, "13": {"w": "weather,", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/ˈweðə/", "mean": "天气", "se": "表语", "lk": [[11, "linking verb · 系动词"]]}, "14": {"w": "sports,", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/spɔːts/", "mean": "体育运动", "se": "表语", "lk": [[11, "linking verb · 系动词"]]}, "15": {"w": "music,", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "se": "表语", "lk": [[11, "linking verb · 系动词"]]}, "16": {"w": "films,", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/fɪlmz/", "mean": "电影", "se": "表语", "lk": [[11, "linking verb · 系动词"]]}, "17": {"w": "food,", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/fuːd/", "mean": "食物", "se": "表语", "lk": [[11, "linking verb · 系动词"]]}, "18": {"w": "or", "pos": "conj", "posL": "Coordinating Conjunction · 并列连词", "ipa": "/ɔː/", "mean": "或者", "se": "连词", "lk": [[17, "predicative · 表语"], [19, "predicative · 表语"]], "ch": "列举几样时，最后一项前面用 or（或 and）"}, "19": {"w": "travel.", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/ˈtrævl/", "mean": "旅行", "se": "表语", "lk": [[11, "linking verb · 系动词"]]}, "20": {"w": "However,", "pos": "adv", "posL": "Adverb · 副词（表转折）", "ipa": "/haʊˈevə/", "mean": "然而", "se": "状语", "lk": [[23, "main clause · 主句", "it is impolite", "主句"]], "ch": "前面谈适合聊的话题，这里转说哪些问题不宜问"}, "21": {"w": "it", "pos": "pron", "posL": "Pronoun · 代词（形式主语）", "ipa": "/ɪt/", "mean": "（形式主语，指后面的 to ask …）", "se": "形式主语", "lk": [[25, "real subject · 真正的主语", "to ask someone’s age", "真正的主语"]], "ch": "It is + 形容词 + to do … 做……是……的"}, "22": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[21, "formal subject · 形式主语"], [23, "predicative · 表语"]]}, "23": {"w": "impolite", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˌɪmpəˈlaɪt/", "mean": "不礼貌的", "se": "表语", "lk": [[22, "linking verb · 系动词"]], "wb": "im- + polite（有礼貌的）→ impolite"}, "24": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号）", "se": "不定式", "lk": [[25, "real subject · 真正的主语"]]}, "25": {"w": "ask", "pos": "verb", "posL": "Verb · 不定式（真正的主语）", "ipa": "/ɑːsk/", "mean": "问、打听", "se": "真正的主语", "lk": [[27, "object · 宾语", "someone’s age", "宾语"], [21, "formal subject · 形式主语", "it"]]}, "26": {"w": "someone’s", "pos": "pron", "posL": "Possessive · 不定代词所有格", "ipa": "/ˈsʌmwʌnz/", "mean": "别人的", "se": "定语", "lk": [[27, "object · 宾语"]], "wb": "someone + ’s → 某人的"}, "27": {"w": "age,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/eɪdʒ/", "mean": "年龄", "se": "宾语", "lk": [[25, "real subject · 真正的主语"]]}, "28": {"w": "weight,", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/weɪt/", "mean": "体重", "se": "宾语", "lk": [[25, "real subject · 真正的主语"]]}, "29": {"w": "or", "pos": "conj", "posL": "Coordinating Conjunction · 并列连词", "ipa": "/ɔː/", "mean": "或者", "se": "连词", "lk": [[28, "object · 宾语"], [32, "object · 宾语", "other personal information", "宾语"]]}, "30": {"w": "other", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈʌðə/", "mean": "其他的", "se": "定语", "lk": [[32, "object · 宾语"]]}, "31": {"w": "personal", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈpɜːsənl/", "mean": "个人的、私人的", "se": "定语", "lk": [[32, "object · 宾语"]], "ch": "personal information 个人信息", "wb": "person + -al → personal"}, "32": {"w": "information.", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/ˌɪnfəˈmeɪʃn/", "mean": "信息", "se": "宾语", "lk": [[25, "real subject · 真正的主语"]], "ch": "personal information 个人信息"}, "33": {"w": "Also,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɔːlsəʊ/", "mean": "另外、而且", "se": "状语", "lk": [[41, "predicate · 谓语", "don’t argue", "谓语"]], "ch": "放在句首，再补充一条"}, "34": {"w": "if", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/ɪf/", "mean": "如果", "se": "连词", "lk": [[37, "predicate · 谓语", "don’t agree", "谓语"], [41, "predicate · 谓语", "don’t argue", "谓语"]]}, "35": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[37, "predicate · 谓语", "don’t agree", "谓语"]]}, "36": {"w": "don’t", "pos": "aux", "posL": "Auxiliary Verb · 助动词 + not", "ipa": "/dəʊnt/", "mean": "不（do not）", "se": "助动词", "lk": [[37, "predicate · 谓语"]], "wb": "don’t = do not"}, "37": {"w": "agree", "pos": "verb", "posL": "Verb · 动词", "ipa": "/əˈɡriː/", "mean": "同意", "se": "谓语", "lk": [[35, "subject · 主语"], [38, "prepositional phrase · 介词短语", "with others", "介词短语"]], "ch": "agree with sb. 同意某人（的看法）"}, "38": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和（某人看法一致）", "se": "介词", "lk": [[39, "object of a preposition · 介词宾语"]], "ch": "agree with sb. 同意某人"}, "39": {"w": "others,", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈʌðəz/", "mean": "别人", "se": "介词宾语", "lk": [[38, "preposition · 介词"]]}, "40": {"w": "don’t", "pos": "aux", "posL": "Auxiliary Verb · 助动词 + not（否定祈使句）", "ipa": "/dəʊnt/", "mean": "不要", "se": "助动词", "lk": [[41, "predicate · 谓语"]], "ch": "否定祈使句：Don’t + 动词原形"}, "41": {"w": "argue", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/ˈɑːɡjuː/", "mean": "争论、争吵", "se": "谓语", "lk": [[42, "prepositional phrase · 介词短语", "with them", "介词短语"]], "ch": "argue with sb. 和某人争论"}, "42": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和", "se": "介词", "lk": [[43, "object of a preposition · 介词宾语"]], "ch": "argue with sb. 和某人争论"}, "43": {"w": "them.", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/ðəm/", "mean": "他们（指 others）", "se": "介词宾语", "lk": [[42, "preposition · 介词"], [39, "referent · 指代对象", "others"]]}, "44": {"w": "Just", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/dʒʌst/", "mean": "只要、就", "se": "状语", "lk": [[45, "predicate · 谓语"]], "ch": "祈使句前加 just，语气更轻松"}, "45": {"w": "move", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/muːv/", "mean": "移动、转", "se": "谓语", "lk": [[46, "particle · 小品词"], [49, "object of a preposition · 介词宾语", "another topic", "介词宾语"]], "ch": "move on to … 转到（下一个）……"}, "46": {"w": "on", "pos": "adv", "posL": "Adverb Particle · 副词小品词", "ipa": "/ɒn/", "mean": "接着往下", "se": "小品词", "lk": [[45, "predicate · 谓语"]], "ch": "move on 接着往下走"}, "47": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "到", "se": "介词", "lk": [[49, "object of a preposition · 介词宾语"]], "ch": "move on to … 转到……"}, "48": {"w": "another", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/əˈnʌðə/", "mean": "另一个", "se": "限定词", "lk": [[49, "object of a preposition · 介词宾语"]], "wb": "an + other → another，后面接单数名词"}, "49": {"w": "topic.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈtɒpɪk/", "mean": "话题", "se": "介词宾语", "lk": [[47, "preposition · 介词"]]}}, "p4": {"0": {"w": "3.", "pos": "num", "posL": "Number · 序号", "ipa": "/θriː/", "mean": "第三条", "se": "序号", "lk": []}, "1": {"w": "Be", "pos": "verb", "posL": "Linking Verb · 系动词原形（祈使句）", "ipa": "/bi/", "mean": "要（做到）", "se": "系动词", "lk": [[4, "predicative · 表语", "honest and sincere", "表语"]], "ch": "祈使句用 Be 开头：Be + 形容词"}, "2": {"w": "honest", "pos": "adj", "posL": "Adjective · 形容词（h 不发音）", "ipa": "/ˈɒnɪst/", "mean": "诚实的", "se": "表语", "lk": [[1, "linking verb · 系动词"]]}, "3": {"w": "and", "pos": "conj", "posL": "Coordinating Conjunction · 并列连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[2, "predicative · 表语"], [4, "predicative · 表语"]]}, "4": {"w": "sincere.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/sɪnˈsɪə/", "mean": "真诚的", "se": "表语", "lk": [[1, "linking verb · 系动词"]]}, "5": {"w": "If", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/ɪf/", "mean": "如果", "se": "连词", "lk": [[7, "predicate · 谓语", "have no idea", "谓语"], [14, "predicate · 谓语", "just say", "谓语"]]}, "6": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[7, "predicate · 谓语"]]}, "7": {"w": "have", "pos": "verb", "posL": "Verb · 动词", "ipa": "/hæv/", "mean": "有", "se": "谓语", "lk": [[6, "subject · 主语"], [9, "object · 宾语", "no idea", "宾语"]], "ch": "have no idea of … 对……一点不了解"}, "8": {"w": "no", "pos": "det", "posL": "Determiner · 限定词（否定）", "ipa": "/nəʊ/", "mean": "没有", "se": "限定词", "lk": [[9, "object · 宾语"]]}, "9": {"w": "idea", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/aɪˈdɪə/", "mean": "想法、了解", "se": "宾语", "lk": [[7, "predicate · 谓语"], [12, "attribute · 定语", "of a subject", "定语"]], "ch": "have no idea 不知道、不了解"}, "10": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "关于", "se": "介词", "lk": [[12, "object of a preposition · 介词宾语", "a subject", "介词宾语"]]}, "11": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[12, "object of a preposition · 介词宾语"]]}, "12": {"w": "subject,", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈsʌbdʒɪkt/", "mean": "话题、领域", "se": "介词宾语", "lk": [[10, "preposition · 介词"]]}, "13": {"w": "just", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/dʒʌst/", "mean": "只要、就", "se": "状语", "lk": [[14, "predicate · 谓语"]]}, "14": {"w": "say", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/seɪ/", "mean": "说", "se": "谓语", "lk": [[20, "object · 宾语", "I don’t know much about it", "宾语"]], "ch": "祈使句：省略主语 you"}, "15": {"w": "“I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我（说这句话的人）", "se": "主语", "lk": [[17, "predicate · 谓语", "don’t know", "谓语"]], "ch": "引号里是要说的原话"}, "16": {"w": "don’t", "pos": "aux", "posL": "Auxiliary Verb · 助动词 + not", "ipa": "/dəʊnt/", "mean": "不（do not）", "se": "助动词", "lk": [[17, "predicate · 谓语"]]}, "17": {"w": "know", "pos": "verb", "posL": "Verb · 动词", "ipa": "/nəʊ/", "mean": "知道、了解", "se": "谓语", "lk": [[15, "subject · 主语"], [18, "object · 宾语"]], "ch": "know much about … 对……了解很多"}, "18": {"w": "much", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/mʌtʃ/", "mean": "很多", "se": "宾语", "lk": [[17, "predicate · 谓语"]], "ch": "not … much：不太多"}, "19": {"w": "about", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əˈbaʊt/", "mean": "关于", "se": "介词", "lk": [[20, "object of a preposition · 介词宾语"]]}, "20": {"w": "it.”", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/ɪt/", "mean": "它（指那个话题）", "se": "介词宾语", "lk": [[19, "preposition · 介词"], [12, "referent · 指代对象", "subject"]]}, "21": {"w": "If", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/ɪf/", "mean": "如果", "se": "连词", "lk": [[23, "predicate · 谓语"], [30, "predicate · 谓语", "mention", "谓语"]]}, "22": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[23, "predicate · 谓语"]]}, "23": {"w": "want", "pos": "verb", "posL": "Verb · 动词", "ipa": "/wɒnt/", "mean": "想要", "se": "谓语", "lk": [[22, "subject · 主语"], [25, "object · 宾语", "to make the other person happy", "宾语"]], "ch": "want to do 想要做某事"}, "24": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号）", "se": "不定式", "lk": [[25, "object · 宾语"]]}, "25": {"w": "make", "pos": "verb", "posL": "Verb · 不定式（作宾语）", "ipa": "/meɪk/", "mean": "使、让", "se": "宾语", "lk": [[28, "object · 宾语", "the other person", "宾语"], [29, "object complement · 宾语补足语"]], "ch": "make sb. happy 让某人开心"}, "26": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ði/", "mean": "（那个）", "se": "冠词", "lk": [[28, "object · 宾语"]]}, "27": {"w": "other", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈʌðə/", "mean": "另一位的（the other person 指对方）", "se": "定语", "lk": [[28, "object · 宾语"]], "ch": "the other person 对方（两个人里的另一个）"}, "28": {"w": "person", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈpɜːsn/", "mean": "人", "se": "宾语", "lk": [[25, "object · 宾语"]], "ch": "the other person 对方"}, "29": {"w": "happy,", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈhæpi/", "mean": "开心的", "se": "宾语补足语", "lk": [[28, "object · 宾语", "the other person", "宾语"]], "ch": "make sb. happy 让某人开心"}, "30": {"w": "mention", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/ˈmenʃn/", "mean": "提到、说起", "se": "谓语", "lk": [[35, "object · 宾语", "his or her strong points", "宾语"]]}, "31": {"w": "his", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɪz/", "mean": "他的", "se": "限定词", "lk": [[35, "object · 宾语"], [28, "referent · 指代对象", "the other person"]], "ch": "his or her：对方可能是男，也可能是女"}, "32": {"w": "or", "pos": "conj", "posL": "Coordinating Conjunction · 并列连词", "ipa": "/ɔː/", "mean": "或者", "se": "连词", "lk": [[31, "determiner · 限定词"], [33, "determiner · 限定词"]]}, "33": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的", "se": "限定词", "lk": [[35, "object · 宾语"], [28, "referent · 指代对象", "the other person"]]}, "34": {"w": "strong", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/strɒŋ/", "mean": "强的、好的", "se": "定语", "lk": [[35, "object · 宾语"]], "ch": "strong points 长处、优点"}, "35": {"w": "points.", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/pɔɪnts/", "mean": "方面、点", "se": "宾语", "lk": [[30, "predicate · 谓语"]], "ch": "strong points 长处、优点"}, "36": {"w": "But", "pos": "conj", "posL": "Coordinating Conjunction · 并列连词（表转折）", "ipa": "/bət/", "mean": "但是", "se": "连词", "lk": [[39, "predicate · 谓语", "don’t just pretend", "谓语"]]}, "37": {"w": "don’t", "pos": "aux", "posL": "Auxiliary Verb · 助动词 + not（否定祈使句）", "ipa": "/dəʊnt/", "mean": "不要", "se": "助动词", "lk": [[39, "predicate · 谓语"]], "ch": "否定祈使句：Don’t + 动词原形"}, "38": {"w": "just", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/dʒʌst/", "mean": "仅仅、只是", "se": "状语", "lk": [[39, "predicate · 谓语"]]}, "39": {"w": "pretend", "pos": "verb", "posL": "Verb · 动词", "ipa": "/prɪˈtend/", "mean": "假装", "se": "谓语", "lk": [[42, "object · 宾语", "to be nice", "宾语"]], "ch": "pretend to do 假装做某事"}, "40": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（不定式符号）", "se": "不定式", "lk": [[41, "linking verb · 系动词"]]}, "41": {"w": "be", "pos": "verb", "posL": "Linking Verb · 系动词（不定式）", "ipa": "/bi/", "mean": "是、显得", "se": "系动词", "lk": [[42, "predicative · 表语"]]}, "42": {"w": "nice,", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/naɪs/", "mean": "友好的、客气的", "se": "表语", "lk": [[41, "linking verb · 系动词"]]}, "43": {"w": "because", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/bɪˈkɒz/", "mean": "因为", "se": "连词", "lk": [[46, "predicate · 谓语", "can find out", "谓语"], [39, "predicate · 谓语", "pretend"]], "ch": "because 引出原因状语从句"}, "44": {"w": "people", "pos": "noun", "posL": "Noun (Plural) · 集合名词（复数意义）", "ipa": "/ˈpiːpl/", "mean": "人们、别人", "se": "主语", "lk": [[46, "predicate · 谓语", "can find out", "谓语"]], "ch": "people 本身就是复数"}, "45": {"w": "can", "pos": "aux", "posL": "Modal Verb · 情态动词", "ipa": "/kæn/", "mean": "能够", "se": "情态动词", "lk": [[46, "predicate · 谓语"]]}, "46": {"w": "find", "pos": "verb", "posL": "Verb · 动词", "ipa": "/faɪnd/", "mean": "发现、看出", "se": "谓语", "lk": [[47, "particle · 小品词"], [51, "object clause · 宾语从句", "you are not telling the truth", "宾语从句"]], "ch": "find out 发现、查明"}, "47": {"w": "out", "pos": "adv", "posL": "Adverb Particle · 副词小品词", "ipa": "/aʊt/", "mean": "出来", "se": "小品词", "lk": [[46, "predicate · 谓语"]], "ch": "find out 发现、查明"}, "48": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[51, "predicate · 谓语", "are not telling", "谓语"]], "ch": "宾语从句的主语（前面省略了 that）"}, "49": {"w": "are", "pos": "aux", "posL": "Auxiliary Verb · 助动词（现在进行时）", "ipa": "/ɑː/", "mean": "（正在，构成进行时）", "se": "助动词", "lk": [[51, "predicate · 谓语"]], "ch": "be + doing：现在进行时"}, "50": {"w": "not", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/nɒt/", "mean": "不", "se": "状语", "lk": [[51, "predicate · 谓语"]]}, "51": {"w": "telling", "pos": "verb", "posL": "Verb (-ing) · 现在分词（进行时）", "ipa": "/ˈtelɪŋ/", "mean": "说", "se": "谓语", "lk": [[48, "subject · 主语"], [53, "object · 宾语", "the truth", "宾语"]], "ch": "tell the truth 说实话"}, "52": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "（用于固定搭配 tell the truth，说实话）", "se": "冠词", "lk": [[53, "object · 宾语"]]}, "53": {"w": "truth.", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/truːθ/", "mean": "实话、真相", "se": "宾语", "lk": [[51, "predicate · 谓语"]], "ch": "tell the truth 说实话", "wb": "true（真的）→ truth（实话）"}}, "p5": {"0": {"w": "4.", "pos": "num", "posL": "Number · 序号", "ipa": "/fɔː/", "mean": "第四条", "se": "序号", "lk": []}, "1": {"w": "Pay", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/peɪ/", "mean": "付出（注意）", "se": "谓语", "lk": [[2, "object · 宾语"], [6, "object of a preposition · 介词宾语", "your body language", "介词宾语"]], "ch": "pay attention to … 注意……"}, "2": {"w": "attention", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/əˈtenʃn/", "mean": "注意", "se": "宾语", "lk": [[1, "predicate · 谓语"]], "ch": "pay attention to … 注意……"}, "3": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "对、向", "se": "介词", "lk": [[6, "object of a preposition · 介词宾语", "your body language", "介词宾语"]], "ch": "pay attention to … 注意……"}, "4": {"w": "your", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/jɔː/", "mean": "你的", "se": "限定词", "lk": [[6, "object of a preposition · 介词宾语"]]}, "5": {"w": "body", "pos": "noun", "posL": "Noun as Modifier · 名词作定语", "ipa": "/ˈbɒdi/", "mean": "身体", "se": "定语", "lk": [[6, "object of a preposition · 介词宾语"]], "ch": "body language 肢体语言"}, "6": {"w": "language.", "pos": "noun", "posL": "Noun · 不可数名词", "ipa": "/ˈlæŋɡwɪdʒ/", "mean": "语言", "se": "介词宾语", "lk": [[3, "preposition · 介词"]], "ch": "body language 肢体语言（姿势、表情、手势）"}, "7": {"w": "Sometimes", "pos": "adv", "posL": "Adverb of Frequency · 频度副词", "ipa": "/ˈsʌmtaɪmz/", "mean": "有时", "se": "状语", "lk": [[9, "linking verb · 系动词"]]}, "8": {"w": "it", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/ɪt/", "mean": "它（指肢体语言）", "se": "主语", "lk": [[9, "linking verb · 系动词"], [6, "referent · 指代对象", "body language"]]}, "9": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[8, "subject · 主语"], [12, "predicative · 表语"]]}, "10": {"w": "just", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/dʒʌst/", "mean": "正好、完全", "se": "状语", "lk": [[12, "predicative · 表语"]]}, "11": {"w": "as", "pos": "adv", "posL": "Adverb · 副词（as … as 的第一个 as）", "ipa": "/əz/", "mean": "同样地", "se": "状语", "lk": [[12, "predicative · 表语"], [13, "preposition · 介词"]], "ch": "as + 形容词原级 + as 和……一样……"}, "12": {"w": "important", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɪmˈpɔːtnt/", "mean": "重要的", "se": "表语", "lk": [[9, "linking verb · 系动词"]]}, "13": {"w": "as", "pos": "prep", "posL": "Preposition · 介词（as … as 的第二个 as）", "ipa": "/əz/", "mean": "和……（一样）", "se": "介词", "lk": [[15, "object of a preposition · 介词宾语", "your words", "介词宾语"]], "ch": "as + 形容词原级 + as 和……一样……"}, "14": {"w": "your", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/jɔː/", "mean": "你的", "se": "限定词", "lk": [[15, "object of a preposition · 介词宾语"]]}, "15": {"w": "words.", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/wɜːdz/", "mean": "话、说的话", "se": "介词宾语", "lk": [[13, "preposition · 介词"]]}, "16": {"w": "Don’t", "pos": "aux", "posL": "Auxiliary Verb · 助动词 + not（否定祈使句）", "ipa": "/dəʊnt/", "mean": "不要", "se": "助动词", "lk": [[17, "linking verb · 系动词"]], "ch": "否定祈使句：Don’t + 动词原形"}, "17": {"w": "be", "pos": "verb", "posL": "Linking Verb · 系动词原形", "ipa": "/bi/", "mean": "（处于某种状态）", "se": "系动词", "lk": [[18, "predicative · 表语"]], "ch": "Don’t be + 形容词 别……"}, "18": {"w": "nervous.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈnɜːvəs/", "mean": "紧张的", "se": "表语", "lk": [[17, "linking verb · 系动词"]]}, "19": {"w": "Stand", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/stænd/", "mean": "站", "se": "谓语", "lk": [[20, "particle · 小品词"], [21, "manner adverbial · 方式状语"]], "ch": "stand up straight 站直 · 三个祈使句并列：Stand up straight, smile, and be yourself"}, "20": {"w": "up", "pos": "adv", "posL": "Adverb Particle · 副词小品词", "ipa": "/ʌp/", "mean": "（站）起来、站好", "se": "小品词", "lk": [[19, "predicate · 谓语"]], "ch": "stand up 站起来"}, "21": {"w": "straight,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/streɪt/", "mean": "笔直地（指身体挺直）", "se": "方式状语", "lk": [[19, "predicate · 谓语"]], "ch": "stand up straight 站直"}, "22": {"w": "smile,", "pos": "verb", "posL": "Verb · 动词原形（祈使句）", "ipa": "/smaɪl/", "mean": "微笑", "se": "谓语", "lk": [[19, "predicate · 谓语"], [24, "linking verb · 系动词"]]}, "23": {"w": "and", "pos": "conj", "posL": "Coordinating Conjunction · 并列连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[22, "predicate · 谓语"], [24, "linking verb · 系动词"]]}, "24": {"w": "be", "pos": "verb", "posL": "Linking Verb · 系动词原形（祈使句）", "ipa": "/bi/", "mean": "做", "se": "系动词", "lk": [[25, "predicative + subject · 表语＋主语"]], "ch": "be yourself 做你自己"}, "25": {"w": "yourself—you", "pos": "pron", "posL": "Reflexive + Personal Pronoun · 反身代词 + 人称代词（中间是破折号）", "ipa": "/jɔːˈself juː/", "mean": "你自己——你", "se": "表语＋主语", "lk": [[24, "linking verb · 系动词"], [26, "predicate · 谓语"]], "ch": "be yourself 做你自己 · yourself 是 be yourself 的表语；破折号后的 you 是 you have a lot to offer 的主语"}, "26": {"w": "have", "pos": "verb", "posL": "Verb · 动词", "ipa": "/hæv/", "mean": "有", "se": "谓语", "lk": [[25, "predicative + subject · 表语＋主语"], [28, "object · 宾语", "a lot", "宾语"]], "ch": "have a lot to offer 有很多可以拿出来的（长处）"}, "27": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "（a lot 很多）", "se": "冠词", "lk": [[28, "object · 宾语"]]}, "28": {"w": "lot", "pos": "noun", "posL": "Noun · 名词", "ipa": "/lɒt/", "mean": "很多", "se": "宾语", "lk": [[26, "predicate · 谓语"], [30, "attribute · 定语", "to offer", "定语"]], "ch": "a lot 很多"}, "29": {"w": "to", "pos": "part", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tu/", "mean": "（不定式符号）", "se": "不定式", "lk": [[30, "attribute · 定语"]]}, "30": {"w": "offer.", "pos": "verb", "posL": "Verb · 不定式（作定语）", "ipa": "/ˈɒfə/", "mean": "提供、贡献", "se": "定语", "lk": [[28, "object · 宾语", "a lot"]], "ch": "have a lot to offer 有很多可以贡献的"}, "31": {"w": "If", "pos": "conj", "posL": "Subordinating Conjunction · 从属连词", "ipa": "/ɪf/", "mean": "如果", "se": "连词", "lk": [[34, "predicate · 谓语", "work at", "谓语"], [39, "predicate · 谓语", "will find", "谓语"]], "ch": "if 从句用一般现在时，主句用 will + 动词原形"}, "32": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[34, "predicate · 谓语"]]}, "33": {"w": "really", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈriːəli/", "mean": "真正地、确实", "se": "状语", "lk": [[34, "predicate · 谓语"]]}, "34": {"w": "work", "pos": "verb", "posL": "Verb · 动词", "ipa": "/wɜːk/", "mean": "下功夫、努力练习", "se": "谓语", "lk": [[32, "subject · 主语"], [36, "object of a preposition · 介词宾语", "it", "介词宾语"]], "ch": "work at … 在……上下功夫"}, "35": {"w": "at", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ət/", "mean": "在……上", "se": "介词", "lk": [[36, "object of a preposition · 介词宾语"]], "ch": "work at … 在……上下功夫"}, "36": {"w": "it,", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/ɪt/", "mean": "把谈话聊得更好这件事", "se": "介词宾语", "lk": [[35, "preposition · 介词"]], "ch": "work at it 在改善交谈这件事上下功夫"}, "37": {"w": "you", "pos": "pron", "posL": "Personal Pronoun · 人称代词（泛指）", "ipa": "/juː/", "mean": "你（泛指）", "se": "主语", "lk": [[39, "predicate · 谓语", "will find", "谓语"]]}, "38": {"w": "will", "pos": "aux", "posL": "Modal Verb · 情态动词（表将来）", "ipa": "/wɪl/", "mean": "会、将", "se": "情态动词", "lk": [[39, "predicate · 谓语"]]}, "39": {"w": "find", "pos": "verb", "posL": "Verb · 动词原形", "ipa": "/faɪnd/", "mean": "发现、觉得", "se": "谓语", "lk": [[37, "subject · 主语"], [41, "object · 宾语", "having conversations", "宾语"], [43, "object complement · 宾语补足语", "much easier", "宾语补足语"]], "ch": "find + 宾语 + 形容词 觉得……怎么样"}, "40": {"w": "having", "pos": "verb", "posL": "Verb (-ing) · 动名词", "ipa": "/ˈhævɪŋ/", "mean": "进行", "se": "宾语", "lk": [[41, "object · 宾语"]], "ch": "have conversations 和人谈话 · 动名词短语 having conversations 作 find 的宾语"}, "41": {"w": "conversations", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˌkɒnvəˈseɪʃnz/", "mean": "谈话", "se": "宾语", "lk": [[40, "object · 宾语"]]}, "42": {"w": "much", "pos": "adv", "posL": "Adverb · 副词（修饰比较级）", "ipa": "/mʌtʃ/", "mean": "……得多", "se": "状语", "lk": [[43, "object complement · 宾语补足语"]], "ch": "much + 比较级：……得多"}, "43": {"w": "easier.", "pos": "adj", "posL": "Adjective (Comparative) · 形容词比较级", "ipa": "/ˈiːziə/", "mean": "更容易的", "se": "宾语补足语", "lk": [[39, "predicate · 谓语"]], "wb": "easy → easier（y 变 i 加 -er）"}}};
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
    const ENTMAP = {"p1": {"words": {"0": {"ent": "", "focus": 3, "scene": ""}, "1": {"ent": "", "focus": 3, "scene": ""}, "2": {"ent": "lin", "focus": 3, "scene": "", "play": false}, "3": {"ent": "lin", "focus": 3, "scene": ""}, "4": {"ent": "", "focus": 8, "scene": ""}, "5": {"ent": "", "focus": 8, "scene": ""}, "6": {"ent": "pair", "focus": 8, "scene": "", "play": 6}, "7": {"ent": "bgSpeaker", "focus": 8, "scene": "", "ground": "bgListener"}, "8": {"ent": "bgListener", "focus": 8, "scene": ""}, "9": {"ent": "", "focus": 13, "scene": ""}, "10": {"ent": "", "focus": 13, "scene": ""}, "11": {"ent": "lin", "focus": 13, "scene": "", "play": false}, "12": {"ent": "", "focus": 13, "scene": ""}, "13": {"ent": "lin", "focus": 13, "scene": ""}, "14": {"ent": "", "focus": 17, "scene": ""}, "15": {"ent": "pair", "focus": 17, "scene": "", "play": false}, "16": {"ent": "pair", "focus": 17, "scene": ""}, "17": {"ent": "pair", "focus": 17, "scene": ""}, "18": {"ent": "lin", "focus": 20, "scene": "", "ground": "amy"}, "19": {"ent": "amy", "focus": 20, "scene": ""}, "20": {"ent": "amy", "focus": 20, "scene": ""}, "21": {"ent": "", "focus": 25, "scene": ""}, "22": {"ent": "lin", "focus": 25, "scene": ""}, "23": {"ent": "lin", "focus": 25, "scene": "", "play": false}, "24": {"ent": "lin", "focus": 25, "scene": ""}, "25": {"ent": "lin", "focus": 25, "scene": ""}, "26": {"ent": "", "focus": 28, "scene": ""}, "27": {"ent": "", "focus": 28, "scene": ""}, "28": {"ent": "", "focus": 28, "scene": ""}, "29": {"ent": "lin", "focus": 30, "scene": ""}, "30": {"ent": "lin", "focus": 30, "scene": ""}, "31": {"ent": "", "focus": 32, "scene": ""}, "32": {"ent": "", "focus": 36, "scene": ""}, "33": {"ent": "", "focus": 36, "scene": ""}, "34": {"ent": "", "focus": 36, "scene": ""}, "35": {"ent": "", "focus": 36, "scene": ""}, "36": {"ent": "", "focus": 36, "scene": ""}, "37": {"ent": "", "focus": 40, "scene": ""}, "38": {"ent": "", "focus": 40, "scene": ""}, "39": {"ent": "", "focus": 40, "scene": ""}, "40": {"ent": "", "focus": 40, "scene": ""}, "41": {"ent": "", "focus": 44, "scene": ""}, "42": {"ent": "", "focus": 44, "scene": ""}, "43": {"ent": "", "focus": 44, "scene": ""}, "44": {"ent": "", "focus": 44, "scene": ""}}, "pick": ["lin", "amy", "bgListener"], "pins": {}}, "p2": {"words": {"0": {"ent": "", "focus": 0, "scene": ""}, "1": {"ent": "lin", "focus": 2, "scene": "", "play": 1}, "2": {"ent": "lin", "focus": 2, "scene": ""}, "3": {"ent": "", "focus": 3, "scene": ""}, "4": {"ent": "linhead", "focus": 5, "scene": "", "play": 4}, "5": {"ent": "linhead", "focus": 5, "scene": ""}, "6": {"ent": "lin", "focus": 7, "scene": "", "ground": "amy"}, "7": {"ent": "owner", "focus": 7, "scene": ""}, "8": {"ent": "", "focus": 13, "scene": ""}, "9": {"ent": "", "focus": 13, "scene": ""}, "10": {"ent": "", "focus": 13, "scene": ""}, "11": {"ent": "", "focus": 13, "scene": ""}, "12": {"ent": "", "focus": 13, "scene": ""}, "13": {"ent": "", "focus": 13, "scene": ""}, "14": {"ent": "", "focus": 14, "scene": ""}, "15": {"ent": "", "focus": 16, "scene": ""}, "16": {"ent": "lin", "focus": 16, "scene": "", "play": 15}, "17": {"ent": "lin", "focus": 19, "scene": "", "ground": "amy"}, "18": {"ent": "amy", "focus": 19, "scene": ""}, "19": {"ent": "amy", "focus": 19, "scene": ""}, "20": {"ent": "speaker", "focus": 20, "scene": ""}, "21": {"ent": "", "focus": 22, "scene": ""}, "22": {"ent": "lin", "focus": 22, "scene": "", "ground": "amy"}, "23": {"ent": "", "focus": 23, "scene": ""}, "24": {"ent": "speaker", "focus": 24, "scene": ""}, "25": {"ent": "", "focus": 25, "scene": ""}, "26": {"ent": "lin", "focus": 28, "scene": ""}, "27": {"ent": "lin", "focus": 28, "scene": ""}, "28": {"ent": "lin", "focus": 28, "scene": ""}, "29": {"ent": "lin", "focus": 29, "scene": ""}, "30": {"ent": "", "focus": 30, "scene": ""}, "31": {"ent": "lin", "focus": 34, "scene": "", "play": 31}, "32": {"ent": "bird", "focus": 34, "scene": ""}, "33": {"ent": "bird", "focus": 34, "scene": ""}, "34": {"ent": "bird", "focus": 34, "scene": ""}, "35": {"ent": "", "focus": 35, "scene": ""}, "36": {"ent": "", "focus": 36, "scene": ""}, "37": {"ent": "", "focus": 37, "scene": ""}, "38": {"ent": "bird", "focus": 38, "scene": ""}, "39": {"ent": "", "focus": 40, "scene": ""}, "40": {"ent": "", "focus": 40, "scene": ""}, "41": {"ent": "", "focus": 41, "scene": ""}, "42": {"ent": "amy", "focus": 42, "scene": ""}, "43": {"ent": "amy", "focus": 43, "scene": "", "play": 43}, "44": {"ent": "lin", "focus": 44, "scene": ""}, "45": {"ent": "amy", "focus": 46, "scene": ""}, "46": {"ent": "board", "focus": 46, "scene": ""}, "47": {"ent": "", "focus": 47, "scene": ""}, "48": {"ent": "lin", "focus": 48, "scene": ""}, "49": {"ent": "", "focus": 49, "scene": ""}, "50": {"ent": "lin", "focus": 50, "scene": "", "play": 50}, "51": {"ent": "lin", "focus": 50, "scene": ""}, "52": {"ent": "lin", "focus": 52, "scene": "", "ground": "board"}, "53": {"ent": "board", "focus": 53, "scene": ""}, "54": {"ent": "amy", "focus": 54, "scene": ""}, "55": {"ent": "", "focus": 55, "scene": ""}, "56": {"ent": "", "focus": 56, "scene": ""}, "57": {"ent": "", "focus": 57, "scene": ""}, "58": {"ent": "amy", "focus": 58, "scene": ""}, "59": {"ent": "", "focus": 59, "scene": ""}, "60": {"ent": "talk", "focus": 62, "scene": "", "play": 60}, "61": {"ent": "talk", "focus": 62, "scene": ""}, "62": {"ent": "talk", "focus": 62, "scene": ""}}, "pick": ["lin", "amy", "board", "bird"], "pins": {}, "artNames": {"amy": [7, 19], "bird": [34], "board": [46]}}, "p3": {"words": {"0": {"ent": "", "focus": 0, "scene": ""}, "1": {"ent": "lin", "focus": 4, "scene": "", "play": 1}, "2": {"ent": "", "focus": 4, "scene": ""}, "3": {"ent": "", "focus": 4, "scene": ""}, "4": {"ent": "", "focus": 4, "scene": ""}, "5": {"ent": "topics", "focus": 18, "scene": ""}, "6": {"ent": "topics", "focus": 18, "scene": ""}, "7": {"ent": "topics", "focus": 18, "scene": ""}, "8": {"ent": "topics", "focus": 18, "scene": ""}, "9": {"ent": "topics", "focus": 18, "scene": ""}, "10": {"ent": "", "focus": 11, "scene": ""}, "11": {"ent": "", "focus": 11, "scene": ""}, "12": {"ent": "cloud", "focus": 13, "scene": ""}, "13": {"ent": "cloud", "focus": 13, "scene": ""}, "14": {"ent": "ball", "focus": 14, "scene": ""}, "15": {"ent": "phones", "focus": 15, "scene": ""}, "16": {"ent": "film", "focus": 16, "scene": ""}, "17": {"ent": "bowl", "focus": 17, "scene": ""}, "18": {"ent": "", "focus": 18, "scene": ""}, "19": {"ent": "case", "focus": 19, "scene": ""}, "20": {"ent": "", "focus": 20, "scene": ""}, "21": {"ent": "", "focus": 23, "scene": ""}, "22": {"ent": "", "focus": 23, "scene": ""}, "23": {"ent": "", "focus": 28, "scene": ""}, "24": {"ent": "", "focus": 25, "scene": ""}, "25": {"ent": "lin", "focus": 25, "scene": "", "play": 24}, "26": {"ent": "owner", "focus": 28, "scene": ""}, "27": {"ent": "", "focus": 28, "scene": ""}, "28": {"ent": "", "focus": 28, "scene": ""}, "29": {"ent": "", "focus": 29, "scene": ""}, "30": {"ent": "", "focus": 32, "scene": ""}, "31": {"ent": "", "focus": 32, "scene": ""}, "32": {"ent": "", "focus": 32, "scene": ""}, "33": {"ent": "", "focus": 33, "scene": ""}, "34": {"ent": "", "focus": 34, "scene": ""}, "35": {"ent": "lin", "focus": 37, "scene": ""}, "36": {"ent": "", "focus": 37, "scene": ""}, "37": {"ent": "talk", "focus": 37, "scene": "", "play": false}, "38": {"ent": "lin", "focus": 37, "scene": "", "ground": "amy"}, "39": {"ent": "amy", "focus": 37, "scene": ""}, "40": {"ent": "", "focus": 40, "scene": ""}, "41": {"ent": "talk", "focus": 40, "scene": "", "play": 40}, "42": {"ent": "lin", "focus": 40, "scene": "", "ground": "amy"}, "43": {"ent": "amy", "focus": 40, "scene": ""}, "44": {"ent": "", "focus": 49, "scene": ""}, "45": {"ent": "ball", "focus": 49, "scene": "", "play": 44}, "46": {"ent": "ball", "focus": 49, "scene": ""}, "47": {"ent": "ball", "focus": 49, "scene": ""}, "48": {"ent": "ball", "focus": 49, "scene": ""}, "49": {"ent": "ball", "focus": 49, "scene": ""}}, "pick": ["lin", "amy", "cloud", "ball", "phones", "film", "bowl", "case"], "pins": {}, "artNames": {"amy": [39]}}, "p4": {"words": {"0": {"ent": "", "focus": 0, "scene": ""}, "1": {"ent": "lin", "focus": 4, "scene": "", "play": false}, "2": {"ent": "lin", "focus": 4, "scene": ""}, "3": {"ent": "", "focus": 4, "scene": ""}, "4": {"ent": "lin", "focus": 4, "scene": ""}, "5": {"ent": "", "focus": 5, "scene": ""}, "6": {"ent": "lin", "focus": 9, "scene": ""}, "7": {"ent": "lin", "focus": 9, "scene": "", "play": false}, "8": {"ent": "lin", "focus": 9, "scene": ""}, "9": {"ent": "lin", "focus": 9, "scene": ""}, "10": {"ent": "knight", "focus": 12, "scene": ""}, "11": {"ent": "knight", "focus": 12, "scene": ""}, "12": {"ent": "knight", "focus": 12, "scene": ""}, "13": {"ent": "", "focus": 14, "scene": ""}, "14": {"ent": "lin", "focus": 20, "scene": "", "play": 14}, "15": {"ent": "lin", "focus": 20, "scene": ""}, "16": {"ent": "", "focus": 20, "scene": ""}, "17": {"ent": "lin", "focus": 20, "scene": "", "play": false}, "18": {"ent": "", "focus": 20, "scene": ""}, "19": {"ent": "lin", "focus": 20, "scene": "", "ground": "knight"}, "20": {"ent": "knight", "focus": 20, "scene": ""}, "21": {"ent": "", "focus": 21, "scene": ""}, "22": {"ent": "lin", "focus": 29, "scene": ""}, "23": {"ent": "lin", "focus": 29, "scene": "", "play": false}, "24": {"ent": "", "focus": 25, "scene": ""}, "25": {"ent": "", "focus": 29, "scene": ""}, "26": {"ent": "amy", "focus": 28, "scene": ""}, "27": {"ent": "amy", "focus": 28, "scene": ""}, "28": {"ent": "amy", "focus": 28, "scene": ""}, "29": {"ent": "amy", "focus": 35, "scene": ""}, "30": {"ent": "lin", "focus": 34, "scene": "", "play": 30}, "31": {"ent": "amy", "focus": 34, "scene": ""}, "32": {"ent": "", "focus": 34, "scene": ""}, "33": {"ent": "amy", "focus": 34, "scene": ""}, "34": {"ent": "board", "focus": 34, "scene": ""}, "35": {"ent": "board", "focus": 34, "scene": ""}, "36": {"ent": "", "focus": 36, "scene": ""}, "37": {"ent": "", "focus": 42, "scene": ""}, "38": {"ent": "", "focus": 42, "scene": ""}, "39": {"ent": "lin", "focus": 42, "scene": "", "play": 37}, "40": {"ent": "", "focus": 42, "scene": ""}, "41": {"ent": "", "focus": 42, "scene": ""}, "42": {"ent": "lin", "focus": 42, "scene": ""}, "43": {"ent": "", "focus": 43, "scene": ""}, "44": {"ent": "amy", "focus": 47, "scene": ""}, "45": {"ent": "", "focus": 47, "scene": ""}, "46": {"ent": "amy", "focus": 47, "scene": "", "play": 44}, "47": {"ent": "amy", "focus": 47, "scene": ""}, "48": {"ent": "lin", "focus": 53, "scene": ""}, "49": {"ent": "", "focus": 53, "scene": ""}, "50": {"ent": "", "focus": 53, "scene": ""}, "51": {"ent": "lin", "focus": 53, "scene": "", "play": false}, "52": {"ent": "", "focus": 53, "scene": ""}, "53": {"ent": "", "focus": 53, "scene": ""}}, "pick": ["lin", "amy", "knight", "board"], "pins": {}, "artNames": {"amy": [28], "board": [35]}}, "p5": {"words": {"0": {"ent": "", "focus": 0, "scene": ""}, "1": {"ent": "", "focus": 6, "scene": ""}, "2": {"ent": "", "focus": 6, "scene": ""}, "3": {"ent": "posture", "focus": 6, "scene": ""}, "4": {"ent": "posture", "focus": 6, "scene": ""}, "5": {"ent": "posture", "focus": 6, "scene": ""}, "6": {"ent": "posture", "focus": 6, "scene": ""}, "7": {"ent": "", "focus": 7, "scene": ""}, "8": {"ent": "posture", "focus": 15, "scene": ""}, "9": {"ent": "", "focus": 15, "scene": ""}, "10": {"ent": "", "focus": 15, "scene": ""}, "11": {"ent": "", "focus": 15, "scene": ""}, "12": {"ent": "", "focus": 15, "scene": ""}, "13": {"ent": "", "focus": 15, "scene": ""}, "14": {"ent": "", "focus": 15, "scene": ""}, "15": {"ent": "", "focus": 15, "scene": ""}, "16": {"ent": "", "focus": 18, "scene": ""}, "17": {"ent": "", "focus": 18, "scene": ""}, "18": {"ent": "posture", "focus": 18, "scene": ""}, "19": {"ent": "posture", "focus": 19, "scene": "", "play": 19}, "20": {"ent": "posture", "focus": 19, "scene": ""}, "21": {"ent": "posture", "focus": 19, "scene": ""}, "22": {"ent": "linhead", "focus": 22, "scene": "", "play": 22}, "23": {"ent": "", "focus": 23, "scene": ""}, "24": {"ent": "posture", "focus": 25, "scene": "", "play": false}, "25": {"ent": "posture", "focus": 25, "scene": ""}, "26": {"ent": "", "focus": 30, "scene": ""}, "27": {"ent": "", "focus": 30, "scene": ""}, "28": {"ent": "", "focus": 30, "scene": ""}, "29": {"ent": "", "focus": 30, "scene": ""}, "30": {"ent": "", "focus": 30, "scene": ""}, "31": {"ent": "", "focus": 31, "scene": ""}, "32": {"ent": "lin", "focus": 34, "scene": ""}, "33": {"ent": "", "focus": 34, "scene": ""}, "34": {"ent": "talk", "focus": 34, "scene": "", "play": false}, "35": {"ent": "talk", "focus": 34, "scene": ""}, "36": {"ent": "talk", "focus": 34, "scene": ""}, "37": {"ent": "lin", "focus": 43, "scene": ""}, "38": {"ent": "", "focus": 43, "scene": ""}, "39": {"ent": "talk", "focus": 43, "scene": "", "play": false}, "40": {"ent": "talk", "focus": 43, "scene": "", "play": 40}, "41": {"ent": "talk", "focus": 43, "scene": ""}, "42": {"ent": "", "focus": 43, "scene": ""}, "43": {"ent": "talk", "focus": 43, "scene": ""}}, "pick": ["lin"], "pins": {}}};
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
    const CARDS = {"p1": {"do1": {"pos": "aux", "role": "（助动词，构成一般疑问句）", "scene": "", "links": []}, "you1": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "getn": {"pos": "phr", "role": "变得紧张", "scene": "", "links": []}, "when": {"pos": "conj", "role": "当……的时候", "scene": "", "links": []}, "you2": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "talkto": {"pos": "verb", "role": "和……说话", "scene": "", "links": []}, "someone": {"pos": "pron", "role": "某人", "scene": "", "links": []}, "do2": {"pos": "aux", "role": "（助动词，构成一般疑问句）", "scene": "", "links": []}, "you3": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "find": {"pos": "verb", "role": "觉得", "scene": "", "links": []}, "it1": {"pos": "pron", "role": "（形式宾语）", "scene": "", "links": []}, "hard": {"pos": "adj", "role": "困难的", "scene": "", "links": []}, "tohave": {"pos": "phr", "role": "进行一次谈话", "scene": "", "links": []}, "stranger": {"pos": "phr", "role": "和一个陌生人", "scene": "", "links": []}, "if": {"pos": "conj", "role": "如果", "scene": "", "links": []}, "you4": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "have": {"pos": "verb", "role": "有", "scene": "", "links": []}, "worries": {"pos": "noun", "role": "这样的担忧", "scene": "", "links": []}, "itis": {"pos": "phr", "role": "是……的时候了", "scene": "", "links": []}, "foryou": {"pos": "phr", "role": "（该）你", "scene": "", "links": []}, "tolearn": {"pos": "verb", "role": "去学习", "scene": "", "links": []}, "skills": {"pos": "noun", "role": "更多的谈话技巧", "scene": "", "links": []}, "here": {"pos": "phr", "role": "这里有", "scene": "", "links": []}, "tips": {"pos": "noun", "role": "一些建议", "scene": "", "links": []}, "formaking": {"pos": "phr", "role": "为了进行", "scene": "", "links": []}, "better": {"pos": "noun", "role": "更好的谈话", "scene": "", "links": []}}, "p2": {"no1": {"pos": "num", "role": "第一条", "scene": "", "links": []}, "listen": {"pos": "verb", "role": "听", "scene": "", "links": []}, "carefully": {"pos": "adv", "role": "仔细地、认真地", "scene": "", "links": []}, "and1": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "show": {"pos": "phr", "role": "对……表现出兴趣", "scene": "", "links": []}, "others": {"pos": "pron", "role": "别人", "scene": "", "links": []}, "one": {"pos": "noun", "role": "最重要的事情之一", "scene": "", "links": []}, "is": {"pos": "verb", "role": "是", "scene": "", "links": []}, "tolisten": {"pos": "verb", "role": "听（不定式作表语）", "scene": "", "links": []}, "person": {"pos": "noun", "role": "那个人", "scene": "", "links": []}, "you1": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "speak": {"pos": "verb", "role": "和……说话", "scene": "", "links": []}, "if1": {"pos": "conj", "role": "如果", "scene": "", "links": []}, "you2": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "are": {"pos": "verb", "role": "是", "scene": "", "links": []}, "listener": {"pos": "noun", "role": "一个好的倾听者", "scene": "", "links": []}, "you3": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "willfind": {"pos": "verb", "role": "会发现（将来时）", "scene": "", "links": []}, "points": {"pos": "noun", "role": "一些值得接着问的要点", "scene": "", "links": []}, "toask": {"pos": "phr", "role": "可以拿来问问题的", "scene": "", "links": []}, "forex": {"pos": "phr", "role": "例如", "scene": "", "links": []}, "if2": {"pos": "conj", "role": "如果", "scene": "", "links": []}, "someone": {"pos": "pron", "role": "某人", "scene": "", "links": []}, "tells": {"pos": "verb", "role": "告诉", "scene": "", "links": []}, "you4": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "hobby": {"pos": "noun", "role": "那个人的爱好", "scene": "", "links": []}, "and2": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "you5": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "can": {"pos": "verb", "role": "能够", "scene": "", "links": []}, "ask": {"pos": "phr", "role": "就……提问", "scene": "", "links": []}, "it": {"pos": "pron", "role": "它（那个爱好）", "scene": "", "links": []}, "they": {"pos": "pron", "role": "那个人", "scene": "", "links": []}, "will": {"pos": "verb", "role": "会、将", "scene": "", "links": []}, "surely": {"pos": "adv", "role": "一定", "scene": "", "links": []}, "behappy": {"pos": "phr", "role": "乐意（做某事）", "scene": "", "links": []}, "continue": {"pos": "verb", "role": "继续谈话", "scene": "", "links": []}}, "p3": {"no2": {"pos": "num", "role": "第二条", "scene": "", "links": []}, "choose": {"pos": "verb", "role": "选择", "scene": "", "links": []}, "topic1": {"pos": "noun", "role": "合适的话题", "scene": "", "links": []}, "someof": {"pos": "noun", "role": "最好的话题中的一些", "scene": "", "links": []}, "mightbe": {"pos": "verb", "role": "可能是", "scene": "", "links": []}, "weather": {"pos": "noun", "role": "天气", "scene": "", "links": []}, "sports": {"pos": "noun", "role": "体育运动", "scene": "", "links": []}, "music": {"pos": "noun", "role": "音乐", "scene": "", "links": []}, "films": {"pos": "noun", "role": "电影", "scene": "", "links": []}, "food": {"pos": "noun", "role": "食物", "scene": "", "links": []}, "or1": {"pos": "conj", "role": "或者", "scene": "", "links": []}, "travel": {"pos": "noun", "role": "旅行", "scene": "", "links": []}, "however": {"pos": "adv", "role": "然而", "scene": "", "links": []}, "itis": {"pos": "phr", "role": "（it 是形式主语）", "scene": "", "links": []}, "impolite": {"pos": "adj", "role": "不礼貌的", "scene": "", "links": []}, "toask": {"pos": "verb", "role": "去问", "scene": "", "links": []}, "age": {"pos": "noun", "role": "别人的年龄", "scene": "", "links": []}, "weight": {"pos": "noun", "role": "体重", "scene": "", "links": []}, "or2": {"pos": "conj", "role": "或者", "scene": "", "links": []}, "info": {"pos": "noun", "role": "其他个人信息", "scene": "", "links": []}, "also": {"pos": "adv", "role": "另外", "scene": "", "links": []}, "if": {"pos": "conj", "role": "如果", "scene": "", "links": []}, "you": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "dontagree": {"pos": "phr", "role": "不同意", "scene": "", "links": []}, "others": {"pos": "pron", "role": "别人", "scene": "", "links": []}, "dontargue": {"pos": "phr", "role": "不要和……争论", "scene": "", "links": []}, "them": {"pos": "pron", "role": "他们（指 others）", "scene": "", "links": []}, "just": {"pos": "adv", "role": "只要、就", "scene": "", "links": []}, "moveon": {"pos": "phr", "role": "转到（另一个）", "scene": "", "links": []}, "another": {"pos": "noun", "role": "另一个话题", "scene": "", "links": []}}, "p4": {"no3": {"pos": "num", "role": "第三条", "scene": "", "links": []}, "be": {"pos": "verb", "role": "要（做到）", "scene": "", "links": []}, "honest": {"pos": "adj", "role": "诚实的", "scene": "", "links": []}, "and1": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "sincere": {"pos": "adj", "role": "真诚的", "scene": "", "links": []}, "if1": {"pos": "conj", "role": "如果", "scene": "", "links": []}, "you1": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "noidea": {"pos": "phr", "role": "一点不了解", "scene": "", "links": []}, "subject": {"pos": "phr", "role": "关于一个话题", "scene": "", "links": []}, "justsay": {"pos": "verb", "role": "就说", "scene": "", "links": []}, "quote": {"pos": "phr", "role": "“我对它不太了解。”", "scene": "", "links": []}, "if2": {"pos": "conj", "role": "如果", "scene": "", "links": []}, "you2": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "want": {"pos": "verb", "role": "想要", "scene": "", "links": []}, "make": {"pos": "verb", "role": "让、使", "scene": "", "links": []}, "person": {"pos": "noun", "role": "对方", "scene": "", "links": []}, "happy": {"pos": "adj", "role": "开心的", "scene": "", "links": []}, "mention": {"pos": "verb", "role": "提到", "scene": "", "links": []}, "strong": {"pos": "noun", "role": "他或她的长处", "scene": "", "links": []}, "but": {"pos": "conj", "role": "但是", "scene": "", "links": []}, "dontjust": {"pos": "phr", "role": "不要只是", "scene": "", "links": []}, "pretend": {"pos": "verb", "role": "假装", "scene": "", "links": []}, "nice": {"pos": "phr", "role": "很友好、客气", "scene": "", "links": []}, "because": {"pos": "conj", "role": "因为", "scene": "", "links": []}, "people": {"pos": "noun", "role": "人们", "scene": "", "links": []}, "findout": {"pos": "verb", "role": "能看出来、发现", "scene": "", "links": []}, "you3": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "arenot": {"pos": "aux", "role": "不是（正在）", "scene": "", "links": []}, "truth": {"pos": "phr", "role": "说实话", "scene": "", "links": []}}, "p5": {"no4": {"pos": "num", "role": "第四条", "scene": "", "links": []}, "pay": {"pos": "phr", "role": "注意", "scene": "", "links": []}, "body": {"pos": "noun", "role": "你的肢体语言", "scene": "", "links": []}, "sometimes": {"pos": "adv", "role": "有时", "scene": "", "links": []}, "itis": {"pos": "phr", "role": "它是（指肢体语言）", "scene": "", "links": []}, "asas": {"pos": "phr", "role": "和……一样重要", "scene": "", "links": []}, "words": {"pos": "noun", "role": "你说的话", "scene": "", "links": []}, "dont": {"pos": "phr", "role": "不要紧张", "scene": "", "links": []}, "stand": {"pos": "phr", "role": "站直", "scene": "", "links": []}, "smile": {"pos": "verb", "role": "微笑", "scene": "", "links": []}, "and": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "beyou": {"pos": "phr", "role": "做你自己", "scene": "", "links": []}, "have": {"pos": "phr", "role": "你有很多", "scene": "", "links": []}, "offer": {"pos": "verb", "role": "可以拿出来、贡献的", "scene": "", "links": []}, "if": {"pos": "conj", "role": "如果", "scene": "", "links": []}, "you1": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "really": {"pos": "adv", "role": "真正地", "scene": "", "links": []}, "workat": {"pos": "phr", "role": "在改善交谈这件事上下功夫", "scene": "", "links": []}, "you2": {"pos": "pron", "role": "你（泛指）", "scene": "", "links": []}, "willfind": {"pos": "verb", "role": "会发现", "scene": "", "links": []}, "having": {"pos": "noun", "role": "和人谈话", "scene": "", "links": []}, "easier": {"pos": "adj", "role": "容易得多", "scene": "", "links": []}}};          // 词卡（这一课）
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
    const IDEAS = [];          // <<IDEAS>>
    const TF = [];          // <<TF>>
    const EXMORE = [{"type": "cloze", "no": "1c", "q": "Complete the table with the information from the text.", "zh": "按课文补全四条建议和对应的例子。", "items": [["Tip 1: ___", "Listen carefully and show interest in others", "p2"], ["listen and find ___ to ask about,", "good points", "p2"], ["such as his / her ___", "hobby", "p2"], ["Tip 2: ___", "Choose the right topic", "p3"], ["talk about ___", "the weather, sports, music, films, food, or travel", "p3"], ["but do not ask ___", "someone’s age, weight, or other personal information", "p3"], ["Tip 3: ___", "Be honest and sincere", "p4"], ["just say ___ if you have no idea of a subject", "“I don’t know much about it.”", "p4"], ["mention the ___ of the other person", "strong points", "p4"], ["Tip 4: ___", "Pay attention to your body language", "p5"], ["stand up ___,", "straight", "p5"], ["___, and be yourself", "smile", "p5"]], "extra": []}, {"type": "match", "no": "1d", "q": "Find out what the pronouns in bold refer to.", "zh": "这些代词指的是什么？连一连。", "pairs": [["it — you can ask questions about it", "their hobby", "p2"], ["them — don’t argue with them", "others", "p3"], ["it — I don’t know much about it", "a subject", "p4"], ["his or her — mention his or her strong points", "the other person", "p4"], ["it — Sometimes it is just as important as your words.", "your body language", "p5"], ["it — If you really work at it, you will find having conversations much easier.", "making better conversations", "p5"]]}];          // <<EXMORE>>
    const EXNO = {"notes": ["Worries about conversations", "Listen and show interest", "Choose the right topic", "Be honest and sincere", "Body language"]};          // <<EXNO>>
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
