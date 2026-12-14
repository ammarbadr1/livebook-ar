// 英语 九年级上册 Unit 7 · Section B 阅读《Chopin: A Great Inspiration》第 5 段 · 书中间长出来的一座小剧场（试做）。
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

const AUD = '/audio/yingyu-9s/u7a/local/holo/';
const audioUrl = (name) => fileUrl(AUD + name);
const LESSON = { id: 'u7stage', short: 'Chopin', sub: 'A Great Inspiration · Unit 7 Section B', ex: '课本 1c · 1d' };          // <<LESSON>>
let WORDS = {"page": 74, "words": [{"w": "Polish", "b": [188, 1402, 276, 1448], "s": 0.0, "e": 0.96}, {"w": "folk", "b": [288, 1402, 345, 1448], "s": 0.96, "e": 1.24}, {"w": "music", "b": [357, 1402, 441, 1448], "s": 1.24, "e": 1.64}, {"w": "was", "b": [453, 1402, 508, 1448], "s": 1.64, "e": 2.02}, {"w": "a", "b": [520, 1402, 536, 1448], "s": 2.02, "e": 2.12}, {"w": "kind", "b": [548, 1402, 610, 1448], "s": 2.12, "e": 2.32}, {"w": "of", "b": [622, 1402, 652, 1448], "s": 2.32, "e": 2.46}, {"w": "music", "b": [664, 1402, 748, 1448], "s": 2.46, "e": 2.74}, {"w": "that", "b": [760, 1402, 813, 1448], "s": 2.74, "e": 3.06}, {"w": "some", "b": [825, 1402, 899, 1448], "s": 3.06, "e": 3.38}, {"w": "people", "b": [911, 1402, 1005, 1448], "s": 3.38, "e": 3.72}, {"w": "looked", "b": [1017, 1402, 1113, 1448], "s": 3.72, "e": 4.0}, {"w": "down", "b": [1125, 1402, 1203, 1448], "s": 4.0, "e": 4.22}, {"w": "on", "b": [1215, 1402, 1250, 1448], "s": 4.22, "e": 4.46}, {"w": "at", "b": [188, 1446, 214, 1492], "s": 4.46, "e": 4.58}, {"w": "the", "b": [227, 1446, 272, 1492], "s": 4.58, "e": 4.66}, {"w": "time—it", "b": [285, 1446, 406, 1492], "s": 4.66, "e": 5.82}, {"w": "was", "b": [419, 1446, 475, 1492], "s": 5.82, "e": 5.96}, {"w": "seen", "b": [489, 1446, 553, 1492], "s": 5.96, "e": 6.26}, {"w": "as", "b": [566, 1446, 596, 1492], "s": 6.26, "e": 6.52}, {"w": "too", "b": [610, 1446, 656, 1492], "s": 6.52, "e": 6.8}, {"w": "simple", "b": [669, 1446, 766, 1492], "s": 6.8, "e": 7.36}, {"w": "and", "b": [780, 1446, 831, 1492], "s": 7.36, "e": 7.68}, {"w": "common.", "b": [845, 1446, 980, 1492], "s": 7.68, "e": 8.04}, {"w": "But", "b": [994, 1446, 1046, 1492], "s": 8.3, "e": 8.86}, {"w": "it", "b": [1059, 1446, 1079, 1492], "s": 8.86, "e": 8.96}, {"w": "became", "b": [1093, 1446, 1203, 1492], "s": 8.96, "e": 9.26}, {"w": "an", "b": [1216, 1446, 1250, 1492], "s": 9.26, "e": 9.48}, {"w": "important", "b": [188, 1491, 327, 1537], "s": 9.48, "e": 9.94}, {"w": "characteristic", "b": [339, 1491, 530, 1537], "s": 9.94, "e": 10.84}, {"w": "of", "b": [542, 1491, 571, 1537], "s": 10.84, "e": 11.42}, {"w": "Chopin’s", "b": [584, 1491, 712, 1537], "s": 11.42, "e": 11.98}, {"w": "music.", "b": [725, 1491, 819, 1537], "s": 11.98, "e": 12.42}, {"w": "His", "b": [831, 1491, 880, 1537], "s": 12.78, "e": 13.3}, {"w": "use", "b": [892, 1491, 940, 1537], "s": 13.3, "e": 13.54}, {"w": "of", "b": [952, 1491, 981, 1537], "s": 13.54, "e": 13.72}, {"w": "Polish", "b": [994, 1491, 1083, 1537], "s": 13.72, "e": 14.1}, {"w": "folk", "b": [1095, 1491, 1152, 1537], "s": 14.1, "e": 14.44}, {"w": "music", "b": [1165, 1491, 1249, 1537], "s": 14.44, "e": 14.86}, {"w": "caused", "b": [188, 1535, 283, 1581], "s": 14.86, "e": 15.4}, {"w": "people", "b": [291, 1535, 384, 1581], "s": 15.4, "e": 15.76}, {"w": "to", "b": [393, 1535, 420, 1581], "s": 15.76, "e": 15.94}, {"w": "see", "b": [428, 1535, 473, 1581], "s": 15.94, "e": 16.16}, {"w": "it", "b": [481, 1535, 501, 1581], "s": 16.16, "e": 16.34}, {"w": "as", "b": [509, 1535, 538, 1581], "s": 16.34, "e": 16.64}, {"w": "a", "b": [547, 1535, 563, 1581], "s": 16.64, "e": 16.74}, {"w": "valuable", "b": [571, 1535, 689, 1581], "s": 16.74, "e": 17.2}, {"w": "art", "b": [698, 1535, 734, 1581], "s": 17.2, "e": 17.52}, {"w": "form.", "b": [743, 1535, 819, 1581], "s": 17.52, "e": 17.82}]};          // 第 5 段：每个词在书页图上的框（1450×2048 像素）和朗读里的起止时间
const LEFT = 74;          // 第 66 页（PDF 页序号）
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
  p1: {"no": 1, "sent": [[0, 22]], "chunks": [[0, 1, 2, 3], [4, 5], [6, 7, 8, 9], [10, 11, 12, 13, 14, 15], [16, 17], [18, 19, 20], [21, 22]], "refs": {"bal": [[4, 5], [16], [18, 19, 20]], "chopin": [[8, 9], [14, 15], [21, 22]]}, "note": {"when": ["When", "/wen/", "conj.", "当……的时候"], "great": ["the great composer", "/ðə ɡreɪt kəmˈpəʊzə/", "n.", "伟大的作曲家"], "schumann": ["Robert Schumann", "/ˈrɒbət ˈʃuːmən/", "n.", "罗伯特·舒曼（德国作曲家）"], "first": ["first", "/fɜːst/", "adv.", "第一次"], "heard": ["heard", "/hɜːd/", "v.", "听到（hear 的过去式）"], "work": ["a work", "/ə wɜːk/", "n.", "一部作品"], "which": ["which", "/wɪtʃ/", "pron.", "（引导定语从句）指那部作品"], "written": ["was written by", "/wɒz ˈrɪtn baɪ/", "v.", "是由……写的（被动）"], "young": ["young Chopin", "/jʌŋ ˈʃəʊpæn/", "n.", "年轻的肖邦"], "said": ["he said", "/hiː sed/", "v.", "他（舒曼）说"], "hatsoff": ["Hats off", "/hæts ɒf/", "phr.", "脱帽（致敬）"], "gentlemen": ["gentlemen", "/ˈdʒentlmən/", "n.", "先生们（gentleman 的复数）"], "genius": ["a genius", "/ə ˈdʒiːniəs/", "n.", "天才"]}, "noteOf": {"0": "when", "1": "great", "2": "great", "3": "great", "4": "schumann", "5": "schumann", "6": "first", "7": "heard", "8": "work", "9": "work", "10": "which", "11": "written", "12": "written", "13": "written", "14": "young", "15": "young", "16": "said", "17": "said", "18": "hatsoff", "19": "hatsoff", "20": "gentlemen", "21": "genius", "22": "genius"}, "anat": {"0": [{"id": "when", "parts": [["When the great composer ", "ink"], ["Robert Schumann", "bal"], [" first heard ", "ink"], ["a work", "chopin"]], "kind": "next", "ref": "bal", "g": "伟大的作曲家舒曼第一次听到一部作品时", "gl": "时间状语从句", "q": "When? 什么时候？", "ps": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}, {"id": "which", "parts": [["which was written by young Chopin,", "chopin"]], "kind": "mod", "head": "when", "ref": "chopin", "q": "Which work? 哪一部作品？", "g": "它是年轻的肖邦写的", "gl": "定语从句 · 被动（修饰 a work）", "ps": [10, 11, 12, 13, 14, 15]}, {"id": "said", "parts": [["he", "bal"], [" said,", "ink"]], "kind": "trunk", "ref": "bal", "g": "他说", "gl": "主语 + 谓语", "ps": [16, 17]}, {"id": "quote", "parts": [["“Hats off, gentlemen!", "bal"], [" A genius!”", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "“先生们，脱帽致敬！一位天才！”", "gl": "说的内容（直接引语）", "ps": [18, 19, 20, 21, 22]}]}, "marks": [[["under", [10, 11, 12, 13, 14, 15]], ["hook", 10, 9], ["box", [11, 12, 13], true]]], "actors": {"bal": ["schumann", [4, 5], "Robert Schumann"], "chopin": ["young", [14, 15], "young Chopin"]}, "routes": {"bal": {"4": "Robert Schumann", "5": "Robert Schumann", "16": "he", "18": "Hats off, gentlemen!", "19": "Hats off, gentlemen!", "20": "Hats off, gentlemen!"}, "chopin": {"8": "a work", "9": "a work", "14": "young Chopin", "15": "young Chopin", "21": "A genius!", "22": "A genius!"}}, "key": "p1", "words": [{"w": "When", "b": [349, 596, 433, 642], "s": 0.0, "e": 0.68}, {"w": "the", "b": [444, 596, 487, 642], "s": 0.68, "e": 0.78}, {"w": "great", "b": [498, 596, 569, 642], "s": 0.78, "e": 1.0}, {"w": "composer", "b": [580, 596, 716, 642], "s": 1.0, "e": 1.5}, {"w": "Robert", "b": [728, 596, 823, 642], "s": 1.5, "e": 1.88}, {"w": "Schumann", "b": [835, 596, 983, 642], "s": 1.88, "e": 2.38}, {"w": "first", "b": [994, 596, 1051, 642], "s": 2.38, "e": 2.76}, {"w": "heard", "b": [1062, 596, 1140, 642], "s": 2.76, "e": 2.98}, {"w": "a", "b": [1151, 596, 1167, 642], "s": 2.98, "e": 3.1}, {"w": "work", "b": [1178, 596, 1250, 642], "s": 3.1, "e": 3.34}, {"w": "which", "b": [385, 641, 475, 686], "s": 3.34, "e": 3.52}, {"w": "was", "b": [489, 641, 546, 686], "s": 3.52, "e": 3.7}, {"w": "written", "b": [560, 641, 666, 686], "s": 3.7, "e": 3.96}, {"w": "by", "b": [680, 641, 716, 686], "s": 3.96, "e": 4.18}, {"w": "young", "b": [730, 641, 822, 686], "s": 4.18, "e": 4.36}, {"w": "Chopin,", "b": [836, 641, 954, 686], "s": 4.36, "e": 4.88}, {"w": "he", "b": [968, 641, 1002, 686], "s": 5.06, "e": 5.26}, {"w": "said,", "b": [1016, 641, 1086, 686], "s": 5.26, "e": 5.58}, {"w": "“Hats", "b": [1100, 641, 1184, 686], "s": 5.76, "e": 6.24}, {"w": "off,", "b": [1198, 641, 1250, 686], "s": 6.24, "e": 6.5}, {"w": "gentlemen!", "b": [408, 685, 566, 731], "s": 6.66, "e": 7.04}, {"w": "A", "b": [573, 685, 598, 731], "s": 7.44, "e": 7.86}, {"w": "genius!”", "b": [605, 685, 724, 731], "s": 7.86, "e": 8.18}], "page": 74, "file": "p1.m4a"},
  p2: {"no": 2, "sent": [[0, 11], [12, 33], [34, 47]], "chunks": [[0, 1, 2], [3, 4], [5, 6, 7, 8, 9], [10, 11], [12, 13, 14, 15], [16, 17, 18], [19, 20, 21, 22, 23, 24, 25], [26, 27, 28, 29, 30], [31, 32, 33], [34, 35, 36], [37, 38, 39], [40, 41, 42], [43, 44, 45, 46, 47]], "refs": {"chopin": [[0, 1], [5, 6, 7, 8, 9], [16], [22, 23, 24, 25], [31, 32, 33], [34], [38, 39], [43, 44, 45, 46, 47]], "bal": [[22, 23]]}, "note": {"frederic": ["Frédéric Chopin", "/ˈfredərɪk ˈʃəʊpæn/", "n.", "弗雷德里克·肖邦"], "years": ["(1810–1849)", "/ˌeɪtiːn ˈten tə ˌeɪtiːn ˈfɔːti ˈnaɪn/", "n.", "1810—1849 年（生卒年）"], "considered": ["is considered", "/ɪz kənˈsɪdəd/", "v.", "被认为是（被动）"], "greatest": ["one of the greatest musicians", "/wʌn əv ðə ˈɡreɪtɪst mjuˈzɪʃnz/", "n.", "最伟大的音乐家之一"], "history": ["in history", "/ɪn ˈhɪstri/", "phr.", "在历史上"], "during": ["During", "/ˈdjʊərɪŋ/", "prep.", "在……期间"], "lifetime": ["his short lifetime", "/hɪz ʃɔːt ˈlaɪftaɪm/", "n.", "他短暂的一生"], "he": ["he", "/hiː/", "pron.", "他（肖邦）"], "celebrated": ["was celebrated as", "/wɒz ˈselɪbreɪtɪd əz/", "v.", "被誉为（被动）"], "pianists": ["one of the world’s greatest pianists", "/wʌn əv ðə wɜːldz ˈɡreɪtɪst ˈpɪənɪsts/", "n.", "世界上最伟大的钢琴家之一"], "eventhough": ["even though", "/ˈiːvn ðəʊ/", "conj.", "尽管"], "only": ["only gave", "/ˈəʊnli ɡeɪv/", "v.", "只开过"], "concerts": ["around 30 concerts", "/əˈraʊnd ˈθɜːti ˈkɒnsəts/", "n.", "大约 30 场音乐会"], "also": ["He was also", "/hiː wɒz ˈɔːlsəʊ/", "phr.", "他还是"], "gifted": ["a gifted composer", "/ə ˈɡɪftɪd kəmˈpəʊzə/", "n.", "一位有天赋的作曲家"], "who": ["who", "/huː/", "pron.", "（引导定语从句）指那位作曲家"], "leftbehind": ["left behind", "/left bɪˈhaɪnd/", "v.", "留下（leave behind 的过去式）"], "works": ["more than 200 musical works", "/mɔː ðən tuː ˈhʌndrəd ˈmjuːzɪkl wɜːks/", "n.", "两百多部音乐作品"]}, "noteOf": {"0": "frederic", "1": "frederic", "2": "years", "3": "considered", "4": "considered", "5": "greatest", "6": "greatest", "7": "greatest", "8": "greatest", "9": "greatest", "10": "history", "11": "history", "12": "during", "13": "lifetime", "14": "lifetime", "15": "lifetime", "16": "he", "17": "celebrated", "18": "celebrated", "19": "celebrated", "20": "pianists", "21": "pianists", "22": "pianists", "23": "pianists", "24": "pianists", "25": "pianists", "26": "eventhough", "27": "eventhough", "28": "he", "29": "only", "30": "only", "31": "concerts", "32": "concerts", "33": "concerts", "34": "also", "35": "also", "36": "also", "37": "gifted", "38": "gifted", "39": "gifted", "40": "who", "41": "leftbehind", "42": "leftbehind", "43": "works", "44": "works", "45": "works", "46": "works", "47": "works"}, "anat": {"2": [{"id": "he", "parts": [["He", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "他", "gl": "主语", "ps": [34]}, {"id": "was", "parts": [["was also", "ink"]], "kind": "trunk", "g": "还是", "gl": "系动词", "ps": [35, 36]}, {"id": "composer", "parts": [["a gifted composer", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "一位有天赋的作曲家", "gl": "表语", "ps": [37, 38, 39]}, {"id": "who", "parts": [["who left behind more than 200 musical works.", "chopin"]], "kind": "mod", "head": "composer", "ref": "chopin", "q": "What kind of composer? 什么样的作曲家？", "g": "他留下了两百多部音乐作品", "gl": "定语从句（修饰 a gifted composer）", "ps": [40, 41, 42, 43, 44, 45, 46, 47]}]}, "marks": [[["box", [3, 4], true]], [["box", [17, 18], true], ["under", [26, 27, 28, 29, 30, 31, 32, 33]]], [["under", [40, 41, 42, 43, 44, 45, 46, 47]], ["hook", 40, 39]]], "actors": {"chopin": ["frederic", [0, 1], "Frédéric Chopin"]}, "routes": {"chopin": {"0": "Frédéric Chopin", "1": "Frédéric Chopin", "5": "one of the greatest musicians", "6": "one of the greatest musicians", "7": "one of the greatest musicians", "8": "one of the greatest musicians", "9": "one of the greatest musicians", "22": "the world’s greatest pianists", "23": "the world’s greatest pianists", "24": "the world’s greatest pianists", "25": "the world’s greatest pianists", "31": "around 30 concerts", "32": "around 30 concerts", "33": "around 30 concerts", "43": "more than 200 musical works", "44": "more than 200 musical works", "45": "more than 200 musical works", "46": "more than 200 musical works", "47": "more than 200 musical works"}}, "key": "p2", "words": [{"w": "Frédéric", "b": [422, 753, 545, 799], "s": 0.47, "e": 0.94}, {"w": "Chopin", "b": [559, 753, 666, 799], "s": 0.94, "e": 1.54}, {"w": "(1810–1849)", "b": [680, 753, 870, 799], "s": 2.58, "e": 2.88}, {"w": "is", "b": [884, 753, 908, 799], "s": 4.3, "e": 4.7}, {"w": "considered", "b": [922, 753, 1082, 799], "s": 4.7, "e": 5.2}, {"w": "one", "b": [1096, 753, 1148, 799], "s": 5.2, "e": 5.42}, {"w": "of", "b": [1162, 753, 1192, 799], "s": 5.42, "e": 5.52}, {"w": "the", "b": [1206, 753, 1250, 799], "s": 5.52, "e": 5.62}, {"w": "greatest", "b": [424, 798, 540, 843], "s": 5.62, "e": 6.0}, {"w": "musicians", "b": [553, 798, 698, 843], "s": 6.0, "e": 6.66}, {"w": "in", "b": [711, 798, 739, 843], "s": 6.66, "e": 6.96}, {"w": "history.", "b": [752, 798, 859, 843], "s": 6.96, "e": 7.44}, {"w": "During", "b": [872, 798, 974, 843], "s": 7.88, "e": 8.48}, {"w": "his", "b": [987, 798, 1029, 843], "s": 8.48, "e": 8.7}, {"w": "short", "b": [1042, 798, 1115, 843], "s": 8.7, "e": 8.96}, {"w": "lifetime,", "b": [1127, 798, 1250, 843], "s": 8.96, "e": 9.42}, {"w": "he", "b": [424, 842, 458, 888], "s": 9.74, "e": 10.1}, {"w": "was", "b": [470, 842, 526, 888], "s": 10.1, "e": 10.26}, {"w": "celebrated", "b": [537, 842, 678, 888], "s": 10.26, "e": 10.78}, {"w": "as", "b": [689, 842, 717, 888], "s": 10.78, "e": 11.06}, {"w": "one", "b": [728, 842, 778, 888], "s": 11.06, "e": 11.22}, {"w": "of", "b": [789, 842, 817, 888], "s": 11.22, "e": 11.32}, {"w": "the", "b": [828, 842, 870, 888], "s": 11.32, "e": 11.42}, {"w": "world’s", "b": [881, 842, 984, 888], "s": 11.42, "e": 11.84}, {"w": "greatest", "b": [995, 842, 1101, 888], "s": 11.84, "e": 12.18}, {"w": "pianists—", "b": [1112, 842, 1250, 888], "s": 12.18, "e": 12.96}, {"w": "even", "b": [419, 887, 483, 932], "s": 13.3, "e": 13.86}, {"w": "though", "b": [493, 887, 589, 932], "s": 13.86, "e": 14.02}, {"w": "he", "b": [600, 887, 632, 932], "s": 14.02, "e": 14.2}, {"w": "only", "b": [642, 887, 704, 932], "s": 14.2, "e": 14.48}, {"w": "gave", "b": [714, 887, 780, 932], "s": 14.48, "e": 14.76}, {"w": "around", "b": [790, 887, 887, 932], "s": 14.76, "e": 15.14}, {"w": "30", "b": [897, 887, 932, 932], "s": 15.31, "e": 15.48}, {"w": "concerts!", "b": [942, 887, 1069, 932], "s": 15.48, "e": 16.06}, {"w": "He", "b": [1079, 887, 1120, 932], "s": 16.42, "e": 16.98}, {"w": "was", "b": [1130, 887, 1184, 932], "s": 16.98, "e": 17.12}, {"w": "also", "b": [1194, 887, 1250, 932], "s": 17.12, "e": 17.44}, {"w": "a", "b": [405, 931, 420, 977], "s": 17.44, "e": 17.66}, {"w": "gifted", "b": [433, 931, 516, 977], "s": 17.66, "e": 17.98}, {"w": "composer", "b": [528, 931, 665, 977], "s": 17.98, "e": 18.64}, {"w": "who", "b": [677, 931, 738, 977], "s": 18.64, "e": 19.18}, {"w": "left", "b": [750, 931, 797, 977], "s": 19.18, "e": 19.46}, {"w": "behind", "b": [809, 931, 905, 977], "s": 19.46, "e": 19.86}, {"w": "more", "b": [918, 931, 990, 977], "s": 19.86, "e": 20.1}, {"w": "than", "b": [1002, 931, 1063, 977], "s": 20.1, "e": 20.3}, {"w": "200", "b": [1075, 931, 1128, 977], "s": 20.49, "e": 20.68}, {"w": "musical", "b": [1140, 931, 1250, 977], "s": 20.68, "e": 21.4}, {"w": "works.", "b": [383, 975, 475, 1021], "s": 21.4, "e": 21.84}], "page": 74, "file": "p2.m4a"},
  p3: {"no": 3, "sent": [[0, 7], [8, 21], [22, 34], [35, 56]], "chunks": [[0, 1, 2], [3, 4, 5, 6, 7], [8, 9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20, 21], [22, 23, 24, 25], [26, 27, 28, 29], [30, 31, 32, 33, 34], [35, 36], [37, 38, 39, 40, 41, 42], [43], [44, 45], [46, 47, 48, 49, 50], [51, 52, 53, 54, 55, 56]], "refs": {"chopin": [[0], [8], [25], [37]], "folk": [[4, 5, 6, 7]], "bal": [[20, 21], [27], [43]]}, "note": {"chopin": ["Chopin", "/ˈʃəʊpæn/", "n.", "肖邦"], "born": ["was born", "/wɒz bɔːn/", "v.", "出生"], "village": ["in a village in Poland", "/ɪn ə ˈvɪlɪdʒ ɪn ˈpəʊlənd/", "n.", "在波兰的一个村子里"], "he": ["He", "/hiː/", "pron.", "他（肖邦）"], "attend": ["didn’t attend", "/ˈdɪdnt əˈtend/", "v.", "没有上（学）"], "school": ["music school", "/ˈmjuːzɪk skuːl/", "n.", "音乐学校"], "until": ["until he was 16", "/ənˈtɪl hiː wɒz ˌsɪkˈstiːn/", "phr.", "直到他 16 岁"], "but": ["but", "/bʌt/", "conj.", "但是"], "soon": ["soon", "/suːn/", "adv.", "很快"], "outdid": ["outdid his teachers", "/ˌaʊtˈdɪd hɪz ˈtiːtʃəz/", "v.", "超过了他的老师们（outdo 的过去式）"], "parents": ["His parents", "/hɪz ˈpeərənts/", "n.", "他的父母"], "sent": ["sent him to", "/sent hɪm tuː/", "v.", "送他去"], "vienna": ["Vienna", "/viˈenə/", "n.", "维也纳（奥地利首都）"], "y1829": ["in 1829", "/ɪn ˌeɪtiːn ˈtwenti ˈnaɪn/", "phr.", "在 1829 年"], "widen": ["to widen", "/tə ˈwaɪdn/", "v.", "为了开阔"], "experience": ["his musical experience", "/hɪz ˈmjuːzɪkl ɪkˈspɪəriəns/", "n.", "他的音乐阅历"], "by1832": ["By 1832", "/baɪ ˌeɪtiːn ˈθɜːti ˈtuː/", "phr.", "到 1832 年"], "madeway": ["had made his way to", "/həd meɪd hɪz weɪ tuː/", "v.", "已经辗转来到（过去完成时）"], "paris": ["Paris", "/ˈpærɪs/", "n.", "巴黎"], "city": ["the city", "/ðə ˈsɪti/", "n.", "这座城市"], "that": ["that", "/ðæt/", "pron.", "（引导定语从句）指这座城市"], "callhome": ["would call home", "/wʊd kɔːl həʊm/", "v.", "会把它当作家"], "rest": ["for the rest of his life", "/fə ðə rest əv hɪz laɪf/", "phr.", "在他的余生"]}, "noteOf": {"0": "chopin", "1": "born", "2": "born", "3": "village", "4": "village", "5": "village", "6": "village", "7": "village", "8": "he", "9": "attend", "10": "attend", "11": "school", "12": "school", "13": "until", "14": "he", "15": "until", "16": "until", "17": "but", "18": "soon", "19": "outdid", "20": "outdid", "21": "outdid", "22": "parents", "23": "parents", "24": "sent", "25": "sent", "26": "sent", "27": "vienna", "28": "y1829", "29": "y1829", "30": "widen", "31": "widen", "32": "experience", "33": "experience", "34": "experience", "35": "by1832", "36": "by1832", "37": "he", "38": "madeway", "39": "madeway", "40": "madeway", "41": "madeway", "42": "madeway", "43": "paris", "44": "city", "45": "city", "46": "that", "47": "he", "48": "callhome", "49": "callhome", "50": "callhome", "51": "rest", "52": "rest", "53": "rest", "54": "rest", "55": "rest", "56": "rest"}, "anat": {"3": [{"id": "by", "parts": [["By 1832,", "ink"]], "kind": "next", "g": "到 1832 年", "gl": "时间状语", "q": "By when? 到什么时候？", "ps": [35, 36]}, {"id": "he", "parts": [["he", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "他", "gl": "主语", "ps": [37]}, {"id": "made", "parts": [["had made his way to", "ink"]], "kind": "trunk", "g": "已经辗转来到", "gl": "谓语 · 过去完成时", "ps": [38, 39, 40, 41, 42]}, {"id": "paris", "parts": [["Paris,", "bal"]], "kind": "trunk", "ref": "bal", "g": "巴黎", "gl": "地点", "ps": [43]}, {"id": "city", "parts": [["the city", "bal"]], "kind": "mod", "head": "paris", "ref": "bal", "q": "What was Paris to him? 巴黎对他是什么？", "g": "这座城市", "gl": "同位语（就是巴黎）", "ps": [44, 45]}, {"id": "that", "parts": [["that he would call home for the rest of his life.", "bal"]], "kind": "mod", "head": "city", "ref": "bal", "q": "What kind of city? 什么样的城市？", "g": "他余生都把它当作家", "gl": "定语从句（修饰 the city）", "ps": [46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56]}]}, "marks": [[["under", [3, 4, 5, 6, 7]]], [["under", [19, 20, 21]]], [["under", [30, 31, 32, 33, 34]]], [["under", [46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56]], ["hook", 46, 45]]], "actors": {"chopin": ["chopin", [0], "Chopin"], "folk": ["village", [4, 5, 6, 7], "a village in Poland"], "bal": ["paris", [43], "Paris"]}, "routes": {"folk": {"3": "a village in Poland", "4": "a village in Poland", "5": "a village in Poland", "6": "a village in Poland", "7": "a village in Poland"}, "bal": {"11": "music school", "12": "music school", "19": "outdid his teachers", "20": "outdid his teachers", "21": "outdid his teachers", "27": "Vienna", "28": "1829", "29": "1829", "35": "1832", "36": "1832", "43": "Paris", "49": "call home", "50": "call home"}, "chopin": {"0": "Chopin", "8": "He", "37": "he"}}, "key": "p3", "words": [{"w": "Chopin", "b": [316, 1044, 421, 1089], "s": 0.0, "e": 0.96}, {"w": "was", "b": [433, 1044, 488, 1089], "s": 0.96, "e": 1.14}, {"w": "born", "b": [500, 1044, 565, 1089], "s": 1.14, "e": 1.5}, {"w": "in", "b": [578, 1044, 605, 1089], "s": 1.5, "e": 1.72}, {"w": "a", "b": [618, 1044, 633, 1089], "s": 1.72, "e": 1.8}, {"w": "village", "b": [646, 1044, 743, 1089], "s": 1.8, "e": 2.14}, {"w": "in", "b": [755, 1044, 783, 1089], "s": 2.14, "e": 2.38}, {"w": "Poland.", "b": [795, 1044, 903, 1089], "s": 2.38, "e": 2.72}, {"w": "He", "b": [916, 1044, 956, 1089], "s": 3.12, "e": 3.56}, {"w": "didn’t", "b": [969, 1044, 1054, 1089], "s": 3.56, "e": 3.76}, {"w": "attend", "b": [1066, 1044, 1153, 1089], "s": 3.76, "e": 4.02}, {"w": "music", "b": [1166, 1044, 1250, 1089], "s": 4.02, "e": 4.32}, {"w": "school", "b": [188, 1088, 280, 1134], "s": 4.32, "e": 4.7}, {"w": "until", "b": [291, 1088, 356, 1134], "s": 4.7, "e": 5.0}, {"w": "he", "b": [367, 1088, 400, 1134], "s": 5.0, "e": 5.2}, {"w": "was", "b": [411, 1088, 466, 1134], "s": 5.2, "e": 5.36}, {"w": "16,", "b": [477, 1088, 521, 1134], "s": 5.57, "e": 5.78}, {"w": "but", "b": [532, 1088, 577, 1134], "s": 5.78, "e": 6.56}, {"w": "soon", "b": [589, 1088, 655, 1134], "s": 6.56, "e": 6.92}, {"w": "outdid", "b": [666, 1088, 756, 1134], "s": 6.92, "e": 7.42}, {"w": "his", "b": [767, 1088, 808, 1134], "s": 7.42, "e": 7.6}, {"w": "teachers.", "b": [820, 1088, 944, 1134], "s": 7.6, "e": 8.0}, {"w": "His", "b": [955, 1088, 1004, 1134], "s": 8.5, "e": 9.0}, {"w": "parents", "b": [1015, 1088, 1116, 1134], "s": 9.0, "e": 9.36}, {"w": "sent", "b": [1128, 1088, 1184, 1134], "s": 9.36, "e": 9.66}, {"w": "him", "b": [1196, 1088, 1250, 1134], "s": 9.66, "e": 9.78}, {"w": "to", "b": [188, 1132, 215, 1178], "s": 9.78, "e": 9.92}, {"w": "Vienna", "b": [225, 1132, 324, 1178], "s": 9.92, "e": 10.26}, {"w": "in", "b": [335, 1132, 362, 1178], "s": 10.26, "e": 10.58}, {"w": "1829", "b": [372, 1132, 443, 1178], "s": 11.08, "e": 11.58}, {"w": "to", "b": [453, 1132, 480, 1178], "s": 11.58, "e": 12.0}, {"w": "widen", "b": [491, 1132, 576, 1178], "s": 12.0, "e": 12.28}, {"w": "his", "b": [587, 1132, 628, 1178], "s": 12.28, "e": 12.52}, {"w": "musical", "b": [638, 1132, 747, 1178], "s": 12.52, "e": 12.92}, {"w": "experience.", "b": [758, 1132, 919, 1178], "s": 12.92, "e": 13.54}, {"w": "By", "b": [929, 1132, 970, 1178], "s": 14.04, "e": 14.54}, {"w": "1832,", "b": [981, 1132, 1059, 1178], "s": 14.99, "e": 15.44}, {"w": "he", "b": [1070, 1132, 1103, 1178], "s": 15.44, "e": 16.06}, {"w": "had", "b": [1113, 1132, 1164, 1178], "s": 16.06, "e": 16.22}, {"w": "made", "b": [1174, 1132, 1250, 1178], "s": 16.22, "e": 16.4}, {"w": "his", "b": [188, 1177, 229, 1223], "s": 16.4, "e": 16.58}, {"w": "way", "b": [238, 1177, 296, 1223], "s": 16.58, "e": 16.76}, {"w": "to", "b": [305, 1177, 332, 1223], "s": 16.76, "e": 16.92}, {"w": "Paris,", "b": [342, 1177, 421, 1223], "s": 16.92, "e": 17.46}, {"w": "the", "b": [430, 1177, 472, 1223], "s": 17.72, "e": 18.06}, {"w": "city", "b": [481, 1177, 534, 1223], "s": 18.06, "e": 18.34}, {"w": "that", "b": [543, 1177, 596, 1223], "s": 18.34, "e": 18.52}, {"w": "he", "b": [605, 1177, 638, 1223], "s": 18.52, "e": 18.66}, {"w": "would", "b": [647, 1177, 734, 1223], "s": 18.66, "e": 18.82}, {"w": "call", "b": [743, 1177, 794, 1223], "s": 18.82, "e": 19.06}, {"w": "home", "b": [803, 1177, 881, 1223], "s": 19.06, "e": 19.36}, {"w": "for", "b": [890, 1177, 931, 1223], "s": 19.36, "e": 19.58}, {"w": "the", "b": [940, 1177, 983, 1223], "s": 19.58, "e": 19.68}, {"w": "rest", "b": [992, 1177, 1042, 1223], "s": 19.68, "e": 19.88}, {"w": "of", "b": [1051, 1177, 1081, 1223], "s": 19.88, "e": 20.02}, {"w": "his", "b": [1090, 1177, 1131, 1223], "s": 20.02, "e": 20.14}, {"w": "life.", "b": [1140, 1177, 1195, 1223], "s": 20.14, "e": 20.44}], "page": 74, "file": "p3.m4a"},
  p4: {"no": 4, "sent": [[0, 12], [13, 28], [29, 38]], "chunks": [[0, 1], [2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17], [18, 19, 20, 21, 22, 23], [24, 25, 26, 27, 28], [29, 30, 31], [32, 33, 34, 35], [36, 37, 38]], "refs": {"chopin": [[0], [4, 5, 6], [9, 10, 11, 12], [13]], "bal": [[16, 17], [37, 38]]}, "note": {"chopin": ["Chopin", "/ˈʃəʊpæn/", "n.", "肖邦"], "was": ["was", "/wɒz/", "v.", "是（be 的过去式）"], "notonly": ["not only … but also", "/nɒt ˈəʊnli … bʌt ˈɔːlsəʊ/", "conj.", "不仅……而且……"], "pianist": ["a great pianist", "/ə ɡreɪt ˈpɪənɪst/", "n.", "一位伟大的钢琴家"], "teacher": ["a respected piano teacher", "/ə rɪˈspektɪd piˈænəʊ ˈtiːtʃə/", "n.", "一位受人尊敬的钢琴老师"], "he": ["He", "/hiː/", "pron.", "他（肖邦）"], "told": ["often told", "/ˈɒfn təʊld/", "v.", "常常告诉"], "students": ["his students", "/hɪz ˈstjuːdnts/", "n.", "他的学生们"], "soul": ["Put all your soul into it!", "/pʊt ɔːl jɔː səʊl ˈɪntu ɪt/", "phr.", "全身心投入地演奏！"], "feel": ["Play the way you feel!", "/pleɪ ðə weɪ juː fiːl/", "phr.", "照你的感受去弹！"], "this": ["This", "/ðɪs/", "pron.", "这（指他说的那两句话）"], "is": ["is", "/ɪz/", "v.", "是"], "advice": ["advice", "/ədˈvaɪs/", "n.", "建议（不可数）"], "that": ["that", "/ðæt/", "pron.", "（引导定语从句）指这条建议"], "followed": ["is still followed by", "/ɪz stɪl ˈfɒləʊd baɪ/", "v.", "仍然被……遵循（被动）"], "musicians": ["musicians today", "/mjuˈzɪʃnz təˈdeɪ/", "n.", "今天的音乐家们"]}, "noteOf": {"0": "chopin", "1": "was", "2": "notonly", "3": "notonly", "4": "pianist", "5": "pianist", "6": "pianist", "7": "notonly", "8": "notonly", "9": "teacher", "10": "teacher", "11": "teacher", "12": "teacher", "13": "he", "14": "told", "15": "told", "16": "students", "17": "students", "18": "soul", "19": "soul", "20": "soul", "21": "soul", "22": "soul", "23": "soul", "24": "feel", "25": "feel", "26": "feel", "27": "feel", "28": "feel", "29": "this", "30": "is", "31": "advice", "32": "that", "33": "followed", "34": "followed", "35": "followed", "36": "followed", "37": "musicians", "38": "musicians"}, "anat": {"2": [{"id": "this", "parts": [["This", "ink"]], "kind": "trunk", "g": "这", "gl": "主语（指那两句话）", "ps": [29]}, {"id": "is", "parts": [["is", "ink"]], "kind": "trunk", "g": "是", "gl": "系动词", "ps": [30]}, {"id": "advice", "parts": [["advice", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "建议", "gl": "表语", "ps": [31]}, {"id": "that", "parts": [["that is still followed by ", "ink"], ["musicians today.", "bal"]], "kind": "mod", "head": "advice", "ref": "bal", "q": "What kind of advice? 什么样的建议？", "g": "今天仍被音乐家们遵循的", "gl": "定语从句 · 被动（修饰 advice）", "ps": [32, 33, 34, 35, 36, 37, 38]}]}, "marks": [[["box", [2, 3]], ["box", [7, 8]]], [["under", [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28]]], [["under", [32, 33, 34, 35, 36, 37, 38]], ["hook", 32, 31], ["box", [33, 34, 35, 36], true]]], "actors": {"chopin": ["teacher", [9, 10, 11, 12], "a respected piano teacher"], "bal": ["students", [16, 17], "his students"]}, "routes": {"chopin": {"4": "a great pianist", "5": "a great pianist", "6": "a great pianist", "9": "a respected piano teacher", "10": "a respected piano teacher", "11": "a respected piano teacher", "12": "a respected piano teacher", "18": "Put all your soul into it!", "19": "Put all your soul into it!", "20": "Put all your soul into it!", "21": "Put all your soul into it!", "22": "Put all your soul into it!", "23": "Put all your soul into it!", "24": "Play the way you feel!", "25": "Play the way you feel!", "26": "Play the way you feel!", "27": "Play the way you feel!", "28": "Play the way you feel!", "31": "advice"}, "bal": {"16": "his students", "17": "his students", "37": "musicians today", "38": "musicians today"}}, "key": "p4", "words": [{"w": "Chopin", "b": [188, 1245, 291, 1291], "s": 0.0, "e": 0.96}, {"w": "was", "b": [302, 1245, 356, 1291], "s": 0.96, "e": 1.16}, {"w": "not", "b": [366, 1245, 411, 1291], "s": 1.16, "e": 1.38}, {"w": "only", "b": [421, 1245, 483, 1291], "s": 1.38, "e": 1.64}, {"w": "a", "b": [494, 1245, 509, 1291], "s": 1.64, "e": 1.78}, {"w": "great", "b": [519, 1245, 589, 1291], "s": 1.78, "e": 2.0}, {"w": "pianist,", "b": [600, 1245, 702, 1291], "s": 2.0, "e": 2.6}, {"w": "but", "b": [713, 1245, 757, 1291], "s": 2.74, "e": 2.98}, {"w": "also", "b": [768, 1245, 824, 1291], "s": 2.98, "e": 3.32}, {"w": "a", "b": [834, 1245, 850, 1291], "s": 3.32, "e": 3.5}, {"w": "respected", "b": [860, 1245, 993, 1291], "s": 3.5, "e": 4.02}, {"w": "piano", "b": [1003, 1245, 1081, 1291], "s": 4.02, "e": 4.46}, {"w": "teacher.", "b": [1091, 1245, 1199, 1291], "s": 4.46, "e": 4.9}, {"w": "He", "b": [1209, 1245, 1250, 1291], "s": 5.36, "e": 5.88}, {"w": "often", "b": [188, 1289, 260, 1335], "s": 5.88, "e": 6.16}, {"w": "told", "b": [272, 1289, 327, 1335], "s": 6.16, "e": 6.44}, {"w": "his", "b": [339, 1289, 380, 1335], "s": 6.44, "e": 6.64}, {"w": "students,", "b": [392, 1289, 516, 1335], "s": 6.64, "e": 6.96}, {"w": "“Put", "b": [528, 1289, 590, 1335], "s": 7.24, "e": 7.46}, {"w": "all", "b": [602, 1289, 638, 1335], "s": 7.46, "e": 7.66}, {"w": "your", "b": [650, 1289, 714, 1335], "s": 7.66, "e": 7.84}, {"w": "soul", "b": [726, 1289, 784, 1335], "s": 7.84, "e": 8.12}, {"w": "into", "b": [796, 1289, 851, 1335], "s": 8.12, "e": 8.38}, {"w": "it!", "b": [863, 1289, 894, 1335], "s": 8.38, "e": 8.64}, {"w": "Play", "b": [906, 1289, 969, 1335], "s": 8.9, "e": 9.26}, {"w": "the", "b": [981, 1289, 1024, 1335], "s": 9.26, "e": 9.38}, {"w": "way", "b": [1035, 1289, 1094, 1335], "s": 9.38, "e": 9.54}, {"w": "you", "b": [1106, 1289, 1158, 1335], "s": 9.54, "e": 9.72}, {"w": "feel!”", "b": [1170, 1289, 1250, 1335], "s": 9.72, "e": 10.08}, {"w": "This", "b": [188, 1334, 250, 1380], "s": 10.36, "e": 10.8}, {"w": "is", "b": [259, 1334, 283, 1380], "s": 10.8, "e": 10.94}, {"w": "advice", "b": [292, 1334, 383, 1380], "s": 10.94, "e": 11.4}, {"w": "that", "b": [392, 1334, 445, 1380], "s": 11.4, "e": 11.68}, {"w": "is", "b": [454, 1334, 477, 1380], "s": 11.68, "e": 11.82}, {"w": "still", "b": [486, 1334, 539, 1380], "s": 11.82, "e": 12.08}, {"w": "followed", "b": [548, 1334, 673, 1380], "s": 12.08, "e": 12.58}, {"w": "by", "b": [682, 1334, 717, 1380], "s": 12.58, "e": 12.8}, {"w": "musicians", "b": [726, 1334, 867, 1380], "s": 12.8, "e": 13.36}, {"w": "today.", "b": [876, 1334, 960, 1380], "s": 13.36, "e": 13.74}], "page": 74, "file": "p4.m4a"},
  p6: {"no": 6, "sent": [[0, 13], [14, 40], [41, 54], [55, 67]], "chunks": [[0, 1, 2], [3, 4, 5, 6], [7, 8, 9, 10], [11, 12, 13], [14, 15, 16, 17, 18], [19, 20, 21, 22, 23], [24, 25, 26], [27, 28, 29, 30, 31], [32, 33, 34, 35], [36, 37, 38, 39, 40], [41, 42, 43], [44, 45], [46, 47, 48, 49, 50], [51, 52, 53, 54], [55], [56, 57, 58], [59, 60, 61, 62], [63, 64, 65, 66, 67]], "refs": {"chopin": [[0, 1], [19], [41, 42], [66, 67]], "folk": [[5, 6], [16, 17, 18], [29, 30, 31], [38, 39, 40], [44, 45], [56, 57, 58], [62]], "bal": [[12, 13]]}, "note": {"music": ["His music", "/hɪz ˈmjuːzɪk/", "n.", "他的音乐"], "also": ["also", "/ˈɔːlsəʊ/", "adv.", "也；还"], "helped": ["helped", "/helpt/", "v.", "帮助（help 的过去式）"], "build": ["build a nation", "/bɪld ə ˈneɪʃn/", "phr.", "建立（凝聚）一个民族国家"], "which": ["which", "/wɪtʃ/", "pron.", "（引导定语从句）指这个国家"], "divided": ["was divided up by", "/wɒz dɪˈvaɪdɪd ʌp baɪ/", "v.", "被……瓜分（被动）"], "others": ["other countries", "/ˈʌðə ˈkʌntriz/", "n.", "别的国家"], "using": ["By using", "/baɪ ˈjuːzɪŋ/", "phr.", "通过运用"], "folk": ["Polish folk music", "/ˈpəʊlɪʃ fəʊk ˈmjuːzɪk/", "n.", "波兰民间音乐"], "chopin": ["Chopin", "/ˈʃəʊpæn/", "n.", "肖邦"], "seemed": ["seemed to be saying", "/siːmd tə bi ˈseɪɪŋ/", "v.", "似乎在说"], "world": ["to the world", "/tə ðə wɜːld/", "phr.", "对全世界"], "we": ["We are", "/wiː ɑː/", "phr.", "我们是"], "country": ["our own country", "/ˈaʊər əʊn ˈkʌntri/", "n.", "我们自己的国家"], "with": ["with", "/wɪð/", "prep.", "有"], "culture": ["our own culture", "/ˈaʊər əʊn ˈkʌltʃə/", "n.", "我们自己的文化"], "people": ["our own people", "/ˈaʊər əʊn ˈpiːpl/", "n.", "我们是一个独立的民族"], "chopinsmusic": ["Chopin’s music", "/ˈʃəʊpænz ˈmjuːzɪk/", "n.", "肖邦的音乐"], "encouraged": ["encouraged", "/ɪnˈkʌrɪdʒd/", "v.", "鼓舞了"], "hispeople": ["his people", "/hɪz ˈpiːpl/", "n.", "他的同胞"], "and": ["and", "/ənd/", "conj.", "并且"], "them": ["helped them", "/helpt ðəm/", "v.", "帮助他们"], "keepgoing": ["keep going", "/kiːp ˈɡəʊɪŋ/", "phr.", "坚持下去"], "through": ["through", "/θruː/", "prep.", "熬过；经历"], "difficulty": ["years of difficulty", "/jɪəz əv ˈdɪfɪkəlti/", "n.", "多年的艰难"], "today": ["Today", "/təˈdeɪ/", "adv.", "今天"], "polishpeople": ["the Polish people", "/ðə ˈpəʊlɪʃ ˈpiːpl/", "n.", "波兰人民"], "proudly": ["proudly", "/ˈpraʊdli/", "adv.", "骄傲地"], "thinkof": ["think of … as", "/θɪŋk əv … æz/", "phr.", "把……看作"], "poland": ["Poland", "/ˈpəʊlənd/", "n.", "波兰"], "countryof": ["the country of Chopin", "/ðə ˈkʌntri əv ˈʃəʊpæn/", "n.", "肖邦的国度"]}, "noteOf": {"0": "music", "1": "music", "2": "also", "3": "helped", "4": "build", "5": "build", "6": "build", "7": "which", "8": "divided", "9": "divided", "10": "divided", "11": "divided", "12": "others", "13": "others", "14": "using", "15": "using", "16": "folk", "17": "folk", "18": "folk", "19": "chopin", "20": "seemed", "21": "seemed", "22": "seemed", "23": "seemed", "24": "world", "25": "world", "26": "world", "27": "we", "28": "we", "29": "country", "30": "country", "31": "country", "32": "with", "33": "culture", "34": "culture", "35": "culture", "36": "we", "37": "we", "38": "people", "39": "people", "40": "people", "41": "chopinsmusic", "42": "chopinsmusic", "43": "encouraged", "44": "hispeople", "45": "hispeople", "46": "and", "47": "them", "48": "them", "49": "keepgoing", "50": "keepgoing", "51": "through", "52": "difficulty", "53": "difficulty", "54": "difficulty", "55": "today", "56": "polishpeople", "57": "polishpeople", "58": "polishpeople", "59": "proudly", "60": "thinkof", "61": "thinkof", "62": "poland", "63": "thinkof", "64": "countryof", "65": "countryof", "66": "countryof", "67": "countryof"}, "anat": {"0": [{"id": "music", "parts": [["His music", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "他的音乐", "gl": "主语", "ps": [0, 1]}, {"id": "helped", "parts": [["also helped build", "ink"]], "kind": "trunk", "g": "还帮助建立", "gl": "谓语", "ps": [2, 3, 4]}, {"id": "nation", "parts": [["a nation", "folk"]], "kind": "trunk", "ref": "folk", "g": "一个民族国家", "gl": "宾语", "ps": [5, 6]}, {"id": "which", "parts": [["which was divided up by ", "ink"], ["other countries.", "bal"]], "kind": "mod", "head": "nation", "ref": "bal", "q": "What kind of nation? 什么样的国家？", "g": "它被别的国家瓜分了", "gl": "定语从句 · 被动（修饰 a nation）", "ps": [7, 8, 9, 10, 11, 12, 13]}]}, "marks": [[["under", [7, 8, 9, 10, 11, 12, 13]], ["hook", 7, 6], ["box", [8, 9, 10, 11], true]], [["box", [14, 15]], ["under", [27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]]], [["under", [49, 50]]], [["box", [60, 61]], ["box", [63]]]], "actors": {"chopin": ["music", [0, 1], "His music"], "folk": ["polishpeople", [56, 57, 58], "the Polish people"]}, "routes": {"folk": {"5": "a nation", "6": "a nation", "9": "divided up", "10": "divided up", "16": "Polish folk music", "17": "Polish folk music", "18": "Polish folk music", "29": "our own country", "30": "our own country", "31": "our own country", "33": "our own culture", "34": "our own culture", "35": "our own culture", "38": "our own people", "39": "our own people", "40": "our own people", "44": "his people", "45": "his people", "49": "keep going", "50": "keep going", "52": "years of difficulty", "53": "years of difficulty", "54": "years of difficulty", "62": "Poland"}, "bal": {"12": "other countries", "13": "other countries"}, "chopin": {"0": "His music", "1": "His music", "19": "Chopin", "41": "Chopin’s music", "42": "Chopin’s music", "64": "the country of Chopin", "65": "the country of Chopin", "66": "the country of Chopin", "67": "the country of Chopin"}}, "key": "p6", "words": [{"w": "His", "b": [188, 1603, 235, 1649], "s": 0.0, "e": 0.74}, {"w": "music", "b": [245, 1603, 324, 1649], "s": 0.74, "e": 1.08}, {"w": "also", "b": [334, 1603, 388, 1649], "s": 1.08, "e": 1.46}, {"w": "helped", "b": [398, 1603, 486, 1649], "s": 1.46, "e": 1.86}, {"w": "build", "b": [496, 1603, 564, 1649], "s": 1.86, "e": 2.1}, {"w": "a", "b": [574, 1603, 590, 1649], "s": 2.1, "e": 2.24}, {"w": "nation", "b": [600, 1603, 683, 1649], "s": 2.24, "e": 2.58}, {"w": "which", "b": [692, 1603, 774, 1649], "s": 2.58, "e": 2.88}, {"w": "was", "b": [784, 1603, 837, 1649], "s": 2.88, "e": 3.04}, {"w": "divided", "b": [846, 1603, 946, 1649], "s": 3.04, "e": 3.42}, {"w": "up", "b": [956, 1603, 990, 1649], "s": 3.42, "e": 3.64}, {"w": "by", "b": [1000, 1603, 1034, 1649], "s": 3.64, "e": 3.84}, {"w": "other", "b": [1043, 1603, 1112, 1649], "s": 3.84, "e": 4.08}, {"w": "countries.", "b": [1122, 1603, 1250, 1649], "s": 4.08, "e": 4.56}, {"w": "By", "b": [188, 1648, 228, 1694], "s": 5.04, "e": 5.5}, {"w": "using", "b": [237, 1648, 309, 1694], "s": 5.5, "e": 5.82}, {"w": "Polish", "b": [319, 1648, 401, 1694], "s": 5.82, "e": 6.3}, {"w": "folk", "b": [411, 1648, 464, 1694], "s": 6.3, "e": 6.62}, {"w": "music,", "b": [474, 1648, 561, 1694], "s": 6.62, "e": 7.12}, {"w": "Chopin", "b": [570, 1648, 668, 1694], "s": 7.5, "e": 7.88}, {"w": "seemed", "b": [678, 1648, 778, 1694], "s": 7.88, "e": 8.16}, {"w": "to", "b": [787, 1648, 813, 1694], "s": 8.16, "e": 8.3}, {"w": "be", "b": [823, 1648, 855, 1694], "s": 8.3, "e": 8.4}, {"w": "saying", "b": [864, 1648, 951, 1694], "s": 8.4, "e": 8.68}, {"w": "to", "b": [960, 1648, 986, 1694], "s": 8.68, "e": 8.86}, {"w": "the", "b": [996, 1648, 1037, 1694], "s": 8.86, "e": 8.96}, {"w": "world,", "b": [1046, 1648, 1131, 1694], "s": 8.96, "e": 9.28}, {"w": "“We", "b": [1141, 1648, 1200, 1694], "s": 9.54, "e": 9.82}, {"w": "are", "b": [1210, 1648, 1250, 1694], "s": 9.82, "e": 9.96}, {"w": "our", "b": [188, 1692, 233, 1738], "s": 9.96, "e": 10.12}, {"w": "own", "b": [243, 1692, 301, 1738], "s": 10.12, "e": 10.28}, {"w": "country", "b": [311, 1692, 417, 1738], "s": 10.28, "e": 10.7}, {"w": "with", "b": [429, 1692, 491, 1738], "s": 10.7, "e": 10.96}, {"w": "our", "b": [502, 1692, 549, 1738], "s": 10.96, "e": 11.12}, {"w": "own", "b": [560, 1692, 620, 1738], "s": 11.12, "e": 11.28}, {"w": "culture!", "b": [632, 1692, 740, 1738], "s": 11.28, "e": 11.72}, {"w": "We", "b": [751, 1692, 797, 1738], "s": 12.06, "e": 12.54}, {"w": "are", "b": [808, 1692, 851, 1738], "s": 12.54, "e": 12.72}, {"w": "our", "b": [863, 1692, 909, 1738], "s": 12.72, "e": 12.9}, {"w": "own", "b": [921, 1692, 981, 1738], "s": 12.9, "e": 13.02}, {"w": "people!”", "b": [992, 1692, 1112, 1738], "s": 13.02, "e": 13.36}, {"w": "Chopin’s", "b": [1124, 1692, 1250, 1738], "s": 13.94, "e": 14.52}, {"w": "music", "b": [188, 1737, 274, 1783], "s": 14.52, "e": 14.86}, {"w": "encouraged", "b": [286, 1737, 448, 1783], "s": 14.86, "e": 15.36}, {"w": "his", "b": [459, 1737, 499, 1783], "s": 15.36, "e": 15.62}, {"w": "people", "b": [510, 1737, 602, 1783], "s": 15.62, "e": 15.96}, {"w": "and", "b": [613, 1737, 662, 1783], "s": 15.96, "e": 16.38}, {"w": "helped", "b": [673, 1737, 765, 1783], "s": 16.38, "e": 16.64}, {"w": "them", "b": [776, 1737, 844, 1783], "s": 16.64, "e": 16.82}, {"w": "keep", "b": [855, 1737, 920, 1783], "s": 16.82, "e": 17.06}, {"w": "going", "b": [931, 1737, 1009, 1783], "s": 17.06, "e": 17.4}, {"w": "through", "b": [1020, 1737, 1127, 1783], "s": 17.4, "e": 17.66}, {"w": "years", "b": [1138, 1737, 1210, 1783], "s": 17.66, "e": 18.0}, {"w": "of", "b": [1221, 1737, 1250, 1783], "s": 18.0, "e": 18.2}, {"w": "difficulty.", "b": [188, 1781, 318, 1827], "s": 18.2, "e": 18.66}, {"w": "Today,", "b": [328, 1781, 419, 1827], "s": 19.22, "e": 19.78}, {"w": "the", "b": [429, 1781, 471, 1827], "s": 20.14, "e": 20.34}, {"w": "Polish", "b": [481, 1781, 566, 1827], "s": 20.34, "e": 20.7}, {"w": "people", "b": [576, 1781, 667, 1827], "s": 20.7, "e": 21.04}, {"w": "proudly", "b": [677, 1781, 782, 1827], "s": 21.04, "e": 21.54}, {"w": "think", "b": [793, 1781, 862, 1827], "s": 21.54, "e": 21.8}, {"w": "of", "b": [873, 1781, 902, 1827], "s": 21.8, "e": 21.96}, {"w": "Poland", "b": [912, 1781, 1006, 1827], "s": 21.96, "e": 22.42}, {"w": "as", "b": [1017, 1781, 1045, 1827], "s": 22.42, "e": 22.82}, {"w": "the", "b": [1056, 1781, 1097, 1827], "s": 22.82, "e": 22.96}, {"w": "country", "b": [1108, 1781, 1211, 1827], "s": 22.96, "e": 23.26}, {"w": "of", "b": [1222, 1781, 1250, 1827], "s": 23.26, "e": 23.44}, {"w": "Chopin.", "b": [188, 1826, 294, 1871], "s": 23.65, "e": 23.86}], "page": 74, "file": "p6.m4a"},
  p7: {"no": 7, "sent": [[0, 18], [19, 32], [33, 54]], "chunks": [[0, 1, 2], [3, 4, 5, 6, 7], [8, 9, 10], [11, 12, 13, 14], [15, 16, 17, 18], [19], [20, 21, 22, 23], [24, 25, 26, 27], [28, 29, 30, 31, 32], [33, 34, 35, 36, 37, 38], [39, 40, 41], [42, 43, 44, 45, 46, 47], [48, 49, 50, 51, 52, 53, 54]], "refs": {"chopin": [[1], [28, 29, 30, 31, 32], [33]], "bal": [[8, 9, 10], [20, 21, 22, 23], [37, 38], [41], [44, 45, 46, 47], [51, 52, 53, 54]]}, "note": {"when": ["When", "/wen/", "conj.", "当……的时候"], "chopin": ["Chopin", "/ˈʃəʊpæn/", "n.", "肖邦"], "died": ["died from ill health", "/daɪd frəm ɪl helθ/", "v.", "因病去世"], "at39": ["at 39", "/æt ˈθɜːti ˈnaɪn/", "phr.", "39 岁时"], "thousands": ["thousands of people", "/ˈθaʊzndz əv ˈpiːpl/", "n.", "成千上万的人"], "travelled": ["travelled from faraway countries", "/ˈtrævld frəm ˈfɑːrəweɪ ˈkʌntriz/", "v.", "从遥远的国家赶来"], "attend": ["to attend his funeral", "/tə əˈtend hɪz ˈfjuːnərəl/", "phr.", "来参加他的葬礼"], "today": ["Today", "/təˈdeɪ/", "adv.", "今天"], "aroundworld": ["people around the world", "/ˈpiːpl əˈraʊnd ðə wɜːld/", "n.", "世界各地的人们"], "still": ["still listen to", "/stɪl ˈlɪsn tuː/", "v.", "仍然在听"], "his": ["his", "/hɪz/", "pron.", "他的"], "moving": ["moving and often sad music", "/ˈmuːvɪŋ ənd ˈɒfn sæd ˈmjuːzɪk/", "n.", "动人、又常常带着忧伤的音乐"], "it": ["It is", "/ɪt ɪz/", "phr.", "它（他的音乐）被"], "studied": ["studied in music schools", "/ˈstʌdid ɪn ˈmjuːzɪk skuːlz/", "v.", "在音乐学校里被学习（被动）"], "played": ["played by pianists", "/pleɪd baɪ ˈpɪənɪsts/", "v.", "被钢琴家演奏（被动）"], "heard": ["heard in films and on TV", "/hɜːd ɪn fɪlmz ənd ɒn ˌtiːˈviː/", "v.", "在电影和电视里被听到（被动）"], "and": ["and", "/ənd/", "conj.", "和"], "loved": ["loved by listeners young and old", "/lʌvd baɪ ˈlɪsnəz jʌŋ ənd əʊld/", "v.", "被老老少少的听众喜爱（被动）"]}, "noteOf": {"0": "when", "1": "chopin", "2": "died", "3": "died", "4": "died", "5": "died", "6": "at39", "7": "at39", "8": "thousands", "9": "thousands", "10": "thousands", "11": "travelled", "12": "travelled", "13": "travelled", "14": "travelled", "15": "attend", "16": "attend", "17": "attend", "18": "attend", "19": "today", "20": "aroundworld", "21": "aroundworld", "22": "aroundworld", "23": "aroundworld", "24": "still", "25": "still", "26": "still", "27": "his", "28": "moving", "29": "moving", "30": "moving", "31": "moving", "32": "moving", "33": "it", "34": "it", "35": "studied", "36": "studied", "37": "studied", "38": "studied", "39": "played", "40": "played", "41": "played", "42": "heard", "43": "heard", "44": "heard", "45": "heard", "46": "heard", "47": "heard", "48": "and", "49": "loved", "50": "loved", "51": "loved", "52": "loved", "53": "loved", "54": "loved"}, "anat": {"2": [{"id": "it", "parts": [["It", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "它（他的音乐）", "gl": "主语", "ps": [33]}, {"id": "is", "parts": [["is", "ink"]], "kind": "trunk", "g": "被", "gl": "be 动词（四个被动共用）", "ps": [34]}, {"id": "studied", "parts": [["studied in ", "ink"], ["music schools,", "bal"]], "kind": "mod", "head": "is", "stack": true, "ref": "bal", "q": "Where? 在哪里？", "g": "在音乐学校里被学习", "gl": "被动 ①", "ps": [35, 36, 37, 38]}, {"id": "played", "parts": [["played by ", "ink"], ["pianists,", "bal"]], "kind": "mod", "head": "is", "stack": true, "ref": "bal", "q": "By whom? 被谁？", "g": "被钢琴家演奏", "gl": "被动 ②", "ps": [39, 40, 41]}, {"id": "heard", "parts": [["heard in ", "ink"], ["films and on TV,", "bal"]], "kind": "mod", "head": "is", "stack": true, "ref": "bal", "q": "Where? 在哪里？", "g": "在电影和电视里被听到", "gl": "被动 ③", "ps": [42, 43, 44, 45, 46, 47]}, {"id": "loved", "parts": [["and loved by ", "ink"], ["listeners young and old.", "bal"]], "kind": "mod", "head": "is", "stack": true, "ref": "bal", "q": "By whom? 被谁？", "g": "被老老少少的听众喜爱", "gl": "被动 ④", "ps": [48, 49, 50, 51, 52, 53, 54]}]}, "marks": [[["under", [8, 9, 10]]], [["box", [24]]], [["box", [34]], ["box", [35]], ["box", [39]], ["box", [42]], ["box", [49]]]], "actors": {"chopin": ["chopin", [1], "Chopin"], "bal": ["thousands", [8, 9, 10], "thousands of people"]}, "routes": {"bal": {"8": "thousands of people", "9": "thousands of people", "10": "thousands of people", "20": "people around the world", "21": "people around the world", "22": "people around the world", "23": "people around the world", "35": "studied in music schools", "36": "studied in music schools", "37": "studied in music schools", "38": "studied in music schools", "39": "played by pianists", "40": "played by pianists", "41": "played by pianists", "42": "heard in films and on TV", "43": "heard in films and on TV", "44": "heard in films and on TV", "45": "heard in films and on TV", "46": "heard in films and on TV", "47": "heard in films and on TV", "49": "loved by listeners young and old", "50": "loved by listeners young and old", "51": "loved by listeners young and old", "52": "loved by listeners young and old", "53": "loved by listeners young and old", "54": "loved by listeners young and old"}, "chopin": {"1": "Chopin", "28": "moving and often sad music", "29": "moving and often sad music", "30": "moving and often sad music", "31": "moving and often sad music", "32": "moving and often sad music", "33": "It"}}, "key": "p7", "words": [{"w": "When", "b": [202, 128, 287, 174], "s": 0.0, "e": 0.72}, {"w": "Chopin", "b": [300, 128, 406, 174], "s": 0.72, "e": 1.14}, {"w": "died", "b": [419, 128, 481, 174], "s": 1.14, "e": 1.38}, {"w": "from", "b": [493, 128, 563, 174], "s": 1.38, "e": 1.7}, {"w": "ill", "b": [576, 128, 606, 174], "s": 1.7, "e": 1.98}, {"w": "health", "b": [619, 128, 708, 174], "s": 1.98, "e": 2.26}, {"w": "at", "b": [721, 128, 747, 174], "s": 2.26, "e": 2.44}, {"w": "39,", "b": [760, 128, 804, 174], "s": 2.44, "e": 2.94}, {"w": "thousands", "b": [817, 128, 962, 174], "s": 3.6, "e": 4.0}, {"w": "of", "b": [975, 128, 1005, 174], "s": 4.0, "e": 4.22}, {"w": "people", "b": [1017, 128, 1114, 174], "s": 4.22, "e": 4.5}, {"w": "travelled", "b": [1127, 128, 1254, 174], "s": 4.5, "e": 4.9}, {"w": "from", "b": [1267, 128, 1336, 174], "s": 4.9, "e": 5.14}, {"w": "faraway", "b": [202, 173, 318, 218], "s": 5.14, "e": 5.66}, {"w": "countries", "b": [331, 173, 464, 218], "s": 5.66, "e": 6.08}, {"w": "to", "b": [477, 173, 504, 218], "s": 6.08, "e": 6.4}, {"w": "attend", "b": [517, 173, 606, 218], "s": 6.4, "e": 6.66}, {"w": "his", "b": [618, 173, 660, 218], "s": 6.66, "e": 6.86}, {"w": "funeral.", "b": [673, 173, 785, 218], "s": 6.86, "e": 7.2}, {"w": "Today,", "b": [798, 173, 894, 218], "s": 7.74, "e": 8.3}, {"w": "people", "b": [907, 173, 1003, 218], "s": 8.76, "e": 9.02}, {"w": "around", "b": [1016, 173, 1116, 218], "s": 9.02, "e": 9.32}, {"w": "the", "b": [1129, 173, 1172, 218], "s": 9.32, "e": 9.5}, {"w": "world", "b": [1185, 173, 1269, 218], "s": 9.5, "e": 9.76}, {"w": "still", "b": [1282, 173, 1337, 218], "s": 9.76, "e": 10.12}, {"w": "listen", "b": [202, 217, 278, 263], "s": 10.12, "e": 10.44}, {"w": "to", "b": [289, 217, 316, 263], "s": 10.44, "e": 10.6}, {"w": "his", "b": [328, 217, 368, 263], "s": 10.6, "e": 10.76}, {"w": "moving", "b": [380, 217, 487, 263], "s": 10.76, "e": 11.1}, {"w": "and", "b": [498, 217, 549, 263], "s": 11.1, "e": 11.4}, {"w": "often", "b": [560, 217, 632, 263], "s": 11.4, "e": 11.74}, {"w": "sad", "b": [643, 217, 690, 263], "s": 11.74, "e": 12.1}, {"w": "music.", "b": [701, 217, 793, 263], "s": 12.1, "e": 12.48}, {"w": "It", "b": [805, 217, 826, 263], "s": 12.86, "e": 13.4}, {"w": "is", "b": [837, 217, 861, 263], "s": 13.4, "e": 13.52}, {"w": "studied", "b": [872, 217, 973, 263], "s": 13.52, "e": 13.84}, {"w": "in", "b": [984, 217, 1012, 263], "s": 13.84, "e": 14.06}, {"w": "music", "b": [1023, 217, 1107, 263], "s": 14.06, "e": 14.32}, {"w": "schools,", "b": [1118, 217, 1232, 263], "s": 14.32, "e": 14.78}, {"w": "played", "b": [1243, 217, 1337, 263], "s": 15.06, "e": 15.48}, {"w": "by", "b": [202, 262, 237, 307], "s": 15.48, "e": 15.7}, {"w": "pianists,", "b": [246, 262, 362, 307], "s": 15.7, "e": 16.38}, {"w": "heard", "b": [371, 262, 449, 307], "s": 16.72, "e": 17.04}, {"w": "in", "b": [458, 262, 485, 307], "s": 17.04, "e": 17.26}, {"w": "films", "b": [494, 262, 566, 307], "s": 17.26, "e": 17.68}, {"w": "and", "b": [575, 262, 626, 307], "s": 17.68, "e": 17.92}, {"w": "on", "b": [635, 262, 670, 307], "s": 17.92, "e": 18.14}, {"w": "TV,", "b": [678, 262, 729, 307], "s": 18.14, "e": 18.46}, {"w": "and", "b": [738, 262, 789, 307], "s": 18.78, "e": 19.2}, {"w": "loved", "b": [798, 262, 876, 307], "s": 19.2, "e": 19.6}, {"w": "by", "b": [885, 262, 920, 307], "s": 19.6, "e": 19.82}, {"w": "listeners", "b": [929, 262, 1046, 307], "s": 19.82, "e": 20.26}, {"w": "young", "b": [1055, 262, 1143, 307], "s": 20.26, "e": 20.7}, {"w": "and", "b": [1152, 262, 1202, 307], "s": 20.7, "e": 21.0}, {"w": "old.", "b": [1211, 262, 1265, 307], "s": 21.0, "e": 21.34}], "page": 75, "file": "p7.m4a"},
};
// PARA>>
const IS5 = (k) => k === 'p5' && !PARA_DATA.p5 && !!PARA_DATA.p6;          // 肖邦第 5 段走自己的老路；别的课全部走通用的段落数据
const PKEYS = (PARA_DATA.p6 && !PARA_DATA.p5 ? [...Object.keys(PARA_DATA), 'p5'] : Object.keys(PARA_DATA)).sort((a, b) => +a.slice(1) - +b.slice(1)), NP = PKEYS.length;
const START = (() => { try { const q = new URLSearchParams(location.search).get('para'); return q && /^[1-9]$/.test(q) ? 'p' + q : 'p1'; } catch { return 'p1'; } })();          // 打开时从第几段开始（默认第 1 段；?para=5 直接到第 5 段）

export default {
  id: 'u7stage',
  fig: 'Section B 1b',
  title: 'Chopin: A Great Inspiration（书中间长出来的小剧场）',
  flow: 'explore',
  ask: 'What is the power of music?',
  need: '跟着朗读，书中间长出一座小剧场；每句读完停下来，点书上的词、点戏里的人。',
  conclusion: { crops: [{ page: 74, rect: [60, 360, 470, 570] }], quote: 'His use of Polish folk music caused people to see it as a valuable art form.', src: '课本 · Unit 7 Section B' },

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
    // ── 整篇课文是一出连着演的戏（作者：每段的画面不能都一个样，是艺术品不是复制品；段和段之间也不必断开）。
    //   世界不清空：换段时上一段用不着的东西沉回书里、人淡出去，这一段要的留着，再长出自己的；地面一直在。
    //   每段有自己的镜头、舞台和光：
    //   1 烛光里的沙龙，年轻的肖邦在弹；舒曼和两位绅士走进来，一页谱从琴上飞到舒曼手里；Hats off 三人脱帽；A genius 吊灯全亮，镜头推到他身上。
    //   2 同一个沙龙成了音乐会：绅士们鼓掌；台口 30 支蜡烛一支支点亮（around 30 concerts）；一页页谱从他的琴里飞出来，绕成一座两百多页的塔（more than 200 musical works）。
    //   3 沙龙收起，地上铺开一张老地图（真的海岸线、河流、阿尔卑斯山）：五线谱纸铺的路从波兰的小村出发 → 华沙的音乐学校（他一下比老师还高）→ 维也纳（一圈波荡开：widen）
    //     → 巴黎（窗里亮起来）。镜头一站一站跟着他，最后拉开看整张地图。
    //   4 巴黎的琴边，镜头贴近琴键：他起身让学生坐下，站在琴边和她面对面；Put all your soul into it 一团暖光从她胸口流进琴里；Play the way you feel 她跟着琴声摆起来；
    //     镜头拉开，今天的乐手（一身黑的小提琴手和歌手）也这样演奏。
    //   5 波兰的村子（原来那段）。
    //   6 镜头升到上方：地上一张波兰的纸地图，撕成三块被拉开、各染上别国的颜色（divided up by other countries），跳舞的人就站在裂缝中间；
    //     他们拉琴跳舞，地图一点点合拢；years of difficulty 天暗下来；Today 合成一整块，颜色回来、亮起来。
    //   7 弹琴的人不见了，琴盖慢慢合上（died）；黄昏里玛德莲教堂立起来，19 世纪的黑纸剪影从两边走来（thousands of people … from faraway countries）；
    //     Today 天亮，剪影倒回书里，琴盖又打开、琴声荡开；四个被动各立起一张剪影：音乐学校的学生、弹琴的人、看电视的一家、一老一小在听。
    const SX = { pops: new Set(), walks: [], fly: null, litN: 0, litTo: 0, spiK: 0, spiTo: 0, hatK: 0, hatTo: 0, clapK: 0, clapTo: 0, soulT: -1, sway: 0, swayTo: 0, apart: 0, apartTo: 0, mapK: 0, mapTo: 0, mapGlow: 0, mapGlowTo: 0, parisGlow: 0, parisGlowTo: 0, grow: 1, growTo: 1, roadK: 0, roadTo: 0, kidWalk: null, lid: 0, lidTo: 0, march: 0, marchTo: 0, glowIn: 0, glowInTo: 0, fgTo: null };
    const popIn = (F, d = 0) => { if (SX.hideAfter) SX.hideAfter = SX.hideAfter.filter((g) => g !== F.root.parent); F.root.visible = true; F.root.scale.setScalar(0.001); F.sxPop = { t: -d / 0.5, out: false }; if (F.pop) F.pop.t = 1; SX.pops.add(F); };          // 人长出来：从脚下弹起来
    const popOut = (F, d = 0) => { if (!F.root.visible) { F.sxPop = null; return; } F.sxPop = { t: -d / 0.4, out: true }; F.sxWalk = null; F.walk = null; if (F.pop) F.pop.t = -1; SX.pops.add(F); };          // 人退场：缩回去（第 5 段的老代码再把他显示出来时，自动不退了）
    const walkTo = (F, to, dur = 1.6, d = 0, face = null, then = null) => { F.root.visible = true; F.sxWalk = { t: -d / dur, dur, from: F.root.position.clone(), to: to.clone(), face, then }; if (!SX.walks.includes(F)) SX.walks.push(F); };
    const faceTo = (F, x, z) => { F.root.rotation.y = Math.atan2(x - F.root.position.x, z - F.root.position.z); F.sxYaw = null; };
    const turnTo = (F, x, z) => { F.sxYaw = Math.atan2(x - F.root.position.x, z - F.root.position.z); };          // 慢慢转过去，不是一下子转
    const staffTex = canvasTex(256, 320, (x, w, h) => { x.fillStyle = '#f6f0e0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5b4a38'; x.lineWidth = 2; for (let s = 0; s < 6; s++) for (let l = 0; l < 5; l++) { const y = 36 + s * 46 + l * 6; x.beginPath(); x.moveTo(18, y); x.lineTo(w - 18, y); x.stroke(); } x.fillStyle = '#3a2c20'; for (let i = 0; i < 40; i++) { const s = i % 6, y = 36 + s * 46 + ((i * 7) % 5) * 6 - 3; x.beginPath(); x.ellipse(26 + ((i * 37) % (w - 52)), y, 4, 3, -0.4, 0, 7); x.fill(); } });
    const scoreM = M(0xffffff, 0.85, { map: staffTex });
    const sheet = (parent, x, y, z) => mesh(new THREE.BoxGeometry(0.07, 0.0016, 0.088), scoreM, parent, x, y, z);
    const paperSeen = new Set(), IDQ7 = new THREE.Quaternion();
    const paperPiece = (g, s, x, z, ry) => {          // 卷轴版的纸模型（墨线、淡彩）缩到台上：跟着天色变，不参与取景、不挡点击
      g.scale.setScalar(s);
      g.traverse((o) => { if (o.isMesh) { o.userData.noFrame = true; o.raycast = () => {}; for (const m of [].concat(o.material)) if (m.isMeshStandardMaterial && !paperSeen.has(m)) { paperSeen.add(m); m.userData.base = m.color.clone(); ENV.push(m); } } else if (o.isLineSegments) o.raycast = () => {}; });
      const w = new THREE.Group(); w.add(g); const P = piece(w, x, z, false); w.rotation.y = ry; return P;
    };
    const gableRoof = (W, D, H, mat) => { const sh = new THREE.Shape(); sh.moveTo(-D / 2, 0); sh.lineTo(D / 2, 0); sh.lineTo(0, H); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: W, bevelEnabled: false }); g.rotateY(Math.PI / 2); g.translate(-W / 2, 0, 0); return solid(new THREE.Mesh(g, mat)); };
    const winMat = () => { const m = envM(0x2b3140, 0.35, { emissive: 0xffc070, emissiveIntensity: 0 }); OBJ.wins.push(m); return m; };          // 窗：天一暗就亮起来（和村舍、庄园一样）
    const townVillage = () => { const g = new THREE.Group(); [[-0.2, 0, 0.0, 1], [0.17, 0, 0.05, 0.9]].forEach(([x, y, z, sc]) => { const c = cottage(); c.position.set(x, y, z); c.scale.setScalar(sc); g.add(c); }); [[-0.45, -0.06, 0.9], [0.44, -0.04, 0.8], [0.0, -0.12, 0.7]].forEach(([x, z, sc]) => { const tr = tree(); tr.position.set(x, 0, z); tr.scale.setScalar(sc); g.add(tr); }); return g; };          // 波兰的小村：两间村舍、几棵椴树
    const townSchool = () => {          // 音乐学校：两层的古典式楼，前面四根柱子、三角楣
      const g = new THREE.Group(), wall = envM(0xf1e6d0, 0.85, { map: loadTex('wall', 1.2, 0.8) }), trim = envM(0xe4d8c0, 0.8), roofM = envM(0x9a5a44, 0.75), winM = winMat(), W = 0.44, H = 0.21, D = 0.16;
      mesh(new THREE.BoxGeometry(W, H, D), wall, g, 0, H / 2, 0); mesh(new THREE.BoxGeometry(W + 0.014, 0.012, D + 0.014), trim, g, 0, H + 0.006, 0);
      const r = gableRoof(W + 0.01, D + 0.02, 0.07, roofM); r.position.y = H + 0.012; g.add(r);
      const wg = new THREE.BoxGeometry(0.03, 0.05, 0.006); for (const y of [0.055, 0.14]) for (let i = 0; i < 7; i++) { const x = -0.18 + i * 0.06; if (Math.abs(x) < 0.07 && y < 0.1) continue; mesh(wg, winM, g, x, y, D / 2 + 0.003); }
      const cg = new THREE.CylinderGeometry(0.008, 0.009, 0.15, 10); for (let i = 0; i < 4; i++) mesh(cg, trim, g, -0.075 + i * 0.05, 0.081, D / 2 + 0.035);
      mesh(new THREE.BoxGeometry(0.19, 0.016, 0.05), trim, g, 0, 0.164, D / 2 + 0.03);
      const ps = new THREE.Shape(); ps.moveTo(-0.1, 0); ps.lineTo(0.1, 0); ps.lineTo(0, 0.05); ps.closePath(); mesh(new THREE.ExtrudeGeometry(ps, { depth: 0.045, bevelEnabled: false }), trim, g, 0, 0.172, D / 2 + 0.008);
      mesh(new THREE.BoxGeometry(0.22, 0.012, 0.075), trim, g, 0, 0.006, D / 2 + 0.035); mesh(new THREE.BoxGeometry(0.05, 0.09, 0.006), envM(0x5a4030, 0.6), g, 0, 0.057, D / 2 + 0.003);
      return g;
    };
    const chevTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#c9a63e'; x.fillRect(0, 0, w, h); for (let y = -32; y < h + 32; y += 32) { x.fillStyle = '#2e5c46'; x.beginPath(); for (let i = 0; i <= 8; i++) x.lineTo(i * 32, y + (i % 2 ? 14 : 0)); for (let i = 8; i >= 0; i--) x.lineTo(i * 32, y + 10 + (i % 2 ? 14 : 0)); x.closePath(); x.fill(); x.fillStyle = '#1f1d1a'; x.beginPath(); for (let i = 0; i <= 8; i++) x.lineTo(i * 32, y + 12 + (i % 2 ? 14 : 0)); for (let i = 8; i >= 0; i--) x.lineTo(i * 32, y + 16 + (i % 2 ? 14 : 0)); x.closePath(); x.fill(); } }, [2, 1]);          // 圣斯德望大教堂屋顶的釉面瓦：黄、绿、黑的人字花纹（真有的花纹）
    const townVienna = () => {          // 维也纳：圣斯德望大教堂——很陡的花纹屋顶、南边一座高塔
      const g = new THREE.Group(), stone = envM(0xd9ccb0, 0.85, { map: loadTex('wall', 1.4, 0.8) }), dark = envM(0x6e6152, 0.85), roofM = envM(0xffffff, 0.6, { map: chevTex }), winM = winMat(), W = 0.44, H = 0.15, D = 0.15;
      mesh(new THREE.BoxGeometry(W, H, D), stone, g, 0, H / 2, 0); const r = gableRoof(W, D + 0.012, 0.17, roofM); r.position.y = H; g.add(r);
      const ag = new THREE.BoxGeometry(0.026, 0.085, 0.006); for (let i = 0; i < 6; i++) mesh(ag, winM, g, -0.17 + i * 0.068, 0.072, D / 2 + 0.003);
      const tw = joint(g, 0.13, 0, D / 2 + 0.035); let y = 0; for (const [r0, h0] of [[0.052, 0.17], [0.044, 0.1], [0.036, 0.08], [0.029, 0.06]]) { mesh(new THREE.CylinderGeometry(r0 * 0.92, r0, h0, 8), stone, tw, 0, y + h0 / 2, 0); y += h0; }
      mesh(new THREE.ConeGeometry(0.027, 0.22, 8), dark, tw, 0, y + 0.11, 0);
      return g;
    };
    const townParis = () => {          // 巴黎：巴黎圣母院的正面——两座方塔、中间的玫瑰窗、底下三道门（1832 年就在那儿的地标）
      const g = new THREE.Group(), stone = envM(0xdccfb4, 0.85, { map: loadTex('wall', 1.2, 1.4) }), dark = envM(0x4a4036, 0.8), slate = envM(0x6f7a86, 0.6), winM = winMat();
      const W = 0.38, D0 = 0.14, Hb = 0.2, Ht = 0.34, tw = 0.115;
      mesh(new THREE.BoxGeometry(W, Hb, D0), stone, g, 0, Hb / 2, 0);
      for (const sx of [-1, 1]) { mesh(new THREE.BoxGeometry(tw, Ht, D0 + 0.01), stone, g, sx * (W / 2 - tw / 2), Ht / 2, 0); mesh(new THREE.BoxGeometry(tw + 0.012, 0.012, D0 + 0.022), stone, g, sx * (W / 2 - tw / 2), Ht + 0.006, 0); for (const k of [-1, 1]) mesh(new THREE.BoxGeometry(0.014, 0.075, 0.006), dark, g, sx * (W / 2 - tw / 2) + k * 0.022, Ht - 0.06, D0 / 2 + 0.008); }          // 两座方塔，顶上平的，塔上一对细长的窗
      mesh(new THREE.BoxGeometry(W, 0.016, D0 + 0.02), stone, g, 0, Hb + 0.008, 0); for (let i = 0; i < 9; i++) mesh(new THREE.BoxGeometry(0.008, 0.03, 0.004), dark, g, -0.12 + i * 0.03, Hb - 0.025, D0 / 2 + 0.004);          // 一道列柱的廊
      const rose = mesh(new THREE.CircleGeometry(0.042, 32), winM, g, 0, 0.135, D0 / 2 + 0.003); const rr = mesh(new THREE.TorusGeometry(0.044, 0.006, 8, 32), stone, g, 0, 0.135, D0 / 2 + 0.004); for (let i = 0; i < 8; i++) { const sp = mesh(new THREE.BoxGeometry(0.003, 0.08, 0.003), stone, g, 0, 0.135, D0 / 2 + 0.005); sp.rotation.z = (i * Math.PI) / 8; }          // 玫瑰窗
      for (const [x, w] of [[-0.11, 0.05], [0, 0.06], [0.11, 0.05]]) { const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, 0.05); sh.absarc(0, 0.05, w / 2, 0, Math.PI, false); sh.closePath(); mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: false, curveSegments: 14 }), dark, g, x, 0.0, D0 / 2 + 0.001); }          // 三道尖拱门
      const rg = new THREE.CylinderGeometry(0.5, 0.5, 1, 3, 1); rg.rotateZ(Math.PI / 2); const roof = mesh(rg, slate, g, 0, Hb + 0.035, -D0 / 2 - 0.13); roof.scale.set(0.26, 0.1, 0.13); mesh(new THREE.BoxGeometry(0.16, Hb - 0.02, 0.26), stone, g, 0, (Hb - 0.02) / 2, -D0 / 2 - 0.13);          // 后面长长的中殿
      return g;
    };
    const farM = (m) => { m.userData.far = true; return m; };
    const salonRoom = () => {          // 第 1 段的沙龙：屋子的一角——长方形拼花地板、一面带三扇高窗的后墙（窗外是夜）、左边一截墙
      const g = new THREE.Group(), panel = farM(envM(0xf3e8d6, 0.7)), gold = envM(0xc9a24a, 0.32, { metalness: 0.6 }), glass = envM(0x2e3a52, 0.2, { emissive: 0x18233a, emissiveIntensity: 0.7 }), floorM = envM(0xffffff, 0.75, { map: loadTex('parquet', 3.2, 2.4) }), W = 0.98, Dp = 0.74, H = 0.46, bz = -Dp / 2;
      mesh(new THREE.BoxGeometry(W, 0.012, Dp), floorM, g, 0, -0.006, 0);
      mesh(new THREE.BoxGeometry(W, H, 0.022), panel, g, 0, H / 2, bz + 0.011); mesh(new THREE.BoxGeometry(W + 0.012, 0.02, 0.036), gold, g, 0, H, bz + 0.018); mesh(new THREE.BoxGeometry(W, 0.04, 0.03), panel, g, 0, 0.02, bz + 0.026);
      for (const x of [-0.3, 0.0, 0.3]) { const ws = new THREE.Shape(), ww = 0.072; ws.moveTo(-ww, 0); ws.lineTo(ww, 0); ws.lineTo(ww, 0.21); ws.absarc(0, 0.21, ww, 0, Math.PI, false); ws.closePath(); mesh(new THREE.ExtrudeGeometry(ws, { depth: 0.004, bevelEnabled: false, curveSegments: 18 }), glass, g, x, 0.085, bz + 0.023); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.008, 0.215, 0.012), gold, g, x + sx * ww, 0.192, bz + 0.027); mesh(new THREE.BoxGeometry(0.004, 0.28, 0.006), gold, g, x, 0.226, bz + 0.027); mesh(new THREE.BoxGeometry(2 * ww + 0.02, 0.01, 0.016), gold, g, x, 0.085, bz + 0.03); }
      for (const x of [-0.45, -0.15, 0.15, 0.45]) { const w2 = 0.07; for (const [hh, yy] of [[0.18, 0.3], [0.1, 0.12]]) { for (const sy of [-1, 1]) mesh(new THREE.BoxGeometry(w2, 0.006, 0.006), gold, g, x, yy + (sy * hh) / 2, bz + 0.025); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.006, hh, 0.006), gold, g, x + (sx * w2) / 2, yy, bz + 0.025); } }
      mesh(new THREE.BoxGeometry(0.022, H, Dp), panel, g, -W / 2 + 0.011, H / 2, 0); mesh(new THREE.BoxGeometry(0.036, 0.02, Dp + 0.012), gold, g, -W / 2 + 0.018, H, 0); mesh(new THREE.BoxGeometry(0.03, 0.04, Dp), panel, g, -W / 2 + 0.026, 0.02, 0);
      return g;
    };
    const madeleine3 = () => {          // 玛德莲教堂（巴黎，他的葬礼在这里）：高台基、一圈柱子、正面三角楣
      const g = new THREE.Group(), stone = envM(0xe6dcc6, 0.85, { map: loadTex('wall', 2, 1) }), trim = envM(0xdcd1b8, 0.8), roofM = envM(0x8a8f96, 0.6), dark = envM(0x4a3f36, 0.7), W = 0.62, Dd = 0.34, B = 0.06, Hc = 0.25;
      mesh(new THREE.BoxGeometry(W + 0.06, B, Dd + 0.06), stone, g, 0, B / 2, 0);
      for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(W * 0.62, 0.015, 0.024), stone, g, 0, 0.0075 + i * 0.015, Dd / 2 + 0.03 + 0.072 - i * 0.024);
      mesh(new THREE.BoxGeometry(W - 0.08, Hc, Dd - 0.08), stone, g, 0, B + Hc / 2, 0); mesh(new THREE.BoxGeometry(0.07, 0.15, 0.006), dark, g, 0, B + 0.075, (Dd - 0.08) / 2 + 0.003);
      const cg = new THREE.CylinderGeometry(0.011, 0.012, Hc, 12); for (let i = 0; i < 8; i++) { const x = -W / 2 + 0.03 + (i * (W - 0.06)) / 7; mesh(cg, trim, g, x, B + Hc / 2, Dd / 2 - 0.012); mesh(cg, trim, g, x, B + Hc / 2, -Dd / 2 + 0.012); } for (let i = 1; i < 4; i++) { const z = -Dd / 2 + 0.012 + (i * (Dd - 0.024)) / 4; mesh(cg, trim, g, -W / 2 + 0.03, B + Hc / 2, z); mesh(cg, trim, g, W / 2 - 0.03, B + Hc / 2, z); }
      mesh(new THREE.BoxGeometry(W + 0.02, 0.036, Dd + 0.02), trim, g, 0, B + Hc + 0.018, 0); const r = gableRoof(Dd + 0.03, W + 0.03, 0.085, roofM); r.rotation.y = Math.PI / 2; r.position.y = B + Hc + 0.036; g.add(r);
      const ps = new THREE.Shape(); ps.moveTo(-(W + 0.03) / 2, 0); ps.lineTo((W + 0.03) / 2, 0); ps.lineTo(0, 0.085); ps.closePath(); mesh(new THREE.ExtrudeGeometry(ps, { depth: 0.006, bevelEnabled: false }), trim, g, 0, B + Hc + 0.036, (Dd + 0.03) / 2 - 0.004);
      return g;
    };
    const plaza = () => { const g = new THREE.Group(); mesh(new THREE.BoxGeometry(0.98, 0.012, 0.74), envM(0xffffff, 0.9, { map: loadTex('cobble', 4, 3) }), g, 0, -0.006, 0); return g; };          // 教堂前铺石头的广场（长方形，不再垫圆）
    const tvSet = () => {          // 今天的电视：屏幕上有人在弹三角钢琴
      const screenTex = canvasTex(256, 150, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#dfe7ee'); gr.addColorStop(1, '#aebdca'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = '#20222a'; x.beginPath(); x.moveTo(86, 106); x.lineTo(206, 106); x.quadraticCurveTo(220, 66, 170, 62); x.lineTo(86, 62); x.closePath(); x.fill(); x.fillRect(94, 106, 5, 22); x.fillRect(190, 106, 5, 22); x.beginPath(); x.arc(62, 52, 11, 0, 7); x.fill(); x.fillRect(54, 63, 16, 40); x.fillRect(50, 100, 34, 6); });
      const g = new THREE.Group(), dk = M(0x17171a, 0.4), scr = new THREE.MeshStandardMaterial({ map: screenTex, emissive: 0xffffff, emissiveMap: screenTex, emissiveIntensity: 0.55, roughness: 0.4 });
      mesh(new THREE.BoxGeometry(0.24, 0.145, 0.01), dk, g, 0, 0.13, 0); mesh(new THREE.PlaneGeometry(0.226, 0.13), scr, g, 0, 0.13, 0.0052); mesh(new THREE.BoxGeometry(0.016, 0.05, 0.01), dk, g, 0, 0.035, -0.004); mesh(new THREE.BoxGeometry(0.1, 0.006, 0.06), dk, g, 0, 0.003, -0.004); return g;
    };
    const concertStage = () => {          // 第 2 段：音乐会——大厅的地板、一座木头舞台、后面一幅深红的幕布
      const g = new THREE.Group(), hall = envM(0xcfb08a, 0.8, { map: loadTex('parquet', 3.2, 2.4) }), boards = envM(0xb0835a, 0.7, { map: loadTex('parquet', 2.4, 1) }), side = envM(0x5a3a26, 0.7), gold = envM(0xc9a24a, 0.32, { metalness: 0.6 }), red = envM(0x7a1f26, 0.85, { side: THREE.DoubleSide }), Z0 = -0.37, Z1 = 0.05, SH = 0.045;
      mesh(new THREE.BoxGeometry(0.98, 0.012, 0.74), hall, g, 0, -0.006, 0);
      mesh(new THREE.BoxGeometry(0.98, SH, Z1 - Z0), boards, g, 0, SH / 2, (Z0 + Z1) / 2); mesh(new THREE.BoxGeometry(0.98, SH * 0.8, 0.004), side, g, 0, SH * 0.45, Z1 + 0.002); mesh(new THREE.BoxGeometry(0.98, 0.006, 0.01), gold, g, 0, SH, Z1);
      const cg = new THREE.PlaneGeometry(0.98, 0.5, 96, 1), pa = cg.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i); pa.setZ(i, Math.sin(x * 70) * 0.012 + Math.sin(x * 23) * 0.004); } cg.computeVertexNormals(); mesh(cg, red, g, 0, SH + 0.25, Z0 + 0.02);          // 幕布：一道道褶子
      const vg = new THREE.PlaneGeometry(0.98, 0.07, 96, 1), pv = vg.attributes.position; for (let i = 0; i < pv.count; i++) { const x = pv.getX(i), y = pv.getY(i); pv.setZ(i, Math.sin(x * 40) * 0.006 + 0.01); pv.setY(i, y - (y < 0 ? Math.abs(Math.sin(x * 16)) * 0.025 : 0)); } vg.computeVertexNormals(); mesh(vg, red, g, 0, SH + 0.47, Z0 + 0.035); mesh(new THREE.BoxGeometry(0.98, 0.01, 0.012), gold, g, 0, SH + 0.505, Z0 + 0.03);          // 上面一道垂下来的帷幔
      return g;
    };
    const lessonRoom = () => {          // 第 4 段：白天的琴房——淡色墙、一扇大窗透着天光、右边一截墙
      const g = new THREE.Group(), wallM = farM(envM(0xe4e2d4, 0.85, { map: loadTex('wall', 2, 1) })), trim = envM(0xf4f1e6, 0.8), floorM = envM(0xd8b98e, 0.75, { map: loadTex('parquet', 3.2, 2.4) }), sky = envM(0xcfe2ee, 0.2, { emissive: 0xdff0ff, emissiveIntensity: 0.55 }), W = 0.98, Dp = 0.74, H = 0.46, bz = -Dp / 2;
      mesh(new THREE.BoxGeometry(W, 0.012, Dp), floorM, g, 0, -0.006, 0);
      mesh(new THREE.BoxGeometry(W, H, 0.022), wallM, g, 0, H / 2, bz + 0.011); mesh(new THREE.BoxGeometry(W, 0.03, 0.03), trim, g, 0, 0.015, bz + 0.026); mesh(new THREE.BoxGeometry(W + 0.01, 0.016, 0.03), trim, g, 0, H - 0.008, bz + 0.016);
      const wx = -0.18, ww = 0.34, wh = 0.3, wy = 0.08; mesh(new THREE.BoxGeometry(ww, wh, 0.004), sky, g, wx, wy + wh / 2, bz + 0.024); for (const sx of [-1, 0, 1]) mesh(new THREE.BoxGeometry(0.01, wh + 0.01, 0.014), trim, g, wx + (sx * ww) / 2, wy + wh / 2, bz + 0.028); for (const sy of [0, 0.5, 1]) mesh(new THREE.BoxGeometry(ww + 0.01, 0.01, 0.014), trim, g, wx, wy + sy * wh, bz + 0.028); mesh(new THREE.BoxGeometry(ww + 0.05, 0.014, 0.04), trim, g, wx, wy - 0.004, bz + 0.03);          // 一扇大窗（窗格、窗台）
      mesh(new THREE.BoxGeometry(0.022, H, Dp), wallM, g, W / 2 - 0.011, H / 2, 0); mesh(new THREE.BoxGeometry(0.03, 0.03, Dp), trim, g, W / 2 - 0.026, 0.015, 0);
      const rugT = canvasTex(256, 192, (x, w, h) => { x.fillStyle = '#7d5a4a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c8a77a'; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 2; x.strokeRect(22, 22, w - 44, h - 44); x.fillStyle = 'rgba(200,167,122,0.35)'; x.beginPath(); x.ellipse(w / 2, h / 2, w * 0.22, h * 0.2, 0, 0, 7); x.fill(); });
      mesh(new THREE.BoxGeometry(0.54, 0.003, 0.38), envM(0xffffff, 0.95, { map: rugT }), g, 0.04, 0.0015, -0.02);          // 琴下一块旧地毯，把上课的地方圈出来
      return g;
    };
    const townPiece = (g, s, x, z, ry) => { g.scale.setScalar(s); const w = new THREE.Group(); w.add(g); const P = piece(w, x, z, false); w.rotation.y = ry; return P; };
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), DIR.play);          // 关掉拆开的句子、点开的临时镜头之后：回到读的时候的那个取景
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), DIR.play); };          // 第一次开始读时取一次景；之后七段都是同一个取景，镜头交给读的人，不再自己动（作者：没要求主动掌镜，主体、空间范围、视觉范围要统一）
    // 第 3 段：地图的投影（经度 → x，纬度 → z，北在后、西在左，和第 6 段一个方向）；路沿着他真走过的方向
    const ROAD = [[0.29, -0.08], [0.33, 0.0], [0.35, 0.1], [0.31, 0.19], [0.2, 0.23], [0.08, 0.21], [-0.02, 0.18], [-0.1, 0.17], [-0.17, 0.17]].map(([x, z]) => new V3(x, 0, z));
    const STOP = { village: 0, school: 1, vienna: 3, paris: 8 };
    const MAPC = new V3(0.02, 0, 0.04), FGHOME = new V3(0, 0, 0.07);          // 第 6 段地图撕开的那一点：跳舞的人站在那儿
    const TOWER = new V3(0.39, 0.045, -0.24);
    const buildMore = () => {
      frameBox('stage', -0.02, 0.23, 0.0, 0.8, 0.41, 0.85, TH); frameBox('stageC', -0.02, 0.21, 0.09, 0.8, 0.45, 1.03, TH);          // 七段共用的取景：整个小剧场是主体，书在它四周
      // 第 1、2 段：舒曼和两位绅士（礼帽能摘下来）
      SX.gents = [figure('nobleMan', 0.35, { coat: 0x2a1f19, hair: 0x1e1814 }), figure('nobleMan', 0.34, { coat: 0x181c27, hair: 0x6a5e50 }), figure('nobleMan', 0.335, { coat: 0x1c241c, hair: 0x3a2e22 })]; SX.sp = { lean: 0, talk: 0, wow: 0 }; SX.spTo = { lean: 0, talk: 0, wow: 0 };
      SX.gentHome = [new V3(0.0, 0, -0.27), new V3(0.15, 0, -0.25), new V3(0.26, 0, -0.2)]; SX.gentFrom = [new V3(0.36, 0, -0.27), new V3(0.37, 0, -0.25), new V3(0.37, 0, -0.2)];
      SX.gents.forEach((P, i) => {
        const hm = M(0x161414, 0.5); P.mats.push(hm); const H = P.H;
        const hat = (P.topHat = joint(P.head, 0, 0.046 * H, -0.004 * H)); mesh(new THREE.CylinderGeometry(0.031 * H, 0.033 * H, 0.075 * H, 18), hm, hat, 0, 0.038 * H, 0); mesh(new THREE.CylinderGeometry(0.056 * H, 0.056 * H, 0.006 * H, 22), hm, hat, 0, 0.003 * H, 0);
        P.root.position.copy(SX.gentFrom[i]); P.root.visible = false; TH.add(P.root); ACT.bal.mats.push(...P.mats);
      });
      SX.score = sheet(SX.gents[0].spine, 0, 0.2 * 0.35, 0.09 * 0.35); SX.score.rotation.x = -1.05; SX.score.visible = false;
      SX.flySheet = sheet(TH, 0, 0, 0); SX.flySheet.visible = false;
      SX.room = piece(salonRoom(), 0, 0, false); SX.stage2 = piece(concertStage(), 0, 0, false); SX.room4 = piece(lessonRoom(), 0, 0, false);
      SX.plaza = piece(plaza(), 0, 0, false); SX.church = townPiece(madeleine3(), 0.82, 0.02, -0.27, 0); SX.school7 = townPiece(townSchool(), 0.5, 0.04, -0.27, 0); SX.tv = townPiece(tvSet(), 1, -0.33, -0.17, 0.5);
      SX.mourners = []; const tones = [0x5b7aa6, 0xb8a68c, 0x6e7f5a, 0x9a4a4a, 0x4a5a6e, 0xc9b48a, 0x7a5a8a, 0x5e8a8a, 0xa86a4a, 0x8a8f96, 0x3e5f7a, 0xb07a6a];          // 今天的颜色：牛仔蓝、米色、橄榄绿、酒红……不用糖果色
      for (let i = 0; i < 12; i++) {          // 送葬的人：一身黑（男人戴高礼帽）；Today 同一群人的衣服有了颜色
        const man = i % 3 !== 1, black = man ? 0x1d1d22 : 0x24212a, P = figure(man ? 'nobleMan' : 'nobleWoman', man ? 0.33 + (i % 4) * 0.006 : 0.31, man ? { coat: black, hair: [0x2e231a, 0x5a4636, 0x7a6c5a, 0x3a2c22][i % 4] } : { gown: black, hair: [0x4a3020, 0x6a4428, 0x2a1e16][i % 3] });
        P.black = new THREE.Color(black); P.bright = new THREE.Color(tones[i]); P.clothes = P.mats.filter((m) => m.userData.base.getHex() === P.black.getHex());
        if (man) { const hm = M(0x161414, 0.5); P.mats.push(hm); const H = P.H, hat = (P.topHat = joint(P.head, 0, 0.046 * H, -0.004 * H)); mesh(new THREE.CylinderGeometry(0.031 * H, 0.033 * H, 0.075 * H, 18), hm, hat, 0, 0.038 * H, 0); mesh(new THREE.CylinderGeometry(0.056 * H, 0.056 * H, 0.006 * H, 22), hm, hat, 0, 0.003 * H, 0); }
        const r = Math.floor(i / 4), c = i % 4; P.to = new V3(0.04 + c * 0.12 + (r % 2) * 0.05, 0, 0.03 + r * 0.085); P.from = new V3(0.44, 0, P.to.z);
        P.root.position.copy(P.from); P.root.visible = false; TH.add(P.root); ACT.bal.mats.push(...P.mats); SX.mourners.push(P);
      }
      SX.crowdG = joint(TH, 0.24, 0, 0.12); pickBox('bal', SX.crowdG, 0.5, 0.36, 0.3, 0, 0.17, 0); SX.crowdG.visible = false;
      SX.child = figure('folkWoman', 0.21, { hair: 0x6a4428 }); SX.elder = figure('nobleMan', 0.31, { coat: 0x5a4e44, hair: 0xe2ded6 });
      [[SX.child, -0.02, 0.31], [SX.elder, 0.09, 0.3]].forEach(([P, x, z]) => { P.root.position.set(x, 0, z); P.root.visible = false; TH.add(P.root); ACT.bal.mats.push(...P.mats); }); SX.elder.spine.rotation.x = 0.16;
      SX.gentG = joint(TH, 0.12, 0, 0.09); pickBox('bal', SX.gentG, 0.36, 0.42, 0.36, 0, 0.2, 0); SX.gentG.visible = false;
      // 第 2 段：台口一排 30 支蜡烛（从左往右一支支点亮）
      const waxM = M(0xf3ead2, 0.7), dishM = M(0xb8923e, 0.35, { metalness: 0.6 }), flameM = new THREE.MeshBasicMaterial({ color: 0xffcf7a, transparent: true, opacity: 0, toneMapped: false });
      SX.flames = []; SX.candleG = joint(TH, 0, 0, 0); SX.candleG.visible = false;
      for (let i = 0; i < 30; i++) { const g = joint(SX.candleG, -0.45 + (0.9 * i) / 29, 0.045, 0.03);          // 台口一排 30 支（从左往右）
        mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.003, 14), dishM, g, 0, 0.0015, 0); mesh(new THREE.CylinderGeometry(0.0072, 0.0078, 0.046, 10), waxM, g, 0, 0.026, 0); const f = new THREE.Mesh(new THREE.SphereGeometry(0.0078, 12, 8), flameM.clone()); f.scale.set(1, 1.9, 1); f.position.y = 0.0565; f.raycast = () => {}; f.userData.noFrame = true; g.add(f); SX.flames.push(f); }
      SX.footLight = new THREE.PointLight(0xffc27a, 0, 0.7, 2); SX.footLight.position.set(0, 0.12, 0.14); TH.add(SX.footLight);
      // 第 2 段：两百多页谱（一页页从琴里飞出来，绕成一座塔）
      SX.spiN = 212; SX.spiG = joint(TH, TOWER.x, TOWER.y, TOWER.z); SX.spiG.visible = false;
      SX.spiIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.046, 0.0011, 0.06), scoreM, SX.spiN); SX.spiIM.castShadow = true; SX.spiIM.raycast = () => {}; SX.spiIM.userData.noFrame = true; SX.spiIM.frustumCulled = false; SX.spiG.add(SX.spiIM);
      ACT.chopin.mats.push(scoreM);
      // 第 3 段：五线谱纸铺的路（铺在老地图上）
      SX.pathC = new THREE.CatmullRomCurve3(ROAD); { const L = SX.pathC.getLengths(320); SX.stopU = {}; for (const k in STOP) SX.stopU[k] = L[Math.round((320 * STOP[k]) / (ROAD.length - 1))] / L[320]; }
      { const N = 160, half = 0.019, pos = [], uv = [], idx = [];
        for (let i = 0; i <= N; i++) { const u = i / N, p = SX.pathC.getPointAt(u), tg = SX.pathC.getTangentAt(u), l = Math.hypot(tg.x, tg.z) || 1, nx = -tg.z / l, nz = tg.x / l; pos.push(p.x + nx * half, 0.0042, p.z + nz * half, p.x - nx * half, 0.0042, p.z - nz * half); uv.push(u * 18, 0, u * 18, 1); }
        for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
        const roadTex = canvasTex(256, 64, (x, w, h) => { x.fillStyle = '#f8f2e2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,56,40,0.6)'; x.lineWidth = 1.6; for (let l = 0; l < 5; l++) { const y = 14 + l * 9; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } x.fillStyle = 'rgba(52,40,28,0.8)'; for (let i = 0; i < 5; i++) { const y = 14 + ((i * 3) % 5) * 9; x.beginPath(); x.ellipse(24 + i * 50, y, 5, 3.6, -0.4, 0, 7); x.fill(); x.fillRect(28 + i * 50, y - 22, 1.6, 22); } x.strokeStyle = 'rgba(120,96,64,0.6)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 1); x.lineTo(w, 1); x.moveTo(0, h - 1); x.lineTo(w, h - 1); x.stroke(); }, [1, 1]);
        SX.road = new THREE.Mesh(g, M(0xffffff, 0.9, { map: roadTex, side: THREE.DoubleSide })); SX.road.receiveShadow = true; SX.road.raycast = () => {}; SX.road.userData.noFrame = true; SX.road.userData.noOutline = true; SX.road.visible = false; TH.add(SX.road); SX.roadN = N; }
      SX.kid = figure('chopin', 0.27, { hair: 0x6a4428 }); SX.kid.root.visible = false; TH.add(SX.kid.root); ACT.chopin.mats.push(...SX.kid.mats); pickBox('chopin', SX.kid.root, 0.14, 0.3, 0.14, 0, 0.15, 0);
      SX.teacher = figure('nobleMan', 0.24, { coat: 0x4a3a2a, hair: 0xd2ccc2 }); SX.teacher.root.visible = false; TH.add(SX.teacher.root); ACT.bal.mats.push(...SX.teacher.mats);
      SX.lamp = new THREE.PointLight(0xffc27a, 0, 0.4, 2); TH.add(SX.lamp);          // 巴黎的窗里亮起来的光
      // 第 4 段：站起来的肖邦、坐下的学生、今天的两位乐手（一身黑：小提琴手、拿着谱的歌手）
      SX.chopinUp = figure('chopin', 0.36, { hair: 0x6a4428 }); SX.chopinUp.root.visible = false; TH.add(SX.chopinUp.root); ACT.chopin.mats.push(...SX.chopinUp.mats);
      SX.student = figure('nobleWoman', 0.31, { gown: 0x6f8fa6, hair: 0x5a3b22 }); SX.student.root.visible = false; OBJ.pg.add(SX.student.root); ACT.bal.mats.push(...SX.student.mats);
      SX.student.root.position.copy(OBJ.chopin.root.position); SX.student.root.position.y += (0.36 - 0.31) * 0.5; SX.student.root.position.z -= 0.035; SX.student.root.rotation.y = Math.PI; SX.student.spine.rotation.x = 0.12;          // 坐得靠前一点、身子微微前倾（琴凳贴着墙，坐直会让背穿进墙里）
      SX.student.thigh.forEach((t) => { t.rotation.x = -1.5; }); SX.student.shin.forEach((s) => { s.rotation.x = 1.45; }); SX.student.sh.forEach((j) => { j.rotation.x = -0.95; }); SX.student.el.forEach((j) => { j.rotation.x = -0.75; }); if (SX.student.skirt) SX.student.skirt.scale.set(0.8, 0.3, 0.55);
      pickBox('bal', SX.student.root, 0.12, 0.3, 0.14, 0, 0.15, 0);
      SX.violinist = figure('nobleMan', 0.33, { coat: 0x1c1c22, hair: 0x2a1e16 }); SX.violinist.violin = violin(0.33, SX.violinist.mats); SX.violinist.spine.add(SX.violinist.violin); SX.violinist.bow = bowStick(0.33, SX.violinist.mats); SX.violinist.spine.add(SX.violinist.bow);
      SX.singer = figure('nobleWoman', 0.3, { gown: 0x24242a, hair: 0x6a4428 }); { const sc = sheet(SX.singer.spine, 0, 0.2 * 0.3, 0.13 * 0.3); sc.rotation.x = -1.1; }
      SX.today = [SX.violinist, SX.singer]; [[SX.violinist, -0.3, 0.12, 0.6], [SX.singer, -0.16, 0.2, 0.4]].forEach(([P, x, z, ry]) => { P.root.position.set(x, 0, z); P.root.rotation.y = ry; P.root.visible = false; TH.add(P.root); ACT.bal.mats.push(...P.mats); });
      SX.todayG = joint(TH, -0.23, 0, 0.16); pickBox('bal', SX.todayG, 0.3, 0.34, 0.2, 0, 0.17, 0); SX.todayG.visible = false;
      SX.soul = new THREE.Mesh(new THREE.SphereGeometry(0.013, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd08a, transparent: true, opacity: 0, toneMapped: false })); SX.soul.raycast = () => {}; SX.soul.userData.noFrame = true; TH.add(SX.soul);
      SX.inLight = new THREE.PointLight(0xffc27a, 0, 0.35, 2); TH.add(SX.inLight);          // 琴肚子里亮起来的暖光
      // 第 6 段：一张波兰的纸地图（大致的轮廓，墨线国境、维斯瓦河、华沙一颗星），撕成三块
      const OUT = [[0.02, 0.27], [0.1, 0.35], [0.24, 0.42], [0.38, 0.46], [0.46, 0.47], [0.5, 0.43], [0.62, 0.41], [0.78, 0.41], [0.86, 0.46], [0.9, 0.34], [0.95, 0.18], [0.99, 0.02], [0.97, -0.12], [0.94, -0.26], [0.97, -0.42], [0.86, -0.43], [0.72, -0.39], [0.58, -0.46], [0.48, -0.38], [0.36, -0.36], [0.26, -0.3], [0.14, -0.25], [0.07, -0.18], [0.05, -0.04], [0.07, 0.1], [0.02, 0.2]];
      const MAPW = 0.46, CN = [0.5, -0.05], B = [6, 13, 20];          // 三块：西边和北边、东边（华沙在这一块）、南边
      const jag = (a, b, seed) => { const out = [], n = 7, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); for (let i = 1; i < n; i++) { const t = i / n, s = (Math.sin(seed * 3.1 + i * 2.3) * 0.6 + Math.sin(seed * 1.7 + i * 5.9) * 0.4) * 0.016; out.push([a[0] + dx * t - (dy / l) * s, a[1] + dy * t + (dx / l) * s]); } return out; };          // 撕开的边：歪歪扭扭，两块共用同一条
      const cut = B.map((bi, k) => jag(OUT[bi], CN, k + 1)), seg = (i0, i1) => { const r = []; for (let i = i0; ; i = (i + 1) % OUT.length) { r.push(OUT[i]); if (i === i1) break; } return r; };
      const parts = [[...seg(B[2], B[0]), ...cut[0], CN, ...[...cut[2]].reverse()], [...seg(B[0], B[1]), ...cut[1], CN, ...[...cut[0]].reverse()], [...seg(B[1], B[2]), ...cut[2], CN, ...[...cut[1]].reverse()]];
      const mapTex = canvasTex(1024, 1024, (x, w, h) => {
        const T = ([px, py]) => [w / 2 + ((px - 0.5) * w) / 1.08, h / 2 - (py * w) / 1.08], path = (pts, close) => { x.beginPath(); pts.forEach((p, i) => { const [a, b] = T(p); if (i) x.lineTo(a, b); else x.moveTo(a, b); }); if (close) x.closePath(); };
        const gr = x.createRadialGradient(w / 2, h / 2, w * 0.1, w / 2, h / 2, w * 0.62); gr.addColorStop(0, '#f0dfb6'); gr.addColorStop(1, '#d9bf8a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);          // 老地图的纸：中间浅、边上黄
        for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${110 + ((i * 37) % 50)},${80 + ((i * 53) % 40)},40,${0.03 + ((i * 17) % 10) * 0.006})`; x.fillRect((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 3), 1 + ((i >> 2) % 2)); }
        path(OUT, true); x.save(); x.clip(); x.strokeStyle = 'rgba(196,72,58,0.55)'; x.lineWidth = 30; path(OUT, true); x.stroke(); x.restore();          // 国境里面一圈淡红的水彩边（老地图给国家上色的画法）
        x.strokeStyle = 'rgba(64,104,150,0.85)'; x.lineWidth = 5; x.lineJoin = 'round'; x.lineCap = 'round'; path([[0.49, -0.37], [0.58, -0.3], [0.76, -0.2], [0.74, -0.05], [0.69, 0.05], [0.55, 0.15], [0.45, 0.18], [0.43, 0.3], [0.45, 0.4]]); x.stroke();          // 维斯瓦河：从南边的山里流出来，经过华沙，流进北边的海
        x.lineWidth = 3; path([[0.2, -0.24], [0.24, -0.1], [0.18, 0.05], [0.1, 0.15], [0.06, 0.27]]); x.stroke();          // 奥得河
        const [sx, sy] = T([0.69, 0.05]); x.fillStyle = '#8a2a1e'; x.font = 'bold 54px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('★', sx, sy);
        x.strokeStyle = 'rgba(58,40,26,0.95)'; x.lineWidth = 7; path(OUT, true); x.stroke();
      });
      SX.mapP = []; const edgeM = M(0xf2e6c8, 0.9), tints = [0x9fb4d6, 0xa9c79a, 0xe3c56e];          // 被拉开时各染上一种别国的颜色（老地图上常用的蓝、绿、黄）
      SX.mapG = joint(TH, 0.02, 0.0012, 0.0); SX.mapG.visible = false;
      const dirs = [new V3(-0.085, 0, 0.03), new V3(0.08, 0, -0.03), new V3(0.0, 0, 0.085)];
      for (let k = 0; k < 3; k++) {
        const sh = new THREE.Shape(); parts[k].forEach(([px, py], i) => { const a = (px - 0.5) * MAPW, b = py * MAPW; if (i) sh.lineTo(a, b); else sh.moveTo(a, b); }); sh.closePath();
        const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.0024, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
        const pa = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < pa.count; i++) uv.setXY(i, pa.getX(i) / (MAPW * 1.08) + 0.5, -pa.getZ(i) / (MAPW * 1.08) + 0.5);
        const mm = M(0xffffff, 0.85, { map: mapTex, emissive: 0xffc060, emissiveIntensity: 0 }); ACT.folk.mats.push(mm);
        const g = joint(SX.mapG, 0, 0, 0); mesh(geo, [mm, edgeM], g, 0, 0, 0); SX.mapP.push({ g, dir: dirs[k], m: mm, tint: new THREE.Color(tints[k]) });
      }
      SX.all = [...SX.gents, SX.kid, SX.teacher, SX.chopinUp, SX.student, ...SX.today, ...SX.mourners, SX.child, SX.elder];
      { const N = 168, bodyG = new THREE.CylinderGeometry(0.009, 0.024, 0.15, 8), headG = new THREE.SphereGeometry(0.014, 10, 8), cloth = M(0x1c1c22, 0.85), skin = M(0xdcc1a4, 0.7); cloth.userData.inkFg = skin.userData.inkFg = true;
        SX.qBody = new THREE.InstancedMesh(bodyG, cloth, N); SX.qHead = new THREE.InstancedMesh(headG, skin, N); for (const q of [SX.qBody, SX.qHead]) { q.frustumCulled = false; q.userData.noFrame = true; q.raycast = () => {}; q.visible = false; TH.add(q); }
        SX.qA = new V3(0.5, 0, 0.22); SX.qB = new V3(1.7, 0, -0.85); SX.qN = N; SX.qJ = Array.from({ length: N }, (_, i) => [((i % 3) - 1) * 0.034 + Math.sin(i * 7.1) * 0.008, Math.sin(i * 3.7) * 0.012, 0.9 + ((i * 37) % 10) * 0.02]); SX.qK = 0; SX.qTo = 0; SX.qOff = 0; }          // 第 7 段：从远处一直走来的人流（成千上万人）
      { SX.flowers = new THREE.Group(); SX.flowers.position.set(-0.07, 0, -0.04); SX.flowers.scale.setScalar(1.8); TH.add(SX.flowers); const wh = M(0xf3efe6, 0.8), gr = M(0x4f6b44, 0.8); for (let i = 0; i < 11; i++) { const g = new THREE.Group(), x = -0.05 + (i * 0.01) + Math.sin(i * 5.3) * 0.006, z = Math.sin(i * 2.3) * 0.02; g.position.set(x, 0, z); g.rotation.set(-1.25, Math.sin(i * 4.1) * 0.6, 0); mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.05, 5), gr, g, 0, 0.025, 0); for (let k = 0; k < 3; k++) mesh(new THREE.SphereGeometry(0.009, 8, 6), wh, g, Math.sin(k * 2.1) * 0.008, 0.05 + k * 0.004, Math.cos(k * 2.1) * 0.008); SX.flowers.add(g); } SX.flowers.visible = false; SX.flK = 0; SX.flTo = 0; }          // 教堂台阶前放着一束束白花
      { const N = 260, pos = new Float32Array(N * 6); SX.rainB = []; for (let i = 0; i < N; i++) SX.rainB.push([-0.46 + Math.random() * 0.92, Math.random() * 0.55, -0.34 + Math.random() * 0.6]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); SX.rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xc9d2dc, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); SX.rain.frustumCulled = false; SX.rain.userData.noFrame = true; SX.rain.raycast = () => {}; SX.rain.renderOrder = 23; SX.rain.visible = false; TH.add(SX.rain); SX.rainK = 0; }          // 第 7 段：送葬时下着细雨
      // 表情的底子：弹琴的人专注、合眼；送葬的人难过；一老一小在笑；村里跳舞的人开心；看不起民间音乐的贵族一脸傲气
      setFace(OBJ.chopin, 'focus'); setFace(SX.student, 'focus'); setFace(SX.violinist, 'focus'); setFace(SX.singer, 'sing'); setFace(SX.chopinUp, 'smile'); setFace(SX.teacher, 'smile');
      SX.mourners.forEach((P) => setFace(P, 'sad')); setFace(SX.child, 'smile'); setFace(SX.elder, 'smile');
      for (const P of [OBJ.fiddler, OBJ.man, OBJ.woman]) setFace(P, 'joy'); OBJ.nobles.forEach((P) => setFace(P, 'proud'));
      // 空气：光里的浮尘、舞台的光柱、窗下的一块光、广场上的薄雾
      const soft = canvasTex(64, 64, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
      { const N = 150, pos = new Float32Array(N * 3); SX.dustB = []; for (let i = 0; i < N; i++) { const b = [-0.42 + Math.random() * 0.84, 0.04 + Math.random() * 0.4, -0.3 + Math.random() * 0.5, Math.random() * 6.3]; SX.dustB.push(b); pos.set(b.slice(0, 3), i * 3); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        SX.dust = new THREE.Points(g, new THREE.PointsMaterial({ map: soft, size: 0.007, color: 0xfff1d0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
        SX.dust.userData.noFrame = true; SX.dust.raycast = () => {}; SX.dust.frustumCulled = false; SX.dust.renderOrder = 20; TH.add(SX.dust); SX.dustK = 0; }
      const fade = (a, b) => canvasTex(16, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, `rgba(255,255,255,${b})`); x.fillStyle = g; x.fillRect(0, 0, w, h); });
      const glow = (map, col, op) => { const m = new THREE.MeshBasicMaterial({ map, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }); m.userData.glowOp = op; return m; };
      { const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.2, 0.62, 40, 1, true), glow(fade(0.05, 0.5), 0xffe2a8, 0.16)); cone.position.set(-0.05, 0.045 + 0.31, -0.17); cone.userData.noFrame = true; cone.userData.noOutline = true; cone.raycast = () => {}; cone.renderOrder = 21; SX.stage2.g.add(cone); }          // 第 2 段：一束光从上面打到琴上
      { const pool = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.26), glow(canvasTex(128, 96, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.55); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(w / 2 - 2, 0, 4, h); x.fillRect(0, h / 2 - 2, w, 4); }), 0xfff3d6, 0.32)); pool.rotation.x = -Math.PI / 2; pool.position.set(-0.12, 0.004, -0.08); pool.userData.noOutline = true; pool.raycast = () => {}; pool.renderOrder = 3; SX.room4.g.add(pool);          // 第 4 段：窗下地上一块光（窗格的影子）
        const shaft = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.42), glow(fade(0.35, 0.0), 0xfff6e0, 0.13)); shaft.position.set(-0.16, 0.2, -0.24); shaft.rotation.x = -0.62; shaft.userData.noFrame = true; shaft.userData.noOutline = true; shaft.raycast = () => {}; shaft.renderOrder = 21; SX.room4.g.add(shaft); }          // 从窗口斜着落下来的一道光
      SX.mist = []; for (let i = 0; i < 6; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: 0xd9dfe8, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); sp.scale.set(0.42, 0.12, 1); sp.position.set(-0.4 + i * 0.16, 0.05 + (i % 2) * 0.03, -0.15 + (i % 3) * 0.14); sp.userData.noFrame = true; sp.raycast = () => {}; sp.renderOrder = 22; sp.visible = false; TH.add(sp); SX.mist.push({ sp, x0: sp.position.x, ph: i * 1.7 }); } SX.mistK = 0; SX.mistTo = 0;          // 第 7 段：广场上一层薄雾
    };
    const parchTex = () => canvasTex(1024, 1024, (x, w, h) => {          // 第 3 段的老地图：1830 年代从巴黎到华沙这一片（海岸线、河流、阿尔卑斯山；北在后）
      const P = ([px, pz]) => [(px + 0.5) * w, (pz + 0.5) * h], line = (pts, close) => { x.beginPath(); pts.forEach((p, i) => { const [a, b] = P(p); if (i) x.lineTo(a, b); else x.moveTo(a, b); }); if (close) x.closePath(); };
      const rim = [], ed = (k) => Math.sin(k * 7.3) * 0.003 + Math.sin(k * 19.1) * 0.0018; for (let i = 0; i <= 40; i++) rim.push([-0.49 + (0.98 * i) / 40, -0.37 + ed(i)]); for (let i = 1; i <= 30; i++) rim.push([0.49 + ed(i + 50), -0.37 + (0.74 * i) / 30]); for (let i = 1; i <= 40; i++) rim.push([0.49 - (0.98 * i) / 40, 0.37 + ed(i + 90)]); for (let i = 1; i < 30; i++) rim.push([-0.49 + ed(i + 140), 0.37 - (0.74 * i) / 30]);          // 一张长方形的老地图，四边是毛边
      line(rim, true); x.save(); x.clip();
      const gr = x.createRadialGradient(w / 2, h / 2, w * 0.08, w / 2, h / 2, w * 0.48); gr.addColorStop(0, '#f1e1bb'); gr.addColorStop(0.8, '#e6cf9c'); gr.addColorStop(1, '#c9a66a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${110 + ((i * 37) % 50)},${80 + ((i * 53) % 40)},40,${0.025 + ((i * 17) % 10) * 0.005})`; x.fillRect((i * 97.31) % w, (i * 61.73) % h, 1 + (i % 3), 1 + ((i >> 2) % 2)); }
      const coast = [[-0.5, -0.02], [-0.38, -0.027], [-0.359, -0.033], [-0.34, -0.042], [-0.286, -0.096], [-0.268, -0.149], [-0.2, -0.179], [-0.174, -0.176], [-0.116, -0.205], [-0.12, -0.3], [-0.135, -0.364], [-0.042, -0.437], [-0.046, -0.364], [-0.066, -0.3], [-0.06, -0.232], [-0.031, -0.209], [0.015, -0.223], [0.066, -0.249], [0.097, -0.206], [0.15, -0.223], [0.226, -0.259], [0.268, -0.237], [0.32, -0.267], [0.363, -0.316], [0.42, -0.38], [0.5, -0.42]];
      line([...coast, [0.5, -0.5], [-0.5, -0.5]], true); x.fillStyle = 'rgba(120,150,170,0.22)'; x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(70,96,120,0.28)'; x.lineWidth = 1.6; for (let y = 0; y < h * 0.5; y += 9) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } x.restore();          // 海：一层淡蓝，横排线
      x.strokeStyle = 'rgba(64,46,30,0.8)'; x.lineWidth = 3; x.lineJoin = 'round'; line(coast); x.stroke();
      x.strokeStyle = 'rgba(64,100,140,0.6)'; x.lineWidth = 2.2; x.lineCap = 'round';
      for (const r of [[[-0.135, 0.152], [-0.066, 0.127], [0.015, 0.091], [0.066, 0.115], [0.1, 0.134], [0.18, 0.139], [0.208, 0.143], [0.25, 0.17], [0.284, 0.182], [0.3, 0.26], [0.32, 0.33]], [[0.282, 0.055], [0.318, 0.027], [0.388, -0.011], [0.372, -0.06], [0.359, -0.105], [0.309, -0.124], [0.266, -0.152], [0.268, -0.234]], [[-0.158, 0.178], [-0.152, 0.117], [-0.132, 0.03], [-0.183, -0.027], [-0.191, -0.056], [-0.286, -0.085]], [[-0.33, 0.13], [-0.361, 0.0995], [-0.4, 0.075], [-0.448, 0.061]], [[0.077, -0.033], [0.03, -0.06], [-0.004, -0.097], [-0.066, -0.185], [-0.116, -0.205]], [[0.243, 0.036], [0.205, -0.036], [0.16, -0.07], [0.11, -0.112], [0.11, -0.178], [0.097, -0.206]]]) { line(r); x.stroke(); }          // 多瑙河、维斯瓦河、莱茵河、塞纳河、易北河、奥得河
      x.strokeStyle = 'rgba(84,62,40,0.42)'; x.lineWidth = 1.6; const alps = [[-0.22, 0.3], [-0.162, 0.243], [-0.066, 0.225], [0.031, 0.212], [0.108, 0.194], [0.166, 0.176]];
      for (let i = 0; i < alps.length - 1; i++) for (let k = 0; k < 6; k++) { const q = k / 6, [ax, az] = alps[i], [bx, bz] = alps[i + 1], cx = ax + (bx - ax) * q, cz = az + (bz - az) * q + ((i * 6 + k) % 2) * 0.018, [px, py] = P([cx, cz]), s = 7 + ((i * 6 + k) % 3) * 2; x.beginPath(); x.moveTo(px - s, py + s * 0.6); x.lineTo(px, py - s * 0.6); x.lineTo(px + s, py + s * 0.6); x.stroke(); x.beginPath(); x.moveTo(px, py - s * 0.6); x.lineTo(px + s * 0.35, py + s * 0.6); x.stroke(); }          // 阿尔卑斯山：一排排小山的记号
      { const [cx, cy] = P([0.34, 0.32]), r = 46; x.strokeStyle = 'rgba(80,58,38,0.7)'; x.fillStyle = 'rgba(80,58,38,0.55)'; x.lineWidth = 1.6; x.beginPath(); x.arc(cx, cy, r * 0.62, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 - Math.PI / 2, L = i === 0 ? r * 1.25 : i % 2 ? r * 0.55 : r, b = a + Math.PI / 2; x.beginPath(); x.moveTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.lineTo(cx + Math.cos(b) * 6, cy + Math.sin(b) * 6); x.lineTo(cx - Math.cos(b) * 6, cy - Math.sin(b) * 6); x.closePath(); x.fill(); } }          // 指北的罗盘：最长的那一角指北
      x.restore(); x.strokeStyle = 'rgba(120,86,44,0.55)'; x.lineWidth = 3; line(rim, true); x.stroke();
    });
    const ensurePaper = () => {          // 纸做的东西第一次要用时才做（打开活页时不多花力气）
      if (SX.townV) return;
      SX.townV = townPiece(townVillage(), 0.46, 0.27, -0.21, -0.12); SX.school = townPiece(townSchool(), 0.52, 0.4, -0.05, -1.1); SX.vienna = townPiece(townVienna(), 0.62, 0.15, 0.1, 0.05); SX.paris = townPiece(townParis(), 0.68, -0.24, -0.02, 0.22);
      pickBox('folk', SX.townV.g, 0.28, 0.1, 0.1, 0, 0.05, 0); pickBox('bal', SX.paris.g, 0.26, 0.2, 0.08, 0, 0.1, 0);
      SX.parch = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: parchTex(), alphaTest: 0.5, roughness: 0.92 })); SX.parch.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: SX.parch.material.map, alphaTest: 0.5 }); SX.parch.material.userData.base = new THREE.Color(1, 1, 1); ENV.push(SX.parch.material);
      SX.parch.rotation.x = -Math.PI / 2; SX.parch.position.y = 0.0028; SX.parch.renderOrder = 1; SX.parch.receiveShadow = true; SX.parch.castShadow = true; SX.parch.raycast = () => {}; SX.parch.userData.noFrame = true; SX.parch.userData.noOutline = true; SX.parch.visible = false; SX.parchK = 0; SX.parchTo = 0; TH.add(SX.parch);
      if (STY.ws) STY.ws.apply(TH);          // 新做的模型也跟着风格开关（手绘时一样上墨线、平涂）
    };
    const sxReset = () => {          // 从头读（第一次打开、重读这一段）：这几段的东西都收起来
      for (const P of SX.all) { P.root.visible = false; P.root.scale.setScalar(1); P.sxPop = null; P.sxWalk = null; P.sxYaw = null; }
      for (const P of SX.mourners) { P.root.position.copy(P.from); for (const m of P.clothes) m.userData.base.copy(P.black); } SX.colorK = SX.colorTo = 0; SX.crowdG.visible = false;
      SX.gents.forEach((P) => setFace(P, 'neutral')); SX.mourners.forEach((P) => setFace(P, 'sad')); SX.mistTo = 0; Object.assign(SX.sp, { lean: 0, talk: 0, wow: 0 }); Object.assign(SX.spTo, { lean: 0, talk: 0, wow: 0 });
      SX.pops.clear(); SX.walks.length = 0; SX.hideAfter = null; SX.p5reset = false; SX.liftBy = null;
      SX.gents.forEach((P, i) => { P.root.position.copy(SX.gentFrom[i]); });
      Object.assign(SX, { fly: null, litN: 0, litTo: 0, spiK: 0, spiTo: 0, hatK: 0, hatTo: 0, clapK: 0, clapTo: 0, soulT: -1, sway: 0, swayTo: 0, apart: 0, apartTo: 0, mapK: 0, mapTo: 0, mapGlow: 0, mapGlowTo: 0, parisGlow: 0, parisGlowTo: 0, grow: 1, growTo: 1, roadK: 0, roadTo: 0, kidWalk: null, lid: 0, lidTo: 0, march: 0, marchTo: 0, glowIn: 0, glowInTo: 0, fgTo: null, pianoMove: null });
      SX.score.visible = false; SX.flySheet.visible = false; SX.candleG.visible = false; SX.spiG.visible = false; SX.flames.forEach((f) => { f.material.opacity = 0; }); SX.footLight.intensity = 0; SX.inLight.intensity = 0;
      SX.road.visible = false; SX.mapG.visible = false; SX.soul.material.opacity = 0; SX.gentG.visible = false; SX.todayG.visible = false; SX.lamp.intensity = 0;
      if (SX.townV) { SX.parch.visible = false; SX.parchK = SX.parchTo = 0; SX.parchHold = 0; SX.parch.position.y = 0.0028; }
      if (OBJ.pLid) { OBJ.pLid.rotation.z = 0.62; OBJ.pProp.visible = true; }
    };
    const KEEP = { p1: ['piano'], p2: ['piano'], p3: [], p4: ['piano'], p5: [], p6: ['piano', 'folk'], p7: ['piano'] };
    const sceneTo = (key) => {          // 换段：世界不清空——上一段用不着的沉回书里、淡出去，这一段要的留着
      const keep = new Set(KEEP[key] || []), pk = new Set([...(keep.has('salon') ? [OBJ.salon] : []), ...(keep.has('piano') ? [OBJ.piano] : [])]);
      PIECES.forEach((P, i) => { if (!pk.has(P) && P.to > 0) sink(P, (i % 5) * 0.05); });
      if (!keep.has('salon')) { OBJ.chandTo = 0; G.floorTo = 0; }
      const fk = new Set([OBJ.chopin, ...(keep.has('gents') ? SX.gents : []), ...(keep.has('folk') ? [OBJ.fiddler, OBJ.man, OBJ.woman] : [])]);
      if (IS5(key)) SX.p5reset = true;
      if (false) { for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) { F.root.visible = false; F.root.scale.setScalar(0.001); if (F.pop) F.pop.t = -1; F.walk = null; F.sxPop = null; } OBJ.fiddler.root.position.set(-0.5, 0, 0.05); OBJ.couple.position.set(0.46, 0, 0.1); OBJ.cpIn = -1; OBJ.nobles.forEach((P) => { P.stepT = -1; P.root.position.set(P.root.position.x, P.baseY, 0.06); }); OBJ.FG.position.set(FGHOME.x, OBJ.FG.position.y, FGHOME.z); }
      { let n = 0; for (const F of [...OBJ.all, OBJ.altA, OBJ.altB, ...SX.all]) if (!fk.has(F)) { if (F.root.visible) popOut(F, Math.min(0.3, 0.035 * n++)); else popOut(F); } }          // 人一个接一个退场，不是一下子全没了
      SX.hideAfter = [...(keep.has('gents') ? [] : [SX.gentG]), SX.todayG, SX.crowdG];
      SX.mapHold = SX.mapG.visible && SX.mapTo > 0 ? 0.001 : 0; Object.assign(SX, { litTo: 0, spiTo: 0, hatTo: 0, clapTo: 0, swayTo: 0, mapTo: SX.mapHold ? SX.mapTo : 0, mapGlowTo: 0, parisGlowTo: 0, roadTo: 0, lidTo: 0, marchTo: 0, glowInTo: 0, kidWalk: null }); SX.soulT = -1; SX.fly = null; SX.flySheet.visible = false; SX.score.visible = false;
      if (SX.townV) { if (SX.parch.visible && SX.parchTo > 0) SX.parchHold = 0.001; else SX.parchTo = 0; } SX.mournT = 0; SX.mistTo = 0; SX.qTo = 0; SX.flTo = 0; if (key !== 'p2') SX.gents.forEach((P) => setFace(P, 'neutral')); SX.colorTo = 0;
      SX.fgTo = key === 'p6' ? MAPC : IS5(key) ? null : FGHOME;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      if (!keep.has('piano')) { MEL.sTo = 0; OBJ.plTo = 0; } if (!keep.has('folk')) { MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0; }
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
      WAVE.m.position.set(-0.27, 0.006, -0.16);
      { const at = { p1: [-0.2, 0.02, 0, -0.38], p2: [-0.05, -0.17, 0.045], p4: [0.06, -0.04, 0], p7: [-0.3, 0.15, 0] }[key] || [-0.27, -0.16, 0]; pianoAt(...at); }          // 每段钢琴放在那一段的构图里          // 第 1 段钢琴在屋子中间，别的段回到原来的位置
    };
    const thPos = (obj, y = 0.2) => toTH(obj, 0, y, 0);
    const salonOn = (m = 'candle', ch = 1) => { G.growTo = R; G.floorTo = R; blob.userData.to = 0.6; rise(OBJ.salon, 0.1); OBJ.chandTo = ch; mood(m); };
    const pianoAt = (x, z, lift = 0, yaw = 0) => { if (lift > 0) { SX.liftBy = SX.stage2; SX.liftTo = lift; } const P = OBJ.piano, g = P.g.position, l0 = SX.pianoLift || 0, y0 = P.g.rotation.y; if (Math.abs(g.x - x) + Math.abs(g.z - z) + Math.abs(l0 - lift) + Math.abs(y0 - yaw) < 0.001) { SX.pianoMove = null; return; } if (!P.g.visible || P.t < 0.02) { g.x = x; g.z = z; P.g.rotation.y = yaw; SX.pianoLift = lift; SX.pianoMove = null; WAVE.m.position.set(x, 0.006, z); } else SX.pianoMove = { x0: g.x, z0: g.z, l0, y0, x, z, lift, yaw, t: 0 }; };          // 钢琴换位置：琴和弹琴的人一起平稳地滑过去，布景在它周围换
    const pianoOn = (d = 0) => { rise(OBJ.piano, OBJ.piano.to > 0 ? 0 : d); OBJ.chopin.root.visible = true; OBJ.chopin.pop.t = 1; OBJ.chopin.root.scale.setScalar(1); OBJ.chopin.sxPop = null; OBJ.plTo = 1; };
    const fol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));          // 聚光灯跟着这个点
    const look = (key, fn, o) => { focus(key, o); if (fn) SP.follow = fol(fn); };          // 光照着谁：focus 管明暗，fn 给出光落在哪儿
    const pathAt = (u) => SX.pathC.getPointAt(Math.min(0.999, Math.max(0.001, u)));
    const kidGo = (to, dur, d = 0) => { SX.kidWalk = { u0: SX.kidU ?? 0, u1: SX.stopU[to], t: -d / dur, dur }; };
    const PX = {
      p1: {
        anchors: { bal: (t) => SX.gentHome[0].clone().add(new V3(/Hats/.test(t || '') ? -0.1 : 0.02, 0.46, 0)), chopin: () => toTH(OBJ.piano.g, 0, 0.46, 0) },
        beats: [
          { at: 0, run: () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; pianoAt(-0.2, 0.02, 0, -0.38); rise(SX.room, 0); OBJ.chandTo = 1; mood('candle'); pianoOn(0.25); focus('chopin', { ang: 0.18, I: 1.2 }); MEL.sTo = 1; MEL.delay = 0.7; } },          // 夜里，烛光沙龙的一角：年轻的肖邦在弹
          { at: 3, run: () => { SX.gentG.visible = true; SX.gents.forEach((P, i) => { P.root.position.copy(SX.gentFrom[i]); popIn(P, i * 0.2); walkTo(P, SX.gentHome[i], 1.5, 0.2 + i * 0.25, [-0.27, -0.05]); }); } },          // the great composer：舒曼和两位绅士走进来
          { at: 4, run: () => { look('bal', () => thPos(SX.gents[0].root, 0.18), { ang: 0.17, I: 1.1 }); auto2('bal', 'Robert Schumann'); } },
          { at: 7, run: () => { SX.spTo.lean = 1; setFace(SX.gents[0], 'listen'); const P = SX.gents[0]; walkTo(P, P.root.position.clone().add(new V3(-0.05, 0, 0.05)), 0.9, 0, [-0.27, -0.05]); P.head.rotation.z = 0.12; } },          // first heard：舒曼往琴边走近一步，侧着头听
          { at: 9, run: () => { auto2('chopin', 'a work'); } },
          { at: 14, run: () => { focus('chopin', { ang: 0.17, I: 1.2 }); auto2('chopin', 'young Chopin'); } },          // which was written by young Chopin：光回到弹琴的人身上
          { at: 16, run: () => { const P = SX.gents[0]; SX.spTo.lean = 0; SX.spTo.talk = 1; P.head.rotation.z = 0; turnTo(P, 0.2, -0.3); look('bal', () => thPos(SX.gentG, 0.18), { ang: 0.24, I: 1.0 }); ACT.chopin.dimTo = 0.3; } },          // he said：他转过身对两位绅士说
          { at: 18, run: () => { SX.spTo.talk = 0.35; SX.gents.forEach((P) => setFace(P, 'joy')); SX.hatTo = 1; auto2('bal', 'Hats off, gentlemen!'); } },          // Hats off, gentlemen! 三个人一起脱帽
          { at: 20, run: () => { SX.gents.forEach((P) => turnTo(P, -0.27, -0.05)); } },
          { at: 21, run: () => { SX.spTo.talk = 0; SX.spTo.wow = 1; setFace(SX.gents[0], 'surprise'); OBJ.chandTo = 1; mood('gold'); rimOn('chopin', 1, false); bump('chopin'); focus('chopin', { ang: 0.22, I: 1.3 }); ACT.bal.dimTo = 0; auto2('chopin', 'A genius!'); } },          // A genius! 吊灯全亮，光落到他身上
        ],
        tableau: [() => { ACT.chopin.dimTo = 0; ACT.bal.dimTo = 0; RIM.chopin.to = 0.45; RIM.bal.to = 0.25; SP.follow = 'chopin'; }],
      },
      p2: {
        anchors: { chopin: (t) => (/30|concert/.test(t || '') ? new V3(0, 0.16, 0.06) : /200|works|composer/.test(t || '') && SX.spiG.visible ? toTH(SX.spiG, -0.17, 0.6, 0) : toTH(OBJ.piano.g, 0, 0.46, 0)), bal: () => thPos(SX.gentG, 0.42) },
        beats: [
          { at: 0, run: () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; rise(SX.stage2, 0); OBJ.chandTo = 0; mood('candle'); pianoAt(-0.05, -0.17, 0.045); pianoOn(0.2); focus('chopin', { ang: 0.2, I: 1.0 }); MEL.sTo = 1; MEL.delay = 0.6; SX.hatTo = 0; SX.gentG.visible = true;
            [[-0.37, 0.2], [0.3, 0.24], [0.4, 0.13]].forEach(([x, z], i) => { const P = SX.gents[i], to = new V3(x, 0, z); if (!P.root.visible) { P.root.position.copy(to); popIn(P, 0.25 + i * 0.15); turnTo(P, -0.05, -0.17); } else walkTo(P, to, 1.6, i * 0.15, [-0.05, -0.17]); }); } },          // 音乐会：台上是他和琴，台下三位绅士面向舞台
          { at: 5, run: () => { rimOn('chopin', 0.8, true); mood('gold'); auto2('chopin', 'one of the greatest musicians'); } },
          { at: 12, run: () => { mood('candle'); } },
          { at: 18, run: () => { SX.clapTo = 1; ACT.bal.dimTo = 0; SX.gents.forEach((P) => setFace(P, 'smile')); sfx('applause'); } },          // he was celebrated as …：台下鼓掌
          { at: 22, run: () => { auto2('chopin', 'the world’s greatest pianists'); } },
          { at: 26, run: () => { SX.clapTo = 0; SX.candleG.visible = true; SX.litTo = 30; mood('dim'); focus('chopin', { ang: 0.32, I: 0.7 }); } },          // even though he only gave around 30 concerts：台口 30 支蜡烛一支支点亮
          { at: 31, run: () => { auto2('chopin', 'around 30 concerts'); } },
          { at: 34, run: () => { mood('candle'); } },
          { at: 40, run: () => { SX.spiG.visible = true; SX.spiK = 0; SX.spiTo = 1; look('chopin', () => toTH(SX.spiG, 0, 0.2, 0), { ang: 0.3, I: 1 }); } },          // who left behind more than 200 musical works：一页页谱从他的琴里飞出来，绕成一座塔
          { at: 43, run: () => { auto2('chopin', 'more than 200 musical works'); } },
        ],
        tableau: [() => { RIM.chopin.to = 0.45; SP.follow = 'chopin'; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.chopin.to = 0.45; }],
      },
      p3: {
        anchors: { folk: () => toTH(SX.townV.g, 0, 0.16, 0), bal: (t) => (/teacher/.test(t || '') ? thPos(SX.teacher.root, 0.34) : /Vienna/.test(t || '') ? toTH(SX.vienna.g, 0, 0.32, 0) : toTH(SX.paris.g, 0, 0.3, 0)), chopin: () => thPos(SX.kid.root, 0.3 * SX.grow + 0.05) },
        beats: [
          { at: 0, run: () => { ensurePaper(); G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; mood('day'); SX.parch.visible = true; SX.parchTo = 1; SX.parchHold = 0; SX.parch.position.y = 0.0028; rise(SX.townV, 0.5); SX.road.visible = true; SX.roadK = 0; SX.roadTo = 0.015; SX.kidU = 0; SX.kid.root.position.copy(pathAt(0)); SX.grow = SX.growTo = 0.55; faceTo(SX.kid, 0.29, 0.6); popIn(SX.kid, 0.8); look('chopin', () => thPos(SX.kid.root, 0.06), { ang: 0.14, I: 0.3 }); } },          // born in a village in Poland：地上铺开一张老地图，路的起点是一个小村
          { at: 4, run: () => { auto2('folk', 'a village in Poland'); } },
          { at: 8, run: () => { rise(SX.school, 0); SX.roadTo = SX.stopU.school + 0.01; SX.growTo = 0.75; kidGo('school', 1.6, 0.4); } },          // music school：走几步就是华沙的音乐学校，他长大一点
          { at: 17, run: () => { SX.teacher.root.position.set(0.39, 0, 0.05); faceTo(SX.teacher, 0.33, 0.0); popIn(SX.teacher); } },
          { at: 19, run: () => { SX.growTo = 1.0; turnTo(SX.kid, 0.39, 0.05); auto2('bal', 'outdid his teachers'); } },          // soon outdid his teachers：他一下比老师还高
          { at: 22, run: () => { popOut(SX.teacher); rise(SX.vienna, 0); SX.roadTo = SX.stopU.vienna + 0.01; kidGo('vienna', 2.4, 0.3); } },          // sent him to Vienna in 1829
          { at: 27, run: () => { auto2('bal', 'Vienna'); } },
          { at: 30, run: () => { WAVE.m.position.copy(toTH(SX.vienna.g, 0, 0.006, 0.02)); WAVE.t = 0; WAVE.hit = true; } },          // to widen his musical experience：一圈波荡开
          { at: 35, run: () => { rise(SX.paris, 0); SX.roadTo = 1; kidGo('paris', 3.0, 0.2); } },          // By 1832 … his way to Paris
          { at: 43, run: () => { auto2('bal', 'Paris'); } },
          { at: 46, run: () => { SX.parisGlowTo = 1; mood('candle'); look('chopin', () => toTH(SX.paris.g, 0, 0.08, 0.05), { ang: 0.3, I: 0.18 }); } },          // the city that he would call home：巴黎亮起来；镜头拉开，看整张地图
        ],
        tableau: [() => {}, () => {}, () => {}, () => { SX.parisGlowTo = 1; }],
      },
      p4: {
        anchors: { chopin: () => (SX.chopinUp.root.visible ? thPos(SX.chopinUp.root, 0.44) : toTH(OBJ.piano.g, 0, 0.46, 0)), bal: (t) => (/today/.test(t || '') && SX.today[0].root.visible ? thPos(SX.todayG, 0.42) : toTH(SX.student.root, 0, 0.36, 0)) },
        beats: [
          { at: 0, run: () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; rise(SX.room4, SX.townV && SX.townV.g.visible ? 0.9 : 0); OBJ.chandTo = 0; mood('day'); pianoAt(0.06, -0.04); pianoOn(0.2); focus('chopin', { ang: 0.16, I: 0.8 }); MEL.sTo = 1; MEL.delay = 0.5; } },          // 白天的琴房：他自己弹
          { at: 7, run: () => { popOut(OBJ.chopin); const sp = toTH(OBJ.chopin.root, 0, 0, 0); SX.chopinUp.root.position.set(sp.x + 0.2, 0, sp.z + 0.27); faceTo(SX.chopinUp, sp.x - 0.15, sp.z + 0.05); popIn(SX.chopinUp, 0.1); popIn(SX.student, 0.3); MEL.sTo = 0; } },          // but also a respected piano teacher：他起身站到琴边，和坐下的学生面对面
          { at: 9, run: () => { auto2('chopin', 'a respected piano teacher'); } },
          { at: 16, run: () => { look('bal', () => toTH(SX.student.root, 0, 0.16, 0), { ang: 0.16 }); auto2('bal', 'his students'); } },
          { at: 18, run: () => { SX.soulT = 0; } },          // Put all your soul into it!
          { at: 24, run: () => { SX.swayTo = 1; MEL.sTo = 1; MEL.delay = 0.1; } },          // Play the way you feel!
          { at: 29, run: () => { SX.todayG.visible = true; SX.today.forEach((P, i) => popIn(P, 0.3 + i * 0.25)); SP.follow = fol(() => toTH(SX.todayG, 0, 0.16, 0)); SP.angTo = 0.34; } },          // still followed by musicians today：今天的乐手也这样演奏
          { at: 37, run: () => { auto2('bal', 'musicians today'); } },
        ],
        tableau: [() => { RIM.chopin.to = 0.45; }, () => { RIM.bal.to = 0.3; RIM.chopin.to = 0.2; }, () => { RIM.bal.to = 0.4; }],
      },
      p6: {
        anchors: { folk: () => toTH(OBJ.FG, 0, 0.42, 0), chopin: (t) => (/country/.test(t || '') ? toTH(SX.mapG, 0, 0.26, 0.02) : pianoTop()), bal: () => toTH(SX.mapG, 0.06, 0.24, -0.04) },
        beats: [
          { at: 0, run: () => { G.growTo = 0; blob.userData.to = 0; mood('day'); pianoOn(0.1); SX.mapG.visible = true; SX.mapK = 0; SX.mapTo = 1; SX.apart = SX.apartTo = 0; MEL.sTo = 1; MEL.delay = 0.4; focus('chopin', { ang: 0.2, I: 0.8 }); } },          // His music …
          { at: 5, run: () => { SX.mapGlowTo = 0.4; } },          // a nation：地上铺开一张纸地图
          { at: 8, run: () => { SX.apartTo = 1; look('bal', () => toTH(SX.mapG, 0, 0.05, 0), { ang: 0.34, I: 0.8 }); } },          // which was divided up：撕成三块，被拉开，各染上别国的颜色
          { at: 11, run: () => { auto2('bal', 'other countries'); } },
          { at: 14, run: () => { if (!OBJ.fiddler.root.visible) walkIn(OBJ.fiddler); if (!OBJ.man.root.visible) { OBJ.cpIn = 0; for (const P of [OBJ.man, OBJ.woman]) { P.root.visible = true; P.pop.t = 1; P.root.scale.setScalar(1); P.sxPop = null; } } OBJ.spinTo = 1; OBJ.fiddleTo = 1; MEL.aTo = 1; focus('folk', { ang: 0.26 }); } },          // By using Polish folk music：站在裂缝中间的人拉起琴、跳起来
          { at: 16, run: () => { auto2('folk', 'Polish folk music'); } },
          { at: 27, run: () => { SX.apartTo = 0.55; auto2('folk', 'our own country'); } },          // We are our own country：地图往回合
          { at: 36, run: () => { SX.apartTo = 0.35; auto2('folk', 'our own people'); } },
          { at: 41, run: () => { rimOn('chopin', 0.8, true); MEL.sTo = 1; } },          // Chopin's music encouraged his people
          { at: 44, run: () => { auto2('folk', 'his people'); } },
          { at: 47, run: () => { mood('dusk'); OBJ.spinTo = 0.55; SX.apartTo = 0.18; } },          // keep going through years of difficulty：天暗下来，他们还在跳
          { at: 55, run: () => { mood('gold'); SX.apartTo = 0; SX.mapGlowTo = 1; OBJ.glowTo = 1; OBJ.spinTo = 1; focus('folk', { ang: 0.34 }); } },          // Today：合成一整块，颜色回来、亮起来
          { at: 56, run: () => { auto2('folk', 'the Polish people'); } },
          { at: 64, run: () => { rimOn('chopin', 0.9, true); auto2('chopin', 'the country of Chopin'); } },
        ],
        tableau: [() => { RIM.folk.to = 0.35; }, () => { RIM.folk.to = 0.45; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.45; RIM.chopin.to = 0.3; }],
      },
      p7: {
        anchors: {
          chopin: (t) => (/music|It/.test(t || '') || !SX.church.g.visible ? toTH(OBJ.piano.g, 0, 0.46, 0) : toTH(SX.church.g, 0, 0.5, 0.05)),
          bal: (t) => (/school/.test(t || '') ? toTH(SX.school7.g, 0, 0.22, 0) : /pianist/.test(t || '') ? toTH(SX.student.root, 0, 0.36, 0) : /film|TV/.test(t || '') ? toTH(SX.tv.g, 0, 0.3, 0) : /listener/.test(t || '') ? thPos(SX.elder.root, 0.4) : toTH(SX.crowdG, 0, 0.42, 0)),
        },
        beats: [
          { at: 0, run: () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; rise(SX.plaza, 0); mood('dusk'); SX.mistTo = 1; sfx('bell'); pianoAt(-0.3, 0.15); pianoOn(0.2); OBJ.plTo = 0.4; focus('chopin', { ang: 0.16, I: 1.1 }); } },          // When Chopin died …：黄昏，广场上他还在弹
          { at: 2, run: () => { popOut(OBJ.chopin); MEL.sTo = 0; OBJ.plTo = 0; SX.lidTo = 1; } },          // died：弹琴的人不见了，琴盖慢慢合上
          { at: 6, run: () => { rise(SX.church, 0); } },          // 玛德莲教堂立起来
          { at: 8, run: () => { SX.crowdG.visible = true; SX.mourners.forEach((P, i) => { P.root.position.copy(P.from); for (const m of P.clothes) m.userData.base.copy(P.black); popIn(P, 0.1 + i * 0.12); walkTo(P, P.to, 1.9, 0.15 + i * 0.12, [0.02, -0.2]); }); look('bal', () => new V3(0.24, 0.06, 0.12), { ang: 0.32, I: 0.9 }); auto2('bal', 'thousands of people'); SX.qTo = 1; } },          // thousands of people travelled from faraway countries：一身黑的人从远处走来，停在教堂前
          { at: 19, run: () => { mood('day'); sink(SX.church, 0.3); SX.colorTo = 1; SX.mistTo = 0; SX.qTo = 0; SX.flTo = 0; SX.mourners.forEach((P) => { turnTo(P, -0.3, 0.15); setFace(P, 'smile'); }); SP.Ito = 0.5; } },          // Today：天亮，教堂沉下去，同一群人的衣服有了颜色，转身向着钢琴
          { at: 20, run: () => { auto2('bal', 'people around the world'); } },
          { at: 24, run: () => { SX.lidTo = 0; MEL.sTo = 1; MEL.delay = 0.4; } },          // still listen：琴盖打开，琴声又响起来
          { at: 28, run: () => { rimOn('chopin', 0.8, true); auto2('chopin', 'moving and often sad music'); } },
          { at: 35, run: () => { rise(SX.school7, 0); auto2('bal', 'music schools'); } },          // studied in music schools：音乐学校立起来
          { at: 39, run: () => { popIn(SX.student, 0.1); OBJ.plTo = 1; auto2('bal', 'pianists'); } },          // played by pianists：有人坐到琴前弹
          { at: 42, run: () => { rise(SX.tv, 0); auto2('bal', 'films and on TV'); } },          // heard in films and on TV：一台电视
          { at: 49, run: () => { popIn(SX.child); popIn(SX.elder, 0.2); faceTo(SX.child, -0.3, 0.15); faceTo(SX.elder, -0.3, 0.15); auto2('bal', 'listeners young and old'); } },          // loved by listeners young and old：一老一小
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.chopin.to = 0.3; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {          // 这几段的人和道具每帧怎么动
      { const want = S.mode === 'idle' ? 0 : ({ p1: 0.75, p2: 0.6, p4: 0.85 }[CUR] || 0); SX.dustK = damp(SX.dustK, want, 1.2, dtR); SX.dust.material.opacity = SX.dustK; SX.dust.visible = SX.dustK > 0.01;
        if (SX.dust.visible) { const a = SX.dust.geometry.attributes.position; SX.dustB.forEach((b, i) => { const y = 0.04 + ((b[1] - 0.04 + t * 0.006) % 0.4); a.setXYZ(i, b[0] + Math.sin(t * 0.3 + b[3]) * 0.02, y, b[2] + Math.cos(t * 0.25 + b[3]) * 0.015); }); a.needsUpdate = true; } }
      SX.qK = damp(SX.qK, SX.qTo, SX.qTo > SX.qK ? 0.7 : 1.6, dtR); SX.qBody.visible = SX.qHead.visible = SX.qK > 0.01;
      if (SX.qBody.visible) { SX.qOff = (SX.qOff + dt * 0.035) % 1; const A = SX.qA, B = SX.qB, d = B.clone().sub(A), L = d.length(), n = new V3(-d.z, 0, d.x).normalize(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new V3(), po = new V3();
        for (let i = 0; i < SX.qN; i++) { const [lat, bob, h] = SX.qJ[i], u = ((Math.floor(i / 3) / (SX.qN / 3)) + SX.qOff) % 1, e = 1 - u, show = clamp01((1 - e) * 12) * clamp01(e * 40 - 0.2) * SX.qK; po.copy(A).addScaledVector(d, e).addScaledVector(n, lat); const k = Math.max(0.001, show) * h, yb = Math.abs(Math.sin(t * 6 + i)) * 0.004;
          sc.set(k, k, k); m4.compose(po.clone().setY(0.075 * k + yb), q, sc); SX.qBody.setMatrixAt(i, m4); m4.compose(po.clone().setY(0.165 * k + yb), q, sc); SX.qHead.setMatrixAt(i, m4); }
        SX.qBody.instanceMatrix.needsUpdate = SX.qHead.instanceMatrix.needsUpdate = true; }
      SX.flK = damp(SX.flK, SX.flTo, 1.4, dtR); SX.flowers.visible = SX.flK > 0.01; SX.flowers.children.forEach((g, i) => { const k = clamp01(SX.flK * 2.2 - i * 0.1); g.scale.setScalar(Math.max(0.001, ease(k))); });
      SX.rainK = damp(SX.rainK, SX.mistTo, SX.mistTo > SX.rainK ? 0.9 : 1.6, dtR); SX.rain.visible = SX.rainK > 0.01; if (SX.rain.visible) { SX.rain.material.opacity = SX.rainK * 0.55; const a = SX.rain.geometry.attributes.position; SX.rainB.forEach((b, i) => { const y = 0.55 - ((0.55 - b[1] + t * 0.7) % 0.55); a.setXYZ(i * 2, b[0], y, b[2]); a.setXYZ(i * 2 + 1, b[0] - 0.004, y - 0.035, b[2]); }); a.needsUpdate = true; }
      SX.mistK = damp(SX.mistK, SX.mistTo, SX.mistTo > SX.mistK ? 0.8 : 1.4, dtR); for (const m of SX.mist) { m.sp.visible = SX.mistK > 0.01; m.sp.material.opacity = SX.mistK * 0.42; m.sp.position.x = m.x0 + Math.sin(t * 0.12 + m.ph) * 0.05; }
      if (OBJ.nobles) for (const P of OBJ.nobles) { const e = (OBJ.clap ?? 0) > 0.5 ? 'smile' : 'proud'; if (P.face !== e) setFace(P, e); }
      for (const F of SX.pops) {
        const p = F.sxPop; if (!p) { SX.pops.delete(F); continue; }
        if (p.out && F.pop && F.pop.t === 1) { F.sxPop = null; SX.pops.delete(F); F.root.scale.setScalar(1); continue; }          // 第 5 段的老代码又把他显示出来了：不退了
        p.t += dtR / (p.out ? 0.4 : 0.5); const k = clamp01(p.t), base = F === SX.kid ? SX.grow : 1;
        if (p.out) { F.root.scale.setScalar(Math.max(0.001, (1 - ease(k)) * base)); if (k >= 1) { F.root.visible = false; F.root.scale.setScalar(1); F.sxPop = null; SX.pops.delete(F); } }
        else { F.root.scale.setScalar(Math.max(0.001, back(k)) * base); if (k >= 1) { F.sxPop = null; SX.pops.delete(F); } }
      }
      for (let i = SX.walks.length - 1; i >= 0; i--) {
        const F = SX.walks[i], w = F.sxWalk; if (!w) { SX.walks.splice(i, 1); continue; }
        w.t += dt / w.dur; if (w.t < 0) continue; const k = clamp01(w.t), dx = w.to.x - w.from.x, dz = w.to.z - w.from.z;
        F.root.position.lerpVectors(w.from, w.to, ease(k)); if (k < 1 && dx * dx + dz * dz > 1e-6) F.root.rotation.y = Math.atan2(dx, dz);
        walkLegs(F, t * 9, k < 1 ? 1 : 0);
        if (k >= 1) { F.sxWalk = null; SX.walks.splice(i, 1); walkLegs(F, 0, 0); if (w.face) turnTo(F, w.face[0], w.face[1]); if (w.then) w.then(F); }
      }
      for (const F of SX.all) if (F.sxYaw != null) { const d = Math.atan2(Math.sin(F.sxYaw - F.root.rotation.y), Math.cos(F.sxYaw - F.root.rotation.y)); F.root.rotation.y += d * Math.min(1, dt * 4); if (Math.abs(d) < 0.002) F.sxYaw = null; }
      // 第 3 段：地图铺开；他顺着路走（不是直线），一边走一边长大
      if (SX.parch && SX.parchHold) { SX.parchHold += dt; SX.parch.position.y = -0.002; if (floorsUp(null) === 1) { SX.parchHold = 0; SX.parchTo = SX.parchK = 0; SX.parch.visible = false; SX.parch.position.y = 0.0028; } else if (SX.parchHold > 0.9 || floorsUp(null) === 2) { SX.parchHold = 0; SX.parchTo = 0; } }          // 地图等下一段的地板铺满再收
      if (SX.parch) { SX.parchK = damp(SX.parchK, SX.parchTo, 2.4, dt); const e = Math.max(0.001, ease(clamp01(SX.parchK))); SX.parch.scale.set(e, e, 1); if (SX.parchTo === 0 && SX.parchK < 0.01) SX.parch.visible = false; }
      SX.grow = damp(SX.grow, SX.growTo, 2.2, dt); if (SX.kid.root.visible && !SX.kid.sxPop) SX.kid.root.scale.setScalar(SX.grow);
      if (SX.kidWalk) { const w = SX.kidWalk; w.t += dt / w.dur; if (w.t >= 0) { const k = clamp01(w.t), u = w.u0 + (w.u1 - w.u0) * ease(k), sg = Math.sign(w.u1 - w.u0) || 1; SX.kidU = u; SX.kid.root.position.copy(pathAt(u)); const tg = SX.pathC.getTangentAt(Math.min(0.999, Math.max(0.001, u))); if (k < 1) { SX.kid.root.rotation.y = Math.atan2(tg.x * sg, tg.z * sg); SX.kid.sxYaw = null; } walkLegs(SX.kid, t * 9, k < 1 ? 1 : 0); if (k >= 1) { SX.kidWalk = null; walkLegs(SX.kid, 0, 0); turnTo(SX.kid, SX.kid.root.position.x, 0.8); } } }
      SX.roadK = damp(SX.roadK, SX.roadTo, 1.3, dt); if (SX.road.visible) { SX.road.geometry.setDrawRange(0, Math.floor(SX.roadN * SX.roadK) * 6); if (SX.roadTo === 0 && SX.roadK < 0.01) SX.road.visible = false; }
      if (SX.pianoMove) { const m = SX.pianoMove, g = OBJ.piano.g.position; m.t += dtR / 1.3; const k = ease(clamp01(m.t)), kl = ease(clamp01(m.lift > m.l0 ? (m.t - 0.5) / 0.5 : m.t / 0.4)); g.x = m.x0 + (m.x - m.x0) * k; g.z = m.z0 + (m.z - m.z0) * k; OBJ.piano.g.rotation.y = m.y0 + ((m.yaw ?? 0) - m.y0) * k; SX.pianoLift = m.l0 + (m.lift - m.l0) * kl; if (m.t >= 1) { SX.pianoMove = null; WAVE.m.position.set(m.x, 0.006, m.z); } }
      if (SX.liftBy) { const L = SX.liftBy; SX.pianoLift = SX.liftTo * (L.g.visible ? clamp01(L.g.scale.y) : 0); if (L.to === 0 && !L.g.visible) { SX.liftBy = null; SX.pianoLift = 0; } }          // 上台的时候等舞台长出来再抬高，下台的时候先落下来
      if ((SX.hideAfter || SX.p5reset) && ![...SX.pops].some((F) => F.sxPop?.out)) { if (SX.hideAfter) SX.hideAfter.forEach((g) => { g.visible = false; }); SX.hideAfter = null; if (SX.p5reset) { SX.p5reset = false; for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) if (!F.root.visible) { F.root.scale.setScalar(0.001); if (F.pop) F.pop.t = -1; F.walk = null; F.sxPop = null; } if (!OBJ.fiddler.root.visible) OBJ.fiddler.root.position.set(-0.5, 0, 0.05); if (!OBJ.man.root.visible) { OBJ.couple.position.set(0.46, 0, 0.1); OBJ.cpIn = -1; } OBJ.nobles.forEach((P) => { if (!P.root.visible) { P.stepT = -1; P.root.position.set(P.root.position.x, P.baseY, 0.06); } }); OBJ.FG.position.set(FGHOME.x, OBJ.FG.position.y, FGHOME.z); } }          // 人都退完了再收起他们的组、把第 5 段的人放回原位
      OBJ.piano.g.position.y += SX.pianoLift || 0;          // 第 2 段钢琴在舞台上
      // 第 1、2 段：脱帽、鼓掌
      SX.hatK = damp(SX.hatK, SX.hatTo, 3, dt); SX.clapK = damp(SX.clapK, SX.clapTo, 3, dt);
      for (const P of SX.gents) {
        if (!P.root.visible) continue; const H = P.H;
        P.topHat.position.set(0, 0.046 * H + SX.hatK * 0.07 * H, -0.004 * H + SX.hatK * 0.05 * H); P.topHat.rotation.x = -SX.hatK * 0.7;
        if (SX.clapK > 0.02) { const c = Math.sin(t * 9 + P.H * 40) * 0.5 + 0.5, w = clamp01(SX.clapK * 1.2); for (const k of [0, 1]) { reach(P, k, new V3((k ? 1 : -1) * (0.012 + c * 0.03) * H, 0.25 * H, 0.16 * H), new V3(k ? 1 : -1, -1, 0)); P.sh[k].quaternion.slerp(IDQ7, 1 - w); P.el[k].rotation.x *= w; } }
        else { P.sh[0].rotation.set(0, 0, 0); P.el[0].rotation.set(0, 0, 0); P.sh[1].rotation.set(-SX.hatK * 2.4, 0, 0); P.el[1].rotation.set(-SX.hatK * 0.6, 0, 0); }
      }
      { const P = SX.gents[0], q = SX.sp; for (const k in q) q[k] = damp(q[k], SX.spTo[k], 3.2, dt); if (P.root.visible && SX.clapK < 0.02) { P.spine.rotation.x = 0.2 * q.lean - 0.14 * q.wow; P.sh[0].rotation.set(-0.95 * q.talk - 2.3 * q.wow, 0, 0.55 * q.talk + 0.5 * q.wow); P.el[0].rotation.set(-0.7 * q.talk - 0.2 * q.wow, 0, 0); } }          // 舒曼的表演：侧身听、转身招呼、一只手高高举起
      if (SX.fly) { SX.fly.t += dtR / 1.3; const k = clamp01(SX.fly.t), e = ease(k), p = SX.fly.from.clone().lerp(SX.fly.to, e); p.y += Math.sin(k * Math.PI) * 0.16; SX.flySheet.position.copy(p); SX.flySheet.rotation.set(Math.sin(k * 9) * 0.4, k * 4, 0); if (k < 1) emit(p, new THREE.Color(0xffd27a), 1); else { SX.fly = null; SX.flySheet.visible = false; SX.score.visible = true; } }
      // 第 2 段：台口的蜡烛；谱一页页从琴里飞出来，绕成塔
      SX.litN = damp(SX.litN, SX.litTo, SX.litTo < SX.litN ? 4 : 0.9, dt); SX.candleG.scale.y = SX.stage2.to > 0 ? 1 : Math.max(0.001, SX.stage2.g.scale.y); if (SX.stage2.to === 0 && SX.candleG.scale.y < 0.06) SX.candleG.visible = false; SX.flames.forEach((f, i) => { const on = i < SX.litN ? 1 : 0; f.material.opacity = damp(f.material.opacity, on * (0.9 + Math.sin(t * 9 + i) * 0.08), 10, dt); f.scale.y = 1.9 + Math.sin(t * 11 + i * 1.7) * 0.22; }); SX.footLight.intensity = (SX.litN / 30) * 0.22; if (SX.litTo === 0 && SX.litN < 0.05) SX.candleG.visible = false; if (SX.stage2.to === 0) { SX.flames.forEach((f) => { f.material.opacity *= SX.candleG.scale.y; }); SX.footLight.intensity *= SX.candleG.scale.y; }
      SX.spiK = damp(SX.spiK, SX.spiTo, SX.spiTo < SX.spiK ? 4 : 0.5, dt);
      if (SX.spiG.visible) {
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e3 = new THREE.Euler(), sc = new V3(), p = new V3(), slot = new V3(), src = toTH(OBJ.pg, 0.12, 0.2, -0.12).sub(SX.spiG.position);          // 从琴盖掀开的那一侧飞出来（琴身外、琴盖下沿），不从琴身里穿出
        for (let i = 0; i < SX.spiN; i++) {
          const e = clamp01((SX.spiK * 1.25 - i / SX.spiN) * 5), f = ease(e), a = i * 0.36 + t * 0.12; slot.set(Math.cos(a) * 0.058, 0.012 + i * 0.0023, Math.sin(a) * 0.058);
          p.copy(src).lerp(slot, f); p.y += Math.sin(Math.min(1, e * 1.4) * Math.PI * 0.5) * (1 - f) * 0.16 + Math.sin(e * Math.PI) * 0.06; e3.set(0.08 + (1 - f) * 2.2, -a - (1 - f) * 3, 0.18); q.setFromEuler(e3); sc.setScalar(e > 0 ? 1 : 0.001); m4.compose(p, q, sc); SX.spiIM.setMatrixAt(i, m4);
        }
        SX.spiIM.instanceMatrix.needsUpdate = true; if (SX.spiTo === 0 && SX.spiK < 0.02) SX.spiG.visible = false;
      }          // 两百多页：从他的琴里一页页飞出来，绕着往上叠；整座塔慢慢转
      // 第 4 段：一团暖光从学生胸口流进琴里，琴肚子亮起来；她跟着琴声摆；今天的小提琴手拉琴
      if (SX.soulT >= 0) { SX.soulT += dtR / 1.6; const k = clamp01(SX.soulT), a = toTH(SX.student.spine, 0, 0.14 * SX.student.H, 0.04), b = toTH(OBJ.pg, 0, 0.13, -0.08), p = a.clone().lerp(b, ease(k)); p.y += Math.sin(k * Math.PI) * 0.05; SX.soul.position.copy(p); SX.soul.material.opacity = Math.min(1, Math.sin(k * Math.PI) * 2); if (k >= 1) { SX.soulT = -1; SX.soul.material.opacity = 0; SX.glowIn = 1; SX.glowInTo = 0.35; MEL.sTo = 1; MEL.delay = 0; rimOn('chopin', 0.8, true); } }
      SX.glowIn = damp(SX.glowIn, SX.glowInTo, 0.8, dt); SX.inLight.intensity = SX.glowIn * 0.6; SX.inLight.position.copy(toTH(OBJ.pg, 0, 0.2, -0.12));
      SX.sway = damp(SX.sway, SX.swayTo, 2, dt); for (const P of [SX.student, SX.singer]) if (P.root.visible) { P.spine.rotation.z = Math.sin(t * 2.2 + P.H * 30) * 0.12 * SX.sway; P.head.rotation.z = Math.sin(t * 2.2 + 0.6 + P.H * 30) * 0.1 * SX.sway; }
      if (SX.violinist.root.visible) fiddlePose(SX.violinist, t * 0.9, 0.8);
      // 第 6 段：地图铺开、撕开（各染上别国的颜色）、合拢、发亮；跳舞的人走到裂缝中间
      if (SX.mapHold) { SX.mapHold += dtR; if (floorsUp(null) === 1) { SX.mapHold = 0; SX.mapTo = SX.mapK = 0; SX.mapG.visible = false; } else if (SX.mapHold > 1.2) { SX.mapHold = 0; SX.mapTo = 0; } }
      SX.mapK = damp(SX.mapK, SX.mapTo, 2.2, dt); SX.apart = damp(SX.apart, SX.apartTo, 1.3, dt); SX.mapGlow = damp(SX.mapGlow, SX.mapGlowTo, 1.2, dt);
      if (SX.mapG.visible) { const e = Math.max(0.001, ease(clamp01(SX.mapK))) * 1.7; SX.mapG.scale.set(e, 1, e); SX.mapP.forEach((P) => { P.g.position.set(P.dir.x * SX.apart, SX.apart * 0.0006, P.dir.z * SX.apart); P.g.rotation.y = P.dir.x * SX.apart * 0.6; P.m.userData.base.setRGB(1, 1, 1).lerp(P.tint, clamp01(SX.apart * 1.4)); P.m.emissiveIntensity = SX.mapGlow * 0.28; }); if (SX.mapTo === 0 && SX.mapK < 0.01) SX.mapG.visible = false; }
      if (SX.fgTo) { const g = OBJ.FG.position; g.x = damp(g.x, SX.fgTo.x, 1.6, dt); g.z = damp(g.z, SX.fgTo.z, 1.6, dt); }
      if (SX.mapG.visible) OBJ.FG.position.y += 0.0036 * SX.mapK * (1 - SX.apart);          // 站在纸上：纸有多厚就高多少
      SX.parisGlow = damp(SX.parisGlow, SX.parisGlowTo, 1.4, dt); SX.lamp.intensity = 0; if (SX.paris && SX.paris.g.visible) SX.lamp.position.copy(toTH(SX.paris.g, 0, 0.12, 0.1));
      // 第 7 段：琴盖；剪影走来、倒下；今天的剪影立起来
      SX.lid = damp(SX.lid, SX.lidTo, 1.1, dt); if (OBJ.pLid) { OBJ.pLid.rotation.z = 0.62 * (1 - SX.lid); OBJ.pProp.visible = SX.lid < 0.12; }
      // 第 7 段：送葬的人从右边走来，停在教堂前；Today 他们的衣服有了颜色，转身向着钢琴，跟着琴声轻轻晃
      SX.colorK = damp(SX.colorK ?? 0, SX.colorTo ?? 0, 1.2, dt);
      for (const P of SX.mourners) {
        if (!P.root.visible) continue;
        for (const m of P.clothes) m.userData.base.copy(P.black).lerp(P.bright, SX.colorK);
        if (P.topHat) { const hk = 1 - SX.colorK; P.topHat.scale.setScalar(Math.max(0.001, hk)); P.topHat.visible = hk > 0.02; }
        if (SX.colorK > 0.5 && MEL.s > 0.3 && !P.sxWalk) P.spine.rotation.z = Math.sin(t * 1.6 + P.H * 30) * 0.05; else P.spine.rotation.z = 0;
      }
      if (OBJ.daisTo === 0 && OBJ.dais < 0.01 && OBJ.dcol.visible && !IS5(CUR)) OBJ.dcol.visible = OBJ.drim.visible = false;          // 第 5 段的红圆台沉下去以后收掉（别的段不留）
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来（关了“飘出的英文”就只亮不飘字）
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
    const WAUD = {"p1": {"When": [0.1, 0.635], "the": [0.835, 1.264], "great": [1.464, 2.108], "composer": [2.308, 3.132], "Robert": [3.332, 4.039], "Schumann": [4.239, 4.906], "first": [5.106, 5.775], "heard": [5.975, 6.566], "a": [6.766, 7.117], "work": [7.317, 7.943], "which": [8.143, 8.691], "was": [8.891, 9.483], "written": [9.683, 10.346], "by": [10.546, 11.101], "young": [11.301, 11.88], "Chopin": [12.08, 12.772], "he": [12.972, 13.491], "said": [13.691, 14.282], "Hats": [14.482, 15.074], "off": [15.274, 15.808], "gentlemen": [16.008, 16.799], "A": [17.0, 17.347], "genius": [17.547, 18.226], "the great composer": [18.426, 19.621], "Robert Schumann": [19.821, 20.779], "a work": [20.979, 21.674], "was written by": [21.874, 22.876], "young Chopin": [23.076, 23.98], "he said": [24.18, 24.86], "Hats off": [25.06, 25.852], "a genius": [26.052, 26.903]}, "p2": {"Frédéric": [0.1, 0.905], "Chopin": [1.105, 1.797], "is": [1.997, 2.515], "considered": [2.715, 3.472], "one": [3.672, 4.255], "of": [4.455, 4.919], "the": [5.119, 5.548], "greatest": [5.748, 6.55], "musicians": [6.75, 7.635], "in": [7.835, 8.331], "history": [8.531, 9.273], "During": [9.473, 10.105], "his": [10.305, 10.878], "short": [11.078, 11.687], "lifetime": [11.887, 12.701], "he": [12.901, 13.419], "was": [13.619, 14.209], "celebrated": [14.409, 15.369], "as": [15.569, 15.881], "world’s": [16.081, 16.833], "pianists": [17.033, 17.842], "even": [18.042, 18.507], "though": [18.707, 19.171], "only": [19.371, 20.01], "gave": [20.21, 20.859], "around": [21.059, 21.754], "concerts": [21.954, 22.773], "He": [22.973, 23.468], "also": [23.668, 24.355], "a": [24.555, 24.927], "gifted": [25.127, 25.856], "composer": [26.056, 26.88], "who": [27.08, 27.6], "left": [27.8, 28.423], "behind": [28.623, 29.385], "more": [29.585, 30.122], "than": [30.322, 30.876], "musical": [31.076, 31.855], "works": [32.055, 32.715], "Frédéric Chopin": [32.915, 34.088], "1810–1849": [34.288, 38.319], "is considered": [38.519, 39.54], "one of the greatest musicians": [39.74, 41.393], "in history": [41.593, 42.433], "his short lifetime": [42.633, 43.89], "was celebrated as": [44.09, 45.417], "one of the world’s greatest pianists": [45.617, 47.496], "even though": [47.696, 48.468], "only gave": [48.668, 49.279], "around 30 concerts": [49.479, 51.014], "He was also": [51.214, 52.161], "a gifted composer": [52.361, 53.651], "left behind": [53.851, 54.857], "more than 200 musical works": [55.057, 57.098]}, "p3": {"Chopin": [0.1, 0.792], "was": [0.992, 1.587], "born": [1.787, 2.383], "in": [2.583, 3.078], "a": [3.278, 3.628], "village": [3.828, 4.471], "Poland": [4.671, 5.357], "He": [5.558, 6.052], "didn’t": [6.252, 6.924], "attend": [7.124, 7.814], "music": [8.014, 8.715], "school": [8.915, 9.548], "until": [9.748, 10.45], "he": [10.65, 11.169], "but": [11.369, 11.901], "soon": [12.101, 12.711], "outdid": [12.911, 13.568], "his": [13.768, 14.341], "teachers": [14.541, 15.29], "His": [15.49, 16.073], "parents": [16.273, 16.984], "sent": [17.184, 17.808], "him": [18.008, 18.547], "to": [18.747, 19.251], "Vienna": [19.451, 20.099], "widen": [20.299, 20.985], "musical": [21.185, 21.964], "experience": [22.164, 23.105], "By": [23.305, 23.861], "had": [24.061, 24.599], "made": [24.799, 25.379], "way": [25.579, 26.098], "Paris": [26.298, 26.98], "the": [27.18, 27.608], "city": [27.808, 28.438], "that": [28.638, 29.161], "would": [29.361, 29.93], "call": [30.13, 30.673], "home": [30.873, 31.446], "for": [31.646, 32.162], "rest": [32.362, 33.009], "of": [33.209, 33.673], "life": [33.873, 34.51], "was born": [34.71, 35.499], "in a village in Poland": [35.699, 37.09], "didn’t attend": [37.29, 38.214], "music school": [38.414, 39.353], "until he was 16": [39.553, 40.876], "outdid his teachers": [41.076, 42.303], "His parents": [42.503, 43.345], "sent him to": [43.545, 44.517], "in 1829": [44.717, 46.097], "to widen": [46.297, 47.009], "his musical experience": [47.209, 48.718], "By 1832": [48.918, 50.25], "had made his way to": [50.45, 51.732], "the city": [51.932, 52.691], "would call home": [52.891, 53.857], "for the rest of his life": [54.057, 55.271]}, "p4": {"Chopin": [0.1, 0.792], "was": [0.992, 1.584], "not": [1.784, 2.376], "only": [2.576, 3.216], "a": [3.416, 3.766], "great": [3.966, 4.607], "pianist": [4.807, 5.553], "but": [5.753, 6.285], "also": [6.485, 7.173], "respected": [7.373, 8.243], "piano": [8.443, 9.063], "teacher": [9.263, 9.94], "He": [10.14, 10.634], "often": [10.834, 11.522], "told": [11.722, 12.345], "his": [12.545, 13.129], "students": [13.329, 14.099], "Put": [14.299, 14.833], "all": [15.033, 15.555], "your": [15.755, 16.262], "soul": [16.462, 17.055], "into": [17.255, 17.929], "it": [18.129, 18.558], "Play": [18.758, 19.354], "the": [19.554, 19.982], "way": [20.182, 20.707], "you": [20.907, 21.412], "feel": [21.612, 22.194], "This": [22.394, 22.937], "is": [23.137, 23.655], "advice": [23.855, 24.576], "that": [24.776, 25.3], "still": [25.5, 26.121], "followed": [26.321, 27.015], "by": [27.215, 27.769], "musicians": [27.969, 28.854], "today": [29.054, 29.695], "not only … but also": [29.895, 31.312], "a great pianist": [31.512, 32.568], "a respected piano teacher": [32.768, 34.402], "often told": [34.602, 35.345], "his students": [35.545, 36.437], "Put all your soul into it": [36.637, 37.996], "Play the way you feel": [38.196, 39.356], "is still followed by": [39.556, 40.741], "musicians today": [40.941, 42.15]}, "p5": {"Polish": [0.1, 0.791], "folk": [0.991, 1.572], "music": [1.772, 2.474], "was": [2.674, 3.265], "a": [3.465, 3.815], "kind": [4.015, 4.635], "of": [4.835, 5.298], "that": [5.498, 6.02], "some": [6.22, 6.746], "people": [6.946, 7.573], "looked": [7.773, 8.396], "down": [8.596, 9.2], "on": [9.4, 9.944], "at": [10.144, 10.582], "the": [10.782, 11.211], "time": [11.412, 12.008], "it": [12.208, 12.639], "seen": [12.839, 13.468], "as": [13.668, 13.98], "too": [14.18, 14.731], "simple": [14.931, 15.625], "and": [15.825, 16.319], "common": [16.519, 17.131], "But": [17.331, 17.863], "became": [18.063, 18.822], "an": [19.021, 19.377], "important": [19.577, 20.145], "characteristic": [20.345, 21.38], "Chopin’s": [21.58, 22.377], "His": [22.577, 23.151], "use": [23.351, 23.967], "caused": [24.167, 24.848], "to": [25.048, 25.554], "see": [25.754, 26.298], "valuable": [26.498, 27.302], "art": [27.502, 28.062], "form": [28.262, 28.878], "folk music": [29.078, 30.02], "a kind of": [30.22, 30.995], "look down on": [31.195, 32.106], "at the time": [32.306, 33.152], "be seen as": [33.352, 34.2], "but": [34.4, 34.932], "his": [35.132, 35.705], "cause sb to do": [35.905, 37.191], "see … as …": [37.391, 38.326], "art form": [38.526, 39.35], "bal": [39.55, 40.103], "chopin": [40.303, 40.994], "both": [41.194, 41.773]}, "p6": {"His": [0.1, 0.673], "music": [0.873, 1.574], "also": [1.774, 2.462], "helped": [2.662, 3.263], "build": [3.463, 4.082], "a": [4.282, 4.629], "nation": [4.829, 5.568], "which": [5.768, 6.316], "was": [6.516, 7.107], "divided": [7.307, 8.07], "up": [8.27, 8.764], "by": [8.964, 9.519], "other": [9.719, 10.134], "countries": [10.334, 11.135], "By": [11.335, 11.898], "using": [12.098, 12.762], "Polish": [12.962, 13.651], "folk": [13.851, 14.432], "Chopin": [14.632, 15.324], "seemed": [15.524, 16.139], "to": [16.339, 16.843], "be": [17.043, 17.58], "saying": [17.78, 18.446], "the": [18.646, 19.074], "world": [19.274, 19.943], "We": [20.143, 20.661], "are": [20.861, 21.303], "our": [21.503, 22.009], "own": [22.209, 22.773], "country": [22.973, 23.704], "with": [23.904, 24.474], "culture": [24.674, 25.35], "people": [25.55, 26.175], "Chopin’s": [26.375, 27.173], "encouraged": [27.373, 28.178], "his": [28.378, 28.951], "and": [29.151, 29.645], "them": [29.845, 30.38], "keep": [30.58, 31.172], "going": [31.372, 32.04], "through": [32.24, 32.845], "years": [33.045, 33.736], "of": [33.936, 34.399], "difficulty": [34.599, 35.512], "Today": [35.712, 36.352], "proudly": [36.552, 37.245], "think": [37.445, 38.028], "Poland": [38.228, 38.914], "as": [39.114, 39.426], "His music": [39.626, 40.485], "build a nation": [40.685, 41.69], "was divided up by": [41.89, 43.228], "other countries": [43.428, 44.471], "By using": [44.671, 45.482], "Polish folk music": [45.682, 46.917], "seemed to be saying": [47.117, 48.235], "to the world": [48.435, 49.303], "We are": [49.503, 50.201], "our own country": [50.401, 51.453], "our own culture": [51.653, 52.724], "our own people": [52.924, 53.957], "Chopin’s music": [54.157, 55.276], "his people": [55.476, 56.276], "helped them": [56.476, 57.316], "keep going": [57.516, 58.353], "years of difficulty": [58.553, 59.888], "the Polish people": [60.088, 61.106], "think of … as": [61.306, 62.21], "the country of Chopin": [62.41, 63.679]}, "p7": {"When": [0.1, 0.635], "Chopin": [0.835, 1.527], "died": [1.727, 2.341], "from": [2.541, 3.105], "ill": [3.305, 3.834], "health": [4.034, 4.59], "at": [4.79, 5.228], "thousands": [5.428, 6.243], "of": [6.443, 6.907], "people": [7.107, 7.731], "travelled": [7.931, 8.613], "faraway": [8.813, 9.489], "countries": [9.689, 10.49], "to": [10.69, 11.194], "attend": [11.394, 12.084], "his": [12.284, 12.857], "funeral": [13.057, 13.753], "Today": [13.953, 14.593], "around": [14.793, 15.488], "the": [15.688, 16.117], "world": [16.317, 16.987], "still": [17.187, 17.814], "listen": [18.014, 18.695], "moving": [18.895, 19.559], "and": [19.759, 20.253], "often": [20.453, 21.141], "sad": [21.341, 21.933], "music": [22.133, 22.835], "It": [23.035, 23.529], "is": [23.729, 24.247], "studied": [24.447, 25.158], "in": [25.358, 25.859], "schools": [26.059, 26.838], "played": [27.038, 27.653], "by": [27.853, 28.407], "pianists": [28.607, 29.416], "heard": [29.616, 30.201], "films": [30.401, 31.123], "on": [31.323, 31.868], "TV": [32.068, 32.731], "loved": [32.931, 33.567], "listeners": [33.767, 34.586], "young": [34.786, 35.372], "old": [35.572, 36.178], "died from ill health": [36.378, 37.543], "at 39": [37.743, 38.742], "thousands of people": [38.942, 40.089], "travelled from faraway countries": [40.289, 42.169], "to attend his funeral": [42.369, 43.666], "people around the world": [43.866, 45.209], "still listen to": [45.409, 46.502], "moving and often sad music": [46.702, 48.501], "It is": [48.701, 49.389], "studied in music schools": [49.589, 51.181], "played by pianists": [51.381, 52.562], "heard in films and on TV": [52.762, 54.436], "loved by listeners young and old": [54.636, 56.618]}}, WCARD = {"p1": {"0": {"w": "When", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/wen/", "mean": "当……的时候", "se": "连词", "lk": [[7, "predicate · 谓语"], [17, "predicate · 谓语"]]}, "1": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指舒曼这位作曲家", "se": "冠词", "lk": [[2, "attribute · 定语"], [3, "subject · 主语"]]}, "2": {"w": "great", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɡreɪt/", "mean": "伟大的", "se": "定语", "lk": [[3, "subject · 主语"]]}, "3": {"w": "composer", "pos": "noun", "posL": "Noun · 名词", "ipa": "/kəmˈpəʊzə/", "mean": "作曲家", "wb": "compose 创作 + -er 表示做这件事的人", "se": "主语", "lk": [[4, "appositive · 同位语", "Robert Schumann", "同位语"], [7, "predicate · 谓语"]]}, "4": {"w": "Robert", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈrɒbət ˈʃuːmən/", "mean": "罗伯特·舒曼", "se": "同位语", "lk": [[3, "subject · 主语"], [7, "predicate · 谓语"]], "grp": [4, 5], "head": "Robert Schumann"}, "5": {"w": "Schumann", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈrɒbət ˈʃuːmən/", "mean": "罗伯特·舒曼", "se": "同位语", "lk": [[3, "subject · 主语"], [7, "predicate · 谓语"]], "grp": [4, 5], "head": "Robert Schumann"}, "6": {"w": "first", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/fɜːst/", "mean": "第一次", "se": "时间状语", "lk": [[7, "predicate · 谓语"]]}, "7": {"w": "heard", "pos": "verb", "posL": "Verb · 动词", "ipa": "/hɜːd/", "mean": "听到", "wb": "hear 的过去式", "se": "谓语", "lk": [[5, "appositive · 同位语", "Robert Schumann", "同位语"], [6, "time adverbial · 时间状语"], [9, "object · 宾语"]]}, "8": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一（首）", "se": "冠词", "lk": [[9, "object · 宾语"]]}, "9": {"w": "work", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːk/", "mean": "一部乐曲", "se": "宾语", "lk": [[7, "predicate · 谓语"], [10, "subject · 主语"]]}, "10": {"w": "which", "pos": "pron", "posL": "Relative pronoun · 关系代词", "ipa": "/wɪtʃ/", "mean": "指前面的那部作品", "se": "主语", "lk": [[9, "object · 宾语"], [12, "predicate · 谓语"], [11, "auxiliary verb · 助动词"]]}, "11": {"w": "was", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wɒz/", "mean": "被", "ch": "be written by sb 由某人创作", "wb": "was 是 be 的过去式，构成被动", "se": "助动词", "lk": [[12, "predicate · 谓语"]]}, "12": {"w": "written", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈrɪtən/", "mean": "创作", "ch": "be written by sb 由某人创作", "wb": "write 的过去分词（被动）", "se": "谓语", "lk": [[10, "subject · 主语"], [11, "auxiliary verb · 助动词"], [13, "preposition · 介词"]]}, "13": {"w": "by", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/baɪ/", "mean": "由……", "ch": "be written by sb 由某人创作", "se": "介词", "lk": [[12, "predicate · 谓语"], [15, "object of a preposition · 介词宾语"]]}, "14": {"w": "young", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/jʌŋ/", "mean": "年轻的", "ch": "be written by sb 由某人创作", "se": "定语", "lk": [[15, "object of a preposition · 介词宾语"]]}, "15": {"w": "Chopin", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈʃəʊpæn/", "mean": "肖邦", "ch": "be written by sb 由某人创作", "se": "介词宾语", "lk": [[13, "preposition · 介词"]]}, "16": {"w": "he", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指舒曼）", "se": "主语", "lk": [[17, "predicate · 谓语"], [4, "appositive · 同位语", "Robert Schumann", "同位语"]]}, "17": {"w": "said", "pos": "verb", "posL": "Verb · 动词", "ipa": "/sed/", "mean": "说", "wb": "say 的过去式", "se": "谓语", "lk": [[16, "subject · 主语"], [18, "direct speech · 直接引语", "Hats off", "直接引语"], [22, "direct speech · 直接引语", "A genius", "直接引语"]]}, "18": {"w": "Hats", "pos": "noun", "posL": "Noun · 名词", "ipa": "/hæts/", "mean": "帽子", "ch": "Hats off 脱帽致敬", "se": "感叹语", "lk": [[19, "particle · 小品词"]]}, "19": {"w": "off", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ɒf/", "mean": "脱下（Hats off 表示脱帽致敬）", "ch": "Hats off 脱帽致敬", "se": "小品词", "lk": [[18, "exclamation · 感叹语"]]}, "20": {"w": "gentlemen", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈdʒentlmən/", "mean": "先生们", "wb": "gentleman 的复数", "se": "呼语", "lk": [[17, "predicate · 谓语"]]}, "21": {"w": "A", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[22, "exclamation · 感叹语"]]}, "22": {"w": "genius", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈdʒiːniəs/", "mean": "天才（指肖邦）", "se": "感叹语", "lk": [[21, "article · 冠词"], [15, "object of a preposition · 介词宾语"]]}}, "p2": {"0": {"w": "Frédéric", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈfredərɪk ˈʃəʊpæn/", "mean": "弗雷德里克·肖邦", "se": "主语", "lk": [[3, "auxiliary verb · 助动词"], [4, "predicate · 谓语"]], "grp": [0, 1], "head": "Frédéric Chopin"}, "1": {"w": "Chopin", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈfredərɪk ˈʃəʊpæn/", "mean": "弗雷德里克·肖邦", "se": "主语", "lk": [[3, "auxiliary verb · 助动词"], [4, "predicate · 谓语"]], "grp": [0, 1], "head": "Frédéric Chopin"}, "2": {"w": "1810–1849", "pos": "num", "posL": "Numeral · 数词", "ipa": "eighteen ten to eighteen forty-nine", "mean": "1810至1849年", "se": "同位语", "lk": [[1, "subject · 主语"]]}, "3": {"w": "is", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/ɪz/", "mean": "被", "ch": "be considered … 被认为是……", "se": "助动词", "lk": [[4, "predicate · 谓语"]]}, "4": {"w": "considered", "pos": "verb", "posL": "Verb · 动词", "ipa": "/kənˈsɪdəd/", "mean": "被认为是", "ch": "be considered … 被认为是……", "wb": "consider 的过去分词，is considered 意为“被认为是”", "se": "谓语", "lk": [[1, "subject · 主语"], [3, "auxiliary verb · 助动词"], [5, "predicative · 表语"]]}, "5": {"w": "one", "pos": "num", "posL": "Numeral · 数词", "ipa": "/wʌn/", "mean": "其中一位", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "se": "表语", "lk": [[4, "predicate · 谓语"], [6, "preposition · 介词"]]}, "6": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "……当中", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "se": "介词", "lk": [[5, "predicative · 表语"], [9, "object of a preposition · 介词宾语"]]}, "7": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "用在最高级 greatest 前，限定 musicians", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "se": "冠词", "lk": [[8, "attribute · 定语"], [9, "object of a preposition · 介词宾语"]]}, "8": {"w": "greatest", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈɡreɪtɪst/", "mean": "最伟大的", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "wb": "great → greatest（最高级）", "se": "定语", "lk": [[9, "object of a preposition · 介词宾语"]]}, "9": {"w": "musicians", "pos": "noun", "posL": "Noun · 名词", "ipa": "/mjuˈzɪʃənz/", "mean": "音乐家", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "wb": "music 音乐 → musician 音乐家，复数加 -s", "se": "介词宾语", "lk": [[6, "preposition · 介词"], [8, "attribute · 定语"], [11, "attribute · 定语", "in history", "定语"]]}, "10": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……中", "ch": "in history 在历史上", "se": "介词", "lk": [[9, "object of a preposition · 介词宾语"], [11, "object of a preposition · 介词宾语"]]}, "11": {"w": "history", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈhɪstəri/", "mean": "历史", "ch": "in history 在历史上", "se": "介词宾语", "lk": [[10, "preposition · 介词"]]}, "12": {"w": "During", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ˈdjʊərɪŋ/", "mean": "在……期间", "ch": "during his lifetime 在他有生之年", "se": "介词", "lk": [[15, "object of a preposition · 介词宾语"], [18, "predicate · 谓语"]]}, "13": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "ch": "during his lifetime 在他有生之年", "wb": "所有格", "se": "限定词", "lk": [[15, "object of a preposition · 介词宾语"]]}, "14": {"w": "short", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ʃɔːt/", "mean": "短暂的", "ch": "during his lifetime 在他有生之年", "se": "定语", "lk": [[15, "object of a preposition · 介词宾语"]]}, "15": {"w": "lifetime", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈlaɪftaɪm/", "mean": "一生", "ch": "during his lifetime 在他有生之年", "wb": "life 生命 + time 时间 → lifetime 一生", "se": "介词宾语", "lk": [[12, "preposition · 介词"], [14, "attribute · 定语"]]}, "16": {"w": "he", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指肖邦）", "se": "主语", "lk": [[18, "predicate · 谓语"]]}, "17": {"w": "was", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wɒz/", "mean": "被", "ch": "be celebrated as … 被誉为……", "wb": "was 是 be 的过去式，构成被动", "se": "助动词", "lk": [[18, "predicate · 谓语"]]}, "18": {"w": "celebrated", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈselɪbreɪtɪd/", "mean": "受到赞誉", "ch": "be celebrated as … 被誉为……", "wb": "celebrate 的过去分词，was celebrated as 意为“被誉为”", "se": "谓语", "lk": [[16, "subject · 主语"], [17, "auxiliary verb · 助动词"], [19, "preposition · 介词"]]}, "19": {"w": "as", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/æz/", "mean": "为（被誉为）", "ch": "be celebrated as … 被誉为……", "se": "介词", "lk": [[18, "predicate · 谓语"], [20, "object of a preposition · 介词宾语"]]}, "20": {"w": "one", "pos": "num", "posL": "Numeral · 数词", "ipa": "/wʌn/", "mean": "其中一位", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "se": "介词宾语", "lk": [[19, "preposition · 介词"], [21, "preposition · 介词"]]}, "21": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "……当中", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "se": "介词", "lk": [[20, "object of a preposition · 介词宾语"], [25, "object of a preposition · 介词宾语"]]}, "22": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指整个世界", "se": "冠词", "lk": [[23, "attribute · 定语"]]}, "23": {"w": "world’s", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːldz/", "mean": "世界的", "wb": "world’s 为所有格", "se": "定语", "lk": [[25, "object of a preposition · 介词宾语"]]}, "24": {"w": "greatest", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈɡreɪtɪst/", "mean": "最伟大的", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "wb": "great → greatest（最高级）", "se": "定语", "lk": [[25, "object of a preposition · 介词宾语"]]}, "25": {"w": "pianists", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpɪənɪsts/", "mean": "钢琴家（复数）", "ch": "one of the + 最高级 + 复数名词 最……的……之一", "wb": "pianist 钢琴家，复数加 -s", "se": "介词宾语", "lk": [[21, "preposition · 介词"], [23, "attribute · 定语", "the world’s", "定语"], [24, "attribute · 定语"]]}, "26": {"w": "even", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈiːvn/", "mean": "加强“尽管”的语气", "ch": "even though 尽管", "se": "状语", "lk": [[27, "conjunction · 连词"]]}, "27": {"w": "though", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ðəʊ/", "mean": "尽管", "ch": "even though 尽管", "se": "连词", "lk": [[30, "predicate · 谓语"], [18, "predicate · 谓语"]]}, "28": {"w": "he", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指肖邦）", "se": "主语", "lk": [[30, "predicate · 谓语"]]}, "29": {"w": "only", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈəʊnli/", "mean": "只", "se": "状语", "lk": [[30, "predicate · 谓语"]]}, "30": {"w": "gave", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ɡeɪv/", "mean": "举办（音乐会）", "ch": "give a concert 举办音乐会", "wb": "give 的过去式", "se": "谓语", "lk": [[28, "subject · 主语"], [33, "object · 宾语"], [29, "adverbial · 状语"]]}, "31": {"w": "around", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/əˈraʊnd/", "mean": "大约", "se": "状语", "lk": [[32, "attribute · 定语"]]}, "32": {"w": "30", "pos": "num", "posL": "Numeral · 数词", "ipa": "thirty", "mean": "三十", "se": "定语", "lk": [[33, "object · 宾语"]]}, "33": {"w": "concerts", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈkɒnsəts/", "mean": "音乐会", "ch": "give a concert 举办音乐会", "se": "宾语", "lk": [[30, "predicate · 谓语"], [32, "attribute · 定语"]]}, "34": {"w": "He", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指肖邦）", "se": "主语", "lk": [[35, "linking verb · 系动词"]]}, "35": {"w": "was", "pos": "verb", "posL": "Verb · 动词", "ipa": "/wɒz/", "mean": "是", "wb": "was 是 be 的过去式，作系动词", "se": "系动词", "lk": [[34, "subject · 主语"], [39, "predicative · 表语"]]}, "36": {"w": "also", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɔːlsəʊ/", "mean": "也", "se": "状语", "lk": [[35, "linking verb · 系动词"]]}, "37": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一位", "se": "冠词", "lk": [[39, "predicative · 表语"]]}, "38": {"w": "gifted", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈɡɪftɪd/", "mean": "有天赋的", "wb": "gift 天赋 + -ed → gifted 有天赋的", "se": "定语", "lk": [[39, "predicative · 表语"]]}, "39": {"w": "composer", "pos": "noun", "posL": "Noun · 名词", "ipa": "/kəmˈpəʊzə/", "mean": "作曲家", "wb": "compose 创作 + -er 表示做这件事的人", "se": "表语", "lk": [[35, "linking verb · 系动词"], [40, "subject · 主语"]]}, "40": {"w": "who", "pos": "pron", "posL": "Relative pronoun · 关系代词", "ipa": "/huː/", "mean": "指那位作曲家肖邦", "se": "主语", "lk": [[39, "predicative · 表语"], [41, "predicate · 谓语"]]}, "41": {"w": "left", "pos": "verb", "posL": "Verb · 动词", "ipa": "/left/", "mean": "留下", "ch": "leave behind 留下", "wb": "left 是 leave 的过去式", "se": "谓语", "lk": [[40, "subject · 主语"], [42, "particle · 小品词"], [47, "object · 宾语"]]}, "42": {"w": "behind", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/bɪˈhaɪnd/", "mean": "留在身后", "ch": "leave behind 留下", "se": "小品词", "lk": [[41, "predicate · 谓语"]]}, "43": {"w": "more", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/mɔː/", "mean": "多于", "ch": "more than 超过", "se": "定语", "lk": [[45, "attribute · 定语"]]}, "44": {"w": "than", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ðæn/", "mean": "比（more than 表示超过）", "ch": "more than 超过", "se": "介词", "lk": [[43, "attribute · 定语"], [45, "attribute · 定语"]]}, "45": {"w": "200", "pos": "num", "posL": "Numeral · 数词", "ipa": "two hundred", "mean": "两百", "ch": "more than 超过", "se": "定语", "lk": [[47, "object · 宾语"], [43, "attribute · 定语", "more than", "定语"]]}, "46": {"w": "musical", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈmjuːzɪkəl/", "mean": "音乐的", "ch": "musical works 音乐作品", "wb": "music 音乐 + -al → musical 音乐的", "se": "定语", "lk": [[47, "object · 宾语"]]}, "47": {"w": "works", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːks/", "mean": "作品", "ch": "musical works 音乐作品", "se": "宾语", "lk": [[41, "predicate · 谓语"], [46, "attribute · 定语"], [45, "attribute · 定语", "more than 200", "定语"]]}}, "p3": {"0": {"w": "Chopin", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈʃəʊpæn/", "mean": "肖邦", "se": "主语", "lk": [[2, "predicate · 谓语"]]}, "1": {"w": "was", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wɒz/", "mean": "与 born 连用，表示出生", "ch": "be born in … 出生在……", "wb": "be 的过去式，与 born 构成被动形式", "se": "助动词", "lk": [[2, "predicate · 谓语"]]}, "2": {"w": "born", "pos": "verb", "posL": "Verb · 动词", "ipa": "/bɔːn/", "mean": "出生", "ch": "be born in … 出生在……", "wb": "bear 的过去分词，was born 意为“出生”", "se": "谓语", "lk": [[0, "subject · 主语"], [1, "auxiliary verb · 助动词"], [3, "preposition · 介词"]]}, "3": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……地方", "ch": "be born in … 出生在……", "se": "介词", "lk": [[2, "predicate · 谓语"], [5, "object of a preposition · 介词宾语"]]}, "4": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[5, "object of a preposition · 介词宾语"]]}, "5": {"w": "village", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈvɪlɪdʒ/", "mean": "村庄", "se": "介词宾语", "lk": [[3, "preposition · 介词"], [6, "preposition · 介词"]]}, "6": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……（国家）", "se": "介词", "lk": [[5, "object of a preposition · 介词宾语"], [7, "object of a preposition · 介词宾语"]]}, "7": {"w": "Poland", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈpəʊlənd/", "mean": "波兰", "se": "介词宾语", "lk": [[6, "preposition · 介词"]]}, "8": {"w": "He", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指肖邦）", "se": "主语", "lk": [[10, "predicate · 谓语"]]}, "9": {"w": "didn’t", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/ˈdɪdnt/", "mean": "没有", "ch": "not … until … 直到……才……", "wb": "didn’t = did not，后接动词原形", "se": "助动词", "lk": [[10, "predicate · 谓语"], [13, "conjunction · 连词"]]}, "10": {"w": "attend", "pos": "verb", "posL": "Verb · 动词", "ipa": "/əˈtend/", "mean": "就读", "ch": "not … until … 直到……才……", "se": "谓语", "lk": [[8, "subject · 主语"], [9, "auxiliary verb · 助动词"], [12, "object · 宾语"]]}, "11": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "ch": "music school 音乐学校", "se": "定语", "lk": [[12, "object · 宾语"]]}, "12": {"w": "school", "pos": "noun", "posL": "Noun · 名词", "ipa": "/skuːl/", "mean": "学校", "ch": "music school 音乐学校", "se": "宾语", "lk": [[10, "predicate · 谓语"], [11, "attribute · 定语"]]}, "13": {"w": "until", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənˈtɪl/", "mean": "直到……时（与 didn’t 连用，合译为“直到……才”）", "ch": "not … until … 直到……才……", "se": "连词", "lk": [[10, "predicate · 谓语"], [15, "linking verb · 系动词"]]}, "14": {"w": "he", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指肖邦）", "se": "主语", "lk": [[15, "linking verb · 系动词"]]}, "15": {"w": "was", "pos": "verb", "posL": "Verb · 动词", "ipa": "/wɒz/", "mean": "是（……岁）", "wb": "was 是 be 的过去式，作系动词", "se": "系动词", "lk": [[14, "subject · 主语"], [16, "predicative · 表语"]]}, "16": {"w": "16", "pos": "num", "posL": "Numeral · 数词", "ipa": "sixteen", "mean": "十六岁", "se": "表语", "lk": [[15, "linking verb · 系动词"]]}, "17": {"w": "but", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/bʌt/", "mean": "但是", "se": "连词", "lk": [[10, "predicate · 谓语"], [19, "predicate · 谓语"]]}, "18": {"w": "soon", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/suːn/", "mean": "很快", "se": "状语", "lk": [[19, "predicate · 谓语"]]}, "19": {"w": "outdid", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˌaʊtˈdɪd/", "mean": "超过", "wb": "outdid 是 outdo 的过去式", "se": "谓语", "lk": [[8, "subject · 主语"], [21, "object · 宾语"], [18, "adverbial · 状语"]]}, "20": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "wb": "所有格", "se": "限定词", "lk": [[21, "object · 宾语"]]}, "21": {"w": "teachers", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈtiːtʃəz/", "mean": "老师", "se": "宾语", "lk": [[19, "predicate · 谓语"], [20, "determiner · 限定词"]]}, "22": {"w": "His", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "wb": "所有格", "se": "限定词", "lk": [[23, "subject · 主语"]]}, "23": {"w": "parents", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpeərənts/", "mean": "父母", "se": "主语", "lk": [[24, "predicate · 谓语"]]}, "24": {"w": "sent", "pos": "verb", "posL": "Verb · 动词", "ipa": "/sent/", "mean": "送……去", "ch": "send sb to … 送某人去……", "wb": "sent 是 send 的过去式", "se": "谓语", "lk": [[23, "subject · 主语"], [25, "object · 宾语"], [26, "preposition · 介词"], [29, "time adverbial · 时间状语", "in 1829", "时间状语"], [31, "purpose adverbial · 目的状语", "to widen his musical experience", "目的状语"]]}, "25": {"w": "him", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hɪm/", "mean": "他（指肖邦）", "ch": "send sb to … 送某人去……", "se": "宾语", "lk": [[24, "predicate · 谓语"]]}, "26": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "到……去", "ch": "send sb to … 送某人去……", "se": "介词", "lk": [[24, "predicate · 谓语"], [27, "object of a preposition · 介词宾语"]]}, "27": {"w": "Vienna", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/viˈenə/", "mean": "维也纳", "ch": "send sb to … 送某人去……", "se": "介词宾语", "lk": [[26, "preposition · 介词"]]}, "28": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……年", "se": "介词", "lk": [[24, "predicate · 谓语"], [29, "object of a preposition · 介词宾语"]]}, "29": {"w": "1829", "pos": "num", "posL": "Numeral · 数词", "ipa": "eighteen twenty-nine", "mean": "1829年", "se": "介词宾语", "lk": [[28, "preposition · 介词"]]}, "30": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式标记", "ipa": "/tə/", "mean": "为了", "ch": "widen one’s experience 拓宽阅历", "se": "不定式", "lk": [[31, "purpose adverbial · 目的状语"]]}, "31": {"w": "widen", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈwaɪdən/", "mean": "拓宽", "ch": "widen one’s experience 拓宽阅历", "wb": "wide 宽的 → widen 拓宽（去 e 加 -en）", "se": "目的状语", "lk": [[24, "predicate · 谓语"], [34, "object · 宾语"]]}, "32": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "ch": "widen one’s experience 拓宽阅历", "wb": "所有格", "se": "限定词", "lk": [[34, "object · 宾语"]]}, "33": {"w": "musical", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈmjuːzɪkəl/", "mean": "音乐的", "ch": "widen one’s experience 拓宽阅历", "wb": "music 音乐 + -al → musical 音乐的", "se": "定语", "lk": [[34, "object · 宾语"]]}, "34": {"w": "experience", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ɪkˈspɪəriəns/", "mean": "阅历（这里指音乐方面的经历和见识）", "ch": "widen one’s experience 拓宽阅历", "se": "宾语", "lk": [[31, "purpose adverbial · 目的状语"], [33, "attribute · 定语"]]}, "35": {"w": "By", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/baɪ/", "mean": "到……时（已经）", "ch": "by 1832 到 1832 年时", "se": "介词", "lk": [[36, "object of a preposition · 介词宾语"], [39, "predicate · 谓语"]]}, "36": {"w": "1832", "pos": "num", "posL": "Numeral · 数词", "ipa": "eighteen thirty-two", "mean": "1832年", "ch": "by 1832 到 1832 年时", "se": "介词宾语", "lk": [[35, "preposition · 介词"]]}, "37": {"w": "he", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指肖邦）", "se": "主语", "lk": [[39, "predicate · 谓语"]]}, "38": {"w": "had", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/hæd/", "mean": "已经", "wb": "have 的过去式，与 made 构成过去完成时", "se": "助动词", "lk": [[39, "predicate · 谓语"]]}, "39": {"w": "made", "pos": "verb", "posL": "Verb · 动词", "ipa": "/meɪd/", "mean": "前往（与后几词连用）", "ch": "make one’s way to … 前往……", "wb": "make 的过去分词", "se": "谓语", "lk": [[37, "subject · 主语"], [38, "auxiliary verb · 助动词"], [41, "object · 宾语"]]}, "40": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（指肖邦）", "ch": "make one’s way to … 前往……", "se": "限定词", "lk": [[41, "object · 宾语"]]}, "41": {"w": "way", "pos": "noun", "posL": "Noun · 名词", "ipa": "/weɪ/", "mean": "路，路途", "ch": "make one’s way to … 前往……", "se": "宾语", "lk": [[39, "predicate · 谓语"], [42, "preposition · 介词"]]}, "42": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "到……去", "ch": "make one’s way to … 前往……", "se": "介词", "lk": [[39, "predicate · 谓语"], [43, "object of a preposition · 介词宾语"]]}, "43": {"w": "Paris", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈpærɪs/", "mean": "巴黎", "ch": "make one’s way to … 前往……", "se": "介词宾语", "lk": [[42, "preposition · 介词"], [45, "appositive · 同位语"]]}, "44": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "这（特指）", "se": "冠词", "lk": [[45, "appositive · 同位语"]]}, "45": {"w": "city", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈsɪti/", "mean": "城市", "se": "同位语", "lk": [[43, "object of a preposition · 介词宾语"], [48, "relative clause · 定语从句", "that he would call home", "定语从句"]]}, "46": {"w": "that", "pos": "pron", "posL": "Relative pronoun · 关系代词", "ipa": "/ðæt/", "mean": "指巴黎，在从句中作 call 的宾语", "ch": "call a place home 把某地当作家", "se": "宾语", "lk": [[45, "appositive · 同位语"], [49, "predicate · 谓语"], [50, "object complement · 宾语补足语"]]}, "47": {"w": "he", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指肖邦）", "se": "主语", "lk": [[49, "predicate · 谓语"]]}, "48": {"w": "would", "pos": "aux", "posL": "Modal verb · 情态动词", "ipa": "/wʊd/", "mean": "将会", "wb": "will 的过去式，表过去将来", "se": "情态动词", "lk": [[49, "predicate · 谓语"]]}, "49": {"w": "call", "pos": "verb", "posL": "Verb · 动词", "ipa": "/kɔːl/", "mean": "把……当作（家）", "ch": "call a place home 把某地当作家", "se": "谓语", "lk": [[47, "subject · 主语"], [46, "object · 宾语"], [50, "object complement · 宾语补足语"], [51, "time adverbial · 时间状语", "for the rest of his life", "时间状语"]]}, "50": {"w": "home", "pos": "noun", "posL": "Noun · 名词", "ipa": "/həʊm/", "mean": "家，定居之处", "ch": "call a place home 把某地当作家", "se": "宾语补足语", "lk": [[49, "predicate · 谓语"], [46, "object · 宾语"]]}, "51": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "持续（一段时间）", "ch": "for the rest of his life 在他的余生中", "se": "介词", "lk": [[49, "predicate · 谓语"], [53, "object of a preposition · 介词宾语"]]}, "52": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指余下的部分", "ch": "for the rest of his life 在他的余生中", "se": "冠词", "lk": [[53, "object of a preposition · 介词宾语"]]}, "53": {"w": "rest", "pos": "noun", "posL": "Noun · 名词", "ipa": "/rest/", "mean": "剩余部分", "ch": "for the rest of his life 在他的余生中", "se": "介词宾语", "lk": [[51, "preposition · 介词"], [54, "preposition · 介词"]]}, "54": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "……的", "ch": "for the rest of his life 在他的余生中", "se": "介词", "lk": [[53, "object of a preposition · 介词宾语"], [56, "object of a preposition · 介词宾语"]]}, "55": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "ch": "for the rest of his life 在他的余生中", "wb": "所有格", "se": "限定词", "lk": [[56, "object of a preposition · 介词宾语"]]}, "56": {"w": "life", "pos": "noun", "posL": "Noun · 名词", "ipa": "/laɪf/", "mean": "一生", "ch": "for the rest of his life 在他的余生中", "se": "介词宾语", "lk": [[54, "preposition · 介词"]]}}, "p4": {"0": {"w": "Chopin", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈʃəʊpæn/", "mean": "肖邦", "se": "主语", "lk": [[1, "linking verb · 系动词"]]}, "1": {"w": "was", "pos": "verb", "posL": "Verb · 动词", "ipa": "/wɒz/", "mean": "是", "wb": "was 是 be 的过去式，作系动词", "se": "系动词", "lk": [[0, "subject · 主语"], [6, "predicative · 表语"], [12, "predicative · 表语"]]}, "2": {"w": "not", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/nɒt/", "mean": "与后词合译为不仅", "ch": "not only … but also … 不仅……而且……", "se": "状语", "lk": [[3, "adverbial · 状语"], [7, "conjunction · 连词"]]}, "3": {"w": "only", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈəʊnli/", "mean": "与前词合译为不仅", "ch": "not only … but also … 不仅……而且……", "se": "状语", "lk": [[2, "adverbial · 状语"], [8, "adverbial · 状语"]]}, "4": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一位", "se": "冠词", "lk": [[6, "predicative · 表语"]]}, "5": {"w": "great", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɡreɪt/", "mean": "伟大的", "se": "定语", "lk": [[6, "predicative · 表语"]]}, "6": {"w": "pianist", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpɪənɪst/", "mean": "钢琴家", "wb": "piano 钢琴 → pianist 钢琴家", "se": "表语", "lk": [[1, "linking verb · 系动词"], [12, "predicative · 表语"]]}, "7": {"w": "but", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/bʌt/", "mean": "与后词合译为而且", "ch": "not only … but also … 不仅……而且……", "se": "连词", "lk": [[3, "adverbial · 状语"], [8, "adverbial · 状语"]]}, "8": {"w": "also", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɔːlsəʊ/", "mean": "与前词合译为而且", "ch": "not only … but also … 不仅……而且……", "se": "状语", "lk": [[7, "conjunction · 连词"], [12, "predicative · 表语"]]}, "9": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一位", "se": "冠词", "lk": [[12, "predicative · 表语"]]}, "10": {"w": "respected", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/rɪˈspektɪd/", "mean": "受人尊敬的", "wb": "过去分词作形容词", "se": "定语", "lk": [[12, "predicative · 表语"]]}, "11": {"w": "piano", "pos": "noun", "posL": "Noun · 名词", "ipa": "/piˈænəʊ/", "mean": "钢琴", "ch": "piano teacher 钢琴教师", "se": "定语", "lk": [[12, "predicative · 表语"]], "wb": "名词修饰 teacher，说明所教的乐器"}, "12": {"w": "teacher", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈtiːtʃə/", "mean": "老师", "ch": "piano teacher 钢琴教师", "se": "表语", "lk": [[1, "linking verb · 系动词"], [6, "predicative · 表语"]]}, "13": {"w": "He", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/hiː/", "mean": "他（指肖邦）", "se": "主语", "lk": [[15, "predicate · 谓语"]]}, "14": {"w": "often", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɒfn/", "mean": "经常", "se": "状语", "lk": [[15, "predicate · 谓语"]]}, "15": {"w": "told", "pos": "verb", "posL": "Verb · 动词", "ipa": "/təʊld/", "mean": "告诉", "wb": "told 是 tell 的过去式", "se": "谓语", "lk": [[13, "subject · 主语"], [17, "indirect object · 间接宾语"], [22, "direct speech · 直接引语", "Put all your soul into it", "直接引语"], [26, "direct speech · 直接引语", "Play the way you feel", "直接引语"]]}, "16": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "wb": "所有格", "se": "限定词", "lk": [[17, "indirect object · 间接宾语"]]}, "17": {"w": "students", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈstjuːdnts/", "mean": "学生们", "se": "间接宾语", "lk": [[15, "predicate · 谓语"], [22, "direct speech · 直接引语", "Put all your soul into it", "直接引语"]]}, "18": {"w": "Put", "pos": "verb", "posL": "Verb · 动词", "ipa": "/pʊt/", "mean": "投入", "ch": "put one’s soul into sth 全身心投入某事", "se": "谓语", "lk": [[21, "object · 宾语"], [22, "preposition · 介词"]]}, "19": {"w": "all", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ɔːl/", "mean": "全部的", "ch": "put one’s soul into sth 全身心投入某事", "se": "限定词", "lk": [[21, "object · 宾语"]]}, "20": {"w": "your", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/jɔː(r)/", "mean": "你们的（指肖邦的学生）", "ch": "put one’s soul into sth 全身心投入某事", "wb": "所有格", "se": "限定词", "lk": [[21, "object · 宾语"]]}, "21": {"w": "soul", "pos": "noun", "posL": "Noun · 名词", "ipa": "/səʊl/", "mean": "心力和感情", "ch": "put one’s soul into sth 全身心投入某事", "se": "宾语", "lk": [[18, "predicate · 谓语"], [22, "preposition · 介词"]]}, "22": {"w": "into", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ˈɪntuː/", "mean": "到……里", "ch": "put one’s soul into sth 全身心投入某事", "se": "介词", "lk": [[18, "predicate · 谓语"], [21, "object · 宾语"], [23, "object of a preposition · 介词宾语"]]}, "23": {"w": "it", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɪt/", "mean": "指演奏这件事（下句用 Play 说清楚）", "ch": "put one’s soul into sth 全身心投入某事", "se": "介词宾语", "lk": [[22, "preposition · 介词"], [24, "predicate · 谓语"]]}, "24": {"w": "Play", "pos": "verb", "posL": "Verb · 动词", "ipa": "/pleɪ/", "mean": "演奏", "ch": "play the way you feel 按自己的感受来演奏", "se": "谓语", "lk": [[26, "manner adverbial · 方式状语", "the way you feel", "方式状语"]]}, "25": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指后面说的方式", "ch": "play the way you feel 按自己的感受来演奏", "se": "冠词", "lk": [[26, "manner adverbial · 方式状语"]]}, "26": {"w": "way", "pos": "noun", "posL": "Noun · 名词", "ipa": "/weɪ/", "mean": "方式，指演奏的方式", "ch": "play the way you feel 按自己的感受来演奏", "se": "方式状语", "lk": [[24, "predicate · 谓语"], [28, "relative clause · 定语从句", "you feel", "定语从句"]]}, "27": {"w": "you", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/juː/", "mean": "你们（指肖邦的学生）", "ch": "play the way you feel 按自己的感受来演奏", "se": "主语", "lk": [[28, "predicate · 谓语"]]}, "28": {"w": "feel", "pos": "verb", "posL": "Verb · 动词", "ipa": "/fiːl/", "mean": "感受，体会", "ch": "play the way you feel 按自己的感受来演奏", "se": "谓语", "lk": [[27, "subject · 主语"], [26, "manner adverbial · 方式状语"]]}, "29": {"w": "This", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ðɪs/", "mean": "刚才那两句叮嘱", "se": "主语", "lk": [[30, "linking verb · 系动词"], [18, "direct speech · 直接引语", "Put all your soul into it"], [24, "direct speech · 直接引语", "Play the way you feel"]]}, "30": {"w": "is", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[29, "subject · 主语"], [31, "predicative · 表语"]]}, "31": {"w": "advice", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ədˈvaɪs/", "mean": "建议", "se": "表语", "lk": [[30, "linking verb · 系动词"], [35, "relative clause · 定语从句", "that is still followed by musicians today", "定语从句"]]}, "32": {"w": "that", "pos": "pron", "posL": "Relative pronoun · 关系代词", "ipa": "/ðæt/", "mean": "指前面说的建议", "se": "主语", "lk": [[31, "predicative · 表语"], [35, "predicate · 谓语"]]}, "33": {"w": "is", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/ɪz/", "mean": "被", "ch": "be followed by sb 得到某人的遵循", "se": "助动词", "lk": [[35, "predicate · 谓语"]]}, "34": {"w": "still", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/stɪl/", "mean": "仍然", "se": "状语", "lk": [[35, "predicate · 谓语"]]}, "35": {"w": "followed", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈfɒləʊd/", "mean": "遵循，照着做", "ch": "be followed by sb 得到某人的遵循", "wb": "follow 的过去分词（被动）", "se": "谓语", "lk": [[32, "subject · 主语"], [33, "auxiliary verb · 助动词"], [36, "preposition · 介词"], [34, "adverbial · 状语"]]}, "36": {"w": "by", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/baɪ/", "mean": "由……", "ch": "be followed by sb 得到某人的遵循", "se": "介词", "lk": [[35, "predicate · 谓语"], [37, "object of a preposition · 介词宾语"]]}, "37": {"w": "musicians", "pos": "noun", "posL": "Noun · 名词", "ipa": "/mjuˈzɪʃənz/", "mean": "音乐家", "ch": "be followed by sb 得到某人的遵循", "wb": "music 音乐 → musician 音乐家，复数加 -s", "se": "介词宾语", "lk": [[36, "preposition · 介词"]]}, "38": {"w": "today", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/təˈdeɪ/", "mean": "如今", "se": "时间状语", "lk": [[35, "predicate · 谓语"]]}}, "p5": {"0": {"w": "Polish", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈpəʊlɪʃ/", "mean": "波兰的", "ch": "Polish folk music 波兰民间音乐", "se": "定语", "lk": [[2, "subject · 主语"]]}, "1": {"w": "folk", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/fəʊk/", "mean": "民间的", "ch": "Polish folk music 波兰民间音乐", "se": "定语", "lk": [[2, "subject · 主语"]]}, "2": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "ch": "Polish folk music 波兰民间音乐", "se": "主语", "lk": [[3, "linking verb · 系动词"], [5, "predicative · 表语"]]}, "3": {"w": "was", "pos": "verb", "posL": "Verb · 动词", "ipa": "/wɒz/", "mean": "是", "wb": "was 是 be 的过去式，作系动词", "se": "系动词", "lk": [[2, "subject · 主语"], [5, "predicative · 表语"]]}, "4": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一种", "ch": "a kind of … 一种……", "se": "冠词", "lk": [[5, "predicative · 表语"]]}, "5": {"w": "kind", "pos": "noun", "posL": "Noun · 名词", "ipa": "/kaɪnd/", "mean": "种类", "ch": "a kind of … 一种……", "se": "表语", "lk": [[3, "linking verb · 系动词"], [6, "preposition · 介词"]]}, "6": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "与前两词合译为一种", "ch": "a kind of … 一种……", "se": "介词", "lk": [[5, "predicative · 表语"], [7, "object of a preposition · 介词宾语"]]}, "7": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐（指民间音乐所属的大类）", "ch": "a kind of … 一种……", "se": "介词宾语", "lk": [[6, "preposition · 介词"], [8, "object of a preposition · 介词宾语"]]}, "8": {"w": "that", "pos": "pron", "posL": "Relative pronoun · 关系代词", "ipa": "/ðæt/", "mean": "指那种音乐，在从句中作 on 的宾语", "ch": "look down on … 看不起……", "se": "介词宾语", "lk": [[7, "object of a preposition · 介词宾语"], [11, "predicate · 谓语"], [13, "preposition · 介词"]]}, "9": {"w": "some", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/sʌm/", "mean": "一些", "se": "限定词", "lk": [[10, "subject · 主语"]]}, "10": {"w": "people", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpiːpl/", "mean": "人们", "se": "主语", "lk": [[11, "predicate · 谓语"]]}, "11": {"w": "looked", "pos": "verb", "posL": "Verb · 动词", "ipa": "/lʊkt/", "mean": "轻视（looked down on 合起来表达）", "ch": "look down on … 看不起……", "wb": "look 的过去式", "se": "谓语", "lk": [[10, "subject · 主语"], [12, "particle · 小品词"], [13, "preposition · 介词"]]}, "12": {"w": "down", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/daʊn/", "mean": "与 looked、on 一起表示“轻视”", "ch": "look down on … 看不起……", "se": "小品词", "lk": [[11, "predicate · 谓语"], [13, "preposition · 介词"]]}, "13": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "引出被轻视的对象", "ch": "look down on … 看不起……", "se": "介词", "lk": [[11, "predicate · 谓语"], [8, "object of a preposition · 介词宾语"]]}, "14": {"w": "at", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ət/", "mean": "在……", "ch": "at the time 在当时", "se": "介词", "lk": [[11, "predicate · 谓语"], [16, "object of a preposition · 介词宾语", "time—it", "介词宾语"]]}, "15": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指当时", "ch": "at the time 在当时", "se": "冠词", "lk": [[16, "object of a preposition · 介词宾语", "time—it", "介词宾语"]]}, "16": {"w": "time—it", "pos": "noun", "posL": "Noun / pronoun · 名词／代词", "ipa": "/taɪm/ — /ɪt/", "mean": "time 指当时，即有些人轻视波兰民间音乐的年代。it 指波兰民间音乐。", "ch": "at the time 在当时", "se": "介词宾语＋主语", "lk": [[14, "preposition · 介词"], [15, "article · 冠词"], [17, "auxiliary verb · 助动词"], [18, "predicate · 谓语"], [2, "subject · 主语", "Polish folk music", "主语"]]}, "17": {"w": "was", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wɒz/", "mean": "被", "ch": "be seen as … 被看作……", "wb": "be 的过去式，与 seen 构成被动语态", "se": "助动词", "lk": [[18, "predicate · 谓语"]]}, "18": {"w": "seen", "pos": "verb", "posL": "Verb · 动词", "ipa": "/siːn/", "mean": "看待", "ch": "be seen as … 被看作……", "wb": "see 的过去分词，was seen as 意为“被看作”", "se": "谓语", "lk": [[16, "subject · 主语", "time—it", "主语"], [17, "auxiliary verb · 助动词"], [21, "predicative · 表语", "as too simple and common", "表语"]]}, "19": {"w": "as", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/æz/", "mean": "引出人们当时的评价", "ch": "be seen as … 被看作……", "se": "介词", "lk": [[18, "predicate · 谓语"], [21, "predicative · 表语", "too simple and common", "表语"]]}, "20": {"w": "too", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/tuː/", "mean": "太", "se": "状语", "lk": [[21, "predicative · 表语"], [23, "predicative · 表语"]]}, "21": {"w": "simple", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈsɪmpəl/", "mean": "简单的", "se": "表语", "lk": [[18, "predicate · 谓语"], [20, "adverbial · 状语"], [19, "preposition · 介词"], [23, "predicative · 表语"]]}, "22": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ænd/", "mean": "和", "se": "连词", "lk": [[21, "predicative · 表语"], [23, "predicative · 表语"]]}, "23": {"w": "common", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈkɒmən/", "mean": "平常的（在当时的人看来不够特别）", "se": "表语", "lk": [[18, "predicate · 谓语"], [20, "adverbial · 状语"], [19, "preposition · 介词"], [21, "predicative · 表语"]]}, "24": {"w": "But", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/bʌt/", "mean": "但是", "se": "连词", "lk": [[26, "linking verb · 系动词"]]}, "25": {"w": "it", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɪt/", "mean": "它，指波兰民间音乐", "se": "主语", "lk": [[26, "linking verb · 系动词"], [2, "referent · 指代对象", "Polish folk music"]]}, "26": {"w": "became", "pos": "verb", "posL": "Verb · 动词", "ipa": "/bɪˈkeɪm/", "mean": "成为", "wb": "became 是 become 的过去式", "se": "系动词", "lk": [[25, "subject · 主语"], [29, "predicative · 表语"]]}, "27": {"w": "an", "pos": "det", "posL": "Article · 冠词", "ipa": "/ən/", "mean": "一个", "se": "冠词", "lk": [[29, "predicative · 表语"]]}, "28": {"w": "important", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɪmˈpɔːtənt/", "mean": "重要的", "ch": "a characteristic of … ……的一个特征", "se": "定语", "lk": [[29, "predicative · 表语"]]}, "29": {"w": "characteristic", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˌkærəktəˈrɪstɪk/", "mean": "特色", "ch": "a characteristic of … ……的一个特征", "se": "表语", "lk": [[26, "linking verb · 系动词"], [30, "preposition · 介词"]]}, "30": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "……的", "ch": "a characteristic of … ……的一个特征", "se": "介词", "lk": [[29, "predicative · 表语"], [32, "object of a preposition · 介词宾语"]]}, "31": {"w": "Chopin’s", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈʃəʊpænz/", "mean": "肖邦的", "wb": "Chopin + ’s 表示所属", "se": "定语", "lk": [[32, "object of a preposition · 介词宾语"]]}, "32": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "se": "介词宾语", "lk": [[30, "preposition · 介词"]]}, "33": {"w": "His", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "ch": "the use of … 对……的运用", "wb": "所有格", "se": "限定词", "lk": [[34, "subject · 主语"]]}, "34": {"w": "use", "pos": "noun", "posL": "Noun · 名词", "ipa": "/juːs/", "mean": "运用", "ch": "the use of … 对……的运用", "se": "主语", "lk": [[39, "predicate · 谓语"], [35, "preposition · 介词"]]}, "35": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "引出所运用的音乐", "ch": "the use of … 对……的运用", "se": "介词", "lk": [[34, "subject · 主语"], [38, "object of a preposition · 介词宾语"]]}, "36": {"w": "Polish", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈpəʊlɪʃ/", "mean": "波兰的", "ch": "Polish folk music 波兰民间音乐", "se": "定语", "lk": [[38, "object of a preposition · 介词宾语"]]}, "37": {"w": "folk", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/fəʊk/", "mean": "民间的", "ch": "Polish folk music 波兰民间音乐", "se": "定语", "lk": [[38, "object of a preposition · 介词宾语"]]}, "38": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "ch": "Polish folk music 波兰民间音乐", "se": "介词宾语", "lk": [[35, "preposition · 介词"]]}, "39": {"w": "caused", "pos": "verb", "posL": "Verb · 动词", "ipa": "/kɔːzd/", "mean": "使得", "ch": "cause sb to do sth 使某人做某事", "wb": "caused 是过去式", "se": "谓语", "lk": [[34, "subject · 主语", "His use of Polish folk music", "主语"], [40, "object · 宾语"], [43, "object complement · 宾语补足语", "to see it as a valuable art form", "宾语补足语"]]}, "40": {"w": "people", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpiːpl/", "mean": "人们", "ch": "cause sb to do sth 使某人做某事", "se": "宾语", "lk": [[39, "predicate · 谓语"], [42, "object complement · 宾语补足语"]]}, "41": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式标记", "ipa": "/tə/", "mean": "不定式符号", "ch": "cause sb to do sth 使某人做某事", "se": "不定式", "lk": [[42, "object complement · 宾语补足语"]]}, "42": {"w": "see", "pos": "verb", "posL": "Verb · 动词", "ipa": "/siː/", "mean": "看待", "ch": "cause sb to do sth 使某人做某事", "se": "宾语补足语", "lk": [[39, "predicate · 谓语"], [43, "object · 宾语"], [44, "preposition · 介词"]]}, "43": {"w": "it", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɪt/", "mean": "它，指波兰民间音乐", "ch": "see sth as … 把某物看作……", "se": "宾语", "lk": [[42, "object complement · 宾语补足语"], [38, "referent · 指代对象", "Polish folk music", "指代对象"]]}, "44": {"w": "as", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/æz/", "mean": "引出把它看作什么", "ch": "see sth as … 把某物看作……", "se": "介词", "lk": [[42, "object complement · 宾语补足语"], [43, "object · 宾语"], [48, "object of a preposition · 介词宾语", "a valuable art form", "介词宾语"]]}, "45": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一种", "se": "冠词", "lk": [[48, "object of a preposition · 介词宾语"]]}, "46": {"w": "valuable", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈvæljuəbl/", "mean": "有价值的", "wb": "value 价值 → valuable 有价值的", "se": "定语", "lk": [[48, "object of a preposition · 介词宾语"]]}, "47": {"w": "art", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ɑːt/", "mean": "艺术", "ch": "art form 艺术形式", "se": "定语", "lk": [[48, "object of a preposition · 介词宾语"]]}, "48": {"w": "form", "pos": "noun", "posL": "Noun · 名词", "ipa": "/fɔːm/", "mean": "形式", "ch": "art form 艺术形式", "se": "介词宾语", "lk": [[44, "preposition · 介词"], [46, "attribute · 定语"]]}}, "p6": {"0": {"w": "His", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "wb": "所有格", "se": "限定词", "lk": [[1, "subject · 主语"]]}, "1": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "se": "主语", "lk": [[3, "predicate · 谓语"]]}, "2": {"w": "also", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɔːlsəʊ/", "mean": "也", "se": "状语", "lk": [[3, "predicate · 谓语"]]}, "3": {"w": "helped", "pos": "verb", "posL": "Verb · 动词", "ipa": "/helpt/", "mean": "有助于", "ch": "help (to) do sth 帮助做某事", "wb": "helped 是过去式", "se": "谓语", "lk": [[1, "subject · 主语"], [4, "object · 宾语"]]}, "4": {"w": "build", "pos": "verb", "posL": "Verb · 动词", "ipa": "/bɪld/", "mean": "建设，凝聚", "ch": "help (to) do sth 帮助做某事", "se": "宾语", "lk": [[3, "predicate · 谓语"], [6, "object · 宾语"]]}, "5": {"w": "a", "pos": "det", "posL": "Article · 冠词", "ipa": "/ə/", "mean": "一个", "se": "冠词", "lk": [[6, "object · 宾语"]]}, "6": {"w": "nation", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈneɪʃən/", "mean": "国家（指波兰）", "se": "宾语", "lk": [[4, "object · 宾语"], [7, "subject · 主语"]]}, "7": {"w": "which", "pos": "pron", "posL": "Relative pronoun · 关系代词", "ipa": "/wɪtʃ/", "mean": "指前面说的国家", "se": "主语", "lk": [[6, "object · 宾语"], [9, "predicate · 谓语"]]}, "8": {"w": "was", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/wɒz/", "mean": "被", "ch": "be divided up by … 被……瓜分", "wb": "be 的过去式，与 divided 构成被动语态", "se": "助动词", "lk": [[9, "predicate · 谓语"]]}, "9": {"w": "divided", "pos": "verb", "posL": "Verb · 动词", "ipa": "/dɪˈvaɪdɪd/", "mean": "瓜分", "ch": "be divided up by … 被……瓜分", "wb": "divide 的过去分词，was divided up 意为“被瓜分”", "se": "谓语", "lk": [[7, "subject · 主语"], [8, "auxiliary verb · 助动词"], [10, "particle · 小品词"]]}, "10": {"w": "up", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ʌp/", "mean": "分开（divide up 表示瓜分）", "ch": "be divided up by … 被……瓜分", "se": "小品词", "lk": [[9, "predicate · 谓语"]]}, "11": {"w": "by", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/baɪ/", "mean": "由……", "ch": "be divided up by … 被……瓜分", "se": "介词", "lk": [[9, "predicate · 谓语"], [13, "object of a preposition · 介词宾语"]]}, "12": {"w": "other", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈʌðə/", "mean": "其他的", "se": "定语", "lk": [[13, "object of a preposition · 介词宾语"]]}, "13": {"w": "countries", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈkʌntriz/", "mean": "国家", "se": "介词宾语", "lk": [[11, "preposition · 介词"]]}, "14": {"w": "By", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/baɪ/", "mean": "通过", "ch": "by doing sth 通过做某事", "se": "介词", "lk": [[15, "object of a preposition · 介词宾语", "using Polish folk music", "介词宾语"], [20, "linking verb · 系动词"]]}, "15": {"w": "using", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈjuːzɪŋ/", "mean": "运用", "ch": "by doing sth 通过做某事", "wb": "using 是动名词", "se": "介词宾语", "lk": [[14, "preposition · 介词"], [18, "object · 宾语"]]}, "16": {"w": "Polish", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈpəʊlɪʃ/", "mean": "波兰的", "ch": "Polish folk music 波兰民间音乐", "se": "定语", "lk": [[18, "object · 宾语"]]}, "17": {"w": "folk", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/fəʊk/", "mean": "民间的", "ch": "Polish folk music 波兰民间音乐", "se": "定语", "lk": [[18, "object · 宾语"]]}, "18": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "ch": "Polish folk music 波兰民间音乐", "se": "宾语", "lk": [[15, "object of a preposition · 介词宾语"]]}, "19": {"w": "Chopin", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈʃəʊpæn/", "mean": "肖邦", "se": "主语", "lk": [[20, "linking verb · 系动词"]]}, "20": {"w": "seemed", "pos": "verb", "posL": "Verb · 动词", "ipa": "/siːmd/", "mean": "似乎", "ch": "seem to be doing sth 似乎正在做某事", "wb": "seemed 是过去式", "se": "系动词", "lk": [[19, "subject · 主语"], [23, "predicative · 表语"]]}, "21": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式标记", "ipa": "/tə/", "mean": "不定式符号", "ch": "seem to be doing sth 似乎正在做某事", "se": "不定式", "lk": [[22, "auxiliary verb · 助动词"]]}, "22": {"w": "be", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/bi/", "mean": "正在", "ch": "seem to be doing sth 似乎正在做某事", "se": "助动词", "lk": [[23, "predicative · 表语"]]}, "23": {"w": "saying", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈseɪɪŋ/", "mean": "说，表达", "ch": "seem to be doing sth 似乎正在做某事", "wb": "saying 是现在分词", "se": "表语", "lk": [[20, "linking verb · 系动词"], [22, "auxiliary verb · 助动词"], [24, "preposition · 介词"], [26, "object of a preposition · 介词宾语"], [31, "direct speech · 直接引语", "We are our own country with our own culture", "直接引语"], [40, "direct speech · 直接引语", "We are our own people", "直接引语"]]}, "24": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "对……", "ch": "say sth to sb 对某人说某事", "se": "介词", "lk": [[23, "predicative · 表语"], [26, "object of a preposition · 介词宾语"]]}, "25": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指整个世界", "ch": "say sth to sb 对某人说某事", "se": "冠词", "lk": [[26, "object of a preposition · 介词宾语"]]}, "26": {"w": "world", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːld/", "mean": "世界", "ch": "say sth to sb 对某人说某事", "se": "介词宾语", "lk": [[24, "preposition · 介词"]]}, "27": {"w": "We", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/wiː/", "mean": "我们（指波兰人）", "se": "主语", "lk": [[28, "linking verb · 系动词"]]}, "28": {"w": "are", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ɑː/", "mean": "是", "se": "系动词", "lk": [[27, "subject · 主语"], [31, "predicative · 表语"]]}, "29": {"w": "our", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/ˈaʊə/", "mean": "我们的（波兰人的）", "ch": "our own … 我们自己的……", "wb": "所有格", "se": "限定词", "lk": [[31, "predicative · 表语"]]}, "30": {"w": "own", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/əʊn/", "mean": "自己的", "ch": "our own … 我们自己的……", "se": "定语", "lk": [[31, "predicative · 表语"]]}, "31": {"w": "country", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈkʌntri/", "mean": "国家", "ch": "our own … 我们自己的……", "se": "表语", "lk": [[28, "linking verb · 系动词"], [32, "preposition · 介词"]]}, "32": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "有，拥有（自己的文化）", "se": "介词", "lk": [[31, "predicative · 表语"], [35, "object of a preposition · 介词宾语"]]}, "33": {"w": "our", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/ˈaʊə/", "mean": "我们的（波兰人的）", "ch": "our own … 我们自己的……", "wb": "所有格", "se": "限定词", "lk": [[35, "object of a preposition · 介词宾语"]]}, "34": {"w": "own", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/əʊn/", "mean": "自己的", "ch": "our own … 我们自己的……", "se": "定语", "lk": [[35, "object of a preposition · 介词宾语"]]}, "35": {"w": "culture", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈkʌltʃə/", "mean": "文化（指波兰人自己的文化传统）", "ch": "our own … 我们自己的……", "se": "介词宾语", "lk": [[32, "preposition · 介词"]]}, "36": {"w": "We", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/wiː/", "mean": "我们（指波兰人）", "se": "主语", "lk": [[37, "linking verb · 系动词"]]}, "37": {"w": "are", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ɑː/", "mean": "是", "se": "系动词", "lk": [[36, "subject · 主语"], [40, "predicative · 表语"]]}, "38": {"w": "our", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/ˈaʊə/", "mean": "我们的（波兰人的）", "ch": "our own … 我们自己的……", "wb": "所有格", "se": "限定词", "lk": [[40, "predicative · 表语"]]}, "39": {"w": "own", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/əʊn/", "mean": "自己的", "ch": "our own … 我们自己的……", "se": "定语", "lk": [[40, "predicative · 表语"]]}, "40": {"w": "people", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpiːpl/", "mean": "民族", "ch": "our own … 我们自己的……", "se": "表语", "lk": [[37, "linking verb · 系动词"]]}, "41": {"w": "Chopin’s", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈʃəʊpænz/", "mean": "肖邦的", "wb": "Chopin + ’s 表示所属", "se": "定语", "lk": [[42, "subject · 主语"]]}, "42": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "se": "主语", "lk": [[43, "predicate · 谓语"], [47, "predicate · 谓语"]]}, "43": {"w": "encouraged", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ɪnˈkʌrɪdʒd/", "mean": "鼓舞", "wb": "encouraged 是过去式", "se": "谓语", "lk": [[42, "subject · 主语"], [45, "object · 宾语"]]}, "44": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "wb": "所有格", "se": "限定词", "lk": [[45, "object · 宾语"]]}, "45": {"w": "people", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpiːpl/", "mean": "同胞", "se": "宾语", "lk": [[43, "predicate · 谓语"]]}, "46": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ænd/", "mean": "并且", "se": "连词", "lk": [[43, "predicate · 谓语"], [47, "predicate · 谓语"]]}, "47": {"w": "helped", "pos": "verb", "posL": "Verb · 动词", "ipa": "/helpt/", "mean": "帮助", "ch": "help sb (to) do sth 帮助某人做某事", "wb": "helped 是过去式", "se": "谓语", "lk": [[42, "subject · 主语"], [48, "object · 宾语"], [49, "object complement · 宾语补足语"]]}, "48": {"w": "them", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ðəm/", "mean": "他们（指肖邦的同胞）", "ch": "help sb (to) do sth 帮助某人做某事", "se": "宾语", "lk": [[47, "predicate · 谓语"], [45, "object · 宾语", "his people", "宾语"], [49, "object complement · 宾语补足语"]]}, "49": {"w": "keep", "pos": "verb", "posL": "Verb · 动词", "ipa": "/kiːp/", "mean": "继续，坚持", "ch": "keep going 坚持下去", "se": "宾语补足语", "lk": [[47, "predicate · 谓语"], [48, "object · 宾语"], [50, "object · 宾语"], [51, "preposition · 介词"]]}, "50": {"w": "going", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈɡəʊɪŋ/", "mean": "继续下去（指艰难中仍维持生活）", "ch": "keep going 坚持下去", "se": "宾语", "lk": [[49, "object complement · 宾语补足语"], [51, "preposition · 介词"]]}, "51": {"w": "through", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/θruː/", "mean": "贯穿（指在多年的困境中一直坚持）", "ch": "through years of difficulty 度过多年的困境", "se": "介词", "lk": [[49, "object complement · 宾语补足语", "keep going", "宾语补足语"], [52, "object of a preposition · 介词宾语", "years of difficulty", "介词宾语"]]}, "52": {"w": "years", "pos": "noun", "posL": "Noun · 名词", "ipa": "/jɪəz/", "mean": "年", "ch": "through years of difficulty 度过多年的困境", "se": "介词宾语", "lk": [[51, "preposition · 介词"], [53, "preposition · 介词"]]}, "53": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "说明那些年很艰难", "ch": "through years of difficulty 度过多年的困境", "se": "介词", "lk": [[52, "object of a preposition · 介词宾语"], [54, "object of a preposition · 介词宾语"]]}, "54": {"w": "difficulty", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈdɪfɪkəlti/", "mean": "困难", "ch": "through years of difficulty 度过多年的困境", "se": "介词宾语", "lk": [[53, "preposition · 介词"]]}, "55": {"w": "Today", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/təˈdeɪ/", "mean": "如今", "se": "时间状语", "lk": [[60, "predicate · 谓语"]]}, "56": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指波兰人民", "se": "冠词", "lk": [[58, "subject · 主语"]]}, "57": {"w": "Polish", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈpəʊlɪʃ/", "mean": "波兰的", "se": "定语", "lk": [[58, "subject · 主语"]]}, "58": {"w": "people", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpiːpl/", "mean": "人民", "se": "主语", "lk": [[60, "predicate · 谓语"]]}, "59": {"w": "proudly", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈpraʊdli/", "mean": "自豪地", "wb": "proud 自豪的 + -ly → proudly 自豪地", "se": "状语", "lk": [[60, "predicate · 谓语"]]}, "60": {"w": "think", "pos": "verb", "posL": "Verb · 动词", "ipa": "/θɪŋk/", "mean": "认为", "ch": "think of … as … 把……看作……", "se": "谓语", "lk": [[58, "subject · 主语"], [61, "preposition · 介词"], [63, "preposition · 介词"]]}, "61": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "引出人们看待的对象", "ch": "think of … as … 把……看作……", "se": "介词", "lk": [[60, "predicate · 谓语"], [62, "object of a preposition · 介词宾语"]]}, "62": {"w": "Poland", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈpəʊlənd/", "mean": "波兰", "ch": "think of … as … 把……看作……", "se": "介词宾语", "lk": [[61, "preposition · 介词"]]}, "63": {"w": "as", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/æz/", "mean": "引出把波兰看作什么", "ch": "think of … as … 把……看作……", "se": "介词", "lk": [[60, "predicate · 谓语"], [65, "object of a preposition · 介词宾语"], [62, "object of a preposition · 介词宾语"]]}, "64": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指肖邦的国度", "se": "冠词", "lk": [[65, "object of a preposition · 介词宾语"]]}, "65": {"w": "country", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈkʌntri/", "mean": "国家", "se": "介词宾语", "lk": [[63, "preposition · 介词"], [66, "preposition · 介词"]]}, "66": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "……的", "se": "介词", "lk": [[65, "object of a preposition · 介词宾语"], [67, "object of a preposition · 介词宾语"]]}, "67": {"w": "Chopin", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈʃəʊpæn/", "mean": "肖邦", "se": "介词宾语", "lk": [[66, "preposition · 介词"]]}}, "p7": {"0": {"w": "When", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/wen/", "mean": "当……的时候", "se": "连词", "lk": [[2, "predicate · 谓语"], [11, "predicate · 谓语"]]}, "1": {"w": "Chopin", "pos": "noun", "posL": "Proper noun · 专有名词", "ipa": "/ˈʃəʊpæn/", "mean": "肖邦", "se": "主语", "lk": [[2, "predicate · 谓语"]]}, "2": {"w": "died", "pos": "verb", "posL": "Verb · 动词", "ipa": "/daɪd/", "mean": "去世", "ch": "die from … 死于……", "wb": "died 是过去式", "se": "谓语", "lk": [[1, "subject · 主语"], [3, "preposition · 介词"]]}, "3": {"w": "from", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/frəm/", "mean": "因为", "ch": "die from … 死于……", "se": "介词", "lk": [[2, "predicate · 谓语"], [5, "object of a preposition · 介词宾语"]]}, "4": {"w": "ill", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɪl/", "mean": "不佳的", "ch": "ill health 健康状况不佳", "se": "定语", "lk": [[5, "object of a preposition · 介词宾语"]]}, "5": {"w": "health", "pos": "noun", "posL": "Noun · 名词", "ipa": "/helθ/", "mean": "健康状况", "ch": "ill health 健康状况不佳", "se": "介词宾语", "lk": [[3, "preposition · 介词"]]}, "6": {"w": "at", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ət/", "mean": "在……（岁）", "ch": "at 39 在 39 岁时", "se": "介词", "lk": [[2, "predicate · 谓语"], [7, "object of a preposition · 介词宾语"]]}, "7": {"w": "39", "pos": "num", "posL": "Numeral · 数词", "ipa": "thirty-nine", "mean": "三十九（岁）", "ch": "at 39 在 39 岁时", "se": "介词宾语", "lk": [[6, "preposition · 介词"]]}, "8": {"w": "thousands", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈθaʊzəndz/", "mean": "数以千计（与 of 连用）", "ch": "thousands of … 数以千计的……", "se": "主语", "lk": [[10, "object of a preposition · 介词宾语"], [11, "predicate · 谓语"]]}, "9": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒv/", "mean": "与前词合译为成千上万的", "ch": "thousands of … 数以千计的……", "se": "介词", "lk": [[8, "subject · 主语"], [10, "object of a preposition · 介词宾语"]]}, "10": {"w": "people", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpiːpl/", "mean": "人们", "ch": "thousands of … 数以千计的……", "se": "介词宾语", "lk": [[9, "preposition · 介词"], [11, "predicate · 谓语"]]}, "11": {"w": "travelled", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈtrævəld/", "mean": "前往", "ch": "travel from … 从……远道而来", "wb": "travelled 是过去式（英式拼写）", "se": "谓语", "lk": [[8, "subject · 主语", "thousands of people", "主语"], [12, "preposition · 介词"], [16, "purpose adverbial · 目的状语", "to attend his funeral", "目的状语"]]}, "12": {"w": "from", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/frəm/", "mean": "从……", "ch": "travel from … 从……远道而来", "se": "介词", "lk": [[11, "predicate · 谓语"], [14, "object of a preposition · 介词宾语"]]}, "13": {"w": "faraway", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈfɑːrəweɪ/", "mean": "遥远的", "ch": "travel from … 从……远道而来", "wb": "far + away → faraway 遥远的", "se": "定语", "lk": [[14, "object of a preposition · 介词宾语"]]}, "14": {"w": "countries", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈkʌntriz/", "mean": "国家", "ch": "travel from … 从……远道而来", "se": "介词宾语", "lk": [[12, "preposition · 介词"]]}, "15": {"w": "to", "pos": "part", "posL": "Infinitive marker · 不定式标记", "ipa": "/tə/", "mean": "为了", "se": "不定式", "lk": [[16, "purpose adverbial · 目的状语"]]}, "16": {"w": "attend", "pos": "verb", "posL": "Verb · 动词", "ipa": "/əˈtend/", "mean": "参加", "ch": "attend a funeral 参加葬礼", "se": "目的状语", "lk": [[11, "predicate · 谓语"], [18, "object · 宾语"], [15, "infinitive · 不定式"]]}, "17": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "ch": "attend a funeral 参加葬礼", "wb": "所有格", "se": "限定词", "lk": [[18, "object · 宾语"]]}, "18": {"w": "funeral", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈfjuːnərəl/", "mean": "葬礼", "ch": "attend a funeral 参加葬礼", "se": "宾语", "lk": [[16, "purpose adverbial · 目的状语"]]}, "19": {"w": "Today", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/təˈdeɪ/", "mean": "如今", "se": "时间状语", "lk": [[25, "predicate · 谓语"]]}, "20": {"w": "people", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpiːpl/", "mean": "人们", "se": "主语", "lk": [[25, "predicate · 谓语"], [23, "attribute · 定语", "around the world", "定语"]]}, "21": {"w": "around", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əˈraʊnd/", "mean": "在……各地", "ch": "around the world 世界各地", "se": "介词", "lk": [[20, "subject · 主语"], [23, "object of a preposition · 介词宾语"]]}, "22": {"w": "the", "pos": "det", "posL": "Article · 冠词", "ipa": "/ðə/", "mean": "特指整个世界", "ch": "around the world 世界各地", "se": "冠词", "lk": [[23, "object of a preposition · 介词宾语"]]}, "23": {"w": "world", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɜːld/", "mean": "世界", "ch": "around the world 世界各地", "se": "介词宾语", "lk": [[21, "preposition · 介词"]]}, "24": {"w": "still", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/stɪl/", "mean": "仍然", "se": "状语", "lk": [[25, "predicate · 谓语"]]}, "25": {"w": "listen", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈlɪsən/", "mean": "听", "ch": "listen to … 听……", "se": "谓语", "lk": [[20, "subject · 主语"], [26, "preposition · 介词"]]}, "26": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "引出所听的内容", "ch": "listen to … 听……", "se": "介词", "lk": [[25, "predicate · 谓语"], [32, "object of a preposition · 介词宾语"], [20, "subject · 主语"]]}, "27": {"w": "his", "pos": "det", "posL": "Possessive determiner · 物主限定词", "ipa": "/hɪz/", "mean": "他的（肖邦的）", "wb": "所有格", "se": "限定词", "lk": [[32, "object of a preposition · 介词宾语"]]}, "28": {"w": "moving", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈmuːvɪŋ/", "mean": "感人的", "wb": "现在分词作形容词", "se": "定语", "lk": [[32, "object of a preposition · 介词宾语"]]}, "29": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ænd/", "mean": "和", "se": "连词", "lk": [[28, "attribute · 定语"], [31, "attribute · 定语"]]}, "30": {"w": "often", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈɒfn/", "mean": "常常", "se": "状语", "lk": [[31, "attribute · 定语"]]}, "31": {"w": "sad", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/sæd/", "mean": "忧伤的", "se": "定语", "lk": [[32, "object of a preposition · 介词宾语"]]}, "32": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "se": "介词宾语", "lk": [[26, "preposition · 介词"], [28, "attribute · 定语"], [31, "attribute · 定语"]]}, "33": {"w": "It", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/ɪt/", "mean": "它，指肖邦的音乐", "se": "主语", "lk": [[35, "predicate · 谓语"], [32, "referent · 指代对象", "his moving and often sad music"], [39, "predicate · 谓语"], [42, "predicate · 谓语"], [49, "predicate · 谓语"]]}, "34": {"w": "is", "pos": "aux", "posL": "Auxiliary verb · 助动词", "ipa": "/ɪz/", "mean": "被", "wb": "studied、played、heard、loved 共用助动词 is", "se": "助动词", "lk": [[35, "predicate · 谓语"], [39, "predicate · 谓语"], [42, "predicate · 谓语"], [49, "predicate · 谓语"]]}, "35": {"w": "studied", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈstʌdid/", "mean": "被研习", "wb": "study 的过去分词，与 is 构成被动语态", "se": "谓语", "lk": [[33, "subject · 主语"], [34, "auxiliary verb · 助动词"], [36, "preposition · 介词"]]}, "36": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……里", "se": "介词", "lk": [[35, "predicate · 谓语"], [38, "object of a preposition · 介词宾语"]]}, "37": {"w": "music", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "ch": "music schools 音乐学校", "se": "定语", "lk": [[38, "object of a preposition · 介词宾语"]]}, "38": {"w": "schools", "pos": "noun", "posL": "Noun · 名词", "ipa": "/skuːlz/", "mean": "学校", "ch": "music schools 音乐学校", "se": "介词宾语", "lk": [[36, "preposition · 介词"]]}, "39": {"w": "played", "pos": "verb", "posL": "Verb · 动词", "ipa": "/pleɪd/", "mean": "被演奏", "ch": "be played by … 由……演奏", "wb": "play 的过去分词，与前面的 is 构成被动语态", "se": "谓语", "lk": [[34, "auxiliary verb · 助动词"], [40, "preposition · 介词"], [33, "subject · 主语"]]}, "40": {"w": "by", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/baɪ/", "mean": "由……", "ch": "be played by … 由……演奏", "se": "介词", "lk": [[39, "predicate · 谓语"], [41, "object of a preposition · 介词宾语"]]}, "41": {"w": "pianists", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈpɪənɪsts/", "mean": "钢琴家", "ch": "be played by … 由……演奏", "wb": "pianist 钢琴家，复数加 -s", "se": "介词宾语", "lk": [[40, "preposition · 介词"]]}, "42": {"w": "heard", "pos": "verb", "posL": "Verb · 动词", "ipa": "/hɜːd/", "mean": "被听到", "wb": "hear 的过去分词，与前面的 is 构成被动语态", "se": "谓语", "lk": [[33, "subject · 主语"], [34, "auxiliary verb · 助动词"], [43, "place adverbial · 地点状语", "in films", "地点状语"], [46, "adverbial · 状语", "on TV", "状语"]]}, "43": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……中", "ch": "in films 在电影里", "se": "介词", "lk": [[42, "predicate · 谓语"], [44, "object of a preposition · 介词宾语"]]}, "44": {"w": "films", "pos": "noun", "posL": "Noun · 名词", "ipa": "/fɪlmz/", "mean": "电影", "ch": "in films 在电影里", "se": "介词宾语", "lk": [[43, "preposition · 介词"]]}, "45": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ænd/", "mean": "和", "se": "连词", "lk": [[43, "place adverbial · 地点状语", "in films", "地点状语"], [46, "adverbial · 状语", "on TV", "状语"]]}, "46": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在……上", "ch": "on TV 在电视上", "se": "介词", "lk": [[42, "predicate · 谓语"], [47, "object of a preposition · 介词宾语"]]}, "47": {"w": "TV", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˌtiːˈviː/", "mean": "电视", "ch": "on TV 在电视上", "se": "介词宾语", "lk": [[46, "preposition · 介词"]]}, "48": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ænd/", "mean": "和", "se": "连词", "lk": [[42, "predicate · 谓语"], [49, "predicate · 谓语"]]}, "49": {"w": "loved", "pos": "verb", "posL": "Verb · 动词", "ipa": "/lʌvd/", "mean": "受到喜爱", "wb": "love 的过去分词，与前面的 is 构成被动语态", "se": "谓语", "lk": [[34, "auxiliary verb · 助动词"], [50, "preposition · 介词"], [33, "subject · 主语"]]}, "50": {"w": "by", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/baɪ/", "mean": "由……", "se": "介词", "lk": [[49, "predicate · 谓语"], [51, "object of a preposition · 介词宾语", "listeners young and old", "介词宾语"]]}, "51": {"w": "listeners", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈlɪsənəz/", "mean": "听众", "ch": "young and old 老老少少", "wb": "listen 听 → listener 听众，复数加 -s", "se": "介词宾语", "lk": [[50, "preposition · 介词"], [52, "attribute · 定语"], [54, "attribute · 定语"]]}, "52": {"w": "young", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/jʌŋ/", "mean": "年轻的", "ch": "young and old 老老少少", "se": "定语", "lk": [[51, "object of a preposition · 介词宾语"], [53, "conjunction · 连词"], [54, "attribute · 定语"]]}, "53": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ænd/", "mean": "和", "ch": "young and old 老老少少", "se": "连词", "lk": [[52, "attribute · 定语"], [54, "attribute · 定语"]]}, "54": {"w": "old", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/əʊld/", "mean": "年老的", "ch": "young and old 老老少少", "se": "定语", "lk": [[51, "object of a preposition · 介词宾语"], [52, "attribute · 定语"], [53, "conjunction · 连词"]]}}};          // 单词、短语单独合成的发音（每段一个小文件 + 起止时间）；逐词的词卡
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
    const ENTMAP = {"p1": {"words": {"0": {"ent": "", "focus": 0}, "1": {"ent": "schumann", "focus": 5}, "2": {"ent": "schumann", "focus": 5}, "3": {"ent": "schumann", "focus": 5}, "4": {"ent": "schumann", "focus": 5}, "5": {"ent": "schumann", "focus": 5}, "6": {"ent": "", "focus": 6}, "7": {"ent": "schumann", "focus": 8, "play": 7}, "8": {"ent": "", "focus": 8}, "9": {"ent": "", "focus": 9}, "10": {"ent": "", "focus": 10}, "11": {"ent": "", "focus": 11}, "12": {"ent": "", "focus": 12, "play": false}, "13": {"ent": "chopin", "focus": 15, "play": false, "ground": ""}, "14": {"ent": "chopin", "focus": 15}, "15": {"ent": "chopin", "focus": 15}, "16": {"ent": "schumann", "focus": 16}, "17": {"ent": "schumann", "focus": 17, "play": 16}, "18": {"ent": "hats", "focus": 19}, "19": {"ent": "hats", "focus": 19, "play": 18}, "20": {"ent": "gents", "focus": 20}, "21": {"ent": "chopin", "focus": 22}, "22": {"ent": "chopin", "focus": 22}}, "pins": {"schumann": "Robert Schumann", "chopin": "Chopin", "gents": "gentlemen", "hats": "Hats"}, "pick": ["schumann", "chopin", "gents", "hats"]}, "p2": {"words": {"0": {"ent": "chopin", "focus": 1}, "1": {"ent": "chopin", "focus": 1}, "2": {"ent": "", "focus": 2}, "3": {"ent": "", "focus": 3}, "4": {"ent": "", "focus": 4, "play": false}, "5": {"ent": "chopin", "focus": 9}, "6": {"ent": "", "focus": 6, "play": false, "ground": ""}, "7": {"ent": "chopin", "focus": 9}, "8": {"ent": "chopin", "focus": 9}, "9": {"ent": "chopin", "focus": 9}, "10": {"ent": "", "focus": 10, "play": false, "ground": ""}, "11": {"ent": "", "focus": 11}, "12": {"ent": "", "focus": 12, "play": false, "ground": ""}, "13": {"ent": "", "focus": 13}, "14": {"ent": "", "focus": 14}, "15": {"ent": "", "focus": 15}, "16": {"ent": "chopin", "focus": 16}, "17": {"ent": "", "focus": 17}, "18": {"ent": "audience", "focus": 20, "play": 18}, "19": {"ent": "chopin", "focus": 25, "play": false, "ground": ""}, "20": {"ent": "chopin", "focus": 25}, "21": {"ent": "chopin", "focus": 25, "play": false, "ground": ""}, "22": {"ent": "", "focus": 22}, "23": {"ent": "", "focus": 23}, "24": {"ent": "chopin", "focus": 25}, "25": {"ent": "chopin", "focus": 25}, "26": {"ent": "", "focus": 26}, "27": {"ent": "", "focus": 27}, "28": {"ent": "chopin", "focus": 28}, "29": {"ent": "candles", "focus": 33}, "30": {"ent": "chopin", "focus": 30, "play": false}, "31": {"ent": "candles", "focus": 33}, "32": {"ent": "candles", "focus": 33}, "33": {"ent": "candles", "focus": 33}, "34": {"ent": "chopin", "focus": 39}, "35": {"ent": "", "focus": 35, "play": false}, "36": {"ent": "", "focus": 36}, "37": {"ent": "chopin", "focus": 39}, "38": {"ent": "chopin", "focus": 39}, "39": {"ent": "chopin", "focus": 39}, "40": {"ent": "chopin", "focus": 40}, "41": {"ent": "tower", "focus": 47, "play": 40}, "42": {"ent": "tower", "focus": 47, "play": 40}, "43": {"ent": "tower", "focus": 47}, "44": {"ent": "tower", "focus": 47, "play": false, "ground": ""}, "45": {"ent": "tower", "focus": 47}, "46": {"ent": "tower", "focus": 47}, "47": {"ent": "tower", "focus": 47}}, "pins": {"chopin": "Frédéric Chopin", "tower": "works"}, "pick": ["chopin", "tower"]}, "p3": {"words": {"0": {"ent": "kid", "focus": 2}, "1": {"ent": "", "focus": 1}, "2": {"ent": "kid", "focus": 2, "play": false}, "3": {"ent": "kid", "focus": 5, "play": false, "ground": "village"}, "4": {"ent": "village", "focus": 5}, "5": {"ent": "village", "focus": 5}, "6": {"ent": "village", "focus": 6, "play": false, "ground": ""}, "7": {"ent": "", "focus": 7}, "8": {"ent": "kid", "focus": 10}, "9": {"ent": "", "focus": 9}, "10": {"ent": "kid", "focus": 12, "play": 8}, "11": {"ent": "school", "focus": 12}, "12": {"ent": "school", "focus": 12}, "13": {"ent": "", "focus": 13}, "14": {"ent": "kid", "focus": 14}, "15": {"ent": "", "focus": 15, "play": false}, "16": {"ent": "", "focus": 16}, "17": {"ent": "", "focus": 17}, "18": {"ent": "", "focus": 18}, "19": {"ent": "kid", "focus": 21, "play": 19}, "20": {"ent": "teacher", "focus": 21}, "21": {"ent": "teacher", "focus": 21}, "22": {"ent": "", "focus": 22}, "23": {"ent": "", "focus": 23}, "24": {"ent": "kid", "focus": 27, "play": 22}, "25": {"ent": "kid", "focus": 27}, "26": {"ent": "kid", "focus": 27, "play": 22, "ground": "vienna"}, "27": {"ent": "vienna", "focus": 27}, "28": {"ent": "", "focus": 28, "play": false, "ground": ""}, "29": {"ent": "", "focus": 29}, "30": {"ent": "", "focus": 30}, "31": {"ent": "", "focus": 33, "play": 30}, "32": {"ent": "", "focus": 32}, "33": {"ent": "", "focus": 33}, "34": {"ent": "", "focus": 34}, "35": {"ent": "", "focus": 35, "play": false, "ground": ""}, "36": {"ent": "", "focus": 36}, "37": {"ent": "kid", "focus": 39}, "38": {"ent": "", "focus": 38}, "39": {"ent": "kid", "focus": 43, "play": 35}, "40": {"ent": "road", "focus": 43}, "41": {"ent": "road", "focus": 43}, "42": {"ent": "kid", "focus": 43, "play": 35, "ground": "paris"}, "43": {"ent": "paris", "focus": 46}, "44": {"ent": "paris", "focus": 46}, "45": {"ent": "paris", "focus": 46}, "46": {"ent": "paris", "focus": 46}, "47": {"ent": "kid", "focus": 47}, "48": {"ent": "", "focus": 48}, "49": {"ent": "paris", "focus": 50, "play": false}, "50": {"ent": "paris", "focus": 50}, "51": {"ent": "", "focus": 51, "play": false, "ground": ""}, "52": {"ent": "", "focus": 52}, "53": {"ent": "", "focus": 53}, "54": {"ent": "", "focus": 54, "play": false, "ground": ""}, "55": {"ent": "", "focus": 55}, "56": {"ent": "", "focus": 56}}, "pins": {"kid": "Chopin", "village": "village", "school": "school", "teacher": "teachers", "vienna": "Vienna", "paris": "Paris"}, "pick": ["kid", "village", "school", "teacher", "vienna", "paris"]}, "p4": {"words": {"0": {"ent": "chopin", "focus": 6}, "1": {"ent": "", "focus": 1, "play": false}, "2": {"ent": "", "focus": 2}, "3": {"ent": "", "focus": 3}, "4": {"ent": "chopin", "focus": 6}, "5": {"ent": "chopin", "focus": 6}, "6": {"ent": "chopin", "focus": 6}, "7": {"ent": "", "focus": 7}, "8": {"ent": "", "focus": 8}, "9": {"ent": "chopin", "focus": 12}, "10": {"ent": "chopin", "focus": 12}, "11": {"ent": "piano", "focus": 11}, "12": {"ent": "chopin", "focus": 12}, "13": {"ent": "chopin", "focus": 15}, "14": {"ent": "", "focus": 14}, "15": {"ent": "chopin", "focus": 15, "play": false}, "16": {"ent": "student", "focus": 17}, "17": {"ent": "student", "focus": 17}, "18": {"ent": "student", "focus": 23, "play": 18}, "19": {"ent": "", "focus": 19}, "20": {"ent": "student", "focus": 21}, "21": {"ent": "student", "focus": 21}, "22": {"ent": "student", "focus": 23, "play": 18, "ground": "piano"}, "23": {"ent": "piano", "focus": 23}, "24": {"ent": "student", "focus": 26, "play": 24}, "25": {"ent": "", "focus": 25}, "26": {"ent": "", "focus": 26}, "27": {"ent": "student", "focus": 28}, "28": {"ent": "student", "focus": 28, "play": false}, "29": {"ent": "", "focus": 29}, "30": {"ent": "", "focus": 30, "play": false}, "31": {"ent": "", "focus": 31}, "32": {"ent": "", "focus": 32}, "33": {"ent": "", "focus": 33}, "34": {"ent": "", "focus": 34}, "35": {"ent": "musicians", "focus": 37, "play": 29}, "36": {"ent": "musicians", "focus": 37, "play": false, "ground": ""}, "37": {"ent": "musicians", "focus": 37}, "38": {"ent": "", "focus": 38}}, "pins": {"chopin": "Chopin", "student": "students", "piano": "piano", "musicians": "musicians"}, "pick": ["chopin", "student", "piano", "musicians"]}, "p5": {"words": {"0": {"ent": "folk", "focus": 4}, "1": {"ent": "folk", "focus": 4}, "2": {"ent": "folk", "focus": 4}, "3": {"ent": "", "focus": 3, "play": false}, "4": {"ent": "folk", "focus": 7}, "5": {"ent": "folk", "focus": 7}, "6": {"ent": "", "focus": 6, "play": false, "ground": ""}, "7": {"ent": "folk", "focus": 8}, "8": {"ent": "folk", "focus": 8}, "9": {"ent": "nobles", "focus": 10}, "10": {"ent": "nobles", "focus": 10}, "11": {"ent": "nobles", "focus": 13, "play": 11}, "12": {"ent": "nobles", "focus": 13, "play": 11}, "13": {"ent": "nobles", "focus": 13, "play": 11, "ground": "folk"}, "14": {"ent": "", "focus": 14, "play": false, "ground": ""}, "15": {"ent": "", "focus": 15}, "16": {"ent": "", "focus": 16}, "17": {"ent": "", "focus": 17}, "18": {"ent": "folk", "focus": 21, "play": 18}, "19": {"ent": "folk", "focus": 21, "play": false, "ground": ""}, "20": {"ent": "folk", "focus": 23}, "21": {"ent": "folk", "focus": 23}, "22": {"ent": "", "focus": 22}, "23": {"ent": "folk", "focus": 23}, "24": {"ent": "", "focus": 24}, "25": {"ent": "folk", "focus": 26}, "26": {"ent": "folk", "focus": 31, "play": 26}, "27": {"ent": "folk", "focus": 31}, "28": {"ent": "folk", "focus": 31}, "29": {"ent": "folk", "focus": 31}, "30": {"ent": "folk", "focus": 32, "play": false, "ground": ""}, "31": {"ent": "chopin", "focus": 31}, "32": {"ent": "piano", "focus": 32}, "33": {"ent": "chopin", "focus": 34}, "34": {"ent": "chopin", "focus": 34}, "35": {"ent": "folk", "focus": 38, "play": false, "ground": ""}, "36": {"ent": "folk", "focus": 38}, "37": {"ent": "folk", "focus": 38}, "38": {"ent": "folk", "focus": 38}, "39": {"ent": "folk", "focus": 44, "play": 39}, "40": {"ent": "nobles", "focus": 42}, "41": {"ent": "", "focus": 41}, "42": {"ent": "nobles", "focus": 45, "play": 42}, "43": {"ent": "folk", "focus": 43}, "44": {"ent": "folk", "focus": 48, "play": false, "ground": ""}, "45": {"ent": "folk", "focus": 48}, "46": {"ent": "folk", "focus": 48}, "47": {"ent": "folk", "focus": 48}, "48": {"ent": "folk", "focus": 48}}, "pins": {"nobles": "people", "chopin": "Chopin"}, "pick": ["nobles", "chopin"]}, "p6": {"words": {"0": {"ent": "piano", "focus": 2}, "1": {"ent": "piano", "focus": 2}, "2": {"ent": "", "focus": 2}, "3": {"ent": "", "focus": 3, "play": false}, "4": {"ent": "map", "focus": 7, "play": false}, "5": {"ent": "map", "focus": 7}, "6": {"ent": "map", "focus": 7}, "7": {"ent": "map", "focus": 7}, "8": {"ent": "", "focus": 8}, "9": {"ent": "pieces", "focus": 13, "play": 8}, "10": {"ent": "pieces", "focus": 13, "play": 8}, "11": {"ent": "", "focus": 11, "play": false, "ground": ""}, "12": {"ent": "", "focus": 12}, "13": {"ent": "", "focus": 13}, "14": {"ent": "folk", "focus": 18, "play": false, "ground": ""}, "15": {"ent": "folk", "focus": 18, "play": 14}, "16": {"ent": "folk", "focus": 18}, "17": {"ent": "folk", "focus": 18}, "18": {"ent": "folk", "focus": 18}, "19": {"ent": "chopin", "focus": 19}, "20": {"ent": "", "focus": 20, "play": false}, "21": {"ent": "", "focus": 21}, "22": {"ent": "", "focus": 22}, "23": {"ent": "", "focus": 23, "play": false}, "24": {"ent": "", "focus": 24, "play": false, "ground": ""}, "25": {"ent": "", "focus": 25}, "26": {"ent": "", "focus": 26}, "27": {"ent": "folk", "focus": 30}, "28": {"ent": "", "focus": 28, "play": false}, "29": {"ent": "map", "focus": 31}, "30": {"ent": "map", "focus": 31}, "31": {"ent": "map", "focus": 31}, "32": {"ent": "folk", "focus": 35, "play": false, "ground": ""}, "33": {"ent": "folk", "focus": 35}, "34": {"ent": "folk", "focus": 35}, "35": {"ent": "folk", "focus": 35}, "36": {"ent": "folk", "focus": 40}, "37": {"ent": "", "focus": 37, "play": false}, "38": {"ent": "folk", "focus": 40}, "39": {"ent": "folk", "focus": 40}, "40": {"ent": "folk", "focus": 40}, "41": {"ent": "chopin", "focus": 41}, "42": {"ent": "piano", "focus": 42}, "43": {"ent": "", "focus": 43, "play": false}, "44": {"ent": "folk", "focus": 45}, "45": {"ent": "folk", "focus": 45}, "46": {"ent": "", "focus": 46}, "47": {"ent": "", "focus": 47, "play": false}, "48": {"ent": "folk", "focus": 50}, "49": {"ent": "folk", "focus": 54, "play": 47}, "50": {"ent": "folk", "focus": 54, "play": 47}, "51": {"ent": "folk", "focus": 54, "play": 47, "ground": ""}, "52": {"ent": "", "focus": 52}, "53": {"ent": "", "focus": 53, "play": false, "ground": ""}, "54": {"ent": "", "focus": 54}, "55": {"ent": "", "focus": 55}, "56": {"ent": "folk", "focus": 58}, "57": {"ent": "folk", "focus": 58}, "58": {"ent": "folk", "focus": 58}, "59": {"ent": "", "focus": 59}, "60": {"ent": "map", "focus": 65, "play": false}, "61": {"ent": "map", "focus": 62, "play": false, "ground": ""}, "62": {"ent": "map", "focus": 62}, "63": {"ent": "map", "focus": 65, "play": false, "ground": ""}, "64": {"ent": "map", "focus": 65}, "65": {"ent": "map", "focus": 65}, "66": {"ent": "chopin", "focus": 67, "play": false, "ground": ""}, "67": {"ent": "chopin", "focus": 67}}, "pins": {"map": "Poland", "folk": "people", "chopin": "Chopin"}, "pick": ["map", "folk", "chopin"]}, "p7": {"words": {"0": {"ent": "", "focus": 0}, "1": {"ent": "", "focus": 1}, "2": {"ent": "piano", "focus": 5, "play": 2}, "3": {"ent": "", "focus": 3, "play": false, "ground": ""}, "4": {"ent": "", "focus": 4}, "5": {"ent": "", "focus": 5}, "6": {"ent": "", "focus": 6, "play": false, "ground": ""}, "7": {"ent": "", "focus": 7}, "8": {"ent": "mourners", "focus": 12}, "9": {"ent": "mourners", "focus": 12, "play": false, "ground": ""}, "10": {"ent": "mourners", "focus": 12}, "11": {"ent": "mourners", "focus": 15, "play": 8}, "12": {"ent": "mourners", "focus": 15, "play": 8, "ground": ""}, "13": {"ent": "", "focus": 13}, "14": {"ent": "", "focus": 14}, "15": {"ent": "", "focus": 15}, "16": {"ent": "mourners", "focus": 18, "play": 8}, "17": {"ent": "mourners", "focus": 18}, "18": {"ent": "mourners", "focus": 18}, "19": {"ent": "", "focus": 19}, "20": {"ent": "mourners", "focus": 22}, "21": {"ent": "mourners", "focus": 21, "play": false, "ground": ""}, "22": {"ent": "", "focus": 22}, "23": {"ent": "", "focus": 23}, "24": {"ent": "", "focus": 24}, "25": {"ent": "mourners", "focus": 26, "play": false}, "26": {"ent": "mourners", "focus": 28, "play": false, "ground": "piano"}, "27": {"ent": "piano", "focus": 32}, "28": {"ent": "", "focus": 28}, "29": {"ent": "", "focus": 29}, "30": {"ent": "", "focus": 30}, "31": {"ent": "", "focus": 31}, "32": {"ent": "piano", "focus": 32}, "33": {"ent": "piano", "focus": 33}, "34": {"ent": "", "focus": 34}, "35": {"ent": "school", "focus": 38, "play": false}, "36": {"ent": "", "focus": 38, "play": false, "ground": "school"}, "37": {"ent": "school", "focus": 38}, "38": {"ent": "school", "focus": 38}, "39": {"ent": "pianist", "focus": 41, "play": 39}, "40": {"ent": "pianist", "focus": 41, "play": false, "ground": ""}, "41": {"ent": "pianist", "focus": 41}, "42": {"ent": "", "focus": 42, "play": false}, "43": {"ent": "", "focus": 43, "play": false, "ground": ""}, "44": {"ent": "", "focus": 44}, "45": {"ent": "", "focus": 45}, "46": {"ent": "", "focus": 47, "play": false, "ground": "tv"}, "47": {"ent": "tv", "focus": 47}, "48": {"ent": "", "focus": 48}, "49": {"ent": "young", "focus": 52, "play": false}, "50": {"ent": "", "focus": 52, "play": false, "ground": ""}, "51": {"ent": "young", "focus": 52}, "52": {"ent": "young", "focus": 52}, "53": {"ent": "", "focus": 53}, "54": {"ent": "old", "focus": 54}}, "pins": {"mourners": "people", "school": "schools", "pianist": "pianists", "tv": "TV", "young": "listeners"}, "pick": ["mourners", "school", "pianist", "tv", "young"]}};          // 每个词：指向画面里的哪样东西、什么时候演得最完整、画面里看到什么；每段暂停时的名字标签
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
    const CARDS = {"p1": {"when": {"pos": "conj", "role": "引导时间状语从句", "scene": "夜里烛光沙龙的一角，年轻的肖邦在琴边弹着。", "links": [["schumann", "从句主语"], ["heard", "从句谓语"]]}, "great": {"pos": "noun", "role": "说明舒曼的身份，与 Robert Schumann 一起作 heard 的主语", "scene": "舒曼和两位绅士一起走进沙龙。", "links": [["schumann", "同位，指同一个人"]]}, "schumann": {"pos": "noun", "role": "与前面的 the great composer 一起作时间状语从句的主语", "scene": "舒曼身上亮起光圈，成了被追踪的人。", "links": [["great", "同位（称谓）"], ["heard", "谓语"], ["said", "被指代"]]}, "first": {"pos": "adv", "role": "状语（修饰 heard）", "scene": "", "links": [["heard", "修饰"]]}, "heard": {"pos": "verb", "role": "谓语 · 一般过去时", "scene": "舒曼往琴边走近一步，侧着头听。", "links": [["schumann", "主语"], ["work", "宾语"], ["first", "时间状语"]]}, "work": {"pos": "noun", "role": "宾语（heard 的宾语）", "scene": "这部作品对应到弹琴的肖邦，他身上亮起标记。", "links": [["heard", "谓语"], ["which", "被指代"]]}, "which": {"pos": "pron", "role": "引导定语从句，在从句中作主语", "scene": "", "links": [["work", "指代"], ["written", "谓语"]]}, "written": {"pos": "verb", "role": "was written 是定语从句的谓语，用一般过去时的被动语态。by 引出写这部作品的人", "scene": "", "links": [["which", "主语"], ["young", "动作的执行者（by 后）"]]}, "young": {"pos": "noun", "role": "作 by 的宾语，指出这部作品是谁写的", "scene": "光回到弹琴的年轻肖邦身上。", "links": [["written", "谓语（被动）"], ["work", "被写出的作品"]]}, "said": {"pos": "phr", "role": "he 指舒曼，是主句的主语。said 是谓语，用一般过去时", "scene": "舒曼转过身，对两位绅士说话。", "links": [["schumann", "指代"], ["hatsoff", "引出的呼吁"], ["genius", "引出的赞叹"]]}, "hatsoff": {"pos": "phr", "role": "直接引语中的省略表达，号召在场的人脱帽致敬", "scene": "舒曼和两位绅士一起脱帽。", "links": [["gentlemen", "呼语"], ["said", "引出这句引语的动词"]]}, "gentlemen": {"pos": "noun", "role": "呼语（称呼对方）", "scene": "三个人脱完帽，转回面向钢琴。", "links": [["hatsoff", "所在的祈使句"]]}, "genius": {"pos": "noun", "role": "直接引语里的省略句，指肖邦", "scene": "吊灯全亮，光落到肖邦身上。", "links": [["young", "被称为天才的人"], ["hatsoff", "同属舒曼的直接引语"]]}}, "p2": {"frederic": {"pos": "noun", "role": "主语", "scene": "舞台上他在弹琴，台下三位绅士面向舞台。", "links": [["years", "生卒年说明"], ["considered", "谓语"], ["lifetime", "his 指肖邦"], ["he", "两处 he 都指肖邦"], ["also", "He 指肖邦"]]}, "years": {"pos": "num", "role": "括号中的补充说明，交代肖邦的生卒年", "scene": "", "links": [["frederic", "补充说明其生卒年"]]}, "considered": {"pos": "verb", "role": "谓语 · 一般现在时被动", "scene": "", "links": [["frederic", "主语"], ["greatest", "主语补足语"]]}, "greatest": {"pos": "noun", "role": "主语补足语（is considered 后）", "scene": "他身上亮起金色光，称号升起来。", "links": [["considered", "与此谓语连用，说明肖邦的身份"], ["history", "比较的范围"]]}, "history": {"pos": "phr", "role": "介词短语，说明“最伟大的音乐家”的比较范围", "scene": "", "links": [["greatest", "限定比较范围"]]}, "during": {"pos": "prep", "role": "引导时间状语", "scene": "", "links": [["lifetime", "宾语"], ["celebrated", "被限定的谓语"]]}, "lifetime": {"pos": "noun", "role": "作 during 的宾语。his 指肖邦", "scene": "", "links": [["during", "介词"], ["frederic", "指代"]]}, "he": {"pos": "pron", "role": "两处 he 都指肖邦，分别作主句和让步状语从句的主语", "scene": "", "links": [["frederic", "指代"], ["celebrated", "第一处 he 的谓语"], ["only", "第二处 he 的谓语"]]}, "celebrated": {"pos": "verb", "role": "was celebrated 是一般过去时的被动谓语。as 引出肖邦被誉为什么", "scene": "台下三位绅士鼓掌。", "links": [["he", "主语"], ["pianists", "as 的宾语"]]}, "pianists": {"pos": "noun", "role": "作介词 as 的宾语，说明肖邦被誉为什么", "scene": "肖邦身上升起“钢琴家”的标记。", "links": [["celebrated", "谓语"]]}, "eventhough": {"pos": "conj", "role": "引导让步状语从句", "scene": "鼓掌停下，灯光暗下来，台口的蜡烛开始点亮。", "links": [["only", "从句谓语"], ["he", "从句主语"]]}, "only": {"pos": "verb", "role": "从句谓语 · 一般过去时（only 修饰 gave）", "scene": "", "links": [["he", "主语"], ["concerts", "宾语"], ["eventhough", "引导词"]]}, "concerts": {"pos": "noun", "role": "宾语（gave 的宾语）", "scene": "台口三十支蜡烛，一支支点亮。", "links": [["only", "谓语"]]}, "also": {"pos": "phr", "role": "He 指肖邦，是主语。was 是系动词，also 表示“也”", "scene": "舞台灯光转回暖色的烛光。", "links": [["frederic", "指代"], ["gifted", "表语"]]}, "gifted": {"pos": "noun", "role": "表语", "scene": "", "links": [["also", "主语和系动词所在的短语"], ["who", "被指代"]]}, "who": {"pos": "pron", "role": "引导定语从句，在从句中作主语", "scene": "乐谱一页页从琴里飞出来。", "links": [["gifted", "指代"], ["leftbehind", "谓语"]]}, "leftbehind": {"pos": "verb", "role": "从句谓语 · 一般过去时", "scene": "谱页一页页飞出，绕着往上叠。", "links": [["who", "主语"], ["works", "宾语"]]}, "works": {"pos": "noun", "role": "宾语（left behind 的宾语）", "scene": "谱页叠成一座慢慢转的高塔。", "links": [["leftbehind", "谓语"]]}}, "p3": {"chopin": {"pos": "noun", "role": "主语", "scene": "地图铺开，小肖邦站在村口的路上。", "links": [["born", "谓语"], ["he", "被指代"]]}, "born": {"pos": "verb", "role": "谓语 · 一般过去时被动", "scene": "", "links": [["chopin", "主语"], ["village", "地点状语"]]}, "village": {"pos": "phr", "role": "整个 in a village in Poland 作地点状语。in Poland 说明村子在哪里", "scene": "地图上的村子亮起标记。", "links": [["born", "被修饰的谓语"]]}, "he": {"pos": "pron", "role": "主语", "scene": "", "links": [["chopin", "指代"]]}, "attend": {"pos": "verb", "role": "谓语 · 一般过去时否定", "scene": "", "links": [["he", "主语"], ["school", "宾语"], ["until", "时间限定"]]}, "school": {"pos": "noun", "role": "宾语", "scene": "路延伸到音乐学校，他长大一点。", "links": [["attend", "谓语"]]}, "until": {"pos": "phr", "role": "until 引导时间状语从句，与前面的否定连用，表示肖邦直到 16 岁才上音乐学校", "scene": "", "links": [["attend", "限定上音乐学校的时间"], ["he", "从句主语"]]}, "but": {"pos": "conj", "role": "并列连词，连接共用主语 He 的两个谓语，表示转折", "scene": "", "links": [["attend", "前一个谓语"], ["outdid", "后一个谓语"]]}, "soon": {"pos": "adv", "role": "状语（修饰 outdid）", "scene": "", "links": [["outdid", "修饰"]]}, "outdid": {"pos": "verb", "role": "与 didn’t attend 共用主语 He。outdid 是谓语，his teachers 是宾语，his 指肖邦", "scene": "老师出现，他一下比老师还高。", "links": [["he", "主语"], ["soon", "时间状语"], ["chopin", "指代"]]}, "parents": {"pos": "noun", "role": "His parents 作主语，His 指肖邦", "scene": "老师退场，路通向维也纳。", "links": [["sent", "谓语"], ["chopin", "指代"]]}, "sent": {"pos": "verb", "role": "sent 是一般过去时的谓语，him 是宾语，指肖邦。to 引出目的地", "scene": "小肖邦沿路走向维也纳。", "links": [["parents", "主语"], ["vienna", "to 的宾语"], ["y1829", "时间状语"], ["chopin", "指代"]]}, "vienna": {"pos": "noun", "role": "to 的宾语（地点）", "scene": "维也纳亮起标记。", "links": [["sent", "谓语"]]}, "y1829": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["sent", "被修饰的谓语"]]}, "widen": {"pos": "verb", "role": "不定式，作目的状语", "scene": "一圈波纹在维也纳荡开。", "links": [["experience", "宾语"], ["sent", "被说明的谓语"]]}, "experience": {"pos": "noun", "role": "作 widen 的宾语，his 指肖邦", "scene": "", "links": [["widen", "后接本短语作宾语的动词"], ["chopin", "指代"]]}, "by1832": {"pos": "phr", "role": "时间状语（by + 时间，配过去完成时）", "scene": "巴黎升起来，他走向巴黎。", "links": [["madeway", "被限定的谓语"]]}, "madeway": {"pos": "verb", "role": "had made his way to 表示“已经前往”，用过去完成时。his 与主语 he 都指肖邦", "scene": "他沿路一路走到巴黎。", "links": [["he", "主语"], ["paris", "to 的宾语"], ["by1832", "时间状语"], ["chopin", "指代"]]}, "paris": {"pos": "noun", "role": "to 的宾语（地点）", "scene": "巴黎亮起标记。", "links": [["city", "同位语"], ["madeway", "谓语"]]}, "city": {"pos": "noun", "role": "同位语（说明 Paris）", "scene": "", "links": [["paris", "the city 说明的地名"], ["that", "被指代"]]}, "that": {"pos": "pron", "role": "引导定语从句，在从句中作 call 的宾语", "scene": "巴黎亮起暖光，镜头拉开看整张地图。", "links": [["city", "指代"], ["callhome", "谓语"]]}, "callhome": {"pos": "verb", "role": "would call 是从句的谓语，表示过去将来。that 代替城市作宾语，home 是宾语补足语", "scene": "", "links": [["he", "主语"], ["that", "宾语"], ["rest", "时间状语"]]}, "rest": {"pos": "phr", "role": "作时间状语，指肖邦的余生。his 指肖邦", "scene": "", "links": [["callhome", "被修饰的谓语"], ["chopin", "指代"]]}}, "p4": {"chopin": {"pos": "noun", "role": "主语", "scene": "白天的琴房，他坐在琴前自己弹。", "links": [["was", "系动词"], ["he", "被指代"]]}, "was": {"pos": "verb", "role": "系动词 · 一般过去时", "scene": "", "links": [["chopin", "主语"], ["pianist", "第一个表语"], ["teacher", "第二个表语"]]}, "notonly": {"pos": "conj", "role": "关联连词，连接并列的两个表语", "scene": "他从琴凳起身，站到琴边。", "links": [["pianist", "并列项 1"], ["teacher", "并列项 2"]]}, "pianist": {"pos": "noun", "role": "表语（not only 后）", "scene": "他坐在琴前弹着。", "links": [["teacher", "并列"], ["notonly", "关联连词"]]}, "teacher": {"pos": "noun", "role": "表语（but also 后）", "scene": "他站到琴边，坐着的学生与他面对面。", "links": [["pianist", "并列"], ["notonly", "关联连词"]]}, "he": {"pos": "pron", "role": "主语", "scene": "", "links": [["chopin", "指代"], ["told", "谓语"]]}, "told": {"pos": "verb", "role": "谓语 · 一般过去时（often 修饰）", "scene": "", "links": [["he", "主语"], ["students", "间接宾语"], ["soul", "直接引语的第一句"], ["feel", "直接引语的第二句"]]}, "students": {"pos": "noun", "role": "作 told 的间接宾语，指听话的学生。his 指肖邦", "scene": "坐着的学生亮起标记。", "links": [["told", "谓语"], ["chopin", "指代"]]}, "soul": {"pos": "phr", "role": "第一句直接引语，作 told 的直接宾语。祈使句的意思是“全身心投入演奏”。your 指学生，it 指演奏", "scene": "一团暖光从学生胸口流进琴里。", "links": [["told", "引出这句话的动词"], ["students", "指代"], ["feel", "下一句的 Play 点明 it 指的活动"]]}, "feel": {"pos": "phr", "role": "第二句直接引语，也是祈使句。the way you feel 说明演奏方式，其中 you 作 feel 的主语，指学生", "scene": "学生跟着琴声摆动。", "links": [["told", "引出这句话的动词"], ["soul", "同属肖邦的叮嘱"], ["students", "指代"]]}, "this": {"pos": "pron", "role": "主语", "scene": "今天的乐手出现，也这样演奏。", "links": [["soul", "指代"], ["feel", "指代"], ["advice", "表语（对应）"]]}, "is": {"pos": "verb", "role": "系动词 · 一般现在时", "scene": "", "links": [["this", "主语"], ["advice", "表语"]]}, "advice": {"pos": "noun", "role": "表语", "scene": "", "links": [["this", "主语"], ["that", "被指代"]]}, "that": {"pos": "pron", "role": "引导定语从句，在从句中作主语", "scene": "", "links": [["advice", "指代"], ["followed", "谓语"]]}, "followed": {"pos": "verb", "role": "is still followed 是定语从句的谓语，用一般现在时的被动语态。by 引出遵循建议的人", "scene": "", "links": [["that", "主语"], ["musicians", "动作的执行者（by 后）"]]}, "musicians": {"pos": "noun", "role": "musicians 作 by 的宾语，指出谁遵循这条建议。today 表示“如今”", "scene": "今天的乐手被点亮，也这样演奏。", "links": [["followed", "谓语（被动）"]]}}, "p6": {"music": {"pos": "noun", "role": "His music 作主语，His 指肖邦", "scene": "", "links": [["chopin", "指代"], ["helped", "谓语"]]}, "also": {"pos": "adv", "role": "状语（修饰 helped）", "scene": "", "links": [["helped", "修饰"]]}, "helped": {"pos": "verb", "role": "谓语 · 一般过去时", "scene": "", "links": [["music", "主语"], ["build", "接在 helped 后的不定式"], ["also", "状语"]]}, "build": {"pos": "phr", "role": "build a nation 是接在 helped 后面、省略 to 的不定式。a nation 作 build 的宾语", "scene": "地上铺开一张纸地图。", "links": [["helped", "后接 build 的动词"], ["which", "指回 a nation 的关系代词"]]}, "which": {"pos": "pron", "role": "引导定语从句并作从句主语，指 build a nation 中的 a nation", "scene": "地图撕成三块，被拉开。", "links": [["build", "指代"], ["divided", "谓语"]]}, "divided": {"pos": "verb", "role": "was divided up 是定语从句的被动谓语，用一般过去时。by 引出瓜分波兰的国家", "scene": "地图撕成三块，各染上别国的颜色。", "links": [["which", "主语"], ["others", "动作的执行者（by 后）"]]}, "others": {"pos": "noun", "role": "by 的宾语（动作的执行者）", "scene": "三块分别染上别国的颜色。", "links": [["divided", "谓语（被动）"]]}, "using": {"pos": "phr", "role": "方式状语（By doing）", "scene": "站在裂缝中间的人拉起琴、跳起来。", "links": [["folk", "宾语"], ["seemed", "被修饰的谓语"]]}, "folk": {"pos": "noun", "role": "using 的宾语", "scene": "拉琴的人和跳舞的一对亮起标记。", "links": [["using", "后接 Polish folk music 的动词"]]}, "chopin": {"pos": "noun", "role": "主语", "scene": "", "links": [["seemed", "谓语"], ["music", "被指代（His）"]]}, "seemed": {"pos": "verb", "role": "seemed 是一般过去时，后接 to be saying，意思是“似乎正在说”", "scene": "", "links": [["chopin", "主语"], ["using", "方式状语"], ["world", "说话的对象"], ["we", "saying 引出的直接引语"]]}, "world": {"pos": "phr", "role": "介词短语，作状语（说话的对象）", "scene": "", "links": [["seemed", "说明 saying 的对象"]]}, "we": {"pos": "phr", "role": "两处 We 都指包括肖邦在内的波兰人。We 是主语，are 是系动词", "scene": "", "links": [["polishpeople", "指代"], ["hispeople", "同指波兰人"], ["country", "第一处的表语"], ["people", "第二处的表语"]]}, "country": {"pos": "noun", "role": "作第一处 are 的表语。our 对应引语中的 We，指波兰人自己的国家", "scene": "地图往回合。", "links": [["we", "指代"], ["with", "引出修饰 country 的短语"]]}, "with": {"pos": "prep", "role": "引导介词短语，作后置定语（修饰 country）", "scene": "", "links": [["country", "整个 with 短语修饰的名词"], ["culture", "宾语"]]}, "culture": {"pos": "noun", "role": "作 with 的宾语。our 对应引语中的 We，指波兰人自己的文化", "scene": "", "links": [["with", "介词"], ["country", "整个 with 短语修饰的名词"], ["we", "指代"]]}, "people": {"pos": "noun", "role": "作第二处 are 的表语。our 对应 We，our own people 指波兰人是一个独立的民族", "scene": "地图又合拢一些。", "links": [["we", "指代"], ["hispeople", "同指波兰人"]]}, "chopinsmusic": {"pos": "noun", "role": "作 encouraged 和 helped 的共同主语", "scene": "肖邦身上发光，琴声响起。", "links": [["encouraged", "第一个并列谓语"], ["them", "第二个并列谓语 helped 所在的短语"], ["chopin", "音乐的创作者"]]}, "encouraged": {"pos": "verb", "role": "谓语 · 一般过去时", "scene": "", "links": [["chopinsmusic", "主语"], ["hispeople", "宾语"], ["and", "并列连词"]]}, "hispeople": {"pos": "noun", "role": "作 encouraged 的宾语。his 指肖邦，整个短语指肖邦的波兰同胞", "scene": "人群亮起标记。", "links": [["encouraged", "谓语"], ["chopin", "指代"], ["them", "被指代"]]}, "and": {"pos": "conj", "role": "并列连词，连接 encouraged 和 helped", "scene": "", "links": [["encouraged", "并列项 1"], ["them", "并列项 2（helped them）"]]}, "them": {"pos": "phr", "role": "谓语 helped + 宾语 them（指他的同胞）", "scene": "", "links": [["hispeople", "指代"], ["keepgoing", "宾语补足语"], ["and", "连接 encouraged 和 helped 的连词"]]}, "keepgoing": {"pos": "phr", "role": "宾语补足语（help sb (to) do，省略 to）", "scene": "天暗下来，他们还在跳舞。", "links": [["them", "them 是 keep going 的逻辑主语"], ["through", "引出经历的那段时间"]]}, "through": {"pos": "prep", "role": "介词，through years of difficulty 说明他们在多年的困难中一直坚持", "scene": "天暗下来。", "links": [["keepgoing", "整个介词短语修饰的动作"], ["difficulty", "宾语"]]}, "difficulty": {"pos": "noun", "role": "through 的宾语", "scene": "天暗下来，人们仍在跳。", "links": [["through", "引导词"]]}, "today": {"pos": "adv", "role": "时间状语", "scene": "地图合成一整块，颜色回来、亮起来。", "links": [["thinkof", "修饰"]]}, "polishpeople": {"pos": "noun", "role": "主语", "scene": "波兰人群亮起标记。", "links": [["thinkof", "谓语"], ["we", "被指代"]]}, "proudly": {"pos": "adv", "role": "状语（修饰 think of）", "scene": "", "links": [["thinkof", "修饰"]]}, "thinkof": {"pos": "phr", "role": "谓语 · 一般现在时（think of … as …）", "scene": "", "links": [["polishpeople", "主语"], ["poland", "宾语"], ["countryof", "as 的宾语，说明人们把波兰看作什么"]]}, "poland": {"pos": "noun", "role": "think of 的宾语", "scene": "", "links": [["thinkof", "谓语"], ["countryof", "对 Poland 的补充说明"]]}, "countryof": {"pos": "noun", "role": "作 as 的宾语，整个 as 短语补充说明 Poland 被看作什么", "scene": "肖邦身上发光，“肖邦的国度”亮起来。", "links": [["thinkof", "think of … as 结构"], ["poland", "被补充说明的宾语"]]}}, "p7": {"when": {"pos": "conj", "role": "引导时间状语从句", "scene": "黄昏的广场上，他还在弹琴。", "links": [["chopin", "从句主语"], ["died", "从句谓语"]]}, "chopin": {"pos": "noun", "role": "从句主语", "scene": "", "links": [["died", "谓语"], ["attend", "his funeral 中的 his 指肖邦"], ["his", "被指代"]]}, "died": {"pos": "verb", "role": "从句谓语 · 一般过去时", "scene": "弹琴的人消失，琴盖慢慢合上。", "links": [["chopin", "主语"], ["at39", "时间状语"]]}, "at39": {"pos": "phr", "role": "时间状语（年龄）", "scene": "玛德莲教堂立起来。", "links": [["died", "修饰"]]}, "thousands": {"pos": "noun", "role": "主句主语", "scene": "送葬的人一身黑，从右边走来。", "links": [["travelled", "谓语"]]}, "travelled": {"pos": "verb", "role": "谓语 · 一般过去时", "scene": "人们走到教堂前停下。", "links": [["thousands", "主语"], ["attend", "目的状语"]]}, "attend": {"pos": "phr", "role": "不定式作目的状语，说明人们为什么赶来。his 指肖邦", "scene": "", "links": [["travelled", "说明出行的目的"], ["thousands", "参加葬礼的人"], ["chopin", "指代"]]}, "today": {"pos": "adv", "role": "时间状语", "scene": "天亮了，教堂沉下去，衣服有了颜色，转向钢琴。", "links": [["still", "修饰"]]}, "aroundworld": {"pos": "noun", "role": "主语", "scene": "人群亮起标记。", "links": [["still", "谓语"]]}, "still": {"pos": "verb", "role": "谓语 · 一般现在时（still 修饰）", "scene": "琴盖打开，琴声又响起来。", "links": [["aroundworld", "主语"], ["moving", "宾语"]]}, "his": {"pos": "det", "role": "物主限定词，指肖邦，作 music 的定语", "scene": "", "links": [["chopin", "指代"], ["moving", "限定其中的 music"]]}, "moving": {"pos": "noun", "role": "宾语（listen to 的宾语）", "scene": "肖邦身上亮起光。", "links": [["still", "listen to 所在的短语"], ["his", "物主限定词"], ["it", "被指代"]]}, "it": {"pos": "phr", "role": "It 是主语，指肖邦的音乐。is 是后面四个并列过去分词共用的被动助动词", "scene": "", "links": [["moving", "指代"], ["studied", "第一个过去分词"], ["played", "第二个过去分词"], ["heard", "第三个过去分词"], ["loved", "第四个过去分词"]]}, "studied": {"pos": "verb", "role": "studied 是第一个并列的过去分词，与 is 构成一般现在时的被动谓语", "scene": "音乐学校立起来。", "links": [["it", "共用的主语和被动助动词"], ["played", "下一个并列项"]]}, "played": {"pos": "verb", "role": "played 是第二个并列的过去分词，与 is 构成一般现在时的被动谓语", "scene": "有人坐到琴前弹起来。", "links": [["it", "共用的主语和被动助动词"], ["studied", "上一个并列项"]]}, "heard": {"pos": "verb", "role": "heard 是第三个并列的过去分词，与 is 构成一般现在时的被动谓语", "scene": "一台电视立起来。", "links": [["it", "共用的主语和被动助动词"], ["played", "上一个并列项"]]}, "and": {"pos": "conj", "role": "连接四个并列的过去分词短语，放在最后一项 loved 前", "scene": "", "links": [["studied", "第一项"], ["played", "第二项"], ["heard", "第三项"], ["loved", "第四项"]]}, "loved": {"pos": "verb", "role": "loved 是第四个并列的过去分词，与 is 构成被动谓语。young and old 放在 listeners 后，说明听众有老有少", "scene": "一老一小出现，转向钢琴。", "links": [["it", "共用的主语和被动助动词"], ["and", "并列连词"]]}}, "p5": {"polish": {"pos": "adj", "role": "定语（修饰 folk music）", "scene": "地面从书中间铺开，村舍和椴树长起来。", "links": [["folkmusic", "修饰"]]}, "folkmusic": {"pos": "noun", "role": "第一句作主语；第三句作 of 的宾语", "scene": "拉琴的人走进来，跳舞的一对转着进来。", "links": [["polish", "定语"], ["was", "第一句的系动词"], ["of", "第三句中引出本短语的介词"], ["it", "被指代"]]}, "was": {"pos": "verb", "role": "系动词 · 一般过去时", "scene": "", "links": [["folkmusic", "主语"], ["kind", "与 music 一起作表语"]]}, "kind": {"pos": "phr", "role": "a kind of 与 music 一起作表语，kind 表示“种类”", "scene": "旁边出现别的音乐，这只是其中一种。", "links": [["was", "系动词"], ["music", "of 的宾语"]]}, "music": {"pos": "noun", "role": "第一句中作 a kind of 里的 of 的宾语，是 that 的先行词。第二句中是 Chopin’s music 的中心词，整个词组作 of 的宾语", "scene": "", "links": [["kind", "第一句含 of 的短语"], ["that", "被指代"], ["of", "第二句中引出 Chopin’s music 的介词"], ["chopins", "第二句中修饰 music 的所有格"]]}, "that": {"pos": "pron", "role": "引导定语从句，在从句中作 looked down on 的宾语", "scene": "", "links": [["music", "指代"], ["lookdownon", "谓语"]]}, "some": {"pos": "det", "role": "定语（修饰 people）", "scene": "庄园升起来，三个人走上阳台。", "links": [["people", "限定"]]}, "people": {"pos": "noun", "role": "第一句中 some people 作从句主语。第三句中 people 作 caused 的宾语，也是 see 的动作发出者", "scene": "", "links": [["some", "第一处的限定词"], ["lookdownon", "第一处的谓语"], ["caused", "第二处是其宾语"], ["see", "第二处的人发出这个动作"]]}, "lookdownon": {"pos": "verb", "role": "从句谓语 · 一般过去时", "scene": "他们扶着栏杆往下看，目光落到乐手身上。", "links": [["people", "主语"], ["that", "宾语"], ["atthetime", "时间状语"]]}, "atthetime": {"pos": "phr", "role": "时间状语", "scene": "", "links": [["lookdownon", "修饰"]]}, "it": {"pos": "pron", "role": "主语（it was seen / it became）；第三句作 see 的宾语", "scene": "", "links": [["folkmusic", "指代"], ["seenas", "第一处的谓语"], ["became", "第二处的谓语"], ["see", "第三处是其宾语"]]}, "seenas": {"pos": "verb", "role": "was seen 是一般过去时的被动谓语，as 后说明人们当时怎样看待民间音乐", "scene": "天色暗下去，人们灰下去、停住。", "links": [["it", "主语"], ["simple", "as 后并列的评价"], ["common", "as 后并列的评价"]]}, "too": {"pos": "adv", "role": "状语（修饰 simple）", "scene": "", "links": [["simple", "修饰"]]}, "simple": {"pos": "adj", "role": "as 后的补足语", "scene": "", "links": [["too", "程度副词"], ["common", "并列"], ["seenas", "引出这项评价的结构"]]}, "and": {"pos": "conj", "role": "并列连词，连接 simple 与 common", "scene": "", "links": [["simple", "并列项 1"], ["common", "并列项 2"]]}, "common": {"pos": "adj", "role": "as 后的补足语（与 simple 并列）", "scene": "", "links": [["simple", "并列"], ["and", "并列连词"]]}, "but": {"pos": "conj", "role": "并列连词，表转折", "scene": "村子沉回地里，长出沙龙，烛光亮起。", "links": [["became", "后一分句的谓语"]]}, "became": {"pos": "verb", "role": "谓语 · 一般过去时（系动词）", "scene": "钢琴和肖邦升起来，他弹起来。", "links": [["it", "主语"], ["characteristic", "表语"]]}, "an": {"pos": "det", "role": "不定冠词，限定以 characteristic 为中心的名词短语", "scene": "", "links": [["characteristic", "限定"]]}, "important": {"pos": "adj", "role": "定语（修饰 characteristic）", "scene": "", "links": [["characteristic", "修饰"]]}, "characteristic": {"pos": "noun", "role": "表语", "scene": "跳舞的人在他的光里跟着琴声跳。", "links": [["became", "系动词"], ["important", "定语"], ["of", "引出后置定语"]]}, "of": {"pos": "prep", "role": "第二句的 of 短语修饰 characteristic，说明是什么的特点。第三句的 of 短语修饰 use，说明运用了什么", "scene": "", "links": [["characteristic", "第二句修饰的名词"], ["music", "第二句介词宾语的中心词"], ["use", "第三句修饰的名词"], ["folkmusic", "第三句介词宾语的中心词"]]}, "chopins": {"pos": "noun", "role": "所有格，作定语（修饰 music）", "scene": "", "links": [["music", "修饰"], ["his", "被指代"]]}, "his": {"pos": "det", "role": "定语（他的），指肖邦", "scene": "钢琴声更强。", "links": [["chopins", "指代"], ["use", "限定"]]}, "use": {"pos": "noun", "role": "主语（名词，运用）", "scene": "", "links": [["his", "物主限定词"], ["caused", "谓语"], ["of", "引出运用的对象"]]}, "caused": {"pos": "verb", "role": "caused 是一般过去时的谓语。cause sb to do sth 表示“使某人做某事”，to 引出宾语补足语", "scene": "钢琴推出一圈波纹。", "links": [["use", "主语"], ["people", "宾语"], ["see", "宾语补足语"]]}, "see": {"pos": "verb", "role": "宾语补足语（to see … as …）", "scene": "目光变成往上看。", "links": [["people", "逻辑主语"], ["it", "宾语"], ["artform", "as 后的补足语"]]}, "a": {"pos": "det", "role": "不定冠词，限定以 art form 为中心的名词短语", "scene": "", "links": [["artform", "限定"]]}, "valuable": {"pos": "adj", "role": "定语（修饰 art form）", "scene": "整个场景亮成金色。", "links": [["artform", "修饰"]]}, "artform": {"pos": "noun", "role": "作 as 的宾语，说明人们把波兰民间音乐看作什么", "scene": "", "links": [["see", "与 as 连用的动词"], ["valuable", "定语"]]}}};          // 词卡：每个词（短语）的词性、在句子里的作用、画面里怎么演、和哪些词有关系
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
    const IDEAS = [['p1', 'A comment from Schumann'], ['p2', 'Chopin as one of the greatest musicians'], ['p3', 'Chopin’s life experiences across countries'], ['p4', 'Chopin as a piano teacher'], ['p5', 'Chopin’s contribution to Polish folk music'], ['p6', 'Chopin’s music to help build a nation'], ['p7', 'Chopin’s death and influence']];          // <<IDEAS>>
    const TF = [['Robert Schumann really liked Chopin’s work.', true, 'p1'], ['Chopin gave many concerts in his lifetime.', false, 'p2'], ['Chopin was sent to Vienna when he was a child.', false, 'p3'], ['Chopin’s use of Polish folk music made people value it more.', true, 'p5'], ['Only a few close friends attended Chopin’s funeral.', false, 'p7']];          // <<TF>>
    const EXMORE = [];          // <<EXMORE>>
    const EXNO = {};          // <<EXNO>>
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
          { name: '书上', run: () => { S.flow = 'sent'; }, wait: 2 },
          { name: '翻到第 5 段', run: () => setPara('p5'), wait: 1 },
          { name: '读第 5 段第一句', run: () => play(), wait: 10 },
          { name: '停下来点 looked', run: () => tapPiece(11), wait: 3 },
          { name: '点 a kind of music', run: () => tapPiece(5), wait: 2 },
          { name: '点阳台上的人', run: () => tapActor('bal'), wait: 1.5 },
          { name: '看句子结构', run: () => expOpen(0), wait: 3 },
          { name: '合拢', run: () => expSet(0), wait: 1.2 },
          { name: '拆开', run: () => expSet(1), wait: 1.5 },
          { name: '点定语从句那一块', run: () => expTap(expBy('that')), wait: 1.5 },
          { name: '再点一次放下', run: () => expTap(expBy('that')), wait: 1 },
          { name: '收回', run: () => expClose(), wait: 1.2 },
          { name: '接着读', run: () => resume(), wait: 6 },
          { name: '接着读最后一句', run: () => resume(), wait: 8 },
          { name: '第 1 段', run: () => { setPara('p1'); play(); }, wait: 9.5 },
          { name: '第 1 段的句子结构', run: () => expOpen(0), wait: 3 },
          { name: '第 1 段读完接第 2 段', run: () => { setPara('p2'); play(); }, wait: 8 },
          { name: '第 3 段', run: () => { setPara('p3'); play(); }, wait: 6 },
          { name: '第 3 段接着读', run: () => { resume(); }, wait: 7 },
          { name: '第 4 段', run: () => { setPara('p4'); play(); }, wait: 7 },
          { name: '第 6 段', run: () => { setPara('p6'); play(); }, wait: 8 },
          { name: '第 7 段', run: () => { setPara('p7'); play(); }, wait: 9 },
          { name: '第 7 段接着读', run: () => { resume(); }, wait: 6 },
          { name: '第 7 段最后一句', run: () => { resume(); }, wait: 9 },
          { name: '第 7 段的句子结构', run: () => expOpen(2), wait: 3 },
        ],
      },
    };
  },
};

// clipfix1
