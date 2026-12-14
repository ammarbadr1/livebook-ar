// One of Timo’s School Days（Timo 的一天） · 用通用阅读引擎生成（tools/reading/make_lesson.py），场景和数据在 tools/reading/lessons/u6timo/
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

const AUD = '/audio/yingyu-7s/u6timo/local/';
const audioUrl = (name) => fileUrl(AUD + name);
const LESSON = {"id": "u6timo", "short": "One of Timo’s School Days", "sub": "Timo’s day in Helsinki · Unit 6 Section B", "ex": "课本 1c、1d · 读后练习"};          // <<LESSON>>
let WORDS = {"page": 74, "words": [{"w": "Polish", "b": [188, 1402, 276, 1448], "s": 0.0, "e": 0.96}, {"w": "folk", "b": [288, 1402, 345, 1448], "s": 0.96, "e": 1.24}, {"w": "music", "b": [357, 1402, 441, 1448], "s": 1.24, "e": 1.64}, {"w": "was", "b": [453, 1402, 508, 1448], "s": 1.64, "e": 2.02}, {"w": "a", "b": [520, 1402, 536, 1448], "s": 2.02, "e": 2.12}, {"w": "kind", "b": [548, 1402, 610, 1448], "s": 2.12, "e": 2.32}, {"w": "of", "b": [622, 1402, 652, 1448], "s": 2.32, "e": 2.46}, {"w": "music", "b": [664, 1402, 748, 1448], "s": 2.46, "e": 2.74}, {"w": "that", "b": [760, 1402, 813, 1448], "s": 2.74, "e": 3.06}, {"w": "some", "b": [825, 1402, 899, 1448], "s": 3.06, "e": 3.38}, {"w": "people", "b": [911, 1402, 1005, 1448], "s": 3.38, "e": 3.72}, {"w": "looked", "b": [1017, 1402, 1113, 1448], "s": 3.72, "e": 4.0}, {"w": "down", "b": [1125, 1402, 1203, 1448], "s": 4.0, "e": 4.22}, {"w": "on", "b": [1215, 1402, 1250, 1448], "s": 4.22, "e": 4.46}, {"w": "at", "b": [188, 1446, 214, 1492], "s": 4.46, "e": 4.58}, {"w": "the", "b": [227, 1446, 272, 1492], "s": 4.58, "e": 4.66}, {"w": "time—it", "b": [285, 1446, 406, 1492], "s": 4.66, "e": 5.82}, {"w": "was", "b": [419, 1446, 475, 1492], "s": 5.82, "e": 5.96}, {"w": "seen", "b": [489, 1446, 553, 1492], "s": 5.96, "e": 6.26}, {"w": "as", "b": [566, 1446, 596, 1492], "s": 6.26, "e": 6.52}, {"w": "too", "b": [610, 1446, 656, 1492], "s": 6.52, "e": 6.8}, {"w": "simple", "b": [669, 1446, 766, 1492], "s": 6.8, "e": 7.36}, {"w": "and", "b": [780, 1446, 831, 1492], "s": 7.36, "e": 7.68}, {"w": "common.", "b": [845, 1446, 980, 1492], "s": 7.68, "e": 8.04}, {"w": "But", "b": [994, 1446, 1046, 1492], "s": 8.3, "e": 8.86}, {"w": "it", "b": [1059, 1446, 1079, 1492], "s": 8.86, "e": 8.96}, {"w": "became", "b": [1093, 1446, 1203, 1492], "s": 8.96, "e": 9.26}, {"w": "an", "b": [1216, 1446, 1250, 1492], "s": 9.26, "e": 9.48}, {"w": "important", "b": [188, 1491, 327, 1537], "s": 9.48, "e": 9.94}, {"w": "characteristic", "b": [339, 1491, 530, 1537], "s": 9.94, "e": 10.84}, {"w": "of", "b": [542, 1491, 571, 1537], "s": 10.84, "e": 11.42}, {"w": "Chopin’s", "b": [584, 1491, 712, 1537], "s": 11.42, "e": 11.98}, {"w": "music.", "b": [725, 1491, 819, 1537], "s": 11.98, "e": 12.42}, {"w": "His", "b": [831, 1491, 880, 1537], "s": 12.78, "e": 13.3}, {"w": "use", "b": [892, 1491, 940, 1537], "s": 13.3, "e": 13.54}, {"w": "of", "b": [952, 1491, 981, 1537], "s": 13.54, "e": 13.72}, {"w": "Polish", "b": [994, 1491, 1083, 1537], "s": 13.72, "e": 14.1}, {"w": "folk", "b": [1095, 1491, 1152, 1537], "s": 14.1, "e": 14.44}, {"w": "music", "b": [1165, 1491, 1249, 1537], "s": 14.44, "e": 14.86}, {"w": "caused", "b": [188, 1535, 283, 1581], "s": 14.86, "e": 15.4}, {"w": "people", "b": [291, 1535, 384, 1581], "s": 15.4, "e": 15.76}, {"w": "to", "b": [393, 1535, 420, 1581], "s": 15.76, "e": 15.94}, {"w": "see", "b": [428, 1535, 473, 1581], "s": 15.94, "e": 16.16}, {"w": "it", "b": [481, 1535, 501, 1581], "s": 16.16, "e": 16.34}, {"w": "as", "b": [509, 1535, 538, 1581], "s": 16.34, "e": 16.64}, {"w": "a", "b": [547, 1535, 563, 1581], "s": 16.64, "e": 16.74}, {"w": "valuable", "b": [571, 1535, 689, 1581], "s": 16.74, "e": 17.2}, {"w": "art", "b": [698, 1535, 734, 1581], "s": 17.2, "e": 17.52}, {"w": "form.", "b": [743, 1535, 819, 1581], "s": 17.52, "e": 17.82}]};          // 第 5 段：每个词在书页图上的框（1450×2048 像素）和朗读里的起止时间
const LEFT = 72;          // 这一课所在对开页的左页：小剧场放在书脊正中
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
  p1: {"no": 1, "sent": [[0, 4], [5, 8], [9, 16], [17, 19], [20, 27], [28, 35], [36, 41], [42, 46]], "chunks": [[0, 1, 2], [3, 4], [5, 6, 7, 8], [9, 10, 11], [12, 13], [14, 15, 16], [17, 18, 19], [20, 21], [22, 23, 24, 25], [26, 27], [28, 29, 30, 31], [32, 33, 34, 35], [36, 37], [38, 39, 40, 41], [42, 43], [44, 45, 46]], "refs": {"bal": [[3, 4], [5], [9], [22], [28], [38]], "folk": [[12, 13]], "chopin": [[19], [20, 21], [26, 27], [44, 45, 46]]}, "note": {"name": ["My name", "/maɪ neɪm/", "n.", "我的名字"], "is": ["is", "/ɪz/", "v.", "是"], "timo": ["Timo Halla", "/ˈtiːməʊ ˈhɑːlə/", "n.", "Timo Halla（人名）"], "im": ["I’m", "/aɪm/", "phr.", "我是（I am）"], "age": ["13 years old", "/ˌθɜːˈtiːn jɪəz əʊld/", "phr.", "13 岁"], "i1": ["I", "/aɪ/", "pron.", "我（Timo）"], "live": ["live with", "/lɪv wɪð/", "v.", "和……住在一起"], "parents": ["my parents", "/maɪ ˈpeərənts/", "n.", "我的父母"], "in": ["in", "/ɪn/", "prep.", "在（城市里）"], "helsinki": ["Helsinki, Finland", "/ˈhelsɪŋki ˈfɪnlənd/", "n.", "芬兰赫尔辛基"], "now": ["Now", "/naʊ/", "adv.", "现在"], "its": ["it’s", "/ɪts/", "phr.", "是（it is）"], "december": ["December", "/dɪˈsembə/", "n.", "十二月"], "tuesday": ["Every Tuesday", "/ˈevri ˈtjuːzdeɪ/", "phr.", "每个星期二"], "i2": ["I", "/aɪ/", "pron.", "我"], "usually": ["usually", "/ˈjuːʒuəli/", "adv.", "通常"], "getup": ["get up", "/ɡet ʌp/", "v.", "起床"], "at740": ["at 7:40", "/æt ˌsevn ˈfɔːti/", "phr.", "在 7 点 40 分"], "i3": ["I", "/aɪ/", "pron.", "我"], "often": ["often", "/ˈɒfn/", "adv.", "经常"], "listen": ["listen to", "/ˈlɪsn tə/", "v.", "听"], "news": ["the news", "/ðə njuːz/", "n.", "新闻"], "or": ["or", "/ɔː/", "conj.", "或者"], "music": ["music", "/ˈmjuːzɪk/", "n.", "音乐"], "after": ["After breakfast", "/ˈɑːftə ˈbrekfəst/", "phr.", "早饭以后"], "i4": ["I", "/aɪ/", "pron.", "我"], "walk": ["walk to school", "/wɔːk tə skuːl/", "phr.", "走路去上学"], "its2": ["It’s", "/ɪts/", "phr.", "那是（it is）"], "only": ["only", "/ˈəʊnli/", "adv.", "只，仅仅"], "walk10": ["a 10-minute walk", "/ə ˌten ˈmɪnɪt wɔːk/", "n.", "10 分钟的步行路程"]}, "noteOf": {"0": "name", "1": "name", "2": "is", "3": "timo", "4": "timo", "5": "im", "6": "age", "7": "age", "8": "age", "9": "i1", "10": "live", "11": "live", "12": "parents", "13": "parents", "14": "in", "15": "helsinki", "16": "helsinki", "17": "now", "18": "its", "19": "december", "20": "tuesday", "21": "tuesday", "22": "i2", "23": "usually", "24": "getup", "25": "getup", "26": "at740", "27": "at740", "28": "i3", "29": "often", "30": "listen", "31": "listen", "32": "news", "33": "news", "34": "or", "35": "music", "36": "after", "37": "after", "38": "i4", "39": "walk", "40": "walk", "41": "walk", "42": "its2", "43": "only", "44": "walk10", "45": "walk10", "46": "walk10"}, "anat": {"4": [{"id": "i", "parts": [["I", "bal"]], "kind": "trunk", "ref": "bal", "g": "我", "gl": "主语", "ps": [22]}, {"id": "getup", "parts": [["get up", "ink"]], "kind": "trunk", "g": "起床", "gl": "谓语（一般现在时：每次都这样）", "ps": [24, 25]}, {"id": "every", "parts": [["Every Tuesday,", "chopin"]], "kind": "mod", "head": "getup", "ref": "chopin", "q": "How often? 多久一次？", "g": "每个星期二", "gl": "时间状语（every + 星期几：每一个星期二都这样）", "ps": [20, 21]}, {"id": "usually", "parts": [["usually", "ink"]], "kind": "mod", "head": "getup", "q": "How often? 多常？", "g": "通常", "gl": "频度副词（放在实义动词前）", "ps": [23]}, {"id": "at", "parts": [["at 7:40.", "chopin"]], "kind": "mod", "head": "getup", "ref": "chopin", "q": "What time? 几点？", "g": "在 7 点 40 分", "gl": "时间状语（at + 钟点）", "ps": [26, 27]}]}, "marks": [[], [], [], [], [["under", [20, 21]], ["box", [26, 27]]], [["box", [34]]], [["box", [36, 37]]], [["under", [44, 45, 46]]]], "actors": {"bal": ["timo", [3, 4], "Timo Halla"], "folk": ["parents", [12, 13], "my parents"], "chopin": ["tuesday", [20, 21], "Every Tuesday"]}, "routes": {"bal": {"3": "Timo Halla", "4": "Timo Halla", "24": "get up", "25": "get up", "39": "walk to school", "40": "walk to school", "41": "walk to school"}, "folk": {"12": "my parents", "13": "my parents", "15": "Helsinki, Finland", "16": "Helsinki, Finland"}, "chopin": {"19": "December", "20": "Every Tuesday", "21": "Every Tuesday", "26": "at 7:40", "27": "at 7:40", "44": "a 10-minute walk", "45": "a 10-minute walk", "46": "a 10-minute walk"}}, "key": "p1", "words": [{"w": "My", "b": [460, 578, 503, 618], "pg": 72, "s": 0.0, "e": 0.74}, {"w": "name", "b": [512, 578, 591, 618], "pg": 72, "s": 0.74, "e": 0.98}, {"w": "is", "b": [600, 578, 621, 618], "pg": 72, "s": 0.98, "e": 1.22}, {"w": "Timo", "b": [629, 578, 699, 618], "pg": 72, "s": 1.22, "e": 1.58}, {"w": "Halla.", "b": [708, 578, 784, 618], "pg": 72, "s": 1.84, "e": 2.1}, {"w": "I’m", "b": [793, 578, 834, 618], "pg": 72, "s": 2.1, "e": 2.36}, {"w": "13", "b": [843, 578, 878, 618], "pg": 72, "s": 2.36, "e": 2.72}, {"w": "years", "b": [887, 578, 959, 618], "pg": 72, "s": 2.72, "e": 3.12}, {"w": "old.", "b": [968, 578, 1019, 618], "pg": 72, "s": 3.12, "e": 3.52}, {"w": "I", "b": [1028, 578, 1036, 618], "pg": 72, "s": 3.74, "e": 4.2}, {"w": "live", "b": [1045, 578, 1093, 618], "pg": 72, "s": 4.2, "e": 4.44}, {"w": "with", "b": [1102, 578, 1164, 618], "pg": 72, "s": 4.44, "e": 4.58}, {"w": "my", "b": [1173, 578, 1216, 618], "pg": 72, "s": 4.58, "e": 4.72}, {"w": "parents", "b": [460, 630, 566, 671], "pg": 72, "s": 4.72, "e": 5.12}, {"w": "in", "b": [575, 630, 602, 671], "pg": 72, "s": 5.12, "e": 5.32}, {"w": "Helsinki,", "b": [611, 630, 729, 671], "pg": 72, "s": 5.32, "e": 5.9}, {"w": "Finland.", "b": [738, 630, 849, 671], "pg": 72, "s": 6.12, "e": 6.42}, {"w": "Now", "b": [858, 630, 923, 671], "pg": 72, "s": 6.78, "e": 7.18}, {"w": "it’s", "b": [933, 630, 970, 671], "pg": 72, "s": 7.18, "e": 7.44}, {"w": "December.", "b": [980, 630, 1131, 671], "pg": 72, "s": 7.44, "e": 7.9}, {"w": "Every", "b": [1140, 630, 1217, 671], "pg": 72, "s": 8.26, "e": 8.78}, {"w": "Tuesday,", "b": [460, 683, 582, 723], "pg": 72, "s": 8.78, "e": 9.24}, {"w": "I", "b": [592, 683, 600, 723], "pg": 72, "s": 9.26, "e": 9.56}, {"w": "usually", "b": [610, 683, 709, 723], "pg": 72, "s": 9.56, "e": 9.92}, {"w": "get", "b": [720, 683, 767, 723], "pg": 72, "s": 9.92, "e": 10.16}, {"w": "up", "b": [777, 683, 814, 723], "pg": 72, "s": 10.16, "e": 10.34}, {"w": "at", "b": [824, 683, 852, 723], "pg": 72, "s": 10.34, "e": 10.5}, {"w": "7:40.", "b": [862, 683, 928, 723], "pg": 72, "s": 10.99, "e": 11.48}, {"w": "I", "b": [938, 683, 946, 723], "pg": 72, "s": 11.48, "e": 11.92}, {"w": "often", "b": [956, 683, 1032, 723], "pg": 72, "s": 11.92, "e": 12.26}, {"w": "listen", "b": [1042, 683, 1119, 723], "pg": 72, "s": 12.26, "e": 12.62}, {"w": "to", "b": [1129, 683, 1159, 723], "pg": 72, "s": 12.62, "e": 12.78}, {"w": "the", "b": [1169, 683, 1216, 723], "pg": 72, "s": 12.78, "e": 12.9}, {"w": "news", "b": [460, 736, 535, 776], "pg": 72, "s": 12.9, "e": 13.28}, {"w": "or", "b": [546, 736, 576, 776], "pg": 72, "s": 13.28, "e": 13.52}, {"w": "music.", "b": [587, 736, 680, 776], "pg": 72, "s": 13.52, "e": 13.96}, {"w": "After", "b": [691, 736, 762, 776], "pg": 72, "s": 14.44, "e": 14.98}, {"w": "breakfast,", "b": [773, 736, 915, 776], "pg": 72, "s": 14.98, "e": 15.34}, {"w": "I", "b": [926, 736, 934, 776], "pg": 72, "s": 15.5, "e": 15.74}, {"w": "walk", "b": [945, 736, 1011, 776], "pg": 72, "s": 15.74, "e": 15.98}, {"w": "to", "b": [1022, 736, 1052, 776], "pg": 72, "s": 15.98, "e": 16.14}, {"w": "school.", "b": [1063, 736, 1165, 776], "pg": 72, "s": 16.14, "e": 16.52}, {"w": "It’s", "b": [1176, 736, 1217, 776], "pg": 72, "s": 16.8, "e": 17.2}, {"w": "only", "b": [460, 789, 520, 829], "pg": 72, "s": 17.2, "e": 17.38}, {"w": "a", "b": [527, 789, 543, 829], "pg": 72, "s": 17.38, "e": 17.6}, {"w": "10-minute", "b": [550, 789, 694, 829], "pg": 72, "s": 17.84, "e": 18.08}, {"w": "walk.", "b": [701, 789, 772, 829], "pg": 72, "s": 18.08, "e": 18.52}], "page": 72, "file": "p1.m4a"},
  p2: {"no": 2, "sent": [[0, 4], [5, 11], [12, 23], [24, 36]], "chunks": [[0, 1, 2], [3, 4], [5, 6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20, 21], [22, 23], [24, 25, 26, 27, 28], [29, 30, 31, 32, 33], [34, 35, 36]], "refs": {"bal": [[24]], "folk": [[7, 8]], "chopin": [[3, 4], [15, 16, 17], [22, 23]]}, "note": {"school": ["My school", "/maɪ skuːl/", "n.", "我的学校"], "begins": ["begins", "/bɪˈɡɪnz/", "v.", "开始（上课）"], "at900": ["at 9:00", "/æt naɪn/", "phr.", "在 9 点"], "thereare": ["There are", "/ðeər ɑː/", "phr.", "有（there be）"], "students": ["18 students", "/ˌeɪˈtiːn ˈstjuːdnts/", "n.", "18 名学生"], "inclass": ["in my class", "/ɪn maɪ klɑːs/", "phr.", "在我们班"], "each": ["Each lesson", "/iːtʃ ˈlesn/", "n.", "每节课"], "is": ["is", "/ɪz/", "v.", "是"], "long": ["45 minutes long", "/ˌfɔːti ˈfaɪv ˈmɪnɪts lɒŋ/", "phr.", "45 分钟长"], "and": ["and", "/ænd/", "conj.", "并且"], "theres": ["there’s", "/ðeəz/", "phr.", "有（there is）"], "break": ["a break", "/ə breɪk/", "n.", "课间休息"], "between": ["between lessons", "/bɪˈtwiːn ˈlesnz/", "phr.", "在两节课之间"], "i": ["I", "/aɪ/", "pron.", "我"], "have": ["have", "/hæv/", "v.", "有（课）"], "finnish": ["one Finnish lesson", "/wʌn ˈfɪnɪʃ ˈlesn/", "n.", "一节芬兰语课"], "and2": ["and", "/ænd/", "conj.", "和"], "homeec": ["two home economics lessons", "/tuː həʊm ˌiːkəˈnɒmɪks ˈlesnz/", "n.", "两节家政课"], "morning": ["in the morning", "/ɪn ðə ˈmɔːnɪŋ/", "phr.", "在上午"]}, "noteOf": {"0": "school", "1": "school", "2": "begins", "3": "at900", "4": "at900", "5": "thereare", "6": "thereare", "7": "students", "8": "students", "9": "inclass", "10": "inclass", "11": "inclass", "12": "each", "13": "each", "14": "is", "15": "long", "16": "long", "17": "long", "18": "and", "19": "theres", "20": "break", "21": "break", "22": "between", "23": "between", "24": "i", "25": "have", "26": "finnish", "27": "finnish", "28": "finnish", "29": "and2", "30": "homeec", "31": "homeec", "32": "homeec", "33": "homeec", "34": "morning", "35": "morning", "36": "morning"}, "anat": {"2": [{"id": "each", "parts": [["Each lesson", "ink"]], "kind": "trunk", "g": "每节课", "gl": "主语（each + 单数名词）", "ps": [12, 13]}, {"id": "is", "parts": [["is", "ink"]], "kind": "trunk", "g": "是", "gl": "系动词", "ps": [14]}, {"id": "long", "parts": [["45 minutes long,", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "45 分钟长", "gl": "表语（数量 + long：持续多久）", "ps": [15, 16, 17]}, {"id": "break", "parts": [["and there’s a break", "ink"]], "kind": "next", "g": "而且有一次课间休息", "gl": "and 连接的并列句（there be 句型）", "ps": [18, 19, 20, 21]}, {"id": "between", "parts": [["between lessons.", "chopin"]], "kind": "mod", "head": "break", "ref": "chopin", "q": "When? 什么时候？", "g": "在两节课之间", "gl": "时间状语（between：夹在两者中间）", "ps": [22, 23]}]}, "marks": [[["box", [3, 4]]], [], [["box", [15, 16, 17]], ["under", [22, 23]]], [["under", [34, 35, 36]]]], "actors": {"bal": ["i", [24], "I"], "folk": ["students", [7, 8], "18 students"], "chopin": ["long", [15, 16, 17], "45 minutes long"]}, "routes": {"bal": {"26": "one Finnish lesson", "27": "one Finnish lesson", "28": "one Finnish lesson", "30": "two home economics lessons", "31": "two home economics lessons", "32": "two home economics lessons", "33": "two home economics lessons"}, "folk": {"7": "18 students", "8": "18 students"}, "chopin": {"3": "at 9:00", "4": "at 9:00", "15": "45 minutes long", "16": "45 minutes long", "17": "45 minutes long", "22": "between lessons", "23": "between lessons", "34": "in the morning", "35": "in the morning", "36": "in the morning"}}, "key": "p2", "words": [{"w": "My", "b": [786, 789, 829, 829], "pg": 72, "s": 0.0, "e": 0.76}, {"w": "school", "b": [836, 789, 927, 829], "pg": 72, "s": 0.76, "e": 1.08}, {"w": "begins", "b": [934, 789, 1027, 829], "pg": 72, "s": 1.08, "e": 1.5}, {"w": "at", "b": [1034, 789, 1061, 829], "pg": 72, "s": 1.5, "e": 1.7}, {"w": "9:00.", "b": [1068, 789, 1133, 829], "pg": 72, "s": 1.99, "e": 2.28}, {"w": "There", "b": [1138, 789, 1217, 829], "pg": 72, "s": 2.28, "e": 2.78}, {"w": "are", "b": [460, 842, 503, 882], "pg": 72, "s": 2.78, "e": 2.98}, {"w": "18", "b": [513, 842, 547, 882], "pg": 72, "s": 2.98, "e": 3.28}, {"w": "students", "b": [556, 842, 677, 882], "pg": 72, "s": 3.28, "e": 3.78}, {"w": "in", "b": [687, 842, 713, 882], "pg": 72, "s": 3.78, "e": 3.96}, {"w": "my", "b": [722, 842, 766, 882], "pg": 72, "s": 3.96, "e": 4.1}, {"w": "class.", "b": [775, 842, 847, 882], "pg": 72, "s": 4.1, "e": 4.56}, {"w": "Each", "b": [856, 842, 922, 882], "pg": 72, "s": 4.86, "e": 5.42}, {"w": "lesson", "b": [932, 842, 1019, 882], "pg": 72, "s": 5.42, "e": 5.82}, {"w": "is", "b": [1029, 842, 1050, 882], "pg": 72, "s": 5.82, "e": 6.1}, {"w": "45", "b": [1059, 842, 1093, 882], "pg": 72, "s": 6.1, "e": 6.64}, {"w": "minutes", "b": [1103, 842, 1216, 882], "pg": 72, "s": 6.64, "e": 7.06}, {"w": "long,", "b": [460, 894, 530, 935], "pg": 72, "s": 7.06, "e": 7.52}, {"w": "and", "b": [540, 894, 593, 935], "pg": 72, "s": 7.66, "e": 8.04}, {"w": "there’s", "b": [603, 894, 694, 935], "pg": 72, "s": 8.04, "e": 8.24}, {"w": "a", "b": [704, 894, 720, 935], "pg": 72, "s": 8.24, "e": 8.32}, {"w": "break", "b": [729, 894, 808, 935], "pg": 72, "s": 8.32, "e": 8.56}, {"w": "between", "b": [817, 894, 941, 935], "pg": 72, "s": 8.56, "e": 8.84}, {"w": "lessons.", "b": [951, 894, 1059, 935], "pg": 72, "s": 8.84, "e": 9.3}, {"w": "I", "b": [1069, 894, 1077, 935], "pg": 72, "s": 9.68, "e": 10.24}, {"w": "have", "b": [1086, 894, 1153, 935], "pg": 72, "s": 10.24, "e": 10.46}, {"w": "one", "b": [1163, 894, 1217, 935], "pg": 72, "s": 10.46, "e": 10.74}, {"w": "Finnish", "b": [460, 947, 560, 987], "pg": 72, "s": 10.74, "e": 11.08}, {"w": "lesson", "b": [567, 947, 655, 987], "pg": 72, "s": 11.08, "e": 11.6}, {"w": "and", "b": [662, 947, 715, 987], "pg": 72, "s": 11.6, "e": 11.92}, {"w": "two", "b": [722, 947, 776, 987], "pg": 72, "s": 11.92, "e": 12.18}, {"w": "home", "b": [783, 947, 865, 987], "pg": 72, "s": 12.18, "e": 12.54}, {"w": "economics", "b": [872, 947, 1022, 987], "pg": 72, "s": 12.54, "e": 13.02}, {"w": "lessons", "b": [1029, 947, 1130, 987], "pg": 72, "s": 13.02, "e": 13.48}, {"w": "in", "b": [1137, 947, 1164, 987], "pg": 72, "s": 13.48, "e": 13.7}, {"w": "the", "b": [1171, 947, 1217, 987], "pg": 72, "s": 13.7, "e": 13.78}, {"w": "morning.", "b": [452, 1000, 592, 1040], "pg": 72, "s": 13.78, "e": 14.06}], "page": 72, "file": "p2.m4a"},
  p3: {"no": 3, "sent": [[0, 6], [7, 16], [17, 24], [25, 30], [31, 34]], "chunks": [[0, 1], [2, 3, 4], [5, 6], [7, 8, 9], [10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20], [21, 22, 23, 24], [25, 26, 27, 28], [29, 30], [31, 32, 33, 34]], "refs": {"bal": [[2], [18], [25]], "folk": [[21, 22, 23, 24]], "chopin": [[5, 6], [11, 12], [15, 16], [29, 30]]}, "note": {"after": ["After that", "/ˈɑːftə ðæt/", "phr.", "那之后"], "i1": ["I", "/aɪ/", "pron.", "我"], "lunch": ["have lunch", "/hæv lʌntʃ/", "phr.", "吃午饭"], "at12": ["at 12:00", "/æt twelv/", "phr.", "在 12 点"], "afternoon": ["The afternoon lessons", "/ði ˌɑːftəˈnuːn ˈlesnz/", "n.", "下午的课"], "begin": ["begin", "/bɪˈɡɪn/", "v.", "开始"], "at1230": ["at 12:30", "/æt ˌtwelv ˈθɜːti/", "phr.", "在 12 点 30 分"], "and": ["and", "/ænd/", "conj.", "并且"], "finish": ["finish", "/ˈfɪnɪʃ/", "v.", "结束"], "at215": ["at 2:15", "/æt ˌtuː fɪfˈtiːn/", "phr.", "在 2 点 15 分"], "then": ["Then", "/ðen/", "adv.", "然后"], "i2": ["I", "/aɪ/", "pron.", "我"], "goto": ["go to", "/ɡəʊ tə/", "v.", "去"], "club": ["my ice hockey club", "/maɪ aɪs ˈhɒki klʌb/", "n.", "我的冰球俱乐部"], "i3": ["I", "/aɪ/", "pron.", "我"], "usually": ["usually", "/ˈjuːʒuəli/", "adv.", "通常"], "gethome": ["get home", "/ɡet həʊm/", "phr.", "到家"], "around": ["around 4:00", "/əˈraʊnd fɔː/", "phr.", "大约 4 点"], "its": ["It’s", "/ɪts/", "phr.", "（天）是（it is）"], "already": ["already", "/ɔːlˈredi/", "adv.", "已经"], "dark": ["dark", "/dɑːk/", "adj.", "黑的，暗的"], "outside": ["outside", "/ˌaʊtˈsaɪd/", "adv.", "在外面"]}, "noteOf": {"0": "after", "1": "after", "2": "i1", "3": "lunch", "4": "lunch", "5": "at12", "6": "at12", "7": "afternoon", "8": "afternoon", "9": "afternoon", "10": "begin", "11": "at1230", "12": "at1230", "13": "and", "14": "finish", "15": "at215", "16": "at215", "17": "then", "18": "i2", "19": "goto", "20": "goto", "21": "club", "22": "club", "23": "club", "24": "club", "25": "i3", "26": "usually", "27": "gethome", "28": "gethome", "29": "around", "30": "around", "31": "its", "32": "already", "33": "dark", "34": "outside"}, "marks": [[["box", [0, 1]]], [["box", [11, 12]], ["box", [15, 16]]], [["box", [17]]], [["box", [29, 30]]], [["under", [32, 33]]]], "actors": {"bal": ["i2", [18], "I"], "folk": ["club", [21, 22, 23, 24], "my ice hockey club"], "chopin": ["around", [29, 30], "around 4:00"]}, "routes": {"bal": {"3": "have lunch", "4": "have lunch", "27": "get home", "28": "get home"}, "folk": {"21": "my ice hockey club", "22": "my ice hockey club", "23": "my ice hockey club", "24": "my ice hockey club"}, "chopin": {"5": "at 12:00", "6": "at 12:00", "11": "at 12:30", "12": "at 12:30", "15": "at 2:15", "16": "at 2:15", "29": "around 4:00", "30": "around 4:00", "32": "already dark", "33": "already dark"}}, "key": "p3", "words": [{"w": "After", "b": [605, 1000, 682, 1040], "pg": 72, "s": 0.0, "e": 0.84}, {"w": "that,", "b": [695, 1000, 766, 1040], "pg": 72, "s": 0.84, "e": 1.1}, {"w": "I", "b": [227, 1053, 235, 1093], "pg": 72, "s": 1.3, "e": 1.38}, {"w": "have", "b": [246, 1053, 315, 1093], "pg": 72, "s": 1.38, "e": 1.6}, {"w": "lunch", "b": [326, 1053, 408, 1093], "pg": 72, "s": 1.6, "e": 1.84}, {"w": "at", "b": [419, 1053, 447, 1093], "pg": 72, "s": 1.84, "e": 2.04}, {"w": "12:00.", "b": [459, 1053, 545, 1093], "pg": 72, "s": 2.37, "e": 2.7}, {"w": "The", "b": [555, 1053, 609, 1093], "pg": 72, "s": 2.7, "e": 3.16}, {"w": "afternoon", "b": [620, 1053, 766, 1093], "pg": 72, "s": 3.16, "e": 3.62}, {"w": "lessons", "b": [227, 1106, 335, 1146], "pg": 72, "s": 3.62, "e": 4.14}, {"w": "begin", "b": [347, 1106, 432, 1146], "pg": 72, "s": 4.14, "e": 4.48}, {"w": "at", "b": [444, 1106, 472, 1146], "pg": 72, "s": 4.48, "e": 4.7}, {"w": "12:30", "b": [484, 1106, 565, 1146], "pg": 72, "s": 4.99, "e": 5.28}, {"w": "and", "b": [576, 1106, 632, 1146], "pg": 72, "s": 5.28, "e": 5.6}, {"w": "finish", "b": [644, 1106, 726, 1146], "pg": 72, "s": 5.6, "e": 6.0}, {"w": "at", "b": [738, 1106, 766, 1146], "pg": 72, "s": 6.0, "e": 6.22}, {"w": "2:15.", "b": [227, 1158, 292, 1198], "pg": 72, "s": 6.74, "e": 7.26}, {"w": "Then", "b": [297, 1158, 368, 1198], "pg": 72, "s": 7.26, "e": 7.84}, {"w": "I", "b": [375, 1158, 383, 1198], "pg": 72, "s": 7.84, "e": 8.06}, {"w": "go", "b": [390, 1158, 427, 1198], "pg": 72, "s": 8.06, "e": 8.22}, {"w": "to", "b": [434, 1158, 463, 1198], "pg": 72, "s": 8.22, "e": 8.36}, {"w": "my", "b": [470, 1158, 513, 1198], "pg": 72, "s": 8.36, "e": 8.5}, {"w": "ice", "b": [520, 1158, 559, 1198], "pg": 72, "s": 8.5, "e": 8.82}, {"w": "hockey", "b": [566, 1158, 666, 1198], "pg": 72, "s": 8.82, "e": 9.12}, {"w": "club.", "b": [673, 1158, 740, 1198], "pg": 72, "s": 9.12, "e": 9.44}, {"w": "I", "b": [227, 1243, 235, 1283], "pg": 72, "s": 9.68, "e": 10.12}, {"w": "usually", "b": [247, 1243, 352, 1283], "pg": 72, "s": 10.12, "e": 10.48}, {"w": "get", "b": [364, 1243, 413, 1283], "pg": 72, "s": 10.48, "e": 10.72}, {"w": "home", "b": [425, 1243, 510, 1283], "pg": 72, "s": 10.72, "e": 10.98}, {"w": "around", "b": [522, 1243, 629, 1283], "pg": 72, "s": 10.98, "e": 11.28}, {"w": "4:00.", "b": [641, 1243, 712, 1283], "pg": 72, "s": 11.58, "e": 11.88}, {"w": "It’s", "b": [724, 1243, 766, 1283], "pg": 72, "s": 11.88, "e": 12.46}, {"w": "already", "b": [227, 1295, 341, 1336], "pg": 72, "s": 12.46, "e": 12.76}, {"w": "dark", "b": [355, 1295, 422, 1336], "pg": 72, "s": 12.76, "e": 13.04}, {"w": "outside.", "b": [436, 1295, 561, 1336], "pg": 72, "s": 13.04, "e": 13.46}], "page": 72, "file": "p3.m4a", "anat": {}},
  p4: {"no": 4, "sent": [[0, 5], [6, 15], [16, 23], [24, 32], [33, 42]], "chunks": [[0, 1, 2, 3], [4, 5], [6, 7], [8, 9, 10, 11, 12], [13, 14, 15], [16, 17, 18, 19], [20, 21, 22, 23], [24, 25, 26], [27, 28], [29, 30, 31, 32], [33, 34], [35, 36, 37, 38], [39, 40, 41, 42]], "refs": {"bal": [[0], [8], [25], [38]], "folk": [[11, 12]], "chopin": [[4, 5], [13, 14, 15], [33, 34]]}, "note": {"i1": ["I", "/aɪ/", "pron.", "我"], "often": ["often", "/ˈɒfn/", "adv.", "经常"], "dinner": ["have dinner", "/hæv ˈdɪnə/", "phr.", "吃晚饭"], "at6": ["at 6:00", "/æt sɪks/", "phr.", "在 6 点"], "after": ["After that", "/ˈɑːftə ðæt/", "phr.", "那之后"], "i2": ["I", "/aɪ/", "pron.", "我"], "read": ["read with", "/riːd wɪð/", "v.", "和……一起读书"], "parents": ["my parents", "/maɪ ˈpeərənts/", "n.", "我的父母"], "hour": ["for an hour", "/fər ən ˈaʊə/", "phr.", "一个小时（持续多久）"], "thats": ["That’s", "/ðæts/", "phr.", "那是（that is）"], "part": ["an important part", "/ən ɪmˈpɔːtnt pɑːt/", "n.", "重要的一部分"], "of": ["of my everyday life", "/əv maɪ ˈevrideɪ laɪf/", "phr.", "我日常生活的"], "then": ["Then", "/ðen/", "adv.", "然后"], "i3": ["I", "/aɪ/", "pron.", "我"], "prepare": ["prepare", "/prɪˈpeə/", "v.", "准备，收拾"], "bag": ["my schoolbag", "/maɪ ˈskuːlbæɡ/", "n.", "我的书包"], "next": ["for the next day", "/fə ðə nekst deɪ/", "phr.", "为第二天"], "at930": ["At 9:30", "/æt ˌnaɪn ˈθɜːti/", "phr.", "在 9 点 30 分"], "time": ["it’s time for me", "/ɪts taɪm fə miː/", "phr.", "是我该……的时候了"], "bed": ["to go to bed", "/tə ɡəʊ tə bed/", "phr.", "去睡觉"]}, "noteOf": {"0": "i1", "1": "often", "2": "dinner", "3": "dinner", "4": "at6", "5": "at6", "6": "after", "7": "after", "8": "i2", "9": "read", "10": "read", "11": "parents", "12": "parents", "13": "hour", "14": "hour", "15": "hour", "16": "thats", "17": "part", "18": "part", "19": "part", "20": "of", "21": "of", "22": "of", "23": "of", "24": "then", "25": "i3", "26": "prepare", "27": "bag", "28": "bag", "29": "next", "30": "next", "31": "next", "32": "next", "33": "at930", "34": "at930", "35": "time", "36": "time", "37": "time", "38": "time", "39": "bed", "40": "bed", "41": "bed", "42": "bed"}, "anat": {"4": [{"id": "at", "parts": [["At 9:30,", "chopin"]], "kind": "next", "ref": "chopin", "q": "What time? 几点？", "g": "在 9 点 30 分", "gl": "时间状语（at + 钟点）", "ps": [33, 34]}, {"id": "time", "parts": [["it’s time", "ink"]], "kind": "trunk", "g": "是……的时候了", "gl": "it’s time 句型（it 指时间）", "ps": [35, 36]}, {"id": "for", "parts": [["for me", "bal"]], "kind": "mod", "head": "time", "ref": "bal", "q": "For whom? 谁该？", "g": "对我来说", "gl": "for + 人：谁去做", "ps": [37, 38]}, {"id": "bed", "parts": [["to go to bed.", "ink"]], "kind": "mod", "head": "time", "q": "Time to do what? 该做什么？", "g": "去睡觉", "gl": "不定式（time to do sth.）", "ps": [39, 40, 41, 42]}]}, "marks": [[["box", [4, 5]]], [["box", [13, 14, 15]]], [], [], [["box", [33, 34]]]], "actors": {"bal": ["i2", [8], "I"], "folk": ["parents", [11, 12], "my parents"], "chopin": ["hour", [13, 14, 15], "for an hour"]}, "routes": {"bal": {"26": "prepare my schoolbag", "27": "prepare my schoolbag", "28": "prepare my schoolbag", "39": "go to bed", "40": "go to bed", "41": "go to bed", "42": "go to bed"}, "folk": {"11": "my parents", "12": "my parents"}, "chopin": {"4": "at 6:00", "5": "at 6:00", "13": "for an hour", "14": "for an hour", "15": "for an hour", "33": "At 9:30", "34": "At 9:30"}}, "key": "p4", "words": [{"w": "I", "b": [575, 1295, 583, 1336], "pg": 72, "s": 0.0, "e": 0.68}, {"w": "often", "b": [597, 1295, 679, 1336], "pg": 72, "s": 0.68, "e": 1.06}, {"w": "have", "b": [693, 1295, 766, 1336], "pg": 72, "s": 1.06, "e": 1.34}, {"w": "dinner", "b": [227, 1348, 321, 1388], "pg": 72, "s": 1.34, "e": 1.56}, {"w": "at", "b": [332, 1348, 360, 1388], "pg": 72, "s": 1.56, "e": 1.82}, {"w": "6:00.", "b": [370, 1348, 438, 1388], "pg": 72, "s": 2.19, "e": 2.56}, {"w": "After", "b": [449, 1348, 520, 1388], "pg": 72, "s": 2.56, "e": 3.06}, {"w": "that,", "b": [531, 1348, 597, 1388], "pg": 72, "s": 3.06, "e": 3.3}, {"w": "I", "b": [608, 1348, 616, 1388], "pg": 72, "s": 3.54, "e": 3.68}, {"w": "read", "b": [627, 1348, 691, 1388], "pg": 72, "s": 3.68, "e": 3.94}, {"w": "with", "b": [702, 1348, 765, 1388], "pg": 72, "s": 3.94, "e": 4.12}, {"w": "my", "b": [227, 1401, 272, 1441], "pg": 72, "s": 4.12, "e": 4.3}, {"w": "parents", "b": [286, 1401, 406, 1441], "pg": 72, "s": 4.3, "e": 4.66}, {"w": "for", "b": [420, 1401, 463, 1441], "pg": 72, "s": 4.66, "e": 4.88}, {"w": "an", "b": [477, 1401, 514, 1441], "pg": 72, "s": 4.88, "e": 5.0}, {"w": "hour.", "b": [529, 1401, 610, 1441], "pg": 72, "s": 5.0, "e": 5.28}, {"w": "That’s", "b": [622, 1401, 715, 1441], "pg": 72, "s": 5.64, "e": 6.14}, {"w": "an", "b": [729, 1401, 766, 1441], "pg": 72, "s": 6.14, "e": 6.24}, {"w": "important", "b": [227, 1454, 379, 1494], "pg": 72, "s": 6.24, "e": 6.64}, {"w": "part", "b": [391, 1454, 453, 1494], "pg": 72, "s": 6.64, "e": 7.0}, {"w": "of", "b": [465, 1454, 495, 1494], "pg": 72, "s": 7.0, "e": 7.14}, {"w": "my", "b": [507, 1454, 552, 1494], "pg": 72, "s": 7.14, "e": 7.32}, {"w": "everyday", "b": [564, 1454, 700, 1494], "pg": 72, "s": 7.32, "e": 7.7}, {"w": "life.", "b": [712, 1454, 766, 1494], "pg": 72, "s": 7.7, "e": 8.24}, {"w": "Then", "b": [227, 1507, 299, 1547], "pg": 72, "s": 8.46, "e": 8.9}, {"w": "I", "b": [310, 1507, 318, 1547], "pg": 72, "s": 8.9, "e": 9.04}, {"w": "prepare", "b": [328, 1507, 441, 1547], "pg": 72, "s": 9.04, "e": 9.38}, {"w": "my", "b": [452, 1507, 496, 1547], "pg": 72, "s": 9.38, "e": 9.58}, {"w": "schoolbag", "b": [507, 1507, 657, 1547], "pg": 72, "s": 9.88, "e": 10.18}, {"w": "for", "b": [668, 1507, 708, 1547], "pg": 72, "s": 10.18, "e": 10.38}, {"w": "the", "b": [719, 1507, 766, 1547], "pg": 72, "s": 10.38, "e": 10.48}, {"w": "next", "b": [227, 1559, 289, 1599], "pg": 72, "s": 10.48, "e": 10.68}, {"w": "day.", "b": [297, 1559, 353, 1599], "pg": 72, "s": 10.68, "e": 11.0}, {"w": "At", "b": [361, 1559, 392, 1599], "pg": 72, "s": 11.36, "e": 11.8}, {"w": "9:30,", "b": [401, 1559, 466, 1599], "pg": 72, "s": 12.19, "e": 12.58}, {"w": "it’s", "b": [474, 1559, 512, 1599], "pg": 72, "s": 12.58, "e": 12.92}, {"w": "time", "b": [520, 1559, 583, 1599], "pg": 72, "s": 12.92, "e": 13.14}, {"w": "for", "b": [592, 1559, 630, 1599], "pg": 72, "s": 13.14, "e": 13.36}, {"w": "me", "b": [639, 1559, 683, 1599], "pg": 72, "s": 13.36, "e": 13.48}, {"w": "to", "b": [691, 1559, 721, 1599], "pg": 72, "s": 13.48, "e": 13.6}, {"w": "go", "b": [729, 1559, 766, 1599], "pg": 72, "s": 13.6, "e": 13.74}, {"w": "to", "b": [227, 1612, 256, 1652], "pg": 72, "s": 13.74, "e": 13.88}, {"w": "bed.", "b": [263, 1612, 324, 1652], "pg": 72, "s": 13.88, "e": 14.18}], "page": 72, "file": "p4.m4a"},
};
// PARA>>
const IS5 = (k) => k === 'p5' && !PARA_DATA.p5 && !!PARA_DATA.p6;          // 肖邦第 5 段走自己的老路；别的课全部走通用的段落数据
const PKEYS = (PARA_DATA.p6 && !PARA_DATA.p5 ? [...Object.keys(PARA_DATA), 'p5'] : Object.keys(PARA_DATA)).sort((a, b) => +a.slice(1) - +b.slice(1)), NP = PKEYS.length;
const START = (() => { try { const q = new URLSearchParams(location.search).get('para'); return q && /^[1-9]$/.test(q) ? 'p' + q : 'p1'; } catch { return 'p1'; } })();          // 打开时从第几段开始（默认第 1 段；?para=5 直接到第 5 段）

export default {
  id: 'u6timo',
  fig: 'Section B 1b',
  title: "One of Timo’s School Days（Timo 的一天）",
  flow: 'explore',
  ask: "How different are people’s daily routines?",
  need: '跟着朗读，书中间长出一座小剧场；每句读完停下来，点书上的词、点戏里的人。',
  conclusion: { crops: [{ page: 72, rect: [60, 220, 450, 690] }], quote: "At 9:30, it’s time for me to go to bed.", src: "课本 · Unit 6 Section B" },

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
    // ── One of Timo’s School Days（七上 Unit 6 Section B）：赫尔辛基十二月的一天。天色严格跟着课文说到的钟点走（那里十二月九点多才日出、三点多日落）。
    //   台子：从书页上隆起的一块雪地。左边是 Timo 家（剖开的房子：左边卧室、右边厨房，后墙开窗），屋后一条雪街、远处赫尔辛基白色大教堂的绿顶；右边一条雪路通到学校。
    //   第 1 段 7:40 窗外还是夜：Timo 睡着，爸妈在厨房；December 日历、Every Tuesday 日历上所有星期二一列亮起来；闹钟指针转到 7:40 响，Timo 坐起来；
    //     走进厨房坐下，收音机先播新闻、再换成音乐（news or music），一边吃早饭；碗放下（After breakfast）才起身，穿上外套出门，
    //     沿雪路走到学校，路边的钟扫过 10 分钟（a 10-minute walk）；出门时天色慢慢转成黎明前的蓝
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.62;          // 镜头离得近：飘出的短语字号小一点
    const SX = { pops: new Set(), walks: [] };
    // ── 尺寸：Timo 高 TM.H；台面坐标 x 右、z 朝镜头、y 上
    const TM = { H: 0.16, GY: 0.014, DIR: [0, 0.5, 0.866] }, TK = TM.H / 0.12;          // TK：家具跟着人的大小放大
    const tmSS = (t) => t * t * (3 - 2 * t), tmC = (t) => Math.min(1, Math.max(0, t)), tmLerp = (a, b, k) => a + (b - a) * k;
    const tmRk = (T, a, b) => tmSS(tmC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const tmWin = (T, a, b, c, d) => tmRk(T, a, b) * (1 - tmRk(T, c, d));          // a…b 进、c…d 出
    const tmV = (x, y, z) => new V3(x, y, z);
    const tmSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const tmFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const tmBox = (w, h, d, mat, g, x, y, z, shadow = true) => { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), shadow); m.position.set(x, y, z); g.add(m); return m; };
    // ── 房子：左边卧室、右边厨房；后墙、左墙、右墙（开门）围着，前面和顶上敞开给我们看
    const HS = { x0: -0.37, x1: 0.2, zB: -0.13, zF: 0.12, xP: -0.072, pz1: -0.068, WH: 0.235, WT: 0.012 };
    HS.FY = TM.GY + 0.014;          // 屋里地板面
    const BD = { x0: -0.125 - 0.15 * TK, x1: -0.125, z0: -0.125, z1: -0.125 + 0.066 * TK, mY: HS.FY + 0.03 * TK };          // 床：靠后墙，床头在右
    const NT = { x: -0.097, z: -0.105, h: 0.036 * TK };          // 床头柜（闹钟、台灯）
    const KT = { x: 0.062, z: 0.022, w: 0.1 * TK, d: 0.064 * TK, h: 0.052 * TK };          // 厨房的餐桌
    const SEAT = { timo: [0.052, -0.058], dad: [0.062 + 0.072 * TK, 0.024], mum: [0.062 - 0.072 * TK, 0.024] };
    const DOOR = { z0: -0.09, z1: -0.026 };          // 右墙上的门
    const SCH = { x0: 0.225, x1: 0.4, z0: -0.335, z1: -0.19, h: 0.14, door: 0.285 };          // 学校
    const CLK2 = { x: 0.405, z: 0.045, h: 0.13, r: 0.026 };          // 路边的钟
    const tmInHouse = (x, z) => x > HS.x0 && x < HS.x1 + 0.004 && z > HS.zB && z < HS.zF;
    const tmGY = (x, z) => (tmInHouse(x, z) ? HS.FY : TM.GY);
    // ── 材质
    const tmMats = () => {
      const T = (SX.mat = {});
      T.snow = tmFg(M(0xf4f7fa, 0.95)); T.snowBank = tmFg(M(0xfafcfd, 0.9)); T.plinth = envM(0xb9b4ab, 0.9); T.track = envM(0xd3d9df, 0.95);          // 雪算前景：夜里是亮一点的蓝白，不沉成深色
      T.wall = tmFg(M(0xece6da, 0.9)); T.wallK = tmFg(M(0xe6e9e2, 0.9)); T.cut = tmFg(M(0x8f877c, 0.9)); T.skirt = tmFg(M(0xa9a196, 0.85));          // 屋里算前景：夜里屋子被灯照着，不跟远处一起沉下去
      T.floor = tmFg(M(0xffffff, 0.85, { map: canvasTex(512, 300, (x, w, h) => { x.fillStyle = '#c9ad87'; x.fillRect(0, 0, w, h); const n = 9; for (let r = 0; r < n; r++) { const y0 = (r * h) / n, off = (r * 173) % w; x.fillStyle = r % 2 ? 'rgba(110,80,50,0.07)' : 'rgba(255,245,225,0.08)'; x.fillRect(0, y0, w, h / n); x.fillStyle = 'rgba(90,65,40,0.35)'; x.fillRect(0, y0, w, 2); for (let c = 0; c < 3; c++) x.fillRect((off + (c * w) / 2.6) % w, y0, 2, h / n); } }) })); T.floor.userData.inkKeepTextures = true;          // 浅色木地板
      T.frame = tmFg(M(0xf4f2ec, 0.6)); T.curtain = tmFg(M(0xc9cfd6, 0.9));
      T.glass = new THREE.MeshStandardMaterial({ color: 0x1c2848, roughness: 0.3, emissive: 0x1c2848, emissiveIntensity: 1 }); T.glass.userData.base = T.glass.color.clone();          // 窗玻璃：跟着天色（夜里深蓝、黎明前的蓝、白天浅）
      T.wood = tmFg(M(0xa47a52, 0.7)); T.woodL = tmFg(M(0xcdb08a, 0.75)); T.sheet = tmFg(M(0xe9edf2, 0.85)); T.duvet = tmFg(M(0x8fa6bf, 0.85)); T.pillow = tmFg(M(0xf4f3ef, 0.8));
      T.counter = tmFg(M(0xd9d6cf, 0.7)); T.counterTop = tmFg(M(0x9a9a96, 0.5)); T.stove = tmFg(M(0x3a3c40, 0.5)); T.plinth = tmFg(M(0xa9a49b, 0.9));
      T.chair = tmFg(M(0xb08a62, 0.7)); T.cloth = tmFg(M(0xe9e4d8, 0.85));
      T.bowl = tmFg(M(0xf2efe8, 0.45)); T.porridge = tmFg(M(0xe3cfa0, 0.8)); T.spoon = tmFg(M(0xc9ccd0, 0.3)); T.cup = tmFg(M(0x6f8aa0, 0.5));
      T.lampShade = tmFg(M(0xf1e4c4, 0.8, { emissive: 0xffd08a, emissiveIntensity: 0 })); T.lampBase = tmFg(M(0x6b6660, 0.5));
      T.candle = tmFg(M(0xf4efe4, 0.7)); T.flame = new THREE.MeshBasicMaterial({ color: 0xffc35a, toneMapped: false });
      T.paper = tmFg(M(0xffffff, 0.9, { side: THREE.DoubleSide, map: canvasTex(192, 128, (x, w, h) => { x.fillStyle = '#ece7da'; x.fillRect(0, 0, w, h); x.fillStyle = '#3a3a3a'; x.fillRect(10, 8, w - 20, 16); x.fillStyle = 'rgba(40,40,40,0.55)'; for (let c = 0; c < 3; c++) for (let r = 0; r < 9; r++) x.fillRect(10 + c * 58, 32 + r * 10, 50 - (r % 3) * 6, 4); x.fillStyle = '#9aa0a6'; x.fillRect(w / 2 - 1, 30, 2, h - 36); }) })); T.paper.userData.inkKeepTextures = true;          // 报纸：报头、三栏字
      T.coat = tmFg(M(0x355a58, 0.8)); T.beanie = tmFg(M(0x5d6670, 0.85));
      T.post = envM(0x3e4248, 0.5); T.lampHead = envM(0x50545a, 0.5);
      T.spruce = envM(0x50705e, 0.9); T.spruceSnow = envM(0xf3f5f7, 0.9); T.trunk = envM(0x6e5a48, 0.9);
      T.roofSnow = envM(0xf5f7f9, 0.9); T.cathW = envM(0xf3f1ea, 0.8, { emissive: 0xfff4dc, emissiveIntensity: 0 }); T.dome = envM(0x6f9e8a, 0.6, { emissive: 0x9fd0b8, emissiveIntensity: 0 }); T.cathD = envM(0xd7d3c9, 0.8);
      T.floorC = tmFg(M(0xd8c4a2, 0.85)); T.wallC = tmFg(M(0xe9e6dd, 0.9)); T.desk = tmFg(M(0xd9c6a4, 0.75)); T.deskLeg = tmFg(M(0x7a7f84, 0.5)); T.book1 = tmFg(M(0x5d7a96, 0.8)); T.book2 = tmFg(M(0xb8a06a, 0.8));
      T.floorK = tmFg(M(0xffffff, 0.85, { map: canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#d9d8d2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(140,140,132,0.5)'; x.lineWidth = 2; for (let i = 0; i <= 12; i++) { x.beginPath(); x.moveTo((i * w) / 12, 0); x.lineTo((i * w) / 12, h); x.stroke(); } for (let j = 0; j <= 8; j++) { x.beginPath(); x.moveTo(0, (j * h) / 8); x.lineTo(w, (j * h) / 8); x.stroke(); } }) })); T.floorK.userData.inkKeepTextures = true;
      T.wallK2 = tmFg(M(0xe3e8e4, 0.9)); T.ovenGlass = tmFg(M(0x2b2f36, 0.3)); T.dough = tmFg(M(0xf1e2c2, 0.8)); T.bun = tmFg(M(0xecd9b0, 0.8)); T.steel = tmFg(M(0xc6cacd, 0.35)); T.foodA = tmFg(M(0xd9a35a, 0.7)); T.foodB = tmFg(M(0x7f9d5a, 0.8));
      T.apron = tmFg(M(0xeee9dd, 0.85)); T.helmet = tmFg(M(0xe9ecef, 0.4));
      T.ice = tmFg(M(0xffffff, 0.2, { map: canvasTex(256, 128, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2); gr.addColorStop(0, '#f6fbfe'); gr.addColorStop(1, '#d4e6f1'); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(150,180,205,0.4)'; x.lineWidth = 1.5; for (let i = 0; i < 12; i++) { x.beginPath(); x.ellipse(w / 2 + Math.sin(i) * 40, h / 2 + Math.cos(i * 1.7) * 18, 30 + i * 7, 12 + i * 3, i * 0.4, 0, 5); x.stroke(); } }) })); T.ice.userData.inkKeepTextures = true;
      T.boards = tmFg(M(0xf4f4f1, 0.5)); T.boardTop = tmFg(M(0x3f6fae, 0.5)); T.iceLine = new THREE.MeshBasicMaterial({ color: 0xc23a3a, transparent: true, opacity: 0.55, depthWrite: false }); T.goal = tmFg(M(0xc8282c, 0.5)); T.net = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false });
      T.school = envM(0xe7dcc6, 0.9); T.schoolRoof = envM(0x8d8a84, 0.8); T.schoolGlass = new THREE.MeshStandardMaterial({ color: 0x2a3550, roughness: 0.3, emissive: 0xffcf86, emissiveIntensity: 0 }); T.schoolGlass.userData.base = T.schoolGlass.color.clone();
    };
    // ── 墙：一面墙按开口切成几块（窗台下、窗楣上、两窗之间）；顶上一道深色的剖面
    const tmWall = (g, axis, a0, a1, c, holes, mat) => {          // axis 'x'：沿 x 的墙（z = c）；'z'：沿 z 的墙（x = c）
      const T = SX.mat, H = HS.WH, t = HS.WT, put = (u0, u1, y0, y1) => { if (u1 - u0 < 0.0005 || y1 - y0 < 0.0005) return; const L = u1 - u0, h = y1 - y0, u = (u0 + u1) / 2, y = HS.FY + (y0 + y1) / 2; if (axis === 'x') tmBox(L, h, t, mat, g, u, y, c); else tmBox(t, h, L, mat, g, c, y, u); };
      const hs = [...holes].sort((p, q) => p.u0 - q.u0); let u = a0;
      for (const o of hs) { put(u, o.u0, 0, H); put(o.u0, o.u1, 0, o.y0); put(o.u0, o.u1, o.y1, H); u = o.u1; }
      put(u, a1, 0, H);
      const L = a1 - a0; if (axis === 'x') { tmBox(L + t, 0.004, t + 0.001, T.cut, g, (a0 + a1) / 2, HS.FY + H + 0.002, c); tmBox(L, 0.012, 0.002, T.skirt, g, (a0 + a1) / 2, HS.FY + 0.006, c + t / 2 + 0.001); } else tmBox(t + 0.001, 0.004, L + t, T.cut, g, c, HS.FY + H + 0.002, (a0 + a1) / 2);          // 剖开的墙顶一道深色；踢脚线
    };
    const tmWindow = (g, x, z, w, y0, y1) => {          // 后墙上的一扇窗：窗框、十字窗棂、玻璃、两边窗帘
      const T = SX.mat, h = y1 - y0, y = HS.FY + (y0 + y1) / 2;
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), T.glass); gl.position.set(x, y, z); gl.raycast = () => {}; gl.userData.noFrame = true; gl.userData.noOutline = true; g.add(gl);
      for (const [fw, fh, dx, dy] of [[w + 0.008, 0.006, 0, h / 2], [w + 0.008, 0.008, 0, -h / 2], [0.006, h, -w / 2, 0], [0.006, h, w / 2, 0], [0.003, h, 0, 0], [w, 0.003, 0, 0.004]]) tmBox(fw, fh, 0.008, T.frame, g, x + dx, y + dy, z + 0.003);
      for (const s of [-1, 1]) { const c = tmBox(0.016, h + 0.02, 0.004, T.curtain, g, x + s * (w / 2 + 0.006), y - 0.004, z + 0.009); c.scale.x = 1; }
      return gl;
    };
    // ── 闹钟：红色的双铃闹钟，钟面朝我们；时针分针可以转
    const tmAlarm = () => {
      const g = new THREE.Group(), red = tmFg(M(0xc8282c, 0.45)), metal = tmFg(M(0xd9dadc, 0.3)), dark = tmFg(M(0x222226, 0.5)), R = 0.017;
      const face = tmFg(M(0xffffff, 0.6, { map: canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#f7f4ec'; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill(); x.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = i % 3 ? 52 : 46; x.save(); x.translate(64 + Math.sin(a) * 56, 64 - Math.cos(a) * 56); x.rotate(a); x.fillRect(-2, 0, 4, 56 - r0 + 6); x.restore(); } x.font = 'bold 22px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; [[12, 0], [3, 1], [6, 2], [9, 3]].forEach(([n, i]) => { const a = (i / 4) * Math.PI * 2; x.fillText(String(n), 64 + Math.sin(a) * 36, 64 - Math.cos(a) * 36 + 1); }); }) })); face.userData.inkKeepTextures = true;
      const body = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.012, 28), red)); body.rotation.x = Math.PI / 2; body.position.set(0, R + 0.006, 0); g.add(body);
      const fc = new THREE.Mesh(new THREE.CircleGeometry(R * 0.86, 28), face); fc.position.set(0, R + 0.006, 0.0062); fc.raycast = () => {}; fc.userData.noFrame = true; fc.userData.noOutline = true; g.add(fc);
      for (const s of [-1, 1]) { const b = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0085, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), metal)); b.position.set(s * 0.011, 2 * R + 0.005, 0); b.rotation.z = -s * 0.5; g.add(b); const l = tmBox(0.003, 0.008, 0.003, dark, g, s * 0.011, 0.003, 0); l.rotation.z = s * 0.4; }
      tmBox(0.002, 0.006, 0.002, metal, g, 0, 2 * R + 0.008, 0);
      const hands = joint(g, 0, R + 0.006, 0.0075); SX.alarmHM = tmFg(M(0x1b1b1e, 0.4)); SX.alarmMin = joint(hands, 0, 0, 0.0004); SX.alarmHr = joint(hands, 0, 0, 0.0008);
      { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0016, R * 0.78, 0.0008), SX.alarmHM), false); m.position.y = R * 0.36; SX.alarmMin.add(m); }
      { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0022, R * 0.52, 0.0008), SX.alarmHM), false); m.position.y = R * 0.24; SX.alarmHr.add(m); }
      SX.alarmMats = [red, metal, dark, face]; g.userData.body = body; return g;
    };
    const tmSetClock = (minJ, hrJ, h, m) => { minJ.rotation.z = -(m / 60) * Math.PI * 2; hrJ.rotation.z = -(((h % 12) + m / 60) / 12) * Math.PI * 2; };
    // ── 日历：十二月（星期一开头；12 月 1 日是星期一），星期二那一列可以一格格亮起来
    const CAL = { c: document.createElement('canvas'), n: -1 }; CAL.c.width = 320; CAL.c.height = 384;
    const tmCalDraw = (n) => {
      const x = CAL.c.getContext('2d'), w = 320, h = 384; x.fillStyle = '#f7f5ef'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#41505e'; x.fillRect(0, 0, w, 74); x.fillStyle = '#f7f5ef'; x.font = 'bold 40px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DECEMBER', w / 2, 40);
      const cw = (w - 20) / 7, top = 96, rh = 54; x.font = 'bold 22px Arial'; ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => { x.fillStyle = i === 1 && n > 0 ? '#c8282c' : '#6a6a6a'; x.fillText(d, 10 + cw * (i + 0.5), top); });
      x.font = 'bold 26px Arial'; for (let d = 1; d <= 31; d++) { const c = (d - 1) % 7, r = Math.floor((d - 1) / 7), cx = 10 + cw * (c + 0.5), cy = top + 40 + r * rh, on = c === 1 && r < n;
        if (on) { x.fillStyle = '#c8282c'; x.fillRect(cx - cw / 2 + 3, cy - rh / 2 + 4, cw - 6, rh - 8); }
        x.fillStyle = on ? '#ffffff' : c >= 5 ? '#9a6a60' : '#2c2c2c'; x.fillText(String(d), cx, cy + 1); }
      x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 2; for (let r = 0; r <= 5; r++) { x.beginPath(); x.moveTo(10, top + 13 + r * rh); x.lineTo(w - 10, top + 13 + r * rh); x.stroke(); }
      if (CAL.tex) CAL.tex.needsUpdate = true;
    };
    const tmCalendar = () => {
      tmCalDraw(0); CAL.tex = new THREE.CanvasTexture(CAL.c); CAL.tex.colorSpace = THREE.SRGBColorSpace; CAL.tex.anisotropy = 8;
      const g = new THREE.Group(), m = tmFg(M(0xffffff, 0.8, { map: CAL.tex })); m.userData.inkKeepTextures = true; SX.calM = m;
      const W = 0.085, H = 0.1; tmBox(W, H, 0.003, m, g, 0, 0, 0).material = [SX.mat.frame, SX.mat.frame, SX.mat.frame, SX.mat.frame, m, SX.mat.frame];
      tmBox(0.004, 0.004, 0.004, tmFg(M(0x333333, 0.5)), g, 0, H / 2 + 0.002, 0.002);
      return g;
    };
    // ── 收音机：一台小收音机，正面一块会亮的小屏（NEWS / MUSIC），一边是喇叭网
    const RAD = { c: document.createElement('canvas'), st: '' }; RAD.c.width = 160; RAD.c.height = 56;
    const tmRadDraw = (st) => { if (st === RAD.st) return; RAD.st = st; const x = RAD.c.getContext('2d'), w = 160, h = 56; x.fillStyle = st ? '#b9e0c8' : '#33403a'; x.fillRect(0, 0, w, h); if (st) { x.fillStyle = '#16301f'; x.font = 'bold 34px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(st === 'news' ? 'NEWS' : '♪ MUSIC', w / 2, h / 2 + 2); } if (RAD.tex) RAD.tex.needsUpdate = true; };
    const tmRadio = () => {
      const g = new THREE.Group(), body = tmFg(M(0x7b8f86, 0.6)), grille = tmFg(M(0xffffff, 0.8, { map: canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#3c4440'; x.fillRect(0, 0, w, h); x.fillStyle = '#9aa29e'; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(5 + i * 9, 5 + j * 9, 2.4, 0, 7); x.fill(); } }) })), knob = tmFg(M(0xe9e6de, 0.5));
      grille.userData.inkKeepTextures = true;
      const W = 0.044, H = 0.027, D = 0.016; tmBox(W, H, D, body, g, 0, H / 2, 0);
      tmRadDraw(''); RAD.tex = new THREE.CanvasTexture(RAD.c); RAD.tex.colorSpace = THREE.SRGBColorSpace;
      SX.radScr = new THREE.MeshStandardMaterial({ map: RAD.tex, emissive: 0xffffff, emissiveMap: RAD.tex, emissiveIntensity: 0.25, roughness: 0.4 }); SX.radScr.userData.inkKeepTextures = true; SX.radScr.userData.base = new THREE.Color(1, 1, 1); SX.radScr.userData.inkFg = true;
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.0078), SX.radScr); scr.position.set(-0.008, H * 0.62, D / 2 + 0.0004); scr.raycast = () => {}; scr.userData.noFrame = true; scr.userData.noOutline = true; g.add(scr);
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(0.013, 0.013), grille); gr.position.set(0.012, H * 0.5, D / 2 + 0.0004); gr.raycast = () => {}; gr.userData.noFrame = true; gr.userData.noOutline = true; g.add(gr);
      SX.radBtn = tmBox(0.006, 0.0025, 0.005, knob, g, -0.012, H + 0.001, 0); tmBox(0.006, 0.0025, 0.005, knob, g, -0.003, H + 0.001, 0);
      { const a = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.045, 5), SX.mat.spoon)); a.position.set(0.017, H + 0.02, -0.004); a.rotation.z = -0.35; g.add(a); }          // 天线
      SX.radMats = [body, grille, knob, SX.radScr];
      SX.notes = [0, 1, 2].map((i) => { const sh = new THREE.Shape(); sh.absellipse(0, 0, 0.0035, 0.0027, 0, Math.PI * 2, false, 0.3); const ng = new THREE.ExtrudeGeometry(sh, { depth: 0.0012, bevelEnabled: false }); const nm = tmFg(M(0x2b2b30, 0.5)); const n = new THREE.Group(); n.add(tmSolid(new THREE.Mesh(ng, nm), false)); tmBox(0.0008, 0.011, 0.0012, nm, n, 0.0031, 0.0055, 0.0006, false); if (i !== 1) tmBox(0.004, 0.0012, 0.0012, nm, n, 0.005, 0.0105, 0.0006, false); n.visible = false; g.add(n); return n; });          // 音乐响起时从喇叭飘出的几个音符
      return g;
    };
    // ── 家具
    const tmChair = (T) => { const g = new THREE.Group(); g.scale.setScalar(TK); tmBox(0.032, 0.004, 0.03, T.chair, g, 0, 0.03, 0); tmBox(0.032, 0.03, 0.004, T.chair, g, 0, 0.05, -0.014); for (const sx of [-1, 1]) for (const sz of [-1, 1]) tmBox(0.003, 0.03, 0.003, T.chair, g, sx * 0.013, 0.015, sz * 0.012); const o = new THREE.Group(); o.add(g); return o; };
    const tmBed = (T) => {
      const g = new THREE.Group(), L = BD.x1 - BD.x0, W = BD.z1 - BD.z0, cx = (BD.x0 + BD.x1) / 2, cz = (BD.z0 + BD.z1) / 2;
      tmBox(L, 0.018 * TK, W, T.wood, g, cx, HS.FY + 0.012 * TK, cz); tmBox(L - 0.004, 0.009 * TK, W - 0.004, T.sheet, g, cx, BD.mY - 0.0045 * TK, cz);
      tmBox(0.008, 0.07 * TK, W + 0.004, T.wood, g, BD.x1 + 0.004, HS.FY + 0.035 * TK, cz); SX.bedFoot = tmBox(0.008, 0.045 * TK, W + 0.004, T.wood, g, BD.x0 - 0.004, HS.FY + 0.0225 * TK, cz);          // 床头、床尾
      const p = tmBox(0.034, 0.012, W - 0.016, T.pillow, g, BD.x1 - 0.024, BD.mY + 0.004, cz); p.scale.y = 1;
      SX.duvet = new THREE.Group(); SX.duvet.position.set(BD.x0 + 0.002, BD.mY, cz); g.add(SX.duvet); { const d = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(1, 0.022 * TK, W + 0.008), T.duvet)); d.geometry.translate(0.5, 0.011 * TK, 0); SX.duvet.add(d); SX.duvetM = d; }          // 厚一点，躺着时盖得住身子          // 被子：从床尾盖过来，起床时往床尾掀开
      return g;
    };
    const tmLamp = (T) => { const g = new THREE.Group(); tmBox(0.012, 0.003, 0.012, T.lampBase, g, 0, 0.0015, 0); const s = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.026, 6), T.lampBase)); s.position.y = 0.014; g.add(s); const sh = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.011, 0.014, 18, 1, true), T.lampShade)); sh.material.side = THREE.DoubleSide; sh.position.y = 0.031; g.add(sh); return g; };
    // ── 人
    const tmPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xeac7a6, 0.62), top = mk(o.top ?? 0x34506f, 0.85), legs = mk(o.legs ?? 0x4a4d55, 0.8), shoe = mk(o.shoe ?? 0x2a2a2e, 0.6);
      const P = body(H, { thigh: legs, shin: legs, foot: shoe, torso: top, upper: top, fore: top, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; P.topM = top; if (P.faceM) mats.push(P.faceM);
      const hair = mk(o.hair ?? 0x2a1d16, 0.9); hairCap(P, hair);
      if (o.fringe) { const f = mesh(new THREE.SphereGeometry(0.03 * H, 12, 8), hair, P.head, 0.008 * H, 0.04 * H, 0.03 * H); f.scale.set(1.9, 0.6, 1.0); f.rotation.z = -0.2; }
      if (o.bun) mesh(new THREE.SphereGeometry(0.03 * H, 12, 10), hair, P.head, 0, 0.05 * H, -0.045 * H);
      if (o.beard) { const b = mesh(new THREE.SphereGeometry(0.04 * H, 14, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), hair, P.head, 0, -0.012 * H, 0.012 * H); b.scale.set(1.05, 1.1, 1.0); }
      if (o.collar != null) { const c = mesh(new THREE.TorusGeometry(0.026 * H, 0.008 * H, 6, 18), mk(o.collar, 0.8), P.spine, 0, 0.318 * H, 0.004 * H); c.rotation.x = Math.PI / 2; }
      if (o.apron != null) mesh(new THREE.BoxGeometry(0.11 * H, 0.26 * H, 0.006 * H), mk(o.apron, 0.85), P.spine, 0, 0.1 * H, 0.062 * H).rotation.x = -0.05;
      if (o.gear) { P.apron = mesh(new THREE.BoxGeometry(0.11 * H, 0.27 * H, 0.006 * H), SX.mat.apron, P.spine, 0, 0.1 * H, 0.064 * H); P.apron.rotation.x = -0.05; P.apron.visible = false; P.helmet = mesh(new THREE.SphereGeometry(0.068 * H, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), SX.mat.helmet, P.head, 0, 0.01 * H, -0.004 * H); P.helmet.scale.set(1, 1.06, 1.08); P.helmet.visible = false; }          // 家政课的围裙、冰球的头盔
      if (o.beanie) { const bm = SX.mat.beanie; P.beanie = mesh(new THREE.SphereGeometry(0.066 * H, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), bm, P.head, 0, 0.012 * H, -0.004 * H); P.beanie.scale.set(0.98, 1.0, 1.04); P.beanie.visible = false; }          // 出门戴的毛线帽
      for (const m of mats) m.userData.inkFg = true;
      P.top0 = o.top ?? 0x34506f; P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); return P;
    };
    const tmTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * F.root.scale.y + dy, 0);
    const tmHand = (F, i, d = 0.022) => { F.hand[i].updateMatrixWorld(true); return toTH(F.hand[i], 0, -d * F.H, 0); };
    const tmArmTo = (F, i, thP, w, pole) => { if (w <= 0.001) return; F.root.updateMatrixWorld(true); const loc = F.spine.worldToLocal(TH.localToWorld(thP.clone())); poseArm(F, i, loc, pole || poseV(i ? 1 : -1, -1, 0), w); };
    const tmSitFix = (F, sit) => { if (sit <= 0.001) return; for (const i of [0, 1]) F.shin[i].rotation.x += 1.45 * sit; F.root.position.y = F.baseY - poseLegDrop(F); };          // 坐在椅子上：小腿垂下来，脚踩地
    const tmFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    const tmYaw = (F, want, dt) => { const d = Math.atan2(Math.sin(want - F.root.rotation.y), Math.cos(want - F.root.rotation.y)); F.root.rotation.y = SX.ff ? want : F.root.rotation.y + d * Math.min(1, dt * 7); };
    // ── 走路：关键帧 [时间, x, z]，两帧之间匀速走
    const tmTrack = (keys, T) => {
      if (T <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], mv: false, yaw: null };
      for (let i = 0; i < keys.length - 1; i++) { const [t0, x0, z0] = keys[i], [t1, x1, z1] = keys[i + 1]; if (T < t1) { const k = (T - t0) / (t1 - t0), mv = x0 !== x1 || z0 !== z1; return { x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, mv, yaw: mv ? Math.atan2(x1 - x0, z1 - z0) : null }; } }
      const L = keys[keys.length - 1]; return { x: L[1], z: L[2], mv: false, yaw: null };
    };
    // ── 声音：闹钟一声、收音机（先是播音员说话，再是一小段音乐）；只在朗读时响，拖动、快进时不响
    const tmSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      const env = (g, t, a, d, lv) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(lv, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
      if (kind === 'alarm') {          // 双铃闹钟：小锤飞快地敲两只铃
        for (let i = 0; i < 18; i++) { const t = t0 + i * 0.045, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(); o.type = 'square'; o2.type = 'sine'; o.frequency.value = i % 2 ? 2350 : 2620; o2.frequency.value = (i % 2 ? 2350 : 2620) * 2.76; env(g, t, 0.002, 0.05, 0.025); o.connect(g); o2.connect(g); g.connect(SND.out); o.start(t); o2.start(t); o.stop(t + 0.06); o2.stop(t + 0.06); }
      } else if (kind === 'news') {          // 播音员说话：一段有起伏的人声嗡嗡
        const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.9), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const n = c.createBufferSource(); n.buffer = b;
        const f = c.createBiquadFilter(), f2 = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 3; f2.type = 'lowpass'; f2.frequency.value = 2200;
        g.gain.setValueAtTime(0.0001, t0); for (let i = 0; i < 6; i++) { const t = t0 + 0.04 + i * 0.14; g.gain.linearRampToValueAtTime(0.05 + (i % 3) * 0.015, t); g.gain.linearRampToValueAtTime(0.008, t + 0.1); f.frequency.setValueAtTime(600 + ((i * 37) % 5) * 90, t); } g.gain.linearRampToValueAtTime(0.0001, t0 + 0.9);
        n.connect(f).connect(f2).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + 0.9);
      } else if (kind === 'music') {          // 换台：一小段轻快的旋律
        [[0, 659, 0.16], [0.17, 784, 0.16], [0.34, 880, 0.16], [0.51, 784, 0.16], [0.68, 988, 0.4]].forEach(([dt, fq, len]) => { const t = t0 + dt, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = fq; env(g, t, 0.01, len, 0.05); o.connect(g).connect(SND.out); o.start(t); o.stop(t + len + 0.05); });
      } else if (kind === 'bell') {          // 学校的电铃：一阵叮叮叮
        for (let i = 0; i < 16; i++) { const t = t0 + i * 0.06, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o2.type = 'sine'; o.frequency.value = 1320; o2.frequency.value = 1320 * 2.4; env(g, t, 0.003, 0.09, 0.03); o.connect(g); o2.connect(g); g.connect(SND.out); o.start(t); o2.start(t); o.stop(t + 0.12); o2.stop(t + 0.12); }
      } else if (kind === 'puck') {          // 球杆击中冰球：清脆的一声
        const b = c.createBuffer(1, Math.ceil(c.sampleRate * 0.12), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.012)); const n = c.createBufferSource(); n.buffer = b; const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 1.2; g.gain.value = 0.35; n.connect(f).connect(g).connect(SND.out); n.start(t0);
      } else if (kind === 'click') {          // 按下收音机的键
        const o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = 1800; env(g, t0, 0.001, 0.02, 0.03); o.connect(g).connect(SND.out); o.start(t0); o.stop(t0 + 0.04);
      }
    };
    // ── 天色：这一课自己的“黎明前的蓝”（比夜亮、整片冷蓝，远处的街和大教堂浮出来）
    MOODS.tmBlue = [0.5, 0.58, 0.86]; SKYS.tmBlue = [[0.74, 0.8, 0.98], [0.47, 0.55, 0.77], 0.68];
    MOODS.tmDawn = [0.8, 0.83, 0.95]; SKYS.tmDawn = [[0.92, 0.93, 1.0], [0.78, 0.81, 0.93], 0.25];          // 9:00 天刚亮（日出前二十分钟）
    MOODS.tmMorn = [0.98, 0.95, 0.92]; SKYS.tmMorn = [[1, 0.98, 0.95], [0.95, 0.93, 0.91], 0.04];          // 上午：太阳刚升起，低低的
    MOODS.tmNoon = [1, 0.98, 0.95]; SKYS.tmNoon = [[1, 0.99, 0.96], [0.97, 0.95, 0.93], 0];          // 中午：太阳也只在低处
    MOODS.tmLate = [1.0, 0.86, 0.72]; SKYS.tmLate = [[1, 0.9, 0.8], [0.88, 0.77, 0.7], 0.18];          // 两点一刻：斜阳
    MOODS.tmDeep = [0.3, 0.35, 0.56]; SKYS.tmDeep = [[0.55, 0.6, 0.76], [0.23, 0.26, 0.37], 1];          // 晚上读书一小时：窗外的夜更深
    const SKYGLASS = [[0, 0xcfdde8, 0.55], [0.5, 0x40649e, 0.9], [1, 0x18233f, 1]];          // 夜色程度 → 窗玻璃的颜色
    const tmGlassCol = new THREE.Color(), tmGA = new THREE.Color(), tmGB = new THREE.Color();
    const tmSkyTick = () => {
      const n = nightness(); let i = 0; while (i < SKYGLASS.length - 2 && n > SKYGLASS[i + 1][0]) i++; const [a0, c0, e0] = SKYGLASS[i], [a1, c1, e1] = SKYGLASS[i + 1], k = tmC((n - a0) / (a1 - a0));
      tmGlassCol.copy(tmGA.setHex(c0)).lerp(tmGB.setHex(c1), k); const T = SX.mat; T.glass.color.copy(tmGlassCol); T.glass.emissive.copy(tmGlassCol); T.glass.emissiveIntensity = tmLerp(e0, e1, k);
      const lit = tmC((n - 0.15) / 0.5);          // 天黑时亮的：街灯、远处楼里的窗、大教堂的泛光
      for (const h of SX.streetHalos) { h.material.opacity = 0.75 * lit; h.visible = lit > 0.01; } for (const p of SX.streetPools) { p.material.opacity = 0.7 * lit; p.visible = lit > 0.01; }
      for (const m of SX.bgWinMats) m.emissiveIntensity = 0.9 * lit;
      T.cathW.emissiveIntensity = 0.035 * lit; T.dome.emissiveIntensity = 0.045 * lit; T.schoolGlass.emissiveIntensity = 0.8 * lit;
    };
    // ── 屋外：后面一条雪街（几栋赫尔辛基的楼、大教堂），右边一条雪路通到学校
    const tmBgBuilding = (x0, x1, z0, z1, h, wall, fl) => {
      const g = new THREE.Group(), T = SX.mat, w = x1 - x0, d = z1 - z0, wm = envM(wall, 0.9);
      tmBox(w, h, d, wm, g, 0, h / 2, 0); tmBox(w + 0.006, 0.008, d + 0.006, T.roofSnow, g, 0, h + 0.004, 0);          // 墙、屋顶上的雪
      const wt = canvasTex(Math.round(w * 1400), Math.round(h * 1400), (x, W, Hh) => { x.fillStyle = '#000'; x.fillRect(0, 0, W, Hh); const nx = Math.max(2, Math.round(w / 0.022)), fh = Hh / (fl + 0.4); for (let f = 0; f < fl; f++) for (let i = 0; i < nx; i++) { if ((f * 7 + i * 3) % 5 === 0) continue; x.fillStyle = '#ffcf86'; x.fillRect((i + 0.25) * (W / nx), Hh - (f + 1) * fh + fh * 0.25, (W / nx) * 0.5, fh * 0.5); } });
      const ft = canvasTex(Math.round(w * 1400), Math.round(h * 1400), (x, W, Hh) => { const nx = Math.max(2, Math.round(w / 0.022)), fh = Hh / (fl + 0.4); x.fillStyle = '#' + new THREE.Color(wall).getHexString(); x.fillRect(0, 0, W, Hh); x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(0, Hh - fh * 0.12, W, 3); for (let f = 0; f < fl; f++) for (let i = 0; i < nx; i++) { x.fillStyle = '#56606c'; x.fillRect((i + 0.25) * (W / nx), Hh - (f + 1) * fh + fh * 0.25, (W / nx) * 0.5, fh * 0.5); x.fillStyle = 'rgba(255,255,255,0.7)'; x.fillRect((i + 0.2) * (W / nx), Hh - (f + 1) * fh + fh * 0.76, (W / nx) * 0.6, 2); } });
      const fm = envM(0xffffff, 0.9, { map: ft, emissive: 0xffffff, emissiveMap: wt, emissiveIntensity: 0 }); fm.userData.inkKeepTextures = true; SX.bgWinMats.push(fm);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); p.position.set(0, h / 2, d / 2 + 0.0006); p.raycast = () => {}; p.userData.noFrame = true; p.userData.noOutline = true; g.add(p);
      g.position.set((x0 + x1) / 2, TM.GY, (z0 + z1) / 2); return g;
    };
    const tmCathedral = () => {          // 赫尔辛基大教堂：白色的十字形主体，正面一排柱廊和三角山花，中间高高的鼓座托着绿色穹顶，四角四个小绿顶
      const g = new THREE.Group(), T = SX.mat, W = 0.15, D = 0.075, H0 = 0.07, base = 0.03;
      tmBox(W + 0.05, base * 0.5, D + 0.05, T.cathD, g, 0, base * 0.25, 0); tmBox(W + 0.03, base * 0.5, D + 0.03, T.cathD, g, 0, base * 0.75, 0);          // 台阶
      tmBox(W, H0, D, T.cathW, g, 0, base + H0 / 2, 0); tmBox(0.05, H0, D + 0.05, T.cathW, g, 0, base + H0 / 2, 0);          // 十字形主体
      for (let i = 0; i < 6; i++) { const c = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0028, H0 * 0.8, 8), T.cathW)); c.position.set(-0.025 + i * 0.01, base + H0 * 0.4, D / 2 + 0.03); g.add(c); }          // 柱廊
      { const sh = new THREE.Shape(); sh.moveTo(-0.03, 0); sh.lineTo(0.03, 0); sh.lineTo(0, 0.018); sh.closePath(); const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }); const p = tmSolid(new THREE.Mesh(pg, T.cathW)); p.position.set(0, base + H0 * 0.8, D / 2 + 0.024); g.add(p); }          // 山花
      const dr = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.045, 28), T.cathW)); dr.position.set(0, base + H0 + 0.0225, 0); g.add(dr);
      const windowMat = envM(0x39424d, 0.85, { emissive: 0xffc77b, emissiveIntensity: 0 });
      SX.bgWinMats.push(windowMat);
      for (let i = 0; i < 12; i++) {
        const angle = i * Math.PI / 6;
        const pane = tmBox(0.005,0.014,0.001,windowMat,g,0.026*Math.sin(angle),base+H0+0.022,0.026*Math.cos(angle),false);
        pane.rotation.y = angle; pane.userData.noOutline = true;
      }
      const dm = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.03, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), T.dome)); dm.scale.y = 1.15; dm.position.set(0, base + H0 + 0.045, 0); g.add(dm);
      const ln = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.014, 12), T.dome)); ln.position.set(0, base + H0 + 0.087, 0); g.add(ln); tmBox(0.0015, 0.012, 0.0015, T.cathD, g, 0, base + H0 + 0.1, 0);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const t = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.016, 16), T.cathW)); t.position.set(sx * 0.055, base + H0 + 0.008, sz * 0.024); g.add(t); const s = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.01, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.dome)); s.scale.y = 1.2; s.position.set(sx * 0.055, base + H0 + 0.016, sz * 0.024); g.add(s); }
      return g;
    };
    const tmStreetLamp = (x, z, h = 0.13) => { const g = new THREE.Group(), T = SX.mat; const p = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.002, h, 6), T.post)); p.position.y = h / 2; g.add(p); tmBox(0.012, 0.006, 0.008, T.lampHead, g, 0.004, h, 0); const lens = tmFg(M(0xffd49a,0.55,{ emissive: 0xffae59, emissiveIntensity: 0 })); SX.bgWinMats.push(lens); tmBox(0.008,0.006,0.007,lens,g,0.004,h-0.005,0,false); const halo = glowHalo(0.026, 0xffc98a, 0); halo.position.set(0.004, h - 0.006, 0); g.add(halo); SX.streetHalos.push(halo); const pool = glowPool(0.047, 0xffbe78, 0); pool.position.set(0.004, 0.0015, 0.01); g.add(pool); SX.streetPools.push(pool); g.position.set(x, TM.GY, z); return g; };
    const tmSpruce = (x, z, s = 1) => { const g = new THREE.Group(), T = SX.mat; const t = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.004, 0.02, 6), T.trunk)); t.position.y = 0.01; g.add(t); [[0.034, 0.05, 0.035], [0.027, 0.045, 0.062], [0.018, 0.038, 0.088]].forEach(([r, h, y]) => { const c = tmSolid(new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), T.spruce)); c.position.y = y; g.add(c); const sn = tmSolid(new THREE.Mesh(new THREE.ConeGeometry(r * 0.72, h * 0.42, 9), T.spruceSnow)); sn.position.y = y + h * 0.3; g.add(sn); }); g.position.set(x, TM.GY, z); g.scale.setScalar(s); return g; };
    const tmSchool = () => {          // 学校：一栋浅色的两层楼，平屋顶积着雪，大窗户；门口一块雨篷，正对着来的雪路
      const g = new THREE.Group(), T = SX.mat, w = SCH.x1 - SCH.x0, d = SCH.z1 - SCH.z0, h = SCH.h;
      tmBox(w, h, d, T.school, g, 0, h / 2, 0); tmBox(w + 0.008, 0.008, d + 0.008, T.roofSnow, g, 0, h + 0.004, 0); tmBox(w + 0.004, 0.006, d + 0.004, T.schoolRoof, g, 0, h - 0.001, 0);
      for (let f = 0; f < 2; f++) for (let i = 0; i < 5; i++) { const x = -w / 2 + 0.022 + i * ((w - 0.044) / 4); if (f === 0 && Math.abs(x - (SCH.door - (SCH.x0 + SCH.x1) / 2)) < 0.025) continue; const p = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.04), T.schoolGlass); p.position.set(x, 0.035 + f * 0.07, d / 2 + 0.0008); p.raycast = () => {}; p.userData.noFrame = true; p.userData.noOutline = true; g.add(p); tmBox(0.034, 0.003, 0.006, T.frame, g, x, 0.014 + f * 0.07, d / 2 + 0.002); }
      const dx = SCH.door - (SCH.x0 + SCH.x1) / 2; { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.05), T.schoolGlass); p.position.set(dx, 0.025, d / 2 + 0.0008); p.raycast = () => {}; p.userData.noFrame = true; p.userData.noOutline = true; g.add(p); }
      tmBox(0.05, 0.004, 0.024, T.schoolRoof, g, dx, 0.056, d / 2 + 0.012); for (const s of [-1, 1]) tmBox(0.003, 0.054, 0.003, T.post, g, dx + s * 0.022, 0.027, d / 2 + 0.022);          // 门口的雨篷
      g.position.set((SCH.x0 + SCH.x1) / 2, TM.GY, (SCH.z0 + SCH.z1) / 2); return g;
    };
    // 同一张雪面沿门前的路收进庭院，避免换景时两张地面重叠闪烁。
    const tmSnowGround = () => {
      const base = pageBase({ rx: 0.44, rz: 0.305, wob: 0.022, seed: 3, rise: 0.2, mat: SX.mat.snow, h: () => TM.GY });
      base.position.set(0.025,0,-0.04);
      const outline = [[0.319,-0.051],[0.28,-0.009],[0.221,0.005],[0.214,0.126],[-0.03,0.139],[-0.374,0.136],[-0.398,-0.02],[-0.425,-0.27],[-0.41,-0.36],[-0.15,-0.45],[0.18,-0.36],[0.222,-0.175],[0.283,-0.115]];
      const edge = new THREE.CatmullRomCurve3(outline.map(([x,z]) => tmV(x,0,z).sub(base.position)), true);
      // 上学时只有门外的边线伸长，前沿托住钟脚，后沿与校门的积雪相接。
      const walkOutline = [...outline];
      walkOutline[0] = [CLK2.x + 0.036, CLK2.z + 0.012];
      walkOutline[1] = [CLK2.x - 0.018, CLK2.z + 0.028];
      walkOutline[2] = [0.271, 0.014];
      walkOutline[11] = [0.287, -0.184];
      walkOutline[12] = [0.403, -0.078];
      const walkEdge = new THREE.CatmullRomCurve3(walkOutline.map(([x,z]) => tmV(x,0,z).sub(base.position)), true);
      const geo = base.top.geometry, points = geo.attributes.position, target = points.clone();
      const walkOffset = new Float32Array(points.array.length);
      // 同一射线上的顶点共用一个外缘，沿用原雪面的坡度和圆滑收边。
      const rays = new Map(), directions = [];
      for (let i = 0; i < points.count; i++) {
        const x = points.getX(i)/0.44, z = points.getZ(i)/0.305;
        const angle = (Math.atan2(z,x) / (2*Math.PI) + 1) % 1;
        const key = Math.round(angle*100000), radius = Math.hypot(x,z);
        if (!rays.has(key)) rays.set(key,{ rim: edge.getPoint(angle), walk: walkEdge.getPoint(angle), radius: 0 });
        const ray = rays.get(key);
        ray.radius = Math.max(ray.radius, radius);
        directions.push({ray,radius});
      }
      directions.forEach(({ray,radius}, i) => {
        const f = radius/ray.radius;
        target.setXYZ(i, tmLerp(-0.09,ray.rim.x,f), points.getY(i), tmLerp(-0.055,ray.rim.z,f));
        walkOffset[3*i] = (ray.walk.x - ray.rim.x)*f;
        walkOffset[3*i+2] = (ray.walk.z - ray.rim.z)*f;
      });
      const street = points.array.slice();
      let lastYard = -1, lastMorning = -1, lastRoad = -1;
      base.setFootprint = (k, morning, road) => {
        if (k === lastYard && morning === lastMorning && road === lastRoad) return;
        lastYard = k; lastMorning = morning; lastRoad = road;
        const compact = k + morning;
        for (let i = 0; i < street.length; i++) points.array[i] = tmLerp(street[i],target.array[i],compact) + morning*road*walkOffset[i];
        points.needsUpdate = true;
        geo.computeVertexNormals();
        base.wash.scale.set(1 - 0.64*compact,1 - 0.54*compact,1);
        base.wash.position.x = -0.11*compact;
        base.wash.visible = compact < 0.999;
        SX.mat.snow.userData.base.copy(tmGA.setHex(0xf4f7fa)).lerp(tmGB.setHex(0x64758d), k);
        SX.mat.snow.color.copy(SX.mat.snow.userData.base);
      };
      return base;
    };
    const tmStreetClock = () => {          // 路边一只钟（钟面朝我们），10 分钟扫出一块扇面
      const g = new THREE.Group(), T = SX.mat, R = CLK2.r;
      const p = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.003, CLK2.h, 8), T.post)); p.position.y = CLK2.h / 2; g.add(p);
      const rim = tmFg(M(0x2e3236, 0.45)), face = tmFg(M(0xffffff, 0.6, { map: canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#f7f4ec'; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill(); x.fillStyle = '#222'; for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, big = i % 5 === 0; x.save(); x.translate(64 + Math.sin(a) * 58, 64 - Math.cos(a) * 58); x.rotate(a); x.fillRect(big ? -2 : -0.8, 0, big ? 4 : 1.6, big ? 9 : 4); x.restore(); } }) })); face.userData.inkKeepTextures = true;
      const cy = CLK2.h + R * 0.9; const b = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(R + 0.003, R + 0.003, 0.008, 32), rim)); b.rotation.x = Math.PI / 2; b.position.set(0, cy, 0); g.add(b);
      const fc = new THREE.Mesh(new THREE.CircleGeometry(R, 32), face); fc.position.set(0, cy, 0.0042); fc.raycast = () => {}; fc.userData.noFrame = true; fc.userData.noOutline = true; g.add(fc);
      SX.wedgeM = tmFg(M(0xc8282c, 0.6, { transparent: true, opacity: 0.55, depthWrite: false })); SX.wedge = new THREE.Mesh(new THREE.CircleGeometry(R * 0.92, 32, Math.PI / 2, 0.001), SX.wedgeM); SX.wedge.position.set(0, cy, 0.0046); SX.wedge.raycast = () => {}; SX.wedge.userData.noFrame = true; SX.wedge.userData.noOutline = true; g.add(SX.wedge);          // 扇面（从分针出发的位置扫到现在的位置）
      const hands = joint(g, 0, cy, 0.005); SX.c2Min = joint(hands, 0, 0, 0.0004); SX.c2Hr = joint(hands, 0, 0, 0.0008);
      { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0018, R * 0.82, 0.0008), rim), false); m.position.y = R * 0.38; SX.c2Min.add(m); } { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0026, R * 0.55, 0.0008), rim), false); m.position.y = R * 0.25; SX.c2Hr.add(m); }
      SX.c2Mats = [rim, face]; g.position.set(CLK2.x, TM.GY, CLK2.z); return g;
    };
    const tmSetWedge = (m0, m1) => { const a0 = Math.PI / 2 - (m0 / 60) * Math.PI * 2, span = Math.max(0.001, ((m1 - m0) / 60) * Math.PI * 2); SX.wedge.geometry.dispose(); SX.wedge.geometry = new THREE.CircleGeometry(CLK2.r * 0.92, 32, a0 - span, span); SX.wedge.visible = m1 - m0 > 0.05; };
    // ── 挂钟：钟面朝我们；时针分针可以转；扫过的一段时间留下一块红色扇面（45 minutes long、for an hour）
    const tmClockTex = () => SX.clkTex || (SX.clkTex = canvasTex(160, 160, (x, w, h) => { x.fillStyle = '#f7f4ec'; x.beginPath(); x.arc(80, 80, 79, 0, 7); x.fill(); x.fillStyle = '#222'; for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, big = i % 5 === 0; x.save(); x.translate(80 + Math.sin(a) * 72, 80 - Math.cos(a) * 72); x.rotate(a); x.fillRect(big ? -2.5 : -1, 0, big ? 5 : 2, big ? 11 : 5); x.restore(); } x.font = 'bold 22px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let n = 1; n <= 12; n++) { const a = (n / 12) * Math.PI * 2; x.fillText(String(n), 80 + Math.sin(a) * 52, 80 - Math.cos(a) * 52 + 1); } }));
    const tmClock = (R, rimHex = 0x2e3236) => {
      const g = new THREE.Group(), rim = tmFg(M(rimHex, 0.45)), face = tmFg(M(0xffffff, 0.6, { map: tmClockTex() })); face.userData.inkKeepTextures = true;
      const b = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(R + 0.003, R + 0.003, 0.007, 36), rim)); b.rotation.x = Math.PI / 2; g.add(b);
      const fc = new THREE.Mesh(new THREE.CircleGeometry(R, 40), face); fc.position.z = 0.0037; fc.raycast = () => {}; fc.userData.noFrame = true; fc.userData.noOutline = true; g.add(fc);
      const wm = tmFg(M(0xc8282c, 0.6, { transparent: true, opacity: 0.6, depthWrite: false })); const wedge = new THREE.Mesh(new THREE.CircleGeometry(R * 0.92, 48, 0, 0.001), wm); wedge.position.z = 0.004; wedge.raycast = () => {}; wedge.userData.noFrame = true; wedge.userData.noOutline = true; wedge.visible = false; g.add(wedge);
      const hands = joint(g, 0, 0, 0.0045), min = joint(hands, 0, 0, 0.0004), hr = joint(hands, 0, 0, 0.0008), hm = tmFg(M(0x1b1b1e, 0.4, { emissive: 0xff4030, emissiveIntensity: 0 }));
      { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(R * 0.07, R * 0.82, 0.0008), hm), false); m.position.y = R * 0.38; min.add(m); } { const m = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(R * 0.1, R * 0.55, 0.0008), hm), false); m.position.y = R * 0.25; hr.add(m); }
      return { g, R, min, hr, wedge, hm, mats: [rim, face, wm, hm], wk: '' };
    };
    const tmClkSet = (c, h, m) => tmSetClock(c.min, c.hr, h, m);
    const tmClkWedge = (c, m0, m1) => { const key = m1 - m0 < 0.05 ? '' : m0.toFixed(1) + '/' + m1.toFixed(1); if (key === c.wk) return; c.wk = key; c.wedge.visible = !!key; if (!key) return; const a0 = Math.PI / 2 - (m0 / 60) * Math.PI * 2, span = Math.min(Math.PI * 2, ((m1 - m0) / 60) * Math.PI * 2); c.wedge.geometry.dispose(); c.wedge.geometry = new THREE.CircleGeometry(c.R * 0.92, 48, a0 - span, span); };
    const tmClkGlow = (c, k) => { c.hm.emissiveIntensity = 1.1 * k; };          // 到点的那一下指针轻轻一亮
    // ── 把一组东西按从左到右切成几片：换景时一片片沉回书里、一片片长出来
    const tmSlice = (g, n = 4) => {
      const kids = [...g.children], box = new THREE.Box3(), cx = kids.map((c) => { box.setFromObject(c); return box.isEmpty() ? 0 : (box.min.x + box.max.x) / 2; }), lo = Math.min(...cx), hi = Math.max(...cx);
      const sl = []; for (let i = 0; i < n; i++) sl.push(joint(g));
      kids.forEach((c, i) => { const k = Math.min(n - 1, Math.floor(((cx[i] - lo) / Math.max(1e-6, hi - lo)) * n)); sl[k].add(c); });
      g.userData.slices = sl; g.userData.floors = []; g.traverse((o) => { if (o.userData.floor) { o.userData.s0 = o.scale.clone(); g.userData.floors.push(o); } }); for (const o of g.userData.floors) g.add(o); return g;          // 地面不跟着切片一起藏：只按自己的铺开、收拢走
    };
    const tmGrowG = (g, k) => { g.visible = k > 0.003; for (const o of g.userData.floors || []) { const f = Math.max(0.001, tmSS(tmC(k / 0.5))); const s0 = o.userData.s0; o.scale.x = s0.x * f; if (o.userData.floor === 'plane') o.scale.y = s0.y * f; else o.scale.z = s0.z * f; } const sl = g.userData.slices, n = sl.length; sl.forEach((s, i) => { const a = (i / Math.max(1, n - 1)) * 0.35, q = tmC((k - a) / 0.65), e = tmSS(q); s.visible = q > 0.004; s.scale.set(1, Math.max(0.001, e * (1 + 0.05 * Math.sin(q * Math.PI))), 1); }); };          // k：0 收着 … 1 立好；从左往右一片片来（稍微过头一点再落回）
    // ── 剖开的房间（教室、烹饪教室、食堂共用）：石头墙基、地板、后墙（开窗）、左墙；前面和右边敞开
    const RM = { x0: -0.37, x1: 0.34, zB: -0.2, zF: 0.16 };
    const tmRoom = (floorMat, wallMat, wins, dy = 0.0008) => {
      const g = new THREE.Group(), T = SX.mat, H = HS.WH, t = HS.WT;
      tmBox(RM.x1 - RM.x0 + 0.02, HS.FY - TM.GY, RM.zF - RM.zB + 0.02, T.plinth, g, (RM.x0 + RM.x1) / 2, (TM.GY + HS.FY) / 2, (RM.zB + RM.zF) / 2).userData.floor = 'box';
      { const f = new THREE.Mesh(new THREE.PlaneGeometry(RM.x1 - RM.x0, RM.zF - RM.zB), floorMat); f.rotation.x = -Math.PI / 2; f.position.set((RM.x0 + RM.x1) / 2, HS.FY + dy, (RM.zB + RM.zF) / 2); f.receiveShadow = true; f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; f.userData.floor = 'plane'; g.add(f); }          // 每处的地板高一点点：换景时两块叠着也不打架
      tmWall(g, 'x', RM.x0 - t, RM.x1, RM.zB - t / 2, wins.map(([x, w, y0, y1]) => ({ u0: x - w / 2, u1: x + w / 2, y0, y1 })), wallMat);
      for (const [x, w, y0, y1] of wins) tmWindow(g, x, RM.zB - 0.004, w, y0, y1);
      tmWall(g, 'z', RM.zB, RM.zF, RM.x0 - t / 2, [], wallMat);
      return g;
    };
    const tmTable = (L, D, mat) => { const g = new THREE.Group(), h = KT.h; tmBox(L, 0.005, D, mat, g, 0, h, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) tmBox(0.005, h, 0.005, SX.mat.deskLeg, g, sx * (L / 2 - 0.008), h / 2, sz * (D / 2 - 0.008)); return g; };
    // ── 教室：三张小组课桌，每张六个座位（18 个学生，三组六个，数得出来）；后墙黑板、挂钟
    const CLS = { TX: [-0.235, -0.005, 0.225], TZ: 0.03, DX: [-0.058, 0, 0.058], DZ: 0.058, timo: 7 };
    const CLS_SEATS = []; CLS.TX.forEach((tx) => [-1, 1].forEach((sd) => CLS.DX.forEach((dx) => CLS_SEATS.push({ x: tx + dx, z: CLS.TZ + sd * CLS.DZ, yaw: sd < 0 ? 0 : Math.PI, sd }))));          // sd -1：后排朝着我们；+1：前排背对我们
    const BB = { c: document.createElement('canvas'), n: -1 }; BB.c.width = 512; BB.c.height = 200;
    const BB_TXT = ['Suomi', 'Hyvää huomenta!'];          // 芬兰语课：黑板上写着“芬兰语”“早上好”
    const tmBoardDraw = (n) => { const x = BB.c.getContext('2d'), w = 512, h = 200; x.fillStyle = '#3d5446'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 40; i++) x.fillRect((i * 97) % w, (i * 53) % h, 60, 2); x.fillStyle = '#f4f1e6'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = 'bold 54px Georgia, serif'; x.fillText(BB_TXT[0].slice(0, Math.min(n, 5)), 36, 58); x.font = 'italic 46px Georgia, serif'; x.fillText(BB_TXT[1].slice(0, Math.max(0, n - 5)), 36, 140); if (BB.tex) BB.tex.needsUpdate = true; };
    const tmClassroom = () => {
      const T = SX.mat, g = tmRoom(T.floorC, T.wallC, [[-0.3, 0.08, 0.1, 0.2], [0.29, 0.065, 0.1, 0.2]]);
      tmBoardDraw(0); BB.tex = new THREE.CanvasTexture(BB.c); BB.tex.colorSpace = THREE.SRGBColorSpace; BB.tex.anisotropy = 8; SX.boardM = tmFg(M(0xffffff, 0.85, { map: BB.tex })); SX.boardM.userData.inkKeepTextures = true;
      { const b = tmBox(0.28, 0.11, 0.004, T.frame, g, -0.03, HS.FY + 0.145, RM.zB + 0.003); b.material = [T.frame, T.frame, T.frame, T.frame, SX.boardM, T.frame]; tmBox(0.28, 0.005, 0.012, T.frame, g, -0.03, HS.FY + 0.088, RM.zB + 0.008); SX.board = b; }
      SX.clkC = tmClock(0.034); SX.clkC.g.position.set(0.19, HS.FY + 0.175, RM.zB + 0.006); g.add(SX.clkC.g);
      SX.clsTables = CLS.TX.map((x) => { const t = tmTable(0.19, 0.07, T.desk); t.position.set(x, HS.FY, CLS.TZ); g.add(t); return t; });
      for (const s of CLS_SEATS) { const c = tmChair(T); c.position.set(s.x, HS.FY, s.z + (s.sd < 0 ? -0.004 : 0.004)); c.rotation.y = s.yaw; g.add(c); }
      for (const [x, i] of [[-0.25, 0], [-0.01, 1], [0.21, 2]]) { const bk = tmBox(0.022, 0.003, 0.016, i % 2 ? T.book2 : T.book1, g, x + 0.02, HS.FY + KT.h + 0.004, CLS.TZ - 0.02); bk.rotation.y = 0.2; }
      return tmSlice(g);
    };
    // ── 烹饪教室（家政课）：后墙一排灶台和烤箱，两张操作台；系着围裙做面包
    const tmCookRoom = () => {
      const T = SX.mat, g = tmRoom(T.floorK, T.wallK2, [[-0.3, 0.08, 0.1, 0.2]], 0.0013);
      tmBox(0.5, 0.06, 0.04, T.counter, g, 0.05, HS.FY + 0.03, RM.zB + 0.02); tmBox(0.502, 0.004, 0.042, T.counterTop, g, 0.05, HS.FY + 0.062, RM.zB + 0.021);
      for (const x of [-0.08, 0.1]) { tmBox(0.05, 0.04, 0.002, T.stove, g, x, HS.FY + 0.03, RM.zB + 0.041); tmBox(0.04, 0.012, 0.001, T.ovenGlass, g, x, HS.FY + 0.032, RM.zB + 0.0425); }          // 两台烤箱
      tmBox(0.2, 0.05, 0.02, T.counter, g, 0.12, HS.FY + 0.17, RM.zB + 0.012);          // 墙上的吊柜
      SX.islands = [[-0.17, 0], [0.12, 0]].map(([x, z]) => { const t = new THREE.Group(); tmBox(0.19, 0.068, 0.075, T.counter, t, 0, 0.034, 0); tmBox(0.192, 0.004, 0.077, T.counterTop, t, 0, 0.07, 0); t.position.set(x, HS.FY, z); g.add(t); return t; });
      for (const x of [-0.23, -0.17, -0.11]) { const b = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.01, 18, 1, true), T.bowl)); b.material.side = THREE.DoubleSide; b.position.set(x, HS.FY + 0.077, 0.012); g.add(b); }          // 和面的碗
      { const d = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.003, 24), T.dough)); d.position.set(0.12, HS.FY + 0.0735, -0.015); g.add(d); SX.dough = d; }
      { const tr = new THREE.Group(); tmBox(0.05, 0.003, 0.034, T.spoon, tr, 0, 0.0015, 0); SX.buns = []; for (let i = 0; i < 6; i++) { const b = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8), T.bun)); b.scale.set(1, 0.6, 1); b.position.set(-0.016 + (i % 3) * 0.016, 0.005, -0.008 + Math.floor(i / 3) * 0.016); tr.add(b); SX.buns.push(b); } tr.position.set(0.172, HS.FY + 0.072, 0.008); g.add(tr); SX.tray = tr; }          // 一盘面包
      return tmSlice(g);
    };
    // ── 食堂：后墙三扇大窗、挂钟；一张长桌，每人一盘午饭
    const tmCanteen = () => {
      const T = SX.mat, g = tmRoom(T.floorK, T.wallC, [[-0.29, 0.085, 0.09, 0.2], [0.07, 0.085, 0.09, 0.2], [0.25, 0.085, 0.09, 0.2]], 0.0018);
      SX.clkN = tmClock(0.034); SX.clkN.g.position.set(-0.11, HS.FY + 0.17, RM.zB + 0.006); g.add(SX.clkN.g);
      tmBox(0.2, 0.06, 0.04, T.counter, g, 0.21, HS.FY + 0.03, RM.zB + 0.03); tmBox(0.202, 0.004, 0.042, T.steel, g, 0.21, HS.FY + 0.062, RM.zB + 0.031);          // 打饭的台子
      { const t = tmTable(0.38, 0.075, T.desk); t.position.set(-0.07, HS.FY, 0.02); g.add(t); }
      SX.trays = []; for (const [x, z] of [[-0.21, -0.004], [-0.13, -0.004], [-0.05, -0.004], [0.03, -0.004], [-0.17, 0.044], [-0.09, 0.044], [-0.01, 0.044]]) { const tg = new THREE.Group(); tmBox(0.032, 0.003, 0.024, T.steel, tg, 0, 0.0015, 0); const p = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.002, 16), T.bowl)); p.position.set(-0.004, 0.004, 0); tg.add(p); const f = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.foodA)); f.scale.y = 0.5; f.position.set(-0.004, 0.005, 0); tg.add(f); const s = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.004, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), T.foodB)); s.position.set(0.009, 0.003, 0.004); tg.add(s); tg.position.set(x, HS.FY + KT.h + 0.003, z); g.add(tg); SX.trays.push(tg); }
      for (const [x, z, yaw] of [[-0.21, -0.042, 0], [-0.13, -0.042, 0], [-0.05, -0.042, 0], [0.03, -0.042, 0], [-0.17, 0.082, Math.PI], [-0.09, 0.082, Math.PI], [-0.01, 0.082, Math.PI]]) { const c = tmChair(T); c.position.set(x, HS.FY, z); c.rotation.y = yaw; g.add(c); }
      SX.sunPatch = [0, 1, 2].map((i) => { const p = glowPool(0.06, 0xfff0c8, 0); p.scale.set(1.3, 0.75, 1); p.position.set([-0.29, 0.07, 0.25][i], HS.FY + 0.001, -0.1); g.add(p); return p; });          // 窗里照进来的低低的阳光，在地上一块块移动
      return tmSlice(g);
    };
    // ── 冰球场：椭圆的冰面，一圈白色围板、蓝色压边，两头球门，两盏照明灯
    const RK = { a: 0.33, b: 0.15, cz: -0.02 };
    const tmRink = () => {
      const g = new THREE.Group(), T = SX.mat;
      { const ice = new THREE.Mesh(new THREE.CircleGeometry(1, 64), T.ice); ice.rotation.x = -Math.PI / 2; ice.scale.set(RK.a, RK.b, 1); ice.position.set(0, TM.GY + 0.003, RK.cz); ice.receiveShadow = true; ice.raycast = () => {}; ice.userData.noFrame = true; ice.userData.noOutline = true; ice.userData.floor = 'plane'; g.add(ice); SX.ice = ice; }
      const ring = (r0, r1, dep, mat, y) => { const sh = new THREE.Shape(); sh.absellipse(0, 0, RK.a + r1, RK.b + r1, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absellipse(0, 0, RK.a + r0, RK.b + r0, 0, Math.PI * 2, true); sh.holes.push(hole); const geo = new THREE.ExtrudeGeometry(sh, { depth: dep, bevelEnabled: false, curveSegments: 64 }); geo.rotateX(-Math.PI / 2); const m = tmSolid(new THREE.Mesh(geo, mat)); m.position.set(0, y, RK.cz); g.add(m); return m; };
      ring(0, 0.007, 0.024, T.boards, TM.GY); ring(-0.0005, 0.0075, 0.004, T.boardTop, TM.GY + 0.024);
      { const lineM = T.iceLine; for (const x of [-0.1, 0.1]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.004, RK.b * 1.9), lineM); l.rotation.x = -Math.PI / 2; l.position.set(x, TM.GY + 0.0035, RK.cz); l.raycast = () => {}; l.userData.noFrame = true; l.userData.noOutline = true; g.add(l); } }
      SX.goals = [-1, 1].map((s) => { const gg = new THREE.Group(), red = T.goal; for (const z of [-0.02, 0.02]) tmBox(0.003, 0.03, 0.003, red, gg, 0, 0.015, z); tmBox(0.003, 0.003, 0.043, red, gg, 0, 0.03, 0); const net = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.028, 0.04), T.net); net.position.set(s * 0.011, 0.015, 0); net.raycast = () => {}; net.userData.noFrame = true; gg.add(net); gg.position.set(s * (RK.a - 0.04), TM.GY + 0.003, RK.cz); g.add(gg); return gg; });
      SX.rinkLights = [[-0.39, -0.21], [0.39, -0.21]].map(([x, z]) => { const p = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.003, 0.22, 8), T.post)); p.position.set(x, TM.GY + 0.11, z); g.add(p); tmBox(0.03, 0.012, 0.01, T.lampHead, g, x, TM.GY + 0.22, z + 0.005); const h = glowHalo(0.07, 0xfff2d8, 0); h.position.set(x, TM.GY + 0.215, z + 0.012); g.add(h); return h; });
      return tmSlice(g, 3);
    };
    // ── 取景（四段同一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), TM.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), TM.DIR); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', 0.03, 0.17, -0.04, 0.9, 0.33, 0.68, TH); frameBox('stageC', 0.03, 0.17, 0.03, 0.9, 0.35, 0.84, TH);          // 取景收紧：人大到看得清动作和表情，书仍露在四周          // 取景和奥运、肖邦一样大：整台戏是主体，书在它四周
      tmMats(); const T = SX.mat; SX.streetHalos = []; SX.streetPools = []; SX.bgWinMats = [];
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      // 这课各场景都有实物地面。移除备用圆台，点介词时的灰色高亮才不会把整张圆台显出来。
      OBJ.ground.removeFromParent();
      SX.base = tmSnowGround(); place.add(SX.base);
      // 屋后的雪街：远处一栋楼、赫尔辛基大教堂、街灯
      const st = (SX.street = joint(place));
      st.add(tmBgBuilding(-0.4, -0.27, -0.335, -0.26, 0.14, 0xd9c08a, 4));
      st.add(tmBgBuilding(0.05, 0.19, -0.33, -0.255, 0.12, 0xb4c3cf, 3));
      SX.cath = tmCathedral(); SX.cath.position.set(-0.13, TM.GY, -0.345);          // 柱廊不能穿进前面教室、厨房的后墙
      SX.cath.scale.setScalar(1.45); st.add(SX.cath); SX.cathTop = new THREE.Group(); for (const ch of [...SX.cath.children]) if (ch.position.y > 0.095) SX.cathTop.add(ch); SX.cath.add(SX.cathTop);          // 露在后墙上面的那一截（鼓座、穹顶）：点画面时只认这一截
      st.add(tmStreetLamp(-0.25, -0.218, 0.118));
      SX.windowLamp = tmStreetLamp(0.104, -0.219, 0.111);
      st.add(SX.windowLamp);
      SX.porchLamp = tmStreetLamp(0.264, -0.091, 0.117);
      place.add(SX.porchLamp);
      SX.doorPath = joint(place, HS.x1, TM.GY + 0.0004, -0.058);
      const doorstep = new THREE.Shape();
      doorstep.moveTo(0,-0.02); doorstep.quadraticCurveTo(0.052,-0.017,0.096,-0.004);
      doorstep.quadraticCurveTo(0.107,0.003,0.092,0.011); doorstep.quadraticCurveTo(0.05,0.008,0,0.021);
      doorstep.closePath();
      const track = tmSolid(new THREE.Mesh(new THREE.ShapeGeometry(doorstep), tmFg(M(0x75849a,0.94))), false);
      track.rotation.x = -Math.PI/2; track.userData.noOutline = true; SX.doorPath.add(track);
      // 房子
      const hs = (SX.house = joint(place));
      tmBox(HS.x1 - HS.x0 + 0.02, HS.FY - TM.GY, HS.zF - HS.zB + 0.02, T.plinth, hs, (HS.x0 + HS.x1) / 2, (TM.GY + HS.FY) / 2, (HS.zB + HS.zF) / 2).userData.floor = 'box';          // 石头墙基
      { const f = new THREE.Mesh(new THREE.PlaneGeometry(HS.x1 - HS.x0, HS.zF - HS.zB), T.floor); f.rotation.x = -Math.PI / 2; f.position.set((HS.x0 + HS.x1) / 2, HS.FY + 0.0004, (HS.zB + HS.zF) / 2); f.receiveShadow = true; f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; f.userData.floor = 'plane'; hs.add(f); }
      const zw = HS.zB - HS.WT / 2, WIN = { bed: -0.235, kit: 0.085 };
      tmWall(hs, 'x', HS.x0 - HS.WT, HS.xP, zw, [{ u0: WIN.bed - 0.045, u1: WIN.bed + 0.045, y0: 0.095, y1: 0.19 }], T.wall);
      tmWall(hs, 'x', HS.xP, HS.x1 + HS.WT, zw, [{ u0: WIN.kit - 0.04, u1: WIN.kit + 0.04, y0: 0.105, y1: 0.19 }], T.wallK);
      const bedroomSky = tmWindow(hs, WIN.bed, HS.zB - 0.004, 0.09, 0.095, 0.19);
      SX.kwin = tmWindow(hs, WIN.kit, HS.zB - 0.004, 0.08, 0.105, 0.19);
      // 把夜空移到街灯、楼房后面。窗框留在原墙上，透过开口看真正的街景。
      for (const sky of [bedroomSky, SX.kwin]) {
        const height = sky.geometry.parameters.height;
        const top = sky.position.y - 0.137 + 0.85 * height, bottom = 0.004;
        sky.position.set(sky.position.x,(top+bottom)/2,sky.position.z-0.22);
        sky.scale.set(1.8,(top-bottom)/height,1);
      }
      tmWall(hs, 'z', HS.zB, HS.zF, HS.x0 - HS.WT / 2, [], T.wall);
      tmWall(hs, 'z', HS.zB, HS.zF, HS.x1 + HS.WT / 2, [{ u0: DOOR.z0, u1: DOOR.z1, y0: 0, y1: 0.195 }], T.wallK);
      { const pw = (SX.partW = joint(hs)); tmWall(pw, 'z', HS.zB, HS.pz1, HS.xP, [], T.wall); }          // 卧室和厨房之间一截短墙
      SX.door = joint(hs, HS.x1 + HS.WT / 2, HS.FY, DOOR.z0); tmBox(0.006, 0.193, DOOR.z1 - DOOR.z0 - 0.002, T.wood, SX.door, 0, 0.0965, (DOOR.z1 - DOOR.z0) / 2);          // 门：铰链在靠后那一边，往外开（开着的门不挡住进出的人）
      // 卧室：床靠后墙，床头柜上闹钟和台灯，墙上日历
      SX.bed = tmBed(T); hs.add(SX.bed);
      tmBox(0.03, NT.h, 0.04, T.wood, hs, NT.x, HS.FY + NT.h / 2, NT.z);
      SX.alarm = tmAlarm(); SX.alarm.position.set(NT.x - 0.005, HS.FY + NT.h, NT.z + 0.006); hs.add(SX.alarm);
      SX.lamp = tmLamp(T); SX.lamp.position.set(NT.x + 0.01, HS.FY + NT.h, NT.z - 0.012); hs.add(SX.lamp);
      SX.lampHalo = glowHalo(0.06, 0xffc98a, 0); SX.lampHalo.position.set(NT.x + 0.01, HS.FY + NT.h + 0.03, NT.z - 0.008); hs.add(SX.lampHalo);
      SX.lampPool = glowPool(0.13, 0xffb86a, 0); SX.lampPool.position.set(NT.x - 0.06, HS.FY + 0.001, NT.z + 0.07); hs.add(SX.lampPool);
      SX.cal = tmCalendar(); SX.cal.position.set(-0.124, HS.FY + 0.162, HS.zB + 0.003); hs.add(SX.cal);
      { const r = new THREE.Mesh(new THREE.CircleGeometry(1, 36), tmFg(M(0x9aa9b8, 0.95))); r.rotation.x = -Math.PI / 2; r.scale.set(0.065, 0.035, 1); r.position.set(-0.2, HS.FY + 0.0008, 0.0); r.receiveShadow = true; r.raycast = () => {}; r.userData.noFrame = true; r.userData.noOutline = true; hs.add(r); }          // 床前一块小地毯
      // 厨房：后墙一排灶台，窗；餐桌（Timo 坐在后面朝着我们，妈妈坐左头，爸爸坐右头）
      tmBox(0.255, 0.05, 0.038, T.counter, hs, 0.06, HS.FY + 0.025, HS.zB + 0.019); tmBox(0.257, 0.004, 0.04, T.counterTop, hs, 0.06, HS.FY + 0.052, HS.zB + 0.02); tmBox(0.045, 0.003, 0.03, T.stove, hs, 0.155, HS.FY + 0.0545, HS.zB + 0.019);
      SX.table = new THREE.Group(); tmBox(KT.w, 0.004, KT.d, T.woodL, SX.table, 0, KT.h, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) tmBox(0.004, KT.h, 0.004, T.woodL, SX.table, sx * (KT.w / 2 - 0.006), KT.h / 2, sz * (KT.d / 2 - 0.006)); tmBox(KT.w * 0.55, 0.0012, KT.d + 0.002, T.cloth, SX.table, 0, KT.h + 0.0026, 0); SX.table.position.set(KT.x, HS.FY, KT.z); hs.add(SX.table);
      SX.chairT = tmChair(T); SX.chairT.position.set(SEAT.timo[0], HS.FY, SEAT.timo[1] - 0.004); hs.add(SX.chairT);
      SX.chairD = tmChair(T); SX.chairD.position.set(SEAT.dad[0] + 0.004, HS.FY, SEAT.dad[1]); SX.chairD.rotation.y = -Math.PI / 2; hs.add(SX.chairD);
      SX.chairM = tmChair(T); SX.chairM.position.set(SEAT.mum[0] - 0.004, HS.FY, SEAT.mum[1]); SX.chairM.rotation.y = Math.PI / 2; hs.add(SX.chairM);
      const TY = HS.FY + KT.h + 0.002;
      SX.radio = tmRadio(); SX.radio.position.set(KT.x - 0.058, TY, KT.z - 0.008); SX.radio.rotation.y = 0.55; hs.add(SX.radio);          // 收音机放在桌子左角，不挡住坐在后面的 Timo
      SX.bowl = new THREE.Group(); { const b = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.007, 0.008, 20, 1, true), T.bowl)); b.material.side = THREE.DoubleSide; b.position.y = 0.004; SX.bowl.add(b); const bt = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0071, 0.0071, 0.0012, 16), T.bowl)); bt.position.y = 0.0006; SX.bowl.add(bt); SX.porr = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0098, 0.0098, 0.001, 20), T.porridge), false); SX.porr.position.y = 0.0068; SX.bowl.add(SX.porr); }          // 一碗燕麦粥（芬兰的早饭）
      SX.bowl.position.set(KT.x + 0.006, TY, KT.z - 0.02); hs.add(SX.bowl);
      SX.spoon = tmSolid(new THREE.Mesh(new THREE.BoxGeometry(0.0016, 0.0012, 0.018), T.spoon)); hs.add(SX.spoon);
      { const c = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.004, 0.008, 14), T.cup)); c.position.set(KT.x + 0.045, TY + 0.004, KT.z + 0.008); hs.add(c); const c2 = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.004, 0.008, 14), T.cup)); c2.position.set(KT.x - 0.045, TY + 0.004, KT.z + 0.012); hs.add(c2); }          // 爸妈的咖啡
      { const c = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.016, 12), T.candle)); c.position.set(KT.x + 0.014, TY + 0.008, KT.z + 0.022); hs.add(c); const f = new THREE.Mesh(new THREE.SphereGeometry(0.0018, 8, 6), T.flame); f.scale.set(1, 1.8, 1); f.position.set(KT.x + 0.014, TY + 0.019, KT.z + 0.022); f.raycast = () => {}; f.userData.noFrame = true; f.userData.noOutline = true; hs.add(f); SX.flame = f;
        SX.candleHalo = glowHalo(0.05, 0xffc070, 0.6); SX.candleHalo.position.copy(f.position); hs.add(SX.candleHalo); }          // 桌上一支蜡烛：芬兰十二月的早上
      SX.kPool = glowPool(0.17, 0xffb35c, 0.45); SX.kPool.position.set(KT.x, HS.FY + 0.001, KT.z - 0.01); hs.add(SX.kPool);
      SX.kLampHalo = glowHalo(0.07, 0xffcf96, 0.5); SX.kLampHalo.position.set(0.17, HS.FY + 0.185, HS.zB + 0.01); hs.add(SX.kLampHalo); tmBox(0.012, 0.012, 0.01, T.lampShade, hs, 0.17, HS.FY + 0.185, HS.zB + 0.006);          // 厨房墙上的一盏灯
      // 门边挂着的外套和帽子
      SX.hookCoat = new THREE.Group(); { const c = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.016, 0.06, 12), T.coat)); c.position.y = -0.03; SX.hookCoat.add(c); const b = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.008, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.beanie)); b.position.set(-0.004, 0.002, 0); SX.hookCoat.add(b); } SX.hookCoat.position.set(HS.x1 - 0.016, HS.FY + 0.175, -0.11); SX.hookCoat.scale.setScalar(TK); hs.add(SX.hookCoat);
      // 屋外：雪路通到学校、路边的钟
      SX.pathG = joint(place); SX.schoolG = joint(place);
      SX.path = (() => { const pts = [[0.21, -0.058], [0.25, -0.06], [0.285, -0.085], [SCH.door + 0.004, -0.127], [SCH.door, -0.148]].map(([x, z]) => tmV(x, TM.GY + 0.0008, z)), c = new THREE.CatmullRomCurve3(pts); SX.pathC = c; const pos = [], idx = [], N = 40, w = 0.022; for (let i = 0; i <= N; i++) { const p = c.getPointAt(i / N), tg = c.getTangentAt(i / N), nx = -tg.z, nz = tg.x, ww = w * (0.9 + 0.1 * Math.sin(i * 1.7)); pos.push(p.x + nx * ww, p.y, p.z + nz * ww, p.x - nx * ww, p.y, p.z - nz * ww); } for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, T.track); m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; return m; })(); SX.pathG.add(SX.path);          // 踩出来的一条雪路
      // 学校和校门旁的灯、树共用一小片积雪，接上来路的雪沿。
      const schoolSnow = pageBase({ rx: 0.16, rz: 0.148, wob: 0.055, rise: 0.16, mat: T.snow, wash: null, h: () => TM.GY - 0.001 });
      schoolSnow.position.set(0.33, 0, -0.24); SX.schoolG.add(schoolSnow);
      SX.school = tmSchool(); SX.schoolG.add(SX.school);
      SX.sclock = tmStreetClock(); SX.schoolG.add(SX.sclock);
      SX.schoolG.add(tmStreetLamp(0.415, -0.165, 0.12)); SX.schoolG.add(tmSpruce(0.43, -0.16, 0.9));
      for (const [x, z, s] of [[0.25, 0.0, 1], [0.33, -0.05, 0.8], [0.245, -0.14, 0.7]]) { const m = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.018 * s, 14, 8), T.snow)); m.scale.set(1.4, 0.45, 1); m.position.set(x, TM.GY, z); m.userData.noOutline = true; SX.pathG.add(m); }          // 路边堆的雪
      // 人：Timo（金发、深蓝毛衣）、爸爸、妈妈
      SX.timo = tmPerson(TM.H, { top: 0x2f4a6c, legs: 0x4a4e58, hair: 0xd9b46a, fringe: true, beanie: true, gear: true, collar: 0xe9e6de });
      SX.dad = tmPerson(TM.H * 1.18, { top: 0x7d8a96, legs: 0x3a3c44, hair: 0x8a6a48, beard: true });
      SX.mum = tmPerson(TM.H * 1.12, { woman: true, top: 0xb7a992, legs: 0x4a4650, hair: 0xc9a46a, bun: true });
      SX.paperG = new THREE.Group(); for (const s of [-1, 1]) { const pg = tmSolid(new THREE.Mesh(new THREE.PlaneGeometry(0.024, 0.032), T.paper), false); pg.position.set(s * 0.0115, 0, s * -0.003); pg.rotation.y = s * -0.28; SX.paperG.add(pg); } TH.add(SX.paperG);          // 爸爸手里摊开的报纸（两版，中间折一下）          // 爸爸手里的报纸
      // 同学（17 个，加上 Timo 一共 18 个）、老师
      const HAIR = [0x3a2a1e, 0xa8784a, 0x5a3c26, 0x2a1d16, 0x8a5a3a, 0xb59a7a, 0x4a3628], TOPS = [0x6d7f8e, 0x8a7a66, 0x55707a, 0x7c6f86, 0x5f6b58, 0x9a8c74, 0x4f5f78, 0x7a8790, 0x6a5c52];
      SX.kids = []; for (let i = 0; i < 17; i++) { const w = i % 2 === 1, o = { woman: w, top: TOPS[i % TOPS.length], legs: [0x3e4250, 0x4a4e58, 0x5a5048][i % 3], hair: HAIR[(i * 3) % HAIR.length], gear: true, fringe: !w && i % 3 === 0, bun: w && i % 4 === 1, collar: i % 4 === 2 ? 0xe9e6de : null }; SX.kids.push(tmPerson(TM.H * (w ? 0.97 : 1) * (1 + ((i * 37) % 5) * 0.012), o)); }
      SX.teacher = tmPerson(TM.H * 1.12, { woman: true, top: 0x8f7d6a, legs: 0x3e3a44, hair: 0x6a4a32, bun: true });
      // 家里的钟（厨房后墙）、书包、晚饭的盘子
      SX.clkK = tmClock(0.026); SX.clkK.g.position.set(-0.025, HS.FY + 0.18, HS.zB + 0.005); hs.add(SX.clkK.g);
      SX.bag = new THREE.Group(); { const bm = tmFg(M(0x4f6f8f, 0.8)); tmBox(0.034, 0.04, 0.016, bm, SX.bag, 0, 0.02, 0); SX.bagFlap = joint(SX.bag, 0, 0.04, -0.008); tmBox(0.035, 0.003, 0.018, bm, SX.bagFlap, 0, 0.0015, 0.009); SX.bagM = bm; } SX.bag.position.set(-0.112, HS.FY, 0.002); hs.add(SX.bag);          // Timo 的书包，放在床头柜边上
      SX.plates = [[SEAT.timo[0], KT.z - 0.02], [KT.x - 0.04, KT.z + 0.006], [KT.x + 0.042, KT.z + 0.006]].map(([x, z]) => { const p = new THREE.Group(); const d = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.009, 0.002, 18), T.bowl)); p.add(d); const f = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.006, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), T.foodA)); f.scale.y = 0.5; f.position.y = 0.001; p.add(f); const v = tmSolid(new THREE.Mesh(new THREE.SphereGeometry(0.004, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), T.foodB)); v.position.set(0.005, 0.001, 0.003); p.add(v); p.position.set(x, HS.FY + KT.h + 0.004, z); p.visible = false; hs.add(p); return p; });          // 晚饭
      tmSlice(SX.house); tmSlice(SX.pathG, 2); tmSlice(SX.schoolG, 2);
      SX.clsG = tmClassroom(); SX.cookG = tmCookRoom(); SX.canG = tmCanteen(); SX.rinkG = tmRink(); for (const g of [SX.clsG, SX.cookG, SX.canG, SX.rinkG]) { place.add(g); tmGrowG(g, 0); }
      // 手里的东西：书（三本，打开的）、球杆、冰球
      const book = (c) => { const g = new THREE.Group(), cm = tmFg(M(c, 0.8)), pm = tmFg(M(0xf4f1e8, 0.9)); for (const s of [-1, 1]) { const h = new THREE.Group(); h.rotation.y = s * 0.35; tmBox(0.018, 0.026, 0.002, cm, h, s * 0.009, 0, 0); tmBox(0.016, 0.024, 0.002, pm, h, s * 0.009, 0, 0.0015); g.add(h); } g.visible = false; TH.add(g); return g; };
      SX.books = [book(0x5d7a96), book(0x8a5a4a), book(0x6a7f5a)];
      const stick = () => { const g = new THREE.Group(), sm = tmFg(M(0x3a3430, 0.6)), bm = tmFg(M(0x1e1e22, 0.6)); tmBox(0.0028, 0.1, 0.0028, sm, g, 0, -0.05, 0); tmBox(0.0028, 0.006, 0.02, bm, g, 0, -0.1, 0.008); g.visible = false; TH.add(g); return g; };
      SX.stick = stick(); SX.sticks = [stick(), stick(), stick()];
      SX.puck = tmSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.0028, 14), tmFg(M(0x151518, 0.5)))); SX.puck.visible = false; TH.add(SX.puck);
      SX.bagHand = new THREE.Group(); TH.add(SX.bagHand);
      // 太阳：低低地贴着南边
      SX.sun = new THREE.Mesh(new THREE.SphereGeometry(0.022, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffd98a, emissive: 0xffc45a, emissiveIntensity: 1.3, roughness: 1 })); SX.sun.raycast = () => {}; SX.sun.userData.noFrame = true; SX.sun.userData.noOutline = true; place.add(SX.sun);
      SX.sunHalo = glowHalo(0.16, 0xffdd99, 0.5); place.add(SX.sunHalo); SX.sun.visible = SX.sunHalo.visible = false;
      SX.all = [SX.timo, SX.dad, SX.mum, ...SX.kids, SX.teacher];
      ACT.bal.mats.push(...SX.timo.mats, T.coat, T.beanie); ACT.folk.mats.push(...SX.dad.mats, ...SX.mum.mats, ...SX.kids.flatMap((F) => F.mats)); ACT.chopin.mats.push(SX.calM, ...SX.alarmMats, ...SX.c2Mats, ...SX.clkC.mats, ...SX.clkN.mats, ...SX.clkK.mats);
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const tmResetPeople = () => { for (const F of SX.all) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.fade = 1; } };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); tmResetPeople(); SP.off.set(0.35, 1.75, 0.8); SX.vz = null; };
    const KEEP = { p1: [], p2: [], p3: [], p4: [] };
    const sceneTo = (key) => {          // 换段：台上的东西一直在，新的一段从上一段停下的样子接着演
      PIECES.forEach((P, i) => { if (P.to > 0) sink(P, (i % 5) * 0.05); });
      G.growTo = 0; G.floorTo = 0; OBJ.chandTo = 0;
      for (const F of [...OBJ.all, OBJ.altA, OBJ.altB]) { F.root.visible = false; }
      SX.keepP.to = 1; SX.on = key;
      wordsOut(); ghostsOut(); REPLAY.kind = null; for (const k in TMP_ST) delete TMP_ST[k];
      for (const k of MAIN) { RIM[k].to = 0; RIM[k].pulse = -1; RINGS[k].holdTo = 0; } GZ.to = 0; GZ.until = 0; WAVE.t = -1; WAVE.m.material.opacity = 0;
      MEL.sTo = 0; OBJ.plTo = 0; MEL.aTo = 0; OBJ.spinTo = 0; OBJ.fiddleTo = 0;
      Object.assign(OBJ, { daisTo: 0, leanTo: 0, clapTo: 0, glowTo: 0, roofTo: 1 });
      for (const k in ACT) { ACT[k].dimTo = k === 'alt' ? 0.55 : 0; ACT[k].greyTo = 0; }
      S.bi = 0; S.wi = -1; S.si = 0; S.pulsed.clear(); S.sayEnd = 0; FZ = null; SP.follow = null;
      Object.assign(OV, { readT: -1, chunk: -1, upto: null, marks: -1, tap: null, sel: null });
    };
    const tmFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = tmFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const tmPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };
    // ── 第 1 段的时间点（秒，跟朗读对齐）
    const T1 = { cal: 8.3, ring: 10.99, sit: 11.02, swing: 11.32, stand: 11.6, atChair: 12.62, news: 12.75, or: 13.28, music: 13.85, eat0: 12.85, eat1: 14.35, down: 14.45, up0: 14.85, up1: 15.15, coat0: 15.7, coat1: 16.0, out: 16.3, school: 15.95, arrive: 18.45 };          // 收音机换成音乐比 music 这个词晚半拍：点 news 时停住的那一刻还在播新闻
    const TIMO_PATH = [[T1.up1, SEAT.timo[0], SEAT.timo[1]], [T1.up1 + 0.2, SEAT.timo[0] + 0.03, SEAT.timo[1] - 0.012], [T1.coat0, 0.166, -0.066], [T1.coat1, 0.166, -0.066], [T1.out, 0.214, -0.058]];
    // ── Timo 在床上：up 坐起来多少、sw 腿放到床边多少、st 站起来多少（都是 0…1；倒过来就是上床躺下）
    const tmBedK = (F, up, sw, st, dt, pose = {}) => {
      const hipX = BD.x1 - 0.058 * TK, zMid = (BD.z0 + BD.z1) / 2, zEdge = BD.z1 + 0.006;
      F.root.visible = true; poseSet(F, pose); F.baseY = HS.FY; poseTick(F, SX.t, dt);
      F.root.rotation.y = tmLerp(-Math.PI / 2, 0, sw);
      for (const i of [0, 1]) { F.thigh[i].rotation.set(-Math.PI / 2 * (1 - st), 0, 0); F.shin[i].rotation.set(Math.PI / 2 * sw * (1 - st), 0, 0); }
      F.spine.rotation.x = -1.42 * (1 - up) + 0.12 * sw * (1 - st);
      F.neck.rotation.x = 0.35 * (1 - up);
      const hy = BD.mY + 0.03 * F.H - 0.5 * F.H, z = tmLerp(zMid, zEdge, sw), x = tmLerp(hipX, hipX + 0.01, sw);
      F.root.position.set(x, tmLerp(hy, HS.FY, st), tmLerp(z, zEdge + 0.012, st));
    };
    const tmSleepEyes = (F, on) => { if (on) { F.faceM.map = faceTex('blink'); F.blinkNow = true; } else if (F.blinkNow && F.sleep) { F.blinkNow = false; F.faceM.map = faceTex(F.face); } F.sleep = on; };          // 睡着时闭着眼
    // ── 每段开头：哪几处在台上（0 收着 … 1 立好）
    const tmScenes = (v) => {
      const yard = v.yard ?? 0;
      const road = v.road ?? 1, schoolSnow = v.schoolSnow ?? 1;
      SX.base.setFootprint(yard, v.morning ?? 0, road);
      // 从门槛向外展开脚下的路，校门的积雪从来路末端向楼后展开。
      const track = tmLerp(0.43, 1, road);
      SX.pathG.position.set(0.21*(1-track), 0, -0.058*(1-track));
      SX.pathG.scale.set(track, 1, track);
      SX.schoolG.position.set(0.27*(1-schoolSnow), 0, -0.095*(1-schoolSnow));
      SX.schoolG.scale.setScalar(Math.max(0.001,schoolSnow));
      SX.porchLamp.visible = yard > 0.001;
      SX.porchLamp.scale.setScalar(Math.max(0.001, yard));
      SX.doorPath.visible = yard > 0.001;
      SX.doorPath.scale.x = Math.max(0.001, yard);
      tmGrowG(SX.house, v.home ?? 0); tmGrowG(SX.pathG, v.path ?? v.home ?? 0); tmGrowG(SX.schoolG, v.school ?? 0);
      tmGrowG(SX.clsG, v.cls ?? 0); tmGrowG(SX.cookG, v.cook ?? 0); tmGrowG(SX.canG, v.can ?? 0); tmGrowG(SX.rinkG, v.rink ?? 0);
    };
    const tmHideAll = () => { for (const F of SX.all) F.root.visible = false; SX.paperG.visible = false; for (const p of SX.plates) p.visible = false; for (const o of [SX.stick, SX.puck, ...SX.sticks, ...SX.books, SX.bagHand]) o.visible = false; };
    const tmOutfit = (F, o = {}) => {          // 穿什么：毛衣 / 外套和毛线帽 / 围裙 / 冰球服和头盔
      const top = o.coat ? 0x355a58 : o.jersey ? 0x3d6ea8 : F.top0; if (F.topM.userData.base.getHex() !== top) { F.topM.userData.base.setHex(top); F.topM.color.setHex(top); }
      if (F.beanie) F.beanie.visible = !!o.coat; if (F.apron) F.apron.visible = !!o.apron; if (F.helmet) F.helmet.visible = !!o.jersey;
    };
    const tmSit = (F, x, z, yaw, dt, pose = {}, sit = 1) => { F.root.visible = true; F.root.position.set(x, 0, z); F.baseY = HS.FY; F.root.rotation.y = yaw; poseSet(F, { sit: 1, ...pose }); poseTick(F, SX.t, dt); tmSitFix(F, sit); };
    const tmStandAt = (F, x, z, yaw, dt, pose = {}, gy = HS.FY) => { F.root.visible = true; F.root.position.set(x, 0, z); F.baseY = gy; tmYaw(F, yaw, dt); poseSet(F, pose); poseTick(F, SX.t, dt); };
    const tmWalk = (F, keys, T, dt, idleYaw, pose = {}, gy = null) => { const tr = tmTrack(keys, T); F.root.visible = true; F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = gy ?? tmGY(tr.x, tr.z); tmYaw(F, tr.mv ? tr.yaw : idleYaw, dt); poseSet(F, tr.mv ? { walk: 1 } : pose); poseTick(F, SX.t, dt); return tr; };
    const tmHold = (F, obj, dz = 0.2, dy = 0.24) => { F.root.updateMatrixWorld(true); obj.visible = true; obj.position.copy(toTH(F.spine, 0, dy * F.H, dz * F.H)); obj.rotation.set(-0.6, F.root.rotation.y, 0, 'YXZ'); };          // 双手捧在胸前的东西（书）
    const tmSun = (x, y, k) => { SX.sun.visible = SX.sunHalo.visible = k > 0.01; SX.sun.position.set(x, y, -0.46); SX.sunHalo.position.copy(SX.sun.position); SX.sun.scale.setScalar(Math.max(0.001, k)); SX.sunHalo.material.opacity = 0.55 * k; };          // 十二月赫尔辛基的太阳：一整天贴着南边低低地走
    const tmHomeClocks = (h, m, glow = 0) => { tmClkSet(SX.clkK, h, m); tmSetClock(SX.alarmMin, SX.alarmHr, h, m); tmClkGlow(SX.clkK, glow); };
    // ── 第 1 段的戏：全部按朗读时间算（停、拨、点词都对得上）
    const tmP1 = (T, dt) => {
      SX.radio.position.set(KT.x - 0.058, HS.FY + KT.h + 0.002, KT.z - 0.008);
      const schoolSnow = tmRk(T, T1.school - 0.55, T1.school + 0.2);
      const road = tmRk(T, T1.school - 0.65, T1.school + 0.42);
      tmScenes({ home: 1, morning: 1, road, schoolSnow, school: schoolSnow > 0 ? 1 : 0 }); tmSun(0, 0, 0); tmHideAll(); tmOutfit(SX.timo, {});
      SX.bag.position.set(-0.112, HS.FY, 0.002);
      // 日历：Every Tuesday 星期二那一列从上到下一格格亮起来
      { const n = Math.min(5, Math.max(0, Math.floor((T - T1.cal) / 0.16) + 1)); if (n !== CAL.n) { CAL.n = n; tmCalDraw(n); } }
      // 闹钟：get up at 7:40——分针从 7:30 扫到 7:40，到点的那一下响、轻轻一亮；厨房的钟跟着走（出门时 8:44）
      { const k = tmRk(T, 9.9, T1.ring), m = 30 + 10 * k + 64 * tmRk(T, 12.0, 16.2); tmHomeClocks(7, m); tmClkWedge(SX.clkK, 0, 0); const ring = T > T1.ring && T < T1.ring + 0.85; SX.alarm.rotation.z = ring ? Math.sin(SX.t * 70) * 0.06 : 0; SX.alarm.position.x = NT.x - 0.005 + (ring ? Math.sin(SX.t * 55) * 0.0008 : 0); SX.alarmHM.emissive.setHex(0xff4030); SX.alarmHM.emissiveIntensity = 1.2 * tmWin(T, T1.ring - 0.05, T1.ring + 0.05, T1.ring + 0.9, T1.ring + 1.3); }
      // 床头灯：醒来时亮
      tmBedLamp(tmRk(T, T1.ring + 0.1, T1.ring + 0.5));
      // 被子：坐起来时往床尾掀开
      tmDuvet(tmRk(T, T1.sit, T1.swing + 0.3));
      // 收音机：listen to the news（新闻）or（按一下键）music（音乐，飘出几个音符）
      { const st = ['news', 'music'].includes(SX.vz) ? SX.vz : T >= T1.music ? 'music' : T >= T1.news ? 'news' : ''; tmRadDraw(st); SX.radScr.emissiveIntensity = st ? 0.9 : 0.15; SX.radBtn.position.y = 0.028 - (tmWin(T, T1.news - 0.12, T1.news - 0.06, T1.news, T1.news + 0.05) + tmWin(T, T1.music - 0.12, T1.music - 0.06, T1.music, T1.music + 0.05)) * 0.0015;
        SX.notes.forEach((n, i) => { const u = ((T - T1.music) * 0.55 + i / 3) % 1, on = st === 'music' && T < 16.2; n.visible = on && u > 0.02; if (n.visible) { n.position.set(0.012 + Math.sin(u * 5 + i) * 0.004, 0.03 + u * 0.035, 0.005); n.scale.setScalar(Math.max(0.001, Math.sin(u * Math.PI)) * 1.1); n.rotation.z = Math.sin(u * 4 + i) * 0.3; } }); }
      // 早饭：粥一勺勺少下去；After breakfast：勺子放下，碗是空的
      { const k = tmRk(T, T1.eat0, T1.eat1); SX.porr.scale.set(1 - 0.25 * k, 1, 1 - 0.25 * k); SX.porr.position.y = 0.0068 - 0.0052 * k; SX.porr.visible = k < 0.98; SX.bowl.visible = true; }
      { const k = tmRk(T, T1.school, T1.school + 0.7), k2 = tmRk(T, T1.school + 0.35, T1.school + 0.95); SX.school.visible = k > 0.005; SX.school.scale.set(1, Math.max(0.001, k), 1); SX.sclock.visible = k2 > 0.005; SX.sclock.scale.set(1, Math.max(0.001, k2), 1); }          // 学校：说到 school 时从书页上立起来；路边的钟跟着立起来
      // 门：Timo 走到门口时打开
      SX.door.rotation.y = 1.35 * tmWin(T, T1.out - 0.45, T1.out - 0.2, T1.out + 0.35, T1.out + 0.75);
      // 路边的钟：a 10-minute walk——分针扫过 10 分钟，扫过的地方留下一块扇面
      { const k = tmRk(T, 16.6, T1.arrive), m = 45 + 10 * k; tmSetClock(SX.c2Min, SX.c2Hr, 8, m); tmSetWedge(45, m); }
      // 外套和帽子：路过门边时穿上
      { const k = tmRk(T, T1.coat0, T1.coat1); SX.hookCoat.visible = k < 0.5; SX.hookCoat.scale.setScalar(Math.max(0.001, (1 - k * 2) * TK)); tmOutfit(SX.timo, { coat: k > 0.5 }); SX.timo.beanie.scale.setScalar(Math.max(0.001, tmRk(T, T1.coat0 + 0.15, T1.coat1))); }
      // 爸爸：坐在桌子右头看报纸；妈妈：坐左头，手扶着咖啡杯
      tmDad(T, dt, { paper: true, look: tmWin(T, 4.6, 5.0, 6.4, 6.9) }); tmMum(T, dt, { cup: true, look: tmWin(T, 4.6, 5.0, 6.4, 6.9), lookTimo: tmWin(T, 12.0, 12.4, 14.4, 14.8) });
      // Timo
      const F = SX.timo; F.root.visible = true;
      if (T < T1.stand + 0.3) { tmBedK(F, tmRk(T, T1.sit, T1.sit + 0.32), tmRk(T, T1.swing, T1.swing + 0.3), tmRk(T, T1.stand, T1.stand + 0.25), dt, { cheer: 0.6 * tmWin(T, T1.sit + 0.12, T1.sit + 0.26, T1.swing, T1.swing + 0.12) }); tmFace(F, T < T1.ring ? 'neutral' : T < T1.sit + 0.5 ? 'surprise' : 'smile'); tmSleepEyes(F, T < T1.ring); }
      else if (T < T1.atChair) {          // 下床，走进厨房，坐到桌后
        tmSleepEyes(F, false); const tr = tmTrack([[T1.stand + 0.25, BD.x1 - 0.05 * TK, BD.z1 + 0.02 * TK], [T1.atChair - 0.15, SEAT.timo[0] - 0.01, SEAT.timo[1] + 0.002], [T1.atChair - 0.02, SEAT.timo[0], SEAT.timo[1]]], T);
        F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = HS.FY; tmYaw(F, tr.mv && T < T1.atChair - 0.15 ? tr.yaw : 0, dt); poseSet(F, tr.mv ? { walk: 0.55, run: 0.45 } : {}); F.lookTo = 0; poseTick(F, SX.t, dt); tmFace(F, 'smile');
      } else if (T < T1.up1) {          // 坐在桌后：听收音机、吃早饭；After breakfast 放下勺子
        tmSleepEyes(F, false); const sit = 1 - tmRk(T, T1.up0, T1.up1); F.root.position.set(SEAT.timo[0], 0, SEAT.timo[1]); F.baseY = HS.FY; tmYaw(F, 0, dt); poseSet(F, { sit: 1 }); F.lookTo = T > T1.news - 0.25 && T < T1.music + 0.3 ? -0.45 : 0; poseTick(F, SX.t, dt); tmSitFix(F, sit);
        const radioBtn = toTH(SX.radio, -0.012, 0.03, 0), bw = SX.bowl.position;
        tmArmTo(F, 0, radioBtn, Math.max(tmWin(T, T1.news - 0.3, T1.news - 0.1, T1.news + 0.05, T1.news + 0.25), tmWin(T, T1.or, T1.or + 0.3, T1.music + 0.05, T1.music + 0.25)));          // 伸手按收音机的键（or：手伸过去，换成音乐）
        const eat = T > T1.news + 0.3 && T < T1.down && !(T > T1.or - 0.1 && T < T1.music + 0.25) ? Math.max(0, Math.sin((T - T1.music) * 6)) : 0;
        tmArmTo(F, 1, tmV(bw.x + 0.006, bw.y + 0.012 + eat * 0.05, bw.z + eat * 0.022), tmWin(T, T1.atChair, T1.atChair + 0.2, T1.down + 0.1, T1.down + 0.3));          // 一只手拿着勺子，一勺勺往嘴边送
        tmFace(F, T > T1.music && T < T1.down ? 'joy' : 'smile');
      } else {          // 起身，绕过桌子，路过门边穿外套，出门沿雪路走到学校
        tmSleepEyes(F, false); const out = SX.pathC, tIn = T1.out, L = T1.arrive - tIn; let tr;
        if (T < tIn) { tr = tmTrack(TIMO_PATH, T); if (T > T1.coat0 && T < T1.coat1) tr.yaw = Math.PI / 2 + 0.6; } else { const u = 1 - Math.pow(1 - tmC((T - tIn) / L), 1.5), p = out.getPointAt(u), q = out.getPointAt(Math.min(1, u + 0.02)); tr = { x: p.x, z: p.z, mv: u < 1, yaw: u < 1 ? Math.atan2(q.x - p.x, q.z - p.z) : Math.PI }; }
        F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = tmGY(tr.x, tr.z); tmYaw(F, tr.mv ? tr.yaw : tr.yaw ?? Math.PI, dt); poseSet(F, tr.mv ? { walk: 1 } : {}); F.lookTo = 0; poseTick(F, SX.t, dt); tmFace(F, 'smile');
        if (T > T1.coat0 - 0.1 && T < T1.coat1 + 0.05) tmArmTo(F, 1, SX.hookCoat.position.clone(), tmWin(T, T1.coat0 - 0.1, T1.coat0 + 0.05, T1.coat1 - 0.1, T1.coat1 + 0.05));          // 伸手取下外套
      }
      // 勺子：在碗里，吃的时候在手里
      tmSpoon(F, T > T1.atChair + 0.2 && T < T1.down + 0.1);
    };
    const tmSpoon = (F, inHand) => { SX.spoon.visible = true; if (inHand) { const h = tmHand(F, 1, 0.01); SX.spoon.position.copy(h); SX.spoon.rotation.set(0.6, F.root.rotation.y, 0, 'YXZ'); } else { const b = SX.bowl.position; SX.spoon.position.set(b.x + 0.014, b.y + 0.002, b.z + 0.004); SX.spoon.rotation.set(0, 0.5, 0); } };
    const tmBedLamp = (k) => { SX.mat.lampShade.emissiveIntensity = 0.9 * k; SX.lampHalo.material.opacity = 0.6 * k; SX.lampPool.material.opacity = 0.35 * k; SX.lampHalo.visible = SX.lampPool.visible = k > 0.01; };
    const tmDuvet = (k) => { SX.duvetM.scale.x = tmLerp(0.112 * TK, 0.045 * TK, k); SX.duvetM.scale.y = tmLerp(1, 0.55, k); };          // k：0 盖着 … 1 掀到床尾
    const tmDad = (T, dt, o = {}) => {
      const D = SX.dad; D.root.visible = true; D.root.position.set(SEAT.dad[0], 0, SEAT.dad[1]); D.baseY = HS.FY; D.root.rotation.y = -Math.PI / 2; poseSet(D, { sit: 1, hold: o.paper || o.book ? 1 : 0 }); D.lookTo = (o.look || 0) * 0.9 + (o.lookTimo || 0) * -0.3; poseTick(D, SX.t, dt); tmSitFix(D, 1); tmFace(D, (o.look || 0) > 0.5 || o.book ? 'smile' : 'focus');
      if (o.paper) { D.root.updateMatrixWorld(true); const lk = o.look || 0; SX.paperG.position.copy(toTH(D.spine, 0, 0.25 * D.H, 0.19 * D.H)); SX.paperG.rotation.set(-0.25 + 0.15 * lk, D.root.rotation.y, 0, 'YXZ'); SX.paperG.position.y -= 0.03 * D.H * lk; SX.paperG.visible = true; }
      if (o.eat) tmArmTo(D, 0, tmV(SEAT.dad[0] - 0.04, HS.FY + KT.h + 0.012 + Math.max(0, Math.sin(SX.t * 2.3)) * 0.04, SEAT.dad[1] + 0.004), 0.85);
    };
    const tmMum = (T, dt, o = {}) => {
      const Mm = SX.mum; Mm.root.visible = true; Mm.root.position.set(SEAT.mum[0], 0, SEAT.mum[1]); Mm.baseY = HS.FY; Mm.root.rotation.y = Math.PI / 2; poseSet(Mm, { sit: 1, hold: o.book ? 1 : 0 }); Mm.lookTo = -0.9 * (o.look || 0) + 0.35 * (o.lookTimo || 0); poseTick(Mm, SX.t, dt); tmSitFix(Mm, 1);
      if (o.cup) tmArmTo(Mm, 1, tmV(KT.x - 0.045, HS.FY + KT.h + 0.012, KT.z + 0.012), 0.8);
      if (o.eat) tmArmTo(Mm, 1, tmV(SEAT.mum[0] + 0.04, HS.FY + KT.h + 0.012 + Math.max(0, Math.sin(SX.t * 2.1 + 1)) * 0.04, SEAT.mum[1]), 0.85);
      if (o.clear) tmArmTo(Mm, 0, tmV(KT.x - 0.01, HS.FY + KT.h + 0.01, KT.z), o.clear);
      tmFace(Mm, 'smile');
    };
    // ── 第 2 段：上午的课（9:00 上课、18 个学生、每节 45 分钟、课间、芬兰语课；两节家政课在烹饪教室）
    const T2 = { cls0: 0.3, cls1: 1.3, nine: 1.99, cnt: 2.98, l0: 5.25, l1: 7.35, bell1: 7.9, up0: 8.0, up1: 8.25, out1: 8.55, back0: 9.68, back1: 9.90, sit1: 10.12, fin0: 9.85, fin1: 11.0, hand0: 11.05, cook0: 12.45, cook1: 13.3 };
    const tmKidAt = (i) => (i < CLS.timo ? SX.kids[i] : i === CLS.timo ? SX.timo : SX.kids[i - 1]);          // 18 个座位：第 4 号是 Timo（中间那张桌子的后排正中，朝着我们）
    const tmP2 = (T, dt) => {
      if (CAL.n !== 0) { CAL.n = 0; tmCalDraw(0); }
      const clsK = Math.min(tmRk(T, T2.cls0, T2.cls1), 1 - tmRk(T, T2.cook0, T2.cook0 + 0.85)), cookK = tmRk(T, T2.cook0 + 0.3, T2.cook1 + 0.3);          // 换景放慢：教室一片片沉下，烹饪教室接着铺开
      const home = 1 - tmRk(T, 0, 0.75);
      tmScenes({ home, morning: home, school: 1 - tmRk(T, 0.05, 0.8), cls: clsK, cook: cookK }); tmHideAll();
      tmSun(-0.2, tmLerp(0.12, 0.3, tmRk(T, T2.l0, T2.l1 + 0.5)), tmRk(T, T2.l0, T2.l0 + 0.8));          // 第一节课上，九点二十的太阳从南边低低地升起来
      // 教室的钟：9:00 上课（指针到点、亮一下、铃响）；每节 45 分钟（扫出 45 分钟的扇面）；课间；下一节
      { const m = T < T2.l0 ? 52 + 8 * tmRk(T, 0.6, T2.nine) : T < T2.bell1 ? 60 + 45 * tmRk(T, T2.l0, T2.l1) : 105 + 15 * tmRk(T, 8.64, T2.sit1) + 20 * tmRk(T, T2.fin0, T2.cook0); tmClkSet(SX.clkC, 8, m); tmClkWedge(SX.clkC, 0, T >= T2.l0 && T < T2.sit1 ? 45 * tmRk(T, T2.l0, T2.l1) : 0); tmClkGlow(SX.clkC, tmWin(T, T2.nine - 0.05, T2.nine + 0.05, T2.nine + 0.7, T2.nine + 1.1)); }
      // 黑板：芬兰语课，老师一笔一笔写
      { const n = Math.round(20 * tmRk(T, T2.fin0, T2.fin1)); if (n !== BB.n) { BB.n = n; tmBoardDraw(n); } }
      const inCls = T < T2.cook0 + 0.8, fadeC = Math.min(clsK, 1 - tmRk(T,T2.cook0,T2.cook0+0.35));
      if (inCls) {
        CLS_SEATS.forEach((s, i) => {
          const F = tmKidAt(i); F.fade = fadeC; tmOutfit(F, {}); F.lookTo = 0;
          const up = tmWin(T, T2.up0, T2.up1, T2.back1, T2.sit1), out = tmWin(T, T2.up1, T2.out1, T2.back0, T2.back1) * (0.045 + (i % 3) * 0.006), turn = s.sd > 0 ? tmWin(T, T2.up1, T2.out1, T2.back0, T2.back1) : 0;          // 课间：起身、往外走一步伸个懒腰，前排的转过身来；铃响回座
          const cnt = tmWin(T, T2.cnt + i * 0.075, T2.cnt + i * 0.075 + 0.12, T2.cnt + i * 0.075 + 0.35, T2.cnt + i * 0.075 + 0.5);          // There are 18 students：一个接一个举手，数得出来
          const yaw = s.yaw + Math.PI * turn, z = s.z + s.sd * out, stretch = tmWin(T, T2.out1 - 0.1, T2.out1 + 0.1, T2.back0 - 0.15, T2.back0);
          if (up > 0.02) { tmStandAt(F, s.x, z, yaw, dt, i % 3 === 0 ? { cheer: stretch } : { talk: 0.8 * stretch }, HS.FY); tmSitBlend(F, 1 - up); if (i % 3) F.lookTo = (i % 2 ? 0.5 : -0.5) * stretch; }
          else tmSit(F, s.x, s.z, s.yaw, dt, { raise: cnt + (F === SX.timo ? tmWin(T, T2.hand0, T2.hand0 + 0.15, T2.cook0 - 0.2, T2.cook0) : 0) });
          F.root.visible = fadeC > 0.01; tmFace(F, T > T2.out1 && T < T2.back0 ? 'joy' : F === SX.timo && T > T2.hand0 ? 'joy' : 'smile');
          if (s.sd > 0 && up < 0.02) F.lookTo = 0;
        });
        const Te = SX.teacher; Te.fade = fadeC; const writing = tmWin(T, T2.fin0 - 0.2, T2.fin0, T2.fin1, T2.fin1 + 0.25);
        tmStandAt(Te, 0.12, RM.zB + 0.05, Math.PI * writing * 0.8, dt, { talk: T < T2.fin0 ? 0.6 : 0 }); Te.root.visible = fadeC > 0.01; tmFace(Te, 'smile');
        if (writing > 0.05) tmArmTo(Te, 1, tmV(-0.0 + 0.1 * tmRk(T, T2.fin0, T2.fin1), HS.FY + 0.16 - 0.04 * tmRk(T, T2.fin0 + 0.6, T2.fin1), RM.zB + 0.008), writing);          // 老师转身在黑板上写
      }
      // 上一段的人物留到转场开始。先从校门和餐桌退下，再让同一个 Timo 在课桌前出现。
      if (T < T2.cls0) {
        const remaining = 1 - tmRk(T,0,T2.cls0);
        tmDad(T,dt,{paper:true}); tmMum(T,dt,{cup:true});
        SX.dad.fade = SX.mum.fade = remaining;
        tmOutfit(SX.timo,{coat:true});
        const end = SX.pathC.getPoint(1);
        tmStandAt(SX.timo,end.x,end.z,Math.PI,dt,{},TM.GY); SX.timo.fade = remaining;
      }
      if (T > T2.cook0 + 0.35) tmCookKids(T, dt, cookK, 0);
    };
    const tmSitBlend = (F, sit) => { if (sit <= 0.001) return; for (const i of [0, 1]) { F.thigh[i].rotation.x = tmLerp(F.thigh[i].rotation.x, -1.5, sit); F.shin[i].rotation.x = tmLerp(F.shin[i].rotation.x, 0.15 + 1.45, sit); } F.root.position.y = F.baseY - poseLegDrop(F); };
    // 烹饪教室：五个同学和 Timo 站在两张操作台后面，系着围裙；Timo 擀面，别人搅面糊
    const COOK = [[-0.23, -0.049], [-0.17, -0.049], [-0.11, -0.049], [0.06, -0.049], [0.18, -0.049]];
    const tmCookKids = (T, dt, k, done) => {
      COOK.forEach(([x, z], i) => { const F = SX.kids[i]; F.fade = k; tmOutfit(F, { apron: true }); tmStandAt(F, x, z, 0, dt, {}); const ph = SX.t * 5 + i; tmArmTo(F, 1, tmV(x + 0.012 + Math.cos(ph) * 0.006, HS.FY + 0.084, 0.012 + Math.sin(ph) * 0.006), 0.85); tmFace(F, 'smile'); F.root.visible = k > 0.01; });
      const F = SX.timo; F.fade = k; tmOutfit(F, { apron: true }); tmStandAt(F, 0.12, -0.047, 0, dt, { lean: 1-done, crouch: 0.5*(1-done), bow: 0.4 }); F.root.visible = k > 0.01;
      const roll = Math.sin(SX.t * 4) * 0.012; for (const i of [0, 1]) tmArmTo(F, i, tmV(0.12 + (i ? 0.012 : -0.012), HS.FY + 0.079, -0.015 + roll), 0.9 * (1 - (done ?? 0)));
      tmFace(F, 'focus');
      const Te = SX.teacher; Te.fade = k; tmStandAt(Te, -0.03, RM.zB + 0.07, 0.2, dt, { talk: 0.4 }); Te.root.visible = k > 0.01; tmFace(Te, 'smile');
    };
    // ── 第 3 段：After that 面包烤好；12:00 食堂吃午饭；12:30—2:15 下午的课一带而过；冰球俱乐部；四点左右到家，天已经黑透
    const T3 = { bake0: 0.1, bake1: 0.6, cook0: 1.75, can0: 1.7, can1: 2.4, in0: 1.95, in1: 2.3, twelve: 2.37, up0: 4.55, up1: 4.8, half: 4.99, gone: 7.25, late: 6.74, canOut: 7.2, rink0: 7.45, rink1: 8.35, skate0: 7.85, shot: 9.05, goal: 9.2, rinkOut: 9.62, home0: 9.95, home1: 10.85, walk0: 10.3, door: 11.35, hook0: 11.75, hook1: 12.1, win: 12.7, four: 11.58 };
    const CAN = [[-0.21, -0.042, 0], [-0.13, -0.042, 0], [0.03, -0.042, 0], [-0.17, 0.082, Math.PI], [-0.09, 0.082, Math.PI], [-0.01, 0.082, Math.PI]];
    const tmP3 = (T, dt) => {
      if (CAL.n !== 0) { CAL.n = 0; tmCalDraw(0); }
      const cookK = 1 - tmRk(T, T3.cook0, T3.cook0 + 0.55), canK = Math.min(tmRk(T, T3.can0, T3.can1), 1 - tmRk(T, T3.canOut, T3.canOut + 0.85)), rinkK = Math.min(tmRk(T, T3.rink0, T3.rink1), 1 - tmRk(T, T3.rinkOut, T3.rinkOut + 0.75)), homeK = tmRk(T, T3.home0, T3.home1);
      tmScenes({ cook: cookK, can: canK, rink: rinkK, home: homeK, path: 0, yard: homeK }); tmHideAll();
      // 太阳：中午也只在低处；两点一刻斜阳；冰球场上落下去；四点天全黑
      { const k1 = tmRk(T, 2.0, 2.8), k2 = tmRk(T, 5.2, T3.late), k3 = tmRk(T, 8.0, 10.2); tmSun(tmLerp(tmLerp(-0.2, 0.0, k1), 0.3, k2), tmLerp(tmLerp(0.3, 0.33, k1), 0.25, k2) - 0.14 * k3, 1 - tmRk(T, 9.6, 10.4)); }
      // 面包：烤好了，鼓起来、变金黄（前一件事收尾）
      { const k = tmRk(T, T3.bake0, T3.bake1); SX.buns.forEach((b) => { b.scale.set(1 + 0.25 * k, 0.6 + 0.35 * k, 1 + 0.25 * k); }); SX.mat.bun.color.copy(SX.mat.bun.userData.base).lerp(tmGA.setHex(0xc98a3e), k); }
      if (cookK > 0.01) { tmCookKids(T, dt, Math.min(cookK,1-tmRk(T,T3.cook0,T3.in0)), tmRk(T,T3.bake0,T3.bake1)); for (const i of [0, 1, 2, 3, 4]) poseSet(SX.kids[i], { clap: tmWin(T, 0.55, 0.7, 0.95, 1.05) }); const F = SX.timo; poseSet(F, { cheer: tmWin(T, 0.5, 0.7, 0.95, 1.1) }); tmFace(F, 'joy'); }
      // 食堂：同学们和 Timo 坐着吃午饭；12:30 起身去上下午的课
      { const m = T < 2.6 ? 55 + 5 * tmRk(T, 1.6, T3.twelve) : T < 5.1 ? 60 + 30 * tmRk(T, 2.9, T3.half) : 90 + 105 * tmRk(T, 6.63, T3.late + 0.23); tmClkSet(SX.clkN, 11, m); tmClkGlow(SX.clkN, Math.max(tmWin(T, T3.twelve - 0.05, T3.twelve + 0.05, T3.twelve + 0.6, T3.twelve + 0.9), tmWin(T, T3.half - 0.05, T3.half + 0.05, T3.half + 0.5, T3.half + 0.8), tmWin(T, T3.late - 0.05, T3.late + 0.05, T3.late + 0.6, T3.late + 0.9))); }
      { const k = tmRk(T, 5.2, T3.late); SX.sunPatch.forEach((p, i) => { p.material.opacity = 0.5 * canK * (0.4 + 0.6 * k); p.visible = canK > 0.01; p.position.x = [-0.29, 0.07, 0.25][i] + 0.06 * k; p.position.z = -0.1 + 0.05 * k; p.scale.set(1.3 + 0.9 * k, 0.75, 1); }); }          // 窗里照进来的阳光越来越斜、越来越长
      if (T >= T3.in0 && T < T3.gone) {
        const inK = tmRk(T, T3.in0, T3.in1);
        const eaters = [...CAN.map((c, i) => [SX.kids[i], c]), [SX.timo, [-0.05, -0.042, 0]]];
        eaters.forEach(([F, [x, z, yaw]], i) => {
          tmOutfit(F, {}); const up = tmRk(T, T3.up0 + (i % 3) * 0.05, T3.up1 + (i % 3) * 0.05);
          if (T < T3.up1) { if (up > 0.02) { tmStandAt(F, x, z, yaw, dt, {}); tmSitBlend(F, 1 - up); } else { tmSit(F, x, z, yaw, dt, {}); const ph = SX.t * 2.4 + i; if (T < T3.up0 - 0.2) tmArmTo(F, 1, tmV(x + 0.008, HS.FY + KT.h + 0.012 + Math.max(0, Math.sin(ph)) * 0.045, z + (yaw ? -1 : 1) * (0.03 - Math.max(0, Math.sin(ph)) * 0.02)), 0.85); } }
          else { const t0 = T3.up1 + i * 0.06, mz = z < 0 ? -0.085 : 0.125, keys = [[t0, x, z], [t0 + 0.15, x, mz], [t0 + 0.15 + (0.4 - x) / 0.26, 0.4, mz + 0.004 * i]]; tmWalk(F, keys, T, dt, 0, {}, HS.FY); }          // 一个个起身，从右边走出去
          F.fade = Math.min(inK, 1 - tmC((F.root.position.x - 0.29) / 0.08)) * canK; F.root.visible = F.fade > 0.01; tmFace(F, T < T3.up0 ? 'joy' : 'smile');          // 走出食堂右边就淡去
        });
      }
      // 冰球场：Timo 和三个队友戴着头盔滑冰，Timo 带球、射门
      if (rinkK > 0.01) {
        const sk = (F, cx, cz, r, ph, sp) => { const a = (T - T3.skate0) * sp + ph, x = cx + Math.cos(a) * r * 1.6, z = cz + Math.sin(a) * r * 0.6; F.root.visible = true; F.root.position.set(x, 0, z); F.baseY = TM.GY + 0.003; F.root.rotation.y = Math.atan2(-Math.sin(a) * r * 1.6, Math.cos(a) * r * 0.6) * (sp > 0 ? 1 : -1) + (sp > 0 ? 0 : Math.PI); poseSet(F, { walk: 0.35, lean: 0.6 }); poseTick(F, SX.t, dt); };
        [6, 7, 8].forEach((ki, j) => { const F = SX.kids[ki]; tmOutfit(F, { jersey: true }); sk(F, [-0.19, 0.02, 0.195][j], [-0.078, 0.092, -0.065][j], 0.033, j * 2.1, 1.3 + j * 0.2); F.fade = rinkK; tmFace(F, 'focus'); const st = SX.sticks[j]; tmStickAt(st, F); });
        const F = SX.timo; tmOutfit(F, { jersey: true }); F.fade = Math.min(rinkK,1-tmRk(T,T3.rinkOut,T3.home0));
        const tr = tmWalk(F, [[T3.skate0, 0.3, 0.06], [T3.shot - 0.05, -0.08, 0.01]], T, dt, -Math.PI / 2, { lean: 0.5, cheer: tmWin(T, T3.goal + 0.05, T3.goal + 0.2, 9.6, 9.75) }, TM.GY + 0.003); if (tr.mv) poseSet(F, { walk: 0.4, lean: 0.6 }); tmFace(F, T > T3.goal ? 'joy' : 'focus');
        tmStickAt(SX.stick, F, tmWin(T, T3.shot - 0.25, T3.shot - 0.08, T3.shot + 0.05, T3.shot + 0.25));
        { const g = SX.goals[0].position, f = toTH(F.root, 0, 0, 0.11 * F.H), u = tmRk(T, T3.shot, T3.goal); SX.puck.visible = true; if (T < T3.shot) SX.puck.position.set(f.x - 0.012, TM.GY + 0.004, f.z + 0.004); else SX.puck.position.set(tmLerp(-0.08 - 0.03, g.x + 0.008, u), TM.GY + 0.004, tmLerp(0.014, g.z, u)); }          // 击球：冰球顺着冰面飞进球门
        for (const h of SX.rinkLights) { h.material.opacity = 0.7 * rinkK; h.visible = rinkK > 0.01; }
      }
      // 回家：四点左右，天已经黑了；厨房的钟指针停在 4 附近还轻轻晃
      if (homeK > 0.01) {
        SX.radio.position.set(-0.043, HS.FY + 0.054, HS.zB + 0.02);
        const around = tmRk(T, 10.9, T3.four), m = tmLerp(50, 59, around) + (T > T3.four ? 2.6 * Math.sin((T - T3.four) * 6) * Math.exp(-1.1 * (T - T3.four)) : 0); tmHomeClocks(3, m); tmClkWedge(SX.clkK, 0, 0); tmClkGlow(SX.clkK, tmWin(T, T3.four - 0.05, T3.four + 0.1, T3.four + 0.9, T3.four + 1.3) * 0.7);
        tmBedLamp(0); tmDuvet(1); SX.bowl.visible = false; SX.spoon.visible = false; tmRadDraw(''); SX.radScr.emissiveIntensity = 0.15; for (const n of SX.notes) n.visible = false; SX.porr.visible = false;
        SX.door.rotation.y = 1.35 * tmWin(T, T3.door - 0.45, T3.door - 0.2, T3.door + 0.35, T3.door + 0.75);
        const F = SX.timo, coatOn = T < T3.hook0 + 0.2; tmOutfit(F, { coat: coatOn }); SX.hookCoat.visible = !coatOn; SX.hookCoat.scale.setScalar(Math.max(0.001, TK * tmRk(T, T3.hook0 + 0.15, T3.hook1)));
        F.fade = homeK; tmWalk(F, [[T3.walk0, 0.292, -0.052], [T3.door - 0.25, 0.25, -0.052], [T3.door + 0.2, 0.2, -0.058], [T3.hook0, 0.166, -0.066], [T3.hook1, 0.166, -0.066], [T3.win - 0.1, 0.028, -0.08]], T, dt, T < T3.hook1 ? Math.PI / 2 + 0.6 : Math.PI - 0.55, {});          // 站到窗边往外看（不挡住窗）
        if (T > T3.hook0 - 0.1 && T < T3.hook1 + 0.05) tmArmTo(F, 1, SX.hookCoat.position.clone(), tmWin(T, T3.hook0 - 0.1, T3.hook0 + 0.05, T3.hook1 - 0.1, T3.hook1 + 0.05));          // 把外套挂回去
        F.lookTo = 0; tmFace(F, 'smile');
      }
    };
    const tmStickAt = (st, F, swing = 0) => { F.root.updateMatrixWorld(true); st.visible = true; const h = toTH(F.hand[0], 0, -0.02 * F.H, 0), y = F.root.rotation.y; st.position.copy(h); st.rotation.set(0, y, 0, 'YXZ'); st.rotateX(-(0.75 - 0.5 * swing)); };          // 球杆：握在手里，杆头贴着冰面
    // ── 第 4 段：晚上在家（6:00 晚饭、和爸妈读一个小时书、收拾书包、9:30 上床关灯）
    const T4 = { in1: 0.5, six: 2.19, clr0: 2.65, clr1: 3.2, bk0: 3.35, bk1: 3.75, hr0: 4.6, hr1: 5.4, warm0: 5.7, warm1: 6.4, up0: 8.5, up1: 8.8, walk1: 9.55, pack0: 9.65, pack1: 10.2, zip1: 10.6, nine: 12.19, sit0: 12.2, sit1: 12.45, sw1: 12.8, lie1: 13.25, off: 13.95 };
    const tmP4 = (T, dt) => {
      SX.radio.position.set(-0.043, HS.FY + 0.054, HS.zB + 0.02);
      if (CAL.n !== 0) { CAL.n = 0; tmCalDraw(0); }
      tmScenes({ home: 1, path: 0, yard: 1 }); tmHideAll(); tmSun(0, 0, 0);
      SX.bowl.visible = false; SX.spoon.visible = false; tmRadDraw(''); SX.radScr.emissiveIntensity = 0.15; for (const n of SX.notes) n.visible = false; SX.porr.visible = false; SX.door.rotation.y = 0; SX.hookCoat.visible = true; SX.hookCoat.scale.setScalar(TK);
      // 钟：6:00 晚饭；for an hour 扫满一整圈（6:30→7:30）；收拾书包时走到 9:20；9:30 上床
      { const m = T < 2.4 ? -61 + 121 * tmRk(T, 0, T4.six) : T < T4.hr0 ? 60 + 30 * tmRk(T, 2.6, 4.4) : T < 8.4 ? 90 + 60 * tmRk(T, T4.hr0, T4.hr1) : 150 + 110 * tmRk(T, 8.5, 11.3) + 10 * tmRk(T, 11.5, T4.nine); tmHomeClocks(5, m, Math.max(tmWin(T, T4.six - 0.05, T4.six + 0.05, T4.six + 0.6, T4.six + 0.9), tmWin(T, T4.nine - 0.05, T4.nine + 0.05, T4.nine + 0.6, T4.nine + 0.9))); tmClkWedge(SX.clkK, 30, T >= T4.hr0 && T < 8.4 ? 30 + 60 * tmRk(T, T4.hr0, T4.hr1) : 30); }
      // 晚饭的盘子：After that 收走
      SX.plates.forEach((p, i) => { 
        const cleared = tmRk(T, T4.clr0, T4.clr1);
        for (const food of p.children.slice(1)) food.scale.y = (food.geometry.parameters.radius === 0.006 ? 0.5 : 1) * Math.max(0.001, 1-cleared);
        const k = i === 0 ? 1 - tmRk(T,5.1,5.5) : 1 - tmRk(T, T4.clr0 + i * 0.12, T4.clr0 + i * 0.12 + 0.3); p.visible = k > 0.01; p.scale.setScalar(Math.max(0.001, k)); });
      // 读书那一刻：灯和烛光暖一点（That’s an important part of my everyday life）
      { const w = tmRk(T, T4.warm0, T4.warm1); SX.candleHalo.userData.k = 0.5 + 0.35 * w; SX.kPool.material.opacity = 0.45 + 0.25 * w; SX.kLampHalo.material.opacity = 0.5 + 0.25 * w; }
      const fin = tmRk(T, 0, T4.in1), bookK = tmRk(T, T4.bk0, T4.bk1);
      tmDad(T, dt, { eat: T < T4.clr0, book: T > T4.bk0 }); tmMum(T, dt, { eat: T < T4.clr0, book: T > T4.bk0, clear: tmWin(T, T4.clr0 - 0.1, T4.clr0 + 0.1, T4.clr1, T4.clr1 + 0.2), lookTimo: tmWin(T, T4.warm0, T4.warm1, 7.6, 8.2) }); SX.dad.fade = SX.mum.fade = fin;
      if (bookK > 0.01) { tmHold(SX.dad, SX.books[1]); tmHold(SX.mum, SX.books[2]); SX.books[1].scale.setScalar(bookK); SX.books[2].scale.setScalar(bookK); }
      const F = SX.timo; tmOutfit(F, {}); F.fade = 1; tmSleepEyes(F, false);
      if (T < T4.in1) {
        const tr = tmRk(T,0,T4.in1);
        tmStandAt(F,tmLerp(0.028,SEAT.timo[0],tr),tmLerp(-0.08,SEAT.timo[1],tr),0,dt,{});
        tmSitBlend(F,tr);
      } else if (T < T4.up0) { tmSit(F, SEAT.timo[0], SEAT.timo[1], 0, dt, { hold: bookK }); F.lookTo = tmWin(T, T4.warm0, T4.warm1, 7.6, 8.2) * -0.5; if (T < T4.clr0) { const ph = SX.t * 2.4; tmArmTo(F, 1, tmV(SEAT.timo[0] + 0.01, HS.FY + KT.h + 0.012 + Math.max(0, Math.sin(ph)) * 0.05, SEAT.timo[1] + 0.035 - Math.max(0, Math.sin(ph)) * 0.02), 0.85); } if (bookK > 0.01) { tmHold(F, SX.books[0]); SX.books[0].scale.setScalar(bookK); } tmFace(F, T > T4.warm0 ? 'joy' : 'smile'); }
      else if (T < T4.sit0) {          // 合上书、起身，走进卧室，把书装进书包、拉好，放在床头柜边上
        const up = tmRk(T, T4.up0, T4.up1);
        if (T < T4.up1) { tmStandAt(F, SEAT.timo[0], SEAT.timo[1], 0, dt, {}); tmSitBlend(F, 1 - up); }
        else tmWalk(F, [[T4.up1, SEAT.timo[0], SEAT.timo[1]], [T4.up1 + 0.25, SEAT.timo[0] - 0.05, -0.085], [T4.up1 + 0.5, -0.07, -0.045], [T4.walk1, -0.147, 0.009], [T4.zip1 + 0.15, -0.147, 0.009], [T4.zip1 + 0.6, BD.x1 - 0.05 * TK, BD.z1 + 0.02 * TK]], T, dt, T < T4.zip1 + 0.15 ? 1.62 : 0, { crouch: tmWin(T,T4.walk1-0.1,T4.pack0,T4.zip1,T4.zip1+0.18), bow: 0.6 });
        const bp = SX.bag.position.clone().add(tmV(0, 0.03, 0)), pk = tmRk(T, T4.pack0, T4.pack1);
        if (T < T4.pack1) { tmHold(F, SX.books[0]); SX.books[0].position.lerp(bp, pk); SX.books[0].scale.setScalar(1 - 0.6 * pk); }
        tmArmTo(F, 1, bp, tmWin(T, T4.pack0 - 0.1, T4.pack0 + 0.05, T4.zip1, T4.zip1 + 0.15)); tmFace(F, 'smile');
      } else {          // 9:30：坐到床边、躺下，关灯
        tmBedK(F, 1 - tmRk(T, T4.sw1, T4.lie1), 1 - tmRk(T, T4.sit1, T4.sw1), 1 - tmRk(T, T4.sit0, T4.sit1), dt, {}); tmFace(F, 'smile'); if (T > T4.off + 0.09) tmSleepEyes(F, true);
        if (T > T4.lie1 - 0.1) tmArmTo(F, 0, toTH(SX.lamp, 0, 0.03, 0), tmWin(T, T4.off - 0.35, T4.off - 0.1, T4.off + 0.05, T4.off + 0.3));          // 伸手关灯
      }
      tmDuvet(1 - tmRk(T, T4.sw1, T4.lie1 + 0.1)); tmBedLamp(1 - tmRk(T, T4.off, T4.off + 0.08));
      { const k = tmRk(T, T4.pack0, T4.zip1); SX.bagFlap.rotation.x = -1.2 * (1 - k) * tmRk(T, T4.walk1 - 0.3, T4.pack0); }          // 书包：打开、装书、合上
    };
    const PX = {
      p1: {
        anchors: {
          bal: (t) => (/walk/.test(t || '') ? tmV(0.3, 0.2, -0.1) : tmTop(SX.timo, 0.04)),
          folk: (t) => (/Helsinki/.test(t || '') ? SX.cath.position.clone().add(tmV(0, 0.3, 0)) : tmV(KT.x, HS.FY + 0.24, -0.02)),
          chopin: (t) => (/walk/.test(t || '') ? tmV(CLK2.x, CLK2.h + 0.23, CLK2.z) : /news|music/.test(t || '') ? SX.radio.position.clone().add(tmV(-0.02, 0.12, 0.0)) : tmV(-0.124, HS.FY + 0.245, HS.zB + 0.02)),
        },
        beats: [
          { at: 0, run: () => { tmPlace(); mood('night', 50); look('bal', () => tmV(BD.x1 - 0.06, HS.FY + 0.04, -0.09)); } },          // 7:40 前，窗外还是夜：Timo 睡着
          { at: 12, run: () => { look('folk', () => tmV(KT.x, HS.FY + 0.07, KT.z)); } },          // my parents：爸妈在厨房
          { at: 15, run: () => { auto2('folk', 'Helsinki, Finland'); look('folk', () => SX.cath.position.clone().add(tmV(0, 0.15, 0))); } },          // 窗外的赫尔辛基
          { at: 19, run: () => { look('chopin', () => SX.cal.position.clone()); } },          // December：墙上的日历
          { at: 20, run: () => { auto2('chopin', 'Every Tuesday'); } },          // 星期二一列亮起来
          { at: 26, run: () => { auto2('chopin', 'get up at 7:40'); look('bal', () => tmV(BD.x1 - 0.05, HS.FY + 0.06, -0.09)); } },          // 闹钟到 7:40
          { at: 27, run: () => { tmSnd('alarm'); } },
          { at: 31, run: () => { look('bal', () => tmV(SEAT.timo[0], HS.FY + 0.07, SEAT.timo[1] + 0.02)); } },
          { at: 33, run: () => { tmSnd('click'); tmSnd('news'); auto2('chopin', 'the news or music'); } },
          { at: 35, run: () => { tmSnd('click'); tmSnd('music'); } },
          { at: 39, run: () => { mood('tmBlue', 0.35); look('bal', () => tmV(0.2, 0.05, -0.05)); auto2('bal', 'walk to school'); } },          // 出门：天色慢慢转成黎明前的蓝
          { at: 44, run: () => { auto2('chopin', 'a 10-minute walk'); look('chopin', () => tmV(CLK2.x, CLK2.h, CLK2.z)); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.3; }],
      },
      p2: {
        anchors: {
          bal: (t) => (/economics/.test(t || '') ? tmV(0.025, HS.FY + 0.30, -0.055) : /Finnish/.test(t || '') ? tmV(-0.03, HS.FY + 0.26, RM.zB + 0.02) : tmTop(SX.timo, 0.04)),
          folk: () => tmV(-0.005, HS.FY + 0.24, CLS.TZ),
          chopin: (t) => (/morning/.test(t || '') ? SX.sun.position.clone().add(tmV(0.12, 0.0, 0.12)) : tmV(0.19, HS.FY + 0.26, RM.zB + 0.02)),
        },
        beats: [
          { at: 0, run: () => { tmPlace(); mood('tmBlue', FF ? 50 : 0.35); look('bal', () => tmV(-0.005, HS.FY + 0.06, CLS.TZ)); } },          // 家沉下，教室长出来（还是黎明前的蓝）
          { at: 4, run: () => { mood('tmDawn', 0.3); tmSnd('bell'); auto2('chopin', 'at 9:00'); look('chopin', () => SX.clkC.g.position.clone()); } },          // 9:00：钟到点、铃响；天刚亮
          { at: 7, run: () => { auto2('folk', '18 students'); look('folk', () => tmV(-0.005, HS.FY + 0.05, CLS.TZ)); } },          // 一个接一个举手
          { at: 15, run: () => { mood('tmMorn', 0.25); auto2('chopin', '45 minutes long'); look('chopin', () => SX.clkC.g.position.clone()); } },          // 钟面扫出 45 分钟；太阳低低地升起来
          { at: 19, run: () => { tmSnd('bell'); look('folk', () => tmV(-0.005, HS.FY + 0.05, CLS.TZ)); } },          // 下课铃
          { at: 22, run: () => { auto2('chopin', 'between lessons'); } },
          { at: 24, run: () => { tmSnd('bell'); look('bal', () => tmV(-0.03, HS.FY + 0.1, RM.zB + 0.05)); } },          // 上课铃：芬兰语课
          { at: 31, run: () => { auto2('bal', 'two home economics lessons'); look('bal', () => tmV(0.12, HS.FY + 0.06, -0.03)); } },          // 换到烹饪教室
        ],
        tableau: [() => { RIM.chopin.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
      p3: {
        anchors: {
          bal: (t) => (/home/.test(t || '') ? tmV(0.21, HS.FY + 0.26, -0.06) : tmTop(SX.timo, 0.04)),
          folk: () => tmV(0.02, TM.GY + 0.30, RK.cz),
          chopin: (t) => (/4:00/.test(t || '') ? tmV(-0.025, HS.FY + 0.26, HS.zB + 0.02) : /dark/.test(t || '') ? tmV(0.085, HS.FY + 0.26, HS.zB + 0.02) : tmV(-0.11, HS.FY + 0.26, RM.zB + 0.02)),
        },
        beats: [
          { at: 0, run: () => { tmPlace(); mood('tmMorn', FF ? 50 : 0.3); look('bal', () => tmV(0.12, HS.FY + 0.06, -0.03)); } },          // After that：面包烤好了
          { at: 3, run: () => { look('bal', () => tmV(-0.07, HS.FY + 0.06, 0.02)); } },          // 食堂
          { at: 6, run: () => { mood('tmNoon', 0.4); auto2('chopin', 'at 12:00'); } },          // 12:00：太阳也只在低处
          { at: 12, run: () => { tmSnd('bell'); look('chopin', () => SX.clkN.g.position.clone()); } },          // 12:30 上课铃，大家起身走出去
          { at: 16, run: () => { mood('tmLate', 0.4); auto2('chopin', 'at 2:15'); tmSnd('bell'); } },          // 2:15：斜阳
          { at: 22, run: () => { auto2('folk', 'my ice hockey club'); look('folk', () => tmV(0.0, TM.GY + 0.02, RK.cz)); } },          // 冰球场
          { at: 24, run: () => { tmSnd('puck'); } },          // 射门的一声
          { at: 28, run: () => { mood('dusk', 1.5); look('bal', () => tmV(0.21, HS.FY + 0.05, -0.06)); } },          // 回家
          { at: 30, run: () => { mood('night', 2.4); auto2('chopin', 'around 4:00'); } },          // 四点左右：天全黑
          { at: 32, run: () => { auto2('chopin', 'already dark'); look('bal', () => tmV(0.085, HS.FY + 0.12, HS.zB + 0.02)); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.chopin.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
      p4: {
        anchors: {
          bal: (t) => (/bed/.test(t || '') ? tmV(BD.x1 - 0.07, HS.FY + 0.22, BD.z0 + 0.02) : /schoolbag/.test(t || '') ? tmV(-0.13, HS.FY + 0.2, -0.04) : tmTop(SX.timo, 0.04)),
          folk: () => tmV(KT.x, HS.FY + 0.24, KT.z),
          chopin: () => tmV(-0.025, HS.FY + 0.27, HS.zB + 0.02),
        },
        beats: [
          { at: 0, run: () => { tmPlace(); mood('night', FF ? 50 : 0.5); look('folk', () => tmV(KT.x, HS.FY + 0.07, KT.z)); } },          // 一家人吃晚饭
          { at: 5, run: () => { auto2('chopin', 'at 6:00'); } },
          { at: 13, run: () => { mood('tmDeep', 0.4); auto2('chopin', 'for an hour'); look('chopin', () => SX.clkK.g.position.clone()); } },          // 钟扫满一整圈，窗外的夜更深，屋里的灯不变
          { at: 18, run: () => { look('folk', () => tmV(KT.x, HS.FY + 0.07, KT.z)); } },
          { at: 26, run: () => { auto2('bal', 'prepare my schoolbag'); look('bal', () => tmV(-0.13, HS.FY + 0.04, -0.04)); } },
          { at: 34, run: () => { auto2('chopin', 'At 9:30'); } },
          { at: 40, run: () => { auto2('bal', 'go to bed'); look('bal', () => tmV(BD.x1 - 0.06, HS.FY + 0.04, -0.09)); } },
          { at: 42, run: () => { tmSnd('click'); } },          // 关灯的“咔”
        ],
        tableau: [() => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }, () => { RIM.bal.to = 0.3; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = tNow(); SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, tmSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      for (const F of SX.all) F.fade = 1;
      SX.candleHalo.userData.k = 0.5;
      if (SX.on && SX.on === CUR) { const T = tNow(); if (CUR === 'p1') tmP1(T, dt); else if (CUR === 'p2') tmP2(T, dt); else if (CUR === 'p3') tmP3(T, dt); else tmP4(T, dt); const k = tmSS(SX.placeK); for (const F of SX.all) F.root.scale.setScalar(Math.max(0.001, k * F.fade)); SX.paperG.scale.setScalar(Math.max(0.001,k*SX.dad.fade));
        SX.stick.scale.setScalar(Math.max(0.001,k*SX.timo.fade));
        SX.sticks.forEach((stick,i) => stick.scale.setScalar(Math.max(0.001,k*SX.kids[6+i].fade)));
        SX.puck.scale.setScalar(Math.max(0.001,k*SX.kids[6].fade)); }
      tmSkyTick();
      if (SX.flame) { const f = 1 + 0.12 * Math.sin(t * 13) + 0.06 * Math.sin(t * 29); SX.flame.scale.set(1, 1.8 * f, 1); SX.candleHalo.material.opacity = SX.candleHalo.userData.k * f; }
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto'); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_VIZ = (name) => { SX.vz = name; };
    const LESSON_ENTS = () => {          // 画面里能点、能亮的东西
      const R = (L) => L.map((F) => F.root), cls = SX.clsG.visible ? R(CLS_SEATS.map((s, i) => tmKidAt(i))) : [];          // 同学们只在教室里算“18 students”（冰球场上的三个队友不算）
      const AF = (p, t, L) => (CUR === p && tNow() < t - 0.02 ? [] : L);          // 文章还没说到它之前，不出名字小标签、点了也不出
      return {
        timo: [(CUR === 'p4' && tNow() >= T4.lie1) || (CUR === 'p1' && tNow() < T1.sit) ? SX.timo.head : SX.timo.root], parents: AF('p1', 4.72, [SX.dad.root, SX.mum.root]), city: AF('p1', 5.32, [SX.cathTop]), calendar: AF('p1', 7.44, [SX.cal]), alarm: [SX.alarm], bed: AF('p4', 13.74, [SX.bedFoot, ...SX.bed.children.filter(o => o !== SX.bedFoot)]), radio: [SX.radio], bowl: AF('p1', 14.98, [SX.bowl]), school: AF('p1', 16.14, [SX.school]), sclock: [SX.sclock], path: [SX.path], house: [SX.house],
        clkC: [SX.clkC.g], students: cls, classroom: [SX.clsG], board: AF('p2', 10.74, [SX.board]), cookroom: AF('p2', 12.18, [SX.cookG]), buns: [SX.tray], sun: [SX.sun],
        clkN: [SX.clkN.g], rink: [...R(SX.kids.slice(6, 9)), SX.ice, ...SX.goals], puck: [SX.puck], clkK: [SX.clkK.g], outdoors: [SX.windowLamp,SX.porchLamp,SX.cathTop], houseDoor: [SX.door],
        family: R([SX.timo,SX.dad,SX.mum]), seats: SX.clsTables, cooking: [SX.timo.root,SX.dough],
        lunch: [SX.trays[2]],
        emptyPlate: [SX.plates[0]], dinner: [...SX.plates], reading: [...SX.books, SX.timo.root, SX.dad.root, SX.mum.root], bag: AF('p4', 9.88, [SX.bag]), bedLamp: [SX.lamp, SX.bed],
      };
    };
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
    const WAUD = {"p1": {"My": [0.1, 0.64], "name": [0.84, 1.42], "is": [1.62, 2.138], "Timo": [2.338, 2.972], "Halla": [3.172, 3.756], "I’m": [3.956, 4.483], "13": [4.683, 5.511], "years": [5.711, 6.401], "old": [6.601, 7.207], "I": [7.407, 7.746], "live": [7.946, 8.561], "with": [8.761, 9.332], "my": [9.531, 10.071], "parents": [10.271, 10.981], "in": [11.181, 11.683], "Helsinki": [11.883, 12.759], "Finland": [12.959, 13.682], "Now": [13.882, 14.379], "it’s": [14.579, 15.051], "December": [15.251, 16.001], "Every": [16.201, 16.855], "Tuesday": [17.055, 17.763], "usually": [17.963, 18.7], "get": [18.9, 19.466], "up": [19.666, 20.155], "at": [20.355, 20.793], "7:40": [20.993, 21.978], "often": [22.178, 22.878], "listen": [23.078, 23.761], "to": [23.961, 24.466], "the": [24.666, 25.095], "news": [25.295, 25.979], "or": [26.179, 26.619], "music": [26.819, 27.521], "After": [27.721, 28.406], "breakfast": [28.606, 29.434], "walk": [29.634, 30.209], "school": [30.409, 31.042], "It’s": [31.242, 31.788], "only": [31.988, 32.627], "a": [32.827, 33.177], "10-minute": [33.377, 34.151], "My name": [34.351, 35.089], "Timo Halla": [35.289, 36.094], "13 years old": [36.294, 37.519], "live with": [37.719, 38.442], "my parents": [38.642, 39.49], "Helsinki, Finland": [39.69, 41.033], "Every Tuesday": [41.233, 42.269], "get up": [42.469, 43.101], "at 7:40": [43.301, 44.436], "listen to": [44.636, 45.515], "the news": [45.715, 46.481], "After breakfast": [46.681, 47.762], "walk to school": [47.962, 48.989], "a 10-minute walk": [49.189, 50.109]}, "p2": {"My": [0.1, 0.641], "school": [0.841, 1.474], "begins": [1.674, 2.484], "at": [2.684, 3.122], "9:00": [3.322, 3.916], "There": [4.116, 4.63], "are": [4.83, 5.271], "18": [5.471, 6.236], "students": [6.436, 7.207], "in": [7.407, 7.909], "my": [8.109, 8.649], "class": [8.849, 9.501], "Each": [9.701, 10.304], "lesson": [10.504, 11.205], "is": [11.405, 11.923], "45": [12.123, 13.102], "minutes": [13.302, 14.007], "long": [14.207, 14.817], "and": [15.017, 15.503], "there’s": [15.703, 16.339], "a": [16.539, 16.888], "break": [17.088, 17.715], "between": [17.915, 18.731], "lessons": [18.931, 19.707], "I": [19.907, 20.245], "have": [20.445, 21.054], "one": [21.254, 21.828], "Finnish": [22.028, 22.691], "two": [22.891, 23.442], "home": [23.642, 24.215], "economics": [24.415, 25.281], "the": [25.481, 25.909], "morning": [26.109, 26.779], "My school": [26.979, 27.77], "at 9:00": [27.97, 29.534], "There are": [29.734, 30.423], "18 students": [30.623, 31.742], "in my class": [31.942, 32.85], "Each lesson": [33.05, 33.92], "45 minutes long": [34.12, 35.602], "a break": [35.802, 36.526], "between lessons": [36.726, 37.802], "one Finnish lesson": [38.002, 39.151], "two home economics lessons": [39.351, 41.165], "in the morning": [41.365, 42.19]}, "p3": {"After": [0.1, 0.785], "that": [0.985, 1.509], "I": [1.709, 2.048], "have": [2.248, 2.856], "lunch": [3.056, 3.711], "at": [3.911, 4.349], "12:00": [4.549, 5.245], "The": [5.445, 5.873], "afternoon": [6.073, 6.92], "lessons": [7.12, 7.896], "begin": [8.096, 8.794], "12:30": [8.994, 9.91], "and": [10.11, 10.604], "finish": [10.804, 11.502], "2:15": [11.702, 12.636], "Then": [12.836, 13.428], "go": [13.628, 14.119], "to": [14.319, 14.823], "my": [15.023, 15.56], "ice": [15.76, 16.336], "hockey": [16.536, 17.233], "club": [17.433, 18.059], "usually": [18.259, 18.996], "get": [19.196, 19.762], "home": [19.962, 20.538], "around": [20.738, 21.433], "4:00": [21.633, 22.218], "It’s": [22.418, 22.958], "already": [23.158, 23.906], "dark": [24.106, 24.691], "outside": [24.891, 25.659], "After that": [25.859, 26.698], "have lunch": [26.898, 27.771], "at 12:00": [27.971, 29.471], "The afternoon lessons": [29.671, 31.031], "at 12:30": [31.231, 32.354], "at 2:15": [32.554, 33.778], "go to": [33.978, 34.75], "my ice hockey club": [34.95, 36.222], "get home": [36.422, 37.166], "around 4:00": [37.366, 39.173]}, "p4": {"I": [0.1, 0.439], "often": [0.639, 1.324], "have": [1.524, 2.133], "dinner": [2.333, 2.926], "at": [3.126, 3.564], "6:00": [3.764, 4.418], "After": [4.618, 5.303], "that": [5.503, 6.025], "read": [6.225, 6.825], "with": [7.025, 7.595], "my": [7.795, 8.336], "parents": [8.536, 9.246], "for": [9.446, 9.962], "an": [10.162, 10.518], "hour": [10.718, 11.27], "That’s": [11.47, 12.093], "important": [12.293, 12.861], "part": [13.062, 13.654], "of": [13.854, 14.318], "everyday": [14.518, 15.229], "life": [15.429, 16.067], "Then": [16.267, 16.859], "prepare": [17.059, 17.735], "schoolbag": [17.935, 18.732], "the": [18.932, 19.361], "next": [19.561, 20.208], "day": [20.408, 20.953], "At": [21.153, 21.641], "9:30": [21.841, 22.73], "it’s": [22.93, 23.402], "time": [23.602, 24.199], "me": [24.399, 24.923], "to": [25.123, 25.627], "go": [25.827, 26.308], "bed": [26.508, 26.902], "have dinner": [27.102, 27.874], "at 6:00": [28.074, 29.694], "After that": [29.894, 30.733], "read with": [30.933, 31.76], "my parents": [31.96, 32.808], "for an hour": [33.008, 33.846], "an important part": [34.046, 35.213], "of my everyday life": [35.413, 36.718], "my schoolbag": [36.918, 37.793], "for the next day": [37.993, 39.002], "At 9:30": [39.202, 40.482], "it’s time for me": [40.682, 41.719], "to go to bed": [41.919, 42.899]}}, WCARD = {"p1": {"0": {"w": "My", "pos": "pron", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[1, "subject · 主语"]]}, "1": {"w": "name", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/neɪm/", "mean": "名字", "se": "主语", "lk": [[2, "linking verb · 系动词"], [4, "predicative · 表语", "Timo Halla", "表语"]], "ch": "My name is … 我叫……"}, "2": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词（be）", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[1, "subject · 主语", "My name", "主语"], [4, "predicative · 表语", "Timo Halla", "表语"]]}, "3": {"w": "Timo", "pos": "noun", "posL": "Proper Noun (Name) · 专有名词（人名）", "ipa": "/ˈtiːməʊ ˈhɑːlə/", "mean": "Timo Halla（芬兰男孩的名字：名 Timo，姓 Halla）", "se": "表语", "lk": [[1, "subject · 主语", "My name", "主语"]], "grp": [3, 4], "head": "Timo Halla"}, "4": {"w": "Halla", "pos": "noun", "posL": "Proper Noun (Name) · 专有名词（人名）", "ipa": "/ˈtiːməʊ ˈhɑːlə/", "mean": "Timo Halla（芬兰男孩的名字：名 Timo，姓 Halla）", "se": "表语", "lk": [[1, "subject · 主语", "My name", "主语"]], "grp": [3, 4], "head": "Timo Halla"}, "5": {"w": "I’m", "pos": "pron", "posL": "Pronoun + be · I am 的缩写", "ipa": "/aɪm/", "mean": "我是", "se": "主语＋系动词", "lk": [[8, "predicative · 表语", "13 years old", "表语"]], "wb": "I am → I’m"}, "6": {"w": "13", "pos": "num", "posL": "Numeral · 数词", "ipa": "thirteen", "mean": "十三", "se": "定语", "lk": [[7, "adverbial · 状语"]], "ch": "13 years old 13 岁"}, "7": {"w": "years", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/jɪəz/", "mean": "年（岁）", "se": "状语", "lk": [[6, "attribute · 定语"], [8, "predicative · 表语"]], "ch": "… years old ……岁"}, "8": {"w": "old", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/əʊld/", "mean": "……岁的（说年龄）", "se": "表语", "lk": [[5, "subject + linking verb · 主语＋系动词"], [7, "adverbial · 状语", "13 years", "状语"]], "ch": "… years old ……岁"}, "9": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我（Timo）", "se": "主语", "lk": [[10, "predicate · 谓语"]]}, "10": {"w": "live", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/lɪv/", "mean": "居住，生活", "se": "谓语", "lk": [[9, "subject · 主语"], [11, "preposition · 介词"], [15, "place adverbial · 地点状语", "in Helsinki Finland", "地点状语"]], "ch": "live with sb. 和某人住在一起"}, "11": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和……一起", "se": "介词", "lk": [[13, "object of a preposition · 介词宾语", "my parents", "介词宾语"], [10, "predicate · 谓语"]], "ch": "live with sb. 和某人住在一起"}, "12": {"w": "my", "pos": "pron", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[13, "object of a preposition · 介词宾语"]]}, "13": {"w": "parents", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈpeərənts/", "mean": "父母（爸爸和妈妈）", "se": "介词宾语", "lk": [[11, "preposition · 介词"]], "ch": "live with my parents 和爸妈住在一起", "wb": "parent（父亲或母亲）+ -s → 父母"}, "14": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在（城市、国家里）", "se": "介词", "lk": [[15, "object of a preposition · 介词宾语", "Helsinki Finland", "介词宾语"], [10, "predicate · 谓语"]], "ch": "in + 城市 / 国家"}, "15": {"w": "Helsinki", "pos": "noun", "posL": "Proper Noun (Place) · 专有名词（地名）", "ipa": "/ˈhelsɪŋki/", "mean": "赫尔辛基（芬兰首都）", "se": "介词宾语", "lk": [[14, "preposition · 介词"], [16, "appositive · 同位语"]], "ch": "Helsinki, Finland 芬兰赫尔辛基（小地方在前，大地方在后）"}, "16": {"w": "Finland", "pos": "noun", "posL": "Proper Noun (Place) · 专有名词（国名）", "ipa": "/ˈfɪnlənd/", "mean": "芬兰（赫尔辛基所在的国家）", "se": "同位语", "lk": [[15, "object of a preposition · 介词宾语"]], "ch": "Helsinki, Finland 芬兰赫尔辛基（小地方在前，大地方在后）"}, "17": {"w": "Now", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/naʊ/", "mean": "现在", "se": "时间状语", "lk": [[19, "predicative · 表语"]]}, "18": {"w": "it’s", "pos": "pron", "posL": "Pronoun + be · It is 的缩写", "ipa": "/ɪts/", "mean": "（时间）是", "se": "主语＋系动词", "lk": [[19, "predicative · 表语"]], "ch": "It’s + 月份 / 时间（it 指时间）", "wb": "it is → it’s"}, "19": {"w": "December", "pos": "noun", "posL": "Proper Noun (Month) · 专有名词（月份，首字母大写）", "ipa": "/dɪˈsembə/", "mean": "十二月", "se": "表语", "lk": [[18, "subject + linking verb · 主语＋系动词"]]}, "20": {"w": "Every", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/ˈevri/", "mean": "每一个", "se": "限定词", "lk": [[21, "time adverbial · 时间状语"], [24, "predicate · 谓语", "get up", "谓语"]], "ch": "every Tuesday 每个星期二（不加 on）"}, "21": {"w": "Tuesday", "pos": "noun", "posL": "Proper Noun (Day) · 专有名词（星期，首字母大写）", "ipa": "/ˈtjuːzdeɪ/", "mean": "星期二", "se": "时间状语", "lk": [[20, "determiner · 限定词"], [24, "predicate · 谓语", "get up", "谓语"]], "ch": "every Tuesday 每个星期二"}, "22": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[24, "predicate · 谓语", "get up", "谓语"]]}, "23": {"w": "usually", "pos": "adv", "posL": "Adverb of Frequency · 频度副词", "ipa": "/ˈjuːʒuəli/", "mean": "通常", "se": "状语", "lk": [[24, "predicate · 谓语", "get up", "谓语"]], "wb": "usual（通常的）+ -ly → 副词；放在实义动词前"}, "24": {"w": "get", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ɡet/", "mean": "和 up 连用，表示起床", "se": "谓语", "lk": [[22, "subject · 主语"], [25, "particle · 小品词"], [27, "time adverbial · 时间状语", "at 7:40", "时间状语"]], "ch": "get up 起床"}, "25": {"w": "up", "pos": "adv", "posL": "Adverbial Particle · 副词小品词", "ipa": "/ʌp/", "mean": "起来（和 get 连用）", "se": "小品词", "lk": [[24, "predicate · 谓语"]], "ch": "get up 起床"}, "26": {"w": "at", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/æt/", "mean": "在（某个钟点）", "se": "介词", "lk": [[27, "object of a preposition · 介词宾语"], [24, "predicate · 谓语", "get up", "谓语"]], "ch": "at + 钟点：at 7:40 在 7 点 40 分"}, "27": {"w": "7:40", "pos": "num", "posL": "Numeral (Time) · 数词（钟点）", "ipa": "seven forty", "mean": "7 点 40 分", "se": "介词宾语", "lk": [[26, "preposition · 介词"]], "ch": "7:40 读作 seven forty"}, "28": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[30, "predicate · 谓语"]]}, "29": {"w": "often", "pos": "adv", "posL": "Adverb of Frequency · 频度副词", "ipa": "/ˈɒfn/", "mean": "经常", "se": "状语", "lk": [[30, "predicate · 谓语"]], "wb": "often 里的 t 一般不发音"}, "30": {"w": "listen", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/ˈlɪsn/", "mean": "听", "se": "谓语", "lk": [[28, "subject · 主语"], [31, "preposition · 介词"], [33, "object of a preposition · 介词宾语", "the news", "介词宾语"]], "ch": "listen to sth. 听……", "wb": "listen 里的 t 不发音"}, "31": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "（听）……", "se": "介词", "lk": [[30, "predicate · 谓语"], [33, "object of a preposition · 介词宾语", "the news", "介词宾语"], [35, "object of a preposition · 介词宾语"]], "ch": "listen to sth. 听……"}, "32": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "这里指收音机播的新闻节目", "se": "冠词", "lk": [[33, "object of a preposition · 介词宾语"]], "ch": "listen to the news 听新闻"}, "33": {"w": "news", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/njuːz/", "mean": "新闻", "se": "介词宾语", "lk": [[31, "preposition · 介词"], [34, "conjunction · 连词"], [35, "object of a preposition · 介词宾语"]], "ch": "listen to the news 听新闻", "wb": "news 以 s 结尾，但是不可数名词"}, "34": {"w": "or", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ɔː/", "mean": "或者（两样中的一样）", "se": "连词", "lk": [[33, "object of a preposition · 介词宾语", "the news", "介词宾语"], [35, "object of a preposition · 介词宾语"]], "ch": "A or B A 或者 B"}, "35": {"w": "music", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/ˈmjuːzɪk/", "mean": "音乐", "se": "介词宾语", "lk": [[34, "conjunction · 连词"], [33, "object of a preposition · 介词宾语", "the news", "介词宾语"]], "ch": "listen to music 听音乐"}, "36": {"w": "After", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/ˈɑːftə/", "mean": "在……之后", "se": "介词", "lk": [[37, "object of a preposition · 介词宾语"], [39, "predicate · 谓语", "walk to school", "谓语"]], "ch": "after breakfast 早饭以后"}, "37": {"w": "breakfast", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/ˈbrekfəst/", "mean": "早饭", "se": "介词宾语", "lk": [[36, "preposition · 介词"]], "ch": "have breakfast 吃早饭", "wb": "break（打破）+ fast（禁食）→ 打破一夜的空腹"}, "38": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[39, "predicate · 谓语"]]}, "39": {"w": "walk", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/wɔːk/", "mean": "走路，步行", "se": "谓语", "lk": [[38, "subject · 主语"], [41, "place adverbial · 地点状语", "to school", "地点状语"]], "ch": "walk to school 走路去上学", "wb": "walk 里的 l 不发音"}, "40": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "到，去", "se": "介词", "lk": [[41, "object of a preposition · 介词宾语"], [39, "predicate · 谓语"]], "ch": "walk to school 走路去上学"}, "41": {"w": "school", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/skuːl/", "mean": "学校", "se": "介词宾语", "lk": [[40, "preposition · 介词"]], "ch": "go to school 去上学（school 前不加 the）"}, "42": {"w": "It’s", "pos": "pron", "posL": "Pronoun + be · It is 的缩写", "ipa": "/ɪts/", "mean": "那（段路）是", "se": "主语＋系动词", "lk": [[46, "predicative · 表语", "a 10-minute walk", "表语"]], "wb": "it is → it’s"}, "43": {"w": "only", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˈəʊnli/", "mean": "只，仅仅", "se": "状语", "lk": [[46, "predicative · 表语", "a 10-minute walk", "表语"]]}, "44": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一（段）", "se": "冠词", "lk": [[46, "predicative · 表语"]]}, "45": {"w": "10-minute", "pos": "adj", "posL": "Compound Adjective · 复合形容词", "ipa": "/ˌten ˈmɪnɪt/", "mean": "10 分钟的", "se": "定语", "lk": [[46, "predicative · 表语"]], "ch": "a 10-minute walk 10 分钟的步行路程", "wb": "数词-名词单数 连成形容词：minute 不加 s"}, "46": {"w": "walk", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/wɔːk/", "mean": "步行（的路程）", "se": "表语", "lk": [[45, "attribute · 定语"], [42, "subject + linking verb · 主语＋系动词"]], "ch": "a 10-minute walk 走 10 分钟的路"}}, "p2": {"0": {"w": "My", "pos": "pron", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[1, "subject · 主语"]]}, "1": {"w": "school", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/skuːl/", "mean": "学校（这里指学校里的课）", "se": "主语", "lk": [[2, "predicate · 谓语"]], "ch": "school begins 学校开始上课"}, "2": {"w": "begins", "pos": "verb", "posL": "Verb (3rd person singular) · 动词第三人称单数", "ipa": "/bɪˈɡɪnz/", "mean": "开始（上课）", "se": "谓语", "lk": [[1, "subject · 主语", "My school", "主语"], [4, "time adverbial · 时间状语", "at 9:00", "时间状语"]], "wb": "begin + -s（主语是单数 school）"}, "3": {"w": "at", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/æt/", "mean": "在（某个钟点）", "se": "介词", "lk": [[4, "object of a preposition · 介词宾语"], [2, "predicate · 谓语"]], "ch": "at + 钟点：at 9:00 在 9 点"}, "4": {"w": "9:00", "pos": "num", "posL": "Numeral (Time) · 数词（钟点）", "ipa": "nine", "mean": "9 点（整）", "se": "介词宾语", "lk": [[3, "preposition · 介词"]], "ch": "9:00 读作 nine 或 nine o’clock"}, "5": {"w": "There", "pos": "adv", "posL": "There be · 引导词", "ipa": "/ðeə/", "mean": "（有）", "se": "引导词", "lk": [[6, "predicate · 谓语"], [8, "subject · 主语", "18 students", "主语"]], "ch": "There are + 复数名词 有……"}, "6": {"w": "are", "pos": "verb", "posL": "Verb · be 动词（复数）", "ipa": "/ɑː/", "mean": "有（there be 里的 be）", "se": "谓语", "lk": [[5, "introductory word · 引导词"], [8, "subject · 主语", "18 students", "主语"]], "ch": "There are + 复数名词 有……"}, "7": {"w": "18", "pos": "num", "posL": "Numeral · 数词", "ipa": "eighteen", "mean": "十八", "se": "定语", "lk": [[8, "subject · 主语"]]}, "8": {"w": "students", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈstjuːdnts/", "mean": "学生", "se": "主语", "lk": [[7, "attribute · 定语"], [6, "predicate · 谓语"], [11, "place adverbial · 地点状语", "in my class", "地点状语"]]}, "9": {"w": "in", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɪn/", "mean": "在……里", "se": "介词", "lk": [[11, "object of a preposition · 介词宾语", "my class", "介词宾语"], [8, "subject · 主语"]], "ch": "in my class 在我们班"}, "10": {"w": "my", "pos": "pron", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[11, "object of a preposition · 介词宾语"]]}, "11": {"w": "class", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/klɑːs/", "mean": "班级", "se": "介词宾语", "lk": [[9, "preposition · 介词"]], "ch": "in my class 在我们班"}, "12": {"w": "Each", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/iːtʃ/", "mean": "每一（节）", "se": "限定词", "lk": [[13, "subject · 主语"], [14, "linking verb · 系动词"]], "ch": "each + 单数名词 每一个"}, "13": {"w": "lesson", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈlesn/", "mean": "一节课", "se": "主语", "lk": [[12, "determiner · 限定词"], [14, "linking verb · 系动词"], [17, "predicative · 表语", "45 minutes long", "表语"]]}, "14": {"w": "is", "pos": "verb", "posL": "Linking Verb · 系动词（be）", "ipa": "/ɪz/", "mean": "是", "se": "系动词", "lk": [[13, "subject · 主语", "Each lesson", "主语"], [17, "predicative · 表语", "45 minutes long", "表语"]]}, "15": {"w": "45", "pos": "num", "posL": "Numeral · 数词", "ipa": "forty-five", "mean": "四十五", "se": "定语", "lk": [[16, "adverbial · 状语"]], "ch": "45 minutes long 45 分钟长"}, "16": {"w": "minutes", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈmɪnɪts/", "mean": "分钟", "se": "状语", "lk": [[15, "attribute · 定语"], [17, "predicative · 表语"]], "ch": "… minutes long ……分钟长"}, "17": {"w": "long", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/lɒŋ/", "mean": "（时间）长", "se": "表语", "lk": [[16, "adverbial · 状语", "45 minutes", "状语"], [14, "linking verb · 系动词"]], "ch": "数量 + long：说一段时间有多长"}, "18": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[17, "predicative · 表语"], [21, "subject · 主语"]]}, "19": {"w": "there’s", "pos": "adv", "posL": "There be · there is 的缩写", "ipa": "/ðeəz/", "mean": "有", "se": "引导词＋谓语", "lk": [[21, "subject · 主语", "a break", "主语"]], "ch": "there’s = there is", "wb": "there is → there’s"}, "20": {"w": "a", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ə/", "mean": "一（次）", "se": "冠词", "lk": [[21, "subject · 主语"]]}, "21": {"w": "break", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/breɪk/", "mean": "课间休息", "se": "主语", "lk": [[19, "introductory word + predicate · 引导词＋谓语"], [23, "time adverbial · 时间状语", "between lessons", "时间状语"]], "ch": "have a break 休息一下"}, "22": {"w": "between", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/bɪˈtwiːn/", "mean": "在（两者）之间", "se": "介词", "lk": [[23, "object of a preposition · 介词宾语"], [21, "subject · 主语"]], "ch": "between lessons 两节课之间"}, "23": {"w": "lessons", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈlesnz/", "mean": "课", "se": "介词宾语", "lk": [[22, "preposition · 介词"]], "ch": "between lessons 两节课之间"}, "24": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[25, "predicate · 谓语"]]}, "25": {"w": "have", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/hæv/", "mean": "有（课），上（课）", "se": "谓语", "lk": [[24, "subject · 主语"], [28, "object · 宾语", "one Finnish lesson", "宾语"], [33, "object · 宾语", "two home economics lessons", "宾语"]], "ch": "have a lesson 上一节课"}, "26": {"w": "one", "pos": "num", "posL": "Numeral · 数词", "ipa": "/wʌn/", "mean": "一（节）", "se": "定语", "lk": [[28, "object · 宾语"]]}, "27": {"w": "Finnish", "pos": "adj", "posL": "Adjective · 形容词（语言、国家，首字母大写）", "ipa": "/ˈfɪnɪʃ/", "mean": "芬兰语的", "se": "定语", "lk": [[28, "object · 宾语"]], "ch": "a Finnish lesson 一节芬兰语课", "wb": "Finland（芬兰）→ Finnish（芬兰的；芬兰语）"}, "28": {"w": "lesson", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈlesn/", "mean": "课", "se": "宾语", "lk": [[27, "attribute · 定语"], [25, "predicate · 谓语"]]}, "29": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "和", "se": "连词", "lk": [[28, "object · 宾语", "one Finnish lesson", "宾语"], [33, "object · 宾语", "two home economics lessons", "宾语"]]}, "30": {"w": "two", "pos": "num", "posL": "Numeral · 数词", "ipa": "/tuː/", "mean": "两（节）", "se": "定语", "lk": [[33, "object · 宾语"]]}, "31": {"w": "home", "pos": "noun", "posL": "Noun · 名词（作定语）", "ipa": "/həʊm/", "mean": "家庭的（home economics 指家政学）", "se": "定语", "lk": [[32, "attribute · 定语"]], "ch": "home economics 家政"}, "32": {"w": "economics", "pos": "noun", "posL": "Noun · 名词（作定语）", "ipa": "/ˌiːkəˈnɒmɪks/", "mean": "和 home 连用，指家政学", "se": "定语", "lk": [[31, "attribute · 定语"], [33, "object · 宾语"]], "ch": "home economics 家政"}, "33": {"w": "lessons", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈlesnz/", "mean": "课", "se": "宾语", "lk": [[32, "attribute · 定语", "home economics", "定语"], [25, "predicate · 谓语"]]}, "34": {"w": "in", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/ɪn/", "mean": "在（上午这段时间里）", "se": "介词", "lk": [[36, "object of a preposition · 介词宾语", "the morning", "介词宾语"]], "ch": "in the morning 在上午"}, "35": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "（固定搭配里的 the）", "se": "冠词", "lk": [[36, "object of a preposition · 介词宾语"]], "ch": "in the morning 在上午"}, "36": {"w": "morning", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈmɔːnɪŋ/", "mean": "上午，早上", "se": "介词宾语", "lk": [[34, "preposition · 介词"]], "ch": "in the morning 在上午"}}, "p3": {"0": {"w": "After", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/ˈɑːftə/", "mean": "在……之后", "se": "介词", "lk": [[1, "object of a preposition · 介词宾语"], [4, "predicate · 谓语", "have lunch", "谓语"]], "ch": "after that 那之后"}, "1": {"w": "that", "pos": "pron", "posL": "Demonstrative Pronoun · 指示代词", "ipa": "/ðæt/", "mean": "那（指上午的家政课）", "se": "介词宾语", "lk": [[0, "preposition · 介词"]], "ch": "after that 那之后"}, "2": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[3, "predicate · 谓语", "have lunch", "谓语"]]}, "3": {"w": "have", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/hæv/", "mean": "吃（饭）", "se": "谓语", "lk": [[2, "subject · 主语"], [4, "object · 宾语"], [6, "time adverbial · 时间状语", "at 12:00", "时间状语"]], "ch": "have lunch 吃午饭"}, "4": {"w": "lunch", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/lʌntʃ/", "mean": "午饭", "se": "宾语", "lk": [[3, "predicate · 谓语"]], "ch": "have lunch 吃午饭（lunch 前不加 a / the）"}, "5": {"w": "at", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/æt/", "mean": "在（某个钟点）", "se": "介词", "lk": [[6, "object of a preposition · 介词宾语"], [3, "predicate · 谓语", "have lunch", "谓语"]], "ch": "at + 钟点：at 12:00 在 12 点"}, "6": {"w": "12:00", "pos": "num", "posL": "Numeral (Time) · 数词（钟点）", "ipa": "twelve", "mean": "12 点（整）", "se": "介词宾语", "lk": [[5, "preposition · 介词"]], "ch": "12:00 读作 twelve 或 twelve o’clock"}, "7": {"w": "The", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ði/", "mean": "这里指下午要上的那些课", "se": "冠词", "lk": [[9, "subject · 主语"]]}, "8": {"w": "afternoon", "pos": "noun", "posL": "Noun · 名词（作定语）", "ipa": "/ˌɑːftəˈnuːn/", "mean": "下午（的）", "se": "定语", "lk": [[9, "subject · 主语"]], "ch": "the afternoon lessons 下午的课", "wb": "after（之后）+ noon（中午）→ 下午"}, "9": {"w": "lessons", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈlesnz/", "mean": "课", "se": "主语", "lk": [[8, "attribute · 定语"], [10, "predicate · 谓语"], [14, "predicate · 谓语"]]}, "10": {"w": "begin", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/bɪˈɡɪn/", "mean": "开始", "se": "谓语", "lk": [[9, "subject · 主语", "The afternoon lessons", "主语"], [12, "time adverbial · 时间状语", "at 12:30", "时间状语"]], "ch": "begin at … 在……开始"}, "11": {"w": "at", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/æt/", "mean": "在（某个钟点）", "se": "介词", "lk": [[12, "object of a preposition · 介词宾语"], [10, "predicate · 谓语"]], "ch": "at + 钟点"}, "12": {"w": "12:30", "pos": "num", "posL": "Numeral (Time) · 数词（钟点）", "ipa": "twelve thirty", "mean": "12 点 30 分", "se": "介词宾语", "lk": [[11, "preposition · 介词"]], "ch": "12:30 读作 twelve thirty"}, "13": {"w": "and", "pos": "conj", "posL": "Conjunction · 连词", "ipa": "/ənd/", "mean": "并且", "se": "连词", "lk": [[10, "predicate · 谓语"], [14, "predicate · 谓语"]]}, "14": {"w": "finish", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/ˈfɪnɪʃ/", "mean": "结束", "se": "谓语", "lk": [[9, "subject · 主语", "The afternoon lessons", "主语"], [16, "time adverbial · 时间状语", "at 2:15", "时间状语"]], "ch": "finish at … 在……结束"}, "15": {"w": "at", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/æt/", "mean": "在（某个钟点）", "se": "介词", "lk": [[16, "object of a preposition · 介词宾语"], [14, "predicate · 谓语"]], "ch": "at + 钟点"}, "16": {"w": "2:15", "pos": "num", "posL": "Numeral (Time) · 数词（钟点）", "ipa": "two fifteen", "mean": "2 点 15 分", "se": "介词宾语", "lk": [[15, "preposition · 介词"]], "ch": "2:15 读作 two fifteen"}, "17": {"w": "Then", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ðen/", "mean": "然后", "se": "时间状语", "lk": [[19, "predicate · 谓语", "go to", "谓语"]], "ch": "Then … 然后……（说下一件事）"}, "18": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[19, "predicate · 谓语"]]}, "19": {"w": "go", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/ɡəʊ/", "mean": "去", "se": "谓语", "lk": [[18, "subject · 主语"], [24, "place adverbial · 地点状语", "to my ice hockey club", "地点状语"]], "ch": "go to … 去……"}, "20": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "到，去", "se": "介词", "lk": [[24, "object of a preposition · 介词宾语", "my ice hockey club", "介词宾语"], [19, "predicate · 谓语"]], "ch": "go to … 去……"}, "21": {"w": "my", "pos": "pron", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[24, "object of a preposition · 介词宾语"]]}, "22": {"w": "ice", "pos": "noun", "posL": "Noun · 名词（作定语）", "ipa": "/aɪs/", "mean": "冰（ice hockey 指冰球运动）", "se": "定语", "lk": [[23, "attribute · 定语"]], "ch": "ice hockey 冰球"}, "23": {"w": "hockey", "pos": "noun", "posL": "Noun · 名词（作定语）", "ipa": "/ˈhɒki/", "mean": "和 ice 连用，指冰球运动", "se": "定语", "lk": [[22, "attribute · 定语"], [24, "object of a preposition · 介词宾语"]], "ch": "ice hockey 冰球"}, "24": {"w": "club", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/klʌb/", "mean": "俱乐部", "se": "介词宾语", "lk": [[23, "attribute · 定语", "ice hockey", "定语"], [20, "preposition · 介词"]], "ch": "an ice hockey club 冰球俱乐部"}, "25": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[27, "predicate · 谓语", "get home", "谓语"]]}, "26": {"w": "usually", "pos": "adv", "posL": "Adverb of Frequency · 频度副词", "ipa": "/ˈjuːʒuəli/", "mean": "通常", "se": "状语", "lk": [[27, "predicate · 谓语", "get home", "谓语"]]}, "27": {"w": "get", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/ɡet/", "mean": "到达", "se": "谓语", "lk": [[25, "subject · 主语"], [28, "place adverbial · 地点状语"], [30, "time adverbial · 时间状语", "around 4:00", "时间状语"]], "ch": "get home 到家（home 前不加 to）"}, "28": {"w": "home", "pos": "adv", "posL": "Adverb · 副词（get home 里的 home）", "ipa": "/həʊm/", "mean": "到家，回家", "se": "地点状语", "lk": [[27, "predicate · 谓语"]], "ch": "get home 到家"}, "29": {"w": "around", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əˈraʊnd/", "mean": "大约（在……前后）", "se": "介词", "lk": [[30, "object of a preposition · 介词宾语"], [27, "predicate · 谓语", "get home", "谓语"]], "ch": "around 4:00 四点左右（不一定正好）"}, "30": {"w": "4:00", "pos": "num", "posL": "Numeral (Time) · 数词（钟点）", "ipa": "four", "mean": "4 点", "se": "介词宾语", "lk": [[29, "preposition · 介词"]], "ch": "4:00 读作 four"}, "31": {"w": "It’s", "pos": "pron", "posL": "Pronoun + be · It is 的缩写", "ipa": "/ɪts/", "mean": "（天）是", "se": "主语＋系动词", "lk": [[33, "predicative · 表语"]], "ch": "It’s dark. 天黑了（it 指天色）", "wb": "it is → it’s"}, "32": {"w": "already", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ɔːlˈredi/", "mean": "已经", "se": "状语", "lk": [[33, "predicative · 表语"]], "ch": "already 已经（比想的早）"}, "33": {"w": "dark", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/dɑːk/", "mean": "黑的，暗的", "se": "表语", "lk": [[31, "subject + linking verb · 主语＋系动词"], [34, "place adverbial · 地点状语"]]}, "34": {"w": "outside", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ˌaʊtˈsaɪd/", "mean": "在外面", "se": "地点状语", "lk": [[33, "predicative · 表语"]], "wb": "out（外）+ side（边）"}}, "p4": {"0": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[2, "predicate · 谓语"]]}, "1": {"w": "often", "pos": "adv", "posL": "Adverb of Frequency · 频度副词", "ipa": "/ˈɒfn/", "mean": "经常", "se": "状语", "lk": [[2, "predicate · 谓语"]]}, "2": {"w": "have", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/hæv/", "mean": "吃（饭）", "se": "谓语", "lk": [[0, "subject · 主语"], [3, "object · 宾语"], [5, "time adverbial · 时间状语", "at 6:00", "时间状语"]], "ch": "have dinner 吃晚饭"}, "3": {"w": "dinner", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/ˈdɪnə/", "mean": "晚饭", "se": "宾语", "lk": [[2, "predicate · 谓语"]], "ch": "have dinner 吃晚饭"}, "4": {"w": "at", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/æt/", "mean": "在（某个钟点）", "se": "介词", "lk": [[5, "object of a preposition · 介词宾语"], [2, "predicate · 谓语"]], "ch": "at + 钟点：at 6:00 在 6 点"}, "5": {"w": "6:00", "pos": "num", "posL": "Numeral (Time) · 数词（钟点）", "ipa": "six", "mean": "6 点（整）", "se": "介词宾语", "lk": [[4, "preposition · 介词"]], "ch": "6:00 读作 six"}, "6": {"w": "After", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/ˈɑːftə/", "mean": "在……之后", "se": "介词", "lk": [[7, "object of a preposition · 介词宾语"], [9, "predicate · 谓语", "read", "谓语"]], "ch": "after that 那之后"}, "7": {"w": "that", "pos": "pron", "posL": "Demonstrative Pronoun · 指示代词", "ipa": "/ðæt/", "mean": "那（指晚饭）", "se": "介词宾语", "lk": [[6, "preposition · 介词"]], "ch": "after that 那之后"}, "8": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[9, "predicate · 谓语"]]}, "9": {"w": "read", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/riːd/", "mean": "读书，看书", "se": "谓语", "lk": [[8, "subject · 主语"], [12, "adverbial · 状语", "with my parents", "状语"], [15, "time adverbial · 时间状语", "for an hour", "时间状语"]], "ch": "read with sb. 和某人一起读书"}, "10": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和……一起", "se": "介词", "lk": [[12, "object of a preposition · 介词宾语", "my parents", "介词宾语"], [9, "predicate · 谓语"]]}, "11": {"w": "my", "pos": "pron", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[12, "object of a preposition · 介词宾语"]]}, "12": {"w": "parents", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈpeərənts/", "mean": "父母", "se": "介词宾语", "lk": [[10, "preposition · 介词"]]}, "13": {"w": "for", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/fə/", "mean": "（持续）……之久", "se": "介词", "lk": [[15, "object of a preposition · 介词宾语", "an hour", "介词宾语"], [9, "predicate · 谓语"]], "ch": "for + 一段时间：for an hour 一个小时（一直在读）"}, "14": {"w": "an", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ən/", "mean": "一（个）", "se": "冠词", "lk": [[15, "object of a preposition · 介词宾语"]], "wb": "hour 的 h 不发音，元音开头，所以用 an"}, "15": {"w": "hour", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈaʊə/", "mean": "小时", "se": "介词宾语", "lk": [[14, "article · 冠词"], [13, "preposition · 介词"]], "ch": "for an hour 一个小时"}, "16": {"w": "That’s", "pos": "pron", "posL": "Pronoun + be · That is 的缩写", "ipa": "/ðæts/", "mean": "那是（指和爸妈一起读书）", "se": "主语＋系动词", "lk": [[19, "predicative · 表语", "an important part", "表语"]], "wb": "that is → that’s"}, "17": {"w": "an", "pos": "det", "posL": "Indefinite Article · 不定冠词", "ipa": "/ən/", "mean": "一（个）", "se": "冠词", "lk": [[19, "predicative · 表语"]], "wb": "important 元音开头，所以用 an"}, "18": {"w": "important", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɪmˈpɔːtnt/", "mean": "重要的", "se": "定语", "lk": [[19, "predicative · 表语"]]}, "19": {"w": "part", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/pɑːt/", "mean": "部分", "se": "表语", "lk": [[18, "attribute · 定语"], [23, "attribute · 定语", "of my everyday life", "定语"]], "ch": "a part of … ……的一部分"}, "20": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……的", "se": "介词", "lk": [[23, "object of a preposition · 介词宾语", "my everyday life", "介词宾语"], [19, "predicative · 表语"]], "ch": "a part of … ……的一部分"}, "21": {"w": "my", "pos": "pron", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[23, "object of a preposition · 介词宾语"]]}, "22": {"w": "everyday", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈevrideɪ/", "mean": "日常的，每天的", "se": "定语", "lk": [[23, "object of a preposition · 介词宾语"]], "ch": "everyday life 日常生活", "wb": "every（每个）+ day（天）→ 连写成形容词"}, "23": {"w": "life", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/laɪf/", "mean": "生活", "se": "介词宾语", "lk": [[22, "attribute · 定语"], [20, "preposition · 介词"]], "ch": "everyday life 日常生活"}, "24": {"w": "Then", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ðen/", "mean": "然后", "se": "时间状语", "lk": [[26, "predicate · 谓语"]], "ch": "Then … 然后……（说下一件事）"}, "25": {"w": "I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我", "se": "主语", "lk": [[26, "predicate · 谓语"]]}, "26": {"w": "prepare", "pos": "verb", "posL": "Verb · 动词（一般现在时）", "ipa": "/prɪˈpeə/", "mean": "准备，收拾", "se": "谓语", "lk": [[25, "subject · 主语"], [28, "object · 宾语", "my schoolbag", "宾语"], [32, "purpose adverbial · 目的状语", "for the next day", "目的状语"]], "ch": "prepare sth. for … 为……准备某物"}, "27": {"w": "my", "pos": "pron", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/maɪ/", "mean": "我的", "se": "限定词", "lk": [[28, "object · 宾语"]]}, "28": {"w": "schoolbag", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈskuːlbæɡ/", "mean": "书包", "se": "宾语", "lk": [[26, "predicate · 谓语"]], "wb": "school（学校）+ bag（包）"}, "29": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "为了", "se": "介词", "lk": [[32, "object of a preposition · 介词宾语", "the next day", "介词宾语"], [26, "predicate · 谓语"]], "ch": "for the next day 为第二天"}, "30": {"w": "the", "pos": "det", "posL": "Definite Article · 定冠词", "ipa": "/ðə/", "mean": "这里特指接下来的那一天", "se": "冠词", "lk": [[32, "object of a preposition · 介词宾语"]], "ch": "the next day 第二天"}, "31": {"w": "next", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/nekst/", "mean": "下一个的", "se": "定语", "lk": [[32, "object of a preposition · 介词宾语"]], "ch": "the next day 第二天"}, "32": {"w": "day", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/deɪ/", "mean": "天", "se": "介词宾语", "lk": [[31, "attribute · 定语"], [29, "preposition · 介词"]], "ch": "the next day 第二天"}, "33": {"w": "At", "pos": "prep", "posL": "Preposition · 介词（时间）", "ipa": "/æt/", "mean": "在（某个钟点）", "se": "介词", "lk": [[34, "object of a preposition · 介词宾语"], [36, "predicative · 表语", "time", "表语"]], "ch": "at + 钟点：at 9:30 在 9 点 30 分"}, "34": {"w": "9:30", "pos": "num", "posL": "Numeral (Time) · 数词（钟点）", "ipa": "nine thirty", "mean": "9 点 30 分", "se": "介词宾语", "lk": [[33, "preposition · 介词"]], "ch": "9:30 读作 nine thirty"}, "35": {"w": "it’s", "pos": "pron", "posL": "Pronoun + be · It is 的缩写", "ipa": "/ɪts/", "mean": "是……的时候了（it’s = it is）", "se": "主语＋系动词", "lk": [[36, "predicative · 表语"]], "ch": "It’s time for sb. to do sth. 某人该做某事了", "wb": "it is → it’s"}, "36": {"w": "time", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/taɪm/", "mean": "时间，时候", "se": "表语", "lk": [[35, "subject + linking verb · 主语＋系动词"], [38, "prepositional phrase · 介词短语", "for me", "介词短语"], [42, "attribute · 定语", "to go to bed", "定语"]], "ch": "It’s time for sb. to do sth. 某人该做某事了"}, "37": {"w": "for", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/fə/", "mean": "对……来说", "se": "介词", "lk": [[38, "object of a preposition · 介词宾语"], [36, "predicative · 表语"]], "ch": "time for sb. to do sth."}, "38": {"w": "me", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/miː/", "mean": "我（宾格）", "se": "介词宾语", "lk": [[37, "preposition · 介词"]], "wb": "I（主格）→ me（宾格，放在介词后）"}, "39": {"w": "to", "pos": "phr", "posL": "Infinitive Marker · 不定式标记", "ipa": "/tə/", "mean": "引出动作 go，和动词原形构成不定式", "se": "不定式", "lk": [[40, "attribute · 定语"], [36, "predicative · 表语"]], "ch": "time to do sth. 该做某事的时候"}, "40": {"w": "go", "pos": "verb", "posL": "Verb (Infinitive) · 动词（不定式）", "ipa": "/ɡəʊ/", "mean": "去", "se": "定语", "lk": [[39, "infinitive · 不定式"], [42, "place adverbial · 地点状语", "to bed", "地点状语"]], "ch": "go to bed 上床睡觉"}, "41": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tə/", "mean": "到", "se": "介词", "lk": [[42, "object of a preposition · 介词宾语"], [40, "attribute · 定语"]], "ch": "go to bed 上床睡觉（bed 前不加 the）"}, "42": {"w": "bed", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/bed/", "mean": "床", "se": "介词宾语", "lk": [[41, "preposition · 介词"]], "ch": "go to bed 上床睡觉"}}};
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
    const ENTMAP = {"p1": {"words": {"0": {"ent": "", "focus": 4, "scene": ""}, "1": {"ent": "", "focus": 4, "scene": ""}, "2": {"ent": "", "focus": 4, "scene": ""}, "3": {"ent": "timo", "focus": 4, "scene": ""}, "4": {"ent": "timo", "focus": 4, "scene": ""}, "5": {"ent": "timo", "focus": 8, "scene": ""}, "6": {"ent": "", "focus": 8, "scene": ""}, "7": {"ent": "", "focus": 8, "scene": ""}, "8": {"ent": "", "focus": 8, "scene": ""}, "9": {"ent": "timo", "focus": 13, "scene": ""}, "10": {"ent": "timo", "focus": 13, "scene": "", "play": false}, "11": {"ent": "timo", "focus": 13, "scene": "", "ground": "parents"}, "12": {"ent": "parents", "focus": 13, "scene": ""}, "13": {"ent": "parents", "focus": 13, "scene": ""}, "14": {"ent": "family", "focus": 16, "scene": "", "ground": "city"}, "15": {"ent": "city", "focus": 16, "scene": ""}, "16": {"ent": "city", "focus": 16, "scene": ""}, "17": {"ent": "calendar", "focus": 19, "scene": ""}, "18": {"ent": "", "focus": 19, "scene": ""}, "19": {"ent": "calendar", "focus": 19, "scene": ""}, "20": {"ent": "calendar", "focus": 21, "scene": "", "play": 20}, "21": {"ent": "calendar", "focus": 21, "scene": "", "play": 20}, "22": {"ent": "timo", "focus": 27, "scene": ""}, "23": {"ent": "", "focus": 27, "scene": ""}, "24": {"ent": "timo", "focus": 27, "scene": "", "play": 24}, "25": {"ent": "timo", "focus": 27, "scene": "", "play": 24}, "26": {"ent": "timo", "focus": 27, "scene": "", "play": 24, "ground": "alarm"}, "27": {"ent": "alarm", "focus": 27, "scene": "", "play": 24}, "28": {"ent": "timo", "focus": 31, "scene": ""}, "29": {"ent": "", "focus": 31, "scene": ""}, "30": {"ent": "timo", "focus": 31, "scene": "", "play": 30}, "31": {"ent": "timo", "focus": 31, "scene": "", "ground": "radio"}, "32": {"ent": "radio", "focus": 31, "scene": "", "viz": "news"}, "33": {"ent": "radio", "focus": 31, "scene": "", "viz": "news"}, "34": {"ent": "radio", "focus": 35, "scene": "", "play": 32}, "35": {"ent": "radio", "focus": 35, "scene": "", "viz": "music"}, "36": {"ent": "timo", "focus": 37, "scene": "", "ground": "bowl"}, "37": {"ent": "bowl", "focus": 37, "scene": ""}, "38": {"ent": "timo", "focus": 41, "scene": ""}, "39": {"ent": "timo", "focus": 41, "scene": "", "play": 38}, "40": {"ent": "timo", "focus": 41, "scene": "", "ground": "school"}, "41": {"ent": "school", "focus": 41, "scene": ""}, "42": {"ent": "", "focus": 46, "scene": ""}, "43": {"ent": "", "focus": 46, "scene": ""}, "44": {"ent": "sclock", "focus": 46, "scene": ""}, "45": {"ent": "sclock", "focus": 46, "scene": "", "play": 42}, "46": {"ent": "sclock", "focus": 46, "scene": "", "play": 42}}, "pins": {"timo": "Timo", "parents": "parents", "calendar": "December", "city": "Helsinki", "bowl": "breakfast", "school": "school"}, "pick": ["timo", "parents", "calendar", "city", "bowl", "school"]}, "p2": {"words": {"0": {"ent": "classroom", "focus": 4, "scene": ""}, "1": {"ent": "classroom", "focus": 4, "scene": ""}, "2": {"ent": "clkC", "focus": 4, "scene": "", "play": 2}, "3": {"ent": "students", "focus": 4, "scene": "", "play": 2, "ground": "clkC"}, "4": {"ent": "clkC", "focus": 4, "scene": "", "play": 2}, "5": {"ent": "", "focus": 11, "scene": ""}, "6": {"ent": "", "focus": 11, "scene": ""}, "7": {"ent": "students", "focus": 11, "scene": "", "play": 5}, "8": {"ent": "students", "focus": 11, "scene": "", "play": 5}, "9": {"ent": "students", "focus": 11, "scene": ""}, "10": {"ent": "students", "focus": 11, "scene": ""}, "11": {"ent": "students", "focus": 11, "scene": ""}, "12": {"ent": "students", "focus": 17, "scene": ""}, "13": {"ent": "students", "focus": 17, "scene": ""}, "14": {"ent": "", "focus": 17, "scene": ""}, "15": {"ent": "clkC", "focus": 17, "scene": "", "play": 12}, "16": {"ent": "clkC", "focus": 17, "scene": "", "play": 12}, "17": {"ent": "clkC", "focus": 17, "scene": "", "play": 12}, "18": {"ent": "", "focus": 20, "scene": ""}, "19": {"ent": "", "focus": 20, "scene": ""}, "20": {"ent": "students", "focus": 20, "scene": ""}, "21": {"ent": "students", "focus": 20, "scene": "", "play": 18}, "22": {"ent": "students", "focus": 20, "scene": "", "play": 18, "ground": "seats"}, "23": {"ent": "classroom", "focus": 23, "scene": ""}, "24": {"ent": "timo", "focus": 27, "scene": ""}, "25": {"ent": "board", "focus": 27, "scene": "", "play": false}, "26": {"ent": "board", "focus": 27, "scene": ""}, "27": {"ent": "board", "focus": 27, "scene": "", "play": 26}, "28": {"ent": "board", "focus": 26, "scene": "", "play": 26}, "29": {"ent": "", "focus": 33, "scene": ""}, "30": {"ent": "cookroom", "focus": 33, "scene": ""}, "31": {"ent": "cookroom", "focus": 33, "scene": "", "play": 29}, "32": {"ent": "cookroom", "focus": 33, "scene": "", "play": 29}, "33": {"ent": "cookroom", "focus": 33, "scene": "", "play": 29}, "34": {"ent": "cooking", "focus": 36, "scene": "", "ground": "sun"}, "35": {"ent": "sun", "focus": 36, "scene": ""}, "36": {"ent": "sun", "focus": 36, "scene": ""}}, "pins": {"timo": "I", "students": "students"}, "pick": ["timo", "students"]}, "p3": {"words": {"0": {"ent": "lunch", "focus": 1, "scene": "", "ground": "buns", "play": 0}, "1": {"ent": "buns", "focus": 0, "scene": ""}, "2": {"ent": "timo", "focus": 6, "scene": ""}, "3": {"ent": "lunch", "focus": 6, "scene": "", "play": 2}, "4": {"ent": "lunch", "focus": 6, "scene": "", "play": 2}, "5": {"ent": "lunch", "focus": 6, "scene": "", "play": 2, "ground": "clkN"}, "6": {"ent": "clkN", "focus": 6, "scene": "", "play": 2}, "7": {"ent": "", "focus": 11, "scene": ""}, "8": {"ent": "", "focus": 11, "scene": ""}, "9": {"ent": "", "focus": 11, "scene": ""}, "10": {"ent": "clkN", "focus": 11, "scene": "", "play": 10}, "11": {"ent": "timo", "focus": 11, "scene": "", "play": 10, "ground": "clkN"}, "12": {"ent": "clkN", "focus": 11, "scene": "", "play": 10}, "13": {"ent": "", "focus": 16, "scene": ""}, "14": {"ent": "clkN", "focus": 16, "scene": "", "play": 13}, "15": {"ent": "clkN", "focus": 16, "scene": "", "play": 13}, "16": {"ent": "clkN", "focus": 16, "scene": "", "play": 13}, "17": {"ent": "rink", "focus": 24, "scene": ""}, "18": {"ent": "timo", "focus": 24, "scene": ""}, "19": {"ent": "timo", "focus": 24, "scene": "", "play": 17}, "20": {"ent": "timo", "focus": 24, "scene": "", "play": 17, "ground": "rink"}, "21": {"ent": "rink", "focus": 24, "scene": ""}, "22": {"ent": "rink", "focus": 24, "scene": ""}, "23": {"ent": "rink", "focus": 24, "scene": ""}, "24": {"ent": "rink", "focus": 24, "scene": ""}, "25": {"ent": "timo", "focus": 30, "scene": ""}, "26": {"ent": "", "focus": 30, "scene": ""}, "27": {"ent": "timo", "focus": 28, "scene": "", "play": 25}, "28": {"ent": "houseDoor", "focus": 30, "scene": "", "play": 25}, "29": {"ent": "timo", "focus": 30, "scene": "", "play": 27, "ground": "clkK"}, "30": {"ent": "clkK", "focus": 30, "scene": "", "play": 27}, "31": {"ent": "", "focus": 34, "scene": ""}, "32": {"ent": "outdoors", "focus": 34, "scene": ""}, "33": {"ent": "outdoors", "focus": 34, "scene": ""}, "34": {"ent": "outdoors", "focus": 34, "scene": ""}}, "pins": {"timo": "I", "lunch": "lunch", "rink": "club", "houseDoor": "home"}, "pick": ["timo", "lunch", "rink", "houseDoor"]}, "p4": {"words": {"0": {"ent": "timo", "focus": 5, "scene": ""}, "1": {"ent": "", "focus": 5, "scene": ""}, "2": {"ent": "dinner", "focus": 5, "scene": "", "play": 0}, "3": {"ent": "dinner", "focus": 5, "scene": ""}, "4": {"ent": "dinner", "focus": 5, "scene": "", "play": 2, "ground": "clkK"}, "5": {"ent": "clkK", "focus": 5, "scene": "", "play": 2}, "6": {"ent": "reading", "focus": 9, "scene": "", "play": 6, "ground": "emptyPlate"}, "7": {"ent": "emptyPlate", "focus": 7, "scene": ""}, "8": {"ent": "timo", "focus": 12, "scene": ""}, "9": {"ent": "reading", "focus": 12, "scene": "", "play": 8}, "10": {"ent": "timo", "focus": 12, "scene": "", "ground": "parents"}, "11": {"ent": "parents", "focus": 12, "scene": ""}, "12": {"ent": "parents", "focus": 12, "scene": ""}, "13": {"ent": "reading", "focus": 15, "scene": "", "play": 13, "ground": "clkK"}, "14": {"ent": "clkK", "focus": 15, "scene": "", "play": 13}, "15": {"ent": "clkK", "focus": 15, "scene": "", "play": 13}, "16": {"ent": "reading", "focus": 23, "scene": ""}, "17": {"ent": "", "focus": 23, "scene": ""}, "18": {"ent": "reading", "focus": 23, "scene": ""}, "19": {"ent": "reading", "focus": 23, "scene": ""}, "20": {"ent": "", "focus": 23, "scene": ""}, "21": {"ent": "", "focus": 23, "scene": ""}, "22": {"ent": "", "focus": 23, "scene": ""}, "23": {"ent": "", "focus": 23, "scene": ""}, "24": {"ent": "timo", "focus": 28, "scene": ""}, "25": {"ent": "timo", "focus": 28, "scene": ""}, "26": {"ent": "bag", "focus": 28, "scene": "", "play": 24}, "27": {"ent": "bag", "focus": 28, "scene": ""}, "28": {"ent": "bag", "focus": 28, "scene": ""}, "29": {"ent": "bag", "focus": 32, "scene": ""}, "30": {"ent": "", "focus": 32, "scene": ""}, "31": {"ent": "", "focus": 32, "scene": ""}, "32": {"ent": "", "focus": 32, "scene": ""}, "33": {"ent": "timo", "focus": 34, "scene": "", "play": 33, "ground": "clkK"}, "34": {"ent": "clkK", "focus": 34, "scene": "", "play": 33}, "35": {"ent": "", "focus": 42, "scene": ""}, "36": {"ent": "clkK", "focus": 34, "scene": ""}, "37": {"ent": "timo", "focus": 42, "scene": ""}, "38": {"ent": "timo", "focus": 42, "scene": ""}, "39": {"ent": "", "focus": 42, "scene": ""}, "40": {"ent": "timo", "focus": 42, "scene": "", "play": 33}, "41": {"ent": "timo", "focus": 42, "scene": "", "ground": "bed"}, "42": {"ent": "bed", "focus": 42, "scene": ""}}, "pins": {"timo": "I", "parents": "parents", "bag": "schoolbag", "bed": "bed"}, "pick": ["timo", "parents", "bag", "bed"]}};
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
    const CARDS = {"p1": {"name": {"pos": "noun", "role": "我的名字", "scene": "", "links": []}, "is": {"pos": "verb", "role": "是", "scene": "", "links": []}, "timo": {"pos": "noun", "role": "Timo Halla（人名）", "scene": "", "links": []}, "im": {"pos": "phr", "role": "我是（I am）", "scene": "", "links": []}, "age": {"pos": "phr", "role": "13 岁", "scene": "", "links": []}, "i1": {"pos": "pron", "role": "我（Timo）", "scene": "", "links": []}, "live": {"pos": "verb", "role": "和……住在一起", "scene": "", "links": []}, "parents": {"pos": "noun", "role": "我的父母", "scene": "", "links": []}, "in": {"pos": "prep", "role": "在（城市里）", "scene": "", "links": []}, "helsinki": {"pos": "noun", "role": "芬兰赫尔辛基", "scene": "", "links": []}, "now": {"pos": "adv", "role": "现在", "scene": "", "links": []}, "its": {"pos": "phr", "role": "是（it is）", "scene": "", "links": []}, "december": {"pos": "noun", "role": "十二月", "scene": "", "links": []}, "tuesday": {"pos": "phr", "role": "每个星期二", "scene": "", "links": []}, "i2": {"pos": "pron", "role": "我", "scene": "", "links": []}, "usually": {"pos": "adv", "role": "通常", "scene": "", "links": []}, "getup": {"pos": "verb", "role": "起床", "scene": "", "links": []}, "at740": {"pos": "phr", "role": "在 7 点 40 分", "scene": "", "links": []}, "i3": {"pos": "pron", "role": "我", "scene": "", "links": []}, "often": {"pos": "adv", "role": "经常", "scene": "", "links": []}, "listen": {"pos": "verb", "role": "听", "scene": "", "links": []}, "news": {"pos": "noun", "role": "新闻", "scene": "", "links": []}, "or": {"pos": "conj", "role": "或者", "scene": "", "links": []}, "music": {"pos": "noun", "role": "音乐", "scene": "", "links": []}, "after": {"pos": "phr", "role": "早饭以后", "scene": "", "links": []}, "i4": {"pos": "pron", "role": "我", "scene": "", "links": []}, "walk": {"pos": "phr", "role": "走路去上学", "scene": "", "links": []}, "its2": {"pos": "phr", "role": "那是（it is）", "scene": "", "links": []}, "only": {"pos": "adv", "role": "只，仅仅", "scene": "", "links": []}, "walk10": {"pos": "noun", "role": "10 分钟的步行路程", "scene": "", "links": []}}, "p2": {"school": {"pos": "noun", "role": "我的学校", "scene": "", "links": []}, "begins": {"pos": "verb", "role": "开始（上课）", "scene": "", "links": []}, "at900": {"pos": "phr", "role": "在 9 点", "scene": "", "links": []}, "thereare": {"pos": "phr", "role": "有（there be）", "scene": "", "links": []}, "students": {"pos": "noun", "role": "18 名学生", "scene": "", "links": []}, "inclass": {"pos": "phr", "role": "在我们班", "scene": "", "links": []}, "each": {"pos": "noun", "role": "每节课", "scene": "", "links": []}, "is": {"pos": "verb", "role": "是", "scene": "", "links": []}, "long": {"pos": "phr", "role": "45 分钟长", "scene": "", "links": []}, "and": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "theres": {"pos": "phr", "role": "有（there is）", "scene": "", "links": []}, "break": {"pos": "noun", "role": "课间休息", "scene": "", "links": []}, "between": {"pos": "phr", "role": "在两节课之间", "scene": "", "links": []}, "i": {"pos": "pron", "role": "我", "scene": "", "links": []}, "have": {"pos": "verb", "role": "有（课）", "scene": "", "links": []}, "finnish": {"pos": "noun", "role": "一节芬兰语课", "scene": "", "links": []}, "and2": {"pos": "conj", "role": "和", "scene": "", "links": []}, "homeec": {"pos": "noun", "role": "两节家政课", "scene": "", "links": []}, "morning": {"pos": "phr", "role": "在上午", "scene": "", "links": []}}, "p3": {"after": {"pos": "phr", "role": "那之后", "scene": "", "links": []}, "i1": {"pos": "pron", "role": "我", "scene": "", "links": []}, "lunch": {"pos": "phr", "role": "吃午饭", "scene": "", "links": []}, "at12": {"pos": "phr", "role": "在 12 点", "scene": "", "links": []}, "afternoon": {"pos": "noun", "role": "下午的课", "scene": "", "links": []}, "begin": {"pos": "verb", "role": "开始", "scene": "", "links": []}, "at1230": {"pos": "phr", "role": "在 12 点 30 分", "scene": "", "links": []}, "and": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "finish": {"pos": "verb", "role": "结束", "scene": "", "links": []}, "at215": {"pos": "phr", "role": "在 2 点 15 分", "scene": "", "links": []}, "then": {"pos": "adv", "role": "然后", "scene": "", "links": []}, "i2": {"pos": "pron", "role": "我", "scene": "", "links": []}, "goto": {"pos": "verb", "role": "去", "scene": "", "links": []}, "club": {"pos": "noun", "role": "我的冰球俱乐部", "scene": "", "links": []}, "i3": {"pos": "pron", "role": "我", "scene": "", "links": []}, "usually": {"pos": "adv", "role": "通常", "scene": "", "links": []}, "gethome": {"pos": "phr", "role": "到家", "scene": "", "links": []}, "around": {"pos": "phr", "role": "大约 4 点", "scene": "", "links": []}, "its": {"pos": "phr", "role": "（天）是（it is）", "scene": "", "links": []}, "already": {"pos": "adv", "role": "已经", "scene": "", "links": []}, "dark": {"pos": "adj", "role": "黑的，暗的", "scene": "", "links": []}, "outside": {"pos": "adv", "role": "在外面", "scene": "", "links": []}}, "p4": {"i1": {"pos": "pron", "role": "我", "scene": "", "links": []}, "often": {"pos": "adv", "role": "经常", "scene": "", "links": []}, "dinner": {"pos": "phr", "role": "吃晚饭", "scene": "", "links": []}, "at6": {"pos": "phr", "role": "在 6 点", "scene": "", "links": []}, "after": {"pos": "phr", "role": "那之后", "scene": "", "links": []}, "i2": {"pos": "pron", "role": "我", "scene": "", "links": []}, "read": {"pos": "verb", "role": "和……一起读书", "scene": "", "links": []}, "parents": {"pos": "noun", "role": "我的父母", "scene": "", "links": []}, "hour": {"pos": "phr", "role": "一个小时（持续多久）", "scene": "", "links": []}, "thats": {"pos": "phr", "role": "那是（that is）", "scene": "", "links": []}, "part": {"pos": "noun", "role": "重要的一部分", "scene": "", "links": []}, "of": {"pos": "phr", "role": "我日常生活的", "scene": "", "links": []}, "then": {"pos": "adv", "role": "然后", "scene": "", "links": []}, "i3": {"pos": "pron", "role": "我", "scene": "", "links": []}, "prepare": {"pos": "verb", "role": "准备，收拾", "scene": "", "links": []}, "bag": {"pos": "noun", "role": "我的书包", "scene": "", "links": []}, "next": {"pos": "phr", "role": "为第二天", "scene": "", "links": []}, "at930": {"pos": "phr", "role": "在 9 点 30 分", "scene": "", "links": []}, "time": {"pos": "phr", "role": "是我该……的时候了", "scene": "", "links": []}, "bed": {"pos": "phr", "role": "去睡觉", "scene": "", "links": []}}};          // 词卡（这一课）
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
    const EXMORE = [{"type": "match", "no": "1c", "q": "Read again and complete the timetable with Timo’s activities.", "zh": "再读一遍，把时间和 Timo 那时做的事连起来。", "pairs": [["7:40 a.m.", "get up", "p1"], ["9:00 a.m.", "school begins", "p2"], ["12:00 p.m.", "have lunch", "p3"], ["12:30 p.m.", "the afternoon lessons begin", "p3"], ["2:15 p.m.", "the afternoon lessons finish", "p3"], ["after school", "go to his ice hockey club", "p3"], ["4:00 p.m.", "get home", "p3"], ["6:00 p.m.", "have dinner", "p4"], ["after dinner", "read with his parents for an hour", "p4"], ["9:30 p.m.", "go to bed", "p4"]]}, {"type": "cloze", "no": "1d", "q": "Read again and answer the questions.", "zh": "再读一遍，用课文里的词把答句补完整。", "items": [["What lessons does Timo have every Tuesday morning? — One ___ lesson and two home economics lessons.", "Finnish", "p2"], ["How long is each lesson at his school? — Each lesson is ___ minutes long.", "45", "p2"], ["What club does Timo go to? — He goes to his ___ club.", "ice hockey", "p3"], ["How does he make good use of his time? — After dinner, he reads with his parents for ___.", "an hour", "p4"]], "extra": ["10", "music"]}];          // <<EXMORE>>
    const EXNO = {"tf": "1d", "notes": ["Morning at home", "Lessons in the morning", "Lunch, hockey and home", "Evening at home"]};          // <<EXNO>>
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
