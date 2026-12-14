// How One Girl Saved Many Lives（一个女孩救了许多人） · 用通用阅读引擎生成（tools/reading/make_lesson.py），场景和数据在 tools/reading/lessons/u5tsunami/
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

const AUD = '/audio/yingyu-8x/u5tsunami/local/';
const audioUrl = (name) => fileUrl(AUD + name);
const LESSON = {"id": "u5tsunami", "short": "How One Girl Saved Many Lives", "sub": "Tilly Smith and the 2004 tsunami · Unit 5 Section B", "ex": "课本 1c、1d · 读后练习"};          // <<LESSON>>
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
  p1: {"no": 1, "sent": [[0, 18], [19, 26], [27, 40], [41, 55], [56, 65], [66, 78]], "chunks": [[0, 1, 2, 3], [4, 5], [6, 7, 8, 9], [10, 11, 12], [13, 14, 15], [16, 17, 18], [19], [20, 21], [22, 23, 24], [25, 26], [27, 28], [29, 30], [31, 32, 33], [34, 35], [36, 37], [38, 39, 40], [41], [42, 43], [44, 45], [46, 47, 48], [49, 50, 51], [52, 53], [54, 55], [56, 57, 58], [59, 60], [61, 62, 63, 64, 65], [66], [67, 68], [69, 70, 71], [72, 73, 74], [75, 76, 77, 78]], "refs": {"bal": [[4, 5], [6, 7, 8, 9], [43], [52], [67]], "folk": [[11, 12], [19], [27, 28], [35], [49, 50, 51]], "chopin": [[32, 33], [56, 57, 58], [64, 65], [70, 71]]}, "note": {"on": ["On", "/ɒn/", "prep.", "在（某一天）"], "date": ["26 December 2004", "/ðə ˌtwenti ˈsɪksθ əv dɪˈsembə tuː ˈθaʊznd ənd fɔː/", "n.", "2004 年 12 月 26 日"], "tilly": ["Tilly Smith", "/ˈtɪli smɪθ/", "n.", "蒂莉·史密斯（人名）"], "girl": ["a 10-year-old English schoolgirl", "/ə ˈten jɪər əʊld ˈɪŋɡlɪʃ ˈskuːlɡɜːl/", "n.", "一个 10 岁的英国女学生"], "and": ["and", "/ænd/", "conj.", "和"], "family": ["her family", "/hɜː ˈfæməli/", "n.", "她的家人"], "holiday": ["were on holiday", "/wɜːr ɒn ˈhɒlədeɪ/", "phr.", "在度假"], "in": ["in", "/ɪn/", "prep.", "在（某地）"], "phuket": ["Phuket, Thailand", "/puːˈket ˈtaɪlænd/", "n.", "泰国普吉岛"], "everyone": ["Everyone", "/ˈevriwʌn/", "pron.", "每个人"], "enjoying": ["was enjoying", "/wəz ɪnˈdʒɔɪɪŋ/", "v.", "正在享受（过去进行时）"], "weather": ["the beautiful weather", "/ðə ˈbjuːtɪfl ˈweðə/", "n.", "美好的天气"], "morning": ["that morning", "/ðæt ˈmɔːnɪŋ/", "phr.", "那天早上"], "some1": ["Some people", "/sʌm ˈpiːpl/", "n.", "一些人"], "swimming": ["were swimming", "/wə ˈswɪmɪŋ/", "v.", "正在游泳（过去进行时）"], "insea": ["in the sea", "/ɪn ðə siː/", "phr.", "在海里"], "and2": ["and", "/ænd/", "conj.", "而"], "some2": ["some", "/sʌm/", "pron.", "一些人"], "relaxing": ["were relaxing", "/wə rɪˈlæksɪŋ/", "v.", "正在放松（过去进行时）"], "onbeach": ["on the beach", "/ɒn ðə biːtʃ/", "phr.", "在沙滩上"], "but": ["But", "/bʌt/", "conj.", "但是"], "while": ["while", "/waɪl/", "conj.", "当……的时候（引出一直在进行的事）"], "tilly2": ["Tilly", "/ˈtɪli/", "n.", "蒂莉"], "walking": ["was walking", "/wəz ˈwɔːkɪŋ/", "v.", "正在走（过去进行时）"], "along": ["along the beach", "/əˈlɒŋ ðə biːtʃ/", "phr.", "沿着沙滩"], "with": ["with her family", "/wɪð hɜː ˈfæməli/", "phr.", "和她的家人一起"], "she": ["she", "/ʃiː/", "pron.", "她（蒂莉）"], "noticed": ["noticed", "/ˈnəʊtɪst/", "v.", "注意到（notice 的过去式）"], "strange": ["something strange", "/ˈsʌmθɪŋ streɪndʒ/", "n.", "奇怪的事情"], "froth": ["Thick white froth", "/θɪk waɪt frɒθ/", "n.", "厚厚的白色泡沫"], "forming": ["was forming", "/wəz ˈfɔːmɪŋ/", "v.", "正在形成（过去进行时）"], "ontop": ["on top of the waves", "/ɒn tɒp əv ðə weɪvz/", "phr.", "在海浪顶上"], "next": ["Next", "/nekst/", "adv.", "接着"], "she2": ["she", "/ʃiː/", "pron.", "她（蒂莉）"], "saw": ["saw", "/sɔː/", "v.", "看见（see 的过去式）"], "that": ["that", "/ðæt/", "conj.", "（引出看见的内容）"], "waves": ["the waves", "/ðə weɪvz/", "n.", "海浪"], "comingin": ["were coming in", "/wə ˈkʌmɪŋ ɪn/", "v.", "正在往岸上涌（过去进行时）"], "instead": ["instead of going out", "/ɪnˈsted əv ˈɡəʊɪŋ aʊt/", "phr.", "而不是往外退"]}, "noteOf": {"0": "on", "1": "date", "2": "date", "3": "date", "4": "tilly", "5": "tilly", "6": "girl", "7": "girl", "8": "girl", "9": "girl", "10": "and", "11": "family", "12": "family", "13": "holiday", "14": "holiday", "15": "holiday", "16": "in", "17": "phuket", "18": "phuket", "19": "everyone", "20": "enjoying", "21": "enjoying", "22": "weather", "23": "weather", "24": "weather", "25": "morning", "26": "morning", "27": "some1", "28": "some1", "29": "swimming", "30": "swimming", "31": "insea", "32": "insea", "33": "insea", "34": "and2", "35": "some2", "36": "relaxing", "37": "relaxing", "38": "onbeach", "39": "onbeach", "40": "onbeach", "41": "but", "42": "while", "43": "tilly2", "44": "walking", "45": "walking", "46": "along", "47": "along", "48": "along", "49": "with", "50": "with", "51": "with", "52": "she", "53": "noticed", "54": "strange", "55": "strange", "56": "froth", "57": "froth", "58": "froth", "59": "forming", "60": "forming", "61": "ontop", "62": "ontop", "63": "ontop", "64": "ontop", "65": "ontop", "66": "next", "67": "she2", "68": "saw", "69": "that", "70": "waves", "71": "waves", "72": "comingin", "73": "comingin", "74": "comingin", "75": "instead", "76": "instead", "77": "instead", "78": "instead"}, "anat": {"3": [{"id": "but", "parts": [["But", "ink"]], "kind": "trunk", "g": "但是", "gl": "连词（和上一句转折）", "ps": [41]}, {"id": "she", "parts": [["she", "bal"]], "kind": "trunk", "ref": "bal", "g": "她", "gl": "主语", "ps": [52]}, {"id": "noticed", "parts": [["noticed", "ink"]], "kind": "trunk", "g": "注意到", "gl": "谓语（一般过去时：切进来的一下）", "ps": [53]}, {"id": "strange", "parts": [["something strange.", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "奇怪的事情", "gl": "宾语（形容词放在 something 后面）", "ps": [54, 55]}, {"id": "while", "parts": [["while Tilly was walking along the beach with her family,", "bal"]], "kind": "mod", "head": "noticed", "ref": "bal", "q": "When? 什么时候？", "g": "正当蒂莉和家人沿着沙滩走的时候", "gl": "时间状语从句（while + 过去进行时：一直在进行的背景）", "ps": [42, 43, 44, 45, 46, 47, 48, 49, 50, 51]}]}, "marks": [[], [], [], [], [], []], "actors": {"bal": ["tilly", [4, 5], "Tilly Smith"], "folk": ["family", [11, 12], "her family"], "chopin": ["froth", [56, 57, 58], "Thick white froth"]}, "routes": {"folk": {"29": "were swimming", "30": "were swimming", "36": "were relaxing", "37": "were relaxing"}, "bal": {"53": "noticed something strange", "54": "noticed something strange", "55": "noticed something strange"}, "chopin": {"56": "Thick white froth", "57": "Thick white froth", "58": "Thick white froth", "59": "Thick white froth", "60": "Thick white froth", "72": "coming in", "73": "coming in", "74": "coming in"}}, "key": "p1", "words": [{"w": "On", "b": [189, 585, 234, 629], "pg": 54, "s": 0.0, "e": 0.7}, {"w": "26", "b": [245, 585, 281, 629], "pg": 54, "s": 0.7, "e": 1.14}, {"w": "December", "b": [291, 585, 438, 629], "pg": 54, "s": 1.14, "e": 1.62}, {"w": "2004,", "b": [448, 585, 528, 629], "pg": 54, "s": 2.52, "e": 3.42}, {"w": "Tilly", "b": [539, 585, 607, 629], "pg": 54, "s": 3.42, "e": 3.6}, {"w": "Smith,", "b": [617, 585, 712, 629], "pg": 54, "s": 3.6, "e": 3.98}, {"w": "a", "b": [722, 585, 737, 629], "pg": 54, "s": 4.26, "e": 4.42}, {"w": "10-year-old", "b": [748, 585, 911, 629], "pg": 54, "s": 4.74, "e": 5.06}, {"w": "English", "b": [922, 585, 1029, 629], "pg": 54, "s": 5.06, "e": 5.38}, {"w": "schoolgirl,", "b": [1040, 585, 1190, 629], "pg": 54, "s": 5.38, "e": 5.94}, {"w": "and", "b": [1201, 585, 1253, 629], "pg": 54, "s": 5.94, "e": 6.16}, {"w": "her", "b": [189, 629, 235, 673], "pg": 54, "s": 6.16, "e": 6.3}, {"w": "family", "b": [245, 629, 331, 673], "pg": 54, "s": 6.3, "e": 6.68}, {"w": "were", "b": [341, 629, 407, 673], "pg": 54, "s": 6.68, "e": 6.88}, {"w": "on", "b": [417, 629, 453, 673], "pg": 54, "s": 6.88, "e": 7.04}, {"w": "holiday", "b": [463, 629, 566, 673], "pg": 54, "s": 7.04, "e": 7.44}, {"w": "in", "b": [576, 629, 603, 673], "pg": 54, "s": 7.44, "e": 7.7}, {"w": "Phuket,", "b": [613, 629, 721, 673], "pg": 54, "s": 7.7, "e": 8.16}, {"w": "Thailand.", "b": [730, 629, 865, 673], "pg": 54, "s": 8.32, "e": 8.64}, {"w": "Everyone", "b": [875, 629, 1006, 673], "pg": 54, "s": 9.24, "e": 9.76}, {"w": "was", "b": [1016, 629, 1068, 673], "pg": 54, "s": 9.76, "e": 10.02}, {"w": "enjoying", "b": [1077, 629, 1198, 673], "pg": 54, "s": 10.02, "e": 10.44}, {"w": "the", "b": [1208, 629, 1253, 673], "pg": 54, "s": 10.44, "e": 10.62}, {"w": "beautiful", "b": [189, 674, 317, 718], "pg": 54, "s": 10.62, "e": 11.0}, {"w": "weather", "b": [329, 674, 442, 718], "pg": 54, "s": 11.0, "e": 11.34}, {"w": "that", "b": [453, 674, 510, 718], "pg": 54, "s": 11.34, "e": 11.62}, {"w": "morning.", "b": [521, 674, 653, 718], "pg": 54, "s": 11.62, "e": 11.96}, {"w": "Some", "b": [664, 674, 745, 718], "pg": 54, "s": 12.34, "e": 12.86}, {"w": "people", "b": [756, 674, 852, 718], "pg": 54, "s": 12.86, "e": 13.14}, {"w": "were", "b": [863, 674, 931, 718], "pg": 54, "s": 13.14, "e": 13.3}, {"w": "swimming", "b": [942, 674, 1091, 718], "pg": 54, "s": 13.3, "e": 13.66}, {"w": "in", "b": [1102, 674, 1130, 718], "pg": 54, "s": 13.66, "e": 13.88}, {"w": "the", "b": [1142, 674, 1188, 718], "pg": 54, "s": 13.88, "e": 13.96}, {"w": "sea,", "b": [1199, 674, 1253, 718], "pg": 54, "s": 13.96, "e": 14.28}, {"w": "and", "b": [189, 718, 241, 762], "pg": 54, "s": 14.44, "e": 14.66}, {"w": "some", "b": [250, 718, 323, 762], "pg": 54, "s": 14.66, "e": 14.84}, {"w": "were", "b": [333, 718, 399, 762], "pg": 54, "s": 14.84, "e": 15.0}, {"w": "relaxing", "b": [408, 718, 519, 762], "pg": 54, "s": 15.0, "e": 15.48}, {"w": "on", "b": [528, 718, 564, 762], "pg": 54, "s": 15.48, "e": 15.68}, {"w": "the", "b": [573, 718, 618, 762], "pg": 54, "s": 15.68, "e": 15.78}, {"w": "beach.", "b": [628, 718, 717, 762], "pg": 54, "s": 15.78, "e": 16.1}, {"w": "But", "b": [726, 718, 776, 762], "pg": 54, "s": 16.34, "e": 16.86}, {"w": "while", "b": [785, 718, 861, 762], "pg": 54, "s": 16.86, "e": 17.04}, {"w": "Tilly", "b": [871, 718, 936, 762], "pg": 54, "s": 17.04, "e": 17.36}, {"w": "was", "b": [945, 718, 997, 762], "pg": 54, "s": 17.36, "e": 17.56}, {"w": "walking", "b": [1006, 718, 1114, 762], "pg": 54, "s": 17.56, "e": 17.94}, {"w": "along", "b": [1123, 718, 1199, 762], "pg": 54, "s": 17.94, "e": 18.22}, {"w": "the", "b": [1208, 718, 1253, 762], "pg": 54, "s": 18.22, "e": 18.4}, {"w": "beach", "b": [189, 763, 270, 807], "pg": 54, "s": 18.4, "e": 18.6}, {"w": "with", "b": [279, 763, 342, 807], "pg": 54, "s": 18.6, "e": 18.74}, {"w": "her", "b": [350, 763, 396, 807], "pg": 54, "s": 18.74, "e": 18.88}, {"w": "family,", "b": [405, 763, 498, 807], "pg": 54, "s": 18.88, "e": 19.3}, {"w": "she", "b": [506, 763, 553, 807], "pg": 54, "s": 19.62, "e": 19.88}, {"w": "noticed", "b": [562, 763, 667, 807], "pg": 54, "s": 19.88, "e": 20.16}, {"w": "something", "b": [675, 763, 821, 807], "pg": 54, "s": 20.16, "e": 20.5}, {"w": "strange.", "b": [830, 763, 937, 807], "pg": 54, "s": 20.5, "e": 21.06}, {"w": "Thick", "b": [946, 763, 1028, 807], "pg": 54, "s": 21.5, "e": 22.02}, {"w": "white", "b": [1037, 763, 1115, 807], "pg": 54, "s": 22.02, "e": 22.22}, {"w": "froth", "b": [1123, 763, 1193, 807], "pg": 54, "s": 22.22, "e": 22.68}, {"w": "was", "b": [1202, 763, 1253, 807], "pg": 54, "s": 22.68, "e": 22.88}, {"w": "forming", "b": [189, 807, 302, 851], "pg": 54, "s": 22.88, "e": 23.22}, {"w": "on", "b": [312, 807, 349, 851], "pg": 54, "s": 23.22, "e": 23.38}, {"w": "top", "b": [359, 807, 406, 851], "pg": 54, "s": 23.38, "e": 23.56}, {"w": "of", "b": [417, 807, 445, 851], "pg": 54, "s": 23.56, "e": 23.72}, {"w": "the", "b": [456, 807, 501, 851], "pg": 54, "s": 23.72, "e": 23.8}, {"w": "waves.", "b": [512, 807, 602, 851], "pg": 54, "s": 23.8, "e": 24.2}, {"w": "Next,", "b": [612, 807, 689, 851], "pg": 54, "s": 24.68, "e": 25.2}, {"w": "she", "b": [700, 807, 747, 851], "pg": 54, "s": 25.44, "e": 25.7}, {"w": "saw", "b": [757, 807, 808, 851], "pg": 54, "s": 25.7, "e": 25.92}, {"w": "that", "b": [819, 807, 874, 851], "pg": 54, "s": 25.92, "e": 26.08}, {"w": "the", "b": [885, 807, 930, 851], "pg": 54, "s": 26.08, "e": 26.22}, {"w": "waves", "b": [941, 807, 1023, 851], "pg": 54, "s": 26.22, "e": 26.58}, {"w": "were", "b": [1033, 807, 1100, 851], "pg": 54, "s": 26.58, "e": 26.76}, {"w": "coming", "b": [1110, 807, 1215, 851], "pg": 54, "s": 26.76, "e": 27.0}, {"w": "in", "b": [1225, 807, 1253, 851], "pg": 54, "s": 27.0, "e": 27.24}, {"w": "instead", "b": [189, 852, 288, 896], "pg": 54, "s": 27.24, "e": 27.54}, {"w": "of", "b": [296, 852, 324, 896], "pg": 54, "s": 27.54, "e": 27.7}, {"w": "going", "b": [331, 852, 408, 896], "pg": 54, "s": 27.7, "e": 27.9}, {"w": "out.", "b": [416, 852, 471, 896], "pg": 54, "s": 27.9, "e": 28.2}], "page": 54, "file": "p1.m4a"},
  p2: {"no": 2, "sent": [[0, 5], [6, 24]], "chunks": [[0, 1], [2, 3], [4, 5], [6, 7, 8], [9, 10, 11], [12, 13], [14, 15], [16, 17, 18], [19, 20], [21, 22], [23, 24]], "refs": {"bal": [[2]], "chopin": [[9, 10, 11], [15, 16, 17, 18], [21, 22], [24]]}, "note": {"justthen": ["Just then", "/dʒʌst ðen/", "phr.", "就在那时"], "she": ["she", "/ʃiː/", "pron.", "她（蒂莉）"], "remembered": ["remembered", "/rɪˈmembəd/", "v.", "想起（remember 的过去式）"], "important": ["something important", "/ˈsʌmθɪŋ ɪmˈpɔːtnt/", "n.", "重要的事情"], "before": ["Two weeks before", "/tuː wiːks bɪˈfɔː/", "phr.", "两周以前"], "teacher": ["her geography teacher", "/hɜː dʒiˈɒɡrəfi ˈtiːtʃə/", "n.", "她的地理老师"], "explained": ["had explained", "/həd ɪkˈspleɪnd/", "v.", "（在那之前）讲解过（过去完成时）"], "that": ["that", "/ðæt/", "conj.", "（引出讲解的内容）"], "quakes": ["earthquakes", "/ˈɜːθkweɪks/", "n.", "地震"], "under": ["under the sea", "/ˈʌndə ðə siː/", "phr.", "在海底"], "could": ["could create", "/kʊd kriˈeɪt/", "v.", "可能引发"], "waves": ["dangerous waves", "/ˈdeɪndʒərəs weɪvz/", "n.", "危险的海浪"], "called": ["called tsunamis", "/kɔːld tsuːˈnɑːmiz/", "phr.", "叫作海啸"]}, "noteOf": {"0": "justthen", "1": "justthen", "2": "she", "3": "remembered", "4": "important", "5": "important", "6": "before", "7": "before", "8": "before", "9": "teacher", "10": "teacher", "11": "teacher", "12": "explained", "13": "explained", "14": "that", "15": "quakes", "16": "under", "17": "under", "18": "under", "19": "could", "20": "could", "21": "waves", "22": "waves", "23": "called", "24": "called"}, "anat": {"1": [{"id": "teacher", "parts": [["her geography teacher", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "她的地理老师", "gl": "主语", "ps": [9, 10, 11]}, {"id": "explained", "parts": [["had explained", "ink"]], "kind": "trunk", "g": "（在那之前）讲解过", "gl": "谓语（过去完成时：比那天更早）", "ps": [12, 13]}, {"id": "quakes", "parts": [["that earthquakes", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "地震", "gl": "that 引出宾语从句，earthquakes 作从句主语", "ps": [14, 15]}, {"id": "create", "parts": [["could create", "ink"]], "kind": "trunk", "g": "可能引发", "gl": "宾语从句：谓语", "ps": [19, 20]}, {"id": "waves", "parts": [["dangerous waves", "chopin"]], "kind": "trunk", "ref": "chopin", "g": "危险的海浪", "gl": "宾语从句：宾语", "ps": [21, 22]}, {"id": "before", "parts": [["Two weeks before,", "chopin"]], "kind": "mod", "head": "explained", "ref": "chopin", "q": "When? 什么时候？", "g": "两周以前", "gl": "时间状语", "ps": [6, 7, 8]}, {"id": "under", "parts": [["under the sea", "chopin"]], "kind": "mod", "head": "quakes", "ref": "chopin", "q": "Where? 哪里的地震？", "g": "海底的", "gl": "定语（介词短语）", "ps": [16, 17, 18]}, {"id": "called", "parts": [["called tsunamis!", "chopin"]], "kind": "mod", "head": "waves", "ref": "chopin", "q": "What are they called? 叫什么？", "g": "叫作海啸", "gl": "定语（过去分词短语）", "ps": [23, 24]}]}, "actors": {"bal": ["she", [2], "she"], "chopin": ["teacher", [9, 10, 11], "her geography teacher"]}, "routes": {"bal": {"3": "remembered"}, "chopin": {"6": "Two weeks before", "7": "Two weeks before", "8": "Two weeks before", "12": "had explained", "13": "had explained", "21": "dangerous waves", "22": "dangerous waves"}}, "key": "p2", "words": [{"w": "Just", "b": [189, 927, 244, 972], "pg": 54, "s": 0.0, "e": 0.82}, {"w": "then,", "b": [255, 927, 330, 972], "pg": 54, "s": 0.82, "e": 1.1}, {"w": "she", "b": [341, 927, 389, 972], "pg": 54, "s": 1.38, "e": 1.46}, {"w": "remembered", "b": [400, 927, 582, 972], "pg": 54, "s": 1.46, "e": 1.88}, {"w": "something", "b": [593, 927, 744, 972], "pg": 54, "s": 1.88, "e": 2.28}, {"w": "important.", "b": [756, 927, 910, 972], "pg": 54, "s": 2.28, "e": 2.86}, {"w": "Two", "b": [922, 927, 986, 972], "pg": 54, "s": 3.32, "e": 3.86}, {"w": "weeks", "b": [997, 927, 1083, 972], "pg": 54, "s": 3.86, "e": 4.12}, {"w": "before,", "b": [1095, 927, 1195, 972], "pg": 54, "s": 4.12, "e": 4.54}, {"w": "her", "b": [1206, 927, 1253, 972], "pg": 54, "s": 4.94, "e": 5.18}, {"w": "geography", "b": [189, 972, 332, 1016], "pg": 54, "s": 5.18, "e": 5.7}, {"w": "teacher", "b": [341, 972, 442, 1016], "pg": 54, "s": 5.7, "e": 6.12}, {"w": "had", "b": [450, 972, 501, 1016], "pg": 54, "s": 6.12, "e": 6.36}, {"w": "explained", "b": [509, 972, 643, 1016], "pg": 54, "s": 6.36, "e": 6.86}, {"w": "that", "b": [651, 972, 706, 1016], "pg": 54, "s": 6.86, "e": 7.18}, {"w": "earthquakes", "b": [714, 972, 882, 1016], "pg": 54, "s": 7.18, "e": 7.68}, {"w": "under", "b": [890, 972, 972, 1016], "pg": 54, "s": 7.68, "e": 8.02}, {"w": "the", "b": [980, 972, 1025, 1016], "pg": 54, "s": 8.02, "e": 8.18}, {"w": "sea", "b": [1033, 972, 1076, 1016], "pg": 54, "s": 8.18, "e": 8.4}, {"w": "could", "b": [1084, 972, 1162, 1016], "pg": 54, "s": 8.4, "e": 8.64}, {"w": "create", "b": [1170, 972, 1253, 1016], "pg": 54, "s": 8.64, "e": 8.98}, {"w": "dangerous", "b": [189, 1016, 332, 1060], "pg": 54, "s": 8.98, "e": 9.44}, {"w": "waves", "b": [339, 1016, 420, 1060], "pg": 54, "s": 9.44, "e": 9.98}, {"w": "called", "b": [428, 1016, 509, 1060], "pg": 54, "s": 9.98, "e": 10.3}, {"w": "tsunamis!", "b": [517, 1016, 653, 1060], "pg": 54, "s": 10.3, "e": 10.9}], "page": 54, "file": "p2.m4a", "marks": [[], []]},
  p3: {"no": 3, "sent": [[0, 5], [6, 14], [15, 26], [27, 35], [36, 54]], "chunks": [[0, 1], [2, 3, 4, 5], [6, 7, 8, 9], [10, 11, 12], [13, 14], [15], [16, 17], [18, 19, 20], [21, 22, 23, 24], [25, 26], [27], [28, 29], [30, 31], [32, 33, 34, 35], [36], [37, 38], [39, 40, 41], [42, 43, 44], [45], [46, 47, 48, 49, 50], [51, 52, 53, 54]], "refs": {"bal": [[0], [13], [20], [28]], "folk": [[16, 17], [25], [37, 38], [46, 47, 48, 49, 50]], "chopin": [[10, 11, 12]]}, "note": {"i": ["I", "/aɪ/", "pron.", "我（蒂莉）"], "know": ["know", "/nəʊ/", "v.", "知道"], "what": ["what’s going to happen", "/wɒts ˈɡəʊɪŋ tə ˈhæpən/", "phr.", "将要发生什么"], "there": ["There’s going to be", "/ðeəz ˈɡəʊɪŋ tə biː/", "phr.", "将会有（根据眼前的迹象说将要发生）"], "bigwave": ["a big wave", "/ə bɪɡ weɪv/", "n.", "一个大浪"], "tilly": ["Tilly", "/ˈtɪli/", "n.", "蒂莉"], "cried": ["cried", "/kraɪd/", "v.", "喊道（cry 的过去式）"], "unfort": ["Unfortunately", "/ʌnˈfɔːtʃənətli/", "adv.", "不幸的是"], "family": ["her family", "/hɜː ˈfæməli/", "n.", "她的家人"], "didnt": ["didn’t believe", "/ˈdɪdnt bɪˈliːv/", "v.", "不相信"], "her": ["her", "/hɜː/", "pron.", "她（蒂莉）"], "and": ["and", "/ænd/", "conj.", "并且"], "wanted": ["wanted to continue", "/ˈwɒntɪd tə kənˈtɪnjuː/", "v.", "想要继续"], "theirwalk": ["their walk", "/ðeə wɔːk/", "n.", "他们的散步"], "however": ["However", "/haʊˈevə/", "adv.", "然而"], "tilly2": ["Tilly", "/ˈtɪli/", "n.", "蒂莉"], "refused": ["refused to take", "/rɪˈfjuːzd tə teɪk/", "v.", "不肯迈出"], "step": ["a single step further", "/ə ˈsɪŋɡl step ˈfɜːðə/", "phr.", "再往前一步"], "finally": ["Finally", "/ˈfaɪnəli/", "adv.", "最后"], "mother": ["her mother", "/hɜː ˈmʌðə/", "n.", "她的妈妈"], "decided": ["decided to continue", "/dɪˈsaɪdɪd tə kənˈtɪnjuː/", "v.", "决定继续"], "thewalk": ["the walk", "/ðə wɔːk/", "n.", "散步"], "alone": ["alone", "/əˈləʊn/", "adv.", "独自"], "and2": ["and", "/ænd/", "conj.", "而"], "rest": ["the rest of her family", "/ðə rest əv hɜː ˈfæməli/", "n.", "她家里其余的人"], "returned": ["returned to", "/rɪˈtɜːnd tuː/", "v.", "回到"], "hotel": ["the hotel", "/ðə həʊˈtel/", "n.", "酒店"]}, "noteOf": {"0": "i", "1": "know", "2": "what", "3": "what", "4": "what", "5": "what", "6": "there", "7": "there", "8": "there", "9": "there", "10": "bigwave", "11": "bigwave", "12": "bigwave", "13": "tilly", "14": "cried", "15": "unfort", "16": "family", "17": "family", "18": "didnt", "19": "didnt", "20": "her", "21": "and", "22": "wanted", "23": "wanted", "24": "wanted", "25": "theirwalk", "26": "theirwalk", "27": "however", "28": "tilly2", "29": "refused", "30": "refused", "31": "refused", "32": "step", "33": "step", "34": "step", "35": "step", "36": "finally", "37": "mother", "38": "mother", "39": "decided", "40": "decided", "41": "decided", "42": "thewalk", "43": "thewalk", "44": "alone", "45": "and2", "46": "rest", "47": "rest", "48": "rest", "49": "rest", "50": "rest", "51": "returned", "52": "returned", "53": "hotel", "54": "hotel"}, "anat": {}, "actors": {"bal": ["tilly", [13], "Tilly"], "folk": ["family", [16, 17], "her family"], "chopin": ["bigwave", [10, 11, 12], "a big wave"]}, "routes": {"bal": {"6": "There’s going to be a big wave", "7": "There’s going to be a big wave", "8": "There’s going to be a big wave", "9": "There’s going to be a big wave", "10": "There’s going to be a big wave", "11": "There’s going to be a big wave", "12": "There’s going to be a big wave", "29": "refused to take a single step", "30": "refused to take a single step", "31": "refused to take a single step", "32": "refused to take a single step", "33": "refused to take a single step", "34": "refused to take a single step"}, "folk": {"18": "didn’t believe her", "19": "didn’t believe her", "20": "didn’t believe her", "39": "continue the walk alone", "40": "continue the walk alone", "41": "continue the walk alone", "42": "continue the walk alone", "43": "continue the walk alone", "44": "continue the walk alone", "51": "returned to the hotel", "52": "returned to the hotel", "53": "returned to the hotel", "54": "returned to the hotel"}}, "key": "p3", "words": [{"w": "“I", "b": [189, 1092, 216, 1136], "pg": 54, "s": 0.0, "e": 0.68}, {"w": "know", "b": [224, 1092, 300, 1136], "pg": 54, "s": 0.68, "e": 0.88}, {"w": "what’s", "b": [309, 1092, 396, 1136], "pg": 54, "s": 0.88, "e": 1.14}, {"w": "going", "b": [405, 1092, 482, 1136], "pg": 54, "s": 1.14, "e": 1.3}, {"w": "to", "b": [491, 1092, 520, 1136], "pg": 54, "s": 1.3, "e": 1.42}, {"w": "happen!", "b": [528, 1092, 643, 1136], "pg": 54, "s": 1.42, "e": 1.72}, {"w": "There’s", "b": [651, 1092, 753, 1136], "pg": 54, "s": 2.02, "e": 2.46}, {"w": "going", "b": [762, 1092, 839, 1136], "pg": 54, "s": 2.46, "e": 2.6}, {"w": "to", "b": [848, 1092, 877, 1136], "pg": 54, "s": 2.6, "e": 2.72}, {"w": "be", "b": [885, 1092, 919, 1136], "pg": 54, "s": 2.72, "e": 2.82}, {"w": "a", "b": [928, 1092, 943, 1136], "pg": 54, "s": 2.82, "e": 2.94}, {"w": "big", "b": [952, 1092, 995, 1136], "pg": 54, "s": 2.94, "e": 3.18}, {"w": "wave,”", "b": [1004, 1092, 1091, 1136], "pg": 54, "s": 3.18, "e": 3.7}, {"w": "Tilly", "b": [1100, 1092, 1165, 1136], "pg": 54, "s": 3.88, "e": 4.18}, {"w": "cried.", "b": [1174, 1092, 1253, 1136], "pg": 54, "s": 4.18, "e": 4.66}, {"w": "Unfortunately,", "b": [189, 1137, 398, 1181], "pg": 54, "s": 5.5, "e": 6.04}, {"w": "her", "b": [409, 1137, 455, 1181], "pg": 54, "s": 6.42, "e": 6.5}, {"w": "family", "b": [466, 1137, 555, 1181], "pg": 54, "s": 6.5, "e": 6.92}, {"w": "didn’t", "b": [566, 1137, 650, 1181], "pg": 54, "s": 6.92, "e": 7.24}, {"w": "believe", "b": [661, 1137, 762, 1181], "pg": 54, "s": 7.24, "e": 7.5}, {"w": "her", "b": [772, 1137, 819, 1181], "pg": 54, "s": 7.5, "e": 7.76}, {"w": "and", "b": [830, 1137, 883, 1181], "pg": 54, "s": 7.76, "e": 7.98}, {"w": "wanted", "b": [893, 1137, 997, 1181], "pg": 54, "s": 7.98, "e": 8.22}, {"w": "to", "b": [1007, 1137, 1037, 1181], "pg": 54, "s": 8.22, "e": 8.4}, {"w": "continue", "b": [1048, 1137, 1174, 1181], "pg": 54, "s": 8.4, "e": 8.82}, {"w": "their", "b": [1185, 1137, 1253, 1181], "pg": 54, "s": 8.82, "e": 9.06}, {"w": "walk.", "b": [189, 1181, 263, 1225], "pg": 54, "s": 9.06, "e": 9.44}, {"w": "However,", "b": [271, 1181, 403, 1225], "pg": 54, "s": 9.92, "e": 10.46}, {"w": "Tilly", "b": [411, 1181, 477, 1225], "pg": 54, "s": 10.94, "e": 11.18}, {"w": "refused", "b": [485, 1181, 587, 1225], "pg": 54, "s": 11.18, "e": 11.68}, {"w": "to", "b": [595, 1181, 624, 1225], "pg": 54, "s": 11.68, "e": 11.9}, {"w": "take", "b": [632, 1181, 690, 1225], "pg": 54, "s": 11.9, "e": 12.1}, {"w": "a", "b": [698, 1181, 713, 1225], "pg": 54, "s": 12.1, "e": 12.24}, {"w": "single", "b": [721, 1181, 801, 1225], "pg": 54, "s": 12.24, "e": 12.62}, {"w": "step", "b": [809, 1181, 866, 1225], "pg": 54, "s": 12.62, "e": 12.96}, {"w": "further.", "b": [874, 1181, 979, 1225], "pg": 54, "s": 12.96, "e": 13.32}, {"w": "Finally,", "b": [987, 1181, 1089, 1225], "pg": 54, "s": 13.96, "e": 14.5}, {"w": "her", "b": [1097, 1181, 1143, 1225], "pg": 54, "s": 14.92, "e": 15.0}, {"w": "mother", "b": [1151, 1181, 1253, 1225], "pg": 54, "s": 15.0, "e": 15.2}, {"w": "decided", "b": [189, 1226, 299, 1270], "pg": 54, "s": 15.2, "e": 15.64}, {"w": "to", "b": [307, 1226, 335, 1270], "pg": 54, "s": 15.64, "e": 15.84}, {"w": "continue", "b": [343, 1226, 466, 1270], "pg": 54, "s": 15.84, "e": 16.24}, {"w": "the", "b": [474, 1226, 519, 1270], "pg": 54, "s": 16.24, "e": 16.46}, {"w": "walk", "b": [526, 1226, 590, 1270], "pg": 54, "s": 16.46, "e": 16.74}, {"w": "alone,", "b": [598, 1226, 682, 1270], "pg": 54, "s": 16.74, "e": 17.12}, {"w": "and", "b": [689, 1226, 741, 1270], "pg": 54, "s": 17.12, "e": 17.72}, {"w": "the", "b": [749, 1226, 794, 1270], "pg": 54, "s": 17.72, "e": 17.84}, {"w": "rest", "b": [801, 1226, 852, 1270], "pg": 54, "s": 17.84, "e": 18.04}, {"w": "of", "b": [860, 1226, 888, 1270], "pg": 54, "s": 18.04, "e": 18.16}, {"w": "her", "b": [896, 1226, 941, 1270], "pg": 54, "s": 18.16, "e": 18.28}, {"w": "family", "b": [949, 1226, 1036, 1270], "pg": 54, "s": 18.28, "e": 18.7}, {"w": "returned", "b": [1043, 1226, 1164, 1270], "pg": 54, "s": 18.7, "e": 19.18}, {"w": "to", "b": [1172, 1226, 1200, 1270], "pg": 54, "s": 19.18, "e": 19.38}, {"w": "the", "b": [1208, 1226, 1253, 1270], "pg": 54, "s": 19.38, "e": 19.48}, {"w": "hotel.", "b": [189, 1270, 269, 1314], "pg": 54, "s": 19.48, "e": 19.84}], "page": 54, "file": "p3.m4a", "marks": [[], [], [], [], []]},
  p4: {"no": 4, "sent": [[0, 12], [13, 17], [18, 26], [27, 33], [34, 47], [48, 51], [52, 73]], "chunks": [[0, 1, 2, 3], [4, 5], [6], [7, 8, 9], [10, 11, 12], [13, 14, 15], [16, 17], [18, 19], [20, 21, 22, 23], [24, 25, 26], [27, 28], [29, 30, 31], [32, 33], [34, 35], [36, 37], [38, 39], [40, 41], [42, 43, 44], [45, 46, 47], [48], [49, 50, 51], [52], [53, 54], [55, 56], [57, 58, 59, 60, 61], [62, 63, 64], [65, 66, 67], [68, 69], [70], [71, 72, 73]], "refs": {"folk": [[4, 5], [7, 8, 9], [13, 14, 15], [18], [34], [44], [48], [52], [63]], "chopin": [[11, 12], [21, 22, 23], [30, 31], [65, 66, 67, 68, 69], [72, 73]]}, "note": {"back": ["Back at the hotel", "/bæk ət ðə həʊˈtel/", "phr.", "回到酒店"], "father": ["Tilly’s father", "/ˈtɪliz ˈfɑːðə/", "n.", "蒂莉的爸爸"], "told": ["told", "/təʊld/", "v.", "告诉（tell 的过去式）"], "guard": ["a security guard", "/ə sɪˈkjʊərəti ɡɑːd/", "n.", "一名保安"], "about": ["about the tsunami", "/əˈbaʊt ðə tsuːˈnɑːmi/", "phr.", "关于海啸的事"], "guard2": ["The security guard", "/ðə sɪˈkjʊərəti ɡɑːd/", "n.", "这名保安"], "shocked": ["was shocked", "/wəz ʃɒkt/", "phr.", "很震惊"], "he": ["He", "/hiː/", "pron.", "他（保安）"], "knew": ["knew about", "/njuː əˈbaʊt/", "v.", "知道（know 的过去式）"], "quake": ["the huge earthquake", "/ðə hjuːdʒ ˈɜːθkweɪk/", "n.", "那场大地震"], "indo": ["in nearby Indonesia", "/ɪn ˌnɪəˈbaɪ ˌɪndəˈniːʒə/", "phr.", "在附近的印度尼西亚"], "it": ["It", "/ɪt/", "pron.", "这（指那场地震）"], "meant": ["meant", "/ment/", "v.", "意味着（mean 的过去式）"], "that": ["that", "/ðæt/", "conj.", "（引出意味着的内容）"], "possible": ["a tsunami was possible", "/ə tsuːˈnɑːmi wəz ˈpɒsəbl/", "phr.", "可能会有海啸"], "he2": ["He", "/hiː/", "pron.", "他（保安）"], "jumped": ["jumped into action", "/dʒʌmpt ˈɪntuː ˈækʃn/", "phr.", "立刻行动起来"], "rightaway": ["right away", "/raɪt əˈweɪ/", "phr.", "马上"], "and": ["and", "/ænd/", "conj.", "并且"], "rushed": ["rushed to get", "/rʌʃt tə ɡet/", "v.", "急忙去让"], "people": ["people", "/ˈpiːpl/", "n.", "人们"], "off": ["off the beach", "/ɒf ðə biːtʃ/", "phr.", "离开沙滩"], "everyone": ["Everyone", "/ˈevriwʌn/", "pron.", "每个人"], "panic": ["began to panic", "/bɪˈɡæn tə ˈpænɪk/", "v.", "开始惊慌"], "people2": ["People", "/ˈpiːpl/", "n.", "人们"], "screaming": ["were screaming", "/wə ˈskriːmɪŋ/", "v.", "正在尖叫（过去进行时）"], "and3": ["and", "/ænd/", "conj.", "和"], "running": ["running", "/ˈrʌnɪŋ/", "v.", "奔跑"], "fast": ["as fast as they could", "/əz fɑːst əz ðeɪ kʊd/", "phr.", "尽可能快地"], "when": ["when", "/wen/", "conj.", "这时（引出突然发生的事）"], "they": ["they", "/ðeɪ/", "pron.", "他们（这些人）"], "saw": ["saw", "/sɔː/", "v.", "看见（see 的过去式）"], "wall": ["a huge wall of water", "/ə hjuːdʒ wɔːl əv ˈwɔːtə/", "n.", "一堵巨大的水墙"], "coming": ["coming from the sea", "/ˈkʌmɪŋ frəm ðə siː/", "phr.", "从海上涌来"]}, "noteOf": {"0": "back", "1": "back", "2": "back", "3": "back", "4": "father", "5": "father", "6": "told", "7": "guard", "8": "guard", "9": "guard", "10": "about", "11": "about", "12": "about", "13": "guard2", "14": "guard2", "15": "guard2", "16": "shocked", "17": "shocked", "18": "he", "19": "knew", "20": "knew", "21": "quake", "22": "quake", "23": "quake", "24": "indo", "25": "indo", "26": "indo", "27": "it", "28": "meant", "29": "that", "30": "possible", "31": "possible", "32": "possible", "33": "possible", "34": "he2", "35": "jumped", "36": "jumped", "37": "jumped", "38": "rightaway", "39": "rightaway", "40": "and", "41": "rushed", "42": "rushed", "43": "rushed", "44": "people", "45": "off", "46": "off", "47": "off", "48": "everyone", "49": "panic", "50": "panic", "51": "panic", "52": "people2", "53": "screaming", "54": "screaming", "55": "and3", "56": "running", "57": "fast", "58": "fast", "59": "fast", "60": "fast", "61": "fast", "62": "when", "63": "they", "64": "saw", "65": "wall", "66": "wall", "67": "wall", "68": "wall", "69": "wall", "70": "coming", "71": "coming", "72": "coming", "73": "coming"}, "anat": {"6": [{"id": "people", "parts": [["People", "folk"]], "kind": "trunk", "ref": "folk", "g": "人们", "gl": "主语", "ps": [52]}, {"id": "run", "parts": [["were screaming and running", "ink"]], "kind": "trunk", "g": "正在尖叫、奔跑", "gl": "谓语（过去进行时：一直在进行的背景）", "ps": [53, 54, 55, 56]}, {"id": "fast", "parts": [["as fast as they could", "folk"]], "kind": "mod", "head": "run", "ref": "folk", "q": "How fast? 跑多快？", "g": "尽可能快地", "gl": "方式状语（as … as …）", "ps": [57, 58, 59, 60, 61]}, {"id": "when", "parts": [["when they saw a huge wall of water coming from the sea.", "chopin"]], "kind": "next", "ref": "chopin", "q": "What happened then? 这时发生了什么？", "g": "这时他们看见一堵巨大的水墙从海上涌来", "gl": "状语从句（when + 一般过去时：切进来的一下）", "ps": [62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73]}]}, "actors": {"folk": ["guard", [7, 8, 9], "a security guard"], "chopin": ["wall", [65, 66, 67, 68, 69], "a huge wall of water"]}, "routes": {"folk": {"6": "told a security guard", "7": "told a security guard", "8": "told a security guard", "9": "told a security guard", "16": "was shocked", "17": "was shocked", "41": "rushed to get people off the beach", "42": "rushed to get people off the beach", "43": "rushed to get people off the beach", "44": "rushed to get people off the beach", "45": "rushed to get people off the beach", "46": "rushed to get people off the beach", "47": "rushed to get people off the beach", "53": "were screaming and running", "54": "were screaming and running", "55": "were screaming and running", "56": "were screaming and running"}, "chopin": {"65": "a huge wall of water", "66": "a huge wall of water", "67": "a huge wall of water", "68": "a huge wall of water", "69": "a huge wall of water"}}, "key": "p4", "words": [{"w": "Back", "b": [189, 1346, 256, 1390], "pg": 54, "s": 0.0, "e": 0.76}, {"w": "at", "b": [265, 1346, 291, 1390], "pg": 54, "s": 0.76, "e": 0.88}, {"w": "the", "b": [300, 1346, 345, 1390], "pg": 54, "s": 0.88, "e": 0.96}, {"w": "hotel,", "b": [354, 1346, 434, 1390], "pg": 54, "s": 0.96, "e": 1.42}, {"w": "Tilly’s", "b": [443, 1346, 529, 1390], "pg": 54, "s": 1.82, "e": 2.14}, {"w": "father", "b": [538, 1346, 619, 1390], "pg": 54, "s": 2.14, "e": 2.38}, {"w": "told", "b": [628, 1346, 684, 1390], "pg": 54, "s": 2.38, "e": 2.66}, {"w": "a", "b": [693, 1346, 708, 1390], "pg": 54, "s": 2.66, "e": 2.82}, {"w": "security", "b": [717, 1346, 827, 1390], "pg": 54, "s": 2.82, "e": 3.18}, {"w": "guard", "b": [836, 1346, 915, 1390], "pg": 54, "s": 3.18, "e": 3.54}, {"w": "about", "b": [924, 1346, 1004, 1390], "pg": 54, "s": 3.54, "e": 3.8}, {"w": "the", "b": [1013, 1346, 1058, 1390], "pg": 54, "s": 3.8, "e": 3.98}, {"w": "tsunami.", "b": [1067, 1346, 1187, 1390], "pg": 54, "s": 3.98, "e": 4.34}, {"w": "The", "b": [1196, 1346, 1253, 1390], "pg": 54, "s": 4.82, "e": 5.18}, {"w": "security", "b": [189, 1391, 300, 1435], "pg": 54, "s": 5.18, "e": 5.56}, {"w": "guard", "b": [310, 1391, 390, 1435], "pg": 54, "s": 5.56, "e": 5.92}, {"w": "was", "b": [400, 1391, 451, 1435], "pg": 54, "s": 5.92, "e": 6.14}, {"w": "shocked.", "b": [461, 1391, 584, 1435], "pg": 54, "s": 6.14, "e": 6.58}, {"w": "He", "b": [595, 1391, 637, 1435], "pg": 54, "s": 6.86, "e": 7.22}, {"w": "knew", "b": [647, 1391, 721, 1435], "pg": 54, "s": 7.22, "e": 7.36}, {"w": "about", "b": [731, 1391, 811, 1435], "pg": 54, "s": 7.36, "e": 7.6}, {"w": "the", "b": [821, 1391, 866, 1435], "pg": 54, "s": 7.6, "e": 7.76}, {"w": "huge", "b": [877, 1391, 944, 1435], "pg": 54, "s": 7.76, "e": 8.04}, {"w": "earthquake", "b": [954, 1391, 1110, 1435], "pg": 54, "s": 8.04, "e": 8.56}, {"w": "in", "b": [1120, 1391, 1148, 1435], "pg": 54, "s": 8.56, "e": 8.9}, {"w": "nearby", "b": [1158, 1391, 1253, 1435], "pg": 54, "s": 8.9, "e": 9.26}, {"w": "Indonesia.", "b": [189, 1435, 342, 1479], "pg": 54, "s": 9.26, "e": 9.86}, {"w": "It", "b": [353, 1435, 376, 1479], "pg": 54, "s": 10.22, "e": 10.68}, {"w": "meant", "b": [388, 1435, 477, 1479], "pg": 54, "s": 10.68, "e": 10.9}, {"w": "that", "b": [489, 1435, 546, 1479], "pg": 54, "s": 10.9, "e": 11.08}, {"w": "a", "b": [558, 1435, 573, 1479], "pg": 54, "s": 11.08, "e": 11.16}, {"w": "tsunami", "b": [584, 1435, 700, 1479], "pg": 54, "s": 11.16, "e": 11.52}, {"w": "was", "b": [711, 1435, 764, 1479], "pg": 54, "s": 11.52, "e": 11.92}, {"w": "possible!", "b": [776, 1435, 906, 1479], "pg": 54, "s": 11.92, "e": 12.36}, {"w": "He", "b": [918, 1435, 960, 1479], "pg": 54, "s": 12.66, "e": 13.06}, {"w": "jumped", "b": [972, 1435, 1081, 1479], "pg": 54, "s": 13.06, "e": 13.38}, {"w": "into", "b": [1093, 1435, 1151, 1479], "pg": 54, "s": 13.38, "e": 13.6}, {"w": "action", "b": [1163, 1435, 1253, 1479], "pg": 54, "s": 13.6, "e": 14.02}, {"w": "right", "b": [189, 1480, 256, 1524], "pg": 54, "s": 14.02, "e": 14.32}, {"w": "away", "b": [265, 1480, 333, 1524], "pg": 54, "s": 14.32, "e": 14.7}, {"w": "and", "b": [342, 1480, 394, 1524], "pg": 54, "s": 14.7, "e": 15.2}, {"w": "rushed", "b": [403, 1480, 498, 1524], "pg": 54, "s": 15.2, "e": 15.54}, {"w": "to", "b": [507, 1480, 536, 1524], "pg": 54, "s": 15.54, "e": 15.74}, {"w": "get", "b": [546, 1480, 588, 1524], "pg": 54, "s": 15.74, "e": 15.88}, {"w": "people", "b": [597, 1480, 690, 1524], "pg": 54, "s": 15.88, "e": 16.18}, {"w": "off", "b": [700, 1480, 738, 1524], "pg": 54, "s": 16.18, "e": 16.42}, {"w": "the", "b": [747, 1480, 792, 1524], "pg": 54, "s": 16.42, "e": 16.58}, {"w": "beach.", "b": [801, 1480, 891, 1524], "pg": 54, "s": 16.58, "e": 16.88}, {"w": "Everyone", "b": [900, 1480, 1031, 1524], "pg": 54, "s": 17.34, "e": 17.94}, {"w": "began", "b": [1041, 1480, 1123, 1524], "pg": 54, "s": 17.94, "e": 18.22}, {"w": "to", "b": [1132, 1480, 1161, 1524], "pg": 54, "s": 18.22, "e": 18.42}, {"w": "panic.", "b": [1170, 1480, 1253, 1524], "pg": 54, "s": 18.42, "e": 18.76}, {"w": "People", "b": [189, 1524, 285, 1568], "pg": 54, "s": 19.1, "e": 19.66}, {"w": "were", "b": [296, 1524, 363, 1568], "pg": 54, "s": 19.66, "e": 19.8}, {"w": "screaming", "b": [374, 1524, 517, 1568], "pg": 54, "s": 19.8, "e": 20.22}, {"w": "and", "b": [527, 1524, 580, 1568], "pg": 54, "s": 20.22, "e": 20.66}, {"w": "running", "b": [590, 1524, 703, 1568], "pg": 54, "s": 20.66, "e": 21.0}, {"w": "as", "b": [714, 1524, 742, 1568], "pg": 54, "s": 21.0, "e": 21.26}, {"w": "fast", "b": [753, 1524, 803, 1568], "pg": 54, "s": 21.26, "e": 21.62}, {"w": "as", "b": [814, 1524, 842, 1568], "pg": 54, "s": 21.62, "e": 21.78}, {"w": "they", "b": [853, 1524, 915, 1568], "pg": 54, "s": 21.78, "e": 21.94}, {"w": "could", "b": [925, 1524, 1004, 1568], "pg": 54, "s": 21.94, "e": 22.14}, {"w": "when", "b": [1015, 1524, 1092, 1568], "pg": 54, "s": 22.14, "e": 22.34}, {"w": "they", "b": [1103, 1524, 1165, 1568], "pg": 54, "s": 22.34, "e": 22.46}, {"w": "saw", "b": [1176, 1524, 1227, 1568], "pg": 54, "s": 22.46, "e": 22.72}, {"w": "a", "b": [1238, 1524, 1253, 1568], "pg": 54, "s": 22.72, "e": 22.88}, {"w": "huge", "b": [189, 1568, 256, 1613], "pg": 54, "s": 22.88, "e": 23.28}, {"w": "wall", "b": [264, 1568, 320, 1613], "pg": 54, "s": 23.28, "e": 23.62}, {"w": "of", "b": [328, 1568, 356, 1613], "pg": 54, "s": 23.62, "e": 23.84}, {"w": "water", "b": [363, 1568, 439, 1613], "pg": 54, "s": 23.84, "e": 24.14}, {"w": "coming", "b": [447, 1568, 550, 1613], "pg": 54, "s": 24.14, "e": 24.48}, {"w": "from", "b": [558, 1568, 625, 1613], "pg": 54, "s": 24.48, "e": 24.72}, {"w": "the", "b": [633, 1568, 678, 1613], "pg": 54, "s": 24.72, "e": 24.84}, {"w": "sea.", "b": [685, 1568, 737, 1613], "pg": 54, "s": 24.84, "e": 25.1}], "page": 54, "file": "p4.m4a", "marks": [[], [], [], [], [], [], []]},
  p5: {"no": 5, "sent": [[0, 2], [3, 28], [29, 44]], "chunks": [[0, 1, 2], [3, 4], [5, 6, 7], [8, 9, 10], [11, 12, 13], [14, 15], [16, 17], [18, 19, 20, 21], [22, 23], [24, 25, 26], [27, 28], [29, 30, 31], [32], [33, 34, 35], [36], [37, 38], [39, 40, 41], [42], [43, 44]], "refs": {"bal": [[0]], "folk": [[3, 4], [6, 7, 8, 9, 10], [16, 17], [37, 38]], "chopin": [[24, 25], [29, 30, 31]]}, "note": {"tilly": ["Tilly", "/ˈtɪli/", "n.", "蒂莉"], "right": ["was right", "/wəz raɪt/", "phr.", "是对的"], "mother": ["Her mother", "/hɜː ˈmʌðə/", "n.", "她的妈妈"], "was": ["was", "/wɒz/", "v.", "是"], "last": ["one of the last people", "/wʌn əv ðə lɑːst ˈpiːpl/", "phr.", "最后离开的几个人之一"], "onbeach": ["on the beach", "/ɒn ðə biːtʃ/", "phr.", "在沙滩上"], "but": ["but", "/bʌt/", "conj.", "但是"], "thankfully": ["thankfully", "/ˈθæŋkfəli/", "adv.", "幸好"], "family": ["her family", "/hɜː ˈfæməli/", "n.", "她的家人"], "made": ["made it to safety", "/meɪd ɪt tə ˈseɪfti/", "phr.", "到了安全的地方"], "justas": ["just as", "/dʒʌst æz/", "conj.", "正好在……的那一刻"], "water": ["the water", "/ðə ˈwɔːtə/", "n.", "海水"], "hit": ["hit", "/hɪt/", "v.", "撞上（hit 的过去式）"], "hotel": ["the hotel", "/ðə həʊˈtel/", "n.", "酒店"], "tsunami": ["The 2004 tsunami", "/ðə tuː ˈθaʊznd ənd fɔː tsuːˈnɑːmi/", "n.", "2004 年的那场海啸"], "caused": ["caused", "/kɔːzd/", "v.", "造成（cause 的过去式）"], "deaths": ["over 200,000 deaths", "/ˈəʊvə tuː ˈhʌndrəd ˈθaʊznd deθs/", "n.", "二十多万人死亡"], "but2": ["but", "/bʌt/", "conj.", "但是"], "noone": ["no one", "/ˈnəʊ wʌn/", "pron.", "没有一个人"], "onbeach2": ["on the beach", "/ɒn ðə biːtʃ/", "phr.", "在沙滩上的"], "died": ["died", "/daɪd/", "v.", "死亡（die 的过去式）"], "thatday": ["that day", "/ðæt deɪ/", "phr.", "那天"]}, "noteOf": {"0": "tilly", "1": "right", "2": "right", "3": "mother", "4": "mother", "5": "was", "6": "last", "7": "last", "8": "last", "9": "last", "10": "last", "11": "onbeach", "12": "onbeach", "13": "onbeach", "14": "but", "15": "thankfully", "16": "family", "17": "family", "18": "made", "19": "made", "20": "made", "21": "made", "22": "justas", "23": "justas", "24": "water", "25": "water", "26": "hit", "27": "hotel", "28": "hotel", "29": "tsunami", "30": "tsunami", "31": "tsunami", "32": "caused", "33": "deaths", "34": "deaths", "35": "deaths", "36": "but2", "37": "noone", "38": "noone", "39": "onbeach2", "40": "onbeach2", "41": "onbeach2", "42": "died", "43": "thatday", "44": "thatday"}, "anat": {}, "actors": {"bal": ["tilly", [0], "Tilly"], "folk": ["mother", [3, 4], "Her mother"], "chopin": ["water", [24, 25], "the water"]}, "routes": {"bal": {"0": "Tilly was right!", "1": "Tilly was right!", "2": "Tilly was right!"}, "folk": {"6": "one of the last people", "7": "one of the last people", "8": "one of the last people", "9": "one of the last people", "10": "one of the last people", "37": "no one on the beach died", "38": "no one on the beach died", "39": "no one on the beach died", "40": "no one on the beach died", "41": "no one on the beach died", "42": "no one on the beach died"}, "chopin": {"22": "just as the water hit the hotel", "23": "just as the water hit the hotel", "24": "just as the water hit the hotel", "25": "just as the water hit the hotel", "26": "just as the water hit the hotel", "27": "just as the water hit the hotel", "28": "just as the water hit the hotel"}}, "key": "p5", "words": [{"w": "Tilly", "b": [268, 115, 336, 159], "pg": 55, "s": 0.0, "e": 0.84}, {"w": "was", "b": [347, 115, 399, 159], "pg": 55, "s": 0.84, "e": 1.08}, {"w": "right!", "b": [410, 115, 491, 159], "pg": 55, "s": 1.08, "e": 1.36}, {"w": "Her", "b": [502, 115, 557, 159], "pg": 55, "s": 1.64, "e": 2.0}, {"w": "mother", "b": [568, 115, 673, 159], "pg": 55, "s": 2.0, "e": 2.24}, {"w": "was", "b": [684, 115, 736, 159], "pg": 55, "s": 2.24, "e": 2.5}, {"w": "one", "b": [747, 115, 800, 159], "pg": 55, "s": 2.5, "e": 2.66}, {"w": "of", "b": [811, 115, 840, 159], "pg": 55, "s": 2.66, "e": 2.74}, {"w": "the", "b": [851, 115, 897, 159], "pg": 55, "s": 2.74, "e": 2.84}, {"w": "last", "b": [908, 115, 957, 159], "pg": 55, "s": 2.84, "e": 3.12}, {"w": "people", "b": [968, 115, 1065, 159], "pg": 55, "s": 3.12, "e": 3.46}, {"w": "on", "b": [1076, 115, 1113, 159], "pg": 55, "s": 3.46, "e": 3.64}, {"w": "the", "b": [1124, 115, 1170, 159], "pg": 55, "s": 3.64, "e": 3.74}, {"w": "beach,", "b": [1181, 115, 1273, 159], "pg": 55, "s": 3.74, "e": 4.06}, {"w": "but", "b": [1284, 115, 1332, 159], "pg": 55, "s": 4.3, "e": 4.68}, {"w": "thankfully,", "b": [268, 160, 412, 204], "pg": 55, "s": 4.68, "e": 5.16}, {"w": "her", "b": [419, 160, 464, 204], "pg": 55, "s": 5.66, "e": 5.74}, {"w": "family", "b": [471, 160, 556, 204], "pg": 55, "s": 5.74, "e": 6.14}, {"w": "made", "b": [563, 160, 638, 204], "pg": 55, "s": 6.14, "e": 6.42}, {"w": "it", "b": [645, 160, 665, 204], "pg": 55, "s": 6.42, "e": 6.5}, {"w": "to", "b": [672, 160, 700, 204], "pg": 55, "s": 6.5, "e": 6.62}, {"w": "safety", "b": [708, 160, 786, 204], "pg": 55, "s": 6.62, "e": 7.04}, {"w": "just", "b": [794, 160, 843, 204], "pg": 55, "s": 7.04, "e": 7.46}, {"w": "as", "b": [851, 160, 878, 204], "pg": 55, "s": 7.46, "e": 7.76}, {"w": "the", "b": [885, 160, 929, 204], "pg": 55, "s": 7.76, "e": 7.92}, {"w": "water", "b": [937, 160, 1011, 204], "pg": 55, "s": 7.92, "e": 8.24}, {"w": "hit", "b": [1018, 160, 1056, 204], "pg": 55, "s": 8.24, "e": 8.48}, {"w": "the", "b": [1063, 160, 1108, 204], "pg": 55, "s": 8.48, "e": 8.62}, {"w": "hotel.", "b": [1115, 160, 1193, 204], "pg": 55, "s": 8.62, "e": 9.04}, {"w": "The", "b": [1200, 160, 1256, 204], "pg": 55, "s": 9.8, "e": 10.08}, {"w": "2004", "b": [1263, 160, 1332, 204], "pg": 55, "s": 10.08, "e": 10.88}, {"w": "tsunami", "b": [268, 204, 377, 248], "pg": 55, "s": 10.88, "e": 11.7}, {"w": "caused", "b": [384, 204, 476, 248], "pg": 55, "s": 11.7, "e": 12.4}, {"w": "over", "b": [483, 204, 542, 248], "pg": 55, "s": 12.4, "e": 12.64}, {"w": "200,000", "b": [549, 204, 660, 248], "pg": 55, "s": 13.22, "e": 13.8}, {"w": "deaths,", "b": [667, 204, 763, 248], "pg": 55, "s": 13.8, "e": 14.18}, {"w": "but", "b": [770, 204, 816, 248], "pg": 55, "s": 14.44, "e": 14.8}, {"w": "no", "b": [823, 204, 859, 248], "pg": 55, "s": 14.8, "e": 15.02}, {"w": "one", "b": [866, 204, 917, 248], "pg": 55, "s": 15.02, "e": 15.3}, {"w": "on", "b": [924, 204, 960, 248], "pg": 55, "s": 15.3, "e": 15.44}, {"w": "the", "b": [967, 204, 1011, 248], "pg": 55, "s": 15.44, "e": 15.54}, {"w": "beach", "b": [1018, 204, 1098, 248], "pg": 55, "s": 15.54, "e": 15.76}, {"w": "died", "b": [1105, 204, 1165, 248], "pg": 55, "s": 15.76, "e": 16.1}, {"w": "that", "b": [1172, 204, 1225, 248], "pg": 55, "s": 16.1, "e": 16.36}, {"w": "day.", "b": [1232, 204, 1286, 248], "pg": 55, "s": 16.36, "e": 16.62}], "page": 55, "file": "p5.m4a", "marks": [[], [], []]},
  p6: {"no": 6, "sent": [[0, 15], [16, 31]], "chunks": [[0, 1, 2], [3], [4], [5, 6, 7], [8, 9], [10, 11], [12, 13, 14, 15], [16, 17], [18, 19], [20, 21, 22], [23, 24], [25, 26, 27], [28], [29, 30, 31]], "refs": {"bal": [[18, 19], [21, 22], [23, 24]], "folk": [[29, 30, 31]], "chopin": [[5, 6, 7]]}, "note": {"story": ["This true story", "/ðɪs truː ˈstɔːri/", "n.", "这个真实的故事"], "shows": ["shows", "/ʃəʊz/", "v.", "表明"], "how": ["how", "/haʊ/", "adv.", "（引出）怎样……"], "lesson": ["a single lesson", "/ə ˈsɪŋɡl ˈlesn/", "n.", "仅仅一节课"], "mean": ["could mean", "/kʊd miːn/", "v.", "可能意味着"], "diff": ["the difference", "/ðə ˈdɪfrəns/", "n.", "差别"], "between": ["between life and death", "/bɪˈtwiːn laɪf ənd deθ/", "phr.", "生与死之间"], "thanks": ["Thanks to", "/θæŋks tuː/", "phr.", "多亏了"], "knowledge": ["her knowledge", "/hɜː ˈnɒlɪdʒ/", "n.", "她的知识"], "and": ["and", "/ænd/", "conj.", "和"], "quick": ["quick thinking", "/kwɪk ˈθɪŋkɪŋ/", "n.", "快速的思考（反应快）"], "girl": ["one schoolgirl", "/wʌn ˈskuːlɡɜːl/", "n.", "一个女学生"], "able": ["was able to", "/wəz ˈeɪbl tuː/", "phr.", "能够"], "save": ["save", "/seɪv/", "v.", "挽救"], "lives": ["over 100 lives", "/ˈəʊvə wʌn ˈhʌndrəd laɪvz/", "n.", "一百多条生命"]}, "noteOf": {"0": "story", "1": "story", "2": "story", "3": "shows", "4": "how", "5": "lesson", "6": "lesson", "7": "lesson", "8": "mean", "9": "mean", "10": "diff", "11": "diff", "12": "between", "13": "between", "14": "between", "15": "between", "16": "thanks", "17": "thanks", "18": "knowledge", "19": "knowledge", "20": "and", "21": "quick", "22": "quick", "23": "girl", "24": "girl", "25": "able", "26": "able", "27": "able", "28": "save", "29": "lives", "30": "lives", "31": "lives"}, "anat": {}, "actors": {"bal": ["girl", [23, 24], "one schoolgirl"], "folk": ["lives", [29, 30, 31], "over 100 lives"], "chopin": ["lesson", [5, 6, 7], "a single lesson"]}, "routes": {"chopin": {"5": "a single lesson", "6": "a single lesson", "7": "a single lesson"}, "folk": {"12": "between life and death", "13": "between life and death", "14": "between life and death", "15": "between life and death", "28": "save over 100 lives", "29": "save over 100 lives", "30": "save over 100 lives", "31": "save over 100 lives"}, "bal": {"18": "knowledge and quick thinking", "19": "knowledge and quick thinking", "20": "knowledge and quick thinking", "21": "knowledge and quick thinking", "22": "knowledge and quick thinking"}}, "key": "p6", "words": [{"w": "This", "b": [268, 280, 332, 324], "pg": 55, "s": 0.0, "e": 0.76}, {"w": "true", "b": [339, 280, 397, 324], "pg": 55, "s": 0.76, "e": 1.0}, {"w": "story", "b": [404, 280, 475, 324], "pg": 55, "s": 1.0, "e": 1.44}, {"w": "shows", "b": [483, 280, 568, 324], "pg": 55, "s": 1.44, "e": 1.8}, {"w": "how", "b": [576, 280, 635, 324], "pg": 55, "s": 1.8, "e": 2.08}, {"w": "a", "b": [642, 280, 657, 324], "pg": 55, "s": 2.08, "e": 2.24}, {"w": "single", "b": [665, 280, 746, 324], "pg": 55, "s": 2.24, "e": 2.6}, {"w": "lesson", "b": [753, 280, 839, 324], "pg": 55, "s": 2.6, "e": 3.02}, {"w": "could", "b": [847, 280, 924, 324], "pg": 55, "s": 3.02, "e": 3.42}, {"w": "mean", "b": [932, 280, 1008, 324], "pg": 55, "s": 3.42, "e": 3.64}, {"w": "the", "b": [1015, 280, 1060, 324], "pg": 55, "s": 3.64, "e": 3.8}, {"w": "difference", "b": [1068, 280, 1207, 324], "pg": 55, "s": 3.8, "e": 4.12}, {"w": "between", "b": [1215, 280, 1332, 324], "pg": 55, "s": 4.12, "e": 4.4}, {"w": "life", "b": [268, 325, 312, 369], "pg": 55, "s": 4.4, "e": 4.94}, {"w": "and", "b": [322, 325, 373, 369], "pg": 55, "s": 4.94, "e": 5.38}, {"w": "death.", "b": [383, 325, 469, 369], "pg": 55, "s": 5.38, "e": 5.76}, {"w": "Thanks", "b": [479, 325, 584, 369], "pg": 55, "s": 6.08, "e": 6.74}, {"w": "to", "b": [594, 325, 622, 369], "pg": 55, "s": 6.74, "e": 6.92}, {"w": "her", "b": [632, 325, 678, 369], "pg": 55, "s": 6.92, "e": 7.06}, {"w": "knowledge", "b": [688, 325, 838, 369], "pg": 55, "s": 7.06, "e": 7.46}, {"w": "and", "b": [848, 325, 900, 369], "pg": 55, "s": 7.46, "e": 7.8}, {"w": "quick", "b": [910, 325, 986, 369], "pg": 55, "s": 7.8, "e": 8.04}, {"w": "thinking,", "b": [996, 325, 1123, 369], "pg": 55, "s": 8.04, "e": 8.42}, {"w": "one", "b": [1133, 325, 1185, 369], "pg": 55, "s": 8.88, "e": 9.18}, {"w": "schoolgirl", "b": [1195, 325, 1332, 369], "pg": 55, "s": 9.18, "e": 9.8}, {"w": "was", "b": [268, 369, 319, 413], "pg": 55, "s": 9.8, "e": 10.06}, {"w": "able", "b": [327, 369, 384, 413], "pg": 55, "s": 10.06, "e": 10.26}, {"w": "to", "b": [391, 369, 420, 413], "pg": 55, "s": 10.26, "e": 10.42}, {"w": "save", "b": [428, 369, 486, 413], "pg": 55, "s": 10.42, "e": 10.76}, {"w": "over", "b": [493, 369, 554, 413], "pg": 55, "s": 10.76, "e": 11.08}, {"w": "100", "b": [561, 369, 613, 413], "pg": 55, "s": 11.08, "e": 11.66}, {"w": "lives.", "b": [621, 369, 691, 413], "pg": 55, "s": 11.66, "e": 12.28}], "page": 55, "file": "p6.m4a", "marks": [[], []]},
};
// PARA>>
const IS5 = (k) => k === 'p5' && !PARA_DATA.p5 && !!PARA_DATA.p6;          // 肖邦第 5 段走自己的老路；别的课全部走通用的段落数据
const PKEYS = (PARA_DATA.p6 && !PARA_DATA.p5 ? [...Object.keys(PARA_DATA), 'p5'] : Object.keys(PARA_DATA)).sort((a, b) => +a.slice(1) - +b.slice(1)), NP = PKEYS.length;
const START = (() => { try { const q = new URLSearchParams(location.search).get('para'); return q && /^[1-9]$/.test(q) ? 'p' + q : 'p1'; } catch { return 'p1'; } })();          // 打开时从第几段开始（默认第 1 段；?para=5 直接到第 5 段）

export default {
  id: 'u5tsunami',
  fig: 'Section B 1b',
  title: "How One Girl Saved Many Lives（一个女孩救了许多人）",
  flow: 'explore',
  ask: "What can we do to prepare for the worst?",
  need: '跟着朗读，书中间长出一座小剧场；每句读完停下来，点书上的词、点戏里的人。',
  conclusion: { crops: [{ page: 54, rect: [60, 175, 460, 585] }], quote: "I know what’s going to happen! There’s going to be a big wave.", src: "课本 · Unit 5 Section B" },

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
    // ── How One Girl Saved Many Lives（八下 Unit 5 Section B）：2004 年 12 月 26 日早上，泰国普吉岛的海滩。一个地方，不换景。
    //   台子是一块从书页上立起的海岸剖面：海在左边（水边线从前面斜着伸到左后方），沙滩在中间，酒店和右后方的高地在右边。
    //   这一课的巧思：过去进行时是一直在走的背景（游泳的、躺着的、沿水边走的一家人、浪一排排涌来，都在循环），一般过去时是切进来的一下（noticed：Tilly 停步、转身看海）。
    //   had explained：书页上（台子右边）升起一小块更淡更冷的“两周前”的教室，黑板上海底地震 → 浪变高的示意动起来；读完收回，第 6 段 a single lesson 再淡淡亮出来。
    //   be going to：Tilly 指着海喊，远处的海面微微抬起，浪还没来。水墙从左边立起、往右压过来，人群往右后方的高地跑；水拍到酒店的那一刻，妈妈到了高地上。
    const LESSON_SKY = true;
    const LESSON_PHRASE = 0.30;
    const SX = { pops: new Set(), walks: [], clsTail: 0 };
    // ── 尺寸：台面坐标 x 右、z 朝镜头、y 上
    const TS = { H: 0.132, SEA: 0.03, DIR: [0, 0.56, 0.83], CZ: -0.02, RX: 0.36, RZ: 0.235 };
    const tsSS = (t) => t * t * (3 - 2 * t), tsC = (t) => Math.min(1, Math.max(0, t)), tsLerp = (a, b, k) => a + (b - a) * k;
    const tsRk = (T, a, b) => tsSS(tsC((T - a) / (b - a)));          // a…b 之间从 0 平滑到 1
    const tsWin = (T, a, b, c, d) => tsRk(T, a, b) * (1 - tsRk(T, c, d));          // a…b 进、c…d 出
    const tsV = (x, y, z) => new V3(x, y, z);
    const tsSolid = (m, shadow = true) => { m.castShadow = shadow; m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m; };
    const tsFg = (...ms) => { for (const m of ms) m.userData.inkFg = true; return ms[0]; };
    const tsBox = (w, h, d, mat, g, x, y, z, shadow = true) => { const m = tsSolid(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), shadow); m.position.set(x, y, z); g.add(m); return m; };
    const tsNo = (m) => { m.raycast = () => {}; m.userData.noFrame = true; m.userData.noOutline = true; return m; };
    // ── 台子的轮廓：圆角的一块，边上微微起伏
    const tsEdge = (a) => { const c = Math.cos(a), s = Math.sin(a), n = 4, k = 1 + 0.012 * Math.sin(a * 3 + 0.7) + 0.008 * Math.sin(a * 5 + 2.1) + 0.005 * Math.sin(a * 9 + 0.4); return [TS.RX * Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * k, TS.CZ + TS.RZ * Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * k]; };
    const tsIn = (x, z, k = 0.97) => Math.pow(Math.abs(x / TS.RX), 4) + Math.pow(Math.abs((z - TS.CZ) / TS.RZ), 4) < Math.pow(k, 4);
    // ── 水边线：一条斜线，s 沿着水边（往右前方增大），d 是离水边往岸上的距离（海里为负）
    const TSHR = { x0: -0.1, z0: 0, ax: 0.371, az: 0.928, nx: 0.928, nz: -0.371 };
    const tsWig = (s) => 0.012 * Math.sin(s * 9 + 0.8) + 0.005 * Math.sin(s * 21 + 0.3);
    const tsS = (x, z) => (x - TSHR.x0) * TSHR.ax + (z - TSHR.z0) * TSHR.az;
    const tsD = (x, z) => (x - TSHR.x0) * TSHR.nx + (z - TSHR.z0) * TSHR.nz + tsWig(tsS(x, z));
    const tsAt = (s, d) => { const l = d - tsWig(s); return [TSHR.x0 + s * TSHR.ax + l * TSHR.nx, TSHR.z0 + s * TSHR.az + l * TSHR.nz]; };
    const YAW_ON = Math.atan2(TSHR.ax, TSHR.az), YAW_SEA = Math.atan2(-TSHR.nx, -TSHR.nz);          // 沿水边往前走的朝向、面朝大海的朝向
    // ── 地形：海床往外海落下去；沙滩从水边缓缓升高到后面的平地；右后方一块高地（安全的地方）
    const tsHill = (x, z) => 0.075 * tsSS(tsC((x - 0.13) / 0.12)) * tsSS(tsC((0.11 - z) / 0.12)) * (1 + 0.08 * Math.sin(x * 23 + z * 11))
      + 0.076 * tsRk(x, 0.14, 0.21) * (1 - tsRk(z, -0.22, -0.085));
    const tsLand = (x, z) => {
      const d = tsD(x, z); let y;
      if (d < 0) y = Math.max(0.005, TS.SEA - 0.003 + d * 0.25);
      else y = TS.SEA - 0.003 + 0.12 * Math.min(d, 0.07) + 0.035 * Math.max(0, Math.min(d, 0.3) - 0.07) + 0.004 * tsSS(tsC((d - 0.25) / 0.1));
      return y + tsHill(x, z);
    };
    // ── 酒店：右边，斜着朝向大海
    const THT = { cx: 0.08, cz: -0.155, yaw: -0.55, W: 0.22, D: 0.055, FH: 0.04, n: 3, y0: 0.05 };
    THT.c = Math.cos(THT.yaw); THT.s = Math.sin(THT.yaw);
    const tsHL = (lx, lz) => [THT.cx + lx * THT.c + lz * THT.s, THT.cz - lx * THT.s + lz * THT.c];          // 酒店本地坐标 → 台面
    const tsLH = (x, z) => { const dx = x - THT.cx, dz = z - THT.cz; return [dx * THT.c - dz * THT.s, dx * THT.s + dz * THT.c]; };
    const tsGround = (x, z) => { const [lx, lz] = tsLH(x, z); return Math.abs(lx) < THT.W / 2 + 0.015 && lz > THT.D / 2 - 0.002 && lz < THT.D / 2 + 0.034 ? THT.y0 + 0.006 : tsLand(x, z); };          // 人脚下：平台上是平台面
    // ── 海：一排排浪往岸上卷（往 +d），浪尖有一团团白沫；整片海可以抬高；水墙是一道从外海压过来的高墙
    const WV = { n: 7, sp: 0.062, d0: -0.38 };
    const TSW = { h: 0, w: 0 };
    const SEA = { ph: 0, speed: 0.022, amp: 0.0045, rise: 0, swash: 0.0013, froth: 0, foam0: 0.3, lift: 0, wall: 0, wallD: -0.3 };
    const tsCrest = (k, s) => WV.d0 + ((SEA.ph + k * WV.sp) % (WV.n * WV.sp)) + 0.009 * Math.sin(s * 8.3 + k * 1.9) + 0.005 * Math.sin(s * 19 + k * 2.7);
    const tsWater = (x, z, t) => {
      const d = tsD(x, z), s = tsS(x, z); let h = 0;
      if (d < 0.03) { const env = tsSS(tsC((0.02 - d) / 0.07)) * (0.65 + 0.35 * tsSS(tsC((d + 0.26) / 0.2))); if (env > 0.001) { for (let k = 0; k < WV.n; k++) { const u = d - tsCrest(k, s); h += Math.exp(-(u * u) / (u > 0 ? 0.00007 : 0.0009)); } h *= env; } }
      TSW.h = h; TSW.w = 0;
      let y = TS.SEA + SEA.rise + SEA.swash * Math.sin(t * 1.25) + SEA.amp * h + 0.0005 * Math.sin(x * 41 + t * 2.1) * Math.sin(z * 33 - t * 1.4);
      if (SEA.lift > 0) y += SEA.lift * tsSS(tsC((-d - 0.1) / 0.13));          // 远处的海面微微抬起
      if (SEA.wall > 0) { const u = d - SEA.wallD, e = Math.exp(-(u * u) / (u > 0 ? 0.00012 : 0.004)); y += SEA.wall * e * (1 + 0.06 * Math.sin(s * 13 + t * 2)); TSW.w = e * tsC(SEA.wall / 0.05); }          // 水墙：朝岸的一面很陡，背后拖得很长
      return y;
    };
    // ── 材质
    const WCOL = { tr: [0.13, 0.25, 0.33], cr: [0.32, 0.5, 0.58] };          // 浪谷、浪背的颜色（线性）
    const MEMC = new THREE.Color(0xcdd8e3);
    const tsMem = (hex) => new THREE.Color(hex).lerp(MEMC, 0.5).getHex();          // 回忆的颜色：更淡、更冷
    const tsMats = () => {
      const T = (SX.mat = {});
      const sand = canvasTex(640, 420, (x, w, h) => {          // 沙滩、湿沙、草地、高地的颜色按地形画出来
        const id = x.createImageData(w, h), d = id.data;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
          const X = -0.5 + i / w, Z = TS.CZ - 0.33 + (j / h) * 0.66, dd = tsD(X, Z), hill = tsHill(X, Z), n = Math.sin(i * 0.9 + j * 0.37) * Math.sin(j * 0.61 - i * 0.23);
          let c = [236, 226, 203];
          const wet = tsSS(tsC(1 - dd / 0.05)); c = c.map((v, q) => v + ([206, 192, 162][q] - v) * wet);
          const grass = tsSS(tsC((dd - 0.34 + 0.012 * Math.sin(Z * 23) + 0.008 * Math.sin(X * 51)) / 0.03)), g2 = tsSS(tsC(hill / 0.04));
          c = c.map((v, q) => v + ([186, 196, 164][q] - v) * grass); c = c.map((v, q) => v + ([160, 176, 140][q] - v) * g2);
          const k = (j * w + i) * 4; d[k] = c[0] + n * 5; d[k + 1] = c[1] + n * 5; d[k + 2] = c[2] + n * 4; d[k + 3] = 255;
        }
        x.putImageData(id, 0, 0);
      });
      sand.flipY = false;
      T.land = tsFg(M(0xffffff, 0.95, { map: sand })); T.land.userData.inkKeepTextures = true;
      T.cut = tsFg(M(0xffffff, 0.95, { map: canvasTex(512, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d9c7a2'); g.addColorStop(0.35, '#bfa57e'); g.addColorStop(1, '#8e7558'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,60,40,0.18)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { x.beginPath(); const y0 = h * (0.12 + i * 0.1); x.moveTo(0, y0); for (let u = 0; u <= w; u += 16) x.lineTo(u, y0 + 4 * Math.sin(u * 0.03 + i)); x.stroke(); } }, [6, 1]) })); T.cut.userData.inkKeepTextures = true;          // 地的切面：一层层沙土
      T.water = tsFg(M(0xffffff, 0.38, { vertexColors: true }));          // 海面：灰蓝，浪谷深、浪背浅，浪尖起白沫（按顶点上色）
      T.waterCut = tsFg(M(0x5d8396, 0.5, { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));          // 海的切面：深一层的蓝
      T.foam = tsFg(M(0xfbfbf7, 0.9));          // 白沫
      T.wall = tsFg(M(0xf1eee6, 0.85)); T.trim = tsFg(M(0xd8d0c0, 0.8)); T.glass = tsFg(M(0x46545e, 0.35)); T.wood = tsFg(M(0x6e5038, 0.7)); T.roof = tsFg(M(0x8a6658, 0.75)); T.roofD = tsFg(M(0x6f5248, 0.75));
      T.stone = tsFg(M(0xd6cfc2, 0.9)); T.dark = tsFg(M(0x2e3236, 0.6));
      T.trunk = envM(0xbcae98, 0.9); T.frond = envM(0xa2b89c, 0.85); T.frondD = envM(0x93ab8e, 0.85); T.nut = envM(0x9c8e72, 0.8); T.tree = envM(0xaabda2, 0.9); T.treeD = envM(0x9cb195, 0.9);
      T.pole = tsFg(M(0xe9e4da, 0.6)); T.lounger = tsFg(M(0xf2efe8, 0.7)); T.cushion = tsFg(M(0x9fb2b8, 0.85)); T.towel = tsFg(M(0xd9c48f, 0.9));
      T.shade = tsFg(M(0xffffff, 0.85, { side: THREE.DoubleSide, map: canvasTex(256, 32, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f3efe6' : '#7f9fa8'; x.fillRect((i * w) / 8, 0, w / 8 + 1, h); } }) })); T.shade.userData.inkKeepTextures = true;
      T.book = tsFg(M(0x9a5a48, 0.8)); T.page = tsFg(M(0xf4f0e6, 0.9));
      T.whistle = tsFg(M(0xc8282c, 0.45)); T.radio = tsFg(M(0x2a2c30, 0.5)); T.screen = tsFg(M(0x223038, 0.4, { emissive: 0x9fe0ff, emissiveIntensity: 0 }));
      T.cap = tsFg(M(0x253246, 0.7));
      // 回忆里的教室
      T.mFloor = tsFg(M(tsMem(0xc9ad87), 0.85)); T.mWall = tsFg(M(tsMem(0xece6da), 0.9)); T.mDesk = tsFg(M(tsMem(0xb48c62), 0.75)); T.mLeg = tsFg(M(tsMem(0x6e6a66), 0.5));
      TBD.tex = new THREE.CanvasTexture(TBD.c); TBD.tex.colorSpace = THREE.SRGBColorSpace; TBD.tex.anisotropy = 8;
      T.board = tsFg(M(0xffffff, 0.9, { map: TBD.tex })); T.board.userData.inkKeepTextures = true;
    };
    // ── 黑板：海底地震 → 浪变高的示意（粉笔画）
    const TBD = { c: document.createElement('canvas'), key: '' }; TBD.c.width = 512; TBD.c.height = 256;
    const tsBoard = (q, wv, word) => {
      const key = [q.toFixed(2), wv.toFixed(2), word ? 1 : 0].join('|'); if (key === TBD.key) return; TBD.key = key;
      const x = TBD.c.getContext('2d'), w = 512, h = 256; x.fillStyle = '#4c5d58'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(240,244,240,0.9)'; x.fillStyle = 'rgba(240,244,240,0.9)'; x.lineWidth = 4; x.lineCap = 'round'; x.lineJoin = 'round';
      const sea = h * 0.4, bed = h * 0.82, fx = w * 0.3, jolt = q * h * 0.07, shake = q > 0 && q < 1 ? Math.sin(q * 40) * 3 : 0;
      // 海岸：右边的沙滩斜上去
      x.beginPath(); x.moveTo(w * 0.78, bed); x.lineTo(w * 0.97, sea - h * 0.12); x.stroke();
      // 海底：断层左边一块被顶起来
      x.beginPath(); x.moveTo(w * 0.03, bed - jolt + shake); x.lineTo(fx, bed - jolt + shake); x.lineTo(fx + 8, bed); x.lineTo(w * 0.78, bed); x.stroke();
      if (q > 0.05) { x.lineWidth = 3; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(fx, bed - jolt * 0.5, 14 + i * 12, Math.PI * 1.15, Math.PI * 1.85); x.globalAlpha = q * (1 - i * 0.25); x.stroke(); } x.globalAlpha = 1; x.lineWidth = 4; x.beginPath(); x.moveTo(fx - 4, bed - jolt - 10); x.lineTo(fx + 4, bed - jolt + 2); x.lineTo(fx - 3, bed + 6); x.lineTo(fx + 6, bed + 16); x.stroke(); }          // 震动的弧线、裂缝
      // 海面：一道浪从断层上方出发，越靠岸越高
      const wx = fx + wv * w * 0.42, wh = wv > 0 ? h * (0.03 + 0.2 * wv * wv) : 0, ww = w * (0.07 - 0.02 * wv);
      x.beginPath(); x.moveTo(w * 0.03, sea); for (let u = w * 0.03; u <= w * 0.9; u += 4) { const k = (u - wx) / ww; x.lineTo(u, sea - wh * Math.exp(-k * k * (k > 0 ? 3 : 1))); } x.stroke();
      if (wv > 0.2) { x.beginPath(); for (let i = 0; i < 3; i++) { x.moveTo(wx - ww * 1.6 - i * 16, sea - wh * 0.3); x.lineTo(wx - ww * 1.1 - i * 16, sea - wh * 0.3); } x.stroke(); x.beginPath(); x.moveTo(wx + ww * 0.5, sea - wh * 0.8); x.lineTo(wx + ww * 1.3, sea - wh * 0.8); x.lineTo(wx + ww * 1.05, sea - wh * 0.8 - 10); x.moveTo(wx + ww * 1.3, sea - wh * 0.8); x.lineTo(wx + ww * 1.05, sea - wh * 0.8 + 10); x.stroke(); }          // 浪往岸边走的方向
      if (word) { x.font = 'italic 44px Georgia, serif'; x.textAlign = 'left'; x.fillText('tsunami', w * 0.06, h * 0.2); }
      if (TBD.tex) TBD.tex.needsUpdate = true;
    };
    // ── 台子：地形顶面 + 一圈切面；海面是另一张同样轮廓的网，比地高的地方就看得见水
    const TSNS = 260, TSNR = 56;
    const tsPolar = (inset, hf) => {
      const pos = [], idx = [], uv = [], XZ = [];
      const add = (x, z) => { const y = hf(x, z); pos.push(x, y, z); uv.push(x + 0.5, (z - (TS.CZ - 0.33)) / 0.66); XZ.push(x, z); };
      add(0, TS.CZ);
      for (let r = 1; r <= TSNR; r++) for (let i = 0; i < TSNS; i++) { const a = (i / TSNS) * Math.PI * 2, [ex, ez] = tsEdge(a), t = Math.pow(r / TSNR, 0.85) * inset; add(ex * t, TS.CZ + (ez - TS.CZ) * t); }
      for (let i = 0; i < TSNS; i++) idx.push(0, 1 + ((i + 1) % TSNS), 1 + i);
      for (let r = 1; r < TSNR; r++) for (let i = 0; i < TSNS; i++) { const a0 = 1 + (r - 1) * TSNS + i, a1 = 1 + (r - 1) * TSNS + ((i + 1) % TSNS), b0 = a0 + TSNS, b1 = a1 + TSNS; idx.push(a0, a1, b1, a0, b1, b0); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      return { geo, XZ };
    };
    const tsSkirt = (inset, topY, mat) => {          // 轮廓上一圈竖直的切面：从顶面落到书页
      const pos = [], uv = [], idx = []; let L = 0, prev = null;
      for (let i = 0; i <= TSNS; i++) { const a = (i / TSNS) * Math.PI * 2, [ex, ez] = tsEdge(a), x = ex * inset, z = TS.CZ + (ez - TS.CZ) * inset; if (prev) L += Math.hypot(x - prev[0], z - prev[1]); prev = [x, z]; const y = topY(x, z); pos.push(x, y, z, x, 0, z); uv.push(L * 3, y / 0.16, L * 3, 0); }
      for (let i = 0; i < TSNS; i++) { const a = i * 2; idx.push(a, a + 3, a + 1, a, a + 2, a + 3); }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; m.raycast = () => {}; m.userData.noFrame = true; return m;
    };
    const BLOB = new THREE.IcosahedronGeometry(1, 1);
    const tsBlob = (g) => { const m = tsSolid(new THREE.Mesh(BLOB, SX.mat.foam), false); m.userData.noOutline = true; m.visible = false;
      const anchor = joint(g); anchor.add(m); return m;
    };
    const tsBuildGround = (g) => {
      const T = SX.mat, L = tsPolar(1, tsLand);
      const sand = [], hill = [], indices = L.geo.index.array, points = L.geo.attributes.position;
      for (let i = 0; i < indices.length; i += 3) {
        const a = indices[i], b = indices[i + 1], c = indices[i + 2];
        const x = (points.getX(a) + points.getX(b) + points.getX(c)) / 3;
        const z = (points.getZ(a) + points.getZ(b) + points.getZ(c)) / 3;
        (tsHill(x, z) > 0.017 ? hill : sand).push(a, b, c);
      }
      const hillGeo = L.geo.clone();
      hillGeo.setIndex(hill); L.geo.setIndex(sand);
      SX.landTop = tsNo(new THREE.Mesh(L.geo, T.land));
      SX.highGround = tsNo(new THREE.Mesh(hillGeo, T.land));
      for (const m of [SX.landTop, SX.highGround]) { m.receiveShadow = true; g.add(m); }
      SX.landCut = tsSkirt(1, tsLand, T.cut); g.add(SX.landCut);
      const W = tsPolar(0.997, () => TS.SEA); SX.wXZ = W.XZ; SX.waterGeo = W.geo; W.geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(W.XZ.length / 2 * 3).fill(0.6), 3));
      SX.water = tsNo(new THREE.Mesh(W.geo, T.water)); SX.water.receiveShadow = true; g.add(SX.water);
      SX.waterCut = tsNo(tsSkirt(0.997, () => TS.SEA, T.waterCut)); g.add(SX.waterCut);
      // 浪尖上的白沫：每排浪一串一团团鼓起来的泡沫；水墙顶上一串大的；水边一道细细的白线
      SX.foamG = joint(g); SX.wallG = joint(g);
      SX.crestFoam = []; for (let k = 0; k < WV.n; k++) { const row = []; for (let j = 0; j < 30; j++) row.push({ m: tsBlob(SX.foamG), s: -0.33 + (0.56 * (j + 0.5)) / 30 + 0.006 * Math.sin(j * 7.1 + k), r: 0.7 + 0.3 * Math.sin(j * 3.7 + k * 1.3), dd: 0.003 * Math.sin(j * 5.3 + k) }); SX.crestFoam.push(row); }
      SX.wallFoam = []; for (let j = 0; j < 24; j++) SX.wallFoam.push({ m: tsBlob(SX.wallG), s: -0.34 + (0.6 * (j + 0.5)) / 24, r: 0.7 + 0.3 * Math.sin(j * 2.9) });
      SX.splash = []; for (let j = 0; j < 12; j++) SX.splash.push({ m: tsBlob(g), lx: -THT.W / 2 + (THT.W * (j + 0.5)) / 12, r: 0.7 + 0.3 * Math.sin(j * 4.1) });
      const n = 120, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3 * 3), idx = []; for (let j = 0; j < n - 1; j++) for (let r = 0; r < 2; r++) { const a = j * 3 + r, b = (j + 1) * 3 + r; idx.push(a, b, a + 1, a + 1, b, b + 1); } geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
      SX.shoreFoam = tsNo(new THREE.Mesh(geo, T.foam)); SX.shoreFoam.frustumCulled = false; g.add(SX.shoreFoam); SX.shoreN = n;
    };
    const tsNoise = (x, t) => 0.5 + 0.5 * Math.sin(x * 37 + t * 0.9) * Math.sin(x * 13 - t * 0.6 + 1.3);
    const tsSeaFar = () => {          // 只和点的位置有关，一次算好：哪些是离岸 0.12 以外的远海点（不起水墙时是平的、浪谷色），哪些点和三角形每帧要重算法线（碰到岸边那一圈的）
      if (SX.seaFar && SX.seaFar.geo === SX.waterGeo) return SX.seaFar;
      const XZ = SX.wXZ, n = XZ.length / 2, far = new Uint8Array(n), inV = new Uint8Array(n), idx = SX.waterGeo.index.array;
      for (let i = 0; i < n; i++) far[i] = tsD(XZ[2 * i], XZ[2 * i + 1]) > 0.12 ? 1 : 0;
      for (let f = 0; f < idx.length; f += 3) if (!(far[idx[f]] && far[idx[f + 1]] && far[idx[f + 2]])) inV[idx[f]] = inV[idx[f + 1]] = inV[idx[f + 2]] = 1;
      const F = [], V = []; for (let f = 0; f < idx.length; f += 3) if (inV[idx[f]] || inV[idx[f + 1]] || inV[idx[f + 2]]) F.push(f); for (let i = 0; i < n; i++) if (inV[i]) V.push(i);
      return (SX.seaFar = { geo: SX.waterGeo, far, inV, F: Uint32Array.from(F), V: Uint32Array.from(V), st: new Uint8Array(n), flat: NaN, acc: new Float32Array(n * 3), wall: true });
    };
    const tsSeaNormals = (geo, S) => {          // 只重算岸边那一圈的法线：和 three.js 的 computeVertexNormals 同样的算式、同样的顺序、同样按 float 存，结果一位不差；其余远海点的法线一直朝上，不用动
      const P = geo.attributes.position.array, N = geo.attributes.normal, NA = N.array, idx = geo.index.array, A = S.acc, inV = S.inV;
      for (const v of S.V) { A[3 * v] = 0; A[3 * v + 1] = 0; A[3 * v + 2] = 0; }
      for (const f of S.F) {
        const a = idx[f], b = idx[f + 1], c = idx[f + 2], bx = P[3 * b], by = P[3 * b + 1], bz = P[3 * b + 2];
        const cbx = P[3 * c] - bx, cby = P[3 * c + 1] - by, cbz = P[3 * c + 2] - bz, abx = P[3 * a] - bx, aby = P[3 * a + 1] - by, abz = P[3 * a + 2] - bz;
        const nx = cby * abz - cbz * aby, ny = cbz * abx - cbx * abz, nz = cbx * aby - cby * abx;
        if (inV[a]) { A[3 * a] += nx; A[3 * a + 1] += ny; A[3 * a + 2] += nz; }
        if (inV[b]) { A[3 * b] += nx; A[3 * b + 1] += ny; A[3 * b + 2] += nz; }
        if (inV[c]) { A[3 * c] += nx; A[3 * c + 1] += ny; A[3 * c + 2] += nz; }
      }
      for (const v of S.V) { const x = A[3 * v], y = A[3 * v + 1], z = A[3 * v + 2], k = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); NA[3 * v] = x * k; NA[3 * v + 1] = y * k; NA[3 * v + 2] = z * k; }
      N.needsUpdate = true;
    };
    const tsSeaTick = (t, dt) => {          // 每帧：海面高度、法线、切面顶边、白沫
      SEA.ph += dt * SEA.speed;
      const p = SX.waterGeo.attributes.position, XZ = SX.wXZ, n = p.count, flat = TS.SEA + SEA.rise;
      const col = SX.waterGeo.attributes.color, fr0 = SEA.froth, am = Math.max(0.001, SEA.amp);
      const S = tsSeaFar(), calm = SEA.wall <= 0;
      for (let i = 0; i < n; i++) {
        if (calm && S.far[i]) { if (!S.st[i] || S.flat !== flat) { p.setY(i, flat); if (!S.st[i]) col.setXYZ(i, WCOL.tr[0], WCOL.tr[1], WCOL.tr[2]); S.st[i] = 1; } continue; }          // 远海：平的、浪谷色（原来那样算出来也正好是这个），没变就不再写
        S.st[i] = 0;
        const x = XZ[2 * i], z = XZ[2 * i + 1]; let y, h = 0, w = 0; y = tsWater(x, z, t); h = TSW.h; w = TSW.w; p.setY(i, y);
        const hn = tsC(h * 0.9), fm = tsC((SEA.foam0 * 0.5 + fr0) * tsSS(tsC((hn - 0.62) / 0.3)) * (0.55 + 0.45 * tsNoise(x * 3 + z * 2, t * 0.5)) + w * tsSS(tsC((w - 0.55) / 0.35))), c0 = WCOL;
        let r = c0.tr[0] + (c0.cr[0] - c0.tr[0]) * hn, g = c0.tr[1] + (c0.cr[1] - c0.tr[1]) * hn, b = c0.tr[2] + (c0.cr[2] - c0.tr[2]) * hn; r += (0.98 - r) * fm; g += (0.98 - g) * fm; b += (0.97 - b) * fm; col.setXYZ(i, r, g, b); }
      col.needsUpdate = true;
      p.needsUpdate = true; if (!calm || S.wall) SX.waterGeo.computeVertexNormals(); else tsSeaNormals(SX.waterGeo, S);          // 起水墙时（和刚落下来那一帧）整片算
      S.flat = flat; S.wall = !calm;
      { const q = SX.waterCut.geometry.attributes.position, base = 1 + (TSNR - 1) * TSNS; for (let i = 0; i <= TSNS; i++) q.setY(i * 2, p.getY(base + (i % TSNS))); q.needsUpdate = true; }
      const fr = SEA.froth;
      SX.crestFoam.forEach((row, k) => row.forEach((B, j) => {          // 浪尖的泡沫：平常只有靠岸的浪尖有一点；起白沫时每排浪都盖上一团团厚的
        const dc = tsCrest(k, B.s) + 0.002 + B.dd, [x, z] = tsAt(B.s, dc), wy = tsWater(x, z, t), near = tsSS(tsC((dc + 0.14) / 0.14)), lump = tsNoise(B.s * 1.3 + k * 2.1, t * 0.7);
        const r = (0.001 + 0.002 * near) * SEA.foam0 * B.r + fr * (0.0016 + 0.0052 * Math.pow(lump, 1.4)) * B.r * (0.55 + 0.45 * near);
        const ok = r > 0.0012 && tsIn(x, z, 0.955) && tsLand(x, z) < wy - 0.001 && dc < 0.02; B.m.visible = ok;
        if (ok) { B.m.position.set(x, wy + r * 0.1, z); B.m.scale.set(r * 1.2, r * 0.55, r * 2.6); B.m.rotation.y = YAW_ON + B.dd * 60; }
      }));
      SX.wallFoam.forEach((B, j) => { const dc = SEA.wallD + 0.002, [x, z] = tsAt(B.s, dc), ok = SEA.wall > 0.004 && tsIn(x, z, 0.96); B.m.visible = ok; if (ok) { const wy = tsWater(x, z, t), r = (0.004 + 0.07 * SEA.wall) * B.r * (0.85 + 0.15 * Math.sin(t * 3 + j)); B.m.position.set(x, wy - r * 0.2, z); B.m.scale.set(r * 1.4, r * 0.8, r * 1.2); } });
      { const a = SX.shoreFoam.geometry.attributes.position, N = SX.shoreN;          // 水边线：从海里往岸上找水面和沙面相交的地方
        let first = -1, last = -1;
        for (let j = 0; j < N; j++) { const s = -0.34 + (0.62 * j) / (N - 1); let d = -0.06; for (let i = 0; i < 50 && d < 0.4; i++) { const [x, z] = tsAt(s, d); if (tsLand(x, z) > tsWater(x, z, t)) break; d += 0.006; } let lo = d - 0.006, hi = d; for (let i = 0; i < 5; i++) { const m = (lo + hi) / 2, [x, z] = tsAt(s, m); if (tsLand(x, z) > tsWater(x, z, t)) hi = m; else lo = m; }
          const dl = (lo + hi) / 2, w = 0.0022 + 0.003 * tsNoise(s * 1.7, t * 1.3) + fr * 0.003, [x0, z0] = tsAt(s, dl - w * 0.6), [x1, z1] = tsAt(s, dl), [x2, z2] = tsAt(s, dl + w * 0.4), inside = tsIn(x1, z1, 0.977);
          if (inside && first < 0) first = j;
          if (inside) last = j;
          a.setXYZ(j * 3, x0, tsWater(x0, z0, t) + 0.0006, z0);
          a.setXYZ(j * 3 + 1, x1, tsLand(x1, z1) + 0.0012 + fr * 0.001, z1);
          a.setXYZ(j * 3 + 2, x2, tsLand(x2, z2) + 0.0008, z2);
        }
        SX.shoreFoam.geometry.setDrawRange(Math.max(0, first) * 12, Math.max(0, last - first) * 12);
        SX.shoreFoam.visible = first >= 0 && SEA.rise < 0.012;
        a.needsUpdate = true; SX.shoreFoam.geometry.computeVertexNormals(); }
      { const k = SX.hitK || 0; SX.splash.forEach((B, j) => { const ok = k > 0.01 && k < 0.99; B.m.visible = ok; if (ok) { const u = tsC(k * 1.15 - (j % 3) * 0.05), up = Math.sin(Math.PI * u), r = 0.009 * B.r * (0.4 + up), [x, z] = tsHL(B.lx, THT.D / 2 + 0.04 - 0.02 * u); B.m.position.set(x, THT.y0 + 0.012 + 0.06 * up * B.r, z); B.m.scale.set(r * 1.3, r, r * 1.1); } }); }          // 水拍到酒店：一排浪花扑上墙
    };
    // ── 酒店：三层白楼，每层一排木栏杆的阳台，泰式的四坡屋顶；中间一座更陡的山墙门廊；前面一块石头平台
    const tsHipRoof = (w, d, h, mat) => {
      const r = (w - d) / 2, P = [[-w / 2, 0, -d / 2], [w / 2, 0, -d / 2], [w / 2, 0, d / 2], [-w / 2, 0, d / 2], [-r, h, 0], [r, h, 0]];
      const F = [[3, 2, 5], [3, 5, 4], [1, 0, 4], [1, 4, 5], [2, 1, 5], [0, 3, 4]], pos = [];
      for (const f of F) for (const i of f) pos.push(...P[i]);
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); return tsSolid(new THREE.Mesh(geo, mat));
    };
    const tsHotel = () => {
      const T = SX.mat, g = new THREE.Group(), W = THT.W, D = THT.D, y0 = THT.y0;
      { const b = tsBox(W + 0.03, y0 + 0.006, D + 0.038, T.stone, g, 0, (y0 + 0.006) / 2, 0.015); SX.terrace = b; }          // 墙基和前面的石头平台
      for (let s = 0; s < 2; s++) tsBox(0.05, y0 - 0.004 - s * 0.006, 0.01, T.stone, g, 0, (y0 - 0.004 - s * 0.006) / 2, D / 2 + 0.039 + s * 0.009);          // 台阶
      const Y = y0 + 0.006, bays = 5, bw = W / bays, x0 = -W / 2, z1 = D / 2;
      SX.hotelBody = tsBox(W, THT.FH * THT.n, D, T.wall, g, 0, Y + (THT.FH * THT.n) / 2, 0);
      for (let f = 0; f < THT.n; f++) {
        const fy = Y + f * THT.FH;
        tsBox(W + 0.006, 0.004, D + 0.006, T.trim, g, 0, fy + THT.FH, 0);
        for (let b = 0; b < bays; b++) {
          const bx = x0 + bw * (b + 0.5);
          if (f === 0 && b === 2) continue;
          const windowPane = tsBox(bw * 0.62, THT.FH * 0.62, 0.003, T.glass, g, bx, fy + THT.FH * 0.4, z1 + 0.001);
          if (f === THT.n - 1 && b === 0) SX.hotelWindow = windowPane;
          if (f > 0) { tsBox(bw * 0.86, 0.003, 0.014, T.trim, g, bx, fy + 0.002, z1 + 0.007); tsBox(bw * 0.86, 0.012, 0.0025, T.wood, g, bx, fy + 0.009, z1 + 0.0135); for (const s of [-1, 1]) tsBox(0.0025, 0.012, 0.014, T.wood, g, bx + s * bw * 0.43, fy + 0.009, z1 + 0.007); }
        }
      }
      tsBox(bw - 0.004, THT.FH * 0.85, 0.003, T.dark, g, 0, Y + THT.FH * 0.43, z1 + 0.001);          // 底层门廊：深色的厅
      for (const s of [-1, 1]) tsBox(0.006, THT.FH, 0.006, T.wall, g, s * bw * 0.5, Y + THT.FH / 2, z1 + 0.012);
      const top = Y + THT.FH * THT.n + 0.002;
      tsBox(W + 0.03, 0.005, D + 0.03, T.roofD, g, 0, top + 0.002, 0);
      const roof = tsHipRoof(W + 0.026, D + 0.026, 0.045, T.roof); roof.position.set(0, top + 0.0045, 0); g.add(roof); SX.hotelRoof = roof;
      { const sh = new THREE.Shape(); sh.moveTo(-0.042, 0); sh.lineTo(0.042, 0); sh.lineTo(0, 0.062); sh.closePath(); const geo = new THREE.ExtrudeGeometry(sh, { depth: D * 0.7, bevelEnabled: false }); geo.translate(0, 0, -D * 0.35); const gb = tsSolid(new THREE.Mesh(geo, T.roof)); gb.position.set(0, top + 0.002, D * 0.38); g.add(gb);
        const tri = new THREE.Shape(); tri.moveTo(-0.036, 0); tri.lineTo(0.036, 0); tri.lineTo(0, 0.053); tri.closePath(); const fc = tsSolid(new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.002, bevelEnabled: false }), T.wood)); fc.position.set(0, top + 0.005, D * 0.73 + 0.001); g.add(fc);
        for (const s of [-1, 1]) { const fin = tsBox(0.003, 0.016, 0.003, T.roofD, g, s * 0.04, top + 0.01, D * 0.73 + 0.003); fin.rotation.z = s * -0.5; } }
      g.position.set(THT.cx, 0, THT.cz); g.rotation.y = THT.yaw;
      return g;
    };
    // ── 椰子树、树、遮阳伞、躺椅
    const tsFrond = (len, wid, droop, mat) => {
      const geo = new THREE.BoxGeometry(len, 0.0014, wid, 12, 1, 2); geo.translate(len / 2, 0, 0);
      const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / len, z = p.getZ(i), tp = Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.95)), 0.6); p.setZ(i, z * Math.max(0.1, tp)); p.setY(i, p.getY(i) + 0.3 * len * u - droop * len * u * u - Math.abs(z) * 0.5); }
      geo.computeVertexNormals(); return tsSolid(new THREE.Mesh(geo, mat), false);
    };
    const tsPalm = (x, z, h, lean = 0.25, rot = 0) => {
      const T = SX.mat, g = new THREE.Group(), seg = 9, pts = [];
      for (let i = 0; i <= seg; i++) { const u = i / seg; pts.push(tsV(Math.sin(lean) * h * u * u * 0.9, h * u, 0)); }
      for (let i = 0; i < seg; i++) { const a = pts[i], b = pts[i + 1], L = a.distanceTo(b), r0 = 0.0042 - 0.0018 * (i / seg), c = tsSolid(new THREE.Mesh(new THREE.CylinderGeometry(r0 * 0.92, r0, L * 1.04, 8), T.trunk)); c.position.copy(a).lerp(b, 0.5); c.quaternion.setFromUnitVectors(tsV(0, 1, 0), b.clone().sub(a).normalize()); g.add(c); }
      const top = pts[seg], crown = joint(g, top.x, top.y, top.z);
      for (let i = 0; i < 8; i++) { const f = tsFrond(h * (0.33 + 0.05 * (i % 3)), h * 0.06, 1.1 + 0.25 * (i % 2), i % 2 ? T.frond : T.frondD); f.rotation.set(0, (i / 8) * Math.PI * 2 + 0.3, 0.15); crown.add(f); }
      for (let i = 0; i < 3; i++) { const n = tsSolid(new THREE.Mesh(new THREE.SphereGeometry(0.0042, 8, 6), T.nut), false); n.position.set(Math.cos(i * 2.1) * 0.004, -0.004, Math.sin(i * 2.1) * 0.004); crown.add(n); }
      g.position.set(x, tsLand(x, z) - 0.002, z); g.rotation.y = rot; return g;
    };
    const tsTree = (x, z, r) => { const T = SX.mat, g = new THREE.Group(); tsBox(0.004, r * 1.2, 0.004, T.trunk, g, 0, r * 0.6, 0); for (const [dx, dy, dz, s, m] of [[0, 1.5, 0, 1, T.tree], [-0.55, 1.15, 0.2, 0.75, T.treeD], [0.5, 1.2, -0.15, 0.7, T.tree], [0.1, 1.95, -0.1, 0.62, T.treeD]]) { const b = tsSolid(new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), m)); b.position.set(dx * r, dy * r, dz * r); b.scale.y = 0.85; g.add(b); } g.position.set(x, tsLand(x, z) - 0.003, z); return g; };
    const tsParasol = (x, z, tilt = 0.12) => { const T = SX.mat, g = new THREE.Group(); const p = tsSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0013, 0.0013, 0.115, 6), T.pole)); p.position.y = 0.0575; g.add(p); const c = tsSolid(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.018, 16, 1, true), T.shade)); c.position.y = 0.113; g.add(c); g.rotation.z = tilt; g.position.set(x, tsLand(x, z), z); return g; };
    const tsLounger = (x, z, yaw) => { const T = SX.mat, g = new THREE.Group(), y = 0.016; tsBox(0.075, 0.004, 0.026, T.lounger, g, 0.012, y, 0); tsBox(0.072, 0.004, 0.023, T.cushion, g, 0.012, y + 0.004, 0); const bk = joint(g, -0.024, y + 0.003, 0); bk.rotation.z = -0.87; tsBox(0.04, 0.004, 0.026, T.lounger, bk, -0.02, 0, 0); tsBox(0.038, 0.004, 0.023, T.cushion, bk, -0.019, 0.004, 0); for (const sx of [-0.022, 0.045]) for (const sz of [-1, 1]) tsBox(0.003, y, 0.003, T.lounger, g, sx, y / 2, sz * 0.011); g.position.set(x, tsLand(x, z), z); g.rotation.y = yaw; return g; };
    // ── 人
    const tsPerson = (H, o = {}) => {
      const mats = [], mk = (c, r = 0.8, e = {}) => { const m = M(o.mem ? tsMem(c) : c, r, e); mats.push(m); return m; };
      const skin = mk(o.skin ?? 0xeac7a6, 0.62), top = mk(o.top ?? 0x34506f, 0.85), legs = o.legs != null ? mk(o.legs, 0.8) : skin, shoe = o.shoe != null ? mk(o.shoe, 0.6) : skin;
      const P = body(H, { thigh: legs, shin: o.longLegs ? legs : skin, foot: shoe, torso: top, upper: o.bare ? skin : top, fore: o.longSleeve ? top : skin, skin, shape: o.woman ? WOMAN : MAN }, o.woman ? 0.077 : 0.088);
      P.mats = mats; P.topM = top; if (P.faceM) mats.push(P.faceM);
      if (o.hair != null) { const hair = mk(o.hair, 0.9); P.hairM = hair; hairCap(P, hair, 1);
        if (o.pony) { const pg = (P.pony = joint(P.head, 0, 0.03 * H, -0.055 * H)); for (let i = 0; i < 5; i++) { const k = i / 4, b = mesh(new THREE.SphereGeometry(0.02 * H * (1 - k * 0.35), 10, 8), hair, pg, 0, -k * 0.11 * H, -0.012 * H - Math.sin(k * 2) * 0.01 * H); b.scale.set(1, 1.5, 0.9); } }          // 马尾
        if (o.bob) for (const s of [-1, 0, 1]) { const b = mesh(new THREE.SphereGeometry(0.036 * H, 12, 10), hair, P.head, s * 0.04 * H, -0.012 * H, -0.022 * H + (s ? 0 : -0.012 * H)); b.scale.set(s ? 0.7 : 1.3, 1.25, 1); }          // 齐肩短发
        if (o.long) { const b = mesh(new THREE.SphereGeometry(0.05 * H, 14, 10), hair, P.head, 0, -0.035 * H, -0.03 * H); b.scale.set(1.15, 1.5, 0.75); }
      }
      if (o.dress != null) { const sk = (P.skirt = joint(P.hips, 0, 0.1 * H, 0)), dm = mk(o.dress, 0.85); dm.side = THREE.DoubleSide; mesh(skirtGeo(H, 0, 0.06, 0.13, 0.27, 0.04), dm, sk); }
      if (o.hat != null) { const hm = mk(o.hat, 0.85); const hg = (P.hat = joint(P.head, 0, 0.045 * H, -0.004 * H)); mesh(new THREE.CylinderGeometry(0.105 * H, 0.11 * H, 0.006 * H, 24), hm, hg); mesh(new THREE.CylinderGeometry(0.05 * H, 0.058 * H, 0.04 * H, 20), hm, hg, 0, 0.02 * H, 0); }          // 草帽
      if (o.cap) { const cm = SX.mat.cap; mats.push(cm); const cg = joint(P.head, 0, 0.035 * H, 0); const c = mesh(new THREE.SphereGeometry(0.064 * H, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), cm, cg); c.scale.set(0.95, 0.8, 1.02); mesh(new THREE.BoxGeometry(0.08 * H, 0.008 * H, 0.06 * H), cm, cg, 0, 0, 0.06 * H); }          // 保安的帽子
      if (o.swimcap != null) { const c = mesh(new THREE.SphereGeometry(0.063 * H, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mk(o.swimcap, 0.5), P.head, 0, 0.006 * H, -0.004 * H); c.scale.set(0.95, 1.08, 1.02); }
      for (const m of mats) m.userData.inkFg = true;
      P.root.visible = false; TH.add(P.root); setFace(P, o.face || 'smile'); P.fade = 1; return P;
    };
    const tsTop = (F, dy = 0.03) => toTH(F.root, 0, F.H * Math.max(0.2, F.root.scale.y) + dy, 0);
    const tsFace = (F, e) => { if (F.face !== e) { if (SX.ff) setFace(F, e); else exprTo(F, e); } };
    const tsYaw = (F, want, dt) => { const d = Math.atan2(Math.sin(want - F.root.rotation.y), Math.cos(want - F.root.rotation.y)); F.root.rotation.y = SX.ff ? want : F.root.rotation.y + d * Math.min(1, dt * 6); };
    const tsTrack = (keys, T) => {          // 关键帧 [时间, x, z]，两帧之间匀速走
      if (T <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], mv: false, yaw: null };
      for (let i = 0; i < keys.length - 1; i++) { const [t0, x0, z0] = keys[i], [t1, x1, z1] = keys[i + 1]; if (T < t1) { const k = (T - t0) / (t1 - t0), mv = x0 !== x1 || z0 !== z1; return { x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, mv, yaw: mv ? Math.atan2(x1 - x0, z1 - z0) : null }; } }
      const L = keys[keys.length - 1]; return { x: L[1], z: L[2], mv: false, yaw: null };
    };
    const tsUnwrap = (F) => { const w = F.root.parent; if (w && w !== TH) { w.position.set(0, 0, 0); w.rotation.set(0, 0, 0); } F.root.rotation.set(0, F.root.rotation.y, 0); };
    const tsStand = (F, x, z, yaw, dt, pose = {}) => { tsUnwrap(F); F.root.visible = true; F.root.position.x = x; F.root.position.z = z; F.baseY = tsGround(x, z); tsYaw(F, yaw, dt); poseSet(F, pose); poseTick(F, SX.t, dt); };
    const tsGo = (F, keys, T, dt, idleYaw, w = { walk: 0.5 }, pose = {}) => { tsUnwrap(F); const tr = tsTrack(keys, T); F.root.visible = true; F.root.position.x = tr.x; F.root.position.z = tr.z; F.baseY = tsGround(tr.x, tr.z); tsYaw(F, tr.mv ? tr.yaw : idleYaw, dt); poseSet(F, tr.mv ? { ...w, ...pose } : pose); poseTick(F, SX.t, dt); return tr; };
    const tsYawTo = (F, x, z) => Math.atan2(x - F.root.position.x, z - F.root.position.z);
    // 游泳的人：身子斜着一半在水里，头露出来，两臂轮流划水，手入水的地方溅起一点水花；沿着水边来回游
    const tsSwimmer = (S, t, dt, approach = 0) => {
      const F = S.F, H = F.H, w = 0.3 * t * S.sp + S.ph, s = S.s0 + S.A * Math.cos(w), d = S.d0 + 0.012 * Math.sin(w), [x, z] = tsAt(tsLerp(s, S.s0, approach), tsLerp(d, 0.058, approach)), turn = w + 0.05 * Math.sign(S.sp), [x2, z2] = tsAt(tsLerp(S.s0 + S.A * Math.cos(turn), S.s0, approach), tsLerp(S.d0 + 0.012 * Math.sin(turn), 0.075, approach));
      const wr = F.root.parent; wr.position.set(x, tsWater(x, z, t), z); wr.rotation.set(0, Math.atan2(x2 - x, z2 - z), 0);
      const al = tsLerp(0.42, Math.PI / 2, approach); F.root.rotation.set(Math.PI / 2 - al, 0, 0); F.root.position.set(0, -0.3 * H, -0.3 * H);
      poseSet(F, {}); poseTick(F, t, dt);
      const stroke = 1 - approach, ph = t * 3.4 + S.ph * 3; for (const i of [0, 1]) { const a = ph + i * Math.PI; F.sh[i].rotation.set(Math.atan2(Math.sin(a), Math.cos(a)) * stroke, 0, (i ? 1 : -1) * 0.2); F.el[i].rotation.set(-0.2 - 0.6 * Math.max(0, Math.sin(a)), 0, 0); F.thigh[i].rotation.set(0.25 * Math.sin(t * 8 + i * Math.PI), 0, 0); F.shin[i].rotation.set(0.25, 0, 0); }
      F.neck.rotation.set(-0.85 * stroke, 0.3 * Math.sin(ph) * stroke, 0); F.spine.rotation.set(0, 0, 0); F.root.position.y = tsLerp(-0.3 * H, tsGround(x, z) - wr.position.y, approach); F.root.position.z *= 1 - approach;
      S.spl.forEach((B, i) => { const a = (ph + i * Math.PI) % (Math.PI * 2), u = tsC((a - 2.7) / 1.2), up = Math.sin(Math.PI * u); B.m.visible = up > 0.05 && approach < 0.75 && F.root.visible && F.fade > 0.5; if (B.m.visible) { F.hand[i].updateMatrixWorld(true); const hp = toTH(F.hand[i], 0, 0, 0), r = 0.0035 * up; B.m.position.set(hp.x, tsWater(hp.x, hp.z, t) + r * 0.6, hp.z); B.m.scale.set(r * 1.2, r * 1.5, r * 1.2); } });
    };
    const tsLie = (S, t, dt) => {          // 躺在躺椅上：一个捧着书看（隔一会儿翻一页），一个晒太阳，脚一晃一晃
      const F = S.F, H = F.H, wr = F.root.parent, L = S.L; wr.position.set(L.position.x - 0.018 * Math.cos(L.rotation.y), L.position.y + 0.028, L.position.z + 0.018 * Math.sin(L.rotation.y)); wr.rotation.set(-0.87, L.rotation.y + Math.PI / 2, 0, 'YXZ'); F.root.rotation.set(0, 0, 0);
      poseSet(F, S.read ? { hold: 1 } : {}); poseTick(F, t, dt);
      for (const i of [0, 1]) { F.thigh[i].rotation.set(-0.72, 0, (i ? 1 : -1) * 0.04); F.shin[i].rotation.set(i === 1 && !S.read ? 0.25 + 0.2 * Math.sin(t * 1.6) : 0.02, 0, 0); }
      F.spine.rotation.set(0, 0, 0); F.neck.rotation.set(S.read ? 0.45 : 0.2, S.read ? 0 : 0.35, 0); F.root.position.set(0, -0.5 * H, 0);
      if (!S.read) for (const i of [0, 1]) { F.sh[i].rotation.set(0.1, 0, (i ? 1 : -1) * 0.25); F.el[i].rotation.set(-0.2, 0, 0); }
      if (S.read && S.book) { F.root.updateMatrixWorld(true); const a = F.hand[0].getWorldPosition(tsV(0, 0, 0)), b = F.hand[1].getWorldPosition(tsV(0, 0, 0)); S.book.position.copy(TH.worldToLocal(a.add(b).multiplyScalar(0.5))); S.book.quaternion.copy(F.spine.getWorldQuaternion(new THREE.Quaternion())).premultiply(TH.getWorldQuaternion(new THREE.Quaternion()).invert()); S.book.rotateX(-1.1); const pg = S.book.userData.page, u = (t * 0.2 + S.ph) % 1; pg.rotation.z = u > 0.85 ? -Math.PI * tsSS((u - 0.85) / 0.15) : 0; }
    };
    const tsSitTowel = (S, t, dt) => { const F = S.F, wr = F.root.parent; wr.position.set(S.x, tsLand(S.x, S.z) + 0.002, S.z); wr.rotation.set(0, S.yaw, 0); F.root.rotation.set(0, 0, 0); poseSet(F, { sit: 1 }); poseTick(F, t, dt); for (const i of [0, 1]) { F.thigh[i].rotation.set(-2.0, 0, (i ? 1 : -1) * 0.12); F.shin[i].rotation.set(1.1, 0, 0); F.sh[i].rotation.set(0.55, 0, (i ? 1 : -1) * 0.35); F.el[i].rotation.set(-0.1, 0, 0); } F.spine.rotation.set(-0.35, 0, 0); F.neck.rotation.set(-0.15 + 0.06 * Math.sin(t * 0.7), 0.25 * Math.sin(t * 0.3), 0); F.root.position.set(0, -0.5 * F.H + 0.004, 0); };          // 坐在浴巾上，两手撑在身后，仰着脸晒太阳
    // ── 高地上的位置（安全的地方）：前排靠海的给一家人
    const HILL = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const x = 0.218 + c * 0.029 + (r % 2) * 0.012, z = 0.023 - r * 0.033; if (tsIn(x, z, 0.92)) HILL.push([x, z]); }
    // 高地后坡的小人按排合为网格，共用一套立体轮廓。错开肩线，前排留给一家人。
    const tsFarCrowd = (place) => {
      const ball = new THREE.SphereGeometry(1, 8, 6).toNonIndexed();
      const body = new THREE.CylinderGeometry(0.82, 1, 1, 8).toNonIndexed();
      const shirts = [0xa6adb0, 0xbdafa3, 0x87969c, 0xbab6a7, 0x96a399];
      const rows = [];
      for (let r = 0; r < 9; r++) {
        const pos = [], colors = [];
        const part = (geo, x, y, z, sx, sy, sz, hex) => {
          const attr = geo.attributes.position, color = new THREE.Color(hex);
          for (let i = 0; i < attr.count; i++) {
            pos.push(x + sx * attr.getX(i), y + sy * attr.getY(i), z + sz * attr.getZ(i));
            colors.push(color.r, color.g, color.b);
          }
        };
        for (let c = 0; c < 13; c++) {
          const x = 0.157 + c * 0.0146 + (r % 2) * 0.006;
          const z = -0.111 - r * 0.014 + 0.002 * Math.sin(c * 3 + r);
          if (!tsIn(x, z, 0.975) || Math.hypot(x - 0.30, z + 0.19) < 0.014 ||
              Math.hypot(x - 0.335, z + 0.158) < 0.016 || Math.hypot(x - 0.2, z + 0.222) < 0.018) continue;
          const y = tsLand(x, z), h = 0.067 - 0.0015 * r + 0.005 * Math.sin(c * 7 + r);
          const shirt = shirts[(c * 3 + r) % shirts.length], hair = c % 3 ? 0x665447 : 0x999083;
          for (const side of [-1, 1]) {
            part(body, x + side * 0.045 * h, y + 0.22 * h, z, 0.032 * h, 0.44 * h, 0.04 * h, 0x696c6c);
            part(body, x + side * 0.092 * h, y + 0.60 * h, z, 0.029 * h, 0.29 * h, 0.033 * h, shirt);
          }
          part(body, x, y + 0.61 * h, z, 0.089 * h, 0.36 * h, 0.072 * h, shirt);
          part(ball, x, y + 0.887 * h, z, 0.077 * h, 0.107 * h, 0.08 * h, 0xceb69e);
          part(ball, x, y + 0.929 * h, z - 0.009 * h, 0.080 * h, 0.079 * h, 0.081 * h, hair);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        geo.computeVertexNormals();
        const material = tsFg(M(0xffffff, 0.95, {vertexColors: true, transparent: true}));
        const row = tsNo(new THREE.Mesh(geo, material));
        row.visible = false; place.add(row); rows.push(row);
      }
      ball.dispose(); body.dispose();
      return rows;
    };
    // ── 取景（整篇一个）、搭台
    const CAM = { framed: false };
    const frKey = () => (S.L.pcard ? 'stageC' : 'stage');
    const camBack = () => setFrame(frKey(), TS.DIR);
    const camHome = () => { if (CAM.framed) return; CAM.framed = true; setFrame(frKey(), TS.DIR); };          // 只在第一次开始读时取一次景；镜头不自己动
    const buildMore = () => {
      frameBox('stage', 0.03, 0.11, -0.02, 0.98, 0.26, 0.56, TH); frameBox('stageC', 0.03, 0.11, 0.13, 0.98, 0.26, 0.8, TH);          // 第 1 段的段落卡有六行：前面多留出它挡住的那一截；右边留出回忆的教室
      tsMats(); const T = SX.mat;
      const place = (SX.place = joint(TH, 0, 0, 0)); place.visible = false; place.scale.set(1, 0.001, 1);
      OBJ.ground.removeFromParent();
      tsBuildGround(place);
      SX.farCrowd = tsFarCrowd(place);
      SX.hotel = tsHotel(); place.add(SX.hotel);
      const veg = (SX.veg = joint(place));
      for (const [x, z, r] of [[0.335, -0.158, 0.02], [0.2, -0.222, 0.022], [0.03, -0.25, 0.02]]) veg.add(tsTree(x, z, r));
      for (const [x, z, h, l, r] of [[-0.06, -0.21, 0.16, 0.28, 1.2], [0.3, -0.19, 0.14, 0.2, 2.2], [-0.13, -0.235, 0.13, 0.2, 0.4]]) veg.add(tsPalm(x, z, h, l, r));
      // 沙滩上：两把遮阳伞下两张躺椅（脚朝着海），一块浴巾
      const bch = (SX.beachProps = joint(place)), yl = Math.atan2(-TSHR.nz, TSHR.nx) + Math.PI;          // 躺椅：靠背在岸上一头，脚朝海
      SX.lng = [0, 1].map((i) => { const [x, z] = tsAt(0.06 + i * 0.075, 0.2 - i * 0.015); return tsLounger(x, z, yl); }); for (const L of SX.lng) bch.add(L);
      for (const i of [0, 1]) { const [x, z] = tsAt(-0.002 + i * 0.074, 0.246 + i * 0.014); bch.add(tsParasol(x, z, i ? 0.1 : -0.08)); }
      SX.towelAt = tsAt(0.196, 0.16); { const [x, z] = SX.towelAt, tw = tsBox(0.06, 0.0015, 0.032, T.towel, bch, x, tsLand(x, z) + 0.0008, z); tw.rotation.y = YAW_ON; tw.userData.noOutline = true; SX.towel = tw; }
      // 人：Tilly（十岁，金色马尾，深蓝 T 恤、白短裤）、爸爸、妈妈、妹妹
      SX.tilly = tsPerson(TS.H, { top: 0x2c3c5c, legs: 0xeeece6, shoe: 0x8a6a4a, hair: 0xd8b46a, pony: true, woman: true });
      SX.dad = tsPerson(TS.H * 1.24, { top: 0x8ea3b4, legs: 0xb5a88e, shoe: 0x5a4a3a, hair: 0x6a5038 });
      SX.mum = tsPerson(TS.H * 1.17, { top: 0xe8e1d2, dress: 0xe8e1d2, shoe: 0x8a6a4a, hair: 0x8a5e3a, long: true, hat: 0xd6c39b, woman: true });
      SX.holly = tsPerson(TS.H * 0.8, { top: 0xd8cc9a, dress: 0xd8cc9a, shoe: 0xc9b9a0, hair: 0xdcbc78, bob: true, woman: true });
      SX.family = [SX.tilly, SX.mum, SX.holly, SX.dad];
      SX.guard = tsPerson(TS.H * 1.22, { top: 0x2f3c52, legs: 0x2f3c52, longLegs: true, shoe: 0x1e1e22, hair: 0x2a1d16, cap: true, skin: 0xc79f7e });
      SX.whistle = tsSolid(new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.008, 10), T.whistle), false); SX.whistle.rotation.z = Math.PI / 2; place.add(SX.whistle); SX.whistle.visible = false;          // 保安的哨子：这一课唯一的红
      SX.radio = new THREE.Group(); tsBox(0.007, 0.013, 0.004, T.radio, SX.radio, 0, 0, 0, false); tsBox(0.0055, 0.006, 0.001, T.screen, SX.radio, 0, 0.002, 0.0024, false); tsBox(0.001, 0.008, 0.001, T.radio, SX.radio, 0.002, 0.01, 0, false); place.add(SX.radio); SX.radio.visible = false;          // 保安的对讲机：屏幕一闪（不写字）
      // 沙滩上的人：三个在海里游，两个躺在躺椅上，一个坐在浴巾上
      const wrapP = (F) => { const w = new THREE.Group(); place.add(w); F.root.removeFromParent(); w.add(F.root); return w; };
      SX.swim = [
        { F: tsPerson(0.110, { top: 0xd2a989, skin: 0xd2a989, bare: true, legs: 0x2f4f66, hair: 0x2a1d16 }), s0: -0.020, d0: -0.156, A: 0.016, sp: 1, ph: 0 },
        { F: tsPerson(0.105, { top: 0x7a4f5c, woman: true, legs: 0x7a4f5c, swimcap: 0xe9e6de }), s0: 0.078, d0: -0.097, A: 0.012, sp: -1.1, ph: 2 },
        { F: tsPerson(0.110, { top: 0xe0b896, skin: 0xe0b896, bare: true, legs: 0x5a5a62, hair: 0x6a4a32 }), s0: -0.125, d0: -0.097, A: 0.013, sp: 0.9, ph: 4 },
      ];
      for (const S of SX.swim) { wrapP(S.F); S.spl = [tsBlob(place), tsBlob(place)].map((m) => ({ m })); }
      SX.lie = [
        { F: tsPerson(0.15, { top: 0x6f8794, legs: 0x3e4a56, hair: 0x4a3628, hat: 0xe9e4d6 }), L: SX.lng[0], read: true, ph: 0.3 },
        { F: tsPerson(0.145, { top: 0xb49a8a, woman: true, legs: 0xb49a8a, hair: 0x2a1d16, long: true }), L: SX.lng[1], read: false, ph: 0 },
        { F: tsPerson(0.145, { top: 0x8a9a7a, legs: 0x5a5048, hair: 0xa8784a, woman: true, long: true }), towel: true, x: SX.towelAt[0], z: SX.towelAt[1], yaw: YAW_SEA + 0.4, ph: 0 },
      ];
      for (const S of SX.lie) wrapP(S.F);
      { const S = SX.lie[0], bk = new THREE.Group(); tsBox(0.016, 0.0016, 0.022, T.book, bk, -0.008, 0, 0); const pg = joint(bk, 0, 0.0012, 0); tsBox(0.015, 0.0008, 0.02, T.page, pg, 0.0075, 0, 0); bk.userData.page = pg; place.add(bk); S.book = bk; }
      SX.beach = [...SX.swim.map((S) => S.F), ...SX.lie.map((S) => S.F)];
      // 酒店里跑出来的客人（第 4 段起）
      const TOPS = [0xd9cfbf, 0x9fb0bd, 0xc9b19a, 0xe3ddd0, 0x8f9f8a, 0xb7a3b0, 0xd6c6a0, 0xa9b8c4, 0xcab8a6, 0x96a3a0], HAIRS = [0x3a2a1e, 0xa8784a, 0x5a3c26, 0x2a1d16, 0x8a5a3a, 0xc9a46a];
      SX.guests = TOPS.map((c, i) => tsPerson(0.14 + ((i * 37) % 5) * 0.004, { top: c, legs: [0x5a5e66, 0x8a7f6c, 0x4a4e58][i % 3], hair: HAIRS[i % HAIRS.length], woman: i % 2 === 1, long: i % 4 === 1, dress: i % 4 === 3 ? c : undefined, shoe: 0x5a4a3a }));
      SX.crowd = [...SX.beach, ...SX.guests];
      SX.all = [...SX.family, SX.guard, ...SX.crowd];
      // 两周前的教室：台子右边的书页上，更淡、更冷；黑板、老师、三张课桌（中间是 Tilly）
      { const cg = (SX.cls = new THREE.Group()), K = 0.82; cg.position.set(0.47, 0, 0.07); cg.rotation.y = -0.35; place.add(cg); const g = joint(cg); g.scale.setScalar(K); SX.clsIn = g;
        tsBox(0.2, 0.008, 0.13, T.mFloor, g, 0, 0.004, 0); tsBox(0.2, 0.13, 0.008, T.mWall, g, 0, 0.073, -0.061);
        SX.board = tsBox(0.13, 0.072, 0.003, T.mLeg, g, 0.02, 0.083, -0.056);
        SX.boardFace = joint(g, 0.02, 0.083, -0.0544);
        // 仍是同一幅粉笔画。点左下断层和右上浪峰时，各自选中这幅图的对应部分。
        SX.diagram = [0, 1, 2, 3].map((i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const geo = new THREE.PlaneGeometry(0.062, 0.033), uv = geo.attributes.uv;
          for (let j = 0; j < uv.count; j++) uv.setXY(j, (uv.getX(j) + col) / 2, (uv.getY(j) + row) / 2);
          const tile = tsNo(new THREE.Mesh(geo, T.board));
          tile.position.set((col - 0.5) * 0.062, (row - 0.5) * 0.033, 0);
          SX.boardFace.add(tile); return tile;
        });
        SX.desks = [-0.045, 0.02, 0.085].map((x) => { const dg = new THREE.Group(); tsBox(0.04, 0.003, 0.026, T.mDesk, dg, 0, 0.034, 0); for (const sx of [-1, 1]) tsBox(0.003, 0.034, 0.022, T.mLeg, dg, sx * 0.018, 0.017, 0); dg.position.set(x, 0.008, 0.012); g.add(dg); return dg; });
        SX.teacher = tsPerson(0.15, { mem: true, top: 0x7d6a8a, legs: 0x4a4650, longLegs: true, hair: 0x5a3c26, long: true, woman: true, longSleeve: true }); SX.teacher.root.removeFromParent(); g.add(SX.teacher.root);
        SX.kidsM = [0xd8b46a, 0x3a2a1e, 0x8a5a3a].map((hair, i) => { const F = tsPerson(0.125, { mem: true, top: [0x2c3c5c, 0x6d7f8e, 0x8a7a66][i], legs: 0x3e4250, hair, pony: i === 0, woman: i !== 1 }); F.root.removeFromParent(); g.add(F.root); return F; });
        SX.memTilly = SX.kidsM[0];
        cg.visible = false; }
      MOODS.tsMorn = [1.0, 0.98, 0.95]; SKYS.tsMorn = [[1, 0.99, 0.97], [0.99, 0.98, 0.96], 0];          // 晴朗的早上（天气一直不变）
      ACT.bal.mats.push(...SX.tilly.mats); ACT.folk.mats.push(...SX.dad.mats, ...SX.mum.mats, ...SX.holly.mats, ...SX.guard.mats, ...SX.crowd.flatMap((F) => F.mats)); ACT.chopin.mats.push(T.foam, T.board, T.mWall, ...SX.teacher.mats);
      SX.keepP = piece(new THREE.Group(), 0, 0, false);          // 告诉引擎台上有东西：换段时不清空，接着演
    };
    const ensurePaper = () => {};
    const tsResetPeople = () => { for (const F of [...SX.all, SX.teacher, ...SX.kidsM]) { F.root.visible = false; F.root.scale.setScalar(1); F.pz = {}; F.pk = {}; F.lookTo = 0; F.lookY = 0; F.fade = 1; } };
    const sxReset = () => { SX.place.visible = false; SX.placeK = 0; SX.placeTo = 0; SX.place.scale.set(1, 0.001, 1); tsResetPeople(); SP.off.set(0.35, 1.75, 0.8); SX.vz = null; SX.on = null; };
    const KEEP = { p1: [], p2: [], p3: [], p4: [], p5: [], p6: [] };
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
    const tsFol = (fn) => () => Wd.worldToLocal(TH.localToWorld(fn()));
    const look = (key, fn, o = {}) => { SP.follow = tsFol(fn); SP.angTo = o.ang ?? 0.4; SP.Ito = 0.35 * (o.I ?? 0.6); };          // 一束很淡的光跟着这一刻的主角
    const tsPlace = () => { G.growTo = 0; G.floorTo = 0; blob.userData.to = 0; OBJ.chandTo = 0; SX.place.visible = true; SX.placeTo = 1; SX.keepP.to = 1; SX.on = CUR; if (FF && CUR !== 'p1') SX.placeK = 1; };
    // ── 声音：保安的一声哨、水墙的一声低沉的浪声（只在朗读时、各响一下）
    const tsSnd = (kind) => {
      if (!S.L.snd || S.mode !== 'play' || FF) return; const c = sndCtx(); if (!c || !SND.out) return; const t0 = c.currentTime + 0.02;
      if (kind === 'whistle') { const o = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 2900; lfo.frequency.value = 28; lg.gain.value = 140; lfo.connect(lg).connect(o.frequency); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.06, t0 + 0.03); g.gain.setValueAtTime(0.06, t0 + 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.7); o.connect(g).connect(SND.out); o.start(t0); lfo.start(t0); o.stop(t0 + 0.75); lfo.stop(t0 + 0.75); }
      else if (kind === 'roar') { const L = 2.8, b = c.createBuffer(1, Math.ceil(c.sampleRate * L), c.sampleRate), d = b.getChannelData(0); let v = 0; for (let i = 0; i < d.length; i++) { v = v * 0.985 + (Math.random() * 2 - 1) * 0.15; d[i] = v; } const n = c.createBufferSource(); n.buffer = b; const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.value = 260; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.9); g.gain.exponentialRampToValueAtTime(0.0001, t0 + L); n.connect(f).connect(g).connect(SND.out); n.start(t0); n.stop(t0 + L); const o = c.createOscillator(), og = c.createGain(); o.type = 'sine'; o.frequency.value = 46; og.gain.setValueAtTime(0.0001, t0); og.gain.exponentialRampToValueAtTime(0.08, t0 + 0.8); og.gain.exponentialRampToValueAtTime(0.0001, t0 + L); o.connect(og).connect(SND.out); o.start(t0); o.stop(t0 + L); }
    };
    // ── 时间点（秒，跟朗读对齐）
    const T1 = { fam: 3.3, all: 9.2, notice: 19.9, froth0: 21.5, froth1: 24.4, saw: 25.7, in1: 28.4 };
    const T2 = { rem: 1.46, cls0: 3.3, cls1: 4.4, teach: 5.7, quake: 7.18, wave0: 8.64, wave1: 10.2, word: 10.3, end: 10.9 };
    const T3 = { cry: 0.0, cried: 4.18, lift0: 2.0, lift1: 4.0, doubt: 6.9, onward: 7.98, refuse: 11.18, refuse1: 13.0, mum: 15.2, rest: 17.72 };
    const T4 = { told: 2.38, shock: 6.14, radio0: 7.2, radio1: 10.0, jump: 13.06, rush: 15.2, panic: 17.34, run: 19.1, saw: 22.46, wall: 23.28 };
    const T5 = { mum0: 2.0, hit: 8.24, safe: 14.8 };
    const T6 = { lesson: 2.08, life: 3.8, know: 6.9, save: 10.42 };
    // ── 一家人的位置（沿水边的坐标 s、d 换成台面坐标）
    const FAMD = { tilly: 0.05, mum: 0.085, holly: 0.11, dad: 0.14 }, FAMS = { tilly: 0, mum: 0.03, holly: 0.05, dad: 0.07 };
    const famEnd = (k) => tsAt(FAMS[k], FAMD[k]);
    const P1K = {}; for (const k of ['tilly', 'mum', 'holly', 'dad']) { const ds = FAMS[k]; P1K[k] = [[T1.fam, ...tsAt(-0.164 + ds, FAMD[k])], ...(k === 'tilly' ? [[T1.notice, ...famEnd(k)]] : [[T1.notice, ...tsAt(FAMS[k] - 0.025, FAMD[k])], [T1.notice + 1.3, ...famEnd(k)]])]; }
    const TER = tsHL(0, THT.D / 2 + 0.02);          // 平台前沿中间
    const MUM_WALK = (T) => tsAt(0.03 + 0.14 * tsC((T - T3.mum) / 4.6), FAMD.mum);          // 第 3 段：妈妈一个人接着沿水边往前走
    const MUM4 = tsAt(0.20, 0.092);
    // 第 4 段：每个人跑上高地的路线（先跑到高地脚下，再上去）
    const HILLFOOT = [0.215, 0.123];
    const RUNNERS = () => {
      const R = []; let h = 4;
      SX.swim.forEach((S, i) => { const exit = tsAt(S.s0, 0.058);
        const pass = i === 1 ? [0.012, 0.179] : [0.02 + i * 0.013, -0.062];
        const foot = i === 1 ? HILLFOOT : [0.184, -0.038 + i * 0.009];
        R.push({ F: S.F, t0: T4.panic + 0.65 + i * 0.22, from: exit, via: i === 1 ? [pass, [0.176, 0.182], foot] : [pass, foot], to: HILL[h++], swap: true, swim: S }); });
      SX.lie.forEach((S, i) => { const p = S.towel ? [S.x, S.z] : [S.L.position.x, S.L.position.z]; R.push({ F: S.F, t0: T4.run + 0.48 + i * 0.84, from: [p[0], p[1] + (i < 2 ? 0.028 : 0)], via: i === 2 ? [[0.18, 0.157], [0.243, 0.123]] : [[p[0] + 0.068, p[1] + 0.032], [0.211, 0.088 - i * 0.012]], to: HILL[h++], swap: true }); });
      SX.guests.forEach((F, i) => { const door = tsHL((i % 3 - 1) * 0.02, THT.D / 2 + 0.012); R.push({ F, t0: T4.run - 0.8 + i * 0.3, from: door, via: [tsHL(THT.W / 2 + 0.03, THT.D / 2 + 0.04)], to: HILL[h++], door: true }); });
      return R;
    };
    const tsRunner = (R, T, dt, t) => {          // 一个人：慌了→起身→跑上高地→站住回头看海
      const keys = [[R.t0 + (R.swap ? 0.5 : 0.25), ...R.from]]; let tt = keys[0][0], prev = R.from;
      for (const p of [...R.via, R.to]) { const L = Math.hypot(p[0] - prev[0], p[1] - prev[1]); tt += L / (R.door ? 0.075 : R.swim ? 0.084 : 0.061); keys.push([tt, p[0], p[1]]); prev = p; }
      const tr = tsGo(R.F, keys, T, dt, YAW_SEA + 0.3, { run: 0.55, walk: 0.3 }, {}); R.F.lookTo = tr.mv && T > T4.saw + 0.2 ? -0.9 * tsWin(T, T4.saw + 0.2, T4.saw + 0.6, T4.saw + 2.5, T4.saw + 3.2) : 0;
      tsFace(R.F, T > T4.panic && T < tt + 1.5 ? 'surprise' : 'focus');
      return tt;
    };
    // ── 每段都要摆好的：背景的人
    const tsBeachLoop = (T, t, dt, appear) => {          // 背景：游泳的、躺着的一直在做（循环，不跟着朗读停）
      SX.swim.forEach((S, i) => { const k = appear(i); S.F.root.visible = k > 0.005; S.F.fade = k; if (S.F.root.visible) tsSwimmer(S, t, dt); else S.spl.forEach((B) => (B.m.visible = false)); });
      SX.lie.forEach((S, i) => { const k = appear(i + 3); S.F.root.visible = k > 0.005; S.F.fade = k; if (S.F.root.visible) { if (S.towel) tsSitTowel(S, t, dt); else tsLie(S, t, dt); } if (S.book) S.book.visible = S.F.root.visible; });
    };
    const tsHideExtra = () => { for (const F of SX.guests) F.root.visible = false; SX.guard.root.visible = false; SX.whistle.visible = false; SX.radio.visible = false; };
    const tsCls = (k, focus = 0) => {
      SX.cls.visible = k > 0.003;
      SX.cls.scale.setScalar(1 + 1.85 * focus);
      SX.cls.position.set(0.47 - 0.175 * focus, 0.075 * focus, 0.07 + 0.16 * focus);
      SX.cls.rotation.y = -0.35 + 0.28 * focus;
      SX.clsIn.scale.set(0.82, 0.82 * Math.max(0.001, tsSS(k)), 0.82);
      SX.clsIn.position.y = -0.01 * (1 - k);
    };
    const tsClsPeople = (T, dt, pointK) => {
      const Te = SX.teacher; Te.root.visible = true; Te.root.position.set(-0.075, 0.008, -0.03); Te.baseY = 0.008; Te.root.rotation.y = 0.5;
      Te.pointT = CUR === 'p2' ? toTH(SX.boardFace, -0.025, -0.021, 0) : toTH(SX.boardFace, 0.01, 0, 0);
      poseSet(Te, { point: pointK, talk: 1 - pointK }); poseTick(Te, SX.t, dt); tsFace(Te, 'smile');
      SX.kidsM.forEach((F, i) => { const dsk = SX.desks[i]; F.root.visible = true; F.root.position.set(dsk.position.x, 0.008, dsk.position.z + 0.022); F.baseY = 0.008; F.root.rotation.y = Math.PI; poseSet(F, { sit: 1 }); poseTick(F, SX.t, dt); for (const j of [0, 1]) F.shin[j].rotation.x += 1.45; F.root.position.y = 0.008 - poseLegDrop(F) + 0.004; });
    };
    // ── 第 1 段
    const tsP1 = (T, t, dt) => {
      SEA.froth = tsRk(T, T1.froth0, T1.froth1) * (0.55 + 0.45 * tsRk(T, T1.froth0 + 1.2, T1.saw + 1));
      const cin = tsRk(T, T1.saw, T1.in1); SEA.rise = 0.0025 * cin; SEA.swash = 0.0013 * (1 - tsRk(T, T1.saw - 0.4, T1.saw + 0.6)); SEA.speed = 0.022 + 0.014 * cin; SEA.amp = 0.0045 + 0.0015 * cin; SEA.lift = 0; SEA.wall = 0;
      tsHideExtra(); tsCls(0); SX.hitK = 0;
      tsBeachLoop(T, t, dt, (i) => tsRk(T, T1.all + i * 0.13, T1.all + 0.45 + i * 0.13));
      const fam = tsRk(T, T1.fam, T1.fam + 0.5);
      // Tilly：沿着水边走，noticed——停下、转过身来看海
      const F = SX.tilly; F.fade = fam;
      const tr = tsGo(F, P1K.tilly, T, dt, YAW_SEA, { walk: 0.32 });
      if (T >= T1.notice) F.lookTo = 0.15 * tsWin(T, T1.saw, T1.saw + 0.4, T1.saw + 1.6, T1.saw + 2.2);
      tsFace(F, T < T1.notice ? 'smile' : T < T1.froth0 - 0.3 ? 'surprise' : 'focus');
      // 家人：再走一两步才停，回头看她
      for (const k of ['mum', 'holly', 'dad']) { const Fm = SX[k]; Fm.fade = fam; tsGo(Fm, P1K[k], T, dt, tsYawTo(Fm, tr.x, tr.z), { walk: k === 'holly' ? 0.38 : k === 'dad' ? 0.27 : 0.3 }); Fm.lookTo = 0; tsFace(Fm, 'smile'); }
    };
    // 一家人在水边站着（第 2 段、第 3 段开头）
    const tsFamAtShore = (T, dt, o = {}) => {
      const [tx, tz] = famEnd('tilly');
      for (const k of ['mum', 'holly', 'dad']) { if (o.skip && o.skip.includes(k)) continue; const Fm = SX[k], [x, z] = famEnd(k); tsStand(Fm, x, z, Math.atan2(tx - x, tz - z), dt, o[k] || {}); Fm.fade = 1; }
    };
    // ── 第 2 段：remembered——Tilly 愣住；两周前的教室从书页上升起，老师在黑板前讲：海底地震 → 浪变高
    const tsP2 = (T, t, dt, dtReal) => {
      SEA.froth = 1; SEA.rise = 0.0025 + 0.0006 * tsRk(T, 0, 10.9); SEA.swash = 0; SEA.speed = 0.036; SEA.amp = 0.006; SEA.lift = 0; SEA.wall = 0; SX.hitK = 0;
      tsHideExtra(); tsBeachLoop(T, t, dt, () => 1);
      const F = SX.tilly, [x, z] = famEnd('tilly'), th = tsRk(T, T2.rem, T2.rem + 0.4); F.fade = 1;
      tsStand(F, x, z, YAW_SEA + 0.25 * th, dt, { think: th }); F.lookTo = 0; tsFace(F, T < T2.rem ? 'focus' : 'focus');
      tsFamAtShore(T, dt);
      // 逐句、逐段朗读在句末会停住音频，收回教室的余动画照常走完。
      const tail = Math.max(0, T - T2.end);
      SX.clsTail = T >= T2.end && (S.endFreeze || S.contT) ? Math.min(1, Math.max(tail, SX.clsTail + dtReal)) : tail;
      const closeT = T2.end + SX.clsTail;
      const raised = tsRk(T, T2.cls0, T2.cls1) * (1 - tsRk(closeT, T2.end + 0.25, T2.end + 0.95));
      const focus = tsRk(T, T2.cls1, T2.teach + 0.42) * (1 - tsRk(closeT, T2.end, T2.end + 0.8));
      tsCls(raised, focus);
      if (SX.cls.visible) tsClsPeople(T, dt, tsRk(T, T2.quake - 0.4, T2.quake));
      tsBoard(tsRk(T, T2.quake, T2.quake + 0.6), tsRk(T, T2.wave0, T2.wave1), T >= T2.word);
    };
    // ── 第 3 段：I know what’s going to happen!——Tilly 指着海喊，远处的海面微微抬起；家人不信；她一步也不肯走；妈妈一个人往前走，其余人回酒店
    const tsP3 = (T, t, dt) => {
      SEA.froth = 1; SEA.rise = 0.0031; SEA.swash = 0; SEA.speed = 0.04; SEA.amp = 0.0065; SEA.lift = 0.011 * tsRk(T, T3.lift0, T3.lift1); SEA.wall = 0; SX.hitK = 0;
      tsHideExtra(); tsBeachLoop(T, t, dt, () => 1);
      tsCls(0);
      const F = SX.tilly, [tx, tz] = famEnd('tilly'), [dx, dz] = famEnd('dad');
      const ret = [[T3.rest, tx, tz], [T3.rest + 1.92, TER[0] - 0.03, TER[1] + 0.005]];
      if (T < T3.rest) {
        const cry = tsWin(T, 0.1, 0.5, T3.cried + 0.3, T3.cried + 0.8), turn = tsRk(T, T3.cried + 0.4, T3.cried + 1.0);
        F.pointI = 1;
        { const [px, pz] = tsAt(0.05, -0.22); F.pointT = tsV(px, TS.SEA + 0.03, pz); }
        const shake = tsWin(T, T3.refuse, T3.refuse + 0.2, T3.refuse1, T3.refuse1 + 0.3);
        tsStand(F, tx, tz, tsLerp(YAW_SEA, Math.atan2(dx - tx, dz - tz), turn), dt, { point: cry, talk: 0.6 * tsWin(T, T3.cried + 0.6, T3.cried + 1, T3.doubt + 1, T3.doubt + 1.6) });
        F.lookTo = 0.45 * Math.sin(T * 10) * shake; tsFace(F, T < T3.cried + 1 ? 'surprise' : T < T3.refuse ? 'focus' : 'sad');
      } else { tsGo(F, ret, T, dt, YAW_SEA, { walk: 0.85 }); F.lookTo = 0; tsFace(F, 'focus'); }
      F.fade = 1;
      // 家人：didn’t believe her——摆手；wanted to continue their walk——转向前面；妈妈一个人往前走；爸爸和妹妹回酒店
      const doubt = tsWin(T, T3.doubt, T3.doubt + 0.3, T3.onward + 0.6, T3.onward + 1.0), onward = tsRk(T, T3.onward, T3.onward + 0.6);
      for (const k of ['mum', 'holly', 'dad']) {
        const Fm = SX[k], [x, z] = famEnd(k); Fm.fade = 1;
        if (k === 'mum' && T >= T3.mum) { const [mx, mz] = MUM_WALK(T); tsStand(Fm, mx, mz, YAW_ON, dt, T < T3.mum + 4.6 ? { walk: 0.4 } : {}); }
        else if (k !== 'mum' && T >= T3.rest) { const [ex, ez] = k === 'dad' ? [TER[0] + 0.01, TER[1] + 0.012] : [TER[0] - 0.008, TER[1] + 0.02]; tsGo(Fm, [[T3.rest, x, z], [T3.rest + 1.92, ex, ez]], T, dt, YAW_SEA, { walk: k === 'holly' ? 0.9 : 0.7 }); }
        else tsStand(Fm, x, z, tsLerp(Math.atan2(tx - x, tz - z), YAW_ON, onward * (T < T3.refuse ? 1 : 0.5)), dt, { ask: (k === 'dad' ? 0.9 : k === 'mum' ? 0.6 : 0) * doubt, talk: k === 'dad' ? 0.7 * tsWin(T, T3.onward, T3.onward + 0.3, T3.onward + 1.5, T3.onward + 1.9) : 0 });
        Fm.lookTo = k === 'dad' ? 0.35 * Math.sin(T * 8) * tsWin(T, T3.doubt, T3.doubt + 0.2, T3.doubt + 0.8, T3.doubt + 1) : 0; tsFace(Fm, 'smile');
      }
    };
    // ── 第 4 段：在酒店，爸爸告诉保安；保安一惊，对讲机一闪；他冲上沙滩、吹哨挥手；人群往高地跑；水墙从海上立起来
    const GUARD0 = tsHL(0.05, THT.D / 2 + 0.024), GUARD_BEACH = tsAt(0.08, 0.13);
    const tsP4 = (T, t, dt) => {
      T = Math.min(T, PARA_DATA.p4.words.at(-1).e);
      SEA.froth = 1; SEA.rise = 0.0031; SEA.swash = 0; SEA.speed = 0.04; SEA.amp = 0.0065; SEA.lift = 0.011 + 0.01 * tsRk(T, T4.saw - 2, T4.saw); SX.hitK = 0;
      SEA.wall = 0.12 * tsRk(T, T4.saw, T4.wall + 0.15); SEA.wallD = -0.22 + 0.07 * tsRk(T, T4.saw - 0.2, 25.2);
      tsCls(0); for (const F of SX.guests) F.root.visible = false;
      // 背景的人：慌之前照样游、躺；慌了以后起身往高地跑
      const RS = RUNNERS();
      for (const R of RS) {
        const ok = R.door ? T > R.t0 : true; if (!ok) { R.F.root.visible = false; continue; }
        if (R.swap && T < R.t0 + 0.25) {          // 还没起身：照样游、躺；起身时缩一下再站起来
          R.F.fade = R.swim ? 1 : 1 - tsRk(T, R.t0, R.t0 + 0.25);
          const S = SX.swim.find((q) => q.F === R.F) || SX.lie.find((q) => q.F === R.F);
          if (S.L || S.towel) { if (S.towel) tsSitTowel(S, t, dt); else tsLie(S, t, dt); if (S.book) S.book.visible = true; } else tsSwimmer(S, t, dt, tsRk(T, R.t0 - 1.8, R.t0 + 0.22));
          R.F.root.visible = true; continue;
        }
        const S = SX.swim.find((q) => q.F === R.F); if (S) S.spl.forEach((B) => (B.m.visible = false)); const L = SX.lie.find((q) => q.F === R.F); if (L && L.book) L.book.visible = false;
        R.F.fade = R.swim ? 1 : R.door ? tsRk(T, R.t0, R.t0 + 0.4) : tsRk(T, R.t0 + 0.25, R.t0 + 0.55); tsRunner(R, T, dt, t);
      }
      // 一家人：回到酒店前的平台；爸爸对保安说
      const [tx, tz] = [TER[0] - 0.03, TER[1] + 0.005], G = SX.guard, up = (k, i) => [[T4.panic + 0.2 + i * 0.15, ...k], [T4.panic + 1.6 + i * 0.15, 0.196 + i * 0.014, -0.063 + i * 0.006], [T4.panic + 2.8 + i * 0.15, ...HILL[i]]];
      const fam = { tilly: [tx, tz], dad: [TER[0] + 0.01, TER[1] + 0.012], holly: [TER[0] - 0.008, TER[1] + 0.02] };
      ['tilly', 'dad', 'holly'].forEach((k, i) => { const Fm = SX[k]; Fm.fade = 1; const yawG = Math.atan2(GUARD0[0] - fam[k][0], GUARD0[1] - fam[k][1]);
        const talk = k === 'dad' ? tsWin(T, T4.told - 0.3, T4.told, T4.shock, T4.shock + 0.4) : 0;
        if (k === 'dad' && T < T4.panic) { Fm.pointT = tsV(...(() => { const [x, z] = tsAt(0, -0.2); return [x, TS.SEA + 0.03, z]; })()); Fm.pointI = 0; }
        tsGo(Fm, up(fam[k], i), T, dt, T < T4.panic ? yawG : YAW_SEA + 0.3, { walk: 0.6, run: 0.35 }, { talk, point: k === 'dad' ? 0.8 * tsWin(T, T4.told + 0.8, T4.told + 1.1, T4.shock - 0.3, T4.shock) : 0 });
        Fm.lookTo = 0; tsFace(Fm, T > T4.saw ? 'surprise' : 'focus'); });
      // 妈妈：还在前面的水边慢慢走
      { const Fm = SX.mum, [x0, z0] = MUM_WALK(99), k = tsC(T / 6); tsStand(Fm, tsLerp(x0, MUM4[0], k), tsLerp(z0, MUM4[1], k), k < 1 ? YAW_ON : YAW_SEA + 0.5, dt, k < 1 ? { walk: 0.35 } : {}); Fm.fade = 1; tsFace(Fm, T > T4.saw + 0.3 ? 'surprise' : 'smile'); }
      // 保安
      G.root.visible = true; G.fade = tsRk(T, 0, 0.5);
      const gk = [[T4.jump, ...GUARD0], [T4.rush + 1.0, ...GUARD_BEACH], [T4.panic + 3.2, ...GUARD_BEACH], [T4.panic + 4.0, 0.047, -0.052], [T4.panic + 5.4, 0.197, -0.052], [T4.panic + 6.4, ...HILL[3]]];
      const shock = tsWin(T, T4.shock - 0.1, T4.shock + 0.15, T4.shock + 1.0, T4.shock + 1.4), radio = tsWin(T, T4.radio0, T4.radio0 + 0.3, T4.radio1, T4.radio1 + 0.3), wave = tsWin(T, T4.rush + 0.9, T4.rush + 1.2, T4.panic + 3.0, T4.panic + 3.3);
      tsGo(G, gk, T, dt, T < T4.jump ? Math.atan2(TER[0] - GUARD0[0], TER[1] - GUARD0[1]) : YAW_SEA, { run: 0.7 }, { back: shock, hold: radio * 0.0, wave, cheer: 0.0 });
      // jumped into action 写的是立即行动。保安转身迈步，脚跟着地面。
      if (radio > 0.01) { G.root.updateMatrixWorld(true); poseArm(G, 0, poseV(-0.03 * G.H, 0.48 * G.H, 0.12 * G.H), poseV(-1, -1, 0), radio); }
      tsFace(G, T < T4.shock ? 'listen' : T < T4.jump ? 'surprise' : 'focus');
      SX.radio.visible = radio > 0.01 && G.root.visible; if (SX.radio.visible) { G.hand[0].updateMatrixWorld(true); SX.radio.position.copy(toTH(G.hand[0], 0, -0.012 * G.H, 0.006)); SX.radio.rotation.set(-0.3, G.root.rotation.y, 0, 'YXZ'); SX.mat.screen.emissiveIntensity = 1.4 * Math.max(0, Math.sin((T - T4.radio0) * 9)) * radio; }
      const blow = tsWin(T, T4.rush + 0.9, T4.rush + 1.0, T4.panic + 3.0, T4.panic + 3.2); SX.whistle.visible = blow > 0.01; if (blow > 0.01) { G.head.updateMatrixWorld(true); SX.whistle.position.copy(toTH(G.head, 0, -0.03 * G.H, 0.075 * G.H)); SX.whistle.rotation.set(0, G.root.rotation.y + Math.PI / 2, Math.PI / 2, 'YXZ'); }
    };
    // ── 第 5 段：Tilly was right!——妈妈最后一个从沙滩跑上来；水漫过沙滩、拍到酒店的那一刻，她到了高地上；高地上站满了人
    const MUM5 = () => [[T5.mum0, ...MUM4], [T5.mum0 + 1.8, 0.102, 0.175], [T5.mum0 + 3.4, ...HILLFOOT], [T5.hit, HILL[0][0] - 0.03, HILL[0][1] + 0.006]];
    const tsCrowdStand = (T, dt, look = 0) => {          // 高地上的人：站着，看着海
      const RS = RUNNERS(); for (const R of RS) { if (CUR === 'p5' && T < 4) {
          R.F.fade = 1; tsRunner(R, Math.max(0, T) + PARA_DATA.p4.words.at(-1).e, dt, SX.t); continue;
        }
        const [x, z] = R.to; R.F.fade = 1; tsStand(R.F, x, z, YAW_SEA + 0.35 + 0.2 * Math.sin(x * 50), dt, {}); R.F.lookTo = 0; tsFace(R.F, 'focus'); }
      for (const S of SX.swim) S.spl.forEach((B) => (B.m.visible = false)); for (const L of SX.lie) if (L.book) L.book.visible = false;
    };
    const tsP5 = (T, t, dt) => {
      const w = tsRk(T, 0, T5.hit); SEA.froth = 1; SEA.swash = 0; SEA.speed = 0.04; SEA.amp = 0.0065 * (1 - 0.6 * tsRk(T, T5.hit, T5.hit + 2));
      SEA.wallD = -0.15 + 0.34 * w; SEA.wall = 0.12 * (1 - tsRk(T, T5.hit - 2.6, T5.hit + 0.6)); SEA.lift = 0.021 * (1 - tsRk(T, 1, 5)); SEA.rise = 0.0031 + 0.0293 * tsRk(T, 4.2, T5.hit);
      SX.hitK = tsC((T - T5.hit + 0.15) / 1.6);
      tsCls(0); tsCrowdStand(T, dt); SX.whistle.visible = false; SX.radio.visible = false;
      const G = SX.guard; G.root.visible = true; G.fade = 1; tsStand(G, ...HILL[3], YAW_SEA + 0.3, dt, {}); tsFace(G, 'focus');
      const F = SX.tilly, H0 = HILL[0], hugK = tsWin(T, T5.hit + 0.1, T5.hit + 0.5, 99, 100), [mx, mz] = [H0[0] - 0.03, H0[1] + 0.006];
      tsStand(F, H0[0], H0[1], tsLerp(YAW_SEA, Math.atan2(mx - H0[0], mz - H0[1]), tsRk(T, T5.mum0 + 2, T5.mum0 + 3)), dt, { hug: hugK }); F.fade = 1; tsFace(F, T < T5.hit ? 'focus' : 'joy');
      tsStand(SX.dad, ...HILL[1], YAW_SEA + 0.2, dt, {}); tsStand(SX.holly, ...HILL[2], YAW_SEA + 0.2, dt, {}); for (const k of ['dad', 'holly']) { SX[k].fade = 1; tsFace(SX[k], T < T5.hit ? 'surprise' : 'smile'); }
      const Mm = SX.mum; Mm.fade = 1; const tr = tsGo(Mm, MUM5(), T, dt, Math.atan2(H0[0] - mx, H0[1] - mz), { run: 0.6, walk: 0.3 }, { hug: hugK }); tsFace(Mm, T < T5.hit ? 'surprise' : 'joy');
    };
    // ── 第 6 段：a single lesson——回忆里的教室在书页上淡淡地再亮一下，挨着高地上的人群；一个女孩救了一百多人
    const tsP6 = (T, t, dt) => {
      SEA.froth = tsLerp(1, 0.6, tsRk(T, 0, 2)); SEA.swash = 0; SEA.speed = tsLerp(0.04, 0.02, tsRk(T, 0, 2)); SEA.amp = 0.0026; SEA.wall = 0; SEA.lift = 0; SEA.rise = 0.0324; SX.hitK = 0;
      tsCrowdStand(T, dt); SX.whistle.visible = false; SX.radio.visible = false;
      const G = SX.guard; G.root.visible = true; G.fade = 1; tsStand(G, ...HILL[3], YAW_SEA + 0.3, dt, {}); tsFace(G, 'smile');
      const H0 = HILL[0], know = tsWin(T, T6.know, T6.know + 0.4, T6.save - 0.5, T6.save);
      tsStand(SX.tilly, H0[0], H0[1], YAW_SEA + 0.8 * know, dt, {}); SX.tilly.fade = 1; tsFace(SX.tilly, 'smile');
      tsStand(SX.mum, H0[0] - 0.03, H0[1] + 0.006, YAW_SEA + 0.4, dt, {}); tsStand(SX.dad, ...HILL[1], YAW_SEA + 0.2, dt, {}); tsStand(SX.holly, ...HILL[2], YAW_SEA + 0.2, dt, {}); for (const k of ['mum', 'dad', 'holly']) { SX[k].fade = 1; tsFace(SX[k], 'smile'); }
      const k = 0.85 * tsRk(T, T6.lesson - 0.3, T6.lesson + 0.8); tsCls(k); if (k > 0.003) tsClsPeople(T, dt, 0.6); tsBoard(1, 1, true);
    };
    
    const CLS_TOP = () => toTH(SX.cls, 0.01, 0.186, -0.04);
    const HILL_TOP = () => tsV(0.26, 0.365, -0.096);
    const PX = {
      p1: {
        anchors: {
          bal: () => tsTop(SX.tilly, 0.168),
          folk: (t) => /swimming/.test(t) ? toTH(SX.swim[0].F.head, 0, 0, 0).add(tsV(0, 0.063, 0))
            : /relaxing/.test(t) ? toTH(SX.lie[1].F.head, 0, 0, 0).add(tsV(0, 0.064, 0)) : tsTop(SX.dad, 0.05),
          chopin: (t) => (/coming/.test(t || '') ? (() => { const [x, z] = tsAt(0.12, -0.01); return tsV(x, TS.SEA + 0.06, z); })() : (() => { const [x, z] = tsAt(0.05, -0.16); return tsV(x, TS.SEA + 0.06, z); })()),
        },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', 50); look('bal', () => tsV(0, 0.05, 0)); } },          // 普吉岛的早上：海滩、海、酒店从书页上立起来
          { at: 4, run: () => { look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 19, run: () => { look('folk', () => tsV(0, 0.05, 0)); } },          // Everyone：沙滩上的人都在
          { at: 30, run: () => { auto2('folk', 'were swimming'); } },
          { at: 37, run: () => { auto2('folk', 'were relaxing'); } },
          { at: 45, run: () => { look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 53, run: () => { auto2('bal', 'noticed something strange'); } },          // 停步、转身看海
          { at: 56, run: () => { auto2('chopin', 'Thick white froth'); look('chopin', () => tsV(-0.2, TS.SEA, 0.05)); } },
          { at: 73, run: () => { auto2('chopin', 'coming in'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.3; }, () => { RIM.folk.to = 0.25; }, () => { RIM.folk.to = 0.25; }, () => { RIM.bal.to = 0.35; }, () => { RIM.chopin.to = 0.35; }, () => { RIM.chopin.to = 0.35; }],
      },
      p2: {
        anchors: { bal: () => tsTop(SX.tilly, 0.105), folk: () => tsTop(SX.dad, 0.05), chopin: (text) => {
          if (/explained/.test(text)) return toTH(SX.clsIn, -0.075, 0.17, -0.03);
          if (/waves/.test(text)) return toTH(SX.boardFace, 0.02, 0.065, 0);
          return CLS_TOP();
        } },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 3, run: () => { auto2('bal', 'remembered'); } },          // 愣住
          { at: 6, run: () => { auto2('chopin', 'Two weeks before'); look('chopin', () => SX.cls.position.clone().setY(0.05)); } },          // 两周前的教室从书页上升起
          { at: 13, run: () => { auto2('chopin', 'had explained'); } },
          { at: 21, run: () => { auto2('chopin', 'dangerous waves'); } },
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.chopin.to = 0.35; }],
      },
      p3: {
        anchors: { bal: () => tsTop(SX.tilly, 0.17), folk: (t) => (/alone/.test(t || '') ? tsTop(SX.mum, 0.05) : /hotel/.test(t || '') ? tsV(THT.cx, 0.29, THT.cz) : tsTop(SX.dad, 0.05)), chopin: () => { const [x, z] = tsAt(0.02, -0.18); return tsV(x, TS.SEA + 0.07, z); } },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 7, run: () => { auto2('bal', 'There’s going to be a big wave'); } },          // 指着海喊；远处的海面微微抬起
          { at: 19, run: () => { auto2('folk', 'didn’t believe her'); look('folk', () => tsTop(SX.dad, -0.06)); } },
          { at: 29, run: () => { auto2('bal', 'refused to take a single step'); look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 41, run: () => { auto2('folk', 'continue the walk alone'); look('folk', () => tsTop(SX.mum, -0.06)); } },
          { at: 51, run: () => { auto2('folk', 'returned to the hotel'); look('folk', () => tsV(TER[0], 0.05, TER[1])); } },
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.bal.to = 0.35; RIM.chopin.to = 0.25; }, () => { RIM.folk.to = 0.3; }, () => { RIM.bal.to = 0.35; }, () => { RIM.folk.to = 0.3; }],
      },
      p4: {
        anchors: { bal: () => tsTop(SX.tilly, 0.105), folk: (t) => (/screaming/.test(t || '') ? toTH(SX.lie[1].F.head, 0, 0, 0).add(tsV(0, 0.11, 0)) : /told/.test(t || '') ? tsTop(SX.dad, 0.11) : tsTop(SX.guard, 0.104)), chopin: () => { const [x, z] = tsAt(0.045, -0.16); return tsV(x, 0.323, z); } },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('folk', () => tsV(TER[0], 0.06, TER[1])); } },          // 回到酒店前的平台，保安在那儿
          { at: 6, run: () => { auto2('folk', 'told a security guard'); } },
          { at: 17, run: () => { auto2('folk', 'was shocked'); } },
          { at: 41, run: () => { tsSnd('whistle'); auto2('folk', 'rushed to get people off the beach'); look('folk', () => tsTop(SX.guard, -0.06)); } },          // 冲上沙滩、吹哨
          { at: 54, run: () => { auto2('folk', 'were screaming and running'); look('folk', () => tsV(0.25, 0.08, -0.05)); } },
          { at: 67, run: () => { tsSnd('roar'); auto2('chopin', 'a huge wall of water'); look('chopin', () => { const [x, z] = tsAt(0, -0.22); return tsV(x, 0.06, z); }); } },          // 水墙从左边立起来
        ],
        tableau: [() => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.25; RIM.chopin.to = 0.3; }],
      },
      p5: {
        anchors: { bal: () => tsTop(SX.tilly, 0.105), folk: (t) => (/no one/.test(t || '') ? HILL_TOP() : tsTop(SX.mum, 0.05)), chopin: () => { const [x, z] = tsHL(-0.05, THT.D / 2 + 0.03); return tsV(x, 0.29, z); } },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('bal', () => tsTop(SX.tilly, -0.05)); auto2('bal', 'Tilly was right!'); } },
          { at: 9, run: () => { auto2('folk', 'one of the last people'); look('folk', () => tsTop(SX.mum, -0.06)); } },
          { at: 26, run: () => { auto2('chopin', 'just as the water hit the hotel'); } },          // 水拍到酒店的那一刻，妈妈到了高地上
          { at: 37, run: () => { auto2('folk', 'no one on the beach died'); look('folk', () => tsV(0.27, 0.08, -0.06)); } },
        ],
        tableau: [() => { RIM.bal.to = 0.35; }, () => { RIM.folk.to = 0.3; }, () => { RIM.folk.to = 0.3; }],
      },
      p6: {
        anchors: { bal: () => tsTop(SX.tilly, 0.105), folk: () => HILL_TOP(), chopin: () => CLS_TOP() },
        beats: [
          { at: 0, run: () => { tsPlace(); mood('tsMorn', FF ? 50 : 1); look('folk', () => tsV(0.27, 0.08, -0.06)); } },
          { at: 6, run: () => { auto2('chopin', 'a single lesson'); look('chopin', () => SX.cls.position.clone().setY(0.05)); } },          // 回忆的教室再淡淡亮一下
          { at: 12, run: () => { auto2('folk', 'between life and death'); look('folk', () => tsV(0.27, 0.08, -0.06)); } },
          { at: 19, run: () => { auto2('bal', 'knowledge and quick thinking'); look('bal', () => tsTop(SX.tilly, -0.05)); } },
          { at: 28, run: () => { auto2('folk', 'save over 100 lives'); look('folk', () => tsV(0.27, 0.08, -0.06)); } },
        ],
        tableau: [() => { RIM.chopin.to = 0.3; RIM.folk.to = 0.25; }, () => { RIM.bal.to = 0.35; RIM.folk.to = 0.25; }],
      },
    };
    const sxUpdate = (t, dt, dtR) => {
      SX.t = t; SX.ff = FF;
      SX.placeK = SX.placeTo > SX.placeK ? Math.min(SX.placeTo, SX.placeK + dt / 1.4) : Math.max(SX.placeTo, SX.placeK - dt / 0.8);
      if (SX.place.visible) { SX.place.scale.set(1, Math.max(0.001, tsSS(SX.placeK)), 1); if (SX.placeTo === 0 && SX.placeK <= 0) SX.place.visible = false; }
      if (SX.on && SX.on === CUR) {
        const T = tNow(); ({ p1: tsP1, p2: tsP2, p3: tsP3, p4: tsP4, p5: tsP5, p6: tsP6 })[CUR](T, t, dt, dtR);
        for (const [i, row] of SX.farCrowd.entries()) {
          const arrival = CUR === 'p4' ? tsRk(T, 19 + i * 0.45, 21 + i * 0.45) : Number(CUR >= 'p5');
          row.visible = arrival > 0; row.material.opacity = arrival;
        }
        const k = tsSS(SX.placeK); for (const F of SX.all) F.root.scale.setScalar(Math.max(0.001, k * tsC(F.fade ?? 1)));
      }
      if (SX.place.visible) { tsSeaTick(t, Math.min(dt, 0.05)); const fl = tsRk(SEA.rise, 0.012, 0.03); SX.beachProps.scale.y = Math.max(0.001, 1 - fl); SX.beachProps.visible = fl < 0.999; }          // 水漫上来时，沙滩上的躺椅、伞没进水里
    };
    const auto2 = (ref, text) => { for (const g of GW) if (!g.tap) g.out = true; PH.phrase(ref, text, 'auto');
      const word = GW[GW.length - 1];
      if (text === 'noticed something strange') word.path = line(tsTop(SX.tilly, 0.012), word.path.getPoint(1)); };          // 读到关键短语：它从它说的那个人、那样东西身上升起来
    const LESSON_VIZ = (name) => { SX.vz = name; };
    const LESSON_ENTS = () => {          // 画面里能点、能亮的东西
      const R = (L) => L.map((F) => F.root), cur = CUR, T = tNow(), after = (p, t) => cur > p || (cur === p && T >= t);
      return {
        tilly: [SX.tilly.root], family: R([SX.mum, SX.holly, SX.dad]), mum: [SX.mum.root], dad: [SX.dad.root], rest: R([SX.tilly, SX.dad, SX.holly]),
        everyone: R([...SX.family, ...SX.beach]), swimmers: R(SX.swim.map((S) => S.F)), relaxers: [...R(SX.lie.map((S) => S.F)), ...SX.lng], beach: [SX.landTop], sea: [SX.water, SX.waterCut],
        froth: SX.foamG.children.filter((g) => g.children[0].visible), waves: [SX.water], hotel: [SX.hotelWindow, SX.hotelRoof, SX.hotelBody], terrace: [SX.terrace],
        classroom: after('p2', 3.3) && SX.cls.visible ? [SX.cls] : [], teacher: SX.cls.visible ? [SX.teacher.root] : [], seabed: SX.cls.visible ? [SX.diagram[0]] : [], diagramSea: SX.cls.visible ? SX.diagram.slice(2) : [], board: SX.cls.visible ? [SX.diagram[3]] : [], memTilly: SX.cls.visible ? [SX.memTilly.root] : [],
        guard: cur >= 'p4' ? [SX.guard.root] : [], radio: [SX.radio], whistle: [SX.whistle], people: R(SX.crowd), crowd: [...R([SX.guard, ...SX.crowd, SX.dad, SX.mum, SX.holly]), ...SX.farCrowd],
        wall: SX.wallG.children.filter((g) => g.children[0].visible), wholeFamily: R(SX.family), impact: [SX.water, ...SX.splash.filter((b) => b.m.visible).map((b) => b.m)], hill: [SX.highGround], horizon: [SX.water, SX.waterCut],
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
    const WAUD = {"p1": {"On": [0.1, 0.644], "26": [0.844, 1.719], "December": [1.918, 2.668], "2004": [2.868, 4.126], "Tilly": [4.326, 4.92], "Smith": [5.12, 5.751], "a": [5.951, 6.298], "10-year-old": [6.498, 7.338], "English": [7.538, 8.241], "schoolgirl": [8.441, 9.239], "and": [9.439, 9.933], "her": [10.133, 10.637], "family": [10.837, 11.509], "were": [11.709, 12.211], "on": [12.411, 12.955], "holiday": [13.155, 13.833], "in": [14.033, 14.529], "Phuket": [14.729, 15.439], "Thailand": [15.639, 16.367], "Everyone": [16.567, 17.268], "was": [17.468, 18.063], "enjoying": [18.263, 19.05], "the": [19.25, 19.679], "beautiful": [19.879, 20.634], "weather": [20.834, 21.425], "that": [21.625, 22.149], "morning": [22.349, 23.019], "Some": [23.219, 23.746], "people": [23.946, 24.57], "swimming": [24.77, 25.464], "sea": [25.664, 26.208], "some": [26.408, 26.931], "relaxing": [27.131, 27.957], "beach": [28.157, 28.797], "But": [28.997, 29.529], "while": [29.729, 30.262], "walking": [30.462, 31.199], "along": [31.399, 32.017], "with": [32.217, 32.787], "she": [32.987, 33.477], "noticed": [33.677, 34.434], "something": [34.634, 35.366], "strange": [35.566, 36.27], "Thick": [36.47, 37.045], "white": [37.245, 37.842], "froth": [38.042, 38.708], "forming": [38.908, 39.585], "top": [39.785, 40.368], "of": [40.568, 41.031], "waves": [41.231, 41.89], "Next": [42.09, 42.729], "saw": [42.929, 43.443], "coming": [43.643, 44.234], "instead": [44.434, 45.162], "going": [45.362, 46.029], "out": [46.229, 46.792], "26 December 2004": [46.992, 49.145], "Tilly Smith": [49.345, 50.219], "a 10-year-old English schoolgirl": [50.419, 52.258], "her family": [52.458, 53.336], "were on holiday": [53.536, 54.571], "Phuket, Thailand": [54.771, 56.007], "was enjoying": [56.207, 57.142], "the beautiful weather": [57.342, 58.512], "that morning": [58.712, 59.516], "Some people": [59.716, 60.603], "were swimming": [60.803, 61.623], "in the sea": [61.823, 62.638], "were relaxing": [62.838, 63.79], "on the beach": [63.99, 64.874], "was walking": [65.074, 65.956], "along the beach": [66.156, 67.165], "with her family": [67.365, 68.345], "something strange": [68.545, 69.621], "Thick white froth": [69.821, 70.94], "was forming": [71.14, 71.98], "on top of the waves": [72.18, 73.395], "the waves": [73.595, 74.407], "were coming in": [74.607, 75.504], "instead of going out": [75.704, 76.969]}, "p2": {"Just": [0.1, 0.716], "then": [0.916, 1.508], "she": [1.708, 2.188], "remembered": [2.388, 3.204], "something": [3.404, 4.135], "important": [4.335, 4.903], "Two": [5.103, 5.653], "weeks": [5.853, 6.466], "before": [6.666, 7.359], "her": [7.559, 8.063], "geography": [8.263, 9.089], "teacher": [9.289, 9.97], "had": [10.17, 10.702], "explained": [10.902, 11.741], "that": [11.941, 12.465], "earthquakes": [12.665, 13.542], "under": [13.742, 14.367], "the": [14.567, 14.995], "sea": [15.195, 15.739], "could": [15.939, 16.503], "create": [16.703, 17.346], "dangerous": [17.546, 18.375], "waves": [18.575, 19.234], "called": [19.434, 20.041], "tsunamis": [20.241, 21.082], "Just then": [21.282, 22.089], "something important": [22.289, 23.489], "Two weeks before": [23.689, 24.824], "her geography teacher": [25.024, 26.338], "had explained": [26.538, 27.479], "under the sea": [27.679, 28.528], "could create": [28.728, 29.539], "dangerous waves": [29.739, 30.9], "called tsunamis": [31.1, 32.168]}, "p3": {"I": [0.1, 0.438], "know": [0.638, 1.112], "what’s": [1.312, 1.878], "going": [2.078, 2.746], "to": [2.946, 3.451], "happen": [3.651, 4.301], "There’s": [4.501, 5.137], "be": [5.337, 5.873], "a": [6.073, 6.422], "big": [6.622, 7.17], "wave": [7.37, 8.0], "Tilly": [8.2, 8.795], "cried": [8.995, 9.63], "Unfortunately": [9.83, 10.828], "her": [11.028, 11.532], "family": [11.732, 12.403], "didn’t": [12.603, 13.275], "believe": [13.475, 14.198], "and": [14.398, 14.891], "wanted": [15.091, 15.805], "continue": [16.005, 16.776], "their": [16.976, 17.497], "walk": [17.697, 18.272], "However": [18.472, 19.138], "refused": [19.338, 20.194], "take": [20.394, 20.992], "single": [21.192, 21.848], "step": [22.048, 22.64], "further": [22.84, 23.475], "Finally": [23.675, 24.366], "mother": [24.566, 25.137], "decided": [25.337, 26.165], "the": [26.365, 26.793], "alone": [26.993, 27.637], "rest": [27.837, 28.484], "of": [28.684, 29.148], "returned": [29.348, 29.925], "hotel": [30.125, 30.701], "what’s going to happen": [30.901, 32.103], "There’s going to be": [32.303, 33.38], "a big wave": [33.58, 34.519], "her family": [34.719, 35.598], "didn’t believe": [35.798, 36.714], "wanted to continue": [36.914, 38.203], "their walk": [38.403, 39.125], "refused to take": [39.325, 40.501], "a single step further": [40.701, 42.024], "her mother": [42.224, 42.957], "decided to continue": [43.157, 44.474], "the walk": [44.674, 45.392], "the rest of her family": [45.592, 46.886], "returned to": [47.086, 48.078], "the hotel": [48.278, 49.121]}, "p4": {"Back": [0.1, 0.677], "at": [0.877, 1.315], "the": [1.515, 1.945], "hotel": [2.145, 2.72], "Tilly’s": [2.92, 3.602], "father": [3.802, 4.422], "told": [4.622, 5.245], "a": [5.445, 5.795], "security": [5.995, 6.824], "guard": [7.024, 7.614], "about": [7.814, 8.492], "tsunami": [8.692, 9.401], "The": [9.601, 10.03], "was": [10.229, 10.825], "shocked": [11.024, 11.706], "He": [11.906, 12.402], "knew": [12.602, 13.118], "huge": [13.318, 13.93], "earthquake": [14.13, 14.92], "in": [15.12, 15.622], "nearby": [15.822, 16.571], "Indonesia": [16.771, 17.633], "It": [17.833, 18.327], "meant": [18.527, 19.15], "that": [19.35, 19.874], "possible": [20.074, 20.864], "jumped": [21.064, 21.678], "into": [21.878, 22.552], "action": [22.752, 23.434], "right": [23.634, 24.227], "away": [24.427, 25.006], "and": [25.206, 25.7], "rushed": [25.9, 26.524], "to": [26.724, 27.23], "get": [27.43, 27.996], "people": [28.196, 28.823], "off": [29.023, 29.552], "beach": [29.752, 30.392], "Everyone": [30.592, 31.295], "began": [31.495, 32.207], "panic": [32.407, 33.034], "People": [33.234, 33.858], "were": [34.058, 34.56], "screaming": [34.761, 35.498], "running": [35.698, 36.345], "as": [36.545, 36.856], "fast": [37.056, 37.735], "they": [37.935, 38.174], "could": [38.374, 38.939], "when": [39.139, 39.672], "saw": [39.873, 40.386], "wall": [40.586, 41.15], "of": [41.35, 41.813], "water": [42.013, 42.653], "coming": [42.853, 43.444], "from": [43.644, 44.207], "sea": [44.407, 44.951], "Back at the hotel": [45.151, 46.233], "Tilly’s father": [46.433, 47.357], "a security guard": [47.557, 48.583], "about the tsunami": [48.783, 49.857], "The security guard": [50.057, 51.186], "was shocked": [51.386, 52.204], "knew about": [52.404, 53.224], "the huge earthquake": [53.424, 54.645], "in nearby Indonesia": [54.845, 56.195], "a tsunami was possible": [56.395, 57.877], "jumped into action": [58.077, 59.28], "right away": [59.48, 60.241], "rushed to get": [60.441, 61.399], "off the beach": [61.599, 62.513], "began to panic": [62.713, 63.853], "were screaming": [64.053, 64.892], "as fast as they could": [65.092, 66.414], "a huge wall of water": [66.614, 68.056], "coming from the sea": [68.256, 69.363]}, "p5": {"Tilly": [0.1, 0.693], "was": [0.893, 1.486], "right": [1.686, 2.279], "Her": [2.479, 2.983], "mother": [3.183, 3.754], "one": [3.954, 4.527], "of": [4.727, 5.19], "the": [5.39, 5.807], "last": [6.007, 6.72], "people": [6.92, 7.547], "on": [7.747, 8.292], "beach": [8.492, 9.132], "but": [9.332, 9.864], "thankfully": [10.064, 10.867], "her": [11.067, 11.572], "family": [11.772, 12.432], "made": [12.632, 13.212], "it": [13.412, 13.842], "to": [14.042, 14.546], "safety": [14.746, 15.509], "just": [15.709, 16.325], "as": [16.525, 16.836], "water": [17.036, 17.677], "hit": [17.877, 18.439], "hotel": [18.639, 19.215], "The": [19.415, 19.845], "2004": [20.045, 21.303], "tsunami": [21.503, 22.213], "caused": [22.413, 23.094], "over": [23.294, 23.862], "200,000": [24.062, 25.272], "deaths": [25.472, 26.084], "no": [26.284, 26.76], "died": [26.96, 27.575], "that": [27.775, 28.299], "day": [28.499, 29.043], "was right": [29.243, 30.002], "Her mother": [30.202, 30.907], "one of the last people": [31.107, 32.36], "on the beach": [32.56, 33.443], "her family": [33.643, 34.522], "made it to safety": [34.722, 35.854], "just as": [36.054, 36.872], "the water": [37.072, 37.792], "the hotel": [37.992, 38.831], "The 2004 tsunami": [39.031, 40.775], "over 200,000 deaths": [40.975, 42.79], "no one": [42.99, 43.708], "that day": [43.908, 44.644]}, "p6": {"This": [0.1, 0.649], "true": [0.849, 1.448], "story": [1.648, 2.294], "shows": [2.494, 3.188], "how": [3.388, 3.871], "a": [4.071, 4.42], "single": [4.62, 5.276], "lesson": [5.476, 6.176], "could": [6.376, 6.941], "mean": [7.141, 7.731], "the": [7.931, 8.36], "difference": [8.56, 9.361], "between": [9.561, 10.376], "life": [10.576, 11.211], "and": [11.411, 11.905], "death": [12.105, 12.69], "Thanks": [12.89, 13.53], "to": [13.73, 14.236], "her": [14.436, 14.94], "knowledge": [15.14, 15.798], "quick": [15.998, 16.546], "thinking": [16.746, 17.493], "one": [17.693, 18.266], "schoolgirl": [18.466, 19.266], "was": [19.466, 20.058], "able": [20.258, 20.703], "save": [20.903, 21.552], "over": [21.752, 22.321], "100": [22.521, 23.412], "lives": [23.612, 24.292], "This true story": [24.492, 25.506], "a single lesson": [25.706, 26.799], "could mean": [26.999, 27.717], "the difference": [27.917, 28.792], "between life and death": [28.992, 30.319], "Thanks to": [30.519, 31.352], "her knowledge": [31.552, 32.362], "quick thinking": [32.562, 33.449], "one schoolgirl": [33.649, 34.638], "was able to": [34.838, 35.829], "over 100 lives": [36.029, 37.443]}}, WCARD = {"p1": {"0": {"w": "On", "pos": "prep", "posL": "Preposition · 介词（具体某一天）", "ipa": "/ɒn/", "mean": "在（某一天）", "se": "介词", "lk": [[3, "object of a preposition · 介词宾语", "26 December 2004", "介词宾语"]], "ch": "on + 具体日期：on 26 December 2004"}, "1": {"w": "26", "pos": "num", "posL": "Numeral · 数词（日期）", "ipa": "the twenty-sixth", "mean": "26 日", "se": "介词宾语", "lk": [[0, "preposition · 介词"]], "ch": "on 26 December 2004 在 2004 年 12 月 26 日"}, "2": {"w": "December", "pos": "noun", "posL": "Proper Noun (Month) · 专有名词（月份）", "ipa": "/dɪˈsembə/", "mean": "十二月", "se": "介词宾语", "lk": [[0, "preposition · 介词"]]}, "3": {"w": "2004,", "pos": "num", "posL": "Numeral · 数词（年份）", "ipa": "two thousand and four", "mean": "2004 年", "se": "介词宾语", "lk": [[0, "preposition · 介词"]]}, "4": {"w": "Tilly", "pos": "noun", "posL": "Proper Noun (Name) · 专有名词（人名）", "ipa": "/ˈtɪli smɪθ/", "mean": "Tilly Smith（英国女孩：名 Tilly，姓 Smith）", "se": "主语", "lk": [[13, "linking verb · 系动词"], [9, "appositive · 同位语", "a 10-year-old English schoolgirl", "同位语"]], "grp": [4, 5], "head": "Tilly Smith"}, "5": {"w": "Smith,", "pos": "noun", "posL": "Proper Noun (Name) · 专有名词（人名）", "ipa": "/ˈtɪli smɪθ/", "mean": "Tilly Smith（英国女孩：名 Tilly，姓 Smith）", "se": "主语", "lk": [[13, "linking verb · 系动词"], [9, "appositive · 同位语", "a 10-year-old English schoolgirl", "同位语"]], "grp": [4, 5], "head": "Tilly Smith"}, "6": {"w": "a", "pos": "det", "posL": "Article · 不定冠词", "ipa": "/ə/", "mean": "一（个）", "se": "限定词", "lk": [[9, "appositive · 同位语", "a 10-year-old English schoolgirl", "同位语"]]}, "7": {"w": "10-year-old", "pos": "adj", "posL": "Compound Adjective · 复合形容词", "ipa": "ten-year-old", "mean": "10 岁的", "se": "定语", "lk": [[9, "appositive · 同位语"]], "wb": "10 + year + old 用连字符连成一个词作定语，year 不加 s"}, "8": {"w": "English", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈɪŋɡlɪʃ/", "mean": "英格兰的", "se": "定语", "lk": [[9, "appositive · 同位语"]]}, "9": {"w": "schoolgirl,", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈskuːlɡɜːl/", "mean": "女学生", "se": "同位语", "lk": [[4, "subject · 主语", "Tilly Smith", "主语"]], "wb": "school（学校）+ girl（女孩）→ 女学生"}, "10": {"w": "and", "pos": "conj", "posL": "Conjunction · 并列连词", "ipa": "/ænd/", "mean": "和", "se": "连词", "lk": [[4, "subject · 主语", "Tilly Smith", "主语"], [12, "subject · 主语", "her family", "主语"]]}, "11": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[12, "subject · 主语"]]}, "12": {"w": "family", "pos": "noun", "posL": "Noun · 集体名词", "ipa": "/ˈfæməli/", "mean": "家人", "se": "主语", "lk": [[13, "linking verb · 系动词"], [15, "predicative · 表语", "on holiday", "表语"]]}, "13": {"w": "were", "pos": "verb", "posL": "Linking Verb · 系动词（be 的过去式）", "ipa": "/wɜː/", "mean": "是；处在（某种状态）", "se": "系动词", "lk": [[4, "subject · 主语", "Tilly Smith", "主语"], [15, "predicative · 表语", "on holiday", "表语"]]}, "14": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "处于（度假状态）", "se": "介词", "lk": [[15, "object of a preposition · 介词宾语"]], "ch": "on holiday 在度假"}, "15": {"w": "holiday", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈhɒlədeɪ/", "mean": "假期", "se": "介词宾语", "lk": [[14, "preposition · 介词"]], "ch": "on holiday 在度假"}, "16": {"w": "in", "pos": "prep", "posL": "Preposition · 介词（地点）", "ipa": "/ɪn/", "mean": "在（某地）", "se": "介词", "lk": [[17, "object of a preposition · 介词宾语"]]}, "17": {"w": "Phuket,", "pos": "noun", "posL": "Proper Noun (Place) · 专有名词（地名）", "ipa": "/puːˈket/", "mean": "普吉岛", "se": "介词宾语", "lk": [[16, "preposition · 介词"], [18, "location · 所在国家"]], "ch": "in Phuket, Thailand 在泰国普吉岛"}, "18": {"w": "Thailand.", "pos": "noun", "posL": "Proper Noun (Place) · 专有名词（地名）", "ipa": "/ˈtaɪlænd/", "mean": "泰国", "se": "地点补充说明", "lk": [[17, "object of a preposition · 介词宾语"]], "ch": "Phuket, Thailand 普吉岛，泰国"}, "19": {"w": "Everyone", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈevriwʌn/", "mean": "每个人", "se": "主语", "lk": [[21, "predicate · 谓语", "was enjoying", "谓语"]], "wb": "every + one；作主语时谓语用单数（was）"}, "20": {"w": "was", "pos": "verb", "posL": "Auxiliary Verb · 助动词（be 的过去式）", "ipa": "/wɒz/", "mean": "（和 -ing 一起构成过去进行时：那时正在……）", "se": "助动词", "lk": [[21, "predicate · 谓语"], [19, "subject · 主语"]], "ch": "was / were + 动词-ing：过去某一时刻正在做"}, "21": {"w": "enjoying", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/ɪnˈdʒɔɪɪŋ/", "mean": "享受", "se": "谓语", "lk": [[19, "subject · 主语"], [24, "object · 宾语", "the beautiful weather", "宾语"]], "ch": "enjoy the weather 享受好天气"}, "22": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[24, "object · 宾语"]]}, "23": {"w": "beautiful", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈbjuːtɪfl/", "mean": "美好的", "se": "定语", "lk": [[24, "object · 宾语"]], "wb": "beauty（美）+ -ful → 美好的"}, "24": {"w": "weather", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/ˈweðə/", "mean": "天气", "se": "宾语", "lk": [[21, "predicate · 谓语", "was enjoying", "谓语"]]}, "25": {"w": "that", "pos": "det", "posL": "Demonstrative Determiner · 指示限定词", "ipa": "/ðæt/", "mean": "那（个）", "se": "限定词", "lk": [[26, "time adverbial · 时间状语", "that morning", "时间状语"]]}, "26": {"w": "morning.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈmɔːnɪŋ/", "mean": "早上", "se": "时间状语", "lk": [[21, "predicate · 谓语", "was enjoying", "谓语"]], "ch": "that morning 那天早上（前面不加介词）"}, "27": {"w": "Some", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/sʌm/", "mean": "一些", "se": "限定词", "lk": [[28, "subject · 主语"]], "ch": "some …, and some … 一些……，另一些……"}, "28": {"w": "people", "pos": "noun", "posL": "Noun (Plural) · 名词（复数）", "ipa": "/ˈpiːpl/", "mean": "人们", "se": "主语", "lk": [[30, "predicate · 谓语", "were swimming", "谓语"]]}, "29": {"w": "were", "pos": "verb", "posL": "Auxiliary Verb · 助动词（be 的过去式）", "ipa": "/wɜː/", "mean": "（和 -ing 一起构成过去进行时：那时正在……）", "se": "助动词", "lk": [[30, "predicate · 谓语"], [28, "subject · 主语", "Some people", "主语"]], "ch": "was / were + 动词-ing：过去某一时刻正在做"}, "30": {"w": "swimming", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/ˈswɪmɪŋ/", "mean": "游泳", "se": "谓语", "lk": [[28, "subject · 主语", "Some people", "主语"], [33, "place adverbial · 地点状语", "in the sea", "地点状语"]], "wb": "swim → swimming（双写 m 再加 -ing）"}, "31": {"w": "in", "pos": "prep", "posL": "Preposition · 介词（地点）", "ipa": "/ɪn/", "mean": "在……里", "se": "介词", "lk": [[33, "object of a preposition · 介词宾语", "the sea", "介词宾语"]], "ch": "in the sea 在海里"}, "32": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[33, "object of a preposition · 介词宾语"]]}, "33": {"w": "sea,", "pos": "noun", "posL": "Noun · 名词", "ipa": "/siː/", "mean": "大海", "se": "介词宾语", "lk": [[31, "preposition · 介词"]]}, "34": {"w": "and", "pos": "conj", "posL": "Conjunction · 并列连词", "ipa": "/ænd/", "mean": "而", "se": "连词", "lk": [[30, "predicate · 谓语", "were swimming", "谓语"], [37, "predicate · 谓语", "were relaxing", "谓语"]]}, "35": {"w": "some", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/sʌm/", "mean": "另一些人", "se": "主语", "lk": [[37, "predicate · 谓语", "were relaxing", "谓语"], [28, "referent · 指代对象", "people"]], "ch": "some …, and some … 一些……，另一些……"}, "36": {"w": "were", "pos": "verb", "posL": "Auxiliary Verb · 助动词（be 的过去式）", "ipa": "/wɜː/", "mean": "（和 -ing 一起构成过去进行时：那时正在……）", "se": "助动词", "lk": [[37, "predicate · 谓语"], [35, "subject · 主语"]], "ch": "was / were + 动词-ing：过去某一时刻正在做"}, "37": {"w": "relaxing", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/rɪˈlæksɪŋ/", "mean": "放松，休息", "se": "谓语", "lk": [[35, "subject · 主语"], [40, "place adverbial · 地点状语", "on the beach", "地点状语"]]}, "38": {"w": "on", "pos": "prep", "posL": "Preposition · 介词（地点）", "ipa": "/ɒn/", "mean": "在……上", "se": "介词", "lk": [[40, "object of a preposition · 介词宾语", "the beach", "介词宾语"]], "ch": "on the beach 在沙滩上"}, "39": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[40, "object of a preposition · 介词宾语"]]}, "40": {"w": "beach.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/biːtʃ/", "mean": "沙滩，海滩", "se": "介词宾语", "lk": [[38, "preposition · 介词"]]}, "41": {"w": "But", "pos": "conj", "posL": "Conjunction · 转折连词", "ipa": "/bʌt/", "mean": "但是", "se": "连词", "lk": [[53, "predicate · 谓语"]]}, "42": {"w": "while", "pos": "conj", "posL": "Conjunction · 从属连词（时间）", "ipa": "/waɪl/", "mean": "当……的时候", "se": "连词", "lk": [[45, "predicate · 谓语", "was walking", "谓语"], [53, "predicate · 谓语"]], "ch": "while + 过去进行时：一件事正在进行，另一件事发生了"}, "43": {"w": "Tilly", "pos": "noun", "posL": "Proper Noun (Name) · 专有名词（人名）", "ipa": "/ˈtɪli/", "mean": "蒂莉", "se": "主语", "lk": [[45, "predicate · 谓语", "was walking", "谓语"]]}, "44": {"w": "was", "pos": "verb", "posL": "Auxiliary Verb · 助动词（be 的过去式）", "ipa": "/wɒz/", "mean": "（和 -ing 一起构成过去进行时：那时正在……）", "se": "助动词", "lk": [[45, "predicate · 谓语"], [43, "subject · 主语"]], "ch": "was / were + 动词-ing：过去某一时刻正在做"}, "45": {"w": "walking", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/ˈwɔːkɪŋ/", "mean": "走，散步", "se": "谓语", "lk": [[43, "subject · 主语"], [48, "place adverbial · 地点状语", "along the beach", "地点状语"]]}, "46": {"w": "along", "pos": "prep", "posL": "Preposition · 介词（路线）", "ipa": "/əˈlɒŋ/", "mean": "沿着", "se": "介词", "lk": [[48, "object of a preposition · 介词宾语", "the beach", "介词宾语"], [45, "predicate · 谓语", "was walking", "谓语"]], "ch": "walk along the beach 沿着沙滩走"}, "47": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[48, "object of a preposition · 介词宾语"]]}, "48": {"w": "beach", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/biːtʃ/", "mean": "沙滩", "se": "介词宾语", "lk": [[46, "preposition · 介词"]]}, "49": {"w": "with", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/wɪð/", "mean": "和……一起", "se": "介词", "lk": [[51, "object of a preposition · 介词宾语", "her family", "介词宾语"]]}, "50": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[51, "object of a preposition · 介词宾语"]]}, "51": {"w": "family,", "pos": "noun", "posL": "Noun · 集体名词", "ipa": "/ˈfæməli/", "mean": "家人", "se": "介词宾语", "lk": [[49, "preposition · 介词"]]}, "52": {"w": "she", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/ʃiː/", "mean": "她（蒂莉）", "se": "主语", "lk": [[53, "predicate · 谓语"], [43, "referent · 指代对象", "Tilly"]]}, "53": {"w": "noticed", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/ˈnəʊtɪst/", "mean": "注意到", "se": "谓语", "lk": [[52, "subject · 主语"], [54, "object · 宾语", "something strange", "宾语"], [46, "adverbial clause · 状语从句", "while Tilly was walking along the beach with her family", "时间状语从句"]], "wb": "notice → noticed（一般过去时：切进来的一下）"}, "54": {"w": "something", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈsʌmθɪŋ/", "mean": "某事", "se": "宾语", "lk": [[53, "predicate · 谓语"], [55, "attribute · 定语"]], "ch": "something + 形容词：something strange 奇怪的事"}, "55": {"w": "strange.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/streɪndʒ/", "mean": "奇怪的", "se": "定语", "lk": [[54, "object · 宾语"]], "ch": "something strange（形容词放在 something 后面）"}, "56": {"w": "Thick", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/θɪk/", "mean": "厚的", "se": "定语", "lk": [[58, "subject · 主语"]]}, "57": {"w": "white", "pos": "adj", "posL": "Adjective · 形容词（颜色）", "ipa": "/waɪt/", "mean": "白色的", "se": "定语", "lk": [[58, "subject · 主语"]]}, "58": {"w": "froth", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/frɒθ/", "mean": "泡沫", "se": "主语", "lk": [[60, "predicate · 谓语", "was forming", "谓语"], [65, "place adverbial · 地点状语", "on top of the waves", "地点状语"]]}, "59": {"w": "was", "pos": "verb", "posL": "Auxiliary Verb · 助动词（be 的过去式）", "ipa": "/wɒz/", "mean": "（和 -ing 一起构成过去进行时：那时正在……）", "se": "助动词", "lk": [[60, "predicate · 谓语"], [58, "subject · 主语", "Thick white froth", "主语"]], "ch": "was / were + 动词-ing：过去某一时刻正在做"}, "60": {"w": "forming", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/ˈfɔːmɪŋ/", "mean": "形成", "se": "谓语", "lk": [[58, "subject · 主语", "Thick white froth", "主语"], [65, "place adverbial · 地点状语", "on top of the waves", "地点状语"]]}, "61": {"w": "on", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ɒn/", "mean": "在……上", "se": "介词", "lk": [[62, "object of a preposition · 介词宾语"]], "ch": "on top of … 在……的顶上"}, "62": {"w": "top", "pos": "noun", "posL": "Noun · 名词", "ipa": "/tɒp/", "mean": "顶部", "se": "介词宾语", "lk": [[61, "preposition · 介词"], [65, "attribute · 定语", "of the waves", "定语"]], "ch": "on top of … 在……的顶上"}, "63": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……的", "se": "介词", "lk": [[65, "object of a preposition · 介词宾语", "the waves", "介词宾语"]], "ch": "on top of … 在……的顶上"}, "64": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[65, "object of a preposition · 介词宾语"]]}, "65": {"w": "waves.", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/weɪvz/", "mean": "海浪", "se": "介词宾语", "lk": [[63, "preposition · 介词"]]}, "66": {"w": "Next,", "pos": "adv", "posL": "Adverb · 副词（顺序）", "ipa": "/nekst/", "mean": "接着", "se": "状语", "lk": [[68, "predicate · 谓语"]]}, "67": {"w": "she", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/ʃiː/", "mean": "她（蒂莉）", "se": "主语", "lk": [[68, "predicate · 谓语"]]}, "68": {"w": "saw", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/sɔː/", "mean": "看见", "se": "谓语", "lk": [[67, "subject · 主语"], [73, "predicate · 谓语", "were coming in", "从句谓语"]], "wb": "see → saw（不规则变化）"}, "69": {"w": "that", "pos": "conj", "posL": "Conjunction · 连词（引出宾语从句）", "ipa": "/ðæt/", "mean": "（引出看见的内容）", "se": "连词", "lk": [[68, "predicate · 谓语"], [73, "predicate · 谓语", "were coming in", "从句谓语"]]}, "70": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[71, "subject · 主语"]]}, "71": {"w": "waves", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/weɪvz/", "mean": "海浪", "se": "主语", "lk": [[73, "predicate · 谓语", "were coming in", "谓语"]]}, "72": {"w": "were", "pos": "verb", "posL": "Auxiliary Verb · 助动词（be 的过去式）", "ipa": "/wɜː/", "mean": "（和 -ing 一起构成过去进行时：那时正在……）", "se": "助动词", "lk": [[73, "predicate · 谓语"], [71, "subject · 主语", "the waves", "主语"]], "ch": "was / were + 动词-ing：过去某一时刻正在做"}, "73": {"w": "coming", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/ˈkʌmɪŋ/", "mean": "涌来（和 in 连用）", "se": "谓语", "lk": [[71, "subject · 主语", "the waves", "主语"], [74, "particle · 小品词"]], "ch": "come in （潮水）涌进来"}, "74": {"w": "in", "pos": "adv", "posL": "Adverbial Particle · 副词小品词", "ipa": "/ɪn/", "mean": "进来，往岸上", "se": "小品词", "lk": [[73, "predicate · 谓语"]], "ch": "come in 涌进来 ↔ go out 退出去"}, "75": {"w": "instead", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/ɪnˈsted/", "mean": "（和 of 连用）而不是", "se": "状语", "lk": [[76, "preposition · 介词"], [73, "predicate · 谓语", "were coming in", "谓语"]], "ch": "instead of doing 而不是做……"}, "76": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "（instead of 而不是）", "se": "介词", "lk": [[77, "object of a preposition · 介词宾语", "going out", "介词宾语"]], "ch": "instead of + 动词-ing"}, "77": {"w": "going", "pos": "verb", "posL": "Gerund · 动名词", "ipa": "/ˈɡəʊɪŋ/", "mean": "退（和 out 连用）", "se": "介词宾语", "lk": [[76, "preposition · 介词"], [78, "particle · 小品词"]], "ch": "go out （潮水）退出去"}, "78": {"w": "out.", "pos": "adv", "posL": "Adverbial Particle · 副词小品词", "ipa": "/aʊt/", "mean": "出去，往外", "se": "小品词", "lk": [[77, "object of a preposition · 介词宾语"]], "ch": "go out 退出去 ↔ come in 涌进来"}}, "p2": {"0": {"w": "Just", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/dʒʌst/", "mean": "正好", "se": "状语", "lk": [[1, "time adverbial · 时间状语"]], "ch": "just then 就在那时"}, "1": {"w": "then,", "pos": "adv", "posL": "Adverb · 副词（时间）", "ipa": "/ðen/", "mean": "那时", "se": "时间状语", "lk": [[3, "predicate · 谓语"]], "ch": "just then 就在那时"}, "2": {"w": "she", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/ʃiː/", "mean": "她（蒂莉）", "se": "主语", "lk": [[3, "predicate · 谓语"]]}, "3": {"w": "remembered", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/rɪˈmembəd/", "mean": "想起", "se": "谓语", "lk": [[2, "subject · 主语"], [5, "object · 宾语", "something important", "宾语"]]}, "4": {"w": "something", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈsʌmθɪŋ/", "mean": "某事", "se": "宾语", "lk": [[3, "predicate · 谓语"], [5, "attribute · 定语"]], "ch": "something + 形容词：something important 重要的事"}, "5": {"w": "important.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ɪmˈpɔːtnt/", "mean": "重要的", "se": "定语", "lk": [[4, "object · 宾语"]]}, "6": {"w": "Two", "pos": "num", "posL": "Numeral · 数词", "ipa": "/tuː/", "mean": "两（个）", "se": "定语", "lk": [[7, "time adverbial · 时间状语"]]}, "7": {"w": "weeks", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/wiːks/", "mean": "星期，周", "se": "时间状语", "lk": [[8, "adverbial · 状语"]], "ch": "two weeks before 两周以前（以过去某时为准往前推）"}, "8": {"w": "before,", "pos": "adv", "posL": "Adverb · 副词（时间）", "ipa": "/bɪˈfɔː/", "mean": "以前", "se": "时间状语", "lk": [[13, "predicate · 谓语", "had explained", "谓语"]], "ch": "… before（从那天往前算）↔ … ago（从现在往前算）"}, "9": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[11, "subject · 主语"]]}, "10": {"w": "geography", "pos": "noun", "posL": "Noun · 名词（作定语）", "ipa": "/dʒiˈɒɡrəfi/", "mean": "地理", "se": "定语", "lk": [[11, "subject · 主语"]], "ch": "geography teacher 地理老师"}, "11": {"w": "teacher", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈtiːtʃə/", "mean": "老师", "se": "主语", "lk": [[13, "predicate · 谓语", "had explained", "谓语"]]}, "12": {"w": "had", "pos": "verb", "posL": "Auxiliary Verb · 助动词（have 的过去式）", "ipa": "/hæd/", "mean": "（和过去分词构成过去完成时）", "se": "助动词", "lk": [[13, "predicate · 谓语"]], "ch": "had + 过去分词：在过去某时之前就已经发生"}, "13": {"w": "explained", "pos": "verb", "posL": "Verb (Past Participle) · 动词过去分词", "ipa": "/ɪkˈspleɪnd/", "mean": "讲解，解释", "se": "谓语", "lk": [[11, "subject · 主语", "her geography teacher", "主语"], [15, "subject · 主语"], [20, "predicate · 谓语", "could create", "从句谓语"]], "wb": "had explained：比 Tilly 想起的那天更早"}, "14": {"w": "that", "pos": "conj", "posL": "Conjunction · 连词（引出宾语从句）", "ipa": "/ðæt/", "mean": "（引出讲解的内容）", "se": "连词", "lk": [[13, "predicate · 谓语"]]}, "15": {"w": "earthquakes", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/ˈɜːθkweɪks/", "mean": "地震", "se": "主语", "lk": [[20, "predicate · 谓语", "could create", "谓语"], [18, "attribute · 定语", "under the sea", "定语"]], "wb": "earth（大地）+ quake（震动）→ 地震"}, "16": {"w": "under", "pos": "prep", "posL": "Preposition · 介词（位置）", "ipa": "/ˈʌndə/", "mean": "在……下面", "se": "介词", "lk": [[18, "object of a preposition · 介词宾语", "the sea", "介词宾语"], [15, "subject · 主语"]], "ch": "under the sea 海底的"}, "17": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[18, "object of a preposition · 介词宾语"]]}, "18": {"w": "sea", "pos": "noun", "posL": "Noun · 名词", "ipa": "/siː/", "mean": "大海", "se": "介词宾语", "lk": [[16, "preposition · 介词"]]}, "19": {"w": "could", "pos": "verb", "posL": "Modal Verb · 情态动词（can 的过去式）", "ipa": "/kʊd/", "mean": "可能（会）", "se": "情态动词", "lk": [[20, "predicate · 谓语"]]}, "20": {"w": "create", "pos": "verb", "posL": "Verb · 动词", "ipa": "/kriˈeɪt/", "mean": "引发，造成", "se": "谓语", "lk": [[15, "subject · 主语"], [22, "object · 宾语", "dangerous waves", "宾语"]]}, "21": {"w": "dangerous", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈdeɪndʒərəs/", "mean": "危险的", "se": "定语", "lk": [[22, "object · 宾语"]], "wb": "danger（危险）+ -ous → 危险的"}, "22": {"w": "waves", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/weɪvz/", "mean": "海浪", "se": "宾语", "lk": [[20, "predicate · 谓语"], [24, "attribute · 定语", "called tsunamis", "定语"]]}, "23": {"w": "called", "pos": "verb", "posL": "Past Participle · 过去分词", "ipa": "/kɔːld/", "mean": "被叫作", "se": "定语", "lk": [[22, "object · 宾语"], [24, "name complement · 名称补足语"]], "ch": "… called … 叫作……的"}, "24": {"w": "tsunamis!", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/tsuːˈnɑːmiz/", "mean": "海啸", "se": "名称补足语", "lk": [[23, "attribute · 定语"], [22, "object · 宾语"]], "ch": "waves called tsunamis 名为海啸的海浪"}}, "p3": {"0": {"w": "“I", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/aɪ/", "mean": "我（蒂莉）", "se": "主语", "lk": [[1, "predicate · 谓语"]]}, "1": {"w": "know", "pos": "verb", "posL": "Verb · 动词", "ipa": "/nəʊ/", "mean": "知道", "se": "谓语", "lk": [[0, "subject · 主语"], [5, "object clause · 宾语从句", "what’s going to happen", "宾语从句"]]}, "2": {"w": "what’s", "pos": "pron", "posL": "Question Word + is · what is 的缩写", "ipa": "/wɒts/", "mean": "什么（what 作主语，’s 是 is）", "se": "主语＋助动词", "lk": [[5, "predicate · 谓语", "going to happen", "谓语的一部分"]], "wb": "what is → what’s"}, "3": {"w": "going", "pos": "verb", "posL": "Verb (-ing) · 现在分词（be going to 结构）", "ipa": "/ˈɡəʊɪŋ/", "mean": "（be going to 将要）", "se": "谓语", "lk": [[5, "predicate · 谓语"]], "ch": "be going to + 动词原形：将要"}, "4": {"w": "to", "pos": "prep", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "连接后面的动词原形", "se": "不定式符号", "lk": [[5, "predicate · 谓语"]], "ch": "be going to + 动词原形：将要"}, "5": {"w": "happen!", "pos": "verb", "posL": "Verb · 动词", "ipa": "/ˈhæpən/", "mean": "发生", "se": "谓语", "lk": [[2, "subject · 主语"]], "ch": "be going to happen 将要发生"}, "6": {"w": "There’s", "pos": "phr", "posL": "there + is · there is 的缩写", "ipa": "/ðeəz/", "mean": "将会有（there is going to be）", "se": "引导词＋谓语", "lk": [[12, "subject · 主语", "a big wave", "主语"]], "wb": "there is → there’s"}, "7": {"w": "going", "pos": "verb", "posL": "Verb (-ing) · 现在分词（be going to 结构）", "ipa": "/ˈɡəʊɪŋ/", "mean": "（be going to 将要）", "se": "谓语", "lk": [[9, "predicate · 谓语"]], "ch": "there is going to be … 将会有……（根据眼前的迹象）"}, "8": {"w": "to", "pos": "prep", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "连接后面的动词原形", "se": "不定式符号", "lk": [[9, "predicate · 谓语"]], "ch": "there is going to be … 将会有……"}, "9": {"w": "be", "pos": "verb", "posL": "Verb · 动词原形（be）", "ipa": "/biː/", "mean": "有，存在", "se": "谓语", "lk": [[12, "subject · 主语", "a big wave", "主语"]], "ch": "there is going to be … 将会有……"}, "10": {"w": "a", "pos": "det", "posL": "Article · 不定冠词", "ipa": "/ə/", "mean": "一（个）", "se": "限定词", "lk": [[12, "subject · 主语"]]}, "11": {"w": "big", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/bɪɡ/", "mean": "大的", "se": "定语", "lk": [[12, "subject · 主语"]]}, "12": {"w": "wave,”", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/weɪv/", "mean": "浪", "se": "主语", "lk": [[6, "introductory word · 引导词"], [9, "predicate · 谓语"]]}, "13": {"w": "Tilly", "pos": "noun", "posL": "Proper Noun (Name) · 专有名词（人名）", "ipa": "/ˈtɪli/", "mean": "蒂莉", "se": "主语", "lk": [[14, "predicate · 谓语"]]}, "14": {"w": "cried.", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/kraɪd/", "mean": "喊道", "se": "谓语", "lk": [[13, "subject · 主语"], [12, "subject · 主语", "a big wave", "引语中的主语"]], "wb": "cry → cried（y 变 i 加 -ed）；这里是“大喊”，不是“哭”"}, "15": {"w": "Unfortunately,", "pos": "adv", "posL": "Adverb · 副词（评注）", "ipa": "/ʌnˈfɔːtʃənətli/", "mean": "不幸的是", "se": "状语", "lk": [[19, "predicate · 谓语"]], "wb": "un-（不）+ fortunate（幸运的）+ -ly → 不幸地"}, "16": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[17, "subject · 主语"]]}, "17": {"w": "family", "pos": "noun", "posL": "Noun · 集体名词", "ipa": "/ˈfæməli/", "mean": "家人", "se": "主语", "lk": [[19, "predicate · 谓语", "didn’t believe", "谓语"], [22, "predicate · 谓语", "wanted", "谓语"]]}, "18": {"w": "didn’t", "pos": "verb", "posL": "Auxiliary Verb · 助动词（did not 的缩写）", "ipa": "/ˈdɪdnt/", "mean": "没有，不（过去）", "se": "助动词", "lk": [[19, "predicate · 谓语"]], "wb": "did not → didn’t"}, "19": {"w": "believe", "pos": "verb", "posL": "Verb · 动词", "ipa": "/bɪˈliːv/", "mean": "相信", "se": "谓语", "lk": [[17, "subject · 主语"], [20, "object · 宾语"]]}, "20": {"w": "her", "pos": "pron", "posL": "Personal Pronoun · 人称代词（宾格）", "ipa": "/hɜː/", "mean": "她（蒂莉）", "se": "宾语", "lk": [[19, "predicate · 谓语"]]}, "21": {"w": "and", "pos": "conj", "posL": "Conjunction · 并列连词", "ipa": "/ænd/", "mean": "并且", "se": "连词", "lk": [[19, "predicate · 谓语"], [22, "predicate · 谓语"]]}, "22": {"w": "wanted", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/ˈwɒntɪd/", "mean": "想要", "se": "谓语", "lk": [[17, "subject · 主语"], [24, "object · 宾语", "to continue their walk", "宾语"]], "ch": "want to do 想要做"}, "23": {"w": "to", "pos": "prep", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（引出动词原形）", "se": "不定式符号", "lk": [[24, "object · 宾语"]]}, "24": {"w": "continue", "pos": "verb", "posL": "Verb · 动词（不定式）", "ipa": "/kənˈtɪnjuː/", "mean": "继续", "se": "宾语", "lk": [[22, "predicate · 谓语"], [26, "object · 宾语", "their walk", "宾语"]]}, "25": {"w": "their", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/ðeə/", "mean": "他们的", "se": "限定词", "lk": [[26, "object · 宾语"]]}, "26": {"w": "walk.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɔːk/", "mean": "散步", "se": "宾语", "lk": [[24, "object · 宾语"]], "ch": "continue the walk 接着散步"}, "27": {"w": "However,", "pos": "adv", "posL": "Adverb · 副词（转折）", "ipa": "/haʊˈevə/", "mean": "然而", "se": "状语", "lk": [[29, "predicate · 谓语"]]}, "28": {"w": "Tilly", "pos": "noun", "posL": "Proper Noun (Name) · 专有名词（人名）", "ipa": "/ˈtɪli/", "mean": "蒂莉", "se": "主语", "lk": [[29, "predicate · 谓语"]]}, "29": {"w": "refused", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/rɪˈfjuːzd/", "mean": "拒绝，不肯", "se": "谓语", "lk": [[28, "subject · 主语"], [31, "object · 宾语", "to take a single step further", "宾语"]], "ch": "refuse to do 不肯做"}, "30": {"w": "to", "pos": "prep", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（引出动词原形）", "se": "不定式符号", "lk": [[31, "object · 宾语"]]}, "31": {"w": "take", "pos": "verb", "posL": "Verb · 动词（不定式）", "ipa": "/teɪk/", "mean": "迈出（一步）", "se": "宾语", "lk": [[29, "predicate · 谓语"], [34, "object · 宾语", "a single step", "宾语"]], "ch": "take a step 迈一步"}, "32": {"w": "a", "pos": "det", "posL": "Article · 不定冠词", "ipa": "/ə/", "mean": "一（个）", "se": "限定词", "lk": [[34, "object · 宾语"]]}, "33": {"w": "single", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈsɪŋɡl/", "mean": "单个的，仅一（步）", "se": "定语", "lk": [[34, "object · 宾语"]], "ch": "a single step 哪怕一步"}, "34": {"w": "step", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/step/", "mean": "一步", "se": "宾语", "lk": [[31, "object · 宾语"]]}, "35": {"w": "further.", "pos": "adv", "posL": "Adverb · 副词（比较级）", "ipa": "/ˈfɜːðə/", "mean": "再往前", "se": "状语", "lk": [[31, "object · 宾语"]], "wb": "far 的比较级（指距离、程度）"}, "36": {"w": "Finally,", "pos": "adv", "posL": "Adverb · 副词（顺序）", "ipa": "/ˈfaɪnəli/", "mean": "最后", "se": "状语", "lk": [[39, "predicate · 谓语"]]}, "37": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[38, "subject · 主语"]]}, "38": {"w": "mother", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈmʌðə/", "mean": "妈妈", "se": "主语", "lk": [[39, "predicate · 谓语"]]}, "39": {"w": "decided", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/dɪˈsaɪdɪd/", "mean": "决定", "se": "谓语", "lk": [[38, "subject · 主语", "her mother", "主语"], [41, "object · 宾语", "to continue the walk", "宾语"]], "ch": "decide to do 决定做"}, "40": {"w": "to", "pos": "prep", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（引出动词原形）", "se": "不定式符号", "lk": [[41, "object · 宾语"]]}, "41": {"w": "continue", "pos": "verb", "posL": "Verb · 动词（不定式）", "ipa": "/kənˈtɪnjuː/", "mean": "继续", "se": "宾语", "lk": [[39, "predicate · 谓语"], [43, "object · 宾语", "the walk", "宾语"]]}, "42": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[43, "object · 宾语"]]}, "43": {"w": "walk", "pos": "noun", "posL": "Noun · 名词", "ipa": "/wɔːk/", "mean": "散步", "se": "宾语", "lk": [[41, "object · 宾语"]]}, "44": {"w": "alone,", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/əˈləʊn/", "mean": "独自", "se": "方式状语", "lk": [[41, "object · 宾语"]]}, "45": {"w": "and", "pos": "conj", "posL": "Conjunction · 并列连词", "ipa": "/ænd/", "mean": "而", "se": "连词", "lk": [[39, "predicate · 谓语"], [51, "predicate · 谓语"]]}, "46": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[47, "subject · 主语"]]}, "47": {"w": "rest", "pos": "noun", "posL": "Noun · 名词", "ipa": "/rest/", "mean": "其余的人", "se": "主语", "lk": [[51, "predicate · 谓语"], [50, "attribute · 定语", "of her family", "定语"]], "ch": "the rest of … ……中其余的"}, "48": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……中的", "se": "介词", "lk": [[50, "object of a preposition · 介词宾语", "her family", "介词宾语"]], "ch": "the rest of …"}, "49": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[50, "object of a preposition · 介词宾语"]]}, "50": {"w": "family", "pos": "noun", "posL": "Noun · 集体名词", "ipa": "/ˈfæməli/", "mean": "家人", "se": "介词宾语", "lk": [[48, "preposition · 介词"]]}, "51": {"w": "returned", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/rɪˈtɜːnd/", "mean": "回到", "se": "谓语", "lk": [[47, "subject · 主语", "the rest of her family", "主语"], [54, "place adverbial · 地点状语", "to the hotel", "地点状语"]], "ch": "return to … 回到……"}, "52": {"w": "to", "pos": "prep", "posL": "Preposition · 介词（方向）", "ipa": "/tuː/", "mean": "到", "se": "介词", "lk": [[54, "object of a preposition · 介词宾语", "the hotel", "介词宾语"]]}, "53": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[54, "object of a preposition · 介词宾语"]]}, "54": {"w": "hotel.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/həʊˈtel/", "mean": "酒店", "se": "介词宾语", "lk": [[52, "preposition · 介词"]]}}, "p4": {"0": {"w": "Back", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/bæk/", "mean": "回到", "se": "地点状语", "lk": [[3, "place adverbial · 地点状语", "at the hotel", "地点状语"], [6, "predicate · 谓语"]], "ch": "back at … 回到……"}, "1": {"w": "at", "pos": "prep", "posL": "Preposition · 介词（地点）", "ipa": "/æt/", "mean": "在", "se": "介词", "lk": [[3, "object of a preposition · 介词宾语", "the hotel", "介词宾语"]]}, "2": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[3, "object of a preposition · 介词宾语"]]}, "3": {"w": "hotel,", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/həʊˈtel/", "mean": "酒店", "se": "介词宾语", "lk": [[1, "preposition · 介词"]]}, "4": {"w": "Tilly’s", "pos": "noun", "posL": "Possessive Noun · 名词所有格", "ipa": "/ˈtɪliz/", "mean": "蒂莉的", "se": "定语", "lk": [[5, "subject · 主语"]], "wb": "Tilly + ’s → 蒂莉的"}, "5": {"w": "father", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈfɑːðə/", "mean": "爸爸", "se": "主语", "lk": [[6, "predicate · 谓语"]]}, "6": {"w": "told", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/təʊld/", "mean": "告诉", "se": "谓语", "lk": [[5, "subject · 主语", "Tilly’s father", "主语"], [9, "object · 宾语", "a security guard", "宾语"], [12, "adverbial · 状语", "about the tsunami", "状语"]], "ch": "tell sb. about sth. 告诉某人关于某事", "wb": "tell → told（不规则变化）"}, "7": {"w": "a", "pos": "det", "posL": "Article · 不定冠词", "ipa": "/ə/", "mean": "一（个）", "se": "限定词", "lk": [[9, "object · 宾语"]]}, "8": {"w": "security", "pos": "noun", "posL": "Noun · 名词（作定语）", "ipa": "/sɪˈkjʊərəti/", "mean": "安全；保安", "se": "定语", "lk": [[9, "object · 宾语"]], "ch": "security guard 保安"}, "9": {"w": "guard", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ɡɑːd/", "mean": "警卫，保安", "se": "宾语", "lk": [[6, "predicate · 谓语"]], "ch": "security guard 保安"}, "10": {"w": "about", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əˈbaʊt/", "mean": "关于", "se": "介词", "lk": [[12, "object of a preposition · 介词宾语", "the tsunami", "介词宾语"]]}, "11": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[12, "object of a preposition · 介词宾语"]]}, "12": {"w": "tsunami.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/tsuːˈnɑːmi/", "mean": "海啸", "se": "介词宾语", "lk": [[10, "preposition · 介词"]]}, "13": {"w": "The", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[15, "subject · 主语"]]}, "14": {"w": "security", "pos": "noun", "posL": "Noun · 名词（作定语）", "ipa": "/sɪˈkjʊərəti/", "mean": "安全；保安", "se": "定语", "lk": [[15, "subject · 主语"]], "ch": "security guard 保安"}, "15": {"w": "guard", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ɡɑːd/", "mean": "保安", "se": "主语", "lk": [[16, "linking verb · 系动词"]]}, "16": {"w": "was", "pos": "verb", "posL": "Linking Verb · 系动词（be 的过去式）", "ipa": "/wɒz/", "mean": "是；感到", "se": "系动词", "lk": [[15, "subject · 主语", "The security guard", "主语"], [17, "predicative · 表语"]]}, "17": {"w": "shocked.", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ʃɒkt/", "mean": "震惊的", "se": "表语", "lk": [[16, "linking verb · 系动词"]], "wb": "shock（震惊）+ -ed → 感到震惊的（说人）"}, "18": {"w": "He", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/hiː/", "mean": "他（保安）", "se": "主语", "lk": [[19, "predicate · 谓语"], [15, "referent · 指代对象", "guard"]]}, "19": {"w": "knew", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/njuː/", "mean": "知道", "se": "谓语", "lk": [[18, "subject · 主语"], [23, "object of a preposition · 介词宾语", "the huge earthquake", "介词宾语"]], "ch": "know about … 知道……的事", "wb": "know → knew（不规则变化）"}, "20": {"w": "about", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əˈbaʊt/", "mean": "关于", "se": "介词", "lk": [[23, "object of a preposition · 介词宾语", "the huge earthquake", "介词宾语"]]}, "21": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[23, "object of a preposition · 介词宾语"]]}, "22": {"w": "huge", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/hjuːdʒ/", "mean": "巨大的", "se": "定语", "lk": [[23, "object of a preposition · 介词宾语"]]}, "23": {"w": "earthquake", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈɜːθkweɪk/", "mean": "地震", "se": "介词宾语", "lk": [[20, "preposition · 介词"], [26, "attribute · 定语", "in nearby Indonesia", "定语"]]}, "24": {"w": "in", "pos": "prep", "posL": "Preposition · 介词（地点）", "ipa": "/ɪn/", "mean": "在", "se": "介词", "lk": [[26, "object of a preposition · 介词宾语", "nearby Indonesia", "介词宾语"]]}, "25": {"w": "nearby", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˌnɪəˈbaɪ/", "mean": "附近的", "se": "定语", "lk": [[26, "object of a preposition · 介词宾语"]], "wb": "near + by → 附近的"}, "26": {"w": "Indonesia.", "pos": "noun", "posL": "Proper Noun (Place) · 专有名词（国名）", "ipa": "/ˌɪndəˈniːʒə/", "mean": "印度尼西亚", "se": "介词宾语", "lk": [[24, "preposition · 介词"]]}, "27": {"w": "It", "pos": "pron", "posL": "Personal Pronoun · 人称代词", "ipa": "/ɪt/", "mean": "这（指那场地震）", "se": "主语", "lk": [[28, "predicate · 谓语"], [23, "referent · 指代对象", "earthquake"]]}, "28": {"w": "meant", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/ment/", "mean": "意味着", "se": "谓语", "lk": [[27, "subject · 主语"], [33, "object clause · 宾语从句", "a tsunami was possible", "宾语从句"]], "wb": "mean → meant（不规则变化）"}, "29": {"w": "that", "pos": "conj", "posL": "Conjunction · 连词（引出宾语从句）", "ipa": "/ðæt/", "mean": "（引出意味着的内容）", "se": "连词", "lk": [[28, "predicate · 谓语"]]}, "30": {"w": "a", "pos": "det", "posL": "Article · 不定冠词", "ipa": "/ə/", "mean": "一（个）", "se": "限定词", "lk": [[31, "subject · 主语"]]}, "31": {"w": "tsunami", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/tsuːˈnɑːmi/", "mean": "海啸", "se": "主语", "lk": [[32, "linking verb · 系动词"], [33, "predicative · 表语"]]}, "32": {"w": "was", "pos": "verb", "posL": "Linking Verb · 系动词（be 的过去式）", "ipa": "/wɒz/", "mean": "是", "se": "系动词", "lk": [[31, "subject · 主语"], [33, "predicative · 表语"]]}, "33": {"w": "possible!", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈpɒsəbl/", "mean": "可能的", "se": "表语", "lk": [[32, "linking verb · 系动词"]]}, "34": {"w": "He", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/hiː/", "mean": "他（保安）", "se": "主语", "lk": [[35, "predicate · 谓语"], [41, "predicate · 谓语"]]}, "35": {"w": "jumped", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/dʒʌmpt/", "mean": "立即行动起来（jumped into action）", "se": "谓语", "lk": [[34, "subject · 主语"], [37, "adverbial · 状语", "into action", "状语"]], "ch": "jump into action 立刻行动起来"}, "36": {"w": "into", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/ˈɪntuː/", "mean": "进入（某种状态）", "se": "介词", "lk": [[37, "object of a preposition · 介词宾语"]], "ch": "jump into action 立刻行动起来"}, "37": {"w": "action", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈækʃn/", "mean": "行动", "se": "介词宾语", "lk": [[36, "preposition · 介词"]], "ch": "jump into action 立刻行动起来"}, "38": {"w": "right", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/raɪt/", "mean": "立刻（和 away 连用）", "se": "时间状语", "lk": [[39, "time adverbial · 时间状语"]], "ch": "right away 马上"}, "39": {"w": "away", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/əˈweɪ/", "mean": "立刻（和 right 连用）", "se": "时间状语", "lk": [[35, "predicate · 谓语"]], "ch": "right away 马上"}, "40": {"w": "and", "pos": "conj", "posL": "Conjunction · 并列连词", "ipa": "/ænd/", "mean": "并且", "se": "连词", "lk": [[35, "predicate · 谓语"], [41, "predicate · 谓语"]]}, "41": {"w": "rushed", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/rʌʃt/", "mean": "冲，急忙去", "se": "谓语", "lk": [[34, "subject · 主语"], [47, "purpose adverbial · 目的状语", "to get people off the beach", "目的状语"]], "ch": "rush to do 急忙去做"}, "42": {"w": "to", "pos": "prep", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（引出目的）", "se": "不定式符号", "lk": [[43, "purpose adverbial · 目的状语"]]}, "43": {"w": "get", "pos": "verb", "posL": "Verb · 动词（不定式）", "ipa": "/ɡet/", "mean": "使（某人离开）", "se": "目的状语", "lk": [[44, "object · 宾语"], [47, "object complement · 宾语补足语", "off the beach", "宾语补足语"]], "ch": "get sb. off … 让某人离开……"}, "44": {"w": "people", "pos": "noun", "posL": "Noun (Plural) · 名词（复数）", "ipa": "/ˈpiːpl/", "mean": "人们", "se": "宾语", "lk": [[43, "purpose adverbial · 目的状语"]]}, "45": {"w": "off", "pos": "prep", "posL": "Preposition · 介词（离开）", "ipa": "/ɒf/", "mean": "离开", "se": "介词", "lk": [[47, "object of a preposition · 介词宾语", "the beach", "介词宾语"]], "ch": "get people off the beach 让人们离开沙滩"}, "46": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[47, "object of a preposition · 介词宾语"]]}, "47": {"w": "beach.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/biːtʃ/", "mean": "沙滩", "se": "介词宾语", "lk": [[45, "preposition · 介词"]]}, "48": {"w": "Everyone", "pos": "pron", "posL": "Indefinite Pronoun · 不定代词", "ipa": "/ˈevriwʌn/", "mean": "每个人", "se": "主语", "lk": [[49, "predicate · 谓语"]]}, "49": {"w": "began", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/bɪˈɡæn/", "mean": "开始", "se": "谓语", "lk": [[48, "subject · 主语"], [51, "object · 宾语", "to panic", "宾语"]], "ch": "begin to do 开始做", "wb": "begin → began（不规则变化）"}, "50": {"w": "to", "pos": "prep", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（引出动词原形）", "se": "不定式符号", "lk": [[51, "object · 宾语"]]}, "51": {"w": "panic.", "pos": "verb", "posL": "Verb · 动词（不定式）", "ipa": "/ˈpænɪk/", "mean": "惊慌", "se": "宾语", "lk": [[49, "predicate · 谓语"]]}, "52": {"w": "People", "pos": "noun", "posL": "Noun (Plural) · 名词（复数）", "ipa": "/ˈpiːpl/", "mean": "人们", "se": "主语", "lk": [[54, "predicate · 谓语", "were screaming and running", "谓语"]]}, "53": {"w": "were", "pos": "verb", "posL": "Auxiliary Verb · 助动词（be 的过去式）", "ipa": "/wɜː/", "mean": "（和 -ing 一起构成过去进行时：那时正在……）", "se": "助动词", "lk": [[54, "predicate · 谓语"], [52, "subject · 主语"]], "ch": "was / were + 动词-ing：过去某一时刻正在做"}, "54": {"w": "screaming", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/ˈskriːmɪŋ/", "mean": "尖叫", "se": "谓语", "lk": [[52, "subject · 主语"], [56, "predicate · 谓语"]]}, "55": {"w": "and", "pos": "conj", "posL": "Conjunction · 并列连词", "ipa": "/ænd/", "mean": "和", "se": "连词", "lk": [[54, "predicate · 谓语"], [56, "predicate · 谓语"]]}, "56": {"w": "running", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/ˈrʌnɪŋ/", "mean": "奔跑", "se": "谓语", "lk": [[52, "subject · 主语"], [61, "manner adverbial · 方式状语", "as fast as they could", "方式状语"]], "wb": "run → running（双写 n 再加 -ing）"}, "57": {"w": "as", "pos": "adv", "posL": "Adverb · 副词（as … as）", "ipa": "/æz/", "mean": "和……一样（as … as）", "se": "方式状语", "lk": [[61, "manner adverbial · 方式状语"]], "ch": "as fast as they could 尽可能快地"}, "58": {"w": "fast", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/fɑːst/", "mean": "快", "se": "方式状语", "lk": [[56, "predicate · 谓语"]], "ch": "as fast as they could 尽可能快地"}, "59": {"w": "as", "pos": "conj", "posL": "Conjunction · 连词（as … as）", "ipa": "/əz/", "mean": "和……一样（as … as）", "se": "连词", "lk": [[61, "manner adverbial · 方式状语"]], "ch": "as … as sb. could 尽某人所能地……"}, "60": {"w": "they", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/ðeɪ/", "mean": "他们（这些人）", "se": "主语", "lk": [[61, "modal verb · 情态动词"]]}, "61": {"w": "could", "pos": "verb", "posL": "Modal Verb · 情态动词（can 的过去式）", "ipa": "/kʊd/", "mean": "能（够）", "se": "情态动词", "lk": [[60, "subject · 主语"]], "ch": "as fast as they could 尽可能快地"}, "62": {"w": "when", "pos": "conj", "posL": "Conjunction · 从属连词（时间）", "ipa": "/wen/", "mean": "这时（突然）", "se": "连词", "lk": [[64, "predicate · 谓语"], [56, "predicate · 谓语"]], "ch": "be doing … when + 一般过去时：正在做……这时（突然）……"}, "63": {"w": "they", "pos": "pron", "posL": "Personal Pronoun · 人称代词（主格）", "ipa": "/ðeɪ/", "mean": "他们（这些人）", "se": "主语", "lk": [[64, "predicate · 谓语"], [52, "referent · 指代对象", "People"]]}, "64": {"w": "saw", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/sɔː/", "mean": "看见", "se": "谓语", "lk": [[63, "subject · 主语"], [67, "object · 宾语", "a huge wall", "宾语"], [73, "object complement · 宾语补足语", "coming from the sea", "宾语补足语"]], "ch": "see sb./sth. doing 看见……正在……"}, "65": {"w": "a", "pos": "det", "posL": "Article · 不定冠词", "ipa": "/ə/", "mean": "一（个）", "se": "限定词", "lk": [[67, "object · 宾语"]]}, "66": {"w": "huge", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/hjuːdʒ/", "mean": "巨大的", "se": "定语", "lk": [[67, "object · 宾语"]]}, "67": {"w": "wall", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/wɔːl/", "mean": "墙", "se": "宾语", "lk": [[64, "predicate · 谓语"], [69, "attribute · 定语", "of water", "定语"]], "ch": "a wall of water 一堵水墙"}, "68": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……的（由……构成）", "se": "介词", "lk": [[69, "object of a preposition · 介词宾语"]], "ch": "a wall of water 一堵水墙"}, "69": {"w": "water", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/ˈwɔːtə/", "mean": "水", "se": "介词宾语", "lk": [[68, "preposition · 介词"]]}, "70": {"w": "coming", "pos": "verb", "posL": "Verb (-ing) · 动词现在分词", "ipa": "/ˈkʌmɪŋ/", "mean": "涌来", "se": "宾语补足语", "lk": [[67, "object · 宾语"], [73, "place adverbial · 地点状语", "from the sea", "地点状语"]], "ch": "see sth. coming 看见……涌来"}, "71": {"w": "from", "pos": "prep", "posL": "Preposition · 介词（来源）", "ipa": "/frəm/", "mean": "从", "se": "介词", "lk": [[73, "object of a preposition · 介词宾语", "the sea", "介词宾语"]]}, "72": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[73, "object of a preposition · 介词宾语"]]}, "73": {"w": "sea.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/siː/", "mean": "大海", "se": "介词宾语", "lk": [[71, "preposition · 介词"]]}}, "p5": {"0": {"w": "Tilly", "pos": "noun", "posL": "Proper Noun (Name) · 专有名词（人名）", "ipa": "/ˈtɪli/", "mean": "蒂莉", "se": "主语", "lk": [[1, "linking verb · 系动词"]]}, "1": {"w": "was", "pos": "verb", "posL": "Linking Verb · 系动词（be 的过去式）", "ipa": "/wɒz/", "mean": "是", "se": "系动词", "lk": [[0, "subject · 主语"], [2, "predicative · 表语"]]}, "2": {"w": "right!", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/raɪt/", "mean": "对的，正确的", "se": "表语", "lk": [[1, "linking verb · 系动词"]]}, "3": {"w": "Her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[4, "subject · 主语"]]}, "4": {"w": "mother", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈmʌðə/", "mean": "妈妈", "se": "主语", "lk": [[5, "linking verb · 系动词"], [10, "predicative · 表语", "one of the last people", "表语"]]}, "5": {"w": "was", "pos": "verb", "posL": "Linking Verb · 系动词（be 的过去式）", "ipa": "/wɒz/", "mean": "是", "se": "系动词", "lk": [[4, "subject · 主语", "Her mother", "主语"], [10, "predicative · 表语", "one of the last people", "表语"]]}, "6": {"w": "one", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/wʌn/", "mean": "一个", "se": "表语", "lk": [[5, "linking verb · 系动词"], [10, "object of a preposition · 介词宾语", "the last people", "介词宾语"]], "ch": "one of + 复数名词：……之一"}, "7": {"w": "of", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/əv/", "mean": "……中的", "se": "介词", "lk": [[10, "object of a preposition · 介词宾语", "the last people", "介词宾语"]], "ch": "one of … ……之一"}, "8": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[10, "object of a preposition · 介词宾语"]]}, "9": {"w": "last", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/lɑːst/", "mean": "最后的", "se": "定语", "lk": [[10, "object of a preposition · 介词宾语"]]}, "10": {"w": "people", "pos": "noun", "posL": "Noun (Plural) · 名词（复数）", "ipa": "/ˈpiːpl/", "mean": "人", "se": "介词宾语", "lk": [[7, "preposition · 介词"], [13, "attribute · 定语", "on the beach", "定语"]]}, "11": {"w": "on", "pos": "prep", "posL": "Preposition · 介词（地点）", "ipa": "/ɒn/", "mean": "在……上", "se": "介词", "lk": [[13, "object of a preposition · 介词宾语", "the beach", "介词宾语"]]}, "12": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[13, "object of a preposition · 介词宾语"]]}, "13": {"w": "beach,", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/biːtʃ/", "mean": "沙滩", "se": "介词宾语", "lk": [[11, "preposition · 介词"]]}, "14": {"w": "but", "pos": "conj", "posL": "Conjunction · 转折连词", "ipa": "/bʌt/", "mean": "但是", "se": "连词", "lk": [[18, "predicate · 谓语"]]}, "15": {"w": "thankfully,", "pos": "adv", "posL": "Adverb · 副词（评注）", "ipa": "/ˈθæŋkfəli/", "mean": "幸好", "se": "状语", "lk": [[18, "predicate · 谓语"]], "wb": "thank + -ful + -ly → 值得庆幸地"}, "16": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[17, "subject · 主语"]]}, "17": {"w": "family", "pos": "noun", "posL": "Noun · 集体名词", "ipa": "/ˈfæməli/", "mean": "家人", "se": "主语", "lk": [[18, "predicate · 谓语"]]}, "18": {"w": "made", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/meɪd/", "mean": "成功到达（make it to …）", "se": "谓语", "lk": [[17, "subject · 主语", "her family", "主语"], [19, "object · 宾语"], [21, "place adverbial · 地点状语", "to safety", "地点状语"]], "ch": "make it to … 成功到达……", "wb": "make → made（不规则变化）"}, "19": {"w": "it", "pos": "pron", "posL": "Pronoun · 代词（固定搭配里）", "ipa": "/ɪt/", "mean": "（make it 成功做到）", "se": "宾语", "lk": [[18, "predicate · 谓语"]], "ch": "make it 成功做到、及时赶到"}, "20": {"w": "to", "pos": "prep", "posL": "Preposition · 介词（方向）", "ipa": "/tuː/", "mean": "到", "se": "介词", "lk": [[21, "object of a preposition · 介词宾语"]]}, "21": {"w": "safety", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/ˈseɪfti/", "mean": "安全的地方", "se": "介词宾语", "lk": [[20, "preposition · 介词"]], "wb": "safe（安全的）+ -ty → 安全"}, "22": {"w": "just", "pos": "adv", "posL": "Adverb · 副词", "ipa": "/dʒʌst/", "mean": "正好（和 as 连用）", "se": "状语", "lk": [[23, "conjunction · 连词"]], "ch": "just as … 正好在……的那一刻"}, "23": {"w": "as", "pos": "conj", "posL": "Conjunction · 从属连词（时间）", "ipa": "/æz/", "mean": "当……时", "se": "连词", "lk": [[26, "predicate · 谓语"], [18, "predicate · 谓语"]], "ch": "just as … 正好在……的那一刻"}, "24": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[25, "subject · 主语"]]}, "25": {"w": "water", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/ˈwɔːtə/", "mean": "海水", "se": "主语", "lk": [[26, "predicate · 谓语"]]}, "26": {"w": "hit", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/hɪt/", "mean": "撞上，打到", "se": "谓语", "lk": [[25, "subject · 主语", "the water", "主语"], [28, "object · 宾语", "the hotel", "宾语"]], "wb": "hit → hit（过去式和原形一样）"}, "27": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[28, "object · 宾语"]]}, "28": {"w": "hotel.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/həʊˈtel/", "mean": "酒店", "se": "宾语", "lk": [[26, "predicate · 谓语"]]}, "29": {"w": "The", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[31, "subject · 主语"]]}, "30": {"w": "2004", "pos": "num", "posL": "Numeral · 数词（年份，作定语）", "ipa": "two thousand and four", "mean": "2004 年的", "se": "定语", "lk": [[31, "subject · 主语"]]}, "31": {"w": "tsunami", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/tsuːˈnɑːmi/", "mean": "海啸", "se": "主语", "lk": [[32, "predicate · 谓语"]]}, "32": {"w": "caused", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/kɔːzd/", "mean": "造成", "se": "谓语", "lk": [[31, "subject · 主语", "The 2004 tsunami", "主语"], [35, "object · 宾语", "over 200,000 deaths", "宾语"]]}, "33": {"w": "over", "pos": "prep", "posL": "Preposition · 介词（数量）", "ipa": "/ˈəʊvə/", "mean": "超过", "se": "介词", "lk": [[34, "object of a preposition · 介词宾语"]], "ch": "over + 数字：……多，超过……"}, "34": {"w": "200,000", "pos": "num", "posL": "Numeral · 数词", "ipa": "two hundred thousand", "mean": "二十万", "se": "定语", "lk": [[35, "object · 宾语"]]}, "35": {"w": "deaths,", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/deθs/", "mean": "死亡（人数）", "se": "宾语", "lk": [[32, "predicate · 谓语"]], "wb": "die（死）→ death（死亡）"}, "36": {"w": "but", "pos": "conj", "posL": "Conjunction · 转折连词", "ipa": "/bʌt/", "mean": "但是", "se": "连词", "lk": [[42, "predicate · 谓语"]]}, "37": {"w": "no", "pos": "det", "posL": "Determiner · 限定词", "ipa": "/nəʊ/", "mean": "没有", "se": "限定词", "lk": [[38, "subject · 主语"]], "ch": "no one 没有人"}, "38": {"w": "one", "pos": "pron", "posL": "Pronoun · 代词", "ipa": "/wʌn/", "mean": "人", "se": "主语", "lk": [[42, "predicate · 谓语"], [41, "attribute · 定语", "on the beach", "定语"]], "ch": "no one 没有人（谓语用单数）"}, "39": {"w": "on", "pos": "prep", "posL": "Preposition · 介词（地点）", "ipa": "/ɒn/", "mean": "在……上", "se": "介词", "lk": [[41, "object of a preposition · 介词宾语", "the beach", "介词宾语"]]}, "40": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[41, "object of a preposition · 介词宾语"]]}, "41": {"w": "beach", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/biːtʃ/", "mean": "沙滩", "se": "介词宾语", "lk": [[39, "preposition · 介词"]]}, "42": {"w": "died", "pos": "verb", "posL": "Verb (Past Tense) · 动词过去式", "ipa": "/daɪd/", "mean": "死亡", "se": "谓语", "lk": [[38, "subject · 主语", "no one", "主语"], [44, "time adverbial · 时间状语", "that day", "时间状语"]]}, "43": {"w": "that", "pos": "det", "posL": "Demonstrative Determiner · 指示限定词", "ipa": "/ðæt/", "mean": "那（个）", "se": "限定词", "lk": [[44, "time adverbial · 时间状语"]]}, "44": {"w": "day.", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/deɪ/", "mean": "天", "se": "时间状语", "lk": [[42, "predicate · 谓语"]], "ch": "that day 那天（前面不加介词）"}}, "p6": {"0": {"w": "This", "pos": "det", "posL": "Demonstrative Determiner · 指示限定词", "ipa": "/ðɪs/", "mean": "这个", "se": "限定词", "lk": [[2, "subject · 主语"]]}, "1": {"w": "true", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/truː/", "mean": "真实的", "se": "定语", "lk": [[2, "subject · 主语"]]}, "2": {"w": "story", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈstɔːri/", "mean": "故事", "se": "主语", "lk": [[3, "predicate · 谓语"]]}, "3": {"w": "shows", "pos": "verb", "posL": "Verb · 动词（第三人称单数）", "ipa": "/ʃəʊz/", "mean": "表明", "se": "谓语", "lk": [[2, "subject · 主语", "This true story", "主语"], [4, "introductory word · 引导词"], [9, "predicate · 谓语", "could mean", "从句谓语"]]}, "4": {"w": "how", "pos": "adv", "posL": "Adverb · 疑问副词（引出宾语从句）", "ipa": "/haʊ/", "mean": "怎样，如何", "se": "状语", "lk": [[3, "predicate · 谓语"]]}, "5": {"w": "a", "pos": "det", "posL": "Article · 不定冠词", "ipa": "/ə/", "mean": "一（个）", "se": "限定词", "lk": [[7, "subject · 主语"]]}, "6": {"w": "single", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈsɪŋɡl/", "mean": "仅仅一个的", "se": "定语", "lk": [[7, "subject · 主语"]]}, "7": {"w": "lesson", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈlesn/", "mean": "一节课", "se": "主语", "lk": [[9, "predicate · 谓语", "could mean", "谓语"]]}, "8": {"w": "could", "pos": "verb", "posL": "Modal Verb · 情态动词", "ipa": "/kʊd/", "mean": "可能", "se": "情态动词", "lk": [[9, "predicate · 谓语"]]}, "9": {"w": "mean", "pos": "verb", "posL": "Verb · 动词", "ipa": "/miːn/", "mean": "意味着", "se": "谓语", "lk": [[7, "subject · 主语", "a single lesson", "主语"], [11, "object · 宾语", "the difference", "宾语"]]}, "10": {"w": "the", "pos": "det", "posL": "Article · 定冠词", "ipa": "/ðə/", "mean": "这，那（特指）", "se": "限定词", "lk": [[11, "object · 宾语"]]}, "11": {"w": "difference", "pos": "noun", "posL": "Noun · 名词", "ipa": "/ˈdɪfrəns/", "mean": "差别", "se": "宾语", "lk": [[9, "predicate · 谓语"], [15, "attribute · 定语", "between life and death", "定语"]], "wb": "different（不同的）→ difference（差别）"}, "12": {"w": "between", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/bɪˈtwiːn/", "mean": "在（两者）之间", "se": "介词", "lk": [[13, "object of a preposition · 介词宾语"], [15, "object of a preposition · 介词宾语"]], "ch": "between A and B 在 A 和 B 之间"}, "13": {"w": "life", "pos": "noun", "posL": "Noun · 名词", "ipa": "/laɪf/", "mean": "生", "se": "介词宾语", "lk": [[12, "preposition · 介词"]], "ch": "life and death 生与死"}, "14": {"w": "and", "pos": "conj", "posL": "Conjunction · 并列连词", "ipa": "/ənd/", "mean": "和", "se": "连词", "lk": [[13, "object of a preposition · 介词宾语"], [15, "object of a preposition · 介词宾语"]]}, "15": {"w": "death.", "pos": "noun", "posL": "Noun · 名词", "ipa": "/deθ/", "mean": "死", "se": "介词宾语", "lk": [[12, "preposition · 介词"]], "ch": "life and death 生与死"}, "16": {"w": "Thanks", "pos": "phr", "posL": "Phrase · 短语（介词性）", "ipa": "/θæŋks/", "mean": "多亏（和 to 连用）", "se": "原因状语", "lk": [[17, "preposition · 介词"]], "ch": "thanks to … 多亏了……"}, "17": {"w": "to", "pos": "prep", "posL": "Preposition · 介词", "ipa": "/tuː/", "mean": "（thanks to 多亏了）", "se": "介词", "lk": [[19, "object of a preposition · 介词宾语", "her knowledge", "介词宾语"], [22, "object of a preposition · 介词宾语", "quick thinking", "介词宾语"]], "ch": "thanks to … 多亏了……"}, "18": {"w": "her", "pos": "det", "posL": "Possessive Determiner · 形容词性物主代词", "ipa": "/hɜː/", "mean": "她的（蒂莉的）", "se": "限定词", "lk": [[19, "object of a preposition · 介词宾语"], [22, "object of a preposition · 介词宾语"]]}, "19": {"w": "knowledge", "pos": "noun", "posL": "Noun (Uncountable) · 不可数名词", "ipa": "/ˈnɒlɪdʒ/", "mean": "知识", "se": "介词宾语", "lk": [[17, "preposition · 介词"]], "wb": "know（知道）→ knowledge（知识），k 不发音"}, "20": {"w": "and", "pos": "conj", "posL": "Conjunction · 并列连词", "ipa": "/ænd/", "mean": "和", "se": "连词", "lk": [[19, "object of a preposition · 介词宾语"], [22, "object of a preposition · 介词宾语"]]}, "21": {"w": "quick", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/kwɪk/", "mean": "快的", "se": "定语", "lk": [[22, "object of a preposition · 介词宾语"]]}, "22": {"w": "thinking,", "pos": "noun", "posL": "Noun (Gerund) · 名词（动名词）", "ipa": "/ˈθɪŋkɪŋ/", "mean": "思考", "se": "介词宾语", "lk": [[17, "preposition · 介词"]], "ch": "quick thinking 反应快、头脑灵活"}, "23": {"w": "one", "pos": "num", "posL": "Numeral · 数词", "ipa": "/wʌn/", "mean": "一个", "se": "定语", "lk": [[24, "subject · 主语"]]}, "24": {"w": "schoolgirl", "pos": "noun", "posL": "Noun · 可数名词", "ipa": "/ˈskuːlɡɜːl/", "mean": "女学生", "se": "主语", "lk": [[25, "linking verb · 系动词"], [26, "predicative · 表语", "able", "表语"]]}, "25": {"w": "was", "pos": "verb", "posL": "Linking Verb · 系动词（be 的过去式）", "ipa": "/wɒz/", "mean": "是", "se": "系动词", "lk": [[24, "subject · 主语", "one schoolgirl", "主语"], [26, "predicative · 表语"]]}, "26": {"w": "able", "pos": "adj", "posL": "Adjective · 形容词", "ipa": "/ˈeɪbl/", "mean": "能够的", "se": "表语", "lk": [[25, "linking verb · 系动词"], [28, "infinitive · 不定式", "to save", "不定式"]], "ch": "be able to do 能够做"}, "27": {"w": "to", "pos": "prep", "posL": "Infinitive Marker · 不定式符号", "ipa": "/tə/", "mean": "（引出动词原形）", "se": "不定式符号", "lk": [[28, "infinitive · 不定式"]], "ch": "be able to do 能够做"}, "28": {"w": "save", "pos": "verb", "posL": "Verb · 动词（不定式）", "ipa": "/seɪv/", "mean": "挽救", "se": "不定式", "lk": [[26, "predicative · 表语"], [31, "object · 宾语", "over 100 lives", "宾语"]], "ch": "save a life 救一条命"}, "29": {"w": "over", "pos": "prep", "posL": "Preposition · 介词（数量）", "ipa": "/ˈəʊvə/", "mean": "超过", "se": "介词", "lk": [[30, "object of a preposition · 介词宾语"]], "ch": "over + 数字：……多"}, "30": {"w": "100", "pos": "num", "posL": "Numeral · 数词", "ipa": "one hundred", "mean": "一百", "se": "定语", "lk": [[31, "object · 宾语"]]}, "31": {"w": "lives.", "pos": "noun", "posL": "Noun (Plural) · 可数名词复数", "ipa": "/laɪvz/", "mean": "生命", "se": "宾语", "lk": [[28, "infinitive · 不定式"]], "wb": "life → lives（f 变 v 加 -es）"}}};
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
    const ENTMAP = {"p1": {"words": {"0": {"ent": "", "focus": 3, "scene": ""}, "1": {"ent": "", "focus": 3, "scene": ""}, "2": {"ent": "", "focus": 3, "scene": ""}, "3": {"ent": "", "focus": 3, "scene": ""}, "4": {"ent": "tilly", "focus": 9, "scene": ""}, "5": {"ent": "tilly", "focus": 9, "scene": ""}, "6": {"ent": "tilly", "focus": 9, "scene": ""}, "7": {"ent": "tilly", "focus": 9, "scene": ""}, "8": {"ent": "tilly", "focus": 9, "scene": ""}, "9": {"ent": "tilly", "focus": 9, "scene": ""}, "10": {"ent": "", "focus": 12, "scene": ""}, "11": {"ent": "family", "focus": 12, "scene": ""}, "12": {"ent": "family", "focus": 12, "scene": ""}, "13": {"ent": "wholeFamily", "focus": 15, "scene": "", "play": false}, "14": {"ent": "wholeFamily", "focus": 15, "scene": "", "play": false}, "15": {"ent": "wholeFamily", "focus": 15, "scene": "", "play": false}, "16": {"ent": "wholeFamily", "focus": 18, "scene": "", "ground": "beach"}, "17": {"ent": "beach", "focus": 18, "scene": ""}, "18": {"ent": "beach", "focus": 18, "scene": ""}, "19": {"ent": "everyone", "focus": 26, "scene": ""}, "20": {"ent": "", "focus": 26, "scene": "", "play": false}, "21": {"ent": "everyone", "focus": 26, "scene": "", "play": false}, "22": {"ent": "", "focus": 26, "scene": ""}, "23": {"ent": "", "focus": 26, "scene": ""}, "24": {"ent": "", "focus": 26, "scene": ""}, "25": {"ent": "", "focus": 26, "scene": ""}, "26": {"ent": "", "focus": 26, "scene": ""}, "27": {"ent": "swimmers", "focus": 33, "scene": ""}, "28": {"ent": "swimmers", "focus": 33, "scene": ""}, "29": {"ent": "", "focus": 33, "scene": "", "play": false}, "30": {"ent": "swimmers", "focus": 33, "scene": ""}, "31": {"ent": "swimmers", "focus": 33, "scene": "", "ground": "sea"}, "32": {"ent": "sea", "focus": 33, "scene": ""}, "33": {"ent": "sea", "focus": 33, "scene": ""}, "34": {"ent": "", "focus": 40, "scene": ""}, "35": {"ent": "relaxers", "focus": 40, "scene": ""}, "36": {"ent": "", "focus": 40, "scene": "", "play": false}, "37": {"ent": "relaxers", "focus": 40, "scene": ""}, "38": {"ent": "relaxers", "focus": 40, "scene": "", "ground": "beach"}, "39": {"ent": "beach", "focus": 40, "scene": ""}, "40": {"ent": "beach", "focus": 40, "scene": ""}, "41": {"ent": "", "focus": 51, "scene": ""}, "42": {"ent": "tilly", "focus": 47, "scene": ""}, "43": {"ent": "tilly", "focus": 47, "scene": ""}, "44": {"ent": "", "focus": 47, "scene": "", "play": false}, "45": {"ent": "tilly", "focus": 47, "scene": ""}, "46": {"ent": "tilly", "focus": 47, "scene": "", "ground": "beach"}, "47": {"ent": "beach", "focus": 48, "scene": ""}, "48": {"ent": "beach", "focus": 48, "scene": ""}, "49": {"ent": "tilly", "focus": 49, "scene": "", "ground": "family"}, "50": {"ent": "family", "focus": 51, "scene": ""}, "51": {"ent": "family", "focus": 51, "scene": ""}, "52": {"ent": "tilly", "focus": 55, "scene": ""}, "53": {"ent": "tilly", "focus": 55, "scene": ""}, "54": {"ent": "sea", "focus": 55, "scene": ""}, "55": {"ent": "sea", "focus": 55, "scene": ""}, "56": {"ent": "froth", "focus": 65, "scene": ""}, "57": {"ent": "froth", "focus": 65, "scene": ""}, "58": {"ent": "froth", "focus": 65, "scene": ""}, "59": {"ent": "", "focus": 65, "scene": "", "play": false}, "60": {"ent": "froth", "focus": 65, "scene": ""}, "61": {"ent": "froth", "focus": 65, "scene": "", "ground": "waves"}, "62": {"ent": "froth", "focus": 65, "scene": ""}, "63": {"ent": "froth", "focus": 65, "scene": "", "ground": "waves"}, "64": {"ent": "waves", "focus": 65, "scene": ""}, "65": {"ent": "waves", "focus": 65, "scene": ""}, "66": {"ent": "", "focus": 78, "scene": ""}, "67": {"ent": "tilly", "focus": 68, "scene": ""}, "68": {"ent": "tilly", "focus": 68, "scene": "", "play": false}, "69": {"ent": "", "focus": 78, "scene": ""}, "70": {"ent": "waves", "focus": 78, "scene": ""}, "71": {"ent": "waves", "focus": 78, "scene": ""}, "72": {"ent": "", "focus": 78, "scene": "", "play": false}, "73": {"ent": "waves", "focus": 78, "scene": ""}, "74": {"ent": "waves", "focus": 78, "scene": ""}, "75": {"ent": "", "focus": 78, "scene": "", "play": false}, "76": {"ent": "", "focus": 78, "scene": "", "play": false}, "77": {"ent": "", "focus": 78, "scene": "", "play": false}, "78": {"ent": "", "focus": 78, "scene": "", "play": false}}, "pins": {"tilly": "Tilly", "family": "family", "swimmers": "people", "relaxers": "some", "froth": "froth"}, "pick": ["tilly", "family", "swimmers", "relaxers", "froth"]}, "p2": {"words": {"0": {"ent": "", "focus": 5, "scene": ""}, "1": {"ent": "", "focus": 5, "scene": ""}, "2": {"ent": "tilly", "focus": 5, "scene": ""}, "3": {"ent": "tilly", "focus": 5, "scene": ""}, "4": {"ent": "", "focus": 5, "scene": ""}, "5": {"ent": "", "focus": 5, "scene": ""}, "6": {"ent": "classroom", "focus": 8, "scene": ""}, "7": {"ent": "classroom", "focus": 8, "scene": ""}, "8": {"ent": "classroom", "focus": 8, "scene": ""}, "9": {"ent": "teacher", "focus": 13, "scene": ""}, "10": {"ent": "teacher", "focus": 13, "scene": ""}, "11": {"ent": "teacher", "focus": 13, "scene": ""}, "12": {"ent": "", "focus": 13, "scene": "", "play": false}, "13": {"ent": "teacher", "focus": 23, "scene": "", "play": 12}, "14": {"ent": "", "focus": 18, "scene": ""}, "15": {"ent": "seabed", "focus": 16, "scene": ""}, "16": {"ent": "seabed", "focus": 18, "scene": "", "ground": "diagramSea"}, "17": {"ent": "diagramSea", "focus": 18, "scene": ""}, "18": {"ent": "diagramSea", "focus": 18, "scene": ""}, "19": {"ent": "", "focus": 20, "scene": "", "play": false}, "20": {"ent": "board", "focus": 23, "scene": ""}, "21": {"ent": "board", "focus": 23, "scene": ""}, "22": {"ent": "board", "focus": 23, "scene": ""}, "23": {"ent": "board", "focus": 24, "scene": "", "play": false}, "24": {"ent": "board", "focus": 24, "scene": "", "play": false}}, "pins": {"tilly": "she", "teacher": "teacher", "seabed": "earthquakes", "board": "tsunamis"}, "pick": ["tilly", "teacher", "seabed", "board"]}, "p3": {"words": {"0": {"ent": "tilly", "focus": 5, "scene": ""}, "1": {"ent": "tilly", "focus": 5, "scene": "", "play": false}, "2": {"ent": "", "focus": 5, "scene": ""}, "3": {"ent": "", "focus": 5, "scene": "", "play": false}, "4": {"ent": "", "focus": 5, "scene": "", "play": false}, "5": {"ent": "", "focus": 5, "scene": "", "play": false}, "6": {"ent": "", "focus": 9, "scene": ""}, "7": {"ent": "", "focus": 9, "scene": "", "play": false}, "8": {"ent": "", "focus": 9, "scene": "", "play": false}, "9": {"ent": "", "focus": 9, "scene": "", "play": false}, "10": {"ent": "horizon", "focus": 12, "scene": ""}, "11": {"ent": "horizon", "focus": 12, "scene": ""}, "12": {"ent": "horizon", "focus": 12, "scene": ""}, "13": {"ent": "tilly", "focus": 13, "scene": ""}, "14": {"ent": "tilly", "focus": 14, "scene": "", "play": 6}, "15": {"ent": "", "focus": 20, "scene": ""}, "16": {"ent": "family", "focus": 19, "scene": ""}, "17": {"ent": "family", "focus": 19, "scene": ""}, "18": {"ent": "", "focus": 19, "scene": "", "play": false}, "19": {"ent": "family", "focus": 19, "scene": "", "play": 18}, "20": {"ent": "tilly", "focus": 20, "scene": ""}, "21": {"ent": "", "focus": 26, "scene": ""}, "22": {"ent": "family", "focus": 24, "scene": "", "play": false}, "23": {"ent": "", "focus": 24, "scene": "", "play": false}, "24": {"ent": "family", "focus": 24, "scene": "", "play": false}, "25": {"ent": "family", "focus": 24, "scene": "", "play": false}, "26": {"ent": "family", "focus": 24, "scene": "", "play": false}, "27": {"ent": "", "focus": 35, "scene": ""}, "28": {"ent": "tilly", "focus": 33, "scene": ""}, "29": {"ent": "tilly", "focus": 33, "scene": ""}, "30": {"ent": "", "focus": 34, "scene": "", "play": false}, "31": {"ent": "tilly", "focus": 34, "scene": "", "play": false}, "32": {"ent": "tilly", "focus": 34, "scene": "", "play": false}, "33": {"ent": "tilly", "focus": 34, "scene": "", "play": false}, "34": {"ent": "tilly", "focus": 34, "scene": "", "play": false}, "35": {"ent": "tilly", "focus": 34, "scene": "", "play": false}, "36": {"ent": "", "focus": 44, "scene": ""}, "37": {"ent": "mum", "focus": 44, "scene": ""}, "38": {"ent": "mum", "focus": 44, "scene": ""}, "39": {"ent": "mum", "focus": 44, "scene": ""}, "40": {"ent": "", "focus": 44, "scene": "", "play": false}, "41": {"ent": "mum", "focus": 44, "scene": ""}, "42": {"ent": "mum", "focus": 44, "scene": ""}, "43": {"ent": "mum", "focus": 44, "scene": ""}, "44": {"ent": "mum", "focus": 44, "scene": ""}, "45": {"ent": "", "focus": 54, "scene": ""}, "46": {"ent": "rest", "focus": 54, "scene": ""}, "47": {"ent": "rest", "focus": 54, "scene": ""}, "48": {"ent": "rest", "focus": 54, "scene": ""}, "49": {"ent": "rest", "focus": 54, "scene": ""}, "50": {"ent": "rest", "focus": 54, "scene": ""}, "51": {"ent": "rest", "focus": 54, "scene": ""}, "52": {"ent": "rest", "focus": 54, "scene": "", "ground": "hotel"}, "53": {"ent": "hotel", "focus": 54, "scene": ""}, "54": {"ent": "hotel", "focus": 54, "scene": ""}}, "pins": {"tilly": "Tilly", "mum": "mother", "hotel": "hotel"}, "pick": ["tilly", "mum", "hotel"]}, "p4": {"words": {"0": {"ent": "dad", "focus": 3, "scene": ""}, "1": {"ent": "dad", "focus": 3, "scene": "", "ground": "hotel"}, "2": {"ent": "hotel", "focus": 3, "scene": ""}, "3": {"ent": "hotel", "focus": 3, "scene": ""}, "4": {"ent": "dad", "focus": 12, "scene": ""}, "5": {"ent": "dad", "focus": 12, "scene": ""}, "6": {"ent": "dad", "focus": 12, "scene": ""}, "7": {"ent": "guard", "focus": 12, "scene": ""}, "8": {"ent": "guard", "focus": 12, "scene": ""}, "9": {"ent": "guard", "focus": 12, "scene": ""}, "10": {"ent": "", "focus": 12, "scene": ""}, "11": {"ent": "", "focus": 12, "scene": ""}, "12": {"ent": "", "focus": 12, "scene": ""}, "13": {"ent": "guard", "focus": 17, "scene": ""}, "14": {"ent": "guard", "focus": 17, "scene": ""}, "15": {"ent": "guard", "focus": 17, "scene": ""}, "16": {"ent": "guard", "focus": 17, "scene": "", "play": false}, "17": {"ent": "guard", "focus": 17, "scene": ""}, "18": {"ent": "guard", "focus": 23, "scene": "", "play": false}, "19": {"ent": "guard", "focus": 23, "scene": "", "play": false}, "20": {"ent": "", "focus": 26, "scene": ""}, "21": {"ent": "", "focus": 26, "scene": ""}, "22": {"ent": "", "focus": 26, "scene": ""}, "23": {"ent": "", "focus": 26, "scene": ""}, "24": {"ent": "", "focus": 26, "scene": ""}, "25": {"ent": "", "focus": 26, "scene": ""}, "26": {"ent": "", "focus": 26, "scene": ""}, "27": {"ent": "", "focus": 33, "scene": ""}, "28": {"ent": "", "focus": 33, "scene": "", "play": false}, "29": {"ent": "", "focus": 33, "scene": ""}, "30": {"ent": "", "focus": 33, "scene": ""}, "31": {"ent": "", "focus": 33, "scene": ""}, "32": {"ent": "", "focus": 33, "scene": "", "play": false}, "33": {"ent": "", "focus": 33, "scene": ""}, "34": {"ent": "guard", "focus": 37, "scene": ""}, "35": {"ent": "guard", "focus": 37, "scene": ""}, "36": {"ent": "guard", "focus": 37, "scene": ""}, "37": {"ent": "guard", "focus": 37, "scene": ""}, "38": {"ent": "guard", "focus": 37, "scene": ""}, "39": {"ent": "guard", "focus": 37, "scene": ""}, "40": {"ent": "", "focus": 47, "scene": ""}, "41": {"ent": "guard", "focus": 47, "scene": ""}, "42": {"ent": "", "focus": 47, "scene": "", "play": false}, "43": {"ent": "guard", "focus": 47, "scene": ""}, "44": {"ent": "people", "focus": 47, "scene": ""}, "45": {"ent": "people", "focus": 47, "scene": "", "ground": "beach"}, "46": {"ent": "beach", "focus": 47, "scene": ""}, "47": {"ent": "beach", "focus": 47, "scene": ""}, "48": {"ent": "people", "focus": 51, "scene": ""}, "49": {"ent": "people", "focus": 51, "scene": ""}, "50": {"ent": "", "focus": 51, "scene": "", "play": false}, "51": {"ent": "people", "focus": 51, "scene": ""}, "52": {"ent": "people", "focus": 57, "scene": ""}, "53": {"ent": "", "focus": 57, "scene": "", "play": false}, "54": {"ent": "people", "focus": 57, "scene": ""}, "55": {"ent": "people", "focus": 57, "scene": ""}, "56": {"ent": "people", "focus": 57, "scene": ""}, "57": {"ent": "people", "focus": 57, "scene": ""}, "58": {"ent": "people", "focus": 57, "scene": ""}, "59": {"ent": "people", "focus": 57, "scene": ""}, "60": {"ent": "people", "focus": 57, "scene": ""}, "61": {"ent": "", "focus": 61, "scene": "", "play": false}, "62": {"ent": "wall", "focus": 68, "scene": "", "ground": "people"}, "63": {"ent": "people", "focus": 73, "scene": ""}, "64": {"ent": "people", "focus": 73, "scene": "", "play": false}, "65": {"ent": "wall", "focus": 69, "scene": ""}, "66": {"ent": "wall", "focus": 69, "scene": ""}, "67": {"ent": "wall", "focus": 69, "scene": ""}, "68": {"ent": "wall", "focus": 69, "scene": ""}, "69": {"ent": "wall", "focus": 69, "scene": ""}, "70": {"ent": "wall", "focus": 73, "scene": "", "play": 64}, "71": {"ent": "wall", "focus": 73, "scene": "", "ground": "sea"}, "72": {"ent": "sea", "focus": 73, "scene": ""}, "73": {"ent": "sea", "focus": 73, "scene": ""}}, "pins": {"guard": "guard", "dad": "father", "hotel": "hotel", "people": "People", "wall": "wall"}, "pick": ["guard", "dad", "people", "hotel", "wall"]}, "p5": {"words": {"0": {"ent": "tilly", "focus": 2, "scene": ""}, "1": {"ent": "tilly", "focus": 2, "scene": "", "play": false}, "2": {"ent": "tilly", "focus": 2, "scene": ""}, "3": {"ent": "mum", "focus": 13, "scene": ""}, "4": {"ent": "mum", "focus": 13, "scene": ""}, "5": {"ent": "mum", "focus": 13, "scene": "", "play": false}, "6": {"ent": "mum", "focus": 13, "scene": ""}, "7": {"ent": "mum", "focus": 13, "scene": ""}, "8": {"ent": "mum", "focus": 13, "scene": ""}, "9": {"ent": "mum", "focus": 13, "scene": ""}, "10": {"ent": "mum", "focus": 13, "scene": ""}, "11": {"ent": "mum", "focus": 13, "scene": "", "ground": "beach"}, "12": {"ent": "beach", "focus": 13, "scene": ""}, "13": {"ent": "beach", "focus": 13, "scene": ""}, "14": {"ent": "", "focus": 28, "scene": ""}, "15": {"ent": "", "focus": 28, "scene": ""}, "16": {"ent": "wholeFamily", "focus": 26, "scene": ""}, "17": {"ent": "wholeFamily", "focus": 26, "scene": ""}, "18": {"ent": "wholeFamily", "focus": 26, "scene": "", "play": 4}, "19": {"ent": "", "focus": 26, "scene": ""}, "20": {"ent": "wholeFamily", "focus": 26, "scene": "", "ground": "hill"}, "21": {"ent": "hill", "focus": 26, "scene": ""}, "22": {"ent": "wholeFamily", "focus": 26, "scene": "", "ground": "impact"}, "23": {"ent": "wholeFamily", "focus": 26, "scene": "", "ground": "impact"}, "24": {"ent": "sea", "focus": 26, "scene": ""}, "25": {"ent": "sea", "focus": 26, "scene": ""}, "26": {"ent": "impact", "focus": 26, "scene": "", "play": 22}, "27": {"ent": "hotel", "focus": 28, "scene": ""}, "28": {"ent": "hotel", "focus": 28, "scene": ""}, "29": {"ent": "sea", "focus": 35, "scene": ""}, "30": {"ent": "sea", "focus": 35, "scene": ""}, "31": {"ent": "sea", "focus": 35, "scene": ""}, "32": {"ent": "", "focus": 44, "scene": "", "play": false}, "33": {"ent": "", "focus": 44, "scene": ""}, "34": {"ent": "", "focus": 44, "scene": ""}, "35": {"ent": "", "focus": 44, "scene": ""}, "36": {"ent": "", "focus": 44, "scene": ""}, "37": {"ent": "", "focus": 42, "scene": ""}, "38": {"ent": "", "focus": 42, "scene": ""}, "39": {"ent": "beach", "focus": 41, "scene": ""}, "40": {"ent": "beach", "focus": 44, "scene": ""}, "41": {"ent": "beach", "focus": 44, "scene": ""}, "42": {"ent": "", "focus": 44, "scene": "", "play": false}, "43": {"ent": "", "focus": 44, "scene": ""}, "44": {"ent": "", "focus": 44, "scene": ""}}, "pins": {"tilly": "Tilly", "mum": "mother", "hotel": "hotel"}, "pick": ["tilly", "mum", "hotel"]}, "p6": {"words": {"0": {"ent": "", "focus": 7, "scene": ""}, "1": {"ent": "", "focus": 7, "scene": ""}, "2": {"ent": "", "focus": 7, "scene": ""}, "3": {"ent": "", "focus": 7, "scene": "", "play": false}, "4": {"ent": "", "focus": 7, "scene": ""}, "5": {"ent": "classroom", "focus": 7, "scene": ""}, "6": {"ent": "classroom", "focus": 7, "scene": ""}, "7": {"ent": "classroom", "focus": 7, "scene": ""}, "8": {"ent": "", "focus": 15, "scene": "", "play": false}, "9": {"ent": "", "focus": 15, "scene": "", "play": false}, "10": {"ent": "", "focus": 15, "scene": ""}, "11": {"ent": "", "focus": 15, "scene": ""}, "12": {"ent": "", "focus": 15, "scene": ""}, "13": {"ent": "", "focus": 15, "scene": ""}, "14": {"ent": "", "focus": 15, "scene": ""}, "15": {"ent": "", "focus": 15, "scene": ""}, "16": {"ent": "", "focus": 22, "scene": ""}, "17": {"ent": "", "focus": 22, "scene": ""}, "18": {"ent": "tilly", "focus": 19, "scene": ""}, "19": {"ent": "tilly", "focus": 19, "scene": ""}, "20": {"ent": "", "focus": 22, "scene": ""}, "21": {"ent": "tilly", "focus": 22, "scene": ""}, "22": {"ent": "tilly", "focus": 22, "scene": ""}, "23": {"ent": "tilly", "focus": 24, "scene": ""}, "24": {"ent": "tilly", "focus": 24, "scene": ""}, "25": {"ent": "", "focus": 27, "scene": "", "play": false}, "26": {"ent": "", "focus": 27, "scene": ""}, "27": {"ent": "", "focus": 27, "scene": "", "play": false}, "28": {"ent": "crowd", "focus": 31, "scene": "", "play": false}, "29": {"ent": "crowd", "focus": 31, "scene": ""}, "30": {"ent": "crowd", "focus": 31, "scene": ""}, "31": {"ent": "crowd", "focus": 31, "scene": ""}}, "pins": {"tilly": "schoolgirl", "classroom": "lesson", "crowd": "lives"}, "pick": ["tilly", "classroom", "crowd"]}};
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
    const CARDS = {"p1": {"on": {"pos": "prep", "role": "在（某一天）", "scene": "", "links": []}, "date": {"pos": "noun", "role": "2004 年 12 月 26 日", "scene": "", "links": []}, "tilly": {"pos": "noun", "role": "蒂莉·史密斯（人名）", "scene": "", "links": []}, "girl": {"pos": "noun", "role": "一个 10 岁的英国女学生", "scene": "", "links": []}, "and": {"pos": "conj", "role": "和", "scene": "", "links": []}, "family": {"pos": "noun", "role": "她的家人", "scene": "", "links": []}, "holiday": {"pos": "phr", "role": "在度假", "scene": "", "links": []}, "in": {"pos": "prep", "role": "在（某地）", "scene": "", "links": []}, "phuket": {"pos": "noun", "role": "泰国普吉岛", "scene": "", "links": []}, "everyone": {"pos": "pron", "role": "每个人", "scene": "", "links": []}, "enjoying": {"pos": "verb", "role": "正在享受（过去进行时）", "scene": "", "links": []}, "weather": {"pos": "noun", "role": "美好的天气", "scene": "", "links": []}, "morning": {"pos": "phr", "role": "那天早上", "scene": "", "links": []}, "some1": {"pos": "noun", "role": "一些人", "scene": "", "links": []}, "swimming": {"pos": "verb", "role": "正在游泳（过去进行时）", "scene": "", "links": []}, "insea": {"pos": "phr", "role": "在海里", "scene": "", "links": []}, "and2": {"pos": "conj", "role": "而", "scene": "", "links": []}, "some2": {"pos": "pron", "role": "一些人", "scene": "", "links": []}, "relaxing": {"pos": "verb", "role": "正在放松（过去进行时）", "scene": "", "links": []}, "onbeach": {"pos": "phr", "role": "在沙滩上", "scene": "", "links": []}, "but": {"pos": "conj", "role": "但是", "scene": "", "links": []}, "while": {"pos": "conj", "role": "当……的时候（引出一直在进行的事）", "scene": "", "links": []}, "tilly2": {"pos": "noun", "role": "蒂莉", "scene": "", "links": []}, "walking": {"pos": "verb", "role": "正在走（过去进行时）", "scene": "", "links": []}, "along": {"pos": "phr", "role": "沿着沙滩", "scene": "", "links": []}, "with": {"pos": "phr", "role": "和她的家人一起", "scene": "", "links": []}, "she": {"pos": "pron", "role": "她（蒂莉）", "scene": "", "links": []}, "noticed": {"pos": "verb", "role": "注意到（notice 的过去式）", "scene": "", "links": []}, "strange": {"pos": "noun", "role": "奇怪的事情", "scene": "", "links": []}, "froth": {"pos": "noun", "role": "厚厚的白色泡沫", "scene": "", "links": []}, "forming": {"pos": "verb", "role": "正在形成（过去进行时）", "scene": "", "links": []}, "ontop": {"pos": "phr", "role": "在海浪顶上", "scene": "", "links": []}, "next": {"pos": "adv", "role": "接着", "scene": "", "links": []}, "she2": {"pos": "pron", "role": "她（蒂莉）", "scene": "", "links": []}, "saw": {"pos": "verb", "role": "看见（see 的过去式）", "scene": "", "links": []}, "that": {"pos": "conj", "role": "（引出看见的内容）", "scene": "", "links": []}, "waves": {"pos": "noun", "role": "海浪", "scene": "", "links": []}, "comingin": {"pos": "verb", "role": "正在往岸上涌（过去进行时）", "scene": "", "links": []}, "instead": {"pos": "phr", "role": "而不是往外退", "scene": "", "links": []}}, "p2": {"justthen": {"pos": "phr", "role": "就在那时", "scene": "", "links": []}, "she": {"pos": "pron", "role": "她（蒂莉）", "scene": "", "links": []}, "remembered": {"pos": "verb", "role": "想起（remember 的过去式）", "scene": "", "links": []}, "important": {"pos": "noun", "role": "重要的事情", "scene": "", "links": []}, "before": {"pos": "phr", "role": "两周以前", "scene": "", "links": []}, "teacher": {"pos": "noun", "role": "她的地理老师", "scene": "", "links": []}, "explained": {"pos": "verb", "role": "（在那之前）讲解过（过去完成时）", "scene": "", "links": []}, "that": {"pos": "conj", "role": "（引出讲解的内容）", "scene": "", "links": []}, "quakes": {"pos": "noun", "role": "地震", "scene": "", "links": []}, "under": {"pos": "phr", "role": "在海底", "scene": "", "links": []}, "could": {"pos": "verb", "role": "可能引发", "scene": "", "links": []}, "waves": {"pos": "noun", "role": "危险的海浪", "scene": "", "links": []}, "called": {"pos": "phr", "role": "叫作海啸", "scene": "", "links": []}}, "p3": {"i": {"pos": "pron", "role": "我（蒂莉）", "scene": "", "links": []}, "know": {"pos": "verb", "role": "知道", "scene": "", "links": []}, "what": {"pos": "phr", "role": "将要发生什么", "scene": "", "links": []}, "there": {"pos": "phr", "role": "将会有（根据眼前的迹象说将要发生）", "scene": "", "links": []}, "bigwave": {"pos": "noun", "role": "一个大浪", "scene": "", "links": []}, "tilly": {"pos": "noun", "role": "蒂莉", "scene": "", "links": []}, "cried": {"pos": "verb", "role": "喊道（cry 的过去式）", "scene": "", "links": []}, "unfort": {"pos": "adv", "role": "不幸的是", "scene": "", "links": []}, "family": {"pos": "noun", "role": "她的家人", "scene": "", "links": []}, "didnt": {"pos": "verb", "role": "不相信", "scene": "", "links": []}, "her": {"pos": "pron", "role": "她（蒂莉）", "scene": "", "links": []}, "and": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "wanted": {"pos": "verb", "role": "想要继续", "scene": "", "links": []}, "theirwalk": {"pos": "noun", "role": "他们的散步", "scene": "", "links": []}, "however": {"pos": "adv", "role": "然而", "scene": "", "links": []}, "tilly2": {"pos": "noun", "role": "蒂莉", "scene": "", "links": []}, "refused": {"pos": "verb", "role": "不肯迈出", "scene": "", "links": []}, "step": {"pos": "phr", "role": "再往前一步", "scene": "", "links": []}, "finally": {"pos": "adv", "role": "最后", "scene": "", "links": []}, "mother": {"pos": "noun", "role": "她的妈妈", "scene": "", "links": []}, "decided": {"pos": "verb", "role": "决定继续", "scene": "", "links": []}, "thewalk": {"pos": "noun", "role": "散步", "scene": "", "links": []}, "alone": {"pos": "adv", "role": "独自", "scene": "", "links": []}, "and2": {"pos": "conj", "role": "而", "scene": "", "links": []}, "rest": {"pos": "noun", "role": "她家里其余的人", "scene": "", "links": []}, "returned": {"pos": "verb", "role": "回到", "scene": "", "links": []}, "hotel": {"pos": "noun", "role": "酒店", "scene": "", "links": []}}, "p4": {"back": {"pos": "phr", "role": "回到酒店", "scene": "", "links": []}, "father": {"pos": "noun", "role": "蒂莉的爸爸", "scene": "", "links": []}, "told": {"pos": "verb", "role": "告诉（tell 的过去式）", "scene": "", "links": []}, "guard": {"pos": "noun", "role": "一名保安", "scene": "", "links": []}, "about": {"pos": "phr", "role": "关于海啸的事", "scene": "", "links": []}, "guard2": {"pos": "noun", "role": "这名保安", "scene": "", "links": []}, "shocked": {"pos": "phr", "role": "很震惊", "scene": "", "links": []}, "he": {"pos": "pron", "role": "他（保安）", "scene": "", "links": []}, "knew": {"pos": "verb", "role": "知道（know 的过去式）", "scene": "", "links": []}, "quake": {"pos": "noun", "role": "那场大地震", "scene": "", "links": []}, "indo": {"pos": "phr", "role": "在附近的印度尼西亚", "scene": "", "links": []}, "it": {"pos": "pron", "role": "这（指那场地震）", "scene": "", "links": []}, "meant": {"pos": "verb", "role": "意味着（mean 的过去式）", "scene": "", "links": []}, "that": {"pos": "conj", "role": "（引出意味着的内容）", "scene": "", "links": []}, "possible": {"pos": "phr", "role": "可能会有海啸", "scene": "", "links": []}, "he2": {"pos": "pron", "role": "他（保安）", "scene": "", "links": []}, "jumped": {"pos": "phr", "role": "立刻行动起来", "scene": "", "links": []}, "rightaway": {"pos": "phr", "role": "马上", "scene": "", "links": []}, "and": {"pos": "conj", "role": "并且", "scene": "", "links": []}, "rushed": {"pos": "verb", "role": "急忙去让", "scene": "", "links": []}, "people": {"pos": "noun", "role": "人们", "scene": "", "links": []}, "off": {"pos": "phr", "role": "离开沙滩", "scene": "", "links": []}, "everyone": {"pos": "pron", "role": "每个人", "scene": "", "links": []}, "panic": {"pos": "verb", "role": "开始惊慌", "scene": "", "links": []}, "people2": {"pos": "noun", "role": "人们", "scene": "", "links": []}, "screaming": {"pos": "verb", "role": "正在尖叫（过去进行时）", "scene": "", "links": []}, "and3": {"pos": "conj", "role": "和", "scene": "", "links": []}, "running": {"pos": "verb", "role": "奔跑", "scene": "", "links": []}, "fast": {"pos": "phr", "role": "尽可能快地", "scene": "", "links": []}, "when": {"pos": "conj", "role": "这时（引出突然发生的事）", "scene": "", "links": []}, "they": {"pos": "pron", "role": "他们（这些人）", "scene": "", "links": []}, "saw": {"pos": "verb", "role": "看见（see 的过去式）", "scene": "", "links": []}, "wall": {"pos": "noun", "role": "一堵巨大的水墙", "scene": "", "links": []}, "coming": {"pos": "phr", "role": "从海上涌来", "scene": "", "links": []}}, "p5": {"tilly": {"pos": "noun", "role": "蒂莉", "scene": "", "links": []}, "right": {"pos": "phr", "role": "是对的", "scene": "", "links": []}, "mother": {"pos": "noun", "role": "她的妈妈", "scene": "", "links": []}, "was": {"pos": "verb", "role": "是", "scene": "", "links": []}, "last": {"pos": "phr", "role": "最后离开的几个人之一", "scene": "", "links": []}, "onbeach": {"pos": "phr", "role": "在沙滩上", "scene": "", "links": []}, "but": {"pos": "conj", "role": "但是", "scene": "", "links": []}, "thankfully": {"pos": "adv", "role": "幸好", "scene": "", "links": []}, "family": {"pos": "noun", "role": "她的家人", "scene": "", "links": []}, "made": {"pos": "phr", "role": "到了安全的地方", "scene": "", "links": []}, "justas": {"pos": "conj", "role": "正好在……的那一刻", "scene": "", "links": []}, "water": {"pos": "noun", "role": "海水", "scene": "", "links": []}, "hit": {"pos": "verb", "role": "撞上（hit 的过去式）", "scene": "", "links": []}, "hotel": {"pos": "noun", "role": "酒店", "scene": "", "links": []}, "tsunami": {"pos": "noun", "role": "2004 年的那场海啸", "scene": "", "links": []}, "caused": {"pos": "verb", "role": "造成（cause 的过去式）", "scene": "", "links": []}, "deaths": {"pos": "noun", "role": "二十多万人死亡", "scene": "", "links": []}, "but2": {"pos": "conj", "role": "但是", "scene": "", "links": []}, "noone": {"pos": "pron", "role": "没有一个人", "scene": "", "links": []}, "onbeach2": {"pos": "phr", "role": "在沙滩上的", "scene": "", "links": []}, "died": {"pos": "verb", "role": "死亡（die 的过去式）", "scene": "", "links": []}, "thatday": {"pos": "phr", "role": "那天", "scene": "", "links": []}}, "p6": {"story": {"pos": "noun", "role": "这个真实的故事", "scene": "", "links": []}, "shows": {"pos": "verb", "role": "表明", "scene": "", "links": []}, "how": {"pos": "adv", "role": "（引出）怎样……", "scene": "", "links": []}, "lesson": {"pos": "noun", "role": "仅仅一节课", "scene": "", "links": []}, "mean": {"pos": "verb", "role": "可能意味着", "scene": "", "links": []}, "diff": {"pos": "noun", "role": "差别", "scene": "", "links": []}, "between": {"pos": "phr", "role": "生与死之间", "scene": "", "links": []}, "thanks": {"pos": "phr", "role": "多亏了", "scene": "", "links": []}, "knowledge": {"pos": "noun", "role": "她的知识", "scene": "", "links": []}, "and": {"pos": "conj", "role": "和", "scene": "", "links": []}, "quick": {"pos": "noun", "role": "快速的思考（反应快）", "scene": "", "links": []}, "girl": {"pos": "noun", "role": "一个女学生", "scene": "", "links": []}, "able": {"pos": "phr", "role": "能够", "scene": "", "links": []}, "save": {"pos": "verb", "role": "挽救", "scene": "", "links": []}, "lives": {"pos": "noun", "role": "一百多条生命", "scene": "", "links": []}}};          // 词卡（这一课）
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
    const TF = [["Tilly found that the waves were moving away from the beach.", false, "p1", "Tilly found that the waves were coming in instead of going out."], ["Tilly remembered what she read about in her geography book.", false, "p2", "Tilly remembered what her geography teacher had explained."], ["Tilly’s father believed her as soon as she told her family about the strong waves.", false, "p3", "Tilly’s family didn’t believe her when she told them about the big wave."], ["The security guard learnt about the tsunami from Tilly’s father.", true, "p4"], ["Tilly’s mother did not reach the hotel before the tsunami did.", true, "p5", "按题意选 T。just as 把全家脱险与海水击中酒店放在同一刻。课文没有单独交代妈妈抵达酒店的时刻。"]];          // <<TF>>
    const EXMORE = [{"type": "cloze", "no": "1c", "q": "Read the text again and complete the timeline.", "zh": "再读一遍，按事情发生的顺序把时间线补完整。", "items": [["Tilly noticed something strange about the ___.", "waves", "p1"], ["Tilly remembered learning about ___ in class.", "tsunamis", "p2"], ["Tilly warned her ___ about the tsunami.", "family", "p3"], ["Tilly’s family went back to the hotel except her ___.", "mother", "p3"], ["People at the ___ learnt about the tsunami.", "hotel", "p4"], ["The ___ warned people on the beach.", "security guard", "p4"], ["People rushed to leave the ___.", "beach", "p4"]], "extra": ["teacher"]}];          // <<EXMORE>>
    const EXNO = {"tf": "1d", "notes": ["Something strange on the beach", "A lesson from school", "Tilly’s warning", "Getting people off the beach", "Everyone on the beach was safe", "Knowledge saves lives"]};          // <<EXNO>>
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
